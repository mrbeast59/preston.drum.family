---
layout: minigame
title: "Memory Match"
permalink: /games/memory/
accent: "#c2487a"
tint: "#fbe8f0"
desc: "Flip two cards at a time and find all eight pairs in the fewest moves."
---

<style>
  .mg-frame {
    width: min(100%, calc(100dvh - 240px), 440px);
    width: min(100cqw, 100cqh, 440px);
    aspect-ratio: 1;
  }
  .mem-board {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: clamp(6px, 2vw, 10px);
    width: 100%;
    height: 100%;
    touch-action: manipulation;
  }
  .mem-card {
    position: relative;
    min-width: 0;
    padding: 0;
    background: transparent;
    border: 0;
    border-radius: 14px;
    cursor: pointer;
    perspective: 700px;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .mem-card:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .mem-inner {
    position: absolute;
    inset: 0;
    border-radius: 14px;
    transform-style: preserve-3d;
    transition: transform .22s ease;
  }
  .mem-card.flip .mem-inner { transform: rotateY(180deg); }
  .mem-face {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    border-radius: 14px;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
  }
  .mem-back {
    color: rgba(255, 255, 255, .82);
    background: linear-gradient(145deg, #e88aa8, #c2487a 58%, #a13362);
    border: 1px solid rgba(255, 255, 255, .38);
    box-shadow: 0 4px 10px rgba(120, 30, 70, .22), inset 0 1px 0 rgba(255, 255, 255, .35);
    font-size: clamp(18px, 5vw, 28px);
    line-height: 1;
  }
  .mem-front {
    background: #ffffff;
    border: 1px solid #ead2dc;
    box-shadow: 0 4px 10px rgba(120, 30, 70, .12);
    transform: rotateY(180deg);
    font-size: clamp(26px, 8vw, 44px);
    line-height: 1;
  }
  .mem-back::after {
    content: "";
    position: absolute;
    inset: 12%;
    border: 1.5px solid rgba(255, 255, 255, .28);
    border-radius: 9px;
  }
  .mem-card.matched .mem-front { background: #f4fbf0; border-color: #b9dfa2; box-shadow: inset 0 0 0 2px #b9dfa2; }
  .mem-card.matched { cursor: default; }
</style>

<div class="mg-stats">
  <span class="mg-stat">Pairs <b id="pairs">0/8</b></span>
  <span class="mg-stat">Moves <b id="score">0</b></span>
  <span class="mg-stat">Best <b id="best">—</b></span>
</div>

<div class="mg-stage">
  <div class="mg-frame">
    <div class="mem-board" id="board" role="group" aria-label="Memory match board, 16 cards face down. Find all 8 pairs."></div>
    <div class="mg-over" id="overlay" hidden>
      <div class="mg-card" role="dialog" aria-labelledby="ovTitle" aria-describedby="ovText">
        <p class="mg-kicker" id="ovKicker">Memory Match</p>
        <h2 id="ovTitle">Paused</h2>
        <p class="mg-text" id="ovText">The cards are waiting. Take your time.</p>
        <button class="mg-cta" id="ovBtn" type="button">Resume</button>
      </div>
    </div>
  </div>
</div>

<p class="mg-hint">Tap two cards to find a pair. Fewer moves is better. <kbd>P</kbd> pause · <kbd>R</kbd> restart</p>
<p class="sr-only" id="live" aria-live="polite"></p>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const boardEl = $('board');
  const pairsEl = $('pairs'), scoreEl = $('score'), bestEl = $('best');
  const overlay = $('overlay'), ovKicker = $('ovKicker'), ovTitle = $('ovTitle'), ovText = $('ovText'), ovBtn = $('ovBtn');
  const pauseBtn = $('pauseBtn'), restartBtn = $('restartBtn');
  const live = $('live');

  const SYMBOLS = [
    { e: '🍕', n: 'pizza' }, { e: '🚀', n: 'rocket' }, { e: '🌵', n: 'cactus' }, { e: '🐙', n: 'octopus' },
    { e: '🎸', n: 'guitar' }, { e: '🍩', n: 'donut' }, { e: '⚽', n: 'football' }, { e: '🦊', n: 'fox' }
  ];
  const PAIRS = SYMBOLS.length;
  const BEST_KEY = 'memory.best.v1';

  let cards = [];
  let state = 'play';
  let first = -1, second = -1, lockT = 0;
  let moves = 0, pairs = 0, best = 0;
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
    pairsEl.textContent = pairs + '/' + PAIRS;
    scoreEl.textContent = String(moves);
    bestEl.textContent = best > 0 ? String(best) : '—';
    const paused = state === 'pause';
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.disabled = !(state === 'play' || state === 'pause');
  }

  /* ---------- cards ---------- */
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }
  function labelFor(c, i) {
    if (c.matched) return 'Card ' + (i + 1) + ', ' + SYMBOLS[c.sym].n + ', matched';
    if (c.flipped) return 'Card ' + (i + 1) + ', ' + SYMBOLS[c.sym].n + ', face up';
    return 'Card ' + (i + 1) + ', face down';
  }
  function setFlip(c, up) {
    c.flipped = up;
    c.el.classList.toggle('flip', up);
    const i = Number(c.el.dataset.i);
    c.el.setAttribute('aria-label', labelFor(c, i));
  }
  function buildDeck() {
    boardEl.textContent = '';
    cards = [];
    const deck = [];
    for (let i = 0; i < PAIRS; i++) { deck.push(i); deck.push(i); }
    shuffle(deck);
    for (let i = 0; i < deck.length; i++) {
      const sym = deck[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mem-card';
      btn.dataset.i = String(i);
      const inner = document.createElement('span');
      inner.className = 'mem-inner';
      inner.setAttribute('aria-hidden', 'true');
      const back = document.createElement('span');
      back.className = 'mem-face mem-back';
      back.textContent = '✦';
      const front = document.createElement('span');
      front.className = 'mem-face mem-front';
      front.textContent = SYMBOLS[sym].e;
      inner.appendChild(back);
      inner.appendChild(front);
      btn.appendChild(inner);
      btn.setAttribute('aria-label', 'Card ' + (i + 1) + ', face down');
      boardEl.appendChild(btn);
      cards.push({ sym: sym, flipped: false, matched: false, el: btn });
    }
  }

  function onCard(i) {
    if (state !== 'play' || lockT > 0) return;
    const c = cards[i];
    if (!c || c.matched || c.flipped) return;
    setFlip(c, true);
    if (first < 0) { first = i; return; }
    if (first === i) return;
    second = i;
    moves++;
    updateHud();
    const a = cards[first];
    if (a.sym === c.sym) {
      a.matched = true;
      c.matched = true;
      a.el.classList.add('matched');
      c.el.classList.add('matched');
      a.el.setAttribute('aria-label', labelFor(a, first));
      c.el.setAttribute('aria-label', labelFor(c, i));
      first = -1;
      second = -1;
      pairs++;
      updateHud();
      announce('Pair found: ' + SYMBOLS[c.sym].n + '.');
      if (pairs === PAIRS) win();
    } else {
      lockT = 0.75;
      announce('No match.');
    }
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
    showOverlay('Memory Match', 'All matched!', 'You cleared all ' + PAIRS + ' pairs in ' + m + ' moves.' + (newBest ? ' That is a new best!' : ' Best: ' + best + ' moves.'), 'Play again', () => newGame());
    announce('All matched in ' + m + ' moves.');
  }

  function newGame() {
    buildDeck();
    state = 'play';
    first = -1;
    second = -1;
    lockT = 0;
    moves = 0;
    pairs = 0;
    hideOverlay();
    updateHud();
    announce('New game. Tap two cards to find a pair.');
  }

  function pause() {
    if (state !== 'play') return;
    state = 'pause';
    updateHud();
    showOverlay('Memory Match', 'Paused', 'The cards are waiting. Take your time.', 'Resume', resume);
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
  boardEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.mem-card');
    if (!btn) return;
    onCard(Number(btn.dataset.i));
  });

  boardEl.addEventListener('keydown', (e) => {
    const btn = e.target.closest('.mem-card');
    if (!btn) return;
    const i = Number(btn.dataset.i);
    let r = Math.floor(i / 4), c = i % 4;
    let handled = true;
    if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(3, c + 1);
    else if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(3, r + 1);
    else handled = false;
    if (handled) {
      e.preventDefault();
      const next = cards[r * 4 + c];
      if (next) next.el.focus();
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
    if (state === 'play' && lockT > 0) {
      lockT -= dt;
      if (lockT <= 0) {
        lockT = 0;
        if (first >= 0 && cards[first] && !cards[first].matched) setFlip(cards[first], false);
        if (second >= 0 && cards[second] && !cards[second].matched) setFlip(cards[second], false);
        first = -1;
        second = -1;
      }
    }
  }

  window.__memory = {
    get state() { return state; },
    get cards() { return cards.map((c) => ({ sym: c.sym, matched: c.matched, flipped: c.flipped })); },
    get moves() { return moves; },
    get pairs() { return pairs; },
    get best() { return best; },
    get lockT() { return lockT; },
    newGame: newGame,
    onCard: onCard
  };

  newGame();
  requestAnimationFrame(frame);
})();
</script>
