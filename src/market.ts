import { all, db, get, model, q, type Model, type Q } from './db.js';
import { VAULT, adj, lock, move, unlock } from './ledger.js';
import { env } from './env.js';
import { ApiError, clamp, cost, id, now, proceeds, usd } from './util.js';

/** A resting order as seen by a taker. open = qty still unfilled, locked = what it still holds. */
export type Lvl = { id: string; user_id: string; price: number; open: number; locked: number };
type Fill = { lvl: Lvl; qty: number; value: number };
export type Plan = { fills: Fill[]; book: number; bookValue: number; rest: number; restValue: number };

const sumV = (f: Fill[]) => f.reduce((n, x) => n + x.value, 0);

/** Buy qty: walk the asks, whatever is left comes from the Synth vault at the list price. */
export function planBuy(asks: Lvl[], qty: number, list: number): Plan {
  const fills: Fill[] = [];
  let rem = qty;
  for (const a of asks) {
    if (!rem) break;
    const f = Math.min(rem, a.open);
    fills.push({ lvl: a, qty: f, value: cost(f, a.price) });
    rem -= f;
  }
  return { fills, book: qty - rem, bookValue: sumV(fills), rest: rem, restValue: cost(rem, list) };
}

/** Sell qty: walk the bids, whatever is left Synth redeems at the floor price. */
export function planSell(bids: Lvl[], qty: number, floor: number): Plan {
  const fills: Fill[] = [];
  let rem = qty;
  for (const b of bids) {
    if (!rem) break;
    const f = Math.min(rem, b.open);
    fills.push({ lvl: b, qty: f, value: Math.min(cost(f, b.price), b.locked) });
    rem -= f;
  }
  return { fills, book: qty - rem, bookValue: sumV(fills), rest: rem, restValue: proceeds(rem, floor) };
}

/** Spend a USD budget: walk the asks, then issue from the vault at list. */
export function planBuyBudget(asks: Lvl[], budget: number, list: number): Plan {
  const fills: Fill[] = [];
  let left = budget;
  for (const a of asks) {
    const f = Math.min(a.open, Number((BigInt(left) * 1_000_000n) / BigInt(a.price)));
    if (f <= 0) break;
    const v = cost(f, a.price);
    fills.push({ lvl: a, qty: f, value: v });
    left -= v;
  }
  const rest = Number((BigInt(left) * 1_000_000n) / BigInt(list));
  return { fills, book: fills.reduce((n, x) => n + x.qty, 0), bookValue: budget - left, rest, restValue: cost(rest, list) };
}

export function asks(c: Q, m: string, exclude: string, maxPrice: number | null, forUpdate: boolean): Promise<Lvl[]> {
  return all(c, `SELECT id, user_id, price, qty - filled AS open, locked FROM orders
    WHERE model=$1 AND side='sell' AND status='open' AND user_id<>$2 AND ($3::bigint IS NULL OR price <= $3)
    ORDER BY price, created_at${forUpdate ? ' FOR UPDATE' : ''}`, [m, exclude, maxPrice]);
}
export function bids(c: Q, m: string, exclude: string, minPrice: number | null, forUpdate: boolean): Promise<Lvl[]> {
  return all(c, `SELECT id, user_id, price, qty - filled AS open, locked FROM orders
    WHERE model=$1 AND side='buy' AND status='open' AND user_id<>$2 AND ($3::bigint IS NULL OR price >= $3)
    ORDER BY price DESC, created_at${forUpdate ? ' FOR UPDATE' : ''}`, [m, exclude, minPrice]);
}

async function settleLevel(c: Q, l: Lvl, f: number, used: number, asset: string) {
  const done = f === l.open;
  if (done && l.locked > used) await unlock(c, l.user_id, asset, l.locked - used, 'order_release');
  await c.query('UPDATE orders SET filled = filled + $2, locked = $3, status = $4 WHERE id = $1',
    [l.id, f, done ? 0 : l.locked - used, done ? 'filled' : 'open']);
}
const trade = (c: Q, m: string, price: number, qty: number, venue: 'book' | 'issue' | 'redeem') =>
  c.query('INSERT INTO trades (model, price, qty, venue, at) VALUES ($1,$2,$3,$4,$5)', [m, price, qty, venue, now()]);

