import { Hono } from 'hono';
import { erc20Abi, parseEventLogs, verifyMessage, type Hex } from 'viem';
import { chainClient, loopOnchain } from '../chain.js';
import { z } from 'zod';
import { devToken, type AppEnv } from '../auth.js';
import { allModels, get, one, q, tx } from '../db.js';
import { env } from '../env.js';
import { VAULT, act, adj, balancesOf, fmtUsd, lock, move, unlock } from '../ledger.js';
import { sealConfig } from '../seal.js';
import { LEASE_TERMS } from './earn.js';
import { ApiError, DAY, body, id, now, usd, zUsd } from '../util.js';
import { providerKey } from '../upstream.js';

/** Routes that need no sign-in. */
export const open = new Hono<AppEnv>();

open.get('/api/config', (c) => c.json({
  env: env.APP_ENV,
  auth: { mode: env.AUTH_MODE, privyAppId: env.AUTH_MODE === 'privy' ? env.PRIVY_APP_ID : null },
  chain: { id: env.CHAIN_ID, name: env.CHAIN_NAME, usdc: env.USDC, treasury: env.TREASURY },
  features: { deposits: !!env.TREASURY, faucet: env.FAUCET, faucetUsd: env.FAUCET_USD, loopOnchain: loopOnchain() },
  redeemRatio: env.REDEEM_RATIO,
  maxTokensPerRequest: env.MAX_TOKENS,
  leaseTerms: LEASE_TERMS,
  seal: sealConfig(),
  models: allModels().map((m) => ({
    id: m.id, name: m.name, maker: m.maker, logo: m.logo, color: m.color, list: m.list, floor: m.floor,
    live: !!providerKey(m), available: true,
    provider: { anthropic: 'anthropic.com', openrouter: 'openrouter.ai' }[m.provider],
  })),
}));

open.post('/api/auth/dev', async (c) => {
  if (env.AUTH_MODE !== 'dev') throw new ApiError(404, 'not_found', 'Dev sign-in is off');
  const { name } = await body(c, z.object({ name: z.string().trim().min(1).max(40) }));
  let u = await one('SELECT id FROM users WHERE name=$1 AND privy_did IS NULL', [name]);
  if (!u) {
    u = { id: id() };
    await q('INSERT INTO users (id, name, created_at) VALUES ($1, $2, $3)', [u.id, name, now()]);
  }
  return c.json({ token: await devToken(u.id) });
});

/** Signed-in routes, mounted under /api. */
export const account = new Hono<AppEnv>();

account.get('/me', async (c) => {
  const uid = c.get('uid');
  const u = await one('SELECT id, name, email, handle, faucet_at FROM users WHERE id=$1', [uid]);
  const rented: Record<string, number> = Object.fromEntries(allModels().map((m) => [m.id, 0]));
  for (const r of await q("SELECT model, sum(qty - used)::bigint AS n FROM rentals WHERE renter=$1 AND status='active' AND ends_at > $2 GROUP BY model", [uid, now()])) rented[r.model] = r.n;
  return c.json({
    user: { id: u.id, name: u.handle ?? u.name, email: u.email, handle: u.handle },
    balances: await balancesOf(uid),
    rented,
    wallets: await q('SELECT address FROM wallets WHERE user_id=$1 ORDER BY created_at', [uid]),
    faucetNextAt: u.faucet_at ? u.faucet_at + DAY : 0,
  });
});

// The Privy frontend reports the signed-in email / short handle once per session.
account.post('/me/profile', async (c) => {
  const b = await body(c, z.object({ email: z.string().email().max(200).optional(), handle: z.string().trim().min(1).max(40).optional() }));
  await q('UPDATE users SET email=coalesce($2, email), handle=coalesce($3, handle) WHERE id=$1', [c.get('uid'), b.email ?? null, b.handle ?? null]);
  return c.json({ ok: true });
});

