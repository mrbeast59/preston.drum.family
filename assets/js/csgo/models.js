// CSGO - low-poly models with real silhouettes.
// Dependency-free ES module: Three.js is passed in so the page can use an import map.
//
// Conventions
//   Bot: origin at the feet (y = 0), faces +Z when group.rotation.y = 0,
//        about 1.8 units tall. Every hit mesh carries userData.zone of
//        'head' | 'body' | 'legs', so a raycast can map a hit to a damage zone.
//   Bomb: origin at the bottom centre, sits on the floor.
//   Weapon: barrel points along -Z, muzzle is an Object3D at the tip.

function standard(THREE, color, rough = 0.82, metal = 0.04, extra = null) {
  const params = { color, roughness: rough, metalness: metal };
  if (extra) Object.assign(params, extra);
  return new THREE.MeshStandardMaterial(params);
}

function tag(mesh, zone) {
  mesh.userData.zone = zone;
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  return mesh;
}

let blobShadowCache = null;
function blobShadowTexture(THREE) {
  if (blobShadowCache) return blobShadowCache;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, 'rgba(0,0,0,0.55)');
    g.addColorStop(0.5, 'rgba(0,0,0,0.3)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  blobShadowCache = tex;
  return tex;
}

let glowCache = null;
function glowTexture(THREE) {
  if (glowCache) return glowCache;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,236,210,1)');
    g.addColorStop(0.25, 'rgba(255,80,50,.95)');
    g.addColorStop(0.6, 'rgba(255,40,20,.35)');
    g.addColorStop(1, 'rgba(255,30,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  glowCache = tex;
  return tex;
}

function box(THREE, w, h, d, material, x, y, z, zone) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (zone) tag(mesh, zone);
  return mesh;
}

function cyl(THREE, rTop, rBottom, height, material, x, y, z, zone, seg = 8) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, height, seg), material);
  mesh.position.set(x, y, z);
  if (zone) tag(mesh, zone);
  return mesh;
}

/**
 * Counter-Terrorist / Terrorist bot with a readable silhouette.
 * Variants 0..2 are CT operatives; 3..5 are T fighters (main.js passes
 * index for CT bots and index + 3 for T bots).
 */
