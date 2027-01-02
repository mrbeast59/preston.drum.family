---
layout: page
short_title: Entertainments
title: Entertainment
permalink: /entertainment/
---

<div class="ent-lock-msg">Nothing here yet.</div>

<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');
/* ==========================================================================
   Entertainment hub
   A calmer, dark streaming-app look that sits inside the light site theme.
   1. Tokens        5. Cards            8. Readable mode
   2. Top bar       6. Favorites        9. Responsive
   3. Chips         7. Creator shelves 10. Motion / contrast
   4. Player area
   ========================================================================== */

.Page.ent-hub-page { width: 100%; max-width: 1280px; }
.Page.ent-hub-page .Page-content { width: 100%; max-width: 1280px; }
/* Keep the theme's page frame from forcing a sideways scrollbar on this page. */
.Body { grid-template-columns: minmax(0, 1fr); }
.Body > * { min-width: 0; max-width: 100%; }

/* 1. Tokens ---------------------------------------------------------------- */
.ent-hub {
  --eh-bg: #080b10;
  --eh-bg-2: #0c1118;
  --eh-panel: #11171f;
  --eh-panel-2: #161e29;
  --eh-panel-3: #1c2634;
  --eh-ink: #eef3f9;
  --eh-ink-strong: #ffffff;
  --eh-muted: #a7b3c2;
  --eh-soft: #7c899a;
  --eh-line: rgba(255, 255, 255, .08);
  --eh-line-strong: rgba(255, 255, 255, .17);
  --eh-chip: rgba(255, 255, 255, .06);
  --eh-link: #7cc4ff;
  --eh-link-hover: #b7deff;
  --eh-red: #ff4438;
  --eh-red-strong: #ff655c;
  --eh-focus: #9bd4ff;
  --eh-ok: #7fd6a6;
  --eh-warn: #ffb4ab;
  --eh-r-xs: 6px;
  --eh-r-sm: 10px;
  --eh-r-md: 14px;
  --eh-r-lg: 18px;
  --eh-r-xl: 24px;
  --eh-shadow-sm: 0 1px 2px rgba(0, 0, 0, .4);
  --eh-shadow-md: 0 14px 34px rgba(0, 0, 0, .4);
  --eh-shadow-lg: 0 30px 80px rgba(0, 0, 0, .5);
  --eh-ease: cubic-bezier(.2, .7, .2, 1);
  --eh-font: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
  --eh-font-head: "Bricolage Grotesque", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  --eh-pad: clamp(14px, 2.4vw, 34px);
  --eh-name-col: 220px;
  position: relative;
  margin: 10px 0 48px;
  padding: clamp(16px, 2vw, 28px) var(--eh-pad) clamp(20px, 2.2vw, 32px);
  color-scheme: dark;
  font-family: var(--eh-font);
  font-size: 14px;
  font-variation-settings: normal;
  line-height: 1.45;
  color: var(--eh-ink);
  background:
    radial-gradient(900px 380px at 6% -8%, rgba(84, 130, 208, .16), transparent 62%),
    radial-gradient(640px 280px at 100% -4%, rgba(255, 68, 56, .06), transparent 58%),
    linear-gradient(180deg, var(--eh-bg-2), var(--eh-bg) 56%);
  border: 1px solid var(--eh-line);
  border-radius: var(--eh-r-xl);
  box-shadow: var(--eh-shadow-lg);
  -webkit-font-smoothing: antialiased;
}
.ent-hub *,
.ent-hub *::before,
.ent-hub *::after { box-sizing: border-box; }
.ent-hub [hidden] { display: none !important; }
.ent-hub h2,
.ent-hub h3,
.ent-hub p,
.ent-hub ul,
.ent-hub li { margin: 0; padding: 0; }
.ent-hub ul { list-style: none; }
.ent-hub button { font: inherit; color: inherit; }
.ent-hub img { display: block; max-width: 100%; }
.ent-hub a { text-decoration: none; }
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
.ent-hub :is(a, button, input, [tabindex]):focus-visible {
  outline: 2px solid var(--eh-focus);
  outline-offset: 2px;
}

/* 2. Top bar --------------------------------------------------------------- */
.ent-hub .ent-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 14px;
  margin: 0 0 16px;
  padding: 0 0 16px;
  border-bottom: 1px solid var(--eh-line);
}
.ent-hub .ent-new-line {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  margin: 0 0 12px;
  padding: 6px 13px;
  border: 1px solid rgba(255, 68, 56, .48);
  border-radius: 999px;
  background: rgba(255, 68, 56, .13);
  color: #ffd9d5;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.ent-hub .ent-new-line::before {
  content: "";
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--eh-red);
}
.ent-hub .ent-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
  user-select: none;
}
.ent-hub .ent-logo-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 24px;
  background: var(--eh-red);
  border-radius: 7px;
}
.ent-hub .ent-logo-mark svg { display: block; width: 14px; height: 14px; fill: #ffffff; }
.ent-hub .ent-logo-text {
  color: #ffffff;
  font-family: var(--eh-font-head);
  font-size: 20px;
  font-weight: 800;
  font-variation-settings: normal;
  letter-spacing: -.045em;
  line-height: 1;
}
.ent-hub .ent-page-switch {
  display: inline-flex;
  flex: none;
  gap: 2px;
  padding: 3px;
  background: rgba(255, 255, 255, .05);
  border: 1px solid var(--eh-line);
  border-radius: 999px;
}
.ent-hub .ent-page-link {
  display: inline-flex;
  align-items: center;
  height: 30px;
  padding: 0 13px;
  border-radius: 999px;
  color: var(--eh-muted);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease);
}
.ent-hub .ent-page-link:hover { background: rgba(255, 255, 255, .08); color: var(--eh-ink-strong); }
.ent-hub .ent-page-link.is-active,
.ent-hub .ent-page-link.is-active:hover { background: #f2f6fa; color: #0a0d12; }
.ent-hub .ent-page-link:active { transform: translateY(1px); }
.ent-hub .ent-read-toggle {
  display: inline-grid;
  place-items: center;
  flex: none;
  min-width: 38px;
  height: 38px;
  padding: 0 10px;
  border: 1px solid var(--eh-line-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--eh-muted);
  cursor: pointer;
  font-family: var(--eh-font-head);
  font-size: 15px;
  font-weight: 700;
  line-height: 1;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease), border-color .15s var(--eh-ease);
}
.ent-hub .ent-read-toggle:hover { background: rgba(255, 255, 255, .08); color: var(--eh-ink-strong); border-color: rgba(255, 255, 255, .28); }
.ent-hub .ent-read-toggle:active { transform: translateY(1px); }
.ent-hub .ent-read-toggle[aria-pressed="true"] { background: #f2f6fa; border-color: #f2f6fa; color: #0a0d12; }
.ent-hub .ent-read-toggle[aria-pressed="true"]:hover { background: #ffffff; border-color: #ffffff; }
.ent-hub .ent-search {
  display: flex;
  flex: 1 1 220px;
  min-width: 0;
  max-width: 420px;
  margin-left: auto;
}
.ent-hub .ent-search-input {
  flex: 1;
  min-width: 0;
  height: 42px;
  padding: 0 18px;
  border: 1px solid var(--eh-line-strong);
  border-right: 0;
  border-radius: 999px 0 0 999px;
  background: #0a0f15;
  color: var(--eh-ink);
  font: inherit;
  font-size: 15px;
  outline: none;
  transition: border-color .15s var(--eh-ease), background .15s var(--eh-ease), box-shadow .15s var(--eh-ease);
  -webkit-appearance: none;
  appearance: none;
}
.ent-hub .ent-search-input::placeholder { color: var(--eh-soft); opacity: 1; }
.ent-hub .ent-search-input:hover { border-color: rgba(255, 255, 255, .28); }
.ent-hub .ent-search-input:focus { background: #080c11; border-color: var(--eh-focus); box-shadow: inset 0 0 0 1px var(--eh-focus); }
.ent-hub .ent-search-input:focus-visible { outline: none; }
.ent-hub .ent-search-input::-webkit-search-cancel-button { cursor: pointer; }
.ent-hub .ent-search-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 54px;
  height: 42px;
  padding: 0;
  border: 1px solid var(--eh-line-strong);
  border-radius: 0 999px 999px 0;
  background: var(--eh-panel-2);
  color: var(--eh-muted);
  cursor: pointer;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease), border-color .15s var(--eh-ease);
}
.ent-hub .ent-search-btn:hover { background: var(--eh-panel-3); color: var(--eh-ink-strong); }
.ent-hub .ent-search-btn:active { background: #243246; }
.ent-hub .ent-search-btn:focus-within,
.ent-hub .ent-search-input:focus + .ent-search-btn { border-color: var(--eh-focus); color: var(--eh-ink-strong); }
.ent-hub .ent-search-btn:focus-visible { outline-offset: 3px; }
.ent-hub .ent-search-btn:disabled { opacity: .55; cursor: progress; }
.ent-hub .ent-search-btn svg { display: block; width: 20px; height: 20px; fill: currentColor; }

/* 3. Chips ----------------------------------------------------------------- */
.ent-hub .ent-chips {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: -4px calc(var(--eh-pad) * -1) 6px;
  padding: 4px var(--eh-pad);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch;
  -webkit-mask-image: linear-gradient(90deg, #000 0, #000 calc(100% - 26px), transparent 100%);
  mask-image: linear-gradient(90deg, #000 0, #000 calc(100% - 26px), transparent 100%);
}
.ent-hub .ent-chips::-webkit-scrollbar { display: none; }
.ent-hub .ent-creator-chips { margin-bottom: 20px; }
.ent-hub .ent-chips-label {
  flex: none;
  margin-right: 2px;
  color: var(--eh-soft);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .12em;
  line-height: 1.3;
  text-transform: uppercase;
}
.ent-hub .ent-chip {
  flex: none;
  height: 32px;
  padding: 0 13px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: var(--eh-chip);
  color: var(--eh-ink);
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease), border-color .15s var(--eh-ease), transform .1s var(--eh-ease);
}
.ent-hub .ent-chip:hover { background: rgba(255, 255, 255, .11); border-color: var(--eh-line-strong); }
.ent-hub .ent-chip:active { transform: translateY(1px); }
.ent-hub .ent-chip[aria-pressed="true"],
.ent-hub .ent-chip[aria-pressed="true"]:hover { background: #f2f6fa; border-color: #f2f6fa; color: #0a0d12; }

/* 4. Player area ----------------------------------------------------------- */
.ent-hub .ent-featured {
  display: grid;
  grid-template-columns: minmax(0, 1.62fr) minmax(0, 1fr);
  gap: clamp(20px, 2.6vw, 36px);
  align-items: start;
  margin: 0;
  padding: 0;
  border: 0;
  scroll-margin-top: 16px;
}
.ent-hub .ent-player-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  min-width: 0;
}
.ent-hub .ent-player {
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000000;
  border-radius: var(--eh-r-lg);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, .06), 0 20px 48px rgba(0, 0, 0, .46);
}
.ent-hub .ent-player:focus-visible { outline: 2px solid var(--eh-focus); outline-offset: 3px; }
.ent-hub .ent-player iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.ent-hub .ent-facade {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: #000000;
  cursor: pointer;
  overflow: hidden;
}
.ent-hub .ent-facade:focus-visible { outline: 2px solid var(--eh-focus); outline-offset: -4px; }
.ent-hub .ent-facade-poster {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .5s var(--eh-ease), opacity .3s var(--eh-ease);
}
.ent-hub .ent-facade:hover .ent-facade-poster,
.ent-hub .ent-facade:focus-visible .ent-facade-poster { transform: scale(1.025); }
.ent-hub .ent-facade::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(5, 8, 12, 0) 40%, rgba(5, 8, 12, .45) 100%);
  pointer-events: none;
}
.ent-hub .ent-facade-play {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  width: 72px;
  height: 52px;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, .5));
  transition: transform .2s var(--eh-ease);
  pointer-events: none;
}
.ent-hub .ent-facade-play svg { display: block; width: 100%; height: 100%; }
.ent-hub .ent-facade:hover .ent-facade-play,
.ent-hub .ent-facade:focus-visible .ent-facade-play { transform: translate(-50%, -50%) scale(1.08); }
.ent-hub .ent-facade:active .ent-facade-play { transform: translate(-50%, -50%) scale(.96); }

.ent-hub .ent-resume {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 4;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  max-width: calc(100% - 20px);
  padding: 7px 8px 7px 12px;
  border: 1px solid var(--eh-line-strong);
  border-radius: var(--eh-r-md);
  background: rgba(8, 12, 18, .92);
  color: #ffffff;
  font-size: 12.5px;
  line-height: 1.4;
  box-shadow: var(--eh-shadow-md);
}
.ent-hub .ent-resume-text { font-weight: 600; }
.ent-hub .ent-resume-btn {
  flex: none;
  padding: 5px 11px;
  border: 0;
  border-radius: 999px;
  background: #f2f6fa;
  color: #0a0d12;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
  transition: background .15s var(--eh-ease), transform .1s var(--eh-ease);
}
.ent-hub .ent-resume-btn:hover { background: #ffffff; }
.ent-hub .ent-resume-btn:active { transform: translateY(1px); }

.ent-hub .ent-autoplay-toast {
  position: fixed;
  left: 50%;
  bottom: calc(18px + env(safe-area-inset-bottom, 0px));
  z-index: 2147483001;
  display: flex;
  align-items: center;
  gap: 12px;
  width: max-content;
  max-width: min(460px, calc(100vw - 24px));
  padding: 9px 10px 9px 16px;
  border: 1px solid var(--eh-line-strong);
  border-radius: 16px;
  background: rgba(10, 14, 20, .97);
  color: #ffffff;
  box-shadow: 0 18px 44px rgba(0, 0, 0, .55);
  transform: translateX(-50%);
}
.ent-hub .ent-autoplay-text {
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.ent-hub .ent-autoplay-cancel {
  flex: none;
  min-height: 34px;
  padding: 0 14px;
  border: 1px solid rgba(255, 255, 255, .3);
  border-radius: 999px;
  background: rgba(255, 255, 255, .1);
  color: #ffffff;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  transition: background .15s var(--eh-ease), border-color .15s var(--eh-ease), transform .1s var(--eh-ease);
}
.ent-hub .ent-autoplay-cancel:hover { background: rgba(255, 255, 255, .2); border-color: rgba(255, 255, 255, .5); }
.ent-hub .ent-autoplay-cancel:active { transform: translateY(1px); }

.ent-hub .ent-player-bar {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  max-width: 100%;
  margin: 14px 0 0;
  padding: 4px;
  background: var(--eh-panel);
  border: 1px solid var(--eh-line);
  border-radius: 999px;
  box-shadow: var(--eh-shadow-sm);
}
.ent-hub .ent-ctl {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #c3cedb;
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease), transform .1s var(--eh-ease);
}
.ent-hub .ent-ctl:hover { background: rgba(255, 255, 255, .1); color: var(--eh-ink-strong); }
.ent-hub .ent-ctl:active { transform: scale(.93); }
.ent-hub .ent-ctl[aria-pressed="true"],
.ent-hub .ent-ctl[aria-pressed="true"]:hover { background: #eef3f9; color: #0a0d12; }
.ent-hub .ent-ctl:disabled { opacity: .34; cursor: not-allowed; background: transparent; color: var(--eh-muted); }
.ent-hub .ent-ctl svg { display: block; flex: none; width: 21px; height: 21px; fill: currentColor; }
.ent-hub .ent-ctl-main,
.ent-hub .ent-ctl-main:hover { width: 46px; height: 46px; background: #f2f6fa; color: #0a0d12; }
.ent-hub .ent-ctl-main:hover { background: #ffffff; }
.ent-hub .ent-ctl-main:active { transform: scale(.94); }
.ent-hub .ent-ctl-main:disabled { background: #f2f6fa; color: #0a0d12; opacity: .42; }
.ent-hub .ent-ctl-main svg { width: 20px; height: 20px; }
.ent-hub .ent-ctl-cc { font-size: 11.5px; letter-spacing: .04em; }
.ent-hub .ent-keys {
  margin: 12px 0 0;
  color: var(--eh-soft);
  font-size: 12px;
  line-height: 1.55;
}
.ent-hub .ent-player-start {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: linear-gradient(180deg, rgba(5, 8, 12, .24), rgba(5, 8, 12, .74));
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  text-align: center;
  transition: background .2s var(--eh-ease);
}
.ent-hub .ent-player-start:hover { background: linear-gradient(180deg, rgba(5, 8, 12, .3), rgba(5, 8, 12, .82)); }
.ent-hub .ent-player-start:focus-visible { outline: 2px solid var(--eh-focus); outline-offset: -4px; }
.ent-hub .ent-player-start-icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: rgba(255, 255, 255, .96);
  box-shadow: 0 14px 34px rgba(0, 0, 0, .45);
  transition: transform .2s var(--eh-ease), background .2s var(--eh-ease);
}
.ent-hub .ent-player-start:hover .ent-player-start-icon,
.ent-hub .ent-player-start:focus-visible .ent-player-start-icon { transform: scale(1.06); background: #ffffff; }
.ent-hub .ent-player-start-icon svg { display: block; width: 28px; height: 28px; margin-left: 4px; fill: #0a0d12; }
.ent-hub .ent-player-start-text { font-size: 15px; font-weight: 700; line-height: 1.4; text-shadow: 0 2px 12px rgba(0, 0, 0, .6); }
.ent-hub .ent-player-link {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 20px;
  background: rgba(5, 8, 12, .94);
  text-align: center;
}
.ent-hub .ent-player-link-text { margin: 0; color: #ffffff; font-size: 14px; line-height: 1.5; max-width: 36ch; }

.ent-hub a.ent-watch:link,
.ent-hub a.ent-watch:visited {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0 0;
  height: 42px;
  padding: 0 18px;
  border-radius: 999px;
  background: #f2f6fa;
  color: #0a0d12;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1;
  transition: background .15s var(--eh-ease), transform .1s var(--eh-ease);
}
.ent-hub a.ent-watch:hover,
.ent-hub a.ent-watch:focus-visible { background: #dfe8f2; color: #0a0d12; }
.ent-hub a.ent-watch:active { transform: translateY(1px); }
.ent-hub .ent-player-link a.ent-watch:link,
.ent-hub .ent-player-link a.ent-watch:visited { margin: 0; }

/* Fullscreen (native and fallback) */
.ent-hub .ent-player-wrap.ent-fs {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  padding: 0 0 10px;
  background: #000000;
  box-sizing: border-box;
}
.ent-hub .ent-player-wrap.ent-fs .ent-player {
  flex: 1 1 auto;
  min-height: 0;
  aspect-ratio: auto;
  border-radius: 0;
  box-shadow: none;
}
.ent-hub .ent-player-wrap.ent-fs .ent-player:focus-visible { outline-offset: -3px; }
.ent-hub .ent-player-wrap.ent-fs .ent-player-bar {
  flex: none;
  align-self: center;
  justify-content: center;
  max-width: calc(100% - 24px);
  margin: 10px 12px 0;
  background: #0d131b;
  border-color: var(--eh-line-strong);
}
.ent-hub .ent-player-wrap.ent-fs .ent-keys { display: none; }
.ent-hub .ent-player-wrap.ent-fs .ent-resume { z-index: 4; }
html.ent-fs-open,
html.ent-fs-open body {
  overflow: hidden !important;
  overscroll-behavior: none;
  overflow-anchor: none;
}
.ent-hub .ent-player-wrap.ent-fs.ent-fs-fallback {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding-top: env(safe-area-inset-top, 0px);
  padding-right: env(safe-area-inset-right, 0px);
  padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px));
  padding-left: env(safe-area-inset-left, 0px);
  overscroll-behavior: contain;
}
.ent-hub .ent-player-wrap.ent-fs.ent-fs-fallback .ent-resume {
  top: calc(10px + env(safe-area-inset-top, 0px));
  left: calc(10px + env(safe-area-inset-left, 0px));
  max-width: calc(100% - 20px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px));
}

.ent-hub .ent-featured-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
  align-self: center;
  padding: 2px 0;
}
.ent-hub .ent-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--eh-muted);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .14em;
  line-height: 1.4;
  text-transform: uppercase;
}
.ent-hub .ent-kicker::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--eh-red);
  box-shadow: 0 0 0 3px rgba(255, 68, 56, .16);
}
.ent-hub .ent-featured-title {
  margin: 0;
  color: var(--eh-ink-strong);
  font-family: var(--eh-font-head);
  font-size: clamp(23px, 2.4vw, 34px);
  font-weight: 700;
  font-variation-settings: normal;
  letter-spacing: -.015em;
  line-height: 1.14;
  text-transform: none;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ent-hub .ent-meta {
  margin: 0;
  color: var(--eh-muted);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.ent-hub .ent-featured-copy .ent-meta { font-weight: 500; }
.ent-hub .ent-desc {
  margin: 0;
  max-width: 46ch;
  color: var(--eh-muted);
  font-size: 14px;
  line-height: 1.6;
}

/* 5. Section rhythm, grids and cards --------------------------------------- */
.ent-hub .ent-heading {
  margin: 0 0 14px;
  color: var(--eh-ink-strong);
  font-family: var(--eh-font-head);
  font-size: clamp(19px, 1.8vw, 23px);
  font-weight: 700;
  font-variation-settings: normal;
  letter-spacing: -.01em;
  line-height: 1.2;
  text-transform: none;
}
.ent-hub .ent-section-head,
.ent-hub .ent-results-head,
.ent-hub .ent-just-head,
.ent-hub .ent-suggest-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin: 0 0 12px;
}
.ent-hub .ent-section-head .ent-heading,
.ent-hub .ent-results-head .ent-heading,
.ent-hub .ent-just-head .ent-heading,
.ent-hub .ent-suggest-head .ent-heading { margin: 0; overflow-wrap: anywhere; }
.ent-hub .ent-section-note {
  color: var(--eh-soft);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
}
.ent-hub .ent-feed-status,
.ent-hub .ent-results-status {
  margin: 0 0 16px;
  color: var(--eh-muted);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.ent-hub .ent-feed-status:empty { display: none; }
.ent-hub a.ent-results-link:link,
.ent-hub a.ent-results-link:visited { color: var(--eh-link); font-weight: 600; text-decoration: none; }
.ent-hub a.ent-results-link:hover { color: var(--eh-link-hover); text-decoration: underline; }

.ent-hub .ent-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ent-hub .ent-grid:empty { display: none; }

.ent-hub .ent-card-item { position: relative; min-width: 0; }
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
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}
.ent-hub a.ent-result:link,
.ent-hub a.ent-result:visited,
.ent-hub a.ent-result:hover,
.ent-hub a.ent-result:focus-visible { color: var(--eh-ink); text-decoration: none; }
.ent-hub .ent-result:focus-visible { outline: 2px solid var(--eh-focus); outline-offset: 4px; border-radius: 16px; }
.ent-hub .ent-thumb {
  position: relative;
  display: block;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, #0e151f, #06090d);
  border-radius: var(--eh-r-md);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, .05), var(--eh-shadow-sm);
  transition: box-shadow .22s var(--eh-ease);
}
.ent-hub .ent-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .35s var(--eh-ease);
}
.ent-hub .ent-result:active .ent-thumb img { transform: scale(1.02); }
.ent-hub .ent-duration {
  position: absolute;
  right: 6px;
  bottom: 6px;
  padding: 1px 5px;
  border-radius: var(--eh-r-xs);
  background: rgba(6, 9, 13, .86);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  letter-spacing: .01em;
}
.ent-hub .ent-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  background: rgba(255, 255, 255, .22);
  pointer-events: none;
}
.ent-hub .ent-progress-fill {
  display: block;
  width: 0;
  height: 100%;
  background: linear-gradient(90deg, var(--eh-red), var(--eh-red-strong));
}
.ent-hub .ent-progress-text {
  position: absolute;
  left: 6px;
  bottom: 6px;
  max-width: calc(100% - 64px);
  overflow: hidden;
  padding: 1px 6px;
  border-radius: var(--eh-r-xs);
  background: rgba(6, 9, 13, .86);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  white-space: nowrap;
  pointer-events: none;
}
.ent-hub .ent-progress-text.is-done { background: #15795a; }
.ent-hub .ent-new-badge {
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 1;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--eh-red);
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.55;
  letter-spacing: .01em;
  pointer-events: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .45);
}
.ent-hub .ent-result.is-playing .ent-thumb::after {
  content: "Playing";
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  padding: 1px 8px;
  border-radius: 999px;
  background: #f2f6fa;
  color: #0a0d12;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.55;
  white-space: nowrap;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.ent-hub .ent-info { display: flex; align-items: flex-start; gap: 10px; width: 100%; }
.ent-hub .ent-avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #1f2a3a !important;
  border: 1px solid rgba(255, 255, 255, .12);
  color: #dbe7f5;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
}
.ent-hub .ent-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.ent-hub .ent-title {
  display: -webkit-box;
  min-height: 2.72em;
  overflow: hidden;
  margin: 0;
  color: var(--eh-ink);
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.36;
  text-transform: none;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  transition: color .15s var(--eh-ease);
}
.ent-hub .ent-result .ent-meta {
  overflow: hidden;
  color: var(--eh-muted);
  font-size: 12px;
  line-height: 1.45;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ent-hub .ent-fav {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, .16);
  border-radius: 50%;
  background: rgba(6, 9, 13, .64);
  color: #ffffff;
  cursor: pointer;
  font-size: 15px;
  line-height: 1;
  transition: background .15s var(--eh-ease), border-color .15s var(--eh-ease), transform .15s var(--eh-ease);
}
.ent-hub .ent-fav:hover { background: rgba(6, 9, 13, .92); border-color: rgba(255, 255, 255, .36); transform: scale(1.06); }
.ent-hub .ent-fav:active { transform: scale(.94); }
.ent-hub .ent-fav[aria-pressed="true"] { background: var(--eh-red); border-color: transparent; }
.ent-hub .ent-fav[aria-pressed="true"]:hover { background: var(--eh-red-strong); }
.ent-hub .ent-fav:focus-visible { outline-color: #ffffff; }

.ent-hub .ent-more-wrap { margin: 20px 0 0; text-align: center; }
.ent-hub .ent-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 38px;
  padding: 0 18px;
  border: 1px solid var(--eh-line-strong);
  border-radius: 999px;
  background: rgba(255, 255, 255, .06);
  color: var(--eh-ink);
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  transition: background .15s var(--eh-ease), border-color .15s var(--eh-ease), transform .1s var(--eh-ease);
}
.ent-hub .ent-more:hover { background: rgba(255, 255, 255, .12); border-color: rgba(255, 255, 255, .3); color: var(--eh-ink-strong); }
.ent-hub .ent-more:active { transform: translateY(1px); }
.ent-hub .ent-more:disabled { opacity: .55; cursor: progress; }
.ent-hub .ent-more-msg {
  margin: 10px 0 0;
  color: var(--eh-soft);
  font-size: 12px;
  line-height: 1.5;
}
.ent-hub .ent-more-msg:empty { display: none; }
.ent-hub .ent-clear {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 13px;
  border: 1px solid var(--eh-line-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--eh-muted);
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease), border-color .15s var(--eh-ease), transform .1s var(--eh-ease);
}
.ent-hub .ent-clear:hover { background: rgba(255, 255, 255, .08); color: var(--eh-ink-strong); border-color: rgba(255, 255, 255, .3); }
.ent-hub .ent-clear:active { transform: translateY(1px); }
.ent-hub .ent-clear.ent-suggest-danger { border-color: rgba(255, 68, 56, .5); color: var(--eh-warn); }
.ent-hub .ent-clear.ent-suggest-danger:hover { background: rgba(255, 68, 56, .16); border-color: rgba(255, 68, 56, .75); color: #ffffff; }

/* Continue watching */
.ent-hub .ent-continue {
  grid-column: 1 / -1;
  min-width: 0;
  margin: 22px 0 0;
  padding: clamp(14px, 1.8vw, 22px);
  background: linear-gradient(180deg, rgba(255, 255, 255, .045), rgba(255, 255, 255, .012)), var(--eh-panel);
  border: 1px solid var(--eh-line);
  border-radius: var(--eh-r-lg);
}
.ent-hub .ent-continue-list {
  display: flex;
  align-items: stretch;
  gap: 14px;
  margin: -4px -4px 0;
  padding: 4px 4px 6px;
  list-style: none;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x proximity;
  scroll-padding: 0 4px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, .2) transparent;
}
.ent-hub .ent-continue-list::-webkit-scrollbar { height: 6px; }
.ent-hub .ent-continue-list::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, .2); border-radius: 3px; }
.ent-hub .ent-continue-item {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  width: clamp(212px, 19vw, 240px);
  min-width: 0;
  overflow: hidden;
  background: var(--eh-panel-3);
  border: 1px solid var(--eh-line);
  border-radius: var(--eh-r-md);
  box-shadow: var(--eh-shadow-sm);
  scroll-snap-align: start;
  transition: border-color .18s var(--eh-ease), transform .18s var(--eh-ease), box-shadow .18s var(--eh-ease);
}
.ent-hub .ent-continue-play {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--eh-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.ent-hub .ent-continue-play:focus-visible { outline-offset: -3px; border-radius: var(--eh-r-md) var(--eh-r-md) 0 0; }
.ent-hub .ent-continue-thumb {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: #05080c;
}
.ent-hub .ent-continue-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .35s var(--eh-ease);
}
.ent-hub .ent-continue-track {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  background: rgba(255, 255, 255, .24);
}
.ent-hub .ent-continue-fill {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--eh-red), var(--eh-red-strong));
  border-radius: 0 2px 2px 0;
  transition: width .3s var(--eh-ease);
}
.ent-hub .ent-continue-title {
  display: -webkit-box;
  min-height: 2.7em;
  overflow: hidden;
  margin: 0;
  padding: 12px 12px 0;
  color: var(--eh-ink-strong);
  font-size: 14px;
  font-weight: 650;
  letter-spacing: -.005em;
  line-height: 1.35;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.ent-hub .ent-continue-meta {
  display: block;
  overflow: hidden;
  padding: 3px 12px 12px;
  color: var(--eh-muted);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ent-hub .ent-continue-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding: 6px 6px 6px 12px;
  border-top: 1px solid var(--eh-line);
  background: rgba(0, 0, 0, .16);
}
.ent-hub .ent-continue-left {
  color: var(--eh-muted);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ent-hub .ent-continue-remove {
  flex: none;
  padding: 5px 9px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--eh-soft);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease), border-color .15s var(--eh-ease);
}
.ent-hub .ent-continue-remove:hover { background: rgba(255, 255, 255, .08); border-color: var(--eh-line-strong); color: var(--eh-ink-strong); }
.ent-hub .ent-continue-remove:active { background: rgba(255, 255, 255, .14); }
.ent-hub .ent-continue-remove:focus-visible { outline-offset: 0; }

/* Just uploaded, suggested, results, home */
.ent-hub .ent-just {
  grid-column: 1 / -1;
  min-width: 0;
  margin-top: 26px;
  padding-top: 26px;
  border-top: 1px solid var(--eh-line);
}
.ent-hub .ent-just-body .ent-feed-status { margin: 0 0 14px; }
.ent-hub .ent-more-wrap.ent-just-more-wrap { margin-top: 18px; }
.ent-hub .ent-just-toggle { display: none; align-items: center; }

.ent-hub .ent-suggest {
  grid-column: 1 / -1;
  min-width: 0;
  margin-top: 26px;
  padding-top: 26px;
  border-top: 1px solid var(--eh-line);
}
.ent-hub .ent-suggest-head { margin: 0 0 6px; }
.ent-hub .ent-suggest-note {
  margin: 0 0 12px;
  color: var(--eh-muted);
  font-size: 13px;
  line-height: 1.5;
}
.ent-hub .ent-suggest-prompt {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin: 0 0 14px;
  padding: 12px 14px;
  background: var(--eh-panel);
  border: 1px solid var(--eh-line);
  border-left: 3px solid var(--eh-link);
  border-radius: var(--eh-r-md);
}
.ent-hub .ent-suggest-prompt-text {
  flex: 1 1 220px;
  min-width: 0;
  color: var(--eh-ink);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.ent-hub .ent-suggest-prompt-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.ent-hub .ent-suggest-list {
  display: flex;
  gap: 16px;
  margin: 0 -6px;
  padding: 6px 6px 12px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding: 0 6px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, .2) transparent;
  -webkit-overflow-scrolling: touch;
  -webkit-mask-image: linear-gradient(90deg, #000 0, #000 calc(100% - 26px), transparent 100%);
  mask-image: linear-gradient(90deg, #000 0, #000 calc(100% - 26px), transparent 100%);
}
.ent-hub .ent-suggest-list::-webkit-scrollbar { height: 6px; }
.ent-hub .ent-suggest-list::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, .2); border-radius: 3px; }
.ent-hub .ent-suggest-list:empty { display: none; }
.ent-hub .ent-suggest-item { flex: 0 0 auto; width: clamp(184px, 22vw, 232px); scroll-snap-align: start; }

.ent-hub .ent-results {
  margin: 26px 0 0;
  padding-top: 26px;
  border-top: 1px solid var(--eh-line);
  scroll-margin-top: 16px;
}
.ent-hub .ent-results-head { margin: 0 0 10px; }
.ent-hub .ent-results-status { margin: 0 0 16px; }
.ent-hub .ent-results .ent-more-wrap { margin-top: 22px; }

.ent-hub .ent-home {
  margin: 26px 0 0;
  padding-top: 26px;
  border-top: 1px solid var(--eh-line);
}
.ent-hub .ent-home .ent-feed + .ent-feed {
  margin-top: 28px;
  padding-top: 26px;
  border-top: 1px solid var(--eh-line);
}
.ent-hub .ent-note {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--eh-line);
  max-width: 96ch;
  color: var(--eh-soft);
  font-size: 12px;
  line-height: 1.65;
}

/* 6. Favorites ------------------------------------------------------------- */
.ent-hub .ent-favorites {
  margin: 28px 0 0;
  padding-top: 26px;
  border-top: 1px solid var(--eh-line);
}
.ent-hub .ent-fav-empty {
  margin: 0;
  padding: 14px 16px;
  border: 1px dashed var(--eh-line-strong);
  border-radius: var(--eh-r-md);
  color: var(--eh-muted);
  font-size: 13px;
  line-height: 1.5;
}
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
  gap: 4px;
  min-width: 0;
  padding: 7px 8px 7px 14px;
  background: var(--eh-panel);
  border: 1px solid var(--eh-line);
  border-radius: var(--eh-r-sm);
  transition: border-color .15s var(--eh-ease), background .15s var(--eh-ease);
}
.ent-hub .ent-fav-item:hover { border-color: var(--eh-line-strong); background: var(--eh-panel-2); }
.ent-hub .ent-fav-name {
  flex: 1;
  min-width: 0;
  color: var(--eh-ink);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.ent-hub .ent-fav-btn {
  flex: none;
  padding: 6px 9px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  transition: background .15s var(--eh-ease), color .15s var(--eh-ease);
}
.ent-hub .ent-fav-see { color: var(--eh-link); }
.ent-hub .ent-fav-see:hover { background: rgba(124, 196, 255, .12); color: var(--eh-link-hover); }
.ent-hub .ent-fav-remove { color: var(--eh-muted); }
.ent-hub .ent-fav-remove:hover { background: rgba(255, 68, 56, .14); color: var(--eh-warn); }

/* 7. Creator shelves ------------------------------------------------------- */
.ent-hub .ent-recent {
  margin: 28px 0 0;
  padding-top: 26px;
  border-top: 1px solid var(--eh-line);
}
.ent-hub .ent-recent > .ent-feed-status { min-height: 1.5em; }
.ent-hub .ent-recent-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ent-hub .ent-recent-list:empty { display: none; }
.ent-hub .ent-recent-channel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, var(--eh-name-col)) minmax(0, 1fr) auto;
  grid-template-areas:
    "name msg action"
    "grid grid grid"
    "more more more";
  align-items: center;
  column-gap: 14px;
  min-width: 0;
  padding: 13px 16px;
  background: var(--eh-panel);
  border: 1px solid var(--eh-line);
  border-radius: 16px;
  cursor: pointer;
  scroll-margin-top: 12px;
  transition: background .18s var(--eh-ease), border-color .18s var(--eh-ease), box-shadow .18s var(--eh-ease);
}
.ent-hub .ent-recent-channel:hover { background: var(--eh-panel-2); border-color: var(--eh-line-strong); }
.ent-hub .ent-recent-channel:not(.is-folded) {
  background: linear-gradient(180deg, #151d29, #10161f);
  border-color: rgba(255, 255, 255, .2);
  box-shadow: 0 18px 40px rgba(0, 0, 0, .3);
}
.ent-hub .ent-recent-name {
  grid-area: name;
  min-width: 0;
  padding: 4px 0;
  color: var(--eh-ink-strong);
  font-family: var(--eh-font-head);
  font-size: 16.5px;
  font-weight: 700;
  font-variation-settings: normal;
  letter-spacing: -.005em;
  line-height: 1.25;
  text-transform: none;
  overflow-wrap: anywhere;
  cursor: pointer;
  border-radius: 6px;
}
.ent-hub .ent-recent-channel:not(.is-folded) .ent-recent-name { color: #ffffff; }
.ent-hub .ent-recent-channel .ent-more-msg {
  grid-area: msg;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  color: var(--eh-soft);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ent-hub .ent-recent-channel .ent-more-msg::before {
  content: "";
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 7px;
  border-radius: 50%;
  background: var(--eh-soft);
  vertical-align: 1px;
}
.ent-hub .ent-recent-channel[data-done="1"] .ent-more-msg::before { background: var(--eh-ok); }
.ent-hub .ent-recent-channel[data-failed="1"] .ent-more-msg::before { background: #ff7a70; }
.ent-hub .ent-recent-channel[data-failed="1"] .ent-more-msg { color: var(--eh-warn); }
.ent-hub .ent-recent-channel:not(.is-folded) .ent-more-msg { color: var(--eh-muted); }
.ent-hub .ent-recent-channel:not(.is-folded)[data-done="1"] .ent-more-msg { color: var(--eh-ok); }
.ent-hub .ent-recent-channel:not(.is-folded)[data-failed="1"] .ent-more-msg { color: var(--eh-warn); }

.ent-hub .ent-recent-channel .ent-recent-more-wrap { display: contents; }
.ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded] {
  grid-area: action;
  justify-self: end;
  height: 34px;
  padding: 0 13px;
  background: rgba(255, 255, 255, .06);
  border: 1px solid var(--eh-line-strong);
  color: var(--eh-ink);
  font-size: 12.5px;
  font-weight: 600;
}
.ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded]:hover { background: rgba(255, 255, 255, .12); border-color: rgba(255, 255, 255, .3); }
.ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded]::after {
  content: "";
  width: 6px;
  height: 6px;
  margin-left: 4px;
  border-right: 1.7px solid currentColor;
  border-bottom: 1.7px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  transition: transform .2s var(--eh-ease);
}
.ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded="true"]::after { transform: translateY(2px) rotate(-135deg); }
.ent-hub .ent-recent-more-wrap > .ent-more:not([aria-expanded]) {
  grid-area: more;
  justify-self: center;
  height: 36px;
  margin-top: 4px;
}

.ent-hub .ent-recent-channel .ent-grid {
  grid-area: grid;
  height: 620px;
  margin: 12px -16px 0;
  padding: 16px 16px 10px;
  overflow-y: auto;
  overscroll-behavior: auto;
  -webkit-overflow-scrolling: touch;
  border-top: 1px solid var(--eh-line);
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, .22) transparent;
}
.ent-hub .ent-recent-channel .ent-grid::-webkit-scrollbar { width: 8px; }
.ent-hub .ent-recent-channel .ent-grid::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, .22); border-radius: 4px; }
.ent-hub .ent-recent-channel .ent-grid.is-loading {
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;
  place-items: center;
}
.ent-hub .ent-recent-channel .ent-grid:empty { display: grid; }
.ent-hub .ent-recent-channel.is-folded .ent-grid { display: none; }
.ent-hub .ent-recent-wait {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  max-width: 100%;
  padding: 11px 16px;
  border: 1px solid var(--eh-line);
  border-radius: 999px;
  background: var(--eh-panel-2);
  color: var(--eh-muted);
  font-size: 13px;
  line-height: 1.4;
  text-align: center;
}
.ent-hub .ent-recent-channel .ent-grid.is-loading .ent-recent-wait::before {
  content: "";
  flex: none;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, .2);
  border-top-color: var(--eh-link);
  border-radius: 50%;
  animation: ent-spin .8s linear infinite;
}
@keyframes ent-spin { to { transform: rotate(360deg); } }
.ent-hub .ent-recent-channel[data-failed="1"] .ent-recent-wait { border-color: rgba(255, 68, 56, .4); color: var(--eh-warn); }
.ent-hub .ent-recent-channel .ent-card-item {
  content-visibility: auto;
  contain-intrinsic-size: auto 250px;
}
.ent-hub .ent-recent-fallback .ent-grid {
  height: auto;
  margin: 12px 0 0;
  padding: 16px 0 0;
  overflow: visible;
}
.ent-hub .ent-recent-fallback .ent-grid:empty { display: none; }

/* 8. Readable mode: high contrast and larger text -------------------------- */
.ent-hub.ent-readable {
  --eh-bg: #05070a;
  --eh-bg-2: #05070a;
  --eh-panel: #0f141c;
  --eh-panel-2: #151c27;
  --eh-panel-3: #1b2432;
  --eh-line: rgba(255, 255, 255, .34);
  --eh-line-strong: rgba(255, 255, 255, .62);
  --eh-chip: rgba(255, 255, 255, .14);
  --eh-ink: #ffffff;
  --eh-ink-strong: #ffffff;
  --eh-muted: #e7ecf3;
  --eh-soft: #d1d8e2;
  --eh-link: #9bd4ff;
  --eh-link-hover: #c9e7ff;
  --eh-focus: #9bd4ff;
  --eh-name-col: 270px;
  background: #05070a;
  font-size: 16px;
}
.ent-hub.ent-readable .ent-page-link { height: 36px; padding: 0 15px; font-size: 15px; }
.ent-hub.ent-readable .ent-read-toggle { min-width: 44px; height: 44px; font-size: 17px; }
.ent-hub.ent-readable .ent-search-input { height: 48px; padding: 0 20px; font-size: 17px; }
.ent-hub.ent-readable .ent-search-btn { width: 58px; height: 48px; }
.ent-hub.ent-readable .ent-chip { height: 38px; padding: 0 16px; font-size: 15px; }
.ent-hub.ent-readable .ent-chips-label { font-size: 12.5px; }
.ent-hub.ent-readable .ent-heading { font-size: clamp(22px, 2.2vw, 27px); }
.ent-hub.ent-readable .ent-featured-title { font-size: clamp(27px, 3vw, 40px); }
.ent-hub.ent-readable .ent-kicker { font-size: 12.5px; }
.ent-hub.ent-readable .ent-meta { font-size: 15px; }
.ent-hub.ent-readable .ent-desc { font-size: 16px; }
.ent-hub.ent-readable a.ent-watch:link,
.ent-hub.ent-readable a.ent-watch:visited { height: 46px; padding: 0 20px; font-size: 15px; }
.ent-hub.ent-readable .ent-keys { font-size: 13px; color: var(--eh-ink); }
.ent-hub.ent-readable .ent-ctl { width: 44px; height: 44px; }
.ent-hub.ent-readable .ent-ctl svg { width: 24px; height: 24px; }
.ent-hub.ent-readable .ent-ctl-main { width: 52px; height: 52px; }
.ent-hub.ent-readable .ent-ctl-cc { font-size: 14px; }
.ent-hub.ent-readable .ent-new-line { font-size: 15px; }
.ent-hub.ent-readable .ent-new-badge,
.ent-hub.ent-readable .ent-result.is-playing .ent-thumb::after { font-size: 12.5px; }
.ent-hub.ent-readable .ent-autoplay-text { font-size: 15px; }
.ent-hub.ent-readable .ent-autoplay-cancel { min-height: 40px; padding: 0 16px; font-size: 14px; }
.ent-hub.ent-readable .ent-resume { font-size: 15px; }
.ent-hub.ent-readable .ent-resume-btn { font-size: 14px; padding: 7px 13px; }
.ent-hub.ent-readable .ent-player-link-text { font-size: 16px; }
.ent-hub.ent-readable .ent-player-start-text { font-size: 17px; }
.ent-hub.ent-readable .ent-section-note { font-size: 14px; }
.ent-hub.ent-readable .ent-feed-status,
.ent-hub.ent-readable .ent-results-status { font-size: 15px; }
.ent-hub.ent-readable .ent-continue-item { width: clamp(250px, 24vw, 300px); }
.ent-hub.ent-readable .ent-continue-title { font-size: 17px; }
.ent-hub.ent-readable .ent-continue-meta,
.ent-hub.ent-readable .ent-continue-left { font-size: 14px; }
.ent-hub.ent-readable .ent-continue-remove { padding: 8px 11px; font-size: 14px; }
.ent-hub.ent-readable .ent-title { font-size: 17px; }
.ent-hub.ent-readable .ent-result .ent-meta { font-size: 14px; }
.ent-hub.ent-readable .ent-duration,
.ent-hub.ent-readable .ent-progress-text { font-size: 13px; }
.ent-hub.ent-readable .ent-avatar { width: 38px; height: 38px; font-size: 15px; }
.ent-hub.ent-readable .ent-fav { width: 38px; height: 38px; font-size: 18px; }
.ent-hub.ent-readable .ent-more { height: 44px; padding: 0 20px; font-size: 15px; }
.ent-hub.ent-readable .ent-clear { height: 38px; padding: 0 15px; font-size: 14px; }
.ent-hub.ent-readable .ent-fav-empty { font-size: 15px; }
.ent-hub.ent-readable .ent-fav-name { font-size: 16px; }
.ent-hub.ent-readable .ent-fav-btn { padding: 7px 10px; font-size: 14px; }
.ent-hub.ent-readable .ent-recent-name { font-size: 19px; }
.ent-hub.ent-readable .ent-recent-channel .ent-more-msg { font-size: 14.5px; }
.ent-hub.ent-readable .ent-recent-more-wrap > .ent-more[aria-expanded] { height: 40px; padding: 0 15px; font-size: 14px; }
.ent-hub.ent-readable .ent-recent-more-wrap > .ent-more:not([aria-expanded]) { height: 42px; }
.ent-hub.ent-readable .ent-recent-wait { font-size: 15px; }
.ent-hub.ent-readable .ent-suggest-note { font-size: 15px; }
.ent-hub.ent-readable .ent-suggest-prompt-text { font-size: 15px; }
.ent-hub.ent-readable .ent-more-msg,
.ent-hub.ent-readable .ent-note { font-size: 14px; }
.ent-hub.ent-readable :is(a, button, input, [tabindex]):focus-visible { outline-width: 3px; outline-offset: 3px; }
.ent-hub.ent-readable .ent-continue-play:focus-visible { outline-offset: -4px; }
.ent-hub.ent-readable .ent-facade:focus-visible,
.ent-hub.ent-readable .ent-player-start:focus-visible { outline-offset: -4px; }

/* 9. Responsive ------------------------------------------------------------ */
@media (max-width: 1180px) {
  .ent-hub .ent-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ent-hub .ent-fav-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 980px) {
  .ent-hub .ent-featured { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .ent-hub .ent-featured-copy { align-self: start; gap: 8px; }
}
@media (max-width: 860px) {
  .ent-hub .ent-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ent-hub .ent-fav-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 700px) {
  .ent-hub .ent-recent-channel {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "name action"
      "msg msg"
      "grid grid"
      "more more";
    row-gap: 1px;
    column-gap: 10px;
    padding: 11px 14px;
    border-radius: var(--eh-r-md);
  }
  .ent-hub .ent-recent-name { padding: 2px 0; font-size: 15.5px; }
  .ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded] { height: 32px; padding: 0 11px; }
  .ent-hub .ent-recent-channel .ent-grid {
    margin: 11px -14px 0;
    padding: 14px 14px 8px;
    height: 600px;
  }
}
@media (max-width: 600px) {
  .ent-hub {
    --eh-pad: 14px;
    margin: 8px 0 36px;
    padding: 14px 14px 22px;
    border-radius: var(--eh-r-lg);
  }
  .ent-hub .ent-bar {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    grid-template-areas:
      "logo switch switch"
      "search search toggle";
    gap: 10px 8px;
    margin-bottom: 14px;
    padding-bottom: 14px;
  }
  .ent-hub .ent-logo { grid-area: logo; gap: 6px; }
  .ent-hub .ent-logo-text { font-size: 19px; }
  .ent-hub .ent-page-switch { grid-area: switch; justify-self: end; }
  .ent-hub .ent-read-toggle { grid-area: toggle; justify-self: end; margin-left: 0; }
  .ent-hub .ent-search { grid-area: search; flex: 1 1 auto; max-width: none; margin: 0; }
  .ent-hub .ent-search-input { height: 44px; font-size: 16px; padding: 0 16px; }
  .ent-hub .ent-search-btn { height: 44px; width: 52px; }

  .ent-hub .ent-creator-chips { margin-bottom: 16px; }
  .ent-hub .ent-new-line { margin-bottom: 10px; padding: 5px 11px; font-size: 12.5px; }
  .ent-hub .ent-featured { gap: 16px; }
  .ent-hub .ent-featured-title { font-size: 22px; line-height: 1.16; }
  .ent-hub .ent-desc { font-size: 13.5px; }
  .ent-hub .ent-keys { display: none; }
  .ent-hub .ent-player-bar { margin-top: 12px; }

  .ent-hub .ent-continue { margin-top: 18px; padding: 13px; border-radius: var(--eh-r-md); }
  .ent-hub .ent-continue-list {
    gap: 12px;
    margin: 0 -13px;
    padding: 4px 13px 6px;
    scroll-padding: 0 13px;
    scrollbar-width: none;
  }
  .ent-hub .ent-continue-list::-webkit-scrollbar { display: none; }
  .ent-hub .ent-continue-item { width: 216px; }
  .ent-hub .ent-continue-title { font-size: 13.5px; }

  .ent-hub .ent-just,
  .ent-hub .ent-suggest,
  .ent-hub .ent-results,
  .ent-hub .ent-home { margin-top: 22px; padding-top: 22px; }
  .ent-hub .ent-favorites,
  .ent-hub .ent-recent { margin-top: 24px; padding-top: 22px; }
  .ent-hub .ent-home .ent-feed + .ent-feed { margin-top: 24px; padding-top: 22px; }
  .ent-hub .ent-just-toggle { display: inline-flex; }
  .ent-hub .ent-just.is-collapsed .ent-just-body { display: none; }
  .ent-hub .ent-heading { font-size: 19px; margin-bottom: 12px; }
  .ent-hub .ent-feed-status,
  .ent-hub .ent-results-status { margin-bottom: 14px; }
  .ent-hub .ent-recent > .ent-feed-status { min-height: 3em; }

  .ent-hub .ent-grid { gap: 18px 12px; }
  .ent-hub .ent-result { gap: 8px; }
  .ent-hub .ent-thumb { border-radius: 11px; }
  .ent-hub .ent-info { gap: 0; }
  .ent-hub .ent-avatar { display: none; }
  .ent-hub .ent-title { font-size: 13.5px; line-height: 1.34; }
  .ent-hub .ent-result .ent-meta { font-size: 11.5px; }
  .ent-hub .ent-duration,
  .ent-hub .ent-progress-text { font-size: 10.5px; padding: 1px 5px; bottom: 5px; }
  .ent-hub .ent-duration { right: 5px; }
  .ent-hub .ent-progress-text { left: 5px; max-width: calc(100% - 56px); }
  .ent-hub .ent-fav { top: 6px; right: 6px; width: 30px; height: 30px; font-size: 14px; }

  .ent-hub .ent-suggest-list {
    gap: 12px;
    margin: 0 -14px;
    padding: 6px 14px 10px;
    scroll-padding: 0 14px;
    scrollbar-width: none;
  }
  .ent-hub .ent-suggest-list::-webkit-scrollbar { display: none; }
  .ent-hub .ent-suggest-item { width: 168px; }
  .ent-hub .ent-fav-list { grid-template-columns: 1fr; }
  .ent-hub .ent-more-wrap { margin-top: 18px; }
  .ent-hub .ent-note { font-size: 11.5px; line-height: 1.6; }
}
@media (max-width: 360px) {
  .ent-hub .ent-logo-text { display: none; }
}
@media (prefers-contrast: more) {
  .ent-hub {
    --eh-ink: #ffffff;
    --eh-ink-strong: #ffffff;
    --eh-muted: #e8e8e8;
    --eh-soft: #d0d0d0;
    --eh-line: rgba(255, 255, 255, .4);
    --eh-line-strong: rgba(255, 255, 255, .66);
    --eh-chip: rgba(255, 255, 255, .18);
    --eh-link: #9bd4ff;
  }
}

/* 10. Hover, motion and contrast ------------------------------------------ */
@media (hover: hover) {
  .ent-hub .ent-result:hover .ent-thumb { box-shadow: 0 0 0 1px rgba(255, 255, 255, .14), var(--eh-shadow-md); }
  .ent-hub .ent-result:hover .ent-thumb img { transform: scale(1.045); }
  .ent-hub .ent-result:hover .ent-title { color: #ffffff; }
  .ent-hub .ent-continue-item:hover {
    border-color: var(--eh-line-strong);
    transform: translateY(-2px);
    box-shadow: var(--eh-shadow-md);
  }
  .ent-hub .ent-continue-item:hover .ent-continue-thumb img { transform: scale(1.045); }
}
.ent-hub .ent-result.is-playing .ent-thumb,
.ent-hub .ent-result.is-playing:hover .ent-thumb { box-shadow: 0 0 0 2px var(--eh-red), var(--eh-shadow-md); }
@media (hover: none) {
  .ent-hub .ent-keys { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ent-hub *,
  .ent-hub *::before,
  .ent-hub *::after { transition: none !important; animation: none !important; }
  .ent-hub .ent-result:hover .ent-thumb img,
  .ent-hub .ent-result:focus-visible .ent-thumb img,
  .ent-hub .ent-continue-item:hover .ent-continue-thumb img,
  .ent-hub .ent-continue-play:hover .ent-continue-thumb img,
  .ent-hub .ent-facade:hover .ent-facade-poster,
  .ent-hub .ent-facade:hover .ent-facade-play,
  .ent-hub .ent-player-start:hover .ent-player-start-icon { transform: none; }
  .ent-hub .ent-facade:hover .ent-facade-play { transform: translate(-50%, -50%); }
  .ent-hub .ent-continue-item:hover { transform: none; }
  .ent-hub .ent-fav:hover { transform: none; }
}

/* ==========================================================================
   YouTube 2026 look (dark): full-bleed page, masthead, guide, chips, cards,
   watch view, Up next and creator shelves.
   ========================================================================== */
html { background: #0f0f0f; }
body.ent-yt-body {
  background: #0f0f0f !important;
  color: #f1f1f1 !important;
  margin: 0 !important;
  max-width: none !important;
}
body.ent-yt-body .Body { display: block !important; max-width: none !important; margin: 0 !important; padding: 0 !important; background: #0f0f0f !important; color: #f1f1f1 !important; }
body.ent-yt-body .Body-header,
body.ent-yt-body .Page-header { display: none !important; }
body.ent-yt-body .Body-main { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; }
body.ent-yt-body .Main { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; width: 100% !important; }
body.ent-yt-body .Page.ent-hub-page { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; width: 100% !important; }
body.ent-yt-body .Page-content { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; width: 100% !important; font-family: Roboto, Arial, sans-serif; line-height: normal; font-variation-settings: normal; }
body.ent-yt-body .Body-footer { background: #0f0f0f !important; color: #aaa !important; max-width: none !important; margin: 0 !important; padding: 0 !important; }
body.ent-yt-body .Footer { margin: 0 auto !important; max-width: 100% !important; padding: 16px 24px 72px !important; color: #aaa !important; }
body.ent-yt-body .Footer :is(a, p, h2, .Footer-content p, .Footer-heading, .Footer-navList) { color: #aaa !important; font-family: Roboto, Arial, sans-serif !important; }
body.ent-yt-body .Footer a:hover { color: #f1f1f1 !important; }

.ent-hub {
  --eh-bg: #0f0f0f;
  --eh-bg-2: #0f0f0f;
  --eh-panel: #181818;
  --eh-panel-2: #212121;
  --eh-panel-3: #272727;
  --eh-ink: #f1f1f1;
  --eh-ink-strong: #ffffff;
  --eh-muted: #aaaaaa;
  --eh-soft: #717171;
  --eh-line: rgba(255, 255, 255, .1);
  --eh-line-strong: rgba(255, 255, 255, .2);
  --eh-chip: #272727;
  --eh-link: #3ea6ff;
  --eh-link-hover: #65b8ff;
  --eh-red: #ff0000;
  --eh-red-strong: #ff3333;
  --eh-focus: #3ea6ff;
  --eh-ok: #3ea6ff;
  --eh-warn: #ff6b6b;
  --eh-font: Roboto, Arial, "Segoe UI", sans-serif;
  --eh-font-head: Roboto, Arial, "Segoe UI", sans-serif;
  display: block;
  position: relative;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  color-scheme: dark;
  font-family: Roboto, Arial, "Segoe UI", sans-serif;
  font-size: 14px;
  font-variation-settings: normal;
  line-height: 1.4;
  color: #f1f1f1;
  background: #0f0f0f;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  -webkit-font-smoothing: antialiased;
}
.ent-hub button, .ent-hub input { font-family: inherit; }

/* Masthead */
.ent-hub .ent-bar {
  position: sticky;
  top: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px 4px;
  height: 56px;
  margin: 0;
  padding: 0 16px;
  background: #0f0f0f;
  border: 0;
}
.ent-hub .ent-menu-btn,
.ent-hub .ent-search-open,
.ent-hub .ent-settings-open {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #f1f1f1;
  cursor: pointer;
}
.ent-hub .ent-menu-btn:hover, .ent-hub .ent-search-open:hover, .ent-hub .ent-settings-open:hover { background: rgba(255, 255, 255, .1); }
.ent-hub .ent-menu-btn svg, .ent-hub .ent-search-open svg, .ent-hub .ent-settings-open svg { display: block; width: 24px; height: 24px; fill: currentColor; }
.ent-hub .ent-search-open { display: none; }
.ent-hub .ent-settings-open[aria-pressed="true"] { background: rgba(255, 255, 255, .14); }
.ent-hub .ent-logo,
.ent-hub a.ent-logo:link,
.ent-hub a.ent-logo:visited,
.ent-hub a.ent-logo:hover {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 40px;
  padding: 0 4px;
  color: #fff;
  text-decoration: none;
}
.ent-hub .ent-logo-mark { display: grid; place-items: center; flex: none; width: 28px; height: 20px; padding: 0 5px; background: #ff0000; border-radius: 6px; }
.ent-hub .ent-logo-mark svg { display: block; width: 14px; height: 14px; fill: #fff; }
.ent-hub .ent-logo-text { color: #fff; font-family: Roboto, Arial, sans-serif; font-size: 20px; font-weight: 700; font-variation-settings: normal; letter-spacing: -.045em; line-height: 1; }
.ent-hub .ent-bar-center { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; gap: 12px; min-width: 0; padding: 0 16px; }
.ent-hub .ent-search { display: flex; align-items: center; flex: 0 1 600px; width: 100%; max-width: 600px; min-width: 0; margin: 0; padding: 0; }
.ent-hub .ent-search-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 40px;
  padding: 0 16px;
  border: 1px solid #303030;
  border-right: 0;
  border-radius: 40px 0 0 40px;
  background: #121212;
  color: #f1f1f1;
  font: inherit;
  font-size: 16px;
  line-height: 24px;
  outline: none;
  box-shadow: none;
  transition: border-color .12s ease;
  -webkit-appearance: none;
  appearance: none;
}
.ent-hub .ent-search-input::placeholder { color: #888; opacity: 1; }
.ent-hub .ent-search-input:hover { border-color: #444; }
.ent-hub .ent-search-input:focus { background: #121212; border-color: #1c62b9; box-shadow: inset 0 0 0 1px #1c62b9; }
.ent-hub .ent-search-input:focus-visible { outline: none; }
.ent-hub .ent-search-btn {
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
  color: #f1f1f1;
  cursor: pointer;
  transition: background .12s ease;
}
.ent-hub .ent-search-btn:hover { background: #303030; border-color: #444; color: #fff; }
.ent-hub .ent-search-btn:active { background: #3a3a3a; }
.ent-hub .ent-search-btn:disabled { opacity: .5; cursor: progress; }
.ent-hub .ent-search-btn svg { display: block; width: 24px; height: 24px; fill: currentColor; }
.ent-hub .ent-mic-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .1);
  color: #f1f1f1;
  cursor: pointer;
}
.ent-hub .ent-mic-btn:hover { background: rgba(255, 255, 255, .18); }
.ent-hub .ent-mic-btn svg { display: block; width: 20px; height: 20px; fill: currentColor; }
.ent-hub .ent-bar-right { flex: none; display: flex; align-items: center; gap: 8px; margin-left: auto; }
.ent-hub .ent-page-switch { display: inline-flex; align-items: center; gap: 2px; padding: 2px; background: transparent; border: 1px solid rgba(255, 255, 255, .15); border-radius: 20px; }
.ent-hub .ent-page-link,
.ent-hub a.ent-page-link:link,
.ent-hub a.ent-page-link:visited {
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
  transition: background .12s ease, color .12s ease;
}
.ent-hub .ent-page-link:hover,
.ent-hub a.ent-page-link:hover { background: rgba(255, 255, 255, .1); color: #f1f1f1; }
.ent-hub .ent-page-link.is-active,
.ent-hub a.ent-page-link.is-active:link,
.ent-hub a.ent-page-link.is-active:visited,
.ent-hub .ent-page-link.is-active:hover { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-read-toggle {
  flex: none;
  display: inline-grid;
  place-items: center;
  min-width: 40px;
  height: 40px;
  padding: 0 10px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #f1f1f1;
  cursor: pointer;
  font-family: Roboto, Arial, sans-serif;
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
}
.ent-hub .ent-read-toggle:hover { background: rgba(255, 255, 255, .1); color: #fff; }
.ent-hub .ent-read-toggle[aria-pressed="true"] { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-profile,
.ent-hub a.ent-profile:link,
.ent-hub a.ent-profile:visited {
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
.ent-hub .ent-profile:hover { background: #8b4cc4; }

/* Sidebar guide */
.ent-hub .ent-side {
  position: fixed;
  left: 0;
  top: 56px;
  bottom: 0;
  z-index: 75;
  width: 240px;
  margin: 0;
  padding: 12px 12px 28px;
  overflow-x: hidden;
  overflow-y: auto;
  background: #0f0f0f;
  color: #f1f1f1;
  border: 0;
  transform: translateX(-100%);
  transition: transform .18s ease;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, .25) transparent;
}
.ent-hub.ent-side-open .ent-side { transform: translateX(0); }
.ent-hub .ent-side-nav { display: flex; flex-direction: column; gap: 2px; }
.ent-hub .ent-side-link {
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #f1f1f1;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
.ent-hub .ent-side-link:hover { background: rgba(255, 255, 255, .1); }
.ent-hub a.ent-side-link:link,
.ent-hub a.ent-side-link:visited { color: #f1f1f1; text-decoration: none; }
.ent-hub a.ent-side-link:hover { color: #fff; }
.ent-hub .ent-side-link.is-active { background: rgba(255, 255, 255, .1); font-weight: 500; }
.ent-hub .ent-side-link svg { flex: none; width: 24px; height: 24px; fill: currentColor; }
.ent-hub .ent-side-link span { overflow: hidden; text-overflow: ellipsis; }
.ent-hub .ent-side-static { cursor: default; }
.ent-hub .ent-side-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-right: 8px; }
.ent-hub .ent-side-row .ent-side-link { flex: 1 1 auto; width: auto; min-width: 0; }
.ent-hub .ent-side-rule { height: 1px; margin: 10px 0; background: rgba(255, 255, 255, .1); }
.ent-hub .ent-side-title { padding: 6px 12px; color: #f1f1f1; font-size: 15px; font-weight: 500; line-height: 22px; }
.ent-hub .ent-side-subs { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0; list-style: none; }
.ent-hub .ent-side-sub { display: flex; align-items: center; gap: 14px; width: 100%; height: 40px; padding: 0 12px; border: 0; border-radius: 8px; background: transparent; color: #f1f1f1; font-size: 14px; text-align: left; cursor: pointer; }
.ent-hub .ent-side-sub:hover { background: rgba(255, 255, 255, .1); }
.ent-hub .ent-side-sub-avatar { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; color: #fff; font-size: 11px; font-weight: 600; line-height: 1; }
.ent-hub .ent-side-sub-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-side-empty { margin: 0; padding: 4px 12px; color: #aaa; font-size: 12px; line-height: 18px; }
.ent-hub .ent-side-tools { display: none; flex-wrap: wrap; gap: 6px; padding: 0 12px; }
.ent-hub .ent-side-tool { display: inline-flex; align-items: center; min-height: 32px; padding: 0 10px; border: 0; border-radius: 8px; background: rgba(255, 255, 255, .1); color: #f1f1f1; font-size: 12px; font-weight: 500; line-height: 16px; cursor: pointer; text-decoration: none; }
.ent-hub a.ent-side-tool:link, .ent-hub a.ent-side-tool:visited { color: #f1f1f1; }
.ent-hub .ent-side-tool:hover, .ent-hub a.ent-side-tool:hover { background: rgba(255, 255, 255, .18); color: #fff; }
.ent-hub .ent-side-tool[aria-pressed="true"] { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-side-mobile-rule, .ent-hub .ent-side-mobile-only { display: none; }
.ent-hub .ent-side-scrim { position: fixed; inset: 56px 0 0; z-index: 74; margin: 0; padding: 0; border: 0; background: rgba(0, 0, 0, .55); cursor: default; }
/* Main content and view states */
.ent-hub .ent-main { display: block; min-width: 0; min-height: calc(100vh - 56px); margin-left: 0; padding: 0; }
@media (min-width: 1200px) {
  .ent-hub.ent-view-home.ent-side-open .ent-main,
  .ent-hub.ent-view-search.ent-side-open .ent-main,
  .ent-hub.ent-view-watchlater.ent-side-open .ent-main,
  .ent-hub.ent-view-settings.ent-side-open .ent-main { margin-left: 240px; }
}
.ent-hub.ent-view-watch .ent-main > .ent-new-line,
.ent-hub.ent-view-watch .ent-main > .ent-chips,
.ent-hub.ent-view-search .ent-main > .ent-new-line,
.ent-hub.ent-view-search .ent-main > .ent-chips,
.ent-hub.ent-view-watchlater .ent-main > .ent-new-line,
.ent-hub.ent-view-watchlater .ent-main > .ent-chips,
.ent-hub.ent-view-settings .ent-main > .ent-new-line,
.ent-hub.ent-view-settings .ent-main > .ent-chips { display: none !important; }
.ent-hub.ent-view-watch .ent-continue,
.ent-hub.ent-view-watch .ent-just,
.ent-hub.ent-view-watch .ent-suggest,
.ent-hub.ent-view-watch .ent-results,
.ent-hub.ent-view-watch .ent-watchlater,
.ent-hub.ent-view-watch .ent-home,
.ent-hub.ent-view-watch .ent-favorites,
.ent-hub.ent-view-watch .ent-recent,
.ent-hub.ent-view-watch .ent-note,
.ent-hub.ent-view-search .ent-continue,
.ent-hub.ent-view-search .ent-just,
.ent-hub.ent-view-search .ent-suggest,
.ent-hub.ent-view-search .ent-watchlater,
.ent-hub.ent-view-search .ent-home,
.ent-hub.ent-view-search .ent-favorites,
.ent-hub.ent-view-search .ent-recent,
.ent-hub.ent-view-search .ent-note,
.ent-hub.ent-view-watchlater .ent-continue,
.ent-hub.ent-view-watchlater .ent-just,
.ent-hub.ent-view-watchlater .ent-suggest,
.ent-hub.ent-view-watchlater .ent-results,
.ent-hub.ent-view-watchlater .ent-home,
.ent-hub.ent-view-watchlater .ent-favorites,
.ent-hub.ent-view-watchlater .ent-recent,
.ent-hub.ent-view-watchlater .ent-note,
.ent-hub.ent-view-watchlater .ent-settings,
.ent-hub.ent-view-watch .ent-settings,
.ent-hub.ent-view-search .ent-settings,
.ent-hub.ent-view-settings .ent-continue,
.ent-hub.ent-view-settings .ent-just,
.ent-hub.ent-view-settings .ent-suggest,
.ent-hub.ent-view-settings .ent-results,
.ent-hub.ent-view-settings .ent-watchlater,
.ent-hub.ent-view-settings .ent-home,
.ent-hub.ent-view-settings .ent-favorites,
.ent-hub.ent-view-settings .ent-recent,
.ent-hub.ent-view-settings .ent-note { display: none !important; }

/* Filter chips */
.ent-hub .ent-chips {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 12px 24px 8px;
  overflow-x: auto;
  overflow-y: hidden;
  background: #0f0f0f;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  -webkit-mask-image: none;
  mask-image: none;
}
.ent-hub .ent-chips::-webkit-scrollbar { display: none; }
.ent-hub .ent-topic-chips { padding-top: 12px; }
.ent-hub .ent-creator-chips { margin-bottom: 0; padding-top: 0; padding-bottom: 8px; }
.ent-hub .ent-chips-label { flex: none; margin-right: 2px; padding: 0 4px; color: #aaa; font-size: 14px; font-weight: 500; letter-spacing: 0; line-height: 20px; text-transform: none; }
.ent-hub .ent-chip {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: #272727;
  color: #f1f1f1;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  transition: background .12s ease, color .12s ease;
}
.ent-hub .ent-chip:hover { background: #3f3f3f; border: 0; }
.ent-hub .ent-chip:active { transform: none; }
.ent-hub .ent-chip[aria-pressed="true"],
.ent-hub .ent-chip[aria-pressed="true"]:hover { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-chip-toggle .ent-chip-knob { position: relative; flex: none; width: 26px; height: 14px; border-radius: 8px; background: rgba(255, 255, 255, .3); transition: background .12s ease; }
.ent-hub .ent-chip-toggle .ent-chip-knob::after { content: ""; position: absolute; top: 2px; left: 2px; width: 10px; height: 10px; border-radius: 50%; background: #fff; transition: transform .12s ease; }
.ent-hub .ent-chip-toggle[aria-pressed="true"] .ent-chip-knob { background: rgba(0, 0, 0, .35); }
.ent-hub .ent-chip-toggle[aria-pressed="true"] .ent-chip-knob::after { transform: translateX(12px); }
.ent-hub .ent-new-line {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: calc(100% - 48px);
  margin: 0 24px 8px;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background: rgba(255, 255, 255, .1);
  color: #f1f1f1;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ent-hub .ent-new-line::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: #ff0000; box-shadow: none; }

/* Section rhythm and headings */
.ent-hub .ent-heading {
  margin: 0 0 12px;
  color: #f1f1f1;
  font-family: Roboto, Arial, sans-serif;
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: 0;
  text-transform: none;
}
.ent-hub .ent-section-head, .ent-hub .ent-results-head, .ent-hub .ent-just-head, .ent-hub .ent-suggest-head { margin: 0 0 10px; gap: 6px 14px; }
.ent-hub .ent-section-note { color: #aaa; font-size: 14px; font-weight: 400; line-height: 20px; }
.ent-hub .ent-feed-status, .ent-hub .ent-results-status { margin: 0 0 12px; color: #aaa; font-size: 14px; line-height: 20px; }
.ent-hub a.ent-results-link:link, .ent-hub a.ent-results-link:visited { color: #3ea6ff; font-weight: 500; }
.ent-hub a.ent-results-link:hover { color: #65b8ff; }
.ent-hub .ent-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px 16px; margin: 0; padding: 0; list-style: none; }
.ent-hub .ent-grid:empty { display: none; }
.ent-hub.ent-view-search .ent-results { margin: 0; padding: 12px 24px 0; border: 0; scroll-margin-top: 64px; }
.ent-hub.ent-view-search .ent-results-head { margin: 0 0 8px; }
.ent-hub.ent-view-search .ent-results-status { margin: 0 0 16px; }
.ent-hub.ent-view-search .ent-more-wrap { margin-top: 24px; }
@media (min-width: 1200px) {
  .ent-hub.ent-view-search .ent-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

/* Video cards */
.ent-hub .ent-card-item { position: relative; min-width: 0; }
.ent-hub .ent-result { display: flex; flex-direction: column; gap: 0; width: 100%; margin: 0; padding: 0; border: 0; background: transparent; color: #f1f1f1; font: inherit; text-align: left; cursor: pointer; -webkit-appearance: none; appearance: none; }
.ent-hub .ent-result:focus-visible { outline: 2px solid #3ea6ff; outline-offset: 4px; border-radius: 12px; }
.ent-hub .ent-thumb { position: relative; display: block; overflow: hidden; width: 100%; aspect-ratio: 16 / 9; background: #202020; border-radius: 12px; box-shadow: none; transition: none; }
.ent-hub .ent-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; transition: none; }
.ent-hub .ent-result:active .ent-thumb img { transform: none; }
.ent-hub .ent-duration { position: absolute; right: 8px; bottom: 8px; display: inline-flex; align-items: center; height: 20px; padding: 0 4px; border-radius: 4px; background: rgba(0, 0, 0, .8); color: #fff; font-size: 12px; font-weight: 500; line-height: 18px; font-variant-numeric: tabular-nums; letter-spacing: 0; }
.ent-hub .ent-short-badge { position: absolute; left: 8px; bottom: 8px; z-index: 1; display: inline-flex; align-items: center; height: 20px; padding: 0 6px; border-radius: 4px; background: rgba(0, 0, 0, .8); color: #fff; font-size: 12px; font-weight: 500; line-height: 18px; letter-spacing: 0; pointer-events: none; }
.ent-hub .ent-progress { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: rgba(255, 255, 255, .4); pointer-events: none; }
.ent-hub .ent-progress-fill { display: block; width: 0; height: 100%; background: #ff0000; border-radius: 0; }
.ent-hub .ent-progress-text { position: absolute; left: 8px; bottom: 8px; display: inline-flex; align-items: center; max-width: calc(100% - 80px); height: 20px; padding: 0 4px; overflow: hidden; border-radius: 4px; background: rgba(0, 0, 0, .8); color: #fff; font-size: 12px; font-weight: 500; line-height: 18px; text-overflow: ellipsis; white-space: nowrap; pointer-events: none; }
.ent-hub .ent-progress-text.is-done { background: rgba(0, 0, 0, .8); }
.ent-hub .ent-new-badge { position: absolute; top: 8px; left: 8px; z-index: 1; display: inline-flex; align-items: center; height: 20px; padding: 0 6px; border-radius: 4px; background: rgba(0, 0, 0, .8); color: #fff; font-size: 12px; font-weight: 500; line-height: 18px; letter-spacing: 0; pointer-events: none; box-shadow: none; }
.ent-hub .ent-result.is-playing .ent-thumb::after { content: "Playing"; position: absolute; top: 50%; left: 50%; bottom: auto; z-index: 1; padding: 2px 8px; border-radius: 4px; background: rgba(0, 0, 0, .8); color: #fff; font-size: 12px; font-weight: 500; line-height: 18px; white-space: nowrap; transform: translate(-50%, -50%); pointer-events: none; }
.ent-hub .ent-info { display: flex; align-items: flex-start; gap: 12px; width: 100%; margin-top: 12px; }
.ent-hub .ent-avatar { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border: 0; border-radius: 50%; background: #3f3f3f !important; color: #fff; font-size: 15px; font-weight: 500; line-height: 1; }
.ent-hub .ent-text { display: flex; flex-direction: column; gap: 0; min-width: 0; flex: 1; }
.ent-hub .ent-title { display: -webkit-box; min-height: 0; overflow: hidden; margin: 0; color: #f1f1f1; font-family: Roboto, Arial, sans-serif; font-size: 16px; font-weight: 500; letter-spacing: 0; line-height: 22px; text-transform: none; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.ent-hub .ent-result .ent-meta { overflow: hidden; color: #aaa; font-size: 14px; font-weight: 400; line-height: 20px; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-fav { position: absolute; top: 8px; right: 8px; z-index: 2; display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: rgba(0, 0, 0, .6); color: #fff; cursor: pointer; font-size: 16px; line-height: 1; transition: background .12s ease, color .12s ease; }
.ent-hub .ent-fav:hover { background: rgba(0, 0, 0, .85); border: 0; color: #fff; }
.ent-hub .ent-fav[aria-pressed="true"], .ent-hub .ent-fav[aria-pressed="true"]:hover { background: #f1f1f1; border: 0; color: #0f0f0f; }
/* Watch later save buttons */
.ent-hub .ent-save { position: absolute; top: 8px; right: 48px; z-index: 2; display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: rgba(0, 0, 0, .6); color: #fff; cursor: pointer; line-height: 1; transition: background .12s ease, color .12s ease; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
.ent-hub .ent-save:hover { background: rgba(0, 0, 0, .85); color: #fff; }
.ent-hub .ent-save[aria-pressed="true"], .ent-hub .ent-save[aria-pressed="true"]:hover { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-save::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; }
.ent-hub .ent-save svg { display: block; width: 18px; height: 18px; }
.ent-hub .ent-save:focus-visible { outline: 2px solid #3ea6ff; outline-offset: 2px; }
.ent-hub .ent-save.ent-save-solo { right: 8px; }
.ent-hub .ent-upnext-item { position: relative; }
.ent-hub .ent-upnext-save { top: 0; right: 0; background: rgba(255, 255, 255, .1); color: #f1f1f1; }
.ent-hub .ent-upnext-save:hover { background: rgba(255, 255, 255, .2); color: #fff; }
.ent-hub .ent-upnext-save[aria-pressed="true"], .ent-hub .ent-upnext-save[aria-pressed="true"]:hover { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-upnext-item.has-save .ent-upnext-info { padding-right: 34px; }
.ent-hub .ent-continue-item { position: relative; }
.ent-hub .ent-continue-save { top: 8px; right: 8px; background: rgba(0, 0, 0, .65); color: #fff; }
.ent-hub .ent-watch-save-icon { display: grid; place-items: center; flex: none; width: 20px; height: 20px; }
.ent-hub .ent-watch-save-icon svg { display: block; width: 20px; height: 20px; }
.ent-hub button.ent-action-pill.ent-watch-save[aria-pressed="true"],
.ent-hub button.ent-action-pill.ent-watch-save[aria-pressed="true"]:hover { background: #f1f1f1; color: #0f0f0f; }
/* Watch later view */
.ent-hub .ent-watchlater { margin: 0; padding: 12px 24px 0; border: 0; scroll-margin-top: 64px; }
.ent-hub .ent-watchlater-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 14px; margin: 0 0 12px; }
.ent-hub .ent-watchlater-head .ent-heading { margin: 0; }
.ent-hub .ent-watchlater-empty { margin: 0; padding: 14px 16px; border: 1px dashed rgba(255, 255, 255, .2); border-radius: 12px; color: #aaa; font-size: 14px; line-height: 20px; }
.ent-hub .ent-side-count { flex: none; margin-left: auto; color: #aaa; font-size: 12px; font-weight: 500; line-height: 18px; font-variant-numeric: tabular-nums; }
@media (min-width: 1200px) {
  .ent-hub.ent-view-watchlater .ent-watchlater .ent-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 700px) {
  .ent-hub .ent-watchlater { padding: 8px 16px 0; }
}
.ent-hub .ent-result:hover .ent-thumb { box-shadow: none; }
.ent-hub .ent-result:hover .ent-thumb img { transform: none; }
.ent-hub .ent-result:hover .ent-title { color: #f1f1f1; }

/* Settings view */
.ent-hub .ent-settings { margin: 0; padding: 16px 24px 280px; max-width: 880px; border: 0; scroll-margin-top: 64px; }
.ent-hub .ent-settings-head { margin: 0 0 16px; }
.ent-hub .ent-settings-head .ent-heading { margin: 0 0 4px; }
.ent-hub .ent-settings-intro { margin: 0; color: #aaa; font-size: 13px; line-height: 19px; }
.ent-hub .ent-settings-group { margin: 0 0 18px; }
.ent-hub .ent-settings-group-title { margin: 0 0 8px; color: #f1f1f1; font-size: 15px; font-weight: 600; line-height: 21px; }
.ent-hub .ent-settings-list { list-style: none; margin: 0; padding: 0; border: 1px solid rgba(255, 255, 255, .12); border-radius: 12px; background: #181818; }
.ent-hub .ent-setting { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 14px; border-top: 1px solid rgba(255, 255, 255, .08); min-width: 0; }
.ent-hub .ent-setting:first-child { border-top: 0; }
.ent-hub .ent-setting-text { flex: 1 1 210px; min-width: 0; }
.ent-hub .ent-setting-name { display: block; color: #f1f1f1; font-size: 14px; font-weight: 500; line-height: 20px; }
.ent-hub .ent-setting-help { margin: 2px 0 0; color: #aaa; font-size: 12px; line-height: 17px; overflow-wrap: anywhere; }
.ent-hub .ent-setting-control { flex: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; max-width: 100%; margin-left: auto; }
.ent-hub .ent-setting-state { color: #ddd; font-size: 13px; line-height: 18px; font-variant-numeric: tabular-nums; }
.ent-hub .ent-setting-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 34px; padding: 6px 12px; border: 0; border-radius: 17px; background: rgba(255, 255, 255, .12); color: #f1f1f1; cursor: pointer; font: inherit; font-size: 13px; font-weight: 500; line-height: 18px; text-align: center; }
.ent-hub .ent-setting-btn:hover { background: rgba(255, 255, 255, .22); color: #fff; }
.ent-hub .ent-setting-btn:disabled { opacity: .45; cursor: not-allowed; }
.ent-hub .ent-setting-btn.is-primary { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-setting-btn.is-primary:hover { background: #fff; color: #0f0f0f; }
.ent-hub .ent-setting-btn.is-danger { color: #ff7b7b; }
.ent-hub .ent-setting-btn.is-danger:hover { background: rgba(255, 80, 80, .18); color: #fff; }
.ent-hub .ent-setting-select { max-width: 100%; min-width: 0; height: 36px; padding: 0 8px; border: 1px solid rgba(255, 255, 255, .22); border-radius: 8px; background: #0f0f0f; color: #f1f1f1; font: inherit; font-size: 13px; }
.ent-hub .ent-setting-select:disabled { opacity: .65; }
.ent-hub .ent-setting-chips { display: flex; flex-wrap: wrap; gap: 6px; width: 100%; margin: 2px 0 0; padding: 0; list-style: none; }
.ent-hub .ent-setting-chip { display: inline-flex; align-items: center; gap: 2px; max-width: 100%; padding: 2px 2px 2px 10px; border-radius: 14px; background: rgba(255, 255, 255, .1); color: #f1f1f1; font-size: 12px; line-height: 18px; }
.ent-hub .ent-setting-chip-name { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-setting-chip-remove { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: #ddd; cursor: pointer; font: inherit; font-size: 16px; line-height: 1; }
.ent-hub .ent-setting-chip-remove:hover { background: rgba(255, 255, 255, .16); color: #fff; }
.ent-hub .ent-setting-empty { margin: 0; color: #888; font-size: 12px; line-height: 17px; }
.ent-hub .ent-setting-full { flex: 1 1 100%; min-width: 0; }
@media (max-width: 700px) {
  .ent-hub .ent-settings { padding: 12px 16px 280px; }
  .ent-hub .ent-setting { padding: 12px; }
  .ent-hub .ent-setting-text { flex-basis: 180px; }
  .ent-hub .ent-setting-select { width: 150px; }
  .ent-hub .ent-setting-chip-name { max-width: 150px; }
}

/* Pill buttons */
.ent-hub .ent-more { display: inline-flex; align-items: center; justify-content: center; height: 36px; padding: 0 16px; border: 0; border-radius: 18px; background: rgba(255, 255, 255, .1); color: #f1f1f1; cursor: pointer; font-size: 14px; font-weight: 500; line-height: 1; transition: background .12s ease; }
.ent-hub .ent-more:hover { background: rgba(255, 255, 255, .2); border: 0; color: #fff; }
.ent-hub .ent-more-wrap { margin: 20px 0 0; text-align: center; }
.ent-hub .ent-more-msg { margin: 10px 0 0; color: #aaa; font-size: 12px; line-height: 18px; }
.ent-hub .ent-clear { display: inline-flex; align-items: center; justify-content: center; height: 36px; padding: 0 16px; border: 0; border-radius: 18px; background: rgba(255, 255, 255, .1); color: #f1f1f1; cursor: pointer; font-size: 14px; font-weight: 500; line-height: 1; white-space: nowrap; transition: background .12s ease; }
.ent-hub .ent-clear:hover { background: rgba(255, 255, 255, .2); border: 0; color: #fff; }
.ent-hub .ent-clear.ent-suggest-danger { border: 0; color: #ff6b6b; }
.ent-hub .ent-clear.ent-suggest-danger:hover { background: rgba(255, 80, 80, .18); border: 0; color: #fff; }

/* Continue watching shelf */
.ent-hub .ent-continue { margin: 8px 24px 0; padding: 0; background: none; border: 0; border-radius: 0; }
.ent-hub .ent-continue-list { display: flex; align-items: flex-start; gap: 16px; margin: 0 -8px; padding: 4px 8px 8px; overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity; scroll-padding: 0 8px; -webkit-overflow-scrolling: touch; }
.ent-hub .ent-continue-list::-webkit-scrollbar { display: none; }
.ent-hub .ent-continue-item { flex: 0 0 auto; display: flex; flex-direction: column; width: 320px; min-width: 0; overflow: visible; background: transparent; border: 0; border-radius: 12px; box-shadow: none; scroll-snap-align: start; transition: none; }
.ent-hub .ent-continue-play { display: flex; flex: 1 1 auto; flex-direction: column; width: 100%; padding: 0; border: 0; background: transparent; color: #f1f1f1; font: inherit; text-align: left; cursor: pointer; }
.ent-hub .ent-continue-play:focus-visible { outline-offset: 3px; border-radius: 12px; }
.ent-hub .ent-continue-thumb { position: relative; display: block; overflow: hidden; aspect-ratio: 16 / 9; background: #202020; border-radius: 12px; }
.ent-hub .ent-continue-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; transition: none; }
.ent-hub .ent-continue-track { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: rgba(255, 255, 255, .4); }
.ent-hub .ent-continue-fill { display: block; height: 100%; background: #ff0000; border-radius: 0; }
.ent-hub .ent-continue-title { display: -webkit-box; min-height: 0; overflow: hidden; margin: 10px 0 0; padding: 0; color: #f1f1f1; font-size: 16px; font-weight: 500; letter-spacing: 0; line-height: 22px; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.ent-hub .ent-continue-meta { display: block; overflow: hidden; margin-top: 2px; padding: 0; color: #aaa; font-size: 14px; font-weight: 400; line-height: 20px; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-continue-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 2px; padding: 0; border: 0; background: transparent; }
.ent-hub .ent-continue-left { color: #aaa; font-size: 12px; font-weight: 400; line-height: 18px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ent-hub .ent-continue-remove { flex: none; padding: 2px 6px; border: 0; border-radius: 4px; background: transparent; color: #aaa; cursor: pointer; font-size: 12px; font-weight: 500; line-height: 16px; }
.ent-hub .ent-continue-remove:hover { background: rgba(255, 255, 255, .1); border: 0; color: #f1f1f1; }
.ent-hub .ent-continue-item:hover { border: 0; transform: none; box-shadow: none; }
.ent-hub .ent-continue-item:hover .ent-continue-thumb img { transform: none; }
/* Just uploaded, suggestions, home feeds, favorites */
.ent-hub .ent-just, .ent-hub .ent-suggest { margin: 28px 24px 0; padding: 0; border: 0; }
.ent-hub .ent-just-body .ent-feed-status { margin: 0 0 12px; }
.ent-hub .ent-more-wrap.ent-just-more-wrap { margin-top: 20px; }
.ent-hub .ent-just-toggle { display: none; align-items: center; }
.ent-hub .ent-suggest-note { margin: 0 0 12px; color: #aaa; font-size: 14px; line-height: 20px; }
.ent-hub .ent-suggest-prompt { margin: 0 0 12px; padding: 12px; border: 0; border-radius: 12px; background: rgba(255, 255, 255, .1); }
.ent-hub .ent-suggest-prompt-text { color: #f1f1f1; font-size: 14px; line-height: 20px; }
.ent-hub .ent-suggest-list { display: flex; gap: 16px; margin: 0 -8px; padding: 4px 8px 8px; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding: 0 8px; scrollbar-width: none; -webkit-overflow-scrolling: touch; -webkit-mask-image: none; mask-image: none; }
.ent-hub .ent-suggest-list::-webkit-scrollbar { display: none; }
.ent-hub .ent-suggest-list:empty { display: none; }
.ent-hub .ent-suggest-item { flex: 0 0 auto; width: 300px; scroll-snap-align: start; }
.ent-hub .ent-home { margin: 0; padding: 0; border: 0; }
.ent-hub .ent-home .ent-feed { margin: 0; padding: 0 24px; }
.ent-hub .ent-home .ent-feed:first-child { margin-top: 16px; }
.ent-hub .ent-home .ent-feed + .ent-feed { margin-top: 32px; padding-top: 0; border-top: 0; }
.ent-hub .ent-favorites { margin: 32px 24px 0; padding: 0; border: 0; }
.ent-hub .ent-fav-empty { margin: 0; padding: 0; border: 0; border-radius: 0; color: #aaa; font-size: 14px; line-height: 20px; }
.ent-hub .ent-fav-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px 16px; margin: 0; padding: 0; list-style: none; }
.ent-hub .ent-fav-item { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 8px; background: transparent; border: 0; border-radius: 8px; transition: background .12s ease; }
.ent-hub .ent-fav-item:hover { background: rgba(255, 255, 255, .08); border: 0; }
.ent-hub .ent-fav-avatar { flex: none; width: 48px; height: 48px; font-size: 18px; }
.ent-hub .ent-fav-name { flex: 1; min-width: 0; overflow: hidden; color: #f1f1f1; font-size: 14px; font-weight: 500; line-height: 20px; text-overflow: ellipsis; white-space: nowrap; overflow-wrap: normal; }
.ent-hub .ent-fav-btn { flex: none; padding: 6px 10px; border: 0; border-radius: 16px; background: transparent; cursor: pointer; font-size: 12px; font-weight: 500; line-height: 16px; white-space: nowrap; }
.ent-hub .ent-fav-see { background: rgba(255, 255, 255, .1); color: #f1f1f1; }
.ent-hub .ent-fav-see:hover { background: rgba(255, 255, 255, .2); color: #fff; }
.ent-hub .ent-fav-remove { color: #aaa; }
.ent-hub .ent-fav-remove:hover { background: rgba(255, 255, 255, .1); color: #f1f1f1; }
.ent-hub .ent-note { max-width: 96ch; margin: 32px 24px 0; padding: 16px 0 0; border-top: 1px solid rgba(255, 255, 255, .1); color: #717171; font-size: 12px; line-height: 18px; }

/* Creator shelves: a channel row that opens into a video grid */
.ent-hub .ent-recent { margin: 32px 24px 0; padding: 0; border: 0; }
.ent-hub .ent-recent > .ent-feed-status { min-height: 0; margin: 0 0 6px; color: #aaa; font-size: 14px; line-height: 20px; }
.ent-hub .ent-recent-list { display: flex; flex-direction: column; gap: 0; }
.ent-hub .ent-recent-channel {
  position: relative;
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) auto;
  grid-template-areas:
    "avatar name action"
    "avatar msg action"
    "grid grid grid"
    "more more more";
  align-items: center;
  column-gap: 12px;
  row-gap: 0;
  min-width: 0;
  margin: 0;
  padding: 10px 4px;
  background: transparent;
  border: 0;
  border-bottom: 1px solid rgba(255, 255, 255, .1);
  border-radius: 0;
  cursor: pointer;
  scroll-margin-top: 64px;
  transition: background .12s ease;
}
.ent-hub .ent-recent-channel:hover { background: rgba(255, 255, 255, .06); border-color: rgba(255, 255, 255, .1); }
.ent-hub .ent-recent-channel:not(.is-folded) { padding: 10px 4px 20px; background: transparent; border-color: rgba(255, 255, 255, .1); box-shadow: none; }
.ent-hub .ent-recent-avatar { grid-area: avatar; align-self: center; width: 40px; height: 40px; font-size: 16px; }
.ent-hub .ent-recent-channel:not(.is-folded) .ent-recent-avatar { align-self: start; margin-top: 2px; }
.ent-hub .ent-recent-name { grid-area: name; min-width: 0; padding: 0; border-radius: 0; color: #f1f1f1; font-family: Roboto, Arial, sans-serif; font-size: 16px; font-weight: 500; letter-spacing: 0; line-height: 22px; text-transform: none; overflow-wrap: anywhere; cursor: pointer; }
.ent-hub .ent-recent-channel:not(.is-folded) .ent-recent-name { color: #f1f1f1; font-size: 18px; font-weight: 700; line-height: 24px; }
.ent-hub .ent-recent-channel .ent-more-msg { grid-area: msg; min-width: 0; margin: 0; overflow: hidden; color: #aaa; font-size: 12px; font-weight: 400; line-height: 18px; font-variant-numeric: tabular-nums; text-align: left; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-recent-channel .ent-more-msg::before { display: none; }
.ent-hub .ent-recent-channel:not(.is-folded) .ent-more-msg { color: #aaa; }
.ent-hub .ent-recent-channel[data-failed="1"] .ent-more-msg,
.ent-hub .ent-recent-channel:not(.is-folded)[data-failed="1"] .ent-more-msg { color: #ff7a70; }
.ent-hub .ent-recent-channel .ent-recent-more-wrap { display: contents; }
.ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded] { grid-area: action; justify-self: end; height: 36px; padding: 0 16px; background: rgba(255, 255, 255, .1); border: 0; border-radius: 18px; color: #f1f1f1; font-size: 14px; font-weight: 500; }
.ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded]:hover { background: rgba(255, 255, 255, .2); }
.ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded]::after { display: none; }
.ent-hub .ent-recent-more-wrap > .ent-more:not([aria-expanded]) { grid-area: more; justify-self: center; height: 36px; margin-top: 12px; }
.ent-hub .ent-recent-channel .ent-grid { grid-area: grid; height: auto; max-height: none; margin: 16px 0 0; padding: 0; overflow: visible; border-top: 0; scrollbar-width: none; }
.ent-hub .ent-recent-channel .ent-grid::-webkit-scrollbar { display: none; }
.ent-hub .ent-recent-channel .ent-grid.is-loading { grid-template-columns: 1fr; grid-template-rows: auto; place-items: center; min-height: 72px; }
.ent-hub .ent-recent-channel .ent-grid:empty { display: grid; }
.ent-hub .ent-recent-channel.is-folded .ent-grid { display: none; }
.ent-hub .ent-recent-channel .ent-card-item { content-visibility: visible; contain-intrinsic-size: none; }
.ent-hub .ent-recent-wait { grid-column: 1 / -1; justify-self: center; display: inline-flex; align-items: center; gap: 8px; max-width: 100%; padding: 8px 12px; border: 0; border-radius: 8px; background: rgba(255, 255, 255, .1); color: #aaa; font-size: 13px; line-height: 18px; text-align: center; }
.ent-hub .ent-recent-channel .ent-grid.is-loading .ent-recent-wait::before { content: ""; flex: none; width: 14px; height: 14px; border: 2px solid rgba(255, 255, 255, .2); border-top-color: #3ea6ff; border-radius: 50%; animation: ent-spin .8s linear infinite; }
.ent-hub .ent-recent-channel .ent-grid:not(.is-loading) .ent-recent-wait::before { display: none; }
.ent-hub .ent-recent-channel[data-failed="1"] .ent-recent-wait { border: 0; color: #ff7a70; }
.ent-hub .ent-recent-fallback .ent-grid { height: auto; margin: 12px 0 0; padding: 0; overflow: visible; }
.ent-hub .ent-recent-fallback .ent-grid:empty { display: none; }
/* Watch view */
.ent-hub .ent-watch { display: grid; grid-template-columns: minmax(0, 1fr) 388px; align-items: start; gap: 16px; margin: 0; padding: 12px 16px 0; max-width: none; scroll-margin-top: 64px; }
.ent-hub .ent-watch-primary { min-width: 0; }
.ent-hub .ent-watch .ent-player-wrap { display: flex; flex-direction: column; align-items: flex-start; position: relative; width: 100%; min-width: 0; margin: 0; padding: 0; }
.ent-hub .ent-watch .ent-player { position: relative; overflow: hidden; width: 100%; aspect-ratio: 16 / 9; background: #000; border-radius: 12px; box-shadow: none; }
.ent-hub .ent-watch .ent-facade::after { background: none; }
.ent-hub .ent-facade:hover .ent-facade-poster, .ent-hub .ent-facade:focus-visible .ent-facade-poster { transform: none; }
.ent-hub .ent-watch .ent-facade-play { width: 68px; height: 48px; filter: none; }
.ent-hub .ent-facade:hover .ent-facade-play, .ent-hub .ent-facade:focus-visible .ent-facade-play { transform: translate(-50%, -50%); }
.ent-hub .ent-watch .ent-player-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; width: 100%; max-width: 100%; margin: 4px 0 0; padding: 0; background: transparent; border: 0; border-radius: 0; box-shadow: none; }
.ent-hub .ent-ctl { display: inline-grid; place-items: center; flex: none; width: 40px; height: 40px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: #f1f1f1; cursor: pointer; font-size: 12px; font-weight: 500; line-height: 1; transition: background .12s ease; }
.ent-hub .ent-ctl:hover { background: rgba(255, 255, 255, .1); color: #fff; }
.ent-hub .ent-ctl:active { transform: none; }
.ent-hub .ent-ctl[aria-pressed="true"], .ent-hub .ent-ctl[aria-pressed="true"]:hover { background: rgba(255, 255, 255, .18); color: #fff; }
.ent-hub .ent-ctl:disabled { opacity: .4; cursor: not-allowed; background: transparent; color: #717171; }
.ent-hub .ent-ctl svg { display: block; flex: none; width: 24px; height: 24px; fill: currentColor; }
.ent-hub .ent-ctl-main, .ent-hub .ent-ctl-main:hover { width: 40px; height: 40px; background: transparent; color: #fff; }
.ent-hub .ent-ctl-main:hover { background: rgba(255, 255, 255, .1); }
.ent-hub .ent-ctl-main:disabled { background: transparent; color: #fff; opacity: .4; }
.ent-hub .ent-ctl-main svg { width: 24px; height: 24px; }
.ent-hub .ent-ctl-cc { font-size: 11px; font-weight: 700; letter-spacing: 0; }
.ent-hub .ent-watch .ent-keys { margin: 0 4px; color: #717171; font-size: 11px; line-height: 16px; }
.ent-hub .ent-watch-meta { min-width: 0; margin: 0; padding: 12px 0 0; }
.ent-hub .ent-watch-title { margin: 0 0 4px; color: #f1f1f1; font-family: Roboto, Arial, sans-serif; font-size: 20px; font-weight: 600; letter-spacing: 0; line-height: 28px; text-wrap: normal; overflow-wrap: anywhere; }
.ent-hub .ent-watch-views { margin: 0 0 12px; color: #aaa; font-size: 14px; font-weight: 400; line-height: 20px; }
.ent-hub .ent-watch-views:empty { display: none; }
.ent-hub .ent-watch-owner { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; margin: 0 0 12px; }
.ent-hub .ent-channel-avatar { width: 40px; height: 40px; font-size: 16px; }
.ent-hub .ent-channel-info { display: flex; flex-direction: column; min-width: 0; margin-right: 4px; }
.ent-hub .ent-channel-name { color: #f1f1f1; font-size: 16px; font-weight: 600; line-height: 22px; overflow-wrap: anywhere; }
.ent-hub .ent-channel-sub { color: #aaa; font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.ent-hub .ent-sub-btn { flex: none; height: 36px; padding: 0 16px; border: 0; border-radius: 18px; background: #f1f1f1; color: #0f0f0f; cursor: pointer; font-size: 14px; font-weight: 500; line-height: 1; white-space: nowrap; transition: background .12s ease; }
.ent-hub .ent-sub-btn:hover { background: #d9d9d9; }
.ent-hub .ent-sub-btn[aria-pressed="true"], .ent-hub .ent-sub-btn[aria-pressed="true"]:hover { background: rgba(255, 255, 255, .1); color: #f1f1f1; }
.ent-hub .ent-watch-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-left: auto; }
.ent-hub .ent-action-pill,
.ent-hub button.ent-action-pill,
.ent-hub a.ent-action-pill:link,
.ent-hub a.ent-action-pill:visited { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border: 0; border-radius: 18px; background: rgba(255, 255, 255, .1); color: #f1f1f1; cursor: pointer; font-family: Roboto, Arial, sans-serif; font-size: 14px; font-weight: 500; line-height: 1; white-space: nowrap; text-decoration: none; transition: background .12s ease; }
.ent-hub .ent-action-pill:hover,
.ent-hub a.ent-action-pill:hover { background: rgba(255, 255, 255, .2); color: #fff; }
.ent-hub .ent-action-pill svg { flex: none; width: 20px; height: 20px; fill: currentColor; }
.ent-hub .ent-desc-box { margin: 12px 0 0; padding: 12px; border-radius: 12px; background: rgba(255, 255, 255, .1); color: #f1f1f1; }
.ent-hub .ent-desc-line { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; margin: 0 0 2px; color: #f1f1f1; font-size: 14px; font-weight: 600; line-height: 20px; }
.ent-hub .ent-desc-box .ent-kicker { display: inline; margin: 0; color: #f1f1f1; font-size: 14px; font-weight: 600; letter-spacing: 0; line-height: 20px; text-transform: none; }
.ent-hub .ent-desc-box .ent-kicker::before { display: none; }
.ent-hub .ent-desc-meta { color: #aaa; font-size: 14px; font-weight: 400; line-height: 20px; }
.ent-hub .ent-desc-meta:empty { display: none; }
.ent-hub .ent-desc-box .ent-desc { margin: 0; max-width: none; color: #f1f1f1; font-size: 14px; line-height: 20px; }
.ent-hub .ent-watch-chips { display: flex; align-items: center; gap: 8px; margin: 12px 0 0; padding: 0 0 4px; overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity; }
.ent-hub .ent-watch-chips::-webkit-scrollbar { display: none; }

/* Up next column */
.ent-hub .ent-watch-side { min-width: 0; padding: 12px 0 0; }
.ent-hub .ent-upnext-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 32px; margin: 0 0 8px; }
.ent-hub .ent-upnext-title { margin: 0; color: #f1f1f1; font-family: Roboto, Arial, sans-serif; font-size: 16px; font-weight: 700; line-height: 22px; letter-spacing: 0; text-transform: none; font-variation-settings: normal; }
.ent-hub .ent-upnext-auto { display: flex; align-items: center; gap: 8px; color: #f1f1f1; font-size: 13px; font-weight: 500; line-height: 18px; white-space: nowrap; }
.ent-hub .ent-switch { position: relative; flex: none; display: inline-block; width: 36px; height: 20px; padding: 0; border: 0; border-radius: 10px; background: #606060; cursor: pointer; vertical-align: middle; transition: background .15s ease; }
.ent-hub .ent-switch .ent-switch-knob { position: absolute; top: 2px; left: 2px; display: block; width: 16px; height: 16px; border-radius: 50%; background: #f1f1f1; transition: transform .15s ease, background .15s ease; }
.ent-hub .ent-switch[aria-checked="true"], .ent-hub .ent-switch.is-on { background: #f1f1f1; }
.ent-hub .ent-switch[aria-checked="true"] .ent-switch-knob, .ent-hub .ent-switch.is-on .ent-switch-knob { transform: translateX(16px); background: #0f0f0f; }
.ent-hub .ent-upnext { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
.ent-hub .ent-upnext-item { min-width: 0; }
.ent-hub .ent-upnext-card { display: flex; align-items: flex-start; gap: 8px; width: 100%; min-width: 0; padding: 0; border: 0; border-radius: 8px; background: transparent; color: #f1f1f1; font: inherit; text-align: left; cursor: pointer; }
.ent-hub .ent-upnext-thumb { position: relative; flex: none; display: block; width: 168px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 8px; background: #202020; }
.ent-hub .ent-upnext-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ent-hub .ent-upnext-thumb .ent-duration { right: 4px; bottom: 4px; height: 18px; padding: 0 4px; font-size: 11px; line-height: 16px; }
.ent-hub .ent-upnext-thumb .ent-new-badge { top: 4px; left: 4px; height: 18px; padding: 0 5px; font-size: 11px; line-height: 16px; }
.ent-hub .ent-upnext-thumb .ent-progress { height: 3px; }
.ent-hub .ent-upnext-info { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; padding-top: 2px; }
.ent-hub .ent-upnext-name { display: -webkit-box; overflow: hidden; color: #f1f1f1; font-size: 14px; font-weight: 500; line-height: 20px; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.ent-hub .ent-upnext-meta { overflow: hidden; color: #aaa; font-size: 12px; line-height: 18px; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-upnext-card:hover .ent-upnext-name { color: #fff; }
.ent-hub .ent-upnext-empty { margin: 8px 0 0; color: #aaa; font-size: 13px; line-height: 18px; }

/* Autoplay toast and resume notice */
.ent-hub .ent-autoplay-toast { position: fixed; left: 50%; bottom: calc(24px + env(safe-area-inset-bottom, 0px)); z-index: 2147483001; display: flex; align-items: center; gap: 10px; width: max-content; max-width: min(460px, calc(100vw - 24px)); padding: 6px 6px 6px 16px; border: 0; border-radius: 8px; background: #f1f1f1; color: #0f0f0f; box-shadow: 0 4px 16px rgba(0, 0, 0, .5); transform: translateX(-50%); }
.ent-hub .ent-autoplay-text { display: -webkit-box; min-width: 0; overflow: hidden; color: #0f0f0f; font-size: 14px; font-weight: 500; line-height: 20px; overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.ent-hub .ent-autoplay-cancel { flex: none; min-height: 34px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: #065fd4; cursor: pointer; font-size: 14px; font-weight: 600; line-height: 1; }
.ent-hub .ent-autoplay-cancel:hover { background: rgba(0, 0, 0, .08); border: 0; color: #065fd4; }
.ent-hub .ent-resume { border: 0; border-radius: 8px; background: rgba(15, 15, 15, .92); box-shadow: 0 4px 16px rgba(0, 0, 0, .4); }
.ent-hub .ent-resume-btn { border-radius: 6px; background: #f1f1f1; color: #0f0f0f; font-weight: 600; }
.ent-hub .ent-resume-btn:hover { background: #fff; }
/* Readable mode inside the YouTube skin */
.ent-hub.ent-readable { --eh-ink: #ffffff; --eh-ink-strong: #ffffff; --eh-muted: #e7ecf3; --eh-soft: #d1d8e2; background: #0f0f0f; font-size: 16px; }
.ent-hub.ent-readable .ent-heading { font-size: 22px; line-height: 30px; }
.ent-hub.ent-readable .ent-title { font-size: 18px; line-height: 24px; }
.ent-hub.ent-readable .ent-result .ent-meta { color: #e7ecf3; font-size: 15px; line-height: 22px; }
.ent-hub.ent-readable .ent-watch-title { font-size: 24px; line-height: 32px; }
.ent-hub.ent-readable .ent-watch-views, .ent-hub.ent-readable .ent-channel-sub, .ent-hub.ent-readable .ent-upnext-meta, .ent-hub.ent-readable .ent-upnext-empty, .ent-hub.ent-readable .ent-suggest-note, .ent-hub.ent-readable .ent-fav-empty, .ent-hub.ent-readable .ent-feed-status, .ent-hub.ent-readable .ent-results-status, .ent-hub.ent-readable .ent-recent > .ent-feed-status, .ent-hub.ent-readable .ent-recent-channel .ent-more-msg, .ent-hub.ent-readable .ent-continue-meta, .ent-hub.ent-readable .ent-continue-left, .ent-hub.ent-readable .ent-section-note, .ent-hub.ent-readable .ent-desc-meta { color: #e7ecf3; font-size: 15px; line-height: 22px; }
.ent-hub.ent-readable .ent-desc-box .ent-desc, .ent-hub.ent-readable .ent-desc-box .ent-kicker, .ent-hub.ent-readable .ent-desc-line { color: #ffffff; font-size: 16px; line-height: 24px; }
.ent-hub.ent-readable .ent-channel-name { font-size: 18px; line-height: 24px; }
.ent-hub.ent-readable .ent-sub-btn { height: 40px; font-size: 15px; }
.ent-hub.ent-readable .ent-action-pill, .ent-hub.ent-readable button.ent-action-pill, .ent-hub.ent-readable a.ent-action-pill:link, .ent-hub.ent-readable a.ent-action-pill:visited { height: 40px; font-size: 15px; }
.ent-hub.ent-readable .ent-upnext-name { font-size: 16px; line-height: 22px; }
.ent-hub.ent-readable .ent-avatar { width: 40px; height: 40px; font-size: 17px; }
.ent-hub.ent-readable .ent-channel-avatar { width: 44px; height: 44px; }
.ent-hub.ent-readable .ent-fav { width: 38px; height: 38px; font-size: 18px; }
.ent-hub.ent-readable .ent-save { width: 38px; height: 38px; right: 52px; }
.ent-hub.ent-readable .ent-save svg { width: 20px; height: 20px; }
.ent-hub.ent-readable .ent-save.ent-save-solo { right: 8px; }
.ent-hub.ent-readable .ent-upnext-save { right: 0; }
.ent-hub.ent-readable .ent-upnext-item.has-save .ent-upnext-info { padding-right: 42px; }
.ent-hub.ent-readable .ent-continue-save { right: 8px; }
.ent-hub.ent-readable .ent-watchlater-empty, .ent-hub.ent-readable .ent-watchlater-head .ent-section-note { color: #e7ecf3; font-size: 15px; line-height: 22px; }
.ent-hub.ent-readable .ent-chip { height: 38px; padding: 0 15px; font-size: 15px; }
.ent-hub.ent-readable .ent-chips-label { font-size: 15px; }
.ent-hub.ent-readable .ent-new-line { font-size: 15px; }
.ent-hub.ent-readable .ent-new-badge, .ent-hub.ent-readable .ent-duration, .ent-hub.ent-readable .ent-short-badge, .ent-hub.ent-readable .ent-progress-text { font-size: 13px; }
.ent-hub.ent-readable .ent-autoplay-text { font-size: 15px; }
.ent-hub.ent-readable .ent-autoplay-cancel { font-size: 15px; min-height: 38px; }
.ent-hub.ent-readable .ent-keys { display: none; }
.ent-hub.ent-readable .ent-recent-name { font-size: 18px; line-height: 24px; }
.ent-hub.ent-readable .ent-recent-channel:not(.is-folded) .ent-recent-name { font-size: 21px; line-height: 28px; }
.ent-hub.ent-readable .ent-fav-name { font-size: 16px; }
.ent-hub.ent-readable .ent-more, .ent-hub.ent-readable .ent-clear { height: 40px; font-size: 15px; }
.ent-hub.ent-readable .ent-continue-title { font-size: 18px; line-height: 24px; }
.ent-hub.ent-readable .ent-suggest-item { width: 320px; }

/* Responsive */
@media (max-width: 1000px) {
  .ent-hub .ent-watch { grid-template-columns: minmax(0, 1fr); gap: 16px; padding: 12px 16px 0; }
  .ent-hub .ent-watch-side { padding-top: 0; }
  .ent-hub .ent-upnext-thumb { width: 184px; }
}
@media (max-width: 900px) {
  .ent-hub .ent-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 16px; }
  .ent-hub.ent-view-search .ent-results .ent-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ent-hub .ent-fav-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 700px) {
  .ent-hub .ent-bar { height: 56px; gap: 4px; padding: 0 8px; }
  .ent-hub .ent-menu-btn { width: 40px; height: 40px; }
  .ent-hub .ent-logo { height: 40px; padding: 0 4px; gap: 3px; }
  .ent-hub .ent-logo-mark { width: 26px; height: 18px; padding: 0 5px; border-radius: 5px; }
  .ent-hub .ent-logo-text { font-size: 19px; }
  .ent-hub .ent-bar-center { display: none; position: absolute; left: 0; right: 0; top: 56px; z-index: 90; width: 100%; padding: 8px 12px; gap: 8px; background: #0f0f0f; border-bottom: 1px solid rgba(255, 255, 255, .1); box-shadow: 0 8px 16px rgba(0, 0, 0, .4); }
  .ent-hub.ent-search-expanded .ent-bar-center { display: flex; }
  .ent-hub .ent-search { flex: 1 1 auto; max-width: none; }
  .ent-hub .ent-search-input { height: 40px; padding: 0 14px; font-size: 16px; }
  .ent-hub .ent-search-btn { width: 52px; height: 40px; }
  .ent-hub .ent-search-btn svg { width: 22px; height: 22px; }
  .ent-hub .ent-mic-btn { width: 40px; height: 40px; }
  .ent-hub .ent-search-open { display: grid; width: 40px; height: 40px; }
  .ent-hub .ent-page-switch, .ent-hub .ent-bar .ent-read-toggle { display: none; }
  .ent-hub .ent-profile, .ent-hub a.ent-profile:link, .ent-hub a.ent-profile:visited { width: 28px; height: 28px; font-size: 13px; }
  .ent-hub .ent-side { top: 56px; width: 280px; max-width: 86vw; padding: 8px 12px 24px; }
  .ent-hub .ent-side-scrim { top: 56px; }
  .ent-hub .ent-side-mobile-rule { display: block; }
  .ent-hub .ent-side-mobile-only { display: block; }
  .ent-hub .ent-side-tools { display: flex; }
  .ent-hub .ent-main { min-height: calc(100vh - 56px); }
  .ent-hub .ent-main > .ent-chips { gap: 8px; padding: 8px 16px; }
  .ent-hub .ent-main > .ent-topic-chips { padding-bottom: 8px; }
  .ent-hub .ent-main > .ent-creator-chips { padding-top: 0; padding-bottom: 4px; }
  .ent-hub .ent-main > .ent-new-line { max-width: calc(100% - 32px); margin: 4px 16px 8px; padding: 6px 10px; font-size: 13px; line-height: 18px; }
  .ent-hub .ent-chip { height: 32px; padding: 0 12px; font-size: 14px; }
  .ent-hub .ent-grid, .ent-hub.ent-view-search .ent-results .ent-grid { grid-template-columns: 1fr; gap: 24px; }
  .ent-hub .ent-home .ent-feed { padding: 0 16px; }
  .ent-hub .ent-home .ent-feed:first-child { margin-top: 12px; }
  .ent-hub .ent-home .ent-feed + .ent-feed { margin-top: 28px; }
  .ent-hub .ent-continue, .ent-hub .ent-just, .ent-hub .ent-suggest, .ent-hub .ent-favorites, .ent-hub .ent-recent { margin: 24px 16px 0; }
  .ent-hub .ent-continue { margin-top: 4px; }
  .ent-hub .ent-just, .ent-hub .ent-suggest, .ent-hub .ent-favorites, .ent-hub .ent-recent { margin-top: 28px; }
  .ent-hub .ent-heading { margin-bottom: 10px; font-size: 18px; line-height: 24px; }
  .ent-hub .ent-feed-status, .ent-hub .ent-results-status { margin-bottom: 12px; font-size: 13px; line-height: 18px; }
  .ent-hub.ent-view-search .ent-results { padding: 4px 16px 0; }
  .ent-hub .ent-continue-list { gap: 12px; margin: 0 -16px; padding: 4px 16px 8px; scroll-padding: 0 16px; }
  .ent-hub .ent-continue-item { width: min(300px, 82vw); }
  .ent-hub .ent-continue-title { margin-top: 10px; font-size: 14px; line-height: 20px; }
  .ent-hub .ent-continue-meta { font-size: 12px; line-height: 18px; }
  .ent-hub .ent-suggest-list { gap: 12px; margin: 0 -16px; padding: 4px 16px 8px; scroll-padding: 0 16px; }
  .ent-hub .ent-suggest-item { width: min(280px, 82vw); }
  .ent-hub .ent-suggest-note { font-size: 13px; line-height: 18px; }
  .ent-hub .ent-just-toggle { display: inline-flex; }
  .ent-hub .ent-info { gap: 12px; margin-top: 12px; }
  .ent-hub .ent-avatar { display: grid; width: 36px; height: 36px; font-size: 15px; }
  .ent-hub .ent-title { font-size: 16px; line-height: 22px; }
  .ent-hub .ent-result .ent-meta { font-size: 14px; line-height: 20px; }
  .ent-hub .ent-thumb { border-radius: 12px; }
  .ent-hub .ent-duration { right: 8px; bottom: 8px; height: 20px; padding: 0 4px; font-size: 12px; }
  .ent-hub .ent-short-badge { left: 8px; bottom: 8px; height: 20px; padding: 0 6px; font-size: 12px; }
  .ent-hub .ent-progress-text { left: 8px; right: auto; bottom: 8px; max-width: calc(100% - 80px); font-size: 12px; }
  .ent-hub .ent-fav { top: 8px; right: 8px; width: 32px; height: 32px; font-size: 16px; }
  .ent-hub .ent-fav-list { grid-template-columns: 1fr; }
  .ent-hub .ent-recent > .ent-feed-status { min-height: 0; }
  .ent-hub .ent-recent-channel { grid-template-columns: 40px minmax(0, 1fr) auto; grid-template-areas: "avatar name action" ". msg msg" "grid grid grid" "more more more"; column-gap: 10px; padding: 10px 0; border-radius: 0; }
  .ent-hub .ent-recent-channel:not(.is-folded) { padding: 10px 0 18px; }
  .ent-hub .ent-recent-name { font-size: 15px; line-height: 21px; }
  .ent-hub .ent-recent-channel:not(.is-folded) .ent-recent-name { font-size: 16px; line-height: 22px; }
  .ent-hub .ent-recent-more-wrap > .ent-more[aria-expanded] { height: 32px; padding: 0 12px; font-size: 13px; }
  .ent-hub .ent-recent-channel .ent-grid { gap: 24px; margin: 12px 0 0; padding: 0; height: auto; }
  .ent-hub .ent-recent-channel .ent-grid.is-loading { min-height: 72px; }
  .ent-hub .ent-note { margin: 28px 16px 0; padding-top: 12px; font-size: 11px; line-height: 16px; }
  .ent-hub .ent-watch { gap: 0; padding: 0; }
  .ent-hub .ent-watch .ent-player { border-radius: 0; }
  .ent-hub .ent-watch-meta { padding: 12px 16px 0; }
  .ent-hub .ent-watch-title { margin-bottom: 4px; font-size: 20px; font-weight: 600; line-height: 28px; }
  .ent-hub .ent-watch-views { margin-bottom: 10px; font-size: 13px; line-height: 18px; }
  .ent-hub .ent-watch-owner { gap: 8px 10px; margin-bottom: 12px; }
  .ent-hub .ent-channel-avatar { width: 36px; height: 36px; font-size: 15px; }
  .ent-hub .ent-channel-name { font-size: 14px; line-height: 20px; }
  .ent-hub .ent-sub-btn { height: 34px; padding: 0 14px; font-size: 13px; }
  .ent-hub .ent-watch-actions { flex: 1 1 100%; gap: 8px; margin-left: 0; }
  .ent-hub .ent-watch-actions .ent-action-pill, .ent-hub .ent-watch-actions a.ent-action-pill:link, .ent-hub .ent-watch-actions a.ent-action-pill:visited { flex: 0 0 auto; justify-content: center; height: 36px; padding: 0 14px; font-size: 13px; }
  .ent-hub .ent-desc-box { margin-top: 12px; padding: 12px; border-radius: 12px; }
  .ent-hub .ent-desc-box .ent-desc, .ent-hub .ent-desc-box .ent-kicker, .ent-hub .ent-desc-line, .ent-hub .ent-desc-meta { font-size: 13px; line-height: 19px; }
  .ent-hub .ent-watch-chips { margin-top: 12px; padding-bottom: 2px; }
  .ent-hub .ent-watch-side { padding: 8px 16px 0; }
  .ent-hub .ent-upnext-head { margin-top: 8px; }
  .ent-hub .ent-upnext-thumb { width: 160px; }
  .ent-hub .ent-watch .ent-keys { display: none; }
  .ent-hub .ent-watch .ent-player-bar { margin-top: 2px; padding: 0 4px; }
  .ent-hub .ent-ctl, .ent-hub .ent-ctl-main, .ent-hub .ent-ctl-main:hover { width: 38px; height: 38px; }
  .ent-hub .ent-ctl svg, .ent-hub .ent-ctl-main svg { width: 22px; height: 22px; }
  .ent-hub .ent-footer-adjust { display: none; }
}
@media (max-width: 360px) {
  .ent-hub .ent-logo-text { display: inline; font-size: 17px; }
}
@media (prefers-reduced-motion: reduce) {
  .ent-hub .ent-side { transition: none; }
}
/* Creator shelf loaded counts stay muted, not blue link text */
.ent-hub .ent-recent-channel[data-done="1"] .ent-more-msg,
.ent-hub .ent-recent-channel:not(.is-folded)[data-done="1"] .ent-more-msg { color: #aaa; }
.ent-hub .ent-recent-channel[data-failed="1"] .ent-more-msg,
.ent-hub .ent-recent-channel:not(.is-folded)[data-failed="1"] .ent-more-msg { color: #ff7a70; }
/* Search results: YouTube-style rows with a big thumbnail on the left */
.ent-hub.ent-view-search .ent-results .ent-results-head { margin: 0 0 8px; }
.ent-hub.ent-view-search .ent-results .ent-results-status { margin: 0 0 20px; }
.ent-hub.ent-view-search .ent-results .ent-grid { display: flex; flex-direction: column; align-items: stretch; gap: 24px; grid-template-columns: none; }
.ent-hub.ent-view-search .ent-results .ent-card-item { width: 100%; }
.ent-hub.ent-view-search .ent-results .ent-result { flex-direction: row; align-items: flex-start; gap: 20px; width: 100%; }
.ent-hub.ent-view-search .ent-results .ent-thumb { flex: 0 0 min(500px, 44%); width: min(500px, 44%); aspect-ratio: 16 / 9; border-radius: 12px; }
.ent-hub.ent-view-search .ent-results .ent-info { flex: 1 1 auto; align-items: flex-start; gap: 8px; min-width: 0; margin-top: 0; padding-right: 88px; }
.ent-hub.ent-view-search .ent-results .ent-avatar { width: 24px; height: 24px; margin-top: 2px; font-size: 11px; }
.ent-hub.ent-view-search .ent-results .ent-title { font-size: 20px; font-weight: 500; line-height: 28px; }
.ent-hub.ent-view-search .ent-results .ent-result .ent-meta { font-size: 14px; line-height: 20px; }
.ent-hub.ent-view-search .ent-results .ent-duration { right: 8px; bottom: 8px; height: 20px; padding: 0 4px; font-size: 12px; }
.ent-hub.ent-view-search .ent-results .ent-fav { top: 8px; right: 8px; width: 32px; height: 32px; font-size: 16px; }
.ent-hub.ent-view-search .ent-results .ent-save { top: 8px; right: 48px; width: 32px; height: 32px; }
.ent-hub.ent-view-search .ent-results .ent-save svg { width: 18px; height: 18px; }
.ent-hub.ent-view-search .ent-results .ent-save.ent-save-solo { right: 8px; }
@media (max-width: 900px) {
  .ent-hub.ent-view-search .ent-results .ent-result { gap: 16px; }
  .ent-hub.ent-view-search .ent-results .ent-title { font-size: 18px; line-height: 24px; }
}
@media (max-width: 700px) {
  .ent-hub.ent-view-search .ent-results { padding: 4px 16px 0; }
  .ent-hub.ent-view-search .ent-results .ent-grid { gap: 20px; }
  .ent-hub.ent-view-search .ent-results .ent-result { gap: 12px; }
  .ent-hub.ent-view-search .ent-results .ent-info { padding-right: 74px; }
  .ent-hub.ent-view-search .ent-results .ent-thumb { flex-basis: 46%; width: 46%; border-radius: 8px; }
  .ent-hub.ent-view-search .ent-results .ent-title { font-size: 16px; line-height: 22px; }
  .ent-hub.ent-view-search .ent-results .ent-avatar { display: none; }
  .ent-hub.ent-view-search .ent-results .ent-result .ent-meta { font-size: 12px; line-height: 16px; }
  .ent-hub.ent-view-search .ent-results .ent-duration { right: 6px; bottom: 6px; height: 18px; padding: 0 4px; font-size: 11px; }
  .ent-hub.ent-view-search .ent-results .ent-progress-text { display: none; }
  .ent-hub.ent-view-search .ent-results .ent-fav { top: 6px; right: 6px; width: 28px; height: 28px; font-size: 14px; }
  .ent-hub.ent-view-search .ent-results .ent-save { top: 6px; right: 40px; width: 28px; height: 28px; }
  .ent-hub.ent-view-search .ent-results .ent-save svg { width: 16px; height: 16px; }
  .ent-hub.ent-view-search .ent-results .ent-save.ent-save-solo { right: 6px; }
}
/* Wide desktop monitors: four cards per row like YouTube */
@media (min-width: 1720px) {
  .ent-hub:not(.ent-view-search) .ent-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
/* Sticky 56 px header: keep in-page jumps and search jumps clear of it */
.ent-hub [id] { scroll-margin-top: 64px; }
/* Chosen creator row */
.ent-hub .ent-picked-chips { margin-bottom: 0; padding-top: 0; padding-bottom: 8px; }
.ent-hub .ent-picked-chips[hidden] { display: none; }
.ent-hub .ent-picked-item { flex: none; display: inline-flex; align-items: stretch; border-radius: 8px; background: #272727; }
.ent-hub .ent-picked-chip { flex: none; height: 32px; padding: 0 10px 0 12px; border: 0; border-radius: 8px 0 0 8px; background: transparent; color: #f1f1f1; font: inherit; font-size: 14px; font-weight: 500; line-height: 20px; white-space: nowrap; cursor: pointer; }
.ent-hub .ent-picked-chip:hover { background: #3f3f3f; }
.ent-hub .ent-picked-chip[aria-pressed="true"], .ent-hub .ent-picked-chip[aria-pressed="true"]:hover { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-picked-remove { flex: none; width: 28px; padding: 0; border: 0; border-left: 1px solid rgba(255, 255, 255, .12); border-radius: 0 8px 8px 0; background: transparent; color: #aaa; font: inherit; font-size: 17px; line-height: 1; cursor: pointer; }
.ent-hub .ent-picked-remove:hover { background: #3f3f3f; color: #fff; }
/* Search suggestions */
.ent-hub .ent-search-panel { position: absolute; top: calc(100% + 4px); left: 50%; z-index: 120; width: min(600px, calc(100% - 32px)); max-height: min(70vh, 460px); overflow-y: auto; padding: 6px; background: #212121; border: 1px solid #3a3a3a; border-radius: 12px; box-shadow: 0 10px 28px rgba(0, 0, 0, .55); transform: translateX(-50%); }
.ent-hub .ent-search-panel[hidden] { display: none; }
.ent-hub .ent-search-panel-title { margin: 0; padding: 8px 10px 4px; color: #aaa; font-size: 12px; font-weight: 600; letter-spacing: .03em; line-height: 16px; text-transform: uppercase; }
.ent-hub .ent-search-option { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: transparent; color: #f1f1f1; font: inherit; text-align: left; cursor: pointer; }
.ent-hub .ent-search-option:hover, .ent-hub .ent-search-option:focus-visible { background: #3a3a3a; outline: none; }
.ent-hub .ent-search-avatar { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #3f3f3f; color: #fff; font-size: 12px; font-weight: 600; line-height: 1; }
.ent-hub .ent-search-option-text { display: flex; flex-direction: column; min-width: 0; }
.ent-hub .ent-search-option-name { overflow: hidden; color: #f1f1f1; font-size: 14px; font-weight: 500; line-height: 20px; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-search-option-sub { overflow: hidden; color: #aaa; font-size: 12px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-search-empty { margin: 0; padding: 8px 10px; color: #aaa; font-size: 13px; line-height: 18px; }
.ent-hub .ent-search-all { margin-top: 4px; border-top: 1px solid #333; border-radius: 0 0 8px 8px; color: #3ea6ff; }
.ent-hub .ent-thumb img:not([src]) { opacity: 0; }
@media (max-width: 700px) {
  .ent-hub .ent-main > .ent-picked-chips { padding-top: 0; padding-bottom: 4px; }
  .ent-hub .ent-picked-chip { height: 32px; font-size: 13px; }
  .ent-hub .ent-search-panel { top: calc(100% + 4px); left: 0; right: 0; width: auto; max-height: 60vh; border-radius: 0 0 12px 12px; transform: none; }
}
/* Mini player and creator shuffle */
.ent-hub .ent-recent-actions { grid-area: action; justify-self: end; display: flex; align-items: center; justify-content: flex-end; gap: 8px; min-width: 0; }
.ent-hub .ent-recent-actions .ent-shuffle { display: inline-flex; align-items: center; gap: 6px; flex: none; height: 36px; padding: 0 12px; border: 0; border-radius: 18px; background: rgba(255, 255, 255, .1); color: #f1f1f1; font: inherit; font-size: 13px; font-weight: 500; line-height: 1; white-space: nowrap; cursor: pointer; }
.ent-hub .ent-recent-actions .ent-shuffle:hover { background: rgba(255, 255, 255, .2); color: #fff; }
.ent-hub .ent-recent-actions .ent-shuffle[aria-pressed="true"], .ent-hub .ent-recent-actions .ent-shuffle[aria-pressed="true"]:hover { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-recent-actions .ent-shuffle svg { display: block; flex: none; width: 18px; height: 18px; fill: currentColor; }
.ent-hub .ent-recent-actions .ent-more[aria-expanded] { flex: none; height: 36px; padding: 0 16px; background: rgba(255, 255, 255, .1); border: 0; border-radius: 18px; color: #f1f1f1; font-size: 14px; font-weight: 500; }
.ent-hub .ent-recent-actions .ent-more[aria-expanded]:hover { background: rgba(255, 255, 255, .2); }
.ent-hub .ent-recent-actions .ent-more[aria-expanded]::after { display: none; }
.ent-hub .ent-action-pill.ent-shuffle-stop[aria-pressed="true"] { background: #f1f1f1; color: #0f0f0f; }
.ent-hub .ent-mini-hit { display: none; position: absolute; top: 0; right: 0; left: 0; z-index: 6; width: auto; height: auto; aspect-ratio: 16 / 9; padding: 0; border: 0; border-radius: 0; background: transparent; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ent-hub .ent-mini-bar { display: none; }
.ent-hub.ent-mini .ent-player-wrap {
  position: fixed;
  top: auto;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  left: auto;
  z-index: 2147482990;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: min(340px, calc(100% - 24px));
  height: auto;
  margin: 0;
  padding: 0;
  background: #0f0f0f;
  border: 1px solid rgba(255, 255, 255, .22);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0, 0, 0, .65);
  box-sizing: border-box;
}
.ent-hub.ent-mini .ent-player { width: 100%; aspect-ratio: 16 / 9; border-radius: 0; box-shadow: none; }
.ent-hub.ent-mini .ent-player iframe { pointer-events: none; }
.ent-hub.ent-mini .ent-mini-hit { display: block; }
.ent-hub.ent-mini .ent-mini-hit:focus-visible { outline: 2px solid #fff; outline-offset: -3px; }
.ent-hub.ent-mini .ent-mini-bar { display: flex; align-items: center; gap: 2px; width: 100%; min-height: 44px; padding: 4px 6px 4px 10px; box-sizing: border-box; background: #161616; }
.ent-hub .ent-mini-title-btn { flex: 1 1 auto; min-width: 0; height: 36px; padding: 0 4px 0 0; border: 0; border-radius: 6px; background: transparent; color: #f1f1f1; cursor: pointer; font: inherit; text-align: left; }
.ent-hub .ent-mini-title-btn:hover { color: #fff; }
.ent-hub .ent-mini-title { display: block; overflow: hidden; font-size: 13px; font-weight: 500; line-height: 18px; text-overflow: ellipsis; white-space: nowrap; }
.ent-hub .ent-mini-btn { flex: none; display: inline-grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: #f1f1f1; cursor: pointer; line-height: 1; }
.ent-hub .ent-mini-btn:hover { background: rgba(255, 255, 255, .14); color: #fff; }
.ent-hub .ent-mini-btn:disabled { opacity: .4; cursor: not-allowed; }
.ent-hub .ent-mini-btn svg { display: block; width: 22px; height: 22px; fill: currentColor; }
.ent-hub .ent-mini-close span { font-size: 24px; line-height: 1; font-weight: 400; }
.ent-hub.ent-mini .ent-resume,
.ent-hub.ent-mini .ent-player-bar,
.ent-hub.ent-mini .ent-keys { display: none !important; }
.ent-mini-spacer { width: 100%; pointer-events: none; }
.ent-hub.ent-mini:not(.ent-view-watch) .ent-watch { display: block; height: 0 !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: visible; }
.ent-hub.ent-mini:not(.ent-view-watch) .ent-watch-primary { height: 0; min-height: 0; }
.ent-hub.ent-mini:not(.ent-view-watch) .ent-watch-meta,
.ent-hub.ent-mini:not(.ent-view-watch) .ent-watch-side { display: none !important; }
.ent-hub.ent-mini .ent-autoplay-toast { bottom: calc(278px + env(safe-area-inset-bottom, 0px)); }
@media (max-width: 700px) {
  .ent-hub.ent-mini .ent-player-wrap { right: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); width: min(320px, calc(100% - 24px)); }
  .ent-hub.ent-mini .ent-autoplay-toast { bottom: calc(256px + env(safe-area-inset-bottom, 0px)); }
  .ent-hub .ent-recent-actions { gap: 6px; }
  .ent-hub .ent-recent-actions .ent-shuffle { height: 32px; padding: 0 10px; gap: 5px; font-size: 13px; }
  .ent-hub .ent-recent-actions .ent-shuffle svg { width: 16px; height: 16px; }
  .ent-hub .ent-recent-actions .ent-more[aria-expanded] { height: 32px; padding: 0 12px; font-size: 13px; }
}
/* YT-CSS-END */
</style>

<div class="ent-hub">
  <header class="ent-bar">
    <button class="ent-menu-btn" id="entMenuBtn" type="button" aria-label="Guide" aria-controls="entSide" aria-expanded="true" title="Guide">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z"/></svg>
    </button>
    <a class="ent-logo" id="entLogo" href="/entertainment/" aria-label="YouTube home">
      <span class="ent-logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="ent-logo-text">YouTube</span>
    </a>
    <div class="ent-bar-center">
      <form class="ent-search" id="entSearchForm" role="search">
        <label class="ent-sr" for="entSearchInput">Search</label>
        <input
          class="ent-search-input"
          id="entSearchInput"
          name="q"
          type="search"
          placeholder="Search creators or videos"
          autocomplete="off"
          role="combobox"
          aria-controls="entSearchPanel"
          aria-expanded="false"
          spellcheck="false"
          enterkeyhint="search"
        >
        <button class="ent-search-btn" id="entSearchBtn" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
      </form>
      <div class="ent-search-panel" id="entSearchPanel" role="listbox" aria-label="Creators and videos" hidden></div>
      <button class="ent-mic-btn" id="entMicBtn" type="button" aria-label="Search" title="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>
      </button>
    </div>
    <div class="ent-bar-right">
      <nav class="ent-page-switch" aria-label="Choose a page">
        <a class="ent-page-link is-active" href="/entertainment/" aria-current="page">YouTube</a>
        <a class="ent-page-link" href="/instagram/">Instagram</a>
      </nav>
      <button class="ent-read-toggle" id="entReadToggle" type="button" aria-pressed="false" aria-label="High contrast and larger text" title="High contrast and larger text"><span aria-hidden="true">Aa</span></button>
      <button class="ent-settings-open" id="entSettingsOpen" type="button" aria-label="Settings" title="Settings">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.73 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/></svg>
      </button>
      <a class="ent-profile" href="/" aria-label="Preston’s Site" title="Preston’s Site"><span aria-hidden="true">P</span></a>
      <button class="ent-search-open" id="entSearchOpen" type="button" aria-label="Search" title="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
    </div>
  </header>

  <aside class="ent-side" id="entSide" aria-label="Sidebar">
    <nav class="ent-side-nav" aria-label="Main">
      <button class="ent-side-link is-active" id="entSideHome" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 10v10h6v-6h4v6h6V10L12 3z"/></svg><span>Home</span></button>
      <a class="ent-side-link" id="entSideShorts" href="/shorts/"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M17.77 10.32l-1.2-.63 1.44-2.5a2.54 2.54 0 0 0-1.08-3.54l-2.8-1.4A2.55 2.55 0 0 0 10.4 3.2L8.9 5.8l-1.6-.8A2.55 2.55 0 0 0 3.76 6.08a2.54 2.54 0 0 0 1.08 3.54l1.2.63-1.4 2.46a2.55 2.55 0 0 0 1.08 3.55l2.8 1.4a2.55 2.55 0 0 0 3.7-1.08l1.45-2.56 1.65.83a2.55 2.55 0 0 0 3.54-1.08 2.54 2.54 0 0 0-1.09-3.54zM10 14.65V9.35l4.6 2.65L10 14.65z"/></svg><span>Shorts</span></a>
      <button class="ent-side-link" id="entSideWatchLater" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg><span>Watch later</span><span class="ent-side-count" id="entSideWatchLaterCount" hidden></span></button>
      <button class="ent-side-link" type="button" data-scroll="entContinue"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 3a9 9 0 1 0 8.95 10h-2.02A7 7 0 1 1 13 5c1.93 0 3.68.78 4.95 2.05L14 11h7V4l-2.59 2.59A8.96 8.96 0 0 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg><span>Continue watching</span></button>
      <button class="ent-side-link" type="button" data-scroll="entFavorites"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg><span>Favorites</span></button>
      <button class="ent-side-link" type="button" data-scroll="entSuggest"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 3a9 9 0 1 0 8.95 10h-2.02A7 7 0 1 1 13 5c1.93 0 3.68.78 4.95 2.05L14 11h7V4l-2.59 2.59A8.96 8.96 0 0 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg><span>History</span></button>
      <button class="ent-side-link" type="button" data-scroll="entRecent"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 18v-6l5 3-5 3zm7-15H7v1h10V3zm3 3H4v1h16V6zm2 3H2v12h20V9zM3 10h18v10H3V10z"/></svg><span>Creators</span></button>
      <button class="ent-side-link" id="entSideSettings" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/></svg><span>Settings</span></button>
    </nav>
    <div class="ent-side-rule"></div>
    <div class="ent-side-row">
      <span class="ent-side-link ent-side-static"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.8 7.2a4 4 0 0 0-4.1-.7L10 4.8a4.2 4.2 0 0 0-5.3 3L3 14.2a4.2 4.2 0 0 0 3 5.2l7.8 2.1a4.2 4.2 0 0 0 5.2-3l1.7-6.3a4.2 4.2 0 0 0-2.9-5zm-6.2 9.3v-4.8l4.1 2.4-4.1 2.4z"/></svg><span>Hide shorts</span></span>
      <button class="ent-switch" id="entHideShortsSide" type="button" role="switch" aria-checked="false" aria-label="Hide shorts on the Shorts page" title="Hide shorts on the Shorts page"><span class="ent-switch-knob"></span></button>
    </div>
    <div class="ent-side-rule"></div>
    <div class="ent-side-title">Subscriptions</div>
    <ul class="ent-side-subs" id="entSideSubs"></ul>
    <p class="ent-side-empty" id="entSideSubsEmpty">Favorite a creator to see them here.</p>
    <div class="ent-side-rule ent-side-mobile-rule"></div>
    <div class="ent-side-title ent-side-mobile-only">More from this site</div>
    <div class="ent-side-tools">
      <a class="ent-side-tool" href="/entertainment/" aria-current="page">YouTube</a>
      <a class="ent-side-tool" href="/instagram/">Instagram</a>
      <button class="ent-side-tool" id="entReadToggleSide" type="button" aria-pressed="false">High contrast text · Aa</button>
    </div>
  </aside>
  <button class="ent-side-scrim" id="entSideScrim" type="button" aria-label="Close menu" tabindex="-1" hidden></button>

  <main class="ent-main" id="entMain">
  <p class="ent-new-line" id="entNewLine" role="status" aria-live="polite" hidden></p>

  <div class="ent-chips ent-topic-chips" role="group" aria-label="Quick topics">
    <button class="ent-chip ent-chip-toggle" id="entHideShortsChip" type="button" aria-pressed="false" aria-label="Hide shorts on the Shorts page" title="Hide shorts on the Shorts page"><span class="ent-chip-label">Hide shorts</span><span class="ent-chip-knob" aria-hidden="true"></span></button>
    <button class="ent-chip" type="button" data-topic="All" aria-pressed="true">All</button>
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

  <div class="ent-chips ent-picked-chips" id="entPickedChips" role="group" aria-label="Chosen creators" hidden>
    <span class="ent-chips-label">Chosen</span>
  </div>
  <section class="ent-feed ent-recent" id="entRecent" aria-labelledby="entRecentTitle" hidden>
    <h2 class="ent-heading" id="entRecentTitle">Creator videos</h2>
    <p class="ent-feed-status" id="entRecentStatus" role="status" aria-live="polite">Videos load when you pick a creator.</p>
    <div class="ent-recent-list" id="entRecentList"></div>
  </section>

  <section class="ent-watch" id="entWatch" hidden aria-labelledby="entFeaturedTitle">
    <div class="ent-watch-primary">
    <div class="ent-player-wrap" id="entPlayerWrap">
      <div class="ent-player" id="entNowPlayer" role="region" aria-label="YouTube video player: Car Thief Gets Instant Karma" aria-describedby="entKeysHint" tabindex="-1">
        <button class="ent-facade" id="entFacade" type="button" aria-label="Play: Car Thief Gets Instant Karma (the FINAL Glitterbomb 6.0)">
          <img class="ent-facade-poster" data-src="https://i.ytimg.com/vi/iWWWyG5ZwG8/hqdefault.jpg" alt="" width="480" height="360" decoding="async">
          <span class="ent-facade-play" aria-hidden="true">
            <svg viewBox="0 0 68 48" aria-hidden="true" focusable="false"><path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#f00"/><path d="M45 24 27 14v20" fill="#fff"/></svg>
          </span>
        </button>
      </div>
      <button class="ent-mini-hit" id="entMiniHit" type="button" aria-label="Back to big player" title="Back to big player"></button>
      <div class="ent-mini-bar" id="entMiniBar">
        <button class="ent-mini-title-btn" id="entMiniBack" type="button" aria-label="Back to big player"><span class="ent-mini-title" id="entMiniTitle"></span></button>
        <button class="ent-mini-btn" id="entMiniPlay" type="button" aria-label="Pause video" title="Pause or play">
          <svg class="ent-mini-ic-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14l11-7z"/></svg>
          <svg class="ent-mini-ic-pause" viewBox="0 0 24 24" aria-hidden="true" focusable="false" hidden><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        </button>
        <button class="ent-mini-btn ent-mini-close" id="entMiniClose" type="button" aria-label="Close mini player" title="Close mini player"><span aria-hidden="true">×</span></button>
      </div>
      <div class="ent-resume" id="entResume" hidden>
        <span class="ent-resume-text">Resumed where you stopped</span>
        <button class="ent-resume-btn" id="entResumeRestart" type="button">Start from beginning</button>
      </div>
      <div class="ent-autoplay-toast" id="entAutoplayToast" hidden>
        <span class="ent-autoplay-text" id="entAutoplayText" role="status" aria-live="polite" aria-atomic="true"></span>
        <button class="ent-autoplay-cancel" id="entAutoplayCancel" type="button">Cancel</button>
      </div>
      <div class="ent-player-bar" role="group" aria-label="Video player controls">
        <button class="ent-ctl" id="entBack" type="button" aria-label="Back 5 seconds" title="Back 5 seconds (Left arrow)" aria-keyshortcuts="ArrowLeft" disabled>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/><text x="12" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="700">5</text></svg>
        </button>
        <button class="ent-ctl ent-ctl-main" id="entPlay" type="button" aria-label="Play video" title="Play or pause (Space or K)" aria-keyshortcuts="Space K">
          <svg class="ent-ic-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14l11-7z"/></svg>
          <svg class="ent-ic-pause" viewBox="0 0 24 24" aria-hidden="true" focusable="false" hidden><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        </button>
        <button class="ent-ctl" id="entForward" type="button" aria-label="Forward 5 seconds" title="Forward 5 seconds (Right arrow)" aria-keyshortcuts="ArrowRight" disabled>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g transform="translate(24 0) scale(-1 1)"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></g><text x="12" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="700">5</text></svg>
        </button>
        <button class="ent-ctl" id="entMute" type="button" aria-label="Mute" aria-pressed="false" title="Mute (M)" aria-keyshortcuts="M" disabled>
          <svg class="ent-ic-vol" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          <svg class="ent-ic-vol-off" viewBox="0 0 24 24" aria-hidden="true" focusable="false" hidden><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
        </button>
        <button class="ent-ctl ent-ctl-cc" id="entCaptions" type="button" aria-label="Captions" aria-pressed="false" title="Captions (C)" aria-keyshortcuts="C" disabled><span aria-hidden="true">CC</span></button>
        <button class="ent-ctl" id="entFullscreen" type="button" aria-label="Fullscreen" title="Fullscreen (F)" aria-keyshortcuts="F" disabled>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
        </button>
        <button class="ent-ctl ent-ctl-auto" id="entAutoplay" type="button" aria-label="Autoplay next video" aria-pressed="true" title="Autoplay next: on"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg></button>
      </div>
      <p class="ent-keys" id="entKeysHint">Keyboard: Space or K play or pause · ← → seek 5 seconds · ↑ ↓ volume · M mute · C captions · F fullscreen · 0–9 jump</p>
      <p class="ent-sr" id="entPlayerStatus" role="status" aria-live="polite" aria-atomic="true"></p>
    </div>

    <div class="ent-watch-meta" id="entNowPlaying">
      <h1 class="ent-watch-title" id="entFeaturedTitle">Car Thief Gets Instant Karma</h1>
      <p class="ent-watch-views" id="entNowViews"></p>
      <div class="ent-watch-owner">
        <span class="ent-channel-avatar ent-avatar" id="entWatchAvatar" aria-hidden="true">M</span>
        <div class="ent-channel-info">
          <span class="ent-channel-name" id="entNowMeta">Mark Rober</span>
          <span class="ent-channel-sub" id="entWatchSub">@MarkRober</span>
        </div>
        <button class="ent-sub-btn" id="entWatchFav" type="button" aria-pressed="false" aria-label="Favorite Mark Rober">Favorite</button>
        <div class="ent-watch-actions">
          <button class="ent-action-pill ent-shuffle-stop" id="entShuffleStop" type="button" aria-pressed="false" aria-label="Stop shuffle" title="Stop shuffle" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg><span>Stop shuffle</span></button>
          <button class="ent-action-pill ent-watch-save" id="entWatchSave" type="button" aria-pressed="false" aria-label="Save to Watch later" title="Save to Watch later"><span class="ent-watch-save-icon" id="entWatchSaveIcon" aria-hidden="true"></span><span id="entWatchSaveLabel">Save</span></button>
          <button class="ent-action-pill" id="entWatchShare" type="button" aria-label="Copy a link to this video" title="Copy link"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 9V5l7 7-7 7v-4.1c-5.2 0-8.8 1.6-11 5.1 1-5 4-10 11-11z"/></svg><span>Share</span></button>
          <a class="ent-action-pill" id="entNowLink" href="https://www.youtube.com/watch?v=iWWWyG5ZwG8" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg><span>Watch on YouTube</span></a>
        </div>
      </div>
      <div class="ent-desc-box" id="entWatchDesc">
        <div class="ent-desc-line"><span class="ent-kicker" id="entNowKicker">Featured video</span><span class="ent-desc-meta" id="entNowDescMeta"></span></div>
        <p class="ent-desc" id="entNowDesc">A package thief meets a glitter bomb built by a former NASA engineer. This is the last video in the series.</p>
      </div>
      <div class="ent-watch-chips" role="group" aria-label="Related topics">
        <button class="ent-chip" type="button" data-topic="Music">Music</button>
        <button class="ent-chip" type="button" data-topic="Gaming">Gaming</button>
        <button class="ent-chip" type="button" data-topic="Science">Science</button>
        <button class="ent-chip" type="button" data-topic="Comedy">Comedy</button>
        <button class="ent-chip" type="button" data-topic="Prank videos">Prank videos</button>
        <button class="ent-chip" type="button" data-topic="Learning">Learning</button>
      </div>
    </div>
    </div>
    <aside class="ent-watch-side" aria-labelledby="entUpNextTitle">
      <div class="ent-upnext-head">
        <h2 class="ent-upnext-title" id="entUpNextTitle">Up next</h2>
        <div class="ent-upnext-auto">
          <span>Autoplay</span>
          <button class="ent-switch" id="entAutoplayTop" type="button" role="switch" aria-checked="true" aria-label="Autoplay next video" title="Autoplay next: on"><span class="ent-switch-knob"></span></button>
        </div>
      </div>
      <ul class="ent-upnext" id="entUpNext"></ul>
      <p class="ent-upnext-empty" id="entUpNextEmpty" hidden>No more videos to suggest yet. Tap a creator or a topic to load more videos.</p>
    </aside>
  </section>

    <section class="ent-continue" id="entContinue" aria-labelledby="entContinueTitle" hidden>
      <div class="ent-section-head">
        <h2 class="ent-heading" id="entContinueTitle">Continue watching</h2>
        <span class="ent-section-note">Pick up where you stopped</span>
      </div>
      <ul class="ent-continue-list" id="entContinueList"></ul>
      <p class="ent-sr" id="entContinueStatus" role="status" aria-live="polite" aria-atomic="true"></p>
    </section>

  <div class="ent-home" id="entHome">
    <section class="ent-feed" aria-labelledby="entPopularTitle">
      <h2 class="ent-heading" id="entPopularTitle">Suggested videos</h2>
      <p class="ent-feed-status" id="entPopularStatus" role="status" aria-live="polite">Loading suggested videos…</p>
      <ul class="ent-grid" id="entPopularGrid"></ul>
    </section>

    <section class="ent-feed" aria-labelledby="entCuratedTitle">
      <h2 class="ent-heading" id="entCuratedTitle">More to watch</h2>
      <ul class="ent-grid" id="entCuratedGrid"></ul>
    </section>
  </div>


    <section class="ent-just" id="entJust" aria-labelledby="entJustTitle" hidden>
      <div class="ent-just-head">
        <h2 class="ent-heading" id="entJustTitle">Just uploaded</h2>
        <button class="ent-clear ent-just-toggle" id="entJustToggle" type="button" aria-expanded="true" aria-controls="entJustBody" aria-label="Hide Just uploaded videos">Hide</button>
      </div>
      <div class="ent-just-body" id="entJustBody">
        <p class="ent-feed-status" id="entJustStatus" role="status" aria-live="polite"></p>
        <ul class="ent-grid" id="entJustList"></ul>
        <div class="ent-more-wrap ent-just-more-wrap">
          <button class="ent-more" id="entJustMore" type="button" hidden>Show more</button>
        </div>
      </div>
    </section>
    <section class="ent-suggest" id="entSuggest" aria-labelledby="entSuggestTitle" hidden>
      <div class="ent-suggest-head">
        <h2 class="ent-heading" id="entSuggestTitle">Suggested for you</h2>
        <button class="ent-clear" id="entSuggestClear" type="button" hidden>Clear history</button>
      </div>
      <p class="ent-suggest-note" id="entSuggestNote">Videos you watched on this page come first. Tap one to play it again.</p>
      <div class="ent-suggest-prompt" id="entSuggestPrompt" role="group" aria-labelledby="entSuggestPromptText" hidden>
        <span class="ent-suggest-prompt-text" id="entSuggestPromptText"></span>
        <span class="ent-suggest-prompt-actions">
          <button class="ent-clear ent-suggest-danger" id="entSuggestConfirm" type="button" hidden>Clear history</button>
          <button class="ent-clear" id="entSuggestCancel" type="button" hidden>Cancel</button>
          <button class="ent-clear" id="entSuggestUndo" type="button" hidden>Undo</button>
        </span>
      </div>
      <p class="ent-sr" id="entSuggestStatus" role="status" aria-live="polite" aria-atomic="true"></p>
      <ul class="ent-suggest-list" id="entSuggestList"></ul>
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

  <section class="ent-watchlater" id="entWatchLater" hidden aria-labelledby="entWatchLaterTitle">
    <div class="ent-section-head ent-watchlater-head">
      <h2 class="ent-heading" id="entWatchLaterTitle">Watch later</h2>
      <span class="ent-section-note" id="entWatchLaterCount">0 videos</span>
    </div>
    <p class="ent-watchlater-empty" id="entWatchLaterEmpty">No saved videos yet. Tap Save on a video to keep it here.</p>
    <ul class="ent-grid" id="entWatchLaterGrid"></ul>
    <p class="ent-sr" id="entWatchLaterStatus" role="status" aria-live="polite" aria-atomic="true"></p>
  </section>

  <section class="ent-settings" id="entSettings" hidden aria-labelledby="entSettingsTitle">
    <div class="ent-settings-head">
      <h2 class="ent-heading" id="entSettingsTitle">Settings</h2>
      <p class="ent-settings-intro">All settings and filters on this page. Changes save on this device and stay after a reload.</p>
    </div>
    <p class="ent-sr" id="entSettingsStatus" role="status" aria-live="polite" aria-atomic="true"></p>

    <div class="ent-settings-group" role="group" aria-labelledby="entSetPlaybackTitle">
      <h3 class="ent-settings-group-title" id="entSetPlaybackTitle">Playback</h3>
      <ul class="ent-settings-list">
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Mute videos</span><p class="ent-setting-help">Mutes the player. The same saved setting is used on the Shorts page.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetMuteValue">Off</span><button class="ent-switch" id="entSetMute" type="button" role="switch" aria-checked="false" aria-label="Mute videos"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Autoplay next</span><p class="ent-setting-help">Plays the next video in the list when the current video ends.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetAutoplayValue">On</span><button class="ent-switch" id="entSetAutoplay" type="button" role="switch" aria-checked="true" aria-label="Autoplay next"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Keep fullscreen across autoplay</span><p class="ent-setting-help">Stays fullscreen when autoplay moves to the next video.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetKeepFullscreenValue">On</span><button class="ent-switch" id="entSetKeepFullscreen" type="button" role="switch" aria-checked="true" aria-label="Keep fullscreen across autoplay"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Captions</span><p class="ent-setting-help">Turns captions on when a video starts.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetCaptionsValue">Off</span><button class="ent-switch" id="entSetCaptions" type="button" role="switch" aria-checked="false" aria-label="Captions"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Mini player</span><p class="ent-setting-help">Keeps the video playing in a small corner when you leave the watch view.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetMiniPlayerValue">On</span><button class="ent-switch" id="entSetMiniPlayer" type="button" role="switch" aria-checked="true" aria-label="Mini player"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Resume playback</span><p class="ent-setting-help">Starts a saved video from where you stopped.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetResumeValue">On</span><button class="ent-switch" id="entSetResume" type="button" role="switch" aria-checked="true" aria-label="Resume playback"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Shuffle</span><p class="ent-setting-help">Plays random videos from one chosen creator until you stop. The selected creator is saved. Shuffle itself stops when the page reloads.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetShuffleValue">Off</span><select class="ent-setting-select" id="entSetShuffleSelect" aria-label="Creator to shuffle"></select><button class="ent-setting-btn" id="entSetShuffleBtn" type="button">Start shuffle</button></div>
        </li>
      </ul>
    </div>

    <div class="ent-settings-group" role="group" aria-labelledby="entSetFiltersTitle">
      <h3 class="ent-settings-group-title" id="entSetFiltersTitle">Filters and display</h3>
      <ul class="ent-settings-list">
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Hide short videos in lists</span><p class="ent-setting-help">Hides videos of 65 seconds or less from home, search, creator lists and Up next. The Shorts page is separate.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetShortFilterValue">On</span><button class="ent-switch" id="entSetShortFilter" type="button" role="switch" aria-checked="true" aria-label="Hide short videos in lists"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Hide Shorts creators in suggestions</span><p class="ent-setting-help">Leaves creators with “Shorts” in the name out of suggested videos.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetHideShortCreatorsValue">On</span><button class="ent-switch" id="entSetHideShortCreators" type="button" role="switch" aria-checked="true" aria-label="Hide Shorts creators in suggestions"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Hide shorts</span><p class="ent-setting-help">Hides shorts on the Shorts page. The same saved setting is used there.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetHideShortsValue">Off</span><button class="ent-switch" id="entSetHideShorts" type="button" role="switch" aria-checked="false" aria-label="Hide shorts on the Shorts page"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Small thumbnails</span><p class="ent-setting-help">Uses smaller thumbnails that load faster. Turn off for larger thumbnails.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetSmallThumbsValue">On</span><button class="ent-switch" id="entSetSmallThumbs" type="button" role="switch" aria-checked="true" aria-label="Small thumbnails"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Lazy images</span><p class="ent-setting-help">Loads each thumbnail only when it scrolls into view.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetLazyThumbsValue">On</span><button class="ent-switch" id="entSetLazyThumbs" type="button" role="switch" aria-checked="true" aria-label="Lazy images"><span class="ent-switch-knob"></span></button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Readable text</span><p class="ent-setting-help">High contrast and larger text. Shared with the Shorts page.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetReadableValue">Off</span><button class="ent-switch" id="entSetReadable" type="button" role="switch" aria-checked="false" aria-label="Readable text"><span class="ent-switch-knob"></span></button></div>
        </li>
      </ul>
    </div>

    <div class="ent-settings-group" role="group" aria-labelledby="entSetSavedTitle">
      <h3 class="ent-settings-group-title" id="entSetSavedTitle">Saved lists and history</h3>
      <ul class="ent-settings-list">
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Watch later</span><p class="ent-setting-help">Videos you saved with the Save button.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetWatchValue">0 videos</span><button class="ent-setting-btn" id="entSetWatchOpen" type="button">Open</button><button class="ent-setting-btn is-danger" id="entSetWatchClear" type="button" aria-label="Clear Watch later">Clear</button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Chosen creators</span><p class="ent-setting-help">Creators in the Chosen row. Add one with search or remove one here.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetChosenValue">0 creators</span><button class="ent-setting-btn" id="entSetChosenAdd" type="button">Add with search</button><button class="ent-setting-btn is-danger" id="entSetChosenClear" type="button" aria-label="Clear chosen creators">Clear</button></div>
          <div class="ent-setting-full"><ul class="ent-setting-chips" id="entSetChosenList"></ul><p class="ent-setting-empty" id="entSetChosenEmpty">No chosen creators yet.</p></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Favorite creators</span><p class="ent-setting-help">Creators you starred with the star button.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetFavValue">0 creators</span><button class="ent-setting-btn is-danger" id="entSetFavClear" type="button" aria-label="Clear favorite creators">Clear</button></div>
          <div class="ent-setting-full"><ul class="ent-setting-chips" id="entSetFavList"></ul><p class="ent-setting-empty" id="entSetFavEmpty">No favorite creators yet.</p></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Watch history</span><p class="ent-setting-help">Videos you watched on this page. Clearing it resets Suggested for you.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetHistoryValue">0 videos</span><button class="ent-setting-btn is-danger" id="entSetHistoryClear" type="button" aria-label="Clear watch history">Clear</button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Continue watching</span><p class="ent-setting-help">Saved places in videos. Clearing it removes resume points and the Continue watching row.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetProgressValue">0 videos</span><button class="ent-setting-btn is-danger" id="entSetProgressClear" type="button" aria-label="Clear watch progress">Clear</button></div>
        </li>
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">Recent creator picks</span><p class="ent-setting-help">Creators used to pick Suggested videos. Clearing them resets recent picks.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetPickedValue">0 creators</span><button class="ent-setting-btn is-danger" id="entSetPickedClear" type="button" aria-label="Clear recent creator picks">Clear</button></div>
          <div class="ent-setting-full"><ul class="ent-setting-chips" id="entSetPickedList"></ul><p class="ent-setting-empty" id="entSetPickedEmpty">No recent creator picks.</p></div>
        </li>
      </ul>
    </div>

    <div class="ent-settings-group" role="group" aria-labelledby="entSetGateTitle">
      <h3 class="ent-settings-group-title" id="entSetGateTitle">Access</h3>
      <ul class="ent-settings-list">
        <li class="ent-setting">
          <div class="ent-setting-text"><span class="ent-setting-name">321 gate</span><p class="ent-setting-help">The page is unlocked for this tab. It locks again when the tab closes. Type 321 on the home page to unlock.</p></div>
          <div class="ent-setting-control"><span class="ent-setting-state" id="entSetGateValue">Unlocked for this tab</span><button class="ent-setting-btn is-danger" id="entSetGateLock" type="button">Lock this tab</button></div>
        </li>
      </ul>
    </div>
  </section>

  <section class="ent-favorites" id="entFavorites" aria-labelledby="entFavoritesTitle">
    <h2 class="ent-heading" id="entFavoritesTitle">Favorite creators</h2>
    <p class="ent-fav-empty" id="entFavEmpty">No favorites yet. Tap the star on a video to save its creator here.</p>
    <ul class="ent-fav-list" id="entFavList"></ul>
  </section>

  <p class="ent-note">Videos are hosted on YouTube and load from there. You need an internet connection to watch. YouTube has billions of videos, so the page cannot list them all. Pick a creator with the search box to load that creator's videos. Tap a chosen creator to open their videos. Tap a topic or search to find any video. Tap Load more videos to get more results. Search results and creator videos come from public YouTube front ends. If one server is down, the page tries another. If every server is slow, the page shows saved videos or links to YouTube.</p>
  </main>
</div>

<script>
(() => {
  'use strict';
  if (!document.documentElement.classList.contains('ent-unlocked')) return;
  const facadePoster = document.querySelector('.ent-facade-poster');
  if (facadePoster && facadePoster.dataset.src) {
    facadePoster.src = facadePoster.dataset.src;
    facadePoster.removeAttribute('data-src');
  }

  const $ = (id) => document.getElementById(id);
  // Search tries Piped first: the Invidious instance often answers search
  // with a slow 400, which shows up as a console error before any backup
  // runs. Invidious stays last as a fallback. Trending prefers Invidious
  // because it returns durations and view counts.
  const SOURCES = [
    { kind: 'piped', base: 'https://pipedapi.ducks.party' },
    { kind: 'piped', base: 'https://api.piped.private.coffee' },
    { kind: 'invidious', base: 'https://invidious.f5.si' }
  ];
  // Suggested videos on home load from Piped's channel endpoint, which
  // returns each creator's videos with durations and view counts. Search
  // covers watched creators that are not in the page's creator list.
  const SUGGEST_CHANNEL_SOURCES = [SOURCES[0]];
  const SUGGEST_SEARCH_SOURCES = [SOURCES[0], SOURCES[1]];
  const SUGGEST_COUNT = 24;
  const SUGGEST_CREATORS = 8;
  const SUGGEST_TOPUP = 4;
  const PICKED_KEY = 'entPickedCreatorsV1';
  const PICKED_MAX = 12;
  const CHOSEN_KEY = 'entChosenCreatorsV1';
  const CHOSEN_MAX = 12;
  const CHANNEL_TARGET_VIDEOS = 1500;
  const CHANNEL_MAX_PAGES = 50;
  const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  const AVATAR_COLORS = ['#c42432', '#1c62b9', '#147a52', '#b0601c', '#7a3fb0', '#0f7c8a', '#a12b6f', '#5c6b16'];
  const CREATOR_CATALOG = [
    ["Kanel Joseph", "Kanel Joseph", "UCpn_ODet9knMmEj5DB0_KnQ"],
    ["Mr Eugene", "Eugene DingleBerry", "UCY4xpHkk6y-cBmdjWzwPANg"],
    ["Kanel Jr", "Kanel Jr", "UC20jNzrpIYyT2ZUrtVaBkbA"],
    ["Kanel Burner", "Kanel Burner", "UCS9nS3wUIPqPIDKwTDuXLVg"],
    ["Kanel Joseph Vods", "Kanel Joseph Vods", "UCGfakVNyDRDqzFy5F7Hl88A"],
    ["Kanel Joseph Shorts", "Kanel Joseph Shorts", "UCYC5gGiIWF2qyFtAD7ZKe0w"],
    ["Ernest Eats", "Ernest Eats", "UCYtsL6yATRwf7XuvyIfx8Lw"],
    ["Joe Bart", "Joe Bartolozzi", "UCGRryxFxjXbVAtBPE9EbyMg"],
    ["JiDion", "JiDion", "UCvj3hNvwrEgTRkeut7_cBAQ"],
    ["JiDionPremium", "JiDionPremium", "UC8pOnl4XYXcKfZ_aWBO0o_A"],
    ["Family Friendly", "Family Friendly", "UCrR-9qug_zHoiBBGTXGP2Hw"],
    ["Patty Mayo", "Patty Mayo", "UCEYLdM2bdhmw-TS3c0TjFNw"],
    ["MrBeast", "MrBeast", "UCX6OQ3DkcsbYNE6H8uQQuVA"],
    ["Airrack", "Airrack", "UCyps-v4WNjWDnYRKmZ4BUGw"],
    ["PewDiePie", "PewDiePie", "UC-lHJZR3Gqxm24_Vd_AJ5Yw"],
    ["Stokes Twins", "Stokes Twins", "UCbp9MyKCTEww4CxEzc_Tp0Q"],
    ["Zach King", "Zach King", "UCq8DICunczvLuJJq414110A"],
    ["Ryan Trahan", "Ryan Trahan", "UCnmGIkw-KdI0W5siakKPKog"],
    ["SSSniperWolf", "SSSniperWolf", "UCpB959t8iPrxQWj7G6n0ctQ"],
    ["Rebecca Zamolo", "Rebecca Zamolo", "UCfw8x3VR-ElcaWW2Tg_jgSA"],
    ["Unspeakable", "Unspeakable", "UCwIWAbIeu0xI0ReKWOcw3eg"],
    ["Topper Guild", "Topper Guild", "UCPuEAY09CtdTzFNWuqVZgDw"],
    ["Lachlan", "Lachlan", "UCh7EqOZt7EvO2osuKbIlpGg"],
    ["PrestonPlayz", "PrestonPlayz", "UCJZam2u1G0syq3kyqrCXrNw"],
    ["Kids Diana Show", "Kids Diana Show", "UCk8GzjMOrta8yxDcKfylJYw"],
    ["Like Nastya", "Like Nastya", "UCJplp5SjeGSdVdwsfb9Q7lQ"],
    ["Vlad and Niki", "Vlad and Niki", "UCvlE5gTbOvjiolFlEm-c_Ow"],
    ["Cocomelon", "Cocomelon", "UCbCmjCuTUZos6Inko4u57UQ"],
    ["Kai Cenat", "Kai Cenat", "UCoEmptob-eEGKk18c2VplJg"],
    ["Alan Becker", "Alan Becker", "UCbKWv2x9t6u8yZoB3KcPtnw"],
    ["TED-Ed", "TED-Ed", "UCsooa4yRKGN_zEE8iknghZA"],
    ["Mark Rober", "Mark Rober", "UCY1kMZp36IQSyNx_9h4mpCg"],
    ["Dude Perfect", "Dude Perfect", "UCRijo3ddMTht_IHyNSNXpNQ"],
    ["Kurzgesagt", "Kurzgesagt", "UCsXVk37bltHxD1rDPwtNM8Q"],
    ["Alan's Universe", "Alan's Universe", "UC5gxP-2QqIh_09djvlm9Xcg"],
    ["MrBeast 2", "MrBeast 2", "UC4-79UOlP48-QNGgCko5p2g"],
    ["IShowSpeed", "IShowSpeed", "UCWsDFcIhY2DBi3GB5uykGXA"],
    ["MrBeast Gaming", "MrBeast Gaming", "UCIPPMRA040LQr5QPyJEbmXA"],
    ["Ben Azelart", "Ben Azelart", "UCwVg9btOceLQuNCdoQk9CXg"],
    ["Jesser", "Jesser", "UCQIUhhcmXsu6cN6n3y9-Pww"],
    ["Brent Rivera", "Brent Rivera", "UC56D-IHcUvLVFTX_8NpQMXg"],
    ["Ryan's World", "Ryan's World", "UChGJGhZ9SOOHvBB0Y4DOO_w"],
    ["Beast Reacts", "Beast Reacts", "UCUaT_39o1x6qWjz7K2pWcgw"],
    ["Dream", "Dream", "UCTkXRDQl0luXxVQrRQvWS6w"],
    ["Jacksepticeye", "jacksepticeye", "UCYzPXprvl5Y-Sf0g4vX-m6g"],
    ["Diana and Roma", "Diana and Roma EN", "UCl_P0sCqxOdQpMwuajdXkRg"],
    ["DanTDM", "DanTDM", "UCS5Oz6CHmeoF7vSad0qqXfw"],
    ["Dhar Mann", "Dhar Mann Studios", "UC_hK9fOxyy_TM8FJGXIyG8Q"],
    ["FGTeeV", "FGTeeV", "UCC-RHF_77zQdKcA75hr5oTQ"],
    ["SSundee", "SSundee", "UCke6I9N4KfC968-yRcd5YRg"],
    ["Aphmau", "Aphmau", "UCzYfz8uibvnB7Yc1LjePi4g"],
    ["Logan Paul", "Logan Paul", "UCG8rbF3g2AMX70yOd8vqIZg"],
    ["Sidemen", "Sidemen", "UCDogdKl7t7NHzQ95aEwkdMw"],
    ["Ninja", "Ninja", "UCAW-NpUFkMyCNrvRSSGIvDQ"],
    ["Jelly", "Jelly", "UC0DZmkupLYwc0yDsfocLh0A"],
    ["Mrwhosetheboss", "Mrwhosetheboss", "UCMiJRAwDNSNzuYeN2uWa0pA"],
    ["Marques Brownlee", "Marques Brownlee", "UCBJycsmduvYEL83R_U4JriQ"],
    ["Veritasium", "Veritasium", "UCHnyfMqiRRG1u-2MsSQLbXA"],
    ["Jake Paul", "Jake Paul", "UCcgVECVN4OKV6DH1jLkqmcA"],
    ["TheOdd1sOut", "TheOdd1sOut", "UCo8bcnLyZH8tBIH9V1mLgqQ"],
    ["Daily Dose Of Internet", "Daily Dose Of Internet", "UCdC0An4ZPNr_YiFiYoVbwaw"],
    ["KSI", "KSI", "UCGmnsW623G1r-Chmo5RB4Yw"],
    ["KreekCraft", "KreekCraft", "UCxsk7hqE_CwZWGEJEkGanbA"],
    ["David Dobrik", "David Dobrik", "UCmh5gdwCx6lN7gEC20leNVA"],
    ["Linus Tech Tips", "Linus Tech Tips", "UCXuqSBlHAE6Xw-yeJA0Tunw"],
    ["TommyInnit", "TommyInnit", "UC5p_l5ZeB_wGjO_yDXwiqvw"],
    ["Grian", "Grian", "UCR9Gcq0CMm6YgTzsDxAxjOQ"],
    ["LDShadowLady", "LDShadowLady", "UCzTlXb7ivVzuFlugVCv3Kvg"],
    ["SmallishBeans", "SmallishBeans", "UC4qdHN4zHhd4VvNy3zNgXPA"],
    ["EthosLab", "EthosLab", "UCFKDEp9si4RmHFWJW1vYsMA"],
    ["GeminiTay", "GeminiTay", "UCUBsjvdHcwZd3ztdY1Zadcw"],
    ["GoodTimesWithScar", "GoodTimesWithScar", "UCodkNmk9oWRTIYZdr_HuSlg"],
    ["BdoubleO100", "BdoubleO100", "UClu2e7S8atp6tG2galK9hgg"],
    ["Xisumavoid", "xisumavoid", "UCU9pX8hKcrx06XfOB-VQLdw"],
    ["VintageBeef", "VintageBeef", "UCu17Sme-KE87ca9OTzP0p7g"],
    ["Smajor", "Dangthatsalongname", "UCxucf8O8itcmkqu3d7yUavg"],
    ["Solidarity", "Solidarity", "UC6XAct-Bus4x3mYz3VC_HUw"],
    ["impulseSV", "impulseSV", "UCuMJPFqazQI4SofSFEd-5zA"],
    ["Tango Tek", "Tango Tek", "UC4YUKOBld2PoOLzk0YZ80lw"],
    ["TheMythicalSausage", "TheMythicalSausage", "UC3-8qZ-rZvlSVWwkHoeelCA"],
    ["docm77", "docm77", "UC4O9HKe9Jt5yAhKuNv3LXpQ"],
    ["Shubble", "Shubble", "UCg-HvGLsfJ-7P_f9kUuWuiQ"],
    ["Pixlriffs", "Pixlriffs", "UCgGjBqZZtAjxfpGSba7d6ww"],
    ["PearlescentMoon", "PearlescentMoon", "UC1GJ5aeqpEWklMBQ3oXrPQQ"],
    ["cubfan135", "cubfan135", "UC9lJXqw4QZw-HWaZH6sN-xw"],
    ["iJevin", "iJevin", "UCrEtZMErQXaSYy_JDGoU5Qw"],
    ["Rendog", "rendog", "UCDpdtiUfcdUCzokpRWORRqA"],
    ["Welsknight", "Welsknight Gaming", "UCKEJZ-dqIA03evnzEy1_owg"],
    ["FalseSymmetry", "FalseSymmetry", "UCuQYHhF6on6EXXO-_i_ClHQ"],
    ["ZedaphPlays", "ZedaphPlays", "UCPK5G4jeoVEbUp5crKJl6CQ"],
    ["Keralis", "Keralis", "UCcJgOennb0II4a_qi9OMkRA"],
    ["ibxtoycat", "ibxtoycat", "UC_GQ4mac4oN3wl1UdbFuTEA"],
    ["SilentWhisperer", "silentwisperer", "UCUxzwCjOUhswNDsLA5ux0IQ"],
    ["SB737", "SB737", "UCFrVj6wBM42y3XuKCAj8n5A"],
    ["Luke TheNotable", "Luke TheNotable", "UC9FkeEFIGd9FXRfxpTltXYA"],
    ["aCookieGod", "aCookieGod", "UCIVSqoHCUN1XdEpiVItxfoQ"],
    ["EYstreem", "EYstreem", "UC-g_O9HWb5B0rVDG1hLd5Hw"],
    ["fWhip", "fWhip", "UCwqJYTxm3FAZXeV58EdFcRQ"],
    ["Forge Labs", "Forge Labs", "UCiSVf-UpLC9rRjAT1qRTW0g"],
    ["WelcominTV", "WelcominTV", "UCSOhRA9nE6wNLHlYF2XdsvA"],
    ["Farzy", "Farzy", "UCVtz3s3FUxVxBgPl2OWtIJQ"],
    ["Tootsie", "Tootsie", "UCH_y9b1Giqv5KbKqQ_XkAKg"],
    ["Wrld", "Wrld", "UCFYhYSwQduqpjXgraIH0wEg"],
    ["Fru", "Fru", "UCM-griDiY16_LqjS647XgRg"],
    ["unsorted guy", "unsorted guy", "UCJ3wC_LyLPOrwhLpBu6KtnA"],
    ["ShadowMech", "ShadowMech", "UCAb5fqk2815yU_6q-xS80Pw"],
    ["That Chief Guy", "That Chief Guy", "UCMaGRL-UnufF-eIcPObFdXQ"],
    ["Skippy T", "Skippy T", "UCi5-loC4B9rCp9oxXvFPCnw"],
    ["OkRobert", "OkRobert", "UCRVoTH3j2f7ScttHA896few"],
    ["Sneve", "Sneve", "UCkYFUtP8H6wtaHziy0ZJ-Xg"],
    ["Snifferish", "Snifferish", "UCLsJV3jQb7C63OLmsuPGuTQ"],
    ["Dactus", "Dactus", "UCsKGJBIR_ebsTIWzv39P-iw"],
    ["Beppo", "Beppo", "UC9OABighzB6Qr5OAOm5RLdA"],
    ["Legundo", "Legundo", "UC8hNLyX7ZIj59YZET9blxpw"],
    ["Mumbo Jumbo", "Mumbo Jumbo", "UChFur_NwVSbUozOcF_F2kMg"],
    ["Mogswamp", "Mogswamp", "UCRJBLIR5E1bfDmq3kAzRpeg"],
    ["Phoenix SC", "Phoenix SC", "UCj4zC1Hfj-uc90FUXzRamNw"],
    ["Shulkercraft", "Shulkercraft", "UCLdQc5zUbFpM4Y0iKfESDTA"],
    ["Jeracraft", "Jeracraft", "UCV8XYKE0Y1eQDSzbJFUbj5A"],
    ["JC Playz", "JC Playz", "UC28FPve5TtZ469khubfiAPw"],
    ["Eyecraftmc", "Eyecraftmc", "UCgVWsL9Do0tKUPBD5GpIKZw"],
    ["BlueNerd", "BlueNerd", "UC1ANc72wQdusmOHwOL1-93g"],
    ["CraftyMasterman", "CraftyMasterman", "UCYsoTC13yJNQRIsntEygEGQ"],
    ["mattbatwings", "mattbatwings", "UCz28y3fThmxHaIh7Zl-i6KA"],
    ["wykull", "wykull", "UCoP6dSvAc9886Y4DrMF-QWA"],
    ["Avomance", "Avomance", "UCeprnLp3l8oZPAig8XjVLnA"],
    ["Building Every Block", "Building Every Block", "UC_DO2NaWI-OWnjnvqB5U1bw"],
    ["MegRae", "MegRae", "UCCsif9HIEEIuFbXIg8ftkBQ"],
    ["Knarfy", "Knarfy", "UC3wXNek0WLlrsirz2oz-UEQ"],
    ["Kiply", "Kiply", "UCgpaD9_zC7AIX_vO08y-PEQ"],
    ["Doodle", "Doodle", "UCaLLP6hdd6_Dzu68jP2xNfg"],
    ["Henwy", "Henwy", "UCNnYaoXfEcBt3SdRKPpDrxQ"],
    ["BeckBroJack", "BeckBroJack", "UC_cvTMeip9po2hZdF3aBXrA"],
    ["Bionic", "Bionic", "UCETZ7OiW7-wqwb-6hsz3C4w"],
    ["Wisp", "Wisp", "UC0h07r_UgTD0Tc-Dn5XLX3g"],
    ["Omz", "Omz", "UClCvmntMJCrerMDSc1WQGNg"],
    ["Nico", "Nico", "UCTn7pr9tqS0ySAB2UyXse6w"],
    ["Doni Bobes", "Doni Bobes", "UCBGp_XPj3Oudk207UNw_tAg"],
    ["SystemZee", "SystemZee", "UC14fB9eWBu579yRWLUhbFdQ"],
    ["Dash", "Dash", "UCpHCfDBZ3AJyuofz6DHy-ew"],
    ["Frosty", "Frosty", "UCtdiQggglEvrKsUtJKzjGoQ"],
    ["Lynix", "Lynix", "UCRssngNOZ9DN2uAU18sLiUQ"],
    ["CaylusCraft", "CaylusCraft", "UC2vQdergcFuZIZ5ufQiPnbg"],
    ["TechyCraft", "TechyCraft", "UCVJySEgGPUCnSCrtAmWiKcw"],
    ["ShadowApples", "ShadowApples", "UC8uA7pvD52YlcqTsjpH_Wzg"],
    ["ChosenArchitect", "ChosenArchitect", "UClmdJ2bwqHjZONP9rIK7geA"],
    ["Direwolf20", "direwolf20", "UC_ViSsVg_3JUDyLS3E2Un5g"],
    ["Dejojotheawsome", "Dejojotheawsome", "UCHMaWSgPAVlLohSt1MSZ1ag"],
    ["Kratzy", "Kratzy", "UC0j-CFvERlzPYwB7M5-blow"],
    ["Stubaroo", "Stubaroo", "UCCSM9UVNCJ1Pv2OtAw1Dt1A"],
    ["Chiefxd", "Chiefxd", "UCsWwltHud8jAo7txdIOqMSg"],
    ["Vivilly", "Vivilly", "UC6Wl77tvLJCAZDlzq2CWJhg"],
    ["Boffy", "Boffy", "UCgTaH6nm8sby0hpb2DSKNhg"],
    ["Puff", "Puff", "UCSbuOIo2E2IVg3_zA1k2DTQ"],
    ["Lord0wnage", "Lord0wnage", "UC_n5UHs6zzvykqtxNru_Q8A"],
    ["Parrot", "Parrot", "UCPLMPHT-d8GZOqL_AHJFdQQ"],
    ["Wifies", "Wifies", "UCiVJZlfcmWMUiXv5oywnDhQ"],
    ["Evbo", "Evbo", "UC1HL3TABt6QGd_P857BH_CA"],
    ["Spoke", "Spoke", "UCk2uxbWi5py_iJXaEsh2YRA"],
    ["Wemmbu", "Wemmbu", "UCkzzNLnuM-VsATWC53ehwOQ"],
    ["JoofyLooby", "JoofyLooby", "UChsvwjv3ApZNAz3oeiUAWWQ"],
    ["Ethobot", "Ethobot", "UCzrlI6MuQz0IzprmuUZb8-Q"],
    ["SpeedSilver", "SpeedSilver", "UCss_0YiNRBiQzFLt2dosZIg"],
    ["Couriway", "Couriway", "UCnesGE3TRvAYfTa88hukm8A"],
    ["Feinberg", "Feinberg", "UCAdKNsVKLW1xWNpy4eB_5AQ"],
    ["skycrab1", "skycrab1", "UCuqy6M-rLvfFdwowQA0lvhA"],
    ["GradientGray", "GradientGray", "UCjxYLcdkhwp9k7ESm05Nznw"],
    ["Lewis Fulham", "Lewis Fulham", "UCPinQThWHALAiIx2hhd-_yA"],
    ["Rovant", "Rovant", "UCCfM4nXbT4cVDjezVy2cF4Q"],
    ["Minecraft and Chill", "Minecraft & Chill", "UCAY1zuglywKo5de91EqMwuw"],
    ["akirby80", "akirby80 - Minecraft Seeds", "UCwWy7O-2yNg5t7-zCHKTd_Q"],
    ["Cubinized", "Cubinized", "UCrRy4ctQaCOan1o1z5KD2iA"],
    ["ShowMe7", "ShowMe7", "UC7bVlM2CaxO7SzhQ-a_vCrg"],
    ["ECKOSOLDIER", "ECKOSOLDIER", "UCkjxZqW8zRi4rexA3TMvmrA"],
    ["tinymacdude", "tinymacdude", "UC7WemAhaeST5vzIXylQUkdw"],
    ["Cash", "Cash", "UC0eLBYhxW9HC0P9PXQ73mpQ"],
    ["camman18", "camman18", "UCiZ2z8F8ilr6SC7lOaxAQ4g"],
    ["Skip the Tutorial", "Skip the Tutorial", "UC3xZYc4SZUGfRERIvDRGqDQ"],
    ["CheapPickle", "CheapPickle", "UCI6iuVp86M118Pa2_0NcjOw"],
    ["Craftee", "Craftee", "UCKGNVB2moP-zeAWPmw8HvAA"],
    ["Milo and Chip", "Milo and Chip", "UC_NqVr5AA1vziN0ZLR-QiLw"],
    ["Firelight", "Firelight", "UCharrcPjOA4XLCVcfkyepDg"],
    ["Wallibear", "Wallibear", "UCQFREgqmtkYbI7o9xvEuA-g"],
    ["estabr0k", "estabr0k", "UCbgZxm7tHvQLPUjTilqVGxQ"],
    ["SenaVD", "SenaVD", "UCwIJRobfWmPX6uR8TM6ob1w"],
    ["BLOX", "BLOX", "UCi4oaPnysjad4Vb5G_8SkFg"],
    ["Noxcrew", "Noxcrew", "UC2o-IioLi5ijTLqwiqC8tdQ"],
    ["Felizio", "Felizio", "UCz07zICd6eyfy6TMkRucGeA"],
    ["Maizen", "Maizen", "UCJHBJ7F-nAIlMGolm0Hu4vg"],
    ["Stampy", "stampylonghead", "UCj5i58mCkAREDqFWlhaQbOw"],
    ["CaptainSparklez", "CaptainSparklez", "UCshoKvlZGZ20rVgazZp5vnQ"],
    ["JeromeASF", "JeromeASF", "UCrYnLkVfvVf0Qy0YOUQdk2A"],
    ["Unbox Therapy", "Unbox Therapy", "UCsTcErHg8oDvUnTzoqsYeNw"],
    ["Dave2D", "Dave2D", "UCVYamHliCI9rw1tHR1xbkfw"],
    ["JerryRigEverything", "JerryRigEverything", "UCWFKCr40YwOZQx8FHU_ZqqQ"],
    ["iJustine", "iJustine", "UCey_c7U86mJGz1VJWH5CYPA"],
    ["Austin Evans", "Austin Evans", "UCXGgrKt94gR6lmN4aN3mYTg"],
    ["Peter McKinnon", "Peter McKinnon", "UC3DkFux8Iv-aYnTRWzwaiBA"],
    ["SnazzyLabs", "SnazzyLabs", "UCO2x-p9gg9TLKneXlibGR7w"],
    ["ZONEofTECH", "ZONEofTECH", "UCr6JcgG9eskEzL-k6TtL9EQ"],
    ["TechRax", "TechRax", "UCmlsu3V3SzIm2Jmo0S0qiMg"],
    ["Sara Dietschy", "Sara Dietschy", "UC3fg6pL63upkXCc0T203wVg"],
    ["SuperSaf", "SuperSaf", "UCIrrRLyFMVmmL9NDAU2obJA"],
    ["EverythingApplePro", "EverythingApplePro", "UCj34AOIMl_k1fF7hcBkD_dw"],
    ["Doctor Mike", "Doctor Mike", "UC0QHWhjbe5fGJEPz3sVb6nw"],
    ["Medlife Crisis", "Medlife Crisis", "UCgRBRE1DUP2w7HTH9j_L4OQ"],
    ["Chubbyemu", "Chubbyemu", "UCKOvOaJv4GK-oDqx-sj7VVg"],
    ["Ali Abdaal", "Ali Abdaal", "UCoOae5nYA7VqaXzerajD0lg"],
    ["Thomas Frank Explains", "Thomas Frank Explains", "UCd_WBvzBg1UbHE8j8MIL5Ng"],
    ["Gamers Nexus", "Gamers Nexus", "UChIs72whgZI9w6d6FhwGGHA"],
    ["JayzTwoCents", "JayzTwoCents", "UCkWQ0gDrqOCarmUKmppD7GQ"],
    ["Vsauce", "Vsauce", "UC6nSFpj9HTCZ5t-N3Rm3-HA"],
    ["Vsauce2", "Vsauce2", "UCqmugCqELzhIMNYnsjScXXw"],
    ["Vsauce3", "Vsauce3", "UCwmFOfFuvRPI112vR5DNnrA"],
    ["SciShow", "SciShow", "UCZYTClx2T1of7BRZ86-8fow"],
    ["minutephysics", "minutephysics", "UCUHW94eEFW7hkUMVaZz4eDg"],
    ["MinuteEarth", "MinuteEarth", "UCeiYXex_fwgYDonaTcSIk6w"],
    ["SmarterEveryDay", "SmarterEveryDay", "UC6107grRI4m0o2-emgoDnAA"],
    ["3Blue1Brown", "3Blue1Brown", "UCYO_jab_esuFRV4b17AJtAw"],
    ["Numberphile", "Numberphile", "UCoxcjq-8xIDTYp3uz647V5A"],
    ["Computerphile", "Computerphile", "UC9-y-6csu5WGm29I7JiwpnA"],
    ["Tom Scott", "Tom Scott", "UCBa659QWEk1AI4Tg--mrJ2A"],
    ["Steve Mould", "Steve Mould", "UCEIwxahdLz7bap-VDs9h35A"],
    ["Physics Girl", "Physics Girl", "UC7DdEm33SyaTDtWYGO2CwdA"],
    ["Kyle Hill", "Kyle Hill", "UCFbtcTaMFnOAP0pFO1L8hVw"],
    ["The Action Lab", "The Action Lab", "UC1VLQPn9cYSqx8plbk9RxxQ"],
    ["Zack D. Films", "Zack D. Films", "UCvz84_Q0BbvZThy75mbd-Dg"],
    ["Half as Interesting", "Half as Interesting", "UCuCkxoKLYO_EQ2GeFtbM_bw"],
    ["Wendover Productions", "Wendover Productions", "UC9RM-iSvTu1uPJb8X5yp3EQ"],
    ["RealLifeLore", "RealLifeLore", "UCP5tjEmvPItGyLhmjdwP7Ww"],
    ["Sabine Hossenfelder", "Sabine Hossenfelder", "UC1yNl2E66ZzKApQdRuTQ4tw"],
    ["CrashCourse", "CrashCourse", "UCX6b17PVsYBQ0ip5gyeme-Q"],
    ["Khan Academy", "Khan Academy", "UC4a-Gbdw7vOaccHmFo40b9g"],
    ["AsapSCIENCE", "AsapSCIENCE", "UCC552Sd-3nyi_tk2BudLUzA"],
    ["Big Think", "Big Think", "UCvQECJukTDE2i6aCoMnS-Vg"],
    ["Arvin Ash", "Arvin Ash", "UCpMcsdZf2KkAnfmxiq2MfMQ"],
    ["The Royal Institution", "The Royal Institution", "UCYeF244yNGuFefuFKqxIAXw"],
    ["Tibees", "Tibees", "UC52kszkc08-acFOuogFl5jw"],
    ["Looking Glass Universe", "Looking Glass Universe", "UCFk__1iexL3T5gvGcMpeHNA"],
    ["Up and Atom", "Up and Atom", "UCSIvk78tK2TiviLQn4fSHaw"],
    ["Domain of Science", "Domain of Science", "UCxqAWLTk1CmBvZFPzeZMd9A"],
    ["Dr. Becky", "Dr. Becky", "UCYNbYGl89UUowy8oXkipC-Q"],
    ["TED", "TED", "UCAuUUnT6oDeKwE6v1NGQxug"],
    ["OverSimplified", "OverSimplified", "UCNIuvl7V8zACPpTmmNIqP2A"],
    ["PolyMatter", "PolyMatter", "UCgNg3vwj3xt7QOrcIDaHdFg"],
    ["Economics Explained", "Economics Explained", "UCZ4AMrDcNrfy3X6nsU8-rPg"],
    ["The Paint Explainer", "The Paint Explainer", "UCnwUjPK7dXety-AJ4fNw_RQ"],
    ["Simple History", "Simple History", "UC510QYlOlKNyhy_zdQxnGYw"],
    ["Kings and Generals", "Kings and Generals", "UCMmaBzfCCwZ2KqaBJjkj0fw"],
    ["Extra Credits", "Extra Credits", "UCVzt0Ltq6VNKRqRMrry3OIA"],
    ["vlogbrothers", "vlogbrothers", "UCGaVdbSav8xWuFWTadK6loA"],
    ["Real Engineering", "Real Engineering", "UCR1IuLEqb6UEA_zQ81kwXfg"],
    ["The Efficient Engineer", "The Efficient Engineer", "UCXAS_Ekkq0iFJ9dSUIkcAkw"],
    ["GothamChess", "GothamChess", "UCQHX6ViZmPsWiYSFAyS0a3Q"],
    ["Stuff Made Here", "Stuff Made Here", "UCj1VqrHhDte54oLgPG4xpuQ"],
    ["Hacksmith", "Hacksmith Industries", "UCjgpFI5dU-D1-kh9H1muoxQ"],
    ["Colin Furze", "colinfurze", "UCp68_FLety0O-n9QU6phsgw"],
    ["NileRed", "NileRed", "UCFhXFikryT4aFcLkLw2LBLA"],
    ["TheBackyardScientist", "TheBackyardScientist", "UC06E4Y_-ybJgBUMtXx8uNNw"],
    ["styropyro", "styropyro", "UCJYJgj7rzsn0vdR7fkgjuIA"],
    ["William Osman", "William Osman", "UCfMJ2MchTSW2kWaT0kK94Yw"],
    ["Code Bullet", "Code Bullet", "UC0e3QhIYukixgh5VVpKHH9Q"],
    ["Fireship", "Fireship", "UCsBjURrPoezykLs9EqgamOA"],
    ["Ben Eater", "Ben Eater", "UCS0N5baNlQWJCUrhCEo8WlA"],
    ["Devon Crawford", "Devon Crawford", "UCDrekHmOnkptxq3gUU0IyfA"],
    ["Sebastian Lague", "Sebastian Lague", "UCmtyQOKKmrMVaKuRXz02jbQ"],
    ["Michael Reeves", "Michael Reeves", "UCtHaxi4GTYDpJgMSGy7AeSw"],
    ["Integza", "Integza", "UC2avWDLN1EI3r1RZ_dlSxCw"],
    ["Engineezy", "Engineezy", "UCSksodwjNeOQ3Oywr1G4Nag"],
    ["Corridor Crew", "Corridor Crew", "UCSpFnDQr88xCZ80N-X7t0nQ"],
    ["Matthew Beem", "Matthew Beem", "UCR_J_SntqJh5eXw66d5hJxA"],
    ["Jubilee", "Jubilee", "UCJjSDX-jUChzOEyok9XYRJQ"],
    ["Cut", "Cut", "UCbaGn5VkOVlcRgIWAHcrJKA"],
    ["Smosh", "Smosh", "UCY30JRSgfhYXA6i6xX1erWg"],
    ["The Try Guys", "The Try Guys", "UCpi8TJfiA4lKGkaXs__YdBA"],
    ["Daniel Thrasher", "Daniel Thrasher", "UCnZx--LpG2spgmlxOcC-DRA"],
    ["JaidenAnimations", "JaidenAnimations", "UCGwu0nbY2wSkW8N-cghnLpA"],
    ["SomeThingElseYT", "SomeThingElseYT", "UCvUmwreRrbxeR1mbmojj8fg"],
    ["illymation", "illymation", "UCsKVP_4zQ877TEiH_Ih5yDQ"],
    ["Domics", "Domics", "UCn1XB-jvmd9fXMzhiA6IR0w"],
    ["TomSka", "TomSka", "UCOYWgypDktXdb-HfZnSMK6A"],
    ["Nathaniel Bandy", "Nathaniel Bandy", "UCRwczJ_nk1t9IGHyHfHbXRQ"],
    ["CGP Grey", "CGP Grey", "UC2C_jShtL725hvbm1arSV9w"],
    ["Steven He", "Steven He", "UCP0_k4INXrwPS6HhIyYqsTg"],
    ["The Slow Mo Guys", "The Slow Mo Guys", "UCUK0HBIBWgM2c4vsPhkYY4w"],
    ["How Ridiculous", "How Ridiculous", "UC5f5IV0Bf79YLp_p9nfInRA"],
    ["Ludwig", "Ludwig", "UCrPseYLGpNygVi34QpGNqpA"],
    ["CDawgVA", "CDawgVA", "UCPsZ_0SkFdi551iYTG04R2g"],
    ["Abroad in Japan", "Abroad in Japan", "UCHL9bfHTxCMi-7vfxQ-AYtg"],
    ["Max Fosh", "Max Fosh", "UCb31gOY6OD8ES0zP8M0GhAw"],
    ["Chunkz", "Chunkz", "UCv-GNHtqM97EaU_i7gN_Ikw"],
    ["Yung Filly", "Yung Filly", "UCq3xWfTdDRjgyd7_WOK94Fg"],
    ["Beta Squad", "Beta Squad", "UCxOzbkk0bdVl6-tH1Fcajfg"],
    ["Kurtis Conner", "Kurtis Conner", "UC7zsxKqd5MicTf4VhS9Y74g"],
    ["Drew Gooden", "Drew Gooden", "UCjtkaY_1JrDw6uUtwvcPsTg"],
    ["Cody Ko", "Cody Ko", "UCfp86n--4JvqKbunwSI2lYQ"],
    ["Zac Alsop", "Zac Alsop", "UCcjx6m03fZwtRBFn1Cf7kKQ"],
    ["Michelle Khare", "Michelle Khare", "UCGGZ_POGmIWG1pQXTDzQv-g"],
    ["Colin and Samir", "Colin and Samir", "UCamLstJyCa-t5gfZegxsFMw"],
    ["Daniel LaBelle", "Daniel LaBelle", "UCb8vrqP8Z7Oz9ZTYvUtjUHQ"],
    ["ZHC", "zhc", "UCD0sTcq2bxm4cOPSAAdEfdQ"],
    ["Deji", "Deji", "UCrqsNpKuDQZreGaxBL_a5Jg"],
    ["Markiplier", "Markiplier", "UC7_YxT-KID8kRbqZo7MyscQ"],
    ["VanossGaming", "VanossGaming", "UCKqH_9mk1waLgBiL2vT5b9g"],
    ["H2ODelirious", "H2ODelirious", "UCClNRixXlagwAd--5MwJKCw"],
    ["SMii7Y", "SMii7Y", "UCzXwjTI6c6mVn6oui_p6oiw"],
    ["LazarBeam", "LazarBeam", "UCw1SQ6QRRtfAhrN_cjkrOgA"],
    ["Vikkstar123", "Vikkstar123", "UCvwgF_0NOZe2vN4Q3g1bY-A"],
    ["Zerkaa", "Zerkaa", "UChntGq8THlUokhc1tT-M2wA"],
    ["Miniminter", "Miniminter", "UCWZmCMB7mmKWcXJSIPRhzZw"],
    ["W2S", "W2S", "UCjtLOfx1yt1NlnFIDyAX3Ug"],
    ["Behzinga", "Behzinga", "UCHhfSXoDG6gSgpOvLH4wrRw"],
    ["TBJZL", "TBJZL", "UCfNWN9s_s8kRTCadk04WWJA"],
    ["Jynxzi", "Jynxzi", "UCjiXtODGCCulmhwypZAWSag"],
    ["Sketch", "sketch", "UC04ewwTHjn4hCU40Tj2QneQ"],
    ["MoreSketch", "moresketch", "UCMMnCIfu2gjEEZY3niuCnvg"],
    ["SypherPK", "SypherPK", "UC_q5WZtFp36adwqhKpZzxwQ"],
    ["Nick Eh 30", "Nick Eh 30", "UCt9nYeSz90lnOnaVFjxFJzw"],
    ["Typical Gamer", "Typical Gamer", "UC2wKfjlioOCLP4xQMOWNcgg"],
    ["Flamingo", "Flamingo", "UCm-X6o81nRsXQTmqpyArkBQ"],
    ["LankyBox", "LankyBox", "UCSf0s2ogUVYpJPuzW1zpAOg"],
    ["ItsFunneh", "ItsFunneh", "UCUk7VggtJdo9XYTy3Z5QVAw"],
    ["TanqR", "TanqR", "UCquKkmifC6eDU-bbKxqjJgw"],
    ["Denis", "Denis", "UCOaMOXfe8EWH1GJyhqhXrAA"],
    ["Clix", "Clix", "UCym0XKpmoSl594oT9yhEk0Q"],
    ["Bugha", "Bugha", "UCgIoEgOk3wzhhORNC9AbzhQ"],
    ["Mongraal", "Mongraal", "UCpWim4NdcGFkG8x8kPROCwA"],
    ["MrSavage", "MrSavage", "UCmwRAiAX6NDvlboBfZKr9hQ"],
    ["TimTheTatman", "TimTheTatman", "UCXBE_QQSZueB8082ml5fslg"],
    ["CouRage", "CouRage", "UCrgTEmBuoObZiEXvZ6r3PQg"],
    ["Shroud", "shroud", "UCoz3Kpu5lv-ALhR4h9bDvcw"],
    ["summit1g", "summit1g", "UC9XKrQI5N24RDzZA8fheEjg"],
    ["xQc", "xQc", "UCmDTrq0LNgPodDOFZiSbsww"],
    ["CoryxKenshin", "CoryxKenshin", "UCiYcA0gJzg855iSKMrX3oHg"],
    ["The Game Theorists", "The Game Theorists", "UCo_IB5145EVNcf8hw1Kku7w"],
    ["8-BitRyan", "8-BitRyan", "UCx8vbgWs666cAS7wsKos5sA"],
    ["penguinz0", "penguinz0", "UCq6VFHwMzcMXbuKyG7SQYIg"],
    ["Jschlatt", "jschlatt", "UCzj25NxFjI5jJM8StIBOvPA"],
    ["Quackity", "Quackity", "UC_8NknAFiyhOUaZqHR3lq3Q"],
    ["Karl Jacobs", "Karl Jacobs", "UCn2kzGnWRl4jkrrvrIR4hIQ"],
    ["GeorgeNotFound", "GeorgeNotFound", "UCA2tt9GSU2sl8rAqjlLR3mQ"],
    ["Sapnap", "Sapnap", "UCqynl7rdtktKMQESdSBmE-g"],
    ["Skeppy", "Skeppy", "UCzMjRlKVO9XIqH_crIFpi6w"],
    ["Technoblade", "Technoblade", "UCFAiFyGs6oDiF1Nf-rRJpZA"],
    ["Philza", "PhILzA", "UC24VnbJlcjUkGoRMfmGiXgQ"],
    ["Valkyrae", "Valkyrae", "UCWxlUwW9BgGISaakjGM37aw"],
    ["Disguised Toast", "Disguised Toast", "UCUT8RoNBTJvwW1iErP6-b-A"],
    ["Sykkuno", "Sykkuno", "UCRAEUAmW9kletIzOxhpLRFw"],
    ["LilyPichu", "LilyPichu", "UCvWU1K29wCZ8j1NsXsRrKnA"],
    ["Daz Games", "Daz Games", "UCDBCCMlFD-hArPbWv38FINA"],
    ["Deestroying", "Deestroying", "UC4mLlRa_dezwvytudo9s1sw"],
    ["Cristiano Ronaldo", "UR · Cristiano", "UCtxD0x6AuNNqdXO9Wp5GHew"],
    ["Matt Stonie", "MattStonie", "UCd1fLoVFooPeWqCEYVUJZqg"],
    ["BeardMeatsFood", "BeardMeatsFood", "UCc9CjaAjsMMvaSghZB7-Kog"],
    ["Joshua Weissman", "Joshua Weissman", "UChBEbMKI1eCcejTtmI32UEw"],
    ["Binging with Babish", "Binging with Babish", "UCJHA_jMfCvEnv-3kRjTCQXw"],
    ["Gordon Ramsay", "Gordon Ramsay", "UCIEv3lZ_tNXHzL3ox-_uUGQ"],
    ["Adam Ragusea", "Adam Ragusea", "UC9_p50tH3WmMslWRWKnM7dQ"],
    ["Ethan Chlebowski", "Ethan Chlebowski", "UCDq5v10l4wkV5-ZBIJJFbzQ"],
    ["Jamie Oliver", "Jamie Oliver", "UCpSgg_ECBj25s9moCDfSTsA"],
    ["Nigel Ng", "mrnigelng", "UCVjlpEjEY9GpksqbEesJnNA"],
    ["FutureCanoe", "FutureCanoe", "UCF3jMqkgvFRb6KBbSfsFFtQ"],
    ["French Guy Cooking", "Alex", "UCPzFLpOblZEaIx2lpym1l1A"],
    ["Beryl Shereshewsky", "Beryl Shereshewsky", "UCbPHHOiOY_tA9BSytK0jDYw"],
    ["Ed Sheeran", "Ed Sheeran", "UC0C-w0YjGpqDXGB8IHb662A"],
    ["Taylor Swift", "Taylor Swift", "UCqECaJ8Gagnn7YCbPEzWH6g"],
    ["Billie Eilish", "Billie Eilish", "UCiGm_E4ZwYSHV3bcW1pnSeQ"],
    ["Post Malone", "Post Malone", "UCeLHszkByNZtPKcaVXOCOQQ"],
    ["The Weeknd", "The Weeknd", "UC0WP5P-ufpRfjbNrmOWwLBQ"],
    ["Bruno Mars", "Bruno Mars", "UCoUM-UJ7rirJYP8CQ0EIaHA"],
    ["Katy Perry", "Katy Perry", "UCYvmuw-JtVrTZQ-7Y4kd63Q"],
    ["Coldplay", "Coldplay", "UCDPM_n1atn2ijUwHd0NNRQw"],
    ["Imagine Dragons", "Imagine Dragons", "UCT9zcQNlyht7fRlcjmflRSA"],
    ["Maroon 5", "Maroon 5", "UCBVjMGOIkavEAhyqpxJ73Dw"],
    ["Linkin Park", "Linkin Park", "UCZU9T1ceaOgwfLRq7OKFU4Q"],
    ["Alan Walker", "Alan Walker", "UCJrOtniJ0-NWz37R30urifQ"],
    ["Marshmello", "Marshmello", "UCEdvpU2pFRCVqU6yIPyTpMQ"],
    ["Davie504", "Davie504", "UCgFvT6pUq9HLOvKBYERzXSQ"],
    ["TwoSetViolin", "TwoSetViolin", "UCAzKFALPuF_EPe-AEI0WFFw"],
    ["The Piano Guys", "The Piano Guys", "UCmKurapML4BF9Bjtj4RbvXw"],
    ["Lindsey Stirling", "Lindsey Stirling", "UCyC_4jvPzLiSkJkLIkA7B8g"],
    ["Eminem", "EminemMusic", "UCfM3zsQsOnfWNUppiycmBuw"],
    ["Adele", "Adele", "UCsRM0YB_dabtEPGPTKo-gcw"],
    ["Drew Binsky", "Drew Binsky", "UC0Ize0RLIbGdH5x4wI45G-A"],
    ["Kara and Nate", "Kara and Nate", "UC4ijq8Cg-8zQKx8OH12dUSw"],
    ["Yes Theory", "Yes Theory", "UCvK4bOhULCpmLabd2pDMtnA"],
    ["Mark Wiens", "Mark Wiens", "UCyEd6QBSgat5kkC6svyjudA"],
    ["Bald and Bankrupt", "bald and bankrupt", "UCxDZs_ltFFvn0FDHT6kmoXA"],
    ["Sailing La Vagabonde", "Sailing La Vagabonde", "UCZdQjaSoLjIzFnWsDQOv4ww"],
    ["Jeff Nippard", "Jeff Nippard", "UC68TLK0mAEzUyHx5x5k-S1Q"],
    ["Athlean-X", "ATHLEAN-X", "UCe0TLA0EsQbE-MjuHXevj2A"],
    ["Mike Thurston", "Mike Thurston", "UCzGLDaTu81nJDtWK10MniGg"],
    ["Sam Sulek", "Sam Sulek", "UCAuk798iHprjTtwlClkFxMA"],
    ["LeanBeefPatty", "LeanBeefPatty", "UCxTclqPDlFzC6yMVtWYm_DA"],
    ["Noel Deyzel", "Noel Deyzel", "UCMp-0bU-PA7BNNR-zIvEydA"],
    ["Dr. Mike Israetel", "Renaissance Periodization", "UCfQgsKhHjSyRLOp9mnffqVg"],
    ["Graham Stephan", "Graham Stephan", "UCV6KDgJskWaEckne5aPA0aQ"],
    ["Andrei Jikh", "Andrei Jikh", "UCGy7SkBjcIAgTiwkXEtPnYg"],
    ["Alex Hormozi", "Alex Hormozi", "UCUyDOdBWhC1MCxEjC46d-zw"],
    ["The Plain Bagel", "The Plain Bagel", "UCFCEuCsyWP0YkP3CZ3Mr01Q"],
    ["Minority Mindset", "Minority Mindset", "UCT3EznhW_CNFcfOlyDNTLLw"],
    ["Caleb Hammer", "Caleb Hammer", "UCLe_q9axMaeTbjN0hy1Z9xA"],
    ["Manny Khoshbin", "Manny Khoshbin", "UCJmo2vO5Fsj8xKGcoCmBJvg"],
    ["Patrick Boyle", "Patrick Boyle", "UCOIi9OLSpXRsX-wp2u26fsA"],
    ["Doug DeMuro", "Doug DeMuro", "UCsqjHFMB_JYTaEnf_vmTNqg"],
    ["TheStraightPipes", "TheStraightPipes", "UC86SBFIAgnYL3ll2ZDgmsuA"],
    ["Supercar Blondie", "Supercar Blondie", "UCKSVUHI9rbbkXhvAXK-2uxA"],
    ["Shmee150", "Shmee150", "UCIRgR4iANHI2taJdz8hjwLw"],
    ["carwow", "carwow", "UCUhFaUpnq31m6TNX2VKVSVA"],
    ["WhistlinDiesel", "WhistlinDiesel", "UCdqp0KK_Io7TwK5cJMBvB0Q"],
    ["Mighty Car Mods", "Mighty Car Mods", "UCgJRL30YS6XFxq9Ga8W2J3A"],
    ["Tavarish", "Tavarish", "UCvAhDxNNUDhi78tMXVGBUaQ"],
    ["Donut", "Donut", "UCL6JmiMXKoXS6bpP1D3bk8g"],
    ["VINwiki", "VINwiki", "UCefl-5pmhZmljwZTE2KrcdA"],
    ["Blippi", "Blippi - Educational Videos for Kids", "UC5PYHgAzJ1wLEidB58SK6Xw"],
    ["Ms Rachel", "Ms Rachel - Toddler Learning Videos", "UCG2CL6EUjG8TVT1Tpl9nJdg"],
    ["Super Simple Songs", "Super Simple Songs - Kids Songs", "UCLsooMJoIpl_7ux2jvdPB-Q"],
    ["Pinkfong", "Baby Shark - Pinkfong Kids’ Songs & Stories", "UCcdwLMPsaU2ezNSJU1nFoBQ"],
    ["A for Adley", "A for Adley - Learning & Fun", "UCBJuxfqZuiibvcwSc8ViGsQ"],
    ["Dave and Ava", "Dave and Ava - Nursery Rhymes and Baby Songs", "UC6zhI71atP7YLoZyIyCIGNw"],
    ["ChuChu TV", "ChuChu TV Nursery Rhymes & Kids Songs", "UCBnZ16ahKA2DZ_T5W0FPUXg"],
    ["Norris Nuts", "The Norris Nuts", "UCYd0us2OtW4d4-1cfpT2ktw"],
    ["Ninja Kidz", "Ninja Kidz TV", "UCpZ88DWlKW0H_AYDaUZptcw"],
    ["Royalty Family", "royaltyfamily", "UCGvq3TOhgxfCLAumH-RVeqg"],
    ["BriannaPlayz", "BriannaPlayz", "UCAtWPQw_rUROGGjEPSFboIA"],
    ["CookieSwirlC", "CookieSwirlC", "UCelMeixAOTs2OQAAi9wU8-g"],
    ["Art for Kids Hub", "Art for Kids Hub", "UC5XMF3Inoi8R9nSI8ChOsdQ"],
    ["Proko", "Proko", "UClM2LuQ1q5WEc23462tQzBg"],
    ["Bob Ross", "Bob Ross", "UCj-4HEigYQqGabEy9wNwL1Q"],
    ["Dad, how do I?", "Dad, how do I?", "UCNepEAWZH0TBu7dkxIbluDw"],
    ["I Like To Make Stuff", "I Like To Make Stuff", "UC6x7GwJxuoABSosgVXDYtTw"],
    ["Blacktail Studio", "Blacktail Studio", "UC6I0KzAD7uFTL1qzxyunkvA"],
    ["Home RenoVision DIY", "Home RenoVision DIY", "UCnorhjQR4zJkT7AVNhu395Q"],
    ["MrMobile", "MrMobile [Michael Fisher]", "UCSOpcUkE-is7u7c4AkLgqTw"],
    ["JS Mastery", "JS Mastery", "UCmXmlB4-HJytD7wek0Uo97A"],
    ["ExplainingComputers", "ExplainingComputers", "UCbiGcwDWZjz05njNPrJU7jA"],
    ["Learn Linux TV", "Learn Linux TV", "UCxQKHvKbmSzGMvUrVtJYnUA"],
    ["Jeff Geerling", "Jeff Geerling", "UCR-DXc1voovS8nhAvccRZhg"],
    ["Dani", "Dani", "UCIabPXjvT5BVTxRDPCBBOOQ"],
    ["freeCodeCamp.org", "freeCodeCamp.org", "UC8butISFwT-Wl7EV0hUK0BQ"],
    ["Programming with Mosh", "Programming with Mosh", "UCWv7vMbMWH4-V0ZXdmDpPBA"],
    ["Bro Code", "Bro Code", "UC4SVo0Ue36XCfOyb5Lh1viQ"],
    ["John Hammond", "John Hammond", "UCVeW9qkBjo3zosnqUbG7CFw"],
    ["Brackeys", "Brackeys", "UCYbK_tjZ2OrIZFBvU6CCMiA"],
    ["The Coding Train", "The Coding Train", "UCvjgXvBlbQiydffZU7m1_aw"],
    ["Corey Schafer", "Corey Schafer", "UCCezIgC97PvUuR4_gbFUs5g"],
    ["The Organic Chemistry Tutor", "The Organic Chemistry Tutor", "UCEWpbFLzoYGPfuWUMFPSaoA"],
    ["Psych2Go", "Psych2Go", "UCkJEpR7JmS36tajD34Gp4VA"],
    ["Institute of Human Anatomy", "Institute of Human Anatomy", "UCgBg0aacyJnw4qUnb1FlfEQ"],
    ["JCS - Criminal Psychology", "JCS - Criminal Psychology", "UCYwVxWpjeKFWwu8TML-Te9A"],
    ["Casual Geographic", "Casual Geographic", "UC5Yo88QF-chdugJbAnB2tUw"],
    ["mathantics", "mathantics", "UCBuMwlP7kHkNxdPAqtFSJTw"],
    ["Philosophy Tube", "Philosophy Tube", "UC2PA-AKmVpU6NKCGtZq_rKQ"],
    ["Because Science", "Because Science", "UCvG04Y09q0HExnIjdgaqcDQ"],
    ["Mystery Science", "Mystery Science", "UCPRCRM3JKm3sw55lB_427qg"],
    ["Yorkshire Fossils", "Yorkshire Fossils", "UCKkx8fZ4a4bLdx-WLSDcBWA"],
    ["Sick Science!", "Sick Science!", "UCDom90xOqP4avehFjSJO6NA"],
    ["Practical Engineering", "Practical Engineering", "UCMOqf8ab-42UUQIdVoKwjlQ"],
    ["The Engineering Mindset", "The Engineering Mindset", "UCk0fGHsCEzGig-rSzkfCjMw"],
    ["Engineering Explained", "Engineering Explained", "UClqhvGmHcvWL9w3R48t9QXQ"],
    ["Geography Now", "Geography Now", "UCmmPgObSUPw1HL2lq6H4ffA"],
    ["Epic History", "Epic History", "UCvPXiKxH-eH9xq-80vpgmKQ"],
    ["LegalEagle", "LegalEagle", "UCpa-Zb0ZcQjTCPP1Dx_1M8Q"],
    ["Law By Mike", "Law By Mike", "UCKmmERguliWTynG9OIoDhDw"],
    ["History Hit", "History Hit", "UCZwU2G-KVl-P-O-B35chZOQ"],
    ["Butterfly Spanish", "Butterfly Spanish", "UC9yudInUYzMh9H4gJs4DrHg"],
    ["fayefilms", "fayefilms", "UCsJfDna-9xsG-NmM0kwgEkg"],
    ["Kazu Languages", "Kazu Languages", "UCQlOfsmvWrWDHdopzmoxi2A"],
    ["History Time", "History Time", "UCN9v4QG3AQEP3zuRvVs2dAg"],
    ["Geography By Geoff", "Geography By Geoff", "UC7-Z34pbJ0ZAOJRmUCEz0Cg"],
    ["ElectroBOOM", "ElectroBOOM", "UCJ0-OtVpF0wOKEqT2Z1HEtA"],
    ["English with Lucy", "English with Lucy", "UCz4tgANd4yy8Oe0iXCdSWfA"],
    ["Learn English With TV Series", "Learn English With TV Series", "UCKgpamMlm872zkGDcBJHYDg"],
    ["Learn English with Bob the Canadian", "Learn English with Bob the Canadian", "UCZJJTxA36ZPNTJ1WFIByaeA"],
    ["Not Just Bikes", "Not Just Bikes", "UC0intLFzLaudFG-xAvUEO-A"],
    ["Sam Webster", "Sam Webster", "UCMRHZcgwdSE_9wbwcP8aRJw"],
    ["Doctor Eye Health", "Doctor Eye Health", "UCSs2CvlyOKLYY4SbfehnKNQ"],
    ["Devon Rodriguez", "Devon Rodriguez", "UCO-KlzrUGhZACLpcBWfQ-2g"],
    ["Jazza", "Jazza", "UCHu2KNu6TtJ0p4hpSW7Yv7Q"],
    ["Cartooning Club How to Draw", "Cartooning Club How to Draw", "UC-biucJWhM8HwjsQ96uoIUw"],
    ["Draw So Cute", "Draw So Cute", "UC3dEvA1is6-0_yuei9iCdEw"],
    ["Epic Gardening", "Epic Gardening", "UCSbyncU597LMwb3HhnAI_4w"],
    ["Alec Steele", "Alec Steele", "UCWizIdwZdmr43zfxlCktmNw"],
    ["markcrilley", "markcrilley", "UCno-YPZ8BiLrN0Wbl8qICFA"],
    ["DrawingWiffWaffles", "DrawingWiffWaffles", "UCBARESDB1dvUXUHZwIVHUdw"],
    ["LavenderTowne", "LavenderTowne", "UCD4XIm3ZFhT72WjqhIXMN9w"],
    ["Origami with Jo Nakashima", "Origami with Jo Nakashima", "UC3ICcukYYeSn26KlCRnhOhA"],
    ["SamDoesArts", "SamDoesArts", "UCNNOvB507MRfny7Jcv8MmOw"],
    ["Marc Brunet", "Marc Brunet", "UCKtu_JtQCY0yryIy6zK4ZCg"],
    ["Garden Answer", "Garden Answer", "UC_kg1A_YPAa66hZWq7VPg7Q"],
    ["The Gardening Channel With James Prigioni", "The Gardening Channel With James Prigioni", "UC9V_-gqJsZNOy4v_HqbRz3w"],
    ["Foureyes Furniture", "Foureyes Furniture", "UC1V-DYqsaj764uBis9-UDug"],
    ["I Like Woodworking", "I Like Woodworking", "UCf4FdWfGUnV_kwIzOZY1rzQ"],
    ["Bourbon Moth Woodworking", "Bourbon Moth Woodworking", "UCQ_bmgSrYsQS0LboA_tZpEw"],
    ["Art with Flo", "Art with Flo", "UCVJ5hHQMXBiRwNv394EOj_w"],
    ["ColorByFeliks", "ColorByFeliks", "UCPRuDp5qn2_Q41sE-bfP4uA"],
    ["The Honest Carpenter", "The Honest Carpenter", "UCDLxnaDQzo8YolFqsBAHVLQ"],
    ["Next Level Gardening", "Next Level Gardening", "UCcJceGUaevGlP7s2xzL9akA"],
    ["The Home Improvements Channel UK", "The Home Improvements Channel UK", "UC31fP0RBm2CgkDWvyRyXvVA"],
    ["Paul Sellers", "Paul Sellers", "UCc3EpWncNq5QL0QhwUNQb7w"],
    ["Gabriel Iglesias", "Gabriel Iglesias", "UCUxc0iEpV8wZV4WLOui0RwQ"],
    ["Dry Bar Comedy", "Dry Bar Comedy", "UCvlVuntLjdURVD3b3Hx7kxw"],
    ["Josh Johnson", "Josh Johnson", "UCLuYADJ6hESLHX87JnsGbjA"],
    ["Don't Tell Comedy", "Don't Tell Comedy", "UC7MgijK9WL_EqCo1juUERwg"],
    ["Improv Everywhere", "Improv Everywhere", "UCTrtA2LyW7gie0o8hY4efXw"],
    ["Taylor Tomlinson", "Taylor Tomlinson", "UCYIEv9W7RmdpvFkHX7IEmyg"],
    ["Jessica Kirson", "Jessica Kirson", "UC7GkPVpg45VICZ2mRMCgZyw"],
    ["Max Amini", "Max Amini", "UCQTmZczX5kGRgaPIgpy6CyQ"],
    ["Shoot From The Hip", "Shoot From The Hip", "UC3JVlyuEqD9B7VaQp7FSkIQ"],
    ["Dan Rhodes", "Dan Rhodes", "UC6D1L2vxEAg_Vi0JSxMBDgA"],
    ["The Film Theorists", "The Film Theorists", "UC3sznuotAs2ohg_U__Jzj_Q"],
    ["CinemaSins", "CinemaSins", "UCYUQQgogVeQY8cMQamhHJcg"],
    ["CGMeetup", "CGMeetup", "UCrSvhrtUgpZT3EU0x1Zoy-w"],
    ["Kevin Parry", "Kevin Parry", "UCzgkpehSWuFTQx9E8NkBqzw"],
    ["Jeremy Jahns", "Jeremy Jahns", "UC7v3-2K1N84V67IF-WTRG-Q"],
    ["Jason Maher", "Jason Maher", "UCPN6irtK3KIT2xUdQYQmh5Q"],
    ["Cinema Therapy", "Cinema Therapy", "UCCYX4s1DCn51Hpf1peHS30Q"],
    ["Thomas Flight", "Thomas Flight", "UCUyvQV2JsICeLZP4c_h40kA"],
    ["GrandLineReview", "GrandLineReview", "UC2msEzmNU3Um7KF2EnXJBFA"],
    ["Scamboli Reviews", "Scamboli Reviews", "UCt_oFAUph4_8P3N_Xs-FGHg"],
    ["Oscar Owen Magic", "Oscar Owen Magic", "UCeeHYKSxJPk0Hv2v-LLTdmg"],
    ["52Kards", "52Kards", "UCIuScmttXWzLoXqs8kU3vWA"],
    ["EvanEraTV", "EvanEraTV", "UCWZZowzfDwihJ8VbQ3H8ivw"],
    ["Element Animation", "Element Animation", "UC0AE_22J0kAo30yjasaeFqw"],
    ["Kotte Animation", "Kotte Animation", "UCahRghBkidF24RvCXLL4ezA"],
    ["The Take", "The Take", "UCVjsbqKtxkLt7bal4NWRjJQ"],
    ["Comics Explained", "Comics Explained", "UCKxQmKgrkUv4S7P5w0pLayw"],
    ["Dropout", "Dropout", "UCPDXXXJj9nax0fr0Wfc048g"],
    ["CboysTV", "CboysTV", "UCBNnILlexKYtJu-EGUvq_iA"],
    ["Ireland Boys Productions", "Ireland Boys Productions", "UCxgDfpB3rBRPozm3zzaRXTQ"],
    ["Homeys", "Homeys", "UC-sCOiRQ_QyZK8XsSyiNCDw"],
    ["4WD 24-7", "4WD 24-7", "UCs-vWZu3t2ky3oImX83S_2Q"],
    ["KidTimeStoryTime", "KidTimeStoryTime", "UCEPsNDUhUm-7yZhUjQQNqwQ"],
    ["Chickie Story Time", "Chickie Story Time", "UCRZDBPl0rVHgZcDEb3jUlzw"],
    ["Bailey Sarian", "Bailey Sarian", "UCtNdVINwfYFTQEEZgMiQ8FA"],
    ["creative explained", "creative explained", "UC1gUkqb3oV__jVRY53lpZrg"],
    ["Let Me Explain Studios", "Let Me Explain Studios", "UCu6v4AdYxVH5fhfq9mi5llA"],
    ["Casually Explained", "Casually Explained", "UCr3cBLTYmIK9kY0F_OdFWFQ"],
    ["PJ Explained", "PJ Explained", "UCWkHlUiYLeRSIMP8yM7rxxg"],
    ["SCP Explained - Story & Animation", "SCP Explained - Story & Animation", "UC8JfkMtNAp44vmzdtnL4wow"],
    ["Great Art Explained", "Great Art Explained", "UCePDFpCr78_qmVtpoB1Axaw"],
    ["Mythology & Fiction Explained", "Mythology & Fiction Explained", "UCH4Bz5Swatl5iHSuCT_Hlxg"],
    ["Lindsay Ellis", "Lindsay Ellis", "UCG1h-Wqjtwz7uUANw6gazRw"],
    ["F.D Signifier", "F.D Signifier", "UCgi2u-lGY-2i2ubLsUr6FbQ"],
    ["Danielle Kirsty", "Danielle Kirsty", "UC7QBeubzVIOqFjUjd_gNEBQ"],
    ["Salem Tovar", "Salem Tovar", "UCA6EOsjlr2CpUX3IOGkg8VQ"],
    ["Tfue", "Tfue", "UC9lSZSYpDDE18hoFA7YlBpw"],
    ["Glitch", "Glitch", "UCicx_4RfqfiM07AXLv09Hww"],
    ["Foltyn", "Foltyn", "UCRkuUgtDAL4XSU5jB40J_wA"],
    ["MoreSidemen", "MoreSidemen", "UCh5mLn90vUaB1PbRRx_AiaA"],
    ["Smosh Games", "Smosh Games", "UCJ2ZDzMRgSrxmwphstrm8Ww"],
    ["SoupTimmy", "SoupTimmy", "UCpp1GoykvTBuPiZt3FiFHjg"],
    ["xNestorio", "xNestorio", "UCEuN0IauvXNTn6KhP9AVJVw"],
    ["Let's Game It Out", "Let's Game It Out", "UCto7D1L-MiRoOziCXK9uT5Q"],
    ["Poke", "Poke", "UC8qNcrcCOpYIsWWwkX9mDGQ"],
    ["FusionZGamer", "FusionZGamer", "UC5enhS5tdXhHNbj8s_kdBUw"],
    ["Carvs", "Carvs", "UCOVTTjN8BndrmcamYQ8MWxg"],
    ["GMHikaru", "GMHikaru", "UCweCc7bSMX5J4jEH7HFImng"],
    ["EazySpeezy", "EazySpeezy", "UCQSEAbOs6vsJfy7WN7iYaGQ"],
    ["Treyten", "Treyten", "UCk9xNdmgY8im4RDCops9YYw"],
    ["Laughability", "Laughability", "UCn4RkjqDN4UE0Uy3y1-K6_w"],
    ["Real Civil Engineer", "Real Civil Engineer", "UCeP4Yv3s4RvS0-6d9OInRMw"],
    ["TenZ", "TenZ", "UCckPYr9b_iVucz8ID1Q67sw"],
    ["DarkViperAU", "DarkViperAU", "UCV6mNrW8CrmWtcxWfQXy11g"],
    ["SuperHorrorBro", "SuperHorrorBro", "UChL4WU9YLlxXXNSwlzM1-7g"],
    ["Neebs Gaming", "Neebs Gaming", "UCiufyZv8iRPTafTw0D4CvnQ"],
    ["theScore esports", "theScore esports", "UCSCoziKHqjqbox3Fv3Pb4BA"],
    ["Summoning Salt", "Summoning Salt", "UCtUbO6rBht0daVIOGML3c8w"],
    ["Midmysticx", "Midmysticx", "UCqIAKkICjXadQ8ugo2Wm3Kw"],
    ["POiiSED", "POiiSED", "UCoUddkWzlmw1cExDMphmFkg"],
    ["iplusd VR", "iplusd VR", "UCNdtVmqxTbuxDCcc_KPKYjQ"],
    ["RkReddy", "RkReddy", "UCurtk6gwUZPnccBndhFPNMQ"],
    ["Legends of Avantris", "Legends of Avantris", "UCiER8p540j2SosO7OX7E0VA"],
    ["Chica", "Chica", "UCKfFviyQkZMTOIJpxfbESUg"],
    ["Nick DiGiovanni", "Nick DiGiovanni", "UCMyOj6fhvKFMjxUCp3b_3gA"],
    ["Amaury Guichon", "Amaury Guichon", "UC0fvGpDXi7sV2hbgD-O47yw"],
    ["chefkoudy", "chefkoudy", "UCDQ2HViwQh37NhOENDRsWKw"],
    ["Best Ever Food Review Show", "Best Ever Food Review Show", "UCcAd5Np7fO8SeejB1FVKcYw"],
    ["Sideserf Cake Studio", "Sideserf Cake Studio", "UChKQYI9z5rO_sdNjhwyyjSg"],
    ["The Icing Artist", "The Icing Artist", "UC500_29hTGKAj6GBmSoMiBw"],
    ["How To Cake It", "How To Cake It", "UCvM1hVcRJmVWDtATYarC0KA"],
    ["Cowboy Kent Rollins", "Cowboy Kent Rollins", "UClrMJRlvoyoWsVlB-7c61PQ"],
    ["TheReportOfTheWeek", "TheReportOfTheWeek", "UCeR0n8d3ShTn_yrMhpwyE1Q"],
    ["BBQ Pit Boys", "BBQ Pit Boys", "UCjrL1ugI6xGqQ7VEyV6aRAg"],
    ["Souped Up Recipes", "Souped Up Recipes", "UC3HjB3X8jeENm46HCkI0Inw"],
    ["Gaz Oakley", "Gaz Oakley", "UCF-ACPYNN0oXD4ihS5mbbmw"],
    ["fromscratchbaker", "fromscratchbaker", "UCempXys9JzA6dZuv5eW_gkg"],
    ["Star Freestyle", "Star Freestyle", "UCwwgI0AzG5Y2lU-C8LiKP2A"],
    ["javifreestyle", "javifreestyle", "UCDH0QdbNAODoidTx502EDtg"],
    ["Parkour Jay", "Parkour Jay", "UCUfSL117ACx3a23Urysd7nw"],
    ["Elizabeth Swims", "Elizabeth Swims", "UCGN_T2pzp_3rMBKvkfxEPxQ"],
    ["Grant Horvat Golf", "Grant Horvat Golf", "UCgUueMmSpcl-aCTt5CuCKQw"],
    ["Adam Bobrow", "Adam Bobrow", "UCxccMOwsnVQEqmOU94MZi7g"],
    ["Get Handles Basketball", "Get Handles Basketball", "UC5dQbtRQ0Wjux7JKtDjFJTw"],
    ["The Baseball Bat Bros", "The Baseball Bat Bros", "UCUC_sJGtV-oKdTw1s3oazwQ"],
    ["Ian Hietala", "Ian Hietala", "UC_bpH3zWmOwOg_kAjemBfoA"],
    ["Skills N' Talents", "Skills N' Talents (swimming)", "UC8wwEsUeTG9cpzvWT5Dsdqw"],
    ["That's why MMA!", "That's why MMA!", "UC3MKthObYINWXgPuNbjpsmQ"],
    ["v7skills", "v7skills", "UCAhmzTwC-8xoxL8-czI9pgw"],
    ["Titans Volleyball", "Titans Volleyball", "UC9JRoxMP1Pu4-JthpKXAOjA"],
    ["DALLMYD", "DALLMYD", "UCI4fHQkguBNW3SwTqmehzjw"],
    ["Dale Philip", "Dale Philip", "UCKygRpISlqs5TufcT3JtRng"],
    ["Simon Wilson", "Simon Wilson", "UCQCrKxBj5Id79syQEsY2Qxg"],
    ["Rick Steves' Europe", "Rick Steves' Europe", "UCchgIh8Tc4sTmBfnMQ5pDdg"],
    ["TPMvids", "TPMvids", "UCMddDi4iCT8Rz8L0JL-bH7Q"],
    ["JoJo's World", "JoJo's World", "UCkUZ2zbi-NvTM2fLKC8xeEA"],
    ["Trent The Traveler", "Trent The Traveler", "UCLGOiIudM7bGHXM652Pat7w"],
    ["Nikki Delventhal", "Nikki Delventhal", "UC0Xuyhv0xzZVYqkd_2oEh9A"],
    ["Travel with Luke Damant", "Travel with Luke Damant", "UCWm__g4cPmX-umorqM8VfWw"],
    ["The Coaster Scoop", "The Coaster Scoop", "UCkG0AoxB737SJBts60NHGTA"],
    ["Sam Pilgrim", "Sam Pilgrim", "UC-WMwOzgFdvvGVLB1EZ-n-w"],
    ["OlaBMX", "OlaBMX", "UCoG5VuowRwSJHGD-HBl4l6w"],
    ["Billy Perry", "Billy Perry", "UCWhMeA7TdkaClRf2jlkcBgg"],
    ["The Deegans", "The Deegans", "UCYkwcqwLUXZu3aJ7VO5VONg"],
    ["Ryan Purvis", "Ryan Purvis", "UCxuSSoI7CwHqCnP1h5cJXDw"],
    ["Matt Jones", "Matt Jones", "UCXEuQ_O6BUWwhVhcMyXNHgg"],
    ["Mark Matthews", "Mark Matthews", "UCExjRfRiJNyYaQ1UIK3yzLQ"],
    ["Adam Ondra", "Adam Ondra", "UC8eNyF9eYwgr_K-Nl4gSHWw"],
    ["Forrest's Auto Reviews", "Forrest's Auto Reviews", "UCJla13cU_l6Itg8yEtOiAqQ"],
    ["Mentour Pilot", "Mentour Pilot", "UCwpHKudUkP5tNgmMdexB3ow"],
    ["74 Gear", "74 Gear", "UCovVc-qqwYp8oqwO3Sdzx7w"],
    ["PeterSripol", "PeterSripol", "UC7yF9tV4xWEMZkel7q8La_w"],
    ["FliteTest", "FliteTest", "UC9zTuyWffK9ckEz1216noAw"],
    ["Ramy RC", "Ramy RC", "UCaLqj-d_p8iuUfda5398igA"],
    ["CoasterFan2105", "CoasterFan2105", "UCXOPfBqPphU15a6mpW7hwVw"],
    ["Jay Kujan", "Jay Kujan", "UC2s2wY09ZeSqc_w3R89KEnQ"],
    ["Chloe Ting", "Chloe Ting", "UCCgLoMYIyP0U56dEhEL1wXQ"],
    ["Pamela Reif", "Pamela Reif", "UChVRfsT_ASBZk10o0An7Ucg"],
    ["growwithjo", "growwithjo", "UCZUUZFex6AaIU4QTopFudYA"],
    ["The Fitness Marshall", "The Fitness Marshall", "UCyqR7WkL8i1b6xtSssDmW9w"],
    ["Lilly Sabri", "Lilly Sabri", "UCTsM1dSAiXqiV5oZjuNw_Bg"],
    ["Move With Nicole", "Move With Nicole", "UCEbbyBuyQiHpKiOMj9GFhVw"],
    ["Hybrid Calisthenics", "Hybrid Calisthenics", "UCeJFgNahi--FKs0oJyeRDEw"],
    ["Calisthenicmovement", "Calisthenicmovement", "UCZIIRX8rkNjVpP-oLMHpeDw"],
    ["Yoga with Kassandra", "Yoga with Kassandra", "UCX32D3gKXENrhOXdZjWWtMA"],
    ["Heather Robertson", "Heather Robertson", "UCOpsZxrmeDARilha1uq4slA"],
    ["Active Self Protection", "Active Self Protection", "UCsE_m2z1NrvF2ImeNWh84mw"],
    ["Jesse Enkamp", "Jesse Enkamp", "UCRIeMHsEdzA9RroG19kXdYg"],
    ["Tom Merrick", "Tom Merrick", "UCU0DZhN-8KFLYO6beSaYljg"],
    ["Yoga With Bird", "Yoga With Bird", "UCxYVPua6HC46HzgT8IIn3vg"],
    ["HealthNut Nutrition", "HealthNut Nutrition", "UCZB32syI0FFtThd6xkPTRrg"],
    ["Humphrey Yang", "Humphrey Yang", "UCFBpVaKCC0ajGps1vf0AgBg"],
    ["Chris Sain", "Chris Sain", "UCrTFPf6rq5OUSWb7ILW9trg"],
    ["New Money", "New Money", "UCvSXMi2LebwJEM1s4bz5IBA"],
    ["Simon's Cat", "Simon's Cat", "UCH6vXjt-BA7QHl0KnfL-7RQ"],
    ["Rocky Kanaka", "Rocky Kanaka", "UCGisihUQxb3_gE7Qzffyp4g"],
    ["Odd Animal Specimens", "Odd Animal Specimens", "UCSz8X-JAmenxLH-uXlgVaCg"],
    ["Girl With The Dogs", "Girl With The Dogs", "UCUFnGWHIQvybwmR7XDh7-9A"],
    ["Snake Discovery", "Snake Discovery", "UCnIrLy19cFV50Eai8Xj-ArA"],
    ["The Urban Rescue Ranch", "The Urban Rescue Ranch", "UCv3mh2P-q3UCtR9-2q8B-ZA"],
    ["American Standard Dog Training", "American Standard Dog Training", "UCsNwY5081s0_yMizGdflaHQ"],
    ["Jacob Feder", "Jacob Feder", "UCmHktdcPGlSJ9KF2ANAwV2g"],
    ["The Reptile Zoo", "The Reptile Zoo", "UC9xKFanu1cSMDruKEHTPjhw"],
    ["Lindsay Nikole", "Lindsay Nikole", "UCrc2iv2-G1FZ3VscM3zu2jg"],
    ["Bondi Vet", "Bondi Vet", "UCRnSnAq44St3dzNdgPpfChA"],
    ["McCann Dog Training", "McCann Dog Training", "UC5QwYlOxcT1higtcJVGzCCg"],
    ["WeRateDogs", "WeRateDogs", "UC5JWr3uyRSVcoUSk41-qkSw"],
    ["Clint's Reptiles", "Clint's Reptiles", "UCH18915fTE6yZzKrqdea8RQ"],
    ["Paul Cuffaro", "Paul Cuffaro", "UCKFtfFitaK83yBc0rlg9m1A"],
    ["Will Atherton Canine Training", "Will Atherton Canine Training", "UC6z0E8nSfCvelwA3bon_phg"],
    ["Robert E Fuller", "Robert E Fuller", "UCU0LJ9et5Tb3m7COFzShgLg"],
    ["Lofi Girl", "Lofi Girl", "UCSJ4gkVC6NrvII8umztf0Ow"],
    ["Cheryl Porter Vocal Coach", "Cheryl Porter Vocal Coach", "UCiuFR-m7cy1GW-JMMYBd1TQ"],
    ["Emilio Piano", "Emilio Piano", "UCUIYsJ5R7_1uGB7V8-qoT7g"],
    ["Karolina Protsenko - Violin Music", "Karolina Protsenko - Violin Music", "UC1KsyVFMu6Aq5x235IoalZQ"],
    ["One Voice Children's Choir", "One Voice Children's Choir", "UCRa07c47CSfHHC7DbXMgbuQ"],
    ["Marty Music", "Marty Music", "UCmnlTWVJysjWPFiZhQ5uudg"],
    ["Sheet Music Boss", "Sheet Music Boss", "UCzTR9iSH-TFC4-ocDS_ll4A"],
    ["Andy Guitar", "Andy Guitar", "UC9cvVvlvr-qBssphm1EdYGQ"],
    ["JustinGuitar", "JustinGuitar", "UCBNkm8o5LiEVLxO8w0p2sfQ"],
    ["The Charismatic Voice", "The Charismatic Voice", "UCK5G-rUDSKKUXeMkrL7Bs1w"],
    ["VoicePlay", "VoicePlay", "UCFA0Hqio3RdsQU-cQrrn9ag"],
    ["David Bennett", "David Bennett", "UCz2iUx-Imr6HgDC3zAFpjOw"],
    ["Drum Beats Online", "Drum Beats Online", "UChPVoBpjfJngjoKjxrwGSTw"],
    ["Beth Roars", "Beth Roars", "UCnuvocMQ6Tr31nIDiNX7qTw"],
    ["Tristan Paredes", "Tristan Paredes", "UCi4_eFlo3rvZokGUXB_WoLQ"],
    ["NikkieTutorials", "NikkieTutorials", "UCzTKskwIc_-a0cGvCXA848Q"],
    ["Simply Nailogical", "Simply Nailogical", "UCGCVyTWogzQ4D170BLy2Arw"],
    ["Pablo Cimadevila", "Pablo Cimadevila", "UCprE-A6kxxldJTDvkW1L0jg"],
    ["Wayne Goss", "Wayne Goss", "UCCvoAe__WFYMNAEN-C-CtYA"],
    ["Nail Career Education", "Nail Career Education", "UCTldDNXS4GeChcmwm55mXYQ"],
    ["Steven Richter", "Steven Richter", "UCq67A47sBJLY-KtRjjExdfw"],
    ["STEEZY", "STEEZY", "UCh9o08eUSNWTacXJqTTtbXA"],
    ["Florian Gadsby", "Florian Gadsby", "UCqZL_f4Jp8yHnv2KNvcsWeg"],
    ["RESK 12", "RESK 12", "UC6AhVv_zAitFu9FacGt_zrw"],
    ["Alexandra Anele", "Alexandra Anele", "UCzlgsdcnqJq8BDWY7bqWUmA"],
    ["2BGlass", "2BGlass", "UCzSjf9G86xDZY7Jq4fI1e5w"],
    ["Justine Leconte", "Justine Leconte officiel", "UChxkFSjTE7nLCHsDk8_pRhg"],
    ["Karcocha Street Art", "Karcocha Street Art", "UCRCGdzlwbHs3a1ShgUwRr7Q"],
    ["Erin Parsons Makeup", "Erin Parsons Makeup", "UCzViyYYoAyeH0O1zySGdJTg"],
    ["dear peachie", "dear peachie", "UC_z-ddsQOcGupaINaXOh54g"],
    ["Christen Dominique", "Christen Dominique", "UCXTAdFsBmxNK3_c8MUvSviQ"],
    ["Toys and Colors", "Toys and Colors", "UCgFXm4TI8htWmCyJ6cVPG_A"],
    ["Genevieve's Playhouse", "Genevieve's Playhouse - Learning Videos for Kids", "UCK5Q72Uyo73uRPk8PmM2A3w"],
    ["LooLoo Kids", "LooLoo Kids - Nursery Rhymes and Children's Songs", "UC4NALVCmcmL5ntpV0thoH6w"],
    ["Little Baby Bum", "Little Baby Bum - Nursery Rhymes & Kids Songs", "UCKAqou7V9FAWXpZd9xtOg3Q"],
    ["TD BRICKS", "TD BRICKS", "UCUU3GdGuQshZFRGnxAPBf_w"],
    ["Brick Experiment Channel", "Brick Experiment Channel", "UClsFdM0HzTdF1JYoraQ0aUw"],
    ["Family Fun Pack", "Family Fun Pack", "UCvthuVsurPaVz2a7_4LepGg"],
    ["KLT", "KLT", "UC7EFWpvc1wYuUwrtZ_BLi9A"],
    ["Meekah", "Meekah - Educational Videos for Kids", "UCx3RchaoRFpDpB60x7xRREw"],
    ["Tic Tac Toy", "Tic Tac Toy", "UC8MR0wSTbzs5Yo7DgP04P-w"],
    ["Amelia, Avelina and Akim", "Amelia, Avelina & Akim", "UCsB-1d8mS9zhHIje_sGTpXA"],
    ["MasterBuilders", "MasterBuilders", "UC6889KWo5GDEqcYaym1lq9g"],
    ["ellieV", "ellieV", "UCENdAUC6K56fiTORZBTqt8A"],
    ["T-Rex Ranch", "T-Rex Ranch - Dinosaurs For Kids", "UCJykHJfN9FHtf79IgYE00zg"],
    ["Sideprojects", "Sideprojects", "UC3Wn3dABlgESm8Bzn8Vamgg"],
    ["Math with Mr. J", "Math with Mr. J", "UCY-ywrKyfsSFF1tILNH1pNA"],
    ["TheWarOwl", "TheWarOwl", "UCpFcHE36IoySjYj1Rytxyog"],
    ["Lomby", "Lomby", "UC55hfbAmdm7dt-mzYhITmwQ"],
    ["disruptive builds", "disruptive builds", "UCKtNUU-IsMgwU7QU2wOm8mA"],
    ["BBlocks", "BBlocks", "UCN-IThhgJxrO07kNEqLnpRw"],
    ["Tomato - Fortnite", "Tomato - Fortnite", "UC3yHtryql8S7y2jukpFsZSg"],
    ["Coding with Lewis", "Coding with Lewis", "UCWI-ohtRu8eEeDj93hmUsUQ"],
    ["Rainbow Plant Life", "Rainbow Plant Life", "UCDbZvuDA_tZ6XP5wKKFuemQ"],
    ["WILDERNESS COOKING", "WILDERNESS COOKING", "UCj4KP216972cPp2w_BAHy8g"],
    ["Cooking with Kian", "Cooking with Kian", "UCZnEb05GaAdBbMv4XjBZbaw"],
    ["Emil Abrahamsson", "Emil Abrahamsson", "UCqiKFGkSZwrbMSfkkd2CQGg"],
    ["Primitive Survival Tool", "Primitive Survival Tool", "UC6vasuRFx3t3NTISG6iwUeA"],
    ["Dodo Kids", "Dodo Kids", "UCofXFskZSRZV7ehHPhOlfiA"],
    ["AustrianBrickFan", "AustrianBrickFan", "UCuk26DMu7ewAkC-ntx7esiA"],
    ["A Million Card Tricks", "A Million Card Tricks", "UC4pBD8lfNzOmAIK9vdaPEgw"],
    ["AppleTrack", "AppleTrack", "UC2VrA-oteANZQ07TquwBvAQ"],
    ["Bitwit", "Bitwit", "UCftcLVz-jtPXoH3cWUUDwYw"],
    ["Brandon Butch", "Brandon Butch", "UCpZy-Hfqcxf-R7nQzlv9Bvw"],
    ["Daniel Schiffer", "Daniel Schiffer", "UCwjZLzqHYImv4oCJQcZ8Hig"],
    ["Danny Winget", "Danny Winget", "UCGq7ov9-Xk9fkeQjeeXElkQ"],
    ["der8auer EN", "der8auer EN", "UCGsaijjOJshS2_ZmMNZgS-g"],
    ["Film Riot", "Film Riot", "UC6P24bhhCmMPOcujA9PKPTA"],
    ["Flossy Carter", "Flossy Carter", "UCFfCqe7b9YiDk2ZiAG8UIGA"],
    ["Hardware Unboxed", "Hardware Unboxed", "UCI8iQa1hv7oV_Z8D35vVuSg"],
    ["Hugh Jeffreys", "Hugh Jeffreys", "UCQDhxkSxZA6lxdeXE19aoRA"],
    ["iDeviceHelp", "iDeviceHelp", "UCgHj7p79mwLmlg01mgAGzVg"],
    ["Irene Rudnyk", "Irene Rudnyk", "UCkuqaHz3WWM2oUgFh3H9q9w"],
    ["Jessica Kobeissi", "Jessica Kobeissi", "UCvs_Clo5c1u2hXwv0zEG6rw"],
    ["Kraig Adams", "Kraig Adams", "UCpnuadQ_w3r6f4Q_NRlqd-w"],
    ["Luke Miani", "Luke Miani", "UC3c8H4Tlnm5M6pXsVMGnmNg"],
    ["Mango Street", "Mango Street", "UC5bp5_6h-ZxkBz6S_33ZUVg"],
    ["Matti Haapoja", "Matti Haapoja", "UCbvIIQc5Jo9-jIXnkPe03oA"],
    ["Michael MJD", "Michael MJD", "UCS-WzPVpAAli-1IfEG2lN8A"],
    ["Paul Hardware", "Paul Hardware", "UCvWWf-LYjaujE50iYai8WgQ"],
    ["PhoneBuff", "PhoneBuff", "UChYU73igK5wQhWAXPh3X8PA"],
    ["Potato Jet", "Potato Jet", "UCNJe8uQhM2G4jJFRWiM89Wg"],
    ["RocketJump", "RocketJump", "UCDsO-0Yo5zpJk575nKXgMVA"],
    ["sakitech", "sakitech", "UCKlOmM_eB0nzTNiDFZibSSA"],
    ["Techquickie", "Techquickie", "UC0vBXGSyV14uvJ4hECDOl0Q"],
    ["The Tech Chap", "The Tech Chap", "UCzlXf-yUIaOpOjEjPrOO9TA"],
    ["Tim Schofield", "Tim Schofield", "UCphsrHSuMmuqxam2EGlbJNw"],
    ["Tony & Chelsea Northrup", "Tony & Chelsea Northrup", "UCDkJEEIifDzR_2K2p9tnwYQ"],
    ["Video Copilot", "Video Copilot", "UCWp2Kj8aD9XlCGiIZzwHciw"],
    ["zollotech", "zollotech", "UCiQMYozSSTkJ2twtZM1bG9w"],
    ["LGR", "LGR", "UCLx053rWZxCiYWsBETgdKrQ"],
    ["Ali-A", "Ali-A", "UCYVinkwSX7szARULgYpvhLw"],
    ["awesamdude", "awesamdude", "UCCeYcY6p10EsZVdQTrr_WSw"],
    ["BasicallyIDoWrk", "BasicallyIDoWrk", "UCbgtuRStKI_5ACSjubSTUPA"],
    ["CallMeCarson", "CallMeCarson", "UCQMjMW-9PhWoH6TWwmnVWvA"],
    ["Captain Puffy", "Captain Puffy", "UCIjeURQHxjzFcRP6031BSDg"],
    ["CaRtOoNz", "CaRtOoNz", "UCdQWs2nw6w77Rw0t-37a4OA"],
    ["Drift0r", "Drift0r", "UCk8cNb10L5rmV9xB13ADCWA"],
    ["Hannahxxrose", "Hannahxxrose", "UCHebHqofQfTEtLKmDM-pbmA"],
    ["jackfrags", "jackfrags", "UCw7FkXsC00lH2v2yB5LQoYA"],
    ["JoeHills", "joehills", "UC73dO-0f0MK0dXG3rY0cKrA"],
    ["jschlattLIVE", "jschlattLIVE", "UC2mP7il3YV7TxM_3m6U0bwA"],
    ["Kryoz", "Kryoz", "UCi-QR0jFereBXjU9SBxcdeg"],
    ["LevelCap", "levelcap", "UClMXf2oP5UiW_V4dwHxY0Mg"],
    ["Loserfruit", "Loserfruit", "UCIOrUVVyfoWnmcwG6IwCULQ"],
    ["MythicalSausage", "MythicalSausage", "UCtBD7gVWIBeCN5V7bk1HKIA"],
    ["Ph1LzA", "Ph1LzA", "UCvsdQrg8SkOvS2WiVXA5S4A"],
    ["Punz", "Punz", "UC3WPr2tp5UaVIMxbowcpu3A"],
    ["Purple D", "Purple D", "UC3nWhQTbA_rkjyZmkOUZthg"],
    ["Ranboo", "Ranboo", "UCKQ-wNdh0kO5qnpPfXa2hjQ"],
    ["SeaPeeKay", "SeaPeeKay", "UCc5h7Pz308KNjOunkmw0GOA"],
    ["Stressmonster101", "Stressmonster101", "UC24lkOxZYna9nlXYBcJ9B8Q"],
    ["Tubbo", "Tubbo", "UCAz5JW1_oryewk0eR-eP7Bw"],
    ["Westie", "Westie", "UC1e6iW4ojbhn0gUCyvjawKg"],
    ["Wilbur", "Wilbur", "UC7aqMoMSMbmIaccx1eXAxvQ"],
    ["xBCrafted", "xBCrafted", "UC_MkjhQr_D_lGlO3uu-GxyA"],
    ["XclusiveAce", "XclusiveAce", "UCaN1rig0bL7SUod2WN0P8XA"],
    ["agadmator", "agadmator's Chess Channel", "UCL5YbN5WLFD8dLIegT5QAbA"],
    ["Anna Cramling", "Anna Cramling", "UCOVfq3NNYjlYCz1iou69FwQ"],
    ["BotezLive", "BotezLive", "UCAn8NrZ-J4CRfwodajqFYoQ"],
    ["Eric Rosen", "Eric Rosen", "UCAM1MwY63aDinDWKVSfTs0g"],
    ["Adam Something", "Adam Something", "UCcvfHa-GHSOHFAjU0-Ie57A"],
    ["Alphaphoenix", "Alphaphoenix", "UCDprHm6lgtPo9hrEmocZwwg"],
    ["Applied Science", "Applied Science", "UCivA7_KLKWo43tFcCkFvydw"],
    ["Atun-Shei Films", "Atun-Shei Films", "UC0_CTubjGeDth7X0bxUTBTA"],
    ["Biographics", "Biographics", "UClnDI2sdehVm1zm_LmUHsjQ"],
    ["CodeParade", "CodeParade", "UCrv269YwJzuZL3dH5PCgxUw"],
    ["ColdFusion", "ColdFusion", "UC4QZ_LsYcvcq7qOsOhpAX4A"],
    ["Cool Worlds", "Cool Worlds", "UCGHZpIpAWJQ-Jy_CeCdXhMA"],
    ["Explosions&Fire", "Explosions&Fire", "UCVovvq34gd0ps5cVYNZrc7A"],
    ["Fermilab", "Fermilab", "UCD5B6VoXv41fJ-IW8Wrhz9A"],
    ["Fire of Learning", "Fire of Learning", "UCbyE5OvaP4GJhKvPCXxjWvw"],
    ["Geoff Marshall", "Geoff Marshall", "UCd18OhMfRmjMjzSHP7Zrzmw"],
    ["History Matters", "History Matters", "UC22BdTgxefuvUivrjesETjg"],
    ["History Scope", "History Scope", "UCYb6v1AlX6prKl83DswM5iw"],
    ["Jago Hazzard", "Jago Hazzard", "UCcHuNKYzVMc06FXqsBEAV3A"],
    ["Johnny Harris", "Johnny Harris", "UCmGSJVG3mCRXVOP4yZrU1Dw"],
    ["Kento Bento", "Kento Bento", "UCLOwKVD0bYHxaDZxXkK4piw"],
    ["Knowing Better", "Knowing Better", "UC8XjmAEDVZSCQjI150cb4QA"],
    ["megaprojects", "megaprojects", "UC0woBco6Dgcxt0h8SwyyOmw"],
    ["MrBeat", "MrBeat", "UCGmsOf4ZPr9pRzb9m4ij0cg"],
    ["NileBlue", "NileBlue", "UC1D3yD4wlPMico0dss264XA"],
    ["PBS Eons", "PBS Eons", "UCzR-rom72PHN9Zg7RML9EbA"],
    ["PBS Idea Channel", "PBS Idea Channel", "UC3LqW4ijMoENQ2Wv17ZrFJA"],
    ["PBS Space Time", "PBS Space Time", "UC7_gcs09iThXybpVgjHZ_7g"],
    ["CityNerd", "Ray Delahanty | CityNerd", "UCfgtNfWCtsLKutY-BHzIb9Q"],
    ["Sam O'Nella Academy", "Sam O'Nella Academy", "UC1DTYW241WD64ah5BFWn4JA"],
    ["Scott Manley", "Scott Manley", "UCxzC4EngIsMrPmbm6Nxvb-A"],
    ["Stand-up Maths", "Stand-up Maths", "UCSju5G2aFaWMqn-_0YBtq5A"],
    ["Suibhne", "Suibhne", "UCQD-0MjUbDBwm2UTVYr0Dag"],
    ["The B1M", "The B1M", "UC6n8I1UDTKP1IWjQMg6_TwA"],
    ["Thoughty2", "Thoughty2", "UCRlICXvO4XR4HMeEB9JjDlA"],
    ["Today I Found Out", "Today I Found Out", "UC64UiPJwM_e9AqAd7RiD7JA"],
    ["Bon Appétit", "Bon Appétit", "UCbpMy0Fg74eXXkvxJrtEn3w"],
    ["Brian Lagerstrom", "Brian Lagerstrom", "UCn5fhcGRrCvrmFibPbT6q1A"],
    ["ChainBaker", "ChainBaker", "UCzSKbqj9Z042HuJTQI9V8ug"],
    ["Chef Rush", "Chef Rush", "UCOrCugMRzX49mVUjM2jEu9w"],
    ["Cooking With Lynja", "Cooking With Lynja", "UCjvGPQTRr2eIEhthL5y31VQ"],
    ["CupcakeJemma", "CupcakeJemma", "UCoMum0pwewO8_WtTlUQxGHw"],
    ["Daym Drops", "Daym Drops", "UCJNtkDAqZBwJF4GKVD-5QKw"],
    ["ErikTheElectric", "ErikTheElectric", "UC6huXz0F6-7KA7-mW0jdejA"],
    ["Food Wishes", "Food Wishes", "UCRIZtPl9nb9RiXc9btSTQNw"],
    ["Furious Pete", "Furious Pete", "UCspJ-h5Mw9_zeEhJDzMpkkA"],
    ["J. Kenji López-Alt", "J. Kenji López-Alt", "UCqqJQ_cXSat0KIAVfIfKkVA"],
    ["Joel Hansen", "Joel Hansen", "UC_9I8ulL_v4SvsXwiVKlzqw"],
    ["JunsKitchen", "JunsKitchen", "UCRxAgfYexGLlu1WHGIMUDqw"],
    ["Leah Shutkever", "Leah Shutkever", "UC0dlQ2xYj2kw7BiE1HAygLw"],
    ["Mike Chen", "Mike Chen", "UCbqZsserFV_YjPk0subGEmA"],
    ["One Bite Pizza Reviews", "One Bite Pizza Reviews", "UC5PrkGgI_cIaSStOyRmLAKA"],
    ["Peaceful Cuisine", "Peaceful Cuisine", "UCQBG3PzyQKY8ieMG2gDAyOQ"],
    ["Preppy Kitchen", "Preppy Kitchen", "UCTvYEid8tmg0jqGPDkehc_Q"],
    ["Raina Huang", "Raina Huang", "UCFahBOND03FOwD3FXNLeaBg"],
    ["Randy Santel", "Randy Santel", "UCMJlGrPk73l9U6qahc8D_gA"],
    ["Rosanna Pansino", "Rosanna Pansino", "UCjwmbv6NE4mOh8Z8VhPUx1Q"],
    ["Strictly Dumpling", "Strictly Dumpling", "UCXOKEdfOFxsHO_-Su3K8SHg"],
    ["Tati", "Tati", "UC4qk9TtGhBKCkoWz5qGJcGg"],
    ["Kinging-It", "Craig and Aimee | Kinging-It", "UCEJM4kRM01cY-2NeJ4-3nbw"],
    ["Eamon & Bec", "Eamon & Bec", "UC4laAHbk8VSgmvB47tsd2XQ"],
    ["Eva zu Beck", "Eva zu Beck", "UCDTINI9skkeZNY2ZXnBqIkQ"],
    ["Kurt Caz", "Kurt Caz", "UC29vLPlafHcsqZu3L-Rk_pA"],
    ["Lost LeBlanc", "Lost LeBlanc", "UCt_NLJ4McJlCyYM-dSPRo7Q"],
    ["Sailing SV Delos", "Sailing SV Delos", "UCvLc83k5o11EIF1lEo0VmuQ"],
    ["Sailing Zatara", "Sailing Zatara", "UCNYlvlreZiRRHo_v5Nmrfow"],
    ["vagabrothers", "vagabrothers", "UCa1WbVCkTqd5ecG6G2adIow"],
    ["Wolters World", "Wolters World", "UCFr3sz2t3bDp6Cux08B93KQ"],
    ["Andrew Huberman", "Andrew Huberman", "UC2D2CMWXMOVWx7giW1n3LIg"],
    ["Bob & Brad", "Bob & Brad", "UCmTe0LsfEbpkDpgrxKAWbRA"],
    ["Caroline Girvan", "Caroline Girvan", "UCpis3RcTw6t47XO0R_KY4WQ"],
    ["Emi Wong", "emi wong", "UCvGEK5_U-kLgO6-AMDPeTUQ"],
    ["FitnessFAQs", "FitnessFAQs", "UC1CVzH-XVr3E-kTT6D8hhfg"],
    ["Greg Doucette", "Greg Doucette", "UCLqH-U2TXzj1h7lyYQZLNQQ"],
    ["growingannanas", "growingannanas", "UCsLF0qPTpkYKq81HsjgzhwQ"],
    ["Jeremy Ethier", "Jeremy Ethier", "UCERm5yFZ1SptUEU4wZ2vJvw"],
    ["MadFit", "MadFit", "UCpQ34afVgk8cRQBjSJ1xuJQ"],
    ["More Plates More Dates", "More Plates More Dates", "UCoR7CHkMETs3ByOv74OAbFw"],
    ["Squat University", "Squat University", "UCyPYQTT20IgzVw92LDvtClw"],
    ["The Body Coach TV", "The Body Coach TV by Joe Wicks", "UCAxW1XT0iEJo0TYlRfn6rYQ"],
    ["The Kneesovertoesguy", "The Kneesovertoesguy", "UCGybO-bWZ3W6URh42sdMQiw"],
    ["Yoga With Adriene", "Yoga With Adriene", "UCFKE7WVJfvaHW5q283SxchA"],
    ["3D Printing Nerd", "3D Printing Nerd", "UC_7aK9PpYTqt08ERh1MewlQ"],
    ["April Wilkerson", "April Wilkerson", "UC4v2tQ8GqP0RbmAzhp4IFkQ"],
    ["bigclivedotcom", "bigclivedotcom", "UCtM5z2gkrGRuWd0JQMx76qA"],
    ["BPS.space", "BPS.space", "UCILl8ozWuxnFYXIe2svjHhg"],
    ["EEVblog", "EEVblog", "UC2DjFE7Xf11URZqWBigcVOQ"],
    ["GreatScott", "GreatScott", "UC6mIxFTvXkWQVEHPsEdflzQ"],
    ["JLaservideo", "JLaservideo", "UC89AgkG34oooZubVt23wzFw"],
    ["Kady 3D Printing", "Kady 3D Printing", "UC50gnFXNgEDQPIr90Hzl7HA"],
    ["KamuiCosplay", "KamuiCosplay", "UC79qFuymkVas5dCScbLF9fw"],
    ["Laura Kampf", "Laura Kampf", "UCRix1GJvSBNDpEFY561eSzw"],
    ["Make Something", "Make Something", "UCtaykeSsGhtn2o2BsPm-rsw"],
    ["MatthiasWandel", "MatthiasWandel", "UCckETVOT59aYw80B36aP9vw"],
    ["Moriah Elizabeth", "Moriah Elizabeth", "UCYAB7hh1ohA8-iX54EpMdeA"],
    ["Nerdforge", "Nerdforge", "UCggHsHce2n3vvbJf_8YKrMA"],
    ["North of the Border", "North of the Border", "UCM15YNy8g-CaJ15YZCbq0Iw"],
    ["paulsellers", "paulsellers", "UCYbjn9TevtAZTDVWmku9akQ"],
    ["ProjectAir", "ProjectAir", "UCfG1Kb2UNQNYAPccG7wgfwQ"],
    ["Punished Props Academy", "Punished Props Academy", "UC27YZdcPTZM24PgjztxanEQ"],
    ["rctestflight", "rctestflight", "UCq2rNse2XX4Rjzmldv9GqrQ"],
    ["Rex Krueger", "Rex Krueger", "UCj4SLNED1DiNPHComZTCbzw"],
    ["Steve Ramsey", "Steve Ramsey - Woodworking for Mere Mortals", "UCBB7sYb14uBtk8UqSQYc9-w"],
    ["Studson Studio", "Studson Studio", "UC6u6uY4VbvuNtU0BU7F9olw"],
    ["Tom Stanton", "Tom Stanton", "UCAjiOnu9gMJ-oz7eqeqfWjA"],
    ["Vexx", "Vexx", "UC6FrNJRbr-32LUTmYw1nHFw"],
    ["Zach Freedman", "Zach Freedman", "UCUW49KGPezggFi0PGyDvcvg"],
    ["12tone", "12tone", "UCTUtqcDkzw7bisadh6AOx5w"],
    ["Adam Neely", "Adam Neely", "UCnkp4xDOwqqJD7sSM3xdUiQ"],
    ["ANDREW HUANG", "ANDREW HUANG", "UCdcemy56JtVTrsFIOoqvV8g"],
    ["Boyce Avenue", "Boyce Avenue", "UCgc00bfF_PvO_2AvqJZHXFg"],
    ["corywong", "corywong", "UCQqC08JWnJGJIgw43XJ0GXw"],
    ["GuitarZero2Hero", "GuitarZero2Hero", "UCasFZzbM8JJ6dqSVEgL9VVg"],
    ["JustinJohnson", "JustinJohnson", "UCHwEITLUSawhlBLl3_Y3iHA"],
    ["Kurt Hugo Schneider", "Kurt Hugo Schneider", "UCplkk3J5wrEl0TNrthHjq4Q"],
    ["Mary Spender", "Mary Spender", "UCpV5A65O3mvaJmlc669cI1A"],
    ["Middle 8", "Middle 8", "UCfeppgcy70ERp4gQrsYijsg"],
    ["Paul Davids", "Paul Davids", "UC_Oa7Ph3v94om5OyxY1nPKg"],
    ["Peter Hollens", "Peter Hollens", "UCgITW_70LNZFkNna7VsXbuQ"],
    ["Polyphonic", "Polyphonic", "UCXkNod_JcH7PleOjwK_8rYQ"],
    ["PostmodernJukebox", "PostmodernJukebox", "UCORIeT1hk6tYBuntEXsguLg"],
    ["Rhett Shull", "Rhett Shull", "UCCJ56k8nBeqWLoxNa6DToAQ"],
    ["Rick Beato", "Rick Beato", "UCJquYOG5EL82sKTfH9aMA9Q"],
    ["Rob Landes", "Rob Landes", "UCKnBNM0_8P87KomLAAqVxNw"],
    ["Rousseau", "Rousseau", "UCPZUQqtVDmcjm4NY5FkzqLA"],
    ["Scary Pockets", "Scary Pockets", "UC-2JUs_G21BrJ0efehwGkUw"],
    ["TheDooo", "TheDooo", "UCPKgIhTC3BdkAwMw6s-GEug"],
    ["TheSamTsui", "TheSamTsui", "UCWrtsravWX0ANhHiJXNlyXw"],
    ["Trash Theory", "Trash Theory", "UCxHcoI9ndIdAihEB7ODTOfQ"],
    ["Brandon Rogers", "Brandon Rogers", "UCywhnhPP3dAw7huG_y0hdEg"],
    ["Good Mythical Morning", "Good Mythical Morning", "UC4PooiX37Pld1T8J5SYT-SQ"],
    ["Rhett & Link", "Rhett & Link", "UCbochVIwBCzJb9I2lLGXGjQ"],
    ["Ryan George", "Ryan George", "UCh9IfI45mmk59eDvSWtuuhQ"],
    ["SethEverman", "SethEverman", "UCoNRSwYHJdy-yV1b82ZdHfQ"],
    ["BBALLBREAKDOWN", "BBALLBREAKDOWN", "UCSpvjDk06HLxBaw8sZw7SkA"],
    ["Brett Kollmann", "Brett Kollmann", "UCYzfVBuCfGz-oF3aOCGgO5g"],
    ["COPA90", "COPA90", "UCEPKlFeUjRY_1mpZP8GnkVg"],
    ["Dom", "Dom", "UC9n4AYHWiR_O2nsJ5-mslmA"],
    ["HITC Sevens", "HITC Sevens", "UCi9SqUCnW_flgsrl6_PRJFQ"],
    ["Jon Bois", "Jon Bois", "UCUNoEsSfUcyNlaJbieYkMvg"],
    ["JxmyHighroller", "JxmyHighroller", "UC3L9XPe0_FGfRG-CMGtBvFg"],
    ["Mike Korzemba", "Mike Korzemba", "UCp3dgMf1OUP2XqOpyOY2bzQ"],
    ["Secret Base", "Secret Base", "UCw_LnTX4iYwMic7q20I4uRQ"],
    ["That Franchise Guy", "That Franchise Guy", "UCSoIGvMuBF7uELCzLoZMklQ"],
    ["Thinking Basketball", "Thinking Basketball", "UC3HPbvB6f58X_7SMIp6OPYw"],
    ["Tom Grossi", "Tom Grossi", "UC-7RXQc00-pJ-O2nHOFp7uQ"],
    ["UrinatingTree", "UrinatingTree", "UC8a87KN4-w-ExcGufTeX9KQ"],
    ["1320video", "1320video", "UC0PXqiud6dbwOAk8RvslgpQ"],
    ["Aging Wheels", "Aging Wheels", "UC1lIHn3KlcJimyxsVugP4uw"],
    ["AutoTopNL", "AutoTopNL", "UC9DXAsBD4-ITVuvpd68401Q"],
    ["B is for Build", "B is for Build", "UCl4-WBRqWA2MlxmZorKOV7w"],
    ["Cleetus McFarland", "Cleetus McFarland", "UCh8f8vssLddD2PbnU3Ag_Bw"],
    ["DailyDrivenExotics", "DailyDrivenExotics", "UCj_ARBxhCoF5JxUItcEUs7Q"],
    ["Diesel Creek", "Diesel Creek", "UCBB0oz7Yo_35gnbPYGKGJTA"],
    ["effspot", "effspot", "UCimeNaqaRtai6VwYhbQdqbQ"],
    ["HeavyDSparks", "HeavyDSparks", "UCGTKwjs1ctvgwCRa67RNO-Q"],
    ["Hoovies Garage", "Hoovies Garage", "UCdEczn3MVkx_4PnMZ10MVFA"],
    ["Regular Car Reviews", "Regular Car Reviews", "UCo1pShh6dtg-T_ZZkgi_JDQ"],
    ["Rich Rebuilds", "Rich Rebuilds", "UCfV0_wbjG8KJADuZT2ct4SA"],
    ["Rob Dahm", "Rob Dahm", "UChg9P8du8Ykqy6MbMK5jpzQ"],
    ["Salomondrin", "Salomondrin", "UCiGMIk8oeayv91jjTgm-CIw"],
    ["Samcrac", "Samcrac", "UCtn2hU9HKYQAgDtwrhux7Sw"],
    ["Street Speed 717", "Street Speed 717", "UCa9MHqAoA-8KeNm8pgShRaw"],
    ["TheSmokingTire", "TheSmokingTire", "UCgeGealT0QYcrnoYRMltDZg"],
    ["Throttle House", "Throttle House", "UCyXiDU5qjfOPxgOPeFWGwKw"],
    ["Vehicle Virgins", "Vehicle Virgins", "UCtS0JcoBgAIEjmifiip8IJg"],
    ["Westen Champlin", "Westen Champlin", "UChRlaISXbl2gECFAmDzxgzg"],
    ["Action Retro", "Action Retro", "UCoL8olX-259lS1N6QPyP4IQ"],
    ["Aidin Robbins", "Aidin Robbins", "UCcOTVI8YJJud1A6aRYrV4sg"],
    ["Andrew Marc David", "Andrew Marc David", "UCqh8w-GY6v0vgwIn_iWt87A"],
    ["Ashens", "ashens", "UCxt9Pvye-9x_AIcb1UtmF1Q"],
    ["Cathode Ray Dude", "Cathode Ray Dude - CRD", "UCXnNibvR_YIdyPs8PZIBoEw"],
    ["Coding with John", "Coding with John", "UC42pOSNg804f1wCcj7qL0mA"],
    ["Computer Clan", "Computer Clan", "UCQ6fPy9wr7qnMxAbFOGBaLw"],
    ["Created Tech", "Created Tech", "UCUq3Rn72jfQ-86CaCxj7XzA"],
    ["Curtis Judd", "Curtis Judd", "UC9Tyxi96fEu0ho4mlxOEdOQ"],
    ["Dunna Did It", "Dunna Did It", "UCggNA4H83bsC3NAmqczZCGg"],
    ["Electronics Repair School", "Electronics Repair School", "UCooKQlg-HZ0PFAPc4Ymg3RA"],
    ["Game Sack", "Game Sack", "UCT6LaAC9VckZYJUzutUW3PQ"],
    ["Gerald Undone", "Gerald Undone", "UC09qASY4ixFS-KXIH6Nw0rg"],
    ["Hayls World", "Hayls World", "UCIxLxlan8q9WA7sjuq6LdTQ"],
    ["JKFilms", "jkfilms", "UC-A4oZF4AlOEdlyZWBCI0cQ"],
    ["Joshua Bardwell", "Joshua Bardwell", "UCX3eufnI7A2I7IkKHZn8KSQ"],
    ["Learn Electronics Repair", "Learn Electronics Repair", "UCFX1Z9N6aPWuCN_KR8UZ2vg"],
    ["Mark Ellis Reviews", "Mark Ellis Reviews", "UCwwuSBYcErVlOpveYubHv4g"],
    ["MetalJesusRocks", "MetalJesusRocks", "UCEFymXY4eFCo_AchSpxwyrg"],
    ["My Mate VINCE", "My Mate VINCE", "UChY9Cgv-iyPDvf1Bkyx20OQ"],
    ["Nick Ackerman", "Nick Ackerman", "UCWsEZ9v1KC8b5VYjYbEewJA"],
    ["NorthridgeFix", "NorthridgeFix", "UCLaXgfNlVxY149shiA1pykQ"],
    ["Paul McWhorter", "Paul McWhorter", "UCfYfK0tzHZTpNFrc_NDKfTA"],
    ["PhilsComputerLab", "PhilsComputerLab", "UCj9IJ2QvygoBJKSOnUgXIRA"],
    ["Rene Ritchie", "Rene Ritchie", "UCLBHPoY3NugnZYURxln3fKQ"],
    ["Sam Beckman", "Sam Beckman", "UC_1awbvccFZOnVRjAIkCG7Q"],
    ["StezStix Fix", "StezStix Fix?", "UCTjmLCEVb9r1OpFDJMMWyIw"],
    ["Tailosive Tech", "Tailosive Tech", "UCa962e5dqRMO1nUldwaaRMw"],
    ["Tech Spurt", "Tech Spurt", "UCVLN0tY51ewH44wUtx3YZTA"],
    ["TechOdyssey", "TechOdyssey", "UClXdQLTwoi_hOP_36EtdF1g"],
    ["The 8-Bit Guy", "The 8-Bit Guy", "UC8uT9cgJorJPWu7ITLGo9Ww"],
    ["The Linux Experiment", "The Linux Experiment", "UC5UAwBUum7CPN5buc-_N1Fw"],
    ["TheBuffNerds", "TheBuffNerds", "UChctOfCfk0EW6hKiblbI-3w"],
    ["TheUnlockr", "TheUnlockr", "UCaDBRJTQhIg_QhCkW7SxWGQ"],
    ["Think Media", "thinkmedia", "UCjN5T8kmUBHcmLnO3Tobshg"],
    ["This Does Not Compute", "This Does Not Compute", "UCEp20NgOZHmgWdbQdHSxgjw"],
    ["TronicsFix", "TronicsFix", "UCfOrKQtC1tDfGf_fFVb8pYw"],
    ["Call Me Kevin", "Call Me Kevin", "UCdoPCztTOW7BJUPk2h5ttXA"],
    ["ChessNetwork", "ChessNetwork", "UCCDOQrpqLqKVcTCKzqarxLg"],
    ["DangerouslyFunny", "DangerouslyFunny", "UCudlnfkmb1LgK4tSgctPNOQ"],
    ["Eddy Burback", "Eddy Burback", "UCuo9VyowIT-ljA5G2ZuC6Yw"],
    ["Fundy", "Fundy", "UCCE5NVlm0FhbunMMBT48WAw"],
    ["GrayStillPlays", "GrayStillPlays", "UCzEy7pi3B7TIS9cn_sdKK9A"],
    ["jessetc", "jessetc", "UCoM6RHJ7ljHemLzkf3hBPOQ"],
    ["KayKayEs", "KayKayEs", "UCTJ9UdxgviahZsedT98GOOQ"],
    ["Lethamyr", "Lethamyr", "UCkNYoWK1LqjFhxYI6BM_kOA"],
    ["LordMinion777", "LordMinion777", "UCOTiOsMISuYcYV7aV-4z-Rw"],
    ["Macie Jay", "Macie Jay", "UC4Z78mWMtyeHN8EjBbgufNw"],
    ["Magic The Noah", "Magic The Noah", "UCYqsJbDDngvxb_rbHzHpYGA"],
    ["martincitopants", "martincitopants", "UCcnci5vbpLJ-rh_V9yXwawg"],
    ["Matt Lowne", "Matt Lowne", "UCiW7-IEQCTqS9l7223whHZA"],
    ["Muyskerm", "muyskerm", "UC-bHiUvc7-Ru9R8CMkIUlpg"],
    ["NICKMERCS", "NICKMERCS", "UCDvm7YoLE5r3ZZ6MWyD2vGQ"],
    ["No Rolls Barred", "No Rolls Barred", "UC5UQPZe-8v4_UP1uxi4Mv6A"],
    ["PaymoneyWubby", "PaymoneyWubby", "UC4P1wf7gNZ1A19xNw863KwQ"],
    ["Putther", "Putther", "UCHWAE_BskZzmlq7KYhbO7xA"],
    ["rSlash", "rSlash", "UC0-swBG9Ne0Vh4OuoJ2bjbA"],
    ["RTGame", "RTGame", "UCRC6cNamj9tYAO6h_RXd5xA"],
    ["Shut Up & Sit Down", "Shut Up & Sit Down", "UCyRhIGDUKdIOw07Pd8pHxCw"],
    ["SomeOrdinaryGamers", "SomeOrdinaryGamers", "UCtMVHI3AJD4Qk4hcbZnI9ZQ"],
    ["Ted Nivison", "Ted Nivison", "UCJGgP4txIUr_7JTDvOGVQrA"],
    ["The Spiffing Brit", "The Spiffing Brit", "UCRHXUZ0BxbkU2MYZgsuFgkQ"],
    ["Magnus Carlsen", "Magnus Carlsen", "UCbdcpQ5uPPymv7Ea0nnFfOw"],
    ["Animagraffs", "Animagraffs", "UCnZeeKO8qVdtkrA4-uKhtTw"],
    ["Atlas Pro", "atlaspro", "UC5xjDrmnS9CAOxSdRtSkVig"],
    ["Ben G Thomas", "Ben G Thomas", "UCDSzwZqgtJEnUzacq3ddoOQ"],
    ["blackpenredpen", "blackpenredpen", "UC_SvYP0k05UKiJ_2ndB02IA"],
    ["Branch Education", "Branch Education", "UCdp4_l1vPmpN-gDbUwhaRUQ"],
    ["Dreaming Spanish", "Dreaming Spanish", "UCouyFdE9-Lrjo3M_2idKq1A"],
    ["Fall of Civilizations", "Fall of Civilizations", "UCT6Y5JJPKe_JDMivpKgVXew"],
    ["Freya Holmér", "Freya Holmér", "UC7M-Wz4zK8oikt6ATcoTwBA"],
    ["Invicta", "Invicta", "UC7GpiX9uHDyoKMka_Z8cq1A"],
    ["Japanese Ammo with Misa", "Japanese Ammo with Misa", "UCBSyd8tXJoEJKIXfrwkPdbA"],
    ["Jared Owen", "Jared Owen", "UCbsfyGlrjrKQC0gbzK0-EiA"],
    ["Leios", "Leios", "UCd0dc7kQA1FUpJ76o1EjLqQ"],
    ["Mathologer", "Mathologer", "UC1_uAIS3r8Vu6JjXWvastJg"],
    ["Moth Light Media", "mothlightmedia", "UCOh5Ht3eB4914hMUfJkKa9g"],
    ["NancyPi", "NancyPi", "UCRGXV1QlxZ8aucmE45tRx8w"],
    ["Paleo Analysis", "Paleo Analysis", "UCQoaCXh2vU2_qeUDt25LY-Q"],
    ["PBS Origins", "PBS Origins", "UCiB8h9jD2Mlxx96ZFnGDSJw"],
    ["Eugene Khutoryansky", "Physics Videos by Eugene Khutoryansky", "UCJ0yBou72Lz9fqeMXh9mkog"],
    ["Professor Dave Explains", "Professor Dave Explains", "UC0cd_-e49hZpWLH3UIwoWRA"],
    ["SciShow Space", "SciShow Space", "UCrMePiHCWG4Vwqv3t7W9EFg"],
    ["Seeker", "Seeker", "UCzWQYUVCpZqtN93H8RR44Qw"],
    ["Shadiversity", "Shadiversity", "UCkmMACUKpQeIxN9D9ARli1Q"],
    ["The Histocrat", "The Histocrat", "UCSwFnHpDt-lZgR_7Sqisi6A"],
    ["The Math Sorcerer", "The Math Sorcerer", "UCr7lmzIk63PZnBw3bezl-Mg"],
    ["TierZoo", "TierZoo", "UCHsRtomD4twRf5WVHHk-cMw"],
    ["Two Cents", "Two Cents", "UCL8w_A8p8P1HWI3k6PR5Z6w"],
    ["udiprod", "udiprod", "UCcf4LQogGFtYzPhq05uHE4g"],
    ["Voices of the Past", "Voices of the Past", "UCqoGR_EedlhKDVuWNwYWRbg"],
    ["Welch Labs", "Welch Labs", "UConVfxXodg78Tzh5nNu85Ew"],
    ["Zoe.languages", "Zoe.languages", "UCRAltBg8Fp5c1-RbAXzk4LQ"],
    ["Andrew Zimmern", "Andrew Zimmern", "UCkVH5ptWb6zcPT3zxeupWxA"],
    ["Benjamin the Baker", "benjaminthebaker", "UCGN9HEkvzwThiev64LFaLXg"],
    ["Bobby Flay", "bobbyflay", "UCPa7bgzC7--bnVj1kXlFGDQ"],
    ["Brennen Taylor", "Brennen Taylor", "UCj0lRqUVkLgTpHZxzyionQw"],
    ["Carl is cooking", "Carl is cooking", "UCC4alo9gA8is4zXfAImf45Q"],
    ["Carleigh Bodrug", "Carleigh Bodrug", "UCiE57zg8KxrZpV_eWMjluVA"],
    ["Chef Ivan", "Chef Ivan", "UCTIZDoUS7576-KxyxgLPoFw"],
    ["Chef Jean-Pierre", "Chef Jean-Pierre", "UCLGNeElk4sNgzUrZr0c9krA"],
    ["Cooking Con Claudia", "Cooking Con Claudia", "UC0tVWRw4aNoVqXaobA8E_Ig"],
    ["Cooking With Morgane", "Cooking With Morgane", "UCNEc_HZcuANLciHMUcosKnA"],
    ["Elisa's Cooking Recipes", "Elisa's Cooking Recipes", "UChlkZNS76JcV5zYxsENucxg"],
    ["Giada De Laurentiis", "giadadelaurentiis", "UC4E1dWJidMkpxNqv310CJfg"],
    ["Hercules Candy", "Hercules Candy", "UCFV5pMEsfMP8duOumA8klmA"],
    ["Julius Fiedler", "Julius Fiedler", "UCD25pu-XyVbiuQNGLvctHDw"],
    ["Lidia Bastianich", "Lidia Bastianich", "UCaKGzfu_hg7NcRxjbZStTFg"],
    ["Liezl Jayne Strydom", "Liezl Jayne Strydom", "UCK2d_KfjVPwh9gqoczQ9sSw"],
    ["Logan's Candies", "Logan's Candies", "UC0-MDaMDe7luPK1ryp7MLRQ"],
    ["Make Sushi 1", "Make Sushi 1", "UCosny7dI3LVZE-GWR1RKxsg"],
    ["Rachael Ray", "Rachael Ray", "UCmdcdcka_ZQXfoy3X1thrsQ"],
    ["SweetAmbsCookies", "SweetAmbsCookies", "UC3I0VtPUgUkhLpggtt7iIpw"],
    ["The Doctor's Kitchen", "The Doctor's Kitchen", "UCDHTLhQbYlFnPBv-iLgFsQQ"],
    ["The Pioneer Woman", "The Pioneer Woman", "UCjtC-rfkJHdTUITycd604jA"],
    ["Tim Laielli", "Tim Laielli", "UC_BoFBeorNkJnNdbtV7R5GA"],
    ["Yeung Man Cooking", "Yeung Man Cooking", "UC5PH7ZmLciZZS5vX5HPusUw"],
    ["Fearless & Far", "Fearless & Far", "UC_DmOS_FBvO4H27U7X0OtRg"],
    ["Sailing Millennial Falcon", "Sailing Millennial Falcon", "UC-e4fYEUg2tVQ0NGL9oD1RQ"],
    ["Alan Thrall", "Alan Thrall (Untamed Strength)", "UCRLOLGZl3-QTaJfLmAKgoAw"],
    ["Anna McNulty", "Anna McNulty Stretches", "UC7W5j5Q96LTScaZSyuLFX8A"],
    ["Buff Dudes", "Buff Dudes", "UCKf0UqBiCQI4Ol0To9V0pKQ"],
    ["E3 Rehab", "E3 Rehab", "UCkb9jgRxR2D5bc1fSDofwtA"],
    ["OmarIsuf", "OmarIsuf", "UCaHx0T1LWrVKWF1XfWWLSuw"],
    ["PictureFit", "PictureFit", "UCadiU6WTKl65HUwEih1XLYg"],
    ["ScottHermanFitness", "ScottHermanFitness", "UCEtMRF1ywKMc4sf3EXYyDzw"],
    ["SeanNalewanyj", "SeanNalewanyj", "UC3nHsBfXNXSXRFWt_zt7l6A"],
    ["VitruvianPhysique", "VitruvianPhysique", "UCAcQW_4qZ12wNt3T0M9b-Vw"],
    ["Ahmed Aldoori", "Ahmed Aldoori", "UCDyqxplQ3PQcCJhEW-GLgXg"],
    ["Bobby Chiu", "Bobby Chiu", "UCKfG25IfoxX8AT0JjmG2H0Q"],
    ["Eric Blows Glass", "Eric Blows Glass", "UC3dr1OM5SuoLint_-Q32POA"],
    ["Garden Up", "Garden Up", "UC0nChSOqQbA6tAi8_K7pD_A"],
    ["Hess Woodwork", "Hess Woodwork", "UC8VnXgg8hD4FXCJ1NZGkgwQ"],
    ["Japanese natural beekeeping", "Japanese natural beekeeping", "UCz-fe00ivfRUO9lP5e4bZsg"],
    ["Kings Fine Woodworking", "Kings Fine Woodworking", "UCm8CRHDTfYNd1MemitETdbA"],
    ["Marco Bucci", "Marco Bucci", "UCsDxB-CSMQ0Vu_hTag7-2UQ"],
    ["Mr. Mrs. Bee Rescue", "Mr. Mrs. Bee Rescue", "UC_Z4iQnnTphiuypqe_qY4_Q"],
    ["Nerdwriter1", "Nerdwriter1", "UCJkMlOu7faDgqh4PfzbpLdg"],
    ["Sinix Design", "Sinix Design", "UCUQTqWAaSzhAKRanOpes1nA"],
    ["Terrace & Gardening", "Terrace & Gardening", "UCX58RgTIbu7_kfip8V09MoA"],
    ["The Art Assignment", "The Art Assignment", "UCmQThz1OLYt8mb2PU540LOA"],
    ["Ali Andreea", "Ali Andreea", "UCcng5aBy0ZmX7g2PfHf4gJA"],
    ["Hindash", "Hindash", "UCs7hbbgJFer2AcKtwAV5Bwg"],
    ["Marlena Stell", "Marlena Stell", "UCE1BqH-72EBs-siTbDAjOGQ"],
    ["Milabu", "Milabu", "UC6-wCxc9nHUEB9srfgUslNg"],
    ["Shaaanxo", "Shaaanxo", "UCMpOz2KEfkSdd5JeIJh_fxw"],
    ["sophdoeslife", "sophdoeslife", "UC4X_adKmAQoBItCF0JWj_Hg"],
    ["331Erock", "331Erock", "UCtJVZjY6xsZUV-sYdcIFpZw"],
    ["BassBuzz", "BassBuzz", "UCeD9_tDVA1wvqv1IF9QyP-A"],
    ["CharlesBerthoud", "CharlesBerthoud", "UCAi_uNeDWRXj8C8yw358gWw"],
    ["DØVYDAS", "DØVYDAS", "UCMuMtNL3bLLEJ__u0kuEb-A"],
    ["FamilyJules", "FamilyJules", "UCuHqzxSxw1nzoVvDRI8bCBw"],
    ["Fluff", "Fluff", "UCs9AN-WTBsWP72aewXlNKUA"],
    ["kylelandry", "kylelandry", "UCk0UErv9b4Hn5ucNNjqD1UQ"],
    ["LittleVMills", "LittleVMills", "UCkRByFN6eWfRjUH0MajJhBw"],
    ["Nahre Sol", "Nahre Sol", "UC8R8FRt1KcPiR-rtAflXmeg"],
    ["Nik Nocturnal", "Nik Nocturnal", "UCLhcQ0bBZTLipRJ7D42Riow"],
    ["Ola Englund", "Ola Englund", "UCfWdGyZaZODBPQc9Lu0y6aw"],
    ["Rabea Massaad", "Rabea Massaad", "UCuVDigtKhrCVwNDc76KnPUA"],
    ["RichaadEB", "RichaadEB", "UCPM1bCbT-dVAHAEIpUUpVLQ"],
    ["Steve Terreberry", "Steve Terreberry", "UCl16xaNY2arX3OzZBvTlsPQ"],
    ["Toms Mucenieks", "Toms Mucenieks", "UCfWXf5EvbPUxrN7vFDspDQQ"],
    ["Horrible Histories", "Horrible Histories", "UCUNYSwNARexFwxXp3oPAtvg"],
    ["Tabbes", "Tabbes", "UCDQBZcjYKP1J1Nu-Y0_D37Q"],
    ["Terrible Writing Advice", "Terrible Writing Advice", "UC3ogrx6d9oohf6D42G44j1A"],
    ["The Book Leo", "The Book Leo", "UCkSMDOtrKr43OGSSmKnx6tQ"],
    ["Totally Not Mark", "Totally Not Mark", "UCv3LuuW8auzYw1SdLmiLRAw"],
    ["The Modern Martial Artist", "The Modern Martial Artist", "UC1MHbPo9A_TcNH0fZ7ezARw"],
    ["coldwarmotors", "coldwarmotors", "UCoculxk4_H8XzjPS_zbYUpQ"],
    ["Finnegan's Garage", "Finnegan's Garage", "UC1IdPylqngGiuHFLJqHbG_g"],
    ["Junkyard Digs", "Junkyard Digs", "UCS87-wYrvmexsLkBj0jhrnQ"],
    ["Pole Barn Garage", "Pole Barn Garage", "UCAGExNmJq8PGxhGSAHqursA"],
    ["ThatDudeinBlue", "ThatDudeinBlue", "UCvLaRcvwQq4RCX-ER_zEG5w"],
    ["The Fast Lane Truck", "The Fast Lane Truck", "UCO-85LYfB61OP4SRAgpfncw"],
    ["ThunderHead289", "ThunderHead289", "UC7ssYyYxo88laKkU0tW9j9A"],
    ["Uncle Tony's Garage", "Uncle Tony's Garage", "UC9SzQNYLqsPQGY_nbHogDDw"],
    ["Vice Grip Garage", "Vice Grip Garage", "UCsfu-jdkX2_v2t3_igVQebg"],
    ["Girl With The Dogs 2", "Girl With The Dogs 2", "UC94iuT0ABFJYZD1L20wvY7w"],
    ["Tom Davis Dog Training", "Tom Davis Dog Training", "UC-TFajjG5CMAmUrJG1ONtKQ"],
    ["Veterinary Secrets", "Veterinary Secrets", "UCSmxWfvW7XE7lX7YeJ5LBZw"],
    ["All-In Podcast", "All-In Podcast", "UCESLZhusAkFfsNsApnjF_Cg"],
    ["51 Drones", "51 Drones", "UCTFq5NuT2iFZ1ROe7lpr8eg"],
    ["Allen Pan", "Allen Pan", "UCVS89U86PwqzNkK2qYNbk5A"],
    ["Articulated Robotics", "Articulated Robotics", "UCx9vSJTSZGFrErfPtut5GNQ"],
    ["Ask Your Computer Guy", "Ask Your Computer Guy", "UCes1l5f4ss6eQEl9oM3qRbg"],
    ["Beyond Coding", "Beyond Coding", "UCdMz6KKEDW_1Qqas-ya7S6w"],
    ["Drone My Life", "Drone My Life", "UCh6STjEd1d2mu8ufiC9USfw"],
    ["Kenny Yip Coding", "Kenny Yip Coding", "UCdZQlE28wAgm6SKX_u9_L-Q"],
    ["NickFPV", "NickFPV", "UCSLpjTdwmAM701Dz9semGuA"],
    ["Photography Online", "Photography Online", "UCPGVcUjuoNmZopQcMsoo1Ww"],
    ["Switched to Linux", "Switched to Linux", "UCoryWpk4QVYKFCJul9KBdyw"],
    ["Tech Ingredients", "Tech Ingredients", "UCVSHXNNBitaPd5lYz48--yg"],
    ["The Linux Cast", "The Linux Cast", "UCylGUf9BvQooEFjgdNudoQg"],
    ["The Thought Emporium", "The Thought Emporium", "UCV5vCi3jPJdURZwAOO_FNfQ"],
    ["Thomas Brush", "Thomas Brush", "UCuHVjteDW9tCb8QqMrtGvwQ"],
    ["Ant Dude", "Ant Dude", "UCI5t2eg-GXunn24Pmpas5OQ"],
    ["Arlo", "arlo", "UCOeO8mvwhgbnHo1yArSd8FQ"],
    ["Brutalmoose", "brutalmoose", "UC18ju52OET36bdewLRHzPdQ"],
    ["Caddicarus", "Caddicarus", "UCOkL7q2SeGZeZuj22njMYEA"],
    ["Civvie 11", "Civvie 11", "UC21uZkfXpT8rPY-gPgMiCwA"],
    ["MandaloreGaming", "MandaloreGaming", "UClOGLGPOqlAiLmOvXW5lKbw"],
    ["MTGGoldfish", "MTGGoldfish", "UCZAZTSd0xnor7hJFmINIBIw"],
    ["NakeyJakey", "NakeyJakey", "UCSdma21fnJzgmPodhC9SJ3g"],
    ["Nitro Rad", "Nitro Rad", "UC-3J5xNrAbTLbU1gN8mMpOA"],
    ["PeanutButterGamer", "PeanutButterGamer", "UCRBkeMoYX02w-0qVIKNkruw"],
    ["RagnarRox", "RagnarRox", "UCFg9-S0cfu3UvBYuSNFT9hQ"],
    ["Raycevick", "Raycevick", "UC1JTQBa5QxZCpXrFSkMxmPw"],
    ["Scott The Woz", "Scott The Woz", "UC4rqhyiTs7XyuODcECvuiiQ"],
    ["SomecallmeJohnny", "SomecallmeJohnny", "UCg83RGdRpwfvoFEuE2zWKZA"],
    ["SsethTzeentach", "SsethTzeentach", "UCD6VugMZKRhSyzWEWA9W2fg"],
    ["The Salt Factory", "The Salt Factory", "UCQrDV_RiKJ-cNyyMdTjzREQ"],
    ["Angela Collier", "Angela Collier", "UCtscFf8VayggrDYjOwDke_Q"],
    ["BBC Earth", "BBC Earth", "UCwmZiChSryoWQCZMIQezgTg"],
    ["BBC Learning English", "BBC Learning English", "UCHaHD477h-FeBbVh9Sh7syA"],
    ["BrainCraft", "BrainCraft", "UCt_t6FwNsqr3WWoL6dFqG9w"],
    ["Chemiolis", "Chemiolis", "UCoDmZirW1o9XSKSRM6YJ1rQ"],
    ["Cosmoknowledge", "Cosmoknowledge", "UCdgpfQ5snGKcP-eqoVXI0pw"],
    ["Deep Look", "Deep Look", "UC8VEJ_f_lbw8XfGPiQZ5kQg"],
    ["Digital Hammurabi", "Digital Hammurabi", "UCBQo27DbqeB-xG17-kekrdQ"],
    ["DW Documentary", "DW Documentary", "UCW39zufHfsuGgpLviKh297Q"],
    ["EmperorTigerstar", "EmperorTigerstar", "UCUXqYwTCR6R3Wr-FkLTD4AQ"],
    ["Epimetheus", "Epimetheus", "UCp9ZtilfKJds0iWytR_pnOQ"],
    ["Everyday Astronaut", "Everyday Astronaut", "UC6uKrU_WqJ1R2HMTY3LIx5Q"],
    ["Extractions&Ire", "Extractions&Ire", "UCvFApMFo_AafXbHRyEJefjA"],
    ["Fraser Cain", "Fraser Cain", "UCogrSQkBJn1KF0N9I4oM7eQ"],
    ["Free Documentary", "Free Documentary", "UCijcd0GR0fkxCAZwkiuWqtQ"],
    ["GeologyHub", "GeologyHub", "UCYeGh5VML5XPr5jYnzh3J6g"],
    ["Gresham College", "Gresham College", "UC1t6kKXoBvjdr8m9KJ2Fx7A"],
    ["Historia Civilis", "Historia Civilis", "UCv_vLHiWVBh_FR9vbeuiY-A"],
    ["Insane Curiosity", "Insane Curiosity", "UCNYaxPiba3oxmeL_3jKxnYA"],
    ["J.W.Astronomy", "J.W.Astronomy", "UC4LFmDVPdiNQmXUJKptAxXA"],
    ["Japanese with Shun", "Japanese with Shun", "UCu6sZrHyl4hSS2PvlUo2XZA"],
    ["Kendra's Spanish", "Kendra's Spanish", "UCmfwjLHbuZEDYdHV0XZu4Jg"],
    ["Late Night Astronomy", "Late Night Astronomy", "UCeQ2J1XeKwOe1_y58ixr07w"],
    ["Launch Pad Astronomy", "Launch Pad Astronomy", "UCNqNkZ7kKfqimqHkgbWMNYA"],
    ["EnglishClass101", "Learn English with EnglishClass101.com", "UCeTVoczn9NOZA9blls3YgUg"],
    ["mapsinanutshell", "mapsinanutshell", "UCVt9cQsDsjjaVPeEms3tvTQ"],
    ["Marcus House", "Marcus House", "UCBNHHEoiSF8pcLgqLKVugOw"],
    ["Michael New", "Michael New", "UCNBiLBQrKrnvwcVRD5fS8aA"],
    ["NASASpaceflight", "NASASpaceflight", "UCSUu1lih2RifWkKtDOJdsBA"],
    ["Nat Geo Animals", "Nat Geo Animals", "UCDPk9MG2RexnOMGTD-YnSnA"],
    ["National Geographic", "National Geographic", "UCpVm7bg6pXKo1Pr6k5kxG9A"],
    ["NightHawkInLight", "NightHawkInLight", "UCFtc3XdXgLFwhlDajMGK69w"],
    ["Ollie Bye", "Ollie Bye", "UC6gNjP1W4FXWExT5QpYkmhQ"],
    ["Osmosis", "Osmosis from Elsevier", "UCNI0qOojpkhsUtaQ4_2NUhQ"],
    ["PBS Infinite Series", "PBS Infinite Series", "UCs4aHmggTfFrpkPcWSaBN9g"],
    ["PhilosophyToons", "PhilosophyToons", "UCFajoqBZqL2xrCDN_bBnyRA"],
    ["Physics Explained", "Physics Explained", "UCIZ5ZOeiXYbmKTl_85ghNPw"],
    ["Primal Space", "Primal Space", "UClZbmi9JzfnB2CEb0fG8iew"],
    ["Psychology In Seattle", "Psychology In Seattle", "UCOUZWV1DRtHtpP2H48S7iiw"],
    ["Real World Spanish Lessons", "Real World Spanish Lessons", "UC4xouAB7u2_Ym0LxJtZ3xfw"],
    ["RyanHansenSpace", "RyanHansenSpace", "UCNxwUG0Vq8TztWdxL83FLHQ"],
    ["Science Channel", "Science Channel", "UCvJiYiBUbw4tmpRSZT2r1Hw"],
    ["Science Mom", "Science Mom", "UC-QcZISbFb9EiIEQ41cVhxw"],
    ["SciShow Kids", "SciShow Kids", "UCRFIPG2u1DxKLNuE3y2SjHA"],
    ["SciShow Psych", "SciShow Psych", "UCUdettijNYvLAm4AixZv4RA"],
    ["Space Matters", "spacematters", "UCthwgZdiEGiiYYO-9Nnxazw"],
    ["SpaceRip", "SpaceRip", "UC1znqKFL3jeR0eoA0pHpzvw"],
    ["Spanish with Liz", "Spanish with Liz", "UCgz7uYxliPIq0LhCPfEIZtw"],
    ["Spanish With Qroo Paul", "Spanish With Qroo Paul", "UCPb5icVxZvFpmORSjDKrrnw"],
    ["Spanish with Wes!", "Spanish with Wes!", "UCTebWgswPfix9QVeeXKA8NA"],
    ["Speak Spanish Faster", "Speak Spanish Faster", "UC0Oq6ZwNKq8eJuQdiRdMxcA"],
    ["The Chemistry Cat", "The Chemistry Cat", "UCXxXTzB2NDNUmQE3J8r9Ntg"],
    ["The Chemistry Tutor", "The Chemistry Tutor", "UCueu8TZNRIO5dVIAyUgOKNg"],
    ["The Science Asylum", "The Science Asylum", "UCXgNowiGxwwnLeQ7DXTwXPg"],
    ["Timeline World History", "Timeline World History", "UCGNl_cm8c_-dr1-6OzetLqQ"],
    ["Told in Stone", "toldinstone", "UCqBiWcuTF8IaLH7wBqnihsQ"],
    ["UsefulCharts", "UsefulCharts", "UC7o-UFkoAPCoKxpKOfrs4zQ"],
    ["Amy Bakes Bread", "Amy Bakes Bread", "UC9Z_elkBLzUF78K4kIZb9iQ"],
    ["BakeWithCharlie", "BakeWithCharlie", "UCY0OvTu81aukHBEg25rQ2NA"],
    ["Cooking by Nissou", "Cooking by Nissou", "UCjRZfoO3ttA9jq_kE-1ZwNw"],
    ["Dassana's Veg Recipes", "Dassana's Veg Recipes", "UCCZYoHdqAOXf8WK9oawMCPg"],
    ["Dimitra's Dishes", "Dimitra's Dishes", "UCkGxxHdqlH3snkPaelh7VMg"],
    ["European Coffee Trip", "European Coffee Trip", "UC3KGOt3IfrVxDNtz5o7H-5A"],
    ["Alan Fisher", "Alan Fisher", "UC0F_osfA18ZdAqSxAVnKoxQ"],
    ["Bushcraft Living", "Bushcraft Living", "UC8-Rrh888RF26JdKjWxroxw"],
    ["Emma Cruises", "Emma Cruises", "UCu4C8c3h9SKdkxnOwIAiHeA"],
    ["Flow Mountain Bike", "Flow Mountain Bike", "UCsSYVCy-U4xtGrR61LX2CUg"],
    ["Homemade Wanderlust", "Homemade Wanderlust", "UCQhqmV26773qZhzqJz4VFcw"],
    ["Miles in Transit", "Miles in Transit", "UC7XFPdPYXws3y2uuFShZL2w"],
    ["Nonstop Eurotrip", "Nonstop Eurotrip", "UCBqWe9KKYUavknEaaZLk7cQ"],
    ["Oscar Hikes", "Oscar Hikes", "UCGQNEhX3SQw3jkcQoHTipvQ"],
    ["RMTransit", "RMTransit", "UCf4iKXL_SJQ5d0qsKkboRRQ"],
    ["Robin Greenfield", "Robin Greenfield", "UCKirXBZV7hE4Fws3VSdYkRQ"],
    ["Sailing Catalpa", "Sailing Catalpa", "UCXEjpiYKr-hCbtqwC8RXwtg"],
    ["Simply Railway", "Simply Railway", "UCSs7KkoAH1hZ08mUIndnRZQ"],
    ["The Tim Traveller", "The Tim Traveller", "UC2LVhJH_9cT2XKp0VAfsKOQ"],
    ["Ilana Muhlstein MS, RDN", "Ilana Muhlstein MS, RDN", "UCwhqOIDIhLP_zV_Za71Bztg"],
    ["Nutrition Made Simple!", "Nutrition Made Simple!", "UCosmc75v-B2Dk7GWyEyFFMw"],
    ["Pilates by Cat", "Pilates by Cat", "UCjPjBPMCRYwNLZY8rFbIWiA"],
    ["Anne of All Trades", "Anne of All Trades", "UCCkFJmUgzrZdkeHl_qPItsA"],
    ["Aquarium Co-Op", "Aquarium Co-Op", "UCNJuJfXCKNWu4-VifYixs8A"],
    ["Chris Keel Carpentry", "Chris Keel Carpentry", "UCq-X-_itGwodWSEvbJBufIw"],
    ["Club Crochet", "Club Crochet", "UCf_meZSKBp1qyPV7Et_I2QQ"],
    ["Danmade Woodworking", "Danmade Woodworking", "UC7SjkehWserutNziTBn4zeg"],
    ["DIY Huntress", "DIY Huntress", "UCwXWauSl267JDrp8BDcRqSA"],
    ["Gardening at Douentza", "Gardening at Douentza", "UCU1w33lQmxW2satXeX4X-sQ"],
    ["Hoffman Blacksmithing", "Hoffman Blacksmithing", "UClzpfdFWmTPCCY_6oxcfheg"],
    ["HomeMadeModern", "HomeMadeModern", "UC6pdMJwtkbCNoQRwbaNt77A"],
    ["Kiat Carpentry", "Kiat Carpentry", "UCr29SKV_3OeL3o6ADXXegEw"],
    ["Kirsty Partridge Art", "Kirsty Partridge Art", "UCSl51TSNCxLQJqLTQp0B6Cg"],
    ["LTW Carpentry", "LTW Carpentry", "UCB2sI9gFviY9vKuGI_h2cbQ"],
    ["MD Fish Tanks", "MD Fish Tanks", "UC3uQXzXSPspf2LoGdtYGiHw"],
    ["Modern Builds", "Modern Builds", "UCIxAaCJ84uefATKmazDyIjw"],
    ["Next Level Carpentry", "Next Level Carpentry", "UCXRNHTVpEdhz9BIvomETGiQ"],
    ["Pedulla Studio", "Pedulla Studio", "UCY-TqIvCTgI2Rxcb7g4AtOg"],
    ["Rick Surowicz Watercolor", "Rick Surowicz Watercolor", "UC_RHSK_GEIoVTF-QNKDRvgA"],
    ["Scott Brown Carpentry", "Scott Brown Carpentry", "UC_JILA9Hg517dKdMb3n2OrQ"],
    ["SerpaDesign", "SerpaDesign", "UCGzXtNdhjPxvCNWFme1bG0g"],
    ["Stumpy Nubs", "Stumpy Nubs (James Hamilton)", "UCstwpLSByklww1YojZN-KiQ"],
    ["The Carpentry Life", "The Carpentry Life", "UCnhT60X6pCSORCtztMNsmTg"],
    ["Tom Fell - Blacksmith", "Tom Fell - Blacksmith", "UCKiUJSE0PVFrBJ7rfShHM7Q"],
    ["TerraGreen", "Tree of Life", "UCkYVerz4P_kAZNbDdg2SAeg"],
    ["Watercolor with Tim Wilmot", "Watercolor with Tim Wilmot", "UCwwLKJsBX9OfXyLPRFzM8xA"],
    ["WoodWorkWeb", "woodworkweb", "UCEdsCtkS7K1rqJIYLMCp7dw"],
    ["8-bit Music Theory", "8-bit Music Theory", "UCeZLO2VgbZHeDcongKzzfOw"],
    ["Friedemann Findeisen", "Friedemann Findeisen", "UCLtD67ljlaeXQMV4sb-YzNA"],
    ["Sideways", "sideways", "UCi7l9chXMljpUft67vw78qw"],
    ["Chris Stuckmann", "Chris Stuckmann", "UCCqEeDAUf4Mg0GgEN658tkA"],
    ["CinemaTyler", "CinemaTyler", "UC7GV-3hrA9kDKrren0QMKMg"],
    ["Coaster Studios", "Coaster Studios", "UCCnG72NjB4Kr0NDAiz-ksaQ"],
    ["Every Frame a Painting", "Every Frame a Painting", "UCjFqcJQXGZ6T6sxyFB-5i6A"],
    ["Jenny Nicholson", "Jenny Nicholson", "UC7-E5xhZBZdW-8d7V80mzfg"],
    ["Karsten Runquist", "Karsten Runquist", "UCS85PXHRkizrbGHBCe4tV3g"],
    ["Spikima Movies", "Spikima Movies", "UCa8VCGFAY0yjDrexYFeVoYg"],
    ["The Cosmonaut Variety Hour", "The Cosmonaut Variety Hour", "UCqTYHSnBUXZamsVcOlQf-fg"],
    ["Mountain Bike Academy", "Mountain Bike Academy", "UCKzJWhQRkj9TszVaNMGgTEg"],
    ["Chadwick Model Railway", "Chadwick Model Railway", "UCMjSsrcmA4BNeAnh2NxYp0Q"],
    ["Josh Revell", "Josh Revell", "UCSawmZ2PP6R7EURKRMNYXMw"],
    ["RBP Trains", "RBP Trains", "UCzZ3Aga4kq7ONnKFWqkBMNA"],
    ["That Model Railway Guy", "That Model Railway Guy", "UCx7OfzRi8-nPLyYuuU74l4Q"],
    ["Dogs Behaving Very Badly", "Dogs Behaving Very Badly", "UCgT0OZ6eOqaAaFKUZQOo26w"],
    ["Happy parrots", "Happy parrots", "UCBz7jTdAPfjRlIb1Jy2cFLg"],
    ["Hope For Paws", "Hope For Paws - Official Rescue Channel", "UCdu8QrpJd6rdHU9fHl8J01A"],
    ["Jason's Exotic Reptiles", "Jason's Exotic Reptiles", "UCYISfRiK_60t82rby5qziKw"],
    ["Kitten Lady", "Kitten Lady", "UC5VvB6tmC4lu_WCx7hE0PZA"],
    ["Sheldrick Trust", "Sheldrick Trust", "UCrgRQupv3gyUVN7JjPDco7w"],
    ["Simpawtico Dog Training", "Simpawtico Dog Training", "UCMgKNPC0O91FgvS94YMgIag"],
    ["The Asher House", "THEASHER HOUSE", "UC_yUL2Ct2z_8H76QK0bHPaQ"],
    ["Wickens Wicked Reptiles", "Wickens Wicked Reptiles", "UC19hUEoB8Txu5E28tkg4PQA"],
    ["Ben Felix", "Ben Felix", "UCDXTQ8nWmx_EhZ2v-kp7QxA"],
    ["David Perell", "David Perell", "UC0a_pO439rhcyHBZq3AKdrw"],
    ["EconplusDal", "EconplusDal", "UCQbBh9Jn2IjcSPZOiNKJu0g"],
    ["Investing Uncomplicated", "Investing Uncomplicated", "UCp9okfQXIf4Ttr-ZIa4IlXw"],
    ["Mark Tilbury", "Mark Tilbury", "UCxgAuX3XZROujMmGphN_scA"],
    ["WhiteBoard Finance", "Marko - WhiteBoard Finance", "UCL_v4tC26PvOFytV1_eEVSg"],
    ["Meet Kevin", "Meet Kevin", "UCUvvj5lwue7PspotMDjk5UA"],
    ["Nischa", "Nischa", "UCQpPo9BNwezg54N9hMFQp6Q"],
    ["The Financial Diet", "The Financial Diet", "UCSPYNpQ2fHv9HJ-q6MIMaPw"],
    ["The Swedish Investor", "The Swedish Investor", "UCAeAB8ABXGoGMbXuYPmiu2A"],
    ["AsianHalfSquat", "AsianHalfSquat", "UC0E_vIe1e1lVeojYOgVg_5Q"],
    ["Aust", "Aust", "UCxtYnffBaPxPicDDu5EoYcA"],
    ["Azpect", "Azpect", "UCluRKlWgAS_eD3FOfoKmWfQ"],
    ["Baablu", "Baablu", "UCOxAZ3wFgF6MJpPK1J6RoeA"],
    ["Bandites", "Bandites", "UCzjncYsUc4PZpVaCJpnVysg"],
    ["BasicRedstone", "BasicRedstone", "UCU8I2YChqqJRNA5mhQYdFxQ"],
    ["Bevid Builds", "Bevid Builds", "UC6oq9sszzd27CNFxyKNepZA"],
    ["Blockical", "Blockical", "UCDcTMqejXColQz4bRgxokrw"],
    ["Build It", "Build It", "UC1zasaFhTVO4mAyq2-_AUWg"],
    ["Centi and Viti", "Centi and Viti", "UCA-zVNO0xUXXH3X_ZKeKETw"],
    ["Chad Wild Clay", "Chad Wild Clay", "UCwaNuezahYT3BOjfXsne2mg"],
    ["Charli roblox", "Charli roblox", "UCftOJjmesgmrz1k3DlK3gtA"],
    ["Chesca_YT", "Chesca_YT", "UCYF_A8p0j3qbFnClkMsGy9g"],
    ["ClownPierce", "ClownPierce", "UCs3bpV2sr9P9csJVAyogArQ"],
    ["MrCrayfish", "Danny Crawford", "UCSwwxl2lWJcbGOGQ_d04v2Q"],
    ["gnembon", "gnembon", "UCRtyLX-ej-H1PSiaw8g9aIA"],
    ["Hypnotizd", "Hypnotizd", "UChi5MyXJLQuPni3dM19Ar3g"],
    ["ilmango", "ilmango", "UCHSI8erNrN6hs3sUK6oONLA"],
    ["Jayingee", "Jayingee", "UCESiRVMacmdsijiOtKvOeKQ"],
    ["Kaden Fumblebottom", "Kaden Fumblebottom", "UCqzDGKtN9dw7YlVrsWnz-rA"],
    ["Kin Tin Plays", "Kin Tin Plays - Roblox and More", "UCQEjUMa3F-Em5o_JLx4PFqg"],
    ["Kipper", "Kipper", "UCoRDf_M8ljQq5V_rR8CSzww"],
    ["KoalaBuilds", "KoalaBuilds", "UCTZYVN2vITF71Po-RF1DR_Q"],
    ["Laylo", "Laylo", "UCGAP0T7txz4kPw8VRgWaJ8A"],
    ["LogicalGeekBoy", "LogicalGeekBoy", "UCJx74HaacAjDZk8LPdOfUFQ"],
    ["MeganPlays", "MeganPlays", "UCwwSHAjJb3E0GqMucvUU-FQ"],
    ["Mikey & JJ - Minecraft", "Mikey & JJ - Minecraft", "UC_alpWYj6C5A4HDe22u1QNg"],
    ["Redstone Live", "Redstone Live", "UCIUk4m5KQ-u9igtZYpGSzjg"],
    ["SethBling", "SethBling", "UC8aG3LDTDwNR1UQhSn9uVrw"],
    ["Sluda Builds", "Sluda Builds", "UCVb8JXAznL2asigbDnrP6jA"],
    ["Socksfor1", "Socksfor1", "UCsEgeyBfOnGGBpjIvkDJbWg"],
    ["SystemCollapse", "SystemCollapse", "UCTWT9LtF8tXmd3qXNEoqYvA"],
    ["TheCheeseNaan Roblox", "TheCheeseNaan Roblox", "UCYmt16sMoEkG-FeWpj3avog"],
    ["TheMisterEpic", "TheMisterEpic", "UCJiFgnnYpwlnadzTzhMnX_Q"],
    ["Toiu", "Toiu", "UC2aX5pHwNv9FxFg9Rnp-U0Q"],
    ["VINTAGE ROBLOX", "VINTAGE ROBLOX", "UCCCQWFHwE6SQUowPXVdldUA"],
    ["Vy Qwaint", "Vy Qwaint", "UCmRY4NSGK52lP_Lz11CjdYw"],
    ["1mCactus Shorts", "1mCactus Shorts", "UCfPmb0GNJIzt4aYCeVAJ6_A"],
    ["Daily Dose of Gaming", "Daily Dose of Gaming", "UCmdmZp1K_kjXYBKgyqg_5LA"],
    ["iOS Gaming Shorts", "iOS Gaming Shorts", "UCM_sKlzrqfUI-JmQIw1AMbA"],
    ["Natural Habitat Shorts", "Natural Habitat Shorts", "UCSb_Sui6FBxVS4_ROsrU_Iw"],
    ["The Slappable Jerk", "The Slappable Jerk", "UCrmmNapCiVvBuCkHNJcAgbQ"],
    ["Wyful Shorts", "Wyful Shorts", "UC6ejXV1LENJP7Glx7RqF5Jw"],
    ["ChemSurvival", "ChemSurvival", "UCunr-10Cibvv4CKUBeI_Hkw"],
    ["Fun Science", "Fun Science", "UCTn0kzSoLyz6r6H-psXmgjA"],
    ["Interactive Biology", "Interactive Biology", "UCLBohbbgb9b138zWn-9maEQ"],
    ["Little Science Experiments", "Little Science Experiments", "UCJf6yVTjxVzioiga89liMuQ"],
    ["Nucleus Biology", "Nucleus Biology", "UCi9I-zP_yEegqy28NpMh-Mg"],
    ["NurdRage", "NurdRage", "UCIgKGGJkt1MrNmhq3vRibYA"],
    ["Periodic Videos", "Periodic Videos", "UCtESv1e7ntJaLJYKIO1FoYw"],
    ["Science Buddies", "Science Buddies", "UCPrbh_9pghzmzkI1wJJRv7Q"],
    ["Sixty Symbols", "Sixty Symbols", "UCvBqzzvUBLCs8Y7Axb-jZew"],
    ["Tommy Technetium", "Tommy Technetium", "UC6rrBCCDvrDFcOJHifruL5A"],
    ["Chronicle Medieval History", "Chronicle - Medieval History Documentaries", "UCOk2CgtW_euf-9w34fnYQnA"],
    ["Dig It With Raven", "Dig It With Raven", "UC6P0a1_YLM0i2LoLmP9jCRw"],
    ["Odyssey Ancient History", "Odyssey - Ancient History Documentaries", "UCV-yCAXMS-nWrHtORuDfSuQ"],
    ["Real Time History", "Real Time History", "UCB1eDEd1AYG3YrRIJSZzMOQ"],
    ["See U in History", "See U in History / Mythology", "UC9u3UqkoikJ9Nr8t4wvyNRQ"],
    ["Stefan Milo", "Stefan Milo", "UCZ9jWH_8tJ-Nmaj8dSQdEYA"],
    ["Tasting History", "Tasting History with Max Miller", "UCsaGKqPZnGp_7N80hcHySGQ"],
    ["The Rest Is History", "The Rest Is History", "UCUYK0BJZF3yNb2fw1EdAXUQ"],
    ["TimeGhost History", "TimeGhost History", "UCLfMmOriSyPbd5JhHpnj4Ng"],
    ["Townsends", "Townsends", "UCxr2d4As312LulcajAkKJYw"],
    ["World of Antiquity", "World of Antiquity", "UC64TYItcUS940vNWhQRnJWg"],
    ["310 Pilot", "310 Pilot", "UCcBTQfcjYcSkYvO4kXM5-Bg"],
    ["Air Safety Institute", "Air Safety Institute", "UCq4urPJHPbzOsQsgxYKGd2A"],
    ["Aldo Sterone", "Aldo Sterone - Aviation", "UCTHDyCC_q8q_8rn9mfuA8pA"],
    ["AstroKobi", "AstroKobi", "UCdl3ece6ZfQwsiLbMnh2bCw"],
    ["Astrum", "Astrum", "UC-9b7aDP6ZN0coj9-xFnrtw"],
    ["blancolirio", "blancolirio", "UCphqjYZxxzjNbONVmY-0J7Q"],
    ["The Space Race", "Brad Lantz", "UCeMcDx6-rOq_RlKSPehk2tQ"],
    ["C.W. Lemoine", "C.W. Lemoine", "UCEodFwnfPXdkzVPJZmuzAIg"],
    ["CitationMax", "CitationMax", "UCnwxBsijr0eaDd18MJIAt4Q"],
    ["Deep Astronomy", "Deep Astronomy", "UCQkLvACGWo8IlY1-WKfPp6g"],
    ["Dwaynes Aviation", "Dwaynes Aviation", "UCpCIZsJKPz4kZM2uQFpY2Tg"],
    ["FlightChops", "FlightChops", "UCPOMdL9KIwcFMG9Bxppk4Mw"],
    ["Free Pilot Training", "Free Pilot Training", "UCRgBfZ1wb8K7vX949qtWIlQ"],
    ["Growling Sidewinder", "Growling Sidewinder", "UCh2rDh7vXGeoh1LlzL3QEwg"],
    ["High Pressure Aviation Films", "High Pressure Aviation Films", "UCopOnltjd_os9EhR0nE_tSA"],
    ["Joyplanes", "Joyplanes", "UCMcdwq_cRfNyQZExxXLqfgw"],
    ["RCScaleAirplanes", "RCScaleAirplanes", "UC1QF2Z_FyZTRpr9GSWRoxrA"],
    ["steveo1kinevo", "steveo1kinevo", "UCT4l4ov0PGeZ7Hrk_1i-5Ug"],
    ["Swiss001", "Swiss001", "UCYiaHzwtsww6phfxwUtZv8w"],
    ["Travel Pilots", "Travel Pilots", "UCQ8xvVjPcV0On5R5NcoFweg"],
    ["V101 SPACE", "V101 SPACE", "UC_MTPqgFSm_8WUWaCHIfUgQ"],
    ["VASAviation", "VASAviation -", "UCuedf_fJVrOppky5gl3U6QQ"],
    ["Andrew Camarata", "Andrew Camarata", "UCUujfNBK9uv3cIW-P5PX7vA"],
    ["Filament Friday", "CHEP", "UCsdc_0ZTXikARFEn2dRDJhg"],
    ["CNC Kitchen", "CNC Kitchen", "UCiczXOhGpvoQGhOL16EZiTg"],
    ["Jimmy DiResta", "jimmydiresta", "UCiEk4xHBbz0hZNIBBpowdYQ"],
    ["Maker's Muse", "Maker's Muse", "UCxQbYGpbdrh-b2ND-AfIybg"],
    ["Nikodem Bartnik", "Nikodem Bartnik", "UChrCgXmIW1toX2B7viP6S7Q"],
    ["Proper Printing", "Proper Printing", "UCqfMW0tMZEciSXQym8x0EoQ"],
    ["RCLifeOn", "RCLifeOn", "UC873OURVczg_utAk8dXx_Uw"],
    ["Teaching Tech", "Teaching Tech", "UCbgBDBrwsikmtoLqtpc59Bw"],
    ["CR Carpentry & Remodeling", "CR Carpentry & Remodeling", "UC8vqWUEeewyja5B-Im_VcQw"],
    ["Everyday Home Repairs", "Everyday Home Repairs", "UCw1V3VC3xAzL66X4VwqaKlg"],
    ["Gosforth Handyman", "Gosforth Handyman", "UC8HX5CxoGOt2q1uT7uQxLOw"],
    ["HouseImprovements", "HouseImprovements", "UCpJ1vJPFqImom-NN2fkBS0A"],
    ["Katz Moses", "katzmoses", "UCrCyP9kcxAd_smnUSDv5-KA"],
    ["Pask Makes", "Pask Makes", "UCNyGbxoEo6CQvaRVEvItxkA"],
    ["Rob Cosman", "RobCosman.com", "UCqp8oXLR84eiryfhNXK-nTA"],
    ["The Samurai Carpenter", "The Samurai Carpenter", "UC06fO6LNH_AUgjbmqaZRV5Q"],
    ["This Old House", "This Old House", "UCUtWNBWbFL9We-cdXkiAuJA"],
    ["Vancouver Carpenter", "Vancouver Carpenter", "UCbZdXox6mKHdcT2QdVT-goQ"],
    ["Workshop Companion", "Workshop Companion", "UCk480B1pofOjThMfkBjhDpQ"],
    ["Brandon Woelfel", "Brandon Woelfel", "UCkD-9tfURAMfqyf-8U5dSxw"],
    ["First Man Photography", "First Man Photography", "UCwwjvMqaCoIderEkSuw6pjQ"],
    ["Gavin Hoey", "Gavin Hoey", "UCB9r-KZLgvgtfQl3TvAgNJQ"],
    ["FroKnowsPhoto", "Jared Polin", "UCZG-C5esGZyVfxO2qXa1Zmw"],
    ["Julia Trotti", "Julia Trotti", "UCxbCDVe8TuzLbPFnxlC55Nw"],
    ["Mads Peter Iversen", "Mads Peter Iversen", "UCrWU2BpF6zvRFnkYHDDYHDg"],
    ["Micael Widell", "Micael Widell", "UCJ9XPzyAZ4JP1HqxAN71dMQ"],
    ["Nigel Danson", "Nigel Danson", "UCkJld-AoXurbT2jDnfM8qiA"],
    ["Pierre T. Lambert", "Pierre T. Lambert", "UChuxvFyBYM3VtnLDz8l6vNA"],
    ["Sean Tucker", "Sean Tucker-Loves-a-Vid", "UCpnxVX81-qPyCdJ8NY0cTRg"],
    ["SLR Lounge", "SLR Lounge | Photography Tutorials", "UCTSgfO_OkfRX8dm4YhCg3fg"],
    ["The Art of Photography", "The Art of Photography", "UC7T8roVtC_3afWKTOGtLlBA"],
    ["Thomas Heaton", "Thomas Heaton", "UCfhW84xfA6gEc4hDK90rR1Q"],
    ["Butternut Bakery", "Butternut Bakery", "UCX4_OImJthw8ciEepFSXRXw"],
    ["Cakes By Marian", "Cakes By Marian", "UCrMZdg4rbH-tXYJGl4HdWuQ"],
    ["ChefSteps", "ChefSteps", "UCxD2E-bVoUbaVFL0Q3PvJTg"],
    ["Claire Saffitz", "Claire Saffitz x Dessert Person", "UCvw6Y1kr_8bp6B5m1dqNyiw"],
    ["Cocoa Butter", "Cocoa Butter", "UCcOWHZl_mlhs2Yjo9Lyhb7g"],
    ["Helly's Simple Recipe", "Helly's Simple Recipe", "UCY8J23P_GQHPoGh2XetHGdQ"],
    ["JonnyCakes", "JonnyCakes", "UCp9hJSTr4zj4bDoGAusKpWQ"],
    ["Recipe30", "Recipe30", "UCy_iF2lqOucgmK1BLCl-6vQ"],
    ["Sugar Spun Run", "Sugar Spun Run", "UCaRak5TaHSILxHvwxWcLzkw"],
    ["The Everyday Recipe", "The Everyday Recipe", "UCUONIFHXBE76RKFUtuzBebA"],
    ["3kliksphilip", "3kliksphilip", "UCmu9PVIZBk-ZCi-Sk2F2utA"],
    ["Anomaly", "Anomaly", "UCcqsx0NjdN3Ng9Nd8VSOlXg"],
    ["Core-A Gaming", "Core-A Gaming", "UCT7njg__VOy3n-SvXemDHvg"],
    ["CybertronVGC", "CybertronVGC", "UCYoTO-akZCsiusTe4rBxfhA"],
    ["Elmapuddy", "Elmapuddy", "UCBKXQ-XSihIdD5Xh82F8MpA"],
    ["NadeKing", "NadeKing", "UC5_YHkJ1i5E7E5J5wuU7oyw"],
    ["Rooflemonger", "rooflemonger", "UC-zoo0r7MUN8qD34J8s3Pqw"],
    ["Ryscu", "Ryscu", "UC_kXrYB-00uPaJvpRVrMilg"],
    ["SunlessKhan", "SunlessKhan", "UCocHtA1ADT6kTObipYzJoww"],
    ["TheoryFighter", "TheoryFighter", "UCmSXm8C4D_jq0nKMCzTTyLg"],
    ["Vandiril", "Vandiril", "UCZ-oWkpMnHjTJpeOOlD80OA"],
    ["vooCSGO", "voocsgo", "UC2vjGuOTH-KcRCLSm5F3oUA"],
    ["Wayton Pilkin", "Wayton Pilkin", "UCeg2dFpnarFPI14hbN_5rKg"],
    ["WolfeyVGC", "WolfeyVGC", "UC9OZkS1Mhl5UvKSiPrYqsxg"],
    ["Simply", "Blox simply", "UCwQwaLgzXNCBUtOT0af2hDg"],
    ["Cheese05", "cheese05", "UClvMduw1MDMQ0PuH753-XSA"],
    ["Clint Stevens", "Clint Stevens", "UCYsGgfAcQ91Fpda3_O-h0LA"],
    ["ESA Speedrunning", "ESA Speedrunning", "UC3Oe-jfrIqEGygxYBYyN6jQ"],
    ["Gymnast86", "gymnast86", "UCJxsAjbKGzdq9__bqTEf_fQ"],
    ["Karl Jobst", "Karl Jobst", "UC3ltptWa0xfrDweghW94Acg"],
    ["LD Speedruns", "LD Speedruns", "UCbXPrdGItlejMAK2KLzm4pA"],
    ["Linkus7", "Linkus7", "UCAnzaHhB0ONtwDkYdc3MFCw"],
    ["Mitten Squad", "Mitten Squad", "UC7FldPQ7aT7Slikg7tZc30g"],
    ["Niftski", "Niftski", "UCWdQCuLMf45n-_PHWu4sJNw"],
    ["PointCrow", "PointCrow", "UCG6zBb8GZKo1XZW4eHdg-0Q"],
    ["SmallAnt", "SmallAnt", "UC0VVYtw21rg2cokUystu2Dw"],
    ["Sockfolder", "sockfolder", "UCTOi27Bbxjj-e28s_HOcAwQ"],
    ["tomatoanus", "tomatoanus", "UCm6GSA5OROHcIBNkXkH53zQ"],
    ["Ymfah", "ymfah", "UC17vsYVoIwch5UzPar1LDmQ"],
    ["ZFG", "ZFG", "UCk9RA3G-aVQXvp7-Q4Ac9kQ"],
    ["Adrian's Digital Basement", "Adrian's Digital Basement", "UCE5dIscvDxrb7CD5uiJJOiw"],
    ["Digital Foundry", "Digital Foundry", "UC9PBzalIcEQCsiIkq36PyUA"],
    ["ETA PRIME", "ETA PRIME", "UC_0CVCfC_3iuHqmyClu59Uw"],
    ["Kim Justice", "kimjustice", "UCp4lNBY8KO3Xs5780Qfsz2Q"],
    ["Modern Vintage Gamer", "Modern Vintage Gamer", "UCjFaPUcJU1vwk193mnW_w1w"],
    ["phawx", "phawx", "UChaY4cXTY1aw02HGYcG3O5A"],
    ["Retro Game Corps", "Retro Game Corps", "UCoZQiN0o7f36H7PaW4fVhFw"],
    ["strafefox", "strafefox", "UCtt_NEKZ4MoH4O7BT3SbXTA"],
    ["Techmoan", "Techmoan", "UC5I2hjZYiW9gZPVkvzM8_Cw"],
    ["Ashswag", "ashswag", "UCCA0tdsd4tZc6j8HHtmprHw"],
    ["FlameFrags", "flamefrags", "UCvYPobTo42NM36X7VC4dLhA"],
    ["Rekrap2", "rekrap2", "UCvt0HYxX34vUvqu66HLXeUw"],
    ["TSMC - Minecraft", "TSMC - Minecraft", "UCIui-Mt1PmcJYpoBATftj7g"],
    ["Boodlyneck", "Boodlyneck", "UC5YgDdWRK9bZSvvMoGvlU3Q"],
    ["doctor4t", "doctor4t", "UCROkFwHWMk5QeZK_LHJPu5g"],
    ["Mysticat", "mysticat", "UC9mvRrl9o7rG65ABsGVvDBw"],
    ["Diabolo Roblox", "Diabolo Roblox", "UCpEcfi1RhRXpR_agOvixiig"],
    ["GEMI ROBLOX", "GEMI ROBLOX", "UCiRd_9DUd9T1XHoc17H4KjQ"],
    ["Litsu Roblox", "Litsu Roblox", "UC8BxpZRLbK7gbi8QOkXH-vw"],
    ["Miss Darkito Roblox", "Miss Darkito Roblox", "UCQuqWdCDYpG55p-iYN5yMpA"],
    ["Roplex", "Roplex", "UCwWs5sI_BpaSiFeLkW-KTbg"],
    ["Shado Roblox", "Shado Roblox", "UCcxuqPErMtJbqpP6ObGc0kA"],
    ["Tactique Roblox", "Tactique Roblox", "UCPUVnmchynqFx8qRSotgkBQ"],
    ["Talcado Roblox", "Talcado Roblox", "UC6T_o0jUVzMhHillc17VDkg"],
    ["Ysto Roblox", "Ysto Roblox", "UCmxfLuhMouaQc-GQWtyMtwA"],
    ["Acerola", "ACEROLA_TV", "UCCv-mMtLEWSqIgKcJna6CuA"],
    ["Best Indie Games", "Best Indie Games", "UCCd3jyJmOFzkJEMj5Bp89rw"],
    ["BiteMe Games", "BiteMe Games", "UCHUgO0pyXWkGnQUYp5JgoUg"],
    ["Blackthornprod", "Blackthornprod", "UC9Z1XWw1kmnvOOFsj6Bzy2g"],
    ["Design Doc", "Design Doc", "UCNOVwMpD-5A1xzcQGbIHNeA"],
    ["Goodgis", "Goodgis", "UCdXUwmzmhitTRqtPLazyetg"],
    ["Miziziziz", "Miziziziz", "UCaoqVlqPTH78_xjTjTOMcmQ"],
    ["Pezzza's Work", "Pezzza's Work", "UCFR-QlAx0qFHN9-QmcrpHnQ"],
    ["ThinMatrix", "ThinMatrix", "UCUkRj4qoT1bsWpE_C8lZYoQ"],
    ["Alpha Beta Gamer", "Alpha Beta Gamer", "UCXKNiazqmuUi9CeX_kyDpjw"],
    ["Berleezy", "berleezy", "UCp1VWSTrt2cUBInkn4dUmDA"],
    ["CJUGames", "CJUGames", "UCeAXVwwurpvQVJozU1GipTg"],
    ["DashieGames", "DashieGames", "UCERUmrDh9hmqEXBsnYFNTIA"],
    ["Jacob Geller", "Jacob Geller", "UCeTfBygNb1TahcNpZyELO8g"],
    ["John Wolfe", "John Wolfe", "UCSjXXHwfaDq1w9oQ0xgOFNg"],
    ["ManlyBadassHero", "ManlyBadassHero", "UCKv8Rrrdc9oxLJmdHItafLA"],
    ["SHN Survival Horror Network", "SHN Survival Horror Network", "UC4jOVIDDfiSo_8Ywrdqb95w"],
    ["Airforceproud95", "Airforceproud95", "UCfoK9LI9vmQQ36zqsFZtNJQ"],
    ["Aus Flight Simmer", "Aus Flight Simmer", "UC1s_8hYVql2DuDmwuBt9yJA"],
    ["British Avgeek", "British Avgeek", "UCiRbrJu4xfX7uRtZpXdFEdg"],
    ["Drawyah", "Drawyah", "UCFESEwS4dHmBPNJYhrTdu_Q"],
    ["FilbertFlies", "FilbertFlies", "UCmiXdxpQlbpFLCA-Mb_diww"],
    ["Jimmy Broadbent", "James Broadbent", "UCOYYthlXkedT_BYFC6Xyc-A"],
    ["Jardier", "Jardier", "UCQyjqyKpJfD7BmJb37ABLyw"],
    ["OverKill Simulations", "OverKillSimulations", "UC3VY4ObSBiPjHJ9Z5NJ1sAw"],
    ["Super GT", "Super GT", "UC-sJ8u8eu_ivfzekwkue38g"],
    ["TheFlightDoc", "TheFlightDoc", "UCkMfoTWmop9-TYN-T5Y5Tbw"],
    ["Breakthrough Basketball", "BreakthroughBBall", "UCzJCrbhgN4ahgRq0BnI9g6w"],
    ["By Any Means Basketball", "By Any Means Basketball", "UC6K-_cvzQldsxdHUvVnX9ug"],
    ["Football Meta", "Football Meta", "UCOdR79CQSet6tQrKVbfIaQg"],
    ["Half Court Hoops", "Half Court Hoops", "UCTZ-4YHnFJWq1se1xl84Bcg"],
    ["Hoop Vision", "hoopvision68", "UCWjDw4A6654SyA3ryTy00Uw"],
    ["Hugh Wizzy", "hughwizzy", "UCXLpJzlNE0tZfdXjHhGHN5Q"],
    ["James Allcott", "James Lawrence Allcott", "UCBo6GODq8tM6iuIEvxFUEqw"],
    ["Phil Handy", "Phil Handy", "UC4UEDK2mADDF550xXq01YpA"],
    ["Pure Sweat Basketball", "Pure Sweat Basketball", "UCENoE4SyCBqzMDxtfJv7T1Q"],
    ["Statman Dave", "Statman Dave", "UCXzrxvm0Jqq1OpSZQhT6lEQ"],
    ["THINCPRO Basketball", "THINCPRO Basketball", "UCObxiqutmqd6DKK5jsLfmdw"],
    ["Boxing Legends", "BOXING LEGENDS", "UChq3LlzEkeAdXQOy9JjQjXw"],
    ["Lawrence Kenshin", "Lawrence Kenshin", "UC9tDOUA6AnQ7LNe3b70QwKA"],
    ["Skillr Boxing", "Skillr Boxing", "UCczcxCUOJu9agXPKQcTa2RQ"],
    ["The Heart of Boxing!", "The Heart of Boxing!", "UCnZY7IazmG3Bm2BSquQnTHA"],
    ["The MMA Guru", "THE MMA GURU", "UCIhQvpinmS8Eq6PrQ021DKQ"],
    ["The Weasle", "theweasle", "UCZD2qRU8J82XGdGdUWYneNQ"],
    ["Adam LZ", "Adam LZ", "UCXIYLgIp6DYZHjmUUUXErmg"],
    ["Braille Skateboarding", "Braille Skateboarding", "UC9PgszLOAWhQC6orYejcJlw"],
    ["Cult Crew", "Cult Crew", "UCUXFXlTfxxykngI4m_LmYWg"],
    ["FTL BMX", "FTL BMX", "UCmJ8nZ_rURw7cQPByQjK59A"],
    ["John Hill", "John Hill", "UCEvzv3C8BR8d6r2VRqqsA_A"],
    ["Jonny Giger", "Jonny Giger", "UCVooVnzQxPSTXTMzSi1s6uw"],
    ["Scotty Cranmer", "Scotty Cranmer", "UCxS2lX7728bTnmK1t21bYlA"],
    ["Skate IQ", "Skate IQ", "UC-Pk-TTaSrDOjkPKQ7C8HXQ"],
    ["Spencer Foresman", "Spencer Foresman", "UCQsNNWoGmf0tN2mi04c7hnA"],
    ["T77 BMX", "T77 BMX", "UCOjwzSdkWx8qh42ggbF5dBQ"],
    ["Aminiakk Fishing", "Aminiakk Fishing", "UC2MXJJeaUQXuktvltA_jWNQ"],
    ["Bama Saltwater", "Bama Saltwater", "UCucMuDjhxzDQ6bDOR1eHv0Q"],
    ["Dryfly Outdoors", "Dryfly Outdoors", "UCfn1mOyO4v5GL4jWEWfC8sg"],
    ["Fisherman's Life", "Fisherman's Life", "UCC7WFw42VnywQRvewSq29eg"],
    ["Fishing with Rod", "Fishing with Rod", "UCArTRQlRblS8XSRxs73_FGQ"],
    ["Scarna Fishing", "Scarna Fishing", "UCrdH-v7wr6nYBl38G2xcR-A"],
    ["The Fish Locker", "The Fish Locker", "UCnfvGJ1TY-BG6-vzoLU1fSw"],
    ["AquariumDomain", "AquariumDomain", "UCrTODZHL0usXr1Y6l_VK9Kw"],
    ["Australian Reptile Park", "Australian Reptile Park", "UCXEA-bmkdoOnx-YnzjNLDSQ"],
    ["Bentley Pascoe", "Bentley Pascoe", "UCKH-Tp3vlWIq4_XiD_6n3NA"],
    ["King of DIY", "Christopher Walker", "UCzmR-zGD3sXj6BB9ZOeyyyQ"],
    ["Danny's Aquariums", "Danny's Aquariums", "UCXemjF1MZJhjshBeFdlU4ug"],
    ["Elle's Reptiles", "Elle's Reptiles", "UCKDHM8V5bGutbLvPyGpRtfw"],
    ["Fish For Thought", "Fish For Thought", "UC7FGRFoYxaTk5CTQ4WTtJOg"],
    ["GoHerping", "GoHerping", "UCxZQfGBeFsz6J_wfFKw-kvA"],
    ["Leopard Gecko", "leopardgecko", "UCpdBIibjN9cdNm6qRLb0cpw"],
    ["MJ Aquascaping", "MJ Aquascaping", "UCZt0DA238-CmgriSgjeTjUA"],
    ["New England Reptile", "New England Reptile Distributors", "UCNE12Avqho69UIse-RonCVQ"],
    ["International Scale Modeller", "International Scale Modeller", "UCERZRnW_I0acIiDsORviL-Q"],
    ["Mecha Gaikotsu", "Mecha Gaikotsu", "UCowMgqWFV83mFHLKo32_O4w"],
    ["PLASMO", "plasmo", "UC6i3jZ4hU-l1n_v_edGcMzg"],
    ["Quick Kits", "Quick Kits", "UCWPk2gm6bRIouyW4pyEw7CQ"],
    ["Real Terrain Hobbies", "Real Terrain Hobbies", "UCJ0ihYQ-HOCbDL69LWnDx3w"],
    ["Scale Model Medic", "Scalemodelmedic", "UCNFwUnVfLwM8THyohoQXBAQ"],
    ["Zaku Aurelius", "ZakuAurelius", "UCAgGBehH9xUCSuGvbatgVzg"],
    ["All New Bricks", "All New Bricks", "UCSMV8NLkBvRpCCVI4OInB0Q"],
    ["Brick Machines", "Brick Machines", "UCly-ZW4hcXU5MPLGpuQBFdA"],
    ["Brick Science", "Brick Science", "UCpQB577lHFyWTyvrS73Ldlg"],
    ["Brick Technology", "Brick Technology", "UCUuvZ0skL2WYZ3rhPMZbfdA"],
    ["Brickcrafts", "Brickcrafts", "UCTGHqw41qk_WyK3wJK7nweg"],
    ["Brickitect", "brickitect", "UC-LJgOHir8UyxoboIe-cQZA"],
    ["Bricksie", "Bricksie", "UC8tsuj8_Is8-_eUCMWHfShA"],
    ["JANGBRiCKS", "JANGBRiCKS", "UCH09uL3dLqsVsOh0XmapzLQ"],
    ["just2good", "just2good", "UCp_mZttcKNIcUBVdi0wTdIA"],
    ["MandR Productions", "MandRproductions", "UCLnr9MzQ_v_a_OPmJkye5lA"],
    ["MiniSuperHeroesToday", "MiniSuperHeroesToday", "UCKCl5WS3xfJ9mU7bdBeGa2Q"],
    ["RJBricks", "rjbricks 1810", "UCNNkLLwjeX2n5f87US8LeaQ"],
    ["Solid Brix Studios", "Solid Brix Studios", "UC_EahESpmOsO_5hAmsNSqlw"],
    ["Z3Cubing", "Z3Cubing", "UCfdLRU02ubhIpmDIh7j9kHA"],
    ["Andy Math", "Andy Math", "UC6KhU3AMLHC-qv7tj0ZJduw"],
    ["Combo Class", "Combo Class", "UC_3urRDzQbfOh2eh1fYfnLQ"],
    ["Cracking The Cryptic", "Cracking The Cryptic", "UCC-UOdK8-mIjxBQm_ot1T-Q"],
    ["Cube For Speed", "Cube For Speed", "UCAcLx67GTdR0-nkS8ZhC3OA"],
    ["CubeHead", "CubeHead", "UC9wvQsn9VGQsX9uFWEuQW4A"],
    ["Cubeorithms", "Cubeorithms", "UCvfwnt0El9Rd-aFdQWGzvug"],
    ["EasiestSolve", "EasiestSolve", "UCYprNW-8iBa4e4_3lyg5_sw"],
    ["J Perm", "J Perm", "UCqTVfT9JQqhA6_Hi_h_h97Q"],
    ["Math Queen", "Math Queen", "UCJG3WmULyY_bZftxF00mXsA"],
    ["Mathematical Visual Proofs", "Mathematical Visual Proofs", "UCT9Fyqn0izh-wX-wDzKBwAA"],
    ["MindYourDecisions", "MindYourDecisions", "UCHnj59g7jezwTy5GeL8EA_g"],
    ["PreMath", "PreMath", "UCXGlEEb1ULN6EGBlk3g1n1w"],
    ["SyberMath", "SyberMath", "UCW4czokv40JYR-w7u6aXZ3g"],
    ["TabletClass Math", "TabletClass Math", "UCglNXzBo6bmKc9otKf-OuGQ"],
    ["The Bright Side of Mathematics", "The Bright Side of Mathematics", "UCdwo4k1RQHTcq_-WS7Cazqg"],
    ["Wrath of Math", "Wrath of Math", "UCyEKvaxi8mt9FMc62MHcliw"],
    ["Bad Friends", "Bad Friends", "UCRBpynZV0b7ww2XMCfC17qg"],
    ["H3 Podcast", "H3 Podcast", "UCLtREJY21xRfCuEKvdki1Kw"],
    ["LongBeachGriffy", "LongBeachGriffy", "UCWiY6fYdxuEe78r-0uFCnhA"],
    ["RDCworld1", "RDCworld1", "UC4G10tk3AHFuyMIuD3rHOBA"],
    ["This Is Important", "This Is Important", "UCVGicrR651osTLV_cd2_NxQ"],
    ["TigerBelly", "TigerBelly", "UCIyIoM_Nd8HtY19fuR_ov2A"],
    ["Trash Taste", "Trash Taste", "UCcmxOGYGF51T1XsqQLewGtQ"],
    ["Unsubscribe Podcast", "Unsubscribe Podcast", "UCEk2RXhmy1ocxgGK-zNU-sQ"],
    ["Wizards With Guns", "WizardsWithGuns", "UCfJxmjbygyA5KEdzzZv6Pbw"],
    ["Tested", "Adam Savage’s Tested", "UCiDJtJKMICpb9B1qf7qjEOA"],
    ["Amateur Chemistry", "Amateur Chemistry", "UCfCpaK7yb4g1Mih4jC262sQ"],
    ["Breaking Taps", "Breaking Taps", "UC06HVrkOL33D5lLnCPjr6NQ"],
    ["byte sized engineering", "byte sized engineering", "UCtVgFluK-MmGpQoE7VCxa6w"],
    ["ChemicalForce", "ChemicalForce", "UCqONNjBkukcc2yXbmHL8niQ"],
    ["Chronova Engineering", "Chronova Engineering", "UC6DhSUKasPbBLCSdPcGBxww"],
    ["Cutting Edge Engineering Australia", "Cutting Edge Engineering Australia", "UC2wdo5vU7bPBNzyC2nnwmNQ"],
    ["Practical Engineering Australia", "Practical Engineering Australia", "UCAK3X_yAuxrQo_6q_mzPK8w"],
    ["Thoisoi2", "Thoisoi2 - Chemical Experiments!", "UC3j3w-oUtIAm_KI857ydvUA"],
    ["1st Class Maths", "1st Class Maths", "UCxfkOonfIpu6XCba7W0LbcQ"],
    ["Flipping Physics", "Flipping Physics", "UCYqACVYl0c0BhlVN6X2HIMg"],
    ["Insights into Mathematics", "Insights into Mathematics", "UCXl0Zbk8_rvjyLwAR-Xh9pQ"],
    ["Let's Do Math", "Let's Do Math", "UCW5diHfMyIPW3XNFzh4-1SA"],
    ["Oxford Mathematics", "Oxford Mathematics", "UCLnGGRG__uGSPLBLzyhg8dQ"],
    ["Parth G", "Parth G", "UC9lztld5qPi-6WZ9_QIVR6g"],
    ["Physics High", "PhysicsHigh", "UCFtAsDXpzJVpvgTxnlhHbQA"],
    ["Amoeba Sisters", "Amoeba Sisters", "UCb2GCoLSBXjmI_Qj1vk-44g"],
    ["Armando Hasudungan", "Armando Hasudungan", "UCesNt4_Z-Pm41RzpAClfVcg"],
    ["Med School Insiders", "Med School Insiders", "UC3VWbWk8qDBiF0741izgpQg"],
    ["MedCram", "MedCram - Medical Lectures Explained CLEARLY", "UCG-iSMVtWbbwDDXgXXypARQ"],
    ["Microbehunter", "Microbehunter", "UCDpKY8-oz5PWlBPNzNsbLug"],
    ["Stated Clearly", "Stated Clearly", "UC_cznB5YZZmvAmeq7Y3EriQ"],
    ["Zero To Finals", "Zero To Finals", "UCwZEjeak8ychtv2Unng5W2A"],
    ["Dr. Tracey Marks", "Dr. Tracey Marks", "UCL2QpphEeZFYwk6-WXD6hpA"],
    ["Kati Morton", "Kati Morton", "UCzBYOHyEEzlkRdDOSobbpvw"],
    ["Dr. Ramani", "Ramani Narasimhan", "UCOn9NZ6fb6rXMcLR3Co491A"],
    ["Sprouts", "Sprouts", "UC-RKpEc4eE9PwJaupN91xYQ"],
    ["Therapy in a Nutshell", "Therapy in a Nutshell", "UCpuqYFKLkcEryEieomiAv3Q"],
    ["Garys Economics", "Garys Economics", "UC5Ghe5TBQGYIOANuiNW4hDQ"],
    ["How Money Works", "How Money Works", "UCkCGANrihzExmu9QiqZpPlQ"],
    ["Money & Macro", "Money & Macro", "UCCKpicnIwBP3VPxBAZWDeNA"],
    ["Rule #1 Investing", "Rule #1 Investing", "UCA8P3Rgfjn0IFZL4bmrKbrg"],
    ["The Money Guy Show", "The Money Guy Show", "UC9vUu4vlIlMC0dHQCTvQPbg"],
    ["Coffeehouse Crime", "Coffeehouse Crime", "UCcUf33cEPky2GiWBgOP-jQA"],
    ["Explore With Us", "EXPLORE WITH US", "UCJWKjrrUh2KL1d3zXQW79cQ"],
    ["Kendall Rae", "Kendall Rae", "UCKBaL17hXLGJvi2KZKpja5w"],
    ["Leonard French", "Leonard French", "UCdfj2UoSOP7dlRwe0jawDjQ"],
    ["Eleanor Neale", "OUTLORE with Eleanor Neale", "UCFMbX7frWZfuWdjAML0babA"],
    ["Stephanie Soo", "Stephanie Soo", "UCo9ZZ04kIhN_8xGxvnjaduQ"],
    ["Steve Lehto", "Steve Lehto", "UCMljRGC0eBJrxbUorWEnasg"],
    ["That Chapter", "That Chapter", "UCL44k-cLrlsdr7PYuMU4yIw"],
    ["Chart Maps", "Chart Maps", "UCuJNAH8Jn2S1WP_TRc0QL3g"],
    ["Geography and Space", "Geography and Space", "UCmjvfHgVn6h6j9gWqiVEAVg"],
    ["Geography Geek", "Geography Geek", "UCFaSR7gUU39qJe-eDSiGY0A"],
    ["Geography King", "Geography King", "UCZ6Qas2nqiX98L0NwqfVT7A"],
    ["KhAnubis", "KhAnubis", "UCs_bV79AmugXVvjaASibPnw"],
    ["The Geography Bible", "The Geography Bible", "UC4lnpEse_SnqheLmcbbumig"],
    ["City Beautiful", "City Beautiful", "UCGc8ZVCsrR3dAuhvUbkbToQ"],
    ["Distant Signal", "Distant Signal", "UCW3ztjFA4AoU4pXCTKb4rMQ"],
    ["Oh The Urbanity", "Oh The Urbanity!", "UCN5CBM1NkqDYAHgS-AbgGHA"],
    ["Big Old Boats", "Big Old Boats", "UCUM0WOtnJVCmNUFkNGd-rGA"],
    ["Casual Navigation", "Casual Navigation", "UC5_HIscbiDZM0dMX-nCksuA"],
    ["Oceanliner Designs", "Oceanliner Designs", "UCsE8PTncfn2Vga48jH46HnQ"],
    ["10th Generation Dairyman", "10th Generation Dairyman", "UCNgolUwyOgZZDUoIeSyojpw"],
    ["Gardener Scott", "Gardener Scott", "UCWsI0LmiDyezbnN2JCL4P9w"],
    ["Gold Shaw Farm", "Gold Shaw Farm", "UCjl3zDun9SazYI0UWWu6_1A"],
    ["GrowVeg", "GrowVeg", "UC9r61qohBg1qgGty4_WzojA"],
    ["Huw Richards", "Huw Richards", "UCeaKRrrpWiQFJJmiuon2WoQ"],
    ["MIgardener", "MIgardener", "UCVGVbOl6F5rGF4wSYS6Y5yQ"],
    ["Millennial Farmer", "Millennial Farmer", "UCp0rRUsMDlJ1meYAQ6_37Dw"],
    ["SaskDutch Kid", "SaskDutch Kid", "UC0iNuhadNDm2nIqLTao85YQ"],
    ["Self Sufficient Me", "Self Sufficient Me", "UCJZTjBlrnDHYmf0F-eYXA3Q"],
    ["Beekeeping Made Simple", "Beekeeping Made Simple", "UCoYVlnLz2TjO1bz93Gn9uig"],
    ["David Burns", "David Burns", "UCcilAnkcu67nJwNlgqVKdXw"],
    ["Frederick Dunn", "Frederick Dunn", "UCVmPauAlOLKR9QZzFKn-uFw"],
    ["Justin & Bee", "Justin & Bee", "UCmpTPByKBhoj3mtcWEg5yMA"],
    ["Kamon Reynolds", "Kamon Reynolds Beekeeping", "UCkoAuqRakc1TtvXxL4Kr76Q"],
    ["The Bush Bee Man", "The Bush Bee Man", "UCC0xzN4rrvqvNdZRGFPn-rg"],
    ["Guelph Honey Bee Centre", "University of Guelph Honey Bee Research Centre", "UC3mjpM6Av4bxbxps_Gh5YPw"],
    ["Vino Farm", "Vino Farm", "UC-xczyljpDKuM00-45OUrvg"],
    ["Badgerland Birding", "Badgerland Birding", "UCPOxZjoHULhsO95SRN4ScPg"],
    ["Bird Nuggets", "Bird Nuggets", "UCO4yGJQP1HwMgBvV7riQnlA"],
    ["Lesley the Bird Nerd", "Lesley the Bird Nerd", "UCDjdXwT-KrFPsqOSg4KL8Nw"],
    ["Christian Schaffer", "Christian Schaffer", "UCcEH1uSjWiKpYp4B2lShqlA"],
    ["Joe Robinet", "joerobinet", "UCJ_UjZ4VNXJVOkDRXtUynSw"],
    ["Keep Your Daydream", "Keep Your Daydream", "UCEhJLsShZt8McryMf_DHLZQ"],
    ["Living The Van Life", "Living The Van Life", "UCwc-4z3oQd7SNM2r_WFzrSQ"],
    ["Nate Murphy", "Nate Murphy", "UCQUpY4R-0N_pHmbCX2I4WPA"],
    ["Camping with Steve", "Steve Wallis", "UCSnqXeK94-iNmwqGO__eJ5g"],
    ["Wild RV Life", "Wild RV Life", "UC54BGutpqXAFs-KVkiSlqrA"],
    ["Xander Budnick", "Xander Budnick", "UCDoJIpPvtEwFvfNXsZvCqKw"],
    ["HOA SURF", "HOA SURF", "UCVwMJFYbGfl-t1g42KuHZRg"],
    ["Johnathan Buckhouse", "Johnathan Buckhouse", "UC_i8SQjQOrPUpD3tpjMEuAw"],
    ["Nikolai Schirmer", "Nikolai Schirmer", "UCy1a9TTEuEgfH9Py9sTVqdQ"],
    ["Rise & Alpine", "Rise & Alpine", "UCXc5nJEq7dG8psQi9rIVX8A"],
    ["Ryan Knapton", "Ryan Knapton", "UCSf2blWn3fKJmjtZQOMfsGw"],
    ["Search of Snowboarding", "Search of Snowboarding", "UCaeWo4uteXQJNTMJbyl6tjA"],
    ["SnowboardProCamp", "SnowboardProCamp", "UCtDdB-mu47GeMOroAQOb0Sg"],
    ["Stab: We like to surf", "Stab: We like to surf", "UCsG5dkqFUHZO6eY9uOzQqow"],
    ["Surf Simply", "Surf Simply", "UC8bEqBo6HUYBETZZS2AsMlg"],
    ["Surfing With Noz", "Surfing With Noz", "UCoicMEw3njXscfwHlaAJVcQ"],
    ["Anna Hazelnutt", "Anna Hazelnutt", "UCyGqObd717uKwGWf_KdNbXw"],
    ["Bouldering Bobat", "Bouldering Bobat", "UCIRjdHLsHq6xdtAHAmoueqg"],
    ["Dave MacLeod", "davemacleod", "UCRa1axD7ZoOKytHD2jeIe7g"],
    ["Eric Karlsson", "Eric Karlsson", "UCgtOMaHBiYvsRYZ77utf8FQ"],
    ["Hannah Morris Bouldering", "Hannah Morris Bouldering", "UCd41X9UCCXAgruATzShEl4w"],
    ["Hooper's Beta", "Hooper's Beta", "UCsqZk5V2d44TNLRFSI5aVfg"],
    ["Lattice Training", "Lattice Training", "UCMQzIsi7kwz1_xZjqNhz9kw"],
    ["Mike Boyd Climbs", "Mike Boyd Climbs", "UCcUQgjlYTq0T01mYq4n9USQ"],
    ["Movement for Climbers", "Movement for Climbers", "UC6-rliFvsdCUTZndrZTQjMA"],
    ["rockentry", "rockentry", "UC_Vh9oXcLZs6YRaAEC9zhIw"],
    ["Bernardo Faria BJJ Fanatics", "Bernardo Faria BJJ Fanatics", "UCtXtqlLdZYZm3060qVExXkA"],
    ["Chewjitsu", "Chewjitsu", "UCGCZBBvu7ZnqHYHuScODbAQ"],
    ["DadBod Judo", "DadBod Judo", "UC70x0We6E16ouimsmTKijyA"],
    ["Efficient Judo", "Efficient Judo", "UC1CsWk5MTssfFt6rb7CXKKA"],
    ["Jordan Teaches Jiujitsu", "Jordan Teaches Jiujitsu", "UCexKjyhZ5EvBTWyg6U6e5Og"],
    ["Judo On Line", "Judo On Line", "UCr5AAA3lc9ikG5IUs8pAxUQ"],
    ["Karate Culture", "Karate Culture", "UCayr5nz5sJRrOPT55CzOFxw"],
    ["Knight Jiu-Jitsu", "Knight Jiu-Jitsu", "UCDaSNu2fM3JL4VdlSwcFtOw"],
    ["Let's Do Taekwondo", "Let's Do Taekwondo", "UCSFd6ZDA-pBw6VGBl99Bs7A"],
    ["Matt Arroyo Jiu Jitsu", "Matt Arroyo Jiu Jitsu", "UC_qwyBcWFKqCotbrDqkjXPQ"],
    ["Stephan Kesting", "Stephan Kesting", "UCXpu025o8edxR9b4NMbH11A"],
    ["Actualol", "Actualol", "UCO-hn9MJOu7pOUdGSabKGvA"],
    ["BoardGameBollocks", "BoardGameBollocks", "UCJpdYc5lit139dzwIqyf3Mg"],
    ["BoardGameCo", "BoardGameCo", "UCUKEGjiSoFnemBsCLKrdeJA"],
    ["House Rules Games", "House Rules Games", "UC0sKkI9QbAsONwWfM0A7Saw"],
    ["Rahdo", "Rahdo Runs Through", "UCoLvU6o3JnE341uPAQ9KCUQ"],
    ["Tabletop Turtle", "Tabletop Turtle", "UCtSceS-m9i8WU7zNJJJu_0Q"],
    ["The Dice Tower", "The Dice Tower", "UCiwBbXQlljGjKtKhcdMliRA"],
    ["Watch It Played", "Watch It Played", "UCGK9n7svoIjuaQfRIBJXkqQ"],
    ["Critical Role", "Critical Role", "UCpXBGqwsBkpvcYjsJBQ7LEQ"],
    ["Dungeon Dad", "Dungeon Dad", "UCLtPX8KiXi_hyMNTFxlHNAQ"],
    ["Dungeon Dudes", "Dungeon Dudes", "UCQDKouT6G_6P1eBIfkTkC-w"],
    ["Dungeon Soup", "Dungeon Soup", "UCKTwTio3tOv713CnIcxyLhA"],
    ["Ginny Di", "Ginny Di", "UCe5KNXqT7970K8vkHb5BQ5Q"],
    ["KamSandwich", "KamSandwich", "UC2buJRIGgvkpMpaaCyaIqGA"],
    ["Matt Colville", "Matt Colville", "UCkVdb9Yr8fc05_VbAVfskCA"],
    ["Puffin Forest", "Puffin Forest", "UCUpkp-6fXuG9dqfoJ99XTmw"],
    ["Runesmith", "Runesmith", "UCweFJojRAFuxyYxe4KHL8vw"],
    ["Taking20", "Taking20", "UCly0Thn_yZouwdJtg7Am62A"],
    ["XP to Level 3", "XP to Level 3", "UC1YDVwTL5M_TVivEdTbfKrA"],
    ["Zee Bashew", "Zee Bashew", "UCCXR2kCo7Lcw_BKwWxo09kw"],
    ["Alfonso Dunn", "Alfonso Dunn", "UCoBapgfK_m6G7airg1rdn8w"],
    ["Drawfee", "Drawfee Show", "UCoal_hpPIPAnWlG-kWHLheA"],
    ["Flashgitz", "Flashgitz", "UCNnKprAG-MWLsk-GsbsC2BA"],
    ["MeatCanyon", "MeatCanyon", "UC91V6D3nkhP89wUb9f_h17g"],
    ["Mikey Mega Mega", "mikeymegamega", "UCOvvFK_EhrX9exQ-jkLPg8w"],
    ["OneyPlays", "OneyPlays", "UCO1ITICo8MLHGAXR1uzFwjA"],
    ["RubberRoss", "RubberRoss", "UCUpi4-7EkY1JPWl6e7MGUtQ"],
    ["Sycra", "Sycra", "UC5dyu9y0EV0cSvGtbBtHw_w"],
    ["Busy Works Beats", "Busy Works Beats", "UCHzcS9Hm5dieyRWDMY-earw"],
    ["Home Studio Simplified", "Home Studio Simplified", "UCsnKIsNrvYP4gU92qx22M3g"],
    ["In The Mix", "In The Mix", "UCIcCXe3iWo6lq-iWKV40Oug"],
    ["Make Pop Music", "Make Pop Music", "UCvARrwO4x0VInVZr4pQRB2A"],
    ["MusicianOnAMission", "MusicianOnAMission", "UCkauYKCiPDU83vfO0ncXFyA"],
    ["SadowickProduction", "SadowickProduction", "UCj0-W75RL3AS_psDlWBqu1w"],
    ["Sonic Academy", "Sonic Academy", "UCS972vXt4jnzkMlvHngalEg"],
    ["Adit's Guitar Lessons", "Adit's Guitar Lessons", "UCfJXSlrIE0K4oPVcKDrnR6g"],
    ["Cobus", "Cobus", "UCH2soKsl68P0muhdsd1MDCg"],
    ["GuitarLessons365", "GuitarLessons365", "UCvnfBBzEizi1T5unOXNCxdQ"],
    ["Helena Drummer", "Helena Drummer", "UCAZjXNtQ3rLvGIhG7tpIJXw"],
    ["Jared Falk", "jaredfalk", "UC1BbL8FTCZ3oVCR2NaGxv2A"],
    ["Jens Larsen", "Jens Larsen", "UCqepSCHTyWj4BzHxEEUNvlg"],
    ["Kevin Paradis Drummer", "Kevin Paradis Drummer", "UC0EDRIQCc3tNuysn7-LCBFA"],
    ["Music is Win", "Music is Win", "UCshiNtfJ7Dj3nlh41a6M-kg"],
    ["MusicTheoryForGuitar", "MusicTheoryForGuitar", "UCRwIF4NhKQf6tQpnYDcSC5A"],
    ["rdavidr", "rdavidr", "UCNQQY5Ro8Lk6gssOQSSDcfw"],
    ["Ry Naylor Guitar", "Ry Naylor Guitar", "UCExU0en4fG-zkFnY1nwzVhw"],
    ["Scott Paul Johnson", "Scott Paul Johnson | Guitar Lessons", "UCM7inNEZgbA3_ZPp2D6IAlw"],
    ["Steve Stine Guitar Lessons", "Steve Stine Guitar Lessons", "UC3mdd4zMNosEVKQic4g7_JQ"],
    ["Tomo Fujita", "Tomoyuki Fujita", "UCe2OJ09kz2MEl6k4nsCMP6Q"],
    ["Ceci Dover", "CECI DOVER vocal coach .Online singing school", "UCf-GWfVtbdHNNdhdYw1t3iw"],
    ["Hannah Bayles", "Hannah Bayles", "UCPLilbt5ar2oxyGuvxxYnSg"],
    ["Honest Vocal Coach", "Honest Vocal Coach", "UCYerstciIftuRh5dCzK6dsA"],
    ["New York Vocal Coaching", "New York Vocal Coaching", "UCcxo5COqhVc84JYS_bRdLyg"],
    ["Rebecca Vocal Athlete", "Rebecca Vocal Athlete", "UClLLgUzJ-blYmmxLvv-hkGw"],
    ["Tara Simon Studios", "Tara Simon Studios", "UC6ZUvKkpzxy10Vz89nEE6FQ"],
    ["The Fairy Voice Mother", "The Fairy Voice Mother", "UCHckp_IDDJozvL4nKaV1Gug"],
    ["Throga", "Throga - Vocal Gym", "UC01j-4Q2TUyppuhNJ7pnWdA"],
    ["De mi Rancho a Tu Cocina", "De mi Rancho a Tu Cocina", "UCJjyyWFwUIOfKhb35WgCqVg"],
    ["Jauja Cocina Mexicana", "Jauja Cocina Mexicana", "UCVZsY1CF9VwLTKgs9YLQkXw"],
    ["Maangchi", "Maangchi", "UC8gFadPgK2r1ndqLI04Xvvw"],
    ["Marion's Kitchen", "Marion's Kitchen Food", "UCaVq7guf-Ad5lE-fke3nftA"],
    ["Middle Eats", "Middle Eats", "UCWj_rUMGYCP0DjffybE2nbg"],
    ["NOT ANOTHER COOKING SHOW", "NOT ANOTHER COOKING SHOW", "UCuL-5ytBmu6KG0BwjSFaD0g"],
    ["Pailin's Kitchen", "Pailin's Kitchen", "UC27C_HWo-UmKkdWGsRJZ8EA"],
    ["Seonkyoung Longest", "Seonkyoung Longest", "UCIvA9ZGeoR6CH2e0DZtvxzw"],
    ["The Mediterranean Dish", "The Mediterranean Dish", "UCVn4warYFHUopwaO4uR--jw"],
    ["Vincenzo's Plate", "Vincenzo's Plate", "UCcsSowAamCLJv-xeF9geXoA"],
    ["La Brigade - Street Food", "La Brigade - Street Food", "UCng1vc76Vb8rxGc3znCwVrQ"],
    ["Moroccan Street Food", "Moroccan Street Food", "UCoGHx46Zn7VIQL-PVfUAvMA"],
    ["Street Food Hunter", "STREET FOOD HUNTER", "UCPur_DD1jxzHLF8FxYa4wNg"],
    ["Street Food Journey", "STREET FOOD JOURNEY", "UCc10FHcTr3QnIVw2BRf2BZg"],
    ["The Food Ranger", "The Food Ranger", "UCiAq_SU0ED1C6vWFMnw8Ekg"],
    ["Travel Thirsty", "travelthirsty", "UCoNXJ7A73HapSpJUaUgfofw"],
    ["Choki", "Choki", "UCoOJhQHVjtRM1ObXX7xiXHA"],
    ["Dianxi Xiaoge", "Dianxi Xiaoge", "UCQG_fzADCunBTV1KwjkfAQQ"],
    ["The Cottage Fairy", "TheCottageFairy", "UCKx5lHJ6Fr5mbT4TYVLh6ng"],
    ["cubicmetre", "cubicmetre", "UCsrxrOtjmWnH5FJhJnkTRBg"],
    ["Earthcomputer", "Earthcomputer", "UCs-KtaAonMPJwn2zgR37Bmw"],
    ["Fallen Breath", "Fallen_Breath", "UCOzX6x_9dyosDBdjcBMdN0A"],
    ["Pallapalla", "pallapalla", "UC9Nfk6H4VxJTBnYnUu3Jc6g"],
    ["RaysWorks", "Rays Works", "UCDi2s0xQrfFwivdmsPiuU_w"],
    ["Skizzleman", "Skizzleman 9000", "UCYdXHOv7srjm-ZsNsTcwbBw"],
    ["Slicedlime", "slicedlime", "UCXoqL7S2DjbrJe5ewfmlDvw"],
    ["ZombieCleo", "ZombieCleo", "UCjI5qxhtyv3srhWr60HemRw"],
    ["Black Plasma Studio", "BLACK PLASMA STUDIO", "UCawEP-InoKYKutsgq_vqIXA"],
    ["Rainimator", "Rainimator", "UCIGl_6GmKR7fPRBBDDRcR0Q"],
    ["Rizzial", "Rizzial", "UCNC1PQJvhIMVyZ0GI_Neoyg"],
    ["Slamacow", "slamacow", "UC2v6_BCurOZ7I7u6SZyAUYw"],
    ["Kharax82", "Kharax82", "UCapAxx_bMPdOEl2SQxg2HAw"],
    ["Lashmak", "Lashmak", "UCE7HSqVe0-fTumbJJn3S5hg"],
    ["McJty", "Mcj Ty", "UCYMg1JQw3syJBgPeW6m68lA"],
    ["PwrDown", "PwrDown", "UCYyRRWyMLSMCfKiIvfWYvkw"],
    ["Sbeev", "Sbeev", "UC2TiXlAJMU_QI2XQnYypdtQ"],
    ["The Recursive", "The Recursive", "UC0t-WA2tlHRjOI9Pb6OTTmQ"],
    ["Vazkii", "vazkii", "UCBsJxJIBK6WGEKSYuE9SuPQ"],
    ["Azpaz Roblox", "Azpaz Roblox", "UCYvBLRoaY2gN-DgaKfYK6EQ"],
    ["Cutie The Bunny", "Cutie The Bunny", "UCAy3SbSn9988JS8KCQreF9A"],
    ["HyperCookiie", "HyperCookiie", "UC6A96C6lMKBwn1kzUs3meHg"],
    ["Kawaii Kunicorn", "Kawaii Kunicorn", "UC58otONbfRjWcYjlJvHaYfw"],
    ["LilyGumdrop", "LilyGumdrop", "UCDHjnXk5eODYhB1_uOX9Y5g"],
    ["Moody Unicorn Twin - Roblox", "Moody Unicorn Twin - Roblox", "UCw8kOfFI6F8CspoeHhDdOaA"],
    ["Myamberr", "Myamberr", "UCu7d9DIn_MITN8_PjvVfWDw"],
    ["Nocta Roblox", "Nocta Roblox", "UCfDvTQvlpvLb94Z5pjSXe4g"],
    ["Payleey", "Payleey", "UCoL07yB3j2ByGuT8Btpxf3A"],
    ["RealRosa", "RealRosa", "UCcBp619T2m6kTlfqBP6UyLw"],
    ["Get Indie Gaming", "Get Indie Gaming", "UCylVqS5Hk_i175AyCeYKT2w"],
    ["Iron Pineapple", "Iron Pineapple", "UC477Kvszl9JivqOxN1dFgPQ"],
    ["Nookrium", "Nookrium", "UCwX8RD5ivBjTm1QHIv7fm_Q"],
    ["Retromation", "Retromation", "UC4Xj6emHTXnKHUq8btUuN6A"],
    ["Splattercat", "Splattercatgaming", "UC8nZUXCwCTffxthKLtOp6ng"],
    ["Wanderbots", "Wanderbots", "UC2wac-sRkNMPSFEnaOHCL3g"],
    ["Welonz", "Welonz", "UC_FfTzJh1Y4cIyjCj1xlUeQ"],
    ["My Life in Gaming", "My Life in Gaming", "UCpvtp7mH0Cdq8FQUxcjDq0Q"],
    ["Odd Tinkering", "Odd Tinkering", "UCf_suVrG2dA5BTjJhNLwthQ"],
    ["RetroRGB", "RetroRGB", "UCLPIbBCKVH2uKGm5C4sOkew"],
    ["The Game Chasers", "The Game Chasers", "UC78PzEVn5zWK4No0dPQHVQw"],
    ["The Retro Future", "The Retro Future", "UCefAbzsWZE4uXU-mqQMrr4Q"],
    ["TheCod3r", "TheCod3r", "UCeHILuUwWmHDQqbocxUvVoA"],
    ["Voultar", "Voultar", "UCiUAFHtzv_2xJHEjWIk1fOw"],
    ["Buffalo Pinball", "Buffalo Pinball", "UCIHXNgmql6U2CHahFwlArow"],
    ["Dead Flip", "DEAD FLIP", "UC2r-cdMGgmKrVkQ-xjOBfnA"],
    ["IE Pinball", "IE Pinball", "UCznpufaRmCg2w-QE5rO2hRQ"],
    ["John's Arcade", "John's Arcade Game Reviews & Tech", "UC0zwTpEMt8IsETC7mv9Tt3g"],
    ["Pinball Network", "Pinball", "UC04hUGuy_poa__hHOW8OGUQ"],
    ["Aquachigger", "Aquachigger", "UCv61IAZLDELwk2Kk5hfX0mg"],
    ["DirtFishing", "DirtFishing", "UCMDvKM43RgKLu71i-D24AAg"],
    ["Nicola White Mudlark", "nicola white mudlark - Tideline Art", "UC2K7yEwPIcPaQT5FM78dpyw"],
    ["Relic Recoverist", "Relic Recoverist", "UC9D3lVCpT6kljc61gm6h_Yg"],
    ["Mudlarking", "Ronny A Asirie", "UCHLNZEhsmoeVTTdl2fv724g"],
    ["Geocaching", "Geocaching", "UC6NY68EiT1430CkWZJ7Yg7Q"],
    ["HikingGuy", "HikingGuy.com", "UCeR8sH3N4MMnYKiSC1gcV5w"],
    ["MyLifeOutdoors", "MyLifeOutdoors", "UCmor-2SRB1E9dHMbcr397_Q"],
    ["Fossil Hunter", "Fossil Hunter", "UCvZjKQW-VsBw0FhhKSVJZ_Q"],
    ["Gneiss Name", "Gneiss Name", "UCCk6atPf8zBPd-5C7rgEkRg"],
    ["Myron Cook Geology", "Myron Cook Geology", "UC4gs8rXqG5G15QYhtNeM0EQ"],
    ["Nick Zentner", "Nick Zentner", "UC4szl4Ra1ZD3m80wJP40UBA"],
    ["Rockhounding", "Rocks", "UC6y8ZLF-xw4Eo7TeSonDI8Q"],
    ["Shawn Willsey: Geology Explained", "Shawn Willsey: Geology Explained", "UCB1t-8MBhxyDVabeUcTj0Zw"],
    ["AstroBackyard", "AstroBackyard", "UCn3npsPixgoi_xLdCg9J-LQ"],
    ["Astrobiscuit", "Astrobiscuit", "UCxXlxVmarXu3n340ah5xwqA"],
    ["Cuiv The Lazy Geek", "Cuiv, The Lazy Geek", "UC65vvpQDX5rymeqrYt-Bb1g"],
    ["Lukomatico", "lukomatico", "UCoSH-fZpPSP8sGCnylNCNRQ"],
    ["Nebula Photos", "Nebula Photos", "UCO_gBdHekc74feh0bWqKJ1Q"],
    ["Max Velocity", "Max Velocity - Severe Weather Center", "UCvBVK2ymNzPLRJrgip2GeQQ"],
    ["Pecos Hank", "Pecos Hank", "UCAQpSHsgUcNt6uCOjpgD8kw"],
    ["Reed Timmer", "Reed Timmer", "UCV6hWxB0-u_IX7e-h4fEBAw"],
    ["Ryan Hall, Y'all", "Ryan Hall, Y'all", "UCJHAT3Uvv-g3I8H3GhHWV7w"],
    ["Airline Videos", "AIRLINE VIDEOS", "UCZpB0MKAHs4k_TTpHllCLSQ"],
    ["Big Jet TV", "BIG JET TV", "UCkQef3Fidr7tm3gNuXgGKPw"],
    ["Just Planes", "Just Planes", "UCr8T9rFNMB3tLAW2TSFZc2A"],
    ["PlanesTV", "PlanesTV", "UCt15-P7HWMVXImmysnse6HQ"],
    ["Car Wizard", "Car Wizard", "UC2TTf3i4wwsRW8ex1zRXH8A"],
    ["Hand Tool Rescue", "Hand Tool Rescue", "UCasG9kJWi1eVxM0QkyqKVJQ"],
    ["LegitStreetCars", "LegitStreetCars", "UCT-2OPZT6P8j4nEKW3DXpOA"],
    ["my mechanics", "my mechanics", "UCMrMVIBtqFW6O0-MWq26gqw"],
    ["WatchJRGo", "WatchJRGo", "UCvv2vYEtk7VSR5iE30WsNbQ"],
    ["Doodle On A Motorcycle", "Doodle On A Motorcycle", "UCRFJclFblUdyXGdKLuWsfGQ"],
    ["FortNine", "FortNine", "UCNSMdQtn1SuFzCZjfK2C7dQ"],
    ["Itchy Boots", "Itchy Boots", "UCEIs9nkveW9WmYtsOcJBwTg"],
    ["MCrider", "MCrider - Motorcycle Training", "UCC4gEs8RahtTYiBqsiziudQ"],
    ["Spicy110", "Spicy110", "UCYvISrDIb0csPaKaY2x9UVA"],
    ["Yammie Noob", "Yammie Noob", "UCkegEsZItEPQNItECCZA_pw"],
    ["ItsJackFPV", "ItsJackFPV", "UCpjUH1fu11g5qh6y6lR8Z_A"],
    ["Johnny FPV", "Johnny FPV", "UC7O8KgJdsE_e9op3vG-p2dg"],
    ["Kevin Talbot", "Kevin Talbot (Valentine)", "UCH2_Jj8m4Zbe26UMlGG_LVA"],
    ["Mr. Steele", "Mr. Steele", "UC1dsqW1yjjKcM09rwP9YoEw"],
    ["Rotor Riot", "Rotor Riot", "UCemG3VoNCmjP8ucHR2YY7hw"],
    ["Scarce FPV", "Scarce FPV", "UC1EN7_RuqBMUDBDs0dXUraQ"],
    ["Le Drib", "SuperDrib", "UCHxiKnzTyzE9Qez8ZGpQbPQ"],
    ["Tomley RC", "Tomley RC", "UCSgcnNUXj1466tP-bm2ZdGA"],
    ["Boulder Creek Railroad", "Boulder Creek Railroad", "UCjRkUtHQ774mTg1vrQ6uA5A"],
    ["Everard Junction", "EverardJunction", "UCpOcgNqc3JFMhR2L3hHd4ww"],
    ["Model Railroad Academy", "Model Railroad Academy", "UCDGvkl-xHjhDT005ewxwaGw"],
    ["Model Railroad Hobbyist", "Model Railroad Hobbyist (MRH Media)", "UCSqUkqVT9Vh-4Sy5wRtZqwg"],
    ["Fly With Greg", "Fly With Greg", "UCqcTRjUGEiAumD-K9_Nw05A"],
    ["Flybubble Paragliding", "Flybubble Paragliding", "UCEXbbmFPL2pPWVsWwBXGflQ"],
    ["KiteLife", "KiteLife.com", "UCtv795TNS1YWqKBZgFKzuUA"],
    ["Paragliding Addiction", "Paragliding Addiction", "UCTaIJ3Y4ANBwzz5umkennsQ"],
    ["Passion Paragliding", "Passion Paragliding", "UCCL7-FFT8rjzG9lMXGEtwXQ"],
    ["Board Game Design Lab", "Board Game Design Lab", "UCE086xjvG2NNVaoUfuMw7dA"],
    ["Stonemaier Games", "Stonemaier Games", "UCowWjmYzhSTC4YZ--ZnaYNw"],
    ["Dogen", "Dogen", "UCSX0NhNdBA-ZnEFkYFzdw4A"],
    ["Grace Mandarin Chinese", "Grace Mandarin Chinese", "UCC_fdR7zZ_5SU--xuOrEdKw"],
    ["Japarrot!", "Japarrot!- Let's Learn Japanese", "UCOk9XUAOmj1HCxgNXkouUEQ"],
    ["Language Simp", "Language Simp", "UCYNyKRHBzd7UPRUtDhofUKg"],
    ["Learn Japanese with Tanaka san", "Learn Japanese with Tanaka san", "UCvryaJCRHcTVjOC_DcuYxGg"],
    ["Learn Spanish with Asmae", "learn spanish with asmae", "UCkIebF1pf2iRSX3e1JtQYvQ"],
    ["Mochi Real Japanese", "Mochi Real Japanese", "UC6osmdwI3-oh_XKzkW-i8SA"],
    ["Spanish After Hours", "Spanish After Hours", "UCfG2VhlQgy5bHGmkpeKcjVA"],
    ["Speak Japanese Naturally", "Speak Japanese Naturally", "UCSbH_BPR_AoARW6RDYLlLog"],
    ["Spring Spanish", "Spring Spanish - Learn Spanish with Chunks", "UCjnIhuq24374DetprE-6dQg"],
    ["The Language Tutor - Spanish", "The Language Tutor - Spanish", "UC_GFwrcNlXh92xA8iKFT2WA"],
    ["Xiaoma", "xiaoma", "UCSzKJW5owSMOWOmSYFA-9Mw"],
    ["Yoyo Chinese", "Yoyo Chinese", "UCSJyGe2H0C9q6QH0-hH04zw"],
    ["Laoma Chris", "口语老炮儿马思瑞 Laoma Chris", "UC8FnQA_ZSeHwxAX9igzyeCg"],
    ["Chef Billy Parisi", "Chef Billy Parisi", "UCH1kIzuOiRii_OwMet-DBZg"],
    ["Chef Jack Ovens", "Chef Jack Ovens", "UCqRdvREgI2qLnKtiMfswzZQ"],
    ["Downshiftology", "Downshiftology", "UCYidQwKhM3WTDKpT8pwfJzw"],
    ["Helen Rennie", "Helen Rennie", "UCdTLhjAGVI_XDAuXrobtI6Q"],
    ["Josh Cortis", "Josh Cortis", "UCT0tsC9JF5pLZX4dXqe1_ag"],
    ["Sarah Hart Meal Prep", "Sarah Hart | Freezer Meal Prep", "UCy00eYxM4iCY9mQGzxWeALw"],
    ["Struggle Meals", "Struggle Meals", "UCEYPpXizLO3a5rLBMlIMsFQ"],
    ["Artisan Bread with Steve", "artisanbreadwithstev", "UCZdfub88-4D0Jc_V4T_yNrA"],
    ["Bake with Jack", "Bake with Jack", "UCTVR5DSxWPpAVI8TzaaXRqQ"],
    ["Baker Bettie", "Baker Bettie", "UCzAVICRgB_fWgDHXYkUmIfw"],
    ["Foodgeek", "Foodgeek", "UC7eLtGAzNECUqurqMdiNYJg"],
    ["Kitty Tait", "kittytaitbaker", "UCbMfP2sWn7WFGnwq5JyNKww"],
    ["Proof Bread", "Proof Bread", "UCPYHRKEqMycep7r5kO-1org"],
    ["Sally's Baking", "Sally's Baking Recipes", "UCXSCbnLpg23d7WU5bIOAsBg"],
    ["The Perfect Loaf", "The Perfect Loaf", "UC5vka_cSdWFBKFyJU_jMvrQ"],
    ["2 Guys & A Cooler", "2 Guys & A Cooler", "UCdnBWzYQfkql-o460NTL1Tw"],
    ["Gavin Webber", "Gavin Webber", "UCE31MqUy6nIMJ_f8y4R3_AA"],
    ["Alternative Brewing", "Alternative Brewing", "UCNCg231F4jeJ6DjjcYv0MGg"],
    ["Daddy Got Coffee", "Daddy Got Coffee", "UCu7x43fFlwbBykF1r04T_wQ"],
    ["James Hoffmann", "James Hoffmann", "UCMb0O2CdPBNi-QqPk5T3gsQ"],
    ["Lance Hedrick", "Lance Hedrick", "UCR2_8uHyWcTSV6iIw6BN4rg"],
    ["Mei Leaf", "Mei Leaf", "UCaHBABJFMRAtnKhQp2Cu5BQ"],
    ["Morgan Eckroth", "Morgan Eckroth", "UCEkuogE57xac9EPZ3EZwWIg"],
    ["The Coffee Chronicler", "The Coffee Chronicler", "UCRX8EMfveYR35Z8PGmlYnpw"],
    ["Anders Erickson", "Anders Erickson", "UCEK-PgJHg4Jupi7k7re0qGg"],
    ["Cocktail Chemistry", "Cocktail Chemistry", "UC-o0CfpOyFJOfyWKtqS1hZQ"],
    ["How To Drink", "How To Drink", "UCioZY1p0bZ4Xt-yodw8_cBQ"],
    ["The Educated Barfly", "The Educated Barfly", "UCu9ArHUJZadlhwt3Jt0tqgA"],
    ["Tipsy Bartender", "Tipsy Bartender", "UCaDY8WjYWy36bnt0RVzSklw"],
    ["Camp Cooking", "Camp Cooking", "UC07USE5weW-7k4TVIyYxPQA"],
    ["Blippi Wonders", "Blippi Wonders - Educational Cartoons for Kids", "UC_dpB5SImaseMZpLu8s-r7w"],
    ["Canticos", "Canticos - Bilingual Nursery Rhymes & Kids Songs", "UCFJJziTVsiIVSyRKvXHX37g"],
    ["Crash Course Kids", "Crash Course Kids", "UCONtPx56PSebXJOxbFv-2jQ"],
    ["Homeschool Pop", "Homeschool Pop", "UCfPyVJEBD7Di1YYjTdS2v8g"],
    ["Jack Hartmann", "Jack Hartmann Kids Music Channel", "UCVcQH8A634mauPrGbWs7QlQ"],
    ["Learn Bright", "Learn Bright", "UCKCsVSA5THlkHbnkZTPm6-g"],
    ["Nat Geo Kids", "Nat Geo Kids", "UCXVCgDuD_QCkI7gTKU7-tpg"],
    ["Numberblocks", "Numberblocks", "UCPlwvN0w4qFSP1FllALB92w"],
    ["Peekaboo Kidz", "Peekaboo Kidz", "UCB7u3w8o8Tu8ve1LBfIvtkA"],
    ["Smile and Learn", "smileandlearn", "UCiUT5GjtL4Y5BbG3oEWMOuw"],
    ["Vooks", "Vooks - Stories and Read Alouds for Kids", "UCGfA6UdZEmpIwBZ4btAKkgA"],
    ["avogaado", "avogaado", "UCyYpUbPPyVW7rCl_IVvwfOg"],
    ["Cloud Wolf", "Cloud Wolf", "UCsQsu5n_5GkoYZEVF3Fs-PA"],
    ["Purplers", "Purplers", "UCt2z9lQN3jTztbjDHCW8qTg"],
    ["Rediscover Redstone", "Rediscover Redstone", "UCmNiq_yU-D5ZouLmxbxLNRQ"],
    ["SimplySarc", "SimplySarc", "UCI4Ppudb5EGHNpIYQPVpKdw"],
    ["B21", "B21", "UCLainkiZ4VF07BR5ZVL1mOA"],
    ["Linkzzey", "Linkzzey", "UC2bxcqfXBUAGs6UbQxT6wmw"],
    ["The Backlogs", "The Backlogs", "UC6LBo0GXFaUtf-mWccqfw-w"],
    ["TheBestCubeHD", "TheBestCubeHD", "UCTiCPFd6qqBIWTN4xTVPsyw"],
    ["Wildez", "Wildez", "UCDEw2C8HnDV_Em6wOuj06HA"],
    ["Zafir", "Zafir", "UClyckhxAZHkKZuPzagJrmmQ"],
    ["eret", "eret", "UCRZHnzvT4qdMiBGD4gNlqxw"],
    ["Joey Graceffa", "Joey Graceffa", "UCGCPAOQDZa_TTTXDr5byjww"],
    ["SGC Barbierian", "SGC Barbierian", "UCkzBtDRxuG4dh98f8sn1C5Q"],
    ["stacyplays", "stacyplays", "UC2c6FqF4olAZ7LodVEUueNQ"],
    ["Fingees", "Fingees", "UCYjTMQZ0OJRdchRDNrfO69Q"],
    ["Johnny Minecraft", "Johnny Minecraft", "UCWVSknuLPIRVGWf-4bFKT4Q"],
    ["Noob Builder - Minecraft", "Noob Builder - Minecraft", "UCvH_CzsPqlSpmOgRkFNdo0Q"],
    ["Vrumpo", "Vrumpo", "UC-gegyNdtUkHX7L4shXAFcA"],
    ["Wilson", "Wilson", "UC0JfhV6l5qZJKRUovFAMw8A"],
    ["Zozo", "Zozo", "UCmrCKY8VWRxz8QLovVmgTKg"],
    ["CubeINC", "CubeINC", "UCMt7QccSCUZgp-qrLLYVybA"],
    ["Euina", "Euina", "UCAhVvZi3ZEgNDSmLKPsKsKA"],
    ["llxllie", "llxllie", "UCg3l7vLT_h79mUeQeaf99Qw"],
    ["LuTuTu", "LuTuTu", "UCFKwASpt-58XgabursEsHXQ"],
    ["Maeva Games Videos", "Maeva Games Videos", "UCDCOZfdCMzB4RVWy3BVMk4A"],
    ["REDKILL Roblox", "REDKILL Roblox", "UC6-JRITFPtrWxaBHLygbhRQ"],
    ["Roblox Animal Games", "roblox animal games", "UCZpltd4b1Mem8pKV9Rgwhng"],
    ["Roblox TV", "Roblox TV", "UCAEN4riOzeXFmhOcEhqc2NQ"],
    ["Boundary Break", "Boundary Break", "UCHTnEwQKNwm49CQeCVZogMw"],
    ["DidYouKnowGaming", "DidYouKnowGaming", "UCIVmyfvsWvjOLQrB04As8kQ"],
    ["EpicNameBro", "EpicNameBro", "UCI6keWArpxmfeiuAATv7jZw"],
    ["Hawkshaw", "Hawkshaw", "UC47GDLUPXADaa69O2AqJQ9A"],
    ["SmoughTown", "SmoughTown", "UCcvGOIuFH6befwVyElnMI_A"],
    ["VaatiVidya", "VaatiVidya", "UCe0DNp0mKMqrYVaTundyr9w"],
    ["Zullie the Witch", "Zullie the Witch", "UC4JL8XJ9dxqfvzTM8L5Sl3w"],
    ["Crowbcat", "Crowbcat", "UCYZtp0YIxYOipX15v_h_jnA"],
    ["NeverKnowsBest", "NeverKnowsBest", "UC1fKT0wuhchtclPqpdWEnHw"],
    ["Second Wind", "Second Wind", "UC1wZGocgLvopgOqBUFCyIJA"],
    ["The Gaming Historian", "THE GAMING HISTORIAN", "UCnbvPS_rXp4PC21PG2k1UVg"],
    ["ThorHighHeels", "ThorHighHeels", "UCilouT5irlCNn2imcCDhhJQ"],
    ["Warlockracy", "Warlockracy", "UCW-HBBzxn7URXPHzWiZTq_A"],
    ["Longplay Archive", "LongplayArchive", "UCM8XzXipyTsylZ_WsGKmdKQ"],
    ["MKIceAndFire", "MKIceAndFire", "UC1bwliGvJogr7cWK0nT2Eag"],
    ["NintendoComplete", "NintendoComplete", "UC1hYTBZ0dFjntk9PQf0ld6g"],
    ["AdamCYounis", "AdamCYounis", "UC08QfQDLAd9D7aYPFgBUIng"],
    ["ConcernedApe", "ConcernedApe", "UClLilfnwQ_8LoGVpjo4SP3g"],
    ["MortMort", "MortMort", "UCsn9MzwyPKeCE6MEGtMU4gg"],
    ["Penusbmic", "Penusbmic", "UCjU-rielI7RsX1hqsCQdfhw"],
    ["PixelPete", "PixelPete", "UCUuJ2x6xtkCq1CVSgInGxgw"],
    ["Flight Sim School", "Flight Sim School", "UC0mOglSE1iP_ll7rIZrIuSA"],
    ["habie147", "habie147", "UC-FHoOa_jNSZy3IFctMEq2w"],
    ["LewDix Aviation", "LewDix Aviation", "UCPiPmwDammRsj7ZIzKyc74A"],
    ["Nathie", "Nathie", "UCrJ6nAyzf6TXQHZegblxfmg"],
    ["SadlyItsBradley", "SadlyItsBradley", "UC1xcV34QaE2icXZ21eSvSSw"],
    ["That Flight Sim Channel", "That Flight Sim Channel", "UC5dnn8mkl6roG0-UYjEe-YA"],
    ["Thrill Seeker SA", "Thrill Seeker SA", "UCrZOdB3GomdxpPKpuoMAjJg"],
    ["UpIsNotJump", "UpIsNotJump", "UCFLwN7vRu8M057qJF8TsBaA"],
    ["Virtual Reality Oasis", "Virtual Reality Oasis", "UCsmk8NDVMct75j_Bfb9Ah7w"],
    ["VR Flight Sim Guy", "VR Flight Sim Guy", "UCtr084FH7rX9rUKTAlZFKXA"],
    ["Wright Sim", "Wright Sim", "UCtGP1kTdi260Uga_uYlfJjg"],
    ["Espen Helland", "Espen Helland", "UCKGLNC3RJIpqdaPN5S1d_9Q"],
    ["Morten Hilmer", "Morten Hilmer", "UCYzMdQa5aD6dnKHLdBxDMkw"],
    ["Pangolin Wildlife Photography", "Pangolin Wildlife Photography", "UCnLpK6G1cSFtunEgs2TsCnw"],
    ["Simon d'Entremont", "Simon d'Entremont", "UCH6acC9jnug-mI4vdGvuDbA"],
    ["Tin Man Lee", "Tin Man Lee - Wildlife Photographer", "UCH7aet_OB9luA62QiHF9XRg"],
    ["WildlifePhotog", "WildlifePhotog", "UCINjKPpDDsZ2Yvdotxl_Pmw"],
    ["Circle H Scuba", "Circle H Scuba", "UCrGXQcLNlAH-MQOgzIjnVDQ"],
    ["Deep Dive With Ian", "Deep Dive With Ian", "UCWBjfl2vHQZNilQ9EOJUGDw"],
    ["Dive SAGA", "Dive SAGA - Scuba diving", "UCkADALL6YXv8sMv2JCO8sXw"],
    ["Dive Talk", "DIVE TALK", "UCb9sy84UQUOAL5To0IPotpw"],
    ["Jonathan Bird", "Jon Bird", "UCYNlw7nfSksH-v8p8ic2rOA"],
    ["Scuba Diving Tips", "Scuba Diving Tips", "UCCdq7U3-JOLVLwQDZQiHHtQ"],
    ["Sidemount Scuba Diving", "Sidemount Scuba Diving", "UCjsSs8Nf74v-Q7xXbeaNDaQ"],
    ["Acorn To Arabella", "Acorn To Arabella", "UCAiDWnTP0WB1xCp6uuUo0VA"],
    ["Gone with the Wynns", "Gone with the Wynns", "UCBo9TLJiZ5HI5CXFsCxOhmA"],
    ["Sail Life", "Sail Life", "UC5xDht2blPNWdVtl9PkDmgA"],
    ["Sailing Magic Carpet", "Sailing Magic Carpet", "UCF4xKWRRSuOo4pkOgn91Tdg"],
    ["Sailing Uma", "Sailing Uma", "UCXbWsGV_cjG3gOsSnNJPVlg"],
    ["Sampson Boat Co", "Sampson Boat Co", "UCg-_lYeV8hBnDSay7nmphUA"],
    ["White Spot Pirates", "WhiteSpotPirates", "UCkYfFeySHGN4DPrOc9So7PA"],
    ["Beach Fishing", "Beach fishing", "UCUakTFiW1pw6SSmnSjjY6Eg"],
    ["EliasVFishing", "EliasVFishing", "UCaI2LcrXcedc5AbtvM00OXg"],
    ["Extreme Philly Fishing", "Extreme Philly Fishing", "UCN87Pgwb2j03o6VoywPSJQg"],
    ["Flukemaster", "Flukemaster", "UC-tTFCtvfH9sr7R0CbwAEbw"],
    ["SurfFishing", "Richard Pepe", "UCGqc0e_jlBTndVdW-M-l2Lg"],
    ["Shore Fishing", "shorefishing", "UCDm3h774H-p0wg9yXO0xD4Q"],
    ["AirVuz", "AirVuz", "UCM3rmJjq4cZdhtPeIH3RFqA"],
    ["Basil FPV", "Basil FPV", "UCryBF-ruNkjBnY359NVfITw"],
    ["Billy Kyle", "Billy Kyle", "UCIExVohZChd5Z40z8uqdz6A"],
    ["Davide FPV", "Davide FPV", "UCPi3_vy36_spVondvsZlAQg"],
    ["FPV Geek", "FPV Geek", "UCPyWSO4ScTL0gVA8Aval_CA"],
    ["FPV Vegan", "Fpv Vegan", "UCGPy3U3wMvXuFPxQUEW7utw"],
    ["Jev FPV", "Jev FPV", "UCAJXw-FZ7Bs_EjwftbH2OlA"],
    ["MCK FPV", "MCK FPV", "UCFJdwOewIZBv3dDJmhtVn1g"],
    ["Original DoBo", "OriginaldoBo", "UCRFzPAm9-Ci1AdaDejvEi0g"],
    ["SCRAYZOR FPV", "SCRAYZOR FPV", "UCgDwi9MlsjuFs2hEA_wTXow"],
    ["4xOverland", "ASPW 4xOverland", "UCLL44RCPuw8XIslZBB8jf6A"],
    ["Everide", "eveRide", "UCBn8MR2Gyc_Ee50y_4ECfaQ"],
    ["MotoGeo", "MotoGeo", "UCdl-mzSkTtqAqed7CRNcD5Q"],
    ["Overland Journal", "overlandjournal", "UCcmrCCFfaaGIkalnhzSV4tg"],
    ["TheTopher", "TheTopher", "UCD4NnnbISbr4dvmmzQxC2bA"],
    ["Bicycle Touring Pro", "Bicycle Touring Pro", "UCCGE4MRedy8pXEdJb9Vsx-g"],
    ["Bikepacking", "Bikepacking", "UCrDqdxk6CAcL593sdfItFhw"],
    ["CyclingAbout", "CYCLINGABOUT", "UCGamtiY212YK76rDI4IhCGg"],
    ["GCN", "Global Cycling Network", "UCuTaETsuCOkJ0H_GAztWt0Q"],
    ["Path Less Pedaled", "RussandLaura “PathLessPedaled” Pathlesspedaled", "UCUj9DwVzoM0HAvkCd6aUHbg"],
    ["Ben Parkes", "Ben Parkes", "UCZPqG0yh_xPm2AyLjffbDvw"],
    ["Kofuzi", "kofuzi", "UCe43pe3w4L6w3tNMRkWiJBA"],
    ["Run4Adventure", "Run4Adventure", "UCGMbTnk82pK0vmITB5LtiPw"],
    ["The Running Channel", "Zachary Liles", "UCX7dV4OPDSutwMUauSD5AAA"],
    ["GTN", "Global Triathlon Network", "UCsiPOWDFhzJZbKASB0Yr6Pg"],
    ["Taren's MōTTIV Method", "Taren's MōTTIV Method", "UC1AKDrz2GvLxD29W9tow66g"],
    ["Team Charles-Barclay", "Team Charles-Barclay", "UC6PP69DCmBwMCPf9RSSTNTg"],
    ["Effortless Swimming", "Effortless Swimming", "UCKoeXneqNktkY1ijItuKFBQ"],
    ["Fares Ksebati", "Fares Ksebati", "UChaZYqHG3YPWIHHDmZI7lDw"],
    ["MySwimPro", "MySwimPro", "UCCHXc9Vp6RhPD8xb8LvX2-g"],
    ["Phlex Swim", "Phlex Swim", "UCeyKlO638IIz4Xnm7OzjcDQ"],
    ["Rocket Swimming", "Rocket Swimming", "UCAW7Df1gt8H0UbYXXzMXPYQ"],
    ["Swimming Paul", "Swimming Paul", "UCA12ZFqWhDt5FzZfieS2IOA"],
    ["Decent Rowing", "Decent Rowing", "UCG90_VRHhnhKvQ8WF_a0HLw"],
    ["Rowing Stronger", "Rowing Stronger", "UCrcg2CKIAtLcwK8u__GVFjg"],
    ["Golf Sidekick", "Golf Sidekick", "UCaeGjmOiTxekbGUDPKhoU-A"],
    ["Good Good", "Good Good", "UCfi-mPMOmche6WI-jkvnGXw"],
    ["Peter Finch Golf", "Peter Finch Golf", "UCFoez1Xjc90CsHvCzqKnLcw"],
    ["Essential Tennis", "Essential Tennis - Lessons and Instruction for Passionate Players", "UCeCmnibUIaXUI1WEbUO7lVw"],
    ["Feel Tennis", "Feel Tennis Instruction", "UCTK9oKMGU0XIQpLJYDs45fw"],
    ["Intuitive Tennis", "Intuitive Tennis", "UCtak3C1t8k3u8CVzVGYvemA"],
    ["Tennis Evolution", "Tennis Evolution", "UCPHbNsR8QmVSED8yRARf9Ww"],
    ["Top Tennis Training", "TOPTENNISTRAINING", "UCT4PpIx1TWzgzi4gZKaZamA"],
    ["Malcolm Moore", "Malcolm Moore", "UCqyZMlq1g_IPez-weFh6-xA"],
    ["Ski Tips", "SKI", "UCyid5FUxuRerh3FNS_ypTSg"],
    ["Snowboard Addiction", "Snowboard Addiction", "UCX9chJwW7gL93LIcC3xP2uQ"],
    ["Stomp It Tutorials", "Stomp It Tutorials", "UC1Ho5YvHCtyReazatbhBowA"],
    ["Paul Rabil", "Paul Rabil", "UCGMEwmTEHMhRZg1revBjxzw"],
    ["Break from Life", "Break from life", "UCca4FZ1cTzJCp4bTTDdXOTg"],
    ["Bullhitters", "Bullhitters", "UCkiE8MSlf1jIylxkRqQhUlw"],
    ["Darts Decoded", "Darts Decoded", "UC75hnc19ixRzbn_6vkdaj-Q"],
    ["Darts Review Channel", "Darts Review Channel", "UCFOUzs58B7425JEDXkBLoGQ"],
    ["Edgar TV Darts", "Edgar TV Darts", "UCwBnfBPiRXFlpN6IKka1y0w"],
    ["The Bunting Effect", "The Bunting Effect", "UC9hv-KoW4b32govwlOIHW1w"],
    ["TheSnookerChannel", "TheSnookerChannel", "UCp4NO4TCF3eIgTtoaSzkoqQ"],
    ["Worldwide Darts", "Worldwide Darts", "UCvwUl8uqNjyPslXu0Na3tEQ"],
    ["ABT Lofi Music", "ABT Lofi Music", "UCfAI7E7zUUTI1SXrhXy3CMQ"],
    ["Aesthetic Lofi", "Aesthetic Lofi", "UCsh-8ZRSB5vfTsIrpoOhClA"],
    ["Chill with Taiki", "Chill with Taiki", "UCKdURsjh1xT1vInYBy82n6g"],
    ["Chillhop Music", "Chillhop Music", "UCOxqgCwgOqC2lMqC5PYz_Dg"],
    ["College Music", "College Music", "UCWzZ5TIGoZ6o-KtbGCyhnhg"],
    ["Little Soul", "Little Soul", "UCdTB4hMadQoqVaDiunBIkmQ"],
    ["Lofi Fruits Music", "Lofi Fruits Music", "UC6j-6HfEq9bu42UG4gAoyRA"],
    ["Soothing Relaxation", "Soothing Relaxation", "UCjzHeG1KWoonmf9d5KBvSiw"],
    ["Study To Success", "Study To Success", "UC01sF0wMt4tB2O9krpJ_8Tg"],
    ["The Bootleg Boy", "the bootleg boy", "UC0fiLCwTmAukotCXYnqfj0A"],
    ["iskall85", "iskall85", "UCZ9x-z3iOnIbJxVpm1rsu2A"],
    ["BadBoyHalo", "BadBoyHalo", "UC0lkCn7D--uMrtwAXRj_cdw"],
    ["Purpled", "Purpled", "UC9Q3suSdhaOYiGgN3L9BJwg"],
    ["Slogo", "Slogo", "UCHdMK5Ef2El8KbD3L_WgANg"],
    ["Foolish Gamers", "Foolish Gamers", "UCrvF7crv7U50zCnam5tmyng"],
    ["Illumina", "IlluminaHD", "UCYsOW2PkoNjdYol4ej8OYLw"],
    ["videogamedunkey", "videogamedunkey", "UCsvn_Po0SmunchJYOWpOxMg"],
    ["CaseOh", "CaseOh", "UC63anZxfVGHUEmfBAf5w7pw"],
    ["WILDCAT", "WILDCAT", "UC-kOXc3gBwksVfmndSEz7jg"],
    ["The Completionist", "The Completionist", "UCPYJR2EIu0_MJaDeSGwkIVw"],
    ["Alpharad", "Jacob Alpharad", "UCBODyKF0JMbUd6D9Bklyzbw"],
    ["Niko Omilana", "Niko Omilana", "UCdcUmdOxMrhRjKMw-BX19AA"],
    ["Outdoor Boys", "Outdoor Boys", "UCfpCQ89W9wjkHc8J_6eTbBg"],
    ["Jordan Matter", "Jordan Matter", "UCKaCalz5N5ienIbfPzEbYuA"],
    ["The Bucket List Family", "The Bucket List Family", "UCuAHfJyWROB4XRReS43EWUw"],
    ["The LaBrant Fam", "The LaBrant Fam", "UC4-CH0epzZpD_ARhxCx6LaQ"],
    ["Mythical Kitchen", "Mythical Kitchen", "UCXGR70CkW_pXb8n52LzCCRw"],
    ["Danny Gonzalez", "Danny Gonzalez", "UCSUf5_EPEfl4zlBKZHkZdmw"],
    ["Noel Miller", "Noel Miller", "UCuTQDPUE12sy7g1xf1LAdTA"],
    ["Chicken Shop Date", "Amelia Dimoldenberg", "UCyQ-DUV6lZgoL8wiPusYiUg"],
    ["Matt Rife", "Matt Rife", "UC2mKA8JTOCeodl9bEK7w42Q"],
    ["Charlie Berens", "Charlie Berens", "UConQeJRfaLwJ9LbXBS5nhxQ"],
    ["Bill Wurtz", "bill wurtz", "UCq6aw03lNILzV96UvEAASfQ"],
    ["Viva La Dirt League", "Viva La Dirt League", "UCchBatdUMZoMfJ3rIzgV84g"],
    ["LEMMiNO", "LEMMiNO", "UCRcgy6GzDeccI7dkbbBna3Q"],
    ["Anton Petrov", "Anton Petrov", "UCciQ8wFcVoIIMi-lfu8-cjQ"],
    ["Be Smart", "Be Smart", "UCH4BNI0-FOK2dMXoFtViWHw"],
    ["Objectivity", "Objectivity", "UCtwKon9qMt5YLVgQt1tvJKg"],
    ["Zach Star", "Zach Star", "UCpCSAcbqs-sjEVfk_hMfY9w"],
    ["Cleo Abram", "Cleo Abram", "UC415bOPUcGSamy543abLmRA"],
    ["Hank Green", "Hank Green", "UCOT2iLov0V7Re7ku_3UBtcQ"],
    ["Atomic Shrimp", "Atomic Shrimp", "UCSl5Uxu2LyaoAoMMGp6oTJA"],
    ["Technology Connections", "Technology Connections", "UCy0tKL1T7wFoYcxCe0xjN6Q"],
    ["iFixit", "iFixit", "UCHbx9IUW7eCeJsC4sBCTNBA"],
    ["ShortCircuit", "ShortCircuit", "UCdBK94H6oZT2Q7l0-b0xmMg"],
    ["DIY Perks", "DIY Perks", "UCUQo7nzH1sXVpzL92VesANw"],
    ["Simone Giertz", "Simone Giertz", "UC3KEoMzNz8eYnwBC34RaKCQ"],
    ["NetworkChuck", "NetworkChuck", "UC9x0AN7BWHpCDHSm9NiJFJQ"],
    ["Two Minute Papers", "Two Minute Papers", "UCbfYPyITQ-7l4upoX8nvctg"],
    ["ThePrimeagen", "ThePrimeagen", "UC8ENHE5xdFSwx71u3fDH5Xw"],
    ["engineerguy", "engineerguy", "UC2bkHVIDjXS7sgrgjFtzOXQ"],
    ["Top Gear", "Top Gear", "UCjOl2AUblVmg2rA_cRgZkFg"],
    ["Savagegeese", "savagegeese", "UCgUvk6jVaf-1uKOqG8XNcaQ"],
    ["AutoAlex", "Autoalex Cars", "UCqWFLuBLPiaeNzYAek6BOmA"],
    ["Mat Armstrong", "Mat Armstrong", "UCcLYOTz3ct6_lk9iLToxxAw"],
    ["Hagerty", "Hagerty", "UCLgEVx4mzk3T3mzgbKG54Eg"],
    ["Matt's Off-Road Recovery", "Matt's Off Road Recovery", "UCwdVOry0oNF9WIe_3uCfz9Q"],
    ["SuperfastMatt", "SuperfastMatt", "UCU5adS8d-YX7GbJcnH0x6uA"],
    ["Sarah -n- Tuned", "Sarah -n- Tuned", "UCHSbIfwVuec_BwUrYAqN_qw"],
    ["Jay Leno's Garage", "Jay Leno's Garage", "UCQMELFlXQL38KPm8kM-4Adg"],
    ["The Dodo", "The Dodo", "UCINb0wqPz-A0dV9nARjJlOQ"],
    ["Brave Wilderness", "Brave Wilderness", "UC6E2mP01ZLH_kbAyeazCNdg"],
    ["Animalogic", "Animalogic", "UCwg6_F2hDHYrqbNSGjmar4w"],
    ["True Facts", "Ze Frank", "UCVpankR4HtoAVtYnFDUieYA"],
    ["Wildlife Aid", "Wildlife Aid", "UC2GYlKSMFgAPqVZoFyw5Itg"],
    ["Cincinnati Zoo", "The Cincinnati Zoo & Botanical Garden", "UCE3VoxyYmyQCReOXk2ogsVg"],
    ["Monterey Bay Aquarium", "Monterey Bay Aquarium", "UCnM5iMGiKsZg-iOlIO2ZkdQ"],
    ["Bizarre Beasts", "Bizarre Beasts", "UC9Lp_AA5M2cMGrlvnnIns-g"],
    ["Kamp Kenan", "Kamp Kenan", "UCpKXTEQJDiOtfeLa23_U5hg"],
    ["Michael Le", "Justmaiko", "UCqMIj2r3d_JDcb1WorR5Yjg"],
    ["Khaby Lame", "Khaby. Lame", "UC86suRFnqiw8zN6LIYxddYQ"],
    ["Zhong", "Zhong", "UCyagEfIN1okQ-s996XAqCFQ"],
    ["Bayashi TV", "Bayashi TV", "UCbCJmNKAL85O1VFeD6Wj60g"],
    ["Salt Hank", "salt_hank", "UC7xhiQ2NRIMcU6JJ4_mAr7Q"],
    ["Kallmekris", "Kallmekris", "UCiciOsypkXcqSFqSPd-NRVA"],
    ["Jimmy Rees", "Jimmy Rees", "UCwa2SUnyx1dxC6cXtvJAtbA"],
    ["Josh2Funny", "Josh2Funny", "UC6AIZZlzcP3csZcPgltF22Q"],
    ["Imp And Skizz", "Imp And Skizz", "UCVX2I3KruzTnDTsKXGwbGkw"],
    ["JackSucksAtLife", "JackSucksAtLife", "UCewMTclBJZPaNEfbf-qYMGA"],
    ["SimpleFlips", "SimpleFlips", "UCiYpKsB66LZsk7s4yhxJqlQ"],
    ["Failboat", "Failboat", "UC9mBJdNZxwE-La5vX0Kozvg"],
    ["Arlo Plays", "Arlo Plays", "UCuOEa3K0q94-6U7ypA40BIw"],
    ["SovietWomble", "SovietWomble", "UCQD3awTLw9i8Xzh85FKsuJA"],
    ["TheRussianBadger", "TheRussianBadger", "UCWzLmNWhgeh3h1j-M-Isy0g"],
    ["The Yogscast", "The Yogscast", "UCH-_hzb2ILSCo9ftVSnrCIQ"],
    ["Thinknoodles", "Thinknoodles", "UChd1FPXykD4pust3ljzq6hQ"],
    ["LaurenZside", "LaurenZside", "UCeBnbqt4VRhotq2TQjkIi2A"],
    ["Danny Mullen", "Danny Mullen", "UCqrFrfHOFgAAitEq8IA7-ow"],
    ["Michael McIntyre", "Michael McIntyre", "UCUFrBvQ96A-KeU6NgpemQXA"],
    ["Jimmy Carr", "Jimmy Carr", "UCf9BO33b-MnIxB5y0azrxmg"],
    ["Ricky Gervais", "Ricky Gervais", "UCry7B7DGVgUIa6k4Tis_DJQ"],
    ["Stavros Halkias", "Stavros Halkias", "UC7bouvhSTd2RQwYOi7zq0hQ"],
    ["Mark Normand", "Mark Normand", "UCGmMFJB36GBXTgaLtfGd6Jg"],
    ["Sam Morril", "Sam Morril", "UCTrOYaMDI7QiPnRzwWdYK6Q"],
    ["Trevor Wallace", "Trevor Wallace", "UCc35WvHmQjLE8NN4Y_ITmUQ"],
    ["Fire Department Chronicles", "Fire Department Chronicles", "UCZbWCodPFwH2QQn772QnUxQ"],
    ["EmKay", "EmKay", "UCzEnk4KWFlSj_PjXLz0-GMA"],
    ["LockPickingLawyer", "LockPickingLawyer", "UCm9K6rby98W8JigLoZOh6FQ"],
    ["Simon Clark", "Simon Clark", "UCRRr_xrOm66qaigIbwFLvbQ"],
    ["Huygens Optics", "Huygens Optics", "UC26YLK0OEbLB3TCYxGh8xVQ"],
    ["StarTalk", "StarTalk", "UCqoAEDirJPjEUFcF2FklnBA"],
    ["SciManDan", "SciManDan", "UCRtsZ5Iak9wSLsQLQ3XOAeA"],
    ["BobbyBroccoli", "BobbyBroccoli", "UCSPLhwvj0gBufjDRzSQb3GQ"],
    ["Kevin Powell", "Kevin Powell", "UCJZv4d5rbIKd4QHMPkcABCw"],
    ["Web Dev Simplified", "Web Dev Simplified", "UCFbNIlppjAuEX4znoulh0Cw"],
    ["Traversy Media", "Traversy Media", "UC29ju8bIPH5as8OGnQzwJyA"],
    ["Jim Browning", "Jim Browning", "UCBNG0osIBAprVcZZ3ic84vw"],
    ["Scammer Payback", "Scammer Payback", "UCC9EjyMN_hx5NdctLBx5X7w"],
    ["Strange Parts", "Strange Parts", "UCO8DQrSp5yEP937qNqTooOw"],
    ["Camden Bowen", "Camden Bowen", "UCWGrYXs46kZX0cJh2yC7ORw"],
    ["Car Throttle", "Car Throttle", "UCNBbCOuAN1NZAuj0vPe_MkA"],
    ["EverydayDriver", "EverydayDriver", "UCv-FM9e2vGXIEExo7L-ogOQ"],
    ["Mustie1", "Mustie1", "UCcSeeATlWJJbXpOZRYOfaDg"],
    ["Fab Rats", "Fab Rats", "UCm6Enc4guGzJyAnQmq9BUSw"],
    ["The Grand Tour", "The Grand Tour", "UCZ1Sc5xjWpUnp_o_lUTkvgQ"],
    ["Harry's garage", "Harry's garage", "UCIB5XXHNAWWzTOw6guIMYCg"],
    ["Soup Classic Motoring", "Soup Classic Motoring", "UCl9I7RgD0i7JZ58CK17kKHQ"],
    ["Bad Obsession Motorsport", "Bad Obsession Motorsport", "UCHvBHWBzzB7NyU5tIiEZHBg"],
    ["Autotrader", "Autotrader", "UC5XoIXdf_zeLvaBG3jErFkw"],
    ["Petrolicious", "Petrolicious", "UCgyJPixJl95X1ut3E9K99KA"],
    ["Speed Academy", "Speed Academy", "UCKnM8fn3oiMjXNWFnYCAXlw"],
    ["Dirt Lifestyle", "Dirt Lifestyle", "UCsHjcTCLYpzkGcs_TJPgGkA"],
    ["BleepinJeep", "BleepinJeep", "UCvlG_ZnHoZLPv0CVWOC0a1Q"],
    ["Animal Planet", "Animal Planet", "UCkEBDbzLyH-LbB2FgMoSMaQ"],
    ["Saveafox", "Saveafox", "UCb3KY97ICfIkDJY_p6d7yig"],
    ["Maymo", "Maymo", "UCC7tqA6lA2QRw4BdrAEKFxg"],
    ["Tucker Budzyn", "Tucker Budzyn", "UCNSzfesc7IgWZwg4n6uXr1A"],
    ["Cole and Marmalade", "Cole and Marmalade", "UCvmijL-eepDVHYSJHDY3d6w"],
    ["Doug the Pug", "Doug the Pug", "UCVRji0T4saBiMfHu763Ifbg"],
    ["America's Funniest Home Videos", "America's Funniest Home Videos", "UC_zEzzq54Rm0iy7lmmZbCIg"],
    ["AntsCanada", "AntsCanada", "UCONd1SNf3_QqjzjCVsURNuA"],
    ["Chandler's Wild Life", "Chandler's Wild Life", "UCLiU3BzWeBoQjCgeu1kL8Bw"],
    ["PrehistoricPetsTV", "PrehistoricPetsTV", "UC7IFjqhYP1RBn_n4nOtWvBg"],
    ["Georgia Aquarium", "Georgia Aquarium", "UCCHvyiHdlh78vwUTHMw6NFQ"],
    ["San Diego Zoo", "San Diego Zoo", "UCC5NfQ6Mf0dq_eEwv4P_hWA"],
    ["Chester Zoo", "Chester Zoo", "UCZ9UagJLiMdBIFOHYwT7eLA"],
    ["Lexi Hensler", "Lexi Hensler", "UC-O9o5coq8iFSVthivq__tw"],
    ["LARRAY", "LARRAY", "UCt_DaLB_NDqPVxezyvcfRtg"],
    ["Chris Ramsay", "Chris Ramsay", "UCrPUg54jUy1T_wII9jgdRbg"],
    ["SeanDoesMagic", "SeanDoesMagic", "UC3IjgjgWtpLTCrR0shGXKVg"],
    ["MagicofRahat", "MagicofRahat", "UCCsj3Uk-cuVQejdoX-Pc_Lg"],
    ["Bella Poarch", "Bella Poarch", "UCCY_8y1FjtOegxKB4s2bWqw"],
    ["Celine Dept", "Celine Dept", "UC1a2ZCw7tugRZYRMnecNj3A"],
    ["Sipover", "Sipover", "UCIDQSqdVuNwtfRMKqfX-o7g"],
    ["Branzy", "Branzy", "UCk56ama_RvUkMzexS8I9SIQ"],
    ["PopularMMOs", "PopularMMOs", "UCpGdL9Sn3Q5YWUH2DVUW1Ug"],
    ["LoverFella", "LoverFella", "UCt6XC9hvuZtlxfDYvI1WAEg"],
    ["Jet Lag: The Game", "Jet Lag: The Game", "UCxkM67T_Iele-mRVUiBkRqg"],
    ["Sorted Food", "Sorted Food", "UCfyehHM_eo4g5JUyWmms2LA"],
    ["HowToBasic", "HowToBasic", "UCR4s1DE9J4DHzZYXMltSMAg"],
    ["LOOK MUM NO COMPUTER", "LOOK MUM NO COMPUTER", "UCafxR2HWJRmMfSdyZXvZMTw"],
    ["Low Level", "Low Level", "UC6biysICWOJ-C3P4Tyeggzg"],
    ["Game Maker's Toolkit", "Game Maker's Toolkit", "UCqJ-Xo29CKyLTjn6z2XwYAw"],
    ["Max0r", "Max0r", "UCfgh3Ul_dG6plQ7rzuOLx-w"],
    ["Parotter", "Parotter", "UCG6NHS34ujpuokyx008jgzQ"],
    ["JudeLow", "JudeLow", "UC2gufCjSyNihNbOEZE50bwQ"],
    ["Forrestbono", "Forrestbono", "UCT4oXolSaPqL5T5TXqmPQ2A"],
    ["Ryguyrocky", "Ryguyrocky", "UCHRTfR2r0Ss3UjFyw7gSA-A"],
    ["Kolanii", "Kolanii", "UC_GDu2QH3kp6vJlgEYyqjUA"],
    ["TrixyBlox", "TrixyBlox", "UC4UNqGYuB2q49GzGD_CBIVQ"],
    ["Zaypixel", "Zaypixel", "UCyKUzAzeTuwxNrZ4AcugbMw"],
    ["Sjin", "Sjin", "UCpu8dLHavjMi1a5jgT9ycMA"],
    ["Jettism", "Jettism", "UCFujw0ymih91KliNMnELgmQ"],
    ["Red Arcade", "Red Arcade", "UCHZZo1h1cI1vg4I9g2RqOUQ"],
    ["GameSprout", "GameSprout", "UCt8CdzMEoTie3iix3KmvV7A"],
    ["Elanip", "Elanip", "UCntCTaM2Jz1sLN3iRwabpMA"],
    ["Oh Long Johnson", "Oh Long Johnson", "UCdQdmd81Mw0Qx-GJn7ExJRw"],
    ["Maximilian Dood", "Maximilian Dood", "UCOgaIuQYGr6ow_jbote4BKA"],
    ["Purplecliffe", "Purplecliffe", "UCrer50j4M2Lv9wda2ZpqzRA"],
    ["Zeltik", "Zeltik", "UCudx6plmpbs5WtWvsvu-EdQ"],
    ["HappyDays", "HappyDays", "UCWcUE-K-Ou5Axk6beLQAPjQ"],
    ["RetroGamingNow", "RetroGamingNow", "UCTWbP-2W-_6mzWLg2oZmT7Q"],
    ["OSS CHALLENGE", "OSS CHALLENGE", "UCx1prWrMNDAInA97EU2QUEg"],
    ["Stay Wild", "Stay Wild", "UClQ3NafOy_42dJ0toK3QUKw"],
    ["A1 ADVENTURE", "A1 ADVENTURE", "UCseLoxQAxjLbVha3IaQOjOA"],
    ["JStu", "JStu", "UCZpRTwgtk1H0cUAWrHZ1gzg"],
    ["JustDustin", "JustDustin", "UCau_n8AK1uk3Ys5bEnRAoqg"],
    ["isaacwhy", "isaacwhy", "UC-yfMLscSY3vP_PKC1Z5B0w"],
    ["Fowler's Makery and Mischief", "Fowler's Makery and Mischief", "UC2h_ncHoP2v6OO_zFsMuOPQ"],
    ["Back 2 Basics Adventures", "Back 2 Basics Adventures", "UCEpl_q2OEDwUllLKhkjV9Zw"],
    ["Key & Peele", "Key & Peele", "UCdN4aXTrHAtfgbVG9HjBmxQ"],
    ["ailaughatmyownjokes", "ailaughatmyownjokes", "UC_ID-A3YnSQXCwyIcCs9QFw"],
    ["Studio C", "Studio C", "UCsZXuHKonP9utl5q2hFCkgA"],
    ["American High", "American High", "UCrMabu7HclTiDf5ZAgjHxqQ"],
    ["Aakash Gupta", "Aakash Gupta", "UCAYum5hCyfkSH5T3vSD_kwQ"],
    ["Isaac Butterfield", "Isaac Butterfield", "UC-wBAxgUX9P0fXZ6-D0frRA"],
    ["DarrenLevyOfficial", "DarrenLevyOfficial", "UCj7ADiT-RzESYpAd90OeEKA"],
    ["Jimmy Here", "Jimmy Here", "UCfcc8OORrouV1lO_qeIZVNQ"],
    ["Crazy XYZ", "Crazy XYZ", "UCebC4x5l2-PQxg46Ucv9CsA"],
    ["Theory Of Physics", "Theory Of Physics - Anubhav Shrivastava", "UCSrwhbt5DQZgTRnlPZ7EwXw"],
    ["Science and fun", "Science and fun", "UCACU6FM4RgOgX0IHB7dudFA"],
    ["Destiny", "Destiny", "UCIFtADcWrOApqrsinzPoOfA"],
    ["FloatHeadPhysics", "FloatHeadPhysics", "UCGfFUc6eWxfbtjYeun6r9xg"],
    ["ASTRO ALEXANDRA", "ASTRO ALEXANDRA", "UCat04Ip5t8gk_-xMFvPhk3w"],
    ["SEA", "SEA", "UCG9ShGbASoiwHwFcLcAh9EA"],
    ["BriTheMathGuy", "BriTheMathGuy", "UChVUSXFzV8QCOKNWGfE56YQ"],
    ["mryeester", "mryeester", "UCPvRdfUooqCf0zPOYvbBzVA"],
    ["GadgetIn", "GadgetIn", "UC1dI4tO13ApuSX0QeX8pHng"],
    ["Zach's Tech Turf", "Zach's Tech Turf", "UCBS1NUWY7oC6FFHaXQy4zAA"],
    ["Nabeel Nawab", "Nabeel Nawab", "UCgl4mMudw205_I9_jQvG5eA"],
    ["The Coding Sloth", "The Coding Sloth", "UCxVPH8W2ayMey1-b0SY8rBQ"],
    ["DanKamYouKnow", "DanKamYouKnow", "UCbAvigM5RD9nydJQUqKDdbA"],
    ["Unitree Robotics", "Unitree Robotics", "UCsMbp4V8oxzHCMdOUP-3oWw"],
    ["Chigz Tech Reviews", "Chigz Tech Reviews", "UC-v54XQalOcx5yco3aTixrg"],
    ["The 3D Printing Zone", "The 3D Printing Zone", "UCuwjhSZ1dUKIOO8ZnqYrP1g"],
    ["The Detail Geek", "The Detail Geek", "UCAQHQEO4QpI5dXtr3vLoFCg"],
    ["Gumbal", "Gumbal", "UCwn0jaGbgMkYioOWBzMog1Q"],
    ["WD Detailing", "WD Detailing", "UCfP224f7wOyuEtoTh80cNkQ"],
    ["AMMO NYC", "AMMO NYC", "UCYsa8SOy3TkoxI5D17s1u-w"],
    ["Real Mechanic Stuff", "Real Mechanic Stuff", "UC_I2tZMUZTs6z6przhH32hA"],
    ["The Bearded Mechanic", "The Bearded Mechanic", "UCvSuRqKTSHw4c3LCHeuCiiw"],
    ["SOL - Supercars of London", "SOL - Supercars of London", "UCyoSWGYKkusssZWzRrsX4RA"],
    ["DirtFish", "DirtFish", "UCKwIWByGLhE8tuUIjddZt5Q"],
    ["Sonyakisa8 TT", "Sonyakisa8 TT", "UCS56r87Y7q1SrAB-42brE-w"],
    ["We Love Animals", "We Love Animals", "UCz2RMMEv5CNrOKJhs7BvLpw"],
    ["Maasai Sightings", "Maasai Sightings", "UC4aWW13XewnB_izQ-mTAO2w"],
    ["San Antonio Zoo", "San Antonio Zoo", "UC5mVNU5LDNsHe6yoUpewq5A"],
    ["Dāv Kaufman's Reptile Adventures", "Dāv Kaufman's Reptile Adventures", "UCOKkyhX1bXSry1K11KlfEpQ"],
    ["Wildlife SOS", "Wildlife SOS", "UClDVWIdbYk0mCnL9nkRHSxw"],
    ["TOBA AQUARIUM", "鳥羽水族館 TOBA AQUARIUM", "UCQcj-JgG6XA0hGcTYWnK3ig"],
    ["Elli Di Pets", "Elli Di Pets", "UC-LXU4tsyjbz5eHGedtF7gA"],
    ["FailArmy", "FailArmy", "UCPDis9pjXuqyI7RYLJ-TTSA"],
    ["Panda Shorts", "Panda Shorts", "UCEYlNI8wno2Xp7YUNdMN22A"],
    ["Oddly Satisfying", "Oddly Satisfying", "UCCZIevhN62jJ2gb-u__M95g"],
    ["Omeleto", "Omeleto", "UCTMt7iMWa7jy0fNXIktwyLA"],
    ["ALTER", "ALTER", "UCMOB6uDg7e-h8OuCw8dK2_Q"],
    ["Short of the Week", "Short of the Week", "UCyp-EzJrdTOd9uNPvmdst-w"],
    ["MovieCon Animation", "MovieCon Animation", "UCJVfKoXyh7sdV4V0YdYTePg"],
    ["Dangoheart Animation", "Dangoheart Animation", "UC9iDlvBVMyE4sazC_cjaJ2A"],
    ["NotNotBrock", "NotNotBrock", "UCPR6qFG_Jf7z-oZ_mrqOHuA"],
    ["TheNeoCubest", "TheNeoCubest", "UCcV_JGdn_Aw99JW7J2SRBzA"],
    ["Crave", "Crave", "UC7fRN6v5Z0a1fwfbPFz49gQ"],
    ["Ayundaru", "Ayundaru", "UC86rANvO8HkjRotN40eHwNA"],
    ["xKarutaClanx", "xKarutaClanx", "UCZVTAKSm7iwy0xX1FyK1VEQ"],
    ["Justin Wong", "Justin Wong", "UC98DqRRDSGQ0y68XEihDQzw"],
    ["Gianmarco Soresi", "Gianmarco Soresi", "UCCYWagpWEequTwx61dYGT0w"],
    ["OG Crew", "OG Crew", "UCEEYC7-n3iCQSyZBAZOmpEg"],
    ["Misfit Minds", "Misfit Minds", "UCEpHkpv4_CgZIEadjjOv4jA"],
    ["POPPIN' BIRDS", "POPPIN' BIRDS", "UCBneClfpdUZvf6HuSSE--TA"],
    ["Love Furry Friends", "Love Furry Friends - Rescue Channel", "UC0KRQXMqzIkRkt7fzGlV2Qg"],
    ["MobileTechReview", "MobileTechReview", "UCW6J17hZ_Vgr6cQgd_kHt5A"],
    ["Vividen: Paleontology Evolved", "Vividen: Paleontology Evolved", "UCmkkmzfWWf4HzrO8SGO3gjw"],
    ["Level UP", "Level UP", "UCNK813T2BNBwcfDPDTPeMPA"],
    ["GOBELINS", "GOBELINS Paris", "UC-vrN89jIox3XqAKbEMeFgQ"],
    ["wattles", "wattles", "UCsuKgiVb2KJ2sZdrrwoAqsA"],
    ["Anshu Bisht", "Anshu Bisht", "UCPjaNv8GlIamrxCbqincG_g"],
    ["AJTHEBOLD", "AJTHEBOLD", "UC12ClG0_7aPLNdRNNl_4zTA"],
    ["SenpaiExtras", "SenpaiExtras", "UCUkSBEJC33xb-WU-pRimdkg"],
    ["Bulky Star", "Bulky Star", "UC8ZzyNuoZDFeXGDJsB0o-8A"],
    ["Skyes", "Skyes", "UCQC2J9Tw-0_xgiEWe-Zo0uQ"],
    ["ManePear", "ManePear", "UCu-bJoeEhX72x1R3ADEV-eg"],
    ["RODIEENO", "RODIEENO", "UCjBN6VhzOiJr52TayrXKD9A"],
    ["CoffeeFuelledGenius", "CoffeeFuelledGenius", "UCse4ijB3OGm6fWKxEaFvLKw"],
    ["MC Naveed - Minecraft", "MC Naveed - Minecraft", "UCz_yrc3BO9ve7UgDGZn4dig"],
    ["Kubz Scouts", "Kubz Scouts", "UCZBY6V8Lxmwu8gGRBOyO11w"],
    ["IGP", "IGP", "UCBGbTTcgn8AVEsEWdT3tI3Q"],
    ["YuB", "YuB", "UCNpcQ002WElJqT9r--R-Xfg"],
    ["Wirtual", "Wirtual", "UCt-HTfaCUz8QIoknqyXKYiw"],
    ["Fooster", "Fooster", "UC7TIkH-0TzhP1EmSD9QN3xw"],
    ["MadMorph", "MadMorph", "UCBgrughiR6sqygi_oqVdu2g"],
    ["Biffa Plays Indie Games", "Biffa Plays Indie Games", "UCYzO4HZxgXc2UJQD5bIo8AQ"],
    ["Full Squad", "Full Squad", "UCNhcopSj1dbR6nm3QEA5arQ"],
    ["Mully", "Mully", "UC42vK81HwLY-udUEJYz7efg"],
    ["EZScape Speedruns", "EZScape Speedruns", "UC3YgOn-D_cbUb7QiFccV8mQ"],
    ["AMP", "AMP", "UCJbYdyufHR-cxOuY96KIoqA"],
    ["ThatWasEpic", "ThatWasEpic", "UCSrnmu3W6YXWU_85DKT5arg"],
    ["pierson", "pierson", "UCVAbWl3d3XuHY28wU9DoDpA"],
    ["CORE", "CORE", "UC6H8_DvqnEp1tYEp10GzH0g"],
    ["Dude Life", "Dude Life", "UC3U3thfPS3fpfxORwPIfS9g"],
    ["Josh Pieters", "Josh Pieters", "UCpE5VksCvp6lk35MJYlRs5Q"],
    ["Jando", "Jando", "UCtfXidDS0yFb9lx4gfBhQyA"],
    ["Zalmi", "Zalmi", "UCF0Q1KAZafJxuhWdg9PemAA"],
    ["Steven Schapiro", "Steven Schapiro", "UCJv5T2W-D3K3fYO0prgv5uw"],
    ["Sahil Khan NT", "Sahil Khan NT", "UCGptRED3Hf1JCrnRmeckLcA"],
    ["Morgan Jay", "Morgan Jay", "UCeVkzeYJC4Z-SUde9UEJBwQ"],
    ["FLAGRANT", "FLAGRANT", "UC5PstSsGrRwj2o6asQpC4Rg"],
    ["The 85 South Comedy Show", "The 85 South Comedy Show", "UC4m46pCBkMEyy8gk26WKqbA"],
    ["Montreux Comedy", "Montreux Comedy", "UCPHJfLg1VeNBsfzzTszpmmQ"],
    ["Phil Hanley", "Phil Hanley", "UC-r4Tg3nBRALtxJn12fFP_Q"],
    ["Chris Turner", "Chris Turner", "UCw62Qa74SJ4NCdWG3jw7Dfw"],
    ["MC Hammersmith", "MC Hammersmith", "UCw8UgrfJmXtUNKOUIwU-9ZA"],
    ["Mojo Brookzz", "Mojo Brookzz", "UCvWHvXyTOZu9fzS9JzODkCQ"],
    ["Satish Ray", "Satish Ray", "UC_m9amgaxYJaNcOJfbQf-EA"],
    ["Jo Koy", "Jo Koy", "UCI0xqzZrJdNlnsmzD_Fliiw"],
    ["TheDadLab", "TheDadLab", "UCc_-hy0u9-oKlNdMKHBudcQ"],
    ["physicsfun", "physicsfun", "UCVs-1uGf7DWid0GNWgPWLzw"],
    ["PhysicsIsFun", "PhysicsIsFun", "UCNb9vykjjBoUh2EXfBQYR6g"],
    ["Natural World Facts", "Natural World Facts", "UCG5_BraUMNcluZPZ__oOeKg"],
    ["Science Max - Scholastic", "Science Max - Scholastic", "UCbprhISv-0ReKPPyhf7-Dtw"],
    ["Today I Learned Science", "Today I Learned Science", "UCG9dpvZGXwH3juUUHykvR-Q"],
    ["FactTechz", "FactTechz", "UCGdPm5Aq081vVD7ih9jZf6Q"],
    ["Eddie Woo", "Eddie Woo", "UCq0EGvLTyy-LLT1oUSO_0FQ"],
    ["Physics with Elliot", "Physics with Elliot", "UCP3alkHEJhoxTpy3iVON-lg"],
    ["Science Of Infinity", "Science Of Infinity", "UCKWe3mXbIf4KtETT2mvUBdg"],
    ["META PCs", "META PCs", "UCiKNvzMjBFowg5Sj6pevymA"],
    ["Jarrod'sTech", "Jarrod'sTech", "UC2Rzju32yQPkQ7oIhmeuLwg"],
    ["Matt Wolfe", "Matt Wolfe", "UChpleBmo18P08aKCIgti38g"],
    ["Smart Home Solver", "Smart Home Solver", "UCwOBG77Tm8cE24FPxHb_abw"],
    ["PC Builder", "PC Builder", "UC0uAeNHLLuAovOTHI-aOZiQ"],
    ["MobileReviewsEh", "MobileReviewsEh", "UC1hiI8TEoA0db5HhU4gbsUg"],
    ["Retro Tech Dad", "Retro Tech Dad", "UCK252LBdiJMlarfrFl5TItA"],
    ["CalebRated", "CalebRated", "UCGQ3yQ0mbQqO6bY6eqsbjGQ"],
    ["Hipyo Tech", "Hipyo Tech", "UCXlDgfWY2JbsYEam2m68Hyw"],
    ["optimum", "optimum", "UCRYOj4DmyxhBVrdvbsUwmAA"],
    ["throtl", "throtl", "UCCwfRj2zwwmPfphv4Hh9weQ"],
    ["TysyTube Restoration", "TysyTube Restoration", "UCIGEtjevANE0Nqain3EqNSg"],
    ["Yorkshire Car Restoration", "Yorkshire Car Restoration", "UCNEivDpQhAGX6nbzpqPvLIg"],
    ["Tofu Auto Works", "Tofu Auto Works", "UCDqAevmQ5Zdmlr6e67KVEhQ"],
    ["illiminate", "illiminate", "UCEngeu7blnMQ6bOS2TRQLRw"],
    ["Bricks n Cars", "Bricks n Cars", "UCHNJtJySCyf6VKbJL_K8QzA"],
    ["Smpl Builds", "Smpl Builds", "UC4QUrgCbDNfSf5LNHfX2MOA"],
    ["Tall Guy Car Reviews", "Tall Guy Car Reviews", "UCPOhqbK_PFng6OZ13cnwNSg"],
    ["Everything Electric CARS", "Everything Electric CARS", "UCzz4CoEgSgWNs9ZAvRMhW2A"],
    ["RevZilla", "RevZilla", "UCLQZTXj_AnL7fDC8sLrTGMw"],
    ["Aquarium Info", "Aquarium Info", "UCkXVK-XrnwznaqYx0aKGAtg"],
    ["The Fish Guys", "The Fish Guys", "UCaUN4aJSNvlZwA8Do7dSG2w"],
    ["Ali Rescue Pets", "Ali Rescue Pets", "UCSWoze5m93dLj8jUZTPumTA"],
    ["Blakes Exotic Animal Ranch", "Blakes Exotic Animal Ranch", "UCfa9tKlnwb5o8lW_1xhO1xw"],
    ["Dog Whisperer with Cesar Millan", "Dog Whisperer with Cesar Millan", "UCKkgCvvkkMefX-cNTOqAGsA"],
    ["Brian Barczyk", "Brian Barczyk", "UC4zS1wbO81p59CxKL7CQAcA"],
    ["Fishingarrett", "Fishingarrett", "UCwEPk3WoBvBD-ApI8K-VQKA"],
    ["Takis Shelter", "Takis Shelter", "UCkrkMMAyxC9vGNa6ZJYyscg"],
    ["Terra Mater", "Terra Mater", "UCK2Dxvy9H1NojirvaxnEnqw"],
    ["Fish Shop Matt", "Fish Shop Matt", "UCPF5DXj9VfmvvMHTui1zIHg"],
    ["That Little Puff", "That Little Puff", "UClFN9LShD_Pv0wnSeUKbUZw"],
    ["albert_cancook", "albert_cancook", "UC0NkSnlCOhoODbykzZwpiDw"],
    ["Sand Tagious", "Sand Tagious", "UCMlSf7BCzfdRsIGAIpCnrXA"],
    ["Andy Cooks", "Andy Cooks", "UCqNkn5PNeSqbQTAR5RP-L-Q"],
    ["You Suck At Cooking", "You Suck At Cooking", "UCekQr9znsk2vWxBo3YiLq2w"],
    ["Village Cooking Boy", "Village Cooking Boy", "UClrJNVolt8PHT7o9HDkV-Bw"],
    ["Mister Madds", "Mister Madds", "UCvNZOLjAFNvOCU_-WjeWyMA"],
    ["eLL cartoons", "eLL cartoons", "UCl5P5LicJTvmos8WTzl6VHQ"],
    ["Mohsin Magic Shorts", "Mohsin Magic Shorts", "UCec8l_0ywlAl4OX1w_JENtQ"],
    ["BAGAS CRAFT", "BAGAS CRAFT", "UCsO46TcN-gMwcFo3VbPav-g"],
    ["Wunba", "Wunba", "UCGW5zIEencf7p6IncKLFtuA"],
    ["AdiSpot", "AdiSpot", "UCxm-rmArnUkNc-Lpf5s6X8g"],
    ["NotVixios", "NotVixios", "UCy5pKkNQl45VSp8nOADN5Vw"],
    ["MaxCraft", "MaxCraft", "UCYPYEhWUvvKFgmgkLACagXA"],
    ["Swayle", "Swayle", "UCS3Iac7JbyHzuXmYj34weRw"],
    ["PaulGG", "PaulGG", "UCmYV7u4OrDh2whUD6KMVs5w"],
    ["FREGI", "FREGI", "UCB1FI4UxWuyMnqMJ8dGkNuQ"],
    ["ezY", "ezY", "UCJLklPT2rmAF33gVyHYH-QQ"],
    ["Corinthius", "Corinthius", "UCumndKOptTHGr6FBrUBy4YA"],
    ["Gazer", "Gazer", "UC58xLsmNsSnexgNnkPqXJmg"],
    ["Gorillo", "Gorillo", "UCVdir2atJiIzWTBGTfp4b4g"],
    ["BaronVonGames", "BaronVonGames", "UC3qSqrIqiwgAY4LE1YHRv0Q"],
    ["Wackawackamun Gaming", "Wackawackamun Gaming", "UCUg9oSDSr2QBbuS9z97dXag"],
    ["BigGaming64", "BigGaming64", "UCBRQg9kB1hCwajeB1iwHs9A"],
    ["GrndpaGaming", "GrndpaGaming", "UCQWVmYZE-JtI7BimgasRzTg"],
    ["JKrew Gaming", "JKrew Gaming", "UCpbvCjJ68yt_N2WUpufLaCQ"],
    ["Macho Nacho Productions", "Macho Nacho Productions", "UC4CsqctrGOn4NTz09sAhXwQ"],
    ["Gingy", "Gingy", "UC9bORzxOWiewqMXxkmhAwAg"],
    ["Suggestive Gaming", "Suggestive Gaming", "UCdNSCQOvY6CNtMEB_Gan_IQ"],
    ["Insym", "Insym", "UC5uNya42ayhsRnZOR3mO6NA"],
    ["CaptainSauce", "CaptainSauce", "UChZD0fgllE2i-wUlgQV_9pA"],
    ["John Nellis", "John Nellis", "UCM5gMM_HqfKHYIEJ3lstMUA"],
    ["Addie Bowley", "Addie Bowley", "UCeC_faDcDFeo8qiJiYWcR2Q"],
    ["Andrew Davila", "Andrew Davila", "UCpLcXDC0x516xkamfP3-JHg"],
    ["Vamp Bites", "Vamp Bites", "UCQSvSAuJeMEBSiJ-kiiRMqQ"],
    ["How to Survive Show", "How to Survive Show", "UCOch_vMp7AKaiGE7e6kSHfg"],
    ["Kent Survival", "Kent Survival", "UC-HFqs_7nzHwg1pD-_PrLcw"],
    ["Banjaray", "Banjaray", "UChtw52O5-qoRbk1WOdo4xRA"],
    ["TEAM1LLUSION URE", "팀일루션 노성율", "UCtctOXlHYeQyuXSgW861nMA"],
    ["Ovens Rocky Mountain Bushcraft", "Ovens Rocky Mountain Bushcraft", "UC4jxd-47X7mnekLfxbsAuew"],
    ["Marlon", "Marlon", "UC7RNjS5nGShmMSuMcVgUyjQ"],
    ["Just For Laughs Gags", "Just For Laughs Gags", "UCpsSadsgX_Qk9i6i_bJoUwQ"],
    ["Druski", "Druski", "UC4PQqjGczpgmqbpicKjkwvw"],
    ["RJ Naved", "RJ Naved", "UCnxR2m8Z70_ORJpamIk_hUA"],
    ["Harsh gujral", "Harsh gujral", "UCGmhWgV9bmslB0Levatl6qA"],
    ["Pranit More Official", "Pranit More Official", "UCBpYhz2nYLWulLJTTJ9cqsA"],
    ["The Andrew Schulz", "The Andrew Schulz", "UCLZc32yrTEMxH1ZO-6fKOzA"],
    ["Vir Das COMEDY", "Vir Das COMEDY", "UCX2xI6iQR70IWlpi23V0gPw"],
    ["Whose Line Is It Anyway?", "Whose Line Is It Anyway?", "UCKg_ZFByYTINckLG76cjUEg"],
    ["Nathan Doan Comedy", "Nathan Doan Comedy", "UCdyMFblTjr-C2N-T5TGftQQ"],
    ["Humanitarians", "Humanitarians", "UCyylH1poUi9DDEqA5VaVuOw"],
    ["BLUE BOX", "BLUE BOX", "UC6_K7-Jthgq6hKUu55xC91Q"],
    ["Sabin Civil Engineering", "Sabin Civil Engineering", "UCqZQJ4600a9wIfMPbYc60OQ"],
    ["Yvan Monka", "Yvan Monka", "UCaDqmzanCq4ZYhdEm0Df9Qg"],
    ["Spark", "Spark", "UCMV3aTOwUtG5vwfH9_rzb2w"],
    ["Interesting Engineering", "Interesting Engineering", "UCEuiOszNd6msGgqsD0f9YAQ"],
    ["World Science Festival", "World Science Festival", "UCShHFwKyhcDo3g7hr4f1R8A"],
    ["Cognito", "Cognito", "UCaGEe4KXZrjou9kQx6ezG2w"],
    ["Lab Muffin Beauty Science", "Lab Muffin Beauty Science", "UCg6P323bLV4zMSWFqFhvWMg"],
    ["The Rest Is Science", "The Rest Is Science", "UCThg2IH7bNbIQF0hmXA9ECw"],
    ["Facts' Mine", "Facts' Mine", "UCC6gbNO098rkQKCU0ZaLITQ"],
    ["TechSource", "TechSource", "UChIZGfcnjHI0DG4nweWEduw"],
    ["Tech Burner", "Tech Burner", "UCXUJJNoP1QupwsYIWFXmsZg"],
    ["Trakin Tech", "Trakin Tech", "UCEPL07qzVsOcHd3sMUws65g"],
    ["CodeWithHarry", "CodeWithHarry", "UCeVMnSShP_Iviwkknt83cww"],
    ["Jagat Review", "Jagat Review", "UCbyVnlQdFIcdViuoPIPK68A"],
    ["TechDweeb", "TechDweeb", "UCgRaK4A7yi4ZELCLUjdP_pg"],
    ["Just Josh", "Just Josh", "UCtHm9ai5zSb-yfRnnUBopAg"],
    ["Everything Smart Home", "Everything Smart Home", "UCrVLgIniVg6jW38uVqDRIiQ"],
    ["Prasadtechintelugu", "Prasadtechintelugu", "UCb-xXZ7ltTvrh9C6DgB9H-Q"],
    ["Glarses", "Glarses", "UCFtOX-21N1earf-K58C7HjQ"],
    ["Phone Repair Guru", "Phone Repair Guru", "UCCOrp7GPgZA8EGrbOcIAsyQ"],
    ["Scotty Kilmer", "Scotty Kilmer", "UCuxpxCCevIlF-k-K5YU8XPA"],
    ["The Car Care Nut", "The Car Care Nut", "UCEKt2bUDBoRUw3wpPpDOUaA"],
    ["Namaste Car", "Namaste Car", "UCEfY31ZQGeF3yu6L8N45VTw"],
    ["Car Pal", "Car Pal", "UC-_P5TZ0Ko_YiZ4ds4i2sDg"],
    ["Auto Focus", "Auto Focus", "UC2J-0g_nxlwcD9JBK1eTleQ"],
    ["Redline Reviews", "Redline Reviews", "UC2MrtVb1dT4FhcbOlW736kA"],
    ["M539 Restorations", "M539 Restorations", "UCLLpxcworT8275nBXODXyqw"],
    ["Vermijl Car Detail", "Vermijl Car Detail", "UCAt9-UrxTZqF2vbsp1A9UEA"],
    ["WildLens by Abrar", "WildLens by Abrar", "UCf1XIplYiqNv9baGsFHwPPQ"],
    ["3Dbotmaker", "3Dbotmaker", "UCjN5K3IYZgz-vCWhI_DD01A"],
    ["Latest Sightings", "Latest Sightings", "UCyfZleh4w7buTzi0WfY8WqA"],
    ["Jay Prehistoric Pets", "Jay Prehistoric Pets", "UCxmpUZtj2j93UuFALWE1q4w"],
    ["The Macho Bird", "The Macho Bird", "UCQAyprC49RmdPXzDhmCXUBA"],
    ["Rob The Ranger Wildlife Videos", "Rob The Ranger Wildlife Videos", "UCgPYOLbcgxSBCAmlaihQyMg"],
    ["Miracle Animal Rescues", "Miracle Animal Rescues", "UCx-KHuSRKUX9hH1yLqWLMeg"],
    ["Tyler Nolan", "Tyler Nolan", "UC6o-qOLyXnhZhl1Q2kUJx2w"],
    ["Gizmo the Grey Bird", "Gizmo the Grey Bird", "UCT_ykkicf8J0IlHRT47J5RA"],
    ["Ima Survivor Sanctuary", "Ima Survivor Sanctuary", "UCQjLeVT-g6CfVIUmz_jqHiA"],
    ["Enoch Wildlife Rescue", "Enoch Wildlife Rescue", "UCBE6R3KGFV5kdqPIVzuHE3A"],
    ["Max Bird", "Max Bird", "UC-4WUubuVGowG_R7gdgesPA"],
    ["Village Cooking Channel", "Village Cooking Channel", "UCk3JZr7eS3pg5AGEvBdEvFg"],
    ["Tasty", "Tasty", "UCJFp8uSYCjXOMnkUyb3CQ3Q"],
    ["Tonni art and craft", "Tonni art and craft", "UC1m_wJF-qJ_VnPQKNahOmjQ"],
    ["Life Hacks & Experiments", "Life Hacks & Experiments", "UCDRx0wMgscsG6vPNB0sO65Q"],
    ["DaveHax", "DaveHax", "UC0rDDvHM7u_7aWgAojSXl1Q"],
    ["Satisfying Cakes", "Satisfying Cakes", "UCSFLVk8p7tkVxKdVHf4XLjg"],
    ["Gibi ASMR", "Gibi ASMR", "UCE6acMV3m35znLcf0JGNn7Q"],
    ["kennysong", "kennysong", "UCayvNWo8eZS8HJL2TSV_x7w"],
    ["Tina Mini Cooking", "Tina Mini Cooking", "UCmcUAA6iuCZHQMWXtoYHZBg"],
    ["Helena's Craft", "Helena's Craft", "UC7mD7J_EwzdhApEDQCaxJow"],
    ["Mikecrack", "Mikecrack", "UCqJ5zFEED1hWs0KNQCQuYdQ"],
    ["ElioDt", "ElioDt", "UCKN-UFOynT8nJp2SXpU9Xgg"],
    ["LookOut3D", "LookOut3D", "UCkMw2nKi_Rz0gRQGPHcoDOQ"],
    ["24ART", "24ART", "UC_YzDZ9pVV-CbSnJ5WATAmQ"],
    ["IMTIYANO", "IMTIYANO", "UCR86w7GYzQhYJvNHO5QeUzA"],
    ["TankDemic - Minecraft", "TankDemic - Minecraft", "UCLedw20VdY_b4JwIp5ZLiOw"],
    ["HusinMS", "HusinMS", "UC8LNst3orUoajYdsqwUu5IQ"],
    ["Freshlol", "Freshlol", "UCOa6zgAg07RodxHMk40omdA"],
    ["Shalz", "Shalz", "UCZX6LAAGQM1s0_UtBws270Q"],
    ["perfectnoods", "perfectnoods", "UCwW3oP9EJBxxM3vsjEYyIlw"],
    ["Cryptozoology", "Cryptozoology", "UCBbRBOG2sZHqEtIAf4iVFDg"],
    ["gameranx", "gameranx", "UCNvzD7Z-g64bPXxGzaQaa4g"],
    ["Joe Caine", "Joe Caine", "UCHyMNXj5l7eTTQefXzT3MdQ"],
    ["Socks Games", "Socks Games", "UC-XTuGOHIF7vWvbhJZ56wbw"],
    ["slater", "slater", "UCENKa4lVB6Hjw_MLcN1BV8A"],
    ["Inde Game", "Inde Game", "UCuI8IbX02BxOou3ixN8BxXg"],
    ["A Wolf in VR", "A Wolf in VR", "UC5FFkEokZ3eIHLx5agiBN7Q"],
    ["KingWoolz Games", "KingWoolz Games", "UC3RYNOKIpKE_2P-5ZapWIYg"],
    ["Camdeeno", "Camdeeno", "UC7RRLtSjvlNYZCVjx-32NtA"],
    ["HeyyVance", "HeyyVance", "UCijMyqnCWgtIUKamfPMvLng"],
    ["Matt McMuscles", "Matt McMuscles", "UCiP_FwGyJQ_6P8k5ON5mncQ"],
    ["Guinness World Records", "Guinness World Records", "UCeSRjhfeeqIgr--AcP9qhyg"],
    ["The Experiment TV", "The Experiment TV", "UC2CBHC5hi5gwlL9gUUYakDw"],
    ["Samreen Ali", "Samreen Ali", "UC0cHVZAeY_qxI7Z-7nJFXkg"],
    ["ScrapMan", "ScrapMan", "UCcZUc0Wbt4EPVktbB8FrugQ"],
    ["HIBA & FAZI", "HIBA & FAZI", "UC_pmwSxVDPmD_XzxrG-zgqg"],
    ["Divided", "Divided", "UCBnIFyyBLF1IKoigQMJPcig"],
    ["Moldy", "Moldy", "UCseHDTIJ6ecGo2WcNAFLFCg"],
    ["SURVIVAL ALONE", "SURVIVAL ALONE", "UC61fXQLyIOkxnFU2Xwb9VPg"],
    ["JWEBBY CAN EAT", "JWEBBY CAN EAT", "UCaY0xzTmotFrbkuOWY0bc2A"],
    ["Max vs Food", "Max vs Food", "UC0cetNiKohjriHxbDYfLcpw"],
    ["Junya Official Channel", "Junya.じゅんや", "UCjp_3PEaOau_nT_3vnqKIvg"],
    ["FunnyMike", "FunnyMike", "UC3xWCpnWd8l7HaiqfvtzIhQ"],
    ["Prank King Entertainment", "Prank King Entertainment", "UC4ON9AHLUa0eVk9U9_EQbUA"],
    ["Tehelka Prank", "Tehelka Prank", "UCUvz7cyNnWSlvIUuq3Uik8g"],
    ["Just Pranks", "Just Pranks", "UCaAZ2O-1wvipTqdbFv2cJJQ"],
    ["The Onion", "The Onion", "UCfAOh2t5DpxVrgS9NQKjC7A"],
    ["The Babylon Bee", "The Babylon Bee", "UCyl5V3-J_Bsy3x-EBCJwepg"],
    ["Gaurav Kapoor", "Gaurav Kapoor", "UCeP5_FL11TnvXuvrFvALJyA"],
    ["Gurleen Pannu", "Gurleen Pannu", "UCVycT_OilwV-LfdqTtESCIA"],
    ["Gaurav Gupta", "Gaurav Gupta", "UCkv2ml-PB1ZKPGfR7XowRSA"],
    ["Yaatri", "Yaatri", "UCvqxF4I1Dj-mGlbcseaedCA"],
    ["FWS", "FWS", "UCJRQS48aF9UTBwLIAidT2uQ"],
    ["Science Trash", "Science Trash", "UCA9IJ0GhYcbSst7C6cQWrKw"],
    ["Gauthier Dm - Science", "Gauthier Dm - Science", "UCbdwaLd91oU_tWcHJn9-hdg"],
    ["Astro Syed", "Astro Syed", "UC0wSdKvzSVnsfrDDWcypqpA"],
    ["NASASpaceNews", "NASASpaceNews", "UCEuhsgmcQRbtfiz8KMfYwIQ"],
    ["Dk Science Experiment", "Dk Science Experiment", "UC8czNCl7UPuYvYFJRK_4G3Q"],
    ["Engineer Reveals", "Engineer Reveals", "UCQlshr3xpvpcCeAZvGRz9Zg"],
    ["Science Shorts", "Science Shorts", "UCkNRdK0q5KZssogiS--R4pQ"],
    ["David Butler", "David Butler", "UCNwSxyl2KmhdAjHLR6xGR0A"],
    ["Next Univerz", "Next Univerz", "UCq30pSBD9tX6d5_xT5aNPoA"],
    ["Unbox Diaries", "Unbox Diaries", "UC4hQDT1yzyH0KeSKAPJqeMg"],
    ["MAS TECH", "MAS TECH", "UC_k-Bk8mErWg6kchpkw6Asg"],
    ["CRATER", "CRATER", "UCStk7sZhuFJhxdvyXksdj5Q"],
    ["Sulit Tech Reviews", "Sulit Tech Reviews", "UCa8g_5cRhATCMNMI7xlLJzQ"],
    ["Perfect Gadget", "Perfect Gadget", "UCJAWXtmA7f0azO1_uvO-HlA"],
    ["Versus", "Versus", "UCHKnV3AVMyRhb00s8si1QTQ"],
    ["Talha Reviews", "Talha Reviews", "UCSdPRWM2xzQV5IJZSzctDaQ"],
    ["ben's gadget reviews", "ben's gadget reviews", "UCYGiWMEIKXL2EhIfPSUSmvg"],
    ["Paul Hibbert (Hibbert Home Tech)", "Paul Hibbert (Hibbert Home Tech)", "UCYLnawaM-36HncBBUeWrlGA"],
    ["RetroTech Lab", "RetroTech Lab", "UCsLxGqj63iCvZ8tMQYOnL6w"],
    ["The Fast Lane Car", "The Fast Lane Car", "UC6S0jAvcapqJ48ZzLfva12g"],
    ["Crazy Restoration", "Crazy Restoration", "UC1tgviySsr-LqigJ7f4Gwkg"],
    ["Mechanic Steve", "Mechanic Steve", "UC6kvdXznq0IusTRfabF5gJg"],
    ["RESTORATION KAMASUTRA", "RESTORATION KAMASUTRA", "UCO9MhuWPeul6EwValZU-zLg"],
    ["Mechanic Jack", "Mechanic Jack", "UCYoLSF9gcwe87Q-V2b47FfA"],
    ["Cool Again Restoration", "Cool Again Restoration", "UCf3GDC-HtLKyr2NRgCzyzmw"],
    ["RESTORED", "RESTORED", "UCa422iqMhGLDX6GVC1gxxlA"],
    ["Maple Motors Muscle Cars Nick Southgate", "Maple Motors Muscle Cars Nick Southgate", "UCvc-BD2Q_HkIe872B1F7X8g"],
    ["Hand Built Cars", "Hand Built Cars", "UCScQZ0eVeXrAgbkur8j0w3Q"],
    ["Car Craft Auto Detailing", "Car Craft Auto Detailing", "UCOcVjrjvQmciOGWexARl_ZA"],
    ["Peepal Farm", "Peepal Farm", "UCWWg5HFC5z8pIGLZal8Jgpg"],
    ["Tank Fish", "Tank Fish", "UCH6sNLmH-rsATLffdpGYscQ"],
    ["Cloning Aqua", "Cloning Aqua", "UCmqWyaqx2A-s_CAhWGHMZFg"],
    ["VinVin Birds", "VinVin Birds", "UCZ9pGv09SzccI_ZP8j6zbfA"],
    ["Mother The Mountain Farm", "Mother The Mountain Farm", "UC11-LdZRubZwoVid03rJv6A"],
    ["Caring Animal Shelter", "Caring Animal Shelter", "UC3_mpnzNVoOZXuUjNDc6NcQ"],
    ["Funny Pet's Life", "Funny Pet's Life", "UC0YbFiLN8fcvtWC5Jtt1Vzw"],
    ["The Wildlife Homestead", "The Wildlife Homestead", "UCKq3tXnvXnA0feJYmOx9MPw"],
    ["Green Aqua", "Green Aqua", "UC1xredHso_O0RzeYMacGgyg"],
    ["Reptiliatus", "Reptiliatus", "UCkE_B7dEQlM1iGIaTTOJDVQ"],
    ["Crafter Aditi", "Crafter Aditi", "UCr8CGgjyJpgdLVy8Duu2IrA"],
    ["Agnit Shorts", "Agnit Shorts", "UCu6eDhSb-UJq7_vLgKe4vHw"],
    ["Ur SmartMaker Shorts", "Ur SmartMaker Shorts", "UC9IbBVJ0tg549Mk6Ves-3gg"],
    ["juliyav", "juliyav", "UCM1ncw1JOxIV8rrHy_pOXLA"],
    ["cookininshort", "cookininshort", "UC6vQqdqWjC2OO74WqERQ-kA"],
    ["Satisfying Shorts", "Satisfying Shorts", "UCmEboYJCJ6UdD4iWURmj6Aw"],
    ["Funny Horror Animation", "Funny Horror Animation", "UCKLyFxoYvEVG-dsELqFlh1Q"],
    ["Miniature Cooking Ideas", "Miniature Cooking Ideas", "UCGW2OA5IB1l1YbIeiVLxKcA"],
    ["Abhay Magic", "Abhay Magic", "UCCE4ybFAeH3KLvpSLmhi6uw"],
    ["Make It With Micah DIY Decor", "Make It With Micah DIY Decor", "UCQqKTplFlXRk8YRZkLDn4-w"],
    ["Julia MineGirl", "Julia MineGirl", "UCEOGSdXwcXcNfcuDGbjmgOw"],
    ["PaYuDan", "PaYuDan", "UCUJ0K_e0ac1vBBqss99wudQ"],
    ["Chapati Hindustani Gamer", "Chapati Hindustani Gamer", "UC3MTnx9PIs8_9w24mKADZiQ"],
    ["Kamui Animation", "Kamui Animation", "UC-IC1Sv1onK1kWlJTTQfrkw"],
    ["Minecraft Parodies", "Minecraft Parodileri", "UC2XbMXD6jSrixkpgs7vHFUA"],
    ["YesSmartyPie", "YesSmartyPie", "UCZ9lCUhUOUrwqVJmfBkN92A"],
    ["The Frustrated Gamer", "The Frustrated Gamer", "UCpfXVjy3p5qfR_7EoKpQirQ"],
    ["Graser", "Graser", "UC24-XPATP4CeviFJ8SLiF8A"],
    ["krefix", "krefix", "UCjYXNTEjB_zTQrX0It5NqwA"],
    ["LockDownLife", "LockDownLife", "UCIYI7DDUMDgJLODyyjM2SWQ"],
    ["Daniel Krafft", "Daniel Krafft", "UCojEXrCBzO-cP2N5YlRcrWw"],
    ["Total Gaming", "Total Gaming", "UC5c9VlYTSvBSCaoMu_GI6gQ"],
    ["ACI GameSpot", "ACI GameSpot", "UCiowUSwj8stvWzgQBUe3ldg"],
    ["Kristian PH", "Kristian PH", "UCsQ81wsggLv84uKENeatBMw"],
    ["BeastBoyShub", "BeastBoyShub", "UCI86prlqXhbkREDMTaORvLQ"],
    ["TmarTn2", "TmarTn2", "UC36MGPfPwOWafAXauiV4LdA"],
    ["Hollow", "Hollow", "UCmp5y07YIV6i2jPX4x82hVQ"],
    ["Camodo Gaming", "Camodo Gaming", "UCC6ulNJ-KDoIa3VI2gcvQpA"],
    ["Zimbola Gamer", "Zimbola Gamer", "UCPOV9eO9Em-U5UasrD9fxFA"],
    ["StealthGamerBR ™", "StealthGamerBR ™", "UCb2PTdRGKwLjOJQtSW2YF_A"],
    ["iiTzTimmy", "iiTzTimmy", "UC5v2QgY2D5tlu8uws23MG4Q"],
    ["LukeDidThat", "LukeDidThat", "UCnwY6Zz-FjqJEeD1Vv6K0bw"],
    ["XO TEAM", "XO TEAM", "UClZAOlfhJQJRym39WoAPxdw"],
    ["People Vs Food", "People Vs Food", "UCHEf6T_gVq4tlW5i91ESiWg"],
    ["ANATOLY", "ANATOLY", "UCwYQXYfPHTZKANHzBHdYo2w"],
    ["Will Tennyson", "Will Tennyson", "UCB2wtYpfbCpYDc5TeTwuqFA"],
    ["Zermatt Neo", "Zermatt Neo", "UCZlUAff0s1IbMJlIDrw3TKQ"],
    ["Multi DO Challenge", "Multi DO Challenge", "UCKZTeZmkmdhEldL1oBMu6LA"],
    ["Beyond Family", "Beyond Family", "UCI3t3ddiv350EgU_Q7EOP9w"],
    ["OVERNIGHT", "OVERNIGHT", "UCDJt2RqGsp9f9xEwcr-hd7Q"],
    ["Foodie We", "Foodie We", "UCGtu9J8Hp5lOOdNR4_nZa2Q"],
    ["Saturday Night Live", "Saturday Night Live", "UCqFzWxSCi39LnW1JKFR3efg"],
    ["The Daily Show", "The Daily Show", "UCwWhs_6x42TyRM4Wstoq8HA"],
    ["Flowers Comedy", "Flowers Comedy", "UCmAPdImtXLGh5E-lTTH4Qmg"],
    ["SANSAR COMEDY BAR", "SANSAR COMEDY BAR", "UCVPP_lAuPWl_tBZ8R7rQPxQ"],
    ["2 Foreigners In Bollywood", "2 Foreigners In Bollywood", "UCnuen5DBNNREHhvC-VY296Q"],
    ["ShxtsnGigs Podcast", "ShxtsnGigs Podcast", "UCzUjeR-Wgr0_iyL_brgx3Fw"],
    ["Woa Parody", "Woa Parody", "UC9rOKQJH44PTUMYPxjQZ3MQ"],
    ["Aashish Solanki", "Aashish Solanki", "UCaUr7y4F9lWGnZ0cbUZyzYA"],
    ["Randy Feltface", "Randy Feltface", "UClUVQJQL-yGKYiceiJpNg2Q"],
    ["Foil Arms and Hog", "Foil Arms and Hog", "UCzb-6smlTg5UPirLdsdQ_cQ"],
    ["GetsetflySCIENCE by Gaurav Thakur", "GetsetflySCIENCE by Gaurav Thakur", "UC00ifCvU8YOOzbL3RdiSTDw"],
    ["Ridddle", "Ridddle", "UC9Ep0Y4T5rvUuIfjKN1wqTw"],
    ["Space Videos", "Space Videos", "UCakgsb0w7QB0VHdnCc-OVEA"],
    ["5-MINUTE MAGIC", "5-MINUTE MAGIC", "UCnobTPLeBxWHurWHq8jzsnA"],
    ["NOVA PBS Official", "NOVA PBS Official", "UCjHz5SVHeMT0AViCYZvsGDA"],
    ["Inventor Channel", "Inventor Channel", "UC12nseAC7D301aVvZQIOeJg"],
    ["nature video", "nature video", "UC7c8mE90qCtu11z47U0KErg"],
    ["Schmidt Ocean Institute", "Schmidt Ocean Institute", "UC1m5LdKP0m64n8nY3NhK6Zg"],
    ["Raj’s Astrophotography", "Raj’s Astrophotography", "UCFJbWaAgsUI-EsLybL23PsQ"],
    ["CodeCraftedPhysics", "CodeCraftedPhysics", "UCF4qCxA5tk0Di6niZprPucw"],
    ["JaiPhone", "JaiPhone", "UC2q1EOP5KEkKBgFRdnAvpwQ"],
    ["SamZone", "SamZone", "UCc6TgL_PICrupEX2tAk_yNA"],
    ["TechBro", "TechBro", "UCsa7w3Kjl8CAbHPVoVQ903Q"],
    ["Techno Ruhez", "Techno Ruhez", "UC8vlDm5xvbxOrCvdu9UNOiA"],
    ["Geekyranjit", "Geekyranjit", "UCO2WJZKQoDW4Te6NHx4KfTg"],
    ["BattleBots", "BattleBots", "UCxNDM5ZhvDa_Z1qTUap7IRw"],
    ["Joma Tech", "Joma Tech", "UCV0qA-eDDICsRR9rPcnG7tw"],
    ["Printsculptors", "Printsculptors", "UCuV5HnN33QeCl_Q6AXBGD7A"],
    ["TechLinked", "TechLinked", "UCeeFfhMcJa1kjtfZAGskOCA"],
    ["UFD Tech", "UFD Tech", "UC4Z8mPYjn6Dhr6n531YDh0Q"],
    ["Max Tech", "Max Tech", "UCptwuAv0XQHo1OQUSaO6NHw"],
    ["goonzquad", "goonzquad", "UCwO_xoYm2vjhu4kZSxFO5mA"],
    ["Bikes and Beards", "Bikes and Beards", "UCEbCRO739v3_RDmv6_aw1QQ"],
    ["Yiannimize", "Yiannimize", "UCUHsXS2q7A7cTc8R6r31FRg"],
    ["TOM'S REFURB", "TOM'S REFURB", "UCt6P2xQpu-f32AALrl2B06A"],
    ["TopSpeedGermany", "TopSpeedGermany", "UCeeHT-3WejdX6uGBgCbE7SA"],
    ["Autogefühl", "Autogefühl", "UCG0__4AhnoCWRH7TPO0PQyg"],
    ["RRC Restoration", "RRC Restoration", "UCKWkhqAHjW4x2oRK_yzpxlA"],
    ["Pakistani truck", "Pakistani truck", "UC64FbxoHfUWd5hykYk5_BvQ"],
    ["Auto Auction Rebuilds", "Auto Auction Rebuilds", "UCpw-BHqS4VEE64kSaXhhJ7g"],
    ["TFLoffroad", "TFLoffroad", "UCDYoRaOBygvmVdRqne0XG2A"],
    ["Animal Aid Unlimited, India", "Animal Aid Unlimited, India", "UC4kyYTypYb3mQ6ZL25kly6g"],
    ["Kritter Klub", "Kritter Klub", "UC6zbH1Z4G32bBV9wyK6ikPA"],
    ["Zak George", "Zak George", "UCZzFRKsgVMhGTxffpzgTJlQ"],
    ["deHakims Aviary", "deHakims Aviary", "UCrFPKPs7e3zeZzcEe-lW8-A"],
    ["Apollo and Frens", "Apollo and Frens", "UCnUdaxbBMPQ9o9KVz7Oa6eQ"],
    ["Mark Smith", "Mark Smith", "UCyGYUrC2IvaHWoX6dwEsrMA"],
    ["FreeExoticPet", "FreeExoticPet", "UCpulL-Z2DJEKAQbXEEhQwfw"],
    ["This Esme", "This Esme", "UCyvB6v89RVGuU1-9fvB73zQ"],
    ["Garden State Tortoise", "Garden State Tortoise", "UCYzqdqymxKfHTUUrLHHiBrA"],
    ["Alveus", "Alveus", "UCbJ-1yM55NHrR1GS9hhPuvg"],
    ["5-Minute Crafts", "5-Minute Crafts", "UC295-Dw_tDNtZXFeAPAW6Aw"],
    ["Zach Choi", "Zach Choi", "UCI78AdiI6f7VKhqW1i4B3Rw"],
    ["Clean Girl", "Clean Girl", "UC5BJDVr4m9QEzQlvy_mKGsA"],
    ["Farjana Drawing Academy", "Farjana Drawing Academy", "UCd3s7BuoOlu4bRJL6RdGWXw"],
    ["ZHC Crafts", "ZHC Crafts", "UCPAk4rqVIwg1NCXh61VJxbg"],
    ["The Pet Collective", "The Pet Collective", "UCPIvT-zcQl2H0vabdXJGcpg"],
    ["Mini Foodkey", "Mini Foodkey", "UCTH7dcyS_MB-RFWHoL8jVFg"],
    ["WUZU clay", "WUZU clay", "UC5y_hpfH1ChKcKx7wUEM2cg"],
    ["So Clean Shorts", "So Clean Shorts", "UC_408F1pIkCLlSQZqG_u-aA"],
    ["James Samuel", "James Samuel", "UCDUEQbLv-z-D_P-YB6Mw68Q"],
    ["Ujjwal", "Ujjwal", "UCl_vAxZpvbO-PFXdDu7EdHw"],
    ["viniccius13", "viniccius13", "UCiIZY89KwQkxAW-4Le7U7zg"],
    ["Carry Depie", "Carry Depie", "UClqifC6Nd7v-IfTqce4k62A"],
    ["NightD", "NightD", "UC7VT_xaWVmq0JvsTvCFACIg"],
    ["dakblake", "dakblake", "UCG1acfc735_BPZMEZjuW1Jg"],
    ["Piggy - Minecraft Animations", "Piggy - Minecraft Animations", "UCUGHT662G_zU40DIbNBtdvw"],
    ["Katherine Elizabeth", "Katherine Elizabeth", "UCsBBCjvcuWX3fPVSwboM-hw"],
    ["Aypierre", "Aypierre", "UCA5sfitizqs1oEbB5KY4uKQ"],
    ["OMGcraft - Minecraft Tips & Tutorials!", "OMGcraft - Minecraft Tips & Tutorials!", "UCixIlQ2bIUwCNnkFs0krXfQ"],
    ["MrWoofless", "MrWoofless", "UCYYAfx7S0LWbwHAEkb0o1HQ"],
    ["TeamMinecraftBuild !", "TeamMinecraftBuild !", "UCT0LCNY1mnlsfrd-xjmXk4w"],
    ["PlayStation", "PlayStation", "UC-2Y8dQb0S6DtpxNgAKoJKA"],
    ["theRadBrad", "theRadBrad", "UCpqXJOEqGS-TCnazcHCo0rA"],
    ["EA SPORTS FC", "EA SPORTS FC", "UCoyaxd5LQSuP4ChkxK0pnZQ"],
    ["RD Gameplay", "RD Gameplay", "UCCIqw7gSWxqyNrGALSY79lA"],
    ["ZackScottGames", "ZackScottGames", "UCzNhowpzT4AwyIW7Unk_B5Q"],
    ["outsidexbox", "outsidexbox", "UCKk076mm-7JjLxJcFSXIPJA"],
    ["Apex Legends", "Apex Legends", "UC0ZV6M2THA81QT9hrVWJG3A"],
    ["Innersloth", "Innersloth", "UCKuI2VapWQjkMz2DDrLvLKw"],
    ["BeatEmUps", "BeatEmUps", "UCuJyaxv7V-HK4_qQzNK_BXQ"],
    ["ryukahr", "ryukahr", "UCNUzWfHUP_iXZ1GMHz8gBgw"],
    ["SwitchUp", "SwitchUp", "UCILwgMbCebOqPR_6H_1m8vA"],
    ["Beast Philanthropy", "Beast Philanthropy", "UCAiLfjNXkNv24uhpzUgPa6A"],
    ["Red Bull", "Red Bull", "UCblfuW_4rakIf2h6aqANefA"],
    ["Ivana Alawi", "Ivana Alawi", "UCypeLkg3Ne5-LIyiB41b1GQ"],
    ["Browney", "Browney", "UC0r_-7jgl1yl0oWzGEJ6o3w"],
    ["Wanderers Hub", "Wanderers Hub", "UCtyltqstMm6iKnkk2Y9Zt8A"],
    ["FastGoodCuisine", "FastGoodCuisine", "UCKq9JxyISqBHDd-fXfV3QtQ"],
    ["Top Real Team", "Top Real Team", "UCodBDtYUuhigSVKksHpYMTw"],
    ["Vlad and Chris", "Vlad and Chris", "UCEHQd3K228t5PToAw8cYqwA"],
    ["Danny Kim", "Danny Kim", "UC3R57cNcy6hmpb-H4huxg6A"],
    ["Katina Eats Kilos", "Katina Eats Kilos", "UCyfrEmiyq0Bv46gpxKTMcQg"],
    ["NicoIsCold", "NicoIsCold", "UCraH6ehjjUB8TuIJZakgi_w"],
    ["CarryisLive", "CarryisLive", "UC0IWRLai-BAwci_e9MylNGw"],
    ["Brooke Monk", "Brooke Monk", "UC73sF-7Ihcs1HpnXEEXZ2ew"],
    ["Ryan HD", "Ryan HD", "UC68zG933W7D9V9H9TLXBPZQ"],
    ["Wow Kidz Comedy", "Wow Kidz Comedy", "UCqJJbvUhO5bybTZT-dKSe7w"],
    ["Munawar Faruqui", "Munawar Faruqui", "UC4aTcVTewbHtLeV8eK3enwA"],
    ["Kevin Langue", "Kevin Langue", "UCxOdcOE2j5vnDDMihFgN4rg"],
    ["Oye It's Prank", "Oye It's Prank", "UCdz1pvMJLab600HDsM-oHkg"],
    ["Killem", "Killem", "UCOmgFmujG7IRrz4zeDfi-YQ"],
    ["Comedy Central Stand-Up", "Comedy Central Stand-Up", "UCtw7q4SyOeoCwM1i_3x8lDg"],
    ["Lucas Zelnick", "Lucas Zelnick", "UCKtIwLrvq-pTJEaWbA7Wisw"],
    ["Funtoo - Hindi Comedy Videos", "Funtoo - Hindi Comedy Videos", "UCqAUngk3uR8U8BQdrcXCkSQ"],
    ["Vox", "Vox", "UCLXo7UDZvByw2ixzpQCufnA"],
    ["Experiment King", "Experiment King", "UCmDC4D2f3Ux1vEwCdmPCplA"],
    ["Inventor 101", "Inventor 101", "UC5R1S71OG_i40cuZ8fvxwfg"],
    ["Naked Science", "Naked Science", "UC8JT2m0mKEgvEtie3JNKwew"],
    ["WELT Documentary", "WELT Documentary", "UCBAeFXaLV1ZqKqc-Uf3pKaA"],
    ["Science Explained", "Science Explained", "UCNz9FA4OYPfEU-6t6jsHOIA"],
    ["Reactions", "Reactions", "UCdJ9oJ2GUF8Vmb-G63ldGWg"],
    ["Shomu's Biology", "Shomu's Biology", "UCEPMCywJ6FPZpQ_aPEZt5JA"],
    ["SpaceWeatherNews (S0)", "SpaceWeatherNews (S0)", "UCTiL1q9YbrVam5nP2xzFTWQ"],
    ["Techno Gamerz", "Techno Gamerz", "UCX8pnu3DYUnx8qy8V_c6oHg"],
    ["What If", "What If", "UCphTF9wHwhCt-BzIq-s4V-g"],
    ["Gamer Robot", "Gamer Robot", "UC_xlDCBWQPlihORIZLWtpbA"],
    ["Learn Coding", "Learn Coding", "UCV7cZwHMX_0vk8DSYrS7GCg"],
    ["Mr Perfect Tech", "Mr Perfect Tech", "UCCya-YUszMuiTAR3lfYMuog"],
    ["Tech Today TV", "Tech Today TV", "UCzYOVsJz-0DDxhUtxQs7GdQ"],
    ["ProgrammingKnowledge", "ProgrammingKnowledge", "UCs6nmQViDpUw0nuIx9c_WvA"],
    ["TechSci Guy", "TechSci Guy", "UCtu_QzoqdLjRt3Nmqe7aeqg"],
    ["GregsGadgets", "GregsGadgets", "UCoi3Uk6JtP9QgA5BRwnh6NQ"],
    ["PC Gamer", "PC Gamer", "UCgaPRP68bbyHnfkPhWWBrNw"],
    ["PROTECH", "PROTECH", "UC9SE2WdT5yKWKbtAXkpRx0Q"],
    ["FORMULA 1", "FORMULA 1", "UCB_qr75-ydFVKSF9Dmo6izg"],
    ["Mo Vlogs", "Mo Vlogs", "UC_hoQDD6zKcIqpIYLsFbBeA"],
    ["ChrisFix", "ChrisFix", "UCes1EvRjcKU4sY_UEavndBw"],
    ["Red Bull Motorsports", "Red Bull Motorsports", "UC0mJA1lqKjB4Qaaa2PNf0zg"],
    ["1A Auto: Repair Tips & Secrets Only Mechanics Know", "1A Auto: Repair Tips & Secrets Only Mechanics Know", "UCVvE8kQTuZEykvMFZBVzftg"],
    ["Goosiest", "Goosiest", "UC4lGf3Jn2331jdjMlsJyj5Q"],
    ["POWERNATION", "POWERNATION", "UCQxdMMwjFXLcPQ65M-8MByg"],
    ["FIA World Rally Championship", "FIA World Rally Championship", "UC5G6kTnHXDz0WIBC2VGBOqg"],
    ["Chemical Guys", "Chemical Guys", "UCgEcPol_nG9_aFJbB8ameLg"],
    ["Goodwood Road & Racing", "Goodwood Road & Racing", "UC8rador8CU-pTJ6p7WNiv6w"],
    ["Auto Buyers Guide | Alex on Autos", "Auto Buyers Guide | Alex on Autos", "UC3qM33hHgedfi7qTKKgIApg"],
    ["HeyItzPuppies", "HeyItzPuppies", "UC--FHdN6cMHEYLjrYkvY8dQ"],
    ["Teddy Kittens", "Teddy Kittens", "UCMFSkaC6CgOh4L3IcVP2P8g"],
    ["Noodle and Bun", "Noodle and Bun", "UCgTVYQn8fJy6d2IDRB3ECqQ"],
    ["LITTLE KITTEN FRIENDS", "LITTLE KITTEN FRIENDS", "UC_6TpaXzCHZBTEs7oHLPXYA"],
    ["It's Me or the Dog", "It's Me or the Dog", "UCKCKzDbSsAYMGp2BccEaRUw"],
    ["Nature on PBS", "Nature on PBS", "UCcBp_9YPyma4c3HTadmRJ3Q"],
    ["Tip Top K9 Dog Training", "Tip Top K9 Dog Training", "UCSFe0K9tpXHlEzKufG9fYXw"],
    ["Matt Harnacke", "Matt Harnacke", "UCT3XuJSwpBVUk8O1WpG0uZA"],
    ["Cornell Lab of Ornithology", "Cornell Lab of Ornithology", "UC5Lz88Rt3GT75YT2ORAmaMQ"],
    ["Kikopup", "Kikopup", "UC-qnqaajTk6bfs3UZuue6IQ"],
    ["Mayur Dev - Aquascaper", "Mayur Dev - Aquascaper", "UCkgipZF3jZ092pI5SmqQE2A"],
    ["MR. INDIAN HACKER", "MR. INDIAN HACKER", "UCSiDGb0MnHFGjs4E2WKvShw"],
    ["Shorts Break", "Shorts Break", "UCgJ5_1F6yJhYLnyMszUdmUg"],
    ["TECH-iELA Shorts", "TECH-iELA Shorts", "UCOTGVctbHD4UJK3R6Evfx9Q"],
    ["TikTak Draw", "TikTak Draw", "UCXW9I3tejb37PGHyHcQc6hA"],
    ["5-Minute Recipes", "5-Minute Recipes", "UCkqaQoGJ2rAHhWk7gzsb9Aw"],
    ["HunniBee ASMR", "HunniBee ASMR", "UCB7Te5Pb6LOTFV7i0Rzp8dg"],
    ["Agbaps Shorts", "Agbaps Shorts", "UCHm8B53nQyyn6jyuSoWcfng"],
    ["SAS-ASMR", "SAS-ASMR", "UCp4LfMtDfoa29kTlLnqQ5Mg"],
    ["Jojo's ASMR", "Jojo's ASMR", "UCjyi6by44TTH0j_U3vXEGpA"],
    ["Satisfying Slime Videos", "Satisfying Slime Videos", "UC2aOVFrN_7cakW2un_MkraQ"],
    ["Fun 3D Animation", "Fun 3D Animation", "UCHHHBn9FTyzxidElqJn6DlQ"],
    ["Haha Animations - Minecraft Monster School", "Haha Animations - Minecraft Monster School", "UCeBK_I4PIMjMxQe6zPSbibw"],
    ["Alien Being", "Alien Being", "UCWrXqW4HrgGw10WUPm15S6Q"],
    ["EpicDipic", "EpicDipic", "UC-ja0bbrc_h43CqETR5qfBw"],
    ["Mapaxe", "Mapaxe", "UCxQNKKvIsOIj2OiuNBGyTzg"],
    ["SoyCubo", "SoyCubo", "UC-qFzUXaby3SAWifLgLEvNA"],
    ["Duncan", "Duncan", "UCs4br3aZLU0sOEM-3n0-6xQ"],
    ["Minecraft Curios", "Minecraft Curios", "UCj2Pn8nWcMGnDOdzstvVnbA"],
    ["Prism", "Prism", "UCHhaGTJK_js9BRd5UEiTFwg"],
    ["MinuteTech", "MinuteTech", "UCwPlekBdyNPnNxLhkp9K--A"],
    ["Joll and Conk", "Joll and Conk", "UClcqpZhHYcoRADrYmaGqVZA"],
    ["CringyGull", "CringyGull", "UCoYAHn6JaPWFcoRSYevj9Kw"],
    ["IGN", "IGN", "UCKy1dAqELo0zrOtPkf0eTMw"],
    ["RobTopGames", "RobTopGames", "UCz_yk8mDSAnxJq0ar66L4sw"],
    ["The Official Pokémon YouTube channel", "The Official Pokémon YouTube channel", "UCFctpiB_Hnlk3ejWfHqSm6Q"],
    ["Call of Duty", "Call of Duty", "UC9YydG57epLqxA9cTzZXSeQ"],
    ["VALORANT", "VALORANT", "UC8CX0LD98EDXl4UYX1MDCXg"],
    ["MM7Games", "MM7Games", "UCjB_adDAIxOL8GA4Y4OCt8g"],
    ["CashBlox", "CashBlox", "UCY0R0Ck6qK2deVTKkfWJIEA"],
    ["LoL Esports", "LoL Esports", "UCvqRdlKsE5Q8mf8YXbdIJLw"],
    ["S2G", "S2G", "UChR1Yn7YpVrnP-SbsWtjuBA"],
    ["MarioPartyGaming", "MarioPartyGaming", "UCCLtBlCn57o4hg7rnAoPbYQ"],
    ["Siphano", "Siphano", "UCwa-qCAFghXwkcQvLadzRxQ"],
    ["Judo Sloth Gaming", "Judo Sloth Gaming", "UC85aYbNSFjsJdxfpxgQr8tA"],
    ["Orange Juice Gaming", "Orange Juice Gaming", "UC3S6nIDGJ5OtpC-mbvFA8Ew"],
    ["Waqas khalil", "Waqas khalil", "UCxhUzpnvUyijvbci02zv0KQ"],
    ["One Challenge", "One Challenge", "UCVvQREV_htIcqsb79TbmMsw"],
    ["GAME THERAPIST", "GAME THERAPIST", "UCQsgVjy3F_FcqZjHySGh1SA"],
    ["Sword4000", "Sword4000", "UCqt4mmAqLmH-AwXz31URJsw"],
    ["Chicken Leg Piece", "Chicken Leg Piece", "UCsje-LLksF7WKpfFLJFFI2g"],
    ["SS Food Challenge Junior", "SS Food Challenge Junior", "UCG1ynd5PWarCnT9h_ZnEv7w"],
    ["Viwa Food World", "Viwa Food World", "UCBB-MPp_uyVPJBsIO7vfe2Q"],
    ["Roberta's Gym", "Roberta's Gym", "UCDUlDJcPPOOQK-3UrxEyhAQ"],
    ["Ryan Tricks", "Ryan Tricks", "UCP7eT6DcV6Dk5kWOc5hrC6A"],
    ["SpeirsTheAmazingHD", "SpeirsTheAmazingHD", "UCAbdeLiTPdjk1X2TY_ZdLDw"],
    ["Comedian Raj Soni", "Comedian Raj Soni", "UCAFYX16wXQBy0-4T5btHSMw"],
    ["Goldmines Comedy", "Goldmines Comedy", "UC9Gc7V2a2y6nScxIVnrN1Tg"],
    ["Kabir K Prank", "Kabir K Prank", "UCbWAzoOZ-Hoxkx-QwleiQ2w"],
    ["Bharti Prank", "Bharti Prank", "UCeX5xOA4W1PF_MYXYmRAAfQ"],
    ["Comedy Central UK", "Comedy Central UK", "UCsv4YOF2RBYh0NQ1vuHQ-hg"],
    ["LOL JUST FOR LAUGHS", "LOL JUST FOR LAUGHS", "UCZnlRhSFoDwlKhJYH0aeXMw"],
    ["CAP 8 COMEDY", "CAP 8 COMEDY", "UCPllvf-GYocf5we_QgCRGbg"],
    ["Russell Peters", "Russell Peters", "UCek57Is95suO63uuW3iOGQw"],
    ["Laugh Factory", "Laugh Factory", "UCxyCzPY2pjAjrxoSYclpuLg"],
    ["Amit Tandon", "Amit Tandon", "UCJVSs3f-sSMZcIV89Xs-R4A"],
    ["TAMU Physics & Astronomy", "TAMU Physics & Astronomy", "UC4BzfoDeAwqdNckkp0htOuQ"],
    ["Mustard", "Mustard", "UC1ZBQ-F-yktYD4m5AzM6pww"],
    ["Nat Geo France", "Nat Geo France", "UC6dMVNhZmJYFf7SPv1WLMuQ"],
    ["Telugu Experiments", "Telugu Experiments", "UCeuLwuQE8SV7WYFAOoIiI1A"],
    ["ABC Science", "ABC Science", "UCR_kFbcwWy1cKLCkmcMf4lg"],
    ["Banijay Science", "Banijay Science", "UCZSE95RmyMUgJWmfra9Yx1A"],
    ["Science and myths", "Science and myths", "UCNdDUcHGDIbLgJIRBto7gAg"],
    ["Blueprint", "Blueprint", "UCJqo83iPTdpMNOT-3O-RnKA"],
    ["James Webb Space Telescope (JWST)", "James Webb Space Telescope (JWST)", "UCfi4_aCc2nEhtUMSGqaim_Q"],
    ["space and science", "space and science", "UC1-7mA0mKsCTyCMG4JNO3EQ"],
    ["Chuck's Astrophotography", "Chuck's Astrophotography", "UCCllh0nUmlREEvoskaq9b3A"],
    ["Tech Satire", "Tech Satire", "UCON_gtDQSNnWS1gwBcqgRKg"],
    ["Venom's Tech", "Venom's Tech", "UCltuKUCkE82ojAtPJy9rFQA"],
    ["PrathapGTech", "PrathapGTech", "UCn4S6ONdetkpxfuOteHVHhQ"],
    ["Alexander Studios", "Alexander Studios", "UCVwl5YBlImOOJm-fO4mu6pA"],
    ["Digital Doctor", "Digital Doctor", "UCta8FWxM474irDMPABq2o4Q"],
    ["AI News Vortex", "AI News Vortex", "UC_CLCm_Gnz5QCOQRVD-2FJw"],
    ["Kai W", "Kai W", "UCknMR7NOY6ZKcVbyzOxQPhw"],
    ["Mr.Puzzle", "Mr.Puzzle", "UCuZ4plJK1KkSqRBYps3rNww"],
    ["Ivan Miranda", "Ivan Miranda", "UCF3cDM_hQMtIEJvEW1BZugg"],
    ["DroneBot Workshop", "DroneBot Workshop", "UCzml9bXoEM0itbcE96CB03w"],
    ["Unstoppable Gadgets", "Unstoppable Gadgets", "UCAa8xeiClZ6hV1CNNkQK3wQ"],
    ["ND - Woodworking Art", "ND - Woodworking Art", "UChh00WYcDgUZKTZWVrqTiAQ"],
    ["Matthew Parker", "Matthew Parker", "UC27mSaehdPPdqK8_u-g_8Vg"],
    ["IMSA Official", "IMSA Official", "UC58em84jwiyM20qR-iqBDZw"],
    ["Go4x4", "Go4x4", "UCOtCKIoHcQvBl1GzRo7Z2SA"],
    ["Restoration of Everything", "Restoration of Everything", "UC7OJJA9sk3SCcatYvhC1_cg"],
    ["Queen of Supercars", "Queen of Supercars", "UCv0tLoxMyJw0LLAEIpSrvrw"],
    ["Arthur tussik", "Arthur tussik", "UCJDyqaoyVtWKhCiTPZVOoyA"],
    ["CarExpert", "CarExpert", "UC7DvMhvy3H7ntEgn9n3xQcQ"],
    ["Drift Games", "Drift Games", "UC1A_rSUOukzgb3XOJoZ9EMA"],
    ["hella-flush", "hella-flush", "UCaSNNwDLu238uM0qzeDAZIw"],
    ["Dakar", "Dakar", "UCJVKwvv58Xo3Rt4rF3NiL9w"],
    ["RxCKSTxR", "RxCKSTxR", "UCHnE9NodOn_dguyg5_yZXwQ"],
    ["Cat Memes Hub", "Cat Memes Hub", "UCCGWAomYBjF297s9BcjNpHg"],
    ["Free High-Quality Documentaries", "Free High-Quality Documentaries", "UC_g32e3JeECjEuRbk-loywg"],
    ["PETS PRA RIR", "PETS PRA RIR", "UCGeb98nU5LXSjGiqLwo0wFw"],
    ["Esprit Dog", "Esprit Dog", "UCobF55anw_mb6LK3W35lAdw"],
    ["The Golden Kobe Family", "The Golden Kobe Family", "UCAKHJfgRes803gkd2PzPWHQ"],
    ["Funniest Animals Ever", "Funniest Animals Ever", "UCP83iCyLq0Q5VdaQKp0r7kg"],
    ["Funny Dog Bailey", "Funny Dog Bailey", "UCfOc-5FcQLJeoFZ5wyjWYmg"],
    ["Beckman's Dog Training", "Beckman's Dog Training", "UCuOmWJkaAAgP2gMgiLvRSIg"],
    ["Dramecs", "Dramecs", "UCOH-_8n7Mnhsd-NUn2vCGqw"],
    ["Funnycats", "Funnycats", "UC0xXsTglspiMP6lwN18jU8w"],
    ["Tech Master", "Tech Master", "UCglXlpWjIi95auM3umWWLdw"],
    ["_vector_", "_vector_", "UCzJ53fi4NuDCYWOk9PtEkCA"],
    ["Fabiosa Best Lifehacks", "Fabiosa Best Lifehacks", "UCF5Rp2ghzXsX6vwYqa7aepg"],
    ["GOLU008", "GOLU008", "UCl1oiiVVTQkD2zq8beALVjA"],
    ["Great Indian Asmr", "Great Indian Asmr", "UCovfq4h24UvKIju6kqqNu4A"],
    ["Kim&Liz ASMR", "Kim&Liz ASMR", "UCZ8MqcJVNNq6d1KARqqI19g"],
    ["Tech FC Shorts", "Tech FC Shorts", "UCBbeXVY55K5estTHrKWJ5Yg"],
    ["Adam Rose", "Adam Rose", "UCASNVFmXvxpj31ZKXZ6K7Xg"],
    ["Hanby Clips", "Hanby Clips", "UCbYvvLKojVDpeYUn9TPENDQ"],
    ["The Hoof GP Clips", "The Hoof GP Clips", "UCa1TJlv21wKLrd4rJxZTF1g"],
    ["The Tiny Foods", "The Tiny Foods", "UCHPKIXAkP3VuBLgmYe9dHPg"],
    ["PlataBush", "PlataBush", "UCwRohIVTsUkC23qRZVBbS0g"],
    ["Dash Empire", "Dash Empire", "UCtNxjL-8WeFZ6LbfrOYgNoQ"],
    ["Nofaxu", "Nofaxu", "UCPdqoqx0_-fPdAGSkRvZV1A"],
    ["Gaming Insects", "Gaming Insects", "UCWRWUAPowgvDTeS3eWPZuwg"],
    ["I AM KOPI", "I AM KOPI", "UCNS40z5zioJ1MTNLyoe8_kg"],
    ["HALNY", "HALNY", "UCRwOiv5x4W5xUZOV006hp9g"],
    ["4x4 gaming", "4x4 gaming", "UCZRuefnmW9ngPuLp1vryBpw"],
    ["Rauntzent", "Rauntzent", "UCBZ9K7528aH7OEXDHE7gO6Q"],
    ["Dragoon", "Dragoon", "UCVEUCWGFB_-ojubEDjts2nA"],
    ["Sharpness", "Sharpness", "UCcsTbJjR3c8pOpfiv_d3wwg"],
    ["DevXD", "DevXD", "UCXJCdsQ15SYCMrG8ZSFwnEA"],
    ["Domtendo", "Domtendo", "UCXGPGV90SPduyn9LVX9s7Kw"],
    ["BeardBear", "BeardBear", "UCZU03wNQEGmDkGcNN-BT2Ng"],
    ["James Turner", "James Turner", "UC65SbK7DTllBxF7Uzinkgdg"],
    ["More Chuff", "More Chuff", "UC8QylkZmeGTi5Y2VR5bf7VA"],
    ["tomosteen", "tomosteen", "UC5CVHySclG0LJWhnjD_wbtg"],
    ["MandJTV Plays", "MandJTV Plays", "UCnepIUw_tvOatokJAB1yipA"],
    ["MoistCr1TiKaL Gaming", "MoistCr1TiKaL Gaming", "UCxfr3b8IuHSzu22UHnAvHWg"],
    ["tarik", "tarik", "UCTbtlMEiBfs0zZLQyJzR0Uw"],
    ["Games Done Quick", "Games Done Quick", "UCI3DTtB-a3fJPjKtQ5kYHfA"],
    ["City Planner Plays", "City Planner Plays", "UC8WAaaW2FnctRI9coYJoUdA"],
    ["Joocie", "Joocie", "UCmzVN3Hd987Pd1OlBHCU4AA"],
    ["BaRaDa", "BaRaDa", "UCUC_P0yFC89FtW66tIJW0Qw"],
    ["Hungry Vishal Show", "Hungry Vishal Show", "UCJDnCgAy8mmK3hPe1wfnMSQ"],
    ["Priyanka Tiwari", "Priyanka Tiwari", "UCRf6dfFdV9wU-gSB9fpHmcQ"],
    ["APPUZ TUBE VLOG", "APPUZ TUBE VLOG", "UC-B5BzrGvyvrzO63hfxAl4A"],
    ["MF Food Challenge", "MF Food Challenge", "UClvbVEzHhoQDrossbx5RInw"],
    ["Anju Family Challenge", "Anju Family Challenge", "UCHSrnDTtnPbq_X6vMWcqniA"],
    ["galvsfood", "galvsfood", "UC0X5ohqBocOxmgZdyGW4mrA"],
    ["MuffinJuice", "MuffinJuice", "UC3vU7FKUL4nW30gXCmTC6Hw"],
    ["Mayank Kaushik", "Mayank Kaushik", "UCxAClhiuDz9kyQ4xjuRuz6w"],
    ["The Studio", "The Studio", "UCG7J20LhUeLl6y_Emi7OJrA"],
    ["Momentum", "Momentum", "UCtbR0PykhOjHOMqfkbIw5kA"],
    ["Trevor Noah", "Trevor Noah", "UC8bTQzxgvKkXDAaWkeuUlkg"],
    ["Bill Burr", "Bill Burr", "UCAp990eMLzmei84WNR4ptgA"],
    ["Hasan Minhaj", "Hasan Minhaj", "UCarEovlrD9QY-fy-Z6apIDQ"],
    ["Sebastian Maniscalco", "Sebastian Maniscalco", "UCxPmXKxJcDAhuYVHeFFyGTA"],
    ["jimgaffigan", "jimgaffigan", "UCNhLt0Z5VL_9dcR27wnbQhA"],
    ["Theo Von", "Theo Von", "UC5AQEUAwCh1sGDvkQtkDWUQ"],
    ["Kill Tony", "Kill Tony", "UCwzCMiicL-hBUzyjWiJaseg"],
    ["Taskmaster", "Taskmaster", "UCT5C7yaO3RVuOgwP8JVAujQ"],
    ["Cherdleys", "Cherdleys", "UCPHeAtHSXnymNh8b_Kkj2rw"],
    ["Rahul Dua", "Rahul Dua", "UCNqA44cRILQDwm9MG0vV-Og"],
    ["Matt Mathews", "Matt Mathews", "UCorzBEXRwNBoWOeZ4x-596g"],
    ["Cody'sLab", "Cody'sLab", "UCu6mSoMNzHQiBIOCkHUa2Aw"],
    ["Isaac Arthur", "Isaac Arthur", "UCZFipeZtQM5CKUjx6grh54g"],
    ["PBS Terra", "PBS Terra", "UCpxYSWgxVt3Pyn1ovXsGQ0g"],
    ["Epic Spaceman", "Epic Spaceman", "UClYDoTmBdnafBCHhnUCqvtw"],
    ["vt.physics", "vt.physics", "UCuO1xKv8PwUCdQ1b3eY1TrA"],
    ["European Space Agency, ESA", "European Space Agency, ESA", "UCIBaDdAbGlFDeS33shmlD0A"],
    ["NASA Goddard", "NASA Goddard", "UCAY-SMFNfynqz1bdoaV8BeQ"],
    ["NASA Jet Propulsion Laboratory", "NASA Jet Propulsion Laboratory", "UCryGec9PdUCLjpJW2mgCuLw"],
    ["The Why Files", "The Why Files", "UCIFk2uvCNcEmZ77g0ESKLcQ"],
    ["CrunchLabs", "CrunchLabs", "UC513PdAP2-jWkJunTh5kXRw"],
    ["It's AumSum Time", "It's AumSum Time", "UCobgOt3poNKlml3Y5TnVU8Q"],
    ["This Old Tony", "This Old Tony", "UC5NO8MgTQKHAWXp6z8Xl7yQ"],
    ["Hardware Canucks", "Hardware Canucks", "UCTzLRZUgelatKZ4nyIKcAbg"],
    ["Level1Techs", "Level1Techs", "UC4w1YQAJMWOz4qtxinq55LQ"],
    ["Craft Computing", "Craft Computing", "UCp3yVOm6A55nx65STpm3tXQ"],
    ["Dawid Does Tech Stuff", "Dawid Does Tech Stuff", "UCvcRA2Hva1lULVf4GCouH8w"],
    ["Monitors Unboxed", "Monitors Unboxed", "UCDKLZBNM9XZ7pHPZF9D8xDQ"],
    ["Matthias random stuff", "Matthias random stuff", "UC3_AWXcf2K3l9ILVuQe-XwQ"],
    ["Freakin' Reviews", "Freakin' Reviews", "UCTCpOFIu6dHgOjNJ0rTymkQ"],
    ["PC Centric", "PC Centric", "UC54-Zt4_z6W81N5X3OnHCEw"],
    ["Toasty Bros", "Toasty Bros", "UCwdEr_DVvYp6Maf-OTw7z_w"],
    ["Shirahaha", "Shirahaha", "UC_V3tHuUa0lsP19bO5-RK4A"],
    ["BigTime", "BigTime", "UCxpbaAGBv4zrRJx_AjGdVLA"],
    ["Gas Monkey Garage", "Gas Monkey Garage", "UC9Fj-4oQzaEPkg-XHjqZE0g"],
    ["Mat Watson Cars", "Mat Watson Cars", "UCulu1KUYJ_2OBDouc_d-cUA"],
    ["Spotto", "Spotto", "UCKgt2b1UoP96etelYp1GPUQ"],
    ["Magnacars", "Magnacars", "UCDjuge3znPZOc7W2-AsY3Xg"],
    ["David Freiburger", "David Freiburger", "UCFLVC_a8re9aV_58GuibCeQ"],
    ["Vice Grip Lodge", "Vice Grip Lodge", "UCJVsZlOKBCUN8MMJeDmnA4g"],
    ["Puddin's Fab Shop", "Puddin's Fab Shop", "UCf6kbcafhNg5B-HaybBOkYg"],
    ["Rainman Ray's Repairs", "Rainman Ray's Repairs", "UC7qMMY6UJHpNakTDMz6vVXQ"],
    ["What Car?", "What Car?", "UC-GJbheknHZhSM7-Jgn63jg"],
    ["Mecum Auctions", "Mecum Auctions", "UCmv1tkDejGDeUKpScvDwkZA"],
    ["Jackson Galaxy", "Jackson Galaxy", "UCheL-cUqfzUB8dfM_rFOfDQ"],
    ["Flatbush Cats", "Flatbush Cats", "UCTl8bLnzuZzID1kIhpbS5vQ"],
    ["Dr. Karen Becker", "Dr. Karen Becker", "UC05rmPFOxaUfWAWgJ0P-d-w"],
    ["Nate Schoemer", "Nate Schoemer", "UC08iaD15_KagfPe0N4y4jww"],
    ["Robert Cabral", "Robert Cabral", "UCJDSFaLJsLt2yHEKp3JM4_g"],
    ["Cornell Lab Bird Cams", "Cornell Lab Bird Cams", "UCZXZQxS3d6NpR-eH_gdDwYA"],
    ["Wildlife World", "Wildlife World", "UCqrg-CrSVAjTYCy4f6LBD4g"],
    ["FunnyCat World", "FunnyCat World", "UC0naKAhoHzcYzTnk4G9oMrw"],
    ["Merv the Cat (...& Chad)", "Merv the Cat (...& Chad)", "UC2pJiqq1DE5P3qbFvqVpW1g"],
    ["Cat Trumpet", "Cat Trumpet", "UCI-Ho-GaKYbtMzXJWmWAsrg"],
    ["Father Fish", "Father Fish", "UC_yczBK9HleS-HOFFHtM5Wg"],
    ["JackJack Creator", "JackJack Creator", "UCARoBQgi_oHX76rNVYaSrZw"],
    ["TWCDesign", "TWCDesign", "UC9bZy627A--NKLGtf9LnAJA"],
    ["EmSwizzle", "EmSwizzle", "UCZeKXaDbtL2GbfoB8hldseQ"],
    ["justinthetrees", "justinthetrees", "UCWjxOXQaHl4R_pEwFgJgEsw"],
    ["Eoin Reardon", "Eoin Reardon", "UCGqh9W2KYTWbqVY1gxRAncA"],
    ["Miniature Cusina", "Miniature Cusina", "UCbtgvc9joz_6xBr4OLoy0iA"],
    ["Mountain Rug Cleaning Shorts", "Mountain Rug Cleaning Shorts", "UCwvOMGeTNZGLqTxWNtutotw"],
    ["Cleanwithbea", "Cleanwithbea", "UCU_ZKTv5Vc3DPsowV1s1B6A"],
    ["Gadgets Hub Shorts", "Gadgets Hub Shorts", "UCZi57xVUqJ-tzoWGrlEnAaw"],
    ["Jocie B ASMR", "Jocie B ASMR", "UCD_wbYHQeVbx_utWokhFdEw"],
    ["The Best Satisfying", "The Best Satisfying", "UCVb3Kouf3YKbazTzUOlD3Ag"],
    ["Zud", "Zud", "UCgYJLAsnjCZk9ocyIywgbiQ"],
    ["Polar Cat", "Polar Cat", "UCjFXF_sjV67wEH1Nr7e29wQ"],
    ["Greg Builds", "Greg Builds", "UC9Mbj5qhSOeiWSPaYFEhYwA"],
    ["Catlinecrafting", "Catlinecrafting", "UCMhP9J6Ps0KHb07VpoljzYA"],
    ["NeatCraft", "NeatCraft", "UCd2kTFZbAC912FbTjYEB6OQ"],
    ["XNKMS // Collie", "XNKMS // Collie", "UC34vEx4swR9__lWGJyhowGA"],
    ["Big Jim", "Big Jim", "UCZhbLTgI9n5YN48y2xvCi5w"],
    ["Avalon", "Avalon", "UC1rWshaU-4jMHIo50XbcD6w"],
    ["Swisser", "Swisser", "UCYx17wmSmWw-uKDaNoSqjmw"],
    ["chobbin", "chobbin", "UCyzQAByiQ7yfsdIiBzbFeVg"],
    ["SubmarineMC", "SubmarineMC", "UC3bEtymTou3XxNwz6ESr3uA"],
    ["KeemSama", "KeemSama", "UCw08ER1S6mrydJSVn81THlA"],
    ["Dina Belenkaya", "Dina Belenkaya", "UCE1u2aEeOZn22nsochlieFQ"],
    ["Mortismal Gaming", "Mortismal Gaming", "UCEQ7KR9enYdQsB6kcMnw0NA"],
    ["Inbound Shovel", "Inbound Shovel", "UCdYwjLVP-98bptdlQFO_5zQ"],
    ["Jonas Tyroller", "Jonas Tyroller", "UC_p_9arduPuxM8DHTGIuSOg"],
    ["TTone", "TTone", "UCs2FTePCk7JrJOulcC881Hg"],
    ["Wicked Gamer & Collector", "Wicked Gamer & Collector", "UCW_sIU3MaWW5cXSjGqNIvbw"],
    ["MrKravin", "MrKravin", "UC66gApP0mkdcFqVXyyZy9KQ"],
    ["Indie Game Joe", "Indie Game Joe", "UC1ImbeucTaPlvNKg9awoAQA"],
    ["joliefish", "joliefish", "UCdFRfwJ4RVZaYy4QBDplRpQ"],
    ["Old Classic Retro Gaming", "Old Classic Retro Gaming", "UCwPuDKd7DGdQTB8inKcyPNw"],
    ["Kate Ovens", "Kate Ovens", "UCcwaflWAflgt8EVa7CZQSog"],
    ["Geoff Esper", "Geoff Esper", "UC7hqQ5P02r0fgAfQxd5bbUQ"],
    ["Tizzy", "Tizzy", "UCgrh7JDdKqspY83TakPZ-DA"],
    ["emmalution", "emmalution", "UCARwpaFIK0_Fg6m0u2l5Gcw"],
    ["Record Breaker Rush", "Record Breaker Rush", "UC5pxALUayX9yjwGl3rncQRw"],
    ["Tan SoLo Survival", "Tan SoLo Survival", "UCnZLIM7-ccVJ7gtskH6Hgjg"],
    ["Oxide: Survival Island", "Oxide: Survival Island", "UChXDI3tJipKQtaduhDEmRqg"],
    ["SimRacing604", "SimRacing604", "UC5TKsYS0rRGxIK2JrYWGDaA"],
    ["Lucy Lumen", "Lucy Lumen", "UCDRFbE1xnJtTCiRFdSKPdLQ"],
    ["Vickyy and Jennyy", "Vickyy and Jennyy", "UC6ZGDNCKpFSN6MupqX35FEQ"],
    ["5-Year Crafts Monsters", "5-Year Crafts Monsters", "UCreJ1Or9U39q4cx_3wrK1zQ"],
    ["Madhur Virli", "Madhur Virli", "UC11O9Kt8H4O37Tfjyxz1O9Q"],
    ["In Godfrey We Trust Podcast", "In Godfrey We Trust Podcast", "UC9pY7pvK-F3S17lBK2yhgvw"],
    ["FULL SEND Podcast Clips", "FULL SEND Podcast Clips", "UCOgGwJ2o1mxeS4eVb9_UQaw"],
    ["Talkless Comedy", "Talkless Comedy", "UCXVw3DXvUvlgywFy9NkiH9w"],
    ["BBC Scottish Comedy", "BBC Scottish Comedy", "UCECtTRy8ZqdD9XSt79Q7i3Q"],
    ["Dragos Comedy", "Dragos Comedy", "UCGmFvH5bL4sUerU76Nr2f8A"],
    ["Comedy Without Errors", "Comedy Without Errors", "UCBtWQTdJwOwC1YJPyCeugIg"],
    ["Near Death", "Near Death", "UCbnQ32YJ3FFbZNPLjNcPA2A"],
    ["Comedy Untamed", "Comedy Untamed", "UCuKHO4XPTwLyFzYIz8lCaRw"],
    ["Navin Kumar", "Navin Kumar", "UC1T5f4N3NpbngsaNwNQxEHw"],
    ["Bron Lewis", "Bron Lewis", "UCt4CxX1Tp9uBMS2HIdXefAg"],
    ["Cyber Mind Space", "Cyber Mind Space", "UC8MQz2nHPpt1WXM3imG730Q"],
    ["Scholastic STEAM", "Scholastic STEAM", "UC7sblEA7FwjSv7z_TWsYQ6g"],
    ["Sleep On Science", "Sleep On Science", "UC-TjVEuwB5EwpA4k8XQulag"],
    ["Astronomy and Nature TV", "Astronomy and Nature TV", "UCIwQ5bWXAf57sE5HN6ldW3Q"],
    ["BioMan Biology", "BioMan Biology", "UCrNVCo5Kj9SjHsg69K16kAA"],
    ["Cube Chemistry", "Cube Chemistry", "UCAIEeFbKGEFZ8BDQW1Hhwgg"],
    ["Cosmic - Space Documentaries", "Cosmic - Space Documentaries", "UC2taj8m6AKja_4BEM_Ald9g"],
    ["Physics Made Easy", "Physics Made Easy", "UCDuKjUhIhctf7NDGOjgg89A"],
    ["Science Before Sleep", "Science Before Sleep", "UCE4CwHCOVG7mCdbmp8hjXgw"],
    ["7 Days of Science", "7 Days of Science", "UCpwOczCmYOGhF3Id5H0G5-Q"],
    ["Astro Amateur", "Astro Amateur", "UCkHCdPut09SQOFDm3PHbH1Q"],
    ["Fireball Tool", "Fireball Tool", "UCVveEFTOd6khhSXXnRhxJmg"],
    ["Crafted Workshop", "Crafted Workshop", "UC-hTi9atsD6wAl2s46LpAVw"],
    ["731 Woodworks", "731 Woodworks", "UCSLClJLzdUMRMe0E4SPfc-w"],
    ["Techno Tim", "Techno Tim", "UCOk-gHyjcWZNj3Br4oxwh0A"],
    ["Joey Does Tech", "Joey Does Tech", "UCU0EcCb7B_Ln-8hR_edLsHw"],
    ["Mend It Mark", "Mend It Mark", "UCZHhLyDll3hYHC0pyjbWFJA"],
    ["Volos Projects", "Volos Projects", "UCit2rVgOvhyuAD-VH5H_IHg"],
    ["flurples", "flurples", "UC4_ffewz_NOv_T-r2Xx8KhQ"],
    ["RetroGameTech", "RetroGameTech", "UCjNptkIQQgSC17W-oobhQ_A"],
    ["Smart Home Junkie", "Smart Home Junkie", "UCVtQ4AOSmCFUuvixddYiSxw"],
    ["3D Printing Canada", "3D Printing Canada", "UC-skXpTftJJwg5WzLpFLXlA"],
    ["HumbleMechanic", "HumbleMechanic", "UC2gRQKQgI3CsrcnMuHPyYsQ"],
    ["Steve Morris Engines", "Steve Morris Engines", "UCYI0jaSzd7aLRj7KCGHkz3g"],
    ["RC CAR HOBBY", "RC CAR HOBBY", "UCYXvCcDgRi5RNb1Zi4Yz-aA"],
    ["Dave’s Engines", "Dave’s Engines", "UCnyMcVtx2W-LTaYgPG-Kd8Q"],
    ["Val Tools", "Val Tools", "UCfKQToeCaAJS9o4Ku4gThDA"],
    ["Mark Santa Maria", "Mark Santa Maria", "UCW_boHRuh7RT4ukTwDELMGA"],
    ["Mechanic Mindset", "Mechanic Mindset", "UCV8ISIAn_R9qSwZ8fOaUTug"],
    ["Nothin’ But Car Reviews", "Nothin’ But Car Reviews", "UCNUozQ8WSD9QdDntuQ6dWOA"],
    ["This Old Car", "This Old Car", "UCxxf6Z_V28hBbQwQXmt8ZOQ"],
    ["Core Restoration", "Core Restoration", "UCRDu7uaq8J3dbsmJUPJL2Sw"],
    ["Peak Car Restoration", "Peak Car Restoration", "UCcIBup6hID4kgewRa6sSurQ"],
    ["Dani Connor Wild", "Dani Connor Wild", "UCx9JiwPgJHy4cMThY4nmQmA"],
    ["International Animal Rescue", "International Animal Rescue", "UCvTjxxIIDaE0ydeMqbSStgw"],
    ["TEAM Aquascape", "TEAM Aquascape", "UCbOyl13WDs8xYECSKZgoYsw"],
    ["Pet Birds", "Pet Birds", "UCCywBf7wBrPw93QQUlU9Xiw"],
    ["Dog Psychology 101", "Dog Psychology 101", "UCEolyzVBGYXlJxRAXO2Oubg"],
    ["Furball Farm Cat Sanctuary", "Furball Farm Cat Sanctuary", "UCCBtzQdyjuJci9uqDF3lpZQ"],
    ["Dog PlayGroup Stories", "Dog PlayGroup Stories", "UCvn5y0zlNXW94D1cuelZzWQ"],
    ["Life With Pigs Farm Animal Sanctuary", "Life With Pigs Farm Animal Sanctuary", "UCSl3o2T9-EeHPidUcz7HinA"],
    ["Jacobs Ridge Animal Sanctuary", "Jacobs Ridge Animal Sanctuary", "UCuw8WR0_jLMazrkzJ4_yVPQ"],
    ["Backyard Birds of Australia", "Backyard Birds of Australia", "UCjtZK3Vu1ofLkPL7mbyLMkw"],
    ["Aquascaping Cube", "Aquascaping Cube", "UCerLq5qPekEit853ivvyOmA"],
    ["Mini Cakes", "Mini Cakes", "UCQwOSrYQY6EU687M3aqv1Hw"],
    ["Rusty Restore", "Rusty Restore", "UCB4ex-H6lTRG0H8Li6zE4rg"],
    ["Sprice Machines", "Sprice Machines", "UCHlP-un62ExatfZlxtXR9tA"],
    ["Magnus Rug Cleaning", "Magnus Rug Cleaning", "UCBPc8Gt6KGIXgXOizL58UYQ"],
    ["Satisfying Tech", "Satisfying Tech", "UCsjsUvAs6-BBK9KcS5oFYLg"],
    ["Satisfying Art Wendy", "Satisfying Art Wendy", "UCS0Hf856yOuirCC0Mh7f2QA"],
    ["Restore Technique", "Restore Technique", "UCmJ5a16-2dJ8uvAA-1aj-hg"],
    ["CamboFixing Shorts", "CamboFixing Shorts", "UCMhQN5zd6KzFyH_ny8xBbmA"],
    ["Takes a Village Cleaning", "Takes a Village Cleaning", "UCXsM1hi4FJRlboXoUPFn20Q"],
    ["Hoof Satisfying", "Hoof Satisfying", "UCJFKLZTKsCXwichY-PiD3jA"],
    ["Satisfying Japan", "Satisfying Japan", "UC75gb_Y3HNvGEMcDU9g34dQ"],
    ["Dallasmed65", "Dallasmed65", "UCck4YyykoNPTUmXntpQrZrg"],
    ["PythonMC", "PythonMC", "UCq-9jiz3k4LP6F39pZoq8MQ"],
    ["WaxFraud", "WaxFraud", "UCqb4xtDkHYeiC8u-EHLl5Xg"],
    ["Necron", "Necron", "UCwuFw8yu4RVeT4Fr3l8Je9A"],
    ["BlockerLocker", "BlockerLocker", "UCFTkn-4c_0BRC5-8ZWZcoVA"],
    ["Swight", "Swight", "UCF-XzL_eDeU31Q7fC52OlBw"],
    ["prime mods", "prime mods", "UCr8mx3yELfWfxzbdfOIu1UQ"],
    ["Timtenth_Buildings", "Timtenth_Buildings", "UCx5t-pCDjRVJ3Iulsl2f9hQ"],
    ["TomOnMars", "TomOnMars", "UCubjXlxd46SeXlY38_M5ycw"],
    ["Charliecustard builds", "Charliecustard builds", "UCE1G5LNGGVAuA-cUS8I-0yw"],
    ["Capade", "Capade", "UCl2AwLR-dOJaw9MwZiscXsQ"],
    ["Stumpt", "Stumpt", "UCVH4oOW0CBJ1W_WsJKd_62Q"],
    ["Play On Tabletop", "Play On Tabletop", "UCJ4-WFTrDNWvcM7dEC6E2mw"],
    ["T90Official - Age Of Empires 2", "T90Official - Age Of Empires 2", "UCZUT79WUUpZlZ-XMF7l4CFg"],
    ["Roffle Lite", "Roffle Lite", "UCLnar-aS8iHa2ldj1w_pgJQ"],
    ["Zueljin Gaming", "Zueljin Gaming", "UCB-UY_HpZgYMfkYi2Xxs-lA"],
    ["Casual Cooper", "Casual Cooper", "UCTPwYfe6ObcCueD6ajR0awA"],
    ["Tabletop Minions", "Tabletop Minions", "UC2CKTY1TXQ4YQ3AHvyCgtbQ"],
    ["SharkyGames", "SharkyGames", "UCyCgjSekvrCrR0dZvJPp46g"],
    ["Video Game Restoration", "Video Game Restoration", "UCb3qAMd6nI1fVYAQ_hclw2w"],
    ["Joe's Classic Video Games", "Joe's Classic Video Games", "UC9mrDyAw2EvsnFozzrxLrmQ"],
    ["Robert Thomson", "Robert Thomson", "UC7Ci1k4sVwmk-Nnb0Q988Aw"],
    ["Fozo", "Fozo", "UC4NKi3-86NdHPiVz5QqDN9g"],
    ["Wade Papenfus - Offshore Tales", "Wade Papenfus - Offshore Tales", "UC1tom7qzIhM0OhCI7wSB2tA"],
    ["Penguin DIY", "Penguin DIY", "UCUcWguV9it93wMVzkOBPrAQ"],
    ["DIY In Progress", "DIY In Progress", "UCiBD-BpwTooWML8IJZ609sg"],
    ["Hornetron", "Hornetron", "UCvBNNrvyAJa5gijSKqsL_tQ"],
    ["STEEL ROD Radim", "STEEL ROD Radim", "UCPIepy-xXJh-5DRaeAqwgOQ"],
    ["Ryguy v2", "Ryguy v2", "UCrnJBS7Lb3rGUVWLvv-_czA"],
    ["Cassie Aran", "Cassie Aran", "UCDIJ51_4G_BXD9x_Wde8pMA"],
    ["MXC Builds", "MXC Builds", "UCc_n0ml4GhGA1fO07yWIGnQ"],
    ["lowkey", "lowkey", "UC_HX7WdiAWRZgcG7aOYtCNg"],
    ["Food Challenge Sisters", "Food Challenge Sisters", "UCe3ArXrFDeCM_miFp9TH_vw"],
    ["BBC Comedy Greats", "BBC Comedy Greats", "UC7foTxErVJKorAitAcJuqDA"],
    ["Nandu Ramisetty", "Nandu Ramisetty", "UCWwPvZvoWub-Yb0P9d5bYzA"],
    ["Raunaq Rajani", "Raunaq Rajani", "UC6E6CgKiRlUxwmEW1Sd9_vQ"],
    ["Letterkenny Problems", "Letterkenny Problems", "UCwyCwL-apAJQjmSp5jKGzaw"],
    ["Fails Boss", "Fails Boss", "UC8JaQFySAfOdOYkWURN3z8g"],
    ["We Saw That", "We Saw That", "UCngpLcq1RUsc20djUDgi8-A"],
    ["Kaneez Surka", "Kaneez Surka", "UC6a7TnbzoeggcDscJBrR0kw"],
    ["Puppet Edgar", "Puppet Edgar", "UCa6YLYY-0IHAo0Nc-iL5GNQ"],
    ["Parody Project", "Parody Project", "UCwlHzGKZA-e2GeLMjIE51uw"],
    ["Justin Talks Puppets", "Justin Talks Puppets", "UChJa4RecADBB4_PJ5NnObrw"],
    ["Satyajit Padhye - Ventriloquist & Puppeteer", "Satyajit Padhye - Ventriloquist & Puppeteer", "UCm5Axv19N07lP-R5jY2nL6A"],
    ["New Scientist", "New Scientist", "UCt5OA3LingpZBeEyPYmputQ"],
    ["Marty and Michael", "Marty and Michael", "UC-0rc6xMif7jpVLW4Gl6xYw"],
    ["SunshineNate", "SunshineNate", "UCKoNUekXPpdMoVFOsKP6pUw"],
    ["Damon Scotting", "Damon Scotting", "UCfa7MqiicQeOj-vYj0uXedw"],
    ["Kosmic", "Kosmic", "UC6esFMAIud24sYSHfHGzPhg"],
    ["Leah4sci", "Leah4sci", "UCvNn3nXnH9YEtHEymb7MX6A"],
    ["For the Love of Physics", "For the Love of Physics", "UCOfLm6gZGt3vwTMKRg-irhg"],
    ["The Virtual Telescope Project", "The Virtual Telescope Project", "UCbnPQoG4Oakfz7EW5D8E2ig"],
    ["DudeLovesSpace", "DudeLovesSpace", "UC77ln0ctwwGMgr0o7Ls4mmg"],
    ["LearnToStargaze", "LearnToStargaze", "UCAev2dFkQabk9nfqMjDJbiQ"],
    ["Jared Cooke", "Jared Cooke", "UCX1z_XtoyN-Mv020CAwcBog"],
    ["Inheritance Machining", "Inheritance Machining", "UCVI8Mfisni3GaobL1e2JOIQ"],
    ["Hardware Haven", "Hardware Haven", "UCgdTVe88YVSrOZ9qKumhULQ"],
    ["NYC CNC", "NYC CNC", "UCe0IyK4ntgdPTTjsxjvyHPg"],
    ["DIY Montreal", "DIY Montreal", "UCCvA0z4c_gJnlbCzvGtTX5w"],
    ["Electronics Repair Basics_ERB", "Electronics Repair Basics_ERB", "UCIB8y-y9_0LdSnLqpeXs7sA"],
    ["Two Moose Design", "Two Moose Design", "UCwCvuJEBE0DPAncgXl7cybg"],
    ["mikeselectricstuff", "mikeselectricstuff", "UCcs0ZkP_as4PpHDhFcmCHyA"],
    ["alexotos", "alexotos", "UCxOdCYPuEPY996im9u_tFBQ"],
    ["TRIPLE R", "TRIPLE R", "UCFAmxzLAzEZpnSgsrizyd6Q"],
    ["FesZ Electronics", "FesZ Electronics", "UCsWRAAMs_Cn78_kRLSpkb6w"],
    ["Ham Radio Tube", "Ham Radio Tube", "UCjETc3psT6i7B5z6S1Y3ojQ"],
    ["SAMMIT", "SAMMIT", "UC8zj1R6B-mDLx9vlF1VqTeg"],
    ["To Be Driven", "To Be Driven", "UC8O3yyxXgqWQeOFaSFG3wFw"],
    ["CK Wraps", "CK Wraps", "UCcvrUINxcy_cHZOmg3KGsOg"],
    ["Hampus Granström", "Hampus Granström", "UCrMRxFKsOQ_RhZuXGQBzjxg"],
    ["Full Custom Ian", "Full Custom Ian", "UC7l6Dg940gDM0J5PoopQVHw"],
    ["Backyard Barn Finds", "Backyard Barn Finds", "UC9iTAyU0KTLlQewS6Ey_3Wg"],
    ["James Baldwin", "James Baldwin", "UC0Ene38yf-Y6movLKSvc0Iw"],
    ["Drift HQ", "Drift HQ", "UCwPP1u-9pnc1RQ5Z81pPUaw"],
    ["Colt Builds It", "Colt Builds It", "UCe4UcOSecMWrJIFpt7csvDQ"],
    ["The Barn Brothers", "The Barn Brothers", "UCm8kvQiQVxJBiCj0Jgeuc1w"],
    ["Garage Avenger", "Garage Avenger", "UCVOyyAChQzN3HZSakwFn-3Q"],
    ["Paw Squadron", "Paw Squadron", "UCxaNGRFsS06rPm5u5VPs_Ug"],
    ["Viktor Larkhill", "Viktor Larkhill", "UCjISfp5zGQYW3R4HpTs2iTw"],
    ["Victoria Raechel", "Victoria Raechel", "UCMwnCA2CMDQnoQ-UOrwVMUw"],
    ["KPassionate", "KPassionate", "UCUvSqEH92Fqn9uw1kmCfLGA"],
    ["Mr. Tank", "Mr. Tank", "UCX2ZlFJdwV0rMM9Agl4Wjjw"],
    ["Ryan Rose", "Ryan Rose", "UC5JSKOgyoJCX53KOUaRkBhg"],
    ["Dustin's Fish Tanks", "Dustin's Fish Tanks", "UC4j90aZYe6v7J4Yb6qpbiLw"],
    ["Instant Birds", "Instant Birds", "UC8iuKYiEjQd1Yc3Mq-tnIMg"],
    ["Canine Revolution Dog Training", "Canine Revolution Dog Training", "UCXqj5JQz2uWfrg03aPEGzjw"],
    ["Parelli Tube", "Parelli Tube", "UCZnaM6MmlfN9hEv4Rog7y1w"],
    ["Sea&me", "Sea&me", "UCP_Znx2tKDKi3TrqU0bAjyg"],
    ["Bake My Day Mimo", "Bake My Day Mimo", "UC1KS73zK21sGvsSvCGV3TUw"],
    ["Henry Keate Carpentry Shorts", "Henry Keate Carpentry Shorts", "UC8eGIVXzAeYpFFkBjTUfbbQ"],
    ["Messy Baker", "Messy Baker", "UC1u7Yw96GX8KMIjaGDLAQrQ"],
    ["Saramics Pottery", "Saramics Pottery", "UCQBUAvx3zZ7Fac0n71Rqp3w"],
    ["Tino Car Care", "Tino Car Care", "UCASZsmTeVdYZiPm3omEImbQ"],
    ["Silky Gem Crystal Candy", "Silky Gem Crystal Candy", "UCqRl8xqRmRRTvJRjhBgaqcQ"],
    ["Spankin Clean Detailing", "Spankin Clean Detailing", "UC2HtG1aQHmWkixjQl-iabNA"],
    ["Wood Cutting Works", "Wood Cutting Works", "UCKNk26UvzyV5gJr-SesY9TQ"],
    ["Mokong TV Shorts", "Mokong TV Shorts", "UC38W1aYksVTX_-HwVb8d8og"],
    ["Designs by Donnie Woodworking", "Designs by Donnie Woodworking", "UCx7yZrP5CT4tXSjJRsKx_kw"],
    ["Hamim CNC wood art", "Hamim CNC wood art", "UCKu7NavOuQppgwi1WFeyUsA"],
    ["RagePlaysGames", "RagePlaysGames", "UC6rh8LB2fg1BB2qq6u5Zm6Q"],
    ["Mapicc", "Mapicc", "UCiytbL7aJQ_ak05CWfnOqgQ"],
    ["Grazzy", "Grazzy", "UC19Tqf8QXE0--j8kFfcbKCg"],
    ["Cortezerino", "Cortezerino", "UCO24w9B_-i-qZmss01_N6AA"],
    ["Mr Beardstone", "Mr Beardstone", "UC8eiUrkeQZ9_M3gXKSGnqeg"],
    ["Lex The Builder", "Lex The Builder", "UCFnSTNsKnhS2LYBJGv96wwQ"],
    ["FitCereal", "FitCereal", "UC50sJRotxNjIN5kGPdU760g"],
    ["SixWings", "SixWings", "UC7JVJ8qLzRzGRPiivttAtsA"],
    ["Woocified", "Woocified", "UCQWMh0mHfW7xLZx4_LzxV9A"],
    ["Capy Builds", "Capy Builds", "UChH5B3LoRreqMT7DRSWKEZg"],
    ["Peaceful Penguin", "Peaceful Penguin", "UCpbUjwgbAtsdG-kM8dVLXIA"],
    ["zwiggo", "zwiggo", "UCXWb0sqn079nk24UMHP-ToA"],
    ["Granty", "Granty", "UC9NnPJ4oNYkDXzD14zaOqJw"],
    ["James Channel", "James Channel", "UCx6cailiCkg_mlMM7JX5yfA"],
    ["MoreAnt", "MoreAnt", "UC8b3qCYKJauRjPDpBgPtMpw"],
    ["John Hancock", "John Hancock", "UCkDwUy-wt1adtSyd227TNdA"],
    ["Nenriki Gaming Channel", "Nenriki Gaming Channel", "UCMpNLYz8bcz1-i2vWxSEieQ"],
    ["Hack Games Longplay Channel", "Hack Games Longplay Channel", "UCmq-M0vLSS2-0ZYcFsK4LzQ"],
    ["Cannot be Tamed", "Cannot be Tamed", "UCzwyF_IcyMP86ilsmKD1Pcw"],
    ["Ayrei", "Ayrei", "UCZlp8rIcdq7ePOsDUBeGFhw"],
    ["ChaosGalaxyTCG", "ChaosGalaxyTCG", "UCvz5bs1WN9jpbApfUU5Tv9w"],
    ["Retro Paradise Gaming", "Retro Paradise Gaming", "UCH_y_CEvs4h9dwQf5eBpjgw"],
    ["Bondi Treasure Hunter", "Bondi Treasure Hunter", "UCMLXec9-wpON8tZegnDsYLw"],
    ["The Fisher", "The Fisher", "UCnzQEkmUbfsfJ-ZcRh3j1Pw"],
    ["Lego Food", "Lego Food", "UCRX9k5yKeHwjZ0CS-NMEXgQ"],
    ["Ayrun", "Ayrun", "UC2Gu2D6VkeVYwXA8wnLvSwg"],
    ["TheBones5", "TheBones5", "UCjdL8z9frr0dW-1GE-fU9uA"],
    ["WayPoint Survival", "WayPoint Survival", "UCpgGLHAPVIm5se3T7I1-pEg"],
    ["Bushcraft Solo", "Bushcraft Solo", "UCTFym94eAginSI53DNLWpnw"],
    ["Wild Woman Bushcraft", "Wild Woman Bushcraft", "UCuQV_7hln2oL_nhfEShubZQ"],
    ["Try Not To Laugh", "Try Not To Laugh", "UCoOm2Pe6XgSnnopK7frXtqw"],
    ["Smart Lego", "Smart Lego", "UCjxcKbrKkWoDGVf7-ZBCKcg"],
    ["Friday90s", "Friday90s", "UC1CsKSeIU20PLOQ5HnQy8ag"],
    ["Holderness Family Music", "Holderness Family Music", "UCl2axinLKd00nMBW6RTASag"],
    ["Grace Reiter", "Grace Reiter", "UCTjD_iOb-aolSki5MJyv73w"],
    ["G Plus Animation", "G Plus Animation", "UCr8qGT-Mv9tdCo-aPr06REQ"],
    ["Make Some Noise", "Make Some Noise", "UCSoJcY9wS0_L2yWOTWJWV5Q"],
    ["Adam Ray", "Adam Ray", "UCorWnGJoJI-FuMXmd-rusbw"],
    ["Auntie Comedy", "Auntie Comedy", "UCt436V1mFGyRuYXit7Nsskw"],
    ["Channel 4 Comedy", "Channel 4 Comedy", "UCQqaNnVhS1w_iTeFaIJsXog"],
    ["Hat Trick Comedy", "Hat Trick Comedy", "UCYyyvqxS9jV6TebIK-g1nwQ"],
    ["Friends Entertainment", "Friends Entertainment", "UCCdCLxWPwjhV-SU_mfsWQ1w"],
    ["Diane Spencer Stand-up Comedian", "Diane Spencer Stand-up Comedian", "UCg5DbTksXAwjgGo-p6bNm5w"],
    ["Musical Comedy", "Musical Comedy", "UCyQC7K1wHxYeBhuViUeSriA"],
    ["Emily Calandrelli", "Emily Calandrelli", "UCj7mQxv2dAm6mhyx8-kb5Xw"],
    ["Direct Weather", "Direct Weather", "UC8-PE-9a2L8ngyQ6A-_SviA"],
    ["Botany PhD Diaries", "Botany PhD Diaries", "UCUVGo1t9qNyWmTYPhbLhDRw"],
    ["Astro Nightsky", "Astro Nightsky", "UCQeqfohH7mOrzbkhIIBH-pw"],
    ["Dark Space", "Dark Space", "UCnQeUXQFuTDadzQzCcombzg"],
    ["Ian Lauer Astro", "Ian Lauer Astro", "UCKmp0RwvfcTm4ohmqNviIkA"],
    ["MEL Science", "MEL Science", "UCGG78ZQr-Gv-JBRl22uv-cQ"],
    ["Woods Hole Oceanographic Institution", "Woods Hole Oceanographic Institution", "UCfxsF5U3pXBZFuXc9vY9nPw"],
    ["Aam Aadmi Brain", "Aam Aadmi Brain", "UCX1d2ODITZPychEUbqBV-fg"],
    ["BBC Sky at Night Magazine", "BBC Sky at Night Magazine", "UCNXzteckwM7bKNNLwWu5OLw"],
    ["Chris Tomer", "Chris Tomer", "UCb8JPkld8YoOd2n6qAZ2aoQ"],
    ["GlamourDDive", "GlamourDDive", "UCrKJHjQZxlLwV_QbfX2Xe_Q"],
    ["Andreas Spiess", "Andreas Spiess", "UCu7_D0o48KbfhpEohoP7YSQ"],
    ["frank howarth", "frank howarth", "UC3_VCOJMaivgcGqPCTePLBA"],
    ["The Retro Collective", "The Retro Collective", "UCLEoyoOKZK0idGqSc6Pi23w"],
    ["One Hour Smart Home", "One Hour Smart Home", "UCdmyYTlRW9kIn67GBZfFHvw"],
    ["Jaxight", "Jaxight", "UCv2w2k2DAFPO8OY7MAT1pkw"],
    ["SriTu Hobby", "SriTu Hobby", "UCC3G1NO0V-xRNyl5ckkfsxQ"],
    ["Mr SolderFix", "Mr SolderFix", "UCw4EJfQf0KJXCyQ5qiNlcUg"],
    ["NOT A LUTHIER", "NOT A LUTHIER", "UCEsvG6iMS116E8GyxV7i-ew"],
    ["Wood Nerds", "Wood Nerds", "UC1AkuPnrgrp2qqC7_udTS6A"],
    ["Tomislav Tomasic Woodturning", "Tomislav Tomasic Woodturning", "UCf1T29La69BvlmndY1uwXQA"],
    ["Buddy's DIY", "Buddy's DIY", "UCoKjAu8tbtGC55m-2Sb5_NA"],
    ["Repair Geek", "Repair Geek", "UCj5-ugDYrbrzKYzTAHbkCnQ"],
    ["MattieFlips", "MattieFlips", "UC78cMkM6b2spJk71FOK1LtQ"],
    ["David Walker - Epic Automotive Detailing", "David Walker - Epic Automotive Detailing", "UCHA2TakaXF6ZcND_fNivN6w"],
    ["Mazzei Formula", "Mazzei Formula", "UCqI092dEuv-AFKrueGL2gRw"],
    ["Down2Mob Overland", "Down2Mob Overland", "UC76fFpklUNJTxY0IfncVMgg"],
    ["Couch Built", "Couch Built", "UCa5kGfLlOUNlxuVF2RRTDig"],
    ["Car Makeup", "Car Makeup", "UC7qPNxqXD-y8AdU9E3Ypw9A"],
    ["Flipping Cars 4 Fun", "Flipping Cars 4 Fun", "UCUjdyiSIUb-dUFvwYkMSnRQ"],
    ["Helderburg", "Helderburg", "UCyWGWHqDdN01AJ-6NvvLuPQ"],
    ["mXrevival", "mXrevival", "UCuV2Jkwv0IIwXQUv1h9HTpQ"],
    ["BamaBass", "BamaBass", "UC8ha6SsRNvDGkwcPTCXkW3g"],
    ["The Dog Detailer", "The Dog Detailer", "UC1jye2Z_MTCVUySI0U-IOxQ"],
    ["KeepingFishSimple", "KeepingFishSimple", "UC0NNhBi_BtmQEqepooFeteQ"],
    ["Stonnie Dennis", "Stonnie Dennis", "UC6vdCX3-G6oDGajvQFreLLA"],
    ["Wild Rush", "Wild Rush", "UCOWnJ_8VaYvP-ehzRkwO17w"],
    ["Arthurs Acres Animal Sanctuary", "Arthurs Acres Animal Sanctuary", "UCzGW6i1QgjyQSR5xOaNWZgg"],
    ["Horse Plus Humane Society", "Horse Plus Humane Society", "UC5IwgAl5EvEq_vNVnXo4VKA"],
    ["ThePondDigger", "ThePondDigger", "UCgdXrQHVEVUMCinKmrSfFxA"],
    ["Deep Marine Scenes", "Deep Marine Scenes", "UCvVWg9g4zQeoYdBsLbGypBQ"],
    ["BC Marine Mammal Rescue Society", "BC Marine Mammal Rescue Society", "UC7BIY40WypVskXod63fu-Tw"],
    ["SMJ Falconry", "SMJ Falconry", "UCO5b2BQip83NCX9sQb0-VBA"],
    ["Ravi Gupta Shorts", "Ravi Gupta Shorts", "UCaj8NDcvhkUjxNQFJxcpvDg"],
    ["Savannah Moroder", "Savannah Moroder", "UCQWEsFHEYXExYewHWySFeWQ"],
    ["Koss", "Koss", "UCBZ_OO-p6YZNsrnfk3SOfAw"],
    ["GlassGoof", "GlassGoof", "UCu32LdIb0H0yZXLH7UMiL8w"],
    ["elminiaturista", "elminiaturista", "UCLNwkLh6qpHPIp4y2pxGPMw"],
    ["Tiny Cooking", "Tiny Cooking", "UCs6j77PXbTET_TnzBS87G8w"],
    ["Lyla Mev - The Mini Witch", "Lyla Mev - The Mini Witch", "UCbL-2NIAU6tvgUpC07-YOVA"],
    ["Resin Art by Aarya🌷", "Resin Art by Aarya🌷", "UCVfNyghZgZbLMG7YVXaq4Zw"],
    ["Ocean Conservation Namibia Shorts", "Ocean Conservation Namibia Shorts", "UCmHGPpz4jS6rANzJwQ6oLZg"],
    ["Kurt’s Pressure Washing", "Kurt’s Pressure Washing", "UC5-mHTIdpkmUTA_TXN8YzFQ"],
    ["Cat the Dog Groomer", "Cat the Dog Groomer", "UCZoZuutuYvstOg1xHlG072A"],
    ["Humoky", "Humoky", "UCMi0iENWscDtf6tqt1ZKpKg"],
    ["Folli", "Folli", "UC8XAvvzpdg8LJnpqgQrvfxg"],
    ["Sword Extra", "Sword Extra", "UCkc2HMr92d89WP6tPFf1DWA"],
    ["fruitberries", "fruitberries", "UCMxuiOifJ6WAp-KfgnbNLxg"],
    ["Hibouk", "Hibouk", "UCqMmz8Dn3x2uh_YOD9u0tyg"],
    ["zPrah", "zPrah", "UCiYrCQq0f7ozR_Srw-gMcdg"],
    ["LuvstarKei", "LuvstarKei", "UCCcRwVLEk-0ouoHIKUjKQqg"],
    ["The Edge Case", "The Edge Case", "UCDG0sSX_nYpTrkaR-Wu0I3w"],
    ["Specular Minecraft", "Specular Minecraft", "UCtfQ1baICTCXEY-Ghtbw9cg"],
    ["Phantom", "Phantom", "UC0sHa7VgB4xolwqRdYWTW6Q"],
    ["JamalMC", "JamalMC", "UCt3fq89y8GhNHCq3Bbd5q9g"],
    ["TheLazyPeon", "TheLazyPeon", "UCE-f0sqi-H7kuLT0YiW9rcA"],
    ["Austin Farmer", "Austin Farmer", "UCqLxPdMwHvwOh07Z3OvuDIQ"],
    ["Tony 747", "Tony 747", "UCtQderfNcfUETlYQ-rCYYJw"],
    ["EKRuby", "EKRuby", "UCPOLE4-iu1fOIud0oEbf9Sw"],
    ["Modest Gamer", "Modest Gamer", "UCldBz7K4XJImqfZG3I0DAvQ"],
    ["Flight Simulator Fantasy - F.S.F", "Flight Simulator Fantasy - F.S.F", "UCIc-_WjeFJ3KFEyQRM9zyxg"],
    ["Magic: The Gathering Arena", "Magic: The Gathering Arena", "UCjfPrgkpGi_5GCMDhxJwfpA"],
    ["Codeer", "Codeer", "UCtUeziXLa_x3vvdzUinqE8w"],
    ["Train Sim World", "Train Sim World", "UCvdG4CxeXdKlw-p99eyn4WQ"],
    ["SimHanger Flight Simulation", "SimHanger Flight Simulation", "UCpz4cDk4JanMkUz6yb2M2jQ"],
    ["Factorio", "Factorio", "UC5B2sfAI2MjD7aNhUXHAeyA"],
    ["BVIANS", "BVIANS", "UCzvxYL6eJLqXDs3YHwirdXw"],
    ["BONG INFINITE STYLE", "BONG INFINITE STYLE", "UCMuu3NlEGTWRRM8o-AaEASg"],
    ["Alex Ah Sue", "Alex Ah Sue", "UCV9Fju89m4XlxPHIhL9NThg"],
    ["Brandonio", "Brandonio", "UCahx478FV8W0qz4LGTrs1CA"],
    ["Multi DO Food", "Multi DO Food", "UC-Pv0Q07ZgJnSasUtfDo_3w"],
    ["RaPaPa", "RaPaPa", "UCsJWO0PAY5rz__Hj5kNky9A"],
    ["Wipeout", "Wipeout", "UCA-cKx0p_ymQ_9uVk4bT48Q"],
    ["Claw_Gold", "Claw_Gold", "UCAFBGGbpFeJkmgia6LzIAOg"],
    ["Outscord", "Outscord", "UCEcB8pFW2kb3TLfgsTsV8pQ"],
    ["HOT DANG SHOW", "HOT DANG SHOW", "UCx5ihe0NiSuTGaZwY9HtVeQ"],
    ["SkelAnil", "SkelAnil", "UC7wFZGUMwON8rs8nd026_HQ"],
    ["Backbench Animations", "Backbench Animations", "UCGVK4d6lIFglA7GolQwNiaw"],
    ["The Chit Show", "The Chit Show", "UCpaWyBmujTQYj_mahwOtnFw"],
    ["Brad Williams", "Brad Williams", "UCSj_Ewo8V0CUKF0JT9s6sAA"],
    ["2bd2bth", "2bd2bth", "UCdZ9O4aaiUlSe1a6hsWDdeA"],
    ["CharactersWelcome", "CharactersWelcome", "UCsRbuFzQOXSpsftxW4JyNew"],
    ["Henry Cho Comedy", "Henry Cho Comedy", "UCyhW542xGsYgEHfauul5dBA"],
    ["Zoltan Kaszas", "Zoltan Kaszas", "UCzOboYYas9UNLo0fHHkj-qg"],
    ["Derrick Stroup", "Derrick Stroup", "UCCKSdhtA7q7ObAIzJ9jKROQ"],
    ["Candid Camera Classics", "Candid Camera Classics", "UCBH1PpAu9UZ0Dkn6qGqGsmg"],
    ["Jay Mohr", "Jay Mohr", "UCsCZ5e_UlxeuHXofus5qxnA"],
    ["Gabriel Rutledge", "Gabriel Rutledge", "UC4zecOWK13dlLS-jfkoFsHg"],
    ["ActionAdventureTwins", "ActionAdventureTwins", "UCuM_RUD-2-3dyIsBQHNorTA"],
    ["EVNautilus", "EVNautilus", "UC1KOOWHthbQVXH2kZue3_xA"],
    ["DeepSea Hunter", "DeepSea Hunter", "UCD2KZeqjlyZmIZ7nrtSZbSw"],
    ["Caveman Hikes", "Caveman Hikes", "UCoWe6FYpqoA-zr7Yav0YP8A"],
    ["DeepseaOddities", "DeepseaOddities", "UCzXpJub6qs5O8OT-xYgiIOA"],
    ["European Southern Observatory (ESO)", "European Southern Observatory (ESO)", "UCIhYoC2VIAJqCkoIWNHBQ3Q"],
    ["Southwest Mushrooms", "Southwest Mushrooms", "UCTXP5BRecHpwa7_sFbbyMng"],
    ["Biology with Animations", "Biology with Animations", "UCGqQrz8HUV98ii7A_Pz1X_Q"],
    ["Astrobloke", "Astrobloke", "UCrDA8_R7ORGJ_bZaTZQJ_WQ"],
    ["D colony", "D colony", "UCT0fpe2sWzrSVenQIIFqTig"],
    ["MicroLab Experiments", "MicroLab Experiments", "UC1L_nazhlkoHkN2IHgNAsgQ"],
    ["NHRL", "NHRL", "UChgAZxOWR0S3Q376oAodGjQ"],
    ["Miniature Model Making", "Miniature Model Making", "UCWXKz3pmPeuhRR6E85BHxHw"],
    ["Yellow Goose Forge", "Yellow Goose Forge", "UCEG_ZOnH49PWClk8dCyxMqA"],
    ["Robinson Foundry", "Robinson Foundry", "UC6hWqs5McXbV1WPitfZK_PQ"],
    ["Four Keys Book Arts", "Four Keys Book Arts", "UCwjz7_xH_1Sehw5W-qIDLeg"],
    ["HotMetal", "HotMetal", "UCvBmGlIFXU649SA5mSr_ZzA"],
    ["myfordboy", "myfordboy", "UCNC9gjgYrzLfyMQmp31DnjA"],
    ["HEN3DRIK - Electroplating 3D Prints", "HEN3DRIK - Electroplating 3D Prints", "UCr4UlnnSxfRYlQhL9bFfReg"],
    ["Samy - Model Maker", "Samy - Model Maker", "UCrbRqKR1b759Ow0hf2On70Q"],
    ["Simon’s Animatronics", "Simon’s Animatronics", "UCGm1D8ZgWVlffe5n_cbIgKA"],
    ["Two Guys Timberframing", "Two Guys Timberframing", "UCpkQubBa9dlBqd7WkVWg9fA"],
    ["Dirtbiketrick", "Dirtbiketrick", "UCYbjGeqQN4tlCXqPtVVMS8Q"],
    ["The Late Brake Show", "The Late Brake Show", "UCf2rpBEOs5jglV2YxmKD8hw"],
    ["Andy Didorosi", "Andy Didorosi", "UC6R7sKnQ6YbY0JfX8-3vMig"],
    ["Bus Off with Josie", "Bus Off with Josie", "UCpbxQVTmVJy_RIkYjS3uj-g"],
    ["UK Barn Finds", "UK Barn Finds", "UCAv0YjCJkFWyRymcw8Wn-ew"],
    ["Cape Crawlers", "Cape Crawlers", "UCcS-zhK_qTz0Ua1EU73vZJg"],
    ["Combe Valley Campers", "Combe Valley Campers", "UCfVJjPqz1EkvwGx3HX3UQ3A"],
    ["Engine Power", "Engine Power", "UClgYhraxpKIkq63tqaqND7Q"],
    ["EV West", "EV West", "UCE7mwGfnP3uVp8-iNbVMjDw"],
    ["WayBeforeTheFame", "WayBeforeTheFame", "UCDc3BXOJq0X3nsLF2zuBr8g"],
    ["Two Wheeler Restoration", "Two Wheeler Restoration", "UCOZR7t2k3SpBHhXLZqi2cdg"],
    ["Life with Malamutes", "Life with Malamutes", "UCj9pk54KCzfvTs9gnMKJYSg"],
    ["Dog Rescue Shelter, Serbia", "Dog Rescue Shelter, Serbia", "UC0JH7Pdkk7JNZtCXd2YjP9g"],
    ["snake rescue chellaa cuddalore", "snake rescue chellaa cuddalore", "UCMK7Wrecrui576A5Nj09hxg"],
    ["DanTheTurtleMan", "DanTheTurtleMan", "UCJXCJoEqpKdjSlrzOiyokoQ"],
    ["FERRET WONDERLAND", "FERRET WONDERLAND", "UC-CL-3OSWgL2PMdXcS0Bhcw"],
    ["FerretTubeTV", "FerretTubeTV", "UCXEVs1ZDZZt1JelFYduc4Vg"],
    ["Marks Shrimp Tanks", "Marks Shrimp Tanks", "UCl4DEcd7cdV5Yj9RS0MB1mQ"],
    ["Sunshine Coast Snake Catchers", "Sunshine Coast Snake Catchers", "UC81vD6HrSWa7ayFXh8uO_Rw"],
    ["The Turtle Hospital", "The Turtle Hospital", "UC2Mt2dUIoghpEDqsuH8s-zQ"],
    ["Robbie Hislop Shearing School", "Robbie Hislop Shearing School", "UCxUv0S41bsckLSspV-jMWzQ"],
    ["Allan the Shearer", "Allan the Shearer", "UC2QnOIf9w7HMiJC7WIsYWtA"],
    ["Squash Clay", "Squash Clay 쪼물쪼물 클레이", "UCrIDehathksmgNEMwsLEpiQ"],
    ["Olga Soby", "Olga Soby", "UCe9pA-msbUytSFXwq2r1AfA"],
    ["Stinnett Sticks", "Stinnett Sticks", "UCiDdaCDetfJBhp5o72UP4xA"],
    ["Andrea Nelson Art", "Andrea Nelson Art", "UCHQLjMh1FiY1W3oHhsnOxoA"],
    ["Latte Art", "Latte Art", "UCZ822k5I-uvwaRn6wFhZb7A"],
    ["Natalia Campbell", "Natalia Campbell", "UCXFSpZ8u1QNtm_Iwx2tWQVA"],
    ["RED FOREST Leather", "RED FOREST Leather", "UC8VU6QkjNXPsX3bI9_87WpA"],
    ["MoonMoonArtWork Watercolor painting", "MoonMoonArtWork Watercolor painting", "UCdOoNgmtPOA27VHjY3wkZ1Q"],
    ["VivCrochets Shorts", "VivCrochets Shorts", "UCAVNidnVmQG9vvtQWKdAr-g"],
    ["Sweetopia", "Sweetopia", "UC4sNLTUQmicPOzxyCotM6ww"],
    ["Khelsie Anderson", "Khelsie Anderson", "UCsPFzuCJv855iR7vWGDcdBg"],
    ["merkucraft", "merkucraft", "UCwRvg4G1LEJEUALKnGNxh5w"],
    ["VR Planet - Minecraft", "VR Planet - Minecraft", "UCKnWr-93EMo2xtIEcgHIyfw"],
    ["Shock Frost", "Shock Frost", "UCxXd8eKzF0tOZ11Qjr2I4Yw"],
    ["Far Lands or Bust with KurtJMac", "Far Lands or Bust with KurtJMac", "UC1Un5592U9mFx5n6j2HyXow"],
    ["KwySeuR", "KwySeuR", "UCYubptn-PjB-sFJKKB8QFtg"],
    ["OinkOink", "OinkOink", "UCZVngJZgmCt699rbjstQH7A"],
    ["King Blake", "King Blake", "UCLj7OAQ5svDgtqOVCcyxLDQ"],
    ["Not Spidy", "Not Spidy", "UC-fjpd8f5cf7HA5oBT6yRkg"],
    ["Fradinus", "Fradinus", "UCnefaRz7V5CqZVZCCckADMA"],
    ["Enchanted Seeds", "Enchanted Seeds", "UC2OxneTPHpcSZOu4nQ02PHw"],
    ["The Minecraft Architect", "The Minecraft Architect", "UCAGK18jkELxKlX9qXWBI9YA"],
    ["Skill Up", "Skill Up", "UCZ7AeeVbyslLM_8-nVy2B8Q"],
    ["WULFF DEN", "WULFF DEN", "UCr613nJgA50o8DUUT00qHvw"],
    ["Top Chess", "Top Chess", "UCD6HlL-Z4cb5rRIf3LIuryQ"],
    ["Suetam", "Suetam", "UCBWBB27oP6M5MroKUJQPDgw"],
    ["KPopp", "KPopp", "UCgLyWR37Z8aQVIR3NDfxMGg"],
    ["Brandon James Greer", "Brandon James Greer", "UCC26K7LTSrJK0BPAUyyvtQg"],
    ["Kleric", "Kleric", "UC4BGutC_CNefeMLs24-XZFA"],
    ["SquillaKilla", "SquillaKilla", "UCfsIuq15lraJhAHDsdURHdg"],
    ["Hello Yinny", "Hello Yinny", "UC7dWlmTH5lxaDCRHzkIxOog"],
    ["The Video Game History Foundation", "The Video Game History Foundation", "UCicVsS0zrUPrA3RaOJO5oBg"],
    ["Let's Talk Game Design", "Let's Talk Game Design", "UCtZMWqGbT2UDdw1gGqVEpRg"],
    ["JTS Challengers", "JTS Challengers", "UC83dMRaZBlOVn8jFkM1LWrA"],
    ["Coby Tatum", "Coby Tatum", "UC81da5bwmCUeyJrOGeKuTBA"],
    ["Paul Cantu", "Paul Cantu", "UCDsR5PKKeRx4VxUu41kr6Zg"],
    ["JakeTheJuice", "JakeTheJuice", "UCO1GkeENMCeMq6f1ZIX3G6w"],
    ["ADCArtAttack", "ADCArtAttack", "UCwOnsTahdMw43ubKotlouIA"],
    ["Match Up", "Match Up", "UC14GnD90vZlllIpuw0AIBBg"],
    ["Yashmita", "Yashmita", "UCUJBq82UIzebUjBSp0OKV7A"],
    ["Trick Shot Cop", "Trick Shot Cop", "UC3yz_sx2TZ1k8Fuepx4xSAg"],
    ["Thrift Flip Sisters", "Thrift Flip Sisters", "UCRA-ATWq5ykGC0kEV9y7UZw"],
    ["The Crystal Maze", "The Crystal Maze", "UC8Fj33A7O3kzdeXp0jVgi-g"],
    ["Best Soccer Tricks", "Best Soccer Tricks", "UC1ColElqUfmOQKgNsxJ0jrg"],
    ["Dude Dad", "Dude Dad", "UCnQjDnWKwV81mXEiuiA9Vqg"],
    ["crazeclown", "crazeclown", "UCwukLrqPe4ywJTe0RWVlBSA"],
    ["The Promised Land", "The Promised Land", "UCGE__Hl20m_ozYtQ-D9zL1g"],
    ["Nina Conti", "Nina Conti", "UCZJQEUWX2pk_aNCjMKpFBTg"],
    ["Honest Ads", "Honest Ads", "UC-0dXntqR76zT7b3-iB7Q1g"],
    ["Justin Willman", "Justin Willman", "UCagoz5xdDQtz4HLtNOuMkUw"],
    ["Jason Banks Comedy", "Jason Banks Comedy", "UCxsz5TUHh8Ly1wglwzYojyA"],
    ["Mock The Week", "Mock The Week", "UC9Ta8RQydQwHdFwzYt9cnYg"],
    ["Obotan comedy TV", "Obotan comedy TV", "UCaJN8dMmDX_9p6DyNV41IrQ"],
    ["BC Parodies", "BC Parodies", "UCwpN-MJqx_ySGNIcfoFFUBQ"],
    ["Triumph The Insult Comic Dog HQ", "Triumph The Insult Comic Dog HQ", "UCAxIkaVdLjRhRXC8kkcEstg"],
    ["BlueWorldTV", "BlueWorldTV", "UCFH-Qa1s6rQRTrQjFg8N84Q"],
    ["CrazyRocketman", "CrazyRocketman", "UC8ui_J9ROP81qvp1my83KiA"],
    ["White Shark Ocean", "White Shark Ocean", "UCixQ4ZsBvXzI4s3LBHJJJwg"],
    ["Science ABC", "Science ABC", "UCcN3IuIAR6Fn74FWMQf6lFA"],
    ["Living Zoology", "Living Zoology", "UCl9kha_Rn4a95nTm73lMn_Q"],
    ["Michael Penn", "Michael Penn", "UC6jM0RFkr4eSkzT5Gx0HOAw"],
    ["Rocket Lab", "Rocket Lab", "UCsWq7LZaizhIi-c-Yo_bcpw"],
    ["bornphysics", "bornphysics", "UCBfS6Mpd2NFyPtID12GFbDg"],
    ["Skyroot Aerospace", "Skyroot Aerospace", "UC99wve8HpQqaSTNs1Tm6r7Q"],
    ["THE WIND TUNNEL", "THE WIND TUNNEL", "UC0kK9bGUYfmHp6pyp_BIoUA"],
    ["Roxy the Zoologist", "Roxy the Zoologist", "UCr5qoTp0mzBT0jBsbuD2hgQ"],
    ["Burls Art", "Burls Art", "UCA9U3lyRLUyy0ni4XBw-Qdg"],
    ["Massee Media", "Massee Media", "UCvNjXFll67yM8F1thjNZM8w"],
    ["Amaya Jade", "Amaya Jade", "UCTndhwtypwYaGfZE23C-ldg"],
    ["IWC Watches", "IWC Watches", "UCBVDEFcFdEGmad3oOIaKFGA"],
    ["Natalie Gee", "Natalie Gee", "UCoejQe9W7ZL_4q0uaw_Uz0g"],
    ["Hi Tech xyz", "Hi Tech xyz", "UCjsla2e3yANPM20KvXaNqJA"],
    ["Pottery to the People", "Pottery to the People", "UCjrb6YumTXFixchqoGyULkg"],
    ["Dylan Gorman", "Dylan Gorman", "UCcv7q4TeTBlso7Mvc0aIAAA"],
    ["BeaverCraft", "BeaverCraft", "UCUFuh_KvJzAVoRfZRleJLIQ"],
    ["The Steam Channel", "The Steam Channel", "UCnT5jxbsvzH4Qrm4WU6aPpQ"],
    ["Vortrixe", "Vortrixe", "UCMJu1i3vKO-qrMYiP3mrCmA"],
    ["Monster Jam", "Monster Jam", "UCngNXEVdMZge3OpnD8Ca0Lw"],
    ["Mud Stamp Films", "Mud Stamp Films", "UCdMJU0WAzxaz8HUUmHtvL1w"],
    ["Kit Cars with Paul79", "Kit Cars with Paul79", "UChEAgdqSrdd8pBVdFi7pU6Q"],
    ["BUM", "BUM", "UC99HbHppTZpT8okpjHVUFzg"],
    ["PeckBrothers", "PeckBrothers", "UCFvrzlRCNrNbyMYmF34wvjg"],
    ["Stadium SUPER Trucks", "Stadium SUPER Trucks", "UC2LnjzvWORxZ1b8im7ZwzCw"],
    ["WelderUp", "WelderUp", "UCSA9yRg1S6C4O3YoauZ-3AA"],
    ["Darkside Developments", "Darkside Developments", "UC0094mZa12f2cA3_NPzNwlw"],
    ["Pinches Lowriders", "Pinches Lowriders", "UCSlGC4KBe8TGZn9r9IcJsvA"],
    ["Pull on This Truck and Tractor Pulling", "Pull on This Truck and Tractor Pulling", "UCMAbL-qpWfOByeVW7jiclqA"],
    ["Bryce Menzies", "Bryce Menzies", "UCO5iTmDFwklyjcKni62IY_g"],
    ["Big Cat Rescue", "Big Cat Rescue", "UCcftblae5aEnraa34d1FPQg"],
    ["Wolf Conservation Center", "Wolf Conservation Center", "UC7pgxuIaHyodYW0kDD27-dw"],
    ["HERD Elephant Orphanage South Africa", "HERD Elephant Orphanage South Africa", "UCske8PIaYjaPH1yBr_JojwQ"],
    ["Riot The Red Fox & Friends", "Riot The Red Fox & Friends", "UCizv5EQ65BGWZz7KBwc9-WA"],
    ["Cam Whitnall", "Cam Whitnall", "UCiFLqpb3CwRkCTfFql1O6lg"],
    ["The Big Cat Sanctuary", "The Big Cat Sanctuary", "UCtw8rsnsS8RtnWE6AFRECPA"],
    ["Killer Bee Guy", "Killer Bee Guy", "UCLpr2nTZnUcRZEiLu74Weug"],
    ["Wild Tusker Sakrebylu", "Wild Tusker Sakrebylu", "UC0_708wMGk6oaJsiPShujNg"],
    ["Rusty the Raccoon", "Rusty the Raccoon", "UCXn1teJMmzrzGgWKPpohS0A"],
    ["Aquarimax Pets", "Aquarimax Pets", "UCzyhU6QP4_HRLR1aoyRg1ow"],
    ["Isopods Eat Channel", "Isopods Eat Channel", "UCzEwOkFMddEvHALl2710DWg"],
    ["Chloe Art", "Chloe Art", "UCtoIqaAuvP6rWCvFOdxKVpA"],
    ["Temi Danso Art", "Temi Danso Art", "UCHzMgRlktHyJ04V84KyFOfA"],
    ["Mad Charcoal", "Mad Charcoal", "UC2TDepkwM-AV5NbED6-jhdg"],
    ["Stephen Travers Art", "Stephen Travers Art", "UCdlyCox9tf9rElYfT4puA_Q"],
    ["Hello Pixel Art", "Hello Pixel Art", "UCe_NWgOYCGSMRJ734vJa1lA"],
    ["JashiiCorrin", "JashiiCorrin", "UCrLK8YVwgnCElvR7ehdHo8w"],
    ["Nat de Nail", "Nat de Nail", "UCqNkz0lfYtJerCKBTRMfKVg"],
    ["Peter Dahmen Papierdesign", "Peter Dahmen Papierdesign", "UC8D4b1ALH5RGvonypSL6e0g"],
    ["Chloe Gendron", "Chloe Gendron", "UCGiXa1XxLtDZ21WA1GumFMw"],
    ["Daze Livingstone", "Daze Livingstone", "UCeiBbKIo5cvY68HoQlREMOg"],
    ["Miriam's Quilling", "Miriam's Quilling", "UC-RATEhZdhJmL_AHzkCEzMg"],
    ["The Commands Man", "The Commands Man", "UCKMOPIcOjbNbhUgJyvHc5DQ"],
    ["Horace - Minecraft", "Horace - Minecraft", "UCL_sF8PwVunxHfRGHNMl6qg"],
    ["Chaza", "Chaza", "UCHkerCYX0W1x8tEqF_1vFyw"],
    ["BlazedMC", "BlazedMC", "UCMA8gSFju-p6W-Xh1SxriZA"],
    ["Zetro", "Zetro", "UCVAqPW-kfWA2F5vJ7mp_XWg"],
    ["One Last Time", "One Last Time", "UCkQkrEeQSDbYtSIp3gyQ9JQ"],
    ["1upMC", "1upMC", "UCLYH5Ov2v1w1hraZGx-uizQ"],
    ["Turing Games", "Turing Games", "UCX_o-hHyIPhU43N_aGQG1GA"],
    ["gerg", "gerg", "UCecSuYMsSH8aJSSzfDwfQow"],
    ["Voltrox", "Voltrox", "UC9qSeKSaJ-YolQo4bCpZfIg"],
    ["Twixxel", "Twixxel", "UCKuOjGoZyVmvBPlCbCzTi2w"],
    ["i Scream Games Network", "i Scream Games Network", "UCPhC03o0Qw-x1atJnjoc_Rg"],
    ["Gaming The Systems", "Gaming The Systems", "UCiz9BpVfDYKvaNH1PH7Fxjw"],
    ["Strategic Game Show", "Strategic Game Show", "UCTeLMosISnoG1LqXyEZdiog"],
    ["Avalanche Reviews", "Avalanche Reviews", "UCBRdH7MGiy3EmNG1GndsdIg"],
    ["desk", "desk", "UCoI0ywiLGiJ7ZyHHLLUKvTg"],
    ["KendoGunSop Survival Horror", "KendoGunSop Survival Horror", "UChcER2wbo430HS7CZ0qaDpQ"],
    ["Retro Fighters", "Retro Fighters", "UC56bI5RRrXfGxjeWgcb4Bsg"],
    ["Thorgi's Arcade", "Thorgi's Arcade", "UCseFR2MQsf6oS4CLCYSceTA"],
    ["Mystery Quest", "Mystery Quest", "UCd5_xAWJ4yX6NZ5cZaccqPw"],
    ["FeelGamingTV", "FeelGamingTV", "UCSBpMpQo4iKnzoGhUpS8sSw"],
    ["Carbon Meister Plays", "Carbon Meister Plays", "UCM2IZ0oXZRTFr5Dnw8IIy9g"],
    ["Abhishek Drawing Challenge", "Abhishek Drawing Challenge", "UCdhsc_vAZ36adBA4vJoOHGA"],
    ["Art Workout", "Art Workout", "UC0dX3Dor33bKVjhOXGlx3eg"],
    ["DominoERDMANN", "DominoERDMANN", "UCcL_KTH1v3F3KE875Q1jhPw"],
    ["Darshans Art", "Darshans Art", "UC0qKbKCVUKJCRhZzjv3ia_g"],
    ["GES DRAW PARTY", "GES DRAW PARTY", "UCA0dCpx0rxFfu9nnYByQSpA"],
    ["dominofan0803", "dominofan0803", "UCDdgOZwRhl-p4mAzrffRaBw"],
    ["Ten Hundred", "Ten Hundred", "UCh-ArhaGOqFsBPrR2yQd42w"],
    ["Fit With Anil", "Fit With Anil", "UClpUXQbF06YqtFmvbHs2tqw"],
    ["Pop The Balloon", "Pop The Balloon", "UCzo3jVzn-Z9LrFVwAE7iDbw"],
    ["Sanju Arts", "Sanju Arts", "UCNJHUm49kbu3UiSF_VFHF_g"],
    ["You Should Know Podcast", "You Should Know Podcast", "UCmMsCFzAufSYef6tA8h1hzQ"],
    ["B/R Cartoons", "B/R Cartoons", "UCO7BZhCe-EJxXIOU_O53n9g"],
    ["SPIT Manila", "SPIT Manila", "UCHEstMWfMeCBer_I_AF-3Zg"],
    ["The Parody News Network", "The Parody News Network", "UCjn6LWTr8vqdTOEjqpe8VFg"],
    ["The Incredible Friends", "The Incredible Friends", "UCfaxnpEgqs7rnmIWuHPDLiw"],
    ["Chris Barnes", "Chris Barnes", "UC-v__WT0uZV5GoaElmnMcEA"],
    ["Baby News Network", "Baby News Network", "UC4e-87tzDuHYE0RNTjqYOPQ"],
    ["Character Comedy Lab", "Character Comedy Lab", "UCLIgDkRxJjH5VWVl0mGA3Vw"],
    ["Cool Guyz Online", "Cool Guyz Online", "UCwJJsKJeS6WR26hy0ViBb1Q"],
    ["Vick Animated Jokes", "Vick Animated Jokes", "UCDORorlrhuQFJ-CJodC1zBg"],
    ["JackFunny313", "JackFunny313", "UCbYaXSxxR89UV3LMBr104Fg"],
    ["ImprovBroadway", "ImprovBroadway", "UCl0Pjeqlj9Ort2LVqP_2Ilw"],
    ["Electrical and Electronics Engineering", "Electrical and Electronics Engineering", "UCXJusRTVilx_8RaSQ0u_tXw"],
    ["Lyme Regis Fossils", "Lyme Regis Fossils", "UCeRFYYhr2U0RneRQljvtdSA"],
    ["Civil Engineering Easy", "Civil Engineering Easy", "UCjv277sLGW7W4OI5LAL4EDQ"],
    ["Engineering Gone Wild", "Engineering Gone Wild", "UCiuvIXoJsLBVgkhDA8gTuJg"],
    ["Your Dinosaurs Are Wrong", "Your Dinosaurs Are Wrong", "UCmVa-cbCpkd5Cd9Fr_4tCWg"],
    ["Forgotten Fossils", "Forgotten Fossils", "UCc_stbaTxaFqgfrScHFt-fg"],
    ["Koo Psychology", "Koo Psychology", "UCWhS0dkpQcB76Pdusz78leg"],
    ["Mushroom Wonderland", "Mushroom Wonderland", "UCbUtsAR059ZdARGicuh4RKw"],
    ["Moo & More -  tales of a vet 🐄", "Moo & More -  tales of a vet 🐄", "UCPGBFjwgm_tAT6xPcXQHYtA"],
    ["ALL ABOUT ELECTRONICS", "ALL ABOUT ELECTRONICS", "UCBkOVp1Cqz4MR0LYR8vKpZg"],
    ["Nate From the Internet", "Nate From the Internet", "UCJHJBWNtaO2r77YEk-mhBCQ"],
    ["SKR Electronics Lab", "SKR Electronics Lab", "UCN0nfrwnMwqKr4fPHMI2mZg"],
    ["Hammerhead Model Making", "Hammerhead Model Making", "UCIMCbGQmONo0FL-oCtc9qWQ"],
    ["Mike Holton - Woodturning", "Mike Holton - Woodturning", "UCdpT7XxLFXxRvjh5SqlIXhQ"],
    ["Matt's Computer Services", "Matt's Computer Services", "UCxVNTYSYaBXIqhhEURbYZLA"],
    ["Ashton’s Retro Computer Room", "Ashton’s Retro Computer Room", "UClt2R3HOLqBP2YleFxcc6Rw"],
    ["Nevon Projects", "Nevon Projects", "UCisTN-GbgzzLRXftgnCJGKg"],
    ["Vuvu Ceramics", "Vuvu Ceramics", "UCM6Kv1n189lE31-Dsx9GlAA"],
    ["Shane Whatley", "Shane Whatley", "UCVYd9HVKN-LeYNM_wc1P2HA"],
    ["Trejayne", "Trejayne", "UC18_ybGHLr6DGEI90RGQBaw"],
    ["Squidmar Miniatures", "Squidmar Miniatures", "UCDvZTWvHZPTxJ4K1yTD2a1g"],
    ["Andy Phillip", "Andy Phillip", "UCDQz4H7tz6Fwu5_5rg4W6pA"],
    ["The Art of Boat Building", "The Art of Boat Building", "UCvNmWi-FyrzW4Yw5b44TqMw"],
    ["KTips", "KTips", "UCqywcSIUl2e6SkMUgAGTAdg"],
    ["Tanner Holmes", "Tanner Holmes", "UCq96hL5pskq5t81AfvvlpHA"],
    ["BradenBuildz", "BradenBuildz", "UCem88DctD18yfBeA91ytmbg"],
    ["Trailmater Offroad Recovery", "Trailmater Offroad Recovery", "UC7gdYr2K4ubgydDnmYWl_hw"],
    ["Tiny Boat Nation", "Tiny Boat Nation", "UCPBIo2cyjkCJq85Getng0Pw"],
    ["Mechanic Han", "Mechanic Han", "UCd215zSDGqqz6rQUaS37BTw"],
    ["Muskoka Freerider", "Muskoka Freerider", "UCh382v5ih3oJeLtURUcHADQ"],
    ["WMCS | Onsite Mechanic UK", "WMCS | Onsite Mechanic UK", "UCLFbTVnY1UsqChkPBs7zdWg"],
    ["Buttery Films", "Buttery Films", "UC-mGhcKk7BtIA8fe-PfBzuQ"],
    ["Thornton Hundred Motorcycles", "Thornton Hundred Motorcycles", "UC4dBxTdEm6JVByP4aq-kq9A"],
    ["CHARLYROCK MONITOR LIZARDS", "CHARLYROCK MONITOR LIZARDS", "UCcCCPpzHcPn0t3GOVQjoqzQ"],
    ["Megan and the Rescues", "Megan and the Rescues", "UCfQFENzQ89H0c4wZFKWso4g"],
    ["Little Adventures", "Little Adventures", "UCDd21vf-O4Ay6A3X7WPPvEw"],
    ["Frog Pamper Moony Plus", "Frog Pamper Moony Plus", "UCojDpH_GdzhIs0VVmH1Wd1g"],
    ["Underground Reptiles", "Underground Reptiles", "UC9cM_zdIk5eOISmHePedeQA"],
    ["Mr. Lizard", "Mr. Lizard", "UCuBRCiaW2udVpxwtwsTp8zw"],
    ["Galgos del Sol Animal Rescue", "Galgos del Sol Animal Rescue", "UCxLPNStXMoXc5Ub6IlZoBiw"],
    ["The Happy Chicken Coop", "The Happy Chicken Coop", "UCLSz0xJVqSV69wp_R8XyK0A"],
    ["CAT MAN CHRIS", "CAT MAN CHRIS", "UC6VzUf8LyXxOz2ZkQP8_uhw"],
    ["Wendy Albright", "Wendy Albright", "UC0PrvE5KoKanSpxGjatyd7Q"],
    ["Homura Ham", "Homura Ham", "UCKwcMBhbzQXgSM1T3TvHmiA"],
    ["Carving Fusion : By Jordy Johnson", "Carving Fusion : By Jordy Johnson", "UCacacvf3jISuM-89pIiWoFQ"],
    ["Street Art by David Zinn", "Street Art by David Zinn", "UCNrYImEX-jUEdkOrvEoScOw"],
    ["Oleksandr Hrytsai Wood Carving", "Oleksandr Hrytsai Wood Carving", "UCGTOv0y3AKM3ELx4TfodLIQ"],
    ["Blue Sky Bonsai", "Blue Sky Bonsai", "UCYCfXVPR8mcD70RqWYw3esw"],
    ["Nianiani", "Nianiani", "UCk5XbQNBhqTR_jNdh39yF5Q"],
    ["Ralph Tyndall Designs", "Ralph Tyndall Designs", "UCG_dpFFumVO5OMv_c1__eNQ"],
    ["LINKER", "LINKER", "UC-eOXKXJ2GQ1gewivwNxYKQ"],
    ["Love Life Drawing", "Love Life Drawing", "UCA9o111IH1VD8Kxz0YLn8_A"],
    ["PowerUpClay", "PowerUpClay", "UCJWkkidEp2hXLSUuyh-HhLg"],
    ["Graffiti Art", "Graffiti Art", "UC6UfgTrK6Xf3XJAWkDuCjww"],
    ["Ace of Clay", "Ace of Clay", "UCQ23sZIROxm_bCRnZpUc-Yw"],
    ["Skiddzie", "Skiddzie", "UCWUxsoGia86OYIbxhjg68WQ"],
    ["Debitor", "Debitor", "UCtDzr8FrbhqyQvyEyI1x4cg"],
    ["PurpleMatter", "PurpleMatter", "UCJgsF68rMPmFoWNarcxjvVQ"],
    ["MarchiWORX", "MarchiWORX", "UCBdwzrMJ_WFx-xWsJB5H40w"],
    ["Struxo", "Struxo", "UC4DMHSwK1zCETyAdEeMgZhQ"],
    ["AndyCraft", "AndyCraft", "UCoW5AoW4a5eL6e9VvkjV_-Q"],
    ["BowsMC", "BowsMC", "UCdCku4GOT6skS8AnLH5pL9Q"],
    ["Rectic 7", "Rectic 7", "UCSl0NdBuuCot-Z3GyXZ2gRg"],
    ["Build The Earth", "Build The Earth", "UC5CM95a6lQ2n8mcJeJ5dijA"],
    ["DylanDC14", "DylanDC14", "UCAh-MetMwF4RP0pkFuA_M3g"],
    ["MuffinatorMan", "MuffinatorMan", "UCt4mIzU_TcllE4b0PESOOJA"],
    ["Daggerwin", "Daggerwin", "UCQ8k8yTDLITldfWYKDs3xFg"],
    ["Evample", "Evample", "UCxcQX3lLPT8ACwGKEQuwtDg"],
    ["Open World Games", "Open World Games", "UCp-2EdzeeYwdecqMoXmHIQw"],
    ["Horror Ghost Gaming", "Horror Ghost Gaming", "UCo4L9LMI-cbCJCkiVFsGlmw"],
    ["propellars", "propellars", "UC1WZOjI35f-hOXTnxC3DDZQ"],
    ["Nino Kito", "Nino Kito", "UCTI1CIJWqDP75Ttqeh7ZGqA"],
    ["Inside Sim Racing", "Inside Sim Racing", "UCcpArg0eZs6FlhlCALfXFxA"],
    ["JRPGLife", "JRPGLife", "UCXbE-Ljd1C9RFe-yEdjTgkQ"],
    ["Retro Bird", "Retro Bird", "UC9L4gU9wd7ImK8vP4WnJ_wQ"],
    ["The Gaming Shelf", "The Gaming Shelf", "UCjwl-kkkLtMZtgJ-KMtjTOg"],
    ["Long Island Retro Gaming", "Long Island Retro Gaming", "UClLmCNxW6YMbfYSREK5tHdw"],
    ["Treasure Hunting With Jebus", "Treasure Hunting With Jebus", "UCjL8RB2T0AAidox0qkwjn4g"],
    ["Foldable Flight", "Foldable Flight", "UC71_mrmoliZQgd0rfhShGfg"],
    ["QTCinderella", "QTCinderella", "UCAaCnaGdVpNzylKpou646vw"],
    ["Paper Planes Channel", "Paper Planes Channel", "UCGL9tXYfou32iIq51JZH_Rw"],
    ["Zeruel82Mk2", "Zeruel82Mk2", "UCKYb7dZwd5VQT2ArAOn2g2A"],
    ["Extra Medium Stuff", "Extra Medium Stuff", "UCjhMPI8K9D3tu_Og9I_GGOg"],
    ["Detormentis", "Detormentis", "UCL5MgQS6VbE9DOwi-R5Vh6w"],
    ["Mark Wallace", "Mark Wallace", "UCFrmZQhRSVgnCreE0mM2QQg"],
    ["Tymon Kolasiński", "Tymon Kolasiński", "UCD9ij3KHjCq2iukw6Ure_vA"],
    ["Apex Science Experiments", "Apex Science Experiments", "UCJ1seMlleuY2IwsuYJy0WNA"],
    ["Ash Marlow", "Ash Marlow", "UCmkIsISxJ3vGxJ_DwN0Vtqw"],
    ["Almost Friday TV", "Almost Friday TV", "UCCgK6peZI5-FKDCWzMIFk2A"],
    ["Burdie", "Burdie", "UCeh8HzUJXbFVnXZ6DY8wd9w"],
    ["Chocolate Sundaes Comedy", "Chocolate Sundaes Comedy", "UCv8G-xZ_BBGufjbN6jbvLMQ"],
    ["Laura Ramoso", "Laura Ramoso", "UCBUfFQ0DqSb9rXQuGv2OftA"],
    ["JR De Guzman", "JR De Guzman", "UCvEjRX1la7xagGaJsFqAQSA"],
    ["22 Minutes", "22 Minutes", "UCD6GYvOYBBNVm1eGQKUaGCA"],
    ["OfficeAntics", "OfficeAntics", "UCPlk4aIsm13IuyTe7pUoz7A"],
    ["Stand-Up On The Spot", "Stand-Up On The Spot", "UC26EjoRFDwdLldj3_Ga4vWQ"],
    ["Spoof Troupe", "Spoof Troupe", "UC-S9B4QhusxX4nGeUlQH3HA"],
    ["Mike Goodwin", "Mike Goodwin", "UCXPN-u6Gnxbk0Ws7gWcl5TQ"],
    ["Boys Gone Wild", "Boys Gone Wild", "UCgRLwwBVIdyy0--DIeEakPQ"],
    ["Monster Bug Wars - Official Channel", "Monster Bug Wars - Official Channel", "UCaL6Fn_Exyfe2tzBMI4cHVw"],
    ["Clear Physics", "Clear Physics", "UCusDMnu0ANwHCIuSon-Wyxg"],
    ["OCEAN RAMSEY shark and ocean conservation & diving", "OCEAN RAMSEY shark and ocean conservation & diving", "UCivi2SDh5sYrMSb6Ga3HS9A"],
    ["Chad's Prep", "Chad's Prep", "UCWp_47O1Sjxlf9MXSD-BqRQ"],
    ["Ray's Astrophotography", "Ray's Astrophotography", "UCqawm_wGiJ7I_nhtNUu88Pw"],
    ["bprp calculus basics", "bprp calculus basics", "UCMUu2lQ_ilNsb26oWrc5ENw"],
    ["EarthquakeSim", "EarthquakeSim", "UCU3O44rsPrzWte1cTx4LXWw"],
    ["Stig Aviation", "Stig Aviation", "UCm64eitQ4ZRTJ-6LPH5RnFg"],
    ["Travis McEnery", "Travis McEnery", "UCUSUdvFASRi8Xs3gjPXWaKg"],
    ["Ants Pants", "Ants Pants", "UCqKdzM0oFM1HcW6UXFDZtVA"],
    ["Indoor Ecosystem", "Indoor Ecosystem", "UCRWfcFl-wN7ErKmmmBypr8A"],
    ["Baumgartner Restoration", "Baumgartner Restoration", "UCvZe6ZCbF9xgbbbdkiodPKQ"],
    ["The Restoration Hub", "The Restoration Hub", "UC3uXr8lO6b9fsZUt-eLUjDA"],
    ["Fourth Cone Restoration", "Fourth Cone Restoration", "UCvvvkkWPJAmQvjycsZ6lzxw"],
    ["Enderman", "Enderman", "UCWb-66XSFCV5vgKEbl22R6Q"],
    ["Neeves Knives", "Neeves Knives", "UCUOyxY9Eyv78WdZnUvBMjxQ"],
    ["Dorkhah Custom", "Dorkhah Custom", "UC3zvLaQy5KtXxU1D3bxjvpg"],
    ["Dominic Chinea", "Dominic Chinea", "UCz-aXrHbkDAcg_GDrvnNchw"],
    ["Eric Strebel", "Eric Strebel", "UCFzr6ae9Uv-a_tCmHmkw49g"],
    ["John's Furniture Repair", "John's Furniture Repair", "UChSFytO6zQHxcawEaCKxryg"],
    ["Matt's Corner of Gem Cutting", "Matt's Corner of Gem Cutting", "UCJrZZw7c5WzuQI3_ZeKs7ow"],
    ["S&C 3D Printed", "S&C 3D Printed", "UCD5FGkIFBbXYZB07GI_unHA"],
    ["Al Bladez", "Al Bladez", "UCVfcVnPae2JerM0iRT82aVQ"],
    ["Cameron Das Racing", "Cameron Das Racing", "UCTtJUFDXgnWvDWI3uPO2zWw"],
    ["salvage rebuilds uk", "salvage rebuilds uk", "UCiGcuVR9bhKkRbz-Jb7RxKw"],
    ["Tyrrell's Classic Workshop", "Tyrrell's Classic Workshop", "UC2pQT90JBqbMHSVLtbJBvyw"],
    ["Geoff Buys Cars", "Geoff Buys Cars", "UCET7GUWEjOqyfyM1Xr9n9aw"],
    ["mycustomgokart", "mycustomgokart", "UCtOzK8P5EPSKg6fLx0LJZOg"],
    ["Fitzee's Fabrications", "Fitzee's Fabrications", "UC6JPmJ_aicru8XPWr3EvJnw"],
    ["Full Custom Garage", "Full Custom Garage", "UCqv7CtQ4vlcC3orPpTB8NdQ"],
    ["Master Xiao Wu repairs cars.", "Master Xiao Wu repairs cars.", "UCKqJdpn8wEpDnJh1yQ2mZAA"],
    ["THE REBUILD LAB", "THE REBUILD LAB", "UC85phvzueX5KxS1t6-SV3dw"],
    ["Superbike Surgery Ltd", "Superbike Surgery Ltd", "UC_Dkh7gJu0BFw1kR9naG6Kg"],
    ["King Of Poisonous Snakes", "King Of Poisonous Snakes", "UC7z5GS53p9bo7zOLuZ8Yi7g"],
    ["Dan's Pet Care", "Dan's Pet Care", "UCRMFdgLPrlBPsIITYcaMKHw"],
    ["Polo Reef by Andrew Sandler", "Polo Reef by Andrew Sandler", "UCgveGhLDUg_6jL_WtT92dtw"],
    ["Zeehondencentrum", "Zeehondencentrum", "UCaqwCONkIsKkpMK2UlU_B4g"],
    ["African Reptiles & Venom", "African Reptiles & Venom", "UC_K6GlGES7bnUlY7qztGJ-g"],
    ["Dog Rescue Home", "Dog Rescue Home", "UCFBYRGJpJ2FG7Oh-JpCOZkQ"],
    ["Geeky Gecko Creations", "Geeky Gecko Creations", "UCW_EFQuUKuA6vA60nfpve1g"],
    ["Clear Water Aquarium", "Clear Water Aquarium", "UC0yFuwkFatuKy3FcqrSCSGg"],
    ["Messy Tarantulas", "Messy Tarantulas", "UCdmWNCLG1o7whOu4gCfWsBQ"],
    ["Indian Star Tortoise Conservation", "Indian Star Tortoise Conservation", "UCGMgTjWmEMEOI9tYKwCxORQ"],
    ["Kip Siegler Farming", "Kip Siegler Farming", "UCVe2BxmFOI4Vhd7B7PoVRgw"],
    ["RapidFireArt", "RapidFireArt", "UCDQNp22J8fGKdMytv0s3Zgg"],
    ["Love2DrawManga", "Love2DrawManga", "UChIHYCXYpUsHY6Wjk03C_uQ"],
    ["Chuck Black", "Chuck Black", "UCcYz479zVIZ2JPSPaXHPKGA"],
    ["Fiona Art", "Fiona Art", "UCrFjmXnRujuOmZX6uX1l3SQ"],
    ["Enchanterium", "Enchanterium", "UCXNWMCE1H99SmD52vicQ-3A"],
    ["Hobby Printing", "Hobby Printing", "UCNi4Roh3RedlGvmo5U0oEcA"],
    ["Ultimate Paper Mache", "Ultimate Paper Mache", "UCdcELaD6x7yIr5jKlNqAhjg"],
    ["DeJesus Custom Footwear", "DeJesus Custom Footwear", "UCm4DxhZ2xxk0Jh2bVEpPunw"],
    ["Elena Kanagy-Loux", "Elena Kanagy-Loux", "UCWyPaALA5kw9woidK7U-sbg"],
    ["The Block Print Studio", "The Block Print Studio", "UC_MKfCcG3_fCyVGF3NSFNJA"],
    ["Maarit Hänninen", "Maarit Hänninen", "UCOrurvdDp4Q1WT86u5YyBjw"],
    ["FroggyDude", "FroggyDude", "UCeG3TVSFcZOZWd3SLwDYC9Q"],
    ["Zachobuilds", "Zachobuilds", "UC8b-bA_uLbZHRretA5FK_JQ"],
    ["ItsMarloe", "ItsMarloe", "UCex12WK97jGWn3YS6pg8iJw"],
    ["Speshel", "Speshel", "UCgjzL8xzdYGrR4rcfqxXxeA"],
    ["REALISTIS0", "REALISTIS0", "UCPAYUszwAe7Mv1lfg0vghHQ"],
    ["Intel Edits", "Intel Edits", "UC5FjTUk7YkP6d7jaQicHrUg"],
    ["The Losers", "The Losers", "UC7GApnxF9MLVSetx4FrPBKA"],
    ["Mac & Ollie", "Mac & Ollie", "UCtx22plT5GHsD7WSvPpHzaQ"],
    ["Dewier", "Dewier", "UCZf6WKzzljB8LHyPHTPxHLA"],
    ["Modding by Kaupenjoe", "Modding by Kaupenjoe", "UCbzPhyLcO8VP25dZ7kaUyAw"],
    ["Greenfield Minecraft", "Greenfield Minecraft", "UCz2MGxUzFKoe4Djl1uhHf9w"],
    ["ambiguousamphibian", "ambiguousamphibian", "UCSDiMahT5qDCjoWtzruztkw"],
    ["oddheader", "oddheader", "UCIcR5StUvA7_pPHoAFLmZaA"],
    ["Daryl Talks Games", "Daryl Talks Games", "UCJfJWct8jN1RpCuVWk3zHTA"],
    ["The Easter Egg Hunter", "The Easter Egg Hunter", "UCWzUu14PomXO5VutMv-AP_g"],
    ["The Last Bacon", "The Last Bacon", "UCMVAbo1bIaXtoHeKaZRnU5Q"],
    ["Hazzor", "Hazzor", "UCWsNpOB-Nbp8CBHqjiIuCRg"],
    ["DoshDoshington", "DoshDoshington", "UCo0-VCHchPIG3JtJlIQnFew"],
    ["Skurry", "Skurry", "UCYX2-exnYmc6gDObfooTGZg"],
    ["Koifish", "Koifish", "UCfQhdC0i9MZ9Gah3DTafedQ"],
    ["DocJade", "DocJade", "UCMWvGsHgzWtgyJvoKEQl-Bw"],
    ["heyZeusHeresToast", "heyZeusHeresToast", "UCH1wEU5nWIy_fmt-AfmAB3g"],
    ["Battle Bunker", "Battle Bunker", "UCM-cLM6aamO4xlHT6ptyDzQ"],
    ["PROJECT FEAR", "PROJECT FEAR", "UCohlG58U-fF8AxSEeB_-FMw"],
    ["Bobbylights", "Bobbylights", "UCcBkM_279WFXUNnDx01fcaA"],
    ["Local Game Challenge", "Local Game Challenge", "UCC5aXat71HimbZM74eDBneQ"],
    ["Adam Mark Explores", "Adam Mark Explores", "UC57nvqOIY7PULk4Z2Bu-hCg"],
    ["MATOS", "MATOS", "UCbEJmQCVdo5yg5Uyrmtbemw"],
    ["Yosh", "Yosh", "UCh1zLfuN6F_X4eoNKCsyICA"],
    ["Molly Schuyler -  MOM VS FOOD - EAT LIKE A GIRL!", "Molly Schuyler -  MOM VS FOOD - EAT LIKE A GIRL!", "UCr7o6DHaB75JwjoC1fIksKA"],
    ["Theme Park Obsession", "Theme Park Obsession", "UCvVDmo21FhH4_KLsbKc-EuA"],
    ["mythicalrocket", "mythicalrocket", "UC_nQoEUjORisdhF-kWorLQQ"],
    ["Wayne Algenio", "Wayne Algenio", "UCQZQJUVWf7hSspyFGv7avPg"],
    ["Caitlin Reilly", "Caitlin Reilly", "UCIfdf90ctybSVAL3x1-2cZw"],
    ["Yuri Lamasbella", "Yuri Lamasbella", "UC6yXu1rGk7_yw-vdj9pqaOA"],
    ["Julia DiCesare", "Julia DiCesare", "UCaku0uk3ydjwhT8kGV8vjKg"],
    ["TXLchris", "TXLchris", "UCl_Y8b4bOCjHduSoW0y7SbQ"],
    ["Nateland Entertainment", "Nateland Entertainment", "UCzAzMoLwjQTuyqu2QFFzvQQ"],
    ["Weston Van Soest", "Weston Van Soest", "UCjEpcWLGU4GTdmSvnbzRbew"],
    ["Dana and the Wolf", "Dana and the Wolf", "UCjMLZmsSRVWwMD8v9vmfV9Q"],
    ["ScottSeissComedy", "ScottSeissComedy", "UCRkMMuJsSoCRjCBJ_2doyZQ"],
    ["Tiny Tobasco", "Tiny Tobasco", "UC_fN2GvfL2199Sq1jPFjEAw"],
    ["Corporate Natalie", "Corporate Natalie", "UCkB_6y3XqJgFEAQZ6DnikOA"],
    ["Cameron Logsdon", "Cameron Logsdon", "UC_9IIqsObs5cOOJkldVdGZA"],
    ["DishByDavid", "DishByDavid", "UCjB_lT96C_10MS2bbQeeh5g"],
    ["Shredded Sports Science", "Shredded Sports Science", "UCXrqErU_TjqiHAHJkzITAvg"],
    ["TULO - Microscope", "TULO - Microscope", "UCD-2YUkGBJ7lpc1BnvknRCw"],
    ["Errichto Algorithms", "Errichto Algorithms", "UCBr_Fu6q9iHYQCh13jmpbrg"],
    ["Unearthed History - Archaeology Documentaries", "Unearthed History - Archaeology Documentaries", "UC11MjaCTJzTdTYhePzxNdRQ"],
    ["Next Generation Science", "Next Generation Science", "UC5g3t_XWCC2jNLFA1POenCw"],
    ["Tarantula Collective", "Tarantula Collective", "UCM8wItkzBPPBHwysaubmyZg"],
    ["Fascinated By Fungi", "Fascinated By Fungi", "UC_2YiFPYbM2qU8QMQboiqpQ"],
    ["Whitetail Research", "Whitetail Research", "UCTbJFk2JofjjXrG50j3b58Q"],
    ["Insectxperience", "Insectxperience", "UC4dW6sBQTwrIgTSkUAkHWCQ"],
    ["Archaeologist Ed Barnhart", "Archaeologist Ed Barnhart", "UCKBk7fiO9sgykyjhodTS4zg"],
    ["The Piano Doctor", "The Piano Doctor", "UCZNhPzBWMxPbhinVfakykXQ"],
    ["Scott Yu-Jan", "Scott Yu-Jan", "UCAbAsEZ-0LccTNbl8r-3EaQ"],
    ["function.3d", "function.3d", "UC4UBuZ5YRTo5XYFUxdkmqkg"],
    ["Night Shift", "Night Shift", "UCNM5EknY1XBA9buLmJqYLdw"],
    ["Black Bear Forge", "Black Bear Forge", "UCdOM6Qc53TcWuExrnDLVjXg"],
    ["Retro Recipes x Commodore", "Retro Recipes x Commodore", "UC6gARF3ICgaLfs3o2znuqXA"],
    ["Tanya Shpachuk", "Tanya Shpachuk", "UCELQXePfNcNADz1Ug4NzWQQ"],
    ["EonsOfBattle", "EonsOfBattle", "UCDNHPNeWScAC8h8IxtEBtkQ"],
    ["Terry Kim Shoemaker", "Terry Kim Shoemaker", "UCOKvzrg5Z-LTDfaO2cVsIrw"],
    ["Bradshaw Joinery", "Bradshaw Joinery", "UCS4v_0qfYjZmk4wq9iwgsyw"],
    ["Watch Repair Tutorials", "Watch Repair Tutorials", "UCXV8h3I9pnfZuDpg6xEM_8w"],
    ["NM2255 | Raw Car Sounds", "NM2255 | Raw Car Sounds", "UC6o339IxpafO-t4sfiG6zww"],
    ["Project JDM", "Project JDM", "UCHAiieQmQBS38_AUkPf-7iQ"],
    ["Carhax", "Carhax", "UCtfL5jCpMwc0DTBPpkNo6_w"],
    ["Foresty Forest", "Foresty Forest", "UCofJu853kJKpkg4y5a-9YXg"],
    ["Kevin Hunter The Homework Guy", "Kevin Hunter The Homework Guy", "UCJ6Su-8bINvXVXWf0peAIJg"],
    ["Vasily Builds", "Vasily Builds", "UCLVCL1qvou6hsBN--l1sC_A"],
    ["Pepe's Towing Service", "Pepe's Towing Service", "UCZWWhEWXnICilVJ-U22rniA"],
    ["Jeffrey Pang", "Jeffrey Pang", "UCToG20MKFEUj0g8Gu6XyrpQ"],
    ["Pure Driving Pleasure", "Pure Driving Pleasure", "UCYoPb7Vv2xsHW0vhIoq4ivg"],
    ["Tiny Track Cars", "Tiny Track Cars", "UC5-0hCOZ70ZKDRhxUmVqTzQ"],
    ["Vintage Engine Repairs", "Vintage Engine Repairs", "UC7R_Gh8EuJW3SpeP_Xz3RDQ"],
    ["Worcester Terrariums", "Worcester Terrariums", "UCan2orv4NfutUSJaPYNwCWg"],
    ["2CAN TV - My Life With Toucans!", "2CAN TV - My Life With Toucans!", "UC5mR8Jzj01FxqMEJWvrihlQ"],
    ["Flow Hive", "Flow Hive", "UCoMaw-jngK_3KcYqb-9BVCA"],
    ["Andriana_Marine", "Andriana_Marine", "UCA2Zm1GXIxP3iVF18UD8k8w"],
    ["Sea Turtle Biologist", "Sea Turtle Biologist", "UCt4yIZtfFMKoQAflz4gIA1Q"],
    ["Kiwadoi CAMERA", "Kiwadoi CAMERA", "UC_vbx24jzzQ5XArWHYEiXkQ"],
    ["Wild Charles", "Wild Charles", "UCHa9ONxKnJAOTkSgC1v7KwQ"],
    ["Denny the Budgie", "Denny the Budgie", "UC3LPNxGSun2TgzWOYjTNP1Q"],
    ["Cat School Clicker Training", "Cat School Clicker Training", "UCAKdgYzfrpEZ-1tQZHPOHZw"],
    ["Neptune the Chameleon", "Neptune the Chameleon", "UC3n4S2GRkOGfk2U8-xhaw6Q"],
    ["Dolphin Quest", "Dolphin Quest", "UC2PoLWF25HsHmOnA9RuMfKA"],
    ["Easy Origami", "Easy Origami", "UCbEiPECXvNKtaa4dUBRUh1w"],
    ["Macrame School", "Macrame School", "UCr_ZQ9ELcx9Y89p9GIYTW0w"],
    ["KaypeaCreations", "KaypeaCreations", "UCQ7qY1HTddp6k9z92jYeI3A"],
    ["Miniature Land", "Miniature Land", "UCgkOrIUhgb1LbJ5Jg2xqYIg"],
    ["Galactic Armory", "Galactic Armory", "UCkicZd9fYMyt-28Z4Apy-fw"],
    ["Hammerly Ceramics", "Hammerly Ceramics", "UCmkHNnCRyjGCxp8MrAjR66w"],
    ["Tracy Garcia", "Tracy Garcia", "UCbjQbTvvGe4DJW09CdR5-iA"],
    ["LET'S RESIN", "LET'S RESIN", "UCSaLW33GPJS5f8MHKg0R5Xw"],
    ["Andy Ward's Ancient Pottery", "Andy Ward's Ancient Pottery", "UC_3BTjvtaAsCwfwjQDSqFTQ"],
    ["LivingFelt", "LivingFelt", "UCMSi3GeFreksWJfnlt9lIRw"],
    ["Abbey Sy", "Abbey Sy", "UCxk_gfmbdw0aVKNBMZBYzZg"],
    ["MrCrainer", "MrCrainer", "UCEaReYkPVfExkfXptk0bSPw"],
    ["DiddiHD", "DiddiHD", "UC_38KkE0w2pwMc74n1DNzag"],
    ["JINTUBE", "JINTUBE", "UCi66uG_I878tcnbIhN7KRcg"],
    ["CraftyFoxe", "CraftyFoxe", "UCcV5IPLzyra4hMOG1p_gQCw"],
    ["flowstate", "flowstate", "UCuzWsvCIGy56ELIsKc4MOUQ"],
    ["ItsJim", "ItsJim", "UCfGkyZGTurOs8Xrylyu4G2Q"],
    ["qBedwars", "qBedwars", "UC2MjV-x5Lc4ELCtypv6BVgw"],
    ["liamvz", "liamvz", "UC9aJ-FXIdQAhFm2H2RO4pmw"],
    ["ReytGood", "ReytGood", "UCYHhz639L_12KIOskWyA9vg"],
    ["EcoSMP", "EcoSMP", "UCLOLfRJiYC8WIDme-VdpVDw"],
    ["Podcrash", "Podcrash", "UC5UjmRc3rYL46EPK3ZE3a9A"],
    ["Blitz", "Blitz", "UCK3eoeo-HGHH11Pevo1MzfQ"],
    ["Luetin09", "Luetin09", "UC8RfCCzWsMgNspTI-GTFenQ"],
    ["pChal", "pChal", "UCvjsnl6wNtVIm0i1sCpN9Uw"],
    ["/noclip", "/noclip", "UC0fDG3byEcMtbOqPMymDNbw"],
    ["kAN Gaming", "kAN Gaming", "UCFqmcAvY-lLQHJcfOHJavGQ"],
    ["Accursed Farms", "Accursed Farms", "UCJ6KZTTnkE-s2XFJJmoTAkw"],
    ["Arrowstotle", "Arrowstotle", "UCxvFAknrRKFvrxxWLY6Z1_g"],
    ["TGS Anime", "TGS Anime", "UCJhV5crgdaXLIeM13qqM2jg"],
    ["Jorbs", "Jorbs", "UCpjr4aOTbpvat8Y77e8dd_Q"],
    ["Cobra Code", "Cobra Code", "UCoKYIjbaEX4mnR8IWwtuBwA"],
    ["takibo", "takibo", "UC8FnJrfl4OeqtunWP38v2tg"],
    ["Primitive Technology", "Primitive Technology", "UCAL3JXZSzSm8AlZyD3nQdBA"],
    ["Acre Homestead", "Acre Homestead", "UCIxmWUbe4OZuMDJKIHKwwKg"],
    ["Exploring the Unbeaten Path", "Exploring the Unbeaten Path", "UC73dVtWf9mpjiWYkXyIlm7A"],
    ["Fire Kitchen", "Fire Kitchen", "UCcj7-mYKpoXrf6ZaCgTrHCg"],
    ["Cooking With Volk", "Cooking With Volk", "UC76vADEFAmOVpo1ysHVZlcg"],
    ["DropForgedSurvival", "DropForgedSurvival", "UCnYQKfLvJcQFT5HEuhYX6uA"],
    ["Alluring Arctic", "Alluring Arctic", "UCDpg-x8jI4T5Kk4h2jE00mQ"],
    ["Missionary Bush Pilot", "Missionary Bush Pilot", "UCt0m3zjCj_oC6d-kUkk6zmw"],
    ["Our Island Life", "Our Island Life", "UCy6apsCC6aDkZV9DmLPWIpg"],
    ["Divers Ready", "Divers Ready", "UCdPKPmLGJRoyUB_0n-u-0Rg"],
    ["Stéphane Dudon - Denty Spearfishing", "Stéphane Dudon - Denty Spearfishing", "UCzlWMc1F1jNw6x7o6R9mwKQ"],
    ["Flaqo Raz", "Flaqo Raz", "UCjG66-ryVCszrs7k_Y2pn3Q"],
    ["zicsaloma", "zicsaloma", "UCH5rb07x3BuHkugiavuDX_A"],
    ["Samination", "Samination", "UC2TT4PdhvEBgdAmrGv-2QuA"],
    ["David Lucas", "David Lucas", "UCGq6eTi9tSwOoSR3I7iEE5Q"],
    ["Nesan David", "Nesan David", "UC25cvExAVr5jb1YI4XJH48g"],
    ["Mr Jahn", "Mr Jahn", "UCj-Q3YyC4suPxRZ72zZWV3w"],
    ["Tyler Cassidy Music", "Tyler Cassidy Music", "UCeX_33ZB5Ddoc5TlmObG6Dw"],
    ["Sam and Mickey", "Sam and Mickey", "UC6W4YaL66OO7EVRZJlGcK8g"],
    ["Jahmunkey", "Jahmunkey", "UC6QWz7ZVqBKp2SnGka-V8UA"],
    ["Casey Cromwell", "Casey Cromwell", "UChAmNh2ijbxLDUUDTHd0SjQ"],
    ["Dr Riaad Moosa - Comedian", "Dr Riaad Moosa - Comedian", "UC19k51irpIIexAsHgU8iRAg"],
    ["T. Folse Nuclear", "T. Folse Nuclear", "UCg0VO_LJZjTzubUQ34CwnLQ"],
    ["The Behavioral Arts", "The Behavioral Arts", "UCRT5u7WaTrJVD_tdRpQIs5A"],
    ["Colossal Biosciences", "Colossal Biosciences", "UCV-a-2sT_5z9bt5lktscUdQ"],
    ["Stefan Burns", "Stefan Burns", "UCGutiiMqD6jEy6J9hNdNniA"],
    ["AVNJ", "AVNJ", "UCOZ1DOigSJUzLnuvLFJs2CQ"],
    ["Mr. Science", "Mr. Science", "UCOM1gIM4Q_-OniEdhUvHEkA"],
    ["Hoocho", "Hoocho", "UC2DFOHCzzuSlS8vyrvMq7Ng"],
    ["Discover Permaculture with Geoff Lawton", "Discover Permaculture with Geoff Lawton", "UCL_r1ELEvAuN0peKUxI0Umw"],
    ["Google Quantum AI", "Google Quantum AI", "UCO5cgpkcYjnsdxZdEDR3Jog"],
    ["Mike Olbinski Photography", "Mike Olbinski Photography", "UCopMlh9gz8P27dpHg-4GXeA"],
    ["New England Forests", "New England Forests", "UCE15hq-9baz75bXh_-oTuKQ"],
    ["Blender Guru", "Blender Guru", "UCOKHwx1VCdgnxwbjyb9Iu1g"],
    ["That Works", "That Works", "UCEjEAxdJLOg4k854j-oESfQ"],
    ["Torbjörn Åhman", "Torbjörn Åhman", "UCSFaYYQzNMLo2U6rSNLpghg"],
    ["That Pedal Show", "That Pedal Show", "UCnUXq8mGmoHt0e6ItuTs10w"],
    ["TechChip", "TechChip", "UCYS9sTrPpcIVDxz2yVPbuLw"],
    ["SBR RC TRUCK", "SBR RC TRUCK", "UCWvHqieUqZKE1qi9ZtIfGPA"],
    ["ENGINEDIY", "ENGINEDIY", "UCFSaLW00B341hBhnrpuGtHQ"],
    ["Once in a Six Side", "Once in a Six Side", "UCcF_kP0RMUjTsUYbuC4oCiQ"],
    ["Ashley Harwood", "Ashley Harwood", "UCjGsWlFfwBXNk5N2NBoGXGg"],
    ["Too Tall Toby", "Too Tall Toby", "UCO9PhNPG4pQTlbf83mP59Lw"],
    ["barevids", "barevids", "UC9GiteyeFSMlmqyBAt9oM9w"],
    ["DRIVETRIBE", "DRIVETRIBE", "UChiwLDIBJrV5SxqdixMHmQA"],
    ["Hennessey Performance", "Hennessey Performance", "UC8Jgn2dTAEvsV9YezsV3mSQ"],
    ["Zip Tie Tuning", "Zip Tie Tuning", "UCWqW23Ko6dbscptZYyQE-8A"],
    ["ONDGAS", "ONDGAS", "UCpdTFd2QwChVRFh2QpwNXoQ"],
    ["Big Rig Videos", "Big Rig Videos", "UCWVH1gwSYZwMZFqCspdw2Rw"],
    ["Make It Kustom", "Make It Kustom", "UCQ5YKZPUwhAj7YJnBLySxbg"],
    ["Motorcycle Adventure Dirtbike TV", "Motorcycle Adventure Dirtbike TV", "UCHCgMd5ICEW6pHpfR69UrwA"],
    ["Dentside Depot", "Dentside Depot", "UCQO274RBRP_yw1I4zurcbQQ"],
    ["lazzemetalshaping", "lazzemetalshaping", "UCoFFG4DutpKz5ouqWdMbv1w"],
    ["ImJoel", "ImJoel", "UCptyjaXjOJHUJwtYKDHPyFA"],
    ["DuckmanCycles and VW Garage", "DuckmanCycles and VW Garage", "UCLr3jFzjbOrO85jOiTf9aoQ"],
    ["Dean Schneider", "Dean Schneider", "UCIsz3XD8_E1ebhE4YScWeJg"],
    ["Pets Life TV", "Pets Life TV", "UChKJcp3jpd20ge2WAZlWO1A"],
    ["VIVEK AWASTHI", "VIVEK AWASTHI", "UCY-PVDpm_3b77mp2gLkh-HA"],
    ["Rattlesnake Solutions", "Rattlesnake Solutions", "UCmcMXSm4kxyvk_0fzEE7ZNg"],
    ["Dev Naz", "Dev Naz", "UCi-eH8ETth4jNcbNncsHWaw"],
    ["Kayla Kowalski Nutrition", "Kayla Kowalski Nutrition", "UCYc-NlH9BiXollqR6Edbz-Q"],
    ["Bennett the Ragdoll", "Bennett the Ragdoll", "UCaNpkeXlYI7iI4dcTgo_8Nw"],
    ["GatorChris", "GatorChris", "UCaP7EStrMHE9G9S1338wEqg"],
    ["PandaMoods", "PandaMoods", "UC0VAH8utY0qzV0VwsA0jRdw"],
    ["International Wolf Center", "International Wolf Center", "UCzWBhqMNwisIbGJx4HJ6Nyg"],
    ["Rural Heritage", "Rural Heritage", "UC93XbruU8P1pxZy5Vo1kjfA"],
    ["Magnet World", "Magnet World", "UCU0SGO9-HhqZfsB9v8sbJ5w"],
    ["Peter Draws", "Peter Draws", "UCGtGTAa-xarr2HrEKRgRUHQ"],
    ["Nick Zammeti", "Nick Zammeti", "UC3-0S7vXfwYY2jj5EkMpymA"],
    ["Lek Writing", "Lek Writing", "UCidUzAQHbRUsaMBQl0ev9uQ"],
    ["Black Forest Wood Co.", "Black Forest Wood Co.", "UCkg0BrmOdylTiC9kcaj6bbQ"],
    ["Diorama PH", "Diorama PH", "UC7aTwifB64XGY26NZEh_l0Q"],
    ["Tring Shoe Repairs", "Tring Shoe Repairs", "UCO03MD0T_Vv1cTf3rCWgT3Q"],
    ["Karen Puzzles", "Karen Puzzles", "UC2umy62ojMfxzzHkVcgEUUA"],
    ["Husinz Claymation", "Husinz Claymation", "UCh4WK1Jg36m8fA4WjCQAPaA"],
    ["JillianEve", "JillianEve", "UCIBku52dlg-dh1tWK_4Z4yA"],
    ["STUCUBE", "STUCUBE", "UC3KjiZVaQwNB1w6F4DTvJ6g"],
    ["ProBoiz 95", "ProBoiz 95", "UCSncGB_s0tuWN-4l-58mmvQ"],
    ["indawgnito", "indawgnito", "UCp779R8KxhKavJ8JxRni-_g"],
    ["AxRief", "AxRief", "UCvTsz3dwAxz1oyDlrsu76Wg"],
    ["JumperWho", "JumperWho", "UCGF5H53_h3Y6IGpANbDEh6w"],
    ["gamingguidesde", "gamingguidesde", "UCqQ7G13ePHxSlmesNgse_bA"],
    ["Sharkilz", "Sharkilz", "UCQI5QAbS_CZ5wjUHvUlx9OQ"],
    ["Protagnst", "Protagnst", "UCjoKRLLDjaeLLGnYSOS5GTQ"],
    ["Sudhy", "Sudhy", "UCri0SpxtTokoTEybVjj91SQ"],
    ["JayDeeMC", "JayDeeMC", "UCLJgzjdCHVkVEbJpkdY3fnA"],
    ["Sereyka", "Sereyka", "UCUjmZu-IpibU8rqMUyTKDcg"],
    ["Minecraft@Home", "Minecraft@Home", "UCpRGChl685HByd6oR7rn2gg"],
    ["Poofesure", "Poofesure", "UCwboyKXJkCiHajQorzh-agQ"],
    ["Shortcat", "Shortcat", "UC62oK4gTQtOE4DvAFbFlt9Q"],
    ["fireb0rn", "fireb0rn", "UCEYGHOLgKlLMDNrGCno3oJA"],
    ["HiddenXperia", "HiddenXperia", "UCtn44Ql28bZ6g4AkxwXCA_Q"],
    ["Swammy", "Swammy", "UCzSwaGBTNe5nWiI3xWRQGWw"],
    ["JayBoyModz", "JayBoyModz", "UC1kFilTL-VyPXuMpcHxBLHw"],
    ["Adam Millard - The Architect of Games", "Adam Millard - The Architect of Games", "UCY3A_5R_m3PXCn5XDhvBBsg"],
    ["xTimelessGaming", "xTimelessGaming", "UC7c5IWuVuiYVdKxcQ3Bpvbg"],
    ["Retro Pocket", "Retro Pocket", "UCGSj-Q55nxLh0Xrg5ynmlnA"],
    ["Player 5", "Player 5", "UCeiDuGZqWT4iiIXRTfhM3qQ"],
    ["WorldofLevelDesign", "WorldofLevelDesign", "UCHuzwCBMsExSsORBmDzhGYA"],
    ["Man + River", "Man + River", "UCV-KFx9A6HD7gZ3FoMNzt7g"],
    ["World War Wisdom", "World War Wisdom", "UC-plbxmb5_h0dScFEdxPyAg"],
    ["Madison Clysdale", "Madison Clysdale", "UCqpNHx_gjAV70G-H1jZMpOg"],
    ["Ed Pratt", "Ed Pratt", "UCuNy42Y5egf07cSiHbF23wg"],
    ["JPSandman", "JPSandman", "UCNgEOHN9AkeV0xzlm2mEgeg"],
    ["Homesteady", "Homesteady", "UCv2Li-PxOya3XCL-St_4DkA"],
    ["MR Post Frame", "MR Post Frame", "UCcFBzgxY4iB7-vrSywJNtfQ"],
    ["Lauren Landers Sailing", "Lauren Landers Sailing", "UCC3MTX9_0JBzoKngECOX4Rw"],
    ["Off Grid with Jay and Jen", "Off Grid with Jay and Jen", "UCg0hupdIFfRTTvjuammoDdw"],
    ["Cape Falcon Kayak", "Cape Falcon Kayak", "UCh3EuBmudYHJ7F8V_YpNZuw"],
    ["Molchanovs Freediving", "Molchanovs Freediving", "UC2u1jqxEh7sV7DNUAn1-0iA"],
    ["SamSpedy", "SamSpedy", "UCUocOQtoaHPuT0K8lME559A"],
    ["NurseJohnn", "NurseJohnn", "UCXdsZ0nxQSrqw3jj6lOqKAQ"],
    ["Ben Palmer", "Ben Palmer", "UCBp_JNTbVgZx_6DFxSSY-Hg"],
    ["Aunty Donna", "Aunty Donna", "UC_mneEC0wc29EGGmIsN_xLA"],
    ["Alasdair Beckett-King", "Alasdair Beckett-King", "UCq5btGtqdn4CpvU0xTXaelA"],
    ["please don't destroy", "please don't destroy", "UChXXIaUWGX79JlKTOaSf1Kw"],
    ["Ian Bagg", "Ian Bagg", "UC4XmmVkTDjkOfFnqt050aog"],
    ["Martin Amini", "Martin Amini", "UCdk6UfBnrpIyk8yvWWba8tQ"],
    ["Jake and Amir", "Jake and Amir", "UCNNxmRzlheZAeZuMYakh6vQ"],
    ["Katsura Sunshine", "Katsura Sunshine", "UCHEXqmxrVU1XOGYz2KSxTmA"],
    ["Urzila Carlson", "Urzila Carlson", "UCsx8teTghBzXpu_6xrLuUtA"],
    ["Plasma Channel", "Plasma Channel", "UCg45A-ph7Eu8jQgfrwDkHLg"],
    ["ScienceClic English", "ScienceClic English", "UCWvq4kcdNI1r1jZKFw9TiUA"],
    ["Climate Town", "Climate Town", "UCuVLG9pThvBABcYCm7pkNkA"],
    ["Dr. Trefor Bazett", "Dr. Trefor Bazett", "UC9rTsvTxJnx1DNrDA3Rqa6A"],
    ["Prime Newtons", "Prime Newtons", "UCQ3jbVA0UCuBJfqTWxOb1aQ"],
    ["Study of Antiquity and the Middle Ages", "Study of Antiquity and the Middle Ages", "UCxRSpkGOH_09pxKvgD8S5jQ"],
    ["Ancient Americas", "Ancient Americas", "UCEqNbbsx0i7fhwRt0saYIcQ"],
    ["Pulsar Fusion", "Pulsar Fusion", "UCZgHhaqcnhB7Gn1Bl8iCczg"],
    ["Dot Physics", "Dot Physics", "UCVxIDFY01y4n_c2lK1TB-KA"],
    ["Organic Chemistry with Victor", "Organic Chemistry with Victor", "UCwHZ0n30IjrGLDEApGSk5lA"],
    ["The Sheekey Science Show", "The Sheekey Science Show", "UCJKl77olDWKJTCpAMMFCRsA"],
    ["TechWorld with Nana", "TechWorld with Nana", "UCdngmbVKX1Tgre699-XLlUA"],
    ["The Cherno", "The Cherno", "UCQ-W1KE9EYfdxhL6S4twUNw"],
    ["Torque Test Channel", "Torque Test Channel", "UCZem9C5rWjSb0B8tV3k2EZg"],
    ["Alex Ziskind", "Alex Ziskind", "UCajiMK_CY9icRhLepS8_3ug"],
    ["Matt Pocock", "Matt Pocock", "UCswG6FSbgZjbWtdf_hMLaow"],
    ["Lawrence Systems", "Lawrence Systems", "UCHkYOD-3fZbuGhwsADBd9ZQ"],
    ["Antenna Man", "Antenna Man", "UCySjheRcVJ21B3Jo3HcWMTQ"],
    ["Robert Feranec", "Robert Feranec", "UCJQkHVpk3A8bgDmPlJlOJOA"],
    ["Bijan Bowen", "Bijan Bowen", "UCOCahKBCEUuzDJawM7yN1dg"],
    ["Canuck Creator", "Canuck Creator", "UCmV40QWkVeRs_nAvEOE_P-g"],
    ["Josean Martinez", "Josean Martinez", "UC_NZ6qLS9oJgsMKQhqAkg-w"],
    ["BoostedBoiKyle", "BoostedBoiKyle", "UC8LsMvKJ-l8a8nASFsuH4Ww"],
    ["Rebuild Rescue", "Rebuild Rescue", "UCPygLEFniGZmehxouDK-vbw"],
    ["CarEdge", "CarEdge", "UCzGxSaDv_5dgSe4RgJ99sfA"],
    ["High Peak Autos", "High Peak Autos", "UCbWncaJZ7ynkv28k1wlpFsw"],
    ["Cars with Luke", "Cars with Luke", "UCwgzx-E7BXya5thqTVFPCrg"],
    ["Ricer Miata", "Ricer Miata", "UCB6003YOIDVODeqML0DHLxg"],
    ["TacomaBeast", "TacomaBeast", "UC1Q1Fvq-u-DhgnYxXA_pKxQ"],
    ["JH Diesel and 4X4", "JH Diesel and 4X4", "UCuuZHDQV1LRmeuRFIOETO2A"],
    ["Doc Johnson Restorations", "Doc Johnson Restorations", "UC-oyx7ZgbErYBJ6OLZyjoEw"],
    ["Roadtrip Revivals", "Roadtrip Revivals", "UCQMHqDQbzbiN9NakFND5cYw"],
    ["Flyin' Miata", "Flyin' Miata", "UC9n-JCksLvTHhe6emcgpzCQ"],
    ["Texas Beeworks", "Texas Beeworks", "UCYLHJiQCUCV6d7j5Pg1RrhA"],
    ["The Koi Partner", "The Koi Partner", "UCmhy-W5l3KmUeQRPQYZQGhw"],
    ["WILD AFRICAN SAFARI", "WILD AFRICAN SAFARI", "UCtz1rOiB-K3zgJ8howFxkfw"],
    ["Useless Farm", "Useless Farm", "UCa8kXMDswCOEELpd1NYS4Mg"],
    ["Exotic Black TV", "Exotic Black TV", "UC7YwgzP1sV37dCTFf9hDvhw"],
    ["PricklyAlpaca", "PricklyAlpaca", "UCxg0ibBnBQ2Z7uz5MpL--pQ"],
    ["The Sheep Game", "The Sheep Game", "UCekKN_0816MX4XIvom9bmEw"],
    ["BRStv - Saltwater Aquariums & Reef Tanks", "BRStv - Saltwater Aquariums & Reef Tanks", "UCcJv2rQDivg8NwXIxydJ86A"],
    ["Clearwater Marine Aquarium", "Clearwater Marine Aquarium", "UClS48uNBZDhCM9Ai32X_aiw"],
    ["Mullacott Alpacas", "Mullacott Alpacas", "UCvEjJetbAYG2pd2qE3h7h1w"],
    ["Josh Neille - The Wombat Guy", "Josh Neille - The Wombat Guy", "UCFntku0jB39zexRYvcRtJyQ"],
    ["Hydraulic Press Channel", "Hydraulic Press Channel", "UCcMDMoNu66_1Hwi5-MeiQgw"],
    ["MOLLY'S ARTISTRY", "MOLLY'S ARTISTRY", "UC0tblnZOLYYxa1D4Uq6lYEQ"],
    ["Royalty Soaps", "Royalty Soaps", "UCLs1ozoolo_-mKZqq6GuEIQ"],
    ["Turnin Rust", "Turnin Rust", "UCoChKuavVLJwOZmy9R-sHXA"],
    ["Angelo Shoe Shine", "Angelo Shoe Shine", "UCvzrbCJbp7jw2EdPPblJy8w"],
    ["Trenton & Heath", "Trenton & Heath", "UCVYlC0HmT9eZI3ZrFy_xthQ"],
    ["The Clay Mason", "The Clay Mason", "UCGpeNbNadfKCY0_-T7vKXLg"],
    ["Dean Doherty", "Dean Doherty", "UC8bYhuT5p6xncsk1CZAO1Fw"],
    ["Flippity Flip", "Flippity Flip", "UCn1IaaIsc5uKlsPBh1nMgPQ"],
    ["razcapapercraft", "razcapapercraft", "UCZ1OJNHiMxe1v7qRTRTp2nA"],
    ["EvermeltUK", "EvermeltUK", "UCRtWv5RfnkfDq2VEmjK-ZEw"],
    ["Peteson Craft", "Peteson Craft", "UCkS_-uOLlAaTKlvAD7OE1oA"],
    ["Cubus Maximus", "Cubus Maximus", "UCMSB8IYCWuA0vR2aphUeTZg"],
    ["supermj767", "supermj767", "UCQ7fBfEwGsgTmKszznfehyA"],
    ["Cubius", "Cubius", "UCgbbQdMOTg1QHiS5K97Uv7w"],
    ["Jaden-MAN", "Jaden-MAN", "UCRSS1SWypicfdqE8x_7CP0g"],
    ["LuigiToan", "LuigiToan", "UCWR3BeQy_hOQyZli0zFTHYg"],
    ["Dylan 2", "Dylan 2", "UCcTd4ThN0jBZX8235H_mDLg"],
    ["Flowtives", "Flowtives", "UCH8CkkLskdhprMPO4EYsHVw"],
    ["Wombaat", "Wombaat", "UCBsYbPE_EjjyqnQwK5TqsSA"],
    ["FancyCrafts", "FancyCrafts", "UCAJ1LBMNSm0zktzXqTL-F_w"],
    ["ArtsByKev", "ArtsByKev", "UCArJoJbKdI4afzB9QiZWPCA"],
    ["Welyn", "Welyn", "UCg4XK-l40KZD7fLi12pJ1YA"],
    ["Captain Eggcellent", "Captain Eggcellent", "UCmYuHwdOnUCH2wGkFnEZ7OA"],
    ["FancyOrb", "FancyOrb", "UCbvwGzSKXa31P6yDRyoNJnA"],
    ["Sorta Stupid", "Sorta Stupid", "UCmRe_hOfMppsUfoW1_b3Eiw"],
    ["HeroVoltsy", "HeroVoltsy", "UC6HHrxInpfWdXlsv2Rkb2qw"],
    ["Wenzel TCG", "Wenzel TCG", "UCXwr2GuXJNzt_AfnmpQ64sw"],
    ["Grubby", "Grubby", "UCCF6pCTGMKdo9r_kFQS-H3Q"],
    ["dima_aimbots", "dima_aimbots", "UCZxARTFK_HfPftwb-TqDSvg"],
    ["Retro Handhelds", "Retro Handhelds", "UC3IYhdamzjvEJ9CwkQa4RAw"],
    ["Last Stand Media", "Last Stand Media", "UCt9BGe6i2lJepl-B_zwX6VA"],
    ["Video Game Esoterica", "Video Game Esoterica", "UCn2pQB4jsCTLUtx2NIkCvUg"],
    ["Survival Builder", "Survival Builder", "UCj6VfZEQTxX8Tp2My5L9Ykw"],
    ["Hakan Karahan Doğada", "Hakan Karahan Doğada", "UCCuCK2C7GZJYs7dtD4wkDLQ"],
    ["SageSmokeSurvival", "SageSmokeSurvival", "UCP7N_BBUGIUTL8gMXIOrF6w"],
    ["The World's Strongest Man", "The World's Strongest Man", "UCqGFhknj_Sv0yIW60Qn0FlQ"],
    ["Noru Saru Bushcraft", "Noru Saru Bushcraft", "UCIcBXlfO4LM9dDj6hyGPjVw"],
    ["Sailing Nahoa", "Sailing Nahoa", "UCaJ_xrKTkBWMNbc8G-2SIwA"],
    ["Expedition Overland", "Expedition Overland", "UCiyiTqpss-ihtLHz-juFxIQ"],
    ["Mitchell Hooper", "Mitchell Hooper", "UCqPtZPxPyYb90HTzShdXMFg"],
    ["Motorcycle Travel Channel", "Motorcycle Travel Channel", "UCtHv1zzGSawcksbm7Vj3w6w"],
    ["Harvest Horizon", "Harvest Horizon", "UCETdZN5FvRNJbeW_jEXyrww"],
    ["Camping with Sam Bananas", "Camping with Sam Bananas", "UCDKQlnsHrUcrYH3B9v7XUAg"],
    ["Jeenie.Weenie", "Jeenie.Weenie", "UCWc8CackfCo4q46FpEWBcPg"],
    ["Sammy Obeid", "Sammy Obeid", "UCVM1uxDwYNhIu3qQ0ejZtzQ"],
    ["Nate Jackson", "Nate Jackson", "UCstjsMVvSsV_kT0rworEidA"],
    ["Casey Dressler Comedy", "Casey Dressler Comedy", "UCFNNXAtrj9cfd-vEf-y1hTg"],
    ["Cliff Cash Comedy", "Cliff Cash Comedy", "UCzoxbPT5q37eWr_WK36SHiw"],
    ["KvonComedy", "KvonComedy", "UCh5pgse6OhrBT0IywOqtg8Q"],
    ["The Nursery Nurse", "The Nursery Nurse", "UCaUeobrwnhpLJHqs92_JRGg"],
    ["TylerRegan", "TylerRegan", "UCKzfXjZ9R74SURNjYhG5Log"],
    ["Victor Patrascan", "Victor Patrascan", "UCHJ3rVz6IRbrB_iJvm3FXog"],
    ["Oldies-Club", "Oldies-Club", "UCWjWrUkpb5jYJsRW1OtxGdg"],
    ["Nick Smith", "Nick Smith", "UCbLTeVoD3qEQuJEtBOzHPTA"],
    ["Dr. Najeeb Lectures", "Dr. Najeeb Lectures", "UCPHpx55tgrbm8FrYYCflAHw"],
    ["Brian Sutterer MD", "Brian Sutterer MD", "UCHlBaw2X5iYQGJhd5v718Zw"],
    ["Neuroscientifically Challenged", "Neuroscientifically Challenged", "UCUgZq9PkDp1xaEivtcfJPSg"],
    ["howtofunda", "howtofunda", "UC1SNzhAmC87xSj9R-8YvdWw"],
    ["Dr. Sahar Yousef", "Dr. Sahar Yousef", "UCT_CnzzlO6Zd4VXqwo7xSfQ"],
    ["Met Office - UK Weather", "Met Office - UK Weather", "UC40Tw2tFuMzK305mi7nj8rg"],
    ["Mental Dental", "Mental Dental", "UCjtoIJxM5q88prynjOfJoSg"],
    ["The RS Industries", "The RS Industries", "UCiCrhqqatp9C4-3w-OWrtrQ"],
    ["Security Cryptography Whatever", "Security Cryptography Whatever", "UCfCDoUqYx29aysRYHInLfxw"],
    ["SETI Institute", "SETI Institute", "UCzQdkHKOTVT_chwgDcau4sg"],
    ["Mario Lanzas", "Mario Lanzas", "UCGg9rebtHO5gGex7bMjp9Mw"],
    ["ByteByteGo", "ByteByteGo", "UCZgt6AzoyjslHTC9dz0UoTw"],
    ["Chris Titus Tech", "Chris Titus Tech", "UCg6gPGh8HU2U01vaFCAsvmQ"],
    ["Brad Colbow", "Brad Colbow", "UClozNP-QPyVatzpGKC25s0A"],
    ["Gaurav Sen", "Gaurav Sen", "UCRPMAqdtSgd0Ipeef7iFsKw"],
    ["AI Explained", "AI Explained", "UCNJ1Ymd5yFuUPtn21xtRbbw"],
    ["Alexandre Chappel", "Alexandre Chappel", "UCe1Aj6VEO299Yq4WkXdoD3Q"],
    ["Naomi Brockwell TV", "Naomi Brockwell TV", "UCSuHzQ3GrHSzoBbwrIq3LLA"],
    ["Red Means Recording", "Red Means Recording", "UChnxLLvzviaR5NeKOevB8iQ"],
    ["Dan Wood", "Dan Wood", "UC4nYiUwSqo220UNT1xrpZ_Q"],
    ["Aman Manazir", "Aman Manazir", "UCh0b668zDtV1XLcZuIwEbag"],
    ["interviewing.io", "interviewing.io", "UCNc-Wa_ZNBAGzFkYbAHw9eg"],
    ["Misha Charoudin", "Misha Charoudin", "UCZ2eIJY0phalm_MG38kE26A"],
    ["Autotopia LA", "Autotopia LA", "UCbvnFQK524Y7PXx3ceWCTQQ"],
    ["CarAudioFabrication", "CarAudioFabrication", "UC4FiN46mPTtkJxzRXJY21lQ"],
    ["Jim's Automotive Machine Shop, Inc.", "Jim's Automotive Machine Shop, Inc.", "UCN0rAGKAOHjPLCVwvKPLX9w"],
    ["Detail Dane", "Detail Dane", "UCrlG-tX9zaqDVWmhmw_9oLA"],
    ["WeberAuto", "WeberAuto", "UCtr07mdKhsUwVJjL8Kw_q5A"],
    ["Matt Maran Motoring", "Matt Maran Motoring", "UCu3fngdIGYCQ-c7YG0e9FuQ"],
    ["StanceWorks", "StanceWorks", "UCDBaiG0BtHluun67BgXgPRg"],
    ["Streetside Classics", "Streetside Classics", "UCaQAag7l9iDEeFkoxWNP65w"],
    ["idriveaclassic", "idriveaclassic", "UCt1x4gQtDhy27uanKOtTRRQ"],
    ["UnderKarting", "UnderKarting", "UCnYOyhH7916Lgv32gwcEw9w"],
    ["Leo the Wildlife Ranger - Official Channel", "Leo the Wildlife Ranger - Official Channel", "UC97bMqA6HrUEw-yNqssyBrQ"],
    ["Lennon The Bunny", "Lennon The Bunny", "UCUSfEor0VihlL4fMt-VlLgQ"],
    ["Luckybud-Capybara", "Luckybud-Capybara", "UCMF14YUVR8en85L_TEnGumQ"],
    ["Macaque Wildlife", "Macaque Wildlife", "UCHQ2liuESDDLIDbzUJApPBg"],
    ["Cats Of San Bernardino", "Cats Of San Bernardino", "UCTL69SgzlKyU7wJDEW_75zg"],
    ["FriendlyRatForecast", "FriendlyRatForecast", "UC44WjHtWYAr3iVfD97ZFhjA"],
    ["Cross Timbers Ranch", "Cross Timbers Ranch", "UC03QCrWypJc8RzS1gryG2SQ"],
    ["Tropical Aviary Birds - Torben Dehlholm", "Tropical Aviary Birds - Torben Dehlholm", "UCrlzDquwVZ3kS08osnr5fUg"],
    ["Cesar Creates", "Cesar Creates", "UC9k9sZp8fWh60Woyp6QgE7g"],
    ["Lochnessofficial", "Lochnessofficial", "UCew_1_4m3m46KjIhiXjqGAQ"],
    ["OCEARCH", "OCEARCH", "UC7gWad38COAkXjkxG0411Uw"],
    ["Joseph's Machines", "Joseph's Machines", "UCbNvfx3rYYxEopnRGxfu53Q"],
    ["Go Marble Run Go", "Go Marble Run Go", "UCR8MQxYGga8fQebJqBGbosg"],
    ["OLD SMITH", "OLD SMITH", "UCpayc96MeRhSV4lCd2UTU8Q"],
    ["Bluebiscuits", "Bluebiscuits", "UCGz8UsnQO9C2xz_ZlsxAMRQ"],
    ["Blossom Crochet", "Blossom Crochet", "UCPHUmrE_GFgCEmX3xXBzy8g"],
    ["Ishal CNC wood art", "Ishal CNC wood art", "UC7TnwsHSchD3mXGoYyVQBbg"],
    ["Saurabh Rajput", "Saurabh Rajput", "UCoBFlVdEjjRt2Jtz0zQgDsA"],
    ["TCDDIY", "TCDDIY", "UC0Ecc319FKu9rf6mkBIT1TA"],
    ["Ripa Embroidery", "Ripa Embroidery", "UCa3Fyth7-XDI359oTtMZNHQ"],
    ["Succulents Box", "Succulents Box", "UCs5IK7R0dEAbQWfmStaveCA"],
    ["Sara Taylor", "Sara Taylor", "UC3oA1V-Hq5oL3KVOemZVZ8w"],
    ["TheBurntPeanut", "TheBurntPeanut", "UCMNEVbszv8ZyvSXoTn3yhpQ"],
    ["Quiff", "Quiff", "UCtlERgjrNA5Fgr5yQQmmn3w"],
    ["Reff", "Reff", "UCTNG2PWTAHhWJg1sCSZeI0A"],
    ["GrammaCrackers", "GrammaCrackers", "UC5v-dcJYwe8rRQnDp49tR9g"],
    ["SocksApollo", "SocksApollo", "UC3dmhYwTNXuLCH_R682r9tQ"],
    ["Bog", "Bog", "UCZXW8E1__d5tZb-wLFOt8TQ"],
    ["Baconnwaffles0", "Baconnwaffles0", "UCK_nHZxJACgT-HvA_0MX5xg"],
    ["SunnySev", "SunnySev", "UC0pLfKSdPxb2PUIur5OJJVA"],
    ["Mechitect", "Mechitect", "UCLD-ejCg8uNn0RB3Dlgddkw"],
    ["TinyCraft", "TinyCraft", "UCNnG85CYg2DyeTrtXn5Ov8Q"],
    ["BluJay | Minecraft", "BluJay | Minecraft", "UCt_21sH4L0R4QGbp9NZNNMg"],
    ["Slushy Noobz", "Slushy Noobz", "UC5ig0ubThGbS1sVlexAQySw"],
    ["Jay3", "Jay3", "UCoKKe0XN5Zc1lSTi1_utNOw"],
    ["Lazy Mattman", "Lazy Mattman", "UCGkEZAV34aWfgKqawCVgjbA"],
    ["Rarran", "Rarran", "UCrWJQayN_0HTwgxsuqYMVIA"],
    ["Noah Caldwell-Gervais", "Noah Caldwell-Gervais", "UC5CYeHPLer3lbEhgonvbbAA"],
    ["Waz", "Waz", "UC3vgJddFujv5ilsjyDBjDyA"],
    ["Incublox", "Incublox", "UCO8eCOmQ7qcpT7aZJ8mSAog"],
    ["Diaphone", "Diaphone", "UC-YRLnasKadUG33nyWL4pTA"],
    ["sniss", "sniss", "UC52TIYLWZJmFka4GRobmOrw"],
    ["JapaneseExport", "JapaneseExport", "UCYZwLfdwKJjIm_JFYCEWULw"],
    ["Szang", "Szang", "UCoUJ4zwPfUwmbAtnthL8urA"],
    ["YBS Youngbloods", "YBS Youngbloods", "UCSnwORddxZG1SyB8lSxWQGg"],
    ["Magnus Midtbø", "Magnus Midtbø", "UC_gSotrFVZ_PiAxo3fTQVuQ"],
    ["Bertram - Craft and Wilderness", "Bertram - Craft and Wilderness", "UCO_augYhnO7tF-d4JbSXFuQ"],
    ["thruhikers", "thruhikers", "UCr42E8wfWx1H9RMw8g7Lg_A"],
    ["Bjorn Brenton", "Bjorn Brenton", "UC_fLZmGGQHt5dqX8429qO0w"],
    ["TRIP THE WILD", "TRIP THE WILD", "UC4sGD824gvBseFCMOfqK5mA"],
    ["Karakum Outdoors", "Karakum Outdoors", "UC5lsLYgacl1dnZViTm6EsIA"],
    ["Girl Outdoors", "Girl Outdoors", "UCJUsryI3i0T9KNTQxRJHuRg"],
    ["Sailing Yabá", "Sailing Yabá", "UCZZqIBsio39LUGeT-qQq1MQ"],
    ["£1 Boat", "£1 Boat", "UCyQmmdJ5vat8NWPi4tSYKQQ"],
    ["Bushcraft Campfire", "Bushcraft Campfire", "UCVepMd6CiO8eUQsjyY1gZpw"],
    ["Ali Siddiq", "Ali Siddiq", "UCp1m5biWDhP6ogRCpD-qKpw"],
    ["Trey Kennedy", "Trey Kennedy", "UCP7LUz8TKiOARTD8LdrVgXQ"],
    ["Julie Nolke", "Julie Nolke", "UCy0Pr5u-MwGXXzp_GDd4m_g"],
    ["Rene Vaca", "Rene Vaca", "UCoUyntb3c9fzpArszdgs4Tg"],
    ["Ryan Long", "Ryan Long", "UCzKFvBRI6VT3jYJq6a820nA"],
    ["Caroline Easom", "Caroline Easom", "UCnrl_NbcPvJxXVWWLdTrqDQ"],
    ["Leanne Morgan Comedy", "Leanne Morgan Comedy", "UCA6007KWe65I1F6dY0tYnKA"],
    ["BenBankasComedy", "BenBankasComedy", "UC2O0u4qk8pF5fjs94kN1CUQ"],
    ["Jeremiah Watkins", "Jeremiah Watkins", "UC_7_bEFNqP6woYW8wkiJ1gg"],
    ["Reuben Solo", "Reuben Solo", "UCV7yW1tSECOrWf6TbCbrUrA"],
    ["He Huang Comedy", "He Huang Comedy", "UCgOV8YtoJ7zNrMda9ILldmw"],
    ["Miniminuteman", "Miniminuteman", "UC-SrCCzkGq0wmSAuRs7EBFg"],
    ["UnchartedX", "UnchartedX", "UC2Stn8atEra7SMdPWyQoSLA"],
    ["Electron Impressions", "Electron Impressions", "UC9veLGugGBoUHRvL2T9RUYA"],
    ["The Tarnished Archaeologist", "The Tarnished Archaeologist", "UCcIpxEgQbZSJNe20jbyKJFQ"],
    ["Calm Space", "Calm Space", "UCXyJmt3PKv0fbsU9DtcreEw"],
    ["June First", "June First", "UCGEZlX4V82wv7_Z2LsXtjPA"],
    ["M For Microbiology", "M For Microbiology", "UCiMb-r3zqoPPAv3Ai4sPOpQ"],
    ["Sleepy Physicist", "Sleepy Physicist", "UCxNvQ6PALSD9Y2nbTN55nDw"],
    ["Chemistry in a Nutshell", "Chemistry in a Nutshell", "UCXPqF6wEXTcFtml-mF7_J9w"],
    ["Minity Maths", "Minity Maths", "UCipj0YO3Ryj5NNCLjPFZBww"],
    ["Math Beast", "Math Beast", "UCw9sJjJgxy-zQOwWMMMNpHw"],
    ["PC Security Channel", "PC Security Channel", "UCKGe7fZ_S788Jaspxg-_5Sg"],
    ["AI Researcher & Robotics Developer Frank Fu", "AI Researcher & Robotics Developer Frank Fu", "UCfEF_6WmFdjvg7-OAGKmWUw"],
    ["Hussein Nasser", "Hussein Nasser", "UC_ML5xP23TOWKUcc-oAE_Eg"],
    ["simon42", "simon42", "UCiU--5PKQOMdfMTG7dTKc7g"],
    ["PBKreviews", "PBKreviews", "UC20o1OUWGrixnCEE1gQ9clg"],
    ["DistroTube", "DistroTube", "UCVls1GmFKf6WlTraIb_IaJg"],
    ["Phil’s Lab", "Phil’s Lab", "UCVryWqJ4cSlbTSETBHpBUWw"],
    ["Matt Brown", "Matt Brown", "UC3VDCeZYZH7mCihtMVHqppw"],
    ["Geek Repair Hub", "Geek Repair Hub", "UC5Tt3nl4H_NYJ0MV6ge4vNA"],
    ["Rui Santos", "Rui Santos", "UChA8nfOtQEsLq3Y7nLO_aKQ"],
    ["That Project", "That Project", "UCRr2LnXXXuHn4z0rBvpfG7w"],
    ["Dustin Williams", "Dustin Williams", "UCDYtWlIRioPg8nmsORoVMHQ"],
    ["CT", "CT", "UC_93TP8BjmPY335vWgttFMg"],
    ["Matt Ross", "Matt Ross", "UCsNoFXF8opubBojh6_cGnLA"],
    ["Rex H", "Rex H", "UCg6w5FCPoHB_VIuN9P-9VvQ"],
    ["Nick Murray", "Nick Murray", "UCdSlBNDX97hIeOxWVacg9FQ"],
    ["Classic VW Bugs", "Classic VW Bugs", "UCvnAxi1jREKbM9YpSXzYijQ"],
    ["reechpotato", "reechpotato", "UCDEbv-J0_737vvRDTQUCQ9A"],
    ["Ross Reviews", "Ross Reviews", "UCrsrjmBoZU3PXFHY87Jd6NQ"],
    ["Aidan Templin", "Aidan Templin", "UC5JKUMU9UDHOdIpFcx_7TPg"],
    ["Anna on Roads", "Anna on Roads", "UCmXJhzra29Ajhp_rWFOR47g"],
    ["Max & Caity Build Cars", "Max & Caity Build Cars", "UCGA4MhHBZp-uX0vOxgOve4Q"],
    ["Fishing Freaks", "Fishing Freaks", "UCVUojO3yGdMx1O3NOtjZX1A"],
    ["Jongli Ornof", "Jongli Ornof", "UCIYsCFhJQn7t5Y_86NFKAkw"],
    ["Olivia Kapinos", "Olivia Kapinos", "UCSwvplpACOAn9T0TGzFXQaQ"],
    ["Predatory Fins", "Predatory Fins", "UCiHKpi0fbgYIZ18hHg9hSWg"],
    ["Tye-Dyed Iguana", "Tye-Dyed Iguana", "UCoTbKFbjSfLm0pMWFgw70Gg"],
    ["Saskia from Los Angeles Guinea Pig Rescue", "Saskia from Los Angeles Guinea Pig Rescue", "UCnY3dhKVuHUr4yOqpNSpoOw"],
    ["Scotty's Animals", "Scotty's Animals", "UCrHJ7wDhCulk098AkuEowKg"],
    ["ShrimplyTheBest", "ShrimplyTheBest", "UCZcqqwdo_6sePk9Zx2Y3uHg"],
    ["Bougie Beardies", "Bougie Beardies", "UCbE4OoAKbtDkuoMgPKrNQ2w"],
    ["CJ'S AQUARIUMS", "CJ'S AQUARIUMS", "UCJk-fASKh33tB4O7kVjcmxA"],
    ["All About Budgies", "All About Budgies", "UCN746-Xj6F1-hRrfo0RVQaw"],
    ["Dong ASMR", "Dong ASMR", "UCRB4EDyK-BIwIVhdSJbwQRA"],
    ["PiranhaaPlantPuppet", "PiranhaaPlantPuppet", "UCroHpsyeQS96hOlwKGyK1AA"],
    ["Happy Sand Art", "Happy Sand Art", "UCnivVj1Iqhgl1Mos5xnvcgA"],
    ["David Adamsen", "David Adamsen", "UCn8GnvHUmZq-Ik7hdpkfdcg"],
    ["Hand Embroidery & Crafts", "Hand Embroidery & Crafts", "UCAadfQEFGVzp86PT4occcFg"],
    ["kota scale model", "kota scale model", "UCZCKxY9MmAEXxYjQ-9qNW-g"],
    ["Vlad Carving", "Vlad Carving", "UCnjy3EMZylmR63jxGMyxEcA"],
    ["David Bull", "David Bull", "UCKSrgKjevPmNZxCAyTZP5cQ"],
    ["Ryan Jewelry", "Ryan Jewelry", "UCyHpX4E6gDbk37-9mGwjl1A"],
    ["Macramé Now", "Macramé Now", "UCBNEU8wuUnzNuvxLlucFXhw"],
    ["Koala Soap", "Koala Soap", "UCNDIwMJ_Cr7gFZxp5E0DQZA"],
    ["Squiddo", "Squiddo", "UCsS3G0h8Z9WOSD6ubFyelnA"],
    ["Risible Twins", "Risible Twins", "UC4boCfffRCv06xxYDnuJBRw"],
    ["HellCastle & Tylerrrr", "HellCastle & Tylerrrr", "UC2GO6UL1OEC0Lk35bhMtNRQ"],
    ["Zediaph", "Zediaph", "UC7ZAIefDe6JkML1sVVgAsgA"],
    ["Prowl8413", "Prowl8413", "UCDwf8p-dgCEQ4DxZxezg54A"],
    ["CutyCubes", "CutyCubes", "UCWIGYZMmIr5UPrBPgIYHc2g"],
    ["Raekon", "Raekon", "UCFtvlHMomUWIU45vB6fbSsg"],
    ["moretingz", "moretingz", "UCc3X3paKH1KtncbPajMlqzg"],
    ["TheySix", "TheySix", "UCC5uOtbEkDGgC29HRNu5Sxw"],
    ["AdieCraft", "AdieCraft", "UCRZ-dNXWIBltSYYyVLh491w"],
    ["Klifenn", "Klifenn", "UCS3bSi5tOQkj01zEiOmYRgA"],
    ["TheRelaxingEnd", "TheRelaxingEnd", "UCWVuy4NPohItH9-Gr7e8wqw"],
    ["Tolarian Community College", "Tolarian Community College", "UC7-hR5EfgpM6oHfiGDkxfMA"],
    ["My name is Byf", "My name is Byf", "UCQZFAQPTQtrFrTu6Hb4vwsw"],
    ["cozy cyber", "cozy cyber", "UCKf22lP04KAEQzb_ZMwlV6Q"],
    ["Jacob R", "Jacob R", "UCf-z09Umbl8I21CwMpTLoyQ"],
    ["Gaming Harry", "Gaming Harry", "UC2SVI9I1L9Z79YbDgZqGIpw"],
    ["Miss Chalice", "Miss Chalice", "UCY3Q74Y-FE8XZUBaNuaWJLw"],
    ["Party Crashers", "Party Crashers", "UCV6UqWpQfo9bsQ7nRynpmKw"],
    ["Balatro University", "Balatro University", "UCpAwXXH3rPmSIlWYwIOwlEA"],
    ["Josh's Gaming Garden", "Josh's Gaming Garden", "UCmt014_Ca2EZmlVaqA7n9ig"],
    ["Bitz", "Bitz", "UCLa4kFhK3uSTB3xegO6ny6A"],
    ["Mav", "Mav", "UCL_BZpt0J9Kqwy6YPWr30ow"],
    ["Nick Fry", "Nick Fry", "UCmiSIMW0lgfcMMcKvYOdklQ"],
    ["B2B Castaways (Strick and Fran)", "B2B Castaways (Strick and Fran)", "UCf-_9_EaqHr0AKYwYgJxoyQ"],
    ["Botanik Bushcraft Survival", "Botanik Bushcraft Survival", "UCn1Phyl0KQc3fa6TZBZXkFg"],
    ["Victoria Outside", "Victoria Outside", "UCrEqef7OdmLlEyT88c1h33g"],
    ["Off Grid Island", "Off Grid Island", "UCGo3tMG-PZuftMWSI3phvEw"],
    ["Wildcrafted Veronika", "Wildcrafted Veronika", "UC2YenozOQfOUayPoYSELqqg"],
    ["Be The Captain", "Be The Captain", "UCwVBc3YzxbJjTJVrlL77MrQ"],
    ["Elusive Catch", "Elusive Catch", "UC1HiE5udztI4NrWkfmPlX_Q"],
    ["Tristan Ridley", "Tristan Ridley", "UCsH6xKAJyqKF2Ox0bXJrUaA"],
    ["Michael Bushcraft and Outdoors", "Michael Bushcraft and Outdoors", "UCIXanIFe00XjJUksQAXn-Hw"],
    ["Matt & Justus", "Matt & Justus", "UC8dVW9u_aNeGVl1WQnNh6yg"],
    ["steveioe", "steveioe", "UC9MU35bTvG9t06yf70hcGqQ"],
    ["Jimmy O Yang", "Jimmy O Yang", "UCi2rNogXeswPLmcHxl7tHPA"],
    ["Mike and Joelle", "Mike and Joelle", "UCnhkZh8CL7mhO83g_325JsA"],
    ["Ralph Barbosa", "Ralph Barbosa", "UCig7yLclHXS2L2tRueSB5Xw"],
    ["Ahren Belisle Comedy", "Ahren Belisle Comedy", "UCZeedM8IVH_HjjflbU3-Yxg"],
    ["Bored Teachers", "Bored Teachers", "UCQBJsCjbtlyTZos8U1wqzgw"],
    ["Michael Jr.", "Michael Jr.", "UCkcoohlQIfSYApmswWHD3kQ"],
    ["Geoffrey Asmus", "Geoffrey Asmus", "UC1f8YX3CC1sIl_dncQPp8QA"],
    ["Nazeem Hussain", "Nazeem Hussain", "UCtJrDzjU-gkcQOLRmYqN5PA"],
    ["Atul Sharma", "Atul Sharma", "UCxQjN9xyRLNxd1QQV0fnXgA"],
    ["Miwu Science", "Miwu Science", "UCERpfFL1aRqsrJhmKkGAEPA"],
    ["How To Cook That", "How To Cook That", "UCsP7Bpw36J666Fct5M8u-ZA"],
    ["Forrest Galante", "Forrest Galante", "UC7E9XYQ8hbV54ZDuOKYYxmA"],
    ["ZOE", "ZOE", "UCa09am-cOsC-FSgr_nLkFFA"],
    ["Progress - Science Documentaries", "Progress - Science Documentaries", "UCsvOKiFRXrG1AvfSo2RUZKQ"],
    ["Wild Weather", "Wild Weather", "UCg82Mk_bTfGbFqxFY_CENVA"],
    ["SHARK BYTES", "SHARK BYTES", "UC4O9LhULkvWqrek88tB52Yg"],
    ["MicroChem's Experiments", "MicroChem's Experiments", "UCqWurvi6r3g9YHXzOw4UNzg"],
    ["Spacedust", "Spacedust", "UCuPkgKp2-9zMuVIr-eAFjyw"],
    ["Classic Aerospace History", "Classic Aerospace History", "UC4ri3-k8e2rme3PZcEaBgwQ"],
    ["Golden Science", "Golden Science", "UCvSfSmJAeDm2Hmz3b-98XyQ"],
    ["Salem Techsperts", "Salem Techsperts", "UCClfFsWcT3N2I7VTXXyt84A"],
    ["Black Beard Projects", "Black Beard Projects", "UC8q2GgxOUS_Dzd5KIYeJQIw"],
    ["Evan and Katelyn", "Evan and Katelyn", "UCUuMYw2l2UeWyTGYixYfRCA"],
    ["Uncle Jessy", "Uncle Jessy", "UC8i8e7likh-EYMq1bZ0ttHw"],
    ["Made with Layers (Thomas Sanladerer)", "Made with Layers (Thomas Sanladerer)", "UCb8Rde3uRL1ohROUVg46h1A"],
    ["Adi 4 u", "Adi 4 u", "UC8w2DN9jurGyj5sutscVs-A"],
    ["Blondihacks", "Blondihacks", "UC7Jf7t6BL4e74O53dL6arSw"],
    ["Veronica Explains", "Veronica Explains", "UCMiyV_Ib77XLpzHPQH_q0qQ"],
    ["Tsoding", "Tsoding", "UCEbYhDd6c6vngsF5PQpFVWg"],
    ["RETRO Hardware", "RETRO Hardware", "UC-ErgHYY0_Yjhjz2MN1E1lg"],
    ["Winky's Workshop", "Winky's Workshop", "UCf4EaCarZUA0IrfQnYhnekA"],
    ["Grind Hard Plumbing Co", "Grind Hard Plumbing Co", "UCivi_f1nniBzEOfKhRoN12Q"],
    ["The Hamilton Collection", "The Hamilton Collection", "UCQTQ6k4yQnWb2ZS__62vMhw"],
    ["JackUltraMotive", "JackUltraMotive", "UC8K5GixLedebI8QGFEgtPKA"],
    ["Chris Harris on Cars", "Chris Harris on Cars", "UC8AMAhCRmep7VJKe1sxvHFg"],
    ["Restore It", "Restore It", "UCYSAWDQnoz0uIBRYlophvNw"],
    ["Budget Buildz", "Budget Buildz", "UCIx49Pjfne_qtaKcOCmidOg"],
    ["Home Built By Jeff", "Home Built By Jeff", "UCk_vb_SJctymCkwnF6sAwDg"],
    ["Mortske Repair", "Mortske Repair", "UCsrumG5BYDcT8sQccLCSL4Q"],
    ["Classic Truck Rescue", "Classic Truck Rescue", "UC7Tjmf78aXyEdwfnqfpGd2g"],
    ["Rat Rods for Africa", "Rat Rods for Africa", "UCyYLD5z0nI7WcHo-YAfl7zA"],
    ["Damien Maguire", "Damien Maguire", "UC8sR7IAMOHKV-S_oz3JH3qw"],
    ["Leafy Street", "Leafy Street", "UCFBOYHkJJC-o8HHXRT9AQMg"],
    ["Finatic", "Finatic", "UCWSc1BIBt9peSNVljpo9Syw"],
    ["Poppy the Prairie Dog", "Poppy the Prairie Dog", "UC3qOks_e2I7e8W7Ru6rG5Fg"],
    ["Nur Hasan Nahid", "Nur Hasan Nahid", "UCipDTLR8y9s-BhOsgvGhwbQ"],
    ["kyreptilezoo", "kyreptilezoo", "UCIvPJhUJxbMNHDsBuQ29VgA"],
    ["Ohio Fish Rescue", "Ohio Fish Rescue", "UCKkQU6Nl2dBSRj5B2b3B3wA"],
    ["MyBackyardBirding", "MyBackyardBirding", "UCcNyzOCKvyMBaA4iQVgO9EQ"],
    ["Maine Coon Adventures", "Maine Coon Adventures", "UC704WGuYcHfbqZ5qPeH_Bsw"],
    ["Stewart Wood", "Stewart Wood", "UC1WO8hZv8OqLILMcXYY12iw"],
    ["Aquariums with Lefty", "Aquariums with Lefty", "UCWQEvhI-vzMMNbPr6wI2Leg"],
    ["Royal Sphynx", "Royal Sphynx", "UCfwL8At4n20ORMXJvIPTr4g"],
    ["My Art", "My Art", "UCyV_r9DymhshtqlCiGjVNDA"],
    ["Boxlapse", "Boxlapse", "UCiL9l2J57t5OG2aZ0huswZw"],
    ["bigstackD Casting", "bigstackD Casting", "UCfNQkKS2AkN_BX36MdvY70Q"],
    ["Red Dead Restoration", "Red Dead Restoration", "UCci1MUB7x7yRkwgqIFpD7WA"],
    ["Dido ASMR", "Dido ASMR", "UCyoTDnXaBFX4KOG9KyvdPFw"],
    ["AT Restoration", "AT Restoration", "UCmhIMXOlLIscVcWW9gYybpw"],
    ["Paint in Acrylic", "Paint in Acrylic", "UC4H94seTp3zvVBGgt1q_fBA"],
    ["Hand Cleaning Rugs", "Hand Cleaning Rugs", "UCoNy5QIRa8MQS7cywNzTfVg"],
    ["C Spinner Watch Restorations", "C Spinner Watch Restorations", "UCgauBHVjmcc-irYUbp0wYfw"],
    ["maimai kaito", "maimai kaito", "UCMwKOBr8A7DJiI1B8iggrXQ"],
    ["Penny Crafts DIY", "Penny Crafts DIY", "UCNfYjU6Dsrq8gAtSnw_VhZg"]
  ];
  const creatorCatalog = CREATOR_CATALOG.map((row) => ({ label: row[0], creator: row[1], channelId: row[2], search: (row[0] + ' ' + row[1]).toLowerCase() }));

  const form = $('entSearchForm');
  const input = $('entSearchInput');
  const searchPanel = $('entSearchPanel');
  const pickedChips = $('entPickedChips');
  const searchBtn = $('entSearchBtn');
  const resultsSection = $('entResults');
  const resultsTitle = $('entResultsTitle');
  const resultsGrid = $('entResultsGrid');
  const loadMoreBtn = $('entLoadMore');
  const moreMsg = $('entMoreMsg');
  const statusEl = $('entSearchStatus');
  const clearBtn = $('entClear');
  const homeSection = $('entHome');
  const suggestedGrid = $('entPopularGrid');
  const suggestedStatus = $('entPopularStatus');
  const curatedGrid = $('entCuratedGrid');
  const nowSection = $('entNowPlaying');
  const nowPlayer = $('entNowPlayer');
  const resumeToast = $('entResume');
  const resumeRestart = $('entResumeRestart');
  const nowKicker = $('entNowKicker');
  const nowTitle = $('entFeaturedTitle');
  const nowMeta = $('entNowMeta');
  const nowDesc = $('entNowDesc');
  const nowLink = $('entNowLink');
  const watchSection = $('entWatch');
  const upNextList = $('entUpNext');
  const upNextEmpty = $('entUpNextEmpty');
  const nowViews = $('entNowViews');
  const nowDescMeta = $('entNowDescMeta');
  const watchAvatar = $('entWatchAvatar');
  const watchSub = $('entWatchSub');
  const watchFav = $('entWatchFav');
  const watchShare = $('entWatchShare');
  const watchSave = $('entWatchSave');
  const watchSaveIcon = $('entWatchSaveIcon');
  const watchSaveLabel = $('entWatchSaveLabel');
  const watchLaterSection = $('entWatchLater');
  const watchLaterGrid = $('entWatchLaterGrid');
  const watchLaterEmpty = $('entWatchLaterEmpty');
  const watchLaterCount = $('entWatchLaterCount');
  const watchLaterStatus = $('entWatchLaterStatus');
  const sideWatchLater = $('entSideWatchLater');
  const sideWatchLaterCount = $('entSideWatchLaterCount');
  const settingsSection = $('entSettings');
  const settingsOpenBtn = $('entSettingsOpen');
  const sideSettings = $('entSideSettings');
  const autoplayTop = $('entAutoplayTop');
  const menuBtn = $('entMenuBtn');
  const sideScrim = $('entSideScrim');
  const sideHome = $('entSideHome');
  const sideSubs = $('entSideSubs');
  const sideSubsEmpty = $('entSideSubsEmpty');
  const hideShortsChip = $('entHideShortsChip');
  const hideShortsSide = $('entHideShortsSide');
  const readToggleSide = $('entReadToggleSide');
  const searchOpenBtn = $('entSearchOpen');
  const micBtn = $('entMicBtn');
  const logoLink = $('entLogo');
  const hub = document.querySelector('.ent-hub');
  if (document.body) document.body.classList.add('ent-yt-body');
  if (hub && hub.closest) {
    const pageWrap = hub.closest('.Page');
    if (pageWrap) pageWrap.classList.add('ent-hub-page');
  }
  // The theme has :has() rules on .Page and .Page-content. With tens of thousands
  // of video cards they make each status text change recalc the whole page.
  // They do not apply to this page, so switch them off here.
  Array.from(document.styleSheets).forEach((sheet) => {
    let rules = null;
    try { rules = sheet.cssRules; } catch (error) { return; }
    if (!rules) return;
    Array.from(rules).forEach((rule) => {
      const sel = rule.selectorText || '';
      if (sel.indexOf(':has(') < 0) return;
      if (!/^\.(Page|Page-content|Article-content|Entry-content)(:has\(|\s|\.)/.test(sel)) return;
      try { rule.selectorText = sel.replace(/:has\([^()]*\)/g, '.ent-has-off'); } catch (error) {}
    });
  });
  const playerWrap = $('entPlayerWrap');
  const facade = $('entFacade');
  const ctlBack = $('entBack');
  const ctlPlay = $('entPlay');
  const ctlForward = $('entForward');
  const ctlMute = $('entMute');
  const ctlCaptions = $('entCaptions');
  const ctlFullscreen = $('entFullscreen');
  const ctlAutoplay = $('entAutoplay');
  const miniHit = $('entMiniHit');
  const miniBack = $('entMiniBack');
  const miniTitle = $('entMiniTitle');
  const miniPlay = $('entMiniPlay');
  const miniClose = $('entMiniClose');
  const shuffleStop = $('entShuffleStop');
  const autoplayToast = $('entAutoplayToast');
  const autoplayText = $('entAutoplayText');
  const autoplayCancel = $('entAutoplayCancel');
  const playerStatus = $('entPlayerStatus');
  const readToggle = $('entReadToggle');
  const suggestSection = $('entSuggest');
  const suggestList = $('entSuggestList');
  const suggestNote = $('entSuggestNote');
  const suggestClearBtn = $('entSuggestClear');
  const suggestPromptEl = $('entSuggestPrompt');
  const suggestPromptText = $('entSuggestPromptText');
  const suggestConfirmBtn = $('entSuggestConfirm');
  const suggestCancelBtn = $('entSuggestCancel');
  const suggestUndoBtn = $('entSuggestUndo');
  const suggestStatus = $('entSuggestStatus');
  const recentSection = $('entRecent');
  const recentTitle = $('entRecentTitle');
  const recentStatus = $('entRecentStatus');
  const recentList = $('entRecentList');
  const justSection = $('entJust');
  const justList = $('entJustList');
  const justStatus = $('entJustStatus');
  const justMore = $('entJustMore');
  const justBody = $('entJustBody');
  const justToggle = $('entJustToggle');
  const continueSection = $('entContinue');
  const continueList = $('entContinueList');
  const continueStatus = $('entContinueStatus');
  const newLine = $('entNewLine');

  const READ_KEY = 'entReadableText';
  const WATCH_KEY = 'entWatchedVideos';
  const WATCH_MAX = 40;
  const PROGRESS_KEY = 'entVideoProgressV1';
  const PROGRESS_MAX = 300;
  const PROGRESS_MIN = 2;
  const PROGRESS_END = 30;
  const PROGRESS_END_PART = 0.05;
  const PROGRESS_TICK = 5000;
  const RESUME_NOTICE_MS = 12000;
  const VISIT_KEY = 'entLastVisitV1';
  const AUTOPLAY_KEY = 'entAutoplayNextV1';
  const AUTOPLAY_DELAY = 5000;
  const HIDE_SHORTS_KEY = 'entHideShortsV1';
  const VIDEO_MUTE_KEY = 'entVideoMutedV1';
  const KEEP_FULLSCREEN_KEY = 'entKeepFullscreenV1';
  const CAPTIONS_KEY = 'entCaptionsPrefV1';
  const MINI_KEY = 'entMiniPlayerV1';
  const RESUME_KEY = 'entResumePlaybackV1';
  const SMALL_THUMBS_KEY = 'entSmallThumbsV1';
  const LAZY_THUMBS_KEY = 'entLazyThumbsV1';
  const SHORT_FILTER_KEY = 'entShortFilterV1';
  const HIDE_SHORT_CREATORS_KEY = 'entHideShortCreatorsV1';
  const SHUFFLE_CREATOR_KEY = 'entShuffleCreatorV1';
  const GATE_KEY = 'entUnlockedV1';
  const SHORTS_LIMIT = 65;
  const UP_NEXT_MAX = 24;
  const SUGGEST_MAX = 10;
  const RECENT_KEY = 'entRecentVideosV1';
  const RECENT_TTL = 30 * 60 * 1000;
  const RECENT_MAX = 15;
  const RECENT_RENDER_BATCH = 24;
  const JUST_BATCH = 12;
  const RECENT_WORKERS = 5;
  const RECENT_TIMEOUT = 5000;
  const RECENT_GRACE = 9000;
  const RECENT_MAX_FAILS = 8;
  const RECENT_SEARCH_BUDGET = 15000;
  const RECENT_TOTALS_KEY = 'entRecentTotalsV1';
  const RECENT_KNOWN_TOTALS = {
    'UC-lHJZR3Gqxm24_Vd_AJ5Yw': 4574,
    'UC0DZmkupLYwc0yDsfocLh0A': 6673,
    'UC20jNzrpIYyT2ZUrtVaBkbA': 46,
    'UC4-79UOlP48-QNGgCko5p2g': 45,
    'UC56D-IHcUvLVFTX_8NpQMXg': 557,
    'UC5gxP-2QqIh_09djvlm9Xcg': 61,
    'UC5p_l5ZeB_wGjO_yDXwiqvw': 480,
    'UC8pOnl4XYXcKfZ_aWBO0o_A': 434,
    'UCAW-NpUFkMyCNrvRSSGIvDQ': 1935,
    'UCBJycsmduvYEL83R_U4JriQ': 1722,
    'UCC-RHF_77zQdKcA75hr5oTQ': 1839,
    'UCDogdKl7t7NHzQ95aEwkdMw': 477,
    'UCEYLdM2bdhmw-TS3c0TjFNw': 584,
    'UCG8rbF3g2AMX70yOd8vqIZg': 784,
    'UCGRryxFxjXbVAtBPE9EbyMg': 1322,
    'UCGfakVNyDRDqzFy5F7Hl88A': 699,
    'UCGmnsW623G1r-Chmo5RB4Yw': 1416,
    'UCHnyfMqiRRG1u-2MsSQLbXA': 456,
    'UCIPPMRA040LQr5QPyJEbmXA': 187,
    'UCJZam2u1G0syq3kyqrCXrNw': 1077,
    'UCJplp5SjeGSdVdwsfb9Q7lQ': 991,
    'UCMiJRAwDNSNzuYeN2uWa0pA': 1687,
    'UCPuEAY09CtdTzFNWuqVZgDw': 462,
    'UCQIUhhcmXsu6cN6n3y9-Pww': 1225,
    'UCRijo3ddMTht_IHyNSNXpNQ': 387,
    'UCS5Oz6CHmeoF7vSad0qqXfw': 3648,
    'UCS9nS3wUIPqPIDKwTDuXLVg': 212,
    'UCTkXRDQl0luXxVQrRQvWS6w': 158,
    'UCUaT_39o1x6qWjz7K2pWcgw': 229,
    'UCWsDFcIhY2DBi3GB5uykGXA': 470,
    'UCX6OQ3DkcsbYNE6H8uQQuVA': 809,
    'UCXuqSBlHAE6Xw-yeJA0Tunw': 7269,
    'UCY1kMZp36IQSyNx_9h4mpCg': 135,
    'UCY4xpHkk6y-cBmdjWzwPANg': 357,
    'UCYC5gGiIWF2qyFtAD7ZKe0w': 7,
    'UCYtsL6yATRwf7XuvyIfx8Lw': 9,
    'UCYzPXprvl5Y-Sf0g4vX-m6g': 5279,
    'UC_hK9fOxyy_TM8FJGXIyG8Q': 1483,
    'UCbCmjCuTUZos6Inko4u57UQ': 1390,
    'UCbKWv2x9t6u8yZoB3KcPtnw': 161,
    'UCbp9MyKCTEww4CxEzc_Tp0Q': 317,
    'UCcgVECVN4OKV6DH1jLkqmcA': 1002,
    'UCdC0An4ZPNr_YiFiYoVbwaw': 938,
    'UCfw8x3VR-ElcaWW2Tg_jgSA': 1182,
    'UCh7EqOZt7EvO2osuKbIlpGg': 3779,
    'UChGJGhZ9SOOHvBB0Y4DOO_w': 3102,
    'UCk8GzjMOrta8yxDcKfylJYw': 1505,
    'UCke6I9N4KfC968-yRcd5YRg': 3794,
    'UCl_P0sCqxOdQpMwuajdXkRg': 852,
    'UCmh5gdwCx6lN7gEC20leNVA': 571,
    'UCnmGIkw-KdI0W5siakKPKog': 250,
    'UCo8bcnLyZH8tBIH9V1mLgqQ': 122,
    'UCoEmptob-eEGKk18c2VplJg': 289,
    'UCpB959t8iPrxQWj7G6n0ctQ': 3979,
    'UCpn_ODet9knMmEj5DB0_KnQ': 139,
    'UCq8DICunczvLuJJq414110A': 425,
    'UCrR-9qug_zHoiBBGTXGP2Hw': 121,
    'UCsXVk37bltHxD1rDPwtNM8Q': 258,
    'UCsooa4yRKGN_zEE8iknghZA': 2380,
    'UCvj3hNvwrEgTRkeut7_cBAQ': 108,
    'UCvlE5gTbOvjiolFlEm-c_Ow': 923,
    'UCwIWAbIeu0xI0ReKWOcw3eg': 874,
    'UCwVg9btOceLQuNCdoQk9CXg': 319,
    'UCxsk7hqE_CwZWGEJEkGanbA': 2877,
    'UCyps-v4WNjWDnYRKmZ4BUGw': 197,
    'UCzYfz8uibvnB7Yc1LjePi4g': 5434
  };
  const HISTORY_SOURCE = 'https://invidious.materialio.us';
  const HISTORY_READER = 'https://r.jina.ai/';
  const HISTORY_TIMEOUT = 12000;
  const HISTORY_WORKERS = 8;
  const HISTORY_MAX_FAILS = 6;
  const HISTORY_MAX_RATE_FAILS = 15;
  const HISTORY_PROXY_FAILS = 2;
  const HISTORY_PROXY_COOLDOWN = 30000;
  const HISTORY_PROXIES = [
    (api) => 'https://cors.tools/' + api,
    (api) => 'https://proxy.cors.dev/' + api,
    (api) => 'https://freeproxy.dev/' + api,
    (api) => 'https://corsproxy.uk/api/fetch?url=' + encodeURIComponent(api)
  ];
  const HISTORY_JINA_MAX = 60;
  const HISTORY_JINA_WINDOW = 61000;
  const HISTORY_JINA_GAP = 0;
  const HISTORY_JINA_COOLDOWN = 45000;
  const HISTORY_RETRY_MS = [3000, 6000, 12000, 20000, 30000];
  const RECENT_FEEDS = [
    { kind: 'piped', base: 'https://proxy.piped.private.coffee' },
    { kind: 'rss2json', base: 'https://api.rss2json.com/v1/api.json' },
    { kind: 'allorigins', base: 'https://api.allorigins.win/raw' },
    { kind: 'invidious', base: 'https://yt.chocolatemoo53.com' },
    { kind: 'invidious', base: 'https://invidious.f5.si' }
  ];
  const RECENT_ATOM = 'http://www.w3.org/2005/Atom';
  const RECENT_YT = 'http://www.youtube.com/xml/schemas/2015';
  const RECENT_MEDIA = 'http://search.yahoo.com/mrss/';
  const YT_API_TIMEOUT = 6000;
  const YT_PLAYER_WAIT = 8000;
  const YT_START_CHECK = 2500;
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent || '') ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const FEATURED_ID = 'iWWWyG5ZwG8';
  // Read the old visit time first, then save this visit. Badges on this page
  // stay based on the old time until the next visit.
  let lastVisitAt = 0;
  try {
    const savedVisit = Number(localStorage.getItem(VISIT_KEY));
    if (Number.isFinite(savedVisit) && savedVisit > 0) lastVisitAt = savedVisit;
  } catch (e) {}
  try { localStorage.setItem(VISIT_KEY, String(Date.now())); } catch (e) {}
  const newVideoIds = new Set();
  let newLineTimer = 0;
  let currentVideo = { id: FEATURED_ID, title: 'Car Thief Gets Instant Karma', author: 'Mark Rober' };
  let ytPlayer = null;
  let ytReady = false;
  let ytLoading = false;
  let ytFailed = false;
  let ytApiPromise = null;
  let ytFrame = null;
  let ytGen = 0;
  let ytPrepared = false;
  let playerStartedId = null;
  let playerStartAt = 0;
  let loadedVideoId = '';
  let pendingResume = null;
  let playerWanted = false;
  let ytStartOverlay = null;
  let ytStartTimer = 0;
  let focusPlayerOnReady = false;
  let wasFullscreen = false;
  let fallbackFs = false;
  let fsCheckTimer = 0;
  let fsSpacer = null;
  let fsSavedScroll = 0;
  let fsTouchOn = false;
  const fsHidden = [];
  let ytNativeFs = false;
  let autoplayFsMode = '';
  let keepFsMode = '';
  let keepFsNonce = 0;
  let keepFsTimer = 0;
  let keepFsBusy = false;
  let playing = false;
  let muted = false;
  try { muted = localStorage.getItem(VIDEO_MUTE_KEY) === '1'; } catch (e) {}
  let keepFullscreenOn = true;
  try { keepFullscreenOn = localStorage.getItem(KEEP_FULLSCREEN_KEY) !== '0'; } catch (e) {}
  let miniPlayerOn = true;
  try { miniPlayerOn = localStorage.getItem(MINI_KEY) !== '0'; } catch (e) {}
  let resumePlaybackOn = true;
  try { resumePlaybackOn = localStorage.getItem(RESUME_KEY) !== '0'; } catch (e) {}
  let smallThumbs = true;
  try { smallThumbs = localStorage.getItem(SMALL_THUMBS_KEY) !== '0'; } catch (e) {}
  let lazyThumbs = true;
  try { lazyThumbs = localStorage.getItem(LAZY_THUMBS_KEY) !== '0'; } catch (e) {}
  let shortFilterOn = true;
  try { shortFilterOn = localStorage.getItem(SHORT_FILTER_KEY) !== '0'; } catch (e) {}
  let hideShortCreators = true;
  try { hideShortCreators = localStorage.getItem(HIDE_SHORT_CREATORS_KEY) !== '0'; } catch (e) {}
  let shuffleCreator = '';
  try { shuffleCreator = localStorage.getItem(SHUFFLE_CREATOR_KEY) || ''; } catch (e) {}
  let volume = 100;
  let captionsPref = false;
  try { captionsPref = localStorage.getItem(CAPTIONS_KEY) === '1'; } catch (e) {}
  let captionsApplied = false;
  let captionsPending = false;
  let captionsAnnounce = false;
  let captionsTimer = 0;
  let announceTimer = 0;
  let frameTitleObserver = null;
  let watchedFrame = null;
  let ytReadyTimer = 0;
  let autoplayNext = true;
  try {
    const savedAutoplay = localStorage.getItem(AUTOPLAY_KEY);
    if (savedAutoplay === '0' || savedAutoplay === 'false') autoplayNext = false;
    else if (savedAutoplay === null) localStorage.setItem(AUTOPLAY_KEY, '1');
  } catch (e) {}
  let autoplayTimer = 0;
  let autoplayPending = null;
  let autoplayEndedId = '';
  let autoplayCancelledId = '';
  let autoplayNonce = 0;
  let miniActive = false;
  let miniWatchMode = false;
  let miniSpacer = null;
  let miniCheckRaf = 0;
  let miniSuppressUntil = 0;
  let shuffleState = null;
  let shufflePendingJob = null;
  let playOrigin = null;
  let hideShorts = false;
  try { hideShorts = localStorage.getItem(HIDE_SHORTS_KEY) === '1'; } catch (e) {}
  let upNextItems = [];
  let upNextTimer = 0;
  let suggestedLists = [];
  let suggestedLoaded = false;
  let suggestedLoading = false;
  let suggestedToken = 0;
  let suggestedPlan = '';
  let suggestedTimer = 0;

  const topicButtons = Array.from(document.querySelectorAll('.ent-hub .ent-chip'));

  let searchToken = 0;
  let searchState = null;
  let loadingMore = false;
  const FAV_KEY = 'entFavoriteChannels';
  const WATCH_LATER_KEY = 'entWatchLaterV1';
  const WATCH_LATER_MAX = 200;
  const favList = $('entFavList');
  const favEmpty = $('entFavEmpty');
  let favorites = loadFavorites();
  let watchLater = loadWatchLater();
  let pickedCreators = loadPickedCreators();
  let chosenCreators = loadChosenCreators();
  const listedVideos = new Map();
  const progressCards = new Map();
  const cardButtons = new Map();
  let progress = loadProgress();
  let progressTimer = 0;
  let resumeNoticeTimer = 0;
  let watchedVideos = loadWatched();
  let suggestPrompt = null;
  let lastClearedWatched = [];
  let suggestAnnounceTimer = 0;
  let recentCache = loadRecentCache();
  let recentTotals = loadRecentTotals();
  let recentVisible = false;
  let recentFeedIndex = 0;
  let recentStopped = false;
  let recentFallbackShown = false;
  let recentFallbackBlock = null;
  const recentControllers = new Set();
  const historyG = {
    jobs: [],
    active: new Set(),
    focus: null,
    openJob: null,
    prioritizeRecent: null,
    focusHoldUntil: 0,
    scrollIntentUntil: 0,
    intentBound: false,
    waiters: new Set(),
    scrollHandler: null,
    viewRaf: 0,
    started: false,
    finished: false,
    jinaTimes: [],
    jinaGate: Promise.resolve(),
    jinaNextAt: 0,
    jinaBlockedUntil: 0,
    proxies: HISTORY_PROXIES.map(() => ({ fails: 0, blockedUntil: 0 })),
    statusTimer: 0,
    lastStatusAt: 0,
    workers: 0
  };
  let recentGraceTimer = 0;
  let justVisible = false;
  let justShown = JUST_BATCH;
  const justCards = new Map();
  let continueVisible = false;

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
    const active = document.activeElement;
    const keepAuthor = active && active.classList && active.classList.contains('ent-fav') && suggestList && suggestList.contains(active)
      ? active.dataset.author
      : '';
    saveFavorites();
    syncFavButtons();
    renderFavorites();
    renderSuggestions();
    scheduleSuggestedUpdate();
    if (keepAuthor) {
      const again = Array.from(suggestList.querySelectorAll('.ent-fav')).find((button) => button.dataset.author === keepAuthor);
      if (again) again.focus({ preventScroll: true });
    }
  }

  function syncWatchFav() {
    if (!watchFav) return;
    const author = (currentVideo && currentVideo.author) || '';
    const hidden = !author || author === 'YouTube';
    watchFav.hidden = hidden;
    if (hidden) return;
    const on = isFavorite(author);
    watchFav.setAttribute('aria-pressed', on ? 'true' : 'false');
    watchFav.setAttribute('aria-label', on ? 'Remove ' + author + ' from favorites' : 'Favorite ' + author);
    watchFav.textContent = on ? '★ Favorited' : 'Favorite';
  }

  function syncFavButtons() {
    document.querySelectorAll('.ent-hub .ent-fav').forEach((button) => {
      const on = isFavorite(button.dataset.author);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.setAttribute('aria-label', (on ? 'Remove ' + button.dataset.author + ' from favorites' : 'Favorite ' + button.dataset.author));
      button.textContent = on ? '★' : '☆';
    });
    syncWatchFav();
  }

  const SAVE_ICON_UNSAVED = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 7v5.2l3.4 2"/></svg>';
  const SAVE_ICON_SAVED = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 5h2v6.4l4.1 2.5-1.1 1.8L11 15.2V7z"/></svg>';
  const SHUFFLE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>';

  function savedEntry(item, keepSavedAt) {
    const id = item.videoId || item.id || '';
    const length = Number(item.lengthSeconds);
    const views = Number(item.viewCount);
    const published = Number(item.publishedAt);
    const savedAt = Number(item.savedAt);
    const entry = {
      videoId: id,
      title: typeof item.title === 'string' && item.title.trim() ? item.title : 'Untitled video',
      author: typeof item.author === 'string' && item.author.trim() ? item.author : 'YouTube',
      thumb: typeof item.thumb === 'string' ? item.thumb : '',
      publishedText: typeof item.publishedText === 'string' ? item.publishedText : '',
      savedAt: keepSavedAt && Number.isFinite(savedAt) && savedAt > 0 ? savedAt : Date.now()
    };
    if (Number.isFinite(length) && length > 0) entry.lengthSeconds = length;
    if (Number.isFinite(views)) entry.viewCount = views;
    if (Number.isFinite(published) && published > 0) entry.publishedAt = published;
    if (item.isShort === true) entry.isShort = true;
    return entry;
  }

  function loadWatchLater() {
    try {
      const saved = JSON.parse(localStorage.getItem(WATCH_LATER_KEY) || '[]');
      if (!Array.isArray(saved)) return [];
      const seen = new Set();
      const list = [];
      saved.forEach((raw) => {
        if (!raw || typeof raw !== 'object') return;
        const id = typeof raw.videoId === 'string' ? raw.videoId : '';
        if (!VIDEO_ID.test(id) || seen.has(id)) return;
        seen.add(id);
        list.push(savedEntry(Object.assign({}, raw, { videoId: id }), true));
      });
      list.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
      return list.slice(0, WATCH_LATER_MAX);
    } catch (e) { return []; }
  }

  function saveWatchLater() {
    try { localStorage.setItem(WATCH_LATER_KEY, JSON.stringify(watchLater)); } catch (e) {}
  }

  function isSavedToWatchLater(id) {
    return watchLater.some((entry) => entry.videoId === id);
  }

  function applySaveButtonState(button) {
    if (!button) return;
    const on = isSavedToWatchLater(button.dataset.videoId);
    const title = button.dataset.title || 'video';
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.setAttribute('aria-label', (on ? 'Remove ' : 'Save ') + title + (on ? ' from Watch later' : ' to Watch later'));
    button.title = on ? 'Remove from Watch later' : 'Save to Watch later';
    button.innerHTML = on ? SAVE_ICON_SAVED : SAVE_ICON_UNSAVED;
  }

  function syncSaveButtons() {
    document.querySelectorAll('.ent-hub .ent-save').forEach((button) => applySaveButtonState(button));
  }

  function syncWatchSave() {
    if (!watchSave) return;
    const id = currentVideo && currentVideo.id;
    const valid = VIDEO_ID.test(id || '');
    watchSave.disabled = !valid;
    const on = valid && isSavedToWatchLater(id);
    watchSave.setAttribute('aria-pressed', on ? 'true' : 'false');
    const label = on ? 'Remove from Watch later' : 'Save to Watch later';
    watchSave.setAttribute('aria-label', label);
    watchSave.title = label;
    if (watchSaveIcon) watchSaveIcon.innerHTML = on ? SAVE_ICON_SAVED : SAVE_ICON_UNSAVED;
    if (watchSaveLabel) watchSaveLabel.textContent = on ? 'Saved' : 'Save';
  }

  function makeWatchLaterButton(item, extraClass) {
    if (!item) return null;
    const id = item.videoId || item.id || '';
    if (!VIDEO_ID.test(id)) return null;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ent-save' + (extraClass ? ' ' + extraClass : '');
    btn.dataset.videoId = id;
    btn.dataset.title = item.title || 'video';
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleWatchLater(item);
    });
    applySaveButtonState(btn);
    return btn;
  }

  function renderWatchLater() {
    if (!watchLaterGrid) return;
    const count = watchLater.length;
    watchLaterGrid.replaceChildren();
    watchLater.forEach((item) => {
      watchLaterGrid.append(renderCard(item, 'watchlater'));
    });
    if (watchLaterEmpty) watchLaterEmpty.hidden = count > 0;
    if (watchLaterCount) watchLaterCount.textContent = count + (count === 1 ? ' video' : ' videos');
    if (sideWatchLaterCount) {
      sideWatchLaterCount.textContent = count > 0 ? String(count) : '';
      sideWatchLaterCount.hidden = count === 0;
    }
    if (sideWatchLater) {
      sideWatchLater.setAttribute('aria-label', count > 0 ? 'Watch later, ' + count + (count === 1 ? ' saved video' : ' saved videos') : 'Watch later');
    }
    syncFavButtons();
    syncSettingsUi();
  }

  function refreshWatchLaterUI() {
    renderWatchLater();
    syncSaveButtons();
    syncWatchSave();
  }

  function toggleWatchLater(item) {
    if (!item) return;
    const id = item.videoId || item.id || '';
    if (!VIDEO_ID.test(id)) return;
    const existing = watchLater.findIndex((entry) => entry.videoId === id);
    let savedNow;
    if (existing !== -1) {
      watchLater.splice(existing, 1);
      savedNow = false;
    } else {
      watchLater = [savedEntry(Object.assign({}, item, { videoId: id }))].concat(watchLater).slice(0, WATCH_LATER_MAX);
      savedNow = true;
    }
    saveWatchLater();
    refreshWatchLaterUI();
    announce(savedNow ? 'Saved to Watch later' : 'Removed from Watch later');
    if (watchLaterStatus) watchLaterStatus.textContent = savedNow ? 'Saved to Watch later.' : 'Removed from Watch later.';
  }

  function openFavoriteSearch(name) {
    const match = findCreatorChip(name);
    if (match) {
      chooseCreator(match.channelId);
      return;
    }
    hideSearchPanel();
    input.value = name;
    markTopic(null);
    runSearch(name);
  }

  function openFavoriteCreator(name) {
    const match = findCreatorChip(name);
    if (match) {
      chooseCreator(match.channelId);
      return;
    }
    openFavoriteSearch(name);
  }

  function renderSideSubs() {
    if (!sideSubs) return;
    sideSubs.replaceChildren();
    favorites.forEach((name) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ent-side-sub';
      btn.setAttribute('aria-label', 'Open videos from ' + name);
      const avatar = document.createElement('span');
      avatar.className = 'ent-side-sub-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.style.background = avatarColor(name);
      avatar.textContent = name.trim().charAt(0).toUpperCase() || 'Y';
      const label = document.createElement('span');
      label.className = 'ent-side-sub-name';
      label.textContent = name;
      btn.append(avatar, label);
      btn.addEventListener('click', () => {
        openFavoriteCreator(name);
        if (!isDesktopWide()) setSidebar(false, true);
      });
      li.append(btn);
      sideSubs.append(li);
    });
    if (sideSubsEmpty) sideSubsEmpty.hidden = favorites.length > 0;
  }

  function renderFavorites() {
    favList.replaceChildren();
    favEmpty.hidden = favorites.length > 0;
    favorites.forEach((name) => {
      const li = document.createElement('li');
      li.className = 'ent-fav-item';
      const avatar = document.createElement('span');
      avatar.className = 'ent-fav-avatar ent-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.style.background = avatarColor(name);
      avatar.textContent = name.trim().charAt(0).toUpperCase() || 'Y';
      const label = document.createElement('span');
      label.className = 'ent-fav-name';
      label.textContent = name;
      const see = document.createElement('button');
      see.type = 'button';
      see.className = 'ent-fav-btn ent-fav-see';
      see.textContent = 'See videos';
      see.setAttribute('aria-label', 'See videos from ' + name);
      see.addEventListener('click', () => openFavoriteSearch(name));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'ent-fav-btn ent-fav-remove';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + name + ' from favorites');
      remove.addEventListener('click', () => toggleFavorite(name));
      li.append(avatar, label, see, remove);
      favList.append(li);
    });
    renderSideSubs();
    syncWatchFav();
    syncSettingsUi();
  }

  function thumbUrl(id) {
    return 'https://i.ytimg.com/vi/' + id + '/' + (smallThumbs ? 'mqdefault' : 'hqdefault') + '.jpg';
  }

  function cleanThumb(value, id) {
    if (typeof value === 'string' && /^https:\/\/i\.ytimg\.com\/vi\/[A-Za-z0-9_-]{11}\/(?:hq|mq|maxres)default\.jpg$/.test(value)) return value;
    return thumbUrl(id);
  }

  const lazyThumbObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      observer.unobserve(img);
      const id = img.dataset.videoId || img.dataset.thumbId;
      if (!id) return;
      img.removeAttribute('data-video-id');
      img.src = thumbUrl(id);
    });
  }, { rootMargin: '0px', threshold: 0.01 }) : null;

  function prepareThumbImage(img, id) {
    img.dataset.thumbId = id;
    img.loading = lazyThumbs ? 'lazy' : 'eager';
    img.decoding = 'async';
    img.alt = '';
    img.width = smallThumbs ? 320 : 480;
    img.height = smallThumbs ? 180 : 360;
    img.addEventListener('error', () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = '1';
      img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
    });
    if (lazyThumbs && lazyThumbObserver) {
      img.dataset.videoId = id;
      lazyThumbObserver.observe(img);
    } else {
      img.removeAttribute('data-video-id');
      img.src = thumbUrl(id);
    }
  }

  function applyThumbSettings() {
    if (!hub) return;
    Array.from(hub.querySelectorAll('img[data-thumb-id]')).forEach((img) => {
      const id = img.dataset.thumbId;
      if (!id) return;
      img.loading = lazyThumbs ? 'lazy' : 'eager';
      img.width = smallThumbs ? 320 : 480;
      img.height = smallThumbs ? 180 : 360;
      const loaded = !!img.getAttribute('src');
      if (!lazyThumbs || loaded) {
        if (lazyThumbObserver) lazyThumbObserver.unobserve(img);
        img.removeAttribute('data-video-id');
        const want = thumbUrl(id);
        if (img.getAttribute('src') !== want) {
          delete img.dataset.fallback;
          img.src = want;
        }
      } else if (lazyThumbObserver) {
        img.dataset.videoId = id;
        lazyThumbObserver.observe(img);
      } else {
        img.src = thumbUrl(id);
      }
    });
    if (facadePoster && facadePoster.getAttribute('src')) facadePoster.src = thumbUrl('iWWWyG5ZwG8');
  }

  function loadWatched() {
    try {
      const saved = JSON.parse(localStorage.getItem(WATCH_KEY) || '[]');
      if (Array.isArray(saved)) {
        const seen = new Set();
        const list = [];
        saved.forEach((entry) => {
          if (!entry || typeof entry !== 'object') return;
          const id = typeof entry.id === 'string' ? entry.id : '';
          if (!VIDEO_ID.test(id) || seen.has(id)) return;
          seen.add(id);
          list.push({
            id: id,
            title: typeof entry.title === 'string' && entry.title.trim() ? entry.title : 'YouTube video',
            author: typeof entry.author === 'string' && entry.author.trim() ? entry.author : 'YouTube',
            thumb: cleanThumb(entry.thumb, id),
            at: Number(entry.at) || 0
          });
        });
        return list.slice(0, WATCH_MAX);
      }
    } catch (e) {}
    return [];
  }

  function saveWatched() {
    try {
      localStorage.setItem(WATCH_KEY, JSON.stringify(watchedVideos));
    } catch (e) {}
  }

  function recordWatched(info) {
    if (!info || !VIDEO_ID.test(info.id || '')) return;
    if (suggestPrompt) {
      suggestPrompt = null;
      lastClearedWatched = [];
    }
    const entry = {
      id: info.id,
      title: info.title || 'YouTube video',
      author: info.author || 'YouTube',
      thumb: thumbUrl(info.id),
      isShort: info.isShort === true ? true : undefined,
      at: Date.now()
    };
    watchedVideos = [entry].concat(watchedVideos.filter((item) => item.id !== info.id)).slice(0, WATCH_MAX);
    saveWatched();
    renderSuggestions();
    scheduleSuggestedUpdate();
    syncSettingsUi();
  }

  function registerListed(item) {
    if (!item || !VIDEO_ID.test(item.videoId || '') || listedVideos.has(item.videoId)) return;
    listedVideos.set(item.videoId, {
      videoId: item.videoId,
      title: item.title || 'YouTube video',
      author: item.author || 'YouTube',
      thumb: item.thumb,
      lengthSeconds: item.lengthSeconds,
      viewCount: item.viewCount,
      publishedText: item.publishedText,
      publishedAt: item.publishedAt,
      isShort: item.isShort === true ? true : undefined
    });
  }

  function pruneProgressMap(map) {
    const ids = Object.keys(map);
    if (ids.length > PROGRESS_MAX) {
      ids.sort((a, b) => (map[a].at || 0) - (map[b].at || 0));
      ids.slice(0, ids.length - PROGRESS_MAX).forEach((id) => { delete map[id]; });
    }
    return map;
  }

  function loadProgress() {
    const map = Object.create(null);
    let savedCount = 0;
    try {
      const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        savedCount = Object.keys(saved).length;
        Object.keys(saved).forEach((id) => {
          if (!VIDEO_ID.test(id)) return;
          const entry = saved[id];
          if (!entry || typeof entry !== 'object') return;
          const dur = Number(entry.dur);
          if (!(dur > 0) || !Number.isFinite(dur)) return;
          const at = Number(entry.at) || 0;
          const title = typeof entry.title === 'string' && entry.title.trim() ? entry.title.trim().slice(0, 200) : '';
          const author = typeof entry.author === 'string' && entry.author.trim() ? entry.author.trim().slice(0, 120) : '';
          if (entry.done === true) {
            const doneEntry = { done: true, dur: Math.round(dur), at: at };
            if (title) doneEntry.title = title;
            if (author) doneEntry.author = author;
            map[id] = doneEntry;
            return;
          }
          const pos = Number(entry.pos);
          if (!Number.isFinite(pos) || pos < 1 || nearEnd(pos, dur)) return;
          const nextEntry = { pos: Math.floor(pos), dur: Math.round(dur), at: at };
          if (title) nextEntry.title = title;
          if (author) nextEntry.author = author;
          map[id] = nextEntry;
        });
      }
    } catch (e) {}
    const result = pruneProgressMap(map);
    if (Object.keys(result).length !== savedCount) {
      try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(result)); } catch (e) {}
    }
    return result;
  }

  function saveProgressStore() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (e) {}
  }

  function nearEnd(pos, dur) {
    return dur > 0 && (dur - pos <= Math.max(PROGRESS_END, dur * PROGRESS_END_PART));
  }

  function trackProgressCard(id, button) {
    if (!VIDEO_ID.test(id || '')) return;
    const current = progressCards.get(id);
    let list;
    if (!current) list = [];
    else if (Array.isArray(current)) list = current.filter((el) => el.isConnected);
    else list = current.isConnected ? [current] : [];
    if (list.indexOf(button) === -1) list.push(button);
    progressCards.set(id, list.length === 1 ? list[0] : list);
  }

  function clearCardProgress(button) {
    const thumb = button.querySelector('.ent-thumb');
    if (thumb) {
      const bar = thumb.querySelector('.ent-progress');
      if (bar) bar.remove();
      const label = thumb.querySelector('.ent-progress-text');
      if (label) label.remove();
    }
    if (button.dataset.baseLabel) {
      button.setAttribute('aria-label', button.dataset.baseLabel);
      delete button.dataset.baseLabel;
    }
  }

  function applyCardProgress(button, entry) {
    const thumb = button.querySelector('.ent-thumb');
    if (!thumb) return;
    let bar = thumb.querySelector('.ent-progress');
    if (!bar) {
      bar = document.createElement('span');
      bar.className = 'ent-progress';
      bar.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span');
      fill.className = 'ent-progress-fill';
      bar.append(fill);
      thumb.append(bar);
    }
    let label = thumb.querySelector('.ent-progress-text');
    if (!label) {
      label = document.createElement('span');
      label.className = 'ent-progress-text';
      label.setAttribute('aria-hidden', 'true');
      thumb.append(label);
    }
    const base = button.dataset.baseLabel || button.getAttribute('aria-label') || 'Play video';
    if (!button.dataset.baseLabel) button.dataset.baseLabel = base;
    let percent = 100;
    let statusText = 'Finished';
    if (!entry.done) {
      percent = Math.max(0, Math.min(100, (entry.pos / entry.dur) * 100));
      statusText = formatDuration(Math.max(1, Math.ceil(entry.dur - entry.pos))) + ' left';
    }
    bar.firstChild.style.width = percent.toFixed(1) + '%';
    label.textContent = statusText;
    label.classList.toggle('is-done', !!entry.done);
    button.setAttribute('aria-label', base + ', ' + statusText.toLowerCase());
  }

  function refreshProgressCards(id) {
    const current = progressCards.get(id);
    if (!current) return;
    const entry = progress[id] || null;
    const list = Array.isArray(current) ? current : [current];
    const alive = [];
    list.forEach((button) => {
      if (!button.isConnected) return;
      alive.push(button);
      if (entry) applyCardProgress(button, entry);
      else clearCardProgress(button);
    });
    if (!alive.length) progressCards.delete(id);
    else progressCards.set(id, alive.length === 1 ? alive[0] : alive);
  }

  function progressMetaFor(id, prev) {
    const info = currentVideo && currentVideo.id === id ? currentVideo : null;
    return {
      title: (info && info.title) || (prev && prev.title) || '',
      author: (info && info.author) || (prev && prev.author) || ''
    };
  }

  function saveProgressEntry(id) {
    pruneProgressMap(progress);
    saveProgressStore();
    refreshProgressCards(id);
    renderContinueWatching();
    syncSettingsUi();
  }

  function writeProgress(id, pos, dur, ended) {
    if (!VIDEO_ID.test(id || '') || !(dur > 0) || !Number.isFinite(dur)) return;
    const prev = progress[id];
    if (ended || pos >= dur - 1) {
      if (prev && prev.done) return;
      const doneMeta = progressMetaFor(id, prev);
      const doneEntry = { done: true, dur: Math.round(dur), at: Date.now() };
      if (doneMeta.title) doneEntry.title = doneMeta.title;
      if (doneMeta.author) doneEntry.author = doneMeta.author;
      progress[id] = doneEntry;
      saveProgressEntry(id);
      return;
    }
    if (!(pos >= PROGRESS_MIN)) return;
    if (nearEnd(pos, dur)) {
      if (prev && !prev.done) {
        delete progress[id];
        saveProgressEntry(id);
      }
      return;
    }
    const nextPos = Math.floor(pos);
    const nextDur = Math.round(dur);
    if (prev && !prev.done && prev.pos === nextPos && prev.dur === nextDur) return;
    const isNew = !prev || prev.done;
    const meta = progressMetaFor(id, prev);
    const next = { pos: nextPos, dur: nextDur, at: Date.now() };
    if (meta.title) next.title = meta.title;
    if (meta.author) next.author = meta.author;
    progress[id] = next;
    pruneProgressMap(progress);
    saveProgressStore();
    refreshProgressCards(id);
    const existing = continueList ? continueList.querySelector('[data-continue-id="' + id + '"]') : null;
    if (isNew || !existing) renderContinueWatching();
    else updateContinueCard(id);
  }

  function clearSavedProgress(id) {
    if (!id || !progress[id]) return;
    delete progress[id];
    saveProgressStore();
    refreshProgressCards(id);
    renderContinueWatching();
    syncSettingsUi();
  }

  function resumeStartFor(id) {
    if (!resumePlaybackOn) return 0;
    const entry = progress[id];
    if (!entry || entry.done || !(entry.pos > 0) || !(entry.dur > 0)) return 0;
    if (nearEnd(entry.pos, entry.dur)) {
      delete progress[id];
      saveProgressStore();
      refreshProgressCards(id);
      renderContinueWatching();
      return 0;
    }
    return Math.floor(entry.pos);
  }

  function continueMeta(id) {
    const entry = progress[id] || {};
    const watched = watchedVideos.find((item) => item.id === id);
    const listed = listedVideos.get(id);
    return {
      title: entry.title || (watched && watched.title) || (listed && listed.title) || 'YouTube video',
      author: entry.author || (watched && watched.author) || (listed && listed.author) || 'YouTube'
    };
  }

  function continueLeftText(entry) {
    return formatDuration(Math.max(1, Math.ceil(entry.dur - entry.pos))) + ' left';
  }

  function continuePercent(entry) {
    return Math.max(0, Math.min(100, (entry.pos / entry.dur) * 100)).toFixed(1) + '%';
  }

  function continueIds() {
    return Object.keys(progress).filter((id) => {
      const entry = progress[id];
      return entry && !entry.done && entry.pos > 0 && entry.dur > 0 && !nearEnd(entry.pos, entry.dur) && !isShortVideo(entry);
    }).sort((a, b) => ((progress[b].at || 0) - (progress[a].at || 0)));
  }

  function buildContinueCard(id, entry) {
    const meta = continueMeta(id);
    const left = continueLeftText(entry);
    const li = document.createElement('li');
    li.className = 'ent-continue-item';
    li.dataset.continueId = id;
    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'ent-continue-play';
    play.setAttribute('aria-label', 'Resume ' + meta.title + ' by ' + meta.author + ', ' + left.toLowerCase());
    const thumb = document.createElement('span');
    thumb.className = 'ent-continue-thumb';
    const img = document.createElement('img');
    prepareThumbImage(img, id);
    const track = document.createElement('span');
    track.className = 'ent-continue-track';
    track.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('span');
    fill.className = 'ent-continue-fill';
    fill.style.width = continuePercent(entry);
    track.append(fill);
    thumb.append(img, track);
    const title = document.createElement('span');
    title.className = 'ent-continue-title';
    title.textContent = meta.title;
    const author = document.createElement('span');
    author.className = 'ent-continue-meta';
    author.textContent = meta.author;
    play.append(thumb, title, author);
    play.addEventListener('click', () => playVideo(id, meta.title, meta.author, 'continue'));
    const foot = document.createElement('div');
    foot.className = 'ent-continue-foot';
    const leftEl = document.createElement('span');
    leftEl.className = 'ent-continue-left';
    leftEl.textContent = left;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'ent-continue-remove';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove ' + meta.title + ' from Continue watching');
    remove.addEventListener('click', () => {
      clearSavedProgress(id);
      if (continueStatus) continueStatus.textContent = 'Removed ' + meta.title + ' from Continue watching.';
    });
    foot.append(leftEl, remove);
    li.append(play, foot);
    const save = makeWatchLaterButton({ videoId: id, title: meta.title, author: meta.author }, 'ent-continue-save');
    if (save) li.append(save);
    return li;
  }

  function renderContinueWatching() {
    if (!continueSection || !continueList) return;
    const ids = continueIds();
    continueVisible = ids.length > 0;
    continueList.replaceChildren();
    ids.forEach((id) => continueList.append(buildContinueCard(id, progress[id])));
    updateContinueVisibility();
  }

  function updateContinueCard(id) {
    if (!continueList) return;
    const node = continueList.querySelector('[data-continue-id="' + id + '"]');
    const entry = progress[id];
    if (!node) return;
    if (!entry || entry.done || nearEnd(entry.pos, entry.dur)) {
      renderContinueWatching();
      return;
    }
    const fill = node.querySelector('.ent-continue-fill');
    if (fill) fill.style.width = continuePercent(entry);
    const leftText = continueLeftText(entry);
    const left = node.querySelector('.ent-continue-left');
    if (left) left.textContent = leftText;
    const play = node.querySelector('.ent-continue-play');
    if (play) {
      const meta = continueMeta(id);
      play.setAttribute('aria-label', 'Resume ' + meta.title + ' by ' + meta.author + ', ' + leftText.toLowerCase());
    }
  }

  function updateContinueVisibility() {
    if (!continueSection) return;
    continueSection.hidden = !continueVisible || (resultsSection && !resultsSection.hidden);
  }

  function sameCreator(a, b) {
    const first = String(a || '').trim();
    const second = String(b || '').trim();
    if (!first || !second) return false;
    if (first.toLowerCase() === 'youtube' || second.toLowerCase() === 'youtube') return false;
    return creatorMatches(first, second) || creatorMatches(second, first);
  }

  function isFavoriteCreator(name) {
    return favorites.some((fav) => sameCreator(fav, name));
  }

  function suggestionRank(video) {
    if (sameCreator(currentVideo.author, video.author)) return 0;
    if (isFavoriteCreator(video.author)) return 1;
    return video.watched ? 2 : 3;
  }

  function renderSuggestions() {
    if (!suggestList) return;
    const seen = new Set([currentVideo.id]);
    const pool = [];
    const add = (video, watched) => {
      if (!video || !VIDEO_ID.test(video.videoId || '') || seen.has(video.videoId)) return;
      const known = listedVideos.get(video.videoId) || {};
      const item = {
        videoId: video.videoId,
        title: video.title || known.title,
        author: video.author || known.author,
        thumb: video.thumb,
        lengthSeconds: video.lengthSeconds !== undefined ? video.lengthSeconds : known.lengthSeconds,
        viewCount: video.viewCount !== undefined ? video.viewCount : known.viewCount,
        publishedText: video.publishedText || known.publishedText,
        isShort: video.isShort === true || known.isShort === true ? true : undefined
      };
      if (!canShowVideo(item)) return;
      seen.add(video.videoId);
      pool.push({
        videoId: item.videoId,
        title: item.title,
        author: item.author,
        thumb: item.thumb,
        lengthSeconds: item.lengthSeconds,
        viewCount: item.viewCount,
        publishedText: item.publishedText,
        isShort: item.isShort,
        watched: watched,
        order: pool.length
      });
    };
    watchedVideos.forEach((entry) => {
      add({ videoId: entry.id, title: entry.title, author: entry.author, thumb: entry.thumb }, true);
    });
    listedVideos.forEach((video) => {
      add(video, false);
    });
    pool.forEach((video) => { video.rank = suggestionRank(video); });
    pool.sort((a, b) => a.rank - b.rank || a.order - b.order);
    const items = pool.slice(0, SUGGEST_MAX);
    const sameCount = items.filter((item) => item.rank === 0).length;
    const favCount = items.filter((item) => item.rank === 1).length;
    const watchedFirst = items.length > 0 && items[0].watched;

    suggestList.replaceChildren();
    items.forEach((item) => {
      const card = renderCard({
        videoId: item.videoId,
        title: item.title,
        author: item.author,
        thumb: item.thumb
      }, 'suggest');
      card.classList.add('ent-suggest-item');
      suggestList.append(card);
    });
    syncFavButtons();

    if (suggestNote) {
      if (sameCount && favCount) {
        suggestNote.textContent = 'Videos from the creator now playing and your favorite creators come first. Tap one to play it.';
      } else if (sameCount) {
        suggestNote.textContent = 'Videos from the creator now playing come first. Tap one to play it.';
      } else if (favCount) {
        suggestNote.textContent = 'Videos from your favorite creators come first. Tap one to play it.';
      } else if (watchedFirst) {
        suggestNote.textContent = 'Videos you watched on this page come first. Tap one to play it again.';
      } else {
        suggestNote.textContent = 'More videos from this page. Tap one to play it.';
      }
    }
    renderSuggestPrompt();
  }

  function renderSuggestPrompt() {
    if (suggestClearBtn) {
      suggestClearBtn.hidden = !!suggestPrompt || watchedVideos.length === 0;
    }
    if (suggestPromptEl) suggestPromptEl.hidden = !suggestPrompt;
    if (suggestConfirmBtn) suggestConfirmBtn.hidden = suggestPrompt !== 'confirm';
    if (suggestCancelBtn) suggestCancelBtn.hidden = suggestPrompt !== 'confirm';
    if (suggestUndoBtn) suggestUndoBtn.hidden = suggestPrompt !== 'undo';
    if (suggestPromptText) {
      if (suggestPrompt === 'confirm') {
        suggestPromptText.textContent = 'Clear your watch history? It is saved only on this device.';
      } else if (suggestPrompt === 'undo') {
        suggestPromptText.textContent = 'Watch history cleared.';
      } else {
        suggestPromptText.textContent = '';
      }
    }
  }

  function announceSuggest(text) {
    if (!suggestStatus) return;
    suggestStatus.textContent = '';
    clearTimeout(suggestAnnounceTimer);
    suggestAnnounceTimer = setTimeout(() => { suggestStatus.textContent = text; }, 40);
  }

  function openClearPrompt() {
    if (!watchedVideos.length) return;
    suggestPrompt = 'confirm';
    renderSuggestions();
    if (suggestConfirmBtn) suggestConfirmBtn.focus();
    announceSuggest('Clear your watch history? It is saved only on this device.');
  }

  function cancelClearPrompt() {
    if (suggestPrompt !== 'confirm') return;
    suggestPrompt = null;
    renderSuggestions();
    if (suggestClearBtn) suggestClearBtn.focus();
  }

  function confirmClearHistory() {
    if (suggestPrompt !== 'confirm' || !watchedVideos.length) return;
    lastClearedWatched = watchedVideos.slice();
    watchedVideos = [];
    saveWatched();
    suggestPrompt = 'undo';
    renderSuggestions();
    scheduleSuggestedUpdate();
    syncSettingsUi();
    if (suggestUndoBtn) suggestUndoBtn.focus();
    announceSuggest('Watch history cleared.');
  }

  function undoSuggestClear() {
    if (suggestPrompt !== 'undo' || !lastClearedWatched.length) return;
    const restored = [];
    const restoredIds = new Set();
    watchedVideos.concat(lastClearedWatched).forEach((entry) => {
      if (!entry || restoredIds.has(entry.id)) return;
      restoredIds.add(entry.id);
      restored.push(entry);
    });
    watchedVideos = restored.slice(0, WATCH_MAX);
    lastClearedWatched = [];
    suggestPrompt = null;
    saveWatched();
    renderSuggestions();
    scheduleSuggestedUpdate();
    syncSettingsUi();
    if (suggestClearBtn) suggestClearBtn.focus();
    announceSuggest('Watch history restored.');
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
    const text = String(name || '').trim().toLowerCase();
    if (!text) return null;
    return creatorCatalog.find((item) => item.creator.toLowerCase() === text || item.label.toLowerCase() === text)
      || creatorCatalog.find((item) => creatorMatches(item.creator, text) || creatorMatches(item.label, text))
      || creatorCatalog.find((item) => creatorMatches(text, item.creator) || creatorMatches(text, item.label))
      || null;
  }

  function creatorById(channelId) {
    return creatorCatalog.find((item) => item.channelId === channelId) || null;
  }

  function loadChosenCreators() {
    try {
      const saved = JSON.parse(localStorage.getItem(CHOSEN_KEY) || '[]');
      if (Array.isArray(saved)) {
        const seen = new Set();
        const list = [];
        saved.forEach((id) => {
          if (typeof id !== 'string' || seen.has(id)) return;
          if (!creatorCatalog.some((item) => item.channelId === id)) return;
          seen.add(id);
          list.push(id);
        });
        return list.slice(0, CHOSEN_MAX);
      }
    } catch (e) {}
    return [];
  }

  function saveChosenCreators() {
    try { localStorage.setItem(CHOSEN_KEY, JSON.stringify(chosenCreators)); } catch (e) {}
  }

  function renderChosenCreators() {
    if (!pickedChips) return;
    Array.from(pickedChips.querySelectorAll('.ent-picked-item')).forEach((node) => node.remove());
    if (!chosenCreators.length) {
      pickedChips.hidden = true;
      syncSettingsUi();
      return;
    }
    pickedChips.hidden = false;
    chosenCreators.forEach((channelId) => {
      const item = creatorById(channelId);
      if (!item) return;
      const wrap = document.createElement('span');
      wrap.className = 'ent-picked-item';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ent-picked-chip';
      btn.dataset.channel = item.channelId;
      btn.textContent = item.label || item.creator;
      btn.title = 'Open videos from ' + (item.creator || item.label);
      btn.addEventListener('click', () => openPickedCreator(item.channelId));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'ent-picked-remove';
      remove.setAttribute('aria-label', 'Remove ' + (item.label || item.creator) + ' from chosen creators');
      remove.textContent = '×';
      remove.addEventListener('click', (event) => {
        event.stopPropagation();
        removeChosenCreator(item.channelId);
      });
      wrap.append(btn, remove);
      pickedChips.append(wrap);
    });
    syncChosenActive();
    syncSettingsUi();
  }

  function syncChosenActive() {
    if (!pickedChips) return;
    const open = historyG.openJob && historyG.openJob.channel ? historyG.openJob.channel.id : '';
    pickedChips.querySelectorAll('.ent-picked-chip').forEach((btn) => {
      const on = btn.dataset.channel === open;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-active', on);
    });
  }

  function chooseCreator(channelId) {
    const item = creatorById(channelId);
    if (!item) return;
    if (chosenCreators.indexOf(channelId) === -1) {
      chosenCreators = [channelId].concat(chosenCreators).slice(0, CHOSEN_MAX);
      saveChosenCreators();
      renderChosenCreators();
    }
    hideSearchPanel();
    hub.classList.remove('ent-search-expanded');
    openPickedCreator(channelId);
  }

  function removeChosenCreator(channelId) {
    const at = chosenCreators.indexOf(channelId);
    if (at === -1) return;
    if (shuffleState && shuffleState.channelId === channelId) stopShuffle(false);
    chosenCreators.splice(at, 1);
    saveChosenCreators();
    const job = historyG.jobs.find((item) => item.channel && item.channel.id === channelId);
    if (job) {
      job.state.removed = true;
      job.state.done = true;
      if (job.block && job.block.parentNode) job.block.parentNode.removeChild(job.block);
      const ji = historyG.jobs.indexOf(job);
      if (ji !== -1) historyG.jobs.splice(ji, 1);
      if (historyG.focus === job) historyG.focus = null;
      if (historyG.openJob === job) {
        historyG.openJob = null;
        markTopic(null);
      }
      delete recentCache[channelId];
      saveRecentCache();
      renderJustUploaded();
      if (!historyG.jobs.length) {
        recentVisible = false;
        if (recentTitle) recentTitle.textContent = 'Creator videos';
        if (recentStatus) recentStatus.textContent = 'Videos load when you pick a creator.';
        updateRecentVisibility();
      } else {
        historyUpdateStatus(true);
      }
      scheduleSuggestedUpdate();
    }
    renderChosenCreators();
    syncSettingsUi();
  }

  function openPickedCreator(channelId) {
    const item = creatorById(channelId);
    if (!item) return;
    let job = historyG.jobs.find((entry) => entry.channel && entry.channel.id === channelId);
    if (!job) {
      job = buildRecentChannel({ id: item.channelId, name: item.label || item.creator, order: chosenCreators.indexOf(channelId) });
      if (recentList) {
        recentList.hidden = false;
        recentList.append(job.block);
      }
    }
    if (!watchSection.hidden || (settingsSection && !settingsSection.hidden) || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
    recentVisible = true;
    if (recentTitle) recentTitle.textContent = 'Creator videos';
    if (recentStatus) recentStatus.textContent = 'Loading videos from ' + (item.label || item.creator) + '…';
    updateRecentVisibility();
    historyStartCreator(job);
    startCreatorLoad(job);
    syncChosenActive();
  }

  function startCreatorLoad(job) {
    if (!job || job.loadStarted) return;
    job.loadStarted = true;
    const channel = job.channel;
    const stopped = () => job.state.removed || !job.block.isConnected;
    fetchRecentChannel(channel.id, channel.name, stopped, RECENT_SEARCH_BUDGET)
      .then((videos) => {
        if (stopped()) return;
        recentCache[channel.id] = { at: Date.now(), videos: videos };
        saveRecentCache();
        job.merge(videos, false);
        job.refresh();
        renderJustUploaded();
        syncFavButtons();
        renderSuggestions();
        scheduleUpNext();
        scheduleSuggestedUpdate();
        startHistory();
        resumePendingShuffle(job);
      })
      .catch(() => {
        if (stopped()) return;
        const stale = cachedRecent(channel.id, true);
        if (stale) {
          job.merge(stale, false);
          job.refresh();
        }
        startHistory();
        resumePendingShuffle(job);
      });
  }

  function searchCatalogCreators(query) {
    const text = String(query || '').trim().toLowerCase();
    if (!text) return [];
    const tokens = text.split(/\s+/).filter(Boolean);
    const scored = [];
    for (let i = 0; i < creatorCatalog.length; i++) {
      const item = creatorCatalog[i];
      const label = item.label.toLowerCase();
      const creator = item.creator.toLowerCase();
      let score = -1;
      if (label === text || creator === text) score = 0;
      else if (label.startsWith(text) || creator.startsWith(text)) score = 1;
      else if (label.includes(text) || creator.includes(text)) score = 2;
      else if (tokens.length > 1 && tokens.every((token) => item.search.includes(token))) score = 3;
      if (score !== -1) scored.push({ item: item, score: score, order: i });
    }
    scored.sort((a, b) => (a.score - b.score) || (a.order - b.order));
    return scored.slice(0, 8).map((entry) => entry.item);
  }

  function localVideosForSearch() {
    const seen = new Set();
    const list = [];
    const add = (raw, fallbackAuthor) => {
      if (!raw) return;
      const id = raw.videoId || raw.id || '';
      if (!VIDEO_ID.test(id) || seen.has(id)) return;
      seen.add(id);
      list.push({
        videoId: id,
        title: raw.title || 'Untitled video',
        author: raw.author || fallbackAuthor || 'YouTube'
      });
    };
    historyG.jobs.forEach((job) => {
      (job.list || []).forEach((item) => add(item, job.channel && job.channel.name));
    });
    watchedVideos.forEach((entry) => add({ videoId: entry.id, title: entry.title, author: entry.author }));
    listedVideos.forEach((video) => add(video, video.author));
    chosenCreators.forEach((channelId) => {
      const entry = recentCache[channelId];
      if (entry && Array.isArray(entry.videos)) entry.videos.forEach((video) => add(video, ''));
    });
    return list;
  }

  function hideSearchPanel() {
    if (!searchPanel) return;
    searchPanel.hidden = true;
    searchPanel.replaceChildren();
    input.setAttribute('aria-expanded', 'false');
  }

  function renderSearchPanel(query) {
    if (!searchPanel) return;
    const text = String(query || '').trim();
    if (!text) {
      hideSearchPanel();
      return;
    }
    const lower = text.toLowerCase();
    const tokens = lower.split(/\s+/).filter(Boolean);
    const creators = searchCatalogCreators(text);
    const videos = [];
    const videoSeen = new Set();
    localVideosForSearch().forEach((video) => {
      if (videos.length >= 5) return;
      const hay = (video.title + ' ' + video.author).toLowerCase();
      if (tokens.some((token) => !hay.includes(token))) return;
      if (videoSeen.has(video.videoId)) return;
      videoSeen.add(video.videoId);
      videos.push(video);
    });
    searchPanel.replaceChildren();
    const addTitle = (label) => {
      const title = document.createElement('p');
      title.className = 'ent-search-panel-title';
      title.textContent = label;
      searchPanel.append(title);
    };
    const addOption = (name, sub, avatarText, onPick, extraClass) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ent-search-option' + (extraClass ? ' ' + extraClass : '');
      btn.setAttribute('role', 'option');
      if (avatarText !== null) {
        const avatar = document.createElement('span');
        avatar.className = 'ent-search-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.textContent = avatarText;
        btn.append(avatar);
      }
      const textBox = document.createElement('span');
      textBox.className = 'ent-search-option-text';
      const nameEl = document.createElement('span');
      nameEl.className = 'ent-search-option-name';
      nameEl.textContent = name;
      textBox.append(nameEl);
      if (sub) {
        const subEl = document.createElement('span');
        subEl.className = 'ent-search-option-sub';
        subEl.textContent = sub;
        textBox.append(subEl);
      }
      btn.append(textBox);
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        onPick();
      });
      searchPanel.append(btn);
    };
    if (creators.length) {
      addTitle('Creators');
      creators.forEach((item) => {
        const name = item.label || item.creator;
        const sub = item.creator && item.creator.toLowerCase() !== name.toLowerCase() ? item.creator : 'Creator';
        addOption(name, sub, (name.trim().charAt(0) || 'Y').toUpperCase(), () => chooseCreator(item.channelId), 'ent-search-creator');
      });
    }
    if (videos.length) {
      addTitle('Videos');
      videos.forEach((video) => {
        addOption(video.title, video.author, (video.author.trim().charAt(0) || 'Y').toUpperCase(), () => {
          hideSearchPanel();
          registerListed(video);
          playVideo(video.videoId, video.title, video.author, 'search-panel', { item: video });
        }, 'ent-search-video');
      });
    }
    if (!creators.length && !videos.length) {
      const empty = document.createElement('p');
      empty.className = 'ent-search-empty';
      empty.textContent = 'No creators or loaded videos match.';
      searchPanel.append(empty);
    }
    addOption('Search YouTube for “' + text + '”', 'Find videos from all of YouTube', null, () => {
      submitSearchQuery(text, true);
    }, 'ent-search-all');
    searchPanel.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function submitSearchQuery(query, skipCreator) {
    const text = String(query || '').trim();
    if (!text) return;
    if (!skipCreator) {
      const exact = creatorCatalog.find((item) => item.label.toLowerCase() === text.toLowerCase() || item.creator.toLowerCase() === text.toLowerCase());
      if (exact) {
        chooseCreator(exact.channelId);
        return;
      }
    }
    hideSearchPanel();
    hub.classList.remove('ent-search-expanded');
    markTopic(null);
    runSearch(text);
  }

  function markTopic(name) {
    topicButtons.forEach((button) => {
      if (!button.dataset.topic) return;
      const on = button.dataset.topic === name || (!name && button.dataset.topic === 'All');
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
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

  function isShortVideo(video) {
    if (!video || typeof video !== 'object') return false;
    if (video.isShort === true) return true;
    const raw = video.lengthSeconds !== undefined ? video.lengthSeconds
      : video.duration !== undefined ? video.duration
      : video.dur !== undefined ? video.dur : undefined;
    const seconds = Number(raw);
    return Number.isFinite(seconds) && seconds > 0 && seconds <= SHORTS_LIMIT;
  }

  // Shorts have their own page, so by default they never show in the home rows,
  // suggested videos, search results or Up next. The short video filter setting
  // can turn this off. The Hide shorts switch only controls the Shorts page.
  function canShowVideo(video) {
    return !shortFilterOn || !isShortVideo(video);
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

  function setStatus(text, linkHref, linkText) {
    statusEl.replaceChildren();
    statusEl.append(document.createTextNode(text));
    if (linkHref) {
      statusEl.append(document.createTextNode(' '));
      const link = document.createElement('a');
      link.className = 'ent-results-link';
      link.href = linkHref;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = linkText || 'Open YouTube search ↗';
      statusEl.append(link);
    }
  }

  function announce(text) {
    if (!playerStatus) return;
    playerStatus.textContent = '';
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => { playerStatus.textContent = text; }, 40);
  }

  function fallbackCopy(text) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true, () => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function watchFrameTitle() {
    if (!ytPlayer || !ytReady || typeof ytPlayer.getIframe !== 'function') return;
    const frame = ytPlayer.getIframe();
    if (!frame) return;
    if (watchedFrame !== frame) {
      if (frameTitleObserver) frameTitleObserver.disconnect();
      watchedFrame = frame;
      if (typeof MutationObserver === 'function') {
        frameTitleObserver = new MutationObserver(() => {
          const want = currentVideo.title || 'YouTube video';
          if (frame.title !== want) frame.title = want;
        });
        frameTitleObserver.observe(frame, { attributes: true, attributeFilter: ['title'] });
      }
    }
    const title = currentVideo.title || 'YouTube video';
    if (frame.title !== title) frame.title = title;
  }

  function updatePlayerLabels() {
    const title = currentVideo.title || 'YouTube video';
    if (nowPlayer) nowPlayer.setAttribute('aria-label', 'YouTube video player: ' + title);
    if (facade) facade.setAttribute('aria-label', 'Play: ' + title);
    if (miniTitle) miniTitle.textContent = title;
    if (miniHit) miniHit.setAttribute('aria-label', 'Back to big player: ' + title);
    if (miniBack) miniBack.setAttribute('aria-label', 'Back to big player: ' + title);
    watchFrameTitle();
  }

  function activeFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function isNativeFullscreen() {
    return activeFullscreenElement() === playerWrap;
  }

  function playerIframe() {
    if (ytFrame) return ytFrame;
    if (ytPlayer && typeof ytPlayer.getIframe === 'function') {
      try { return ytPlayer.getIframe(); } catch (e) {}
    }
    return null;
  }

  // The YouTube player has its own fullscreen button. When it is used, the
  // browser makes the embedded player iframe fullscreen, so the parent page
  // sees the iframe as the fullscreen element.
  function isYtNativeFullscreen() {
    const active = activeFullscreenElement();
    if (!active || active === playerWrap) return false;
    const frame = playerIframe();
    if (frame && (active === frame || active === frame.parentNode)) return true;
    return active.tagName === 'IFRAME' && !!nowPlayer && nowPlayer.contains(active);
  }

  function isFullscreen() {
    return fallbackFs || isNativeFullscreen() || isYtNativeFullscreen();
  }

  function videoAtEnd() {
    if (!ytPlayer || typeof ytPlayer.getDuration !== 'function') return false;
    try {
      const dur = Number(ytPlayer.getDuration()) || 0;
      const pos = Number(ytPlayer.getCurrentTime()) || 0;
      return dur > 0 && pos >= dur - 1;
    } catch (e) {
      return false;
    }
  }

  function setPlayIcon(isPlaying) {
    playing = !!isPlaying;
    if (miniPlay) {
      miniPlay.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
      miniPlay.title = playing ? 'Pause' : 'Play';
      setIconHidden(miniPlay.querySelector('.ent-mini-ic-play'), playing);
      setIconHidden(miniPlay.querySelector('.ent-mini-ic-pause'), !playing);
    }
    if (!ctlPlay) return;
    ctlPlay.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    ctlPlay.title = (playing ? 'Pause' : 'Play') + ' (Space or K)';
    setIconHidden(ctlPlay.querySelector('.ent-ic-play'), playing);
    setIconHidden(ctlPlay.querySelector('.ent-ic-pause'), !playing);
  }

  function setIconHidden(icon, hide) {
    if (!icon) return;
    if (hide) icon.setAttribute('hidden', '');
    else icon.removeAttribute('hidden');
  }

  function updateControls() {
    const ready = ytReady;
    ctlBack.disabled = !ready;
    ctlForward.disabled = !ready;
    ctlMute.disabled = !ready;
    ctlCaptions.disabled = !ready;
    ctlFullscreen.disabled = !ready;
    ctlPlay.disabled = ytLoading || ytFailed;
    if (miniPlay) miniPlay.disabled = ytLoading || ytFailed;
    ctlMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
    ctlMute.title = (muted ? 'Unmute' : 'Mute') + ' (M)';
    setIconHidden(ctlMute.querySelector('.ent-ic-vol'), muted);
    setIconHidden(ctlMute.querySelector('.ent-ic-vol-off'), !muted);
    ctlCaptions.setAttribute('aria-pressed', captionsApplied ? 'true' : 'false');
    const fsLabel = isFullscreen() ? 'Exit fullscreen' : 'Fullscreen';
    ctlFullscreen.setAttribute('aria-label', fsLabel);
    ctlFullscreen.title = fsLabel + ' (F)';
    if (ctlAutoplay) {
      ctlAutoplay.setAttribute('aria-pressed', autoplayNext ? 'true' : 'false');
      ctlAutoplay.title = 'Autoplay next: ' + (autoplayNext ? 'on' : 'off') + ' (click to ' + (autoplayNext ? 'turn off' : 'turn on') + ')';
    }
    if (autoplayTop) {
      autoplayTop.setAttribute('aria-checked', autoplayNext ? 'true' : 'false');
      autoplayTop.classList.toggle('is-on', autoplayNext);
      autoplayTop.title = 'Autoplay next: ' + (autoplayNext ? 'on' : 'off');
    }
    setPlayIcon(playing);
  }

  function getOrigin() {
    const origin = window.location.origin;
    return /^https?:\/\//.test(origin) ? origin : undefined;
  }

  function loadYtApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      let attempt = 0;
      let script = null;
      let timer = 0;
      let done = false;
      const fail = (error) => {
        if (done) return;
        clearTimeout(timer);
        if (script && script.parentNode) script.parentNode.removeChild(script);
        script = null;
        attempt++;
        if (attempt < 2) {
          start();
        } else {
          done = true;
          ytApiPromise = null;
          reject(error);
        }
      };
      const start = () => {
        script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => fail(new Error('Could not load the YouTube player'));
        timer = setTimeout(() => fail(new Error('YouTube player timeout')), YT_API_TIMEOUT);
        document.head.appendChild(script);
      };
      window.onYouTubeIframeAPIReady = function () {
        if (done) return;
        clearTimeout(timer);
        script = null;
        if (typeof previous === 'function') {
          try { previous(); } catch (e) {}
        }
        if (window.YT && window.YT.Player) {
          done = true;
          resolve();
        } else {
          fail(new Error('Bad YouTube player'));
        }
      };
      start();
    });
    return ytApiPromise;
  }

  function clearYtReadyTimer() {
    clearTimeout(ytReadyTimer);
    ytReadyTimer = 0;
  }

  function showPlayerLink(info, text) {
    if (!nowPlayer) return;
    const old = nowPlayer.querySelector('.ent-player-link');
    if (old) old.remove();
    const box = document.createElement('div');
    box.className = 'ent-player-link';
    const msg = document.createElement('p');
    msg.className = 'ent-player-link-text';
    msg.textContent = text;
    const link = document.createElement('a');
    link.className = 'ent-watch';
    link.href = 'https://www.youtube.com/watch?v=' + info.id;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Watch on YouTube';
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = ' ↗';
    link.append(arrow);
    box.append(msg, link);
    nowPlayer.append(box);
  }

  function stopStartWatch() {
    clearTimeout(ytStartTimer);
    ytStartTimer = 0;
    if (ytStartOverlay) ytStartOverlay.hidden = true;
  }

  function getPlayerStateValue() {
    if (!ytPlayer || typeof ytPlayer.getPlayerState !== 'function') return -1;
    try { return ytPlayer.getPlayerState(); } catch (e) { return -1; }
  }

  function playerVideoId() {
    if (ytPlayer && typeof ytPlayer.getVideoData === 'function') {
      try {
        const data = ytPlayer.getVideoData();
        if (data && VIDEO_ID.test(data.video_id || '')) return data.video_id;
      } catch (e) {}
    }
    return loadedVideoId || '';
  }

  function saveCurrentProgress() {
    if (!ytReady || !ytPlayer) return;
    const state = getPlayerStateValue();
    if (state !== 0 && state !== 1 && state !== 2) return;
    const id = playerVideoId();
    if (!id) return;
    let pos = 0;
    let dur = 0;
    try { pos = Number(ytPlayer.getCurrentTime()) || 0; } catch (e) {}
    try { dur = Number(ytPlayer.getDuration()) || 0; } catch (e) {}
    if (!(dur > 0)) return;
    writeProgress(id, pos, dur, state === 0);
  }

  function startProgressTicker() {
    if (progressTimer) return;
    progressTimer = setInterval(() => {
      if (ytReady && ytPlayer && getPlayerStateValue() === 1) saveCurrentProgress();
    }, PROGRESS_TICK);
  }

  function stopProgressTicker() {
    clearInterval(progressTimer);
    progressTimer = 0;
  }

  function hideResumeNotice() {
    clearTimeout(resumeNoticeTimer);
    resumeNoticeTimer = 0;
    if (resumeToast) resumeToast.hidden = true;
  }

  function showResumeNotice() {
    if (!resumeToast) return;
    resumeToast.hidden = false;
    clearTimeout(resumeNoticeTimer);
    resumeNoticeTimer = setTimeout(() => {
      resumeNoticeTimer = 0;
      resumeToast.hidden = true;
    }, RESUME_NOTICE_MS);
  }

  function onResumeRestart() {
    hideResumeNotice();
    pendingResume = null;
    clearSavedProgress(currentVideo.id);
    if (ytFailed) {
      renderFallback(currentVideo, 0);
      announce('Started from the beginning');
      return;
    }
    if (!ytReady || !ytPlayer) return;
    stopStartWatch();
    playerWanted = true;
    loadedVideoId = currentVideo.id;
    playerStartedId = currentVideo.id;
    playerStartAt = 0;
    captionsApplied = false;
    captionsPending = false;
    clearTimeout(captionsTimer);
    updateControls();
    try { ytPlayer.loadVideoById(currentVideo.id, 0); } catch (e) {}
    updatePlayerLabels();
    scheduleStartCheck();
    announce('Started from the beginning');
  }

  function showStartOverlay(message) {
    if (ytFailed || !ytReady || !ytPlayer) return;
    if (!ytStartOverlay) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ent-player-start';
      btn.setAttribute('aria-label', 'Tap to play this video');
      const icon = document.createElement('span');
      icon.className = 'ent-player-start-icon';
      icon.setAttribute('aria-hidden', 'true');
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M8 5v14l11-7z');
      svg.append(path);
      icon.append(svg);
      const label = document.createElement('span');
      label.className = 'ent-player-start-text';
      label.textContent = 'Tap to play';
      btn.append(icon, label);
      btn.addEventListener('click', onStartOverlayClick);
      ytStartOverlay = btn;
    }
    if (facade && facade.parentNode) facade.remove();
    if (!ytStartOverlay.isConnected) nowPlayer.append(ytStartOverlay);
    if (ytStartOverlay.hidden) {
      ytStartOverlay.hidden = false;
      setPlayIcon(false);
      if (message) announce(message);
    }
  }

  function onStartOverlayClick() {
    if (!ytReady || !ytPlayer) return;
    stopStartWatch();
    playerWanted = true;
    captionsApplied = false;
    captionsPending = false;
    clearTimeout(captionsTimer);
    updateControls();
    let startAt = 0;
    try { startAt = Number(ytPlayer.getCurrentTime()) || 0; } catch (e) {}
    if (startAt < 0.5 && pendingResume && pendingResume.id === currentVideo.id && pendingResume.start > 0) startAt = pendingResume.start;
    if (startAt > 0.5) showResumeNotice();
    loadedVideoId = currentVideo.id;
    playerStartedId = currentVideo.id;
    playerStartAt = startAt > 0.5 ? Math.floor(startAt) : 0;
    try {
      if (typeof ytPlayer.loadVideoById === 'function') {
        if (startAt > 0.5) ytPlayer.loadVideoById(currentVideo.id, playerStartAt);
        else ytPlayer.loadVideoById(currentVideo.id);
      } else {
        ytPlayer.playVideo();
      }
    } catch (e) {}
    updatePlayerLabels();
    scheduleStartCheck();
  }

  function scheduleStartCheck() {
    clearTimeout(ytStartTimer);
    ytStartTimer = setTimeout(() => {
      ytStartTimer = 0;
      if (ytFailed || !ytReady || !playerWanted) return;
      if (nowPlayer.querySelector('.ent-player-link')) return;
      const state = getPlayerStateValue();
      if (state === 1 || state === 2 || state === 3) return;
      showStartOverlay('The video did not start. Tap to play.');
    }, YT_START_CHECK);
  }

  function createEmbedFrame(id, autoplay, start) {
    const frame = document.createElement('iframe');
    const params = ['rel=0', 'playsinline=1', 'enablejsapi=1', 'autoplay=' + (autoplay ? '1' : '0'), 'mute=' + (muted ? '1' : '0')];
    if (start > 0) params.push('start=' + Math.floor(start));
    const origin = getOrigin();
    if (origin) params.push('origin=' + encodeURIComponent(origin));
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?' + params.join('&');
    frame.title = currentVideo.title || 'YouTube video player';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    return frame;
  }

  function detachYtPlayer() {
    const old = ytPlayer;
    ytPlayer = null;
    ytFrame = null;
    loadedVideoId = '';
    playerStartAt = 0;
    stopProgressTicker();
    if (frameTitleObserver) {
      frameTitleObserver.disconnect();
      frameTitleObserver = null;
      watchedFrame = null;
    }
    if (old && typeof old.destroy === 'function') {
      try { old.destroy(); } catch (e) {}
    }
  }

  function renderFallback(info, start) {
    clearYtReadyTimer();
    stopStartWatch();
    ytGen++;
    detachYtPlayer();
    ytReady = false;
    ytFailed = true;
    ytLoading = false;
    ytPrepared = false;
    playerWanted = false;
    pendingResume = null;
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + info.id + '?rel=0&autoplay=1&playsinline=1' + (muted ? '&mute=1' : '') + (start > 0 ? '&start=' + Math.floor(start) : '');
    frame.title = info.title || 'YouTube video player';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    nowPlayer.replaceChildren(frame);
    ytFrame = frame;
    nowPlayer.tabIndex = 0;
    updateControls();
    announce('The extra player controls are not available right now. Use the buttons in the video.');
  }

  function failToPlainEmbed(gen) {
    if (gen !== ytGen) return;
    ytGen++;
    clearYtReadyTimer();
    stopStartWatch();
    stopProgressTicker();
    ytPlayer = null;
    ytReady = false;
    ytLoading = false;
    ytFailed = true;
    ytPrepared = false;
    playerWanted = false;
    pendingResume = null;
    loadedVideoId = '';
    if (frameTitleObserver) {
      frameTitleObserver.disconnect();
      frameTitleObserver = null;
      watchedFrame = null;
    }
    nowPlayer.tabIndex = 0;
    updateControls();
    announce('The extra player controls are not available right now. Use the buttons in the video.');
  }

  function abortPrepare(gen) {
    if (gen !== ytGen) return;
    ytGen++;
    clearYtReadyTimer();
    ytLoading = false;
    ytReady = false;
    ytPrepared = false;
    playerStartedId = null;
    loadedVideoId = '';
    const frame = ytFrame;
    ytFrame = null;
    ytPlayer = null;
    if (frame && frame.parentNode) frame.remove();
    if (playerWanted) {
      const start = pendingResume && pendingResume.id === currentVideo.id ? pendingResume.start : 0;
      renderFallback(currentVideo, start);
      return;
    }
    updateControls();
  }

  function failAttach(gen) {
    if (gen !== ytGen) return;
    if (ytPrepared) {
      abortPrepare(gen);
      return;
    }
    failToPlainEmbed(gen);
  }

  function attachYtPlayer(gen) {
    if (gen !== ytGen || !ytFrame || ytPlayer) return;
    if (!(window.YT && window.YT.Player)) {
      failAttach(gen);
      return;
    }
    const frame = ytFrame;
    try {
      ytPlayer = new window.YT.Player(frame, {
        events: {
          onReady: () => onPlayerReady(gen),
          onStateChange: (event) => onPlayerStateChange(event, gen),
          onApiChange: () => onPlayerApiChange(gen),
          onAutoplayBlocked: () => onAutoplayBlocked(gen),
          onError: () => onPlayerError(gen)
        }
      });
    } catch (e) {
      ytPlayer = null;
      failAttach(gen);
    }
  }

  function startPlayer(info, start) {
    if (ytLoading || ytReady) return;
    clearYtReadyTimer();
    stopStartWatch();
    ytGen++;
    detachYtPlayer();
    const gen = ytGen;
    ytPrepared = false;
    ytLoading = true;
    ytFailed = false;
    playerWanted = true;
    playerStartedId = info.id;
    loadedVideoId = info.id;
    playerStartAt = start > 0 ? Math.floor(start) : 0;
    const frame = createEmbedFrame(info.id, true, playerStartAt);
    ytFrame = frame;
    nowPlayer.replaceChildren(frame);
    nowPlayer.tabIndex = 0;
    updateControls();
    updatePlayerLabels();
    ytReadyTimer = setTimeout(() => {
      if (gen !== ytGen || ytReady) return;
      failAttach(gen);
    }, YT_PLAYER_WAIT);
    if (window.YT && window.YT.Player) {
      attachYtPlayer(gen);
      return;
    }
    loadYtApi().then(() => {
      if (gen !== ytGen || ytReady || ytPlayer) return;
      attachYtPlayer(gen);
    }).catch(() => {
      if (gen !== ytGen) return;
      failAttach(gen);
    });
  }

  function prepareIosPlayer() {
    if (!IS_IOS || ytFrame || ytPlayer || ytLoading || ytReady || ytFailed) return;
    clearYtReadyTimer();
    stopStartWatch();
    ytGen++;
    detachYtPlayer();
    const gen = ytGen;
    ytPrepared = true;
    ytLoading = true;
    playerStartedId = currentVideo.id;
    loadedVideoId = currentVideo.id;
    playerStartAt = 0;
    const frame = createEmbedFrame(currentVideo.id, false, 0);
    ytFrame = frame;
    nowPlayer.insertBefore(frame, nowPlayer.firstChild);
    updatePlayerLabels();
    updateControls();
    ytReadyTimer = setTimeout(() => {
      if (gen !== ytGen || ytReady) return;
      failAttach(gen);
    }, YT_PLAYER_WAIT);
    loadYtApi().then(() => {
      if (gen !== ytGen || !ytFrame || ytPlayer) return;
      attachYtPlayer(gen);
    }).catch(() => {
      if (gen !== ytGen) return;
      failAttach(gen);
    });
  }

  function onPlayerReady(gen) {
    if (gen !== ytGen || !ytPlayer) return;
    clearYtReadyTimer();
    ytLoading = false;
    ytReady = true;
    ytPrepared = false;
    try {
      if (muted) ytPlayer.mute();
      else ytPlayer.unMute();
    } catch (e) {}
    updateControls();
    updatePlayerLabels();
    if (playerWanted) {
      if (facade && facade.parentNode) facade.remove();
      const startId = currentVideo.id;
      const wantStart = pendingResume && pendingResume.id === startId ? pendingResume.start : 0;
      if (startId && typeof ytPlayer.loadVideoById === 'function' && (startId !== playerStartedId || (wantStart > 0 && wantStart !== playerStartAt))) {
        playerStartedId = startId;
        loadedVideoId = startId;
        playerStartAt = wantStart > 0 ? Math.floor(wantStart) : 0;
        try {
          if (wantStart > 0) ytPlayer.loadVideoById(startId, playerStartAt);
          else ytPlayer.loadVideoById(startId);
        } catch (e) {}
      } else {
        try { ytPlayer.playVideo(); } catch (e) {}
      }
      scheduleStartCheck();
    }
    updatePlayerLabels();
    if (focusPlayerOnReady) {
      focusPlayerOnReady = false;
      nowPlayer.focus({ preventScroll: true });
    }
  }

  function onPlayerStateChange(event, gen) {
    if (gen !== ytGen) return;
    updatePlayerLabels();
    const state = event.data;
    if (state === 1) {
      stopStartWatch();
      clearAutoplayPending();
      const errorBox = nowPlayer.querySelector('.ent-player-link');
      if (errorBox) errorBox.remove();
      const videoId = playerVideoId();
      const resumed = !!(pendingResume && pendingResume.id === videoId && pendingResume.start > 0);
      if (pendingResume && pendingResume.id === videoId) pendingResume = null;
      if (resumed) announce('Playing from where you stopped');
      else if (!playing) announce('Playing');
      setPlayIcon(true);
      if (captionsPref && !captionsApplied) setCaptions(true, false);
      startProgressTicker();
    } else if (state === 3) {
      stopStartWatch();
    } else if (state === 2) {
      stopStartWatch();
      stopProgressTicker();
      saveCurrentProgress();
      setPlayIcon(false);
      announce('Paused');
    } else if (state === 0) {
      stopStartWatch();
      stopProgressTicker();
      saveCurrentProgress();
      if (pendingResume && pendingResume.id === playerVideoId()) pendingResume = null;
      setPlayIcon(false);
      hideResumeNotice();
      announce('Video ended');
      handleVideoEnded();
    } else if ((state === -1 || state === 5) && playerWanted) {
      scheduleStartCheck();
    }
  }

  function onAutoplayBlocked(gen) {
    if (gen !== ytGen) return;
    clearTimeout(ytStartTimer);
    ytStartTimer = 0;
    showStartOverlay('Autoplay was blocked. Tap to play.');
  }

  function onPlayerError(gen) {
    if (gen !== ytGen) return;
    ytLoading = false;
    playerWanted = false;
    pendingResume = null;
    stopStartWatch();
    stopProgressTicker();
    hideResumeNotice();
    updatePlayerLabels();
    showPlayerLink(currentVideo, 'This video could not play on the page.');
    announce('This video could not play on the page. Watch it on YouTube.');
  }

  function getCaptionTracks() {
    if (!ytReady || !ytPlayer) return [];
    let tracks = null;
    try { tracks = ytPlayer.getOption('captions', 'tracklist'); } catch (e) {}
    if ((!tracks || !tracks.length) && typeof ytPlayer.getVideoData === 'function') {
      try {
        const data = ytPlayer.getVideoData();
        if (data && Array.isArray(data.captionTracks)) tracks = data.captionTracks;
      } catch (e) {}
    }
    return Array.isArray(tracks) ? tracks : [];
  }

  function pickCaptionTrack(tracks) {
    for (let i = 0; i < tracks.length; i++) {
      if (/^en(-|_|$)/i.test(String(tracks[i].languageCode || ''))) return tracks[i];
    }
    return tracks[0];
  }

  function tryTurnCaptionsOn() {
    if (!ytReady || !ytPlayer) return false;
    const tracks = getCaptionTracks();
    if (!tracks.length) return false;
    try {
      ytPlayer.setOption('captions', 'track', pickCaptionTrack(tracks));
      captionsApplied = true;
      captionsPending = false;
      clearTimeout(captionsTimer);
      if (captionsAnnounce) {
        captionsAnnounce = false;
        announce('Captions on');
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function setCaptions(on, announceResult) {
    captionsPref = !!on;
    try { localStorage.setItem(CAPTIONS_KEY, captionsPref ? '1' : '0'); } catch (e) {}
    updateControls();
    syncSettingsUi();
    if (!ytReady || !ytPlayer) {
      captionsPending = false;
      captionsAnnounce = false;
      if (announceResult) announce(captionsPref ? 'Captions on' : 'Captions off');
      return;
    }
    captionsAnnounce = !!announceResult;
    clearTimeout(captionsTimer);
    if (!on) {
      captionsApplied = false;
      captionsPending = false;
      captionsAnnounce = false;
      try { ytPlayer.setOption('captions', 'track', {}); } catch (e) {}
      updateControls();
      if (announceResult) announce('Captions off');
      return;
    }
    captionsPending = true;
    if (tryTurnCaptionsOn()) {
      updateControls();
      return;
    }
    try {
      if (typeof ytPlayer.loadModule === 'function') ytPlayer.loadModule('captions');
    } catch (e) {}
    updateControls();
    captionsTimer = setTimeout(() => {
      if (!captionsPref || captionsApplied) return;
      if (tryTurnCaptionsOn()) {
        updateControls();
        return;
      }
      captionsPref = false;
      try { localStorage.setItem(CAPTIONS_KEY, '0'); } catch (e) {}
      captionsPending = false;
      updateControls();
      syncSettingsUi();
      if (captionsAnnounce) {
        captionsAnnounce = false;
        announce('Captions are not available for this video.');
      }
    }, 3000);
  }

  function onPlayerApiChange(gen) {
    if (gen !== ytGen) return;
    if (captionsPref && !captionsApplied) {
      if (tryTurnCaptionsOn()) updateControls();
    }
  }

  function toggleCaptions() {
    if (!ytReady) return;
    setCaptions(!captionsPref, true);
  }

  function isPlayingState() {
    if (!ytReady || !ytPlayer || typeof ytPlayer.getPlayerState !== 'function') return false;
    try {
      const state = ytPlayer.getPlayerState();
      return state === 1 || state === 3;
    } catch (e) { return false; }
  }

  function togglePlay() {
    if (ytFailed) return;
    if (!ytReady) {
      if (ytLoading) return;
      playVideo(currentVideo.id, currentVideo.title, currentVideo.author, 'featured');
      return;
    }
    if (isPlayingState()) {
      stopStartWatch();
      try { ytPlayer.pauseVideo(); } catch (e) {}
      return;
    }
    clearAutoplayPending();
    playerWanted = true;
    stopStartWatch();
    if (facade && facade.parentNode) facade.remove();
    let current = 0;
    try { current = Number(ytPlayer.getCurrentTime()) || 0; } catch (e) {}
    const resumeAt = current < 0.5 && pendingResume && pendingResume.id === currentVideo.id && pendingResume.start > 0 ? Math.floor(pendingResume.start) : 0;
    try {
      if (resumeAt > 0 && typeof ytPlayer.loadVideoById === 'function') {
        loadedVideoId = currentVideo.id;
        playerStartedId = currentVideo.id;
        playerStartAt = resumeAt;
        showResumeNotice();
        ytPlayer.loadVideoById(currentVideo.id, resumeAt);
      } else {
        if (getPlayerStateValue() === 0) ytPlayer.seekTo(0, true);
        ytPlayer.playVideo();
      }
    } catch (e) {}
    scheduleStartCheck();
  }

  function setMutedSetting(on, announceChange) {
    muted = !!on;
    try { localStorage.setItem(VIDEO_MUTE_KEY, muted ? '1' : '0'); } catch (e) {}
    if (ytReady && ytPlayer) {
      try { if (muted) ytPlayer.mute(); else ytPlayer.unMute(); } catch (e) {}
    }
    updateControls();
    syncSettingsUi();
    if (announceChange) announce(muted ? 'Muted' : 'Unmuted');
  }

  function toggleMute() {
    if (!ytReady) return;
    setMutedSetting(!muted, true);
  }

  function changeVolume(delta) {
    if (!ytReady) return;
    let current = volume;
    try {
      const value = ytPlayer.getVolume();
      if (typeof value === 'number' && isFinite(value)) current = value;
    } catch (e) {}
    const next = Math.max(0, Math.min(100, Math.round(current + delta)));
    volume = next;
    try { ytPlayer.setVolume(next); } catch (e) {}
    if (muted && delta > 0) {
      muted = false;
      try { localStorage.setItem(VIDEO_MUTE_KEY, '0'); } catch (e) {}
      try { ytPlayer.unMute(); } catch (e) {}
    }
    updateControls();
    announce('Volume ' + next + '%');
  }

  function clockText(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const s = total % 60;
    const m = Math.floor(total / 60) % 60;
    const h = Math.floor(total / 3600);
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  function seekTo(seconds) {
    if (!ytReady) return;
    const next = Math.max(0, seconds);
    try { ytPlayer.seekTo(next, true); } catch (e) {}
    announce('Seek to ' + clockText(next));
  }

  function seekBy(delta) {
    if (!ytReady) return;
    let current = 0;
    let duration = 0;
    try { current = Number(ytPlayer.getCurrentTime()) || 0; } catch (e) {}
    try { duration = Number(ytPlayer.getDuration()) || 0; } catch (e) {}
    let next = Math.max(0, current + delta);
    if (duration > 0) next = Math.min(duration, next);
    seekTo(next);
  }

  function seekPercent(digit) {
    if (!ytReady) return;
    let duration = 0;
    try { duration = Number(ytPlayer.getDuration()) || 0; } catch (e) {}
    if (!(duration > 0)) return;
    seekTo(duration * (digit / 10));
  }

  function onFsTouchMove(event) {
    if (!fallbackFs) return;
    event.preventDefault();
  }

  function setBackgroundHidden(on) {
    if (!on) {
      while (fsHidden.length) {
        const item = fsHidden.pop();
        item.el.inert = item.inert;
        if (item.aria === null) item.el.removeAttribute('aria-hidden');
        else item.el.setAttribute('aria-hidden', item.aria);
      }
      return;
    }
    if (fsHidden.length) return;
    const skip = /^(SCRIPT|STYLE|LINK|META|NOSCRIPT|TEMPLATE)$/;
    let node = playerWrap;
    while (node && node.parentElement && node !== document.body) {
      const parent = node.parentElement;
      const kids = parent.children;
      for (let i = 0; i < kids.length; i++) {
        const child = kids[i];
        if (child === node || skip.test(child.tagName)) continue;
        if (child.inert === true && child.getAttribute('aria-hidden') === 'true') continue;
        fsHidden.push({ el: child, inert: child.inert, aria: child.getAttribute('aria-hidden') });
        child.inert = true;
        child.setAttribute('aria-hidden', 'true');
      }
      node = parent;
    }
  }

  function lockPage(on) {
    const root = document.documentElement;
    if (on) {
      fsSavedScroll = window.scrollY || window.pageYOffset || 0;
      root.classList.add('ent-fs-open');
      setBackgroundHidden(true);
      if (!fsTouchOn) {
        document.addEventListener('touchmove', onFsTouchMove, { passive: false });
        fsTouchOn = true;
      }
      return;
    }
    root.classList.remove('ent-fs-open');
    setBackgroundHidden(false);
    if (fsTouchOn) {
      document.removeEventListener('touchmove', onFsTouchMove);
      fsTouchOn = false;
    }
    const y = window.scrollY || window.pageYOffset || 0;
    if (Math.abs(y - fsSavedScroll) > 1) {
      try { window.scrollTo(0, fsSavedScroll); } catch (e) {}
    }
  }

  function enterFallbackFullscreen() {
    if (fallbackFs || isNativeFullscreen()) return;
    clearTimeout(fsCheckTimer);
    fsCheckTimer = 0;
    fallbackFs = true;
    if (playerWrap.parentNode) {
      const wrapHeight = playerWrap.getBoundingClientRect().height;
      fsSpacer = document.createElement('div');
      fsSpacer.className = 'ent-fs-spacer';
      fsSpacer.setAttribute('aria-hidden', 'true');
      fsSpacer.style.height = Math.round(wrapHeight * 100) / 100 + 'px';
      playerWrap.parentNode.insertBefore(fsSpacer, playerWrap);
    }
    playerWrap.classList.add('ent-fs', 'ent-fs-fallback');
    lockPage(true);
    updateControls();
    wasFullscreen = true;
    nowPlayer.focus({ preventScroll: true });
    announce('Fullscreen on');
  }

  function fullscreenForAutoplay() {
    if (fallbackFs) return 'fallback';
    if (isNativeFullscreen()) return 'page';
    if (isYtNativeFullscreen() || ytNativeFs) return 'yt';
    return autoplayFsMode;
  }

  function stopKeepFullscreen() {
    keepFsMode = '';
    keepFsBusy = false;
    clearTimeout(keepFsTimer);
    keepFsTimer = 0;
  }

  // After autoplay swaps the video, put fullscreen back the way it was. Native
  // fullscreen (the page's own or the YouTube player iframe) needs a fresh tap
  // in most browsers. If the browser refuses, use the page's own fullscreen
  // player view instead, which needs no tap.
  function startKeepFullscreen(mode) {
    stopKeepFullscreen();
    if (!mode) return;
    keepFsMode = mode;
    const nonce = ++keepFsNonce;
    let verifyLeft = 1;
    let attemptsLeft = 2;
    const isKept = () => {
      if (keepFsMode === 'fallback') return fallbackFs;
      if (keepFsMode === 'page') return fallbackFs || isNativeFullscreen();
      return fallbackFs || isYtNativeFullscreen() || isNativeFullscreen();
    };
    const finish = () => {
      if (nonce === keepFsNonce) stopKeepFullscreen();
    };
    const fallBack = () => {
      finish();
      if (!fallbackFs && !isNativeFullscreen()) enterFallbackFullscreen();
    };
    const check = () => {
      keepFsTimer = 0;
      if (nonce !== keepFsNonce) return;
      if (keepFsMode === 'fallback') {
        finish();
        if (!fallbackFs && !isNativeFullscreen() && !isYtNativeFullscreen()) enterFallbackFullscreen();
        return;
      }
      if (isKept()) {
        if (verifyLeft > 0) {
          verifyLeft--;
          keepFsTimer = setTimeout(check, 700);
        } else {
          finish();
        }
        return;
      }
      if (attemptsLeft <= 0) {
        fallBack();
        return;
      }
      if (keepFsBusy) {
        keepFsTimer = setTimeout(check, 300);
        return;
      }
      attemptsLeft--;
      const target = keepFsMode === 'yt' ? playerIframe() : playerWrap;
      const request = target && (target.requestFullscreen || target.webkitRequestFullscreen);
      if (!request) {
        fallBack();
        return;
      }
      keepFsBusy = true;
      let settled = false;
      const fail = () => {
        if (settled) return;
        settled = true;
        keepFsBusy = false;
        if (nonce !== keepFsNonce) return;
        if (isKept()) {
          keepFsTimer = setTimeout(check, 300);
          return;
        }
        fallBack();
      };
      let result = null;
      try {
        result = request.call(target);
      } catch (e) {
        fail();
        return;
      }
      if (result && typeof result.then === 'function') {
        result.then(() => {
          if (settled) return;
          settled = true;
          keepFsBusy = false;
          if (nonce !== keepFsNonce) return;
          verifyLeft = 1;
          keepFsTimer = setTimeout(check, 600);
        }, fail);
      } else {
        settled = true;
        keepFsBusy = false;
        if (nonce !== keepFsNonce) return;
        verifyLeft = 1;
        keepFsTimer = setTimeout(check, 350);
      }
      setTimeout(() => { if (!settled) fail(); }, 900);
    };
    keepFsTimer = setTimeout(check, 400);
  }

  function exitFallbackFullscreen() {
    if (!fallbackFs) return;
    stopKeepFullscreen();
    clearTimeout(fsCheckTimer);
    fsCheckTimer = 0;
    fallbackFs = false;
    playerWrap.classList.remove('ent-fs', 'ent-fs-fallback');
    if (fsSpacer && fsSpacer.parentNode) fsSpacer.parentNode.removeChild(fsSpacer);
    fsSpacer = null;
    lockPage(false);
    updateControls();
    if (wasFullscreen) {
      wasFullscreen = false;
      announce('Fullscreen off');
    }
    if (ytReady) ctlFullscreen.focus({ preventScroll: true });
  }

  function toggleFullscreen() {
    if (!ytReady) return;
    if (miniActive) {
      restoreMiniPlayer();
      return;
    }
    if (fallbackFs) {
      exitFallbackFullscreen();
      return;
    }
    try {
      const active = activeFullscreenElement();
      if (active) {
        stopKeepFullscreen();
        clearTimeout(fsCheckTimer);
        fsCheckTimer = 0;
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document);
        return;
      }
      const request = playerWrap.requestFullscreen || playerWrap.webkitRequestFullscreen;
      if (!request) {
        enterFallbackFullscreen();
        return;
      }
      let result = null;
      try {
        result = request.call(playerWrap);
      } catch (e) {
        enterFallbackFullscreen();
        return;
      }
      const onFail = () => {
        if (!isNativeFullscreen() && !fallbackFs) enterFallbackFullscreen();
      };
      if (result && typeof result.then === 'function') {
        result.then(() => {}, onFail);
      }
      clearTimeout(fsCheckTimer);
      fsCheckTimer = setTimeout(() => {
        fsCheckTimer = 0;
        if (!fallbackFs && !isNativeFullscreen()) enterFallbackFullscreen();
      }, 600);
    } catch (e) {
      enterFallbackFullscreen();
    }
  }

  function onFullscreenChange() {
    const native = isNativeFullscreen();
    const ytNative = isYtNativeFullscreen();
    if (ytNative) {
      ytNativeFs = true;
      clearTimeout(fsCheckTimer);
      fsCheckTimer = 0;
      if (!fallbackFs) playerWrap.classList.remove('ent-fs');
      wasFullscreen = false;
      updateControls();
      nowPlayer.focus({ preventScroll: true });
      return;
    }
    const leftYtNative = ytNativeFs;
    ytNativeFs = false;
    if (!native && fallbackFs) return;
    if (native) {
      clearTimeout(fsCheckTimer);
      fsCheckTimer = 0;
      const switched = fallbackFs;
      if (fallbackFs) {
        fallbackFs = false;
        playerWrap.classList.remove('ent-fs-fallback');
        if (fsSpacer && fsSpacer.parentNode) fsSpacer.parentNode.removeChild(fsSpacer);
        fsSpacer = null;
        lockPage(false);
      }
      playerWrap.classList.add('ent-fs');
      updateControls();
      wasFullscreen = true;
      nowPlayer.focus({ preventScroll: true });
      if (!switched) announce('Fullscreen on');
      return;
    }
    playerWrap.classList.remove('ent-fs');
    updateControls();
    if (keepFullscreenOn && leftYtNative && (getPlayerStateValue() === 0 || autoplayPending || videoAtEnd())) {
      if (!autoplayFsMode) autoplayFsMode = 'yt';
    }
    if (wasFullscreen) {
      wasFullscreen = false;
      announce('Fullscreen off');
      if (ytReady) ctlFullscreen.focus({ preventScroll: true });
    }
  }

  function onPlayerKeydown(event) {
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
    const target = event.target;
    if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const key = event.key;
    const isSpace = key === ' ' || key === 'Spacebar' || event.code === 'Space';
    if (isSpace) {
      if (target && target.closest && target.closest('button, a')) return;
      togglePlay();
      event.preventDefault();
      return;
    }
    if (key === 'k' || key === 'K') togglePlay();
    else if (key === 'ArrowLeft') seekBy(-5);
    else if (key === 'ArrowRight') seekBy(5);
    else if (key === 'ArrowUp') changeVolume(5);
    else if (key === 'ArrowDown') changeVolume(-5);
    else if (key === 'm' || key === 'M') toggleMute();
    else if (key === 'f' || key === 'F') toggleFullscreen();
    else if (key === 'c' || key === 'C') toggleCaptions();
    else if (/^[0-9]$/.test(key)) seekPercent(Number(key));
    else return;
    event.preventDefault();
  }

  function setReadable(on, announceChange) {
    hub.classList.toggle('ent-readable', on);
    readToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (readToggleSide) {
      readToggleSide.setAttribute('aria-pressed', on ? 'true' : 'false');
      readToggleSide.textContent = 'High contrast text · ' + (on ? 'On' : 'Aa');
    }
    try { localStorage.setItem(READ_KEY, on ? '1' : '0'); } catch (e) {}
    syncSettingsUi();
    if (announceChange) announce('High contrast and larger text ' + (on ? 'on' : 'off'));
  }

  function isDesktopWide() {
    return !!(window.matchMedia && window.matchMedia('(min-width: 1200px)').matches);
  }

  function syncSideScrim() {
    if (!sideScrim) return;
    const open = hub.classList.contains('ent-side-open');
    sideScrim.hidden = !open || (isDesktopWide() && !hub.classList.contains('ent-view-watch'));
  }

  function setSidebar(open, silent) {
    hub.classList.toggle('ent-side-open', !!open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    syncSideScrim();
    if (!silent && open && !isDesktopWide() && sideHome) sideHome.focus({ preventScroll: true });
  }

  function updateHubView() {
    const watchVisible = !!(watchSection && !watchSection.hidden);
    const watch = watchVisible && (!miniActive || miniWatchMode);
    const search = !watch && !!(resultsSection && !resultsSection.hidden);
    const watchLaterView = !watch && !search && !!(watchLaterSection && !watchLaterSection.hidden);
    const settingsView = !watch && !search && !watchLaterView && !!(settingsSection && !settingsSection.hidden);
    hub.classList.toggle('ent-view-watch', watch);
    hub.classList.toggle('ent-view-search', search);
    hub.classList.toggle('ent-view-watchlater', watchLaterView);
    hub.classList.toggle('ent-view-settings', settingsView);
    hub.classList.toggle('ent-view-home', !watch && !search && !watchLaterView && !settingsView);
    if (settingsOpenBtn) settingsOpenBtn.setAttribute('aria-pressed', settingsView ? 'true' : 'false');
    syncSideScrim();
  }

  function isWatchViewActive() {
    return !!(watchSection && !watchSection.hidden && (!miniActive || miniWatchMode));
  }

  function playerActive() {
    return !!(playerWanted && currentVideo && currentVideo.id && !ytFailed);
  }

  function removeMiniSpacer() {
    if (miniSpacer && miniSpacer.parentNode) miniSpacer.parentNode.removeChild(miniSpacer);
    miniSpacer = null;
  }

  function addMiniSpacer(height) {
    removeMiniSpacer();
    if (!playerWrap.parentNode || !(height > 0)) return;
    const box = document.createElement('div');
    box.className = 'ent-mini-spacer';
    box.setAttribute('aria-hidden', 'true');
    box.style.height = Math.round(height * 100) / 100 + 'px';
    playerWrap.parentNode.insertBefore(box, playerWrap);
    miniSpacer = box;
  }

  function exitFullscreenForMini() {
    stopKeepFullscreen();
    clearTimeout(fsCheckTimer);
    fsCheckTimer = 0;
    if (fallbackFs) {
      exitFallbackFullscreen();
      return;
    }
    if (activeFullscreenElement()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) {
        try {
          const result = exit.call(document);
          if (result && typeof result.catch === 'function') result.catch(() => {});
        } catch (e) {}
      }
    }
  }

  // mode "watch": keep the watch page below the player and put a spacer in
  // the player's old place. mode "browse": the watch page is hidden by its
  // view, so only the fixed mini player stays.
  function enterMini(mode) {
    if (!miniPlayerOn) return;
    if (!playerActive()) return;
    if (miniActive) {
      if (mode === 'browse' && miniWatchMode) {
        miniWatchMode = false;
        removeMiniSpacer();
        updateHubView();
      }
      return;
    }
    const watchMode = mode === 'watch' && isWatchViewActive();
    const spacerHeight = watchMode ? playerWrap.getBoundingClientRect().height : 0;
    exitFullscreenForMini();
    miniActive = true;
    miniWatchMode = watchMode;
    if (watchSection) watchSection.hidden = false;
    hub.classList.add('ent-mini');
    if (watchMode && spacerHeight > 0) addMiniSpacer(spacerHeight);
    else removeMiniSpacer();
    updateHubView();
    updateControls();
    announce('Mini player on');
  }

  function leaveMiniMode() {
    miniActive = false;
    miniWatchMode = false;
    hub.classList.remove('ent-mini');
    removeMiniSpacer();
    if (miniCheckRaf) {
      cancelAnimationFrame(miniCheckRaf);
      miniCheckRaf = 0;
    }
  }

  function restoreMiniPlayer() {
    if (!miniActive) return;
    leaveMiniMode();
    if (watchSection) watchSection.hidden = false;
    openWatchView();
    setSidebar(false, true);
    updateHubView();
    updateControls();
    miniSuppressUntil = Date.now() + 400;
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
    if (nowPlayer && typeof nowPlayer.focus === 'function') nowPlayer.focus({ preventScroll: true });
    announce('Back to big player');
  }

  function stopPlayerForNoMini() {
    if (!playerActive()) return;
    saveCurrentProgress();
    clearAutoplayPending();
    stopKeepFullscreen();
    stopShuffle(false);
    if (ytReady && ytPlayer && typeof ytPlayer.stopVideo === 'function') {
      try { ytPlayer.stopVideo(); } catch (e) {}
    }
    playerWanted = false;
    pendingResume = null;
    setPlayIcon(false);
    if (miniActive) leaveMiniMode();
    if (watchSection) watchSection.hidden = true;
    updateHubView();
    updateControls();
  }

  function closeMiniPlayer() {
    if (!miniActive) return;
    const wasWatchMode = miniWatchMode;
    saveCurrentProgress();
    clearAutoplayPending();
    stopKeepFullscreen();
    stopShuffle(false);
    if (ytReady && ytPlayer && typeof ytPlayer.stopVideo === 'function') {
      try { ytPlayer.stopVideo(); } catch (e) {}
    }
    playerWanted = false;
    pendingResume = null;
    setPlayIcon(false);
    leaveMiniMode();
    if (watchSection) watchSection.hidden = true;
    if (wasWatchMode) {
      showHomeView();
    } else {
      updateHubView();
      updateRecentVisibility();
    }
    updateControls();
    announce('Player closed');
  }

  function checkMiniOnScroll() {
    if (!miniPlayerOn || miniActive || Date.now() < miniSuppressUntil || !watchSection || watchSection.hidden || !playerActive()) return;
    if (!hub.classList.contains('ent-view-watch')) return;
    const rect = nowPlayer ? nowPlayer.getBoundingClientRect() : null;
    if (!rect || rect.height <= 0) return;
    if (rect.bottom <= 64) enterMini('watch');
  }

  function pauseForNavigation() {
    clearAutoplayPending();
    saveCurrentProgress();
    if (ytReady && ytPlayer && typeof ytPlayer.getPlayerState === 'function') {
      try { if (ytPlayer.getPlayerState() === 1) ytPlayer.pauseVideo(); } catch (e) {}
    }
  }

  function openWatchView() {
    const wasWatch = !!(watchSection && !watchSection.hidden);
    if (watchSection) watchSection.hidden = false;
    if (homeSection) homeSection.hidden = true;
    if (resultsSection) resultsSection.hidden = true;
    if (watchLaterSection) watchLaterSection.hidden = true;
    if (settingsSection) settingsSection.hidden = true;
    updateHubView();
    if (!wasWatch) setSidebar(false, true);
  }

  function closeWatchViewIfOpen() {
    if (!watchSection) return;
    if (miniActive) {
      if (miniWatchMode) {
        miniWatchMode = false;
        removeMiniSpacer();
      }
      return;
    }
    if (watchSection.hidden) return;
    if (playerActive()) {
      if (!miniPlayerOn) {
        stopPlayerForNoMini();
        return;
      }
      enterMini('browse');
      return;
    }
    pauseForNavigation();
    watchSection.hidden = true;
    updateHubView();
  }

  function syncHideShortsControls() {
    if (hideShortsChip) hideShortsChip.setAttribute('aria-pressed', hideShorts ? 'true' : 'false');
    if (hideShortsSide) {
      hideShortsSide.setAttribute('aria-checked', hideShorts ? 'true' : 'false');
      hideShortsSide.classList.toggle('is-on', hideShorts);
      hideShortsSide.title = hideShorts ? 'Show shorts on the Shorts page' : 'Hide shorts on the Shorts page';
      hideShortsSide.setAttribute('aria-label', hideShortsSide.title);
    }
  }

  function setHideShorts(on, announceChange) {
    hideShorts = !!on;
    try { localStorage.setItem(HIDE_SHORTS_KEY, hideShorts ? '1' : '0'); } catch (e) {}
    syncHideShortsControls();
    syncSettingsUi();
    if (announceChange) announce(hideShorts ? 'Shorts hidden on the Shorts page' : 'Shorts shown on the Shorts page');
  }

  function saveSettingFlag(key, on) {
    try { localStorage.setItem(key, on ? '1' : '0'); } catch (e) {}
  }

  function setKeepFullscreen(on, announceChange) {
    keepFullscreenOn = !!on;
    saveSettingFlag(KEEP_FULLSCREEN_KEY, keepFullscreenOn);
    if (!keepFullscreenOn) {
      autoplayFsMode = '';
      stopKeepFullscreen();
    }
    syncSettingsUi();
    if (announceChange) announce('Keep fullscreen across autoplay ' + (keepFullscreenOn ? 'on' : 'off'));
  }

  function setMiniPlayer(on, announceChange) {
    miniPlayerOn = !!on;
    saveSettingFlag(MINI_KEY, miniPlayerOn);
    if (!miniPlayerOn && miniActive) stopPlayerForNoMini();
    syncSettingsUi();
    if (announceChange) announce('Mini player ' + (miniPlayerOn ? 'on' : 'off'));
  }

  function setResumePlayback(on, announceChange) {
    resumePlaybackOn = !!on;
    saveSettingFlag(RESUME_KEY, resumePlaybackOn);
    syncSettingsUi();
    if (announceChange) announce('Resume playback ' + (resumePlaybackOn ? 'on' : 'off'));
  }

  function setSmallThumbs(on, announceChange) {
    smallThumbs = !!on;
    saveSettingFlag(SMALL_THUMBS_KEY, smallThumbs);
    applyThumbSettings();
    syncSettingsUi();
    if (announceChange) announce('Small thumbnails ' + (smallThumbs ? 'on' : 'off'));
  }

  function setLazyThumbs(on, announceChange) {
    lazyThumbs = !!on;
    saveSettingFlag(LAZY_THUMBS_KEY, lazyThumbs);
    applyThumbSettings();
    syncSettingsUi();
    if (announceChange) announce('Lazy images ' + (lazyThumbs ? 'on' : 'off'));
  }

  function applyShortFilterChange() {
    if (historyG && historyG.jobs) {
      historyG.jobs.forEach((job) => {
        if (job && typeof job.applyFilter === 'function') job.applyFilter();
      });
    }
    if (curatedGrid) buildCurated();
    renderSuggestions();
    renderJustUploaded();
    if (suggestedLoaded) paintLocalSuggested();
    renderUpNext();
    if (searchState) paintSearchResults();
  }

  function setShortFilter(on, announceChange) {
    shortFilterOn = !!on;
    saveSettingFlag(SHORT_FILTER_KEY, shortFilterOn);
    applyShortFilterChange();
    syncSettingsUi();
    if (announceChange) announce('Hide short videos in lists ' + (shortFilterOn ? 'on' : 'off'));
  }

  function setHideShortCreators(on, announceChange) {
    hideShortCreators = !!on;
    saveSettingFlag(HIDE_SHORT_CREATORS_KEY, hideShortCreators);
    if (suggestedLoaded) paintLocalSuggested();
    syncSettingsUi();
    if (announceChange) announce('Hide Shorts creators in suggestions ' + (hideShortCreators ? 'on' : 'off'));
  }

  function startShuffleForChannel(channelId) {
    const item = creatorById(channelId);
    if (!item) return;
    let job = historyG.jobs.find((entry) => entry.channel && entry.channel.id === channelId);
    if (!job) {
      job = buildRecentChannel({ id: item.channelId, name: item.label || item.creator, order: chosenCreators.indexOf(channelId) });
      if (recentList) {
        recentList.hidden = false;
        recentList.append(job.block);
      }
    }
    if (!job) return;
    shuffleCreator = channelId;
    try { localStorage.setItem(SHUFFLE_CREATOR_KEY, shuffleCreator); } catch (e) {}
    toggleShuffleForJob(job);
    syncSettingsUi();
  }

  function clearAllWatchLater() {
    if (!watchLater.length) return;
    watchLater = [];
    saveWatchLater();
    refreshWatchLaterUI();
    syncSettingsUi();
    announce('Watch later cleared');
  }

  function clearAllChosenCreators() {
    if (!chosenCreators.length) return;
    chosenCreators.slice().forEach((channelId) => removeChosenCreator(channelId));
    if (chosenCreators.length) {
      chosenCreators = [];
      saveChosenCreators();
      renderChosenCreators();
    }
    shuffleCreator = '';
    try { localStorage.removeItem(SHUFFLE_CREATOR_KEY); } catch (e) {}
    syncSettingsUi();
    announce('Chosen creators cleared');
  }

  function clearAllFavorites() {
    if (!favorites.length) return;
    favorites = [];
    saveFavorites();
    renderFavorites();
    syncFavButtons();
    renderSuggestions();
    scheduleSuggestedUpdate();
    syncSettingsUi();
    announce('Favorite creators cleared');
  }

  function clearAllHistoryFromSettings() {
    if (!watchedVideos.length) return;
    watchedVideos = [];
    lastClearedWatched = [];
    suggestPrompt = null;
    saveWatched();
    renderSuggestions();
    scheduleSuggestedUpdate();
    syncSettingsUi();
    announce('Watch history cleared');
  }

  function clearAllProgressFromSettings() {
    if (!Object.keys(progress).length) return;
    progress = Object.create(null);
    saveProgressStore();
    progressCards.forEach((_, id) => refreshProgressCards(id));
    renderContinueWatching();
    syncSettingsUi();
    announce('Watch progress cleared');
  }

  function clearAllPickedFromSettings() {
    if (!pickedCreators.length) return;
    pickedCreators = [];
    try { localStorage.setItem(PICKED_KEY, '[]'); } catch (e) {}
    if (suggestedLoaded) scheduleSuggestedUpdate();
    syncSettingsUi();
    announce('Recent creator picks cleared');
  }

  function removePickedCreatorFromSettings(name) {
    const at = pickedCreators.indexOf(name);
    if (at === -1) return;
    pickedCreators.splice(at, 1);
    try { localStorage.setItem(PICKED_KEY, JSON.stringify(pickedCreators)); } catch (e) {}
    if (suggestedLoaded) scheduleSuggestedUpdate();
    syncSettingsUi();
  }

  function lockThisTab() {
    try { sessionStorage.removeItem(GATE_KEY); } catch (e) {}
    try { window.location.reload(); } catch (e) { window.location.href = window.location.pathname; }
  }

  function resetConfirmButton(button) {
    if (!button || button.dataset.armed !== '1') return;
    button.dataset.armed = '';
    const timer = Number(button.dataset.timer || 0);
    if (timer) clearTimeout(timer);
    button.dataset.timer = '';
    if (button.dataset.origLabel) button.textContent = button.dataset.origLabel;
  }

  function armConfirmButton(button, action) {
    if (!button) return;
    if (button.dataset.armed === '1') {
      resetConfirmButton(button);
      action();
      return;
    }
    if (!button.dataset.origLabel) button.dataset.origLabel = button.textContent;
    button.dataset.armed = '1';
    button.textContent = 'Tap again';
    const oldTimer = Number(button.dataset.timer || 0);
    if (oldTimer) clearTimeout(oldTimer);
    const timer = setTimeout(() => {
      button.dataset.timer = '';
      if (button.dataset.armed === '1') resetConfirmButton(button);
    }, 4000);
    button.dataset.timer = String(timer);
    announce('Tap again to confirm.');
  }

  function setConfirmDisabled(button, disabled) {
    if (!button) return;
    button.disabled = !!disabled;
    if (disabled) resetConfirmButton(button);
  }

  function setSettingSwitch(switchId, valueId, on) {
    const sw = $(switchId);
    const val = $(valueId);
    if (sw) sw.setAttribute('aria-checked', on ? 'true' : 'false');
    if (val) val.textContent = on ? 'On' : 'Off';
  }

  function fillSettingChips(listEl, emptyEl, entries, removeLabel) {
    if (!listEl) return;
    listEl.replaceChildren();
    entries.forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'ent-setting-chip';
      const name = document.createElement('span');
      name.className = 'ent-setting-chip-name';
      name.textContent = entry.label;
      name.title = entry.label;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'ent-setting-chip-remove';
      remove.setAttribute('aria-label', 'Remove ' + entry.label + ' from ' + removeLabel);
      remove.title = 'Remove';
      remove.textContent = '×';
      remove.addEventListener('click', entry.remove);
      li.append(name, remove);
      listEl.append(li);
    });
    if (emptyEl) emptyEl.hidden = entries.length > 0;
  }

  function countText(count, one, many) {
    return count + ' ' + (count === 1 ? one : many);
  }

  function syncSettingsUi() {
    if (!settingsSection) return;
    setSettingSwitch('entSetMute', 'entSetMuteValue', muted);
    setSettingSwitch('entSetHideShorts', 'entSetHideShortsValue', hideShorts);
    setSettingSwitch('entSetAutoplay', 'entSetAutoplayValue', autoplayNext);
    setSettingSwitch('entSetKeepFullscreen', 'entSetKeepFullscreenValue', keepFullscreenOn);
    setSettingSwitch('entSetCaptions', 'entSetCaptionsValue', captionsPref);
    setSettingSwitch('entSetMiniPlayer', 'entSetMiniPlayerValue', miniPlayerOn);
    setSettingSwitch('entSetResume', 'entSetResumeValue', resumePlaybackOn);
    setSettingSwitch('entSetReadable', 'entSetReadableValue', hub.classList.contains('ent-readable'));
    setSettingSwitch('entSetSmallThumbs', 'entSetSmallThumbsValue', smallThumbs);
    setSettingSwitch('entSetLazyThumbs', 'entSetLazyThumbsValue', lazyThumbs);
    setSettingSwitch('entSetShortFilter', 'entSetShortFilterValue', shortFilterOn);
    setSettingSwitch('entSetHideShortCreators', 'entSetHideShortCreatorsValue', hideShortCreators);

    const activeShuffleId = shuffleState ? shuffleState.channelId : '';
    if (chosenCreators.indexOf(shuffleCreator) === -1) {
      shuffleCreator = chosenCreators.length ? chosenCreators[0] : '';
      try {
        if (shuffleCreator) localStorage.setItem(SHUFFLE_CREATOR_KEY, shuffleCreator);
        else localStorage.removeItem(SHUFFLE_CREATOR_KEY);
      } catch (e) {}
    }
    const shuffleSelect = $('entSetShuffleSelect');
    if (shuffleSelect) {
      const entries = chosenCreators.map((id) => {
        const item = creatorById(id);
        return item ? { id: item.channelId, label: item.label || item.creator } : null;
      }).filter(Boolean);
      const sig = entries.map((entry) => entry.id + '|' + entry.label).join(';');
      if (shuffleSelect.dataset.sig !== sig) {
        shuffleSelect.replaceChildren();
        if (!entries.length) {
          const none = document.createElement('option');
          none.value = '';
          none.textContent = 'No chosen creators';
          shuffleSelect.append(none);
        } else {
          entries.forEach((entry) => {
            const option = document.createElement('option');
            option.value = entry.id;
            option.textContent = entry.label;
            shuffleSelect.append(option);
          });
        }
        shuffleSelect.dataset.sig = sig;
      }
      shuffleSelect.value = activeShuffleId || shuffleCreator || (entries[0] ? entries[0].id : '');
      shuffleSelect.disabled = !!activeShuffleId || !entries.length;
    }
    const shuffleBtn = $('entSetShuffleBtn');
    const shuffleVal = $('entSetShuffleValue');
    if (shuffleVal) {
      if (activeShuffleId) {
        const activeItem = creatorById(activeShuffleId);
        shuffleVal.textContent = 'On · ' + ((activeItem && (activeItem.label || activeItem.creator)) || 'creator');
      } else {
        shuffleVal.textContent = 'Off';
      }
    }
    if (shuffleBtn) {
      shuffleBtn.textContent = activeShuffleId ? 'Stop shuffle' : 'Start shuffle';
      shuffleBtn.disabled = !activeShuffleId && !chosenCreators.length;
      shuffleBtn.classList.toggle('is-primary', !activeShuffleId && chosenCreators.length > 0);
      shuffleBtn.setAttribute('aria-label', activeShuffleId ? 'Stop shuffle' : 'Start shuffle from the selected creator');
    }

    const watchCount = watchLater.length;
    const watchVal = $('entSetWatchValue');
    if (watchVal) watchVal.textContent = countText(watchCount, 'video', 'videos');
    setConfirmDisabled($('entSetWatchClear'), watchCount === 0);

    const chosenVal = $('entSetChosenValue');
    if (chosenVal) chosenVal.textContent = countText(chosenCreators.length, 'creator', 'creators');
    setConfirmDisabled($('entSetChosenClear'), chosenCreators.length === 0);
    const chosenEntries = chosenCreators.map((id) => {
      const item = creatorById(id);
      return item ? { label: item.label || item.creator, remove: () => removeChosenCreator(id) } : null;
    }).filter(Boolean);
    fillSettingChips($('entSetChosenList'), $('entSetChosenEmpty'), chosenEntries, 'chosen creators');

    const favVal = $('entSetFavValue');
    if (favVal) favVal.textContent = countText(favorites.length, 'creator', 'creators');
    setConfirmDisabled($('entSetFavClear'), favorites.length === 0);
    const favEntries = favorites.map((name) => ({ label: name, remove: () => toggleFavorite(name) }));
    fillSettingChips($('entSetFavList'), $('entSetFavEmpty'), favEntries, 'favorite creators');

    const historyVal = $('entSetHistoryValue');
    if (historyVal) historyVal.textContent = countText(watchedVideos.length, 'video', 'videos');
    setConfirmDisabled($('entSetHistoryClear'), watchedVideos.length === 0);

    const progressCount = Object.keys(progress).length;
    const progressVal = $('entSetProgressValue');
    if (progressVal) progressVal.textContent = countText(progressCount, 'video', 'videos');
    setConfirmDisabled($('entSetProgressClear'), progressCount === 0);

    const pickedVal = $('entSetPickedValue');
    if (pickedVal) pickedVal.textContent = countText(pickedCreators.length, 'creator', 'creators');
    setConfirmDisabled($('entSetPickedClear'), pickedCreators.length === 0);
    const pickedEntries = pickedCreators.map((name) => ({ label: name, remove: () => removePickedCreatorFromSettings(name) }));
    fillSettingChips($('entSetPickedList'), $('entSetPickedEmpty'), pickedEntries, 'recent creator picks');

    let unlocked = false;
    try { unlocked = sessionStorage.getItem(GATE_KEY) === '1'; } catch (e) {}
    const gateVal = $('entSetGateValue');
    if (gateVal) gateVal.textContent = unlocked ? 'Unlocked for this tab' : 'Locked';
  }

  function initSettingsControls() {
    const onSwitch = (id, handler) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('click', () => handler(el.getAttribute('aria-checked') !== 'true'));
    };
    onSwitch('entSetMute', (on) => setMutedSetting(on, true));
    onSwitch('entSetHideShorts', (on) => setHideShorts(on, true));
    onSwitch('entSetAutoplay', (on) => { if (autoplayNext !== on) toggleAutoplay(); });
    onSwitch('entSetKeepFullscreen', (on) => setKeepFullscreen(on, true));
    onSwitch('entSetCaptions', (on) => setCaptions(on, true));
    onSwitch('entSetMiniPlayer', (on) => setMiniPlayer(on, true));
    onSwitch('entSetResume', (on) => setResumePlayback(on, true));
    onSwitch('entSetReadable', (on) => setReadable(on, true));
    onSwitch('entSetSmallThumbs', (on) => setSmallThumbs(on, true));
    onSwitch('entSetLazyThumbs', (on) => setLazyThumbs(on, true));
    onSwitch('entSetShortFilter', (on) => setShortFilter(on, true));
    onSwitch('entSetHideShortCreators', (on) => setHideShortCreators(on, true));

    const shuffleSelect = $('entSetShuffleSelect');
    if (shuffleSelect) {
      shuffleSelect.addEventListener('change', () => {
        if (shuffleState) {
          syncSettingsUi();
          return;
        }
        shuffleCreator = shuffleSelect.value;
        try {
          if (shuffleCreator) localStorage.setItem(SHUFFLE_CREATOR_KEY, shuffleCreator);
          else localStorage.removeItem(SHUFFLE_CREATOR_KEY);
        } catch (e) {}
        syncSettingsUi();
        announce('Shuffle creator selected');
      });
    }
    const shuffleBtn = $('entSetShuffleBtn');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        if (shuffleState) {
          stopShuffle(true);
          return;
        }
        const select = $('entSetShuffleSelect');
        const id = select ? select.value : '';
        if (id) startShuffleForChannel(id);
      });
    }

    const bindClick = (id, handler) => {
      const el = $(id);
      if (el) el.addEventListener('click', handler);
    };
    bindClick('entSetWatchOpen', () => {
      showWatchLaterView();
      setSideNav(sideWatchLater);
    });
    bindClick('entSetWatchClear', (event) => armConfirmButton(event.currentTarget, clearAllWatchLater));
    bindClick('entSetChosenAdd', (event) => {
      event.stopPropagation();
      showHomeView();
      setSideNav(sideHome);
      window.scrollTo({ top: 0, behavior: 'auto' });
      hub.classList.add('ent-search-expanded');
      setTimeout(() => { try { input.focus(); } catch (e) {} }, 30);
      announce('Search for a creator to add');
    });
    bindClick('entSetChosenClear', (event) => armConfirmButton(event.currentTarget, clearAllChosenCreators));
    bindClick('entSetFavClear', (event) => armConfirmButton(event.currentTarget, clearAllFavorites));
    bindClick('entSetHistoryClear', (event) => armConfirmButton(event.currentTarget, clearAllHistoryFromSettings));
    bindClick('entSetProgressClear', (event) => armConfirmButton(event.currentTarget, clearAllProgressFromSettings));
    bindClick('entSetPickedClear', (event) => armConfirmButton(event.currentTarget, clearAllPickedFromSettings));
    bindClick('entSetGateLock', lockThisTab);
    if (settingsOpenBtn) {
      settingsOpenBtn.addEventListener('click', () => {
        showSettingsView();
        setSideNav(sideSettings);
        if (!isDesktopWide()) setSidebar(false, true);
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    }
  }

  function playVideo(id, title, author, source, opts) {
    if (!VIDEO_ID.test(id || '')) return;
    const options = opts || {};
    const keepMini = miniActive && source === 'autoplay';
    if (source !== 'autoplay' && source !== 'shuffle') stopShuffle(false);
    if (!keepMini && miniActive) leaveMiniMode();
    saveCurrentProgress();
    clearAutoplayPending();
    if (source !== 'autoplay') stopKeepFullscreen();
    playOrigin = options.origin || null;
    const extra = options.item || {};
    const info = {
      id: id,
      title: title || 'YouTube video',
      author: author || 'YouTube',
      lengthSeconds: extra.lengthSeconds,
      viewCount: extra.viewCount,
      publishedText: extra.publishedText || '',
      publishedAt: extra.publishedAt,
      isShort: extra.isShort === true ? true : undefined
    };
    currentVideo = info;
    if (suggestSection) suggestSection.hidden = false;
    if (!keepMini) openWatchView();
    else if (watchSection) watchSection.hidden = false;
    const start = resumeStartFor(id);
    pendingResume = start > 0 ? { id: id, start: start } : null;
    if (start > 0) showResumeNotice();
    else hideResumeNotice();
    recordWatched(info);
    nowTitle.textContent = info.title;
    nowMeta.textContent = info.author;
    if (watchAvatar) {
      watchAvatar.textContent = info.author.trim().charAt(0).toUpperCase() || 'Y';
      watchAvatar.style.background = avatarColor(info.author);
    }
    if (watchSub) watchSub.textContent = '@' + (info.author || 'YouTube').replace(/[^A-Za-z0-9]+/g, '');
    const viewsAge = [formatViews(info.viewCount), info.publishedText].filter(Boolean).join(' · ');
    if (nowViews) nowViews.textContent = viewsAge;
    // Views and age already sit under the title; keep the description box free of a second copy.
    if (nowDescMeta) nowDescMeta.textContent = '';
    if (source === 'featured') {
      nowKicker.textContent = 'Featured video';
    } else {
      nowKicker.textContent = source === 'link' ? 'Now playing · From a link' : 'Now playing';
      nowDesc.textContent = source === 'link'
        ? 'This video is playing from the link you pasted.'
        : 'This video is playing on this page. Open it on YouTube to like, comment, or share.';
    }
    nowLink.href = 'https://www.youtube.com/watch?v=' + id;
    syncWatchFav();
    syncWatchSave();
    updatePlayerLabels();
    renderUpNext();

    const active = document.activeElement;
    const fromBar = !!(active && active.closest && active.closest('.ent-player-bar'));
    focusPlayerOnReady = !fromBar && !options.keepFocus;
    const oldBox = nowPlayer.querySelector('.ent-player-link');
    if (oldBox) oldBox.remove();
    playerWanted = true;

    if (ytReady && ytPlayer) {
      stopStartWatch();
      if (facade && facade.parentNode) facade.remove();
      captionsApplied = false;
      captionsPending = false;
      clearTimeout(captionsTimer);
      updateControls();
      playerStartedId = id;
      loadedVideoId = id;
      playerStartAt = start;
      try {
        if (start > 0) ytPlayer.loadVideoById(id, start);
        else ytPlayer.loadVideoById(id);
      } catch (e) {}
      updatePlayerLabels();
      scheduleStartCheck();
      if (focusPlayerOnReady) {
        focusPlayerOnReady = false;
        nowPlayer.focus({ preventScroll: true });
      }
    } else if (ytLoading) {
      updateControls();
    } else if (ytFailed) {
      renderFallback(info, start);
    } else {
      startPlayer(info, start);
    }

    refreshPlayingCards();
    if (!options.noScroll) {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // A new video opens in the big player. The smooth scroll back to the top
      // must not be mistaken for the viewer scrolling away.
      miniSuppressUntil = Date.now() + (reduceMotion ? 250 : 1200);
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function isNewVideo(item) {
    if (!lastVisitAt || !item) return false;
    const when = Number(item.publishedAt);
    return Number.isFinite(when) && when > lastVisitAt;
  }

  function markNewVideo(item) {
    if (!isNewVideo(item) || !item.videoId || newVideoIds.has(item.videoId)) return;
    newVideoIds.add(item.videoId);
    if (newLineTimer) return;
    newLineTimer = setTimeout(() => {
      newLineTimer = 0;
      renderNewLine();
    }, 150);
  }

  function renderNewLine() {
    if (!newLine) return;
    const count = newVideoIds.size;
    if (!count) {
      newLine.hidden = true;
      newLine.textContent = '';
      return;
    }
    newLine.textContent = recentCountText(count) + (count === 1 ? ' new video' : ' new videos') + ' since your last visit';
    newLine.hidden = false;
  }

  function trackCardButton(id, button) {
    if (!VIDEO_ID.test(id || '')) return;
    const current = cardButtons.get(id);
    let list;
    if (!current) list = [];
    else if (Array.isArray(current)) list = current.filter((el) => el.isConnected);
    else list = current.isConnected ? [current] : [];
    if (list.indexOf(button) === -1) list.push(button);
    cardButtons.set(id, list.length === 1 ? list[0] : list);
  }

  function setCardPlaying(button, on) {
    if (!button) return;
    button.classList.toggle('is-playing', !!on);
    if (on) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }

  function refreshPlayingCards() {
    const id = currentVideo && currentVideo.id;
    cardButtons.forEach((entry, cardId) => {
      const list = Array.isArray(entry) ? entry : [entry];
      const alive = [];
      list.forEach((button) => {
        if (!button.isConnected) return;
        alive.push(button);
        setCardPlaying(button, cardId === id);
      });
      if (!alive.length) cardButtons.delete(cardId);
      else cardButtons.set(cardId, alive.length === 1 ? alive[0] : alive);
    });
  }

  function saveAutoplaySetting() {
    try { localStorage.setItem(AUTOPLAY_KEY, autoplayNext ? '1' : '0'); } catch (e) {}
  }

  function clearAutoplayPending() {
    autoplayNonce++;
    clearTimeout(autoplayTimer);
    autoplayTimer = 0;
    autoplayPending = null;
    autoplayFsMode = '';
    if (autoplayToast) autoplayToast.hidden = true;
    if (autoplayText) autoplayText.textContent = '';
  }

  function toggleAutoplay() {
    autoplayNext = !autoplayNext;
    if (!autoplayNext) {
      stopShuffle(false);
      clearAutoplayPending();
    } else {
      autoplayCancelledId = '';
    }
    saveAutoplaySetting();
    updateControls();
    syncSettingsUi();
    announce('Autoplay next ' + (autoplayNext ? 'on' : 'off'));
  }

  function cancelAutoplay() {
    const endedId = autoplayEndedId || (currentVideo && currentVideo.id) || '';
    stopShuffle(false);
    clearAutoplayPending();
    stopKeepFullscreen();
    autoplayCancelledId = endedId;
    announce('Autoplay canceled for this video');
  }

  function jobCreatorNames(job) {
    const names = [];
    if (job && job.channel && job.channel.name) names.push(job.channel.name);
    if (job && job.channel && job.channel.id) {
      const item = creatorById(job.channel.id);
      if (item) {
        if (item.creator) names.push(item.creator);
        if (item.label) names.push(item.label);
      }
    }
    return names;
  }

  function jobMatchesAuthor(job, author) {
    return jobCreatorNames(job).some((name) => sameCreator(name, author));
  }

  function currentJobPlace() {
    const jobs = historyG.jobs;
    const id = currentVideo && currentVideo.id;
    const author = (currentVideo && currentVideo.author) || '';
    let job = null;
    let index = -1;
    if (playOrigin && playOrigin.job && jobs.indexOf(playOrigin.job) !== -1) {
      const list = playOrigin.job.list;
      const at = Number(playOrigin.index);
      if (at >= 0 && at < list.length && list[at] && list[at].videoId === id) {
        job = playOrigin.job;
        index = at;
      }
    }
    if (!job && id) {
      for (let j = 0; j < jobs.length; j++) {
        const list = jobs[j].list;
        for (let i = 0; i < list.length; i++) {
          if (list[i] && list[i].videoId === id) {
            job = jobs[j];
            index = i;
            break;
          }
        }
        if (job) break;
      }
    }
    if (!job && author) job = jobs.find((item) => jobMatchesAuthor(item, author)) || null;
    return { job: job, index: index };
  }

  function upNextItem(raw, fallbackAuthor, job, index) {
    if (!raw || !VIDEO_ID.test(raw.videoId || '')) return null;
    const item = {
      videoId: raw.videoId,
      title: raw.title || 'Untitled video',
      author: raw.author || fallbackAuthor || 'YouTube',
      thumb: raw.thumb,
      lengthSeconds: raw.lengthSeconds,
      viewCount: raw.viewCount,
      publishedText: raw.publishedText,
      publishedAt: raw.publishedAt,
      isShort: raw.isShort === true ? true : undefined
    };
    if (job) {
      item.job = job;
      item.index = index;
    }
    return item;
  }

  // Mixed suggested queue for Up next: the same videos as the Suggested row
  // on home (picked creators and viewing history, mixed one video per creator
  // at a time). When the video playing now is one of them, the queue starts
  // after it, so autoplay keeps moving between creators (A, B, C, A, B…) in
  // the same order as the Up next list instead of jumping back to the first
  // creator after every video. If the first video is from the same creator as
  // the one playing now, the queue starts at the next creator so autoplay does
  // not play another video from the same channel when it can avoid that.
  function mixedSuggestedQueue() {
    if (!suggestedLists.length) return [];
    const current = currentVideo || {};
    const id = current.id || '';
    const author = current.author || '';
    const queue = mixSuggested(suggestedLists, { keep: id, limit: Infinity });
    if (!queue.length || !author || !sameCreator(author, queue[0].author)) return queue;
    for (let i = 1; i < queue.length; i++) {
      if (!sameCreator(author, queue[i].author)) return queue.slice(i).concat(queue.slice(0, i));
    }
    return queue;
  }

  // Up next order: the mixed Suggested queue first, so autoplay and the Up
  // next list move between creators instead of staying on the current one.
  // If suggestions are not loaded yet, the current creator's videos after
  // this one, favorited or watched channels, and other loaded videos fill the
  // rest. The current video and duplicates never appear, and shorts are always
  // skipped because they have their own page.
  function buildUpNext() {
    const current = currentVideo || {};
    const id = current.id || '';
    const author = current.author || '';
    const seen = new Set();
    if (id) seen.add(id);
    const result = [];
    const add = (raw, fallbackAuthor, job, index) => {
      if (result.length >= UP_NEXT_MAX) return;
      const item = upNextItem(raw, fallbackAuthor, job, index);
      if (!item || seen.has(item.videoId)) return;
      if (!canShowVideo(item)) return;
      seen.add(item.videoId);
      result.push(item);
    };
    const place = currentJobPlace();

    // 0. Mixed suggested videos from the Suggested row.
    mixedSuggestedQueue().forEach((raw) => add(raw, raw.author, null, -1));

    // 1. Same creator, videos after the current one.
    if (place.job) {
      if (place.index >= 0) {
        for (let i = place.index + 1; i < place.job.list.length; i++) add(place.job.list[i], place.job.channel && place.job.channel.name, place.job, i);
      } else if (author && jobMatchesAuthor(place.job, author)) {
        for (let i = 0; i < place.job.list.length; i++) add(place.job.list[i], place.job.channel && place.job.channel.name, place.job, i);
      }
    }
    if (author && result.length < UP_NEXT_MAX) {
      historyG.jobs.forEach((job) => {
        if (result.length >= UP_NEXT_MAX || job === place.job || !jobMatchesAuthor(job, author)) return;
        const list = job.list;
        let at = -1;
        for (let i = 0; i < list.length; i++) {
          if (list[i] && list[i].videoId === id) { at = i; break; }
        }
        if (at >= 0) {
          for (let i = at + 1; i < list.length; i++) add(list[i], job.channel && job.channel.name, job, i);
        } else {
          for (let i = 0; i < list.length; i++) add(list[i], job.channel && job.channel.name, job, i);
        }
      });
    }

    // 2. Channels the user favorited or watched.
    const priorityJobs = [];
    const addJobOnce = (job) => {
      if (job && priorityJobs.indexOf(job) === -1) priorityJobs.push(job);
    };
    favorites.forEach((fav) => {
      historyG.jobs.forEach((job) => { if (jobMatchesAuthor(job, fav)) addJobOnce(job); });
    });
    watchedVideos.forEach((entry) => {
      historyG.jobs.forEach((job) => { if (jobMatchesAuthor(job, entry.author)) addJobOnce(job); });
    });
    priorityJobs.forEach((job) => {
      if (result.length >= UP_NEXT_MAX) return;
      const list = job.list;
      for (let i = 0; i < list.length; i++) add(list[i], job.channel && job.channel.name, job, i);
    });
    if (result.length < UP_NEXT_MAX) {
      const priorityAuthor = (name) => isFavoriteCreator(name) || watchedVideos.some((entry) => sameCreator(entry.author, name));
      watchedVideos.forEach((entry) => {
        const extra = listedVideos.get(entry.id) || {};
        add({
          videoId: entry.id,
          title: entry.title,
          author: entry.author,
          thumb: entry.thumb,
          lengthSeconds: extra.lengthSeconds,
          viewCount: extra.viewCount,
          publishedText: extra.publishedText,
          isShort: extra.isShort === true || entry.isShort === true ? true : undefined
        }, entry.author, null, -1);
      });
      listedVideos.forEach((video) => {
        if (result.length >= UP_NEXT_MAX) return;
        if (priorityAuthor(video.author)) add(video, video.author, null, -1);
      });
    }

    // 3. Other loaded videos, one from each loaded creator per pass so the
    // list mixes channels like YouTube suggestions instead of filling up
    // with the first loaded channel.
    const otherJobs = historyG.jobs.filter((job) => job && job !== place.job && Array.isArray(job.list) && job.list.length);
    for (let round = 0; result.length < UP_NEXT_MAX; round++) {
      let any = false;
      for (let j = 0; j < otherJobs.length && result.length < UP_NEXT_MAX; j++) {
        const job = otherJobs[j];
        if (round >= job.list.length) continue;
        any = true;
        add(job.list[round], job.channel && job.channel.name, job, round);
      }
      if (!any) break;
    }
    if (place.job && place.index > 0 && result.length < UP_NEXT_MAX) {
      for (let i = 0; i < place.index; i++) add(place.job.list[i], place.job.channel && place.job.channel.name, place.job, i);
    }
    if (result.length < UP_NEXT_MAX) {
      listedVideos.forEach((video) => add(video, video.author, null, -1));
    }
    if (result.length < UP_NEXT_MAX) {
      watchedVideos.forEach((entry) => {
        const extra = listedVideos.get(entry.id) || {};
        add({
          videoId: entry.id,
          title: entry.title,
          author: entry.author,
          thumb: entry.thumb,
          lengthSeconds: extra.lengthSeconds,
          isShort: extra.isShort === true || entry.isShort === true ? true : undefined
        }, entry.author, null, -1);
      });
    }
    return result;
  }

  function renderUpNext() {
    if (!upNextList) return;
    upNextItems = buildUpNext();
    upNextList.replaceChildren();
    upNextItems.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'ent-upnext-item';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ent-upnext-card';
      button.dataset.videoId = item.videoId;
      button.setAttribute('aria-label', 'Play ' + item.title + ' by ' + item.author);
      const thumb = document.createElement('span');
      thumb.className = 'ent-upnext-thumb';
      const img = document.createElement('img');
      prepareThumbImage(img, item.videoId);
      thumb.append(img);
      if (isNewVideo(item)) {
        const newBadge = document.createElement('span');
        newBadge.className = 'ent-new-badge';
        newBadge.textContent = 'New';
        thumb.append(newBadge);
      }
      const duration = formatDuration(item.lengthSeconds);
      if (duration) {
        const badge = document.createElement('span');
        badge.className = 'ent-duration';
        badge.textContent = duration;
        thumb.append(badge);
      }
      const entry = progress[item.videoId];
      if (entry && !entry.done && entry.dur > 0) {
        const bar = document.createElement('span');
        bar.className = 'ent-progress';
        bar.setAttribute('aria-hidden', 'true');
        const fill = document.createElement('span');
        fill.className = 'ent-progress-fill';
        fill.style.width = Math.max(0, Math.min(100, (entry.pos / entry.dur) * 100)).toFixed(1) + '%';
        bar.append(fill);
        thumb.append(bar);
      }
      const info = document.createElement('span');
      info.className = 'ent-upnext-info';
      const title = document.createElement('span');
      title.className = 'ent-upnext-name';
      title.textContent = item.title;
      const channel = document.createElement('span');
      channel.className = 'ent-upnext-meta';
      channel.textContent = item.author;
      info.append(title, channel);
      const extra = [formatViews(item.viewCount), item.publishedText].filter(Boolean).join(' · ');
      if (extra) {
        const meta = document.createElement('span');
        meta.className = 'ent-upnext-meta';
        meta.textContent = extra;
        info.append(meta);
      }
      button.append(thumb, info);
      button.addEventListener('click', () => playVideo(item.videoId, item.title, item.author, 'upnext', {
        item: item,
        origin: item.job ? { job: item.job, index: item.index } : null
      }));
      li.append(button);
      const save = makeWatchLaterButton(item, 'ent-upnext-save');
      if (save) {
        li.classList.add('has-save');
        li.append(save);
      }
      upNextList.append(li);
    });
    if (upNextEmpty) {
      upNextEmpty.hidden = upNextItems.length > 0;
      upNextEmpty.textContent = 'No more videos to suggest yet. Tap a creator or a topic to load more videos.';
    }
  }

  function scheduleUpNext() {
    if (!watchSection || watchSection.hidden || upNextTimer) return;
    upNextTimer = setTimeout(() => {
      upNextTimer = 0;
      if (watchSection && !watchSection.hidden) renderUpNext();
    }, 300);
  }

  function shufflePlayable(job) {
    const list = [];
    if (!job || !Array.isArray(job.list)) return list;
    job.list.forEach((video, index) => {
      if (!video || !canShowVideo(video)) return;
      list.push({ item: video, index: index });
    });
    return list;
  }

  function pickShuffleVideo() {
    if (!shuffleState) return null;
    const job = historyG.jobs.find((entry) => entry.channel && entry.channel.id === shuffleState.channelId) || shuffleState.job;
    if (!job || job.state.removed) return null;
    shuffleState.job = job;
    const playable = shufflePlayable(job);
    if (!playable.length) return null;
    const currentId = currentVideo && currentVideo.id;
    const byId = new Map(playable.map((entry) => [entry.item.videoId, entry]));
    let bag = (shuffleState.bag || []).filter((id) => byId.has(id) && id !== currentId);
    if (!bag.length) {
      bag = playable.map((entry) => entry.item.videoId).filter((id) => id !== currentId);
      if (!bag.length) bag = [playable[0].item.videoId];
    }
    const at = Math.floor(Math.random() * bag.length);
    const id = bag.splice(at, 1)[0];
    shuffleState.bag = bag;
    const picked = byId.get(id) || playable[0];
    return { job: job, index: picked.index, item: picked.item };
  }

  function playShufflePick(picked) {
    if (!picked || !picked.item) return;
    playVideo(picked.item.videoId, picked.item.title, picked.item.author, 'shuffle', {
      origin: picked.job ? { job: picked.job, index: picked.index } : null,
      item: picked.item
    });
  }

  function updateShuffleUi() {
    const activeId = shuffleState ? shuffleState.channelId : '';
    syncSettingsUi();
    document.querySelectorAll('.ent-hub .ent-shuffle').forEach((button) => {
      const on = !!activeId && button.dataset.channel === activeId;
      const name = button.dataset.name || 'creator';
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-label', (on ? 'Stop shuffling ' : 'Shuffle videos from ') + name);
      button.title = (on ? 'Stop shuffle from ' : 'Shuffle videos from ') + name;
    });
    if (shuffleStop) {
      shuffleStop.hidden = !activeId;
      shuffleStop.setAttribute('aria-pressed', activeId ? 'true' : 'false');
    }
  }

  function stopShuffle(announceChange) {
    if (!shuffleState && !shufflePendingJob) {
      updateShuffleUi();
      return;
    }
    shuffleState = null;
    shufflePendingJob = null;
    clearAutoplayPending();
    updateShuffleUi();
    if (announceChange !== false) announce('Shuffle off');
  }

  function resumePendingShuffle(job) {
    if (!shuffleState || shufflePendingJob !== job) return;
    const picked = pickShuffleVideo();
    if (picked) {
      shufflePendingJob = null;
      playShufflePick(picked);
      return;
    }
    if (job && job.state && (job.state.done || job.state.failed)) {
      stopShuffle(false);
      announce(job.state.failed ? 'Could not load videos to shuffle.' : 'No videos to shuffle from this creator.');
    }
  }

  function toggleShuffleForJob(job) {
    if (!job || !job.channel) return;
    if (shuffleState && shuffleState.channelId === job.channel.id) {
      stopShuffle(true);
      return;
    }
    shuffleState = { channelId: job.channel.id, job: job, bag: [] };
    shufflePendingJob = null;
    autoplayCancelledId = '';
    if (!job.loadStarted) startCreatorLoad(job);
    const picked = pickShuffleVideo();
    if (picked) {
      updateShuffleUi();
      playShufflePick(picked);
      announce('Shuffle on');
      return;
    }
    if (job.state && (job.state.done || job.state.failed)) {
      stopShuffle(false);
      announce(job.state.failed ? 'Could not load videos to shuffle.' : 'No videos to shuffle from this creator.');
      return;
    }
    shufflePendingJob = job;
    updateShuffleUi();
    if (typeof historyFocusJob === 'function') historyFocusJob(job, true);
    if (job.state.collapsed && typeof openCreatorPanel === 'function') openCreatorPanel(job);
    announce('Loading videos to shuffle…');
  }

  function findNextVideo() {
    if (shuffleState) {
      const shuffled = pickShuffleVideo();
      if (shuffled) return shuffled;
      stopShuffle(false);
    }
    const items = buildUpNext();
    const item = items[0];
    if (!item) return null;
    return {
      job: item.job || null,
      index: typeof item.index === 'number' && item.index >= 0 ? item.index : -1,
      item: item
    };
  }

  function handleVideoEnded() {
    if (!autoplayNext && !shuffleState) return;
    const endedId = playerVideoId() || (currentVideo && currentVideo.id) || '';
    if (!endedId) return;
    if (currentVideo && currentVideo.id && endedId !== currentVideo.id) return;
    if (autoplayCancelledId === endedId) return;
    if (autoplayPending) return;
    const next = findNextVideo();
    if (!next || !next.item) {
      announce('No next video to play');
      return;
    }
    autoplayEndedId = endedId;
    autoplayPending = next;
    autoplayFsMode = keepFullscreenOn ? fullscreenForAutoplay() : '';
    const nonce = ++autoplayNonce;
    if (autoplayText) autoplayText.textContent = 'Playing next: ' + (next.item.title || 'Untitled video');
    if (autoplayToast) autoplayToast.hidden = false;
    clearTimeout(autoplayTimer);
    autoplayTimer = setTimeout(() => {
      autoplayTimer = 0;
      if (nonce !== autoplayNonce) return;
      if ((!autoplayNext && !shuffleState) || !autoplayPending) return;
      if (autoplayCancelledId === endedId) {
        clearAutoplayPending();
        return;
      }
      if (currentVideo && currentVideo.id !== endedId) return;
      if (getPlayerStateValue() === 1) return;
      const pending = autoplayPending;
      autoplayPlay(pending);
    }, AUTOPLAY_DELAY);
  }

  function autoplayPlay(next) {
    if (!next || !next.item) return;
    const inMini = miniActive;
    const job = next.job || null;
    const item = next.item;
    const id = item.videoId;
    const keepFs = autoplayFsMode;
    autoplayFsMode = '';
    autoplayPending = null;
    autoplayTimer = 0;
    if (autoplayToast) autoplayToast.hidden = true;
    if (autoplayText) autoplayText.textContent = '';
    if (!keepFullscreenOn && !inMini) exitFullscreenForMini();
    if (job) {
      if (!inMini && (historyG.openJob !== job || (job.state && job.state.collapsed))) openCreatorPanel(job);
      if (typeof job.ensureIndex === 'function' && next.index >= 0) job.ensureIndex(next.index);
    }
    playVideo(id, item.title, item.author, 'autoplay', {
      origin: job ? { job: job, index: next.index } : null,
      item: item,
      noScroll: true,
      keepFocus: true
    });
    if (keepFs) startKeepFullscreen(keepFs);
    if (!inMini) {
      const card = job && job.block ? job.block.querySelector('.ent-result[data-video-id="' + id + '"]') : null;
      if (card && typeof card.scrollIntoView === 'function') {
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
    }
  }

  function fetchJson(base, path) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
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
    let publishedAt;
    const publishedStamp = (value) => {
      const stamp = Number(value);
      if (!Number.isFinite(stamp) || stamp <= 0) return undefined;
      return stamp > 1e11 ? stamp : stamp * 1000;
    };
    if (typeof item.videoId === 'string') {
      videoId = item.videoId;
      author = item.author || '';
      lengthSeconds = item.lengthSeconds;
      viewCount = item.viewCount;
      publishedText = item.publishedText || '';
      publishedAt = publishedStamp(item.published !== undefined ? item.published : item.publishedAt);
    } else if (item.type === 'stream' && typeof item.url === 'string') {
      const match = /[?&]v=([A-Za-z0-9_-]{11})/.exec(item.url);
      videoId = match ? match[1] : '';
      author = item.uploaderName || '';
      lengthSeconds = item.duration;
      viewCount = item.views;
      publishedText = item.uploadedDate || '';
      publishedAt = publishedStamp(item.uploaded !== undefined ? item.uploaded : item.published);
    }
    if (!VIDEO_ID.test(videoId)) return null;
    return {
      videoId: videoId,
      title: typeof item.title === 'string' ? item.title : '',
      author: typeof author === 'string' && author ? author : 'YouTube',
      lengthSeconds: lengthSeconds,
      viewCount: viewCount,
      publishedText: typeof publishedText === 'string' ? publishedText : '',
      publishedAt: publishedAt,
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
            items: data.items.map(normalizeVideo).filter((item) => item && (!shortFilterOn || !item.isShort)),
            next: data.nextpage ? { source: source, nextpage: String(data.nextpage) } : null
          };
        });
    }
    const page = opts.page && opts.page > 1 ? opts.page : 1;
    const pageParam = page > 1 ? '&page=' + page : '';
    return fetchJson(source.base, '/api/v1/search?q=' + encodeURIComponent(query) + '&type=video' + pageParam)
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Bad data');
        const items = data.map(normalizeVideo).filter((item) => item && (!shortFilterOn || !item.isShort));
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
        const items = data.relatedStreams.map(normalizeVideo).filter((item) => item && (!shortFilterOn || !item.isShort));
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

  function fromAnyServer(makeRequest, sources) {
    const pool = sources && sources.length ? sources : SOURCES;
    return new Promise((resolve, reject) => {
      let settled = false;
      let failed = 0;
      let backupsStarted = false;
      let timer = 0;
      const maxFailures = pool.length * 2;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      };
      const fail = () => {
        failed++;
        if (failed >= maxFailures && !settled) {
          settled = true;
          clearTimeout(timer);
          reject(new Error('No server answered'));
        }
      };
      const attempt = (source, retry) => {
        if (settled) return;
        let request;
        try {
          request = Promise.resolve(makeRequest(source));
        } catch (error) {
          if (!retry) attempt(source, true);
          else fail();
          return;
        }
        request.then(finish, () => {
          if (settled) return;
          if (!retry) attempt(source, true);
          else fail();
        });
      };
      const startBackups = () => {
        if (backupsStarted || settled) return;
        backupsStarted = true;
        pool.slice(1).forEach((source) => attempt(source, false));
      };
      attempt(pool[0], false);
      timer = setTimeout(startBackups, 1500);
    });
  }

  function renderCard(item, source, origin) {
    if (source !== 'suggest') registerListed(item);
    const li = document.createElement('li');
    li.className = 'ent-card-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ent-result';
    button.dataset.videoId = item.videoId;

    const thumb = document.createElement('span');
    thumb.className = 'ent-thumb';
    const img = document.createElement('img');
    prepareThumbImage(img, item.videoId);
    thumb.append(img);
    if (isNewVideo(item)) {
      markNewVideo(item);
      const newBadge = document.createElement('span');
      newBadge.className = 'ent-new-badge';
      newBadge.textContent = 'New';
      thumb.append(newBadge);
    }
    const duration = formatDuration(item.lengthSeconds);
    if (duration) {
      const badge = document.createElement('span');
      badge.className = 'ent-duration';
      badge.textContent = duration;
      thumb.append(badge);
    }
    if (origin && origin.shortFallback) {
      const shortBadge = document.createElement('span');
      shortBadge.className = 'ent-short-badge';
      shortBadge.textContent = 'Shorts';
      thumb.append(shortBadge);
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
    button.addEventListener('click', () => playVideo(item.videoId, item.title, author, source, { origin: origin || null, item: item }));
    trackProgressCard(item.videoId, button);
    trackCardButton(item.videoId, button);
    if (currentVideo && currentVideo.id === item.videoId) setCardPlaying(button, true);
    if (progress[item.videoId]) applyCardProgress(button, progress[item.videoId]);
    li.append(button);
    const save = makeWatchLaterButton(item);
    if (save) {
      if (!item.author) save.classList.add('ent-save-solo');
      li.append(save);
    }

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

  function renderLinkCard(item) {
    const id = VIDEO_ID.test(item.videoId || '') ? item.videoId : '';
    const li = document.createElement('li');
    li.className = 'ent-card-item';
    if (!id) return li;
    const author = item.author || 'YouTube';
    const link = document.createElement('a');
    link.className = 'ent-result ent-result-link';
    link.href = 'https://www.youtube.com/watch?v=' + id;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', 'Watch ' + (item.title || 'video') + ' by ' + author + ' on YouTube');

    const thumb = document.createElement('span');
    thumb.className = 'ent-thumb';
    const img = document.createElement('img');
    prepareThumbImage(img, id);
    thumb.append(img);

    const info = document.createElement('span');
    info.className = 'ent-info';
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
    const watch = document.createElement('span');
    watch.className = 'ent-meta';
    watch.textContent = 'Watch on YouTube ↗';
    text.append(title, channel, watch);
    info.append(avatar, text);
    link.append(thumb, info);
    li.append(link);
    const save = makeWatchLaterButton(item, 'ent-save-solo');
    if (save) li.append(save);
    return li;
  }

  function buildCurated() {
    curatedGrid.replaceChildren();
    CURATED.filter(canShowVideo).forEach((item) => curatedGrid.append(renderCard(item, 'curated')));
    syncFavButtons();
    scheduleUpNext();
  }

  // Suggested videos on home are personal: they come from creators Preston
  // starred or opened in the creator boxes, and from creators of videos he
  // recently watched. With no history yet, they mix creators spread across
  // his creator list. Lists are mixed one video per creator at a time, so
  // the row shows several channels instead of one.
  function loadPickedCreators() {
    try {
      const saved = JSON.parse(localStorage.getItem(PICKED_KEY) || '[]');
      if (Array.isArray(saved)) {
        return saved.filter((name) => typeof name === 'string' && name.trim()).slice(0, PICKED_MAX);
      }
    } catch (e) {}
    return [];
  }

  function rememberPickedCreator(name) {
    const text = String(name || '').trim();
    if (!text || text.toLowerCase() === 'youtube') return;
    const picked = pickedCreators.filter((item) => !sameCreator(item, text));
    const next = [text].concat(picked).slice(0, PICKED_MAX);
    if (next.length === pickedCreators.length && next.every((item, i) => item === pickedCreators[i])) return;
    pickedCreators = next;
    try { localStorage.setItem(PICKED_KEY, JSON.stringify(pickedCreators)); } catch (e) {}
    if (suggestedLoaded) scheduleSuggestedUpdate();
    syncSettingsUi();
  }

  function suggestionChipFor(name) {
    const text = String(name || '').trim();
    if (!text || text.toLowerCase() === 'youtube') return null;
    const item = findCreatorChip(text);
    if (item) return { name: item.creator || item.label || text, channelId: item.channelId, key: item.channelId };
    return { name: text, channelId: '', key: 'name:' + text.toLowerCase() };
  }

  function personalSuggestionCreators() {
    const recent = [];
    const addRecent = (name) => {
      const text = String(name || '').trim();
      if (!text || text.toLowerCase() === 'youtube' || recent.some((item) => sameCreator(item, text))) return;
      recent.push(text);
    };
    Object.keys(progress)
      .map((id) => progress[id])
      .filter((entry) => entry && entry.author)
      .sort((a, b) => (b.at || 0) - (a.at || 0))
      .forEach((entry) => addRecent(entry.author));
    watchedVideos.forEach((entry) => addRecent(entry.author));
    const list = [];
    const seen = new Set();
    const add = (name) => {
      if (list.length >= SUGGEST_CREATORS) return;
      const creator = suggestionChipFor(name);
      if (!creator || seen.has(creator.key)) return;
      seen.add(creator.key);
      list.push(creator);
    };
    const fav = favorites.slice().reverse();
    const picks = pickedCreators.slice();
    let favAt = 0;
    let recentAt = 0;
    let pickAt = 0;
    // Alternate starred creators, recently watched creators and opened boxes.
    while (list.length < SUGGEST_CREATORS && (favAt < fav.length || recentAt < recent.length || pickAt < picks.length)) {
      if (favAt < fav.length) add(fav[favAt++]);
      if (list.length < SUGGEST_CREATORS && recentAt < recent.length) add(recent[recentAt++]);
      if (list.length < SUGGEST_CREATORS && pickAt < picks.length) add(picks[pickAt++]);
    }
    return list;
  }

  function fallbackSuggestionCreators(exclude, count) {
    const used = new Set();
    (exclude || []).forEach((creator) => {
      if (!creator) return;
      if (creator.channelId || creator.key) used.add(creator.channelId || creator.key);
    });
    const pool = creatorCatalog.filter((item) => (!hideShortCreators || !/shorts/i.test(item.creator || '')) && !used.has(item.channelId));
    const want = Math.min(count || SUGGEST_CREATORS, pool.length);
    const list = [];
    if (!want) return list;
    for (let i = 0; i < want; i++) {
      const item = pool[Math.floor(((i + 0.5) * pool.length) / want)];
      if (!item || used.has(item.channelId)) continue;
      used.add(item.channelId);
      list.push({ name: (item.creator || item.label || '').trim(), channelId: item.channelId, key: item.channelId });
    }
    return list;
  }

  function suggestionPlan() {
    const personal = personalSuggestionCreators();
    const creators = personal.length ? personal : fallbackSuggestionCreators([], SUGGEST_CREATORS);
    return {
      creators: creators,
      key: (personal.length ? 'personal:' : 'fallback:') + creators.map((creator) => creator.key).join('|')
    };
  }

  function fetchSuggestedSearch(creator) {
    return fromAnyServer((source) => fetchSearchFrom(source, creator.name).then((result) => {
      const items = filterVideos(result.items, creator.name);
      if (!items.length) throw new Error('No videos');
      return items;
    }), SUGGEST_SEARCH_SOURCES);
  }

  function suggestedItemsFrom(items, creator) {
    const seen = new Set();
    const list = [];
    (Array.isArray(items) ? items : []).forEach((raw) => {
      if (!raw || !VIDEO_ID.test(raw.videoId || '') || seen.has(raw.videoId)) return;
      const length = Number(raw.lengthSeconds);
      if (!(length > 0)) return;
      seen.add(raw.videoId);
      list.push({
        videoId: raw.videoId,
        title: raw.title || 'Untitled video',
        author: raw.author && raw.author !== 'YouTube' ? raw.author : creator.name,
        lengthSeconds: length,
        viewCount: raw.viewCount,
        publishedText: raw.publishedText || '',
        publishedAt: raw.publishedAt,
        isShort: raw.isShort === true ? true : undefined
      });
    });
    return list;
  }

  function cachedSuggestedFor(creator) {
    if (!creator.channelId) return [];
    const job = historyG.jobs.find((item) => item.channel && item.channel.id === creator.channelId);
    if (job && job.list && job.list.length) return job.list;
    return cachedRecent(creator.channelId, true) || [];
  }

  function fetchSuggestedCreator(creator) {
    const finish = (items) => {
      const clean = suggestedItemsFrom(items, creator);
      if (clean.length) return clean;
      const cached = suggestedItemsFrom(cachedSuggestedFor(creator), creator);
      if (cached.length) return cached;
      throw new Error('No videos');
    };
    if (creator.channelId) {
      return fetchChannelFrom(SUGGEST_CHANNEL_SOURCES[0], creator.channelId)
        .then((result) => result.items)
        .catch(() => fetchSuggestedSearch(creator))
        .then(finish);
    }
    return fetchSuggestedSearch(creator).then(finish);
  }

  function mixSuggested(lists, options) {
    const opts = options || {};
    const keepId = opts.keep || '';
    const limit = opts.limit || SUGGEST_COUNT;
    const watchedIds = new Set(Object.keys(progress));
    watchedVideos.forEach((entry) => { if (entry && entry.id) watchedIds.add(entry.id); });
    if (keepId) watchedIds.delete(keepId);
    const clean = lists.map((group) => {
      const own = new Set();
      return group.items.filter((item) => {
        if (!item || !VIDEO_ID.test(item.videoId || '') || !canShowVideo(item)) return false;
        if (watchedIds.has(item.videoId) || own.has(item.videoId)) return false;
        own.add(item.videoId);
        return true;
      });
    });
    const pos = clean.map(() => 0);
    const out = [];
    const seen = new Set();
    let added = true;
    while (out.length < limit && added) {
      added = false;
      for (let i = 0; i < clean.length && out.length < limit; i++) {
        while (pos[i] < clean[i].length) {
          const item = clean[i][pos[i]++];
          if (seen.has(item.videoId)) continue;
          seen.add(item.videoId);
          out.push(item);
          added = true;
          break;
        }
      }
    }
    if (keepId) {
      const at = out.findIndex((item) => item.videoId === keepId);
      if (at !== -1) return out.slice(at + 1).concat(out.slice(0, at));
    }
    return out;
  }

  function paintSuggested() {
    if (!suggestedLoaded || !suggestedGrid || !suggestedStatus) return;
    const visible = mixSuggested(suggestedLists);
    suggestedGrid.replaceChildren();
    visible.forEach((item) => suggestedGrid.append(renderCard(item, 'suggested')));
    syncFavButtons();
    renderSuggestions();
    scheduleUpNext();
    suggestedGrid.hidden = visible.length === 0;
    suggestedStatus.hidden = visible.length > 0;
    if (visible.length) {
      suggestedStatus.textContent = '';
      return;
    }
    const total = suggestedLists.reduce((sum, group) => sum + group.items.length, 0);
    const allowed = suggestedLists.reduce((sum, group) => sum + group.items.filter((item) => canShowVideo(item)).length, 0);
    suggestedStatus.textContent = total && allowed === 0
      ? 'Suggested videos are all shorts right now. Open Shorts to see them.'
      : (total ? 'You have watched the suggested videos already. Tap a topic or search to find more.' : 'No suggested videos right now. Search above, or tap a topic.');
  }

  function finishSuggested(lists) {
    suggestedLists = lists;
    suggestedLoaded = true;
    suggestedLoading = false;
    paintSuggested();
  }

  function paintLocalSuggested() {
    if (!suggestedGrid || !suggestedStatus) return;
    const jobs = historyG.jobs.filter((job) => job && job.list && job.list.length && (!hideShortCreators || !/shorts/i.test((job.channel && job.channel.name) || '')));
    const items = [];
    const seen = new Set();
    const watchedIds = new Set(watchedVideos.map((entry) => entry.id));
    const add = (raw, fallbackAuthor) => {
      if (!raw || items.length >= SUGGEST_COUNT) return;
      const id = raw.videoId || '';
      if (!VIDEO_ID.test(id) || seen.has(id) || watchedIds.has(id)) return;
      const item = {
        videoId: id,
        title: raw.title || 'Untitled video',
        author: raw.author || fallbackAuthor || 'YouTube',
        lengthSeconds: raw.lengthSeconds,
        viewCount: raw.viewCount,
        publishedText: raw.publishedText || '',
        publishedAt: raw.publishedAt,
        isShort: raw.isShort === true ? true : undefined
      };
      if (!canShowVideo(item)) return;
      seen.add(id);
      items.push(item);
    };
    if (jobs.length) {
      const maxLen = jobs.reduce((max, job) => Math.max(max, job.list.length), 0);
      for (let round = 0; round < maxLen && items.length < SUGGEST_COUNT; round++) {
        for (let j = 0; j < jobs.length && items.length < SUGGEST_COUNT; j++) {
          const video = jobs[j].list[round];
          if (video) add(video, jobs[j].channel && jobs[j].channel.name);
        }
      }
    }
    suggestedLists = jobs.map((job) => ({
      creator: { name: (job.channel && job.channel.name) || 'Creator', channelId: job.channel && job.channel.id, key: (job.channel && job.channel.id) || '' },
      items: job.list.slice()
    }));
    suggestedGrid.replaceChildren();
    items.forEach((item) => suggestedGrid.append(renderCard(item, 'suggested')));
    syncFavButtons();
    renderSuggestions();
    scheduleUpNext();
    suggestedGrid.hidden = items.length === 0;
    suggestedStatus.hidden = items.length > 0;
    suggestedStatus.textContent = items.length ? '' : 'Search for a creator above and tap their name to load videos.';
  }

  function loadSuggested() {
    suggestedPlan = 'local';
    suggestedLoaded = true;
    suggestedLoading = false;
    ++suggestedToken;
    paintLocalSuggested();
  }

  function scheduleSuggestedUpdate() {
    if (suggestedTimer) clearTimeout(suggestedTimer);
    suggestedTimer = setTimeout(() => {
      suggestedTimer = 0;
      paintLocalSuggested();
    }, 250);
  }

  function scheduleSuggestedUpdate() {
    if (suggestedTimer) clearTimeout(suggestedTimer);
    suggestedTimer = setTimeout(() => {
      suggestedTimer = 0;
      const plan = suggestionPlan();
      if (plan.key !== suggestedPlan || (!suggestedLoaded && !suggestedLoading)) loadSuggested();
      else if (suggestedLoaded) paintSuggested();
    }, 650);
  }

  function updateJustVisibility() {
    if (!justSection) return;
    justSection.hidden = !justVisible || (resultsSection && !resultsSection.hidden);
  }

  function updateRecentVisibility() {
    if (recentSection) recentSection.hidden = !recentVisible || (resultsSection && !resultsSection.hidden);
    updateJustVisibility();
    updateContinueVisibility();
  }

  function justUploadedItems() {
    const map = new Map();
    recentChannels().forEach((channel) => {
      const entry = recentCache[channel.id];
      if (!entry || !Array.isArray(entry.videos)) return;
      cleanRecentVideos(entry.videos).forEach((video, index) => {
        const stamp = Number(video.publishedAt);
        const when = Number.isFinite(stamp) && stamp > 0 ? stamp : 0;
        const found = map.get(video.videoId);
        if (found) {
          if (when > found.when) {
            found.when = when;
            found.item = video;
          }
          return;
        }
        map.set(video.videoId, { when: when, order: channel.order * 100 + index, item: video });
      });
    });
    const list = Array.from(map.values());
    list.sort((a, b) => (b.when - a.when) || (a.order - b.order));
    return list;
  }

  function justCard(item) {
    const when = Number(item.publishedAt);
    const fresh = Object.assign({}, item, {
      publishedText: Number.isFinite(when) && when > 0 ? recentAge(new Date(when).toISOString()) : (item.publishedText || '')
    });
    return renderCard(fresh, 'just');
  }

  function renderJustUploaded() {
    if (!justSection || !justList) return;
    const all = justUploadedItems().filter((entry) => canShowVideo(entry.item));
    if (!all.length) {
      justCards.forEach((node) => {
        if (node.parentNode === justList) justList.removeChild(node);
      });
      justCards.clear();
      justVisible = false;
      if (justMore) justMore.hidden = true;
      updateJustVisibility();
      return;
    }
    justVisible = true;
    const want = Math.min(justShown, all.length);
    const wanted = new Set();
    for (let i = 0; i < want; i++) wanted.add(all[i].item.videoId);
    justCards.forEach((node, id) => {
      if (wanted.has(id)) return;
      if (node.parentNode === justList) justList.removeChild(node);
      justCards.delete(id);
    });
    let cursor = justList.firstChild;
    for (let i = 0; i < want; i++) {
      const id = all[i].item.videoId;
      let node = justCards.get(id);
      if (!node) {
        node = justCard(all[i].item);
        justCards.set(id, node);
      }
      if (node === cursor) {
        cursor = cursor.nextSibling;
      } else {
        justList.insertBefore(node, cursor);
      }
    }
    while (cursor) {
      const next = cursor.nextSibling;
      justList.removeChild(cursor);
      cursor = next;
    }
    if (justMore) justMore.hidden = all.length <= want;
    if (justStatus) justStatus.textContent = 'Newest videos from all creators, newest first. Tap one to play it.';
    updateJustVisibility();
    syncFavButtons();
  }

  function showMoreJust() {
    const before = Math.min(justShown, justUploadedItems().length);
    justShown += JUST_BATCH;
    renderJustUploaded();
    if (justMore && justMore.hidden && justList) {
      const cards = justList.querySelectorAll('.ent-result');
      const target = cards[Math.min(before, cards.length - 1)];
      if (target) target.focus();
    }
  }

  function toggleJust() {
    if (!justSection || !justToggle) return;
    const collapsed = justSection.classList.toggle('is-collapsed');
    justToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    justToggle.textContent = collapsed ? 'Show' : 'Hide';
    justToggle.setAttribute('aria-label', (collapsed ? 'Show' : 'Hide') + ' Just uploaded videos');
  }

  function loadRecentCache() {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_KEY) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
    } catch (e) {}
    return {};
  }

  function saveRecentCache() {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentCache));
    } catch (e) {}
  }

  function loadRecentTotals() {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_TOTALS_KEY) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
    } catch (e) {}
    return {};
  }

  function saveRecentTotals() {
    try {
      localStorage.setItem(RECENT_TOTALS_KEY, JSON.stringify(recentTotals));
    } catch (e) {}
  }

  function recentTotalFor(channelId, loaded) {
    const saved = Number(recentTotals[channelId]);
    const known = saved > 0 ? saved : (RECENT_KNOWN_TOTALS[channelId] || 0);
    return Math.max(loaded || 0, known || 0);
  }

  function recentCountText(value) {
    return Number(value).toLocaleString('en-US');
  }

  function recentChannels() {
    const seen = new Set();
    const list = [];
    chosenCreators.forEach((id, index) => {
      const item = creatorById(id);
      if (!item || seen.has(id)) return;
      seen.add(id);
      list.push({ id: id, name: item.label || item.creator, order: index });
    });
    return list;
  }

  function cleanRecentVideos(raw) {
    const seen = new Set();
    const list = [];
    (Array.isArray(raw) ? raw : []).forEach((entry) => {
      if (list.length >= RECENT_MAX || !entry || typeof entry !== 'object') return;
      const id = typeof entry.videoId === 'string' ? entry.videoId : '';
      if (!VIDEO_ID.test(id) || seen.has(id)) return;
      seen.add(id);
      const views = Number(entry.viewCount);
      const length = Number(entry.lengthSeconds);
      const when = Number(entry.publishedAt);
      list.push({
        videoId: id,
        title: typeof entry.title === 'string' && entry.title.trim() ? entry.title : 'Untitled video',
        author: typeof entry.author === 'string' && entry.author.trim() ? entry.author : 'YouTube',
        lengthSeconds: Number.isFinite(length) && length > 0 ? length : undefined,
        viewCount: Number.isFinite(views) && views > 0 ? views : 0,
        publishedAt: Number.isFinite(when) && when > 0 ? when : undefined,
        publishedText: typeof entry.publishedText === 'string' ? entry.publishedText : '',
        isShort: entry.isShort === true ? true : undefined
      });
    });
    return list;
  }

  function cachedRecent(channelId, allowStale) {
    const entry = recentCache[channelId];
    if (!entry || !Array.isArray(entry.videos) || !entry.videos.length) return null;
    if (!allowStale && Date.now() - (Number(entry.at) || 0) >= RECENT_TTL) return null;
    const list = cleanRecentVideos(entry.videos);
    if (!list.length) return null;
    if (!allowStale && !list.some((video) => video.publishedAt > 0)) return null;
    return list;
  }

  function recentAge(iso) {
    const time = Date.parse(iso || '');
    if (!Number.isFinite(time)) return '';
    const diff = Math.max(0, Date.now() - time);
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

  function parseRecentFeed(text, fallbackName) {
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    if (!doc || doc.getElementsByTagName('parsererror').length) throw new Error('Bad feed');
    const entries = Array.from(doc.getElementsByTagNameNS(RECENT_ATOM, 'entry'));
    const videos = [];
    const seen = new Set();
    entries.forEach((entry) => {
      if (videos.length >= RECENT_MAX) return;
      const idEl = entry.getElementsByTagNameNS(RECENT_YT, 'videoId')[0];
      const id = idEl ? idEl.textContent.trim() : '';
      if (!VIDEO_ID.test(id) || seen.has(id)) return;
      const titleEl = entry.getElementsByTagNameNS(RECENT_ATOM, 'title')[0];
      const title = titleEl ? titleEl.textContent.trim() : '';
      if (!title) return;
      const authorEl = entry.getElementsByTagNameNS(RECENT_ATOM, 'name')[0];
      const author = authorEl && authorEl.textContent.trim() ? authorEl.textContent.trim() : fallbackName;
      const publishedEl = entry.getElementsByTagNameNS(RECENT_ATOM, 'published')[0];
      const publishedRaw = publishedEl ? publishedEl.textContent.trim() : '';
      const publishedTime = Date.parse(publishedRaw);
      const hasTime = Number.isFinite(publishedTime) && publishedTime > 0;
      const statsEl = entry.getElementsByTagNameNS(RECENT_MEDIA, 'statistics')[0];
      const views = statsEl ? Number(statsEl.getAttribute('views')) : 0;
      const linkEl = entry.getElementsByTagNameNS(RECENT_ATOM, 'link')[0];
      const linkHref = linkEl ? (linkEl.getAttribute('href') || '') : '';
      seen.add(id);
      videos.push({
        videoId: id,
        title: title,
        author: author || 'YouTube',
        viewCount: Number.isFinite(views) && views > 0 ? views : 0,
        publishedAt: hasTime ? publishedTime : undefined,
        publishedText: hasTime ? recentAge(publishedRaw) : '',
        isShort: /\/shorts\//.test(linkHref) || undefined
      });
    });
    if (!videos.length) throw new Error('No videos');
    return videos;
  }

  function videoIdFromItem(item) {
    const guid = typeof item.guid === 'string' ? item.guid : '';
    const fromGuid = /^yt:video:([A-Za-z0-9_-]{11})$/.exec(guid);
    if (fromGuid) return fromGuid[1];
    const link = typeof item.link === 'string' ? item.link : '';
    const match = /(?:\/watch\?v=|\/shorts\/|\/embed\/|\/live\/|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(link);
    return match ? match[1] : '';
  }

  function invidiousVideoList(entries, fallbackName, max) {
    const videos = [];
    const seen = new Set();
    (Array.isArray(entries) ? entries : []).forEach((entry) => {
      if (max > 0 && videos.length >= max) return;
      if (!entry || typeof entry !== 'object') return;
      const item = normalizeVideo(entry);
      if (!item || item.isShort || seen.has(item.videoId)) return;
      seen.add(item.videoId);
      const views = Number(item.viewCount);
      const stamp = Number(entry.published);
      const published = item.publishedText || (Number.isFinite(stamp) && stamp > 0 ? recentAge(new Date(stamp * 1000).toISOString()) : '');
      videos.push({
        videoId: item.videoId,
        title: item.title || 'Untitled video',
        author: item.author === 'YouTube' && fallbackName ? fallbackName : item.author,
        lengthSeconds: item.lengthSeconds,
        viewCount: Number.isFinite(views) && views > 0 ? views : 0,
        publishedAt: Number.isFinite(stamp) && stamp > 0 ? stamp * 1000 : undefined,
        publishedText: published
      });
    });
    return videos;
  }

  function parseRecentJson(source, data, fallbackName) {
    if (!data || typeof data !== 'object') throw new Error('Bad data');
    const videos = [];
    const seen = new Set();
    if (source.kind === 'rss2json') {
      if (data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('Bad data');
      const feedAuthor = data.feed && typeof data.feed.author === 'string' ? data.feed.author.trim() : '';
      data.items.forEach((item) => {
        if (videos.length >= RECENT_MAX || !item || typeof item !== 'object') return;
        const id = videoIdFromItem(item);
        if (!VIDEO_ID.test(id) || seen.has(id)) return;
        const title = typeof item.title === 'string' ? item.title.trim() : '';
        if (!title) return;
        const author = typeof item.author === 'string' && item.author.trim() ? item.author.trim() : (feedAuthor || fallbackName);
        const rawDate = typeof item.pubDate === 'string' ? item.pubDate.trim() : '';
        let when = NaN;
        if (rawDate) {
          when = Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(rawDate) ? rawDate : rawDate.replace(' ', 'T') + 'Z');
          if (!Number.isFinite(when)) when = Date.parse(rawDate);
        }
        seen.add(id);
        videos.push({
          videoId: id,
          title: title,
          author: author || 'YouTube',
          viewCount: 0,
          publishedAt: Number.isFinite(when) ? when : undefined,
          publishedText: Number.isFinite(when) ? recentAge(new Date(when).toISOString()) : '',
          isShort: /\/shorts\//.test(typeof item.link === 'string' ? item.link : '') || undefined
        });
      });
    } else if (source.kind === 'invidious') {
      if (!Array.isArray(data.videos)) throw new Error('Bad data');
      invidiousVideoList(data.videos, fallbackName, RECENT_MAX).forEach((video) => videos.push(video));
    } else {
      throw new Error('Bad data');
    }
    if (!videos.length) throw new Error('No videos');
    return videos;
  }

  function feedUrlFor(channelId) {
    return 'https://www.youtube.com/feeds/videos.xml?channel_id=' + encodeURIComponent(channelId);
  }

  function recentSourceUrl(source, channelId) {
    if (source.kind === 'piped') return source.base + '/feeds/videos.xml?channel_id=' + encodeURIComponent(channelId) + '&host=www.youtube.com';
    if (source.kind === 'allorigins') return source.base + '?url=' + encodeURIComponent(feedUrlFor(channelId));
    if (source.kind === 'rss2json') return source.base + '?rss_url=' + encodeURIComponent(feedUrlFor(channelId));
    return source.base + '/api/v1/channels/' + encodeURIComponent(channelId) + '/videos';
  }

  function fetchRecentFrom(source, channelId, fallbackName) {
    const controller = new AbortController();
    recentControllers.add(controller);
    const timer = setTimeout(() => controller.abort(), RECENT_TIMEOUT);
    const url = recentSourceUrl(source, channelId);
    const xml = source.kind === 'piped' || source.kind === 'allorigins';
    return fetch(url, { signal: controller.signal, headers: { Accept: xml ? 'application/xml, text/xml' : 'application/json' } })
      .then((response) => {
        if (!response.ok) throw new Error('Server error');
        if (xml) return response.text().then((text) => parseRecentFeed(text, fallbackName));
        return response.json().then((data) => parseRecentJson(source, data, fallbackName));
      })
      .then((videos) => cleanRecentVideos(videos))
      .then((videos) => {
        if (!videos.length) throw new Error('No videos');
        return videos;
      })
      .finally(() => {
        clearTimeout(timer);
        recentControllers.delete(controller);
      });
  }

  function fetchRecentChannel(channelId, fallbackName, shouldStop, budgetMs) {
    const total = RECENT_FEEDS.length;
    const start = recentFeedIndex % total;
    const budget = Number(budgetMs) > 0 ? Number(budgetMs) : RECENT_TIMEOUT * total * 2 + 1000;
    const endAt = Date.now() + budget;
    let tries = 0;
    const next = () => {
      if (shouldStop && shouldStop()) return Promise.reject(new Error('Stopped'));
      if (tries >= total * 2 || Date.now() >= endAt) return Promise.reject(new Error('No feed'));
      const index = (start + tries) % total;
      tries++;
      return fetchRecentFrom(RECENT_FEEDS[index], channelId, fallbackName)
        .then((videos) => {
          recentFeedIndex = index;
          return videos;
        })
        .catch(next);
    };
    return next();
  }

  function historyApiPath(channelId, continuation) {
    return '/api/v1/channels/' + encodeURIComponent(channelId) + '/videos' + (continuation ? '?continuation=' + encodeURIComponent(continuation) : '');
  }

  function historySleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
  }

  function historyWake() {
    Array.from(historyG.waiters).forEach((wake) => wake());
  }

  function historyWait(ms) {
    return new Promise((resolve) => {
      let timer = 0;
      const done = () => {
        clearTimeout(timer);
        historyG.waiters.delete(done);
        resolve();
      };
      timer = setTimeout(done, Math.max(0, ms));
      historyG.waiters.add(done);
    });
  }

  function historyJinaSlot() {
    const run = historyG.jinaGate.then(() => {
      const step = () => {
        const now = Date.now();
        if (historyG.jinaBlockedUntil > now) return historySleep(historyG.jinaBlockedUntil - now + 50).then(step);
        historyG.jinaTimes = historyG.jinaTimes.filter((stamp) => now - stamp < HISTORY_JINA_WINDOW);
        if (historyG.jinaTimes.length >= HISTORY_JINA_MAX) {
          return historySleep(historyG.jinaTimes[0] + HISTORY_JINA_WINDOW - now + 50).then(step);
        }
        if (HISTORY_JINA_GAP > 0 && historyG.jinaNextAt > now) return historySleep(historyG.jinaNextAt - now).then(step);
        historyG.jinaTimes.push(Date.now());
        if (HISTORY_JINA_GAP > 0) historyG.jinaNextAt = Date.now() + HISTORY_JINA_GAP;
        return Promise.resolve();
      };
      return step();
    });
    historyG.jinaGate = run.catch(() => {});
    return run;
  }

  function historyReadPage(url, fallbackName) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), HISTORY_TIMEOUT);
    return fetch(url, { signal: controller.signal })
      .then((response) => {
        if (response.status === 429) {
          const error = new Error('Too many requests');
          error.rateLimited = true;
          const retry = Number(response.headers.get('retry-after'));
          if (Number.isFinite(retry) && retry > 0) error.retryAfter = retry * 1000;
          throw error;
        }
        if (!response.ok) throw new Error('Server error');
        return response.text();
      })
      .then((text) => {
        const start = text.indexOf('{');
        if (start < 0) throw new Error('Bad data');
        const data = JSON.parse(text.slice(start));
        if (!data || typeof data !== 'object' || !Array.isArray(data.videos)) throw new Error('Bad data');
        return {
          videos: invidiousVideoList(data.videos, fallbackName, 0),
          continuation: data.continuation ? String(data.continuation) : null
        };
      })
      .finally(() => clearTimeout(timer));
  }

  function historyProxyPage(index, api, fallbackName) {
    const proxy = historyG.proxies[index];
    if (!proxy) return Promise.reject(new Error('No proxy'));
    if (proxy.blockedUntil > Date.now()) {
      const error = new Error('Source cooling down');
      error.skipped = true;
      return Promise.reject(error);
    }
    return historyReadPage(HISTORY_PROXIES[index](api), fallbackName).then((page) => {
      proxy.fails = 0;
      proxy.blockedUntil = 0;
      return page;
    }, (error) => {
      if (error && error.rateLimited) {
        const wait = error.retryAfter || HISTORY_PROXY_COOLDOWN;
        proxy.blockedUntil = Date.now() + wait;
        proxy.fails = 0;
      } else {
        proxy.fails++;
        if (proxy.fails >= HISTORY_PROXY_FAILS) {
          proxy.blockedUntil = Date.now() + HISTORY_PROXY_COOLDOWN;
          proxy.fails = 0;
        }
      }
      throw error;
    });
  }

  function historyProxyChain(api, fallbackName, markRate) {
    let chain = Promise.reject(new Error('Proxy'));
    HISTORY_PROXIES.forEach((_, index) => {
      chain = chain.catch(() => historyProxyPage(index, api, fallbackName).catch((error) => {
        if (error && error.rateLimited) markRate();
        throw error;
      }));
    });
    return chain;
  }

  function fetchHistoryPage(channelId, continuation, fallbackName) {
    const api = HISTORY_SOURCE + historyApiPath(channelId, continuation);
    const backups = [
      'https://yt.chocolatemoo53.com' + historyApiPath(channelId, continuation),
      'https://api.allorigins.win/raw?url=' + encodeURIComponent(api)
    ];
    let rateLimited = false;
    const markRate = () => { rateLimited = true; };
    return historyProxyChain(api, fallbackName, markRate)
      .catch(() => historyJinaSlot()
        .then(() => historyReadPage(HISTORY_READER + api, fallbackName))
        .catch((error) => {
          if (error && error.rateLimited) {
            rateLimited = true;
            const wait = error.retryAfter || HISTORY_JINA_COOLDOWN;
            historyG.jinaBlockedUntil = Math.max(historyG.jinaBlockedUntil, Date.now() + wait);
          }
          let chain = Promise.reject(new Error('Backup'));
          backups.forEach((url) => {
            chain = chain.catch(() => historyReadPage(url, fallbackName).catch((backupError) => {
              if (backupError && backupError.rateLimited) rateLimited = true;
              throw backupError;
            }));
          });
          return chain;
        }))
      .catch(() => {
        const error = new Error('No history source');
        error.rateLimited = rateLimited;
        throw error;
      });
  }

  function buildRecentChannel(channel) {
    const block = document.createElement('section');
    block.className = 'ent-recent-channel is-folded';
    block.dataset.channel = channel.id;
    block.dataset.order = String(channel.order);
    block.dataset.loaded = '0';
    block.dataset.done = '0';
    block.dataset.pages = '0';
    const heading = document.createElement('h3');
    heading.className = 'ent-recent-name';
    heading.id = 'entRecent-' + channel.id;
    heading.textContent = channel.name;
    heading.tabIndex = 0;
    heading.setAttribute('role', 'button');
    heading.setAttribute('aria-label', 'Load all videos from ' + channel.name);
    heading.title = 'Tap to load every video from ' + channel.name;
    block.setAttribute('aria-labelledby', heading.id);
    const grid = document.createElement('ul');
    grid.className = 'ent-grid is-loading';
    grid.id = 'entRecentGrid-' + channel.id;
    const wait = document.createElement('li');
    wait.className = 'ent-recent-wait';
    wait.textContent = 'Loading videos…';
    grid.append(wait);
    const list = [];
    const seenIds = new Set();
    const state = {
      collapsed: true,
      continuation: null,
      seenCont: new Set(),
      pages: 0,
      done: false,
      failed: false,
      loading: false,
      retryAt: 0,
      fails: 0,
      rateFails: 0,
      emptyPages: 0,
      visible: 0,
      shorts: 0
    };
    const avatar = document.createElement('span');
    avatar.className = 'ent-recent-avatar ent-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.style.background = avatarColor(channel.name);
    avatar.textContent = channel.name.trim().charAt(0).toUpperCase() || 'Y';
    block.append(avatar, heading, grid);

    const wrap = document.createElement('div');
    wrap.className = 'ent-more-wrap ent-recent-more-wrap';
    const shuffle = document.createElement('button');
    shuffle.type = 'button';
    shuffle.className = 'ent-shuffle';
    shuffle.dataset.channel = channel.id;
    shuffle.dataset.name = channel.name;
    shuffle.setAttribute('aria-pressed', 'false');
    shuffle.setAttribute('aria-label', 'Shuffle videos from ' + channel.name);
    shuffle.title = 'Shuffle videos from ' + channel.name;
    shuffle.innerHTML = SHUFFLE_ICON + '<span>Shuffle</span>';
    shuffle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleShuffleForJob(job);
    });
    const showMore = document.createElement('button');
    showMore.type = 'button';
    showMore.className = 'ent-more';
    showMore.hidden = true;
    showMore.setAttribute('aria-controls', grid.id);
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'ent-more';
    more.setAttribute('aria-controls', grid.id);
    more.setAttribute('aria-expanded', 'false');
    more.textContent = 'Show all from ' + channel.name;
    const msg = document.createElement('p');
    msg.className = 'ent-more-msg';
    msg.textContent = 'Loading videos…';
    const actions = document.createElement('div');
    actions.className = 'ent-recent-actions';
    actions.append(shuffle, more);
    wrap.append(showMore, msg);
    block.append(actions, wrap);

    // A creator box renders cards only while it is open: 24 at first, then
    // 24 more per "Show 24 more". With 192 creators, building cards for every
    // closed box at once would put thousands of cards in the page and run
    // phones out of memory. The data still loads in the background and counts
    // as before; cards are built from it when a box opens.
    let renderLimit = RECENT_RENDER_BATCH;
    let renderedCount = 0;
    let scanIndex = 0;
    let renderedShortMode = null;

    const ensureWait = (text, loading) => {
      if (wait.parentNode !== grid) grid.append(wait);
      wait.textContent = text;
      grid.classList.toggle('is-loading', !!loading);
    };

    // When a creator's newest videos are all Shorts, show those Shorts as
    // cards instead of an empty block. If a regular video arrives later,
    // rebuildGrid swaps the block back to regular videos only.
    const shortFallback = () => state.visible === 0 && state.shorts > 0;

    const appendRendered = () => {
      if (state.collapsed) return 0;
      const useShorts = shortFallback();
      let added = 0;
      while (scanIndex < list.length && renderedCount < renderLimit) {
        const index = scanIndex;
        const item = list[index];
        scanIndex++;
        const isShort = isShortVideo(item);
        if (useShorts ? !isShort : !canShowVideo(item)) continue;
        if (wait.parentNode === grid) grid.removeChild(wait);
        grid.classList.remove('is-loading');
        grid.append(renderCard(item, 'recent', { job: job, index: index, shortFallback: useShorts }));
        renderedCount++;
        added++;
      }
      renderedShortMode = useShorts;
      return added;
    };

    const rebuildGrid = () => {
      Array.from(grid.querySelectorAll('.ent-card-item')).forEach((node) => node.remove());
      renderedCount = 0;
      scanIndex = 0;
      renderedShortMode = null;
      if (wait.parentNode !== grid) grid.append(wait);
      grid.classList.toggle('is-loading', list.length === 0 && !state.done);
      appendRendered();
      refresh();
    };

    const refresh = () => {
      const visibleTotal = state.visible;
      const shortTotal = state.shorts;
      const useShorts = shortFallback();
      const shownTotal = useShorts ? shortTotal : visibleTotal;
      msg.hidden = false;
      if (state.done) {
        if (state.failed) {
          msg.textContent = shownTotal
            ? 'Could not load all videos. ' + shownTotal + (useShorts ? (shownTotal === 1 ? ' Short' : ' Shorts') : (shownTotal === 1 ? ' video' : ' videos')) + ' loaded.'
            : 'Could not load videos from this creator.';
        } else if (visibleTotal) {
          msg.textContent = 'All ' + visibleTotal + (visibleTotal === 1 ? ' video' : ' videos') + ' loaded.';
        } else if (shortTotal) {
          msg.textContent = 'Only ' + shortTotal + (shortTotal === 1 ? ' Short' : ' Shorts') + ' found from this creator.';
        } else {
          msg.textContent = 'No videos found.';
        }
      } else {
        const loaded = list.length;
        const total = recentTotalFor(channel.id, loaded);
        if (useShorts) {
          msg.textContent = 'Newest videos are ' + shortTotal + (shortTotal === 1 ? ' Short' : ' Shorts') + '. Loading all videos… ' + recentCountText(loaded) + (total > loaded ? ' of ' + recentCountText(total) : ' loaded');
        } else if (historyG.started || (historyG.focus && historyG.focus.channel && historyG.focus.channel.id === channel.id)) {
          msg.textContent = 'Loading all videos… ' + recentCountText(loaded) + (total > loaded ? ' of ' + recentCountText(total) : ' loaded');
        } else {
          msg.textContent = 'Loading videos… ' + loaded + ' loaded';
        }
      }
      more.textContent = state.collapsed ? 'Show all' : 'Show fewer';
      more.setAttribute('aria-label', (state.collapsed ? 'Show all videos from ' : 'Show fewer videos from ') + channel.name);
      more.setAttribute('aria-expanded', state.collapsed ? 'false' : 'true');
      const remaining = Math.max(0, shownTotal - renderedCount);
      showMore.hidden = state.collapsed || remaining === 0;
      if (remaining > 0) {
        const nextBatch = Math.min(RECENT_RENDER_BATCH, remaining);
        showMore.textContent = 'Show ' + nextBatch + ' more';
        showMore.setAttribute('aria-label', 'Show ' + nextBatch + ' more videos from ' + channel.name + ', ' + recentCountText(renderedCount) + ' of ' + recentCountText(shownTotal) + ' shown');
      }
      if (!list.length) {
        wait.textContent = state.done
          ? (state.failed ? 'Could not load videos.' : 'No videos found.')
          : 'Loading videos…';
        grid.classList.toggle('is-loading', !state.done);
      }
      block.dataset.loaded = String(list.length);
      block.dataset.done = state.done && !state.failed ? '1' : '0';
      block.dataset.failed = state.failed ? '1' : '0';
      block.dataset.pages = String(state.pages);
    };

    showMore.addEventListener('click', () => {
      renderLimit += RECENT_RENDER_BATCH;
      appendRendered();
      refresh();
      if (showMore.hidden) more.focus({ preventScroll: true });
    });

    more.addEventListener('click', (event) => {
      event.stopPropagation();
      if (state.collapsed) {
        openCreatorPanel(job);
        historyFocusJob(job, true);
      } else {
        foldJob(job);
        more.focus({ preventScroll: true });
      }
    });

    const job = {
      channel: channel,
      block: block,
      list: list,
      seenIds: seenIds,
      state: state,
      refresh: refresh,
      render: appendRendered,
      ensureIndex: (index) => {
        const target = Math.max(0, Number(index) || 0);
        const useShorts = shortFallback();
        let need = 0;
        for (let i = 0; i < list.length && i <= target; i++) {
          if (useShorts ? isShortVideo(list[i]) : canShowVideo(list[i])) need++;
        }
        if (need <= renderLimit) return;
        renderLimit = Math.ceil(need / RECENT_RENDER_BATCH) * RECENT_RENDER_BATCH;
        appendRendered();
        refresh();
      },
      applyFilter: () => {
        state.visible = 0;
        state.shorts = 0;
        list.forEach((video) => {
          if (canShowVideo(video)) state.visible++;
          else if (isShortVideo(video)) state.shorts++;
        });
        if (!state.collapsed) rebuildGrid();
        else refresh();
      },
      // Only history pages count toward the end check. A recent feed that
      // arrives after a history page adds nothing new, and that must not
      // look like an empty history page.
      merge: (fresh, countEmpty) => {
        if (state.removed) return 0;
        let added = 0;
        let enriched = false;
        (Array.isArray(fresh) ? fresh : []).forEach((video) => {
          if (!video) return;
          if (seenIds.has(video.videoId)) {
            // The RSS feed has views and dates but no duration. History
            // pages carry the duration, so fill it in on the RSS entry.
            const existing = list.find((item) => item.videoId === video.videoId);
            if (existing) {
              if (!(Number(existing.lengthSeconds) > 0) && Number(video.lengthSeconds) > 0) {
                existing.lengthSeconds = video.lengthSeconds;
                enriched = true;
              }
              if (!(Number(existing.viewCount) > 0) && Number(video.viewCount) > 0) existing.viewCount = video.viewCount;
              if (!existing.publishedText && video.publishedText) existing.publishedText = video.publishedText;
            }
            return;
          }
          seenIds.add(video.videoId);
          list.push(video);
          if (canShowVideo(video)) state.visible++;
          else if (isShortVideo(video)) state.shorts++;
          added++;
          markNewVideo(video);
        });
        if (added || enriched) {
          state.emptyPages = 0;
          const shortModeNow = shortFallback();
          if (!state.collapsed) {
            if (enriched || (renderedShortMode !== null && renderedShortMode !== shortModeNow)) rebuildGrid();
            else appendRendered();
          }
          hideRecentFallback();
          scheduleUpNext();
        } else if (countEmpty !== false) {
          state.emptyPages++;
        }
        return added;
      }
    };
    heading.addEventListener('click', (event) => {
      event.stopPropagation();
      historyStartCreator(job);
    });
    heading.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'Spacebar') return;
      event.preventDefault();
      event.stopPropagation();
      historyStartCreator(job);
    });
    historyG.jobs.push(job);
    block.addEventListener('pointerdown', () => historyFocusJob(job, true));
    block.addEventListener('click', () => {
      if (state.collapsed) openCreatorPanel(job);
      historyFocusJob(job, true);
    });
    block.addEventListener('focusin', () => historyFocusJob(job, true));
    return job;
  }

  // One creator panel shows at a time, at the top of the recent list. Opening
  // another creator closes the old panel, puts its row back in chip order,
  // and shows the new creator's panel in the same spot.
  function restoreRecentOrder(job) {
    if (!recentList || !job || !job.block) return;
    const block = job.block;
    if (block.parentNode === recentList) recentList.removeChild(block);
    const order = Number(job.channel && job.channel.order);
    let ref = null;
    for (let i = 0; i < recentList.children.length; i++) {
      const other = recentList.children[i];
      if (Number(other.dataset.order) > order) { ref = other; break; }
    }
    recentList.insertBefore(block, ref);
  }

  function foldJob(job) {
    if (!job || job.state.collapsed) return;
    job.state.collapsed = true;
    job.block.classList.add('is-folded');
    if (historyG.openJob === job) historyG.openJob = null;
    restoreRecentOrder(job);
    job.refresh();
    if (!historyG.openJob) markTopic(null);
    syncChosenActive();
  }

  function unfoldJob(job) {
    if (!job || !job.state.collapsed) return;
    job.state.collapsed = false;
    job.block.classList.remove('is-folded');
    if (job.render) job.render();
    job.refresh();
  }

  function openCreatorPanel(job) {
    if (!job || !job.block) return;
    const previous = historyG.openJob;
    if (previous !== job) {
      if (previous) foldJob(previous);
      if (recentList && job.block.parentNode === recentList) {
        recentList.insertBefore(job.block, recentList.firstChild);
      }
      unfoldJob(job);
      historyG.openJob = job;
    } else {
      unfoldJob(job);
    }
    if (job.channel && job.channel.name) markTopic(job.channel.name);
    rememberPickedCreator(job.channel && job.channel.name);
    if (historyG.prioritizeRecent && job.channel) historyG.prioritizeRecent(job.channel.id);
    if (typeof job.block.scrollIntoView === 'function') {
      job.block.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    syncChosenActive();
  }

  function historyStartCreator(job) {
    if (!job) return;
    recentVisible = true;
    updateRecentVisibility();
    openCreatorPanel(job);
    if (job.state.done) {
      if (historyG.focus && historyG.focus !== job && !historyG.finished) {
        historyG.focus = null;
        historyWake();
      }
    } else {
      historyFocusJob(job, true);
    }
  }

  function historyFocusJob(job, explicit) {
    if (!job || job.state.done || historyG.finished) return;
    if (explicit) historyG.focusHoldUntil = Date.now() + 900;
    if (historyG.focus === job) return;
    historyG.focus = job;
    job.refresh();
    historyWake();
  }

  function historyPickVisibleJob(force) {
    if (!historyG.jobs.length || Date.now() < historyG.focusHoldUntil) return;
    if (!force && Date.now() > historyG.scrollIntentUntil) return;
    const line = window.innerHeight * 0.4;
    let best = null;
    let bestDist = Infinity;
    let bestHeight = -1;
    historyG.jobs.forEach((job) => {
      const rect = job.block.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      const dist = line < rect.top ? rect.top - line : (line > rect.bottom ? line - rect.bottom : 0);
      const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      if (dist < bestDist - 0.5 || (Math.abs(dist - bestDist) <= 0.5 && visible > bestHeight)) {
        best = job;
        bestDist = dist;
        bestHeight = visible;
      }
    });
    if (best) historyFocusJob(best, false);
  }

  function historyWatchViewport() {
    if (historyG.scrollHandler) {
      window.removeEventListener('scroll', historyG.scrollHandler);
      window.removeEventListener('resize', historyG.scrollHandler);
    }
    const onView = () => {
      if (Date.now() < historyG.scrollIntentUntil) historyG.scrollIntentUntil = Date.now() + 250;
      if (historyG.viewRaf) return;
      historyG.viewRaf = requestAnimationFrame(() => {
        historyG.viewRaf = 0;
        historyPickVisibleJob();
      });
    };
    historyG.scrollHandler = onView;
    window.addEventListener('scroll', onView, { passive: true });
    window.addEventListener('resize', onView, { passive: true });
    if (!historyG.intentBound) {
      historyG.intentBound = true;
      window.addEventListener('wheel', () => {
        historyG.scrollIntentUntil = Math.max(historyG.scrollIntentUntil, Date.now() + 900);
      }, { passive: true });
      window.addEventListener('touchmove', () => {
        historyG.scrollIntentUntil = Math.max(historyG.scrollIntentUntil, Date.now() + 1400);
      }, { passive: true });
      window.addEventListener('keydown', (event) => {
        const key = event.key;
        if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'PageUp' || key === 'PageDown' || key === 'Home' || key === 'End' || key === ' ' || key === 'Spacebar') {
          historyG.scrollIntentUntil = Math.max(historyG.scrollIntentUntil, Date.now() + 900);
        }
      }, { passive: true });
    }
  }

  function historyStatusText() {
    const jobs = historyG.jobs;
    if (!jobs.length) return '';
    let done = 0;
    let failed = 0;
    let videos = 0;
    let waiting = false;
    const now = Date.now();
    jobs.forEach((job) => {
      videos += job.list.length;
      if (job.state.done) {
        if (job.state.failed) failed++;
        else done++;
      } else if (job.state.retryAt && job.state.retryAt > now) waiting = true;
    });
    const finished = done + failed;
    if (finished >= jobs.length) {
      if (failed) {
        if (jobs.length === 1) return 'Could not load all videos from this creator. ' + videos + (videos === 1 ? ' video' : ' videos') + ' loaded.';
        return 'All ' + jobs.length + ' creators finished. ' + videos + ' videos in all. ' + failed + (failed === 1 ? ' creator' : ' creators') + ' could not load all videos. Tap one to play it.';
      }
      if (jobs.length === 1) return 'All videos loaded. ' + videos + (videos === 1 ? ' video' : ' videos') + '. Tap one to play it.';
      return 'All videos from ' + jobs.length + ' creators loaded. ' + videos + ' videos in all. Tap one to play it.';
    }
    if (jobs.length === 1) return 'Loading all videos… ' + videos + ' loaded' + (waiting ? '. Waiting to try again.' : '.');
    return 'Loading all videos… ' + finished + ' of ' + jobs.length + ' creators done. ' + videos + ' loaded' + (waiting ? '. Waiting to try again.' : '.');
  }

  function historyUpdateStatus(force) {
    if (!recentStatus || !historyG.jobs.length) return;
    const now = Date.now();
    if (force) {
      clearTimeout(historyG.statusTimer);
      historyG.statusTimer = 0;
      historyG.lastStatusAt = now;
      recentStatus.textContent = historyStatusText();
      return;
    }
    if (historyG.statusTimer) return;
    const wait = Math.max(0, 3000 - (now - historyG.lastStatusAt));
    if (!wait) {
      historyG.lastStatusAt = now;
      recentStatus.textContent = historyStatusText();
      return;
    }
    historyG.statusTimer = setTimeout(() => {
      historyG.statusTimer = 0;
      historyG.lastStatusAt = Date.now();
      recentStatus.textContent = historyStatusText();
    }, wait);
  }

  function historyCheckFinished() {
    if (historyG.finished || !historyG.started || !historyG.jobs.length) return;
    if (!historyG.jobs.every((job) => job.state.done)) return;
    historyG.finished = true;
    historyUpdateStatus(true);
  }

  function historyFinishJob(job, failed) {
    if (job.state.done) return;
    job.state.done = true;
    job.state.failed = !!failed;
    job.state.retryAt = 0;
    if (!failed && job.channel && job.channel.id) {
      recentTotals[job.channel.id] = job.list.length;
      saveRecentTotals();
    }
    if (historyG.focus === job) {
      historyG.focus = null;
      historyWake();
    }
    job.refresh();
    resumePendingShuffle(job);
    historyUpdateStatus(false);
    historyCheckFinished();
  }

  async function historyRunJob(job) {
    const state = job.state;
    if (state.done || historyG.finished) return;
    job.refresh();
    state.loading = true;
    state.retryAt = 0;
    let page = null;
    let error = null;
    try {
      page = await fetchHistoryPage(job.channel.id, state.continuation, job.channel.name);
    } catch (e) {
      error = e;
    }
    state.loading = false;
    if (page) {
      state.fails = 0;
      state.rateFails = 0;
      state.pages++;
      job.merge(page.videos);
      resumePendingShuffle(job);
      const prev = state.continuation;
      let next = page.continuation ? String(page.continuation) : null;
      if (next && (next === prev || state.seenCont.has(next))) next = null;
      if (next) state.seenCont.add(next);
      state.continuation = next;
      if (!state.continuation || state.emptyPages >= 2) {
        historyFinishJob(job);
        return;
      }
      job.refresh();
      historyUpdateStatus(false);
      return;
    }
    const now = Date.now();
    const rate = !!(error && error.rateLimited);
    if (rate) state.rateFails++;
    else state.fails++;
    state.retryAt = 0;
    const tries = state.fails + state.rateFails;
    const base = HISTORY_RETRY_MS[Math.min(tries - 1, HISTORY_RETRY_MS.length - 1)];
    let wait = base + Math.floor(Math.random() * 1500);
    if (rate) {
      if (historyG.jinaBlockedUntil > now) wait = Math.max(wait, historyG.jinaBlockedUntil - now + 1000 + Math.floor(Math.random() * 1500));
      if (state.rateFails >= HISTORY_MAX_RATE_FAILS) {
        historyFinishJob(job, true);
        return;
      }
    } else if (state.fails >= HISTORY_MAX_FAILS) {
      historyFinishJob(job, true);
      return;
    }
    state.retryAt = now + wait;
    job.refresh();
    historyUpdateStatus(false);
  }

  function historyPickJob() {
    const now = Date.now();
    const jobs = historyG.jobs;
    const focus = historyG.focus && !historyG.focus.state.done ? historyG.focus : null;
    if (focus && !historyG.active.has(focus) && (focus.state.retryAt || 0) <= now) return focus;
    let first = null;
    let deeper = null;
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i];
      if (job.state.done || historyG.active.has(job) || job === focus) continue;
      if ((job.state.retryAt || 0) > now) continue;
      if (job.state.pages === 0) {
        if (!first) first = job;
      } else if (!deeper || (job.state.lastAt || 0) < (deeper.state.lastAt || 0)) {
        deeper = job;
      }
    }
    if (first) return first;
    return deeper;
  }

  async function historyWorker() {
    historyG.workers = (historyG.workers || 0) + 1;
    try {
      while (historyG.started && !historyG.finished) {
        const pick = historyPickJob();
        if (pick) {
          pick.state.lastAt = Date.now();
          historyG.active.add(pick);
          try {
            await historyRunJob(pick);
          } finally {
            historyG.active.delete(pick);
          }
          continue;
        }
        if (!historyG.jobs.some((job) => !job.state.done)) {
          historyCheckFinished();
          break;
        }
        const now = Date.now();
        let earliest = Infinity;
        historyG.jobs.forEach((job) => {
          if (job.state.done || historyG.active.has(job)) return;
          const at = job.state.retryAt || 0;
          if (at > now && at < earliest) earliest = at;
        });
        const wait = Number.isFinite(earliest) ? Math.max(50, earliest - now) : 200;
        await historyWait(Math.min(wait, 5000));
      }
    } finally {
      historyG.workers = Math.max(0, (historyG.workers || 1) - 1);
    }
  }

  function startHistory() {
    if (!historyG.jobs.length) return;
    if (historyG.finished) historyG.finished = false;
    if (!historyG.jobs.some((job) => !job.state.done)) return;
    historyG.started = true;
    historyG.jobs.forEach((job) => {
      job.refresh();
    });
    historyUpdateStatus(true);
    const want = Math.min(HISTORY_WORKERS, historyG.jobs.length);
    const missing = Math.max(0, want - (historyG.workers || 0));
    for (let i = 0; i < missing; i++) historyWorker();
    historyWake();
    historyPickVisibleJob(true);
  }

  function recentFallbackItems() {
    const seen = new Set([FEATURED_ID]);
    const list = [{ videoId: FEATURED_ID, title: 'Car Thief Gets Instant Karma', author: 'Mark Rober' }];
    CURATED.forEach((item) => {
      if (!item || !VIDEO_ID.test(item.videoId || '') || seen.has(item.videoId)) return;
      seen.add(item.videoId);
      list.push(item);
    });
    return list;
  }

  function showRecentFallback() {
    if (!recentSection || !recentList || recentFallbackShown) return;
    recentFallbackShown = true;
    const block = document.createElement('section');
    block.className = 'ent-recent-channel ent-recent-fallback';
    const heading = document.createElement('h3');
    heading.className = 'ent-recent-name';
    heading.id = 'entRecentFallbackTitle';
    heading.textContent = 'Watch on YouTube';
    block.setAttribute('aria-labelledby', heading.id);
    const grid = document.createElement('ul');
    grid.className = 'ent-grid';
    recentFallbackItems().filter(canShowVideo).forEach((item) => grid.append(renderLinkCard(item)));
    block.append(heading, grid);
    recentFallbackBlock = block;
    recentList.hidden = true;
    if (recentList.parentNode) recentList.parentNode.insertBefore(block, recentList);
    if (recentTitle) recentTitle.textContent = 'Videos from this page';
    if (recentStatus) recentStatus.textContent = 'The video feeds did not load. Tap a video to watch it on YouTube.';
    recentVisible = true;
    updateRecentVisibility();
  }

  function hideRecentFallback() {
    if (!recentFallbackShown) return;
    recentFallbackShown = false;
    if (recentFallbackBlock && recentFallbackBlock.parentNode) recentFallbackBlock.parentNode.removeChild(recentFallbackBlock);
    recentFallbackBlock = null;
    if (recentList) recentList.hidden = false;
    if (recentTitle) recentTitle.textContent = 'Recent videos from creators';
    if (recentStatus && historyG.started) recentStatus.textContent = historyStatusText();
  }

  function startRecent() {
    if (!recentSection || !recentList) return;
    const channels = recentChannels();
    if (!channels.length) return;
    const placed = new Set();
    const queue = [];
    const jobsByChannel = new Map();
    let loaded = 0;
    let fails = 0;
    let active = 0;
    let nextIndex = 0;
    let finished = false;
    recentStopped = false;
    recentFallbackShown = false;
    if (recentFallbackBlock && recentFallbackBlock.parentNode) recentFallbackBlock.parentNode.removeChild(recentFallbackBlock);
    recentFallbackBlock = null;
    recentList.hidden = false;
    clearTimeout(recentGraceTimer);
    historyG.jobs.length = 0;
    historyG.active.clear();
    historyG.focus = null;
    historyG.openJob = null;
    historyG.prioritizeRecent = null;
    historyG.focusHoldUntil = 0;
    if (historyG.viewRaf) {
      cancelAnimationFrame(historyG.viewRaf);
      historyG.viewRaf = 0;
    }
    historyG.started = false;
    historyG.finished = false;
    recentList.replaceChildren();
    channels.forEach((channel) => {
      const job = buildRecentChannel(channel);
      jobsByChannel.set(channel.id, job);
      recentList.append(job.block);
    });
    historyWatchViewport();
    historyPickVisibleJob(true);
    const hasHistoryVideos = () => historyG.jobs.some((job) => job.list.length > 0);
    const addChannel = (channel, videos) => {
      if (placed.has(channel.id)) return;
      placed.add(channel.id);
      const job = jobsByChannel.get(channel.id);
      if (job) {
        job.merge(videos, false);
        job.refresh();
      }
      renderJustUploaded();
      loaded++;
      syncFavButtons();
      renderSuggestions();
      scheduleUpNext();
      if (loaded === 1) clearTimeout(recentGraceTimer);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(recentGraceTimer);
      historyG.prioritizeRecent = null;
      if (loaded > 0 || hasHistoryVideos()) {
        recentVisible = true;
        updateRecentVisibility();
        startHistory();
      } else if (!recentFallbackShown) {
        recentVisible = false;
        updateRecentVisibility();
      }
    };

    let halt = () => {};
    const runFetch = (channel) => {
      active++;
      fetchRecentChannel(channel.id, channel.name, () => recentStopped)
        .then((videos) => {
          if (recentStopped) return;
          fails = 0;
          recentCache[channel.id] = { at: Date.now(), videos: videos };
          saveRecentCache();
          addChannel(channel, videos);
        })
        .catch(() => {
          if (recentStopped) return;
          fails++;
          const stale = cachedRecent(channel.id, true);
          if (stale) addChannel(channel, stale);
          if ((loaded === 0 && fails >= RECENT_WORKERS) || fails >= RECENT_MAX_FAILS) halt();
        })
        .then(() => {
          active--;
          if (recentStopped) {
            if (active === 0) finish();
            return;
          }
          if (nextIndex < queue.length) work();
          else if (active === 0) finish();
        });
    };
    const work = () => {
      if (recentStopped || finished || nextIndex >= queue.length) return;
      runFetch(queue[nextIndex++]);
    };
    // A tapped creator jumps ahead of the feed queue, so their newest videos
    // show at once even when their feed has not loaded yet.
    historyG.prioritizeRecent = (channelId) => {
      if (recentStopped || finished || placed.has(channelId)) return;
      const index = queue.findIndex((channel, i) => i >= nextIndex && channel.id === channelId);
      if (index < 0) return;
      const channel = queue[index];
      queue.splice(index, 1);
      runFetch(channel);
    };

    halt = () => {
      if (finished) return;
      recentStopped = true;
      clearTimeout(recentGraceTimer);
      historyG.prioritizeRecent = null;
      recentControllers.forEach((controller) => {
        try { controller.abort(); } catch (e) {}
      });
      recentControllers.clear();
      channels.forEach((channel) => {
        if (placed.has(channel.id)) return;
        const stale = cachedRecent(channel.id, true);
        if (stale) addChannel(channel, stale);
      });
      if (loaded === 0 && !hasHistoryVideos()) showRecentFallback();
      finish();
    };

    channels.forEach((channel) => {
      const fresh = cachedRecent(channel.id, false);
      if (fresh) addChannel(channel, fresh);
      else queue.push(channel);
    });
    recentVisible = true;
    updateRecentVisibility();
    if (!queue.length) {
      finish();
      return;
    }
    if (loaded === 0) {
      recentGraceTimer = setTimeout(() => {
        if (loaded === 0 && !finished) halt();
      }, RECENT_GRACE);
    }
    for (let i = 0; i < Math.min(RECENT_WORKERS, queue.length); i++) work();
    // Preload every creator's full video list in the background right away.
    // A tapped creator gets the fast lane and the rest keep loading.
    startHistory();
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

  function paintSearchResults() {
    if (!searchState) return;
    const label = searchState.creator || searchState.query;
    const videos = searchState.items.filter(canShowVideo);
    resultsGrid.replaceChildren();
    videos.forEach((item) => resultsGrid.append(renderCard(item, 'search')));
    searchState.count = videos.length;
    syncFavButtons();
    scheduleUpNext();
    if (videos.length) {
      updateResultStatus();
    } else if (searchState.items.length) {
      setStatus('No videos longer than about a minute were found for “' + label + '”. Turn off Hide shorts or try other words.');
    } else {
      setStatus('No videos found for “' + label + '”. Try other words.');
    }
    updateMoreButton();
  }

  function renderResults(result, query, creator) {
    const seen = new Set();
    const items = filterVideos(result.items, creator, seen);
    searchState = { query: query, creator: creator || null, next: result.next || null, seen: seen, items: items, count: items.length };
    setMoreMessage('');
    paintSearchResults();
  }

  function runSearch(query, creator, channelId) {
    const token = ++searchToken;
    hideSearchPanel();
    closeWatchViewIfOpen();
    searchState = null;
    loadingMore = false;
    setMoreMessage('');
    updateMoreButton();
    homeSection.hidden = true;
    resultsSection.hidden = false;
    if (watchLaterSection) watchLaterSection.hidden = true;
    if (settingsSection) settingsSection.hidden = true;
    updateHubView();
    setSidebar(isDesktopWide(), true);
    if (typeof setSideNav === 'function') setSideNav(null);
    updateRecentVisibility();
    resultsTitle.textContent = channelId ? 'Videos from “' + query + '”' : 'Search results for “' + query + '”';
    resultsGrid.replaceChildren();
    setStatus(channelId ? 'Loading videos from “' + query + '”…' : 'Searching YouTube…');
    searchBtn.disabled = true;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultsSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

    if (channelId) {
      const stop = () => token !== searchToken;
      fetchRecentChannel(channelId, creator || query, stop, RECENT_SEARCH_BUDGET)
        .then((videos) => {
          if (stop()) return;
          recentCache[channelId] = { at: Date.now(), videos: videos };
          saveRecentCache();
          renderJustUploaded();
          renderResults({ items: videos, next: null }, query, null);
        })
        .catch(() => {
          if (stop()) return;
          const stale = cachedRecent(channelId, true);
          if (stale) {
            renderResults({ items: stale, next: null }, query, null);
            setStatus(stale.length + (stale.length === 1 ? ' saved video' : ' saved videos') + ' found for “' + query + '”. The video feed did not load. Pick one to play it above.');
            return;
          }
          searchState = null;
          updateMoreButton();
          setStatus('Could not load videos from “' + query + '” right now. Try again, or', 'https://www.youtube.com/channel/' + encodeURIComponent(channelId), 'Open channel on YouTube ↗');
        })
        .finally(() => {
          if (stop()) return;
          searchBtn.disabled = false;
        });
      return;
    }

    fromAnyServer((source) => fetchSearchFrom(source, query))
      .then((result) => {
        if (token !== searchToken) return;
        renderResults(result, query, creator);
      })
      .catch(() => {
        if (token !== searchToken) return;
        searchState = null;
        updateMoreButton();
        setStatus('Search could not load right now. Try again, or', 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query));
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
          state.items = state.items.concat(fresh);
          paintSearchResults();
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

  function showWatchLaterView() {
    hideSearchPanel();
    closeWatchViewIfOpen();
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
    homeSection.hidden = true;
    if (watchLaterSection) watchLaterSection.hidden = false;
    if (settingsSection) settingsSection.hidden = true;
    updateHubView();
    updateRecentVisibility();
    setSidebar(isDesktopWide(), true);
    markTopic(null);
    input.value = '';
    renderWatchLater();
    if (watchLaterSection) {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      watchLaterSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function showSettingsView() {
    hideSearchPanel();
    hub.classList.remove('ent-search-expanded');
    closeWatchViewIfOpen();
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
    homeSection.hidden = true;
    if (watchLaterSection) watchLaterSection.hidden = true;
    if (settingsSection) settingsSection.hidden = false;
    updateHubView();
    updateRecentVisibility();
    setSidebar(isDesktopWide(), true);
    markTopic(null);
    input.value = '';
    syncSettingsUi();
    if (settingsSection) {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      settingsSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function showHomeView() {
    hideSearchPanel();
    closeWatchViewIfOpen();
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
    if (watchLaterSection) watchLaterSection.hidden = true;
    if (settingsSection) settingsSection.hidden = true;
    updateHubView();
    updateRecentVisibility();
    setSidebar(isDesktopWide(), true);
    markTopic(null);
    if (historyG.openJob && !historyG.openJob.state.collapsed && historyG.openJob.channel) markTopic(historyG.openJob.channel.name);
    input.value = '';
    syncChosenActive();
  }

  function clearSearch() {
    showHomeView();
    input.focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    hub.classList.remove('ent-search-expanded');
    const query = input.value.trim();
    if (!query) {
      hideSearchPanel();
      input.focus();
      return;
    }
    const linkedId = parseVideoLink(query);
    if (linkedId) {
      hideSearchPanel();
      playVideo(linkedId, 'YouTube video', 'YouTube', 'link');
      return;
    }
    submitSearchQuery(query, false);
  });

  input.addEventListener('input', () => renderSearchPanel(input.value));
  input.addEventListener('focus', () => {
    if (isWatchViewActive() && playerActive()) enterMini('watch');
    if (input.value.trim()) renderSearchPanel(input.value);
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' || event.key === 'Esc') {
      hideSearchPanel();
      return;
    }
    if (event.key === 'ArrowDown' && searchPanel && !searchPanel.hidden) {
      const first = searchPanel.querySelector('.ent-search-option');
      if (first) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  if (searchPanel) {
    searchPanel.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        hideSearchPanel();
        input.focus();
        return;
      }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      const options = Array.from(searchPanel.querySelectorAll('.ent-search-option'));
      if (!options.length) return;
      const at = options.indexOf(document.activeElement);
      let next = event.key === 'ArrowDown' ? at + 1 : at - 1;
      if (at === -1) next = event.key === 'ArrowDown' ? 0 : options.length - 1;
      if (next < 0) next = 0;
      if (next >= options.length) next = options.length - 1;
      event.preventDefault();
      options[next].focus();
    });
  }
  document.addEventListener('pointerdown', (event) => {
    if (!searchPanel || searchPanel.hidden) return;
    if (event.target && event.target.closest && (event.target.closest('.ent-search') || event.target.closest('.ent-search-panel'))) return;
    hideSearchPanel();
  });

  topicButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const topic = button.dataset.topic;
      if (!topic) return;
      if (topic === 'All') {
        if (!watchSection.hidden || (settingsSection && !settingsSection.hidden) || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
        markTopic(null);
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
      if (button.dataset.channel) {
        const job = historyG.jobs.find((item) => item.channel.id === button.dataset.channel);
        if (job && job.block && job.block.isConnected) {
          if (!watchSection.hidden || (settingsSection && !settingsSection.hidden) || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
          historyStartCreator(job);
          return;
        }
      }
      input.value = topic;
      markTopic(topic);
      runSearch(topic, button.dataset.creator || null, button.dataset.channel || null);
    });
  });

  loadMoreBtn.addEventListener('click', loadMore);
  clearBtn.addEventListener('click', clearSearch);
  if (justMore) justMore.addEventListener('click', showMoreJust);
  if (justToggle) justToggle.addEventListener('click', toggleJust);

  if (suggestClearBtn) suggestClearBtn.addEventListener('click', openClearPrompt);
  if (suggestConfirmBtn) suggestConfirmBtn.addEventListener('click', confirmClearHistory);
  if (suggestCancelBtn) suggestCancelBtn.addEventListener('click', cancelClearPrompt);
  if (suggestUndoBtn) suggestUndoBtn.addEventListener('click', undoSuggestClear);
  if (suggestPromptEl) {
    suggestPromptEl.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && suggestPrompt === 'confirm') {
        event.preventDefault();
        cancelClearPrompt();
      }
    });
  }

  facade.addEventListener('click', () => {
    playVideo(currentVideo.id, currentVideo.title, currentVideo.author, 'featured');
  });
  if (resumeRestart) resumeRestart.addEventListener('click', onResumeRestart);
  window.addEventListener('pagehide', saveCurrentProgress);
  window.addEventListener('beforeunload', saveCurrentProgress);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) saveCurrentProgress();
  });
  ctlBack.addEventListener('click', () => seekBy(-5));
  ctlPlay.addEventListener('click', togglePlay);
  ctlForward.addEventListener('click', () => seekBy(5));
  ctlMute.addEventListener('click', toggleMute);
  window.addEventListener('storage', (event) => {
    if (event.key !== VIDEO_MUTE_KEY) return;
    const next = event.newValue === '1';
    if (next === muted) return;
    muted = next;
    if (ytReady && ytPlayer) {
      try { if (muted) ytPlayer.mute(); else ytPlayer.unMute(); } catch (e) {}
      updateControls();
    }
    syncSettingsUi();
  });
  ctlCaptions.addEventListener('click', toggleCaptions);
  ctlFullscreen.addEventListener('click', toggleFullscreen);
  if (ctlAutoplay) ctlAutoplay.addEventListener('click', toggleAutoplay);
  if (miniHit) miniHit.addEventListener('click', (event) => { event.preventDefault(); restoreMiniPlayer(); });
  if (miniBack) miniBack.addEventListener('click', (event) => { event.preventDefault(); restoreMiniPlayer(); });
  if (miniPlay) miniPlay.addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); togglePlay(); });
  if (miniClose) miniClose.addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); closeMiniPlayer(); });
  if (shuffleStop) shuffleStop.addEventListener('click', () => stopShuffle(true));
  window.addEventListener('scroll', () => {
    if (miniActive || miniCheckRaf) return;
    miniCheckRaf = requestAnimationFrame(() => {
      miniCheckRaf = 0;
      checkMiniOnScroll();
    });
  }, { passive: true });
  if (autoplayCancel) autoplayCancel.addEventListener('click', cancelAutoplay);
  if (autoplayToast) {
    autoplayToast.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        cancelAutoplay();
      }
    });
  }
  playerWrap.addEventListener('keydown', onPlayerKeydown);
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);
  document.addEventListener('keydown', (event) => {
    if (!fallbackFs) return;
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      exitFallbackFullscreen();
    }
  });
  readToggle.addEventListener('click', () => {
    setReadable(readToggle.getAttribute('aria-pressed') !== 'true', true);
  });
  let savedReadable = false;
  try { savedReadable = localStorage.getItem(READ_KEY) === '1'; } catch (e) {}
  setReadable(savedReadable, false);
  updatePlayerLabels();
  updateControls();
  loadYtApi().catch(() => {});
  prepareIosPlayer();

  if (menuBtn) {
    menuBtn.addEventListener('click', () => setSidebar(!hub.classList.contains('ent-side-open')));
  }
  if (sideScrim) sideScrim.addEventListener('click', () => setSidebar(false));
  const sideNavButtons = Array.from(document.querySelectorAll('.ent-side-nav .ent-side-link'));
  const setSideNav = (active) => sideNavButtons.forEach((btn) => btn.classList.toggle('is-active', btn === active));
  if (sideHome) {
    sideHome.addEventListener('click', () => {
      showHomeView();
      setSideNav(sideHome);
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (!isDesktopWide()) setSidebar(false, true);
    });
  }
  if (sideWatchLater) {
    sideWatchLater.addEventListener('click', () => {
      showWatchLaterView();
      setSideNav(sideWatchLater);
      if (!isDesktopWide()) setSidebar(false, true);
    });
  }
  if (sideSettings) {
    sideSettings.addEventListener('click', () => {
      showSettingsView();
      setSideNav(sideSettings);
      if (!isDesktopWide()) setSidebar(false, true);
    });
  }
  document.querySelectorAll('.ent-side-link[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = $(btn.dataset.scroll);
      if (!watchSection.hidden || (settingsSection && !settingsSection.hidden) || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
      setSideNav(btn);
      if (!isDesktopWide()) setSidebar(false, true);
      if (target && !target.hidden) {
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });
  if (logoLink) {
    logoLink.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      showHomeView();
      setSideNav(sideHome);
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }
  if (hideShortsChip) hideShortsChip.addEventListener('click', () => setHideShorts(!hideShorts, true));
  if (hideShortsSide) hideShortsSide.addEventListener('click', () => setHideShorts(!hideShorts, true));
  if (autoplayTop) autoplayTop.addEventListener('click', toggleAutoplay);
  if (readToggleSide) {
    readToggleSide.addEventListener('click', () => setReadable(readToggle.getAttribute('aria-pressed') !== 'true', true));
  }
  if (watchFav) {
    watchFav.addEventListener('click', () => {
      if (currentVideo && currentVideo.author) toggleFavorite(currentVideo.author);
    });
  }
  if (watchSave) {
    watchSave.addEventListener('click', () => {
      if (currentVideo && currentVideo.id) toggleWatchLater(currentVideo);
    });
  }
  if (watchShare) {
    watchShare.addEventListener('click', () => {
      const id = currentVideo && currentVideo.id;
      if (!id) return;
      const url = 'https://www.youtube.com/watch?v=' + id;
      const label = watchShare.querySelector('span');
      copyText(url).then((ok) => {
        if (label) label.textContent = ok ? 'Copied' : 'Copy failed';
        announce(ok ? 'Link copied: ' + url : 'Could not copy the link. Open the video on YouTube instead.');
        setTimeout(() => { if (label) label.textContent = 'Share'; }, 1800);
      });
    });
  }
  const openMobileSearch = () => {
    if (isWatchViewActive() && playerActive()) enterMini('watch');
    hub.classList.add('ent-search-expanded');
    setTimeout(() => { input.focus(); }, 30);
  };
  if (searchOpenBtn) {
    searchOpenBtn.addEventListener('click', () => {
      if (hub.classList.contains('ent-search-expanded')) hub.classList.remove('ent-search-expanded');
      else openMobileSearch();
    });
  }
  if (micBtn) {
    micBtn.addEventListener('click', () => {
      if (hub.classList.contains('ent-search-expanded') || (window.matchMedia && window.matchMedia('(max-width: 700px)').matches)) openMobileSearch();
      else input.focus();
    });
  }
  document.addEventListener('click', (event) => {
    if (!hub.classList.contains('ent-search-expanded')) return;
    if (event.target && event.target.closest && event.target.closest('.ent-bar')) return;
    hub.classList.remove('ent-search-expanded');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' && event.key !== 'Esc') return;
    if (hub.classList.contains('ent-search-expanded')) hub.classList.remove('ent-search-expanded');
    if (sideScrim && !sideScrim.hidden) setSidebar(false);
  });
  let lastWide = isDesktopWide();
  window.addEventListener('resize', () => {
    const wide = isDesktopWide();
    if (wide !== lastWide) {
      lastWide = wide;
      if (hub.classList.contains('ent-view-home') || hub.classList.contains('ent-view-search') || hub.classList.contains('ent-view-watchlater') || hub.classList.contains('ent-view-settings')) setSidebar(wide, true);
      else setSidebar(false, true);
    } else {
      syncSideScrim();
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== WATCH_LATER_KEY) return;
    watchLater = loadWatchLater();
    refreshWatchLaterUI();
  });

  function openFromLink() {
    let params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
    const videoId = (params.get('v') || '').trim();
    if (VIDEO_ID.test(videoId)) {
      const title = (params.get('title') || '').trim() || 'YouTube video';
      const author = (params.get('author') || '').trim() || 'YouTube';
      playVideo(videoId, title, author, 'link');
      return;
    }
    const channelId = (params.get('channel') || '').trim();
    if (channelId) {
      if (creatorById(channelId)) {
        chooseCreator(channelId);
        return;
      }
      const job = historyG.jobs.find((item) => item.channel && item.channel.id === channelId);
      if (job && job.block && job.block.isConnected) {
        historyStartCreator(job);
        if (typeof job.block.scrollIntoView === 'function') job.block.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
    }
    const q = (params.get('q') || '').trim();
    if (q) {
      input.value = q;
      runSearch(q);
    }
  }

  initSettingsControls();
  syncHideShortsControls();
  updateHubView();
  setSidebar(isDesktopWide(), true);
  registerListed({ videoId: FEATURED_ID, title: 'Car Thief Gets Instant Karma', author: 'Mark Rober' });
  buildCurated();
  renderSuggestions();
  renderFavorites();
  renderWatchLater();
  syncWatchSave();
  renderContinueWatching();
  renderChosenCreators();
  applyThumbSettings();
  syncSettingsUi();
  loadSuggested();
  openFromLink();
})();
</script>
