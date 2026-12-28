---
layout: minigame
title: "Sky Hop"
permalink: /games/sky-hop/
accent: "#1f9bd3"
tint: "#e2f3fc"
desc: "Tap to flap and fly a little bird through the gaps between the pipes."
---

<style>
  .mg-frame {
    width: min(100%, calc((100dvh - 232px) * .75), 420px);
    width: min(100cqw, calc(100cqh * .75), 420px);
    aspect-ratio: 3 / 4;
  }
  .hop-board {
    display: block;
    width: 100%;
    height: 100%;
    background: #8fd8f2;
    border-radius: 18px;
    box-shadow: 0 16px 36px rgba(20, 84, 124, .26);
    touch-action: none;
    cursor: pointer;
  }
</style>

<div class="mg-stats">
  <span class="mg-stat">Score <b id="score">0</b></span>
  <span class="mg-stat">Best <b id="best">—</b></span>
</div>

<div class="mg-stage">
  <div class="mg-frame">
    <canvas id="board" class="hop-board" width="450" height="600" aria-label="Sky Hop game board. Tap the sky or press Space to flap and fly the bird through the gaps between the pipes.">Sky Hop game board. Tap or press Space to flap.</canvas>
    <div class="mg-over" id="overlay">
      <div class="mg-card" role="dialog" aria-labelledby="ovTitle" aria-describedby="ovText">
        <p class="mg-kicker" id="ovKicker">Sky Hop</p>
        <h2 id="ovTitle">Ready to fly?</h2>
        <p class="mg-text" id="ovText">Tap the sky or press Space to flap. Fly through the gaps between the pipes and score a point for each one.</p>
        <button class="mg-cta" id="ovBtn" type="button">Start game</button>
      </div>
    </div>
  </div>
</div>

