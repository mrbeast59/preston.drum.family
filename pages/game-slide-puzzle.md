---
layout: minigame
title: "Slide Puzzle"
permalink: /games/slide-puzzle/
accent: "#c2542c"
tint: "#fbe9df"
desc: "Slide the 15 numbered tiles into order, with the gap in the bottom right."
---

<style>
  .mg-frame {
    width: min(100%, calc(100dvh - 236px), 440px);
    width: min(100cqw, 100cqh, 440px);
    aspect-ratio: 1;
  }
  .puz-board {
    --gap: clamp(5px, 1.8vw, 9px);
    --pad: clamp(7px, 2.4vw, 11px);
    position: relative;
    width: 100%;
    height: 100%;
    background: linear-gradient(160deg, #8a4b2e, #6f371f);
    border-radius: 18px;
    box-shadow: 0 16px 36px rgba(90, 40, 15, .28), inset 0 2px 0 rgba(255, 255, 255, .16);
    touch-action: none;
  }
  .puz-tiles { position: absolute; inset: var(--pad); }
  .puz-tile {
    position: absolute;
    top: 0;
    left: 0;
    display: grid;
    place-items: center;
    width: calc((100% - 3 * var(--gap)) / 4);
    height: calc((100% - 3 * var(--gap)) / 4);
    padding: 0;
    color: #6b3413;
    background: linear-gradient(180deg, #fff4e2, #f4d5a8);
    border: 1px solid #d9a76c;
    border-radius: clamp(7px, 2vw, 11px);
    box-shadow: 0 3px 0 #bd8850, 0 5px 10px rgba(70, 30, 8, .2);
    transform: translate(calc(var(--c, 0) * (100% + var(--gap))), calc(var(--r, 0) * (100% + var(--gap))));
    transition: transform .13s ease;
    font-size: clamp(22px, 7.5vw, 40px);
    font-weight: 800;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    will-change: transform;
  }
  .puz-tile:hover { filter: brightness(1.04); }
  .puz-tile:focus-visible { outline: 2px solid #ffffff; outline-offset: -4px; z-index: 2; }
</style>

<div class="mg-stats">
  <span class="mg-stat">Moves <b id="score">0</b></span>
  <span class="mg-stat">Best <b id="best">—</b></span>
</div>

<div class="mg-stage">
  <div class="mg-frame">
    <div class="puz-board" id="board" role="group" aria-label="Sliding tile puzzle. Put the numbers 1 to 15 in order with the empty gap in the bottom right corner. Tap a tile in the same row or column as the gap, or use the arrow keys.">
      <div class="puz-tiles" id="tiles"></div>
    </div>
    <div class="mg-over" id="overlay" hidden>
      <div class="mg-card" role="dialog" aria-labelledby="ovTitle" aria-describedby="ovText">
        <p class="mg-kicker" id="ovKicker">Slide Puzzle</p>
        <h2 id="ovTitle">Paused</h2>
        <p class="mg-text" id="ovText">The tiles are waiting. Take your time.</p>
        <button class="mg-cta" id="ovBtn" type="button">Resume</button>
      </div>
    </div>
  </div>
</div>

<p class="mg-hint">Tap a tile in the gap's row or column. Arrow keys move the gap. <kbd>P</kbd> pause · <kbd>R</kbd> shuffle</p>
<p class="sr-only" id="live" aria-live="polite"></p>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const boardEl = $('board'), tilesEl = $('tiles');
  const scoreEl = $('score'), bestEl = $('best');
  const overlay = $('overlay'), ovKicker = $('ovKicker'), ovTitle = $('ovTitle'), ovText = $('ovText'), ovBtn = $('ovBtn');
  const pauseBtn = $('pauseBtn'), restartBtn = $('restartBtn');
  const live = $('live');

  const SIZE = 4, COUNT = SIZE * SIZE;
  const BEST_KEY = 'slide-puzzle.best.v1';

  let board = [];
  let blank = 15;
  let els = new Map();
  let moves = 0, best = 0;
  let state = 'play';
  let ovAction = null;

  try {
    const saved = Math.floor(Number(localStorage.getItem(BEST_KEY)));
    if (isFinite(saved) && saved > 0) best = saved;
  } catch (e) {}

  function saveBest(v) {
    try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
  }
  function announce(msg) { live.textContent = msg; }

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
    scoreEl.textContent = String(moves);
    bestEl.textContent = best > 0 ? String(best) : '—';
    const paused = state === 'pause';
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.disabled = !(state === 'play' || state === 'pause');
  }

  /* ---------- tiles ---------- */
  function buildTiles() {
    tilesEl.textContent = '';
    els.clear();
    for (let v = 1; v < COUNT; v++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'puz-tile';
      btn.textContent = String(v);
      btn.dataset.v = String(v);
      btn.addEventListener('click', () => {
        const pos = board.indexOf(v);
        tapTile(pos);
      });
      tilesEl.appendChild(btn);
      els.set(v, btn);
    }
  }
  function syncEls() {
    for (let v = 1; v < COUNT; v++) {
      const pos = board.indexOf(v);
      const el = els.get(v);
      el.style.setProperty('--r', String(Math.floor(pos / SIZE)));
      el.style.setProperty('--c', String(pos % SIZE));
      el.setAttribute('aria-label', 'Tile ' + v + ', row ' + (Math.floor(pos / SIZE) + 1) + ', column ' + (pos % SIZE + 1));
    }
  }
  function isSolved() {
    for (let i = 0; i < COUNT - 1; i++) if (board[i] !== i + 1) return false;
    return board[COUNT - 1] === 0;
  }

  function shuffleBoard() {
    board = [];
    for (let v = 1; v < COUNT; v++) board.push(v);
    board.push(0);
    blank = COUNT - 1;
    let last = -1;
    for (let k = 0; k < 260; k++) {
      const nb = [];
      const r = Math.floor(blank / SIZE), c = blank % SIZE;
      if (r > 0) nb.push(blank - SIZE);
      if (r < SIZE - 1) nb.push(blank + SIZE);
      if (c > 0) nb.push(blank - 1);
      if (c < SIZE - 1) nb.push(blank + 1);
      const options = nb.filter((p) => p !== last);
      const list = options.length ? options : nb;
      const next = list[Math.floor(Math.random() * list.length)];
      board[blank] = board[next];
      board[next] = 0;
      last = blank;
      blank = next;
    }
    if (isSolved()) {
      const r = Math.floor(blank / SIZE), c = blank % SIZE;
      const next = c > 0 ? blank - 1 : blank + 1;
      board[blank] = board[next];
      board[next] = 0;
      blank = next;
    }
  }

  function afterMove() {
    syncEls();
    updateHud();
    if (isSolved()) win();
  }

  function tapTile(pos) {
    if (state !== 'play' || pos < 0 || pos === blank) return;
    const br = Math.floor(blank / SIZE), bc = blank % SIZE;
    const r = Math.floor(pos / SIZE), c = pos % SIZE;
    if (r !== br && c !== bc) return;
    let cur = blank;
    if (r === br) {
      const step = c > bc ? 1 : -1;
      while (cur !== pos) {
        const next = cur + step;
        board[cur] = board[next];
        board[next] = 0;
        cur = next;
        moves++;
      }
    } else {
      const step = r > br ? SIZE : -SIZE;
      while (cur !== pos) {
        const next = cur + step;
        board[cur] = board[next];
        board[next] = 0;
        cur = next;
        moves++;
      }
    }
    blank = pos;
    afterMove();
  }

  function moveBlank(dr, dc) {
    if (state !== 'play') return;
    const br = Math.floor(blank / SIZE), bc = blank % SIZE;
    const nr = br + dr, nc = bc + dc;
    if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) return;
    const pos = nr * SIZE + nc;
    board[blank] = board[pos];
    board[pos] = 0;
    blank = pos;
    moves++;
    afterMove();
  }

  function win() {
    state = 'over';
    const m = moves;
    const newBest = !best || m < best;
    if (newBest) {
      best = m;
      saveBest(best);
    }
    updateHud();
    showOverlay('Slide Puzzle', 'Solved!', 'You put all 15 tiles in order in ' + m + (m === 1 ? ' move.' : ' moves.') + (newBest ? ' That is a new best!' : ' Best: ' + best + ' moves.'), 'Play again', newGame);
    announce('Solved in ' + m + ' moves.');
  }

  function newGame() {
    shuffleBoard();
    moves = 0;
    state = 'play';
    hideOverlay();
    syncEls();
    updateHud();
    announce('New puzzle. Slide the tiles into order from 1 to 15.');
  }

  function pause() {
    if (state !== 'play') return;
    state = 'pause';
    updateHud();
    showOverlay('Slide Puzzle', 'Paused', 'The tiles are waiting. Take your time.', 'Resume', resume);
    announce('Paused');
  }
  function resume() {
    if (state !== 'pause') return;
    state = 'play';
    hideOverlay();
    updateHud();
    announce('Resumed');
  }
  function togglePause() {
    if (state === 'play') pause();
    else if (state === 'pause') resume();
  }

  function setBoard(arr) {
    if (!Array.isArray(arr) || arr.length !== COUNT) return false;
    const seen = new Set(arr);
    if (seen.size !== COUNT) return false;
    for (let i = 0; i < COUNT; i++) if (!Number.isInteger(arr[i]) || arr[i] < 0 || arr[i] >= COUNT) return false;
    board = arr.slice();
    blank = board.indexOf(0);
    moves = 0;
    state = 'play';
    hideOverlay();
    syncEls();
    updateHud();
    return true;
  }

  /* ---------- input ---------- */
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); moveBlank(0, -1); }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); moveBlank(0, 1); }
    else if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); moveBlank(-1, 0); }
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); moveBlank(1, 0); }
    else if (e.code === 'KeyP' || e.code === 'Escape') {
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

  boardEl.addEventListener('pointerdown', (e) => {
    const tile = e.target.closest('.puz-tile');
    if (!tile) return;
    if (e.pointerType === 'mouse') e.preventDefault();
  });

  ovBtn.addEventListener('click', () => { if (ovAction) ovAction(); });
  pauseBtn.addEventListener('click', togglePause);
  restartBtn.addEventListener('click', newGame);
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') pause(); });

  window.__puzzle = {
    get state() { return state; },
    get board() { return board.slice(); },
    get blank() { return blank; },
    get moves() { return moves; },
    get best() { return best; },
    tapTile: tapTile,
    moveBlank: moveBlank,
    newGame: newGame,
    setBoard: setBoard
  };

  buildTiles();
  newGame();
})();
</script>
