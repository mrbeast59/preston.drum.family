// CSGO - low-poly models.
// Dependency-free ES module: Three.js is passed in so the page can use an import map.
//
// Conventions
//   Bot: origin at the feet (y = 0), faces +Z when group.rotation.y = 0,
//        about 1.8 units tall. Every hit mesh carries userData.zone of
//        'head' | 'body' | 'legs', so a raycast can map a hit to a damage zone.
//   Bomb: origin at the bottom centre, sits on the floor.
//   Weapon: barrel points along -Z, muzzle is an Object3D at the tip.
//   Muzzle sprite: additive, invisible until the game toggles it.

const VEST_SHADES = [0x49545f, 0x515d69, 0x424c57];
const HELMET_SHADES = [0x27303a, 0x2d3742, 0x242c35];

function standard(THREE, color, rough = 0.82, metal = 0.04, extra = null) {
  const params = { color, roughness: rough, metalness: metal };
  if (extra) Object.assign(params, extra);
  return new THREE.MeshStandardMaterial(params);
}

function tag(mesh, zone) {
  mesh.userData.zone = zone;
  mesh.castShadow = false;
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

function box(THREE, w, h, d, material, x, y, z, zone) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (zone) tag(mesh, zone);
  return mesh;
}

/**
 * A Counter-Terrorist style bot built from boxes and cylinders.
 * @param {object} THREE the three module
 * @param {number} variant 0..2, provides small colour variations
 */
