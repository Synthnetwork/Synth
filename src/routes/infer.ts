import { Hono } from 'hono';
import { z } from 'zod';
import type { AppEnv } from '../auth.js';
import { model, tx, zModel, type Model } from '../db.js';
import { env } from '../env.js';
import { adj, available, lock, unlock } from '../ledger.js';
import { openEnvelope, seal, type Envelope } from '../seal.js';
import { complete, promptBound } from '../upstream.js';
import { ApiError } from '../util.js';
import { rentalLeft, useRentals } from './earn.js';

export const zMessages = z.array(z.object({ role: z.enum(['system', 'user', 'assistant']), content: z.string().max(100_000) })).min(1).max(20);

export const infer = new Hono<AppEnv>();

// Never log or store prompts or answers: only ids and token counts leave this handler.
infer.post('/infer', async (c) => {
  const uid = c.get('uid');
  const { body: raw, key } = await openEnvelope(await c.req.json<Envelope>().catch(() => ({} as Envelope)));
  const r = z.object({ model: zModel, messages: zMessages }).safeParse(raw);
  if (!r.success) throw new ApiError(400, 'invalid_input', 'The sealed request is not a valid chat');
  const m = model(r.data.model);
  const reserved = await holdCredits(uid, m, promptBound(r.data.messages) + env.MAX_TOKENS);
  let out;
  try { out = await complete(m, r.data.messages, env.MAX_TOKENS); }
  catch (e) { await releaseHold(uid, m, reserved); throw e; }
  const charged = await chargeUsage(uid, m, reserved, out.usage.total_tokens);
  return c.json({ sealed: await seal(key, { content: out.content, charged, live: out.live }) });
});

/** Reserve what rentals don't cover, so two requests can't spend the same credits. */
export async function holdCredits(uid: string, m: Model, est: number) {
  return tx(async (t) => {
    const own = Math.max(0, est - (await rentalLeft(t, uid, m.id)));
    if (own > (await available(t, uid, m.id)))
      throw new ApiError(402, 'insufficient_credits', `You need about ${Math.ceil(est / 1000)}K ${m.name} credits for this message. Buy or rent some to continue.`);
    if (own) await lock(t, uid, m.id, own, 'inference_hold');
    return own;
  });
}

export const releaseHold = (uid: string, m: Model, reserved: number) => tx((t) => unlock(t, uid, m.id, reserved, 'inference_release'));

/** Spend `total` tokens: rentals first, then the hold; the rest of the hold goes back. */
export async function chargeUsage(uid: string, m: Model, reserved: number, total: number) {
  return tx(async (t) => {
    const fromRentals = await useRentals(t, uid, m.id, total);
    const own = total - fromRentals;
    const fromHold = Math.min(own, reserved);
    // spent credits are consumed by the model, so they leave the system
    await adj(t, uid, m.id, reserved - fromHold, -reserved, 'inference', `${total} tokens`);
    // rare: the estimate was low; take what is free and no more, the answer is already made
    const extra = Math.min(own - fromHold, await available(t, uid, m.id));
    if (extra > 0) await adj(t, uid, m.id, -extra, 0, 'inference', 'over estimate');
    return { total: fromRentals + fromHold + Math.max(0, extra), fromRentals };
  });
}
