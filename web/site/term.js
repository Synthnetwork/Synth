// Synth landing: header, footer, theme switcher, ASCII/dither renderer and the small terminal animations.
(() => {
  const APP = 'https://app.synthnet.work';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const here = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#7dff9a';
  const rgb = (hex) => { let h = hex.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bayer = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];

  // ---------- header / footer / themes ----------
  const PAGES = [['markets', '/markets'], ['loop', '/loop'], ['security', '/security'], ['faq', '/faq']];
  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `<nav class="wrap"><a class="brand" href="/" aria-label="Synth home"><svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" style="fill:var(--accent)"/><path style="fill:var(--bg)" d="M29.12 25.73L28.53 26.25L28.17 26.61L27.29 27.58L26.52 28.58L26.02 29.32L25.27 30.52L24.88 31.22L24.03 32.89L23.50 34.03L23.26 34.61L23.24 34.64L22.64 36.08L22.19 37.26L22.15 37.32L22.15 37.36L22.08 37.52L21.60 38.81L21.16 40.11L21.14 40.14L20.94 40.75L20.92 40.79L20.92 40.83L20.83 41.05L20.64 41.68L20.61 41.72L20.61 41.75L20.06 43.45L19.64 44.87L19.54 45.25L19.39 45.71L19.38 45.79L19.34 45.88L19.33 45.97L19.29 46.05L19.15 46.62L19.11 46.71L18.84 47.77L18.82 47.82L18.51 49.13L18.51 49.19L18.45 49.46L18.40 49.87L18.40 50.08L18.43 50.29L18.51 50.59L18.65 50.86L18.82 51.08L19.07 51.31L19.18 51.39L19.44 51.51L19.48 51.51L19.59 51.56L19.87 51.61L20.15 51.61L20.42 51.56L20.60 51.50L20.81 51.40L21.05 51.23L21.25 51.04L21.43 50.84L21.94 50.16L22.82 48.91L25.74 44.50L27.35 42.13L28.47 40.56L29.49 39.22L30.12 38.42L30.78 37.64L31.73 36.60L32.29 36.05L33.09 35.37L33.71 34.93L34.04 34.75L34.45 35.16L34.86 35.64L35.21 36.10L35.87 37.07L36.30 37.75L36.93 38.84L37.58 40.01L38.12 41.03L39.04 42.90L40.26 45.48L41.42 48.00L41.52 48.25L42.34 50.03L42.83 51.14L42.97 51.43L43.65 52.95L43.67 52.97L44.44 54.68L45.57 57.11L45.61 57.16L46.48 58.98L47.21 60.44L48.07 62.09L48.90 63.63L49.74 65.11L50.34 66.09L51.12 67.33L51.81 68.37L52.51 69.33L53.40 70.48L53.75 70.90L54.72 71.98L55.55 72.81L56.11 73.32L56.61 73.75L57.61 74.51L58.65 75.16L59.33 75.53L59.76 75.74L60.82 76.17L61.66 76.42L62.37 76.58L62.82 76.65L63.42 76.73L64.15 76.75L64.17 76.76L64.98 76.74L65.00 76.73L65.28 76.72L66.07 76.61L66.88 76.42L67.78 76.13L68.48 75.84L69.05 75.54L69.48 75.30L70.06 74.92L70.97 74.22L71.84 73.41L72.33 72.88L72.72 72.43L73.32 71.66L73.61 71.23L73.64 71.22L73.97 70.73L74.49 69.90L75.13 68.79L75.97 67.14L76.41 66.20L76.75 65.40L76.78 65.37L77.37 63.93L77.83 62.75L77.86 62.69L78.41 61.20L78.41 61.16L78.83 60.02L78.83 59.98L79.38 58.37L79.38 58.33L79.89 56.76L80.38 55.15L80.47 54.77L80.62 54.30L80.63 54.22L80.67 54.13L80.68 54.05L80.72 53.96L80.78 53.69L80.80 53.66L80.87 53.39L80.90 53.30L80.93 53.17L81.10 52.57L81.17 52.24L81.20 52.19L81.48 50.99L81.56 50.56L81.61 50.14L81.61 49.92L81.55 49.57L81.40 49.21L81.23 48.97L81.06 48.80L80.83 48.63L80.43 48.46L80.15 48.41L79.86 48.41L79.60 48.46L79.44 48.50L79.21 48.61L79.07 48.70L78.79 48.94L78.58 49.18L78.11 49.80L77.35 50.87L76.01 52.87L74.25 55.55L72.64 57.92L71.54 59.45L70.53 60.80L69.89 61.59L69.23 62.37L68.59 63.09L68.01 63.68L67.46 64.19L66.99 64.59L66.36 65.05L65.97 65.26L65.56 64.85L65.11 64.31L64.63 63.67L64.12 62.91L63.60 62.08L63.14 61.29L62.12 59.41L61.18 57.54L60.53 56.17L60.50 56.15L60.33 55.76L60.28 55.68L60.02 55.08L59.99 55.06L58.42 51.63L56.24 46.80L54.43 42.88L53.53 41.03L52.79 39.54L51.73 37.51L50.99 36.16L50.27 34.91L49.58 33.76L48.71 32.40L48.20 31.65L47.34 30.47L46.61 29.53L45.94 28.74L45.28 28.02L44.46 27.20L43.78 26.58L43.40 26.26L42.36 25.48L41.30 24.81L40.23 24.26L39.36 23.91L38.35 23.59L37.70 23.44L37.19 23.36L36.59 23.28L35.85 23.26L35.83 23.25L35.03 23.27L34.01 23.39L33.05 23.61L32.33 23.85L31.73 24.09L30.80 24.55L29.83 25.18Z"/></svg>synth</a>
    <div class="links">${PAGES.map(([l, h]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${l === 'faq' ? 'FAQ' : l[0].toUpperCase() + l.slice(1)}</a>`).join('')}</div>
    <a class="xlink" href="https://x.com/TrySynthNet" target="_blank" rel="noopener" aria-label="Synth on X" title="@TrySynthNet"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a><a class="xlink" href="https://github.com/Synthnetwork/Synth" target="_blank" rel="noopener" aria-label="Synth on GitHub" title="Source on GitHub"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
    <a class="go" href="${APP}">Open app</a></nav>`;
  document.body.prepend(top);
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const FIG = String.raw`  ____              _   _
 / ___| _   _ _ __ | |_| |__
 \___ \| | | | '_ \| __| '_ \
  ___) | |_| | | | | |_| | | |
 |____/ \__, |_| |_|\__|_| |_|
        |___/`;
  const foot = $('#foot');
  if (foot) {
    foot.className = 'foot wrap';
    foot.innerHTML = `<pre aria-label="Synth">${FIG}</pre>
      <nav aria-label="Footer">${[...PAGES, ['docs', '/docs'], ['app', APP]].map(([l, h]) => `<a href="${h}">/${l}</a>`).join('')}</nav>
      <span>© ${new Date().getFullYear()} synth — running on base sepolia</span>`;
  }

  const THEMES = [['phosphor', 'Phosphor', '#7dff9a'], ['amber', 'Amber', '#ffb547'], ['ice', 'Ice', '#6cc8ff'], ['magenta', 'Magenta', '#ff5fd2'], ['mono', 'Mono', '#f5f5f5'], ['paper', 'Paper', '#121210']];
  const root = document.documentElement;
  root.dataset.theme = localStorage.getItem('synth.theme') || root.dataset.theme || 'phosphor';
  const tw = document.createElement('div');
  tw.className = 'themes'; tw.setAttribute('role', 'radiogroup'); tw.setAttribute('aria-label', 'Color theme');
  tw.innerHTML = '<span>theme:</span>' + THEMES.map(([id, name, c]) => `<button type="button" role="radio" data-t="${id}" aria-label="${name}" title="${name}"><i style="background:${c}${id === 'paper' ? ';box-shadow:inset 0 0 0 1px #888' : ''}"></i><b>${name}</b></button>`).join('');
  document.body.append(tw);
  const markTheme = () => $$('button', tw).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.t === root.dataset.theme)));
  tw.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; root.dataset.theme = b.dataset.t; localStorage.setItem('synth.theme', b.dataset.t); markTheme(); };
  markTheme();

  // ---------- reveal on view + scramble text ----------
  const onView = (el, fn, margin = '-80px') => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: `0px 0px ${margin} 0px` });
    io.observe(el);
  };
  $$('.reveal').forEach((el) => onView(el, () => el.classList.add('in')));
  const GLYPHS = '!<>-_\\/[]{}=+*^?#%&$@01';
  $$('[data-scramble]').forEach((el) => {
    const text = el.textContent, delay = +(el.dataset.delay || 0) * 1000;
    el.setAttribute('aria-label', text);
    const span = document.createElement('span'); span.setAttribute('aria-hidden', 'true');
    el.replaceChildren(span);
    if (still) { span.textContent = text; return; }
    span.textContent = text.replace(/\S/g, ' ');
    onView(el, () => {
      const start = performance.now() + delay, frames = Math.max(18, text.length * 1.4);
      let f = 0;
      const tick = (t) => {
        if (t < start) return requestAnimationFrame(tick);
        const done = Math.floor((++f / frames) * text.length);
        span.textContent = [...text].map((c, i) => (i < done || c === ' ' ? c : i < done + 6 ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : ' ')).join('');
        if (done < text.length) requestAnimationFrame(tick); else span.textContent = text;
      };
      requestAnimationFrame(tick);
    }, '-40px');
  });

  $$('[data-copy]').forEach((b) => {
    const k = $('.k', b);
    b.onclick = () => navigator.clipboard.writeText(b.dataset.copy).then(() => { k.textContent = 'copied'; setTimeout(() => (k.textContent = 'copy'), 1600); }).catch(() => {});
  });

  // ---------- 3D signed-distance renderer (ASCII or 1-bit dither) ----------
  const SHAPES = ['torus', 'blob', 'cube', 'knot'];
  const len = (x, y, z) => Math.sqrt(x * x + y * y + z * z);
  const SDF = {
    torus: (x, y, z) => { const q = Math.sqrt(x * x + z * z) - 0.95; return Math.sqrt(q * q + y * y) - 0.4; },
    blob: (x, y, z, t) => len(x, y, z) - 1.05 + 0.11 * Math.sin(4.2 * x + t) * Math.sin(4.2 * y + t * 0.7) * Math.sin(4.2 * z),
    cube: (x, y, z) => { const a = Math.abs(x) - 0.78, b = Math.abs(y) - 0.78, c = Math.abs(z) - 0.78; return len(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0) - 0.16; },
    knot: (x, y, z) => { const u = Math.atan2(z, x), r = Math.sqrt(x * x + z * z) - 0.95, c = Math.cos(u * 1.5), s = Math.sin(u * 1.5); return Math.max(Math.abs(c * r - s * y) - 0.42, Math.abs(s * r + c * y) - 0.16) - 0.04; },
  };
  const blend = (x, y, z, st) => { let d = 0, w = 0; for (const k of SHAPES) if (st.w[k] > 0.001) { d += SDF[k](x, y, z, st.t) * st.w[k]; w += st.w[k]; } return d / (w || 1); };
  const L = (() => { const v = [-0.5, 0.75, -0.55], n = len(...v); return v.map((c) => c / n); })();
  function shade(buf, W, H, aspect, st) {
    const cx = Math.cos(st.ax), sx = Math.sin(st.ax), cy = Math.cos(st.ay), sy = Math.sin(st.ay), px = 1.8 / Math.min(W, H * aspect);
    const f = (x, y, z) => { const ry = y * cx - z * sx, rz = y * sx + z * cx; return blend(x * cy + rz * sy, ry, -x * sy + rz * cy, st); };
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      let dx = (i + 0.5 - W / 2) * px, dy = -(j + 0.5 - H / 2) * px * aspect, dz = 1.7;
      const n = len(dx, dy, dz); dx /= n; dy /= n; dz /= n;
      let t = 1.5, hit = false;
      for (let k = 0; k < 34; k++) { const d = f(dx * t, dy * t, -3.2 + dz * t); if (d < 0.006) { hit = true; break; } t += d * 0.9; if (t > 6) break; }
      let v = 0;
      if (hit) {
        const x = dx * t, y = dy * t, z = -3.2 + dz * t, e = 0.01;
        const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e);
        let nx = a - b - c + d, ny = -a - b + c + d, nz = -a + b - c + d; const m = len(nx, ny, nz) || 1; nx /= m; ny /= m; nz /= m;
        const diff = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]), rim = Math.pow(1 - Math.max(0, -(nx * dx + ny * dy + nz * dz)), 2.5), spec = Math.pow(Math.max(0, nx * 0.3 + ny * 0.6 - nz * 0.74), 24);
        v = Math.min(1, 0.08 + diff * 0.8 + rim * 0.35 + spec * 0.6);
      }
      buf[j * W + i] = v;
    }
  }
  const RAMP = ' .,:;-=+*x#%@';
  const stage = $('#render');
  if (stage) {
    let mode = 'ascii', shape = 'torus';
    const cell = 10, w = Object.fromEntries(SHAPES.map((s) => [s, s === shape ? 1 : 0]));
    let W = 0, H = 0, cw = cell * 0.6, ch = cell * 1.18, buf = new Float32Array(0), out;
    const build = () => {
      const r = stage.getBoundingClientRect();
      if (mode === 'ascii') {
        if (!(out instanceof HTMLPreElement)) { out = document.createElement('pre'); out.setAttribute('aria-hidden', 'true'); out.style.font = `${cell}px/${ch}px var(--mono)`; stage.replaceChildren(out); }
        const m = document.createElement('span'); m.textContent = 'M'.repeat(20); m.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font:${cell}px/${ch}px var(--mono)`;
        stage.append(m); cw = m.getBoundingClientRect().width / 20; m.remove();
        W = Math.max(10, Math.floor(r.width / cw)); H = Math.max(6, Math.floor(r.height / ch));
      } else {
        if (!(out instanceof HTMLCanvasElement)) { out = document.createElement('canvas'); out.setAttribute('aria-hidden', 'true'); stage.replaceChildren(out); }
        W = Math.max(10, Math.floor(r.width / 4)); H = Math.max(6, Math.floor(r.height / 4)); out.width = W; out.height = H;
      }
      buf = new Float32Array(W * H);
    };
    new ResizeObserver(build).observe(stage);
    document.fonts?.ready.then(build);
    let mx = 0, my = 0, ax = -0.95, ay = 0.6, last = 0, visible = true;
    addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);
    const t0 = performance.now();
    const frame = (now) => {
      requestAnimationFrame(frame);
      if (!visible || now - last < 33 || !W) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      for (const s of SHAPES) w[s] += ((s === shape ? 1 : 0) - w[s]) * Math.min(1, dt * 4);
      if (!still) ay += dt * 0.45;
      ax += (-0.95 + my * 1.2 - ax) * Math.min(1, dt * 3);
      const st = { ax, ay: ay + mx * 1.6, t: (now - t0) / 1000, w };
      if (mode === 'ascii') {
        shade(buf, W, H, ch / cw, st);
        let s = '';
        for (let j = 0; j < H; j++) { for (let i = 0; i < W; i++) { const v = buf[j * W + i]; s += v <= 0 ? ' ' : RAMP[Math.min(RAMP.length - 1, 1 + Math.floor(v * (RAMP.length - 1)))]; } s += '\n'; }
        out.textContent = s;
      } else {
        shade(buf, W, H, 1, st);
        const ctx = out.getContext('2d'), img = ctx.createImageData(W, H), [r, g, b] = rgb(accent());
        for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = buf[j * W + i]; if (v > 0 && v > bayer(i, j)) { const o = (j * W + i) * 4; img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = 255; } }
        ctx.putImageData(img, 0, 0);
      }
    };
    requestAnimationFrame(frame);
    const file = $('#rfile');
    const sync = () => {
      file.textContent = `render://${shape}.${mode === 'ascii' ? 'txt' : '1bit'}`;
      $$('[data-mode]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === mode)));
      $$('[data-shape]').forEach((b) => { const on = b.dataset.shape === shape; b.setAttribute('aria-pressed', String(on)); b.textContent = on ? `[${b.dataset.shape}]` : b.dataset.shape; });
      stage.setAttribute('aria-label', `Animated 3D ${shape} rendered as ${mode === 'ascii' ? 'text characters' : 'dithered pixels'}`);
    };
    $$('[data-mode]').forEach((b) => (b.onclick = () => { mode = b.dataset.mode; out = null; build(); sync(); }));
    $$('[data-shape]').forEach((b) => (b.onclick = () => { shape = b.dataset.shape; sync(); }));
    sync();
  }

  // ---------- terminal demo ----------
  const term = $('#term');
  if (term) {
    const LINES = [
      ['cmd', 'export OPENAI_BASE_URL=https://app.synthnet.work/v1'],
      ['cmd', 'export OPENAI_API_KEY=$LOOP_KEY'],
      ['out', '✓ loop: research-agent · limit $5.00 / day'],
      ['cmd', 'python agent.py'],
      ['bar', 'sealing'],
      ['bar', 'answering'],
      ['ok', '● done  deepseek-v3  412 tokens  paid by loop'],
      ['cmd', 'tail -f loop.log'],
      ['dim', '12:04:11  chat  deepseek-v3      200   412ms   $0.0005'],
      ['dim', '12:04:12  chat  claude-opus-5.6  200   1.8s    $0.0182'],
      ['dim', '12:04:14  swap  llama → qwen     done  1M credits'],
    ];
    const bar = (label, p) => { const n = Math.round(p * 28); return `${label.padEnd(10)} [${'█'.repeat(n)}${'░'.repeat(28 - n)}] ${String(Math.round(p * 100)).padStart(3)}%`; };
    const row = ([kind, text], typed = text.length, p = 1, typing = false) => {
      if (kind === 'cmd') return `<div><span class="acc">❯ </span><span${typing ? ' class="caret"' : ''}>${esc(text.slice(0, typed))}</span></div>`;
      if (kind === 'bar') return `<div>${bar(text, p)}</div>`;
      return `<div class="${kind}">${esc(text)}</div>`;
    };
    const prompt = '<div><span class="acc">❯ </span><span class="caret"></span></div>';
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    onView(term, async () => {
      if (still) { term.innerHTML = LINES.map((l) => row(l)).join('') + prompt; return; }
      let html = '';
      for (const l of LINES) {
        if (l[0] === 'cmd') {
          await wait(400);
          for (let i = 1; i <= l[1].length; i++) { term.innerHTML = html + row(l, i, 1, i < l[1].length); await wait(38); }
          await wait(350);
        } else if (l[0] === 'bar') {
          for (let p = 0; p <= 1.0001; p += 0.05) { term.innerHTML = html + row(l, 0, p); await wait(45); }
        } else { term.innerHTML = html + row(l); await wait(l[0] === 'dim' ? 520 : 260); }
        html += row(l);
        term.innerHTML = html;
      }
      term.innerHTML = html + prompt;
    }, '-120px');
  }

  // ---------- feature card animations ----------
  const every = (ms, fn) => { let i = 0; fn(0); if (!still) setInterval(() => fn(++i), ms); };
  const DEMOS = {
    swap: (el) => { const s = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏', pairs = ['deepseek → claude', 'llama → qwen', 'qwen → deepseek']; every(90, (i) => (el.innerHTML = `<span class="acc">${s[i % 10]}</span> swapping ${pairs[Math.floor(i / 24) % 3]}`)); },
    book: (el) => { const b = '▁▂▃▄▅▆▇█'; every(140, (i) => (el.innerHTML = `<span class="acc">${Array.from({ length: 30 }, (_, c) => b[Math.floor((Math.sin((c + i) * 0.45) * 0.5 + 0.5) * 0.6 * 8 + (Math.sin((c + i) * 1.3) * 0.5 + 0.5) * 0.4 * 8) % 8]).join('')}</span>`)); },
    rent: (el) => every(220, (i) => (el.innerHTML = Array.from({ length: 16 }, (_, s) => ((s + i) % 7 === 0 ? '<span class="acc">■</span>' : '<span class="muted">□</span>')).join(''))),
    lend: (el) => { const a = ['loan_••••3f9a  4.2% apr', 'loan_••••c21e  6.0% apr', 'loan_••••77b0  3.5% apr']; every(1600, (i) => (el.innerHTML = `${a[i % 3]} <span class="acc">repaid ✓</span>`)); },
    lease: (el) => { const g = '01░▒▓'; every(120, (i) => (el.innerHTML = Array.from({ length: 4 }, (_, f) => `<span class="blk">${Array.from({ length: 30 }, (_, m) => { const p = (m * 7 + f * 3 + i) % 11; return p < 2 ? `<span class="acc">${g[(m + i) % 5]}</span>` : `<span class="faint">${p < 5 ? '·' : ' '}</span>`; }).join('')}</span>`).join(''))); },
    perp: (el) => every(700, (i) => { const up = (i * 17) % 9 > 3; el.innerHTML = `mark $${(1.04 + ((i * 17) % 9) * 0.01).toFixed(4)} / 1M  <span class="acc">${up ? '▲ long' : '▼ short'}</span>`; }),
  };
  $$('[data-demo]').forEach((el) => DEMOS[el.dataset.demo]?.(el));

  // ---------- big dithered word, fills in as you scroll ----------
  const word = $('#word');
  if (word) {
    const cv = $('canvas', word), text = word.getAttribute('aria-label');
    let W = 0, H = 0, mask = null;
    const progress = () => { const r = word.getBoundingClientRect(); return still ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight / 2 + r.height / 2))); };
    const paint = () => {
      if (!mask) return;
      const v = Math.min(1, progress() * 1.25), ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), [r, g, b] = rgb(accent());
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = (y * W + x) * 4; if ((mask[o] / 255) * v > bayer(x, y)) { img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = 255; } }
      ctx.putImageData(img, 0, 0);
    };
    const build = () => {
      W = Math.max(40, Math.floor(word.clientWidth / 5)); H = Math.max(12, Math.floor(W * 0.22)); cv.width = W; cv.height = H;
      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const c = off.getContext('2d');
      c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `800 ${Math.floor(H * 0.86)}px "Martian Mono", monospace`;
      const tw = c.measureText(text).width;
      if (tw > W * 0.96) c.font = `800 ${Math.floor((H * 0.86 * W * 0.96) / tw)}px "Martian Mono", monospace`;
      c.fillText(text, W / 2, H / 2 + 2);
      const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.55)');
      c.globalCompositeOperation = 'source-atop'; c.fillStyle = gr; c.fillRect(0, 0, W, H);
      mask = c.getImageData(0, 0, W, H).data; paint();
    };
    new ResizeObserver(build).observe(word);
    document.fonts?.ready.then(build);
    addEventListener('scroll', paint, { passive: true });
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // ---------- live prices ----------
  const rows = $('#rows'), prices = $('#prices');
  if (rows || prices) {
    const usd = (m, d = 2) => '$' + (m / 1e6).toFixed(d);
    fetch('/api/config').then((r) => r.json()).then((cfg) => {
      if (rows) {
        rows.innerHTML = cfg.models.map((m, i) => `<div style="transition-delay:${i * 0.12}s"><span class="acc">${esc(m.name)}</span><span>list ${usd(m.list)}  ·  floor ${usd(m.floor)}</span><span class="m">${esc(m.maker)}</span></div>`).join('');
        onView(rows, () => rows.classList.add('in'), '0px');
      }
      if (prices) {
        const terms = document.querySelector('[data-lease]') ? cfg.leaseTerms ?? [] : [];
        prices.innerHTML = cfg.models.map((m) => `<tr><td>${esc(m.name)}</td><td class="hide-s muted">${esc(m.maker)}</td><td class="n">${usd(m.list)}</td><td class="n hide-s">${usd(m.floor)}</td>${terms.map((t) => `<td class="n hide-s">${usd(Math.ceil((m.list * (10000 - t.discountBps)) / 10000))}</td>`).join('')}</tr>`).join('');
      }
    }).catch(() => {
      if (rows) { rows.innerHTML = `<div><span class="acc">prices</span><span>shown in the <a class="acc" href="${APP}">app</a></span></div>`; rows.classList.add('in'); }
      if (prices) prices.innerHTML = `<tr><td colspan="7" class="muted">Prices are shown in the <a href="${APP}">app</a>.</td></tr>`;
    });
  }
})();

