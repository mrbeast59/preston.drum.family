// CSGO - Dust Protocol map, collision, ray tests and bot navigation.
// Dependency-free ES module: Three.js is passed in by the caller.

const MIN_X = -32;
const MIN_Z = -28;
const COLS = 64;
const ROWS = 52;
const WALL_H = 4.8;
const CELL = 1;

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

function segmentHitsBox(x1, z1, x2, z2, box) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  return rayBox(x1, 0.9, z1, dx, 0, dz, 1, box) < 1;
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
  tex.anisotropy = 4;
  return tex;
}

function sandTexture(THREE) {
  return makeTexture(THREE, 256, (ctx, s) => {
    ctx.fillStyle = '#c8ab7a';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      const r = Math.random() * 1.6 + 0.3;
      const shade = 0.04 + Math.random() * 0.1;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(90,70,42,${shade})` : `rgba(255,238,200,${shade * 0.9})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 22; i++) {
      ctx.strokeStyle = `rgba(120,95,60,${0.04 + Math.random() * 0.05})`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      const x = Math.random() * s;
      const y = Math.random() * s;
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + 30, y + 6, x + 50, y - 8, x + 90, y + 4);
      ctx.stroke();
    }
  }, 26, 22);
}

function brickTexture(THREE) {
  return makeTexture(THREE, 256, (ctx, s) => {
    ctx.fillStyle = '#b6986a';
    ctx.fillRect(0, 0, s, s);
    const courses = 4;
    const bw = 64;
    const bh = s / courses;
    for (let row = 0; row < courses; row++) {
      const offset = row % 2 ? bw / 2 : 0;
      for (let col = -1; col < s / bw + 1; col++) {
        const x = col * bw + offset;
        const y = row * bh;
        const tone = 0.03 + Math.random() * 0.09;
        ctx.fillStyle = Math.random() > 0.45 ? `rgba(255,240,205,${tone})` : `rgba(92,70,44,${tone})`;
        ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4);
      }
    }
    ctx.strokeStyle = 'rgba(92,72,46,.35)';
    ctx.lineWidth = 2;
    for (let row = 0; row <= courses; row++) {
      ctx.beginPath();
      ctx.moveTo(0, row * bh);
      ctx.lineTo(s, row * bh);
      ctx.stroke();
    }
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(70,52,32,${Math.random() * 0.07})`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
  }, 1, 1);
}

function woodTexture(THREE) {
  return makeTexture(THREE, 128, (ctx, s) => {
    ctx.fillStyle = '#8a6437';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = `rgba(50,32,14,${0.08 + Math.random() * 0.08})`;
      ctx.fillRect(0, (i * s) / 6 + 2, s, 2);
    }
    for (let i = 0; i < 240; i++) {
      ctx.strokeStyle = `rgba(60,38,16,${0.05 + Math.random() * 0.09})`;
      ctx.beginPath();
      const y = Math.random() * s;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(s * 0.3, y + 3, s * 0.6, y - 2, s, y + 1);
      ctx.stroke();
    }
  }, 1, 1);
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

function skyDome(THREE) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(220, 24, 12),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        top: { value: new THREE.Color(0x3d86c6) },
        mid: { value: new THREE.Color(0xcfe6f2) },
        bottom: { value: new THREE.Color(0xf3ddb7) }
      },
      vertexShader: 'varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec3 vPos; uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; void main() { float h = normalize(vPos).y; vec3 c = mix(bottom, mid, smoothstep(-0.08, 0.22, h)); c = mix(c, top, smoothstep(0.18, 0.75, h)); gl_FragColor = vec4(c, 1.0); }'
    })
  );
  mesh.name = 'sky';
  return mesh;
}

export function createWorld(THREE) {
  const group = new THREE.Group();
  group.name = 'dust-map';

  const colliders = [];
  const wallRects = [];
  const sightRects = [];

  // --- Carve the playable area out of solid rock -----------------------------
  const solid = Array.from({ length: ROWS }, () => Array(COLS).fill(1));

  function carve(x1, z1, x2, z2) {
    const c1 = Math.round(x1 - MIN_X);
    const c2 = Math.round(x2 - MIN_X);
    const r1 = Math.round(z1 - MIN_Z);
    const r2 = Math.round(z2 - MIN_Z);
    for (let r = Math.max(0, r1); r < Math.min(ROWS, r2); r++) {
      for (let c = Math.max(0, c1); c < Math.min(COLS, c2); c++) solid[r][c] = 0;
    }
  }

  carve(-10, 10, 10, 22);     // T spawn courtyard
  carve(-4, 2, 4, 12);        // mid corridor
  carve(-10, -10, 10, 2);     // top mid / catwalk plaza
  carve(6, -12, 16, -6);      // catwalk to A
  carve(10, -16, 18, 10);     // A long
  carve(6, 8, 26, 14);        // T to A long
  carve(14, -24, 28, -14);    // A site
  carve(14, -16, 20, -8);     // A ramp / firebox
  carve(24, -24, 30, -18);    // palace
  carve(8, -28, 18, -22);     // CT to A
  carve(-16, -16, -10, 10);   // B apartments
  carve(-26, 8, -6, 14);      // T to B apartments
  carve(-28, -24, -14, -14);  // B site
  carve(-20, -16, -14, -8);   // B short / underpass
  carve(-18, -28, -8, -22);   // CT to B
  carve(-10, -28, 10, -20);   // CT spawn
  carve(-6, -22, 6, -8);      // CT mid / jungle
  carve(-16, -10, -6, 2);     // B window connector

  // --- Merge solid cells into a handful of wall boxes ------------------------
  const used = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
  const boxes = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!solid[r][c] || used[r][c]) continue;
      let w = 1;
      while (c + w < COLS && solid[r][c + w] && !used[r][c + w]) w++;
      let h = 1;
      while (r + h < ROWS) {
        let full = true;
        for (let i = 0; i < w; i++) {
          if (!solid[r + h][c + i] || used[r + h][c + i]) { full = false; break; }
        }
        if (!full) break;
        h++;
      }
      for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) used[r + i][c + j] = true;
      boxes.push({ c, r, w, h });
    }
  }

  // --- Materials -------------------------------------------------------------
  const brick = brickTexture(THREE);
  const wallTop = new THREE.MeshStandardMaterial({ color: 0xa88c62, roughness: 1 });
  const wallMats = new Map();
  function wallMaterial(w, h) {
    const key = `${Math.round(w * 10)}x${Math.round(h * 10)}`;
    if (wallMats.has(key)) return wallMats.get(key);
    const map = brick.clone();
    map.needsUpdate = true;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(Math.max(1, w / 4), Math.max(1, h / 4));
    map.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshStandardMaterial({ map, color: 0xffffff, roughness: 0.97, metalness: 0.0 });
    wallMats.set(key, mat);
    return mat;
  }

  const wallGeo = new THREE.BoxGeometry(1, 1, 1);
  for (const b of boxes) {
    const w = b.w * CELL;
    const d = b.h * CELL;
    const x = MIN_X + b.c + w / 2;
    const z = MIN_Z + b.r + d / 2;
    const mesh = new THREE.Mesh(wallGeo, wallMaterial(w, WALL_H));
    mesh.position.set(x, WALL_H / 2, z);
    mesh.scale.set(w, WALL_H, d);
    mesh.name = 'wall';
    group.add(mesh);
    const box = {
      minX: x - w / 2, maxX: x + w / 2,
      minY: 0, maxY: WALL_H,
      minZ: z - d / 2, maxZ: z + d / 2,
      wall: true
    };
    colliders.push(box);
    sightRects.push(box);
    wallRects.push({ x, z, w, d });
  }

  // Roof caps give the wall tops a slightly different tone.
  for (const b of boxes) {
    const w = b.w * CELL;
    const d = b.h * CELL;
    const cap = new THREE.Mesh(new THREE.PlaneGeometry(w, d), wallTop);
    cap.rotation.x = -Math.PI / 2;
    cap.position.set(MIN_X + b.c + w / 2, WALL_H + 0.002, MIN_Z + b.r + d / 2);
    group.add(cap);
  }

  // --- Ground, sky and atmosphere -------------------------------------------
  const floorMat = new THREE.MeshStandardMaterial({
    map: sandTexture(THREE),
    color: 0xffffff,
    roughness: 1,
    metalness: 0
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 144, 1, 1), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -2);
  floor.name = 'floor';
  group.add(floor);

  const sky = skyDome(THREE);
  sky.position.y = 8;
  group.add(sky);

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(9, 16, 8),
    new THREE.MeshBasicMaterial({ color: 0xfff7dd, fog: false })
  );
  sun.position.set(90, 105, -120);
  group.add(sun);

  const dustGeom = new THREE.BufferGeometry();
  const dustCount = 260;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 62;
    dustPositions[i * 3 + 1] = 0.3 + Math.random() * 4.2;
    dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 52 - 2;
  }
  dustGeom.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(dustGeom, new THREE.PointsMaterial({
    color: 0xfff0c9,
    size: 0.045,
    transparent: true,
    opacity: 0.5,
    depthWrite: false
  }));
  dust.name = 'dust-motes';
  group.add(dust);

  // Distant mesas to break the skyline above the compound walls.
  const mesaMat = new THREE.MeshStandardMaterial({ color: 0xb99a70, roughness: 1 });
  const mesas = [
    [62, 7, -78, 40, 14, 26],
    [40, 6, -96, 28, 12, 22],
    [-58, 8, -70, 46, 16, 30],
    [-70, 5, -20, 34, 10, 40],
    [78, 6, 10, 30, 12, 46]
  ];
  for (const [x, y, z, w, h, d] of mesas) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mesaMat);
    m.position.set(x, h / 2 - 2, z);
    m.rotation.y = (x * 0.013) % 0.6;
    group.add(m);
  }

  // --- Prop helpers ----------------------------------------------------------
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTexture(THREE), roughness: 0.95, color: 0xffffff });
  const barrelMat = new THREE.MeshStandardMaterial({ color: 0x4c5a44, roughness: 0.7, metalness: 0.25 });
  const barrelBand = new THREE.MeshStandardMaterial({ color: 0x2e3729, roughness: 0.6, metalness: 0.3 });
  const crateGeo = new THREE.BoxGeometry(1, 1, 1);
  const barrelGeo = new THREE.CylinderGeometry(0.36, 0.34, 0.92, 12);

  function crate(x, z, size = 1.3, height = 1.3, y = 0) {
    if (solidAt(x, z)) return false;
    const mesh = new THREE.Mesh(crateGeo, woodMat);
    mesh.position.set(x, y + height / 2, z);
    mesh.scale.set(size, height, size);
    mesh.rotation.y = (x * 0.37 + z * 0.19) % 0.4;
    group.add(mesh);
    colliders.push({
      minX: x - size / 2, maxX: x + size / 2,
      minY: y, maxY: y + height,
      minZ: z - size / 2, maxZ: z + size / 2
    });
    return true;
  }

  function crateStack(x, z, size = 1.3, height = 1.3) {
    crate(x, z, size, height);
    crate(x + 0.12, z - 0.08, size * 0.82, height * 0.8, height);
  }

  function barrel(x, z) {
    if (solidAt(x, z)) return false;
    const drum = new THREE.Mesh(barrelGeo, barrelMat);
    drum.position.set(x, 0.46, z);
    group.add(drum);
    for (const y of [0.22, 0.7]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.372, 0.372, 0.06, 12), barrelBand);
      band.position.set(x, y, z);
      group.add(band);
    }
    colliders.push({ minX: x - 0.36, maxX: x + 0.36, minY: 0, maxY: 0.92, minZ: z - 0.36, maxZ: z + 0.36 });
    return true;
  }

  function truck(x, z, rot = 0) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.5, 4.2), new THREE.MeshStandardMaterial({ color: 0x9a8d74, roughness: 0.8 }));
    body.position.set(x, 1.15, z);
    body.rotation.y = rot;
    group.add(body);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.1, 1.5), new THREE.MeshStandardMaterial({ color: 0x7d715c, roughness: 0.8 }));
    cab.position.set(x, 1.0, z + 2.5);
    cab.rotation.y = rot;
    group.add(cab);
    colliders.push({ minX: x - 1.1, maxX: x + 1.1, minY: 0, maxY: 1.9, minZ: z - 2.2, maxZ: z + 3.2 });
  }

  function solidAt(x, z) {
    const c = Math.floor(x - MIN_X);
    const r = Math.floor(z - MIN_Z);
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return true;
    return !!solid[r][c];
  }

  // --- Props ----------------------------------------------------------------
  // Site A
  crateStack(16.5, -21.5, 1.5, 1.4);
  crate(25.5, -21.6, 1.7, 1.5);
  crate(22.4, -17.2, 1.4, 1.3);
  crate(25.4, -15.8, 1.2, 1.2);
  barrel(21.5, -23.2);
  barrel(27.2, -17.4);
  // Palace
  crate(28.6, -21.4, 1.4, 1.3);
  // Site B
  crateStack(-16.5, -21.5, 1.5, 1.4);
  crate(-25.5, -21.6, 1.7, 1.5);
  crate(-22.4, -17.2, 1.4, 1.3);
  crate(-25.4, -15.8, 1.2, 1.2);
  barrel(-21.5, -23.2);
  barrel(-27.2, -17.4);
  // A long
  crate(11.3, 4.5, 1.4, 1.3);
  crate(15.4, -2.2, 1.2, 1.2);
  crate(11.0, -12.6, 1.1, 1.1);
  barrel(16.6, -8.2);
  // B apartments
  crate(-14.4, 3.4, 1.3, 1.2);
  crate(-14.6, -4.6, 1.2, 1.2);
  crate(-14.6, -9.6, 1.1, 1.1);
  barrel(-11.4, -10.4);
  // Mid and catwalk
  crate(-3.0, 0.2, 1.3, 1.2);
  crate(3.6, -4.8, 1.3, 1.3);
  crate(-7.4, -7.4, 1.2, 1.1);
  crate(4.6, -10.0, 1.2, 1.2);
  barrel(2.6, -12.6);
  barrel(-6.4, 0.2);
  // T spawn
  crate(4.4, 14.2, 1.3, 1.2);
  crate(-4.4, 14.2, 1.3, 1.2);
  barrel(6.6, 16.2);
  barrel(-6.6, 16.2);
  truck(-7.6, 19.2);
  // CT spawn
  crate(7.6, -26.8, 1.2, 1.2);
  crate(-7.6, -26.8, 1.2, 1.2);
  barrel(8.4, -26.4);

  // Low cover walls (one cell thick, waist high).
  function lowWall(x, z, w, d, h = 1.15) {
    const mesh = new THREE.Mesh(crateGeo, new THREE.MeshStandardMaterial({ color: 0xa78d63, roughness: 1 }));
    mesh.position.set(x, h / 2, z);
    mesh.scale.set(w, h, d);
    group.add(mesh);
    colliders.push({ minX: x - w / 2, maxX: x + w / 2, minY: 0, maxY: h, minZ: z - d / 2, maxZ: z + d / 2 });
  }
  lowWall(-6.6, -6.8, 4.4, 0.5);
  lowWall(17.2, -7.2, 0.5, 2.6);
  lowWall(-6.4, -10.0, 2.4, 0.45);

  // --- Set dressing ---------------------------------------------------------
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf1e5cf, roughness: 0.88 });
  const stoneTrimMat = new THREE.MeshStandardMaterial({ color: 0xb08a58, roughness: 0.92 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x543a24, roughness: 0.92 });
  const clothRedMat = new THREE.MeshStandardMaterial({ color: 0xa93327, roughness: 0.95, side: THREE.DoubleSide });
  const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x7b5a38, roughness: 1 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x527a3c, roughness: 0.9, side: THREE.DoubleSide });
  const frondLeafMat = new THREE.MeshStandardMaterial({ map: palmLeafTexture(THREE), transparent: true, alphaTest: 0.35, roughness: 0.9, side: THREE.DoubleSide, emissive: 0x203516, emissiveIntensity: 0.45 });
  const potMat = new THREE.MeshStandardMaterial({ color: 0xa2683f, roughness: 0.9 });
  const trunkGeo = new THREE.CylinderGeometry(0.13, 0.2, 1.05, 6);
  const frondGeo = new THREE.PlaneGeometry(1.15, 3.4);
  const windowMat = new THREE.MeshStandardMaterial({ color: 0x2f2a24, roughness: 0.75, metalness: 0.1 });

  function stuccoTexture(THREE, variant = 0) {
    return makeTexture(THREE, 512, (ctx, s) => {
      const tones = ['#d9c6a4', '#cdb894', '#e2d0ae'];
      ctx.fillStyle = tones[variant % tones.length];
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 80; i++) {
        const shade = Math.random() > 0.5 ? '255,244,220' : '110,82,52';
        ctx.fillStyle = `rgba(${shade},${0.02 + Math.random() * 0.05})`;
        ctx.fillRect(Math.random() * s, Math.random() * s, 4 + Math.random() * 50, 2 + Math.random() * 8);
      }
      const windows = [[s * 0.13, s * 0.17], [s * 0.58, s * 0.17], [s * 0.34, s * 0.5]];
      for (const [wx, wy] of windows) {
        ctx.fillStyle = 'rgba(48,38,28,.92)';
        ctx.fillRect(wx, wy, s * 0.2, s * 0.22);
        ctx.strokeStyle = '#c8ad82';
        ctx.lineWidth = 7;
        ctx.strokeRect(wx - 4, wy - 4, s * 0.2 + 8, s * 0.22 + 8);
        ctx.fillStyle = 'rgba(103,72,42,.9)';
        ctx.fillRect(wx - s * 0.14, wy, s * 0.06, s * 0.22);
        ctx.fillRect(wx + s * 0.28, wy, s * 0.06, s * 0.22);
        ctx.strokeStyle = 'rgba(42,27,14,.32)';
        ctx.lineWidth = 2;
        for (let yy = wy + 6; yy < wy + s * 0.21; yy += 9) {
          ctx.beginPath();
          ctx.moveTo(wx - s * 0.14, yy);
          ctx.lineTo(wx - s * 0.08, yy);
          ctx.moveTo(wx + s * 0.28, yy);
          ctx.lineTo(wx + s * 0.34, yy);
          ctx.stroke();
        }
      }
      ctx.fillStyle = '#4b3320';
      ctx.fillRect(s * 0.43, s * 0.7, s * 0.14, s * 0.3);
      ctx.strokeStyle = '#c8ad82';
      ctx.lineWidth = 6;
      ctx.strokeRect(s * 0.43, s * 0.7, s * 0.14, s * 0.3);
      ctx.fillStyle = 'rgba(110,80,48,.32)';
      ctx.fillRect(0, 0, s, 8);
      ctx.fillRect(0, s - 10, s, 10);
      for (let i = 0; i < 12; i++) {
        ctx.strokeStyle = `rgba(85,62,40,${0.04 + Math.random() * 0.07})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const x = Math.random() * s;
        const y = Math.random() * s;
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.random() * 18 - 9, y + 18 + Math.random() * 36);
        ctx.stroke();
      }
    });
  }

  function archTexture(THREE, letter) {
    return makeTexture(THREE, 512, (ctx, s) => {
      ctx.fillStyle = '#ddc9a6';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#b48a52';
      ctx.lineWidth = 14;
      ctx.strokeRect(12, 12, s - 24, s - 24);
      const cx = s / 2;
      const base = s * 0.84;
      for (let i = 0; i < 6; i++) {
        const r = 210 - i * 30;
        ctx.beginPath();
        ctx.arc(cx, base, r, Math.PI, 0);
        ctx.strokeStyle = i % 2 ? '#f2e6cd' : '#b98d55';
        ctx.lineWidth = 12;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r, base);
        ctx.lineTo(cx - r, s);
        ctx.moveTo(cx + r, base);
        ctx.lineTo(cx + r, s);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, base, 66, Math.PI, 0);
      ctx.lineTo(cx + 66, s);
      ctx.lineTo(cx - 66, s);
      ctx.closePath();
      ctx.fillStyle = 'rgba(58,44,30,.9)';
      ctx.fill();
      ctx.fillStyle = '#b5362a';
      ctx.beginPath();
      ctx.arc(cx, 150, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f6e8cf';
      ctx.font = '900 70px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(letter, cx, 152);
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = 'rgba(90,66,40,.24)';
        ctx.fillRect(30 + i * 26, 70, 8, 8);
      }
    });
  }

  function stripeTexture(THREE) {
    return makeTexture(THREE, 128, (ctx, s) => {
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 ? '#efe1c4' : '#b95a2d';
        ctx.fillRect(i * (s / 8), 0, s / 8, s);
      }
      ctx.fillStyle = 'rgba(50,30,16,.12)';
      ctx.fillRect(0, 0, s, 5);
    }, 3, 1);
  }

  function bannerTexture(THREE, letter) {
    return makeTexture(THREE, 128, (ctx, s) => {
      ctx.fillStyle = '#a93327';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#f2d6a8';
      ctx.lineWidth = 6;
      ctx.strokeRect(6, 6, s - 12, s - 12);
      ctx.fillStyle = '#f4e5c9';
      ctx.font = '900 72px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(letter, s / 2, s / 2 + 4);
    });
  }

  function rugTexture(THREE) {
    return makeTexture(THREE, 256, (ctx, s) => {
      ctx.fillStyle = '#8f3a2e';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#e5c89b';
      ctx.lineWidth = 7;
      ctx.strokeRect(9, 9, s - 18, s - 18);
      ctx.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        const x = 40 + i * 58;
        ctx.beginPath();
        ctx.moveTo(x, 128);
        ctx.lineTo(x + 26, 90);
        ctx.lineTo(x + 52, 128);
        ctx.lineTo(x + 26, 166);
        ctx.closePath();
        ctx.strokeStyle = i % 2 ? '#e5c89b' : '#d2a46a';
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(60,20,16,.35)';
      ctx.fillRect(0, 0, s, 10);
      ctx.fillRect(0, s - 10, s, 10);
    });
  }

  function palmLeafTexture(THREE) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 128, 256);
      ctx.strokeStyle = '#3e632d';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(64, 250);
      ctx.quadraticCurveTo(58, 130, 64, 12);
      ctx.stroke();
      for (let i = 0; i < 14; i++) {
        const y = 22 + i * 16;
        const spread = 58 * (1 - i / 22);
        ctx.strokeStyle = i % 2 ? '#4f7738' : '#436b30';
        ctx.lineWidth = 4;
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(64, y);
          ctx.quadraticCurveTo(64 + side * spread * 0.55, y + 8, 64 + side * spread, y + 24);
          ctx.stroke();
        }
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  function cloudPuffTexture(THREE) {
    return makeTexture(THREE, 256, (ctx, s) => {
      ctx.clearRect(0, 0, s, s);
      for (let i = 0; i < 18; i++) {
        const x = 30 + Math.random() * 196;
        const y = 60 + Math.random() * 136;
        const r = 16 + Math.random() * 42;
        const g = ctx.createRadialGradient(x, y, 1, x, y, r);
        g.addColorStop(0, 'rgba(255,255,255,.8)');
        g.addColorStop(0.55, 'rgba(255,255,255,.32)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  const facadeMats = [0, 1, 2].map((variant) => new THREE.MeshStandardMaterial({
    map: stuccoTexture(THREE, variant),
    roughness: 0.96
  }));
  const archMats = {
    A: new THREE.MeshStandardMaterial({ map: archTexture(THREE, 'A'), roughness: 0.95 }),
    B: new THREE.MeshStandardMaterial({ map: archTexture(THREE, 'B'), roughness: 0.95 })
  };

  function addFacade(x, y, z, w, h, ry, variant = 0) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), facadeMats[variant % facadeMats.length]);
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    group.add(mesh);
    const nx = Math.sin(ry);
    const nz = Math.cos(ry);
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.16, 0.3), creamMat);
    ledge.position.set(x + nx * 0.14, y + h / 2 + 0.06, z + nz * 0.14);
    ledge.rotation.y = ry;
    group.add(ledge);
  }

  addFacade(0, 2.25, 21.94, 7.2, 4.5, Math.PI, 1);
  addFacade(27.94, 2.25, -16, 3.6, 4.5, -Math.PI / 2, 0);
  addFacade(-27.94, 2.25, -16, 3.6, 4.5, Math.PI / 2, 1);
  addFacade(0, 2.25, -27.94, 7.2, 4.5, 0, 2);
  addFacade(9.94, 2.25, 18, 5, 4.3, -Math.PI / 2, 0);
  addFacade(-9.94, 2.25, 18, 5, 4.3, Math.PI / 2, 2);

  for (const [doorX, doorZ, doorRy] of [[0, 21.78, Math.PI], [27.78, -16, -Math.PI / 2], [-27.78, -16, Math.PI / 2], [0, -27.78, 0]]) {
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.2, 0.1), darkWoodMat);
    door.position.set(doorX, 1.1, doorZ);
    door.rotation.y = doorRy;
    group.add(door);
  }

  function addSiteArch(letter, x, z, direction) {
    const ry = { south: 0, north: Math.PI, east: -Math.PI / 2, west: Math.PI / 2 }[direction] || 0;
    const arch = new THREE.Group();
    const face = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 5.3), archMats[letter]);
    face.position.set(0, 2.65, 0);
    arch.add(face);
    for (const dx of [-2.5, 2.5]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.5, 0.42), creamMat);
      pillar.position.set(dx, 1.25, 0.2);
      arch.add(pillar);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.14, 0.58), stoneTrimMat);
      cap.position.set(dx, 2.52, 0.2);
      arch.add(cap);
    }
    const torus = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.17, 6, 22, Math.PI), creamMat);
    torus.position.set(0, 2.5, 0.2);
    arch.add(torus);
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.42, 0.52), stoneTrimMat);
    key.position.set(0, 5.02, 0.2);
    arch.add(key);
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(1.7, 1.2),
      new THREE.MeshStandardMaterial({ map: bannerTexture(THREE, letter), roughness: 0.92, side: THREE.DoubleSide })
    );
    banner.position.set(0, 4.18, 0.25);
    arch.add(banner);
    arch.position.set(x, 0, z);
    arch.rotation.y = ry;
    group.add(arch);
  }
  addSiteArch('A', 21, -23.9, 'south');
  addSiteArch('B', -21, -23.9, 'south');

  function archGate(x, z, span) {
    const gate = new THREE.Group();
    const r = span / 2;
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.3, 0.5), stoneTrimMat);
      pillar.position.set(side * r, 1.15, 0);
      gate.add(pillar);
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.28, 0.72), creamMat);
      base.position.set(side * r, 0.14, 0);
      gate.add(base);
    }
    const torus = new THREE.Mesh(new THREE.TorusGeometry(r, 0.17, 6, 24, Math.PI), stoneTrimMat);
    torus.position.y = 2.3;
    gate.add(torus);
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.56), creamMat);
    key.position.set(0, 2.3 + r - 0.2, 0);
    gate.add(key);
    gate.position.set(x, 0, z);
    group.add(gate);
  }
  archGate(0, 10.4, 5.6);
  archGate(0, 1.4, 6.0);

  function palm(x, z, scale = 1, collide = false) {
    const tree = new THREE.Group();
    let y = 0;
    for (let i = 0; i < 6; i++) {
      const seg = new THREE.Mesh(trunkGeo, palmTrunkMat);
      seg.position.set(Math.sin(i * 0.5) * 0.16, y + 0.52, 0);
      seg.rotation.z = 0.06 + i * 0.012;
      tree.add(seg);
      y += 0.98;
    }
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.27, 8, 6), leafMat);
    crown.position.y = y;
    tree.add(crown);
    for (let i = 0; i < 9; i++) {
      const pivot = new THREE.Group();
      const frond = new THREE.Mesh(frondGeo, frondLeafMat);
      frond.position.set(0, 0, 1.55);
      frond.rotation.x = Math.PI / 2 - 0.16;
      pivot.add(frond);
      pivot.position.y = y;
      pivot.rotation.y = i * 0.7;
      tree.add(pivot);
    }
    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);
    group.add(tree);
    if (collide) {
      colliders.push({ minX: x - 0.28, maxX: x + 0.28, minY: 0, maxY: 1.1, minZ: z - 0.28, maxZ: z + 0.28 });
    }
  }
  palm(34, -26, 1.15);
  palm(-34, -26, 1.1);
  palm(34, 12, 1.05);
  palm(-34, 12, 1.0);
  palm(0, 25.4, 1.2);
  palm(14, 25.4, 1.1);
  palm(-14, 25.4, 1.0);
  palm(0, -31.4, 1.15);
  palm(18, 25.8, 1.15);
  palm(-34, -2, 1.1);
  palm(34, -2, 1.05);
  palm(-18, 25.8, 1.05);

  function lamp(x, z) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.2, 6), darkWoodMat);
    pole.position.set(x, 2.1, z);
    group.add(pole);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.08), darkWoodMat);
    arm.position.set(x + 0.5, 4.2, z);
    group.add(arm);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.26), new THREE.MeshStandardMaterial({ color: 0xffd98a, emissive: 0xffb34d, emissiveIntensity: 0.55, roughness: 0.5 }));
    head.position.set(x + 1.02, 4.12, z);
    group.add(head);
  }
  lamp(4.6, 11.4);
  lamp(-4.6, 11.4);
  lamp(18.4, -13.6);
  lamp(-18.4, -13.6);
  lamp(0, -21.6);

  function car(x, z, rot = 0) {
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x6f8a84, roughness: 0.65, metalness: 0.2 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.55, 3.6), bodyMat);
    body.position.set(x, 0.56, z);
    body.rotation.y = rot;
    group.add(body);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.5, 1.7), new THREE.MeshStandardMaterial({ color: 0x526763, roughness: 0.5, metalness: 0.25 }));
    cabin.position.set(x, 1.02, z - 0.2);
    cabin.rotation.y = rot;
    group.add(cabin);
    const wheelGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.24, 10);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1d1e1e, roughness: 0.9 });
    for (const dx of [-0.86, 0.86]) {
      for (const dz of [-1.15, 1.15]) {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(x + dx, 0.3, z + dz);
        group.add(wheel);
      }
    }
    colliders.push({ minX: x - 1.0, maxX: x + 1.0, minY: 0, maxY: 1.3, minZ: z - 1.9, maxZ: z + 1.9 });
  }
  car(7.8, 18.6, 0.1);

  const stripeMat = new THREE.MeshStandardMaterial({ map: stripeTexture(THREE), roughness: 0.95, side: THREE.DoubleSide });
  function awning(x, y, z, w, d, ry) {
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), stripeMat);
    canopy.position.set(x, y, z);
    canopy.rotation.set(0.2, ry, 0);
    group.add(canopy);
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, y, 5), darkWoodMat);
      post.position.set(x + Math.cos(ry) * side * (w / 2 - 0.12), y / 2, z + Math.sin(ry) * side * (w / 2 - 0.12) + Math.cos(ry) * d / 2);
      group.add(post);
    }
  }
  awning(24, 3.0, -23.45, 3.3, 1.5, 0);
  awning(-24, 3.0, -23.45, 3.3, 1.5, 0);

  const rugMat = new THREE.MeshStandardMaterial({ map: rugTexture(THREE), roughness: 0.95, side: THREE.DoubleSide });
  for (const site of [{ x: 21, z: -16.2 }, { x: -21, z: -16.2 }]) {
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), rugMat);
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(site.x, 0.02, site.z);
    group.add(rug);
  }

  function plantPot(x, z) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.5, 8), potMat);
    pot.position.set(x, 0.25, z);
    group.add(pot);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.42, 7, 5), leafMat);
    bush.position.set(x, 0.68, z);
    bush.scale.y = 1.2;
    group.add(bush);
  }
  plantPot(16.2, -23.4);
  plantPot(26, -23.4);
  plantPot(-16.2, -23.4);
  plantPot(-26, -23.4);
  plantPot(-8.8, 11.4);
  plantPot(8.8, 11.4);

  const stall = new THREE.Group();
  for (const [dx, dz] of [[-1.4, -0.9], [1.4, -0.9], [-1.4, 0.9], [1.4, 0.9]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.5, 6), darkWoodMat);
    pole.position.set(dx, 1.25, dz);
    stall.add(pole);
  }
  const stallRoof = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.07, 2.2), stripeMat);
  stallRoof.position.y = 2.5;
  stall.add(stallRoof);
  stall.position.set(-7.4, 0, 12.8);
  group.add(stall);
  crate(-7.4, 12.8, 1.2, 0.95);
  crate(-8.2, 13.6, 0.9, 0.75);

  function dish(x, y, z) {
    const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 5), darkWoodMat);
    mount.position.set(x, y - 0.4, z);
    group.add(mount);
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), creamMat);
    face.position.set(x, y, z);
    face.rotation.x = 1.05;
    face.rotation.y = 0.5;
    group.add(face);
  }
  dish(40, 12.6, 8);
  dish(-38, 14.6, -6);

  for (const [x, z, w, h, d, tone, ry] of [
    [-34, -28, 10, 12, 8, 0xd6c19e, 0.1],
    [-22, -38, 8, 15, 8, 0xcdb592, -0.05],
    [0, -42, 14, 9, 10, 0xe0d0b2, 0.04],
    [24, -36, 9, 13, 8, 0xd9c5a4, 0.12],
    [38, -22, 8, 10, 8, 0xceb692, 0.06],
    [-38, -6, 9, 14, 10, 0xdcc9aa, -0.08],
    [-36, 16, 10, 9, 9, 0xd2bd9b, 0.03],
    [40, 8, 8, 12, 9, 0xd8c4a3, 0.05],
    [28, 30, 10, 8, 9, 0xe2d3b6, -0.04],
    [-24, 32, 9, 11, 8, 0xd6c3a2, 0.02]
  ]) {
    const building = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: tone, roughness: 1 }));
    building.position.set(x, h / 2 - 0.2, z);
    building.rotation.y = ry;
    group.add(building);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.32, d + 0.4), creamMat);
    roof.position.set(x, h - 0.2, z);
    roof.rotation.y = ry;
    group.add(roof);
  }

  function dome(x, z, r, y) {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1.2, 14), creamMat);
    drum.position.set(x, y + 0.6, z);
    group.add(drum);
    const shell = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd9c8a8, roughness: 0.9 }));
    shell.position.set(x, y + 1.2, z);
    group.add(shell);
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.9, 6), stoneTrimMat);
    finial.position.set(x, y + 1.2 + r, z);
    group.add(finial);
  }
  dome(-34, -28, 4, 11.8);
  dome(24, -36, 4, 12.8);
  dome(-36, 16, 4.5, 8.8);
  dome(38, -22, 3.5, 9.8);

  function minaret(x, z, h) {
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, h, 10), creamMat);
    tower.position.set(x, h / 2, z);
    group.add(tower);
    const balcony = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.22, 12), stoneTrimMat);
    balcony.position.set(x, h * 0.72, z);
    group.add(balcony);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.4, 8), new THREE.MeshStandardMaterial({ color: 0xcbb894, roughness: 0.9 }));
    cap.position.set(x, h + 1.2, z);
    group.add(cap);
  }
  minaret(-32, -20, 17);
  minaret(32, -18, 15);
  minaret(-30, 22, 14);

  const cloudMat = new THREE.MeshBasicMaterial({ map: cloudPuffTexture(THREE), transparent: true, opacity: 0.55, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const cloudGeo = new THREE.PlaneGeometry(64, 28);
  for (const [x, y, z, s] of [[-90, 52, -120, 1.1], [30, 58, -150, 1.3], [130, 48, -40, 0.9], [-140, 46, 30, 1.0], [110, 52, 100, 1.2], [-40, 60, 130, 1.0]]) {
    const cloud = new THREE.Mesh(cloudGeo, cloudMat);
    cloud.position.set(x, y, z);
    cloud.rotation.x = Math.PI / 2;
    cloud.scale.setScalar(s);
    group.add(cloud);
  }

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 128;
  const glowCtx = glowCanvas.getContext('2d');
  if (glowCtx) {
    const grad = glowCtx.createRadialGradient(64, 64, 2, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,250,226,1)');
    grad.addColorStop(0.3, 'rgba(255,236,180,.65)');
    grad.addColorStop(1, 'rgba(255,220,140,0)');
    glowCtx.fillStyle = grad;
    glowCtx.fillRect(0, 0, 128, 128);
  }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(glowCanvas),
    color: 0xfff4d6,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending
  }));
  glow.position.set(94, 106, -122);
  glow.scale.set(58, 58, 1);
  group.add(glow);

  // --- Bomb sites ------------------------------------------------------------
  const sites = [
    { name: 'A', x: 21, z: -19, r: 3.6 },
    { name: 'B', x: -21, z: -19, r: 3.6 }
  ];
  for (const site of sites) {
    const decal = new THREE.Mesh(
      new THREE.PlaneGeometry(site.r * 2, site.r * 2),
      new THREE.MeshBasicMaterial({ map: siteTexture(THREE, site.name), transparent: true, opacity: 0.9, depthWrite: false })
    );
    decal.rotation.x = -Math.PI / 2;
    decal.position.set(site.x, 0.015, site.z);
    group.add(decal);
  }

  // --- Navigation graph ------------------------------------------------------
  const navNodes = [
    // T spawn and mid
    { x: 0, z: 18 }, { x: -6, z: 18 }, { x: 6, z: 18 }, { x: -6, z: 13 }, { x: 6, z: 13 },
    { x: 0, z: 12 }, { x: 0, z: 8 }, { x: 0, z: 4 }, { x: -3, z: 6 }, { x: 3, z: 6 },
    // top mid
    { x: 0, z: -2 }, { x: -5, z: -4 }, { x: 5, z: -4 }, { x: -7, z: -8 }, { x: 0, z: -8 }, { x: 7, z: -8 },
    // catwalk and A ramp
    { x: 10, z: -9 }, { x: 13, z: -9 }, { x: 15, z: -11 }, { x: 17, z: -13 }, { x: 18, z: -11 },
    // A long
    { x: 13, z: 7 }, { x: 13, z: 1 }, { x: 13, z: -4 }, { x: 13, z: -9 }, { x: 15, z: -14 }, { x: 16, z: -16 },
    // A site and palace
    { x: 18, z: -18 }, { x: 21, z: -17 }, { x: 22, z: -21 }, { x: 25, z: -19 }, { x: 26, z: -22 }, { x: 27, z: -15 }, { x: 28, z: -20 },
    // B apartments and connector
    { x: -13, z: 6 }, { x: -13, z: 1 }, { x: -13, z: -4 }, { x: -13, z: -9 }, { x: -15, z: -12 },
    { x: -9, z: -6 }, { x: -9, z: -1 }, { x: -12, z: -9 }, { x: -17, z: -11 }, { x: -17, z: -14 },
    // Walk around the mid low wall instead of clipping through it.
    { x: -9.7, z: -8.4 }, { x: -9.7, z: -5.2 }, { x: -4.6, z: -8.2 },
    // B site
    { x: -19, z: -18 }, { x: -21, z: -17 }, { x: -23, z: -21 }, { x: -25, z: -18 }, { x: -26, z: -22 }, { x: -27, z: -15 }, { x: -18, z: -22 },
    // CT spawn and rotations
    { x: 0, z: -24 }, { x: -5, z: -23 }, { x: 5, z: -23 }, { x: 0, z: -26 },
    { x: 12, z: -23 }, { x: 15, z: -23 }, { x: -12, z: -23 }, { x: -15, z: -23 },
    // CT mid / jungle
    { x: 0, z: -21 }, { x: 0, z: -18 }, { x: 0, z: -14 }, { x: 0, z: -11 }, { x: -4, z: -12 }, { x: 4, z: -12 }
  ];
  const edges = navNodes.map(() => []);

  function navVisible(a, b) {
    for (const box of sightRects) if (segmentHitsBox(a.x, a.z, b.x, b.z, box)) return false;
    for (const box of colliders) if (segmentHitsBox(a.x, a.z, b.x, b.z, box)) return false;
    return true;
  }

  for (let i = 0; i < navNodes.length; i++) {
    for (let j = i + 1; j < navNodes.length; j++) {
      const dx = navNodes[i].x - navNodes[j].x;
      const dz = navNodes[i].z - navNodes[j].z;
      const dist = Math.hypot(dx, dz);
      if (dist > 11.5) continue;
      if (!navVisible(navNodes[i], navNodes[j])) continue;
      edges[i].push({ to: j, cost: dist });
      edges[j].push({ to: i, cost: dist });
    }
  }

  function nearestNode(x, z) {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < navNodes.length; i++) {
      const d = (navNodes[i].x - x) ** 2 + (navNodes[i].z - z) ** 2;
      if (d < bestDist) { bestDist = d; best = i; }
    }
    return best;
  }

  function findPath(fromX, fromZ, toX, toZ) {
    const start = nearestNode(fromX, fromZ);
    const goal = nearestNode(toX, toZ);
    if (start === goal) {
      return navVisible({ x: fromX, z: fromZ }, { x: toX, z: toZ }) ? [{ x: toX, z: toZ }] : [{ x: navNodes[goal].x, z: navNodes[goal].z }, { x: toX, z: toZ }];
    }
    const open = [start];
    const cameFrom = new Map();
    const gScore = new Map([[start, 0]]);
    const fScore = new Map([[start, 0]]);
    const closed = new Set();
    while (open.length) {
      open.sort((a, b) => (fScore.get(a) ?? Infinity) - (fScore.get(b) ?? Infinity));
      const current = open.shift();
      if (current === goal) break;
      closed.add(current);
      for (const edge of edges[current]) {
        if (closed.has(edge.to)) continue;
        const tentative = (gScore.get(current) ?? Infinity) + edge.cost;
        if (tentative < (gScore.get(edge.to) ?? Infinity)) {
          cameFrom.set(edge.to, current);
          gScore.set(edge.to, tentative);
          const h = Math.hypot(navNodes[edge.to].x - navNodes[goal].x, navNodes[edge.to].z - navNodes[goal].z);
          fScore.set(edge.to, tentative + h);
          if (!open.includes(edge.to)) open.push(edge.to);
        }
      }
    }
    if (!cameFrom.has(goal)) {
      const near = navNodes[nearestNode(toX, toZ)];
      return [{ x: near.x, z: near.z }];
    }
    const path = [];
    let node = goal;
    while (node !== start) {
      path.unshift({ x: navNodes[node].x, z: navNodes[node].z });
      node = cameFrom.get(node);
    }
    const startNode = navNodes[start];
    const first = path[0] || { x: toX, z: toZ };
    if (!navVisible({ x: fromX, z: fromZ }, first)
      && Math.hypot(fromX - startNode.x, fromZ - startNode.z) > 0.45
      && navVisible({ x: fromX, z: fromZ }, startNode)) {
      path.unshift({ x: startNode.x, z: startNode.z });
    }
    const last = path[path.length - 1] || startNode;
    if (navVisible(last, { x: toX, z: toZ })) path.push({ x: toX, z: toZ });
    return path;
  }

  // --- Collision, ground and ray helpers ------------------------------------
  function collidesAt(x, z, radius, feetY, height) {
    for (const c of colliders) {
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
    for (const c of colliders) {
      if (x + 0.01 < c.minX || x - 0.01 > c.maxX || z + 0.01 < c.minZ || z - 0.01 > c.maxZ) continue;
      if (c.maxY <= feetY + 0.45 && c.maxY > top) top = c.maxY;
    }
    return top;
  }

  function raycast(ox, oy, oz, dx, dy, dz, maxDist, wallsOnly = false) {
    let best = maxDist;
    let hit = null;
    for (const c of colliders) {
      if (wallsOnly && !c.wall) continue;
      const t = rayBox(ox, oy, oz, dx, dy, dz, best, c);
      if (t < best) {
        best = t;
        hit = c;
      }
    }
    if (!hit) return null;
    return {
      dist: best,
      x: ox + dx * best,
      y: oy + dy * best,
      z: oz + dz * best,
      box: hit
    };
  }

  function canSee(ax, az, bx, bz, eyeA = 1.55, eyeB = 1.55) {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 1e-4) return true;
    const nx = dx / len;
    const nz = dz / len;
    for (const c of sightRects) {
      const t = rayBox(ax, eyeA, az, nx, (eyeB - eyeA) / len, nz, len, c);
      if (t < len) return false;
    }
    // Crates, barrels and other solid props block sight; low cover only blocks
    // a crouched target, so CTs have to use real angles instead of seeing through props.
    for (const c of colliders) {
      const t = rayBox(ax, eyeA, az, nx, (eyeB - eyeA) / len, nz, len, c);
      if (t < len - 0.02) return false;
    }
    return true;
  }

  // --- Validation (kept quiet unless something is wrong) ---------------------
  const warnings = [];
  for (const node of navNodes) if (solidAt(node.x, node.z)) warnings.push(`nav node inside wall at ${node.x},${node.z}`);
  if (warnings.length && typeof console !== 'undefined') console.warn('[csgo world]', warnings.join('; '));

  const spawn = { x: 0, z: 17, yaw: 0 };
  // CTs start together at CT spawn, then split into site/mid roles during live.
  const botSpawns = [
    { x: 1.8, z: -25.8, post: 'A', yaw: 0 },
    { x: -1.8, z: -25.8, post: 'B', yaw: 0 },
    { x: 0, z: -23.2, post: 'mid', yaw: 0 }
  ];
  const tBotSpawns = [
    { x: -2.0, z: 16.0, role: 'entry', stage: 'mainStage', yaw: Math.PI },
    { x: 2.0, z: 16.0, role: 'support', stage: 'supportStage', yaw: Math.PI },
    { x: 0, z: 14.8, role: 'lurk', stage: 'lurkStage', yaw: Math.PI }
  ];
  // Map-specific holds, retake guards and flank routes. Keeping these beside the
  // geometry lets the AI move with the map instead of patrolling fixed circles.
  const tactical = {
    A: {
      holds: [
        { x: 26.8, z: -20.1, look: { x: 17.5, z: -14.8 } }, // palace
        { x: 18.6, z: -22.4, look: { x: 21.0, z: -19.0 } }, // CT entrance
        { x: 18.0, z: -16.6, look: { x: 13.0, z: -9.5 } }, // ramp
        { x: 21.6, z: -20.4, look: { x: 15.0, z: -19.0 } } // default
      ],
      guards: [
        { x: 18.2, z: -14.5, look: { x: 21.0, z: -19.0 } },
        { x: 14.8, z: -18.5, look: { x: 21.0, z: -19.0 } },
        { x: 18.6, z: -22.4, look: { x: 21.0, z: -19.0 } },
        { x: 26.8, z: -20.1, look: { x: 21.0, z: -19.0 } }
      ],
      flank: [{ x: 0, z: -11.2 }, { x: 7, z: -8 }, { x: 13, z: -9.5 }],
      cutoff: { x: 13.2, z: -9.4, look: { x: 21, z: -19 } }
    },
    B: {
      holds: [
        { x: -18.6, z: -22.4, look: { x: -21.0, z: -19.0 } }, // CT entrance
        { x: -24.0, z: -22.9, look: { x: -17.0, z: -15.4 } }, // site
        { x: -17.4, z: -16.0, look: { x: -13.0, z: -9.5 } }, // short
        { x: -21.6, z: -20.4, look: { x: -15.0, z: -19.0 } } // default
      ],
      guards: [
        { x: -18.2, z: -14.5, look: { x: -21.0, z: -19.0 } },
        { x: -14.8, z: -18.5, look: { x: -21.0, z: -19.0 } },
        { x: -18.6, z: -22.4, look: { x: -21.0, z: -19.0 } },
        { x: -24.0, z: -22.9, look: { x: -21.0, z: -19.0 } }
      ],
      flank: [{ x: 0, z: -11.2 }, { x: -7.8, z: -4.4 }, { x: -14.5, z: -9.2 }],
      cutoff: { x: -13.2, z: -9.4, look: { x: -21, z: -19 } }
    },
    mid: {
      holds: [
        { x: 0.4, z: -11.2, look: { x: 0, z: -2 } }, // jungle
        { x: 0, z: -17.4, look: { x: 0, z: -8 } }, // CT mid
        { x: 5.6, z: -2.6, look: { x: 0, z: 8 } }, // top mid
        { x: -7.8, z: -4.4, look: { x: -13, z: -9 } } // connector
      ],
      guards: [
        { x: 0, z: -17.4, look: { x: 0, z: -2 } },
        { x: 5.6, z: -2.6, look: { x: 0, z: 8 } },
        { x: -7.8, z: -4.4, look: { x: -13, z: -9 } }
      ],
      flank: [{ x: 0, z: -8 }, { x: 7, z: -8 }, { x: 13, z: -9.5 }],
      cutoff: { x: 0, z: -8, look: { x: 0, z: 8 } }
    }
  };
  // T-side staging, execute and post-plant positions. Entry and support use the
  // same lane at different depths; the lurk takes the alternate route.
  const tacticalT = {
    A: {
      mainStage: { x: 13.2, z: 2.0, look: { x: 13, z: -10 } },
      supportStage: { x: 13.2, z: 6.5, look: { x: 13, z: -10 } },
      lurkStage: { x: 17.5, z: -1.5, look: { x: 21, z: -12 } },
      mainAttack: { x: 18.0, z: -16.6, look: { x: 21, z: -19 } },
      lurkAttack: { x: 27.0, z: -15.0, look: { x: 21, z: -19 } },
      postHolds: [
        { x: 26.8, z: -20.1, look: { x: 17, z: -20 } },
        { x: 18.0, z: -16.6, look: { x: 13, z: -9 } },
        { x: 14.8, z: -18.5, look: { x: 21, z: -19 } },
        { x: 21.0, z: -16.4, look: { x: 18, z: -24 } }
      ]
    },
    B: {
      mainStage: { x: -13.2, z: 2.0, look: { x: -13, z: -10 } },
      supportStage: { x: -13.2, z: 6.5, look: { x: -13, z: -10 } },
      lurkStage: { x: -15.0, z: -1.5, look: { x: -21, z: -12 } },
      mainAttack: { x: -17.4, z: -16.0, look: { x: -21, z: -19 } },
      lurkAttack: { x: -27.0, z: -15.0, look: { x: -21, z: -19 } },
      postHolds: [
        { x: -24.0, z: -22.9, look: { x: -15, z: -20 } },
        { x: -18.6, z: -22.4, look: { x: -21, z: -19 } },
        { x: -17.4, z: -16.0, look: { x: -13, z: -9 } },
        { x: -14.8, z: -18.5, look: { x: -21, z: -19 } }
      ]
    }
  };
  for (const [area, plan] of Object.entries(tactical)) {
    const spots = [...plan.holds, ...plan.guards, ...plan.flank, plan.cutoff];
    for (const spot of spots) if (solidAt(spot.x, spot.z)) warnings.push(`${area} tactical spot inside wall at ${spot.x},${spot.z}`);
  }
  for (const [area, plan] of Object.entries(tacticalT)) {
    const spots = [plan.mainStage, plan.supportStage, plan.lurkStage, plan.mainAttack, plan.lurkAttack, ...plan.postHolds];
    for (const spot of spots) if (solidAt(spot.x, spot.z)) warnings.push(`T ${area} tactical spot inside wall at ${spot.x},${spot.z}`);
  }
  if (warnings.length && typeof console !== 'undefined') console.warn('[csgo world]', warnings.join('; '));

  return {
    group,
    colliders,
    wallRects,
    sights: sightRects,
    sites,
    spawn,
    botSpawns,
    tBotSpawns,
    tactical,
    tacticalT,
    bounds: { minX: MIN_X, maxX: MIN_X + COLS, minZ: MIN_Z, maxZ: MIN_Z + ROWS },
    nav: { nodes: navNodes, findPath },
    move,
    groundAt,
    raycast,
    canSee,
    solidAt,
    update(dt) {
      const pos = dust.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) + dt * 0.06;
        if (y > 4.6) y = 0.25;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
    }
  };
}
