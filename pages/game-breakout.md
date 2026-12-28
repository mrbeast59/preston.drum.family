---
layout: minigame
title: "Breakout"
permalink: /games/breakout/
accent: "#1f6fd0"
tint: "#e1effc"
desc: "Bounce the ball, break every brick, and keep the ball in play."
---

<style>
  .mg-frame {
    width: min(100%, calc((100dvh - 232px) * .75), 420px);
    width: min(100cqw, calc(100cqh * .75), 420px);
    aspect-ratio: 3 / 4;
  }
  .brk-board {
    display: block;
    width: 100%;
    height: 100%;
    background: #101a2e;
    border-radius: 18px;
    box-shadow: 0 16px 36px rgba(16, 34, 66, .3);
    touch-action: none;
    cursor: pointer;
  }
</style>

<div class="mg-stats">
  <span class="mg-stat">Score <b id="score">0</b></span>
  <span class="mg-stat">Best <b id="best">—</b></span>
  <span class="mg-stat">Lives <b id="lives" aria-label="3 lives">♥♥♥</b></span>
</div>

<div class="mg-stage">
  <div class="mg-frame">
    <canvas id="board" class="brk-board" width="450" height="600" aria-label="Breakout game board. Drag on the board or use the left and right arrow keys to move the paddle. Tap or press Space to launch the ball.">Breakout game board. Drag or use arrow keys to move, Space to launch.</canvas>
    <div class="mg-over" id="overlay">
      <div class="mg-card" role="dialog" aria-labelledby="ovTitle" aria-describedby="ovText">
        <p class="mg-kicker" id="ovKicker">Breakout</p>
        <h2 id="ovTitle">Break some bricks</h2>
        <p class="mg-text" id="ovText">Drag on the board or use the arrow keys to move the paddle. Tap or press Space to launch the ball.</p>
        <button class="mg-cta" id="ovBtn" type="button">Start game</button>
      </div>
    </div>
  </div>
</div>

