import { privateKeyToAccount, generatePrivateKey } from 'viem/accounts';
import { beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { runJobs } from '../src/jobs.js';
import { planBuy, planBuyBudget, planSell } from '../src/market.js';
import { pnlOf, quotePosition } from '../src/routes/earn.js';
import { loadModels, q } from '../src/db.js';
import { env } from '../src/env.js';
import { promptBound } from '../src/upstream.js';
import { clientOpen, clientSeal } from './client.js';

type App = Awaited<ReturnType<typeof createApp>>;
let app: App;
const DS = 'deepseek-v3', LL = 'llama-3.3-70b'; // list 600000/floor 480000, list 800000/floor 640000

async function call(token: string | null, method: string, path: string, body?: unknown) {
  const r = await app.request(path, {
    method, headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: r.status, json: (await r.json()) as any };
}
const ok = async (...a: Parameters<typeof call>) => {
  const r = await call(...a);
  if (r.status !== 200) throw new Error(`${a[1]} ${a[2]} -> ${r.status} ${JSON.stringify(r.json)}`);
  return r.json;
};
async function user(name: string) {
  const { token } = await ok(null, 'POST', '/api/auth/dev', { name });
  await ok(token, 'POST', '/api/faucet', {});
  return token as string;
}
const bal = async (t: string, asset: string) => (await ok(t, 'GET', '/api/me')).balances[asset];

beforeAll(async () => {
  app = await createApp();
  // the numbers below were worked out at list 0.60; pin it so these tests check the logic, not today's price
  await q("UPDATE models SET list = CASE id WHEN 'deepseek-v3' THEN 600000 WHEN 'llama-3.3-70b' THEN 800000 ELSE list END");
  await loadModels();
});

describe('pure math', () => {
  const lvl = (price: number, open: number, locked = 0) => ({ id: String(price), user_id: 'x', price, open, locked });
  it('buy walks the book then issues at list', () => {
    const p = planBuy([lvl(500000, 1_000_000)], 3_000_000, 600000);
    expect(p).toMatchObject({ book: 1_000_000, bookValue: 500000, rest: 2_000_000, restValue: 1_200_000 });
  });
  it('sell walks the bids then redeems at floor', () => {
    const p = planSell([lvl(550000, 1_000_000, 550000)], 2_000_000, 480000);
    expect(p).toMatchObject({ book: 1_000_000, bookValue: 550000, rest: 1_000_000, restValue: 480000 });
  });
  it('budget buy never overspends', () => {
    const p = planBuyBudget([lvl(500000, 1_000_000)], 1_000_000, 600000);
    expect(p.bookValue + p.restValue).toBeLessThanOrEqual(1_000_000);
    expect(p.book).toBe(1_000_000);
    expect(p.rest).toBe(833_333);
  });
  it('positions are fully covered', () => {
    const q = quotePosition('long', 10_000_000, 540000, 480000, 600000);
    expect(q).toMatchObject({ collateral: 600000, maxGain: 600000 });
    const p = { side: 'long', size: 10_000_000, entry_price: 540000, collateral: q.collateral, max_gain: q.maxGain };
    expect(pnlOf(p, 600000)).toBe(600000);
    expect(pnlOf(p, 480000)).toBe(-600000);
    expect(pnlOf({ ...p, side: 'short' }, 480000)).toBe(600000);
  });
});

describe('api', () => {
  let a: string, b: string;
  beforeAll(async () => { a = await user('alice'); b = await user('bob'); });

  it('config is public, the rest needs sign-in', async () => {
    const cfg = await ok(null, 'GET', '/api/config');
    expect(cfg.models[0]).toMatchObject({ id: DS, list: 600000, floor: 480000 });
    expect(cfg.seal.kid).toMatch(/^[0-9a-f]{16}$/);
    expect(await call(null, 'GET', '/api/me')).toEqual({ status: 401, json: { error: 'Sign in to continue', code: 'unauthenticated' } });
  });

  it('faucet once a day', async () => {
    expect((await bal(a, 'USD')).available).toBe(50_000_000);
    expect((await call(a, 'POST', '/api/faucet', {})).json.code).toBe('faucet_cooldown');
  });

  it('market buy issues from the vault when the book is empty', async () => {
    const q = await ok(a, 'POST', '/api/orders/quote', { model: DS, qty: 10_000_000 });
    expect(q.venues).toEqual({ book: 0, issue: 10_000_000 });
    const r = await ok(a, 'POST', '/api/orders', { model: DS, side: 'buy', type: 'market', qty: 10_000_000 });
    expect(r.fills).toEqual({ qty: 10_000_000, value: 6_000_000 });
    expect((await bal(a, DS)).available).toBe(10_000_000);
  });

  it('limit sell rests on the book, market buy fills it', async () => {
    const r = await ok(a, 'POST', '/api/orders', { model: DS, side: 'sell', type: 'limit', qty: 2_000_000, priceUsdPerM: 0.55 });
    expect(r.order).toMatchObject({ price: 550000, filled: 0 });
    expect(await bal(a, DS)).toEqual({ available: 8_000_000, locked: 2_000_000 });
    const m = await ok(b, 'GET', `/api/markets/${DS}`);
    expect(m.book.asks).toEqual([{ price: 550000, qty: 2_000_000 }]);
    const buy = await ok(b, 'POST', '/api/orders', { model: DS, side: 'buy', type: 'market', qty: 3_000_000 });
    expect(buy.fills).toEqual({ qty: 3_000_000, value: 1_100_000 + 600_000 });
    expect(await bal(a, DS)).toEqual({ available: 8_000_000, locked: 0 });
    expect((await bal(a, 'USD')).available).toBe(44_000_000 + 1_100_000);
    expect((await ok(b, 'GET', `/api/markets/${DS}`)).stats.mark).toBe(550000); // last trade
  });

  it('limit buy locks USD, cancel unlocks it', async () => {
    const r = await ok(b, 'POST', '/api/orders', { model: DS, side: 'buy', type: 'limit', qty: 1_000_000, priceUsdPerM: 0.5 });
    expect((await bal(b, 'USD')).locked).toBe(500_000);
    expect((await ok(b, 'GET', '/api/orders')).length).toBe(1);
    await ok(b, 'DELETE', `/api/orders/${r.order.id}`);
    expect((await bal(b, 'USD')).locked).toBe(0);
  });

  it('swap model for model in one step, with slippage guard', async () => {
    const q = await ok(a, 'POST', '/api/swap/quote', { from: DS, to: LL, qty: 1_000_000 });
    expect(q.bought.qty).toBe(600_000); // redeem 1M DS at 0.48 = 0.48 USD -> 0.48/0.80 = 600K LL
    expect((await call(a, 'POST', '/api/swap', { from: DS, to: LL, qty: 1_000_000, minOut: 700_000 })).json.code).toBe('slippage');
    await ok(a, 'POST', '/api/swap', { from: DS, to: LL, qty: 1_000_000, minOut: 597_000 });
    expect((await bal(a, LL)).available).toBe(600_000);
    expect((await bal(a, DS)).available).toBe(7_000_000);
  });

  it('sealed inference round trip, charges credits', async () => {
    const cfg = await ok(null, 'GET', '/api/config');
    const { envelope, key } = await clientSeal(cfg.seal.publicKey, cfg.seal.kid, { model: DS, messages: [{ role: 'user', content: 'hello there' }] });
    const before = (await bal(a, DS)).available;
    const r = await ok(a, 'POST', '/api/infer', envelope);
    expect(JSON.stringify(r)).not.toContain('hello there');
    const out = await clientOpen(key, cfg.seal.kid, r.sealed);
    expect(out.content).toContain('hello there');
    expect(out.charged.total).toBeGreaterThan(0);
    expect(await bal(a, DS)).toEqual({ available: before - out.charged.total, locked: 0 });
  });

  it('inference without credits says insufficient_credits', async () => {
    const cfg = await ok(null, 'GET', '/api/config');
    const { envelope } = await clientSeal(cfg.seal.publicKey, cfg.seal.kid, { model: 'qwen-2.5-72b', messages: [{ role: 'user', content: 'hi' }] });
    const r = await call(b, 'POST', '/api/infer', envelope);
    expect(r.status).toBe(402);
    expect(r.json.code).toBe('insufficient_credits');
  });

  it('rent: renter spends rented credits first, the rest goes back at term', async () => {
    const o = await ok(a, 'POST', '/api/rentals/offers', { model: DS, qty: 2_000_000, durationHours: 24, priceUsdPerM: 0.05 });
    expect((await bal(a, DS)).locked).toBe(2_000_000);
    const usdA = (await bal(a, 'USD')).available;
    const r = await ok(b, 'POST', `/api/rentals/offers/${o.id}/rent`, { qty: 2_000_000 });
    expect(r.paid).toBe(100_000);
    expect((await bal(a, 'USD')).available).toBe(usdA + 100_000 - 1_000); // 1% fee

    const cfg = await ok(null, 'GET', '/api/config');
    const bDs = (await bal(b, DS)).available;
    const { envelope, key } = await clientSeal(cfg.seal.publicKey, cfg.seal.kid, { model: DS, messages: [{ role: 'user', content: 'rented' }] });
    const out = await clientOpen(key, cfg.seal.kid, (await ok(b, 'POST', '/api/infer', envelope)).sealed);
    expect(out.charged.fromRentals).toBe(out.charged.total);
    expect((await bal(b, DS)).available).toBe(bDs); // own credits untouched

    const aBefore = await bal(a, DS);
    expect(aBefore.locked).toBe(2_000_000 - out.charged.total);
    await runJobs(Date.now() + 25 * 3600_000);
    expect(await bal(a, DS)).toEqual({ available: aBefore.available + aBefore.locked, locked: 0 });
    expect((await ok(b, 'GET', '/api/rentals/mine')).renting[0].status).toBe('ended');
  });

  it('lend: borrow with 150% collateral, repay unlocks it; default sends it to the lender', async () => {
    const o = await ok(a, 'POST', '/api/loans/offers', { model: DS, qty: 2_000_000, aprPercent: 12, termDays: 30 });
    const l = await ok(b, 'POST', `/api/loans/offers/${o.id}/borrow`, { qty: 1_000_000 });
    expect(l.collateral).toBe(900_000); // 1M * 0.60 * 1.5
    expect((await bal(b, 'USD')).locked).toBe(900_000);
    const rep = await ok(b, 'POST', `/api/loans/${l.id}/repay`, {});
    expect(rep.repaid).toBeGreaterThanOrEqual(1_000_000);
    expect((await bal(b, 'USD')).locked).toBe(0);

    const l2 = await ok(b, 'POST', `/api/loans/offers/${o.id}/borrow`, { qty: 1_000_000 });
    const usdA = (await bal(a, 'USD')).available;
    await runJobs(Date.now() + 31 * 86_400_000);
    expect((await bal(a, 'USD')).available).toBe(usdA + l2.collateral);
    expect((await ok(b, 'GET', '/api/loans/mine')).borrowing[0].status).toBe('defaulted');
  });

  it('lease: fixed amount and term at one locked price, spent first, unused expires', async () => {
    const c = await user('lessee');
    expect((await ok(null, 'GET', '/api/config')).leaseTerms.map((t: any) => t.days)).toEqual([30, 90, 180]);
    expect((await call(c, 'POST', '/api/leases/quote', { model: DS, qty: 10_000_000, termDays: 60 })).status).toBe(400);
    const qt = await ok(c, 'POST', '/api/leases/quote', { model: DS, qty: 10_000_000, termDays: 90 });
    expect(qt).toMatchObject({ price: 582_000, cost: 5_820_000, discountBps: 300 }); // 0.60 less 3%
    const l = await ok(c, 'POST', '/api/leases', { model: DS, qty: 10_000_000, termDays: 90 });
    expect((await bal(c, 'USD')).available).toBe(50_000_000 - 5_820_000);
    expect((await ok(c, 'GET', '/api/me')).rented[DS]).toBe(10_000_000);

    const cfg = await ok(null, 'GET', '/api/config');
    const { envelope, key } = await clientSeal(cfg.seal.publicKey, cfg.seal.kid, { model: DS, messages: [{ role: 'user', content: 'leased' }] });
    const out = await clientOpen(key, cfg.seal.kid, (await ok(c, 'POST', '/api/infer', envelope)).sealed);
    expect(out.charged.fromRentals).toBe(out.charged.total);
    expect((await ok(c, 'GET', '/api/leases/mine'))[0]).toMatchObject({ id: l.id, termDays: 90, left: 10_000_000 - out.charged.total, status: 'active' });
    expect((await ok(c, 'GET', '/api/rentals/mine')).renting).toEqual([]); // leases are listed apart from rentals

    await runJobs(Date.now() + 91 * 86_400_000);
    expect((await ok(c, 'GET', '/api/leases/mine'))[0]).toMatchObject({ status: 'ended', left: 0 });
    expect((await ok(c, 'GET', '/api/me')).rented[DS]).toBe(0);
    expect((await ok(c, 'GET', '/api/activity')).some((x: any) => /Lease ended/.test(x.title))).toBe(true);
  });

  it('holds cover the worst case: bytes bound tokens, so non-English text cannot under-reserve', () => {
    const zh = '你好世界'.repeat(500); // 2000 chars, 6000 UTF-8 bytes; a chars/4 guess would say ~500 tokens
    expect(promptBound([{ role: 'user', content: zh }])).toBe(6000 + 8 + 16);
    expect(promptBound([{ role: 'user', content: 'hello' }, { role: 'assistant', content: 'hi' }])).toBe(5 + 2 + 16 + 16);
  });

  it('a small trade does not move the mark; positions are capped per model', async () => {
    const QW = 'qwen-2.5-72b', d = await user('dave');
    await ok(d, 'POST', '/api/orders', { model: QW, side: 'buy', type: 'market', qty: 200_000 });
    await ok(d, 'POST', '/api/orders', { model: QW, side: 'sell', type: 'limit', qty: 100_000, priceUsdPerM: 0.9 });
    await ok(b, 'POST', '/api/orders', { model: QW, side: 'buy', type: 'market', qty: 100_000 }); // fills dave's ask at the top
    const m = await ok(d, 'GET', `/api/markets/${QW}`);
    expect(m.trades[0]).toMatchObject({ venue: 'book', price: 900000 });
    expect(m.stats.mark).toBe(810000); // 100K is under MARK_MIN_VOLUME: still the middle of 720000..900000

    const cap = env.POSITION_CAP_USD;
    env.POSITION_CAP_USD = 1; // vault may owe at most $1 on Qwen positions
    try {
      await ok(d, 'POST', '/api/positions', { model: QW, side: 'long', size: 10_000_000 }); // max gain $0.90
      const r = await call(d, 'POST', '/api/positions', { model: QW, side: 'short', size: 10_000_000 });
      expect(r.status).toBe(409);
      expect(r.json.code).toBe('position_cap');
    } finally { env.POSITION_CAP_USD = cap; }
  });

  it('long position gains when the price rises', async () => {
    const c = await user('carol');
    const q = await ok(c, 'POST', '/api/positions/quote', { model: LL, side: 'long', size: 10_000_000 });
    expect(q.mark).toBe(720000); // no trades yet: middle of 640000..800000
    const p = await ok(c, 'POST', '/api/positions', { model: LL, side: 'long', size: 10_000_000 });
    expect((await bal(c, 'USD')).locked).toBe(p.collateral);
    // push the price up: carol sells LL at 0.78, bob buys it
    await ok(c, 'POST', '/api/orders', { model: LL, side: 'buy', type: 'market', qty: 1_000_000 });
    await ok(c, 'POST', '/api/orders', { model: LL, side: 'sell', type: 'limit', qty: 1_000_000, priceUsdPerM: 0.78 });
    await ok(b, 'POST', '/api/orders', { model: LL, side: 'buy', type: 'market', qty: 1_000_000 });
    const open = (await ok(c, 'GET', '/api/positions'))[0];
    expect(open.mark).toBe(780000);
    expect(open.upnl).toBe(600_000);
    const closed = await ok(c, 'POST', `/api/positions/${p.id}/close`, {});
    expect(closed.pnl).toBe(600_000);
    expect((await bal(c, 'USD')).locked).toBe(0);
  });

  it('loop: create, fund, call the OpenAI-compatible API, daily limit, pause', async () => {
    const { apiKey, loop } = await ok(a, 'POST', '/api/loops', { name: 'agent', model: DS, dailyLimitUsd: 0.01 });
    expect(apiKey).toMatch(/^sk_loop_/);
    expect(loop.depositAddress).toMatch(/^0x[0-9a-f]{40}$/);
    expect(loop.keyPrefix).toBe(apiKey.slice(0, 12));
    await ok(a, 'POST', `/api/loops/${loop.id}/fund`, { amountUsd: 1 });
    const chat = (body: unknown) => app.request('/v1/chat/completions', { method: 'POST', headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const r = await chat({ messages: [{ role: 'user', content: 'ping' }], max_tokens: 50 });
    const j: any = await r.json();
    expect(r.status).toBe(200);
    expect(j.choices[0].message.content).toContain('ping');
    const after = (await ok(a, 'GET', '/api/loops'))[0];
    expect(after.today.calls).toBe(1);
    expect(after.today.spentUsd).toBeGreaterThan(0);
    expect(after.balances.USD.available).toBe(1_000_000 - after.today.spentUsd);

    const big = await chat({ messages: [{ role: 'user', content: 'x'.repeat(80_000) }] });
    expect(big.status).toBe(429);
    expect(((await big.json()) as any).error.code).toBe('daily_limit');

    await ok(a, 'PATCH', `/api/loops/${loop.id}`, { status: 'paused' });
    expect((await chat({ messages: [{ role: 'user', content: 'hi' }] })).status).toBe(403);
    const { apiKey: k2 } = await ok(a, 'POST', `/api/loops/${loop.id}/rotate-key`, {});
    expect(k2).not.toBe(apiKey);
  });

  it('wallet link by signature, withdraw is held until an operator pays it', async () => {
    const acct = privateKeyToAccount(generatePrivateKey());
    const n = await ok(b, 'POST', '/api/wallets/nonce', {});
    const signature = await acct.signMessage({ message: n.message });
    expect((await call(b, 'POST', '/api/wallets/link', { address: acct.address, nonce: n.nonce, signature: '0x' + '1'.repeat(130) })).status).toBe(400);
    const n2 = await ok(b, 'POST', '/api/wallets/nonce', {});
    await ok(b, 'POST', '/api/wallets/link', { address: acct.address, nonce: n2.nonce, signature: await acct.signMessage({ message: n2.message }) });
    expect(signature).toBeTruthy();
    expect((await ok(b, 'GET', '/api/me')).wallets).toEqual([{ address: acct.address.toLowerCase() }]);

    expect((await call(b, 'POST', '/api/withdrawals', { address: '0x' + '2'.repeat(40), amountUsd: 5 })).status).toBe(403);
    const w = await ok(b, 'POST', '/api/withdrawals', { address: acct.address, amountUsd: 5 });
    expect((await bal(b, 'USD')).locked).toBe(5_000_000);
    const paid = await app.request(`/admin/withdrawals/${w.id}/paid`, { method: 'POST', headers: { 'x-admin-token': 'test-admin', 'content-type': 'application/json' }, body: JSON.stringify({ txHash: '0xabc' }) });
    expect(paid.status).toBe(200);
    expect((await bal(b, 'USD')).locked).toBe(0);
    expect((await ok(b, 'GET', '/api/withdrawals'))[0].status).toBe('paid');
  });

  it('credits USDC sent to a Loop fee address once, and moves the cursor', async () => {
    const { scanLoopDeposits } = await import('../src/chain.js');
    const [loop] = await ok(a, 'GET', '/api/loops');
    const before = loop.balances.USD.available;
    const log = { args: { to: loop.depositAddress, value: 2_500_000n }, transactionHash: '0x' + 'ab'.repeat(32), logIndex: 3, blockNumber: 105n };
    const calls: any[] = [];
    const fake = { getLogs: async (p: any) => { calls.push(p); return p.fromBlock <= 105n && 105n <= p.toBlock ? [log] : []; } } as any;
    expect(await scanLoopDeposits(fake, 100n)).toBe(0); // first run only sets the cursor
    expect(await scanLoopDeposits(fake, 110n)).toBe(2_500_000);
    expect(calls[0]).toMatchObject({ fromBlock: 101n, toBlock: 110n });
    expect(await scanLoopDeposits(fake, 120n)).toBe(0);
    const [after] = await ok(a, 'GET', '/api/loops');
    expect(after.balances.USD.available).toBe(before + 2_500_000);
    expect(after.feesReceived).toBe(2_500_000);
    // a replayed log (RPC reorg or a crash before the cursor moved) is not credited twice
    expect(await scanLoopDeposits({ getLogs: async () => [log] } as any, 130n)).toBe(0);
  });

  it('frontend contract: every field the real app reads is present', async () => {
    const me = await ok(a, 'GET', '/api/me');
    expect(me).toMatchObject({ user: { id: expect.any(String) }, balances: { USD: { available: expect.any(Number), locked: expect.any(Number) } }, rented: { [DS]: expect.any(Number) }, wallets: expect.any(Array), faucetNextAt: expect.any(Number) });
    expect((await ok(a, 'POST', '/api/me/profile', { email: 'a@example.com', handle: 'alice' })).ok).toBe(true);
    expect((await ok(a, 'GET', '/api/me')).user.handle).toBe('alice');

    const markets = await ok(a, 'GET', '/api/markets');
    expect(markets[0]).toMatchObject({ id: DS, name: expect.any(String), logo: expect.any(String), color: expect.any(String), list: 600000, floor: 480000, mark: expect.any(Number), change24h: expect.any(Number), volume24h: expect.any(Number), spark: expect.any(Array) });
    const m = await ok(a, 'GET', `/api/markets/${DS}`);
    expect(m.stats).toMatchObject({ mark: expect.any(Number), floor: 480000, list: 600000, change24h: expect.any(Number), volume24h: expect.any(Number) });
    expect(m.history[0]).toMatchObject({ ts: expect.any(Number), price: expect.any(Number) });
    expect(m.trades[0]).toMatchObject({ id: expect.anything(), price: expect.any(Number), qty: expect.any(Number), venue: expect.stringMatching(/^(book|issue|redeem)$/), ts: expect.any(Number) });

    const sq = await ok(a, 'POST', '/api/swap/quote', { from: DS, to: LL, qty: 100_000 });
    expect(sq).toMatchObject({ sold: { qty: 100_000, venues: { book: expect.any(Number), redeem: expect.any(Number) } }, bought: { qty: expect.any(Number) } });
    expect(await ok(a, 'POST', '/api/positions/quote', { model: DS, side: 'short', size: 1_000_000 }))
      .toMatchObject({ entry: expect.any(Number), floor: 480000, list: 600000, collateral: expect.any(Number), maxGain: expect.any(Number), notional: expect.any(Number), leverage: expect.any(Number) });

    const rm = await ok(a, 'GET', '/api/rentals/mine');
    expect(rm.lending[0]).toMatchObject({ model: DS, qty: expect.any(Number), fee: expect.any(Number), ends_at: expect.any(Number), status: expect.any(String) });
    const lm = await ok(b, 'GET', '/api/loans/mine');
    expect(lm.borrowing[0]).toMatchObject({ principal: expect.any(Number), collateral: expect.any(Number), due_at: expect.any(Number), status: expect.any(String), owed: { total: expect.any(Number) } });
    expect((await ok(a, 'GET', '/api/loans/mine')).lending[0]).toMatchObject({ principal: expect.any(Number), apr_bps: 1200 });

    const [loop] = await ok(a, 'GET', '/api/loops');
    expect(loop).toMatchObject({ keyPrefix: expect.stringMatching(/^sk_loop_/), today: { calls: expect.any(Number), spentUsd: expect.any(Number) }, feesReceived: expect.any(Number), depositAddress: expect.any(String), balances: { USD: expect.any(Object), [DS]: expect.any(Object) } });
    expect((await ok(a, 'GET', '/api/activity')).map((x: any) => x.kind)).toEqual(expect.arrayContaining(['buy', 'sell', 'swap', 'rental', 'rental_offer', 'loan', 'loan_offer', 'loop', 'deposit']));
  });

  it('activity lists ledger entries', async () => {
    const act = await ok(a, 'GET', '/api/activity');
    expect(act.length).toBeGreaterThan(5);
    expect(act[0]).toMatchObject({ kind: expect.any(String), title: expect.any(String), ts: expect.any(Number) });
    expect(act.map((x: any) => x.title)).toContain('Claimed $50.00 test balance');
  });
});

