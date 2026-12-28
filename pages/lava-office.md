---
layout: game
short_title: " "
title: "Floor Is Lava Office"
permalink: /lava-office/
---

<style>
  :root { --ink: #fff4e6; --line: rgba(255, 255, 255, .18); --accent: #ffb347; --accent-ink: #2b1605; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { margin: 0; height: 100%; }
  body {
    min-height: 100vh; min-height: 100dvh;
    display: grid; place-items: center;
    overflow: hidden;
    color: var(--ink);
    background: radial-gradient(120% 90% at 50% 0%, #4a2a2c 0%, #231425 55%, #0f0b16 100%);
    font-family: "Segoe UI", "Trebuchet MS", system-ui, sans-serif;
    user-select: none; -webkit-user-select: none;
  }
  .stage {
    position: relative;
    width: min(1120px, 100vw, calc(100dvh * 1.6));
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #1f3049;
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
    background: rgba(14, 12, 24, .62);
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
  #timePill { font-variant-numeric: tabular-nums; min-width: 5.4em; justify-content: center; }
  .hud-bottom {
    position: absolute; left: 0; right: 0; bottom: clamp(7px, 1.1vw, 12px);
    display: flex; flex-direction: column; align-items: center;
    padding: 0 10px;
  }
  .hint {
    margin: 0; padding: clamp(4px, .6vw, 6px) clamp(9px, 1.2vw, 14px);
    color: #fff7e6; background: rgba(10, 10, 22, .55);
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
    color: #fff4e6;
    background: rgba(16, 14, 28, .62);
    border: 1px solid rgba(255, 255, 255, .26);
    border-radius: 14px;
    font: inherit; font-size: clamp(15px, 2.2vw, 20px); font-weight: 800; line-height: 1;
    touch-action: none; -webkit-tap-highlight-color: transparent;
    backdrop-filter: blur(8px);
  }
  .tbtn span { font-size: .48em; letter-spacing: .08em; text-transform: uppercase; }
  .tbtn.jump { background: rgba(255, 179, 71, .86); color: var(--accent-ink); border-color: rgba(255, 255, 255, .4); }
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
    color: #fff8ec; font-size: clamp(20px, 3.4vw, 38px); font-weight: 900; letter-spacing: -.01em; line-height: 1.1;
    text-align: center; text-shadow: 0 3px 0 rgba(40, 16, 4, .35), 0 8px 24px rgba(0, 0, 0, .4);
    pointer-events: none;
  }
  .banner.on { opacity: 1; transform: translate(-50%, 0) scale(1); }
  .over {
    position: absolute; inset: 0; display: grid; place-items: center;
    padding: 16px; background: rgba(10, 7, 16, .74); backdrop-filter: blur(5px);
    pointer-events: auto;
  }
  .over-card {
    width: min(470px, 100%);
    padding: clamp(18px, 3.2vw, 32px) clamp(16px, 2.6vw, 28px);
    text-align: center;
    background: linear-gradient(170deg, #33243a, #1a1426);
    border: 1px solid var(--line); border-radius: 16px;
    box-shadow: 0 26px 70px rgba(0, 0, 0, .55), inset 0 1px 0 rgba(255, 255, 255, .08);
  }
  .over-kicker { margin: 0; color: var(--accent); font-size: clamp(9px, 1vw, 11px); font-weight: 800; letter-spacing: .2em; text-transform: uppercase; }
  .over-card h1 { margin: 8px 0 0; font-size: clamp(24px, 3.6vw, 36px); font-weight: 900; letter-spacing: -.025em; line-height: 1.02; }
  .over-text { margin: 10px 0 0; color: #d9ccd6; font-size: clamp(11px, 1.2vw, 13.5px); line-height: 1.55; }
  .over-keys { margin: 10px 0 0; color: #a99cae; font-size: clamp(9.5px, 1.05vw, 11.5px); line-height: 1.5; }
  .cta {
    pointer-events: auto;
    margin-top: 18px;
    padding: clamp(9px, 1.1vw, 13px) clamp(20px, 2.6vw, 32px);
    color: var(--accent-ink);
    background: linear-gradient(180deg, #ffd88a, #ffb347 62%, #ef8f2a);
    border: 0; border-radius: 999px;
    box-shadow: 0 3px 0 #98561a, 0 10px 24px rgba(0, 0, 0, .36), inset 0 1px 0 rgba(255, 255, 255, .55);
    cursor: pointer;
    font: inherit; font-size: clamp(12px, 1.35vw, 15px); font-weight: 800; letter-spacing: .04em;
    transition: transform .12s, filter .12s;
  }
  .cta:hover, .cta:focus-visible { filter: brightness(1.06); transform: translateY(-1px); outline: 2px solid #fff; outline-offset: 3px; }
  .cta:active { transform: translateY(1px); box-shadow: 0 1px 0 #98561a; }
  @media (prefers-reduced-motion: reduce) {
    .banner, .cta { transition: none; }
  }
</style>

<main class="stage">
  <canvas id="game" width="960" height="600" aria-label="Floor Is Lava Office. A small office worker hops across desks and rolling chairs. Hot lava rises from the bottom. Reach the coffee machine on each floor."></canvas>
  <div class="hud">
    <div class="hud-top">
      <a class="pill link" href="{{ '/games/' | relative_url }}">← All games</a>
      <span class="pill" id="levelPill">Floor 1/3</span>
      <span class="gap"></span>
      <span class="pill" id="timePill">0:00.0</span>
      <button class="pill icon" id="retryBtn" type="button" aria-label="Retry floor" title="Retry floor (R)">↻</button>
      <button class="pill icon" id="muteBtn" type="button" aria-label="Mute sound" aria-pressed="false">🔊</button>
    </div>
    <div class="hud-bottom">
      <p class="hint">← → or A / D move · Space, W or ↑ jump · Reach the coffee!</p>
      <div class="touch" aria-label="Touch controls">
        <div class="touch-group">
          <button type="button" class="tbtn" data-key="left" aria-label="Move left">◀</button>
          <button type="button" class="tbtn" data-key="right" aria-label="Move right">▶</button>
        </div>
        <button type="button" class="tbtn jump" data-key="jump" aria-label="Jump">⤒<span>Jump</span></button>
      </div>
    </div>
    <div class="banner" id="banner" role="status" aria-live="polite"></div>
    <div class="over" id="over">
      <div class="over-card">
        <p class="over-kicker" id="overKicker">Floor Is Lava · Office</p>
        <h1 id="overTitle">Floor Is Lava Office</h1>
        <p class="over-text" id="overText">The office floor has melted. Hop across desks and rolling chairs. Reach the coffee machine on each floor before the lava rises.</p>
        <p class="over-keys" id="overKeys">← → or A / D to move · Space, W or ↑ to jump · R retries a floor</p>
        <button class="cta" id="overBtn" type="button">Start the climb ☕</button>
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
  const W = 960, H = 600, PW = 26, PH = 40;
  const GRAV = 1500, RUN = 250, JUMP = 560, CUT = 210, MAXFALL = 760, COYOTE = .09, BUF = .11;
  const MUTE_KEY = 'lava-office.mute.v1', BEST_KEY = 'lava-office.best.v1';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);

  const LEVELS = [
    {
      name: 'Reception', rise: 14, startLava: 660,
      start: { x: 88, y: 480 },
      goal: { x: 848, y: 320 },
      plats: [
        { k: 'desk', x: 60, y: 520, w: 150, h: 18, decor: 'monitor' },
        { k: 'desk', x: 260, y: 470, w: 130, h: 18, decor: 'papers' },
        { k: 'cabinet', x: 450, y: 420, w: 80, h: 90 },
        { k: 'chair', x: 600, y: 370, w: 84, h: 16, axis: 'x', range: 60, period: 3.2, phase: 0 },
        { k: 'desk', x: 760, y: 320, w: 150, h: 18 }
      ]
    },
    {
      name: 'Cubicle Farm', rise: 20, startLava: 660,
      start: { x: 70, y: 505 },
      goal: { x: 118, y: 140 },
      plats: [
        { k: 'desk', x: 50, y: 545, w: 150, h: 18, decor: 'monitor' },
        { k: 'box', x: 245, y: 505, w: 56, h: 44 },
        { k: 'desk', x: 350, y: 455, w: 130, h: 18, decor: 'papers' },
        { k: 'chair', x: 530, y: 405, w: 84, h: 16, axis: 'x', range: 50, period: 2.8, phase: .2 },
        { k: 'cabinet', x: 680, y: 360, w: 80, h: 100 },
        { k: 'desk', x: 490, y: 300, w: 140, h: 18, decor: 'monitor' },
        { k: 'box', x: 360, y: 255, w: 56, h: 44 },
        { k: 'chair', x: 215, y: 215, w: 84, h: 16, axis: 'y', range: 35, period: 2.6, phase: 0 },
        { k: 'desk', x: 40, y: 140, w: 140, h: 18, decor: 'mug' }
      ]
    },
    {
      name: 'Top Floor', rise: 24, startLava: 680,
      start: { x: 88, y: 505 },
      goal: { x: 118, y: 170 },
      plats: [
        { k: 'desk', x: 60, y: 545, w: 140, h: 18, decor: 'monitor' },
        { k: 'chair', x: 300, y: 500, w: 84, h: 16, axis: 'x', range: 45, period: 2.4, phase: .5 },
        { k: 'box', x: 450, y: 455, w: 56, h: 44 },
        { k: 'desk', x: 550, y: 410, w: 120, h: 18, decor: 'papers' },
        { k: 'cabinet', x: 740, y: 365, w: 80, h: 90 },
        { k: 'desk', x: 520, y: 300, w: 120, h: 18, decor: 'monitor' },
        { k: 'box', x: 385, y: 255, w: 56, h: 44 },
        { k: 'chair', x: 240, y: 215, w: 84, h: 16, axis: 'y', range: 35, period: 2.6, phase: 0 },
        { k: 'desk', x: 60, y: 170, w: 140, h: 18, decor: 'mug' }
      ]
    }
  ];

  /* ---------- state ---------- */
  const player = { x: 0, y: 0, vx: 0, vy: 0, onGround: false, ground: null, face: 1, alive: true, coyote: 0, jumpBuf: 0, jumping: false };
  const keys = new Set();
  let jumpQueued = false;
  let cur = 0;
  let mode = 'menu';           // menu | play | dead | won | done
  let lavaY = 660;
  let curLv = null;            // runtime copy of the current level
  let modeT = 0;               // respawn / next-floor timer
  let clock = 0;
  let shake = 0;
  let lastTimeText = '';
  let parts = [];
  const S = { totalT: 0, attempts: 0, deaths: 0, best: 0, muted: false };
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
        this.master.gain.value = S.muted ? 0 : .5;
        this.master.connect(this.ctx.destination);
        const len = Math.floor(this.ctx.sampleRate * .4), buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        this.noiseBuf = buf;
      } catch (e) { this.ctx = null; }
    },
    setMuted(m) { if (this.master) this.master.gain.value = m ? 0 : .5; },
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
    sfx(name) {
      if (name === 'jump') this.tone('square', 300, 520, .1, .1);
      else if (name === 'land') this.noise(.05, .1, 420);
      else if (name === 'die') { this.noise(.45, .3, 900); this.tone('sawtooth', 320, 70, .4, .16); }
      else if (name === 'crumble') this.noise(.16, .18, 700);
      else if (name === 'win') { this.tone('triangle', 523, 523, .16, .18); this.tone('triangle', 659, 659, .16, .18, .11); this.tone('triangle', 784, 784, .3, .18, .22); }
      else if (name === 'done') { [523, 659, 784, 1047].forEach((f, i) => this.tone('triangle', f, f, .3, .18, i * .11)); }
      else if (name === 'ui') this.tone('triangle', 660, 660, .06, .1);
    }
  };

  /* ---------- DOM helpers ---------- */
  let bannerTimer = 0;
  function showBanner(text, ms) {
    const el = $('#banner');
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.remove('on'), ms || 1500);
  }
  function fmt(sec) {
    const m = Math.floor(sec / 60), r = sec - m * 60;
    return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1);
  }
  function updateHud() {
    $('#levelPill').textContent = 'Floor ' + (cur + 1) + '/' + LEVELS.length;
    $('#timePill').textContent = fmt(S.totalT);
    lastTimeText = $('#timePill').textContent;
    $('#muteBtn').textContent = S.muted ? '🔇' : '🔊';
    $('#muteBtn').setAttribute('aria-pressed', String(S.muted));
    $('#muteBtn').setAttribute('aria-label', S.muted ? 'Unmute sound' : 'Mute sound');
    $('#retryBtn').disabled = (mode === 'menu' || mode === 'done');
  }

  /* ---------- level setup ---------- */
  function buildLevel(i) {
    const src = LEVELS[i];
    return {
      name: src.name, rise: src.rise, startLava: src.startLava, start: src.start, goal: src.goal,
      goalBox: { x: src.goal.x - 16, y: src.goal.y - 62, w: 76, h: 66 },
      time: 0,
      plats: src.plats.map((p) => Object.assign({ ox: p.x, oy: p.y, range: 0, period: 1, phase: 0, active: true, stand: 0, dx: 0, dy: 0 }, p))
    };
  }

  function placePlayer() {
    const s = curLv.start;
    player.x = s.x; player.y = s.y; player.vx = 0; player.vy = 0;
    player.onGround = true; player.ground = null; player.face = 1;
    player.alive = true; player.coyote = 0; player.jumpBuf = 0; player.jumping = false;
  }

  function loadLevel(i) {
    cur = i;
    curLv = buildLevel(i);
    lavaY = curLv.startLava;
    placePlayer();
    parts = [];
    keys.clear();
    jumpQueued = false;
    shake = 0;
    mode = 'play';
    modeT = 0;
    const names = ['Floor 1 — Reception', 'Floor 2 — Cubicle Farm', 'Floor 3 — Top Floor'];
    showBanner(names[i] + ' · reach the coffee!', 2200);
    updateHud();
  }

  function resetAttempt() {
    if (mode === 'menu' || mode === 'done') return;
    const n = S.totalT;
    loadLevel(cur);
    S.totalT = n;
    updateHud();
  }

  function startRun() {
    S.totalT = 0; S.attempts = 0; S.deaths = 0;
    loadLevel(0);
  }

  function finishAll() {
    mode = 'done';
    keys.clear();
    const t = S.totalT;
    const isBest = !S.best || t < S.best;
    if (isBest) {
      S.best = t;
      try { localStorage.setItem(BEST_KEY, String(t)); } catch (e) {}
    }
    AU.sfx('done');
    $('#overKicker').textContent = 'Top floor cleared';
    $('#overTitle').textContent = 'Coffee break!';
    $('#overText').textContent = 'You reached the coffee on all ' + LEVELS.length + ' floors in ' + t.toFixed(1) +
      ' seconds' + (S.deaths ? ' (' + S.deaths + ' meltdown' + (S.deaths === 1 ? '' : 's') + ')' : ' with no meltdowns') +
      '. Best: ' + S.best.toFixed(1) + ' seconds.';
    $('#overKeys').textContent = 'Try again to beat your best time.';
    $('#overBtn').textContent = 'Play again';
    $('#over').hidden = false;
    $('#overBtn').focus({ preventScroll: true });
  }

  /* ---------- particles ---------- */
  function burst(x, y, n, color, spread, up) {
    if (reduced) n = Math.ceil(n / 2);
    for (let i = 0; i < n; i++) {
      const a = rnd(0, Math.PI * 2), sp = rnd(30, spread || 150);
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (up || 60), life: rnd(.35, .8), max: .8, size: rnd(2, 4.5), color, grav: 520, floor: true });
    }
    if (parts.length > 220) parts.splice(0, parts.length - 220);
  }

  /* ---------- game flow ---------- */
  function die() {
    if (mode !== 'play') return;
    player.alive = false;
    mode = 'dead';
    modeT = .9;
    S.deaths++;
    shake = 12;
    player.vy = 0;
    burst(player.x + PW / 2, Math.max(0, Math.min(H - 8, lavaY)), 16, '#ffb347', 220, 120);
    burst(player.x + PW / 2, Math.max(0, Math.min(H - 8, lavaY)), 9, '#ff5a2a', 150, 80);
    AU.sfx('die');
    showBanner('Melted!', 800);
  }

  function winLevel() {
    if (mode !== 'play') return;
    mode = 'won';
    modeT = 1.15;
    keys.clear();
    const g = curLv.goal;
    burst(g.x + 22, g.y - 34, 22, '#ffd88a', 240, 160);
    burst(g.x + 22, g.y - 34, 12, '#ff9a4a', 180, 120);
    AU.sfx('win');
    showBanner('Coffee secured!', 1000);
    updateHud();
  }

  /* ---------- simulation ---------- */
  function overlap(ax, ay, aw, ah, b) {
    return ax < b.x + b.w && ax + aw > b.x && ay < b.y + b.h && ay + ah > b.y;
  }

  function updatePlatforms(dt) {
    curLv.time += dt;
    for (const q of curLv.plats) {
      q.dx = 0; q.dy = 0;
      if (q.k === 'chair' && q.axis) {
        const off = Math.sin((curLv.time / q.period + q.phase) * Math.PI * 2) * q.range;
        if (q.axis === 'x') { const nx = q.ox + off; q.dx = nx - q.x; q.x = nx; }
        else { const ny = q.oy + off; q.dy = ny - q.y; q.y = ny; }
      }
    }
    if (player.alive && player.ground) {
      player.x += player.ground.dx;
      player.y += player.ground.dy;
    }
  }

  function moveAndCollide(dt) {
    const plats = curLv.plats;
    const p = player;
    p.x += p.vx * dt;
    for (const q of plats) {
      if (!q.active || !overlap(p.x, p.y, PW, PH, q)) continue;
      if (p.vx > 0) p.x = q.x - PW;
      else if (p.vx < 0) p.x = q.x + q.w;
      p.vx = 0;
    }
    p.x = clamp(p.x, 8, W - PW - 8);

    const impact = p.vy;
    p.y += p.vy * dt;
    p.onGround = false;
    const oldGround = p.ground;
    p.ground = null;
    let landed = false;
    for (const q of plats) {
      if (!q.active || !overlap(p.x, p.y, PW, PH, q)) continue;
      if (p.vy >= 0) {
        p.y = q.y - PH;
        p.vy = 0;
        p.onGround = true;
        p.ground = q;
        landed = true;
      } else {
        p.y = q.y + q.h;
        p.vy = 0;
      }
    }
    if (landed && impact > 520 && oldGround !== p.ground) AU.sfx('land');
  }

  function updatePlayer(dt) {
    const p = player;
    if (!p.alive) return;

    if (jumpQueued) { p.jumpBuf = BUF; jumpQueued = false; }
    p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    p.coyote = Math.max(0, p.coyote - dt);

    const dir = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
    if (dir) p.face = dir;
    const accel = (p.onGround ? 2800 : 1800) * dt;
    p.vx += clamp(dir * RUN - p.vx, -accel, accel);
    if (!dir && p.onGround) p.vx *= Math.pow(.0005, dt);

    if (p.jumpBuf > 0 && (p.coyote > 0 || p.onGround)) {
      p.vy = -JUMP;
      p.onGround = false;
      p.ground = null;
      p.coyote = 0;
      p.jumpBuf = 0;
      p.jumping = true;
      AU.sfx('jump');
    }
    if (p.jumping && !keys.has('jump') && p.vy < -CUT) p.vy = -CUT;
    if (p.vy >= 0) p.jumping = false;
    p.vy = Math.min(MAXFALL, p.vy + GRAV * dt);

    moveAndCollide(dt);
    if (p.onGround) p.coyote = COYOTE;

    if (p.onGround && p.ground && p.ground.k === 'box') {
      p.ground.stand += dt;
      if (p.ground.stand > .55) {
        const b = p.ground;
        b.active = false;
        p.ground = null;
        p.onGround = false;
        burst(b.x + b.w / 2, b.y + 10, 12, '#cf9a5e', 170, 20);
        burst(b.x + b.w / 2, b.y + 20, 5, '#e8c48e', 140, 0);
        AU.sfx('crumble');
      }
    }

    if (overlap(p.x, p.y, PW, PH, curLv.goalBox)) winLevel();
    if (mode === 'play' && p.y + PH > lavaY + 4) die();
  }

  function update(dt) {
    clock += dt;
    shake = Math.max(0, shake - dt * 34);
    parts = parts.filter((pt) => {
      pt.life -= dt;
      if (pt.life <= 0) return false;
      pt.vy += pt.grav * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.floor && lavaY < H && pt.y > lavaY + 6) pt.life = Math.min(pt.life, .08);
      return true;
    });

    if (mode === 'menu' || mode === 'done') return;

    if (mode === 'play') {
      S.totalT += dt;
      curLv.time += dt;
      lavaY -= curLv.rise * dt;
      updatePlatforms(dt);
      updatePlayer(dt);
    } else if (mode === 'dead') {
      modeT -= dt;
      if (modeT <= 0) { S.attempts++; resetAttempt(); }
    } else if (mode === 'won') {
      curLv.time += dt;
      modeT -= dt;
      if (modeT <= 0) {
        if (cur + 1 < LEVELS.length) loadLevel(cur + 1);
        else finishAll();
      }
    }

    const txt = fmt(S.totalT);
    if (txt !== lastTimeText) { lastTimeText = txt; $('#timePill').textContent = txt; }
  }

  /* ---------- drawing ---------- */
  const t = () => clock;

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

  function drawBackdrop(lv) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1e2f49');
    g.addColorStop(.55, '#293d5a');
    g.addColorStop(1, '#3a2b38');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,.022)';
    for (let x = 0; x < W; x += 84) ctx.fillRect(x, 0, 42, H);

    // window with an evening skyline
    const wx = 604, wy = 62, ww = 292, wh = 186;
    const sky = ctx.createLinearGradient(0, wy, 0, wy + wh);
    sky.addColorStop(0, '#22375f');
    sky.addColorStop(.55, '#a8546b');
    sky.addColorStop(1, '#f09862');
    ctx.fillStyle = sky;
    rr(wx, wy, ww, wh, 8); ctx.fill();
    ctx.fillStyle = '#1b2539';
    const skyline = [[0, 92], [34, 72], [62, 112], [96, 58], [130, 90], [168, 66], [206, 106], [242, 80], [278, 96], [292, 86]];
    for (let i = 0; i < skyline.length - 1; i++) {
      const bx = skyline[i][0], bh = skyline[i][1], bw = skyline[i + 1][0] - bx;
      ctx.fillRect(wx + bx, wy + wh - bh, bw - 2, bh);
    }
    ctx.fillStyle = 'rgba(255,214,140,.72)';
    for (let i = 0; i < 24; i++) {
      const dx = wx + 8 + (i * 37) % (ww - 16), dy = wy + wh - 14 - ((i * 23) % 82);
      ctx.fillRect(dx, dy, 4, 5);
    }
    ctx.strokeStyle = '#0f1a2a';
    ctx.lineWidth = 8;
    rr(wx, wy, ww, wh, 8); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.fillStyle = 'rgba(15,26,42,.5)';
    for (let i = 0; i < 4; i++) ctx.fillRect(wx + 3, wy + 4 + i * 9, ww - 6, 3);

    // whiteboard
    ctx.save();
    ctx.translate(96, 84);
    ctx.rotate(-.018);
    ctx.fillStyle = '#f1efe7';
    rr(0, 0, 186, 108, 8); ctx.fill();
    ctx.strokeStyle = '#c7c3b6';
    ctx.lineWidth = 4;
    rr(0, 0, 186, 108, 8); ctx.stroke();
    ctx.strokeStyle = '#5d7fd0';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(18, 74); ctx.lineTo(48, 54); ctx.lineTo(76, 62); ctx.lineTo(108, 28); ctx.stroke();
    ctx.strokeStyle = '#e2574c';
    ctx.beginPath(); ctx.moveTo(18, 24); ctx.lineTo(70, 24); ctx.stroke();
    ctx.strokeStyle = '#8792a1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(18, 38); ctx.lineTo(120, 38);
    ctx.moveTo(128, 52); ctx.lineTo(166, 52);
    ctx.moveTo(18, 88); ctx.lineTo(140, 88);
    ctx.stroke();
    ctx.fillStyle = '#3b4a66';
    ctx.font = '800 11px "Segoe UI", sans-serif';
    ctx.fillText(lv.name.toUpperCase(), 18, 102);
    ctx.restore();

    // wall clock
    const cx = 476, cy = 122;
    ctx.fillStyle = '#e9edf2';
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0f1a2a';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#22304a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(t() * .45) * 13, cy + Math.sin(t() * .45) * 13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 9, cy - 10); ctx.stroke();

    // ceiling strip light
    ctx.fillStyle = 'rgba(255,236,190,.13)';
    ctx.fillRect(0, 0, W, 24);
  }

  function drawPlatform(q) {
    const wob = q.k === 'box' && q.stand > 0 ? Math.sin(t() * 58) * 2 * Math.min(1, q.stand / .3) : 0;
    const x = q.x + wob, y = q.y, w = q.w;

    if (q.k === 'desk') {
      ctx.fillStyle = '#6f4a2c';
      ctx.fillRect(x + 12, y + 13, 8, q.h + 30);
      ctx.fillRect(x + w - 22, y + 13, 8, q.h + 30);
      ctx.fillStyle = '#d99a57';
      rr(x, y, w, 14, 4); ctx.fill();
      ctx.fillStyle = '#b8793c';
      ctx.fillRect(x + 3, y + 10, w - 6, 4);
      ctx.fillStyle = 'rgba(255,255,255,.22)';
      ctx.fillRect(x + 5, y + 2, w - 10, 3);
      if (q.decor === 'monitor') {
        ctx.fillStyle = '#263651';
        rr(x + w / 2 - 24, y - 38, 48, 30, 4); ctx.fill();
        ctx.fillStyle = '#6fd3ff';
        ctx.fillRect(x + w / 2 - 18, y - 32, 22, 4);
        ctx.fillRect(x + w / 2 - 18, y - 24, 34, 3);
        ctx.fillRect(x + w / 2 - 18, y - 18, 16, 3);
        ctx.fillStyle = '#1c2940';
        ctx.fillRect(x + w / 2 - 4, y - 8, 8, 8);
      } else if (q.decor === 'papers') {
        ctx.save(); ctx.translate(x + 28, y - 1); ctx.rotate(-.08);
        ctx.fillStyle = '#f6f3ea'; ctx.fillRect(0, -7, 28, 8);
        ctx.restore();
        ctx.save(); ctx.translate(x + 58, y - 1); ctx.rotate(.07);
        ctx.fillStyle = '#efece2'; ctx.fillRect(0, -7, 24, 8);
        ctx.restore();
        ctx.fillStyle = '#e2574c';
        ctx.fillRect(x + w - 38, y - 12, 13, 12);
        ctx.strokeStyle = '#e2574c';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(x + w - 24, y - 6, 4, -1.2, 1.2); ctx.stroke();
      }
    } else if (q.k === 'cabinet') {
      ctx.fillStyle = '#a9b6c1';
      rr(x, y, w, q.h, 5); ctx.fill();
      ctx.fillStyle = '#c9d4dc';
      ctx.fillRect(x + 2, y + 2, w - 4, 5);
      ctx.fillStyle = 'rgba(25,38,55,.18)';
      ctx.fillRect(x + w - 16, y + 6, 14, q.h - 8);
      ctx.strokeStyle = 'rgba(40,56,74,.4)';
      ctx.lineWidth = 2;
      const rows = Math.max(2, Math.round(q.h / 34));
      for (let i = 1; i < rows; i++) {
        const yy = y + (q.h / rows) * i;
        ctx.beginPath(); ctx.moveTo(x + 6, yy); ctx.lineTo(x + w - 6, yy); ctx.stroke();
      }
      ctx.fillStyle = '#4b5c6e';
      for (let i = 0; i < rows; i++) {
        ctx.fillRect(x + w / 2 - 11, y + (q.h / rows) * (i + .5) - 2, 22, 4);
      }
    } else if (q.k === 'box' && q.active) {
      ctx.fillStyle = '#cf9a5e';
      rr(x, y, w, q.h, 4); ctx.fill();
      ctx.strokeStyle = '#9d6c36';
      ctx.lineWidth = 2;
      rr(x + 1, y + 1, w - 2, q.h - 2, 4); ctx.stroke();
      ctx.fillStyle = '#e8c48e';
      ctx.fillRect(x + w / 2 - 8, y, 16, q.h);
      ctx.fillStyle = 'rgba(80,48,16,.55)';
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + 12);
      ctx.lineTo(x + w / 2 - 7, y + 22);
      ctx.lineTo(x + w / 2 - 2, y + 22);
      ctx.lineTo(x + w / 2 - 2, y + 30);
      ctx.lineTo(x + w / 2 + 2, y + 30);
      ctx.lineTo(x + w / 2 + 2, y + 22);
      ctx.lineTo(x + w / 2 + 7, y + 22);
      ctx.closePath(); ctx.fill();
      if (q.stand > 0) {
        ctx.strokeStyle = 'rgba(80,48,16,.7)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 8, y + 6); ctx.lineTo(x + 16, y + 16); ctx.lineTo(x + 10, y + 24);
        ctx.moveTo(x + w - 9, y + q.h - 8); ctx.lineTo(x + w - 17, y + q.h - 18);
        ctx.stroke();
      }
    } else if (q.k === 'chair') {
      ctx.strokeStyle = '#2c354a';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + w / 2, y + 14); ctx.lineTo(x + w / 2, y + 26); ctx.stroke();
      ctx.fillStyle = '#222a3c';
      for (const dx of [14, w - 14, w / 2]) {
        ctx.beginPath(); ctx.arc(x + dx, y + 31, 5.5, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#ff9d4d';
      rr(x, y, w, 14, 6); ctx.fill();
      ctx.fillStyle = '#d97a2b';
      ctx.fillRect(x + 4, y + 10, w - 8, 4);
      ctx.fillStyle = 'rgba(255,255,255,.3)';
      ctx.fillRect(x + 6, y + 2, w - 12, 3);
      ctx.fillStyle = '#ff9d4d';
      rr(x + 3, y - 20, 8, 24, 4); ctx.fill();
      if (q.axis) {
        ctx.fillStyle = 'rgba(255,224,150,.85)';
        const ph = (t() * 1.6 + q.ox * .01) % 1;
        ctx.globalAlpha = .7 * (1 - ph);
        ctx.beginPath(); ctx.arc(x + w - 2, y + 6, 3 + ph * 5, 0, 7); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }

  function drawCoffee(lv) {
    const g = lv.goal, mw = 44, mh = 50;
    const x = g.x, y = g.y - mh;
    const glow = .22 + .12 * Math.sin(t() * 4);
    ctx.save();
    const gl = ctx.createRadialGradient(x + mw / 2, y + 18, 4, x + mw / 2, y + 18, 56);
    gl.addColorStop(0, 'rgba(255,220,140,' + glow.toFixed(2) + ')');
    gl.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = gl;
    ctx.beginPath(); ctx.arc(x + mw / 2, y + 18, 56, 0, 7); ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#26344d';
    rr(x, y, mw, mh, 6); ctx.fill();
    ctx.fillStyle = '#3d5170';
    rr(x + 4, y + 4, mw - 8, 14, 4); ctx.fill();
    ctx.fillStyle = '#ff6a5a';
    ctx.beginPath(); ctx.arc(x + mw - 10, y + 11, 2.6, 0, 7); ctx.fill();
    ctx.fillStyle = '#161f30';
    ctx.fillRect(x + mw / 2 - 4, y + 22, 8, 8);
    ctx.fillStyle = '#fff4e2';
    rr(x + mw / 2 - 10, y + 34, 18, 13, 3); ctx.fill();
    ctx.strokeStyle = '#fff4e2';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x + mw / 2 + 9, y + 40, 5, -1.2, 1.2); ctx.stroke();
    ctx.fillStyle = '#6b3f22';
    ctx.fillRect(x + mw / 2 - 7, y + 36, 12, 3);

    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const ph = (t() * 1.3 + i * .5) % 1;
      ctx.globalAlpha = .55 * (1 - ph);
      const sx = x + mw / 2 - 3 + i * 6, sy = y + 30 - ph * 18;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + 4 * Math.sin(ph * 7), sy - 5, sx, sy - 10);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const bounce = reduced ? 0 : Math.sin(t() * 5) * 4;
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath();
    ctx.moveTo(x + mw / 2, y - 20 + bounce);
    ctx.lineTo(x + mw / 2 - 9, y - 34 + bounce);
    ctx.lineTo(x + mw / 2 + 9, y - 34 + bounce);
    ctx.closePath(); ctx.fill();
    ctx.font = '800 10px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('COFFEE', x + mw / 2, y - 40 + bounce);
    ctx.textAlign = 'left';
  }

  function drawPlayer() {
    const p = player;
    if (!p.alive) return;
    const cx = p.x + PW / 2, bottom = p.y + PH;
    const run = p.onGround && Math.abs(p.vx) > 30;
    const swing = run ? Math.sin(t() * 18) * 5 : 0;

    ctx.fillStyle = 'rgba(0,0,0,.2)';
    ctx.beginPath(); ctx.ellipse(cx, bottom + 2, 13, 4, 0, 0, 7); ctx.fill();

    ctx.save();
    ctx.translate(cx, bottom - PH / 2);
    ctx.scale(p.face, 1);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#2b3552';
    ctx.lineWidth = 6;
    if (p.onGround) {
      ctx.beginPath(); ctx.moveTo(-5, 8); ctx.lineTo(-5 + swing, 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(5, 8); ctx.lineTo(5 - swing, 20); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-5, 8); ctx.lineTo(-9, 18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(5, 8); ctx.lineTo(9, 15); ctx.stroke();
    }
    ctx.fillStyle = '#f4f1e8';
    rr(-11, -4, 22, 22, 6); ctx.fill();
    ctx.fillStyle = '#e2574c';
    ctx.beginPath();
    ctx.moveTo(0, -2); ctx.lineTo(4, 3); ctx.lineTo(0, 14); ctx.lineTo(-4, 3);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2c79a';
    ctx.beginPath(); ctx.arc(0, -15, 11, 0, 7); ctx.fill();
    ctx.fillStyle = '#3b2a22';
    ctx.beginPath(); ctx.arc(0, -17, 11, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#201815';
    ctx.beginPath(); ctx.arc(5, -14, 1.7, 0, 7); ctx.fill();
    ctx.strokeStyle = '#8b5a3c';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(4, -10, 3, .2, 1.2); ctx.stroke();
    ctx.restore();
  }

  function lavaTop(x) {
    const amp = reduced ? 1.4 : 3.5;
    return lavaY + Math.sin(x * .025 + t() * 2.2) * amp + Math.sin(x * .06 - t() * 1.3) * 1.6;
  }

  function drawLava() {
    const y = lavaY;
    if (y > H + 90) return;
    const gl = ctx.createLinearGradient(0, Math.max(0, y - 130), 0, y);
    gl.addColorStop(0, 'rgba(255,120,40,0)');
    gl.addColorStop(1, 'rgba(255,130,46,.25)');
    ctx.fillStyle = gl;
    ctx.fillRect(0, Math.max(0, y - 130), W, Math.min(130, y));

    const g = ctx.createLinearGradient(0, y, 0, H);
    g.addColorStop(0, '#ffd166');
    g.addColorStop(.1, '#ff9a3c');
    g.addColorStop(.5, '#e8531f');
    g.addColorStop(1, '#7e1d0c');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, lavaTop(0));
    for (let x = 20; x <= W; x += 20) ctx.lineTo(x, lavaTop(x));
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,246,205,.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, lavaTop(0));
    for (let x = 20; x <= W; x += 20) ctx.lineTo(x, lavaTop(x));
    ctx.stroke();

    for (let i = 0; i < 14; i++) {
      const bx = (i * 79 + 26) % W;
      const by = lavaTop(bx) + 11 + ((Math.sin(t() * 2.1 + i * 1.7) * .5 + .5) * 16);
      ctx.strokeStyle = 'rgba(255,240,190,.65)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, by, 2.4 + (i % 3), 0, 7); ctx.stroke();
    }
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (shake > .2 && !reduced) ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);

    const lv = curLv || buildLevel(0);
    drawBackdrop(lv);
    for (const q of lv.plats) {
      if (q.k === 'box' && !q.active) continue;
      drawPlatform(q);
    }
    drawCoffee(lv);
    drawPlayer();
    drawLava();

    for (const pt of parts) {
      ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.max * 1.4));
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  /* ---------- input ---------- */
  const KEYMAP = {
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
    Space: 'jump', ArrowUp: 'jump', KeyW: 'jump'
  };
  function press(k, down) {
    if (down) {
      if (k === 'jump' && !keys.has('jump')) jumpQueued = true;
      keys.add(k);
    } else {
      keys.delete(k);
    }
  }
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = KEYMAP[e.code];
    if (k) {
      e.preventDefault();
      press(k, true);
    } else if (e.code === 'KeyR') {
      if (mode === 'play' || mode === 'dead' || mode === 'won') resetAttempt();
    } else if (e.code === 'KeyM') {
      toggleMute();
    }
  });
  addEventListener('keyup', (e) => {
    const k = KEYMAP[e.code];
    if (k) { e.preventDefault(); press(k, false); }
  });
  addEventListener('blur', () => keys.clear());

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
    if (mode === 'play' || mode === 'dead' || mode === 'won') { AU.init(); resetAttempt(); }
  });
  $('#overBtn').addEventListener('click', () => {
    AU.init();
    AU.sfx('ui');
    $('#over').hidden = true;
    startRun();
    $('#overBtn').blur();
  });

  /* ---------- main loop ---------- */
  let last = 0;
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(.033, last ? (ts - last) / 1000 : 0);
    last = ts;
    update(dt);
    render();
  }

  window.__lava = {
    state: S, levels: LEVELS, player, keys, press,
    get mode() { return mode; },
    get cur() { return cur; },
    get lavaY() { return lavaY; },
    get plats() { return curLv ? curLv.plats : []; },
    get goal() { return curLv ? curLv.goalBox : { x: 0, y: 0, w: 0, h: 0 }; },
    loadLevel, resetAttempt, startRun
  };
  updateHud();
  requestAnimationFrame(frame);
})();
</script>
