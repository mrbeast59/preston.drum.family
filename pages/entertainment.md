---
layout: page
short_title: Entertainments
title: Entertainment
permalink: /entertainment/
---

<style>
  .Page:has(.ent-hub) { width: 100%; max-width: 1080px; }
  .Page:has(.ent-hub) .Page-content { width: 100%; max-width: 1080px; }
  .ent-hub {
    --eh-ink: #232a2e;
    --eh-muted: #6f7b83;
    --eh-line: #e2e7e9;
    --eh-card: #ffffff;
    --eh-accent: #d92b3a;
    font-family: "Segoe UI", Arial, sans-serif;
    color: var(--eh-ink);
    margin: 6px 0 44px;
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
  .ent-hub .ent-lead {
    max-width: 640px;
    margin: 0 0 20px;
    color: var(--eh-muted);
    font-size: 15px;
    line-height: 1.55;
  }
  .ent-hub .ent-lead b { color: var(--eh-ink); font-weight: 600; }

  .ent-hub .ent-search-box { max-width: 720px; margin: 0 0 28px; }
  .ent-hub .ent-search {
    display: flex;
    gap: 8px;
    padding: 6px;
    background: var(--eh-card);
    border: 1px solid var(--eh-line);
    border-radius: 12px;
    box-shadow: 0 1px 2px rgba(30, 40, 45, .04);
  }
  .ent-hub .ent-search:focus-within {
    border-color: #cbd7cc;
    box-shadow: 0 0 0 3px rgba(217, 43, 58, .14);
  }
  .ent-hub .ent-platform {
    flex: none;
    height: 42px;
    padding: 0 8px;
    border: 0;
    border-radius: 8px;
    background: #f1f4f5;
    color: var(--eh-ink);
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
  }
  .ent-hub .ent-platform:focus-visible { outline: 2px solid var(--eh-accent); outline-offset: 2px; }
  .ent-hub .ent-search-input {
    flex: 1;
    min-width: 0;
    height: 42px;
    padding: 0 12px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--eh-ink);
    font: inherit;
    font-size: 14px;
    outline: none;
  }
  .ent-hub .ent-search-input::placeholder { color: #8a959b; opacity: 1; }
  .ent-hub .ent-search-btn {
    flex: none;
    height: 42px;
    padding: 0 20px;
    border: 0;
    border-radius: 8px;
    background: #c42432;
    color: #ffffff;
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    font-weight: 700;
  }
  .ent-hub .ent-search-btn:hover { background: #a51d2a; }
  .ent-hub .ent-search-btn:focus-visible { outline: 2px solid var(--eh-ink); outline-offset: 2px; }
  .ent-hub .ent-search-btn:disabled { opacity: .65; cursor: wait; }
  .ent-hub .ent-search-hint { margin: 8px 2px 0; color: var(--eh-muted); font-size: 12px; line-height: 1.5; }

  .ent-hub .ent-topics {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 12px 0 0;
  }
  .ent-hub .ent-topic {
    padding: 7px 14px;
    border: 1px solid var(--eh-line);
    border-radius: 999px;
    background: var(--eh-card);
    color: var(--eh-ink);
    cursor: pointer;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.4;
    transition: background .16s ease, border-color .16s ease, color .16s ease;
  }
  .ent-hub .ent-topic:hover { border-color: #cbd7cc; color: var(--eh-accent); }
  .ent-hub .ent-topic:focus-visible { outline: 2px solid var(--eh-accent); outline-offset: 2px; }
  .ent-hub .ent-topic[aria-pressed="true"] {
    border-color: #c42432;
    background: #c42432;
    color: #ffffff;
  }
  .ent-hub .ent-topic[aria-pressed="true"]:hover {
    border-color: #a51d2a;
    background: #a51d2a;
    color: #ffffff;
  }

  .ent-hub .ent-featured {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
    gap: 22px;
    align-items: center;
    margin: 0 0 34px;
    padding: 16px;
    scroll-margin-top: 18px;
    background: var(--eh-card);
    border: 1px solid var(--eh-line);
    border-radius: 14px;
    box-shadow: 0 14px 34px rgba(34, 46, 52, .08);
  }
  .ent-hub .ent-featured-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding-right: 6px; }
  .ent-hub .ent-featured-title {
    margin: 0;
    color: var(--eh-ink);
    font-family: inherit;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -.025em;
    line-height: 1.15;
    text-transform: none;
    overflow-wrap: anywhere;
  }
  .ent-hub .ent-featured .ent-desc { margin: 4px 0 10px; font-size: 13px; }

  .ent-hub .ent-player {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    background: #000;
    border-radius: 10px;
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

  .ent-hub .ent-results { margin: 0 0 34px; scroll-margin-top: 18px; }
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
    border: 1px solid var(--eh-line);
    border-radius: 999px;
    background: transparent;
    color: var(--eh-muted);
    cursor: pointer;
    font: inherit;
    font-size: 11px;
    font-weight: 600;
  }
  .ent-hub .ent-clear:hover { color: var(--eh-ink); border-color: #cbd7cc; }
  .ent-hub .ent-clear:focus-visible { outline: 2px solid var(--eh-accent); outline-offset: 2px; }
  .ent-hub .ent-results-status { margin: 0 0 14px; color: var(--eh-muted); font-size: 12px; line-height: 1.5; }
  .ent-hub a.ent-results-link:link,
  .ent-hub a.ent-results-link:visited { color: var(--eh-accent); font-weight: 700; text-decoration: underline; }
  .ent-hub a.ent-results-link:hover { color: #b41f2d; }

  .ent-hub .ent-heading {
    margin: 0 0 14px;
    color: var(--eh-ink);
    font-family: inherit;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -.02em;
    line-height: 1.2;
    text-transform: none;
  }
  .ent-hub .ent-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .ent-hub .ent-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--eh-card);
    border: 1px solid var(--eh-line);
    border-radius: 12px;
    box-shadow: 0 1px 2px rgba(30, 40, 45, .04);
    transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;
  }
  .ent-hub .ent-card:hover,
  .ent-hub .ent-card:focus-within {
    transform: translateY(-3px);
    border-color: #cbd7cc;
    box-shadow: 0 16px 34px rgba(34, 46, 52, .11);
  }
  .ent-hub .ent-card .ent-player { border-radius: 0; }
  .ent-hub .ent-copy { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px 0; }
  .ent-hub .ent-kicker {
    color: var(--eh-accent);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: .12em;
    line-height: 1.4;
    text-transform: uppercase;
  }
  .ent-hub .ent-title {
    margin: 0;
    color: var(--eh-ink);
    font-family: inherit;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -.01em;
    line-height: 1.25;
    text-transform: none;
  }
  .ent-hub .ent-meta { margin: 0; color: var(--eh-muted); font-size: 11px; line-height: 1.4; }
  .ent-hub .ent-desc { margin: 4px 0 0; color: var(--eh-muted); font-size: 12px; line-height: 1.55; }

  .ent-hub .ent-result {
    width: 100%;
    margin: 0;
    padding: 0;
    appearance: none;
    text-align: left;
    font: inherit;
    color: var(--eh-ink);
    cursor: pointer;
  }
  .ent-hub .ent-result:focus-visible { outline: 2px solid var(--eh-accent); outline-offset: 2px; }
  .ent-hub .ent-thumb {
    position: relative;
    display: block;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    background: #000;
  }
  .ent-hub .ent-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .ent-hub .ent-duration {
    position: absolute;
    right: 8px;
    bottom: 8px;
    padding: 2px 6px;
    border-radius: 4px;
    background: rgba(0, 0, 0, .82);
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 1.5;
  }
  .ent-hub .ent-result .ent-copy { padding-bottom: 14px; }
  .ent-hub .ent-result .ent-title {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  .ent-hub .ent-result .ent-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .ent-hub a.ent-watch:link,
  .ent-hub a.ent-watch:visited {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: auto 16px 0;
    padding: 12px 0 13px;
    color: var(--eh-accent);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .02em;
    text-decoration: none;
  }
  .ent-hub .ent-watch span { font-size: 13px; transition: transform .16s ease; }
  .ent-hub a.ent-watch:hover,
  .ent-hub a.ent-watch:focus-visible { color: #b41f2d; text-decoration: none; }
  .ent-hub a.ent-watch:hover span,
  .ent-hub a.ent-watch:focus-visible span { transform: translate(2px, -2px); }
  .ent-hub a.ent-watch:focus-visible { outline: 2px solid var(--eh-accent); outline-offset: 2px; }
  .ent-hub a.ent-watch.ent-featured-watch:link,
  .ent-hub a.ent-watch.ent-featured-watch:visited {
    justify-content: center;
    margin: 4px 0 0;
    padding: 10px 14px;
    color: #ffffff;
    background: #c42432;
    border-radius: 8px;
    font-size: 12px;
  }
  .ent-hub a.ent-watch.ent-featured-watch:hover,
  .ent-hub a.ent-watch.ent-featured-watch:focus-visible { color: #ffffff; background: #a51d2a; }
  .ent-hub a.ent-watch.ent-featured-watch:focus-visible { outline: 2px solid var(--eh-ink); outline-offset: 2px; }

  .ent-hub .ent-result-item { position: relative; }
  .ent-hub .ent-fav {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: rgba(0, 0, 0, .72);
    color: #ffffff;
    cursor: pointer;
    font: inherit;
    font-size: 18px;
    line-height: 1;
  }
  .ent-hub .ent-fav:hover { background: rgba(0, 0, 0, .9); }
  .ent-hub .ent-fav:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }
  .ent-hub .ent-fav[aria-pressed="true"] { background: #c42432; }
  .ent-hub .ent-fav[aria-pressed="true"]:hover { background: #a51d2a; }

  .ent-hub .ent-favorites {
    margin: 34px 0 0;
    padding-top: 22px;
    border-top: 1px solid var(--eh-line);
  }
  .ent-hub .ent-fav-empty { margin: 0; color: var(--eh-muted); font-size: 13px; line-height: 1.55; }
  .ent-hub .ent-fav-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .ent-hub .ent-fav-item {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 12px;
    background: var(--eh-card);
    border: 1px solid var(--eh-line);
    border-radius: 12px;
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
    font-size: 11px;
    font-weight: 700;
    line-height: 1.4;
    white-space: nowrap;
  }
  .ent-hub .ent-fav-see { color: var(--eh-accent); }
  .ent-hub .ent-fav-see:hover { color: #b41f2d; text-decoration: underline; }
  .ent-hub .ent-fav-remove { color: var(--eh-muted); font-weight: 600; }
  .ent-hub .ent-fav-remove:hover { color: var(--eh-ink); text-decoration: underline; }
  .ent-hub .ent-fav-btn:focus-visible { outline: 2px solid var(--eh-accent); outline-offset: 2px; }

  .ent-hub.ent-mode-insta .ent-youtube { display: none !important; }

  .ent-hub .ent-insta { margin: 0 0 34px; scroll-margin-top: 18px; }
  .ent-hub .ent-insta-status { margin: 0 0 14px; color: var(--eh-muted); font-size: 12px; line-height: 1.5; }
  .ent-hub .ent-insta-frame {
    width: 100%;
    max-width: 400px;
    margin: 0 0 12px;
    overflow: hidden;
    background: #ffffff;
    border: 1px solid var(--eh-line);
    border-radius: 12px;
  }
  .ent-hub .ent-insta-frame iframe { display: block; width: 100%; height: 620px; border: 0; }
  .ent-hub a.ent-results-link.ent-insta-link { display: inline-block; margin: 0 0 4px; }
  .ent-hub .ent-insta-samples {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: 14px 0 0;
  }
  .ent-hub .ent-insta-samples-label { color: var(--eh-muted); font-size: 12px; }
  .ent-hub .ent-insta-sample {
    padding: 6px 12px;
    border: 1px solid var(--eh-line);
    border-radius: 999px;
    background: var(--eh-card);
    color: var(--eh-ink);
    cursor: pointer;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.4;
  }
  .ent-hub .ent-insta-sample:hover { border-color: #cbd7cc; color: var(--eh-accent); }
  .ent-hub .ent-insta-sample:focus-visible { outline: 2px solid var(--eh-accent); outline-offset: 2px; }

  .ent-hub .ent-note {
    margin: 24px 0 0;
    color: #8a959b;
    font-size: 12px;
    line-height: 1.6;
  }

  @media (max-width: 900px) {
    .ent-hub .ent-featured { grid-template-columns: 1fr; gap: 16px; }
    .ent-hub .ent-featured-copy { padding: 0 4px 4px; }
    .ent-hub .ent-featured-title { font-size: 22px; }
  }
  @media (max-width: 820px) {
    .ent-hub .ent-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .ent-hub .ent-fav-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 600px) {
    .ent-hub .ent-grid { grid-template-columns: 1fr; }
    .ent-hub .ent-fav-list { grid-template-columns: 1fr; }
    .ent-hub .ent-featured { padding: 12px; }
    .ent-hub .ent-search-btn { padding: 0 15px; }
  }
  @media (prefers-color-scheme: dark) {
    .ent-hub {
      --eh-ink: #f0f4f5;
      --eh-muted: #aab5bb;
      --eh-line: #333d42;
      --eh-card: #1d2428;
      --eh-accent: #ff6b76;
    }
    .ent-hub .ent-featured { box-shadow: 0 14px 34px rgba(0, 0, 0, .28); }
    .ent-hub .ent-card:hover,
    .ent-hub .ent-card:focus-within { border-color: #4a565c; box-shadow: 0 16px 34px rgba(0, 0, 0, .35); }
    .ent-hub .ent-clear:hover,
    .ent-hub .ent-topic:hover,
    .ent-hub .ent-search:focus-within { border-color: #4a565c; }
    .ent-hub .ent-note { color: #9ba7ad; }
    .ent-hub .ent-platform { background: #2a3338; }
    .ent-hub a.ent-watch:hover,
    .ent-hub a.ent-watch:focus-visible { color: #ff9aa2; }
    .ent-hub a.ent-results-link:hover { color: #ff9aa2; }
    .ent-hub .ent-fav-see:hover { color: #ff9aa2; }
  }
  @media (prefers-reduced-motion: reduce) {
    .ent-hub .ent-card,
    .ent-hub .ent-topic,
    .ent-hub .ent-watch span { transition: none; }
    .ent-hub .ent-card:hover,
    .ent-hub .ent-card:focus-within { transform: none; }
  }
</style>

<div class="ent-hub">
  <p class="ent-lead"><b>Watch YouTube and Instagram right here.</b> Use the menu to pick YouTube or Instagram. Search YouTube for any video, or paste a link to watch it on the page.</p>

  <section class="ent-search-box" aria-label="Search YouTube or Instagram">
    <form class="ent-search" id="entSearchForm" role="search">
      <select class="ent-platform" id="entPlatform" aria-label="Choose YouTube or Instagram">
        <option value="youtube" selected>YouTube</option>
        <option value="instagram">Instagram</option>
      </select>
      <label class="ent-sr" for="entSearchInput">Search or paste a link</label>
      <input
        class="ent-search-input"
        id="entSearchInput"
        name="q"
        type="search"
        placeholder="Search YouTube or paste a video link"
        autocomplete="off"
        spellcheck="false"
        enterkeyhint="search"
      >
      <button class="ent-search-btn" id="entSearchBtn" type="submit">Search</button>
    </form>
    <div class="ent-topics ent-youtube" role="group" aria-label="Quick topics">
      <button class="ent-topic" type="button" data-topic="Music" aria-pressed="false">Music</button>
      <button class="ent-topic" type="button" data-topic="Gaming" aria-pressed="false">Gaming</button>
      <button class="ent-topic" type="button" data-topic="Science" aria-pressed="false">Science</button>
      <button class="ent-topic" type="button" data-topic="Comedy" aria-pressed="false">Comedy</button>
      <button class="ent-topic" type="button" data-topic="Movies" aria-pressed="false">Movies</button>
      <button class="ent-topic" type="button" data-topic="Sports" aria-pressed="false">Sports</button>
      <button class="ent-topic" type="button" data-topic="Cooking" aria-pressed="false">Cooking</button>
      <button class="ent-topic" type="button" data-topic="Learning" aria-pressed="false">Learning</button>
    </div>
    <p class="ent-search-hint"><span id="entHintYT">Type words to search YouTube. Tap a topic for a quick search. You can also paste a link like <b>youtube.com/watch?v=…</b> to play it here.</span><span id="entHintIG" hidden>Paste an Instagram post or reel link like <b>instagram.com/p/…</b> to watch it here. Press Search to look for something on Instagram.</span></p>
  </section>

  <section class="ent-featured ent-youtube" id="entNowPlaying" aria-labelledby="entFeaturedTitle">
    <div class="ent-player" id="entNowPlayer">
      <lite-youtube
        videoid="iWWWyG5ZwG8"
        playlabel="Play: Car Thief Gets Instant Karma (the FINAL Glitterbomb 6.0)"
        params="rel=0"
      ></lite-youtube>
    </div>
    <div class="ent-featured-copy">
      <span class="ent-kicker" id="entNowKicker">Featured · Fun</span>
      <h2 class="ent-featured-title" id="entFeaturedTitle">Car Thief Gets Instant Karma</h2>
      <p class="ent-meta" id="entNowMeta">Mark Rober · the FINAL Glitterbomb 6.0</p>
      <p class="ent-desc" id="entNowDesc">A package thief meets a glitter bomb built by a former NASA engineer. This is the last video in the series.</p>
      <a class="ent-watch ent-featured-watch" id="entNowLink" href="https://www.youtube.com/watch?v=iWWWyG5ZwG8" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </div>
  </section>

  <section class="ent-results ent-youtube" id="entResults" aria-labelledby="entResultsTitle" hidden>
    <div class="ent-results-head">
      <h2 class="ent-heading" id="entResultsTitle">Search results</h2>
      <button class="ent-clear" id="entClear" type="button">Clear search</button>
    </div>
    <p class="ent-results-status" id="entSearchStatus" role="status" aria-live="polite"></p>
    <ul class="ent-grid" id="entResultsGrid"></ul>
  </section>

  <section class="ent-insta" id="entInstagram" aria-labelledby="entInstaTitle" hidden>
    <h2 class="ent-heading" id="entInstaTitle">Instagram</h2>
    <p class="ent-insta-status" id="entInstaStatus" role="status" aria-live="polite">Paste an Instagram post or reel link, or pick a post below.</p>
    <div class="ent-insta-frame" id="entInstaFrame" hidden></div>
    <a class="ent-results-link ent-insta-link" id="entInstaLink" href="https://www.instagram.com/" target="_blank" rel="noopener" hidden>Open on Instagram ↗</a>
    <div class="ent-insta-samples">
      <span class="ent-insta-samples-label">Try:</span>
      <button class="ent-insta-sample" type="button" data-kind="p" data-code="Dg74rqNj37P" data-label="NASA">NASA</button>
      <button class="ent-insta-sample" type="button" data-kind="p" data-code="DhG3c_rDEuu" data-label="National Geographic">National Geographic</button>
    </div>
    <p class="ent-note">Instagram posts load from instagram.com. Private posts, and some posts that need a sign-in, may not show. Instagram does not let this page search, so Search opens Instagram in a new tab.</p>
  </section>

  <h2 class="ent-heading ent-youtube">More to watch</h2>

  <ul class="ent-grid ent-youtube">
    <li class="ent-card">
      <div class="ent-player">
        <lite-youtube
          videoid="h6fcK_fRYaI"
          playlabel="Play: The Egg - A Short Story"
          params="rel=0"
        ></lite-youtube>
      </div>
      <div class="ent-copy">
        <span class="ent-kicker">Animation · Ideas</span>
        <h3 class="ent-title">The Egg – A Short Story</h3>
        <p class="ent-meta">Kurzgesagt – In a Nutshell</p>
        <p class="ent-desc">A short animated story about life, death, and what comes next.</p>
      </div>
      <a class="ent-watch" href="https://www.youtube.com/watch?v=h6fcK_fRYaI" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </li>

    <li class="ent-card">
      <div class="ent-player">
        <lite-youtube
          videoid="qlzVPauUgw8"
          playlabel="Play: Real Life Trick Shots 3"
          params="rel=0"
        ></lite-youtube>
      </div>
      <div class="ent-copy">
        <span class="ent-kicker">Fun · Sports</span>
        <h3 class="ent-title">Real Life Trick Shots 3</h3>
        <p class="ent-meta">Dude Perfect</p>
        <p class="ent-desc">The group turns everyday places into a sports arena with wild trick shots.</p>
      </div>
      <a class="ent-watch" href="https://www.youtube.com/watch?v=qlzVPauUgw8" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </li>

    <li class="ent-card">
      <div class="ent-player">
        <lite-youtube
          videoid="fJ9rUzIMcZQ"
          playlabel="Play: Queen - Bohemian Rhapsody"
          params="rel=0"
        ></lite-youtube>
      </div>
      <div class="ent-copy">
        <span class="ent-kicker">Music</span>
        <h3 class="ent-title">Queen – Bohemian Rhapsody</h3>
        <p class="ent-meta">Queen Official · 1975</p>
        <p class="ent-desc">The classic music video, remastered. A song that moves through rock, opera, and ballad.</p>
      </div>
      <a class="ent-watch" href="https://www.youtube.com/watch?v=fJ9rUzIMcZQ" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </li>

    <li class="ent-card">
      <div class="ent-player">
        <lite-youtube
          videoid="qybUFnY7Y8w"
          playlabel="Play: OK Go - This Too Shall Pass"
          params="rel=0"
        ></lite-youtube>
      </div>
      <div class="ent-copy">
        <span class="ent-kicker">Music · Machines</span>
        <h3 class="ent-title">OK Go – This Too Shall Pass</h3>
        <p class="ent-meta">OK Go</p>
        <p class="ent-desc">One take, one giant Rube Goldberg machine, and a lot of careful timing.</p>
      </div>
      <a class="ent-watch" href="https://www.youtube.com/watch?v=qybUFnY7Y8w" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </li>

    <li class="ent-card">
      <div class="ent-player">
        <lite-youtube
          videoid="iG9CE55wbtY"
          playlabel="Play: Do schools kill creativity? - Sir Ken Robinson - TED"
          params="rel=0"
        ></lite-youtube>
      </div>
      <div class="ent-copy">
        <span class="ent-kicker">Ideas · Talk</span>
        <h3 class="ent-title">Do schools kill creativity?</h3>
        <p class="ent-meta">TED · Sir Ken Robinson</p>
        <p class="ent-desc">A talk about why schools should treat creativity as seriously as reading and math.</p>
      </div>
      <a class="ent-watch" href="https://www.youtube.com/watch?v=iG9CE55wbtY" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </li>

    <li class="ent-card">
      <div class="ent-player">
        <lite-youtube
          videoid="jNQXAC9IVRw"
          playlabel="Play: Me at the zoo"
          params="rel=0"
        ></lite-youtube>
      </div>
      <div class="ent-copy">
        <span class="ent-kicker">YouTube history</span>
        <h3 class="ent-title">Me at the zoo</h3>
        <p class="ent-meta">jawed · 2005</p>
        <p class="ent-desc">The first video ever uploaded to YouTube. It is only 19 seconds long.</p>
      </div>
      <a class="ent-watch" href="https://www.youtube.com/watch?v=jNQXAC9IVRw" target="_blank" rel="noopener">Open on YouTube <span aria-hidden="true">↗</span></a>
    </li>
  </ul>

  <section class="ent-favorites ent-youtube" id="entFavorites" aria-labelledby="entFavoritesTitle">
    <h2 class="ent-heading" id="entFavoritesTitle">Favorite creators</h2>
    <p class="ent-fav-empty" id="entFavEmpty">No favorites yet. Search for videos, then tap the star on a video to save its creator here.</p>
    <ul class="ent-fav-list" id="entFavList"></ul>
  </section>

  <p class="ent-note ent-youtube">Videos are hosted on YouTube and load from there. You need an internet connection to watch. Search results come from a public YouTube front end (Invidious).</p>
</div>

<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const SEARCH_SERVERS = [
    'https://invidious.f5.si',
    'https://yt.chocolatemoo53.com'
  ];
  const MAX_RESULTS = 24;
  const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  const IG_CODE = /^[A-Za-z0-9_-]{5,20}$/;

  const hub = document.querySelector('.ent-hub');
  const platformSel = $('entPlatform');
  const hintYT = $('entHintYT');
  const hintIG = $('entHintIG');
  const instaSection = $('entInstagram');
  const instaStatus = $('entInstaStatus');
  const instaFrame = $('entInstaFrame');
  const instaLink = $('entInstaLink');
  const form = $('entSearchForm');
  const input = $('entSearchInput');
  const searchBtn = $('entSearchBtn');
  const resultsSection = $('entResults');
  const resultsTitle = $('entResultsTitle');
  const resultsGrid = $('entResultsGrid');
  const statusEl = $('entSearchStatus');
  const clearBtn = $('entClear');
  const nowSection = $('entNowPlaying');
  const nowPlayer = $('entNowPlayer');
  const nowKicker = $('entNowKicker');
  const nowTitle = $('entFeaturedTitle');
  const nowMeta = $('entNowMeta');
  const nowDesc = $('entNowDesc');
  const nowLink = $('entNowLink');

  const topicButtons = Array.from(document.querySelectorAll('.ent-hub .ent-topic'));

  let searchToken = 0;
  const FAV_KEY = 'entFavoriteChannels';
  const favList = $('entFavList');
  const favEmpty = $('entFavEmpty');
  let favorites = loadFavorites();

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
        runSearch(name);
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

  function parseInstaLink(text) {
    const value = text.trim();
    if (!/instagram\.com|instagr\.am/i.test(value)) return null;
    let url;
    try {
      url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    } catch (e) {
      return null;
    }
    const host = url.hostname.replace(/^(www|m)\./i, '').toLowerCase();
    if (host !== 'instagram.com' && host !== 'instagr.am') return null;
    const match = url.pathname.match(/^\/(?:[^/]+\/)?(p|reel|reels|tv)\/([^/?#]+)/);
    if (!match) return null;
    const code = match[2];
    if (!IG_CODE.test(code)) return null;
    return { kind: match[1].indexOf('reel') === 0 ? 'reel' : 'p', code: code };
  }

  function setInstaStatus(text, linkHref) {
    instaStatus.replaceChildren();
    instaStatus.append(document.createTextNode(text));
    if (linkHref) {
      instaStatus.append(document.createTextNode(' '));
      const link = document.createElement('a');
      link.className = 'ent-results-link';
      link.href = linkHref;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Open on Instagram ↗';
      instaStatus.append(link);
    }
  }

  function loadInstaPost(code, kind, label) {
    if (!IG_CODE.test(code || '')) return;
    const path = (kind === 'reel' ? 'reel' : 'p') + '/' + code + '/';
    const frame = document.createElement('iframe');
    frame.src = 'https://www.instagram.com/' + path + 'embed/';
    frame.title = label ? 'Instagram post from ' + label : 'Instagram post';
    frame.loading = 'lazy';
    frame.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    instaFrame.replaceChildren(frame);
    instaFrame.hidden = false;
    instaLink.href = 'https://www.instagram.com/' + path;
    instaLink.hidden = false;
    setInstaStatus(label ? 'Showing a post from ' + label + ' on Instagram.' : 'Showing this post on Instagram.');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    instaSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function applyPlatform() {
    const insta = platformSel.value === 'instagram';
    hub.classList.toggle('ent-mode-insta', insta);
    instaSection.hidden = !insta;
    hintYT.hidden = insta;
    hintIG.hidden = !insta;
    input.placeholder = insta ? 'Paste an Instagram post or reel link' : 'Search YouTube or paste a video link';
    if (insta) markTopic(null);
  }

  function openInstagramSearch(query) {
    const handle = query.replace(/^@/, '');
    let url;
    if (query.charAt(0) === '@' && /^[A-Za-z0-9_.]{1,30}$/.test(handle)) {
      url = 'https://www.instagram.com/' + encodeURIComponent(handle) + '/';
    } else {
      url = 'https://www.instagram.com/explore/search/keyword/?q=' + encodeURIComponent(query);
    }
    setInstaStatus('Instagram does not let this page search without an account. Instagram opened in a new tab.', url);
    window.open(url, '_blank', 'noopener');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    instaSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function formatDuration(seconds) {
    const total = Number(seconds);
    if (!Number.isFinite(total) || total < 0) return '';
    const s = Math.floor(total % 60);
    const m = Math.floor(total / 60) % 60;
    const h = Math.floor(total / 3600);
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  function formatViews(count) {
    const n = Number(count);
    if (!Number.isFinite(n) || n < 0) return '';
    const short = (value, suffix) => (value >= 10 ? Math.round(value) : value.toFixed(1).replace(/\.0$/, '')) + suffix;
    if (n >= 1e9) return short(n / 1e9, 'B views');
    if (n >= 1e6) return short(n / 1e6, 'M views');
    if (n >= 1e3) return short(n / 1e3, 'K views');
    return n + (n === 1 ? ' view' : ' views');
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
      : 'This video is playing from your search.';
    nowLink.href = 'https://www.youtube.com/watch?v=' + id;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nowSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function fetchSearch(base, query) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    const url = base + '/api/v1/search?q=' + encodeURIComponent(query) + '&type=video';
    return fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) throw new Error('Search server error');
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Bad search data');
        return data;
      })
      .finally(() => clearTimeout(timer));
  }

  function searchAnyServer(query) {
    if (typeof Promise.any === 'function') {
      return Promise.any(SEARCH_SERVERS.map((base) => fetchSearch(base, query)));
    }
    return SEARCH_SERVERS.reduce(
      (chain, base) => chain.catch(() => fetchSearch(base, query)),
      Promise.reject(new Error('Start search'))
    );
  }

  function renderResults(items, query) {
    const videos = items
      .filter((item) => item && item.type === 'video' && VIDEO_ID.test(item.videoId || ''))
      .slice(0, MAX_RESULTS);
    resultsGrid.replaceChildren();

    if (!videos.length) {
      setStatus('No videos found for “' + query + '”. Try other words.');
      return;
    }

    videos.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'ent-result-item';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ent-card ent-result';

      const thumb = document.createElement('span');
      thumb.className = 'ent-thumb';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.alt = '';
      img.src = 'https://i.ytimg.com/vi/' + item.videoId + '/mqdefault.jpg';
      img.addEventListener('error', () => {
        if (img.dataset.fallback) return;
        img.dataset.fallback = '1';
        img.src = 'https://i.ytimg.com/vi/' + item.videoId + '/hqdefault.jpg';
      });
      thumb.append(img);
      const duration = formatDuration(item.lengthSeconds);
      if (duration) {
        const badge = document.createElement('span');
        badge.className = 'ent-duration';
        badge.textContent = duration;
        thumb.append(badge);
      }

      const copy = document.createElement('span');
      copy.className = 'ent-copy';
      const author = document.createElement('span');
      author.className = 'ent-kicker';
      author.textContent = item.author || 'YouTube';
      const title = document.createElement('span');
      title.className = 'ent-title';
      title.textContent = item.title || 'Untitled video';
      copy.append(author, title);

      const views = formatViews(item.viewCount);
      const extra = [views, item.publishedText].filter(Boolean).join(' · ');
      if (extra) {
        const meta = document.createElement('span');
        meta.className = 'ent-desc';
        meta.textContent = extra;
        copy.append(meta);
      }

      button.append(thumb, copy);
      button.setAttribute('aria-label', 'Play ' + (item.title || 'video') + (item.author ? ' by ' + item.author : ''));
      button.addEventListener('click', () => playVideo(item.videoId, item.title, item.author, 'search'));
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
      resultsGrid.append(li);
    });
    syncFavButtons();

    setStatus(videos.length + (videos.length === 1 ? ' video' : ' videos') + ' found for “' + query + '”. Pick one to play it above.');
  }

  function runSearch(query) {
    const token = ++searchToken;
    resultsSection.hidden = false;
    resultsTitle.textContent = 'Search results for “' + query + '”';
    resultsGrid.replaceChildren();
    setStatus('Searching YouTube…');
    searchBtn.disabled = true;
    searchBtn.textContent = 'Searching…';
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultsSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

    searchAnyServer(query)
      .then((items) => {
        if (token !== searchToken) return;
        renderResults(items, query);
      })
      .catch(() => {
        if (token !== searchToken) return;
        setStatus(
          'Search could not load right now. Try again, or',
          'https://www.youtube.com/results?search_query=' + encodeURIComponent(query)
        );
      })
      .finally(() => {
        if (token !== searchToken) return;
        searchBtn.disabled = false;
        searchBtn.textContent = 'Search';
      });
  }

  function clearSearch() {
    searchToken++;
    resultsSection.hidden = true;
    resultsGrid.replaceChildren();
    statusEl.replaceChildren();
    resultsTitle.textContent = 'Search results';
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
      if (platformSel.value !== 'youtube') {
        platformSel.value = 'youtube';
        applyPlatform();
      }
      playVideo(linkedId, 'YouTube video', 'YouTube', 'link');
      return;
    }
    const insta = parseInstaLink(query);
    if (insta) {
      if (platformSel.value !== 'instagram') {
        platformSel.value = 'instagram';
        applyPlatform();
      }
      loadInstaPost(insta.code, insta.kind, '');
      return;
    }
    if (platformSel.value === 'instagram') {
      if (/^(https?:\/\/|www\.)/i.test(query)) {
        setInstaStatus('That link is not an Instagram post or reel link. Paste a link like instagram.com/p/… to watch it here.');
        return;
      }
      openInstagramSearch(query);
      return;
    }
    markTopic(null);
    runSearch(query);
  });

  platformSel.addEventListener('change', applyPlatform);

  document.querySelectorAll('.ent-hub .ent-insta-sample').forEach((button) => {
    button.addEventListener('click', () => {
      const code = button.dataset.code;
      const kind = button.dataset.kind || 'p';
      input.value = 'https://www.instagram.com/' + (kind === 'reel' ? 'reel/' : 'p/') + code + '/';
      loadInstaPost(code, kind, button.dataset.label || '');
    });
  });

  topicButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const topic = button.dataset.topic;
      if (!topic) return;
      input.value = topic;
      markTopic(topic);
      runSearch(topic);
    });
  });

  clearBtn.addEventListener('click', clearSearch);

  applyPlatform();
  renderFavorites();
})();
</script>
