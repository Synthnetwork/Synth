import { createMiddleware } from 'hono/factory';
import { sign, verify } from 'hono/jwt';
import { createRemoteJWKSet, importSPKI, jwtVerify, type JWTVerifyGetKey, type KeyLike } from 'jose';
import { one, q } from './db.js';
import { env } from './env.js';
import { ApiError, id, now } from './util.js';

export type AppEnv = { Variables: { uid: string } };

const unauth = () => new ApiError(401, 'unauthenticated', 'Sign in to continue');

export async function devToken(uid: string) {
  return sign({ sub: uid, exp: Math.floor(now() / 1000) + 30 * 86400 }, env.JWT_SECRET, 'HS256');
}

let privyKey: Promise<KeyLike | JWTVerifyGetKey> | undefined;
/** Privy access tokens: ES256, issuer privy.io, audience = app id. Key from the dashboard PEM, else the app's JWKS. */
async function privyUser(token: string) {
  privyKey ??= env.PRIVY_VERIFICATION_KEY
    ? importSPKI(env.PRIVY_VERIFICATION_KEY, 'ES256')
    : Promise.resolve(createRemoteJWKSet(new URL(`https://auth.privy.io/api/v1/apps/${env.PRIVY_APP_ID}/jwks.json`)));
  const key = await privyKey;
  const { payload } = await jwtVerify(token, key as any, { issuer: 'privy.io', audience: env.PRIVY_APP_ID, algorithms: ['ES256'] });
  const did = payload.sub!;
  await q('INSERT INTO users (id, name, privy_did, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT (privy_did) DO NOTHING',
    [id(), did.slice(-8), did, now()]);
  return (await one('SELECT id FROM users WHERE privy_did=$1', [did])).id as string;
}

// shortcut: in-memory fixed window per process; move to Redis when running more than one instance
const hits = new Map<string, { n: number; t: number }>();
function rateLimit(key: string, max: number) {
  const t = Math.floor(now() / 60_000);
  const h = hits.get(key);
  if (!h || h.t !== t) { hits.set(key, { n: 1, t }); return; }
  if (++h.n > max) throw new ApiError(429, 'rate_limited', 'Too many requests. Try again in a minute.');
}
export const limit = (key: string, max: number) => rateLimit(key, max);

export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const token = c.req.header('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw unauth();
  let uid: string;
  try {
    uid = env.AUTH_MODE === 'dev' ? String((await verify(token, env.JWT_SECRET, 'HS256')).sub) : await privyUser(token);
  } catch (e) {
    console.warn(`auth rejected: ${(e as Error)?.name}: ${(e as Error)?.message}`.slice(0, 200)); // reason only, never the token
    throw unauth();
  }
  if (!(await one('SELECT 1 FROM users WHERE id=$1', [uid]))) throw unauth();
  c.set('uid', uid);
  rateLimit(uid, 120);
  if (c.req.path === '/api/infer') rateLimit(`${uid}:infer`, 20);
  await next();
});
