// Copy of the browser client's sealing (same algorithm and constants)
export const S = globalThis.crypto.subtle, E = new TextEncoder();
const b64 = (u: ArrayBuffer | Uint8Array) => Buffer.from(u instanceof Uint8Array ? u : new Uint8Array(u)).toString('base64');
const unb64 = (s: string) => new Uint8Array(Buffer.from(s, 'base64'));
export async function clientSeal(pub: string, kid: string, payload: unknown) {
  const sp = await S.importKey('raw', unb64(pub), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const eph = await S.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const bits = await S.deriveBits({ name: 'ECDH', public: sp }, eph.privateKey, 256);
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ikm = await S.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
  const key = await S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: E.encode('synth-seal-v1') }, ikm, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const ct = await S.encrypt({ name: 'AES-GCM', iv, additionalData: E.encode(`synth-seal-v1|req|${kid}`) }, key, E.encode(JSON.stringify(payload)));
  return { envelope: { v: 1, kid, epk: b64(await S.exportKey('raw', eph.publicKey)), salt: b64(salt), iv: b64(iv), ct: b64(ct) }, key };
}
export async function clientOpen(key: CryptoKey, kid: string, s: { iv: string; ct: string }) {
  const pt = await S.decrypt({ name: 'AES-GCM', iv: unb64(s.iv), additionalData: E.encode(`synth-seal-v1|res|${kid}`) }, key, unb64(s.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}

