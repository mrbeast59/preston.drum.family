---
layout: game
title: "CSGO - Dust Protocol"
permalink: /csgo/
desktop_only: true
desktop_reason: "CSGO uses WASD to move, the mouse to aim and shoot, and keys to jump, reload, plant, defuse and buy."
---

<style>
  :root {
    --ink: #f6f1e7;
    --muted: #a7afac;
    --dim: #7c8582;
    --line: rgba(255, 255, 255, .13);
    --line-soft: rgba(255, 255, 255, .065);
    --panel: rgba(10, 12, 12, .66);
    --panel-strong: rgba(9, 10, 10, .93);
    --t: #f2a541;
    --ct: #5fb0e8;
    --danger: #e5534b;
    --good: #7fbf4d;
    --sand: #d3b98c;
    --mono: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
    --sans: "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
  }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { margin: 0; height: 100%; overflow: hidden; }
  body {
    color: var(--ink);
    background: #0b0c0c;
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
  }
  button, input, output { font: inherit; }
  button { color: inherit; }
  kbd {
    display: inline-block;
    min-width: 20px;
    margin: 0 1px;
    padding: 2px 5px;
    color: #e9e4d8;
    background: rgba(255, 255, 255, .08);
    border: 1px solid rgba(255, 255, 255, .18);
    border-bottom-color: rgba(255, 255, 255, .3);
    border-radius: 3px;
    font: 700 9px/1.4 var(--mono);
    letter-spacing: .04em;
    text-align: center;
    vertical-align: 1px;
  }
  #game {
    position: fixed;
    inset: 0;
    z-index: 0;
    display: block;
    width: 100%;
    height: 100%;
    background: #0b0c0c;
    cursor: crosshair;
  }

  /* ---------------------------------------------------------------- HUD --- */
  #hud { position: fixed; inset: 0; z-index: 10; pointer-events: none; }
  #grade {
    position: fixed;
    inset: 0;
    pointer-events: none;
    background:
      linear-gradient(180deg, rgba(4, 6, 8, .22) 0%, transparent 16%, transparent 82%, rgba(4, 6, 8, .26) 100%),
      radial-gradient(ellipse at 50% 46%, transparent 50%, rgba(5, 7, 9, .4) 100%);
  }
  :root { --hud-scale: 1; }
  #topbar { scale: var(--hud-scale); transform-origin: 50% 0; }
  #radarWrap { scale: var(--hud-scale); transform-origin: 0 0; }
  #money { scale: var(--hud-scale); transform-origin: 0 0; }
  #vitals { scale: var(--hud-scale); transform-origin: 0 100%; }
  #ammoBox { scale: var(--hud-scale); transform-origin: 100% 100%; }
  #killfeed { scale: var(--hud-scale); transform-origin: 100% 0; }
  #fps { scale: var(--hud-scale); transform-origin: 100% 0; }
  #objective { scale: var(--hud-scale); transform-origin: 50% 0; }
  #bombBanner { scale: var(--hud-scale); transform-origin: 50% 0; }
  #plantPrompt, #defusePrompt, #pickupPrompt, #toast { scale: var(--hud-scale); transform-origin: 50% 100%; }
  body.hide-radar #radarWrap { display: none; }
  body.hide-killfeed #killfeed { display: none; }
  body.hide-fps #fps { display: none; }
  @media (min-width: 981px) { body.hide-radar #money { top: 70px; } }
  #hud b, #hud #timer, #hud #bombTimer, #hud #moneyValue, #hud #health, #hud #armor, #hud #ammo, #hud #reserve, #hud #fps { font-family: var(--mono); font-variant-numeric: tabular-nums; }

  #damage {
    position: fixed;
    inset: 0;
    z-index: 9;
    pointer-events: none;
    opacity: var(--hurt, 0);
    background: radial-gradient(ellipse at 50% 50%, transparent 38%, rgba(176, 20, 20, .28) 72%, rgba(150, 12, 12, .62) 100%);
    transition: opacity .12s linear;
  }
  #damage.low { animation: lowhp 1.15s ease-in-out infinite; }
  @keyframes lowhp {
    0%, 100% { box-shadow: inset 0 0 70px rgba(190, 24, 24, .12); }
    50% { box-shadow: inset 0 0 120px rgba(190, 24, 24, .4); }
  }

  #topbar {
    position: absolute;
    top: 12px;
    left: 50%;
    display: flex;
    align-items: stretch;
    gap: 6px;
    transform: translateX(-50%);
  }
  .team {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 78px;
    padding: 7px 11px;
    background: linear-gradient(180deg, rgba(22, 24, 23, .72), rgba(8, 10, 9, .78));
    border: 1px solid var(--line);
    border-top: 2px solid var(--line);
    border-radius: 7px;
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 26px rgba(0, 0, 0, .35), inset 0 1px 0 rgba(255, 255, 255, .07);
  }
  .team b { font-size: 19px; font-weight: 800; line-height: 1; }
  .team-t { border-top-color: var(--t); }
  .team-ct { border-top-color: var(--ct); justify-content: flex-end; }
  .team-tag {
    display: grid;
    place-items: center;
    min-width: 22px;
    height: 20px;
    padding: 0 4px;
    border-radius: 3px;
    font: 800 10px/1 var(--mono);
    letter-spacing: .08em;
  }
  .team-t .team-tag { color: #1d1407; background: var(--t); }
  .team-ct .team-tag { color: #06131d; background: var(--ct); }
  .team-t b { color: var(--t); }
  .team-ct b { color: var(--ct); }
  .round-clock {
    min-width: 112px;
    padding: 6px 14px 7px;
    text-align: center;
    background: linear-gradient(180deg, rgba(22, 24, 23, .72), rgba(8, 10, 9, .78));
    border: 1px solid var(--line);
    border-radius: 7px;
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 26px rgba(0, 0, 0, .35), inset 0 1px 0 rgba(255, 255, 255, .07);
  }
  .round-clock span {
    display: block;
    color: var(--dim);
    font: 700 8px/1.3 var(--mono);
    letter-spacing: .18em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .round-clock b {
    display: block;
    margin-top: 2px;
    font-size: 21px;
    font-weight: 700;
    letter-spacing: .04em;
    line-height: 1;
    text-shadow: 0 2px 8px rgba(0, 0, 0, .5);
  }
  #rankHud {
    display: block;
    margin-top: 3px;
    color: var(--t);
    font: 700 7px/1.2 var(--mono);
    letter-spacing: .12em;
    text-transform: uppercase;
  }
  .round-clock.urgent b { color: var(--danger); }

  #killfeed {
    position: absolute;
    top: 46px;
    right: 18px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    max-width: min(340px, 46vw);
  }
  #killfeed > * {
    padding: 4px 9px;
    color: #e8e3d8;
    background: rgba(10, 12, 11, .66);
    border: 1px solid rgba(255, 255, 255, .09);
    border-radius: 5px;
    backdrop-filter: blur(8px);
    font: 600 10px/1.35 var(--sans);
    letter-spacing: .02em;
    white-space: nowrap;
    animation: feedin .18s ease-out;
  }
  #killfeed .kf b { color: var(--t); font-family: var(--sans); font-weight: 700; }
  #killfeed .kf .hs { color: var(--t); }
  #killfeed .kf.me { border-color: rgba(240, 160, 60, .5); background: rgba(38, 26, 12, .8); }
  @keyframes feedin { from { opacity: 0; transform: translateX(6px); } to { opacity: 1; transform: none; } }

  #fps {
    position: absolute;
    top: 14px;
    right: 18px;
    padding: 3px 6px;
    color: #a9b1ae;
    background: rgba(10, 12, 11, .55);
    border: 1px solid var(--line-soft);
    border-radius: 3px;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: .1em;
  }

  #crosshair {
    position: fixed;
    left: 50%;
    top: 50%;
    z-index: 14;
    width: 0;
    height: 0;
    --spread: 6px;
    --ch-size: 8px;
    --ch-gap: 3px;
    --ch-thickness: 2px;
    --ch-color: #fff;
    --ch-outline: 1px;
  }
  .ch-line {
    position: absolute;
    background: var(--ch-color);
    box-shadow: 0 0 0 var(--ch-outline) rgba(0, 0, 0, .45);
  }
  .ch-up { left: calc(var(--ch-thickness) / -2); bottom: calc(var(--spread) + var(--ch-gap)); width: var(--ch-thickness); height: var(--ch-size); }
  .ch-down { left: calc(var(--ch-thickness) / -2); top: calc(var(--spread) + var(--ch-gap)); width: var(--ch-thickness); height: var(--ch-size); }
  .ch-left { top: calc(var(--ch-thickness) / -2); right: calc(var(--spread) + var(--ch-gap)); width: var(--ch-size); height: var(--ch-thickness); }
  .ch-right { top: calc(var(--ch-thickness) / -2); left: calc(var(--spread) + var(--ch-gap)); width: var(--ch-size); height: var(--ch-thickness); }
  .ch-dot {
    position: absolute;
    left: calc(var(--ch-thickness) / -2);
    top: calc(var(--ch-thickness) / -2);
    width: var(--ch-thickness);
    height: var(--ch-thickness);
    background: var(--ch-color);
    box-shadow: 0 0 0 var(--ch-outline) rgba(0, 0, 0, .35);
  }
  #crosshair.no-dot .ch-dot { display: none; }

  #hitmarker {
    position: fixed;
    left: 50%;
    top: 50%;
    z-index: 15;
    width: 30px;
    height: 30px;
    margin: -15px 0 0 -15px;
    opacity: 0;
    transform: scale(.82);
  }
  #hitmarker i {
    position: absolute;
    left: 14px;
    top: 14px;
    width: 9px;
    height: 2px;
    background: #fff;
    box-shadow: 0 0 3px rgba(0, 0, 0, .55);
  }
  #hitmarker i:nth-child(1) { transform: translate(-7px, -7px) rotate(45deg); }
  #hitmarker i:nth-child(2) { transform: translate(2px, -7px) rotate(-45deg); }
  #hitmarker i:nth-child(3) { transform: translate(-7px, 9px) rotate(-45deg); }
  #hitmarker i:nth-child(4) { transform: translate(2px, 9px) rotate(45deg); }
  #hitmarker.on { animation: hitpop .26s ease-out; opacity: 1; }
  #hitmarker.head i { background: var(--t); box-shadow: 0 0 8px rgba(240, 160, 60, .8); }
  @keyframes hitpop {
    0% { opacity: 1; transform: scale(1.35); }
    60% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(.9); }
  }

  #hitArc {
    position: fixed;
    inset: 0;
    margin: auto;
    z-index: 14;
    width: clamp(170px, 32vmin, 236px);
    height: clamp(170px, 32vmin, 236px);
    pointer-events: none;
    transform: rotate(var(--hit-angle, 0deg));
    filter: drop-shadow(0 0 5px rgba(255, 55, 40, .7));
    will-change: transform;
  }
  #hitArc svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    opacity: 0;
    transform-origin: 50% 50%;
  }
  #hitArc .arc { fill: none; stroke: #ff3f33; stroke-width: 6; stroke-linecap: round; }
  #hitArc .tip { fill: #ff3f33; }
  #hitArc.on svg { animation: hitarc .95s ease-out both; }
  @keyframes hitarc {
    0% { opacity: 0; transform: scale(.86); }
    10% { opacity: 1; transform: scale(1); }
    55% { opacity: .95; transform: scale(1); }
    100% { opacity: 0; transform: scale(1.05); }
  }

  #vitals { position: absolute; left: 20px; bottom: 20px; display: flex; gap: 6px; }
  .vital {
    min-width: 84px;
    padding: 7px 11px 8px;
    background: linear-gradient(180deg, rgba(22, 24, 23, .72), rgba(8, 10, 9, .78));
    border: 1px solid var(--line);
    border-left: 2px solid var(--line);
    border-radius: 7px;
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, .32), inset 0 1px 0 rgba(255, 255, 255, .07);
  }
  .vital:first-child { border-left-color: var(--good); }
  .vital:last-child { border-left-color: var(--ct); }
  .vital-label {
    display: block;
    color: var(--dim);
    font: 700 8px/1.2 var(--mono);
    letter-spacing: .18em;
    text-transform: uppercase;
  }
  .vital b { display: inline-block; margin-top: 1px; font-size: 24px; font-weight: 800; line-height: 1; }
  .vital.low b { color: var(--danger); }
  .helmet-badge {
    display: inline-block;
    margin-left: 4px;
    padding: 2px 4px;
    vertical-align: 3px;
    color: #cfe6f7;
    background: rgba(95, 176, 232, .16);
    border: 1px solid rgba(95, 176, 232, .4);
    border-radius: 3px;
    font: 800 6px/1 var(--mono);
    letter-spacing: .1em;
  }
  .helmet-badge[hidden] { display: none !important; }
  #kitBadge { color: #ffe3a8; background: rgba(240, 170, 70, .16); border-color: rgba(240, 170, 70, .45); }

  #money {
    position: absolute;
    left: 20px;
    top: 266px;
    right: auto;
    bottom: auto;
    display: flex;
    align-items: baseline;
    gap: 3px;
    padding: 6px 11px;
    color: var(--good);
    background: linear-gradient(180deg, rgba(22, 24, 23, .72), rgba(8, 10, 9, .78));
    border: 1px solid var(--line);
    border-radius: 7px;
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, .3), inset 0 1px 0 rgba(255, 255, 255, .07);
  }
  #money .vital-label { color: #6f8a5a; font-size: 9px; letter-spacing: 0; }
  #money b { font-size: 17px; font-weight: 800; letter-spacing: .02em; }

  #ammoBox {
    position: absolute;
    right: 20px;
    bottom: 20px;
    min-width: 150px;
    padding: 8px 13px 9px;
    text-align: right;
    background: linear-gradient(180deg, rgba(22, 24, 23, .72), rgba(8, 10, 9, .78));
    border: 1px solid var(--line);
    border-right: 2px solid var(--t);
    border-radius: 7px;
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, .32), inset 0 1px 0 rgba(255, 255, 255, .07);
  }
  #weaponName {
    display: block;
    color: #cbc6ba;
    font: 700 9px/1.3 var(--sans);
    letter-spacing: .16em;
    text-transform: uppercase;
  }
  .ammo-line { display: flex; align-items: baseline; justify-content: flex-end; gap: 3px; margin-top: 2px; line-height: 1; }
  #ammo { font-size: 30px; font-weight: 800; }
  .ammo-sep { color: var(--dim); font: 700 15px/1 var(--mono); }
  #reserve { color: #9b9486; font-size: 15px; font-weight: 700; }
  #ammoBox.low #ammo { color: var(--danger); }
  #ammoBox.reloading #ammo { color: var(--t); }
  #ammoBox.grenade-mode #weaponName,
  #ammoBox.grenade-mode #ammo { color: var(--t); }
  #grenadeHud {
    display: flex;
    justify-content: flex-end;
    gap: 5px;
    margin-top: 4px;
    color: #c9b27f;
    font: 800 8px/1.2 var(--mono);
    letter-spacing: .12em;
  }

  #radarWrap {
    position: absolute;
    left: 20px;
    top: 70px;
    bottom: auto;
    width: 180px;
    height: 180px;
    padding: 6px;
    background: linear-gradient(180deg, rgba(20, 22, 21, .7), rgba(8, 10, 9, .78));
    border: 1px solid var(--line);
    border-radius: 9px;
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, .3), inset 0 1px 0 rgba(255, 255, 255, .07);
  }
  #radar { display: block; width: 100%; height: 100%; }
  #radarPlan { display: none; }
  #radarLabel {
    position: absolute;
    left: 8px;
    top: 6px;
    color: rgba(255, 255, 255, .4);
    font: 700 7px/1 var(--mono);
    letter-spacing: .22em;
  }

  #objective {
    position: absolute;
    top: 76px;
    left: 50%;
    padding: 5px 13px;
    color: #e6dfd2;
    background: rgba(10, 12, 11, .55);
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 99px;
    backdrop-filter: blur(10px);
    font: 600 10px/1.5 var(--sans);
    letter-spacing: .06em;
    transform: translateX(-50%);
    white-space: nowrap;
  }
  #objective::before {
    content: "";
    display: inline-block;
    width: 5px;
    height: 5px;
    margin-right: 6px;
    border-radius: 50%;
    background: var(--t);
    vertical-align: 2px;
  }

  #bombBanner {
    position: absolute;
    top: 112px;
    left: 50%;
    min-width: 190px;
    padding: 7px 18px 8px;
    text-align: center;
    background: linear-gradient(180deg, rgba(38, 14, 12, .93), rgba(20, 9, 8, .9));
    border: 1px solid rgba(229, 83, 75, .55);
    border-top: 2px solid var(--danger);
    border-radius: 4px;
    box-shadow: 0 12px 34px rgba(0, 0, 0, .45);
    transform: translateX(-50%);
  }
  .bomb-kicker { display: block; color: var(--danger); font: 800 8px/1.3 var(--mono); letter-spacing: .24em; }
  #bombTimer { display: block; margin: 2px 0; font-size: 26px; font-weight: 800; line-height: 1; color: #ffd9d4; }
  #bombLabel { display: block; color: #b9938e; font: 600 9px/1.3 var(--sans); letter-spacing: .1em; text-transform: uppercase; }

  #plantPrompt, #defusePrompt, #pickupPrompt {
    position: absolute;
    left: 50%;
    bottom: 132px;
    width: 232px;
    padding: 7px 11px 8px;
    color: #e6dfd2;
    background: rgba(10, 12, 11, .8);
    border: 1px solid var(--line);
    border-radius: 4px;
    font: 700 9px/1.4 var(--mono);
    letter-spacing: .12em;
    text-align: center;
    transform: translateX(-50%);
    backdrop-filter: blur(6px);
  }
  #defusePrompt { bottom: 176px; color: #cfe6f5; border-color: rgba(87, 168, 224, .4); }
  #pickupPrompt { bottom: 132px; color: #e9d7a8; border-color: rgba(217, 164, 65, .45); }
  #plantPrompt span, #defusePrompt span, #pickupPrompt span { display: block; }
  #pickupPrompt b { color: var(--t); }
  .plant-bar, .defuse-bar {
    height: 4px;
    margin-top: 6px;
    overflow: hidden;
    background: rgba(255, 255, 255, .12);
    border-radius: 99px;
  }
  .plant-bar i, .defuse-bar i {
    display: block;
    width: 0;
    height: 100%;
    background: var(--t);
    border-radius: inherit;
    transition: width .08s linear;
  }
  .defuse-bar i { background: var(--ct); }

  #toast {
    position: absolute;
    left: 50%;
    bottom: 74px;
    max-width: min(420px, calc(100% - 40px));
    padding: 7px 14px;
    color: #efe9dc;
    background: rgba(10, 12, 11, .9);
    border: 1px solid var(--line);
    border-left: 2px solid var(--t);
    border-radius: 3px;
    font: 600 11px/1.45 var(--sans);
    text-align: center;
    opacity: 0;
    transform: translate(-50%, 6px);
    transition: opacity .16s, transform .16s;
  }
  #toast.on { opacity: 1; transform: translate(-50%, 0); }

  #lockHint {
    position: absolute;
    left: 50%;
    top: calc(50% + 42px);
    padding: 5px 10px;
    color: #e8e1d3;
    background: rgba(10, 12, 11, .82);
    border: 1px solid var(--line);
    border-radius: 3px;
    font: 700 9px/1.4 var(--mono);
    letter-spacing: .16em;
    transform: translateX(-50%);
    animation: lockpulse 1.6s ease-in-out infinite;
  }
  @keyframes lockpulse { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }

  /* ------------------------------------------------------------- LOADING --- */
  .loading-screen {
    position: fixed;
    inset: 0;
    z-index: 80;
    display: grid;
    grid-template-columns: 1.15fr .85fr;
    overflow: hidden;
    background: #e9ecef;
    color: #182430;
    opacity: 1;
    visibility: visible;
    transition: opacity .5s ease, visibility .5s ease;
  }
  .loading-screen.done { opacity: 0; visibility: hidden; pointer-events: none; }
  .load-art {
    position: relative;
    overflow: hidden;
    background: #e9ecef url('{{ '/assets/images/csgo-keyart.jpg' | relative_url }}') 24% center / cover no-repeat;
    clip-path: polygon(0 0, 100% 0, 92% 100%, 0 100%);
  }
  .load-art::before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: .5;
    background-image:
      repeating-linear-gradient(90deg, rgba(24, 36, 48, .06) 0 1px, transparent 1px 72px),
      repeating-linear-gradient(0deg, rgba(24, 36, 48, .05) 0 1px, transparent 1px 72px);
    mask-image: linear-gradient(90deg, #000, transparent 62%);
  }
  .load-art::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, rgba(233, 236, 239, .92) 0%, rgba(233, 236, 239, 0) 34%);
  }
  .load-art-caption {
    position: absolute;
    left: clamp(22px, 4vw, 58px);
    bottom: 34px;
    z-index: 1;
    text-transform: uppercase;
  }
  .load-art-caption span {
    display: block;
    margin-bottom: 4px;
    color: #c97a1c;
    font: 800 9px/1.4 var(--mono);
    letter-spacing: .3em;
  }
  .load-art-caption b {
    display: block;
    color: #182430;
    font: 900 clamp(18px, 2.4vw, 30px)/1 var(--sans);
    letter-spacing: -.02em;
  }
  .load-art-caption em {
    display: block;
    margin-top: 7px;
    color: #62707b;
    font: 600 9px/1.4 var(--mono);
    font-style: normal;
    letter-spacing: .13em;
  }
  .load-panel {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: -8%;
    padding: clamp(28px, 5vw, 78px) clamp(28px, 5vw, 76px) clamp(28px, 5vw, 78px) clamp(44px, 8vw, 120px);
    color: #182430;
    background: linear-gradient(132deg, #f6bd5c 0%, #f0a03c 46%, #dc8322 100%);
    clip-path: polygon(8% 0, 100% 0, 100% 100%, 0 100%);
  }
  .load-panel::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: .28;
    background-image: repeating-linear-gradient(132deg, rgba(255, 255, 255, .22) 0 1px, transparent 1px 26px);
    mask-image: linear-gradient(132deg, #000, transparent 66%);
  }
  .load-panel > * { position: relative; z-index: 1; }
  .load-kicker {
    margin: 0 0 8px;
    color: rgba(24, 36, 48, .62);
    font: 800 9px/1.4 var(--mono);
    letter-spacing: .3em;
    text-transform: uppercase;
  }
  .load-logo {
    margin: 0;
    color: #182430;
    font: 900 clamp(64px, 10vw, 138px)/.78 var(--sans);
    font-style: italic;
    letter-spacing: -.065em;
    text-transform: uppercase;
    text-shadow: 0 10px 0 rgba(255, 255, 255, .12);
  }
  .load-logo span { color: #fff; }
  .load-sub {
    margin: 14px 0 0;
    color: #182430;
    font: 800 clamp(12px, 1.4vw, 17px)/1.2 var(--mono);
    letter-spacing: .32em;
    text-transform: uppercase;
  }
  .load-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin: 22px 0 0;
    padding: 9px 0;
    border-top: 1px solid rgba(24, 36, 48, .24);
    border-bottom: 1px solid rgba(24, 36, 48, .24);
    color: rgba(24, 36, 48, .72);
    font: 700 9px/1.4 var(--mono);
    letter-spacing: .14em;
    text-transform: uppercase;
  }
  .load-progress {
    height: 6px;
    margin: 26px 0 10px;
    overflow: hidden;
    background: rgba(24, 36, 48, .18);
    border-radius: 99px;
  }
  .load-progress i {
    display: block;
    width: 0;
    height: 100%;
    background: #182430;
    border-radius: inherit;
    box-shadow: 0 0 16px rgba(24, 36, 48, .3);
    transition: width .18s linear;
  }
  .load-status {
    margin: 0;
    min-height: 16px;
    color: #182430;
    font: 700 10px/1.5 var(--mono);
    letter-spacing: .12em;
    text-transform: uppercase;
  }
  .load-tip {
    max-width: 320px;
    margin: 26px 0 0;
    padding-left: 11px;
    color: rgba(24, 36, 48, .78);
    border-left: 2px solid rgba(24, 36, 48, .55);
    font: 600 11px/1.55 var(--sans);
  }
  .load-tip b { color: #182430; font-family: var(--mono); letter-spacing: .1em; }
  .load-fine {
    margin: 22px 0 0;
    color: rgba(24, 36, 48, .5);
    font: 600 9px/1.4 var(--mono);
    letter-spacing: .08em;
    text-transform: uppercase;
  }

  /* ------------------------------------------------------------ SCREENS --- */
  .screen {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    overflow: auto;
    background:
      radial-gradient(120% 90% at 50% -10%, rgba(242, 165, 65, .1), transparent 55%),
      radial-gradient(90% 70% at 88% 104%, rgba(95, 176, 232, .08), transparent 62%),
      linear-gradient(180deg, rgba(8, 10, 10, .3) 0%, rgba(8, 9, 9, .5) 46%, rgba(5, 6, 6, .84) 100%);
  }
  .screen::before {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    opacity: .24;
    background-image:
      repeating-linear-gradient(90deg, rgba(255, 255, 255, .035) 0 1px, transparent 1px 96px),
      repeating-linear-gradient(0deg, rgba(255, 255, 255, .028) 0 1px, transparent 1px 96px);
    mask-image: radial-gradient(90% 80% at 50% 30%, #000 20%, transparent 78%);
  }
  .screen::after {
    content: "";
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    height: 34vh;
    pointer-events: none;
    background: linear-gradient(0deg, rgba(211, 185, 140, .1), transparent);
    mask-image: linear-gradient(0deg, #000, transparent);
  }
  .screen-dim {
    background:
      radial-gradient(120% 90% at 50% -10%, rgba(240, 160, 60, .08), transparent 60%),
      rgba(6, 7, 6, .74);
    backdrop-filter: blur(9px);
  }
  .screen-dim::before, .screen-dim::after { display: none; }
  .all-games {
    position: fixed;
    top: 16px;
    left: 16px;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 11px;
    color: #ded6c6;
    background: rgba(10, 12, 11, .68);
    border: 1px solid var(--line);
    border-radius: 4px;
    font: 700 9px/1 var(--mono);
    letter-spacing: .14em;
    text-decoration: none;
    text-transform: uppercase;
    backdrop-filter: blur(8px);
  }
  .all-games:hover, .all-games:focus-visible { color: #14100a; background: var(--t); border-color: var(--t); outline: none; }
  .all-games:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

  .start-card, .buy-card, .panel-card {
    position: relative;
    z-index: 1;
    width: min(760px, 100%);
    margin: auto;
    padding: clamp(22px, 4vw, 42px);
    text-align: center;
    background: linear-gradient(165deg, rgba(24, 25, 23, .82), rgba(8, 9, 9, .9));
    border: 1px solid rgba(255, 255, 255, .14);
    border-radius: 18px;
    backdrop-filter: blur(18px) saturate(1.15);
    box-shadow: 0 34px 90px rgba(0, 0, 0, .62), 0 0 0 1px rgba(0, 0, 0, .35), inset 0 1px 0 rgba(255, 255, 255, .09);
    animation: cardin .45s cubic-bezier(.2, .7, .2, 1) both;
  }
  @keyframes cardin {
    from { opacity: 0; transform: translateY(10px) scale(.985); }
    to { opacity: 1; transform: none; }
  }
  .start-card::before, .buy-card::before, .panel-card::before {
    content: "";
    position: absolute;
    left: 12%;
    right: 12%;
    top: -1px;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--t), transparent);
  }
  .kicker {
    margin: 0;
    color: var(--t);
    font: 800 9px/1.4 var(--mono);
    letter-spacing: .26em;
    text-transform: uppercase;
  }
  .logo {
    margin: 12px 0 0;
    font: 900 clamp(68px, 13vw, 128px)/.8 var(--sans);
    font-style: italic;
    letter-spacing: -.055em;
    text-transform: uppercase;
    background: linear-gradient(100deg, #fffaf0 4%, #ffe9c2 24%, #f5ad4c 58%, #c08a3e 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 14px 38px rgba(0, 0, 0, .6));
  }
  .tagline {
    max-width: 540px;
    margin: 16px auto 0;
    color: #bdb6a8;
    font-size: 14px;
    line-height: 1.6;
  }
  .rank-card {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 4px 10px;
    margin: 16px auto 0;
    padding: 8px 13px;
    color: #d9d2c4;
    background: rgba(240, 160, 60, .07);
    border: 1px solid rgba(240, 160, 60, .22);
    border-left: 2px solid var(--t);
    border-radius: 5px;
    text-align: left;
  }
  .rank-kicker { color: var(--dim); font: 800 8px/1.3 var(--mono); letter-spacing: .2em; }
  .rank-card b { color: var(--t); font: 800 11px/1.3 var(--mono); letter-spacing: .06em; }
  .rank-card em { color: #d8d1c3; font: 700 10px/1.3 var(--mono); font-style: normal; }
  .rank-card small { color: #778077; font: 600 8px/1.3 var(--mono); letter-spacing: .08em; }
  .rank-policy { max-width: 560px; margin: 8px auto 0; color: #7f8880; font-size: 9px; line-height: 1.6; }
  .diff-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 9px;
    margin-top: 22px;
    text-align: left;
  }
  .diff {
    min-height: 74px;
    padding: 11px 12px;
    color: #e9e3d6;
    background: linear-gradient(180deg, rgba(255, 255, 255, .06), rgba(255, 255, 255, .025));
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 10px;
    cursor: pointer;
    transition: border-color .16s, background .16s, transform .16s, box-shadow .16s;
  }
  .diff b { display: block; font: 800 11px/1.3 var(--mono); letter-spacing: .12em; }
  .diff span { display: block; margin-top: 3px; color: #8e968f; font-size: 10px; line-height: 1.4; }
  .diff:hover { border-color: rgba(242, 165, 65, .55); background: rgba(242, 165, 65, .09); transform: translateY(-2px); box-shadow: 0 10px 24px rgba(0, 0, 0, .28); }
  .diff[aria-pressed="true"] {
    color: #1a1207;
    border-color: #ffc46a;
    background: linear-gradient(180deg, #ffc46a, #ee9a33);
    box-shadow: 0 0 0 1px rgba(242, 165, 65, .35), 0 12px 28px rgba(242, 165, 65, .22), inset 0 1px 0 rgba(255, 255, 255, .35);
  }
  .diff[aria-pressed="true"] span { color: rgba(26, 18, 7, .72); }
  .diff:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

  .primary {
    width: 100%;
    min-height: 50px;
    margin-top: 18px;
    padding: 14px 22px;
    color: #1a1207;
    background: linear-gradient(180deg, #ffc873, #f2a541 56%, #dc8a2a);
    border: 0;
    border-radius: 9px;
    box-shadow: 0 4px 0 #9a611f, 0 16px 32px rgba(0, 0, 0, .4), inset 0 1px 0 rgba(255, 255, 255, .4);
    cursor: pointer;
    font: 800 13px/1 var(--sans);
    letter-spacing: .18em;
    text-transform: uppercase;
    transition: filter .15s, transform .12s, box-shadow .12s;
  }
  .primary:hover, .primary:focus-visible { filter: brightness(1.07); transform: translateY(-1px); outline: 2px solid #fff; outline-offset: 3px; }
  .primary:active { transform: translateY(2px); box-shadow: 0 1px 0 #9a611f, inset 0 1px 0 rgba(255, 255, 255, .3); }
  .primary[disabled] { color: #6f685c; background: #2a2b27; box-shadow: none; cursor: not-allowed; }
  .primary[disabled]:hover { filter: none; }
  .ghost {
    min-height: 42px;
    padding: 11px 18px;
    color: #dcd5c7;
    background: rgba(255, 255, 255, .05);
    border: 1px solid rgba(255, 255, 255, .14);
    border-radius: 9px;
    cursor: pointer;
    font: 700 10px/1 var(--mono);
    letter-spacing: .16em;
    text-transform: uppercase;
    transition: background .16s, border-color .16s, transform .16s;
  }
  .ghost:hover, .ghost:focus-visible { background: rgba(255, 255, 255, .1); border-color: rgba(242, 165, 65, .5); transform: translateY(-1px); outline: 2px solid #fff; outline-offset: 2px; }
  .start-note {
    max-width: 600px;
    margin: 18px auto 0;
    color: #8d958d;
    font-size: 10px;
    line-height: 1.7;
    letter-spacing: .02em;
  }
  .start-note kbd { margin: 1px; }
  .fan-note { margin: 14px 0 0; color: #5f665f; font-size: 9px; line-height: 1.5; }

  /* ---------------------------------------------------------- BUY PHASE --- */
  .buy-card { width: min(880px, 100%); max-height: calc(100vh - 32px); }
  .buy-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; text-align: left; }
  .buy-head h2, .panel-card h2 { margin: 6px 0 0; font-size: clamp(28px, 4vw, 38px); font-weight: 800; letter-spacing: -.03em; line-height: 1; }
  .buy-meta { flex: none; text-align: right; }
  .buy-meta span {
    display: block;
    color: #8b938b;
    font: 700 8px/1.3 var(--mono);
    letter-spacing: .16em;
    text-transform: uppercase;
  }
  .buy-meta b { display: block; color: var(--good); font: 800 20px/1.1 var(--mono); font-variant-numeric: tabular-nums; }
  #buyTimer {
    display: inline-block;
    margin-top: 4px;
    padding: 2px 7px;
    color: var(--t);
    background: rgba(240, 160, 60, .1);
    border: 1px solid rgba(240, 160, 60, .25);
    border-radius: 3px;
    font: 700 12px/1.4 var(--mono);
  }
  .buy-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 16px;
  }
  .buy-tab {
    min-height: 28px;
    padding: 6px 10px;
    color: #9aa39a;
    background: rgba(255, 255, 255, .04);
    border: 1px solid var(--line);
    border-radius: 4px;
    cursor: pointer;
    font: 800 8px/1 var(--mono);
    letter-spacing: .14em;
    text-transform: uppercase;
  }
  .buy-tab:hover, .buy-tab:focus-visible { color: #fff; border-color: rgba(240, 160, 60, .55); outline: none; }
  .buy-tab[aria-selected="true"] { color: #1a1207; background: var(--t); border-color: var(--t); }
  .buy-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 10px;
    padding-right: 4px;
    max-height: min(46vh, 440px);
    overflow-y: auto;
    text-align: left;
    scrollbar-width: thin;
    scrollbar-color: rgba(240, 160, 60, .4) transparent;
  }
  .buy-item {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-height: 86px;
    padding: 10px 12px 34px;
    color: #ece6d9;
    background: rgba(255, 255, 255, .045);
    border: 1px solid var(--line);
    border-radius: 8px;
    cursor: pointer;
    text-align: left;
    transition: border-color .16s, background .16s, transform .16s;
  }
  .buy-item:hover, .buy-item:focus-visible { border-color: rgba(240, 160, 60, .6); background: rgba(240, 160, 60, .08); transform: translateY(-2px); outline: none; }
  .buy-item:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  .bi-name { font-size: 13px; font-weight: 800; letter-spacing: -.01em; }
  .bi-sub { color: #8e968f; font: 600 8.5px/1.4 var(--mono); letter-spacing: .04em; }
  .bi-price { margin-top: auto; color: var(--good); font: 800 11px/1 var(--mono); font-variant-numeric: tabular-nums; }
  .buy-item.owned { border-color: rgba(127, 191, 77, .45); background: rgba(127, 191, 77, .07); cursor: default; }
  .buy-item.owned::after {
    content: "OWNED";
    position: absolute;
    right: 11px;
    bottom: 12px;
    color: var(--good);
    font: 800 8px/1 var(--mono);
    letter-spacing: .18em;
  }
  .buy-item[disabled] { opacity: .42; cursor: not-allowed; transform: none; }
  #buyNote { min-height: 18px; margin: 16px 0 0; color: #8b938b; font-size: 10px; line-height: 1.5; }
  .buy-plan { margin: 10px 0 0; padding: 6px 10px; color: #f1c78f; background: rgba(255, 178, 94, .08); border-left: 2px solid #e6a23c; font: 700 10px/1.5 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
  .buy-plan:empty { display: none; }
  .buy-card .primary { margin-top: 12px; }

  /* -------------------------------------------------------------- PAUSE --- */
  .panel-card { width: min(520px, 100%); text-align: left; }
  .panel-card h2 { margin-bottom: 18px; }
  .slider-row { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 4px 12px; margin-top: 14px; }
  .slider-row label { color: #a8b0a8; font-size: 11px; letter-spacing: .04em; }
  .slider-row input[type="range"] { grid-column: 1 / -1; width: 100%; accent-color: var(--t); }
  .slider-row output { color: #e6dfd2; font: 700 11px/1 var(--mono); }
  .pause-mute { width: 100%; margin: 10px 0 0; }
  #pauseMute[aria-pressed="true"] { border-color: rgba(242, 165, 65, .65); color: #f2a541; }
  .pause-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 20px; }
  .pause-actions .primary { margin-top: 0; }
  .pause-note { margin: 12px 0 0; color: #6f7870; font-size: 9px; line-height: 1.5; }

  /* ------------------------------------------------------ ROUND / MATCH --- */
  .banner {
    position: fixed;
    left: 50%;
    top: 18%;
    z-index: 34;
    min-width: 300px;
    padding: 16px 30px 15px;
    text-align: center;
    background: linear-gradient(180deg, rgba(13, 15, 14, .95), rgba(13, 15, 14, .72));
    border: 1px solid var(--line);
    border-top: 2px solid var(--t);
    border-radius: 8px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, .48);
    transform: translateX(-50%);
    pointer-events: none;
  }
  .banner p { margin: 0; }
  #roundResultTitle { font-size: 24px; font-weight: 900; letter-spacing: .1em; color: var(--t); }
  .banner.lose #roundResultTitle { color: var(--danger); }
  .banner.win #roundResultTitle { color: var(--good); }
  #roundResultSub { margin-top: 4px; color: #a9b1a9; font-size: 11px; letter-spacing: .04em; }
  #roundScore { margin-top: 8px; color: #e8e1d3; font: 700 11px/1 var(--mono); letter-spacing: .14em; }
  #roundRankNote { margin-top: 7px; color: var(--t); font: 700 8px/1.4 var(--mono); letter-spacing: .1em; }

  .death {
    position: fixed;
    left: 50%;
    top: 26%;
    z-index: 33;
    min-width: 280px;
    padding: 14px 26px;
    text-align: center;
    background: rgba(20, 7, 6, .82);
    border: 1px solid rgba(229, 83, 75, .45);
    border-left: 2px solid var(--danger);
    border-right: 2px solid var(--danger);
    transform: translateX(-50%);
    pointer-events: none;
  }
  .death p { margin: 0; color: var(--danger); font: 900 22px/1.1 var(--sans); letter-spacing: .22em; }
  .death span { display: block; margin-top: 5px; color: #b59693; font: 600 9px/1.4 var(--mono); letter-spacing: .12em; text-transform: uppercase; }

  #matchOver .panel-card { text-align: center; }
  #matchScore { margin: 10px 0 0; color: #e8e1d3; font: 800 16px/1.2 var(--mono); letter-spacing: .14em; }
  #matchStats { min-height: 18px; margin: 10px 0 0; color: #8e968f; font-size: 11px; line-height: 1.6; }
  #matchRank { min-height: 18px; margin: 10px 0 0; color: var(--t); font: 800 11px/1.4 var(--mono); letter-spacing: .06em; }
  #matchRank.win { color: var(--good); }
  #matchRank.loss { color: var(--danger); }
  .panel-card .primary { margin-top: 20px; }

  /* ----------------------------------------------------------- SETTINGS --- */
  #settingsScreen { z-index: 70; }
  .settings-card {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    width: min(1000px, 100%);
    max-height: calc(100vh - 40px);
    margin: auto;
    padding: clamp(16px, 2.4vw, 28px);
    text-align: left;
    background: linear-gradient(160deg, rgba(22, 23, 21, .98), rgba(9, 10, 9, .995));
    border: 1px solid var(--line);
    border-radius: 14px;
    box-shadow: 0 34px 90px rgba(0, 0, 0, .65), inset 0 1px 0 rgba(255, 255, 255, .06);
  }
  .settings-card::before {
    content: "";
    position: absolute;
    left: 12%;
    right: 12%;
    top: -1px;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--t), transparent);
  }
  .settings-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
  .settings-head h2 { margin: 5px 0 0; font-size: clamp(26px, 3.4vw, 36px); font-weight: 800; letter-spacing: -.03em; line-height: 1; }
  .settings-sub { margin: 6px 0 0; color: #8d958d; font-size: 10px; line-height: 1.6; }
  .settings-close { flex: none; min-height: 36px; padding: 8px 14px; }
  .settings-body { display: grid; grid-template-columns: 168px minmax(0, 1fr); gap: 18px; min-height: 0; margin-top: 16px; flex: 1; overflow: hidden; }
  .settings-tabs { display: flex; flex-direction: column; gap: 4px; padding-right: 12px; border-right: 1px solid var(--line-soft); }
  .settings-tab {
    width: 100%;
    padding: 9px 10px;
    color: #9da59d;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 5px;
    cursor: pointer;
    font: 700 10px/1.2 var(--mono);
    letter-spacing: .12em;
    text-align: left;
    text-transform: uppercase;
    transition: color .14s, background .14s, border-color .14s;
  }
  .settings-tab:hover { color: #e9e2d5; background: rgba(255, 255, 255, .05); }
  .settings-tab[aria-selected="true"] { color: #1a1207; background: linear-gradient(180deg, #f5b45c, var(--t)); border-color: var(--t); }
  .settings-tab:focus-visible { outline: 2px solid #fff; outline-offset: 1px; }
  .settings-panes { min-height: 0; overflow-y: auto; padding-right: 4px; scrollbar-color: rgba(255, 255, 255, .2) transparent; }
  .settings-pane { display: grid; gap: 0; }
  .setting-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(150px, 240px); align-items: center; gap: 8px 18px; padding: 10px 0; border-bottom: 1px solid var(--line-soft); }
  .setting-row:last-of-type { border-bottom: 0; }
  .setting-label { color: #d9d3c6; font-size: 12px; line-height: 1.35; }
  .setting-label small { display: block; margin-top: 3px; color: #7f8880; font-size: 9px; line-height: 1.5; }
  .setting-control { display: flex; align-items: center; justify-content: flex-end; gap: 8px; min-width: 0; }
  .setting-control > input[type="range"] { width: 100%; accent-color: var(--t); }
  .setting-control > output { min-width: 50px; color: #e6dfd2; font: 700 10px/1 var(--mono); text-align: right; }
  .setting-control select, .setting-control input[type="number"] {
    width: 100%;
    max-width: 220px;
    padding: 7px 9px;
    color: #ece6da;
    background: rgba(255, 255, 255, .06);
    border: 1px solid var(--line);
    border-radius: 4px;
    font: 600 11px/1.3 var(--sans);
  }
  .setting-control input[type="number"] { max-width: 120px; font-family: var(--mono); }
  .setting-control input[type="color"] { width: 52px; height: 32px; padding: 2px; background: rgba(255, 255, 255, .06); border: 1px solid var(--line); border-radius: 4px; cursor: pointer; }
  .setting-control .check { display: inline-flex; align-items: center; gap: 7px; color: #c6c0b4; font: 600 10px/1.4 var(--sans); cursor: pointer; }
  .setting-control input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--t); }
  .setting-value { color: #e6dfd2; font: 700 10px/1.4 var(--mono); letter-spacing: .02em; text-align: right; }
  .setting-row .setting-hint, .settings-note { grid-column: 1 / -1; margin: -2px 0 0; color: #7f8880; font-size: 9px; line-height: 1.6; }
  .settings-note { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--line-soft); }
  .settings-note kbd { font-size: 8px; }
  .settings-subhead { margin: 4px 0 2px; color: #e6dfd2; font: 800 10px/1.4 var(--mono); letter-spacing: .14em; text-transform: uppercase; }
  .bind-list { display: grid; gap: 4px; margin-top: 4px; }
  .bind-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 6px 0; border-bottom: 1px solid var(--line-soft); color: #c6c0b4; font-size: 11px; }
  .bind-btn { min-width: 104px; padding: 6px 9px; color: #e9e2d5; background: rgba(255, 255, 255, .055); border: 1px solid var(--line); border-radius: 4px; cursor: pointer; font: 700 9px/1.4 var(--mono); letter-spacing: .06em; text-transform: uppercase; }
  .bind-btn:hover, .bind-btn:focus-visible { border-color: rgba(240, 160, 60, .6); outline: none; }
  .bind-btn.listening { color: #1a1207; background: var(--t); border-color: var(--t); }
  .bind-status { min-height: 16px; margin: 6px 0 0; color: var(--t); font: 600 9px/1.5 var(--mono); }
  .ch-preview { position: relative; height: 116px; margin: 8px 0 4px; overflow: hidden; background: radial-gradient(circle at 50% 46%, rgba(255, 255, 255, .06), transparent 38%), linear-gradient(145deg, #34322c, #191a17); border: 1px solid var(--line); border-radius: 6px; }
  .ch-preview-inner { position: absolute; left: 50%; top: 50%; width: 0; height: 0; --spread: 5px; }
  .settings-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line-soft); }
  .settings-foot .ghost { min-height: 36px; padding: 8px 12px; font-size: 9px; }
  .settings-foot span { color: #6f7870; font: 600 9px/1.4 var(--mono); letter-spacing: .04em; }
  .start-actions { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, .8fr); gap: 9px; margin-top: 18px; }
  .start-actions .primary { margin-top: 0; }
  .start-actions .ghost { min-height: 50px; }
  .pause-settings { width: 100%; margin-top: 8px; }

  .fullscreen-fallback {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 90;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    min-height: 44px;
    padding: 7px 14px;
    color: #c8d7cc;
    background: rgba(7, 12, 9, .94);
    border-bottom: 1px solid rgba(127, 191, 77, .45);
    box-shadow: 0 6px 24px rgba(0, 0, 0, .45);
    font: 600 9px/1.35 var(--mono);
    letter-spacing: .05em;
  }
  .fullscreen-fallback span { min-width: 0; }
  .fullscreen-fallback b { color: var(--good); letter-spacing: .14em; }
  .fullscreen-fallback .ghost { flex: none; min-height: 28px; padding: 5px 9px; font-size: 8px; }
  body.fs-fallback .screen { padding-top: 60px; }
  body.fs-fallback #settingsScreen { padding: 60px 0 0; }
  body.fs-fallback .settings-card { width: 100%; max-height: calc(100vh - 60px); border-radius: 0; border-left: 0; border-right: 0; }
  body.fs-fallback .all-games { top: 60px; }
  body.fs-fallback #topbar { top: 60px; }
  body.fs-fallback #fps { top: 64px; }
  body.fs-fallback #killfeed { top: 96px; }
  body.fs-fallback #objective { top: 124px; }
  body.fs-fallback #bombBanner { top: 160px; }

  /* --------------------------------------------------------------- MISC --- */
  .noscript {
    position: fixed;
    inset: 0;
    z-index: 300;
    display: grid;
    place-items: center;
    padding: 24px;
    background: #0b0c0c;
    color: #e6dfd2;
    font: 600 13px/1.6 var(--sans);
    text-align: center;
  }
  #errorBox {
    position: fixed;
    left: 50%;
    top: 50%;
    z-index: 300;
    width: min(420px, calc(100% - 32px));
    padding: 18px 20px;
    color: #f3e8e5;
    background: #170a09;
    border: 1px solid rgba(229, 83, 75, .6);
    border-radius: 8px;
    box-shadow: 0 30px 80px rgba(0, 0, 0, .6);
    transform: translate(-50%, -50%);
  }
  #errorBox b { display: block; color: var(--danger); font: 800 12px/1.4 var(--sans); letter-spacing: .1em; text-transform: uppercase; }
  #errorBox span { display: block; margin-top: 6px; color: #cbb3ae; font-size: 12px; line-height: 1.6; }

  @media (max-width: 980px) {
    #radarWrap { width: 150px; height: 150px; top: 64px; bottom: auto; left: 14px; }
    #vitals, #ammoBox { bottom: 16px; }
    #vitals { left: 14px; }
    #ammoBox { right: 14px; }
    #money { top: 224px; left: 14px; right: auto; bottom: auto; }
  }
  @media (min-width: 621px) and (max-width: 980px) {
    body.hide-radar #money { top: 64px; }
  }
  @media (max-width: 820px) {
    .loading-screen { grid-template-columns: 1fr; grid-template-rows: 42vh 1fr; }
    .load-art { clip-path: none; background-position: 26% 26%; }
    .load-art::after { background: linear-gradient(0deg, rgba(233, 236, 239, .96) 0%, rgba(233, 236, 239, 0) 40%); }
    .load-art-caption { bottom: 16px; }
    .load-panel { margin: 0; padding: 24px 22px 30px; clip-path: none; justify-content: flex-start; }
    .load-logo { font-size: clamp(58px, 17vw, 92px); }
    .load-kicker { margin-bottom: 6px; }
    .load-meta { margin-top: 16px; }
    .load-progress { margin-top: 18px; }
    .load-tip { margin-top: 18px; }
    .load-fine { margin-top: 14px; }
  }
  @media (max-width: 780px) {
    .screen { padding: 16px; }
    .start-card, .buy-card, .panel-card { padding: 22px 18px; border-radius: 12px; }
    .logo { font-size: clamp(54px, 16vw, 88px); }
    .diff-row { grid-template-columns: 1fr; }
    .diff { min-height: 0; padding: 9px 12px; }
    .buy-tabs { gap: 4px; }
    .buy-tab { flex: 1 1 auto; }
    .buy-grid { grid-template-columns: 1fr; max-height: 44vh; }
    .buy-item { min-height: 0; padding: 10px 12px 32px; }
    .buy-head { flex-direction: column; gap: 8px; }
    .buy-meta { text-align: left; }
    #topbar { top: 8px; gap: 4px; }
    .team { min-width: 62px; padding: 6px 8px; gap: 6px; }
    .team b { font-size: 16px; }
    .round-clock { min-width: 96px; padding: 5px 10px; }
    .round-clock b { font-size: 18px; }
    #objective { display: none; }
    #radarPlan {
      display: block; position: absolute; top: 56px; left: 50%; transform: translateX(-50%); z-index: 7;
      max-width: 72vw; padding: 3px 8px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      color: #ffcf9a; background: rgba(10, 13, 15, .78); border: 1px solid rgba(255, 178, 94, .45); border-radius: 2px;
      font: 800 8px/1.4 var(--mono); letter-spacing: .1em; text-transform: uppercase; pointer-events: none;
    }
    #radarPlan[data-side="ct"] { color: #a9d6fb; border-color: rgba(111, 184, 245, .45); }
    #radarPlan[hidden] { display: none; }
    #bombBanner { top: 74px; }
    #killfeed { top: 66px; right: 10px; max-width: 58vw; }
    #fps { display: none; }
    .pause-actions { grid-template-columns: 1fr; }
    .start-actions { grid-template-columns: 1fr; }
    .settings-card { max-height: calc(100vh - 24px); padding: 16px; border-radius: 12px; }
    .settings-head h2 { font-size: 28px; }
    .settings-body { grid-template-columns: 1fr; gap: 10px; overflow: visible; }
    .settings-tabs { flex-direction: row; flex-wrap: wrap; overflow: visible; border-right: 0; border-bottom: 1px solid var(--line-soft); padding: 0 0 8px; }
    .settings-tab { width: auto; flex: 0 0 auto; }
    .settings-panes { max-height: 48vh; }
    .setting-row { grid-template-columns: 1fr; gap: 7px; }
    .setting-control { justify-content: flex-start; }
    .setting-control select, .setting-control input[type="number"] { max-width: none; }
    .settings-foot { flex-direction: column; align-items: flex-start; }
  }
  @media (max-width: 620px) {
    .fullscreen-fallback { justify-content: space-between; gap: 8px; padding: 7px 9px; font-size: 8px; }
    .fullscreen-fallback b { letter-spacing: .08em; }
    .fullscreen-fallback .ghost { min-height: 26px; padding: 4px 6px; font-size: 8px; }
    #radarWrap { display: none; }
    #vitals { bottom: 12px; }
    .vital { min-width: 66px; padding: 6px 9px; }
    .vital b { font-size: 20px; }
    #ammoBox { min-width: 118px; padding: 7px 10px; bottom: 12px; }
    #ammo { font-size: 24px; }
    #money { top: auto; left: auto; right: 12px; bottom: 78px; }
    #plantPrompt, #defusePrompt, #pickupPrompt { width: 190px; bottom: 118px; }
    #toast { bottom: 64px; }
    .start-note { font-size: 9px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
    #hitArc.on svg { animation: none !important; opacity: 1; transform: none; }
  }

  /* -------------------------------------------------------- aim range --- */
  body.range-mode #topbar,
  body.range-mode #killfeed,
  body.range-mode #radarWrap,
  body.range-mode #money,
  body.range-mode #vitals,
  body.range-mode #objective,
  body.range-mode #bombBanner,
  body.range-mode #plantPrompt,
  body.range-mode #defusePrompt { display: none !important; }
  #rangeHud {
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 16;
    width: min(284px, calc(100vw - 24px));
    max-height: calc(100vh - 32px);
    overflow-y: auto;
    padding: 14px 16px 12px;
    background: var(--panel-strong);
    border: 1px solid var(--line);
    border-radius: 6px;
    box-shadow: 0 18px 44px rgba(0, 0, 0, .5);
    font-family: var(--mono);
  }
  #rangeHud .range-kicker { margin: 0; color: var(--t); font: 800 8px/1.4 var(--mono); letter-spacing: .2em; text-transform: uppercase; }
  #rangeHud h2 { margin: 4px 0 10px; font: 800 17px/1.1 var(--sans); letter-spacing: -.01em; }
  .range-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
  .range-hide { flex: none; min-height: 24px; padding: 3px 8px; color: var(--muted); background: transparent; border: 1px solid var(--line); border-radius: 3px; font: 800 8px/1 var(--mono); letter-spacing: .1em; cursor: pointer; }
  .range-hide:hover, .range-hide:focus-visible { color: var(--ink); border-color: rgba(255, 255, 255, .4); }
  #rangeHud.collapsed { width: auto; padding: 9px 12px; }
  #rangeHud.collapsed #rangeBody { display: none; }
  #rangeHud.collapsed h2 { margin: 2px 0 0; font-size: 14px; }
  .range-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 10px; margin-bottom: 10px; padding: 9px 10px; background: rgba(255, 255, 255, .035); border: 1px solid var(--line-soft); border-radius: 4px; }
  .range-stats span { display: block; color: var(--dim); font: 700 8px/1.3 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
  .range-stats b { color: var(--ink); font: 800 14px/1.2 var(--mono); font-variant-numeric: tabular-nums; }
  .range-drill { margin: 0 0 9px; background: rgba(240, 160, 60, .09); border-color: rgba(240, 160, 60, .3); }
  .range-drill b { color: var(--t); }
  .range-drill-btn { width: 100%; min-height: 32px; margin: 0 0 2px; color: #13100a; background: var(--t); border: 0; border-radius: 3px; font: 800 10px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; cursor: pointer; }
  .range-drill-btn:hover, .range-drill-btn:focus-visible { background: #ffc06a; }
  .range-note.drill-note { margin-top: -2px; color: var(--muted); }
  #rangeHud.drilling { border-color: rgba(240, 160, 60, .55); }
  #rangeHud.drilling .range-drill { box-shadow: inset 0 0 0 1px rgba(240, 160, 60, .16); }
  .range-row { display: grid; grid-template-columns: 50px 1fr auto; align-items: center; gap: 8px; margin: 7px 0; color: var(--muted); font: 700 9px/1.2 var(--mono); letter-spacing: .06em; text-transform: uppercase; }
  .range-row input[type="number"] { width: 100%; min-height: 26px; padding: 3px 6px; color: var(--ink); background: rgba(0, 0, 0, .4); border: 1px solid var(--line); border-radius: 3px; font: 700 11px/1 var(--mono); }
  .range-row input[type="range"] { width: 100%; accent-color: var(--t); }
  .range-row output { min-width: 40px; color: var(--ink); font: 800 10px/1 var(--mono); text-align: right; }
  .range-scope { margin: 8px 0 0; padding: 6px 8px; color: #e7ddca; background: rgba(240, 160, 60, .1); border: 1px solid rgba(240, 160, 60, .28); border-radius: 3px; font: 700 9px/1.3 var(--mono); letter-spacing: .05em; text-align: center; text-transform: uppercase; }
  body.range-scoped .range-scope { color: #13100a; background: var(--t); }
  .range-actions { display: flex; gap: 6px; margin-top: 9px; }
  .range-actions button { flex: 1; min-height: 30px; padding: 5px 8px; font: 800 8px/1 var(--mono); letter-spacing: .08em; }
  .range-note { margin: 9px 0 0; color: var(--dim); font: 500 8.5px/1.5 var(--mono); }
  .range-note kbd { font-size: 8px; }
  #scopeOverlay {
    position: fixed;
    inset: 0;
    z-index: 7;
    pointer-events: none;
    --scope-lens: min(46vh, 48vw);
    background:
      radial-gradient(circle at 50% 50%, transparent 0 calc(var(--scope-lens) - 2px), rgba(0, 0, 0, .5) var(--scope-lens), #000 calc(var(--scope-lens) + 1.5vh)),
      linear-gradient(to right, transparent calc(50% - 1px), rgba(0, 0, 0, .85) calc(50% - 1px), rgba(0, 0, 0, .85) calc(50% + 1px), transparent calc(50% + 1px)),
      linear-gradient(to bottom, transparent calc(50% - 1px), rgba(0, 0, 0, .85) calc(50% - 1px), rgba(0, 0, 0, .85) calc(50% + 1px), transparent calc(50% + 1px));
  }
  #scopeOverlay[data-zoom="2"] { --scope-lens: min(44vh, 46vw); }
  #scopeOverlay::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: calc(var(--scope-lens) * 2);
    height: calc(var(--scope-lens) * 2);
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 2px solid rgba(0, 0, 0, .92);
    /* Coated-glass tint inside the lens and a soft shadow under the ring. */
    background: radial-gradient(circle at 50% 44%, rgba(196, 224, 244, .06), transparent 58%);
    box-shadow: inset 0 0 7vh 3vh rgba(0, 0, 0, .55), inset 0 0 0 1px rgba(255, 255, 255, .06), 0 0 0 1vh rgba(0, 0, 0, .4);
  }
  /* CS:GO duplex reticle: thick outer posts, fine cross hairs and mil dots. */
  #scopeOverlay::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: calc(var(--scope-lens) * 2);
    height: calc(var(--scope-lens) * 2);
    transform: translate(-50%, -50%);
    background-repeat: no-repeat;
    background-image:
      linear-gradient(to right, rgba(0, 0, 0, .92) 0 13%, transparent 13%),
      linear-gradient(to left, rgba(0, 0, 0, .92) 0 13%, transparent 13%),
      linear-gradient(to bottom, rgba(0, 0, 0, .92) 0 15%, transparent 15%),
      linear-gradient(to top, rgba(0, 0, 0, .92) 0 15%, transparent 15%),
      radial-gradient(circle at 44% 50%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 38% 50%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 32% 50%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 56% 50%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 62% 50%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 68% 50%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 50% 44%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 50% 38%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 50% 32%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 50% 56%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 50% 62%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px),
      radial-gradient(circle at 50% 68%, rgba(0, 0, 0, .8) 0 1.3px, transparent 1.8px);
    background-size: 100% 100%;
    background-position: center;
  }
  body.scoped #crosshair { display: none; }
  #scoreboard {
    position: absolute;
    left: 50%;
    top: 50%;
    width: min(560px, 92vw);
    transform: translate(-50%, -50%);
    z-index: 13;
    padding: 14px 16px 10px;
    color: #e8e2d5;
    background: rgba(12, 13, 12, .94);
    border: 1px solid rgba(240, 160, 60, .35);
    border-radius: 5px;
    box-shadow: 0 24px 70px rgba(0, 0, 0, .6);
    font: 700 11px/1.35 var(--mono);
    letter-spacing: .04em;
  }
  #scoreboard .sb-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 8px; padding-bottom: 7px; border-bottom: 1px solid rgba(240, 160, 60, .25); text-transform: uppercase; letter-spacing: .12em; }
  #scoreboard .sb-head span { color: var(--t); }
  #scoreboard .sb-head b { color: #fff; font-size: 13px; }
  #scoreboard .sb-cols, #scoreboard .sb-row { display: grid; grid-template-columns: minmax(0, 1fr) 34px 34px 34px 64px; gap: 4px; align-items: center; }
  #scoreboard .sb-cols { color: #8a8579; font-size: 8px; letter-spacing: .14em; padding: 3px 2px; }
  #scoreboard .sb-cols span:not(:first-child), #scoreboard .sb-row span:not(.sb-name) { text-align: right; }
  #scoreboard .sb-team { margin: 7px 0 2px; font-size: 8px; letter-spacing: .16em; }
  #scoreboard .sb-team.t { color: #e8b974; }
  #scoreboard .sb-team.ct { color: #8db7d6; }
  #scoreboard .sb-row { padding: 4px 2px; border-top: 1px solid rgba(255, 255, 255, .05); }
  #scoreboard .sb-row.me { color: var(--t); background: rgba(240, 160, 60, .08); }
  #scoreboard .sb-row.dead { opacity: .42; }
  #scoreboard .sb-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #scoreboard .sb-skill { display: inline-block; margin-left: 5px; padding: 0 4px 1px; border: 1px solid currentColor; border-radius: 2px; font-size: 7px; line-height: 1.35; letter-spacing: .08em; vertical-align: 1px; opacity: .95; }
  #scoreboard .sb-skill.rookie { color: #8aa6bf; }
  #scoreboard .sb-skill.easy { color: #8fbf8f; }
  #scoreboard .sb-skill.solid { color: #d9c27a; }
  #scoreboard .sb-skill.hard { color: #f2a541; }
  #scoreboard .sb-skill.expert { color: #ff6b5a; }
  #scoreboard .sb-foot { margin-top: 8px; color: #6f6a60; font-size: 8px; letter-spacing: .14em; text-align: right; }

  /* ========================================================= CS:GO LOOK PASS */
  #grade { background: linear-gradient(180deg, rgba(4, 7, 10, .3) 0%, transparent 14%, transparent 84%, rgba(4, 7, 10, .36) 100%); }
  #topbar { top: 10px; gap: 0; filter: drop-shadow(0 4px 10px rgba(0, 0, 0, .45)); }
  .team, .round-clock { border-radius: 2px; background: linear-gradient(180deg, rgba(27, 31, 34, .9), rgba(12, 14, 16, .94)); border: 1px solid rgba(255, 255, 255, .08); backdrop-filter: blur(6px); box-shadow: none; }
  .team { min-width: 84px; padding: 6px 12px; }
  .team-t { border-top: 2px solid #e6a23c; background: linear-gradient(180deg, rgba(62, 44, 20, .94), rgba(20, 16, 12, .94)); }
  .team-ct { border-top: 2px solid #5aa9e6; background: linear-gradient(180deg, rgba(18, 42, 62, .94), rgba(10, 16, 22, .94)); }
  .team b { font-size: 21px; }
  .team-tag { min-width: 24px; height: 22px; border-radius: 2px; font-size: 10px; }
  .round-clock { min-width: 128px; padding: 5px 14px 6px; border-top: 2px solid rgba(255, 255, 255, .16); }
  .round-clock span { color: #b9b2a2; letter-spacing: .16em; }
  .round-clock b { font-size: 23px; letter-spacing: .02em; }
  #rankHud { color: #e6a23c; }

  #freezeBanner {
    position: absolute; left: 50%; top: 92px; transform: translateX(-50%);
    display: flex; align-items: center; gap: 10px; padding: 6px 16px 6px 12px;
    background: linear-gradient(180deg, rgba(16, 19, 20, .9), rgba(8, 10, 11, .93));
    border: 1px solid rgba(255, 255, 255, .1); border-left: 3px solid #e6a23c; border-radius: 2px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, .45); white-space: nowrap; pointer-events: none;
  }
  #freezeBanner.ct { border-left-color: #5aa9e6; }
  #freezeBanner b { font: 800 12px/1 var(--sans); letter-spacing: .22em; color: #fff; }
  #freezeBanner .fb-side { font: 800 9px/1 var(--mono); letter-spacing: .12em; padding: 3px 6px; border-radius: 2px; }
  #freezeBanner .fb-side.t { color: #1c1206; background: #e6a23c; }
  #freezeBanner .fb-side.ct { color: #06131d; background: #5aa9e6; }
  #freezeBanner .fb-sub { color: #b7b1a3; font: 600 9px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; }
  #freezeBanner .fb-sub kbd { font-size: 8px; }

  #objective { top: 72px; padding: 4px 10px; border-radius: 2px; background: rgba(10, 13, 15, .62); border: 1px solid rgba(255, 255, 255, .08); color: #e9e3d3; font: 700 9px/1.5 var(--mono); letter-spacing: .12em; text-transform: uppercase; }
  #objective::before { display: none; }
  #objective.buying { display: none; }

  #vitals {
    left: 18px; bottom: 16px; gap: 0; align-items: stretch;
    background: linear-gradient(180deg, rgba(20, 23, 25, .84), rgba(9, 11, 12, .9));
    border: 1px solid rgba(255, 255, 255, .08); border-left: 2px solid #7fbf4d; border-radius: 2px;
    backdrop-filter: blur(6px); box-shadow: 0 6px 18px rgba(0, 0, 0, .35);
  }
  .vital { position: relative; min-width: 84px; padding: 7px 12px 8px 36px; background: none; border: 0; border-radius: 0; backdrop-filter: none; box-shadow: none; }
  .vital + .vital { border-left: 1px solid rgba(255, 255, 255, .09); }
  .vital::before {
    content: ""; position: absolute; left: 12px; top: 50%; width: 16px; height: 16px; margin-top: -8px;
    background: #e9e4d6; -webkit-mask: center / contain no-repeat; mask: center / contain no-repeat;
  }
  .vital:first-child::before { -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M6 1h4v5h5v4h-5v5H6v-5H1V6h5z'/%3E%3C/svg%3E"); mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M6 1h4v5h5v4h-5v5H6v-5H1V6h5z'/%3E%3C/svg%3E"); }
  .vital:last-child::before { background: #9fc9ea; -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 1l6 2v5c0 3.6-2.6 6.2-6 7-3.4-.8-6-3.4-6-7V3z'/%3E%3C/svg%3E"); mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 1l6 2v5c0 3.6-2.6 6.2-6 7-3.4-.8-6-3.4-6-7V3z'/%3E%3C/svg%3E"); }
  .vital-label { color: #9aa3a6; font: 800 7px/1.2 var(--mono); letter-spacing: .18em; }
  .vital b { font-size: 25px; font-weight: 800; color: #f4efe4; }
  .vital.low b { color: #ff5b4d; }
  .helmet-badge { margin-left: 4px; padding: 1px 4px; border-radius: 1px; font-size: 6px; vertical-align: 2px; }

  #money {
    position: absolute; left: auto; right: 18px; top: auto; bottom: 98px;
    display: inline-flex; align-items: baseline; gap: 3px; padding: 5px 11px 6px;
    color: #a9e884; background: linear-gradient(180deg, rgba(20, 23, 25, .82), rgba(9, 11, 12, .88));
    border: 1px solid rgba(255, 255, 255, .08); border-radius: 2px; backdrop-filter: blur(6px);
    box-shadow: 0 6px 18px rgba(0, 0, 0, .3);
  }
  #money .vital-label { display: inline-block; color: #7fa868; font-size: 12px; font-weight: 800; letter-spacing: 0; }
  #money b { font-size: 18px; font-weight: 800; color: #a9e884; letter-spacing: .02em; }
  body.hide-radar #money { top: auto; }

  #ammoBox {
    right: 18px; bottom: 16px; min-width: 158px; padding: 8px 13px 9px;
    background: linear-gradient(180deg, rgba(20, 23, 25, .84), rgba(9, 11, 12, .9));
    border: 1px solid rgba(255, 255, 255, .08); border-right: 2px solid #e6a23c; border-radius: 2px;
    backdrop-filter: blur(6px); box-shadow: 0 6px 18px rgba(0, 0, 0, .35);
  }
  #weaponName { color: #d6cfbf; letter-spacing: .18em; }
  #ammo { font-size: 32px; }
  .ammo-sep { font-size: 16px; }
  #reserve { font-size: 16px; color: #b8b1a2; }

  #radarWrap {
    left: 18px; top: 66px; width: 184px; height: 184px; padding: 0; overflow: hidden;
    background: #121a20; border: 1px solid rgba(255, 255, 255, .16); border-radius: 2px;
    box-shadow: 0 8px 22px rgba(0, 0, 0, .45); backdrop-filter: none;
  }
  #radarLabel { left: auto; right: 7px; top: 6px; color: rgba(255, 255, 255, .58); font: 800 7px/1 var(--sans); letter-spacing: .18em; }

  #killfeed { top: 44px; right: 16px; gap: 3px; max-width: min(360px, 48vw); }
  #killfeed > * {
    display: flex; align-items: center; gap: 5px; padding: 4px 8px; color: #ddd7ca;
    background: rgba(12, 15, 17, .76); border: 1px solid rgba(255, 255, 255, .07); border-left: 2px solid rgba(255, 255, 255, .12); border-radius: 2px;
    backdrop-filter: blur(5px); font: 600 10px/1.3 var(--sans); letter-spacing: .01em;
  }
  #killfeed .kf b { font-weight: 800; }
  #killfeed .kf b.s-t, #killfeed .kf .vic.s-t { color: #f4b45a; }
  #killfeed .kf b.s-ct, #killfeed .kf .vic.s-ct { color: #7cc0f2; }
  #killfeed .kf.me { border-color: rgba(230, 162, 60, .5); border-left-color: #e6a23c; background: rgba(40, 27, 12, .84); }
  #killfeed .kf-ico { width: 24px; height: 10px; flex: none; fill: #d9d2c3; opacity: .9; }
  #killfeed .hs { color: #ffb347; font: 800 8px/1 var(--mono); letter-spacing: .06em; padding: 1px 3px; border: 1px solid rgba(255, 179, 71, .5); border-radius: 2px; }
  #fps { top: 10px; right: 16px; color: #cfc8b8; background: rgba(12, 15, 17, .6); border: 1px solid rgba(255, 255, 255, .06); border-radius: 2px; }

  /* Flashbang white-out leaves the HUD soft for a moment. */
  body.flashed #hud { filter: blur(2px); }
  #hud { transition: filter .5s ease; }

  /* Menus: CS:GO dark grey with orange highlights. */
  .screen { background: radial-gradient(120% 90% at 50% 0%, rgba(230, 162, 60, .08), transparent 55%), linear-gradient(180deg, rgba(14, 16, 18, .6) 0%, rgba(10, 11, 13, .8) 60%, rgba(6, 7, 8, .93) 100%); }
  .screen::before { opacity: .08; }
  .screen::after { display: none; }
  .screen-dim { background: rgba(7, 8, 9, .8); backdrop-filter: blur(6px); }
  .start-card, .buy-card, .panel-card, .settings-card {
    border-radius: 2px; border: 1px solid rgba(255, 255, 255, .09); border-top: 2px solid #e6a23c;
    background: linear-gradient(180deg, rgba(31, 35, 38, .97) 0%, rgba(18, 21, 23, .985) 100%);
    box-shadow: 0 30px 90px rgba(0, 0, 0, .68), inset 0 1px 0 rgba(255, 255, 255, .06);
    backdrop-filter: none;
  }
  .start-card::before, .buy-card::before, .panel-card::before, .settings-card::before { display: none; }
  .kicker { color: #e6a23c; letter-spacing: .3em; }
  .start-card { width: min(860px, 100%); text-align: left; padding: clamp(24px, 3.6vw, 44px); }
  .logo {
    margin: 10px 0 0; font: 900 clamp(64px, 11vw, 112px)/.82 var(--sans); font-style: italic; letter-spacing: -.04em;
    background: linear-gradient(100deg, #ffffff 6%, #f7e6c8 34%, #e6a23c 74%, #b9772a 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 10px 26px rgba(0, 0, 0, .55));
  }
  .tagline { margin: 14px 0 0; max-width: 620px; color: #b7b1a3; font-size: 13px; line-height: 1.6; }
  .rank-card { margin: 16px 0 0; background: rgba(255, 255, 255, .035); border: 1px solid rgba(255, 255, 255, .09); border-left: 3px solid #e6a23c; border-radius: 2px; }
  .rank-policy { text-align: left; margin: 8px 0 0; }
  .diff-row { margin-top: 18px; }
  .diff { padding: 11px 13px; text-align: left; border-radius: 2px; background: linear-gradient(180deg, rgba(255, 255, 255, .055), rgba(255, 255, 255, .025)); border: 1px solid rgba(255, 255, 255, .1); }
  .diff:hover { border-color: rgba(230, 162, 60, .6); background: rgba(230, 162, 60, .1); transform: none; box-shadow: none; }
  .diff[aria-pressed="true"] { color: #1b1206; background: linear-gradient(180deg, #f0ad45, #d88f2c); border-color: #f6bd61; box-shadow: 0 6px 18px rgba(0, 0, 0, .35); }
  .diff[aria-pressed="true"] span { color: rgba(27, 18, 6, .78); }
  .primary {
    border-radius: 2px; padding: 15px 20px; color: #1a1207; text-transform: uppercase;
    background: linear-gradient(180deg, #f3b04b 0%, #e0962f 55%, #c97f22 100%);
    font: 800 12px/1 var(--sans); letter-spacing: .16em;
    box-shadow: 0 3px 0 #8a5716, inset 0 1px 0 rgba(255, 255, 255, .35);
  }
  .primary:hover, .primary:focus-visible { filter: brightness(1.08); transform: none; outline: 2px solid #fff; outline-offset: 2px; }
  .primary:active { transform: translateY(2px); box-shadow: 0 1px 0 #8a5716, inset 0 1px 0 rgba(255, 255, 255, .3); }
  .ghost {
    border-radius: 2px; padding: 12px 14px; color: #d9d3c5; text-transform: uppercase;
    background: rgba(255, 255, 255, .045); border: 1px solid rgba(255, 255, 255, .14);
    font: 800 10px/1 var(--sans); letter-spacing: .14em;
  }
  .ghost:hover, .ghost:focus-visible { background: rgba(230, 162, 60, .12); border-color: rgba(230, 162, 60, .6); color: #fff; transform: none; }
  .all-games { border-radius: 2px; background: rgba(16, 19, 21, .8); }
  .start-note { text-align: left; }
  .fan-note { text-align: left; }

  /* Buy menu: CS:GO slate panel, orange tabs, weapon silhouettes. */
  .buy-card { width: min(1000px, 100%); background: linear-gradient(180deg, rgba(27, 34, 40, .98) 0%, rgba(15, 19, 23, .99) 100%); }
  .buy-card .kicker { color: #8fa0aa; }
  .buy-head h2, .panel-card h2 { font-weight: 900; text-transform: uppercase; letter-spacing: .02em; }
  .buy-meta span { color: #8fa0aa; }
  .buy-meta b { color: #a9e884; font-size: 22px; }
  #buyTimer { color: #e6a23c; background: rgba(230, 162, 60, .1); border: 1px solid rgba(230, 162, 60, .32); border-radius: 2px; font-size: 13px; padding: 2px 8px; }
  .buy-tabs { gap: 2px; margin-top: 14px; border-bottom: 1px solid rgba(255, 255, 255, .09); }
  .buy-tab { min-height: 32px; padding: 8px 13px; color: #a4afb6; background: rgba(255, 255, 255, .03); border: 1px solid transparent; border-bottom: 0; border-radius: 2px 2px 0 0; font: 800 9px/1 var(--sans); letter-spacing: .14em; }
  .buy-tab:hover, .buy-tab:focus-visible { color: #fff; background: rgba(255, 255, 255, .07); border-color: transparent; }
  .buy-tab[aria-selected="true"] { color: #17110a; background: linear-gradient(180deg, #f3b04b, #db902b); border-color: transparent; }
  .buy-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; margin-top: 10px; max-height: min(50vh, 470px); padding-right: 4px; scrollbar-color: rgba(230, 162, 60, .5) transparent; }
  .buy-item {
    min-height: 104px; padding: 10px 11px 30px; color: #e8e2d4; border-radius: 2px;
    background: linear-gradient(180deg, rgba(255, 255, 255, .065), rgba(255, 255, 255, .025));
    border: 1px solid rgba(255, 255, 255, .085);
  }
  .buy-item:hover, .buy-item:focus-visible { border-color: rgba(230, 162, 60, .78); background: linear-gradient(180deg, rgba(230, 162, 60, .17), rgba(230, 162, 60, .05)); transform: none; }
  .bi-ico {
    display: block; width: 100%; height: 28px; margin-bottom: 6px; background: #cfc8b8; opacity: .88;
    -webkit-mask: center / contain no-repeat; mask: center / contain no-repeat;
  }
  .buy-item[data-kind="rifle"] .bi-ico, .buy-item[data-kind="smg"] .bi-ico, .buy-item[data-kind="sniper"] .bi-ico, .buy-item[data-kind="shotgun"] .bi-ico, .buy-item[data-kind="lmg"] .bi-ico {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M2 12h8l3-3h6l2 3h22l2-3h6v3h4l3-4h5l2 4h9v3h-9l-2 4h-6v4h-3v-4H30l-3 5h-5v-4H10l-3 3H2z'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M2 12h8l3-3h6l2 3h22l2-3h6v3h4l3-4h5l2 4h9v3h-9l-2 4h-6v4h-3v-4H30l-3 5h-5v-4H10l-3 3H2z'/%3E%3C/svg%3E");
  }
  .buy-item[data-kind="pistol"] .bi-ico {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M14 4h42v9h-6l-2 3h-5l-3 7h-10l-2-7h-5l-1-4h-8z'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M14 4h42v9h-6l-2 3h-5l-3 7h-10l-2-7h-5l-1-4h-8z'/%3E%3C/svg%3E");
  }
  .buy-item[data-kind="knife"] .bi-ico {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M4 20l6-5 34-11 12-2 12 1-3 4-10 2-30 11-5 5-6-1z'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M4 20l6-5 34-11 12-2 12 1-3 4-10 2-30 11-5 5-6-1z'/%3E%3C/svg%3E");
  }
  .buy-item[data-kind="grenade"] .bi-ico {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Ccircle cx='36' cy='15' r='8'/%3E%3Crect x='31' y='2' width='10' height='5' rx='1'/%3E%3Crect x='40' y='4' width='10' height='3'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Ccircle cx='36' cy='15' r='8'/%3E%3Crect x='31' y='2' width='10' height='5' rx='1'/%3E%3Crect x='40' y='4' width='10' height='3'/%3E%3C/svg%3E");
  }
  .buy-item[data-kind="gear"] .bi-ico {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M36 1l16 5v8c0 5-6 8-16 9-10-1-16-4-16-9V6z'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M36 1l16 5v8c0 5-6 8-16 9-10-1-16-4-16-9V6z'/%3E%3C/svg%3E");
  }
  .buy-item[data-kind="ammo"] .bi-ico {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M14 22V9l5-6 5 6v13zM28 22V8l5-6 5 6v14zM42 22V9l5-6 5 6v13zM56 22v-8l4-5 4 5v8z'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 24'%3E%3Cpath d='M14 22V9l5-6 5 6v13zM28 22V8l5-6 5 6v14zM42 22V9l5-6 5 6v13zM56 22v-8l4-5 4 5v8z'/%3E%3C/svg%3E");
  }
  .buy-item { position: relative; }
  .bi-key {
    position: absolute; top: 6px; right: 7px; padding: 2px 4px; border-radius: 2px;
    font: 800 8px/1 var(--mono); color: #8d99a0; background: rgba(255, 255, 255, .06);
    border: 1px solid rgba(255, 255, 255, .12);
  }
  .bi-name { color: #f0eadc; font-size: 13px; font-weight: 800; }
  .bi-sub { color: #8d99a0; font: 600 8px/1.4 var(--mono); letter-spacing: .03em; }
  .bi-acc { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; margin-top: 3px; }
  .bi-acc-scope { grid-column: 1 / -1; font: 700 6px/1 var(--mono); font-style: normal; letter-spacing: .12em; color: #8fa0aa; }
  .bi-acc-cell { display: flex; flex-direction: column; gap: 1px; padding: 2px 3px; border-radius: 2px; background: rgba(0, 0, 0, .22); border: 1px solid rgba(255, 255, 255, .05); }
  .bi-acc-cell i { font: 700 6.5px/1 var(--mono); font-style: normal; letter-spacing: .08em; color: #7f8c94; }
  .bi-acc-cell b { font: 800 10px/1.1 var(--mono); color: #d8d2c4; font-variant-numeric: tabular-nums; }
  .bi-acc-cell[data-cell="still"] b { color: #a9e884; }
  .bi-acc-cell[data-cell="walk"] b { color: #e6b45a; }
  .bi-acc-cell[data-cell="run"] b { color: #e07a6a; }
  .bi-price { color: #a9e884; font: 800 11px/1 var(--mono); }
  .buy-item.owned { border-color: rgba(127, 191, 77, .45); background: rgba(127, 191, 77, .07); }
  .buy-item[disabled] .bi-ico { opacity: .4; }
  .buy-item[disabled] .bi-price { color: #d98a80; }
  #buyNote { color: #8d99a0; }

  /* Pause menu. */
  #pauseMenu .panel-card { width: min(480px, 100%); }
  #pauseMenu .panel-card h2 { margin-bottom: 14px; }
  #pauseMenu .slider-row label { color: #b7b1a3; }
  #pauseMenu .pause-actions { margin-top: 18px; }
  #pauseMenu .pause-settings { margin-top: 8px; width: 100%; }

  /* Round / match banners. */
  .banner { border-radius: 2px; border-top: 2px solid #e6a23c; background: linear-gradient(180deg, rgba(18, 21, 23, .96), rgba(10, 12, 13, .9)); }
  .banner.win #roundResultTitle { color: #e6a23c; }
  .banner.lose #roundResultTitle { color: #ff6a5e; }
  #matchOver .panel-card { border-top-color: #e6a23c; }

  /* Phone and tablet layout for the new HUD and menus. */
  @media (max-width: 980px) {
    .buy-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    #money { right: 14px; bottom: 92px; }
    #ammoBox { right: 14px; bottom: 16px; }
    #vitals { left: 14px; bottom: 16px; }
  }
  @media (max-width: 780px) {
    #startScreen { padding-top: 52px; }
    #startScreen .start-card { padding-top: 22px; }
    .start-card, .buy-card, .panel-card { padding: 20px 16px; }
    .start-card { text-align: left; }
    .logo { font-size: clamp(48px, 15vw, 84px); }
    .buy-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); max-height: 36vh; }
    .buy-item { min-height: 96px; padding: 9px 10px 28px; }
    .bi-acc-cell b { font-size: 9px; }
    #topbar { top: 8px; gap: 0; }
    .team { min-width: 66px; padding: 5px 8px; gap: 6px; }
    .team b { font-size: 18px; }
    .round-clock { min-width: 104px; padding: 4px 10px 5px; }
    .round-clock b { font-size: 19px; }
    #freezeBanner { top: 70px; padding: 5px 11px 5px 9px; gap: 7px; }
    #freezeBanner b { font-size: 10px; letter-spacing: .16em; }
    #freezeBanner .fb-sub { font-size: 8px; letter-spacing: .04em; }
    #killfeed { top: 106px; right: 10px; max-width: 62vw; }
  }
  /* Short phones (360x640 and the like): keep START ROUND on screen. */
  @media (max-width: 780px) and (max-height: 700px) {
    .buy-grid { max-height: 27vh; }
  }
  @media (max-width: 620px) {
    #money { right: 12px; bottom: 82px; }
    #ammoBox { right: 12px; bottom: 12px; }
    #vitals { left: 12px; bottom: 12px; }
    /* Keep a compact radar on phones, tucked under the clock beside the banner. */
    #radarWrap { display: block; left: 10px; top: 68px; width: 84px; height: 84px; }
    #radarLabel { display: none; }
    #freezeBanner { top: 68px; left: calc(50% + 28px); max-width: calc(100vw - 110px); }
    #freezeBanner .fb-sub { display: none; }
    #killfeed { max-width: 58vw; }
    #objective { display: none; }
  }
  /* Phone / touch grenade button: tap to select, tap again to throw. */
  #btnGrenade { display: none; }
  @media (max-width: 780px), (hover: none) and (pointer: coarse) {
    #btnGrenade {
      position: fixed; right: 14px; bottom: 148px; z-index: 14;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
      width: 78px; height: 78px; padding: 6px;
      color: #f7efe0; background: rgba(14, 17, 19, .86);
      border: 2px solid rgba(240, 160, 60, .8); border-radius: 50%;
      font: 800 9px/1.2 var(--mono); letter-spacing: .08em; text-align: center;
      pointer-events: auto; touch-action: manipulation; user-select: none; -webkit-user-select: none;
      box-shadow: 0 8px 20px rgba(0, 0, 0, .45);
    }
    #btnGrenade.active { color: #1a1207; background: var(--t); border-color: var(--t); }
    #btnGrenade:disabled { opacity: .45; }
    #btnGrenadeIco { font-size: 18px; line-height: 1; }
    body.range-mode #btnGrenade { display: none; }
  }

  /* ================================================= HUD FEEDBACK PASS === */
  /* Killfeed: side colours, red headshot mark, weapon icons, fade-out. */
  #killfeed > * { animation: feedin .18s ease-out, feedout .6s ease-in 4.4s both; }
  #killfeed .kf .hs {
    color: #ff6558; border-color: rgba(255, 90, 77, .6); background: rgba(255, 60, 45, .16);
    font: 800 8px/1 var(--mono); letter-spacing: .06em; padding: 1px 3px; border-radius: 2px;
  }
  #killfeed .kf .kf-ico { width: 26px; height: 12px; flex: none; fill: #e2dccd; opacity: .92; }
  #killfeed .kf .kf-ico.kf-knife { width: 24px; fill: #d7dde0; }
  #killfeed .kf .kf-ico.kf-he, #killfeed .kf .kf-ico.kf-fire, #killfeed .kf .kf-ico.kf-c4 { fill: #f0b35c; }
  #killfeed .kf.bomb { border-left-color: #e6a23c; }
  @keyframes feedout { to { opacity: 0; transform: translateX(8px); } }

  /* Hit marker: sharp orange headshot, bigger red kill mark. */
  #hitmarker.head i { background: #ff8a3d; box-shadow: 0 0 8px rgba(255, 110, 45, .9); width: 11px; height: 3px; }
  #hitmarker.head.on { animation: hitpophead .3s ease-out; }
  #hitmarker.kill i { background: #ff3f33; box-shadow: 0 0 10px rgba(255, 63, 51, .95); width: 12px; height: 3px; }
  #hitmarker.kill.on { animation: killpop .42s ease-out; }
  @keyframes hitpophead {
    0% { opacity: 1; transform: scale(1.6); }
    60% { opacity: 1; transform: scale(1.05); }
    100% { opacity: 0; transform: scale(.9); }
  }
  @keyframes killpop {
    0% { opacity: 1; transform: scale(1.75); }
    55% { opacity: 1; transform: scale(1.05); }
    100% { opacity: 0; transform: scale(.85); }
  }

  #hitPop {
    position: fixed; left: 50%; top: calc(50% + 28px); z-index: 15;
    transform: translateX(-50%); pointer-events: none; text-align: center; opacity: 0;
    font-family: var(--mono); text-shadow: 0 1px 3px rgba(0, 0, 0, .9);
  }
  #hitPop.on { animation: hitpopup .85s ease-out both; }
  #hitPop b { display: block; font-size: 16px; font-weight: 800; color: #fff; letter-spacing: .04em; }
  #hitPop b.head { color: #ff8a3d; }
  #hitPop b.kill { color: #ff5a4d; }
  #hitPop span { display: block; margin-top: 1px; font: 700 9px/1.2 var(--mono); color: #cdd7dd; letter-spacing: .06em; }
  @keyframes hitpopup {
    0% { opacity: 0; transform: translate(-50%, 6px) scale(.92); }
    12% { opacity: 1; transform: translate(-50%, 0) scale(1.04); }
    70% { opacity: 1; transform: translate(-50%, 0); }
    100% { opacity: 0; transform: translate(-50%, -8px); }
  }

  #hurtPop {
    position: fixed; left: 20px; bottom: 74px; z-index: 15; pointer-events: none; opacity: 0;
    display: flex; align-items: baseline; gap: 5px;
    font-family: var(--mono); font-weight: 800; text-shadow: 0 1px 3px rgba(0, 0, 0, .9);
  }
  #hurtPop.on { animation: hurtpopup 1.1s ease-out both; }
  #hurtPop b { font-size: 16px; color: #ff5a4d; }
  #hurtPop span { font-size: 9px; color: #e3bdb8; letter-spacing: .05em; }
  @keyframes hurtpopup {
    0% { opacity: 0; transform: translateY(6px); }
    12% { opacity: 1; transform: none; }
    70% { opacity: 1; }
    100% { opacity: 0; transform: translateY(-6px); }
  }
  .vital.hit b { animation: hpflash .38s ease-out; }
  @keyframes hpflash { 0% { color: #ff5a4d; transform: scale(1.18); } 100% { color: inherit; transform: none; } }

  /* Money changes with the reason. */
  #moneyFeed {
    position: absolute; right: 18px; bottom: 138px; z-index: 13;
    display: flex; flex-direction: column; align-items: flex-end; gap: 2px; pointer-events: none;
  }
  #moneyFeed .mf {
    display: flex; align-items: baseline; gap: 4px; padding: 2px 6px; white-space: nowrap;
    background: rgba(10, 13, 15, .68); border: 1px solid rgba(255, 255, 255, .06); border-radius: 2px;
    font: 700 9px/1.35 var(--mono); letter-spacing: .04em;
    animation: feedin .16s ease-out, feedout .5s ease-in 4.4s both;
  }
  .mf b { font-size: 10px; font-weight: 800; }
  .mf.up b { color: #a9e884; }
  .mf.down b { color: #ff8a7e; }
  .mf span { color: #b9b2a2; overflow: hidden; text-overflow: ellipsis; }
  #moneyFeed .mf span { max-width: 190px; }
  /* Spend ledger inside the buy card: the shop overlay covers the HUD feed. */
  #buyFeed { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 10px; }
  #buyFeed:empty { display: none; }
  #buyFeed .mf {
    display: inline-flex; align-items: baseline; gap: 4px; padding: 2px 7px; max-width: 100%;
    background: rgba(255, 255, 255, .05); border: 1px solid rgba(255, 255, 255, .09); border-radius: 3px;
    font: 700 9px/1.4 var(--mono); letter-spacing: .03em;
    animation: feedin .16s ease-out both;
  }
  #buyFeed .mf span { white-space: nowrap; }
  #money.bump b { animation: moneybump .3s ease-out; }
  @keyframes moneybump { 0% { transform: scale(1.16); } 100% { transform: none; } }

  /* Top clock states: buy phase, planted bomb. */
  .round-clock.buying b { color: #e6a23c; }
  .round-clock.bomb b { color: #ff6a5e; text-shadow: 0 0 12px rgba(255, 60, 45, .55); }
  .round-clock.bomb.urgent b { animation: bombtick .5s steps(2, end) infinite; }
  @keyframes bombtick { 50% { opacity: .55; } }

  /* Round end banner: winning side colour and money line. */
  .banner { border-top-color: #e6a23c; }
  .banner.ct { border-top-color: #5aa9e6; }
  .banner.t #roundResultTitle { color: #f0ad45; }
  .banner.ct #roundResultTitle { color: #6fb9ee; }
  #roundResultYou { margin-top: 6px; color: #a9e884; font: 800 9px/1.4 var(--mono); letter-spacing: .1em; }
  .banner.lose #roundResultYou { color: #e6c07a; }

  /* Death / spectate panel. */
  #spectateLabel { color: #ffd9a0 !important; font: 800 9px/1.4 var(--mono) !important; letter-spacing: .08em !important; }

  /* Phone layout: keep feed, banners and messages clear of touch controls. */
  @media (max-width: 980px) {
    #moneyFeed { right: 14px; bottom: 134px; }
    #hurtPop { left: 14px; bottom: 74px; }
  }
  @media (max-width: 780px) {
    #killfeed { top: 152px; }
    #moneyFeed { right: auto; left: 14px; bottom: 98px; align-items: flex-start; }
    #hurtPop { left: 14px; bottom: 74px; }
    #toast { bottom: 244px; max-width: min(420px, calc(100% - 24px)); }
  }
  @media (max-width: 620px) {
    #radarWrap { left: 10px; top: 66px; width: 84px; height: 84px; }
    #freezeBanner {
      top: 66px; left: 100px; right: 10px; transform: none; max-width: none; min-width: 0;
      justify-content: center; overflow: hidden;
    }
    #bombBanner {
      top: 66px; left: 100px; right: 10px; min-width: 0; transform: none; padding: 5px 8px 6px;
    }
    #bombBanner .bomb-kicker { font-size: 7px; letter-spacing: .12em; }
    #bombTimer { font-size: 21px; margin: 1px 0; }
    #bombLabel { font-size: 8px; letter-spacing: .05em; }
    #killfeed { top: 158px; right: 10px; max-width: 64vw; }
    #killfeed > * { padding: 3px 7px; font-size: 9px; }
    #moneyFeed { left: 10px; right: auto; top: 156px; bottom: auto; align-items: flex-start; max-width: 112px; }
    #hurtPop { left: 12px; bottom: 70px; }
    #toast { bottom: 244px; font-size: 10px; }
    .banner { top: 34%; min-width: 260px; max-width: calc(100% - 20px); padding: 12px 16px; }
    #roundResultTitle { font-size: 19px; letter-spacing: .06em; }
    .death { top: 34%; max-width: calc(100% - 20px); padding: 11px 16px; }
    .death p { font-size: 18px; }
    /* In-page fullscreen fallback keeps its top strip above the topbar. */
    body.fs-fallback #topbar { top: 60px; }
    body.fs-fallback #radarWrap { top: 120px; }
    body.fs-fallback #radarPlan { top: 106px; }
    body.fs-fallback #freezeBanner, body.fs-fallback #bombBanner { top: 120px; }
    body.fs-fallback #killfeed { top: 214px; }
    body.fs-fallback #moneyFeed { top: 212px; }
  }
</style>

<canvas id="game" aria-label="CSGO game view"></canvas>

<div id="hud" hidden>
  <div id="grade"></div>
  <div id="damage"></div>
  <div id="topbar">
    <div class="team team-t"><span class="team-tag">T</span><b id="scoreT">0</b></div>
    <div class="round-clock"><span id="roundLabel">ROUND 1 · HALF 1</span><b id="timer">1:55</b><small id="rankHud">GN2 · 1000</small></div>
    <div class="team team-ct"><b id="scoreCT">0</b><span class="team-tag">CT</span></div>
  </div>
  <div id="freezeBanner" hidden><span class="fb-side t" id="freezeSide">TERRORISTS</span><b>FREEZE TIME</b><span class="fb-sub">BUY PHASE · <span id="freezeTimer">20</span>s · <kbd>B</kbd> BUY MENU</span></div>
  <div id="killfeed"></div>
  <div id="crosshair"><i class="ch-line ch-up"></i><i class="ch-line ch-down"></i><i class="ch-line ch-left"></i><i class="ch-line ch-right"></i><i class="ch-dot"></i></div>
  <div id="hitmarker"><i></i><i></i><i></i><i></i></div>
  <div id="hitPop" aria-hidden="true"></div>
  <div id="hitArc" aria-hidden="true">
    <svg viewBox="0 0 120 120" focusable="false">
      <path class="arc" d="M 36 18.4 A 48 48 0 0 1 84 18.4"/>
      <path class="tip" d="M 60 0.5 L 51 12.5 L 69 12.5 Z"/>
    </svg>
  </div>
  <div id="vitals">
    <div class="vital"><span class="vital-label">HP</span><b id="health">100</b></div>
    <div class="vital"><span class="vital-label">ARMOR</span><b id="armor">0</b><span id="helmetBadge" class="helmet-badge" hidden>HELMET</span><span id="kitBadge" class="helmet-badge" hidden>KIT</span></div>
  </div>
  <div id="hurtPop" aria-hidden="true"></div>
  <div id="money"><span class="vital-label">$</span><b id="moneyValue">800</b></div>
  <div id="moneyFeed" aria-live="polite"></div>
  <div id="ammoBox">
    <span id="weaponName">USP-S</span>
    <div class="ammo-line"><b id="ammo">12</b><span class="ammo-sep">/</span><span id="reserve">36</span></div>
    <div id="grenadeHud" hidden></div>
  </div>
  <button id="btnGrenade" type="button" aria-label="Grenade"><span id="btnGrenadeIco" aria-hidden="true">◉</span><span id="btnGrenadeLabel">GRENADE</span></button>
  <div id="radarWrap"><canvas id="radar" width="360" height="360" aria-label="Tactical radar"></canvas><span id="radarLabel">DUST II</span></div>
  <span id="radarPlan" hidden></span>
  <div id="objective">Plant the bomb at A or B</div>
  <div id="bombBanner" hidden><span class="bomb-kicker" id="bombKicker">BOMB PLANTED · SITE A</span><b id="bombTimer">40.0</b><span id="bombLabel">Defend site A</span></div>
  <div id="plantPrompt" hidden><span>HOLD <kbd>E</kbd> TO PLANT</span><div class="plant-bar"><i id="plantBar"></i></div></div>
  <div id="defusePrompt" hidden><span>BOMB BEING DEFUSED</span><div class="defuse-bar"><i id="defuseBar"></i></div></div>
  <div id="pickupPrompt" hidden><span><kbd>E</kbd> PICK UP <b id="pickupName">WEAPON</b></span></div>
  <div id="toast" role="status" aria-live="polite"></div>
  <div id="lockHint" hidden>CLICK TO CAPTURE MOUSE</div>
  <div id="fps">60 FPS</div>
  <div id="scoreboard" hidden>
    <div class="sb-head"><span>DUST PROTOCOL</span><b id="sbScore">T 0 — 0 CT</b></div>
    <div class="sb-cols"><span>PLAYER</span><span>K</span><span>D</span><span>A</span><span>$</span></div>
    <div id="sbBody"></div>
    <div class="sb-foot">HOLD TAB</div>
  </div>
</div>

<div id="scopeOverlay" hidden aria-hidden="true"></div>

<section id="rangeHud" hidden aria-label="Aim and sensitivity range">
  <div class="range-head">
    <div>
      <p class="range-kicker">Sensitivity range</p>
      <h2>Tune your aim</h2>
    </div>
    <button id="rangeHide" class="range-hide" type="button" aria-expanded="true" aria-controls="rangeBody">HIDE</button>
  </div>
  <div id="rangeBody">
  <div class="range-stats">
    <div><span>eDPI</span><b id="rangeEdpi">800</b></div>
    <div><span>Scoped eDPI</span><b id="rangeScopedEdpi">800</b></div>
    <div><span>Shots</span><b id="rangeShots">0</b></div>
    <div><span>Hits</span><b id="rangeHits">0</b></div>
    <div><span>Accuracy</span><b id="rangeAccuracy">0%</b></div>
    <div><span>Bullseye</span><b id="rangeCenters">0</b></div>
  </div>
  <div class="range-stats range-drill">
    <div><span>Time</span><b id="rangeDrillTime">30.0</b></div>
    <div><span>Score</span><b id="rangeDrillScore">0</b></div>
    <div><span>Chain</span><b id="rangeDrillMult">×1.0</b></div>
    <div><span>Best</span><b id="rangeDrillBest">—</b></div>
  </div>
  <button id="rangeDrillBtn" class="range-drill-btn" type="button">START RANGE RUSH · 30S</button>
  <p class="range-note drill-note">30 seconds · plate 10 · bullseye 25 · chain ×2 · <kbd>T</kbd> starts or stops.</p>
  <label class="range-row"><span>DPI</span><input id="rangeDpi" type="number" min="100" max="32000" step="50" value="800"></label>
  <label class="range-row"><span>Sens</span><input id="rangeSens" type="range" min="0.2" max="3" step="0.01" value="1"><output id="rangeSensVal">1.00</output></label>
  <label class="range-row"><span>Scoped</span><input id="rangeScoped" type="range" min="0.4" max="2" step="0.01" value="1"><output id="rangeScopedVal">1.00×</output></label>
  <p class="range-scope" id="rangeScopedState">RMB or Q to scope (scoped sens) · [ ] to nudge sens</p>
  <div class="range-actions"><button id="rangeReset" class="ghost small" type="button">RESET SCORES</button><button id="rangeExit" class="ghost small" type="button">EXIT RANGE</button></div>
  <p class="range-note">Click the range to capture the mouse. DPI is set in your mouse software; the field only feeds the eDPI readout. <kbd>Esc</kbd> releases the mouse; <kbd>Esc</kbd> again returns to the menu.</p>
  </div>
</section>

<section id="loadingScreen" class="loading-screen" aria-label="Loading CSGO">
  <div class="load-art">
    <div class="load-art-caption">
      <span>Operation</span>
      <b>Dust Protocol</b>
      <em>de_dust_protocol · 5v5 · Defuse</em>
    </div>
  </div>
  <div class="load-panel">
    <p class="load-kicker">Browser tactical FPS</p>
    <h1 class="load-logo"><span>CS</span>GO</h1>
    <p class="load-sub">Dust Protocol</p>
    <div class="load-meta"><span>Deploying operatives</span><span>3 CT bots</span><span>Bomb sites A + B</span></div>
    <div class="load-progress" role="progressbar" aria-label="Loading game" aria-valuemin="0" aria-valuemax="100"><i id="loadBar"></i></div>
    <p id="loadStatus" class="load-status" role="status">Preparing the compound…</p>
    <p class="load-tip"><b>TIP</b> As T, hold E inside a bombsite to plant. As CT, hold E next to the planted bomb to defuse. Buy before you deploy — the enemy will not wait.</p>
    <p class="load-fine">Fan-made · Not affiliated with Valve</p>
  </div>
</section>

<section id="startScreen" class="screen">
  <a class="all-games" href="{{ '/games/' | relative_url }}">← All games</a>
  <div class="start-card">
    <p class="kicker">Dust Protocol · Browser Tactical FPS</p>
    <h1 class="logo">CSGO</h1>
    <p class="tagline">One operative, two sites, one bomb. Play both sides across two halves — plant, defend and defuse to win 13 rounds.</p>
    <div class="rank-card" aria-live="polite">
      <span class="rank-kicker">RANKED</span>
      <b id="rankName">Gold Nova II</b>
      <em id="rankElo">1000 ELO</em>
      <small id="rankRecord">0W · 0L · 0 MATCHES</small>
    </div>
    <p class="rank-policy">Leaving an active ranked match — reload, close, navigation, Restart, or the range — counts as a loss.</p>
    <div class="diff-row" role="group" aria-label="Difficulty">
      <button type="button" class="diff" data-difficulty="casual" aria-pressed="true"><b>CASUAL</b><span>Slow reactions, forgiving aim</span></button>
      <button type="button" class="diff" data-difficulty="competitive" aria-pressed="false"><b>COMPETITIVE</b><span>Standard bot skill</span></button>
      <button type="button" class="diff" data-difficulty="elite" aria-pressed="false"><b>ELITE</b><span>Fast, lethal, no mercy</span></button>
    </div>
    <div class="start-actions">
      <button id="startBtn" class="primary" type="button">DEPLOY</button>
      <button id="practiceBtnMenu" class="ghost" type="button">AIM RANGE</button>
      <button id="settingsBtnStart" class="ghost" type="button">SETTINGS</button>
    </div>
    <p class="start-note" id="controlsHint">Desktop only · Mouse + keyboard · Click the map to capture the mouse. <kbd>WASD</kbd> move · <kbd>Shift</kbd> walk · <kbd>Ctrl</kbd> crouch · <kbd>Space</kbd> jump · <kbd>LMB</kbd> fire · <kbd>R</kbd> reload · <kbd>1</kbd><kbd>2</kbd> weapons · <kbd>G</kbd> grenade · LMB throw · RMB lob · <kbd>X</kbd> drop · <kbd>E</kbd> plant/defuse/pick up · <kbd>B</kbd> buy · <kbd>Esc</kbd> pause</p>
    <p class="fan-note">A fan-made browser shooter inspired by Counter-Strike. Not affiliated with Valve.</p>
  </div>
</section>

<section id="buyMenu" class="screen screen-dim" hidden aria-label="Buy phase">
  <a class="all-games" href="{{ '/games/' | relative_url }}">← All games</a>
  <div class="buy-card">
    <div class="buy-head"><div><p class="kicker">Buy phase</p><h2>Kit up</h2></div><div class="buy-meta"><span>BANK</span><b id="buyMoney">$800</b><span id="buyTimer">20</span></div></div>
    <div id="buyFeed" aria-live="polite" aria-label="Recent purchases"></div>
    <p id="buyPlan" class="buy-plan"></p>
    <div class="buy-tabs" id="buyTabs" role="tablist" aria-label="Buy categories"></div>
    <div class="buy-grid" id="buyGrid"></div>
    <p id="buyNote">Pick a loadout — one primary, one sidearm and up to four grenades (1 of each type). Press 1–9 to quick-buy in the open tab. Gun cards show the first-shot spread for still, walking and running (lower is better); scoped guns show scoped values. Your primary, armor, helmet, defuse kit and grenades are lost if you die, and both sides reset to pistols at halftime and overtime.</p>
    <button id="buyDeploy" class="primary" type="button">START ROUND</button>
  </div>
</section>

<section id="pauseMenu" class="screen screen-dim" hidden aria-label="Paused">
  <a class="all-games" href="{{ '/games/' | relative_url }}">← All games</a>
  <div class="panel-card">
    <p class="kicker">Paused</p><h2>Take a breath</h2>
    <div class="slider-row"><label for="sens">Mouse sensitivity</label><input id="sens" type="range" min="0.2" max="3" step="0.05" value="1"><output id="sensVal">1.00</output></div>
    <div class="slider-row"><label for="volume">Volume</label><input id="volume" type="range" min="0" max="1" step="0.05" value="0.7"><output id="volVal">70%</output></div>
    <button id="pauseMute" class="ghost pause-mute" type="button" aria-pressed="false">MUTE SOUND</button>
    <div class="pause-actions"><button id="resumeBtn" class="primary" type="button">RESUME</button><button id="restartBtn" class="ghost" type="button">RESTART MATCH</button></div>
    <button id="settingsBtn" class="ghost pause-settings" type="button">ALL SETTINGS</button>
    <p class="pause-note">Esc releases the mouse. Resume recaptures it. Restart or leaving the page during a ranked match counts as a loss.</p>
  </div>
</section>

<section id="settingsScreen" class="screen screen-dim" hidden aria-label="Settings">
  <div class="settings-card" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
    <div class="settings-head">
      <div>
        <p class="kicker">Configuration</p>
        <h2 id="settingsTitle">Settings</h2>
        <p class="settings-sub">Video, mouse, controls, crosshair, viewmodel, HUD and audio. Changes apply immediately and save on this device.</p>
      </div>
      <button id="closeSettingsBtn" class="ghost settings-close" type="button">BACK</button>
    </div>
    <div class="settings-body">
      <div class="settings-tabs" role="tablist" aria-label="Settings sections">
        <button class="settings-tab" type="button" role="tab" aria-selected="true" data-settings-tab="video">Video</button>
        <button class="settings-tab" type="button" role="tab" aria-selected="false" data-settings-tab="mouse">Mouse</button>
        <button class="settings-tab" type="button" role="tab" aria-selected="false" data-settings-tab="controls">Controls</button>
        <button class="settings-tab" type="button" role="tab" aria-selected="false" data-settings-tab="crosshair">Crosshair</button>
        <button class="settings-tab" type="button" role="tab" aria-selected="false" data-settings-tab="viewmodel">Viewmodel</button>
        <button class="settings-tab" type="button" role="tab" aria-selected="false" data-settings-tab="hud">HUD</button>
        <button class="settings-tab" type="button" role="tab" aria-selected="false" data-settings-tab="audio">Audio</button>
      </div>
      <div class="settings-panes">
        <section class="settings-pane" data-settings-pane="video">
          <div class="setting-row"><div class="setting-label">Display mode<small>Use your monitor's full screen area.</small></div><div class="setting-control"><button id="fullscreenBtn" class="ghost small" type="button" aria-pressed="false" title="Enter fullscreen">FULLSCREEN</button></div></div>
          <div class="setting-row"><div class="setting-label">Window resolution</div><div class="setting-control"><span id="displayInfo" class="setting-value">—</span></div></div>
          <div class="setting-row"><div class="setting-label">Refresh rate</div><div class="setting-control"><span id="refreshInfo" class="setting-value">Browser managed</span></div></div>
          <div class="setting-row"><div class="setting-label">Aspect ratio<small>4:3 renders at 4:3 and stretches to fill the window.</small></div><div class="setting-control"><select id="aspectSelect"><option value="native">Native (window)</option><option value="stretched43">4:3 stretched</option></select></div></div>
          <div class="setting-row"><div class="setting-label">Render scale<small>Lower values can improve performance.</small></div><div class="setting-control"><select id="renderScaleSelect"><option value="1">100%</option><option value="0.85">85%</option><option value="0.7">70%</option><option value="0.5">50%</option></select></div></div>
          <div class="setting-row"><div class="setting-label">Graphics quality<small>High adds wall detail, palm leaves, pebbles, dust, clouds, the town skyline, sun shadows, bullet tracers, impact dust, shell casings and muzzle lights. Low turns those extra effects off and fades the far scene sooner, for the fastest phone play.</small></div><div class="setting-control"><select id="graphicsSelect"><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></div></div>
          <div class="setting-row"><div class="setting-label">Brightness</div><div class="setting-control"><input id="brightness" type="range" min="70" max="130" step="1" value="100"><output id="brightnessVal">100%</output></div></div>
          <p class="settings-note">Fullscreen uses the browser API where allowed; if the browser blocks it, the page switches to in-page fullscreen with an Exit control. The browser cannot set the monitor refresh rate or true resolution; render scale changes the internal 3D buffer and the HUD stays at native resolution.</p>
        </section>
        <section class="settings-pane" data-settings-pane="mouse" hidden>
          <div class="setting-row"><div class="setting-label">Mouse DPI<small>Reference only — set DPI in your mouse software. Used for the eDPI readout.</small></div><div class="setting-control"><input id="dpi" type="number" min="100" max="32000" step="50" value="800"></div></div>
          <div class="setting-row"><div class="setting-label">Sensitivity</div><div class="setting-control"><input id="settingsSens" type="range" min="0.2" max="3" step="0.01" value="1"><output id="settingsSensVal">1.00</output></div></div>
          <div class="setting-row"><div class="setting-label">eDPI<small>DPI × in-game sensitivity.</small></div><div class="setting-control"><output id="edpi" class="setting-value">800</output></div></div>
          <div class="setting-row"><div class="setting-label">Scoped sensitivity<small>Turn multiplier while a scoped weapon is zoomed. 1.00 matches your hip-fire speed.</small></div><div class="setting-control"><input id="scopedSens" type="range" min="0.4" max="2" step="0.01" value="1"><output id="scopedSensVal">1.00×</output></div></div>
          <div class="setting-row"><div class="setting-label">Scoped eDPI<small>eDPI × scoped sensitivity.</small></div><div class="setting-control"><output id="scopedEdpi" class="setting-value">800</output></div></div>
          <div class="setting-row"><div class="setting-label">Practice range<small>Static and strafing plates. Tune DPI, sensitivity and scoped sensitivity live. Opening it during a ranked match forfeits that match.</small></div><div class="setting-control"><button id="practiceBtnSettings" class="ghost small" type="button">OPEN RANGE</button></div></div>
          <div class="setting-row"><div class="setting-label">Invert Y<small>Flip vertical mouse look.</small></div><div class="setting-control"><label class="check"><input id="invertY" type="checkbox"> Enabled</label></div></div>
          <p class="settings-note">The browser cannot read your mouse software or configure DPI. Sensitivity applies live; eDPI is a comparison aid. Scoped sensitivity applies to scoped weapons in both the range and the match.</p>
        </section>
        <section class="settings-pane" data-settings-pane="controls" hidden>
          <div class="settings-subhead">Keybindings</div>
          <div id="bindList" class="bind-list"></div>
          <p id="bindStatus" class="bind-status" role="status" aria-live="polite"></p>
          <div class="setting-row"><div class="setting-label">Restore key bindings<small>Only resets the keys, not the rest of the settings.</small></div><div class="setting-control"><button id="resetBindsBtn" class="ghost small" type="button">RESET BINDS</button></div></div>
          <p class="settings-note">Click a binding, then press a key. <kbd>Esc</kbd> pauses and <kbd>LMB</kbd> fires; those stay fixed. Keys cannot be bound twice.</p>
        </section>
        <section class="settings-pane" data-settings-pane="crosshair" hidden>
          <div class="ch-preview" id="chPreview" aria-hidden="true"><div class="ch-preview-inner"><i class="ch-line ch-up"></i><i class="ch-line ch-down"></i><i class="ch-line ch-left"></i><i class="ch-line ch-right"></i><i class="ch-dot"></i></div></div>
          <div class="setting-row"><div class="setting-label">Color</div><div class="setting-control"><input id="chColor" type="color" value="#ffffff"></div></div>
          <div class="setting-row"><div class="setting-label">Size</div><div class="setting-control"><input id="chSize" type="range" min="2" max="14" step="1" value="8"><output id="chSizeVal">8px</output></div></div>
          <div class="setting-row"><div class="setting-label">Gap</div><div class="setting-control"><input id="chGap" type="range" min="0" max="16" step="1" value="3"><output id="chGapVal">3px</output></div></div>
          <div class="setting-row"><div class="setting-label">Thickness</div><div class="setting-control"><input id="chThickness" type="range" min="1" max="5" step="1" value="2"><output id="chThicknessVal">2px</output></div></div>
          <div class="setting-row"><div class="setting-label">Center dot</div><div class="setting-control"><label class="check"><input id="chDot" type="checkbox" checked> Enabled</label></div></div>
          <div class="setting-row"><div class="setting-label">Outline<small>Improves visibility against bright surfaces.</small></div><div class="setting-control"><label class="check"><input id="chOutline" type="checkbox" checked> Enabled</label></div></div>
          <p class="settings-note">The gap expands as you move and fire. Pick a color that stays visible on sand, stone and sky.</p>
        </section>
        <section class="settings-pane" data-settings-pane="viewmodel" hidden>
          <div class="setting-row"><div class="setting-label">Hand</div><div class="setting-control"><select id="viewHand"><option value="right">Right</option><option value="left">Left</option></select></div></div>
          <div class="setting-row"><div class="setting-label">Viewmodel scale</div><div class="setting-control"><input id="viewScale" type="range" min="80" max="120" step="1" value="100"><output id="viewScaleVal">100%</output></div></div>
          <div class="setting-row"><div class="setting-label">Viewmodel FOV<small>Weapon model only; aim is unchanged.</small></div><div class="setting-control"><input id="viewFov" type="range" min="45" max="70" step="1" value="58"><output id="viewFovVal">58°</output></div></div>
          <div class="setting-row"><div class="setting-label">Viewmodel bob<small>Weapon sway while moving.</small></div><div class="setting-control"><label class="check"><input id="viewBob" type="checkbox" checked> Enabled</label></div></div>
          <p class="settings-note">A smaller viewmodel and lower FOV leave more of the screen clear. These do not change spread or accuracy.</p>
        </section>
        <section class="settings-pane" data-settings-pane="hud" hidden>
          <div class="setting-row"><div class="setting-label">HUD scale</div><div class="setting-control"><input id="hudScale" type="range" min="85" max="115" step="1" value="100"><output id="hudScaleVal">100%</output></div></div>
          <div class="setting-row"><div class="setting-label">Radar<small>Top-left tactical map.</small></div><div class="setting-control"><label class="check"><input id="hudRadar" type="checkbox" checked> Shown</label></div></div>
          <div class="setting-row"><div class="setting-label">Killfeed</div><div class="setting-control"><label class="check"><input id="hudKillfeed" type="checkbox" checked> Shown</label></div></div>
          <div class="setting-row"><div class="setting-label">FPS counter</div><div class="setting-control"><label class="check"><input id="hudFps" type="checkbox" checked> Shown</label></div></div>
          <p class="settings-note">HUD panels scale from their own corners. Hiding the radar moves the money readout up on desktop.</p>
        </section>
        <section class="settings-pane" data-settings-pane="audio" hidden>
          <div class="setting-row"><div class="setting-label">Master volume</div><div class="setting-control"><input id="audioVolume" type="range" min="0" max="100" step="1" value="70"><output id="audioVolumeVal">70%</output></div></div>
          <div class="setting-row"><div class="setting-label">Mute<small>Mutes weapon, footstep and interface sounds.</small></div><div class="setting-control"><label class="check"><input id="audioMute" type="checkbox"> Muted</label></div></div>
          <div class="setting-row"><div class="setting-label">Test audio</div><div class="setting-control"><button id="testSoundBtn" class="ghost small" type="button">PLAY TEST SOUND</button></div></div>
          <p class="settings-note">Audio starts after your first click. Every sound is generated in your browser; nothing is downloaded. Footsteps and gunfire share this master volume, so set it at a comfortable level.</p>
        </section>
      </div>
    </div>
    <div class="settings-foot"><button id="resetSettingsBtn" class="ghost" type="button">RESTORE DEFAULTS</button><span>Saved automatically in this browser</span></div>
  </div>
</section>

<div id="fullscreenFallback" class="fullscreen-fallback" hidden role="region" aria-label="In-page fullscreen">
  <span><b>IN-PAGE FULLSCREEN</b> Esc or Exit returns to the window.</span>
  <button id="fullscreenFallbackExit" class="ghost small" type="button">EXIT FULLSCREEN</button>
</div>

<section id="roundBanner" class="banner" hidden><p id="roundResultTitle">TERRORISTS WIN</p><p id="roundResultSub">The bomb exploded</p><p id="roundResultYou"></p><p id="roundScore">T 1 — 0 CT</p><p id="roundRankNote"></p></section>

<section id="deathScreen" class="death" hidden><p>ELIMINATED</p><span id="deathSub">You were eliminated</span><span id="spectateLabel">Spectating · the round continues</span></section>

<section id="matchOver" class="screen" hidden>
  <a class="all-games" href="{{ '/games/' | relative_url }}">← All games</a>
  <div class="panel-card"><p class="kicker">Match complete</p><h2 id="matchTitle">Victory</h2><p id="matchScore">T 13 — 9 CT</p><p id="matchStats"></p><p id="matchRank"></p><button id="playAgainBtn" class="primary" type="button">PLAY AGAIN</button></div>
</section>

<div id="errorBox" hidden><b>CSGO could not start</b><span id="errorText">The 3D engine failed to load.</span></div>

<noscript>
  <div class="noscript">CSGO needs JavaScript and a WebGL-capable browser. Enable JavaScript and reload the page.</div>
</noscript>

<script type="importmap">
  { "imports": { "three": "https://unpkg.com/three@0.160.0/build/three.module.js" } }
</script>
<script>
  (function () {
    if (window.__desktopOnlyBlocked) return;
    var script = document.createElement('script');
    script.type = 'module';
    script.src = '{{ '/assets/js/csgo/main.js' | relative_url }}';
    document.body.appendChild(script);
  })();
</script>
<script>
  (function () {
    if (window.__desktopOnlyBlocked) return;
    var shown = false;
    function fail(message) {
      if (shown) return;
      shown = true;
      var box = document.getElementById('errorBox');
      var text = document.getElementById('errorText');
      if (box && text) {
        text.textContent = message;
        box.hidden = false;
      }
    }
    window.addEventListener('error', function (event) {
      var target = event && event.target;
      if (target && target.tagName === 'SCRIPT') {
        fail('The game script could not be loaded. Check your connection and reload the page.');
      }
    }, true);
    window.addEventListener('unhandledrejection', function () {
      if (!window.__csgoReady) fail('The game stopped while loading. Reload the page to try again.');
    });
    window.setTimeout(function () {
      if (!window.__csgoReady) fail('The 3D engine did not start. CSGO needs WebGL and an internet connection for the Three.js runtime.');
    }, 12000);
  })();
</script>
