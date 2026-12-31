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
.ent-hub .ent-search-open {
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
.ent-hub .ent-menu-btn:hover, .ent-hub .ent-search-open:hover { background: rgba(255, 255, 255, .1); }
.ent-hub .ent-menu-btn svg, .ent-hub .ent-search-open svg { display: block; width: 24px; height: 24px; fill: currentColor; }
.ent-hub .ent-search-open { display: none; }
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
  .ent-hub.ent-view-watchlater.ent-side-open .ent-main { margin-left: 240px; }
}
.ent-hub.ent-view-watch .ent-main > .ent-new-line,
.ent-hub.ent-view-watch .ent-main > .ent-chips,
.ent-hub.ent-view-search .ent-main > .ent-new-line,
.ent-hub.ent-view-search .ent-main > .ent-chips,
.ent-hub.ent-view-watchlater .ent-main > .ent-new-line,
.ent-hub.ent-view-watchlater .ent-main > .ent-chips { display: none !important; }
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
.ent-hub.ent-view-watchlater .ent-note { display: none !important; }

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
          placeholder="Search"
          autocomplete="off"
          spellcheck="false"
          enterkeyhint="search"
        >
        <button class="ent-search-btn" id="entSearchBtn" type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
      </form>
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
    <button class="ent-chip" type="button" data-topic="Alan's Universe" data-creator="Alan's Universe" data-channel="UC5gxP-2QqIh_09djvlm9Xcg" aria-pressed="false">Alan's Universe</button>
    <button class="ent-chip" type="button" data-topic="MrBeast 2" data-creator="MrBeast 2" data-channel="UC4-79UOlP48-QNGgCko5p2g" aria-pressed="false">MrBeast 2</button>
    <button class="ent-chip" type="button" data-topic="IShowSpeed" data-creator="IShowSpeed" data-channel="UCWsDFcIhY2DBi3GB5uykGXA" aria-pressed="false">IShowSpeed</button>
    <button class="ent-chip" type="button" data-topic="MrBeast Gaming" data-creator="MrBeast Gaming" data-channel="UCIPPMRA040LQr5QPyJEbmXA" aria-pressed="false">MrBeast Gaming</button>
    <button class="ent-chip" type="button" data-topic="Ben Azelart" data-creator="Ben Azelart" data-channel="UCwVg9btOceLQuNCdoQk9CXg" aria-pressed="false">Ben Azelart</button>
    <button class="ent-chip" type="button" data-topic="Jesser" data-creator="Jesser" data-channel="UCQIUhhcmXsu6cN6n3y9-Pww" aria-pressed="false">Jesser</button>
    <button class="ent-chip" type="button" data-topic="Brent Rivera" data-creator="Brent Rivera" data-channel="UC56D-IHcUvLVFTX_8NpQMXg" aria-pressed="false">Brent Rivera</button>
    <button class="ent-chip" type="button" data-topic="Ryan's World" data-creator="Ryan's World" data-channel="UChGJGhZ9SOOHvBB0Y4DOO_w" aria-pressed="false">Ryan's World</button>
    <button class="ent-chip" type="button" data-topic="Beast Reacts" data-creator="Beast Reacts" data-channel="UCUaT_39o1x6qWjz7K2pWcgw" aria-pressed="false">Beast Reacts</button>
    <button class="ent-chip" type="button" data-topic="Dream" data-creator="Dream" data-channel="UCTkXRDQl0luXxVQrRQvWS6w" aria-pressed="false">Dream</button>
    <button class="ent-chip" type="button" data-topic="Jacksepticeye" data-creator="jacksepticeye" data-channel="UCYzPXprvl5Y-Sf0g4vX-m6g" aria-pressed="false">Jacksepticeye</button>
    <button class="ent-chip" type="button" data-topic="Diana and Roma" data-creator="Diana and Roma EN" data-channel="UCl_P0sCqxOdQpMwuajdXkRg" aria-pressed="false">Diana and Roma</button>
    <button class="ent-chip" type="button" data-topic="DanTDM" data-creator="DanTDM" data-channel="UCS5Oz6CHmeoF7vSad0qqXfw" aria-pressed="false">DanTDM</button>
    <button class="ent-chip" type="button" data-topic="Dhar Mann" data-creator="Dhar Mann Studios" data-channel="UC_hK9fOxyy_TM8FJGXIyG8Q" aria-pressed="false">Dhar Mann</button>
    <button class="ent-chip" type="button" data-topic="FGTeeV" data-creator="FGTeeV" data-channel="UCC-RHF_77zQdKcA75hr5oTQ" aria-pressed="false">FGTeeV</button>
    <button class="ent-chip" type="button" data-topic="SSundee" data-creator="SSundee" data-channel="UCke6I9N4KfC968-yRcd5YRg" aria-pressed="false">SSundee</button>
    <button class="ent-chip" type="button" data-topic="Aphmau" data-creator="Aphmau" data-channel="UCzYfz8uibvnB7Yc1LjePi4g" aria-pressed="false">Aphmau</button>
    <button class="ent-chip" type="button" data-topic="Logan Paul" data-creator="Logan Paul" data-channel="UCG8rbF3g2AMX70yOd8vqIZg" aria-pressed="false">Logan Paul</button>
    <button class="ent-chip" type="button" data-topic="Sidemen" data-creator="Sidemen" data-channel="UCDogdKl7t7NHzQ95aEwkdMw" aria-pressed="false">Sidemen</button>
    <button class="ent-chip" type="button" data-topic="Ninja" data-creator="Ninja" data-channel="UCAW-NpUFkMyCNrvRSSGIvDQ" aria-pressed="false">Ninja</button>
    <button class="ent-chip" type="button" data-topic="Jelly" data-creator="Jelly" data-channel="UC0DZmkupLYwc0yDsfocLh0A" aria-pressed="false">Jelly</button>
    <button class="ent-chip" type="button" data-topic="Mrwhosetheboss" data-creator="Mrwhosetheboss" data-channel="UCMiJRAwDNSNzuYeN2uWa0pA" aria-pressed="false">Mrwhosetheboss</button>
    <button class="ent-chip" type="button" data-topic="Marques Brownlee" data-creator="Marques Brownlee" data-channel="UCBJycsmduvYEL83R_U4JriQ" aria-pressed="false">Marques Brownlee</button>
    <button class="ent-chip" type="button" data-topic="Veritasium" data-creator="Veritasium" data-channel="UCHnyfMqiRRG1u-2MsSQLbXA" aria-pressed="false">Veritasium</button>
    <button class="ent-chip" type="button" data-topic="Jake Paul" data-creator="Jake Paul" data-channel="UCcgVECVN4OKV6DH1jLkqmcA" aria-pressed="false">Jake Paul</button>
    <button class="ent-chip" type="button" data-topic="TheOdd1sOut" data-creator="TheOdd1sOut" data-channel="UCo8bcnLyZH8tBIH9V1mLgqQ" aria-pressed="false">TheOdd1sOut</button>
    <button class="ent-chip" type="button" data-topic="Daily Dose Of Internet" data-creator="Daily Dose Of Internet" data-channel="UCdC0An4ZPNr_YiFiYoVbwaw" aria-pressed="false">Daily Dose Of Internet</button>
    <button class="ent-chip" type="button" data-topic="KSI" data-creator="KSI" data-channel="UCGmnsW623G1r-Chmo5RB4Yw" aria-pressed="false">KSI</button>
    <button class="ent-chip" type="button" data-topic="KreekCraft" data-creator="KreekCraft" data-channel="UCxsk7hqE_CwZWGEJEkGanbA" aria-pressed="false">KreekCraft</button>
    <button class="ent-chip" type="button" data-topic="David Dobrik" data-creator="David Dobrik" data-channel="UCmh5gdwCx6lN7gEC20leNVA" aria-pressed="false">David Dobrik</button>
    <button class="ent-chip" type="button" data-topic="Linus Tech Tips" data-creator="Linus Tech Tips" data-channel="UCXuqSBlHAE6Xw-yeJA0Tunw" aria-pressed="false">Linus Tech Tips</button>
    <button class="ent-chip" type="button" data-topic="TommyInnit" data-creator="TommyInnit" data-channel="UC5p_l5ZeB_wGjO_yDXwiqvw" aria-pressed="false">TommyInnit</button>
    <!-- New Minecraft creators, grouped by the list sent for approval. -->
    <!-- 1. Survival and Let's Play -->
    <button class="ent-chip" type="button" data-topic="Grian" data-creator="Grian" data-channel="UCR9Gcq0CMm6YgTzsDxAxjOQ" aria-pressed="false">Grian</button>
    <button class="ent-chip" type="button" data-topic="LDShadowLady" data-creator="LDShadowLady" data-channel="UCzTlXb7ivVzuFlugVCv3Kvg" aria-pressed="false">LDShadowLady</button>
    <button class="ent-chip" type="button" data-topic="SmallishBeans" data-creator="SmallishBeans" data-channel="UC4qdHN4zHhd4VvNy3zNgXPA" aria-pressed="false">SmallishBeans</button>
    <button class="ent-chip" type="button" data-topic="EthosLab" data-creator="EthosLab" data-channel="UCFKDEp9si4RmHFWJW1vYsMA" aria-pressed="false">EthosLab</button>
    <button class="ent-chip" type="button" data-topic="GeminiTay" data-creator="GeminiTay" data-channel="UCUBsjvdHcwZd3ztdY1Zadcw" aria-pressed="false">GeminiTay</button>
    <button class="ent-chip" type="button" data-topic="GoodTimesWithScar" data-creator="GoodTimesWithScar" data-channel="UCodkNmk9oWRTIYZdr_HuSlg" aria-pressed="false">GoodTimesWithScar</button>
    <button class="ent-chip" type="button" data-topic="BdoubleO100" data-creator="BdoubleO100" data-channel="UClu2e7S8atp6tG2galK9hgg" aria-pressed="false">BdoubleO100</button>
    <button class="ent-chip" type="button" data-topic="Xisumavoid" data-creator="xisumavoid" data-channel="UCU9pX8hKcrx06XfOB-VQLdw" aria-pressed="false">Xisumavoid</button>
    <button class="ent-chip" type="button" data-topic="VintageBeef" data-creator="VintageBeef" data-channel="UCu17Sme-KE87ca9OTzP0p7g" aria-pressed="false">VintageBeef</button>
    <button class="ent-chip" type="button" data-topic="Smajor" data-creator="Dangthatsalongname" data-channel="UCxucf8O8itcmkqu3d7yUavg" aria-pressed="false">Smajor</button>
    <button class="ent-chip" type="button" data-topic="Solidarity" data-creator="Solidarity" data-channel="UC6XAct-Bus4x3mYz3VC_HUw" aria-pressed="false">Solidarity</button>
    <button class="ent-chip" type="button" data-topic="impulseSV" data-creator="impulseSV" data-channel="UCuMJPFqazQI4SofSFEd-5zA" aria-pressed="false">impulseSV</button>
    <button class="ent-chip" type="button" data-topic="Tango Tek" data-creator="Tango Tek" data-channel="UC4YUKOBld2PoOLzk0YZ80lw" aria-pressed="false">Tango Tek</button>
    <button class="ent-chip" type="button" data-topic="TheMythicalSausage" data-creator="TheMythicalSausage" data-channel="UC3-8qZ-rZvlSVWwkHoeelCA" aria-pressed="false">TheMythicalSausage</button>
    <button class="ent-chip" type="button" data-topic="docm77" data-creator="docm77" data-channel="UC4O9HKe9Jt5yAhKuNv3LXpQ" aria-pressed="false">docm77</button>
    <button class="ent-chip" type="button" data-topic="Shubble" data-creator="Shubble" data-channel="UCg-HvGLsfJ-7P_f9kUuWuiQ" aria-pressed="false">Shubble</button>
    <button class="ent-chip" type="button" data-topic="Pixlriffs" data-creator="Pixlriffs" data-channel="UCgGjBqZZtAjxfpGSba7d6ww" aria-pressed="false">Pixlriffs</button>
    <button class="ent-chip" type="button" data-topic="PearlescentMoon" data-creator="PearlescentMoon" data-channel="UC1GJ5aeqpEWklMBQ3oXrPQQ" aria-pressed="false">PearlescentMoon</button>
    <button class="ent-chip" type="button" data-topic="cubfan135" data-creator="cubfan135" data-channel="UC9lJXqw4QZw-HWaZH6sN-xw" aria-pressed="false">cubfan135</button>
    <button class="ent-chip" type="button" data-topic="iJevin" data-creator="iJevin" data-channel="UCrEtZMErQXaSYy_JDGoU5Qw" aria-pressed="false">iJevin</button>
    <button class="ent-chip" type="button" data-topic="Rendog" data-creator="rendog" data-channel="UCDpdtiUfcdUCzokpRWORRqA" aria-pressed="false">Rendog</button>
    <button class="ent-chip" type="button" data-topic="Welsknight" data-creator="Welsknight Gaming" data-channel="UCKEJZ-dqIA03evnzEy1_owg" aria-pressed="false">Welsknight</button>
    <button class="ent-chip" type="button" data-topic="FalseSymmetry" data-creator="FalseSymmetry" data-channel="UCuQYHhF6on6EXXO-_i_ClHQ" aria-pressed="false">FalseSymmetry</button>
    <button class="ent-chip" type="button" data-topic="ZedaphPlays" data-creator="ZedaphPlays" data-channel="UCPK5G4jeoVEbUp5crKJl6CQ" aria-pressed="false">ZedaphPlays</button>
    <button class="ent-chip" type="button" data-topic="Keralis" data-creator="Keralis" data-channel="UCcJgOennb0II4a_qi9OMkRA" aria-pressed="false">Keralis</button>
    <button class="ent-chip" type="button" data-topic="ibxtoycat" data-creator="ibxtoycat" data-channel="UC_GQ4mac4oN3wl1UdbFuTEA" aria-pressed="false">ibxtoycat</button>
    <button class="ent-chip" type="button" data-topic="SilentWhisperer" data-creator="silentwisperer" data-channel="UCUxzwCjOUhswNDsLA5ux0IQ" aria-pressed="false">SilentWhisperer</button>
    <!-- 2. Hardcore, 100 Days and Challenges -->
    <button class="ent-chip" type="button" data-topic="SB737" data-creator="SB737" data-channel="UCFrVj6wBM42y3XuKCAj8n5A" aria-pressed="false">SB737</button>
    <button class="ent-chip" type="button" data-topic="Luke TheNotable" data-creator="Luke TheNotable" data-channel="UC9FkeEFIGd9FXRfxpTltXYA" aria-pressed="false">Luke TheNotable</button>
    <button class="ent-chip" type="button" data-topic="aCookieGod" data-creator="aCookieGod" data-channel="UCIVSqoHCUN1XdEpiVItxfoQ" aria-pressed="false">aCookieGod</button>
    <button class="ent-chip" type="button" data-topic="EYstreem" data-creator="EYstreem" data-channel="UC-g_O9HWb5B0rVDG1hLd5Hw" aria-pressed="false">EYstreem</button>
    <button class="ent-chip" type="button" data-topic="fWhip" data-creator="fWhip" data-channel="UCwqJYTxm3FAZXeV58EdFcRQ" aria-pressed="false">fWhip</button>
    <button class="ent-chip" type="button" data-topic="Forge Labs" data-creator="Forge Labs" data-channel="UCiSVf-UpLC9rRjAT1qRTW0g" aria-pressed="false">Forge Labs</button>
    <button class="ent-chip" type="button" data-topic="WelcominTV" data-creator="WelcominTV" data-channel="UCSOhRA9nE6wNLHlYF2XdsvA" aria-pressed="false">WelcominTV</button>
    <button class="ent-chip" type="button" data-topic="Farzy" data-creator="Farzy" data-channel="UCVtz3s3FUxVxBgPl2OWtIJQ" aria-pressed="false">Farzy</button>
    <button class="ent-chip" type="button" data-topic="Tootsie" data-creator="Tootsie" data-channel="UCH_y9b1Giqv5KbKqQ_XkAKg" aria-pressed="false">Tootsie</button>
    <button class="ent-chip" type="button" data-topic="Wrld" data-creator="Wrld" data-channel="UCFYhYSwQduqpjXgraIH0wEg" aria-pressed="false">Wrld</button>
    <button class="ent-chip" type="button" data-topic="Fru" data-creator="Fru" data-channel="UCM-griDiY16_LqjS647XgRg" aria-pressed="false">Fru</button>
    <button class="ent-chip" type="button" data-topic="unsorted guy" data-creator="unsorted guy" data-channel="UCJ3wC_LyLPOrwhLpBu6KtnA" aria-pressed="false">unsorted guy</button>
    <button class="ent-chip" type="button" data-topic="ShadowMech" data-creator="ShadowMech" data-channel="UCAb5fqk2815yU_6q-xS80Pw" aria-pressed="false">ShadowMech</button>
    <button class="ent-chip" type="button" data-topic="That Chief Guy" data-creator="That Chief Guy" data-channel="UCMaGRL-UnufF-eIcPObFdXQ" aria-pressed="false">That Chief Guy</button>
    <button class="ent-chip" type="button" data-topic="Skippy T" data-creator="Skippy T" data-channel="UCi5-loC4B9rCp9oxXvFPCnw" aria-pressed="false">Skippy T</button>
    <button class="ent-chip" type="button" data-topic="OkRobert" data-creator="OkRobert" data-channel="UCRVoTH3j2f7ScttHA896few" aria-pressed="false">OkRobert</button>
    <button class="ent-chip" type="button" data-topic="Sneve" data-creator="Sneve" data-channel="UCkYFUtP8H6wtaHziy0ZJ-Xg" aria-pressed="false">Sneve</button>
    <button class="ent-chip" type="button" data-topic="Snifferish" data-creator="Snifferish" data-channel="UCLsJV3jQb7C63OLmsuPGuTQ" aria-pressed="false">Snifferish</button>
    <button class="ent-chip" type="button" data-topic="Dactus" data-creator="Dactus" data-channel="UCsKGJBIR_ebsTIWzv39P-iw" aria-pressed="false">Dactus</button>
    <button class="ent-chip" type="button" data-topic="Beppo" data-creator="Beppo" data-channel="UC9OABighzB6Qr5OAOm5RLdA" aria-pressed="false">Beppo</button>
    <button class="ent-chip" type="button" data-topic="Legundo" data-creator="Legundo" data-channel="UC8hNLyX7ZIj59YZET9blxpw" aria-pressed="false">Legundo</button>
    <!-- 3. Building, Redstone and Guides -->
    <button class="ent-chip" type="button" data-topic="Mumbo Jumbo" data-creator="Mumbo Jumbo" data-channel="UChFur_NwVSbUozOcF_F2kMg" aria-pressed="false">Mumbo Jumbo</button>
    <button class="ent-chip" type="button" data-topic="Mogswamp" data-creator="Mogswamp" data-channel="UCRJBLIR5E1bfDmq3kAzRpeg" aria-pressed="false">Mogswamp</button>
    <button class="ent-chip" type="button" data-topic="Phoenix SC" data-creator="Phoenix SC" data-channel="UCj4zC1Hfj-uc90FUXzRamNw" aria-pressed="false">Phoenix SC</button>
    <button class="ent-chip" type="button" data-topic="Shulkercraft" data-creator="Shulkercraft" data-channel="UCLdQc5zUbFpM4Y0iKfESDTA" aria-pressed="false">Shulkercraft</button>
    <button class="ent-chip" type="button" data-topic="Jeracraft" data-creator="Jeracraft" data-channel="UCV8XYKE0Y1eQDSzbJFUbj5A" aria-pressed="false">Jeracraft</button>
    <button class="ent-chip" type="button" data-topic="JC Playz" data-creator="JC Playz" data-channel="UC28FPve5TtZ469khubfiAPw" aria-pressed="false">JC Playz</button>
    <button class="ent-chip" type="button" data-topic="Eyecraftmc" data-creator="Eyecraftmc" data-channel="UCgVWsL9Do0tKUPBD5GpIKZw" aria-pressed="false">Eyecraftmc</button>
    <button class="ent-chip" type="button" data-topic="BlueNerd" data-creator="BlueNerd" data-channel="UC1ANc72wQdusmOHwOL1-93g" aria-pressed="false">BlueNerd</button>
    <button class="ent-chip" type="button" data-topic="CraftyMasterman" data-creator="CraftyMasterman" data-channel="UCYsoTC13yJNQRIsntEygEGQ" aria-pressed="false">CraftyMasterman</button>
    <button class="ent-chip" type="button" data-topic="mattbatwings" data-creator="mattbatwings" data-channel="UCz28y3fThmxHaIh7Zl-i6KA" aria-pressed="false">mattbatwings</button>
    <button class="ent-chip" type="button" data-topic="wykull" data-creator="wykull" data-channel="UCoP6dSvAc9886Y4DrMF-QWA" aria-pressed="false">wykull</button>
    <button class="ent-chip" type="button" data-topic="Avomance" data-creator="Avomance" data-channel="UCeprnLp3l8oZPAig8XjVLnA" aria-pressed="false">Avomance</button>
    <button class="ent-chip" type="button" data-topic="Building Every Block" data-creator="Building Every Block" data-channel="UC_DO2NaWI-OWnjnvqB5U1bw" aria-pressed="false">Building Every Block</button>
    <button class="ent-chip" type="button" data-topic="MegRae" data-creator="MegRae" data-channel="UCCsif9HIEEIuFbXIg8ftkBQ" aria-pressed="false">MegRae</button>
    <!-- 4. Cursed Mods, Lucky Blocks and Funny "Minecraft But" -->
    <button class="ent-chip" type="button" data-topic="Knarfy" data-creator="Knarfy" data-channel="UC3wXNek0WLlrsirz2oz-UEQ" aria-pressed="false">Knarfy</button>
    <button class="ent-chip" type="button" data-topic="Kiply" data-creator="Kiply" data-channel="UCgpaD9_zC7AIX_vO08y-PEQ" aria-pressed="false">Kiply</button>
    <button class="ent-chip" type="button" data-topic="Doodle" data-creator="Doodle" data-channel="UCaLLP6hdd6_Dzu68jP2xNfg" aria-pressed="false">Doodle</button>
    <button class="ent-chip" type="button" data-topic="Henwy" data-creator="Henwy" data-channel="UCNnYaoXfEcBt3SdRKPpDrxQ" aria-pressed="false">Henwy</button>
    <button class="ent-chip" type="button" data-topic="BeckBroJack" data-creator="BeckBroJack" data-channel="UC_cvTMeip9po2hZdF3aBXrA" aria-pressed="false">BeckBroJack</button>
    <button class="ent-chip" type="button" data-topic="Bionic" data-creator="Bionic" data-channel="UCETZ7OiW7-wqwb-6hsz3C4w" aria-pressed="false">Bionic</button>
    <button class="ent-chip" type="button" data-topic="Wisp" data-creator="Wisp" data-channel="UC0h07r_UgTD0Tc-Dn5XLX3g" aria-pressed="false">Wisp</button>
    <button class="ent-chip" type="button" data-topic="Omz" data-creator="Omz" data-channel="UClCvmntMJCrerMDSc1WQGNg" aria-pressed="false">Omz</button>
    <button class="ent-chip" type="button" data-topic="Nico" data-creator="Nico" data-channel="UCTn7pr9tqS0ySAB2UyXse6w" aria-pressed="false">Nico</button>
    <button class="ent-chip" type="button" data-topic="Doni Bobes" data-creator="Doni Bobes" data-channel="UCBGp_XPj3Oudk207UNw_tAg" aria-pressed="false">Doni Bobes</button>
    <button class="ent-chip" type="button" data-topic="SystemZee" data-creator="SystemZee" data-channel="UC14fB9eWBu579yRWLUhbFdQ" aria-pressed="false">SystemZee</button>
    <button class="ent-chip" type="button" data-topic="Dash" data-creator="Dash" data-channel="UCpHCfDBZ3AJyuofz6DHy-ew" aria-pressed="false">Dash</button>
    <button class="ent-chip" type="button" data-topic="Frosty" data-creator="Frosty" data-channel="UCtdiQggglEvrKsUtJKzjGoQ" aria-pressed="false">Frosty</button>
    <button class="ent-chip" type="button" data-topic="Lynix" data-creator="Lynix" data-channel="UCRssngNOZ9DN2uAU18sLiUQ" aria-pressed="false">Lynix</button>
    <button class="ent-chip" type="button" data-topic="CaylusCraft" data-creator="CaylusCraft" data-channel="UC2vQdergcFuZIZ5ufQiPnbg" aria-pressed="false">CaylusCraft</button>
    <button class="ent-chip" type="button" data-topic="TechyCraft" data-creator="TechyCraft" data-channel="UCVJySEgGPUCnSCrtAmWiKcw" aria-pressed="false">TechyCraft</button>
    <button class="ent-chip" type="button" data-topic="ShadowApples" data-creator="ShadowApples" data-channel="UC8uA7pvD52YlcqTsjpH_Wzg" aria-pressed="false">ShadowApples</button>
    <button class="ent-chip" type="button" data-topic="ChosenArchitect" data-creator="ChosenArchitect" data-channel="UClmdJ2bwqHjZONP9rIK7geA" aria-pressed="false">ChosenArchitect</button>
    <button class="ent-chip" type="button" data-topic="Direwolf20" data-creator="direwolf20" data-channel="UC_ViSsVg_3JUDyLS3E2Un5g" aria-pressed="false">Direwolf20</button>
    <button class="ent-chip" type="button" data-topic="Dejojotheawsome" data-creator="Dejojotheawsome" data-channel="UCHMaWSgPAVlLohSt1MSZ1ag" aria-pressed="false">Dejojotheawsome</button>
    <button class="ent-chip" type="button" data-topic="Kratzy" data-creator="Kratzy" data-channel="UC0j-CFvERlzPYwB7M5-blow" aria-pressed="false">Kratzy</button>
    <button class="ent-chip" type="button" data-topic="Stubaroo" data-creator="Stubaroo" data-channel="UCCSM9UVNCJ1Pv2OtAw1Dt1A" aria-pressed="false">Stubaroo</button>
    <!-- 5. Spooky Mods and Horror -->
    <button class="ent-chip" type="button" data-topic="Chiefxd" data-creator="Chiefxd" data-channel="UCsWwltHud8jAo7txdIOqMSg" aria-pressed="false">Chiefxd</button>
    <button class="ent-chip" type="button" data-topic="Vivilly" data-creator="Vivilly" data-channel="UC6Wl77tvLJCAZDlzq2CWJhg" aria-pressed="false">Vivilly</button>
    <button class="ent-chip" type="button" data-topic="Boffy" data-creator="Boffy" data-channel="UCgTaH6nm8sby0hpb2DSKNhg" aria-pressed="false">Boffy</button>
    <button class="ent-chip" type="button" data-topic="Puff" data-creator="Puff" data-channel="UCSbuOIo2E2IVg3_zA1k2DTQ" aria-pressed="false">Puff</button>
    <button class="ent-chip" type="button" data-topic="Lord0wnage" data-creator="Lord0wnage" data-channel="UC_n5UHs6zzvykqtxNru_Q8A" aria-pressed="false">Lord0wnage</button>
    <!-- 6. Story, Roleplay and Big Server Events -->
    <button class="ent-chip" type="button" data-topic="Parrot" data-creator="Parrot" data-channel="UCPLMPHT-d8GZOqL_AHJFdQQ" aria-pressed="false">Parrot</button>
    <button class="ent-chip" type="button" data-topic="Wifies" data-creator="Wifies" data-channel="UCiVJZlfcmWMUiXv5oywnDhQ" aria-pressed="false">Wifies</button>
    <button class="ent-chip" type="button" data-topic="Evbo" data-creator="Evbo" data-channel="UC1HL3TABt6QGd_P857BH_CA" aria-pressed="false">Evbo</button>
    <button class="ent-chip" type="button" data-topic="Spoke" data-creator="Spoke" data-channel="UCk2uxbWi5py_iJXaEsh2YRA" aria-pressed="false">Spoke</button>
    <button class="ent-chip" type="button" data-topic="Wemmbu" data-creator="Wemmbu" data-channel="UCkzzNLnuM-VsATWC53ehwOQ" aria-pressed="false">Wemmbu</button>
    <button class="ent-chip" type="button" data-topic="JoofyLooby" data-creator="JoofyLooby" data-channel="UChsvwjv3ApZNAz3oeiUAWWQ" aria-pressed="false">JoofyLooby</button>
    <button class="ent-chip" type="button" data-topic="Ethobot" data-creator="Ethobot" data-channel="UCzrlI6MuQz0IzprmuUZb8-Q" aria-pressed="false">Ethobot</button>
    <button class="ent-chip" type="button" data-topic="SpeedSilver" data-creator="SpeedSilver" data-channel="UCss_0YiNRBiQzFLt2dosZIg" aria-pressed="false">SpeedSilver</button>
    <!-- 7. Speedrunning and Seeds -->
    <button class="ent-chip" type="button" data-topic="Couriway" data-creator="Couriway" data-channel="UCnesGE3TRvAYfTa88hukm8A" aria-pressed="false">Couriway</button>
    <button class="ent-chip" type="button" data-topic="Feinberg" data-creator="Feinberg" data-channel="UCAdKNsVKLW1xWNpy4eB_5AQ" aria-pressed="false">Feinberg</button>
    <button class="ent-chip" type="button" data-topic="skycrab1" data-creator="skycrab1" data-channel="UCuqy6M-rLvfFdwowQA0lvhA" aria-pressed="false">skycrab1</button>
    <button class="ent-chip" type="button" data-topic="GradientGray" data-creator="GradientGray" data-channel="UCjxYLcdkhwp9k7ESm05Nznw" aria-pressed="false">GradientGray</button>
    <button class="ent-chip" type="button" data-topic="Lewis Fulham" data-creator="Lewis Fulham" data-channel="UCPinQThWHALAiIx2hhd-_yA" aria-pressed="false">Lewis Fulham</button>
    <button class="ent-chip" type="button" data-topic="Rovant" data-creator="Rovant" data-channel="UCCfM4nXbT4cVDjezVy2cF4Q" aria-pressed="false">Rovant</button>
    <button class="ent-chip" type="button" data-topic="Minecraft and Chill" data-creator="Minecraft &amp; Chill" data-channel="UCAY1zuglywKo5de91EqMwuw" aria-pressed="false">Minecraft and Chill</button>
    <button class="ent-chip" type="button" data-topic="akirby80" data-creator="akirby80 - Minecraft Seeds" data-channel="UCwWy7O-2yNg5t7-zCHKTd_Q" aria-pressed="false">akirby80</button>
    <button class="ent-chip" type="button" data-topic="Cubinized" data-creator="Cubinized" data-channel="UCrRy4ctQaCOan1o1z5KD2iA" aria-pressed="false">Cubinized</button>
    <button class="ent-chip" type="button" data-topic="ShowMe7" data-creator="ShowMe7" data-channel="UC7bVlM2CaxO7SzhQ-a_vCrg" aria-pressed="false">ShowMe7</button>
    <button class="ent-chip" type="button" data-topic="ECKOSOLDIER" data-creator="ECKOSOLDIER" data-channel="UCkjxZqW8zRi4rexA3TMvmrA" aria-pressed="false">ECKOSOLDIER</button>
    <!-- 8. Minigames, Party Games and Shorts -->
    <button class="ent-chip" type="button" data-topic="tinymacdude" data-creator="tinymacdude" data-channel="UC7WemAhaeST5vzIXylQUkdw" aria-pressed="false">tinymacdude</button>
    <button class="ent-chip" type="button" data-topic="Cash" data-creator="Cash" data-channel="UC0eLBYhxW9HC0P9PXQ73mpQ" aria-pressed="false">Cash</button>
    <button class="ent-chip" type="button" data-topic="camman18" data-creator="camman18" data-channel="UCiZ2z8F8ilr6SC7lOaxAQ4g" aria-pressed="false">camman18</button>
    <button class="ent-chip" type="button" data-topic="Skip the Tutorial" data-creator="Skip the Tutorial" data-channel="UC3xZYc4SZUGfRERIvDRGqDQ" aria-pressed="false">Skip the Tutorial</button>
    <button class="ent-chip" type="button" data-topic="CheapPickle" data-creator="CheapPickle" data-channel="UCI6iuVp86M118Pa2_0NcjOw" aria-pressed="false">CheapPickle</button>
    <button class="ent-chip" type="button" data-topic="Craftee" data-creator="Craftee" data-channel="UCKGNVB2moP-zeAWPmw8HvAA" aria-pressed="false">Craftee</button>
    <button class="ent-chip" type="button" data-topic="Milo and Chip" data-creator="Milo and Chip" data-channel="UC_NqVr5AA1vziN0ZLR-QiLw" aria-pressed="false">Milo and Chip</button>
    <button class="ent-chip" type="button" data-topic="Firelight" data-creator="Firelight" data-channel="UCharrcPjOA4XLCVcfkyepDg" aria-pressed="false">Firelight</button>
    <button class="ent-chip" type="button" data-topic="Wallibear" data-creator="Wallibear" data-channel="UCQFREgqmtkYbI7o9xvEuA-g" aria-pressed="false">Wallibear</button>
    <button class="ent-chip" type="button" data-topic="estabr0k" data-creator="estabr0k" data-channel="UCbgZxm7tHvQLPUjTilqVGxQ" aria-pressed="false">estabr0k</button>
    <button class="ent-chip" type="button" data-topic="SenaVD" data-creator="SenaVD" data-channel="UCwIJRobfWmPX6uR8TM6ob1w" aria-pressed="false">SenaVD</button>
    <button class="ent-chip" type="button" data-topic="BLOX" data-creator="BLOX" data-channel="UCi4oaPnysjad4Vb5G_8SkFg" aria-pressed="false">BLOX</button>
    <button class="ent-chip" type="button" data-topic="Noxcrew" data-creator="Noxcrew" data-channel="UC2o-IioLi5ijTLqwiqC8tdQ" aria-pressed="false">Noxcrew</button>
    <button class="ent-chip" type="button" data-topic="Felizio" data-creator="Felizio" data-channel="UCz07zICd6eyfy6TMkRucGeA" aria-pressed="false">Felizio</button>
    <button class="ent-chip" type="button" data-topic="Maizen" data-creator="Maizen" data-channel="UCJHBJ7F-nAIlMGolm0Hu4vg" aria-pressed="false">Maizen</button>
    <!-- 9. Classics and Variety -->
    <button class="ent-chip" type="button" data-topic="Stampy" data-creator="stampylonghead" data-channel="UCj5i58mCkAREDqFWlhaQbOw" aria-pressed="false">Stampy</button>
    <button class="ent-chip" type="button" data-topic="CaptainSparklez" data-creator="CaptainSparklez" data-channel="UCshoKvlZGZ20rVgazZp5vnQ" aria-pressed="false">CaptainSparklez</button>
    <button class="ent-chip" type="button" data-topic="JeromeASF" data-creator="JeromeASF" data-channel="UCrYnLkVfvVf0Qy0YOUQdk2A" aria-pressed="false">JeromeASF</button>
    <!-- More creators: Tech and phones -->
    <button class="ent-chip" type="button" data-topic="Unbox Therapy" data-creator="Unbox Therapy" data-channel="UCsTcErHg8oDvUnTzoqsYeNw" aria-pressed="false">Unbox Therapy</button>
    <button class="ent-chip" type="button" data-topic="Dave2D" data-creator="Dave2D" data-channel="UCVYamHliCI9rw1tHR1xbkfw" aria-pressed="false">Dave2D</button>
    <button class="ent-chip" type="button" data-topic="JerryRigEverything" data-creator="JerryRigEverything" data-channel="UCWFKCr40YwOZQx8FHU_ZqqQ" aria-pressed="false">JerryRigEverything</button>
    <button class="ent-chip" type="button" data-topic="iJustine" data-creator="iJustine" data-channel="UCey_c7U86mJGz1VJWH5CYPA" aria-pressed="false">iJustine</button>
    <button class="ent-chip" type="button" data-topic="Austin Evans" data-creator="Austin Evans" data-channel="UCXGgrKt94gR6lmN4aN3mYTg" aria-pressed="false">Austin Evans</button>
    <button class="ent-chip" type="button" data-topic="Peter McKinnon" data-creator="Peter McKinnon" data-channel="UC3DkFux8Iv-aYnTRWzwaiBA" aria-pressed="false">Peter McKinnon</button>
    <button class="ent-chip" type="button" data-topic="SnazzyLabs" data-creator="SnazzyLabs" data-channel="UCH7_fVl9_71cNjNDCCZAH6w" aria-pressed="false">SnazzyLabs</button>
    <button class="ent-chip" type="button" data-topic="ZONEofTECH" data-creator="ZONEofTECH" data-channel="UCr6JcgG9eskEzL-k6TtL9EQ" aria-pressed="false">ZONEofTECH</button>
    <button class="ent-chip" type="button" data-topic="TechRax" data-creator="TechRax" data-channel="UCmlsu3V3SzIm2Jmo0S0qiMg" aria-pressed="false">TechRax</button>
    <button class="ent-chip" type="button" data-topic="Sara Dietschy" data-creator="Sara Dietschy" data-channel="UC3fg6pL63upkXCc0T203wVg" aria-pressed="false">Sara Dietschy</button>
    <button class="ent-chip" type="button" data-topic="SuperSaf" data-creator="SuperSaf" data-channel="UCIrrRLyFMVmmL9NDAU2obJA" aria-pressed="false">SuperSaf</button>
    <button class="ent-chip" type="button" data-topic="EverythingApplePro" data-creator="EverythingApplePro" data-channel="UCj34AOIMl_k1fF7hcBkD_dw" aria-pressed="false">EverythingApplePro</button>
    <button class="ent-chip" type="button" data-topic="Doctor Mike" data-creator="Doctor Mike" data-channel="UC0QHWhjbe5fGJEPz3sVb6nw" aria-pressed="false">Doctor Mike</button>
    <button class="ent-chip" type="button" data-topic="Medlife Crisis" data-creator="Medlife Crisis" data-channel="UCgRBRE1DUP2w7HTH9j_L4OQ" aria-pressed="false">Medlife Crisis</button>
    <button class="ent-chip" type="button" data-topic="Chubbyemu" data-creator="Chubbyemu" data-channel="UCKOvOaJv4GK-oDqx-sj7VVg" aria-pressed="false">Chubbyemu</button>
    <button class="ent-chip" type="button" data-topic="Ali Abdaal" data-creator="Ali Abdaal" data-channel="UCoOae5nYA7VqaXzerajD0lg" aria-pressed="false">Ali Abdaal</button>
    <button class="ent-chip" type="button" data-topic="Thomas Frank Explains" data-creator="Thomas Frank Explains" data-channel="UCd_WBvzBg1UbHE8j8MIL5Ng" aria-pressed="false">Thomas Frank Explains</button>
    <button class="ent-chip" type="button" data-topic="Gamers Nexus" data-creator="Gamers Nexus" data-channel="UChIs72whgZI9w6d6FhwGGHA" aria-pressed="false">Gamers Nexus</button>
    <button class="ent-chip" type="button" data-topic="JayzTwoCents" data-creator="JayzTwoCents" data-channel="UCkWQ0gDrqOCarmUKmppD7GQ" aria-pressed="false">JayzTwoCents</button>
    <!-- More creators: Science and learning -->
    <button class="ent-chip" type="button" data-topic="Vsauce" data-creator="Vsauce" data-channel="UC6nSFpj9HTCZ5t-N3Rm3-HA" aria-pressed="false">Vsauce</button>
    <button class="ent-chip" type="button" data-topic="Vsauce2" data-creator="Vsauce2" data-channel="UCqmugCqELzhIMNYnsjScXXw" aria-pressed="false">Vsauce2</button>
    <button class="ent-chip" type="button" data-topic="Vsauce3" data-creator="Vsauce3" data-channel="UCwmFOfFuvRPI112vR5DNnrA" aria-pressed="false">Vsauce3</button>
    <button class="ent-chip" type="button" data-topic="SciShow" data-creator="SciShow" data-channel="UCZYTClx2T1of7BRZ86-8fow" aria-pressed="false">SciShow</button>
    <button class="ent-chip" type="button" data-topic="minutephysics" data-creator="minutephysics" data-channel="UCUHW94eEFW7hkUMVaZz4eDg" aria-pressed="false">minutephysics</button>
    <button class="ent-chip" type="button" data-topic="MinuteEarth" data-creator="MinuteEarth" data-channel="UCeiYXex_fwgYDonaTcSIk6w" aria-pressed="false">MinuteEarth</button>
    <button class="ent-chip" type="button" data-topic="SmarterEveryDay" data-creator="SmarterEveryDay" data-channel="UC6107grRI4m0o2-emgoDnAA" aria-pressed="false">SmarterEveryDay</button>
    <button class="ent-chip" type="button" data-topic="3Blue1Brown" data-creator="3Blue1Brown" data-channel="UCYO_jab_esuFRV4b17AJtAw" aria-pressed="false">3Blue1Brown</button>
    <button class="ent-chip" type="button" data-topic="Numberphile" data-creator="Numberphile" data-channel="UCoxcjq-8xIDTYp3uz647V5A" aria-pressed="false">Numberphile</button>
    <button class="ent-chip" type="button" data-topic="Computerphile" data-creator="Computerphile" data-channel="UC9-y-6csu5WGm29I7JiwpnA" aria-pressed="false">Computerphile</button>
    <button class="ent-chip" type="button" data-topic="Tom Scott" data-creator="Tom Scott" data-channel="UCBa659QWEk1AI4Tg--mrJ2A" aria-pressed="false">Tom Scott</button>
    <button class="ent-chip" type="button" data-topic="Steve Mould" data-creator="Steve Mould" data-channel="UCEIwxahdLz7bap-VDs9h35A" aria-pressed="false">Steve Mould</button>
    <button class="ent-chip" type="button" data-topic="Physics Girl" data-creator="Physics Girl" data-channel="UC7DdEm33SyaTDtWYGO2CwdA" aria-pressed="false">Physics Girl</button>
    <button class="ent-chip" type="button" data-topic="Kyle Hill" data-creator="Kyle Hill" data-channel="UCFbtcTaMFnOAP0pFO1L8hVw" aria-pressed="false">Kyle Hill</button>
    <button class="ent-chip" type="button" data-topic="The Action Lab" data-creator="The Action Lab" data-channel="UC1VLQPn9cYSqx8plbk9RxxQ" aria-pressed="false">The Action Lab</button>
    <button class="ent-chip" type="button" data-topic="Zack D. Films" data-creator="Zack D. Films" data-channel="UCvz84_Q0BbvZThy75mbd-Dg" aria-pressed="false">Zack D. Films</button>
    <button class="ent-chip" type="button" data-topic="Half as Interesting" data-creator="Half as Interesting" data-channel="UCuCkxoKLYO_EQ2GeFtbM_bw" aria-pressed="false">Half as Interesting</button>
    <button class="ent-chip" type="button" data-topic="Wendover Productions" data-creator="Wendover Productions" data-channel="UC9RM-iSvTu1uPJb8X5yp3EQ" aria-pressed="false">Wendover Productions</button>
    <button class="ent-chip" type="button" data-topic="RealLifeLore" data-creator="RealLifeLore" data-channel="UCP5tjEmvPItGyLhmjdwP7Ww" aria-pressed="false">RealLifeLore</button>
    <button class="ent-chip" type="button" data-topic="Sabine Hossenfelder" data-creator="Sabine Hossenfelder" data-channel="UC1yNl2E66ZzKApQdRuTQ4tw" aria-pressed="false">Sabine Hossenfelder</button>
    <button class="ent-chip" type="button" data-topic="CrashCourse" data-creator="CrashCourse" data-channel="UCX6b17PVsYBQ0ip5gyeme-Q" aria-pressed="false">CrashCourse</button>
    <button class="ent-chip" type="button" data-topic="Khan Academy" data-creator="Khan Academy" data-channel="UC4a-Gbdw7vOaccHmFo40b9g" aria-pressed="false">Khan Academy</button>
    <button class="ent-chip" type="button" data-topic="AsapSCIENCE" data-creator="AsapSCIENCE" data-channel="UCC552Sd-3nyi_tk2BudLUzA" aria-pressed="false">AsapSCIENCE</button>
    <button class="ent-chip" type="button" data-topic="Big Think" data-creator="Big Think" data-channel="UCvQECJukTDE2i6aCoMnS-Vg" aria-pressed="false">Big Think</button>
    <button class="ent-chip" type="button" data-topic="Arvin Ash" data-creator="Arvin Ash" data-channel="UCpMcsdZf2KkAnfmxiq2MfMQ" aria-pressed="false">Arvin Ash</button>
    <button class="ent-chip" type="button" data-topic="The Royal Institution" data-creator="The Royal Institution" data-channel="UCYeF244yNGuFefuFKqxIAXw" aria-pressed="false">The Royal Institution</button>
    <button class="ent-chip" type="button" data-topic="Tibees" data-creator="Tibees" data-channel="UC52kszkc08-acFOuogFl5jw" aria-pressed="false">Tibees</button>
    <button class="ent-chip" type="button" data-topic="Looking Glass Universe" data-creator="Looking Glass Universe" data-channel="UCFk__1iexL3T5gvGcMpeHNA" aria-pressed="false">Looking Glass Universe</button>
    <button class="ent-chip" type="button" data-topic="Up and Atom" data-creator="Up and Atom" data-channel="UCSIvk78tK2TiviLQn4fSHaw" aria-pressed="false">Up and Atom</button>
    <button class="ent-chip" type="button" data-topic="Domain of Science" data-creator="Domain of Science" data-channel="UCxqAWLTk1CmBvZFPzeZMd9A" aria-pressed="false">Domain of Science</button>
    <button class="ent-chip" type="button" data-topic="Dr. Becky" data-creator="Dr. Becky" data-channel="UCYNbYGl89UUowy8oXkipC-Q" aria-pressed="false">Dr. Becky</button>
    <button class="ent-chip" type="button" data-topic="TED" data-creator="TED" data-channel="UCAuUUnT6oDeKwE6v1NGQxug" aria-pressed="false">TED</button>
    <button class="ent-chip" type="button" data-topic="OverSimplified" data-creator="OverSimplified" data-channel="UCNIuvl7V8zACPpTmmNIqP2A" aria-pressed="false">OverSimplified</button>
    <button class="ent-chip" type="button" data-topic="PolyMatter" data-creator="PolyMatter" data-channel="UCgNg3vwj3xt7QOrcIDaHdFg" aria-pressed="false">PolyMatter</button>
    <button class="ent-chip" type="button" data-topic="Economics Explained" data-creator="Economics Explained" data-channel="UCZ4AMrDcNrfy3X6nsU8-rPg" aria-pressed="false">Economics Explained</button>
    <button class="ent-chip" type="button" data-topic="The Paint Explainer" data-creator="The Paint Explainer" data-channel="UCnwUjPK7dXety-AJ4fNw_RQ" aria-pressed="false">The Paint Explainer</button>
    <button class="ent-chip" type="button" data-topic="Simple History" data-creator="Simple History" data-channel="UC510QYlOlKNyhy_zdQxnGYw" aria-pressed="false">Simple History</button>
    <button class="ent-chip" type="button" data-topic="Kings and Generals" data-creator="Kings and Generals" data-channel="UCMmaBzfCCwZ2KqaBJjkj0fw" aria-pressed="false">Kings and Generals</button>
    <button class="ent-chip" type="button" data-topic="Extra Credits" data-creator="Extra Credits" data-channel="UCVzt0Ltq6VNKRqRMrry3OIA" aria-pressed="false">Extra Credits</button>
    <button class="ent-chip" type="button" data-topic="vlogbrothers" data-creator="vlogbrothers" data-channel="UCGaVdbSav8xWuFWTadK6loA" aria-pressed="false">vlogbrothers</button>
    <button class="ent-chip" type="button" data-topic="Real Engineering" data-creator="Real Engineering" data-channel="UCR1IuLEqb6UEA_zQ81kwXfg" aria-pressed="false">Real Engineering</button>
    <button class="ent-chip" type="button" data-topic="The Efficient Engineer" data-creator="The Efficient Engineer" data-channel="UCXAS_Ekkq0iFJ9dSUIkcAkw" aria-pressed="false">The Efficient Engineer</button>
    <button class="ent-chip" type="button" data-topic="GothamChess" data-creator="GothamChess" data-channel="UCQHX6ViZmPsWiYSFAyS0a3Q" aria-pressed="false">GothamChess</button>
    <!-- More creators: Building, making and engineering -->
    <button class="ent-chip" type="button" data-topic="Stuff Made Here" data-creator="Stuff Made Here" data-channel="UCj1VqrHhDte54oLgPG4xpuQ" aria-pressed="false">Stuff Made Here</button>
    <button class="ent-chip" type="button" data-topic="Hacksmith" data-creator="Hacksmith Industries" data-channel="UCjgpFI5dU-D1-kh9H1muoxQ" aria-pressed="false">Hacksmith</button>
    <button class="ent-chip" type="button" data-topic="Colin Furze" data-creator="colinfurze" data-channel="UCp68_FLety0O-n9QU6phsgw" aria-pressed="false">Colin Furze</button>
    <button class="ent-chip" type="button" data-topic="NileRed" data-creator="NileRed" data-channel="UCFhXFikryT4aFcLkLw2LBLA" aria-pressed="false">NileRed</button>
    <button class="ent-chip" type="button" data-topic="TheBackyardScientist" data-creator="TheBackyardScientist" data-channel="UC06E4Y_-ybJgBUMtXx8uNNw" aria-pressed="false">TheBackyardScientist</button>
    <button class="ent-chip" type="button" data-topic="styropyro" data-creator="styropyro" data-channel="UCJYJgj7rzsn0vdR7fkgjuIA" aria-pressed="false">styropyro</button>
    <button class="ent-chip" type="button" data-topic="William Osman" data-creator="William Osman" data-channel="UCfMJ2MchTSW2kWaT0kK94Yw" aria-pressed="false">William Osman</button>
    <button class="ent-chip" type="button" data-topic="Code Bullet" data-creator="Code Bullet" data-channel="UC0e3QhIYukixgh5VVpKHH9Q" aria-pressed="false">Code Bullet</button>
    <button class="ent-chip" type="button" data-topic="Fireship" data-creator="Fireship" data-channel="UCsBjURrPoezykLs9EqgamOA" aria-pressed="false">Fireship</button>
    <button class="ent-chip" type="button" data-topic="Ben Eater" data-creator="Ben Eater" data-channel="UCS0N5baNlQWJCUrhCEo8WlA" aria-pressed="false">Ben Eater</button>
    <button class="ent-chip" type="button" data-topic="Devon Crawford" data-creator="Devon Crawford" data-channel="UCDrekHmOnkptxq3gUU0IyfA" aria-pressed="false">Devon Crawford</button>
    <button class="ent-chip" type="button" data-topic="Sebastian Lague" data-creator="Sebastian Lague" data-channel="UCmtyQOKKmrMVaKuRXz02jbQ" aria-pressed="false">Sebastian Lague</button>
    <button class="ent-chip" type="button" data-topic="Michael Reeves" data-creator="Michael Reeves" data-channel="UCtHaxi4GTYDpJgMSGy7AeSw" aria-pressed="false">Michael Reeves</button>
    <button class="ent-chip" type="button" data-topic="Integza" data-creator="Integza" data-channel="UC2avWDLN1EI3r1RZ_dlSxCw" aria-pressed="false">Integza</button>
    <button class="ent-chip" type="button" data-topic="Engineezy" data-creator="Engineezy" data-channel="UCSksodwjNeOQ3Oywr1G4Nag" aria-pressed="false">Engineezy</button>
    <button class="ent-chip" type="button" data-topic="Corridor Crew" data-creator="Corridor Crew" data-channel="UCSpFnDQr88xCZ80N-X7t0nQ" aria-pressed="false">Corridor Crew</button>
    <!-- More creators: Entertainment, comedy and animation -->
    <button class="ent-chip" type="button" data-topic="Matthew Beem" data-creator="Matthew Beem" data-channel="UCR_J_SntqJh5eXw66d5hJxA" aria-pressed="false">Matthew Beem</button>
    <button class="ent-chip" type="button" data-topic="Jubilee" data-creator="Jubilee" data-channel="UCJjSDX-jUChzOEyok9XYRJQ" aria-pressed="false">Jubilee</button>
    <button class="ent-chip" type="button" data-topic="Cut" data-creator="Cut" data-channel="UCbaGn5VkOVlcRgIWAHcrJKA" aria-pressed="false">Cut</button>
    <button class="ent-chip" type="button" data-topic="Smosh" data-creator="Smosh" data-channel="UCY30JRSgfhYXA6i6xX1erWg" aria-pressed="false">Smosh</button>
    <button class="ent-chip" type="button" data-topic="The Try Guys" data-creator="The Try Guys" data-channel="UCpi8TJfiA4lKGkaXs__YdBA" aria-pressed="false">The Try Guys</button>
    <button class="ent-chip" type="button" data-topic="Daniel Thrasher" data-creator="Daniel Thrasher" data-channel="UCnZx--LpG2spgmlxOcC-DRA" aria-pressed="false">Daniel Thrasher</button>
    <button class="ent-chip" type="button" data-topic="JaidenAnimations" data-creator="JaidenAnimations" data-channel="UCGwu0nbY2wSkW8N-cghnLpA" aria-pressed="false">JaidenAnimations</button>
    <button class="ent-chip" type="button" data-topic="SomeThingElseYT" data-creator="SomeThingElseYT" data-channel="UCvUmwreRrbxeR1mbmojj8fg" aria-pressed="false">SomeThingElseYT</button>
    <button class="ent-chip" type="button" data-topic="illymation" data-creator="illymation" data-channel="UCsKVP_4zQ877TEiH_Ih5yDQ" aria-pressed="false">illymation</button>
    <button class="ent-chip" type="button" data-topic="Domics" data-creator="Domics" data-channel="UCn1XB-jvmd9fXMzhiA6IR0w" aria-pressed="false">Domics</button>
    <button class="ent-chip" type="button" data-topic="TomSka" data-creator="TomSka" data-channel="UCOYWgypDktXdb-HfZnSMK6A" aria-pressed="false">TomSka</button>
    <button class="ent-chip" type="button" data-topic="Nathaniel Bandy" data-creator="Nathaniel Bandy" data-channel="UCRwczJ_nk1t9IGHyHfHbXRQ" aria-pressed="false">Nathaniel Bandy</button>
    <button class="ent-chip" type="button" data-topic="CGP Grey" data-creator="CGP Grey" data-channel="UC2C_jShtL725hvbm1arSV9w" aria-pressed="false">CGP Grey</button>
    <button class="ent-chip" type="button" data-topic="Steven He" data-creator="Steven He" data-channel="UCP0_k4INXrwPS6HhIyYqsTg" aria-pressed="false">Steven He</button>
    <button class="ent-chip" type="button" data-topic="The Slow Mo Guys" data-creator="The Slow Mo Guys" data-channel="UCUK0HBIBWgM2c4vsPhkYY4w" aria-pressed="false">The Slow Mo Guys</button>
    <button class="ent-chip" type="button" data-topic="How Ridiculous" data-creator="How Ridiculous" data-channel="UC5f5IV0Bf79YLp_p9nfInRA" aria-pressed="false">How Ridiculous</button>
    <button class="ent-chip" type="button" data-topic="Ludwig" data-creator="Ludwig" data-channel="UCrPseYLGpNygVi34QpGNqpA" aria-pressed="false">Ludwig</button>
    <button class="ent-chip" type="button" data-topic="CDawgVA" data-creator="CDawgVA" data-channel="UCPsZ_0SkFdi551iYTG04R2g" aria-pressed="false">CDawgVA</button>
    <button class="ent-chip" type="button" data-topic="Abroad in Japan" data-creator="Abroad in Japan" data-channel="UCHL9bfHTxCMi-7vfxQ-AYtg" aria-pressed="false">Abroad in Japan</button>
    <button class="ent-chip" type="button" data-topic="Max Fosh" data-creator="Max Fosh" data-channel="UCb31gOY6OD8ES0zP8M0GhAw" aria-pressed="false">Max Fosh</button>
    <button class="ent-chip" type="button" data-topic="Chunkz" data-creator="Chunkz" data-channel="UCv-GNHtqM97EaU_i7gN_Ikw" aria-pressed="false">Chunkz</button>
    <button class="ent-chip" type="button" data-topic="Yung Filly" data-creator="Yung Filly" data-channel="UCq3xWfTdDRjgyd7_WOK94Fg" aria-pressed="false">Yung Filly</button>
    <button class="ent-chip" type="button" data-topic="Beta Squad" data-creator="Beta Squad" data-channel="UCxOzbkk0bdVl6-tH1Fcajfg" aria-pressed="false">Beta Squad</button>
    <button class="ent-chip" type="button" data-topic="Kurtis Conner" data-creator="Kurtis Conner" data-channel="UC7zsxKqd5MicTf4VhS9Y74g" aria-pressed="false">Kurtis Conner</button>
    <button class="ent-chip" type="button" data-topic="Drew Gooden" data-creator="Drew Gooden" data-channel="UCjtkaY_1JrDw6uUtwvcPsTg" aria-pressed="false">Drew Gooden</button>
    <button class="ent-chip" type="button" data-topic="Cody Ko" data-creator="Cody Ko" data-channel="UCfp86n--4JvqKbunwSI2lYQ" aria-pressed="false">Cody Ko</button>
    <button class="ent-chip" type="button" data-topic="Zac Alsop" data-creator="Zac Alsop" data-channel="UCcjx6m03fZwtRBFn1Cf7kKQ" aria-pressed="false">Zac Alsop</button>
    <button class="ent-chip" type="button" data-topic="Michelle Khare" data-creator="Michelle Khare" data-channel="UCGGZ_POGmIWG1pQXTDzQv-g" aria-pressed="false">Michelle Khare</button>
    <button class="ent-chip" type="button" data-topic="Colin and Samir" data-creator="Colin and Samir" data-channel="UCamLstJyCa-t5gfZegxsFMw" aria-pressed="false">Colin and Samir</button>
    <button class="ent-chip" type="button" data-topic="Daniel LaBelle" data-creator="Daniel LaBelle" data-channel="UCb8vrqP8Z7Oz9ZTYvUtjUHQ" aria-pressed="false">Daniel LaBelle</button>
    <button class="ent-chip" type="button" data-topic="ZHC" data-creator="zhc" data-channel="UCD0sTcq2bxm4cOPSAAdEfdQ" aria-pressed="false">ZHC</button>
    <button class="ent-chip" type="button" data-topic="Deji" data-creator="Deji" data-channel="UCrqsNpKuDQZreGaxBL_a5Jg" aria-pressed="false">Deji</button>
    <!-- More creators: Gaming and streaming -->
    <button class="ent-chip" type="button" data-topic="Markiplier" data-creator="Markiplier" data-channel="UC7_YxT-KID8kRbqZo7MyscQ" aria-pressed="false">Markiplier</button>
    <button class="ent-chip" type="button" data-topic="VanossGaming" data-creator="VanossGaming" data-channel="UCKqH_9mk1waLgBiL2vT5b9g" aria-pressed="false">VanossGaming</button>
    <button class="ent-chip" type="button" data-topic="H2ODelirious" data-creator="H2ODelirious" data-channel="UCClNRixXlagwAd--5MwJKCw" aria-pressed="false">H2ODelirious</button>
    <button class="ent-chip" type="button" data-topic="SMii7Y" data-creator="SMii7Y" data-channel="UCzXwjTI6c6mVn6oui_p6oiw" aria-pressed="false">SMii7Y</button>
    <button class="ent-chip" type="button" data-topic="LazarBeam" data-creator="LazarBeam" data-channel="UCw1SQ6QRRtfAhrN_cjkrOgA" aria-pressed="false">LazarBeam</button>
    <button class="ent-chip" type="button" data-topic="Vikkstar123" data-creator="Vikkstar123" data-channel="UCvwgF_0NOZe2vN4Q3g1bY-A" aria-pressed="false">Vikkstar123</button>
    <button class="ent-chip" type="button" data-topic="Zerkaa" data-creator="Zerkaa" data-channel="UChntGq8THlUokhc1tT-M2wA" aria-pressed="false">Zerkaa</button>
    <button class="ent-chip" type="button" data-topic="Miniminter" data-creator="Miniminter" data-channel="UCWZmCMB7mmKWcXJSIPRhzZw" aria-pressed="false">Miniminter</button>
    <button class="ent-chip" type="button" data-topic="W2S" data-creator="W2S" data-channel="UCjtLOfx1yt1NlnFIDyAX3Ug" aria-pressed="false">W2S</button>
    <button class="ent-chip" type="button" data-topic="Behzinga" data-creator="Behzinga" data-channel="UCHhfSXoDG6gSgpOvLH4wrRw" aria-pressed="false">Behzinga</button>
    <button class="ent-chip" type="button" data-topic="TBJZL" data-creator="TBJZL" data-channel="UCfNWN9s_s8kRTCadk04WWJA" aria-pressed="false">TBJZL</button>
    <button class="ent-chip" type="button" data-topic="Jynxzi" data-creator="Jynxzi" data-channel="UCjiXtODGCCulmhwypZAWSag" aria-pressed="false">Jynxzi</button>
    <button class="ent-chip" type="button" data-topic="Sketch" data-creator="sketch" data-channel="UC04ewwTHjn4hCU40Tj2QneQ" aria-pressed="false">Sketch</button>
    <button class="ent-chip" type="button" data-topic="MoreSketch" data-creator="moresketch" data-channel="UCUepYhqnzDaS2cl6BYkNgKw" aria-pressed="false">MoreSketch</button>
    <button class="ent-chip" type="button" data-topic="SypherPK" data-creator="SypherPK" data-channel="UC_q5WZtFp36adwqhKpZzxwQ" aria-pressed="false">SypherPK</button>
    <button class="ent-chip" type="button" data-topic="Nick Eh 30" data-creator="Nick Eh 30" data-channel="UCt9nYeSz90lnOnaVFjxFJzw" aria-pressed="false">Nick Eh 30</button>
    <button class="ent-chip" type="button" data-topic="Typical Gamer" data-creator="Typical Gamer" data-channel="UC2wKfjlioOCLP4xQMOWNcgg" aria-pressed="false">Typical Gamer</button>
    <button class="ent-chip" type="button" data-topic="Flamingo" data-creator="Flamingo" data-channel="UCm-X6o81nRsXQTmqpyArkBQ" aria-pressed="false">Flamingo</button>
    <button class="ent-chip" type="button" data-topic="LankyBox" data-creator="LankyBox" data-channel="UCSf0s2ogUVYpJPuzW1zpAOg" aria-pressed="false">LankyBox</button>
    <button class="ent-chip" type="button" data-topic="ItsFunneh" data-creator="ItsFunneh" data-channel="UCUk7VggtJdo9XYTy3Z5QVAw" aria-pressed="false">ItsFunneh</button>
    <button class="ent-chip" type="button" data-topic="TanqR" data-creator="TanqR" data-channel="UCquKkmifC6eDU-bbKxqjJgw" aria-pressed="false">TanqR</button>
    <button class="ent-chip" type="button" data-topic="Denis" data-creator="Denis" data-channel="UCOaMOXfe8EWH1GJyhqhXrAA" aria-pressed="false">Denis</button>
    <button class="ent-chip" type="button" data-topic="Clix" data-creator="Clix" data-channel="UCym0XKpmoSl594oT9yhEk0Q" aria-pressed="false">Clix</button>
    <button class="ent-chip" type="button" data-topic="Bugha" data-creator="Bugha" data-channel="UCgIoEgOk3wzhhORNC9AbzhQ" aria-pressed="false">Bugha</button>
    <button class="ent-chip" type="button" data-topic="Mongraal" data-creator="Mongraal" data-channel="UCpWim4NdcGFkG8x8kPROCwA" aria-pressed="false">Mongraal</button>
    <button class="ent-chip" type="button" data-topic="MrSavage" data-creator="MrSavage" data-channel="UCmwRAiAX6NDvlboBfZKr9hQ" aria-pressed="false">MrSavage</button>
    <button class="ent-chip" type="button" data-topic="TimTheTatman" data-creator="TimTheTatman" data-channel="UCXBE_QQSZueB8082ml5fslg" aria-pressed="false">TimTheTatman</button>
    <button class="ent-chip" type="button" data-topic="CouRage" data-creator="CouRage" data-channel="UCrgTEmBuoObZiEXvZ6r3PQg" aria-pressed="false">CouRage</button>
    <button class="ent-chip" type="button" data-topic="Shroud" data-creator="shroud" data-channel="UCoz3Kpu5lv-ALhR4h9bDvcw" aria-pressed="false">Shroud</button>
    <button class="ent-chip" type="button" data-topic="summit1g" data-creator="summit1g" data-channel="UC9XKrQI5N24RDzZA8fheEjg" aria-pressed="false">summit1g</button>
    <button class="ent-chip" type="button" data-topic="xQc" data-creator="xQc" data-channel="UCmDTrq0LNgPodDOFZiSbsww" aria-pressed="false">xQc</button>
    <button class="ent-chip" type="button" data-topic="CoryxKenshin" data-creator="CoryxKenshin" data-channel="UCiYcA0gJzg855iSKMrX3oHg" aria-pressed="false">CoryxKenshin</button>
    <button class="ent-chip" type="button" data-topic="The Game Theorists" data-creator="The Game Theorists" data-channel="UCo_IB5145EVNcf8hw1Kku7w" aria-pressed="false">The Game Theorists</button>
    <button class="ent-chip" type="button" data-topic="8-BitRyan" data-creator="8-BitRyan" data-channel="UCx8vbgWs666cAS7wsKos5sA" aria-pressed="false">8-BitRyan</button>
    <button class="ent-chip" type="button" data-topic="penguinz0" data-creator="penguinz0" data-channel="UCq6VFHwMzcMXbuKyG7SQYIg" aria-pressed="false">penguinz0</button>
    <button class="ent-chip" type="button" data-topic="Jschlatt" data-creator="jschlatt" data-channel="UCzj25NxFjI5jJM8StIBOvPA" aria-pressed="false">Jschlatt</button>
    <button class="ent-chip" type="button" data-topic="Quackity" data-creator="Quackity" data-channel="UC_8NknAFiyhOUaZqHR3lq3Q" aria-pressed="false">Quackity</button>
    <button class="ent-chip" type="button" data-topic="Karl Jacobs" data-creator="Karl Jacobs" data-channel="UCn2kzGnWRl4jkrrvrIR4hIQ" aria-pressed="false">Karl Jacobs</button>
    <button class="ent-chip" type="button" data-topic="GeorgeNotFound" data-creator="GeorgeNotFound" data-channel="UCA2tt9GSU2sl8rAqjlLR3mQ" aria-pressed="false">GeorgeNotFound</button>
    <button class="ent-chip" type="button" data-topic="Sapnap" data-creator="Sapnap" data-channel="UCqynl7rdtktKMQESdSBmE-g" aria-pressed="false">Sapnap</button>
    <button class="ent-chip" type="button" data-topic="Skeppy" data-creator="Skeppy" data-channel="UCzMjRlKVO9XIqH_crIFpi6w" aria-pressed="false">Skeppy</button>
    <button class="ent-chip" type="button" data-topic="Technoblade" data-creator="Technoblade" data-channel="UCFAiFyGs6oDiF1Nf-rRJpZA" aria-pressed="false">Technoblade</button>
    <button class="ent-chip" type="button" data-topic="Philza" data-creator="PhILzA" data-channel="UC24VnbJlcjUkGoRMfmGiXgQ" aria-pressed="false">Philza</button>
    <button class="ent-chip" type="button" data-topic="Valkyrae" data-creator="Valkyrae" data-channel="UCWxlUwW9BgGISaakjGM37aw" aria-pressed="false">Valkyrae</button>
    <button class="ent-chip" type="button" data-topic="Disguised Toast" data-creator="Disguised Toast" data-channel="UCUT8RoNBTJvwW1iErP6-b-A" aria-pressed="false">Disguised Toast</button>
    <button class="ent-chip" type="button" data-topic="Sykkuno" data-creator="Sykkuno" data-channel="UCRAEUAmW9kletIzOxhpLRFw" aria-pressed="false">Sykkuno</button>
    <button class="ent-chip" type="button" data-topic="LilyPichu" data-creator="LilyPichu" data-channel="UCvWU1K29wCZ8j1NsXsRrKnA" aria-pressed="false">LilyPichu</button>
    <button class="ent-chip" type="button" data-topic="Daz Games" data-creator="Daz Games" data-channel="UCDBCCMlFD-hArPbWv38FINA" aria-pressed="false">Daz Games</button>
    <!-- More creators: Sports and food challenges -->
    <button class="ent-chip" type="button" data-topic="Deestroying" data-creator="Deestroying" data-channel="UC4mLlRa_dezwvytudo9s1sw" aria-pressed="false">Deestroying</button>
    <button class="ent-chip" type="button" data-topic="Cristiano Ronaldo" data-creator="UR · Cristiano" data-channel="UCtxD0x6AuNNqdXO9Wp5GHew" aria-pressed="false">Cristiano Ronaldo</button>
    <button class="ent-chip" type="button" data-topic="Matt Stonie" data-creator="MattStonie" data-channel="UCd1fLoVFooPeWqCEYVUJZqg" aria-pressed="false">Matt Stonie</button>
    <button class="ent-chip" type="button" data-topic="BeardMeatsFood" data-creator="BeardMeatsFood" data-channel="UCc9CjaAjsMMvaSghZB7-Kog" aria-pressed="false">BeardMeatsFood</button>
    <!-- More creators: Cooking -->
    <button class="ent-chip" type="button" data-topic="Joshua Weissman" data-creator="Joshua Weissman" data-channel="UChBEbMKI1eCcejTtmI32UEw" aria-pressed="false">Joshua Weissman</button>
    <button class="ent-chip" type="button" data-topic="Binging with Babish" data-creator="Binging with Babish" data-channel="UCJHA_jMfCvEnv-3kRjTCQXw" aria-pressed="false">Binging with Babish</button>
    <button class="ent-chip" type="button" data-topic="Gordon Ramsay" data-creator="Gordon Ramsay" data-channel="UCIEv3lZ_tNXHzL3ox-_uUGQ" aria-pressed="false">Gordon Ramsay</button>
    <button class="ent-chip" type="button" data-topic="Adam Ragusea" data-creator="Adam Ragusea" data-channel="UC9_p50tH3WmMslWRWKnM7dQ" aria-pressed="false">Adam Ragusea</button>
    <button class="ent-chip" type="button" data-topic="Ethan Chlebowski" data-creator="Ethan Chlebowski" data-channel="UCDq5v10l4wkV5-ZBIJJFbzQ" aria-pressed="false">Ethan Chlebowski</button>
    <button class="ent-chip" type="button" data-topic="Jamie Oliver" data-creator="Jamie Oliver" data-channel="UCpSgg_ECBj25s9moCDfSTsA" aria-pressed="false">Jamie Oliver</button>
    <button class="ent-chip" type="button" data-topic="Nigel Ng" data-creator="mrnigelng" data-channel="UCVjlpEjEY9GpksqbEesJnNA" aria-pressed="false">Nigel Ng</button>
    <button class="ent-chip" type="button" data-topic="FutureCanoe" data-creator="FutureCanoe" data-channel="UCF3jMqkgvFRb6KBbSfsFFtQ" aria-pressed="false">FutureCanoe</button>
    <button class="ent-chip" type="button" data-topic="French Guy Cooking" data-creator="Alex" data-channel="UCPzFLpOblZEaIx2lpym1l1A" aria-pressed="false">French Guy Cooking</button>
    <button class="ent-chip" type="button" data-topic="Beryl Shereshewsky" data-creator="Beryl Shereshewsky" data-channel="UCbPHHOiOY_tA9BSytK0jDYw" aria-pressed="false">Beryl Shereshewsky</button>
    <!-- More creators: Music -->
    <button class="ent-chip" type="button" data-topic="Ed Sheeran" data-creator="Ed Sheeran" data-channel="UC0C-w0YjGpqDXGB8IHb662A" aria-pressed="false">Ed Sheeran</button>
    <button class="ent-chip" type="button" data-topic="Taylor Swift" data-creator="Taylor Swift" data-channel="UCqECaJ8Gagnn7YCbPEzWH6g" aria-pressed="false">Taylor Swift</button>
    <button class="ent-chip" type="button" data-topic="Billie Eilish" data-creator="Billie Eilish" data-channel="UCiGm_E4ZwYSHV3bcW1pnSeQ" aria-pressed="false">Billie Eilish</button>
    <button class="ent-chip" type="button" data-topic="Post Malone" data-creator="Post Malone" data-channel="UCeLHszkByNZtPKcaVXOCOQQ" aria-pressed="false">Post Malone</button>
    <button class="ent-chip" type="button" data-topic="The Weeknd" data-creator="The Weeknd" data-channel="UC0WP5P-ufpRfjbNrmOWwLBQ" aria-pressed="false">The Weeknd</button>
    <button class="ent-chip" type="button" data-topic="Bruno Mars" data-creator="Bruno Mars" data-channel="UCoUM-UJ7rirJYP8CQ0EIaHA" aria-pressed="false">Bruno Mars</button>
    <button class="ent-chip" type="button" data-topic="Katy Perry" data-creator="Katy Perry" data-channel="UCYvmuw-JtVrTZQ-7Y4kd63Q" aria-pressed="false">Katy Perry</button>
    <button class="ent-chip" type="button" data-topic="Coldplay" data-creator="Coldplay" data-channel="UCDPM_n1atn2ijUwHd0NNRQw" aria-pressed="false">Coldplay</button>
    <button class="ent-chip" type="button" data-topic="Imagine Dragons" data-creator="Imagine Dragons" data-channel="UCT9zcQNlyht7fRlcjmflRSA" aria-pressed="false">Imagine Dragons</button>
    <button class="ent-chip" type="button" data-topic="Maroon 5" data-creator="Maroon 5" data-channel="UCBVjMGOIkavEAhyqpxJ73Dw" aria-pressed="false">Maroon 5</button>
    <button class="ent-chip" type="button" data-topic="Linkin Park" data-creator="Linkin Park" data-channel="UCZU9T1ceaOgwfLRq7OKFU4Q" aria-pressed="false">Linkin Park</button>
    <button class="ent-chip" type="button" data-topic="Alan Walker" data-creator="Alan Walker" data-channel="UCJrOtniJ0-NWz37R30urifQ" aria-pressed="false">Alan Walker</button>
    <button class="ent-chip" type="button" data-topic="Marshmello" data-creator="Marshmello" data-channel="UCEdvpU2pFRCVqU6yIPyTpMQ" aria-pressed="false">Marshmello</button>
    <button class="ent-chip" type="button" data-topic="Davie504" data-creator="Davie504" data-channel="UCgFvT6pUq9HLOvKBYERzXSQ" aria-pressed="false">Davie504</button>
    <button class="ent-chip" type="button" data-topic="TwoSetViolin" data-creator="TwoSetViolin" data-channel="UCAzKFALPuF_EPe-AEI0WFFw" aria-pressed="false">TwoSetViolin</button>
    <button class="ent-chip" type="button" data-topic="The Piano Guys" data-creator="The Piano Guys" data-channel="UCmKurapML4BF9Bjtj4RbvXw" aria-pressed="false">The Piano Guys</button>
    <button class="ent-chip" type="button" data-topic="Lindsey Stirling" data-creator="Lindsey Stirling" data-channel="UCyC_4jvPzLiSkJkLIkA7B8g" aria-pressed="false">Lindsey Stirling</button>
    <button class="ent-chip" type="button" data-topic="Eminem" data-creator="EminemMusic" data-channel="UCfM3zsQsOnfWNUppiycmBuw" aria-pressed="false">Eminem</button>
    <button class="ent-chip" type="button" data-topic="Adele" data-creator="Adele" data-channel="UCsRM0YB_dabtEPGPTKo-gcw" aria-pressed="false">Adele</button>
    <!-- More creators: Travel -->
    <button class="ent-chip" type="button" data-topic="Drew Binsky" data-creator="Drew Binsky" data-channel="UC0Ize0RLIbGdH5x4wI45G-A" aria-pressed="false">Drew Binsky</button>
    <button class="ent-chip" type="button" data-topic="Kara and Nate" data-creator="Kara and Nate" data-channel="UC4ijq8Cg-8zQKx8OH12dUSw" aria-pressed="false">Kara and Nate</button>
    <button class="ent-chip" type="button" data-topic="Yes Theory" data-creator="Yes Theory" data-channel="UCvK4bOhULCpmLabd2pDMtnA" aria-pressed="false">Yes Theory</button>
    <button class="ent-chip" type="button" data-topic="Mark Wiens" data-creator="Mark Wiens" data-channel="UCyEd6QBSgat5kkC6svyjudA" aria-pressed="false">Mark Wiens</button>
    <button class="ent-chip" type="button" data-topic="Bald and Bankrupt" data-creator="bald and bankrupt" data-channel="UCxDZs_ltFFvn0FDHT6kmoXA" aria-pressed="false">Bald and Bankrupt</button>
    <button class="ent-chip" type="button" data-topic="Sailing La Vagabonde" data-creator="Sailing La Vagabonde" data-channel="UCZdQjaSoLjIzFnWsDQOv4ww" aria-pressed="false">Sailing La Vagabonde</button>
    <!-- More creators: Fitness -->
    <button class="ent-chip" type="button" data-topic="Jeff Nippard" data-creator="Jeff Nippard" data-channel="UC68TLK0mAEzUyHx5x5k-S1Q" aria-pressed="false">Jeff Nippard</button>
    <button class="ent-chip" type="button" data-topic="Athlean-X" data-creator="ATHLEAN-X" data-channel="UCe0TLA0EsQbE-MjuHXevj2A" aria-pressed="false">Athlean-X</button>
    <button class="ent-chip" type="button" data-topic="Mike Thurston" data-creator="Mike Thurston" data-channel="UCzGLDaTu81nJDtWK10MniGg" aria-pressed="false">Mike Thurston</button>
    <button class="ent-chip" type="button" data-topic="Sam Sulek" data-creator="Sam Sulek" data-channel="UCRCaJjRyTLnL78T7otBhduw" aria-pressed="false">Sam Sulek</button>
    <button class="ent-chip" type="button" data-topic="LeanBeefPatty" data-creator="LeanBeefPatty" data-channel="UCLWchUTWn4IjEM0OgfclOig" aria-pressed="false">LeanBeefPatty</button>
    <button class="ent-chip" type="button" data-topic="Noel Deyzel" data-creator="Noel Deyzel" data-channel="UCMp-0bU-PA7BNNR-zIvEydA" aria-pressed="false">Noel Deyzel</button>
    <button class="ent-chip" type="button" data-topic="Dr. Mike Israetel" data-creator="Renaissance Periodization" data-channel="UCfQgsKhHjSyRLOp9mnffqVg" aria-pressed="false">Dr. Mike Israetel</button>
    <!-- More creators: Money and business -->
    <button class="ent-chip" type="button" data-topic="Graham Stephan" data-creator="Graham Stephan" data-channel="UCV6KDgJskWaEckne5aPA0aQ" aria-pressed="false">Graham Stephan</button>
    <button class="ent-chip" type="button" data-topic="Andrei Jikh" data-creator="Andrei Jikh" data-channel="UCGy7SkBjcIAgTiwkXEtPnYg" aria-pressed="false">Andrei Jikh</button>
    <button class="ent-chip" type="button" data-topic="Alex Hormozi" data-creator="Alex Hormozi" data-channel="UCUyDOdBWhC1MCxEjC46d-zw" aria-pressed="false">Alex Hormozi</button>
    <button class="ent-chip" type="button" data-topic="The Plain Bagel" data-creator="The Plain Bagel" data-channel="UCFCEuCsyWP0YkP3CZ3Mr01Q" aria-pressed="false">The Plain Bagel</button>
    <button class="ent-chip" type="button" data-topic="Minority Mindset" data-creator="Minority Mindset" data-channel="UCT3EznhW_CNFcfOlyDNTLLw" aria-pressed="false">Minority Mindset</button>
    <button class="ent-chip" type="button" data-topic="Caleb Hammer" data-creator="Caleb Hammer" data-channel="UCLe_q9axMaeTbjN0hy1Z9xA" aria-pressed="false">Caleb Hammer</button>
    <button class="ent-chip" type="button" data-topic="Manny Khoshbin" data-creator="Manny Khoshbin" data-channel="UCbn-3qmnl5Vt2qWnCP6x2WQ" aria-pressed="false">Manny Khoshbin</button>
    <button class="ent-chip" type="button" data-topic="Patrick Boyle" data-creator="Patrick Boyle" data-channel="UCOIi9OLSpXRsX-wp2u26fsA" aria-pressed="false">Patrick Boyle</button>
    <!-- More creators: Cars -->
    <button class="ent-chip" type="button" data-topic="Doug DeMuro" data-creator="Doug DeMuro" data-channel="UCsqjHFMB_JYTaEnf_vmTNqg" aria-pressed="false">Doug DeMuro</button>
    <button class="ent-chip" type="button" data-topic="TheStraightPipes" data-creator="TheStraightPipes" data-channel="UC86SBFIAgnYL3ll2ZDgmsuA" aria-pressed="false">TheStraightPipes</button>
    <button class="ent-chip" type="button" data-topic="Supercar Blondie" data-creator="Supercar Blondie" data-channel="UCKSVUHI9rbbkXhvAXK-2uxA" aria-pressed="false">Supercar Blondie</button>
    <button class="ent-chip" type="button" data-topic="Shmee150" data-creator="Shmee150" data-channel="UCIRgR4iANHI2taJdz8hjwLw" aria-pressed="false">Shmee150</button>
    <button class="ent-chip" type="button" data-topic="carwow" data-creator="carwow" data-channel="UCUhFaUpnq31m6TNX2VKVSVA" aria-pressed="false">carwow</button>
    <button class="ent-chip" type="button" data-topic="WhistlinDiesel" data-creator="WhistlinDiesel" data-channel="UCdqp0KK_Io7TwK5cJMBvB0Q" aria-pressed="false">WhistlinDiesel</button>
    <button class="ent-chip" type="button" data-topic="Mighty Car Mods" data-creator="Mighty Car Mods" data-channel="UCgJRL30YS6XFxq9Ga8W2J3A" aria-pressed="false">Mighty Car Mods</button>
    <button class="ent-chip" type="button" data-topic="Tavarish" data-creator="Tavarish" data-channel="UCvAhDxNNUDhi78tMXVGBUaQ" aria-pressed="false">Tavarish</button>
    <button class="ent-chip" type="button" data-topic="Donut" data-creator="Donut" data-channel="UCL6JmiMXKoXS6bpP1D3bk8g" aria-pressed="false">Donut</button>
    <button class="ent-chip" type="button" data-topic="VINwiki" data-creator="VINwiki" data-channel="UCefl-5pmhZmljwZTE2KrcdA" aria-pressed="false">VINwiki</button>
    <!-- More creators: Kids and family -->
    <button class="ent-chip" type="button" data-topic="Blippi" data-creator="Blippi - Educational Videos for Kids" data-channel="UC5PYHgAzJ1wLEidB58SK6Xw" aria-pressed="false">Blippi</button>
    <button class="ent-chip" type="button" data-topic="Ms Rachel" data-creator="Ms Rachel - Toddler Learning Videos" data-channel="UCG2CL6EUjG8TVT1Tpl9nJdg" aria-pressed="false">Ms Rachel</button>
    <button class="ent-chip" type="button" data-topic="Super Simple Songs" data-creator="Super Simple Songs - Kids Songs" data-channel="UCLsooMJoIpl_7ux2jvdPB-Q" aria-pressed="false">Super Simple Songs</button>
    <button class="ent-chip" type="button" data-topic="Pinkfong" data-creator="Baby Shark - Pinkfong Kids’ Songs &amp; Stories" data-channel="UCcdwLMPsaU2ezNSJU1nFoBQ" aria-pressed="false">Pinkfong</button>
    <button class="ent-chip" type="button" data-topic="A for Adley" data-creator="A for Adley - Learning &amp; Fun" data-channel="UCBJuxfqZuiibvcwSc8ViGsQ" aria-pressed="false">A for Adley</button>
    <button class="ent-chip" type="button" data-topic="Dave and Ava" data-creator="Dave and Ava - Nursery Rhymes and Baby Songs" data-channel="UC6zhI71atP7YLoZyIyCIGNw" aria-pressed="false">Dave and Ava</button>
    <button class="ent-chip" type="button" data-topic="ChuChu TV" data-creator="ChuChu TV Nursery Rhymes &amp; Kids Songs" data-channel="UCBnZ16ahKA2DZ_T5W0FPUXg" aria-pressed="false">ChuChu TV</button>
    <button class="ent-chip" type="button" data-topic="Norris Nuts" data-creator="The Norris Nuts" data-channel="UCYd0us2OtW4d4-1cfpT2ktw" aria-pressed="false">Norris Nuts</button>
    <button class="ent-chip" type="button" data-topic="Ninja Kidz" data-creator="Ninja Kidz TV" data-channel="UCpZ88DWlKW0H_AYDaUZptcw" aria-pressed="false">Ninja Kidz</button>
    <button class="ent-chip" type="button" data-topic="Royalty Family" data-creator="royaltyfamily" data-channel="UCGvq3TOhgxfCLAumH-RVeqg" aria-pressed="false">Royalty Family</button>
    <button class="ent-chip" type="button" data-topic="BriannaPlayz" data-creator="BriannaPlayz" data-channel="UCAtWPQw_rUROGGjEPSFboIA" aria-pressed="false">BriannaPlayz</button>
    <button class="ent-chip" type="button" data-topic="CookieSwirlC" data-creator="CookieSwirlC" data-channel="UCelMeixAOTs2OQAAi9wU8-g" aria-pressed="false">CookieSwirlC</button>
    <!-- More creators: Art and home DIY -->
    <button class="ent-chip" type="button" data-topic="Art for Kids Hub" data-creator="Art for Kids Hub" data-channel="UC5XMF3Inoi8R9nSI8ChOsdQ" aria-pressed="false">Art for Kids Hub</button>
    <button class="ent-chip" type="button" data-topic="Proko" data-creator="Proko" data-channel="UClM2LuQ1q5WEc23462tQzBg" aria-pressed="false">Proko</button>
    <button class="ent-chip" type="button" data-topic="Bob Ross" data-creator="Bob Ross" data-channel="UCj-4HEigYQqGabEy9wNwL1Q" aria-pressed="false">Bob Ross</button>
    <button class="ent-chip" type="button" data-topic="Dad, how do I?" data-creator="Dad, how do I?" data-channel="UCNepEAWZH0TBu7dkxIbluDw" aria-pressed="false">Dad, how do I?</button>
    <button class="ent-chip" type="button" data-topic="I Like To Make Stuff" data-creator="I Like To Make Stuff" data-channel="UC6x7GwJxuoABSosgVXDYtTw" aria-pressed="false">I Like To Make Stuff</button>
    <button class="ent-chip" type="button" data-topic="Blacktail Studio" data-creator="Blacktail Studio" data-channel="UC6I0KzAD7uFTL1qzxyunkvA" aria-pressed="false">Blacktail Studio</button>
    <button class="ent-chip" type="button" data-topic="Home RenoVision DIY" data-creator="Home RenoVision DIY" data-channel="UCnorhjQR4zJkT7AVNhu395Q" aria-pressed="false">Home RenoVision DIY</button>
    <!-- More creators (batch 2): Tech and phones -->
    <button class="ent-chip" type="button" data-topic="MrMobile" data-creator="MrMobile [Michael Fisher]" data-channel="UCSOpcUkE-is7u7c4AkLgqTw" aria-pressed="false">MrMobile</button>
    <button class="ent-chip" type="button" data-topic="JS Mastery" data-creator="JS Mastery" data-channel="UCmXmlB4-HJytD7wek0Uo97A" aria-pressed="false">JS Mastery</button>
    <button class="ent-chip" type="button" data-topic="ExplainingComputers" data-creator="ExplainingComputers" data-channel="UCbiGcwDWZjz05njNPrJU7jA" aria-pressed="false">ExplainingComputers</button>
    <button class="ent-chip" type="button" data-topic="Learn Linux TV" data-creator="Learn Linux TV" data-channel="UCxQKHvKbmSzGMvUrVtJYnUA" aria-pressed="false">Learn Linux TV</button>
    <button class="ent-chip" type="button" data-topic="Jeff Geerling" data-creator="Jeff Geerling" data-channel="UCR-DXc1voovS8nhAvccRZhg" aria-pressed="false">Jeff Geerling</button>
    <button class="ent-chip" type="button" data-topic="Dani" data-creator="Dani" data-channel="UCIabPXjvT5BVTxRDPCBBOOQ" aria-pressed="false">Dani</button>
    <button class="ent-chip" type="button" data-topic="freeCodeCamp.org" data-creator="freeCodeCamp.org" data-channel="UC8butISFwT-Wl7EV0hUK0BQ" aria-pressed="false">freeCodeCamp.org</button>
    <button class="ent-chip" type="button" data-topic="Programming with Mosh" data-creator="Programming with Mosh" data-channel="UCWv7vMbMWH4-V0ZXdmDpPBA" aria-pressed="false">Programming with Mosh</button>
    <button class="ent-chip" type="button" data-topic="Bro Code" data-creator="Bro Code" data-channel="UC4SVo0Ue36XCfOyb5Lh1viQ" aria-pressed="false">Bro Code</button>
    <button class="ent-chip" type="button" data-topic="John Hammond" data-creator="John Hammond" data-channel="UCVeW9qkBjo3zosnqUbG7CFw" aria-pressed="false">John Hammond</button>
    <button class="ent-chip" type="button" data-topic="Brackeys" data-creator="Brackeys" data-channel="UCYbK_tjZ2OrIZFBvU6CCMiA" aria-pressed="false">Brackeys</button>
    <button class="ent-chip" type="button" data-topic="The Coding Train" data-creator="The Coding Train" data-channel="UCvjgXvBlbQiydffZU7m1_aw" aria-pressed="false">The Coding Train</button>
    <button class="ent-chip" type="button" data-topic="Corey Schafer" data-creator="Corey Schafer" data-channel="UCCezIgC97PvUuR4_gbFUs5g" aria-pressed="false">Corey Schafer</button>
    <!-- More creators (batch 2): Science and learning -->
    <button class="ent-chip" type="button" data-topic="The Organic Chemistry Tutor" data-creator="The Organic Chemistry Tutor" data-channel="UCEWpbFLzoYGPfuWUMFPSaoA" aria-pressed="false">The Organic Chemistry Tutor</button>
    <button class="ent-chip" type="button" data-topic="Psych2Go" data-creator="Psych2Go" data-channel="UCkJEpR7JmS36tajD34Gp4VA" aria-pressed="false">Psych2Go</button>
    <button class="ent-chip" type="button" data-topic="Institute of Human Anatomy" data-creator="Institute of Human Anatomy" data-channel="UCgBg0aacyJnw4qUnb1FlfEQ" aria-pressed="false">Institute of Human Anatomy</button>
    <button class="ent-chip" type="button" data-topic="JCS - Criminal Psychology" data-creator="JCS - Criminal Psychology" data-channel="UCYwVxWpjeKFWwu8TML-Te9A" aria-pressed="false">JCS - Criminal Psychology</button>
    <button class="ent-chip" type="button" data-topic="Casual Geographic" data-creator="Casual Geographic" data-channel="UC5Yo88QF-chdugJbAnB2tUw" aria-pressed="false">Casual Geographic</button>
    <button class="ent-chip" type="button" data-topic="mathantics" data-creator="mathantics" data-channel="UCBuMwlP7kHkNxdPAqtFSJTw" aria-pressed="false">mathantics</button>
    <button class="ent-chip" type="button" data-topic="Philosophy Tube" data-creator="Philosophy Tube" data-channel="UC2PA-AKmVpU6NKCGtZq_rKQ" aria-pressed="false">Philosophy Tube</button>
    <button class="ent-chip" type="button" data-topic="Because Science" data-creator="Because Science" data-channel="UCvG04Y09q0HExnIjdgaqcDQ" aria-pressed="false">Because Science</button>
    <button class="ent-chip" type="button" data-topic="Mystery Science" data-creator="Mystery Science" data-channel="UCPRCRM3JKm3sw55lB_427qg" aria-pressed="false">Mystery Science</button>
    <button class="ent-chip" type="button" data-topic="Yorkshire Fossils" data-creator="Yorkshire Fossils" data-channel="UCKkx8fZ4a4bLdx-WLSDcBWA" aria-pressed="false">Yorkshire Fossils</button>
    <button class="ent-chip" type="button" data-topic="Sick Science!" data-creator="Sick Science!" data-channel="UCDom90xOqP4avehFjSJO6NA" aria-pressed="false">Sick Science!</button>
    <button class="ent-chip" type="button" data-topic="Practical Engineering" data-creator="Practical Engineering" data-channel="UCMOqf8ab-42UUQIdVoKwjlQ" aria-pressed="false">Practical Engineering</button>
    <button class="ent-chip" type="button" data-topic="The Engineering Mindset" data-creator="The Engineering Mindset" data-channel="UCk0fGHsCEzGig-rSzkfCjMw" aria-pressed="false">The Engineering Mindset</button>
    <button class="ent-chip" type="button" data-topic="Engineering Explained" data-creator="Engineering Explained" data-channel="UClqhvGmHcvWL9w3R48t9QXQ" aria-pressed="false">Engineering Explained</button>
    <button class="ent-chip" type="button" data-topic="Geography Now" data-creator="Geography Now" data-channel="UCmmPgObSUPw1HL2lq6H4ffA" aria-pressed="false">Geography Now</button>
    <button class="ent-chip" type="button" data-topic="Epic History" data-creator="Epic History" data-channel="UCvPXiKxH-eH9xq-80vpgmKQ" aria-pressed="false">Epic History</button>
    <button class="ent-chip" type="button" data-topic="LegalEagle" data-creator="LegalEagle" data-channel="UCpa-Zb0ZcQjTCPP1Dx_1M8Q" aria-pressed="false">LegalEagle</button>
    <button class="ent-chip" type="button" data-topic="Law By Mike" data-creator="Law By Mike" data-channel="UCKmmERguliWTynG9OIoDhDw" aria-pressed="false">Law By Mike</button>
    <button class="ent-chip" type="button" data-topic="History Hit" data-creator="History Hit" data-channel="UCZwU2G-KVl-P-O-B35chZOQ" aria-pressed="false">History Hit</button>
    <button class="ent-chip" type="button" data-topic="Butterfly Spanish" data-creator="Butterfly Spanish" data-channel="UC9yudInUYzMh9H4gJs4DrHg" aria-pressed="false">Butterfly Spanish</button>
    <button class="ent-chip" type="button" data-topic="fayefilms" data-creator="fayefilms" data-channel="UCsJfDna-9xsG-NmM0kwgEkg" aria-pressed="false">fayefilms</button>
    <button class="ent-chip" type="button" data-topic="Kazu Languages" data-creator="Kazu Languages" data-channel="UCQlOfsmvWrWDHdopzmoxi2A" aria-pressed="false">Kazu Languages</button>
    <button class="ent-chip" type="button" data-topic="History Time" data-creator="History Time" data-channel="UCN9v4QG3AQEP3zuRvVs2dAg" aria-pressed="false">History Time</button>
    <button class="ent-chip" type="button" data-topic="Geography By Geoff" data-creator="Geography By Geoff" data-channel="UC7-Z34pbJ0ZAOJRmUCEz0Cg" aria-pressed="false">Geography By Geoff</button>
    <button class="ent-chip" type="button" data-topic="ElectroBOOM" data-creator="ElectroBOOM" data-channel="UCJ0-OtVpF0wOKEqT2Z1HEtA" aria-pressed="false">ElectroBOOM</button>
    <button class="ent-chip" type="button" data-topic="English with Lucy" data-creator="English with Lucy" data-channel="UCz4tgANd4yy8Oe0iXCdSWfA" aria-pressed="false">English with Lucy</button>
    <button class="ent-chip" type="button" data-topic="Learn English With TV Series" data-creator="Learn English With TV Series" data-channel="UCKgpamMlm872zkGDcBJHYDg" aria-pressed="false">Learn English With TV Series</button>
    <button class="ent-chip" type="button" data-topic="Learn English with Bob the Canadian" data-creator="Learn English with Bob the Canadian" data-channel="UCZJJTxA36ZPNTJ1WFIByaeA" aria-pressed="false">Learn English with Bob the Canadian</button>
    <button class="ent-chip" type="button" data-topic="Not Just Bikes" data-creator="Not Just Bikes" data-channel="UC0intLFzLaudFG-xAvUEO-A" aria-pressed="false">Not Just Bikes</button>
    <button class="ent-chip" type="button" data-topic="Sam Webster" data-creator="Sam Webster" data-channel="UCMRHZcgwdSE_9wbwcP8aRJw" aria-pressed="false">Sam Webster</button>
    <button class="ent-chip" type="button" data-topic="Doctor Eye Health" data-creator="Doctor Eye Health" data-channel="UCSs2CvlyOKLYY4SbfehnKNQ" aria-pressed="false">Doctor Eye Health</button>
    <!-- More creators (batch 2): Building, making and engineering -->
    <button class="ent-chip" type="button" data-topic="Devon Rodriguez" data-creator="Devon Rodriguez" data-channel="UCO-KlzrUGhZACLpcBWfQ-2g" aria-pressed="false">Devon Rodriguez</button>
    <button class="ent-chip" type="button" data-topic="Jazza" data-creator="Jazza" data-channel="UCHu2KNu6TtJ0p4hpSW7Yv7Q" aria-pressed="false">Jazza</button>
    <button class="ent-chip" type="button" data-topic="Cartooning Club How to Draw" data-creator="Cartooning Club How to Draw" data-channel="UC-biucJWhM8HwjsQ96uoIUw" aria-pressed="false">Cartooning Club How to Draw</button>
    <button class="ent-chip" type="button" data-topic="Draw So Cute" data-creator="Draw So Cute" data-channel="UC3dEvA1is6-0_yuei9iCdEw" aria-pressed="false">Draw So Cute</button>
    <button class="ent-chip" type="button" data-topic="Epic Gardening" data-creator="Epic Gardening" data-channel="UCSbyncU597LMwb3HhnAI_4w" aria-pressed="false">Epic Gardening</button>
    <button class="ent-chip" type="button" data-topic="Alec Steele" data-creator="Alec Steele" data-channel="UCWizIdwZdmr43zfxlCktmNw" aria-pressed="false">Alec Steele</button>
    <button class="ent-chip" type="button" data-topic="markcrilley" data-creator="markcrilley" data-channel="UCno-YPZ8BiLrN0Wbl8qICFA" aria-pressed="false">markcrilley</button>
    <button class="ent-chip" type="button" data-topic="DrawingWiffWaffles" data-creator="DrawingWiffWaffles" data-channel="UCBARESDB1dvUXUHZwIVHUdw" aria-pressed="false">DrawingWiffWaffles</button>
    <button class="ent-chip" type="button" data-topic="LavenderTowne" data-creator="LavenderTowne" data-channel="UCD4XIm3ZFhT72WjqhIXMN9w" aria-pressed="false">LavenderTowne</button>
    <button class="ent-chip" type="button" data-topic="Origami with Jo Nakashima" data-creator="Origami with Jo Nakashima" data-channel="UC3ICcukYYeSn26KlCRnhOhA" aria-pressed="false">Origami with Jo Nakashima</button>
    <button class="ent-chip" type="button" data-topic="SamDoesArts" data-creator="SamDoesArts" data-channel="UCNNOvB507MRfny7Jcv8MmOw" aria-pressed="false">SamDoesArts</button>
    <button class="ent-chip" type="button" data-topic="Marc Brunet" data-creator="Marc Brunet" data-channel="UCKtu_JtQCY0yryIy6zK4ZCg" aria-pressed="false">Marc Brunet</button>
    <button class="ent-chip" type="button" data-topic="Garden Answer" data-creator="Garden Answer" data-channel="UC_kg1A_YPAa66hZWq7VPg7Q" aria-pressed="false">Garden Answer</button>
    <button class="ent-chip" type="button" data-topic="The Gardening Channel With James Prigioni" data-creator="The Gardening Channel With James Prigioni" data-channel="UC9V_-gqJsZNOy4v_HqbRz3w" aria-pressed="false">The Gardening Channel With James Prigioni</button>
    <button class="ent-chip" type="button" data-topic="Foureyes Furniture" data-creator="Foureyes Furniture" data-channel="UC1V-DYqsaj764uBis9-UDug" aria-pressed="false">Foureyes Furniture</button>
    <button class="ent-chip" type="button" data-topic="I Like Woodworking" data-creator="I Like Woodworking" data-channel="UCf4FdWfGUnV_kwIzOZY1rzQ" aria-pressed="false">I Like Woodworking</button>
    <button class="ent-chip" type="button" data-topic="Bourbon Moth Woodworking" data-creator="Bourbon Moth Woodworking" data-channel="UCQ_bmgSrYsQS0LboA_tZpEw" aria-pressed="false">Bourbon Moth Woodworking</button>
    <button class="ent-chip" type="button" data-topic="Art with Flo" data-creator="Art with Flo" data-channel="UCVJ5hHQMXBiRwNv394EOj_w" aria-pressed="false">Art with Flo</button>
    <button class="ent-chip" type="button" data-topic="ColorByFeliks" data-creator="ColorByFeliks" data-channel="UCPRuDp5qn2_Q41sE-bfP4uA" aria-pressed="false">ColorByFeliks</button>
    <button class="ent-chip" type="button" data-topic="The Honest Carpenter" data-creator="The Honest Carpenter" data-channel="UCDLxnaDQzo8YolFqsBAHVLQ" aria-pressed="false">The Honest Carpenter</button>
    <button class="ent-chip" type="button" data-topic="Next Level Gardening" data-creator="Next Level Gardening" data-channel="UCcJceGUaevGlP7s2xzL9akA" aria-pressed="false">Next Level Gardening</button>
    <button class="ent-chip" type="button" data-topic="The Home Improvements Channel UK" data-creator="The Home Improvements Channel UK" data-channel="UC31fP0RBm2CgkDWvyRyXvVA" aria-pressed="false">The Home Improvements Channel UK</button>
    <button class="ent-chip" type="button" data-topic="Paul Sellers" data-creator="Paul Sellers" data-channel="UCc3EpWncNq5QL0QhwUNQb7w" aria-pressed="false">Paul Sellers</button>
    <!-- More creators (batch 2): Entertainment, comedy and animation -->
    <button class="ent-chip" type="button" data-topic="Gabriel Iglesias" data-creator="Gabriel Iglesias" data-channel="UCUxc0iEpV8wZV4WLOui0RwQ" aria-pressed="false">Gabriel Iglesias</button>
    <button class="ent-chip" type="button" data-topic="Dry Bar Comedy" data-creator="Dry Bar Comedy" data-channel="UCvlVuntLjdURVD3b3Hx7kxw" aria-pressed="false">Dry Bar Comedy</button>
    <button class="ent-chip" type="button" data-topic="Josh Johnson" data-creator="Josh Johnson" data-channel="UCLuYADJ6hESLHX87JnsGbjA" aria-pressed="false">Josh Johnson</button>
    <button class="ent-chip" type="button" data-topic="Don&#x27;t Tell Comedy" data-creator="Don&#x27;t Tell Comedy" data-channel="UC7MgijK9WL_EqCo1juUERwg" aria-pressed="false">Don&#x27;t Tell Comedy</button>
    <button class="ent-chip" type="button" data-topic="Improv Everywhere" data-creator="Improv Everywhere" data-channel="UCTrtA2LyW7gie0o8hY4efXw" aria-pressed="false">Improv Everywhere</button>
    <button class="ent-chip" type="button" data-topic="Taylor Tomlinson" data-creator="Taylor Tomlinson" data-channel="UCYIEv9W7RmdpvFkHX7IEmyg" aria-pressed="false">Taylor Tomlinson</button>
    <button class="ent-chip" type="button" data-topic="Jessica Kirson" data-creator="Jessica Kirson" data-channel="UC7GkPVpg45VICZ2mRMCgZyw" aria-pressed="false">Jessica Kirson</button>
    <button class="ent-chip" type="button" data-topic="Max Amini" data-creator="Max Amini" data-channel="UCQTmZczX5kGRgaPIgpy6CyQ" aria-pressed="false">Max Amini</button>
    <button class="ent-chip" type="button" data-topic="Shoot From The Hip" data-creator="Shoot From The Hip" data-channel="UC3JVlyuEqD9B7VaQp7FSkIQ" aria-pressed="false">Shoot From The Hip</button>
    <button class="ent-chip" type="button" data-topic="Dan Rhodes" data-creator="Dan Rhodes" data-channel="UC6D1L2vxEAg_Vi0JSxMBDgA" aria-pressed="false">Dan Rhodes</button>
    <button class="ent-chip" type="button" data-topic="The Film Theorists" data-creator="The Film Theorists" data-channel="UC3sznuotAs2ohg_U__Jzj_Q" aria-pressed="false">The Film Theorists</button>
    <button class="ent-chip" type="button" data-topic="CinemaSins" data-creator="CinemaSins" data-channel="UCYUQQgogVeQY8cMQamhHJcg" aria-pressed="false">CinemaSins</button>
    <button class="ent-chip" type="button" data-topic="CGMeetup" data-creator="CGMeetup" data-channel="UCrSvhrtUgpZT3EU0x1Zoy-w" aria-pressed="false">CGMeetup</button>
    <button class="ent-chip" type="button" data-topic="Kevin Parry" data-creator="Kevin Parry" data-channel="UCzgkpehSWuFTQx9E8NkBqzw" aria-pressed="false">Kevin Parry</button>
    <button class="ent-chip" type="button" data-topic="Jeremy Jahns" data-creator="Jeremy Jahns" data-channel="UC7v3-2K1N84V67IF-WTRG-Q" aria-pressed="false">Jeremy Jahns</button>
    <button class="ent-chip" type="button" data-topic="Jason Maher" data-creator="Jason Maher" data-channel="UCPN6irtK3KIT2xUdQYQmh5Q" aria-pressed="false">Jason Maher</button>
    <button class="ent-chip" type="button" data-topic="Cinema Therapy" data-creator="Cinema Therapy" data-channel="UCCYX4s1DCn51Hpf1peHS30Q" aria-pressed="false">Cinema Therapy</button>
    <button class="ent-chip" type="button" data-topic="Thomas Flight" data-creator="Thomas Flight" data-channel="UCUyvQV2JsICeLZP4c_h40kA" aria-pressed="false">Thomas Flight</button>
    <button class="ent-chip" type="button" data-topic="GrandLineReview" data-creator="GrandLineReview" data-channel="UC2msEzmNU3Um7KF2EnXJBFA" aria-pressed="false">GrandLineReview</button>
    <button class="ent-chip" type="button" data-topic="Scamboli Reviews" data-creator="Scamboli Reviews" data-channel="UCt_oFAUph4_8P3N_Xs-FGHg" aria-pressed="false">Scamboli Reviews</button>
    <button class="ent-chip" type="button" data-topic="Oscar Owen Magic" data-creator="Oscar Owen Magic" data-channel="UCeeHYKSxJPk0Hv2v-LLTdmg" aria-pressed="false">Oscar Owen Magic</button>
    <button class="ent-chip" type="button" data-topic="52Kards" data-creator="52Kards" data-channel="UCIuScmttXWzLoXqs8kU3vWA" aria-pressed="false">52Kards</button>
    <button class="ent-chip" type="button" data-topic="EvanEraTV" data-creator="EvanEraTV" data-channel="UCWZZowzfDwihJ8VbQ3H8ivw" aria-pressed="false">EvanEraTV</button>
    <button class="ent-chip" type="button" data-topic="Element Animation" data-creator="Element Animation" data-channel="UC0AE_22J0kAo30yjasaeFqw" aria-pressed="false">Element Animation</button>
    <button class="ent-chip" type="button" data-topic="Kotte Animation" data-creator="Kotte Animation" data-channel="UCahRghBkidF24RvCXLL4ezA" aria-pressed="false">Kotte Animation</button>
    <button class="ent-chip" type="button" data-topic="The Take" data-creator="The Take" data-channel="UCVjsbqKtxkLt7bal4NWRjJQ" aria-pressed="false">The Take</button>
    <button class="ent-chip" type="button" data-topic="Comics Explained" data-creator="Comics Explained" data-channel="UCKxQmKgrkUv4S7P5w0pLayw" aria-pressed="false">Comics Explained</button>
    <button class="ent-chip" type="button" data-topic="Dropout" data-creator="Dropout" data-channel="UCPDXXXJj9nax0fr0Wfc048g" aria-pressed="false">Dropout</button>
    <button class="ent-chip" type="button" data-topic="CboysTV" data-creator="CboysTV" data-channel="UCBNnILlexKYtJu-EGUvq_iA" aria-pressed="false">CboysTV</button>
    <button class="ent-chip" type="button" data-topic="Ireland Boys Productions" data-creator="Ireland Boys Productions" data-channel="UCxgDfpB3rBRPozm3zzaRXTQ" aria-pressed="false">Ireland Boys Productions</button>
    <button class="ent-chip" type="button" data-topic="Homeys" data-creator="Homeys" data-channel="UC-sCOiRQ_QyZK8XsSyiNCDw" aria-pressed="false">Homeys</button>
    <button class="ent-chip" type="button" data-topic="4WD 24-7" data-creator="4WD 24-7" data-channel="UCs-vWZu3t2ky3oImX83S_2Q" aria-pressed="false">4WD 24-7</button>
    <button class="ent-chip" type="button" data-topic="KidTimeStoryTime" data-creator="KidTimeStoryTime" data-channel="UCEPsNDUhUm-7yZhUjQQNqwQ" aria-pressed="false">KidTimeStoryTime</button>
    <button class="ent-chip" type="button" data-topic="Chickie Story Time" data-creator="Chickie Story Time" data-channel="UCRZDBPl0rVHgZcDEb3jUlzw" aria-pressed="false">Chickie Story Time</button>
    <button class="ent-chip" type="button" data-topic="Bailey Sarian" data-creator="Bailey Sarian" data-channel="UCtNdVINwfYFTQEEZgMiQ8FA" aria-pressed="false">Bailey Sarian</button>
    <button class="ent-chip" type="button" data-topic="creative explained" data-creator="creative explained" data-channel="UC1gUkqb3oV__jVRY53lpZrg" aria-pressed="false">creative explained</button>
    <button class="ent-chip" type="button" data-topic="Let Me Explain Studios" data-creator="Let Me Explain Studios" data-channel="UCu6v4AdYxVH5fhfq9mi5llA" aria-pressed="false">Let Me Explain Studios</button>
    <button class="ent-chip" type="button" data-topic="Casually Explained" data-creator="Casually Explained" data-channel="UCr3cBLTYmIK9kY0F_OdFWFQ" aria-pressed="false">Casually Explained</button>
    <button class="ent-chip" type="button" data-topic="PJ Explained" data-creator="PJ Explained" data-channel="UCWkHlUiYLeRSIMP8yM7rxxg" aria-pressed="false">PJ Explained</button>
    <button class="ent-chip" type="button" data-topic="SCP Explained - Story &amp; Animation" data-creator="SCP Explained - Story &amp; Animation" data-channel="UC8JfkMtNAp44vmzdtnL4wow" aria-pressed="false">SCP Explained - Story &amp; Animation</button>
    <button class="ent-chip" type="button" data-topic="Great Art Explained" data-creator="Great Art Explained" data-channel="UCePDFpCr78_qmVtpoB1Axaw" aria-pressed="false">Great Art Explained</button>
    <button class="ent-chip" type="button" data-topic="Mythology &amp; Fiction Explained" data-creator="Mythology &amp; Fiction Explained" data-channel="UCH4Bz5Swatl5iHSuCT_Hlxg" aria-pressed="false">Mythology &amp; Fiction Explained</button>
    <button class="ent-chip" type="button" data-topic="Lindsay Ellis" data-creator="Lindsay Ellis" data-channel="UCG1h-Wqjtwz7uUANw6gazRw" aria-pressed="false">Lindsay Ellis</button>
    <button class="ent-chip" type="button" data-topic="F.D Signifier" data-creator="F.D Signifier" data-channel="UCgi2u-lGY-2i2ubLsUr6FbQ" aria-pressed="false">F.D Signifier</button>
    <button class="ent-chip" type="button" data-topic="Danielle Kirsty" data-creator="Danielle Kirsty" data-channel="UC7QBeubzVIOqFjUjd_gNEBQ" aria-pressed="false">Danielle Kirsty</button>
    <button class="ent-chip" type="button" data-topic="Salem Tovar" data-creator="Salem Tovar" data-channel="UCA6EOsjlr2CpUX3IOGkg8VQ" aria-pressed="false">Salem Tovar</button>
    <!-- More creators (batch 2): Gaming and streaming -->
    <button class="ent-chip" type="button" data-topic="Tfue" data-creator="Tfue" data-channel="UC9lSZSYpDDE18hoFA7YlBpw" aria-pressed="false">Tfue</button>
    <button class="ent-chip" type="button" data-topic="Glitch" data-creator="Glitch" data-channel="UCicx_4RfqfiM07AXLv09Hww" aria-pressed="false">Glitch</button>
    <button class="ent-chip" type="button" data-topic="Foltyn" data-creator="Foltyn" data-channel="UCRkuUgtDAL4XSU5jB40J_wA" aria-pressed="false">Foltyn</button>
    <button class="ent-chip" type="button" data-topic="MoreSidemen" data-creator="MoreSidemen" data-channel="UCh5mLn90vUaB1PbRRx_AiaA" aria-pressed="false">MoreSidemen</button>
    <button class="ent-chip" type="button" data-topic="Smosh Games" data-creator="Smosh Games" data-channel="UCJ2ZDzMRgSrxmwphstrm8Ww" aria-pressed="false">Smosh Games</button>
    <button class="ent-chip" type="button" data-topic="SoupTimmy" data-creator="SoupTimmy" data-channel="UCpp1GoykvTBuPiZt3FiFHjg" aria-pressed="false">SoupTimmy</button>
    <button class="ent-chip" type="button" data-topic="xNestorio" data-creator="xNestorio" data-channel="UCEuN0IauvXNTn6KhP9AVJVw" aria-pressed="false">xNestorio</button>
    <button class="ent-chip" type="button" data-topic="Let&#x27;s Game It Out" data-creator="Let&#x27;s Game It Out" data-channel="UCto7D1L-MiRoOziCXK9uT5Q" aria-pressed="false">Let&#x27;s Game It Out</button>
    <button class="ent-chip" type="button" data-topic="Poke" data-creator="Poke" data-channel="UC8qNcrcCOpYIsWWwkX9mDGQ" aria-pressed="false">Poke</button>
    <button class="ent-chip" type="button" data-topic="FusionZGamer" data-creator="FusionZGamer" data-channel="UC5enhS5tdXhHNbj8s_kdBUw" aria-pressed="false">FusionZGamer</button>
    <button class="ent-chip" type="button" data-topic="Carvs" data-creator="Carvs" data-channel="UCOVTTjN8BndrmcamYQ8MWxg" aria-pressed="false">Carvs</button>
    <button class="ent-chip" type="button" data-topic="GMHikaru" data-creator="GMHikaru" data-channel="UCweCc7bSMX5J4jEH7HFImng" aria-pressed="false">GMHikaru</button>
    <button class="ent-chip" type="button" data-topic="EazySpeezy" data-creator="EazySpeezy" data-channel="UCQSEAbOs6vsJfy7WN7iYaGQ" aria-pressed="false">EazySpeezy</button>
    <button class="ent-chip" type="button" data-topic="Treyten" data-creator="Treyten" data-channel="UCk9xNdmgY8im4RDCops9YYw" aria-pressed="false">Treyten</button>
    <button class="ent-chip" type="button" data-topic="Laughability" data-creator="Laughability" data-channel="UCn4RkjqDN4UE0Uy3y1-K6_w" aria-pressed="false">Laughability</button>
    <button class="ent-chip" type="button" data-topic="Real Civil Engineer" data-creator="Real Civil Engineer" data-channel="UCeP4Yv3s4RvS0-6d9OInRMw" aria-pressed="false">Real Civil Engineer</button>
    <button class="ent-chip" type="button" data-topic="TenZ" data-creator="TenZ" data-channel="UCckPYr9b_iVucz8ID1Q67sw" aria-pressed="false">TenZ</button>
    <button class="ent-chip" type="button" data-topic="DarkViperAU" data-creator="DarkViperAU" data-channel="UCV6mNrW8CrmWtcxWfQXy11g" aria-pressed="false">DarkViperAU</button>
    <button class="ent-chip" type="button" data-topic="SuperHorrorBro" data-creator="SuperHorrorBro" data-channel="UChL4WU9YLlxXXNSwlzM1-7g" aria-pressed="false">SuperHorrorBro</button>
    <button class="ent-chip" type="button" data-topic="Neebs Gaming" data-creator="Neebs Gaming" data-channel="UCiufyZv8iRPTafTw0D4CvnQ" aria-pressed="false">Neebs Gaming</button>
    <button class="ent-chip" type="button" data-topic="theScore esports" data-creator="theScore esports" data-channel="UCSCoziKHqjqbox3Fv3Pb4BA" aria-pressed="false">theScore esports</button>
    <button class="ent-chip" type="button" data-topic="Summoning Salt" data-creator="Summoning Salt" data-channel="UCtUbO6rBht0daVIOGML3c8w" aria-pressed="false">Summoning Salt</button>
    <button class="ent-chip" type="button" data-topic="Midmysticx" data-creator="Midmysticx" data-channel="UCqIAKkICjXadQ8ugo2Wm3Kw" aria-pressed="false">Midmysticx</button>
    <button class="ent-chip" type="button" data-topic="POiiSED" data-creator="POiiSED" data-channel="UCoUddkWzlmw1cExDMphmFkg" aria-pressed="false">POiiSED</button>
    <button class="ent-chip" type="button" data-topic="iplusd VR" data-creator="iplusd VR" data-channel="UCNdtVmqxTbuxDCcc_KPKYjQ" aria-pressed="false">iplusd VR</button>
    <button class="ent-chip" type="button" data-topic="RkReddy" data-creator="RkReddy" data-channel="UCurtk6gwUZPnccBndhFPNMQ" aria-pressed="false">RkReddy</button>
    <button class="ent-chip" type="button" data-topic="Legends of Avantris" data-creator="Legends of Avantris" data-channel="UCiER8p540j2SosO7OX7E0VA" aria-pressed="false">Legends of Avantris</button>
    <button class="ent-chip" type="button" data-topic="Chica" data-creator="Chica" data-channel="UCKfFviyQkZMTOIJpxfbESUg" aria-pressed="false">Chica</button>
    <!-- More creators (batch 2): Sports and food challenges -->
    <button class="ent-chip" type="button" data-topic="Nick DiGiovanni" data-creator="Nick DiGiovanni" data-channel="UCMyOj6fhvKFMjxUCp3b_3gA" aria-pressed="false">Nick DiGiovanni</button>
    <button class="ent-chip" type="button" data-topic="Amaury Guichon" data-creator="Amaury Guichon" data-channel="UC0fvGpDXi7sV2hbgD-O47yw" aria-pressed="false">Amaury Guichon</button>
    <button class="ent-chip" type="button" data-topic="chefkoudy" data-creator="chefkoudy" data-channel="UCDQ2HViwQh37NhOENDRsWKw" aria-pressed="false">chefkoudy</button>
    <button class="ent-chip" type="button" data-topic="Best Ever Food Review Show" data-creator="Best Ever Food Review Show" data-channel="UCcAd5Np7fO8SeejB1FVKcYw" aria-pressed="false">Best Ever Food Review Show</button>
    <button class="ent-chip" type="button" data-topic="Sideserf Cake Studio" data-creator="Sideserf Cake Studio" data-channel="UChKQYI9z5rO_sdNjhwyyjSg" aria-pressed="false">Sideserf Cake Studio</button>
    <button class="ent-chip" type="button" data-topic="The Icing Artist" data-creator="The Icing Artist" data-channel="UC500_29hTGKAj6GBmSoMiBw" aria-pressed="false">The Icing Artist</button>
    <button class="ent-chip" type="button" data-topic="How To Cake It" data-creator="How To Cake It" data-channel="UCvM1hVcRJmVWDtATYarC0KA" aria-pressed="false">How To Cake It</button>
    <button class="ent-chip" type="button" data-topic="Cowboy Kent Rollins" data-creator="Cowboy Kent Rollins" data-channel="UClrMJRlvoyoWsVlB-7c61PQ" aria-pressed="false">Cowboy Kent Rollins</button>
    <button class="ent-chip" type="button" data-topic="TheReportOfTheWeek" data-creator="TheReportOfTheWeek" data-channel="UCeR0n8d3ShTn_yrMhpwyE1Q" aria-pressed="false">TheReportOfTheWeek</button>
    <button class="ent-chip" type="button" data-topic="BBQ Pit Boys" data-creator="BBQ Pit Boys" data-channel="UCjrL1ugI6xGqQ7VEyV6aRAg" aria-pressed="false">BBQ Pit Boys</button>
    <button class="ent-chip" type="button" data-topic="Souped Up Recipes" data-creator="Souped Up Recipes" data-channel="UC3HjB3X8jeENm46HCkI0Inw" aria-pressed="false">Souped Up Recipes</button>
    <button class="ent-chip" type="button" data-topic="Gaz Oakley" data-creator="Gaz Oakley" data-channel="UCF-ACPYNN0oXD4ihS5mbbmw" aria-pressed="false">Gaz Oakley</button>
    <button class="ent-chip" type="button" data-topic="fromscratchbaker" data-creator="fromscratchbaker" data-channel="UCempXys9JzA6dZuv5eW_gkg" aria-pressed="false">fromscratchbaker</button>
    <button class="ent-chip" type="button" data-topic="Star Freestyle" data-creator="Star Freestyle" data-channel="UCwwgI0AzG5Y2lU-C8LiKP2A" aria-pressed="false">Star Freestyle</button>
    <button class="ent-chip" type="button" data-topic="javifreestyle" data-creator="javifreestyle" data-channel="UCDH0QdbNAODoidTx502EDtg" aria-pressed="false">javifreestyle</button>
    <button class="ent-chip" type="button" data-topic="Parkour Jay" data-creator="Parkour Jay" data-channel="UCUfSL117ACx3a23Urysd7nw" aria-pressed="false">Parkour Jay</button>
    <button class="ent-chip" type="button" data-topic="Elizabeth Swims" data-creator="Elizabeth Swims" data-channel="UCGN_T2pzp_3rMBKvkfxEPxQ" aria-pressed="false">Elizabeth Swims</button>
    <button class="ent-chip" type="button" data-topic="Grant Horvat Golf" data-creator="Grant Horvat Golf" data-channel="UCgUueMmSpcl-aCTt5CuCKQw" aria-pressed="false">Grant Horvat Golf</button>
    <button class="ent-chip" type="button" data-topic="Adam Bobrow" data-creator="Adam Bobrow" data-channel="UCxccMOwsnVQEqmOU94MZi7g" aria-pressed="false">Adam Bobrow</button>
    <button class="ent-chip" type="button" data-topic="Get Handles Basketball" data-creator="Get Handles Basketball" data-channel="UC5dQbtRQ0Wjux7JKtDjFJTw" aria-pressed="false">Get Handles Basketball</button>
    <button class="ent-chip" type="button" data-topic="The Baseball Bat Bros" data-creator="The Baseball Bat Bros" data-channel="UCUC_sJGtV-oKdTw1s3oazwQ" aria-pressed="false">The Baseball Bat Bros</button>
    <button class="ent-chip" type="button" data-topic="Ian Hietala" data-creator="Ian Hietala" data-channel="UC_bpH3zWmOwOg_kAjemBfoA" aria-pressed="false">Ian Hietala</button>
    <button class="ent-chip" type="button" data-topic="Skills N&#x27; Talents" data-creator="Skills N&#x27; Talents (swimming)" data-channel="UC8wwEsUeTG9cpzvWT5Dsdqw" aria-pressed="false">Skills N&#x27; Talents</button>
    <button class="ent-chip" type="button" data-topic="That&#x27;s why MMA!" data-creator="That&#x27;s why MMA!" data-channel="UC3MKthObYINWXgPuNbjpsmQ" aria-pressed="false">That&#x27;s why MMA!</button>
    <button class="ent-chip" type="button" data-topic="v7skills" data-creator="v7skills" data-channel="UCAhmzTwC-8xoxL8-czI9pgw" aria-pressed="false">v7skills</button>
    <button class="ent-chip" type="button" data-topic="Titans Volleyball" data-creator="Titans Volleyball" data-channel="UC9JRoxMP1Pu4-JthpKXAOjA" aria-pressed="false">Titans Volleyball</button>
    <!-- More creators (batch 2): Travel -->
    <button class="ent-chip" type="button" data-topic="DALLMYD" data-creator="DALLMYD" data-channel="UCI4fHQkguBNW3SwTqmehzjw" aria-pressed="false">DALLMYD</button>
    <button class="ent-chip" type="button" data-topic="Dale Philip" data-creator="Dale Philip" data-channel="UCKygRpISlqs5TufcT3JtRng" aria-pressed="false">Dale Philip</button>
    <button class="ent-chip" type="button" data-topic="Simon Wilson" data-creator="Simon Wilson" data-channel="UCQCrKxBj5Id79syQEsY2Qxg" aria-pressed="false">Simon Wilson</button>
    <button class="ent-chip" type="button" data-topic="Rick Steves&#x27; Europe" data-creator="Rick Steves&#x27; Europe" data-channel="UCchgIh8Tc4sTmBfnMQ5pDdg" aria-pressed="false">Rick Steves&#x27; Europe</button>
    <button class="ent-chip" type="button" data-topic="TPMvids" data-creator="TPMvids" data-channel="UCMddDi4iCT8Rz8L0JL-bH7Q" aria-pressed="false">TPMvids</button>
    <button class="ent-chip" type="button" data-topic="JoJo&#x27;s World" data-creator="JoJo&#x27;s World" data-channel="UCkUZ2zbi-NvTM2fLKC8xeEA" aria-pressed="false">JoJo&#x27;s World</button>
    <button class="ent-chip" type="button" data-topic="Trent The Traveler" data-creator="Trent The Traveler" data-channel="UCLGOiIudM7bGHXM652Pat7w" aria-pressed="false">Trent The Traveler</button>
    <button class="ent-chip" type="button" data-topic="Nikki Delventhal" data-creator="Nikki Delventhal" data-channel="UC0Xuyhv0xzZVYqkd_2oEh9A" aria-pressed="false">Nikki Delventhal</button>
    <button class="ent-chip" type="button" data-topic="Travel with Luke Damant" data-creator="Travel with Luke Damant" data-channel="UCWm__g4cPmX-umorqM8VfWw" aria-pressed="false">Travel with Luke Damant</button>
    <button class="ent-chip" type="button" data-topic="The Coaster Scoop" data-creator="The Coaster Scoop" data-channel="UCkG0AoxB737SJBts60NHGTA" aria-pressed="false">The Coaster Scoop</button>
    <button class="ent-chip" type="button" data-topic="Sam Pilgrim" data-creator="Sam Pilgrim" data-channel="UC-WMwOzgFdvvGVLB1EZ-n-w" aria-pressed="false">Sam Pilgrim</button>
    <button class="ent-chip" type="button" data-topic="OlaBMX" data-creator="OlaBMX" data-channel="UCoG5VuowRwSJHGD-HBl4l6w" aria-pressed="false">OlaBMX</button>
    <button class="ent-chip" type="button" data-topic="Billy Perry" data-creator="Billy Perry" data-channel="UCWhMeA7TdkaClRf2jlkcBgg" aria-pressed="false">Billy Perry</button>
    <button class="ent-chip" type="button" data-topic="The Deegans" data-creator="The Deegans" data-channel="UCYkwcqwLUXZu3aJ7VO5VONg" aria-pressed="false">The Deegans</button>
    <button class="ent-chip" type="button" data-topic="Ryan Purvis" data-creator="Ryan Purvis" data-channel="UCxuSSoI7CwHqCnP1h5cJXDw" aria-pressed="false">Ryan Purvis</button>
    <button class="ent-chip" type="button" data-topic="Matt Jones" data-creator="Matt Jones" data-channel="UCXEuQ_O6BUWwhVhcMyXNHgg" aria-pressed="false">Matt Jones</button>
    <button class="ent-chip" type="button" data-topic="Mark Matthews" data-creator="Mark Matthews" data-channel="UCExjRfRiJNyYaQ1UIK3yzLQ" aria-pressed="false">Mark Matthews</button>
    <button class="ent-chip" type="button" data-topic="Adam Ondra" data-creator="Adam Ondra" data-channel="UC8eNyF9eYwgr_K-Nl4gSHWw" aria-pressed="false">Adam Ondra</button>
    <!-- More creators (batch 2): Cars and transport -->
    <button class="ent-chip" type="button" data-topic="Forrest&#x27;s Auto Reviews" data-creator="Forrest&#x27;s Auto Reviews" data-channel="UCJla13cU_l6Itg8yEtOiAqQ" aria-pressed="false">Forrest&#x27;s Auto Reviews</button>
    <button class="ent-chip" type="button" data-topic="Mentour Pilot" data-creator="Mentour Pilot" data-channel="UCwpHKudUkP5tNgmMdexB3ow" aria-pressed="false">Mentour Pilot</button>
    <button class="ent-chip" type="button" data-topic="74 Gear" data-creator="74 Gear" data-channel="UCovVc-qqwYp8oqwO3Sdzx7w" aria-pressed="false">74 Gear</button>
    <button class="ent-chip" type="button" data-topic="PeterSripol" data-creator="PeterSripol" data-channel="UC7yF9tV4xWEMZkel7q8La_w" aria-pressed="false">PeterSripol</button>
    <button class="ent-chip" type="button" data-topic="FliteTest" data-creator="FliteTest" data-channel="UC9zTuyWffK9ckEz1216noAw" aria-pressed="false">FliteTest</button>
    <button class="ent-chip" type="button" data-topic="Ramy RC" data-creator="Ramy RC" data-channel="UCaLqj-d_p8iuUfda5398igA" aria-pressed="false">Ramy RC</button>
    <button class="ent-chip" type="button" data-topic="CoasterFan2105" data-creator="CoasterFan2105" data-channel="UCXOPfBqPphU15a6mpW7hwVw" aria-pressed="false">CoasterFan2105</button>
    <button class="ent-chip" type="button" data-topic="Jay Kujan" data-creator="Jay Kujan" data-channel="UC2s2wY09ZeSqc_w3R89KEnQ" aria-pressed="false">Jay Kujan</button>
    <!-- More creators (batch 2): Fitness -->
    <button class="ent-chip" type="button" data-topic="Chloe Ting" data-creator="Chloe Ting" data-channel="UCCgLoMYIyP0U56dEhEL1wXQ" aria-pressed="false">Chloe Ting</button>
    <button class="ent-chip" type="button" data-topic="Pamela Reif" data-creator="Pamela Reif" data-channel="UChVRfsT_ASBZk10o0An7Ucg" aria-pressed="false">Pamela Reif</button>
    <button class="ent-chip" type="button" data-topic="growwithjo" data-creator="growwithjo" data-channel="UCZUUZFex6AaIU4QTopFudYA" aria-pressed="false">growwithjo</button>
    <button class="ent-chip" type="button" data-topic="The Fitness Marshall" data-creator="The Fitness Marshall" data-channel="UCyqR7WkL8i1b6xtSssDmW9w" aria-pressed="false">The Fitness Marshall</button>
    <button class="ent-chip" type="button" data-topic="Lilly Sabri" data-creator="Lilly Sabri" data-channel="UCTsM1dSAiXqiV5oZjuNw_Bg" aria-pressed="false">Lilly Sabri</button>
    <button class="ent-chip" type="button" data-topic="Move With Nicole" data-creator="Move With Nicole" data-channel="UCEbbyBuyQiHpKiOMj9GFhVw" aria-pressed="false">Move With Nicole</button>
    <button class="ent-chip" type="button" data-topic="Hybrid Calisthenics" data-creator="Hybrid Calisthenics" data-channel="UCeJFgNahi--FKs0oJyeRDEw" aria-pressed="false">Hybrid Calisthenics</button>
    <button class="ent-chip" type="button" data-topic="Calisthenicmovement" data-creator="Calisthenicmovement" data-channel="UCZIIRX8rkNjVpP-oLMHpeDw" aria-pressed="false">Calisthenicmovement</button>
    <button class="ent-chip" type="button" data-topic="Yoga with Kassandra" data-creator="Yoga with Kassandra" data-channel="UCX32D3gKXENrhOXdZjWWtMA" aria-pressed="false">Yoga with Kassandra</button>
    <button class="ent-chip" type="button" data-topic="Heather Robertson" data-creator="Heather Robertson" data-channel="UCOpsZxrmeDARilha1uq4slA" aria-pressed="false">Heather Robertson</button>
    <button class="ent-chip" type="button" data-topic="Active Self Protection" data-creator="Active Self Protection" data-channel="UCsE_m2z1NrvF2ImeNWh84mw" aria-pressed="false">Active Self Protection</button>
    <button class="ent-chip" type="button" data-topic="Jesse Enkamp" data-creator="Jesse Enkamp" data-channel="UCRIeMHsEdzA9RroG19kXdYg" aria-pressed="false">Jesse Enkamp</button>
    <button class="ent-chip" type="button" data-topic="Tom Merrick" data-creator="Tom Merrick" data-channel="UCU0DZhN-8KFLYO6beSaYljg" aria-pressed="false">Tom Merrick</button>
    <button class="ent-chip" type="button" data-topic="Yoga With Bird" data-creator="Yoga With Bird" data-channel="UCxYVPua6HC46HzgT8IIn3vg" aria-pressed="false">Yoga With Bird</button>
    <button class="ent-chip" type="button" data-topic="HealthNut Nutrition" data-creator="HealthNut Nutrition" data-channel="UCZB32syI0FFtThd6xkPTRrg" aria-pressed="false">HealthNut Nutrition</button>
    <!-- More creators (batch 2): Money and business -->
    <button class="ent-chip" type="button" data-topic="Humphrey Yang" data-creator="Humphrey Yang" data-channel="UCFBpVaKCC0ajGps1vf0AgBg" aria-pressed="false">Humphrey Yang</button>
    <button class="ent-chip" type="button" data-topic="Chris Sain" data-creator="Chris Sain" data-channel="UCrTFPf6rq5OUSWb7ILW9trg" aria-pressed="false">Chris Sain</button>
    <button class="ent-chip" type="button" data-topic="New Money" data-creator="New Money" data-channel="UCvSXMi2LebwJEM1s4bz5IBA" aria-pressed="false">New Money</button>
    <!-- More creators (batch 2): Animals and pets -->
    <button class="ent-chip" type="button" data-topic="Simon&#x27;s Cat" data-creator="Simon&#x27;s Cat" data-channel="UCH6vXjt-BA7QHl0KnfL-7RQ" aria-pressed="false">Simon&#x27;s Cat</button>
    <button class="ent-chip" type="button" data-topic="Rocky Kanaka" data-creator="Rocky Kanaka" data-channel="UCGisihUQxb3_gE7Qzffyp4g" aria-pressed="false">Rocky Kanaka</button>
    <button class="ent-chip" type="button" data-topic="Odd Animal Specimens" data-creator="Odd Animal Specimens" data-channel="UCSz8X-JAmenxLH-uXlgVaCg" aria-pressed="false">Odd Animal Specimens</button>
    <button class="ent-chip" type="button" data-topic="Girl With The Dogs" data-creator="Girl With The Dogs" data-channel="UCUFnGWHIQvybwmR7XDh7-9A" aria-pressed="false">Girl With The Dogs</button>
    <button class="ent-chip" type="button" data-topic="Snake Discovery" data-creator="Snake Discovery" data-channel="UCnIrLy19cFV50Eai8Xj-ArA" aria-pressed="false">Snake Discovery</button>
    <button class="ent-chip" type="button" data-topic="The Urban Rescue Ranch" data-creator="The Urban Rescue Ranch" data-channel="UCv3mh2P-q3UCtR9-2q8B-ZA" aria-pressed="false">The Urban Rescue Ranch</button>
    <button class="ent-chip" type="button" data-topic="American Standard Dog Training" data-creator="American Standard Dog Training" data-channel="UCsNwY5081s0_yMizGdflaHQ" aria-pressed="false">American Standard Dog Training</button>
    <button class="ent-chip" type="button" data-topic="Jacob Feder" data-creator="Jacob Feder" data-channel="UCmHktdcPGlSJ9KF2ANAwV2g" aria-pressed="false">Jacob Feder</button>
    <button class="ent-chip" type="button" data-topic="The Reptile Zoo" data-creator="The Reptile Zoo" data-channel="UC9xKFanu1cSMDruKEHTPjhw" aria-pressed="false">The Reptile Zoo</button>
    <button class="ent-chip" type="button" data-topic="Lindsay Nikole" data-creator="Lindsay Nikole" data-channel="UCrc2iv2-G1FZ3VscM3zu2jg" aria-pressed="false">Lindsay Nikole</button>
    <button class="ent-chip" type="button" data-topic="Bondi Vet" data-creator="Bondi Vet" data-channel="UCRnSnAq44St3dzNdgPpfChA" aria-pressed="false">Bondi Vet</button>
    <button class="ent-chip" type="button" data-topic="McCann Dog Training" data-creator="McCann Dog Training" data-channel="UC5QwYlOxcT1higtcJVGzCCg" aria-pressed="false">McCann Dog Training</button>
    <button class="ent-chip" type="button" data-topic="WeRateDogs" data-creator="WeRateDogs" data-channel="UC5JWr3uyRSVcoUSk41-qkSw" aria-pressed="false">WeRateDogs</button>
    <button class="ent-chip" type="button" data-topic="Clint&#x27;s Reptiles" data-creator="Clint&#x27;s Reptiles" data-channel="UCH18915fTE6yZzKrqdea8RQ" aria-pressed="false">Clint&#x27;s Reptiles</button>
    <button class="ent-chip" type="button" data-topic="Paul Cuffaro" data-creator="Paul Cuffaro" data-channel="UCKFtfFitaK83yBc0rlg9m1A" aria-pressed="false">Paul Cuffaro</button>
    <button class="ent-chip" type="button" data-topic="Will Atherton Canine Training" data-creator="Will Atherton Canine Training" data-channel="UC6z0E8nSfCvelwA3bon_phg" aria-pressed="false">Will Atherton Canine Training</button>
    <button class="ent-chip" type="button" data-topic="Robert E Fuller" data-creator="Robert E Fuller" data-channel="UCU0LJ9et5Tb3m7COFzShgLg" aria-pressed="false">Robert E Fuller</button>
    <!-- More creators (batch 2): Music -->
    <button class="ent-chip" type="button" data-topic="Lofi Girl" data-creator="Lofi Girl" data-channel="UCSJ4gkVC6NrvII8umztf0Ow" aria-pressed="false">Lofi Girl</button>
    <button class="ent-chip" type="button" data-topic="Cheryl Porter Vocal Coach" data-creator="Cheryl Porter Vocal Coach" data-channel="UCiuFR-m7cy1GW-JMMYBd1TQ" aria-pressed="false">Cheryl Porter Vocal Coach</button>
    <button class="ent-chip" type="button" data-topic="Emilio Piano" data-creator="Emilio Piano" data-channel="UCUIYsJ5R7_1uGB7V8-qoT7g" aria-pressed="false">Emilio Piano</button>
    <button class="ent-chip" type="button" data-topic="Karolina Protsenko - Violin Music" data-creator="Karolina Protsenko - Violin Music" data-channel="UC1KsyVFMu6Aq5x235IoalZQ" aria-pressed="false">Karolina Protsenko - Violin Music</button>
    <button class="ent-chip" type="button" data-topic="One Voice Children&#x27;s Choir" data-creator="One Voice Children&#x27;s Choir" data-channel="UCRa07c47CSfHHC7DbXMgbuQ" aria-pressed="false">One Voice Children&#x27;s Choir</button>
    <button class="ent-chip" type="button" data-topic="Marty Music" data-creator="Marty Music" data-channel="UCmnlTWVJysjWPFiZhQ5uudg" aria-pressed="false">Marty Music</button>
    <button class="ent-chip" type="button" data-topic="Sheet Music Boss" data-creator="Sheet Music Boss" data-channel="UCzTR9iSH-TFC4-ocDS_ll4A" aria-pressed="false">Sheet Music Boss</button>
    <button class="ent-chip" type="button" data-topic="Andy Guitar" data-creator="Andy Guitar" data-channel="UC9cvVvlvr-qBssphm1EdYGQ" aria-pressed="false">Andy Guitar</button>
    <button class="ent-chip" type="button" data-topic="JustinGuitar" data-creator="JustinGuitar" data-channel="UCBNkm8o5LiEVLxO8w0p2sfQ" aria-pressed="false">JustinGuitar</button>
    <button class="ent-chip" type="button" data-topic="The Charismatic Voice" data-creator="The Charismatic Voice" data-channel="UCK5G-rUDSKKUXeMkrL7Bs1w" aria-pressed="false">The Charismatic Voice</button>
    <button class="ent-chip" type="button" data-topic="VoicePlay" data-creator="VoicePlay" data-channel="UCFA0Hqio3RdsQU-cQrrn9ag" aria-pressed="false">VoicePlay</button>
    <button class="ent-chip" type="button" data-topic="David Bennett" data-creator="David Bennett" data-channel="UCz2iUx-Imr6HgDC3zAFpjOw" aria-pressed="false">David Bennett</button>
    <button class="ent-chip" type="button" data-topic="Drum Beats Online" data-creator="Drum Beats Online" data-channel="UChPVoBpjfJngjoKjxrwGSTw" aria-pressed="false">Drum Beats Online</button>
    <button class="ent-chip" type="button" data-topic="Beth Roars" data-creator="Beth Roars" data-channel="UCnuvocMQ6Tr31nIDiNX7qTw" aria-pressed="false">Beth Roars</button>
    <button class="ent-chip" type="button" data-topic="Tristan Paredes" data-creator="Tristan Paredes" data-channel="UCi4_eFlo3rvZokGUXB_WoLQ" aria-pressed="false">Tristan Paredes</button>
    <!-- More creators (batch 2): Art and beauty -->
    <button class="ent-chip" type="button" data-topic="NikkieTutorials" data-creator="NikkieTutorials" data-channel="UCzTKskwIc_-a0cGvCXA848Q" aria-pressed="false">NikkieTutorials</button>
    <button class="ent-chip" type="button" data-topic="Simply Nailogical" data-creator="Simply Nailogical" data-channel="UCGCVyTWogzQ4D170BLy2Arw" aria-pressed="false">Simply Nailogical</button>
    <button class="ent-chip" type="button" data-topic="Pablo Cimadevila" data-creator="Pablo Cimadevila" data-channel="UCprE-A6kxxldJTDvkW1L0jg" aria-pressed="false">Pablo Cimadevila</button>
    <button class="ent-chip" type="button" data-topic="Wayne Goss" data-creator="Wayne Goss" data-channel="UCCvoAe__WFYMNAEN-C-CtYA" aria-pressed="false">Wayne Goss</button>
    <button class="ent-chip" type="button" data-topic="Nail Career Education" data-creator="Nail Career Education" data-channel="UCTldDNXS4GeChcmwm55mXYQ" aria-pressed="false">Nail Career Education</button>
    <button class="ent-chip" type="button" data-topic="Steven Richter" data-creator="Steven Richter" data-channel="UCq67A47sBJLY-KtRjjExdfw" aria-pressed="false">Steven Richter</button>
    <button class="ent-chip" type="button" data-topic="STEEZY" data-creator="STEEZY" data-channel="UCh9o08eUSNWTacXJqTTtbXA" aria-pressed="false">STEEZY</button>
    <button class="ent-chip" type="button" data-topic="Florian Gadsby" data-creator="Florian Gadsby" data-channel="UCqZL_f4Jp8yHnv2KNvcsWeg" aria-pressed="false">Florian Gadsby</button>
    <button class="ent-chip" type="button" data-topic="RESK 12" data-creator="RESK 12" data-channel="UC6AhVv_zAitFu9FacGt_zrw" aria-pressed="false">RESK 12</button>
    <button class="ent-chip" type="button" data-topic="Alexandra Anele" data-creator="Alexandra Anele" data-channel="UCzlgsdcnqJq8BDWY7bqWUmA" aria-pressed="false">Alexandra Anele</button>
    <button class="ent-chip" type="button" data-topic="2BGlass" data-creator="2BGlass" data-channel="UCzSjf9G86xDZY7Jq4fI1e5w" aria-pressed="false">2BGlass</button>
    <button class="ent-chip" type="button" data-topic="Justine Leconte" data-creator="Justine Leconte officiel" data-channel="UChxkFSjTE7nLCHsDk8_pRhg" aria-pressed="false">Justine Leconte</button>
    <button class="ent-chip" type="button" data-topic="Karcocha Street Art" data-creator="Karcocha Street Art" data-channel="UCRCGdzlwbHs3a1ShgUwRr7Q" aria-pressed="false">Karcocha Street Art</button>
    <button class="ent-chip" type="button" data-topic="Erin Parsons Makeup" data-creator="Erin Parsons Makeup" data-channel="UCzViyYYoAyeH0O1zySGdJTg" aria-pressed="false">Erin Parsons Makeup</button>
    <button class="ent-chip" type="button" data-topic="dear peachie" data-creator="dear peachie" data-channel="UC_z-ddsQOcGupaINaXOh54g" aria-pressed="false">dear peachie</button>
    <button class="ent-chip" type="button" data-topic="Christen Dominique" data-creator="Christen Dominique" data-channel="UCXTAdFsBmxNK3_c8MUvSviQ" aria-pressed="false">Christen Dominique</button>
    <!-- More creators (batch 2): Kids and family -->
    <button class="ent-chip" type="button" data-topic="Toys and Colors" data-creator="Toys and Colors" data-channel="UCgFXm4TI8htWmCyJ6cVPG_A" aria-pressed="false">Toys and Colors</button>
    <button class="ent-chip" type="button" data-topic="Genevieve&#x27;s Playhouse" data-creator="Genevieve&#x27;s Playhouse - Learning Videos for Kids" data-channel="UCK5Q72Uyo73uRPk8PmM2A3w" aria-pressed="false">Genevieve&#x27;s Playhouse</button>
    <button class="ent-chip" type="button" data-topic="LooLoo Kids" data-creator="LooLoo Kids - Nursery Rhymes and Children&#x27;s Songs" data-channel="UC4NALVCmcmL5ntpV0thoH6w" aria-pressed="false">LooLoo Kids</button>
    <button class="ent-chip" type="button" data-topic="Little Baby Bum" data-creator="Little Baby Bum - Nursery Rhymes &amp; Kids Songs" data-channel="UCKAqou7V9FAWXpZd9xtOg3Q" aria-pressed="false">Little Baby Bum</button>
    <button class="ent-chip" type="button" data-topic="TD BRICKS" data-creator="TD BRICKS" data-channel="UCUU3GdGuQshZFRGnxAPBf_w" aria-pressed="false">TD BRICKS</button>
    <button class="ent-chip" type="button" data-topic="Brick Experiment Channel" data-creator="Brick Experiment Channel" data-channel="UClsFdM0HzTdF1JYoraQ0aUw" aria-pressed="false">Brick Experiment Channel</button>
    <button class="ent-chip" type="button" data-topic="Family Fun Pack" data-creator="Family Fun Pack" data-channel="UCvthuVsurPaVz2a7_4LepGg" aria-pressed="false">Family Fun Pack</button>
    <button class="ent-chip" type="button" data-topic="KLT" data-creator="KLT" data-channel="UC7EFWpvc1wYuUwrtZ_BLi9A" aria-pressed="false">KLT</button>
    <button class="ent-chip" type="button" data-topic="Meekah" data-creator="Meekah - Educational Videos for Kids" data-channel="UCx3RchaoRFpDpB60x7xRREw" aria-pressed="false">Meekah</button>
    <button class="ent-chip" type="button" data-topic="Tic Tac Toy" data-creator="Tic Tac Toy" data-channel="UC8MR0wSTbzs5Yo7DgP04P-w" aria-pressed="false">Tic Tac Toy</button>
    <button class="ent-chip" type="button" data-topic="Amelia, Avelina and Akim" data-creator="Amelia, Avelina &amp; Akim" data-channel="UCsB-1d8mS9zhHIje_sGTpXA" aria-pressed="false">Amelia, Avelina and Akim</button>
    <button class="ent-chip" type="button" data-topic="MasterBuilders" data-creator="MasterBuilders" data-channel="UC6889KWo5GDEqcYaym1lq9g" aria-pressed="false">MasterBuilders</button>
    <button class="ent-chip" type="button" data-topic="ellieV" data-creator="ellieV" data-channel="UCENdAUC6K56fiTORZBTqt8A" aria-pressed="false">ellieV</button>
    <button class="ent-chip" type="button" data-topic="T-Rex Ranch" data-creator="T-Rex Ranch - Dinosaurs For Kids" data-channel="UCJykHJfN9FHtf79IgYE00zg" aria-pressed="false">T-Rex Ranch</button>
    <!-- More creators (batch 2): Science and learning -->
    <button class="ent-chip" type="button" data-topic="Sideprojects" data-creator="Sideprojects" data-channel="UC3Wn3dABlgESm8Bzn8Vamgg" aria-pressed="false">Sideprojects</button>
    <button class="ent-chip" type="button" data-topic="Math with Mr. J" data-creator="Math with Mr. J" data-channel="UCY-ywrKyfsSFF1tILNH1pNA" aria-pressed="false">Math with Mr. J</button>
    <!-- More creators (batch 2): Gaming and streaming -->
    <button class="ent-chip" type="button" data-topic="TheWarOwl" data-creator="TheWarOwl" data-channel="UCpFcHE36IoySjYj1Rytxyog" aria-pressed="false">TheWarOwl</button>
    <button class="ent-chip" type="button" data-topic="Lomby" data-creator="Lomby" data-channel="UC55hfbAmdm7dt-mzYhITmwQ" aria-pressed="false">Lomby</button>
    <button class="ent-chip" type="button" data-topic="disruptive builds" data-creator="disruptive builds" data-channel="UCKtNUU-IsMgwU7QU2wOm8mA" aria-pressed="false">disruptive builds</button>
    <button class="ent-chip" type="button" data-topic="BBlocks" data-creator="BBlocks" data-channel="UCN-IThhgJxrO07kNEqLnpRw" aria-pressed="false">BBlocks</button>
    <button class="ent-chip" type="button" data-topic="Tomato - Fortnite" data-creator="Tomato - Fortnite" data-channel="UC3yHtryql8S7y2jukpFsZSg" aria-pressed="false">Tomato - Fortnite</button>
    <!-- More creators (batch 2): Tech and phones -->
    <button class="ent-chip" type="button" data-topic="Coding with Lewis" data-creator="Coding with Lewis" data-channel="UCWI-ohtRu8eEeDj93hmUsUQ" aria-pressed="false">Coding with Lewis</button>
    <!-- More creators (batch 2): Cooking -->
    <button class="ent-chip" type="button" data-topic="Rainbow Plant Life" data-creator="Rainbow Plant Life" data-channel="UCDbZvuDA_tZ6XP5wKKFuemQ" aria-pressed="false">Rainbow Plant Life</button>
    <button class="ent-chip" type="button" data-topic="WILDERNESS COOKING" data-creator="WILDERNESS COOKING" data-channel="UCj4KP216972cPp2w_BAHy8g" aria-pressed="false">WILDERNESS COOKING</button>
    <button class="ent-chip" type="button" data-topic="Cooking with Kian" data-creator="Cooking with Kian" data-channel="UCZnEb05GaAdBbMv4XjBZbaw" aria-pressed="false">Cooking with Kian</button>
    <!-- More creators (batch 2): Travel -->
    <button class="ent-chip" type="button" data-topic="Emil Abrahamsson" data-creator="Emil Abrahamsson" data-channel="UCqiKFGkSZwrbMSfkkd2CQGg" aria-pressed="false">Emil Abrahamsson</button>
    <button class="ent-chip" type="button" data-topic="Primitive Survival Tool" data-creator="Primitive Survival Tool" data-channel="UC6vasuRFx3t3NTISG6iwUeA" aria-pressed="false">Primitive Survival Tool</button>
    <!-- More creators (batch 2): Animals and pets -->
    <button class="ent-chip" type="button" data-topic="Dodo Kids" data-creator="Dodo Kids" data-channel="UCofXFskZSRZV7ehHPhOlfiA" aria-pressed="false">Dodo Kids</button>
    <!-- More creators (batch 2): Kids and family -->
    <button class="ent-chip" type="button" data-topic="AustrianBrickFan" data-creator="AustrianBrickFan" data-channel="UCuk26DMu7ewAkC-ntx7esiA" aria-pressed="false">AustrianBrickFan</button>
    <!-- More creators (batch 2): Entertainment, comedy and animation -->
    <button class="ent-chip" type="button" data-topic="A Million Card Tricks" data-creator="A Million Card Tricks" data-channel="UC4pBD8lfNzOmAIK9vdaPEgw" aria-pressed="false">A Million Card Tricks</button>
    <!-- More creators (batch 3): Tech and photo -->
    <button class="ent-chip" type="button" data-topic="AppleTrack" data-creator="AppleTrack" data-channel="UC2VrA-oteANZQ07TquwBvAQ" aria-pressed="false">AppleTrack</button>
    <button class="ent-chip" type="button" data-topic="Bitwit" data-creator="Bitwit" data-channel="UCftcLVz-jtPXoH3cWUUDwYw" aria-pressed="false">Bitwit</button>
    <button class="ent-chip" type="button" data-topic="Brandon Butch" data-creator="Brandon Butch" data-channel="UCpZy-Hfqcxf-R7nQzlv9Bvw" aria-pressed="false">Brandon Butch</button>
    <button class="ent-chip" type="button" data-topic="Daniel Schiffer" data-creator="Daniel Schiffer" data-channel="UCwjZLzqHYImv4oCJQcZ8Hig" aria-pressed="false">Daniel Schiffer</button>
    <button class="ent-chip" type="button" data-topic="Danny Winget" data-creator="Danny Winget" data-channel="UCGq7ov9-Xk9fkeQjeeXElkQ" aria-pressed="false">Danny Winget</button>
    <button class="ent-chip" type="button" data-topic="der8auer EN" data-creator="der8auer EN" data-channel="UCGsaijjOJshS2_ZmMNZgS-g" aria-pressed="false">der8auer EN</button>
    <button class="ent-chip" type="button" data-topic="Film Riot" data-creator="Film Riot" data-channel="UC6P24bhhCmMPOcujA9PKPTA" aria-pressed="false">Film Riot</button>
    <button class="ent-chip" type="button" data-topic="Flossy Carter" data-creator="Flossy Carter" data-channel="UCFfCqe7b9YiDk2ZiAG8UIGA" aria-pressed="false">Flossy Carter</button>
    <button class="ent-chip" type="button" data-topic="Hardware Unboxed" data-creator="Hardware Unboxed" data-channel="UCI8iQa1hv7oV_Z8D35vVuSg" aria-pressed="false">Hardware Unboxed</button>
    <button class="ent-chip" type="button" data-topic="Hugh Jeffreys" data-creator="Hugh Jeffreys" data-channel="UCQDhxkSxZA6lxdeXE19aoRA" aria-pressed="false">Hugh Jeffreys</button>
    <button class="ent-chip" type="button" data-topic="iDeviceHelp" data-creator="iDeviceHelp" data-channel="UCgHj7p79mwLmlg01mgAGzVg" aria-pressed="false">iDeviceHelp</button>
    <button class="ent-chip" type="button" data-topic="Irene Rudnyk" data-creator="Irene Rudnyk" data-channel="UCkuqaHz3WWM2oUgFh3H9q9w" aria-pressed="false">Irene Rudnyk</button>
    <button class="ent-chip" type="button" data-topic="Jessica Kobeissi" data-creator="Jessica Kobeissi" data-channel="UCvs_Clo5c1u2hXwv0zEG6rw" aria-pressed="false">Jessica Kobeissi</button>
    <button class="ent-chip" type="button" data-topic="Kraig Adams" data-creator="Kraig Adams" data-channel="UCpnuadQ_w3r6f4Q_NRlqd-w" aria-pressed="false">Kraig Adams</button>
    <button class="ent-chip" type="button" data-topic="Luke Miani" data-creator="Luke Miani" data-channel="UC3c8H4Tlnm5M6pXsVMGnmNg" aria-pressed="false">Luke Miani</button>
    <button class="ent-chip" type="button" data-topic="Mango Street" data-creator="Mango Street" data-channel="UC5bp5_6h-ZxkBz6S_33ZUVg" aria-pressed="false">Mango Street</button>
    <button class="ent-chip" type="button" data-topic="Matti Haapoja" data-creator="Matti Haapoja" data-channel="UCuDG6RiiX7JN3uxnw_3NFaw" aria-pressed="false">Matti Haapoja</button>
    <button class="ent-chip" type="button" data-topic="Michael MJD" data-creator="Michael MJD" data-channel="UCS-WzPVpAAli-1IfEG2lN8A" aria-pressed="false">Michael MJD</button>
    <button class="ent-chip" type="button" data-topic="Paul Hardware" data-creator="Paul Hardware" data-channel="UC8jRYLIXhJX-4CfmlR_fHJQ" aria-pressed="false">Paul Hardware</button>
    <button class="ent-chip" type="button" data-topic="PhoneBuff" data-creator="PhoneBuff" data-channel="UChYU73igK5wQhWAXPh3X8PA" aria-pressed="false">PhoneBuff</button>
    <button class="ent-chip" type="button" data-topic="Potato Jet" data-creator="Potato Jet" data-channel="UCNJe8uQhM2G4jJFRWiM89Wg" aria-pressed="false">Potato Jet</button>
    <button class="ent-chip" type="button" data-topic="RocketJump" data-creator="RocketJump" data-channel="UCDsO-0Yo5zpJk575nKXgMVA" aria-pressed="false">RocketJump</button>
    <button class="ent-chip" type="button" data-topic="sakitech" data-creator="sakitech" data-channel="UCKlOmM_eB0nzTNiDFZibSSA" aria-pressed="false">sakitech</button>
    <button class="ent-chip" type="button" data-topic="Techquickie" data-creator="Techquickie" data-channel="UC0vBXGSyV14uvJ4hECDOl0Q" aria-pressed="false">Techquickie</button>
    <button class="ent-chip" type="button" data-topic="The Tech Chap" data-creator="The Tech Chap" data-channel="UCzlXf-yUIaOpOjEjPrOO9TA" aria-pressed="false">The Tech Chap</button>
    <button class="ent-chip" type="button" data-topic="Tim Schofield" data-creator="Tim Schofield" data-channel="UCphsrHSuMmuqxam2EGlbJNw" aria-pressed="false">Tim Schofield</button>
    <button class="ent-chip" type="button" data-topic="Tony &amp; Chelsea Northrup" data-creator="Tony &amp; Chelsea Northrup" data-channel="UCDkJEEIifDzR_2K2p9tnwYQ" aria-pressed="false">Tony &amp; Chelsea Northrup</button>
    <button class="ent-chip" type="button" data-topic="Video Copilot" data-creator="Video Copilot" data-channel="UCWp2Kj8aD9XlCGiIZzwHciw" aria-pressed="false">Video Copilot</button>
    <button class="ent-chip" type="button" data-topic="zollotech" data-creator="zollotech" data-channel="UCiQMYozSSTkJ2twtZM1bG9w" aria-pressed="false">zollotech</button>
    <!-- More creators (batch 3): Tech and phones -->
    <button class="ent-chip" type="button" data-topic="LGR" data-creator="LGR" data-channel="UCLx053rWZxCiYWsBETgdKrQ" aria-pressed="false">LGR</button>
    <!-- More creators (batch 3): Gaming and streaming -->
    <button class="ent-chip" type="button" data-topic="Ali-A" data-creator="Ali-A" data-channel="UCYVinkwSX7szARULgYpvhLw" aria-pressed="false">Ali-A</button>
    <button class="ent-chip" type="button" data-topic="awesamdude" data-creator="awesamdude" data-channel="UCAJNRT2xIBYBsomYXo9u5LA" aria-pressed="false">awesamdude</button>
    <button class="ent-chip" type="button" data-topic="BasicallyIDoWrk" data-creator="BasicallyIDoWrk" data-channel="UCbgtuRStKI_5ACSjubSTUPA" aria-pressed="false">BasicallyIDoWrk</button>
    <button class="ent-chip" type="button" data-topic="CallMeCarson" data-creator="CallMeCarson" data-channel="UCQMjMW-9PhWoH6TWwmnVWvA" aria-pressed="false">CallMeCarson</button>
    <button class="ent-chip" type="button" data-topic="Captain Puffy" data-creator="Captain Puffy" data-channel="UCIjeURQHxjzFcRP6031BSDg" aria-pressed="false">Captain Puffy</button>
    <button class="ent-chip" type="button" data-topic="CaRtOoNz" data-creator="CaRtOoNz" data-channel="UCdQWs2nw6w77Rw0t-37a4OA" aria-pressed="false">CaRtOoNz</button>
    <button class="ent-chip" type="button" data-topic="Drift0r" data-creator="Drift0r" data-channel="UCk8cNb10L5rmV9xB13ADCWA" aria-pressed="false">Drift0r</button>
    <button class="ent-chip" type="button" data-topic="Hannahxxrose" data-creator="Hannahxxrose" data-channel="UCHebHqofQfTEtLKmDM-pbmA" aria-pressed="false">Hannahxxrose</button>
    <button class="ent-chip" type="button" data-topic="jackfrags" data-creator="jackfrags" data-channel="UCw7FkXsC00lH2v2yB5LQoYA" aria-pressed="false">jackfrags</button>
    <button class="ent-chip" type="button" data-topic="JoeHills" data-creator="joehills" data-channel="UC73dO-0f0MK0dXG3rY0cKrA" aria-pressed="false">JoeHills</button>
    <button class="ent-chip" type="button" data-topic="jschlattLIVE" data-creator="jschlattLIVE" data-channel="UC2mP7il3YV7TxM_3m6U0bwA" aria-pressed="false">jschlattLIVE</button>
    <button class="ent-chip" type="button" data-topic="Kryoz" data-creator="Kryoz" data-channel="UCi-QR0jFereBXjU9SBxcdeg" aria-pressed="false">Kryoz</button>
    <button class="ent-chip" type="button" data-topic="LevelCap" data-creator="levelcap" data-channel="UCn-SFozm_DXite6AZEYex9Q" aria-pressed="false">LevelCap</button>
    <button class="ent-chip" type="button" data-topic="Loserfruit" data-creator="Loserfruit" data-channel="UCIOrUVVyfoWnmcwG6IwCULQ" aria-pressed="false">Loserfruit</button>
    <button class="ent-chip" type="button" data-topic="MythicalSausage" data-creator="MythicalSausage" data-channel="UCtBD7gVWIBeCN5V7bk1HKIA" aria-pressed="false">MythicalSausage</button>
    <button class="ent-chip" type="button" data-topic="Ph1LzA" data-creator="Ph1LzA" data-channel="UCvsdQrg8SkOvS2WiVXA5S4A" aria-pressed="false">Ph1LzA</button>
    <button class="ent-chip" type="button" data-topic="Punz" data-creator="Punz" data-channel="UCZ-wFxa9y1GNHrmnt4XaXwg" aria-pressed="false">Punz</button>
    <button class="ent-chip" type="button" data-topic="Purple D" data-creator="Purple D" data-channel="UC3nWhQTbA_rkjyZmkOUZthg" aria-pressed="false">Purple D</button>
    <button class="ent-chip" type="button" data-topic="Ranboo" data-creator="Ranboo" data-channel="UCKQ-wNdh0kO5qnpPfXa2hjQ" aria-pressed="false">Ranboo</button>
    <button class="ent-chip" type="button" data-topic="SeaPeeKay" data-creator="SeaPeeKay" data-channel="UCc5h7Pz308KNjOunkmw0GOA" aria-pressed="false">SeaPeeKay</button>
    <button class="ent-chip" type="button" data-topic="Stressmonster101" data-creator="Stressmonster101" data-channel="UC24lkOxZYna9nlXYBcJ9B8Q" aria-pressed="false">Stressmonster101</button>
    <button class="ent-chip" type="button" data-topic="Tubbo" data-creator="Tubbo" data-channel="UCAz5JW1_oryewk0eR-eP7Bw" aria-pressed="false">Tubbo</button>
    <button class="ent-chip" type="button" data-topic="Westie" data-creator="Westie" data-channel="UC1e6iW4ojbhn0gUCyvjawKg" aria-pressed="false">Westie</button>
    <button class="ent-chip" type="button" data-topic="Wilbur" data-creator="Wilbur" data-channel="UC7aqMoMSMbmIaccx1eXAxvQ" aria-pressed="false">Wilbur</button>
    <button class="ent-chip" type="button" data-topic="xBCrafted" data-creator="xBCrafted" data-channel="UC_MkjhQr_D_lGlO3uu-GxyA" aria-pressed="false">xBCrafted</button>
    <button class="ent-chip" type="button" data-topic="XclusiveAce" data-creator="XclusiveAce" data-channel="UCLkTje5qPcs6WFPvNH2vSRA" aria-pressed="false">XclusiveAce</button>
    <!-- More creators (batch 3): Chess and games -->
    <button class="ent-chip" type="button" data-topic="agadmator" data-creator="agadmator&#x27;s Chess Channel" data-channel="UCL5YbN5WLFD8dLIegT5QAbA" aria-pressed="false">agadmator</button>
    <button class="ent-chip" type="button" data-topic="Anna Cramling" data-creator="Anna Cramling" data-channel="UCOVfq3NNYjlYCz1iou69FwQ" aria-pressed="false">Anna Cramling</button>
    <button class="ent-chip" type="button" data-topic="BotezLive" data-creator="BotezLive" data-channel="UCAn8NrZ-J4CRfwodajqFYoQ" aria-pressed="false">BotezLive</button>
    <button class="ent-chip" type="button" data-topic="Eric Rosen" data-creator="Eric Rosen" data-channel="UCAM1MwY63aDinDWKVSfTs0g" aria-pressed="false">Eric Rosen</button>
    <!-- More creators (batch 3): Science and learning -->
    <button class="ent-chip" type="button" data-topic="Adam Something" data-creator="Adam Something" data-channel="UCcvfHa-GHSOHFAjU0-Ie57A" aria-pressed="false">Adam Something</button>
    <button class="ent-chip" type="button" data-topic="Alphaphoenix" data-creator="Alphaphoenix" data-channel="UCDprHm6lgtPo9hrEmocZwwg" aria-pressed="false">Alphaphoenix</button>
    <button class="ent-chip" type="button" data-topic="Applied Science" data-creator="Applied Science" data-channel="UCivA7_KLKWo43tFcCkFvydw" aria-pressed="false">Applied Science</button>
    <button class="ent-chip" type="button" data-topic="Atun-Shei Films" data-creator="Atun-Shei Films" data-channel="UC0_CTubjGeDth7X0bxUTBTA" aria-pressed="false">Atun-Shei Films</button>
    <button class="ent-chip" type="button" data-topic="Biographics" data-creator="Biographics" data-channel="UClnDI2sdehVm1zm_LmUHsjQ" aria-pressed="false">Biographics</button>
    <button class="ent-chip" type="button" data-topic="CodeParade" data-creator="CodeParade" data-channel="UCrv269YwJzuZL3dH5PCgxUw" aria-pressed="false">CodeParade</button>
    <button class="ent-chip" type="button" data-topic="ColdFusion" data-creator="ColdFusion" data-channel="UC4QZ_LsYcvcq7qOsOhpAX4A" aria-pressed="false">ColdFusion</button>
    <button class="ent-chip" type="button" data-topic="Cool Worlds" data-creator="Cool Worlds" data-channel="UCGHZpIpAWJQ-Jy_CeCdXhMA" aria-pressed="false">Cool Worlds</button>
    <button class="ent-chip" type="button" data-topic="Explosions&amp;Fire" data-creator="Explosions&amp;Fire" data-channel="UCVovvq34gd0ps5cVYNZrc7A" aria-pressed="false">Explosions&amp;Fire</button>
    <button class="ent-chip" type="button" data-topic="Fermilab" data-creator="Fermilab" data-channel="UCD5B6VoXv41fJ-IW8Wrhz9A" aria-pressed="false">Fermilab</button>
    <button class="ent-chip" type="button" data-topic="Fire of Learning" data-creator="Fire of Learning" data-channel="UCbyE5OvaP4GJhKvPCXxjWvw" aria-pressed="false">Fire of Learning</button>
    <button class="ent-chip" type="button" data-topic="Geoff Marshall" data-creator="Geoff Marshall" data-channel="UCpCwWC9Rlvn-QAbxyL_d2zw" aria-pressed="false">Geoff Marshall</button>
    <button class="ent-chip" type="button" data-topic="History Matters" data-creator="History Matters" data-channel="UC22BdTgxefuvUivrjesETjg" aria-pressed="false">History Matters</button>
    <button class="ent-chip" type="button" data-topic="History Scope" data-creator="History Scope" data-channel="UCYb6v1AlX6prKl83DswM5iw" aria-pressed="false">History Scope</button>
    <button class="ent-chip" type="button" data-topic="Jago Hazzard" data-creator="Jago Hazzard" data-channel="UCcHuNKYzVMc06FXqsBEAV3A" aria-pressed="false">Jago Hazzard</button>
    <button class="ent-chip" type="button" data-topic="Johnny Harris" data-creator="Johnny Harris" data-channel="UCmGSJVG3mCRXVOP4yZrU1Dw" aria-pressed="false">Johnny Harris</button>
    <button class="ent-chip" type="button" data-topic="Kento Bento" data-creator="Kento Bento" data-channel="UCLOwKVD0bYHxaDZxXkK4piw" aria-pressed="false">Kento Bento</button>
    <button class="ent-chip" type="button" data-topic="Knowing Better" data-creator="Knowing Better" data-channel="UC8XjmAEDVZSCQjI150cb4QA" aria-pressed="false">Knowing Better</button>
    <button class="ent-chip" type="button" data-topic="megaprojects" data-creator="megaprojects" data-channel="UCfAz00PExVrPfapl_W-MYOQ" aria-pressed="false">megaprojects</button>
    <button class="ent-chip" type="button" data-topic="MrBeat" data-creator="MrBeat" data-channel="UCGmsOf4ZPr9pRzb9m4ij0cg" aria-pressed="false">MrBeat</button>
    <button class="ent-chip" type="button" data-topic="NileBlue" data-creator="NileBlue" data-channel="UC1D3yD4wlPMico0dss264XA" aria-pressed="false">NileBlue</button>
    <button class="ent-chip" type="button" data-topic="PBS Eons" data-creator="PBS Eons" data-channel="UCzR-rom72PHN9Zg7RML9EbA" aria-pressed="false">PBS Eons</button>
    <button class="ent-chip" type="button" data-topic="PBS Idea Channel" data-creator="PBS Idea Channel" data-channel="UC3LqW4ijMoENQ2Wv17ZrFJA" aria-pressed="false">PBS Idea Channel</button>
    <button class="ent-chip" type="button" data-topic="PBS Space Time" data-creator="PBS Space Time" data-channel="UC7_gcs09iThXybpVgjHZ_7g" aria-pressed="false">PBS Space Time</button>
    <button class="ent-chip" type="button" data-topic="CityNerd" data-creator="Ray Delahanty | CityNerd" data-channel="UCfgtNfWCtsLKutY-BHzIb9Q" aria-pressed="false">CityNerd</button>
    <button class="ent-chip" type="button" data-topic="Sam O&#x27;Nella Academy" data-creator="Sam O&#x27;Nella Academy" data-channel="UC1DTYW241WD64ah5BFWn4JA" aria-pressed="false">Sam O&#x27;Nella Academy</button>
    <button class="ent-chip" type="button" data-topic="Scott Manley" data-creator="Scott Manley" data-channel="UCxzC4EngIsMrPmbm6Nxvb-A" aria-pressed="false">Scott Manley</button>
    <button class="ent-chip" type="button" data-topic="Stand-up Maths" data-creator="Stand-up Maths" data-channel="UCSju5G2aFaWMqn-_0YBtq5A" aria-pressed="false">Stand-up Maths</button>
    <button class="ent-chip" type="button" data-topic="Suibhne" data-creator="Suibhne" data-channel="UCQD-0MjUbDBwm2UTVYr0Dag" aria-pressed="false">Suibhne</button>
    <button class="ent-chip" type="button" data-topic="The B1M" data-creator="The B1M" data-channel="UC6n8I1UDTKP1IWjQMg6_TwA" aria-pressed="false">The B1M</button>
    <button class="ent-chip" type="button" data-topic="Thoughty2" data-creator="Thoughty2" data-channel="UCRlICXvO4XR4HMeEB9JjDlA" aria-pressed="false">Thoughty2</button>
    <button class="ent-chip" type="button" data-topic="Today I Found Out" data-creator="Today I Found Out" data-channel="UC64UiPJwM_e9AqAd7RiD7JA" aria-pressed="false">Today I Found Out</button>
    <!-- More creators (batch 3): Cooking and food -->
    <button class="ent-chip" type="button" data-topic="Bon Appétit" data-creator="Bon Appétit" data-channel="UCbpMy0Fg74eXXkvxJrtEn3w" aria-pressed="false">Bon Appétit</button>
    <button class="ent-chip" type="button" data-topic="Brian Lagerstrom" data-creator="Brian Lagerstrom" data-channel="UCn5fhcGRrCvrmFibPbT6q1A" aria-pressed="false">Brian Lagerstrom</button>
    <button class="ent-chip" type="button" data-topic="ChainBaker" data-creator="ChainBaker" data-channel="UCzSKbqj9Z042HuJTQI9V8ug" aria-pressed="false">ChainBaker</button>
    <button class="ent-chip" type="button" data-topic="Chef Rush" data-creator="Chef Rush" data-channel="UCOrCugMRzX49mVUjM2jEu9w" aria-pressed="false">Chef Rush</button>
    <button class="ent-chip" type="button" data-topic="Cooking With Lynja" data-creator="Cooking With Lynja" data-channel="UCjvGPQTRr2eIEhthL5y31VQ" aria-pressed="false">Cooking With Lynja</button>
    <button class="ent-chip" type="button" data-topic="CupcakeJemma" data-creator="CupcakeJemma" data-channel="UCoMum0pwewO8_WtTlUQxGHw" aria-pressed="false">CupcakeJemma</button>
    <button class="ent-chip" type="button" data-topic="Daym Drops" data-creator="Daym Drops" data-channel="UCJNtkDAqZBwJF4GKVD-5QKw" aria-pressed="false">Daym Drops</button>
    <button class="ent-chip" type="button" data-topic="ErikTheElectric" data-creator="ErikTheElectric" data-channel="UC6huXz0F6-7KA7-mW0jdejA" aria-pressed="false">ErikTheElectric</button>
    <button class="ent-chip" type="button" data-topic="Food Wishes" data-creator="Food Wishes" data-channel="UCRIZtPl9nb9RiXc9btSTQNw" aria-pressed="false">Food Wishes</button>
    <button class="ent-chip" type="button" data-topic="Furious Pete" data-creator="Furious Pete" data-channel="UCspJ-h5Mw9_zeEhJDzMpkkA" aria-pressed="false">Furious Pete</button>
    <button class="ent-chip" type="button" data-topic="J. Kenji López-Alt" data-creator="J. Kenji López-Alt" data-channel="UCqqJQ_cXSat0KIAVfIfKkVA" aria-pressed="false">J. Kenji López-Alt</button>
    <button class="ent-chip" type="button" data-topic="Joel Hansen" data-creator="Joel Hansen" data-channel="UC_9I8ulL_v4SvsXwiVKlzqw" aria-pressed="false">Joel Hansen</button>
    <button class="ent-chip" type="button" data-topic="JunsKitchen" data-creator="JunsKitchen" data-channel="UCRxAgfYexGLlu1WHGIMUDqw" aria-pressed="false">JunsKitchen</button>
    <button class="ent-chip" type="button" data-topic="Leah Shutkever" data-creator="Leah Shutkever" data-channel="UC0dlQ2xYj2kw7BiE1HAygLw" aria-pressed="false">Leah Shutkever</button>
    <button class="ent-chip" type="button" data-topic="Mike Chen" data-creator="Mike Chen" data-channel="UCbqZsserFV_YjPk0subGEmA" aria-pressed="false">Mike Chen</button>
    <button class="ent-chip" type="button" data-topic="One Bite Pizza Reviews" data-creator="One Bite Pizza Reviews" data-channel="UC5PrkGgI_cIaSStOyRmLAKA" aria-pressed="false">One Bite Pizza Reviews</button>
    <button class="ent-chip" type="button" data-topic="Peaceful Cuisine" data-creator="Peaceful Cuisine" data-channel="UCQBG3PzyQKY8ieMG2gDAyOQ" aria-pressed="false">Peaceful Cuisine</button>
    <button class="ent-chip" type="button" data-topic="Preppy Kitchen" data-creator="Preppy Kitchen" data-channel="UCTvYEid8tmg0jqGPDkehc_Q" aria-pressed="false">Preppy Kitchen</button>
    <button class="ent-chip" type="button" data-topic="Raina Huang" data-creator="Raina Huang" data-channel="UCFahBOND03FOwD3FXNLeaBg" aria-pressed="false">Raina Huang</button>
    <button class="ent-chip" type="button" data-topic="Randy Santel" data-creator="Randy Santel" data-channel="UCMJlGrPk73l9U6qahc8D_gA" aria-pressed="false">Randy Santel</button>
    <button class="ent-chip" type="button" data-topic="Rosanna Pansino" data-creator="Rosanna Pansino" data-channel="UCjwmbv6NE4mOh8Z8VhPUx1Q" aria-pressed="false">Rosanna Pansino</button>
    <button class="ent-chip" type="button" data-topic="Strictly Dumpling" data-creator="Strictly Dumpling" data-channel="UCXOKEdfOFxsHO_-Su3K8SHg" aria-pressed="false">Strictly Dumpling</button>
    <button class="ent-chip" type="button" data-topic="Tati" data-creator="Tati" data-channel="UC4qk9TtGhBKCkoWz5qGJcGg" aria-pressed="false">Tati</button>
    <!-- More creators (batch 3): Travel -->
    <button class="ent-chip" type="button" data-topic="Kinging-It" data-creator="Craig and Aimee | Kinging-It" data-channel="UCEJM4kRM01cY-2NeJ4-3nbw" aria-pressed="false">Kinging-It</button>
    <button class="ent-chip" type="button" data-topic="Eamon &amp; Bec" data-creator="Eamon &amp; Bec" data-channel="UC4laAHbk8VSgmvB47tsd2XQ" aria-pressed="false">Eamon &amp; Bec</button>
    <button class="ent-chip" type="button" data-topic="Eva zu Beck" data-creator="Eva zu Beck" data-channel="UCDTINI9skkeZNY2ZXnBqIkQ" aria-pressed="false">Eva zu Beck</button>
    <button class="ent-chip" type="button" data-topic="Kurt Caz" data-creator="Kurt Caz" data-channel="UC29vLPlafHcsqZu3L-Rk_pA" aria-pressed="false">Kurt Caz</button>
    <button class="ent-chip" type="button" data-topic="Lost LeBlanc" data-creator="Lost LeBlanc" data-channel="UCt_NLJ4McJlCyYM-dSPRo7Q" aria-pressed="false">Lost LeBlanc</button>
    <button class="ent-chip" type="button" data-topic="Sailing SV Delos" data-creator="Sailing SV Delos" data-channel="UCvLc83k5o11EIF1lEo0VmuQ" aria-pressed="false">Sailing SV Delos</button>
    <button class="ent-chip" type="button" data-topic="Sailing Zatara" data-creator="Sailing Zatara" data-channel="UCNYlvlreZiRRHo_v5Nmrfow" aria-pressed="false">Sailing Zatara</button>
    <button class="ent-chip" type="button" data-topic="vagabrothers" data-creator="vagabrothers" data-channel="UCa1WbVCkTqd5ecG6G2adIow" aria-pressed="false">vagabrothers</button>
    <button class="ent-chip" type="button" data-topic="Wolters World" data-creator="Wolters World" data-channel="UCFr3sz2t3bDp6Cux08B93KQ" aria-pressed="false">Wolters World</button>
    <!-- More creators (batch 3): Fitness and health -->
    <button class="ent-chip" type="button" data-topic="Andrew Huberman" data-creator="Andrew Huberman" data-channel="UC2D2CMWXMOVWx7giW1n3LIg" aria-pressed="false">Andrew Huberman</button>
    <button class="ent-chip" type="button" data-topic="Bob &amp; Brad" data-creator="Bob &amp; Brad" data-channel="UCmTe0LsfEbpkDpgrxKAWbRA" aria-pressed="false">Bob &amp; Brad</button>
    <button class="ent-chip" type="button" data-topic="Caroline Girvan" data-creator="Caroline Girvan" data-channel="UCpis3RcTw6t47XO0R_KY4WQ" aria-pressed="false">Caroline Girvan</button>
    <button class="ent-chip" type="button" data-topic="Emi Wong" data-creator="emi wong" data-channel="UCvGEK5_U-kLgO6-AMDPeTUQ" aria-pressed="false">Emi Wong</button>
    <button class="ent-chip" type="button" data-topic="FitnessFAQs" data-creator="FitnessFAQs" data-channel="UC1CVzH-XVr3E-kTT6D8hhfg" aria-pressed="false">FitnessFAQs</button>
    <button class="ent-chip" type="button" data-topic="Greg Doucette" data-creator="Greg Doucette" data-channel="UCLqH-U2TXzj1h7lyYQZLNQQ" aria-pressed="false">Greg Doucette</button>
    <button class="ent-chip" type="button" data-topic="growingannanas" data-creator="growingannanas" data-channel="UCsLF0qPTpkYKq81HsjgzhwQ" aria-pressed="false">growingannanas</button>
    <button class="ent-chip" type="button" data-topic="Jeremy Ethier" data-creator="Jeremy Ethier" data-channel="UCERm5yFZ1SptUEU4wZ2vJvw" aria-pressed="false">Jeremy Ethier</button>
    <button class="ent-chip" type="button" data-topic="MadFit" data-creator="MadFit" data-channel="UCpQ34afVgk8cRQBjSJ1xuJQ" aria-pressed="false">MadFit</button>
    <button class="ent-chip" type="button" data-topic="More Plates More Dates" data-creator="More Plates More Dates" data-channel="UCoR7CHkMETs3ByOv74OAbFw" aria-pressed="false">More Plates More Dates</button>
    <button class="ent-chip" type="button" data-topic="Squat University" data-creator="Squat University" data-channel="UCyPYQTT20IgzVw92LDvtClw" aria-pressed="false">Squat University</button>
    <button class="ent-chip" type="button" data-topic="The Body Coach TV" data-creator="The Body Coach TV by Joe Wicks" data-channel="UCAxW1XT0iEJo0TYlRfn6rYQ" aria-pressed="false">The Body Coach TV</button>
    <button class="ent-chip" type="button" data-topic="The Kneesovertoesguy" data-creator="The Kneesovertoesguy" data-channel="UCGybO-bWZ3W6URh42sdMQiw" aria-pressed="false">The Kneesovertoesguy</button>
    <button class="ent-chip" type="button" data-topic="Yoga With Adriene" data-creator="Yoga With Adriene" data-channel="UCFKE7WVJfvaHW5q283SxchA" aria-pressed="false">Yoga With Adriene</button>
    <!-- More creators (batch 3): Building, making and art -->
    <button class="ent-chip" type="button" data-topic="3D Printing Nerd" data-creator="3D Printing Nerd" data-channel="UC_7aK9PpYTqt08ERh1MewlQ" aria-pressed="false">3D Printing Nerd</button>
    <button class="ent-chip" type="button" data-topic="April Wilkerson" data-creator="April Wilkerson" data-channel="UC4v2tQ8GqP0RbmAzhp4IFkQ" aria-pressed="false">April Wilkerson</button>
    <button class="ent-chip" type="button" data-topic="bigclivedotcom" data-creator="bigclivedotcom" data-channel="UCtM5z2gkrGRuWd0JQMx76qA" aria-pressed="false">bigclivedotcom</button>
    <button class="ent-chip" type="button" data-topic="BPS.space" data-creator="BPS.space" data-channel="UCILl8ozWuxnFYXIe2svjHhg" aria-pressed="false">BPS.space</button>
    <button class="ent-chip" type="button" data-topic="EEVblog" data-creator="EEVblog" data-channel="UC2DjFE7Xf11URZqWBigcVOQ" aria-pressed="false">EEVblog</button>
    <button class="ent-chip" type="button" data-topic="GreatScott" data-creator="GreatScott" data-channel="UCXPkzOrPhMAbBjLJ7hOQXoA" aria-pressed="false">GreatScott</button>
    <button class="ent-chip" type="button" data-topic="JLaservideo" data-creator="JLaservideo" data-channel="UC89AgkG34oooZubVt23wzFw" aria-pressed="false">JLaservideo</button>
    <button class="ent-chip" type="button" data-topic="Kady 3D Printing" data-creator="Kady 3D Printing" data-channel="UC50gnFXNgEDQPIr90Hzl7HA" aria-pressed="false">Kady 3D Printing</button>
    <button class="ent-chip" type="button" data-topic="KamuiCosplay" data-creator="KamuiCosplay" data-channel="UC79qFuymkVas5dCScbLF9fw" aria-pressed="false">KamuiCosplay</button>
    <button class="ent-chip" type="button" data-topic="Laura Kampf" data-creator="Laura Kampf" data-channel="UCRix1GJvSBNDpEFY561eSzw" aria-pressed="false">Laura Kampf</button>
    <button class="ent-chip" type="button" data-topic="Make Something" data-creator="Make Something" data-channel="UCtaykeSsGhtn2o2BsPm-rsw" aria-pressed="false">Make Something</button>
    <button class="ent-chip" type="button" data-topic="MatthiasWandel" data-creator="MatthiasWandel" data-channel="UCckETVOT59aYw80B36aP9vw" aria-pressed="false">MatthiasWandel</button>
    <button class="ent-chip" type="button" data-topic="Moriah Elizabeth" data-creator="Moriah Elizabeth" data-channel="UCYAB7hh1ohA8-iX54EpMdeA" aria-pressed="false">Moriah Elizabeth</button>
    <button class="ent-chip" type="button" data-topic="Nerdforge" data-creator="Nerdforge" data-channel="UCggHsHce2n3vvbJf_8YKrMA" aria-pressed="false">Nerdforge</button>
    <button class="ent-chip" type="button" data-topic="North of the Border" data-creator="North of the Border" data-channel="UCM15YNy8g-CaJ15YZCbq0Iw" aria-pressed="false">North of the Border</button>
    <button class="ent-chip" type="button" data-topic="paulsellers" data-creator="paulsellers" data-channel="UCYbjn9TevtAZTDVWmku9akQ" aria-pressed="false">paulsellers</button>
    <button class="ent-chip" type="button" data-topic="ProjectAir" data-creator="ProjectAir" data-channel="UCfG1Kb2UNQNYAPccG7wgfwQ" aria-pressed="false">ProjectAir</button>
    <button class="ent-chip" type="button" data-topic="Punished Props Academy" data-creator="Punished Props Academy" data-channel="UC27YZdcPTZM24PgjztxanEQ" aria-pressed="false">Punished Props Academy</button>
    <button class="ent-chip" type="button" data-topic="rctestflight" data-creator="rctestflight" data-channel="UCq2rNse2XX4Rjzmldv9GqrQ" aria-pressed="false">rctestflight</button>
    <button class="ent-chip" type="button" data-topic="Rex Krueger" data-creator="Rex Krueger" data-channel="UCj4SLNED1DiNPHComZTCbzw" aria-pressed="false">Rex Krueger</button>
    <button class="ent-chip" type="button" data-topic="Steve Ramsey" data-creator="Steve Ramsey - Woodworking for Mere Mortals" data-channel="UCBB7sYb14uBtk8UqSQYc9-w" aria-pressed="false">Steve Ramsey</button>
    <button class="ent-chip" type="button" data-topic="Studson Studio" data-creator="Studson Studio" data-channel="UC6u6uY4VbvuNtU0BU7F9olw" aria-pressed="false">Studson Studio</button>
    <button class="ent-chip" type="button" data-topic="Tom Stanton" data-creator="Tom Stanton" data-channel="UCAjiOnu9gMJ-oz7eqeqfWjA" aria-pressed="false">Tom Stanton</button>
    <button class="ent-chip" type="button" data-topic="Vexx" data-creator="Vexx" data-channel="UC6FrNJRbr-32LUTmYw1nHFw" aria-pressed="false">Vexx</button>
    <button class="ent-chip" type="button" data-topic="Zach Freedman" data-creator="Zach Freedman" data-channel="UCDXryJkz0MuXubhH7QrTCjQ" aria-pressed="false">Zach Freedman</button>
    <!-- More creators (batch 3): Music -->
    <button class="ent-chip" type="button" data-topic="12tone" data-creator="12tone" data-channel="UCTUtqcDkzw7bisadh6AOx5w" aria-pressed="false">12tone</button>
    <button class="ent-chip" type="button" data-topic="Adam Neely" data-creator="Adam Neely" data-channel="UCnkp4xDOwqqJD7sSM3xdUiQ" aria-pressed="false">Adam Neely</button>
    <button class="ent-chip" type="button" data-topic="ANDREW HUANG" data-creator="ANDREW HUANG" data-channel="UCdcemy56JtVTrsFIOoqvV8g" aria-pressed="false">ANDREW HUANG</button>
    <button class="ent-chip" type="button" data-topic="Boyce Avenue" data-creator="Boyce Avenue" data-channel="UCgc00bfF_PvO_2AvqJZHXFg" aria-pressed="false">Boyce Avenue</button>
    <button class="ent-chip" type="button" data-topic="corywong" data-creator="corywong" data-channel="UCYAaisNDjUfm3EkiHFe-gcQ" aria-pressed="false">corywong</button>
    <button class="ent-chip" type="button" data-topic="GuitarZero2Hero" data-creator="GuitarZero2Hero" data-channel="UCasFZzbM8JJ6dqSVEgL9VVg" aria-pressed="false">GuitarZero2Hero</button>
    <button class="ent-chip" type="button" data-topic="JustinJohnson" data-creator="JustinJohnson" data-channel="UCHwEITLUSawhlBLl3_Y3iHA" aria-pressed="false">JustinJohnson</button>
    <button class="ent-chip" type="button" data-topic="Kurt Hugo Schneider" data-creator="Kurt Hugo Schneider" data-channel="UCplkk3J5wrEl0TNrthHjq4Q" aria-pressed="false">Kurt Hugo Schneider</button>
    <button class="ent-chip" type="button" data-topic="Mary Spender" data-creator="Mary Spender" data-channel="UCpV5A65O3mvaJmlc669cI1A" aria-pressed="false">Mary Spender</button>
    <button class="ent-chip" type="button" data-topic="Middle 8" data-creator="Middle 8" data-channel="UCfeppgcy70ERp4gQrsYijsg" aria-pressed="false">Middle 8</button>
    <button class="ent-chip" type="button" data-topic="Paul Davids" data-creator="Paul Davids" data-channel="UC_Oa7Ph3v94om5OyxY1nPKg" aria-pressed="false">Paul Davids</button>
    <button class="ent-chip" type="button" data-topic="Peter Hollens" data-creator="Peter Hollens" data-channel="UCgITW_70LNZFkNna7VsXbuQ" aria-pressed="false">Peter Hollens</button>
    <button class="ent-chip" type="button" data-topic="Polyphonic" data-creator="Polyphonic" data-channel="UCXkNod_JcH7PleOjwK_8rYQ" aria-pressed="false">Polyphonic</button>
    <button class="ent-chip" type="button" data-topic="PostmodernJukebox" data-creator="PostmodernJukebox" data-channel="UCORIeT1hk6tYBuntEXsguLg" aria-pressed="false">PostmodernJukebox</button>
    <button class="ent-chip" type="button" data-topic="Rhett Shull" data-creator="Rhett Shull" data-channel="UCCJ56k8nBeqWLoxNa6DToAQ" aria-pressed="false">Rhett Shull</button>
    <button class="ent-chip" type="button" data-topic="Rick Beato" data-creator="Rick Beato" data-channel="UCJquYOG5EL82sKTfH9aMA9Q" aria-pressed="false">Rick Beato</button>
    <button class="ent-chip" type="button" data-topic="Rob Landes" data-creator="Rob Landes" data-channel="UCKnBNM0_8P87KomLAAqVxNw" aria-pressed="false">Rob Landes</button>
    <button class="ent-chip" type="button" data-topic="Rousseau" data-creator="Rousseau" data-channel="UCPZUQqtVDmcjm4NY5FkzqLA" aria-pressed="false">Rousseau</button>
    <button class="ent-chip" type="button" data-topic="Scary Pockets" data-creator="Scary Pockets" data-channel="UC-2JUs_G21BrJ0efehwGkUw" aria-pressed="false">Scary Pockets</button>
    <button class="ent-chip" type="button" data-topic="Steve Stine" data-creator="Steve Stine" data-channel="UCpc_bhEE3M9imkIwc8J7SwA" aria-pressed="false">Steve Stine</button>
    <button class="ent-chip" type="button" data-topic="TheDooo" data-creator="TheDooo" data-channel="UCPKgIhTC3BdkAwMw6s-GEug" aria-pressed="false">TheDooo</button>
    <button class="ent-chip" type="button" data-topic="TheSamTsui" data-creator="TheSamTsui" data-channel="UCWrtsravWX0ANhHiJXNlyXw" aria-pressed="false">TheSamTsui</button>
    <button class="ent-chip" type="button" data-topic="Trash Theory" data-creator="Trash Theory" data-channel="UCxHcoI9ndIdAihEB7ODTOfQ" aria-pressed="false">Trash Theory</button>
    <!-- More creators (batch 3): Comedy and entertainment -->
    <button class="ent-chip" type="button" data-topic="Brandon Rogers" data-creator="Brandon Rogers" data-channel="UCywhnhPP3dAw7huG_y0hdEg" aria-pressed="false">Brandon Rogers</button>
    <button class="ent-chip" type="button" data-topic="Good Mythical Morning" data-creator="Good Mythical Morning" data-channel="UC4PooiX37Pld1T8J5SYT-SQ" aria-pressed="false">Good Mythical Morning</button>
    <button class="ent-chip" type="button" data-topic="Rhett &amp; Link" data-creator="Rhett &amp; Link" data-channel="UCbochVIwBCzJb9I2lLGXGjQ" aria-pressed="false">Rhett &amp; Link</button>
    <button class="ent-chip" type="button" data-topic="Ryan George" data-creator="Ryan George" data-channel="UCh9IfI45mmk59eDvSWtuuhQ" aria-pressed="false">Ryan George</button>
    <button class="ent-chip" type="button" data-topic="SethEverman" data-creator="SethEverman" data-channel="UCoNRSwYHJdy-yV1b82ZdHfQ" aria-pressed="false">SethEverman</button>
    <!-- More creators (batch 3): Sports -->
    <button class="ent-chip" type="button" data-topic="BBALLBREAKDOWN" data-creator="BBALLBREAKDOWN" data-channel="UCSpvjDk06HLxBaw8sZw7SkA" aria-pressed="false">BBALLBREAKDOWN</button>
    <button class="ent-chip" type="button" data-topic="Brett Kollmann" data-creator="Brett Kollmann" data-channel="UCYzfVBuCfGz-oF3aOCGgO5g" aria-pressed="false">Brett Kollmann</button>
    <button class="ent-chip" type="button" data-topic="COPA90" data-creator="COPA90" data-channel="UCEPKlFeUjRY_1mpZP8GnkVg" aria-pressed="false">COPA90</button>
    <button class="ent-chip" type="button" data-topic="Dom" data-creator="Dom" data-channel="UC9n4AYHWiR_O2nsJ5-mslmA" aria-pressed="false">Dom</button>
    <button class="ent-chip" type="button" data-topic="HITC Sevens" data-creator="HITC Sevens" data-channel="UCi9SqUCnW_flgsrl6_PRJFQ" aria-pressed="false">HITC Sevens</button>
    <button class="ent-chip" type="button" data-topic="Jon Bois" data-creator="Jon Bois" data-channel="UCUNoEsSfUcyNlaJbieYkMvg" aria-pressed="false">Jon Bois</button>
    <button class="ent-chip" type="button" data-topic="JxmyHighroller" data-creator="JxmyHighroller" data-channel="UC3L9XPe0_FGfRG-CMGtBvFg" aria-pressed="false">JxmyHighroller</button>
    <button class="ent-chip" type="button" data-topic="Mike Korzemba" data-creator="Mike Korzemba" data-channel="UCp3dgMf1OUP2XqOpyOY2bzQ" aria-pressed="false">Mike Korzemba</button>
    <button class="ent-chip" type="button" data-topic="Secret Base" data-creator="Secret Base" data-channel="UCw_LnTX4iYwMic7q20I4uRQ" aria-pressed="false">Secret Base</button>
    <button class="ent-chip" type="button" data-topic="That Franchise Guy" data-creator="That Franchise Guy" data-channel="UCSoIGvMuBF7uELCzLoZMklQ" aria-pressed="false">That Franchise Guy</button>
    <button class="ent-chip" type="button" data-topic="Thinking Basketball" data-creator="Thinking Basketball" data-channel="UC3HPbvB6f58X_7SMIp6OPYw" aria-pressed="false">Thinking Basketball</button>
    <button class="ent-chip" type="button" data-topic="Tom Grossi" data-creator="Tom Grossi" data-channel="UC-7RXQc00-pJ-O2nHOFp7uQ" aria-pressed="false">Tom Grossi</button>
    <button class="ent-chip" type="button" data-topic="UrinatingTree" data-creator="UrinatingTree" data-channel="UC8a87KN4-w-ExcGufTeX9KQ" aria-pressed="false">UrinatingTree</button>
    <!-- More creators (batch 3): Cars and transport -->
    <button class="ent-chip" type="button" data-topic="1320video" data-creator="1320video" data-channel="UC0PXqiud6dbwOAk8RvslgpQ" aria-pressed="false">1320video</button>
    <button class="ent-chip" type="button" data-topic="Aging Wheels" data-creator="Aging Wheels" data-channel="UC1lIHn3KlcJimyxsVugP4uw" aria-pressed="false">Aging Wheels</button>
    <button class="ent-chip" type="button" data-topic="AutoTopNL" data-creator="AutoTopNL" data-channel="UC9DXAsBD4-ITVuvpd68401Q" aria-pressed="false">AutoTopNL</button>
    <button class="ent-chip" type="button" data-topic="B is for Build" data-creator="B is for Build" data-channel="UCl4-WBRqWA2MlxmZorKOV7w" aria-pressed="false">B is for Build</button>
    <button class="ent-chip" type="button" data-topic="Cleetus McFarland" data-creator="Cleetus McFarland" data-channel="UCWIwjSEvAHMBCanNf6dlseQ" aria-pressed="false">Cleetus McFarland</button>
    <button class="ent-chip" type="button" data-topic="DailyDrivenExotics" data-creator="DailyDrivenExotics" data-channel="UCj_ARBxhCoF5JxUItcEUs7Q" aria-pressed="false">DailyDrivenExotics</button>
    <button class="ent-chip" type="button" data-topic="Diesel Creek" data-creator="Diesel Creek" data-channel="UCBB0oz7Yo_35gnbPYGKGJTA" aria-pressed="false">Diesel Creek</button>
    <button class="ent-chip" type="button" data-topic="effspot" data-creator="effspot" data-channel="UCimeNaqaRtai6VwYhbQdqbQ" aria-pressed="false">effspot</button>
    <button class="ent-chip" type="button" data-topic="HeavyDSparks" data-creator="HeavyDSparks" data-channel="UCGTKwjs1ctvgwCRa67RNO-Q" aria-pressed="false">HeavyDSparks</button>
    <button class="ent-chip" type="button" data-topic="Hoovies Garage" data-creator="Hoovies Garage" data-channel="UCdEczn3MVkx_4PnMZ10MVFA" aria-pressed="false">Hoovies Garage</button>
    <button class="ent-chip" type="button" data-topic="Regular Car Reviews" data-creator="Regular Car Reviews" data-channel="UC4rVmXhhGRlq04bY8wiVKjg" aria-pressed="false">Regular Car Reviews</button>
    <button class="ent-chip" type="button" data-topic="Rich Rebuilds" data-creator="Rich Rebuilds" data-channel="UCfV0_wbjG8KJADuZT2ct4SA" aria-pressed="false">Rich Rebuilds</button>
    <button class="ent-chip" type="button" data-topic="Rob Dahm" data-creator="Rob Dahm" data-channel="UChg9P8du8Ykqy6MbMK5jpzQ" aria-pressed="false">Rob Dahm</button>
    <button class="ent-chip" type="button" data-topic="Salomondrin" data-creator="Salomondrin" data-channel="UCiGMIk8oeayv91jjTgm-CIw" aria-pressed="false">Salomondrin</button>
    <button class="ent-chip" type="button" data-topic="Samcrac" data-creator="Samcrac" data-channel="UCtn2hU9HKYQAgDtwrhux7Sw" aria-pressed="false">Samcrac</button>
    <button class="ent-chip" type="button" data-topic="Street Speed 717" data-creator="Street Speed 717" data-channel="UCa9MHqAoA-8KeNm8pgShRaw" aria-pressed="false">Street Speed 717</button>
    <button class="ent-chip" type="button" data-topic="TheSmokingTire" data-creator="TheSmokingTire" data-channel="UCgeGealT0QYcrnoYRMltDZg" aria-pressed="false">TheSmokingTire</button>
    <button class="ent-chip" type="button" data-topic="Throttle House" data-creator="Throttle House" data-channel="UCyXiDU5qjfOPxgOPeFWGwKw" aria-pressed="false">Throttle House</button>
    <button class="ent-chip" type="button" data-topic="Vehicle Virgins" data-creator="Vehicle Virgins" data-channel="UCtS0JcoBgAIEjmifiip8IJg" aria-pressed="false">Vehicle Virgins</button>
    <button class="ent-chip" type="button" data-topic="Westen Champlin" data-creator="Westen Champlin" data-channel="UChRlaISXbl2gECFAmDzxgzg" aria-pressed="false">Westen Champlin</button>
    <!-- More creators (batch 4): Tech and photo -->
    <button class="ent-chip" type="button" data-topic="Action Retro" data-creator="Action Retro" data-channel="UCoL8olX-259lS1N6QPyP4IQ" aria-pressed="false">Action Retro</button>
    <button class="ent-chip" type="button" data-topic="Aidin Robbins" data-creator="Aidin Robbins" data-channel="UCcOTVI8YJJud1A6aRYrV4sg" aria-pressed="false">Aidin Robbins</button>
    <button class="ent-chip" type="button" data-topic="Andrew Marc David" data-creator="Andrew Marc David" data-channel="UCqh8w-GY6v0vgwIn_iWt87A" aria-pressed="false">Andrew Marc David</button>
    <button class="ent-chip" type="button" data-topic="Ashens" data-creator="ashens" data-channel="UCxt9Pvye-9x_AIcb1UtmF1Q" aria-pressed="false">Ashens</button>
    <button class="ent-chip" type="button" data-topic="Cathode Ray Dude" data-creator="Cathode Ray Dude - CRD" data-channel="UCXnNibvR_YIdyPs8PZIBoEw" aria-pressed="false">Cathode Ray Dude</button>
    <button class="ent-chip" type="button" data-topic="Coding with John" data-creator="Coding with John" data-channel="UC42pOSNg804f1wCcj7qL0mA" aria-pressed="false">Coding with John</button>
    <button class="ent-chip" type="button" data-topic="Computer Clan" data-creator="Computer Clan" data-channel="UCQ6fPy9wr7qnMxAbFOGBaLw" aria-pressed="false">Computer Clan</button>
    <button class="ent-chip" type="button" data-topic="Created Tech" data-creator="Created Tech" data-channel="UCUq3Rn72jfQ-86CaCxj7XzA" aria-pressed="false">Created Tech</button>
    <button class="ent-chip" type="button" data-topic="Curtis Judd" data-creator="Curtis Judd" data-channel="UC9Tyxi96fEu0ho4mlxOEdOQ" aria-pressed="false">Curtis Judd</button>
    <button class="ent-chip" type="button" data-topic="Dunna Did It" data-creator="Dunna Did It" data-channel="UCggNA4H83bsC3NAmqczZCGg" aria-pressed="false">Dunna Did It</button>
    <button class="ent-chip" type="button" data-topic="Electronics Repair School" data-creator="Electronics Repair School" data-channel="UCooKQlg-HZ0PFAPc4Ymg3RA" aria-pressed="false">Electronics Repair School</button>
    <button class="ent-chip" type="button" data-topic="Game Sack" data-creator="Game Sack" data-channel="UCT6LaAC9VckZYJUzutUW3PQ" aria-pressed="false">Game Sack</button>
    <button class="ent-chip" type="button" data-topic="Gerald Undone" data-creator="Gerald Undone" data-channel="UC09qASY4ixFS-KXIH6Nw0rg" aria-pressed="false">Gerald Undone</button>
    <button class="ent-chip" type="button" data-topic="Hayls World" data-creator="Hayls World" data-channel="UCIxLxlan8q9WA7sjuq6LdTQ" aria-pressed="false">Hayls World</button>
    <button class="ent-chip" type="button" data-topic="JKFilms" data-creator="jkfilms" data-channel="UCuDj8px7Bjj4XlxB0CZNeFQ" aria-pressed="false">JKFilms</button>
    <button class="ent-chip" type="button" data-topic="Joshua Bardwell" data-creator="Joshua Bardwell" data-channel="UCX3eufnI7A2I7IkKHZn8KSQ" aria-pressed="false">Joshua Bardwell</button>
    <button class="ent-chip" type="button" data-topic="Learn Electronics Repair" data-creator="Learn Electronics Repair" data-channel="UCFX1Z9N6aPWuCN_KR8UZ2vg" aria-pressed="false">Learn Electronics Repair</button>
    <button class="ent-chip" type="button" data-topic="Mark Ellis Reviews" data-creator="Mark Ellis Reviews" data-channel="UCwwuSBYcErVlOpveYubHv4g" aria-pressed="false">Mark Ellis Reviews</button>
    <button class="ent-chip" type="button" data-topic="MetalJesusRocks" data-creator="MetalJesusRocks" data-channel="UCEFymXY4eFCo_AchSpxwyrg" aria-pressed="false">MetalJesusRocks</button>
    <button class="ent-chip" type="button" data-topic="My Mate VINCE" data-creator="My Mate VINCE" data-channel="UChY9Cgv-iyPDvf1Bkyx20OQ" aria-pressed="false">My Mate VINCE</button>
    <button class="ent-chip" type="button" data-topic="Nick Ackerman" data-creator="Nick Ackerman" data-channel="UCWsEZ9v1KC8b5VYjYbEewJA" aria-pressed="false">Nick Ackerman</button>
    <button class="ent-chip" type="button" data-topic="NorthridgeFix" data-creator="NorthridgeFix" data-channel="UCLaXgfNlVxY149shiA1pykQ" aria-pressed="false">NorthridgeFix</button>
    <button class="ent-chip" type="button" data-topic="Paul McWhorter" data-creator="Paul McWhorter" data-channel="UCfYfK0tzHZTpNFrc_NDKfTA" aria-pressed="false">Paul McWhorter</button>
    <button class="ent-chip" type="button" data-topic="PhilsComputerLab" data-creator="PhilsComputerLab" data-channel="UCj9IJ2QvygoBJKSOnUgXIRA" aria-pressed="false">PhilsComputerLab</button>
    <button class="ent-chip" type="button" data-topic="Rene Ritchie" data-creator="Rene Ritchie" data-channel="UCLBHPoY3NugnZYURxln3fKQ" aria-pressed="false">Rene Ritchie</button>
    <button class="ent-chip" type="button" data-topic="Sam Beckman" data-creator="Sam Beckman" data-channel="UC_1awbvccFZOnVRjAIkCG7Q" aria-pressed="false">Sam Beckman</button>
    <button class="ent-chip" type="button" data-topic="StezStix Fix" data-creator="StezStix Fix?" data-channel="UCTjmLCEVb9r1OpFDJMMWyIw" aria-pressed="false">StezStix Fix</button>
    <button class="ent-chip" type="button" data-topic="Tailosive Tech" data-creator="Tailosive Tech" data-channel="UCa962e5dqRMO1nUldwaaRMw" aria-pressed="false">Tailosive Tech</button>
    <button class="ent-chip" type="button" data-topic="Tech Spurt" data-creator="Tech Spurt" data-channel="UCVLN0tY51ewH44wUtx3YZTA" aria-pressed="false">Tech Spurt</button>
    <button class="ent-chip" type="button" data-topic="TechOdyssey" data-creator="TechOdyssey" data-channel="UClXdQLTwoi_hOP_36EtdF1g" aria-pressed="false">TechOdyssey</button>
    <button class="ent-chip" type="button" data-topic="The 8-Bit Guy" data-creator="The 8-Bit Guy" data-channel="UC8uT9cgJorJPWu7ITLGo9Ww" aria-pressed="false">The 8-Bit Guy</button>
    <button class="ent-chip" type="button" data-topic="The Linux Experiment" data-creator="The Linux Experiment" data-channel="UC5UAwBUum7CPN5buc-_N1Fw" aria-pressed="false">The Linux Experiment</button>
    <button class="ent-chip" type="button" data-topic="TheBuffNerds" data-creator="TheBuffNerds" data-channel="UChctOfCfk0EW6hKiblbI-3w" aria-pressed="false">TheBuffNerds</button>
    <button class="ent-chip" type="button" data-topic="TheUnlockr" data-creator="TheUnlockr" data-channel="UCaDBRJTQhIg_QhCkW7SxWGQ" aria-pressed="false">TheUnlockr</button>
    <button class="ent-chip" type="button" data-topic="Think Media" data-creator="thinkmedia" data-channel="UCjN5T8kmUBHcmLnO3Tobshg" aria-pressed="false">Think Media</button>
    <button class="ent-chip" type="button" data-topic="This Does Not Compute" data-creator="This Does Not Compute" data-channel="UCEp20NgOZHmgWdbQdHSxgjw" aria-pressed="false">This Does Not Compute</button>
    <button class="ent-chip" type="button" data-topic="TronicsFix" data-creator="TronicsFix" data-channel="UCfOrKQtC1tDfGf_fFVb8pYw" aria-pressed="false">TronicsFix</button>
    <!-- More creators (batch 4): Gaming and streaming -->
    <button class="ent-chip" type="button" data-topic="Call Me Kevin" data-creator="Call Me Kevin" data-channel="UCdoPCztTOW7BJUPk2h5ttXA" aria-pressed="false">Call Me Kevin</button>
    <button class="ent-chip" type="button" data-topic="ChessNetwork" data-creator="ChessNetwork" data-channel="UCCDOQrpqLqKVcTCKzqarxLg" aria-pressed="false">ChessNetwork</button>
    <button class="ent-chip" type="button" data-topic="DangerouslyFunny" data-creator="DangerouslyFunny" data-channel="UCudlnfkmb1LgK4tSgctPNOQ" aria-pressed="false">DangerouslyFunny</button>
    <button class="ent-chip" type="button" data-topic="Eddy Burback" data-creator="Eddy Burback" data-channel="UCuo9VyowIT-ljA5G2ZuC6Yw" aria-pressed="false">Eddy Burback</button>
    <button class="ent-chip" type="button" data-topic="Fundy" data-creator="Fundy" data-channel="UCCE5NVlm0FhbunMMBT48WAw" aria-pressed="false">Fundy</button>
    <button class="ent-chip" type="button" data-topic="GrayStillPlays" data-creator="GrayStillPlays" data-channel="UCzEy7pi3B7TIS9cn_sdKK9A" aria-pressed="false">GrayStillPlays</button>
    <button class="ent-chip" type="button" data-topic="jessetc" data-creator="jessetc" data-channel="UCoM6RHJ7ljHemLzkf3hBPOQ" aria-pressed="false">jessetc</button>
    <button class="ent-chip" type="button" data-topic="KayKayEs" data-creator="KayKayEs" data-channel="UCTJ9UdxgviahZsedT98GOOQ" aria-pressed="false">KayKayEs</button>
    <button class="ent-chip" type="button" data-topic="Lethamyr" data-creator="Lethamyr" data-channel="UCkNYoWK1LqjFhxYI6BM_kOA" aria-pressed="false">Lethamyr</button>
    <button class="ent-chip" type="button" data-topic="LordMinion777" data-creator="LordMinion777" data-channel="UCOTiOsMISuYcYV7aV-4z-Rw" aria-pressed="false">LordMinion777</button>
    <button class="ent-chip" type="button" data-topic="Macie Jay" data-creator="Macie Jay" data-channel="UC4Z78mWMtyeHN8EjBbgufNw" aria-pressed="false">Macie Jay</button>
    <button class="ent-chip" type="button" data-topic="Magic The Noah" data-creator="Magic The Noah" data-channel="UCYqsJbDDngvxb_rbHzHpYGA" aria-pressed="false">Magic The Noah</button>
    <button class="ent-chip" type="button" data-topic="martincitopants" data-creator="martincitopants" data-channel="UCcnci5vbpLJ-rh_V9yXwawg" aria-pressed="false">martincitopants</button>
    <button class="ent-chip" type="button" data-topic="Matt Lowne" data-creator="Matt Lowne" data-channel="UCiW7-IEQCTqS9l7223whHZA" aria-pressed="false">Matt Lowne</button>
    <button class="ent-chip" type="button" data-topic="Muyskerm" data-creator="muyskerm" data-channel="UC-bHiUvc7-Ru9R8CMkIUlpg" aria-pressed="false">Muyskerm</button>
    <button class="ent-chip" type="button" data-topic="NICKMERCS" data-creator="NICKMERCS" data-channel="UCDvm7YoLE5r3ZZ6MWyD2vGQ" aria-pressed="false">NICKMERCS</button>
    <button class="ent-chip" type="button" data-topic="No Rolls Barred" data-creator="No Rolls Barred" data-channel="UC5UQPZe-8v4_UP1uxi4Mv6A" aria-pressed="false">No Rolls Barred</button>
    <button class="ent-chip" type="button" data-topic="PaymoneyWubby" data-creator="PaymoneyWubby" data-channel="UC4P1wf7gNZ1A19xNw863KwQ" aria-pressed="false">PaymoneyWubby</button>
    <button class="ent-chip" type="button" data-topic="Putther" data-creator="Putther" data-channel="UCHWAE_BskZzmlq7KYhbO7xA" aria-pressed="false">Putther</button>
    <button class="ent-chip" type="button" data-topic="rSlash" data-creator="rSlash" data-channel="UC0-swBG9Ne0Vh4OuoJ2bjbA" aria-pressed="false">rSlash</button>
    <button class="ent-chip" type="button" data-topic="RTGame" data-creator="RTGame" data-channel="UCRC6cNamj9tYAO6h_RXd5xA" aria-pressed="false">RTGame</button>
    <button class="ent-chip" type="button" data-topic="Shut Up &amp; Sit Down" data-creator="Shut Up &amp; Sit Down" data-channel="UCyRhIGDUKdIOw07Pd8pHxCw" aria-pressed="false">Shut Up &amp; Sit Down</button>
    <button class="ent-chip" type="button" data-topic="SomeOrdinaryGamers" data-creator="SomeOrdinaryGamers" data-channel="UCtMVHI3AJD4Qk4hcbZnI9ZQ" aria-pressed="false">SomeOrdinaryGamers</button>
    <button class="ent-chip" type="button" data-topic="Ted Nivison" data-creator="Ted Nivison" data-channel="UCJGgP4txIUr_7JTDvOGVQrA" aria-pressed="false">Ted Nivison</button>
    <button class="ent-chip" type="button" data-topic="The Spiffing Brit" data-creator="The Spiffing Brit" data-channel="UCRHXUZ0BxbkU2MYZgsuFgkQ" aria-pressed="false">The Spiffing Brit</button>
    <!-- More creators (batch 4): Chess and games -->
    <button class="ent-chip" type="button" data-topic="Magnus Carlsen" data-creator="Magnus Carlsen" data-channel="UCbdcpQ5uPPymv7Ea0nnFfOw" aria-pressed="false">Magnus Carlsen</button>
    <!-- More creators (batch 4): Science and learning -->
    <button class="ent-chip" type="button" data-topic="Animagraffs" data-creator="Animagraffs" data-channel="UCnZeeKO8qVdtkrA4-uKhtTw" aria-pressed="false">Animagraffs</button>
    <button class="ent-chip" type="button" data-topic="Atlas Pro" data-creator="atlaspro" data-channel="UC5xjDrmnS9CAOxSdRtSkVig" aria-pressed="false">Atlas Pro</button>
    <button class="ent-chip" type="button" data-topic="Ben G Thomas" data-creator="Ben G Thomas" data-channel="UCDSzwZqgtJEnUzacq3ddoOQ" aria-pressed="false">Ben G Thomas</button>
    <button class="ent-chip" type="button" data-topic="blackpenredpen" data-creator="blackpenredpen" data-channel="UC_SvYP0k05UKiJ_2ndB02IA" aria-pressed="false">blackpenredpen</button>
    <button class="ent-chip" type="button" data-topic="Branch Education" data-creator="Branch Education" data-channel="UCdp4_l1vPmpN-gDbUwhaRUQ" aria-pressed="false">Branch Education</button>
    <button class="ent-chip" type="button" data-topic="Dreaming Spanish" data-creator="Dreaming Spanish" data-channel="UCouyFdE9-Lrjo3M_2idKq1A" aria-pressed="false">Dreaming Spanish</button>
    <button class="ent-chip" type="button" data-topic="Fall of Civilizations" data-creator="Fall of Civilizations" data-channel="UCT6Y5JJPKe_JDMivpKgVXew" aria-pressed="false">Fall of Civilizations</button>
    <button class="ent-chip" type="button" data-topic="Freya Holmér" data-creator="Freya Holmér" data-channel="UC7M-Wz4zK8oikt6ATcoTwBA" aria-pressed="false">Freya Holmér</button>
    <button class="ent-chip" type="button" data-topic="Invicta" data-creator="Invicta" data-channel="UC7GpiX9uHDyoKMka_Z8cq1A" aria-pressed="false">Invicta</button>
    <button class="ent-chip" type="button" data-topic="Japanese Ammo with Misa" data-creator="Japanese Ammo with Misa" data-channel="UCBSyd8tXJoEJKIXfrwkPdbA" aria-pressed="false">Japanese Ammo with Misa</button>
    <button class="ent-chip" type="button" data-topic="Jared Owen" data-creator="Jared Owen" data-channel="UCbsfyGlrjrKQC0gbzK0-EiA" aria-pressed="false">Jared Owen</button>
    <button class="ent-chip" type="button" data-topic="Leios" data-creator="Leios" data-channel="UCd0dc7kQA1FUpJ76o1EjLqQ" aria-pressed="false">Leios</button>
    <button class="ent-chip" type="button" data-topic="Mathologer" data-creator="Mathologer" data-channel="UC1_uAIS3r8Vu6JjXWvastJg" aria-pressed="false">Mathologer</button>
    <button class="ent-chip" type="button" data-topic="Moth Light Media" data-creator="mothlightmedia" data-channel="UCK7wbuWvYmJhSUPtfjEEYOw" aria-pressed="false">Moth Light Media</button>
    <button class="ent-chip" type="button" data-topic="NancyPi" data-creator="NancyPi" data-channel="UCRGXV1QlxZ8aucmE45tRx8w" aria-pressed="false">NancyPi</button>
    <button class="ent-chip" type="button" data-topic="Paleo Analysis" data-creator="Paleo Analysis" data-channel="UCQoaCXh2vU2_qeUDt25LY-Q" aria-pressed="false">Paleo Analysis</button>
    <button class="ent-chip" type="button" data-topic="PBS Origins" data-creator="PBS Origins" data-channel="UCiB8h9jD2Mlxx96ZFnGDSJw" aria-pressed="false">PBS Origins</button>
    <button class="ent-chip" type="button" data-topic="Eugene Khutoryansky" data-creator="Physics Videos by Eugene Khutoryansky" data-channel="UCJ0yBou72Lz9fqeMXh9mkog" aria-pressed="false">Eugene Khutoryansky</button>
    <button class="ent-chip" type="button" data-topic="Professor Dave Explains" data-creator="Professor Dave Explains" data-channel="UC0cd_-e49hZpWLH3UIwoWRA" aria-pressed="false">Professor Dave Explains</button>
    <button class="ent-chip" type="button" data-topic="SciShow Space" data-creator="SciShow Space" data-channel="UCrMePiHCWG4Vwqv3t7W9EFg" aria-pressed="false">SciShow Space</button>
    <button class="ent-chip" type="button" data-topic="Seeker" data-creator="Seeker" data-channel="UCzWQYUVCpZqtN93H8RR44Qw" aria-pressed="false">Seeker</button>
    <button class="ent-chip" type="button" data-topic="Shadiversity" data-creator="Shadiversity" data-channel="UCkmMACUKpQeIxN9D9ARli1Q" aria-pressed="false">Shadiversity</button>
    <button class="ent-chip" type="button" data-topic="The Histocrat" data-creator="The Histocrat" data-channel="UCSwFnHpDt-lZgR_7Sqisi6A" aria-pressed="false">The Histocrat</button>
    <button class="ent-chip" type="button" data-topic="The Math Sorcerer" data-creator="The Math Sorcerer" data-channel="UCr7lmzIk63PZnBw3bezl-Mg" aria-pressed="false">The Math Sorcerer</button>
    <button class="ent-chip" type="button" data-topic="TierZoo" data-creator="TierZoo" data-channel="UCHsRtomD4twRf5WVHHk-cMw" aria-pressed="false">TierZoo</button>
    <button class="ent-chip" type="button" data-topic="Two Cents" data-creator="Two Cents" data-channel="UCL8w_A8p8P1HWI3k6PR5Z6w" aria-pressed="false">Two Cents</button>
    <button class="ent-chip" type="button" data-topic="udiprod" data-creator="udiprod" data-channel="UCcf4LQogGFtYzPhq05uHE4g" aria-pressed="false">udiprod</button>
    <button class="ent-chip" type="button" data-topic="Voices of the Past" data-creator="Voices of the Past" data-channel="UCqoGR_EedlhKDVuWNwYWRbg" aria-pressed="false">Voices of the Past</button>
    <button class="ent-chip" type="button" data-topic="Welch Labs" data-creator="Welch Labs" data-channel="UConVfxXodg78Tzh5nNu85Ew" aria-pressed="false">Welch Labs</button>
    <button class="ent-chip" type="button" data-topic="Zoe.languages" data-creator="Zoe.languages" data-channel="UCRAltBg8Fp5c1-RbAXzk4LQ" aria-pressed="false">Zoe.languages</button>
    <!-- More creators (batch 4): Cooking and food -->
    <button class="ent-chip" type="button" data-topic="Andrew Zimmern" data-creator="Andrew Zimmern" data-channel="UCkVH5ptWb6zcPT3zxeupWxA" aria-pressed="false">Andrew Zimmern</button>
    <button class="ent-chip" type="button" data-topic="Benjamin the Baker" data-creator="benjaminthebaker" data-channel="UCGN9HEkvzwThiev64LFaLXg" aria-pressed="false">Benjamin the Baker</button>
    <button class="ent-chip" type="button" data-topic="Bobby Flay" data-creator="bobbyflay" data-channel="UCPa7bgzC7--bnVj1kXlFGDQ" aria-pressed="false">Bobby Flay</button>
    <button class="ent-chip" type="button" data-topic="Brennen Taylor" data-creator="Brennen Taylor" data-channel="UCj0lRqUVkLgTpHZxzyionQw" aria-pressed="false">Brennen Taylor</button>
    <button class="ent-chip" type="button" data-topic="Carl is cooking" data-creator="Carl is cooking" data-channel="UCC4alo9gA8is4zXfAImf45Q" aria-pressed="false">Carl is cooking</button>
    <button class="ent-chip" type="button" data-topic="Carleigh Bodrug" data-creator="Carleigh Bodrug" data-channel="UCiE57zg8KxrZpV_eWMjluVA" aria-pressed="false">Carleigh Bodrug</button>
    <button class="ent-chip" type="button" data-topic="Chef Ivan" data-creator="Chef Ivan" data-channel="UCTIZDoUS7576-KxyxgLPoFw" aria-pressed="false">Chef Ivan</button>
    <button class="ent-chip" type="button" data-topic="Chef Jean-Pierre" data-creator="Chef Jean-Pierre" data-channel="UCLGNeElk4sNgzUrZr0c9krA" aria-pressed="false">Chef Jean-Pierre</button>
    <button class="ent-chip" type="button" data-topic="Cooking Con Claudia" data-creator="Cooking Con Claudia" data-channel="UC0tVWRw4aNoVqXaobA8E_Ig" aria-pressed="false">Cooking Con Claudia</button>
    <button class="ent-chip" type="button" data-topic="Cooking With Morgane" data-creator="Cooking With Morgane" data-channel="UCNEc_HZcuANLciHMUcosKnA" aria-pressed="false">Cooking With Morgane</button>
    <button class="ent-chip" type="button" data-topic="Elisa&#x27;s Cooking Recipes" data-creator="Elisa&#x27;s Cooking Recipes" data-channel="UChlkZNS76JcV5zYxsENucxg" aria-pressed="false">Elisa&#x27;s Cooking Recipes</button>
    <button class="ent-chip" type="button" data-topic="Giada De Laurentiis" data-creator="giadadelaurentiis" data-channel="UC4E1dWJidMkpxNqv310CJfg" aria-pressed="false">Giada De Laurentiis</button>
    <button class="ent-chip" type="button" data-topic="Hercules Candy" data-creator="Hercules Candy" data-channel="UCFV5pMEsfMP8duOumA8klmA" aria-pressed="false">Hercules Candy</button>
    <button class="ent-chip" type="button" data-topic="Julius Fiedler" data-creator="Julius Fiedler" data-channel="UCD25pu-XyVbiuQNGLvctHDw" aria-pressed="false">Julius Fiedler</button>
    <button class="ent-chip" type="button" data-topic="Lidia Bastianich" data-creator="Lidia Bastianich" data-channel="UCaKGzfu_hg7NcRxjbZStTFg" aria-pressed="false">Lidia Bastianich</button>
    <button class="ent-chip" type="button" data-topic="Liezl Jayne Strydom" data-creator="Liezl Jayne Strydom" data-channel="UCK2d_KfjVPwh9gqoczQ9sSw" aria-pressed="false">Liezl Jayne Strydom</button>
    <button class="ent-chip" type="button" data-topic="Logan&#x27;s Candies" data-creator="Logan&#x27;s Candies" data-channel="UC0-MDaMDe7luPK1ryp7MLRQ" aria-pressed="false">Logan&#x27;s Candies</button>
    <button class="ent-chip" type="button" data-topic="Make Sushi 1" data-creator="Make Sushi 1" data-channel="UCosny7dI3LVZE-GWR1RKxsg" aria-pressed="false">Make Sushi 1</button>
    <button class="ent-chip" type="button" data-topic="Rachael Ray" data-creator="Rachael Ray" data-channel="UCmdcdcka_ZQXfoy3X1thrsQ" aria-pressed="false">Rachael Ray</button>
    <button class="ent-chip" type="button" data-topic="SweetAmbsCookies" data-creator="SweetAmbsCookies" data-channel="UC3I0VtPUgUkhLpggtt7iIpw" aria-pressed="false">SweetAmbsCookies</button>
    <button class="ent-chip" type="button" data-topic="The Doctor&#x27;s Kitchen" data-creator="The Doctor&#x27;s Kitchen" data-channel="UCDHTLhQbYlFnPBv-iLgFsQQ" aria-pressed="false">The Doctor&#x27;s Kitchen</button>
    <button class="ent-chip" type="button" data-topic="The Pioneer Woman" data-creator="The Pioneer Woman" data-channel="UCjtC-rfkJHdTUITycd604jA" aria-pressed="false">The Pioneer Woman</button>
    <button class="ent-chip" type="button" data-topic="Tim Laielli" data-creator="Tim Laielli" data-channel="UC_BoFBeorNkJnNdbtV7R5GA" aria-pressed="false">Tim Laielli</button>
    <button class="ent-chip" type="button" data-topic="Yeung Man Cooking" data-creator="Yeung Man Cooking" data-channel="UC5PH7ZmLciZZS5vX5HPusUw" aria-pressed="false">Yeung Man Cooking</button>
    <!-- More creators (batch 4): Travel -->
    <button class="ent-chip" type="button" data-topic="Fearless &amp; Far" data-creator="Fearless &amp; Far" data-channel="UC_DmOS_FBvO4H27U7X0OtRg" aria-pressed="false">Fearless &amp; Far</button>
    <button class="ent-chip" type="button" data-topic="Sailing Millennial Falcon" data-creator="Sailing Millennial Falcon" data-channel="UC-e4fYEUg2tVQ0NGL9oD1RQ" aria-pressed="false">Sailing Millennial Falcon</button>
    <!-- More creators (batch 4): Fitness and health -->
    <button class="ent-chip" type="button" data-topic="Alan Thrall" data-creator="Alan Thrall (Untamed Strength)" data-channel="UCRLOLGZl3-QTaJfLmAKgoAw" aria-pressed="false">Alan Thrall</button>
    <button class="ent-chip" type="button" data-topic="Anna McNulty" data-creator="Anna McNulty Stretches" data-channel="UC7W5j5Q96LTScaZSyuLFX8A" aria-pressed="false">Anna McNulty</button>
    <button class="ent-chip" type="button" data-topic="Buff Dudes" data-creator="Buff Dudes" data-channel="UCKf0UqBiCQI4Ol0To9V0pKQ" aria-pressed="false">Buff Dudes</button>
    <button class="ent-chip" type="button" data-topic="E3 Rehab" data-creator="E3 Rehab" data-channel="UCkb9jgRxR2D5bc1fSDofwtA" aria-pressed="false">E3 Rehab</button>
    <button class="ent-chip" type="button" data-topic="OmarIsuf" data-creator="OmarIsuf" data-channel="UCaHx0T1LWrVKWF1XfWWLSuw" aria-pressed="false">OmarIsuf</button>
    <button class="ent-chip" type="button" data-topic="PictureFit" data-creator="PictureFit" data-channel="UCadiU6WTKl65HUwEih1XLYg" aria-pressed="false">PictureFit</button>
    <button class="ent-chip" type="button" data-topic="ScottHermanFitness" data-creator="ScottHermanFitness" data-channel="UCEtMRF1ywKMc4sf3EXYyDzw" aria-pressed="false">ScottHermanFitness</button>
    <button class="ent-chip" type="button" data-topic="SeanNalewanyj" data-creator="SeanNalewanyj" data-channel="UC3nHsBfXNXSXRFWt_zt7l6A" aria-pressed="false">SeanNalewanyj</button>
    <button class="ent-chip" type="button" data-topic="VitruvianPhysique" data-creator="VitruvianPhysique" data-channel="UCAcQW_4qZ12wNt3T0M9b-Vw" aria-pressed="false">VitruvianPhysique</button>
    <!-- More creators (batch 4): Building, making and art -->
    <button class="ent-chip" type="button" data-topic="Ahmed Aldoori" data-creator="Ahmed Aldoori" data-channel="UCDyqxplQ3PQcCJhEW-GLgXg" aria-pressed="false">Ahmed Aldoori</button>
    <button class="ent-chip" type="button" data-topic="Bobby Chiu" data-creator="Bobby Chiu" data-channel="UCKfG25IfoxX8AT0JjmG2H0Q" aria-pressed="false">Bobby Chiu</button>
    <button class="ent-chip" type="button" data-topic="Eric Blows Glass" data-creator="Eric Blows Glass" data-channel="UC3dr1OM5SuoLint_-Q32POA" aria-pressed="false">Eric Blows Glass</button>
    <button class="ent-chip" type="button" data-topic="Garden Up" data-creator="Garden Up" data-channel="UC0nChSOqQbA6tAi8_K7pD_A" aria-pressed="false">Garden Up</button>
    <button class="ent-chip" type="button" data-topic="Hess Woodwork" data-creator="Hess Woodwork" data-channel="UC8VnXgg8hD4FXCJ1NZGkgwQ" aria-pressed="false">Hess Woodwork</button>
    <button class="ent-chip" type="button" data-topic="Japanese natural beekeeping" data-creator="Japanese natural beekeeping" data-channel="UCz-fe00ivfRUO9lP5e4bZsg" aria-pressed="false">Japanese natural beekeeping</button>
    <button class="ent-chip" type="button" data-topic="Kings Fine Woodworking" data-creator="Kings Fine Woodworking" data-channel="UCm8CRHDTfYNd1MemitETdbA" aria-pressed="false">Kings Fine Woodworking</button>
    <button class="ent-chip" type="button" data-topic="Marco Bucci" data-creator="Marco Bucci" data-channel="UCsDxB-CSMQ0Vu_hTag7-2UQ" aria-pressed="false">Marco Bucci</button>
    <button class="ent-chip" type="button" data-topic="Mr. Mrs. Bee Rescue" data-creator="Mr. Mrs. Bee Rescue" data-channel="UC_Z4iQnnTphiuypqe_qY4_Q" aria-pressed="false">Mr. Mrs. Bee Rescue</button>
    <button class="ent-chip" type="button" data-topic="Nerdwriter1" data-creator="Nerdwriter1" data-channel="UCJkMlOu7faDgqh4PfzbpLdg" aria-pressed="false">Nerdwriter1</button>
    <button class="ent-chip" type="button" data-topic="Sinix Design" data-creator="Sinix Design" data-channel="UCUQTqWAaSzhAKRanOpes1nA" aria-pressed="false">Sinix Design</button>
    <button class="ent-chip" type="button" data-topic="Terrace &amp; Gardening" data-creator="Terrace &amp; Gardening" data-channel="UCX58RgTIbu7_kfip8V09MoA" aria-pressed="false">Terrace &amp; Gardening</button>
    <button class="ent-chip" type="button" data-topic="The Art Assignment" data-creator="The Art Assignment" data-channel="UCmQThz1OLYt8mb2PU540LOA" aria-pressed="false">The Art Assignment</button>
    <!-- More creators (batch 4): Art, beauty and style -->
    <button class="ent-chip" type="button" data-topic="Ali Andreea" data-creator="Ali Andreea" data-channel="UCcng5aBy0ZmX7g2PfHf4gJA" aria-pressed="false">Ali Andreea</button>
    <button class="ent-chip" type="button" data-topic="Hindash" data-creator="Hindash" data-channel="UCs7hbbgJFer2AcKtwAV5Bwg" aria-pressed="false">Hindash</button>
    <button class="ent-chip" type="button" data-topic="Marlena Stell" data-creator="Marlena Stell" data-channel="UCE1BqH-72EBs-siTbDAjOGQ" aria-pressed="false">Marlena Stell</button>
    <button class="ent-chip" type="button" data-topic="Milabu" data-creator="Milabu" data-channel="UC6-wCxc9nHUEB9srfgUslNg" aria-pressed="false">Milabu</button>
    <button class="ent-chip" type="button" data-topic="Shaaanxo" data-creator="Shaaanxo" data-channel="UCMpOz2KEfkSdd5JeIJh_fxw" aria-pressed="false">Shaaanxo</button>
    <button class="ent-chip" type="button" data-topic="sophdoeslife" data-creator="sophdoeslife" data-channel="UC4X_adKmAQoBItCF0JWj_Hg" aria-pressed="false">sophdoeslife</button>
    <!-- More creators (batch 4): Music -->
    <button class="ent-chip" type="button" data-topic="331Erock" data-creator="331Erock" data-channel="UCtJVZjY6xsZUV-sYdcIFpZw" aria-pressed="false">331Erock</button>
    <button class="ent-chip" type="button" data-topic="BassBuzz" data-creator="BassBuzz" data-channel="UCeD9_tDVA1wvqv1IF9QyP-A" aria-pressed="false">BassBuzz</button>
    <button class="ent-chip" type="button" data-topic="CharlesBerthoud" data-creator="CharlesBerthoud" data-channel="UCAi_uNeDWRXj8C8yw358gWw" aria-pressed="false">CharlesBerthoud</button>
    <button class="ent-chip" type="button" data-topic="DØVYDAS" data-creator="DØVYDAS" data-channel="UCMuMtNL3bLLEJ__u0kuEb-A" aria-pressed="false">DØVYDAS</button>
    <button class="ent-chip" type="button" data-topic="FamilyJules" data-creator="FamilyJules" data-channel="UCuHqzxSxw1nzoVvDRI8bCBw" aria-pressed="false">FamilyJules</button>
    <button class="ent-chip" type="button" data-topic="Fluff" data-creator="Fluff" data-channel="UCOv2b9llP2M3fJYaHJIh0iA" aria-pressed="false">Fluff</button>
    <button class="ent-chip" type="button" data-topic="kylelandry" data-creator="kylelandry" data-channel="UCk0UErv9b4Hn5ucNNjqD1UQ" aria-pressed="false">kylelandry</button>
    <button class="ent-chip" type="button" data-topic="LittleVMills" data-creator="LittleVMills" data-channel="UCkRByFN6eWfRjUH0MajJhBw" aria-pressed="false">LittleVMills</button>
    <button class="ent-chip" type="button" data-topic="Nahre Sol" data-creator="Nahre Sol" data-channel="UC8R8FRt1KcPiR-rtAflXmeg" aria-pressed="false">Nahre Sol</button>
    <button class="ent-chip" type="button" data-topic="Nik Nocturnal" data-creator="Nik Nocturnal" data-channel="UCLhcQ0bBZTLipRJ7D42Riow" aria-pressed="false">Nik Nocturnal</button>
    <button class="ent-chip" type="button" data-topic="Ola Englund" data-creator="Ola Englund" data-channel="UCfWdGyZaZODBPQc9Lu0y6aw" aria-pressed="false">Ola Englund</button>
    <button class="ent-chip" type="button" data-topic="Rabea Massaad" data-creator="Rabea Massaad" data-channel="UCuVDigtKhrCVwNDc76KnPUA" aria-pressed="false">Rabea Massaad</button>
    <button class="ent-chip" type="button" data-topic="RichaadEB" data-creator="RichaadEB" data-channel="UCPM1bCbT-dVAHAEIpUUpVLQ" aria-pressed="false">RichaadEB</button>
    <button class="ent-chip" type="button" data-topic="Steve Terreberry" data-creator="Steve Terreberry" data-channel="UCl16xaNY2arX3OzZBvTlsPQ" aria-pressed="false">Steve Terreberry</button>
    <button class="ent-chip" type="button" data-topic="Toms Mucenieks" data-creator="Toms Mucenieks" data-channel="UCfWXf5EvbPUxrN7vFDspDQQ" aria-pressed="false">Toms Mucenieks</button>
    <!-- More creators (batch 4): Comedy and entertainment -->
    <button class="ent-chip" type="button" data-topic="Horrible Histories" data-creator="Horrible Histories" data-channel="UCUNYSwNARexFwxXp3oPAtvg" aria-pressed="false">Horrible Histories</button>
    <button class="ent-chip" type="button" data-topic="Tabbes" data-creator="Tabbes" data-channel="UCDQBZcjYKP1J1Nu-Y0_D37Q" aria-pressed="false">Tabbes</button>
    <button class="ent-chip" type="button" data-topic="Terrible Writing Advice" data-creator="Terrible Writing Advice" data-channel="UC3ogrx6d9oohf6D42G44j1A" aria-pressed="false">Terrible Writing Advice</button>
    <button class="ent-chip" type="button" data-topic="The Book Leo" data-creator="The Book Leo" data-channel="UCkSMDOtrKr43OGSSmKnx6tQ" aria-pressed="false">The Book Leo</button>
    <button class="ent-chip" type="button" data-topic="Totally Not Mark" data-creator="Totally Not Mark" data-channel="UCv3LuuW8auzYw1SdLmiLRAw" aria-pressed="false">Totally Not Mark</button>
    <!-- More creators (batch 4): Sports -->
    <button class="ent-chip" type="button" data-topic="The Modern Martial Artist" data-creator="The Modern Martial Artist" data-channel="UC1MHbPo9A_TcNH0fZ7ezARw" aria-pressed="false">The Modern Martial Artist</button>
    <!-- More creators (batch 4): Cars and transport -->
    <button class="ent-chip" type="button" data-topic="coldwarmotors" data-creator="coldwarmotors" data-channel="UCoculxk4_H8XzjPS_zbYUpQ" aria-pressed="false">coldwarmotors</button>
    <button class="ent-chip" type="button" data-topic="Finnegan&#x27;s Garage" data-creator="Finnegan&#x27;s Garage" data-channel="UC1IdPylqngGiuHFLJqHbG_g" aria-pressed="false">Finnegan&#x27;s Garage</button>
    <button class="ent-chip" type="button" data-topic="Junkyard Digs" data-creator="Junkyard Digs" data-channel="UCS87-wYrvmexsLkBj0jhrnQ" aria-pressed="false">Junkyard Digs</button>
    <button class="ent-chip" type="button" data-topic="Pole Barn Garage" data-creator="Pole Barn Garage" data-channel="UCAGExNmJq8PGxhGSAHqursA" aria-pressed="false">Pole Barn Garage</button>
    <button class="ent-chip" type="button" data-topic="ThatDudeinBlue" data-creator="ThatDudeinBlue" data-channel="UCvLaRcvwQq4RCX-ER_zEG5w" aria-pressed="false">ThatDudeinBlue</button>
    <button class="ent-chip" type="button" data-topic="The Fast Lane Truck" data-creator="The Fast Lane Truck" data-channel="UCO-85LYfB61OP4SRAgpfncw" aria-pressed="false">The Fast Lane Truck</button>
    <button class="ent-chip" type="button" data-topic="ThunderHead289" data-creator="ThunderHead289" data-channel="UC7ssYyYxo88laKkU0tW9j9A" aria-pressed="false">ThunderHead289</button>
    <button class="ent-chip" type="button" data-topic="Uncle Tony&#x27;s Garage" data-creator="Uncle Tony&#x27;s Garage" data-channel="UC9SzQNYLqsPQGY_nbHogDDw" aria-pressed="false">Uncle Tony&#x27;s Garage</button>
    <button class="ent-chip" type="button" data-topic="Vice Grip Garage" data-creator="Vice Grip Garage" data-channel="UCsfu-jdkX2_v2t3_igVQebg" aria-pressed="false">Vice Grip Garage</button>
    <!-- More creators (batch 4): Animals and pets -->
    <button class="ent-chip" type="button" data-topic="Girl With The Dogs 2" data-creator="Girl With The Dogs 2" data-channel="UC94iuT0ABFJYZD1L20wvY7w" aria-pressed="false">Girl With The Dogs 2</button>
    <button class="ent-chip" type="button" data-topic="Tom Davis Dog Training" data-creator="Tom Davis Dog Training" data-channel="UC-TFajjG5CMAmUrJG1ONtKQ" aria-pressed="false">Tom Davis Dog Training</button>
    <button class="ent-chip" type="button" data-topic="Veterinary Secrets" data-creator="Veterinary Secrets" data-channel="UCSmxWfvW7XE7lX7YeJ5LBZw" aria-pressed="false">Veterinary Secrets</button>
    <!-- More creators (batch 4): Money and business -->
    <button class="ent-chip" type="button" data-topic="All-In Podcast" data-creator="All-In Podcast" data-channel="UCESLZhusAkFfsNsApnjF_Cg" aria-pressed="false">All-In Podcast</button>
    <!-- More creators (batch 5): Tech and photo -->
    <button class="ent-chip" type="button" data-topic="51 Drones" data-creator="51 Drones" data-channel="UCTFq5NuT2iFZ1ROe7lpr8eg" aria-pressed="false">51 Drones</button>
    <button class="ent-chip" type="button" data-topic="Allen Pan" data-creator="Allen Pan" data-channel="UCVS89U86PwqzNkK2qYNbk5A" aria-pressed="false">Allen Pan</button>
    <button class="ent-chip" type="button" data-topic="Articulated Robotics" data-creator="Articulated Robotics" data-channel="UCx9vSJTSZGFrErfPtut5GNQ" aria-pressed="false">Articulated Robotics</button>
    <button class="ent-chip" type="button" data-topic="Ask Your Computer Guy" data-creator="Ask Your Computer Guy" data-channel="UCes1l5f4ss6eQEl9oM3qRbg" aria-pressed="false">Ask Your Computer Guy</button>
    <button class="ent-chip" type="button" data-topic="Beyond Coding" data-creator="Beyond Coding" data-channel="UCdMz6KKEDW_1Qqas-ya7S6w" aria-pressed="false">Beyond Coding</button>
    <button class="ent-chip" type="button" data-topic="Drone My Life" data-creator="Drone My Life" data-channel="UCh6STjEd1d2mu8ufiC9USfw" aria-pressed="false">Drone My Life</button>
    <button class="ent-chip" type="button" data-topic="Kenny Yip Coding" data-creator="Kenny Yip Coding" data-channel="UCdZQlE28wAgm6SKX_u9_L-Q" aria-pressed="false">Kenny Yip Coding</button>
    <button class="ent-chip" type="button" data-topic="NickFPV" data-creator="NickFPV" data-channel="UCSLpjTdwmAM701Dz9semGuA" aria-pressed="false">NickFPV</button>
    <button class="ent-chip" type="button" data-topic="Photography Online" data-creator="Photography Online" data-channel="UCPGVcUjuoNmZopQcMsoo1Ww" aria-pressed="false">Photography Online</button>
    <button class="ent-chip" type="button" data-topic="Switched to Linux" data-creator="Switched to Linux" data-channel="UCoryWpk4QVYKFCJul9KBdyw" aria-pressed="false">Switched to Linux</button>
    <button class="ent-chip" type="button" data-topic="Tech Ingredients" data-creator="Tech Ingredients" data-channel="UCVSHXNNBitaPd5lYz48--yg" aria-pressed="false">Tech Ingredients</button>
    <button class="ent-chip" type="button" data-topic="The Linux Cast" data-creator="The Linux Cast" data-channel="UCylGUf9BvQooEFjgdNudoQg" aria-pressed="false">The Linux Cast</button>
    <button class="ent-chip" type="button" data-topic="The Thought Emporium" data-creator="The Thought Emporium" data-channel="UCV5vCi3jPJdURZwAOO_FNfQ" aria-pressed="false">The Thought Emporium</button>
    <button class="ent-chip" type="button" data-topic="Thomas Brush" data-creator="Thomas Brush" data-channel="UCuHVjteDW9tCb8QqMrtGvwQ" aria-pressed="false">Thomas Brush</button>
    <!-- More creators (batch 5): Gaming and streaming -->
    <button class="ent-chip" type="button" data-topic="Ant Dude" data-creator="Ant Dude" data-channel="UCI5t2eg-GXunn24Pmpas5OQ" aria-pressed="false">Ant Dude</button>
    <button class="ent-chip" type="button" data-topic="Arlo" data-creator="arlo" data-channel="UCOeO8mvwhgbnHo1yArSd8FQ" aria-pressed="false">Arlo</button>
    <button class="ent-chip" type="button" data-topic="Brutalmoose" data-creator="brutalmoose" data-channel="UC18ju52OET36bdewLRHzPdQ" aria-pressed="false">Brutalmoose</button>
    <button class="ent-chip" type="button" data-topic="Caddicarus" data-creator="Caddicarus" data-channel="UCOkL7q2SeGZeZuj22njMYEA" aria-pressed="false">Caddicarus</button>
    <button class="ent-chip" type="button" data-topic="Civvie 11" data-creator="Civvie 11" data-channel="UC21uZkfXpT8rPY-gPgMiCwA" aria-pressed="false">Civvie 11</button>
    <button class="ent-chip" type="button" data-topic="MandaloreGaming" data-creator="MandaloreGaming" data-channel="UClOGLGPOqlAiLmOvXW5lKbw" aria-pressed="false">MandaloreGaming</button>
    <button class="ent-chip" type="button" data-topic="MTGGoldfish" data-creator="MTGGoldfish" data-channel="UCZAZTSd0xnor7hJFmINIBIw" aria-pressed="false">MTGGoldfish</button>
    <button class="ent-chip" type="button" data-topic="NakeyJakey" data-creator="NakeyJakey" data-channel="UCSdma21fnJzgmPodhC9SJ3g" aria-pressed="false">NakeyJakey</button>
    <button class="ent-chip" type="button" data-topic="Nitro Rad" data-creator="Nitro Rad" data-channel="UC-3J5xNrAbTLbU1gN8mMpOA" aria-pressed="false">Nitro Rad</button>
    <button class="ent-chip" type="button" data-topic="PeanutButterGamer" data-creator="PeanutButterGamer" data-channel="UCRBkeMoYX02w-0qVIKNkruw" aria-pressed="false">PeanutButterGamer</button>
    <button class="ent-chip" type="button" data-topic="RagnarRox" data-creator="RagnarRox" data-channel="UCnYzN6Xwo1lF732weGt4nGg" aria-pressed="false">RagnarRox</button>
    <button class="ent-chip" type="button" data-topic="Raycevick" data-creator="Raycevick" data-channel="UC1JTQBa5QxZCpXrFSkMxmPw" aria-pressed="false">Raycevick</button>
    <button class="ent-chip" type="button" data-topic="Scott The Woz" data-creator="Scott The Woz" data-channel="UC4rqhyiTs7XyuODcECvuiiQ" aria-pressed="false">Scott The Woz</button>
    <button class="ent-chip" type="button" data-topic="SomecallmeJohnny" data-creator="SomecallmeJohnny" data-channel="UCg83RGdRpwfvoFEuE2zWKZA" aria-pressed="false">SomecallmeJohnny</button>
    <button class="ent-chip" type="button" data-topic="SsethTzeentach" data-creator="SsethTzeentach" data-channel="UCD6VugMZKRhSyzWEWA9W2fg" aria-pressed="false">SsethTzeentach</button>
    <button class="ent-chip" type="button" data-topic="The Salt Factory" data-creator="The Salt Factory" data-channel="UCQrDV_RiKJ-cNyyMdTjzREQ" aria-pressed="false">The Salt Factory</button>
    <!-- More creators (batch 5): Science and learning -->
    <button class="ent-chip" type="button" data-topic="Angela Collier" data-creator="Angela Collier" data-channel="UCAE6gJNX-cDNANNfHVuhUhw" aria-pressed="false">Angela Collier</button>
    <button class="ent-chip" type="button" data-topic="BBC Earth" data-creator="BBC Earth" data-channel="UCwmZiChSryoWQCZMIQezgTg" aria-pressed="false">BBC Earth</button>
    <button class="ent-chip" type="button" data-topic="BBC Learning English" data-creator="BBC Learning English" data-channel="UCHaHD477h-FeBbVh9Sh7syA" aria-pressed="false">BBC Learning English</button>
    <button class="ent-chip" type="button" data-topic="BrainCraft" data-creator="BrainCraft" data-channel="UCt_t6FwNsqr3WWoL6dFqG9w" aria-pressed="false">BrainCraft</button>
    <button class="ent-chip" type="button" data-topic="Chemiolis" data-creator="Chemiolis" data-channel="UCoDmZirW1o9XSKSRM6YJ1rQ" aria-pressed="false">Chemiolis</button>
    <button class="ent-chip" type="button" data-topic="Cosmoknowledge" data-creator="Cosmoknowledge" data-channel="UCdgpfQ5snGKcP-eqoVXI0pw" aria-pressed="false">Cosmoknowledge</button>
    <button class="ent-chip" type="button" data-topic="Deep Look" data-creator="Deep Look" data-channel="UC8VEJ_f_lbw8XfGPiQZ5kQg" aria-pressed="false">Deep Look</button>
    <button class="ent-chip" type="button" data-topic="Digital Hammurabi" data-creator="Digital Hammurabi" data-channel="UCBQo27DbqeB-xG17-kekrdQ" aria-pressed="false">Digital Hammurabi</button>
    <button class="ent-chip" type="button" data-topic="DW Documentary" data-creator="DW Documentary" data-channel="UCW39zufHfsuGgpLviKh297Q" aria-pressed="false">DW Documentary</button>
    <button class="ent-chip" type="button" data-topic="EmperorTigerstar" data-creator="EmperorTigerstar" data-channel="UCUXqYwTCR6R3Wr-FkLTD4AQ" aria-pressed="false">EmperorTigerstar</button>
    <button class="ent-chip" type="button" data-topic="Epimetheus" data-creator="Epimetheus" data-channel="UCoEm8MWaaXpnN5HGQATbJcA" aria-pressed="false">Epimetheus</button>
    <button class="ent-chip" type="button" data-topic="Everyday Astronaut" data-creator="Everyday Astronaut" data-channel="UC6uKrU_WqJ1R2HMTY3LIx5Q" aria-pressed="false">Everyday Astronaut</button>
    <button class="ent-chip" type="button" data-topic="Extractions&amp;Ire" data-creator="Extractions&amp;Ire" data-channel="UCvFApMFo_AafXbHRyEJefjA" aria-pressed="false">Extractions&amp;Ire</button>
    <button class="ent-chip" type="button" data-topic="Fraser Cain" data-creator="Fraser Cain" data-channel="UCogrSQkBJn1KF0N9I4oM7eQ" aria-pressed="false">Fraser Cain</button>
    <button class="ent-chip" type="button" data-topic="Free Documentary" data-creator="Free Documentary" data-channel="UCijcd0GR0fkxCAZwkiuWqtQ" aria-pressed="false">Free Documentary</button>
    <button class="ent-chip" type="button" data-topic="GeologyHub" data-creator="GeologyHub" data-channel="UCYeGh5VML5XPr5jYnzh3J6g" aria-pressed="false">GeologyHub</button>
    <button class="ent-chip" type="button" data-topic="Gresham College" data-creator="Gresham College" data-channel="UC1t6kKXoBvjdr8m9KJ2Fx7A" aria-pressed="false">Gresham College</button>
    <button class="ent-chip" type="button" data-topic="Historia Civilis" data-creator="Historia Civilis" data-channel="UCv_vLHiWVBh_FR9vbeuiY-A" aria-pressed="false">Historia Civilis</button>
    <button class="ent-chip" type="button" data-topic="Insane Curiosity" data-creator="Insane Curiosity" data-channel="UCNYaxPiba3oxmeL_3jKxnYA" aria-pressed="false">Insane Curiosity</button>
    <button class="ent-chip" type="button" data-topic="J.W.Astronomy" data-creator="J.W.Astronomy" data-channel="UC4LFmDVPdiNQmXUJKptAxXA" aria-pressed="false">J.W.Astronomy</button>
    <button class="ent-chip" type="button" data-topic="Japanese with Shun" data-creator="Japanese with Shun" data-channel="UCu6sZrHyl4hSS2PvlUo2XZA" aria-pressed="false">Japanese with Shun</button>
    <button class="ent-chip" type="button" data-topic="Kendra&#x27;s Spanish" data-creator="Kendra&#x27;s Spanish" data-channel="UCmfwjLHbuZEDYdHV0XZu4Jg" aria-pressed="false">Kendra&#x27;s Spanish</button>
    <button class="ent-chip" type="button" data-topic="Late Night Astronomy" data-creator="Late Night Astronomy" data-channel="UCeQ2J1XeKwOe1_y58ixr07w" aria-pressed="false">Late Night Astronomy</button>
    <button class="ent-chip" type="button" data-topic="Launch Pad Astronomy" data-creator="Launch Pad Astronomy" data-channel="UCNqNkZ7kKfqimqHkgbWMNYA" aria-pressed="false">Launch Pad Astronomy</button>
    <button class="ent-chip" type="button" data-topic="EnglishClass101" data-creator="Learn English with EnglishClass101.com" data-channel="UCeTVoczn9NOZA9blls3YgUg" aria-pressed="false">EnglishClass101</button>
    <button class="ent-chip" type="button" data-topic="mapsinanutshell" data-creator="mapsinanutshell" data-channel="UCVt9cQsDsjjaVPeEms3tvTQ" aria-pressed="false">mapsinanutshell</button>
    <button class="ent-chip" type="button" data-topic="Marcus House" data-creator="Marcus House" data-channel="UCBNHHEoiSF8pcLgqLKVugOw" aria-pressed="false">Marcus House</button>
    <button class="ent-chip" type="button" data-topic="Michael New" data-creator="Michael New" data-channel="UCNBiLBQrKrnvwcVRD5fS8aA" aria-pressed="false">Michael New</button>
    <button class="ent-chip" type="button" data-topic="NASASpaceflight" data-creator="NASASpaceflight" data-channel="UCSUu1lih2RifWkKtDOJdsBA" aria-pressed="false">NASASpaceflight</button>
    <button class="ent-chip" type="button" data-topic="Nat Geo Animals" data-creator="Nat Geo Animals" data-channel="UCDPk9MG2RexnOMGTD-YnSnA" aria-pressed="false">Nat Geo Animals</button>
    <button class="ent-chip" type="button" data-topic="National Geographic" data-creator="National Geographic" data-channel="UCpVm7bg6pXKo1Pr6k5kxG9A" aria-pressed="false">National Geographic</button>
    <button class="ent-chip" type="button" data-topic="NightHawkInLight" data-creator="NightHawkInLight" data-channel="UCFtc3XdXgLFwhlDajMGK69w" aria-pressed="false">NightHawkInLight</button>
    <button class="ent-chip" type="button" data-topic="Ollie Bye" data-creator="Ollie Bye" data-channel="UC6gNjP1W4FXWExT5QpYkmhQ" aria-pressed="false">Ollie Bye</button>
    <button class="ent-chip" type="button" data-topic="Osmosis" data-creator="Osmosis from Elsevier" data-channel="UCNI0qOojpkhsUtaQ4_2NUhQ" aria-pressed="false">Osmosis</button>
    <button class="ent-chip" type="button" data-topic="PBS Digital Studios" data-creator="PBS Digital Studios" data-channel="UCd8Fy98IB7WcI4r7qDbJi7A" aria-pressed="false">PBS Digital Studios</button>
    <button class="ent-chip" type="button" data-topic="PBS Infinite Series" data-creator="PBS Infinite Series" data-channel="UCs4aHmggTfFrpkPcWSaBN9g" aria-pressed="false">PBS Infinite Series</button>
    <button class="ent-chip" type="button" data-topic="PhilosophyToons" data-creator="PhilosophyToons" data-channel="UCFajoqBZqL2xrCDN_bBnyRA" aria-pressed="false">PhilosophyToons</button>
    <button class="ent-chip" type="button" data-topic="Physics Explained" data-creator="Physics Explained" data-channel="UCIZ5ZOeiXYbmKTl_85ghNPw" aria-pressed="false">Physics Explained</button>
    <button class="ent-chip" type="button" data-topic="Primal Space" data-creator="Primal Space" data-channel="UClZbmi9JzfnB2CEb0fG8iew" aria-pressed="false">Primal Space</button>
    <button class="ent-chip" type="button" data-topic="Psychology In Seattle" data-creator="Psychology In Seattle" data-channel="UCOUZWV1DRtHtpP2H48S7iiw" aria-pressed="false">Psychology In Seattle</button>
    <button class="ent-chip" type="button" data-topic="Real World Spanish Lessons" data-creator="Real World Spanish Lessons" data-channel="UC4xouAB7u2_Ym0LxJtZ3xfw" aria-pressed="false">Real World Spanish Lessons</button>
    <button class="ent-chip" type="button" data-topic="RyanHansenSpace" data-creator="RyanHansenSpace" data-channel="UCNxwUG0Vq8TztWdxL83FLHQ" aria-pressed="false">RyanHansenSpace</button>
    <button class="ent-chip" type="button" data-topic="Science Channel" data-creator="Science Channel" data-channel="UCvJiYiBUbw4tmpRSZT2r1Hw" aria-pressed="false">Science Channel</button>
    <button class="ent-chip" type="button" data-topic="Science Mom" data-creator="Science Mom" data-channel="UC-QcZISbFb9EiIEQ41cVhxw" aria-pressed="false">Science Mom</button>
    <button class="ent-chip" type="button" data-topic="SciShow Kids" data-creator="SciShow Kids" data-channel="UCRFIPG2u1DxKLNuE3y2SjHA" aria-pressed="false">SciShow Kids</button>
    <button class="ent-chip" type="button" data-topic="SciShow Psych" data-creator="SciShow Psych" data-channel="UCUdettijNYvLAm4AixZv4RA" aria-pressed="false">SciShow Psych</button>
    <button class="ent-chip" type="button" data-topic="Space Matters" data-creator="spacematters" data-channel="UCthwgZdiEGiiYYO-9Nnxazw" aria-pressed="false">Space Matters</button>
    <button class="ent-chip" type="button" data-topic="SpaceRip" data-creator="SpaceRip" data-channel="UC1znqKFL3jeR0eoA0pHpzvw" aria-pressed="false">SpaceRip</button>
    <button class="ent-chip" type="button" data-topic="Spanish with Liz" data-creator="Spanish with Liz" data-channel="UCgz7uYxliPIq0LhCPfEIZtw" aria-pressed="false">Spanish with Liz</button>
    <button class="ent-chip" type="button" data-topic="Spanish With Qroo Paul" data-creator="Spanish With Qroo Paul" data-channel="UCPb5icVxZvFpmORSjDKrrnw" aria-pressed="false">Spanish With Qroo Paul</button>
    <button class="ent-chip" type="button" data-topic="Spanish with Wes!" data-creator="Spanish with Wes!" data-channel="UCTebWgswPfix9QVeeXKA8NA" aria-pressed="false">Spanish with Wes!</button>
    <button class="ent-chip" type="button" data-topic="Speak Spanish Faster" data-creator="Speak Spanish Faster" data-channel="UC0Oq6ZwNKq8eJuQdiRdMxcA" aria-pressed="false">Speak Spanish Faster</button>
    <button class="ent-chip" type="button" data-topic="The Chemistry Cat" data-creator="The Chemistry Cat" data-channel="UCXxXTzB2NDNUmQE3J8r9Ntg" aria-pressed="false">The Chemistry Cat</button>
    <button class="ent-chip" type="button" data-topic="The Chemistry Tutor" data-creator="The Chemistry Tutor" data-channel="UCueu8TZNRIO5dVIAyUgOKNg" aria-pressed="false">The Chemistry Tutor</button>
    <button class="ent-chip" type="button" data-topic="The Science Asylum" data-creator="The Science Asylum" data-channel="UCXgNowiGxwwnLeQ7DXTwXPg" aria-pressed="false">The Science Asylum</button>
    <button class="ent-chip" type="button" data-topic="Timeline World History" data-creator="Timeline World History" data-channel="UCGNl_cm8c_-dr1-6OzetLqQ" aria-pressed="false">Timeline World History</button>
    <button class="ent-chip" type="button" data-topic="Told in Stone" data-creator="toldinstone" data-channel="UCqBiWcuTF8IaLH7wBqnihsQ" aria-pressed="false">Told in Stone</button>
    <button class="ent-chip" type="button" data-topic="UsefulCharts" data-creator="UsefulCharts" data-channel="UC7o-UFkoAPCoKxpKOfrs4zQ" aria-pressed="false">UsefulCharts</button>
    <!-- More creators (batch 5): Cooking and food -->
    <button class="ent-chip" type="button" data-topic="Amy Bakes Bread" data-creator="Amy Bakes Bread" data-channel="UC9Z_elkBLzUF78K4kIZb9iQ" aria-pressed="false">Amy Bakes Bread</button>
    <button class="ent-chip" type="button" data-topic="BakeWithCharlie" data-creator="BakeWithCharlie" data-channel="UCY0OvTu81aukHBEg25rQ2NA" aria-pressed="false">BakeWithCharlie</button>
    <button class="ent-chip" type="button" data-topic="Cooking by Nissou" data-creator="Cooking by Nissou" data-channel="UCjRZfoO3ttA9jq_kE-1ZwNw" aria-pressed="false">Cooking by Nissou</button>
    <button class="ent-chip" type="button" data-topic="Dassana&#x27;s Veg Recipes" data-creator="Dassana&#x27;s Veg Recipes" data-channel="UCCZYoHdqAOXf8WK9oawMCPg" aria-pressed="false">Dassana&#x27;s Veg Recipes</button>
    <button class="ent-chip" type="button" data-topic="Dimitra&#x27;s Dishes" data-creator="Dimitra&#x27;s Dishes" data-channel="UCkGxxHdqlH3snkPaelh7VMg" aria-pressed="false">Dimitra&#x27;s Dishes</button>
    <button class="ent-chip" type="button" data-topic="European Coffee Trip" data-creator="European Coffee Trip" data-channel="UC3KGOt3IfrVxDNtz5o7H-5A" aria-pressed="false">European Coffee Trip</button>
    <!-- More creators (batch 5): Travel -->
    <button class="ent-chip" type="button" data-topic="Alan Fisher" data-creator="Alan Fisher" data-channel="UC0F_osfA18ZdAqSxAVnKoxQ" aria-pressed="false">Alan Fisher</button>
    <button class="ent-chip" type="button" data-topic="Bushcraft Living" data-creator="Bushcraft Living" data-channel="UC8-Rrh888RF26JdKjWxroxw" aria-pressed="false">Bushcraft Living</button>
    <button class="ent-chip" type="button" data-topic="Emma Cruises" data-creator="Emma Cruises" data-channel="UCu4C8c3h9SKdkxnOwIAiHeA" aria-pressed="false">Emma Cruises</button>
    <button class="ent-chip" type="button" data-topic="Flow Mountain Bike" data-creator="Flow Mountain Bike" data-channel="UCsSYVCy-U4xtGrR61LX2CUg" aria-pressed="false">Flow Mountain Bike</button>
    <button class="ent-chip" type="button" data-topic="Homemade Wanderlust" data-creator="Homemade Wanderlust" data-channel="UCQhqmV26773qZhzqJz4VFcw" aria-pressed="false">Homemade Wanderlust</button>
    <button class="ent-chip" type="button" data-topic="Miles in Transit" data-creator="Miles in Transit" data-channel="UC7XFPdPYXws3y2uuFShZL2w" aria-pressed="false">Miles in Transit</button>
    <button class="ent-chip" type="button" data-topic="Nonstop Eurotrip" data-creator="Nonstop Eurotrip" data-channel="UCBqWe9KKYUavknEaaZLk7cQ" aria-pressed="false">Nonstop Eurotrip</button>
    <button class="ent-chip" type="button" data-topic="Oscar Hikes" data-creator="Oscar Hikes" data-channel="UCGQNEhX3SQw3jkcQoHTipvQ" aria-pressed="false">Oscar Hikes</button>
    <button class="ent-chip" type="button" data-topic="RMTransit" data-creator="RMTransit" data-channel="UCf4iKXL_SJQ5d0qsKkboRRQ" aria-pressed="false">RMTransit</button>
    <button class="ent-chip" type="button" data-topic="Robin Greenfield" data-creator="Robin Greenfield" data-channel="UCKirXBZV7hE4Fws3VSdYkRQ" aria-pressed="false">Robin Greenfield</button>
    <button class="ent-chip" type="button" data-topic="Sailing Catalpa" data-creator="Sailing Catalpa" data-channel="UCXEjpiYKr-hCbtqwC8RXwtg" aria-pressed="false">Sailing Catalpa</button>
    <button class="ent-chip" type="button" data-topic="Simply Railway" data-creator="Simply Railway" data-channel="UCSs7KkoAH1hZ08mUIndnRZQ" aria-pressed="false">Simply Railway</button>
    <button class="ent-chip" type="button" data-topic="The Tim Traveller" data-creator="The Tim Traveller" data-channel="UC2LVhJH_9cT2XKp0VAfsKOQ" aria-pressed="false">The Tim Traveller</button>
    <!-- More creators (batch 5): Fitness and health -->
    <button class="ent-chip" type="button" data-topic="Ilana Muhlstein MS, RDN" data-creator="Ilana Muhlstein MS, RDN" data-channel="UCwhqOIDIhLP_zV_Za71Bztg" aria-pressed="false">Ilana Muhlstein MS, RDN</button>
    <button class="ent-chip" type="button" data-topic="Nutrition Made Simple!" data-creator="Nutrition Made Simple!" data-channel="UCosmc75v-B2Dk7GWyEyFFMw" aria-pressed="false">Nutrition Made Simple!</button>
    <button class="ent-chip" type="button" data-topic="Pilates by Cat" data-creator="Pilates by Cat" data-channel="UCjPjBPMCRYwNLZY8rFbIWiA" aria-pressed="false">Pilates by Cat</button>
    <!-- More creators (batch 5): Building, making and art -->
    <button class="ent-chip" type="button" data-topic="Anne of All Trades" data-creator="Anne of All Trades" data-channel="UCCkFJmUgzrZdkeHl_qPItsA" aria-pressed="false">Anne of All Trades</button>
    <button class="ent-chip" type="button" data-topic="Aquarium Co-Op" data-creator="Aquarium Co-Op" data-channel="UCNJuJfXCKNWu4-VifYixs8A" aria-pressed="false">Aquarium Co-Op</button>
    <button class="ent-chip" type="button" data-topic="Chris Keel Carpentry" data-creator="Chris Keel Carpentry" data-channel="UCq-X-_itGwodWSEvbJBufIw" aria-pressed="false">Chris Keel Carpentry</button>
    <button class="ent-chip" type="button" data-topic="Club Crochet" data-creator="Club Crochet" data-channel="UCf_meZSKBp1qyPV7Et_I2QQ" aria-pressed="false">Club Crochet</button>
    <button class="ent-chip" type="button" data-topic="Danmade Woodworking" data-creator="Danmade Woodworking" data-channel="UC7SjkehWserutNziTBn4zeg" aria-pressed="false">Danmade Woodworking</button>
    <button class="ent-chip" type="button" data-topic="DIY Huntress" data-creator="DIY Huntress" data-channel="UCwXWauSl267JDrp8BDcRqSA" aria-pressed="false">DIY Huntress</button>
    <button class="ent-chip" type="button" data-topic="Gardening at Douentza" data-creator="Gardening at Douentza" data-channel="UCU1w33lQmxW2satXeX4X-sQ" aria-pressed="false">Gardening at Douentza</button>
    <button class="ent-chip" type="button" data-topic="Hoffman Blacksmithing" data-creator="Hoffman Blacksmithing" data-channel="UClzpfdFWmTPCCY_6oxcfheg" aria-pressed="false">Hoffman Blacksmithing</button>
    <button class="ent-chip" type="button" data-topic="HomeMadeModern" data-creator="HomeMadeModern" data-channel="UC6pdMJwtkbCNoQRwbaNt77A" aria-pressed="false">HomeMadeModern</button>
    <button class="ent-chip" type="button" data-topic="Kiat Carpentry" data-creator="Kiat Carpentry" data-channel="UCr29SKV_3OeL3o6ADXXegEw" aria-pressed="false">Kiat Carpentry</button>
    <button class="ent-chip" type="button" data-topic="Kirsty Partridge Art" data-creator="Kirsty Partridge Art" data-channel="UCSl51TSNCxLQJqLTQp0B6Cg" aria-pressed="false">Kirsty Partridge Art</button>
    <button class="ent-chip" type="button" data-topic="LTW Carpentry" data-creator="LTW Carpentry" data-channel="UCB2sI9gFviY9vKuGI_h2cbQ" aria-pressed="false">LTW Carpentry</button>
    <button class="ent-chip" type="button" data-topic="MD Fish Tanks" data-creator="MD Fish Tanks" data-channel="UC3uQXzXSPspf2LoGdtYGiHw" aria-pressed="false">MD Fish Tanks</button>
    <button class="ent-chip" type="button" data-topic="Modern Builds" data-creator="Modern Builds" data-channel="UCIxAaCJ84uefATKmazDyIjw" aria-pressed="false">Modern Builds</button>
    <button class="ent-chip" type="button" data-topic="Next Level Carpentry" data-creator="Next Level Carpentry" data-channel="UCXRNHTVpEdhz9BIvomETGiQ" aria-pressed="false">Next Level Carpentry</button>
    <button class="ent-chip" type="button" data-topic="Pedulla Studio" data-creator="Pedulla Studio" data-channel="UCY-TqIvCTgI2Rxcb7g4AtOg" aria-pressed="false">Pedulla Studio</button>
    <button class="ent-chip" type="button" data-topic="Rick Surowicz Watercolor" data-creator="Rick Surowicz Watercolor" data-channel="UC_RHSK_GEIoVTF-QNKDRvgA" aria-pressed="false">Rick Surowicz Watercolor</button>
    <button class="ent-chip" type="button" data-topic="Scott Brown Carpentry" data-creator="Scott Brown Carpentry" data-channel="UC_JILA9Hg517dKdMb3n2OrQ" aria-pressed="false">Scott Brown Carpentry</button>
    <button class="ent-chip" type="button" data-topic="SerpaDesign" data-creator="SerpaDesign" data-channel="UCGzXtNdhjPxvCNWFme1bG0g" aria-pressed="false">SerpaDesign</button>
    <button class="ent-chip" type="button" data-topic="Stumpy Nubs" data-creator="Stumpy Nubs (James Hamilton)" data-channel="UCstwpLSByklww1YojZN-KiQ" aria-pressed="false">Stumpy Nubs</button>
    <button class="ent-chip" type="button" data-topic="The Carpentry Life" data-creator="The Carpentry Life" data-channel="UCnhT60X6pCSORCtztMNsmTg" aria-pressed="false">The Carpentry Life</button>
    <button class="ent-chip" type="button" data-topic="Tom Fell - Blacksmith" data-creator="Tom Fell - Blacksmith" data-channel="UCKiUJSE0PVFrBJ7rfShHM7Q" aria-pressed="false">Tom Fell - Blacksmith</button>
    <button class="ent-chip" type="button" data-topic="TerraGreen" data-creator="Tree of Life" data-channel="UCnYBlT-VsrVYvq37bhKpbxA" aria-pressed="false">TerraGreen</button>
    <button class="ent-chip" type="button" data-topic="Watercolor with Tim Wilmot" data-creator="Watercolor with Tim Wilmot" data-channel="UCwwLKJsBX9OfXyLPRFzM8xA" aria-pressed="false">Watercolor with Tim Wilmot</button>
    <button class="ent-chip" type="button" data-topic="WoodWorkWeb" data-creator="woodworkweb" data-channel="UCEdsCtkS7K1rqJIYLMCp7dw" aria-pressed="false">WoodWorkWeb</button>
    <!-- More creators (batch 5): Music -->
    <button class="ent-chip" type="button" data-topic="8-bit Music Theory" data-creator="8-bit Music Theory" data-channel="UCeZLO2VgbZHeDcongKzzfOw" aria-pressed="false">8-bit Music Theory</button>
    <button class="ent-chip" type="button" data-topic="Friedemann Findeisen" data-creator="Friedemann Findeisen" data-channel="UCLtD67ljlaeXQMV4sb-YzNA" aria-pressed="false">Friedemann Findeisen</button>
    <button class="ent-chip" type="button" data-topic="Sideways" data-creator="sideways" data-channel="UC1DIq_tt0ggpen_HM67R_XQ" aria-pressed="false">Sideways</button>
    <!-- More creators (batch 5): Comedy and entertainment -->
    <button class="ent-chip" type="button" data-topic="Chris Stuckmann" data-creator="Chris Stuckmann" data-channel="UCCqEeDAUf4Mg0GgEN658tkA" aria-pressed="false">Chris Stuckmann</button>
    <button class="ent-chip" type="button" data-topic="CinemaTyler" data-creator="CinemaTyler" data-channel="UC7GV-3hrA9kDKrren0QMKMg" aria-pressed="false">CinemaTyler</button>
    <button class="ent-chip" type="button" data-topic="Coaster Studios" data-creator="Coaster Studios" data-channel="UCCnG72NjB4Kr0NDAiz-ksaQ" aria-pressed="false">Coaster Studios</button>
    <button class="ent-chip" type="button" data-topic="Every Frame a Painting" data-creator="Every Frame a Painting" data-channel="UCjFqcJQXGZ6T6sxyFB-5i6A" aria-pressed="false">Every Frame a Painting</button>
    <button class="ent-chip" type="button" data-topic="Jenny Nicholson" data-creator="Jenny Nicholson" data-channel="UC7-E5xhZBZdW-8d7V80mzfg" aria-pressed="false">Jenny Nicholson</button>
    <button class="ent-chip" type="button" data-topic="Karsten Runquist" data-creator="Karsten Runquist" data-channel="UCS85PXHRkizrbGHBCe4tV3g" aria-pressed="false">Karsten Runquist</button>
    <button class="ent-chip" type="button" data-topic="Spikima Movies" data-creator="Spikima Movies" data-channel="UCa8VCGFAY0yjDrexYFeVoYg" aria-pressed="false">Spikima Movies</button>
    <button class="ent-chip" type="button" data-topic="The Cosmonaut Variety Hour" data-creator="The Cosmonaut Variety Hour" data-channel="UCqTYHSnBUXZamsVcOlQf-fg" aria-pressed="false">The Cosmonaut Variety Hour</button>
    <!-- More creators (batch 5): Sports -->
    <button class="ent-chip" type="button" data-topic="Mountain Bike Academy" data-creator="Mountain Bike Academy" data-channel="UCKzJWhQRkj9TszVaNMGgTEg" aria-pressed="false">Mountain Bike Academy</button>
    <!-- More creators (batch 5): Cars and transport -->
    <button class="ent-chip" type="button" data-topic="Chadwick Model Railway" data-creator="Chadwick Model Railway" data-channel="UCMjSsrcmA4BNeAnh2NxYp0Q" aria-pressed="false">Chadwick Model Railway</button>
    <button class="ent-chip" type="button" data-topic="Josh Revell" data-creator="Josh Revell" data-channel="UCSawmZ2PP6R7EURKRMNYXMw" aria-pressed="false">Josh Revell</button>
    <button class="ent-chip" type="button" data-topic="RBP Trains" data-creator="RBP Trains" data-channel="UCzZ3Aga4kq7ONnKFWqkBMNA" aria-pressed="false">RBP Trains</button>
    <button class="ent-chip" type="button" data-topic="That Model Railway Guy" data-creator="That Model Railway Guy" data-channel="UCx7OfzRi8-nPLyYuuU74l4Q" aria-pressed="false">That Model Railway Guy</button>
    <!-- More creators (batch 5): Animals and pets -->
    <button class="ent-chip" type="button" data-topic="Dogs Behaving Very Badly" data-creator="Dogs Behaving Very Badly" data-channel="UCgT0OZ6eOqaAaFKUZQOo26w" aria-pressed="false">Dogs Behaving Very Badly</button>
    <button class="ent-chip" type="button" data-topic="Happy parrots" data-creator="Happy parrots" data-channel="UCBz7jTdAPfjRlIb1Jy2cFLg" aria-pressed="false">Happy parrots</button>
    <button class="ent-chip" type="button" data-topic="Hope For Paws" data-creator="Hope For Paws - Official Rescue Channel" data-channel="UCdu8QrpJd6rdHU9fHl8J01A" aria-pressed="false">Hope For Paws</button>
    <button class="ent-chip" type="button" data-topic="Jason&#x27;s Exotic Reptiles" data-creator="Jason&#x27;s Exotic Reptiles" data-channel="UCYISfRiK_60t82rby5qziKw" aria-pressed="false">Jason&#x27;s Exotic Reptiles</button>
    <button class="ent-chip" type="button" data-topic="Kitten Lady" data-creator="Kitten Lady" data-channel="UC5VvB6tmC4lu_WCx7hE0PZA" aria-pressed="false">Kitten Lady</button>
    <button class="ent-chip" type="button" data-topic="Sheldrick Trust" data-creator="Sheldrick Trust" data-channel="UCrgRQupv3gyUVN7JjPDco7w" aria-pressed="false">Sheldrick Trust</button>
    <button class="ent-chip" type="button" data-topic="Simpawtico Dog Training" data-creator="Simpawtico Dog Training" data-channel="UCMgKNPC0O91FgvS94YMgIag" aria-pressed="false">Simpawtico Dog Training</button>
    <button class="ent-chip" type="button" data-topic="The Asher House" data-creator="THEASHER HOUSE" data-channel="UC_yUL2Ct2z_8H76QK0bHPaQ" aria-pressed="false">The Asher House</button>
    <button class="ent-chip" type="button" data-topic="Wickens Wicked Reptiles" data-creator="Wickens Wicked Reptiles" data-channel="UC19hUEoB8Txu5E28tkg4PQA" aria-pressed="false">Wickens Wicked Reptiles</button>
    <!-- More creators (batch 5): Money and business -->
    <button class="ent-chip" type="button" data-topic="Ben Felix" data-creator="Ben Felix" data-channel="UC3UUrdMxUgqv5XITas-qfDg" aria-pressed="false">Ben Felix</button>
    <button class="ent-chip" type="button" data-topic="David Perell" data-creator="David Perell" data-channel="UC0a_pO439rhcyHBZq3AKdrw" aria-pressed="false">David Perell</button>
    <button class="ent-chip" type="button" data-topic="EconplusDal" data-creator="EconplusDal" data-channel="UCQbBh9Jn2IjcSPZOiNKJu0g" aria-pressed="false">EconplusDal</button>
    <button class="ent-chip" type="button" data-topic="Investing Uncomplicated" data-creator="Investing Uncomplicated" data-channel="UCp9okfQXIf4Ttr-ZIa4IlXw" aria-pressed="false">Investing Uncomplicated</button>
    <button class="ent-chip" type="button" data-topic="Mark Tilbury" data-creator="Mark Tilbury" data-channel="UCxgAuX3XZROujMmGphN_scA" aria-pressed="false">Mark Tilbury</button>
    <button class="ent-chip" type="button" data-topic="WhiteBoard Finance" data-creator="Marko - WhiteBoard Finance" data-channel="UCL_v4tC26PvOFytV1_eEVSg" aria-pressed="false">WhiteBoard Finance</button>
    <button class="ent-chip" type="button" data-topic="Meet Kevin" data-creator="Meet Kevin" data-channel="UCUvvj5lwue7PspotMDjk5UA" aria-pressed="false">Meet Kevin</button>
    <button class="ent-chip" type="button" data-topic="Nischa" data-creator="Nischa" data-channel="UCQpPo9BNwezg54N9hMFQp6Q" aria-pressed="false">Nischa</button>
    <button class="ent-chip" type="button" data-topic="The Financial Diet" data-creator="The Financial Diet" data-channel="UCSPYNpQ2fHv9HJ-q6MIMaPw" aria-pressed="false">The Financial Diet</button>
    <button class="ent-chip" type="button" data-topic="The Swedish Investor" data-creator="The Swedish Investor" data-channel="UCAeAB8ABXGoGMbXuYPmiu2A" aria-pressed="false">The Swedish Investor</button>
    <!-- More creators (batch 6): Minecraft and Roblox -->
    <button class="ent-chip" type="button" data-topic="AsianHalfSquat" data-creator="AsianHalfSquat" data-channel="UC0E_vIe1e1lVeojYOgVg_5Q" aria-pressed="false">AsianHalfSquat</button>
    <button class="ent-chip" type="button" data-topic="Aust" data-creator="Aust" data-channel="UCxtYnffBaPxPicDDu5EoYcA" aria-pressed="false">Aust</button>
    <button class="ent-chip" type="button" data-topic="Azpect" data-creator="Azpect" data-channel="UCluRKlWgAS_eD3FOfoKmWfQ" aria-pressed="false">Azpect</button>
    <button class="ent-chip" type="button" data-topic="Baablu" data-creator="Baablu" data-channel="UCOxAZ3wFgF6MJpPK1J6RoeA" aria-pressed="false">Baablu</button>
    <button class="ent-chip" type="button" data-topic="Bandites" data-creator="Bandites" data-channel="UCzjncYsUc4PZpVaCJpnVysg" aria-pressed="false">Bandites</button>
    <button class="ent-chip" type="button" data-topic="BasicRedstone" data-creator="BasicRedstone" data-channel="UCU8I2YChqqJRNA5mhQYdFxQ" aria-pressed="false">BasicRedstone</button>
    <button class="ent-chip" type="button" data-topic="Bevid Builds" data-creator="Bevid Builds" data-channel="UC6oq9sszzd27CNFxyKNepZA" aria-pressed="false">Bevid Builds</button>
    <button class="ent-chip" type="button" data-topic="Blockical" data-creator="Blockical" data-channel="UCDcTMqejXColQz4bRgxokrw" aria-pressed="false">Blockical</button>
    <button class="ent-chip" type="button" data-topic="Build It" data-creator="Build It" data-channel="UC1zasaFhTVO4mAyq2-_AUWg" aria-pressed="false">Build It</button>
    <button class="ent-chip" type="button" data-topic="Centi and Viti" data-creator="Centi and Viti" data-channel="UCA-zVNO0xUXXH3X_ZKeKETw" aria-pressed="false">Centi and Viti</button>
    <button class="ent-chip" type="button" data-topic="Chad Wild Clay" data-creator="Chad Wild Clay" data-channel="UCwaNuezahYT3BOjfXsne2mg" aria-pressed="false">Chad Wild Clay</button>
    <button class="ent-chip" type="button" data-topic="Charli roblox" data-creator="Charli roblox" data-channel="UCftOJjmesgmrz1k3DlK3gtA" aria-pressed="false">Charli roblox</button>
    <button class="ent-chip" type="button" data-topic="Chesca_YT" data-creator="Chesca_YT" data-channel="UCYF_A8p0j3qbFnClkMsGy9g" aria-pressed="false">Chesca_YT</button>
    <button class="ent-chip" type="button" data-topic="ClownPierce" data-creator="ClownPierce" data-channel="UCs3bpV2sr9P9csJVAyogArQ" aria-pressed="false">ClownPierce</button>
    <button class="ent-chip" type="button" data-topic="MrCrayfish" data-creator="Danny Crawford" data-channel="UCUSUQgKjaVtOLWSwtbzCp6A" aria-pressed="false">MrCrayfish</button>
    <button class="ent-chip" type="button" data-topic="gnembon" data-creator="gnembon" data-channel="UCRtyLX-ej-H1PSiaw8g9aIA" aria-pressed="false">gnembon</button>
    <button class="ent-chip" type="button" data-topic="Hypnotizd" data-creator="Hypnotizd" data-channel="UChi5MyXJLQuPni3dM19Ar3g" aria-pressed="false">Hypnotizd</button>
    <button class="ent-chip" type="button" data-topic="ilmango" data-creator="ilmango" data-channel="UCHSI8erNrN6hs3sUK6oONLA" aria-pressed="false">ilmango</button>
    <button class="ent-chip" type="button" data-topic="Jayingee" data-creator="Jayingee" data-channel="UCESiRVMacmdsijiOtKvOeKQ" aria-pressed="false">Jayingee</button>
    <button class="ent-chip" type="button" data-topic="Kaden Fumblebottom" data-creator="Kaden Fumblebottom" data-channel="UCqzDGKtN9dw7YlVrsWnz-rA" aria-pressed="false">Kaden Fumblebottom</button>
    <button class="ent-chip" type="button" data-topic="Kin Tin Plays" data-creator="Kin Tin Plays - Roblox and More" data-channel="UCQEjUMa3F-Em5o_JLx4PFqg" aria-pressed="false">Kin Tin Plays</button>
    <button class="ent-chip" type="button" data-topic="Kipper" data-creator="Kipper" data-channel="UCoRDf_M8ljQq5V_rR8CSzww" aria-pressed="false">Kipper</button>
    <button class="ent-chip" type="button" data-topic="KoalaBuilds" data-creator="KoalaBuilds" data-channel="UCTZYVN2vITF71Po-RF1DR_Q" aria-pressed="false">KoalaBuilds</button>
    <button class="ent-chip" type="button" data-topic="Laylo" data-creator="Laylo" data-channel="UCGAP0T7txz4kPw8VRgWaJ8A" aria-pressed="false">Laylo</button>
    <button class="ent-chip" type="button" data-topic="LogicalGeekBoy" data-creator="LogicalGeekBoy" data-channel="UCJx74HaacAjDZk8LPdOfUFQ" aria-pressed="false">LogicalGeekBoy</button>
    <button class="ent-chip" type="button" data-topic="MeganPlays" data-creator="MeganPlays" data-channel="UCwwSHAjJb3E0GqMucvUU-FQ" aria-pressed="false">MeganPlays</button>
    <button class="ent-chip" type="button" data-topic="Mikey &amp; JJ - Minecraft" data-creator="Mikey &amp; JJ - Minecraft" data-channel="UC_alpWYj6C5A4HDe22u1QNg" aria-pressed="false">Mikey &amp; JJ - Minecraft</button>
    <button class="ent-chip" type="button" data-topic="Redstone Live" data-creator="Redstone Live" data-channel="UCIUk4m5KQ-u9igtZYpGSzjg" aria-pressed="false">Redstone Live</button>
    <button class="ent-chip" type="button" data-topic="SethBling" data-creator="SethBling" data-channel="UC8aG3LDTDwNR1UQhSn9uVrw" aria-pressed="false">SethBling</button>
    <button class="ent-chip" type="button" data-topic="Sluda Builds" data-creator="Sluda Builds" data-channel="UCVb8JXAznL2asigbDnrP6jA" aria-pressed="false">Sluda Builds</button>
    <button class="ent-chip" type="button" data-topic="Socksfor1" data-creator="Socksfor1" data-channel="UCsEgeyBfOnGGBpjIvkDJbWg" aria-pressed="false">Socksfor1</button>
    <button class="ent-chip" type="button" data-topic="SystemCollapse" data-creator="SystemCollapse" data-channel="UCTWT9LtF8tXmd3qXNEoqYvA" aria-pressed="false">SystemCollapse</button>
    <button class="ent-chip" type="button" data-topic="TheCheeseNaan Roblox" data-creator="TheCheeseNaan Roblox" data-channel="UCYmt16sMoEkG-FeWpj3avog" aria-pressed="false">TheCheeseNaan Roblox</button>
    <button class="ent-chip" type="button" data-topic="TheMisterEpic" data-creator="TheMisterEpic" data-channel="UCJiFgnnYpwlnadzTzhMnX_Q" aria-pressed="false">TheMisterEpic</button>
    <button class="ent-chip" type="button" data-topic="Toiu" data-creator="Toiu" data-channel="UC2aX5pHwNv9FxFg9Rnp-U0Q" aria-pressed="false">Toiu</button>
    <button class="ent-chip" type="button" data-topic="VINTAGE ROBLOX" data-creator="VINTAGE ROBLOX" data-channel="UCCCQWFHwE6SQUowPXVdldUA" aria-pressed="false">VINTAGE ROBLOX</button>
    <button class="ent-chip" type="button" data-topic="Vy Qwaint" data-creator="Vy Qwaint" data-channel="UCmRY4NSGK52lP_Lz11CjdYw" aria-pressed="false">Vy Qwaint</button>
    <!-- More creators (batch 6): Short-form -->
    <button class="ent-chip" type="button" data-topic="1mCactus Shorts" data-creator="1mCactus Shorts" data-channel="UCfPmb0GNJIzt4aYCeVAJ6_A" aria-pressed="false">1mCactus Shorts</button>
    <button class="ent-chip" type="button" data-topic="Daily Dose of Gaming" data-creator="Daily Dose of Gaming" data-channel="UCmdmZp1K_kjXYBKgyqg_5LA" aria-pressed="false">Daily Dose of Gaming</button>
    <button class="ent-chip" type="button" data-topic="iOS Gaming Shorts" data-creator="iOS Gaming Shorts" data-channel="UCM_sKlzrqfUI-JmQIw1AMbA" aria-pressed="false">iOS Gaming Shorts</button>
    <button class="ent-chip" type="button" data-topic="Natural Habitat Shorts" data-creator="Natural Habitat Shorts" data-channel="UCSb_Sui6FBxVS4_ROsrU_Iw" aria-pressed="false">Natural Habitat Shorts</button>
    <button class="ent-chip" type="button" data-topic="The Slappable Jerk" data-creator="The Slappable Jerk" data-channel="UCrmmNapCiVvBuCkHNJcAgbQ" aria-pressed="false">The Slappable Jerk</button>
    <button class="ent-chip" type="button" data-topic="Wyful Shorts" data-creator="Wyful Shorts" data-channel="UC6ejXV1LENJP7Glx7RqF5Jw" aria-pressed="false">Wyful Shorts</button>
    <!-- More creators (batch 6): Science experiments -->
    <button class="ent-chip" type="button" data-topic="ChemSurvival" data-creator="ChemSurvival" data-channel="UCunr-10Cibvv4CKUBeI_Hkw" aria-pressed="false">ChemSurvival</button>
    <button class="ent-chip" type="button" data-topic="Fun Science" data-creator="Fun Science" data-channel="UCTn0kzSoLyz6r6H-psXmgjA" aria-pressed="false">Fun Science</button>
    <button class="ent-chip" type="button" data-topic="Interactive Biology" data-creator="Interactive Biology" data-channel="UCLBohbbgb9b138zWn-9maEQ" aria-pressed="false">Interactive Biology</button>
    <button class="ent-chip" type="button" data-topic="Little Science Experiments" data-creator="Little Science Experiments" data-channel="UCJf6yVTjxVzioiga89liMuQ" aria-pressed="false">Little Science Experiments</button>
    <button class="ent-chip" type="button" data-topic="Nucleus Biology" data-creator="Nucleus Biology" data-channel="UCi9I-zP_yEegqy28NpMh-Mg" aria-pressed="false">Nucleus Biology</button>
    <button class="ent-chip" type="button" data-topic="NurdRage" data-creator="NurdRage" data-channel="UCIgKGGJkt1MrNmhq3vRibYA" aria-pressed="false">NurdRage</button>
    <button class="ent-chip" type="button" data-topic="Periodic Videos" data-creator="Periodic Videos" data-channel="UCtESv1e7ntJaLJYKIO1FoYw" aria-pressed="false">Periodic Videos</button>
    <button class="ent-chip" type="button" data-topic="Science Buddies" data-creator="Science Buddies" data-channel="UCPrbh_9pghzmzkI1wJJRv7Q" aria-pressed="false">Science Buddies</button>
    <button class="ent-chip" type="button" data-topic="Sixty Symbols" data-creator="Sixty Symbols" data-channel="UCvBqzzvUBLCs8Y7Axb-jZew" aria-pressed="false">Sixty Symbols</button>
    <button class="ent-chip" type="button" data-topic="Tommy Technetium" data-creator="Tommy Technetium" data-channel="UC6rrBCCDvrDFcOJHifruL5A" aria-pressed="false">Tommy Technetium</button>
    <!-- More creators (batch 6): History -->
    <button class="ent-chip" type="button" data-topic="Chronicle Medieval History" data-creator="Chronicle - Medieval History Documentaries" data-channel="UCOk2CgtW_euf-9w34fnYQnA" aria-pressed="false">Chronicle Medieval History</button>
    <button class="ent-chip" type="button" data-topic="Dig It With Raven" data-creator="Dig It With Raven" data-channel="UC6P0a1_YLM0i2LoLmP9jCRw" aria-pressed="false">Dig It With Raven</button>
    <button class="ent-chip" type="button" data-topic="Odyssey Ancient History" data-creator="Odyssey - Ancient History Documentaries" data-channel="UCV-yCAXMS-nWrHtORuDfSuQ" aria-pressed="false">Odyssey Ancient History</button>
    <button class="ent-chip" type="button" data-topic="Real Time History" data-creator="Real Time History" data-channel="UCB1eDEd1AYG3YrRIJSZzMOQ" aria-pressed="false">Real Time History</button>
    <button class="ent-chip" type="button" data-topic="See U in History" data-creator="See U in History / Mythology" data-channel="UC9u3UqkoikJ9Nr8t4wvyNRQ" aria-pressed="false">See U in History</button>
    <button class="ent-chip" type="button" data-topic="Stefan Milo" data-creator="Stefan Milo" data-channel="UCZ9jWH_8tJ-Nmaj8dSQdEYA" aria-pressed="false">Stefan Milo</button>
    <button class="ent-chip" type="button" data-topic="Tasting History" data-creator="Tasting History with Max Miller" data-channel="UCsaGKqPZnGp_7N80hcHySGQ" aria-pressed="false">Tasting History</button>
    <button class="ent-chip" type="button" data-topic="The Rest Is History" data-creator="The Rest Is History" data-channel="UCUYK0BJZF3yNb2fw1EdAXUQ" aria-pressed="false">The Rest Is History</button>
    <button class="ent-chip" type="button" data-topic="TimeGhost History" data-creator="TimeGhost History" data-channel="UCLfMmOriSyPbd5JhHpnj4Ng" aria-pressed="false">TimeGhost History</button>
    <button class="ent-chip" type="button" data-topic="Townsends" data-creator="Townsends" data-channel="UCxr2d4As312LulcajAkKJYw" aria-pressed="false">Townsends</button>
    <button class="ent-chip" type="button" data-topic="World of Antiquity" data-creator="World of Antiquity" data-channel="UC64TYItcUS940vNWhQRnJWg" aria-pressed="false">World of Antiquity</button>
    <!-- More creators (batch 6): Aviation and space -->
    <button class="ent-chip" type="button" data-topic="310 Pilot" data-creator="310 Pilot" data-channel="UCcBTQfcjYcSkYvO4kXM5-Bg" aria-pressed="false">310 Pilot</button>
    <button class="ent-chip" type="button" data-topic="Air Safety Institute" data-creator="Air Safety Institute" data-channel="UCq4urPJHPbzOsQsgxYKGd2A" aria-pressed="false">Air Safety Institute</button>
    <button class="ent-chip" type="button" data-topic="Aldo Sterone" data-creator="Aldo Sterone - Aviation" data-channel="UCTHDyCC_q8q_8rn9mfuA8pA" aria-pressed="false">Aldo Sterone</button>
    <button class="ent-chip" type="button" data-topic="AstroKobi" data-creator="AstroKobi" data-channel="UCdl3ece6ZfQwsiLbMnh2bCw" aria-pressed="false">AstroKobi</button>
    <button class="ent-chip" type="button" data-topic="Astrum" data-creator="Astrum" data-channel="UC-9b7aDP6ZN0coj9-xFnrtw" aria-pressed="false">Astrum</button>
    <button class="ent-chip" type="button" data-topic="blancolirio" data-creator="blancolirio" data-channel="UCphqjYZxxzjNbONVmY-0J7Q" aria-pressed="false">blancolirio</button>
    <button class="ent-chip" type="button" data-topic="The Space Race" data-creator="Brad Lantz" data-channel="UC7b7ySinP4myt5_V7RBfmhg" aria-pressed="false">The Space Race</button>
    <button class="ent-chip" type="button" data-topic="C.W. Lemoine" data-creator="C.W. Lemoine" data-channel="UCEodFwnfPXdkzVPJZmuzAIg" aria-pressed="false">C.W. Lemoine</button>
    <button class="ent-chip" type="button" data-topic="CitationMax" data-creator="CitationMax" data-channel="UCnwxBsijr0eaDd18MJIAt4Q" aria-pressed="false">CitationMax</button>
    <button class="ent-chip" type="button" data-topic="Deep Astronomy" data-creator="Deep Astronomy" data-channel="UCQkLvACGWo8IlY1-WKfPp6g" aria-pressed="false">Deep Astronomy</button>
    <button class="ent-chip" type="button" data-topic="Dwaynes Aviation" data-creator="Dwaynes Aviation" data-channel="UCpCIZsJKPz4kZM2uQFpY2Tg" aria-pressed="false">Dwaynes Aviation</button>
    <button class="ent-chip" type="button" data-topic="FlightChops" data-creator="FlightChops" data-channel="UCPOMdL9KIwcFMG9Bxppk4Mw" aria-pressed="false">FlightChops</button>
    <button class="ent-chip" type="button" data-topic="Free Pilot Training" data-creator="Free Pilot Training" data-channel="UCRgBfZ1wb8K7vX949qtWIlQ" aria-pressed="false">Free Pilot Training</button>
    <button class="ent-chip" type="button" data-topic="Growling Sidewinder" data-creator="Growling Sidewinder" data-channel="UCh2rDh7vXGeoh1LlzL3QEwg" aria-pressed="false">Growling Sidewinder</button>
    <button class="ent-chip" type="button" data-topic="High Pressure Aviation Films" data-creator="High Pressure Aviation Films" data-channel="UCopOnltjd_os9EhR0nE_tSA" aria-pressed="false">High Pressure Aviation Films</button>
    <button class="ent-chip" type="button" data-topic="Joyplanes" data-creator="Joyplanes" data-channel="UCMcdwq_cRfNyQZExxXLqfgw" aria-pressed="false">Joyplanes</button>
    <button class="ent-chip" type="button" data-topic="RCScaleAirplanes" data-creator="RCScaleAirplanes" data-channel="UC1QF2Z_FyZTRpr9GSWRoxrA" aria-pressed="false">RCScaleAirplanes</button>
    <button class="ent-chip" type="button" data-topic="steveo1kinevo" data-creator="steveo1kinevo" data-channel="UCT4l4ov0PGeZ7Hrk_1i-5Ug" aria-pressed="false">steveo1kinevo</button>
    <button class="ent-chip" type="button" data-topic="Swiss001" data-creator="Swiss001" data-channel="UCYiaHzwtsww6phfxwUtZv8w" aria-pressed="false">Swiss001</button>
    <button class="ent-chip" type="button" data-topic="Travel Pilots" data-creator="Travel Pilots" data-channel="UCQ8xvVjPcV0On5R5NcoFweg" aria-pressed="false">Travel Pilots</button>
    <button class="ent-chip" type="button" data-topic="V101 SPACE" data-creator="V101 SPACE" data-channel="UC_MTPqgFSm_8WUWaCHIfUgQ" aria-pressed="false">V101 SPACE</button>
    <button class="ent-chip" type="button" data-topic="VASAviation" data-creator="VASAviation -" data-channel="UCuedf_fJVrOppky5gl3U6QQ" aria-pressed="false">VASAviation</button>
    <!-- More creators (batch 6): 3D printing and making -->
    <button class="ent-chip" type="button" data-topic="Andrew Camarata" data-creator="Andrew Camarata" data-channel="UCUujfNBK9uv3cIW-P5PX7vA" aria-pressed="false">Andrew Camarata</button>
    <button class="ent-chip" type="button" data-topic="Filament Friday" data-creator="CHEP" data-channel="UCsdc_0ZTXikARFEn2dRDJhg" aria-pressed="false">Filament Friday</button>
    <button class="ent-chip" type="button" data-topic="CNC Kitchen" data-creator="CNC Kitchen" data-channel="UCiczXOhGpvoQGhOL16EZiTg" aria-pressed="false">CNC Kitchen</button>
    <button class="ent-chip" type="button" data-topic="Jimmy DiResta" data-creator="jimmydiresta" data-channel="UCiEk4xHBbz0hZNIBBpowdYQ" aria-pressed="false">Jimmy DiResta</button>
    <button class="ent-chip" type="button" data-topic="Maker&#x27;s Muse" data-creator="Maker&#x27;s Muse" data-channel="UCxQbYGpbdrh-b2ND-AfIybg" aria-pressed="false">Maker&#x27;s Muse</button>
    <button class="ent-chip" type="button" data-topic="Nikodem Bartnik" data-creator="Nikodem Bartnik" data-channel="UChrCgXmIW1toX2B7viP6S7Q" aria-pressed="false">Nikodem Bartnik</button>
    <button class="ent-chip" type="button" data-topic="Proper Printing" data-creator="Proper Printing" data-channel="UCqfMW0tMZEciSXQym8x0EoQ" aria-pressed="false">Proper Printing</button>
    <button class="ent-chip" type="button" data-topic="RCLifeOn" data-creator="RCLifeOn" data-channel="UC873OURVczg_utAk8dXx_Uw" aria-pressed="false">RCLifeOn</button>
    <button class="ent-chip" type="button" data-topic="Teaching Tech" data-creator="Teaching Tech" data-channel="UCbgBDBrwsikmtoLqtpc59Bw" aria-pressed="false">Teaching Tech</button>
    <!-- More creators (batch 6): Home improvement and woodworking -->
    <button class="ent-chip" type="button" data-topic="CR Carpentry &amp; Remodeling" data-creator="CR Carpentry &amp; Remodeling" data-channel="UC8vqWUEeewyja5B-Im_VcQw" aria-pressed="false">CR Carpentry &amp; Remodeling</button>
    <button class="ent-chip" type="button" data-topic="Everyday Home Repairs" data-creator="Everyday Home Repairs" data-channel="UCw1V3VC3xAzL66X4VwqaKlg" aria-pressed="false">Everyday Home Repairs</button>
    <button class="ent-chip" type="button" data-topic="Gosforth Handyman" data-creator="Gosforth Handyman" data-channel="UC8HX5CxoGOt2q1uT7uQxLOw" aria-pressed="false">Gosforth Handyman</button>
    <button class="ent-chip" type="button" data-topic="HouseImprovements" data-creator="HouseImprovements" data-channel="UCpJ1vJPFqImom-NN2fkBS0A" aria-pressed="false">HouseImprovements</button>
    <button class="ent-chip" type="button" data-topic="Katz Moses" data-creator="katzmoses" data-channel="UCrCyP9kcxAd_smnUSDv5-KA" aria-pressed="false">Katz Moses</button>
    <button class="ent-chip" type="button" data-topic="Pask Makes" data-creator="Pask Makes" data-channel="UCNyGbxoEo6CQvaRVEvItxkA" aria-pressed="false">Pask Makes</button>
    <button class="ent-chip" type="button" data-topic="Rob Cosman" data-creator="RobCosman.com" data-channel="UCqp8oXLR84eiryfhNXK-nTA" aria-pressed="false">Rob Cosman</button>
    <button class="ent-chip" type="button" data-topic="The Samurai Carpenter" data-creator="The Samurai Carpenter" data-channel="UC06fO6LNH_AUgjbmqaZRV5Q" aria-pressed="false">The Samurai Carpenter</button>
    <button class="ent-chip" type="button" data-topic="This Old House" data-creator="This Old House" data-channel="UCUtWNBWbFL9We-cdXkiAuJA" aria-pressed="false">This Old House</button>
    <button class="ent-chip" type="button" data-topic="Vancouver Carpenter" data-creator="Vancouver Carpenter" data-channel="UCbZdXox6mKHdcT2QdVT-goQ" aria-pressed="false">Vancouver Carpenter</button>
    <button class="ent-chip" type="button" data-topic="Workshop Companion" data-creator="Workshop Companion" data-channel="UCk480B1pofOjThMfkBjhDpQ" aria-pressed="false">Workshop Companion</button>
    <!-- More creators (batch 6): Photography -->
    <button class="ent-chip" type="button" data-topic="Brandon Woelfel" data-creator="Brandon Woelfel" data-channel="UCkD-9tfURAMfqyf-8U5dSxw" aria-pressed="false">Brandon Woelfel</button>
    <button class="ent-chip" type="button" data-topic="First Man Photography" data-creator="First Man Photography" data-channel="UCwwjvMqaCoIderEkSuw6pjQ" aria-pressed="false">First Man Photography</button>
    <button class="ent-chip" type="button" data-topic="Gavin Hoey" data-creator="Gavin Hoey" data-channel="UCB9r-KZLgvgtfQl3TvAgNJQ" aria-pressed="false">Gavin Hoey</button>
    <button class="ent-chip" type="button" data-topic="FroKnowsPhoto" data-creator="Jared Polin" data-channel="UCZG-C5esGZyVfxO2qXa1Zmw" aria-pressed="false">FroKnowsPhoto</button>
    <button class="ent-chip" type="button" data-topic="Julia Trotti" data-creator="Julia Trotti" data-channel="UCxbCDVe8TuzLbPFnxlC55Nw" aria-pressed="false">Julia Trotti</button>
    <button class="ent-chip" type="button" data-topic="Mads Peter Iversen" data-creator="Mads Peter Iversen" data-channel="UCrWU2BpF6zvRFnkYHDDYHDg" aria-pressed="false">Mads Peter Iversen</button>
    <button class="ent-chip" type="button" data-topic="Micael Widell" data-creator="Micael Widell" data-channel="UCJ9XPzyAZ4JP1HqxAN71dMQ" aria-pressed="false">Micael Widell</button>
    <button class="ent-chip" type="button" data-topic="Nigel Danson" data-creator="Nigel Danson" data-channel="UCkJld-AoXurbT2jDnfM8qiA" aria-pressed="false">Nigel Danson</button>
    <button class="ent-chip" type="button" data-topic="Pierre T. Lambert" data-creator="Pierre T. Lambert" data-channel="UChuxvFyBYM3VtnLDz8l6vNA" aria-pressed="false">Pierre T. Lambert</button>
    <button class="ent-chip" type="button" data-topic="Sean Tucker" data-creator="Sean Tucker-Loves-a-Vid" data-channel="UCpnxVX81-qPyCdJ8NY0cTRg" aria-pressed="false">Sean Tucker</button>
    <button class="ent-chip" type="button" data-topic="SLR Lounge" data-creator="SLR Lounge | Photography Tutorials" data-channel="UCTSgfO_OkfRX8dm4YhCg3fg" aria-pressed="false">SLR Lounge</button>
    <button class="ent-chip" type="button" data-topic="The Art of Photography" data-creator="The Art of Photography" data-channel="UC7T8roVtC_3afWKTOGtLlBA" aria-pressed="false">The Art of Photography</button>
    <button class="ent-chip" type="button" data-topic="Thomas Heaton" data-creator="Thomas Heaton" data-channel="UCfhW84xfA6gEc4hDK90rR1Q" aria-pressed="false">Thomas Heaton</button>
    <!-- More creators (batch 6): Cooking and baking -->
    <button class="ent-chip" type="button" data-topic="Butternut Bakery" data-creator="Butternut Bakery" data-channel="UCX4_OImJthw8ciEepFSXRXw" aria-pressed="false">Butternut Bakery</button>
    <button class="ent-chip" type="button" data-topic="Cakes By Marian" data-creator="Cakes By Marian" data-channel="UCrMZdg4rbH-tXYJGl4HdWuQ" aria-pressed="false">Cakes By Marian</button>
    <button class="ent-chip" type="button" data-topic="ChefSteps" data-creator="ChefSteps" data-channel="UCxD2E-bVoUbaVFL0Q3PvJTg" aria-pressed="false">ChefSteps</button>
    <button class="ent-chip" type="button" data-topic="Claire Saffitz" data-creator="Claire Saffitz x Dessert Person" data-channel="UCvw6Y1kr_8bp6B5m1dqNyiw" aria-pressed="false">Claire Saffitz</button>
    <button class="ent-chip" type="button" data-topic="Cocoa Butter" data-creator="Cocoa Butter" data-channel="UCcOWHZl_mlhs2Yjo9Lyhb7g" aria-pressed="false">Cocoa Butter</button>
    <button class="ent-chip" type="button" data-topic="Helly&#x27;s Simple Recipe" data-creator="Helly&#x27;s Simple Recipe" data-channel="UCY8J23P_GQHPoGh2XetHGdQ" aria-pressed="false">Helly&#x27;s Simple Recipe</button>
    <button class="ent-chip" type="button" data-topic="JonnyCakes" data-creator="JonnyCakes" data-channel="UCp9hJSTr4zj4bDoGAusKpWQ" aria-pressed="false">JonnyCakes</button>
    <button class="ent-chip" type="button" data-topic="Recipe30" data-creator="Recipe30" data-channel="UCy_iF2lqOucgmK1BLCl-6vQ" aria-pressed="false">Recipe30</button>
    <button class="ent-chip" type="button" data-topic="Sugar Spun Run" data-creator="Sugar Spun Run" data-channel="UCaRak5TaHSILxHvwxWcLzkw" aria-pressed="false">Sugar Spun Run</button>
    <button class="ent-chip" type="button" data-topic="The Everyday Recipe" data-creator="The Everyday Recipe" data-channel="UCUONIFHXBE76RKFUtuzBebA" aria-pressed="false">The Everyday Recipe</button>
    <!-- More creators (batch 7): Esports and competitive play -->
    <button class="ent-chip" type="button" data-topic="3kliksphilip" data-creator="3kliksphilip" data-channel="UCmu9PVIZBk-ZCi-Sk2F2utA" aria-pressed="false">3kliksphilip</button>
    <button class="ent-chip" type="button" data-topic="Anomaly" data-creator="Anomaly" data-channel="UCcqsx0NjdN3Ng9Nd8VSOlXg" aria-pressed="false">Anomaly</button>
    <button class="ent-chip" type="button" data-topic="Core-A Gaming" data-creator="Core-A Gaming" data-channel="UCT7njg__VOy3n-SvXemDHvg" aria-pressed="false">Core-A Gaming</button>
    <button class="ent-chip" type="button" data-topic="CybertronVGC" data-creator="CybertronVGC" data-channel="UCYoTO-akZCsiusTe4rBxfhA" aria-pressed="false">CybertronVGC</button>
    <button class="ent-chip" type="button" data-topic="Elmapuddy" data-creator="Elmapuddy" data-channel="UCBKXQ-XSihIdD5Xh82F8MpA" aria-pressed="false">Elmapuddy</button>
    <button class="ent-chip" type="button" data-topic="NadeKing" data-creator="NadeKing" data-channel="UC5_YHkJ1i5E7E5J5wuU7oyw" aria-pressed="false">NadeKing</button>
    <button class="ent-chip" type="button" data-topic="Rooflemonger" data-creator="rooflemonger" data-channel="UC-zoo0r7MUN8qD34J8s3Pqw" aria-pressed="false">Rooflemonger</button>
    <button class="ent-chip" type="button" data-topic="Ryscu" data-creator="Ryscu" data-channel="UC_kXrYB-00uPaJvpRVrMilg" aria-pressed="false">Ryscu</button>
    <button class="ent-chip" type="button" data-topic="SunlessKhan" data-creator="SunlessKhan" data-channel="UCocHtA1ADT6kTObipYzJoww" aria-pressed="false">SunlessKhan</button>
    <button class="ent-chip" type="button" data-topic="TheoryFighter" data-creator="TheoryFighter" data-channel="UCmSXm8C4D_jq0nKMCzTTyLg" aria-pressed="false">TheoryFighter</button>
    <button class="ent-chip" type="button" data-topic="Vandiril" data-creator="Vandiril" data-channel="UCZ-oWkpMnHjTJpeOOlD80OA" aria-pressed="false">Vandiril</button>
    <button class="ent-chip" type="button" data-topic="vooCSGO" data-creator="voocsgo" data-channel="UC2vjGuOTH-KcRCLSm5F3oUA" aria-pressed="false">vooCSGO</button>
    <button class="ent-chip" type="button" data-topic="Wayton Pilkin" data-creator="Wayton Pilkin" data-channel="UCeg2dFpnarFPI14hbN_5rKg" aria-pressed="false">Wayton Pilkin</button>
    <button class="ent-chip" type="button" data-topic="WolfeyVGC" data-creator="WolfeyVGC" data-channel="UC9OZkS1Mhl5UvKSiPrYqsxg" aria-pressed="false">WolfeyVGC</button>
    <!-- More creators (batch 7): Speedruns -->
    <button class="ent-chip" type="button" data-topic="Simply" data-creator="Blox simply" data-channel="UCqkY7p08Puea8sm_uCL3dZw" aria-pressed="false">Simply</button>
    <button class="ent-chip" type="button" data-topic="Cheese05" data-creator="cheese05" data-channel="UC9wsfrHpww4lZq9KxM80_PA" aria-pressed="false">Cheese05</button>
    <button class="ent-chip" type="button" data-topic="Clint Stevens" data-creator="Clint Stevens" data-channel="UCYsGgfAcQ91Fpda3_O-h0LA" aria-pressed="false">Clint Stevens</button>
    <button class="ent-chip" type="button" data-topic="ESA Speedrunning" data-creator="ESA Speedrunning" data-channel="UC3Oe-jfrIqEGygxYBYyN6jQ" aria-pressed="false">ESA Speedrunning</button>
    <button class="ent-chip" type="button" data-topic="Gymnast86" data-creator="gymnast86" data-channel="UCJxsAjbKGzdq9__bqTEf_fQ" aria-pressed="false">Gymnast86</button>
    <button class="ent-chip" type="button" data-topic="Karl Jobst" data-creator="Karl Jobst" data-channel="UC3ltptWa0xfrDweghW94Acg" aria-pressed="false">Karl Jobst</button>
    <button class="ent-chip" type="button" data-topic="LD Speedruns" data-creator="LD Speedruns" data-channel="UCbXPrdGItlejMAK2KLzm4pA" aria-pressed="false">LD Speedruns</button>
    <button class="ent-chip" type="button" data-topic="Linkus7" data-creator="Linkus7" data-channel="UCAnzaHhB0ONtwDkYdc3MFCw" aria-pressed="false">Linkus7</button>
    <button class="ent-chip" type="button" data-topic="Mitten Squad" data-creator="Mitten Squad" data-channel="UC7FldPQ7aT7Slikg7tZc30g" aria-pressed="false">Mitten Squad</button>
    <button class="ent-chip" type="button" data-topic="Niftski" data-creator="Niftski" data-channel="UCWdQCuLMf45n-_PHWu4sJNw" aria-pressed="false">Niftski</button>
    <button class="ent-chip" type="button" data-topic="PointCrow" data-creator="PointCrow" data-channel="UCG6zBb8GZKo1XZW4eHdg-0Q" aria-pressed="false">PointCrow</button>
    <button class="ent-chip" type="button" data-topic="SmallAnt" data-creator="SmallAnt" data-channel="UC0VVYtw21rg2cokUystu2Dw" aria-pressed="false">SmallAnt</button>
    <button class="ent-chip" type="button" data-topic="Sockfolder" data-creator="sockfolder" data-channel="UCTOi27Bbxjj-e28s_HOcAwQ" aria-pressed="false">Sockfolder</button>
    <button class="ent-chip" type="button" data-topic="tomatoanus" data-creator="tomatoanus" data-channel="UCm6GSA5OROHcIBNkXkH53zQ" aria-pressed="false">tomatoanus</button>
    <button class="ent-chip" type="button" data-topic="Ymfah" data-creator="ymfah" data-channel="UC17vsYVoIwch5UzPar1LDmQ" aria-pressed="false">Ymfah</button>
    <button class="ent-chip" type="button" data-topic="ZFG" data-creator="ZFG" data-channel="UCk9RA3G-aVQXvp7-Q4Ac9kQ" aria-pressed="false">ZFG</button>
    <!-- More creators (batch 7): Retro and emulation -->
    <button class="ent-chip" type="button" data-topic="Adrian&#x27;s Digital Basement" data-creator="Adrian&#x27;s Digital Basement" data-channel="UCE5dIscvDxrb7CD5uiJJOiw" aria-pressed="false">Adrian&#x27;s Digital Basement</button>
    <button class="ent-chip" type="button" data-topic="Digital Foundry" data-creator="Digital Foundry" data-channel="UC9PBzalIcEQCsiIkq36PyUA" aria-pressed="false">Digital Foundry</button>
    <button class="ent-chip" type="button" data-topic="ETA PRIME" data-creator="ETA PRIME" data-channel="UC_0CVCfC_3iuHqmyClu59Uw" aria-pressed="false">ETA PRIME</button>
    <button class="ent-chip" type="button" data-topic="Kim Justice" data-creator="kimjustice" data-channel="UCp4lNBY8KO3Xs5780Qfsz2Q" aria-pressed="false">Kim Justice</button>
    <button class="ent-chip" type="button" data-topic="Modern Vintage Gamer" data-creator="Modern Vintage Gamer" data-channel="UCjFaPUcJU1vwk193mnW_w1w" aria-pressed="false">Modern Vintage Gamer</button>
    <button class="ent-chip" type="button" data-topic="phawx" data-creator="phawx" data-channel="UChaY4cXTY1aw02HGYcG3O5A" aria-pressed="false">phawx</button>
    <button class="ent-chip" type="button" data-topic="Retro Game Corps" data-creator="Retro Game Corps" data-channel="UCoZQiN0o7f36H7PaW4fVhFw" aria-pressed="false">Retro Game Corps</button>
    <button class="ent-chip" type="button" data-topic="strafefox" data-creator="strafefox" data-channel="UCtt_NEKZ4MoH4O7BT3SbXTA" aria-pressed="false">strafefox</button>
    <button class="ent-chip" type="button" data-topic="Techmoan" data-creator="Techmoan" data-channel="UC5I2hjZYiW9gZPVkvzM8_Cw" aria-pressed="false">Techmoan</button>
    <!-- More creators (batch 7): Minecraft SMP and survival -->
    <button class="ent-chip" type="button" data-topic="Ashswag" data-creator="ashswag" data-channel="UCCA0tdsd4tZc6j8HHtmprHw" aria-pressed="false">Ashswag</button>
    <button class="ent-chip" type="button" data-topic="FlameFrags" data-creator="flamefrags" data-channel="UCkvg04omHN08nuKdvKZoNuA" aria-pressed="false">FlameFrags</button>
    <button class="ent-chip" type="button" data-topic="Rekrap2" data-creator="rekrap2" data-channel="UCvt0HYxX34vUvqu66HLXeUw" aria-pressed="false">Rekrap2</button>
    <button class="ent-chip" type="button" data-topic="TSMC - Minecraft" data-creator="TSMC - Minecraft" data-channel="UCIui-Mt1PmcJYpoBATftj7g" aria-pressed="false">TSMC - Minecraft</button>
    <!-- More creators (batch 7): Modded Minecraft showcases -->
    <button class="ent-chip" type="button" data-topic="Boodlyneck" data-creator="Boodlyneck" data-channel="UC5YgDdWRK9bZSvvMoGvlU3Q" aria-pressed="false">Boodlyneck</button>
    <button class="ent-chip" type="button" data-topic="doctor4t" data-creator="doctor4t" data-channel="UCROkFwHWMk5QeZK_LHJPu5g" aria-pressed="false">doctor4t</button>
    <button class="ent-chip" type="button" data-topic="Mysticat" data-creator="mysticat" data-channel="UC9mvRrl9o7rG65ABsGVvDBw" aria-pressed="false">Mysticat</button>
    <!-- More creators (batch 7): Roblox games and obbies -->
    <button class="ent-chip" type="button" data-topic="Diabolo Roblox" data-creator="Diabolo Roblox" data-channel="UCpEcfi1RhRXpR_agOvixiig" aria-pressed="false">Diabolo Roblox</button>
    <button class="ent-chip" type="button" data-topic="GEMI ROBLOX" data-creator="GEMI ROBLOX" data-channel="UCiRd_9DUd9T1XHoc17H4KjQ" aria-pressed="false">GEMI ROBLOX</button>
    <button class="ent-chip" type="button" data-topic="Litsu Roblox" data-creator="Litsu Roblox" data-channel="UC8BxpZRLbK7gbi8QOkXH-vw" aria-pressed="false">Litsu Roblox</button>
    <button class="ent-chip" type="button" data-topic="Miss Darkito Roblox" data-creator="Miss Darkito Roblox" data-channel="UCQuqWdCDYpG55p-iYN5yMpA" aria-pressed="false">Miss Darkito Roblox</button>
    <button class="ent-chip" type="button" data-topic="Roplex" data-creator="Roplex" data-channel="UCwWs5sI_BpaSiFeLkW-KTbg" aria-pressed="false">Roplex</button>
    <button class="ent-chip" type="button" data-topic="Shado Roblox" data-creator="Shado Roblox" data-channel="UCcxuqPErMtJbqpP6ObGc0kA" aria-pressed="false">Shado Roblox</button>
    <button class="ent-chip" type="button" data-topic="Tactique Roblox" data-creator="Tactique Roblox" data-channel="UCPUVnmchynqFx8qRSotgkBQ" aria-pressed="false">Tactique Roblox</button>
    <button class="ent-chip" type="button" data-topic="Talcado Roblox" data-creator="Talcado Roblox" data-channel="UC6T_o0jUVzMhHillc17VDkg" aria-pressed="false">Talcado Roblox</button>
    <button class="ent-chip" type="button" data-topic="Ysto Roblox" data-creator="Ysto Roblox" data-channel="UCmxfLuhMouaQc-GQWtyMtwA" aria-pressed="false">Ysto Roblox</button>
    <!-- More creators (batch 7): Game design and devlogs -->
    <button class="ent-chip" type="button" data-topic="Acerola" data-creator="ACEROLA_TV" data-channel="UCCv-mMtLEWSqIgKcJna6CuA" aria-pressed="false">Acerola</button>
    <button class="ent-chip" type="button" data-topic="Best Indie Games" data-creator="Best Indie Games" data-channel="UCCd3jyJmOFzkJEMj5Bp89rw" aria-pressed="false">Best Indie Games</button>
    <button class="ent-chip" type="button" data-topic="BiteMe Games" data-creator="BiteMe Games" data-channel="UCHUgO0pyXWkGnQUYp5JgoUg" aria-pressed="false">BiteMe Games</button>
    <button class="ent-chip" type="button" data-topic="Blackthornprod" data-creator="Blackthornprod" data-channel="UC9Z1XWw1kmnvOOFsj6Bzy2g" aria-pressed="false">Blackthornprod</button>
    <button class="ent-chip" type="button" data-topic="Design Doc" data-creator="Design Doc" data-channel="UCNOVwMpD-5A1xzcQGbIHNeA" aria-pressed="false">Design Doc</button>
    <button class="ent-chip" type="button" data-topic="Goodgis" data-creator="Goodgis" data-channel="UCdXUwmzmhitTRqtPLazyetg" aria-pressed="false">Goodgis</button>
    <button class="ent-chip" type="button" data-topic="Miziziziz" data-creator="Miziziziz" data-channel="UCaoqVlqPTH78_xjTjTOMcmQ" aria-pressed="false">Miziziziz</button>
    <button class="ent-chip" type="button" data-topic="Pezzza&#x27;s Work" data-creator="Pezzza&#x27;s Work" data-channel="UCFR-QlAx0qFHN9-QmcrpHnQ" aria-pressed="false">Pezzza&#x27;s Work</button>
    <button class="ent-chip" type="button" data-topic="ThinMatrix" data-creator="ThinMatrix" data-channel="UCUkRj4qoT1bsWpE_C8lZYoQ" aria-pressed="false">ThinMatrix</button>
    <!-- More creators (batch 7): Horror games -->
    <button class="ent-chip" type="button" data-topic="Alpha Beta Gamer" data-creator="Alpha Beta Gamer" data-channel="UCXKNiazqmuUi9CeX_kyDpjw" aria-pressed="false">Alpha Beta Gamer</button>
    <button class="ent-chip" type="button" data-topic="Berleezy" data-creator="berleezy" data-channel="UCp1VWSTrt2cUBInkn4dUmDA" aria-pressed="false">Berleezy</button>
    <button class="ent-chip" type="button" data-topic="CJUGames" data-creator="CJUGames" data-channel="UCeAXVwwurpvQVJozU1GipTg" aria-pressed="false">CJUGames</button>
    <button class="ent-chip" type="button" data-topic="DashieGames" data-creator="DashieGames" data-channel="UCERUmrDh9hmqEXBsnYFNTIA" aria-pressed="false">DashieGames</button>
    <button class="ent-chip" type="button" data-topic="Jacob Geller" data-creator="Jacob Geller" data-channel="UCeTfBygNb1TahcNpZyELO8g" aria-pressed="false">Jacob Geller</button>
    <button class="ent-chip" type="button" data-topic="John Wolfe" data-creator="John Wolfe" data-channel="UCSjXXHwfaDq1w9oQ0xgOFNg" aria-pressed="false">John Wolfe</button>
    <button class="ent-chip" type="button" data-topic="ManlyBadassHero" data-creator="ManlyBadassHero" data-channel="UCKv8Rrrdc9oxLJmdHItafLA" aria-pressed="false">ManlyBadassHero</button>
    <button class="ent-chip" type="button" data-topic="SHN Survival Horror Network" data-creator="SHN Survival Horror Network" data-channel="UC4jOVIDDfiSo_8Ywrdqb95w" aria-pressed="false">SHN Survival Horror Network</button>
    <!-- More creators (batch 7): Sim racing and flight sims -->
    <button class="ent-chip" type="button" data-topic="Airforceproud95" data-creator="Airforceproud95" data-channel="UCfoK9LI9vmQQ36zqsFZtNJQ" aria-pressed="false">Airforceproud95</button>
    <button class="ent-chip" type="button" data-topic="Aus Flight Simmer" data-creator="Aus Flight Simmer" data-channel="UC1s_8hYVql2DuDmwuBt9yJA" aria-pressed="false">Aus Flight Simmer</button>
    <button class="ent-chip" type="button" data-topic="British Avgeek" data-creator="British Avgeek" data-channel="UCiRbrJu4xfX7uRtZpXdFEdg" aria-pressed="false">British Avgeek</button>
    <button class="ent-chip" type="button" data-topic="Drawyah" data-creator="Drawyah" data-channel="UCFESEwS4dHmBPNJYhrTdu_Q" aria-pressed="false">Drawyah</button>
    <button class="ent-chip" type="button" data-topic="FilbertFlies" data-creator="FilbertFlies" data-channel="UCmiXdxpQlbpFLCA-Mb_diww" aria-pressed="false">FilbertFlies</button>
    <button class="ent-chip" type="button" data-topic="Jimmy Broadbent" data-creator="James Broadbent" data-channel="UCOYYthlXkedT_BYFC6Xyc-A" aria-pressed="false">Jimmy Broadbent</button>
    <button class="ent-chip" type="button" data-topic="Jardier" data-creator="Jardier" data-channel="UCQyjqyKpJfD7BmJb37ABLyw" aria-pressed="false">Jardier</button>
    <button class="ent-chip" type="button" data-topic="OverKill Simulations" data-creator="OverKillSimulations" data-channel="UC3VY4ObSBiPjHJ9Z5NJ1sAw" aria-pressed="false">OverKill Simulations</button>
    <button class="ent-chip" type="button" data-topic="Super GT" data-creator="Super GT" data-channel="UC-sJ8u8eu_ivfzekwkue38g" aria-pressed="false">Super GT</button>
    <button class="ent-chip" type="button" data-topic="TheFlightDoc" data-creator="TheFlightDoc" data-channel="UCkMfoTWmop9-TYN-T5Y5Tbw" aria-pressed="false">TheFlightDoc</button>
    <!-- More creators (batch 7): Football and basketball analysis -->
    <button class="ent-chip" type="button" data-topic="Breakthrough Basketball" data-creator="BreakthroughBBall" data-channel="UCzJCrbhgN4ahgRq0BnI9g6w" aria-pressed="false">Breakthrough Basketball</button>
    <button class="ent-chip" type="button" data-topic="By Any Means Basketball" data-creator="By Any Means Basketball" data-channel="UC6K-_cvzQldsxdHUvVnX9ug" aria-pressed="false">By Any Means Basketball</button>
    <button class="ent-chip" type="button" data-topic="Football Meta" data-creator="Football Meta" data-channel="UCOdR79CQSet6tQrKVbfIaQg" aria-pressed="false">Football Meta</button>
    <button class="ent-chip" type="button" data-topic="Half Court Hoops" data-creator="Half Court Hoops" data-channel="UCTZ-4YHnFJWq1se1xl84Bcg" aria-pressed="false">Half Court Hoops</button>
    <button class="ent-chip" type="button" data-topic="Hoop Vision" data-creator="hoopvision68" data-channel="UCWjDw4A6654SyA3ryTy00Uw" aria-pressed="false">Hoop Vision</button>
    <button class="ent-chip" type="button" data-topic="Hugh Wizzy" data-creator="hughwizzy" data-channel="UCXLpJzlNE0tZfdXjHhGHN5Q" aria-pressed="false">Hugh Wizzy</button>
    <button class="ent-chip" type="button" data-topic="James Allcott" data-creator="James Lawrence Allcott" data-channel="UCBo6GODq8tM6iuIEvxFUEqw" aria-pressed="false">James Allcott</button>
    <button class="ent-chip" type="button" data-topic="Phil Handy" data-creator="Phil Handy" data-channel="UC4UEDK2mADDF550xXq01YpA" aria-pressed="false">Phil Handy</button>
    <button class="ent-chip" type="button" data-topic="Pure Sweat Basketball" data-creator="Pure Sweat Basketball" data-channel="UCENoE4SyCBqzMDxtfJv7T1Q" aria-pressed="false">Pure Sweat Basketball</button>
    <button class="ent-chip" type="button" data-topic="Statman Dave" data-creator="Statman Dave" data-channel="UCXzrxvm0Jqq1OpSZQhT6lEQ" aria-pressed="false">Statman Dave</button>
    <button class="ent-chip" type="button" data-topic="THINCPRO Basketball" data-creator="THINCPRO Basketball" data-channel="UCObxiqutmqd6DKK5jsLfmdw" aria-pressed="false">THINCPRO Basketball</button>
    <!-- More creators (batch 7): Boxing and MMA -->
    <button class="ent-chip" type="button" data-topic="Boxing Legends" data-creator="BOXING LEGENDS" data-channel="UChq3LlzEkeAdXQOy9JjQjXw" aria-pressed="false">Boxing Legends</button>
    <button class="ent-chip" type="button" data-topic="Lawrence Kenshin" data-creator="Lawrence Kenshin" data-channel="UC9tDOUA6AnQ7LNe3b70QwKA" aria-pressed="false">Lawrence Kenshin</button>
    <button class="ent-chip" type="button" data-topic="Skillr Boxing" data-creator="Skillr Boxing" data-channel="UCczcxCUOJu9agXPKQcTa2RQ" aria-pressed="false">Skillr Boxing</button>
    <button class="ent-chip" type="button" data-topic="The Heart of Boxing!" data-creator="The Heart of Boxing!" data-channel="UCnZY7IazmG3Bm2BSquQnTHA" aria-pressed="false">The Heart of Boxing!</button>
    <button class="ent-chip" type="button" data-topic="The MMA Guru" data-creator="THE MMA GURU" data-channel="UCIhQvpinmS8Eq6PrQ021DKQ" aria-pressed="false">The MMA Guru</button>
    <button class="ent-chip" type="button" data-topic="The Weasle" data-creator="theweasle" data-channel="UCSRkvX_1zAckKvWDBNLH99Q" aria-pressed="false">The Weasle</button>
    <!-- More creators (batch 7): Skate and BMX -->
    <button class="ent-chip" type="button" data-topic="Adam LZ" data-creator="Adam LZ" data-channel="UCXIYLgIp6DYZHjmUUUXErmg" aria-pressed="false">Adam LZ</button>
    <button class="ent-chip" type="button" data-topic="Braille Skateboarding" data-creator="Braille Skateboarding" data-channel="UC9PgszLOAWhQC6orYejcJlw" aria-pressed="false">Braille Skateboarding</button>
    <button class="ent-chip" type="button" data-topic="Cult Crew" data-creator="Cult Crew" data-channel="UCUXFXlTfxxykngI4m_LmYWg" aria-pressed="false">Cult Crew</button>
    <button class="ent-chip" type="button" data-topic="FTL BMX" data-creator="FTL BMX" data-channel="UCmJ8nZ_rURw7cQPByQjK59A" aria-pressed="false">FTL BMX</button>
    <button class="ent-chip" type="button" data-topic="John Hill" data-creator="John Hill" data-channel="UCEvzv3C8BR8d6r2VRqqsA_A" aria-pressed="false">John Hill</button>
    <button class="ent-chip" type="button" data-topic="Jonny Giger" data-creator="Jonny Giger" data-channel="UCVooVnzQxPSTXTMzSi1s6uw" aria-pressed="false">Jonny Giger</button>
    <button class="ent-chip" type="button" data-topic="Scotty Cranmer" data-creator="Scotty Cranmer" data-channel="UCxS2lX7728bTnmK1t21bYlA" aria-pressed="false">Scotty Cranmer</button>
    <button class="ent-chip" type="button" data-topic="Skate IQ" data-creator="Skate IQ" data-channel="UC-Pk-TTaSrDOjkPKQ7C8HXQ" aria-pressed="false">Skate IQ</button>
    <button class="ent-chip" type="button" data-topic="Spencer Foresman" data-creator="Spencer Foresman" data-channel="UCQsNNWoGmf0tN2mi04c7hnA" aria-pressed="false">Spencer Foresman</button>
    <button class="ent-chip" type="button" data-topic="T77 BMX" data-creator="T77 BMX" data-channel="UCOjwzSdkWx8qh42ggbF5dBQ" aria-pressed="false">T77 BMX</button>
    <!-- More creators (batch 7): Fishing and outdoors -->
    <button class="ent-chip" type="button" data-topic="Aminiakk Fishing" data-creator="Aminiakk Fishing" data-channel="UC2MXJJeaUQXuktvltA_jWNQ" aria-pressed="false">Aminiakk Fishing</button>
    <button class="ent-chip" type="button" data-topic="Bama Saltwater" data-creator="Bama Saltwater" data-channel="UCucMuDjhxzDQ6bDOR1eHv0Q" aria-pressed="false">Bama Saltwater</button>
    <button class="ent-chip" type="button" data-topic="Dryfly Outdoors" data-creator="Dryfly Outdoors" data-channel="UCfn1mOyO4v5GL4jWEWfC8sg" aria-pressed="false">Dryfly Outdoors</button>
    <button class="ent-chip" type="button" data-topic="Fisherman&#x27;s Life" data-creator="Fisherman&#x27;s Life" data-channel="UCC7WFw42VnywQRvewSq29eg" aria-pressed="false">Fisherman&#x27;s Life</button>
    <button class="ent-chip" type="button" data-topic="Fishing with Rod" data-creator="Fishing with Rod" data-channel="UCArTRQlRblS8XSRxs73_FGQ" aria-pressed="false">Fishing with Rod</button>
    <button class="ent-chip" type="button" data-topic="Scarna Fishing" data-creator="Scarna Fishing" data-channel="UCrdH-v7wr6nYBl38G2xcR-A" aria-pressed="false">Scarna Fishing</button>
    <button class="ent-chip" type="button" data-topic="The Fish Locker" data-creator="The Fish Locker" data-channel="UCnfvGJ1TY-BG6-vzoLU1fSw" aria-pressed="false">The Fish Locker</button>
    <!-- More creators (batch 7): Aquariums and reptiles -->
    <button class="ent-chip" type="button" data-topic="AquariumDomain" data-creator="AquariumDomain" data-channel="UCrTODZHL0usXr1Y6l_VK9Kw" aria-pressed="false">AquariumDomain</button>
    <button class="ent-chip" type="button" data-topic="Australian Reptile Park" data-creator="Australian Reptile Park" data-channel="UCXEA-bmkdoOnx-YnzjNLDSQ" aria-pressed="false">Australian Reptile Park</button>
    <button class="ent-chip" type="button" data-topic="Bentley Pascoe" data-creator="Bentley Pascoe" data-channel="UCKH-Tp3vlWIq4_XiD_6n3NA" aria-pressed="false">Bentley Pascoe</button>
    <button class="ent-chip" type="button" data-topic="King of DIY" data-creator="Christopher Walker" data-channel="UCzmR-zGD3sXj6BB9ZOeyyyQ" aria-pressed="false">King of DIY</button>
    <button class="ent-chip" type="button" data-topic="Danny&#x27;s Aquariums" data-creator="Danny&#x27;s Aquariums" data-channel="UCXemjF1MZJhjshBeFdlU4ug" aria-pressed="false">Danny&#x27;s Aquariums</button>
    <button class="ent-chip" type="button" data-topic="Elle&#x27;s Reptiles" data-creator="Elle&#x27;s Reptiles" data-channel="UCKDHM8V5bGutbLvPyGpRtfw" aria-pressed="false">Elle&#x27;s Reptiles</button>
    <button class="ent-chip" type="button" data-topic="Fish For Thought" data-creator="Fish For Thought" data-channel="UC7FGRFoYxaTk5CTQ4WTtJOg" aria-pressed="false">Fish For Thought</button>
    <button class="ent-chip" type="button" data-topic="GoHerping" data-creator="GoHerping" data-channel="UCxZQfGBeFsz6J_wfFKw-kvA" aria-pressed="false">GoHerping</button>
    <button class="ent-chip" type="button" data-topic="Leopard Gecko" data-creator="leopardgecko" data-channel="UCTe26n7quVp2IPD8oDiI0PQ" aria-pressed="false">Leopard Gecko</button>
    <button class="ent-chip" type="button" data-topic="MJ Aquascaping" data-creator="MJ Aquascaping" data-channel="UCZt0DA238-CmgriSgjeTjUA" aria-pressed="false">MJ Aquascaping</button>
    <button class="ent-chip" type="button" data-topic="New England Reptile" data-creator="New England Reptile Distributors" data-channel="UCNE12Avqho69UIse-RonCVQ" aria-pressed="false">New England Reptile</button>
    <!-- More creators (batch 7): Model kits and dioramas -->
    <button class="ent-chip" type="button" data-topic="International Scale Modeller" data-creator="International Scale Modeller" data-channel="UCERZRnW_I0acIiDsORviL-Q" aria-pressed="false">International Scale Modeller</button>
    <button class="ent-chip" type="button" data-topic="Mecha Gaikotsu" data-creator="Mecha Gaikotsu" data-channel="UCowMgqWFV83mFHLKo32_O4w" aria-pressed="false">Mecha Gaikotsu</button>
    <button class="ent-chip" type="button" data-topic="PLASMO" data-creator="plasmo" data-channel="UC6i3jZ4hU-l1n_v_edGcMzg" aria-pressed="false">PLASMO</button>
    <button class="ent-chip" type="button" data-topic="Quick Kits" data-creator="Quick Kits" data-channel="UCWPk2gm6bRIouyW4pyEw7CQ" aria-pressed="false">Quick Kits</button>
    <button class="ent-chip" type="button" data-topic="Real Terrain Hobbies" data-creator="Real Terrain Hobbies" data-channel="UCJ0ihYQ-HOCbDL69LWnDx3w" aria-pressed="false">Real Terrain Hobbies</button>
    <button class="ent-chip" type="button" data-topic="Scale Model Medic" data-creator="Scalemodelmedic" data-channel="UCNFwUnVfLwM8THyohoQXBAQ" aria-pressed="false">Scale Model Medic</button>
    <button class="ent-chip" type="button" data-topic="Zaku Aurelius" data-creator="ZakuAurelius" data-channel="UCAgGBehH9xUCSuGvbatgVzg" aria-pressed="false">Zaku Aurelius</button>
    <!-- More creators (batch 7): LEGO -->
    <button class="ent-chip" type="button" data-topic="All New Bricks" data-creator="All New Bricks" data-channel="UCSMV8NLkBvRpCCVI4OInB0Q" aria-pressed="false">All New Bricks</button>
    <button class="ent-chip" type="button" data-topic="Brick Machines" data-creator="Brick Machines" data-channel="UCly-ZW4hcXU5MPLGpuQBFdA" aria-pressed="false">Brick Machines</button>
    <button class="ent-chip" type="button" data-topic="Brick Science" data-creator="Brick Science" data-channel="UCpQB577lHFyWTyvrS73Ldlg" aria-pressed="false">Brick Science</button>
    <button class="ent-chip" type="button" data-topic="Brick Technology" data-creator="Brick Technology" data-channel="UCUuvZ0skL2WYZ3rhPMZbfdA" aria-pressed="false">Brick Technology</button>
    <button class="ent-chip" type="button" data-topic="Brickcrafts" data-creator="Brickcrafts" data-channel="UCTGHqw41qk_WyK3wJK7nweg" aria-pressed="false">Brickcrafts</button>
    <button class="ent-chip" type="button" data-topic="Brickitect" data-creator="brickitect" data-channel="UC-LJgOHir8UyxoboIe-cQZA" aria-pressed="false">Brickitect</button>
    <button class="ent-chip" type="button" data-topic="Bricksie" data-creator="Bricksie" data-channel="UC8tsuj8_Is8-_eUCMWHfShA" aria-pressed="false">Bricksie</button>
    <button class="ent-chip" type="button" data-topic="JANGBRiCKS" data-creator="JANGBRiCKS" data-channel="UCH09uL3dLqsVsOh0XmapzLQ" aria-pressed="false">JANGBRiCKS</button>
    <button class="ent-chip" type="button" data-topic="just2good" data-creator="just2good" data-channel="UCp_mZttcKNIcUBVdi0wTdIA" aria-pressed="false">just2good</button>
    <button class="ent-chip" type="button" data-topic="MandR Productions" data-creator="MandRproductions" data-channel="UCLnr9MzQ_v_a_OPmJkye5lA" aria-pressed="false">MandR Productions</button>
    <button class="ent-chip" type="button" data-topic="MiniSuperHeroesToday" data-creator="MiniSuperHeroesToday" data-channel="UCKCl5WS3xfJ9mU7bdBeGa2Q" aria-pressed="false">MiniSuperHeroesToday</button>
    <button class="ent-chip" type="button" data-topic="RJBricks" data-creator="rjbricks 1810" data-channel="UCNNkLLwjeX2n5f87US8LeaQ" aria-pressed="false">RJBricks</button>
    <button class="ent-chip" type="button" data-topic="Solid Brix Studios" data-creator="Solid Brix Studios" data-channel="UC_EahESpmOsO_5hAmsNSqlw" aria-pressed="false">Solid Brix Studios</button>
    <button class="ent-chip" type="button" data-topic="Z3Cubing" data-creator="Z3Cubing" data-channel="UCfdLRU02ubhIpmDIh7j9kHA" aria-pressed="false">Z3Cubing</button>
    <!-- More creators (batch 7): Puzzles and maths -->
    <button class="ent-chip" type="button" data-topic="Andy Math" data-creator="Andy Math" data-channel="UC6KhU3AMLHC-qv7tj0ZJduw" aria-pressed="false">Andy Math</button>
    <button class="ent-chip" type="button" data-topic="Combo Class" data-creator="Combo Class" data-channel="UC_3urRDzQbfOh2eh1fYfnLQ" aria-pressed="false">Combo Class</button>
    <button class="ent-chip" type="button" data-topic="Cracking The Cryptic" data-creator="Cracking The Cryptic" data-channel="UCC-UOdK8-mIjxBQm_ot1T-Q" aria-pressed="false">Cracking The Cryptic</button>
    <button class="ent-chip" type="button" data-topic="Cube For Speed" data-creator="Cube For Speed" data-channel="UCAcLx67GTdR0-nkS8ZhC3OA" aria-pressed="false">Cube For Speed</button>
    <button class="ent-chip" type="button" data-topic="CubeHead" data-creator="CubeHead" data-channel="UC9wvQsn9VGQsX9uFWEuQW4A" aria-pressed="false">CubeHead</button>
    <button class="ent-chip" type="button" data-topic="Cubeorithms" data-creator="Cubeorithms" data-channel="UCvfwnt0El9Rd-aFdQWGzvug" aria-pressed="false">Cubeorithms</button>
    <button class="ent-chip" type="button" data-topic="EasiestSolve" data-creator="EasiestSolve" data-channel="UCYprNW-8iBa4e4_3lyg5_sw" aria-pressed="false">EasiestSolve</button>
    <button class="ent-chip" type="button" data-topic="J Perm" data-creator="J Perm" data-channel="UCqTVfT9JQqhA6_Hi_h_h97Q" aria-pressed="false">J Perm</button>
    <button class="ent-chip" type="button" data-topic="Math Queen" data-creator="Math Queen" data-channel="UCJG3WmULyY_bZftxF00mXsA" aria-pressed="false">Math Queen</button>
    <button class="ent-chip" type="button" data-topic="Mathematical Visual Proofs" data-creator="Mathematical Visual Proofs" data-channel="UCT9Fyqn0izh-wX-wDzKBwAA" aria-pressed="false">Mathematical Visual Proofs</button>
    <button class="ent-chip" type="button" data-topic="MindYourDecisions" data-creator="MindYourDecisions" data-channel="UCHnj59g7jezwTy5GeL8EA_g" aria-pressed="false">MindYourDecisions</button>
    <button class="ent-chip" type="button" data-topic="PreMath" data-creator="PreMath" data-channel="UCXGlEEb1ULN6EGBlk3g1n1w" aria-pressed="false">PreMath</button>
    <button class="ent-chip" type="button" data-topic="SyberMath" data-creator="SyberMath" data-channel="UCW4czokv40JYR-w7u6aXZ3g" aria-pressed="false">SyberMath</button>
    <button class="ent-chip" type="button" data-topic="TabletClass Math" data-creator="TabletClass Math" data-channel="UCglNXzBo6bmKc9otKf-OuGQ" aria-pressed="false">TabletClass Math</button>
    <button class="ent-chip" type="button" data-topic="The Bright Side of Mathematics" data-creator="The Bright Side of Mathematics" data-channel="UCdwo4k1RQHTcq_-WS7Cazqg" aria-pressed="false">The Bright Side of Mathematics</button>
    <button class="ent-chip" type="button" data-topic="Wrath of Math" data-creator="Wrath of Math" data-channel="UCyEKvaxi8mt9FMc62MHcliw" aria-pressed="false">Wrath of Math</button>
    <!-- More creators (batch 7): Comedy podcasts and sketch -->
    <button class="ent-chip" type="button" data-topic="Bad Friends" data-creator="Bad Friends" data-channel="UCRBpynZV0b7ww2XMCfC17qg" aria-pressed="false">Bad Friends</button>
    <button class="ent-chip" type="button" data-topic="H3 Podcast" data-creator="H3 Podcast" data-channel="UCLtREJY21xRfCuEKvdki1Kw" aria-pressed="false">H3 Podcast</button>
    <button class="ent-chip" type="button" data-topic="LongBeachGriffy" data-creator="LongBeachGriffy" data-channel="UCWiY6fYdxuEe78r-0uFCnhA" aria-pressed="false">LongBeachGriffy</button>
    <button class="ent-chip" type="button" data-topic="RDCworld1" data-creator="RDCworld1" data-channel="UC4G10tk3AHFuyMIuD3rHOBA" aria-pressed="false">RDCworld1</button>
    <button class="ent-chip" type="button" data-topic="This Is Important" data-creator="This Is Important" data-channel="UCVGicrR651osTLV_cd2_NxQ" aria-pressed="false">This Is Important</button>
    <button class="ent-chip" type="button" data-topic="TigerBelly" data-creator="TigerBelly" data-channel="UCIyIoM_Nd8HtY19fuR_ov2A" aria-pressed="false">TigerBelly</button>
    <button class="ent-chip" type="button" data-topic="Trash Taste" data-creator="Trash Taste" data-channel="UCcmxOGYGF51T1XsqQLewGtQ" aria-pressed="false">Trash Taste</button>
    <button class="ent-chip" type="button" data-topic="Unsubscribe Podcast" data-creator="Unsubscribe Podcast" data-channel="UCEk2RXhmy1ocxgGK-zNU-sQ" aria-pressed="false">Unsubscribe Podcast</button>
    <button class="ent-chip" type="button" data-topic="Wizards With Guns" data-creator="WizardsWithGuns" data-channel="UC7c-FDQ1-CsHlWJe9iJpE2Q" aria-pressed="false">Wizards With Guns</button>
    <!-- More creators (batch 8): Science and engineering deep dives -->
    <button class="ent-chip" type="button" data-topic="Tested" data-creator="Adam Savage’s Tested" data-channel="UCiDJtJKMICpb9B1qf7qjEOA" aria-pressed="false">Tested</button>
    <button class="ent-chip" type="button" data-topic="Amateur Chemistry" data-creator="Amateur Chemistry" data-channel="UCfCpaK7yb4g1Mih4jC262sQ" aria-pressed="false">Amateur Chemistry</button>
    <button class="ent-chip" type="button" data-topic="Breaking Taps" data-creator="Breaking Taps" data-channel="UC06HVrkOL33D5lLnCPjr6NQ" aria-pressed="false">Breaking Taps</button>
    <button class="ent-chip" type="button" data-topic="byte sized engineering" data-creator="byte sized engineering" data-channel="UCtVgFluK-MmGpQoE7VCxa6w" aria-pressed="false">byte sized engineering</button>
    <button class="ent-chip" type="button" data-topic="ChemicalForce" data-creator="ChemicalForce" data-channel="UCqONNjBkukcc2yXbmHL8niQ" aria-pressed="false">ChemicalForce</button>
    <button class="ent-chip" type="button" data-topic="Chronova Engineering" data-creator="Chronova Engineering" data-channel="UC6DhSUKasPbBLCSdPcGBxww" aria-pressed="false">Chronova Engineering</button>
    <button class="ent-chip" type="button" data-topic="Cutting Edge Engineering Australia" data-creator="Cutting Edge Engineering Australia" data-channel="UC2wdo5vU7bPBNzyC2nnwmNQ" aria-pressed="false">Cutting Edge Engineering Australia</button>
    <button class="ent-chip" type="button" data-topic="Practical Engineering Australia" data-creator="Practical Engineering Australia" data-channel="UCAK3X_yAuxrQo_6q_mzPK8w" aria-pressed="false">Practical Engineering Australia</button>
    <button class="ent-chip" type="button" data-topic="Thoisoi2" data-creator="Thoisoi2 - Chemical Experiments!" data-channel="UC3j3w-oUtIAm_KI857ydvUA" aria-pressed="false">Thoisoi2</button>
    <!-- More creators (batch 8): Maths and physics explainers -->
    <button class="ent-chip" type="button" data-topic="1st Class Maths" data-creator="1st Class Maths" data-channel="UCxfkOonfIpu6XCba7W0LbcQ" aria-pressed="false">1st Class Maths</button>
    <button class="ent-chip" type="button" data-topic="Flipping Physics" data-creator="Flipping Physics" data-channel="UCYqACVYl0c0BhlVN6X2HIMg" aria-pressed="false">Flipping Physics</button>
    <button class="ent-chip" type="button" data-topic="Insights into Mathematics" data-creator="Insights into Mathematics" data-channel="UCXl0Zbk8_rvjyLwAR-Xh9pQ" aria-pressed="false">Insights into Mathematics</button>
    <button class="ent-chip" type="button" data-topic="Let&#x27;s Do Math" data-creator="Let&#x27;s Do Math" data-channel="UCW5diHfMyIPW3XNFzh4-1SA" aria-pressed="false">Let&#x27;s Do Math</button>
    <button class="ent-chip" type="button" data-topic="Oxford Mathematics" data-creator="Oxford Mathematics" data-channel="UCLnGGRG__uGSPLBLzyhg8dQ" aria-pressed="false">Oxford Mathematics</button>
    <button class="ent-chip" type="button" data-topic="Parth G" data-creator="Parth G" data-channel="UC8cEtsL9hBCSqDzzGK1JvkQ" aria-pressed="false">Parth G</button>
    <button class="ent-chip" type="button" data-topic="Physics High" data-creator="PhysicsHigh" data-channel="UCFtAsDXpzJVpvgTxnlhHbQA" aria-pressed="false">Physics High</button>
    <!-- More creators (batch 8): Medicine and biology -->
    <button class="ent-chip" type="button" data-topic="Amoeba Sisters" data-creator="Amoeba Sisters" data-channel="UCb2GCoLSBXjmI_Qj1vk-44g" aria-pressed="false">Amoeba Sisters</button>
    <button class="ent-chip" type="button" data-topic="Armando Hasudungan" data-creator="Armando Hasudungan" data-channel="UCesNt4_Z-Pm41RzpAClfVcg" aria-pressed="false">Armando Hasudungan</button>
    <button class="ent-chip" type="button" data-topic="Med School Insiders" data-creator="Med School Insiders" data-channel="UC3VWbWk8qDBiF0741izgpQg" aria-pressed="false">Med School Insiders</button>
    <button class="ent-chip" type="button" data-topic="MedCram" data-creator="MedCram - Medical Lectures Explained CLEARLY" data-channel="UCG-iSMVtWbbwDDXgXXypARQ" aria-pressed="false">MedCram</button>
    <button class="ent-chip" type="button" data-topic="Microbehunter" data-creator="Microbehunter" data-channel="UCDpKY8-oz5PWlBPNzNsbLug" aria-pressed="false">Microbehunter</button>
    <button class="ent-chip" type="button" data-topic="Stated Clearly" data-creator="Stated Clearly" data-channel="UC_cznB5YZZmvAmeq7Y3EriQ" aria-pressed="false">Stated Clearly</button>
    <button class="ent-chip" type="button" data-topic="Zero To Finals" data-creator="Zero To Finals" data-channel="UCwZEjeak8ychtv2Unng5W2A" aria-pressed="false">Zero To Finals</button>
    <!-- More creators (batch 8): Psychology -->
    <button class="ent-chip" type="button" data-topic="Dr. Tracey Marks" data-creator="Dr. Tracey Marks" data-channel="UCL2QpphEeZFYwk6-WXD6hpA" aria-pressed="false">Dr. Tracey Marks</button>
    <button class="ent-chip" type="button" data-topic="Kati Morton" data-creator="Kati Morton" data-channel="UCzBYOHyEEzlkRdDOSobbpvw" aria-pressed="false">Kati Morton</button>
    <button class="ent-chip" type="button" data-topic="Dr. Ramani" data-creator="Ramani Narasimhan" data-channel="UCOn9NZ6fb6rXMcLR3Co491A" aria-pressed="false">Dr. Ramani</button>
    <button class="ent-chip" type="button" data-topic="Sprouts" data-creator="Sprouts" data-channel="UC-RKpEc4eE9PwJaupN91xYQ" aria-pressed="false">Sprouts</button>
    <button class="ent-chip" type="button" data-topic="Therapy in a Nutshell" data-creator="Therapy in a Nutshell" data-channel="UCpuqYFKLkcEryEieomiAv3Q" aria-pressed="false">Therapy in a Nutshell</button>
    <!-- More creators (batch 8): Economics and money -->
    <button class="ent-chip" type="button" data-topic="Garys Economics" data-creator="Garys Economics" data-channel="UC5Ghe5TBQGYIOANuiNW4hDQ" aria-pressed="false">Garys Economics</button>
    <button class="ent-chip" type="button" data-topic="How Money Works" data-creator="How Money Works" data-channel="UCkCGANrihzExmu9QiqZpPlQ" aria-pressed="false">How Money Works</button>
    <button class="ent-chip" type="button" data-topic="Money &amp; Macro" data-creator="Money &amp; Macro" data-channel="UCCKpicnIwBP3VPxBAZWDeNA" aria-pressed="false">Money &amp; Macro</button>
    <button class="ent-chip" type="button" data-topic="Rule #1 Investing" data-creator="Rule #1 Investing" data-channel="UCA8P3Rgfjn0IFZL4bmrKbrg" aria-pressed="false">Rule #1 Investing</button>
    <button class="ent-chip" type="button" data-topic="The Money Guy Show" data-creator="The Money Guy Show" data-channel="UC9vUu4vlIlMC0dHQCTvQPbg" aria-pressed="false">The Money Guy Show</button>
    <!-- More creators (batch 8): Law and true crime -->
    <button class="ent-chip" type="button" data-topic="Coffeehouse Crime" data-creator="Coffeehouse Crime" data-channel="UCcUf33cEPky2GiWBgOP-jQA" aria-pressed="false">Coffeehouse Crime</button>
    <button class="ent-chip" type="button" data-topic="Explore With Us" data-creator="EXPLORE WITH US" data-channel="UCJWKjrrUh2KL1d3zXQW79cQ" aria-pressed="false">Explore With Us</button>
    <button class="ent-chip" type="button" data-topic="Kendall Rae" data-creator="Kendall Rae" data-channel="UCKBaL17hXLGJvi2KZKpja5w" aria-pressed="false">Kendall Rae</button>
    <button class="ent-chip" type="button" data-topic="Leonard French" data-creator="Leonard French" data-channel="UCdfj2UoSOP7dlRwe0jawDjQ" aria-pressed="false">Leonard French</button>
    <button class="ent-chip" type="button" data-topic="Eleanor Neale" data-creator="OUTLORE with Eleanor Neale" data-channel="UCFMbX7frWZfuWdjAML0babA" aria-pressed="false">Eleanor Neale</button>
    <button class="ent-chip" type="button" data-topic="Stephanie Soo" data-creator="Stephanie Soo" data-channel="UCo9ZZ04kIhN_8xGxvnjaduQ" aria-pressed="false">Stephanie Soo</button>
    <button class="ent-chip" type="button" data-topic="Steve Lehto" data-creator="Steve Lehto" data-channel="UCMljRGC0eBJrxbUorWEnasg" aria-pressed="false">Steve Lehto</button>
    <button class="ent-chip" type="button" data-topic="That Chapter" data-creator="That Chapter" data-channel="UCL44k-cLrlsdr7PYuMU4yIw" aria-pressed="false">That Chapter</button>
    <!-- More creators (batch 8): Geography and maps -->
    <button class="ent-chip" type="button" data-topic="Chart Maps" data-creator="Chart Maps" data-channel="UCuJNAH8Jn2S1WP_TRc0QL3g" aria-pressed="false">Chart Maps</button>
    <button class="ent-chip" type="button" data-topic="Geography and Space" data-creator="Geography and Space" data-channel="UCmjvfHgVn6h6j9gWqiVEAVg" aria-pressed="false">Geography and Space</button>
    <button class="ent-chip" type="button" data-topic="Geography Geek" data-creator="Geography Geek" data-channel="UCFaSR7gUU39qJe-eDSiGY0A" aria-pressed="false">Geography Geek</button>
    <button class="ent-chip" type="button" data-topic="Geography King" data-creator="Geography King" data-channel="UCZ6Qas2nqiX98L0NwqfVT7A" aria-pressed="false">Geography King</button>
    <button class="ent-chip" type="button" data-topic="KhAnubis" data-creator="KhAnubis" data-channel="UCs_bV79AmugXVvjaASibPnw" aria-pressed="false">KhAnubis</button>
    <button class="ent-chip" type="button" data-topic="The Geography Bible" data-creator="The Geography Bible" data-channel="UC4lnpEse_SnqheLmcbbumig" aria-pressed="false">The Geography Bible</button>
    <!-- More creators (batch 8): Urban planning and trains -->
    <button class="ent-chip" type="button" data-topic="City Beautiful" data-creator="City Beautiful" data-channel="UCGc8ZVCsrR3dAuhvUbkbToQ" aria-pressed="false">City Beautiful</button>
    <button class="ent-chip" type="button" data-topic="Distant Signal" data-creator="Distant Signal" data-channel="UCW3ztjFA4AoU4pXCTKb4rMQ" aria-pressed="false">Distant Signal</button>
    <button class="ent-chip" type="button" data-topic="Oh The Urbanity" data-creator="Oh The Urbanity!" data-channel="UCN5CBM1NkqDYAHgS-AbgGHA" aria-pressed="false">Oh The Urbanity</button>
    <!-- More creators (batch 8): Shipping and logistics -->
    <button class="ent-chip" type="button" data-topic="Big Old Boats" data-creator="Big Old Boats" data-channel="UCUM0WOtnJVCmNUFkNGd-rGA" aria-pressed="false">Big Old Boats</button>
    <button class="ent-chip" type="button" data-topic="Casual Navigation" data-creator="Casual Navigation" data-channel="UC5_HIscbiDZM0dMX-nCksuA" aria-pressed="false">Casual Navigation</button>
    <button class="ent-chip" type="button" data-topic="Oceanliner Designs" data-creator="Oceanliner Designs" data-channel="UCsE8PTncfn2Vga48jH46HnQ" aria-pressed="false">Oceanliner Designs</button>
    <!-- More creators (batch 8): Farming and gardening -->
    <button class="ent-chip" type="button" data-topic="10th Generation Dairyman" data-creator="10th Generation Dairyman" data-channel="UCNgolUwyOgZZDUoIeSyojpw" aria-pressed="false">10th Generation Dairyman</button>
    <button class="ent-chip" type="button" data-topic="Gardener Scott" data-creator="Gardener Scott" data-channel="UCWsI0LmiDyezbnN2JCL4P9w" aria-pressed="false">Gardener Scott</button>
    <button class="ent-chip" type="button" data-topic="Gold Shaw Farm" data-creator="Gold Shaw Farm" data-channel="UCjl3zDun9SazYI0UWWu6_1A" aria-pressed="false">Gold Shaw Farm</button>
    <button class="ent-chip" type="button" data-topic="GrowVeg" data-creator="GrowVeg" data-channel="UC9r61qohBg1qgGty4_WzojA" aria-pressed="false">GrowVeg</button>
    <button class="ent-chip" type="button" data-topic="Huw Richards" data-creator="Huw Richards" data-channel="UCeaKRrrpWiQFJJmiuon2WoQ" aria-pressed="false">Huw Richards</button>
    <button class="ent-chip" type="button" data-topic="MIgardener" data-creator="MIgardener" data-channel="UCVGVbOl6F5rGF4wSYS6Y5yQ" aria-pressed="false">MIgardener</button>
    <button class="ent-chip" type="button" data-topic="Millennial Farmer" data-creator="Millennial Farmer" data-channel="UCp0rRUsMDlJ1meYAQ6_37Dw" aria-pressed="false">Millennial Farmer</button>
    <button class="ent-chip" type="button" data-topic="SaskDutch Kid" data-creator="SaskDutch Kid" data-channel="UC0iNuhadNDm2nIqLTao85YQ" aria-pressed="false">SaskDutch Kid</button>
    <button class="ent-chip" type="button" data-topic="Self Sufficient Me" data-creator="Self Sufficient Me" data-channel="UCJZTjBlrnDHYmf0F-eYXA3Q" aria-pressed="false">Self Sufficient Me</button>
    <!-- More creators (batch 8): Beekeeping -->
    <button class="ent-chip" type="button" data-topic="Beekeeping Made Simple" data-creator="Beekeeping Made Simple" data-channel="UCoYVlnLz2TjO1bz93Gn9uig" aria-pressed="false">Beekeeping Made Simple</button>
    <button class="ent-chip" type="button" data-topic="David Burns" data-creator="David Burns" data-channel="UCcilAnkcu67nJwNlgqVKdXw" aria-pressed="false">David Burns</button>
    <button class="ent-chip" type="button" data-topic="Frederick Dunn" data-creator="Frederick Dunn" data-channel="UCVmPauAlOLKR9QZzFKn-uFw" aria-pressed="false">Frederick Dunn</button>
    <button class="ent-chip" type="button" data-topic="Justin &amp; Bee" data-creator="Justin &amp; Bee" data-channel="UCmpTPByKBhoj3mtcWEg5yMA" aria-pressed="false">Justin &amp; Bee</button>
    <button class="ent-chip" type="button" data-topic="Kamon Reynolds" data-creator="Kamon Reynolds Beekeeping" data-channel="UCkoAuqRakc1TtvXxL4Kr76Q" aria-pressed="false">Kamon Reynolds</button>
    <button class="ent-chip" type="button" data-topic="The Bush Bee Man" data-creator="The Bush Bee Man" data-channel="UCC0xzN4rrvqvNdZRGFPn-rg" aria-pressed="false">The Bush Bee Man</button>
    <button class="ent-chip" type="button" data-topic="Guelph Honey Bee Centre" data-creator="University of Guelph Honey Bee Research Centre" data-channel="UC3mjpM6Av4bxbxps_Gh5YPw" aria-pressed="false">Guelph Honey Bee Centre</button>
    <button class="ent-chip" type="button" data-topic="Vino Farm" data-creator="Vino Farm" data-channel="UC-xczyljpDKuM00-45OUrvg" aria-pressed="false">Vino Farm</button>
    <!-- More creators (batch 8): Birdwatching -->
    <button class="ent-chip" type="button" data-topic="Badgerland Birding" data-creator="Badgerland Birding" data-channel="UCPOxZjoHULhsO95SRN4ScPg" aria-pressed="false">Badgerland Birding</button>
    <button class="ent-chip" type="button" data-topic="Bird Nuggets" data-creator="Bird Nuggets" data-channel="UCO4yGJQP1HwMgBvV7riQnlA" aria-pressed="false">Bird Nuggets</button>
    <button class="ent-chip" type="button" data-topic="Lesley the Bird Nerd" data-creator="Lesley the Bird Nerd" data-channel="UCDjdXwT-KrFPsqOSg4KL8Nw" aria-pressed="false">Lesley the Bird Nerd</button>
    <!-- More creators (batch 8): Camping and van life -->
    <button class="ent-chip" type="button" data-topic="Christian Schaffer" data-creator="Christian Schaffer" data-channel="UCcEH1uSjWiKpYp4B2lShqlA" aria-pressed="false">Christian Schaffer</button>
    <button class="ent-chip" type="button" data-topic="Joe Robinet" data-creator="joerobinet" data-channel="UCJ_UjZ4VNXJVOkDRXtUynSw" aria-pressed="false">Joe Robinet</button>
    <button class="ent-chip" type="button" data-topic="Keep Your Daydream" data-creator="Keep Your Daydream" data-channel="UCEhJLsShZt8McryMf_DHLZQ" aria-pressed="false">Keep Your Daydream</button>
    <button class="ent-chip" type="button" data-topic="Living The Van Life" data-creator="Living The Van Life" data-channel="UCwc-4z3oQd7SNM2r_WFzrSQ" aria-pressed="false">Living The Van Life</button>
    <button class="ent-chip" type="button" data-topic="Nate Murphy" data-creator="Nate Murphy" data-channel="UCQUpY4R-0N_pHmbCX2I4WPA" aria-pressed="false">Nate Murphy</button>
    <button class="ent-chip" type="button" data-topic="Camping with Steve" data-creator="Steve Wallis" data-channel="UCSnqXeK94-iNmwqGO__eJ5g" aria-pressed="false">Camping with Steve</button>
    <button class="ent-chip" type="button" data-topic="Wild RV Life" data-creator="Wild RV Life" data-channel="UC54BGutpqXAFs-KVkiSlqrA" aria-pressed="false">Wild RV Life</button>
    <button class="ent-chip" type="button" data-topic="Xander Budnick" data-creator="Xander Budnick" data-channel="UCDoJIpPvtEwFvfNXsZvCqKw" aria-pressed="false">Xander Budnick</button>
    <!-- More creators (batch 8): Surf and snow sports -->
    <button class="ent-chip" type="button" data-topic="HOA SURF" data-creator="HOA SURF" data-channel="UCVwMJFYbGfl-t1g42KuHZRg" aria-pressed="false">HOA SURF</button>
    <button class="ent-chip" type="button" data-topic="Johnathan Buckhouse" data-creator="Johnathan Buckhouse" data-channel="UC_i8SQjQOrPUpD3tpjMEuAw" aria-pressed="false">Johnathan Buckhouse</button>
    <button class="ent-chip" type="button" data-topic="Nikolai Schirmer" data-creator="Nikolai Schirmer" data-channel="UCy1a9TTEuEgfH9Py9sTVqdQ" aria-pressed="false">Nikolai Schirmer</button>
    <button class="ent-chip" type="button" data-topic="Rise &amp; Alpine" data-creator="Rise &amp; Alpine" data-channel="UCXc5nJEq7dG8psQi9rIVX8A" aria-pressed="false">Rise &amp; Alpine</button>
    <button class="ent-chip" type="button" data-topic="Ryan Knapton" data-creator="Ryan Knapton" data-channel="UCSf2blWn3fKJmjtZQOMfsGw" aria-pressed="false">Ryan Knapton</button>
    <button class="ent-chip" type="button" data-topic="Search of Snowboarding" data-creator="Search of Snowboarding" data-channel="UCaeWo4uteXQJNTMJbyl6tjA" aria-pressed="false">Search of Snowboarding</button>
    <button class="ent-chip" type="button" data-topic="SnowboardProCamp" data-creator="SnowboardProCamp" data-channel="UCtDdB-mu47GeMOroAQOb0Sg" aria-pressed="false">SnowboardProCamp</button>
    <button class="ent-chip" type="button" data-topic="Stab: We like to surf" data-creator="Stab: We like to surf" data-channel="UCsG5dkqFUHZO6eY9uOzQqow" aria-pressed="false">Stab: We like to surf</button>
    <button class="ent-chip" type="button" data-topic="Surf Simply" data-creator="Surf Simply" data-channel="UC8bEqBo6HUYBETZZS2AsMlg" aria-pressed="false">Surf Simply</button>
    <button class="ent-chip" type="button" data-topic="Surfing With Noz" data-creator="Surfing With Noz" data-channel="UCoicMEw3njXscfwHlaAJVcQ" aria-pressed="false">Surfing With Noz</button>
    <!-- More creators (batch 8): Climbing -->
    <button class="ent-chip" type="button" data-topic="Anna Hazelnutt" data-creator="Anna Hazelnutt" data-channel="UCyGqObd717uKwGWf_KdNbXw" aria-pressed="false">Anna Hazelnutt</button>
    <button class="ent-chip" type="button" data-topic="Bouldering Bobat" data-creator="Bouldering Bobat" data-channel="UCIRjdHLsHq6xdtAHAmoueqg" aria-pressed="false">Bouldering Bobat</button>
    <button class="ent-chip" type="button" data-topic="Dave MacLeod" data-creator="davemacleod" data-channel="UCRa1axD7ZoOKytHD2jeIe7g" aria-pressed="false">Dave MacLeod</button>
    <button class="ent-chip" type="button" data-topic="Eric Karlsson" data-creator="Eric Karlsson" data-channel="UCgtOMaHBiYvsRYZ77utf8FQ" aria-pressed="false">Eric Karlsson</button>
    <button class="ent-chip" type="button" data-topic="Hannah Morris Bouldering" data-creator="Hannah Morris Bouldering" data-channel="UCd41X9UCCXAgruATzShEl4w" aria-pressed="false">Hannah Morris Bouldering</button>
    <button class="ent-chip" type="button" data-topic="Hooper&#x27;s Beta" data-creator="Hooper&#x27;s Beta" data-channel="UCsqZk5V2d44TNLRFSI5aVfg" aria-pressed="false">Hooper&#x27;s Beta</button>
    <button class="ent-chip" type="button" data-topic="Lattice Training" data-creator="Lattice Training" data-channel="UCMQzIsi7kwz1_xZjqNhz9kw" aria-pressed="false">Lattice Training</button>
    <button class="ent-chip" type="button" data-topic="Mike Boyd Climbs" data-creator="Mike Boyd Climbs" data-channel="UCcUQgjlYTq0T01mYq4n9USQ" aria-pressed="false">Mike Boyd Climbs</button>
    <button class="ent-chip" type="button" data-topic="Movement for Climbers" data-creator="Movement for Climbers" data-channel="UC6-rliFvsdCUTZndrZTQjMA" aria-pressed="false">Movement for Climbers</button>
    <button class="ent-chip" type="button" data-topic="rockentry" data-creator="rockentry" data-channel="UC_Vh9oXcLZs6YRaAEC9zhIw" aria-pressed="false">rockentry</button>
    <!-- More creators (batch 8): Martial arts teaching -->
    <button class="ent-chip" type="button" data-topic="Bernardo Faria BJJ Fanatics" data-creator="Bernardo Faria BJJ Fanatics" data-channel="UCtXtqlLdZYZm3060qVExXkA" aria-pressed="false">Bernardo Faria BJJ Fanatics</button>
    <button class="ent-chip" type="button" data-topic="Chewjitsu" data-creator="Chewjitsu" data-channel="UCGCZBBvu7ZnqHYHuScODbAQ" aria-pressed="false">Chewjitsu</button>
    <button class="ent-chip" type="button" data-topic="DadBod Judo" data-creator="DadBod Judo" data-channel="UC70x0We6E16ouimsmTKijyA" aria-pressed="false">DadBod Judo</button>
    <button class="ent-chip" type="button" data-topic="Efficient Judo" data-creator="Efficient Judo" data-channel="UC1CsWk5MTssfFt6rb7CXKKA" aria-pressed="false">Efficient Judo</button>
    <button class="ent-chip" type="button" data-topic="Jordan Teaches Jiujitsu" data-creator="Jordan Teaches Jiujitsu" data-channel="UCexKjyhZ5EvBTWyg6U6e5Og" aria-pressed="false">Jordan Teaches Jiujitsu</button>
    <button class="ent-chip" type="button" data-topic="Judo On Line" data-creator="Judo On Line" data-channel="UCr5AAA3lc9ikG5IUs8pAxUQ" aria-pressed="false">Judo On Line</button>
    <button class="ent-chip" type="button" data-topic="Karate Culture" data-creator="Karate Culture" data-channel="UCayr5nz5sJRrOPT55CzOFxw" aria-pressed="false">Karate Culture</button>
    <button class="ent-chip" type="button" data-topic="Knight Jiu-Jitsu" data-creator="Knight Jiu-Jitsu" data-channel="UCDaSNu2fM3JL4VdlSwcFtOw" aria-pressed="false">Knight Jiu-Jitsu</button>
    <button class="ent-chip" type="button" data-topic="Let&#x27;s Do Taekwondo" data-creator="Let&#x27;s Do Taekwondo" data-channel="UCSFd6ZDA-pBw6VGBl99Bs7A" aria-pressed="false">Let&#x27;s Do Taekwondo</button>
    <button class="ent-chip" type="button" data-topic="Matt Arroyo Jiu Jitsu" data-creator="Matt Arroyo Jiu Jitsu" data-channel="UC_qwyBcWFKqCotbrDqkjXPQ" aria-pressed="false">Matt Arroyo Jiu Jitsu</button>
    <button class="ent-chip" type="button" data-topic="Stephan Kesting" data-creator="Stephan Kesting" data-channel="UCXpu025o8edxR9b4NMbH11A" aria-pressed="false">Stephan Kesting</button>
    <!-- More creators (batch 8): Chess and board games -->
    <button class="ent-chip" type="button" data-topic="Actualol" data-creator="Actualol" data-channel="UCO-hn9MJOu7pOUdGSabKGvA" aria-pressed="false">Actualol</button>
    <button class="ent-chip" type="button" data-topic="BoardGameBollocks" data-creator="BoardGameBollocks" data-channel="UCJpdYc5lit139dzwIqyf3Mg" aria-pressed="false">BoardGameBollocks</button>
    <button class="ent-chip" type="button" data-topic="BoardGameCo" data-creator="BoardGameCo" data-channel="UCUKEGjiSoFnemBsCLKrdeJA" aria-pressed="false">BoardGameCo</button>
    <button class="ent-chip" type="button" data-topic="House Rules Games" data-creator="House Rules Games" data-channel="UC0sKkI9QbAsONwWfM0A7Saw" aria-pressed="false">House Rules Games</button>
    <button class="ent-chip" type="button" data-topic="Rahdo" data-creator="Rahdo Runs Through" data-channel="UCoLvU6o3JnE341uPAQ9KCUQ" aria-pressed="false">Rahdo</button>
    <button class="ent-chip" type="button" data-topic="Tabletop Turtle" data-creator="Tabletop Turtle" data-channel="UCtSceS-m9i8WU7zNJJJu_0Q" aria-pressed="false">Tabletop Turtle</button>
    <button class="ent-chip" type="button" data-topic="The Dice Tower" data-creator="The Dice Tower" data-channel="UCiwBbXQlljGjKtKhcdMliRA" aria-pressed="false">The Dice Tower</button>
    <button class="ent-chip" type="button" data-topic="Watch It Played" data-creator="Watch It Played" data-channel="UCGK9n7svoIjuaQfRIBJXkqQ" aria-pressed="false">Watch It Played</button>
    <!-- More creators (batch 8): D&amp;D and tabletop -->
    <button class="ent-chip" type="button" data-topic="Critical Role" data-creator="Critical Role" data-channel="UCpXBGqwsBkpvcYjsJBQ7LEQ" aria-pressed="false">Critical Role</button>
    <button class="ent-chip" type="button" data-topic="Dungeon Dad" data-creator="Dungeon Dad" data-channel="UCLtPX8KiXi_hyMNTFxlHNAQ" aria-pressed="false">Dungeon Dad</button>
    <button class="ent-chip" type="button" data-topic="Dungeon Dudes" data-creator="Dungeon Dudes" data-channel="UCQDKouT6G_6P1eBIfkTkC-w" aria-pressed="false">Dungeon Dudes</button>
    <button class="ent-chip" type="button" data-topic="Dungeon Soup" data-creator="Dungeon Soup" data-channel="UCKTwTio3tOv713CnIcxyLhA" aria-pressed="false">Dungeon Soup</button>
    <button class="ent-chip" type="button" data-topic="Ginny Di" data-creator="Ginny Di" data-channel="UCe5KNXqT7970K8vkHb5BQ5Q" aria-pressed="false">Ginny Di</button>
    <button class="ent-chip" type="button" data-topic="KamSandwich" data-creator="KamSandwich" data-channel="UC2buJRIGgvkpMpaaCyaIqGA" aria-pressed="false">KamSandwich</button>
    <button class="ent-chip" type="button" data-topic="Matt Colville" data-creator="Matt Colville" data-channel="UCTCCHTP8J2de10D0uxLhzaQ" aria-pressed="false">Matt Colville</button>
    <button class="ent-chip" type="button" data-topic="Puffin Forest" data-creator="Puffin Forest" data-channel="UCUpkp-6fXuG9dqfoJ99XTmw" aria-pressed="false">Puffin Forest</button>
    <button class="ent-chip" type="button" data-topic="Runesmith" data-creator="Runesmith" data-channel="UCweFJojRAFuxyYxe4KHL8vw" aria-pressed="false">Runesmith</button>
    <button class="ent-chip" type="button" data-topic="Taking20" data-creator="Taking20" data-channel="UCly0Thn_yZouwdJtg7Am62A" aria-pressed="false">Taking20</button>
    <button class="ent-chip" type="button" data-topic="XP to Level 3" data-creator="XP to Level 3" data-channel="UC1YDVwTL5M_TVivEdTbfKrA" aria-pressed="false">XP to Level 3</button>
    <button class="ent-chip" type="button" data-topic="Zee Bashew" data-creator="Zee Bashew" data-channel="UCCXR2kCo7Lcw_BKwWxo09kw" aria-pressed="false">Zee Bashew</button>
    <!-- More creators (batch 8): Animation and drawing -->
    <button class="ent-chip" type="button" data-topic="Alfonso Dunn" data-creator="Alfonso Dunn" data-channel="UCvHUKx_s_WXUctnXm4i-uvQ" aria-pressed="false">Alfonso Dunn</button>
    <button class="ent-chip" type="button" data-topic="Drawfee" data-creator="Drawfee Show" data-channel="UCoal_hpPIPAnWlG-kWHLheA" aria-pressed="false">Drawfee</button>
    <button class="ent-chip" type="button" data-topic="Flashgitz" data-creator="Flashgitz" data-channel="UCNnKprAG-MWLsk-GsbsC2BA" aria-pressed="false">Flashgitz</button>
    <button class="ent-chip" type="button" data-topic="MeatCanyon" data-creator="MeatCanyon" data-channel="UC91V6D3nkhP89wUb9f_h17g" aria-pressed="false">MeatCanyon</button>
    <button class="ent-chip" type="button" data-topic="Mikey Mega Mega" data-creator="mikeymegamega" data-channel="UCOvvFK_EhrX9exQ-jkLPg8w" aria-pressed="false">Mikey Mega Mega</button>
    <button class="ent-chip" type="button" data-topic="OneyPlays" data-creator="OneyPlays" data-channel="UCO1ITICo8MLHGAXR1uzFwjA" aria-pressed="false">OneyPlays</button>
    <button class="ent-chip" type="button" data-topic="RubberRoss" data-creator="RubberRoss" data-channel="UCUpi4-7EkY1JPWl6e7MGUtQ" aria-pressed="false">RubberRoss</button>
    <button class="ent-chip" type="button" data-topic="Sycra" data-creator="Sycra" data-channel="UC5dyu9y0EV0cSvGtbBtHw_w" aria-pressed="false">Sycra</button>
    <!-- More creators (batch 8): Music production -->
    <button class="ent-chip" type="button" data-topic="Busy Works Beats" data-creator="Busy Works Beats" data-channel="UCHzcS9Hm5dieyRWDMY-earw" aria-pressed="false">Busy Works Beats</button>
    <button class="ent-chip" type="button" data-topic="Home Studio Simplified" data-creator="Home Studio Simplified" data-channel="UCsnKIsNrvYP4gU92qx22M3g" aria-pressed="false">Home Studio Simplified</button>
    <button class="ent-chip" type="button" data-topic="In The Mix" data-creator="In The Mix" data-channel="UCIcCXe3iWo6lq-iWKV40Oug" aria-pressed="false">In The Mix</button>
    <button class="ent-chip" type="button" data-topic="Make Pop Music" data-creator="Make Pop Music" data-channel="UCvARrwO4x0VInVZr4pQRB2A" aria-pressed="false">Make Pop Music</button>
    <button class="ent-chip" type="button" data-topic="MusicianOnAMission" data-creator="MusicianOnAMission" data-channel="UCkauYKCiPDU83vfO0ncXFyA" aria-pressed="false">MusicianOnAMission</button>
    <button class="ent-chip" type="button" data-topic="SadowickProduction" data-creator="SadowickProduction" data-channel="UCj0-W75RL3AS_psDlWBqu1w" aria-pressed="false">SadowickProduction</button>
    <button class="ent-chip" type="button" data-topic="Sonic Academy" data-creator="Sonic Academy" data-channel="UCS972vXt4jnzkMlvHngalEg" aria-pressed="false">Sonic Academy</button>
    <!-- More creators (batch 8): Guitar and drums -->
    <button class="ent-chip" type="button" data-topic="Adit&#x27;s Guitar Lessons" data-creator="Adit&#x27;s Guitar Lessons" data-channel="UCfJXSlrIE0K4oPVcKDrnR6g" aria-pressed="false">Adit&#x27;s Guitar Lessons</button>
    <button class="ent-chip" type="button" data-topic="Cobus" data-creator="Cobus" data-channel="UCH2soKsl68P0muhdsd1MDCg" aria-pressed="false">Cobus</button>
    <button class="ent-chip" type="button" data-topic="GuitarLessons365" data-creator="GuitarLessons365" data-channel="UCvnfBBzEizi1T5unOXNCxdQ" aria-pressed="false">GuitarLessons365</button>
    <button class="ent-chip" type="button" data-topic="Helena Drummer" data-creator="Helena Drummer" data-channel="UCAZjXNtQ3rLvGIhG7tpIJXw" aria-pressed="false">Helena Drummer</button>
    <button class="ent-chip" type="button" data-topic="Jared Falk" data-creator="jaredfalk" data-channel="UC1BbL8FTCZ3oVCR2NaGxv2A" aria-pressed="false">Jared Falk</button>
    <button class="ent-chip" type="button" data-topic="Jens Larsen" data-creator="Jens Larsen" data-channel="UCqepSCHTyWj4BzHxEEUNvlg" aria-pressed="false">Jens Larsen</button>
    <button class="ent-chip" type="button" data-topic="Kevin Paradis Drummer" data-creator="Kevin Paradis Drummer" data-channel="UC0EDRIQCc3tNuysn7-LCBFA" aria-pressed="false">Kevin Paradis Drummer</button>
    <button class="ent-chip" type="button" data-topic="Music is Win" data-creator="Music is Win" data-channel="UCshiNtfJ7Dj3nlh41a6M-kg" aria-pressed="false">Music is Win</button>
    <button class="ent-chip" type="button" data-topic="MusicTheoryForGuitar" data-creator="MusicTheoryForGuitar" data-channel="UCRwIF4NhKQf6tQpnYDcSC5A" aria-pressed="false">MusicTheoryForGuitar</button>
    <button class="ent-chip" type="button" data-topic="rdavidr" data-creator="rdavidr" data-channel="UCNQQY5Ro8Lk6gssOQSSDcfw" aria-pressed="false">rdavidr</button>
    <button class="ent-chip" type="button" data-topic="Ry Naylor Guitar" data-creator="Ry Naylor Guitar" data-channel="UCExU0en4fG-zkFnY1nwzVhw" aria-pressed="false">Ry Naylor Guitar</button>
    <button class="ent-chip" type="button" data-topic="Scott Paul Johnson" data-creator="Scott Paul Johnson | Guitar Lessons" data-channel="UCM7inNEZgbA3_ZPp2D6IAlw" aria-pressed="false">Scott Paul Johnson</button>
    <button class="ent-chip" type="button" data-topic="Steve Stine Guitar Lessons" data-creator="Steve Stine Guitar Lessons" data-channel="UC3mdd4zMNosEVKQic4g7_JQ" aria-pressed="false">Steve Stine Guitar Lessons</button>
    <button class="ent-chip" type="button" data-topic="Tomo Fujita" data-creator="Tomoyuki Fujita" data-channel="UCbm_EWCcvnoPsQMxHQa1rcQ" aria-pressed="false">Tomo Fujita</button>
    <!-- More creators (batch 8): Singing and vocal coaches -->
    <button class="ent-chip" type="button" data-topic="Ceci Dover" data-creator="CECI DOVER vocal coach .Online singing school" data-channel="UCf-GWfVtbdHNNdhdYw1t3iw" aria-pressed="false">Ceci Dover</button>
    <button class="ent-chip" type="button" data-topic="Hannah Bayles" data-creator="Hannah Bayles" data-channel="UCPLilbt5ar2oxyGuvxxYnSg" aria-pressed="false">Hannah Bayles</button>
    <button class="ent-chip" type="button" data-topic="Honest Vocal Coach" data-creator="Honest Vocal Coach" data-channel="UCYerstciIftuRh5dCzK6dsA" aria-pressed="false">Honest Vocal Coach</button>
    <button class="ent-chip" type="button" data-topic="New York Vocal Coaching" data-creator="New York Vocal Coaching" data-channel="UCcxo5COqhVc84JYS_bRdLyg" aria-pressed="false">New York Vocal Coaching</button>
    <button class="ent-chip" type="button" data-topic="Rebecca Vocal Athlete" data-creator="Rebecca Vocal Athlete" data-channel="UClLLgUzJ-blYmmxLvv-hkGw" aria-pressed="false">Rebecca Vocal Athlete</button>
    <button class="ent-chip" type="button" data-topic="Tara Simon Studios" data-creator="Tara Simon Studios" data-channel="UC6ZUvKkpzxy10Vz89nEE6FQ" aria-pressed="false">Tara Simon Studios</button>
    <button class="ent-chip" type="button" data-topic="The Fairy Voice Mother" data-creator="The Fairy Voice Mother" data-channel="UCHckp_IDDJozvL4nKaV1Gug" aria-pressed="false">The Fairy Voice Mother</button>
    <button class="ent-chip" type="button" data-topic="Throga" data-creator="Throga - Vocal Gym" data-channel="UC01j-4Q2TUyppuhNJ7pnWdA" aria-pressed="false">Throga</button>
    <!-- More creators (batch 8): Cooking from other countries -->
    <button class="ent-chip" type="button" data-topic="De mi Rancho a Tu Cocina" data-creator="De mi Rancho a Tu Cocina" data-channel="UCJjyyWFwUIOfKhb35WgCqVg" aria-pressed="false">De mi Rancho a Tu Cocina</button>
    <button class="ent-chip" type="button" data-topic="Jauja Cocina Mexicana" data-creator="Jauja Cocina Mexicana" data-channel="UCVZsY1CF9VwLTKgs9YLQkXw" aria-pressed="false">Jauja Cocina Mexicana</button>
    <button class="ent-chip" type="button" data-topic="Maangchi" data-creator="Maangchi" data-channel="UC8gFadPgK2r1ndqLI04Xvvw" aria-pressed="false">Maangchi</button>
    <button class="ent-chip" type="button" data-topic="Marion&#x27;s Kitchen" data-creator="Marion&#x27;s Kitchen Food" data-channel="UCaVq7guf-Ad5lE-fke3nftA" aria-pressed="false">Marion&#x27;s Kitchen</button>
    <button class="ent-chip" type="button" data-topic="Middle Eats" data-creator="Middle Eats" data-channel="UCWj_rUMGYCP0DjffybE2nbg" aria-pressed="false">Middle Eats</button>
    <button class="ent-chip" type="button" data-topic="NOT ANOTHER COOKING SHOW" data-creator="NOT ANOTHER COOKING SHOW" data-channel="UCuL-5ytBmu6KG0BwjSFaD0g" aria-pressed="false">NOT ANOTHER COOKING SHOW</button>
    <button class="ent-chip" type="button" data-topic="Pailin&#x27;s Kitchen" data-creator="Pailin&#x27;s Kitchen" data-channel="UC27C_HWo-UmKkdWGsRJZ8EA" aria-pressed="false">Pailin&#x27;s Kitchen</button>
    <button class="ent-chip" type="button" data-topic="Seonkyoung Longest" data-creator="Seonkyoung Longest" data-channel="UCIvA9ZGeoR6CH2e0DZtvxzw" aria-pressed="false">Seonkyoung Longest</button>
    <button class="ent-chip" type="button" data-topic="The Mediterranean Dish" data-creator="The Mediterranean Dish" data-channel="UCVn4warYFHUopwaO4uR--jw" aria-pressed="false">The Mediterranean Dish</button>
    <button class="ent-chip" type="button" data-topic="Vincenzo&#x27;s Plate" data-creator="Vincenzo&#x27;s Plate" data-channel="UCcsSowAamCLJv-xeF9geXoA" aria-pressed="false">Vincenzo&#x27;s Plate</button>
    <!-- More creators (batch 8): Street food -->
    <button class="ent-chip" type="button" data-topic="La Brigade - Street Food" data-creator="La Brigade - Street Food" data-channel="UCng1vc76Vb8rxGc3znCwVrQ" aria-pressed="false">La Brigade - Street Food</button>
    <button class="ent-chip" type="button" data-topic="Moroccan Street Food" data-creator="Moroccan Street Food" data-channel="UCoGHx46Zn7VIQL-PVfUAvMA" aria-pressed="false">Moroccan Street Food</button>
    <button class="ent-chip" type="button" data-topic="Street Food Hunter" data-creator="STREET FOOD HUNTER" data-channel="UCPur_DD1jxzHLF8FxYa4wNg" aria-pressed="false">Street Food Hunter</button>
    <button class="ent-chip" type="button" data-topic="Street Food Journey" data-creator="STREET FOOD JOURNEY" data-channel="UCc10FHcTr3QnIVw2BRf2BZg" aria-pressed="false">Street Food Journey</button>
    <button class="ent-chip" type="button" data-topic="The Food Ranger" data-creator="The Food Ranger" data-channel="UCiAq_SU0ED1C6vWFMnw8Ekg" aria-pressed="false">The Food Ranger</button>
    <button class="ent-chip" type="button" data-topic="Travel Thirsty" data-creator="travelthirsty" data-channel="UCoNXJ7A73HapSpJUaUgfofw" aria-pressed="false">Travel Thirsty</button>
    <!-- More creators (batch 8): Calm and slow -->
    <button class="ent-chip" type="button" data-topic="Choki" data-creator="Choki" data-channel="UCoOJhQHVjtRM1ObXX7xiXHA" aria-pressed="false">Choki</button>
    <button class="ent-chip" type="button" data-topic="Dianxi Xiaoge" data-creator="Dianxi Xiaoge" data-channel="UCQG_fzADCunBTV1KwjkfAQQ" aria-pressed="false">Dianxi Xiaoge</button>
    <button class="ent-chip" type="button" data-topic="The Cottage Fairy" data-creator="TheCottageFairy" data-channel="UCKx5lHJ6Fr5mbT4TYVLh6ng" aria-pressed="false">The Cottage Fairy</button>
    <!-- More creators (batch 9): Minecraft technical and servers -->
    <button class="ent-chip" type="button" data-topic="cubicmetre" data-creator="cubicmetre" data-channel="UCsrxrOtjmWnH5FJhJnkTRBg" aria-pressed="false">cubicmetre</button>
    <button class="ent-chip" type="button" data-topic="Earthcomputer" data-creator="Earthcomputer" data-channel="UCs-KtaAonMPJwn2zgR37Bmw" aria-pressed="false">Earthcomputer</button>
    <button class="ent-chip" type="button" data-topic="Fallen Breath" data-creator="Fallen_Breath" data-channel="UCOzX6x_9dyosDBdjcBMdN0A" aria-pressed="false">Fallen Breath</button>
    <button class="ent-chip" type="button" data-topic="Pallapalla" data-creator="pallapalla" data-channel="UC9Nfk6H4VxJTBnYnUu3Jc6g" aria-pressed="false">Pallapalla</button>
    <button class="ent-chip" type="button" data-topic="RaysWorks" data-creator="Rays Works" data-channel="UCDi2s0xQrfFwivdmsPiuU_w" aria-pressed="false">RaysWorks</button>
    <button class="ent-chip" type="button" data-topic="Skizzleman" data-creator="Skizzleman 9000" data-channel="UCB83ZILTXSKX6rGSRrggSqQ" aria-pressed="false">Skizzleman</button>
    <button class="ent-chip" type="button" data-topic="Slicedlime" data-creator="slicedlime" data-channel="UCXoqL7S2DjbrJe5ewfmlDvw" aria-pressed="false">Slicedlime</button>
    <button class="ent-chip" type="button" data-topic="Stressmonster" data-creator="Stressmonster" data-channel="UCLVbXcXsdh8pAfNuPIxfV5g" aria-pressed="false">Stressmonster</button>
    <button class="ent-chip" type="button" data-topic="ZombieCleo" data-creator="ZombieCleo" data-channel="UCjI5qxhtyv3srhWr60HemRw" aria-pressed="false">ZombieCleo</button>
    <!-- More creators (batch 9): Minecraft builders and cinematic -->
    <button class="ent-chip" type="button" data-topic="Black Plasma Studio" data-creator="BLACK PLASMA STUDIO" data-channel="UCOCB1uPP-5TtWb4nTJIRbOA" aria-pressed="false">Black Plasma Studio</button>
    <button class="ent-chip" type="button" data-topic="Rainimator" data-creator="Rainimator" data-channel="UCIGl_6GmKR7fPRBBDDRcR0Q" aria-pressed="false">Rainimator</button>
    <button class="ent-chip" type="button" data-topic="Rizzial" data-creator="Rizzial" data-channel="UCNC1PQJvhIMVyZ0GI_Neoyg" aria-pressed="false">Rizzial</button>
    <button class="ent-chip" type="button" data-topic="Slamacow" data-creator="slamacow" data-channel="UC2v6_BCurOZ7I7u6SZyAUYw" aria-pressed="false">Slamacow</button>
    <!-- More creators (batch 9): Minecraft mod reviews and modpacks -->
    <button class="ent-chip" type="button" data-topic="Kharax82" data-creator="Kharax82" data-channel="UCapAxx_bMPdOEl2SQxg2HAw" aria-pressed="false">Kharax82</button>
    <button class="ent-chip" type="button" data-topic="Lashmak" data-creator="Lashmak" data-channel="UCE7HSqVe0-fTumbJJn3S5hg" aria-pressed="false">Lashmak</button>
    <button class="ent-chip" type="button" data-topic="McJty" data-creator="Mcj Ty" data-channel="UC3Jp4pIzWTaY02CklbVXwLg" aria-pressed="false">McJty</button>
    <button class="ent-chip" type="button" data-topic="PwrDown" data-creator="PwrDown" data-channel="UCYyRRWyMLSMCfKiIvfWYvkw" aria-pressed="false">PwrDown</button>
    <button class="ent-chip" type="button" data-topic="Sbeev" data-creator="Sbeev" data-channel="UC2TiXlAJMU_QI2XQnYypdtQ" aria-pressed="false">Sbeev</button>
    <button class="ent-chip" type="button" data-topic="The Recursive" data-creator="The Recursive" data-channel="UC0t-WA2tlHRjOI9Pb6OTTmQ" aria-pressed="false">The Recursive</button>
    <button class="ent-chip" type="button" data-topic="Vazkii" data-creator="vazkii" data-channel="UCBsJxJIBK6WGEKSYuE9SuPQ" aria-pressed="false">Vazkii</button>
    <!-- More creators (batch 9): Roblox tycoon and simulator -->
    <button class="ent-chip" type="button" data-topic="Azpaz Roblox" data-creator="Azpaz Roblox" data-channel="UCYvBLRoaY2gN-DgaKfYK6EQ" aria-pressed="false">Azpaz Roblox</button>
    <button class="ent-chip" type="button" data-topic="Cutie The Bunny" data-creator="Cutie The Bunny" data-channel="UCAy3SbSn9988JS8KCQreF9A" aria-pressed="false">Cutie The Bunny</button>
    <button class="ent-chip" type="button" data-topic="HyperCookiie" data-creator="HyperCookiie" data-channel="UC6A96C6lMKBwn1kzUs3meHg" aria-pressed="false">HyperCookiie</button>
    <button class="ent-chip" type="button" data-topic="Kawaii Kunicorn" data-creator="Kawaii Kunicorn" data-channel="UC58otONbfRjWcYjlJvHaYfw" aria-pressed="false">Kawaii Kunicorn</button>
    <button class="ent-chip" type="button" data-topic="LilyGumdrop" data-creator="LilyGumdrop" data-channel="UCDHjnXk5eODYhB1_uOX9Y5g" aria-pressed="false">LilyGumdrop</button>
    <button class="ent-chip" type="button" data-topic="Moody Unicorn Twin - Roblox" data-creator="Moody Unicorn Twin - Roblox" data-channel="UCw8kOfFI6F8CspoeHhDdOaA" aria-pressed="false">Moody Unicorn Twin - Roblox</button>
    <button class="ent-chip" type="button" data-topic="Myamberr" data-creator="Myamberr" data-channel="UCu7d9DIn_MITN8_PjvVfWDw" aria-pressed="false">Myamberr</button>
    <button class="ent-chip" type="button" data-topic="Nocta Roblox" data-creator="Nocta Roblox" data-channel="UCfDvTQvlpvLb94Z5pjSXe4g" aria-pressed="false">Nocta Roblox</button>
    <button class="ent-chip" type="button" data-topic="Payleey" data-creator="Payleey" data-channel="UCoL07yB3j2ByGuT8Btpxf3A" aria-pressed="false">Payleey</button>
    <button class="ent-chip" type="button" data-topic="RealRosa" data-creator="RealRosa" data-channel="UCcBp619T2m6kTlfqBP6UyLw" aria-pressed="false">RealRosa</button>
    <!-- More creators (batch 9): Indie game hidden gems -->
    <button class="ent-chip" type="button" data-topic="Get Indie Gaming" data-creator="Get Indie Gaming" data-channel="UCylVqS5Hk_i175AyCeYKT2w" aria-pressed="false">Get Indie Gaming</button>
    <button class="ent-chip" type="button" data-topic="Iron Pineapple" data-creator="Iron Pineapple" data-channel="UC477Kvszl9JivqOxN1dFgPQ" aria-pressed="false">Iron Pineapple</button>
    <button class="ent-chip" type="button" data-topic="Nookrium" data-creator="Nookrium" data-channel="UCwX8RD5ivBjTm1QHIv7fm_Q" aria-pressed="false">Nookrium</button>
    <button class="ent-chip" type="button" data-topic="Retromation" data-creator="Retromation" data-channel="UC4Xj6emHTXnKHUq8btUuN6A" aria-pressed="false">Retromation</button>
    <button class="ent-chip" type="button" data-topic="Splattercat" data-creator="Splattercatgaming" data-channel="UC8nZUXCwCTffxthKLtOp6ng" aria-pressed="false">Splattercat</button>
    <button class="ent-chip" type="button" data-topic="Wanderbots" data-creator="Wanderbots" data-channel="UC2wac-sRkNMPSFEnaOHCL3g" aria-pressed="false">Wanderbots</button>
    <button class="ent-chip" type="button" data-topic="Welonz" data-creator="Welonz" data-channel="UC_FfTzJh1Y4cIyjCj1xlUeQ" aria-pressed="false">Welonz</button>
    <!-- More creators (batch 9): Game collecting and retro repair -->
    <button class="ent-chip" type="button" data-topic="My Life in Gaming" data-creator="My Life in Gaming" data-channel="UCpvtp7mH0Cdq8FQUxcjDq0Q" aria-pressed="false">My Life in Gaming</button>
    <button class="ent-chip" type="button" data-topic="Odd Tinkering" data-creator="Odd Tinkering" data-channel="UCf_suVrG2dA5BTjJhNLwthQ" aria-pressed="false">Odd Tinkering</button>
    <button class="ent-chip" type="button" data-topic="RetroRGB" data-creator="RetroRGB" data-channel="UCLPIbBCKVH2uKGm5C4sOkew" aria-pressed="false">RetroRGB</button>
    <button class="ent-chip" type="button" data-topic="The Game Chasers" data-creator="The Game Chasers" data-channel="UC78PzEVn5zWK4No0dPQHVQw" aria-pressed="false">The Game Chasers</button>
    <button class="ent-chip" type="button" data-topic="The Retro Future" data-creator="The Retro Future" data-channel="UCefAbzsWZE4uXU-mqQMrr4Q" aria-pressed="false">The Retro Future</button>
    <button class="ent-chip" type="button" data-topic="TheCod3r" data-creator="TheCod3r" data-channel="UCeHILuUwWmHDQqbocxUvVoA" aria-pressed="false">TheCod3r</button>
    <button class="ent-chip" type="button" data-topic="Voultar" data-creator="Voultar" data-channel="UCiUAFHtzv_2xJHEjWIk1fOw" aria-pressed="false">Voultar</button>
    <!-- More creators (batch 9): Arcade and pinball -->
    <button class="ent-chip" type="button" data-topic="Buffalo Pinball" data-creator="Buffalo Pinball" data-channel="UCIHXNgmql6U2CHahFwlArow" aria-pressed="false">Buffalo Pinball</button>
    <button class="ent-chip" type="button" data-topic="Dead Flip" data-creator="DEAD FLIP" data-channel="UC2r-cdMGgmKrVkQ-xjOBfnA" aria-pressed="false">Dead Flip</button>
    <button class="ent-chip" type="button" data-topic="IE Pinball" data-creator="IE Pinball" data-channel="UCznpufaRmCg2w-QE5rO2hRQ" aria-pressed="false">IE Pinball</button>
    <button class="ent-chip" type="button" data-topic="John&#x27;s Arcade" data-creator="John&#x27;s Arcade Game Reviews &amp; Tech" data-channel="UC0zwTpEMt8IsETC7mv9Tt3g" aria-pressed="false">John&#x27;s Arcade</button>
    <button class="ent-chip" type="button" data-topic="Pinball Network" data-creator="Pinball" data-channel="UCzq-Eqv-Pb1EFq7xj6RXX6A" aria-pressed="false">Pinball Network</button>
    <!-- More creators (batch 9): Metal detecting and mudlarking -->
    <button class="ent-chip" type="button" data-topic="Aquachigger" data-creator="Aquachigger" data-channel="UCv61IAZLDELwk2Kk5hfX0mg" aria-pressed="false">Aquachigger</button>
    <button class="ent-chip" type="button" data-topic="DirtFishing" data-creator="DirtFishing" data-channel="UCMDvKM43RgKLu71i-D24AAg" aria-pressed="false">DirtFishing</button>
    <button class="ent-chip" type="button" data-topic="Nicola White Mudlark" data-creator="nicola white mudlark - Tideline Art" data-channel="UC2K7yEwPIcPaQT5FM78dpyw" aria-pressed="false">Nicola White Mudlark</button>
    <button class="ent-chip" type="button" data-topic="Relic Recoverist" data-creator="Relic Recoverist" data-channel="UC9D3lVCpT6kljc61gm6h_Yg" aria-pressed="false">Relic Recoverist</button>
    <button class="ent-chip" type="button" data-topic="Mudlarking" data-creator="Ronny A Asirie" data-channel="UCHLNZEhsmoeVTTdl2fv724g" aria-pressed="false">Mudlarking</button>
    <!-- More creators (batch 9): Geocaching and hiking -->
    <button class="ent-chip" type="button" data-topic="Geocaching" data-creator="Geocaching" data-channel="UC6NY68EiT1430CkWZJ7Yg7Q" aria-pressed="false">Geocaching</button>
    <button class="ent-chip" type="button" data-topic="HikingGuy" data-creator="HikingGuy.com" data-channel="UCeR8sH3N4MMnYKiSC1gcV5w" aria-pressed="false">HikingGuy</button>
    <button class="ent-chip" type="button" data-topic="MyLifeOutdoors" data-creator="MyLifeOutdoors" data-channel="UCmor-2SRB1E9dHMbcr397_Q" aria-pressed="false">MyLifeOutdoors</button>
    <!-- More creators (batch 9): Rockhounding and fossils -->
    <button class="ent-chip" type="button" data-topic="Fossil Hunter" data-creator="Fossil Hunter" data-channel="UCvZjKQW-VsBw0FhhKSVJZ_Q" aria-pressed="false">Fossil Hunter</button>
    <button class="ent-chip" type="button" data-topic="Gneiss Name" data-creator="Gneiss Name" data-channel="UCCk6atPf8zBPd-5C7rgEkRg" aria-pressed="false">Gneiss Name</button>
    <button class="ent-chip" type="button" data-topic="Myron Cook Geology" data-creator="Myron Cook Geology" data-channel="UC4gs8rXqG5G15QYhtNeM0EQ" aria-pressed="false">Myron Cook Geology</button>
    <button class="ent-chip" type="button" data-topic="Nick Zentner" data-creator="Nick Zentner" data-channel="UC4szl4Ra1ZD3m80wJP40UBA" aria-pressed="false">Nick Zentner</button>
    <button class="ent-chip" type="button" data-topic="Paleontology Rocks" data-creator="Paleontology Rocks" data-channel="UCD_0EK0o_RM19UkOy6P4ujw" aria-pressed="false">Paleontology Rocks</button>
    <button class="ent-chip" type="button" data-topic="Rockhounding" data-creator="Rocks" data-channel="UC6y8ZLF-xw4Eo7TeSonDI8Q" aria-pressed="false">Rockhounding</button>
    <button class="ent-chip" type="button" data-topic="Shawn Willsey: Geology Explained" data-creator="Shawn Willsey: Geology Explained" data-channel="UCB1t-8MBhxyDVabeUcTj0Zw" aria-pressed="false">Shawn Willsey: Geology Explained</button>
    <!-- More creators (batch 9): Astronomy and telescopes -->
    <button class="ent-chip" type="button" data-topic="AstroBackyard" data-creator="AstroBackyard" data-channel="UCn3npsPixgoi_xLdCg9J-LQ" aria-pressed="false">AstroBackyard</button>
    <button class="ent-chip" type="button" data-topic="Astrobiscuit" data-creator="Astrobiscuit" data-channel="UCxXlxVmarXu3n340ah5xwqA" aria-pressed="false">Astrobiscuit</button>
    <button class="ent-chip" type="button" data-topic="Cuiv The Lazy Geek" data-creator="Cuiv, The Lazy Geek" data-channel="UC65vvpQDX5rymeqrYt-Bb1g" aria-pressed="false">Cuiv The Lazy Geek</button>
    <button class="ent-chip" type="button" data-topic="Lukomatico" data-creator="lukomatico" data-channel="UCoSH-fZpPSP8sGCnylNCNRQ" aria-pressed="false">Lukomatico</button>
    <button class="ent-chip" type="button" data-topic="Nebula Photos" data-creator="Nebula Photos" data-channel="UCO_gBdHekc74feh0bWqKJ1Q" aria-pressed="false">Nebula Photos</button>
    <!-- More creators (batch 9): Weather and storms -->
    <button class="ent-chip" type="button" data-topic="Max Velocity" data-creator="Max Velocity - Severe Weather Center" data-channel="UCvBVK2ymNzPLRJrgip2GeQQ" aria-pressed="false">Max Velocity</button>
    <button class="ent-chip" type="button" data-topic="Pecos Hank" data-creator="Pecos Hank" data-channel="UCAQpSHsgUcNt6uCOjpgD8kw" aria-pressed="false">Pecos Hank</button>
    <button class="ent-chip" type="button" data-topic="Reed Timmer" data-creator="Reed Timmer" data-channel="UCV6hWxB0-u_IX7e-h4fEBAw" aria-pressed="false">Reed Timmer</button>
    <button class="ent-chip" type="button" data-topic="Ryan Hall, Y&#x27;all" data-creator="Ryan Hall, Y&#x27;all" data-channel="UCJHAT3Uvv-g3I8H3GhHWV7w" aria-pressed="false">Ryan Hall, Y&#x27;all</button>
    <!-- More creators (batch 9): Trains and planes spotting -->
    <button class="ent-chip" type="button" data-topic="Airline Videos" data-creator="AIRLINE VIDEOS" data-channel="UCZpB0MKAHs4k_TTpHllCLSQ" aria-pressed="false">Airline Videos</button>
    <button class="ent-chip" type="button" data-topic="Big Jet TV" data-creator="BIG JET TV" data-channel="UCkQef3Fidr7tm3gNuXgGKPw" aria-pressed="false">Big Jet TV</button>
    <button class="ent-chip" type="button" data-topic="Just Planes" data-creator="Just Planes" data-channel="UCr8T9rFNMB3tLAW2TSFZc2A" aria-pressed="false">Just Planes</button>
    <button class="ent-chip" type="button" data-topic="PlanesTV" data-creator="PlanesTV" data-channel="UCt15-P7HWMVXImmysnse6HQ" aria-pressed="false">PlanesTV</button>
    <!-- More creators (batch 9): Classic cars and restoration -->
    <button class="ent-chip" type="button" data-topic="Car Wizard" data-creator="Car Wizard" data-channel="UC2TTf3i4wwsRW8ex1zRXH8A" aria-pressed="false">Car Wizard</button>
    <button class="ent-chip" type="button" data-topic="Hand Tool Rescue" data-creator="Hand Tool Rescue" data-channel="UCasG9kJWi1eVxM0QkyqKVJQ" aria-pressed="false">Hand Tool Rescue</button>
    <button class="ent-chip" type="button" data-topic="LegitStreetCars" data-creator="LegitStreetCars" data-channel="UCT-2OPZT6P8j4nEKW3DXpOA" aria-pressed="false">LegitStreetCars</button>
    <button class="ent-chip" type="button" data-topic="my mechanics" data-creator="my mechanics" data-channel="UCMrMVIBtqFW6O0-MWq26gqw" aria-pressed="false">my mechanics</button>
    <button class="ent-chip" type="button" data-topic="WatchJRGo" data-creator="WatchJRGo" data-channel="UCvv2vYEtk7VSR5iE30WsNbQ" aria-pressed="false">WatchJRGo</button>
    <!-- More creators (batch 9): Motorbikes -->
    <button class="ent-chip" type="button" data-topic="Doodle On A Motorcycle" data-creator="Doodle On A Motorcycle" data-channel="UCRFJclFblUdyXGdKLuWsfGQ" aria-pressed="false">Doodle On A Motorcycle</button>
    <button class="ent-chip" type="button" data-topic="FortNine" data-creator="FortNine" data-channel="UCNSMdQtn1SuFzCZjfK2C7dQ" aria-pressed="false">FortNine</button>
    <button class="ent-chip" type="button" data-topic="Itchy Boots" data-creator="Itchy Boots" data-channel="UCEIs9nkveW9WmYtsOcJBwTg" aria-pressed="false">Itchy Boots</button>
    <button class="ent-chip" type="button" data-topic="MCrider" data-creator="MCrider - Motorcycle Training" data-channel="UCC4gEs8RahtTYiBqsiziudQ" aria-pressed="false">MCrider</button>
    <button class="ent-chip" type="button" data-topic="Spicy110" data-creator="Spicy110" data-channel="UCYvISrDIb0csPaKaY2x9UVA" aria-pressed="false">Spicy110</button>
    <button class="ent-chip" type="button" data-topic="Yammie Noob" data-creator="Yammie Noob" data-channel="UCkegEsZItEPQNItECCZA_pw" aria-pressed="false">Yammie Noob</button>
    <!-- More creators (batch 9): RC cars and drones -->
    <button class="ent-chip" type="button" data-topic="ItsJackFPV" data-creator="ItsJackFPV" data-channel="UCpjUH1fu11g5qh6y6lR8Z_A" aria-pressed="false">ItsJackFPV</button>
    <button class="ent-chip" type="button" data-topic="Johnny FPV" data-creator="Johnny FPV" data-channel="UC7O8KgJdsE_e9op3vG-p2dg" aria-pressed="false">Johnny FPV</button>
    <button class="ent-chip" type="button" data-topic="Kevin Talbot" data-creator="Kevin Talbot (Valentine)" data-channel="UCG-23g3uliF4lWTIF_tFtgA" aria-pressed="false">Kevin Talbot</button>
    <button class="ent-chip" type="button" data-topic="Mr. Steele" data-creator="Mr. Steele" data-channel="UC1dsqW1yjjKcM09rwP9YoEw" aria-pressed="false">Mr. Steele</button>
    <button class="ent-chip" type="button" data-topic="Rotor Riot" data-creator="Rotor Riot" data-channel="UCemG3VoNCmjP8ucHR2YY7hw" aria-pressed="false">Rotor Riot</button>
    <button class="ent-chip" type="button" data-topic="Scarce FPV" data-creator="Scarce FPV" data-channel="UC1EN7_RuqBMUDBDs0dXUraQ" aria-pressed="false">Scarce FPV</button>
    <button class="ent-chip" type="button" data-topic="Le Drib" data-creator="SuperDrib" data-channel="UCY7wvYxb60b3ZROTHmqdQug" aria-pressed="false">Le Drib</button>
    <button class="ent-chip" type="button" data-topic="Tomley RC" data-creator="Tomley RC" data-channel="UCSgcnNUXj1466tP-bm2ZdGA" aria-pressed="false">Tomley RC</button>
    <!-- More creators (batch 9): Model trains -->
    <button class="ent-chip" type="button" data-topic="Boulder Creek Railroad" data-creator="Boulder Creek Railroad" data-channel="UCjRkUtHQ774mTg1vrQ6uA5A" aria-pressed="false">Boulder Creek Railroad</button>
    <button class="ent-chip" type="button" data-topic="Everard Junction" data-creator="EverardJunction" data-channel="UCpOcgNqc3JFMhR2L3hHd4ww" aria-pressed="false">Everard Junction</button>
    <button class="ent-chip" type="button" data-topic="Model Railroad Academy" data-creator="Model Railroad Academy" data-channel="UCDGvkl-xHjhDT005ewxwaGw" aria-pressed="false">Model Railroad Academy</button>
    <button class="ent-chip" type="button" data-topic="Model Railroad Hobbyist" data-creator="Model Railroad Hobbyist (MRH Media)" data-channel="UCSqUkqVT9Vh-4Sy5wRtZqwg" aria-pressed="false">Model Railroad Hobbyist</button>
    <!-- More creators (batch 9): Kite and free flight -->
    <button class="ent-chip" type="button" data-topic="Fly With Greg" data-creator="Fly With Greg" data-channel="UCqcTRjUGEiAumD-K9_Nw05A" aria-pressed="false">Fly With Greg</button>
    <button class="ent-chip" type="button" data-topic="Flybubble Paragliding" data-creator="Flybubble Paragliding" data-channel="UCEXbbmFPL2pPWVsWwBXGflQ" aria-pressed="false">Flybubble Paragliding</button>
    <button class="ent-chip" type="button" data-topic="KiteLife" data-creator="KiteLife.com" data-channel="UCtv795TNS1YWqKBZgFKzuUA" aria-pressed="false">KiteLife</button>
    <button class="ent-chip" type="button" data-topic="Paragliding Addiction" data-creator="Paragliding Addiction" data-channel="UCTaIJ3Y4ANBwzz5umkennsQ" aria-pressed="false">Paragliding Addiction</button>
    <button class="ent-chip" type="button" data-topic="Passion Paragliding" data-creator="Passion Paragliding" data-channel="UCCL7-FFT8rjzG9lMXGEtwXQ" aria-pressed="false">Passion Paragliding</button>
    <!-- More creators (batch 9): Board game design -->
    <button class="ent-chip" type="button" data-topic="Board Game Design Lab" data-creator="Board Game Design Lab" data-channel="UCE086xjvG2NNVaoUfuMw7dA" aria-pressed="false">Board Game Design Lab</button>
    <button class="ent-chip" type="button" data-topic="Stonemaier Games" data-creator="Stonemaier Games" data-channel="UCowWjmYzhSTC4YZ--ZnaYNw" aria-pressed="false">Stonemaier Games</button>
    <!-- More creators (batch 9): Language learning -->
    <button class="ent-chip" type="button" data-topic="Dogen" data-creator="Dogen" data-channel="UCSX0NhNdBA-ZnEFkYFzdw4A" aria-pressed="false">Dogen</button>
    <button class="ent-chip" type="button" data-topic="Grace Mandarin Chinese" data-creator="Grace Mandarin Chinese" data-channel="UCC_fdR7zZ_5SU--xuOrEdKw" aria-pressed="false">Grace Mandarin Chinese</button>
    <button class="ent-chip" type="button" data-topic="Japarrot!" data-creator="Japarrot!- Let&#x27;s Learn Japanese" data-channel="UCOk9XUAOmj1HCxgNXkouUEQ" aria-pressed="false">Japarrot!</button>
    <button class="ent-chip" type="button" data-topic="Language Simp" data-creator="Language Simp" data-channel="UCYNyKRHBzd7UPRUtDhofUKg" aria-pressed="false">Language Simp</button>
    <button class="ent-chip" type="button" data-topic="Learn Japanese with Tanaka san" data-creator="Learn Japanese with Tanaka san" data-channel="UCvryaJCRHcTVjOC_DcuYxGg" aria-pressed="false">Learn Japanese with Tanaka san</button>
    <button class="ent-chip" type="button" data-topic="Learn Spanish with Asmae" data-creator="learn spanish with asmae" data-channel="UCkIebF1pf2iRSX3e1JtQYvQ" aria-pressed="false">Learn Spanish with Asmae</button>
    <button class="ent-chip" type="button" data-topic="Mochi Real Japanese" data-creator="Mochi Real Japanese" data-channel="UC6osmdwI3-oh_XKzkW-i8SA" aria-pressed="false">Mochi Real Japanese</button>
    <button class="ent-chip" type="button" data-topic="Spanish After Hours" data-creator="Spanish After Hours" data-channel="UCfG2VhlQgy5bHGmkpeKcjVA" aria-pressed="false">Spanish After Hours</button>
    <button class="ent-chip" type="button" data-topic="Speak Japanese Naturally" data-creator="Speak Japanese Naturally" data-channel="UCSbH_BPR_AoARW6RDYLlLog" aria-pressed="false">Speak Japanese Naturally</button>
    <button class="ent-chip" type="button" data-topic="Spring Spanish" data-creator="Spring Spanish - Learn Spanish with Chunks" data-channel="UCjnIhuq24374DetprE-6dQg" aria-pressed="false">Spring Spanish</button>
    <button class="ent-chip" type="button" data-topic="The Language Tutor - Spanish" data-creator="The Language Tutor - Spanish" data-channel="UC_GFwrcNlXh92xA8iKFT2WA" aria-pressed="false">The Language Tutor - Spanish</button>
    <button class="ent-chip" type="button" data-topic="Xiaoma" data-creator="xiaoma" data-channel="UCSzKJW5owSMOWOmSYFA-9Mw" aria-pressed="false">Xiaoma</button>
    <button class="ent-chip" type="button" data-topic="Yoyo Chinese" data-creator="Yoyo Chinese" data-channel="UCSJyGe2H0C9q6QH0-hH04zw" aria-pressed="false">Yoyo Chinese</button>
    <button class="ent-chip" type="button" data-topic="Laoma Chris" data-creator="口语老炮儿马思瑞 Laoma Chris" data-channel="UC8FnQA_ZSeHwxAX9igzyeCg" aria-pressed="false">Laoma Chris</button>
    <!-- More creators (batch 9): Home cooking basics and meal prep -->
    <button class="ent-chip" type="button" data-topic="Chef Billy Parisi" data-creator="Chef Billy Parisi" data-channel="UCH1kIzuOiRii_OwMet-DBZg" aria-pressed="false">Chef Billy Parisi</button>
    <button class="ent-chip" type="button" data-topic="Chef Jack Ovens" data-creator="Chef Jack Ovens" data-channel="UCqRdvREgI2qLnKtiMfswzZQ" aria-pressed="false">Chef Jack Ovens</button>
    <button class="ent-chip" type="button" data-topic="Downshiftology" data-creator="Downshiftology" data-channel="UCYidQwKhM3WTDKpT8pwfJzw" aria-pressed="false">Downshiftology</button>
    <button class="ent-chip" type="button" data-topic="Helen Rennie" data-creator="Helen Rennie" data-channel="UCdTLhjAGVI_XDAuXrobtI6Q" aria-pressed="false">Helen Rennie</button>
    <button class="ent-chip" type="button" data-topic="Josh Cortis" data-creator="Josh Cortis" data-channel="UCT0tsC9JF5pLZX4dXqe1_ag" aria-pressed="false">Josh Cortis</button>
    <button class="ent-chip" type="button" data-topic="Sarah Hart Meal Prep" data-creator="Sarah Hart | Freezer Meal Prep" data-channel="UCy00eYxM4iCY9mQGzxWeALw" aria-pressed="false">Sarah Hart Meal Prep</button>
    <button class="ent-chip" type="button" data-topic="Struggle Meals" data-creator="Struggle Meals" data-channel="UCEYPpXizLO3a5rLBMlIMsFQ" aria-pressed="false">Struggle Meals</button>
    <!-- More creators (batch 9): Bread and pastry -->
    <button class="ent-chip" type="button" data-topic="Artisan Bread with Steve" data-creator="artisanbreadwithstev" data-channel="UCZdfub88-4D0Jc_V4T_yNrA" aria-pressed="false">Artisan Bread with Steve</button>
    <button class="ent-chip" type="button" data-topic="Bake with Jack" data-creator="Bake with Jack" data-channel="UCTVR5DSxWPpAVI8TzaaXRqQ" aria-pressed="false">Bake with Jack</button>
    <button class="ent-chip" type="button" data-topic="Baker Bettie" data-creator="Baker Bettie" data-channel="UCzAVICRgB_fWgDHXYkUmIfw" aria-pressed="false">Baker Bettie</button>
    <button class="ent-chip" type="button" data-topic="Foodgeek" data-creator="Foodgeek" data-channel="UC7eLtGAzNECUqurqMdiNYJg" aria-pressed="false">Foodgeek</button>
    <button class="ent-chip" type="button" data-topic="Kitty Tait" data-creator="kittytaitbaker" data-channel="UCbMfP2sWn7WFGnwq5JyNKww" aria-pressed="false">Kitty Tait</button>
    <button class="ent-chip" type="button" data-topic="Proof Bread" data-creator="Proof Bread" data-channel="UCPYHRKEqMycep7r5kO-1org" aria-pressed="false">Proof Bread</button>
    <button class="ent-chip" type="button" data-topic="Sally&#x27;s Baking" data-creator="Sally&#x27;s Baking Recipes" data-channel="UCXSCbnLpg23d7WU5bIOAsBg" aria-pressed="false">Sally&#x27;s Baking</button>
    <button class="ent-chip" type="button" data-topic="The Perfect Loaf" data-creator="The Perfect Loaf" data-channel="UC5vka_cSdWFBKFyJU_jMvrQ" aria-pressed="false">The Perfect Loaf</button>
    <!-- More creators (batch 9): Cheese and charcuterie -->
    <button class="ent-chip" type="button" data-topic="2 Guys &amp; A Cooler" data-creator="2 Guys &amp; A Cooler" data-channel="UCdnBWzYQfkql-o460NTL1Tw" aria-pressed="false">2 Guys &amp; A Cooler</button>
    <button class="ent-chip" type="button" data-topic="Gavin Webber" data-creator="Gavin Webber" data-channel="UCE31MqUy6nIMJ_f8y4R3_AA" aria-pressed="false">Gavin Webber</button>
    <!-- More creators (batch 9): Coffee and tea -->
    <button class="ent-chip" type="button" data-topic="Alternative Brewing" data-creator="Alternative Brewing" data-channel="UCNCg231F4jeJ6DjjcYv0MGg" aria-pressed="false">Alternative Brewing</button>
    <button class="ent-chip" type="button" data-topic="Daddy Got Coffee" data-creator="Daddy Got Coffee" data-channel="UCu7x43fFlwbBykF1r04T_wQ" aria-pressed="false">Daddy Got Coffee</button>
    <button class="ent-chip" type="button" data-topic="James Hoffmann" data-creator="James Hoffmann" data-channel="UCMb0O2CdPBNi-QqPk5T3gsQ" aria-pressed="false">James Hoffmann</button>
    <button class="ent-chip" type="button" data-topic="Lance Hedrick" data-creator="Lance Hedrick" data-channel="UCR2_8uHyWcTSV6iIw6BN4rg" aria-pressed="false">Lance Hedrick</button>
    <button class="ent-chip" type="button" data-topic="Mei Leaf" data-creator="Mei Leaf" data-channel="UCaHBABJFMRAtnKhQp2Cu5BQ" aria-pressed="false">Mei Leaf</button>
    <button class="ent-chip" type="button" data-topic="Morgan Eckroth" data-creator="Morgan Eckroth" data-channel="UCEkuogE57xac9EPZ3EZwWIg" aria-pressed="false">Morgan Eckroth</button>
    <button class="ent-chip" type="button" data-topic="The Coffee Chronicler" data-creator="The Coffee Chronicler" data-channel="UCRX8EMfveYR35Z8PGmlYnpw" aria-pressed="false">The Coffee Chronicler</button>
    <!-- More creators (batch 9): Cocktails -->
    <button class="ent-chip" type="button" data-topic="Anders Erickson" data-creator="Anders Erickson" data-channel="UCEK-PgJHg4Jupi7k7re0qGg" aria-pressed="false">Anders Erickson</button>
    <button class="ent-chip" type="button" data-topic="Cocktail Chemistry" data-creator="Cocktail Chemistry" data-channel="UC-o0CfpOyFJOfyWKtqS1hZQ" aria-pressed="false">Cocktail Chemistry</button>
    <button class="ent-chip" type="button" data-topic="How To Drink" data-creator="How To Drink" data-channel="UCioZY1p0bZ4Xt-yodw8_cBQ" aria-pressed="false">How To Drink</button>
    <button class="ent-chip" type="button" data-topic="The Educated Barfly" data-creator="The Educated Barfly" data-channel="UCu9ArHUJZadlhwt3Jt0tqgA" aria-pressed="false">The Educated Barfly</button>
    <button class="ent-chip" type="button" data-topic="Tipsy Bartender" data-creator="Tipsy Bartender" data-channel="UCaDY8WjYWy36bnt0RVzSklw" aria-pressed="false">Tipsy Bartender</button>
    <!-- More creators (batch 9): Camping cooking -->
    <button class="ent-chip" type="button" data-topic="Camp Cooking" data-creator="Camp Cooking" data-channel="UC07USE5weW-7k4TVIyYxPQA" aria-pressed="false">Camp Cooking</button>
    <!-- More creators (batch 9): Educational channels for kids -->
    <button class="ent-chip" type="button" data-topic="Blippi Wonders" data-creator="Blippi Wonders - Educational Cartoons for Kids" data-channel="UC_dpB5SImaseMZpLu8s-r7w" aria-pressed="false">Blippi Wonders</button>
    <button class="ent-chip" type="button" data-topic="Canticos" data-creator="Canticos - Bilingual Nursery Rhymes &amp; Kids Songs" data-channel="UCFJJziTVsiIVSyRKvXHX37g" aria-pressed="false">Canticos</button>
    <button class="ent-chip" type="button" data-topic="Crash Course Kids" data-creator="Crash Course Kids" data-channel="UCONtPx56PSebXJOxbFv-2jQ" aria-pressed="false">Crash Course Kids</button>
    <button class="ent-chip" type="button" data-topic="Homeschool Pop" data-creator="Homeschool Pop" data-channel="UCfPyVJEBD7Di1YYjTdS2v8g" aria-pressed="false">Homeschool Pop</button>
    <button class="ent-chip" type="button" data-topic="Jack Hartmann" data-creator="Jack Hartmann Kids Music Channel" data-channel="UCVcQH8A634mauPrGbWs7QlQ" aria-pressed="false">Jack Hartmann</button>
    <button class="ent-chip" type="button" data-topic="Learn Bright" data-creator="Learn Bright" data-channel="UCKCsVSA5THlkHbnkZTPm6-g" aria-pressed="false">Learn Bright</button>
    <button class="ent-chip" type="button" data-topic="Nat Geo Kids" data-creator="Nat Geo Kids" data-channel="UCXVCgDuD_QCkI7gTKU7-tpg" aria-pressed="false">Nat Geo Kids</button>
    <button class="ent-chip" type="button" data-topic="Numberblocks" data-creator="Numberblocks" data-channel="UCPlwvN0w4qFSP1FllALB92w" aria-pressed="false">Numberblocks</button>
    <button class="ent-chip" type="button" data-topic="Peekaboo Kidz" data-creator="Peekaboo Kidz" data-channel="UCB7u3w8o8Tu8ve1LBfIvtkA" aria-pressed="false">Peekaboo Kidz</button>
    <button class="ent-chip" type="button" data-topic="Smile and Learn" data-creator="smileandlearn" data-channel="UCiUT5GjtL4Y5BbG3oEWMOuw" aria-pressed="false">Smile and Learn</button>
    <button class="ent-chip" type="button" data-topic="Vooks" data-creator="Vooks - Stories and Read Alouds for Kids" data-channel="UCGfA6UdZEmpIwBZ4btAKkgA" aria-pressed="false">Vooks</button>
    <!-- More creators (batch 10): Minecraft redstone and command block -->
    <button class="ent-chip" type="button" data-topic="avogaado" data-creator="avogaado" data-channel="UCyYpUbPPyVW7rCl_IVvwfOg" aria-pressed="false">avogaado</button>
    <button class="ent-chip" type="button" data-topic="Cloud Wolf" data-creator="Cloud Wolf" data-channel="UCsQsu5n_5GkoYZEVF3Fs-PA" aria-pressed="false">Cloud Wolf</button>
    <button class="ent-chip" type="button" data-topic="Purplers" data-creator="Purplers" data-channel="UCt2z9lQN3jTztbjDHCW8qTg" aria-pressed="false">Purplers</button>
    <button class="ent-chip" type="button" data-topic="Rediscover Redstone" data-creator="Rediscover Redstone" data-channel="UCmNiq_yU-D5ZouLmxbxLNRQ" aria-pressed="false">Rediscover Redstone</button>
    <button class="ent-chip" type="button" data-topic="SimplySarc" data-creator="SimplySarc" data-channel="UCI4Ppudb5EGHNpIYQPVpKdw" aria-pressed="false">SimplySarc</button>
    <!-- More creators (batch 10): Minecraft challenge and hardcore series -->
    <button class="ent-chip" type="button" data-topic="B21" data-creator="B21" data-channel="UCLainkiZ4VF07BR5ZVL1mOA" aria-pressed="false">B21</button>
    <button class="ent-chip" type="button" data-topic="Linkzzey" data-creator="Linkzzey" data-channel="UC2bxcqfXBUAGs6UbQxT6wmw" aria-pressed="false">Linkzzey</button>
    <button class="ent-chip" type="button" data-topic="The Backlogs" data-creator="The Backlogs" data-channel="UC6LBo0GXFaUtf-mWccqfw-w" aria-pressed="false">The Backlogs</button>
    <button class="ent-chip" type="button" data-topic="TheBestCubeHD" data-creator="TheBestCubeHD" data-channel="UCTiCPFd6qqBIWTN4xTVPsyw" aria-pressed="false">TheBestCubeHD</button>
    <button class="ent-chip" type="button" data-topic="Wildez" data-creator="Wildez" data-channel="UCDEw2C8HnDV_Em6wOuj06HA" aria-pressed="false">Wildez</button>
    <button class="ent-chip" type="button" data-topic="Zafir" data-creator="Zafir" data-channel="UClyckhxAZHkKZuPzagJrmmQ" aria-pressed="false">Zafir</button>
    <!-- More creators (batch 10): Minecraft SMP lore and roleplay -->
    <button class="ent-chip" type="button" data-topic="eret" data-creator="eret" data-channel="UCMLJ6AZMLTJ8XE0k_OdaQAQ" aria-pressed="false">eret</button>
    <button class="ent-chip" type="button" data-topic="Joey Graceffa" data-creator="Joey Graceffa" data-channel="UCGCPAOQDZa_TTTXDr5byjww" aria-pressed="false">Joey Graceffa</button>
    <button class="ent-chip" type="button" data-topic="SGC Barbierian" data-creator="SGC Barbierian" data-channel="UCkzBtDRxuG4dh98f8sn1C5Q" aria-pressed="false">SGC Barbierian</button>
    <button class="ent-chip" type="button" data-topic="stacyplays" data-creator="stacyplays" data-channel="UC2c6FqF4olAZ7LodVEUueNQ" aria-pressed="false">stacyplays</button>
    <!-- More creators (batch 10): Minecraft shorts creators -->
    <button class="ent-chip" type="button" data-topic="Fingees" data-creator="Fingees" data-channel="UCYjTMQZ0OJRdchRDNrfO69Q" aria-pressed="false">Fingees</button>
    <button class="ent-chip" type="button" data-topic="Johnny Minecraft" data-creator="Johnny Minecraft" data-channel="UCWVSknuLPIRVGWf-4bFKT4Q" aria-pressed="false">Johnny Minecraft</button>
    <button class="ent-chip" type="button" data-topic="Noob Builder - Minecraft" data-creator="Noob Builder - Minecraft" data-channel="UCvH_CzsPqlSpmOgRkFNdo0Q" aria-pressed="false">Noob Builder - Minecraft</button>
    <button class="ent-chip" type="button" data-topic="Vrumpo" data-creator="Vrumpo" data-channel="UC-gegyNdtUkHX7L4shXAFcA" aria-pressed="false">Vrumpo</button>
    <button class="ent-chip" type="button" data-topic="Wilson" data-creator="Wilson" data-channel="UC0JfhV6l5qZJKRUovFAMw8A" aria-pressed="false">Wilson</button>
    <button class="ent-chip" type="button" data-topic="Zozo" data-creator="Zozo" data-channel="UCmrCKY8VWRxz8QLovVmgTKg" aria-pressed="false">Zozo</button>
    <!-- More creators (batch 10): Roblox shorts and trend creators -->
    <button class="ent-chip" type="button" data-topic="CubeINC" data-creator="CubeINC" data-channel="UCMt7QccSCUZgp-qrLLYVybA" aria-pressed="false">CubeINC</button>
    <button class="ent-chip" type="button" data-topic="Euina" data-creator="Euina" data-channel="UCAhVvZi3ZEgNDSmLKPsKsKA" aria-pressed="false">Euina</button>
    <button class="ent-chip" type="button" data-topic="llxllie" data-creator="llxllie" data-channel="UCg3l7vLT_h79mUeQeaf99Qw" aria-pressed="false">llxllie</button>
    <button class="ent-chip" type="button" data-topic="LuTuTu" data-creator="LuTuTu" data-channel="UCFKwASpt-58XgabursEsHXQ" aria-pressed="false">LuTuTu</button>
    <button class="ent-chip" type="button" data-topic="Maeva Games Videos" data-creator="Maeva Games Videos" data-channel="UCDCOZfdCMzB4RVWy3BVMk4A" aria-pressed="false">Maeva Games Videos</button>
    <button class="ent-chip" type="button" data-topic="REDKILL Roblox" data-creator="REDKILL Roblox" data-channel="UC6-JRITFPtrWxaBHLygbhRQ" aria-pressed="false">REDKILL Roblox</button>
    <button class="ent-chip" type="button" data-topic="Roblox Animal Games" data-creator="roblox animal games" data-channel="UCZpltd4b1Mem8pKV9Rgwhng" aria-pressed="false">Roblox Animal Games</button>
    <button class="ent-chip" type="button" data-topic="Roblox TV" data-creator="Roblox TV" data-channel="UCAEN4riOzeXFmhOcEhqc2NQ" aria-pressed="false">Roblox TV</button>
    <!-- More creators (batch 10): Game lore and secrets -->
    <button class="ent-chip" type="button" data-topic="Boundary Break" data-creator="Boundary Break" data-channel="UCHTnEwQKNwm49CQeCVZogMw" aria-pressed="false">Boundary Break</button>
    <button class="ent-chip" type="button" data-topic="DidYouKnowGaming" data-creator="DidYouKnowGaming" data-channel="UCIVmyfvsWvjOLQrB04As8kQ" aria-pressed="false">DidYouKnowGaming</button>
    <button class="ent-chip" type="button" data-topic="EpicNameBro" data-creator="EpicNameBro" data-channel="UCI6keWArpxmfeiuAATv7jZw" aria-pressed="false">EpicNameBro</button>
    <button class="ent-chip" type="button" data-topic="Hawkshaw" data-creator="Hawkshaw" data-channel="UC47GDLUPXADaa69O2AqJQ9A" aria-pressed="false">Hawkshaw</button>
    <button class="ent-chip" type="button" data-topic="SmoughTown" data-creator="SmoughTown" data-channel="UCcvGOIuFH6befwVyElnMI_A" aria-pressed="false">SmoughTown</button>
    <button class="ent-chip" type="button" data-topic="VaatiVidya" data-creator="VaatiVidya" data-channel="UCe0DNp0mKMqrYVaTundyr9w" aria-pressed="false">VaatiVidya</button>
    <button class="ent-chip" type="button" data-topic="Zullie the Witch" data-creator="Zullie the Witch" data-channel="UC4JL8XJ9dxqfvzTM8L5Sl3w" aria-pressed="false">Zullie the Witch</button>
    <!-- More creators (batch 10): Game reviews and retrospectives -->
    <button class="ent-chip" type="button" data-topic="Crowbcat" data-creator="Crowbcat" data-channel="UCYZtp0YIxYOipX15v_h_jnA" aria-pressed="false">Crowbcat</button>
    <button class="ent-chip" type="button" data-topic="NeverKnowsBest" data-creator="NeverKnowsBest" data-channel="UC1fKT0wuhchtclPqpdWEnHw" aria-pressed="false">NeverKnowsBest</button>
    <button class="ent-chip" type="button" data-topic="Second Wind" data-creator="Second Wind" data-channel="UC1wZGocgLvopgOqBUFCyIJA" aria-pressed="false">Second Wind</button>
    <button class="ent-chip" type="button" data-topic="The Gaming Historian" data-creator="THE GAMING HISTORIAN" data-channel="UCsQphyTErqd4SOzSlGuqD_Q" aria-pressed="false">The Gaming Historian</button>
    <button class="ent-chip" type="button" data-topic="ThorHighHeels" data-creator="ThorHighHeels" data-channel="UCilouT5irlCNn2imcCDhhJQ" aria-pressed="false">ThorHighHeels</button>
    <button class="ent-chip" type="button" data-topic="Warlockracy" data-creator="Warlockracy" data-channel="UCW-HBBzxn7URXPHzWiZTq_A" aria-pressed="false">Warlockracy</button>
    <!-- More creators (batch 10): Retro and classic game longplays -->
    <button class="ent-chip" type="button" data-topic="Longplay Archive" data-creator="LongplayArchive" data-channel="UCM8XzXipyTsylZ_WsGKmdKQ" aria-pressed="false">Longplay Archive</button>
    <button class="ent-chip" type="button" data-topic="MKIceAndFire" data-creator="MKIceAndFire" data-channel="UC1bwliGvJogr7cWK0nT2Eag" aria-pressed="false">MKIceAndFire</button>
    <button class="ent-chip" type="button" data-topic="NintendoComplete" data-creator="NintendoComplete" data-channel="UC1hYTBZ0dFjntk9PQf0ld6g" aria-pressed="false">NintendoComplete</button>
    <!-- More creators (batch 10): 2D and pixel art games -->
    <button class="ent-chip" type="button" data-topic="AdamCYounis" data-creator="AdamCYounis" data-channel="UC08QfQDLAd9D7aYPFgBUIng" aria-pressed="false">AdamCYounis</button>
    <button class="ent-chip" type="button" data-topic="ConcernedApe" data-creator="ConcernedApe" data-channel="UClLilfnwQ_8LoGVpjo4SP3g" aria-pressed="false">ConcernedApe</button>
    <button class="ent-chip" type="button" data-topic="MortMort" data-creator="MortMort" data-channel="UCsn9MzwyPKeCE6MEGtMU4gg" aria-pressed="false">MortMort</button>
    <button class="ent-chip" type="button" data-topic="Penusbmic" data-creator="Penusbmic" data-channel="UCjU-rielI7RsX1hqsCQdfhw" aria-pressed="false">Penusbmic</button>
    <button class="ent-chip" type="button" data-topic="PixelPete" data-creator="PixelPete" data-channel="UCUuJ2x6xtkCq1CVSgInGxgw" aria-pressed="false">PixelPete</button>
    <!-- More creators (batch 10): VR and flight gear -->
    <button class="ent-chip" type="button" data-topic="Flight Sim School" data-creator="Flight Sim School" data-channel="UC0mOglSE1iP_ll7rIZrIuSA" aria-pressed="false">Flight Sim School</button>
    <button class="ent-chip" type="button" data-topic="habie147" data-creator="habie147" data-channel="UC-FHoOa_jNSZy3IFctMEq2w" aria-pressed="false">habie147</button>
    <button class="ent-chip" type="button" data-topic="LewDix Aviation" data-creator="LewDix Aviation" data-channel="UCPiPmwDammRsj7ZIzKyc74A" aria-pressed="false">LewDix Aviation</button>
    <button class="ent-chip" type="button" data-topic="Nathie" data-creator="Nathie" data-channel="UCrJ6nAyzf6TXQHZegblxfmg" aria-pressed="false">Nathie</button>
    <button class="ent-chip" type="button" data-topic="SadlyItsBradley" data-creator="SadlyItsBradley" data-channel="UC1xcV34QaE2icXZ21eSvSSw" aria-pressed="false">SadlyItsBradley</button>
    <button class="ent-chip" type="button" data-topic="That Flight Sim Channel" data-creator="That Flight Sim Channel" data-channel="UC5dnn8mkl6roG0-UYjEe-YA" aria-pressed="false">That Flight Sim Channel</button>
    <button class="ent-chip" type="button" data-topic="Thrill Seeker SA" data-creator="Thrill Seeker SA" data-channel="UCrZOdB3GomdxpPKpuoMAjJg" aria-pressed="false">Thrill Seeker SA</button>
    <button class="ent-chip" type="button" data-topic="UpIsNotJump" data-creator="UpIsNotJump" data-channel="UCFLwN7vRu8M057qJF8TsBaA" aria-pressed="false">UpIsNotJump</button>
    <button class="ent-chip" type="button" data-topic="Virtual Reality Oasis" data-creator="Virtual Reality Oasis" data-channel="UCsmk8NDVMct75j_Bfb9Ah7w" aria-pressed="false">Virtual Reality Oasis</button>
    <button class="ent-chip" type="button" data-topic="VR Flight Sim Guy" data-creator="VR Flight Sim Guy" data-channel="UCtr084FH7rX9rUKTAlZFKXA" aria-pressed="false">VR Flight Sim Guy</button>
    <button class="ent-chip" type="button" data-topic="Wright Sim" data-creator="Wright Sim" data-channel="UCtGP1kTdi260Uga_uYlfJjg" aria-pressed="false">Wright Sim</button>
    <!-- More creators (batch 10): Wildlife and bird photography -->
    <button class="ent-chip" type="button" data-topic="Christian Willows" data-creator="Christian Willows" data-channel="UCKSKOV6Xwr-2q5WL9h6iy0Q" aria-pressed="false">Christian Willows</button>
    <button class="ent-chip" type="button" data-topic="Espen Helland" data-creator="Espen Helland" data-channel="UCKGLNC3RJIpqdaPN5S1d_9Q" aria-pressed="false">Espen Helland</button>
    <button class="ent-chip" type="button" data-topic="Morten Hilmer" data-creator="Morten Hilmer" data-channel="UCYzMdQa5aD6dnKHLdBxDMkw" aria-pressed="false">Morten Hilmer</button>
    <button class="ent-chip" type="button" data-topic="Pangolin Wildlife Photography" data-creator="Pangolin Wildlife Photography" data-channel="UCnLpK6G1cSFtunEgs2TsCnw" aria-pressed="false">Pangolin Wildlife Photography</button>
    <button class="ent-chip" type="button" data-topic="Simon d&#x27;Entremont" data-creator="Simon d&#x27;Entremont" data-channel="UCH6acC9jnug-mI4vdGvuDbA" aria-pressed="false">Simon d&#x27;Entremont</button>
    <button class="ent-chip" type="button" data-topic="Tin Man Lee" data-creator="Tin Man Lee - Wildlife Photographer" data-channel="UCH7aet_OB9luA62QiHF9XRg" aria-pressed="false">Tin Man Lee</button>
    <button class="ent-chip" type="button" data-topic="WildlifePhotog" data-creator="WildlifePhotog" data-channel="UCYf3j9dv3LYQw3C5Jn6aAlA" aria-pressed="false">WildlifePhotog</button>
    <!-- More creators (batch 10): Underwater and diving -->
    <button class="ent-chip" type="button" data-topic="Circle H Scuba" data-creator="Circle H Scuba" data-channel="UCrGXQcLNlAH-MQOgzIjnVDQ" aria-pressed="false">Circle H Scuba</button>
    <button class="ent-chip" type="button" data-topic="Deep Dive With Ian" data-creator="Deep Dive With Ian" data-channel="UCWBjfl2vHQZNilQ9EOJUGDw" aria-pressed="false">Deep Dive With Ian</button>
    <button class="ent-chip" type="button" data-topic="Dive SAGA" data-creator="Dive SAGA - Scuba diving" data-channel="UCkADALL6YXv8sMv2JCO8sXw" aria-pressed="false">Dive SAGA</button>
    <button class="ent-chip" type="button" data-topic="Dive Talk" data-creator="DIVE TALK" data-channel="UCb9sy84UQUOAL5To0IPotpw" aria-pressed="false">Dive Talk</button>
    <button class="ent-chip" type="button" data-topic="Jonathan Bird" data-creator="Jon Bird" data-channel="UCYNlw7nfSksH-v8p8ic2rOA" aria-pressed="false">Jonathan Bird</button>
    <button class="ent-chip" type="button" data-topic="Scuba Diving Tips" data-creator="Scuba Diving Tips" data-channel="UCCdq7U3-JOLVLwQDZQiHHtQ" aria-pressed="false">Scuba Diving Tips</button>
    <button class="ent-chip" type="button" data-topic="Sidemount Scuba Diving" data-creator="Sidemount Scuba Diving" data-channel="UCjsSs8Nf74v-Q7xXbeaNDaQ" aria-pressed="false">Sidemount Scuba Diving</button>
    <!-- More creators (batch 10): Sailing and boats -->
    <button class="ent-chip" type="button" data-topic="Acorn To Arabella" data-creator="Acorn To Arabella" data-channel="UCAiDWnTP0WB1xCp6uuUo0VA" aria-pressed="false">Acorn To Arabella</button>
    <button class="ent-chip" type="button" data-topic="Gone with the Wynns" data-creator="Gone with the Wynns" data-channel="UCBo9TLJiZ5HI5CXFsCxOhmA" aria-pressed="false">Gone with the Wynns</button>
    <button class="ent-chip" type="button" data-topic="Sail Life" data-creator="Sail Life" data-channel="UC5xDht2blPNWdVtl9PkDmgA" aria-pressed="false">Sail Life</button>
    <button class="ent-chip" type="button" data-topic="Sailing Magic Carpet" data-creator="Sailing Magic Carpet" data-channel="UCF4xKWRRSuOo4pkOgn91Tdg" aria-pressed="false">Sailing Magic Carpet</button>
    <button class="ent-chip" type="button" data-topic="Sailing Uma" data-creator="Sailing Uma" data-channel="UCXbWsGV_cjG3gOsSnNJPVlg" aria-pressed="false">Sailing Uma</button>
    <button class="ent-chip" type="button" data-topic="Sampson Boat Co" data-creator="Sampson Boat Co" data-channel="UCg-_lYeV8hBnDSay7nmphUA" aria-pressed="false">Sampson Boat Co</button>
    <button class="ent-chip" type="button" data-topic="White Spot Pirates" data-creator="WhiteSpotPirates" data-channel="UCkYfFeySHGN4DPrOc9So7PA" aria-pressed="false">White Spot Pirates</button>
    <!-- More creators (batch 10): Fishing from shore and kayak -->
    <button class="ent-chip" type="button" data-topic="Beach Fishing" data-creator="Beach fishing" data-channel="UCUakTFiW1pw6SSmnSjjY6Eg" aria-pressed="false">Beach Fishing</button>
    <button class="ent-chip" type="button" data-topic="EliasVFishing" data-creator="EliasVFishing" data-channel="UCaI2LcrXcedc5AbtvM00OXg" aria-pressed="false">EliasVFishing</button>
    <button class="ent-chip" type="button" data-topic="Extreme Philly Fishing" data-creator="Extreme Philly Fishing" data-channel="UCN87Pgwb2j03o6VoywPSJQg" aria-pressed="false">Extreme Philly Fishing</button>
    <button class="ent-chip" type="button" data-topic="Flukemaster" data-creator="Flukemaster" data-channel="UC-tTFCtvfH9sr7R0CbwAEbw" aria-pressed="false">Flukemaster</button>
    <button class="ent-chip" type="button" data-topic="SurfFishing" data-creator="Richard Pepe" data-channel="UCGqc0e_jlBTndVdW-M-l2Lg" aria-pressed="false">SurfFishing</button>
    <button class="ent-chip" type="button" data-topic="Shore Fishing" data-creator="shorefishing" data-channel="UCDm3h774H-p0wg9yXO0xD4Q" aria-pressed="false">Shore Fishing</button>
    <!-- More creators (batch 10): Drone video and FPV -->
    <button class="ent-chip" type="button" data-topic="AirVuz" data-creator="AirVuz" data-channel="UCM3rmJjq4cZdhtPeIH3RFqA" aria-pressed="false">AirVuz</button>
    <button class="ent-chip" type="button" data-topic="Basil FPV" data-creator="Basil FPV" data-channel="UCryBF-ruNkjBnY359NVfITw" aria-pressed="false">Basil FPV</button>
    <button class="ent-chip" type="button" data-topic="Billy Kyle" data-creator="Billy Kyle" data-channel="UCIExVohZChd5Z40z8uqdz6A" aria-pressed="false">Billy Kyle</button>
    <button class="ent-chip" type="button" data-topic="Davide FPV" data-creator="Davide FPV" data-channel="UCPi3_vy36_spVondvsZlAQg" aria-pressed="false">Davide FPV</button>
    <button class="ent-chip" type="button" data-topic="FPV Geek" data-creator="FPV Geek" data-channel="UCPyWSO4ScTL0gVA8Aval_CA" aria-pressed="false">FPV Geek</button>
    <button class="ent-chip" type="button" data-topic="FPV Vegan" data-creator="Fpv Vegan" data-channel="UCGPy3U3wMvXuFPxQUEW7utw" aria-pressed="false">FPV Vegan</button>
    <button class="ent-chip" type="button" data-topic="Jev FPV" data-creator="Jev FPV" data-channel="UCAJXw-FZ7Bs_EjwftbH2OlA" aria-pressed="false">Jev FPV</button>
    <button class="ent-chip" type="button" data-topic="MCK FPV" data-creator="MCK FPV" data-channel="UCFJdwOewIZBv3dDJmhtVn1g" aria-pressed="false">MCK FPV</button>
    <button class="ent-chip" type="button" data-topic="Original DoBo" data-creator="OriginaldoBo" data-channel="UCRFzPAm9-Ci1AdaDejvEi0g" aria-pressed="false">Original DoBo</button>
    <button class="ent-chip" type="button" data-topic="SCRAYZOR FPV" data-creator="SCRAYZOR FPV" data-channel="UCgDwi9MlsjuFs2hEA_wTXow" aria-pressed="false">SCRAYZOR FPV</button>
    <!-- More creators (batch 10): Cars and motorcycle travel -->
    <button class="ent-chip" type="button" data-topic="4xOverland" data-creator="ASPW 4xOverland" data-channel="UCLL44RCPuw8XIslZBB8jf6A" aria-pressed="false">4xOverland</button>
    <button class="ent-chip" type="button" data-topic="Everide" data-creator="eveRide" data-channel="UCBn8MR2Gyc_Ee50y_4ECfaQ" aria-pressed="false">Everide</button>
    <button class="ent-chip" type="button" data-topic="MotoGeo" data-creator="MotoGeo" data-channel="UCdl-mzSkTtqAqed7CRNcD5Q" aria-pressed="false">MotoGeo</button>
    <button class="ent-chip" type="button" data-topic="Overland Journal" data-creator="overlandjournal" data-channel="UCcmrCCFfaaGIkalnhzSV4tg" aria-pressed="false">Overland Journal</button>
    <button class="ent-chip" type="button" data-topic="TheTopher" data-creator="TheTopher" data-channel="UCD4NnnbISbr4dvmmzQxC2bA" aria-pressed="false">TheTopher</button>
    <!-- More creators (batch 10): Cycling and bikepacking -->
    <button class="ent-chip" type="button" data-topic="Bicycle Touring Pro" data-creator="Bicycle Touring Pro" data-channel="UCCGE4MRedy8pXEdJb9Vsx-g" aria-pressed="false">Bicycle Touring Pro</button>
    <button class="ent-chip" type="button" data-topic="Bikepacking" data-creator="Bikepacking" data-channel="UCrDqdxk6CAcL593sdfItFhw" aria-pressed="false">Bikepacking</button>
    <button class="ent-chip" type="button" data-topic="CyclingAbout" data-creator="CYCLINGABOUT" data-channel="UCGamtiY212YK76rDI4IhCGg" aria-pressed="false">CyclingAbout</button>
    <button class="ent-chip" type="button" data-topic="GCN" data-creator="Global Cycling Network" data-channel="UCuTaETsuCOkJ0H_GAztWt0Q" aria-pressed="false">GCN</button>
    <button class="ent-chip" type="button" data-topic="Path Less Pedaled" data-creator="RussandLaura “PathLessPedaled” Pathlesspedaled" data-channel="UCUj9DwVzoM0HAvkCd6aUHbg" aria-pressed="false">Path Less Pedaled</button>
    <!-- More creators (batch 10): Running and trail running -->
    <button class="ent-chip" type="button" data-topic="Ben Parkes" data-creator="Ben Parkes" data-channel="UCZPqG0yh_xPm2AyLjffbDvw" aria-pressed="false">Ben Parkes</button>
    <button class="ent-chip" type="button" data-topic="Kofuzi" data-creator="kofuzi" data-channel="UCe43pe3w4L6w3tNMRkWiJBA" aria-pressed="false">Kofuzi</button>
    <button class="ent-chip" type="button" data-topic="Run4Adventure" data-creator="Run4Adventure" data-channel="UCGMbTnk82pK0vmITB5LtiPw" aria-pressed="false">Run4Adventure</button>
    <button class="ent-chip" type="button" data-topic="The Running Channel" data-creator="Zachary Liles" data-channel="UCL2AIZN201G3V3jhLIheeeg" aria-pressed="false">The Running Channel</button>
    <!-- More creators (batch 10): Triathlon -->
    <button class="ent-chip" type="button" data-topic="GTN" data-creator="Global Triathlon Network" data-channel="UCsiPOWDFhzJZbKASB0Yr6Pg" aria-pressed="false">GTN</button>
    <button class="ent-chip" type="button" data-topic="Taren&#x27;s MōTTIV Method" data-creator="Taren&#x27;s MōTTIV Method" data-channel="UC1AKDrz2GvLxD29W9tow66g" aria-pressed="false">Taren&#x27;s MōTTIV Method</button>
    <button class="ent-chip" type="button" data-topic="Team Charles-Barclay" data-creator="Team Charles-Barclay" data-channel="UC6PP69DCmBwMCPf9RSSTNTg" aria-pressed="false">Team Charles-Barclay</button>
    <!-- More creators (batch 10): Swimming -->
    <button class="ent-chip" type="button" data-topic="Effortless Swimming" data-creator="Effortless Swimming" data-channel="UCKoeXneqNktkY1ijItuKFBQ" aria-pressed="false">Effortless Swimming</button>
    <button class="ent-chip" type="button" data-topic="Fares Ksebati" data-creator="Fares Ksebati" data-channel="UChaZYqHG3YPWIHHDmZI7lDw" aria-pressed="false">Fares Ksebati</button>
    <button class="ent-chip" type="button" data-topic="MySwimPro" data-creator="MySwimPro" data-channel="UCCHXc9Vp6RhPD8xb8LvX2-g" aria-pressed="false">MySwimPro</button>
    <button class="ent-chip" type="button" data-topic="Phlex Swim" data-creator="Phlex Swim" data-channel="UCeyKlO638IIz4Xnm7OzjcDQ" aria-pressed="false">Phlex Swim</button>
    <button class="ent-chip" type="button" data-topic="Rocket Swimming" data-creator="Rocket Swimming" data-channel="UCAW7Df1gt8H0UbYXXzMXPYQ" aria-pressed="false">Rocket Swimming</button>
    <button class="ent-chip" type="button" data-topic="Swimming Paul" data-creator="Swimming Paul" data-channel="UCA12ZFqWhDt5FzZfieS2IOA" aria-pressed="false">Swimming Paul</button>
    <!-- More creators (batch 10): Rowing -->
    <button class="ent-chip" type="button" data-topic="Decent Rowing" data-creator="Decent Rowing" data-channel="UCG90_VRHhnhKvQ8WF_a0HLw" aria-pressed="false">Decent Rowing</button>
    <button class="ent-chip" type="button" data-topic="Rowing Stronger" data-creator="Rowing Stronger" data-channel="UCrcg2CKIAtLcwK8u__GVFjg" aria-pressed="false">Rowing Stronger</button>
    <!-- More creators (batch 10): Golf -->
    <button class="ent-chip" type="button" data-topic="Golf Sidekick" data-creator="Golf Sidekick" data-channel="UCaeGjmOiTxekbGUDPKhoU-A" aria-pressed="false">Golf Sidekick</button>
    <button class="ent-chip" type="button" data-topic="Good Good" data-creator="Good Good" data-channel="UCfi-mPMOmche6WI-jkvnGXw" aria-pressed="false">Good Good</button>
    <button class="ent-chip" type="button" data-topic="Peter Finch Golf" data-creator="Peter Finch Golf" data-channel="UCFoez1Xjc90CsHvCzqKnLcw" aria-pressed="false">Peter Finch Golf</button>
    <!-- More creators (batch 10): Tennis -->
    <button class="ent-chip" type="button" data-topic="Essential Tennis" data-creator="Essential Tennis - Lessons and Instruction for Passionate Players" data-channel="UCeCmnibUIaXUI1WEbUO7lVw" aria-pressed="false">Essential Tennis</button>
    <button class="ent-chip" type="button" data-topic="Feel Tennis" data-creator="Feel Tennis Instruction" data-channel="UCTK9oKMGU0XIQpLJYDs45fw" aria-pressed="false">Feel Tennis</button>
    <button class="ent-chip" type="button" data-topic="Intuitive Tennis" data-creator="Intuitive Tennis" data-channel="UCtak3C1t8k3u8CVzVGYvemA" aria-pressed="false">Intuitive Tennis</button>
    <button class="ent-chip" type="button" data-topic="Tennis Evolution" data-creator="Tennis Evolution" data-channel="UCPHbNsR8QmVSED8yRARf9Ww" aria-pressed="false">Tennis Evolution</button>
    <button class="ent-chip" type="button" data-topic="Top Tennis Training" data-creator="TOPTENNISTRAINING" data-channel="UCT4PpIx1TWzgzi4gZKaZamA" aria-pressed="false">Top Tennis Training</button>
    <!-- More creators (batch 10): Skiing and snowboarding instructors -->
    <button class="ent-chip" type="button" data-topic="Malcolm Moore" data-creator="Malcolm Moore" data-channel="UCqyZMlq1g_IPez-weFh6-xA" aria-pressed="false">Malcolm Moore</button>
    <button class="ent-chip" type="button" data-topic="Ski Tips" data-creator="SKI" data-channel="UCuK0Sv3kEwKIR9ynhA6ocyw" aria-pressed="false">Ski Tips</button>
    <button class="ent-chip" type="button" data-topic="Snowboard Addiction" data-creator="Snowboard Addiction" data-channel="UCX9chJwW7gL93LIcC3xP2uQ" aria-pressed="false">Snowboard Addiction</button>
    <button class="ent-chip" type="button" data-topic="Stomp It Tutorials" data-creator="Stomp It Tutorials" data-channel="UC1Ho5YvHCtyReazatbhBowA" aria-pressed="false">Stomp It Tutorials</button>
    <!-- More creators (batch 10): Ball hockey and lacrosse -->
    <button class="ent-chip" type="button" data-topic="Paul Rabil" data-creator="Paul Rabil" data-channel="UCGMEwmTEHMhRZg1revBjxzw" aria-pressed="false">Paul Rabil</button>
    <button class="ent-chip" type="button" data-topic="Street Hockey" data-creator="Street hockey" data-channel="UCwZ45p2bbG69zZszruIhLIw" aria-pressed="false">Street Hockey</button>
    <!-- More creators (batch 10): Darts and snooker -->
    <button class="ent-chip" type="button" data-topic="Break from Life" data-creator="Break from life" data-channel="UCca4FZ1cTzJCp4bTTDdXOTg" aria-pressed="false">Break from Life</button>
    <button class="ent-chip" type="button" data-topic="Bullhitters" data-creator="Bullhitters" data-channel="UCkiE8MSlf1jIylxkRqQhUlw" aria-pressed="false">Bullhitters</button>
    <button class="ent-chip" type="button" data-topic="Darts Decoded" data-creator="Darts Decoded" data-channel="UC75hnc19ixRzbn_6vkdaj-Q" aria-pressed="false">Darts Decoded</button>
    <button class="ent-chip" type="button" data-topic="Darts Review Channel" data-creator="Darts Review Channel" data-channel="UCFOUzs58B7425JEDXkBLoGQ" aria-pressed="false">Darts Review Channel</button>
    <button class="ent-chip" type="button" data-topic="Edgar TV Darts" data-creator="Edgar TV Darts" data-channel="UCwBnfBPiRXFlpN6IKka1y0w" aria-pressed="false">Edgar TV Darts</button>
    <button class="ent-chip" type="button" data-topic="SnookerFan" data-creator="SnookerFAN" data-channel="UCZ0_XWWDxx41E59-NYP_m6w" aria-pressed="false">SnookerFan</button>
    <button class="ent-chip" type="button" data-topic="The Bunting Effect" data-creator="The Bunting Effect" data-channel="UC9hv-KoW4b32govwlOIHW1w" aria-pressed="false">The Bunting Effect</button>
    <button class="ent-chip" type="button" data-topic="TheSnookerChannel" data-creator="TheSnookerChannel" data-channel="UCp4NO4TCF3eIgTtoaSzkoqQ" aria-pressed="false">TheSnookerChannel</button>
    <button class="ent-chip" type="button" data-topic="Worldwide Darts" data-creator="Worldwide Darts" data-channel="UCvwUl8uqNjyPslXu0Na3tEQ" aria-pressed="false">Worldwide Darts</button>
    <!-- More creators (batch 10): Calm study and focus -->
    <button class="ent-chip" type="button" data-topic="ABT Lofi Music" data-creator="ABT Lofi Music" data-channel="UCfAI7E7zUUTI1SXrhXy3CMQ" aria-pressed="false">ABT Lofi Music</button>
    <button class="ent-chip" type="button" data-topic="Aesthetic Lofi" data-creator="Aesthetic Lofi" data-channel="UCsh-8ZRSB5vfTsIrpoOhClA" aria-pressed="false">Aesthetic Lofi</button>
    <button class="ent-chip" type="button" data-topic="Chill with Taiki" data-creator="Chill with Taiki" data-channel="UCKdURsjh1xT1vInYBy82n6g" aria-pressed="false">Chill with Taiki</button>
    <button class="ent-chip" type="button" data-topic="Chillhop Music" data-creator="Chillhop Music" data-channel="UCOxqgCwgOqC2lMqC5PYz_Dg" aria-pressed="false">Chillhop Music</button>
    <button class="ent-chip" type="button" data-topic="College Music" data-creator="College Music" data-channel="UCWzZ5TIGoZ6o-KtbGCyhnhg" aria-pressed="false">College Music</button>
    <button class="ent-chip" type="button" data-topic="Little Soul" data-creator="Little Soul" data-channel="UCdTB4hMadQoqVaDiunBIkmQ" aria-pressed="false">Little Soul</button>
    <button class="ent-chip" type="button" data-topic="Lofi Fruits Music" data-creator="Lofi Fruits Music" data-channel="UC6j-6HfEq9bu42UG4gAoyRA" aria-pressed="false">Lofi Fruits Music</button>
    <button class="ent-chip" type="button" data-topic="Soothing Relaxation" data-creator="Soothing Relaxation" data-channel="UCjzHeG1KWoonmf9d5KBvSiw" aria-pressed="false">Soothing Relaxation</button>
    <button class="ent-chip" type="button" data-topic="Study To Success" data-creator="Study To Success" data-channel="UC01sF0wMt4tB2O9krpJ_8Tg" aria-pressed="false">Study To Success</button>
    <button class="ent-chip" type="button" data-topic="The Bootleg Boy" data-creator="the bootleg boy" data-channel="UC0fiLCwTmAukotCXYnqfj0A" aria-pressed="false">The Bootleg Boy</button>
  </div>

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

  <section class="ent-favorites" id="entFavorites" aria-labelledby="entFavoritesTitle">
    <h2 class="ent-heading" id="entFavoritesTitle">Favorite creators</h2>
    <p class="ent-fav-empty" id="entFavEmpty">No favorites yet. Tap the star on a video to save its creator here.</p>
    <ul class="ent-fav-list" id="entFavList"></ul>
  </section>

  <section class="ent-feed ent-recent" id="entRecent" aria-labelledby="entRecentTitle" hidden>
    <h2 class="ent-heading" id="entRecentTitle">Recent videos from creators</h2>
    <p class="ent-feed-status" id="entRecentStatus" role="status" aria-live="polite">Loading recent videos from creators…</p>
    <div class="ent-recent-list" id="entRecentList"></div>
  </section>

  <p class="ent-note">Videos are hosted on YouTube and load from there. You need an internet connection to watch. YouTube has billions of videos, so the page cannot list them all. Creator videos load in the background, so tapping a creator shows their videos right away and tapping another swaps in the new creator's videos. Tap a topic or use Search to find any video. Tap Load more videos to get more results. Search results, suggested videos, and recent creator videos come from public YouTube front ends. If one server is down, the page tries another. If every server is slow, the page shows saved videos or links to YouTube.</p>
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
  let volume = 100;
  let captionsPref = false;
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
    lastStatusAt: 0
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
    input.value = name;
    markTopic(null);
    const match = findCreatorChip(name);
    if (match) {
      markTopic(match.dataset.topic);
      runSearch(match.dataset.topic, match.dataset.creator, match.dataset.channel);
    } else {
      runSearch(name);
    }
  }

  function openFavoriteCreator(name) {
    const match = findCreatorChip(name);
    const job = match ? historyG.jobs.find((item) => item.channel.id === match.dataset.channel) : null;
    if (job && job.block && job.block.isConnected) {
      if (!watchSection.hidden || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
      historyStartCreator(job);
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
  }

  function thumbUrl(id) {
    return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
  }

  function cleanThumb(value, id) {
    if (typeof value === 'string' && /^https:\/\/i\.ytimg\.com\/vi\/[A-Za-z0-9_-]{11}\/(?:hq|mq|maxres)default\.jpg$/.test(value)) return value;
    return thumbUrl(id);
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
  }

  function resumeStartFor(id) {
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
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = '';
    img.width = 480;
    img.height = 270;
    img.src = thumbUrl(id);
    img.addEventListener('error', () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = '1';
      img.src = 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    });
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
      if (isShortVideo(item)) return;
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
    const chips = topicButtons.filter((button) => button.dataset.channel && button.dataset.creator);
    return chips.find((button) => button.dataset.creator.toLowerCase() === name.toLowerCase())
      || chips.find((button) => creatorMatches(button.dataset.creator, name))
      || null;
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

  // Shorts have their own page now, so they never show in the home rows,
  // suggested videos, search results or Up next. The Hide shorts switch only
  // controls the Shorts page.
  function canShowVideo(video) {
    return !isShortVideo(video);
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
    if (!ytReady || !ytPlayer) return;
    captionsPref = !!on;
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
      captionsPending = false;
      updateControls();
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

  function toggleMute() {
    if (!ytReady) return;
    muted = !muted;
    try { localStorage.setItem(VIDEO_MUTE_KEY, muted ? '1' : '0'); } catch (e) {}
    try { if (muted) ytPlayer.mute(); else ytPlayer.unMute(); } catch (e) {}
    updateControls();
    announce(muted ? 'Muted' : 'Unmuted');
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
    if (leftYtNative && (getPlayerStateValue() === 0 || autoplayPending || videoAtEnd())) {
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
    const watch = !!(watchSection && !watchSection.hidden);
    const search = !watch && !!(resultsSection && !resultsSection.hidden);
    const watchLaterView = !watch && !search && !!(watchLaterSection && !watchLaterSection.hidden);
    hub.classList.toggle('ent-view-watch', watch);
    hub.classList.toggle('ent-view-search', search);
    hub.classList.toggle('ent-view-watchlater', watchLaterView);
    hub.classList.toggle('ent-view-home', !watch && !search && !watchLaterView);
    syncSideScrim();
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
    updateHubView();
    if (!wasWatch) setSidebar(false, true);
  }

  function closeWatchViewIfOpen() {
    if (!watchSection || watchSection.hidden) return;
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
    if (announceChange) announce(hideShorts ? 'Shorts hidden on the Shorts page' : 'Shorts shown on the Shorts page');
  }

  function playVideo(id, title, author, source, opts) {
    if (!VIDEO_ID.test(id || '')) return;
    const options = opts || {};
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
    openWatchView();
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
    if (!autoplayNext) clearAutoplayPending();
    else autoplayCancelledId = '';
    saveAutoplaySetting();
    updateControls();
    announce('Autoplay next ' + (autoplayNext ? 'on' : 'off'));
  }

  function cancelAutoplay() {
    const endedId = autoplayEndedId || (currentVideo && currentVideo.id) || '';
    clearAutoplayPending();
    stopKeepFullscreen();
    autoplayCancelledId = endedId;
    announce('Autoplay canceled for this video');
  }

  function jobCreatorNames(job) {
    const names = [];
    if (job && job.channel && job.channel.name) names.push(job.channel.name);
    if (job && job.channel && job.channel.id) {
      const chip = topicButtons.find((button) => button.dataset.channel === job.channel.id);
      if (chip && chip.dataset.creator) names.push(chip.dataset.creator);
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
      if (isShortVideo(item)) return;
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
      img.loading = 'lazy';
      img.alt = '';
      img.src = item.thumb || thumbUrl(item.videoId);
      img.addEventListener('error', () => {
        if (img.dataset.fallback) return;
        img.dataset.fallback = '1';
        img.src = 'https://i.ytimg.com/vi/' + item.videoId + '/mqdefault.jpg';
      });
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

  function findNextVideo() {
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
    if (!autoplayNext) return;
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
    autoplayFsMode = fullscreenForAutoplay();
    const nonce = ++autoplayNonce;
    if (autoplayText) autoplayText.textContent = 'Playing next: ' + (next.item.title || 'Untitled video');
    if (autoplayToast) autoplayToast.hidden = false;
    clearTimeout(autoplayTimer);
    autoplayTimer = setTimeout(() => {
      autoplayTimer = 0;
      if (nonce !== autoplayNonce) return;
      if (!autoplayNext || !autoplayPending) return;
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
    const job = next.job || null;
    const item = next.item;
    const id = item.videoId;
    const keepFs = autoplayFsMode;
    autoplayFsMode = '';
    autoplayPending = null;
    autoplayTimer = 0;
    if (autoplayToast) autoplayToast.hidden = true;
    if (autoplayText) autoplayText.textContent = '';
    if (job) {
      if (historyG.openJob !== job || (job.state && job.state.collapsed)) openCreatorPanel(job);
      if (typeof job.ensureIndex === 'function' && next.index >= 0) job.ensureIndex(next.index);
    }
    playVideo(id, item.title, item.author, 'autoplay', {
      origin: job ? { job: job, index: next.index } : null,
      item: item,
      noScroll: true,
      keepFocus: true
    });
    if (keepFs) startKeepFullscreen(keepFs);
    const card = job && job.block ? job.block.querySelector('.ent-result[data-video-id="' + id + '"]') : null;
    if (card && typeof card.scrollIntoView === 'function') {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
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
    img.loading = 'lazy';
    img.alt = '';
    img.src = item.thumb || 'https://i.ytimg.com/vi/' + item.videoId + '/hqdefault.jpg';
    img.addEventListener('error', () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = '1';
      img.src = 'https://i.ytimg.com/vi/' + item.videoId + '/mqdefault.jpg';
    });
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
    img.loading = 'lazy';
    img.alt = '';
    img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
    img.addEventListener('error', () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = '1';
      img.src = 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    });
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
  }

  function suggestionChipFor(name) {
    const text = String(name || '').trim();
    if (!text || text.toLowerCase() === 'youtube') return null;
    const chip = findCreatorChip(text);
    if (chip && chip.dataset.channel) {
      return { name: (chip.dataset.creator || chip.textContent || text).trim(), channelId: chip.dataset.channel, key: chip.dataset.channel };
    }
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
    const pool = topicButtons.filter((button) => {
      const name = button.dataset.creator || '';
      return button.dataset.channel && name && !/shorts/i.test(name) && !used.has(button.dataset.channel);
    });
    const want = Math.min(count || SUGGEST_CREATORS, pool.length);
    const list = [];
    if (!want) return list;
    for (let i = 0; i < want; i++) {
      const chip = pool[Math.floor(((i + 0.5) * pool.length) / want)];
      if (!chip || used.has(chip.dataset.channel)) continue;
      used.add(chip.dataset.channel);
      list.push({ name: (chip.dataset.creator || chip.textContent || '').trim(), channelId: chip.dataset.channel, key: chip.dataset.channel });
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

  function loadSuggested() {
    const plan = suggestionPlan();
    const token = ++suggestedToken;
    suggestedPlan = plan.key;
    suggestedLoaded = false;
    suggestedLoading = true;
    if (suggestedStatus) {
      suggestedStatus.hidden = false;
      suggestedStatus.textContent = 'Loading suggested videos…';
    }
    const ask = (creator) => fetchSuggestedCreator(creator)
      .then((items) => ({ creator: creator, items: items }))
      .catch(() => null);
    Promise.all(plan.creators.map(ask)).then((results) => {
      if (token !== suggestedToken) return;
      let lists = results.filter((group) => group && group.items.length);
      if (!plan.creators.length || mixSuggested(lists).length >= SUGGEST_COUNT) {
        finishSuggested(lists);
        return;
      }
      const exclude = plan.creators.concat(lists.map((group) => group.creator));
      const extra = fallbackSuggestionCreators(exclude, SUGGEST_TOPUP);
      if (!extra.length) {
        finishSuggested(lists);
        return;
      }
      Promise.all(extra.map(ask)).then((more) => {
        if (token !== suggestedToken) return;
        finishSuggested(lists.concat(more.filter((group) => group && group.items.length)));
      });
    });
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
    topicButtons.forEach((button) => {
      const id = button.dataset.channel || '';
      const name = (button.textContent || '').trim() || (button.dataset.creator || '').trim();
      if (!/^UC[A-Za-z0-9_-]{22}$/.test(id) || !name || seen.has(id)) return;
      seen.add(id);
      list.push({ id: id, name: name, order: list.length });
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
    wrap.append(showMore, more, msg);
    block.append(wrap);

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
        if (useShorts ? !isShort : isShort) continue;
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
        return 'All ' + jobs.length + ' creators finished. ' + videos + ' videos in all. ' + failed + (failed === 1 ? ' creator' : ' creators') + ' could not load all videos. Tap one to play it.';
      }
      return 'All videos from ' + jobs.length + (jobs.length === 1 ? ' creator' : ' creators') + ' loaded. ' + videos + ' videos in all. Tap one to play it.';
    }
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
  }

  function startHistory() {
    if (historyG.started || !historyG.jobs.length) return;
    historyG.started = true;
    historyG.finished = false;
    historyG.jobs.forEach((job) => {
      job.refresh();
    });
    historyUpdateStatus(true);
    const workers = Math.min(HISTORY_WORKERS, historyG.jobs.length);
    for (let i = 0; i < workers; i++) historyWorker();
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
    closeWatchViewIfOpen();
    searchState = null;
    loadingMore = false;
    setMoreMessage('');
    updateMoreButton();
    homeSection.hidden = true;
    resultsSection.hidden = false;
    if (watchLaterSection) watchLaterSection.hidden = true;
    updateHubView();
    setSidebar(isDesktopWide(), true);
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

  function showHomeView() {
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
    updateHubView();
    updateRecentVisibility();
    setSidebar(isDesktopWide(), true);
    markTopic(null);
    if (historyG.openJob && !historyG.openJob.state.collapsed && historyG.openJob.channel) markTopic(historyG.openJob.channel.name);
    input.value = '';
    if (suggestionPlan().key !== suggestedPlan) loadSuggested();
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
      if (topic === 'All') {
        if (!watchSection.hidden || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
        markTopic(null);
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
      if (button.dataset.channel) {
        const job = historyG.jobs.find((item) => item.channel.id === button.dataset.channel);
        if (job && job.block && job.block.isConnected) {
          if (!watchSection.hidden || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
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
  });
  ctlCaptions.addEventListener('click', toggleCaptions);
  ctlFullscreen.addEventListener('click', toggleFullscreen);
  if (ctlAutoplay) ctlAutoplay.addEventListener('click', toggleAutoplay);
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
  document.querySelectorAll('.ent-side-link[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = $(btn.dataset.scroll);
      if (!watchSection.hidden || (resultsSection && !resultsSection.hidden) || (watchLaterSection && !watchLaterSection.hidden)) showHomeView();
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
      if (hub.classList.contains('ent-view-home') || hub.classList.contains('ent-view-search') || hub.classList.contains('ent-view-watchlater')) setSidebar(wide, true);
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
  loadSuggested();
  startRecent();
  openFromLink();
})();
</script>