export function createBotModel(THREE, variant) {
  const raw = Math.abs(Math.trunc(Number(variant) || 0));
  const isT = raw >= 3;
  const v = raw % 3;

  const group = new THREE.Group();
  group.name = 'bot';
  group.userData.kind = 'bot';
  group.userData.team = isT ? 'T' : 'CT';
  group.userData.variant = raw;

  const root = new THREE.Group();
  root.name = 'bot-root';
  group.add(root);

  // Soft contact shadow so the bot sits on the sand.
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.05, 1.05),
    new THREE.MeshBasicMaterial({
      map: blobShadowTexture(THREE), color: 0x000000, transparent: true, opacity: 0.55,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1
    })
  );
  shadow.name = 'bot-shadow';
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  shadow.renderOrder = 1;
  shadow.raycast = () => {};
  group.add(shadow);

  // Team palettes.
  const coatShades = isT ? [0x8f7c5a, 0x97845f, 0x857250] : [0x2f3c4a, 0x344250, 0x2b3743];
  const vestShades = isT ? [0x3d3527, 0x453c2c, 0x372f22] : [0x1d242b, 0x222a32, 0x1a2027];
  const trouserShades = isT ? [0x4c4534, 0x534b39, 0x463f2f] : [0x252d35, 0x2a323c, 0x212830];
  const matCoat = standard(THREE, coatShades[v], 0.9, 0.02);
  const matVest = standard(THREE, vestShades[v], 0.86, 0.06);
  const matVestDark = standard(THREE, isT ? 0x2a241a : 0x14191e, 0.9, 0.04);
  const matPants = standard(THREE, trouserShades[v], 0.92, 0.02);
  const matBoot = standard(THREE, isT ? 0x3a2a1c : 0x141619, 0.92, 0.03);
  const matSkin = standard(THREE, isT ? 0xb98d6b : 0xc39a7a, 0.88, 0.0);
  const matGlove = standard(THREE, isT ? 0x6d5c45 : 0x14171b, 0.9, 0.02);
  const matHelmet = standard(THREE, 0x222a32, 0.55, 0.22);
  const matMask = standard(THREE, isT ? 0x1d1f1d : 0x111417, 0.95, 0.02);
  const matVisor = standard(THREE, 0xd9a13d, 0.3, 0.25, { emissive: 0x8a5a12, emissiveIntensity: 0.9 });
  const matGun = standard(THREE, 0x1a1d20, 0.45, 0.55);
  const matGunWood = standard(THREE, 0x7a4a24, 0.62, 0.05);
  const matPatch = standard(THREE, isT ? 0x6f6650 : 0x9aa6b1, 0.85, 0.03);
  const matPack = standard(THREE, isT ? 0x5d5038 : 0x4b5148, 0.92, 0.02);
  const matKnee = standard(THREE, isT ? 0x2a251d : 0x12161a, 0.85, 0.05);

  // --- Legs: pivots at the hips so they can swing ---------------------------
  const legs = new THREE.Group();
  legs.name = 'bot-legs';
  legs.position.y = 0.84;
  legs.userData.zone = 'legs';

  const legPivots = [];
  const legMeshes = [];
  const bootMeshes = [];
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.115, 0, 0);
    const thigh = box(THREE, 0.17, 0.42, 0.19, matPants, 0, -0.21, 0, 'legs');
    const knee = box(THREE, 0.175, 0.13, 0.055, matKnee, 0, -0.4, 0.095, 'legs');
    const shin = box(THREE, 0.15, 0.34, 0.16, matPants, 0, -0.58, 0.005, 'legs');
    const boot = box(THREE, 0.17, 0.13, 0.28, matBoot, 0, -0.765, 0.04, 'legs');
    const toe = box(THREE, 0.16, 0.085, 0.09, matBoot, 0, -0.785, 0.16, 'legs');
    const holster = i === 0 ? box(THREE, 0.07, 0.16, 0.12, matVestDark, 0.1, -0.26, 0.02, 'legs') : null;
    pivot.add(thigh, knee, shin, boot, toe);
    if (holster) pivot.add(holster);
    legs.add(pivot);
    legPivots.push(pivot);
    legMeshes.push(thigh);
    bootMeshes.push(boot);
  }
  root.add(legs);

  // --- Hips, torso, plate carrier / chest rig -------------------------------
  const body = new THREE.Group();
  body.name = 'bot-body';
  body.userData.zone = 'body';
  body.position.y = 0;
  const belt = box(THREE, 0.45, 0.1, 0.27, matVestDark, 0, 0.92, 0, 'body');
  const buckle = box(THREE, 0.08, 0.07, 0.03, matPatch, 0, 0.92, 0.145, 'body');
  const torso = box(THREE, 0.42, 0.46, 0.25, matCoat, 0, 1.2, 0, 'body');
  const vest = box(THREE, 0.48, 0.35, 0.31, matVest, 0, 1.24, 0.005, 'body');
  const collar = box(THREE, 0.24, 0.09, 0.24, matVestDark, 0, 1.47, -0.01, 'body');
  const patch = box(THREE, 0.16, 0.1, 0.035, matPatch, isT ? 0.12 : -0.12, 1.32, 0.165, 'body');
  const pouches = [];
  for (let i = 0; i < 3; i++) {
    const pouch = box(THREE, 0.095, 0.14, 0.075, matVestDark, -0.14 + i * 0.14, 1.15, 0.19, 'body');
    const tab = box(THREE, 0.075, 0.03, 0.015, matPatch, -0.14 + i * 0.14, 1.21, 0.235, 'body');
    pouches.push(pouch, tab);
  }
  const pack = isT ? null : box(THREE, 0.31, 0.34, 0.13, matPack, 0, 1.22, -0.2, 'body');
  const packPocket = isT ? null : box(THREE, 0.24, 0.14, 0.06, matVestDark, 0, 1.15, -0.28, 'body');
  const radio = box(THREE, 0.058, 0.14, 0.05, matGun, 0.19, 1.36, -0.16, 'body');
  const antenna = box(THREE, 0.014, 0.2, 0.014, matGun, 0.19, 1.52, -0.16, 'body');
  const backRig = isT ? box(THREE, 0.32, 0.3, 0.11, matPack, 0, 1.22, -0.18, 'body') : null;
  const shemagh = isT ? box(THREE, 0.37, 0.14, 0.3, standard(THREE, 0x9a8a68, 0.95, 0.01), 0, 1.47, 0.005, 'body') : null;
  body.add(...[belt, buckle, torso, vest, collar, patch, pack, packPocket, radio, antenna, backRig, shemagh, ...pouches].filter(Boolean));

  // --- Arms: angled forward holding the rifle -------------------------------
  const armPivots = [];
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.29, 1.4, 0);
    pivot.rotation.set(-1.05, 0, side * 0.15);
    const shoulder = box(THREE, 0.15, 0.16, 0.2, matVest, side * 0.01, 0, 0, 'body');
    const upper = box(THREE, 0.125, 0.32, 0.13, matCoat, 0, -0.18, 0, 'body');
    const elbow = box(THREE, 0.115, 0.13, 0.125, matVestDark, 0, -0.35, 0, 'body');
    const forearm = box(THREE, 0.105, 0.26, 0.11, matCoat, 0, -0.47, 0.01, 'body');
    const glove = box(THREE, 0.1, 0.11, 0.12, matGlove, 0, -0.62, 0.02, 'body');
    pivot.add(shoulder, upper, elbow, forearm, glove);
    body.add(pivot);
    armPivots.push(pivot);
  }

  // --- Rifle held across the chest (M4 for CT, AK for T) --------------------
  const rifle = new THREE.Group();
  rifle.name = 'bot-rifle';
  rifle.position.set(0.11, 1.15, 0.25);
  rifle.rotation.set(0.05, -0.4, 0.06);
  const gunMat = isT ? matGun : matGun;
  const furniture = isT ? matGunWood : standard(THREE, 0x23272b, 0.75, 0.05);
  const rifleBody = box(THREE, 0.065, 0.095, 0.5, gunMat, 0, 0, 0, 'body');
  const rifleStock = box(THREE, 0.05, 0.085, 0.28, furniture, 0, -0.015, 0.3, 'body');
  const rifleHandguard = box(THREE, 0.06, 0.07, 0.22, furniture, 0, 0.005, -0.3, 'body');
  const rifleBarrel = box(THREE, 0.028, 0.028, 0.22, gunMat, 0, 0.015, -0.52, 'body');
  const rifleMag = isT
    ? box(THREE, 0.05, 0.16, 0.075, standard(THREE, 0x8a4a22, 0.6, 0.08), 0, -0.11, -0.07, 'body')
    : box(THREE, 0.045, 0.15, 0.065, gunMat, 0, -0.1, -0.07, 'body');
  if (isT) {
    rifleMag.rotation.x = 0.28;
    const sight = box(THREE, 0.02, 0.06, 0.02, gunMat, 0, 0.07, -0.36, 'body');
    rifle.add(sight);
  } else {
    const carry = box(THREE, 0.02, 0.025, 0.2, gunMat, 0, 0.07, -0.02, 'body');
    const scope = box(THREE, 0.055, 0.06, 0.16, matVestDark, 0, 0.1, -0.02, 'body');
    rifle.add(carry, scope);
  }
  rifle.add(rifleBody, rifleStock, rifleHandguard, rifleBarrel, rifleMag);
  body.add(rifle);
  root.add(body);

  // --- Head: neck, face, team-specific head gear -----------------------------
  const head = new THREE.Group();
  head.name = 'bot-head';
  head.position.y = 1.5;
  head.userData.zone = 'head';

  const neck = box(THREE, 0.12, 0.11, 0.12, matSkin, 0, 0.02, 0, 'head');
  if (isT) {
    // Balaclava: covered head with a narrow skin band around the eyes.
    const wrap = box(THREE, 0.23, 0.25, 0.24, matMask, 0, 0.15, 0, 'head');
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.125, 10, 8), matMask);
    crown.position.set(0, 0.25, -0.005);
    crown.scale.set(1, 0.72, 1.02);
    tag(crown, 'head');
    const eyes = box(THREE, 0.185, 0.055, 0.035, matSkin, 0, 0.18, 0.115, 'head');
    const brow = box(THREE, 0.2, 0.026, 0.04, matMask, 0, 0.212, 0.12, 'head');
    const headband = box(THREE, 0.245, 0.045, 0.25, standard(THREE, 0x5d5340, 0.9, 0.02), 0, 0.25, 0, 'head');
    head.add(neck, wrap, crown, eyes, brow, headband);
  } else {
    // Tactical helmet, amber goggles and a dark respirator.
    const face = box(THREE, 0.22, 0.22, 0.22, matMask, 0, 0.14, 0, 'head');
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 9), matHelmet);
    helmet.position.set(0, 0.2, -0.006);
    helmet.scale.set(1.04, 0.84, 1.08);
    tag(helmet, 'head');
    const brim = box(THREE, 0.27, 0.035, 0.29, matHelmet, 0, 0.085, 0.015, 'head');
    const goggles = box(THREE, 0.2, 0.065, 0.045, matVisor, 0, 0.17, 0.13, 'head');
    const strap = box(THREE, 0.26, 0.03, 0.25, matVestDark, 0, 0.13, 0, 'head');
    const mask = box(THREE, 0.17, 0.11, 0.08, matVestDark, 0, 0.075, 0.105, 'head');
    const filterL = cyl(THREE, 0.035, 0.035, 0.05, matHelmet, 0.06, 0.07, 0.15, 'head', 8);
    filterL.rotation.x = Math.PI / 2;
    const filterR = filterL.clone();
    filterR.position.x = -0.06;
    const nvg = box(THREE, 0.06, 0.05, 0.06, matVestDark, 0, 0.24, 0.13, 'head');
    head.add(neck, face, helmet, brim, goggles, strap, mask, filterL, filterR, nvg);
  }
  root.add(head);

  // Keep the original transform values so animation can restore them.
  const baseHeadY = head.position.y;
  const baseRootY = root.position.y;
  let phase = 0;
  let clock = 0;
  let dead = false;

  function update(dt, speed) {
    if (dead) return;
    const step = Math.max(0, Math.min(1.6, Number(speed) || 0));
    const delta = Math.max(0, Math.min(0.05, Number(dt) || 0));
    clock += delta;

    if (step > 0.05) {
      phase += delta * (3.6 + step * 6.2);
      const swing = Math.sin(phase) * Math.min(0.72, 0.24 + step * 0.36);
      legPivots[0].rotation.x = swing;
      legPivots[1].rotation.x = -swing;
      armPivots[0].rotation.x = -1.05 - swing * 0.1;
      armPivots[1].rotation.x = -1.05 + swing * 0.1;
      root.position.y = baseRootY + Math.abs(Math.sin(phase)) * 0.022;
      body.rotation.x = 0.06 + step * 0.025;
      body.rotation.z = Math.sin(phase) * 0.018;
      rifle.position.y = 1.15 + Math.sin(phase * 2) * 0.008;
      head.rotation.x = -body.rotation.x * 0.6;
    } else {
      legPivots[0].rotation.x *= 0.82;
      legPivots[1].rotation.x *= 0.82;
      armPivots[0].rotation.x += (-1.05 - armPivots[0].rotation.x) * 0.2;
      armPivots[1].rotation.x += (-1.05 - armPivots[1].rotation.x) * 0.2;
      root.position.y = baseRootY + Math.sin(clock * 1.5) * 0.007;
      body.rotation.x *= 0.85;
      body.rotation.z *= 0.85;
      head.rotation.x = Math.sin(clock * 1.3) * 0.02;
      head.position.y = baseHeadY + Math.sin(clock * 1.6) * 0.003;
    }
  }

  // Short death animation: the body topples forward and the limbs go limp.
  function setDead() {
    if (dead) return;
    dead = true;
    api.alive = false;
    group.userData.dead = true;
    const duration = 520;
    const start = typeof performance !== 'undefined' ? performance.now() : 0;
    const fall = () => {
      if (typeof requestAnimationFrame !== 'function') return;
      const t = Math.min(1, ((typeof performance !== 'undefined' ? performance.now() : 0) - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      root.rotation.x = -1.5 * ease;
      root.position.y = baseRootY + 0.14 * ease;
      legPivots[0].rotation.x = -0.45 * ease;
      legPivots[1].rotation.x = 0.3 * ease;
      armPivots[0].rotation.x = -1.05 + 0.7 * ease;
      armPivots[1].rotation.x = -1.05 + 0.4 * ease;
      armPivots[0].rotation.z = 0.15 + 0.35 * ease;
      armPivots[1].rotation.z = -0.15 - 0.3 * ease;
      head.rotation.z = 0.25 * ease;
      body.rotation.x = 0;
      body.rotation.z = 0;
      rifle.rotation.x = 0.05 - 0.5 * ease;
      if (t < 1) requestAnimationFrame(fall);
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(fall);
    else {
      root.rotation.x = -1.5;
      root.position.y = baseRootY + 0.14;
      legPivots[0].rotation.x = -0.45;
      legPivots[1].rotation.x = 0.3;
      armPivots[0].rotation.x = -0.35;
      armPivots[1].rotation.x = -0.65;
      head.rotation.z = 0.25;
      body.rotation.x = 0;
    }
  }

  const api = {
    group,
    head,
    body,
    legs,
    alive: true,
    update,
    setDead,
    rifle
  };
  return api;
}

/**
 * The C4-style bomb case. Origin at the bottom centre. Returns the LED
 * material handle plus a soft red glow sprite for the blink.
 */
export function createBombModel(THREE) {
  const group = new THREE.Group();
  group.name = 'bomb';

  const matCase = standard(THREE, 0x3b402c, 0.9, 0.05);
  const matCaseDark = standard(THREE, 0x24281a, 0.92, 0.04);
  const matTape = standard(THREE, 0xb7ad8d, 0.95, 0.0);
  const matMetal = standard(THREE, 0x5a5f63, 0.6, 0.3);
  const matKeypad = standard(THREE, 0x141715, 0.7, 0.1);
  const matLed = standard(THREE, 0xff2b1e, 0.4, 0.1, { emissive: 0xff1a0d, emissiveIntensity: 2.0 });
  const wireMat = (hex) => standard(THREE, hex, 0.65, 0.1);

  const caseMesh = box(THREE, 0.5, 0.2, 0.32, matCase, 0, 0.1, 0);
  const lid = box(THREE, 0.52, 0.045, 0.34, matCaseDark, 0, 0.22, 0);
  const tape = box(THREE, 0.52, 0.085, 0.022, matTape, 0, 0.115, 0.165);
  const tapeBack = box(THREE, 0.52, 0.085, 0.022, matTape, 0, 0.115, -0.165);
  const handle = box(THREE, 0.16, 0.035, 0.035, matMetal, 0, 0.3, 0.02);
  const handleL = box(THREE, 0.03, 0.07, 0.035, matMetal, -0.08, 0.26, 0.02);
  const handleR = box(THREE, 0.03, 0.07, 0.035, matMetal, 0.08, 0.26, 0.02);
  const keypad = box(THREE, 0.17, 0.11, 0.03, matKeypad, -0.1, 0.13, 0.155);
  const screen = box(THREE, 0.12, 0.045, 0.02, standard(THREE, 0x5a1710, 0.4, 0.1, { emissive: 0xff2a12, emissiveIntensity: 0.9 }), -0.1, 0.16, 0.175);
  const keys = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) keys.push(box(THREE, 0.032, 0.022, 0.012, matMetal, -0.155 + c * 0.055, 0.115 - r * 0.032, 0.175));
  const plate = box(THREE, 0.16, 0.12, 0.035, matMetal, 0.12, 0.12, 0.15);
  const led = box(THREE, 0.045, 0.032, 0.03, matLed, 0.12, 0.178, 0.165);
  led.name = 'bomb-led';
  led.userData.zone = 'led';
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 5), matMetal);
  antenna.position.set(-0.19, 0.36, -0.07);
  antenna.rotation.z = 0.18;
  // Coloured detonator wires over the lid.
  const wires = [
    [0x2c2c2c, 0.1, 0.255, 0.06, 0.16, 0.012],
    [0xc23a2c, -0.06, 0.26, 0.02, 0.2, 0.011],
    [0xd9b23c, 0.02, 0.255, -0.06, 0.18, 0.011]
  ].map(([hex, x, y, z, len, r]) => {
    const wire = box(THREE, r, r, len, wireMat(hex), x, y, z);
    wire.rotation.y = (x * 2.3) % 0.7;
    return wire;
  });
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture(THREE), color: 0xff4a32, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  glow.position.set(0.12, 0.19, 0.2);
  glow.scale.set(0.42, 0.42, 1);
  glow.name = 'bomb-glow';

  group.add(caseMesh, lid, tape, tapeBack, handle, handleL, handleR, keypad, screen, ...keys, plate, led, antenna, ...wires, glow);
  group.userData.led = led;
  group.userData.glow = glow;
  return { group, led, glow, case: caseMesh };
}

