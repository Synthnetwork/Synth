import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import pg from 'pg';
import { z } from 'zod';
import { env } from './env.js';
import { notFound } from './util.js';

export type Q = { query: (sql: string, params?: unknown[]) => Promise<{ rows: any[] }> };

let base: Q;
let runTx: <T>(fn: (c: Q) => Promise<T>) => Promise<T>;

export async function initDb() {
  const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');
  if (env.DATABASE_URL) {
    pg.types.setTypeParser(20, Number); // int8 -> number; amounts stay far below 2^53
    const pool = new pg.Pool({ connectionString: env.DATABASE_URL, max: Number(process.env.DB_POOL_MAX ?? 10) });
    base = pool;
    runTx = async (fn) => {
      const c = await pool.connect();
      try {
        await c.query('BEGIN');
        const r = await fn(c);
        await c.query('COMMIT');
        return r;
      } catch (e) {
        await c.query('ROLLBACK');
        throw e;
      } finally { c.release(); }
    };
    await pool.query(schema);
  } else {
    const lite = new PGlite(env.PGLITE_DIR, { parsers: { 20: (v: string) => Number(v) } });
    base = lite;
    runTx = (fn) => lite.transaction((t) => fn(t));
    await lite.exec(schema);
  }
  await loadModels();
}

export const q = async (sql: string, p: unknown[] = []) => (await base.query(sql, p)).rows;
export const one = async (sql: string, p: unknown[] = []) => (await base.query(sql, p)).rows[0];
export const all = async (c: Q, sql: string, p: unknown[] = []) => (await c.query(sql, p)).rows;
export const get = async (c: Q, sql: string, p: unknown[] = []) => (await c.query(sql, p)).rows[0];
export const db = (): Q => base;
export const tx = <T>(fn: (c: Q) => Promise<T>) => runTx(fn);

export type Model = {
  id: string; name: string; maker: string; logo: string; color: string;
  list: number; floor: number; upstream_model: string; provider: 'openrouter' | 'anthropic';
};
let models: Model[] = [];
export async function loadModels() {
  models = (await q("SELECT * FROM models WHERE provider <> 'retired' ORDER BY sort"))
    .map((m) => ({ ...m, floor: Math.round(m.list * env.REDEEM_RATIO) }));
}
export const allModels = () => models;
export const model = (id: string) => {
  const m = models.find((x) => x.id === id);
  if (!m) throw notFound('Unknown model');
  return m;
};
export const zModel = z.string().refine((id) => models.some((m) => m.id === id), 'unknown model');
