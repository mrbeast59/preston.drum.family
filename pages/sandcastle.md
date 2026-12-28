---
layout: game
short_title: " "
title: "Sandcastle Defense"
permalink: /sandcastle/
---

<style>
  :root { --ink: #fff8ea; --line: rgba(255, 255, 255, .18); --accent: #ffc454; --accent-ink: #2a1c08; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { margin: 0; height: 100%; }
  body {
    min-height: 100vh; min-height: 100dvh;
    display: grid; place-items: center;
    overflow: hidden;
    color: var(--ink);
    background: radial-gradient(120% 90% at 50% 0%, #2b5c7d 0%, #142b40 52%, #0a1725 100%);
    font-family: "Segoe UI", "Trebuchet MS", system-ui, sans-serif;
    user-select: none; -webkit-user-select: none;
  }
  .stage {
    position: relative;
    width: min(1120px, 100vw, calc(100dvh * 1.6));
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #9fd8f0;
    box-shadow: 0 30px 80px rgba(0, 0, 0, .5);
    touch-action: manipulation;
  }
  @media (min-width: 1160px) and (min-height: 740px) {
    .stage { border-radius: 18px; }
  }
  #game { display: block; width: 100%; height: 100%; touch-action: none; cursor: pointer; }
  #fx { position: absolute; inset: 0; display: block; width: 100%; height: 100%; pointer-events: none; }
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
    background: rgba(10, 23, 34, .62);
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
  .pill.hearts { color: #ff8174; letter-spacing: 2px; font-size: 1.05em; }
  .pill.hearts.low { color: #ffb3aa; animation: heartpulse .8s ease-in-out infinite; }
  @keyframes heartpulse { 50% { transform: scale(1.07); } }
  .pill.icon { width: 2.3em; height: 2.3em; padding: 0; justify-content: center; }
  .hud-bottom {
    position: absolute; left: 0; right: 0; bottom: clamp(7px, 1.1vw, 12px);
    display: flex; flex-direction: column; align-items: center; gap: clamp(5px, .8vw, 9px);
    padding: 0 10px;
  }
  .cta {
    pointer-events: auto;
    padding: clamp(8px, 1vw, 12px) clamp(18px, 2.4vw, 30px);
    color: var(--accent-ink);
    background: linear-gradient(180deg, #ffe08a, #ffbe45 62%, #f0a22e);
    border: 0; border-radius: 999px;
    box-shadow: 0 3px 0 #a2651c, 0 10px 24px rgba(0, 0, 0, .34), inset 0 1px 0 rgba(255, 255, 255, .55);
    cursor: pointer;
    font: inherit; font-size: clamp(12px, 1.35vw, 15px); font-weight: 800; letter-spacing: .04em;
    transition: transform .12s, filter .12s;
  }
  .cta:hover, .cta:focus-visible { filter: brightness(1.06); transform: translateY(-1px); outline: 2px solid #fff; outline-offset: 3px; }
  .cta:active { transform: translateY(1px); box-shadow: 0 1px 0 #a2651c; }
  .hint {
    max-width: min(620px, 94%);
    margin: 0; padding: clamp(4px, .6vw, 6px) clamp(9px, 1.2vw, 14px);
    color: #fff7e6; background: rgba(9, 21, 32, .55);
    border: 1px solid rgba(255, 255, 255, .1); border-radius: 10px;
    font-size: clamp(10px, 1.1vw, 12.5px); line-height: 1.4; text-align: center;
    backdrop-filter: blur(6px);
  }
  .banner {
    position: absolute; left: 50%; top: 22%;
    width: max-content; max-width: 88%;
    padding: 0 10px;
    opacity: 0; transform: translate(-50%, -8px) scale(.97);
    transition: opacity .2s ease, transform .2s ease;
    color: #fffaf0; font-size: clamp(20px, 3.4vw, 38px); font-weight: 900; letter-spacing: -.01em; line-height: 1.1;
    text-align: center; text-shadow: 0 3px 0 rgba(40, 22, 4, .3), 0 8px 24px rgba(0, 0, 0, .35);
    pointer-events: none;
  }
  .banner.on { opacity: 1; transform: translate(-50%, 0) scale(1); }
  .over {
    position: absolute; inset: 0; display: grid; place-items: center;
    padding: 16px; background: rgba(6, 14, 24, .72); backdrop-filter: blur(4px);
    pointer-events: auto;
  }
  .over-card {
    width: min(430px, 100%);
    padding: clamp(18px, 3.2vw, 32px) clamp(16px, 2.6vw, 28px);
    text-align: center;
    background: linear-gradient(170deg, #18324b, #0e2133);
    border: 1px solid var(--line); border-radius: 16px;
    box-shadow: 0 26px 70px rgba(0, 0, 0, .5), inset 0 1px 0 rgba(255, 255, 255, .08);
  }
  .over-kicker { margin: 0; color: #ff9c8f; font-size: clamp(9px, 1vw, 11px); font-weight: 800; letter-spacing: .2em; text-transform: uppercase; }
  .over-card h1 { margin: 8px 0 0; font-size: clamp(24px, 3.4vw, 34px); font-weight: 900; letter-spacing: -.02em; line-height: 1.05; }
  .over-text { margin: 10px 0 18px; color: #c8d6e0; font-size: clamp(11px, 1.2vw, 13px); line-height: 1.55; }
  @media (prefers-reduced-motion: reduce) {
    .pill.hearts.low { animation: none; }
    .banner, .cta { transition: none; }
  }
</style>

<main class="stage" id="stage">
  <canvas id="game" width="960" height="600" aria-label="Sandcastle Defense in 3D. A sandcastle on a beach with a red bucket and flag. During the day, click a column to add a sand block. At night, click crabs to bonk them before they knock down the flag."></canvas>
  <canvas id="fx" width="960" height="600" aria-hidden="true"></canvas>
  <div class="hud">
    <div class="hud-top">
      <a class="pill link" href="{{ '/games/' | relative_url }}">← All games</a>
      <span class="pill" id="phasePill">Day 1</span>
      <span class="pill" id="sandPill">8 sand</span>
      <span class="gap"></span>
      <span class="pill hearts" id="hearts" aria-label="Flag health">♥♥♥</span>
      <button class="pill icon" id="muteBtn" type="button" aria-label="Mute sound" aria-pressed="false">🔊</button>
    </div>
    <div class="hud-bottom">
      <button class="cta" id="startBtn" type="button">Start night →</button>
      <p class="hint" id="hint"></p>
    </div>
    <div class="banner" id="banner" role="status" aria-live="polite"></div>
    <div class="over" id="over" hidden>
      <div class="over-card">
        <p class="over-kicker">The flag fell</p>
        <h1>The crabs win!</h1>
        <p class="over-text" id="overText"></p>
        <button class="cta" id="againBtn" type="button">Play again</button>
      </div>
    </div>
  </div>
</main>

<script>
(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const canvas = $('#game');
  const fxCanvas = $('#fx');
  const fctx = fxCanvas.getContext('2d');
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- world ---------- */
  const W = 960, H = 600, CELL = 34, COLS = 12, X0 = 276, MAXH = 10;
  const BUCKET_COL = 5, BUCKET_HP = 3, START_HEIGHTS = [0, 0, 1, 2, 2, 3, 3, 2, 2, 1, 0, 0];
  const BEST_KEY = 'sandcastle.best.v1', MUTE_KEY = 'sandcastle.mute.v1';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // 3D layout: one castle column is PITCH wide, one sand row is BH tall.
  const PITCH = 0.6, BW = 0.56, BD = 0.56, BH = 0.44, CRAB_Z = 0.42;
  const BW_2 = BW / 2, BD_2 = BD / 2;
  const colW = (c) => (c - 5.5) * PITCH;      // world x of a column centre
  const pxW = (px) => (px - 480) * PITCH / CELL; // game x (px) to world x
  const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const hash2 = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

  const COL = {
    dust: [0.97, 0.86, 0.64], gold: [1, 0.82, 0.48], crabBits: [0.94, 0.35, 0.24],
    skyTopD: hex('#2f7ec6'), skyMidD: hex('#86c6ea'), skyBotD: hex('#f6e7c8'),
    skyTopN: hex('#070d24'), skyMidN: hex('#16254e'), skyBotN: hex('#3c4a80'),
    ambD: [0.56, 0.6, 0.67], lightD: [1.0, 0.9, 0.74],
    ambN: [0.25, 0.31, 0.52], lightN: [0.5, 0.58, 0.86],
    sandD: hex('#efd59c'), sandN: hex('#8f8ba0'), wetD: hex('#c6a978'), wetN: hex('#66657f'),
    seaD: hex('#2f96b8'), deepD: hex('#1a6084'), seaN: hex('#1b2a56'), deepN: hex('#0b1432'),
    foamD: [1, 1, 1], foamN: hex('#a7b3de'),
    blkAD: hex('#e8bd76'), blkBD: hex('#d9aa60'), blkAN: hex('#b7a08f'), blkBN: hex('#a48f83'),
    bucketD: hex('#e2574c'), bucketN: hex('#8a4a5c'), bucketInD: hex('#a83b33'), bucketInN: hex('#5a3040'),
    rimD: hex('#f08a7e'), rimN: hex('#9c5a68'),
    poleD: hex('#6f4a2e'), poleN: hex('#4a3a48'),
    flagD: hex('#ffb23e'), flagN: hex('#b08a5a'), flagHiD: hex('#ffd47a'), flagHiN: hex('#c4a070'),
    crabD: hex('#ec5a3c'), crabN: hex('#9c4a52'), crabDarkD: hex('#b43d28'), crabDarkN: hex('#74323e'),
    bigD: hex('#c43d2d'), bigN: hex('#7e3a46'), bigDarkD: hex('#8c271e'), bigDarkN: hex('#5e2836'),
    eye: [1, 1, 1], ink: [0.1, 0.08, 0.07], shadow: [0.03, 0.05, 0.09]
  };

  const S = {
    phase: 'day', round: 1, sand: 8, bucketHp: BUCKET_HP, nights: 0, best: 0, muted: false,
    heights: START_HEIGHTS.slice(),
    crabs: [], toSpawn: 0, spawnTimer: 0, spawnEvery: 1, spawnSide: 1,
    shovelCd: 0, nightAmt: 0, shake: 0, time: 0, over: false, hintT: 0,
    colShake: new Array(COLS).fill(0),
    particles: [], floats: [], swing: null
  };
  let hoverCol = -1;

  try {
    S.muted = localStorage.getItem(MUTE_KEY) === '1';
    S.best = Math.max(0, parseInt(localStorage.getItem(BEST_KEY), 10) || 0);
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
      if (name === 'place') { this.tone('triangle', 260, 150, .09, .26); this.noise(.05, .1, 700); }
      else if (name === 'bite') { this.noise(.07, .17, 520); this.tone('square', 120, 70, .08, .09); }
      else if (name === 'bonk') { this.tone('triangle', 520, 140, .16, .3); this.noise(.06, .16, 1600); }
      else if (name === 'pop') { this.tone('square', 240, 540, .12, .12); this.noise(.05, .1, 1800); }
      else if (name === 'whiff') { this.noise(.08, .07, 2600); }
      else if (name === 'nope') { this.tone('sawtooth', 160, 110, .13, .1); }
      else if (name === 'night') { this.tone('sine', 196, 196, .28, .18); this.tone('sine', 294, 294, .4, .18, .2); }
      else if (name === 'day') { this.tone('sine', 523, 523, .12, .17); this.tone('sine', 659, 659, .12, .17, .1); this.tone('sine', 784, 784, .24, .17, .2); }
      else if (name === 'lose') { this.tone('sawtooth', 300, 70, .5, .2); this.tone('square', 150, 50, .6, .1, .08); }
    }
  };

  /* ---------- HUD helpers ---------- */
  let bannerTimer = 0;
  function showBanner(text) {
    const el = $('#banner');
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.remove('on'), 1500);
  }
  function updateHud() {
    const night = S.phase === 'night';
    $('#phasePill').textContent = (night ? 'Night ' : 'Day ') + S.round;
    $('#sandPill').textContent = S.sand + ' sand';
    $('#sandPill').style.opacity = S.phase === 'day' ? '1' : '.6';
    const hp = Math.max(0, S.bucketHp);
    $('#hearts').textContent = '♥'.repeat(hp) + '♡'.repeat(BUCKET_HP - hp);
    $('#hearts').classList.toggle('low', hp <= 1);
    $('#hearts').setAttribute('aria-label', 'Flag health: ' + hp + ' of ' + BUCKET_HP);
    $('#startBtn').hidden = night || S.over || !glOk;
    const hint = $('#hint');
    hint.hidden = S.over;
    if (!glOk) {
      hint.hidden = false;
      hint.textContent = 'This game needs WebGL. Please open it in a newer browser.';
    } else if (!S.over && S.hintT <= 0) {
      hint.textContent = night
        ? 'Click or tap a crab to bonk it. Keep the flag safe!'
        : 'Click a column of the castle to add a sand block. Then start the night.';
    }
    $('#muteBtn').textContent = S.muted ? '🔇' : '🔊';
    $('#muteBtn').setAttribute('aria-pressed', String(S.muted));
    $('#muteBtn').setAttribute('aria-label', S.muted ? 'Unmute sound' : 'Mute sound');
  }
  function flashHint(text) {
    const hint = $('#hint');
    hint.textContent = text;
    S.hintT = 1.6;
  }

  /* ---------- effects (world space) ---------- */
  function burst(x, y, z, n, col, spread) {
    if (reduced) n = Math.ceil(n / 2);
    const sp = spread || 1.1;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = rnd(.25, 1) * sp;
      S.particles.push({
        x, y, z, vx: Math.cos(a) * v, vy: rnd(.4, 1.6) * sp, vz: Math.sin(a) * v * .6,
        life: rnd(.4, .85), max: .85, size: rnd(.028, .07), color: col, grav: -4.6
      });
    }
    if (S.particles.length > 180) S.particles.splice(0, S.particles.length - 180);
  }
  function floatText(text, x, y, z, color) {
    S.floats.push({ x, y, z, text, color, life: .85, max: .85, vy: .55 });
  }

  /* ---------- game rules ---------- */
  function reset() {
    S.phase = 'day'; S.round = 1; S.sand = 8; S.bucketHp = BUCKET_HP; S.nights = 0;
    S.nightAmt = 0;
    S.heights = START_HEIGHTS.slice();
    S.crabs = []; S.toSpawn = 0; S.spawnTimer = 0; S.spawnEvery = 1;
    S.spawnSide = Math.random() < .5 ? -1 : 1;
    S.shovelCd = 0; S.shake = 0; S.over = false; S.hintT = 0;
    S.particles = []; S.floats = []; S.swing = null;
    S.colShake.fill(0);
    hoverCol = -1;
    $('#over').hidden = true;
    updateHud();
    showBanner('Day 1 — build your castle!');
  }

  function placeBlock(col) {
    if (S.phase !== 'day' || S.over) return false;
    if (!Number.isInteger(col) || col < 0 || col >= COLS) return false;
    if (S.heights[col] >= MAXH) { AU.sfx('nope'); flashHint('That tower is tall enough.'); return false; }
    if (S.sand <= 0) { AU.sfx('nope'); flashHint('No sand left. Start the night!'); return false; }
    S.heights[col]++;
    S.sand--;
    S.colShake[col] = .14;
    burst(colW(col), (S.heights[col] - .5) * BH, 0.3, 7, COL.dust, 0.9);
    AU.sfx('place');
    updateHud();
    return true;
  }

  function startNight() {
    if (S.phase !== 'day' || S.over) return;
    S.phase = 'night';
    S.toSpawn = 2 + S.round * 2;
    S.spawnTimer = .35;
    S.spawnEvery = Math.max(.55, 1.05 - (S.round - 1) * .05);
    S.spawnSide = Math.random() < .5 ? -1 : 1;
    S.shovelCd = 0;
    hoverCol = -1; S.hintT = 0;
    showBanner('Night ' + S.round + ' — protect the flag!');
    AU.sfx('night');
    updateHud();
  }

  function spawnCrab() {
    const big = S.round >= 2 && Math.random() < Math.min(.45, .1 + S.round * .07);
    const side = S.spawnSide;
    S.spawnSide = -side;
    const x = side < 0 ? X0 - 54 - rnd(0, 26) : X0 + COLS * CELL + 54 + rnd(0, 26);
    S.crabs.push({
      x, dir: -side, feetH: 0, drawH: 0,
      hp: big ? 2 : 1, big, scale: big ? 1.24 : 1, half: big ? 20 : 16,
      speed: (big ? 34 : 45) + Math.min(10, (S.round - 1) * 1.5),
      biteTime: big ? .95 : .8,
      biteCd: .35, biteAnim: 0, stun: 0, kb: 0, bob: rnd(0, 6), dead: false, flash: 0
    });
  }

  function biteColumn(crab, col) {
    const oldH = S.heights[col];
    S.heights[col] = Math.max(0, oldH - 1);
    S.colShake[col] = .28;
    crab.biteCd = crab.biteTime;
    crab.biteAnim = .25;
    S.shake = Math.max(S.shake, 4);
    burst(colW(col) + rnd(-.15, .15), oldH * BH, 0.32, 8, COL.dust, 1.0);
    AU.sfx('bite');
  }

  function biteBucket(crab) {
    S.bucketHp--;
    crab.biteCd = crab.biteTime;
    crab.biteAnim = .25;
    S.colShake[BUCKET_COL] = Math.max(S.colShake[BUCKET_COL], .3);
    S.shake = Math.max(S.shake, 11);
    const top = (S.heights[BUCKET_COL] + 1) * BH;
    burst(colW(BUCKET_COL), top, 0.3, 9, COL.gold, 1.15);
    floatText('-1', colW(BUCKET_COL), top + .5, 0.3, '#ff8b7d');
    AU.sfx('bite');
    if (S.bucketHp <= 0) lose();
    else updateHud();
  }

  function updateCrab(crab, dt) {
    crab.flash = Math.max(0, crab.flash - dt);
    crab.biteAnim = Math.max(0, crab.biteAnim - dt);
    crab.biteCd = Math.max(0, crab.biteCd - dt);
    crab.bob += dt * (crab.stun > 0 ? 2 : 9);
    crab.drawH += (crab.feetH - crab.drawH) * Math.min(1, dt * 14);
    if (crab.stun > 0) {
      crab.stun -= dt;
      crab.x += crab.kb * dt;
      crab.kb *= Math.pow(.002, dt);
      return;
    }
    crab.kb = 0;

    // Stay on top of the sand that is still under the crab.
    const ownCol = Math.floor((crab.x - X0) / CELL);
    if (ownCol >= 0 && ownCol < COLS && ownCol !== BUCKET_COL && S.heights[ownCol] < crab.feetH) {
      crab.feetH = S.heights[ownCol];
    }

    const aheadX = crab.x + crab.dir * crab.half;
    const col = Math.floor((aheadX - X0) / CELL);
    const inGrid = aheadX >= X0 && aheadX < X0 + COLS * CELL && col >= 0 && col < COLS;
    if (inGrid) {
      const h = S.heights[col];
      if (col === BUCKET_COL && crab.feetH >= h - 1) {
        if (crab.biteCd <= 0) biteBucket(crab);
      } else if (h <= crab.feetH + 1) {
        crab.x += crab.dir * crab.speed * dt;
        if (crab.feetH !== h) crab.feetH = h;
      } else if (crab.biteCd <= 0) {
        biteColumn(crab, col);
      }
    } else {
      crab.x += crab.dir * crab.speed * dt;
      if (crab.feetH !== 0) crab.feetH = 0;
    }
  }

  function endNight() {
    const cleared = S.round;
    S.nights = cleared;
    if (cleared > S.best) {
      S.best = cleared;
      try { localStorage.setItem(BEST_KEY, String(S.best)); } catch (e) {}
    }
    const reward = 4 + cleared;
    S.sand += reward;
    S.round++;
    S.bucketHp = Math.min(BUCKET_HP, S.bucketHp + 1);
    S.phase = 'day';
    S.shovelCd = 0;
    S.hintT = 0;
    AU.sfx('day');
    showBanner('Night ' + cleared + ' cleared! +' + reward + ' sand');
    updateHud();
  }

  function lose() {
    if (S.over) return;
    S.over = true;
    S.phase = 'over';
    S.shake = 16;
    S.nights = S.round - 1;
    if (S.nights > S.best) {
      S.best = S.nights;
      try { localStorage.setItem(BEST_KEY, String(S.best)); } catch (e) {}
    }
    burst(colW(BUCKET_COL), (S.heights[BUCKET_COL] + .3) * BH, 0.35, 26, COL.crabBits, 1.9);
    AU.sfx('lose');
    const nights = S.nights, best = S.best;
    $('#overText').textContent = 'You kept the flag safe for ' + nights + (nights === 1 ? ' night' : ' nights') +
      '. Best: ' + best + (best === 1 ? ' night' : ' nights') + '.';
    $('#over').hidden = false;
    updateHud();
    $('#againBtn').focus({ preventScroll: true });
  }

  function swatAt(x, y) {
    if (S.phase !== 'night' || S.over || S.shovelCd > 0) return false;
    S.shovelCd = .34;
    S.swing = { x, y, t: .22 };
    let hit = null, bestD = Infinity;
    for (const crab of S.crabs) {
      if (crab.dead) continue;
      const sp = crabScreen(crab);
      const d = Math.hypot(x - sp.x, y - sp.y);
      if (d < 46 * crab.scale && d < bestD) { bestD = d; hit = crab; }
    }
    if (!hit) { AU.sfx('whiff'); return false; }
    hit.hp--;
    hit.flash = .18;
    hit.stun = .32;
    hit.kb = -hit.dir * 190;
    hit.biteCd = Math.max(hit.biteCd, .35);
    S.shake = Math.max(S.shake, 5);
    const hx = pxW(hit.x), hy = hit.drawH * BH + 0.5 * hit.scale;
    if (hit.hp <= 0) {
      hit.dead = true;
      burst(hx, hy, CRAB_Z + 0.1, 16, COL.crabBits, 1.7);
      floatText('BONK!', hx, hy + .55, CRAB_Z + .2, '#fff2c4');
      AU.sfx('pop');
    } else {
      burst(hx, hy, CRAB_Z + 0.1, 8, COL.gold, 1.2);
      floatText('BONK!', hx, hy + .55, CRAB_Z + .2, '#fff2c4');
      AU.sfx('bonk');
    }
    return true;
  }

  function update(dt) {
    S.time += dt;
    const target = S.phase === 'day' ? 0 : 1;
    S.nightAmt += (target - S.nightAmt) * Math.min(1, dt * 2.4);
    S.shake = Math.max(0, S.shake - dt * 30);
    if (S.hintT > 0) { S.hintT -= dt; if (S.hintT <= 0) updateHud(); }
    for (let c = 0; c < COLS; c++) S.colShake[c] = Math.max(0, S.colShake[c] - dt);
    S.particles = S.particles.filter((p) => {
      p.life -= dt;
      if (p.life <= 0) return false;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vy += p.grav * dt;
      if (p.y < 0.03) { p.y = 0.03; p.vy *= -.32; p.vx *= .6; p.vz *= .6; }
      return true;
    });
    S.floats = S.floats.filter((f) => { f.life -= dt; f.y += f.vy * dt; return f.life > 0; });
    if (S.swing) { S.swing.t -= dt; if (S.swing.t <= 0) S.swing = null; }
    if (S.phase === 'night' && !S.over) {
      S.shovelCd = Math.max(0, S.shovelCd - dt);
      if (S.toSpawn > 0) {
        S.spawnTimer -= dt;
        if (S.spawnTimer <= 0) { spawnCrab(); S.toSpawn--; S.spawnTimer = S.spawnEvery; }
      }
      for (const crab of S.crabs) updateCrab(crab, dt);
      S.crabs = S.crabs.filter((c) => !c.dead);
      if (S.toSpawn === 0 && S.crabs.length === 0) endNight();
    }
  }

  /* ---------- 3D renderer: WebGL setup ---------- */
  let gl = null, glOk = false, progSky = null, progLit = null, progSpr = null;
  try {
    gl = canvas.getContext('webgl', { antialias: true, alpha: false, depth: true }) ||
      canvas.getContext('experimental-webgl', { antialias: true, alpha: false, depth: true });
    glOk = !!gl;
  } catch (e) { glOk = false; }

  const SKY_VS = 'attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.999, 1.0); }';
  const SKY_FS = [
    'precision mediump float;',
    'varying vec2 vUv; uniform vec3 uTop, uMid, uBot; uniform float uNight, uTime, uAspect;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }',
    'void main(){',
    '  float y = vUv.y;',
    '  vec3 col = mix(uBot, uMid, smoothstep(0.42, 0.68, y));',
    '  col = mix(col, uTop, smoothstep(0.64, 1.0, y));',
    '  vec2 cp = vec2(vUv.x * uAspect * 2.6 + uTime * 0.012, y * 4.4);',
    '  float cl = noise(cp) * 0.6 + noise(cp * 2.4 + 4.1) * 0.3 + noise(cp * 5.1 + 1.7) * 0.1;',
    '  float band = smoothstep(0.48, 0.62, y) * (1.0 - smoothstep(0.84, 0.96, y));',
    '  float c = smoothstep(0.58, 0.70, cl) * band;',
    '  col = mix(col, mix(vec3(1.0, 0.98, 0.95), vec3(0.40, 0.48, 0.72), uNight), c * 0.62);',
    '  vec2 sp = vUv * vec2(uAspect * 95.0, 95.0);',
    '  vec2 gi = floor(sp); float rnd = hash(gi);',
    '  float star = step(0.986, rnd) * (0.5 + 0.5 * sin(uTime * (1.0 + rnd * 3.0) + rnd * 40.0));',
    '  float sd = length(fract(sp) - 0.5);',
    '  col += vec3(1.0, 0.95, 0.85) * star * (1.0 - smoothstep(0.05, 0.40, sd)) * uNight * smoothstep(0.36, 0.62, y);',
    '  vec2 suv = (vUv - vec2(0.80, 0.84)) * vec2(uAspect, 1.0); float d = length(suv);',
    '  float day = 1.0 - uNight;',
    '  col += vec3(1.0, 0.82, 0.42) * (1.0 - smoothstep(0.03, 0.22, d)) * 0.3 * day;',
    '  col = mix(col, vec3(1.0, 0.93, 0.62), (1.0 - smoothstep(0.045, 0.058, d)) * day);',
    '  col = mix(col, vec3(1.0, 0.98, 0.86), (1.0 - smoothstep(0.022, 0.04, d)) * day * 0.4);',
    '  vec2 muv = (vUv - vec2(0.78, 0.86)) * vec2(uAspect, 1.0); float md = length(muv);',
    '  col += vec3(0.6, 0.68, 0.95) * (1.0 - smoothstep(0.03, 0.26, md)) * 0.32 * uNight;',
    '  col = mix(col, vec3(0.93, 0.95, 1.0), (1.0 - smoothstep(0.05, 0.062, md)) * uNight);',
    '  float cr = length(muv - vec2(0.022, 0.016));',
    '  col = mix(col, vec3(0.80, 0.83, 0.95), (1.0 - smoothstep(0.036, 0.05, cr)) * uNight);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  const LIT_VS = [
    'attribute vec3 aPos, aNor; attribute vec4 aCol; uniform mat4 uVP;',
    'varying vec3 vNor, vWorld; varying vec4 vCol;',
    'void main(){ vNor = aNor; vWorld = aPos; vCol = aCol; gl_Position = uVP * vec4(aPos, 1.0); }'
  ].join('\n');
  const LIT_FS = [
    'precision mediump float;',
    'varying vec3 vNor, vWorld; varying vec4 vCol;',
    'uniform vec3 uLightDir, uLightCol, uAmbCol, uFogCol, uCam; uniform vec2 uFog;',
    'float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }',
    'void main(){',
    '  vec3 n = normalize(vNor);',
    '  float diff = max(dot(n, uLightDir), 0.0);',
    '  float hemi = 0.5 + 0.5 * n.y;',
    '  vec3 col = vCol.rgb * (uAmbCol * (0.7 + 0.3 * hemi) + uLightCol * diff);',
    '  float g = hash(floor(vWorld * 46.0));',
    '  col *= 0.965 + 0.07 * g;',
    '  float dist = length(vWorld - uCam);',
    '  float fog = clamp((dist - uFog.x) / (uFog.y - uFog.x), 0.0, 1.0);',
    '  col = mix(col, uFogCol, fog * 0.5);',
    '  gl_FragColor = vec4(col, vCol.a);',
    '}'
  ].join('\n');

  const SPR_VS = 'attribute vec3 aPos; attribute vec2 aUv; attribute vec4 aCol; uniform mat4 uVP; varying vec2 vUv; varying vec4 vCol; void main(){ vUv = aUv; vCol = aCol; gl_Position = uVP * vec4(aPos, 1.0); }';
  const SPR_FS = 'precision mediump float; varying vec2 vUv; varying vec4 vCol; void main(){ float a = 1.0 - smoothstep(0.2, 1.0, length(vUv)); gl_FragColor = vec4(vCol.rgb, vCol.a * a); }';

  function compileShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
    return s;
  }
  function makeProgram(vs, fs, attribs, uniforms) {
    const p = gl.createProgram();
    gl.attachShader(p, compileShader(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compileShader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    const o = { p, a: {}, u: {} };
    for (const n of attribs) o.a[n] = gl.getAttribLocation(p, n);
    for (const n of uniforms) o.u[n] = gl.getUniformLocation(p, n);
    return o;
  }
  const MAXV = 90000, MAXS = 4000;
  const VB = new Float32Array(MAXV * 10);
  const SB = new Float32Array(MAXS * 9);
  const litBuf = { b: null }, sprBuf = { b: null }, skyBuf = { b: null };
  let vi = 0, vSplit = 0, si = 0, sSplit = 0;
  if (glOk) {
    try {
      progSky = makeProgram(SKY_VS, SKY_FS, ['aPos'], ['uTop', 'uMid', 'uBot', 'uNight', 'uTime', 'uAspect']);
      progLit = makeProgram(LIT_VS, LIT_FS, ['aPos', 'aNor', 'aCol'], ['uVP', 'uLightDir', 'uLightCol', 'uAmbCol', 'uFogCol', 'uCam', 'uFog']);
      progSpr = makeProgram(SPR_VS, SPR_FS, ['aPos', 'aUv', 'aCol'], ['uVP']);
      litBuf.b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, litBuf.b); gl.bufferData(gl.ARRAY_BUFFER, VB.byteLength, gl.DYNAMIC_DRAW);
      sprBuf.b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sprBuf.b); gl.bufferData(gl.ARRAY_BUFFER, SB.byteLength, gl.DYNAMIC_DRAW);
      skyBuf.b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf.b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    } catch (e) {
      try { console.error('Sandcastle GL init failed:', e); } catch (e2) {}
      glOk = false;
    }
  }
  /* ---------- matrices and camera ---------- */
  function mat4Perspective(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function mat4LookAt(eye, target, up) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
    let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
    l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]), -(yx * eye[0] + yy * eye[1] + yz * eye[2]), -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1
    ]);
  }
  function mat4Mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  function mat4Invert(a) {
    const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3], a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11], a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12;
    const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) return null;
    det = 1 / det;
    const o = new Float32Array(16);
    o[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det; o[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det; o[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det; o[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    o[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det; o[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det; o[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det; o[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    o[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det; o[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det; o[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det; o[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    o[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det; o[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det; o[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det; o[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return o;
  }

  const cam = { vp: null, inv: null, pos: [0, 3.75, 9.9], right: [1, 0, 0], up: [0, 1, 0] };
  function computeCamera() {
    const t = S.time, sw = reduced ? 0 : 1;
    const px = Math.sin(t * 0.21) * 0.45 * sw, py = 3.75 + Math.sin(t * 0.31) * 0.09 * sw, pz = 9.9 + Math.cos(t * 0.17) * 0.2 * sw;
    cam.pos = [px, py, pz];
    let tx = 0, ty = 2.25;
    if (S.shake > .2 && !reduced) { tx += (Math.random() - .5) * S.shake * 0.02; ty += (Math.random() - .5) * S.shake * 0.02; }
    const view = mat4LookAt(cam.pos, [tx, ty, 0], [0, 1, 0]);
    const proj = mat4Perspective(40 * Math.PI / 180, W / H, 0.3, 90);
    cam.vp = mat4Mul(proj, view);
    cam.inv = mat4Invert(cam.vp);
    cam.right = [view[0], view[4], view[8]];
    cam.up = [view[1], view[5], view[9]];
  }
  function projectPoint(vp, x, y, z) {
    const cw = vp[3] * x + vp[7] * y + vp[11] * z + vp[15];
    const cx = (vp[0] * x + vp[4] * y + vp[8] * z + vp[12]) / (cw || 1e-6);
    const cy = (vp[1] * x + vp[5] * y + vp[9] * z + vp[13]) / (cw || 1e-6);
    return { x: (cx * .5 + .5) * W, y: (1 - (cy * .5 + .5)) * H, w: cw };
  }
  function crabCenter(cr) { return [pxW(cr.x), cr.drawH * BH + 0.32 * cr.scale, CRAB_Z]; }
  function crabScreen(cr) { const c = crabCenter(cr); return projectPoint(cam.vp, c[0], c[1], c[2]); }
  function screenRay(lx, ly) {
    if (!cam.inv) return null;
    const inv = cam.inv, nx = lx / W * 2 - 1, ny = 1 - ly / H * 2;
    const un = (z) => {
      const x = inv[0] * nx + inv[4] * ny + inv[8] * z + inv[12], y = inv[1] * nx + inv[5] * ny + inv[9] * z + inv[13];
      const zz = inv[2] * nx + inv[6] * ny + inv[10] * z + inv[14], w = inv[3] * nx + inv[7] * ny + inv[11] * z + inv[15];
      return [x / w, y / w, zz / w];
    };
    const a = un(-1), b = un(1);
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]) || 1;
    return { o: a, d: [d[0] / l, d[1] / l, d[2] / l] };
  }
  function colFromPointer(e) {
    const r = canvas.getBoundingClientRect();
    const lx = (e.clientX - r.left) * W / r.width, ly = (e.clientY - r.top) * H / r.height;
    const ray = screenRay(lx, ly);
    if (!ray || Math.abs(ray.d[2]) < 1e-4) return -1;
    const t = -ray.o[2] / ray.d[2];
    if (t <= 0) return -1;
    const col = Math.floor((ray.o[0] + ray.d[0] * t) / PITCH + 6);
    return col >= 0 && col < COLS ? col : -1;
  }

  /* ---------- geometry primitives (CPU batched) ---------- */
  function vt(x, y, z, nx, ny, nz, c, a) {
    if (vi >= MAXV) return;
    const o = vi * 10;
    VB[o] = x; VB[o + 1] = y; VB[o + 2] = z;
    VB[o + 3] = nx; VB[o + 4] = ny; VB[o + 5] = nz;
    VB[o + 6] = c[0]; VB[o + 7] = c[1]; VB[o + 8] = c[2]; VB[o + 9] = a === undefined ? 1 : a;
    vi++;
  }
  function quad(a, b, c, d, n, col, alpha) {
    vt(a[0], a[1], a[2], n[0], n[1], n[2], col, alpha); vt(b[0], b[1], b[2], n[0], n[1], n[2], col, alpha); vt(c[0], c[1], c[2], n[0], n[1], n[2], col, alpha);
    vt(a[0], a[1], a[2], n[0], n[1], n[2], col, alpha); vt(c[0], c[1], c[2], n[0], n[1], n[2], col, alpha); vt(d[0], d[1], d[2], n[0], n[1], n[2], col, alpha);
  }
  function box(cx, cy, cz, hx, hy, hz, col, alpha) {
    const x0 = cx - hx, x1 = cx + hx, y0 = cy - hy, y1 = cy + hy, z0 = cz - hz, z1 = cz + hz;
    quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], col, alpha);
    quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], col, alpha);
    quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], col, alpha);
    quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], col, alpha);
    quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], col, alpha);
    quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], col, alpha);
  }
  function cyl(ax, ay, az, bx, by, bz, ra, rb, col, seg, alpha, capA, capB) {
    let dx = bx - ax, dy = by - ay, dz = bz - az;
    const L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
    const ref = Math.abs(dy) < .9 ? [0, 1, 0] : [1, 0, 0];
    let ux = dy * ref[2] - dz * ref[1], uy = dz * ref[0] - dx * ref[2], uz = dx * ref[1] - dy * ref[0];
    const ul = Math.hypot(ux, uy, uz) || 1; ux /= ul; uy /= ul; uz /= ul;
    const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux;
    const ringA = [], ringB = [];
    for (let i = 0; i <= seg; i++) {
      const th = i / seg * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
      const ox = ux * c + vx * s, oy = uy * c + vy * s, oz = uz * c + vz * s;
      ringA.push([ax + ox * ra, ay + oy * ra, az + oz * ra, ox, oy, oz]);
      ringB.push([bx + ox * rb, by + oy * rb, bz + oz * rb, ox, oy, oz]);
    }
    for (let i = 0; i < seg; i++) {
      const a0 = ringA[i], a1 = ringA[i + 1], b0 = ringB[i], b1 = ringB[i + 1];
      vt(a0[0], a0[1], a0[2], a0[3], a0[4], a0[5], col, alpha); vt(a1[0], a1[1], a1[2], a1[3], a1[4], a1[5], col, alpha); vt(b1[0], b1[1], b1[2], b1[3], b1[4], b1[5], col, alpha);
      vt(a0[0], a0[1], a0[2], a0[3], a0[4], a0[5], col, alpha); vt(b1[0], b1[1], b1[2], b1[3], b1[4], b1[5], col, alpha); vt(b0[0], b0[1], b0[2], b0[3], b0[4], b0[5], col, alpha);
    }
    if (capA && ra > 0) for (let i = 0; i < seg; i++) {
      vt(ax, ay, az, -dx, -dy, -dz, col, alpha); vt(ringA[i][0], ringA[i][1], ringA[i][2], -dx, -dy, -dz, col, alpha); vt(ringA[i + 1][0], ringA[i + 1][1], ringA[i + 1][2], -dx, -dy, -dz, col, alpha);
    }
    if (capB && rb > 0) for (let i = 0; i < seg; i++) {
      vt(bx, by, bz, dx, dy, dz, col, alpha); vt(ringB[i][0], ringB[i][1], ringB[i][2], dx, dy, dz, col, alpha); vt(ringB[i + 1][0], ringB[i + 1][1], ringB[i + 1][2], dx, dy, dz, col, alpha);
    }
  }
  function sphere(cx, cy, cz, rx, ry, rz, col, seg, rings, alpha) {
    const pts = [];
    for (let j = 0; j <= rings; j++) {
      const ph = -Math.PI / 2 + j / rings * Math.PI, cp = Math.cos(ph), sp = Math.sin(ph);
      for (let i = 0; i <= seg; i++) {
        const th = i / seg * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), nx = cp * c, ny = sp, nz = cp * s;
        pts.push([cx + nx * rx, cy + ny * ry, cz + nz * rz, nx, ny, nz]);
      }
    }
    const row = seg + 1;
    for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
      const a = pts[j * row + i], b = pts[j * row + i + 1], c = pts[(j + 1) * row + i + 1], d = pts[(j + 1) * row + i];
      vt(a[0], a[1], a[2], a[3], a[4], a[5], col, alpha); vt(b[0], b[1], b[2], b[3], b[4], b[5], col, alpha); vt(c[0], c[1], c[2], c[3], c[4], c[5], col, alpha);
      vt(a[0], a[1], a[2], a[3], a[4], a[5], col, alpha); vt(c[0], c[1], c[2], c[3], c[4], c[5], col, alpha); vt(d[0], d[1], d[2], d[3], d[4], d[5], col, alpha);
    }
  }
  function sprite(cx, cy, cz, ax, ay, az, bx, by, bz, col, alpha) {
    if (si + 6 > MAXS) return;
    const Q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const q of Q) {
      const u = q[0], v = q[1], o = si * 9;
      SB[o] = cx + ax * u + bx * v; SB[o + 1] = cy + ay * u + by * v; SB[o + 2] = cz + az * u + bz * v;
      SB[o + 3] = u; SB[o + 4] = v;
      SB[o + 5] = col[0]; SB[o + 6] = col[1]; SB[o + 7] = col[2]; SB[o + 8] = alpha;
      si++;
    }
  }

  /* ---------- scene ---------- */
  function gh(x, z) {
    if (z >= 0) {
      const k = clamp((z - 1.3) / 1.6, 0, 1);
      return k * (0.05 * Math.sin(x * .9 + z * .5) + 0.03 * Math.sin(x * 1.7 - z * .8 + 1.2));
    }
    return z * 0.17;
  }
  function buildScene() {
    const n = S.nightAmt, t = S.time;
    vi = 0; si = 0;
    const sandC = mixc(COL.sandD, COL.sandN, n), wetC = mixc(COL.wetD, COL.wetN, n);
    const seaC = mixc(COL.seaD, COL.seaN, n), deepC = mixc(COL.deepD, COL.deepN, n), foamC = mixc(COL.foamD, COL.foamN, n);

    /* beach: dune grid, wet sand near the waterline moves with the tide */
    const GS = 0.75;
    const gp3 = (x, z) => {
      const y = gh(x, z), e = 0.2;
      const nx = -(gh(x + e, z) - gh(x - e, z)) / (2 * e), nz = -(gh(x, z + e) - gh(x, z - e)) / (2 * e);
      const l = Math.hypot(nx, 1, nz);
      return [x, y, z, nx / l, 1 / l, nz / l];
    };
    const gc = (x, z) => {
      const wet = clamp((-z + 0.35 + Math.sin(t * 0.9 + x * .35) * 0.16) / 1.5, 0, 1);
      const v = 0.93 + 0.13 * hash2(x * 3.7, z * 2.9);
      const c = mixc(sandC, wetC, wet);
      return [c[0] * v, c[1] * v, c[2] * v];
    };
    for (let iz = 0; iz < 20; iz++) for (let ix = 0; ix < 40; ix++) {
      const x0 = -15 + ix * GS, x1 = x0 + GS, z0 = -2.7 + iz * GS, z1 = z0 + GS;
      const A = gp3(x0, z0), B = gp3(x1, z0), C = gp3(x1, z1), D = gp3(x0, z1);
      const cA = gc(x0, z0), cB = gc(x1, z0), cC = gc(x1, z1), cD = gc(x0, z1);
      vt(A[0], A[1], A[2], A[3], A[4], A[5], cA, 1); vt(B[0], B[1], B[2], B[3], B[4], B[5], cB, 1); vt(C[0], C[1], C[2], C[3], C[4], C[5], cC, 1);
      vt(A[0], A[1], A[2], A[3], A[4], A[5], cA, 1); vt(C[0], C[1], C[2], C[3], C[4], C[5], cC, 1); vt(D[0], D[1], D[2], D[3], D[4], D[5], cD, 1);
    }

    /* sea: grid with moving waves, lighter near the shore */
    const WN = 18;
    const wz = (j) => -1.15 + (-46 + 1.15) * (j / WN);
    const wp = (x, z) => {
      const w = Math.sin(x * .9 + t * 1.7 + z * .4) * 0.03 + Math.sin(z * .8 - t * 1.3 + x * .2) * 0.025;
      const shore = clamp((z + 4.2) / 3.2, 0, 1), dep = clamp((-z - 2) / 22, 0, 1);
      let c = mixc(seaC, deepC, dep);
      const glint = (Math.max(0, Math.sin(x * 1.1 + z * 1.7 + t * 1.9)) * 0.14 + Math.max(0, Math.sin(x * 2.3 - z * 1.1 - t * 1.4)) * 0.08) * (1 - n * .6);
      c = mixc(c, foamC, Math.min(1, glint + shore * .55));
      return [x, -0.2 + w, z, c];
    };
    for (let i = 0; i < 32; i++) for (let j = 0; j < WN; j++) {
      const x0 = -32 + i * 2, x1 = x0 + 2, z0 = wz(j), z1 = wz(j + 1);
      const A = wp(x0, z0), B = wp(x1, z0), C = wp(x1, z1), D = wp(x0, z1);
      vt(A[0], A[1], A[2], 0, 1, 0, A[3], 1); vt(B[0], B[1], B[2], 0, 1, 0, B[3], 1); vt(C[0], C[1], C[2], 0, 1, 0, C[3], 1);
      vt(A[0], A[1], A[2], 0, 1, 0, A[3], 1); vt(C[0], C[1], C[2], 0, 1, 0, C[3], 1); vt(D[0], D[1], D[2], 0, 1, 0, D[3], 1);
    }

    /* sandcastle: stacked boxes, one per column and row */
    const blkA = mixc(COL.blkAD, COL.blkAN, n), blkB = mixc(COL.blkBD, COL.blkBN, n);
    for (let c = 0; c < COLS; c++) {
      const h = S.heights[c];
      if (h <= 0) continue;
      const sh = S.colShake[c] > 0 ? Math.sin(S.colShake[c] * 70) * S.colShake[c] * 0.12 : 0;
      const cx = colW(c) + sh;
      for (let r = 0; r < h; r++) {
        const v = 0.94 + 0.12 * hash2(c * 3.1 + .3, r * 5.7 + 1.1);
        const base = (c + r) % 2 ? blkA : blkB;
        const jx = (hash2(c * 2.3 + 1.7, r * 4.1) - .5) * 0.03;
        const jz = (hash2(c * 1.9 + r, 7.7) - .5) * 0.03;
        box(cx + jx, (r + .5) * BH, jz, BW_2, BH / 2 - 0.012, BD_2, [base[0] * v, base[1] * v, base[2] * v], 1);
      }
    }

    /* bucket and flag, tilted a little when a crab bites it */
    const bX = colW(BUCKET_COL), bY = S.heights[BUCKET_COL] * BH;
    const wob = S.colShake[BUCKET_COL] > 0 ? Math.sin(S.colShake[BUCKET_COL] * 42) * S.colShake[BUCKET_COL] * 0.55 : 0;
    const sa = Math.sin(wob), ca = Math.cos(wob);
    const up = [-sa, ca, 0], hd = [ca, sa, 0];
    const bp = (lx, ly) => [bX + hd[0] * lx + up[0] * ly, bY + hd[1] * lx + up[1] * ly, 0];
    const buckC = mixc(COL.bucketD, COL.bucketN, n), rimC = mixc(COL.rimD, COL.rimN, n), inC = mixc(COL.bucketInD, COL.bucketInN, n);
    const poleC = mixc(COL.poleD, COL.poleN, n);
    const p0 = bp(0, 0.01), p1 = bp(0, 0.5), p2 = bp(0, 0.535), pTop = bp(0, 1.47);
    cyl(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], 0.215, 0.27, buckC, 18, 1, false, false);
    const inA = bp(0, 0.47), inB = bp(0, 0.5);
    cyl(inA[0], inA[1], inA[2], inB[0], inB[1], inB[2], 0.252, 0.252, inC, 18, 1, false, true);
    cyl(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], 0.285, 0.285, rimC, 18, 1, true, true);
    if (S.bucketHp <= 2) {
      const ck = (lx, ly, hx, hy) => { const q = bp(lx, ly); box(q[0], q[1], 0.238, hx, hy, 0.02, inC, 1); };
      ck(-0.04, 0.3, 0.017, 0.08); ck(0.04, 0.21, 0.015, 0.055);
      if (S.bucketHp === 1) { ck(-0.07, 0.14, 0.016, 0.065); ck(0.09, 0.38, 0.015, 0.05); }
    }
    cyl(p2[0], p2[1], p2[2], pTop[0], pTop[1], pTop[2], 0.022, 0.02, poleC, 6, 1, false, false);
    sphere(pTop[0], pTop[1], pTop[2], 0.045, 0.045, 0.045, mixc(COL.flagD, COL.flagN, n), 7, 5, 1);
    const fBase = 1.4, fu = 14, fv = 6, FL = 0.7, FH = 0.38;
    const flagC = mixc(COL.flagD, COL.flagN, n), flagHi = mixc(COL.flagHiD, COL.flagHiN, n);
    const wave = reduced ? 0.35 : 1;
    const fp = (iu, iv) => {
      const u = iu / fu, v = iv / fv, lx0 = 0.02 + u * FL, ly0 = fBase - v * FH;
      const wv = Math.sin(u * 5.2 - t * 7.5 + v * 1.3) * 0.085 * u * wave;
      return [bX + hd[0] * lx0 + up[0] * ly0, bY + hd[1] * lx0 + up[1] * ly0, wv];
    };
    for (let iu = 0; iu < fu; iu++) for (let iv = 0; iv < fv; iv++) {
      const a = fp(iu, iv), b = fp(iu + 1, iv), c = fp(iu + 1, iv + 1), d = fp(iu, iv + 1);
      const fc = iv === 0 ? flagHi : flagC;
      quad(a, b, c, d, [0, 0, 1], fc, 1);
      quad(d, c, b, a, [0, 0, -1], fc, 1);
    }

    /* soft ground shadows (sprites, drawn after the solid scene) */
    const shFlat = (x, y, z, hx, hz, a) => sprite(x, y, z, hx, 0, 0, 0, 0, hz, COL.shadow, a);
    shFlat(0, 0.015, 0.42, 3.9, 0.9, 0.2);
    for (const cr of S.crabs) shFlat(pxW(cr.x), cr.drawH * BH + 0.014, CRAB_Z, 0.54 * cr.scale, 0.27 * cr.scale, 0.32);
    sSplit = si;
    /* crabs: body, claws, legs, eyes, built from simple 3D shapes */
    for (const cr of S.crabs) {
      const s = cr.scale, bx = pxW(cr.x), fz = CRAB_Z;
      const feetY = cr.drawH * BH;
      const bob = cr.stun > 0 ? 0 : Math.sin(cr.bob) * 0.03;
      const lunge = cr.biteAnim > 0 ? 0.05 * (cr.biteAnim / .25) : 0;
      const bodyY = feetY + (0.33 + lunge) * s + bob;
      const flash = cr.flash > 0;
      const bodyC = flash ? [1, .96, .9] : mixc(cr.big ? COL.bigD : COL.crabD, cr.big ? COL.bigN : COL.crabN, n);
      const darkC = flash ? [.94, .84, .78] : mixc(cr.big ? COL.bigDarkD : COL.crabDarkD, cr.big ? COL.bigDarkN : COL.crabDarkN, n);
      for (let side = -1; side <= 1; side += 2) {
        for (let i = 0; i < 3; i++) {
          const wig = cr.stun > 0 ? 0 : Math.max(0, Math.sin(cr.bob + i * 1.3 + side)) * 0.03;
          const hx = bx + side * (0.14 + i * 0.1) * s, hz = fz - 0.04 + (i - 1) * 0.1 * s;
          const ex = bx + side * (0.36 + i * 0.12) * s, ez = fz + 0.16 + (i - 1) * 0.14 * s;
          cyl(hx, bodyY - 0.04 * s, hz, ex, feetY + 0.02 + wig, ez, 0.05 * s, 0.032 * s, darkC, 5, 1, false, false);
        }
      }
      sphere(bx, bodyY, fz, 0.46 * s, 0.27 * s, 0.34 * s, bodyC, 12, 8, 1);
      const raise = cr.biteAnim > 0 ? 0.2 * (cr.biteAnim / .25) : 0;
      for (let side = -1; side <= 1; side += 2) {
        const cx = bx + side * 0.52 * s, cy = bodyY + (0.08 + raise) * s, cz = fz + 0.3 * s;
        cyl(bx + side * 0.28 * s, bodyY - 0.02 * s, fz + 0.16 * s, cx, cy, cz, 0.075 * s, 0.085 * s, darkC, 6, 1, false, false);
        sphere(cx, cy, cz, 0.16 * s, 0.13 * s, 0.13 * s, bodyC, 8, 5, 1);
        cyl(cx, cy + 0.05 * s, cz + 0.03 * s, cx + side * 0.06 * s, cy + 0.24 * s, cz + 0.05 * s, 0.06 * s, 0.015 * s, darkC, 5, 1, false, false);
        cyl(cx + side * 0.1 * s, cy - 0.02 * s, cz + 0.04 * s, cx + side * 0.19 * s, cy + 0.15 * s, cz + 0.06 * s, 0.05 * s, 0.015 * s, darkC, 5, 1, false, false);
      }
      for (let side = -1; side <= 1; side += 2) {
        const ex = bx + side * 0.15 * s, ey = bodyY + 0.4 * s, ez = fz + 0.2 * s;
        cyl(bx + side * 0.12 * s, bodyY + 0.2 * s, fz + 0.14 * s, ex, ey, ez, 0.04 * s, 0.035 * s, darkC, 5, 1, false, false);
        sphere(ex, ey + 0.045 * s, ez, 0.08 * s, 0.09 * s, 0.075 * s, COL.eye, 6, 4, 1);
        sphere(ex + side * 0.012 * s, ey + 0.05 * s, ez + 0.058 * s, 0.036 * s, 0.042 * s, 0.03 * s, COL.ink, 5, 3, 1);
      }
      if (cr.big) {
        for (let k = -1; k <= 1; k++) cyl(bx + k * 0.16 * s, bodyY + 0.22 * s, fz - 0.04, bx + k * 0.16 * s, bodyY + 0.42 * s, fz - 0.08, 0.055 * s, 0.004, darkC, 5, 1, false, false);
      }
    }

    /* translucent additions: foam at the shore and the ghost block on hover */
    vSplit = vi;
    for (let i = 0; i < 36; i++) {
      const xa = -13.5 + i * 0.75, xb = xa + 0.75;
      const za = -1.0 + 0.22 * Math.sin(xa * .6 + t * 1.3) + 0.08 * Math.sin(xa * 1.7 - t * 2.1);
      const zb = -1.0 + 0.22 * Math.sin(xb * .6 + t * 1.3) + 0.08 * Math.sin(xb * 1.7 - t * 2.1);
      const wa = 0.17 + 0.05 * Math.sin(xa * .9 - t * 1.6), wb = 0.17 + 0.05 * Math.sin(xb * .9 - t * 1.6);
      const al = 0.6 + 0.2 * Math.sin(xa * .5 + t * 1.1);
      quad([xa, -0.16, za - wa], [xb, -0.16, zb - wb], [xb, -0.16, zb + wb], [xa, -0.16, za + wa], [0, 1, 0], foamC, al);
    }
    if (S.phase === 'day' && !S.over && hoverCol >= 0 && S.heights[hoverCol] < MAXH && S.sand > 0) {
      const h = S.heights[hoverCol], pulse = 0.15 + 0.1 * Math.sin(t * 6);
      box(colW(hoverCol), (h + .5) * BH, 0, BW_2 * 0.97, BH / 2 - 0.02, BD_2 * 0.97, [1, 1, 1], pulse);
    }

    /* dust and sparks as camera-facing sprites */
    const dim = 1 - 0.4 * n;
    for (const p of S.particles) {
      const a = clamp(p.life / p.max, 0, 1) * 0.95, sz = p.size * (0.7 + 0.5 * a);
      const pc = [p.color[0] * dim, p.color[1] * dim, p.color[2] * dim];
      sprite(p.x, p.y, p.z, cam.right[0] * sz, cam.right[1] * sz, cam.right[2] * sz, cam.up[0] * sz, cam.up[1] * sz, cam.up[2] * sz, pc, a);
    }
  }

  function drawFx() {
    fctx.clearRect(0, 0, W, H);
    if (S.swing) {
      const a = Math.max(0, S.swing.t / .22);
      fctx.save();
      fctx.globalAlpha = a;
      fctx.strokeStyle = '#fff7dd';
      fctx.lineWidth = 4;
      fctx.lineCap = 'round';
      fctx.beginPath(); fctx.arc(S.swing.x, S.swing.y, 14 + (1 - a) * 22, 0, Math.PI * 2); fctx.stroke();
      fctx.restore();
    }
    if (S.floats.length && cam.vp) {
      fctx.textAlign = 'center';
      fctx.font = '800 17px "Segoe UI", sans-serif';
      fctx.lineJoin = 'round';
      for (const f of S.floats) {
        const p = projectPoint(cam.vp, f.x, f.y, f.z);
        if (p.w <= 0) continue;
        fctx.globalAlpha = Math.max(0, Math.min(1, f.life / f.max * 2));
        fctx.lineWidth = 4;
        fctx.strokeStyle = 'rgba(24, 22, 30, .6)';
        fctx.strokeText(f.text, p.x, p.y);
        fctx.fillStyle = f.color;
        fctx.fillText(f.text, p.x, p.y);
      }
      fctx.globalAlpha = 1;
    }
  }
  /* ---------- render ---------- */
  function render() {
    if (!glOk) { computeCamera(); drawFx(); return; }
    computeCamera();
    buildScene();
    const n = S.nightAmt;
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.CULL_FACE);

    /* sky and backdrop */
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND);
    for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i);
    gl.useProgram(progSky.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, skyBuf.b);
    gl.enableVertexAttribArray(progSky.a.aPos);
    gl.vertexAttribPointer(progSky.a.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(progSky.u.uTop, mixc(COL.skyTopD, COL.skyTopN, n));
    gl.uniform3fv(progSky.u.uMid, mixc(COL.skyMidD, COL.skyMidN, n));
    gl.uniform3fv(progSky.u.uBot, mixc(COL.skyBotD, COL.skyBotN, n));
    gl.uniform1f(progSky.u.uNight, n);
    gl.uniform1f(progSky.u.uTime, reduced ? 0 : S.time);
    gl.uniform1f(progSky.u.uAspect, W / H);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    /* solid scene */
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
    for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i);
    gl.bindBuffer(gl.ARRAY_BUFFER, litBuf.b);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, VB.subarray(0, vi * 10));
    gl.useProgram(progLit.p);
    gl.enableVertexAttribArray(progLit.a.aPos); gl.vertexAttribPointer(progLit.a.aPos, 3, gl.FLOAT, false, 40, 0);
    gl.enableVertexAttribArray(progLit.a.aNor); gl.vertexAttribPointer(progLit.a.aNor, 3, gl.FLOAT, false, 40, 12);
    gl.enableVertexAttribArray(progLit.a.aCol); gl.vertexAttribPointer(progLit.a.aCol, 4, gl.FLOAT, false, 40, 24);
    gl.uniformMatrix4fv(progLit.u.uVP, false, cam.vp);
    const ld = n < .5 ? [0.42, 0.76, 0.5] : [-0.3, 0.78, 0.48], ll = Math.hypot(ld[0], ld[1], ld[2]);
    gl.uniform3f(progLit.u.uLightDir, ld[0] / ll, ld[1] / ll, ld[2] / ll);
    gl.uniform3fv(progLit.u.uLightCol, mixc(COL.lightD, COL.lightN, n));
    gl.uniform3fv(progLit.u.uAmbCol, mixc(COL.ambD, COL.ambN, n));
    gl.uniform3fv(progLit.u.uFogCol, mixc(COL.skyBotD, COL.skyBotN, n));
    gl.uniform3fv(progLit.u.uCam, cam.pos);
    gl.uniform2f(progLit.u.uFog, 16, 54);
    gl.drawArrays(gl.TRIANGLES, 0, vSplit);
    if (vi > vSplit) {
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      gl.drawArrays(gl.TRIANGLES, vSplit, vi - vSplit);
      gl.depthMask(true); gl.disable(gl.BLEND);
    }

    /* ground shadows, then dust sprites */
    if (si > 0) {
      for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i);
      gl.bindBuffer(gl.ARRAY_BUFFER, sprBuf.b);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, SB.subarray(0, si * 9));
      gl.useProgram(progSpr.p);
      gl.enableVertexAttribArray(progSpr.a.aPos); gl.vertexAttribPointer(progSpr.a.aPos, 3, gl.FLOAT, false, 36, 0);
      gl.enableVertexAttribArray(progSpr.a.aUv); gl.vertexAttribPointer(progSpr.a.aUv, 2, gl.FLOAT, false, 36, 12);
      gl.enableVertexAttribArray(progSpr.a.aCol); gl.vertexAttribPointer(progSpr.a.aCol, 4, gl.FLOAT, false, 36, 20);
      gl.uniformMatrix4fv(progSpr.u.uVP, false, cam.vp);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      gl.drawArrays(gl.TRIANGLES, 0, sSplit);
      if (si > sSplit) gl.drawArrays(gl.TRIANGLES, sSplit, si - sSplit);
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    drawFx();
  }

  /* ---------- input ---------- */
  function logical(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (!glOk) return;
    AU.init();
    if (S.phase === 'day') {
      const col = colFromPointer(e);
      if (col >= 0) placeBlock(col);
    } else if (S.phase === 'night') {
      const p = logical(e);
      swatAt(p.x, p.y);
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!glOk || S.phase !== 'day') { hoverCol = -1; return; }
    hoverCol = colFromPointer(e);
  });
  canvas.addEventListener('pointerleave', () => { hoverCol = -1; });

  $('#startBtn').addEventListener('click', () => { if (!glOk) return; AU.init(); startNight(); });
  $('#muteBtn').addEventListener('click', () => {
    S.muted = !S.muted;
    try { localStorage.setItem(MUTE_KEY, S.muted ? '1' : '0'); } catch (e) {}
    AU.init();
    AU.setMuted(S.muted);
    updateHud();
  });
  $('#againBtn').addEventListener('click', () => { AU.init(); reset(); });
  addEventListener('keydown', (e) => {
    if (e.code !== 'Space' && e.code !== 'Enter') return;
    const tag = e.target && e.target.tagName;
    if (tag === 'BUTTON' || tag === 'A') return;
    if (glOk && S.phase === 'day' && !S.over) { e.preventDefault(); AU.init(); startNight(); }
  });

  /* ---------- main loop ---------- */
  let last = 0;
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, last ? (ts - last) / 1000 : 0);
    last = ts;
    update(dt);
    render();
  }

  window.__sand = {
    state: S, update, reset, startNight, placeBlock, swatAt, crabScreen,
    project: (x, y, z) => projectPoint(cam.vp, x, y, z),
    colW, pxW, glOk: () => glOk,
    layout: { PITCH, BH, BUCKET_COL, COLS }
  };
  computeCamera();
  reset();
  requestAnimationFrame(frame);
})();
</script>
