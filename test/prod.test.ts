// Production code paths: Privy access tokens, the real OpenRouter client (against a local stand-in), mainnet start checks.
import { createServer } from 'node:http';
import { SignJWT, exportSPKI, generateKeyPair } from 'jose';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { clientOpen, clientSeal } from './client.js';

const APP = 'test-privy-app';
const { publicKey, privateKey } = await generateKeyPair('ES256');
process.env.AUTH_MODE = 'privy';
process.env.PRIVY_APP_ID = APP;
process.env.PRIVY_VERIFICATION_KEY = await exportSPKI(publicKey);

// stand-in for OpenRouter that records what it was sent
const seen: any[] = [];
const upstream = createServer((req, res) => {
  let raw = '';
  req.on('data', (d) => (raw += d));
  req.on('end', () => {
    seen.push({ url: req.url, auth: req.headers.authorization, beta: req.headers['anthropic-beta'], body: JSON.parse(raw) });
    res.setHeader('content-type', 'application/json');
    if (req.url?.startsWith('/v1/messages')) {
      const msg = (content: any[], stop: string, usage: any) =>
        res.end(JSON.stringify({ id: 'msg_1', type: 'message', role: 'assistant', model: 'claude-opus-5-6', content, stop_reason: stop, usage }));
      const use = (i: number, o: number) => ({ input_tokens: i, output_tokens: o, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 });
      if (raw.includes('claude-refuses')) return msg([], 'refusal', { ...use(12, 0), iterations: null });
      if (raw.includes('claude-falls-back'))
        return msg([{ type: 'fallback', from: { model: 'claude-opus-5-6' }, to: { model: 'claude-opus-4-8' } }, { type: 'text', text: 'fallback answer' }], 'end_turn',
          { ...use(12, 6), iterations: [{ type: 'message', ...use(12, 3) }, { type: 'fallback_message', ...use(12, 6) }] });
      return msg([{ type: 'thinking', thinking: '', signature: 's' }, { type: 'text', text: 'claude answer' }], 'end_turn', { ...use(20, 7), iterations: null });
    }
    if (raw.includes('provider-fails')) return res.end(JSON.stringify({ error: { message: 'No endpoints found', code: 404 } }));
    res.end(JSON.stringify({ choices: [{ message: { role: 'assistant', content: 'real answer' } }], usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 } }));
  });
});
await new Promise<void>((r) => upstream.listen(55433, r));
process.env.OPENROUTER_API_KEY = 'sk-or-test';
process.env.OPENROUTER_URL = 'http://127.0.0.1:55433/api/v1/chat/completions';
process.env.ANTHROPIC_API_KEY = 'sk-ant-test';
process.env.ANTHROPIC_BASE_URL = 'http://127.0.0.1:55433';

const { createApp } = await import('../src/app.js');
const { env, checkEnv } = await import('../src/env.js');
let app: Awaited<ReturnType<typeof createApp>>;
beforeAll(async () => { app = await createApp(); });
afterAll(() => { upstream.close(); });

const privyToken = (sub: string, opts: { aud?: string; iss?: string; exp?: string } = {}) =>
  new SignJWT({ sid: 's1' }).setProtectedHeader({ alg: 'ES256' }).setSubject(sub).setIssuer(opts.iss ?? 'privy.io')
    .setAudience(opts.aud ?? APP).setIssuedAt().setExpirationTime(opts.exp ?? '1h').sign(privateKey);
const get = (path: string, token: string) => app.request(path, { headers: { authorization: `Bearer ${token}` } });

describe('privy', () => {
  it('accepts a valid access token and creates the user once', async () => {
    const t = await privyToken('did:privy:abc123');
    const r1 = await get('/api/me', t);
    expect(r1.status).toBe(200);
    const id1 = ((await r1.json()) as any).user.id;
    const id2 = ((await (await get('/api/me', t)).json()) as any).user.id;
    expect(id2).toBe(id1);
  });
  it('rejects wrong audience, wrong issuer, expired, and dev tokens', async () => {
    for (const t of [
      await privyToken('did:privy:x', { aud: 'other-app' }),
      await privyToken('did:privy:x', { iss: 'evil.io' }),
      await privyToken('did:privy:x', { exp: '-1m' }),
      'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ4In0.sig',
    ]) expect((await get('/api/me', t)).status).toBe(401);
    expect((await app.request('/api/auth/dev', { method: 'POST', body: '{"name":"x"}' })).status).toBe(404);
  });
});

