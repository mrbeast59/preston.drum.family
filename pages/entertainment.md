---
layout: page
short_title: Entertainments
title: Entertainment
permalink: /entertainment/
---

<style>
  .Page:has(.ent-hub) { width: 100%; max-width: 1280px; }
  .Page:has(.ent-hub) .Page-content { width: 100%; max-width: 1280px; }
  .ent-hub {
    --eh-bg: #0f0f0f;
    --eh-ink: #f1f1f1;
    --eh-muted: #aaaaaa;
    --eh-soft: #717171;
    --eh-line: #272727;
    --eh-card: #1f1f1f;
    --eh-chip: #272727;
    --eh-link: #3ea6ff;
    --eh-red: #ff0000;
    font-family: "Roboto", "Segoe UI", Arial, sans-serif;
    color: var(--eh-ink);
    margin: 6px 0 44px;
    padding: 16px clamp(14px, 2.6vw, 24px) 28px;
    background: var(--eh-bg);
    border-radius: 16px;
    box-shadow: 0 14px 34px rgba(0, 0, 0, .18);
  }
  .ent-hub *,
  .ent-hub *::before,
  .ent-hub *::after { box-sizing: border-box; }
  .ent-hub [hidden] { display: none !important; }
  .ent-hub .ent-sr {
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

  .ent-hub .ent-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 20px;
    margin: 0 0 14px;
    padding: 0 0 12px;
    border-bottom: 1px solid var(--eh-line);
  }
  .ent-hub .ent-logo {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex: none;
    user-select: none;
  }
  .ent-hub .ent-logo-mark {
    display: grid;
    place-items: center;
    width: 34px;
    height: 24px;
    background: var(--eh-red);
    border-radius: 6px;
  }
  .ent-hub .ent-logo-mark svg { display: block; width: 15px; height: 15px; fill: #ffffff; }
  .ent-hub .ent-logo-text {
    color: #ffffff;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -.055em;
    line-height: 1;
  }
  .ent-hub .ent-search {
    display: flex;
    flex: 1 1 300px;
    max-width: 560px;
    margin-left: auto;
    min-width: 0;
  }
  .ent-hub .ent-search-input {
    flex: 1;
    min-width: 0;
    height: 40px;
    padding: 0 16px;
    border: 1px solid #303030;
    border-right: 0;
    border-radius: 20px 0 0 20px;
    background: #121212;
    color: var(--eh-ink);
    font: inherit;
    font-size: 15px;
    outline: none;
  }
  .ent-hub .ent-search-input::placeholder { color: #888888; opacity: 1; }
  .ent-hub .ent-search-input:focus { border-color: #1c62b9; }
  .ent-hub .ent-search-btn {
    flex: none;
    display: grid;
    place-items: center;
    width: 64px;
    height: 40px;
    padding: 0;
    border: 1px solid #303030;
    border-radius: 0 20px 20px 0;
    background: #222222;
    color: var(--eh-ink);
    cursor: pointer;
  }
  .ent-hub .ent-search-btn:hover { background: #303030; }
  .ent-hub .ent-search-btn:focus-within,
  .ent-hub .ent-search-input:focus + .ent-search-btn { border-color: #1c62b9; }
  .ent-hub .ent-search-btn:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }
  .ent-hub .ent-search-btn:disabled { opacity: .6; cursor: wait; }
  .ent-hub .ent-search-btn svg { display: block; width: 20px; height: 20px; fill: currentColor; }
  .ent-hub .ent-page-switch {
    display: inline-flex;
    flex: none;
    gap: 4px;
    padding: 3px;
    background: #1f1f1f;
    border: 1px solid #303030;
    border-radius: 999px;
  }
  .ent-hub .ent-page-link {
    display: inline-flex;
    align-items: center;
    height: 28px;
    padding: 0 12px;
    border-radius: 999px;
    color: var(--eh-ink);
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .ent-hub .ent-page-link:hover { background: #303030; }
  .ent-hub .ent-page-link.is-active { background: #f1f1f1; color: #0f0f0f; }
  .ent-hub .ent-page-link.is-active:hover { background: #f1f1f1; }
  .ent-hub .ent-page-link:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }

  .ent-hub .ent-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 10px;
  }
  .ent-hub .ent-creator-chips { align-items: center; margin: 0 0 20px; }
  .ent-hub .ent-chips-label {
    flex: none;
    margin-right: 2px;
    color: var(--eh-muted);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.3;
  }
  .ent-hub .ent-chip {
    flex: none;
    padding: 8px 12px;
    border: 0;
    border-radius: 8px;
    background: var(--eh-chip);
    color: var(--eh-ink);
    cursor: pointer;
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
    white-space: nowrap;
    transition: background .15s ease, color .15s ease;
  }
  .ent-hub .ent-chip:hover { background: #3f3f3f; }
  .ent-hub .ent-chip:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }
  .ent-hub .ent-chip[aria-pressed="true"] { background: #f1f1f1; color: #0f0f0f; }
  .ent-hub .ent-chip[aria-pressed="true"]:hover { background: #d9d9d9; }

  .ent-hub .ent-featured {
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
    gap: 20px;
    align-items: start;
    margin: 0 0 26px;
    padding: 0 0 22px;
    border-bottom: 1px solid var(--eh-line);
    scroll-margin-top: 16px;
  }
  .ent-hub .ent-featured-copy {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    min-width: 0;
    padding: 2px 0;
  }
  .ent-hub .ent-kicker {
    color: var(--eh-muted);
    font-size: 12px;
    font-weight: 600;
    line-height: 1.4;
  }
  .ent-hub .ent-featured-title {
    margin: 0;
    color: var(--eh-ink);
    font-family: inherit;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.3;
    text-transform: none;
    overflow-wrap: anywhere;
  }
  .ent-hub .ent-meta {
    margin: 0;
    color: var(--eh-muted);
    font-size: 13px;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }
  .ent-hub .ent-featured .ent-desc { margin: 4px 0 8px; }
  .ent-hub .ent-desc {
    margin: 0;
    color: var(--eh-muted);
    font-size: 13px;
    line-height: 1.55;
  }

  .ent-hub .ent-player {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    background: #000000;
    border-radius: 12px;
  }
  .ent-hub .ent-player lite-youtube {
    display: block;
    width: 100%;
    max-width: none;
    border-radius: 0;
  }
  .ent-hub .ent-player iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }

  .ent-hub a.ent-watch:link,
  .ent-hub a.ent-watch:visited {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin: 4px 0 0;
    padding: 9px 14px;
    border-radius: 18px;
    background: #272727;
    color: var(--eh-ink);
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
  }
  .ent-hub a.ent-watch:hover,
  .ent-hub a.ent-watch:focus-visible { background: #3f3f3f; color: #ffffff; text-decoration: none; }
  .ent-hub a.ent-watch:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }

  .ent-hub .ent-results { margin: 0 0 28px; scroll-margin-top: 16px; }
  .ent-hub .ent-results-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin: 0 0 8px;
  }
  .ent-hub .ent-results-head .ent-heading { margin: 0; overflow-wrap: anywhere; }
  .ent-hub .ent-clear {
    flex: none;
    padding: 6px 12px;
    border: 1px solid #303030;
    border-radius: 18px;
    background: transparent;
    color: var(--eh-muted);
    cursor: pointer;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
  }
  .ent-hub .ent-clear:hover { background: #272727; color: var(--eh-ink); }
  .ent-hub .ent-clear:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }
  .ent-hub .ent-results-status { margin: 0 0 16px; color: var(--eh-muted); font-size: 13px; line-height: 1.5; }
  .ent-hub .ent-more-wrap { margin: 22px 0 0; text-align: center; }
  .ent-hub .ent-more {
    padding: 10px 18px;
    border: 0;
    border-radius: 18px;
    background: #272727;
    color: var(--eh-ink);
    cursor: pointer;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.3;
  }
  .ent-hub .ent-more:hover { background: #3f3f3f; }
  .ent-hub .ent-more:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }
  .ent-hub .ent-more:disabled { opacity: .6; cursor: wait; }
  .ent-hub .ent-more-msg { margin: 10px 0 0; color: var(--eh-muted); font-size: 12px; line-height: 1.5; }
  .ent-hub .ent-more-msg:empty { display: none; }
  .ent-hub a.ent-results-link:link,
  .ent-hub a.ent-results-link:visited { color: var(--eh-link); font-weight: 600; text-decoration: none; }
  .ent-hub a.ent-results-link:hover { color: #65b8ff; text-decoration: underline; }
  .ent-hub a.ent-results-link:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }

  .ent-hub .ent-home { margin: 0; }
  .ent-hub .ent-feed { margin: 0 0 28px; }
  .ent-hub .ent-feed-status { margin: 0 0 16px; color: var(--eh-muted); font-size: 13px; line-height: 1.5; }

  .ent-hub .ent-heading {
    margin: 0 0 14px;
    color: var(--eh-ink);
    font-family: inherit;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.25;
    text-transform: none;
  }
  .ent-hub .ent-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px 16px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .ent-hub .ent-grid:empty { display: none; }

  .ent-hub .ent-result {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--eh-ink);
    appearance: none;
    text-align: left;
    font: inherit;
    cursor: pointer;
  }
  .ent-hub .ent-result:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 4px; border-radius: 14px; }
  .ent-hub .ent-thumb {
    position: relative;
    display: block;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    background: #000000;
    border-radius: 12px;
  }
  .ent-hub .ent-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .2s ease; }
  .ent-hub .ent-result:hover .ent-thumb img,
  .ent-hub .ent-result:focus-visible .ent-thumb img { transform: scale(1.03); }
  .ent-hub .ent-duration {
    position: absolute;
    right: 6px;
    bottom: 6px;
    padding: 2px 5px;
    border-radius: 4px;
    background: rgba(0, 0, 0, .82);
    color: #ffffff;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.4;
  }
  .ent-hub .ent-info { display: flex; align-items: flex-start; gap: 10px; width: 100%; }
  .ent-hub .ent-avatar {
    flex: none;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #c42432;
    color: #ffffff;
    font-size: 14px;
    font-weight: 700;
    line-height: 1;
  }
  .ent-hub .ent-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
  .ent-hub .ent-title {
    display: -webkit-box;
    overflow: hidden;
    margin: 0;
    color: var(--eh-ink);
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0;
    line-height: 1.35;
    text-transform: none;
    overflow-wrap: anywhere;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  .ent-hub .ent-result .ent-meta {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
  }

  .ent-hub .ent-card-item { position: relative; }
  .ent-hub .ent-fav {
    position: absolute;
    top: 6px;
    right: 6px;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, .78);
    color: #ffffff;
    cursor: pointer;
    font: inherit;
    font-size: 17px;
    line-height: 1;
  }
  .ent-hub .ent-fav:hover { background: rgba(0, 0, 0, .95); }
  .ent-hub .ent-fav:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }
  .ent-hub .ent-fav[aria-pressed="true"] { background: var(--eh-red); }
  .ent-hub .ent-fav[aria-pressed="true"]:hover { background: #cc0000; }

  .ent-hub .ent-favorites {
    margin: 30px 0 0;
    padding-top: 22px;
    border-top: 1px solid var(--eh-line);
  }
  .ent-hub .ent-fav-empty { margin: 0; color: var(--eh-muted); font-size: 13px; line-height: 1.55; }
  .ent-hub .ent-fav-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .ent-hub .ent-fav-list:empty { display: none; }
  .ent-hub .ent-fav-item {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 9px 12px;
    background: var(--eh-card);
    border: 1px solid #303030;
    border-radius: 10px;
  }
  .ent-hub .ent-fav-name {
    flex: 1;
    min-width: 0;
    color: var(--eh-ink);
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .ent-hub .ent-fav-btn {
    flex: none;
    padding: 5px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    cursor: pointer;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.4;
    white-space: nowrap;
  }
  .ent-hub .ent-fav-see { color: var(--eh-link); }
  .ent-hub .ent-fav-see:hover { color: #65b8ff; text-decoration: underline; }
  .ent-hub .ent-fav-remove { color: var(--eh-muted); }
  .ent-hub .ent-fav-remove:hover { color: var(--eh-ink); text-decoration: underline; }
  .ent-hub .ent-fav-btn:focus-visible { outline: 2px solid var(--eh-link); outline-offset: 2px; }

  .ent-hub .ent-note {
    margin: 22px 0 0;
    color: var(--eh-soft);
    font-size: 12px;
    line-height: 1.6;
  }

  @media (max-width: 980px) {
    .ent-hub .ent-featured { grid-template-columns: 1fr; gap: 14px; }
  }
  @media (max-width: 820px) {
    .ent-hub .ent-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .ent-hub .ent-fav-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 600px) {
    .ent-hub { padding: 14px 14px 24px; border-radius: 12px; }
    .ent-hub .ent-search { flex-basis: 100%; max-width: none; margin-left: 0; }
    .ent-hub .ent-grid { grid-template-columns: 1fr; gap: 20px; }
    .ent-hub .ent-fav-list { grid-template-columns: 1fr; }
    .ent-hub .ent-chips {
      flex-wrap: nowrap;
      overflow-x: auto;
      margin: 0 -14px 10px;
      padding: 0 14px 4px;
      scrollbar-width: none;
    }
    .ent-hub .ent-creator-chips { margin-bottom: 18px; }
    .ent-hub .ent-chips::-webkit-scrollbar { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .ent-hub .ent-chip,
    .ent-hub .ent-thumb img { transition: none; }
    .ent-hub .ent-result:hover .ent-thumb img,
    .ent-hub .ent-result:focus-visible .ent-thumb img { transform: none; }
  }
</style>

<div class="ent-hub">
  <header class="ent-bar">
    <span class="ent-logo" aria-hidden="true">
      <span class="ent-logo-mark"><svg viewBox="0 0 24 24" focusable="false"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="ent-logo-text">YouTube</span>
    </span>
    <nav class="ent-page-switch" aria-label="Choose a page">
      <a class="ent-page-link is-active" href="/entertainment/" aria-current="page">YouTube</a>
      <a class="ent-page-link" href="/instagram/">Instagram</a>
    </nav>
    <form class="ent-search" id="entSearchForm" role="search">
      <label class="ent-sr" for="entSearchInput">Search YouTube</label>
      <input
        class="ent-search-input"
        id="entSearchInput"
        name="q"
        type="search"
        placeholder="Search"
        autocomplete="off"
        spellcheck="false"
        enterkeyhint="search"
      >
      <button class="ent-search-btn" id="entSearchBtn" type="submit" aria-label="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
    </form>
  </header>

  <div class="ent-chips" role="group" aria-label="Quick topics">
    <button class="ent-chip" type="button" data-topic="Music" aria-pressed="false">Music</button>
    <button class="ent-chip" type="button" data-topic="Gaming" aria-pressed="false">Gaming</button>
    <button class="ent-chip" type="button" data-topic="Science" aria-pressed="false">Science</button>
    <button class="ent-chip" type="button" data-topic="Comedy" aria-pressed="false">Comedy</button>
    <button class="ent-chip" type="button" data-topic="Prank videos" aria-pressed="false">Prank videos</button>
    <button class="ent-chip" type="button" data-topic="Movies" aria-pressed="false">Movies</button>
    <button class="ent-chip" type="button" data-topic="Sports" aria-pressed="false">Sports</button>
    <button class="ent-chip" type="button" data-topic="Cooking" aria-pressed="false">Cooking</button>
    <button class="ent-chip" type="button" data-topic="Learning" aria-pressed="false">Learning</button>
  </div>

  <div class="ent-chips ent-creator-chips" role="group" aria-label="Creator shortcuts">
    <span class="ent-chips-label">Creators</span>
    <button class="ent-chip" type="button" data-topic="Kanel Joseph" data-creator="Kanel Joseph" data-channel="UCpn_ODet9knMmEj5DB0_KnQ" aria-pressed="false">Kanel Joseph</button>
    <button class="ent-chip" type="button" data-topic="Mr Eugene" data-creator="Eugene DingleBerry" data-channel="UCY4xpHkk6y-cBmdjWzwPANg" aria-pressed="false">Mr Eugene</button>
    <button class="ent-chip" type="button" data-topic="Kanel Jr" data-creator="Kanel Jr" data-channel="UC20jNzrpIYyT2ZUrtVaBkbA" aria-pressed="false">Kanel Jr</button>
    <button class="ent-chip" type="button" data-topic="Kanel Burner" data-creator="Kanel Burner" data-channel="UCS9nS3wUIPqPIDKwTDuXLVg" aria-pressed="false">Kanel Burner</button>
    <button class="ent-chip" type="button" data-topic="Kanel Joseph Vods" data-creator="Kanel Joseph Vods" data-channel="UCGfakVNyDRDqzFy5F7Hl88A" aria-pressed="false">Kanel Joseph Vods</button>
    <button class="ent-chip" type="button" data-topic="Kanel Joseph Shorts" data-creator="Kanel Joseph Shorts" data-channel="UCYC5gGiIWF2qyFtAD7ZKe0w" aria-pressed="false">Kanel Joseph Shorts</button>
    <button class="ent-chip" type="button" data-topic="Ernest Eats" data-creator="Ernest Eats" data-channel="UCYtsL6yATRwf7XuvyIfx8Lw" aria-pressed="false">Ernest Eats</button>
    <button class="ent-chip" type="button" data-topic="Joe Bart" data-creator="Joe Bartolozzi" data-channel="UCGRryxFxjXbVAtBPE9EbyMg" aria-pressed="false">Joe Bart</button>
    <button class="ent-chip" type="button" data-topic="JiDion" data-creator="JiDion" data-channel="UCvj3hNvwrEgTRkeut7_cBAQ" aria-pressed="false">JiDion</button>
    <button class="ent-chip" type="button" data-topic="JiDionPremium" data-creator="JiDionPremium" data-channel="UC8pOnl4XYXcKfZ_aWBO0o_A" aria-pressed="false">JiDionPremium</button>
    <button class="ent-chip" type="button" data-topic="Family Friendly" data-creator="Family Friendly" data-channel="UCrR-9qug_zHoiBBGTXGP2Hw" aria-pressed="false">Family Friendly</button>
    <button class="ent-chip" type="button" data-topic="Patty Mayo" data-creator="Patty Mayo" data-channel="UCEYLdM2bdhmw-TS3c0TjFNw" aria-pressed="false">Patty Mayo</button>
    <button class="ent-chip" type="button" data-topic="MrBeast" data-creator="MrBeast" data-channel="UCX6OQ3DkcsbYNE6H8uQQuVA" aria-pressed="false">MrBeast</button>
    <button class="ent-chip" type="button" data-topic="Airrack" data-creator="Airrack" data-channel="UCyps-v4WNjWDnYRKmZ4BUGw" aria-pressed="false">Airrack</button>
    <button class="ent-chip" type="button" data-topic="PewDiePie" data-creator="PewDiePie" data-channel="UC-lHJZR3Gqxm24_Vd_AJ5Yw" aria-pressed="false">PewDiePie</button>
    <button class="ent-chip" type="button" data-topic="Stokes Twins" data-creator="Stokes Twins" data-channel="UCbp9MyKCTEww4CxEzc_Tp0Q" aria-pressed="false">Stokes Twins</button>
    <button class="ent-chip" type="button" data-topic="Zach King" data-creator="Zach King" data-channel="UCq8DICunczvLuJJq414110A" aria-pressed="false">Zach King</button>
    <button class="ent-chip" type="button" data-topic="Ryan Trahan" data-creator="Ryan Trahan" data-channel="UCnmGIkw-KdI0W5siakKPKog" aria-pressed="false">Ryan Trahan</button>
    <button class="ent-chip" type="button" data-topic="SSSniperWolf" data-creator="SSSniperWolf" data-channel="UCpB959t8iPrxQWj7G6n0ctQ" aria-pressed="false">SSSniperWolf</button>
    <button class="ent-chip" type="button" data-topic="Rebecca Zamolo" data-creator="Rebecca Zamolo" data-channel="UCfw8x3VR-ElcaWW2Tg_jgSA" aria-pressed="false">Rebecca Zamolo</button>
    <button class="ent-chip" type="button" data-topic="Unspeakable" data-creator="Unspeakable" data-channel="UCwIWAbIeu0xI0ReKWOcw3eg" aria-pressed="false">Unspeakable</button>
    <button class="ent-chip" type="button" data-topic="Topper Guild" data-creator="Topper Guild" data-channel="UCPuEAY09CtdTzFNWuqVZgDw" aria-pressed="false">Topper Guild</button>
    <button class="ent-chip" type="button" data-topic="Lachlan" data-creator="Lachlan" data-channel="UCh7EqOZt7EvO2osuKbIlpGg" aria-pressed="false">Lachlan</button>
    <button class="ent-chip" type="button" data-topic="PrestonPlayz" data-creator="PrestonPlayz" data-channel="UCJZam2u1G0syq3kyqrCXrNw" aria-pressed="false">PrestonPlayz</button>
    <button class="ent-chip" type="button" data-topic="Kids Diana Show" data-creator="Kids Diana Show" data-channel="UCk8GzjMOrta8yxDcKfylJYw" aria-pressed="false">Kids Diana Show</button>
    <button class="ent-chip" type="button" data-topic="Like Nastya" data-creator="Like Nastya" data-channel="UCJplp5SjeGSdVdwsfb9Q7lQ" aria-pressed="false">Like Nastya</button>
    <button class="ent-chip" type="button" data-topic="Vlad and Niki" data-creator="Vlad and Niki" data-channel="UCvlE5gTbOvjiolFlEm-c_Ow" aria-pressed="false">Vlad and Niki</button>
    <button class="ent-chip" type="button" data-topic="Cocomelon" data-creator="Cocomelon" data-channel="UCbCmjCuTUZos6Inko4u57UQ" aria-pressed="false">Cocomelon</button>
    <button class="ent-chip" type="button" data-topic="Kai Cenat" data-creator="Kai Cenat" data-channel="UCoEmptob-eEGKk18c2VplJg" aria-pressed="false">Kai Cenat</button>
    <button class="ent-chip" type="button" data-topic="Alan Becker" data-creator="Alan Becker" data-channel="UCbKWv2x9t6u8yZoB3KcPtnw" aria-pressed="false">Alan Becker</button>
    <button class="ent-chip" type="button" data-topic="TED-Ed" data-creator="TED-Ed" data-channel="UCsooa4yRKGN_zEE8iknghZA" aria-pressed="false">TED-Ed</button>
    <button class="ent-chip" type="button" data-topic="Mark Rober" data-creator="Mark Rober" data-channel="UCY1kMZp36IQSyNx_9h4mpCg" aria-pressed="false">Mark Rober</button>
    <button class="ent-chip" type="button" data-topic="Dude Perfect" data-creator="Dude Perfect" data-channel="UCRijo3ddMTht_IHyNSNXpNQ" aria-pressed="false">Dude Perfect</button>
    <button class="ent-chip" type="button" data-topic="Kurzgesagt" data-creator="Kurzgesagt" data-channel="UCsXVk37bltHxD1rDPwtNM8Q" aria-pressed="false">Kurzgesagt</button>
  </div>

  <section class="ent-featured" id="entNowPlaying" aria-labelledby="entFeaturedTitle">
    <div class="ent-player" id="entNowPlayer">
      <lite-youtube
        videoid="iWWWyG5ZwG8"
        playlabel="Play: Car Thief Gets Instant Karma (the FINAL Glitterbomb 6.0)"
        params="rel=0"
      ></lite-youtube>
    </div>
    <div class="ent-featured-copy">
      <span class="ent-kicker" id="entNowKicker">Featured video</span>
      <h2 class="ent-featured-title" id="entFeaturedTitle">Car Thief Gets Instant Karma</h2>
      <p class="ent-meta" id="entNowMeta">Mark Rober</p>
      <p class="ent-desc" id="entNowDesc">A package thief meets a glitter bomb built by a former NASA engineer. This is the last video in the series.</p>
      <a class="ent-watch" id="entNowLink" href="https://www.youtube.com/watch?v=iWWWyG5ZwG8" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </div>
  </section>

  <section class="ent-results" id="entResults" aria-labelledby="entResultsTitle" hidden>
    <div class="ent-results-head">
      <h2 class="ent-heading" id="entResultsTitle">Search results</h2>
      <button class="ent-clear" id="entClear" type="button">Clear search</button>
    </div>
    <p class="ent-results-status" id="entSearchStatus" role="status" aria-live="polite"></p>
    <ul class="ent-grid" id="entResultsGrid"></ul>
    <div class="ent-more-wrap">
      <button class="ent-more" id="entLoadMore" type="button" hidden>Load more videos</button>
      <p class="ent-more-msg" id="entMoreMsg" role="status"></p>
    </div>
  </section>

  <div class="ent-home" id="entHome">
    <section class="ent-feed" aria-labelledby="entPopularTitle">
      <h2 class="ent-heading" id="entPopularTitle">Popular on YouTube</h2>
      <p class="ent-feed-status" id="entPopularStatus" role="status" aria-live="polite">Loading popular videos…</p>
      <ul class="ent-grid" id="entPopularGrid"></ul>
    </section>

    <section class="ent-feed" aria-labelledby="entCuratedTitle">
      <h2 class="ent-heading" id="entCuratedTitle">More to watch</h2>
      <ul class="ent-grid" id="entCuratedGrid"></ul>
    </section>
  </div>

  <section class="ent-favorites" id="entFavorites" aria-labelledby="entFavoritesTitle">
    <h2 class="ent-heading" id="entFavoritesTitle">Favorite creators</h2>
    <p class="ent-fav-empty" id="entFavEmpty">No favorites yet. Tap the star on a video to save its creator here.</p>
    <ul class="ent-fav-list" id="entFavList"></ul>
  </section>

  <p class="ent-note">Videos are hosted on YouTube and load from there. You need an internet connection to watch. YouTube has billions of videos, so the page cannot list them all. Tap a creator or a topic, or use Search to find any video. Tap Load more videos to get more results. Search results and popular videos come from public YouTube front ends. If one server is down, the page tries another.</p>
</div>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const SOURCES = [
    { kind: 'invidious', base: 'https://invidious.f5.si' },
    { kind: 'piped', base: 'https://pipedapi.ducks.party' },
    { kind: 'piped', base: 'https://api.piped.private.coffee' }
  ];
  const MAX_RESULTS = 24;
  const CHANNEL_TARGET_VIDEOS = 1500;
  const CHANNEL_MAX_PAGES = 50;
  const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  const AVATAR_COLORS = ['#c42432', '#1c62b9', '#147a52', '#b0601c', '#7a3fb0', '#0f7c8a', '#a12b6f', '#5c6b16'];

  const form = $('entSearchForm');
  const input = $('entSearchInput');
  const searchBtn = $('entSearchBtn');
  const resultsSection = $('entResults');
  const resultsTitle = $('entResultsTitle');
  const resultsGrid = $('entResultsGrid');
  const loadMoreBtn = $('entLoadMore');
  const moreMsg = $('entMoreMsg');
  const statusEl = $('entSearchStatus');
  const clearBtn = $('entClear');
  const homeSection = $('entHome');
  const popularGrid = $('entPopularGrid');
  const popularStatus = $('entPopularStatus');
  const curatedGrid = $('entCuratedGrid');
  const nowSection = $('entNowPlaying');
  const nowPlayer = $('entNowPlayer');
  const nowKicker = $('entNowKicker');
  const nowTitle = $('entFeaturedTitle');
  const nowMeta = $('entNowMeta');
  const nowDesc = $('entNowDesc');
  const nowLink = $('entNowLink');

  const topicButtons = Array.from(document.querySelectorAll('.ent-hub .ent-chip'));

  let searchToken = 0;
  let searchState = null;
  let loadingMore = false;
  const FAV_KEY = 'entFavoriteChannels';
  const favList = $('entFavList');
  const favEmpty = $('entFavEmpty');
  let favorites = loadFavorites();

  const CURATED = [
    {
      videoId: 'h6fcK_fRYaI',
      title: 'The Egg – A Short Story',
      author: 'Kurzgesagt – In a Nutshell'
    },
    {
      videoId: 'qlzVPauUgw8',
      title: 'Real Life Trick Shots 3',
      author: 'Dude Perfect'
    },
    {
      videoId: 'fJ9rUzIMcZQ',
      title: 'Queen – Bohemian Rhapsody',
      author: 'Queen Official'
    },
    {
      videoId: 'qybUFnY7Y8w',
      title: 'OK Go – This Too Shall Pass',
      author: 'OK Go'
    },
    {
      videoId: 'iG9CE55wbtY',
      title: 'Do schools kill creativity?',
      author: 'TED'
    },
    {
      videoId: 'jNQXAC9IVRw',
      title: 'Me at the zoo',
      author: 'jawed'
    }
  ];

  function loadFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      if (Array.isArray(saved)) {
        return saved.filter((name) => typeof name === 'string' && name.trim()).slice(0, 60);
      }
    } catch (e) {}
    return [];
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
    } catch (e) {}
  }

  function isFavorite(name) {
    return favorites.indexOf(name) !== -1;
  }

  function toggleFavorite(name) {
    if (!name || name === 'YouTube') return;
    const index = favorites.indexOf(name);
    if (index === -1) favorites.push(name);
    else favorites.splice(index, 1);
    saveFavorites();
    syncFavButtons();
    renderFavorites();
  }

  function syncFavButtons() {
    document.querySelectorAll('.ent-hub .ent-fav').forEach((button) => {
      const on = isFavorite(button.dataset.author);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.setAttribute('aria-label', (on ? 'Remove ' + button.dataset.author + ' from favorites' : 'Favorite ' + button.dataset.author));
      button.textContent = on ? '★' : '☆';
    });
  }

  function renderFavorites() {
    favList.replaceChildren();
    favEmpty.hidden = favorites.length > 0;
    favorites.forEach((name) => {
      const li = document.createElement('li');
      li.className = 'ent-fav-item';
      const label = document.createElement('span');
      label.className = 'ent-fav-name';
      label.textContent = name;
      const see = document.createElement('button');
      see.type = 'button';
      see.className = 'ent-fav-btn ent-fav-see';
      see.textContent = 'See videos';
      see.setAttribute('aria-label', 'See videos from ' + name);
      see.addEventListener('click', () => {
        input.value = name;
        markTopic(null);
        const match = findCreatorChip(name);
        if (match) {
          markTopic(match.dataset.topic);
          runSearch(match.dataset.topic, match.dataset.creator, match.dataset.channel);
        } else {
          runSearch(name);
        }
      });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'ent-fav-btn ent-fav-remove';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + name + ' from favorites');
      remove.addEventListener('click', () => toggleFavorite(name));
      li.append(label, see, remove);
      favList.append(li);
    });
  }

  function creatorMatches(creator, name) {
    const a = creator.toLowerCase().trim();
    const b = name.toLowerCase().trim();
    if (!a || !b) return false;
    if (a === b) return true;
    const escaped = a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^a-z0-9])' + escaped + '([^a-z0-9]|$)').test(b);
  }

  function findCreatorChip(name) {
    const chips = topicButtons.filter((button) => button.dataset.channel && button.dataset.creator);
    return chips.find((button) => button.dataset.creator.toLowerCase() === name.toLowerCase())
      || chips.find((button) => creatorMatches(button.dataset.creator, name))
      || null;
  }

  function markTopic(name) {
    topicButtons.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.topic === name ? 'true' : 'false');
    });
  }

  function parseVideoLink(text) {
    const value = text.trim();
    if (!/youtube\.com|youtu\.be/i.test(value)) return null;
    let url;
    try {
      url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    } catch (e) {
      return null;
    }
    const host = url.hostname.replace(/^(www|m|music)\./i, '').toLowerCase();
    let id = null;
    if (host === 'youtu.be') {
      id = url.pathname.split('/')[1] || '';
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') {
        id = url.searchParams.get('v') || '';
      } else {
        const match = url.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)/);
        id = match ? match[1] : '';
      }
    }
    id = (id || '').split('?')[0];
    return VIDEO_ID.test(id) ? id : null;
  }

  function formatDuration(seconds) {
    const total = Number(seconds);
    if (!Number.isFinite(total) || total <= 0) return '';
    const s = Math.floor(total % 60);
    const m = Math.floor(total / 60) % 60;
    const h = Math.floor(total / 3600);
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  function formatViews(count) {
    const n = Number(count);
    if (!Number.isFinite(n) || n <= 0) return '';
    const short = (value, suffix) => (value >= 10 ? Math.round(value) : value.toFixed(1).replace(/\.0$/, '')) + suffix;
    if (n >= 1e9) return short(n / 1e9, 'B views');
    if (n >= 1e6) return short(n / 1e6, 'M views');
    if (n >= 1e3) return short(n / 1e3, 'K views');
    return n + (n === 1 ? ' view' : ' views');
  }

  function avatarColor(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
  }

  function setStatus(text, linkHref) {
    statusEl.replaceChildren();
    statusEl.append(document.createTextNode(text));
    if (linkHref) {
      statusEl.append(document.createTextNode(' '));
      const link = document.createElement('a');
      link.className = 'ent-results-link';
      link.href = linkHref;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Open YouTube search ↗';
      statusEl.append(link);
    }
  }

  function playVideo(id, title, author, source) {
    if (!VIDEO_ID.test(id || '')) return;
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&autoplay=1&playsinline=1';
    frame.title = title || 'YouTube video player';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    nowPlayer.replaceChildren(frame);

    nowKicker.textContent = source === 'link' ? 'Now playing · From a link' : 'Now playing';
    nowTitle.textContent = title || 'YouTube video';
    nowMeta.textContent = author || 'YouTube';
    nowDesc.textContent = source === 'link'
      ? 'This video is playing from the link you pasted.'
      : 'This video is playing on this page. Open it on YouTube to like, comment, or share.';
    nowLink.href = 'https://www.youtube.com/watch?v=' + id;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nowSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function fetchJson(base, path) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    return fetch(base + path, { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) throw new Error('Server error');
        return response.json();
      })
      .finally(() => clearTimeout(timer));
  }

  function normalizeVideo(item) {
    if (!item || typeof item !== 'object') return null;
    let videoId = '';
    let author = '';
    let lengthSeconds;
    let viewCount;
    let publishedText = '';
    if (typeof item.videoId === 'string') {
      videoId = item.videoId;
      author = item.author || '';
      lengthSeconds = item.lengthSeconds;
      viewCount = item.viewCount;
      publishedText = item.publishedText || '';
    } else if (item.type === 'stream' && typeof item.url === 'string') {
      const match = /[?&]v=([A-Za-z0-9_-]{11})/.exec(item.url);
      videoId = match ? match[1] : '';
      author = item.uploaderName || '';
      lengthSeconds = item.duration;
      viewCount = item.views;
      publishedText = item.uploadedDate || '';
    }
    if (!VIDEO_ID.test(videoId)) return null;
    return {
      videoId: videoId,
      title: typeof item.title === 'string' ? item.title : '',
      author: typeof author === 'string' && author ? author : 'YouTube',
      lengthSeconds: lengthSeconds,
      viewCount: viewCount,
      publishedText: typeof publishedText === 'string' ? publishedText : '',
      isShort: item.isShort === true
    };
  }

  function fetchSearchFrom(source, query, options) {
    const opts = options || {};
    if (source.kind === 'piped') {
      const nextpage = opts.nextpage ? '&nextpage=' + encodeURIComponent(opts.nextpage) : '';
      return fetchJson(source.base, '/search?q=' + encodeURIComponent(query) + '&filter=videos' + nextpage)
        .then((data) => {
          if (!data || !Array.isArray(data.items)) throw new Error('Bad data');
          return {
            items: data.items.map(normalizeVideo).filter((item) => item && !item.isShort),
            next: data.nextpage ? { source: source, nextpage: String(data.nextpage) } : null
          };
        });
    }
    const page = opts.page && opts.page > 1 ? opts.page : 1;
    const pageParam = page > 1 ? '&page=' + page : '';
    return fetchJson(source.base, '/api/v1/search?q=' + encodeURIComponent(query) + '&type=video' + pageParam)
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Bad data');
        const items = data.map(normalizeVideo).filter((item) => item && !item.isShort);
        return {
          items: items,
          next: items.length ? { source: source, page: page + 1 } : null
        };
      });
  }

  function fetchChannelFrom(source, channelId, options) {
    const opts = options || {};
    const isNextPage = !!(opts.nextpage || opts.continuation);
    if (source.kind === 'piped') {
      const path = opts.nextpage
        ? '/nextpage/channel/' + encodeURIComponent(channelId) + '?nextpage=' + encodeURIComponent(opts.nextpage)
        : '/channel/' + encodeURIComponent(channelId);
      return fetchJson(source.base, path).then((data) => {
        if (!data || !Array.isArray(data.relatedStreams)) throw new Error('Bad data');
        const items = data.relatedStreams.map(normalizeVideo).filter((item) => item && !item.isShort);
        if (!items.length && !isNextPage) throw new Error('No videos');
        return {
          items: items,
          next: data.nextpage ? { source: source, channelId: channelId, nextpage: String(data.nextpage) } : null
        };
      });
    }
    const cont = opts.continuation ? '?continuation=' + encodeURIComponent(opts.continuation) : '';
    return fetchJson(source.base, '/api/v1/channels/' + encodeURIComponent(channelId) + '/videos' + cont).then((data) => {
      if (!data || !Array.isArray(data.videos)) throw new Error('Bad data');
      const items = data.videos.map(normalizeVideo).filter(Boolean);
      if (!items.length && !isNextPage) throw new Error('No videos');
      return {
        items: items,
        next: data.continuation ? { source: source, channelId: channelId, continuation: String(data.continuation) } : null
      };
    });
  }

  function fetchChannelNext(next) {
    const options = next.continuation ? { continuation: next.continuation } : { nextpage: next.nextpage };
    return fetchChannelFrom(next.source, next.channelId, options);
  }

  function autoLoadChannel(firstResult, token, onProgress) {
    const items = firstResult.items.slice();
    const seen = new Set(items.map((item) => item.videoId));
    let next = firstResult.next;
    let pages = 1;
    if (onProgress) onProgress(items.length);
    const step = () => {
      if (!next || items.length >= CHANNEL_TARGET_VIDEOS || pages >= CHANNEL_MAX_PAGES || token !== searchToken) {
        return Promise.resolve();
      }
      return fetchChannelNext(next)
        .then((result) => {
          if (token !== searchToken) return;
          let added = 0;
          result.items.forEach((item) => {
            if (!seen.has(item.videoId)) {
              seen.add(item.videoId);
              items.push(item);
              added++;
            }
          });
          next = result.next;
          pages++;
          if (!added) return;
          if (onProgress) onProgress(items.length);
          return step();
        })
        .catch(() => {});
    };
    return step().then(() => ({ items: items, next: token === searchToken ? next : null }));
  }

  function fetchPopularFrom(source) {
    const request = source.kind === 'piped'
      ? fetchJson(source.base, '/trending?region=US').then((data) => {
        const list = Array.isArray(data) ? data : (data && Array.isArray(data.items) ? data.items : null);
        if (!list) throw new Error('Bad data');
        return list;
      })
      : fetchJson(source.base, '/api/v1/popular').then((data) => {
        if (!Array.isArray(data)) throw new Error('Bad data');
        return data;
      });
    return request.then((items) => {
      const videos = items.map(normalizeVideo).filter(Boolean);
      const withDuration = videos.filter((item) => Number(item.lengthSeconds) > 0);
      const list = (withDuration.length >= 5 ? withDuration : videos).slice(0, MAX_RESULTS);
      if (!list.length) throw new Error('No popular videos');
      return list;
    });
  }

  function fromAnyServer(makeRequest) {
    return new Promise((resolve, reject) => {
      let settled = false;
      let failed = 0;
      let backupsStarted = false;
      let timer = 0;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      };
      const fail = (error) => {
        failed++;
        if (failed >= SOURCES.length && !settled) {
          settled = true;
          clearTimeout(timer);
          reject(error);
        }
      };
      const attempt = (source) => {
        let request;
        try {
          request = Promise.resolve(makeRequest(source));
        } catch (error) {
          fail(error);
          return;
        }
        request.then(finish, fail);
      };
      const startBackups = () => {
        if (backupsStarted || settled) return;
        backupsStarted = true;
        SOURCES.slice(1).forEach(attempt);
      };
      let primary;
      try {
        primary = Promise.resolve(makeRequest(SOURCES[0]));
      } catch (error) {
        fail(error);
        startBackups();
        return;
      }
      primary.then(finish, (error) => {
        clearTimeout(timer);
        fail(error);
        startBackups();
      });
      timer = setTimeout(startBackups, 1500);
    });
  }

  function renderCard(item, source) {
    const li = document.createElement('li');
    li.className = 'ent-card-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ent-result';

    const thumb = document.createElement('span');
    thumb.className = 'ent-thumb';
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = '';
    img.src = 'https://i.ytimg.com/vi/' + item.videoId + '/hqdefault.jpg';
    img.addEventListener('error', () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = '1';
      img.src = 'https://i.ytimg.com/vi/' + item.videoId + '/mqdefault.jpg';
    });
    thumb.append(img);
    const duration = formatDuration(item.lengthSeconds);
    if (duration) {
      const badge = document.createElement('span');
      badge.className = 'ent-duration';
      badge.textContent = duration;
      thumb.append(badge);
    }

    const info = document.createElement('span');
    info.className = 'ent-info';
    const author = item.author || 'YouTube';
    const avatar = document.createElement('span');
    avatar.className = 'ent-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.style.background = avatarColor(author);
    avatar.textContent = author.trim().charAt(0).toUpperCase() || 'Y';
    const text = document.createElement('span');
    text.className = 'ent-text';
    const title = document.createElement('span');
    title.className = 'ent-title';
    title.textContent = item.title || 'Untitled video';
    const channel = document.createElement('span');
    channel.className = 'ent-meta';
    channel.textContent = author;
    text.append(title, channel);
    const extra = [formatViews(item.viewCount), item.publishedText].filter(Boolean).join(' · ');
    if (extra) {
      const meta = document.createElement('span');
      meta.className = 'ent-meta';
      meta.textContent = extra;
      text.append(meta);
    }
    info.append(avatar, text);

    button.append(thumb, info);
    button.setAttribute('aria-label', 'Play ' + (item.title || 'video') + ' by ' + author);
    button.addEventListener('click', () => playVideo(item.videoId, item.title, author, source));
    li.append(button);

    if (item.author) {
      const fav = document.createElement('button');
      fav.type = 'button';
      fav.className = 'ent-fav';
      fav.dataset.author = item.author;
      fav.textContent = '☆';
      fav.addEventListener('click', () => toggleFavorite(item.author));
      li.append(fav);
    }
    return li;
  }

  function buildCurated() {
    curatedGrid.replaceChildren();
    CURATED.forEach((item) => curatedGrid.append(renderCard(item, 'curated')));
    syncFavButtons();
  }

  function loadPopular() {
    popularStatus.hidden = false;
    popularStatus.textContent = 'Loading popular videos…';
    fromAnyServer(fetchPopularFrom)
      .then((videos) => {
        popularGrid.replaceChildren();
        videos.forEach((item) => popularGrid.append(renderCard(item, 'popular')));
        syncFavButtons();
        popularGrid.hidden = false;
        popularStatus.hidden = true;
        popularStatus.textContent = '';
      })
      .catch(() => {
        popularStatus.textContent = 'Popular videos could not load right now. Search above, or tap a topic.';
      });
  }

  function filterVideos(items, creator, seen) {
    const key = (creator || '').toLowerCase();
    const list = [];
    items.forEach((item) => {
      if (!item || !item.videoId) return;
      if (key && !String(item.author || '').toLowerCase().includes(key)) return;
      if (seen && seen.has(item.videoId)) return;
      if (seen) seen.add(item.videoId);
      list.push(item);
    });
    return list;
  }

  function setMoreMessage(text) {
    moreMsg.textContent = text || '';
  }

  function updateMoreButton() {
    const hasNext = !!(searchState && searchState.next);
    loadMoreBtn.hidden = !hasNext;
    loadMoreBtn.disabled = loadingMore;
    loadMoreBtn.textContent = loadingMore ? 'Loading…' : 'Load more videos';
  }

  function updateResultStatus() {
    if (!searchState || !searchState.count) return;
    const label = searchState.creator || searchState.query;
    setStatus(searchState.count + (searchState.count === 1 ? ' video' : ' videos') + ' found for “' + label + '”. Pick one to play it above.');
  }

  function renderResults(result, query, creator) {
    const seen = new Set();
    const videos = filterVideos(result.items, creator, seen);
    resultsGrid.replaceChildren();
    searchState = { query: query, creator: creator || null, next: result.next || null, seen: seen, count: videos.length };
    setMoreMessage('');

    if (!videos.length) {
      setStatus('No videos found for “' + (creator || query) + '”. Try other words.');
      updateMoreButton();
      return;
    }

    videos.forEach((item) => resultsGrid.append(renderCard(item, 'search')));
    syncFavButtons();
    updateResultStatus();
    updateMoreButton();
  }

  function runSearch(query, creator, channelId) {
    const token = ++searchToken;
    searchState = null;
    loadingMore = false;
    setMoreMessage('');
    updateMoreButton();
    homeSection.hidden = true;
    resultsSection.hidden = false;
    resultsTitle.textContent = channelId ? 'Videos from “' + query + '”' : 'Search results for “' + query + '”';
    resultsGrid.replaceChildren();
    setStatus(channelId ? 'Loading videos from “' + query + '”…' : 'Searching YouTube…');
    searchBtn.disabled = true;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultsSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

    fromAnyServer((source) => (channelId ? fetchChannelFrom(source, channelId) : fetchSearchFrom(source, query)))
      .then((result) => {
        if (token !== searchToken) return;
        if (!channelId) {
          renderResults(result, query, creator);
          return;
        }
        return autoLoadChannel(result, token, (count) => {
          if (token !== searchToken) return;
          setStatus('Loading videos from “' + query + '”… ' + count + ' loaded');
        }).then((loaded) => {
          if (token !== searchToken) return;
          renderResults(loaded, query, creator);
        });
      })
      .catch(() => {
        if (token !== searchToken) return;
        searchState = null;
        updateMoreButton();
        setStatus(
          channelId
            ? 'Could not load videos from “' + query + '” right now. Try again, or'
            : 'Search could not load right now. Try again, or',
          'https://www.youtube.com/results?search_query=' + encodeURIComponent(query)
        );
      })
      .finally(() => {
        if (token !== searchToken) return;
        searchBtn.disabled = false;
      });
  }

  function loadMore() {
    if (!searchState || !searchState.next || loadingMore) return;
    const token = searchToken;
    const state = searchState;
    const next = state.next;
    const options = next.page ? { page: next.page } : { nextpage: next.nextpage };
    loadingMore = true;
    setMoreMessage('');
    updateMoreButton();

    const request = (next.continuation || next.channelId)
      ? fetchChannelNext(next)
      : fetchSearchFrom(next.source, state.query, options);
    request
      .then((result) => {
        if (token !== searchToken || searchState !== state) return;
        loadingMore = false;
        const fresh = filterVideos(result.items, state.creator, state.seen);
        state.next = result.next || null;
        if (fresh.length) {
          fresh.forEach((item) => resultsGrid.append(renderCard(item, 'search')));
          state.count += fresh.length;
          syncFavButtons();
          updateResultStatus();
          if (!state.next) setMoreMessage(state.creator ? 'That is all the videos found for “' + state.creator + '”.' : 'That is all the videos found for this search.');
        } else if (state.next) {
          setMoreMessage('No new videos on this page. Tap Load more again.');
        } else {
          setMoreMessage('No more videos found.');
        }
        updateMoreButton();
      })
      .catch(() => {
        if (token !== searchToken || searchState !== state) return;
        loadingMore = false;
        setMoreMessage('Could not load more videos right now. Try again.');
        updateMoreButton();
      });
  }

  function clearSearch() {
    searchToken++;
    searchBtn.disabled = false;
    searchState = null;
    loadingMore = false;
    setMoreMessage('');
    updateMoreButton();
    resultsSection.hidden = true;
    resultsGrid.replaceChildren();
    statusEl.replaceChildren();
    resultsTitle.textContent = 'Search results';
    homeSection.hidden = false;
    markTopic(null);
    input.value = '';
    input.focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) {
      input.focus();
      return;
    }
    const linkedId = parseVideoLink(query);
    if (linkedId) {
      playVideo(linkedId, 'YouTube video', 'YouTube', 'link');
      return;
    }
    markTopic(null);
    runSearch(query);
  });

  topicButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const topic = button.dataset.topic;
      if (!topic) return;
      input.value = topic;
      markTopic(topic);
      runSearch(topic, button.dataset.creator || null, button.dataset.channel || null);
    });
  });

  loadMoreBtn.addEventListener('click', loadMore);
  clearBtn.addEventListener('click', clearSearch);

  buildCurated();
  renderFavorites();
  loadPopular();
})();
</script>
