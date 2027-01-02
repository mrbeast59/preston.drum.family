// CSGO — synthesized game audio.
// Everything is generated with WebAudio; there are no assets to download.
// Call resume() from a real user gesture before expecting sound.

const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);

export function createAudio() {
  let ctx = null;
  let master = null;
  let noise = null;
  let volume = 0.8;
  let muted = false;
  let voice = 0;
  let lastImpactAt = -1;
  let lastImpactKind = '';
  const ends = [];
  const listener = { x: 0, z: 0, yaw: 0 };
  const counts = Object.create(null);
  const recent = [];
  let played = 0;

  const AudioCtor = () => {
    if (typeof window === 'undefined') return null;
    return window.AudioContext || window.webkitAudioContext || null;
  };

  // Short event log so tests and the debug panel can see which cues fired.
  function mark(name, detail) {
    counts[name] = (counts[name] || 0) + 1;
    played++;
    recent.push({ name, detail: detail == null ? '' : String(detail), at: ctx ? +ctx.currentTime.toFixed(2) : 0 });
    if (recent.length > 30) recent.shift();
  }

  function makeNoise(context) {
    const length = Math.floor(context.sampleRate * 2);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  function ensure() {
    if (ctx) return ctx;
    const Ctor = AudioCtor();
    if (!Ctor) return null;
    try {
      ctx = new Ctor();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : volume * 0.62;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -12;
      limiter.knee.value = 24;
      limiter.ratio.value = 8;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.25;
      master.connect(limiter);
      limiter.connect(ctx.destination);
      noise = makeNoise(ctx);
    } catch (e) {
      ctx = null;
      master = null;
      noise = null;
      return null;
    }
    return ctx;
  }

  function live() {
    return ctx && ctx.state !== 'closed' ? ctx : null;
  }

  function applyVolume() {
    if (!ctx || !master) return;
    const target = muted ? 0 : volume * 0.62;
    try { master.gain.setTargetAtTime(target, ctx.currentTime, 0.03); } catch (e) { master.gain.value = target; }
  }

  // Count scheduled voices by their end time in the audio clock, so the cap
  // works even when a background tab delays onended events.
  function pruneVoices() {
    if (!ctx) return 0;
    const now = ctx.currentTime;
    for (let i = ends.length - 1; i >= 0; i--) if (ends[i] <= now) ends.splice(i, 1);
    return ends.length;
  }

  function track(source, nodes, endAt) {
    ends.push(Number.isFinite(endAt) ? endAt : (ctx ? ctx.currentTime + 0.1 : 0));
    if (ends.length > 600) pruneVoices();
    source.onended = () => {
      for (const node of nodes) {
        try { node.disconnect(); } catch (e) {}
      }
    };
  }

  function setListener(x, z, yaw) {
    listener.x = x;
    listener.z = z;
    listener.yaw = yaw;
  }

  // Stereo pan and distance gain for a world position. No position means a dry, centered cue.
  function spatialMix(opts, range, falloff) {
    if (!opts || !Number.isFinite(opts.x) || !Number.isFinite(opts.z)) return null;
    const dx = opts.x - listener.x;
    const dz = opts.z - listener.z;
    const dist = Math.hypot(dx, dz);
    if (dist >= range) return { pan: 0, gain: 0, dist };
    const right = dx * Math.cos(listener.yaw) - dz * Math.sin(listener.yaw);
    const pan = dist > 0.05 ? clamp(right / dist, -1, 1) * 0.85 : 0;
    return { pan, gain: Math.pow(1 - dist / range, falloff), dist };
  }

  // One panner per source keeps cleanup simple: disconnect it when the source ends.
  function outputFor(c, opts) {
    const base = opts.dest || master;
    const pan = Number.isFinite(opts.pan) ? clamp(opts.pan, -1, 1) : 0;
    if (Math.abs(pan) < 0.005 || typeof c.createStereoPanner !== 'function') return { dest: base, extra: null };
    const panner = c.createStereoPanner();
    panner.pan.value = pan;
    panner.connect(base);
    return { dest: panner, extra: panner };
  }

  function tone(c, opts) {
    const t0 = (opts.at || c.currentTime) + 0.001;
    const dur = Math.max(0.01, opts.dur);
    const scale = Number.isFinite(opts.gain) ? Math.max(0, opts.gain) : 1;
    const peak = Math.max(0.0002, opts.peak * scale);
    const out = outputFor(c, opts);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(Math.max(1, opts.f0), t0);
    if (opts.f1 && opts.f1 !== opts.f0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, opts.f1), t0 + dur);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(dur * 0.4, 0.012));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(out.dest);
    track(osc, out.extra ? [gain, out.extra] : [gain], t0 + dur + 0.03);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function burst(c, opts) {
    if (!noise) return;
    const t0 = (opts.at || c.currentTime) + 0.001;
    const dur = Math.max(0.01, opts.dur);
    const scale = Number.isFinite(opts.gain) ? Math.max(0, opts.gain) : 1;
    const peak = Math.max(0.0002, opts.peak * scale);
    const out = outputFor(c, opts);
    const src = c.createBufferSource();
    src.buffer = noise;
    const filter = c.createBiquadFilter();
    filter.type = opts.filter || 'lowpass';
    filter.frequency.setValueAtTime(Math.max(20, opts.f0 || 1200), t0);
    if (opts.f1) filter.frequency.exponentialRampToValueAtTime(Math.max(20, opts.f1), t0 + dur);
    filter.Q.value = opts.q == null ? 0.7 : opts.q;
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(dur * 0.25, 0.01));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out.dest);
    const bufDur = noise.duration;
    const loop = !!opts.loop || dur + 0.05 > bufDur;
    src.loop = loop;
    const offset = loop ? Math.random() * Math.max(0, bufDur - 0.5) : Math.random() * Math.max(0.01, bufDur - dur - 0.05);
    track(src, out.extra ? [filter, gain, out.extra] : [filter, gain], t0 + dur + 0.04);
    src.start(t0, offset, dur + 0.03);
  }

  function click(c, freq, dur, peak, at, extra) {
    tone(c, { type: 'square', f0: freq, dur, peak, at, ...(extra || {}) });
    burst(c, { dur: Math.min(dur, 0.02), f0: 2600, peak: peak * 0.35, at, ...(extra || {}) });
  }

  function resume() {
    const c = ensure();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
  }

  function setVolume(v) {
    volume = clamp01(v);
    applyVolume();
  }

  function setMuted(value) {
    muted = !!value;
    applyVolume();
  }

  function debugState() {
    return {
      hasContext: !!ctx,
      state: ctx ? ctx.state : 'none',
      volume: +volume.toFixed(2),
      muted,
      active: pruneVoices(),
      played,
      counts: { ...counts },
      recent: recent.slice()
    };
  }

  // Gunfire: one distinct voice per weapon class, each with a short room tail.
  function shot(kind, opts) {
    const c = live();
    if (!c || pruneVoices() > 72) return;
    const mix = spatialMix(opts, 72, 1.3);
    if (mix && mix.gain < 0.015) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const vary = (voice++ % 5) * 0.015;
    const now = c.currentTime + 0.001;
    if (kind === 'awp') {
      burst(c, { dur: 0.3, f0: 3000 + vary * 5000, f1: 170, peak: 0.82, at: now, ...fx });
      burst(c, { dur: 0.07, f0: 5200, filter: 'highpass', peak: 0.38, at: now, ...fx });
      tone(c, { type: 'sine', f0: 82, f1: 24, dur: 0.42, peak: 0.78, at: now, ...fx });
      tone(c, { type: 'triangle', f0: 190, f1: 44, dur: 0.28, peak: 0.26, at: now + 0.02, ...fx });
      burst(c, { dur: 0.62, f0: 1400, f1: 220, peak: 0.16, at: now + 0.12, ...fx });
    } else if (kind === 'sniper') {
      burst(c, { dur: 0.2, f0: 2600 + vary * 6000, f1: 240, peak: 0.64, at: now, ...fx });
      burst(c, { dur: 0.05, f0: 5200, filter: 'highpass', peak: 0.28, at: now, ...fx });
      tone(c, { type: 'sine', f0: 92, f1: 30, dur: 0.3, peak: 0.6, at: now, ...fx });
      tone(c, { type: 'triangle', f0: 170, f1: 48, dur: 0.22, peak: 0.22, at: now + 0.02, ...fx });
      burst(c, { dur: 0.46, f0: 1300, f1: 260, peak: 0.13, at: now + 0.1, ...fx });
    } else if (kind === 'shotgun') {
      burst(c, { dur: 0.2, f0: 1700 + vary * 6000, f1: 220, peak: 0.68, at: now, ...fx });
      burst(c, { dur: 0.05, f0: 4200, filter: 'highpass', peak: 0.24, at: now, ...fx });
      tone(c, { type: 'sine', f0: 78, f1: 30, dur: 0.28, peak: 0.62, at: now, ...fx });
      burst(c, { dur: 0.42, f0: 900, f1: 200, peak: 0.13, at: now + 0.08, ...fx });
    } else if (kind === 'smg') {
      burst(c, { dur: 0.055, f0: 4800 + vary * 7000, f1: 1200, peak: 0.34, at: now, ...fx });
      burst(c, { dur: 0.016, f0: 6400, filter: 'highpass', peak: 0.13, at: now, ...fx });
      tone(c, { type: 'triangle', f0: 230, f1: 95, dur: 0.07, peak: 0.24, at: now, ...fx });
      burst(c, { dur: 0.24, f0: 1100, f1: 420, peak: 0.075, at: now + 0.04, ...fx });
    } else if (kind === 'pistol') {
      burst(c, { dur: 0.075, f0: 4200 + vary * 9000, f1: 1000, peak: 0.42, at: now, ...fx });
      burst(c, { dur: 0.022, f0: 6200, filter: 'highpass', peak: 0.16, at: now, ...fx });
      tone(c, { type: 'triangle', f0: 200, f1: 75, dur: 0.09, peak: 0.3, at: now, ...fx });
      burst(c, { dur: 0.26, f0: 950, f1: 360, peak: 0.085, at: now + 0.05, ...fx });
    } else {
      // Rifle: mid crack with a low body and a longer echo tail.
      burst(c, { dur: 0.13, f0: 2400 + vary * 8000, f1: 500, peak: 0.52, at: now, ...fx });
      burst(c, { dur: 0.035, f0: 5200, filter: 'highpass', peak: 0.22, at: now, ...fx });
      tone(c, { type: 'sine', f0: 110, f1: 42, dur: 0.19, peak: 0.5, at: now, ...fx });
      burst(c, { dur: 0.4, f0: 1300, f1: 360, peak: 0.11, at: now + 0.08, ...fx });
    }
    mark('shot:' + kind);
  }

  function dryFire() {
    const c = live();
    if (!c) return;
    click(c, 1500, 0.025, 0.05);
    mark('dryFire');
  }

  function switchWeapon() {
    const c = live();
    if (!c) return;
    const t = c.currentTime;
    burst(c, { dur: 0.11, f0: 750, f1: 420, filter: 'bandpass', peak: 0.05, q: 0.9, at: t });
    click(c, 920, 0.025, 0.045, t + 0.03);
    click(c, 560, 0.03, 0.05, t + 0.11);
    mark('switchWeapon');
  }

  // Reload clicks follow the weapon's real reload time: mag out, mag in, bolt.
  function reload(duration) {
    const c = live();
    if (!c) return;
    const dur = clamp(Number(duration) || 1.8, 0.8, 4.5);
    const t = c.currentTime;
    click(c, 620, 0.03, 0.05, t);
    burst(c, { dur: 0.05, f0: 900, peak: 0.08, at: t + 0.02 });
    click(c, 460, 0.035, 0.06, t + dur * 0.28);
    tone(c, { type: 'sine', f0: 180, f1: 120, dur: 0.08, peak: 0.09, at: t + dur * 0.29 });
    click(c, 900, 0.025, 0.05, t + dur * 0.82);
    burst(c, { dur: 0.06, f0: 1400, peak: 0.05, at: t + dur * 0.83 });
    click(c, 520, 0.03, 0.055, t + dur * 0.95);
    mark('reload', dur.toFixed(2));
  }

  // Footsteps: sand (soft), wood (hollow knock), metal (clank) and stone (hard tap).
  function footstep(running, opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 26, 1.15);
    if (mix && mix.gain < 0.015) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const surface = opts && opts.surface ? opts.surface : 'sand';
    const now = c.currentTime + 0.001;
    const g = (running ? 1.45 : 0.8) * (opts && opts.quiet ? 0.28 : 1);
    if (surface === 'wood') {
      burst(c, { dur: 0.065, f0: running ? 560 : 470, filter: 'bandpass', peak: 0.12 * g, q: 1.4, at: now, ...fx });
      tone(c, { type: 'triangle', f0: running ? 190 : 165, f1: 110, dur: 0.06, peak: 0.07 * g, at: now, ...fx });
    } else if (surface === 'metal') {
      burst(c, { dur: 0.05, f0: 2300, f1: 1500, filter: 'bandpass', peak: 0.09 * g, q: 1.8, at: now, ...fx });
      tone(c, { type: 'triangle', f0: 640, f1: 480, dur: 0.1, peak: 0.05 * g, at: now, ...fx });
      burst(c, { dur: 0.045, f0: running ? 1400 : 950, filter: 'bandpass', peak: 0.065 * g, q: 1.1, at: now + 0.005, ...fx });
    } else if (surface === 'stone') {
      burst(c, { dur: 0.045, f0: running ? 1700 : 1300, filter: 'bandpass', peak: 0.12 * g, q: 1.3, at: now, ...fx });
      tone(c, { type: 'sine', f0: 120, f1: 65, dur: 0.05, peak: 0.05 * g, at: now, ...fx });
    } else {
      burst(c, { dur: 0.075, f0: running ? 950 : 680, filter: 'bandpass', peak: 0.11 * g, q: 0.85, at: now, ...fx });
      tone(c, { type: 'sine', f0: running ? 95 : 80, f1: 54, dur: 0.07, peak: 0.07 * g, at: now, ...fx });
      burst(c, { dur: 0.05, f0: 320, peak: 0.035 * g, at: now + 0.012, ...fx });
    }
    mark('footstep', surface);
  }

  function jump() {
    const c = live();
    if (!c) return;
    burst(c, { dur: 0.09, f0: 700, f1: 320, peak: 0.07 });
    mark('jump');
  }

  // Soft landing thud; strength runs 0.25 (short drop) to 1 (long fall).
  function land(strength = 1) {
    const c = live();
    if (!c) return;
    const s = clamp(Number(strength) || 1, 0.2, 1);
    burst(c, { dur: 0.09, f0: 380, f1: 150, filter: 'lowpass', peak: 0.085 * s });
    tone(c, { type: 'sine', f0: 78, f1: 44, dur: 0.1, peak: 0.075 * s });
    mark('land', s.toFixed(2));
  }

  // Bullet impacts: wall (stone chips), wood, metal ping and flesh thump.
  function impact(kind, opts) {
    const c = live();
    if (!c || pruneVoices() > 72) return;
    const mix = spatialMix(opts, 38, 1.35);
    if (mix && mix.gain < 0.02) return;
    // Shotgun pellets land in the same tick: one impact voice per surface kind is enough.
    if (lastImpactKind === kind && c.currentTime - lastImpactAt < 0.025) return;
    lastImpactKind = kind;
    lastImpactAt = c.currentTime;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    if (kind === 'flesh') {
      burst(c, { dur: 0.06, f0: 520, f1: 180, peak: 0.22, at: now, ...fx });
      tone(c, { type: 'sine', f0: 115, f1: 55, dur: 0.075, peak: 0.16, at: now, ...fx });
      mark('impact:flesh');
    } else if (kind === 'metal') {
      tone(c, { type: 'triangle', f0: 2100 + Math.random() * 600, f1: 1400, dur: 0.13, peak: 0.11, at: now, ...fx });
      tone(c, { type: 'square', f0: 3200, dur: 0.035, peak: 0.045, at: now, ...fx });
      burst(c, { dur: 0.03, f0: 4200, filter: 'highpass', peak: 0.08, at: now, ...fx });
      mark('impact:metal');
    } else if (kind === 'wood') {
      burst(c, { dur: 0.055, f0: 620, f1: 280, filter: 'bandpass', peak: 0.17, q: 1.2, at: now, ...fx });
      tone(c, { type: 'sine', f0: 175, f1: 85, dur: 0.055, peak: 0.09, at: now, ...fx });
      mark('impact:wood');
    } else {
      burst(c, { dur: 0.05, f0: 1900, f1: 750, filter: 'bandpass', peak: 0.17, q: 1.1, at: now, ...fx });
      tone(c, { type: 'sine', f0: 150, f1: 70, dur: 0.055, peak: 0.09, at: now, ...fx });
      burst(c, { dur: 0.04, f0: 2600, filter: 'highpass', peak: 0.06, at: now, ...fx });
      mark('impact:wall');
    }
  }

  // Near-miss whizz: a fast filtered hiss that passes the listener's head.
  function whizz(opts) {
    const c = live();
    if (!c || pruneVoices() > 72) return;
    const mix = spatialMix(opts, 30, 0.2);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: 0.16, f0: 2600 + Math.random() * 500, f1: 750, filter: 'bandpass', peak: 0.2, q: 2.2, at: now, ...fx });
    burst(c, { dur: 0.09, f0: 3600, f1: 1200, filter: 'bandpass', peak: 0.1, q: 2.4, at: now + 0.025, ...fx });
    mark('whizz');
  }

  function hit(headshot) {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    if (headshot) {
      tone(c, { type: 'triangle', f0: 1760, dur: 0.06, peak: 0.12, at: now });
      tone(c, { type: 'sine', f0: 2640, dur: 0.05, peak: 0.08, at: now + 0.01 });
      burst(c, { dur: 0.02, f0: 5000, filter: 'highpass', peak: 0.06, at: now });
      mark('hit:headshot');
    } else {
      tone(c, { type: 'square', f0: 880, dur: 0.035, peak: 0.06, at: now });
      burst(c, { dur: 0.015, f0: 3000, filter: 'highpass', peak: 0.04, at: now });
      mark('hit:body');
    }
  }

  function hurt() {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    tone(c, { type: 'sine', f0: 120, f1: 52, dur: 0.14, peak: 0.22, at: now });
    burst(c, { dur: 0.11, f0: 800, f1: 200, peak: 0.16, at: now });
    mark('hurt');
  }

  function kill(headshot) {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    tone(c, { type: 'triangle', f0: 620, f1: 700, dur: 0.08, peak: 0.09, at: now });
    tone(c, { type: 'triangle', f0: 930, dur: 0.09, peak: 0.07, at: now + 0.07 });
    if (headshot) {
      tone(c, { type: 'sine', f0: 2093, dur: 0.12, peak: 0.16, at: now + 0.02 });
      tone(c, { type: 'triangle', f0: 3136, dur: 0.16, peak: 0.12, at: now + 0.05 });
      mark('kill:headshot');
    } else {
      mark('kill');
    }
  }

  function pin() {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    click(c, 2200, 0.02, 0.07, now);
    tone(c, { type: 'triangle', f0: 3100, f1: 2500, dur: 0.13, peak: 0.045, at: now + 0.01 });
    mark('pin');
  }

  function bounce(opts, strength) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 30, 1.15);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const s = clamp(strength == null ? 0.6 : strength, 0.15, 1);
    const now = c.currentTime + 0.001;
    burst(c, { dur: 0.045, f0: 1250, f1: 520, filter: 'bandpass', peak: 0.16 * s, q: 1.4, at: now, ...fx });
    tone(c, { type: 'triangle', f0: 210, f1: 95, dur: 0.055, peak: 0.09 * s, at: now, ...fx });
    if (s > 0.35) tone(c, { type: 'square', f0: 1500, dur: 0.018, peak: 0.045 * s, at: now, ...fx });
    mark('bounce', s.toFixed(2));
  }

  function heExplosion(opts) {
    const c = live();
    if (!c || pruneVoices() > 72) return;
    const mix = spatialMix(opts, 90, 1.05);
    if (mix && mix.gain < 0.015) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: 1.2, f0: 1900, f1: 60, peak: 0.95, at: now, ...fx });
    burst(c, { dur: 0.35, f0: 4200, filter: 'highpass', peak: 0.42, at: now, ...fx });
    tone(c, { type: 'sine', f0: 74, f1: 24, dur: 1.25, peak: 0.82, at: now, ...fx });
    tone(c, { type: 'triangle', f0: 150, f1: 32, dur: 0.75, peak: 0.3, at: now, ...fx });
    // Short ear ring that fades; strongest near the blast.
    const near = mix ? mix.gain * clamp(1 - mix.dist / 32, 0, 1) : 1;
    if (near > 0.1) {
      tone(c, { type: 'sine', f0: 3600, f1: 3450, dur: 1.5, peak: 0.2 * near, at: now + 0.03 });
      tone(c, { type: 'sine', f0: 4020, f1: 3900, dur: 1.3, peak: 0.1 * near, at: now + 0.05 });
    }
    mark('heExplosion');
  }

  function smokeHiss(opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 40, 1.2);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: 1.35, f0: 4200, f1: 2400, filter: 'highpass', peak: 0.26, loop: true, at: now, ...fx });
    burst(c, { dur: 1.1, f0: 900, f1: 500, filter: 'bandpass', peak: 0.1, q: 0.7, loop: true, at: now + 0.05, ...fx });
    mark('smokeHiss');
  }

  function smokePop(opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 40, 1.2);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: 0.12, f0: 650, f1: 150, peak: 0.34, at: now, ...fx });
    tone(c, { type: 'sine', f0: 130, f1: 55, dur: 0.14, peak: 0.26, at: now, ...fx });
    burst(c, { dur: 0.5, f0: 3200, filter: 'highpass', peak: 0.12, at: now + 0.02, ...fx });
    mark('smokePop');
  }

  function molotovIgnite(opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 55, 1.2);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: 0.5, f0: 1800, f1: 240, peak: 0.55, at: now, ...fx });
    burst(c, { dur: 0.22, f0: 3200, filter: 'highpass', peak: 0.22, at: now, ...fx });
    tone(c, { type: 'sine', f0: 84, f1: 34, dur: 0.45, peak: 0.48, at: now, ...fx });
    mark('molotovIgnite');
  }

  function fireCrackle(opts) {
    const c = live();
    if (!c || pruneVoices() > 64) return;
    const mix = spatialMix(opts, 24, 1.3);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: rand(0.018, 0.04), f0: 2400 + Math.random() * 1600, f1: 900, filter: 'bandpass', peak: rand(0.045, 0.11), q: 1.1, at: now, ...fx });
    if (Math.random() < 0.35) burst(c, { dur: 0.05, f0: 600, f1: 200, peak: 0.06, at: now + rand(0.01, 0.05), ...fx });
    mark('fireCrackle');
  }

  function flashBang(opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 55, 1.1);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: 0.22, f0: 4200, f1: 280, peak: 0.74, at: now, ...fx });
    burst(c, { dur: 0.06, f0: 5600, filter: 'highpass', peak: 0.32, at: now, ...fx });
    tone(c, { type: 'sine', f0: 135, f1: 38, dur: 0.32, peak: 0.55, at: now, ...fx });
    mark('flashBang');
  }

  // Tinnitus ring after a flash; seconds is how long the ring fades.
  function flashRing(seconds) {
    const c = live();
    if (!c) return;
    const dur = clamp(Number(seconds) || 1.8, 0.6, 4);
    const t = c.currentTime + 0.001;
    tone(c, { type: 'sine', f0: 4300, f1: 4200, dur, peak: 0.13, at: t });
    tone(c, { type: 'sine', f0: 4520, f1: 4440, dur: dur * 0.9, peak: 0.07, at: t });
    mark('flashRing', dur.toFixed(1));
  }

  function beep(urgent, opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 45, 1.05);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    tone(c, { type: 'square', f0: urgent ? 1320 : 880, dur: urgent ? 0.05 : 0.07, peak: urgent ? 0.1 : 0.07, at: now, ...fx });
    mark('beep', urgent ? 'urgent' : 'normal');
  }

  function plant(opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 45, 1.15);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const t = c.currentTime + 0.001;
    click(c, 720, 0.03, 0.06, t, fx);
    click(c, 940, 0.03, 0.06, t + 0.14, fx);
    tone(c, { type: 'sawtooth', f0: 300, f1: 620, dur: 0.22, peak: 0.08, at: t + 0.3, ...fx });
    mark('plant');
  }

  function explode() {
    const c = live();
    if (!c || !noise) return;
    const t = c.currentTime + 0.001;
    burst(c, { dur: 1.2, f0: 1800, f1: 60, peak: 0.92, at: t });
    burst(c, { dur: 0.35, f0: 3800, filter: 'highpass', peak: 0.38, at: t });
    tone(c, { type: 'sine', f0: 72, f1: 22, dur: 1.35, peak: 0.8, at: t });
    tone(c, { type: 'triangle', f0: 140, f1: 30, dur: 0.8, peak: 0.3, at: t });
    tone(c, { type: 'sine', f0: 3300, f1: 3150, dur: 1.2, peak: 0.12, at: t + 0.05 });
    mark('explode');
  }

  function defuseTick(opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 34, 1.15);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    click(c, 420, 0.025, 0.05, c.currentTime, fx);
    mark('defuseTick');
  }

  function defused(opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 45, 1.15);
    if (mix && mix.gain < 0.02) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const t = c.currentTime + 0.001;
    tone(c, { type: 'triangle', f0: 440, dur: 0.12, peak: 0.1, at: t, ...fx });
    tone(c, { type: 'triangle', f0: 660, dur: 0.18, peak: 0.1, at: t + 0.1, ...fx });
    mark('defused');
  }

  function freezeWarning(final) {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    tone(c, { type: 'square', f0: final ? 1320 : 880, dur: 0.08, peak: 0.07, at: t });
    if (final) tone(c, { type: 'square', f0: 1760, dur: 0.12, peak: 0.07, at: t + 0.1 });
    mark('freezeWarning', final ? 'final' : 'tick');
  }

  function roundStart() {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    [220, 330, 440].forEach((f, i) => {
      tone(c, { type: 'triangle', f0: f, dur: 0.4, peak: 0.06, at: t + i * 0.05 });
    });
    mark('roundStart');
  }

  function roundWin() {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    [392, 523, 659, 784].forEach((f, i) => {
      tone(c, { type: 'triangle', f0: f, dur: 0.26, peak: 0.08, at: t + i * 0.09 });
    });
    tone(c, { type: 'sine', f0: 392, dur: 0.5, peak: 0.06, at: t });
    mark('roundWin');
  }

  function roundLose() {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    [330, 262, 196].forEach((f, i) => {
      tone(c, { type: 'triangle', f0: f, dur: 0.32, peak: 0.08, at: t + i * 0.12 });
    });
    tone(c, { type: 'sine', f0: 98, dur: 0.55, peak: 0.07, at: t + 0.1 });
    mark('roundLose');
  }

  function matchEnd(won) {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    const notes = won ? [392, 523, 659, 784, 1047] : [392, 330, 294, 220, 165];
    notes.forEach((f, i) => {
      tone(c, { type: 'triangle', f0: f, dur: won ? 0.42 : 0.5, peak: 0.1, at: t + i * 0.14 });
    });
    if (won) tone(c, { type: 'sine', f0: 1568, dur: 0.7, peak: 0.07, at: t + notes.length * 0.14 });
    mark(won ? 'matchWin' : 'matchLose');
  }

  function buy() {
    const c = live();
    if (!c) return;
    const t = c.currentTime;
    tone(c, { type: 'triangle', f0: 760, dur: 0.07, peak: 0.06, at: t });
    tone(c, { type: 'triangle', f0: 1140, dur: 0.08, peak: 0.05, at: t + 0.06 });
    mark('buy');
  }

  function uiClick() {
    const c = live();
    if (!c) return;
    click(c, 1000, 0.02, 0.04);
    mark('uiClick');
  }

  return {
    resume,
    setVolume,
    setMuted,
    setListener,
    debugState,
    shot,
    dryFire,
    reload,
    switchWeapon,
    footstep,
    jump,
    land,
    impact,
    whizz,
    hit,
    hurt,
    kill,
    pin,
    bounce,
    heExplosion,
    smokeHiss,
    smokePop,
    molotovIgnite,
    fireCrackle,
    flashBang,
    flashRing,
    beep,
    plant,
    explode,
    defuseTick,
    defused,
    freezeWarning,
    roundStart,
    roundWin,
    roundLose,
    matchEnd,
    buy,
    uiClick
  };
}
