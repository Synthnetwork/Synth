import { randomUUID } from 'node:crypto';
import type { Context } from 'hono';
import { z } from 'zod';

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}
export const notFound = (what = 'Not found') => new ApiError(404, 'not_found', what);

export const now = () => Date.now();
export const id = () => randomUUID();
export const DAY = 86_400_000;

const M = 1_000_000n;
/** USD decimal -> micro-USD */
export const usd = (x: number) => Math.round(x * 1e6);
/** value of qty tokens at a per-1M price, rounded up (what a payer pays) */
export const cost = (qty: number, price: number) => Number((BigInt(qty) * BigInt(price) + M - 1n) / M);
/** same, rounded down (what a receiver gets) */
export const proceeds = (qty: number, price: number) => Number((BigInt(qty) * BigInt(price)) / M);
export const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export const zQty = z.number().int().positive().max(1e12);
export const zUsd = z.number().positive().max(1e9);

export async function body<T extends z.ZodType>(c: Context, schema: T): Promise<z.infer<T>> {
  let raw: unknown = {};
  try { raw = await c.req.json(); } catch { /* empty body */ }
  const r = schema.safeParse(raw);
  if (!r.success) {
    const i = r.error.issues[0];
    throw new ApiError(400, 'invalid_input', `${i.path.join('.') || 'body'}: ${i.message}`);
  }
  return r.data;
}