describe('openrouter', () => {
  it('sends the upstream slug and key, charges the real token count, marks the answer live', async () => {
    const t = await privyToken('did:privy:chatter');
    const post = (path: string, body: unknown) => app.request(path, { method: 'POST', headers: { authorization: `Bearer ${t}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    await post('/api/faucet', {});
    await post('/api/orders', { model: 'llama-3.3-70b', side: 'buy', type: 'market', qty: 1_000_000 });
    const cfg: any = await (await app.request('/api/config')).json();
    expect(cfg.models[0].live).toBe(true);
    expect(cfg.models[0]).toMatchObject({ id: 'deepseek-v3', list: 1_200_000, floor: 960_000 }); // covers DeepSeek's $1.03/M reply price
    expect(cfg.models[1]).toMatchObject({ id: 'llama-3.3-70b', list: 920_000, floor: 736_000 }); // covers Llama's $0.79/M reply price
    const { envelope, key } = await clientSeal(cfg.seal.publicKey, cfg.seal.kid, { model: 'llama-3.3-70b', messages: [{ role: 'user', content: 'hi' }] });
    const r: any = await (await post('/api/infer', envelope)).json();
    const out = await clientOpen(key, cfg.seal.kid, r.sealed);
    expect(out).toEqual({ content: 'real answer', charged: { total: 15, fromRentals: 0 }, live: true });
    expect(seen.at(-1)).toMatchObject({ auth: 'Bearer sk-or-test', body: { model: 'meta-llama/llama-3.3-70b-instruct', max_tokens: 1024, messages: [{ role: 'user', content: 'hi' }] } });
    const me: any = await (await get('/api/me', t)).json();
    expect(me.balances['llama-3.3-70b']).toEqual({ available: 1_000_000 - 15, locked: 0 });
  });
  it('an upstream error inside a 200 charges nothing and releases the hold', async () => {
    const t = await privyToken('did:privy:chatter');
    const before: any = await (await get('/api/me', t)).json();
    const cfg: any = await (await app.request('/api/config')).json();
    const { envelope } = await clientSeal(cfg.seal.publicKey, cfg.seal.kid, { model: 'llama-3.3-70b', messages: [{ role: 'user', content: 'provider-fails' }] });
    const r = await app.request('/api/infer', { method: 'POST', headers: { authorization: `Bearer ${t}`, 'content-type': 'application/json' }, body: JSON.stringify(envelope) });
    expect(r.status).toBe(502);
    const after: any = await (await get('/api/me', t)).json();
    expect(after.balances['llama-3.3-70b']).toEqual(before.balances['llama-3.3-70b']);
  });
});

describe('anthropic', () => {
  const setup = async () => {
    const t = await privyToken('did:privy:claude-user');
    const post = (path: string, body: unknown) => app.request(path, { method: 'POST', headers: { authorization: `Bearer ${t}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    await post('/api/faucet', {});
    await post('/api/orders', { model: 'claude-opus-5.6', side: 'buy', type: 'market', qty: 20_000 });
    const cfg: any = await (await app.request('/api/config')).json();
    const ask = async (content: string) => {
      const { envelope, key } = await clientSeal(cfg.seal.publicKey, cfg.seal.kid, { model: 'claude-opus-5.6', messages: [{ role: 'system', content: 'be brief' }, { role: 'user', content }] });
      const r = await post('/api/infer', envelope);
      return { status: r.status, out: r.status === 200 ? await clientOpen(key, cfg.seal.kid, ((await r.json()) as any).sealed) : null };
    };
    const credits = async () => ((await (await get('/api/me', t)).json()) as any).balances['claude-opus-5.6'];
    return { cfg, ask, credits };
  };
  it('calls the Messages API with the key, fallbacks and effort, and charges prompt + reply tokens', async () => {
    const { cfg, ask, credits } = await setup();
    expect(cfg.models.find((m: any) => m.id === 'claude-opus-5.6')).toMatchObject({ list: 28_000_000, live: true, provider: 'anthropic.com' });
    const before = await credits();
    expect(await ask('hi')).toEqual({ status: 200, out: { content: 'claude answer', charged: { total: 27, fromRentals: 0 }, live: true } });
    expect(seen.at(-1)).toMatchObject({
      url: '/v1/messages', auth: 'Bearer sk-ant-test', beta: 'server-side-fallback-2026-07-01',
      body: { model: 'claude-opus-5-6', max_tokens: 1024, system: 'be brief', messages: [{ role: 'user', content: 'hi' }], fallbacks: 'default', output_config: { effort: 'low' } },
    });
    expect(await credits()).toEqual({ available: before.available - 27, locked: 0 });
  });
  it('after a fallback, charges every attempt', async () => {
    const { ask, credits } = await setup();
    const before = await credits();
    expect((await ask('claude-falls-back')).out).toMatchObject({ content: 'fallback answer', charged: { total: 12 + 3 + 12 + 6 } });
    expect(await credits()).toEqual({ available: before.available - 33, locked: 0 });
  });
  it('a refusal charges nothing and releases the hold', async () => {
    const { ask, credits } = await setup();
    const before = await credits();
    expect((await ask('claude-refuses')).status).toBe(502);
    expect(await credits()).toEqual(before);
  });
});

describe('mainnet start checks', () => {
  it('refuses to start without the production settings', () => {
    const saved = { ...env };
    Object.assign(env, { MAINNET: true, DATABASE_URL: '', TREASURY: null, SEAL_PRIVATE_KEY: '', ADMIN_TOKEN: 'short', APP_ORIGIN: '*', CHAIN_ID: 84532 });
    try {
      expect(() => checkEnv()).toThrow(/DATABASE_URL[\s\S]*TREASURY_ADDRESS[\s\S]*SEAL_PRIVATE_KEY[\s\S]*ADMIN_TOKEN[\s\S]*APP_ORIGIN[\s\S]*NETWORK=base/);
      Object.assign(env, { DATABASE_URL: 'postgres://x', TREASURY: '0x' + '1'.repeat(40), SEAL_PRIVATE_KEY: '{}', ADMIN_TOKEN: 'x'.repeat(32), APP_ORIGIN: 'https://app.example.com', CHAIN_ID: 8453 });
      expect(() => checkEnv()).not.toThrow();
    } finally { Object.assign(env, saved); }
  });
});