// ---------- map: what Synth does, as a small branching tree (#map) ----------
(() => {
  const el = document.getElementById('map');
  if (!el) return;
  const APP = 'https://app.synthnet.work';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TREE = [
    ['Chat', '#/chat', [['Any model', 'four models, one balance'], ['Encrypted', 'sealed on your device'], ['No copies', 'Synth stores no prompts']]],
    ['Markets', '#/trade', [['Swap', 'one model into another'], ['Buy and sell', 'an order book per model'], ['Long and short', 'worst case known first', '#/positions']]],
    ['Earn', '#/earn', [['Rent', 'by the hour, or list yours'], ['Lend', 'at the rate you set'], ['Lease', 'lock a price for 30–180 days']]],
    ['Loop', '#/loop', [['API key', 'OpenAI-compatible'], ['Budget', 'a daily cap per agent'], ['Wallet', 'its own fee address']]],
  ];
  // synth in the middle; the first two branches fan out to the left, the last two to the right
  const W = 1160, H = 320, CX = W / 2, CY = H / 2, leaves = TREE.flatMap((b) => b[2]).length;
  const R = { w: 100, h: 100 }, B = { w: 132, h: 46 }, L = { w: 232, h: 40 };
  const SLOT = (H - 20) / 6, ly = (j) => 10 + SLOT / 2 + j * SLOT;           // six leaves per side
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  // a bundle of thin strands between two points that fans out in the middle, like fibres
  const bundle = (x1, y1, x2, y2, n, spread) => Array.from({ length: n }, () => {
    const a = rnd() * spread, b = rnd() * spread, mx = (x1 + x2) / 2;
    return `M${x1} ${y1 + rnd() * 2}C${mx + rnd() * 30} ${y1 + a} ${mx + rnd() * 30} ${y2 + b} ${x2} ${y2 + rnd() * 2}`;
  });
  const curve = (x1, y1, x2, y2) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
  const strands = [], spines = [];
  let svg = '';
  TREE.forEach(([name, href, kids], k) => {
    const s = k < 2 ? -1 : 1, row = k % 2;                                  // side, and top/bottom on that side
    const bx = CX + s * 220, by = ly(row * 3 + 1);                          // branch centre
    const rootEdge = CX + s * R.w / 2, bNear = bx - s * B.w / 2, bFar = bx + s * B.w / 2;
    const lx = CX + s * (W / 2 - 4 - L.w / 2), lNear = lx - s * L.w / 2;    // leaf centre and inner edge
    strands.push(...bundle(rootEdge, CY, bNear, by, 9, 26));
    spines.push(curve(rootEdge, CY, bNear, by));
    kids.forEach(([leaf, note, own], j) => {
      const y = ly(row * 3 + j);
      strands.push(...bundle(bFar, by, lNear, y, 5, 14));
      spines.push(curve(bFar, by, lNear, y));
      svg += `<a href="${APP}/${own || href}" class="mleaf"><rect x="${lx - L.w / 2}" y="${y - L.h / 2}" width="${L.w}" height="${L.h}" rx="7"/>
        <text x="${lx}" y="${y - 3}" class="t">${leaf}</text><text x="${lx}" y="${y + 12}" class="d">${note}</text><circle cx="${lNear}" cy="${y}" r="2"/></a>`;
    });
    svg += `<a href="${APP}/${href}" class="mbranch"><rect x="${bx - B.w / 2}" y="${by - B.h / 2}" width="${B.w}" height="${B.h}" rx="9"/>
      <text x="${bx}" y="${by - 1}" class="t">${name}</text><text x="${bx}" y="${by + 14}" class="d">${kids.length} TOOLS</text>
      <circle cx="${bNear}" cy="${by}" r="2.6"/><circle cx="${bFar}" cy="${by}" r="2.6"/></a>`;
  });
  const sparks = still ? '' : spines.filter((_, j) => j % 2 === 0).map((d, j) =>
    `<circle r="1.8" class="spark"><animateMotion dur="${3.2 + (j % 5) * 0.7}s" begin="-${(j * 0.53) % 4}s" repeatCount="indefinite" path="${d}"/></circle>`).join('');
  el.innerHTML = `<svg class="mapsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Synth: Chat, Markets, Earn and Loop, with three tools each">
    <g class="strands">${strands.map((d) => `<path d="${d}"/>`).join('')}</g>${sparks}
    <a href="${APP}" class="mroot"><rect x="${CX - R.w / 2}" y="${CY - R.h / 2}" width="${R.w}" height="${R.h}" rx="22"/>
      <title>Synth</title><g transform="translate(${CX - 26} ${CY - 26}) scale(.52)"><rect width="100" height="100" rx="24" class="lt"/><path class="lp" d="${document.querySelector('.top .brand path').getAttribute('d')}"/></g>
      <circle cx="${CX - R.w / 2}" cy="${CY}" r="4" class="hub"/><circle cx="${CX + R.w / 2}" cy="${CY}" r="4" class="hub"/></a>${svg}</svg>
    <ul class="maplist">${TREE.map(([n, h, k]) => `<li><a href="${APP}/${h}">${n}</a><span>${k.map((x) => x[0]).join(' · ')}</span></li>`).join('')}</ul>`;
})();
