import { createHash, randomBytes } from 'node:crypto';
import { Hono } from 'hono';
import { mnemonicToAccount } from 'viem/accounts';
import { z } from 'zod';
import { limit, type AppEnv } from '../auth.js';
import { allModels, get, model, one, q, tx, zModel } from '../db.js';
import { env } from '../env.js';
import { act, adj, available, balancesOf, fmtUsd, lock, loopOwner, move, unlock } from '../ledger.js';
import { asks, execBuy, planBuy } from '../market.js';
import { complete, promptBound } from '../upstream.js';
import { ApiError, body, cost, id, now, usd, zUsd } from '../util.js';
import { zMessages } from './infer.js';

/** Fee address of Loop number idx, derived from the operator's deposit key. Null when Loop fees are off-chain only. */
export const loopAddress = (idx: number) => (env.LOOP_MNEMONIC ? mnemonicToAccount(env.LOOP_MNEMONIC, { addressIndex: idx }).address.toLowerCase() : null);

const hashKey = (k: string) => createHash('sha256').update(k).digest('hex');
const newKey = () => `sk_loop_${randomBytes(24).toString('base64url')}`;
const today = () => new Date().toISOString().slice(0, 10);

async function view(l: any) {
  const fresh = l.spent_day === today();
  return {
    id: l.id, name: l.name, model: l.model, status: l.status, keyPrefix: l.key_prefix,
    depositAddress: l.address, dailyLimit: l.daily_limit, feesReceived: l.fees_received,
    today: { calls: fresh ? l.calls_today : 0, spentUsd: fresh ? l.spent_today : 0 },
    balances: await balancesOf(loopOwner(l.id)), createdAt: l.created_at,
  };
}
async function mine(uid: string, loopId: string) {
  const l = await one('SELECT * FROM loops WHERE id=$1 AND user_id=$2', [loopId, uid]);
  if (!l) throw new ApiError(404, 'not_found', 'Loop not found');
  return l;
}
const reload = async (loopId: string) => view(await one('SELECT * FROM loops WHERE id=$1', [loopId]));

export const loops = new Hono<AppEnv>();

loops.get('/loops', async (c) => c.json(await Promise.all((await q('SELECT * FROM loops WHERE user_id=$1 ORDER BY created_at', [c.get('uid')])).map(view))));

loops.post('/loops', async (c) => {
  const uid = c.get('uid');
  const b = await body(c, z.object({ name: z.string().trim().min(1).max(40), model: zModel, dailyLimitUsd: z.number().min(0).max(1e6) }));
  const apiKey = newKey(), loopId = id();
  await tx(async (t) => {
    const { idx } = await get(t, 'INSERT INTO loops (id, user_id, name, model, status, daily_limit, key_hash, key_prefix, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING idx',
      [loopId, uid, b.name, b.model, 'active', usd(b.dailyLimitUsd), hashKey(apiKey), apiKey.slice(0, 12), now()]);
    await t.query('UPDATE loops SET address=$2 WHERE id=$1', [loopId, loopAddress(idx)]);
    await act(t, uid, 'loop', `Created Loop "${b.name}"`);
  });
  return c.json({ apiKey, loop: await reload(loopId) });
});

loops.patch('/loops/:id', async (c) => {
  const l = await mine(c.get('uid'), c.req.param('id'));
  const b = await body(c, z.object({ status: z.enum(['active', 'paused']).optional(), name: z.string().trim().min(1).max(40).optional(), dailyLimitUsd: z.number().min(0).max(1e6).optional() }));
  await q('UPDATE loops SET status=coalesce($2, status), name=coalesce($3, name), daily_limit=coalesce($4, daily_limit) WHERE id=$1',
    [l.id, b.status ?? null, b.name ?? null, b.dailyLimitUsd === undefined ? null : usd(b.dailyLimitUsd)]);
  return c.json(await reload(l.id));
});

loops.post('/loops/:id/rotate-key', async (c) => {
  const l = await mine(c.get('uid'), c.req.param('id'));
  const apiKey = newKey();
  await q('UPDATE loops SET key_hash=$2, key_prefix=$3 WHERE id=$1', [l.id, hashKey(apiKey), apiKey.slice(0, 12)]);
  return c.json({ apiKey, loop: await reload(l.id) });
});