account.post('/faucet', async (c) => {
  if (!env.FAUCET) throw new ApiError(404, 'not_found', 'The faucet is off');
  const uid = c.get('uid');
  const amount = usd(env.FAUCET_USD);
  await tx(async (t) => {
    const u = await get(t, 'SELECT faucet_at FROM users WHERE id=$1 FOR UPDATE', [uid]);
    if (u.faucet_at && u.faucet_at + DAY > now()) throw new ApiError(429, 'faucet_cooldown', 'You can claim again once a day');
    await t.query('UPDATE users SET faucet_at=$2 WHERE id=$1', [uid, now()]);
    await move(t, VAULT, uid, 'USD', amount, 'faucet');
    await act(t, uid, 'deposit', `Claimed ${fmtUsd(amount)} test balance`);
  });
  return c.json({ credited: amount });
});

account.get('/activity', async (c) => c.json(
  await q('SELECT id, kind, title, at AS ts FROM activity WHERE user_id=$1 ORDER BY id DESC LIMIT 50', [c.get('uid')])
));

// ---- wallets: prove ownership with personal_sign (EIP-191)
account.post('/wallets/nonce', async (c) => {
  const nonce = id().replaceAll('-', '');
  const message = `${env.APP_NAME} wants you to link this wallet to your account.\n\nNonce: ${nonce}\nIssued: ${new Date().toISOString()}`;
  await q('INSERT INTO nonces (nonce, user_id, message, expires_at) VALUES ($1,$2,$3,$4)', [nonce, c.get('uid'), message, now() + 600_000]);
  return c.json({ nonce, message });
});

account.post('/wallets/link', async (c) => {
  const uid = c.get('uid');
  const b = await body(c, z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/), nonce: z.string(), signature: z.string().regex(/^0x[0-9a-fA-F]+$/) }));
  const n = await one('DELETE FROM nonces WHERE nonce=$1 AND user_id=$2 RETURNING message, expires_at', [b.nonce, uid]);
  if (!n || n.expires_at < now()) throw new ApiError(400, 'bad_nonce', 'This sign-in request expired. Try again.');
  const ok = await verifyMessage({ address: b.address as Hex, message: n.message, signature: b.signature as Hex }).catch(() => false);
  if (!ok) throw new ApiError(400, 'bad_signature', 'The signature does not match this wallet');
  const address = b.address.toLowerCase();
  const owner = await one('SELECT user_id FROM wallets WHERE address=$1', [address]);
  if (owner && owner.user_id !== uid) throw new ApiError(409, 'wallet_taken', 'This wallet is linked to another account');
  if (!owner) await q('INSERT INTO wallets (address, user_id, created_at) VALUES ($1,$2,$3)', [address, uid, now()]);
  return c.json({ address });
});

// ---- deposits: USDC transfer from a linked wallet to the treasury

account.post('/deposits/verify', async (c) => {
  const uid = c.get('uid');
  if (!env.TREASURY) throw new ApiError(400, 'deposits_disabled', 'Deposits are not open yet');
  const { txHash } = await body(c, z.object({ txHash: z.string().regex(/^0x[0-9a-fA-F]{64}$/) }));
  const hash = txHash.toLowerCase() as Hex;
  if (await one('SELECT 1 FROM deposits WHERE tx_hash=$1', [hash])) throw new ApiError(409, 'already_credited', 'This deposit was already credited');
  const client = chainClient();
  const receipt = await client.getTransactionReceipt({ hash }).catch(() => null);
  const pending = new ApiError(409, 'tx_pending', 'Waiting for the network to confirm the payment');
  if (!receipt) throw pending;
  if (receipt.status !== 'success') throw new ApiError(400, 'tx_failed', 'That transaction failed on-chain');
  if ((await client.getBlockNumber()) - receipt.blockNumber + 1n < BigInt(env.CONFIRMATIONS)) throw pending;
  const mine = new Set((await q('SELECT address FROM wallets WHERE user_id=$1', [uid])).map((w) => w.address));
  const amount = parseEventLogs({ abi: erc20Abi, logs: receipt.logs, eventName: 'Transfer' })
    .filter((l) => l.address.toLowerCase() === env.USDC && l.args.to.toLowerCase() === env.TREASURY && mine.has(l.args.from.toLowerCase()))
    .reduce((n, l) => n + l.args.value, 0n);
  if (!amount) throw new ApiError(400, 'no_transfer', 'No USDC transfer from your linked wallet to the treasury in that transaction');
  const credited = Number(amount); // USDC has 6 decimals = micro-USD
  await tx(async (t) => {
    const r = await t.query('INSERT INTO deposits (tx_hash, user_id, amount, at) VALUES ($1,$2,$3,$4) ON CONFLICT DO NOTHING RETURNING tx_hash', [hash, uid, credited, now()]);
    if (!r.rows.length) throw new ApiError(409, 'already_credited', 'This deposit was already credited');
    await move(t, VAULT, uid, 'USD', credited, 'deposit', hash);
    await act(t, uid, 'deposit', `Deposited ${fmtUsd(credited)} USDC`);
  });
  return c.json({ credited });
});

