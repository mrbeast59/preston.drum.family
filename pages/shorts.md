---
layout: page
short_title: Shorts
title: Shorts
permalink: /shorts/
---

<div class="ent-lock-msg">Nothing here yet.</div>

<style>
body.shorts-yt-body {
  background: #0f0f0f !important;
  color: #f1f1f1 !important;
  margin: 0 !important;
  max-width: none !important;
  overflow: hidden !important;
}
body.shorts-yt-body .Body { display: block !important; max-width: none !important; margin: 0 !important; padding: 0 !important; background: #0f0f0f !important; color: #f1f1f1 !important; }
body.shorts-yt-body .Body-header,
body.shorts-yt-body .Page-header,
body.shorts-yt-body .Body-footer { display: none !important; }
body.shorts-yt-body .Body-main,
body.shorts-yt-body .Main { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; width: 100% !important; }
body.shorts-yt-body .Page.shorts-hub-page,
body.shorts-yt-body .Page-content { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; width: 100% !important; line-height: normal; font-variation-settings: normal; }

.shorts-hub {
  --sh-bg: #0f0f0f;
  --sh-panel: #272727;
  --sh-panel-hover: #3a3a3a;
  --sh-ink: #f1f1f1;
  --sh-muted: #aaa;
  --sh-line: rgba(255, 255, 255, .1);
  --sh-red: #ff0000;
  --sh-focus: #3ea6ff;
  box-sizing: border-box;
  color-scheme: dark;
  font-family: Roboto, Arial, "Segoe UI", sans-serif;
  font-size: 14px;
  line-height: 1.4;
  color: var(--sh-ink);
  background: var(--sh-bg);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.shorts-hub *,
.shorts-hub *::before,
.shorts-hub *::after { box-sizing: border-box; }
.shorts-hub [hidden] { display: none !important; }
.shorts-hub button,
.shorts-hub input { font-family: inherit; color: inherit; }
.shorts-hub a { text-decoration: none; }
.shorts-hub img { display: block; max-width: 100%; }
.shorts-hub h2,
.shorts-hub p { margin: 0; font-family: inherit; font-variation-settings: normal; letter-spacing: 0; text-transform: none; }
.shorts-hub :is(a, button, input, [tabindex]):focus-visible { outline: 2px solid var(--sh-focus); outline-offset: 2px; }
.shorts-hub .shorts-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Top bar */
.shorts-hub .shorts-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
  height: 56px;
  margin: 0;
  padding: 0 16px;
  background: var(--sh-bg);
  border-bottom: 1px solid rgba(255, 255, 255, .06);
}
.shorts-hub .shorts-menu-btn,
.shorts-hub .shorts-search-open {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--sh-ink);
  cursor: pointer;
}
.shorts-hub .shorts-menu-btn:hover,
.shorts-hub .shorts-search-open:hover { background: rgba(255, 255, 255, .1); }
.shorts-hub .shorts-menu-btn svg,
.shorts-hub .shorts-search-open svg { display: block; width: 24px; height: 24px; fill: currentColor; }
.shorts-hub .shorts-search-open { display: none; }
.shorts-hub .shorts-logo,
.shorts-hub a.shorts-logo:link,
.shorts-hub a.shorts-logo:visited,
.shorts-hub a.shorts-logo:hover {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 40px;
  padding: 0 4px;
  color: #fff;
  text-decoration: none;
}
.shorts-hub .shorts-logo-mark { display: grid; place-items: center; flex: none; width: 28px; height: 20px; padding: 0 5px; background: var(--sh-red); border-radius: 6px; }
.shorts-hub .shorts-logo-mark svg { display: block; width: 14px; height: 14px; fill: #fff; }
.shorts-hub .shorts-logo-text { color: #fff; font-size: 20px; font-weight: 700; letter-spacing: -.045em; line-height: 1; }
.shorts-hub .shorts-logo-shorts { margin-left: 4px; color: #fff; font-size: 17px; font-weight: 700; letter-spacing: -.02em; line-height: 1; }
.shorts-hub .shorts-bar-center { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; gap: 12px; min-width: 0; padding: 0 16px; }
.shorts-hub .shorts-search { display: flex; align-items: center; flex: 0 1 600px; width: 100%; max-width: 600px; min-width: 0; margin: 0; padding: 0; }
.shorts-hub .shorts-search-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 40px;
  padding: 0 16px;
  border: 1px solid #303030;
  border-right: 0;
  border-radius: 40px 0 0 40px;
  background: #121212;
  color: var(--sh-ink);
  font: inherit;
  font-size: 16px;
  line-height: 24px;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
}
.shorts-hub .shorts-search-input::placeholder { color: #888; opacity: 1; }
.shorts-hub .shorts-search-input:hover { border-color: #444; }
.shorts-hub .shorts-search-input:focus { border-color: #1c62b9; box-shadow: inset 0 0 0 1px #1c62b9; }
.shorts-hub .shorts-search-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 64px;
  height: 40px;
  padding: 0;
  border: 1px solid #303030;
  border-left: 0;
  border-radius: 0 40px 40px 0;
  background: #222;
  color: var(--sh-ink);
  cursor: pointer;
}
.shorts-hub .shorts-search-btn:hover { background: #303030; border-color: #444; color: #fff; }
.shorts-hub .shorts-search-btn svg { display: block; width: 24px; height: 24px; fill: currentColor; }
.shorts-hub .shorts-mic-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .1);
  color: var(--sh-ink);
  cursor: pointer;
}
.shorts-hub .shorts-mic-btn:hover { background: rgba(255, 255, 255, .18); }
.shorts-hub .shorts-mic-btn svg { display: block; width: 20px; height: 20px; fill: currentColor; }
.shorts-hub .shorts-bar-right { flex: none; display: flex; align-items: center; gap: 8px; margin-left: auto; }
.shorts-hub .shorts-page-switch { display: inline-flex; align-items: center; gap: 2px; padding: 2px; background: transparent; border: 1px solid rgba(255, 255, 255, .15); border-radius: 20px; }
.shorts-hub .shorts-page-link,
.shorts-hub a.shorts-page-link:link,
.shorts-hub a.shorts-page-link:visited {
  display: inline-flex;
  align-items: center;
  height: 30px;
  padding: 0 11px;
  border-radius: 16px;
  color: #aaa;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
}
.shorts-hub .shorts-page-link:hover,
.shorts-hub a.shorts-page-link:hover { background: rgba(255, 255, 255, .1); color: #f1f1f1; }
.shorts-hub .shorts-page-link.is-active,
.shorts-hub a.shorts-page-link.is-active:link,
.shorts-hub a.shorts-page-link.is-active:visited { background: #f1f1f1; color: #0f0f0f; }
.shorts-hub .shorts-read-toggle {
  flex: none;
  display: inline-grid;
  place-items: center;
  min-width: 40px;
  height: 40px;
  padding: 0 10px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--sh-ink);
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
}
.shorts-hub .shorts-read-toggle:hover { background: rgba(255, 255, 255, .1); color: #fff; }
.shorts-hub .shorts-read-toggle[aria-pressed="true"] { background: #f1f1f1; color: #0f0f0f; }
.shorts-hub .shorts-profile,
.shorts-hub a.shorts-profile:link,
.shorts-hub a.shorts-profile:visited {
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #7a3fb0;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
}
.shorts-hub .shorts-profile:hover { background: #8b4cc4; }

/* Guide */
.shorts-hub .shorts-side {
  position: fixed;
  left: 0;
  top: 56px;
  bottom: 0;
  z-index: 85;
  width: 240px;
  margin: 0;
  padding: 12px 12px 28px;
  overflow-x: hidden;
  overflow-y: auto;
  background: var(--sh-bg);
  color: var(--sh-ink);
  border-right: 1px solid var(--sh-line);
  transform: translateX(-100%);
  transition: transform .18s ease;
}
.shorts-hub.shorts-side-open .shorts-side { transform: translateX(0); }
.shorts-hub .shorts-side-nav { display: flex; flex-direction: column; gap: 2px; }
.shorts-hub .shorts-side-link {
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--sh-ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
.shorts-hub a.shorts-side-link:link,
.shorts-hub a.shorts-side-link:visited { color: var(--sh-ink); }
.shorts-hub .shorts-side-link:hover { background: rgba(255, 255, 255, .1); }
.shorts-hub .shorts-side-link.is-active { background: rgba(255, 255, 255, .1); font-weight: 500; }
.shorts-hub .shorts-side-link svg { flex: none; width: 24px; height: 24px; fill: currentColor; }
.shorts-hub .shorts-side-rule { height: 1px; margin: 10px 0; background: var(--sh-line); }
.shorts-hub .shorts-side-title { padding: 6px 12px; color: var(--sh-ink); font-size: 15px; font-weight: 500; line-height: 22px; }
.shorts-hub .shorts-side-tools { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 12px; }
.shorts-hub .shorts-side-tool { display: inline-flex; align-items: center; min-height: 32px; padding: 0 10px; border: 0; border-radius: 8px; background: rgba(255, 255, 255, .1); color: var(--sh-ink); font-size: 12px; font-weight: 500; line-height: 16px; cursor: pointer; text-decoration: none; }
.shorts-hub a.shorts-side-tool:link,
.shorts-hub a.shorts-side-tool:visited { color: var(--sh-ink); }
.shorts-hub .shorts-side-tool:hover { background: rgba(255, 255, 255, .18); color: #fff; }
.shorts-hub .shorts-side-tool[aria-pressed="true"] { background: #f1f1f1; color: #0f0f0f; }
.shorts-hub .shorts-side-note { margin: 12px 0 0; padding: 0 12px; color: var(--sh-muted); font-size: 12px; line-height: 18px; }
.shorts-hub .shorts-side-scrim { position: fixed; inset: 56px 0 0; z-index: 84; margin: 0; padding: 0; border: 0; background: rgba(0, 0, 0, .55); cursor: default; }

/* Full-screen feed */
.shorts-hub .shorts-stage {
  position: fixed;
  top: 56px;
  left: 0;
  right: 0;
  height: calc(100vh - 56px);
  height: calc(100dvh - 56px);
  z-index: 10;
  background: radial-gradient(circle at 50% 0%, #191919 0%, var(--sh-bg) 58%);
  overflow: hidden;
  overflow-anchor: none;
}
.shorts-hub .shorts-feed {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  overflow-anchor: none;
  scrollbar-width: none;
  outline: none;
}
.shorts-hub .shorts-feed::-webkit-scrollbar { display: none; }
.shorts-hub .shorts-slide {
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 12px 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  background: transparent;
}
.shorts-hub .shorts-frame {
  position: relative;
  flex: none;
  width: auto;
  height: 100%;
  max-width: 100%;
  aspect-ratio: 9 / 16;
  overflow: hidden;
  border-radius: 16px;
  background: #000;
  box-shadow: 0 18px 50px rgba(0, 0, 0, .5);
  contain: layout paint;
}
.shorts-hub .shorts-poster,
.shorts-hub .shorts-player-host {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  transform: translate(-50%, -50%);
}
.shorts-hub .shorts-poster { z-index: 0; object-fit: cover; user-select: none; -webkit-user-drag: none; }
.shorts-hub .shorts-player-host { z-index: 1; background: transparent; opacity: 0; transition: opacity .18s ease; }
.shorts-hub .shorts-slide.is-active:not(.is-buffering):not(.is-paused):not(.is-error) .shorts-player-host { opacity: 1; }
.shorts-hub .shorts-player-host iframe,
.shorts-hub .shorts-player-host .shorts-player-mount {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  pointer-events: none;
}
.shorts-hub .shorts-tap { position: absolute; inset: 0; z-index: 2; background: transparent; cursor: pointer; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.shorts-hub .shorts-overlay { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; justify-content: flex-end; pointer-events: none; }
.shorts-hub .shorts-overlay::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 70px; background: linear-gradient(180deg, rgba(0, 0, 0, .94) 0%, rgba(0, 0, 0, .76) 58%, rgba(0, 0, 0, 0) 100%); pointer-events: none; }
.shorts-hub .shorts-top { display: flex; align-items: center; padding: 12px 12px 0; pointer-events: none; }
.shorts-hub .shorts-mark { display: inline-flex; align-items: center; gap: 6px; padding: 5px 9px 5px 7px; border-radius: 999px; background: rgba(0, 0, 0, .38); color: #fff; font-size: 13px; font-weight: 700; line-height: 18px; }
.shorts-hub .shorts-mark svg { display: block; width: 18px; height: 18px; fill: #ff3b30; }
.shorts-hub .shorts-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  padding: 52px 10px calc(12px + env(safe-area-inset-bottom, 0px)) 14px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, .55) 45%, rgba(0, 0, 0, .82) 100%);
}
.shorts-hub .shorts-info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; pointer-events: none; }
.shorts-hub .shorts-channel,
.shorts-hub a.shorts-channel:link,
.shorts-hub a.shorts-channel:visited {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  color: #fff;
  pointer-events: auto;
}
.shorts-hub .shorts-avatar { flex: none; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; color: #fff; font-size: 13px; font-weight: 700; line-height: 1; }
.shorts-hub .shorts-channel-name { overflow: hidden; color: #fff; font-size: 14px; font-weight: 600; line-height: 20px; text-overflow: ellipsis; white-space: nowrap; }
.shorts-hub .shorts-channel:hover .shorts-channel-name { text-decoration: underline; }
.shorts-hub .shorts-title { margin: 0; color: #fff; font-size: 15px; font-weight: 500; line-height: 20px; display: -webkit-box; overflow: hidden; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; text-shadow: 0 1px 2px rgba(0, 0, 0, .5); }
.shorts-hub .shorts-meta { margin: 0; color: rgba(255, 255, 255, .82); font-size: 12px; font-weight: 400; line-height: 16px; font-family: inherit; letter-spacing: 0; }
.shorts-hub .shorts-meta:empty { display: none; }
.shorts-hub .shorts-watch-link,
.shorts-hub a.shorts-watch-link:link,
.shorts-hub a.shorts-watch-link:visited {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  margin-top: 2px;
  padding: 7px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .17);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  pointer-events: auto;
}
.shorts-hub .shorts-watch-link:hover,
.shorts-hub a.shorts-watch-link:hover { background: rgba(255, 255, 255, .28); color: #fff; }
.shorts-hub .shorts-watch-link svg { flex: none; width: 14px; height: 14px; fill: currentColor; }
.shorts-hub .shorts-watch-link span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.shorts-hub .shorts-actions { flex: none; display: flex; flex-direction: column; align-items: center; gap: 8px; pointer-events: auto; }
.shorts-hub .shorts-act-btn {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .17);
  color: #fff;
  cursor: pointer;
  transition: background .12s ease, transform .1s ease;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.shorts-hub .shorts-act-btn:hover { background: rgba(255, 255, 255, .28); }
.shorts-hub .shorts-act-btn:active { transform: scale(.94); }
.shorts-hub .shorts-act-btn svg { display: block; width: 22px; height: 22px; fill: currentColor; }

/* Player states */
.shorts-hub .shorts-buffer { position: absolute; top: 50%; left: 50%; z-index: 4; display: none; width: 42px; height: 42px; margin: -21px 0 0 -21px; border: 3px solid rgba(255, 255, 255, .25); border-top-color: #fff; border-radius: 50%; pointer-events: none; animation: shorts-spin .8s linear infinite; }
.shorts-hub .shorts-slide.is-buffering .shorts-buffer { display: block; }
.shorts-hub .shorts-big-play { position: absolute; top: 50%; left: 50%; z-index: 4; display: none; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: rgba(0, 0, 0, .55); color: #fff; transform: translate(-50%, -50%); pointer-events: none; }
.shorts-hub .shorts-big-play svg { display: block; width: 34px; height: 34px; margin-left: 4px; fill: currentColor; }
.shorts-hub .shorts-slide.is-paused .shorts-big-play { display: grid; }
.shorts-hub .shorts-error { position: absolute; inset: 0; z-index: 5; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px; background: rgba(0, 0, 0, .8); color: #fff; text-align: center; font-size: 14px; line-height: 20px; }
.shorts-hub .shorts-slide.is-error .shorts-error { display: flex; }
.shorts-hub .shorts-error p { margin: 0; }
.shorts-hub .shorts-error a,
.shorts-hub a.shorts-error-link:link,
.shorts-hub a.shorts-error-link:visited { display: inline-flex; align-items: center; padding: 8px 14px; border-radius: 999px; background: #f1f1f1; color: #0f0f0f; font-size: 13px; font-weight: 600; }
@keyframes shorts-spin { to { transform: rotate(360deg); } }

/* Loading, hidden setting, empty states */
.shorts-hub .shorts-status { position: absolute; inset: 0; z-index: 6; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px; background: var(--sh-bg); color: var(--sh-muted); text-align: center; font-size: 14px; line-height: 20px; }
.shorts-hub .shorts-spinner { width: 34px; height: 34px; border: 3px solid rgba(255, 255, 255, .2); border-top-color: #fff; border-radius: 50%; animation: shorts-spin .8s linear infinite; }
.shorts-hub .shorts-status-text { margin: 0; max-width: 320px; }
.shorts-hub .shorts-status.is-error .shorts-spinner { display: none; }
.shorts-hub .shorts-status-retry,
.shorts-hub .shorts-hidden-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 0 18px; border: 0; border-radius: 999px; background: #f1f1f1; color: #0f0f0f; font-size: 14px; font-weight: 600; cursor: pointer; }
.shorts-hub .shorts-status-retry:hover,
.shorts-hub .shorts-hidden-btn:hover { background: #fff; }
.shorts-hub .shorts-hidden-note { position: absolute; inset: 0; z-index: 6; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 24px calc(24px + env(safe-area-inset-left, 0px)) calc(24px + env(safe-area-inset-bottom, 0px)); background: var(--sh-bg); color: var(--sh-ink); text-align: center; }
.shorts-hub .shorts-hidden-kicker { margin: 0; color: var(--sh-muted); font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.shorts-hub .shorts-hidden-title { margin: 0; color: #fff; font-size: 22px; font-weight: 700; line-height: 28px; }
.shorts-hub .shorts-hidden-text { margin: 0 0 6px; max-width: 340px; color: var(--sh-muted); font-size: 14px; line-height: 20px; }
.shorts-hub .shorts-hidden-link,
.shorts-hub a.shorts-hidden-link:link,
.shorts-hub a.shorts-hidden-link:visited { display: inline-flex; align-items: center; min-height: 36px; padding: 0 10px; color: #3ea6ff; font-size: 14px; font-weight: 500; }

/* Desktop arrows */
.shorts-hub .shorts-nav { position: absolute; top: 50%; right: max(16px, calc(50% - 290px)); z-index: 7; display: flex; flex-direction: column; gap: 12px; transform: translateY(-50%); }
.shorts-hub .shorts-nav-btn { display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border: 0; border-radius: 50%; background: var(--sh-panel); color: #fff; cursor: pointer; }
.shorts-hub .shorts-nav-btn:hover { background: var(--sh-panel-hover); }
.shorts-hub .shorts-nav-btn:disabled { opacity: .35; cursor: default; background: var(--sh-panel); }
.shorts-hub .shorts-nav-btn svg { display: block; width: 28px; height: 28px; fill: currentColor; }

/* Shorts toast and readable mode */
.shorts-hub .shorts-toast { position: fixed; left: 50%; bottom: calc(24px + env(safe-area-inset-bottom, 0px)); z-index: 95; max-width: calc(100vw - 32px); padding: 9px 14px; border-radius: 8px; background: #f1f1f1; color: #0f0f0f; font-size: 13px; font-weight: 500; line-height: 18px; text-align: center; box-shadow: 0 4px 16px rgba(0, 0, 0, .45); transform: translateX(-50%); }
.shorts-hub.shorts-readable .shorts-title { font-size: 18px; line-height: 24px; -webkit-line-clamp: 3; }
.shorts-hub.shorts-readable .shorts-channel-name { font-size: 16px; line-height: 22px; }
.shorts-hub.shorts-readable .shorts-meta { color: #fff; font-size: 14px; line-height: 20px; }
.shorts-hub.shorts-readable .shorts-watch-link { padding: 9px 14px; font-size: 14px; line-height: 18px; }
.shorts-hub.shorts-readable .shorts-mark { font-size: 15px; }
.shorts-hub.shorts-readable .shorts-side-link { font-size: 15px; }
.shorts-hub.shorts-readable .shorts-side-tool { font-size: 13px; }

/* Phone */
@media (max-width: 860px) {
  .shorts-hub .shorts-bar { gap: 2px; padding: 0 8px; }
  .shorts-hub .shorts-logo { padding: 0 2px; gap: 3px; height: 40px; }
  .shorts-hub .shorts-logo-text { font-size: 18px; }
  .shorts-hub .shorts-logo-shorts { font-size: 15px; margin-left: 1px; }
  .shorts-hub .shorts-bar-center { display: none; position: absolute; left: 0; right: 0; top: 56px; z-index: 90; width: 100%; padding: 8px 12px; gap: 8px; background: var(--sh-bg); border-bottom: 1px solid var(--sh-line); box-shadow: 0 8px 16px rgba(0, 0, 0, .4); }
  .shorts-hub.shorts-search-expanded .shorts-bar-center { display: flex; }
  .shorts-hub .shorts-search { flex: 1 1 auto; max-width: none; }
  .shorts-hub .shorts-search-input { height: 40px; padding: 0 14px; font-size: 16px; }
  .shorts-hub .shorts-search-btn { width: 52px; height: 40px; }
  .shorts-hub .shorts-search-btn svg { width: 22px; height: 22px; }
  .shorts-hub .shorts-mic-btn { width: 40px; height: 40px; }
  .shorts-hub .shorts-search-open { display: grid; width: 40px; height: 40px; }
  .shorts-hub .shorts-page-switch,
  .shorts-hub .shorts-bar .shorts-read-toggle { display: none; }
  .shorts-hub .shorts-bar-right { gap: 4px; }
  .shorts-hub .shorts-profile,
  .shorts-hub a.shorts-profile:link,
  .shorts-hub a.shorts-profile:visited { width: 30px; height: 30px; font-size: 13px; }
  .shorts-hub .shorts-nav { display: none; }
  .shorts-hub .shorts-side { width: 280px; max-width: 86vw; }
}
@media (max-width: 700px) {
  .shorts-hub .shorts-slide { padding: 0; }
  .shorts-hub .shorts-frame { width: 100%; height: 100%; max-width: none; aspect-ratio: auto; border-radius: 0; box-shadow: none; }
  .shorts-hub .shorts-poster,
  .shorts-hub .shorts-player-host { width: 100%; min-width: 0; aspect-ratio: auto; }
  .shorts-hub .shorts-poster { object-fit: contain; background: #000; }
  .shorts-hub .shorts-bottom { padding: 48px 8px calc(10px + env(safe-area-inset-bottom, 0px)) calc(12px + env(safe-area-inset-left, 0px)); }
  .shorts-hub .shorts-act-btn { width: 44px; height: 44px; }
  .shorts-hub .shorts-title { font-size: 14px; line-height: 19px; }
  .shorts-hub .shorts-watch-link { padding: 6px 10px; font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .shorts-hub .shorts-side,
  .shorts-hub .shorts-player-host,
  .shorts-hub .shorts-act-btn { transition: none; }
  .shorts-hub .shorts-spinner,
  .shorts-hub .shorts-buffer { animation-duration: 1.6s; }
}
</style>

<div class="shorts-hub" id="shortsHub">
  <header class="shorts-bar" id="shortsBar">
    <button class="shorts-menu-btn" id="shortsMenuBtn" type="button" aria-label="Guide" aria-haspopup="true" aria-expanded="false" aria-controls="shortsSide">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z"/></svg>
    </button>
    <a class="shorts-logo" href="/entertainment/" aria-label="YouTube home">
      <span class="shorts-logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="shorts-logo-text">YouTube</span>
      <span class="shorts-logo-shorts">Shorts</span>
    </a>
    <div class="shorts-bar-center">
      <form class="shorts-search" id="shortsSearchForm" role="search" action="/entertainment/" method="get">
        <label class="shorts-sr" for="shortsSearchInput">Search</label>
        <input class="shorts-search-input" id="shortsSearchInput" name="q" type="search" placeholder="Search" autocomplete="off" spellcheck="false" enterkeyhint="search">
        <button class="shorts-search-btn" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
      </form>
      <button class="shorts-mic-btn" id="shortsMicBtn" type="button" aria-label="Search" title="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>
      </button>
    </div>
    <div class="shorts-bar-right">
      <nav class="shorts-page-switch" aria-label="Choose a page">
        <a class="shorts-page-link is-active" href="/entertainment/">YouTube</a>
        <a class="shorts-page-link" href="/instagram/">Instagram</a>
      </nav>
      <button class="shorts-read-toggle" id="shortsReadToggle" type="button" aria-pressed="false" aria-label="High contrast and larger text" title="High contrast and larger text"><span aria-hidden="true">Aa</span></button>
      <a class="shorts-profile" href="/" aria-label="Preston’s Site" title="Preston’s Site"><span aria-hidden="true">P</span></a>
      <button class="shorts-search-open" id="shortsSearchOpen" type="button" aria-label="Search" title="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
    </div>
  </header>

  <aside class="shorts-side" id="shortsSide" aria-label="Sidebar">
    <nav class="shorts-side-nav" aria-label="Main">
      <a class="shorts-side-link" href="/entertainment/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 10v10h6v-6h4v6h6V10L12 3z"/></svg><span>Home</span></a>
      <a class="shorts-side-link is-active" href="/shorts/" aria-current="page"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M17.77 10.32l-1.2-.63 1.44-2.5a2.54 2.54 0 0 0-1.08-3.54l-2.8-1.4A2.55 2.55 0 0 0 10.4 3.2L8.9 5.8l-1.6-.8A2.55 2.55 0 0 0 3.76 6.08a2.54 2.54 0 0 0 1.08 3.54l1.2.63-1.4 2.46a2.55 2.55 0 0 0 1.08 3.55l2.8 1.4a2.55 2.55 0 0 0 3.7-1.08l1.45-2.56 1.65.83a2.55 2.55 0 0 0 3.54-1.08 2.54 2.54 0 0 0-1.09-3.54zM10 14.65V9.35l4.6 2.65L10 14.65z"/></svg><span>Shorts</span></a>
    </nav>
    <div class="shorts-side-rule"></div>
    <div class="shorts-side-title">More from this site</div>
    <div class="shorts-side-tools">
      <a class="shorts-side-tool" href="/entertainment/">YouTube</a>
      <a class="shorts-side-tool" href="/instagram/">Instagram</a>
      <button class="shorts-side-tool" id="shortsReadToggleSide" type="button" aria-pressed="false">High contrast text · Aa</button>
    </div>
    <p class="shorts-side-note">Swipe up or down for the next short.</p>
  </aside>
  <button class="shorts-side-scrim" id="shortsSideScrim" type="button" aria-label="Close menu" tabindex="-1" hidden></button>

  <main class="shorts-stage" id="shortsStage">
    <div class="shorts-status" id="shortsStatus" role="status" aria-live="polite">
      <span class="shorts-spinner" aria-hidden="true"></span>
      <p class="shorts-status-text" id="shortsStatusText">Loading shorts…</p>
      <button class="shorts-status-retry" id="shortsRetry" type="button" hidden>Try again</button>
    </div>
    <div class="shorts-feed" id="shortsFeed" tabindex="-1" hidden></div>
    <div class="shorts-hidden-note" id="shortsHiddenNote" hidden>
      <p class="shorts-hidden-kicker">Shorts</p>
      <h2 class="shorts-hidden-title">Shorts are hidden</h2>
      <p class="shorts-hidden-text">The “Hide shorts” switch is on. Turn it off to watch the Shorts feed.</p>
      <button class="shorts-hidden-btn" id="shortsShowBtn" type="button">Show shorts</button>
      <a class="shorts-hidden-link" href="/entertainment/">Back to YouTube</a>
    </div>
    <div class="shorts-nav" id="shortsNav" hidden>
      <button class="shorts-nav-btn" id="shortsPrev" type="button" aria-label="Previous short" title="Previous short"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg></button>
      <button class="shorts-nav-btn" id="shortsNext" type="button" aria-label="Next short" title="Next short"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg></button>
    </div>
  </main>
  <div class="shorts-toast" id="shortsToast" role="status" aria-live="polite" hidden></div>
</div>

<script>
(() => {
  'use strict';
  if (!document.documentElement.classList.contains('ent-unlocked')) return;
  const hub = document.getElementById('shortsHub');
  if (!hub) return;
  document.body.classList.add('shorts-yt-body');
  const pageWrap = hub.closest ? hub.closest('.Page') : null;
  if (pageWrap) pageWrap.classList.add('shorts-hub-page');
  const $ = (id) => document.getElementById(id);

  const HIDE_SHORTS_KEY = 'entHideShortsV1';
  const MUTE_KEY = 'entVideoMutedV1';
  const READ_KEY = 'entReadableText';
  const CACHE_KEY = 'entShortsCacheV1';
  const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  const ATOM = 'http://www.w3.org/2005/Atom';
  const YT_NS = 'http://www.youtube.com/xml/schemas/2015';
  const MEDIA = 'http://search.yahoo.com/mrss/';
  const FEED_WORKERS = 10;
  const FEED_TIMEOUT = 9000;
  const FETCH_DEADLINE = 22000;
  const AVATAR_COLORS = ['#c42432', '#1c62b9', '#147a52', '#b0601c', '#7a3fb0', '#0f7c8a', '#a12b6f', '#5c6b16'];
  const CREATORS = ([["UCpn_ODet9knMmEj5DB0_KnQ","Kanel Joseph"],["UCY4xpHkk6y-cBmdjWzwPANg","Mr Eugene"],["UC20jNzrpIYyT2ZUrtVaBkbA","Kanel Jr"],["UCS9nS3wUIPqPIDKwTDuXLVg","Kanel Burner"],["UCGfakVNyDRDqzFy5F7Hl88A","Kanel Joseph Vods"],["UCYC5gGiIWF2qyFtAD7ZKe0w","Kanel Joseph Shorts"],["UCYtsL6yATRwf7XuvyIfx8Lw","Ernest Eats"],["UCGRryxFxjXbVAtBPE9EbyMg","Joe Bart"],["UCvj3hNvwrEgTRkeut7_cBAQ","JiDion"],["UC8pOnl4XYXcKfZ_aWBO0o_A","JiDionPremium"],["UCrR-9qug_zHoiBBGTXGP2Hw","Family Friendly"],["UCEYLdM2bdhmw-TS3c0TjFNw","Patty Mayo"],["UCX6OQ3DkcsbYNE6H8uQQuVA","MrBeast"],["UCyps-v4WNjWDnYRKmZ4BUGw","Airrack"],["UC-lHJZR3Gqxm24_Vd_AJ5Yw","PewDiePie"],["UCbp9MyKCTEww4CxEzc_Tp0Q","Stokes Twins"],["UCq8DICunczvLuJJq414110A","Zach King"],["UCnmGIkw-KdI0W5siakKPKog","Ryan Trahan"],["UCpB959t8iPrxQWj7G6n0ctQ","SSSniperWolf"],["UCfw8x3VR-ElcaWW2Tg_jgSA","Rebecca Zamolo"],["UCwIWAbIeu0xI0ReKWOcw3eg","Unspeakable"],["UCPuEAY09CtdTzFNWuqVZgDw","Topper Guild"],["UCh7EqOZt7EvO2osuKbIlpGg","Lachlan"],["UCJZam2u1G0syq3kyqrCXrNw","PrestonPlayz"],["UCk8GzjMOrta8yxDcKfylJYw","Kids Diana Show"],["UCJplp5SjeGSdVdwsfb9Q7lQ","Like Nastya"],["UCvlE5gTbOvjiolFlEm-c_Ow","Vlad and Niki"],["UCbCmjCuTUZos6Inko4u57UQ","Cocomelon"],["UCoEmptob-eEGKk18c2VplJg","Kai Cenat"],["UCbKWv2x9t6u8yZoB3KcPtnw","Alan Becker"],["UCsooa4yRKGN_zEE8iknghZA","TED-Ed"],["UCY1kMZp36IQSyNx_9h4mpCg","Mark Rober"],["UCRijo3ddMTht_IHyNSNXpNQ","Dude Perfect"],["UCsXVk37bltHxD1rDPwtNM8Q","Kurzgesagt"],["UC5gxP-2QqIh_09djvlm9Xcg","Alan's Universe"],["UC4-79UOlP48-QNGgCko5p2g","MrBeast 2"],["UCWsDFcIhY2DBi3GB5uykGXA","IShowSpeed"],["UCIPPMRA040LQr5QPyJEbmXA","MrBeast Gaming"],["UCwVg9btOceLQuNCdoQk9CXg","Ben Azelart"],["UCQIUhhcmXsu6cN6n3y9-Pww","Jesser"],["UC56D-IHcUvLVFTX_8NpQMXg","Brent Rivera"],["UChGJGhZ9SOOHvBB0Y4DOO_w","Ryan's World"],["UCUaT_39o1x6qWjz7K2pWcgw","Beast Reacts"],["UCTkXRDQl0luXxVQrRQvWS6w","Dream"],["UCYzPXprvl5Y-Sf0g4vX-m6g","Jacksepticeye"],["UCl_P0sCqxOdQpMwuajdXkRg","Diana and Roma"],["UCS5Oz6CHmeoF7vSad0qqXfw","DanTDM"],["UC_hK9fOxyy_TM8FJGXIyG8Q","Dhar Mann"],["UCC-RHF_77zQdKcA75hr5oTQ","FGTeeV"],["UCke6I9N4KfC968-yRcd5YRg","SSundee"],["UCzYfz8uibvnB7Yc1LjePi4g","Aphmau"],["UCG8rbF3g2AMX70yOd8vqIZg","Logan Paul"],["UCDogdKl7t7NHzQ95aEwkdMw","Sidemen"],["UCAW-NpUFkMyCNrvRSSGIvDQ","Ninja"],["UC0DZmkupLYwc0yDsfocLh0A","Jelly"],["UCMiJRAwDNSNzuYeN2uWa0pA","Mrwhosetheboss"],["UCBJycsmduvYEL83R_U4JriQ","Marques Brownlee"],["UCHnyfMqiRRG1u-2MsSQLbXA","Veritasium"],["UCcgVECVN4OKV6DH1jLkqmcA","Jake Paul"],["UCo8bcnLyZH8tBIH9V1mLgqQ","TheOdd1sOut"],["UCdC0An4ZPNr_YiFiYoVbwaw","Daily Dose Of Internet"],["UCGmnsW623G1r-Chmo5RB4Yw","KSI"],["UCxsk7hqE_CwZWGEJEkGanbA","KreekCraft"],["UCmh5gdwCx6lN7gEC20leNVA","David Dobrik"],["UCXuqSBlHAE6Xw-yeJA0Tunw","Linus Tech Tips"],["UC5p_l5ZeB_wGjO_yDXwiqvw","TommyInnit"],["UCR9Gcq0CMm6YgTzsDxAxjOQ","Grian"],["UCzTlXb7ivVzuFlugVCv3Kvg","LDShadowLady"],["UC4qdHN4zHhd4VvNy3zNgXPA","SmallishBeans"],["UCFKDEp9si4RmHFWJW1vYsMA","EthosLab"],["UCUBsjvdHcwZd3ztdY1Zadcw","GeminiTay"],["UCodkNmk9oWRTIYZdr_HuSlg","GoodTimesWithScar"],["UClu2e7S8atp6tG2galK9hgg","BdoubleO100"],["UCU9pX8hKcrx06XfOB-VQLdw","Xisumavoid"],["UCu17Sme-KE87ca9OTzP0p7g","VintageBeef"],["UCxucf8O8itcmkqu3d7yUavg","Smajor"],["UC6XAct-Bus4x3mYz3VC_HUw","Solidarity"],["UCuMJPFqazQI4SofSFEd-5zA","impulseSV"],["UC4YUKOBld2PoOLzk0YZ80lw","Tango Tek"],["UC3-8qZ-rZvlSVWwkHoeelCA","TheMythicalSausage"],["UC4O9HKe9Jt5yAhKuNv3LXpQ","docm77"],["UCg-HvGLsfJ-7P_f9kUuWuiQ","Shubble"],["UCgGjBqZZtAjxfpGSba7d6ww","Pixlriffs"],["UC1GJ5aeqpEWklMBQ3oXrPQQ","PearlescentMoon"],["UC9lJXqw4QZw-HWaZH6sN-xw","cubfan135"],["UCrEtZMErQXaSYy_JDGoU5Qw","iJevin"],["UCDpdtiUfcdUCzokpRWORRqA","Rendog"],["UCKEJZ-dqIA03evnzEy1_owg","Welsknight"],["UCuQYHhF6on6EXXO-_i_ClHQ","FalseSymmetry"],["UCPK5G4jeoVEbUp5crKJl6CQ","ZedaphPlays"],["UCcJgOennb0II4a_qi9OMkRA","Keralis"],["UC_GQ4mac4oN3wl1UdbFuTEA","ibxtoycat"],["UCUxzwCjOUhswNDsLA5ux0IQ","SilentWhisperer"],["UCFrVj6wBM42y3XuKCAj8n5A","SB737"],["UC9FkeEFIGd9FXRfxpTltXYA","Luke TheNotable"],["UCIVSqoHCUN1XdEpiVItxfoQ","aCookieGod"],["UC-g_O9HWb5B0rVDG1hLd5Hw","EYstreem"],["UCwqJYTxm3FAZXeV58EdFcRQ","fWhip"],["UCiSVf-UpLC9rRjAT1qRTW0g","Forge Labs"],["UCSOhRA9nE6wNLHlYF2XdsvA","WelcominTV"],["UCVtz3s3FUxVxBgPl2OWtIJQ","Farzy"],["UCH_y9b1Giqv5KbKqQ_XkAKg","Tootsie"],["UCFYhYSwQduqpjXgraIH0wEg","Wrld"],["UCM-griDiY16_LqjS647XgRg","Fru"],["UCJ3wC_LyLPOrwhLpBu6KtnA","unsorted guy"],["UCAb5fqk2815yU_6q-xS80Pw","ShadowMech"],["UCMaGRL-UnufF-eIcPObFdXQ","That Chief Guy"],["UCi5-loC4B9rCp9oxXvFPCnw","Skippy T"],["UCRVoTH3j2f7ScttHA896few","OkRobert"],["UCkYFUtP8H6wtaHziy0ZJ-Xg","Sneve"],["UCLsJV3jQb7C63OLmsuPGuTQ","Snifferish"],["UCsKGJBIR_ebsTIWzv39P-iw","Dactus"],["UC9OABighzB6Qr5OAOm5RLdA","Beppo"],["UC8hNLyX7ZIj59YZET9blxpw","Legundo"],["UChFur_NwVSbUozOcF_F2kMg","Mumbo Jumbo"],["UCRJBLIR5E1bfDmq3kAzRpeg","Mogswamp"],["UCj4zC1Hfj-uc90FUXzRamNw","Phoenix SC"],["UCLdQc5zUbFpM4Y0iKfESDTA","Shulkercraft"],["UCV8XYKE0Y1eQDSzbJFUbj5A","Jeracraft"],["UC28FPve5TtZ469khubfiAPw","JC Playz"],["UCgVWsL9Do0tKUPBD5GpIKZw","Eyecraftmc"],["UC1ANc72wQdusmOHwOL1-93g","BlueNerd"],["UCYsoTC13yJNQRIsntEygEGQ","CraftyMasterman"],["UCz28y3fThmxHaIh7Zl-i6KA","mattbatwings"],["UCoP6dSvAc9886Y4DrMF-QWA","wykull"],["UCeprnLp3l8oZPAig8XjVLnA","Avomance"],["UC_DO2NaWI-OWnjnvqB5U1bw","Building Every Block"],["UCCsif9HIEEIuFbXIg8ftkBQ","MegRae"],["UC3wXNek0WLlrsirz2oz-UEQ","Knarfy"],["UCgpaD9_zC7AIX_vO08y-PEQ","Kiply"],["UCaLLP6hdd6_Dzu68jP2xNfg","Doodle"],["UCNnYaoXfEcBt3SdRKPpDrxQ","Henwy"],["UC_cvTMeip9po2hZdF3aBXrA","BeckBroJack"],["UCETZ7OiW7-wqwb-6hsz3C4w","Bionic"],["UC0h07r_UgTD0Tc-Dn5XLX3g","Wisp"],["UClCvmntMJCrerMDSc1WQGNg","Omz"],["UCTn7pr9tqS0ySAB2UyXse6w","Nico"],["UCBGp_XPj3Oudk207UNw_tAg","Doni Bobes"],["UC14fB9eWBu579yRWLUhbFdQ","SystemZee"],["UCpHCfDBZ3AJyuofz6DHy-ew","Dash"],["UCtdiQggglEvrKsUtJKzjGoQ","Frosty"],["UCRssngNOZ9DN2uAU18sLiUQ","Lynix"],["UC2vQdergcFuZIZ5ufQiPnbg","CaylusCraft"],["UCVJySEgGPUCnSCrtAmWiKcw","TechyCraft"],["UC8uA7pvD52YlcqTsjpH_Wzg","ShadowApples"],["UClmdJ2bwqHjZONP9rIK7geA","ChosenArchitect"],["UC_ViSsVg_3JUDyLS3E2Un5g","Direwolf20"],["UCHMaWSgPAVlLohSt1MSZ1ag","Dejojotheawsome"],["UC0j-CFvERlzPYwB7M5-blow","Kratzy"],["UCCSM9UVNCJ1Pv2OtAw1Dt1A","Stubaroo"],["UCsWwltHud8jAo7txdIOqMSg","Chiefxd"],["UC6Wl77tvLJCAZDlzq2CWJhg","Vivilly"],["UCgTaH6nm8sby0hpb2DSKNhg","Boffy"],["UCSbuOIo2E2IVg3_zA1k2DTQ","Puff"],["UC_n5UHs6zzvykqtxNru_Q8A","Lord0wnage"],["UCPLMPHT-d8GZOqL_AHJFdQQ","Parrot"],["UCiVJZlfcmWMUiXv5oywnDhQ","Wifies"],["UC1HL3TABt6QGd_P857BH_CA","Evbo"],["UCk2uxbWi5py_iJXaEsh2YRA","Spoke"],["UCkzzNLnuM-VsATWC53ehwOQ","Wemmbu"],["UChsvwjv3ApZNAz3oeiUAWWQ","JoofyLooby"],["UCzrlI6MuQz0IzprmuUZb8-Q","Ethobot"],["UCss_0YiNRBiQzFLt2dosZIg","SpeedSilver"],["UCnesGE3TRvAYfTa88hukm8A","Couriway"],["UCAdKNsVKLW1xWNpy4eB_5AQ","Feinberg"],["UCuqy6M-rLvfFdwowQA0lvhA","skycrab1"],["UCjxYLcdkhwp9k7ESm05Nznw","GradientGray"],["UCPinQThWHALAiIx2hhd-_yA","Lewis Fulham"],["UCCfM4nXbT4cVDjezVy2cF4Q","Rovant"],["UCAY1zuglywKo5de91EqMwuw","Minecraft and Chill"],["UCwWy7O-2yNg5t7-zCHKTd_Q","akirby80"],["UCrRy4ctQaCOan1o1z5KD2iA","Cubinized"],["UC7bVlM2CaxO7SzhQ-a_vCrg","ShowMe7"],["UCkjxZqW8zRi4rexA3TMvmrA","ECKOSOLDIER"],["UC7WemAhaeST5vzIXylQUkdw","tinymacdude"],["UC0eLBYhxW9HC0P9PXQ73mpQ","Cash"],["UCiZ2z8F8ilr6SC7lOaxAQ4g","camman18"],["UC3xZYc4SZUGfRERIvDRGqDQ","Skip the Tutorial"],["UCI6iuVp86M118Pa2_0NcjOw","CheapPickle"],["UCKGNVB2moP-zeAWPmw8HvAA","Craftee"],["UC_NqVr5AA1vziN0ZLR-QiLw","Milo and Chip"],["UCharrcPjOA4XLCVcfkyepDg","Firelight"],["UCQFREgqmtkYbI7o9xvEuA-g","Wallibear"],["UCbgZxm7tHvQLPUjTilqVGxQ","estabr0k"],["UCwIJRobfWmPX6uR8TM6ob1w","SenaVD"],["UCi4oaPnysjad4Vb5G_8SkFg","BLOX"],["UC2o-IioLi5ijTLqwiqC8tdQ","Noxcrew"],["UCz07zICd6eyfy6TMkRucGeA","Felizio"],["UCJHBJ7F-nAIlMGolm0Hu4vg","Maizen"],["UCj5i58mCkAREDqFWlhaQbOw","Stampy"],["UCshoKvlZGZ20rVgazZp5vnQ","CaptainSparklez"],["UCrYnLkVfvVf0Qy0YOUQdk2A","JeromeASF"]]).map((pair) => ({ id: pair[0], name: pair[1] }));

  const ICON = {
    shorts: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M17.77 10.32l-1.2-.63 1.44-2.5a2.54 2.54 0 0 0-1.08-3.54l-2.8-1.4A2.55 2.55 0 0 0 10.4 3.2L8.9 5.8l-1.6-.8A2.55 2.55 0 0 0 3.76 6.08a2.54 2.54 0 0 0 1.08 3.54l1.2.63-1.4 2.46a2.55 2.55 0 0 0 1.08 3.55l2.8 1.4a2.55 2.55 0 0 0 3.7-1.08l1.45-2.56 1.65.83a2.55 2.55 0 0 0 3.54-1.08 2.54 2.54 0 0 0-1.09-3.54zM10 14.65V9.35l4.6 2.65L10 14.65z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    volume: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05a4.47 4.47 0 0 0 2.5-4.02zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zM19 12c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>',
    watch: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>'
  };

  const feedEl = $('shortsFeed');
  const statusEl = $('shortsStatus');
  const statusText = $('shortsStatusText');
  const retryBtn = $('shortsRetry');
  const hiddenNote = $('shortsHiddenNote');
  const showBtn = $('shortsShowBtn');
  const navWrap = $('shortsNav');
  const prevBtn = $('shortsPrev');
  const nextBtn = $('shortsNext');
  const toastEl = $('shortsToast');
  const sideEl = $('shortsSide');
  const sideScrim = $('shortsSideScrim');
  const menuBtn = $('shortsMenuBtn');
  const readToggle = $('shortsReadToggle');
  const readToggleSide = $('shortsReadToggleSide');
  const searchForm = $('shortsSearchForm');
  const searchInput = $('shortsSearchInput');
  const searchOpenBtn = $('shortsSearchOpen');
  const micBtn = $('shortsMicBtn');

  let hideShorts = false;
  try { hideShorts = localStorage.getItem(HIDE_SHORTS_KEY) === '1'; } catch (e) {}
  let items = [];
  let slides = [];
  const players = new Map();
  let activeIndex = -1;
  let muted = true;
  try {
    const savedMuted = localStorage.getItem(MUTE_KEY);
    if (savedMuted === '0') muted = false;
    else if (savedMuted === '1') muted = true;
  } catch (e) {}
  let userPaused = false;
  let hiddenPause = false;
  let started = false;
  let loadingToken = 0;
  let scrollTimer = 0;
  let scrollRaf = 0;
  let resizeTimer = 0;
  let toastTimer = 0;
  let ytApiPromise = null;

  function makeEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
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

  function ageText(time) {
    const stamp = Number(time);
    if (!Number.isFinite(stamp) || stamp <= 0) return '';
    const diff = Math.max(0, Date.now() - stamp);
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return minutes === 1 ? '1 minute ago' : minutes + ' minutes ago';
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return hours === 1 ? '1 hour ago' : hours + ' hours ago';
    const days = Math.floor(hours / 24);
    if (days < 14) return days === 1 ? '1 day ago' : days + ' days ago';
    if (days < 60) {
      const weeks = Math.max(1, Math.round(days / 7));
      return weeks === 1 ? '1 week ago' : weeks + ' weeks ago';
    }
    const months = Math.max(2, Math.round(days / 30.4375));
    if (months < 12) return months + ' months ago';
    const years = Math.max(1, Math.round(days / 365.25));
    return years === 1 ? '1 year ago' : years + ' years ago';
  }

  function avatarColor(name) {
    const text = String(name || 'YouTube');
    let hash = 0;
    for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
  }

  function initialOf(name) {
    const text = String(name || '').trim();
    return text ? text.charAt(0).toUpperCase() : 'Y';
  }

  function compareItems(a, b) {
    const diff = (Number(b.publishedAt) || 0) - (Number(a.publishedAt) || 0);
    if (diff) return diff;
    return String(a.videoId).localeCompare(String(b.videoId));
  }

  function getOrigin() {
    const origin = window.location.origin;
    return /^https?:\/\//.test(origin) ? origin : '';
  }

  function announce(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
  }

  function parseXmlFeed(text, creator) {
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    if (!doc || doc.getElementsByTagName('parsererror').length) throw new Error('Bad feed');
    const entries = Array.from(doc.getElementsByTagNameNS(ATOM, 'entry'));
    const out = [];
    entries.forEach((entry) => {
      const links = Array.from(entry.getElementsByTagNameNS(ATOM, 'link'));
      const linkEl = links.find((node) => /\/shorts\//.test(node.getAttribute('href') || ''));
      if (!linkEl) return;
      const href = linkEl.getAttribute('href') || '';
      const idEl = entry.getElementsByTagNameNS(YT_NS, 'videoId')[0];
      const fromLink = /\/shorts\/([A-Za-z0-9_-]{11})/.exec(href);
      const id = idEl && idEl.textContent ? idEl.textContent.trim() : (fromLink ? fromLink[1] : '');
      if (!VIDEO_ID.test(id)) return;
      const titleEl = entry.getElementsByTagNameNS(ATOM, 'title')[0];
      const title = titleEl ? titleEl.textContent.trim() : '';
      if (!title) return;
      const authorEl = entry.getElementsByTagNameNS(ATOM, 'name')[0];
      const author = authorEl && authorEl.textContent.trim() ? authorEl.textContent.trim() : creator.name;
      const publishedEl = entry.getElementsByTagNameNS(ATOM, 'published')[0];
      const publishedAt = Date.parse(publishedEl ? publishedEl.textContent.trim() : '');
      const statsEl = entry.getElementsByTagNameNS(MEDIA, 'statistics')[0];
      const views = statsEl ? Number(statsEl.getAttribute('views')) : 0;
      out.push({
        videoId: id,
        title: title,
        author: author || 'YouTube',
        viewCount: Number.isFinite(views) && views > 0 ? views : 0,
        publishedAt: Number.isFinite(publishedAt) && publishedAt > 0 ? publishedAt : 0,
        channelId: creator.id,
        channelName: creator.name
      });
    });
    return out;
  }

  function parseJsonFeed(data, creator) {
    if (!data || data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('Bad data');
    const feedAuthor = data.feed && typeof data.feed.author === 'string' ? data.feed.author.trim() : '';
    const out = [];
    data.items.forEach((item) => {
      if (!item || typeof item !== 'object') return;
      const link = typeof item.link === 'string' ? item.link : '';
      if (!/\/shorts\//.test(link)) return;
      const guid = typeof item.guid === 'string' ? item.guid : '';
      const match = /^yt:video:([A-Za-z0-9_-]{11})$/.exec(guid) || /(?:\/shorts\/|\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(link);
      const id = match ? match[1] : '';
      if (!VIDEO_ID.test(id)) return;
      const title = typeof item.title === 'string' ? item.title.trim() : '';
      if (!title) return;
      const author = typeof item.author === 'string' && item.author.trim() ? item.author.trim() : (feedAuthor || creator.name);
      const rawDate = typeof item.pubDate === 'string' ? item.pubDate.trim() : '';
      let when = NaN;
      if (rawDate) {
        when = Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(rawDate) ? rawDate : rawDate.replace(' ', 'T') + 'Z');
        if (!Number.isFinite(when)) when = Date.parse(rawDate);
      }
      out.push({
        videoId: id,
        title: title,
        author: author || 'YouTube',
        viewCount: 0,
        publishedAt: Number.isFinite(when) && when > 0 ? when : 0,
        channelId: creator.id,
        channelName: creator.name
      });
    });
    return out;
  }

  function sourceFetch(source, creator, deadline) {
    if (Date.now() > deadline) return Promise.reject(new Error('Time up'));
    const controller = new AbortController();
    const timer = setTimeout(() => { try { controller.abort(); } catch (e) {} }, FEED_TIMEOUT);
    return fetch(source.url, { signal: controller.signal, headers: { Accept: source.xml ? 'application/xml, text/xml' : 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error('Server error');
        if (source.xml) return res.text().then((text) => parseXmlFeed(text, creator));
        return res.json().then((data) => parseJsonFeed(data, creator));
      })
      .finally(() => clearTimeout(timer));
  }

  function fetchCreatorShorts(creator, deadline) {
    const feedUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + encodeURIComponent(creator.id);
    const sources = [
      { xml: true, url: 'https://proxy.piped.private.coffee/feeds/videos.xml?channel_id=' + encodeURIComponent(creator.id) + '&host=www.youtube.com' },
      { xml: true, url: 'https://api.allorigins.win/raw?url=' + encodeURIComponent(feedUrl) },
      { xml: false, url: 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feedUrl) }
    ];
    const attempt = (index) => {
      if (index >= sources.length || Date.now() > deadline) return Promise.reject(new Error('No feed'));
      return sourceFetch(sources[index], creator, deadline).catch(() => attempt(index + 1));
    };
    return attempt(0).then((list) => ({ list: list })).catch(() => ({ list: [], failed: true }));
  }

  function loadCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      const list = data && Array.isArray(data.items) ? data.items.filter((it) => it && VIDEO_ID.test(it.videoId || '') && typeof it.title === 'string' && it.title) : [];
      if (!list.length) return null;
      return list.sort(compareItems);
    } catch (e) { return null; }
  }

  function saveCache(list) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), items: list })); } catch (e) {}
  }

  function fetchAllShorts() {
    const token = ++loadingToken;
    const total = CREATORS.length;
    const deadline = Date.now() + FETCH_DEADLINE;
    let finished = 0;
    let failed = 0;
    let next = 0;
    const map = new Map();
    const updateProgress = () => {
      if (token === loadingToken && !statusEl.hidden) statusText.textContent = 'Loading shorts… ' + finished + ' of ' + total + ' creators';
    };
    const worker = () => {
      if (token !== loadingToken || next >= total || Date.now() > deadline) return Promise.resolve();
      const creator = CREATORS[next++];
      return fetchCreatorShorts(creator, deadline).then((res) => {
        if (token !== loadingToken) return;
        finished++;
        if (res.failed) failed++;
        if (res.list && res.list.length) {
          res.list.forEach((item) => { if (!map.has(item.videoId)) map.set(item.videoId, item); });
        }
        if (finished % 6 === 0 || finished === total) updateProgress();
        return worker();
      });
    };
    const workers = [];
    for (let i = 0; i < Math.min(FEED_WORKERS, total); i++) workers.push(worker());
    return Promise.all(workers).then(() => {
      if (token !== loadingToken) return null;
      return { list: Array.from(map.values()).sort(compareItems), failed: failed };
    });
  }

  function showLoading() {
    statusEl.hidden = false;
    statusEl.classList.remove('is-error');
    statusText.textContent = 'Loading shorts… 0 of ' + CREATORS.length + ' creators';
    retryBtn.hidden = true;
    hiddenNote.hidden = true;
    feedEl.hidden = true;
    navWrap.hidden = true;
  }

  function showLoadError() {
    statusEl.hidden = false;
    statusEl.classList.add('is-error');
    statusText.textContent = 'Could not load shorts. Check your connection and try again.';
    retryBtn.hidden = false;
    feedEl.hidden = true;
    navWrap.hidden = true;
  }

  function showHiddenNote() {
    hiddenNote.hidden = false;
    statusEl.hidden = true;
    feedEl.hidden = true;
    navWrap.hidden = true;
  }

  function buildSlide(item, index, total) {
    const slide = makeEl('section', 'shorts-slide');
    slide.dataset.index = String(index);
    slide.dataset.videoId = item.videoId;
    slide.setAttribute('aria-label', (index + 1) + ' of ' + total + ': ' + item.title + ' by ' + item.author);
    const frame = makeEl('div', 'shorts-frame');
    const poster = makeEl('img', 'shorts-poster');
    poster.alt = '';
    poster.decoding = 'async';
    poster.loading = index < 2 ? 'eager' : 'lazy';
    poster.src = 'https://i.ytimg.com/vi/' + item.videoId + '/oar2.jpg';
    poster.addEventListener('error', () => {
      const step = poster.dataset.fallback || '';
      if (!step) { poster.dataset.fallback = '1'; poster.src = 'https://i.ytimg.com/vi/' + item.videoId + '/oardefault.jpg'; }
      else if (step === '1') { poster.dataset.fallback = '2'; poster.src = 'https://i.ytimg.com/vi/' + item.videoId + '/hqdefault.jpg'; }
    });
    const host = makeEl('div', 'shorts-player-host');
    const tap = makeEl('div', 'shorts-tap');
    tap.setAttribute('role', 'button');
    tap.setAttribute('aria-label', 'Pause ' + item.title);
    tap.tabIndex = -1;
    tap.addEventListener('click', () => togglePlay(index));
    const buffer = makeEl('div', 'shorts-buffer');
    buffer.setAttribute('aria-hidden', 'true');
    const bigPlay = makeEl('div', 'shorts-big-play');
    bigPlay.setAttribute('aria-hidden', 'true');
    bigPlay.innerHTML = ICON.play;
    const errorBox = makeEl('div', 'shorts-error');
    const errText = makeEl('p', '', 'This short cannot play here.');
    const errLink = makeEl('a', 'shorts-error-link', 'Watch on YouTube ↗');
    errLink.href = 'https://www.youtube.com/shorts/' + encodeURIComponent(item.videoId);
    errLink.target = '_blank';
    errLink.rel = 'noopener';
    errorBox.append(errText, errLink);
    const overlay = makeEl('div', 'shorts-overlay');
    const bottom = makeEl('div', 'shorts-bottom');
    const info = makeEl('div', 'shorts-info');
    const channel = makeEl('a', 'shorts-channel');
    channel.href = '/entertainment/?channel=' + encodeURIComponent(item.channelId || '');
    channel.setAttribute('aria-label', 'Open channel ' + (item.author || item.channelName || 'YouTube'));
    const avatar = makeEl('span', 'shorts-avatar', initialOf(item.author || item.channelName));
    avatar.style.background = avatarColor(item.author || item.channelName);
    avatar.setAttribute('aria-hidden', 'true');
    const channelName = makeEl('span', 'shorts-channel-name', item.author || item.channelName || 'YouTube');
    channel.append(avatar, channelName);
    const title = makeEl('h2', 'shorts-title', item.title || 'Untitled short');
    const meta = makeEl('p', 'shorts-meta', [formatViews(item.viewCount), ageText(item.publishedAt)].filter(Boolean).join(' · '));
    const watchLink = makeEl('a', 'shorts-watch-link');
    watchLink.href = '/entertainment/?v=' + encodeURIComponent(item.videoId) + '&title=' + encodeURIComponent(item.title || '') + '&author=' + encodeURIComponent(item.author || '');
    watchLink.setAttribute('aria-label', 'Watch ' + (item.title || 'this short') + ' on the YouTube page');
    watchLink.innerHTML = ICON.watch + '<span>Watch on YouTube page</span>';
    info.append(channel, title, meta, watchLink);
    const actions = makeEl('div', 'shorts-actions');
    const playBtn = makeEl('button', 'shorts-act-btn shorts-play-btn');
    playBtn.type = 'button';
    playBtn.innerHTML = ICON.pause;
    playBtn.setAttribute('aria-label', 'Pause ' + (item.title || 'short'));
    playBtn.title = 'Pause';
    playBtn.addEventListener('click', () => togglePlay(index));
    const soundBtn = makeEl('button', 'shorts-act-btn shorts-sound-btn');
    soundBtn.type = 'button';
    soundBtn.innerHTML = muted ? ICON.mute : ICON.volume;
    soundBtn.setAttribute('aria-pressed', muted ? 'false' : 'true');
    const soundLabel = muted ? 'Turn sound on' : 'Mute sound';
    soundBtn.setAttribute('aria-label', soundLabel);
    soundBtn.title = soundLabel;
    soundBtn.addEventListener('click', () => toggleMute(index));
    actions.append(playBtn, soundBtn);
    bottom.append(info, actions);
    overlay.append(bottom);
    frame.append(poster, host, tap, buffer, bigPlay, errorBox, overlay);
    slide.append(frame);
    return { item: item, index: index, el: slide, frame: frame, host: host, tap: tap, playBtn: playBtn, soundBtn: soundBtn };
  }

  function applyList(list, preserveId) {
    const currentId = preserveId || (activeIndex >= 0 && items[activeIndex] ? items[activeIndex].videoId : '');
    Array.from(players.keys()).forEach((index) => destroyPlayer(index));
    players.clear();
    activeIndex = -1;
    userPaused = false;
    hiddenPause = false;
    items = list;
    slides = [];
    const frag = document.createDocumentFragment();
    list.forEach((item, index) => {
      const refs = buildSlide(item, index, list.length);
      slides.push(refs);
      frag.append(refs.el);
    });
    feedEl.replaceChildren(frag);
    feedEl.hidden = false;
    statusEl.hidden = true;
    statusEl.classList.remove('is-error');
    retryBtn.hidden = true;
    hiddenNote.hidden = true;
    navWrap.hidden = false;
    let target = 0;
    if (currentId) {
      const found = items.findIndex((it) => it.videoId === currentId);
      if (found >= 0) target = found;
    }
    clearTimeout(scrollTimer);
    scrollTimer = 0;
    feedEl.scrollTop = target * (feedEl.clientHeight || 1);
    setActive(target, { force: true });
    updateArrows();
  }

  function loadYtApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      let done = false;
      let timer = 0;
      let script = null;
      const fail = (error) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (script && script.parentNode) script.parentNode.removeChild(script);
        ytApiPromise = null;
        reject(error);
      };
      window.onYouTubeIframeAPIReady = function () {
        if (done) return;
        if (typeof previous === 'function') { try { previous(); } catch (e) {} }
        if (window.YT && window.YT.Player) {
          done = true;
          clearTimeout(timer);
          resolve();
        } else {
          fail(new Error('Bad YouTube player'));
        }
      };
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => fail(new Error('Could not load YouTube player'));
      timer = setTimeout(() => fail(new Error('YouTube player timeout')), 10000);
      document.head.appendChild(script);
    });
    return ytApiPromise;
  }

  function ensurePlayer(index) {
    if (index < 0 || index >= items.length) return null;
    if (players.has(index)) return players.get(index);
    const refs = slides[index];
    if (!refs) return null;
    const item = items[index];
    const entry = { index: index, item: item, refs: refs, ready: false, failed: false, dead: false, player: null };
    players.set(index, entry);
    loadYtApi().then(() => {
      if (entry.dead || players.get(index) !== entry || !refs.host || !refs.host.isConnected) return;
      const mount = document.createElement('div');
      mount.className = 'shorts-player-mount';
      refs.host.replaceChildren(mount);
      const playerVars = {
        autoplay: 0,
        mute: muted ? 1 : 0,
        controls: 0,
        playsinline: 1,
        rel: 0,
        loop: 1,
        playlist: item.videoId,
        modestbranding: 1,
        iv_load_policy: 3,
        fs: 0,
        disablekb: 1,
        enablejsapi: 1
      };
      const origin = getOrigin();
      if (origin) playerVars.origin = origin;
      const options = {
        videoId: item.videoId,
        host: 'https://www.youtube-nocookie.com',
        playerVars: playerVars,
        events: {
          onReady: () => onPlayerReady(index, entry),
          onStateChange: (event) => onPlayerState(index, entry, event && event.data),
          onAutoplayBlocked: () => onAutoplayBlocked(index, entry),
          onError: () => onPlayerError(index, entry)
        }
      };
      try { entry.player = new window.YT.Player(mount, options); }
      catch (e) { onPlayerError(index, entry); }
    }).catch(() => {
      if (players.get(index) === entry && !entry.dead) onPlayerError(index, entry);
    });
    return entry;
  }

  function destroyPlayer(index) {
    const entry = players.get(index);
    if (!entry) return;
    players.delete(index);
    entry.dead = true;
    entry.ready = false;
    if (entry.player) {
      try { if (typeof entry.player.destroy === 'function') entry.player.destroy(); } catch (e) {}
    }
    entry.player = null;
    if (entry.refs && entry.refs.host) {
      try { entry.refs.host.replaceChildren(); } catch (e) {}
    }
  }

  function startPlaybackFor(index) {
    const entry = players.get(index);
    const refs = slides[index];
    if (!entry || entry.dead || entry.failed || !entry.ready || !entry.player || !refs) return;
    if (index !== activeIndex || userPaused) return;
    try {
      if (muted) {
        entry.player.mute();
      } else {
        entry.player.unMute();
        if (typeof entry.player.setVolume === 'function') entry.player.setVolume(100);
      }
      entry.player.playVideo();
    } catch (e) {}
    refs.el.classList.remove('is-paused');
    refs.el.classList.add('is-buffering');
    updatePlayUI(index, 'loading');
  }

  function onPlayerReady(index, entry) {
    if (!entry || entry.dead || entry.failed || players.get(index) !== entry) return;
    entry.ready = true;
    try {
      if (muted) entry.player.mute();
      else {
        entry.player.unMute();
        if (typeof entry.player.setVolume === 'function') entry.player.setVolume(100);
      }
    } catch (e) {}
    if (index !== activeIndex) return;
    const refs = slides[index];
    if (userPaused) {
      if (refs) { refs.el.classList.remove('is-buffering'); refs.el.classList.add('is-paused'); }
      updatePlayUI(index, 'paused');
      return;
    }
    startPlaybackFor(index);
  }

  function onPlayerState(index, entry, state) {
    if (!entry || entry.dead || players.get(index) !== entry) return;
    if (index !== activeIndex) {
      if (state === 1 && entry.player) {
        try { entry.player.pauseVideo(); } catch (e) {}
      }
      return;
    }
    const refs = slides[index];
    if (!refs) return;
    if (state === 1) {
      if (userPaused) {
        try { entry.player.pauseVideo(); } catch (e) {}
        return;
      }
      refs.el.classList.remove('is-buffering', 'is-paused');
      updatePlayUI(index, 'playing');
    } else if (state === 2) {
      refs.el.classList.remove('is-buffering');
      refs.el.classList.add('is-paused');
      if (!userPaused && !hiddenPause) userPaused = true;
      updatePlayUI(index, 'paused');
    } else if (state === 0) {
      if (!userPaused) {
        try { entry.player.seekTo(0, true); entry.player.playVideo(); } catch (e) {}
        refs.el.classList.add('is-buffering');
        refs.el.classList.remove('is-paused');
        updatePlayUI(index, 'loading');
      } else {
        refs.el.classList.remove('is-buffering');
        refs.el.classList.add('is-paused');
        updatePlayUI(index, 'paused');
      }
    } else if (state === 3 || state === 5 || state === -1) {
      if (userPaused) {
        refs.el.classList.remove('is-buffering');
        refs.el.classList.add('is-paused');
        updatePlayUI(index, 'paused');
      } else {
        refs.el.classList.add('is-buffering');
        refs.el.classList.remove('is-paused');
      }
    }
  }

  function onAutoplayBlocked(index, entry) {
    if (!entry || entry.dead || index !== activeIndex) return;
    const refs = slides[index];
    if (!refs) return;
    userPaused = true;
    refs.el.classList.remove('is-buffering');
    refs.el.classList.add('is-paused');
    updatePlayUI(index, 'paused');
    announce('Tap the video to play.');
  }

  function onPlayerError(index, entry) {
    if (!entry || entry.dead) return;
    entry.failed = true;
    entry.ready = false;
    if (entry.player) {
      try { if (typeof entry.player.destroy === 'function') entry.player.destroy(); } catch (e) {}
    }
    entry.player = null;
    const refs = slides[index];
    if (!refs) return;
    if (entry.refs && entry.refs.host) { try { entry.refs.host.replaceChildren(); } catch (e) {} }
    refs.el.classList.remove('is-buffering', 'is-paused');
    refs.el.classList.add('is-error');
    if (index === activeIndex) updatePlayUI(index, 'paused');
  }

  function preloadNeighbor(index) {
    if (index < 0 || index >= items.length) return;
    ensurePlayer(index);
  }

  function setActive(index, opts) {
    if (!items.length) return;
    index = Math.max(0, Math.min(items.length - 1, Number(index) || 0));
    if (index === activeIndex && !(opts && opts.force)) return;
    const prev = activeIndex;
    if (prev >= 0 && prev !== index) {
      const prevEntry = players.get(prev);
      if (prevEntry && prevEntry.ready && prevEntry.player && !prevEntry.failed) {
        try { prevEntry.player.pauseVideo(); } catch (e) {}
      }
      const prevRefs = slides[prev];
      if (prevRefs) {
        prevRefs.el.classList.remove('is-active', 'is-buffering', 'is-paused');
        updateSoundUI(prev, muted);
      }
    }
    activeIndex = index;
    userPaused = false;
    hiddenPause = false;
    const refs = slides[index];
    if (!refs) return;
    refs.el.classList.add('is-active');
    refs.el.classList.remove('is-paused', 'is-buffering', 'is-error');
    updateSoundUI(index, muted);
    updatePlayUI(index, 'loading');
    const existing = players.get(index);
    if (existing && existing.failed) {
      refs.el.classList.add('is-error');
      updatePlayUI(index, 'paused');
    } else {
      refs.el.classList.add('is-buffering');
    }
    const entry = ensurePlayer(index);
    preloadNeighbor(index - 1);
    preloadNeighbor(index + 1);
    Array.from(players.keys()).forEach((i) => { if (Math.abs(i - index) > 1) destroyPlayer(i); });
    updateArrows();
    if (entry && entry.ready && !entry.failed) startPlaybackFor(index);
  }

  function updateSoundUI(index, isMuted) {
    const refs = slides[index];
    if (!refs || !refs.soundBtn) return;
    const off = isMuted !== false;
    refs.soundBtn.innerHTML = off ? ICON.mute : ICON.volume;
    refs.soundBtn.setAttribute('aria-pressed', off ? 'false' : 'true');
    const label = off ? 'Turn sound on' : 'Mute sound';
    refs.soundBtn.setAttribute('aria-label', label);
    refs.soundBtn.title = label;
  }

  function updatePlayUI(index, mode) {
    const refs = slides[index];
    if (!refs) return;
    const showingPause = mode === 'playing' || mode === 'loading';
    refs.playBtn.innerHTML = showingPause ? ICON.pause : ICON.play;
    const label = showingPause ? 'Pause' : 'Play';
    refs.playBtn.setAttribute('aria-label', label + ' ' + (refs.item.title || 'short'));
    refs.playBtn.title = label;
    refs.tap.setAttribute('aria-label', label + ' ' + (refs.item.title || 'short'));
  }

  function updateArrows() {
    if (!prevBtn || !nextBtn) return;
    prevBtn.disabled = activeIndex <= 0;
    nextBtn.disabled = activeIndex < 0 || activeIndex >= items.length - 1;
  }

  function togglePlay(index) {
    if (index !== activeIndex) { setActive(index, { force: true }); return; }
    const refs = slides[index];
    if (!refs) return;
    const entry = players.get(index);
    if (!userPaused) {
      userPaused = true;
      refs.el.classList.remove('is-buffering');
      refs.el.classList.add('is-paused');
      if (entry && entry.ready && entry.player) {
        try { entry.player.pauseVideo(); } catch (e) {}
      }
      updatePlayUI(index, 'paused');
      return;
    }
    userPaused = false;
    refs.el.classList.remove('is-paused', 'is-error');
    if (entry && entry.ready && entry.player && !entry.failed) {
      startPlaybackFor(index);
    } else if (entry && entry.failed) {
      refs.el.classList.add('is-error');
    } else {
      refs.el.classList.add('is-buffering');
      updatePlayUI(index, 'loading');
      ensurePlayer(index);
    }
  }

  function toggleMute(index) {
    if (index !== activeIndex || index < 0) return;
    muted = !muted;
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) {}
    const entry = players.get(index);
    if (entry && entry.ready && entry.player && !entry.failed) {
      try {
        if (muted) entry.player.mute();
        else {
          entry.player.unMute();
          if (typeof entry.player.setVolume === 'function') entry.player.setVolume(100);
        }
      } catch (e) {}
    }
    updateSoundUI(index, muted);
    announce(muted ? 'Sound off' : 'Sound on');
  }

  function ensureLoaded() {
    if (started) return;
    started = true;
    const cached = loadCache();
    if (cached && cached.length) {
      applyList(cached, '');
      fetchAllShorts().then((result) => {
        if (!result || !result.list.length) return;
        saveCache(result.list);
        if (hideShorts) return;
        const currentId = activeIndex >= 0 && items[activeIndex] ? items[activeIndex].videoId : '';
        const same = items.length === result.list.length && items.every((it, i) => it.videoId === result.list[i].videoId && it.title === result.list[i].title);
        if (!same) applyList(result.list, currentId);
      });
    } else {
      showLoading();
      fetchAllShorts().then((result) => {
        if (!result || hideShorts) return;
        if (result.list.length) {
          saveCache(result.list);
          applyList(result.list, '');
        } else {
          showLoadError();
        }
      });
    }
  }

  function currentScrollIndex() {
    if (!items.length) return -1;
    const height = feedEl.clientHeight || 1;
    return Math.max(0, Math.min(items.length - 1, Math.round(feedEl.scrollTop / height)));
  }

  function settleScroll() {
    if (!items.length) return;
    const index = currentScrollIndex();
    if (index >= 0 && index !== activeIndex) setActive(index);
  }

  function onFeedScroll() {
    if (!items.length) return;
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        scrollTimer = 0;
        settleScroll();
      }, 110);
    });
  }

  function goRelative(dir) {
    if (!items.length) return;
    const base = activeIndex < 0 ? 0 : activeIndex;
    const target = Math.max(0, Math.min(items.length - 1, base + dir));
    if (target === activeIndex) return;
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const top = target * (feedEl.clientHeight || 1);
    if (reduce || typeof feedEl.scrollTo !== 'function') {
      feedEl.scrollTop = top;
      settleScroll();
    } else {
      feedEl.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  function setSidebar(open) {
    const next = !!open;
    hub.classList.toggle('shorts-side-open', next);
    menuBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
    sideScrim.hidden = !next;
  }

  function openMobileSearch() {
    hub.classList.add('shorts-search-expanded');
    setTimeout(() => { try { searchInput.focus(); } catch (e) {} }, 30);
  }

  function closeSearch() {
    hub.classList.remove('shorts-search-expanded');
  }

  function setReadable(on, announceChange) {
    const active = !!on;
    hub.classList.toggle('shorts-readable', active);
    readToggle.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (readToggleSide) {
      readToggleSide.setAttribute('aria-pressed', active ? 'true' : 'false');
      readToggleSide.textContent = 'High contrast text · ' + (active ? 'On' : 'Aa');
    }
    try { localStorage.setItem(READ_KEY, active ? '1' : '0'); } catch (e) {}
    if (announceChange) announce('High contrast and larger text ' + (active ? 'on' : 'off'));
  }

  function closeHiddenSearchOnOutsideClick(event) {
    if (!hub.classList.contains('shorts-search-expanded')) return;
    const target = event.target;
    if (target && target.closest && target.closest('.shorts-bar')) return;
    closeSearch();
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => setSidebar(!hub.classList.contains('shorts-side-open')));
  }
  if (sideScrim) sideScrim.addEventListener('click', () => setSidebar(false));
  if (readToggle) {
    readToggle.addEventListener('click', () => setReadable(readToggle.getAttribute('aria-pressed') !== 'true', true));
  }
  if (readToggleSide) {
    readToggleSide.addEventListener('click', () => setReadable(readToggle.getAttribute('aria-pressed') !== 'true', true));
  }
  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      if (!searchInput.value.trim()) {
        event.preventDefault();
        try { searchInput.focus(); } catch (e) {}
      }
    });
  }
  if (searchOpenBtn) {
    searchOpenBtn.addEventListener('click', () => {
      if (hub.classList.contains('shorts-search-expanded')) closeSearch();
      else openMobileSearch();
    });
  }
  if (micBtn) {
    micBtn.addEventListener('click', () => {
      if (hub.classList.contains('shorts-search-expanded') || (window.matchMedia && window.matchMedia('(max-width: 860px)').matches)) openMobileSearch();
      else { try { searchInput.focus(); } catch (e) {} }
    });
  }
  document.addEventListener('click', closeHiddenSearchOnOutsideClick);
  if (prevBtn) prevBtn.addEventListener('click', () => goRelative(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => goRelative(1));
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      statusEl.hidden = true;
      retryBtn.hidden = true;
      started = false;
      ensureLoaded();
    });
  }
  if (showBtn) {
    showBtn.addEventListener('click', () => {
      hideShorts = false;
      try { localStorage.setItem(HIDE_SHORTS_KEY, '0'); } catch (e) {}
      hiddenNote.hidden = true;
      started = false;
      ensureLoaded();
      announce('Shorts shown');
    });
  }
  feedEl.addEventListener('scroll', onFeedScroll, { passive: true });
  if ('onscrollend' in window) {
    feedEl.addEventListener('scrollend', () => {
      clearTimeout(scrollTimer);
      scrollTimer = 0;
      settleScroll();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key;
    const target = event.target;
    const tag = target && target.tagName ? String(target.tagName).toLowerCase() : '';
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || !!(target && target.isContentEditable);
    if (key === 'Escape' || key === 'Esc') {
      if (hub.classList.contains('shorts-search-expanded')) closeSearch();
      if (hub.classList.contains('shorts-side-open')) setSidebar(false);
      return;
    }
    if (typing) return;
    if (key === 'ArrowDown' || key === 'PageDown') {
      event.preventDefault();
      goRelative(1);
    } else if (key === 'ArrowUp' || key === 'PageUp') {
      event.preventDefault();
      goRelative(-1);
    } else if (key === ' ' || key === 'Spacebar' || key === 'k' || key === 'K') {
      if (!(key === 'k' || key === 'K') && (tag === 'button' || tag === 'a')) return;
      if (activeIndex < 0) return;
      event.preventDefault();
      togglePlay(activeIndex);
    } else if (key === 'm' || key === 'M') {
      if (activeIndex < 0) return;
      event.preventDefault();
      toggleMute(activeIndex);
    }
  });
  window.addEventListener('storage', (event) => {
    if (event.key !== MUTE_KEY) return;
    const next = event.newValue !== '0';
    if (next === muted) return;
    muted = next;
    if (activeIndex < 0) return;
    const entry = players.get(activeIndex);
    if (entry && entry.ready && entry.player && !entry.failed) {
      try {
        if (muted) entry.player.mute();
        else {
          entry.player.unMute();
          if (typeof entry.player.setVolume === 'function') entry.player.setVolume(100);
        }
      } catch (e) {}
    }
    updateSoundUI(activeIndex, muted);
  });
  document.addEventListener('visibilitychange', () => {
    if (activeIndex < 0) return;
    const entry = players.get(activeIndex);
    if (document.hidden) {
      if (entry && entry.ready && entry.player && !entry.failed && !userPaused) {
        hiddenPause = true;
        try { entry.player.pauseVideo(); } catch (e) {}
      }
    } else if (hiddenPause) {
      hiddenPause = false;
      const current = players.get(activeIndex);
      if (current && current.ready && !current.failed && !userPaused) startPlaybackFor(activeIndex);
    }
  });
  window.addEventListener('resize', () => {
    if (!items.length || activeIndex < 0) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = 0;
      if (!items.length || activeIndex < 0) return;
      clearTimeout(scrollTimer);
      scrollTimer = 0;
      feedEl.scrollTop = activeIndex * (feedEl.clientHeight || 1);
    }, 80);
  });

  let savedReadable = false;
  try { savedReadable = localStorage.getItem(READ_KEY) === '1'; } catch (e) {}
  setReadable(savedReadable, false);
  setSidebar(false);
  loadYtApi().catch(() => {});
  if (hideShorts) showHiddenNote();
  else ensureLoaded();
})();
</script>
