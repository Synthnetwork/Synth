import { Hono } from 'hono';
import { z } from 'zod';
import type { AppEnv } from '../auth.js';
import { all, get, model, one, q, tx, zModel, type Q } from '../db.js';
import { env } from '../env.js';
import { FEE, VAULT, act, adj, fmtQty, fmtUsd, lock, modelName, move, unlock } from '../ledger.js';
import { stats } from '../market.js';
import { ApiError, body, cost, id, now, proceeds, usd, zQty } from '../util.js';

export const earn = new Hono<AppEnv>();

// ================= Rent: hand out credits for a while, they come back unused
earn.get('/rentals/offers', async (c) => c.json(
  await q("SELECT id, model, lender, qty_available, duration_sec, price FROM rental_offers WHERE status='open' AND qty_available > 0 ORDER BY price, created_at")
));

earn.post('/rentals/offers', async (c) => {
  const uid = c.get('uid');
  const b = await body(c, z.object({ model: zModel, qty: zQty, durationHours: z.number().int().min(1).max(24 * 30), priceUsdPerM: z.number().positive().max(1000) }));
  const o = { id: id(), model: b.model, lender: uid, qty_available: b.qty, duration_sec: b.durationHours * 3600, price: usd(b.priceUsdPerM) };
  await tx(async (t) => {
    await lock(t, uid, b.model, b.qty, 'rent_list', o.id);
    await t.query("INSERT INTO rental_offers (id, lender, model, qty_available, duration_sec, price, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,'open',$7)",
      [o.id, uid, o.model, o.qty_available, o.duration_sec, o.price, now()]);
    await act(t, uid, 'rental_offer', `Listed ${fmtQty(b.qty)} ${modelName(b.model)} for rent at ${fmtUsd(o.price)} / 1M`);
  });
  return c.json(o);
});

earn.delete('/rentals/offers/:id', async (c) => {
  const uid = c.get('uid');
  await tx(async (t) => {
    const o = await get(t, "SELECT * FROM rental_offers WHERE id=$1 AND lender=$2 AND status='open' FOR UPDATE", [c.req.param('id'), uid]);
    if (!o) throw new ApiError(404, 'not_found', 'Offer not found');
    await unlock(t, uid, o.model, o.qty_available, 'rent_unlist', o.id);
    await t.query("UPDATE rental_offers SET status='closed', qty_available=0 WHERE id=$1", [o.id]);
  });
  return c.json({ ok: true });
});

earn.post('/rentals/offers/:id/rent', async (c) => {
  const uid = c.get('uid');
  const { qty } = await body(c, z.object({ qty: zQty }));
  return c.json(await tx(async (t) => {
    const o = await get(t, "SELECT * FROM rental_offers WHERE id=$1 AND status='open' FOR UPDATE", [c.req.param('id')]);
    if (!o) throw new ApiError(404, 'not_found', 'Offer not found');
    if (o.lender === uid) throw new ApiError(400, 'invalid_input', 'You cannot rent your own credits');
    if (qty > o.qty_available) throw new ApiError(400, 'invalid_input', 'Not that many credits left on this offer');
    const paid = cost(qty, o.price), fee = Math.floor((paid * env.FEE_BPS) / 10_000);
    const r = { id: id(), model: o.model, qty, used: 0, paid, ends_at: now() + o.duration_sec * 1000, status: 'active' };
    await move(t, uid, o.lender, 'USD', paid, 'rent_in', r.id);
    if (fee) await move(t, o.lender, FEE, 'USD', fee, 'fee', r.id);
    await t.query('UPDATE rental_offers SET qty_available = qty_available - $2 WHERE id=$1', [o.id, qty]);
    await t.query("INSERT INTO rentals (id, offer_id, renter, lender, model, qty, paid, earned, ends_at, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'active',$10)",
      [r.id, o.id, uid, o.lender, o.model, qty, paid, paid - fee, r.ends_at, now()]);
    await act(t, uid, 'rental', `Rented ${fmtQty(qty)} ${modelName(o.model)} for ${fmtUsd(paid)}`);
    await act(t, o.lender, 'rental', `Rented out ${fmtQty(qty)} ${modelName(o.model)}, earned ${fmtUsd(paid - fee)}`);
    return r;
  }));
});

