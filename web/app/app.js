// Synth app: one file, no build step. Talks to the Synth API on the same origin.
const root = document.getElementById('root');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

let cfg, me, token = localStorage.getItem('synth.token');
let privy = null; // set when the server runs AUTH_MODE=privy
let privyPending = false; // Sign in clicked before Privy finished loading
const S = { trade: { tab: 'book', side: 'buy', type: 'market' }, earn: { tab: 'rent' }, pos: { side: 'long' } };

// ---------- format ----------
const nf = (d) => new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (micro) => { const v = micro / 1e6; return (v < 0 ? '-$' : '$') + nf(Math.abs(v) > 0 && Math.abs(v) < 0.01 ? 4 : 2).format(Math.abs(v)); };
const per1M = (micro) => '$' + nf(3).format(micro / 1e6);
const qty = (n) => (n >= 999_995_000 ? `${+(n / 1e9).toFixed(2)}B` : n >= 999_950 ? `${+(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : `${n}`); // thresholds stop 999,980 printing as 1000K
const pct = (x) => `${x >= 0 ? '+' : ''}${(x * 100).toFixed(2)}%`;
const when = (ts) => {
  const d = ts - Date.now(), a = Math.abs(d), u = a < 3.6e6 ? [6e4, 'min'] : a < 8.64e7 ? [3.6e6, 'h'] : [8.64e7, 'd'];
  const n = Math.max(1, Math.round(a / u[0]));
  return d > 0 ? `in ${n}${u[1] === 'min' ? ' min' : u[1]}` : `${n}${u[1] === 'min' ? ' min' : u[1]} ago`;
};
const day = (ts) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const M = (id) => cfg.models.find((m) => m.id === id) ?? { id, name: id, color: '#555', maker: '' };
const LOGOS = ['deepseek', 'meta', 'qwen', 'anthropic']; // files in web/app/logos/ (lobehub icons, MIT)
const mdl = (id) => { const m = M(id); return `<span class="mdl">${LOGOS.includes(m.logo) ? `<i class="logo"><img src="logos/${m.logo}.svg" alt=""></i>` : `<i style="background:${esc(m.color)}">${esc(m.name[0])}</i>`}${esc(m.name)}</span>`; };
const modelOptions = (sel) => cfg.models.map((m) => `<option value="${m.id}" ${m.id === sel ? 'selected' : ''}>${esc(m.name)}</option>`).join('');
const toQty = (v) => Math.round(Number(v) * 1e6); // inputs are in millions of credits
const owned = (id) => me.balances[id]?.available ?? 0;

// ---------- api ----------
async function api(path, method = 'GET', body) {
  // Privy tokens are short-lived. With some wallet sign-ins getAccessToken() can hang, which used to leave a click
  // with no request at all; after 8 s go on with the last token so the request is sent (and errors show).
  if (privy?.current?.authenticated) token = (await Promise.race([privy.current.getAccessToken(), new Promise((r) => setTimeout(r, 8000))])) || token;
  const r = await fetch(path, {
    method, headers: { 'content-type': 'application/json', ...(token && { authorization: `Bearer ${token}` }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (r.status === 401 && token) signOut();
    throw Object.assign(new Error(j.error || `Request failed (${r.status})`), { code: j.code, status: r.status });
  }
  return j;
}

let toastT;
function toast(msg, bad = false) {
  const t = $('#toast');
  t.textContent = msg; t.className = `show${bad ? ' bad' : ''}`;
  clearTimeout(toastT); toastT = setTimeout(() => (t.className = ''), bad ? 5000 : 3000);
}

/** Run an action from a button: disable it, show the error if any, then reload the view. */
async function run(btn, fn, ok, { rerender = true } = {}) {
  if (btn) btn.disabled = true;
  try {
    const r = await fn();
    if (ok) toast(typeof ok === 'function' ? ok(r) : ok);
    me = await api('/api/me');
    rerender ? render() : paintTop();
    return r;
  } catch (e) { toast(e.message, true); }
  finally { if (btn) btn.disabled = false; }
}
const debounce = (fn, ms = 300) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

// ---------- sealing (same scheme as the server: ECDH P-256, HKDF-SHA256, AES-256-GCM) ----------
const subtle = crypto.subtle, enc = new TextEncoder(), INFO = 'synth-seal-v1';
const b64 = (buf) => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function seal(payload) {
  const { kid, publicKey } = cfg.seal;
  const sp = await subtle.importKey('raw', unb64(publicKey), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const eph = await subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const bits = await subtle.deriveBits({ name: 'ECDH', public: sp }, eph.privateKey, 256);
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ikm = await subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
  const key = await subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode(INFO) }, ikm, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const ct = await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(`${INFO}|req|${kid}`) }, key, enc.encode(JSON.stringify(payload)));
  return { envelope: { v: 1, kid, epk: b64(await subtle.exportKey('raw', eph.publicKey)), salt: b64(salt), iv: b64(iv), ct: b64(ct) }, key };
}
async function unseal(key, s) {
  const pt = await subtle.decrypt({ name: 'AES-GCM', iv: unb64(s.iv), additionalData: enc.encode(`${INFO}|res|${cfg.seal.kid}`) }, key, unb64(s.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}

// ---------- chats live only on this device, encrypted with a key the page cannot export ----------
const idb = () => new Promise((res, rej) => {
  const r = indexedDB.open('synth-device', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('keys'); r.result.createObjectStore('chats', { keyPath: 'id' }); };
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
const store = (name, mode, fn) => idb().then((db) => new Promise((res, rej) => {
  const t = db.transaction(name, mode), r = fn(t.objectStore(name));
  t.oncomplete = () => res(r?.result); t.onerror = () => rej(t.error);
}));
let deviceKey;
async function devKey() {
  if (deviceKey) return deviceKey;
  deviceKey = await store('keys', 'readonly', (s) => s.get('device'));
  if (!deviceKey) {
    deviceKey = await subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    await store('keys', 'readwrite', (s) => s.put(deviceKey, 'device'));
  }
  return deviceKey;
}
async function saveChat(c) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, await devKey(), enc.encode(JSON.stringify({ title: c.title, model: c.model, messages: c.messages })));
  await store('chats', 'readwrite', (s) => s.put({ id: c.id, uid: me.user.id, updated: c.updated, iv, ct }));
}
async function listChats() {
  const rows = (await store('chats', 'readonly', (s) => s.getAll())).filter((r) => r.uid === me.user.id);
  const k = await devKey(), out = [];
  for (const r of rows) {
    try { out.push({ id: r.id, updated: r.updated, ...JSON.parse(new TextDecoder().decode(await subtle.decrypt({ name: 'AES-GCM', iv: r.iv }, k, r.ct))) }); } catch { /* written by another key: skip */ }
  }
  return out.sort((a, b) => b.updated - a.updated);
}
const deleteChat = (id) => store('chats', 'readwrite', (s) => s.delete(id));

// ---------- small svg charts ----------
function line(points, w, h, { stroke = 'url(#sig)', fill = false } = {}) {
  if (points.length < 2) points = [points[0] ?? 0, points[0] ?? 0];
  const lo = Math.min(...points), hi = Math.max(...points), span = hi - lo || 1;
  const xy = points.map((p, i) => [(i / (points.length - 1)) * w, h - 3 - ((p - lo) / span) * (h - 6)]);
  const d = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sig" x1="0" x2="1"><stop offset="0" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent)"/></linearGradient><linearGradient id="sigf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".35"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient></defs>${fill ? `<path d="${d} L${w} ${h} L0 ${h}Z" fill="url(#sigf)"/>` : ''}<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}
const LOGO = '<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" style="fill:var(--accent)"/><path style="fill:var(--bg)" d="M29.12 25.73L28.53 26.25L28.17 26.61L27.29 27.58L26.52 28.58L26.02 29.32L25.27 30.52L24.88 31.22L24.03 32.89L23.50 34.03L23.26 34.61L23.24 34.64L22.64 36.08L22.19 37.26L22.15 37.32L22.15 37.36L22.08 37.52L21.60 38.81L21.16 40.11L21.14 40.14L20.94 40.75L20.92 40.79L20.92 40.83L20.83 41.05L20.64 41.68L20.61 41.72L20.61 41.75L20.06 43.45L19.64 44.87L19.54 45.25L19.39 45.71L19.38 45.79L19.34 45.88L19.33 45.97L19.29 46.05L19.15 46.62L19.11 46.71L18.84 47.77L18.82 47.82L18.51 49.13L18.51 49.19L18.45 49.46L18.40 49.87L18.40 50.08L18.43 50.29L18.51 50.59L18.65 50.86L18.82 51.08L19.07 51.31L19.18 51.39L19.44 51.51L19.48 51.51L19.59 51.56L19.87 51.61L20.15 51.61L20.42 51.56L20.60 51.50L20.81 51.40L21.05 51.23L21.25 51.04L21.43 50.84L21.94 50.16L22.82 48.91L25.74 44.50L27.35 42.13L28.47 40.56L29.49 39.22L30.12 38.42L30.78 37.64L31.73 36.60L32.29 36.05L33.09 35.37L33.71 34.93L34.04 34.75L34.45 35.16L34.86 35.64L35.21 36.10L35.87 37.07L36.30 37.75L36.93 38.84L37.58 40.01L38.12 41.03L39.04 42.90L40.26 45.48L41.42 48.00L41.52 48.25L42.34 50.03L42.83 51.14L42.97 51.43L43.65 52.95L43.67 52.97L44.44 54.68L45.57 57.11L45.61 57.16L46.48 58.98L47.21 60.44L48.07 62.09L48.90 63.63L49.74 65.11L50.34 66.09L51.12 67.33L51.81 68.37L52.51 69.33L53.40 70.48L53.75 70.90L54.72 71.98L55.55 72.81L56.11 73.32L56.61 73.75L57.61 74.51L58.65 75.16L59.33 75.53L59.76 75.74L60.82 76.17L61.66 76.42L62.37 76.58L62.82 76.65L63.42 76.73L64.15 76.75L64.17 76.76L64.98 76.74L65.00 76.73L65.28 76.72L66.07 76.61L66.88 76.42L67.78 76.13L68.48 75.84L69.05 75.54L69.48 75.30L70.06 74.92L70.97 74.22L71.84 73.41L72.33 72.88L72.72 72.43L73.32 71.66L73.61 71.23L73.64 71.22L73.97 70.73L74.49 69.90L75.13 68.79L75.97 67.14L76.41 66.20L76.75 65.40L76.78 65.37L77.37 63.93L77.83 62.75L77.86 62.69L78.41 61.20L78.41 61.16L78.83 60.02L78.83 59.98L79.38 58.37L79.38 58.33L79.89 56.76L80.38 55.15L80.47 54.77L80.62 54.30L80.63 54.22L80.67 54.13L80.68 54.05L80.72 53.96L80.78 53.69L80.80 53.66L80.87 53.39L80.90 53.30L80.93 53.17L81.10 52.57L81.17 52.24L81.20 52.19L81.48 50.99L81.56 50.56L81.61 50.14L81.61 49.92L81.55 49.57L81.40 49.21L81.23 48.97L81.06 48.80L80.83 48.63L80.43 48.46L80.15 48.41L79.86 48.41L79.60 48.46L79.44 48.50L79.21 48.61L79.07 48.70L78.79 48.94L78.58 49.18L78.11 49.80L77.35 50.87L76.01 52.87L74.25 55.55L72.64 57.92L71.54 59.45L70.53 60.80L69.89 61.59L69.23 62.37L68.59 63.09L68.01 63.68L67.46 64.19L66.99 64.59L66.36 65.05L65.97 65.26L65.56 64.85L65.11 64.31L64.63 63.67L64.12 62.91L63.60 62.08L63.14 61.29L62.12 59.41L61.18 57.54L60.53 56.17L60.50 56.15L60.33 55.76L60.28 55.68L60.02 55.08L59.99 55.06L58.42 51.63L56.24 46.80L54.43 42.88L53.53 41.03L52.79 39.54L51.73 37.51L50.99 36.16L50.27 34.91L49.58 33.76L48.71 32.40L48.20 31.65L47.34 30.47L46.61 29.53L45.94 28.74L45.28 28.02L44.46 27.20L43.78 26.58L43.40 26.26L42.36 25.48L41.30 24.81L40.23 24.26L39.36 23.91L38.35 23.59L37.70 23.44L37.19 23.36L36.59 23.28L35.85 23.26L35.83 23.25L35.03 23.27L34.01 23.39L33.05 23.61L32.33 23.85L31.73 24.09L30.80 24.55L29.83 25.18Z"/></svg>'; // logos/synth-logo.svg, coloured by the theme

// ---------- theme (same palettes as the landing) ----------
const THEMES = [['phosphor', 'Phosphor', '#7dff9a'], ['amber', 'Amber', '#ffb547'], ['ice', 'Ice', '#6cc8ff'], ['magenta', 'Magenta', '#ff5fd2'], ['mono', 'Mono', '#f5f5f5'], ['paper', 'Paper', '#121210']];
function setTheme(t) {
  document.documentElement.dataset.theme = t; localStorage.setItem('synth.theme', t);
  $$('.swatches button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.t === t)));
}

/** ASCII ring on the sign-in screen: ray-marched torus; stops once the element leaves the page. */
function torus(el) {
  const RAMP = ' .,:;-=+*x#%@', still = matchMedia('(prefers-reduced-motion: reduce)').matches, pre = document.createElement('pre');
  pre.setAttribute('aria-hidden', 'true'); el.append(pre);
  const sdf = (x, y, z) => { const q = Math.hypot(x, z) - 0.95; return Math.hypot(q, y) - 0.4; };
  const Lv = [-0.5, 0.75, -0.55].map((c, _, a) => c / Math.hypot(...a));
  let mx = 0, my = 0, ax = -0.95, ay = 0.6, last = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  const frame = (now) => {
    if (!el.isConnected) return;
    requestAnimationFrame(frame);
    if (now - last < 40) return;
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (!still) ay += dt * 0.45;
    ax += (-0.95 + my * 1.2 - ax) * Math.min(1, dt * 3);
    const r = el.getBoundingClientRect(), cw = 6, ch = 11.8, W = Math.max(10, Math.floor(r.width / cw)), H = Math.max(6, Math.floor(r.height / ch)), asp = ch / cw;
    const cx = Math.cos(ax), sx = Math.sin(ax), yy = ay + mx * 1.6, cy = Math.cos(yy), sy = Math.sin(yy), px = 1.8 / Math.min(W, H * asp);
    const f = (x, y, z) => { const ry = y * cx - z * sx, rz = y * sx + z * cx; return sdf(x * cy + rz * sy, ry, -x * sy + rz * cy); };
    let out = '';
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < W; i++) {
        let dx = (i + 0.5 - W / 2) * px, dy = -(j + 0.5 - H / 2) * px * asp, dz = 1.7; const n = Math.hypot(dx, dy, dz); dx /= n; dy /= n; dz /= n;
        let t = 1.5, hit = false;
        for (let k = 0; k < 34; k++) { const d = f(dx * t, dy * t, -3.2 + dz * t); if (d < 0.006) { hit = true; break; } t += d * 0.9; if (t > 6) break; }
        if (!hit) { out += ' '; continue; }
        const x = dx * t, y = dy * t, z = -3.2 + dz * t, e = 0.01, a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e);
        let nx = a - b - c + d, ny = -a - b + c + d, nz = -a + b - c + d; const m = Math.hypot(nx, ny, nz) || 1; nx /= m; ny /= m; nz /= m;
        const v = Math.min(1, 0.08 + Math.max(0, nx * Lv[0] + ny * Lv[1] + nz * Lv[2]) * 0.8 + Math.pow(1 - Math.max(0, -(nx * dx + ny * dy + nz * dz)), 2.5) * 0.35);
        out += RAMP[Math.min(RAMP.length - 1, 1 + Math.floor(v * (RAMP.length - 1)))];
      }
      out += '\n';
    }
    pre.textContent = out;
  };
  requestAnimationFrame(frame);
}
// ---------- shell ----------
const TABS = [['chat', 'Chat'], ['trade', 'Trade'], ['earn', 'Rent & lend'], ['positions', 'Long & short'], ['loop', 'Loop'], ['wallet', 'Wallet']];
const route = () => { const r = location.hash.replace(/^#\/?/, '').split('?')[0]; return TABS.some(([id]) => id === r) ? r : 'chat'; };

function signOut() { privy?.current?.logout(); token = null; localStorage.removeItem('synth.token'); me = null; render(); }

function signin() {
  root.innerHTML = `<main class="signin"><div class="signin-inner">
    <div class="tag"><i></i> ${cfg.env !== 'mainnet' ? `testnet — ${esc(cfg.chain.name)}` : esc(cfg.chain.name)}</div>
    <h1>AI credits<br><span class="acc">you can own.<span class="caret" aria-hidden="true"></span></span></h1>
    <p class="muted">Talk to any model. Your prompts are encrypted on your device and Synth keeps no copy; the model provider reads them to answer. Trade, rent and lend the credits you hold, or give them to your agents.</p>
    ${cfg.auth.mode === 'dev'
      ? `<form id="si"><input name="name" required maxlength="40" placeholder="Choose a name" autocomplete="username" aria-label="Name"><button class="btn">Sign in</button></form><p class="note">Test sign-in: this server has no Privy app, so accounts are local test accounts.</p>`
      : `<button class="btn" id="privy-in" style="padding:13px 34px">Sign in</button><p class="note" id="privy-wait" hidden>Sign-in is taking longer than usual. Check your connection and try again.</p>`}
    <div class="facts"><span>Encrypted on your device</span><span>Trade model for model</span><span>Loop wallets for agents</span></div>
    ${cfg.env !== 'mainnet' ? `<p class="note">Running on ${esc(cfg.chain.name)} with test balances</p>` : ''}
  </div><div class="panel"><div class="pbar"><span>render://seal.txt</span><span class="muted">move your mouse ↻</span></div><div class="render" id="sig-render" role="img" aria-label="Animated 3D ring rendered as text characters"></div></div></main>`;
  torus($('#sig-render'));
  $('#si')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('button', e.target);
    btn.disabled = true;
    try {
      ({ token } = await api('/api/auth/dev', 'POST', { name: e.target.name.value }));
      localStorage.setItem('synth.token', token);
      await boot();
    } catch (err) { toast(err.message, true); btn.disabled = false; }
  });
  $('#privy-in')?.addEventListener('click', (e) => {
    if (privy?.current?.ready) return privy.current.login();
    privyPending = true; // opened by bootPrivy as soon as Privy is ready
    e.currentTarget.disabled = true; e.currentTarget.textContent = 'Opening sign-in…';
    setTimeout(() => { if (privyPending) $('#privy-wait') && ($('#privy-wait').hidden = false); }, 20000);
  });
}

