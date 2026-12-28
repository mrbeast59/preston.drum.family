---
layout: game
short_title: " "
title: "Reverse Hide and Seek"
permalink: /hide-and-seek/
---

<style>
  :root { --ink: #f6f2ff; --muted: #bdb4dc; --line: rgba(255, 255, 255, .18); --accent: #9a88ff; --accent-ink: #1a1140; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { margin: 0; height: 100%; }
  body {
    min-height: 100vh; min-height: 100dvh;
    display: grid; place-items: center;
    overflow: hidden;
    color: var(--ink);
    background: radial-gradient(120% 90% at 50% 0%, #2b2a5c 0%, #171632 54%, #0b0a18 100%);
    font-family: "Segoe UI", "Trebuchet MS", system-ui, sans-serif;
    user-select: none; -webkit-user-select: none;
  }
  .stage {
    position: relative;
    width: min(1120px, 100vw, calc(100dvh * 1.6));
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #141327;
    box-shadow: 0 30px 80px rgba(0, 0, 0, .55);
    touch-action: manipulation;
  }
  @media (min-width: 1160px) and (min-height: 740px) {
    .stage { border-radius: 18px; }
  }
  #game { display: block; width: 100%; height: 100%; touch-action: none; cursor: pointer; }
  .hud { position: absolute; inset: 0; pointer-events: none; font-size: clamp(10px, 1.2vw, 13px); }
  .timerbar { position: absolute; top: 0; left: 0; right: 0; height: 4px; background: rgba(255, 255, 255, .09); }
  .timerbar i { display: block; height: 100%; width: 100%; background: linear-gradient(90deg, #8f7bff, #c9bfff); }
  .timerbar.low i { background: linear-gradient(90deg, #ff7a5c, #ffb199); }
  .hud-top {
    position: absolute; top: 4px; left: 0; right: 0;
    display: flex; align-items: center; gap: clamp(4px, .7vw, 8px);
    padding: clamp(7px, 1.1vw, 12px);
  }
  .gap { flex: 1; }
  .pill {
    display: inline-flex; align-items: center; gap: 5px;
    padding: clamp(4px, .6vw, 7px) clamp(8px, 1vw, 12px);
    color: var(--ink);
    background: rgba(12, 11, 30, .68);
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
  #timePill { font-variant-numeric: tabular-nums; min-width: 3.1em; justify-content: center; }
  #timePill.low { color: #ffb199; border-color: rgba(255, 122, 92, .55); }
  .found { gap: 4px; }
  .dot {
    width: .72em; height: .72em; border-radius: 50%;
    background: rgba(255, 255, 255, .18);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .25);
  }
  .dot.on { box-shadow: 0 0 0 1px rgba(255, 255, 255, .5), 0 0 10px rgba(255, 255, 255, .3); }
  .hud-bottom {
    position: absolute; left: 0; right: 0; bottom: clamp(7px, 1.1vw, 12px);
    display: flex; justify-content: center;
    padding: 0 10px;
  }
  .hint {
    max-width: min(520px, 66%);
    margin: 0; padding: clamp(4px, .6vw, 6px) clamp(9px, 1.2vw, 14px);
    color: #f2edff; background: rgba(10, 9, 24, .6);
    border: 1px solid rgba(255, 255, 255, .1); border-radius: 10px;
    font-size: clamp(10px, 1.1vw, 12.5px); line-height: 1.4; text-align: center;
    backdrop-filter: blur(6px);
  }
  @media (hover: none) and (pointer: coarse) {
    .hint { display: none; }
  }
  .tag-btn {
    position: absolute; right: clamp(10px, 1.6vw, 18px); bottom: clamp(34px, 5.4vw, 52px);
    pointer-events: auto;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    width: clamp(58px, 8.4vw, 80px); height: clamp(58px, 8.4vw, 80px);
    padding: 0;
    color: #fff;
    background: radial-gradient(circle at 35% 28%, #b3a6ff, #7c6cf0 58%, #5b4bd0);
    border: 2px solid rgba(255, 255, 255, .55);
    border-radius: 50%;
    box-shadow: 0 4px 0 #43369e, 0 12px 26px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 255, 255, .4);
    cursor: pointer;
    font: inherit;
    transition: transform .1s, filter .15s;
  }
  .tag-btn b { font-size: clamp(12px, 1.5vw, 16px); font-weight: 900; letter-spacing: .03em; line-height: 1; }
  .tag-btn span { margin-top: 2px; font-size: clamp(7px, .82vw, 9px); font-weight: 700; letter-spacing: .12em; text-transform: uppercase; opacity: .85; }
  .tag-btn:hover, .tag-btn:focus-visible { filter: brightness(1.08); outline: 2px solid #fff; outline-offset: 3px; }
  .tag-btn:active { transform: translateY(2px); box-shadow: 0 2px 0 #43369e; }
  .tag-btn.cool { filter: saturate(.35) brightness(.78); }
  .banner {
    position: absolute; left: 50%; top: 22%;
    width: max-content; max-width: 88%; padding: 0 10px;
    opacity: 0; transform: translate(-50%, -8px) scale(.97);
    transition: opacity .2s ease, transform .2s ease;
    color: #fff8ff; font-size: clamp(20px, 3.4vw, 38px); font-weight: 900; letter-spacing: -.01em; line-height: 1.1;
    text-align: center; text-shadow: 0 3px 0 rgba(20, 12, 48, .45), 0 8px 24px rgba(0, 0, 0, .4);
    pointer-events: none;
  }
  .banner.on { opacity: 1; transform: translate(-50%, 0) scale(1); }
  .over {
    position: absolute; inset: 0; display: grid; place-items: center;
    padding: 16px; background: rgba(8, 7, 20, .76); backdrop-filter: blur(5px);
    pointer-events: auto;
  }
  .over-card {
    width: min(480px, 100%);
    padding: clamp(18px, 3.2vw, 32px) clamp(16px, 2.6vw, 28px);
    text-align: center;
    background: linear-gradient(170deg, #2a2652, #161430);
    border: 1px solid var(--line); border-radius: 16px;
    box-shadow: 0 26px 70px rgba(0, 0, 0, .55), inset 0 1px 0 rgba(255, 255, 255, .08);
  }
  .over-kicker { margin: 0; color: var(--accent); font-size: clamp(9px, 1vw, 11px); font-weight: 800; letter-spacing: .2em; text-transform: uppercase; }
  .over-card h1 { margin: 8px 0 0; font-size: clamp(24px, 3.6vw, 36px); font-weight: 900; letter-spacing: -.025em; line-height: 1.02; }
  .over-text { margin: 10px 0 0; color: #d3ccea; font-size: clamp(11px, 1.2vw, 13.5px); line-height: 1.55; }
  .over-keys { margin: 10px 0 0; color: #a79fc6; font-size: clamp(9.5px, 1.05vw, 11.5px); line-height: 1.5; }
  .cta {
    pointer-events: auto;
    margin-top: 18px;
    padding: clamp(9px, 1.1vw, 13px) clamp(20px, 2.6vw, 32px);
    color: var(--accent-ink);
    background: linear-gradient(180deg, #d3caff, #9a88ff 62%, #7c6cf0);
    border: 0; border-radius: 999px;
    box-shadow: 0 3px 0 #43369e, 0 10px 24px rgba(0, 0, 0, .36), inset 0 1px 0 rgba(255, 255, 255, .5);
    cursor: pointer;
    font: inherit; font-size: clamp(12px, 1.35vw, 15px); font-weight: 800; letter-spacing: .04em;
    transition: transform .12s, filter .12s;
  }
  .cta:hover, .cta:focus-visible { filter: brightness(1.06); transform: translateY(-1px); outline: 2px solid #fff; outline-offset: 3px; }
  .cta:active { transform: translateY(1px); box-shadow: 0 1px 0 #43369e; }
  @media (prefers-reduced-motion: reduce) {
    .banner, .cta, .tag-btn { transition: none; }
  }
</style>

<main class="stage">
  <canvas id="game" width="960" height="600" aria-label="Reverse Hide and Seek. A top-down living room. You are the seeker. Five invisible hiders move around the room and leave footstep puffs, wobble props and make sounds. Walk into them or use Tag to catch them before the timer runs out."></canvas>
  <div class="hud">
    <div class="timerbar" id="timerbar"><i id="timerFill"></i></div>
    <div class="hud-top">
      <a class="pill link" href="{{ '/games/' | relative_url }}">← All games</a>
      <span class="pill" id="timePill">60s</span>
      <span class="pill found" id="foundPill" aria-live="polite"><span class="found-label">Found</span><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i></span>
      <span class="gap"></span>
      <button class="pill icon" id="retryBtn" type="button" aria-label="Restart round" title="Restart round (R)">↻</button>
      <button class="pill icon" id="muteBtn" type="button" aria-label="Mute sound" aria-pressed="false">🔊</button>
    </div>
    <div class="hud-bottom">
      <p class="hint">Follow the footstep puffs. Walk into a hider or press Tag. Space tags too.</p>
    </div>
    <button class="tag-btn" id="tagBtn" type="button" aria-label="Tag: catch a nearby hider"><b>Tag</b><span>Space</span></button>
    <div class="banner" id="banner" role="status" aria-live="polite"></div>
    <div class="over" id="over">
      <div class="over-card">
        <p class="over-kicker" id="overKicker">Invisible hiders</p>
        <h1 id="overTitle">Reverse Hide and Seek</h1>
        <p class="over-text" id="overText">You are the seeker. Five hiders are in the room, but you cannot see them. Watch for footstep puffs, listen for steps, and notice props that wobble. Walk into a hider or press Tag to catch them. Catch all five in 60 seconds.</p>
        <p class="over-keys" id="overKeys">WASD or arrows move · Space tags · Touch: hold the floor to walk, tap Tag</p>
        <button class="cta" id="overBtn" type="button">Start seeking</button>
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

  /* ---------- world ---------- */
  const W = 960, H = 600, ROUND_TIME = 60, HIDER_COUNT = 5;
  const B = { x1: 68, y1: 100, x2: 892, y2: 540 };
  const OBSTACLES = [
    { k: 'sofa', x: 118, y: 150, w: 226, h: 86 },
    { k: 'table', x: 176, y: 276, w: 130, h: 74 },
    { k: 'shelf', x: 660, y: 100, w: 228, h: 44 },
    { k: 'dining', x: 640, y: 372, w: 186, h: 104 },
    { k: 'counter', x: 842, y: 168, w: 54, h: 118 },
    { k: 'armchair', x: 100, y: 466, w: 92, h: 70 }
  ];
  const PROPS = [
    { k: 'plant', x: 520, y: 122, wob: 0, wobT: 0, cd: 0 },
    { k: 'vase', x: 476, y: 322, wob: 0, wobT: 0, cd: 0 },
    { k: 'duck', x: 520, y: 500, wob: 0, wobT: 0, cd: 0 },
    { k: 'lamp', x: 860, y: 468, wob: 0, wobT: 0, cd: 0 },
    { k: 'books', x: 392, y: 190, wob: 0, wobT: 0, cd: 0 },
    { k: 'bin', x: 770, y: 316, wob: 0, wobT: 0, cd: 0 }
  ];
  const HUES = ['#ff9a6c', '#63c7ff', '#ffd166', '#9be27a', '#f58bd8'];
  const MUTE_KEY = 'hide-and-seek.mute.v1', BEST_KEY = 'hide-and-seek.best.v1';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);

  const player = { x: 480, y: 506, r: 13, fx: 0, fy: -1, moving: false, walk: 0 };
  const keys = new Set();
  const pointer = { x: 0, y: 0, active: false };
  let hiders = [];
  let puffs = [];        // footstep marks and prop rings
  let reveals = [];      // caught hiders showing briefly
  let sparks = [];       // small confetti
  let tagFx = null;
  let tagCd = 0;
  let mode = 'menu';     // menu | play | won | lost
  let modeT = 0;
  let clock = 0;
  let foundCount = 0;
  let lastTickSec = -1;
  const S = { timeLeft: ROUND_TIME, best: 0, muted: false };
  let dots = [];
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
        this.master.gain.value = S.muted ? 0 : .55;
        this.master.connect(this.ctx.destination);
        const len = Math.floor(this.ctx.sampleRate * .4), buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        this.noiseBuf = buf;
      } catch (e) { this.ctx = null; }
    },
    setMuted(m) { if (this.master) this.master.gain.value = m ? 0 : .55; },
    out(node, pan) {
      const c = this.ctx;
      if (c.createStereoPanner && pan) {
        const p = c.createStereoPanner();
        p.pan.value = clamp(pan, -1, 1);
        node.connect(p);
        p.connect(this.master);
      } else {
        node.connect(this.master);
      }
    },
    tone(type, f1, f2, dur, vol, pan, delay) {
      if (!this.ctx || S.muted || vol <= .001) return;
      const c = this.ctx, t = c.currentTime + (delay || 0), o = c.createOscillator(), g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t);
      if (f2 && f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + .012);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g);
      this.out(g, pan || 0);
      o.start(t);
      o.stop(t + dur + .03);
    },
    noise(dur, vol, freq, pan, delay) {
      if (!this.ctx || S.muted || vol <= .001 || !this.noiseBuf) return;
      const c = this.ctx, t = c.currentTime + (delay || 0), src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = this.noiseBuf;
      f.type = 'lowpass';
      f.frequency.value = freq;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      src.connect(f); f.connect(g);
      this.out(g, pan || 0);
      src.start(t, Math.random() * .2);
      src.stop(t + dur + .03);
    },
    sfx(name, sub, vol, pan) {
      const v = vol == null ? 1 : vol, p = pan || 0;
      if (name === 'step') {
        this.noise(.04, .1 * v, 1100, p);
        this.tone('triangle', 150, 90, .06, .12 * v, p);
      } else if (name === 'prop') {
        if (sub === 'plant') this.noise(.16, .3 * v, 2600, p);
        else if (sub === 'vase') { this.tone('triangle', 1250, 980, .16, .22 * v, p); this.noise(.04, .12 * v, 4200, p); }
        else if (sub === 'duck') { this.tone('square', 680, 1080, .14, .13 * v, p); this.tone('square', 1080, 820, .12, .1 * v, p, .12); }
        else if (sub === 'lamp') { this.tone('sawtooth', 240, 170, .12, .11 * v, p); this.noise(.06, .16 * v, 900, p); }
        else if (sub === 'books') { this.noise(.1, .26 * v, 420, p); this.tone('triangle', 150, 90, .1, .14 * v, p); }
        else if (sub === 'bin') { this.tone('triangle', 560, 420, .2, .16 * v, p); this.noise(.05, .1 * v, 1800, p); }
      } else if (name === 'tag') {
        this.noise(.16, .16, 1800, 0);
        this.tone('sine', 300, 520, .12, .1, 0);
      } else if (name === 'catch') {
        this.tone('triangle', 660, 660, .1, .2, p);
        this.tone('triangle', 880, 880, .16, .2, p, .08);
      } else if (name === 'tick') {
        this.tone('square', 520, 520, .05, .07, 0);
      } else if (name === 'win') {
        [523, 659, 784, 1047].forEach((f, i) => this.tone('triangle', f, f, .28, .18, 0, i * .1));
      } else if (name === 'lose') {
        this.tone('sawtooth', 300, 90, .5, .16, 0);
        this.tone('sine', 220, 110, .6, .12, 0, .1);
      } else if (name === 'ui') {
        this.tone('triangle', 620, 620, .05, .08, 0);
      }
    }
  };

  function spatial(x, y) {
    const dx = x - player.x, dy = y - player.y;
    const dist = Math.hypot(dx, dy);
    const near = Math.max(0, 1 - dist / 620);
    return { vol: Math.pow(near, 1.15), pan: clamp(dx / 380, -1, 1) * .85 };
  }

  /* ---------- DOM ---------- */
  let bannerTimer = 0;
  function showBanner(text, ms) {
    const el = $('#banner');
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.remove('on'), ms || 1400);
  }
  function updateHud() {
    $('#muteBtn').textContent = S.muted ? '🔇' : '🔊';
    $('#muteBtn').setAttribute('aria-pressed', String(S.muted));
    $('#muteBtn').setAttribute('aria-label', S.muted ? 'Unmute sound' : 'Mute sound');
    $('#foundPill').setAttribute('aria-label', 'Found ' + foundCount + ' of ' + HIDER_COUNT + ' hiders');
    dots.forEach((d, i) => {
      d.classList.toggle('on', i < foundCount);
      d.style.background = i < foundCount ? HUES[i % HUES.length] : '';
    });
  }
  function updateTime() {
    const sec = Math.max(0, Math.ceil(S.timeLeft));
    const pill = $('#timePill');
    pill.textContent = sec + 's';
    pill.classList.toggle('low', S.timeLeft <= 10 && mode === 'play');
    $('#timerFill').style.width = (Math.max(0, S.timeLeft) / ROUND_TIME * 100).toFixed(2) + '%';
    $('#timerbar').classList.toggle('low', S.timeLeft <= 10);
  }

  /* ---------- collision / room helpers ---------- */
  function resolveCircle(ent, nx, ny) {
    let x = clamp(nx, B.x1, B.x2), y = clamp(ny, B.y1, B.y2);
    for (const o of OBSTACLES) {
      const cx = clamp(x, o.x, o.x + o.w), cy = clamp(y, o.y, o.y + o.h);
      let dx = x - cx, dy = y - cy;
      const d2 = dx * dx + dy * dy;
      if (d2 < ent.r * ent.r) {
        if (d2 > .0001) {
          const d = Math.sqrt(d2);
          x = cx + dx / d * ent.r;
          y = cy + dy / d * ent.r;
        } else {
          const left = x - o.x, right = o.x + o.w - x, top = y - o.y, bot = o.y + o.h - y;
          const m = Math.min(left, right, top, bot);
          if (m === left) x = o.x - ent.r;
          else if (m === right) x = o.x + o.w + ent.r;
          else if (m === top) y = o.y - ent.r;
          else y = o.y + o.h + ent.r;
        }
        x = clamp(x, B.x1, B.x2);
        y = clamp(y, B.y1, B.y2);
      }
    }
    return { x, y };
  }
  function insideObstacle(x, y, pad) {
    for (const o of OBSTACLES) {
      if (x > o.x - pad && x < o.x + o.w + pad && y > o.y - pad && y < o.y + o.h + pad) return true;
    }
    return false;
  }
  function randomPoint(spread, from, minDist) {
    for (let i = 0; i < 50; i++) {
      const x = rnd(B.x1 + 8, B.x2 - 8), y = rnd(B.y1 + 8, B.y2 - 8);
      if (insideObstacle(x, y, 24)) continue;
      if (from && Math.hypot(x - from.x, y - from.y) < (minDist || 0)) continue;
      if (spread && Math.hypot(x - spread.x, y - spread.y) > spread.r) continue;
      return { x, y };
    }
    return { x: 480, y: 300 };
  }

  /* ---------- round setup ---------- */
  function makeHiders() {
    const list = [];
    for (let i = 0; i < HIDER_COUNT; i++) {
      const p = randomPoint(null, player, 240);
      const quiet = i === HIDER_COUNT - 1;
      list.push({
        x: p.x, y: p.y, r: 12, hue: HUES[i % HUES.length], quiet,
        speed: quiet ? 136 : rnd(150, 178),
        stepEvery: quiet ? .62 : rnd(.32, .42),
        stepT: rnd(.08, .3), tx: p.x, ty: p.y, retarget: rnd(.5, 1.5),
        fleeT: 0, fleeCd: rnd(0, 1.2), stuck: 0, face: rnd(0, 6.28),
        found: false, moving: false
      });
    }
    // Spread the first targets around the room so they do not all clump together.
    return list;
  }

  function startRound() {
    $('#over').hidden = true;
    mode = 'play';
    modeT = 0;
    S.timeLeft = ROUND_TIME;
    foundCount = 0;
    tagCd = 0;
    tagFx = null;
    puffs = []; reveals = []; sparks = [];
    lastTickSec = -1;
    player.x = 480; player.y = 506; player.fx = 0; player.fy = -1; player.moving = false;
    pointer.active = false;
    keys.clear();
    hiders = makeHiders();
    for (const p of PROPS) { p.wob = 0; p.wobT = 0; p.cd = rnd(.2, 1); }
    updateHud();
    updateTime();
    showBanner('Find all ' + HIDER_COUNT + ' hiders!', 1500);
  }

  function showOverlay(kind) {
    const kicker = $('#overKicker'), title = $('#overTitle'), text = $('#overText'), keysEl = $('#overKeys'), btn = $('#overBtn');
    if (kind === 'won') {
      const used = ROUND_TIME - S.timeLeft;
      kicker.textContent = 'All found';
      title.textContent = 'Caught them all!';
      text.textContent = 'You found all ' + HIDER_COUNT + ' hiders in ' + used.toFixed(1) + ' seconds. Best time: ' + S.best.toFixed(1) + ' seconds.';
      keysEl.textContent = 'Quiet hiders leave fainter puffs. Wobbling props give them away.';
      btn.textContent = 'Play again';
    } else {
      kicker.textContent = "Time's up";
      title.textContent = 'The hiders win!';
      text.textContent = 'You found ' + foundCount + ' of ' + HIDER_COUNT + ' hiders. Follow the footstep puffs, listen for steps and watch for wobbling props.';
      keysEl.textContent = 'Tip: the Tag button reaches a little farther than touching.';
      btn.textContent = 'Try again';
    }
    $('#over').hidden = false;
    btn.focus({ preventScroll: true });
  }

  /* ---------- effects ---------- */
  function emitStep(h) {
    puffs.push({ x: h.x, y: h.y, age: 0, max: h.quiet ? .72 : 1.05, kind: 'step', a: h.face, quiet: h.quiet });
    if (puffs.length > 90) puffs.shift();
    const g = spatial(h.x, h.y);
    const v = g.vol * (h.quiet ? .55 : 1);
    if (g.vol > .03) AU.sfx('step', null, v, g.pan);
  }

  function burst(x, y, color, n) {
    if (reduced) n = Math.ceil(n / 2);
    for (let i = 0; i < n; i++) {
      const a = rnd(0, Math.PI * 2), sp = rnd(40, 170);
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rnd(.35, .7), max: .7, size: rnd(2, 4), color });
    }
  }

  /* ---------- game rules ---------- */
  function catchHider(h) {
    if (h.found || mode !== 'play') return;
    h.found = true;
    foundCount++;
    const g = spatial(h.x, h.y);
    reveals.push({ x: h.x, y: h.y, age: 0, max: .85, hue: h.hue });
    burst(h.x, h.y, h.hue, 14);
    AU.sfx('catch', null, .55 + .45 * g.vol, g.pan);
    updateHud();
    if (foundCount >= hiders.length) {
      mode = 'won';
      modeT = .8;
      const used = ROUND_TIME - S.timeLeft;
      if (!S.best || used < S.best) {
        S.best = used;
        try { localStorage.setItem(BEST_KEY, String(used)); } catch (e) {}
      }
      AU.sfx('win');
      showBanner('All five found!', 1000);
    }
  }

  function tag() {
    if (mode !== 'play' || tagCd > 0) return;
    tagCd = .95;
    tagFx = { x: player.x, y: player.y, age: 0, max: .34 };
    AU.sfx('tag');
    for (const h of hiders) {
      if (h.found) continue;
      if (Math.hypot(h.x - player.x, h.y - player.y) < 70 + h.r) catchHider(h);
    }
    $('#tagBtn').classList.add('cool');
  }

  /* ---------- simulation ---------- */
  function updatePlayer(dt) {
    let ix = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
    let iy = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
    if (pointer.active) {
      const dx = pointer.x - player.x, dy = pointer.y - player.y, d = Math.hypot(dx, dy);
      if (d > 8) { ix = dx / d; iy = dy / d; }
      else pointer.active = false;
    }
    const len = Math.hypot(ix, iy);
    if (len > 0) {
      ix /= len; iy /= len;
      player.fx += (ix - player.fx) * Math.min(1, dt * 14);
      player.fy += (iy - player.fy) * Math.min(1, dt * 14);
      const sp = 205;
      const res = resolveCircle(player, player.x + ix * sp * dt, player.y + iy * sp * dt);
      const moved = Math.hypot(res.x - player.x, res.y - player.y);
      player.moving = moved > sp * dt * .25;
      player.walk += moved;
      player.x = res.x; player.y = res.y;
    } else {
      player.moving = false;
    }
  }

  function updateHider(h, dt) {
    h.fleeCd = Math.max(0, h.fleeCd - dt);
    h.retarget -= dt;
    const dxp = player.x - h.x, dyp = player.y - h.y;
    const dp = Math.hypot(dxp, dyp);

    if (dp < 150 && h.fleeCd <= 0) {
      let best = null, bestScore = -Infinity;
      for (let i = 0; i < 10; i++) {
        const p = randomPoint(null, null, 0);
        const sc = Math.hypot(p.x - player.x, p.y - player.y) - .55 * Math.hypot(p.x - h.x, p.y - h.y);
        if (sc > bestScore) { bestScore = sc; best = p; }
      }
      if (best) {
        h.tx = best.x; h.ty = best.y;
        h.retarget = 1.1; h.fleeCd = 2.4; h.fleeT = 1.1;
      }
    }
    let fleeing = false;
    if (h.fleeT > 0) { h.fleeT -= dt; fleeing = true; }

    if (h.retarget <= 0 || Math.hypot(h.tx - h.x, h.ty - h.y) < 14) {
      const p = randomPoint(null, null, 0);
      h.tx = p.x; h.ty = p.y;
      h.retarget = rnd(2.2, 4.2);
    }

    const dx = h.tx - h.x, dy = h.ty - h.y, d = Math.hypot(dx, dy) || 1;
    const sp = h.speed * (fleeing ? 1.08 : 1) * (h.quiet ? .95 : 1);
    const res = resolveCircle(h, h.x + dx / d * sp * dt, h.y + dy / d * sp * dt);
    const moved = Math.hypot(res.x - h.x, res.y - h.y);
    if (moved > sp * dt * .3) {
      h.face = Math.atan2(res.y - h.y, res.x - h.x);
      h.moving = true;
      h.stuck = 0;
    } else {
      h.moving = false;
      h.stuck += dt;
      if (h.stuck > .3) {
        h.stuck = 0;
        const p = randomPoint(null, null, 0);
        h.tx = p.x; h.ty = p.y;
        h.retarget = rnd(1.6, 3);
      }
    }
    h.x = res.x; h.y = res.y;

    if (h.moving) {
      h.stepT -= dt * (fleeing ? 1.12 : 1);
      if (h.stepT <= 0) {
        h.stepT = h.stepEvery * rnd(.9, 1.12);
        emitStep(h);
      }
    } else if (h.stepT > .12) {
      h.stepT = .12;
    }

    for (const pr of PROPS) {
      if (pr.cd > 0) continue;
      const ddx = h.x - pr.x, ddy = h.y - pr.y;
      if (ddx * ddx + ddy * ddy < 44 * 44) {
        pr.cd = rnd(2.4, 4.4);
        pr.wob = 1;
        pr.wobT = 0;
        puffs.push({ x: pr.x, y: pr.y, age: 0, max: .95, kind: 'prop' });
        const g = spatial(pr.x, pr.y);
        if (g.vol > .04) AU.sfx('prop', pr.k, g.vol * .85, g.pan);
      }
    }

    if (Math.hypot(player.x - h.x, player.y - h.y) < 27 + h.r) catchHider(h);
  }

  function update(dt) {
    clock += dt;
    puffs = puffs.filter((p) => { p.age += dt; return p.age < p.max; });
    reveals = reveals.filter((r) => { r.age += dt; return r.age < r.max; });
    sparks = sparks.filter((s) => {
      s.life -= dt;
      if (s.life <= 0) return false;
      s.x += s.vx * dt; s.y += s.vy * dt;
      s.vx *= Math.pow(.02, dt); s.vy *= Math.pow(.02, dt);
      return true;
    });
    if (tagFx) { tagFx.age += dt; if (tagFx.age >= tagFx.max) tagFx = null; }
    for (const pr of PROPS) {
      pr.cd = Math.max(0, pr.cd - dt);
      if (pr.wob > 0) { pr.wobT += dt; pr.wob = Math.max(0, pr.wob - dt * 1.15); }
    }
    if (tagCd > 0) {
      tagCd = Math.max(0, tagCd - dt);
      if (tagCd === 0) $('#tagBtn').classList.remove('cool');
    }

    if (mode === 'play') {
      S.timeLeft -= dt;
      const sec = Math.ceil(S.timeLeft);
      if (sec !== lastTickSec) {
        lastTickSec = sec;
        if (sec <= 10 && sec > 0) AU.sfx('tick');
      }
      updatePlayer(dt);
      for (const h of hiders) if (!h.found) updateHider(h, dt);
      updateTime();
      if (mode === 'play' && S.timeLeft <= 0) {
        S.timeLeft = 0;
        mode = 'lost';
        modeT = .5;
        AU.sfx('lose');
        updateTime();
      }
    } else if (mode === 'won') {
      modeT -= dt;
      if (modeT <= 0 && $('#over').hidden) showOverlay('won');
    } else if (mode === 'lost') {
      modeT -= dt;
      if (modeT <= 0 && $('#over').hidden) showOverlay('lost');
    }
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
  function shadow(x, y, w, h, r) {
    ctx.fillStyle = 'rgba(0, 0, 0, .26)';
    rr(x + 5, y + 6, w, h, r || 8);
    ctx.fill();
  }

  function drawRoom() {
    ctx.fillStyle = '#121026';
    ctx.fillRect(0, 0, W, H);

    // wooden floor
    const g = ctx.createLinearGradient(0, 84, 0, 556);
    g.addColorStop(0, '#b57f52');
    g.addColorStop(1, '#9a6a43');
    ctx.fillStyle = g;
    ctx.fillRect(52, 84, 856, 472);
    for (let i = 0; i < 15; i++) {
      const y = 84 + i * 34;
      ctx.fillStyle = i % 2 ? 'rgba(60, 32, 14, .08)' : 'rgba(255, 225, 180, .045)';
      ctx.fillRect(52, y, 856, 34);
      ctx.fillStyle = 'rgba(60, 32, 14, .22)';
      ctx.fillRect(52, y, 856, 1.5);
      const off = (i % 3) * 150 + 80;
      for (let x = off; x < 908; x += 310) ctx.fillRect(x, y, 1.5, 34);
    }

    // rug
    ctx.fillStyle = '#27495a';
    rr(340, 366, 250, 152, 16); ctx.fill();
    ctx.strokeStyle = '#e2b877';
    ctx.lineWidth = 4;
    rr(352, 378, 226, 128, 10); ctx.stroke();
    ctx.strokeStyle = 'rgba(226, 184, 119, .45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(465, 392); ctx.lineTo(522, 442); ctx.lineTo(465, 492); ctx.lineTo(408, 442); ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(226, 184, 119, .25)';
    for (let i = 0; i < 7; i++) ctx.strokeRect(364 + i * 6, 390 + i * 5, 202 - i * 12, 104 - i * 10);

    // walls
    ctx.strokeStyle = '#2b2b55';
    ctx.lineWidth = 28;
    rr(38, 70, 884, 500, 12); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, .1)';
    ctx.lineWidth = 3;
    rr(52, 84, 856, 472, 6); ctx.stroke();

    // wall art (top wall, left of shelf)
    ctx.save();
    ctx.translate(404, 112);
    ctx.fillStyle = '#e3c48f'; rr(-34, -8, 68, 30, 4); ctx.fill();
    ctx.fillStyle = '#c2674f'; rr(-27, -2, 22, 18, 2); ctx.fill();
    ctx.fillStyle = '#3d7f86'; rr(-1, -2, 22, 18, 2); ctx.fill();
    ctx.restore();
  }

  function drawObstacle(o) {
    const x = o.x, y = o.y, w = o.w, h = o.h;
    if (o.k === 'sofa') {
      shadow(x, y, w, h, 16);
      ctx.fillStyle = '#2e6c75'; rr(x, y, w, h, 16); ctx.fill();
      ctx.fillStyle = '#3c8b95'; rr(x + 10, y + 4, w - 20, 22, 10); ctx.fill();
      ctx.fillStyle = '#337780'; rr(x + 4, y + 14, 20, h - 24, 9); ctx.fill();
      rr(x + w - 24, y + 14, 20, h - 24, 9); ctx.fill();
      const cw = (w - 56) / 3;
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = '#47a2ac';
        rr(x + 26 + i * cw, y + 30, cw - 6, h - 40, 10); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.16)';
        rr(x + 31 + i * cw, y + 34, cw - 16, 7, 4); ctx.fill();
        ctx.fillStyle = 'rgba(10, 40, 46, .35)';
        ctx.beginPath(); ctx.arc(x + 26 + i * cw + (cw - 6) / 2, y + 30 + (h - 40) / 2, 3, 0, 7); ctx.fill();
      }
    } else if (o.k === 'table') {
      shadow(x, y, w, h, 12);
      ctx.fillStyle = '#7c4f2d'; rr(x, y, w, h, 12); ctx.fill();
      ctx.fillStyle = '#9a673e'; rr(x + 7, y + 7, w - 14, h - 14, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(60, 32, 14, .3)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 16, y + 30); ctx.lineTo(x + w - 20, y + 30); ctx.moveTo(x + 24, y + 48); ctx.lineTo(x + w - 34, y + 48); ctx.stroke();
      // mug + remote
      ctx.fillStyle = '#f2e6d0'; ctx.beginPath(); ctx.arc(x + 34, y + 28, 9, 0, 7); ctx.fill();
      ctx.fillStyle = '#5d3c22'; ctx.beginPath(); ctx.arc(x + 34, y + 28, 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#2c3350'; rr(x + w - 52, y + 44, 30, 13, 4); ctx.fill();
      ctx.fillStyle = '#ff7a5c'; ctx.beginPath(); ctx.arc(x + w - 44, y + 50.5, 2.2, 0, 7); ctx.fill();
    } else if (o.k === 'shelf') {
      shadow(x, y, w, h, 6);
      ctx.fillStyle = '#4b3322'; rr(x, y, w, h, 6); ctx.fill();
      ctx.fillStyle = '#5f422c'; rr(x + 4, y + 4, w - 8, h - 8, 4); ctx.fill();
      const cols = ['#d9604a', '#4f8fb5', '#e2b24c', '#5a9e6f', '#a074c4', '#e78f5a', '#e8e0cf', '#3f6f9a'];
      let bx = x + 12;
      for (let i = 0; bx < x + w - 16; i++) {
        const bw = 7 + (i * 5) % 7;
        ctx.fillStyle = cols[i % cols.length];
        ctx.fillRect(bx, y + 9 + ((i * 3) % 5), bw, h - 18 - ((i * 3) % 5));
        bx += bw + 2;
      }
      ctx.fillStyle = 'rgba(0,0,0,.2)';
      ctx.fillRect(x, y + h - 6, w, 6);
    } else if (o.k === 'dining') {
      shadow(x, y, w, h, 14);
      ctx.fillStyle = '#7c4f2d'; rr(x, y, w, h, 14); ctx.fill();
      ctx.fillStyle = '#a56f43'; rr(x + 8, y + 8, w - 16, h - 16, 10); ctx.fill();
      for (const [mx, my] of [[x + 52, y + 46], [x + w - 52, y + h - 46]]) {
        ctx.fillStyle = '#e9dcc4'; rr(mx - 20, my - 16, 40, 32, 6); ctx.fill();
        ctx.fillStyle = '#f7f2e8'; ctx.beginPath(); ctx.arc(mx, my, 12, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(120, 90, 60, .35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, my, 8, 0, 7); ctx.stroke();
      }
      ctx.fillStyle = '#3d7f6a'; ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 13, 0, 7); ctx.fill();
      ctx.fillStyle = '#5aa88f';
      for (let i = 0; i < 5; i++) {
        const a = i * 1.256;
        ctx.beginPath(); ctx.ellipse(x + w / 2 + Math.cos(a) * 13, y + h / 2 + Math.sin(a) * 13, 6, 4, a, 0, 7); ctx.fill();
      }
    } else if (o.k === 'counter') {
      shadow(x, y, w, h, 6);
      ctx.fillStyle = '#cfc8b8'; rr(x, y, w, h, 6); ctx.fill();
      ctx.fillStyle = '#e6e0d2'; rr(x + 4, y + 4, w - 8, 16, 4); ctx.fill();
      ctx.strokeStyle = 'rgba(70, 66, 58, .35)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 6, y + 62); ctx.lineTo(x + w - 6, y + 62); ctx.stroke();
      ctx.fillStyle = '#8b95a0';
      ctx.fillRect(x + w / 2 - 10, y + 32, 20, 4);
      ctx.fillRect(x + w / 2 - 10, y + 86, 20, 4);
      ctx.fillStyle = '#9fb2c2'; rr(x + 12, y + 24, w - 24, 24, 8); ctx.fill();
      ctx.fillStyle = '#eaf4fb'; ctx.beginPath(); ctx.arc(x + w / 2, y + 36, 6, 0, 7); ctx.fill();
    } else if (o.k === 'armchair') {
      shadow(x, y, w, h, 12);
      ctx.fillStyle = '#b3772f'; rr(x, y, w, h, 12); ctx.fill();
      ctx.fillStyle = '#cf8f3d'; rr(x + 6, y + 4, w - 12, 20, 8); ctx.fill();
      ctx.fillStyle = '#d99c4b'; rr(x + 10, y + 22, w - 20, h - 30, 9); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.16)'; rr(x + 16, y + 27, w - 32, 6, 3); ctx.fill();
    }
  }

  function drawProp(pr) {
    const wob = pr.wob;
    const ang = wob > 0 ? Math.sin(pr.wobT * 44) * wob * .22 : 0;
    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.rotate(ang);
    const s = 1 + (wob > 0 ? Math.sin(pr.wobT * 34) * wob * .05 : 0);
    ctx.scale(s, s);
    if (pr.k === 'plant') {
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(3, 4, 17, 13, 0, 0, 7); ctx.fill();
      for (let i = 0; i < 7; i++) {
        const a = i * .897 + .4;
        ctx.fillStyle = i % 2 ? '#4f9a63' : '#3f8652';
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * 11, Math.sin(a) * 11, 12, 6, a, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#bf6849'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 7); ctx.fill();
      ctx.fillStyle = '#8f4a31'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill();
    } else if (pr.k === 'vase') {
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(3, 4, 11, 8, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#73b5d8'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 7); ctx.fill();
      ctx.fillStyle = '#4c8db1'; ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-4, -4, 3, 1.6, -.6, 0, 7); ctx.fill();
    } else if (pr.k === 'duck') {
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(3, 4, 13, 9, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.ellipse(-1, 1, 12, 9, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(6, -5, 7, 0, 7); ctx.fill();
      ctx.fillStyle = '#ff8a3c'; ctx.beginPath(); ctx.moveTo(12, -5); ctx.lineTo(20, -3); ctx.lineTo(12, -1); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2a1c10'; ctx.beginPath(); ctx.arc(7.5, -7, 1.5, 0, 7); ctx.fill();
    } else if (pr.k === 'lamp') {
      const gl = ctx.createRadialGradient(0, 0, 4, 0, 0, 42);
      gl.addColorStop(0, 'rgba(255, 224, 150, .3)');
      gl.addColorStop(1, 'rgba(255, 224, 150, 0)');
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 42, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(3, 4, 15, 12, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#2d3358'; ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffe09a'; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.arc(-2, -2, 3, 0, 7); ctx.fill();
    } else if (pr.k === 'books') {
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(3, 4, 15, 10, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#d9604a'; rr(-14, -9, 26, 17, 3); ctx.fill();
      ctx.fillStyle = '#4f8fb5'; rr(-10, -12, 26, 17, 3); ctx.fill();
      ctx.fillStyle = '#e8e0cf'; rr(-14, -4, 24, 4, 1); ctx.fill();
      ctx.fillStyle = '#e2b24c'; rr(-6, -14, 24, 16, 3); ctx.fill();
      ctx.fillStyle = 'rgba(90, 60, 20, .4)'; ctx.fillRect(-3, -10, 16, 2);
    } else if (pr.k === 'bin') {
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(3, 4, 12, 9, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#8d97a6'; ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#66707f'; ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 7); ctx.fill();
      ctx.strokeStyle = '#b6c0cd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, 7); ctx.stroke();
    }
    ctx.restore();
  }

  function drawPuffs() {
    for (const p of puffs) {
      const k = p.age / p.max;
      if (p.kind === 'step') {
        const a = p.quiet ? .55 : 1;
        const alpha = Math.pow(1 - k, 1.5) * a;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.globalAlpha = alpha * .95;
        ctx.fillStyle = '#fff4dc';
        ctx.beginPath(); ctx.ellipse(-3, -4, 3.4, 2, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(3, 4, 3.4, 2, 0, 0, 7); ctx.fill();
        ctx.globalAlpha = alpha * .75;
        ctx.strokeStyle = '#fff0d2';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 7 + k * 14, 0, 7); ctx.stroke();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawPropRings() {
    for (const p of puffs) {
      if (p.kind !== 'prop') continue;
      const k = p.age / p.max;
      ctx.save();
      ctx.globalAlpha = Math.pow(1 - k, 1.3);
      ctx.strokeStyle = '#ffd88a';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p.x, p.y, 12 + k * 34, 0, 7); ctx.stroke();
      ctx.globalAlpha *= .8;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 8 + k * 20, 0, 7); ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function drawTagFx() {
    if (!tagFx) return;
    const k = tagFx.age / tagFx.max;
    ctx.save();
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = '#d9d0ff';
    ctx.lineWidth = 5 - k * 3;
    ctx.beginPath(); ctx.arc(tagFx.x, tagFx.y, 20 + k * 62, 0, 7); ctx.stroke();
    ctx.globalAlpha = (1 - k) * .35;
    ctx.fillStyle = '#b3a6ff';
    ctx.beginPath(); ctx.arc(tagFx.x, tagFx.y, 20 + k * 64, 0, 7); ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawReveals() {
    for (const r of reveals) {
      const k = r.age / r.max;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - k * k);
      ctx.translate(r.x, r.y - k * 10);
      const s = 1 + Math.sin(Math.min(1, k * 2.2) * Math.PI / 2) * .25;
      ctx.scale(s, s);
      ctx.fillStyle = r.hue;
      ctx.beginPath(); ctx.arc(0, 0, 15, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.beginPath(); ctx.arc(-5, -2, 3.4, 0, 7); ctx.arc(5, -2, 3.4, 0, 7); ctx.fill();
      ctx.fillStyle = '#1c1433';
      ctx.beginPath(); ctx.arc(-4.5, -1.5, 1.6, 0, 7); ctx.arc(5.5, -1.5, 1.6, 0, 7); ctx.fill();
      ctx.strokeStyle = '#1c1433'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 3, 4.5, .2, Math.PI - .2); ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function drawSparks() {
    for (const s of sparks) {
      ctx.globalAlpha = Math.max(0, Math.min(1, s.life / s.max * 1.5));
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawPlayer() {
    const p = player;
    const bob = p.moving ? Math.sin(p.walk * .11) * 1.5 : 0;
    const ang = Math.atan2(p.fy, p.fx);
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath(); ctx.ellipse(p.x + 2, p.y + 4, 15, 11, 0, 0, 7); ctx.fill();
    ctx.translate(p.x, p.y + bob);
    // body
    ctx.fillStyle = '#7c6cf0';
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.4)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.stroke();
    // hands
    ctx.fillStyle = '#f2c79a';
    for (const side of [-1, 1]) {
      const hx = 0 + Math.cos(ang + Math.PI / 2) * 13 * side + Math.cos(ang) * 5;
      const hy = 0 + Math.sin(ang + Math.PI / 2) * 13 * side + Math.sin(ang) * 5;
      ctx.beginPath(); ctx.arc(hx, hy, 4, 0, 7); ctx.fill();
    }
    // head (offset toward the facing direction)
    const hx = Math.cos(ang) * 3, hy = Math.sin(ang) * 3;
    ctx.fillStyle = '#f2c79a';
    ctx.beginPath(); ctx.arc(hx, hy, 9.5, 0, 7); ctx.fill();
    // hair across the back of the head
    ctx.fillStyle = '#3b2a22';
    ctx.beginPath(); ctx.arc(hx - Math.cos(ang) * 2, hy - Math.sin(ang) * 2, 9.5, ang + Math.PI * .55, ang + Math.PI * 1.45); ctx.fill();
    // eyes
    ctx.fillStyle = '#201815';
    for (const side of [-1, 1]) {
      const ex = hx + Math.cos(ang) * 4 + Math.cos(ang + Math.PI / 2) * 3.4 * side;
      const ey = hy + Math.sin(ang) * 4 + Math.sin(ang + Math.PI / 2) * 3.4 * side;
      ctx.beginPath(); ctx.arc(ex, ey, 1.5, 0, 7); ctx.fill();
    }
    // hair tuft on top (drawn last so it reads as a top-down head)
    ctx.fillStyle = '#3b2a22';
    ctx.beginPath(); ctx.arc(hx - Math.cos(ang) * 2.2, hy - Math.sin(ang) * 2.2, 8, ang + Math.PI * .58, ang + Math.PI * 1.42); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    drawRoom();
    drawPuffs();
    // furniture and props, sorted so lower objects draw in front
    const items = [];
    for (const o of OBSTACLES) items.push({ y: o.y + o.h, draw: () => drawObstacle(o) });
    for (const pr of PROPS) items.push({ y: pr.y + 14, draw: () => drawProp(pr) });
    items.sort((a, b) => a.y - b.y);
    for (const it of items) it.draw();
    drawPropRings();
    drawReveals();
    drawPlayer();
    drawTagFx();
    drawSparks();

    // soft lamp glow over the room
    const gl = ctx.createRadialGradient(480, 300, 180, 480, 300, 560);
    gl.addColorStop(0, 'rgba(255, 244, 220, 0)');
    gl.addColorStop(1, 'rgba(8, 7, 20, .35)');
    ctx.fillStyle = gl;
    ctx.fillRect(0, 0, W, H);
  }

  /* ---------- input ---------- */
  function toWorld(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    AU.init();
    if (mode !== 'play') return;
    const p = toWorld(e);
    pointer.x = p.x; pointer.y = p.y; pointer.active = true;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!pointer.active) return;
    const p = toWorld(e);
    pointer.x = p.x; pointer.y = p.y;
  });
  const endPointer = () => { pointer.active = false; };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('pointerleave', endPointer);

  const KEYMAP = {
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down'
  };
  function press(k, down) {
    if (down) { keys.add(k); pointer.active = false; } else keys.delete(k);
  }
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = KEYMAP[e.code];
    if (k) { e.preventDefault(); press(k, true); return; }
    if (e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat) { AU.init(); tag(); }
      return;
    }
    if (e.code === 'KeyR') {
      if (mode === 'play' || mode === 'won' || mode === 'lost') startRound();
      return;
    }
    if (e.code === 'KeyM') toggleMute();
  });
  addEventListener('keyup', (e) => {
    const k = KEYMAP[e.code];
    if (k) { e.preventDefault(); press(k, false); }
  });
  addEventListener('blur', () => { keys.clear(); pointer.active = false; });

  function toggleMute() {
    S.muted = !S.muted;
    try { localStorage.setItem(MUTE_KEY, S.muted ? '1' : '0'); } catch (e) {}
    AU.init();
    AU.setMuted(S.muted);
    updateHud();
  }
  $('#muteBtn').addEventListener('click', toggleMute);
  $('#retryBtn').addEventListener('click', () => {
    if (mode === 'play' || mode === 'won' || mode === 'lost') { AU.init(); startRound(); }
  });
  const onTag = (e) => {
    e.preventDefault();
    AU.init();
    if (mode === 'menu') return;
    if (!$('#over').hidden) return;
    tag();
  };
  $('#tagBtn').addEventListener('pointerdown', onTag);
  $('#tagBtn').addEventListener('contextmenu', (e) => e.preventDefault());
  $('#overBtn').addEventListener('click', () => {
    AU.init();
    AU.sfx('ui');
    startRound();
    $('#overBtn').blur();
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

  dots = [...document.querySelectorAll('#foundPill .dot')];
  window.__rhs = {
    state: S, player, props: PROPS, press, startRound, tag,
    get hiders() { return hiders; },
    get mode() { return mode; },
    get found() { return foundCount; }
  };
  player.x = 480; player.y = 506;
  updateHud();
  updateTime();
  requestAnimationFrame(frame);
})();
</script>