/** Execute a buy plan for `buyer`. issue=true buys the remainder from the vault at list. */
export async function execBuy(c: Q, buyer: string, m: Model, p: Plan, kind: string, issue: boolean) {
  for (const { lvl, qty, value } of p.fills) {
    await move(c, buyer, lvl.user_id, 'USD', value, kind, m.id);
    await adj(c, lvl.user_id, m.id, 0, -qty, 'sell', m.id);
    await adj(c, buyer, m.id, qty, 0, kind, m.id);
    await settleLevel(c, lvl, qty, qty, m.id);
    await trade(c, m.id, lvl.price, qty, 'book');
  }
  if (issue && p.rest) {
    await move(c, buyer, VAULT, 'USD', p.restValue, kind, `${m.id} issued`);
    await move(c, VAULT, buyer, m.id, p.rest, kind, 'issued');
    await trade(c, m.id, m.list, p.rest, 'issue');
  }
}

/** Execute a sell plan for `seller`. redeem=true sells the remainder to the vault at floor. */
export async function execSell(c: Q, seller: string, m: Model, p: Plan, kind: string, redeem: boolean) {
  for (const { lvl, qty, value } of p.fills) {
    await move(c, seller, lvl.user_id, m.id, qty, kind, m.id);
    await adj(c, lvl.user_id, 'USD', 0, -value, 'buy', m.id);
    await adj(c, seller, 'USD', value, 0, kind, m.id);
    await settleLevel(c, lvl, qty, value, 'USD');
    await trade(c, m.id, lvl.price, qty, 'book');
  }
  if (redeem && p.rest) {
    await move(c, seller, VAULT, m.id, p.rest, kind, 'redeemed');
    await move(c, VAULT, seller, 'USD', p.restValue, kind, `${m.id} redeemed`);
    await trade(c, m.id, m.floor, p.rest, 'redeem');
  }
}

export type OrderIn = { model: string; side: 'buy' | 'sell'; type: 'market' | 'limit'; qty: number; priceUsdPerM?: number };

export async function placeOrder(c: Q, uid: string, o: OrderIn) {
  const m = model(o.model);
  const limit = o.type === 'limit';
  if (limit && o.priceUsdPerM === undefined) throw new ApiError(400, 'invalid_input', 'priceUsdPerM is required for limit orders');
  const price = limit ? clamp(usd(o.priceUsdPerM!), m.floor, m.list) : 0;
  let p: Plan;
  if (o.side === 'buy') {
    p = planBuy(await asks(c, m.id, uid, limit ? price : null, true), o.qty, m.list);
    await execBuy(c, uid, m, p, 'buy', !limit);
  } else {
    p = planSell(await bids(c, m.id, uid, limit ? price : null, true), o.qty, m.floor);
    await execSell(c, uid, m, p, 'sell', !limit);
  }
  let order = null;
  if (limit && p.rest) {
    const held = o.side === 'buy' ? cost(p.rest, price) : p.rest;
    await lock(c, uid, o.side === 'buy' ? 'USD' : m.id, held, 'order', m.id);
    order = { id: id(), model: m.id, side: o.side, qty: o.qty, price, filled: p.book };
    await c.query('INSERT INTO orders (id, user_id, model, side, price, qty, filled, locked, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
      [order.id, uid, m.id, o.side, price, o.qty, p.book, held, 'open', now()]);
  }
  const fills = limit ? { qty: p.book, value: p.bookValue } : { qty: o.qty, value: p.bookValue + p.restValue };
  return { order, fills };
}

export async function cancelOrder(c: Q, uid: string, orderId: string) {
  const o = await get(c, "SELECT * FROM orders WHERE id=$1 AND user_id=$2 AND status='open' FOR UPDATE", [orderId, uid]);
  if (!o) throw new ApiError(404, 'not_found', 'Order not found');
  if (o.locked) await unlock(c, uid, o.side === 'buy' ? 'USD' : o.model, o.locked, 'order_cancel', o.model);
  await c.query("UPDATE orders SET status='cancelled', locked=0 WHERE id=$1", [orderId]);
  return { ok: true };
}