earn.get('/rentals/mine', async (c) => {
  const uid = c.get('uid');
  const cols = 'id, model, qty, used, paid, earned AS fee, ends_at, status';
  return c.json({
    renting: await q(`SELECT ${cols} FROM rentals WHERE renter=$1 AND offer_id NOT LIKE 'lease:%' ORDER BY status, ends_at DESC LIMIT 20`, [uid]),
    lending: await q(`SELECT ${cols} FROM rentals WHERE lender=$1 ORDER BY status, ends_at DESC LIMIT 20`, [uid]),
    offers: await q("SELECT id, model, qty_available, duration_sec, price FROM rental_offers WHERE lender=$1 AND status='open'", [uid]),
  });
});

/** Spend up to `need` rented credits (soonest-ending first). Returns how many were used. */
export async function useRentals(t: Q, uid: string, m: string, need: number) {
  let used = 0;
  const rows = await all(t, "SELECT id, lender, qty - used AS left FROM rentals WHERE renter=$1 AND model=$2 AND status='active' AND ends_at > $3 ORDER BY ends_at FOR UPDATE", [uid, m, now()]);
  for (const r of rows) {
    if (used >= need) break;
    const n = Math.min(r.left, need - used);
    await t.query('UPDATE rentals SET used = used + $2 WHERE id=$1', [r.id, n]);
    await adj(t, r.lender, m, 0, -n, 'rent_used', r.id); // consumed by the renter's inference
    used += n;
  }
  return used;
}
export async function rentalLeft(t: Q, uid: string, m: string): Promise<number> {
  return (await get(t, "SELECT coalesce(sum(qty - used), 0)::bigint AS n FROM rentals WHERE renter=$1 AND model=$2 AND status='active' AND ends_at > $3", [uid, m, now()])).n;
}

// ================= Lease: a fixed amount from the vault, a fixed term, one price.
// A lease is a rental whose lender is the vault (offer_id 'lease:<days>'), so inference spends it first and
// runJobs ends it. Unused credits expire at term; that and the list-price margin pay for the term discount.
export const LEASE_TERMS = [{ days: 30, discountBps: 0 }, { days: 90, discountBps: 300 }, { days: 180, discountBps: 600 }];
const zLease = z.object({ model: zModel, qty: zQty, termDays: z.union([z.literal(30), z.literal(90), z.literal(180)]) });

function quoteLease(b: z.infer<typeof zLease>) {
  const m = model(b.model), term = LEASE_TERMS.find((x) => x.days === b.termDays)!;
  const price = Math.ceil((m.list * (10_000 - term.discountBps)) / 10_000);
  return { model: m.id, qty: b.qty, termDays: term.days, discountBps: term.discountBps, list: m.list, price, cost: cost(b.qty, price), ends_at: now() + term.days * 86_400_000 };
}

earn.post('/leases/quote', async (c) => c.json(quoteLease(await body(c, zLease))));

earn.post('/leases', async (c) => {
  const uid = c.get('uid');
  const qt = quoteLease(await body(c, zLease));
  const l = { id: id(), ...qt, used: 0, status: 'active' };
  await tx(async (t) => {
    await move(t, uid, VAULT, 'USD', qt.cost, 'lease', l.id);
    await lock(t, VAULT, qt.model, qt.qty, 'lease', l.id); // the vault sets the credits aside; inference draws them down
    await t.query("INSERT INTO rentals (id, offer_id, renter, lender, model, qty, paid, earned, ends_at, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$7,$8,'active',$9)",
      [l.id, `lease:${qt.termDays}`, uid, VAULT, qt.model, qt.qty, qt.cost, qt.ends_at, now()]);
    await act(t, uid, 'lease', `Leased ${fmtQty(qt.qty)} ${modelName(qt.model)} for ${qt.termDays} days at ${fmtUsd(qt.price)} / 1M`);
  });
  return c.json(l);
});