<p class="mg-hint">Drag or <kbd>←</kbd> <kbd>→</kbd> to move · <kbd>Space</kbd> launch · <kbd>P</kbd> pause · <kbd>R</kbd> restart</p>
<p class="sr-only" id="live" aria-live="polite"></p>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const canvas = $('board');
  const ctx = canvas.getContext('2d');
  const scoreEl = $('score'), bestEl = $('best'), livesEl = $('lives');
  const overlay = $('overlay'), ovKicker = $('ovKicker'), ovTitle = $('ovTitle'), ovText = $('ovText'), ovBtn = $('ovBtn');
  const pauseBtn = $('pauseBtn'), restartBtn = $('restartBtn');
  const live = $('live');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const W = 450, H = 600;
  const SIDE = 24, GAP = 6, COLS = 7, ROWS = 5, BRICK_H = 22, BRICK_TOP = 66;
  const BRICK_W = (W - SIDE * 2 - GAP * (COLS - 1)) / COLS;
  const PADDLE_W = 86, PADDLE_H = 12, PADDLE_Y = 566;
  const BALL_R = 7;
  const BEST_KEY = 'breakout.best.v1';
  const ROW_COLORS = ['#ff6b7a', '#ff9a5a', '#ffd166', '#6ee7a8', '#5fc8ff'];
  const START_LIVES = 3;

  let state = 'ready';
  let score = 0, best = 0, runBest = 0, lives = START_LIVES, level = 1;
  let bricks = [];
  let paddle = { x: W / 2, targetX: W / 2 };
  let ball = { x: W / 2, y: PADDLE_Y - BALL_R - 1, vx: 0, vy: 0, speed: 290, stuck: true };
  let keys = { left: false, right: false };
  let ovAction = null;
  let banner = '', bannerT = 0;
  let dragging = false, dragStart = null, lastTs = 0;
  let shake = 0;

  try {
    const saved = Math.floor(Number(localStorage.getItem(BEST_KEY)));
    if (isFinite(saved) && saved > 0) best = saved;
  } catch (e) {}

  function saveBest(v) {
    try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
  }
  function announce(msg) { live.textContent = msg; }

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
    livesEl.textContent = '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0, START_LIVES - lives));
    livesEl.setAttribute('aria-label', lives + (lives === 1 ? ' life' : ' lives'));
  }
  function updatePauseBtn() {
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

  /* ---------- setup ---------- */
  function buildWall() {
    bricks = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        bricks.push({
          x: SIDE + c * (BRICK_W + GAP),
          y: BRICK_TOP + r * (BRICK_H + GAP),
          w: BRICK_W, h: BRICK_H, row: r, alive: true
        });
      }
    }
  }
  function resetBall() {
    ball.stuck = true;
    ball.vx = 0;
    ball.vy = 0;
    ball.speed = Math.min(430, 290 + (level - 1) * 30);
    ball.x = paddle.x;
    ball.y = PADDLE_Y - BALL_R - 1;
  }
  function newGame(autostart) {
    score = 0;
    lives = START_LIVES;
    level = 1;
    runBest = best;
    paddle.x = W / 2;
    paddle.targetX = W / 2;
    keys.left = false; keys.right = false;
    banner = ''; bannerT = 0;
    shake = 0;
    buildWall();
    resetBall();
    updateHud();
    if (autostart) {
      state = 'play';
      hideOverlay();
      updatePauseBtn();
      announce('New game. Tap or press Space to launch the ball.');
    } else {
      state = 'ready';
      updatePauseBtn();
      showOverlay('Breakout', 'Break some bricks', 'Drag on the board or use the arrow keys to move the paddle. Tap or press Space to launch the ball.', 'Start game', startGame);
    }
  }
  function startGame() {
    if (state === 'ready') {
      state = 'play';
      hideOverlay();
      updatePauseBtn();
    }
    launch();
  }
  function launch() {
    if (state !== 'play' || !ball.stuck) return;
    ball.stuck = false;
    const ang = -Math.PI * (0.35 + Math.random() * 0.3);
    ball.vx = Math.cos(ang) * ball.speed;
    ball.vy = Math.sin(ang) * ball.speed;
    announce('Ball launched.');
  }
  function pause() {
    if (state !== 'play') return;
    state = 'pause';
    updatePauseBtn();
    showOverlay('Breakout', 'Paused', 'The ball is frozen in the air. Take your time.', 'Resume', resume);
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

  function loseLife() {
    lives--;
    updateHud();
    if (lives <= 0) {
      gameOver();
      return;
    }
    resetBall();
    shake = 6;
    announce('Ball lost. ' + lives + (lives === 1 ? ' life' : ' lives') + ' left. Tap or press Space to launch.');
  }
  function gameOver() {
    if (state === 'over') return;
    state = 'over';
    updatePauseBtn();
    const newBest = score > runBest;
    const text = 'You scored ' + score + ' points.' + (newBest ? ' That is a new best!' : ' Best: ' + best + '.');
    showOverlay('Breakout', 'Game over', text, 'Play again', () => newGame(true));
    announce('Game over. Score ' + score + '.');
  }
  function levelUp() {
    addScore(50 * level);
    level++;
    buildWall();
    resetBall();
    banner = 'Level ' + level;
    bannerT = 1.5;
    announce('Level ' + level + '. Tap or press Space to launch.');
  }

  /* ---------- physics ---------- */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function hitBricks() {
    for (let i = 0; i < bricks.length; i++) {
      const b = bricks[i];
      if (!b.alive) continue;
      const cx = clamp(ball.x, b.x, b.x + b.w);
      const cy = clamp(ball.y, b.y, b.y + b.h);
      const dx = ball.x - cx, dy = ball.y - cy;
      if (dx * dx + dy * dy > BALL_R * BALL_R) continue;
      b.alive = false;
      const overlapX = (b.w / 2 + BALL_R) - Math.abs(ball.x - (b.x + b.w / 2));
      const overlapY = (b.h / 2 + BALL_R) - Math.abs(ball.y - (b.y + b.h / 2));
      if (overlapX < overlapY) ball.vx = -ball.vx;
      else ball.vy = -ball.vy;
      addScore(10);
      let left = 0;
      for (let k = 0; k < bricks.length; k++) if (bricks[k].alive) left++;
      if (left === 0) { levelUp(); return true; }
      return true;
    }
    return false;
  }

  function moveBall(h) {
    ball.x += ball.vx * h;
    ball.y += ball.vy * h;

    if (ball.x < BALL_R) { ball.x = BALL_R; ball.vx = Math.abs(ball.vx); }
    if (ball.x > W - BALL_R) { ball.x = W - BALL_R; ball.vx = -Math.abs(ball.vx); }
    if (ball.y < BALL_R) { ball.y = BALL_R; ball.vy = Math.abs(ball.vy); }

    if (ball.vy > 0 && ball.y + BALL_R >= PADDLE_Y && ball.y - BALL_R <= PADDLE_Y + PADDLE_H &&
        ball.x + BALL_R >= paddle.x - PADDLE_W / 2 && ball.x - BALL_R <= paddle.x + PADDLE_W / 2) {
      if (ball.y > PADDLE_Y - 2) {
        ball.y = PADDLE_Y - BALL_R;
        const rel = clamp((ball.x - paddle.x) / (PADDLE_W / 2), -1, 1);
        const ang = rel * (Math.PI / 3);
        const sp = Math.max(240, Math.hypot(ball.vx, ball.vy));
        ball.vx = Math.sin(ang) * sp;
        ball.vy = -Math.cos(ang) * sp;
      }
    }

    if (hitBricks()) return;

    if (ball.y - BALL_R > H + 8) loseLife();
  }

  function update(dt) {
    if (bannerT > 0) bannerT = Math.max(0, bannerT - dt);
    if (state !== 'play') return;
    shake = Math.max(0, shake - dt * 30);

    const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (dir) paddle.targetX = clamp(paddle.targetX + dir * 640 * dt, PADDLE_W / 2, W - PADDLE_W / 2);
    paddle.targetX = clamp(paddle.targetX, PADDLE_W / 2, W - PADDLE_W / 2);
    paddle.x += (paddle.targetX - paddle.x) * Math.min(1, dt * 26);

    if (ball.stuck) {
      ball.x = paddle.x;
      ball.y = PADDLE_Y - BALL_R - 1;
      return;
    }

    const dist = Math.hypot(ball.vx, ball.vy) * dt;
    const steps = Math.max(1, Math.ceil(dist / 5));
    for (let s = 0; s < steps && state === 'play'; s++) moveBall(dt / steps);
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

  function draw() {
    ctx.save();
    if (shake > 0.2 && !reduced) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0e1a30');
    g.addColorStop(0.6, '#132443');
    g.addColorStop(1, '#1a2f55');
    ctx.fillStyle = g;
    ctx.fillRect(-10, -10, W + 20, H + 20);

    ctx.fillStyle = 'rgba(255,255,255,.05)';
    for (let i = 0; i < 26; i++) {
      const sx = (i * 173 + 37) % W, sy = (i * 97 + 23) % (H * 0.6);
      ctx.fillRect(sx, sy, 2, 2);
    }

    const glow = ctx.createRadialGradient(W / 2, 40, 10, W / 2, 40, 320);
    glow.addColorStop(0, 'rgba(95, 200, 255, .16)');
    glow.addColorStop(1, 'rgba(95, 200, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < bricks.length; i++) {
      const b = bricks[i];
      if (!b.alive) continue;
      ctx.fillStyle = ROW_COLORS[b.row % ROW_COLORS.length];
      rr(b.x, b.y, b.w, b.h, 5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.28)';
      rr(b.x + 3, b.y + 2.5, b.w - 6, 4, 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.16)';
      rr(b.x + 3, b.y + b.h - 6, b.w - 6, 3.5, 1.8);
      ctx.fill();
    }

    // paddle
    const px = paddle.x - PADDLE_W / 2;
    ctx.save();
    ctx.shadowColor = 'rgba(110, 180, 255, .55)';
    ctx.shadowBlur = 14;
    const pg = ctx.createLinearGradient(0, PADDLE_Y, 0, PADDLE_Y + PADDLE_H);
    pg.addColorStop(0, '#ffffff');
    pg.addColorStop(1, '#8fc0ff');
    ctx.fillStyle = pg;
    rr(px, PADDLE_Y, PADDLE_W, PADDLE_H, PADDLE_H / 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    rr(px + 8, PADDLE_Y + 2, PADDLE_W - 16, 2.5, 1.5);
    ctx.fill();

    // ball
    ctx.save();
    ctx.shadowColor = 'rgba(255, 255, 255, .85)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, BALL_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const pulse = reduced ? 0 : Math.sin(performance.now() / 380) * 0.25 + 0.75;
    if (state === 'play' && ball.stuck && bannerT <= 0) {
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#dbe9ff';
      ctx.font = '700 17px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tap or press Space to launch', W / 2, 470);
      ctx.restore();
    }
    if (bannerT > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, bannerT / 0.35);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 34px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(banner, W / 2, 330);
      ctx.font = '600 15px "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = '#b9d4f5';
      ctx.fillText('Keep going!', W / 2, 358);
      ctx.restore();
    }

    ctx.restore();
  }

  /* ---------- input ---------- */
  const KEYMAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = KEYMAP[e.code];
    if (k) {
      e.preventDefault();
      keys[k] = true;
    } else if (e.code === 'Space') {
      if (e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A')) return;
      e.preventDefault();
      if (state === 'ready') startGame();
      else if (state === 'play') { if (ball.stuck) launch(); }
      else if (state === 'pause') resume();
      else if (state === 'over') newGame(true);
    } else if (e.code === 'KeyP' || e.code === 'Escape') {
      if (state === 'play' || state === 'pause') { e.preventDefault(); togglePause(); }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      newGame(true);
    }
  });
  window.addEventListener('keyup', (e) => {
    const k = KEYMAP[e.code];
    if (k) keys[k] = false;
  });
  window.addEventListener('blur', () => { keys.left = false; keys.right = false; });

  function logicalX(e) {
    const rect = canvas.getBoundingClientRect();
    return (e.clientX - rect.left) / rect.width * W;
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    dragging = true;
    dragStart = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    paddle.targetX = clamp(logicalX(e), PADDLE_W / 2, W - PADDLE_W / 2);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    e.preventDefault();
    paddle.targetX = clamp(logicalX(e), PADDLE_W / 2, W - PADDLE_W / 2);
  });
  canvas.addEventListener('pointerup', (e) => {
    dragging = false;
    if (!dragStart || dragStart.id !== e.pointerId) { dragStart = null; return; }
    const moved = Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y);
    dragStart = null;
    // A tap launches the ball; a drag only moves the paddle.
    if (state === 'play' && ball.stuck && moved < 12) launch();
  });
  canvas.addEventListener('pointercancel', () => { dragging = false; dragStart = null; });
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

  window.__breakout = {
    get state() { return state; },
    get score() { return score; },
    get best() { return best; },
    get lives() { return lives; },
    get level() { return level; },
    get ball() { return { x: ball.x, y: ball.y, stuck: ball.stuck, vx: ball.vx, vy: ball.vy }; },
    get paddle() { return { x: paddle.x, w: PADDLE_W }; },
    get bricksAlive() { return bricks.filter((b) => b.alive).length; },
    start: startGame,
    launch: launch,
    newGame: newGame,
    pause: pause,
    resume: resume
  };

  newGame(false);
  requestAnimationFrame(frame);
})();
</script>