// Procedural gun finishes (dark steel, worn polymer, wood, brass).
let gunGrainCache = null;
function gunGrainTexture(THREE) {
  if (gunGrainCache) return gunGrainCache;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#8a5226';
    ctx.fillRect(0, 0, 128, 128);
    let seed = 77;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 90; i++) {
      const y = rnd() * 128;
      ctx.strokeStyle = rnd() > 0.5 ? `rgba(48,24,8,${0.12 + rnd() * 0.22})` : `rgba(236,180,110,${0.08 + rnd() * 0.14})`;
      ctx.lineWidth = 0.6 + rnd() * 1.6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(40, y + (rnd() - 0.5) * 8, 88, y + (rnd() - 0.5) * 8, 128, y + (rnd() - 0.5) * 5);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const x = rnd() * 128, y = rnd() * 128;
      ctx.strokeStyle = 'rgba(40,20,6,.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(x, y, 4 + rnd() * 7, 2 + rnd() * 3, rnd(), 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  gunGrainCache = tex;
  return tex;
}

/**
 * First-person weapon model. Barrel points along -Z; `muzzle` marks the tip
 * and `mag` is the removable magazine mesh (used by the reload animation).
 * Hands and arms are added by the game (addViewmodelArms in main.js).
 */
export function createWeaponModel(THREE, kind) {
  const type = ['pistol', 'smg', 'rifle', 'sniper', 'shotgun', 'lmg', 'knife'].includes(kind) ? kind : 'rifle';
  const group = new THREE.Group();
  group.name = 'viewmodel-' + type;

  const steel = new THREE.MeshStandardMaterial({ color: 0x2b3036, roughness: 0.4, metalness: 0.62 });
  const steelWorn = new THREE.MeshStandardMaterial({ color: 0x454c54, roughness: 0.46, metalness: 0.6 });
  const steelDark = new THREE.MeshStandardMaterial({ color: 0x1a1d21, roughness: 0.52, metalness: 0.5 });
  const polymer = new THREE.MeshStandardMaterial({ color: 0x1e2226, roughness: 0.82, metalness: 0.05 });
  const wood = new THREE.MeshStandardMaterial({ map: gunGrainTexture(THREE), color: 0xffffff, roughness: 0.58, metalness: 0.03 });
  const woodDark = new THREE.MeshStandardMaterial({ map: gunGrainTexture(THREE), color: 0xb08a66, roughness: 0.6, metalness: 0.03 });
  const olive = new THREE.MeshStandardMaterial({ color: 0x53603f, roughness: 0.62, metalness: 0.06 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xb9924a, roughness: 0.32, metalness: 0.75 });
  const lens = new THREE.MeshStandardMaterial({ color: 0x152836, roughness: 0.12, metalness: 0.6, emissive: 0x0b1a26, emissiveIntensity: 0.6 });
  const redDot = new THREE.MeshStandardMaterial({ color: 0xff3b30, roughness: 0.3, metalness: 0.2, emissive: 0xff1e14, emissiveIntensity: 1.4 });

  const add = (mesh) => { group.add(mesh); return mesh; };
  const tube = (radius, length, material, x, y, z, seg = 10) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, seg), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };
  let mag = null;

  if (type === 'rifle') {
    // AK-pattern rifle: dark receiver, wood furniture, curved magazine.
    add(box(THREE, 0.062, 0.085, 0.33, steel, 0, 0.005, -0.05));
    add(box(THREE, 0.05, 0.032, 0.2, steelDark, 0, 0.062, -0.07));
    add(box(THREE, 0.064, 0.024, 0.035, steelWorn, 0, 0.085, -0.17));
    add(box(THREE, 0.044, 0.05, 0.032, steelWorn, 0, 0.085, 0.01));
    const stock = box(THREE, 0.052, 0.1, 0.26, wood, 0, -0.03, 0.23);
    stock.rotation.x = -0.07;
    add(stock);
    add(box(THREE, 0.058, 0.12, 0.026, steelDark, 0, -0.048, 0.36));
    add(box(THREE, 0.068, 0.068, 0.2, wood, 0, 0.006, -0.29));
    add(box(THREE, 0.036, 0.036, 0.14, steel, 0, 0.056, -0.3));
    add(box(THREE, 0.07, 0.02, 0.02, steelWorn, 0, 0.006, -0.4));
    tube(0.012, 0.3, steel, 0, 0.022, -0.52);
    const brake = tube(0.021, 0.055, steelDark, 0, 0.022, -0.69);
    add(box(THREE, 0.02, 0.06, 0.022, steel, 0, 0.065, -0.6));
    add(box(THREE, 0.05, 0.115, 0.06, polymer, 0, -0.09, 0.07)).rotation.x = -0.2;
    add(box(THREE, 0.012, 0.012, 0.075, steelDark, 0, -0.055, -0.005));
    add(box(THREE, 0.024, 0.03, 0.03, steelWorn, 0.04, 0.02, 0.02));
    // Two-part curved magazine.
    mag = new THREE.Group();
    const m1 = box(THREE, 0.042, 0.11, 0.07, steelDark, 0, -0.04, 0);
    m1.rotation.x = 0.16;
    const m2 = box(THREE, 0.04, 0.09, 0.066, steelDark, 0, -0.12, 0.018);
    m2.rotation.x = 0.32;
    const mw = box(THREE, 0.044, 0.02, 0.074, woodDark, 0, -0.025, -0.004);
    mw.rotation.x = 0.16;
    mag.add(m1, m2, mw);
    mag.position.set(0, -0.085, -0.07);
    group.add(mag);
    // Trigger guard.
    add(box(THREE, 0.02, 0.008, 0.07, steelDark, 0, -0.078, 0.005));
    void brake;
  } else if (type === 'pistol') {
    // Compact polymer-frame pistol (Glock silhouette, no suppressor).
    add(box(THREE, 0.046, 0.058, 0.2, steel, 0, 0.035, -0.06));
    add(box(THREE, 0.042, 0.014, 0.16, steelWorn, 0, 0.068, -0.06));
    add(box(THREE, 0.043, 0.046, 0.15, polymer, 0, -0.018, -0.035));
    const grip = box(THREE, 0.044, 0.135, 0.06, polymer, 0, -0.088, 0.045);
    grip.rotation.x = -0.22;
    add(grip);
    add(box(THREE, 0.048, 0.075, 0.012, steelDark, 0, -0.085, 0.078)).rotation.x = -0.22;
    add(box(THREE, 0.01, 0.028, 0.014, steel, 0, 0.0, -0.02));
    add(box(THREE, 0.036, 0.01, 0.07, polymer, 0, -0.06, -0.015));
    add(box(THREE, 0.01, 0.022, 0.02, steelWorn, 0, 0.08, -0.145));
    add(box(THREE, 0.032, 0.018, 0.018, steelWorn, 0, 0.08, 0.03));
    tube(0.012, 0.026, steelDark, 0, 0.035, -0.168);
    // Rear slide serrations and ejection port give the Glock its read.
    for (let i = 0; i < 4; i++) add(box(THREE, 0.048, 0.05, 0.007, steelDark, 0, 0.036, 0.002 + i * 0.011));
    add(box(THREE, 0.03, 0.01, 0.05, steelDark, 0, 0.066, -0.05));
    add(box(THREE, 0.05, 0.012, 0.03, steelWorn, 0, 0.052, -0.012));
    // Magazine base plate sits at the bottom of the grip.
    mag = box(THREE, 0.04, 0.022, 0.058, steelDark, 0, -0.158, 0.06);
    mag.rotation.x = -0.22;
    group.add(mag);
  } else if (type === 'smg') {
    add(box(THREE, 0.07, 0.086, 0.28, polymer, 0, 0, -0.02));
    add(box(THREE, 0.05, 0.022, 0.24, steelDark, 0, 0.055, -0.06));
    add(box(THREE, 0.055, 0.06, 0.14, polymer, 0, 0.0, -0.22));
    tube(0.013, 0.16, steel, 0, 0.02, -0.34);
    tube(0.02, 0.05, steelDark, 0, 0.02, -0.42);
    add(box(THREE, 0.03, 0.03, 0.09, steelWorn, 0, 0.062, -0.2));
    add(box(THREE, 0.024, 0.034, 0.03, steelDark, 0, 0.092, -0.2));
    add(box(THREE, 0.014, 0.014, 0.012, redDot, 0, 0.092, -0.183));
    const stock = box(THREE, 0.035, 0.055, 0.17, steelDark, 0, 0.012, 0.19);
    add(stock);
    add(box(THREE, 0.04, 0.075, 0.03, polymer, 0, 0.01, 0.29));
    add(box(THREE, 0.046, 0.12, 0.06, polymer, 0, -0.09, 0.05)).rotation.x = -0.2;
    add(box(THREE, 0.036, 0.008, 0.06, steelDark, 0, -0.07, -0.005));
    mag = box(THREE, 0.034, 0.17, 0.05, steelDark, 0, -0.12, -0.035);
    mag.rotation.x = 0.12;
    group.add(mag);
    add(box(THREE, 0.038, 0.02, 0.056, steelWorn, 0, -0.048, -0.04));
  } else if (type === 'sniper') {
    // Bolt-action sniper rifle with scope and olive stock.
    add(box(THREE, 0.075, 0.09, 0.38, steelWorn, 0, 0.005, -0.04));
    add(box(THREE, 0.05, 0.055, 0.26, olive, 0, 0.012, -0.36));
    tube(0.015, 0.5, steel, 0, 0.02, -0.55);
    tube(0.023, 0.06, steelDark, 0, 0.02, -0.8);
    const stock = box(THREE, 0.06, 0.11, 0.32, olive, 0, -0.025, 0.24);
    stock.rotation.x = -0.05;
    add(stock);
    add(box(THREE, 0.064, 0.13, 0.03, polymer, 0, -0.04, 0.41));
    add(box(THREE, 0.062, 0.045, 0.16, polymer, 0, 0.06, 0.2));
    add(box(THREE, 0.05, 0.12, 0.07, polymer, 0, -0.09, 0.06)).rotation.x = -0.2;
    add(box(THREE, 0.046, 0.012, 0.08, steelDark, 0, -0.075, -0.01));
    // Scope.
    tube(0.038, 0.3, steelDark, 0, 0.115, -0.08);
    tube(0.048, 0.05, steelDark, 0, 0.115, -0.24);
    tube(0.043, 0.04, steelDark, 0, 0.115, 0.08);
    const lensFront = new THREE.Mesh(new THREE.CircleGeometry(0.043, 16), lens);
    lensFront.position.set(0, 0.115, -0.261);
    group.add(lensFront);
    add(box(THREE, 0.03, 0.045, 0.04, steelDark, 0, 0.085, -0.06));
    add(box(THREE, 0.03, 0.045, 0.04, steelDark, 0, 0.085, 0.02));
    add(box(THREE, 0.03, 0.012, 0.012, steelWorn, 0.012, 0.13, -0.08));
    const bolt = box(THREE, 0.09, 0.016, 0.016, steelWorn, 0.07, 0.035, 0.05);
    add(bolt);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), steelDark);
    knob.position.set(0.115, 0.035, 0.05);
    group.add(knob);
    mag = box(THREE, 0.042, 0.12, 0.09, steelDark, 0, -0.075, -0.11);
    mag.rotation.x = 0.08;
    group.add(mag);
  } else if (type === 'shotgun') {
    add(box(THREE, 0.07, 0.095, 0.27, steelDark));
    tube(0.022, 0.5, steel, 0, 0.032, -0.38);
    tube(0.02, 0.42, steelDark, 0, -0.012, -0.34);
    add(box(THREE, 0.056, 0.05, 0.2, wood, 0, 0.006, -0.26));
    const pump = box(THREE, 0.066, 0.056, 0.17, woodDark, 0, -0.012, -0.34);
    add(pump);
    for (let i = 0; i < 5; i++) add(box(THREE, 0.068, 0.062, 0.008, polymer, 0, -0.012, -0.28 - i * 0.03));
    const stock = box(THREE, 0.056, 0.1, 0.28, wood, 0, -0.03, 0.24);
    stock.rotation.x = -0.06;
    add(stock);
    add(box(THREE, 0.06, 0.12, 0.03, polymer, 0, -0.04, 0.39));
    add(box(THREE, 0.048, 0.09, 0.06, polymer, 0, -0.075, 0.08)).rotation.x = -0.2;
    add(box(THREE, 0.014, 0.024, 0.02, brass, 0, 0.075, -0.26));
    add(box(THREE, 0.045, 0.012, 0.06, steelDark, 0, -0.062, 0.02));
    add(box(THREE, 0.012, 0.08, 0.08, steelDark, 0.05, 0.02, -0.02));
  } else if (type === 'lmg') {
    add(box(THREE, 0.095, 0.11, 0.4, steelDark, 0, 0, -0.02));
    add(box(THREE, 0.07, 0.07, 0.22, steel, 0, 0.02, -0.3));
    tube(0.018, 0.36, steelDark, 0, 0.022, -0.46);
    tube(0.026, 0.06, steel, 0, 0.022, -0.65);
    add(box(THREE, 0.06, 0.1, 0.24, polymer, 0, 0, 0.25));
    add(box(THREE, 0.065, 0.13, 0.035, polymer, 0, 0, 0.39));
    add(box(THREE, 0.048, 0.12, 0.065, polymer, 0, -0.1, 0.08)).rotation.x = -0.2;
    add(box(THREE, 0.05, 0.012, 0.07, steelDark, 0, -0.07, -0.02));
    mag = new THREE.Group();
    mag.add(box(THREE, 0.105, 0.16, 0.13, olive));
    mag.add(box(THREE, 0.11, 0.022, 0.135, steelWorn, 0, 0.06, 0));
    mag.add(box(THREE, 0.11, 0.022, 0.135, steelWorn, 0, -0.06, 0));
    mag.position.set(0, -0.14, -0.09);
    group.add(mag);
    add(box(THREE, 0.06, 0.022, 0.34, steelDark, 0, 0.07, -0.14));
    add(box(THREE, 0.022, 0.13, 0.022, steelDark, -0.06, -0.03, -0.36)).rotation.z = -0.35;
    add(box(THREE, 0.022, 0.13, 0.022, steelDark, 0.06, -0.03, -0.36)).rotation.z = 0.35;
    add(box(THREE, 0.015, 0.035, 0.03, steelDark, 0, 0.09, -0.3));
  } else {
    // Knife: clip-point steel blade, guard, polymer handle.
    add(box(THREE, 0.024, 0.07, 0.2, steelWorn, 0, 0.03, -0.13));
    const tip = box(THREE, 0.022, 0.055, 0.07, steelWorn, 0, 0.042, -0.262);
    tip.rotation.x = -0.22;
    add(tip);
    add(box(THREE, 0.015, 0.018, 0.18, steel, 0.013, 0.018, -0.14));
    add(box(THREE, 0.075, 0.022, 0.03, steelDark, 0, 0.0, -0.02));
    const handle = box(THREE, 0.036, 0.05, 0.16, polymer, 0, -0.004, 0.075);
    handle.rotation.x = 0.06;
    add(handle);
    for (let i = 0; i < 4; i++) add(box(THREE, 0.04, 0.052, 0.01, steelDark, 0, -0.004, 0.02 + i * 0.035));
    add(box(THREE, 0.045, 0.06, 0.02, steelWorn, 0, -0.006, 0.165));
  }

  const muzzle = new THREE.Object3D();
  muzzle.name = 'muzzle';
  const muzzleZ = { pistol: -0.335, smg: -0.46, rifle: -0.735, sniper: -0.845, shotgun: -0.75, lmg: -0.69, knife: -0.3 }[type];
  muzzle.position.set(0, type === 'pistol' ? 0.035 : type === 'sniper' ? 0.02 : 0.022, muzzleZ);
  group.add(muzzle);

  group.userData.kind = type;
  return { group, muzzle, mag };
}