earn.get('/leases/mine', async (c) => c.json(
  (await q("SELECT id, offer_id, model, qty, used, paid, ends_at, status, created_at FROM rentals WHERE renter=$1 AND offer_id LIKE 'lease:%' ORDER BY status, ends_at DESC LIMIT 50", [c.get('uid')]))
    .map(({ offer_id, ...l }) => ({ ...l, termDays: Number(offer_id.slice(6)), left: l.status === 'active' ? l.qty - l.used : 0 }))
));

// ================= Lend: credits out, collateral in, back at term
const collateralFor = (qty: number, list: number) => Math.ceil(cost(qty, list) * 1.5);
const interest = (qty: number, aprBps: number, ms: number) =>
  Number((BigInt(qty) * BigInt(aprBps) * BigInt(Math.max(0, ms)) + 315_360_000_000_000n - 1n) / 315_360_000_000_000n); // 10_000 bps * 365 days in ms

earn.get('/loans/offers', async (c) => c.json(
  await q("SELECT id, model, lender, qty_available, apr_bps, term_sec FROM loan_offers WHERE status='open' AND qty_available > 0 ORDER BY apr_bps, created_at")
));

earn.post('/loans/offers', async (c) => {
  const uid = c.get('uid');
  const b = await body(c, z.object({ model: zModel, qty: zQty, aprPercent: z.number().min(0).max(1000), termDays: z.number().int().min(1).max(365) }));
  const o = { id: id(), model: b.model, lender: uid, qty_available: b.qty, apr_bps: Math.round(b.aprPercent * 100), term_sec: b.termDays * 86400 };
  await tx(async (t) => {
    await lock(t, uid, b.model, b.qty, 'lend_list', o.id);
    await t.query("INSERT INTO loan_offers (id, lender, model, qty_available, apr_bps, term_sec, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,'open',$7)",
      [o.id, uid, o.model, o.qty_available, o.apr_bps, o.term_sec, now()]);
    await act(t, uid, 'loan_offer', `Offered ${fmtQty(b.qty)} ${modelName(b.model)} to lend at ${b.aprPercent}% APR`);
  });
  return c.json(o);
});

earn.delete('/loans/offers/:id', async (c) => {
  const uid = c.get('uid');
  await tx(async (t) => {
    const o = await get(t, "SELECT * FROM loan_offers WHERE id=$1 AND lender=$2 AND status='open' FOR UPDATE", [c.req.param('id'), uid]);
    if (!o) throw new ApiError(404, 'not_found', 'Offer not found');
    await unlock(t, uid, o.model, o.qty_available, 'lend_unlist', o.id);
    await t.query("UPDATE loan_offers SET status='closed', qty_available=0 WHERE id=$1", [o.id]);
  });
  return c.json({ ok: true });
});

earn.post('/loans/offers/:id/borrow', async (c) => {
  const uid = c.get('uid');
  const { qty } = await body(c, z.object({ qty: zQty }));
  return c.json(await tx(async (t) => {
    const o = await get(t, "SELECT * FROM loan_offers WHERE id=$1 AND status='open' FOR UPDATE", [c.req.param('id')]);
    if (!o) throw new ApiError(404, 'not_found', 'Offer not found');
    if (o.lender === uid) throw new ApiError(400, 'invalid_input', 'You cannot borrow your own credits');
    if (qty > o.qty_available) throw new ApiError(400, 'invalid_input', 'Not that many credits left on this offer');
    const l = { id: id(), model: o.model, qty, collateral: collateralFor(qty, model(o.model).list), apr_bps: o.apr_bps, due_at: now() + o.term_sec * 1000, status: 'active' };
    await lock(t, uid, 'USD', l.collateral, 'collateral', l.id);
    await adj(t, o.lender, o.model, 0, -qty, 'lend', l.id);
    await adj(t, uid, o.model, qty, 0, 'borrow', l.id);
    await t.query('UPDATE loan_offers SET qty_available = qty_available - $2 WHERE id=$1', [o.id, qty]);
    await t.query('INSERT INTO loans (id, offer_id, borrower, lender, model, qty, collateral, apr_bps, started_at, due_at, status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)',
      [l.id, o.id, uid, o.lender, o.model, qty, l.collateral, o.apr_bps, now(), l.due_at, 'active']);
    await act(t, uid, 'loan', `Borrowed ${fmtQty(qty)} ${modelName(o.model)}, ${fmtUsd(l.collateral)} collateral locked`);
    await act(t, o.lender, 'loan', `Lent ${fmtQty(qty)} ${modelName(o.model)}`);
    return l;
  }));
});

