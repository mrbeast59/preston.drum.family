---
layout: page
short_title: Games
title: Games
permalink: /games/
---

<style>
  .Page { width: 100%; max-width: 1080px; }
  .Page-content { max-width: 1080px; }
  .games-hub {
    font-family: "Segoe UI", Arial, sans-serif;
    --gh-ink: #232a2e;
    --gh-muted: #6f7b83;
    --gh-line: #e2e7e9;
    color-scheme: light;
    margin: 6px 0 44px;
  }
  .games-hub .gh-lead {
    max-width: 620px;
    margin: 0 0 22px;
    color: var(--gh-muted);
    font-size: 15px;
    line-height: 1.55;
  }
  .games-hub .gh-lead b { color: var(--gh-ink); font-weight: 600; }
  .games-hub .gh-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(268px, 1fr));
    gap: 18px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .games-hub .gh-card {
    --gh-accent: #81b64c;
    --gh-tint: #eef6e7;
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    color: var(--gh-ink);
    background: #fff;
    border: 1px solid var(--gh-line);
    border-radius: 12px;
    text-decoration: none;
    box-shadow: 0 1px 2px rgba(30, 40, 45, .04);
    transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;
  }
  .games-hub .gh-card:hover,
  .games-hub .gh-card:focus-visible {
    transform: translateY(-3px);
    border-color: #cbd7cc;
    box-shadow: 0 16px 34px rgba(34, 46, 52, .11);
    outline: none;
  }
  .games-hub .gh-card:focus-visible { outline: 2px solid var(--gh-accent); outline-offset: 3px; }
  .games-hub .gh-art {
    display: grid;
    place-items: center;
    height: 138px;
    padding: 8px 12px;
    background:
      radial-gradient(120% 130% at 18% 0%, #fff 0%, var(--gh-tint) 72%);
    border-bottom: 1px solid rgba(0, 0, 0, .04);
  }
  .games-hub .gh-art svg { display: block; width: 100%; height: 100%; max-width: 250px; }
  .games-hub .gh-copy { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px 0; }
  .games-hub .gh-kicker {
    color: var(--gh-accent);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: .12em;
    text-transform: uppercase;
  }
  .games-hub .gh-title {
    color: var(--gh-ink);
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -.02em;
    line-height: 1.2;
  }
  .games-hub .gh-title em {
    color: #8a959b;
    font-size: 10px;
    font-style: normal;
    font-weight: 600;
    letter-spacing: .06em;
    text-transform: uppercase;
  }
  .games-hub .gh-sub {
    margin-top: 2px;
    color: var(--gh-muted);
    font-size: 12px;
    line-height: 1.5;
  }
  .games-hub .gh-play {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: auto 16px 0;
    padding: 12px 0 13px;
    color: var(--gh-accent);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .02em;
  }
  .games-hub .gh-play span:last-child {
    font-size: 13px;
    transition: transform .16s ease;
  }
  .games-hub .gh-card:hover .gh-play span:last-child { transform: translateX(3px); }
  .games-hub .gh-badge {
    position: absolute;
    top: 9px;
    right: 9px;
    z-index: 1;
    padding: 3px 7px;
    border: 1px solid rgba(0, 0, 0, .1);
    border-radius: 999px;
    background: rgba(255, 255, 255, .88);
    color: #55636b;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: .09em;
    line-height: 1.4;
    text-transform: uppercase;
  }
  .games-hub .gh-devices {
    max-width: 640px;
    margin: -8px 0 22px;
    padding: 10px 14px;
    border: 1px solid var(--gh-line);
    border-left: 3px solid #6f57e8;
    border-radius: 0 8px 8px 0;
    background: #f7f8fa;
    color: #5f6b73;
    font-size: 12px;
    line-height: 1.55;
  }
  .games-hub .gh-devices b { color: var(--gh-ink); font-weight: 700; }
  .games-hub .gh-card--chess    { --gh-accent: #5f9134; --gh-tint: #eef6e7; }
  .games-hub .gh-card--csgo     { --gh-accent: #c97a1c; --gh-tint: #fdf1e3; }
  .games-hub .gh-card--dupe     { --gh-accent: #4f8f22; --gh-tint: #eef7e2; }
  .games-hub .gh-card--beatwake { --gh-accent: #6f57e8; --gh-tint: #f0edff; }
  .games-hub .gh-card--aero     { --gh-accent: #1f9bd3; --gh-tint: #e7f5fc; }
  .games-hub .gh-card--shibuya  { --gh-accent: #df3f76; --gh-tint: #fdebf2; }
  .games-hub .gh-card--nippon   { --gh-accent: #d4552f; --gh-tint: #fdf0ea; }
  .games-hub .gh-card--sand     { --gh-accent: #b9801f; --gh-tint: #fbf2dd; }
  .games-hub .gh-card--lava     { --gh-accent: #d4502a; --gh-tint: #fdece4; }
  .games-hub .gh-card--hideseek { --gh-accent: #6a57d8; --gh-tint: #efecfc; }
  .games-hub .gh-card--bike     { --gh-accent: #1f8a70; --gh-tint: #e2f4ef; }
  .games-hub .gh-card--snake    { --gh-accent: #1f8a70; --gh-tint: #e2f3eb; }
  .games-hub .gh-card--g2048    { --gh-accent: #c97a1c; --gh-tint: #fbefd8; }
  .games-hub .gh-card--breakout { --gh-accent: #1f6fd0; --gh-tint: #e1effc; }
  .games-hub .gh-card--tictactoe { --gh-accent: #6a57d8; --gh-tint: #ece9fc; }
  .games-hub .gh-card--mines    { --gh-accent: #3b6fb0; --gh-tint: #e3edf8; }
  .games-hub .gh-card--memory   { --gh-accent: #c2487a; --gh-tint: #fbe8f0; }
  .games-hub .gh-card--skyhop   { --gh-accent: #1f9bd3; --gh-tint: #e2f3fc; }
  .games-hub .gh-card--slide    { --gh-accent: #c2542c; --gh-tint: #fbe9df; }
  .games-hub .gh-sec { margin: 0 0 32px; }
  .games-hub .gh-sec:last-of-type { margin-bottom: 0; }
  .games-hub .gh-sec-head { margin: 0 0 14px; }
  .games-hub .gh-sec-head h2 {
    margin: 0 0 4px;
    color: var(--gh-ink);
    font-size: 21px;
    font-weight: 800;
    letter-spacing: -.02em;
    line-height: 1.2;
  }
  .games-hub .gh-sec-head p {
    max-width: 640px;
    margin: 0;
    color: var(--gh-muted);
    font-size: 13px;
    line-height: 1.55;
  }
  .games-hub .gh-grid--quick { grid-template-columns: repeat(auto-fill, minmax(236px, 1fr)); gap: 12px; }
  .games-hub .gh-card--quick {
    display: grid;
    grid-template-columns: 46px 1fr;
    grid-template-areas: "icon copy" "foot foot";
    align-items: center;
    gap: 10px 12px;
    padding: 13px 14px 0;
  }
  .games-hub .gh-card--quick .gh-icon {
    grid-area: icon;
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    font-size: 24px;
    line-height: 1;
    background: radial-gradient(120% 120% at 25% 15%, #fff, var(--gh-tint));
    border: 1px solid rgba(0, 0, 0, .05);
    border-radius: 12px;
  }
  .games-hub .gh-card--quick .gh-copy { grid-area: copy; padding: 0; gap: 2px; }
  .games-hub .gh-card--quick .gh-title { font-size: 16px; }
  .games-hub .gh-card--quick .gh-sub { font-size: 12px; line-height: 1.4; }
  .games-hub .gh-card--quick .gh-foot {
    grid-area: foot;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 2px;
    padding: 9px 0 10px;
    border-top: 1px solid #edf0f2;
  }
  .games-hub .gh-card--quick .gh-play { margin: 0; padding: 0; gap: 5px; font-size: 12px; white-space: nowrap; }
  .games-hub .gh-best {
    display: block;
    margin-top: 5px;
    color: #4f5c64;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .01em;
    line-height: 1.3;
    white-space: nowrap;
  }
  .games-hub .gh-note {
    margin: 24px 0 0;
    color: #8a959b;
    font-size: 12px;
    line-height: 1.6;
  }
  .games-hub .gh-note kbd {
    display: inline-block;
    padding: 1px 5px;
    border: 1px solid #d8dee2;
    border-radius: 3px;
    background: #f7f8f9;
    color: #4f5b62;
    font: 600 10px/1.5 "Segoe UI", Arial, sans-serif;
  }
  @media (max-width: 620px) {
    .games-hub .gh-grid { grid-template-columns: 1fr; }
    .games-hub .gh-grid--quick { gap: 10px; }
    .games-hub .gh-art { height: 124px; }
    .games-hub .gh-sec { margin-bottom: 28px; }
    .games-hub .gh-sec-head h2 { font-size: 19px; }
    .games-hub .gh-card--quick { padding: 12px 13px 0; gap: 9px 11px; }
  }
  @media (prefers-color-scheme: dark) {
    .games-hub .gh-lead { color: #aab5bb; }
    .games-hub .gh-lead b { color: #f0f4f5; }
    .games-hub .gh-sec-head h2 { color: #f0f4f5; }
    .games-hub .gh-sec-head p { color: #aab5bb; }
    .games-hub .gh-note { color: #9ba7ad; }
    .games-hub .gh-note kbd { background: #232a2e; border-color: #3c454a; color: #d4dde1; }
    .games-hub .gh-devices { background: #1d2428; border-color: #333d42; color: #aab5bb; }
    .games-hub .gh-devices b { color: #f0f4f5; }
    .games-hub .gh-badge { background: rgba(20, 26, 30, .88); border-color: rgba(255, 255, 255, .14); color: #c7d1d6; }
  }
  @media (prefers-reduced-motion: reduce) {
    .games-hub .gh-card, .games-hub .gh-play span:last-child { transition: none; }
    .games-hub .gh-card:hover { transform: none; }
  }
</style>

<div class="games-hub">
  <p class="gh-lead"><b>Quick games and bigger adventures.</b> Pick a card to play. No accounts, no downloads, no installs — just the browser. Best scores stay on this device.</p>

  <section class="gh-sec" aria-labelledby="gh-quick-title">
    <div class="gh-sec-head">
      <h2 id="gh-quick-title">Play in a minute</h2>
      <p>Eight quick games for a short break. Each one plays with touch and a keyboard, and keeps its best score on this device.</p>
    </div>

    <div class="gh-grid gh-grid--quick">

      <a class="gh-card gh-card--quick gh-card--snake" href="{{ '/games/snake/' | relative_url }}" data-best="snake">
        <span class="gh-icon" aria-hidden="true">🐍</span>
        <span class="gh-copy">
          <span class="gh-kicker">Swipe or arrow keys</span>
          <span class="gh-title">Snake</span>
          <span class="gh-sub">Eat apples, grow longer, and do not hit the walls or yourself.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

      <a class="gh-card gh-card--quick gh-card--g2048" href="{{ '/games/2048/' | relative_url }}" data-best="g2048">
        <span class="gh-icon" aria-hidden="true">🔢</span>
        <span class="gh-copy">
          <span class="gh-kicker">Swipe or arrow keys</span>
          <span class="gh-title">2048</span>
          <span class="gh-sub">Slide the tiles, join the numbers, and reach 2048.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

      <a class="gh-card gh-card--quick gh-card--breakout" href="{{ '/games/breakout/' | relative_url }}" data-best="breakout">
        <span class="gh-icon" aria-hidden="true">🧱</span>
        <span class="gh-copy">
          <span class="gh-kicker">Drag or arrow keys</span>
          <span class="gh-title">Breakout</span>
          <span class="gh-sub">Bounce the ball, break every brick, and keep the ball in play.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

      <a class="gh-card gh-card--quick gh-card--tictactoe" href="{{ '/games/tic-tac-toe/' | relative_url }}" data-best="tictactoe">
        <span class="gh-icon" aria-hidden="true">❌</span>
        <span class="gh-copy">
          <span class="gh-kicker">Tap or keyboard</span>
          <span class="gh-title">Tic-Tac-Toe</span>
          <span class="gh-sub">Take on the computer. You are X. Get three in a row to win.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

      <a class="gh-card gh-card--quick gh-card--mines" href="{{ '/games/minesweeper/' | relative_url }}" data-best="minesweeper">
        <span class="gh-icon" aria-hidden="true">💣</span>
        <span class="gh-copy">
          <span class="gh-kicker">Tap, flag or keyboard</span>
          <span class="gh-title">Minesweeper</span>
          <span class="gh-sub">Open every safe square on an 8 by 8 field without hitting a mine.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

      <a class="gh-card gh-card--quick gh-card--memory" href="{{ '/games/memory/' | relative_url }}" data-best="memory">
        <span class="gh-icon" aria-hidden="true">🃏</span>
        <span class="gh-copy">
          <span class="gh-kicker">Tap or keyboard</span>
          <span class="gh-title">Memory Match</span>
          <span class="gh-sub">Flip two cards at a time and find all eight pairs in the fewest moves.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

      <a class="gh-card gh-card--quick gh-card--skyhop" href="{{ '/games/sky-hop/' | relative_url }}" data-best="skyhop">
        <span class="gh-icon" aria-hidden="true">🐤</span>
        <span class="gh-copy">
          <span class="gh-kicker">Tap or Space</span>
          <span class="gh-title">Sky Hop</span>
          <span class="gh-sub">Tap to flap and fly a little bird through the gaps between the pipes.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

      <a class="gh-card gh-card--quick gh-card--slide" href="{{ '/games/slide-puzzle/' | relative_url }}" data-best="slidepuzzle">
        <span class="gh-icon" aria-hidden="true">🧩</span>
        <span class="gh-copy">
          <span class="gh-kicker">Tap or arrow keys</span>
          <span class="gh-title">Slide Puzzle</span>
          <span class="gh-sub">Slide the 15 numbered tiles into order, with the gap in the bottom right.</span>
        </span>
        <span class="gh-foot">
          <span class="gh-best">Best: —</span>
          <span class="gh-play"><span>Play</span><span aria-hidden="true">→</span></span>
        </span>
      </a>

    </div>
  </section>

  <section class="gh-sec" aria-labelledby="gh-more-title">
    <div class="gh-sec-head">
      <h2 id="gh-more-title">Bigger games</h2>
      <p>Longer games with full worlds: chess, racing, a 3D beach and more.</p>
    </div>

    <p class="gh-devices"><b>Desktop only:</b> Aero Strike, Shibuya Street Run, Nippon Open Road and CSGO need a keyboard. They are blocked on phones and tablets, with a warning that says why. Chess and Beatwake also play with touch.</p>

  <div class="gh-grid">

    <a class="gh-card gh-card--csgo" href="{{ '/csgo/' | relative_url }}" data-best="csgo">
      <span class="gh-badge">Desktop only</span>
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <path d="M30 96 52 42h58l20 54" stroke="#f0a03c" stroke-width="3" stroke-linejoin="round" opacity=".45"/>
          <path d="M44 96V64h24v32M92 96V64h24v32" stroke="#f0a03c" stroke-width="2.5" opacity=".35"/>
          <circle cx="80" cy="58" r="20" stroke="#f0a03c" stroke-width="3"/>
          <circle cx="80" cy="58" r="7" fill="#f0a03c" opacity=".25"/>
          <path d="M80 30v10M80 76v10M52 58h10M98 58h10" stroke="#f0a03c" stroke-width="3" stroke-linecap="round"/>
          <path d="M62 100h36" stroke="#f0a03c" stroke-width="3" stroke-linecap="round" opacity=".25"/>
          <path d="M28 32h18M28 40h10" stroke="#f0a03c" stroke-width="3" stroke-linecap="round" opacity=".3"/>
          <rect x="112" y="24" width="16" height="16" rx="3" stroke="#f0a03c" stroke-width="2.5" opacity=".5"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Tactical FPS · Keyboard</span>
        <span class="gh-title">CSGO <em>Dust Protocol</em></span>
        <span class="gh-sub">Buy your kit, plant the bomb, and hold the site against three CT bots.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play CSGO</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--dupe" href="{{ '/minecraft/' | relative_url }}">
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <path d="M28 96 44 58l34-16 38 14 16 40z" fill="#7fbf4d" opacity=".16"/>
          <path d="M44 96V70h20v26M84 96V62h22v34" stroke="#4f8f22" stroke-width="3" stroke-linejoin="round"/>
          <path d="M28 96h104" stroke="#4f8f22" stroke-width="3" stroke-linecap="round"/>
          <path d="M44 70 60 58h30l16 14" stroke="#4f8f22" stroke-width="3" stroke-linejoin="round" opacity=".55"/>
          <rect x="48" y="42" width="16" height="16" rx="2" fill="#7fbf4d" opacity=".55"/>
          <rect x="64" y="26" width="16" height="16" rx="2" fill="#7fbf4d"/>
          <rect x="80" y="42" width="16" height="16" rx="2" fill="#7fbf4d" opacity=".55"/>
          <path d="M104 34v14M111 34l-7 7 7 7" stroke="#4f8f22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Block world · Mouse or touch</span>
        <span class="gh-title">DUPE <em>Block World</em></span>
        <span class="gh-sub">Dig, build and explore an endless world of blocks. It saves in your browser.</span>
      </span>
      <span class="gh-play"><span>Play DUPE</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--chess" href="{{ '/chess/' | relative_url }}">
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <g transform="translate(46 16) rotate(-7 36 44)">
            <rect width="88" height="88" rx="9" fill="#ffffff" opacity=".94"/>
            <g fill="#81b64c" opacity=".4">
              <rect width="22" height="22"/><rect x="44" width="22" height="22"/>
              <rect y="22" x="22" width="22" height="22"/><rect y="22" x="66" width="22" height="22"/>
              <rect y="44" width="22" height="22"/><rect y="44" x="44" width="22" height="22"/>
              <rect y="66" x="22" width="22" height="22"/><rect y="66" x="66" width="22" height="22"/>
            </g>
            <rect x=".5" y=".5" width="87" height="87" rx="9" stroke="#81b64c" stroke-opacity=".55"/>
          </g>
          <g transform="translate(14 40) scale(.62)" stroke="#3f6d23" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
            <path fill="#fff" d="M68 71C68 59 68 49 65 41C62 33 56 27 48 24L51 14L43 18L38 11L35 20L26 23C21 25 18 29 18 34C18 38 20 41 23 43L30 38C32 43 33 48 33 54C33 60 32 66 32 71Z"/>
            <path fill="#fff" d="M33 71H67L70 78H74V86A3 3 0 0 1 71 89H29A3 3 0 0 1 26 86V78H30Z"/>
          </g>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Strategy · 2 players</span>
        <span class="gh-title">Midnight Gambit <em>Chess</em></span>
        <span class="gh-sub">Full-rules chess against Aurelia, or pass the board back and forth.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play chess</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--beatwake" href="{{ '/eea07153-c8c1-46d8-95c7-d13cc86e93d1' | relative_url }}">
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <rect x="36" y="40" width="14" height="44" rx="7" fill="#6f57e8" opacity=".3"/>
          <rect x="58" y="26" width="14" height="58" rx="7" fill="#6f57e8" opacity=".55"/>
          <rect x="80" y="46" width="14" height="38" rx="7" fill="#6f57e8" opacity=".3"/>
          <rect x="102" y="32" width="14" height="52" rx="7" fill="#6f57e8" opacity=".55"/>
          <circle cx="126" cy="30" r="6.5" fill="#6f57e8"/>
          <circle cx="126" cy="30" r="15" stroke="#6f57e8" stroke-opacity=".3"/>
          <path d="M28 92h104" stroke="#6f57e8" stroke-width="3" stroke-linecap="round" opacity=".22"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Rhythm · Keyboard</span>
        <span class="gh-title">Beatwake</span>
        <span class="gh-sub">A neon rhythm runner that keeps time with every jump and dash.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Beatwake</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--aero" href="{{ '/pages/rocket-league/' | relative_url }}">
      <span class="gh-badge">Desktop only</span>
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <path d="M34 90V42h64v48" stroke="#1f9bd3" stroke-width="5" stroke-linecap="round"/>
          <path d="M34 58h64" stroke="#1f9bd3" stroke-width="3" stroke-linecap="round" opacity=".3"/>
          <path d="M104 92c-20-6-36-18-44-34" stroke="#1f9bd3" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".55"/>
          <circle cx="114" cy="70" r="14" fill="#fff" stroke="#1f9bd3" stroke-width="5"/>
          <path d="M108 70a6 6 0 1 1 12 0" stroke="#1f9bd3" stroke-width="3" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Arena · Keyboard</span>
        <span class="gh-title">Aero Strike</span>
        <span class="gh-sub">Rocketball with a car that flies. Score, boost, and defend the net.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Aero Strike</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--shibuya" href="{{ '/pages/free-drive/' | relative_url }}" data-best="shibuya">
      <span class="gh-badge">Desktop only</span>
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <path d="M62 104 76 44h8l14 60z" fill="#df3f76" opacity=".16"/>
          <path d="M62 104 76 44M98 104 84 44" stroke="#df3f76" stroke-width="3" stroke-linecap="round" opacity=".5"/>
          <path d="M80 94v-7M80 77v-7M80 60v-7" stroke="#df3f76" stroke-width="4" stroke-linecap="round" opacity=".75"/>
          <g fill="#df3f76">
            <rect x="28" y="42" width="10" height="62" rx="3" opacity=".45"/>
            <rect x="43" y="56" width="8" height="48" rx="3" opacity=".28"/>
            <rect x="122" y="48" width="10" height="56" rx="3" opacity=".45"/>
            <rect x="110" y="60" width="8" height="44" rx="3" opacity=".28"/>
          </g>
          <circle cx="123" cy="26" r="10" fill="#df3f76" opacity=".22"/>
          <path d="M20 18h20M20 26h12" stroke="#df3f76" stroke-width="3" stroke-linecap="round" opacity=".3"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Runner · Keyboard</span>
        <span class="gh-title">Shibuya Street Run</span>
        <span class="gh-sub">Weave through neon traffic and keep the run alive as long as you can.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Shibuya</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--nippon" href="{{ '/japan-drive/' | relative_url }}">
      <span class="gh-badge">Desktop only</span>
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <circle cx="122" cy="28" r="14" fill="#d4552f" opacity=".16"/>
          <circle cx="122" cy="28" r="6.5" fill="#d4552f" opacity=".45"/>
          <path d="M10 112c28-6 44-28 46-50 2-17 13-27 30-31" stroke="#d4552f" stroke-width="20" stroke-linecap="round" opacity=".14"/>
          <path d="M10 112c28-6 44-28 46-50 2-17 13-27 30-31" stroke="#d4552f" stroke-width="3" stroke-linecap="round" opacity=".55"/>
          <path d="M28 104c22-8 35-27 37-47 2-14 10-22 22-25" stroke="#d4552f" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 9" opacity=".9"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Driving · Keyboard</span>
        <span class="gh-title">Nippon Open Road</span>
        <span class="gh-sub">A mountain-highway cruise with tight corners, traffic, and a camera.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Nippon</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--sand" href="{{ '/sandcastle/' | relative_url }}" data-best="sandcastle">
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <circle cx="128" cy="26" r="13" fill="#b9801f" opacity=".2"/>
          <path d="M12 98h136" stroke="#b9801f" stroke-width="3" stroke-linecap="round" opacity=".3"/>
          <g fill="#b9801f">
            <rect x="38" y="74" width="16" height="24" rx="3" opacity=".3"/>
            <rect x="54" y="64" width="16" height="34" rx="3" opacity=".45"/>
            <rect x="70" y="56" width="16" height="42" rx="3" opacity=".65"/>
            <rect x="86" y="64" width="16" height="34" rx="3" opacity=".45"/>
            <rect x="102" y="74" width="16" height="24" rx="3" opacity=".3"/>
          </g>
          <path d="M78 56V28" stroke="#b9801f" stroke-width="3" stroke-linecap="round"/>
          <path d="M78 30l20 7-20 8z" fill="#b9801f"/>
          <rect x="66" y="76" width="24" height="12" rx="3" fill="#fff" stroke="#b9801f" stroke-width="3"/>
          <g stroke="#b9801f" stroke-width="2.5" stroke-linecap="round" opacity=".55">
            <path d="M22 88c0-7 9-7 9 0M20 81l-4-4M33 81l4-4"/>
            <path d="M130 88c0-7 9-7 9 0M128 81l-4-4M141 81l4-4"/>
          </g>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">3D beach defense · Mouse or touch</span>
        <span class="gh-title">Sandcastle Defense</span>
        <span class="gh-sub">Build in 3D by day, bonk crabs by night, and keep the flag standing.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Sandcastle</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--lava" href="{{ '/lava-office/' | relative_url }}" data-best="lava">
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <path d="M14 104c14-11 26 6 40-4s24-9 38 0 26 10 40 0" stroke="#d4502a" stroke-width="3" stroke-linecap="round" opacity=".7"/>
          <path d="M14 110c14-11 26 6 40-4s24-9 38 0 26 10 40 0v10H14z" fill="#d4502a" opacity=".25"/>
          <rect x="22" y="58" width="44" height="8" rx="3" fill="#d4502a" opacity=".45"/>
          <path d="M28 66v20M60 66v20" stroke="#d4502a" stroke-width="3" stroke-linecap="round" opacity=".4"/>
          <rect x="88" y="40" width="38" height="8" rx="3" fill="#d4502a" opacity=".7"/>
          <path d="M94 48v14M120 48v14" stroke="#d4502a" stroke-width="3" stroke-linecap="round" opacity=".55"/>
          <circle cx="72" cy="26" r="7" fill="#d4502a"/>
          <path d="M72 33v9M66 42l6-6 6 6" stroke="#d4502a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M138 70v-18" stroke="#d4502a" stroke-width="3" stroke-linecap="round" opacity=".5"/>
          <path d="M126 78h22v12h-22z" fill="#d4502a" opacity=".25"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Platformer · Keyboard + touch</span>
        <span class="gh-title">Floor Is Lava Office</span>
        <span class="gh-sub">Hop across desks while the lava rises. Reach the coffee machine on every floor.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Floor Is Lava</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--hideseek" href="{{ '/hide-and-seek/' | relative_url }}" data-best="hideseek">
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <rect x="22" y="26" width="116" height="74" rx="10" stroke="#6a57d8" stroke-width="3" opacity=".3"/>
          <circle cx="58" cy="58" r="15" stroke="#6a57d8" stroke-width="2.5" stroke-dasharray="4 5" opacity=".5"/>
          <circle cx="90" cy="80" r="12" stroke="#6a57d8" stroke-width="2.5" stroke-dasharray="4 5" opacity=".32"/>
          <g fill="#6a57d8">
            <ellipse cx="52" cy="54" rx="3" ry="2" opacity=".85"/>
            <ellipse cx="60" cy="60" rx="3" ry="2" opacity=".85"/>
            <ellipse cx="85" cy="77" rx="3" ry="2" opacity=".6"/>
            <ellipse cx="92" cy="83" rx="3" ry="2" opacity=".6"/>
          </g>
          <circle cx="114" cy="46" r="12" fill="#6a57d8" opacity=".8"/>
          <circle cx="110" cy="43" r="2" fill="#fff"/>
          <circle cx="119" cy="43" r="2" fill="#fff"/>
          <path d="M44 18H74M52 10H66" stroke="#6a57d8" stroke-width="3" stroke-linecap="round" opacity=".35"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Search game · Keyboard + touch</span>
        <span class="gh-title">Reverse Hide and Seek</span>
        <span class="gh-sub">The hiders are invisible. Follow the footstep puffs and catch all five in 60 seconds.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Hide and Seek</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--bike" href="{{ '/mountain-bike/' | relative_url }}" data-best="bike">
      <span class="gh-art" aria-hidden="true">
        <svg viewBox="0 0 160 120" fill="none">
          <circle cx="130" cy="24" r="12" fill="#1f8a70" opacity=".16"/>
          <path d="M8 102 44 46l18 26 12-16 36 46z" fill="#1f8a70" opacity=".13"/>
          <path d="M44 46l-6 9 5-2 4 5 5-6z" fill="#1f8a70" opacity=".3"/>
          <path d="M10 108c26-3 48-9 70-18 16-7 34-11 62-10" stroke="#1f8a70" stroke-width="3" stroke-linecap="round" opacity=".28"/>
          <g stroke="#1f8a70" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="58" cy="86" r="10" fill="#fff"/>
            <circle cx="96" cy="86" r="10" fill="#fff"/>
            <path d="M58 86l14-2 2-20h11l11 22"/>
            <path d="M72 84l10 2M85 64l-1 20M94 66l2 20"/>
            <path d="M63 62h11M92 61h9"/>
          </g>
          <circle cx="84" cy="43" r="5.6" fill="#1f8a70"/>
          <path d="M84 50c-5 3-8 7-11 12M85 52l6 8M83 51l-3-4" stroke="#1f8a70" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="gh-copy">
        <span class="gh-kicker">Downhill · Keyboard + touch</span>
        <span class="gh-title">Mountain Bike</span>
        <span class="gh-sub">Ride down Pine Ridge, hop rocks and logs, and reach base camp for a best time.</span>
        <span class="gh-best">Best: —</span>
      </span>
      <span class="gh-play"><span>Play Mountain Bike</span><span aria-hidden="true">→</span></span>
    </a>

  </div>
  </section>

  <p class="gh-note">In a hurry? On any page, type <kbd>↑</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> <kbd>←</kbd> <kbd>→</kbd> <kbd>B</kbd> <kbd>A</kbd> to open the quick game switcher.</p>
</div>

<script>
(function () {
  'use strict';
  var BEST = {
    snake: { key: 'snake.best.v1', fmt: function (n) { return n + ' pts'; } },
    g2048: { key: '2048.best.v1', fmt: function (n) { return n + ' points'; } },
    breakout: { key: 'breakout.best.v1', fmt: function (n) { return n + ' pts'; } },
    tictactoe: { key: 'tic-tac-toe.best.v1', fmt: function (n) { return n + (n === 1 ? ' win in a row' : ' wins in a row'); } },
    minesweeper: { key: 'minesweeper.best.v1', fmt: function (n) { return n.toFixed(1) + 's'; } },
    memory: { key: 'memory.best.v1', fmt: function (n) { return n + (n === 1 ? ' move' : ' moves'); } },
    skyhop: { key: 'sky-hop.best.v1', fmt: function (n) { return n + (n === 1 ? ' pipe' : ' pipes'); } },
    slidepuzzle: { key: 'slide-puzzle.best.v1', fmt: function (n) { return n + (n === 1 ? ' move' : ' moves'); } },
    sandcastle: { key: 'sandcastle.best.v1', fmt: function (n) { return n + (n === 1 ? ' night' : ' nights'); } },
    lava: { key: 'lava-office.best.v1', fmt: function (n) { return n.toFixed(1) + 's'; } },
    hideseek: { key: 'hide-and-seek.best.v1', fmt: function (n) { return n.toFixed(1) + 's'; } },
    bike: { key: 'mountain-bike.best.v1', fmt: function (n) { return n.toFixed(1) + 's'; } },
    shibuya: { key: 'forza.street.best.v1', fmt: function (n) { return Math.floor(n).toLocaleString('en-US') + ' pts'; } },
    csgo: { key: 'csgo.range.best.v1', json: true, fmt: function (n) { return n + ' pts'; } }
  };
  function read(cfg) {
    var raw;
    try { raw = localStorage.getItem(cfg.key); } catch (e) { return 0; }
    if (!raw) return 0;
    var v;
    if (cfg.json) {
      try { var obj = JSON.parse(raw); v = Number(obj && obj.best); } catch (e) { return 0; }
    } else {
      v = parseFloat(raw);
    }
    return isFinite(v) && v > 0 ? v : 0;
  }
  function refresh() {
    var cards = document.querySelectorAll('[data-best]');
    for (var i = 0; i < cards.length; i++) {
      var cfg = BEST[cards[i].getAttribute('data-best')];
      var el = cards[i].querySelector('.gh-best');
      if (!cfg || !el) continue;
      var v = read(cfg);
      el.textContent = 'Best: ' + (v > 0 ? cfg.fmt(v) : '—');
    }
  }
  refresh();
  window.addEventListener('pageshow', refresh);
})();
</script>