export function createBotModel(THREE, variant) {
  const v = ((Number(variant) || 0) % 3 + 3) % 3;

  const group = new THREE.Group();
  group.name = 'bot';
  group.userData.kind = 'bot';
  group.userData.variant = v;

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

  const matVest = standard(THREE, VEST_SHADES[v], 0.85, 0.06);
  const matVestDark = standard(THREE, 0x333c45, 0.88, 0.04);
  const matPants = standard(THREE, 0xa8946f, 0.9, 0.02);
  const matBoot = standard(THREE, 0x22262b, 0.95, 0.02);
  const matSkin = standard(THREE, 0xb98d6d, 0.9, 0.0);
  const matHelmet = standard(THREE, HELMET_SHADES[v], 0.7, 0.14);
  const matVisor = standard(THREE, 0xd9a13d, 0.35, 0.2, { emissive: 0x6f470c, emissiveIntensity: 0.75 });
  const matGun = standard(THREE, 0x191c1f, 0.6, 0.35);
  const matGunWood = standard(THREE, 0x5a3f28, 0.8, 0.05);
  const matPatch = standard(THREE, 0x9aa6b1, 0.85, 0.03);
  const matPack = standard(THREE, 0x746a50, 0.92, 0.02);

  // --- Legs: pivots at the hips so they can swing ---------------------------
  const legs = new THREE.Group();
  legs.name = 'bot-legs';
  legs.position.y = 0.78;
  legs.userData.zone = 'legs';

  const legPivots = [];
  const legMeshes = [];
  const bootMeshes = [];
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.14, 0, 0);
    const legMesh = box(THREE, 0.17, 0.72, 0.2, matPants, 0, -0.36, 0, 'legs');
    const boot = box(THREE, 0.19, 0.13, 0.3, matBoot, 0, -0.715, 0.04, 'legs');
    const knee = box(THREE, 0.18, 0.13, 0.05, matBoot, 0, -0.4, 0.115, 'legs');
    pivot.add(legMesh, boot, knee);
    legs.add(pivot);
    legPivots.push(pivot);
    legMeshes.push(legMesh);
    bootMeshes.push(boot);
  }
  root.add(legs);

  // --- Torso: belt, vest, chest patch, shoulders ----------------------------
  const body = new THREE.Group();
  body.name = 'bot-body';
  body.userData.zone = 'body';
  body.position.y = 0;

  const belt = box(THREE, 0.5, 0.1, 0.3, matBoot, 0, 0.88, 0, 'body');
  const torso = box(THREE, 0.48, 0.56, 0.28, matVest, 0, 1.13, 0, 'body');
  const vest = box(THREE, 0.56, 0.4, 0.34, matVestDark, 0, 1.15, 0, 'body');
  const chest = box(THREE, 0.3, 0.2, 0.06, matPatch, 0, 1.24, 0.18, 'body');
  const shoulderL = box(THREE, 0.16, 0.14, 0.24, matVestDark, 0.3, 1.34, 0, 'body');
  const shoulderR = box(THREE, 0.16, 0.14, 0.24, matVestDark, -0.3, 1.34, 0, 'body');
  const pack = box(THREE, 0.3, 0.3, 0.1, matPack, 0, 1.16, -0.2, 'body');
  const packPocket = box(THREE, 0.24, 0.12, 0.05, matVestDark, 0, 1.1, -0.26, 'body');
  const packStrapL = box(THREE, 0.045, 0.36, 0.03, matBoot, 0.12, 1.18, -0.16, 'body');
  const packStrapR = box(THREE, 0.045, 0.36, 0.03, matBoot, -0.12, 1.18, -0.16, 'body');
  const radio = box(THREE, 0.06, 0.13, 0.05, matGun, 0.2, 1.3, -0.22, 'body');
  const antenna = box(THREE, 0.014, 0.17, 0.014, matGun, 0.2, 1.45, -0.22, 'body');
  const pouchL = box(THREE, 0.11, 0.11, 0.07, matPack, 0.17, 0.88, -0.16, 'body');
  const pouchR = box(THREE, 0.11, 0.11, 0.07, matPack, -0.05, 0.88, -0.16, 'body');
  body.add(belt, torso, vest, chest, shoulderL, shoulderR, pack, packPocket, packStrapL, packStrapR, radio, antenna, pouchL, pouchR);

  // --- Arms: angled forward, as if holding a rifle --------------------------
  const armPivots = [];
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.34, 1.36, 0);
    pivot.rotation.x = -1.1;
    pivot.rotation.z = side * 0.16;
    const upper = box(THREE, 0.13, 0.36, 0.14, matVest, 0, -0.17, 0, 'body');
    const glove = box(THREE, 0.12, 0.12, 0.13, matBoot, 0, -0.37, 0, 'body');
    pivot.add(upper, glove);
    body.add(pivot);
    armPivots.push(pivot);
  }

  // --- Rifle held across the chest ------------------------------------------
  const rifle = new THREE.Group();
  rifle.name = 'bot-rifle';
  rifle.position.set(0.1, 1.06, 0.26);
  rifle.rotation.set(0.08, -0.42, 0.06);
  const rifleBody = box(THREE, 0.07, 0.1, 0.66, matGun, 0, 0, 0, 'body');
  const rifleWood = box(THREE, 0.055, 0.06, 0.2, matGunWood, 0, -0.005, 0.3, 'body');
  const rifleMag = box(THREE, 0.05, 0.14, 0.08, matGun, 0, -0.1, -0.04, 'body');
  rifle.add(rifleBody, rifleWood, rifleMag);
  body.add(rifle);
  root.add(body);

  // --- Head: neck, face, helmet, amber visor --------------------------------
  const head = new THREE.Group();
  head.name = 'bot-head';
  head.position.y = 1.46;
  head.userData.zone = 'head';

  const neck = box(THREE, 0.13, 0.1, 0.13, matSkin, 0, 0.02, 0, 'head');
  const face = box(THREE, 0.24, 0.24, 0.24, matSkin, 0, 0.14, 0, 'head');
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.155, 10, 8), matHelmet);
  helmet.position.set(0, 0.19, -0.008);
  helmet.scale.set(1, 0.78, 1);
  tag(helmet, 'head');
  const brim = box(THREE, 0.26, 0.035, 0.28, matHelmet, 0, 0.09, 0.02, 'head');
  const visor = box(THREE, 0.2, 0.055, 0.03, matVisor, 0, 0.13, 0.13, 'head');
  const strap = box(THREE, 0.27, 0.03, 0.27, matVestDark, 0, 0.05, 0, 'head');
  head.add(neck, face, helmet, brim, visor, strap);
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
      phase += delta * (3.4 + step * 5.6);
      const swing = Math.sin(phase) * Math.min(0.7, 0.22 + step * 0.34);
      legPivots[0].rotation.x = swing;
      legPivots[1].rotation.x = -swing;
      armPivots[0].rotation.x = -1.1 - swing * 0.16;
      armPivots[1].rotation.x = -1.1 + swing * 0.16;
      root.position.y = baseRootY + Math.abs(Math.sin(phase)) * 0.018;
    } else {
      legPivots[0].rotation.x *= 0.84;
      legPivots[1].rotation.x *= 0.84;
      armPivots[0].rotation.x += (-1.1 - armPivots[0].rotation.x) * 0.2;
      armPivots[1].rotation.x += (-1.1 - armPivots[1].rotation.x) * 0.2;
      root.position.y = baseRootY + Math.sin(clock * 1.5) * 0.008;
    }

    // A little breathing and a forward lean while running.
    head.position.y = baseHeadY + Math.sin(clock * 1.6) * 0.004;
    body.rotation.x = step > 0.05 ? 0.05 + step * 0.02 : 0;
  }

  function setDead() {
    if (dead) return;
    dead = true;
    api.alive = false;
    group.userData.dead = true;
    root.rotation.x = -1.45;
    root.position.y = 0.14;
    legPivots[0].rotation.x = -0.4;
    legPivots[1].rotation.x = 0.26;
    armPivots[0].rotation.x = -0.35;
    armPivots[1].rotation.x = -0.7;
    head.rotation.z = 0.22;
    body.rotation.x = 0;
  }

  const api = {
    group,
    head,
    body: body,
    legs,
    alive: true,
    update,
    setDead,
    rifle
  };
  return api;
}

