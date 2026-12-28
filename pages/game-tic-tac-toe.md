---
layout: minigame
title: "Tic-Tac-Toe"
permalink: /games/tic-tac-toe/
accent: "#6a57d8"
tint: "#ece9fc"
desc: "Take on the computer. You are X. Get three in a row to win."
---

<style>
  .mg-frame {
    width: min(100%, calc(100dvh - 240px), 380px);
    width: min(100cqw, 100cqh, 380px);
    aspect-ratio: 1;
  }
  .ttt {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(6px, 2vw, 10px);
    width: 100%;
    height: 100%;
    padding: clamp(6px, 2vw, 10px);
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 20px;
    box-shadow: 0 16px 36px rgba(60, 48, 130, .16);
    touch-action: manipulation;
  }
  .ttt-cell {
    display: grid;
    place-items: center;
    min-width: 0;
    padding: 0;
    color: var(--ink);
    background: #f5f3fc;
    border: 1px solid #e5e1f5;
    border-radius: 14px;
    font-size: clamp(34px, 11vw, 58px);
    font-weight: 800;
    line-height: 1;
    cursor: pointer;
    touch-action: manipulation;
    transition: background .12s, border-color .12s, transform .1s;
  }
  .ttt-cell[aria-disabled="false"]:hover { background: #ede9fb; border-color: #cfc7ef; }
  .ttt-cell[aria-disabled="false"]:active { transform: scale(.97); }
  .ttt-cell[aria-disabled="true"] { cursor: default; }
  .ttt-cell.x { color: #6a57d8; background: #f3f0ff; border-color: #cfc5f5; }
  .ttt-cell.o { color: #d4552a; background: #fdf3ee; border-color: #f1cdbd; }
  .ttt-cell.win { box-shadow: inset 0 0 0 3px #9c8cf0; background: #ece8ff; }
  .ttt-cell.o.win { box-shadow: inset 0 0 0 3px #f0a17f; background: #fdeee6; }
  .ttt-cell:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; z-index: 1; }
  .ttt-record { display: block; margin-top: 2px; color: var(--muted); font-weight: 600; }
</style>

<div class="mg-stats">
  <span class="mg-stat">Streak <b id="score">0</b></span>
  <span class="mg-stat">Best streak <b id="best">—</b></span>
</div>

<div class="mg-stage">
  <div class="mg-frame">
  <div class="ttt" id="board" role="group" aria-label="Tic-Tac-Toe board. You are X and you go first. Tap a square, or use the arrow keys and Enter.">
    <button class="ttt-cell" type="button" data-i="0" aria-label="Row 1, column 1, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="1" aria-label="Row 1, column 2, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="2" aria-label="Row 1, column 3, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="3" aria-label="Row 2, column 1, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="4" aria-label="Row 2, column 2, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="5" aria-label="Row 2, column 3, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="6" aria-label="Row 3, column 1, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="7" aria-label="Row 3, column 2, empty" aria-disabled="false"></button>
    <button class="ttt-cell" type="button" data-i="8" aria-label="Row 3, column 3, empty" aria-disabled="false"></button>
  </div>
  <div class="mg-over" id="overlay" hidden>
    <div class="mg-card" role="dialog" aria-labelledby="ovTitle" aria-describedby="ovText">
      <p class="mg-kicker" id="ovKicker">Tic-Tac-Toe</p>
      <h2 id="ovTitle">Paused</h2>
      <p class="mg-text" id="ovText">Take your time.</p>
      <button class="mg-cta" id="ovBtn" type="button">Resume</button>
    </div>
  </div>
  </div>
</div>

<p class="mg-hint">Tap a square. Arrow keys and <kbd>Enter</kbd> work too. You are X and go first.<span class="ttt-record" id="record">Wins 0 · Draws 0 · Losses 0</span></p>
<p class="sr-only" id="live" aria-live="polite"></p>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const boardEl = $('board');
  const cells = Array.from(document.querySelectorAll('.ttt-cell'));
  const scoreEl = $('score'), bestEl = $('best'), recordEl = $('record');
  const overlay = $('overlay'), ovKicker = $('ovKicker'), ovTitle = $('ovTitle'), ovText = $('ovText'), ovBtn = $('ovBtn');
  const pauseBtn = $('pauseBtn'), restartBtn = $('restartBtn');
  const live = $('live');

  const BEST_KEY = 'tic-tac-toe.best.v1';
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

  let board = ['', '', '', '', '', '', '', '', ''];
  let state = 'play';        // play | pause | over
  let turn = 'X';
  let thinkT = 0;
  let result = null;         // { winner: 'X' | 'O' | 'draw', line: [] }
  let showT = 0;
  let streak = 0, best = 0;
  let record = { w: 0, d: 0, l: 0 };
  let ovAction = null;
  let lastTs = 0;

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
    scoreEl.textContent = String(streak);
    bestEl.textContent = best > 0 ? String(best) : '—';
    recordEl.textContent = 'Wins ' + record.w + ' · Draws ' + record.d + ' · Losses ' + record.l;
  }
  function updatePauseBtn() {
    const paused = state === 'pause';
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.disabled = !(state === 'play' || state === 'pause');
  }
  function rowCol(i) {
    return 'Row ' + (Math.floor(i / 3) + 1) + ', column ' + (i % 3 + 1);
  }
  function updateCells() {
    const myTurn = state === 'play' && turn === 'X' && !result;
    cells.forEach((el, i) => {
      el.setAttribute('aria-disabled', String(!myTurn || !!board[i]));
    });
  }

  /* ---------- rules ---------- */
  function winnerOf(b) {
    for (let k = 0; k < LINES.length; k++) {
      const L = LINES[k];
      if (b[L[0]] && b[L[0]] === b[L[1]] && b[L[1]] === b[L[2]]) return { winner: b[L[0]], line: L };
    }
    for (let i = 0; i < 9; i++) if (!b[i]) return null;
    return { winner: 'draw', line: [] };
  }
  function minimax(b, player) {
    const w = winnerOf(b);
    if (w) {
      if (w.winner === 'draw') return 0;
      return w.winner === 'O' ? 10 : -10;
    }
    let bestScore = player === 'O' ? -Infinity : Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = player;
      const s = minimax(b, player === 'O' ? 'X' : 'O');
      b[i] = '';
      if (player === 'O') { if (s > bestScore) bestScore = s; }
      else if (s < bestScore) bestScore = s;
    }
    return bestScore;
  }
  function chooseMove() {
    const empties = [];
    for (let i = 0; i < 9; i++) if (!board[i]) empties.push(i);
    if (!empties.length) return -1;
    // The computer slips now and then, so a careful player can win.
    if (Math.random() < 0.25) return empties[Math.floor(Math.random() * empties.length)];
    let bestScore = -Infinity;
    let choices = [];
    for (let k = 0; k < empties.length; k++) {
      const i = empties[k];
      board[i] = 'O';
      const s = minimax(board, 'X');
      board[i] = '';
      if (s > bestScore) { bestScore = s; choices = [i]; }
      else if (s === bestScore) choices.push(i);
    }
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function place(i, mark) {
    if (i < 0 || i > 8 || board[i] || result) return;
    board[i] = mark;
    const el = cells[i];
    el.textContent = mark;
    el.classList.add(mark === 'X' ? 'x' : 'o');
    el.setAttribute('aria-label', rowCol(i) + ', ' + (mark === 'X' ? 'your X' : 'computer O'));
    const w = winnerOf(board);
    if (w) { finish(w); return; }
    turn = mark === 'X' ? 'O' : 'X';
    if (turn === 'O') thinkT = 0.45;
    updateCells();
  }

  function finish(w) {
    result = w;
    state = 'over';
    showT = 0.7;
    if (w.winner === 'X') {
      streak++;
      record.w++;
      if (streak > best) {
        best = streak;
        saveBest(best);
      }
      w.line.forEach((i) => cells[i].classList.add('win'));
      announce('You win! Streak ' + streak + '.');
    } else if (w.winner === 'O') {
      streak = 0;
      record.l++;
      w.line.forEach((i) => cells[i].classList.add('win'));
      announce('The computer wins this round.');
    } else {
      streak = 0;
      record.d++;
      announce('It is a draw.');
    }
    updateHud();
    updateCells();
    updatePauseBtn();
  }

  function showResult() {
    if (!result) return;
    let title, text;
    if (result.winner === 'X') {
      title = 'You win!';
      text = (streak === 1 ? 'One win in a row.' : streak + ' wins in a row.') + ' Best streak: ' + best + '. Play again to keep it going.';
    } else if (result.winner === 'O') {
      title = 'Computer wins';
      text = 'The computer got three in a row. Your streak resets. Try again!';
    } else {
      title = 'It is a draw';
      text = 'Nobody got three in a row. Your streak resets. Try again!';
    }
    showOverlay('Tic-Tac-Toe', title, text, 'Play again', newRound);
  }

  function newRound() {
    board = ['', '', '', '', '', '', '', '', ''];
    state = 'play';
    turn = 'X';
    thinkT = 0;
    result = null;
    showT = 0;
    cells.forEach((el, i) => {
      el.textContent = '';
      el.classList.remove('x', 'o', 'win');
      el.setAttribute('aria-label', rowCol(i) + ', empty');
    });
    hideOverlay();
    updateHud();
    updateCells();
    updatePauseBtn();
    announce('New round. You are X. Tap a square to begin.');
  }

  function computerMove() {
    if (state !== 'play' || turn !== 'O' || result) return;
    const i = chooseMove();
    if (i >= 0) place(i, 'O');
  }

  function pause() {
    if (state !== 'play' || result) return;
    state = 'pause';
    updatePauseBtn();
    updateCells();
    showOverlay('Tic-Tac-Toe', 'Paused', 'The board is waiting. Take your time.', 'Resume', resume);
    announce('Paused');
  }
  function resume() {
    if (state !== 'pause') return;
    state = 'play';
    hideOverlay();
    updatePauseBtn();
    updateCells();
    announce('Resumed');
  }
  function togglePause() {
    if (state === 'play') pause();
    else if (state === 'pause') resume();
  }

  /* ---------- input ---------- */
  boardEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.ttt-cell');
    if (!btn) return;
    if (state !== 'play' || turn !== 'X' || result) return;
    const i = Number(btn.dataset.i);
    if (board[i]) return;
    place(i, 'X');
  });

  boardEl.addEventListener('keydown', (e) => {
    const btn = e.target.closest('.ttt-cell');
    if (!btn) return;
    const i = Number(btn.dataset.i);
    let r = Math.floor(i / 3), c = i % 3;
    let handled = true;
    if (e.key === 'ArrowLeft') c = (c + 2) % 3;
    else if (e.key === 'ArrowRight') c = (c + 1) % 3;
    else if (e.key === 'ArrowUp') r = (r + 2) % 3;
    else if (e.key === 'ArrowDown') r = (r + 1) % 3;
    else handled = false;
    if (handled) {
      e.preventDefault();
      cells[r * 3 + c].focus();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (state === 'play' || state === 'pause') { e.preventDefault(); togglePause(); }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      newRound();
    } else if (e.code === 'Space') {
      if (e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A')) return;
      e.preventDefault();
      if (state === 'play' || state === 'pause') togglePause();
      else if (state === 'over' && overlay.hidden === false) newRound();
    } else if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (state === 'play' && turn === 'X' && !result) {
        const i = Number(e.key) - 1;
        if (!board[i]) {
          const btn = cells[i];
          btn.focus();
          btn.click();
        }
      }
    }
  });

  ovBtn.addEventListener('click', () => { if (ovAction) ovAction(); });
  pauseBtn.addEventListener('click', togglePause);
  restartBtn.addEventListener('click', newRound);
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play') pause(); });

  /* ---------- main loop ---------- */
  function frame(ts) {
    requestAnimationFrame(frame);
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (state === 'play') {
      if (turn === 'O' && !result) {
        thinkT -= dt;
        if (thinkT <= 0) {
          thinkT = 0;
          computerMove();
        }
      }
    } else if (state === 'over' && result && showT > 0) {
      showT -= dt;
      if (showT <= 0) showResult();
    }
  }

  window.__ttt = {
    get state() { return state; },
    get turn() { return turn; },
    get board() { return board.slice(); },
    get streak() { return streak; },
    get best() { return best; },
    get result() { return result ? result.winner : null; },
    newRound: newRound,
    place: place
  };

  newRound();
  requestAnimationFrame(frame);
})();
</script>
