// CSGO — synthesized game audio.
// Everything is generated with WebAudio; there are no assets to download.
// Call resume() from a real user gesture before expecting sound.

const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function createAudio() {
  let ctx = null;
  let master = null;
  let noise = null;
  let volume = 0.8;
  let muted = false;
  let voice = 0;
  let active = 0;
  const listener = { x: 0, z: 0, yaw: 0 };

  const AudioCtor = () => {
    if (typeof window === 'undefined') return null;
    return window.AudioContext || window.webkitAudioContext || null;
  };

  function makeNoise(context) {
    const length = Math.floor(context.sampleRate);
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
      master.gain.value = muted ? 0 : volume * 0.6;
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
    const target = muted ? 0 : volume * 0.6;
    try { master.gain.setTargetAtTime(target, ctx.currentTime, 0.03); } catch (e) { master.gain.value = target; }
  }

  function track(source, nodes) {
    active++;
    source.onended = () => {
      active = Math.max(0, active - 1);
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
    if (dist >= range) return { pan: 0, gain: 0 };
    const right = dx * Math.cos(listener.yaw) - dz * Math.sin(listener.yaw);
    const pan = dist > 0.05 ? clamp(right / dist, -1, 1) : 0;
    return { pan, gain: Math.pow(1 - dist / range, falloff) };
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
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
    track(osc, out.extra ? [gain, out.extra] : [gain]);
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
    const offset = Math.random() * Math.max(0, noise.duration - dur - 0.02);
    src.start(t0, offset, dur + 0.02);
    track(src, out.extra ? [filter, gain, out.extra] : [filter, gain]);
  }

  function click(c, freq, dur, peak, at) {
    tone(c, { type: 'square', f0: freq, dur, peak, at });
    burst(c, { dur: Math.min(dur, 0.02), f0: 2600, peak: peak * 0.35, at });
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

  function shot(kind, opts) {
    const c = live();
    if (!c || active > 56) return;
    const mix = spatialMix(opts, 68, 1.35);
    if (mix && mix.gain < 0.015) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const vary = (voice++ % 5) * 0.015;
    const now = c.currentTime + 0.001;
    if (kind === 'sniper') {
      burst(c, { dur: 0.24, f0: 2600 + vary * 7000, f1: 260, peak: 0.72, at: now, ...fx });
      burst(c, { dur: 0.06, f0: 5600, filter: 'highpass', peak: 0.3, at: now, ...fx });
      tone(c, { type: 'sine', f0: 86, f1: 28, dur: 0.34, peak: 0.68, at: now, ...fx });
      tone(c, { type: 'triangle', f0: 180, f1: 50, dur: 0.22, peak: 0.24, at: now + 0.02, ...fx });
    } else if (kind === 'shotgun') {
      burst(c, { dur: 0.2, f0: 1700 + vary * 6000, f1: 220, peak: 0.68, at: now, ...fx });
      burst(c, { dur: 0.05, f0: 4200, filter: 'highpass', peak: 0.24, at: now, ...fx });
      tone(c, { type: 'sine', f0: 78, f1: 30, dur: 0.28, peak: 0.62, at: now, ...fx });
    } else if (kind === 'pistol') {
      burst(c, { dur: 0.075, f0: 3800 + vary * 9000, f1: 900, peak: 0.4, at: now, ...fx });
      burst(c, { dur: 0.022, f0: 6200, filter: 'highpass', peak: 0.16, at: now, ...fx });
      tone(c, { type: 'triangle', f0: 190, f1: 70, dur: 0.1, peak: 0.32, at: now, ...fx });
    } else {
      burst(c, { dur: 0.13, f0: 2200 + vary * 8000, f1: 500, peak: 0.52, at: now, ...fx });
      burst(c, { dur: 0.035, f0: 5200, filter: 'highpass', peak: 0.22, at: now, ...fx });
      tone(c, { type: 'sine', f0: 110, f1: 42, dur: 0.19, peak: 0.5, at: now, ...fx });
    }
  }

  function dryFire() {
    const c = live();
    if (!c) return;
    click(c, 1500, 0.025, 0.05);
  }

  function empty() {
    const c = live();
    if (!c) return;
    click(c, 780, 0.03, 0.045);
  }

  function reload() {
    const c = live();
    if (!c) return;
    const t = c.currentTime;
    click(c, 620, 0.03, 0.05, t);
    burst(c, { dur: 0.05, f0: 900, peak: 0.08, at: t + 0.02 });
    click(c, 460, 0.035, 0.06, t + 0.34);
    tone(c, { type: 'sine', f0: 180, f1: 120, dur: 0.08, peak: 0.09, at: t + 0.35 });
    click(c, 900, 0.025, 0.05, t + 0.92);
    burst(c, { dur: 0.06, f0: 1400, peak: 0.05, at: t + 0.93 });
  }

  function footstep(running, opts) {
    const c = live();
    if (!c) return;
    const mix = spatialMix(opts, 26, 1.15);
    if (mix && mix.gain < 0.015) return;
    const fx = mix ? { pan: mix.pan, gain: mix.gain } : null;
    const now = c.currentTime + 0.001;
    burst(c, { dur: 0.07, f0: running ? 900 : 650, filter: 'bandpass', peak: running ? 0.12 : 0.06, q: 1.1, at: now, ...fx });
    tone(c, { type: 'sine', f0: running ? 95 : 80, f1: 55, dur: 0.07, peak: running ? 0.08 : 0.04, at: now, ...fx });
  }

  function jump() {
    const c = live();
    if (!c) return;
    burst(c, { dur: 0.09, f0: 700, f1: 320, peak: 0.07 });
  }

  function land() {
    const c = live();
    if (!c) return;
    burst(c, { dur: 0.1, f0: 500, f1: 160, peak: 0.16 });
    tone(c, { type: 'sine', f0: 85, f1: 45, dur: 0.11, peak: 0.14 });
  }

  function hit(headshot) {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    if (headshot) {
      tone(c, { type: 'triangle', f0: 1760, dur: 0.06, peak: 0.12, at: now });
      tone(c, { type: 'sine', f0: 2640, dur: 0.05, peak: 0.08, at: now + 0.01 });
      burst(c, { dur: 0.02, f0: 5000, filter: 'highpass', peak: 0.06, at: now });
    } else {
      tone(c, { type: 'square', f0: 880, dur: 0.035, peak: 0.06, at: now });
      burst(c, { dur: 0.015, f0: 3000, filter: 'highpass', peak: 0.04, at: now });
    }
  }

  function hurt() {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    tone(c, { type: 'sine', f0: 120, f1: 52, dur: 0.14, peak: 0.22, at: now });
    burst(c, { dur: 0.11, f0: 800, f1: 200, peak: 0.16, at: now });
  }

  function kill() {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    tone(c, { type: 'triangle', f0: 620, f1: 700, dur: 0.08, peak: 0.09, at: now });
    tone(c, { type: 'triangle', f0: 930, dur: 0.09, peak: 0.07, at: now + 0.07 });
  }

  function beep(urgent) {
    const c = live();
    if (!c) return;
    const now = c.currentTime + 0.001;
    tone(c, { type: 'square', f0: urgent ? 1320 : 880, dur: urgent ? 0.05 : 0.07, peak: urgent ? 0.1 : 0.07, at: now });
  }

  function plant() {
    const c = live();
    if (!c) return;
    const t = c.currentTime;
    click(c, 720, 0.03, 0.06, t);
    click(c, 940, 0.03, 0.06, t + 0.14);
    tone(c, { type: 'sawtooth', f0: 300, f1: 620, dur: 0.22, peak: 0.08, at: t + 0.3 });
  }

  function explode() {
    const c = live();
    if (!c || !noise) return;
    const t = c.currentTime + 0.001;
    burst(c, { dur: 1.15, f0: 1600, f1: 70, peak: 0.85, at: t });
    burst(c, { dur: 0.3, f0: 3400, filter: 'highpass', peak: 0.35, at: t });
    tone(c, { type: 'sine', f0: 72, f1: 26, dur: 1.25, peak: 0.7, at: t });
    tone(c, { type: 'triangle', f0: 140, f1: 34, dur: 0.7, peak: 0.24, at: t });
  }

  function defuseTick() {
    const c = live();
    if (!c) return;
    click(c, 420, 0.025, 0.05);
  }

  function defused() {
    const c = live();
    if (!c) return;
    const t = c.currentTime;
    tone(c, { type: 'triangle', f0: 440, dur: 0.12, peak: 0.1, at: t });
    tone(c, { type: 'triangle', f0: 660, dur: 0.18, peak: 0.1, at: t + 0.1 });
  }

  function roundStart() {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    [220, 330, 440].forEach((f, i) => {
      tone(c, { type: 'triangle', f0: f, dur: 0.4, peak: 0.06, at: t + i * 0.05 });
    });
  }

  function roundWin() {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    [392, 523, 659, 784].forEach((f, i) => {
      tone(c, { type: 'triangle', f0: f, dur: 0.26, peak: 0.08, at: t + i * 0.09 });
    });
  }

  function roundLose() {
    const c = live();
    if (!c) return;
    const t = c.currentTime + 0.001;
    [330, 262, 196].forEach((f, i) => {
      tone(c, { type: 'triangle', f0: f, dur: 0.32, peak: 0.08, at: t + i * 0.12 });
    });
  }

  function buy() {
    const c = live();
    if (!c) return;
    const t = c.currentTime;
    tone(c, { type: 'triangle', f0: 760, dur: 0.07, peak: 0.06, at: t });
    tone(c, { type: 'triangle', f0: 1140, dur: 0.08, peak: 0.05, at: t + 0.06 });
  }

  function uiClick() {
    const c = live();
    if (!c) return;
    click(c, 1000, 0.02, 0.04);
  }

  return {
    resume,
    setVolume,
    setMuted,
    setListener,
    shot,
    dryFire,
    reload,
    footstep,
    jump,
    land,
    hit,
    hurt,
    kill,
    beep,
    plant,
    explode,
    defuseTick,
    defused,
    roundStart,
    roundWin,
    roundLose,
    buy,
    uiClick,
    empty
  };
}