/**
 * The C4-style bomb case. Origin at the bottom centre.
 */
export function createBombModel(THREE) {
  const group = new THREE.Group();
  group.name = 'bomb';

  const matCase = standard(THREE, 0x3a3f2c, 0.9, 0.05);
  const matCaseDark = standard(THREE, 0x232719, 0.92, 0.04);
  const matTape = standard(THREE, 0xb7ad8d, 0.95, 0.0);
  const matMetal = standard(THREE, 0x5a5f63, 0.6, 0.3);
  const matLed = standard(THREE, 0xff2b1e, 0.4, 0.1, { emissive: 0xff1a0d, emissiveIntensity: 1.8 });

  const caseMesh = box(THREE, 0.5, 0.24, 0.32, matCase, 0, 0.12, 0);
  const lid = box(THREE, 0.52, 0.04, 0.34, matCaseDark, 0, 0.25, 0);
  const tape = box(THREE, 0.52, 0.09, 0.02, matTape, 0, 0.13, 0.17);
  const tapeBack = box(THREE, 0.52, 0.09, 0.02, matTape, 0, 0.13, -0.17);
  const handle = box(THREE, 0.16, 0.035, 0.035, matMetal, 0, 0.3, 0.02);
  const handleL = box(THREE, 0.03, 0.06, 0.035, matMetal, -0.08, 0.275, 0.02);
  const handleR = box(THREE, 0.03, 0.06, 0.035, matMetal, 0.08, 0.275, 0.02);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 5), matMetal);
  antenna.position.set(-0.19, 0.36, -0.07);
  antenna.rotation.z = 0.18;
  const led = box(THREE, 0.05, 0.03, 0.03, matLed, 0.16, 0.27, 0.08);
  led.name = 'bomb-led';
  led.userData.zone = 'led';

  group.add(caseMesh, lid, tape, tapeBack, handle, handleL, handleR, antenna, led);
  group.userData.led = led;
  return { group, led, case: caseMesh };
}

