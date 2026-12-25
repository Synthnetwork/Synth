import { allModels, get, q, type Q } from './db.js';
import { ApiError, now } from './util.js';

export const VAULT = 'vault';
export const FEE = 'fee';
export const loopOwner = (id: string) => `loop:${id}`;

function short(owner: string, asset: string) {
  if (asset === 'USD') return new ApiError(400, 'insufficient_funds', owner.startsWith('loop:') ? 'Not enough USD in this Loop' : 'Not enough USD');
  const name = allModels().find((m) => m.id === asset)?.name ?? asset;
  return new ApiError(402, 'insufficient_credits', `You need more ${name} credits`);
}

/** Change a balance and write a ledger row. Throws (rolling back the transaction) if it would go negative. */
export async function adj(c: Q, owner: string, asset: string, dAvail: number, dLocked: number, kind: string, detail = '') {
  if (!dAvail && !dLocked) return;
  const r = await get(c,
    `INSERT INTO balances (owner, asset, available, locked) VALUES ($1, $2, $3, $4)
     ON CONFLICT (owner, asset) DO UPDATE SET available = balances.available + EXCLUDED.available, locked = balances.locked + EXCLUDED.locked
     RETURNING available, locked`, [owner, asset, dAvail, dLocked]);
  if (owner !== VAULT && owner !== FEE && (r.available < 0 || r.locked < 0)) throw short(owner, asset);
  await c.query('INSERT INTO ledger (owner, asset, d_available, d_locked, kind, detail, at) VALUES ($1,$2,$3,$4,$5,$6,$7)',
    [owner, asset, dAvail, dLocked, kind, detail, now()]);
}

export async function move(c: Q, from: string, to: string, asset: string, amt: number, kind: string, detail = '') {
  await adj(c, from, asset, -amt, 0, kind, detail);
  await adj(c, to, asset, amt, 0, kind, detail);
}
export const lock = (c: Q, o: string, a: string, amt: number, kind: string, d = '') => adj(c, o, a, -amt, amt, kind, d);
export const unlock = (c: Q, o: string, a: string, amt: number, kind: string, d = '') => adj(c, o, a, amt, -amt, kind, d);

export async function available(c: Q, owner: string, asset: string): Promise<number> {
  return (await get(c, 'SELECT available FROM balances WHERE owner=$1 AND asset=$2', [owner, asset]))?.available ?? 0;
}

export async function balancesOf(owner: string) {
  const out: Record<string, { available: number; locked: number }> = { USD: { available: 0, locked: 0 } };
  for (const m of allModels()) out[m.id] = { available: 0, locked: 0 };
  for (const r of await q('SELECT asset, available, locked FROM balances WHERE owner=$1', [owner])) {
    out[r.asset] = { available: r.available, locked: r.locked };
  }
  return out;
}

/** One line in the user's Activity list. kind is used by the frontend as a CSS class. */
export async function act(c: Q, uid: string, kind: string, title: string) {
  if (uid.startsWith('loop:') || uid === VAULT || uid === FEE) return;
  await c.query('INSERT INTO activity (user_id, kind, title, at) VALUES ($1,$2,$3,$4)', [uid, kind, title, now()]);
}

/** "1.5M", "250K": same shape the frontend prints */
export const fmtQty = (n: number) => (n >= 999_995_000 ? `${+(n / 1e9).toFixed(2)}B` : n >= 999_950 ? `${+(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : `${n}`); // thresholds stop 999,972 printing as 1000K
export const fmtUsd = (micro: number) => `$${(micro / 1e6).toFixed(2)}`;
export const modelName = (id: string) => allModels().find((m) => m.id === id)?.name ?? id;
