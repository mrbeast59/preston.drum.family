---
layout: page
short_title: Instagram
title: Instagram
permalink: /instagram/
---

<style>
  .Page:has(.ig-hub) { width: 100%; max-width: 1280px; }
  .Page:has(.ig-hub) .Page-content { width: 100%; max-width: 1280px; }
  .ig-hub {
    --ih-bg: #0b0b10;
    --ih-ink: #f5f5f7;
    --ih-muted: #b6b6c0;
    --ih-soft: #80808c;
    --ih-line: #26262f;
    --ih-chip: #1e1e27;
    --ih-chip-hover: #2c2c37;
    --ih-grad: linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5);
    font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    color: var(--ih-ink);
    margin: 6px 0 44px;
    padding: 16px clamp(14px, 2.6vw, 24px) 28px;
    background: var(--ih-bg);
    border-radius: 16px;
    box-shadow: 0 14px 34px rgba(0, 0, 0, .18);
  }
  .ig-hub *,
  .ig-hub *::before,
  .ig-hub *::after { box-sizing: border-box; }
  .ig-hub [hidden] { display: none !important; }
  .ig-hub .ig-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .ig-hub .ig-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 16px;
    margin: 0 0 12px;
    padding: 0 0 12px;
    border-bottom: 1px solid var(--ih-line);
  }
  .ig-hub .ig-logo {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex: none;
    user-select: none;
  }
  .ig-hub .ig-logo-mark {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: var(--ih-grad);
  }
  .ig-hub .ig-logo-mark svg {
    display: block;
    width: 19px;
    height: 19px;
    fill: none;
    stroke: #ffffff;
    stroke-width: 2;
  }
  .ig-hub .ig-logo-text {
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -.035em;
    line-height: 1;
    background: var(--ih-grad);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .ig-hub .ig-switch {
    display: inline-flex;
    flex: none;
    gap: 4px;
    padding: 3px;
    background: #18181f;
    border: 1px solid #2d2d38;
    border-radius: 999px;
  }
  .ig-hub .ig-switch-link {
    display: inline-flex;
    align-items: center;
    height: 28px;
    padding: 0 12px;
    border-radius: 999px;
    color: var(--ih-ink);
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .ig-hub .ig-switch-link:hover { background: #2a2a35; }
  .ig-hub .ig-switch-link.is-active { background: var(--ih-grad); color: #ffffff; }
  .ig-hub .ig-switch-link:focus-visible { outline: 2px solid #e1306c; outline-offset: 2px; }
  .ig-hub .ig-search {
    display: flex;
    flex: 1 1 260px;
    max-width: 520px;
    margin-left: auto;
    min-width: 0;
  }
  .ig-hub .ig-search-input {
    flex: 1;
    min-width: 0;
    height: 40px;
    padding: 0 16px;
    border: 1px solid #2d2d38;
    border-right: 0;
    border-radius: 20px 0 0 20px;
    background: #14141b;
    color: var(--ih-ink);
    font: inherit;
    font-size: 15px;
    outline: none;
  }
  .ig-hub .ig-search-input::placeholder { color: #8a8a96; opacity: 1; }
  .ig-hub .ig-search-input:focus { border-color: #a333c8; }
  .ig-hub .ig-search-btn {
    flex: none;
    height: 40px;
    padding: 0 18px;
    border: 0;
    border-radius: 0 20px 20px 0;
    background: var(--ih-grad);
    color: #ffffff;
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
  }
  .ig-hub .ig-search-btn:hover { filter: brightness(1.1); }
  .ig-hub .ig-search-btn:focus-visible { outline: 2px solid #e1306c; outline-offset: 2px; }
  .ig-hub .ig-hint {
    margin: 0 0 4px;
    color: var(--ih-muted);
    font-size: 13px;
    line-height: 1.55;
  }
  .ig-hub .ig-hint b { color: var(--ih-ink); font-weight: 600; }
  .ig-hub .ig-status {
    margin: 0;
    color: var(--ih-muted);
    font-size: 13px;
    line-height: 1.55;
  }
  .ig-hub .ig-status:empty { display: none; }
  .ig-hub .ig-status a { color: #ff7aa8; font-weight: 600; text-decoration: none; }
  .ig-hub .ig-status a:hover { text-decoration: underline; }
  .ig-hub .ig-chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: 12px 0 22px;
  }
  .ig-hub .ig-chips-label {
    flex: none;
    margin-right: 2px;
    color: var(--ih-muted);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.3;
  }
  .ig-hub .ig-chip {
    flex: none;
    display: inline-flex;
    align-items: center;
    height: 34px;
    padding: 0 14px;
    border: 1px solid #2d2d38;
    border-radius: 999px;
    background: var(--ih-chip);
    color: var(--ih-ink);
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    transition: background .15s ease, border-color .15s ease;
  }
  .ig-hub .ig-chip:hover { background: var(--ih-chip-hover); border-color: #444454; }
  .ig-hub .ig-chip:focus-visible { outline: 2px solid #e1306c; outline-offset: 2px; }
  .ig-hub .ig-feed-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }
  .ig-hub .ig-heading {
    margin: 0;
    color: #ffffff;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -.01em;
    line-height: 1.2;
  }
  .ig-hub .ig-open,
  .ig-hub .ig-reel-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    height: 44px;
    padding: 0 16px;
    border: 1px solid #2d2d38;
    border-radius: 999px;
    background: #18181f;
    color: var(--ih-ink);
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
  }
  .ig-hub .ig-open:hover,
  .ig-hub .ig-reel-btn:hover { background: #272732; }
  .ig-hub .ig-open:focus-visible,
  .ig-hub .ig-reel-btn:focus-visible { outline: 2px solid #e1306c; outline-offset: 2px; }
  .ig-hub .ig-reel-btn:disabled { opacity: .4; cursor: default; }
  .ig-hub .ig-reel-btn:disabled:hover { background: #18181f; }
  .ig-hub .ig-feed-note {
    margin: 8px 0 16px;
    color: var(--ih-muted);
    font-size: 13px;
    line-height: 1.55;
  }
  .ig-hub .ig-reels-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  .ig-hub .ig-reels {
    position: relative;
    width: min(100%, 360px);
    aspect-ratio: 326 / 657;
    max-width: 100%;
    margin: 0 auto;
    overflow-x: hidden;
    overflow-y: auto;
    scroll-snap-type: y mandatory;
    -webkit-overflow-scrolling: touch;
    border: 1px solid #2d2d38;
    border-radius: 18px;
    background: #000000;
    scrollbar-width: none;
    outline: none;
  }
  .ig-hub .ig-reels::-webkit-scrollbar { display: none; }
  .ig-hub .ig-reels:focus-visible { box-shadow: 0 0 0 2px #e1306c; }
  .ig-hub .ig-reel {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    background: #000000;
  }
  .ig-hub .ig-reel:not(.has-frame)::before {
    content: "Loading video…";
    position: absolute;
    inset: 0 0 44px;
    display: grid;
    place-items: center;
    color: #80808c;
    font-size: 13px;
  }
  .ig-hub .ig-reel-frame {
    position: absolute;
    top: 0;
    left: 0;
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 326 / 613;
    border: 0;
    background: #000000;
  }
  .ig-hub .ig-reel-grip {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 44px;
    border-top: 1px solid #26262f;
    background: #12121a;
    color: #c9c9d2;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: .01em;
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    touch-action: pan-y;
  }
  .ig-hub .ig-reel-tap {
    display: none;
    position: absolute;
    top: 53.5%;
    left: 50%;
    z-index: 2;
    transform: translate(-50%, -50%);
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border: 1px solid rgba(255, 255, 255, .3);
    border-radius: 999px;
    background: rgba(11, 11, 16, .78);
    color: #ffffff;
    font-size: 13px;
    font-weight: 700;
    line-height: 1;
    white-space: nowrap;
    pointer-events: none;
    -webkit-user-select: none;
    user-select: none;
  }
  .ig-hub .ig-reel-tap::before {
    content: "";
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 5px 0 5px 9px;
    border-color: transparent transparent transparent #ffffff;
  }
  .ig-hub .ig-reel.is-active:not(.is-tapped) .ig-reel-tap { display: inline-flex; }
  .ig-hub .ig-reel-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 10px;
    width: 100%;
  }
  .ig-hub .ig-reel-count {
    min-width: 64px;
    color: var(--ih-muted);
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .ig-hub .ig-note {
    margin: 24px 0 0;
    color: var(--ih-soft);
    font-size: 12px;
    line-height: 1.6;
  }

  @media (max-width: 600px) {
    .ig-hub { padding: 14px 14px 24px; border-radius: 12px; }
    .ig-hub .ig-search { flex-basis: 100%; max-width: none; margin-left: 0; }
    .ig-hub .ig-chips {
      flex-wrap: nowrap;
      overflow-x: auto;
      margin: 12px -14px 20px;
      padding: 0 14px 4px;
      scrollbar-width: none;
    }
    .ig-hub .ig-chips::-webkit-scrollbar { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .ig-hub .ig-chip { transition: none; }
  }
</style>

<div class="ig-hub">
  <header class="ig-bar">
    <span class="ig-logo" aria-hidden="true">
      <span class="ig-logo-mark">
        <svg viewBox="0 0 24 24" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.2" fill="#ffffff" stroke="none"/></svg>
      </span>
      <span class="ig-logo-text">Instagram</span>
    </span>
    <nav class="ig-switch" aria-label="Choose a page">
      <a class="ig-switch-link" href="/entertainment/">YouTube</a>
      <a class="ig-switch-link is-active" href="/instagram/" aria-current="page">Instagram</a>
    </nav>
    <form class="ig-search" id="igForm" role="search">
      <label class="ig-sr" for="igInput">Instagram link, name, or search words</label>
      <input
        class="ig-search-input"
        id="igInput"
        name="q"
        type="search"
        placeholder="Instagram link or @name"
        autocomplete="off"
        spellcheck="false"
        enterkeyhint="search"
      >
      <button class="ig-search-btn" type="submit">Go</button>
    </form>
  </header>

  <p class="ig-hint">Scroll the videos below, or swipe the dark bar under a video on a phone, to move between reels. Tap a video to play it. Paste a reel or post link to add it to the top of the feed. Type <b>@name</b> to open a profile in a new tab. Type words to search on Instagram in a new tab.</p>
  <p class="ig-status" id="igStatus" role="status" aria-live="polite"></p>

  <div class="ig-chips" role="group" aria-label="Popular accounts">
    <span class="ig-chips-label">Accounts</span>
    <a class="ig-chip" href="https://www.instagram.com/mrbeast/" target="_blank" rel="noopener">MrBeast</a>
    <a class="ig-chip" href="https://www.instagram.com/nasa/" target="_blank" rel="noopener">NASA</a>
    <a class="ig-chip" href="https://www.instagram.com/natgeo/" target="_blank" rel="noopener">National Geographic</a>
    <a class="ig-chip" href="https://www.instagram.com/nfl/" target="_blank" rel="noopener">NFL</a>
    <a class="ig-chip" href="https://www.instagram.com/nba/" target="_blank" rel="noopener">NBA</a>
    <a class="ig-chip" href="https://www.instagram.com/disney/" target="_blank" rel="noopener">Disney</a>
    <a class="ig-chip" href="https://www.instagram.com/pixar/" target="_blank" rel="noopener">Pixar</a>
    <a class="ig-chip" href="https://www.instagram.com/espn/" target="_blank" rel="noopener">ESPN</a>
  </div>

  <div class="ig-chips" role="group" aria-label="Popular creators">
    <span class="ig-chips-label">Creators</span>
    <a class="ig-chip" href="https://www.instagram.com/zachking/" target="_blank" rel="noopener">Zach King</a>
    <a class="ig-chip" href="https://www.instagram.com/ishowspeed/" target="_blank" rel="noopener">IShowSpeed</a>
    <a class="ig-chip" href="https://www.instagram.com/pewdiepie/" target="_blank" rel="noopener">PewDiePie</a>
    <a class="ig-chip" href="https://www.instagram.com/stokestwins/" target="_blank" rel="noopener">Stokes Twins</a>
    <a class="ig-chip" href="https://www.instagram.com/kaicenat/" target="_blank" rel="noopener">Kai Cenat</a>
    <a class="ig-chip" href="https://www.instagram.com/brentrivera/" target="_blank" rel="noopener">Brent Rivera</a>
    <a class="ig-chip" href="https://www.instagram.com/alanchikinchow/" target="_blank" rel="noopener">Alan Chikin Chow</a>
    <a class="ig-chip" href="https://www.instagram.com/topperguild/" target="_blank" rel="noopener">Topper Guild</a>
    <a class="ig-chip" href="https://www.instagram.com/rebeccazamolo/" target="_blank" rel="noopener">Rebecca Zamolo</a>
    <a class="ig-chip" href="https://www.instagram.com/ryantrahan/" target="_blank" rel="noopener">Ryan Trahan</a>
    <a class="ig-chip" href="https://www.instagram.com/sssniperwolf/" target="_blank" rel="noopener">SSSniperWolf</a>
    <a class="ig-chip" href="https://www.instagram.com/unspeakable/" target="_blank" rel="noopener">Unspeakable</a>
    <a class="ig-chip" href="https://www.instagram.com/benazelart/" target="_blank" rel="noopener">Ben Azelart</a>
    <a class="ig-chip" href="https://www.instagram.com/jesser/" target="_blank" rel="noopener">Jesser</a>
    <a class="ig-chip" href="https://www.instagram.com/khaby00/" target="_blank" rel="noopener">Khaby Lame</a>
    <a class="ig-chip" href="https://www.instagram.com/markrober/" target="_blank" rel="noopener">Mark Rober</a>
    <a class="ig-chip" href="https://www.instagram.com/dudeperfect/" target="_blank" rel="noopener">Dude Perfect</a>
    <a class="ig-chip" href="https://www.instagram.com/airrack/" target="_blank" rel="noopener">Airrack</a>
    <a class="ig-chip" href="https://www.instagram.com/kurzgesagt/" target="_blank" rel="noopener">Kurzgesagt</a>
    <a class="ig-chip" href="https://www.instagram.com/sidemen/" target="_blank" rel="noopener">Sidemen</a>
    <a class="ig-chip" href="https://www.instagram.com/ksi/" target="_blank" rel="noopener">KSI</a>
    <a class="ig-chip" href="https://www.instagram.com/loganpaul/" target="_blank" rel="noopener">Logan Paul</a>
    <a class="ig-chip" href="https://www.instagram.com/mrwhosetheboss/" target="_blank" rel="noopener">Mrwhosetheboss</a>
    <a class="ig-chip" href="https://www.instagram.com/mkbhd/" target="_blank" rel="noopener">Marques Brownlee</a>
    <a class="ig-chip" href="https://www.instagram.com/veritasium/" target="_blank" rel="noopener">Veritasium</a>
    <a class="ig-chip" href="https://www.instagram.com/dreamwastaken/" target="_blank" rel="noopener">Dream</a>
    <a class="ig-chip" href="https://www.instagram.com/jacksepticeye/" target="_blank" rel="noopener">Jacksepticeye</a>
    <a class="ig-chip" href="https://www.instagram.com/dantdm/" target="_blank" rel="noopener">DanTDM</a>
    <a class="ig-chip" href="https://www.instagram.com/dhar.mann/" target="_blank" rel="noopener">Dhar Mann</a>
    <a class="ig-chip" href="https://www.instagram.com/aphmau_/" target="_blank" rel="noopener">Aphmau</a>
    <a class="ig-chip" href="https://www.instagram.com/prestonplayz/" target="_blank" rel="noopener">PrestonPlayz</a>
    <a class="ig-chip" href="https://www.instagram.com/lachlan/" target="_blank" rel="noopener">Lachlan</a>
    <a class="ig-chip" href="https://www.instagram.com/ninja/" target="_blank" rel="noopener">Ninja</a>
    <a class="ig-chip" href="https://www.instagram.com/tommyinnit/" target="_blank" rel="noopener">TommyInnit</a>
    <a class="ig-chip" href="https://www.instagram.com/kreekcraft/" target="_blank" rel="noopener">KreekCraft</a>
    <a class="ig-chip" href="https://www.instagram.com/daviddobrik/" target="_blank" rel="noopener">David Dobrik</a>
    <a class="ig-chip" href="https://www.instagram.com/jakepaul/" target="_blank" rel="noopener">Jake Paul</a>
    <a class="ig-chip" href="https://www.instagram.com/theodd1sout/" target="_blank" rel="noopener">TheOdd1sOut</a>
    <a class="ig-chip" href="https://www.instagram.com/dailydoseofinternet/" target="_blank" rel="noopener">Daily Dose Of Internet</a>
    <a class="ig-chip" href="https://www.instagram.com/linustech/" target="_blank" rel="noopener">Linus Tech Tips</a>
    <a class="ig-chip" href="https://www.instagram.com/jelly/" target="_blank" rel="noopener">Jelly</a>
    <a class="ig-chip" href="https://www.instagram.com/fgteev/" target="_blank" rel="noopener">FGTeeV</a>
    <a class="ig-chip" href="https://www.instagram.com/ssundeeyt/" target="_blank" rel="noopener">SSundee</a>
    <a class="ig-chip" href="https://www.instagram.com/ryansworld/" target="_blank" rel="noopener">Ryan's World</a>
    <a class="ig-chip" href="https://www.instagram.com/kidsdianashow/" target="_blank" rel="noopener">Kids Diana Show</a>
    <a class="ig-chip" href="https://www.instagram.com/likenastya/" target="_blank" rel="noopener">Like Nastya</a>
    <a class="ig-chip" href="https://www.instagram.com/cocomelon/" target="_blank" rel="noopener">Cocomelon</a>
    <a class="ig-chip" href="https://www.instagram.com/bellapoarch/" target="_blank" rel="noopener">Bella Poarch</a>
    <a class="ig-chip" href="https://www.instagram.com/charlidamelio/" target="_blank" rel="noopener">Charli D'Amelio</a>
    <a class="ig-chip" href="https://www.instagram.com/addisonraee/" target="_blank" rel="noopener">Addison Rae</a>
    <a class="ig-chip" href="https://www.instagram.com/alanbecker/" target="_blank" rel="noopener">Alan Becker</a>
    <a class="ig-chip" href="https://www.instagram.com/jidion_/" target="_blank" rel="noopener">JiDion</a>
    <a class="ig-chip" href="https://www.instagram.com/kaneljoseph/" target="_blank" rel="noopener">Kanel Joseph</a>
    <a class="ig-chip" href="https://www.instagram.com/joe.bartolozzi/" target="_blank" rel="noopener">Joe Bart</a>
    <a class="ig-chip" href="https://www.instagram.com/familyfriendly/" target="_blank" rel="noopener">Family Friendly</a>
    <a class="ig-chip" href="https://www.instagram.com/realpatrickthomas/" target="_blank" rel="noopener">Patty Mayo</a>
  </div>

  <section class="ig-feed" id="igFeed" aria-labelledby="igFeedTitle">
    <div class="ig-feed-head">
      <h2 class="ig-heading" id="igFeedTitle">Reels to scroll</h2>
      <a class="ig-open" href="https://www.instagram.com/" target="_blank" rel="noopener">Open Instagram <span aria-hidden="true">↗</span></a>
    </div>
    <p class="ig-feed-note">Scroll with a mouse, or swipe the dark bar at the bottom of each video on a phone, to move to the next video. You can also use the Previous and Next buttons. Instagram does not let this page start a video by itself, so tap a video to play it. Only the video on screen and the next one load, so a video stops when you scroll away.</p>
    <div class="ig-reels-wrap">
      <div class="ig-reels" id="igReels" tabindex="0" role="region" aria-label="Instagram reels and posts. Scroll up or down for the next video.">
        <article class="ig-reel" data-ig-code="Dgw7LLTNfj8" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgolulTxV3F" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DYIpXm2zMvD" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DfU1-9nhdfK" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgqYf0PhKf_" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DcmaPYJBIdQ" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg7n0-ThzL6" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgDFf6dpMHs" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhI7pKoi5CO" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgaJUJqpFF9" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhGizBqSpRB" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DaBl5BoDr46" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Da-1cUJtMsv" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgixqmPNxIZ" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgaiODlihF3" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg0szTZzCN9" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhGDm7TTrcO" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Df_ev-OB6se" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgDFB0gDcvV" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Df5ErgYMwxM" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DbNthenAGsF" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DaxzP84s5Rg" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="De1qD8BIi0m" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DewWx88x2Ld" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DZA5XnOgLKg" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DXHkB9HjBg1" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DanwZGJo6Hf" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Db80FN-Bawz" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dd9jv8DFSfZ" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgqiBrUhvHO" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Df3w-T3zzEQ" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DWrOPmnAPeZ" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dc_HdnIuNll" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg-4c7tpKFK" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dekp36sPc5A" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg0P5BAtBoN" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="De43QxXIUy4" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DX9VwJENxHw" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dgx1HFnBFfd" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhBhavpImk5" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dgi2CQsvo-K" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DXuptVrRIO1" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhKz7ZDp5MC" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgpzwayhlKu" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DfShxG-vSuQ" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhGyoEoMTOP" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhFtEwgBp6h" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DaTWh3KoaTK" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhG0YNGx1Gl" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhB83bnR44v" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DeNrT9WOLJ2" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgshSNRulGu" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg5qpysAhFc" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhEoN8qg0Lf" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg0iHhQK_Q9" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg9JAcch-b6" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DghAq11BnfN" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhGLsffNIzb" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhIp6wutaUo" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhJw0u7sYhU" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dfa5-jix5gw" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgdjEG8AsFj" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhMJBfEg8eD" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhN-nHuCEYv" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DgYOPwaA-Ew" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DggJ6HXJodo" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dg0xLD8pGNF" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DhLtxlcoioS" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="DeE0VYSFMHJ" data-ig-kind="reel"></article>
        <article class="ig-reel" data-ig-code="Dd9nPU7Azb6" data-ig-kind="reel"></article>
      </div>
      <div class="ig-reel-controls">
        <button class="ig-reel-btn" id="igReelPrev" type="button"><span aria-hidden="true">↑</span> Previous</button>
        <span class="ig-reel-count" id="igReelCount" aria-live="polite">1 / 70</span>
        <button class="ig-reel-btn" id="igReelNext" type="button">Next <span aria-hidden="true">↓</span></button>
        <a class="ig-open" id="igReelOpen" href="https://www.instagram.com/reel/Dgw7LLTNfj8/" target="_blank" rel="noopener">Open on Instagram <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>

  <p class="ig-note">Videos load from instagram.com in a scrolling frame. Instagram does not let this page play reels in its own look or search for them, so the videos are the public Instagram player inside the frame, and profile links and search open on Instagram in a new tab. Private posts, private accounts, and some posts that need a sign-in may not show. The videos above are public examples and may change or be removed.</p>
</div>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const form = $('igForm');
  const input = $('igInput');
  const statusEl = $('igStatus');
  const reelsEl = $('igReels');
  const prevBtn = $('igReelPrev');
  const nextBtn = $('igReelNext');
  const countEl = $('igReelCount');
  const openEl = $('igReelOpen');
  const IG_CODE = /^[A-Za-z0-9_-]{5,20}$/;
  const IG_BASE = 'https://www.instagram.com/';

  let slides = Array.from(reelsEl.querySelectorAll('.ig-reel'));
  let activeIndex = 0;
  let scrollTimer = 0;
  let ignoreScrollUntil = 0;

  function kindOf(slide) {
    return slide && slide.dataset.igKind === 'p' ? 'p' : 'reel';
  }

  function makeGrip() {
    const grip = document.createElement('div');
    grip.className = 'ig-reel-grip';
    grip.setAttribute('aria-hidden', 'true');
    grip.textContent = '↕ Swipe here to scroll';
    return grip;
  }

  function makeTap() {
    const tap = document.createElement('span');
    tap.className = 'ig-reel-tap';
    tap.setAttribute('aria-hidden', 'true');
    tap.textContent = 'Tap to play';
    return tap;
  }

  function dressSlide(slide) {
    slide.append(makeGrip());
    if (kindOf(slide) === 'reel') slide.append(makeTap());
  }
  slides.forEach(dressSlide);

  function setStatus(text, href) {
    statusEl.replaceChildren();
    statusEl.append(text);
    if (href) {
      const link = document.createElement('a');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = ' Open on Instagram ↗';
      statusEl.append(link);
    }
  }

  function parseInstaLink(text) {
    const value = text.trim();
    if (!/instagram\.com|instagr\.am/i.test(value)) return null;
    let url;
    try {
      url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    } catch (error) {
      return null;
    }
    const host = url.hostname.replace(/^(www|m)\./i, '').toLowerCase();
    if (host !== 'instagram.com' && host !== 'instagr.am') return null;
    const post = url.pathname.match(/^\/(?:[^/]+\/)?(p|reel|reels|tv)\/([^/?#]+)/);
    if (post && IG_CODE.test(post[2])) {
      const kind = post[1] === 'reel' || post[1] === 'reels' ? 'reel' : 'p';
      return { type: 'post', kind: kind, code: post[2] };
    }
    const username = url.pathname.match(/^\/([A-Za-z0-9_.]{1,30})\/?$/);
    if (username && !/^(p|reel|reels|tv|stories|explore|accounts|direct|about)$/i.test(username[1])) {
      return { type: 'profile', username: username[1] };
    }
    return { type: 'open', href: url.href };
  }

  function slideHeight() {
    return reelsEl.clientHeight || 1;
  }

  function updateControls() {
    countEl.textContent = (activeIndex + 1) + ' / ' + slides.length;
    prevBtn.disabled = activeIndex <= 0;
    nextBtn.disabled = activeIndex >= slides.length - 1;
    const slide = slides[activeIndex];
    if (slide) openEl.href = IG_BASE + kindOf(slide) + '/' + slide.dataset.igCode + '/';
  }

  function render(prevIndex) {
    updateControls();
    slides.forEach((slide, index) => {
      const kind = kindOf(slide);
      const near = index === activeIndex || index === activeIndex + 1;
      const stale = index === prevIndex && index !== activeIndex;
      let frame = slide.querySelector('iframe.ig-reel-frame');
      if (frame && (!near || stale)) {
        frame.remove();
        frame = null;
      }
      if (!frame && near) {
        frame = document.createElement('iframe');
        frame.className = 'ig-reel-frame';
        frame.src = IG_BASE + kind + '/' + slide.dataset.igCode + '/embed/';
        frame.title = 'Instagram ' + (kind === 'reel' ? 'reel' : 'post') + ' ' + (index + 1) + ' of ' + slides.length;
        frame.setAttribute('scrolling', 'no');
        frame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; clipboard-write');
        frame.setAttribute('allowfullscreen', '');
        slide.append(frame);
      }
      if (!frame) slide.classList.remove('is-tapped');
      slide.classList.toggle('is-active', index === activeIndex);
      slide.classList.toggle('has-frame', !!frame);
    });
  }

  window.addEventListener('blur', () => {
    const slide = slides[activeIndex];
    const frame = slide && slide.querySelector('iframe.ig-reel-frame');
    if (!frame) return;
    window.setTimeout(() => {
      if (document.activeElement === frame) slide.classList.add('is-tapped');
    }, 0);
  });

  function setActive(index, scroll) {
    const prev = activeIndex;
    activeIndex = Math.max(0, Math.min(slides.length - 1, index));
    if (scroll) {
      ignoreScrollUntil = Date.now() + 700;
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      reelsEl.scrollTo({ top: activeIndex * slideHeight(), behavior: reduce ? 'auto' : 'smooth' });
    }
    render(prev);
  }

  function readPosition() {
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(reelsEl.scrollTop / slideHeight())));
    if (index !== activeIndex) {
      const prev = activeIndex;
      activeIndex = index;
      render(prev);
    }
  }

  reelsEl.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);
    const wait = Math.max(90, ignoreScrollUntil - Date.now() + 30);
    scrollTimer = window.setTimeout(readPosition, wait);
  }, { passive: true });

  reelsEl.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'ArrowDown' || key === 'ArrowRight' || key === 'PageDown') {
      event.preventDefault();
      setActive(activeIndex + 1, true);
    } else if (key === 'ArrowUp' || key === 'ArrowLeft' || key === 'PageUp') {
      event.preventDefault();
      setActive(activeIndex - 1, true);
    } else if (key === 'Home') {
      event.preventDefault();
      setActive(0, true);
    } else if (key === 'End') {
      event.preventDefault();
      setActive(slides.length - 1, true);
    }
  });

  prevBtn.addEventListener('click', () => setActive(activeIndex - 1, true));
  nextBtn.addEventListener('click', () => setActive(activeIndex + 1, true));

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => setActive(activeIndex, true), 150);
  });

  function showPost(kind, code) {
    const href = IG_BASE + kind + '/' + code + '/';
    let slide = slides.find((item) => item.dataset.igCode === code);
    if (slide) {
      setActive(slides.indexOf(slide), true);
    } else {
      slide = document.createElement('article');
      slide.className = 'ig-reel';
      slide.dataset.igCode = code;
      slide.dataset.igKind = kind;
      dressSlide(slide);
      const prev = activeIndex + 1;
      reelsEl.prepend(slide);
      slides.unshift(slide);
      reelsEl.scrollTop = 0;
      activeIndex = 0;
      render(prev);
    }
    setStatus('Showing this ' + (kind === 'reel' ? 'reel' : 'post') + ' in the reels feed below.', href);
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reelsEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      input.focus();
      return;
    }
    const link = parseInstaLink(value);
    if (link && link.type === 'post') {
      showPost(link.kind, link.code);
      return;
    }
    if (link && link.type === 'profile') {
      const href = IG_BASE + encodeURIComponent(link.username) + '/';
      window.open(href, '_blank', 'noopener');
      setStatus('Opened this profile on Instagram in a new tab.', href);
      return;
    }
    if (link && link.type === 'open') {
      window.open(link.href, '_blank', 'noopener');
      setStatus('Opened this link on Instagram in a new tab.', link.href);
      return;
    }
    const handle = value.replace(/^@/, '');
    if (value.charAt(0) === '@' && /^[A-Za-z0-9_.]{1,30}$/.test(handle)) {
      const href = IG_BASE + encodeURIComponent(handle) + '/';
      window.open(href, '_blank', 'noopener');
      setStatus('Opened @' + handle + ' on Instagram in a new tab.', href);
      return;
    }
    const searchHref = 'https://www.instagram.com/explore/search/keyword/?q=' + encodeURIComponent(value);
    window.open(searchHref, '_blank', 'noopener');
    setStatus('Instagram does not let this page search. Instagram search opened in a new tab.', searchHref);
  });

  render(-1);
})();
</script>
