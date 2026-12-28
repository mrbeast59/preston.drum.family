---
layout: minigame
title: "Minesweeper"
permalink: /games/minesweeper/
accent: "#3b6fb0"
tint: "#e3edf8"
desc: "Open every safe square on an 8 by 8 field without hitting a mine."
---

<style>
  .ms-flag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 44px;
    padding: 0 13px;
    color: var(--muted);
    background: rgba(255, 255, 255, .82);
    border: 1px solid var(--line);
    border-radius: 999px;
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: .03em;
    white-space: nowrap;
    cursor: pointer;
    touch-action: manipulation;
    transition: background .12s, color .12s, border-color .12s;
  }
  .ms-flag[aria-pressed="true"] { color: #fff; background: var(--accent); border-color: var(--accent); }
  .ms-flag:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .mg-frame {
    width: min(100%, calc(100dvh - 246px), 420px);
    width: min(100cqw, 100cqh, 420px);
    aspect-ratio: 1;
  }
  .ms-board {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 2px;
    width: 100%;
    height: 100%;
    padding: 5px;
    background: #c3d2e0;
    border: 1px solid #b2c3d3;
    border-radius: 14px;
    box-shadow: 0 16px 36px rgba(35, 66, 102, .22);
    touch-action: manipulation;
  }
  .ms-cell {
    display: grid;
    place-items: center;
    min-width: 0;
    padding: 0;
    color: #22364a;
    background: linear-gradient(180deg, #f6f9fc, #dfe9f2);
    border: 1px solid #b5c6d6;
    border-radius: 4px;
    font-size: clamp(13px, 3.8vw, 19px);
    font-weight: 800;
    line-height: 1;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition: background .1s;
  }
  .ms-cell:hover:not(.open) { background: #ffffff; }
  .ms-cell:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; z-index: 1; }
  .ms-cell.open { background: #eef3f8; border-color: #d3dde7; cursor: default; }
  .ms-cell.flag { color: #c0392b; }
  .ms-cell.mine { background: #fbe4e1; }
  .ms-cell.boom { background: #e2574c; border-color: #c44338; }
  .ms-cell.n1 { color: #1f6fd0; }
  .ms-cell.n2 { color: #1f8a4c; }
  .ms-cell.n3 { color: #c0392b; }
  .ms-cell.n4 { color: #6a3fb5; }
  .ms-cell.n5 { color: #a0522d; }
  .ms-cell.n6 { color: #0e8c93; }
  .ms-cell.n7 { color: #333333; }
  .ms-cell.n8 { color: #777777; }
  @media (max-width: 430px) {
    .mg-stats .mg-stat { padding: 6px 9px; gap: 4px; }
    .ms-flag { padding: 0 10px; font-size: 11px; }
  }
</style>

<div class="mg-stats">
  <span class="mg-stat">Time <b id="score">0.0s</b></span>
  <span class="mg-stat">Best <b id="best">—</b></span>
  <span class="mg-stat">Mines <b id="mines">10</b></span>
  <button class="ms-flag" id="flagBtn" type="button" aria-pressed="false">🚩 Flag: off</button>
</div>

<div class="mg-stage">
  <div class="mg-frame">
    <div class="ms-board" id="board" role="group" aria-label="Minesweeper board, 8 by 8 squares, 10 mines. Tap a square to open it."></div>
    <div class="mg-over" id="overlay" hidden>
      <div class="mg-card" role="dialog" aria-labelledby="ovTitle" aria-describedby="ovText">
        <p class="mg-kicker" id="ovKicker">Minesweeper</p>
        <h2 id="ovTitle">Paused</h2>
        <p class="mg-text" id="ovText">The minefield is waiting. Take your time.</p>
        <button class="mg-cta" id="ovBtn" type="button">Resume</button>
      </div>
    </div>
  </div>
</div>

<p class="mg-hint">Tap to open a square. Turn on Flag mode to mark mines, or press <kbd>F</kbd> on a focused square.</p>
<p class="sr-only" id="live" aria-live="polite"></p>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const boardEl = $('board');
  const timeEl = $('score'), bestEl = $('best'), minesEl = $('mines'), flagBtn = $('flagBtn');
  const overlay = $('overlay'), ovKicker = $('ovKicker'), ovTitle = $('ovTitle'), ovText = $('ovText'), ovBtn = $('ovBtn');
  const pauseBtn = $('pauseBtn'), restartBtn = $('restartBtn');
  const live = $('live');

  const SIZE = 8, COUNT = SIZE * SIZE, MINES = 10;
  const BEST_KEY = 'minesweeper.best.v1';

  let cells = [];
  let started = false, state = 'play';
  let flagMode = false;
  let elapsed = 0, lastTimeText = '';
  let flags = 0, opened = 0, boomIdx = -1;
  let best = 0;
  let ovAction = null;
  let lastTs = 0;
  let pressTimer = 0, pressStart = null, pressIdx = -1, longAt = 0, suppressClick = false;

  try {
    const saved = parseFloat(localStorage.getItem(BEST_KEY));
    if (isFinite(saved) && saved > 0) best = saved;
  } catch (e) {}

  function saveBest(v) {
    try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
  }
  function announce(msg) { live.textContent = msg; }

  /* ---------- helpers ---------- */
  function neighbors(i) {
    const r = Math.floor(i / SIZE), c = i % SIZE;
    const out = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push(nr * SIZE + nc);
      }
    }
    return out;
  }

  function buildBoard() {
    boardEl.textContent = '';
    cells = [];
    for (let i = 0; i < COUNT; i++) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'ms-cell';
      el.dataset.i = String(i);
      el.tabIndex = i === 0 ? 0 : -1;
      el.setAttribute('aria-label', 'Row ' + (Math.floor(i / SIZE) + 1) + ' column ' + (i % SIZE + 1) + ', hidden');
      boardEl.appendChild(el);
      cells.push({ mine: false, open: false, flag: false, count: 0, el: el });
    }
  }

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
  function setFlagMode(on) {
    flagMode = on;
    flagBtn.setAttribute('aria-pressed', String(flagMode));
    flagBtn.textContent = flagMode ? '🚩 Flag: on' : '🚩 Flag: off';
  }
  function updateHud() {
    bestEl.textContent = best > 0 ? best.toFixed(1) + 's' : '—';
    minesEl.textContent = String(MINES - flags);
    const paused = state === 'pause';
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.disabled = !(state === 'play' || state === 'pause');
  }
  function updateTime() {
    const txt = elapsed.toFixed(1) + 's';
    if (txt !== lastTimeText) {
      lastTimeText = txt;
      timeEl.textContent = txt;
    }
  }

  /* ---------- rendering ---------- */
  function render() {
    for (let i = 0; i < COUNT; i++) {
      const c = cells[i], el = c.el;
      let cls = 'ms-cell';
      let text = '';
      let label = 'Row ' + (Math.floor(i / SIZE) + 1) + ' column ' + (i % SIZE + 1) + ', ';
      if (c.open) {
        cls += ' open';
        if (c.mine) {
          cls += ' mine';
          if (i === boomIdx) { cls += ' boom'; text = '💥'; label += 'mine, boom'; }
          else { text = '💣'; label += 'mine'; }
        } else if (c.count > 0) {
          cls += ' n' + c.count;
          text = String(c.count);
          label += c.count + (c.count === 1 ? ' nearby mine' : ' nearby mines');
        } else {
          label += 'empty';
        }
      } else if (c.flag) {
        cls += ' flag';
        text = '🚩';
        label += 'flagged';
      } else {
        label += 'hidden';
      }
      el.className = cls;
      el.textContent = text;
      el.setAttribute('aria-label', label);
    }
    updateHud();
    updateTime();
  }

  /* ---------- rules ---------- */
  function placeMines(safe) {
    const banned = new Set(neighbors(safe));
    banned.add(safe);
    const pool = [];
    for (let i = 0; i < COUNT; i++) if (!banned.has(i)) pool.push(i);
    for (let k = pool.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      const tmp = pool[k]; pool[k] = pool[j]; pool[j] = tmp;
    }
    for (let k = 0; k < MINES; k++) cells[pool[k]].mine = true;
    for (let i = 0; i < COUNT; i++) {
      if (cells[i].mine) continue;
      let n = 0;
      const nb = neighbors(i);
      for (let k = 0; k < nb.length; k++) if (cells[nb[k]].mine) n++;
      cells[i].count = n;
    }
  }

  function openCell(i) {
    const stack = [i];
    while (stack.length) {
      const k = stack.pop();
      const c = cells[k];
      if (c.open || c.flag || c.mine) continue;
      c.open = true;
      opened++;
      if (c.count === 0) {
        const nb = neighbors(k);
        for (let j = 0; j < nb.length; j++) {
          const nc = cells[nb[j]];
          if (!nc.open && !nc.flag && !nc.mine) stack.push(nb[j]);
        }
      }
    }
  }

  function toggleFlag(i) {
    if (state !== 'play') return;
    const c = cells[i];
    if (c.open) return;
    c.flag = !c.flag;
    flags += c.flag ? 1 : -1;
    render();
    announce((c.flag ? 'Flagged' : 'Unflagged') + ' row ' + (Math.floor(i / SIZE) + 1) + ', column ' + (i % SIZE + 1) + '.');
  }

  function onCell(i) {
    if (state !== 'play') return;
    const c = cells[i];
    if (c.open) return;
    if (flagMode) { toggleFlag(i); return; }
    if (c.flag) { toggleFlag(i); return; }
    if (!started) {
      placeMines(i);
      started = true;
    }
    if (c.mine) {
      c.open = true;
      boomIdx = i;
      lose();
      return;
    }
    openCell(i);
    if (opened >= COUNT - MINES) { win(); return; }
    render();
  }

  function lose() {
    state = 'over';
    for (let i = 0; i < COUNT; i++) {
      if (cells[i].mine && !cells[i].flag) cells[i].open = true;
    }
    render();
    showOverlay('Minesweeper', 'Boom!', 'You hit a mine at ' + elapsed.toFixed(1) + ' seconds. Try again!', 'Play again', () => newGame(true));
    announce('Boom! You hit a mine.');
  }

  function win() {
    state = 'won';
    let extra = 0;
    for (let i = 0; i < COUNT; i++) {
      if (cells[i].mine && !cells[i].flag) { cells[i].flag = true; extra++; }
    }
    flags += extra;
    const time = Number(elapsed.toFixed(1));
    const newBest = !best || time < best;
    if (newBest) {
      best = time;
      saveBest(best);
    }
    render();
    showOverlay('Minesweeper', 'Minefield cleared!', 'You cleared every safe square in ' + time.toFixed(1) + ' seconds.' + (newBest ? ' That is a new best!' : ' Best: ' + best.toFixed(1) + ' seconds.'), 'Play again', () => newGame(true));
    announce('Minefield cleared in ' + time.toFixed(1) + ' seconds.');
  }

  function newGame() {
    for (let i = 0; i < COUNT; i++) {
      const c = cells[i];
      c.mine = false; c.open = false; c.flag = false; c.count = 0;
    }
    started = false;
    state = 'play';
    elapsed = 0;
    flags = 0;
    opened = 0;
    boomIdx = -1;
    lastTimeText = '';
    cancelPress();
    suppressClick = false;
    setFlagMode(false);
    hideOverlay();
    render();
    announce('New minefield. Tap a square to start.');
  }

  function cancelPress() {
    clearTimeout(pressTimer);
    pressTimer = 0;
    pressStart = null;
    pressIdx = -1;
  }

  function pause() {
    if (state !== 'play') return;
    state = 'pause';
    cancelPress();
    updateHud();
    showOverlay('Minesweeper', 'Paused', 'The minefield is waiting. Take your time.', 'Resume', resume);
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

  /* ---------- input ---------- */
  flagBtn.addEventListener('click', () => {
    setFlagMode(!flagMode);
    announce(flagMode ? 'Flag mode on. Tap a square to flag it.' : 'Flag mode off. Tap a square to open it.');
  });

  boardEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    if (suppressClick) { suppressClick = false; return; }
    onCell(Number(btn.dataset.i));
  });

  boardEl.addEventListener('contextmenu', (e) => {
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    e.preventDefault();
    if (performance.now() - longAt < 900) return;
    toggleFlag(Number(btn.dataset.i));
  });

  boardEl.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    cancelPress();
    pressIdx = Number(btn.dataset.i);
    pressStart = { x: e.clientX, y: e.clientY };
    suppressClick = false;
    pressTimer = setTimeout(() => {
      longAt = performance.now();
      if (state === 'play' && pressIdx >= 0 && !cells[pressIdx].open) {
        suppressClick = true;
        toggleFlag(pressIdx);
        try { if (navigator.vibrate) navigator.vibrate(8); } catch (err) {}
      }
      cancelPress();
    }, 480);
  });
  boardEl.addEventListener('pointermove', (e) => {
    if (!pressStart) return;
    if (Math.hypot(e.clientX - pressStart.x, e.clientY - pressStart.y) > 10) cancelPress();
  });
  boardEl.addEventListener('pointerup', cancelPress);
  boardEl.addEventListener('pointercancel', cancelPress);

  boardEl.addEventListener('focusin', (e) => {
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    const idx = Number(btn.dataset.i);
    for (let i = 0; i < COUNT; i++) cells[i].el.tabIndex = i === idx ? 0 : -1;
  });

  boardEl.addEventListener('keydown', (e) => {
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    const i = Number(btn.dataset.i);
    let r = Math.floor(i / SIZE), c = i % SIZE;
    let handled = true;
    if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(SIZE - 1, c + 1);
    else if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(SIZE - 1, r + 1);
    else handled = false;
    if (handled) {
      e.preventDefault();
      cells[r * SIZE + c].el.focus();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFlag(i);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (state === 'play' || state === 'pause') { e.preventDefault(); togglePause(); }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      newGame();
    } else if (e.code === 'Space') {
      if (e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A')) return;
      e.preventDefault();
      if (state === 'play' || state === 'pause') togglePause();
      else if (!overlay.hidden) newGame();
    }
  });

  ovBtn.addEventListener('click', () => { if (ovAction) ovAction(); });
  pauseBtn.addEventListener('click', togglePause);
  restartBtn.addEventListener('click', newGame);
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') pause(); });

  /* ---------- main loop ---------- */
  function frame(ts) {
    requestAnimationFrame(frame);
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (state === 'play' && started) {
      elapsed += dt;
      updateTime();
    }
  }

  window.__mines = {
    get state() { return state; },
    get cells() { return cells.map((c) => ({ mine: c.mine, open: c.open, flag: c.flag, count: c.count })); },
    get elapsed() { return elapsed; },
    get best() { return best; },
    get flags() { return flags; },
    get flagMode() { return flagMode; },
    size: SIZE,
    mines: MINES,
    onCell: onCell,
    toggleFlag: toggleFlag,
    newGame: newGame
  };

  buildBoard();
  render();
  newGame();
  requestAnimationFrame(frame);
})();
</script>