/**
 * Additive muzzle flash sprite with a generated star-burst texture.
 */
export function createMuzzleSprite(THREE) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255,255,240,1)');
    gradient.addColorStop(0.18, 'rgba(255,232,160,.98)');
    gradient.addColorStop(0.42, 'rgba(255,160,56,.6)');
    gradient.addColorStop(0.72, 'rgba(255,110,24,.18)');
    gradient.addColorStop(1, 'rgba(255,90,10,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    // Star-burst spikes (longer sideways and forward).
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255,238,190,.95)';
    const spikes = [
      [Math.PI / 2, 58, 3.4],
      [-Math.PI / 2, 58, 3.4],
      [0, 46, 3],
      [Math.PI, 46, 3],
      [Math.PI / 4, 36, 2.4],
      [-Math.PI / 4, 36, 2.4],
      [Math.PI * 0.75, 36, 2.4],
      [-Math.PI * 0.75, 36, 2.4]
    ];
    for (const [angle, length, width] of spikes) {
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(size / 2, size / 2);
      ctx.lineTo(size / 2 + Math.cos(angle) * length, size / 2 + Math.sin(angle) * length);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,250,232,.98)';
    ctx.beginPath();
    ctx.ellipse(size / 2, size / 2, 13, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({
    map: texture,
    color: 0xffffff,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    depthTest: false
  });
  const sprite = new THREE.Sprite(material);
  sprite.name = 'muzzle-flash';
  sprite.scale.set(0.46, 0.46, 1);
  sprite.visible = false;
  sprite.renderOrder = 20;
  return sprite;
}