// ---- withdrawals: held, then paid out by an operator
account.get('/withdrawals', async (c) => c.json(
  await q('SELECT id, amount, address, status, tx_hash AS "txHash", created_at FROM withdrawals WHERE user_id=$1 ORDER BY created_at DESC LIMIT 20', [c.get('uid')])
));

account.post('/withdrawals', async (c) => {
  const uid = c.get('uid');
  const b = await body(c, z.object({ address: z.string(), amountUsd: zUsd.min(1) }));
  const address = b.address.toLowerCase();
  if (!(await one('SELECT 1 FROM wallets WHERE address=$1 AND user_id=$2', [address, uid])))
    throw new ApiError(403, 'forbidden', 'Funds only go to wallets you have linked');
  const w = { id: id(), amount: usd(b.amountUsd), address, status: 'pending' };
  await tx(async (t) => {
    await lock(t, uid, 'USD', w.amount, 'withdraw', w.id);
    await t.query('INSERT INTO withdrawals (id, user_id, address, amount, status, created_at) VALUES ($1,$2,$3,$4,$5,$6)', [w.id, uid, address, w.amount, 'pending', now()]);
    await act(t, uid, 'withdrawal', `Requested a ${fmtUsd(w.amount)} withdrawal`);
  });
  return c.json(w);
});

/** Operator routes, header x-admin-token. */
export const admin = new Hono<AppEnv>();
admin.use('*', async (c, next) => {
  if (!env.ADMIN_TOKEN || c.req.header('x-admin-token') !== env.ADMIN_TOKEN) throw new ApiError(403, 'forbidden', 'Admin only');
  await next();
});
admin.get('/withdrawals', async (c) => c.json(await q("SELECT * FROM withdrawals WHERE status='pending' ORDER BY created_at")));
admin.post('/withdrawals/:id/:result{paid|rejected}', async (c) => {
  const { id: wid, result } = c.req.param();
  const { txHash } = await body(c, z.object({ txHash: z.string().optional() }));
  await tx(async (t) => {
    const w = await get(t, "SELECT * FROM withdrawals WHERE id=$1 AND status='pending' FOR UPDATE", [wid]);
    if (!w) throw new ApiError(404, 'not_found', 'No pending withdrawal with that id');
    if (result === 'paid') await adj(t, w.user_id, 'USD', 0, -w.amount, 'withdraw_paid', txHash ?? '');
    else await unlock(t, w.user_id, 'USD', w.amount, 'withdraw_rejected', wid);
    await t.query('UPDATE withdrawals SET status=$2, tx_hash=$3 WHERE id=$1', [wid, result, txHash ?? null]);
    await act(t, w.user_id, 'withdrawal', result === 'paid' ? `Sent ${fmtUsd(w.amount)} USDC` : `Withdrawal of ${fmtUsd(w.amount)} returned to your balance`);
  });
  return c.json({ ok: true });
});