export async function quoteBuy(uid: string, mid: string, qty: number) {
  const m = model(mid);
  const p = planBuy(await asks(db(), m.id, uid, null, false), qty, m.list);
  const value = p.bookValue + p.restValue;
  return { venues: { book: p.book, issue: p.rest }, value, avgPrice: Math.round((value * 1e6) / qty) };
}

/** Sell `qty` of `from` and spend all proceeds on `to`, as one step. */
export async function swapPlan(c: Q, uid: string, from: Model, to: Model, qty: number, forUpdate: boolean) {
  if (from.id === to.id) throw new ApiError(400, 'invalid_input', 'Pick two different models');
  const sell = planSell(await bids(c, from.id, uid, null, forUpdate), qty, from.floor);
  const usdOut = sell.bookValue + sell.restValue;
  const buy = planBuyBudget(await asks(c, to.id, uid, null, forUpdate), usdOut, to.list);
  return { sell, buy, usdOut };
}

const HOUR = 3_600_000;

/**
 * Mark price. Positions settle on it, so it must be costly to push around:
 * volume-weighted price of book trades in the last hour, else the book mid, else the last book trade,
 * else the middle of the band. Vault issue/redeem fills never move it.
 */
export async function stats(m: Model) {
  const t = now();
  const [b] = await q(`SELECT
      (SELECT max(price) FROM orders WHERE model=$1 AND side='buy' AND status='open') AS bid,
      (SELECT min(price) FROM orders WHERE model=$1 AND side='sell' AND status='open') AS ask,
      (SELECT (sum(price * qty) / nullif(sum(qty), 0))::bigint FROM trades WHERE model=$1 AND venue='book' AND at > $3 HAVING sum(qty) >= $4) AS vwap,
      (SELECT price FROM trades WHERE model=$1 AND venue='book' AND at <= $2 ORDER BY id DESC LIMIT 1) AS prev,
      (SELECT coalesce(sum(qty), 0)::bigint FROM trades WHERE model=$1 AND at > $2) AS vol`, [m.id, t - 24 * HOUR, t - HOUR, env.MARK_MIN_VOLUME]);
  // Positions settle at the mark, so one small trade must not move it: trades count only with real volume
  // behind them, else the middle of the resting book (which locks real money), else the middle of the band.
  const raw = b.vwap ?? (b.bid != null && b.ask != null ? Math.round((b.bid + b.ask) / 2) : Math.round((m.floor + m.list) / 2));
  const mark = clamp(raw, m.floor, m.list);
  const prev = b.prev ?? mark;
  return { mark, bestBid: b.bid, bestAsk: b.ask, floor: m.floor, list: m.list, change24h: (mark - prev) / prev, volume24h: b.vol };
}

/** Hourly closing price of book trades over the last 24h, for the small chart on each market chip. */
async function spark(m: Model) {
  const rows = await q("SELECT price, at FROM trades WHERE model=$1 AND venue='book' AND at > $2 ORDER BY id", [m.id, now() - 24 * HOUR]);
  const byHour = new Map<number, number>();
  for (const r of rows) byHour.set(Math.floor(r.at / HOUR), r.price);
  return [...byHour.values()];
}

export async function marketSummary(m: Model) {
  const { id, name, maker, logo, color, list, floor } = m;
  return { id, name, maker, logo, color, list, floor, ...(await stats(m)), spark: await spark(m) };
}

export async function marketDetail(m: Model) {
  const level = (side: string, dir: string) => q(`SELECT price, sum(qty - filled)::bigint AS qty FROM orders
    WHERE model=$1 AND side=$2 AND status='open' GROUP BY price ORDER BY price ${dir} LIMIT 20`, [m.id, side]);
  const history = await q("SELECT at AS ts, price FROM trades WHERE model=$1 AND venue='book' ORDER BY id DESC LIMIT 120", [m.id]);
  return {
    model: m.id,
    stats: await stats(m),
    book: { bids: await level('buy', 'DESC'), asks: await level('sell', 'ASC') },
    history: history.reverse(),
    trades: await q('SELECT id, price, qty, venue, at AS ts FROM trades WHERE model=$1 ORDER BY id DESC LIMIT 30', [m.id]),
  };
}
