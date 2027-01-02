// CSGO - Dust Protocol map, collision, ray tests and bot navigation.
// Dependency-free ES module: Three.js is passed in by the caller.


const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Axis-aligned ray test. Returns the entry distance or Infinity. */
function rayBox(ox, oy, oz, dx, dy, dz, maxDist, box) {
  let tmin = 0;
  let tmax = maxDist;
  const axes = [
    [ox, dx, box.minX, box.maxX],
    [oy, dy, box.minY, box.maxY],
    [oz, dz, box.minZ, box.maxZ]
  ];
  for (let i = 0; i < 3; i++) {
    const o = axes[i][0];
    const d = axes[i][1];
    const lo = axes[i][2];
    const hi = axes[i][3];
    if (Math.abs(d) < 1e-8) {
      if (o < lo || o > hi) return Infinity;
      continue;
    }
    let t1 = (lo - o) / d;
    let t2 = (hi - o) / d;
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
    if (t1 > tmin) tmin = t1;
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return Infinity;
  }
  return tmin;
}

function makeTexture(THREE, size, paint, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) paint(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeBumpTexture(THREE, size, paint, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) paint(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function seeded(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Shared block layout so the colour and bump maps line up.
// Six courses of hand-cut sandstone per tile: with a 3.0 m tile each block is
// about 0.5 m tall and 0.45-1.0 m wide, the real Dust 2 wall scale.
function stoneBlocks() {
  const rnd = seeded(20261218);
  const rows = 6;
  const blocks = [];
  const bh = 1 / rows;
  for (let row = 0; row < rows; row++) {
    let x = -rnd() * 0.45;
    const rowBlocks = [];
    while (x < 1) {
      const w = 0.15 + rnd() * 0.21;
      rowBlocks.push({ row, x, w, bh, tone: rnd(), warm: rnd() });
      x += w;
    }
    // Stretch the last block so every row tiles evenly across the seam.
    const last = rowBlocks[rowBlocks.length - 1];
    if (last) last.w = Math.max(0.07, 1 - last.x);
    blocks.push(...rowBlocks);
  }
  return { rows, blocks };
}

function sandTexture(THREE) {
  return makeTexture(THREE, 512, (ctx, s) => {
    ctx.fillStyle = '#c9aa7a';
    ctx.fillRect(0, 0, s, s);
    // Broad dunes of light and shade.
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      const r = 40 + Math.random() * 90;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const light = Math.random() > 0.5;
      g.addColorStop(0, light ? 'rgba(246,226,188,.16)' : 'rgba(116,88,52,.12)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // Wind ripples.
    for (let i = 0; i < 70; i++) {
      const y0 = Math.random() * s;
      const amp = 3 + Math.random() * 7;
      const wave = 30 + Math.random() * 50;
      ctx.strokeStyle = Math.random() > 0.45 ? `rgba(255,235,198,${0.05 + Math.random() * 0.08})` : `rgba(104,80,48,${0.05 + Math.random() * 0.08})`;
      ctx.lineWidth = 1 + Math.random() * 1.6;
      ctx.beginPath();
      for (let x = 0; x <= s; x += 12) {
        const y = y0 + Math.sin((x / wave) * Math.PI * 2 + i) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // Grain and small stones.
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      const r = Math.random() * 1.5 + 0.3;
      const shade = 0.04 + Math.random() * 0.1;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(96,74,44,${shade})` : `rgba(255,240,206,${shade * 0.9})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      const r = 0.8 + Math.random() * 1.8;
      ctx.fillStyle = `rgba(120,98,68,${0.25 + Math.random() * 0.25})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,244,220,.22)';
      ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.45, 0, Math.PI * 2); ctx.fill();
    }
  }, 28, 30);
}

function sandBumpTexture(THREE) {
  return makeBumpTexture(THREE, 256, (ctx, s) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 46; i++) {
      const y0 = Math.random() * s;
      const amp = 2 + Math.random() * 4;
      ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? '210,210,210' : '70,70,70'},.35)`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      for (let x = 0; x <= s; x += 8) {
        const y = y0 + Math.sin((x / 34) * Math.PI * 2 + i) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 2400; i++) {
      const v = 100 + Math.random() * 90 | 0;
      ctx.fillStyle = `rgba(${v},${v},${v},.5)`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
  }, 28, 30);
}

// Warm Dust 2 sandstone: pale cut blocks with lime mortar joints, lit bevels,
// chipped corners, faded plaster skins, sand grain and hairline cracks.
// The pattern wraps on both axes so the 3 m wall tile never shows a seam.
function brickTexture(THREE) {
  const layout = stoneBlocks();
  return makeTexture(THREE, 512, (ctx, s) => {
    const rnd = seeded(77012);
    // Recessed lime mortar behind the blocks.
    ctx.fillStyle = '#a8895d';
    ctx.fillRect(0, 0, s, s);
    // Course the blocks, each shifted left and right so edge blocks wrap.
    for (const b of layout.blocks) {
      const w = b.w * s, h = b.bh * s, y = b.row * b.bh * s, x = b.x * s;
      const r = Math.round(214 + (b.tone - 0.5) * 30 + (b.warm - 0.5) * 12);
      const g = Math.round(187 + (b.tone - 0.5) * 28 + (b.warm - 0.5) * 5);
      const bl = Math.round(145 + (b.tone - 0.5) * 26 - (b.warm - 0.5) * 10);
      for (const ox of [0, s, -s]) {
        const bx = x + ox;
        if (bx > s || bx + w < 0) continue;
        ctx.fillStyle = `rgb(${r},${g},${bl})`;
        ctx.fillRect(bx + 1.5, y + 1.5, w - 3, h - 3);
        // Sunlit top and left bevel, shaded bottom and right bevel.
        ctx.fillStyle = 'rgba(255,248,228,.42)';
        ctx.fillRect(bx + 2, y + 2, w - 4, 2.6);
        ctx.fillRect(bx + 2, y + 2, 2.6, h - 4);
        ctx.fillStyle = 'rgba(72,50,26,.38)';
        ctx.fillRect(bx + 2, y + h - 4.6, w - 4, 2.6);
        ctx.fillRect(bx + w - 4.6, y + 2, 2.6, h - 4);
        // Soft top-to-bottom modelling inside the block.
        const grad = ctx.createLinearGradient(0, y, 0, y + h);
        grad.addColorStop(0, 'rgba(255,246,224,.15)');
        grad.addColorStop(0.45, 'rgba(255,246,224,0)');
        grad.addColorStop(0.72, 'rgba(70,46,22,0)');
        grad.addColorStop(1, 'rgba(70,46,22,.15)');
        ctx.fillStyle = grad;
        ctx.fillRect(bx + 3, y + 3, w - 6, h - 6);
      }
    }
    // Faded plaster skins left on a few blocks.
    for (let i = 0; i < 8; i++) {
      const b = layout.blocks[Math.floor(rnd() * layout.blocks.length)];
      const w = b.w * s - 9;
      if (w < 26) continue;
      const x = b.x * s + 4.5, y = b.row * b.bh * s + 4.5, h = b.bh * s - 9;
      ctx.fillStyle = `rgba(238,218,182,${(0.28 + rnd() * 0.22).toFixed(3)})`;
      ctx.fillRect(x, y, w * (0.55 + rnd() * 0.45), h * (0.5 + rnd() * 0.34));
    }
    // Chipped corners showing the darker stone behind the face.
    for (let i = 0; i < 36; i++) {
      const b = layout.blocks[Math.floor(rnd() * layout.blocks.length)];
      const x = (b.x + (rnd() > 0.5 ? 0 : b.w)) * s;
      const y = (b.row + (rnd() > 0.5 ? 0 : 1)) * b.bh * s;
      const cw = 3 + rnd() * 8, ch = 3 + rnd() * 6;
      ctx.fillStyle = `rgba(112,82,48,${(0.32 + rnd() * 0.25).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(x + (rnd() - 0.5) * cw, y + (rnd() - 0.5) * ch);
      ctx.lineTo(x + cw * (rnd() - 0.3), y + ch * rnd() * 0.6);
      ctx.lineTo(x + cw * rnd() * 0.5, y + ch * (0.6 + rnd() * 0.4));
      ctx.closePath();
      ctx.fill();
    }
    // Low-contrast sun-bleach and grime drift so walls still feel weathered.
    for (let i = 0; i < 16; i++) {
      const x = rnd() * s, y = rnd() * s, r = 50 + rnd() * 90;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rnd() > 0.5 ? `rgba(255,242,212,${(0.05 + rnd() * 0.05).toFixed(3)})` : `rgba(118,86,48,${(0.035 + rnd() * 0.045).toFixed(3)})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // Sand grain speckle.
    for (let i = 0; i < 6500; i++) {
      const a = 0.04 + rnd() * 0.09;
      ctx.fillStyle = rnd() > 0.5 ? `rgba(255,246,220,${a})` : `rgba(84,58,32,${a})`;
      ctx.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 1.8, 1 + rnd() * 1.8);
    }
    // Weather streaks running down from joints.
    for (let i = 0; i < 22; i++) {
      const x = rnd() * s, y = rnd() * s, h = 30 + rnd() * 110;
      const grad = ctx.createLinearGradient(0, y, 0, y + h);
      grad.addColorStop(0, `rgba(94,66,36,${(0.06 + rnd() * 0.08).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(94,66,36,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, 2 + rnd() * 10, h);
    }
    // Hairline cracks.
    ctx.lineCap = 'round';
    for (let i = 0; i < 11; i++) {
      let x = rnd() * s, y = rnd() * s;
      ctx.strokeStyle = `rgba(68,46,24,${(0.2 + rnd() * 0.18).toFixed(3)})`;
      ctx.lineWidth = 0.9 + rnd() * 0.9;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 5; k++) {
        x += (rnd() - 0.5) * 24;
        y += 7 + rnd() * 20;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }, 1, 1);
}

function brickBumpTexture(THREE) {
  const layout = stoneBlocks();
  return makeBumpTexture(THREE, 512, (ctx, s) => {
    const rnd = seeded(55109);
    // Deep mortar joints, raised block faces, rough grain on top.
    ctx.fillStyle = '#4a4a4a';
    ctx.fillRect(0, 0, s, s);
    for (const b of layout.blocks) {
      const w = b.w * s, h = b.bh * s, y = b.row * b.bh * s, x = b.x * s;
      const v = 142 + Math.round(b.tone * 46);
      for (const ox of [0, s, -s]) {
        const bx = x + ox;
        if (bx > s || bx + w < 0) continue;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(bx + 2, y + 2, w - 4, h - 4);
        ctx.fillStyle = 'rgba(255,255,255,.3)';
        ctx.fillRect(bx + 2, y + 2, w - 4, 2.4);
        ctx.fillRect(bx + 2, y + 2, 2.4, h - 4);
        ctx.fillStyle = 'rgba(0,0,0,.32)';
        ctx.fillRect(bx + 2, y + h - 4.4, w - 4, 2.4);
        ctx.fillRect(bx + w - 4.4, y + 2, 2.4, h - 4);
      }
    }
    for (let i = 0; i < 1800; i++) {
      const v = 104 + rnd() * 96 | 0;
      ctx.fillStyle = `rgba(${v},${v},${v},.3)`;
      const r = 1 + rnd() * 5;
      ctx.beginPath(); ctx.arc(rnd() * s, rnd() * s, r, 0, Math.PI * 2); ctx.fill();
    }
  }, 1, 1);
}

function woodTexture(THREE) {
  return makeTexture(THREE, 256, (ctx, s) => {
    ctx.fillStyle = '#6f4c28';
    ctx.fillRect(0, 0, s, s);
    // Planks.
    const planks = 4;
    const pw = s / planks;
    for (let i = 0; i < planks; i++) {
      const shade = 0.04 + Math.random() * 0.08;
      ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '255,220,170' : '40,24,10'},${shade})`;
      ctx.fillRect(i * pw + 2, 12, pw - 4, s - 24);
      ctx.fillStyle = 'rgba(38, 24, 12, .35)';
      ctx.fillRect(i * pw, 12, 2, s - 24);
      for (let k = 0; k < 14; k++) {
        ctx.strokeStyle = `rgba(52,32,14,${0.06 + Math.random() * 0.1})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const x = i * pw + 6 + Math.random() * (pw - 12);
        ctx.moveTo(x, 14);
        ctx.bezierCurveTo(x + 4, s * 0.35, x - 3, s * 0.65, x + 2, s - 14);
        ctx.stroke();
      }
    }
    // Frame and diagonal brace.
    ctx.strokeStyle = '#a9783f';
    ctx.lineWidth = 20;
    ctx.strokeRect(10, 10, s - 20, s - 20);
    ctx.strokeStyle = 'rgba(64,42,20,.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, s - 40, s - 40);
    ctx.strokeStyle = 'rgba(206,160,104,.55)';
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(28, s - 28); ctx.lineTo(s - 28, 28); ctx.stroke();
    ctx.strokeStyle = 'rgba(64,42,20,.35)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(28, s - 22); ctx.lineTo(s - 22, 28); ctx.stroke();
    // Metal corner brackets.
    ctx.fillStyle = '#3b3a36';
    for (const [cx, cy] of [[12, 12], [s - 12, 12], [12, s - 12], [s - 12, s - 12]]) {
      ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#8a8780';
    for (const [cx, cy] of [[12, 12], [s - 12, 12], [12, s - 12], [s - 12, s - 12]]) {
      ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
    }
  }, 1, 1);
}

// Dust 2 wooden crate: planks, dark steel edge straps, diagonal brace, stencil.
function crateTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rnd = seeded(9123);
    ctx.fillStyle = '#6f4a24';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5; i++) {
      const y = 10 + i * 47.5;
      const tone = 96 + Math.round(rnd() * 32);
      ctx.fillStyle = `rgb(${tone + 38},${tone - 4},${tone - 52})`;
      ctx.fillRect(12, y, 232, 43);
      for (let k = 0; k < 8; k++) {
        ctx.strokeStyle = `rgba(48,28,10,${0.08 + rnd() * 0.13})`;
        ctx.lineWidth = 1;
        const yy = y + 5 + rnd() * 32;
        ctx.beginPath();
        ctx.moveTo(14, yy);
        ctx.bezierCurveTo(90, yy + (rnd() - 0.5) * 4, 170, yy + (rnd() - 0.5) * 4, 242, yy);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(36, 22, 8, .5)';
      ctx.fillRect(12, y + 43, 232, 3);
    }
    ctx.strokeStyle = 'rgba(86, 60, 30, .9)';
    ctx.lineWidth = 16;
    ctx.beginPath(); ctx.moveTo(22, 234); ctx.lineTo(234, 22); ctx.stroke();
    ctx.strokeStyle = 'rgba(218,176,116,.34)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(22, 226); ctx.lineTo(226, 22); ctx.stroke();
    // Dark iron edge banding.
    ctx.strokeStyle = '#4b463d';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, 242, 242);
    ctx.strokeStyle = '#292620';
    ctx.lineWidth = 3;
    ctx.strokeRect(15, 15, 226, 226);
    ctx.fillStyle = '#948e80';
    for (const [x, y] of [[16, 16], [240, 16], [16, 240], [240, 240]]) {
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(-0.08);
    ctx.fillStyle = 'rgba(232,222,198,.5)';
    ctx.font = '900 32px "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('D2', 0, 0);
    ctx.restore();
    // Sand dust settles at the base.
    const dust = ctx.createLinearGradient(0, 168, 0, 256);
    dust.addColorStop(0, 'rgba(198,166,118,0)');
    dust.addColorStop(1, 'rgba(198,166,118,.36)');
    ctx.fillStyle = dust;
    ctx.fillRect(0, 168, 256, 88);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Worn square clay / stone paving around sites and spawns.
function tileTexture(THREE) {
  return makeTexture(THREE, 256, (ctx, s) => {
    const rnd = seeded(4411);
    ctx.fillStyle = '#96754e';
    ctx.fillRect(0, 0, s, s);
    const n = 4, t = s / n;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const base = 166 + Math.round(rnd() * 28);
        ctx.fillStyle = `rgb(${base + 16},${base - 24},${base - 64})`;
        ctx.fillRect(c * t + 3, r * t + 3, t - 6, t - 6);
        const g = ctx.createLinearGradient(c * t, r * t, c * t + t, r * t + t);
        g.addColorStop(0, 'rgba(255,240,206,.18)');
        g.addColorStop(1, 'rgba(66,42,20,.22)');
        ctx.fillStyle = g;
        ctx.fillRect(c * t + 3, r * t + 3, t - 6, t - 6);
        if (rnd() > 0.58) {
          ctx.fillStyle = 'rgba(216,186,134,.3)';
          ctx.beginPath();
          ctx.ellipse(c * t + t * rnd(), r * t + t * rnd(), t * 0.32, t * 0.22, rnd() * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = `rgba(218,188,136,${0.04 + rnd() * 0.12})`;
      ctx.fillRect(rnd() * s, rnd() * s, 2 + rnd() * 4, 2 + rnd() * 4);
    }
  }, 1, 1);
}

function pavingAlphaTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 20, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.62, 'rgba(255,255,255,.92)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// Blue painted CT roofing: weathered corrugated paint, sun bleach and rust.
function blueRoofTexture(THREE) {
  return makeTexture(THREE, 256, (ctx, s) => {
    const rnd = seeded(7331);
    ctx.fillStyle = '#2e6da6';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 8; i++) {
      const x = i * 32;
      ctx.fillStyle = i % 2 ? 'rgba(214,238,255,.15)' : 'rgba(8,26,48,.22)';
      ctx.fillRect(x, 0, 16, s);
      ctx.fillStyle = 'rgba(8,20,34,.45)';
      ctx.fillRect(x, 0, 2, s);
    }
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = rnd() > 0.45 ? `rgba(214,236,252,${0.05 + rnd() * 0.12})` : `rgba(110,64,32,${0.05 + rnd() * 0.12})`;
      ctx.beginPath();
      ctx.ellipse(rnd() * s, rnd() * s, 10 + rnd() * 38, 6 + rnd() * 18, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = 'rgba(120,74,40,.18)';
      ctx.fillRect(rnd() * s, rnd() * 150, 3 + rnd() * 8, 40 + rnd() * 110);
    }
  }, 1, 1);
}

// Distant town houses: sand plaster with shuttered windows and sills, tiled
// two by two so a 9 x 20 m landmark reads as a four-storey block.
function townFacadeTexture(THREE) {
  return makeTexture(THREE, 256, (ctx, s) => {
    const rnd = seeded(9173);
    ctx.fillStyle = '#d9c29c';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = rnd() > 0.5 ? `rgba(255,244,220,${0.04 + rnd() * 0.1})` : `rgba(120,92,58,${0.04 + rnd() * 0.1})`;
      ctx.beginPath();
      ctx.ellipse(rnd() * s, rnd() * s, 10 + rnd() * 34, 8 + rnd() * 22, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Floor bands and faint plaster cracks.
    for (let r = 0; r < 2; r++) {
      ctx.fillStyle = 'rgba(122,96,62,.16)';
      ctx.fillRect(0, r * 128 + 6, s, 5);
      ctx.fillStyle = 'rgba(120,90,58,.14)';
      ctx.fillRect(0, r * 128 + 118, s, 6);
    }
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = 'rgba(108,84,54,.25)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      let x = rnd() * s, y = rnd() * s;
      ctx.moveTo(x, y);
      for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 20; y += 8 + rnd() * 14; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    const shutterCols = ['#3e6667', '#3b5c7c', '#6b4a2d', '#5d6a52'];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const wx = c * 128 + 34, wy = r * 128 + 32, ww = 60, wh = 68;
        // Recess shadow, then the dark room.
        ctx.fillStyle = 'rgba(70,52,32,.5)';
        ctx.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
        const g = ctx.createLinearGradient(0, wy, 0, wy + wh);
        g.addColorStop(0, '#3a2f24');
        g.addColorStop(1, '#15110d');
        ctx.fillStyle = g;
        ctx.fillRect(wx, wy, ww, wh);
        // Wooden shutters: both open, or one closed in sun-faded paint.
        const col = shutterCols[Math.floor(rnd() * shutterCols.length)];
        const closed = rnd() < 0.3;
        ctx.fillStyle = col;
        if (closed) {
          ctx.fillRect(wx, wy, ww, wh);
          ctx.fillStyle = 'rgba(0,0,0,.28)';
          ctx.fillRect(wx + ww / 2 - 1, wy, 2, wh);
        } else {
          ctx.fillRect(wx - 16, wy, 15, wh);
          ctx.fillRect(wx + ww + 1, wy, 15, wh);
          ctx.fillStyle = 'rgba(0,0,0,.22)';
          for (let k = 1; k < 6; k++) {
            ctx.fillRect(wx - 16, wy + k * 11, 15, 2);
            ctx.fillRect(wx + ww + 1, wy + k * 11, 15, 2);
          }
        }
        // Sill: lit top face and dark underside.
        ctx.fillStyle = 'rgba(246,228,196,.85)';
        ctx.fillRect(wx - 8, wy + wh + 4, ww + 16, 5);
        ctx.fillStyle = 'rgba(84,60,36,.5)';
        ctx.fillRect(wx - 8, wy + wh + 9, ww + 16, 4);
        // Dusty awning on some windows.
        if (rnd() < 0.45) {
          ctx.fillStyle = rnd() < 0.5 ? '#c4a253' : '#9c6a48';
          ctx.fillRect(wx - 12, wy - 16, ww + 24, 12);
          ctx.fillStyle = 'rgba(40,26,14,.35)';
          ctx.fillRect(wx - 12, wy - 5, ww + 24, 4);
        }
      }
    }
    // Grime streaks down from the top edge.
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = `rgba(110,84,52,${0.08 + rnd() * 0.1})`;
      ctx.fillRect(rnd() * s, 0, 3 + rnd() * 9, 24 + rnd() * 70);
    }
  }, 2, 2);
}

function barrelTexture(THREE, base, band) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rnd = seeded(base.length * 131 + 7);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 128, 128);
    // Ribs and rim bands.
    for (const y of [8, 38, 90, 120]) {
      ctx.fillStyle = 'rgba(12,12,12,.42)';
      ctx.fillRect(0, y, 128, 4);
      ctx.fillStyle = 'rgba(255,240,220,.12)'; ctx.fillRect(0, y + 4, 128, 2);
    }
    ctx.fillStyle = band;
    ctx.fillRect(0, 54, 128, 26);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fillRect(0, 54, 128, 2); ctx.fillRect(0, 78, 128, 2);
    // Rust and scraped paint.
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = rnd() > 0.4 ? `rgba(86,44,22,${0.12 + rnd() * 0.25})` : `rgba(236,214,178,${0.05 + rnd() * 0.12})`;
      ctx.beginPath();
      ctx.ellipse(rnd() * 128, rnd() * 128, 3 + rnd() * 14, 2 + rnd() * 8, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Faded hazard mark.
    ctx.fillStyle = 'rgba(240,228,196,.42)';
    ctx.font = '900 15px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('D2', 64, 70);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function siteTexture(THREE, letter) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(240,160,60,.55)';
    ctx.lineWidth = 10;
    ctx.setLineDash([34, 22]);
    ctx.strokeRect(24, 24, 464, 464);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(240,160,60,.1)';
    ctx.fillRect(24, 24, 464, 464);
    ctx.fillStyle = 'rgba(240,160,60,.82)';
    ctx.font = '900 300px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 256, 236);
    ctx.font = '700 42px "Segoe UI", Arial, sans-serif';
    ctx.letterSpacing = '10px';
    ctx.fillText('BOMB SITE', 256, 420);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function glowTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,250,235,1)');
    g.addColorStop(0.18, 'rgba(255,236,190,0.85)');
    g.addColorStop(0.5, 'rgba(255,210,140,0.22)');
    g.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function blobShadowTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, 'rgba(0,0,0,0.62)');
    g.addColorStop(0.45, 'rgba(0,0,0,0.36)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function bannerTexture(THREE, base, trim) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 128, 256);
    const g = ctx.createLinearGradient(0, 0, 128, 256);
    g.addColorStop(0, 'rgba(255,255,255,.14)');
    g.addColorStop(1, 'rgba(0,0,0,.28)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 256);
    ctx.strokeStyle = trim;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 112, 240);
    ctx.fillStyle = trim;
    ctx.beginPath(); ctx.moveTo(64, 58); ctx.lineTo(100, 112); ctx.lineTo(64, 166); ctx.lineTo(28, 112); ctx.closePath(); ctx.fill();
    ctx.fillStyle = base;
    ctx.beginPath(); ctx.moveTo(64, 82); ctx.lineTo(84, 112); ctx.lineTo(64, 142); ctx.lineTo(44, 112); ctx.closePath(); ctx.fill();
    ctx.fillRect(30, 190, 68, 6);
    ctx.fillRect(30, 204, 68, 6);
    ctx.fillStyle = 'rgba(0,0,0,.24)';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(18 + i * 22, 256);
      ctx.lineTo(29 + i * 22, 236);
      ctx.lineTo(40 + i * 22, 256);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function signTexture(THREE, text) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1d2b33';
    ctx.fillRect(0, 0, 256, 128);
    const g = ctx.createLinearGradient(0, 0, 256, 128);
    g.addColorStop(0, 'rgba(255,255,255,.12)');
    g.addColorStop(1, 'rgba(0,0,0,.22)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#d9b26a';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 240, 112);
    ctx.fillStyle = '#f2e3c2';
    ctx.font = `800 ${text.length > 5 ? 42 : 58}px "Segoe UI", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 68);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function awningTexture(THREE, a, b) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? a : b;
      ctx.fillRect(i * 16, 0, 16, 128);
    }
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, 'rgba(255,255,255,.16)');
    g.addColorStop(1, 'rgba(0,0,0,.24)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function skyDome(THREE) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(320, 36, 18),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x2c6ab6) },
        mid: { value: new THREE.Color(0xa6cae8) },
        bottom: { value: new THREE.Color(0xf2d9b3) },
        sunDir: { value: new THREE.Vector3(0.485, 0.545, -0.687).normalize() },
        time: { value: 0 },
        clouds: { value: 1 }
      },
      vertexShader: 'varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `
        varying vec3 vPos;
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 bottom;
        uniform vec3 sunDir;
        uniform float time;
        uniform float clouds;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 3; i++) { v += a * noise(p); p = p * 2.07 + vec2(13.7, 7.3); a *= 0.5; }
          return v;
        }
        void main() {
          vec3 dir = normalize(vPos);
          float h = dir.y;
          // Deep blue zenith fading to a warm pale desert horizon.
          vec3 c = mix(bottom, mid, smoothstep(-0.05, 0.2, h));
          c = mix(c, top, smoothstep(0.1, 0.72, h));
          float sd = max(dot(dir, sunDir), 0.0);
          // Warm haze, a broad corona and a bright soft sun disc.
          c += vec3(1.0, 0.72, 0.42) * pow(sd, 4.0) * 0.17;
          c += vec3(1.0, 0.84, 0.58) * pow(sd, 40.0) * 0.28;
          c += vec3(1.0, 0.92, 0.76) * pow(sd, 700.0) * 0.55;
          c = mix(c, vec3(1.0, 0.975, 0.88), smoothstep(0.99955, 0.99986, sd) * 0.94);
          if (h > 0.0 && clouds > 0.0) {
            // CS:GO style cumulus: broad bright banks near the horizon with
            // grey-blue shaded undersides and detail on top.
            vec2 uv = dir.xz / (h + 0.16) * 0.34 + vec2(time * 0.004, time * 0.0015);
            float n = fbm(uv) * 0.74;
            if (clouds > 0.5) n += fbm(uv * 2.3 + 4.7) * 0.26; else n += 0.12;
            float dens = n + (noise(uv * 5.1) - 0.5) * 0.07;
            float cloud = smoothstep(0.22, 0.44, dens);
            float cover = smoothstep(0.008, 0.1, h) * (1.0 - smoothstep(0.6, 0.97, h) * 0.5);
            float lit = smoothstep(0.52, 0.86, dens + (noise(uv * 1.7 + 2.3) - 0.5) * 0.25);
            vec3 cloudCol = mix(vec3(0.76, 0.81, 0.89), vec3(1.0, 0.99, 0.95), lit);
            cloudCol = mix(cloudCol, vec3(1.0, 0.86, 0.66), pow(sd, 8.0) * 0.35);
            c = mix(c, cloudCol, cloud * cover * 0.88);
          }
          gl_FragColor = vec4(c, 1.0);
        }
      `
    })
  );
  mesh.name = 'sky';
  return mesh;
}


export function createWorld(THREE) {
  const group = new THREE.Group();
  group.name = 'dust-map';

  // --- Real Dust 2 layout -----------------------------------------------------
  // Walkable mask traced from the official Valve de_dust2 radar at CELL = 0.5 m
  // and aligned to the real map bounds (x -55.70..45.30 m, z -78.77..29.73 m).
  // The footprint is 202 x 217 cells = 101.0 x 108.5 m, or 3,976 x 4,272 Hammer
  // units: the real de_dust2 playable size. Long A, A Short, Mid, Upper and
  // Lower Tunnels, B site, CT spawn and T spawn sit at their real positions.
  const MAP_ROWS = [
    '###.............###################################################################################################################################################.............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###.............##################################################################################################################################################..............................##########',
    '###...............................################################################################################################################################..............................##########',
    '###.................................##############################################################################################################################..............................##########',
    '###...................................############################################################################################################################..............................##########',
    '###.....................................##########################################################################################################################..............................##########',
    '###......................................#########################################################################################################################..............................##########',
    '###........................................#################################################################################.....................................................................#########',
    '###........................................################################################################################.......................................................................########',
    '###........................................################################################################################.......................................................................########',
    '###........................................################################################################################.......................................................................########',
    '###.......................................................###################################################################.....................................................................########',
    '###.......................................................###################################################################.....................................................................########',
    '###.......................................................###################################################################.....................................................................########',
    '###.......................................................###################################################################.....................................................................########',
    '###.......................................................###################################################################.....................................................................########',
    '###........................................##.............###################################################################.....................................................................########',
    '###........................................##.............###################################################################.....................................................................########',
    '###.........................................#..................................................##############################.....................................................................########',
    '###............................................................................................##################...........#.....................................................................########',
    '###............................................................................................##################.................................................................................########',
    '###............................................................................................##################.................................................................................########',
    '###............................................................................................##################.................................................................................########',
    '###............................................................................................##################.................................................................................########',
    '###........................................##..................................................##################.................................................................................########',
    '#..........................................##..................................................##################.................................................................................########',
    '...........................................##..................................................##################.................................................................................########',
    '...........................................##..................................................##################.................................................................................########',
    '............................................#..................................................#################..................................................................................########',
    '...........................................##..................................................################...................................................................................########',
    '...........................................##..................................................###############....................................................................................########',
    '...........................................##..................................................##############.....................................................................................########',
    '...................................................................................................................................................................................................#######',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '..........................................................................................................................................................................................................',
    '............................................#..............................................................................##.............................................................................',
    '..........................................######...........########.......#######..........................................##.............................................................................',
    '..........................................######..........#########......########..........................................##.............................................................................',
    '..........................................#######################################..................................##########............###################..............................................',
    '..........................................#######################################................................############............####################################.............................',
    '..........................................#######################################...............................#############............#####################################............................',
    '..........................................#######################################..............##############################............#####################################............................',
    '..........................................#######################################..............##############################............#####################################............................',
    '..........................................#######################################..............##############################............#####################################............................',
    '..........................................#######################################..............############################..............#####################################............................',
    '.........................................########################################..............############################..............#####################################............................',
    '........................................#########################################..............############################..............#####################################............................',
    '........................................#########################################..............############################..............#####################################............................',
    '.......................................##########################################..............############################..............#####################################.........................###',
    '......................................###########################################..............############################..............#####################################.........................###',
    '#..............########..............############################################.................#########################..............####################################..........................###',
    '#######.......#########.............#############################################.................#########################..............####################################.......................######',
    '#######.......#########............##############################################.................#########################..............####################################......................#######',
    '#######.......#########...........###############################################.................#########################..............####################################......................#######',
    '#######.......#########..........################################################..............#############################.............####################################.....................########',
    '#######.......#########.........#################################################..............############################..............####################################.....................########',
    '#######.......#########.........#################################################..............############################..............####################################....................#########',
    '#######.......#########.........#################################################..............############################..............####################################....................#########',
    '#######.......#########........######################################################..........############################..............####################################....................#########',
    '#######.......#########.......#######################################################..........############################..............####################################....................#########',
    '#######.......#######################################################################..........#########...........########..............####################################....................#########',
    '#######.......#######################################################################..........#########...........########..............####################################....................#########',
    '#######.......#######################################################################..........#########...........########..............####################################....................#########',
    '#######.......###################################........................................................................................####################################....................#########',
    '#######.......###################################........................................................................................#####################################...................#########',
    '#######.......###################################........................................................................................#####################################...................#########',
    '#######.......###################################........................................................................................#####################################...................#########',
    '#######.......###################################........................................................................................#####################################...................#########',
    '#######.......###################################........................................................................................#####################################...................#########',
    '...........................######################........................................................................................#####################################...................#########',
    '...........................######################........................................................................................#####################################..................##########',
    '...........................######################........................................................................................#####################################..................##########',
    '...........................######################...................................#....................................................#####################################..................##########',
    '...........................######################..................................##.........................................################################################..................##########',
    '...........................######################..................................##.......................##################################################################..................##########',
    '............................##################..............#########################.....................####################################################################..................##########',
    '............................................................#########################.....................####################################################################..................##########',
    '............................................................#########################....................#####################################################################..................##########',
    '............................................................#########################....................#####################################################################..................##########',
    '............................................................#########################....................########################################...............................................##########',
    '............................................................#########################....................###################################....................................................##########',
    '...........................................................##########################....................###############################........................................................##########',
    '...........................................................##########################....................###############################........................................................##########',
    '...........................................................##########################....................###############################........................................................##########',
    '...........................................................########################......................###############################........................................................##########',
    '..........................................................#########################......................###############################........................................................##########',
    '.........................................................##########################......................###############################........................................................##########',
    '........................................................###########################......................###############################.........................................................#########',
    '......................................................#############################......................###############################..................................................................',
    '...........#......................................#################################......................###############################..................................................................',
    '#################................##################################################......................###############################..................................................................',
    '#################................##################################################......................###############################..................................................................',
    '#################................##################################################......................###############################..................................................................',
    '#######################........####################################################......................###############################..................................................................',
    '#######################........####################################################......................###############################..................................................................',
    '#######################........####################################################......................###############################..................................................................',
    '#######################........####################################################......................###############################..................................................................',
    '#######################........######################################################....................###############################..................................................................',
    '#######################........######################################################....................###############################..................................................................',
    '#######################........######################################################....................###############################..................................................................',
    '#######################........######################################################....................###############################..................................................................',
    '#######################........######################################################....................#################################................................................................',
    '#######################........######################################################....................##################################.........#########.............................................',
    '#######################........######################################################....................##################################..........########.............................................',
    '#######################........###############################################...........................################################.............########............................................',
    '#############...........................######################################...........................################################.............#########...........................................',
    '#############...........................######################################...........................################################.............#########...........................................',
    '#############...........................######################################...........................################################.............#########...........................................',
    '#############...........................######################################...........................################################.............#########...........................................',
    '#############............................#####################################...........................################################.............#########...........................................',
    '######........................................################################...........................################################.............#########...........................................',
    '######........................................################################...........................################################.............#########...........................................',
    '######........................................################################...........................################################.............#########...........................................',
    '######........................................################################...........................################################.............#########...........................................',
    '######........................................################################............................###############################.............#########...........................................',
    '######........................................###########################..................................##############################.............#########...........................................',
    '######........................................###########################..............................................................##.............#########...........................................',
    '######........................................############################.............................................................##.............#########...........................................',
    '######........................................############################.............................................................##.............#########...........................................',
    '######........................................############################.............................................................##.............#########...........................................',
    '######.........................................###########################.............................................................##.............#########...........................................',
    '######.........................................###########################.............................................................##.............#########...........................................',
    '######.........................................###########################.............................................................##.............#########...........................................',
    '######.........................................###########################.............................................................##.............#########...........................................',
    '######.........................................############################............................................................##.............#########...........................................',
    '######.........................................############################............................................................##.............#########...........................................',
    '######.........................................############################............................................................####.........###########...........................................',
    '######..........................................###########################....................####################....................###...........##########.................................##########',
    '######..........................................############################.................#######################..................................#########.................................##########',
    '######..........................................############################.................########################.................................#########.................................##########',
    '######..........................................############################................#########################.................................#########.................................##########',
    '######..........................................############################................#########################.................................#########.................................##########',
    '######..........................................#####################################.......#########################.................................#########################.................##########',
    '######..........................................#####################################.......#########################.................................####################################################',
    '######..........................................#####################################.......#########################.................................####################################################',
    '#######.........................................#####################################.......#########################.................................####################################################',
    '#######.........................................#####################################.......#########################.................................####################################################',
    '#######.........................................#####################################.......#########################.................................####################################################',
    '#######.........................................#####################################.......#########################.................................####################################################',
    '#######.........................................#####################################.......#########################.................................####################################################',
    '#######....................................##########################################.......#########################.................................####################################################',
    '#######...................................###########################################.......#########################.................................####################################################',
    '#######..................................############################################.......#########################.................................####################################################',
    '#######.................................#############################################.......#########################.................................####################################################',
    '#######.................................#############################################.......#########################.................................####################################################',
    '#######.................................#############################################.......#########################.................................####################################################',
    '#####...................................#############################################.......#########################.................................####################################################',
    '#####...................................#############################################.......#########################.................................####################################################',
    '#####...................................#############################################.......#########################.................................####################################################',
    '#####...................................############...........######################.......#########################.................................####################################################',
    '#####...................................############...........######################........########################.................................####################################################',
    '#####.....................................##########...........######################........########################.................................####################################################',
    '#####......................................#########...........######################........########################.................................####################################################',
    '#####.......................................########...........######################........#######################...................................###################################################',
    '#####..........................................................######################........#######################...................................###################################################',
    '#####..........................................................######################........#######################...................................###################################################',
    '#####..........................................................######################........#######################...................................###################################################',
    '#####..........................................................######################........#######################...................................###################################################',
    '#####..........................................................######################........#######################...................................###################################################',
    '#####..........................................................######################........#######################...................................###################################################',
    '#####..........................................................######################........#######################...................................###################################################',
    '#####..........................................................######################.........######################...............#######.............###################################################',
    '#####..........................................................######################..........####################................########............###################################################',
    '#####..........................................................######################.......................######.................#######################################################################',
    '#####..........................................................######################.......................#####..................#######################################################################',
    '#####..........................................................######################..............................................#######################################################################',
    '#####..........................................................######################..............................................#######################################################################',
    '####...........................................................######################..............................................#######################################################################',
    '###............................................................######################..............................................#######################################################################',
    '##.............................................................######################..............................................#######################################################################',
    '#..............................................................######################..............................................#######################################################################',
    '...............................................................######################..............................................#######################################################################',
    '...............................................................######################..............................................#######################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.......................................................................................................................................###################################################################',
    '.........................................................................................................................#################################################################################',
    '.........................................................................................................................#################################################################################',
    '###################.........................................###########################..#####...........................#################################################################################',
    '##############################################################################################...........................#################################################################################',
    '##############################################################################################...........................#################################################################################',
    '##############################################################################################...........................#################################################################################',
    '##############################################################################################...........................#################################################################################',
    '##############################################################################################...........................#################################################################################',
  ];

  const ROWS = MAP_ROWS.length;
  const COLS = MAP_ROWS[0].length;
  const CELL = 0.5;
  const WALL_H = 5.6;
  const MIN_X = -55.7022;
  const MIN_Z = -78.7654;
  const MAP_W = COLS * CELL;
  const MAP_D = ROWS * CELL;
  const MAX_X = MIN_X + MAP_W;
  const MAX_Z = MIN_Z + MAP_D;
  const MAP_CX = (MIN_X + MAX_X) / 2;
  const MAP_CZ = (MIN_Z + MAX_Z) / 2;

  const solid = MAP_ROWS.map((row) => Array.from(row, (ch) => (ch === '#' ? 1 : 0)));
  // The radar floor touches the grid edge on a few runs. Turn the whole outer
  // ring into wall so the map is enclosed by real solid cells everywhere:
  // 3D walls, radar outline, bullet impact and collision all agree.
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (r === 0 || c === 0 || r === ROWS - 1 || c === COLS - 1) solid[r][c] = 1;
    }
  }
  const navBlocked = Array.from({ length: ROWS }, () => new Uint8Array(COLS));

  // Nav floor: floor cells whose eight neighbours are also floor. Bots route,
  // spawn and hold one cell away from walls.
  const navFloor = Array.from({ length: ROWS }, () => new Uint8Array(COLS));
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (solid[r][c]) continue;
      let ok = true;
      for (let dr = -1; dr <= 1 && ok; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || solid[nr][nc]) { ok = false; break; }
        }
      }
      if (ok) navFloor[r][c] = 1;
    }
  }

  function inBounds(r, c) {
    return r >= 0 && r < ROWS && c >= 0 && c < COLS;
  }

  function isFloor(r, c) {
    return inBounds(r, c) && !solid[r][c];
  }

  function navPassable(r, c) {
    return inBounds(r, c) && navFloor[r][c] === 1 && !navBlocked[r][c];
  }

  function cellCenter(r, c) {
    return { x: MIN_X + (c + 0.5) * CELL, z: MIN_Z + (r + 0.5) * CELL };
  }

  function solidAt(x, z) {
    if (x < MIN_X || x >= MAX_X || z < MIN_Z || z >= MAX_Z) return true;
    const c = Math.floor((x - MIN_X) / CELL);
    const r = Math.floor((z - MIN_Z) / CELL);
    return !!solid[r][c];
  }

  function circleHitsSolid(x, z, radius) {
    const r2 = radius * radius;
    const c0 = Math.floor((x - radius - MIN_X) / CELL);
    const c1 = Math.floor((x + radius - MIN_X) / CELL);
    const r0 = Math.floor((z - radius - MIN_Z) / CELL);
    const r1 = Math.floor((z + radius - MIN_Z) / CELL);
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        if (inBounds(r, c) && !solid[r][c]) continue;
        const bx0 = MIN_X + c * CELL;
        const bz0 = MIN_Z + r * CELL;
        const cx = clamp(x, bx0, bx0 + CELL);
        const cz = clamp(z, bz0, bz0 + CELL);
        const dx = x - cx;
        const dz = z - cz;
        if (dx * dx + dz * dz < r2 - 1e-9) return true;
      }
    }
    return false;
  }

  function openNeighbors(r, c) {
    if (!navPassable(r, c)) return 0;
    let open = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        if (navPassable(r + dr, c + dc)) open++;
      }
    }
    return open;
  }

  function blockNavBox(x, z, w, d, margin = 0.5) {
    const c0 = Math.floor((x - w / 2 - margin - MIN_X) / CELL);
    const c1 = Math.floor((x + w / 2 + margin - MIN_X) / CELL);
    const r0 = Math.floor((z - d / 2 - margin - MIN_Z) / CELL);
    const r1 = Math.floor((z + d / 2 + margin - MIN_Z) / CELL);
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        if (inBounds(r, c)) navBlocked[r][c] = 1;
      }
    }
  }

  // Nearest floor cell, preferring cells with room around them so spawns and
  // tactical holds do not end up pinned inside a wall corner.
  function nearestFloorCell(r0, c0, preferOpen = true) {
    const test = (r, c) => navPassable(r, c) && (!preferOpen || openNeighbors(r, c) >= 5);
    if (test(r0, c0)) return { r: r0, c: c0 };
    for (let radius = 1; radius <= 60; radius++) {
      let best = null;
      let bestDist = Infinity;
      for (let dr = -radius; dr <= radius; dr++) {
        for (let dc = -radius; dc <= radius; dc++) {
          if (Math.max(Math.abs(dr), Math.abs(dc)) !== radius) continue;
          const r = r0 + dr;
          const c = c0 + dc;
          if (!test(r, c)) continue;
          const dist = dr * dr + dc * dc;
          if (dist < bestDist) { bestDist = dist; best = { r, c }; }
        }
      }
      if (best) return best;
    }
    for (let radius = 1; radius <= 100; radius++) {
      for (let dr = -radius; dr <= radius; dr++) {
        for (let dc = -radius; dc <= radius; dc++) {
          if (Math.max(Math.abs(dr), Math.abs(dc)) !== radius) continue;
          const r = r0 + dr;
          const c = c0 + dc;
          if (navPassable(r, c)) return { r, c };
        }
      }
    }
    return { r: Math.max(0, Math.min(ROWS - 1, r0)), c: Math.max(0, Math.min(COLS - 1, c0)) };
  }

  function snapCell(r, c, preferOpen = true) {
    return nearestFloorCell(r, c, preferOpen);
  }

  function snapPoint(x, z, preferOpen = true) {
    const c0 = Math.floor((x - MIN_X) / CELL);
    const r0 = Math.floor((z - MIN_Z) / CELL);
    const cell = nearestFloorCell(r0, c0, preferOpen);
    return cellCenter(cell.r, cell.c);
  }

  // --- Solid shell ------------------------------------------------------------
  // Wall boxes are solid cells that touch floor; the enclosed rock interior is
  // filled with a few flat-topped blocks so the map reads as solid from above.
  const border = Array.from({ length: ROWS }, () => new Uint8Array(COLS));
  const fillGrid = Array.from({ length: ROWS }, () => new Uint8Array(COLS));
  let floorCount = 0;
  let navCount = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (navFloor[r][c]) navCount++;
      if (!solid[r][c]) { floorCount++; continue; }
      let edge = false;
      for (let dr = -1; dr <= 1 && !edge; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (inBounds(nr, nc) && !solid[nr][nc]) { edge = true; break; }
        }
      }
      if (edge) border[r][c] = 1;
      else fillGrid[r][c] = 1;
    }
  }

  function mergeGrid(grid) {
    const used = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    const boxes = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!grid[r][c] || used[r][c]) continue;
        let w = 1;
        while (c + w < COLS && grid[r][c + w] && !used[r][c + w]) w++;
        let h = 1;
        while (r + h < ROWS) {
          let full = true;
          for (let i = 0; i < w; i++) {
            if (!grid[r + h][c + i] || used[r + h][c + i]) { full = false; break; }
          }
          if (!full) break;
          h++;
        }
        for (let i = 0; i < h; i++) {
          for (let j = 0; j < w; j++) used[r + i][c + j] = true;
        }
        boxes.push({ c, r, w, h });
      }
    }
    return boxes;
  }

  const wallBoxes = mergeGrid(border);
  const fillBoxes = mergeGrid(fillGrid);

  // --- Materials --------------------------------------------------------------
  const brick = brickTexture(THREE);
  const brickBump = brickBumpTexture(THREE);
  const wallTop = new THREE.MeshStandardMaterial({ color: 0xcbb086, roughness: 1 });
  const bumpEntries = [];
  const WALL_TILE = 3.0; // metres covered by one sandstone texture tile (six 0.5 m courses)
  const wallMat = new THREE.MeshStandardMaterial({
    map: brick, bumpMap: brickBump, bumpScale: 0.32, color: 0xffffff,
    roughness: 0.95, metalness: 0, vertexColors: true
  });
  bumpEntries.push({ mat: wallMat, map: brickBump });

  // One merged mesh for every wall face. UVs are in metres, so the sandstone
  // texture keeps the same scale on long and short walls and never stretches.
  const wallRects = [];
  const wPos = [], wNorm = [], wUv = [], wCol = [], wIdx = [];
  const tintSeed = seeded(314159);
  function pushWallQuad(a, b, c, d, nx, ny, nz, ua, va, ub, vb, uc, vc, ud, vd, tint) {
    const base = wPos.length / 3;
    const verts = [a, b, c, d];
    const uvs = [[ua, va], [ub, vb], [uc, vc], [ud, vd]];
    for (let i = 0; i < 4; i++) {
      wPos.push(verts[i][0], verts[i][1], verts[i][2]);
      wNorm.push(nx, ny, nz);
      wUv.push(uvs[i][0], uvs[i][1]);
      wCol.push(tint[0], tint[1], tint[2]);
    }
    wIdx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  for (const b of wallBoxes) {
    const w = b.w * CELL;
    const d = b.h * CELL;
    const x0 = MIN_X + b.c * CELL, x1 = x0 + w;
    const z0 = MIN_Z + b.r * CELL, z1 = z0 + d;
    wallRects.push({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, w, d });
    const tone = tintSeed();
    const warm = tintSeed();
    const tint = [1.0 + warm * 0.09, 0.95 + warm * 0.07, 0.84 + tone * 0.09];
    const v0 = 0, v1 = WALL_H / WALL_TILE;
    pushWallQuad([x1, 0, z1], [x1, 0, z0], [x1, WALL_H, z0], [x1, WALL_H, z1], 1, 0, 0,
      z1 / WALL_TILE, v0, z0 / WALL_TILE, v0, z0 / WALL_TILE, v1, z1 / WALL_TILE, v1, tint);
    pushWallQuad([x0, 0, z0], [x0, 0, z1], [x0, WALL_H, z1], [x0, WALL_H, z0], -1, 0, 0,
      z0 / WALL_TILE, v0, z1 / WALL_TILE, v0, z1 / WALL_TILE, v1, z0 / WALL_TILE, v1, tint);
    pushWallQuad([x0, 0, z1], [x1, 0, z1], [x1, WALL_H, z1], [x0, WALL_H, z1], 0, 0, 1,
      x0 / WALL_TILE, v0, x1 / WALL_TILE, v0, x1 / WALL_TILE, v1, x0 / WALL_TILE, v1, tint);
    pushWallQuad([x1, 0, z0], [x0, 0, z0], [x0, WALL_H, z0], [x1, WALL_H, z0], 0, 0, -1,
      x1 / WALL_TILE, v0, x0 / WALL_TILE, v0, x0 / WALL_TILE, v1, x1 / WALL_TILE, v1, tint);
  }
  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wPos, 3));
  wallGeo.setAttribute('normal', new THREE.Float32BufferAttribute(wNorm, 3));
  wallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wUv, 2));
  wallGeo.setAttribute('color', new THREE.Float32BufferAttribute(wCol, 3));
  wallGeo.setIndex(wIdx);
  wallGeo.computeBoundingSphere();
  const wallMesh = new THREE.Mesh(wallGeo, wallMat);
  wallMesh.name = 'walls';
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  group.add(wallMesh);

  if (fillBoxes.length) {
    const fillMat = new THREE.MeshStandardMaterial({ color: 0xb79a70, roughness: 1 });
    const fills = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), fillMat, fillBoxes.length);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < fillBoxes.length; i++) {
      const b = fillBoxes[i];
      dummy.position.set(MIN_X + (b.c + b.w / 2) * CELL, (WALL_H - 0.12) / 2, MIN_Z + (b.r + b.h / 2) * CELL);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(b.w * CELL, WALL_H - 0.12, b.h * CELL);
      dummy.updateMatrix();
      fills.setMatrixAt(i, dummy.matrix);
    }
    fills.instanceMatrix.needsUpdate = true;
    fills.name = 'rock-fill';
    group.add(fills);
  }

  if (wallBoxes.length) {
    const caps = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), wallTop, wallBoxes.length);
    const matrix = new THREE.Matrix4();
    const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    for (let i = 0; i < wallBoxes.length; i++) {
      const b = wallBoxes[i];
      matrix.compose(
        new THREE.Vector3(MIN_X + (b.c + b.w / 2) * CELL, WALL_H + 0.002, MIN_Z + (b.r + b.h / 2) * CELL),
        quat,
        new THREE.Vector3(b.w * CELL, b.h * CELL, 1)
      );
      caps.setMatrixAt(i, matrix);
    }
    caps.instanceMatrix.needsUpdate = true;
    caps.name = 'wall-caps';
    group.add(caps);
  }

  // Plinth at the base and a slim cornice at the top give the walls depth.
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x8d7450, roughness: 0.95 });
  const corniceMat = new THREE.MeshStandardMaterial({ color: 0xd9c096, roughness: 0.9 });
  if (wallBoxes.length) {
    const plinthe = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), plinthMat, wallBoxes.length);
    const cornice = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), corniceMat, wallBoxes.length);
    const matrix = new THREE.Matrix4();
    const quat = new THREE.Quaternion();
    for (let i = 0; i < wallBoxes.length; i++) {
      const b = wallBoxes[i];
      const w = b.w * CELL;
      const d = b.h * CELL;
      const x = MIN_X + (b.c + b.w / 2) * CELL;
      const z = MIN_Z + (b.r + b.h / 2) * CELL;
      matrix.compose(new THREE.Vector3(x, 0.16, z), quat, new THREE.Vector3(w + 0.1, 0.32, d + 0.1));
      plinthe.setMatrixAt(i, matrix);
      matrix.compose(new THREE.Vector3(x, WALL_H - 0.09, z), quat, new THREE.Vector3(w + 0.16, 0.18, d + 0.16));
      cornice.setMatrixAt(i, matrix);
    }
    plinthe.instanceMatrix.needsUpdate = true;
    plinthe.name = 'wall-plinth';
    cornice.instanceMatrix.needsUpdate = true;
    cornice.name = 'wall-cornice';
    group.add(plinthe, cornice);
  }

  // Blue painted CT roofs sit on the wall tops around CT spawn and B site.
  {
    const roofMat = new THREE.MeshStandardMaterial({ map: blueRoofTexture(THREE), roughness: 0.82, metalness: 0.05 });
    const picks = [];
    const zones = [
      { x: 8.9, z: -55.8, r: 26, max: 18 },
      { x: -38.95, z: -68.0, r: 14, max: 8 }
    ];
    const rng = seeded(6021);
    for (const b of wallBoxes) {
      const x = MIN_X + (b.c + b.w / 2) * CELL;
      const z = MIN_Z + (b.r + b.h / 2) * CELL;
      const w = b.w * CELL, d = b.h * CELL;
      for (const zone of zones) {
        if (picks.length < 26 && Math.hypot(x - zone.x, z - zone.z) < zone.r && rng() < 0.85) {
          picks.push({ x, z, w: w + 0.32, d: d + 0.32 });
          break;
        }
      }
    }
    if (picks.length) {
      const roof = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), roofMat, picks.length);
      const dummy = new THREE.Object3D();
      picks.forEach((p, i) => {
        dummy.position.set(p.x, WALL_H + 0.115, p.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(p.w, 0.2, p.d);
        dummy.updateMatrix();
        roof.setMatrixAt(i, dummy.matrix);
      });
      roof.instanceMatrix.needsUpdate = true;
      roof.name = 'ct-roofs';
      roof.castShadow = true;
      roof.receiveShadow = true;
      group.add(roof);
    }
  }

  // --- Ground, sky and atmosphere ---------------------------------------------
  const sandBump = sandBumpTexture(THREE);
  const floorMat = new THREE.MeshStandardMaterial({
    map: sandTexture(THREE),
    bumpMap: sandBump,
    bumpScale: 0.45,
    color: 0xffffff,
    roughness: 0.98,
    metalness: 0
  });
  bumpEntries.push({ mat: floorMat, map: sandBump });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(330, 350, 1, 1), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(MAP_CX, 0, MAP_CZ);
  floor.name = 'floor';
  floor.receiveShadow = true;
  group.add(floor);

  // Paved clay / stone patches around the bomb sites and spawn courtyards.
  const pavingMap = tileTexture(THREE);
  const pavingAlpha = pavingAlphaTexture(THREE);
  const pavingSpots = [
    { x: 28.05, z: -63.0, w: 10.5, d: 10.5 },
    { x: -38.95, z: -68.0, w: 12, d: 12 },
    { x: 8.9, z: -55.2, w: 9.5, d: 8.5 },
    { x: -17.4, z: 21.8, w: 9, d: 8 },
    { x: -9.9, z: -34.5, w: 6, d: 7 },
    { x: 28.5, z: -44, w: 7, d: 9 }
  ];
  for (const spot of pavingSpots) {
    const map = pavingMap.clone();
    map.needsUpdate = true;
    map.repeat.set(spot.w / 2.6, spot.d / 2.6);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(spot.w, spot.d),
      new THREE.MeshStandardMaterial({ map, alphaMap: pavingAlpha, transparent: true, roughness: 0.96, metalness: 0, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(spot.x, 0.011, spot.z);
    mesh.receiveShadow = true;
    mesh.renderOrder = 1;
    mesh.name = 'paving';
    group.add(mesh);
  }

  // Baked contact ambient occlusion: the wall footprint, blurred, darkens the
  // sand at wall bases and in corners.
  {
    const px = 2;
    const cw = COLS * px, ch = ROWS * px;
    const raw = document.createElement('canvas');
    raw.width = cw; raw.height = ch;
    const rctx = raw.getContext('2d');
    const ao = document.createElement('canvas');
    ao.width = cw; ao.height = ch;
    const actx = ao.getContext('2d');
    if (rctx && actx) {
      rctx.fillStyle = '#1a1208';
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (solid[r][c]) rctx.fillRect(c * px, r * px, px, px);
        }
      }
      actx.filter = 'blur(5px)';
      actx.drawImage(raw, 0, 0);
      actx.filter = 'none';
      const tex = new THREE.CanvasTexture(ao);
      tex.colorSpace = THREE.SRGBColorSpace;
      const aoMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(MAP_W, MAP_D),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.52, depthWrite: false })
      );
      aoMesh.rotation.x = -Math.PI / 2;
      aoMesh.position.set(MAP_CX, 0.007, MAP_CZ);
      aoMesh.renderOrder = 0;
      aoMesh.name = 'floor-ao';
      group.add(aoMesh);
    }
  }

  const sky = skyDome(THREE);
  sky.position.set(MAP_CX, 8, MAP_CZ);
  group.add(sky);

  const dustGeom = new THREE.BufferGeometry();
  const dustCount = 340;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = MAP_CX + (Math.random() - 0.5) * 170;
    dustPositions[i * 3 + 1] = 0.3 + Math.random() * 4.4;
    dustPositions[i * 3 + 2] = MAP_CZ + (Math.random() - 0.5) * 180;
  }
  dustGeom.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  // Soft round mote sprite, so far specks never show as hard white squares.
  const dustSprite = document.createElement('canvas');
  dustSprite.width = dustSprite.height = 32;
  const dustCtx = dustSprite.getContext('2d');
  if (dustCtx) {
    const g = dustCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,244,218,1)');
    g.addColorStop(0.45, 'rgba(255,236,198,.55)');
    g.addColorStop(1, 'rgba(255,230,190,0)');
    dustCtx.fillStyle = g;
    dustCtx.fillRect(0, 0, 32, 32);
  }
  const dustTex = new THREE.CanvasTexture(dustSprite);
  const dust = new THREE.Points(dustGeom, new THREE.PointsMaterial({
    color: 0xfff1cf,
    map: dustTex,
    size: 0.09,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    sizeAttenuation: true
  }));
  dust.name = 'dust-motes';
  group.add(dust);

  // Distant mesas break up the skyline. Each part is one instanced draw.
  const mesaMat = new THREE.MeshStandardMaterial({ color: 0xbf9d72, roughness: 1, flatShading: true });
  // Rock-plateau silhouette: jittered vertices give broken, layered cliffs
  // instead of clean cones.
  const mesaGeo = (() => {
    const geo = new THREE.CylinderGeometry(0.34, 0.56, 1, 12, 3, false);
    const pos = geo.attributes.position;
    const rnd = seeded(8812);
    const cache = new Map();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      if (Math.abs(y) > 0.49) continue;
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!cache.has(key)) cache.set(key, { r: 0.9 + rnd() * 0.2, dx: (rnd() - 0.5) * 0.06, dz: (rnd() - 0.5) * 0.06 });
      const j = cache.get(key);
      pos.setX(i, x * j.r + j.dx);
      pos.setZ(i, z * j.r + j.dz);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  })();
  // Tall plateaus: high enough to peek over the 5.6 m walls from mid-map and
  // softened by the horizon haze, so the desert reads as open on all sides.
  const mesas = [
    [MAP_CX - 96, 16, MAP_CZ - 132, 76, 34, 52],
    [MAP_CX + 24, 15, MAP_CZ - 150, 66, 30, 46],
    [MAP_CX + 116, 16, MAP_CZ - 96, 74, 34, 56],
    [MAP_CX + 142, 14, MAP_CZ + 8, 64, 29, 72],
    [MAP_CX + 112, 15, MAP_CZ + 98, 80, 32, 60],
    [MAP_CX + 14, 16, MAP_CZ + 144, 92, 34, 54],
    [MAP_CX - 100, 15, MAP_CZ + 126, 72, 30, 60],
    [MAP_CX - 142, 14, MAP_CZ + 8, 64, 28, 76],
    [MAP_CX - 38, 15, MAP_CZ - 156, 58, 28, 44],
    [MAP_CX + 58, 15, MAP_CZ + 152, 60, 29, 46]
  ];
  const mesaBodies = new THREE.InstancedMesh(mesaGeo, mesaMat, mesas.length);
  {
    const dummy = new THREE.Object3D();
    for (let i = 0; i < mesas.length; i++) {
      const [x, y, z, w, h, d] = mesas[i];
      const rot = (x * 0.013) % 0.6;
      dummy.position.set(x, h / 2 - 2, z);
      dummy.rotation.set(0, rot, 0);
      dummy.scale.set(w, h, d);
      dummy.updateMatrix();
      mesaBodies.setMatrixAt(i, dummy.matrix);
    }
    mesaBodies.instanceMatrix.needsUpdate = true;
    mesaBodies.name = 'mesas';
    group.add(mesaBodies);
  }

  // A ring of pale town buildings and watch towers just outside the compound
  // walls. Their tops rise above the 5.6 m battlements, so every skyline ends
  // in rooftops and haze instead of empty sky. Two instanced draws in total.
  const townMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: townFacadeTexture(THREE), roughness: 1 });
  const townRoofMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  const townSlots = [];
  {
    const west = MIN_X - 9, east = MAX_X + 9, north = MIN_Z - 9, south = MAX_Z + 9;
    // Tall landmarks: [x, z, width, height, depth]
    const landmarks = [
      [east + 1.5, -66, 9, 20, 9], [east + 1.0, -34, 8, 14, 10], [east + 1.5, 10, 10, 13, 9],
      [west - 1.5, -80, 9, 21, 9], [west - 1.0, -46, 8, 15, 10], [west - 1.0, 4, 9, 13, 9],
      [8, north - 2.0, 10, 19, 9], [-32, north - 1.5, 9, 16, 10], [30, north - 2.0, 9, 15, 10],
      [-12, south + 2.0, 11, 15, 9], [20, south + 1.5, 9, 13, 9], [-42, south + 2.0, 8, 12, 8],
      [east + 1.5, -92, 8, 12, 8], [west - 1.5, 24, 8, 13, 9]
    ];
    const townRnd = seeded(5150);
    for (const [x, z, w, h, d] of landmarks) {
      townSlots.push({ x, z, w, h, d, ry: ((x * 7 + z * 3) % 5) * 0.035, tone: townRnd(), roof: 0.55 + townRnd() * 0.2 });
    }
    // Low flat-roofed houses fill the gaps between the towers.
    for (let i = 0; i < 26; i++) {
      const side = i % 4;
      const t = townRnd();
      let x, z;
      if (side === 0) { x = east + 3 + townRnd() * 9; z = north - 8 + t * (south - north + 16); }
      else if (side === 1) { x = west - 3 - townRnd() * 9; z = north - 8 + t * (south - north + 16); }
      else if (side === 2) { z = north - 3 - townRnd() * 8; x = west - 8 + t * (east - west + 16); }
      else { z = south + 3 + townRnd() * 8; x = west - 8 + t * (east - west + 16); }
      townSlots.push({ x, z, w: 6 + townRnd() * 8, h: 6.5 + townRnd() * 5.5, d: 6 + townRnd() * 8, ry: (townRnd() - 0.5) * 0.3, tone: townRnd(), roof: 0.7 + townRnd() * 0.15 });
    }
  }
  const townBodies = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), townMat, townSlots.length);
  const townRoofs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), townRoofMat, townSlots.length);
  {
    const dummy = new THREE.Object3D();
    const c = new THREE.Color();
    townSlots.forEach((s, i) => {
      dummy.position.set(s.x, s.h / 2, s.z);
      dummy.rotation.set(0, s.ry, 0);
      dummy.scale.set(s.w, s.h, s.d);
      dummy.updateMatrix();
      townBodies.setMatrixAt(i, dummy.matrix);
      c.setRGB(0.86 + s.tone * 0.1, 0.75 + s.tone * 0.09, 0.57 + s.tone * 0.08);
      townBodies.setColorAt(i, c);
      dummy.position.set(s.x, s.h + 0.22, s.z);
      dummy.scale.set(s.w + 0.5, 0.45, s.d + 0.5);
      dummy.updateMatrix();
      townRoofs.setMatrixAt(i, dummy.matrix);
      c.setRGB(0.86 * s.roof + 0.08, 0.74 * s.roof + 0.06, 0.55 * s.roof + 0.03);
      townRoofs.setColorAt(i, c);
    });
    townBodies.instanceMatrix.needsUpdate = true;
    townRoofs.instanceMatrix.needsUpdate = true;
    if (townBodies.instanceColor) townBodies.instanceColor.needsUpdate = true;
    if (townRoofs.instanceColor) townRoofs.instanceColor.needsUpdate = true;
    townBodies.name = 'town-buildings';
    townRoofs.name = 'town-roofs';
    group.add(townBodies, townRoofs);
  }

  // Date palms outside the compound walls. Each part is one instanced draw, and
  // instance colors keep the two-tone trunk and leaf look.
  const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  const palmLeafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide });
  const TRUNK_DARK = new THREE.Color(0x7b5a38);
  const TRUNK_LIGHT = new THREE.Color(0x9a7449);
  const LEAF_DARK = new THREE.Color(0x44652f);
  const LEAF_LIGHT = new THREE.Color(0x6d8f45);
  // Tall date palms just outside the walls: their crowns show over the
  // battlements the way Dust 2's palms do from T spawn and both sites.
  const PALMS = [
    [MAP_CX - 66, MAP_CZ - 72, 1.65], [MAP_CX + 60, MAP_CZ - 78, 1.72],
    [MAP_CX - 70, MAP_CZ + 58, 1.58], [MAP_CX + 63, MAP_CZ + 54, 1.66],
    [MAP_CX - 80, MAP_CZ - 10, 1.52], [MAP_CX + 72, MAP_CZ + 10, 1.58],
    [MAP_CX - 6, MAP_CZ - 94, 1.68], [MAP_CX + 10, MAP_CZ + 82, 1.56]
  ];
  const PALM_SEGMENTS = 6;
  const PALM_FRONDS = 9;
  const palmTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.2, 1.15, 7), palmTrunkMat, PALMS.length * PALM_SEGMENTS);
  const palmCrowns = new THREE.InstancedMesh(new THREE.SphereGeometry(0.34, 8, 6), palmLeafMat, PALMS.length);
  const palmFronds = new THREE.InstancedMesh(new THREE.ConeGeometry(0.22, 3.2, 4), palmLeafMat, PALMS.length * PALM_FRONDS);
  {
    const trees = PALMS.map(([px, pz, s]) => new THREE.Matrix4().compose(
      new THREE.Vector3(px, 0, pz), new THREE.Quaternion(), new THREE.Vector3(s, s, s)
    ));
    const segM = [];
    for (let i = 0; i < PALM_SEGMENTS; i++) {
      segM.push(new THREE.Matrix4().compose(
        new THREE.Vector3(Math.sin(i * 0.45) * 0.16, i * 1.05 + 0.575, 0),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.04 + i * 0.012)),
        new THREE.Vector3(1, 1, 1)
      ));
    }
    const crownY = PALM_SEGMENTS * 1.05;
    const frondM = [];
    for (let f = 0; f < PALM_FRONDS; f++) {
      const pivot = new THREE.Matrix4().compose(
        new THREE.Vector3(0, crownY, 0),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, f * (Math.PI * 2 / PALM_FRONDS), 0.12)),
        new THREE.Vector3(1, 1, 1)
      );
      const frond = new THREE.Matrix4().makeTranslation(0, 0, 1.55)
        .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2 - 0.32 - (f % 3) * 0.12));
      frondM.push(new THREE.Matrix4().multiplyMatrices(pivot, frond));
    }
    const out = new THREE.Matrix4();
    let trunkIndex = 0;
    for (let p = 0; p < trees.length; p++) {
      for (let i = 0; i < PALM_SEGMENTS; i++) {
        out.multiplyMatrices(trees[p], segM[i]);
        palmTrunks.setMatrixAt(trunkIndex, out);
        palmTrunks.setColorAt(trunkIndex++, i % 2 ? TRUNK_DARK : TRUNK_LIGHT);
      }
      out.copy(trees[p]).multiply(new THREE.Matrix4().makeTranslation(0, crownY, 0));
      palmCrowns.setMatrixAt(p, out);
      palmCrowns.setColorAt(p, LEAF_DARK);
    }
    // Group fronds by leaf number so quality trims every palm evenly.
    let frondIndex = 0;
    for (let f = 0; f < PALM_FRONDS; f++) {
      for (let p = 0; p < trees.length; p++) {
        out.multiplyMatrices(trees[p], frondM[f]);
        palmFronds.setMatrixAt(frondIndex, out);
        palmFronds.setColorAt(frondIndex++, f % 2 ? LEAF_DARK : LEAF_LIGHT);
      }
    }
    for (const [mesh, name] of [[palmTrunks, 'palm-trunks'], [palmCrowns, 'palm-crowns'], [palmFronds, 'palm-fronds']]) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.name = name;
      group.add(mesh);
    }
  }

  // --- Cover props (real radar blobs) -----------------------------------------
  // A site boxes and car, B site boxes, Xbox in mid, Long A crate, Short crate.
  // Crates are wood (penScale 0.45); the A site car is metal (penScale 0.8).
  const propBoxes = [];
  const crateMat = new THREE.MeshStandardMaterial({ map: crateTexture(THREE), roughness: 0.88, color: 0xffffff });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x41616c, roughness: 0.5, metalness: 0.45 });
  const carGlassMat = new THREE.MeshStandardMaterial({ color: 0x17232b, roughness: 0.18, metalness: 0.55, emissive: 0x0a1218, emissiveIntensity: 0.35 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x1c1c1b, roughness: 0.95, metalness: 0 });
  const hubMat = new THREE.MeshStandardMaterial({ color: 0x9a9d9c, roughness: 0.4, metalness: 0.7 });
  const lampGlowMat = new THREE.MeshStandardMaterial({ color: 0xfff2c4, roughness: 0.25, metalness: 0.1, emissive: 0xffe2a0, emissiveIntensity: 0.7 });
  const shadowMat = new THREE.MeshBasicMaterial({
    map: blobShadowTexture(THREE), color: 0x000000, transparent: true, opacity: 0.68,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1
  });
  const PROP_DEFS = [
    { x: 26.3, z: -63.4, w: 1.8, d: 1.8, h: 1.5, kind: 'crate' },
    { x: 30.6, z: -64.1, w: 1.4, d: 1.4, h: 1.5, kind: 'crate' },
    { x: 42.4, z: -51.7, w: 2.0, d: 4.0, h: 1.55, kind: 'metal' },
    { x: -36.1, z: -67.4, w: 1.8, d: 1.8, h: 1.5, kind: 'crate' },
    { x: -32.0, z: -66.6, w: 1.3, d: 1.3, h: 1.5, kind: 'crate' },
    { x: -46.0, z: -60.4, w: 1.8, d: 1.8, h: 1.5, kind: 'crate' },
    { x: -49.4, z: -76.8, w: 2.0, d: 2.0, h: 1.5, kind: 'crate' },
    { x: -8.2, z: -36.4, w: 2.0, d: 2.0, h: 1.5, kind: 'crate' },
    { x: 21.3, z: -29.5, w: 1.6, d: 2.4, h: 1.5, kind: 'crate' },
    { x: 11.1, z: -36.0, w: 1.5, d: 1.5, h: 1.5, kind: 'crate' }
  ];
  const crateSlots = [];
  const cratePostSlots = [];
  for (const def of PROP_DEFS) {
    if (def.kind === 'metal') {
      // Dusty A-site car: body, cabin with dark glass, wheels, bumpers and lamps.
      const car = new THREE.Group();
      car.name = 'car';
      car.position.set(def.x, 0, def.z);
      const add = (mesh, x, y, z) => { mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; car.add(mesh); return mesh; };
      add(new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.5, 3.7), metalMat), 0, 0.6, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.18, 3.5), metalMat), 0, 0.92, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.56, 1.95), metalMat), 0, 1.22, -0.12);
      add(new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.4, 0.06), carGlassMat), 0, 1.24, 0.88);
      add(new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.38, 0.06), carGlassMat), 0, 1.24, -1.1);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 1.55), carGlassMat), 0.83, 1.25, -0.12);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 1.55), carGlassMat), -0.83, 1.25, -0.12);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const wheel = add(new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.24, 12), rubberMat), sx * 0.88, 0.33, sz * 1.2);
          wheel.rotation.z = Math.PI / 2;
          const hub = add(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.26, 10), hubMat), sx * 0.88, 0.33, sz * 1.2);
          hub.rotation.z = Math.PI / 2;
        }
      }
      add(new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.14, 0.16), hubMat), 0, 0.44, 1.88);
      add(new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.14, 0.16), hubMat), 0, 0.44, -1.88);
      for (const sx of [-1, 1]) {
        add(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.06), lampGlowMat), sx * 0.58, 0.74, 1.88);
        add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.06), new THREE.MeshStandardMaterial({ color: 0x8c2b22, roughness: 0.4, emissive: 0x401008, emissiveIntensity: 0.4 })), sx * 0.6, 0.74, -1.88);
      }
      group.add(car);
    } else {
      crateSlots.push(def);
      // Steel corner posts give the crate a solid silhouette.
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          cratePostSlots.push({
            x: def.x + sx * (def.w / 2 - 0.03), y: def.h / 2, z: def.z + sz * (def.d / 2 - 0.03), h: def.h + 0.02
          });
        }
      }
    }
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(def.w * 1.8, def.d * 1.8), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(def.x, 0.012, def.z);
    shadow.renderOrder = 1;
    group.add(shadow);
    const box = {
      minX: def.x - def.w / 2, maxX: def.x + def.w / 2,
      minY: 0, maxY: def.h,
      minZ: def.z - def.d / 2, maxZ: def.z + def.d / 2,
      prop: true,
      kind: def.kind,
      penScale: def.kind === 'metal' ? 0.8 : 0.45
    };
    propBoxes.push(box);
    blockNavBox(def.x, def.z, def.w, def.d, 0.5);
  }
  // All wooden crates in one instanced draw, and all their steel posts in another.
  if (crateSlots.length) {
    const crates = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), crateMat, crateSlots.length);
    const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), hubMat, cratePostSlots.length);
    const dummy = new THREE.Object3D();
    crateSlots.forEach((def, i) => {
      dummy.position.set(def.x, def.h / 2, def.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(def.w, def.h, def.d);
      dummy.updateMatrix();
      crates.setMatrixAt(i, dummy.matrix);
    });
    cratePostSlots.forEach((slot, i) => {
      dummy.position.set(slot.x, slot.y, slot.z);
      dummy.scale.set(0.09, slot.h, 0.09);
      dummy.updateMatrix();
      posts.setMatrixAt(i, dummy.matrix);
    });
    crates.instanceMatrix.needsUpdate = true;
    posts.instanceMatrix.needsUpdate = true;
    crates.name = 'crates';
    posts.name = 'crate-posts';
    crates.castShadow = true;
    crates.receiveShadow = true;
    posts.castShadow = true;
    group.add(crates, posts);
  }

  // --- Spawns and bomb sites (real Dust 2 coordinates) ------------------------
  const tSpawn = snapPoint(-17.24, 21.89);
  const ctSpawn = snapPoint(8.89, -55.78);
  const siteAPos = snapPoint(28.245, -62.992);
  const siteBPos = snapPoint(-39.014, -68.072);
  const sites = [
    { name: 'A', x: siteAPos.x, z: siteAPos.z, r: 4.2 },
    { name: 'B', x: siteBPos.x, z: siteBPos.z, r: 5.4 }
  ];

  for (const site of sites) {
    const decal = new THREE.Mesh(
      new THREE.PlaneGeometry(site.r * 2, site.r * 2),
      new THREE.MeshBasicMaterial({
        map: siteTexture(THREE, site.name),
        transparent: true,
        opacity: 0.9,
        depthWrite: false
      })
    );
    decal.rotation.x = -Math.PI / 2;
    decal.position.set(site.x, 0.015, site.z);
    group.add(decal);
  }

  const spawn = { x: tSpawn.x, z: tSpawn.z, yaw: 0 };
  const sp = (x, z) => snapPoint(x, z);

  const botSpawns = [
    { ...sp(9.88, -54.79), post: 'A', yaw: Math.PI },
    { ...sp(4.50, -55.07), post: 'B', yaw: Math.PI },
    { ...sp(8.08, -57.16), post: 'mid', yaw: Math.PI }
  ];
  const tBotSpawns = [
    { ...sp(-15.44, 21.95), role: 'entry', stage: 'mainStage', yaw: 0 },
    { ...sp(-19.06, 20.09), role: 'support', stage: 'supportStage', yaw: 0 },
    { ...sp(-18.87, 25.13), role: 'lurk', stage: 'lurkStage', yaw: 0 }
  ];

  // --- Tactical AI data (real callout coordinates) ----------------------------
  function spot(x, z, lookX, lookZ) {
    const a = snapPoint(x, z, true);
    const b = snapPoint(lookX, lookZ, true);
    return { x: a.x, z: a.z, look: { x: b.x, z: b.z } };
  }

  function point(x, z) {
    return snapPoint(x, z, true);
  }

  const tactical = {
    A: {
      holds: [
        spot(26.5, -61.5, 35.5, -56.5),          // default plant, watching Long A ramp
        spot(37.0, -68.5, 36.2, -39.5),          // A ramp top, watching Long A
        spot(13.5, -66.0, 9.6, -41.8),           // Extended A, watching Short A
        spot(32.0, -78.0, 28.0, -63.0)           // Goose, watching the site
      ],
      guards: [
        spot(37.0, -68.5, 35.5, -56.5),          // A ramp top
        spot(13.5, -66.0, 9.6, -41.8),           // Extended A
        spot(26.5, -61.5, 35.5, -56.5),          // default plant
        spot(32.0, -78.0, 28.0, -63.0)           // Goose
      ],
      flank: [point(9.0, -56.0), point(0.0, -37.0), point(9.6, -41.8), point(28.0, -63.0)],
      cutoff: spot(37.0, -68.5, 36.2, -39.5)
    },
    B: {
      holds: [
        spot(-38.5, -69.5, -26.45, -59.02),      // B site, watching B doors
        spot(-49.7, -65.5, -26.45, -59.02),      // B platform
        spot(-51.7, -77.2, -38.95, -68.02),      // back platform
        spot(-33.45, -68.02, -38.95, -68.02)     // B window (Hole)
      ],
      guards: [
        spot(-26.45, -59.02, -38.95, -68.02),    // B doors
        spot(-49.7, -65.5, -26.45, -59.02),      // B platform
        spot(-33.45, -68.02, -38.95, -68.02),    // B window
        spot(-51.7, -77.2, -38.95, -68.02)       // back platform
      ],
      flank: [point(9.0, -56.0), point(-13.0, -55.0), point(-26.45, -59.02), point(-38.95, -68.02)],
      cutoff: spot(-26.45, -59.02, -38.95, -68.02)
    },
    mid: {
      holds: [
        spot(-9.95, -51.52, -10.45, -2.02),      // Mid doors, watching Top Mid
        spot(-12.95, -55.02, -9.95, -29.02),     // CT mid
        spot(0.05, -37.02, -9.95, -29.02),       // Catwalk
        spot(9.55, -41.52, -9.95, -29.02)        // Short stairs (A short)
      ],
      guards: [
        spot(-12.95, -55.02, -10.45, -2.02),
        spot(-9.95, -51.52, -10.45, -2.02),
        spot(0.05, -37.02, -9.95, -29.02)
      ],
      flank: [point(9.0, -56.0), point(-13.0, -55.0), point(0.05, -37.02), point(-9.95, -29.02)],
      cutoff: spot(0.05, -37.02, -9.95, -29.02)
    }
  };

  const tacticalT = {
    A: {
      mainStage: spot(10.55, 4.98, 27.84, -5.59),     // Outside Long
      supportStage: spot(-10.4, -2.0, -9.75, -28.85), // Top Mid
      lurkStage: spot(-4.17, -26.52, 0.0, -37.08),    // Catwalk approach
      mainAttack: spot(25.2, -60.5, 9.0, -56.0),      // A site edge, covers CT
      lurkAttack: spot(9.55, -41.52, 28.05, -63.02),  // Short A stairs
      postHolds: [
        spot(25.2, -60.5, 35.5, -56.5),
        spot(37.0, -68.5, 9.0, -56.0),
        spot(13.5, -66.0, 9.0, -56.0),
        spot(32.0, -78.0, 28.05, -63.02)
      ]
    },
    B: {
      mainStage: spot(-41.45, -7.52, -41.95, -21.02), // Outside Tunnels
      supportStage: spot(-10.4, -2.0, -9.75, -28.85), // Top Mid
      lurkStage: spot(-9.75, -28.85, -9.75, -51.71),  // Mid
      mainAttack: spot(-38.0, -70.5, -26.45, -59.02), // Inside B site
      lurkAttack: spot(-26.45, -59.02, -38.95, -68.02), // B doors
      postHolds: [
        spot(-38.5, -69.5, -26.45, -59.02),
        spot(-49.7, -65.5, -26.45, -59.02),
        spot(-33.45, -68.02, -38.95, -68.02),
        spot(-51.7, -77.2, -38.95, -68.02)
      ]
    }
  };

  // --- Wall dressing -----------------------------------------------------------
  const dress = new THREE.Group();
  dress.name = 'wall-dressing';
  group.add(dress);
  const doorMat = new THREE.MeshStandardMaterial({ map: woodTexture(THREE), color: 0x8a6640, roughness: 0.9 });
  const blueDoorMat = new THREE.MeshStandardMaterial({ map: woodTexture(THREE), color: 0x78a6cf, roughness: 0.86 });
  const doorFrameMat = new THREE.MeshStandardMaterial({ color: 0x6c573a, roughness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x16242e, roughness: 0.25, metalness: 0.5, emissive: 0x0a141c, emissiveIntensity: 0.6 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x2b2d2c, roughness: 0.6, metalness: 0.5 });
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x3a2c18, emissive: 0xffc36b, emissiveIntensity: 1.6, roughness: 0.5 });
  const shutterMats = [0x2f6a6b, 0x2c5d80, 0x7a4a2c].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
  const bannerMats = [['#8f2f2a', '#e2b25c'], ['#1f5f66', '#e2b25c'], ['#3b3f6b', '#d9c08a']]
    .map(([a, b]) => new THREE.MeshStandardMaterial({ map: bannerTexture(THREE, a, b), roughness: 0.9, side: THREE.DoubleSide }));
  const awningMats = [['#a63a30', '#f0e2c4'], ['#2f6a6b', '#f0e2c4'], ['#c58a2e', '#f0e2c4']]
    .map(([a, b]) => new THREE.MeshStandardMaterial({ map: awningTexture(THREE, a, b), roughness: 0.9 }));
  const signMats = ['A  →', '←  B']
    .map((t) => new THREE.MeshStandardMaterial({ map: signTexture(THREE, t), roughness: 0.8 }));
  const lampGlowTex = glowTexture(THREE);
  const doorFrameGeo = new THREE.BoxGeometry(1.5, 2.3, 0.08);
  const doorLeafGeo = new THREE.BoxGeometry(0.62, 2.02, 0.07);
  const doorLintelGeo = new THREE.BoxGeometry(1.85, 0.2, 0.16);
  const awningGeo = new THREE.BoxGeometry(1.95, 0.035, 0.9);
  const windowGlassGeo = new THREE.BoxGeometry(0.92, 1.12, 0.05);
  const windowSillGeo = new THREE.BoxGeometry(1.34, 0.09, 0.2);
  const windowLintelGeo = new THREE.BoxGeometry(1.32, 0.12, 0.12);
  const shutterGeo = new THREE.BoxGeometry(0.34, 1.14, 0.05);
  const lanternArmGeo = new THREE.BoxGeometry(0.05, 0.05, 0.28);
  const lanternLampGeo = new THREE.BoxGeometry(0.15, 0.22, 0.15);
  const bannerClothGeo = new THREE.PlaneGeometry(0.95, 1.9);
  const bannerRodGeo = new THREE.BoxGeometry(1.15, 0.05, 0.05);
  const signBoardGeo = new THREE.BoxGeometry(1.15, 0.52, 0.05);
  // Ordered spawn details first, then extras, so quality can show the first N.
  const dressing = [];

  function hash3(a, b, c) {
    const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function dressAnchor(px, pz, rotY) {
    const g = new THREE.Group();
    g.position.set(px, 0, pz);
    g.rotation.y = rotY;
    dress.add(g);
    return g;
  }
  function addDoor(px, pz, rotY, variant, awning) {
    const g = dressAnchor(px, pz, rotY);
    const frame = new THREE.Mesh(doorFrameGeo, doorFrameMat);
    frame.position.set(0, 1.15, 0.035);
    const leafMat = (variant % 4 === 1) ? blueDoorMat : doorMat;
    const leafL = new THREE.Mesh(doorLeafGeo, leafMat);
    leafL.position.set(-0.33, 1.05, 0.075);
    const leafR = leafL.clone();
    leafR.position.x = 0.33;
    const lintel = new THREE.Mesh(doorLintelGeo, doorFrameMat);
    lintel.position.set(0, 2.42, 0.07);
    for (const m of [frame, leafL, leafR, lintel]) m.castShadow = true;
    g.add(frame, leafL, leafR, lintel);
    if (awning) {
      const aw = new THREE.Mesh(awningGeo, awningMats[variant % awningMats.length]);
      aw.position.set(0, 2.74, 0.44);
      aw.scale.set(1.12, 1.2, 1.35);
      aw.rotation.x = 0.3;
      aw.castShadow = true;
      g.add(aw);
    }
    dressing.push(g);
  }
  function addWindow(px, pz, rotY, variant) {
    const g = dressAnchor(px, pz, rotY);
    const glass = new THREE.Mesh(windowGlassGeo, glassMat);
    glass.position.set(0, 2.4, 0.035);
    const sill = new THREE.Mesh(windowSillGeo, doorFrameMat);
    sill.position.set(0, 1.8, 0.085);
    const lintel = new THREE.Mesh(windowLintelGeo, doorFrameMat);
    lintel.position.set(0, 3.0, 0.05);
    const shutter = new THREE.Mesh(shutterGeo, shutterMats[variant % shutterMats.length]);
    shutter.position.set(-0.65, 2.4, 0.06);
    const shR = shutter.clone();
    shR.position.x = 0.65;
    g.add(glass, sill, lintel, shutter, shR);
    dressing.push(g);
  }
  function addLantern(px, pz, rotY) {
    const g = dressAnchor(px, pz, rotY);
    const arm = new THREE.Mesh(lanternArmGeo, ironMat);
    arm.position.set(0, 3.14, 0.14);
    const lamp = new THREE.Mesh(lanternLampGeo, lampMat);
    lamp.position.set(0, 2.96, 0.25);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: lampGlowTex, color: 0xffcf8a, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    glow.position.set(0, 2.96, 0.28);
    glow.scale.setScalar(1.15);
    g.add(arm, lamp, glow);
    dressing.push(g);
  }
  function addBanner(px, pz, rotY, variant) {
    const g = dressAnchor(px, pz, rotY);
    const cloth = new THREE.Mesh(bannerClothGeo, bannerMats[variant % bannerMats.length]);
    cloth.position.set(0, 3.35, 0.05);
    const rod = new THREE.Mesh(bannerRodGeo, ironMat);
    rod.position.set(0, 4.33, 0.07);
    g.add(cloth, rod);
    dressing.push(g);
  }
  function addSign(px, pz, rotY, variant) {
    const g = dressAnchor(px, pz, rotY);
    const board = new THREE.Mesh(signBoardGeo, signMats[variant % signMats.length]);
    board.position.set(0, 2.95, 0.045);
    g.add(board);
    dressing.push(g);
  }
  // Market stall: two wooden posts, a striped canvas awning with a hanging
  // valance, and a crate counter with clay pots.
  const stallPostMat = new THREE.MeshStandardMaterial({ map: woodTexture(THREE), color: 0x8c6a44, roughness: 0.92 });
  const stallCounterMat = new THREE.MeshStandardMaterial({ map: crateTexture(THREE), roughness: 0.9 });
  const potMat = new THREE.MeshStandardMaterial({ color: 0xb1683f, roughness: 0.85 });
  const stallPostGeo = new THREE.CylinderGeometry(0.035, 0.045, 2.35, 6);
  const stallValanceGeo = new THREE.BoxGeometry(2.12, 0.2, 0.03);
  const stallCounterGeo = new THREE.BoxGeometry(1.6, 0.66, 0.48);
  function addStall(px, pz, rotY, variant) {
    const g = dressAnchor(px, pz, rotY);
    for (const sx of [-0.86, 0.86]) {
      const post = new THREE.Mesh(stallPostGeo, stallPostMat);
      post.position.set(sx, 1.17, 0.92);
      post.castShadow = true;
      g.add(post);
    }
    const canopy = new THREE.Mesh(awningGeo, awningMats[variant % awningMats.length]);
    canopy.position.set(0, 2.32, 0.46);
    canopy.rotation.x = 0.32;
    canopy.scale.set(1.08, 1.25, 1.35);
    canopy.castShadow = true;
    const valance = new THREE.Mesh(stallValanceGeo, awningMats[variant % awningMats.length]);
    valance.position.set(0, 1.93, 1.02);
    valance.castShadow = true;
    g.add(canopy, valance);
    const counter = new THREE.Mesh(stallCounterGeo, stallCounterMat);
    counter.position.set(0, 0.33, 0.62);
    counter.castShadow = true;
    counter.receiveShadow = true;
    g.add(counter);
    for (const [x, s] of [[-0.46, 0.15], [0.4, 0.12]]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(s, s * 0.72, s * 1.7, 8), potMat);
      pot.position.set(x, 0.66 + s * 0.85, 0.62);
      pot.castShadow = true;
      g.add(pot);
    }
    // The counter is solid: bullets and bodies stop at it instead of passing through.
    const counterX = px + Math.sin(rotY) * 0.62;
    const counterZ = pz + Math.cos(rotY) * 0.62;
    const cw = Math.abs(Math.cos(rotY)) * 1.6 + Math.abs(Math.sin(rotY)) * 0.48;
    const cd = Math.abs(Math.sin(rotY)) * 1.6 + Math.abs(Math.cos(rotY)) * 0.48;
    propBoxes.push({
      minX: counterX - cw / 2, maxX: counterX + cw / 2,
      minY: 0, maxY: 0.92,
      minZ: counterZ - cd / 2, maxZ: counterZ + cd / 2,
      prop: true, kind: 'wood', penScale: 0.45
    });
    blockNavBox(counterX, counterZ, cw, cd, 0.12);
    dressing.push(g);
  }
  const faces = [];
  function collectFace(px, pz, rotY, r, c, side) {
    faces.push({ px, pz, rotY, r, c, side, h: hash3(r, c, side) });
  }
  for (const b of wallBoxes) {
    for (let r = b.r; r < b.r + b.h; r++) {
      const eastX = MIN_X + (b.c + b.w) * CELL;
      if (isFloor(r, b.c + b.w)) collectFace(eastX, cellCenter(r, b.c).z, Math.PI / 2, r, b.c + b.w, 1);
      const westX = MIN_X + b.c * CELL;
      if (isFloor(r, b.c - 1)) collectFace(westX, cellCenter(r, b.c).z, -Math.PI / 2, r, b.c - 1, 2);
    }
    for (let c = b.c; c < b.c + b.w; c++) {
      const southZ = MIN_Z + (b.r + b.h) * CELL;
      if (isFloor(b.r + b.h, c)) collectFace(cellCenter(b.r, c).x, southZ, 0, b.r + b.h, c, 3);
      const northZ = MIN_Z + b.r * CELL;
      if (isFloor(b.r - 1, c)) collectFace(cellCenter(b.r, c).x, northZ, Math.PI, b.r - 1, c, 4);
    }
  }
  faces.sort((a, b) => a.h - b.h);
  let faceIndex = 0;
  const nextFace = () => {
    const f = faces[faceIndex++];
    if (f) f.used = true;
    return f;
  };
  // Spawn courtyards come first so they keep a few details on lower settings.
  for (const anchor of [tSpawn, ctSpawn]) {
    const near = faces
      .filter((f) => !f.used)
      .map((f) => ({ f, d: Math.hypot(f.px - anchor.x, f.pz - anchor.z) }))
      .filter((e) => e.d > 4 && e.d < 20)
      .sort((a, b) => a.d - b.d)
      .map((e) => e.f);
    const picks = [near[0], near[3], near[6]];
    if (picks[0]) { picks[0].used = true; addBanner(picks[0].px, picks[0].pz, picks[0].rotY, picks[0].r + picks[0].c); }
    if (picks[1]) { picks[1].used = true; addLantern(picks[1].px, picks[1].pz, picks[1].rotY); }
    if (picks[2]) { picks[2].used = true; addDoor(picks[2].px, picks[2].pz, picks[2].rotY, picks[2].r + picks[2].c, true); }
  }
  // The rest is spread across the map by hash, in small numbers.
  for (const [kind, count] of [['door', 2], ['window', 4], ['banner', 2], ['lantern', 3], ['sign', 2]]) {
    for (let i = 0; i < count; i++) {
      const f = nextFace();
      if (!f) break;
      const variant = f.r + f.c + f.side;
      if (kind === 'door') addDoor(f.px, f.pz, f.rotY, variant, false);
      else if (kind === 'window') addWindow(f.px, f.pz, f.rotY, variant);
      else if (kind === 'banner') addBanner(f.px, f.pz, f.rotY, variant);
      else if (kind === 'lantern') addLantern(f.px, f.pz, f.rotY);
      else addSign(f.px, f.pz, f.rotY, variant);
    }
  }

  // Market stalls with striped canopies near T spawn, mid and CT spawn.
  for (const anchor of [tSpawn, { x: -9.8, z: -30 }, ctSpawn]) {
    const near = faces
      .filter((f) => !f.used)
      .map((f) => ({ f, d: Math.hypot(f.px - anchor.x, f.pz - anchor.z) }))
      .filter((e) => e.d > 4.5 && e.d < 16)
      .sort((a, b) => a.d - b.d)
      .map((e) => e.f);
    const pick = near[1] || near[0];
    if (pick) {
      pick.used = true;
      addStall(pick.px, pick.pz, pick.rotY, pick.r + pick.c);
    }
  }

  // Rusty steel barrels tucked against walls at the sites, spawns and mid.
  const barrelGeo = new THREE.CylinderGeometry(0.28, 0.3, 0.86, 12, 1, false);
  const barrelMats = [
    new THREE.MeshStandardMaterial({ map: barrelTexture(THREE, '#3f6d8f', '#d8c28a'), roughness: 0.62, metalness: 0.35 }),
    new THREE.MeshStandardMaterial({ map: barrelTexture(THREE, '#8a3f2c', '#d8c28a'), roughness: 0.64, metalness: 0.32 }),
    new THREE.MeshStandardMaterial({ map: barrelTexture(THREE, '#5f6b45', '#d8c28a'), roughness: 0.66, metalness: 0.3 })
  ];
  const barrelLidMat = new THREE.MeshStandardMaterial({ color: 0x4a443a, roughness: 0.55, metalness: 0.45 });
  const barrelLidGeo = new THREE.CylinderGeometry(0.285, 0.285, 0.035, 12);
  function addBarrel(px, pz, rotY, variant) {
    const bx = px + Math.sin(rotY) * 0.42;
    const bz = pz + Math.cos(rotY) * 0.42;
    if (solidAt(bx, bz)) return false;
    const g = new THREE.Group();
    g.position.set(bx, 0.43, bz);
    g.name = 'barrel';
    const drum = new THREE.Mesh(barrelGeo, barrelMats[variant % barrelMats.length]);
    drum.castShadow = true;
    drum.receiveShadow = true;
    const lid = new THREE.Mesh(barrelLidGeo, barrelLidMat);
    lid.position.y = 0.43;
    lid.castShadow = true;
    g.add(drum, lid);
    group.add(g);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(bx, 0.014, bz);
    shadow.renderOrder = 1;
    group.add(shadow);
    // Solid steel drum: blocks shots and stops bodies walking through it.
    propBoxes.push({
      minX: bx - 0.3, maxX: bx + 0.3,
      minY: 0, maxY: 0.89,
      minZ: bz - 0.3, maxZ: bz + 0.3,
      prop: true, kind: 'metal', penScale: 0.7
    });
    blockNavBox(bx, bz, 0.56, 0.56, 0.1);
    return true;
  }
  let barrelCount = 0;
  for (const anchor of [tSpawn, ctSpawn, { x: 28.05, z: -63 }, { x: -38.95, z: -68 }, { x: -9.8, z: -30 }, { x: 34, z: -46 }]) {
    const near = faces
      .filter((f) => !f.used)
      .map((f) => ({ f, d: Math.hypot(f.px - anchor.x, f.pz - anchor.z) }))
      .filter((e) => e.d > 3 && e.d < 13)
      .sort((a, b) => a.d - b.d)
      .map((e) => e.f);
    let placed = 0;
    for (const f of near) {
      if (placed >= 2) break;
      f.used = true;
      if (addBarrel(f.px, f.pz, f.rotY, barrelCount)) { barrelCount++; placed++; }
    }
  }

  // --- Small site set dressing: sandbags, leaning planks, overhead wires -----
  // Everything here is instanced or a single line batch, so the whole set adds
  // only a few draw calls even on a phone.
  const propStats = { sandbagStacks: 0, sandbags: 0, planks: 0, wires: 0 };
  {
    // Sandbag wall: fat canvas bags laid 3 + 2 + 1 against the wall.
    const bagMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 });
    const bagGeo = new THREE.IcosahedronGeometry(1, 1);
    {
      const p = bagGeo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i);
        const squish = 1 - Math.min(1, Math.abs(y)) * 0.22;
        p.setXYZ(i, p.getX(i) * 0.34 * squish, y * 0.145, p.getZ(i) * 0.22 * squish);
      }
      bagGeo.computeVertexNormals();
    }
    const bagSlots = [];
    const bagRnd = seeded(6217);
    const stackAnchors = [
      { x: 28.2, z: -63.0, r: 5.8, n: 2 },
      { x: -39.0, z: -68.0, r: 6.8, n: 2 },
      { x: -9.8, z: -31.0, r: 6.5, n: 1 },
      { x: 8.9, z: -55.8, r: 7.5, n: 2 },
      { x: 35.0, z: -44.0, r: 7.5, n: 1 },
      { x: -17.4, z: 21.9, r: 6.5, n: 1 }
    ];
    for (const anchor of stackAnchors) {
      const cand = faces
        .filter((f) => !f.used)
        .map((f) => ({ f, d: Math.hypot(f.px - anchor.x, f.pz - anchor.z) }))
        .filter((e) => e.d > 2.8 && e.d < anchor.r)
        .sort((a, b) => a.d - b.d);
      let placed = 0;
      for (const { f } of cand) {
        if (placed >= anchor.n) break;
        const nx = Math.sin(f.rotY), nz = Math.cos(f.rotY);
        const tx = Math.cos(f.rotY), tz = -Math.sin(f.rotY);
        const cx = f.px + nx * 0.52, cz = f.pz + nz * 0.52;
        // The lane in front of the stack must stay open.
        if (solidAt(cx + nx * 0.7, cz + nz * 0.7)) continue;
        if (Math.hypot(cx - anchor.x, cz - anchor.z) < 2.6) continue;
        f.used = true;
        const rows = [
          [-0.47, 0, 0], [0, 0, 0], [0.47, 0, 0],
          [-0.235, 1, 0.015], [0.235, 1, 0.015],
          [0, 2, 0.03]
        ];
        for (const [across, row, back] of rows) {
          const jitter = (bagRnd() - 0.5) * 0.05;
          bagSlots.push({
            x: cx + tx * (across + jitter) + nx * back,
            y: 0.135 + row * 0.235,
            z: cz + tz * (across + jitter) + nz * back,
            ry: f.rotY + (bagRnd() - 0.5) * 0.14,
            rz: (bagRnd() - 0.5) * 0.08,
            sx: 0.94 + bagRnd() * 0.12,
            tone: 0.82 + bagRnd() * 0.2
          });
        }
        const halfW = 0.85;
        const hx = Math.abs(tx) * halfW + Math.abs(nx) * 0.34;
        const hz = Math.abs(tz) * halfW + Math.abs(nz) * 0.34;
        propBoxes.push({
          minX: cx - hx, maxX: cx + hx, minY: 0, maxY: 0.72, minZ: cz - hz, maxZ: cz + hz,
          prop: true, kind: 'sand', penScale: 0.25
        });
        blockNavBox(cx, cz, hx * 2 + 0.2, hz * 2 + 0.2, 0.12);
        propStats.sandbagStacks++;
        placed++;
      }
    }
    propStats.sandbags = bagSlots.length;
    if (bagSlots.length) {
      const bags = new THREE.InstancedMesh(bagGeo, bagMat, bagSlots.length);
      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      bagSlots.forEach((b, i) => {
        dummy.position.set(b.x, b.y, b.z);
        dummy.rotation.set(0, b.ry, b.rz);
        dummy.scale.set(b.sx, 1, 1.04);
        dummy.updateMatrix();
        bags.setMatrixAt(i, dummy.matrix);
        col.setRGB(0.63 * b.tone, 0.55 * b.tone, 0.41 * b.tone);
        bags.setColorAt(i, col);
      });
      bags.instanceMatrix.needsUpdate = true;
      if (bags.instanceColor) bags.instanceColor.needsUpdate = true;
      bags.name = 'sandbags';
      bags.castShadow = true;
      bags.receiveShadow = true;
      group.add(bags);
    }

    // Loose planks: some leaning on the walls, a few lying flat on the sand.
    const plankMat = new THREE.MeshStandardMaterial({ map: woodTexture(THREE), color: 0xd8b98c, roughness: 0.93 });
    const plankSlots = [];
    const plankRnd = seeded(8123);
    for (const f of faces) {
      if (plankSlots.length >= 14) break;
      if (f.used || plankRnd() > 0.1) continue;
      const nx = Math.sin(f.rotY), nz = Math.cos(f.rotY);
      const tx = Math.cos(f.rotY), tz = -Math.sin(f.rotY);
      const h = 1.5 + plankRnd() * 0.7;
      const lean = 0.16 + plankRnd() * 0.1;
      const side = (plankRnd() - 0.5) * 2.2;
      const cx = f.px + nx * (0.06 + Math.sin(lean) * h / 2) + tx * side;
      const cz = f.pz + nz * (0.06 + Math.sin(lean) * h / 2) + tz * side;
      if (solidAt(cx + nx * 0.3, cz + nz * 0.3)) continue;
      f.used = true;
      plankSlots.push({ x: cx, z: cz, ry: f.rotY + (plankRnd() - 0.5) * 0.5, h, w: 0.16 + plankRnd() * 0.08, lean, roll: (plankRnd() - 0.5) * 0.1 });
    }
    for (const anchor of [tSpawn, { x: 28.2, z: -63.0 }, { x: -39.0, z: -68.0 }, { x: 8.9, z: -55.8 }]) {
      if (plankSlots.length >= 20) break;
      const cand = faces.filter((f) => !f.used)
        .map((f) => ({ f, d: Math.hypot(f.px - anchor.x, f.pz - anchor.z) }))
        .filter((e) => e.d > 2.2 && e.d < 6).sort((a, b) => a.d - b.d)[0];
      if (!cand) continue;
      const f = cand.f;
      f.used = true;
      const nx = Math.sin(f.rotY), nz = Math.cos(f.rotY);
      const tx = Math.cos(f.rotY), tz = -Math.sin(f.rotY);
      plankSlots.push({ x: f.px + nx * 1.15 + tx * 0.5, z: f.pz + nz * 1.15 + tz * 0.5, ry: f.rotY + 1.3, h: 1.6 + plankRnd() * 0.5, w: 0.17 + plankRnd() * 0.07, lean: 0, roll: 0, flat: true });
    }
    propStats.planks = plankSlots.length;
    if (plankSlots.length) {
      const planks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), plankMat, plankSlots.length);
      const dummy = new THREE.Object3D();
      plankSlots.forEach((pl, i) => {
        dummy.position.set(pl.x, pl.flat ? 0.024 : pl.h / 2 - 0.03, pl.z);
        dummy.rotation.set(0, pl.ry, 0);
        if (pl.flat) {
          dummy.scale.set(pl.w, 0.045, pl.h);
        } else {
          dummy.rotateX(-pl.lean);
          dummy.rotateZ(pl.roll);
          dummy.scale.set(pl.w, pl.h, 0.045);
        }
        dummy.updateMatrix();
        planks.setMatrixAt(i, dummy.matrix);
      });
      planks.instanceMatrix.needsUpdate = true;
      planks.name = 'planks';
      planks.castShadow = true;
      planks.receiveShadow = true;
      group.add(planks);
    }

    // Sagging utility cables strung wall to wall across the lanes.
    const wirePts = [];
    const wireRnd = seeded(4499);
    const seenPair = new Set();
    const wireFaces = faces.slice().sort((a, b) => a.h - b.h);
    for (const f of wireFaces) {
      if (propStats.wires >= 16) break;
      const nx = Math.sin(f.rotY), nz = Math.cos(f.rotY);
      let len = 0;
      for (let t = 0.7; t <= 16; t += 0.35) {
        if (solidAt(f.px + nx * t, f.pz + nz * t)) { len = t - 0.06; break; }
      }
      if (len < 4.4) continue;
      const sx = f.px + nx * 0.08, sz = f.pz + nz * 0.08;
      const ex = f.px + nx * len, ez = f.pz + nz * len;
      const key = [`${Math.round(sx)},${Math.round(sz)}`, `${Math.round(ex)},${Math.round(ez)}`].sort().join('|');
      if (seenPair.has(key)) continue;
      seenPair.add(key);
      propStats.wires++;
      const yA = 3.5 + wireRnd() * 0.9, yB = 3.5 + wireRnd() * 0.9;
      const sag = 0.45 + wireRnd() * 0.5;
      const segs = 8;
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs, t1 = (i + 1) / segs;
        for (const t of [t0, t1]) {
          wirePts.push(
            sx + (ex - sx) * t,
            yA + (yB - yA) * t - sag * 4 * t * (1 - t),
            sz + (ez - sz) * t
          );
        }
      }
    }
    if (wirePts.length) {
      const wireGeo = new THREE.BufferGeometry();
      wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePts, 3));
      const wires = new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x1d1a16, transparent: true, opacity: 0.8 }));
      wires.name = 'wires';
      wires.frustumCulled = false;
      group.add(wires);
    }
  }

  // Small stones and rubble along the wall bases. High quality shows the full
  // set in one instanced draw; lower settings show fewer or none.
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xa58a62, roughness: 1, flatShading: true });
  const rockCount = 110;
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), rockMat, rockCount);
  const rockDummy = new THREE.Object3D();
  let rockPlaced = 0;
  for (let attempt = 0; attempt < 8000 && rockPlaced < rockCount; attempt++) {
    const r = Math.floor(Math.random() * ROWS);
    const c = Math.floor(Math.random() * COLS);
    if (!isFloor(r, c)) continue;
    let nearWall = false;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (!isFloor(r + dr, c + dc)) nearWall = true;
    }
    if (!nearWall) continue;
    const p = cellCenter(r, c);
    const x = p.x + (Math.random() - 0.5) * 0.36;
    const z = p.z + (Math.random() - 0.5) * 0.36;
    if (solidAt(x, z)) continue;
    const size = 0.045 + Math.random() * 0.1;
    rockDummy.position.set(x, size * 0.45, z);
    rockDummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    rockDummy.scale.set(size * (0.8 + Math.random() * 0.6), size * 0.6, size * (0.8 + Math.random() * 0.6));
    rockDummy.updateMatrix();
    rocks.setMatrixAt(rockPlaced++, rockDummy.matrix);
  }
  rocks.count = rockPlaced;
  rocks.instanceMatrix.needsUpdate = true;
  rocks.name = 'pebbles';
  group.add(rocks);

  // --- Navigation graph -------------------------------------------------------
  // Dense waypoints are only used by patrol/flank selection; findPath itself
  // runs A* directly on the walkable mask, which keeps routes valid everywhere.
  const navNodes = [];
  function addNavNode(x, z) {
    const c = Math.floor((x - MIN_X) / CELL);
    const r = Math.floor((z - MIN_Z) / CELL);
    if (!navPassable(r, c)) return;
    for (const node of navNodes) {
      if ((node.x - x) ** 2 + (node.z - z) ** 2 < 2.25) return;
    }
    navNodes.push({ x, z });
  }

  for (let r = 4; r < ROWS - 4; r += 8) {
    for (let c = 4; c < COLS - 4; c += 8) {
      if (!navPassable(r, c) || openNeighbors(r, c) < 5) continue;
      const p = cellCenter(r, c);
      addNavNode(p.x, p.z);
    }
  }
  for (const p of [spawn, ...botSpawns, ...tBotSpawns, ...sites]) addNavNode(p.x, p.z);
  for (const plan of Object.values(tactical)) {
    for (const p of [...plan.holds, ...plan.guards, ...plan.flank, plan.cutoff]) addNavNode(p.x, p.z);
  }
  for (const plan of Object.values(tacticalT)) {
    for (const p of [plan.mainStage, plan.supportStage, plan.lurkStage, plan.mainAttack, plan.lurkAttack, ...plan.postHolds]) addNavNode(p.x, p.z);
  }

  const DIRS = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]
  ];

  function createHeap() {
    const items = [];
    return {
      push(index, f) {
        items.push({ index, f });
        let n = items.length - 1;
        while (n > 0) {
          const p = (n - 1) >> 1;
          if (items[p].f <= items[n].f) break;
          const tmp = items[p]; items[p] = items[n]; items[n] = tmp;
          n = p;
        }
      },
      pop() {
        if (!items.length) return -1;
        const top = items[0];
        const last = items.pop();
        if (items.length) {
          items[0] = last;
          let n = 0;
          for (;;) {
            const l = n * 2 + 1;
            const r = l + 1;
            let smallest = n;
            if (l < items.length && items[l].f < items[smallest].f) smallest = l;
            if (r < items.length && items[r].f < items[smallest].f) smallest = r;
            if (smallest === n) break;
            const tmp = items[smallest]; items[smallest] = items[n]; items[n] = tmp;
            n = smallest;
          }
        }
        return top.index;
      },
      get size() { return items.length; }
    };
  }

  function gridLineClear(r1, c1, r2, c2) {
    const dr = r2 - r1;
    const dc = c2 - c1;
    const steps = Math.max(2, Math.ceil(Math.hypot(dr, dc) * 4));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = Math.round(r1 + dr * t);
      const c = Math.round(c1 + dc * t);
      if (!navPassable(r, c)) return false;
    }
    return true;
  }

  function segmentClearForBot(ax, az, bx, bz) {
    const radius = 0.42;
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 1e-4) return true;
    const steps = Math.max(2, Math.ceil(len / 0.22));
    const r2 = radius * radius - 1e-6;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = ax + dx * t;
      const z = az + dz * t;
      if (circleHitsSolid(x, z, radius)) return false;
      for (const c of propBoxes) {
        const cx = clamp(x, c.minX, c.maxX);
        const cz = clamp(z, c.minZ, c.maxZ);
        const ddx = x - cx;
        const ddz = z - cz;
        if (ddx * ddx + ddz * ddz < r2) return false;
      }
    }
    return true;
  }

  function findPath(fromX, fromZ, toX, toZ) {
    if (!Number.isFinite(fromX) || !Number.isFinite(fromZ) || !Number.isFinite(toX) || !Number.isFinite(toZ)) return [];
    const s = nearestFloorCell(
      Math.floor((fromZ - MIN_Z) / CELL),
      Math.floor((fromX - MIN_X) / CELL),
      false
    );
    const g = nearestFloorCell(
      Math.floor((toZ - MIN_Z) / CELL),
      Math.floor((toX - MIN_X) / CELL),
      false
    );
    const start = s.r * COLS + s.c;
    const goal = g.r * COLS + g.c;
    const goalPoint = cellCenter(g.r, g.c);
    if (start === goal) {
      const out = [{ x: goalPoint.x, z: goalPoint.z }];
      if (!solidAt(toX, toZ)
        && segmentClearForBot(goalPoint.x, goalPoint.z, toX, toZ)
        && Math.hypot(goalPoint.x - toX, goalPoint.z - toZ) > 0.2) {
        out.push({ x: toX, z: toZ });
      }
      return out;
    }

    const total = ROWS * COLS;
    const gScore = new Float32Array(total).fill(Infinity);
    const cameFrom = new Int32Array(total).fill(-1);
    const closed = new Uint8Array(total);
    const open = createHeap();
    gScore[start] = 0;
    open.push(start, Math.hypot(s.r - g.r, s.c - g.c));
    let found = false;

    while (open.size) {
      const current = open.pop();
      if (current === goal) { found = true; break; }
      if (closed[current]) continue;
      closed[current] = 1;
      const cr = Math.floor(current / COLS);
      const cc = current % COLS;
      for (const [dr, dc, cost] of DIRS) {
        const nr = cr + dr;
        const nc = cc + dc;
        if (!navPassable(nr, nc)) continue;
        if (dr && dc && (!navPassable(cr + dr, cc) || !navPassable(cr, cc + dc))) continue;
        const next = nr * COLS + nc;
        if (closed[next]) continue;
        const tentative = gScore[current] + cost;
        if (tentative < gScore[next]) {
          cameFrom[next] = current;
          gScore[next] = tentative;
          open.push(next, tentative + Math.hypot(nr - g.r, nc - g.c));
        }
      }
    }

    if (!found) return [{ x: goalPoint.x, z: goalPoint.z }];

    const cells = [];
    let current = goal;
    while (current !== -1) {
      cells.push({ r: Math.floor(current / COLS), c: current % COLS });
      if (current === start) break;
      current = cameFrom[current];
    }
    cells.reverse();

    const points = [];
    let i = 0;
    while (i < cells.length - 1) {
      let j = cells.length - 1;
      for (; j > i + 1; j--) {
        if (!gridLineClear(cells[i].r, cells[i].c, cells[j].r, cells[j].c)) continue;
        const a = cellCenter(cells[i].r, cells[i].c);
        const b = cellCenter(cells[j].r, cells[j].c);
        if (segmentClearForBot(a.x, a.z, b.x, b.z)) break;
      }
      const p = cellCenter(cells[j].r, cells[j].c);
      points.push({ x: p.x, z: p.z });
      i = j;
    }
    if (!points.length) points.push({ x: goalPoint.x, z: goalPoint.z });

    const last = points[points.length - 1];
    const targetCell = {
      r: Math.floor((toZ - MIN_Z) / CELL),
      c: Math.floor((toX - MIN_X) / CELL)
    };
    if (!solidAt(toX, toZ)
      && inBounds(targetCell.r, targetCell.c)
      && navPassable(targetCell.r, targetCell.c)
      && segmentClearForBot(last.x, last.z, toX, toZ)
      && Math.hypot(last.x - toX, last.z - toZ) > 0.2) {
      points.push({ x: toX, z: toZ });
    }
    return points;
  }

  // --- Collision, ground and ray helpers --------------------------------------
  const WALL_SOLID = { wall: true, minY: 0, maxY: WALL_H };

  function collidesAt(x, z, radius, feetY, height) {
    if (circleHitsSolid(x, z, radius)) return WALL_SOLID;
    for (const c of propBoxes) {
      if (feetY + height <= c.minY + 0.02 || feetY >= c.maxY - 0.02) continue;
      const cx = clamp(x, c.minX, c.maxX);
      const cz = clamp(z, c.minZ, c.maxZ);
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < radius * radius - 1e-6) return c;
    }
    return null;
  }

  function move(pos, dx, dz, radius, height) {
    let x = pos.x;
    let z = pos.z;
    let blockedX = false;
    let blockedZ = false;
    const nx = x + dx;
    if (!collidesAt(nx, z, radius, pos.y, height)) x = nx;
    else blockedX = true;
    const nz = z + dz;
    if (!collidesAt(x, nz, radius, pos.y, height)) z = nz;
    else blockedZ = true;
    return { x, z, blockedX, blockedZ };
  }

  function groundAt(x, z, feetY) {
    let top = 0;
    for (const c of propBoxes) {
      if (x + 0.01 < c.minX || x - 0.01 > c.maxX || z + 0.01 < c.minZ || z - 0.01 > c.maxZ) continue;
      if (c.maxY <= feetY + 0.45 && c.maxY > top) top = c.maxY;
    }
    return top;
  }

  // 2D grid DDA: intervals along a horizontal unit direction where the ray is
  // inside solid cells. Distances are in metres of horizontal travel.
  function wallIntervalsAlong(ox, oz, ux, uz, maxS) {
    const out = [];
    let c = Math.floor((ox - MIN_X) / CELL);
    let r = Math.floor((oz - MIN_Z) / CELL);
    const stepC = ux > 0 ? 1 : ux < 0 ? -1 : 0;
    const stepR = uz > 0 ? 1 : uz < 0 ? -1 : 0;
    let tMaxX, tMaxZ, tDeltaX, tDeltaZ;
    if (stepC !== 0) {
      const nextX = MIN_X + (stepC > 0 ? c + 1 : c) * CELL;
      tMaxX = (nextX - ox) / ux;
      tDeltaX = Math.abs(CELL / ux);
    } else { tMaxX = Infinity; tDeltaX = Infinity; }
    if (stepR !== 0) {
      const nextZ = MIN_Z + (stepR > 0 ? r + 1 : r) * CELL;
      tMaxZ = (nextZ - oz) / uz;
      tDeltaZ = Math.abs(CELL / uz);
    } else { tMaxZ = Infinity; tDeltaZ = Infinity; }
    let s = 0;
    let solidStart = -1;
    let guard = 0;
    while (guard++ < 6000) {
      const inside = !inBounds(r, c) || solid[r][c] === 1;
      if (inside && solidStart < 0) solidStart = s;
      if (!inside && solidStart >= 0) { out.push({ s0: solidStart, s1: s }); solidStart = -1; }
      let next;
      if (tMaxX < tMaxZ) { next = tMaxX; tMaxX += tDeltaX; c += stepC; }
      else { next = tMaxZ; tMaxZ += tDeltaZ; r += stepR; }
      if (next > maxS) {
        if (solidStart >= 0) { out.push({ s0: solidStart, s1: maxS }); solidStart = -1; }
        break;
      }
      s = next;
    }
    return out;
  }

  // Entry distance (horizontal metres) into the first solid cell, or Infinity.
  function wallEntry(ox, oz, ux, uz, maxDist) {
    if (solidAt(ox, oz)) return 0;
    const ivs = wallIntervalsAlong(ox, oz, ux, uz, maxDist);
    return ivs.length ? ivs[0].s0 : Infinity;
  }

  // Slab test that returns the solid interval [t0, t1] along a ray.
  function rayBoxSpan(ox, oy, oz, dx, dy, dz, maxDist, box) {
    let tmin = 0;
    let tmax = maxDist;
    const axes = [
      [ox, dx, box.minX, box.maxX],
      [oy, dy, box.minY, box.maxY],
      [oz, dz, box.minZ, box.maxZ]
    ];
    for (let i = 0; i < 3; i++) {
      const o = axes[i][0];
      const d = axes[i][1];
      const lo = axes[i][2];
      const hi = axes[i][3];
      if (Math.abs(d) < 1e-8) {
        if (o < lo || o > hi) return null;
        continue;
      }
      let t1 = (lo - o) / d;
      let t2 = (hi - o) / d;
      if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) return null;
    }
    return { t0: tmin, t1: tmax };
  }

  function raycast(ox, oy, oz, dx, dy, dz, maxDist, wallsOnly = false) {
    let best = maxDist;
    let hit = null;
    let wallHit = false;
    if (!wallsOnly) {
      for (const c of propBoxes) {
        const t = rayBox(ox, oy, oz, dx, dy, dz, best, c);
        if (t < best) { best = t; hit = c; wallHit = false; }
      }
    }
    const hlen = Math.hypot(dx, dz);
    if (hlen > 1e-6) {
      const ux = dx / hlen;
      const uz = dz / hlen;
      const entry = wallEntry(ox, oz, ux, uz, best * hlen);
      if (entry < Infinity) {
        const t = entry / hlen;
        if (t < best) { best = t; hit = null; wallHit = true; }
      }
    }
    if (!hit && !wallHit) return null;
    return {
      dist: best,
      x: ox + dx * best,
      y: oy + dy * best,
      z: oz + dz * best,
      box: hit,
      wall: wallHit
    };
  }

  // --- Bullet penetration (wallbangs) -----------------------------------------
  // Marches the bullet through solid wall cells and props. Every metre of wall
  // costs 1.0; crates cost 0.45 per metre and metal 0.8 per metre. The bullet
  // stops where the cumulative cost reaches the weapon's penetration budget.
  // Returns the distance the bullet travels and the wall cost before any point.
  function traceBullet(ox, oy, oz, dx, dy, dz, maxDist, budget) {
    const limit = Math.max(0, maxDist);
    const cap = Math.max(0, Number.isFinite(budget) ? budget : 0);
    const raw = [];
    const hlen = Math.hypot(dx, dz);
    if (hlen > 1e-6) {
      const ux = dx / hlen;
      const uz = dz / hlen;
      const ivs = wallIntervalsAlong(ox, oz, ux, uz, limit * hlen);
      for (const iv of ivs) {
        const t0 = iv.s0 / hlen;
        const t1 = Math.min(limit, iv.s1 / hlen);
        if (t1 > t0) raw.push({ t0, t1, w: 1, wall: true, box: null });
      }
    }
    for (const c of propBoxes) {
      const span = rayBoxSpan(ox, oy, oz, dx, dy, dz, limit, c);
      if (span && span.t1 > span.t0) raw.push({ t0: span.t0, t1: span.t1, w: c.penScale, wall: false, box: c });
    }
    raw.sort((a, b) => a.t0 - b.t0);

    let cost = 0;
    let stopDist = limit;
    let stopped = false;
    const spans = [];
    const impacts = [];
    for (const iv of raw) {
      if (stopped) break;
      impacts.push({ t: iv.t0, wall: iv.wall, box: iv.box });
      const add = (iv.t1 - iv.t0) * iv.w;
      if (cost + add > cap + 1e-6) {
        const remain = Math.max(0, cap - cost);
        stopDist = Math.min(limit, iv.t0 + remain / iv.w);
        spans.push({ t0: iv.t0, t1: stopDist, w: iv.w, c0: cost });
        cost = cap;
        stopped = true;
      } else {
        spans.push({ t0: iv.t0, t1: iv.t1, w: iv.w, c0: cost });
        cost += add;
      }
    }
    const keptImpacts = impacts.filter((imp) => imp.t <= stopDist + 1e-4);
    function costAt(dist) {
      let total = 0;
      for (const s of spans) {
        if (dist <= s.t0) break;
        total += (Math.min(dist, s.t1) - s.t0) * s.w;
      }
      return Math.max(0, total);
    }
    return { stopDist, stopped, impacts: keptImpacts, spans, costAt };
  }

  function canSee(ax, az, bx, bz, eyeA = 1.55, eyeB = 1.55) {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 1e-4) return true;
    const nx = dx / len;
    const nz = dz / len;
    const entry = wallEntry(ax, az, nx, nz, len);
    if (entry < len - 0.02) return false;
    const dy = (eyeB - eyeA) / len;
    for (const c of propBoxes) {
      const t = rayBox(ax, eyeA, az, nx, dy, nz, len, c);
      if (t < len - 0.02) return false;
    }
    return true;
  }

  // --- Validation -------------------------------------------------------------
  const warnings = [];
  for (const node of navNodes) if (solidAt(node.x, node.z)) warnings.push(`nav node inside wall at ${node.x},${node.z}`);
  for (const p of [spawn, ...botSpawns, ...tBotSpawns, ...sites]) {
    if (solidAt(p.x, p.z)) warnings.push(`spawn/site inside wall at ${p.x},${p.z}`);
  }
  for (const [area, plan] of Object.entries(tactical)) {
    for (const p of [...plan.holds, ...plan.guards, ...plan.flank, plan.cutoff]) {
      if (solidAt(p.x, p.z)) warnings.push(`${area} tactical spot inside wall at ${p.x},${p.z}`);
    }
  }
  for (const [area, plan] of Object.entries(tacticalT)) {
    for (const p of [plan.mainStage, plan.supportStage, plan.lurkStage, plan.mainAttack, plan.lurkAttack, ...plan.postHolds]) {
      if (solidAt(p.x, p.z)) warnings.push(`T ${area} tactical spot inside wall at ${p.x},${p.z}`);
    }
  }
  if (warnings.length && typeof console !== 'undefined') console.warn('[csgo world]', warnings.join('; '));

  // Graphics quality trims the scenery. Fog lives here too so every visual
  // tier value has one home.
  const QUALITY = {
    high:   { dress: 40, pebbles: 110, fronds: 9, mesas: 8,  towers: 40, bump: true,  clouds: 1,   dust: 420, fog: [85, 340], shadows: true },
    medium: { dress: 18, pebbles: 50,  fronds: 7, mesas: 6,  towers: 24, bump: false, clouds: 0.5, dust: 150, fog: [75, 260], shadows: false },
    low:    { dress: 6,  pebbles: 0,   fronds: 5, mesas: 4,  towers: 12, bump: false, clouds: 0,   dust: 0,   fog: [62, 200], shadows: false }
  };
  let currentQuality = null;
  function setQuality(quality) {
    const level = QUALITY[quality] ? quality : 'high';
    if (level === currentQuality) return QUALITY[level];
    currentQuality = level;
    const tier = QUALITY[level];
    for (let i = 0; i < dressing.length; i++) dressing[i].visible = i < tier.dress;
    rocks.count = Math.min(rockPlaced, tier.pebbles);
    palmFronds.count = tier.fronds * PALMS.length;
    mesaBodies.count = tier.mesas;
    townBodies.count = Math.min(townSlots.length, tier.towers);
    townRoofs.count = Math.min(townSlots.length, tier.towers);
    for (const entry of bumpEntries) {
      const next = tier.bump ? entry.map : null;
      if (entry.mat.bumpMap !== next) {
        entry.mat.bumpMap = next;
        entry.mat.needsUpdate = true;
      }
    }
    sky.material.uniforms.clouds.value = tier.clouds;
    dust.visible = tier.dust > 0;
    dust.geometry.setDrawRange(0, tier.dust);
    return tier;
  }
  function sceneryInfo() {
    return {
      quality: currentQuality,
      wallDressing: dressing.filter((o) => o.visible).length,
      pebbles: rocks.count,
      palmFronds: palmFronds.count / PALMS.length,
      mesas: mesaBodies.count,
      towers: townBodies.count,
      props: propStats,
      bump: bumpEntries.every((entry) => !!entry.mat.bumpMap),
      clouds: sky.material.uniforms.clouds.value,
      dust: dust.visible ? dust.geometry.drawRange.count : 0
    };
  }
  setQuality('high');

  return {
    group,
    colliders: propBoxes,
    wallRects,
    sights: propBoxes,
    sites,
    spawn,
    botSpawns,
    tBotSpawns,
    tactical,
    tacticalT,
    bounds: { minX: MIN_X, maxX: MAX_X, minZ: MIN_Z, maxZ: MAX_Z },
    info: {
      cols: COLS,
      rows: ROWS,
      cell: CELL,
      width: +MAP_W.toFixed(2),
      depth: +MAP_D.toFixed(2),
      hammerUnits: { x: Math.round(MAP_W / 0.0254), z: Math.round(MAP_D / 0.0254) },
      minX: MIN_X,
      maxX: MAX_X,
      minZ: MIN_Z,
      maxZ: MAX_Z,
      wallHeight: WALL_H,
      floorCells: floorCount,
      navCells: navCount,
      wallBoxes: wallBoxes.length,
      rockBoxes: fillBoxes.length,
      props: propBoxes.length
    },
    nav: { nodes: navNodes, findPath },
    move,
    groundAt,
    raycast,
    traceBullet,
    canSee,
    solidAt,
    setQuality,
    sceneryInfo,
    update(dt) {
      if (sky.material.uniforms.clouds.value > 0) sky.material.uniforms.time.value += dt;
      const n = dust.visible ? dust.geometry.drawRange.count : 0;
      if (n > 0) {
        const pos = dust.geometry.attributes.position;
        for (let i = 0; i < n; i++) {
          let y = pos.getY(i) + dt * 0.06;
          if (y > 4.6) y = 0.25;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      }
    }
  };
}