earn.post('/loans/:id/repay', async (c) => {
  const uid = c.get('uid');
  return c.json(await tx(async (t) => {
    const l = await get(t, "SELECT * FROM loans WHERE id=$1 AND borrower=$2 AND status='active' FOR UPDATE", [c.req.param('id'), uid]);
    if (!l) throw new ApiError(404, 'not_found', 'Loan not found');
    const owed = l.qty + interest(l.qty, l.apr_bps, now() - l.started_at);
    await move(t, uid, l.lender, l.model, owed, 'repay', l.id);
    await unlock(t, uid, 'USD', l.collateral, 'collateral_back', l.id);
    await t.query("UPDATE loans SET status='repaid', repaid=$2 WHERE id=$1", [l.id, owed]);
    await act(t, uid, 'loan', `Repaid ${fmtQty(owed)} ${modelName(l.model)}, collateral unlocked`);
    await act(t, l.lender, 'loan', `Loan repaid: ${fmtQty(owed)} ${modelName(l.model)} back`);
    return { repaid: owed };
  }));
});

earn.get('/loans/mine', async (c) => {
  const uid = c.get('uid');
  const cols = 'id, model, qty AS principal, collateral, apr_bps, started_at, due_at, repaid, status';
  const owed = (l: any) => {
    const i = interest(l.principal, l.apr_bps, now() - l.started_at);
    return { principal: l.principal, interest: i, total: l.principal + i };
  };
  return c.json({
    borrowing: (await q(`SELECT ${cols} FROM loans WHERE borrower=$1 ORDER BY status, started_at DESC LIMIT 20`, [uid])).map((l) => ({ ...l, owed: owed(l) })),
    lending: (await q(`SELECT ${cols} FROM loans WHERE lender=$1 ORDER BY status, started_at DESC LIMIT 20`, [uid])).map((l) => ({ ...l, owed: owed(l) })),
    offers: await q("SELECT id, model, qty_available, apr_bps, term_sec FROM loan_offers WHERE lender=$1 AND status='open'", [uid]),
  });
});

// ================= Long / short: price is boxed between floor and list, so every position is fully covered
function quotePosition(side: 'long' | 'short', size: number, mark: number, floor: number, list: number) {
  const down = mark - floor, up = list - mark;
  const collateral = cost(size, side === 'long' ? down : up);
  const maxGain = proceeds(size, side === 'long' ? up : down);
  const notional = proceeds(size, mark);
  return { entry: mark, collateral, maxGain, notional, leverage: collateral ? Math.round((notional / collateral) * 10) / 10 : 0, mark, floor, list };
}
const pnlOf = (p: { side: string; size: number; entry_price: number; collateral: number; max_gain: number }, mark: number) => {
  const raw = Number((BigInt(p.size) * BigInt(p.side === 'long' ? mark - p.entry_price : p.entry_price - mark)) / 1_000_000n);
  return Math.max(-p.collateral, Math.min(p.max_gain, raw));
};
const zPos = z.object({ model: zModel, side: z.enum(['long', 'short']), size: zQty });

earn.post('/positions/quote', async (c) => {
  const b = await body(c, zPos);
  const m = model(b.model);
  return c.json(quotePosition(b.side, b.size, (await stats(m)).mark, m.floor, m.list));
});