loops.post('/loops/:id/:dir{fund|withdraw}', async (c) => {
  const uid = c.get('uid');
  const l = await mine(uid, c.req.param('id'));
  const { amountUsd } = await body(c, z.object({ amountUsd: zUsd }));
  const fund = c.req.param('dir') === 'fund', amount = usd(amountUsd);
  await tx(async (t) => {
    if (fund) await move(t, uid, loopOwner(l.id), 'USD', amount, 'loop_fund', l.id);
    else await move(t, loopOwner(l.id), uid, 'USD', amount, 'loop_withdraw', l.id);
    await act(t, uid, 'loop', fund ? `Added ${fmtUsd(amount)} to Loop "${l.name}"` : `Moved ${fmtUsd(amount)} from Loop "${l.name}" to your wallet`);
  });
  return c.json(await reload(l.id));
});

/** OpenAI-compatible API for agents. Auth: Bearer sk_loop_... Spends the Loop's credits first, buys what is missing with its USD. */
export const v1 = new Hono();

async function loopFromKey(auth: string | undefined) {
  const key = auth?.match(/^Bearer (sk_loop_.+)$/)?.[1];
  const l = key && (await one('SELECT * FROM loops WHERE key_hash=$1', [hashKey(key)]));
  if (!l) throw new ApiError(401, 'unauthenticated', 'Invalid Loop API key');
  if (l.status !== 'active') throw new ApiError(403, 'loop_paused', 'This Loop is paused');
  limit(`loop:${l.id}`, 60);
  return l;
}

v1.get('/models', async (c) => {
  await loopFromKey(c.req.header('authorization'));
  return c.json({ object: 'list', data: allModels().map((m) => ({ id: m.id, object: 'model', owned_by: m.maker })) });
});

v1.post('/chat/completions', async (c) => {
  const l = await loopFromKey(c.req.header('authorization'));
  const b = await body(c, z.object({ model: zModel.optional(), messages: zMessages, max_tokens: z.number().int().positive().optional(), stream: z.literal(false).optional() }).passthrough());
  const m = model(b.model ?? l.model);
  const maxTokens = Math.min(b.max_tokens ?? env.MAX_TOKENS, env.MAX_TOKENS);
  const est = promptBound(b.messages) + maxTokens;
  const owner = loopOwner(l.id);

  // Hold credits the Loop already has, and USD for the rest at the worst-case (issue) price.
  const hold = await tx(async (t) => {
    const cur = await get(t, 'SELECT spent_today, spent_day, daily_limit FROM loops WHERE id=$1 FOR UPDATE', [l.id]);
    const credits = Math.min(est, await available(t, owner, m.id));
    const usdHold = cost(est - credits, m.list);
    const spent = cur.spent_day === today() ? cur.spent_today : 0;
    if (cur.daily_limit && spent + usdHold > cur.daily_limit) throw new ApiError(429, 'daily_limit', 'This Loop reached its daily limit');
    if (credits) await lock(t, owner, m.id, credits, 'inference_hold');
    if (usdHold) await lock(t, owner, 'USD', usdHold, 'inference_hold', m.id);
    return { credits, usd: usdHold };
  });
  const release = (t: any) => Promise.all([unlock(t, owner, m.id, hold.credits, 'inference_release'), unlock(t, owner, 'USD', hold.usd, 'inference_release', m.id)]);

  let out;
  try { out = await complete(m, b.messages, maxTokens); }
  catch (e) { await tx(release); throw e; }

  await tx(async (t) => {
    await unlock(t, owner, m.id, hold.credits, 'inference_release');
    await unlock(t, owner, 'USD', hold.usd, 'inference_release', m.id);
    const total = out.usage.total_tokens;
    const missing = Math.max(0, total - (await available(t, owner, m.id)));
    let spentUsd = 0;
    if (missing) {
      const p = planBuy(await asks(t, m.id, owner, null, true), missing, m.list);
      if (p.bookValue + p.restValue > (await available(t, owner, 'USD'))) {
        // shortcut: the answer is already made; charge what the Loop can pay and log the shortfall
        console.warn(`loop ${l.id} could not cover ${missing} tokens`);
      } else {
        await execBuy(t, owner, m, p, 'inference', true);
        spentUsd = p.bookValue + p.restValue;
      }
    }
    await adj(t, owner, m.id, -Math.min(total, await available(t, owner, m.id)), 0, 'inference', `${total} tokens`);
    await t.query(`UPDATE loops SET spent_today = CASE WHEN spent_day=$2 THEN spent_today ELSE 0 END + $3,
      calls_today = CASE WHEN spent_day=$2 THEN calls_today ELSE 0 END + 1, spent_day=$2 WHERE id=$1`, [l.id, today(), spentUsd]);
  });

  return c.json({
    id: `chatcmpl-${id()}`, object: 'chat.completion', created: Math.floor(now() / 1000), model: m.id,
    choices: [{ index: 0, message: { role: 'assistant', content: out.content }, finish_reason: 'stop' }],
    usage: out.usage,
  });
});