/**
 * First-person viewmodel. The group origin is near the grip; the barrel
 * points along -Z and `muzzle` marks the tip.
 */
function weaponSkinTexture(THREE, type) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  if (type === 'rifle') {
    ctx.fillStyle = '#191d22';
    ctx.fillRect(0, 0, 256, 128);
    const shards = [
      ['#f0a03c', 0, 0, 118, 0, 62, 48],
      ['#e7e1d4', 60, 0, 196, 0, 140, 34],
      ['#f0a03c', 150, 40, 256, 18, 256, 80],
      ['#2b323a', 0, 70, 58, 128, 0, 128],
      ['#e7e1d4', 110, 82, 180, 58, 166, 110]
    ];
    for (const [fill, x1, y1, x2, y2, x3, y3] of shards) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(10,12,14,.75)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.lineTo(256, 108);
    ctx.moveTo(32, 128);
    ctx.lineTo(140, 0);
    ctx.stroke();
    ctx.fillStyle = '#f0a03c';
    ctx.font = '800 14px monospace';
    ctx.fillText('SOLAR', 192, 112);
  } else {
    ctx.fillStyle = '#182840';
    ctx.fillRect(0, 0, 256, 128);
    const shards = [
      ['#d9a441', 0, 0, 120, 0, 52, 60],
      ['#d9a441', 160, 0, 256, 0, 256, 46],
      ['#e9e2d2', 40, 54, 104, 30, 96, 84],
      ['#d9a441', 148, 70, 256, 44, 256, 126],
      ['#0e1726', 0, 92, 90, 128, 0, 128]
    ];
    for (const [fill, x1, y1, x2, y2, x3, y3] of shards) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(217,164,65,.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 72);
    ctx.lineTo(256, 20);
    ctx.stroke();
    ctx.fillStyle = '#f0d79a';
    ctx.font = '800 13px monospace';
    ctx.fillText('GOLD DUNE', 150, 112);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function createWeaponModel(THREE, kind, options = {}) {
  const type = ['pistol', 'smg', 'rifle', 'sniper', 'shotgun', 'lmg', 'knife'].includes(kind) ? kind : 'rifle';
  const group = new THREE.Group();
  group.name = 'viewmodel-' + type;

  const matMetal = standard(THREE, 0x474d56, 0.46, 0.16);
  const matPolymer = standard(THREE, 0x2b3036, 0.78, 0.04);
  const matGlove = standard(THREE, 0x4f565e, 0.85, 0.02);
  const matGold = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.34, metalness: 0.22, emissive: 0x2a1a04, emissiveIntensity: 0.25 });
  const matSkin = new THREE.MeshStandardMaterial({ map: weaponSkinTexture(THREE, type === 'pistol' ? 'pistol' : 'rifle'), roughness: 0.55, metalness: 0.1 });
  const matGoldSkin = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.4, metalness: 0.15 });
  const tube = (radius, length, material, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 8), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    return mesh;
  };

  if (type === 'rifle') {
    const receiver = box(THREE, 0.08, 0.1, 0.3, matSkin, 0, 0, -0.04);
    const handguard = box(THREE, 0.065, 0.075, 0.2, matSkin, 0, 0.005, -0.24);
    const rail = box(THREE, 0.05, 0.018, 0.26, matMetal, 0, 0.06, -0.16);
    const barrel = tube(0.017, 0.22, matMetal, 0, 0.018, -0.38);
    const muzzleRing = tube(0.024, 0.035, matGold, 0, 0.018, -0.46);
    const stock = box(THREE, 0.055, 0.085, 0.16, matSkin, 0, -0.01, 0.17);
    const butt = box(THREE, 0.06, 0.11, 0.03, matPolymer, 0, -0.01, 0.26);
    const grip = box(THREE, 0.05, 0.13, 0.06, matPolymer, 0, -0.1, 0.05);
    grip.rotation.x = -0.22;
    const magazine = box(THREE, 0.045, 0.17, 0.09, matMetal, 0, -0.11, -0.06);
    magazine.rotation.x = 0.18;
    const magBand = box(THREE, 0.05, 0.024, 0.1, matGold, 0, -0.055, -0.06);
    const accent = box(THREE, 0.054, 0.018, 0.2, matGold, 0, 0.056, -0.2);
    const frontSight = box(THREE, 0.018, 0.05, 0.02, matMetal, 0, 0.09, -0.29);
    const rearSight = box(THREE, 0.04, 0.03, 0.02, matMetal, 0, 0.075, 0.03);
    const charging = box(THREE, 0.02, 0.02, 0.05, matMetal, 0.05, 0.02, -0.1);
    const hand = box(THREE, 0.07, 0.08, 0.11, matGlove, 0.005, -0.11, -0.18);
    const hand2 = box(THREE, 0.07, 0.09, 0.1, matGlove, 0, -0.11, 0.06);
    group.add(receiver, handguard, rail, barrel, muzzleRing, stock, butt, grip, magazine,
      magBand, accent, frontSight, rearSight, charging, hand, hand2);
  } else if (type === 'pistol') {
    const slide = box(THREE, 0.055, 0.07, 0.22, matSkin, 0, 0.03, -0.04);
    const frame = box(THREE, 0.05, 0.045, 0.14, matSkin, 0, -0.035, -0.01);
    const grip = box(THREE, 0.048, 0.13, 0.065, matPolymer, 0, -0.1, 0.04);
    grip.rotation.x = -0.2;
    const trigger = box(THREE, 0.012, 0.03, 0.02, matGold, 0, -0.055, -0.02);
    const guard = box(THREE, 0.04, 0.012, 0.07, matGoldSkin, 0, -0.075, -0.02);
    const sight = box(THREE, 0.015, 0.018, 0.015, matGold, 0, 0.075, -0.13);
    const hammer = box(THREE, 0.02, 0.025, 0.02, matMetal, 0, 0.055, 0.07);
    const hand = box(THREE, 0.065, 0.085, 0.1, matGlove, 0, -0.1, 0.05);
    const suppressor = tube(0.032, 0.17, matMetal, 0, 0.018, -0.21);
    const suppBand = tube(0.036, 0.022, matGold, 0, 0.018, -0.15);
    group.add(slide, frame, grip, trigger, guard, sight, hammer, hand, suppressor, suppBand);
  } else if (type === 'smg') {
    const receiver = box(THREE, 0.075, 0.09, 0.26, matSkin, 0, 0, -0.02);
    const handguard = box(THREE, 0.055, 0.06, 0.13, matSkin, 0, 0.005, -0.19);
    const rail = box(THREE, 0.04, 0.016, 0.2, matMetal, 0, 0.052, -0.12);
    const barrel = tube(0.015, 0.14, matMetal, 0, 0.015, -0.29);
    const muzzleRing = tube(0.021, 0.03, matGold, 0, 0.015, -0.36);
    const stock = box(THREE, 0.04, 0.06, 0.13, matPolymer, 0, 0.005, 0.17);
    const grip = box(THREE, 0.045, 0.12, 0.06, matPolymer, 0, -0.1, 0.06);
    grip.rotation.x = -0.2;
    const magazine = box(THREE, 0.038, 0.16, 0.06, matMetal, 0, -0.11, -0.03);
    magazine.rotation.x = 0.16;
    const magBand = box(THREE, 0.042, 0.02, 0.065, matGold, 0, -0.05, -0.03);
    const sight = box(THREE, 0.016, 0.04, 0.016, matMetal, 0, 0.08, -0.18);
    const hand = box(THREE, 0.06, 0.07, 0.1, matGlove, 0, -0.1, -0.15);
    const hand2 = box(THREE, 0.06, 0.08, 0.09, matGlove, 0, -0.1, 0.06);
    group.add(receiver, handguard, rail, barrel, muzzleRing, stock, grip, magazine, magBand, sight, hand, hand2);
  } else if (type === 'sniper') {
    const receiver = box(THREE, 0.08, 0.095, 0.4, matSkin, 0, 0, -0.04);
    const barrel = tube(0.014, 0.42, matMetal, 0, 0.018, -0.44);
    const shroud = box(THREE, 0.05, 0.05, 0.24, matSkin, 0, 0.018, -0.36);
    const muzzleRing = tube(0.02, 0.035, matGold, 0, 0.018, -0.66);
    const stock = box(THREE, 0.055, 0.1, 0.26, matSkin, 0, -0.005, 0.2);
    const cheek = box(THREE, 0.06, 0.035, 0.14, matPolymer, 0, 0.06, 0.15);
    const butt = box(THREE, 0.06, 0.12, 0.03, matPolymer, 0, -0.005, 0.34);
    const grip = box(THREE, 0.045, 0.12, 0.06, matPolymer, 0, -0.1, 0.05);
    grip.rotation.x = -0.22;
    const magazine = box(THREE, 0.04, 0.13, 0.08, matMetal, 0, -0.1, -0.1);
    magazine.rotation.x = 0.12;
    const scopeBody = tube(0.042, 0.2, matMetal, 0, 0.115, -0.04);
    const scopeFront = tube(0.052, 0.03, matGold, 0, 0.115, -0.14);
    const scopeBack = tube(0.048, 0.03, matMetal, 0, 0.115, 0.07);
    const bolt = box(THREE, 0.07, 0.015, 0.015, matMetal, 0.065, 0.045, 0.03);
    const hand = box(THREE, 0.06, 0.08, 0.1, matGlove, 0, -0.1, -0.22);
    const hand2 = box(THREE, 0.06, 0.09, 0.09, matGlove, 0, -0.1, 0.06);
    group.add(receiver, barrel, shroud, muzzleRing, stock, cheek, butt, grip, magazine,
      scopeBody, scopeFront, scopeBack, bolt, hand, hand2);
  } else if (type === 'shotgun') {
    const receiver = box(THREE, 0.08, 0.1, 0.28, matSkin, 0, 0, 0);
    const barrel = tube(0.025, 0.42, matMetal, 0, 0.03, -0.4);
    const heatShield = box(THREE, 0.065, 0.05, 0.2, matSkin, 0, 0.03, -0.28);
    const pump = box(THREE, 0.065, 0.055, 0.17, matPolymer, 0, -0.02, -0.3);
    const stock = box(THREE, 0.055, 0.1, 0.24, matSkin, 0, -0.01, 0.2);
    const butt = box(THREE, 0.06, 0.12, 0.03, matPolymer, 0, -0.01, 0.33);
    const grip = box(THREE, 0.045, 0.1, 0.06, matPolymer, 0, -0.08, 0.1);
    grip.rotation.x = -0.2;
    const sight = box(THREE, 0.016, 0.035, 0.016, matGold, 0, 0.08, -0.12);
    const hand = box(THREE, 0.065, 0.08, 0.11, matGlove, 0, -0.07, -0.2);
    const hand2 = box(THREE, 0.06, 0.09, 0.1, matGlove, 0, -0.09, 0.06);
    group.add(receiver, barrel, heatShield, pump, stock, butt, grip, sight, hand, hand2);
  } else if (type === 'lmg') {
    const receiver = box(THREE, 0.1, 0.11, 0.4, matSkin, 0, 0, -0.02);
    const barrel = tube(0.022, 0.36, matMetal, 0, 0.02, -0.4);
    const shroud = box(THREE, 0.08, 0.08, 0.2, matSkin, 0, 0.02, -0.3);
    const muzzleRing = tube(0.028, 0.04, matGold, 0, 0.02, -0.59);
    const stock = box(THREE, 0.06, 0.1, 0.24, matSkin, 0, 0, 0.25);
    const butt = box(THREE, 0.07, 0.13, 0.04, matPolymer, 0, 0, 0.39);
    const grip = box(THREE, 0.05, 0.12, 0.07, matPolymer, 0, -0.1, 0.08);
    grip.rotation.x = -0.2;
    const boxMag = box(THREE, 0.11, 0.16, 0.13, matMetal, 0, -0.13, -0.08);
    const magBand = box(THREE, 0.115, 0.02, 0.135, matGold, 0, -0.07, -0.08);
    const rail = box(THREE, 0.05, 0.018, 0.24, matMetal, 0, 0.065, -0.16);
    const bipodL = box(THREE, 0.015, 0.16, 0.015, matMetal, -0.05, -0.07, -0.3);
    bipodL.rotation.z = 0.3;
    const bipodR = box(THREE, 0.015, 0.16, 0.015, matMetal, 0.05, -0.07, -0.3);
    bipodR.rotation.z = -0.3;
    const hand = box(THREE, 0.07, 0.08, 0.11, matGlove, 0, -0.1, -0.18);
    const hand2 = box(THREE, 0.07, 0.09, 0.1, matGlove, 0, -0.1, 0.08);
    group.add(receiver, barrel, shroud, muzzleRing, stock, butt, grip, boxMag, magBand, rail, bipodL, bipodR, hand, hand2);
  } else if (type === 'knife') {
    const blade = box(THREE, 0.025, 0.075, 0.3, matMetal, 0, 0.03, -0.18);
    const edge = box(THREE, 0.012, 0.02, 0.28, matGold, 0.018, 0.02, -0.18);
    const guard = box(THREE, 0.09, 0.022, 0.035, matGold, 0, -0.01, -0.035);
    const handle = box(THREE, 0.04, 0.05, 0.16, matPolymer, 0, -0.01, 0.07);
    const butt = box(THREE, 0.05, 0.06, 0.02, matGold, 0, -0.01, 0.155);
    const hand = box(THREE, 0.07, 0.09, 0.1, matGlove, 0, -0.02, 0.08);
    group.add(blade, edge, guard, handle, butt, hand);
  }

  const muzzle = new THREE.Object3D();
  muzzle.name = 'muzzle';
  const muzzleZ = { pistol: -0.3, smg: -0.38, rifle: -0.49, sniper: -0.72, shotgun: -0.66, lmg: -0.63, knife: -0.34 }[type];
  muzzle.position.set(0, type === 'pistol' ? 0.03 : 0.018, muzzleZ);
  group.add(muzzle);

  if (options.withoutHands) {
    group.traverse((child) => {
      if (child.isMesh && child.material === matGlove) child.visible = false;
    });
  }

  group.userData.kind = type;
  return { group, muzzle };
}

/**
 * Additive muzzle flash sprite with a generated radial star texture.
 */
export function createMuzzleSprite(THREE) {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255,255,238,1)');
    gradient.addColorStop(0.25, 'rgba(255,214,122,0.95)');
    gradient.addColorStop(0.6, 'rgba(255,142,48,0.35)');
    gradient.addColorStop(1, 'rgba(255,120,20,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(255,236,180,0.92)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const angle = (Math.PI / 2) * i + Math.PI / 8;
      ctx.beginPath();
      ctx.moveTo(size / 2, size / 2);
      ctx.lineTo(size / 2 + Math.cos(angle) * (size / 2 - 3), size / 2 + Math.sin(angle) * (size / 2 - 3));
      ctx.stroke();
    }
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
  sprite.scale.set(0.38, 0.38, 1);
  sprite.visible = false;
  sprite.renderOrder = 20;
  return sprite;
}
