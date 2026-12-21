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
  .ig-hub .ig-open {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 8px 14px;
    border: 1px solid #2d2d38;
    border-radius: 999px;
    background: #18181f;
    color: var(--ih-ink);
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .ig-hub .ig-open:hover { background: #272732; }
  .ig-hub .ig-open:focus-visible { outline: 2px solid #e1306c; outline-offset: 2px; }
  .ig-hub .ig-feed-note {
    margin: 8px 0 18px;
    color: var(--ih-muted);
    font-size: 13px;
    line-height: 1.55;
  }
  .ig-hub .ig-posts {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
  .ig-hub .ig-post { width: 100%; max-width: 540px; }
  .ig-hub .ig-post .instagram-media { margin: 0 auto !important; }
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

  <p class="ig-hint">Paste a post or reel link to show it at the top of the feed below. Type <b>@name</b> to open a profile in a new tab. Type words to search on Instagram in a new tab.</p>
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

  <section class="ig-feed" id="igFeed" aria-labelledby="igFeedTitle">
    <div class="ig-feed-head">
      <h2 class="ig-heading" id="igFeedTitle">Posts to scroll</h2>
      <a class="ig-open" href="https://www.instagram.com/" target="_blank" rel="noopener">Open Instagram <span aria-hidden="true">↗</span></a>
    </div>
    <p class="ig-feed-note">Public posts and reels from Instagram. Scroll down to see more. Tap a post to open it on Instagram.</p>
    <div class="ig-posts" id="igPosts">
      <article class="ig-post" data-ig-code="DgyfcFkFoTu">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/DgyfcFkFoTu/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="Dg5qpysAhFc">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/Dg5qpysAhFc/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="DggJ6HXJodo">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DggJ6HXJodo/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="DhMJBfEg8eD">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DhMJBfEg8eD/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="DhIp6wutaUo">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DhIp6wutaUo/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="DhLtxlcoioS">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DhLtxlcoioS/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="DgshSNRulGu">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DgshSNRulGu/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="DgaUGIuDT0h">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/DgaUGIuDT0h/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="Dg2MAnPiES8">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/Dg2MAnPiES8/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
      <article class="ig-post" data-ig-code="Dg9JAcch-b6">
        <blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/Dg9JAcch-b6/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"></blockquote>
      </article>
    </div>
  </section>

  <p class="ig-note">Posts load from instagram.com. Private posts, private accounts, and some posts that need a sign-in may not show. Instagram does not let this page search or play posts in its own look, so profile links and search open on Instagram in a new tab. The posts above are public examples and may change or be removed.</p>
</div>

<script async src="https://www.instagram.com/embed.js"></script>
<script>
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const form = $('igForm');
  const input = $('igInput');
  const statusEl = $('igStatus');
  const posts = $('igPosts');
  const IG_CODE = /^[A-Za-z0-9_-]{5,20}$/;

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

  function processEmbeds() {
    if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
      window.instgrm.Embeds.process();
    }
  }

  function showPost(kind, code) {
    const href = 'https://www.instagram.com/' + kind + '/' + code + '/';
    let card = posts.querySelector('[data-ig-code="' + code + '"]');
    if (!card) {
      card = document.createElement('article');
      card.className = 'ig-post';
      card.dataset.igCode = code;
      const blockquote = document.createElement('blockquote');
      blockquote.className = 'instagram-media';
      blockquote.setAttribute('data-instgrm-permalink', href + '?utm_source=ig_embed&utm_campaign=loading');
      blockquote.setAttribute('data-instgrm-version', '14');
      card.append(blockquote);
      posts.prepend(card);
      processEmbeds();
    }
    setStatus('Showing this post at the top of the feed below.', href);
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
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
      const href = 'https://www.instagram.com/' + encodeURIComponent(link.username) + '/';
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
      const href = 'https://www.instagram.com/' + encodeURIComponent(handle) + '/';
      window.open(href, '_blank', 'noopener');
      setStatus('Opened @' + handle + ' on Instagram in a new tab.', href);
      return;
    }
    const searchHref = 'https://www.instagram.com/explore/search/keyword/?q=' + encodeURIComponent(value);
    window.open(searchHref, '_blank', 'noopener');
    setStatus('Instagram does not let this page search. Instagram search opened in a new tab.', searchHref);
  });
})();
</script>
