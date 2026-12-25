import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { requireAuth, type AppEnv } from './auth.js';
import { initDb } from './db.js';
import { account, admin, open } from './routes/account.js';
import { earn } from './routes/earn.js';
import { infer } from './routes/infer.js';
import { loops, v1 } from './routes/loops.js';
import { trade } from './routes/trade.js';
import { initSeal } from './seal.js';
import { checkEnv, env } from './env.js';
import { serveSpa } from './static.js';
import { ApiError } from './util.js';

export async function createApp() {
  checkEnv();
  await initDb();
  await initSeal();
  const app = new Hono<AppEnv>();
  app.use('*', cors({ origin: env.APP_ORIGIN }));
  app.use('*', async (c, next) => {
    await next();
    c.header('x-content-type-options', 'nosniff');
    c.header('referrer-policy', 'no-referrer');
    if (/^\/(api|v1|admin)\//.test(c.req.path)) c.header('cache-control', 'no-store');
  });
  app.onError((e, c) => {
    const err = e instanceof ApiError ? e : null;
    if (!err) console.error(e instanceof Error ? e.stack : e); // never includes prompt text: handlers don't put it in errors
    const status = (err?.status ?? 500) as 500;
    const code = err?.code ?? 'internal', message = err?.message ?? 'Something went wrong';
    if (c.req.path.startsWith('/v1/')) return c.json({ error: { message, type: code, code } }, status);
    return c.json({ error: message, code }, status);
  });
  app.notFound((c) => c.json({ error: 'Not found', code: 'not_found' }, 404));

  app.get('/health', (c) => c.json({ ok: true }));
  app.route('/', open); // /api/config, /api/auth/dev: no sign-in
  app.use('/api/*', requireAuth);
  for (const r of [account, trade, earn, infer, loops]) app.route('/api', r);
  app.route('/admin', admin);
  app.route('/v1', v1);
  // attestation evidence is public (the SDK fetches it without credentials); chat and receipts need sign-in
  if (env.STATIC_DIR) app.get('*', serveSpa(env.STATIC_DIR));
  return app;
}
