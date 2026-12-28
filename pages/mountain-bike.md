---
layout: game
short_title: " "
title: "Mountain Bike"
permalink: /mountain-bike/
---

<style>
  :root { --ink: #eefcf4; --line: rgba(255, 255, 255, .18); --accent: #6fe0b4; --accent-ink: #052a1f; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { margin: 0; height: 100%; }
  body {
    min-height: 100vh; min-height: 100dvh;
    display: grid; place-items: center;
    overflow: hidden;
    color: var(--ink);
    background: radial-gradient(120% 90% at 50% 0%, #1f4448 0%, #0f252d 55%, #071116 100%);
    font-family: "Segoe UI", "Trebuchet MS", system-ui, sans-serif;
    user-select: none; -webkit-user-select: none;
  }
  .stage {
    position: relative;
    width: min(1120px, 100vw, calc(100dvh * 1.6));
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #7fb6dd;
    box-shadow: 0 30px 80px rgba(0, 0, 0, .55);
    touch-action: manipulation;
  }
  @media (min-width: 1160px) and (min-height: 740px) {
    .stage { border-radius: 18px; }
  }
  #game { display: block; width: 100%; height: 100%; touch-action: none; }
  .hud { position: absolute; inset: 0; pointer-events: none; font-size: clamp(10px, 1.2vw, 13px); }
  .hud-top {
    position: absolute; top: 0; left: 0; right: 0;
    display: flex; align-items: center; gap: clamp(4px, .7vw, 8px);
    padding: clamp(7px, 1.1vw, 12px);
  }
  .gap { flex: 1; }
  .pill {
    display: inline-flex; align-items: center; gap: 5px;
    padding: clamp(4px, .6vw, 7px) clamp(8px, 1vw, 12px);
    color: var(--ink);
    background: rgba(8, 22, 26, .62);
    border: 1px solid var(--line);
    border-radius: 999px;
    font-weight: 700; letter-spacing: .02em; line-height: 1.2; white-space: nowrap;
    backdrop-filter: blur(8px);
  }
  .pill.link, button.pill { pointer-events: auto; text-decoration: none; cursor: pointer; font: inherit; font-weight: 700; }
  .pill.link:hover, .pill.link:focus-visible, button.pill:hover, button.pill:focus-visible {
    background: var(--accent); color: var(--accent-ink); border-color: var(--accent); outline: none;
  }
  .pill.link:focus-visible, button.pill:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  .pill.icon { width: 2.3em; height: 2.3em; padding: 0; justify-content: center; }
  button.pill:disabled { opacity: .45; cursor: default; }
  #timePill { font-variant-numeric: tabular-nums; min-width: 5.2em; justify-content: center; }
  #cpPill { font-variant-numeric: tabular-nums; }
  .hud-bottom {
    position: absolute; left: 0; right: 0; bottom: clamp(7px, 1.1vw, 12px);
    display: flex; flex-direction: column; align-items: center;
    padding: 0 10px;
  }
  .hint {
    margin: 0; padding: clamp(4px, .6vw, 6px) clamp(9px, 1.2vw, 14px);
    color: #f0fff7; background: rgba(6, 20, 22, .55);
    border: 1px solid rgba(255, 255, 255, .1); border-radius: 10px;
    font-size: clamp(10px, 1.1vw, 12.5px); line-height: 1.4; text-align: center;
    backdrop-filter: blur(6px);
  }
  .touch { display: none; width: 100%; align-items: flex-end; justify-content: space-between; pointer-events: none; }
  .touch-group { display: flex; gap: 10px; }
  .tbtn {
    pointer-events: auto;
    display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
    width: clamp(54px, 9vw, 72px); height: clamp(48px, 8vw, 62px);
    color: #eefcf4;
    background: rgba(8, 24, 28, .62);
    border: 1px solid rgba(255, 255, 255, .26);
    border-radius: 14px;
    font: inherit; font-size: clamp(15px, 2.2vw, 20px); font-weight: 800; line-height: 1;
    touch-action: none; -webkit-tap-highlight-color: transparent;
    backdrop-filter: blur(8px);
  }
  .tbtn span { font-size: .48em; letter-spacing: .08em; text-transform: uppercase; }
  .tbtn.jump { width: clamp(64px, 11vw, 86px); background: rgba(111, 224, 180, .88); color: var(--accent-ink); border-color: rgba(255, 255, 255, .4); }
  .tbtn:active, .tbtn.down { filter: brightness(1.15); transform: translateY(1px); }
  @media (pointer: coarse) {
    .hint { display: none; }
    .touch { display: flex; }
  }
  .banner {
    position: absolute; left: 50%; top: 22%;
    width: max-content; max-width: 88%; padding: 0 10px;
    opacity: 0; transform: translate(-50%, -8px) scale(.97);
    transition: opacity .2s ease, transform .2s ease;
    color: #f4fff9; font-size: clamp(20px, 3.4vw, 38px); font-weight: 900; letter-spacing: -.01em; line-height: 1.1;
    text-align: center; text-shadow: 0 3px 0 rgba(8, 36, 34, .45), 0 8px 24px rgba(0, 0, 0, .4);
    pointer-events: none;
  }
  .banner.on { opacity: 1; transform: translate(-50%, 0) scale(1); }
  .over {
    position: absolute; inset: 0; display: grid; place-items: center;
    padding: 16px; background: rgba(5, 16, 20, .74); backdrop-filter: blur(5px);
    pointer-events: auto;
  }
  .over-card {
    width: min(480px, 100%);
    padding: clamp(18px, 3.2vw, 32px) clamp(16px, 2.6vw, 28px);
    text-align: center;
    background: linear-gradient(170deg, #254240, #12262a);
    border: 1px solid var(--line); border-radius: 16px;
    box-shadow: 0 26px 70px rgba(0, 0, 0, .55), inset 0 1px 0 rgba(255, 255, 255, .08);
  }
  .over-kicker { margin: 0; color: var(--accent); font-size: clamp(9px, 1vw, 11px); font-weight: 800; letter-spacing: .2em; text-transform: uppercase; }
  .over-card h1 { margin: 8px 0 0; font-size: clamp(24px, 3.6vw, 36px); font-weight: 900; letter-spacing: -.025em; line-height: 1.02; }
  .over-text { margin: 10px 0 0; color: #c9ded6; font-size: clamp(11px, 1.2vw, 13.5px); line-height: 1.55; }
  .over-keys { margin: 10px 0 0; color: #93b0a8; font-size: clamp(9.5px, 1.05vw, 11.5px); line-height: 1.5; }
  .cta {
    pointer-events: auto;
    margin-top: 18px;
    padding: clamp(9px, 1.1vw, 13px) clamp(20px, 2.6vw, 32px);
    color: var(--accent-ink);
    background: linear-gradient(180deg, #b4f5d8, #6fe0b4 62%, #3fc492);
    border: 0; border-radius: 999px;
    box-shadow: 0 3px 0 #1b6e52, 0 10px 24px rgba(0, 0, 0, .36), inset 0 1px 0 rgba(255, 255, 255, .5);
    cursor: pointer;
    font: inherit; font-size: clamp(12px, 1.35vw, 15px); font-weight: 800; letter-spacing: .04em;
    transition: transform .12s, filter .12s;
  }
  .cta:hover, .cta:focus-visible { filter: brightness(1.06); transform: translateY(-1px); outline: 2px solid #fff; outline-offset: 3px; }
  .cta:active { transform: translateY(1px); box-shadow: 0 1px 0 #1b6e52; }
  @media (prefers-reduced-motion: reduce) {
    .banner, .cta { transition: none; }
  }
  @media (max-width: 520px), (max-height: 520px) {
    .over { padding: 6px; overflow-y: auto; }
    .over-card { padding: 9px 12px; }
    .over-card h1 { margin-top: 4px; font-size: 20px; }
    .over-text { margin-top: 5px; font-size: 10.5px; line-height: 1.4; }
    .over-keys { display: none; }
    .cta { margin-top: 9px; padding: 7px 16px; font-size: 11.5px; }
  }
</style>

<main class="stage">
  <canvas id="game" width="960" height="600" aria-label="Mountain Bike. A rider on a mountain bike rolls down Pine Ridge. Jump over rocks and logs, keep your speed, and reach the base camp tent at the bottom for a best time."></canvas>
  <div class="hud">
    <div class="hud-top">
      <a class="pill link" href="{{ '/games/' | relative_url }}">← All games</a>
      <span class="pill" id="timePill">0:00.0</span>
      <span class="pill" id="cpPill">CP 0/8</span>
      <span class="pill" id="wipePill">Wipes 0</span>
      <span class="gap"></span>
      <button class="pill icon" id="retryBtn" type="button" aria-label="Restart ride" title="Restart ride (R)">↻</button>
      <button class="pill icon" id="muteBtn" type="button" aria-label="Mute sound" aria-pressed="false">🔊</button>
    </div>
    <div class="hud-bottom">
      <p class="hint">→ or D pedal · ← or A brake · Space, W or ↑ jump · Reach base camp!</p>
      <div class="touch" aria-label="Touch controls">
        <div class="touch-group">
          <button type="button" class="tbtn" data-key="left" aria-label="Brake, or tilt back in the air">◀<span>Brake</span></button>
          <button type="button" class="tbtn" data-key="right" aria-label="Pedal, or tilt forward in the air">▶<span>Pedal</span></button>
        </div>
        <button type="button" class="tbtn jump" data-key="jump" aria-label="Jump">⤒<span>Jump</span></button>
      </div>
    </div>
    <div class="banner" id="banner" role="status" aria-live="polite"></div>
    <div class="over" id="over">
      <div class="over-card">
        <p class="over-kicker" id="overKicker">Pine Ridge · Downhill</p>
        <h1 id="overTitle">Mountain Bike</h1>
        <p class="over-text" id="overText">Ride down Pine Ridge to base camp. Hop over rocks and logs, keep your speed, and stay on the bike. Reach base camp for your best time.</p>
        <p class="over-keys" id="overKeys">→ or D pedals · ← or A brakes · Space, W or ↑ jumps · In the air, ← → tilt the bike</p>
        <button class="cta" id="overBtn" type="button">Start the ride</button>
      </div>
    </div>
  </div>
</main>

<script>
(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const canvas = $('#game');
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- constants ---------- */
  const W = 960, H = 600;
  const DX = 6, T0 = -300, R = 11, WB = 23;           // terrain sample step and origin, wheel radius, half wheelbase
  const GRAV = 1400, DRAG = .002, FRIC = 16, PEDAL = 230, BRAKE = 720, MINV = 70;
  const JUMP = 425, ROT = 4.2, MAXLAND = 1.0, COYOTE = .08, JBUF = .12;
  const START_X = 70, FINISH_X = 10780;
  const MUTE_KEY = 'mountain-bike.mute.v1', BEST_KEY = 'mountain-bike.best.v1';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const normAngle = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };

  /* ---------- course ---------- */
  function buildCourse() {
    const ys = [];
    const obstacles = [];
    const checkpoints = [];
    let x = T0, y = 0;
    function append(len, fn) {
      const n = Math.max(1, Math.round(len / DX));
      for (let i = 0; i < n; i++) {
        ys.push(y);
        y += fn((i + .5) / n) * DX;
        x += DX;
      }
      return x;
    }
    const ramp = (len, s0, s1) => append(len, (t) => s0 + (s1 - s0) * t);
    const flat = (len, s) => append(len, () => s);
    const roll = (len, s0, amp, waves) => append(len, (t) => s0 + amp * Math.sin(t * Math.PI * 2 * waves));
    const cliff = (drop) => { ys[ys.length - 1] = y + drop; y += drop; };

    append(360, (t) => 0.06 + 0.06 * t);   // start meadow:  -300 .. 60
    flat(340, 0.12);                        // 60 .. 400
    ramp(240, 0.12, 0.28);                  // 400 .. 640
    flat(220, 0.28);                        // 640 .. 860
    roll(520, 0.28, 0.16, 3);               // 860 .. 1380
    ramp(100, 0.28, -0.30);                 // kicker 1:  1380 .. 1480
    cliff(70);
    flat(520, 0.36);                        // landing:   1480 .. 2000
    roll(460, 0.36, 0.15, 2);               // 2000 .. 2460
    ramp(200, 0.36, 0.52);                  // 2460 .. 2660
    flat(360, 0.52);                        // 2660 .. 3020
    ramp(120, 0.52, -0.32);                 // kicker 2:  3020 .. 3140
    cliff(120);
    flat(700, 0.42);                        // landing:   3140 .. 3840
    ramp(200, 0.42, 0.24);                  // 3840 .. 4040
    roll(520, 0.24, 0.17, 3);               // 4040 .. 4560
    ramp(200, 0.24, 0.30);                  // 4560 .. 4760
    flat(520, 0.30);                        // 4760 .. 5280
    roll(560, 0.30, 0.15, 3);               // 5280 .. 5840
    ramp(180, 0.30, 0.14);                  // 5840 .. 6020
    flat(420, 0.14);                        // 6020 .. 6440
    ramp(160, 0.14, 0.34);                  // 6440 .. 6600
    flat(300, 0.34);                        // 6600 .. 6900
    ramp(100, 0.34, -0.30);                 // kicker 3:  6900 .. 7000
    cliff(90);
    flat(620, 0.38);                        // landing:   7000 .. 7620
    ramp(200, 0.38, 0.22);                  // 7620 .. 7820
    roll(520, 0.22, 0.17, 3);               // 7820 .. 8340
    flat(360, 0.22);                        // 8340 .. 8700
    ramp(220, 0.22, 0.44);                  // 8700 .. 8920
    flat(320, 0.44);                        // 8920 .. 9240
    ramp(200, 0.44, 0.24);                  // 9240 .. 9440
    roll(500, 0.24, 0.13, 2);               // 9440 .. 9940
    flat(360, 0.18);                        // 9940 .. 10300
    ramp(260, 0.18, 0.04);                  // 10300 .. 10560
    flat(1100, 0.03);                       // base camp:  10560 .. 11660
    const endX = x;

    obstacles.push({ k: 'log', x: 1120 });
    obstacles.push({ k: 'rock', x: 2180, r: 15 });
    obstacles.push({ k: 'rock', x: 2840, r: 12 });
    obstacles.push({ k: 'log', x: 4270 });
    obstacles.push({ k: 'rock', x: 5060, r: 14 });
    obstacles.push({ k: 'rock', x: 5680, r: 13 });
    obstacles.push({ k: 'log', x: 6300 });
    obstacles.push({ k: 'rock', x: 7960, r: 14 });
    obstacles.push({ k: 'log', x: 8620 });
    obstacles.push({ k: 'log', x: 9640 });
    obstacles.push({ k: 'rock', x: 10220, r: 13 });
    const cps = [1330, 2970, 3940, 5920, 6860, 7580, 8800, 9980];
    for (const cx of cps) checkpoints.push({ x: cx, on: false });

    ys.push(y);
    return { ys, obstacles, checkpoints, endX };
  }
  const course = buildCourse();
  const ys = course.ys;

  function terrainY(x) {
    const f = (x - T0) / DX;
    if (f <= 0) return ys[0];
    if (f >= ys.length - 1) return ys[ys.length - 1];
    const i = Math.floor(f), fr = f - i;
    return ys[i] + (ys[i + 1] - ys[i]) * fr;
  }
  // Slope of the ground under the bike. It reads the sample interval behind
  // x, never across a cliff-face sample, so a kicker lip keeps the ramp angle.
  function slopeAt(x) {
    const f = clamp((x - T0) / DX, 0, ys.length - 1.001);
    let i = Math.floor(f);
    if (i < 1) return (ys[1] - ys[0]) / DX;
    let d = (ys[i] - ys[i - 1]) / DX;
    if (Math.abs(d) > 3) {
      const frac = f - i;
      i = frac < .5 ? Math.max(1, i - 1) : Math.min(ys.length - 1, i + 1);
      d = (ys[i] - ys[i - 1]) / DX;
    }
    return d;
  }

  /* ---------- state ---------- */
  const P = { x: START_X, y: 0, vx: 0, vy: 0, v: 0, angle: 0, onGround: true, alive: true, tilt: null, coyote: 0, jumpBuf: 0, wheel: 0, crashT: 0, spin: 0, fxT: 0 };
  const keys = new Set();
  const S = { time: 0, crashes: 0, best: 0, muted: false, newBest: false };
  let mode = 'menu';        // menu | play | won
  let modeT = 0;
  let cpIdx = 0;
  let clock = 0, camX = 0, camY = 0, shake = 0;
  let parts = [];
  let lastTimeText = '';
  try {
    S.muted = localStorage.getItem(MUTE_KEY) === '1';
    S.best = parseFloat(localStorage.getItem(BEST_KEY)) || 0;
  } catch (e) {}

  /* ---------- sound ---------- */
  const AU = {
    ctx: null, master: null, noiseBuf: null,
    init() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
      try {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return;
        this.ctx = new C();
        this.master = this.ctx.createGain();
        this.master.gain.value = S.muted ? 0 : .45;
        this.master.connect(this.ctx.destination);
        const len = Math.floor(this.ctx.sampleRate * .4), buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        this.noiseBuf = buf;
      } catch (e) { this.ctx = null; }
    },
    setMuted(m) { if (this.master) this.master.gain.value = m ? 0 : .45; },
    tone(type, f1, f2, dur, vol, delay) {
      if (!this.ctx || S.muted) return;
      const c = this.ctx, t = c.currentTime + (delay || 0), o = c.createOscillator(), g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t);
      if (f2 && f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + .012);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + .03);
    },
    noise(dur, vol, freq, delay) {
      if (!this.ctx || S.muted || !this.noiseBuf) return;
      const c = this.ctx, t = c.currentTime + (delay || 0), src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = this.noiseBuf;
      f.type = 'lowpass'; f.frequency.value = freq;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(this.master);
      src.start(t, Math.random() * .2); src.stop(t + dur + .03);
    },
    sfx(name, sub) {
      if (name === 'jump') { this.noise(.11, .1, 1500); this.tone('triangle', 300, 520, .13, .09); }
      else if (name === 'land') { const v = sub == null ? .5 : sub; this.noise(.09, .1 + .18 * v, 360); this.tone('sine', 90, 55, .12, .08 + .12 * v); }
      else if (name === 'crash') { this.noise(.42, .3, 900); this.tone('sawtooth', 260, 60, .45, .15); this.tone('square', 180, 50, .3, .07, .08); }
      else if (name === 'checkpoint') { this.tone('triangle', 660, 660, .1, .15); this.tone('triangle', 990, 990, .18, .15, .09); }
      else if (name === 'win') { [523, 659, 784, 1047].forEach((f, i) => this.tone('triangle', f, f, .3, .17, i * .11)); }
      else if (name === 'ui') this.tone('triangle', 620, 620, .05, .08);
    }
  };

  /* ---------- DOM helpers ---------- */
  let bannerTimer = 0;
  function showBanner(text, ms) {
    const el = $('#banner');
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.remove('on'), ms || 1200);
  }
  function fmt(sec) {
    const m = Math.floor(sec / 60), r = sec - m * 60;
    return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1);
  }
  function updateHudTime() {
    const t = fmt(S.time);
    if (t !== lastTimeText) { lastTimeText = t; $('#timePill').textContent = t; }
  }
  function updateHud() {
    $('#cpPill').textContent = 'CP ' + cpIdx + '/' + course.checkpoints.length;
    $('#wipePill').textContent = 'Wipes ' + S.crashes;
    $('#muteBtn').textContent = S.muted ? '🔇' : '🔊';
    $('#muteBtn').setAttribute('aria-pressed', String(S.muted));
    $('#muteBtn').setAttribute('aria-label', S.muted ? 'Unmute sound' : 'Mute sound');
    $('#retryBtn').disabled = mode === 'menu';
  }
  function showOverlay() {
    const kicker = $('#overKicker'), title = $('#overTitle'), text = $('#overText'), keysEl = $('#overKeys'), btn = $('#overBtn');
    kicker.textContent = S.newBest ? 'New best time' : 'Base camp reached';
    title.textContent = 'Base camp!';
    text.textContent = 'You rode down Pine Ridge in ' + fmt(S.time) + ' with ' + S.crashes + ' wipeout' + (S.crashes === 1 ? '' : 's') + '. Best time: ' + fmt(S.best) + '.';
    keysEl.textContent = 'Tip: jump early and land on the downhill. In the air, tap ← → to tilt the bike.';
    btn.textContent = 'Ride again';
    $('#over').hidden = false;
    btn.focus({ preventScroll: true });
  }

  /* ---------- particles ---------- */
  function dust(x, y, n, color) {
    if (reduced) n = Math.ceil(n / 2);
    for (let i = 0; i < n; i++) {
      parts.push({
        x, y, vx: rnd(-90, 40), vy: rnd(-90, -10), life: rnd(.3, .62), max: .62,
        size: rnd(2, 5), color: color || '#e4d6b8'
      });
      if (parts.length > 90) parts.shift();
    }
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* ---------- run control ---------- */
  function placeAt(x, v) {
    P.x = x;
    P.y = terrainY(x) - R;
    P.angle = Math.atan(slopeAt(x));
    P.v = v;
    P.vx = Math.cos(P.angle) * v;
    P.vy = Math.sin(P.angle) * v;
    P.onGround = true; P.alive = true; P.tilt = null; P.jumpBuf = 0; P.coyote = 0; P.crashT = 0; P.fxT = 0;
  }
  function snapCamera() {
    camX = clamp(P.x - 290, -230, course.endX - W);
    camY = P.y - 330;
  }
  function resetRun() {
    for (const c of course.checkpoints) c.on = false;
    cpIdx = 0;
    S.time = 0; S.crashes = 0; S.newBest = false;
    mode = 'play'; modeT = 0;
    P.wheel = 0;
    parts = [];
    shake = 0;
    placeAt(START_X, 130);
    snapCamera();
    $('#over').hidden = true;
    lastTimeText = '';
    updateHudTime();
    updateHud();
  }

  /* ---------- physics ---------- */
  function crash() {
    if (!P.alive || mode !== 'play') return;
    P.alive = false;
    P.crashT = 1.05;
    P.onGround = false; P.tilt = null;
    P.spin = 7.5;
    P.vy = Math.min(P.vy, -230);
    P.vx *= .55;
    S.crashes++;
    dust(P.x, P.y + 12, 14, '#d9c9a8');
    if (!reduced) shake = 9;
    AU.sfx('crash');
    showBanner('Wipeout!', 1000);
    updateHud();
  }
  function respawn() {
    const sx = cpIdx > 0 ? course.checkpoints[cpIdx - 1].x : START_X;
    placeAt(sx, 160);
    snapCamera();
    dust(P.x, P.y + R, 8, '#e9f2e0');
  }
  function stepCrash(dt) {
    P.vy += GRAV * dt;
    P.x += P.vx * dt;
    P.y += P.vy * dt;
    P.angle += P.spin * dt;
    P.vx *= Math.pow(.25, dt);
    P.spin *= Math.pow(.08, dt);
    const gy = terrainY(P.x) - R + 5;
    if (P.y > gy) {
      P.y = gy;
      if (P.vy > 0) P.vy = 0;
      P.vx *= Math.pow(.01, dt);
    }
  }
  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1);
    return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
  }
  function checkObstacles() {
    const ca = Math.cos(P.angle), sa = Math.sin(P.angle);
    const fx = P.x + WB * ca, fy = P.y + WB * sa;
    const rx = P.x - WB * ca, ry = P.y - WB * sa;
    for (const o of course.obstacles) {
      if (Math.abs(o.x - P.x) > 95) continue;
      if (o.k === 'rock') {
        const cx = o.x, cy = terrainY(o.x) - o.r * .62, cr = o.r * .88 + 8;
        if (Math.hypot(fx - cx, fy - cy) < cr || Math.hypot(rx - cx, ry - cy) < cr) { crash(); return; }
      } else {
        const half = 27, lr = 8;
        const ax = o.x - half, ay = terrainY(ax) - 7;
        const bx = o.x + half, by = terrainY(bx) - 7;
        if (segDist(fx, fy, ax, ay, bx, by) < lr + 6 || segDist(rx, ry, ax, ay, bx, by) < lr + 6) { crash(); return; }
      }
    }
  }
  function stepBike(h) {
    if (P.onGround) {
      P.coyote = COYOTE;
      const th = Math.atan(slopeAt(P.x));
      const cos = Math.cos(th), sin = Math.sin(th);
      let s = P.v;
      let a = -DRAG * s * Math.abs(s) - FRIC;
      if (keys.has('right')) a += PEDAL;
      if (keys.has('left')) a -= BRAKE;
      if (mode === 'won') a -= 620;
      s = Math.max(MINV, s + a * h);
      P.v = s;
      P.vx = cos * s; P.vy = sin * s;
      P.angle = th;
      if (P.jumpBuf > 0 && mode === 'play') {
        P.jumpBuf = 0; P.coyote = 0;
        P.vy -= JUMP; P.onGround = false; P.tilt = null;
        AU.sfx('jump');
        dust(P.x - 12 * cos, P.y + R, 4, '#dcd0b4');
      }
    } else {
      P.coyote = Math.max(0, P.coyote - h);
      if (P.jumpBuf > 0 && P.coyote > 0 && mode === 'play') {
        P.jumpBuf = 0; P.coyote = 0;
        P.vy -= JUMP; P.tilt = null;
        AU.sfx('jump');
      }
      if (P.tilt === 'left') P.angle -= ROT * h;
      else if (P.tilt === 'right') P.angle += ROT * h;
    }
    if (P.jumpBuf > 0) P.jumpBuf = Math.max(0, P.jumpBuf - h);

    P.vy += GRAV * h;
    P.x += P.vx * h;
    P.y += P.vy * h;
    P.wheel += (P.onGround ? P.v : P.vx) * h / R;

    const gy = terrainY(P.x) - R;
    if (P.y >= gy) {
      const th2 = Math.atan(slopeAt(P.x));
      if (!P.onGround) {
        const diff = Math.abs(normAngle(P.angle - th2));
        if (diff > MAXLAND) { crash(); return; }
        const impact = Math.max(0, P.vy * Math.cos(th2) - P.vx * Math.sin(th2));
        const hard = clamp(impact / 620, 0, 1);
        dust(P.x, P.y + R, 3 + Math.round(hard * 7), '#d9c9a8');
        AU.sfx('land', hard);
        if (hard > .5 && !reduced) shake = Math.max(shake, 3 + hard * 4);
      }
      const s2 = Math.max(MINV, P.vx * Math.cos(th2) + P.vy * Math.sin(th2));
      P.v = s2;
      P.onGround = true;
      P.angle = th2;
      P.tilt = null;
      P.y = gy;
      P.vx = Math.cos(th2) * s2;
      P.vy = Math.sin(th2) * s2;
    } else if (P.onGround) {
      P.onGround = false; P.tilt = null;
    }

    if (P.onGround && P.v > 280 && mode !== 'menu') {
      P.fxT += h;
      const gap = reduced ? .16 : .05;
      if (P.fxT >= gap) {
        P.fxT = 0;
        parts.push({ x: P.x - WB * Math.cos(P.angle) - 6, y: P.y + R + 2, vx: -P.vx * .12 - 20, vy: -12 - Math.random() * 22, life: .45, max: .45, size: 2 + Math.random() * 2.5, color: '#e4d6b8' });
        if (parts.length > 90) parts.shift();
      }
    }
    checkObstacles();
    if (!P.alive || mode !== 'play') return;
    while (cpIdx < course.checkpoints.length && P.x > course.checkpoints[cpIdx].x) {
      course.checkpoints[cpIdx].on = true;
      cpIdx++;
      AU.sfx('checkpoint');
      showBanner('Checkpoint ' + cpIdx + '/' + course.checkpoints.length, 950);
      updateHud();
    }
    if (P.x >= FINISH_X) win();
  }
  function win() {
    if (mode !== 'play') return;
    mode = 'won'; modeT = .9;
    S.newBest = !S.best || S.time < S.best;
    if (S.newBest) {
      S.best = S.time;
      try { localStorage.setItem(BEST_KEY, String(S.time)); } catch (e) {}
    }
    AU.sfx('win');
    showBanner('Base camp!', 1100);
  }

  /* ---------- input ---------- */
  const KEYMAP = {
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
    Space: 'jump', ArrowUp: 'jump', KeyW: 'jump'
  };
  function press(k, down) {
    if (down) {
      const fresh = !keys.has(k);
      keys.add(k);
      if (!fresh) return;
      if (k === 'jump') P.jumpBuf = JBUF;
      if ((k === 'left' || k === 'right') && !P.onGround && P.alive && mode === 'play') P.tilt = k;
    } else {
      keys.delete(k);
      if (P.tilt === k) P.tilt = null;
    }
  }
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = KEYMAP[e.code];
    if (k) {
      e.preventDefault();
      press(k, true);
    } else if (e.code === 'KeyR') {
      if (!e.repeat && mode !== 'menu') { AU.init(); resetRun(); }
    } else if (e.code === 'KeyM') {
      if (!e.repeat) toggleMute();
    }
  });
  addEventListener('keyup', (e) => {
    const k = KEYMAP[e.code];
    if (k) { e.preventDefault(); press(k, false); }
  });
  addEventListener('blur', () => {
    keys.clear();
    P.tilt = null;
    document.querySelectorAll('.tbtn.down').forEach((b) => b.classList.remove('down'));
  });

  document.querySelectorAll('.tbtn').forEach((btn) => {
    const k = btn.dataset.key;
    const on = (e) => { e.preventDefault(); AU.init(); press(k, true); btn.classList.add('down'); };
    const off = () => { press(k, false); btn.classList.remove('down'); };
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointercancel', off);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  function toggleMute() {
    S.muted = !S.muted;
    try { localStorage.setItem(MUTE_KEY, S.muted ? '1' : '0'); } catch (e) {}
    AU.init();
    AU.setMuted(S.muted);
    updateHud();
  }
  $('#muteBtn').addEventListener('click', toggleMute);
  $('#retryBtn').addEventListener('click', () => {
    if (mode !== 'menu') { AU.init(); resetRun(); }
  });
  $('#overBtn').addEventListener('click', () => {
    AU.init();
    AU.sfx('ui');
    resetRun();
    $('#overBtn').blur();
  });

  /* ---------- update ---------- */
  function updateCamera(dt) {
    const lookX = P.x - 290 - clamp(P.vx * .1, -20, 70);
    const tx = clamp(lookX, -230, course.endX - W);
    const ty = P.y - 330;
    camX += (tx - camX) * (1 - Math.exp(-dt * 5.2));
    camY += (ty - camY) * (1 - Math.exp(-dt * 3.6));
  }
  function update(dt) {
    clock += dt;
    for (let i = parts.length - 1; i >= 0; i--) {
      const pt = parts[i];
      pt.life -= dt;
      if (pt.life <= 0) { parts.splice(i, 1); continue; }
      pt.x += pt.vx * dt; pt.y += pt.vy * dt;
      pt.vx *= Math.pow(.12, dt); pt.vy *= Math.pow(.3, dt);
    }
    if (mode !== 'menu') {
      if (mode === 'play') S.time += dt;
      if (P.alive) {
        const n = Math.max(1, Math.ceil(dt / (1 / 120)));
        const h = dt / n;
        for (let i = 0; i < n && P.alive; i++) stepBike(h);
      } else {
        P.crashT -= dt;
        stepCrash(dt);
        if (P.crashT <= 0) respawn();
      }
      updateCamera(dt);
      if (mode === 'play') updateHudTime();
    }
    if (mode === 'won') {
      modeT -= dt;
      if (modeT <= 0 && $('#over').hidden) showOverlay();
    }
    if (shake > 0) shake = Math.max(0, shake - dt * 34);
  }

  /* ---------- drawing ---------- */
  function cloud(x, y, s) {
    ctx.beginPath();
    ctx.ellipse(x, y, s, s * .34, 0, 0, 7);
    ctx.ellipse(x - s * .5, y + s * .12, s * .55, s * .26, 0, 0, 7);
    ctx.ellipse(x + s * .55, y + s * .1, s * .5, s * .24, 0, 0, 7);
    ctx.fill();
  }
  function drawSky() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#3f7fc4'); g.addColorStop(.55, '#9ccbea'); g.addColorStop(1, '#f3ead6');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const sx = 790 - camX * .012, sy = 96 - camY * .012;
    const rg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 110);
    rg.addColorStop(0, 'rgba(255,246,214,.95)'); rg.addColorStop(.22, 'rgba(255,236,180,.55)'); rg.addColorStop(1, 'rgba(255,236,180,0)');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(sx, sy, 110, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    for (let i = 0; i < 4; i++) {
      const span = W + 260;
      const cx = ((i * 271 + 60 - camX * .03 - clock * 4) % span + span) % span - 130;
      cloud(cx, 72 + i * 39 + (i % 2) * 14, 44 + (i % 3) * 12);
    }
  }
  function peaks(base, par, step, hMin, hMax, seed, color, snow, snowFrac) {
    const shift = camX * par;
    const baseY = base - camY * par * .45;
    const k0 = Math.floor(shift / step) - 1, k1 = Math.ceil((shift + W) / step) + 1;
    for (let k = k0; k <= k1; k++) {
      const px = k * step + hash(k * 3.7 + seed) * step * .6 - shift;
      const h = hMin + hash(k * 5.3 + seed + 9) * (hMax - hMin);
      const half = step * (.55 + hash(k * 7.1 + seed + 4) * .3);
      const ay = baseY - h;
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.moveTo(px - half, baseY + 8); ctx.lineTo(px, ay); ctx.lineTo(px + half, baseY + 8); ctx.closePath(); ctx.fill();
      if (snow) {
        const sy = ay + h * snowFrac, sw = half * snowFrac;
        ctx.fillStyle = snow;
        ctx.beginPath();
        ctx.moveTo(px, ay);
        ctx.lineTo(px + sw, sy);
        ctx.lineTo(px + sw * .35, sy - h * .05);
        ctx.lineTo(px + sw * .05, sy + h * .015);
        ctx.lineTo(px - sw * .35, sy - h * .035);
        ctx.lineTo(px - sw, sy);
        ctx.closePath(); ctx.fill();
      }
    }
  }
  function nearRidge() {
    const par = .22, shift = camX * par;
    const baseY = 432 - camY * par * .5;
    const ry = (sx) => baseY - 24 - Math.sin((sx + shift) * .006) * 18 - Math.sin((sx + shift) * .017 + 2) * 9;
    // pines behind the ridge line
    const step = 56;
    const k0 = Math.floor(shift / step) - 1, k1 = Math.ceil((shift + W) / step) + 1;
    for (let k = k0; k <= k1; k++) {
      const sx = k * step + hash(k * 2.3 + 5) * 24 - shift;
      const hgt = 34 + hash(k * 4.1 + 2) * 32;
      const by = ry(sx) + 6;
      ctx.fillStyle = k % 2 ? '#25473f' : '#2b5049';
      for (let j = 0; j < 3; j++) {
        const w = hgt * (.34 - j * .07), y0 = by - hgt * (.34 + j * .3);
        ctx.beginPath();
        ctx.moveTo(sx, y0 - hgt * .34);
        ctx.lineTo(sx + w, y0);
        ctx.lineTo(sx - w, y0);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillRect(sx - 1.6, by - 4, 3.2, 8);
    }
    ctx.fillStyle = '#2f5a52';
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let sx = 0; sx <= W; sx += 12) ctx.lineTo(sx, ry(sx));
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }
  function drawMountains() {
    peaks(348, .05, 190, 100, 190, 3, '#9ab9d9', '#f1f8ff', .36);
    peaks(374, .12, 250, 80, 150, 11, '#6288b3', '#dcebf8', .3);
    nearRidge();
  }
  function drawTerrain() {
    const i0 = clamp(Math.floor((camX - 30 - T0) / DX), 0, ys.length - 1);
    const i1 = clamp(Math.ceil((camX + W + 30 - T0) / DX), 0, ys.length - 1);
    const lx = T0 + i0 * DX - camX, ly = ys[i0] - camY;
    const rx = T0 + i1 * DX - camX, ry2 = ys[i1] - camY;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(T0 + i * DX - camX, ys[i] - camY);
    ctx.lineTo(rx, H + 20); ctx.lineTo(lx, H + 20); ctx.closePath();
    const g = ctx.createLinearGradient(0, 240, 0, H + 60);
    g.addColorStop(0, '#74553a'); g.addColorStop(.55, '#5a4230'); g.addColorStop(1, '#3a2b20');
    ctx.fillStyle = g; ctx.fill();

    // strata lines in the dirt
    ctx.strokeStyle = 'rgba(40, 26, 16, .16)';
    ctx.lineWidth = 2;
    for (let d = 1; d <= 2; d++) {
      ctx.beginPath();
      for (let i = i0; i <= i1; i += 2) {
        const sx = T0 + i * DX - camX, sy = ys[i] - camY + 34 * d + Math.sin(i * .21 + d) * 5;
        if (i === i0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    // grass band under the trail line
    ctx.save();
    ctx.translate(0, 7);
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(T0 + i * DX - camX, ys[i] - camY);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = '#36733a'; ctx.lineWidth = 18; ctx.stroke();
    ctx.strokeStyle = '#59a54b'; ctx.lineWidth = 10; ctx.stroke();
    ctx.restore();

    // bright top edge
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(T0 + i * DX - camX, ys[i] - camY);
    ctx.strokeStyle = 'rgba(205, 240, 160, .6)';
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // tufts and flowers
    for (let i = Math.ceil(i0 / 7) * 7; i <= i1; i += 7) {
      const sx = T0 + i * DX - camX, sy = ys[i] - camY;
      if (sx < -12 || sx > W + 12) continue;
      const hs = hash(i * 1.7);
      if (hs > .58) {
        ctx.strokeStyle = 'rgba(140, 208, 110, .85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx - 4, sy); ctx.lineTo(sx - 6, sy - 7);
        ctx.moveTo(sx, sy); ctx.lineTo(sx, sy - 9);
        ctx.moveTo(sx + 4, sy); ctx.lineTo(sx + 6, sy - 6);
        ctx.stroke();
      } else if (hs < .12) {
        ctx.fillStyle = hash(i * 2.9) > .5 ? '#fff6d8' : '#ffd166';
        ctx.beginPath(); ctx.arc(sx, sy - 5, 2.4, 0, 7); ctx.fill();
      }
    }
  }

  function drawDecor() {
    // start signpost
    {
      const sx = 128 - camX;
      if (sx > -150 && sx < W + 40) {
        const gy = terrainY(128) - camY;
        ctx.fillStyle = '#6d4b2d';
        ctx.fillRect(sx - 3, gy - 74, 6, 76);
        ctx.fillStyle = '#8b623b';
        rr(sx - 42, gy - 96, 86, 28, 5); ctx.fill();
        ctx.fillStyle = '#f6ecd2';
        ctx.font = '800 11px "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PINE RIDGE', sx + 1, gy - 78);
        ctx.textAlign = 'left';
      }
    }
    // checkpoint flags
    for (const c of course.checkpoints) {
      const sx = c.x - camX;
      if (sx < -50 || sx > W + 50) continue;
      const gy = terrainY(c.x) - camY;
      ctx.strokeStyle = '#f1ead6';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(sx, gy + 2); ctx.lineTo(sx, gy - 66); ctx.stroke();
      ctx.fillStyle = c.on ? '#63c98a' : '#ff9f3c';
      ctx.beginPath();
      ctx.moveTo(sx, gy - 66); ctx.lineTo(sx + 30, gy - 55); ctx.lineTo(sx, gy - 42);
      ctx.closePath(); ctx.fill();
    }
    // finish arch + tent
    {
      const fx = FINISH_X - camX;
      const gyL = terrainY(FINISH_X - 88) - camY, gyR = terrainY(FINISH_X + 88) - camY, gyM = terrainY(FINISH_X) - camY;
      if (fx > -260 && fx < W + 320) {
        const topY = Math.min(gyL, gyR) - 150;
        ctx.fillStyle = '#6d4b2d';
        ctx.fillRect(fx - 93, topY, 10, gyL - topY + 4);
        ctx.fillRect(fx + 83, topY, 10, gyR - topY + 4);
        ctx.fillStyle = '#7f5935';
        ctx.fillRect(fx - 90, topY, 4, gyL - topY + 4);
        ctx.fillRect(fx + 86, topY, 4, gyR - topY + 4);
        ctx.fillStyle = '#153a32';
        rr(fx - 93, topY, 186, 38, 8); ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, .2)'; ctx.lineWidth = 2;
        rr(fx - 93, topY, 186, 38, 8); ctx.stroke();
        ctx.fillStyle = '#ffe9a8';
        ctx.font = '900 19px "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BASE CAMP', fx, topY + 26);
        ctx.textAlign = 'left';
        // checkered line on the trail
        ctx.save();
        ctx.lineCap = 'butt';
        ctx.strokeStyle = '#f6f3e8'; ctx.lineWidth = 12;
        ctx.beginPath(); ctx.moveTo(fx - 7, gyM - 8); ctx.lineTo(fx + 7, terrainY(FINISH_X + 7) - camY - 8); ctx.stroke();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = '#1b2422';
        ctx.beginPath(); ctx.moveTo(fx - 7, gyM - 8); ctx.lineTo(fx + 7, terrainY(FINISH_X + 7) - camY - 8); ctx.stroke();
        ctx.restore();
        // tent
        const tx = fx + 250, ty = terrainY(FINISH_X + 250) - camY;
        ctx.fillStyle = '#e08a3c';
        ctx.beginPath(); ctx.moveTo(tx - 52, ty + 2); ctx.lineTo(tx, ty - 62); ctx.lineTo(tx + 52, ty + 2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#b5682a';
        ctx.beginPath(); ctx.moveTo(tx, ty - 62); ctx.lineTo(tx + 52, ty + 2); ctx.lineTo(tx + 18, ty + 2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#3c2a1c';
        ctx.beginPath(); ctx.moveTo(tx - 16, ty + 2); ctx.lineTo(tx, ty - 26); ctx.lineTo(tx + 16, ty + 2); ctx.closePath(); ctx.fill();
      }
    }
  }
  function drawObstacles() {
    for (const o of course.obstacles) {
      const sx = o.x - camX;
      if (sx < -80 || sx > W + 80) continue;
      if (o.k === 'rock') {
        const gy = terrainY(o.x) - camY, cy = gy - o.r * .62;
        ctx.fillStyle = 'rgba(20, 36, 34, .2)';
        ctx.beginPath(); ctx.ellipse(sx, gy + 3, o.r * 1.15, 4, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#66737d';
        ctx.beginPath(); ctx.arc(sx, cy, o.r, 0, 7); ctx.fill();
        ctx.fillStyle = '#4e5b64';
        ctx.beginPath(); ctx.arc(sx, cy, o.r, .15 * Math.PI, .85 * Math.PI); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#85929c';
        ctx.beginPath(); ctx.arc(sx - o.r * .26, cy - o.r * .3, o.r * .58, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(38, 50, 58, .6)';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(sx + o.r * .1, cy - o.r * .1); ctx.lineTo(sx + o.r * .32, cy + o.r * .22); ctx.lineTo(sx + o.r * .2, cy + o.r * .5); ctx.stroke();
        ctx.fillStyle = 'rgba(110, 170, 90, .75)';
        ctx.beginPath(); ctx.ellipse(sx - o.r * .45, cy - o.r * .5, o.r * .3, o.r * .14, -.5, 0, 7); ctx.fill();
      } else {
        const half = 27, ax = o.x - half, bx = o.x + half;
        const ay = terrainY(ax) - camY - 7, by = terrainY(bx) - camY - 7;
        ctx.strokeStyle = 'rgba(20, 36, 34, .2)';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ax, ay + 13); ctx.lineTo(bx, by + 13); ctx.stroke();
        ctx.strokeStyle = '#7a4f2b';
        ctx.lineWidth = 17;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        ctx.strokeStyle = '#a5713f';
        ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(ax, ay - 1); ctx.lineTo(bx, by - 1); ctx.stroke();
        ctx.fillStyle = '#d1a066';
        ctx.beginPath(); ctx.arc(ax, ay, 8.5, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(bx, by, 8.5, 0, 7); ctx.fill();
        ctx.strokeStyle = '#7a4f2b';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(ax, ay, 4.6, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.arc(bx, by, 4.6, 0, 7); ctx.stroke();
        // little branch stub
        ctx.strokeStyle = '#7a4f2b';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo((ax + bx) / 2, (ay + by) / 2 - 6); ctx.lineTo((ax + bx) / 2 + 7, (ay + by) / 2 - 15); ctx.stroke();
      }
    }
  }
  function drawParticles() {
    for (const pt of parts) {
      const a = clamp(pt.life / pt.max, 0, 1);
      ctx.globalAlpha = a * .8;
      ctx.fillStyle = pt.color;
      ctx.beginPath(); ctx.arc(pt.x - camX, pt.y - camY, pt.size * (.6 + .4 * a), 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function drawRider() {
    const sx = P.x - camX, sy = P.y - camY;
    // shadow on the trail
    const gy = terrainY(P.x) - camY;
    const lift = clamp(1 - (gy - sy) / 220, .2, 1);
    ctx.fillStyle = 'rgba(18, 40, 30, ' + (.24 * lift).toFixed(2) + ')';
    ctx.beginPath(); ctx.ellipse(sx, gy + 3, 27 * (.6 + .4 * lift), 4.6, 0, 0, 7); ctx.fill();

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(P.angle);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // wheels
    for (const wx of [-WB, WB]) {
      ctx.save();
      ctx.translate(wx, 0);
      ctx.rotate(P.wheel);
      ctx.strokeStyle = '#1b2220'; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.arc(0, 0, R - 2.3, 0, 7); ctx.stroke();
      ctx.strokeStyle = '#93a1a8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, R - 5.2, 0, 7); ctx.stroke();
      ctx.strokeStyle = 'rgba(215, 228, 232, .8)'; ctx.lineWidth = 1.1;
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (R - 5), Math.sin(a) * (R - 5));
        ctx.lineTo(-Math.cos(a) * (R - 5), -Math.sin(a) * (R - 5));
        ctx.stroke();
      }
      ctx.restore();
    }
    // frame
    ctx.strokeStyle = '#f08a2c'; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-WB, 0); ctx.lineTo(-2, 1); ctx.lineTo(-13, -16); ctx.closePath();
    ctx.moveTo(-13, -16); ctx.lineTo(15, -15); ctx.lineTo(-2, 1);
    ctx.moveTo(15, -15); ctx.lineTo(WB, 0);
    ctx.stroke();
    // saddle and handlebar
    ctx.strokeStyle = '#20262b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-18, -19); ctx.lineTo(-9, -18); ctx.stroke();
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(14, -17); ctx.lineTo(23, -20); ctx.stroke();
    // crank
    const ca = P.wheel * .9;
    const p1x = -2 + Math.cos(ca) * 7, p1y = 1 + Math.sin(ca) * 7;
    const p2x = -2 - Math.cos(ca) * 7, p2y = 1 - Math.sin(ca) * 7;
    ctx.strokeStyle = '#3a4247'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(p1x, p1y); ctx.lineTo(p2x, p2y); ctx.stroke();
    // legs
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#31415c';
    ctx.beginPath(); ctx.moveTo(-11, -22); ctx.lineTo((-11 + p2x) / 2 + 6, (-22 + p2y) / 2 - 5); ctx.lineTo(p2x, p2y - 2); ctx.stroke();
    ctx.strokeStyle = '#3b4d6d';
    ctx.beginPath(); ctx.moveTo(-11, -22); ctx.lineTo((-11 + p1x) / 2 + 6, (-22 + p1y) / 2 - 5); ctx.lineTo(p1x, p1y - 2); ctx.stroke();
    // torso
    ctx.strokeStyle = '#e2574c'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(-11, -25); ctx.lineTo(8, -40); ctx.stroke();
    // arm
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(8, -40); ctx.lineTo(20, -25); ctx.lineTo(23, -21); ctx.stroke();
    // head and helmet
    ctx.fillStyle = '#f2c79a';
    ctx.beginPath(); ctx.arc(14, -50, 8, 0, 7); ctx.fill();
    ctx.fillStyle = '#e2574c';
    ctx.beginPath(); ctx.arc(14, -51, 9.2, Math.PI * .98, Math.PI * 2.08); ctx.fill();
    ctx.fillStyle = '#1d2b36';
    ctx.beginPath(); ctx.moveTo(19, -52); ctx.lineTo(26, -50); ctx.lineTo(20, -47); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawWind() {
    if (reduced || !P.alive || mode === 'menu') return;
    const sp = P.onGround ? P.v : Math.hypot(P.vx, P.vy);
    if (sp < 470) return;
    ctx.strokeStyle = 'rgba(255, 255, 255, .22)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const span = W + 220;
      const x = W + 40 - ((clock * (620 + i * 110) + i * 290) % span);
      const y = 70 + ((i * 127 + 31) % 470);
      const len = 40 + i * 12;
      ctx.globalAlpha = .5 + .5 * hash(i + Math.floor(clock * 3));
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (shake > .3 && !reduced) ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
    drawSky();
    drawMountains();
    drawTerrain();
    drawDecor();
    drawObstacles();
    drawParticles();
    drawRider();
    drawWind();
    ctx.restore();
  }

  /* ---------- main loop ---------- */
  P.y = terrainY(START_X) - R;
  P.angle = Math.atan(slopeAt(START_X));
  snapCamera();
  updateHud();
  let last = 0;
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(.033, last ? (ts - last) / 1000 : 0);
    last = ts;
    update(dt);
    render();
  }

  window.__bike = {
    state: S, player: P, keys, press, terrainY, slopeAt,
    obstacles: course.obstacles, checkpoints: course.checkpoints,
    startX: START_X, finishX: FINISH_X, endX: course.endX,
    get mode() { return mode; },
    get cpIdx() { return cpIdx; },
    get camX() { return camX; },
    get camY() { return camY; },
    resetRun,
    jump() { P.jumpBuf = JBUF; }
  };
  requestAnimationFrame(frame);
})();
</script>
