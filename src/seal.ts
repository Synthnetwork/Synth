import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { env } from './env.js';
import { ApiError } from './util.js';

// Mirrors the browser client: ECDH P-256 -> HKDF-SHA256(salt, info) -> AES-256-GCM, AAD "<info>|req|<kid>" / "<info>|res|<kid>"
const subtle = globalThis.crypto.subtle;
const CURVE = { name: 'ECDH', namedCurve: 'P-256' } as const;
const enc = new TextEncoder();
const b64 = (u: ArrayBuffer | Uint8Array) => Buffer.from(u instanceof Uint8Array ? u : new Uint8Array(u)).toString('base64');
const unb64 = (s: string) => new Uint8Array(Buffer.from(s, 'base64'));

let priv: CryptoKey;
let publicKey = '';
let kid = '';

export async function initSeal() {
  let jwk: JsonWebKey | null = env.SEAL_PRIVATE_KEY ? JSON.parse(env.SEAL_PRIVATE_KEY) : null;
  if (!jwk && env.SEAL_KEY_FILE && existsSync(env.SEAL_KEY_FILE)) jwk = JSON.parse(readFileSync(env.SEAL_KEY_FILE, 'utf8'));
  if (!jwk) {
    const kp = await subtle.generateKey(CURVE, true, ['deriveBits']);
    jwk = await subtle.exportKey('jwk', kp.privateKey);
    if (env.SEAL_KEY_FILE) {
      mkdirSync(dirname(env.SEAL_KEY_FILE), { recursive: true });
      writeFileSync(env.SEAL_KEY_FILE, JSON.stringify(jwk), { mode: 0o600 });
    }
  }
  priv = await subtle.importKey('jwk', jwk, CURVE, false, ['deriveBits']);
  const pub = await subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y }, CURVE, true, []);
  const raw = await subtle.exportKey('raw', pub);
  publicKey = b64(raw);
  kid = createHash('sha256').update(new Uint8Array(raw)).digest('hex').slice(0, 16);
}

export const sealConfig = () => ({ kid, publicKey, scheme: 'ECDH-P256 + HKDF-SHA256 + AES-256-GCM' });

async function deriveKey(shared: ArrayBuffer, salt: Uint8Array) {
  const ikm = await subtle.importKey('raw', shared, 'HKDF', false, ['deriveKey']);
  return subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode(env.SEAL_INFO) }, ikm,
    { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export type Envelope = { v: number; kid: string; epk: string; salt: string; iv: string; ct: string };

export async function openEnvelope(e: Envelope): Promise<{ body: unknown; key: CryptoKey }> {
  if (e?.v !== 1 || e.kid !== kid) throw new ApiError(400, 'bad_seal', 'This request was sealed for a different key. Reload the app.');
  try {
    const epk = await subtle.importKey('raw', unb64(e.epk), CURVE, false, []);
    const shared = await subtle.deriveBits({ name: 'ECDH', public: epk }, priv, 256);
    const key = await deriveKey(shared, unb64(e.salt));
    const pt = await subtle.decrypt({ name: 'AES-GCM', iv: unb64(e.iv), additionalData: enc.encode(`${env.SEAL_INFO}|req|${kid}`) }, key, unb64(e.ct));
    return { body: JSON.parse(new TextDecoder().decode(pt)), key };
  } catch {
    throw new ApiError(400, 'bad_seal', 'Could not open the sealed request');
  }
}

export async function seal(key: CryptoKey, obj: unknown) {
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const ct = await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(`${env.SEAL_INFO}|res|${kid}`) }, key, enc.encode(JSON.stringify(obj)));
  return { iv: b64(iv), ct: b64(ct) };
}
