---
layout: game
title: "DUPE - Block World"
permalink: /minecraft/
---

<style>
  html, body {
    margin: 0;
    height: 100%;
    overflow: hidden;
    background: #0b0c0c;
    overscroll-behavior: none;
  }
  .dupe-frame {
    position: fixed;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
    background: #0b0c0c;
  }
  .dupe-noscript {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 24px;
    color: #e6dfd2;
    background: #0b0c0c;
    font: 600 14px/1.6 "Segoe UI", system-ui, Arial, sans-serif;
    text-align: center;
  }
</style>

<iframe
  class="dupe-frame"
  src="{{ '/dupe-game.html' | relative_url }}"
  title="DUPE - play the block world game"
  allow="pointer-lock; fullscreen; gamepad"
  allowfullscreen
></iframe>

<noscript>
  <div class="dupe-noscript">DUPE needs JavaScript and a WebGL2 browser. Turn on JavaScript and reload the page.</div>
</noscript>
