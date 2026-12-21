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
  .games-hub .gh-card--beatwake { --gh-accent: #6f57e8; --gh-tint: #f0edff; }
  .games-hub .gh-card--aero     { --gh-accent: #1f9bd3; --gh-tint: #e7f5fc; }
  .games-hub .gh-card--shibuya  { --gh-accent: #df3f76; --gh-tint: #fdebf2; }
  .games-hub .gh-card--nippon   { --gh-accent: #d4552f; --gh-tint: #fdf0ea; }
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
    .games-hub .gh-art { height: 124px; }
  }
  @media (prefers-color-scheme: dark) {
    .games-hub .gh-lead { color: #aab5bb; }
    .games-hub .gh-lead b { color: #f0f4f5; }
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
  <p class="gh-lead"><b>Six games, built from scratch.</b> Pick a card to play. No accounts, no downloads, no installs — just the browser.</p>

  <p class="gh-devices"><b>Desktop only:</b> Aero Strike, Shibuya Street Run, Nippon Open Road and CSGO need a keyboard. They are blocked on phones and tablets, with a warning that says why. Chess and Beatwake also play with touch.</p>

  <div class="gh-grid">

    <a class="gh-card gh-card--csgo" href="{{ '/csgo/' | relative_url }}">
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
      </span>
      <span class="gh-play"><span>Play CSGO</span><span aria-hidden="true">→</span></span>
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
      </span>
      <span class="gh-play"><span>Play Aero Strike</span><span aria-hidden="true">→</span></span>
    </a>

    <a class="gh-card gh-card--shibuya" href="{{ '/pages/free-drive/' | relative_url }}">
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
      </span>
      <span class="gh-play"><span>Play Nippon</span><span aria-hidden="true">→</span></span>
    </a>

  </div>

  <p class="gh-note">In a hurry? On any page, type <kbd>↑</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> <kbd>←</kbd> <kbd>→</kbd> <kbd>B</kbd> <kbd>A</kbd> to open the quick game switcher.</p>
</div>