earn.post('/positions', async (c) => {
  const uid = c.get('uid');
  const b = await body(c, zPos);
  const m = model(b.model);
  const qt = quotePosition(b.side, b.size, (await stats(m)).mark, m.floor, m.list);
  if (!qt.maxGain) throw new ApiError(400, 'invalid_input', `The price is already at its ${b.side === 'long' ? 'top' : 'bottom'}, there is nothing to gain`);
  const p = { id: id(), model: m.id, side: b.side, size: b.size, entry_price: qt.mark, collateral: qt.collateral, max_gain: qt.maxGain, status: 'open' };
  await tx(async (t) => {
    // the vault pays every winner, so cap what it can owe per model; the advisory lock keeps two opens from both passing
    await t.query('SELECT pg_advisory_xact_lock(hashtext($1))', [`positions:${m.id}`]);
    const { owed } = await get(t, "SELECT coalesce(sum(max_gain), 0)::bigint AS owed FROM positions WHERE model=$1 AND status='open'", [m.id]);
    if (owed + p.max_gain > usd(env.POSITION_CAP_USD))
      throw new ApiError(409, 'position_cap', `Positions on ${m.name} are full right now. Try a smaller size.`);
    await lock(t, uid, 'USD', p.collateral, 'position_open', p.id);
    await t.query('INSERT INTO positions (id, user_id, model, side, size, entry_price, collateral, max_gain, status, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
      [p.id, uid, p.model, p.side, p.size, p.entry_price, p.collateral, p.max_gain, 'open', now()]);
    await act(t, uid, 'position', `Opened ${b.side} ${fmtQty(b.size)} ${m.name} at ${fmtUsd(qt.mark)} / 1M`);
  });
  return c.json(p);
});

earn.post('/positions/:id/close', async (c) => {
  const uid = c.get('uid');
  const pos = await one('SELECT model FROM positions WHERE id=$1 AND user_id=$2', [c.req.param('id'), uid]);
  if (!pos) throw new ApiError(404, 'not_found', 'Position not found');
  const mark = (await stats(model(pos.model))).mark; // read before the transaction: PGlite has a single connection
  return c.json(await tx(async (t) => {
    const p = await get(t, "SELECT * FROM positions WHERE id=$1 AND user_id=$2 AND status='open' FOR UPDATE", [c.req.param('id'), uid]);
    if (!p) throw new ApiError(404, 'not_found', 'Position not found');
    const pnl = pnlOf(p, mark);
    await adj(t, uid, 'USD', p.collateral + pnl, -p.collateral, 'position_close', p.id);
    await adj(t, VAULT, 'USD', -pnl, 0, 'position_close', p.id);
    await t.query("UPDATE positions SET status='closed', exit_price=$2, pnl=$3, closed_at=$4 WHERE id=$1", [p.id, mark, pnl, now()]);
    await act(t, uid, 'position', `Closed ${p.side} ${fmtQty(p.size)} ${modelName(p.model)} for ${pnl >= 0 ? '+' : '-'}${fmtUsd(Math.abs(pnl))}`);
    return { pnl, exit_price: mark };
  }));
});

earn.get('/positions', async (c) => {
  const rows = await q('SELECT * FROM positions WHERE user_id=$1 ORDER BY created_at DESC LIMIT 50', [c.get('uid')]);
  const marks = new Map<string, number>();
  for (const p of rows) if (p.status === 'open' && !marks.has(p.model)) marks.set(p.model, (await stats(model(p.model))).mark);
  return c.json(rows.map((p) => {
    const mark = marks.get(p.model) ?? p.exit_price;
    return {
      id: p.id, model: p.model, side: p.side, size: p.size, status: p.status, entry_price: p.entry_price, exit_price: p.exit_price,
      mark, collateral: p.collateral, max_gain: p.max_gain, upnl: p.status === 'open' ? pnlOf(p, mark) : 0, pnl: p.pnl, closed_at: p.closed_at,
    };
  }));
});

export { pnlOf, quotePosition, interest, collateralFor };