<p class="mg-hint">Tap the sky or press <kbd>Space</kbd> to flap · <kbd>P</kbd> pause · <kbd>R</kbd> restart</p>
<p class="sr-only" id="live" aria-live="polite"></p>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const canvas = $('board');
  const ctx = canvas.getContext('2d');
  const scoreEl = $('score'), bestEl = $('best');
  const overlay = $('overlay'), ovKicker = $('ovKicker'), ovTitle = $('ovTitle'), ovText = $('ovText'), ovBtn = $('ovBtn');
  const pauseBtn = $('pauseBtn'), restartBtn = $('restartBtn');
  const live = $('live');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const W = 450, H = 600, GROUND = 528;
  const PIPE_W = 66, PIPE_CAP_H = 24, GAP = 172, SPACING = 238;
  const BIRD_X = 126, BIRD_R = 12;
  const GRAV = 1520, FLAP = -430;
  const SPEED0 = 175, SPEED_MAX = 262;
  const BEST_KEY = 'sky-hop.best.v1';

  let state = 'ready';
  let score = 0, best = 0, runBest = 0, speed = SPEED0;
  let bird = { x: BIRD_X, y: H * 0.42, vy: 0, angle: 0, flapT: 0 };
  let pipes = [];
  let spawnAcc = SPACING - 150;
  let ovAction = null;
  let lastTs = 0;
  let clock = 0;
  const clouds = [
    { x: 54, y: 96, s: 1.0 }, { x: 236, y: 58, s: 0.72 }, { x: 372, y: 150, s: 0.88 },
    { x: 166, y: 190, s: 0.6 }, { x: 318, y: 262, s: 0.66 }
  ];

  try {
    const saved = Math.floor(Number(localStorage.getItem(BEST_KEY)));
    if (isFinite(saved) && saved > 0) best = saved;
  } catch (e) {}

  function saveBest(v) {
    try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
  }
  function announce(msg) { live.textContent = msg; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function fitCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  fitCanvas();

  /* ---------- overlay / hud ---------- */
  function showOverlay(kicker, title, text, btnText, action) {
    ovKicker.textContent = kicker;
    ovTitle.textContent = title;
    ovText.textContent = text;
    ovBtn.textContent = btnText;
    ovAction = action;
    overlay.hidden = false;
    try { ovBtn.focus({ preventScroll: true }); } catch (e) { ovBtn.focus(); }
  }
  function hideOverlay() {
    overlay.hidden = true;
    if (document.activeElement === ovBtn) ovBtn.blur();
  }
  function updateHud() {
    scoreEl.textContent = String(score);
    bestEl.textContent = best > 0 ? String(best) : '—';
    const paused = state === 'pause';
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.disabled = !(state === 'play' || state === 'pause');
  }
  function addScore(n) {
    score += n;
    if (score > best) {
      best = score;
      saveBest(best);
    }
    updateHud();
  }

  /* ---------- game flow ---------- */
  function freshRun() {
    score = 0;
    speed = SPEED0;
    pipes = [];
    spawnAcc = SPACING - 150;
    bird = { x: BIRD_X, y: H * 0.42, vy: -330, angle: -0.2, flapT: 0 };
    runBest = best;
    updateHud();
  }
  function newGame(autostart) {
    freshRun();
    if (autostart) {
      state = 'play';
      hideOverlay();
      updateHud();
      lastTs = 0;
      announce('Go! Tap or press Space to flap.');
    } else {
      state = 'ready';
      updateHud();
      showOverlay('Sky Hop', 'Ready to fly?', 'Tap the sky or press Space to flap. Fly through the gaps between the pipes and score a point for each one.', 'Start game', startGame);
    }
  }
  function startGame() {
    if (state !== 'ready') return;
    state = 'play';
    hideOverlay();
    updateHud();
    lastTs = 0;
    bird.vy = FLAP;
    bird.flapT = 0.18;
    announce('Go! Tap or press Space to flap.');
  }
  function flap() {
    if (state === 'ready') { startGame(); return; }
    if (state !== 'play') return;
    bird.vy = FLAP;
    bird.flapT = 0.18;
  }
  function pause() {
    if (state !== 'play') return;
    state = 'pause';
    updateHud();
    showOverlay('Sky Hop', 'Paused', 'The bird is hanging in the air. Take your time.', 'Resume', resume);
    announce('Paused');
  }
  function resume() {
    if (state !== 'pause') return;
    state = 'play';
    lastTs = 0;
    hideOverlay();
    updateHud();
    announce('Resumed');
  }
  function togglePause() {
    if (state === 'play') pause();
    else if (state === 'pause') resume();
  }

  function spawnPipe() {
    const minTop = 92, maxTop = GROUND - GAP - 108;
    const gapY = minTop + Math.random() * (maxTop - minTop);
    pipes.push({ x: W + 18, gapY: gapY, passed: false });
  }

  function die() {
    if (state !== 'play') return;
    state = 'over';
    updateHud();
    const newBest = score > runBest;
    const text = score > 0
      ? 'You scored ' + score + (score === 1 ? ' point' : ' points') + '.' + (newBest ? ' That is a new best!' : ' Best: ' + best + '.')
      : 'You crashed right away. Try again!';
    showOverlay('Sky Hop', 'Ouch!', text, 'Play again', () => newGame(true));
    announce('Game over. Score ' + score + '.');
  }

  function update(dt) {
    clock += dt;
    if (!reduced) {
      for (let i = 0; i < clouds.length; i++) {
        clouds[i].x -= (state === 'play' ? 14 : 6) * dt;
        if (clouds[i].x < -70) { clouds[i].x = W + 70; clouds[i].y = 60 + Math.random() * 230; }
      }
    }
    if (state !== 'play') return;

    speed = Math.min(SPEED_MAX, SPEED0 + score * 2.5);
    bird.vy += GRAV * dt;
    bird.y += bird.vy * dt;
    if (bird.flapT > 0) bird.flapT -= dt;
    const targetAngle = clamp(bird.vy / 700, -0.42, 1.05);
    bird.angle += (targetAngle - bird.angle) * Math.min(1, dt * 10);

    if (bird.y - BIRD_R < 0) { bird.y = BIRD_R; if (bird.vy < 0) bird.vy = 0; }

    spawnAcc += speed * dt;
    while (spawnAcc >= SPACING) {
      spawnAcc -= SPACING;
      spawnPipe();
    }
    for (let i = 0; i < pipes.length; i++) {
      pipes[i].x -= speed * dt;
      if (!pipes[i].passed && pipes[i].x + PIPE_W < BIRD_X) {
        pipes[i].passed = true;
        addScore(1);
      }
    }
    pipes = pipes.filter((p) => p.x + PIPE_W > -24);

    if (bird.y + BIRD_R >= GROUND) { bird.y = GROUND - BIRD_R; die(); return; }
    for (let i = 0; i < pipes.length; i++) {
      const p = pipes[i];
      if (BIRD_X + BIRD_R > p.x && BIRD_X - BIRD_R < p.x + PIPE_W && (bird.y - BIRD_R < p.gapY || bird.y + BIRD_R > p.gapY + GAP)) {
        die();
        return;
      }
    }
  }

  /* ---------- drawing ---------- */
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

  function drawCloud(x, y, s) {
    ctx.fillStyle = 'rgba(255, 255, 255, .82)';
    ctx.beginPath();
    ctx.arc(x, y, 24 * s, 0, Math.PI * 2);
    ctx.arc(x + 26 * s, y + 6 * s, 18 * s, 0, Math.PI * 2);
    ctx.arc(x - 26 * s, y + 7 * s, 16 * s, 0, Math.PI * 2);
    ctx.arc(x + 8 * s, y - 14 * s, 18 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawPipe(p) {
    const topH = p.gapY;
    const botY = p.gapY + GAP;
    const botH = GROUND - botY;
    const bodyGrad = ctx.createLinearGradient(p.x, 0, p.x + PIPE_W, 0);
    bodyGrad.addColorStop(0, '#43a34e');
    bodyGrad.addColorStop(0.28, '#7bd86c');
    bodyGrad.addColorStop(0.62, '#4db257');
    bodyGrad.addColorStop(1, '#2c7b42');

    function column(x, y, w, h) {
      ctx.fillStyle = bodyGrad;
      rr(x, y, w, h, 5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(26, 78, 44, .55)';
      ctx.lineWidth = 2.5;
      rr(x + 1.25, y + 1.25, w - 2.5, h - 2.5, 5);
      ctx.stroke();
    }
    function cap(x, y, w, h) {
      ctx.fillStyle = bodyGrad;
      rr(x, y, w, h, 7);
      ctx.fill();
      ctx.strokeStyle = 'rgba(26, 78, 44, .55)';
      ctx.lineWidth = 2.5;
      rr(x + 1.25, y + 1.25, w - 2.5, h - 2.5, 7);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, .22)';
      rr(x + 8, y + 4, 7, h - 8, 3.5);
      ctx.fill();
    }
    column(p.x, -10, PIPE_W, topH + 10);
    cap(p.x - 5, topH - PIPE_CAP_H, PIPE_W + 10, PIPE_CAP_H);
    column(p.x, botY, PIPE_W, botH + 4);
    cap(p.x - 5, botY, PIPE_W + 10, PIPE_CAP_H);
  }

  function drawBird(y, angle) {
    ctx.save();
    ctx.translate(BIRD_X, y);
    ctx.rotate(angle);
    // tail
    ctx.fillStyle = '#f0b12b';
    ctx.beginPath();
    ctx.moveTo(-14, -2); ctx.lineTo(-27, -8); ctx.lineTo(-24, 4); ctx.closePath();
    ctx.fill();
    // body
    ctx.save();
    ctx.shadowColor = 'rgba(30, 80, 110, .22)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    const bg = ctx.createLinearGradient(0, -18, 0, 16);
    bg.addColorStop(0, '#ffe464');
    bg.addColorStop(1, '#f7b93a');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(0, 0, 19, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // belly
    ctx.fillStyle = 'rgba(255, 247, 210, .7)';
    ctx.beginPath();
    ctx.ellipse(2, 6, 11, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // wing
    const wf = state === 'play' ? Math.sin(clock * 18 + (bird.flapT > 0 ? -1 : 0)) * 5 - (bird.flapT > 0 ? 7 : 0) : -2;
    ctx.fillStyle = '#f39a28';
    ctx.beginPath();
    ctx.ellipse(-5, 2 + wf * 0.5, 10, 6 + Math.abs(wf) * 0.25, -0.35 + wf * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(160, 90, 10, .45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(-5, 2 + wf * 0.5, 10, 6 + Math.abs(wf) * 0.25, -0.35 + wf * 0.04, 0, Math.PI * 2);
    ctx.stroke();
    // eye
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(9, -5, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d2b33';
    ctx.beginPath();
    ctx.arc(11, -5, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.beginPath();
    ctx.arc(12, -6.2, 0.9, 0, Math.PI * 2);
    ctx.fill();
    // beak
    ctx.fillStyle = '#ff7a3c';
    ctx.beginPath();
    ctx.moveTo(16, -1); ctx.lineTo(30, 3); ctx.lineTo(16, 8); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e2602a';
    ctx.beginPath();
    ctx.moveTo(16, 4); ctx.lineTo(27, 4.2); ctx.lineTo(16, 8); ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    const t = performance.now() / 1000;

    const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
    sky.addColorStop(0, '#58b4e8');
    sky.addColorStop(0.55, '#93d9f4');
    sky.addColorStop(1, '#d8f2fb');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // sun
    const sun = ctx.createRadialGradient(356, 92, 8, 356, 92, 88);
    sun.addColorStop(0, 'rgba(255, 246, 190, .95)');
    sun.addColorStop(0.35, 'rgba(255, 240, 170, .55)');
    sun.addColorStop(1, 'rgba(255, 240, 170, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(250, 0, 200, 190);
    ctx.fillStyle = '#fff6c4';
    ctx.beginPath();
    ctx.arc(356, 92, 30, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < clouds.length; i++) drawCloud(clouds[i].x, clouds[i].y, clouds[i].s);

    // distant hills
    ctx.fillStyle = '#b5e3c6';
    ctx.beginPath();
    ctx.moveTo(0, GROUND);
    ctx.quadraticCurveTo(70, 372, 160, GROUND);
    ctx.quadraticCurveTo(250, 350, 350, GROUND);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#98d6b0';
    ctx.beginPath();
    ctx.moveTo(110, GROUND);
    ctx.quadraticCurveTo(240, 392, 370, GROUND);
    ctx.quadraticCurveTo(420, 430, W, GROUND);
    ctx.lineTo(W, GROUND);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < pipes.length; i++) drawPipe(pipes[i]);

    // ground
    const gr = ctx.createLinearGradient(0, GROUND, 0, H);
    gr.addColorStop(0, '#f0e0ac');
    gr.addColorStop(1, '#d9c184');
    ctx.fillStyle = gr;
    ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#8ed36a';
    ctx.fillRect(0, GROUND, W, 12);
    ctx.fillStyle = 'rgba(60, 130, 50, .35)';
    for (let i = 0; i < W; i += 18) {
      ctx.beginPath();
      ctx.moveTo(i, GROUND + 12);
      ctx.lineTo(i + 6, GROUND + 20);
      ctx.lineTo(i + 12, GROUND + 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(150, 116, 60, .25)';
    for (let i = 0; i < 9; i++) {
      const sx = (i * 61 + 24) % W;
      ctx.beginPath();
      ctx.arc(sx, GROUND + 34 + (i % 3) * 11, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // bird
    let by = bird.y, bang = bird.angle;
    if (state === 'ready') {
      by = H * 0.42 + (reduced ? 0 : Math.sin(t * 3.2) * 7);
      bang = -0.12;
    }
    drawBird(by, bang);

    // score on the board
    if (state === 'play' || state === 'pause') {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(20, 70, 100, .45)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      ctx.font = '800 46px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(String(score), W / 2, 70);
      ctx.restore();
    }
  }

  /* ---------- input ---------- */
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      if (e.code === 'Space' && e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A')) return;
      e.preventDefault();
      if (state === 'play') flap();
      else if (state === 'ready') startGame();
      else if (state === 'pause') resume();
      else if (state === 'over') newGame(true);
    } else if (e.code === 'KeyP' || e.code === 'Escape') {
      if (state === 'play' || state === 'pause') { e.preventDefault(); togglePause(); }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      newGame(true);
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    if (state === 'play') flap();
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  ovBtn.addEventListener('click', () => { if (ovAction) ovAction(); });
  pauseBtn.addEventListener('click', togglePause);
  restartBtn.addEventListener('click', () => newGame(true));
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') pause(); });

  /* ---------- main loop ---------- */
  function frame(ts) {
    requestAnimationFrame(frame);
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.033, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    draw();
  }

  window.__skyhop = {
    get state() { return state; },
    get score() { return score; },
    get best() { return best; },
    get bird() { return { x: bird.x, y: bird.y, vy: bird.vy }; },
    get pipes() { return pipes.map((p) => ({ x: p.x, gapY: p.gapY, passed: p.passed })); },
    get speed() { return speed; },
    bounds: { W: W, H: H, GROUND: GROUND, PIPE_W: PIPE_W, GAP: GAP, BIRD_X: BIRD_X, BIRD_R: BIRD_R },
    startGame: startGame,
    flap: flap,
    newGame: newGame,
    pause: pause,
    resume: resume
  };

  newGame(false);
  requestAnimationFrame(frame);
})();
</script>
