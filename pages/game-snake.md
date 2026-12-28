---
layout: minigame
title: "Snake"
permalink: /games/snake/
accent: "#1f8a70"
tint: "#e2f3eb"
desc: "Eat apples, grow longer, and do not hit the walls or yourself."
---

<style>
  .mg-frame {
    width: min(100%, calc(100dvh - 236px), 480px);
    width: min(100cqw, 100cqh, 480px);
    aspect-ratio: 1;
  }
  .snake-board {
    display: block;
    width: 100%;
    height: 100%;
    background: #10231d;
    border-radius: 18px;
    box-shadow: 0 16px 36px rgba(16, 44, 34, .26);
    touch-action: none;
    cursor: pointer;
  }
  @media (prefers-reduced-motion: reduce) { .snake-board { transition: none; } }
</style>

<div class="mg-stats">
  <span class="mg-stat">Score <b id="score">0</b></span>
  <span class="mg-stat">Best <b id="best">—</b></span>
</div>

<div class="mg-stage">
  <div class="mg-frame">
    <canvas id="board" class="snake-board" width="720" height="720" aria-label="Snake game board. Swipe or use the arrow keys to steer the snake to the apples.">Snake game board. Use the arrow keys or swipe to steer.</canvas>
    <div class="mg-over" id="overlay">
      <div class="mg-card" role="dialog" aria-labelledby="ovTitle" aria-describedby="ovText">
        <p class="mg-kicker" id="ovKicker">Snake</p>
        <h2 id="ovTitle">Ready to slither?</h2>
        <p class="mg-text" id="ovText">Swipe the board or press an arrow key to start.</p>
        <button class="mg-cta" id="ovBtn" type="button">Start game</button>
      </div>
    </div>
  </div>
</div>