// Chrome and Edge on Windows, macOS and Linux offer to install the app; keep the prompt for the menu button.
let installEvt = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; const b = document.getElementById('install'); if (b) b.hidden = false; });
addEventListener('appinstalled', () => { installEvt = null; document.getElementById('install')?.setAttribute('hidden', ''); });

function paintTop() {
  const t = $('#top-balance');
  if (t) t.textContent = usd(me.balances.USD.available);
}

let renderSeq = 0; // several renders can overlap (sign-in, /me, hashchange); only the newest may show an error
async function render() {
  if (!token || !me) return signin();
  const r = route();
  if (!$('.top')) {
    root.innerHTML = `<header class="top">
      <a class="brand" href="#/chat">${LOGO}Synth</a>
      <nav class="nav" aria-label="Main">${TABS.map(([id, label]) => `<a href="#/${id}" data-tab="${id}">${label}</a>`).join('')}</nav>
      <div class="who">
        <a class="xlink" href="https://x.com/TrySynthNet" target="_blank" rel="noopener" aria-label="Synth on X" title="@TrySynthNet"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a><a class="xlink" href="https://github.com/Synthnetwork/Synth" target="_blank" rel="noopener" aria-label="Synth on GitHub" title="Source on GitHub"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
        ${cfg.env !== 'mainnet' ? `<span class="env">${esc(cfg.chain.name)}</span>` : ''}
        <a class="balance-pill" href="#/wallet" style="color:inherit;text-decoration:none" aria-label="USD balance"><span id="top-balance"></span></a>
        <div class="menu"><button id="menu-btn" aria-label="Account" aria-expanded="false"></button>
          <div class="menu-pop" id="menu-pop" hidden><span class="muted">Signed in as</span><b id="menu-name"></b>
            <div class="swatches" role="radiogroup" aria-label="Color theme">${THEMES.map(([id, name, c]) => `<button type="button" role="radio" data-t="${id}" aria-label="${name}" title="${name}" style="background:${c}"></button>`).join('')}</div><button class="btn ghost small" id="install" hidden>Install app</button><button class="btn ghost small" id="out">Sign out</button></div></div>
      </div></header><main class="main" id="view"></main>`;
    $('#menu-btn').onclick = () => { const p = $('#menu-pop'); p.hidden = !p.hidden; $('#menu-btn').setAttribute('aria-expanded', String(!p.hidden)); };
    $('#out').onclick = signOut;
    $('#install').hidden = !installEvt;
    $('#install').onclick = async () => { const e = installEvt; installEvt = null; $('#install').hidden = true; await e?.prompt(); };
    $$('.swatches button').forEach((b) => (b.onclick = () => setTheme(b.dataset.t)));
  }
  $('#menu-btn').textContent = (me.user.name || '?')[0].toUpperCase();
  $('#menu-name').textContent = me.user.name;
  $('#menu-pop').hidden = true;
  setTheme(document.documentElement.dataset.theme);
  $$('.nav a').forEach((a) => (a.dataset.tab === r ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  paintTop();
  const view = $('#view'), seq = ++renderSeq;
  try { await VIEWS[r](view); } catch (e) { if (seq !== renderSeq) return; view.innerHTML = `<p class="err">${esc(e.message)}</p><button class="btn ghost" onclick="location.reload()">Try again</button>`; }
}

const head = (title, text, extra = '') => `<div class="head"><div><h1>${title}</h1>${text ? `<p>${text}</p>` : ''}</div>${extra}</div>`;
const seg = (name, opts, val, cls = '') => `<div class="seg ${cls}" data-seg="${name}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === val}">${l}</button>`).join('')}</div>`;
function wireSeg(el, name, onPick) {
  $$(`[data-seg="${name}"] button`, el).forEach((b) => b.addEventListener('click', () => {
    $$(`[data-seg="${name}"] button`, el).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    onPick(b.dataset.v);
  }));
}

// =============== Private (chat) ===============
const chatState = { id: null };
async function viewChat(el) {
  const chats = await listChats();
  let cur = chats.find((c) => c.id === chatState.id) ?? null;
  const model = () => cur?.model ?? chatState.model ?? cfg.models[0].id;

  el.innerHTML = `<div class="chat">
    <aside class="convos" aria-label="Conversations">
      <button class="btn wide" id="new">New chat</button>
      ${chats.map((c) => `<button class="c" data-id="${c.id}" aria-current="${c.id === cur?.id}">${esc(c.title)}</button>`).join('')}
      <p class="note" style="padding:8px">On this device: chats are saved here, encrypted with a key that never leaves this browser.</p>
    </aside>
    <section class="convo">
      <div class="convo-top">
        <select id="model" aria-label="Model">${modelOptions(model())}</select>
        <span id="mstate"></span>
        <span class="seal-hint">Encrypted before it leaves this device</span>
        ${cur ? '<button class="btn ghost small" id="del" style="margin-left:auto">Delete chat</button>' : ''}
      </div>
      <p class="note" id="mnote" style="padding:8px 16px 0"></p>
      <div class="msgs" id="msgs"></div>
      <form class="composer" id="send">
        <textarea name="text" placeholder="Message" aria-label="Message" required></textarea>
        <button class="btn">Send</button>
      </form>
    </section></div>`;

  const msgs = $('#msgs'), sel = $('#model');
  const paintState = () => {
    const m = M(sel.value), rented = me.rented[m.id] ?? 0, have = owned(m.id) + rented;
    $('#mstate').innerHTML = `<span class="badge ${m.live ? 'live' : 'test'}">${m.live ? 'Live' : 'Test responder'}</span>
      <span class="note" title="Credits you can spend on this model">${qty(have)} credits ready${rented ? `, ${qty(rented)} from rentals` : ''}</span>
      ${have < 2000 ? '<a class="small" href="#/trade">Buy</a> <a class="small" href="#/earn">Rent instead</a>' : ''}`;
    $('#mnote').textContent = !m.live ? 'No model key on this server yet. Replies come from a test responder.'
      : 'Synth\'s server and the model provider read your message to answer it. Synth keeps no copy.';
  };
  const paintMsgs = (pending) => {
    if (!cur?.messages.length && !pending) {
      msgs.innerHTML = `<div class="welcome"><h2>Ask anything.</h2><p>Your message is encrypted here, opened in memory on Synth's inference server and passed to the model provider. Synth keeps no copy of it.</p>
        ${owned(sel.value) + (me.rented[sel.value] ?? 0) < 2000 ? `<p>You need ${esc(M(sel.value).name)} credits first. <a href="#/trade">Buy credits</a> or <a href="#/earn">rent some</a>.</p>` : ''}</div>`;
      return;
    }
    msgs.innerHTML = cur.messages.map((m) => `<div class="msg ${m.role}">${esc(m.content)}${m.role === 'assistant' && m.charged != null ? `<div class="meta">${qty(m.charged)} credits${m.live === false ? ' · test responder' : ''}</div>` : ''}</div>`).join('')
      + (pending ? '<div class="msg assistant pending" aria-label="Waiting for the answer"></div>' : '');
    msgs.scrollTop = msgs.scrollHeight;
  };
  paintState(); paintMsgs();

  sel.onchange = async () => { chatState.model = sel.value; if (cur) { cur.model = sel.value; await saveChat(cur); } paintState(); paintMsgs(); };
  $('#new').onclick = () => { chatState.id = null; viewChat(el); };
  $$('.convos .c', el).forEach((b) => (b.onclick = () => { chatState.id = b.dataset.id; viewChat(el); }));
  $('#del')?.addEventListener('click', async () => { await deleteChat(cur.id); chatState.id = null; viewChat(el); });

  const form = $('#send'), ta = form.text;
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
  form.onsubmit = async (e) => {
    e.preventDefault();
    const text = ta.value.trim();
    if (!text) return;
    const btn = $('button', form);
    btn.disabled = true; ta.value = '';
    if (!cur) { cur = { id: crypto.randomUUID(), title: text.slice(0, 48), model: sel.value, messages: [] }; chatState.id = cur.id; }
    cur.messages.push({ role: 'user', content: text });
    paintMsgs(true);
    try {
      const m = M(sel.value), history = cur.messages.slice(-20).map(({ role, content }) => ({ role, content }));
      const { envelope, key } = await seal({ model: sel.value, messages: history });
      const r = await api('/api/infer', 'POST', envelope);
      const out = await unseal(key, r.sealed);
      cur.messages.push({ role: 'assistant', content: out.content, charged: out.charged.total, live: out.live });
      cur.updated = Date.now();
      await saveChat(cur);
      me = await api('/api/me');
      paintTop(); paintState(); paintMsgs();
      if (!$(`.convos .c[data-id="${cur.id}"]`)) viewChat(el);
    } catch (err) {
      cur.messages.pop();
      ta.value = text;
      paintMsgs();
      toast(err.message, true);
    } finally { btn.disabled = false; ta.focus(); }
  };
  ta.focus();
}

// =============== Trade ===============
async function viewTrade(el) {
  const st = S.trade;
  st.model ??= cfg.models[0].id;
  const [markets, detail, orders] = await Promise.all([api('/api/markets'), api(`/api/markets/${st.model}`), api('/api/orders')]);
  const m = M(st.model), s = detail.stats;

  const strip = `<div class="strip" role="group" aria-label="Markets">${markets.map((k) => `<button class="chip" data-m="${k.id}" aria-pressed="${k.id === st.model}">
    <span class="spread">${mdl(k.id)}<span class="small ${k.change24h >= 0 ? 'up' : 'down'}">${pct(k.change24h)}</span></span>
    <span class="price">${per1M(k.mark)}</span><span class="note">per 1M credits</span>${line(k.spark.length ? k.spark : [k.mark], 200, 28)}</button>`).join('')}</div>`;

  const maxQ = Math.max(1, ...detail.book.asks.map((l) => l.qty), ...detail.book.bids.map((l) => l.qty));
  const lvl = (l, cls) => `<button class="${cls}" data-price="${l.price}"><span>${per1M(l.price)}</span><span>${qty(l.qty)}</span><span class="bar" style="width:${(l.qty / maxQ) * 100}%"></span></button>`;
  const book = `<div class="book">${[...detail.book.asks].reverse().map((l) => lvl(l, 'ask')).join('') || '<p class="note">No sell orders. Buyers get new credits at the list price.</p>'}
    <div class="mid spread"><span>${per1M(s.mark)}</span><span class="note">mark</span></div>
    ${detail.book.bids.map((l) => lvl(l, 'bid')).join('') || '<p class="note">No buy orders. Sellers get the floor price from Synth.</p>'}</div>`;

  const orderForm = `<div class="module glow stack" id="of">
    ${seg('side', [['buy', 'Buy'], ['sell', 'Sell']], st.side, 'full')}
    ${seg('type', [['market', 'Market'], ['limit', 'Limit']], st.type)}
    <label class="field">Amount, in millions of credits<input name="q" type="number" min="0.001" step="any" value="1" inputmode="decimal"></label>
    <label class="field" ${st.type === 'limit' ? '' : 'hidden'}>Price per 1M credits, $<input name="p" type="number" step="any" min="${s.floor / 1e6}" max="${s.list / 1e6}" value="${(st.price ?? s.mark) / 1e6}"></label>
    <dl class="kv" id="est"></dl>
    <p class="note">${st.side === 'buy' ? `Available: ${usd(me.balances.USD.available)}` : `Owned: ${qty(owned(m.id))} credits`}</p>
    <button class="btn wide" id="place">${st.side === 'buy' ? 'Buy' : 'Sell'} ${esc(m.name)}</button></div>`;

  const swap = `<div class="grid cols-even"><div class="module glow stack" id="sw">
      <h2>Swap</h2>
      <label class="field">You give<select name="from">${modelOptions(st.from ?? cfg.models[0].id)}</select></label>
      <label class="field">Amount, in millions of credits<input name="q" type="number" min="0.001" step="any" value="1"></label>
      <button type="button" class="btn ghost small" id="flip" style="justify-self:center" aria-label="Swap the two models">Flip</button>
      <label class="field">You get<select name="to">${modelOptions(st.to ?? cfg.models[1]?.id)}</select></label>
      <dl class="kv" id="swq"></dl>
      <button class="btn wide" id="doswap">Swap</button></div>
    <div class="module stack"><h2>How swaps are priced</h2>
      <p class="muted">Your credits are sold to the best buy orders first, and Synth buys back the rest at the floor price. The money buys the other model from the cheapest sell orders, then from Synth at the list price.</p>
      <p class="muted">You get at least the minimum shown, or the swap does not happen.</p></div></div>`;

  el.innerHTML = head('Trade', 'Credits for each model have a price between the floor, where Synth buys them back, and the list price, where Synth issues new ones.')
    + strip
    + `<div class="tabs" role="tablist">${[['book', 'Order book'], ['swap', 'Swap']].map(([v, l]) => `<button role="tab" data-t="${v}" aria-selected="${st.tab === v}">${l}</button>`).join('')}</div>`
    + (st.tab === 'swap' ? swap : `<div class="grid cols-2">
      <div class="grid">
        <div class="module">
          <div class="spread" style="margin-bottom:14px">${mdl(m.id)}<span class="note">${esc(m.maker)}</span></div>
          <dl class="kv" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px">
            ${[['Mark', per1M(s.mark)], ['24h', `<span class="${s.change24h >= 0 ? 'up' : 'down'}">${pct(s.change24h)}</span>`], ['Best bid', s.bestBid ? per1M(s.bestBid) : 'None'], ['Best ask', s.bestAsk ? per1M(s.bestAsk) : 'None'], ['Floor', per1M(s.floor)], ['List', per1M(s.list)], ['24h volume', qty(s.volume24h)]]
              .map(([k, v]) => `<div><dt class="small">${k}</dt><dd style="text-align:left">${v}</dd></div>`).join('')}
          </dl>
          <div style="margin-top:16px">${detail.history.length > 1 ? `<div class="chart">${line(detail.history.map((h) => h.price), 600, 170, { fill: true })}</div>` : '<p class="note">The price chart appears after the first trades between people.</p>'}</div>
        </div>
        <div class="grid cols-even">
          <div class="module"><h2>Order book</h2><p class="note" style="margin-bottom:8px">Click a price to use it.</p>${book}</div>
          <div class="module"><h2>Recent trades</h2>${detail.trades.length ? `<table><thead><tr><th>Price</th><th class="num">Amount</th><th class="num">When</th></tr></thead><tbody>${detail.trades.map((t) => `<tr><td>${per1M(t.price)}${t.venue === 'book' ? '' : ` <span class="note">${t.venue === 'issue' ? 'new' : 'bought back'}</span>`}</td><td class="num">${qty(t.qty)}</td><td class="num note">${when(t.ts)}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">No trades yet.</p>'}</div>
        </div>
      </div>
      <div class="grid">${orderForm}
        <div class="module"><h2>Your open orders</h2>${orders.length ? `<table><tbody>${orders.map((o) => `<tr><td>${mdl(o.model)}<div class="small ${o.side === 'buy' ? 'up' : 'down'}">${o.side === 'buy' ? 'Buy' : 'Sell'} ${qty(o.qty - o.filled)} at ${per1M(o.price)}</div></td><td class="num"><button class="btn ghost small" data-cancel="${o.id}">Cancel</button></td></tr>`).join('')}</tbody></table>` : '<p class="empty">Limit orders that are still waiting show up here.</p>'}</div>
      </div></div>`);

  $$('.chip', el).forEach((b) => (b.onclick = () => { st.model = b.dataset.m; st.price = null; render(); }));
  $$('[data-t]', el).forEach((b) => (b.onclick = () => { st.tab = b.dataset.t; render(); }));
  $$('[data-cancel]', el).forEach((b) => (b.onclick = () => run(b, () => api(`/api/orders/${b.dataset.cancel}`, 'DELETE'), 'Order cancelled')));

  if (st.tab === 'swap') {
    const f = $('#sw'), out = $('#swq');
    let last = null;
    const quote = debounce(async () => {
      st.from = f.querySelector('[name=from]').value; st.to = f.querySelector('[name=to]').value;
      const q = toQty(f.querySelector('[name=q]').value);
      last = null; $('#doswap').disabled = true;
      if (!q || st.from === st.to) { out.innerHTML = st.from === st.to ? '<dt>Pick two different models</dt><dd></dd>' : ''; return; }
      try {
        const r = await api('/api/swap/quote', 'POST', { from: st.from, to: st.to, qty: q });
        last = { q, r };
        const route = [r.sold.venues.book && 'order book', r.sold.venues.redeem && 'Synth buyback', r.bought.venues.issue && 'new credits'].filter(Boolean).join(', ');
        out.innerHTML = `<dt>You get</dt><dd>${qty(r.bought.qty)} ${esc(M(st.to).name)}</dd><dt>Rate</dt><dd>1 : ${r.rate.toFixed(4)}</dd><dt>Value</dt><dd>${usd(r.sold.value)}</dd><dt>Route</dt><dd>${route}</dd><dt>Minimum received</dt><dd>${qty(Math.floor(r.bought.qty * 0.99))}</dd>`;
        $('#doswap').disabled = q > owned(st.from);
        if (q > owned(st.from)) out.innerHTML += `<dt class="err">You own ${qty(owned(st.from))} ${esc(M(st.from).name)} credits</dt><dd></dd>`;
      } catch (e) { out.innerHTML = `<dt class="err">${esc(e.message)}</dt><dd></dd>`; }
    });
    f.addEventListener('input', quote); quote();
    $('#flip').onclick = () => { const a = f.querySelector('[name=from]'), b = f.querySelector('[name=to]'); [a.value, b.value] = [b.value, a.value]; quote(); };
    $('#doswap').onclick = (e) => last && run(e.target, () => api('/api/swap', 'POST', { from: st.from, to: st.to, qty: last.q, minOut: Math.floor(last.r.bought.qty * 0.99) }), (r) => `Swapped for ${qty(r.bought.qty)} credits`);
    return;
  }

  const f = $('#of');
  wireSeg(f, 'side', (v) => { st.side = v; render(); });
  wireSeg(f, 'type', (v) => { st.type = v; render(); });
  $$('.book [data-price]', el).forEach((b) => (b.onclick = () => { st.type = 'limit'; st.price = +b.dataset.price; render(); }));
  const qIn = f.querySelector('[name=q]'), pIn = f.querySelector('[name=p]'), est = $('#est');
  const estimate = debounce(async () => {
    const q = toQty(qIn.value), p = Math.round(Number(pIn.value) * 1e6);
    if (!q) { est.innerHTML = ''; return; }
    if (st.type === 'limit') { est.innerHTML = `<dt>${st.side === 'buy' ? 'You pay at most' : 'You get at least'}</dt><dd>${usd(Math.ceil((q * p) / 1e6))}</dd>`; return; }
    if (st.side === 'sell') { est.innerHTML = `<dt>Estimated proceeds</dt><dd>at least ${usd(Math.floor((q * s.floor) / 1e6))}</dd>`; return; }
    try {
      const r = await api('/api/orders/quote', 'POST', { model: m.id, qty: q });
      est.innerHTML = `<dt>Estimated cost</dt><dd>${usd(r.value)}</dd><dt>Average price</dt><dd>${per1M(r.avgPrice)}</dd>${r.venues.issue ? `<dt>New from Synth</dt><dd>${qty(r.venues.issue)}</dd>` : ''}`;
    } catch (e) { est.innerHTML = `<dt class="err">${esc(e.message)}</dt><dd></dd>`; }
  });
  f.addEventListener('input', estimate); estimate();
  $('#place').onclick = (e) => {
    const body = { model: m.id, side: st.side, type: st.type, qty: toQty(qIn.value) };
    if (st.type === 'limit') body.priceUsdPerM = Number(pIn.value);
    run(e.target, () => api('/api/orders', 'POST', body), (r) => r.order && !r.fills.qty ? 'Order placed' : `${st.side === 'buy' ? 'Bought' : 'Sold'} ${qty(r.fills.qty)} for ${usd(r.fills.value)}`);
  };
}

// =============== Rent & lend ===============
const HOURS = [[1, '1 hour'], [24, '1 day'], [168, '7 days'], [720, '30 days']];
const length = (sec) => (sec % 86400 === 0 ? `${sec / 86400} day${sec === 86400 ? '' : 's'}` : `${Math.round(sec / 3600)} h`);
async function viewEarn(el) {
  const st = S.earn;
  el.innerHTML = head('Rent & lend', 'Put credits you are not using to work, or get credits for a while without buying them.')
    + `<div class="tabs" role="tablist">${[['rent', 'Rent & lease'], ['lend', 'Lend']].map(([v, l]) => `<button role="tab" data-t="${v}" aria-selected="${st.tab === v}">${l}</button>`).join('')}</div><div id="sub"></div>`;
  $$('[data-t]', el).forEach((b) => (b.onclick = () => { st.tab = b.dataset.t; render(); }));
  return st.tab === 'lend' ? lendTab($('#sub')) : rentTab($('#sub'));
}

async function rentTab(el) {
  const [offers, mine, leases] = await Promise.all([api('/api/rentals/offers'), api('/api/rentals/mine'), api('/api/leases/mine')]);
  const others = offers.filter((o) => o.lender !== me.user.id);
  const terms = cfg.leaseTerms;
  const st = S.earn; st.term ??= terms[1]?.days ?? terms[0].days;
  el.innerHTML = `<div class="grid cols-even">
    <div class="module glow stack" id="lease"><h2>Lease credits</h2>
      <p class="muted">A fixed amount for a fixed term at one price. Leased credits are spent first when you chat, and anything left expires when the term ends.</p>
      <label class="field">Model<select name="m">${modelOptions(st.leaseModel ?? cfg.models[0].id)}</select></label>
      <label class="field">Amount, in millions of credits<input name="q" type="number" min="0.001" step="any" value="10"></label>
      ${seg('term', terms.map((t) => [String(t.days), `${t.days} days${t.discountBps ? `, ${t.discountBps / 100}% off` : ''}`]), String(st.term), 'full')}
      <dl class="kv" id="lq"></dl>
      <button class="btn wide" id="dolease">Lease credits</button></div>

    <div class="module stack"><h2>Rent from others</h2>
      ${others.length ? `<div class="scroll-x"><table><thead><tr><th>Model</th><th class="num">Available</th><th class="num">Length</th><th class="num">Price / 1M</th><th></th></tr></thead><tbody>
        ${others.map((o) => `<tr><td>${mdl(o.model)}</td><td class="num">${qty(o.qty_available)}</td><td class="num">${length(o.duration_sec)}</td><td class="num">${per1M(o.price)}</td>
          <td class="num"><div class="row" style="justify-content:flex-end;flex-wrap:nowrap"><input style="width:80px" type="number" step="any" min="0.001" value="1" aria-label="Millions of credits" data-q="${o.id}"><button class="btn small" data-rent="${o.id}">Rent</button></div></td></tr>`).join('')}</tbody></table></div>`
        : '<p class="empty">No one is offering credits right now. A lease gets you credits at any time.</p>'}</div>

    <div class="module stack" id="list"><h2>List your credits</h2>
      <p class="muted">People pay to use your credits for a while. What they don't use comes back to you.</p>
      <label class="field">Model<select name="m">${modelOptions(cfg.models[0].id)}</select></label>
      <label class="field">Amount, in millions of credits<input name="q" type="number" min="0.001" step="any" value="1"></label>
      <label class="field">Length<select name="h">${HOURS.map(([h, l]) => `<option value="${h}" ${h === 24 ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="field">Price per 1M credits, $<input name="p" type="number" step="any" min="0.001" value="0.2"></label>
      <p class="note" id="earnq"></p>
      <button class="btn wide" id="dolist">List for rent</button></div>

    <div class="module stack"><h2>Yours</h2>
      ${leases.length ? `<h3>Leases</h3><table><tbody>${leases.map((l) => `<tr><td>${mdl(l.model)}<div class="note">${l.termDays} days, ends ${day(l.ends_at)}</div></td><td class="num">${l.status === 'active' ? `${qty(l.left)} left of ${qty(l.qty)}` : 'Ended'}</td></tr>`).join('')}</tbody></table>` : ''}
      ${mine.renting.length ? `<h3>Renting</h3><table><tbody>${mine.renting.map((r) => `<tr><td>${mdl(r.model)}<div class="note">${r.status === 'active' ? `ends ${when(r.ends_at)}` : 'Ended'}</div></td><td class="num">${qty(r.qty - r.used)} left</td></tr>`).join('')}</tbody></table>` : ''}
      ${mine.lending.length ? `<h3>Rented out</h3><table><tbody>${mine.lending.map((r) => `<tr><td>${mdl(r.model)}<div class="note">${r.status === 'active' ? `back ${when(r.ends_at)}` : 'Returned'}</div></td><td class="num">${qty(r.qty)}<div class="note up">+${usd(r.fee)}</div></td></tr>`).join('')}</tbody></table>` : ''}
      ${mine.offers.length ? `<h3>Your listings</h3><table><tbody>${mine.offers.map((o) => `<tr><td>${mdl(o.model)}<div class="note">${qty(o.qty_available)} for ${length(o.duration_sec)} at ${per1M(o.price)}</div></td><td class="num"><button class="btn ghost small" data-unlist="${o.id}">Take down</button></td></tr>`).join('')}</tbody></table>` : ''}
      ${leases.length + mine.renting.length + mine.lending.length + mine.offers.length ? '' : '<p class="empty">Your leases, rentals and listings will show up here.</p>'}
    </div></div>`;

  const lf = $('#lease');
  const leaseQuote = () => {
    st.leaseModel = lf.querySelector('[name=m]').value;
    const m = M(st.leaseModel), t = terms.find((x) => x.days === st.term), q = toQty(lf.querySelector('[name=q]').value);
    const price = Math.ceil((m.list * (10000 - t.discountBps)) / 10000), cost = Math.ceil((q * price) / 1e6);
    $('#lq').innerHTML = `<dt>Price per 1M</dt><dd>${per1M(price)}</dd><dt>You pay now</dt><dd>${usd(cost)}</dd><dt>Ends</dt><dd>${day(Date.now() + t.days * 8.64e7)}</dd>`;
    $('#dolease').disabled = !q || cost > me.balances.USD.available;
    if (q && cost > me.balances.USD.available) $('#lq').innerHTML += `<dt class="err">Your balance is ${usd(me.balances.USD.available)}</dt><dd></dd>`;
  };
  wireSeg(lf, 'term', (v) => { st.term = +v; leaseQuote(); });
  lf.addEventListener('input', leaseQuote); leaseQuote();
  $('#dolease').onclick = (e) => run(e.target, () => api('/api/leases', 'POST', { model: st.leaseModel, qty: toQty(lf.querySelector('[name=q]').value), termDays: st.term }), 'Lease started');

  $$('[data-rent]', el).forEach((b) => (b.onclick = () => run(b, () => api(`/api/rentals/offers/${b.dataset.rent}/rent`, 'POST', { qty: toQty($(`[data-q="${b.dataset.rent}"]`).value) }), 'Rented')));
  $$('[data-unlist]', el).forEach((b) => (b.onclick = () => run(b, () => api(`/api/rentals/offers/${b.dataset.unlist}`, 'DELETE'), 'Listing taken down')));

  const li = $('#list');
  const earnQ = () => { const q = toQty(li.querySelector('[name=q]').value), p = Number(li.querySelector('[name=p]').value); $('#earnq').textContent = q && p ? `You earn up to ${usd(Math.floor(q * p))} if it is fully rented, before the fee.` : ''; };
  li.addEventListener('input', earnQ); earnQ();
  $('#dolist').onclick = (e) => run(e.target, () => api('/api/rentals/offers', 'POST', {
    model: li.querySelector('[name=m]').value, qty: toQty(li.querySelector('[name=q]').value),
    durationHours: +li.querySelector('[name=h]').value, priceUsdPerM: Number(li.querySelector('[name=p]').value),
  }), 'Listed for rent');
}

async function lendTab(el) {
  const [offers, mine] = await Promise.all([api('/api/loans/offers'), api('/api/loans/mine')]);
  const others = offers.filter((o) => o.lender !== me.user.id);
  el.innerHTML = `<div class="grid cols-even">
    <div class="module stack"><h2>Borrow credits</h2>
      <p class="muted">Borrowing locks USD worth 1.5 times the list price as collateral. Pay back the credits plus interest to unlock it.</p>
      ${others.length ? `<div class="scroll-x"><table><thead><tr><th>Model</th><th class="num">Available</th><th class="num">APR</th><th class="num">Repay within</th><th></th></tr></thead><tbody>
        ${others.map((o) => `<tr><td>${mdl(o.model)}</td><td class="num">${qty(o.qty_available)}</td><td class="num">${(o.apr_bps / 100).toFixed(2)}%</td><td class="num">${length(o.term_sec)}</td>
          <td class="num"><div class="row" style="justify-content:flex-end;flex-wrap:nowrap"><input style="width:80px" type="number" step="any" min="0.001" value="1" aria-label="Millions of credits" data-q="${o.id}"><button class="btn small" data-borrow="${o.id}">Borrow</button></div></td></tr>`).join('')}</tbody></table></div>`
        : '<p class="empty">No one is lending right now.</p>'}</div>

    <div class="module glow stack" id="lend"><h2>Lend your credits</h2>
      <p class="muted">Borrowers lock collateral and pay you back with interest.</p>
      <label class="field">Model<select name="m">${modelOptions(cfg.models[0].id)}</select></label>
      <label class="field">Amount, in millions of credits<input name="q" type="number" min="0.001" step="any" value="1"></label>
      <label class="field">Interest per year, %<input name="a" type="number" step="any" min="0" value="12"></label>
      <label class="field">Repay within, days<input name="d" type="number" min="1" max="365" value="30"></label>
      <p class="note" id="intq"></p>
      <button class="btn wide" id="dolend">Offer to lend</button></div>

    <div class="module stack"><h2>Your loans</h2>
      ${mine.borrowing.length ? `<h3>Borrowing</h3><table><tbody>${mine.borrowing.map((l) => `<tr><td>${mdl(l.model)}<div class="note">${l.status === 'active' ? `owe ${qty(l.owed.total)}, due ${when(l.due_at)}` : 'Repaid'}</div></td><td class="num">${l.status === 'active' ? `<button class="btn small" data-repay="${l.id}">Repay</button>` : ''}</td></tr>`).join('')}</tbody></table>` : ''}
      ${mine.lending.length ? `<h3>Lent out</h3><table><tbody>${mine.lending.map((l) => `<tr><td>${mdl(l.model)}<div class="note">${qty(l.principal)}, ${l.status === 'active' ? `due ${when(l.due_at)}` : l.status}</div></td><td class="num up">+${qty(l.owed.interest)}</td></tr>`).join('')}</tbody></table>` : ''}
      ${mine.offers.length ? `<h3>Your offers</h3><table><tbody>${mine.offers.map((o) => `<tr><td>${mdl(o.model)}<div class="note">${qty(o.qty_available)} at ${(o.apr_bps / 100).toFixed(2)}% APR</div></td><td class="num"><button class="btn ghost small" data-unlend="${o.id}">Take down</button></td></tr>`).join('')}</tbody></table>` : ''}
      ${mine.borrowing.length + mine.lending.length + mine.offers.length ? '' : '<p class="empty">Loans you take or give show up here.</p>'}
    </div></div>`;

  $$('[data-borrow]', el).forEach((b) => (b.onclick = () => run(b, () => api(`/api/loans/offers/${b.dataset.borrow}/borrow`, 'POST', { qty: toQty($(`[data-q="${b.dataset.borrow}"]`).value) }), 'Borrowed')));
  $$('[data-repay]', el).forEach((b) => (b.onclick = () => run(b, () => api(`/api/loans/${b.dataset.repay}/repay`, 'POST', {}), 'Repaid, collateral unlocked')));
  $$('[data-unlend]', el).forEach((b) => (b.onclick = () => run(b, () => api(`/api/loans/offers/${b.dataset.unlend}`, 'DELETE'), 'Offer taken down')));
  const f = $('#lend');
  const intQ = () => { const q = toQty(f.q.value), a = Number(f.a.value), d = Number(f.d.value); $('#intq').textContent = q ? `Interest if held to term: ${qty(Math.ceil((q * a * d) / 36500))} credits.` : ''; };
  f.q = $('[name=q]', f); f.a = $('[name=a]', f); f.d = $('[name=d]', f);
  f.addEventListener('input', intQ); intQ();
  $('#dolend').onclick = (e) => run(e.target, () => api('/api/loans/offers', 'POST', { model: $('[name=m]', f).value, qty: toQty(f.q.value), aprPercent: Number(f.a.value), termDays: +f.d.value }), 'Offer to lend posted');
}

// =============== Long & short ===============
async function viewPositions(el) {
  const st = S.pos;
  st.model ??= cfg.models[0].id;
  const list = await api('/api/positions');
  const open = list.filter((p) => p.status === 'open'), closed = list.filter((p) => p.status !== 'open');
  el.innerHTML = head('Long & short', "Take a side on a model's credit price. Prices stay between the floor and the list price, so the most you can lose is the collateral you lock.")
    + `<div class="grid cols-2">
      <div class="grid">
        <div class="module"><h2>Open positions</h2>${open.length ? `<div class="scroll-x"><table><thead><tr><th>Position</th><th class="num">Entry</th><th class="num">Mark</th><th class="num">Collateral</th><th class="num">Profit</th><th></th></tr></thead><tbody>
          ${open.map((p) => `<tr><td>${mdl(p.model)}<div class="small ${p.side === 'long' ? 'up' : 'down'}">${p.side === 'long' ? 'Long' : 'Short'} ${qty(p.size)}</div></td><td class="num">${per1M(p.entry_price)}</td><td class="num">${per1M(p.mark)}</td><td class="num">${usd(p.collateral)}</td>
            <td class="num ${p.upnl >= 0 ? 'up' : 'down'}">${p.upnl >= 0 ? '+' : ''}${usd(p.upnl)}</td><td class="num"><button class="btn ghost small" data-close="${p.id}">Close</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">You have no open positions.</p>'}</div>
        ${closed.length ? `<div class="module"><h2>Closed</h2><table><tbody>${closed.map((p) => `<tr><td>${mdl(p.model)}<div class="note">${p.side === 'long' ? 'Long' : 'Short'} ${qty(p.size)}, ${per1M(p.entry_price)} to ${per1M(p.exit_price)}</div></td><td class="num ${p.pnl >= 0 ? 'up' : 'down'}">${p.pnl >= 0 ? '+' : ''}${usd(p.pnl)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      </div>
      <div class="module glow stack" id="pf">
        ${seg('side', [['long', 'Long'], ['short', 'Short']], st.side, 'full')}
        <label class="field">Model<select name="m">${modelOptions(st.model)}</select></label>
        <label class="field">Size, in millions of credits<input name="q" type="number" min="0.001" step="any" value="10"></label>
        <dl class="kv" id="pq"></dl>
        <button class="btn wide" id="open">Open ${st.side}</button>
      </div></div>`;

  $$('[data-close]', el).forEach((b) => (b.onclick = () => run(b, () => api(`/api/positions/${b.dataset.close}/close`, 'POST', {}), (r) => `Closed for ${r.pnl >= 0 ? '+' : ''}${usd(r.pnl)}`)));
  const f = $('#pf');
  wireSeg(f, 'side', (v) => { st.side = v; render(); });
  const quote = debounce(async () => {
    st.model = $('[name=m]', f).value;
    const size = toQty($('[name=q]', f).value);
    if (!size) return ($('#pq').innerHTML = '');
    try {
      const r = await api('/api/positions/quote', 'POST', { model: st.model, side: st.side, size });
      $('#pq').innerHTML = `<dt>Entry</dt><dd>${per1M(r.entry)}</dd><dt>Collateral (your max loss)</dt><dd>${usd(r.collateral)}</dd><dt>Max gain</dt><dd class="up">${usd(r.maxGain)}</dd><dt>Exposure</dt><dd>${usd(r.notional)}, ${r.leverage}x</dd><dt>Range</dt><dd>${per1M(r.floor)} to ${per1M(r.list)}</dd>`
        + `<div class="band" style="grid-column:1/-1" aria-label="Price band"><span style="left:${((r.mark - r.floor) / (r.list - r.floor || 1)) * 100}%"></span></div>
           <div class="spread note" style="grid-column:1/-1"><span>Floor</span><span>mark ${per1M(r.mark)}</span><span>List</span></div>`;
      $('#open').disabled = !r.maxGain || r.collateral > me.balances.USD.available;
    } catch (e) { $('#pq').innerHTML = `<dt class="err">${esc(e.message)}</dt><dd></dd>`; }
  });
  f.addEventListener('input', quote); quote();
  $('#open').onclick = (e) => run(e.target, () => api('/api/positions', 'POST', { model: st.model, side: st.side, size: toQty($('[name=q]', f).value) }), 'Position opened');
}

// =============== Loop ===============
async function viewLoop(el) {
  const loops = await api('/api/loops');
  const base = `${location.origin}/v1`;
  el.innerHTML = head('Loop', 'A Loop is a wallet for an agent: its own balance, a default model, a daily limit and an API key that works with any OpenAI-compatible client.')
    + (S.newKey ? `<div class="module glow stack" style="margin-bottom:16px"><h2>API key for ${esc(S.newKey.name)}</h2><p class="muted">Copy it now. Synth keeps only a hash of it, so it cannot be shown again.</p><div class="key">${esc(S.newKey.key)}</div><div class="row"><button class="btn small" id="copy">Copy key</button><button class="btn ghost small" id="done">Done</button></div></div>` : '')
    + `<div class="grid cols-2"><div class="grid">${loops.length ? loops.map((l) => `<div class="module stack" data-loop="${l.id}">
        <div class="spread"><h2>${esc(l.name)}</h2><span class="badge ${l.status === 'active' ? 'live' : ''}">${l.status === 'active' ? 'Active' : 'Paused'}</span></div>
        <dl class="kv"><dt>Default model</dt><dd>${mdl(l.model)}</dd><dt>Balance</dt><dd>${usd(l.balances.USD.available)}</dd>
          <dt>Credits it holds</dt><dd>${cfg.models.filter((m) => l.balances[m.id]?.available).map((m) => `${qty(l.balances[m.id].available)} ${esc(m.name)}`).join(', ') || 'None'}</dd>
          <dt>Today</dt><dd>${l.today.calls} calls, ${usd(l.today.spentUsd)} spent</dd><dt>Daily limit</dt><dd>${l.dailyLimit ? usd(l.dailyLimit) : 'No limit'}</dd>
          <dt>API key</dt><dd>${esc(l.keyPrefix)}…</dd>${l.depositAddress ? `<dt>Fees come in at</dt><dd class="small" style="word-break:break-all">${esc(l.depositAddress)}</dd><dt>Fees received</dt><dd>${usd(l.feesReceived)}</dd>` : ''}</dl>
        <div class="row"><input type="number" step="any" min="0.01" placeholder="Amount, $" aria-label="Amount in dollars" style="width:130px" data-amt>
          <button class="btn small" data-act="fund">Add funds</button><button class="btn ghost small" data-act="withdraw">Move to wallet</button></div>
        <div class="row"><button class="btn ghost small" data-act="toggle">${l.status === 'active' ? 'Pause' : 'Resume'}</button><button class="btn ghost small" data-act="rotate">New API key</button></div>
      </div>`).join('') : '<div class="module"><p class="empty">Create a Loop to give an agent its own budget and API key.</p></div>'}</div>
      <div class="grid"><form class="module glow stack" id="nl"><h2>New Loop</h2>
        <label class="field">Name<input name="name" required maxlength="40" placeholder="Research agent"></label>
        <label class="field">Default model<select name="model">${modelOptions(cfg.models[0].id)}</select></label>
        <label class="field">Daily spending limit, $ (0 means no limit)<input name="limit" type="number" min="0" step="any" value="5"></label>
        <button class="btn wide">Create Loop</button></form>
        <div class="module stack"><h2>Use it from code</h2><p class="muted">Agents call any model with the Loop's key. It spends the Loop's credits first, then buys what is missing with its balance.</p>
<pre class="code">curl ${esc(base)}/chat/completions \\
  -H "Authorization: Bearer $SYNTH_LOOP_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"${esc(cfg.models[0].id)}","messages":[{"role":"user","content":"Hello"}]}'</pre>
        <p class="note">OpenAI SDKs work too: set the base URL to ${esc(base)}.</p></div></div></div>`;

  if (S.newKey) {
    $('#copy').onclick = () => navigator.clipboard.writeText(S.newKey.key).then(() => toast('Key copied'));
    $('#done').onclick = () => { S.newKey = null; render(); };
  }
  $('#nl').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    run($('button', f), async () => { const r = await api('/api/loops', 'POST', { name: f.name.value, model: f.model.value, dailyLimitUsd: Number(f.limit.value) || 0 }); S.newKey = { name: r.loop.name, key: r.apiKey }; }, 'Loop created');
  };
  $$('[data-loop]', el).forEach((card) => {
    const id = card.dataset.loop, l = loops.find((x) => x.id === id);
    $$('[data-act]', card).forEach((b) => (b.onclick = () => {
      const a = b.dataset.act, amt = Number($('[data-amt]', card).value);
      if (a === 'fund' || a === 'withdraw') {
        if (!amt) return toast('Enter an amount first', true);
        return run(b, () => api(`/api/loops/${id}/${a}`, 'POST', { amountUsd: amt }), a === 'fund' ? 'Funds added' : 'Moved to your wallet');
      }
      if (a === 'toggle') return run(b, () => api(`/api/loops/${id}`, 'PATCH', { status: l.status === 'active' ? 'paused' : 'active' }), l.status === 'active' ? 'Loop paused' : 'Loop resumed');
      if (a === 'rotate') return run(b, async () => { const r = await api(`/api/loops/${id}/rotate-key`, 'POST', {}); S.newKey = { name: l.name, key: r.apiKey }; }, 'New key made. The old one stopped working.');
    }));
  });
}

// =============== Wallet ===============
const hex = (s) => '0x' + [...enc.encode(s)].map((b) => b.toString(16).padStart(2, '0')).join('');
const pad = (h) => h.replace(/^0x/, '').padStart(64, '0');
/** The wallet to use: the one Privy connected or created, else the browser extension. */
async function wallet() {
  const w = privy?.current?.wallets?.[0];
  if (w) return { eth: await w.getEthereumProvider(), address: w.address };
  if (!window.ethereum) throw new Error('Install a browser wallet such as MetaMask or Rabby first');
  const [address] = await window.ethereum.request({ method: 'eth_requestAccounts' });
  return { eth: window.ethereum, address };
}
async function linkWallet() {
  const { eth, address } = await wallet();
  const { nonce, message } = await api('/api/wallets/nonce', 'POST', {});
  const signature = await eth.request({ method: 'personal_sign', params: [hex(message), address] });
  await api('/api/wallets/link', 'POST', { address, nonce, signature });
}
async function verifyDeposit(txHash) {
  for (let i = 0; i < 40; i++) {
    try { return await api('/api/deposits/verify', 'POST', { txHash }); }
    catch (e) { if (e.code !== 'tx_pending') throw e; toast('Waiting for the network to confirm the payment'); await new Promise((r) => setTimeout(r, 6000)); }
  }
  throw new Error('Still not confirmed. Paste the transaction hash below to check again later.');
}
async function deposit(amountUsd) {
  const { eth, address: from } = await wallet();
  if (!me.wallets.some((w) => w.address === from.toLowerCase())) await linkWallet();
  await eth.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x' + cfg.chain.id.toString(16) }] });
  const data = '0xa9059cbb' + pad(cfg.chain.treasury) + pad(BigInt(Math.round(amountUsd * 1e6)).toString(16));
  const txHash = await eth.request({ method: 'eth_sendTransaction', params: [{ from, to: cfg.chain.usdc, data }] });
  return verifyDeposit(txHash);
}

async function viewWallet(el) {
  const [activity, withdrawals] = await Promise.all([api('/api/activity'), api('/api/withdrawals')]);
  const f = cfg.features, next = me.faucetNextAt;
  el.innerHTML = head('Wallet', 'Your balances and everything that happened in your account.')
    + `<div class="grid cols-2"><div class="grid">
      <div class="module"><h2>Balances</h2><div class="scroll-x"><table><thead><tr><th></th><th class="num">Available</th><th class="num">Locked</th><th class="num">Rented</th></tr></thead><tbody>
        <tr><td><span class="mdl"><i style="background:var(--accent);color:var(--bg)">$</i>USD</span></td><td class="num">${usd(me.balances.USD.available)}</td><td class="num">${usd(me.balances.USD.locked)}</td><td class="num note">-</td></tr>
        ${cfg.models.map((m) => `<tr><td>${mdl(m.id)}</td><td class="num">${qty(owned(m.id))}</td><td class="num">${qty(me.balances[m.id]?.locked ?? 0)}</td><td class="num">${qty(me.rented[m.id] ?? 0)}</td></tr>`).join('')}
      </tbody></table></div><p class="note" style="margin-top:10px">Locked means held by open orders, listings, positions or collateral.</p></div>
      <div class="module"><h2>Activity</h2>${activity.length ? `<table><tbody>${activity.map((a) => `<tr><td>${esc(a.title)}</td><td class="num note">${when(a.ts)}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">Nothing yet. Claim test balance or buy credits to get started.</p>'}</div>
    </div>
    <div class="grid">
      ${f.faucet ? `<div class="module glow stack"><h2>Test balance</h2><p class="muted">Claim $${f.faucetUsd} of test money once a day to try everything.</p>
        <button class="btn wide" id="faucet" ${next > Date.now() ? 'disabled' : ''}>${next > Date.now() ? `Next claim ${when(next)}` : `Claim $${f.faucetUsd}`}</button></div>` : ''}
      <div class="module stack"><h2>Add funds</h2>${f.deposits
        ? `<p class="muted">Send USDC on ${esc(cfg.chain.name)} from your browser wallet. It is added to your balance once the network confirms it.</p>
          <div class="row"><input id="depAmt" type="number" min="1" step="any" placeholder="Amount, $" style="flex:1"><button class="btn" id="dep">Add funds</button></div>
          <details><summary class="note">Sent it another way?</summary><div class="row" style="margin-top:8px"><input id="txh" placeholder="Transaction hash 0x…" style="flex:1"><button class="btn ghost small" id="chk">Check</button></div>
          <p class="note">Send from a wallet you have linked, to ${esc(cfg.chain.treasury)}. <button class="btn ghost small" data-copy="${esc(cfg.chain.treasury)}">Copy treasury</button></p></details>`
        : '<p class="muted">Deposits open with mainnet. Use the test balance until then.</p>'}</div>
      <div class="module stack"><h2>Withdraw</h2>
        ${me.wallets.length ? `<label class="field">To wallet<select id="wto">${me.wallets.map((w) => `<option>${esc(w.address)}</option>`).join('')}</select></label>
          <button class="btn ghost small" data-copy-sel="#wto" style="justify-self:start">Copy address</button>
          <label class="field">Amount, $<input id="wamt" type="number" min="1" step="any"></label><button class="btn wide" id="wd">Request withdrawal</button>
          <p class="note">Withdrawals are checked and sent by hand, usually within a day.</p>`
          : `<p class="muted">Link your wallet first. Funds only go to wallets you have proven are yours.</p>`}
        <button class="btn ghost" id="link">Link your wallet</button>
        ${withdrawals.length ? `<table><tbody>${withdrawals.map((w) => `<tr><td>${usd(w.amount)}<div class="note">${esc(w.address.slice(0, 8))}…${esc(w.address.slice(-6))}</div></td><td class="num">${w.status === 'paid' ? '<span class="up">Sent</span>' : w.status === 'rejected' ? 'Returned' : 'Pending'}</td></tr>`).join('')}</tbody></table>` : ''}
      </div></div></div>`;

  $$('[data-copy]', el).forEach((b) => (b.onclick = () => navigator.clipboard.writeText(b.dataset.copy).then(() => toast('Copied'))));
  $$('[data-copy-sel]', el).forEach((b) => (b.onclick = () => navigator.clipboard.writeText($(b.dataset.copySel).value).then(() => toast('Copied'))));
  $('#faucet')?.addEventListener('click', (e) => run(e.target, () => api('/api/faucet', 'POST', {}), (r) => `${usd(r.credited)} added`));
  $('#link').onclick = (e) => run(e.target, linkWallet, 'Wallet linked');
  $('#dep')?.addEventListener('click', (e) => { const a = Number($('#depAmt').value); if (!a) return toast('Enter an amount first', true); run(e.target, () => deposit(a), (r) => `${usd(r.credited)} added`); });
  $('#chk')?.addEventListener('click', (e) => run(e.target, () => verifyDeposit($('#txh').value.trim()), (r) => `${usd(r.credited)} added`));
  $('#wd')?.addEventListener('click', (e) => run(e.target, () => api('/api/withdrawals', 'POST', { address: $('#wto').value, amountUsd: Number($('#wamt').value) }), 'Withdrawal requested'));
}

const VIEWS = { chat: viewChat, trade: viewTrade, earn: viewEarn, positions: viewPositions, loop: viewLoop, wallet: viewWallet };

// ---------- boot ----------
async function boot() {
  cfg ??= await api('/api/config');
  if (cfg.auth.mode === 'privy') return bootPrivy();
  if (token) { try { me = await api('/api/me'); } catch { token = null; } }
  render();
}

async function bootPrivy() {
  token = null; localStorage.removeItem('synth.token');
  signin();
  const { startPrivy } = await import('/privy/privy.js');
  privy = startPrivy({ appId: cfg.auth.privyAppId, chainId: cfg.chain.id, logo: `${location.origin}/favicon.svg` });
  let profiled = false, loading = false; // Privy fires onChange several times while /api/me is in flight
  privy.onChange(async (s) => {
    if (!s.ready) return;
    if (privyPending && !s.authenticated) {
      privyPending = false; privy.current.login();
      const b = $('#privy-in'); if (b) { b.disabled = false; b.textContent = 'Sign in'; }
    }
    if (s.authenticated && !me) {
      if (loading) return;
      loading = true;
      try {
        me = await api('/api/me');
        if (!profiled) {
          profiled = true;
          const email = s.user?.email?.address ?? s.user?.google?.email, handle = s.user?.google?.name;
          if (email || handle) api('/api/me/profile', 'POST', { ...(email && { email }), ...(handle && { handle: handle.slice(0, 40) }) }).catch(() => {});
        }
      } catch (e) { toast(e.message, true); } finally { loading = false; }
      render();
    } else if (!s.authenticated && me) { me = null; token = null; render(); }
  });
}
window.addEventListener('hashchange', () => me && render());
document.addEventListener('click', (e) => { const p = $('#menu-pop'); if (p && !p.hidden && !e.target.closest('.menu')) p.hidden = true; });
boot().catch((e) => { root.innerHTML = `<p class="boot">Synth could not load: ${esc(e.message)}</p>`; });
