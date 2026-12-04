---
layout: game
title: "Midnight Gambit - Chess"
permalink: /chess/
---

<style>
  :root {
    --bg: #f4f6f8;
    --surface: #ffffff;
    --surface-muted: #f7f8f9;
    --line: #e1e5e8;
    --line-strong: #cfd6da;
    --ink: #262b2f;
    --muted: #6f7b83;
    --green: #81b64c;
    --green-dark: #6d9e3f;
    --green-soft: #eef6e7;
    --green-ink: #3f6d23;
    --red: #d9534f;
    --light: #ebecd0;
    --dark: #739552;
    --shadow: 0 10px 30px rgba(36, 46, 52, .13);
  }
  * { box-sizing: border-box; }
  html, body { min-height: 100%; }
  body {
    margin: 0;
    min-height: 100vh;
    color: var(--ink);
    background: var(--bg);
    font-family: "Segoe UI", Arial, sans-serif;
  }
  button, a { font: inherit; }
  button { color: inherit; }
  .app { position: relative; min-height: 100vh; display: flex; flex-direction: column; }
  .topbar {
    width: 100%;
    margin: 0 auto;
    padding: 10px max(18px, calc((100vw - 1120px) / 2));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    background: #fff;
    border-bottom: 1px solid var(--line);
  }
  .brand { display: flex; align-items: center; gap: 10px; color: var(--ink); text-decoration: none; }
  .brand-mark {
    width: 40px; height: 40px; border-radius: 4px;
    display: grid; place-items: center;
    background: var(--green);
    border: 0;
    box-shadow: inset 0 -3px 0 rgba(0,0,0,.12);
  }
  .brand-mark svg { width: 26px; height: 26px; display: block; fill: #fff; }
  .piece-defs { position: absolute; width: 0; height: 0; overflow: hidden; }
  .brand-copy { display: flex; flex-direction: column; gap: 1px; }
  .brand-copy b { font-size: 17px; letter-spacing: -.02em; font-weight: 700; }
  .brand-copy small { color: #7c8a92; font-size: 8px; letter-spacing: .14em; font-weight: 600; text-transform: uppercase; }
  .top-actions { display: flex; align-items: center; gap: 8px; }
  .ghost-btn {
    min-height: 32px; padding: 6px 10px;
    display: inline-flex; align-items: center; justify-content: center; gap: 7px;
    color: #4d5a62; text-decoration: none; cursor: pointer;
    background: #fff;
    border: 1px solid var(--line-strong); border-radius: 4px;
    font-size: 11px; font-weight: 600; letter-spacing: 0; text-transform: none;
  }
  .ghost-btn:hover, .ghost-btn:focus-visible { color: var(--ink); border-color: #9eabb1; background: #f8f9fa; outline: none; }
  .sound-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); }
  .ghost-btn[aria-pressed="false"] .sound-dot { background: #aab3b8; }
  .layout {
    width: min(1120px, calc(100% - 36px));
    margin: 0 auto;
    padding: 18px 0 34px;
    display: grid;
    grid-template-columns: minmax(0, 640px) 360px;
    gap: 22px;
    justify-content: center;
    align-items: start;
    flex: 1;
  }
  .board-stage { width: 100%; max-width: 640px; margin: 0 auto; }
  .player-strip {
    min-height: 42px; padding: 4px 1px;
    display: flex; align-items: center; gap: 8px;
    background: transparent; border: 0; border-radius: 0;
  }
  #topPlayer { margin-bottom: 4px; }
  #bottomPlayer { margin-top: 4px; }
  .player-strip.active .player-name b { color: var(--green-ink); }
  .player-avatar {
    flex: none; width: 30px; height: 30px; border-radius: 4px;
    display: grid; place-items: center; line-height: 1;
    background: #edf0f2; border: 1px solid var(--line);
  }
  .player-avatar svg { width: 21px; height: 21px; display: block; }
  .player-avatar.white { background: #f1f3f4; }
  .player-avatar.black { background: #e4e8ea; }
  .player-main { min-width: 0; display: flex; align-items: center; gap: 9px; }
  .player-name { display: flex; flex-direction: column; gap: 0; min-width: 0; }
  .player-name b { font-size: 12px; letter-spacing: 0; text-transform: none; white-space: nowrap; font-weight: 700; color: #2b3338; }
  .player-name small { color: var(--muted); font-size: 10px; letter-spacing: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .captured { flex: 1; min-width: 0; min-height: 17px; display: flex; align-items: center; justify-content: flex-end; gap: 0; overflow: hidden; white-space: nowrap; }
  .cap-piece { width: 17px; height: 17px; display: block; flex: none; margin-left: -4px; opacity: .92; }
  .material { flex: none; min-width: 22px; text-align: right; color: #4b5563; font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .board-shell {
    position: relative; padding: 0;
    border-radius: 3px;
    background: #fff;
    border: 1px solid #c7d0d4;
    box-shadow: var(--shadow);
    overflow: hidden;
  }
  .board {
    position: relative; width: 100%; aspect-ratio: 1 / 1;
    display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(8, 1fr);
    overflow: hidden; border-radius: 2px;
    container-type: inline-size;
    touch-action: manipulation;
  }
  .square {
    position: relative; display: flex; align-items: center; justify-content: center;
    width: 100%; height: 100%; min-width: 0; padding: 0; border: 0;
    cursor: pointer; -webkit-tap-highlight-color: transparent;
    transition: filter .1s;
  }
  .square.light { background: var(--light); }
  .square.dark { background: var(--dark); }
  .square:hover { filter: brightness(1.035); }
  .square:focus-visible { z-index: 6; outline: 3px solid #3f6d23; outline-offset: -4px; }
  .square.last::before { content: ""; position: absolute; inset: 0; background: rgba(255, 255, 64, .46); pointer-events: none; }
  .square.selected { background-color: #f5f682; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .04); }
  .square.in-check { background: radial-gradient(circle, rgba(238, 61, 61, .82), rgba(154, 22, 24, .52)); }
  .square.legal::after { content: ""; position: absolute; z-index: 3; width: 21%; aspect-ratio: 1; border-radius: 50%; background: rgba(18, 28, 20, .26); pointer-events: none; }
  .square.capture::after { content: ""; position: absolute; z-index: 3; width: 76%; aspect-ratio: 1; border: 3px solid rgba(18, 28, 20, .24); border-radius: 50%; background: transparent; pointer-events: none; }
  .square .piece { position: relative; z-index: 2; display: block; width: 92%; height: 92%; transform: translateY(-1%); pointer-events: none; user-select: none; filter: drop-shadow(0 1px 1px rgba(0,0,0,.22)); }
  .piece { fill: var(--pc-fill); stroke: var(--pc-line); stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
  .piece.white { --pc-fill: #fbfbf7; --pc-line: #4a545a; }
  .piece.black { --pc-fill: #2a3034; --pc-line: #121719; }
  .coord { position: absolute; z-index: 4; pointer-events: none; font: 600 9px/1 "Segoe UI", Arial, sans-serif; opacity: .7; }
  .coord.rank { top: 4%; left: 5%; }
  .coord.file { right: 5%; bottom: 4%; }
  .square.light .coord { color: #6d8b4e; }
  .square.dark .coord { color: #f0f1d8; }
  .board-caption { display: none; }
  .panel { display: flex; flex-direction: column; gap: 10px; }
  .card {
    padding: 14px;
    background: var(--surface);
    border: 1px solid var(--line); border-radius: 6px;
    box-shadow: none;
  }
  .eyebrow { display: flex; align-items: center; gap: 7px; color: #7a868d; font-size: 9px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
  .eyebrow::before { display: none; }
  .turn-badge { margin-left: auto; padding: 3px 7px; color: var(--green-ink); background: var(--green-soft); border: 0; border-radius: 3px; font-size: 9px; font-weight: 700; letter-spacing: .04em; }
  .status-card h1 { margin: 8px 0 4px; font-size: 21px; line-height: 1.1; letter-spacing: -.02em; font-weight: 700; }
  .status-card p { min-height: 34px; margin: 0; color: var(--muted); font-size: 12px; line-height: 1.45; }
  .status-foot { display: flex; justify-content: space-between; gap: 8px; margin-top: 10px; padding-top: 9px; border-top: 1px solid #edf0f2; color: #8a959b; font-size: 9px; font-weight: 600; letter-spacing: .05em; }
  .status-foot .check-on { color: var(--red); }
  .thinking { display: flex; align-items: center; gap: 7px; margin-top: 9px; color: var(--green-ink); font-size: 10px; font-weight: 600; letter-spacing: 0; text-transform: none; }
  .thinking[hidden] { display: none; }
  .thinking i { width: 7px; height: 7px; border-radius: 50%; background: var(--green); animation: think 1s ease-in-out infinite; }
  .card-head { display: flex; align-items: baseline; justify-content: space-between; gap: 9px; margin-bottom: 9px; }
  .card-head h2 { margin: 0; font-size: 12px; letter-spacing: 0; text-transform: none; font-weight: 700; color: #343c41; }
  .card-head span { color: var(--muted); font-size: 10px; letter-spacing: 0; }
  .setup-row { display: grid; grid-template-columns: 57px 1fr; align-items: center; gap: 8px; margin: 8px 0; }
  .setup-row > span { color: #77838a; font-size: 9px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
  .segmented { display: flex; gap: 2px; padding: 2px; background: #f1f3f4; border: 1px solid #e4e8ea; border-radius: 4px; }
  .segmented button { flex: 1; min-height: 27px; padding: 5px 3px; border: 0; border-radius: 3px; color: #6b777e; background: transparent; cursor: pointer; font-size: 10px; font-weight: 600; letter-spacing: 0; }
  .segmented button:hover, .segmented button:focus-visible { color: var(--ink); outline: 1px solid #b6c6a0; }
  .segmented button[aria-pressed="true"] { color: var(--green-ink); background: var(--green-soft); box-shadow: inset 0 0 0 1px #bcd7a1; }
  .primary-btn {
    width: 100%; min-height: 38px; margin-top: 8px; padding: 8px 10px;
    border: 0; border-radius: 4px;
    color: #fff; background: var(--green);
    cursor: pointer; font-size: 13px; font-weight: 700; letter-spacing: 0; text-transform: none;
    box-shadow: 0 3px 0 var(--green-dark);
  }
  .primary-btn:hover, .primary-btn:focus-visible { background: #75a943; outline: 2px solid #2f5f16; outline-offset: 2px; }
  .move-list { list-style: none; max-height: 218px; margin: 0; padding: 0; overflow: auto; scrollbar-color: #c2cbd0 transparent; scrollbar-width: thin; }
  .move-row { display: grid; grid-template-columns: 2em 1fr 1fr; gap: 6px; align-items: baseline; padding: 5px 6px; border-radius: 0; font-size: 12px; }
  .move-row:nth-child(odd) { background: var(--surface-muted); }
  .move-row .num { color: #9aa4aa; font: 600 10px/1 "Segoe UI", Arial, sans-serif; }
  .move-row span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .move-row .last { color: var(--green-ink); font-weight: 700; }
  .move-empty { padding: 5px 6px; color: #8a959b; font-size: 11px; }
  .actions { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }
  .action-btn { min-height: 34px; padding: 6px 4px; border: 1px solid var(--line-strong); border-radius: 4px; background: #fff; color: #5a666e; cursor: pointer; font-size: 11px; font-weight: 600; letter-spacing: 0; text-transform: none; }
  .action-btn:hover, .action-btn:focus-visible { color: var(--green-ink); border-color: #b6c6a0; background: #f7faf4; outline: none; }
  .action-btn.danger:hover, .action-btn.danger:focus-visible { color: var(--red); border-color: #e3a6a4; background: #fff7f7; }
  .fen-loader { margin-top: 10px; padding-top: 9px; border-top: 1px solid var(--line); }
  .fen-loader summary { color: #5f6b73; cursor: pointer; font-size: 11px; font-weight: 600; }
  .fen-loader summary:hover, .fen-loader[open] summary { color: var(--green-ink); }
  .fen-loader summary:focus-visible { outline: 2px solid var(--green); outline-offset: 2px; }
  .fen-label { display: block; margin-top: 8px; color: #77838a; font-size: 9px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
  .fen-input { width: 100%; min-height: 64px; margin-top: 5px; padding: 7px 8px; border: 1px solid var(--line-strong); border-radius: 4px; background: #fff; color: var(--ink); font: 11px/1.45 ui-monospace, SFMono-Regular, Consolas, monospace; resize: vertical; }
  .fen-input:focus { outline: 2px solid var(--green); outline-offset: 1px; }
  .fen-actions { display: flex; gap: 6px; margin-top: 6px; }
  .fen-actions .action-btn { flex: 1; }
  .fen-error { margin: 7px 0 0; color: var(--red); font-size: 10px; line-height: 1.4; }
  .fen-error[hidden] { display: none; }
  #confirmActionBtn { color: var(--red); border-color: #e3a6a4; }
  #confirmActionBtn:hover, #confirmActionBtn:focus-visible { color: #a83a36; border-color: var(--red); background: #fff7f7; outline: 2px solid var(--red); outline-offset: 2px; }
  .history { padding: 10px 12px; background: var(--surface); border: 1px solid var(--line); border-radius: 6px; }
  .history summary { color: #5f6b73; cursor: pointer; font-size: 11px; font-weight: 600; }
  .history summary:hover, .history[open] summary { color: var(--green-ink); }
  .history summary:focus-visible { outline: 2px solid var(--green); outline-offset: 2px; }
  .history-count { display: inline-block; min-width: 16px; margin-left: 3px; padding: 1px 5px; border-radius: 9px; background: #f1f3f4; color: #7a868d; font-size: 9px; font-weight: 700; text-align: center; }
  .history-empty { margin: 8px 0 0; color: #8a959b; font-size: 11px; }
  .history-empty[hidden] { display: none; }
  .history-list { list-style: none; margin: 2px 0 0; padding: 0; }
  .history-row { display: flex; align-items: center; gap: 8px; padding: 7px 0; border-top: 1px solid #edf0f2; }
  .history-row:first-child { border-top: 0; }
  .history-main { flex: 1; min-width: 0; }
  .history-main b { display: block; overflow: hidden; color: #343c41; font-size: 11px; font-weight: 700; white-space: nowrap; text-overflow: ellipsis; }
  .history-main small { display: block; margin-top: 1px; color: #7c8a92; font-size: 10px; line-height: 1.4; }
  .history-copy { flex: none; min-height: 28px; padding: 4px 7px; font-size: 10px; }
  .export-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
  .help { margin-top: 1px; padding: 0 1px; color: #77838a; font-size: 11px; line-height: 1.5; }
  .help summary { cursor: pointer; color: #5f6b73; font-size: 11px; font-weight: 600; letter-spacing: 0; text-transform: none; }
  .help p { margin: 8px 0 0; }
  kbd { padding: 1px 4px; border: 1px solid #d6dde1; border-radius: 3px; background: #f7f8f9; color: #4f5b62; font: 600 10px/1.4 "Segoe UI", Arial, sans-serif; }
  dialog.modal { width: min(410px, calc(100% - 32px)); max-width: min(410px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 8px; color: var(--ink); background: transparent; }
  dialog.modal::backdrop { background: rgba(24, 32, 36, .62); }
  .modal-card { padding: 24px; border: 1px solid var(--line); border-radius: 8px; background: #fff; box-shadow: 0 24px 70px rgba(0,0,0,.3); }
  .modal-card h2 { margin: 9px 0 6px; font-size: 24px; letter-spacing: -.03em; }
  .modal-card p { margin: 0 0 16px; color: var(--muted); font-size: 12px; line-height: 1.5; }
  .promo-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .promo-grid button { min-height: 73px; padding: 5px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border: 1px solid #dfe4e7; border-radius: 4px; background: #f7f8f9; color: #5e6a72; cursor: pointer; font-size: 10px; font-weight: 600; text-transform: none; }
  .promo-grid button:hover, .promo-grid button:focus-visible { color: var(--green-ink); border-color: #a9c88b; background: var(--green-soft); outline: none; }
  .promo-piece { display: block; }
  .promo-piece svg { width: 38px; height: 38px; display: block; }
  .modal-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
  .modal-actions .primary-btn, .modal-actions .ghost-btn { width: auto; margin-top: 0; }
  .toast { position: fixed; left: 50%; bottom: 22px; z-index: 90; max-width: calc(100% - 32px); padding: 9px 13px; transform: translate(-50%, 10px); color: #fff; background: #323b40; border-radius: 4px; font-size: 11px; font-weight: 600; letter-spacing: 0; opacity: 0; pointer-events: none; transition: opacity .18s, transform .18s; }
  .toast.on { opacity: 1; transform: translate(-50%, 0); }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
  @keyframes think { 0%, 100% { opacity: .35; transform: scale(.8); } 50% { opacity: 1; transform: scale(1); } }
  @media (max-width: 900px) {
    .layout { grid-template-columns: 1fr; width: min(640px, calc(100% - 24px)); gap: 15px; padding-top: 12px; }
    .board-stage { max-width: 100%; }
    .panel { display: flex; flex-direction: column; }
  }
  @media (max-width: 560px) {
    .topbar { padding: 10px 12px; }
    .brand-mark { width: 35px; height: 35px; }
    .brand-mark svg { width: 22px; height: 22px; }
    .brand-copy b { font-size: 15px; }
    .brand-copy small { font-size: 7px; }
    .ghost-btn { padding: 6px 8px; }
    .layout { width: calc(100% - 16px); padding-bottom: 22px; }
    .player-strip { min-height: 38px; }
    .player-avatar { width: 26px; height: 26px; }
    .player-avatar svg { width: 18px; height: 18px; }
    .player-name b { font-size: 11px; }
    .player-name small { font-size: 9px; }
    .cap-piece { width: 14px; height: 14px; }
    .panel { gap: 8px; }
    .card { padding: 12px; }
    .status-card h1 { font-size: 19px; }
    .status-card p { font-size: 11px; min-height: 31px; }
    .move-list { max-height: 160px; }
    .coord { font-size: 8px; }
  }
  @media (max-width: 380px) {
    .topbar { padding: 10px; gap: 10px; }
    .brand-copy b { font-size: 14px; white-space: nowrap; }
    .brand-copy small { display: none; }
    .top-actions { gap: 6px; }
    .ghost-btn { padding: 6px; font-size: 10px; white-space: nowrap; }
    .sound-dot { width: 6px; height: 6px; }
  }
  @media (max-width: 340px) {
    .topbar { padding: 10px 8px; }
    #soundLabel { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .001ms !important; transition-duration: .001ms !important; }
  }
</style>

<div class="app">
  <svg class="piece-defs" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <symbol id="pc-k" viewBox="0 0 100 100">
        <path d="M46.5 8H53.5V15.5H61V22.5H53.5V30H46.5V22.5H39V15.5H46.5Z"/>
        <path d="M32 30.5H68L65 46C62 55 57 62 54 66L57 71H43L46 66C43 62 38 55 35 46Z"/>
        <path d="M33 71H67L70 78H74V86A3 3 0 0 1 71 89H29A3 3 0 0 1 26 86V78H30Z"/>
      </symbol>
      <symbol id="pc-q" viewBox="0 0 100 100">
        <path d="M24 31L30 21L36 31L43 18L50 31L57 18L64 31L70 21L76 31L72 46C68.5 54 64.5 60 61 64L64 71H36L39 64C35.5 60 31.5 54 28 46Z"/>
        <path d="M34 71H66L69 78H74V86A3 3 0 0 1 71 89H29A3 3 0 0 1 26 86V78H31Z"/>
      </symbol>
      <symbol id="pc-r" viewBox="0 0 100 100">
        <path d="M27 13H39V20H46V13H54V20H61V13H73V32L67 38V64H73V71H27V64H33V38L27 32Z"/>
        <path d="M31 71H69L72 78H74V86A3 3 0 0 1 71 89H29A3 3 0 0 1 26 86V78H28Z"/>
      </symbol>
      <symbol id="pc-b" viewBox="0 0 100 100">
        <path fill-rule="evenodd" d="M50 15C52.4 15 54.4 17 54.4 19.4C54.4 21 53.5 22.5 52.1 23.2C58.6 28 62.5 35.8 62.5 44.4C62.5 53.4 57.7 61.3 50 67C42.3 61.3 37.5 53.4 37.5 44.4C37.5 35.8 41.4 28 47.9 23.2C46.5 22.5 45.6 21 45.6 19.4C45.6 17 47.6 15 50 15ZM45 43.5L50.6 34.7L53.6 37.2L48 46Z"/>
        <path d="M37.5 65.5H62.5L65 71H35Z"/>
        <path d="M35 71H65L68 78H74V86A3 3 0 0 1 71 89H29A3 3 0 0 1 26 86V78H32Z"/>
      </symbol>
      <symbol id="pc-n" viewBox="0 0 100 100">
        <path d="M68 71C68 59 68 49 65 41C62 33 56 27 48 24L51 14L43 18L38 11L35 20L26 23C21 25 18 29 18 34C18 38 20 41 23 43L30 38C32 43 33 48 33 54C33 60 32 66 32 71Z"/>
        <path d="M33 71H67L70 78H74V86A3 3 0 0 1 71 89H29A3 3 0 0 1 26 86V78H30Z"/>
      </symbol>
      <symbol id="pc-p" viewBox="0 0 100 100">
        <path d="M50 22C56.6 22 62 27.4 62 34C62 38.4 59.9 42.3 56.6 44.7C58.2 50.4 61.2 55.6 65.2 59.9C68.4 63.4 70 67.1 70 71H30C30 67.1 31.6 63.4 34.8 59.9C38.8 55.6 41.8 50.4 43.4 44.7C40.1 42.3 38 38.4 38 34C38 27.4 43.4 22 50 22Z"/>
        <path d="M33 71H67L70 78H74V86A3 3 0 0 1 71 89H29A3 3 0 0 1 26 86V78H30Z"/>
      </symbol>
    </defs>
  </svg>
  <header class="topbar">
    <a class="brand" href="{{ '/' | relative_url }}" aria-label="Back to Preston's site">
      <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#pc-n"></use></svg></span>
      <span class="brand-copy"><b>Midnight Gambit</b><small>PLAY CHESS</small></span>
    </a>
    <div class="top-actions">
      <button class="ghost-btn" id="soundToggle" type="button" aria-pressed="true" aria-label="Sound on. Toggle sound"><span class="sound-dot" aria-hidden="true"></span><span id="soundLabel">Sound on</span></button>
      <a class="ghost-btn games-link" href="{{ '/games/' | relative_url }}">All games</a>
    </div>
  </header>

  <main class="layout">
    <section class="board-stage" aria-label="Chess game">
      <div class="player-strip" id="topPlayer">
        <span class="player-avatar" id="topAvatar" aria-hidden="true"></span>
        <div class="player-main"><span class="player-name"><b id="topName">Aurelia</b><small id="topMeta">Computer · Club</small></span></div>
        <div class="captured" id="topCaptured"></div>
        <span class="material" id="topMaterial"></span>
      </div>

      <div class="board-shell">
        <div id="board" class="board" role="grid" aria-label="Chess board. Use arrow keys to move between squares, Enter or Space to select."></div>
      </div>

      <div class="player-strip" id="bottomPlayer">
        <span class="player-avatar" id="bottomAvatar" aria-hidden="true"></span>
        <div class="player-main"><span class="player-name"><b id="bottomName">You</b><small id="bottomMeta">White · Club</small></span></div>
        <div class="captured" id="bottomCaptured"></div>
        <span class="material" id="bottomMaterial"></span>
      </div>
      <div class="board-caption"><span id="phaseLabel">OPENING</span><span id="lastMoveLabel">NO MOVES</span></div>
    </section>

    <aside class="panel" aria-label="Game controls">
      <section class="card status-card" aria-labelledby="statusTitle">
        <div class="eyebrow">CHESS · LIVE BOARD <span class="turn-badge" id="turnBadge">WHITE</span></div>
        <h1 id="statusTitle">White to move</h1>
        <p id="statusText">You are White. Select a piece to begin.</p>
        <div class="thinking" id="thinking" hidden><i aria-hidden="true"></i><span id="thinkingText">Aurelia is calculating</span></div>
        <div class="status-foot"><span id="checkIndicator">NO CHECK</span><span id="moveTotal">MOVE 1</span></div>
      </section>

      <section class="card setup-card">
        <div class="card-head"><h2>Game settings</h2><span id="levelHint">Club</span></div>
        <div class="setup-row"><span>PLAY AS</span><div class="segmented" id="sideGroup" aria-label="Choose side">
          <button type="button" data-side="w" aria-pressed="true">White</button>
          <button type="button" data-side="b" aria-pressed="false">Black</button>
          <button type="button" data-side="2" aria-pressed="false">2 Player</button>
        </div></div>
        <div class="setup-row"><span>LEVEL</span><div class="segmented" id="levelGroup" aria-label="Choose difficulty">
          <button type="button" data-level="casual" aria-pressed="false">Casual</button>
          <button type="button" data-level="club" aria-pressed="true">Club</button>
          <button type="button" data-level="master" aria-pressed="false">Master</button>
        </div></div>
        <button class="primary-btn" id="newGame" type="button">New game</button>
        <details class="fen-loader" id="fenLoader">
          <summary>Load FEN position</summary>
          <label class="fen-label" for="fenInput">Paste a FEN</label>
          <textarea class="fen-input" id="fenInput" rows="3" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" aria-describedby="fenError"></textarea>
          <div class="fen-actions"><button class="action-btn" id="loadFenBtn" type="button">Load position</button></div>
          <p class="fen-error" id="fenError" role="alert" hidden></p>
        </details>
      </section>

      <section class="card moves-card">
        <div class="card-head"><h2>Moves</h2><span id="moveCount">0 moves</span></div>
        <ol class="move-list" id="moveList" aria-label="Move history"><li class="move-empty">No moves yet.</li></ol>
        <div class="export-row">
          <button class="action-btn" id="copyPgn" type="button">Copy PGN</button>
          <button class="action-btn" id="copyFen" type="button">Copy FEN</button>
        </div>
      </section>

      <div class="actions">
        <button class="action-btn" id="undo" type="button">Undo <kbd>U</kbd></button>
        <button class="action-btn" id="flip" type="button">Flip <kbd>F</kbd></button>
        <button class="action-btn danger" id="resign" type="button">Resign</button>
      </div>

      <details class="history" id="historyPanel">
        <summary>Recent games <span class="history-count" id="historyCount">0</span></summary>
        <p class="history-empty" id="historyEmpty">No finished games yet.</p>
        <ol class="history-list" id="historyList"></ol>
      </details>

      <details class="help"><summary>How to play</summary><p>Tap a piece, then a highlighted square. Dots are legal moves; rings are captures. The CPU plays the opposite colour. Castling, en passant, promotion, checkmate, stalemate and draw rules are enforced. Use <kbd>U</kbd> to undo and <kbd>F</kbd> to flip the board. Your game saves in this browser, so you can leave and pick it up later.</p></details>
    </aside>
  </main>
</div>

<dialog class="modal" id="promotionDialog" aria-labelledby="promotionTitle">
  <div class="modal-card">
    <div class="eyebrow">PAWN PROMOTION</div>
    <h2 id="promotionTitle">Choose a piece</h2>
    <p>Your pawn reached the final rank. Pick its new form.</p>
    <div class="promo-grid" id="promoGrid">
      <button type="button" data-promo="Q"><span class="promo-piece"></span><span>Queen</span></button>
      <button type="button" data-promo="R"><span class="promo-piece"></span><span>Rook</span></button>
      <button type="button" data-promo="B"><span class="promo-piece"></span><span>Bishop</span></button>
      <button type="button" data-promo="N"><span class="promo-piece"></span><span>Knight</span></button>
    </div>
    <button class="ghost-btn" id="promoCancel" type="button" style="width:100%;margin-top:9px">Cancel</button>
  </div>
</dialog>

<dialog class="modal" id="resultDialog" aria-labelledby="resultTitle">
  <div class="modal-card">
    <div class="eyebrow" id="resultKicker">GAME OVER</div>
    <h2 id="resultTitle">Checkmate</h2>
    <p id="resultText"></p>
    <div class="modal-actions"><button class="primary-btn" id="rematch" type="button">Rematch</button><button class="ghost-btn" id="review" type="button">Review board</button></div>
  </div>
</dialog>

<dialog class="modal" id="confirmDialog" aria-labelledby="confirmTitle" aria-describedby="confirmText">
  <div class="modal-card">
    <div class="eyebrow" id="confirmEyebrow">CURRENT GAME</div>
    <h2 id="confirmTitle">Discard this game?</h2>
    <p id="confirmText">Your current position and moves will be lost. This cannot be undone.</p>
    <div class="modal-actions"><button class="primary-btn" id="confirmCancel" type="button">Keep playing</button><button class="ghost-btn" id="confirmActionBtn" type="button">Discard game</button></div>
  </div>
</dialog>

<div class="toast" id="toast" role="status" aria-live="polite"></div>
<div class="sr-only" id="live" aria-live="polite"></div>

<script>
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const FILES = 'abcdefgh';
  const OPP = { w: 'b', b: 'w' };
  const PIECE_TYPES = new Set(['P', 'N', 'B', 'R', 'Q', 'K']);
  const NAMES = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
  const VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
  const COLOR_NAMES = { w: 'White', b: 'Black' };
  const LEVELS = {
    casual: { name: 'Casual', depth: 1, time: 180, noise: 120, randomTop: 3 },
    club: { name: 'Club', depth: 2, time: 500, noise: 12, randomTop: 1 },
    master: { name: 'Master', depth: 3, time: 900, noise: 0, randomTop: 1 }
  };
  const MATE = 100000;
  const STORAGE_KEY = 'midnight-gambit.settings.v1';
  const GAME_KEY = 'midnight-gambit.game.v1';
  const HISTORY_KEY = 'midnight-gambit.history.v1';
  const HISTORY_LIMIT = 8;
  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
  const sqName = (r, c) => `${FILES[c]}${8 - r}`;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function pieceSvg(type, color, className = 'piece') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', `${className} ${color === 'w' ? 'white' : 'black'}`);
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#pc-' + type.toLowerCase());
    svg.append(use);
    return svg;
  }

  function pieceMarkup(type, color, className = 'piece') {
    return `<svg class="${className} ${color === 'w' ? 'white' : 'black'}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#pc-${type.toLowerCase()}"></use></svg>`;
  }

  function emptyBoard() { return Array.from({ length: 8 }, () => Array(8).fill(null)); }

  function cloneState(s) {
    return {
      board: s.board.map((row) => row.slice()),
      turn: s.turn,
      castling: { ...s.castling },
      ep: s.ep ? { ...s.ep } : null,
      half: s.half,
      full: s.full,
      captures: s.captures.map((c) => ({ ...c })),
      lastMove: s.lastMove ? {
        from: { ...s.lastMove.from }, to: { ...s.lastMove.to },
        piece: s.lastMove.piece, captured: s.lastMove.captured,
        promotion: s.lastMove.promotion, castle: s.lastMove.castle
      } : null
    };
  }

  function initialState() {
    const board = emptyBoard();
    const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
    for (let c = 0; c < 8; c++) {
      board[0][c] = 'b' + back[c];
      board[1][c] = 'bP';
      board[6][c] = 'wP';
      board[7][c] = 'w' + back[c];
    }
    return {
      board, turn: 'w',
      castling: { wK: true, wQ: true, bK: true, bQ: true },
      ep: null, half: 0, full: 1, captures: [], lastMove: null
    };
  }

  function fromFen(fen) {
    const parts = String(fen).trim().split(/\s+/);
    if (parts.length < 4) throw new Error('FEN needs at least four fields');
    const board = emptyBoard();
    let r = 0, c = 0;
    for (const ch of parts[0]) {
      if (ch === '/') {
        if (c !== 8) throw new Error('Bad FEN row');
        r++; c = 0;
      } else if (/\d/.test(ch)) {
        c += Number(ch);
      } else {
        const type = ch.toUpperCase();
        if (!PIECE_TYPES.has(type) || !inBounds(r, c)) throw new Error('Bad FEN piece');
        board[r][c] = (ch === type ? 'w' : 'b') + type;
        c++;
      }
    }
    if (r !== 7 || c !== 8) throw new Error('Bad FEN board');
    const rights = parts[2] || '-';
    return {
      board,
      turn: parts[1] === 'b' ? 'b' : 'w',
      castling: { wK: rights.includes('K'), wQ: rights.includes('Q'), bK: rights.includes('k'), bQ: rights.includes('q') },
      ep: parts[3] && parts[3] !== '-' ? { r: 8 - Number(parts[3][1]), c: FILES.indexOf(parts[3][0]) } : null,
      half: Number(parts[4]) || 0,
      full: Number(parts[5]) || 1,
      captures: [], lastMove: null
    };
  }

  function positionKey(s) {
    const rows = s.board.map((row) => {
      let out = '', blanks = 0;
      for (const p of row) {
        if (!p) { blanks++; continue; }
        if (blanks) { out += blanks; blanks = 0; }
        out += p;
      }
      return out + (blanks ? blanks : '');
    }).join('/');
    const rights = `${s.castling.wK ? 'K' : ''}${s.castling.wQ ? 'Q' : ''}${s.castling.bK ? 'k' : ''}${s.castling.bQ ? 'q' : ''}` || '-';
    const ep = s.ep ? `${FILES[s.ep.c]}${8 - s.ep.r}` : '-';
    return `${rows} ${s.turn} ${rights} ${ep}`;
  }

  function toFen(s) {
    const rows = s.board.map((row) => {
      let out = '', blanks = 0;
      for (const p of row) {
        if (!p) { blanks++; continue; }
        if (blanks) { out += blanks; blanks = 0; }
        out += p[0] === 'w' ? p[1] : p[1].toLowerCase();
      }
      return out + (blanks ? blanks : '');
    }).join('/');
    const rights = `${s.castling.wK ? 'K' : ''}${s.castling.wQ ? 'Q' : ''}${s.castling.bK ? 'k' : ''}${s.castling.bQ ? 'q' : ''}` || '-';
    const ep = s.ep ? sqName(s.ep.r, s.ep.c) : '-';
    return `${rows} ${s.turn} ${rights} ${ep} ${s.half ?? 0} ${s.full ?? 1}`;
  }

  function isAttacked(board, r, c, by) {
    const pawnRow = by === 'w' ? r + 1 : r - 1;
    for (const dc of [-1, 1]) if (inBounds(pawnRow, c + dc) && board[pawnRow][c + dc] === by + 'P') return true;
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      if (inBounds(r + dr, c + dc) && board[r + dr][c + dc] === by + 'N') return true;
    }
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if ((dr || dc) && inBounds(r + dr, c + dc) && board[r + dr][c + dc] === by + 'K') return true;
    }
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      let rr = r + dr, cc = c + dc;
      while (inBounds(rr, cc)) {
        const p = board[rr][cc];
        if (p) {
          if (p[0] === by && (p[1] === 'R' || p[1] === 'Q')) return true;
          break;
        }
        rr += dr; cc += dc;
      }
    }
    for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
      let rr = r + dr, cc = c + dc;
      while (inBounds(rr, cc)) {
        const p = board[rr][cc];
        if (p) {
          if (p[0] === by && (p[1] === 'B' || p[1] === 'Q')) return true;
          break;
        }
        rr += dr; cc += dc;
      }
    }
    return false;
  }

  function findKing(s, color) {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (s.board[r][c] === color + 'K') return { r, c };
    return null;
  }

  function inCheck(s, color) {
    const king = findKing(s, color);
    return !!(king && isAttacked(s.board, king.r, king.c, OPP[color]));
  }

  function pseudoMoves(s) {
    const moves = [];
    const color = s.turn;
    const enemy = OPP[color];
    const push = (fr, fc, tr, tc, extra = {}) => {
      if (!inBounds(tr, tc)) return;
      const target = s.board[tr][tc];
      if (target && target[0] === color) return;
      moves.push({ from: { r: fr, c: fc }, to: { r: tr, c: tc }, captured: target, ...extra });
    };

    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const piece = s.board[r][c];
      if (!piece || piece[0] !== color) continue;
      const type = piece[1];

      if (type === 'P') {
        const dir = color === 'w' ? -1 : 1;
        const start = color === 'w' ? 6 : 1;
        const promoRow = color === 'w' ? 0 : 7;
        const one = r + dir;
        if (inBounds(one, c) && !s.board[one][c]) {
          if (one === promoRow) {
            for (const p of ['Q', 'R', 'B', 'N']) moves.push({ from: { r, c }, to: { r: one, c }, captured: null, promotion: p });
          } else {
            push(r, c, one, c);
            if (r === start && !s.board[r + 2 * dir][c]) push(r, c, r + 2 * dir, c);
          }
        }
        for (const dc of [-1, 1]) {
          const tr = one, tc = c + dc;
          if (!inBounds(tr, tc)) continue;
          const target = s.board[tr][tc];
          if (target && target[0] === enemy) {
            if (tr === promoRow) {
              for (const p of ['Q', 'R', 'B', 'N']) moves.push({ from: { r, c }, to: { r: tr, c: tc }, captured: target, promotion: p });
            } else {
              push(r, c, tr, tc);
            }
          } else if (!target && s.ep && s.ep.r === tr && s.ep.c === tc) {
            const adjacent = s.board[r][tc];
            if (adjacent && adjacent[0] === enemy && adjacent[1] === 'P') {
              moves.push({ from: { r, c }, to: { r: tr, c: tc }, captured: adjacent, ep: true });
            }
          }
        }
      } else if (type === 'N') {
        for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) push(r, c, r + dr, c + dc);
      } else if (type === 'B' || type === 'R' || type === 'Q') {
        const dirs = [];
        if (type === 'B' || type === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
        if (type === 'R' || type === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
        for (const [dr, dc] of dirs) {
          let rr = r + dr, cc = c + dc;
          while (inBounds(rr, cc)) {
            const target = s.board[rr][cc];
            if (target && target[0] === color) break;
            push(r, c, rr, cc);
            if (target) break;
            rr += dr; cc += dc;
          }
        }
      } else if (type === 'K') {
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) push(r, c, r + dr, c + dc);
        const rank = color === 'w' ? 7 : 0;
        if (r === rank && c === 4 && !isAttacked(s.board, rank, 4, enemy)) {
          if (s.castling[color + 'K'] && s.board[rank][7] === color + 'R' && !s.board[rank][5] && !s.board[rank][6]
            && !isAttacked(s.board, rank, 5, enemy) && !isAttacked(s.board, rank, 6, enemy)) {
            moves.push({ from: { r, c }, to: { r: rank, c: 6 }, captured: null, castle: 'K' });
          }
          if (s.castling[color + 'Q'] && s.board[rank][0] === color + 'R' && !s.board[rank][1] && !s.board[rank][2] && !s.board[rank][3]
            && !isAttacked(s.board, rank, 3, enemy) && !isAttacked(s.board, rank, 2, enemy)) {
            moves.push({ from: { r, c }, to: { r: rank, c: 2 }, captured: null, castle: 'Q' });
          }
        }
      }
    }
    return moves;
  }

  function applyMove(s, move) {
    const piece = s.board[move.from.r]?.[move.from.c];
    if (!piece) return null;
    const n = cloneState(s);
    const color = piece[0], type = piece[1];
    let captured = null;

    if (move.castle) {
      const rank = color === 'w' ? 7 : 0;
      const rookFrom = move.castle === 'K' ? 7 : 0;
      const rookTo = move.castle === 'K' ? 5 : 3;
      const rook = n.board[rank][rookFrom];
      n.board[rank][move.from.c] = null;
      n.board[rank][move.to.c] = piece;
      n.board[rank][rookFrom] = null;
      n.board[rank][rookTo] = rook;
    } else {
      if (move.ep) {
        captured = n.board[move.from.r][move.to.c];
        if (captured) n.board[move.from.r][move.to.c] = null;
      } else {
        captured = n.board[move.to.r][move.to.c];
        if (captured) n.board[move.to.r][move.to.c] = null;
      }
      n.board[move.from.r][move.from.c] = null;
      n.board[move.to.r][move.to.c] = move.promotion ? color + move.promotion : piece;
    }

    if (captured) n.captures.push({ color: captured[0], type: captured[1] });

    if (type === 'K') {
      n.castling[color + 'K'] = false;
      n.castling[color + 'Q'] = false;
    }
    const clearRookRight = (r, c) => {
      if (r === 7 && c === 0) n.castling.wQ = false;
      if (r === 7 && c === 7) n.castling.wK = false;
      if (r === 0 && c === 0) n.castling.bQ = false;
      if (r === 0 && c === 7) n.castling.bK = false;
    };
    clearRookRight(move.from.r, move.from.c);
    if (captured) clearRookRight(move.to.r, move.to.c);

    n.ep = (type === 'P' && Math.abs(move.to.r - move.from.r) === 2)
      ? { r: (move.from.r + move.to.r) / 2, c: move.from.c }
      : null;
    n.half = (type === 'P' || captured) ? 0 : s.half + 1;
    if (s.turn === 'b') n.full += 1;
    n.turn = OPP[s.turn];
    n.lastMove = {
      from: { ...move.from }, to: { ...move.to }, piece, captured,
      promotion: move.promotion || null, castle: move.castle || null
    };
    return n;
  }

  function legalMoves(s) {
    return pseudoMoves(s).filter((move) => {
      const next = applyMove(s, move);
      return next && !inCheck(next, s.turn);
    });
  }

  function insufficientMaterial(s) {
    const minors = [];
    for (const row of s.board) for (const p of row) {
      if (!p || p[1] === 'K') continue;
      if (p[1] === 'P' || p[1] === 'R' || p[1] === 'Q') return false;
      minors.push(p);
    }
    if (minors.length === 0) return true;
    if (minors.every((p) => p[1] === 'N')) return false;
    if (minors.every((p) => p[1] === 'B')) {
      const colors = new Set();
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (s.board[r][c]?.[1] === 'B') colors.add((r + c) % 2);
      return colors.size === 1;
    }
    return minors.length === 1;
  }

  function getStatus(s, timeline = null) {
    const moves = legalMoves(s);
    const check = inCheck(s, s.turn);
    if (!moves.length) return check ? { kind: 'checkmate', winner: OPP[s.turn], check: true } : { kind: 'stalemate', winner: null, check: false };
    if (s.half >= 100) return { kind: 'draw', reason: '50-move rule', check };
    if (insufficientMaterial(s)) return { kind: 'draw', reason: 'insufficient material', check };
    if (timeline && timeline.length > 1) {
      const key = positionKey(s);
      let count = 0;
      for (const past of timeline) if (positionKey(past) === key) count++;
      if (count >= 3) return { kind: 'draw', reason: 'threefold repetition', check };
    }
    return { kind: check ? 'check' : 'play', winner: null, check };
  }

  function toSan(s, move, legal = legalMoves(s)) {
    const piece = s.board[move.from.r][move.from.c];
    if (!piece) return '';
    const type = piece[1];
    const dest = sqName(move.to.r, move.to.c);
    let san = '';
    if (move.castle) {
      san = move.castle === 'K' ? 'O-O' : 'O-O-O';
    } else {
      const capture = !!(move.captured || move.ep);
      if (type === 'P') {
        if (capture) san += FILES[move.from.c] + 'x';
        san += dest;
        if (move.promotion) san += '=' + move.promotion;
      } else {
        san += type;
        const others = legal.filter((x) => x.to.r === move.to.r && x.to.c === move.to.c
          && !(x.from.r === move.from.r && x.from.c === move.from.c)
          && s.board[x.from.r][x.from.c]?.[1] === type);
        if (others.length) {
          const sameFile = others.some((x) => x.from.c === move.from.c);
          const sameRank = others.some((x) => x.from.r === move.from.r);
          if (!sameFile) san += FILES[move.from.c];
          else if (!sameRank) san += String(8 - move.from.r);
          else san += FILES[move.from.c] + String(8 - move.from.r);
        }
        if (capture) san += 'x';
        san += dest;
      }
    }
    const next = applyMove(s, move);
    if (next && inCheck(next, next.turn)) san += legalMoves(next).length ? '+' : '#';
    return san;
  }

  const PST = {
    P: [
      [0,0,0,0,0,0,0,0], [50,50,50,50,50,50,50,50], [10,10,20,30,30,20,10,10], [5,5,10,25,25,10,5,5],
      [0,0,0,20,20,0,0,0], [5,-5,-10,0,0,-10,-5,5], [5,10,10,-20,-20,10,10,5], [0,0,0,0,0,0,0,0]
    ],
    N: [
      [-50,-40,-30,-30,-30,-30,-40,-50], [-40,-20,0,0,0,0,-20,-40], [-30,0,10,15,15,10,0,-30], [-30,5,15,20,20,15,5,-30],
      [-30,0,15,20,20,15,0,-30], [-30,5,10,15,15,10,5,-30], [-40,-20,0,5,5,0,-20,-40], [-50,-40,-30,-30,-30,-30,-40,-50]
    ],
    B: [
      [-20,-10,-10,-10,-10,-10,-10,-20], [-10,0,0,0,0,0,0,-10], [-10,0,5,10,10,5,0,-10], [-10,5,5,10,10,5,5,-10],
      [-10,0,10,10,10,10,0,-10], [-10,10,10,10,10,10,10,-10], [-10,5,0,0,0,0,5,-10], [-20,-10,-10,-10,-10,-10,-10,-20]
    ],
    R: [
      [0,0,0,0,0,0,0,0], [5,10,10,10,10,10,10,5], [-5,0,0,0,0,0,0,-5], [-5,0,0,0,0,0,0,-5],
      [-5,0,0,0,0,0,0,-5], [-5,0,0,0,0,0,0,-5], [-5,0,0,0,0,0,0,-5], [0,0,0,5,5,0,0,0]
    ],
    Q: [
      [-20,-10,-10,-5,-5,-10,-10,-20], [-10,0,0,0,0,0,0,-10], [-10,0,5,5,5,5,0,-10], [-5,0,5,5,5,5,0,-5],
      [0,0,5,5,5,5,0,-5], [-10,5,5,5,5,5,0,-10], [-10,0,5,0,0,0,0,-10], [-20,-10,-10,-5,-5,-10,-10,-20]
    ],
    K: [
      [-30,-40,-40,-50,-50,-40,-40,-30], [-30,-40,-40,-50,-50,-40,-40,-30], [-30,-40,-40,-50,-50,-40,-40,-30], [-30,-40,-40,-50,-50,-40,-40,-30],
      [-20,-30,-30,-40,-40,-30,-30,-20], [-10,-20,-20,-20,-20,-20,-20,-10], [20,20,0,0,0,0,20,20], [20,30,10,0,0,10,30,20]
    ]
  };

  function evaluateForSide(s) {
    let white = 0;
    let whiteBishops = 0, blackBishops = 0;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const p = s.board[r][c];
      if (!p) continue;
      const type = p[1];
      const table = PST[type];
      const value = VALUES[type] + table[p[0] === 'w' ? r : 7 - r][p[0] === 'w' ? c : 7 - c];
      if (p[0] === 'w') { white += value; if (type === 'B') whiteBishops++; }
      else { white -= value; if (type === 'B') blackBishops++; }
    }
    if (whiteBishops >= 2) white += 25;
    if (blackBishops >= 2) white -= 25;
    return s.turn === 'w' ? white : -white;
  }

  function moveOrderScore(move) {
    return (move.captured ? VALUES[move.captured[1]] : 0) + (move.promotion ? 700 : 0) + (move.ep ? 40 : 0);
  }

  function negamax(s, depth, alpha, beta, deadline) {
    if (performance.now() > deadline) return evaluateForSide(s);
    if (s.half >= 100 || insufficientMaterial(s)) return 0;
    if (depth <= 0) return evaluateForSide(s);
    const moves = legalMoves(s).sort((a, b) => moveOrderScore(b) - moveOrderScore(a));
    if (!moves.length) return inCheck(s, s.turn) ? -MATE + (10 - depth) : 0;
    let best = -Infinity;
    for (const move of moves) {
      const next = applyMove(s, move);
      const score = -negamax(next, depth - 1, -beta, -alpha, deadline);
      if (score > best) best = score;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
    }
    return best;
  }

  function chooseAiMove(s, levelKey = 'club') {
    const cfg = LEVELS[levelKey] || LEVELS.club;
    const moves = legalMoves(s);
    if (!moves.length) return null;
    const ordered = moves.sort((a, b) => moveOrderScore(b) - moveOrderScore(a));
    const deadline = performance.now() + cfg.time;
    const scored = [];
    for (const move of ordered) {
      if (performance.now() > deadline && scored.length) break;
      const next = applyMove(s, move);
      let score = -negamax(next, Math.max(0, cfg.depth - 1), -Infinity, Infinity, deadline);
      if (cfg.noise) score += (Math.random() * 2 - 1) * cfg.noise;
      scored.push({ move, score });
    }
    if (!scored.length) return ordered[0];
    scored.sort((a, b) => b.score - a.score);
    if (cfg.randomTop > 1) {
      const top = scored.slice(0, Math.min(cfg.randomTop, scored.length));
      return top[Math.floor(Math.random() * top.length)].move;
    }
    return scored[0].move;
  }

  /* ---------- page state ---------- */
  const boardEl = $('#board');
  const statusTitle = $('#statusTitle');
  const statusText = $('#statusText');
  const thinkingEl = $('#thinking');
  const thinkingText = $('#thinkingText');
  const turnBadge = $('#turnBadge');
  const checkIndicator = $('#checkIndicator');
  const moveTotal = $('#moveTotal');
  const moveListEl = $('#moveList');
  const moveCount = $('#moveCount');
  const phaseLabel = $('#phaseLabel');
  const lastMoveLabel = $('#lastMoveLabel');
  const liveEl = $('#live');
  const toastEl = $('#toast');
  const promotionDialog = $('#promotionDialog');
  const resultDialog = $('#resultDialog');
  const promoGrid = $('#promoGrid');
  const resultKicker = $('#resultKicker');
  const resultTitle = $('#resultTitle');
  const resultText = $('#resultText');
  const confirmDialog = $('#confirmDialog');
  const confirmCancel = $('#confirmCancel');
  const confirmEyebrow = $('#confirmEyebrow');
  const confirmTitle = $('#confirmTitle');
  const confirmText = $('#confirmText');
  const confirmActionBtn = $('#confirmActionBtn');
  const fenLoader = $('#fenLoader');
  const fenInput = $('#fenInput');
  const fenError = $('#fenError');
  const loadFenBtn = $('#loadFenBtn');
  const historyCount = $('#historyCount');
  const historyEmpty = $('#historyEmpty');
  const historyList = $('#historyList');

  let settings = { side: 'w', level: 'club', sound: true };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && ['w', 'b', '2'].includes(saved.side)) settings.side = saved.side;
    if (saved && LEVELS[saved.level]) settings.level = saved.level;
    if (saved && typeof saved.sound === 'boolean') settings.sound = saved.sound;
  } catch (e) {}

  let playerSide = settings.side;
  let level = settings.level;
  let soundOn = settings.sound;
  let mode = playerSide === '2' ? 'local' : 'cpu';
  let cpuColor = mode === 'cpu' ? (playerSide === 'w' ? 'b' : 'w') : null;
  let flipped = playerSide === 'b';
  let state = initialState();
  let timeline = [cloneState(state)];
  let moveLog = [];
  let gameStatus = getStatus(state, timeline);
  let selected = null;
  let selectedMoves = [];
  let aiThinking = false;
  let aiToken = 0;
  let aiTimer = 0;
  let pendingPromotion = null;
  let resultOverride = null;
  let resultShown = false;
  let isGameOver = false;
  let focusSq = 'e2';
  let toastTimer = 0;
  let audio = null;
  let boardButtons = [];
  let boardHadFocus = false;

  function saveSettings() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ side: playerSide, level, sound: soundOn })); } catch (e) {}
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      area.setSelectionRange(0, area.value.length);
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (e) { return false; }
  }

  function clearSavedGame() {
    try { localStorage.removeItem(GAME_KEY); } catch (e) {}
  }

  function isCustomStart(start = timeline[0]) {
    return !!start && toFen(start) !== START_FEN;
  }

  function saveGame() {
    if (isGameOver || (!moveLog.length && !isCustomStart())) {
      clearSavedGame();
      return;
    }
    try {
      localStorage.setItem(GAME_KEY, JSON.stringify({
        v: 1,
        state,
        timeline,
        moveLog,
        playerSide,
        level,
        flipped,
        savedAt: Date.now()
      }));
    } catch (e) {
      clearSavedGame();
    }
  }

  function isSavedState(s) {
    if (!s || !Array.isArray(s.board) || s.board.length !== 8 || !Array.isArray(s.captures)) return false;
    if (s.turn !== 'w' && s.turn !== 'b') return false;
    if (!s.castling || typeof s.castling !== 'object') return false;
    if (!['wK', 'wQ', 'bK', 'bQ'].every((key) => typeof s.castling[key] === 'boolean')) return false;
    if (!Number.isInteger(s.half) || !Number.isInteger(s.full)) return false;
    for (const row of s.board) {
      if (!Array.isArray(row) || row.length !== 8) return false;
      for (const piece of row) {
        if (piece === null) continue;
        if (typeof piece !== 'string' || piece.length !== 2 || !PIECE_TYPES.has(piece[1]) || (piece[0] !== 'w' && piece[0] !== 'b')) return false;
      }
    }
    if (s.ep !== null && !(s.ep && Number.isInteger(s.ep.r) && Number.isInteger(s.ep.c) && inBounds(s.ep.r, s.ep.c))) return false;
    if (s.lastMove) {
      const from = s.lastMove.from, to = s.lastMove.to;
      if (!from || !to || !Number.isInteger(from.r) || !Number.isInteger(from.c) || !Number.isInteger(to.r) || !Number.isInteger(to.c)) return false;
      if (!inBounds(from.r, from.c) || !inBounds(to.r, to.c)) return false;
    }
    return true;
  }

  function restoreGame() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(GAME_KEY) || 'null'); } catch (e) { saved = null; }
    const valid = saved && saved.v === 1
      && ['w', 'b', '2'].includes(saved.playerSide)
      && LEVELS[saved.level]
      && Array.isArray(saved.timeline) && saved.timeline.length >= 1
      && Array.isArray(saved.moveLog)
      && saved.moveLog.length === saved.timeline.length - 1
      && saved.timeline.every(isSavedState);
    if (!valid) { clearSavedGame(); return false; }
    if (!saved.moveLog.length && !isCustomStart(saved.timeline[0])) { clearSavedGame(); return false; }
    for (let i = 0; i < saved.moveLog.length; i++) {
      const entry = saved.moveLog[i];
      if (!entry || typeof entry.san !== 'string' || (entry.color !== 'w' && entry.color !== 'b') || entry.color !== saved.timeline[i].turn) {
        clearSavedGame();
        return false;
      }
    }
    const last = saved.timeline[saved.timeline.length - 1];
    if (['checkmate', 'stalemate', 'draw'].includes(getStatus(last, saved.timeline).kind)) {
      clearSavedGame();
      return false;
    }
    playerSide = saved.playerSide;
    level = saved.level;
    mode = playerSide === '2' ? 'local' : 'cpu';
    cpuColor = mode === 'cpu' ? (playerSide === 'w' ? 'b' : 'w') : null;
    flipped = !!saved.flipped;
    state = cloneState(last);
    timeline = saved.timeline.map((item) => cloneState(item));
    moveLog = saved.moveLog.map((entry) => ({ ...entry }));
    selected = null;
    selectedMoves = [];
    pendingPromotion = null;
    resultOverride = null;
    resultShown = false;
    isGameOver = false;
    const focusKing = findKing(state, state.turn);
    focusSq = state.lastMove ? sqName(state.lastMove.to.r, state.lastMove.to.c) : (focusKing ? sqName(focusKing.r, focusKing.c) : (playerSide === 'b' ? 'e7' : 'e2'));
    saveSettings();
    buildBoard();
    refreshAll();
    toast('Resumed your last game.');
    return true;
  }

  function parseFen(text) {
    const raw = String(text || '').trim();
    if (!raw) throw new Error('Paste a FEN first.');
    const parts = raw.split(/\s+/);
    if (parts.length < 4) throw new Error('A FEN needs at least four fields.');
    if (parts[1] !== 'w' && parts[1] !== 'b') throw new Error('The side to move must be "w" or "b".');
    if (parts[2] !== '-' && !/^[KQkq]{1,4}$/.test(parts[2])) throw new Error('Castling must be "-" or a combination of KQkq.');
    if (parts[2] !== '-' && new Set(parts[2]).size !== parts[2].length) throw new Error('Castling rights cannot repeat.');
    if (parts[3] !== '-' && !/^[a-h][36]$/.test(parts[3])) throw new Error('En passant must be "-" or a square on rank 3 or 6.');
    const half = parts[4] === undefined ? 0 : Number(parts[4]);
    const full = parts[5] === undefined ? 1 : Number(parts[5]);
    if (!Number.isInteger(half) || half < 0) throw new Error('Halfmove clock must be a non-negative integer.');
    if (!Number.isInteger(full) || full < 1) throw new Error('Fullmove number must be a positive integer.');
    let next;
    try { next = fromFen(raw); } catch (e) { throw new Error('That FEN could not be read. Check the board layout.'); }
    next.half = half;
    next.full = full;
    let whiteKings = 0, blackKings = 0;
    for (const row of next.board) for (const piece of row) {
      if (piece === 'wK') whiteKings++;
      else if (piece === 'bK') blackKings++;
    }
    if (whiteKings !== 1 || blackKings !== 1) throw new Error('A playable FEN needs exactly one king per side.');
    for (let c = 0; c < 8; c++) {
      if (next.board[0][c]?.[1] === 'P' || next.board[7][c]?.[1] === 'P') throw new Error('Pawns cannot sit on the first or eighth rank.');
    }
    if (next.ep) {
      if (next.board[next.ep.r][next.ep.c]) throw new Error('The en passant square must be empty.');
      if (next.ep.r !== (next.turn === 'w' ? 2 : 5)) throw new Error('The en passant square does not match the side to move.');
    }
    if (inCheck(next, OPP[next.turn])) throw new Error('The side not to move is in check.');
    const status = getStatus(next, [cloneState(next)]);
    if (status.kind === 'checkmate' || status.kind === 'stalemate' || status.kind === 'draw') throw new Error('That position is already over.');
    return next;
  }

  function applyPosition(next) {
    aiToken++;
    clearTimeout(aiTimer);
    aiThinking = false;
    if (promotionDialog.open) promotionDialog.close();
    if (resultDialog.open) resultDialog.close();
    selected = null;
    selectedMoves = [];
    pendingPromotion = null;
    resultOverride = null;
    resultShown = false;
    isGameOver = false;
    currentResultEntry = null;
    state = cloneState(next);
    timeline = [cloneState(state)];
    moveLog = [];
    const king = findKing(state, state.turn);
    focusSq = king ? sqName(king.r, king.c) : 'e2';
    buildBoard();
    refreshAll();
    saveGame();
    if (mode === 'cpu' && state.turn === cpuColor) scheduleAI();
  }

  let pendingConfirm = null;
  let confirmedAction = false;
  let resumeAiAfterCancel = false;

  function hasLiveGame() {
    return !isGameOver && (moveLog.length > 0 || isCustomStart());
  }

  function openConfirm(options, action) {
    if (!action || confirmDialog.open) return;
    pendingConfirm = action;
    confirmEyebrow.textContent = options.eyebrow;
    confirmTitle.textContent = options.title;
    confirmText.textContent = options.text;
    confirmActionBtn.textContent = options.confirmLabel;
    resumeAiAfterCancel = false;
    if (aiThinking) {
      aiToken++;
      clearTimeout(aiTimer);
      aiThinking = false;
      resumeAiAfterCancel = true;
      updateBoard();
      updateStatus();
      syncControls();
    }
    confirmDialog.showModal();
    setTimeout(() => { if (confirmDialog.open) confirmCancel.focus({ preventScroll: true }); }, 20);
  }

  function confirmDiscard(action) {
    if (!hasLiveGame()) { action(); return; }
    openConfirm({
      eyebrow: 'CURRENT GAME',
      title: 'Discard this game?',
      text: 'Your current position and moves will be lost. This cannot be undone.',
      confirmLabel: 'Discard game'
    }, action);
  }

  function confirmResign() {
    if (!hasLiveGame()) { resign(); return; }
    openConfirm({
      eyebrow: 'CURRENT GAME',
      title: 'Resign this game?',
      text: 'The game ends immediately and counts as a loss. This cannot be undone.',
      confirmLabel: 'Resign game'
    }, resign);
  }

  function requestNewGame(side = playerSide, nextLevel = level) {
    confirmDiscard(() => newGame(side, nextLevel));
  }

  function loadFenFromInput() {
    let next;
    try {
      next = parseFen(fenInput.value);
    } catch (error) {
      fenError.textContent = error.message || 'That FEN could not be read.';
      fenError.hidden = false;
      fenInput.focus();
      return;
    }
    fenError.hidden = true;
    fenError.textContent = '';
    confirmDiscard(() => {
      applyPosition(next);
      fenInput.value = toFen(next);
      fenLoader.open = false;
      toast('Position loaded.');
    });
  }

  function gameResultToken() {
    if (resultOverride) return resultOverride.winner === 'w' ? '1-0' : '0-1';
    if (gameStatus.kind === 'checkmate') return gameStatus.winner === 'w' ? '1-0' : '0-1';
    if (gameStatus.kind === 'stalemate' || gameStatus.kind === 'draw') return '1/2-1/2';
    return '*';
  }

  function pgnPlayers() {
    return {
      white: mode === 'local' ? 'White' : playerSide === 'w' ? 'You' : 'Aurelia',
      black: mode === 'local' ? 'Black' : playerSide === 'b' ? 'You' : 'Aurelia'
    };
  }

  function buildPgn() {
    const date = new Date();
    const stamp = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
    const { white, black } = pgnPlayers();
    const start = timeline[0] || state;
    const startFen = toFen(start);
    const result = gameResultToken();
    const headers = [
      '[Event "Midnight Gambit"]',
      '[Site "preston.drum.family"]',
      `[Date "${stamp}"]`,
      `[White "${white}"]`,
      `[Black "${black}"]`,
      `[Result "${result}"]`
    ];
    if (startFen !== START_FEN) headers.push('[SetUp "1"]', `[FEN "${startFen}"]`);
    const parts = [];
    let moveNumber = Number.isInteger(start.full) && start.full > 0 ? start.full : 1;
    for (let i = 0; i < moveLog.length; i++) {
      const entry = moveLog[i];
      if (entry.color === 'w') parts.push(`${moveNumber}.`);
      else if (i === 0) parts.push(`${moveNumber}...`);
      parts.push(entry.san);
      if (entry.color === 'b') moveNumber++;
    }
    parts.push(result);
    return `${headers.join('\n')}\n\n${parts.join(' ')}\n`;
  }

  let currentResultEntry = null;

  function loadHistory() {
    try {
      const list = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      if (!Array.isArray(list)) return [];
      return list.filter((game) => game
        && typeof game.pgn === 'string'
        && typeof game.result === 'string'
        && typeof game.white === 'string'
        && typeof game.black === 'string'
        && Number.isFinite(game.savedAt)
        && Number.isInteger(game.moves)).slice(0, HISTORY_LIMIT);
    } catch (e) { return []; }
  }

  function saveHistory(list) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, HISTORY_LIMIT))); } catch (e) {}
  }

  function formatResultLabel(result) {
    return result === '1/2-1/2' ? '½–½' : String(result).replace('-', '–');
  }

  function formatHistoryDate(stamp) {
    if (!Number.isFinite(stamp)) return '';
    try { return new Date(stamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); } catch (e) { return ''; }
  }

  function renderHistory() {
    const games = loadHistory();
    setText(historyCount, String(games.length));
    historyEmpty.hidden = games.length > 0;
    if (!games.length) { historyList.replaceChildren(); return; }
    const rows = games.map((game, index) => {
      const li = document.createElement('li');
      li.className = 'history-row';
      const main = document.createElement('div');
      main.className = 'history-main';
      const title = document.createElement('b');
      title.textContent = `${game.white} vs ${game.black}`;
      const meta = document.createElement('small');
      const bits = [formatResultLabel(game.result), game.reason || 'Result'];
      if (game.level && LEVELS[game.level]) bits.push(LEVELS[game.level].name);
      bits.push(`${game.moves} ${game.moves === 1 ? 'move' : 'moves'}`);
      const when = formatHistoryDate(game.savedAt);
      if (when) bits.push(when);
      meta.textContent = bits.join(' · ');
      main.append(title, meta);
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'action-btn history-copy';
      copy.dataset.historyIndex = String(index);
      copy.textContent = 'Copy PGN';
      copy.setAttribute('aria-label', `Copy PGN: ${game.white} vs ${game.black}, ${formatResultLabel(game.result)}, ${game.moves} moves`);
      li.append(main, copy);
      return li;
    });
    historyList.replaceChildren(...rows);
  }

  function recordFinishedGame(info) {
    if (!moveLog.length && !isCustomStart()) return;
    const now = Date.now();
    const entry = {
      v: 1,
      id: `${now}-${Math.random().toString(36).slice(2, 7)}`,
      savedAt: now,
      result: gameResultToken(),
      reason: (info && info.title) || 'Result',
      white: pgnPlayers().white,
      black: pgnPlayers().black,
      level: mode === 'cpu' ? level : null,
      moves: moveLog.length,
      pgn: buildPgn()
    };
    currentResultEntry = entry.id;
    saveHistory([entry, ...loadHistory()]);
    renderHistory();
  }

  function dropCurrentResultEntry() {
    if (!currentResultEntry) return;
    const id = currentResultEntry;
    currentResultEntry = null;
    saveHistory(loadHistory().filter((game) => game.id !== id));
    renderHistory();
  }

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('on'), 2600);
  }

  function announce(message) {
    liveEl.textContent = '';
    setTimeout(() => { liveEl.textContent = message; }, 20);
  }

  function setText(el, text) {
    if (el.textContent !== text) el.textContent = text;
  }

  function initAudio() {
    if (!soundOn || audio) {
      if (audio && audio.state === 'suspended') audio.resume().catch(() => {});
      return;
    }
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (Context) audio = new Context();
    } catch (e) { audio = null; }
  }

  document.addEventListener('pointerdown', () => initAudio(), { passive: true });
  document.addEventListener('keydown', () => initAudio());

  function tone(freq, duration, type = 'sine', volume = .03, when = 0) {
    if (!soundOn || !audio) return;
    const start = audio.currentTime + when;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + .02);
  }

  function playSound(kind) {
    if (!soundOn || !audio) return;
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    if (kind === 'move') { tone(430, .045, 'sine', .018); tone(620, .025, 'sine', .01, .02); }
    else if (kind === 'capture') { tone(150, .09, 'square', .028); tone(95, .12, 'sine', .02, .03); }
    else if (kind === 'castle') { tone(330, .06, 'triangle', .02); tone(495, .08, 'triangle', .02, .05); }
    else if (kind === 'promote') { [523, 659, 784].forEach((f, i) => tone(f, .1, 'triangle', .018, i * .045)); }
    else if (kind === 'check') { tone(260, .13, 'triangle', .035); tone(340, .13, 'triangle', .025, .1); }
    else if (kind === 'end') { [392, 329, 262].forEach((f, i) => tone(f, .2, 'triangle', .03, i * .11)); }
  }

  /* ---------- board rendering ---------- */
  function buildBoard() {
    boardHadFocus = !!document.activeElement && document.activeElement.classList?.contains('square');
    boardEl.textContent = '';
    boardButtons = [];
    for (let dr = 0; dr < 8; dr++) for (let dc = 0; dc < 8; dc++) {
      const r = flipped ? 7 - dr : dr;
      const c = flipped ? 7 - dc : dc;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'square';
      b.dataset.r = String(r);
      b.dataset.c = String(c);
      b.dataset.dr = String(dr);
      b.dataset.dc = String(dc);
      b.dataset.sq = sqName(r, c);
      b.setAttribute('role', 'gridcell');
      b.setAttribute('aria-rowindex', String(dr + 1));
      b.setAttribute('aria-colindex', String(dc + 1));
      boardEl.append(b);
      boardButtons.push(b);
    }
    updateBoard();
    if (boardHadFocus) {
      const target = boardButtons.find((b) => b.dataset.sq === focusSq) || boardButtons[0];
      if (target) target.focus({ preventScroll: true });
    }
  }

  function updateBoard() {
    const active = document.activeElement;
    if (active && active.classList?.contains('square')) focusSq = active.dataset.sq;
    if (!boardButtons.some((b) => b.dataset.sq === focusSq)) focusSq = 'e2';
    for (const b of boardButtons) {
      const r = Number(b.dataset.r), c = Number(b.dataset.c);
      const dr = Number(b.dataset.dr), dc = Number(b.dataset.dc);
      const p = state.board[r][c];
      const isSelected = !!(selected && selected.r === r && selected.c === c);
      const legal = selectedMoves.filter((m) => m.to.r === r && m.to.c === c);
      const isLegal = legal.length > 0;
      const isCapture = legal.some((m) => m.captured || m.ep);
      const isLast = !!(state.lastMove && ((state.lastMove.from.r === r && state.lastMove.from.c === c) || (state.lastMove.to.r === r && state.lastMove.to.c === c)));
      const isCheck = !!p && p[1] === 'K' && p[0] === state.turn && (gameStatus.check || gameStatus.kind === 'checkmate');
      const classes = ['square', (r + c) % 2 === 0 ? 'light' : 'dark'];
      if (isLast) classes.push('last');
      if (isSelected) classes.push('selected');
      if (isCheck) classes.push('in-check');
      if (isLegal) classes.push(isCapture ? 'capture' : 'legal');
      b.className = classes.join(' ');
      b.innerHTML = '';
      if (dc === 0) {
        const rank = document.createElement('span');
        rank.className = 'coord rank';
        rank.textContent = String(flipped ? dr + 1 : 8 - dr);
        b.append(rank);
      }
      if (dr === 7) {
        const file = document.createElement('span');
        file.className = 'coord file';
        file.textContent = FILES[flipped ? 7 - dc : dc];
        b.append(file);
      }
      if (p) b.append(pieceSvg(p[1], p[0]));
      const label = [b.dataset.sq, p ? `${COLOR_NAMES[p[0]].toLowerCase()} ${NAMES[p[1]]}` : 'empty'];
      if (isSelected) label.push('selected');
      if (isLegal) label.push(isCapture ? 'capture' : 'legal move');
      if (isCheck) label.push('in check');
      b.setAttribute('aria-label', label.join(', '));
      b.setAttribute('aria-selected', String(isSelected));
      b.setAttribute('aria-disabled', String(aiThinking || isGameOver));
      b.tabIndex = b.dataset.sq === focusSq ? 0 : -1;
    }
    boardEl.setAttribute('aria-busy', String(aiThinking));
  }

  function focusSquare(square) {
    const target = boardButtons.find((b) => b.dataset.sq === square);
    if (!target) return;
    for (const b of boardButtons) b.tabIndex = b === target ? 0 : -1;
    focusSq = square;
    target.focus({ preventScroll: true });
  }

  function playerName(color) {
    if (mode === 'local') return COLOR_NAMES[color];
    return color === playerSide ? 'You' : 'Aurelia';
  }

  function playerMeta(color) {
    if (mode === 'local') return `${COLOR_NAMES[color]} · local`;
    return color === playerSide ? `Playing ${COLOR_NAMES[color]} · ${LEVELS[level].name}` : `Computer · ${LEVELS[level].name}`;
  }

  function updatePlayer(prefix, color) {
    const row = $('#' + prefix + 'Player');
    const name = $('#' + prefix + 'Name');
    const meta = $('#' + prefix + 'Meta');
    const avatar = $('#' + prefix + 'Avatar');
    const captured = $('#' + prefix + 'Captured');
    const material = $('#' + prefix + 'Material');
    row.classList.toggle('active', !isGameOver && state.turn === color);
    name.textContent = playerName(color);
    meta.textContent = playerMeta(color);
    avatar.className = `player-avatar ${color}`;
    avatar.replaceChildren(pieceSvg('K', color));
    const pieces = state.captures.filter((c) => c.color !== color);
    captured.innerHTML = pieces.map((c) => pieceMarkup(c.type, c.color, 'cap-piece piece')).join('');
    captured.setAttribute('aria-label', pieces.length ? `Captured: ${pieces.map((c) => COLOR_NAMES[c.color] + ' ' + NAMES[c.type]).join(', ')}` : 'No captured pieces');
    const mine = state.captures.filter((c) => c.color !== color).reduce((sum, c) => sum + VALUES[c.type], 0);
    const theirs = state.captures.filter((c) => c.color === color).reduce((sum, c) => sum + VALUES[c.type], 0);
    const diff = Math.round((mine - theirs) / 100);
    material.textContent = diff > 0 ? `+${diff}` : diff < 0 ? `−${Math.abs(diff)}` : '';
  }

  function updatePlayers() {
    const topColor = flipped ? 'w' : 'b';
    const bottomColor = OPP[topColor];
    updatePlayer('top', topColor);
    updatePlayer('bottom', bottomColor);
  }

  function renderMoves() {
    if (!moveLog.length) {
      moveListEl.innerHTML = '<li class="move-empty">No moves yet.</li>';
      moveCount.textContent = '0 moves';
      return;
    }
    const start = timeline[0] || state;
    let moveNumber = Number.isInteger(start.full) && start.full > 0 ? start.full : 1;
    const rows = [];
    let row = null;
    const addRow = () => {
      const li = document.createElement('li');
      li.className = 'move-row';
      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = `${moveNumber}.`;
      const white = document.createElement('span');
      const black = document.createElement('span');
      li.append(num, white, black);
      row = { li, white, black };
      rows.push(row);
      return row;
    };
    for (let i = 0; i < moveLog.length; i++) {
      const entry = moveLog[i];
      if (entry.color === 'w') {
        const current = addRow();
        current.white.textContent = entry.san;
        if (i === moveLog.length - 1) current.white.className = 'last';
      } else {
        const current = row || addRow();
        current.black.textContent = entry.san;
        if (i === moveLog.length - 1) current.black.className = 'last';
        row = null;
        moveNumber++;
      }
    }
    moveListEl.replaceChildren(...rows.map((item) => item.li));
    moveListEl.scrollTop = moveListEl.scrollHeight;
    moveCount.textContent = `${moveLog.length} ${moveLog.length === 1 ? 'move' : 'moves'}`;
  }

  function getResultInfo() {
    if (resultOverride) {
      return {
        kicker: 'RESIGNATION',
        title: 'Resignation',
        text: `${playerName(resultOverride.loser)} resigned. ${playerName(resultOverride.winner)} wins.`
      };
    }
    if (gameStatus.kind === 'checkmate') {
      const winner = playerName(gameStatus.winner);
      return {
        kicker: 'CHECKMATE',
        title: 'Checkmate',
        text: winner === 'You' ? 'You win. The king has nowhere to run.' : `${winner} wins. The king has nowhere to run.`
      };
    }
    if (gameStatus.kind === 'stalemate') {
      return { kicker: 'DRAW', title: 'Stalemate', text: 'No legal moves remain, but the king is not in check.' };
    }
    if (gameStatus.kind === 'draw') {
      return { kicker: 'DRAW', title: 'Draw', text: `The game is drawn by ${gameStatus.reason}.` };
    }
    return null;
  }

  function updateStatus() {
    const result = getResultInfo();
    if (result) {
      setText(statusTitle, result.title);
      setText(statusText, result.text);
      setText(turnBadge, 'FINAL');
      setText(checkIndicator, 'GAME OVER');
      checkIndicator.className = '';
    } else if (aiThinking) {
      setText(statusTitle, 'Aurelia is thinking');
      setText(statusText, `${LEVELS[level].name} level is calculating the next move.`);
      setText(turnBadge, COLOR_NAMES[state.turn].toUpperCase());
      setText(checkIndicator, gameStatus.check ? 'CHECK' : 'NO CHECK');
      checkIndicator.className = gameStatus.check ? 'check-on' : '';
    } else {
      setText(statusTitle, gameStatus.check ? 'Check.' : `${COLOR_NAMES[state.turn]} to move`);
      if (gameStatus.check) setText(statusText, state.turn === playerSide && mode === 'cpu' ? 'You must answer the check.' : `${playerName(state.turn)} must answer the check.`);
      else if (selected) setText(statusText, `${selectedMoves.length} legal ${selectedMoves.length === 1 ? 'move' : 'moves'} from ${sqName(selected.r, selected.c)}.`);
      else if (mode === 'cpu' && state.turn === playerSide) setText(statusText, `You are ${COLOR_NAMES[playerSide]}. Select a piece.`);
      else if (mode === 'local') setText(statusText, `${COLOR_NAMES[state.turn]} to move. Select a piece.`);
      else setText(statusText, 'Aurelia is ready. Watch the board.');
      setText(turnBadge, gameStatus.check ? 'CHECK' : COLOR_NAMES[state.turn].toUpperCase());
      setText(checkIndicator, gameStatus.check ? 'CHECK' : 'NO CHECK');
      checkIndicator.className = gameStatus.check ? 'check-on' : '';
    }
    setText(moveTotal, `MOVE ${Number.isInteger(state.full) && state.full > 0 ? state.full : 1}`);
    setText(phaseLabel, isGameOver ? 'FINAL' : gameStatus.check ? 'CHECK' : moveLog.length < 12 ? 'OPENING' : moveLog.length < 40 ? 'MIDDLEGAME' : 'ENDGAME');
    setText(lastMoveLabel, moveLog.length ? `LAST · ${moveLog[moveLog.length - 1].san}` : 'NO MOVES');
    thinkingEl.hidden = !aiThinking;
    thinkingText.textContent = `Aurelia is calculating · ${LEVELS[level].name}`;
  }

  function syncControls() {
    for (const b of $$('#sideGroup [data-side]')) b.setAttribute('aria-pressed', String(b.dataset.side === playerSide));
    for (const b of $$('#levelGroup [data-level]')) b.setAttribute('aria-pressed', String(b.dataset.level === level));
    setText($('#levelHint'), LEVELS[level].name);
    $('#soundToggle').setAttribute('aria-pressed', String(soundOn));
    $('#soundToggle').setAttribute('aria-label', `Sound ${soundOn ? 'on' : 'off'}. Toggle sound`);
    setText($('#soundLabel'), soundOn ? 'Sound on' : 'Sound off');
    $('#resign').disabled = isGameOver;
    $('#undo').disabled = timeline.length <= 1 || (aiThinking && timeline.length <= 1);
  }

  function refreshAll() {
    gameStatus = getStatus(state, timeline);
    isGameOver = !!resultOverride || ['checkmate', 'stalemate', 'draw'].includes(gameStatus.kind);
    updateBoard();
    updatePlayers();
    updateStatus();
    renderMoves();
    syncControls();
    if (isGameOver && !resultShown) showResult();
  }

  function showResult() {
    const info = getResultInfo();
    if (!info || resultShown) return;
    resultShown = true;
    recordFinishedGame(info);
    resultKicker.textContent = info.kicker;
    resultTitle.textContent = info.title;
    resultText.textContent = info.text;
    if (!resultDialog.open) {
      resultDialog.showModal();
      setTimeout(() => $('#rematch')?.focus({ preventScroll: true }), 30);
    }
    announce(`${info.title}. ${info.text}`);
  }

  function closeResult() {
    if (resultDialog.open) resultDialog.close();
    resultShown = true;
  }

  /* ---------- game flow ---------- */
  function newGame(side = playerSide, nextLevel = level, silent = false) {
    playerSide = side;
    level = nextLevel;
    mode = side === '2' ? 'local' : 'cpu';
    cpuColor = mode === 'cpu' ? (side === 'w' ? 'b' : 'w') : null;
    flipped = side === 'b';
    aiToken++;
    clearTimeout(aiTimer);
    aiThinking = false;
    selected = null;
    selectedMoves = [];
    pendingPromotion = null;
    resultOverride = null;
    resultShown = false;
    isGameOver = false;
    currentResultEntry = null;
    state = initialState();
    timeline = [cloneState(state)];
    moveLog = [];
    focusSq = side === 'b' ? 'e7' : 'e2';
    if (promotionDialog.open) promotionDialog.close();
    if (resultDialog.open) resultDialog.close();
    saveSettings();
    buildBoard();
    refreshAll();
    saveGame();
    if (!silent) toast(`${mode === 'local' ? 'Two-player table' : `You are ${COLOR_NAMES[playerSide]}`} · ${LEVELS[level].name}`);
    if (mode === 'cpu' && state.turn === cpuColor) scheduleAI();
  }

  function scheduleAI() {
    if (mode !== 'cpu' || isGameOver || state.turn !== cpuColor) return;
    aiThinking = true;
    const token = ++aiToken;
    updateBoard();
    updateStatus();
    syncControls();
    clearTimeout(aiTimer);
    aiTimer = setTimeout(() => {
      if (token !== aiToken || mode !== 'cpu' || isGameOver || state.turn !== cpuColor) return;
      const move = chooseAiMove(state, level);
      if (token !== aiToken) return;
      aiThinking = false;
      if (move) commitMove(move, true);
      else refreshAll();
    }, 250);
  }

  function commitMove(move, fromAI = false) {
    if (isGameOver || !move) return;
    const mover = state.turn;
    const san = toSan(state, move);
    const next = applyMove(state, move);
    if (!next) return;
    state = next;
    timeline.push(cloneState(state));
    moveLog.push({ san, color: mover });
    selected = null;
    selectedMoves = [];
    pendingPromotion = null;
    focusSq = sqName(move.to.r, move.to.c);
    aiThinking = false;
    refreshAll();
    saveGame();
    if (gameStatus.kind === 'checkmate' || gameStatus.kind === 'stalemate' || gameStatus.kind === 'draw' || resultOverride) playSound('end');
    else if (gameStatus.check) playSound('check');
    else if (move.promotion) playSound('promote');
    else if (move.castle) playSound('castle');
    else if (move.captured || move.ep) playSound('capture');
    else playSound('move');
    announce(`${playerName(mover)} played ${san}. ${gameStatus.check ? 'Check.' : ''}`);
    if (!isGameOver && mode === 'cpu' && state.turn === cpuColor) scheduleAI();
  }

  function selectPiece(r, c) {
    selected = { r, c };
    selectedMoves = legalMoves(state).filter((m) => m.from.r === r && m.from.c === c);
    focusSq = sqName(r, c);
    updateBoard();
    updateStatus();
    if (!selectedMoves.length) toast('That piece has no legal moves.');
  }

  function openPromotion(candidates) {
    pendingPromotion = candidates;
    const color = state.turn;
    for (const button of $$('[data-promo]', promoGrid)) {
      const glyph = $('.promo-piece', button);
      glyph.className = 'promo-piece';
      glyph.innerHTML = pieceMarkup(button.dataset.promo, color);
    }
    promotionDialog.showModal();
    setTimeout(() => promoGrid.querySelector('[data-promo="Q"]')?.focus({ preventScroll: true }), 20);
  }

  function choosePromotion(type) {
    if (!pendingPromotion) return;
    const move = pendingPromotion.find((m) => m.promotion === type);
    pendingPromotion = null;
    if (promotionDialog.open) promotionDialog.close();
    if (move) commitMove(move);
  }

  function handleSquare(r, c) {
    if (aiThinking || isGameOver || promotionDialog.open || resultDialog.open) return;
    const piece = state.board[r][c];
    if (selected) {
      const candidates = selectedMoves.filter((m) => m.to.r === r && m.to.c === c);
      if (candidates.length) {
        focusSq = sqName(r, c);
        if (candidates.some((m) => m.promotion)) openPromotion(candidates);
        else commitMove(candidates[0]);
        return;
      }
      if (piece && piece[0] === state.turn && (mode === 'local' || piece[0] === playerSide)) {
        selectPiece(r, c);
        return;
      }
      selected = null;
      selectedMoves = [];
      updateBoard();
      updateStatus();
      return;
    }
    if (!piece) return;
    if (piece[0] !== state.turn) {
      toast(`It is ${COLOR_NAMES[state.turn]}'s turn.`);
      return;
    }
    if (mode === 'cpu' && piece[0] !== playerSide) return;
    selectPiece(r, c);
  }

  function undoMove() {
    if (aiThinking) {
      aiToken++;
      clearTimeout(aiTimer);
      aiThinking = false;
    }
    if (promotionDialog.open) promotionDialog.close();
    if (resultDialog.open) resultDialog.close();
    if (timeline.length <= 1) {
      toast('No moves to undo.');
      return;
    }
    timeline.pop();
    if (mode === 'cpu') {
      while (timeline.length > 1 && timeline[timeline.length - 1].turn !== playerSide) timeline.pop();
    }
    state = cloneState(timeline[timeline.length - 1]);
    moveLog = moveLog.slice(0, timeline.length - 1);
    selected = null;
    selectedMoves = [];
    if (isGameOver) dropCurrentResultEntry();
    resultOverride = null;
    resultShown = false;
    isGameOver = false;
    if (promotionDialog.open) promotionDialog.close();
    refreshAll();
    saveGame();
    if (mode === 'cpu' && state.turn === cpuColor) scheduleAI();
    announce('Move undone.');
  }

  function resign() {
    if (isGameOver) return;
    aiToken++;
    clearTimeout(aiTimer);
    aiThinking = false;
    const loser = mode === 'local' ? state.turn : playerSide;
    resultOverride = { winner: OPP[loser], loser };
    selected = null;
    selectedMoves = [];
    resultShown = false;
    refreshAll();
    saveGame();
  }

  /* ---------- events ---------- */
  boardEl.addEventListener('click', (event) => {
    const square = event.target.closest('.square');
    if (!square) return;
    focusSq = square.dataset.sq;
    handleSquare(Number(square.dataset.r), Number(square.dataset.c));
  });

  boardEl.addEventListener('keydown', (event) => {
    if (!event.key.startsWith('Arrow')) return;
    const square = event.target.closest('.square');
    if (!square) return;
    event.preventDefault();
    const index = boardButtons.indexOf(square);
    let dr = Math.floor(index / 8), dc = index % 8;
    if (event.key === 'ArrowUp') dr = Math.max(0, dr - 1);
    if (event.key === 'ArrowDown') dr = Math.min(7, dr + 1);
    if (event.key === 'ArrowLeft') dc = Math.max(0, dc - 1);
    if (event.key === 'ArrowRight') dc = Math.min(7, dc + 1);
    focusSquare(boardButtons[dr * 8 + dc].dataset.sq);
  });

  $('#sideGroup').addEventListener('click', (event) => {
    const button = event.target.closest('[data-side]');
    if (!button) return;
    initAudio();
    requestNewGame(button.dataset.side, level);
  });
  $('#levelGroup').addEventListener('click', (event) => {
    const button = event.target.closest('[data-level]');
    if (!button) return;
    initAudio();
    requestNewGame(playerSide, button.dataset.level);
  });
  $('#newGame').addEventListener('click', () => { initAudio(); requestNewGame(); });
  loadFenBtn.addEventListener('click', loadFenFromInput);
  fenInput.addEventListener('input', () => {
    if (!fenError.hidden) { fenError.hidden = true; fenError.textContent = ''; }
  });
  fenLoader.addEventListener('toggle', () => {
    if (!fenLoader.open) return;
    fenError.hidden = true;
    fenError.textContent = '';
    setTimeout(() => { if (fenLoader.open) fenInput.focus({ preventScroll: true }); }, 20);
  });
  confirmCancel.addEventListener('click', () => confirmDialog.close());
  confirmActionBtn.addEventListener('click', () => {
    const action = pendingConfirm;
    pendingConfirm = null;
    confirmedAction = true;
    confirmDialog.close();
    if (action) action();
  });
  confirmDialog.addEventListener('close', () => {
    const confirmed = confirmedAction;
    confirmedAction = false;
    pendingConfirm = null;
    if (!confirmed && resumeAiAfterCancel) scheduleAI();
    resumeAiAfterCancel = false;
  });
  $('#undo').addEventListener('click', undoMove);
  $('#flip').addEventListener('click', () => {
    flipped = !flipped;
    buildBoard();
    updatePlayers();
    toast(flipped ? 'Board flipped · Black at the bottom' : 'Board flipped · White at the bottom');
  });
  $('#resign').addEventListener('click', confirmResign);
  $('#soundToggle').addEventListener('click', () => {
    soundOn = !soundOn;
    saveSettings();
    syncControls();
    if (soundOn) { initAudio(); playSound('move'); }
  });
  promoGrid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-promo]');
    if (button) choosePromotion(button.dataset.promo);
  });
  $('#promoCancel').addEventListener('click', () => promotionDialog.close());
  promotionDialog.addEventListener('cancel', () => {
    pendingPromotion = null;
    selected = null;
    selectedMoves = [];
    updateBoard();
    updateStatus();
  });
  promotionDialog.addEventListener('close', () => {
    if (pendingPromotion) {
      pendingPromotion = null;
      selected = null;
      selectedMoves = [];
      updateBoard();
      updateStatus();
    }
  });
  resultDialog.addEventListener('close', () => {
    const target = boardButtons.find((b) => b.dataset.sq === focusSq);
    if (target) target.focus({ preventScroll: true });
  });
  $('#review').addEventListener('click', () => resultDialog.close());
  $('#rematch').addEventListener('click', () => newGame());
  $('#copyPgn').addEventListener('click', async () => {
    const ok = await copyText(buildPgn());
    toast(ok ? 'PGN copied to clipboard.' : 'Could not copy PGN.');
  });
  $('#copyFen').addEventListener('click', async () => {
    const ok = await copyText(toFen(state));
    toast(ok ? 'FEN copied to clipboard.' : 'Could not copy FEN.');
  });
  historyList.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-history-index]');
    if (!button) return;
    const game = loadHistory()[Number(button.dataset.historyIndex)];
    if (!game) return;
    const ok = await copyText(game.pgn);
    toast(ok ? 'PGN copied to clipboard.' : 'Could not copy PGN.');
  });
  document.addEventListener('keydown', (event) => {
    if (promotionDialog.open || resultDialog.open || confirmDialog.open) return;
    const tag = event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (event.key === 'Escape') {
      selected = null;
      selectedMoves = [];
      updateBoard();
      updateStatus();
      return;
    }
    if (event.key.toLowerCase() === 'u') { event.preventDefault(); undoMove(); }
    if (event.key.toLowerCase() === 'f') { event.preventDefault(); $('#flip').click(); }
  });

  /* ---------- debug/test API ---------- */
  window.__chess = {
    get state() { return state; },
    get timeline() { return timeline; },
    get moveLog() { return moveLog; },
    get status() { return gameStatus; },
    get selected() { return selected; },
    pgn: buildPgn,
    fen: () => toFen(state),
    newGame,
    undo: undoMove,
    chooseAiMove: (key = level) => chooseAiMove(state, key),
    loadFen(fen) {
      aiToken++;
      clearTimeout(aiTimer);
      aiThinking = false;
      state = fromFen(fen);
      timeline = [cloneState(state)];
      moveLog = [];
      selected = null;
      selectedMoves = [];
      resultOverride = null;
      resultShown = false;
      if (resultDialog.open) resultDialog.close();
      focusSq = 'e1';
      buildBoard();
      refreshAll();
      clearSavedGame();
    },
    engine: { initialState, fromFen, toFen, legalMoves, applyMove, toSan, getStatus, inCheck, isAttacked, positionKey, insufficientMaterial, evaluateForSide, pseudoMoves }
  };

  const resumed = restoreGame();
  if (!resumed) {
    buildBoard();
    refreshAll();
  }
  renderHistory();
  if (mode === 'cpu' && state.turn === cpuColor) scheduleAI();
})();
</script>