<p class="mg-hint">Swipe or use the arrow keys · <kbd>Space</kbd> start or pause · <kbd>R</kbd> restart</p>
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

  const W = 720, H = 720, N = 18, CELL = W / N;
  const BEST_KEY = 'snake.best.v1';

  let snake = [], dir = { x: 1, y: 0 }, queue = [], food = null;
  let score = 0, best = 0, runBest = 0, stepMs = 150, acc = 0;
  let state = 'ready';
  let ovAction = null;
  let lastTs = 0;
  let pointer = null;

  try {
    const saved = Math.floor(Number(localStorage.getItem(BEST_KEY)));
    if (isFinite(saved) && saved > 0) best = saved;
  } catch (e) {}

  function saveBest(v) {
    try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
  }
  function announce(msg) { live.textContent = msg; }

  /* ---------- canvas setup ---------- */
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
  }
  function updatePauseBtn() {
    const paused = state === 'pause';
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.disabled = !(state === 'play' || state === 'pause');
  }

  /* ---------- game setup ---------- */
  function clearBoard() {
    snake = [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }];
    dir = { x: 1, y: 0 };
    queue = [];
    acc = 0;
    stepMs = 150;
    placeFood();
  }
  function placeFood() {
    const taken = new Set(snake.map((s) => s.x + ',' + s.y));
    const free = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!taken.has(x + ',' + y)) free.push({ x: x, y: y });
    food = free.length ? free[Math.floor(Math.random() * free.length)] : null;
  }
  function reset(autostart) {
    clearBoard();
    score = 0;
    runBest = best;
    updateHud();
    if (autostart) {
      beginWith(1, 0);
    } else {
      state = 'ready';
      updatePauseBtn();
      showOverlay('Snake', 'Ready to slither?', 'Swipe the board or press an arrow key to start.', 'Start game', () => beginWith(1, 0));
    }
  }
  function beginWith(dx, dy) {
    dir = { x: dx, y: dy };
    queue = [];
    snake = [{ x: 8, y: 9 }, { x: 8 - dx, y: 9 - dy }, { x: 8 - dx * 2, y: 9 - dy * 2 }];
    state = 'play';
    acc = 0;
    lastTs = 0;
    hideOverlay();
    updatePauseBtn();
    announce('Go!');
  }
  function pause() {
    if (state !== 'play') return;
    state = 'pause';
    updatePauseBtn();
    showOverlay('Snake', 'Paused', 'The snake is waiting. Take your time.', 'Resume', resume);
    announce('Paused');
  }
  function resume() {
    if (state !== 'pause') return;
    state = 'play';
    lastTs = 0;
    hideOverlay();
    updatePauseBtn();
    announce('Resumed');
  }
  function togglePause() {
    if (state === 'play') pause();
    else if (state === 'pause') resume();
  }

  function turn(nx, ny) {
    if (state === 'ready') { beginWith(nx, ny); return; }
    if (state !== 'play') return;
    const base = queue.length ? queue[queue.length - 1] : dir;
    if ((nx === base.x && ny === base.y) || (nx === -base.x && ny === -base.y)) return;
    if (nx === -dir.x && ny === -dir.y && queue.length === 0) return;
    if (queue.length < 2) queue.push({ x: nx, y: ny });
  }

  function step() {
    if (queue.length) {
      const nd = queue.shift();
      if (!(nd.x === -dir.x && nd.y === -dir.y)) dir = nd;
    }
    const head = snake[0];
    const nx = head.x + dir.x, ny = head.y + dir.y;
    if (nx < 0 || ny < 0 || nx >= N || ny >= N) { die(); return; }
    const eating = food && nx === food.x && ny === food.y;
    const body = eating ? snake : snake.slice(0, -1);
    for (let i = 0; i < body.length; i++) {
      if (body[i].x === nx && body[i].y === ny) { die(); return; }
    }
    snake.unshift({ x: nx, y: ny });
    if (eating) {
      score += 10;
      if (score > best) {
        best = score;
        saveBest(best);
      }
      stepMs = Math.max(70, 150 - Math.floor(score / 50) * 8);
      updateHud();
      if (snake.length >= N * N) { win(); return; }
      placeFood();
    } else {
      snake.pop();
    }
  }

  function die() {
    state = 'over';
    updatePauseBtn();
    const newBest = score > runBest;
    const text = score > 0
      ? 'You scored ' + score + ' points.' + (newBest ? ' That is a new best!' : ' Best: ' + best + '.')
      : 'You hit something right away. Try again!';
    showOverlay('Snake', 'Game over', text, 'Play again', () => reset(true));
    announce('Game over. Score ' + score + '.');
  }
  function win() {
    state = 'over';
    updatePauseBtn();
    showOverlay('Snake', 'You win!', 'You filled the whole board with ' + score + ' points. Amazing!', 'Play again', () => reset(true));
    announce('You win! Score ' + score + '.');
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
  function mix(t) {
    const a = [72, 190, 118], b = [42, 146, 98];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }
  function draw() {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#13291f');
    g.addColorStop(1, '#0b1915');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if ((x + y) % 2 === 0) {
          ctx.fillStyle = 'rgba(255,255,255,.022)';
          ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        }
      }
    }

    if (food) {
      const bob = reduced ? 0 : Math.sin(performance.now() / 220) * 2.5;
      const cx = food.x * CELL + CELL / 2, cy = food.y * CELL + CELL / 2 + bob;
      ctx.save();
      ctx.shadowColor = 'rgba(255, 93, 93, .55)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#ff5d5d';
      ctx.beginPath();
      ctx.arc(cx, cy + 2, CELL * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.beginPath();
      ctx.ellipse(cx - CELL * 0.1, cy - CELL * 0.06, CELL * 0.07, CELL * 0.045, -0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6fd68a';
      ctx.beginPath();
      ctx.ellipse(cx + CELL * 0.04, cy - CELL * 0.26, CELL * 0.11, CELL * 0.055, -0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7a4a2a';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy - CELL * 0.2);
      ctx.lineTo(cx, cy - CELL * 0.33);
      ctx.stroke();
    }

    const pad = CELL * 0.09;
    for (let i = snake.length - 1; i >= 0; i--) {
      const s = snake[i];
      const t = snake.length > 1 ? i / (snake.length - 1) : 0;
      const x = s.x * CELL + pad, y = s.y * CELL + pad, sz = CELL - pad * 2;
      if (i === 0) {
        ctx.save();
        ctx.shadowColor = 'rgba(127, 224, 143, .35)';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#8ce89a';
        rr(x, y, sz, sz, CELL * 0.3);
        ctx.fill();
        ctx.restore();
        const cx = x + sz / 2, cy = y + sz / 2;
        const px = -dir.y, py = dir.x;
        const e1x = cx + dir.x * sz * 0.18 + px * sz * 0.2, e1y = cy + dir.y * sz * 0.18 + py * sz * 0.2;
        const e2x = cx + dir.x * sz * 0.18 - px * sz * 0.2, e2y = cy + dir.y * sz * 0.18 - py * sz * 0.2;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(e1x, e1y, sz * 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(e2x, e2y, sz * 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#10231d';
        ctx.beginPath(); ctx.arc(e1x + dir.x * sz * 0.04, e1y + dir.y * sz * 0.04, sz * 0.06, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(e2x + dir.x * sz * 0.04, e2y + dir.y * sz * 0.04, sz * 0.06, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = mix(t);
        rr(x, y, sz, sz, CELL * 0.26);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.1)';
        rr(x + sz * 0.16, y + sz * 0.12, sz * 0.68, sz * 0.2, sz * 0.1);
        ctx.fill();
      }
    }

    if (state === 'pause') {
      ctx.fillStyle = 'rgba(8, 18, 15, .35)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ---------- input ---------- */
  const DIRS = {
    ArrowUp: [0, -1], KeyW: [0, -1],
    ArrowDown: [0, 1], KeyS: [0, 1],
    ArrowLeft: [-1, 0], KeyA: [-1, 0],
    ArrowRight: [1, 0], KeyD: [1, 0]
  };
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const d = DIRS[e.code];
    if (d) {
      e.preventDefault();
      if (state === 'ready') beginWith(d[0], d[1]);
      else if (state === 'play') turn(d[0], d[1]);
    } else if (e.code === 'Space') {
      if (e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A')) return;
      e.preventDefault();
      if (state === 'ready') beginWith(1, 0);
      else if (state === 'play' || state === 'pause') togglePause();
      else if (state === 'over') reset(true);
    } else if (e.code === 'KeyP' || e.code === 'Escape') {
      if (state === 'play' || state === 'pause') { e.preventDefault(); togglePause(); }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      reset(true);
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!pointer || pointer.id !== e.pointerId) return;
    const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y;
    pointer = null;
    const dist = Math.hypot(dx, dy);
    if (dist < 16) {
      if (state === 'ready') beginWith(1, 0);
      return;
    }
    const nx = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0;
    const ny = nx === 0 ? Math.sign(dy) : 0;
    if (state === 'ready') beginWith(nx, ny);
    else turn(nx, ny);
  });
  canvas.addEventListener('pointercancel', () => { pointer = null; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // A swipe anywhere over the board area (including the ready card) starts the game in that direction.
  let readyPointer = null;
  overlay.addEventListener('pointerdown', (e) => {
    if (state !== 'ready' || (e.target.closest && e.target.closest('button'))) return;
    readyPointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  overlay.addEventListener('pointerup', (e) => {
    if (!readyPointer || readyPointer.id !== e.pointerId) { readyPointer = null; return; }
    const dx = e.clientX - readyPointer.x, dy = e.clientY - readyPointer.y;
    readyPointer = null;
    if (state !== 'ready' || Math.hypot(dx, dy) < 16) return;
    const nx = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0;
    const ny = nx === 0 ? Math.sign(dy) : 0;
    beginWith(nx, ny);
  });
  overlay.addEventListener('pointercancel', () => { readyPointer = null; });

  ovBtn.addEventListener('click', () => { if (ovAction) ovAction(); });
  pauseBtn.addEventListener('click', togglePause);
  restartBtn.addEventListener('click', () => reset(true));
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') pause(); });

  /* ---------- main loop ---------- */
  function frame(ts) {
    requestAnimationFrame(frame);
    if (state === 'play') {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      acc += dt * 1000;
      let guard = 0;
      while (acc >= stepMs && state === 'play' && guard++ < 4) {
        acc -= stepMs;
        step();
      }
    }
    draw();
  }

  window.__snake = {
    get state() { return state; },
    get score() { return score; },
    get best() { return best; },
    get snake() { return snake.map((s) => ({ x: s.x, y: s.y })); },
    get food() { return food ? { x: food.x, y: food.y } : null; },
    beginWith: beginWith,
    turn: turn,
    reset: reset,
    step: () => { if (state === 'play') step(); }
  };

  reset(false);
  requestAnimationFrame(frame);
})();
</script>
