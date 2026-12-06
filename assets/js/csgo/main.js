// CSGO - Dust Protocol
// A dependency-light tactical FPS. Three.js comes from the page's import map.
import * as THREE from 'three';
import { createWorld } from './world.js';
import { createAudio } from './audio.js';
import { createRadar } from './radar.js';
import { createBotModel, createBombModel, createWeaponModel, createMuzzleSprite } from './models.js';

const $ = (selector) => document.querySelector(selector);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const now = () => performance.now() / 1000;

// ---------------------------------------------------------------- constants
const PLAYER = {
  radius: 0.34,
  height: 1.72,
  eye: 1.62,
  crouchEye: 1.22,
  speed: 5.5,
  walkSpeed: 2.9,
  crouchSpeed: 2.15,
  accel: 52,
  airAccel: 9,
  friction: 11,
  jump: 5.9,
  gravity: 17.5
};
const WEAPON_DEFAULTS = {
  category: 'Pistols', slot: 'secondary', model: 'pistol', auto: false, scope: false,
  price: 0, magSize: 12, reserveMax: 36, rpm: 400, damage: 30, headMult: 4,
  legMult: 0.75, spread: 0.008, moveSpread: 0.035, recoil: 0.012, reload: 1.8, range: 140
};
const gun = (def) => ({ ...WEAPON_DEFAULTS, ...def });
const WEAPONS = {
  // Pistols
  pistol: gun({ name: 'USP-S', displayName: 'USP-S | GOLD DUNE', magSize: 12, reserveMax: 36, rpm: 380, damage: 22, headMult: 3.4, spread: 0.0055, moveSpread: 0.03, recoil: 0.011, reload: 1.55 }),
  glock: gun({ name: 'Glock-18', price: 200, magSize: 20, reserveMax: 120, rpm: 400, damage: 30, spread: 0.0095, recoil: 0.009, reload: 1.6 }),
  p2000: gun({ name: 'P2000', price: 200, magSize: 13, reserveMax: 52, rpm: 352, damage: 32, spread: 0.0085, recoil: 0.01, reload: 1.7 }),
  fiveseven: gun({ name: 'Five-SeveN', price: 500, magSize: 20, reserveMax: 100, rpm: 400, damage: 32, spread: 0.008, recoil: 0.01, reload: 1.9 }),
  p250: gun({ name: 'P250', price: 300, magSize: 13, reserveMax: 26, rpm: 400, damage: 38, spread: 0.0085, recoil: 0.011, reload: 1.5 }),
  tec9: gun({ name: 'Tec-9', price: 500, magSize: 18, reserveMax: 90, rpm: 500, damage: 33, spread: 0.011, moveSpread: 0.06, recoil: 0.012, reload: 1.7 }),
  elite: gun({ name: 'Dual Berettas', price: 300, magSize: 30, reserveMax: 120, rpm: 500, damage: 26, spread: 0.012, moveSpread: 0.05, reload: 2 }),
  deagle: gun({ name: 'Desert Eagle', price: 700, magSize: 7, reserveMax: 35, rpm: 267, damage: 63, spread: 0.006, moveSpread: 0.08, recoil: 0.03, reload: 2 }),
  revolver: gun({ name: 'R8 Revolver', price: 600, magSize: 8, reserveMax: 8, rpm: 150, damage: 86, spread: 0.004, moveSpread: 0.09, recoil: 0.045, reload: 2.2 }),
  cz75: gun({ name: 'CZ75-Auto', price: 500, magSize: 12, reserveMax: 12, rpm: 1000, damage: 33, auto: true, spread: 0.013, moveSpread: 0.05, recoil: 0.014, reload: 2.4 }),
  // SMGs
  mac10: gun({ name: 'MAC-10', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1050, magSize: 30, reserveMax: 100, rpm: 800, damage: 29, spread: 0.009, moveSpread: 0.035, recoil: 0.012, reload: 1.9 }),
  mp9: gun({ name: 'MP9', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1250, magSize: 30, reserveMax: 120, rpm: 850, damage: 26, spread: 0.008, moveSpread: 0.03, recoil: 0.011, reload: 2 }),
  mp7: gun({ name: 'MP7', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1500, magSize: 30, reserveMax: 120, rpm: 750, damage: 29, spread: 0.008, moveSpread: 0.03, recoil: 0.011, reload: 2 }),
  mp5: gun({ name: 'MP5-SD', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1500, magSize: 30, reserveMax: 120, rpm: 750, damage: 27, spread: 0.0075, moveSpread: 0.028, recoil: 0.01, reload: 2.2 }),
  ump45: gun({ name: 'UMP-45', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1200, magSize: 25, reserveMax: 100, rpm: 650, damage: 35, spread: 0.0085, moveSpread: 0.032, recoil: 0.013, reload: 2.1 }),
  p90: gun({ name: 'P90', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 2350, magSize: 50, reserveMax: 100, rpm: 850, damage: 26, spread: 0.011, moveSpread: 0.035, recoil: 0.012, reload: 2.4 }),
  bizon: gun({ name: 'PP-Bizon', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1400, magSize: 64, reserveMax: 120, rpm: 750, damage: 27, spread: 0.012, moveSpread: 0.04, recoil: 0.011, reload: 2.2 }),
  // Rifles
  galil: gun({ name: 'Galil AR', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, price: 1800, magSize: 35, reserveMax: 90, rpm: 666, damage: 30, spread: 0.0055, moveSpread: 0.04, recoil: 0.016, reload: 2.3 }),
  famas: gun({ name: 'FAMAS', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, price: 2050, magSize: 25, reserveMax: 90, rpm: 666, damage: 30, spread: 0.006, moveSpread: 0.04, recoil: 0.016, reload: 2.3 }),
  rifle: gun({ name: 'AK-47', displayName: 'AK-47 | SOLAR STRIKE', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, price: 2700, magSize: 30, reserveMax: 90, rpm: 600, damage: 33, legMult: 0.72, spread: 0.0032, moveSpread: 0.042, recoil: 0.019, reload: 2.35 }),
  m4a4: gun({ name: 'M4A4', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, price: 3100, magSize: 30, reserveMax: 90, rpm: 666, damage: 33, spread: 0.0038, moveSpread: 0.04, recoil: 0.017, reload: 2.4 }),
  m4a1s: gun({ name: 'M4A1-S', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, price: 2900, magSize: 20, reserveMax: 80, rpm: 600, damage: 38, spread: 0.0033, moveSpread: 0.038, recoil: 0.016, reload: 2.5 }),
  sg553: gun({ name: 'SG 553', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, scope: true, price: 3000, magSize: 30, reserveMax: 90, rpm: 545, damage: 30, spread: 0.0035, moveSpread: 0.04, recoil: 0.02, reload: 2.4 }),
  aug: gun({ name: 'AUG', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, scope: true, price: 3300, magSize: 30, reserveMax: 90, rpm: 666, damage: 28, spread: 0.0037, moveSpread: 0.04, recoil: 0.019, reload: 2.4 }),
  // Snipers
  ssg08: gun({ name: 'SSG 08', category: 'Rifles', slot: 'primary', model: 'sniper', scope: true, price: 1700, magSize: 10, reserveMax: 90, rpm: 48, damage: 88, spread: 0.002, moveSpread: 0.06, recoil: 0.025, reload: 2.6 }),
  awp: gun({ name: 'AWP', category: 'Rifles', slot: 'primary', model: 'sniper', scope: true, price: 4750, magSize: 10, reserveMax: 30, rpm: 41, damage: 115, spread: 0.0015, moveSpread: 0.07, recoil: 0.03, reload: 3 }),
  g3sg1: gun({ name: 'G3SG1', category: 'Rifles', slot: 'primary', model: 'sniper', auto: true, scope: true, price: 5000, magSize: 20, reserveMax: 90, rpm: 240, damage: 80, spread: 0.003, moveSpread: 0.05, recoil: 0.022, reload: 3.2 }),
  scar20: gun({ name: 'SCAR-20', category: 'Rifles', slot: 'primary', model: 'sniper', auto: true, scope: true, price: 5000, magSize: 20, reserveMax: 90, rpm: 240, damage: 80, spread: 0.003, moveSpread: 0.05, recoil: 0.022, reload: 3.2 }),
  // Heavy
  nova: gun({ name: 'Nova', category: 'Heavy', slot: 'primary', model: 'shotgun', price: 1050, magSize: 8, reserveMax: 32, rpm: 68, damage: 34, spread: 0.03, moveSpread: 0.06, recoil: 0.025, reload: 2.4 }),
  xm1014: gun({ name: 'XM1014', category: 'Heavy', slot: 'primary', model: 'shotgun', auto: true, price: 2000, magSize: 7, reserveMax: 32, rpm: 171, damage: 26, spread: 0.035, moveSpread: 0.07, recoil: 0.03, reload: 2.6 }),
  sawedoff: gun({ name: 'Sawed-Off', category: 'Heavy', slot: 'primary', model: 'shotgun', price: 1100, magSize: 7, reserveMax: 32, rpm: 68, damage: 48, spread: 0.045, moveSpread: 0.08, recoil: 0.03, reload: 2.4 }),
  mag7: gun({ name: 'MAG-7', category: 'Heavy', slot: 'primary', model: 'shotgun', price: 1300, magSize: 5, reserveMax: 32, rpm: 68, damage: 40, spread: 0.04, moveSpread: 0.07, recoil: 0.028, reload: 2.5 }),
  m249: gun({ name: 'M249', category: 'Heavy', slot: 'primary', model: 'lmg', auto: true, price: 5200, magSize: 100, reserveMax: 200, rpm: 750, damage: 32, spread: 0.006, moveSpread: 0.06, recoil: 0.02, reload: 4.2 }),
  negev: gun({ name: 'Negev', category: 'Heavy', slot: 'primary', model: 'lmg', auto: true, price: 1700, magSize: 150, reserveMax: 300, rpm: 800, damage: 35, spread: 0.008, moveSpread: 0.07, recoil: 0.022, reload: 5.2 }),
  // Gear
  zeus: gun({ name: 'Zeus x27', category: 'Gear', model: 'pistol', price: 200, magSize: 1, reserveMax: 0, rpm: 60, damage: 500, headMult: 1, spread: 0, moveSpread: 0, recoil: 0, reload: 2, range: 4 })
};
const GRENADES = {
  he: { name: 'HE Grenade', short: 'HE', price: 300, category: 'Grenades', sub: 'Grenade · area damage' },
  flash: { name: 'Flashbang', short: 'FLASH', price: 200, category: 'Grenades', sub: 'Grenade · blinds enemies' },
  smoke: { name: 'Smoke Grenade', short: 'SMOKE', price: 300, category: 'Grenades', sub: 'Grenade · blocks vision' },
  molotov: { name: 'Molotov', short: 'FIRE', price: 400, category: 'Grenades', sub: 'Grenade · area denial' },
  decoy: { name: 'Decoy Grenade', short: 'DECOY', price: 50, category: 'Grenades', sub: 'Grenade · creates noise' }
};
const MAX_GRENADES = 4;
const ARMOR_PRICE = 650;
const HELMET_PRICE = 1000;
const HELMET_UPGRADE = 350;
const AMMO_PRICE = 100;
const BUY_GEAR = [
  { id: 'armor', name: 'Kevlar', sub: 'Gear · 100 armor', price: ARMOR_PRICE, category: 'Gear' },
  { id: 'helmet', name: 'Kevlar + Helmet', sub: 'Gear · head protection', price: HELMET_PRICE, category: 'Gear' },
  { id: 'ammo', name: 'Ammo', sub: 'Gear · refill reserve', price: AMMO_PRICE, category: 'Gear' }
];
const DIFFICULTY = {
  casual: { name: 'Casual', reaction: 0.72, spread: 0.075, damage: 8, speed: 3.3, burst: 2, rest: 1.05, hp: 100 },
  competitive: { name: 'Competitive', reaction: 0.44, spread: 0.045, damage: 12, speed: 3.8, burst: 3, rest: 0.85, hp: 100 },
  elite: { name: 'Elite', reaction: 0.24, spread: 0.024, damage: 16, speed: 4.35, burst: 4, rest: 0.62, hp: 100 }
};
const RANKED_KEY = 'csgo.ranked.v1';
const RANKS = [
  { min: 0, name: 'Silver I', abbr: 'S1' },
  { min: 250, name: 'Silver II', abbr: 'S2' },
  { min: 500, name: 'Silver III', abbr: 'S3' },
  { min: 750, name: 'Gold Nova I', abbr: 'GN1' },
  { min: 1000, name: 'Gold Nova II', abbr: 'GN2' },
  { min: 1250, name: 'Gold Nova III', abbr: 'GN3' },
  { min: 1500, name: 'Master Guardian I', abbr: 'MG1' },
  { min: 1750, name: 'Master Guardian II', abbr: 'MG2' },
  { min: 2000, name: 'Master Guardian Elite', abbr: 'MGE' },
  { min: 2250, name: 'Distinguished Master Guardian', abbr: 'DMG' },
  { min: 2500, name: 'Legendary Eagle', abbr: 'LE' },
  { min: 2750, name: 'Legendary Eagle Master', abbr: 'LEM' },
  { min: 3000, name: 'Supreme Master First Class', abbr: 'SMFC' },
  { min: 3250, name: 'Global Elite', abbr: 'GE' }
];
const DIFFICULTY_ELO = { casual: -60, competitive: 40, elite: 140 };
const T_STRATEGIES = [
  { id: 'split', label: 'SPLIT LURK' },
  { id: 'rush', label: 'FAST RUSH' },
  { id: 'force_a', label: 'HIT A' },
  { id: 'force_b', label: 'HIT B' }
];
const CT_STRATEGIES = [
  { id: 'split', label: 'SPLIT DEFENSE' },
  { id: 'stack_a', label: 'STACK A' },
  { id: 'mid_stack', label: 'MID STACK' },
  { id: 'stack_b', label: 'STACK B' }
];

function strategyLabel(id) {
  const entry = [...T_STRATEGIES, ...CT_STRATEGIES].find((item) => item.id === id);
  return entry ? entry.label : 'SPLIT';
}

function botDifficulty() {
  const base = DIFFICULTY[state.difficulty] || DIFFICULTY.casual;
  const adapt = Number(state.botAdapt) || 0;
  return {
    ...base,
    reaction: clamp(base.reaction * (1 - adapt * 0.07), 0.12, 1.5),
    spread: clamp(base.spread * (1 - adapt * 0.1), 0.006, 0.22),
    damage: base.damage * (1 + adapt * 0.09),
    speed: base.speed * (1 + adapt * 0.04),
    burst: clamp(Math.round(base.burst + adapt * 0.5), 1, 6),
    rest: clamp(base.rest * (1 - adapt * 0.08), 0.35, 1.7)
  };
}

const ROUND_TIME = 95;
const BUY_TIME = 20;
const BOMB_TIME = 40;
const DEFUSE_TIME = 10;
const PLANT_TIME = 3.2;
const WIN_SCORE = 5;
const START_MONEY = 4000;
const WIN_REWARD = 3000;
const LOSS_REWARD = 1600;
const KILL_REWARD = 300;

// ---------------------------------------------------------------- DOM
const canvas = $('#game');
const ui = {
  hud: $('#hud'),
  health: $('#health'),
  armor: $('#armor'),
  helmetBadge: $('#helmetBadge'),
  money: $('#moneyValue'),
  ammo: $('#ammo'),
  reserve: $('#reserve'),
  weaponName: $('#weaponName'),
  ammoBox: $('#ammoBox'),
  grenadeHud: $('#grenadeHud'),
  scoreT: $('#scoreT'),
  scoreCT: $('#scoreCT'),
  roundLabel: $('#roundLabel'),
  timer: $('#timer'),
  objective: $('#objective'),
  bombBanner: $('#bombBanner'),
  bombTimer: $('#bombTimer'),
  bombLabel: $('#bombLabel'),
  plantPrompt: $('#plantPrompt'),
  plantBar: $('#plantBar'),
  defusePrompt: $('#defusePrompt'),
  defuseBar: $('#defuseBar'),
  crosshair: $('#crosshair'),
  hitmarker: $('#hitmarker'),
  damage: $('#damage'),
  killfeed: $('#killfeed'),
  toast: $('#toast'),
  lockHint: $('#lockHint'),
  fps: $('#fps'),
  radar: $('#radar'),
  startScreen: $('#startScreen'),
  startBtn: $('#startBtn'),
  buyMenu: $('#buyMenu'),
  buyMoney: $('#buyMoney'),
  buyTimer: $('#buyTimer'),
  buyNote: $('#buyNote'),
  buyDeploy: $('#buyDeploy'),
  buyTabs: $('#buyTabs'),
  buyGrid: $('#buyGrid'),
  pauseMenu: $('#pauseMenu'),
  resumeBtn: $('#resumeBtn'),
  restartBtn: $('#restartBtn'),
  sens: $('#sens'),
  sensVal: $('#sensVal'),
  volume: $('#volume'),
  volVal: $('#volVal'),
  roundBanner: $('#roundBanner'),
  roundResultTitle: $('#roundResultTitle'),
  roundResultSub: $('#roundResultSub'),
  roundScore: $('#roundScore'),
  deathScreen: $('#deathScreen'),
  matchOver: $('#matchOver'),
  matchTitle: $('#matchTitle'),
  matchScore: $('#matchScore'),
  matchStats: $('#matchStats'),
  playAgainBtn: $('#playAgainBtn'),
  rankName: $('#rankName'),
  rankElo: $('#rankElo'),
  rankRecord: $('#rankRecord'),
  rankHud: $('#rankHud'),
  roundRankNote: $('#roundRankNote'),
  matchRank: $('#matchRank'),
  errorBox: $('#errorBox'),
  errorText: $('#errorText'),
  loadingScreen: $('#loadingScreen'),
  loadBar: $('#loadBar'),
  loadStatus: $('#loadStatus'),
  settingsScreen: $('#settingsScreen'),
  closeSettingsBtn: $('#closeSettingsBtn'),
  resetSettingsBtn: $('#resetSettingsBtn'),
  settingsTabs: Array.from(document.querySelectorAll('[data-settings-tab]')),
  settingsPanes: Array.from(document.querySelectorAll('[data-settings-pane]')),
  controlsHint: $('#controlsHint'),
  fullscreenBtn: $('#fullscreenBtn'),
  fullscreenFallback: $('#fullscreenFallback'),
  fullscreenFallbackExit: $('#fullscreenFallbackExit'),
  displayInfo: $('#displayInfo'),
  aspectSelect: $('#aspectSelect'),
  renderScaleSelect: $('#renderScaleSelect'),
  graphicsSelect: $('#graphicsSelect'),
  brightness: $('#brightness'),
  brightnessVal: $('#brightnessVal'),
  dpi: $('#dpi'),
  settingsSens: $('#settingsSens'),
  settingsSensVal: $('#settingsSensVal'),
  edpi: $('#edpi'),
  invertY: $('#invertY'),
  bindList: $('#bindList'),
  bindStatus: $('#bindStatus'),
  resetBindsBtn: $('#resetBindsBtn'),
  chPreview: $('#chPreview'),
  chColor: $('#chColor'),
  chSize: $('#chSize'),
  chSizeVal: $('#chSizeVal'),
  chGap: $('#chGap'),
  chGapVal: $('#chGapVal'),
  chThickness: $('#chThickness'),
  chThicknessVal: $('#chThicknessVal'),
  chDot: $('#chDot'),
  chOutline: $('#chOutline'),
  viewHand: $('#viewHand'),
  viewScale: $('#viewScale'),
  viewScaleVal: $('#viewScaleVal'),
  viewFov: $('#viewFov'),
  viewFovVal: $('#viewFovVal'),
  viewBob: $('#viewBob'),
  hudScale: $('#hudScale'),
  hudScaleVal: $('#hudScaleVal'),
  hudRadar: $('#hudRadar'),
  hudKillfeed: $('#hudKillfeed'),
  hudFps: $('#hudFps'),
  audioVolume: $('#audioVolume'),
  audioVolumeVal: $('#audioVolumeVal'),
  audioMute: $('#audioMute'),
  testSoundBtn: $('#testSoundBtn'),
  settingsBtnStart: $('#settingsBtnStart'),
  settingsBtn: $('#settingsBtn'),
  scopedSens: $('#scopedSens'),
  scopedSensVal: $('#scopedSensVal'),
  scopedEdpi: $('#scopedEdpi'),
  practiceBtnMenu: $('#practiceBtnMenu'),
  practiceBtnSettings: $('#practiceBtnSettings'),
  rangeHud: $('#rangeHud'),
  rangeEdpi: $('#rangeEdpi'),
  rangeScopedEdpi: $('#rangeScopedEdpi'),
  rangeShots: $('#rangeShots'),
  rangeHits: $('#rangeHits'),
  rangeAccuracy: $('#rangeAccuracy'),
  rangeCenters: $('#rangeCenters'),
  rangeDpi: $('#rangeDpi'),
  rangeSens: $('#rangeSens'),
  rangeSensVal: $('#rangeSensVal'),
  rangeScoped: $('#rangeScoped'),
  rangeScopedVal: $('#rangeScopedVal'),
  rangeScopedState: $('#rangeScopedState'),
  rangeReset: $('#rangeReset'),
  rangeExit: $('#rangeExit'),
  rangeHide: $('#rangeHide'),
  rangeDrillBtn: $('#rangeDrillBtn'),
  rangeDrillTime: $('#rangeDrillTime'),
  rangeDrillScore: $('#rangeDrillScore'),
  rangeDrillMult: $('#rangeDrillMult'),
  rangeDrillBest: $('#rangeDrillBest'),
  scopeOverlay: $('#scopeOverlay'),
  clock: document.querySelector('.round-clock'),
  firstVital: document.querySelector('#vitals .vital')
};

// ---------------------------------------------------------------- renderer
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (error) {
  if (ui.errorText) ui.errorText.textContent = 'This browser could not start WebGL. Try enabling hardware acceleration.';
  if (ui.errorBox) ui.errorBox.hidden = false;
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = false;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd9d2c0, 64, 190);

const camera = new THREE.PerspectiveCamera(74, 1, 0.05, 420);
camera.rotation.order = 'YXZ';

const gunScene = new THREE.Scene();
const gunCamera = new THREE.PerspectiveCamera(58, 1, 0.01, 6);
gunScene.add(new THREE.AmbientLight(0xfff2dc, 1.5));
const gunSun = new THREE.DirectionalLight(0xffe3b8, 2.1);
gunSun.position.set(-1.5, 2, 1.2);
gunScene.add(gunSun);
const gunFill = new THREE.PointLight(0xfff1da, 9, 5);
gunFill.position.set(0.7, 0.8, 0.45);
gunScene.add(gunFill);
const gunRim = new THREE.DirectionalLight(0xa9c8ee, 1.1);
gunRim.position.set(1.4, -0.6, -0.8);
gunScene.add(gunRim);

scene.add(new THREE.HemisphereLight(0xdff1ff, 0x8a6a46, 1.08));
const sunLight = new THREE.DirectionalLight(0xfff0d2, 2.45);
sunLight.position.set(38, 52, 22);
scene.add(sunLight);
scene.add(new THREE.AmbientLight(0xffffff, 0.19));

const world = createWorld(THREE);
scene.add(world.group);

const audio = createAudio();
const radar = createRadar(ui.radar);

// ---------------------------------------------------------------- effects
const tracerGeo = new THREE.BufferGeometry();
tracerGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
const tracers = [];
for (let i = 0; i < 18; i++) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
  const mat = new THREE.LineBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, depthWrite: false });
  const line = new THREE.Line(geo, mat);
  line.frustumCulled = false;
  line.visible = false;
  scene.add(line);
  tracers.push({ line, mat, geo, life: 0 });
}
let tracerIndex = 0;

function spawnTracer(from, to, color = 0xffd9a0, width = 1) {
  const t = tracers[tracerIndex++ % tracers.length];
  const pos = t.geo.attributes.position;
  pos.setXYZ(0, from.x, from.y, from.z);
  pos.setXYZ(1, to.x, to.y, to.z);
  pos.needsUpdate = true;
  t.mat.color.setHex(color);
  t.mat.opacity = 0.75;
  t.mat.linewidth = width;
  t.life = 0.075;
  t.line.visible = true;
}

function updateTracers(dt) {
  for (const t of tracers) {
    if (!t.line.visible) continue;
    t.life -= dt;
    t.mat.opacity = Math.max(0, t.life / 0.075) * 0.75;
    if (t.life <= 0) t.line.visible = false;
  }
}

const impactTexture = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, 'rgba(18,14,10,.95)');
  g.addColorStop(0.45, 'rgba(30,22,14,.6)');
  g.addColorStop(1, 'rgba(40,30,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
})();
const impacts = [];
for (let i = 0; i < 36; i++) {
  const mat = new THREE.MeshBasicMaterial({ map: impactTexture, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), mat);
  mesh.visible = false;
  scene.add(mesh);
  impacts.push({ mesh, mat, life: 0 });
}
let impactIndex = 0;

function spawnImpact(point, headshot = false) {
  const imp = impacts[impactIndex++ % impacts.length];
  imp.mesh.position.copy(point);
  imp.mesh.position.addScaledVector(camera.position.clone().sub(point).normalize(), 0.012);
  imp.mesh.lookAt(camera.position);
  imp.mat.color.setHex(headshot ? 0x9e2b22 : 0xffffff);
  imp.mat.opacity = headshot ? 0.7 : 0.85;
  imp.mesh.scale.setScalar(headshot ? 1.6 : 1);
  imp.mesh.visible = true;
  imp.life = 5;
}

function updateImpacts(dt) {
  for (const imp of impacts) {
    if (!imp.mesh.visible) continue;
    imp.life -= dt;
    imp.mat.opacity = Math.max(0, imp.life / 5) * 0.85;
    if (imp.life <= 0) imp.mesh.visible = false;
  }
}

const flash = document.createElement('div');
flash.style.cssText = 'position:fixed;inset:0;z-index:16;pointer-events:none;background:#fff;opacity:0;transition:opacity .35s';
document.body.appendChild(flash);
let flashTimer = 0;

// ---------------------------------------------------------------- viewmodels
function makeViewmodel(kind) {
  const model = createWeaponModel(THREE, kind);
  model.group.visible = false;
  model.group.frustumCulled = false;
  const sprite = createMuzzleSprite(THREE);
  sprite.position.set(0, 0, 0);
  model.muzzle.add(sprite);
  gunScene.add(model.group);
  const base = kind === 'pistol' ? new THREE.Vector3(0.14, -0.16, -0.68) : new THREE.Vector3(0.3, -0.3, -0.7);
  const baseX = base.x;
  const baseScale = 0.92;
  model.group.position.copy(base);
  model.group.rotation.set(0, 0, 0);
  model.group.scale.setScalar(baseScale);
  return { ...model, base, baseX, baseScale, flash: sprite, kick: 0, lower: 0 };
}
const viewmodels = {};
for (const kind of new Set(Object.values(WEAPONS).map((weapon) => weapon.model))) {
  viewmodels[kind] = makeViewmodel(kind);
}
function viewmodelFor(name) {
  const weapon = WEAPONS[name];
  return viewmodels[weapon ? weapon.model : 'pistol'];
}
let muzzleLight = new THREE.PointLight(0xffc978, 0, 3);
muzzleLight.position.set(0.2, -0.1, -0.8);
gunScene.add(muzzleLight);
let flashTime = 0;

// ---------------------------------------------------------------- state
const state = {
  phase: 'menu',
  paused: false,
  started: false,
  locked: false,
  dragLook: false,
  dragging: false,
  difficulty: 'casual',
  botAdapt: 0,
  tStrategy: 'split',
  ctStrategy: 'split',
  lastRoundWinner: null,
  lastEloDelta: 0,
  matchSettled: false,
  round: 1,
  scoreT: 0,
  scoreCT: 0,
  money: START_MONEY,
  timer: 0,
  buyTimer: 0,
  phaseTimer: 0,
  roundWinner: null,
  spectating: false,
  kills: 0,
  deaths: 0,
  headshots: 0,
  shots: 0,
  hits: 0,
  testMode: new URLSearchParams(location.search).has('test'),
  practice: false,
  scoped: false,
  rangeShots: 0,
  rangeHits: 0,
  rangeCenters: 0,
  sens: 1,
  volume: 0.7,
  hurt: 0,
  god: false,
  shake: 0,
  lastFrame: 0,
  fps: 60,
  fpsFrames: 0,
  fpsTime: 0,
  time: 0,
  bombBeep: 0,
  defuseTick: 0
};

let ranked = loadRanked();

function loadRanked() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(RANKED_KEY) || 'null'); } catch (error) { raw = null; }
  const source = raw && typeof raw === 'object' ? raw : {};
  const number = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  return {
    elo: clamp(Math.round(number(source.elo, 1000)), 100, 5000),
    matches: Math.max(0, Math.round(number(source.matches, 0))),
    wins: Math.max(0, Math.round(number(source.wins, 0))),
    losses: Math.max(0, Math.round(number(source.losses, 0))),
    streak: Math.round(number(source.streak, 0))
  };
}

function saveRanked() {
  try { localStorage.setItem(RANKED_KEY, JSON.stringify(ranked)); } catch (error) { /* ignore */ }
}

function rankFor(elo) {
  const value = Math.max(0, Math.round(Number(elo) || 0));
  let index = 0;
  for (let i = 0; i < RANKS.length; i++) if (value >= RANKS[i].min) index = i;
  return { ...RANKS[index], index, next: RANKS[index + 1] || null };
}

function updateRankUi() {
  const rank = rankFor(ranked.elo);
  if (ui.rankName) ui.rankName.textContent = rank.name;
  if (ui.rankElo) ui.rankElo.textContent = `${Math.round(ranked.elo)} ELO`;
  if (ui.rankRecord) ui.rankRecord.textContent = `${ranked.wins}W · ${ranked.losses}L · ${ranked.matches} ${ranked.matches === 1 ? 'MATCH' : 'MATCHES'}`;
  if (ui.rankHud) ui.rankHud.textContent = `${rank.abbr} · ${Math.round(ranked.elo)}`;
}

// ---------------------------------------------------------------- settings
const STORAGE_KEY = 'csgo.settings.v1';
const DEFAULT_BINDINGS = Object.freeze({
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD',
  jump: 'Space', crouch: 'ControlLeft', walk: 'ShiftLeft', plant: 'KeyE',
  reload: 'KeyR', primary: 'Digit1', secondary: 'Digit2', buy: 'KeyB', grenade: 'KeyG'
});
const BIND_ACTIONS = Object.freeze([
  ['forward', 'Move forward'], ['back', 'Move back'], ['left', 'Move left'], ['right', 'Move right'],
  ['jump', 'Jump'], ['crouch', 'Crouch'], ['walk', 'Walk'], ['plant', 'Plant bomb'],
  ['reload', 'Reload'], ['primary', 'Primary weapon'], ['secondary', 'Secondary weapon'], ['grenade', 'Throw grenade'], ['buy', 'Buy hint']
]);
const CANONICAL_KEYS = Object.freeze({
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD', jump: 'Space',
  crouch: 'ControlLeft', walk: 'ShiftLeft', plant: 'KeyE'
});
const DEFAULT_SETTINGS = {
  mouse: { sens: 1, dpi: 800, scopedSens: 1, invertY: false },
  video: { aspect: 'native', renderScale: 1, quality: 'high', brightness: 100 },
  crosshair: { color: '#ffffff', size: 8, gap: 3, thickness: 2, dot: true, outline: true },
  viewmodel: { hand: 'right', scale: 100, fov: 58, bob: true },
  hud: { scale: 100, radar: true, killfeed: true, fps: true },
  audio: { volume: 70, muted: false },
  bindings: { ...DEFAULT_BINDINGS }
};
const settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
let settingsOpen = false;
let settingsOrigin = null;
let bindCapture = null;
let settingsTab = 'video';
let bindingMap = Object.create(null);
let fullscreenFallback = false;
let fullscreenPending = false;
let fullscreenPendingTimer = 0;
let fullscreenAttempt = 0;

const KEY_LABELS = Object.freeze({
  Space: 'SPACE', ShiftLeft: 'SHIFT', ShiftRight: 'SHIFT', ControlLeft: 'CTRL', ControlRight: 'CTRL',
  AltLeft: 'ALT', AltRight: 'ALT', MetaLeft: 'META', MetaRight: 'META', Escape: 'ESC', Tab: 'TAB',
  ArrowUp: 'UP', ArrowDown: 'DOWN', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT', Enter: 'ENTER',
  NumpadEnter: 'ENTER', Backspace: 'BACKSPACE', Delete: 'DELETE', Insert: 'INSERT', Home: 'HOME', End: 'END',
  PageUp: 'PGUP', PageDown: 'PGDN', CapsLock: 'CAPS', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/',
  Backslash: '\\', BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Backquote: '`'
});

const player = {
  pos: new THREE.Vector3(world.spawn.x, 0, world.spawn.z),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  recoilPitch: 0,
  recoilYaw: 0,
  eye: PLAYER.eye,
  crouching: false,
  onGround: true,
  alive: true,
  health: 100,
  armor: 0,
  weapon: 'pistol',
  primary: null,
  secondary: 'pistol',
  helmet: false,
  grenades: { he: 0, flash: 0, smoke: 0, molotov: 0, decoy: 0 },
  mag: Object.fromEntries(Object.keys(WEAPONS).map((id) => [id, 0])),
  reserve: Object.fromEntries(Object.keys(WEAPONS).map((id) => [id, 0])),
  reloading: 0,
  switching: 0,
  fireCooldown: 0,
  firing: false,
  bob: 0,
  stepDist: 0,
  crouchT: 0
};
player.mag.pistol = WEAPONS.pistol.magSize;
player.reserve.pistol = WEAPONS.pistol.reserveMax;

const utilityProjectiles = [];
const utilityBursts = [];
const smokeClouds = [];
const fireZones = [];
const decoys = [];

let bots = [];
let tBots = [];
let bomb = { state: 'carried', x: 0, z: 0, timer: 0, site: null, plant: 0, defuse: 0, defuseBot: null };
const tTeam = {
  lastKnown: null,
  lastKnownAt: -99,
  executeAt: 0,
  tradeAt: -99
};
const botTeam = {
  lastKnown: null,
  lastKnownAt: -99,
  lastSeenAt: -99,
  planAt: -99,
  noisePlanAt: -99,
  active: false,
  retake: false
};

// ---------------------------------------------------------------- helpers
function aimAngles() {
  return { yaw: player.yaw + player.recoilYaw, pitch: clamp(player.pitch + player.recoilPitch, -1.48, 1.48) };
}

function forwardFrom(yaw, pitch) {
  const cp = Math.cos(pitch);
  return new THREE.Vector3(-Math.sin(yaw) * cp, Math.sin(pitch), -Math.cos(yaw) * cp);
}

function rightFrom(yaw) {
  return new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
}

function currentSpread() {
  const w = WEAPONS[player.weapon];
  const horiz = Math.hypot(player.vel.x, player.vel.z);
  let spread = w.spread + (horiz / PLAYER.speed) * w.moveSpread;
  if (!player.onGround) spread += 0.05;
  if (player.crouching) spread *= 0.72;
  if (state.scoped) spread *= 0.28;
  spread += Math.abs(player.recoilPitch) * 0.16 + Math.abs(player.recoilYaw) * 0.12;
  return spread;
}

function toast(message, ms = 2200) {
  ui.toast.textContent = message;
  ui.toast.classList.add('on');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => ui.toast.classList.remove('on'), ms);
}

function announceHit(headshot) {
  const hm = ui.hitmarker;
  hm.classList.remove('on', 'head');
  void hm.offsetWidth;
  hm.classList.add('on');
  if (headshot) hm.classList.add('head');
  setTimeout(() => hm.classList.remove('on', 'head'), 220);
}

function addKillFeed(text, headshot = false, isPlayer = false) {
  const row = document.createElement('div');
  row.className = 'kf' + (isPlayer ? ' me' : '');
  row.innerHTML = `<b>${text.attacker}</b> <span>⌖</span>${headshot ? ' <span class="hs">HS</span>' : ''} <span>${text.victim}</span>`;
  ui.killfeed.prepend(row);
  while (ui.killfeed.children.length > 5) ui.killfeed.lastElementChild.remove();
  setTimeout(() => row.remove(), 5200);
}

function damagePlayer(amount, source) {
  if (state.god || !player.alive || state.phase !== 'live') return;
  let remaining = amount;
  if (source?.lastHeadshot && player.helmet) remaining *= 0.55;
  if (player.armor > 0) {
    const absorbed = Math.min(player.armor, amount * 0.5);
    player.armor = Math.max(0, player.armor - absorbed);
    remaining = amount - absorbed;
  }
  player.health = Math.max(0, player.health - remaining);
  state.hurt = clamp(state.hurt + amount / 55 + 0.18, 0, 1);
  audio.hurt();
  if (player.health <= 0) killPlayer(source);
  updateVitals();
}

function killPlayer(source) {
  if (!player.alive) return;
  player.alive = false;
  player.health = 0;
  state.deaths++;
  player.firing = false;
  player.reloading = 0;
  dropPrimary();
  player.armor = 0;
  player.helmet = false;
  clearGrenadeInventory();
  updateUtilityHud();
  setScoped(false);
  document.exitPointerLock?.();
  ui.deathScreen.hidden = false;
  audio.hurt();
  addKillFeed({ attacker: source?.name || 'CT', victim: 'YOU' }, !!source?.lastHeadshot, true);
  updateVitals();
  if (bomb.state === 'planted' || tAliveBots().length > 0) {
    state.spectating = true;
    showSpectate();
    checkEliminations();
  } else {
    endRound('CT', 'Operative down');
  }
}

function showSpectate() {
  state.spectating = true;
  ui.deathScreen.hidden = false;
  ui.lockHint.hidden = true;
}

// ---------------------------------------------------------------- settings state
function cloneSettingsDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
}

function keyLabel(code) {
  if (!code) return '—';
  if (/^Key[A-Z]$/.test(code)) return code.slice(3);
  if (/^Digit[0-9]$/.test(code)) return code.slice(5);
  if (/^F[0-9]{1,2}$/.test(code)) return code;
  return KEY_LABELS[code] || code.replace(/(Left|Right)$/, '').toUpperCase();
}

function labelForAction(action) {
  const entry = BIND_ACTIONS.find(([name]) => name === action);
  return entry ? entry[1] : action;
}

function setSettingsTab(tab) {
  if (!ui.settingsTabs.length) return;
  settingsTab = ['video', 'mouse', 'controls', 'crosshair', 'viewmodel', 'hud', 'audio'].includes(tab) ? tab : 'video';
  for (const button of ui.settingsTabs) button.setAttribute('aria-selected', String(button.dataset.settingsTab === settingsTab));
  for (const pane of ui.settingsPanes) pane.hidden = pane.dataset.settingsPane !== settingsTab;
}

function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
}

function fullscreenActive() {
  return !!(fullscreenElement() || fullscreenFallback);
}

function updateFullscreenUi() {
  const active = fullscreenActive();
  if (ui.fullscreenBtn) {
    ui.fullscreenBtn.textContent = active ? 'EXIT FULLSCREEN' : 'FULLSCREEN';
    ui.fullscreenBtn.setAttribute('aria-pressed', String(active));
    ui.fullscreenBtn.title = active ? 'Leave fullscreen (Esc)' : 'Enter fullscreen';
  }
  if (ui.fullscreenFallback) ui.fullscreenFallback.hidden = !fullscreenFallback;
  document.body.classList.toggle('fs-fallback', fullscreenFallback);
}

function updateDisplayInfo() {
  if (ui.displayInfo) ui.displayInfo.textContent = `${window.innerWidth} × ${window.innerHeight}`;
  updateFullscreenUi();
}

function applyMouseSettings() {
  state.sens = settings.mouse.sens;
  if (ui.settingsSens) ui.settingsSens.value = String(settings.mouse.sens);
  if (ui.settingsSensVal) ui.settingsSensVal.textContent = settings.mouse.sens.toFixed(2);
  if (ui.sens) ui.sens.value = settings.mouse.sens.toFixed(2);
  if (ui.sensVal) ui.sensVal.textContent = settings.mouse.sens.toFixed(2);
  if (ui.dpi) ui.dpi.value = String(settings.mouse.dpi);
  if (ui.invertY) ui.invertY.checked = settings.mouse.invertY;
  if (ui.edpi) ui.edpi.textContent = String(Math.round(settings.mouse.sens * settings.mouse.dpi));
  if (ui.scopedSens) ui.scopedSens.value = String(settings.mouse.scopedSens);
  if (ui.scopedSensVal) ui.scopedSensVal.textContent = `${settings.mouse.scopedSens.toFixed(2)}×`;
  if (ui.scopedEdpi) ui.scopedEdpi.textContent = String(Math.round(settings.mouse.sens * settings.mouse.scopedSens * settings.mouse.dpi));
  if (ui.rangeDpi) ui.rangeDpi.value = String(settings.mouse.dpi);
  if (ui.rangeSens) ui.rangeSens.value = String(settings.mouse.sens);
  if (ui.rangeScoped) ui.rangeScoped.value = String(settings.mouse.scopedSens);
  updatePracticeHud();
}

function applyAudioSettings() {
  state.volume = settings.audio.volume / 100;
  audio.setVolume(state.volume);
  audio.setMuted(settings.audio.muted);
  if (ui.audioVolume) ui.audioVolume.value = String(settings.audio.volume);
  if (ui.audioVolumeVal) ui.audioVolumeVal.textContent = `${settings.audio.volume}%`;
  if (ui.audioMute) ui.audioMute.checked = settings.audio.muted;
  if (ui.volume) ui.volume.value = String(state.volume);
  if (ui.volVal) ui.volVal.textContent = `${settings.audio.volume}%`;
}

function applyCrosshairSettings() {
  const c = settings.crosshair;
  const vars = {
    '--ch-size': `${c.size}px`,
    '--ch-gap': `${c.gap}px`,
    '--ch-thickness': `${c.thickness}px`,
    '--ch-color': c.color,
    '--ch-outline': c.outline ? '1px' : '0px'
  };
  for (const element of [ui.crosshair, ui.chPreview]) {
    if (!element) continue;
    for (const [name, value] of Object.entries(vars)) element.style.setProperty(name, value);
    element.classList.toggle('no-dot', !c.dot);
  }
  if (ui.chPreview) {
    const dot = ui.chPreview.querySelector('.ch-dot');
    if (dot) dot.style.display = c.dot ? '' : 'none';
  }
  if (ui.chColor) ui.chColor.value = c.color;
  if (ui.chSize) { ui.chSize.value = String(c.size); ui.chSizeVal.textContent = `${c.size}px`; }
  if (ui.chGap) { ui.chGap.value = String(c.gap); ui.chGapVal.textContent = `${c.gap}px`; }
  if (ui.chThickness) { ui.chThickness.value = String(c.thickness); ui.chThicknessVal.textContent = `${c.thickness}px`; }
  if (ui.chDot) ui.chDot.checked = c.dot;
  if (ui.chOutline) ui.chOutline.checked = c.outline;
  updateCrosshair();
}

function applyViewmodelSettings() {
  const side = settings.viewmodel.hand === 'left' ? -1 : 1;
  for (const vm of Object.values(viewmodels)) {
    vm.base.x = Math.abs(vm.baseX) * side;
    vm.group.scale.setScalar(vm.baseScale * settings.viewmodel.scale / 100);
  }
  gunCamera.fov = settings.viewmodel.fov;
  gunCamera.updateProjectionMatrix();
  if (ui.viewHand) ui.viewHand.value = settings.viewmodel.hand;
  if (ui.viewScale) { ui.viewScale.value = String(settings.viewmodel.scale); ui.viewScaleVal.textContent = `${settings.viewmodel.scale}%`; }
  if (ui.viewFov) { ui.viewFov.value = String(settings.viewmodel.fov); ui.viewFovVal.textContent = `${settings.viewmodel.fov}°`; }
  if (ui.viewBob) ui.viewBob.checked = settings.viewmodel.bob;
}

function applyHudSettings() {
  document.documentElement.style.setProperty('--hud-scale', String(settings.hud.scale / 100));
  document.body.classList.toggle('hide-radar', !settings.hud.radar);
  document.body.classList.toggle('hide-killfeed', !settings.hud.killfeed);
  document.body.classList.toggle('hide-fps', !settings.hud.fps);
  if (ui.hudScale) { ui.hudScale.value = String(settings.hud.scale); ui.hudScaleVal.textContent = `${settings.hud.scale}%`; }
  if (ui.hudRadar) ui.hudRadar.checked = settings.hud.radar;
  if (ui.hudKillfeed) ui.hudKillfeed.checked = settings.hud.killfeed;
  if (ui.hudFps) ui.hudFps.checked = settings.hud.fps;
}

function applyRenderSettings() {
  const qualityFog = { high: [64, 190], medium: [56, 155], low: [46, 120] }[settings.video.quality] || [64, 190];
  scene.fog.near = qualityFog[0];
  scene.fog.far = qualityFog[1];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const scale = settings.video.renderScale;
  const baseHeight = window.innerHeight * dpr;
  let baseWidth = window.innerWidth * dpr;
  if (settings.video.aspect === 'stretched43') baseWidth = baseHeight * 4 / 3;
  const width = Math.max(320, Math.round(baseWidth * scale));
  const height = Math.max(180, Math.round(baseHeight * scale));
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  gunCamera.aspect = width / height;
  gunCamera.updateProjectionMatrix();
  renderer.domElement.style.filter = `brightness(${settings.video.brightness / 100})`;
  updateDisplayInfo();
}

function applyVideoSettings() {
  applyRenderSettings();
  if (ui.aspectSelect) ui.aspectSelect.value = settings.video.aspect;
  if (ui.renderScaleSelect) ui.renderScaleSelect.value = String(settings.video.renderScale);
  if (ui.graphicsSelect) ui.graphicsSelect.value = settings.video.quality;
  if (ui.brightness) ui.brightness.value = String(settings.video.brightness);
  if (ui.brightnessVal) ui.brightnessVal.textContent = `${settings.video.brightness}%`;
}

function updateControlsHint() {
  if (!ui.controlsHint) return;
  const key = (action) => `<kbd>${keyLabel(settings.bindings[action])}</kbd>`;
  ui.controlsHint.innerHTML = `Desktop only · Mouse + keyboard · Click the map to capture the mouse. ${key('forward')}${key('left')}${key('back')}${key('right')} move · ${key('walk')} walk · ${key('crouch')} crouch · ${key('jump')} jump · <kbd>LMB</kbd> fire · ${key('reload')} reload · ${key('primary')}${key('secondary')} weapons · ${key('plant')} plant · ${key('buy')} buy · <kbd>Esc</kbd> pause`;
}

function updatePlantPrompt() {
  const prompt = ui.plantPrompt && ui.plantPrompt.querySelector('span');
  if (prompt) prompt.innerHTML = `HOLD <kbd>${keyLabel(settings.bindings.plant)}</kbd> TO PLANT`;
}

function renderBindList() {
  if (!ui.bindList) return;
  ui.bindList.textContent = '';
  for (const [action, label] of BIND_ACTIONS) {
    const row = document.createElement('div');
    row.className = 'bind-row';
    const name = document.createElement('span');
    name.textContent = label;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bind-btn';
    button.dataset.action = action;
    if (bindCapture && bindCapture.action === action) {
      button.classList.add('listening');
      button.textContent = 'PRESS A KEY…';
    } else {
      button.textContent = keyLabel(settings.bindings[action]);
    }
    button.addEventListener('click', () => beginBind(action));
    row.append(name, button);
    ui.bindList.append(row);
  }
}

function beginBind(action) {
  bindCapture = { action };
  if (ui.bindStatus) ui.bindStatus.textContent = `Press a key for ${labelForAction(action)}…`;
  renderBindList();
}

function captureBindingKey(event) {
  if (!bindCapture) return;
  event.preventDefault();
  event.stopPropagation();
  if (event.code === 'Escape' || event.code === 'Tab') {
    bindCapture = null;
    renderBindList();
    if (ui.bindStatus) ui.bindStatus.textContent = 'Binding cancelled.';
    return;
  }
  if (!event.code || event.code === 'Unidentified') return;
  const conflict = Object.entries(settings.bindings).find(([action, code]) => action !== bindCapture.action && code === event.code);
  if (conflict) {
    if (ui.bindStatus) ui.bindStatus.textContent = `${keyLabel(event.code)} is already used by ${labelForAction(conflict[0])}.`;
    return;
  }
  const action = bindCapture.action;
  settings.bindings[action] = event.code;
  bindCapture = null;
  applyBindings();
  saveSettings();
  if (ui.bindStatus) ui.bindStatus.textContent = `${labelForAction(action)} bound to ${keyLabel(event.code)}.`;
}

function applyBindings() {
  bindingMap = Object.create(null);
  for (const [action, code] of Object.entries(settings.bindings)) {
    bindingMap[code] = { action, canonical: CANONICAL_KEYS[action] || null };
  }
  clearKeys();
  updateControlsHint();
  updatePlantPrompt();
  renderBindList();
}

function applyAllSettings() {
  applyMouseSettings();
  applyAudioSettings();
  applyCrosshairSettings();
  applyViewmodelSettings();
  applyHudSettings();
  applyVideoSettings();
  applyBindings();
  setSettingsTab(settingsTab);
}

function loadSettings() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (error) { raw = null; }
  const r = raw && typeof raw === 'object' ? raw : {};
  const num = (value, fallback, min, max) => {
    const number = Number(value);
    return Number.isFinite(number) ? clamp(number, min, max) : fallback;
  };
  const bool = (value, fallback) => (typeof value === 'boolean' ? value : fallback);
  const pick = (value, options, fallback) => (options.includes(value) ? value : fallback);
  const mouse = r.mouse && typeof r.mouse === 'object' ? r.mouse : {};
  const video = r.video && typeof r.video === 'object' ? r.video : {};
  const crosshair = r.crosshair && typeof r.crosshair === 'object' ? r.crosshair : {};
  const viewmodel = r.viewmodel && typeof r.viewmodel === 'object' ? r.viewmodel : {};
  const hud = r.hud && typeof r.hud === 'object' ? r.hud : {};
  const audioSettings = r.audio && typeof r.audio === 'object' ? r.audio : {};
  const legacyVolume = Number(r.volume);
  settings.mouse.sens = num(mouse.sens ?? r.sens, 1, 0.2, 3);
  settings.mouse.dpi = Math.round(num(mouse.dpi, 800, 100, 32000));
  settings.mouse.scopedSens = Math.round(num(mouse.scopedSens, 1, 0.4, 2) * 100) / 100;
  settings.mouse.invertY = bool(mouse.invertY, false);
  settings.video.aspect = pick(video.aspect, ['native', 'stretched43'], 'native');
  settings.video.renderScale = pick(Number(video.renderScale), [1, 0.85, 0.7, 0.5], 1);
  settings.video.quality = pick(video.quality, ['high', 'medium', 'low'], 'high');
  settings.video.brightness = Math.round(num(video.brightness, 100, 70, 130));
  settings.crosshair.color = /^#[0-9a-f]{6}$/i.test(String(crosshair.color || '')) ? String(crosshair.color).toLowerCase() : '#ffffff';
  settings.crosshair.size = Math.round(num(crosshair.size, 8, 2, 14));
  settings.crosshair.gap = Math.round(num(crosshair.gap, 3, 0, 16));
  settings.crosshair.thickness = Math.round(num(crosshair.thickness, 2, 1, 5));
  settings.crosshair.dot = bool(crosshair.dot, true);
  settings.crosshair.outline = bool(crosshair.outline, true);
  settings.viewmodel.hand = pick(viewmodel.hand, ['right', 'left'], 'right');
  settings.viewmodel.scale = Math.round(num(viewmodel.scale, 100, 80, 120));
  settings.viewmodel.fov = Math.round(num(viewmodel.fov, 58, 45, 70));
  settings.viewmodel.bob = bool(viewmodel.bob, true);
  settings.hud.scale = Math.round(num(hud.scale, 100, 85, 115));
  settings.hud.radar = bool(hud.radar, true);
  settings.hud.killfeed = bool(hud.killfeed, true);
  settings.hud.fps = bool(hud.fps, true);
  const audioVolume = audioSettings.volume ?? (Number.isFinite(legacyVolume) ? legacyVolume * 100 : 70);
  settings.audio.volume = Math.round(num(audioVolume, 70, 0, 100));
  settings.audio.muted = bool(audioSettings.muted, false);

  const rawBindings = r.bindings && typeof r.bindings === 'object' ? r.bindings : {};
  const nextBinds = {};
  const used = new Set();
  for (const [action] of BIND_ACTIONS) {
    const code = typeof rawBindings[action] === 'string' && /^[A-Za-z][A-Za-z0-9]{0,23}$/.test(rawBindings[action]) && rawBindings[action] !== 'Escape' ? rawBindings[action] : null;
    if (code && !used.has(code)) {
      nextBinds[action] = code;
      used.add(code);
    }
  }
  const fallbackPool = Object.values(DEFAULT_BINDINGS).concat(['KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'KeyN', 'KeyM', 'KeyT', 'KeyY', 'KeyU', 'KeyO', 'KeyP', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
  for (const [action] of BIND_ACTIONS) {
    if (nextBinds[action]) continue;
    let fallback = DEFAULT_BINDINGS[action];
    if (used.has(fallback)) fallback = fallbackPool.find((code) => !used.has(code)) || 'KeyF';
    nextBinds[action] = fallback;
    used.add(fallback);
  }
  for (const [action] of BIND_ACTIONS) settings.bindings[action] = nextBinds[action];

  state.sens = settings.mouse.sens;
  state.volume = settings.audio.volume / 100;
  applyAllSettings();
}

function saveSettings() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch (error) { /* ignore */ }
}

function openSettings(origin = 'start') {
  if (settingsOpen) return;
  settingsOpen = true;
  settingsOrigin = origin;
  bindCapture = null;
  if (ui.bindStatus) ui.bindStatus.textContent = '';
  firingHeld = false;
  state.dragging = false;
  if (origin === 'pause') {
    state.paused = true;
    ui.pauseMenu.hidden = true;
  } else {
    ui.startScreen.hidden = true;
  }
  document.exitPointerLock?.();
  ui.settingsScreen.hidden = false;
  applyAllSettings();
  updateLockHint();
  ui.closeSettingsBtn?.focus({ preventScroll: true });
}

function closeSettings() {
  if (!settingsOpen) return;
  const origin = settingsOrigin;
  settingsOpen = false;
  settingsOrigin = null;
  bindCapture = null;
  ui.settingsScreen.hidden = true;
  if (origin === 'pause') ui.pauseMenu.hidden = false;
  else ui.startScreen.hidden = false;
  renderBindList();
  if (ui.bindStatus) ui.bindStatus.textContent = '';
  updateLockHint();
}

function clearFullscreenPending() {
  fullscreenPending = false;
  if (fullscreenPendingTimer) {
    clearTimeout(fullscreenPendingTimer);
    fullscreenPendingTimer = 0;
  }
}

function setFallbackFullscreen(active, message) {
  if (fullscreenFallback === active) {
    updateFullscreenUi();
    return;
  }
  fullscreenFallback = active;
  if (active) {
    clearFullscreenPending();
    fullscreenAttempt++;
  }
  updateFullscreenUi();
  applyRenderSettings();
  if (message) toast(message, active ? 4200 : 2200);
}

function enterFallbackFullscreen(reason) {
  if (fullscreenFallback) return;
  const detail = reason || 'Fullscreen is unavailable.';
  setFallbackFullscreen(true, `${detail} Using in-page fullscreen — press Esc or Exit to return.`);
}

function exitFallbackFullscreen(message = '') {
  if (!fullscreenFallback) return;
  const exitWasFocused = !!(ui.fullscreenFallback && ui.fullscreenFallback.contains(document.activeElement));
  setFallbackFullscreen(false, message);
  if (settingsOpen && exitWasFocused) ui.fullscreenBtn?.focus({ preventScroll: true });
}

function fullscreenRequestFn() {
  const element = document.documentElement;
  return element.requestFullscreen || element.webkitRequestFullscreen || element.mozRequestFullScreen || element.msRequestFullscreen || null;
}

function fullscreenExitFn() {
  return document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen || null;
}

function exitFullscreenMode() {
  if (fullscreenFallback) {
    exitFallbackFullscreen('Exited in-page fullscreen.');
    return;
  }
  if (!fullscreenElement()) return;
  const exit = fullscreenExitFn();
  if (typeof exit !== 'function') {
    toast('Press Esc to leave fullscreen.');
    return;
  }
  fullscreenAttempt++;
  clearFullscreenPending();
  try {
    const result = exit.call(document);
    if (result && typeof result.then === 'function') {
      result.catch(() => toast('Could not exit fullscreen. Press Esc.'));
    }
  } catch (error) {
    toast('Could not exit fullscreen. Press Esc.');
  }
}

function toggleFullscreen() {
  if (fullscreenActive()) {
    exitFullscreenMode();
    return;
  }
  // A second click while the request is in flight must not force fallback; the timeout below is the safety net.
  if (fullscreenPending) return;
  const request = fullscreenRequestFn();
  if (typeof request !== 'function') {
    enterFallbackFullscreen('This browser does not offer fullscreen.');
    return;
  }
  const attempt = ++fullscreenAttempt;
  fullscreenPending = true;
  if (fullscreenPendingTimer) clearTimeout(fullscreenPendingTimer);
  fullscreenPendingTimer = window.setTimeout(() => {
    if (attempt !== fullscreenAttempt || !fullscreenPending) return;
    fullscreenPending = false;
    fullscreenPendingTimer = 0;
    if (!fullscreenElement()) enterFallbackFullscreen('Fullscreen did not start.');
  }, 1600);
  let result;
  try {
    result = request.call(document.documentElement);
  } catch (error) {
    clearFullscreenPending();
    enterFallbackFullscreen('Fullscreen was blocked by the browser.');
    return;
  }
  if (result && typeof result.then === 'function') {
    result.then(
      () => {
        if (attempt !== fullscreenAttempt) return;
        clearFullscreenPending();
        if (fullscreenElement()) {
          updateFullscreenUi();
          applyRenderSettings();
        } else {
          enterFallbackFullscreen('Fullscreen was blocked by the browser.');
        }
      },
      () => {
        if (attempt !== fullscreenAttempt) return;
        clearFullscreenPending();
        if (!fullscreenElement()) enterFallbackFullscreen('Fullscreen was blocked by the browser.');
      }
    );
  } else {
    window.setTimeout(() => {
      if (attempt !== fullscreenAttempt) return;
      if (fullscreenElement()) {
        clearFullscreenPending();
        updateFullscreenUi();
        applyRenderSettings();
      } else if (!fullscreenFallback) {
        clearFullscreenPending();
        enterFallbackFullscreen('Fullscreen did not start.');
      }
    }, 220);
  }
}

function syncFullscreenUi() {
  if (fullscreenElement()) fullscreenFallback = false;
  clearFullscreenPending();
  updateFullscreenUi();
  applyRenderSettings();
}

// ---------------------------------------------------------------- input
const keys = Object.create(null);
let firingHeld = false;

function clearKeys() {
  for (const key of Object.keys(keys)) keys[key] = false;
}

function pointerLocked() {
  return document.pointerLockElement === canvas;
}

function requestLock() {
  if (state.testMode || settingsOpen) return;
  if (pointerLocked()) return;
  const request = canvas.requestPointerLock?.();
  if (request && request.catch) request.catch(() => { state.dragLook = true; });
}

document.addEventListener('pointerlockchange', () => {
  state.locked = pointerLocked();
  if (state.locked) state.dragging = false;
  if (!state.locked && state.started && state.phase === 'live' && !state.paused && !state.testMode && !settingsOpen) {
    openPause();
  }
  updateLockHint();
});
document.addEventListener('pointerlockerror', () => {
  state.dragLook = true;
  toast('Mouse capture was blocked — drag on the map to look, or reload.');
  updateLockHint();
});

document.addEventListener('mousemove', (event) => {
  if (state.paused || settingsOpen) return;
  const active = state.locked || (state.dragLook && state.dragging) || state.testMode;
  if (!active) return;
  if (state.testMode && !state.locked) return;
  if (state.phase !== 'live' && state.phase !== 'buy' && state.phase !== 'practice') return;
  if (!player.alive) return;
  const scoped = state.scoped ? settings.mouse.scopedSens : 1;
  const factor = 0.0021 * state.sens * scoped;
  player.yaw -= event.movementX * factor;
  const invert = settings.mouse.invertY ? -1 : 1;
  player.pitch = clamp(player.pitch - event.movementY * factor * invert, -1.48, 1.48);
});

canvas.addEventListener('contextmenu', (event) => event.preventDefault());

canvas.addEventListener('mousedown', (event) => {
  if (settingsOpen) return;
  if (event.button === 2) {
    if (canScope()) toggleScope();
    return;
  }
  if (event.button !== 0) return;
  if (state.paused || (state.phase !== 'live' && state.phase !== 'practice') || !player.alive) return;
  if (!state.locked && !state.testMode) {
    if (state.dragLook) { state.dragging = true; return; }
    requestLock();
    return;
  }
  firingHeld = true;
  if (!WEAPONS[player.weapon].auto) tryFire();
});
document.addEventListener('mouseup', () => { firingHeld = false; state.dragging = false; });
window.addEventListener('blur', () => { firingHeld = false; clearKeys(); });

document.addEventListener('keydown', (event) => {
  const code = event.code;
  if (code === 'Escape' && !bindCapture && fullscreenActive()) {
    event.preventDefault();
    exitFullscreenMode();
    return;
  }
  if (settingsOpen) {
    if (bindCapture) captureBindingKey(event);
    else if (code === 'Escape') {
      event.preventDefault();
      closeSettings();
    }
    return;
  }
  if (code === 'Escape') {
    if (state.practice) {
      event.preventDefault();
      if (pointerLocked()) {
        document.exitPointerLock?.();
        return;
      }
      exitPractice();
    } else if (state.phase === 'live' || state.phase === 'buy') {
      event.preventDefault();
      if (state.paused) closePause();
      else openPause();
    }
    return;
  }
  if (code === 'KeyQ' && !event.repeat && canScope()) {
    event.preventDefault();
    toggleScope();
    return;
  }
  if (state.practice) {
    if (code === 'KeyG' && !event.repeat) {
      event.preventDefault();
      toggleRangeDrill();
      return;
    }
    if ((code === 'BracketLeft' || code === 'BracketRight') && !event.repeat) {
      event.preventDefault();
      adjustRangeSens(code === 'BracketRight' ? 0.05 : -0.05);
      return;
    }
  }
  if ((state.phase !== 'live' && !state.practice) || state.paused || !player.alive) return;
  const binding = bindingMap[code];
  if (!binding) return;
  if (binding.canonical) keys[binding.canonical] = true;
  if (binding.action === 'jump') event.preventDefault();
  if (event.repeat) return;
  if (binding.action === 'reload') reload();
  else if (binding.action === 'primary') switchWeapon('primary');
  else if (binding.action === 'secondary') switchWeapon('secondary');
  else if (binding.action === 'grenade') throwGrenade();
  else if (binding.action === 'buy') toast('Buying is only available between rounds.');
});

document.addEventListener('keyup', (event) => {
  const binding = bindingMap[event.code];
  if (binding && binding.canonical) keys[binding.canonical] = false;
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.phase === 'live' && !state.paused && !settingsOpen) openPause();
});

// ---------------------------------------------------------------- weapons
function weaponState(name) {
  return WEAPONS[name];
}

function switchWeapon(slot) {
  let name = null;
  if (slot === 'primary' || slot === 'rifle') name = player.primary;
  else if (slot === 'secondary' || slot === 'pistol') name = player.secondary;
  else if (WEAPONS[slot]) name = slot;
  if (!name) {
    toast(slot === 'primary' || slot === 'rifle' ? 'No primary — buy one between rounds.' : 'No sidearm equipped.');
    return;
  }
  if (name !== player.primary && name !== player.secondary) return;
  if (player.weapon === name) return;
  if (player.reloading > 0) player.reloading = 0;
  setScoped(false);
  player.weapon = name;
  player.switching = 0.42;
  player.fireCooldown = Math.max(player.fireCooldown, 0.2);
  firingHeld = false;
  updateAmmo();
  updateViewmodelWeapon();
}

function fillWeapon(id) {
  const def = WEAPONS[id];
  if (!def) return;
  player.mag[id] = def.magSize;
  player.reserve[id] = def.reserveMax;
}

function resetAmmo() {
  for (const id of Object.keys(WEAPONS)) {
    player.mag[id] = 0;
    player.reserve[id] = 0;
  }
}

function dropPrimary() {
  if (player.primary) {
    player.mag[player.primary] = 0;
    player.reserve[player.primary] = 0;
  }
  player.primary = null;
}

function clearGrenadeInventory() {
  for (const key of Object.keys(player.grenades)) player.grenades[key] = 0;
}

function totalGrenades() {
  return Object.values(player.grenades).reduce((sum, count) => sum + count, 0);
}

function updateUtilityHud() {
  if (!ui.grenadeHud) return;
  const carried = Object.entries(player.grenades)
    .filter(([, count]) => count > 0)
    .map(([key]) => GRENADES[key].short);
  ui.grenadeHud.textContent = carried.length ? carried.join(' · ') : '';
  ui.grenadeHud.hidden = carried.length === 0;
}

function reload() {
  if (!player.alive || player.reloading > 0 || player.switching > 0) return;
  const w = WEAPONS[player.weapon];
  const mag = player.mag[player.weapon];
  const reserve = player.reserve[player.weapon];
  if (mag >= w.magSize || reserve <= 0) return;
  player.reloading = w.reload;
  ui.ammoBox.classList.add('reloading');
  audio.reload();
  updateAmmo();
}

function finishReload() {
  const name = player.weapon;
  const w = WEAPONS[name];
  const need = w.magSize - player.mag[name];
  const take = Math.min(need, player.reserve[name]);
  player.mag[name] += take;
  player.reserve[name] -= take;
  player.reloading = 0;
  ui.ammoBox.classList.remove('reloading');
  updateAmmo();
}

function tryFire() {
  if (!player.alive || (state.phase !== 'live' && state.phase !== 'practice') || state.paused) return;
  if (player.switching > 0 || player.reloading > 0) return;
  if (player.fireCooldown > 0) return;
  const name = player.weapon;
  const w = WEAPONS[name];
  if (player.mag[name] <= 0) {
    audio.dryFire();
    if (player.reserve[name] > 0) reload();
    else toast('Out of ammo.');
    return;
  }
  if (state.practice) {
    state.rangeShots++;
  } else {
    player.mag[name]--;
    state.shots++;
  }
  player.fireCooldown = 60 / w.rpm;
  audio.shot(w.model === 'pistol' ? 'pistol' : 'rifle');
  noise(player.pos, 30);
  flashTime = 0.045;
  const vm = viewmodelFor(name);
  vm.kick = 1;
  muzzleLight.intensity = 5;

  const angles = aimAngles();
  const dir = forwardFrom(angles.yaw, angles.pitch);
  const spread = currentSpread();
  dir.x += rand(-spread, spread);
  dir.y += rand(-spread, spread) * 0.8;
  dir.z += rand(-spread, spread);
  dir.normalize();

  player.recoilPitch += w.recoil * rand(0.75, 1.25);
  player.recoilYaw += w.recoil * rand(-0.55, 0.55);
  player.viewKick = 1;

  const origin = camera.position.clone();
  const maxDist = w.range || 140;
  const wallHit = world.raycast(origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, maxDist);
  const wallDist = wallHit ? wallHit.dist : maxDist;

  const ray = new THREE.Raycaster(origin, dir, 0.1, wallDist);
  const groups = bots.filter((b) => b.alive).map((b) => b.model.group);
  const hits = ray.intersectObjects(groups, true);
  let botHit = null;
  let botDistance = Infinity;
  for (const hit of hits) {
    let node = hit.object;
    let index = null;
    while (node) {
      if (node.userData && Number.isInteger(node.userData.botIndex)) { index = node.userData.botIndex; break; }
      node = node.parent;
    }
    if (index === null) continue;
    const bot = bots[index];
    if (!bot || !bot.alive) continue;
    if (hit.distance < botDistance) {
      botDistance = hit.distance;
      botHit = { bot, zone: hit.object.userData.zone || 'body', point: hit.point };
    }
    break;
  }

  let targetHit = null;
  if (state.practice) {
    const plates = targets.filter((target) => target.group.visible).map((target) => target.group);
    if (plates.length) {
      const plateRay = new THREE.Raycaster(origin, dir, 0.1, wallDist);
      const plateHits = plateRay.intersectObjects(plates, true);
      if (plateHits.length) targetHit = plateHits[0];
    }
  }

  const muzzle = new THREE.Vector3(0.18, -0.12, -0.5).applyMatrix4(camera.matrixWorld);
  let end;
  if (botHit && botDistance < wallDist) end = botHit.point;
  else if (targetHit) end = targetHit.point;
  else if (wallHit) end = new THREE.Vector3(wallHit.x, wallHit.y, wallHit.z);
  else end = origin.clone().addScaledVector(dir, Math.min(60, maxDist));
  spawnTracer(muzzle, end);

  if (botHit) {
    const zone = botHit.zone;
    const mult = zone === 'head' ? w.headMult : zone === 'legs' ? w.legMult : 1;
    state.hits++;
    damageBot(botHit.bot, w.damage * mult, zone === 'head');
    spawnImpact(botHit.point, zone === 'head');
    announceHit(zone === 'head');
    audio.hit(zone === 'head');
  } else if (targetHit) {
    let node = targetHit.object;
    let index = null;
    while (node) {
      if (node.userData && Number.isInteger(node.userData.targetIndex)) { index = node.userData.targetIndex; break; }
      node = node.parent;
    }
    if (index !== null) registerTargetHit(targetHit.point, index);
    spawnImpact(targetHit.point);
    announceHit(false);
    audio.hit(false);
  } else if (wallHit) {
    spawnImpact(end);
  }
  if (state.practice && rangeDrill.active && !targetHit && !botHit) {
    rangeDrill.streak = 0;
    rangeDrill.mult = 1;
    updateDrillHud();
  }
  if (state.practice) updatePracticeHud();
  updateAmmo();
  updateCrosshair();
}

// ---------------------------------------------------------------- player update
function updatePlayer(dt) {
  if (!player.alive) { updateCamera(dt); return; }
  const wish = new THREE.Vector3();
  const forward = forwardFrom(player.yaw, 0);
  const right = rightFrom(player.yaw);
  if (keys.KeyW) wish.add(forward);
  if (keys.KeyS) wish.sub(forward);
  if (keys.KeyD) wish.add(right);
  if (keys.KeyA) wish.sub(right);
  const moving = wish.lengthSq() > 0;
  if (moving) wish.normalize();

  player.crouching = !!keys.ControlLeft;
  const targetSpeed = player.crouching ? PLAYER.crouchSpeed : keys.ShiftLeft ? PLAYER.walkSpeed : PLAYER.speed;
  const accel = player.onGround ? PLAYER.accel : PLAYER.airAccel;
  const targetX = wish.x * targetSpeed;
  const targetZ = wish.z * targetSpeed;
  player.vel.x = lerp(player.vel.x, targetX, clamp(accel * dt / Math.max(1, targetSpeed), 0, 1));
  player.vel.z = lerp(player.vel.z, targetZ, clamp(accel * dt / Math.max(1, targetSpeed), 0, 1));
  if (!moving && player.onGround) {
    const damp = Math.max(0, 1 - PLAYER.friction * dt);
    player.vel.x *= damp;
    player.vel.z *= damp;
  }

  if (keys.Space && player.onGround) {
    player.vel.y = PLAYER.jump;
    player.onGround = false;
    audio.jump();
  }
  player.vel.y -= PLAYER.gravity * dt;

  const res = world.move(player.pos, player.vel.x * dt, player.vel.z * dt, PLAYER.radius, PLAYER.height);
  player.pos.x = res.x;
  player.pos.z = res.z;
  if (res.blockedX) player.vel.x = 0;
  if (res.blockedZ) player.vel.z = 0;

  let feet = player.pos.y + player.vel.y * dt;
  const ground = world.groundAt(player.pos.x, player.pos.z, Math.max(player.pos.y, feet) + 0.2);
  if (feet <= ground + 0.001) {
    if (!player.onGround && player.vel.y < -4) audio.land();
    feet = ground;
    player.vel.y = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
  }
  player.pos.y = feet;

  const eyeTarget = player.crouching ? PLAYER.crouchEye : PLAYER.eye;
  player.eye = lerp(player.eye, eyeTarget, clamp(dt * 10, 0, 1));

  const horizSpeed = Math.hypot(player.vel.x, player.vel.z);
  if (player.onGround && horizSpeed > 0.4) {
    player.bob += dt * (6 + horizSpeed * 1.3);
    player.stepDist += horizSpeed * dt;
    if (player.stepDist > (keys.ShiftLeft ? 2.6 : 2.1)) {
      player.stepDist = 0;
      audio.footstep(horizSpeed > 4 && !player.crouching);
    }
  } else {
    player.stepDist = 0;
  }

  if (player.reloading > 0) {
    player.reloading -= dt;
    if (player.reloading <= 0) finishReload();
  }
  if (player.switching > 0) player.switching = Math.max(0, player.switching - dt);
  if (player.fireCooldown > 0) player.fireCooldown = Math.max(0, player.fireCooldown - dt);

  const recoilDecay = Math.exp(-dt * 6.5);
  player.recoilPitch *= recoilDecay;
  player.recoilYaw *= recoilDecay;

  if (WEAPONS[player.weapon]?.auto && firingHeld && !state.paused) tryFire();

  if (keys.KeyE && bomb.state === 'carried' && state.phase === 'live') {
    tryPlant(dt);
  } else if (bomb.plant > 0 && bomb.state === 'carried') {
    bomb.plant = Math.max(0, bomb.plant - dt * 1.6);
  }

  updateCamera(dt);
  updateCrosshair();
}

function updateCamera(dt) {
  const eyeY = player.pos.y + player.eye + Math.sin(player.bob * 2) * 0.022 + (player.viewKick || 0) * -0.01;
  camera.position.set(player.pos.x, eyeY, player.pos.z);
  const angles = aimAngles();
  camera.rotation.set(angles.pitch, angles.yaw, Math.sin(player.bob) * 0.0015);
  if (state.shake > 0.001) {
    camera.position.x += rand(-state.shake, state.shake) * 0.08;
    camera.position.y += rand(-state.shake, state.shake) * 0.08;
    state.shake *= Math.exp(-dt * 7);
  }
  player.viewKick = Math.max(0, (player.viewKick || 0) - dt * 6);

  if (state.spectating) {
    const target = bomb.state === 'planted' ? new THREE.Vector3(bomb.x, 0, bomb.z) : new THREE.Vector3(world.spawn.x, 0, world.spawn.z);
    const t = state.time * 0.35;
    camera.position.set(target.x + Math.cos(t) * 7.5, 6.4, target.z + Math.sin(t) * 7.5);
    camera.lookAt(target.x, 0.4, target.z);
  }

  // Viewmodel sway, kick and reload/switch animation.
  const currentModel = WEAPONS[player.weapon]?.model;
  const vm = viewmodels[currentModel] || viewmodels.rifle;
  for (const key of Object.keys(viewmodels)) viewmodels[key].group.visible = key === currentModel && !state.spectating && player.alive && !state.scoped;
  const swayX = settings.viewmodel.bob ? Math.cos(player.bob) * 0.008 : 0;
  const swayY = settings.viewmodel.bob ? Math.sin(player.bob * 2) * 0.006 : 0;
  vm.kick = Math.max(0, vm.kick - dt * 9);
  const reloadT = player.reloading > 0 ? Math.sin((1 - player.reloading / WEAPONS[player.weapon].reload) * Math.PI) : 0;
  const switchT = player.switching > 0 ? player.switching / 0.42 : 0;
  vm.group.position.set(
    vm.base.x + swayX,
    vm.base.y + swayY - switchT * 0.35 - reloadT * 0.12,
    vm.base.z + vm.kick * 0.045
  );
  vm.group.rotation.set(
    -vm.kick * 0.06 + switchT * 0.5,
    swayX * 0.8 + reloadT * 0.35 - 0.05,
    reloadT * 0.4
  );
  vm.flash.visible = flashTime > 0;
  if (flashTime > 0) {
    flashTime -= dt;
    vm.flash.scale.setScalar(rand(0.32, 0.5));
  }
  muzzleLight.intensity = flashTime > 0 ? 6 : Math.max(0, muzzleLight.intensity - dt * 90);
}

function updateCrosshair() {
  const spread = currentSpread();
  const px = clamp(5 + spread * 780, 4, 30);
  ui.crosshair.style.setProperty('--spread', `${px.toFixed(1)}px`);
}

// ---------------------------------------------------------------- planting
function nearSite() {
  for (const site of world.sites) {
    if (Math.hypot(player.pos.x - site.x, player.pos.z - site.z) <= site.r) return site;
  }
  return null;
}

function tryPlant(dt) {
  if (!player.alive || bomb.state !== 'carried') return;
  const site = nearSite();
  const canPlant = !!site && player.onGround && Math.hypot(player.vel.x, player.vel.z) < 3.2;
  ui.plantPrompt.hidden = !(!!site && bomb.state === 'carried');
  if (!canPlant) {
    bomb.plant = Math.max(0, bomb.plant - dt * 1.6);
    ui.plantBar.style.width = `${(bomb.plant / PLANT_TIME) * 100}%`;
    return;
  }
  bomb.plant += dt;
  ui.plantBar.style.width = `${clamp(bomb.plant / PLANT_TIME, 0, 1) * 100}%`;
  if (bomb.plant >= PLANT_TIME) {
    plantBomb(site);
  }
}

function plantBomb(site, x = player.pos.x, z = player.pos.z) {
  bomb.state = 'planted';
  bomb.site = site;
  bomb.x = x;
  bomb.z = z;
  bomb.timer = BOMB_TIME;
  bomb.plant = PLANT_TIME;
  bomb.defuse = 0;
  state.bombBeep = 0.9;
  audio.plant();
  audio.beep(true);
  const model = createBombModel(THREE);
  scene.add(model.group);
  model.group.position.set(bomb.x, 0, bomb.z);
  bomb.model = model;
  ui.bombBanner.hidden = false;
  ui.bombTimer.textContent = bomb.timer.toFixed(1);
  ui.bombLabel.textContent = 'Defend the site';
  ui.objective.textContent = `Bomb planted at ${site.name} — defend it`;
  ui.plantPrompt.hidden = true;
  addKillFeed({ attacker: 'BOMB', victim: `SITE ${site.name}` });
  alertBotsToBomb();
  tAssignPostPlant();
  toast(`Bomb planted at ${site.name}. Hold the site.`, 3200);
}

// ---------------------------------------------------------------- range
const targets = [];
let rangeBuilt = false;
const RANGE_SPECS = [
  { kind: 'static', x: 0, z: 8.4, y: PLAYER.eye },
  { kind: 'static', x: -2.8, z: 5.8, y: 1.36 },
  { kind: 'static', x: -4.4, z: 3.2, y: 1.5 },
  { kind: 'strafe', x: -2.0, z: 3.6, y: 1.3, amp: 1.4, speed: 1.15, phase: 0.6 },
  { kind: 'strafe', x: -0.4, z: 1.6, y: 1.45, amp: 1.8, speed: 0.85, phase: 2.4 }
];
const RANGE_BEST_KEY = 'csgo.range.best.v1';
const RANGE_DRILL_TIME = 30;
const RANGE_DRILL_PLATE_POINTS = 10;
const RANGE_DRILL_BULLSEYE_POINTS = 25;
const RANGE_DRILL_CHAIN_WINDOW = 2.2;
const RANGE_DRILL_PLATE_DOWNTIME = 0.55;

function loadRangeBest() {
  try {
    const raw = JSON.parse(localStorage.getItem(RANGE_BEST_KEY) || 'null');
    const best = raw && Number(raw.best);
    return Number.isFinite(best) ? Math.max(0, Math.round(best)) : 0;
  } catch (error) {
    return 0;
  }
}

function saveRangeBest(best) {
  try { localStorage.setItem(RANGE_BEST_KEY, JSON.stringify({ best })); } catch (error) { /* ignore */ }
}

const rangeDrill = {
  active: false,
  timeLeft: RANGE_DRILL_TIME,
  score: 0,
  streak: 0,
  mult: 1,
  lastHit: 0,
  lastBeep: 0,
  best: loadRangeBest()
};

function rangeSpot(x, z) {
  const dx = x - world.spawn.x;
  const dz = z - world.spawn.z;
  const len = Math.hypot(dx, dz) || 1;
  const nx = dx / len;
  const nz = dz / len;
  const hit = world.raycast(world.spawn.x, PLAYER.eye, world.spawn.z, nx, 0, nz, len + 8);
  if (!hit) return { x, z };
  const dist = Math.max(3.4, Math.min(len, hit.dist - 1.2));
  return { x: world.spawn.x + nx * dist, z: world.spawn.z + nz * dist };
}

function buildRange() {
  if (rangeBuilt) return;
  rangeBuilt = true;
  const plateGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.08, 24);
  const ringGeo = new THREE.RingGeometry(0.09, 0.14, 28);
  const dotGeo = new THREE.CircleGeometry(0.042, 20);
  const postGeo = new THREE.CylinderGeometry(0.045, 0.065, 1.0, 10);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x3b403c, roughness: 0.9 });
  RANGE_SPECS.forEach((spec, index) => {
    const spot = rangeSpot(spec.x, spec.z);
    const group = new THREE.Group();
    const plateMat = new THREE.MeshStandardMaterial({ color: 0x2b302d, roughness: 0.72, metalness: 0.28 });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.rotation.x = Math.PI / 2;
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xf0a03c, side: THREE.DoubleSide }));
    ring.position.z = 0.046;
    const dot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0xf4efe5, side: THREE.DoubleSide }));
    dot.position.z = 0.047;
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.y = -1.0;
    group.add(plate, ring, dot, post);
    group.position.set(spot.x, spec.y, spot.z);
    group.rotation.y = Math.atan2(world.spawn.x - spot.x, world.spawn.z - spot.z);
    group.userData.targetIndex = index;
    group.visible = false;
    scene.add(group);
    targets.push({ index, group, plateMat, baseX: spot.x, spec, flash: 0, down: 0 });
  });
}

function restoreRangeTargets() {
  for (const target of targets) {
    target.group.visible = true;
    target.group.position.x = target.baseX;
    target.down = 0;
    target.flash = 0;
    target.plateMat.color.setHex(0x2b302d);
  }
}

function resetRangeDrill() {
  rangeDrill.active = false;
  rangeDrill.timeLeft = RANGE_DRILL_TIME;
  rangeDrill.score = 0;
  rangeDrill.streak = 0;
  rangeDrill.mult = 1;
  rangeDrill.lastHit = 0;
  rangeDrill.lastBeep = 0;
}

function updateDrillHud() {
  if (ui.rangeDrillTime) ui.rangeDrillTime.textContent = Math.max(0, rangeDrill.timeLeft).toFixed(1);
  if (ui.rangeDrillScore) ui.rangeDrillScore.textContent = String(rangeDrill.score);
  if (ui.rangeDrillMult) ui.rangeDrillMult.textContent = `×${rangeDrill.mult.toFixed(1)}`;
  if (ui.rangeDrillBest) ui.rangeDrillBest.textContent = rangeDrill.best > 0 ? String(rangeDrill.best) : '—';
  if (ui.rangeDrillBtn) ui.rangeDrillBtn.textContent = rangeDrill.active ? 'STOP DRILL' : 'START RANGE RUSH · 30S';
  if (ui.rangeHud) ui.rangeHud.classList.toggle('drilling', rangeDrill.active);
}

function toggleRangeDrill() {
  if (!state.practice) return;
  if (!rangeDrill.active) {
    startRangeDrill();
    return;
  }
  resetRangeDrill();
  restoreRangeTargets();
  updateDrillHud();
  updatePracticeHud();
  audio.uiClick();
  toast('Drill cancelled.', 1600);
}

function startRangeDrill() {
  if (!state.practice || rangeDrill.active) return;
  rangeDrill.active = true;
  rangeDrill.timeLeft = RANGE_DRILL_TIME;
  rangeDrill.score = 0;
  rangeDrill.streak = 0;
  rangeDrill.mult = 1;
  rangeDrill.lastHit = 0;
  rangeDrill.lastBeep = 0;
  state.rangeShots = 0;
  state.rangeHits = 0;
  state.rangeCenters = 0;
  restoreRangeTargets();
  updateDrillHud();
  updatePracticeHud();
  audio.uiClick();
  toast('Range Rush · 30 seconds · chain hits for up to ×2.', 2800);
}

function finishRangeDrill() {
  const score = rangeDrill.score;
  rangeDrill.active = false;
  rangeDrill.timeLeft = 0;
  rangeDrill.streak = 0;
  rangeDrill.mult = 1;
  restoreRangeTargets();
  const isBest = score > rangeDrill.best;
  if (isBest) {
    rangeDrill.best = score;
    saveRangeBest(score);
  }
  updateDrillHud();
  updatePracticeHud();
  audio.roundWin();
  const bestLabel = rangeDrill.best > 0 ? rangeDrill.best : '—';
  toast(isBest ? `New best · ${score} pts.` : `Range Rush · ${score} pts · best ${bestLabel}.`, 3600);
}

function updateDrill(dt) {
  if (!rangeDrill.active) return;
  rangeDrill.timeLeft = Math.max(0, rangeDrill.timeLeft - dt);
  if (ui.rangeDrillTime) ui.rangeDrillTime.textContent = rangeDrill.timeLeft.toFixed(1);
  if (rangeDrill.streak > 0 && state.time - rangeDrill.lastHit > RANGE_DRILL_CHAIN_WINDOW) {
    rangeDrill.streak = 0;
    rangeDrill.mult = 1;
    updateDrillHud();
  }
  const seconds = Math.ceil(rangeDrill.timeLeft);
  if (seconds > 0 && seconds <= 3 && seconds !== rangeDrill.lastBeep) {
    rangeDrill.lastBeep = seconds;
    audio.beep(true);
  }
  if (rangeDrill.timeLeft <= 0) finishRangeDrill();
}

function updateTargets(dt) {
  for (const target of targets) {
    if (target.down > 0) {
      target.down = Math.max(0, target.down - dt);
      if (target.down === 0) target.group.visible = true;
    }
    if (!target.group.visible) continue;
    if (target.spec.kind === 'strafe') {
      target.group.position.x = target.baseX + Math.sin(state.time * target.spec.speed + target.spec.phase) * target.spec.amp;
    }
    if (target.flash > 0) {
      target.flash = Math.max(0, target.flash - dt);
      if (target.flash === 0) target.plateMat.color.setHex(0x2b302d);
    }
  }
}

function registerTargetHit(point, index) {
  const target = targets[index];
  if (!target) return;
  const local = target.group.worldToLocal(point.clone());
  const bullseye = Math.hypot(local.x, local.y) < 0.15;
  state.rangeHits++;
  if (bullseye) state.rangeCenters++;
  target.flash = 0.34;
  target.plateMat.color.setHex(bullseye ? 0xffd27a : 0xe08a2c);
  if (rangeDrill.active) {
    const chained = rangeDrill.streak > 0 && state.time - rangeDrill.lastHit <= RANGE_DRILL_CHAIN_WINDOW;
    rangeDrill.streak = chained ? rangeDrill.streak + 1 : 1;
    rangeDrill.mult = Math.min(2, 1 + (rangeDrill.streak - 1) * 0.1);
    rangeDrill.lastHit = state.time;
    rangeDrill.score += Math.round((bullseye ? RANGE_DRILL_BULLSEYE_POINTS : RANGE_DRILL_PLATE_POINTS) * rangeDrill.mult);
    target.down = RANGE_DRILL_PLATE_DOWNTIME;
    target.group.visible = false;
    updateDrillHud();
  }
  updatePracticeHud();
}

function updatePracticeHud() {
  const edpi = Math.round(settings.mouse.sens * settings.mouse.dpi);
  if (ui.rangeEdpi) ui.rangeEdpi.textContent = String(edpi);
  if (ui.rangeScopedEdpi) ui.rangeScopedEdpi.textContent = String(Math.round(edpi * settings.mouse.scopedSens));
  if (ui.rangeShots) ui.rangeShots.textContent = String(state.rangeShots);
  if (ui.rangeHits) ui.rangeHits.textContent = String(state.rangeHits);
  if (ui.rangeCenters) ui.rangeCenters.textContent = String(state.rangeCenters);
  if (ui.rangeAccuracy) ui.rangeAccuracy.textContent = `${state.rangeShots ? Math.round((state.rangeHits / state.rangeShots) * 100) : 0}%`;
  if (ui.rangeSensVal) ui.rangeSensVal.textContent = settings.mouse.sens.toFixed(2);
  if (ui.rangeScopedVal) ui.rangeScopedVal.textContent = `${settings.mouse.scopedSens.toFixed(2)}×`;
  updateDrillHud();
}

function canScope() {
  if (state.practice) return true;
  return state.phase === 'live' && player.alive && !!WEAPONS[player.weapon]?.scope;
}

function setScoped(value) {
  state.scoped = !!value && canScope();
  camera.fov = state.scoped ? 46 : 74;
  camera.updateProjectionMatrix();
  document.body.classList.toggle('range-scoped', state.scoped);
  if (ui.scopeOverlay) ui.scopeOverlay.hidden = !state.scoped;
  if (ui.rangeScopedState) ui.rangeScopedState.textContent = state.scoped ? 'SCOPED · RMB or Q to unscope' : 'RMB or Q to scope (scoped sens) · [ ] to nudge sens';
}

function toggleScope() {
  if (!canScope()) return;
  setScoped(!state.scoped);
  audio.uiClick();
}

function adjustRangeSens(delta) {
  if (!state.practice) return;
  settings.mouse.sens = clamp(Math.round((settings.mouse.sens + delta) * 100) / 100, 0.2, 3);
  applyMouseSettings();
  saveSettings();
  toast(`Sens ${settings.mouse.sens.toFixed(2)} · ${Math.round(settings.mouse.sens * settings.mouse.dpi)} eDPI`, 1100);
}

function resetRangeScores() {
  state.rangeShots = 0;
  state.rangeHits = 0;
  state.rangeCenters = 0;
  updatePracticeHud();
  toast('Range scores reset.', 1600);
}

function startPractice() {
  const activeMatch = activeRankedMatch();
  let forfeitDelta = 0;
  if (activeMatch) {
    forfeitDelta = forfeitRankedMatch('Opening the aim range');
    if (forfeitDelta === null) return;
  }
  const abandonedMatch = activeMatch;
  audio.resume();
  if (settingsOpen) {
    settingsOpen = false;
    settingsOrigin = null;
    bindCapture = null;
    ui.settingsScreen.hidden = true;
  }
  buildRange();
  for (const bot of bots) scene.remove(bot.model.group);
  for (const bot of tBots) scene.remove(bot.model.group);
  bots = [];
  tBots = [];
  clearBombModel();
  bomb = { state: 'carried', x: 0, z: 0, timer: 0, site: null, plant: 0, defuse: 0, defuseBot: null };
  restoreRangeTargets();
  resetRangeDrill();
  state.practice = true;
  state.phase = 'practice';
  state.paused = false;
  state.started = true;
  state.spectating = false;
  state.matchPending = false;
  state.matchSettled = false;
  state.rangeShots = 0;
  state.rangeHits = 0;
  state.rangeCenters = 0;
  state.shake = 0;
  state.hurt = 0;
  player.alive = true;
  player.health = 100;
  player.armor = 0;
  player.pos.set(world.spawn.x, 0, world.spawn.z);
  player.vel.set(0, 0, 0);
  player.yaw = 0;
  player.pitch = 0;
  player.recoilPitch = 0;
  player.recoilYaw = 0;
  player.eye = PLAYER.eye;
  player.onGround = true;
  player.reloading = 0;
  player.switching = 0;
  player.fireCooldown = 0;
  player.primary = 'rifle';
  player.secondary = 'pistol';
  player.weapon = 'rifle';
  player.helmet = false;
  resetAmmo();
  fillWeapon('rifle');
  fillWeapon('pistol');
  clearGrenadeInventory();
  clearUtility();
  updateUtilityHud();
  clearKeys();
  firingHeld = false;
  ui.startScreen.hidden = true;
  ui.pauseMenu.hidden = true;
  ui.matchOver.hidden = true;
  ui.deathScreen.hidden = true;
  ui.buyMenu.hidden = true;
  ui.roundBanner.hidden = true;
  ui.bombBanner.hidden = true;
  ui.plantPrompt.hidden = true;
  ui.defusePrompt.hidden = true;
  ui.toast.classList.remove('on');
  ui.hud.hidden = false;
  if (ui.rangeHud) ui.rangeHud.hidden = false;
  document.body.classList.add('range-mode');
  setScoped(false);
  updateAmmo();
  updateVitals();
  updateViewmodelWeapon();
  updatePracticeHud();
  updateHud();
  updateCamera(0.016);
  updateLockHint();
  requestLock();
  if (abandonedMatch) toast(`Range started — ranked match forfeited · ${forfeitDelta >= 0 ? '+' : ''}${forfeitDelta} ELO.`, 3200);
}

function exitPractice() {
  if (!state.practice) return;
  state.practice = false;
  state.phase = 'menu';
  resetRangeDrill();
  updateDrillHud();
  setScoped(false);
  for (const target of targets) target.group.visible = false;
  clearKeys();
  firingHeld = false;
  document.exitPointerLock?.();
  ui.rangeHud.hidden = true;
  ui.hud.hidden = true;
  ui.startScreen.hidden = false;
  document.body.classList.remove('range-mode');
  player.alive = true;
  player.health = 100;
  setCameraForMenu();
  updateLockHint();
  audio.uiClick();
}

// ---------------------------------------------------------------- init visuals
loadSettings();
resize();
window.addEventListener('resize', resize);

function resize() {
  applyRenderSettings();
  updateDisplayInfo();
}

function updateLockHint() {
  const show = state.started && (state.phase === 'live' || state.phase === 'practice') && !state.paused && !state.locked && !state.testMode && !state.spectating;
  ui.lockHint.hidden = !show;
}

function setCameraForMenu() {
  camera.position.set(world.spawn.x, PLAYER.eye + 0.1, world.spawn.z);
  camera.rotation.set(-0.03, 0.5, 0);
}

setCameraForMenu();
// ---------------------------------------------------------------- bots
function disposeTree(object) {
  object.traverse?.((node) => {
    if (node.geometry) node.geometry.dispose?.();
    if (node.material) {
      if (Array.isArray(node.material)) node.material.forEach((m) => m.dispose?.());
      else node.material.dispose?.();
    }
  });
}

function spawnBots() {
  for (const bot of bots) {
    scene.remove(bot.model.group);
  }
  for (const bot of tBots) {
    scene.remove(bot.model.group);
  }
  const ctFocus = state.ctStrategy === 'stack_a' ? 'A'
    : state.ctStrategy === 'stack_b' ? 'B'
      : state.ctStrategy === 'mid_stack' ? 'mid' : null;
  bots = world.botSpawns.map((spawn, index) => {
    const model = createBotModel(THREE, index);
    model.group.position.set(spawn.x, 0, spawn.z);
    model.group.rotation.y = spawn.yaw || 0;
    model.group.userData.botIndex = index;
    scene.add(model.group);
    return {
      index,
      team: 'CT',
      name: `CT-${index + 1}`,
      role: ctFocus || (spawn.post === 'mid' ? 'mid' : spawn.post),
      enemy: null,
      canSeeEnemy: false,
      model,
      pos: new THREE.Vector3(spawn.x, 0, spawn.z),
      yaw: spawn.yaw || 0,
      hp: botDifficulty().hp,
      alive: true,
      state: 'advance',
      mode: 'setup',
      home: spawn,
      path: [],
      pathIndex: 0,
      repathAt: 0,
      target: null,
      waypoints: [],
      holdIndex: (state.round + index) % 4,
      postLook: null,
      nextMoveAt: 0,
      searchSpots: [],
      searchIndex: 0,
      searchPauseUntil: 0,
      searchUntil: 0,
      retakeRole: null,
      retakeGuard: null,
      canSeePlayer: false,
      wasSeen: false,
      lastSeenAt: -99,
      lastKnown: null,
      intelAt: -99,
      noiseAt: -99,
      reactionAt: 0,
      fireCd: rand(0.5, 1.4),
      burstLeft: 0,
      strafe: Math.random() < 0.5 ? -1 : 1,
      combatDir: index % 2 ? -1 : 1,
      combatSwitchAt: 0,
      spotUntil: 0,
      strafe: index % 2 ? -1 : 1,
      stuckSince: 0
    };
  });
  botTeam.lastKnown = null;
  botTeam.lastKnownAt = -99;
  botTeam.lastSeenAt = -99;
  botTeam.planAt = -99;
  botTeam.noisePlanAt = -99;
  botTeam.active = false;
  botTeam.retake = false;

  const tStrategy = state.tStrategy || 'split';
  const tSite = tStrategy === 'force_a' ? 'A' : tStrategy === 'force_b' ? 'B' : state.round % 2 === 1 ? 'A' : 'B';
  const tRush = tStrategy === 'rush';
  const tPlan = world.tacticalT[tSite];
  tBots = world.tBotSpawns.map((spawn, index) => {
    const model = createBotModel(THREE, index + 3);
    model.group.position.set(spawn.x, 0, spawn.z);
    model.group.rotation.y = spawn.yaw || 0;
    model.group.userData.tBotIndex = index;
    scene.add(model.group);
    const role = tRush && spawn.role === 'lurk' ? 'support' : spawn.role;
    const stage = tPlan[tRush && spawn.role === 'lurk' ? 'mainStage' : spawn.stage];
    return {
      index,
      team: 'T',
      name: `T-${index + 1}`,
      role,
      site: tSite,
      plan: tPlan,
      stage,
      attack: spawn.role === 'lurk' && !tRush ? tPlan.lurkAttack : tPlan.mainAttack,
      post: tPlan.postHolds[index % tPlan.postHolds.length],
      hasBomb: index === 0,
      model,
      pos: new THREE.Vector3(spawn.x, 0, spawn.z),
      yaw: spawn.yaw || 0,
      hp: botDifficulty().hp,
      alive: true,
      state: 'advance',
      mode: 'setup',
      home: spawn,
      path: [],
      pathIndex: 0,
      repathAt: 0,
      target: { x: stage.x, z: stage.z },
      waypoints: [],
      postLook: stage.look || null,
      nextMoveAt: 0,
      plantProgress: 0,
      plantPauseUntil: 0,
      enemy: null,
      canSeeEnemy: false,
      wasSeen: false,
      lastSeenAt: -99,
      lastKnown: null,
      intelAt: -99,
      noiseAt: -99,
      reactionAt: 0,
      fireCd: rand(0.5, 1.4),
      burstLeft: 0,
      combatDir: index % 2 ? -1 : 1,
      combatSwitchAt: 0,
      spotUntil: 0,
      strafe: index % 2 ? -1 : 1,
      stuckSince: 0
    };
  });
  tTeam.lastKnown = null;
  tTeam.lastKnownAt = -99;
  tTeam.executeAt = 0;
  tTeam.tradeAt = -99;
}

function botFace(bot, x, z) {
  const dx = x - bot.pos.x;
  const dz = z - bot.pos.z;
  if (Math.hypot(dx, dz) < 0.001) return;
  bot.yaw = Math.atan2(dx, dz);
  bot.model.group.rotation.y = bot.yaw;
}

function botFindDetour(bot, tx, tz) {
  const currentDist = Math.hypot(tx - bot.pos.x, tz - bot.pos.z);
  let best = null;
  let bestScore = Infinity;
  for (const node of world.nav.nodes) {
    const near = Math.hypot(node.x - bot.pos.x, node.z - bot.pos.z);
    const nodeDist = Math.hypot(tx - node.x, tz - node.z);
    if (near < 2.2 || near > 10 || nodeDist > currentDist + 1.5) continue;
    const toNode = world.nav.findPath(bot.pos.x, bot.pos.z, node.x, node.z);
    if (!toNode || !toNode.length) continue;
    const toTarget = world.nav.findPath(node.x, node.z, tx, tz);
    if (!toTarget || toTarget.length < 2) continue;
    const targetEnd = toTarget[toTarget.length - 1];
    if (Math.hypot(targetEnd.x - tx, targetEnd.z - tz) > 3.2) continue;
    const score = near + toTarget.length * 2.4;
    if (score < bestScore) {
      bestScore = score;
      best = { x: node.x, z: node.z };
    }
  }
  return best;
}

function botRecoveryNode(bot, tx, tz) {
  let best = null;
  let bestScore = Infinity;
  for (const node of world.nav.nodes) {
    const near = Math.hypot(node.x - bot.pos.x, node.z - bot.pos.z);
    if (near < 0.7 || near > 4) continue;
    const toTarget = world.nav.findPath(node.x, node.z, tx, tz);
    if (!toTarget || !toTarget.length) continue;
    const end = toTarget[toTarget.length - 1];
    if (Math.hypot(end.x - tx, end.z - tz) > 4) continue;
    const directPenalty = toTarget.length < 2 ? 5 : 0;
    const score = near + Math.hypot(node.x - tx, node.z - tz) * 0.15 + directPenalty;
    if (score < bestScore) {
      bestScore = score;
      best = node;
    }
  }
  return best;
}

function botMoveToward(bot, tx, tz, dt, speed) {
  const distToTarget = Math.hypot(tx - bot.pos.x, tz - bot.pos.z);
  if (distToTarget < 0.35) return true;
  const targetChanged = typeof bot.recoverTargetX !== 'number'
    || Math.hypot(tx - bot.recoverTargetX, tz - bot.recoverTargetZ) > 0.5;
  if (typeof bot.recoverAt !== 'number' || targetChanged) {
    bot.recoverAt = state.time;
    bot.recoverX = bot.pos.x;
    bot.recoverZ = bot.pos.z;
    bot.recoverTargetX = tx;
    bot.recoverTargetZ = tz;
    bot.recoverDist = distToTarget;
  } else if (state.time - bot.recoverAt > 3.0) {
    const net = Math.hypot(bot.pos.x - bot.recoverX, bot.pos.z - bot.recoverZ);
    const progress = bot.recoverDist - distToTarget;
    if ((net < 0.75 || progress < 0.6) && distToTarget > 2) {
      const node = botRecoveryNode(bot, tx, tz);
      if (node) {
        bot.pos.x = node.x;
        bot.pos.z = node.z;
        bot.path = [];
        bot.pathIndex = 0;
        bot.repathAt = 0;
        bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
        bot.recoverDist = Math.hypot(tx - bot.pos.x, tz - bot.pos.z);
      }
    }
    bot.recoverAt = state.time;
    bot.recoverX = bot.pos.x;
    bot.recoverZ = bot.pos.z;
    bot.recoverTargetX = tx;
    bot.recoverTargetZ = tz;
    bot.recoverDist = distToTarget;
  }
  if (!bot.path.length || state.time >= bot.repathAt) {
    bot.path = world.nav.findPath(bot.pos.x, bot.pos.z, tx, tz) || [];
    bot.pathIndex = 0;
    bot.repathAt = state.time + rand(0.9, 1.5);
  }
  let wp = bot.path[bot.pathIndex];
  while (wp && Math.hypot(wp.x - bot.pos.x, wp.z - bot.pos.z) < 0.55) {
    bot.pathIndex++;
    wp = bot.path[bot.pathIndex];
  }
  if (!wp) wp = { x: tx, z: tz };
  const dx = wp.x - bot.pos.x;
  const dz = wp.z - bot.pos.z;
  const len = Math.hypot(dx, dz);
  if (len < 0.001) return true;
  const nx = dx / len;
  const nz = dz / len;
  bot.yaw = Math.atan2(nx, nz);
  const step = Math.min(speed * dt, len);
  const res = world.move(bot.pos, nx * step, nz * step, 0.36, 1.8);
  let moved = false;
  if (res.x !== bot.pos.x || res.z !== bot.pos.z) {
    bot.pos.x = res.x;
    bot.pos.z = res.z;
    moved = true;
  }
  if (res.blockedX && res.blockedZ) {
    const side = world.move(bot.pos, -nz * bot.strafe * step, nx * bot.strafe * step, 0.36, 1.8);
    if (side.x !== bot.pos.x || side.z !== bot.pos.z) {
      bot.pos.x = side.x;
      bot.pos.z = side.z;
      moved = true;
    } else {
      bot.strafe *= -1;
    }
  }
  bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
  bot.model.group.rotation.y = bot.yaw;
  bot.model.update(dt, moved ? speed : 0);
  if (moved) {
    bot.stuckSince = state.time;
  } else if (state.time - bot.stuckSince > 0.8) {
    const detour = state.time - (bot.detourAt || -99) > 1.4 ? botFindDetour(bot, tx, tz) : null;
    if (detour) {
      bot.waypoints.unshift({ x: detour.x, z: detour.z });
      bot.detourAt = state.time;
    }
    const side = world.move(bot.pos, -nz * bot.strafe * 1.2, nx * bot.strafe * 1.2, 0.36, 1.8);
    if (side.x !== bot.pos.x || side.z !== bot.pos.z) {
      bot.pos.x = side.x;
      bot.pos.z = side.z;
      moved = true;
      bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
    }
    bot.path = [];
    bot.repathAt = 0;
    bot.strafe *= -1;
    bot.stuckSince = state.time;
  }
  return Math.hypot(tx - bot.pos.x, tz - bot.pos.z) < 0.9;
}

function shortestAngle(from, to) {
  let delta = (to - from + Math.PI) % (Math.PI * 2);
  if (delta < 0) delta += Math.PI * 2;
  return delta - Math.PI;
}

function botTurnToYaw(bot, yaw, dt, rate = 2.8) {
  bot.yaw += shortestAngle(bot.yaw, yaw) * Math.min(1, dt * rate);
  bot.model.group.rotation.y = bot.yaw;
}

function botSetObjective(bot, x, z, mode = bot.mode, waypoints = []) {
  bot.target = typeof x === 'number' && typeof z === 'number' ? { x, z } : null;
  bot.waypoints = waypoints.map((point) => ({ x: point.x, z: point.z }));
  bot.path = [];
  bot.pathIndex = 0;
  bot.repathAt = 0;
  bot.mode = mode;
}

function botAdvanceObjective(bot, dt, speed) {
  const point = bot.waypoints.length ? bot.waypoints[0] : bot.target;
  if (!point) return true;
  const arrived = botMoveToward(bot, point.x, point.z, dt, speed);
  if (!arrived) return false;
  if (bot.waypoints.length) {
    bot.waypoints.shift();
    bot.path = [];
    bot.pathIndex = 0;
    bot.repathAt = 0;
    return !bot.waypoints.length && !bot.target;
  }
  return true;
}

function botSetupPlan(bot) {
  return world.tactical[bot.role] || world.tactical.mid;
}

function botPlanAdvance(bot, advance = false) {
  const plan = botSetupPlan(bot);
  if (!plan || !plan.holds.length) return;
  if (advance) bot.holdIndex = (bot.holdIndex + 1) % plan.holds.length;
  const spot = plan.holds[bot.holdIndex];
  bot.state = 'advance';
  bot.postLook = spot.look || null;
  bot.nextMoveAt = 0;
  botSetObjective(bot, spot.x, spot.z, 'setup');
}

function botTakeHold(bot, spot) {
  bot.state = 'hold';
  bot.mode = 'setup';
  bot.target = null;
  bot.waypoints = [];
  bot.path = [];
  bot.postLook = spot && spot.look ? spot.look : null;
  bot.nextMoveAt = state.time + rand(8, 13);
}

function botUpdateHold(bot, dt) {
  bot.model.update(dt, 0);
  if (bot.postLook) {
    const base = Math.atan2(bot.postLook.x - bot.pos.x, bot.postLook.z - bot.pos.z);
    const scan = Math.sin(state.time * 0.55 + bot.index * 1.9) * 0.2;
    botTurnToYaw(bot, base + scan, dt, 2.2);
  }
  if (state.time >= bot.nextMoveAt) botPlanAdvance(bot, true);
}

function botSearchPoints(x, z) {
  const points = [{ x, z }];
  const nodes = world.nav.nodes
    .map((node) => ({ x: node.x, z: node.z, d: Math.hypot(node.x - x, node.z - z) }))
    .filter((node) => node.d > 2.5 && node.d < 13)
    .sort((a, b) => a.d - b.d);
  for (const node of nodes) {
    if (points.some((point) => Math.hypot(point.x - node.x, point.z - node.z) < 2.5)) continue;
    points.push({ x: node.x, z: node.z });
    if (points.length >= 3) break;
  }
  return points;
}

function botBeginSearch(bot, x, z) {
  const spots = botSearchPoints(x, z);
  bot.state = 'search';
  bot.mode = 'search';
  bot.searchSpots = spots;
  bot.searchIndex = 0;
  bot.searchPauseUntil = 0;
  bot.searchUntil = state.time + 7;
  bot.postLook = { x, z };
  botSetObjective(bot, spots[0].x, spots[0].z, 'search');
}

function botUpdateSearch(bot, dt, speed) {
  if (state.time > bot.searchUntil || !bot.searchSpots.length) {
    botPlanAdvance(bot);
    return;
  }
  if (state.time < bot.searchPauseUntil) {
    bot.model.update(dt, 0);
    if (bot.postLook) {
      const look = Math.atan2(bot.postLook.x - bot.pos.x, bot.postLook.z - bot.pos.z);
      botTurnToYaw(bot, look + Math.sin(state.time * 2.1) * 0.3, dt, 2.4);
    }
    return;
  }
  if (botAdvanceObjective(bot, dt, speed)) {
    bot.searchIndex++;
    if (bot.searchIndex >= bot.searchSpots.length) {
      botPlanAdvance(bot);
      return;
    }
    const next = bot.searchSpots[bot.searchIndex];
    botSetObjective(bot, next.x, next.z, 'search');
    bot.searchPauseUntil = state.time + rand(0.45, 0.9);
    if (bot.lastKnown) bot.postLook = { ...bot.lastKnown };
  }
}

function contactArea(x, z) {
  for (const site of world.sites) {
    if (Math.hypot(x - site.x, z - site.z) <= site.r + 5) return site.name;
  }
  if (x > 9) return 'A';
  if (x < -9) return 'B';
  return 'mid';
}

function assignHunt(bot, point) {
  if (!bot.alive) return;
  bot.state = 'push';
  bot.lastKnown = { x: point.x, z: point.z };
  bot.intelAt = state.time;
  botSetObjective(bot, point.x, point.z, 'hunt');
}

function assignFlank(bot, point, route) {
  if (!bot.alive) return;
  bot.state = 'push';
  bot.lastKnown = { x: point.x, z: point.z };
  bot.intelAt = state.time;
  botSetObjective(bot, point.x, point.z, 'flank', route);
}

function assignCutoff(bot, spot, point) {
  if (!bot.alive) return;
  bot.state = 'push';
  bot.lastKnown = { x: point.x, z: point.z };
  bot.intelAt = state.time;
  bot.postLook = spot.look || point;
  botSetObjective(bot, spot.x, spot.z, 'cutoff');
}

function registerTeamContact(x, z, source = null, { sound = false } = {}) {
  if (sound && state.time - botTeam.lastSeenAt < 2.5) return;
  botTeam.lastKnown = { x, z };
  botTeam.lastKnownAt = state.time;
  if (sound) {
    botTeam.active = true;
    if (bomb.state === 'planted') return;
  } else {
    botTeam.lastSeenAt = state.time;
    botTeam.active = true;
  }
  if (bomb.state === 'planted') return;
  if (state.time - botTeam.planAt < 3) return;
  botTeam.planAt = state.time;
  const area = contactArea(x, z);
  const plan = world.tactical[area] || world.tactical.mid;
  const responders = bots
    .filter((bot) => bot.alive && bot !== source
      && !(bot.role !== 'mid' && bot.state === 'advance' && bot.mode === 'setup')
      && !botIsAnchoredElsewhere(bot, area))
    .sort((a, b) => Math.hypot(a.pos.x - x, a.pos.z - z) - Math.hypot(b.pos.x - x, b.pos.z - z));
  if (responders[0]) assignHunt(responders[0], { x, z });
  if (responders[1]) assignFlank(responders[1], { x, z }, plan.flank);
  if (responders[2]) assignCutoff(responders[2], plan.cutoff, { x, z });
}

function botIsAnchoredElsewhere(bot, area) {
  if (bot.role === 'mid' || bot.mode !== 'setup' || bot.role === area) return false;
  const site = world.sites.find((entry) => entry.name === bot.role);
  return !!site && Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) <= 14;
}

function assignRetakeRoles() {
  if (bomb.state !== 'planted') return;
  const area = bomb.site ? bomb.site.name : 'A';
  const plan = world.tactical[area] || world.tactical.A;
  const alive = bots
    .filter((bot) => bot.alive)
    .sort((a, b) => Math.hypot(a.pos.x - bomb.x, a.pos.z - bomb.z) - Math.hypot(b.pos.x - bomb.x, b.pos.z - bomb.z));
  botTeam.retake = true;
  alive.forEach((bot, index) => {
    const defuser = index === 0;
    const guard = defuser ? null : plan.guards[(index - 1) % plan.guards.length];
    bot.retakeRole = defuser ? 'defuse' : 'guard';
    bot.retakeGuard = guard ? { x: guard.x, z: guard.z, look: guard.look } : null;
    bot.state = 'push';
    bot.mode = 'retake';
    bot.target = null;
    bot.waypoints = [];
    bot.path = [];
    bot.pathIndex = 0;
    bot.repathAt = 0;
    bot.nextMoveAt = state.time + 999;
    bot.lastKnown = { x: bomb.x, z: bomb.z };
    bot.intelAt = state.time;
  });
}

function updateBotRetake(bot, dt, diff) {
  if (!bot.retakeRole) assignRetakeRoles();
  if (!bot.retakeRole) {
    botPlanAdvance(bot);
    return;
  }
  const defusing = bot.retakeRole === 'defuse';
  const target = defusing ? { x: bomb.x, z: bomb.z } : bot.retakeGuard;
  if (!target) {
    botPlanAdvance(bot);
    return;
  }
  if (defusing && Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) <= 2.1) {
    bot.state = 'defuse';
    bot.mode = 'retake';
    bot.target = null;
    bot.waypoints = [];
    bot.postLook = null;
    botFace(bot, bomb.x, bomb.z);
    bot.model.update(dt, 0);
    return;
  }
  if (!defusing && bot.state === 'hold') {
    bot.model.update(dt, 0);
    const look = bot.retakeGuard && bot.retakeGuard.look;
    if (look) {
      const base = Math.atan2(look.x - bot.pos.x, look.z - bot.pos.z);
      botTurnToYaw(bot, base + Math.sin(state.time * 0.8 + bot.index) * 0.12, dt, 2.4);
    }
    return;
  }
  if (!bot.target || Math.hypot(bot.target.x - target.x, bot.target.z - target.z) > 0.2) {
    botSetObjective(bot, target.x, target.z, 'retake');
  }
  if (botAdvanceObjective(bot, dt, diff.speed * 1.05)) {
    if (defusing) {
      bot.state = 'defuse';
      bot.mode = 'retake';
      botFace(bot, bomb.x, bomb.z);
      bot.model.update(dt, 0);
    } else {
      bot.state = 'hold';
      bot.mode = 'retake';
      bot.target = null;
      bot.waypoints = [];
      bot.nextMoveAt = state.time + 999;
    }
  }
}

function updateBotCombat(bot, dt, diff, enemy) {
  if (!enemy) return;
  const dx = enemy.x - bot.pos.x;
  const dz = enemy.z - bot.pos.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.01) return;
  if (state.time >= bot.combatSwitchAt) {
    bot.combatDir = Math.random() < 0.5 ? -1 : 1;
    bot.combatSwitchAt = state.time + rand(0.55, 1.15);
  }
  const nx = dx / dist;
  const nz = dz / dist;
  let mx;
  let mz;
  if (dist < 4.5) {
    mx = -nx;
    mz = -nz;
  } else if (dist > 28) {
    mx = nx;
    mz = nz;
  } else {
    mx = -nz * bot.combatDir;
    mz = nx * bot.combatDir;
  }
  const speed = diff.speed * (dist < 4.5 ? 0.75 : 0.58);
  const step = speed * dt;
  const res = world.move(bot.pos, mx * step, mz * step, 0.36, 1.8);
  let moved = false;
  if (res.x !== bot.pos.x || res.z !== bot.pos.z) {
    bot.pos.x = res.x;
    bot.pos.z = res.z;
    moved = true;
  }
  if (res.blockedX && res.blockedZ) bot.combatDir *= -1;
  botFace(bot, enemy.x, enemy.z);
  bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
  bot.model.update(dt, moved ? speed : 0);
}

function botAnchorAtDistance(bot, x, z) {
  if (bot.mode !== 'setup' || bot.role === 'mid') return false;
  const site = world.sites.find((entry) => entry.name === bot.role);
  if (!site || Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) > 14) return false;
  return Math.hypot(x - site.x, z - site.z) > 16;
}

function botCanSeePoint(bot, x, z, eyeY) {
  if (state.phase !== 'live') return false;
  const dx = x - bot.pos.x;
  const dz = z - bot.pos.z;
  const dist = Math.hypot(dx, dz);
  if (dist > 52) return false;
  if (dist > 5.5) {
    const fx = Math.sin(bot.yaw);
    const fz = Math.cos(bot.yaw);
    const dot = (dx * fx + dz * fz) / dist;
    if (dot < 0.08) return false;
  }
  if (smokeBlocks(bot.pos.x, bot.pos.z, x, z)) return false;
  return world.canSee(bot.pos.x, bot.pos.z, x, z, 1.5, eyeY);
}

function findVisibleEnemy(bot) {
  const candidates = bot.team === 'T' ? bots : [player, ...tBots];
  let best = null;
  let bestDist = Infinity;
  for (const entity of candidates) {
    if (!entity || !entity.alive) continue;
    const isPlayer = entity === player;
    if (isPlayer && bomb.state === 'planted'
      && Math.hypot(player.pos.x - bomb.x, player.pos.z - bomb.z) > 18) continue;
    const x = isPlayer ? player.pos.x : entity.pos.x;
    const z = isPlayer ? player.pos.z : entity.pos.z;
    const eyeY = isPlayer ? (player.crouching ? 1.0 : 1.5) : 1.35;
    const dist = Math.hypot(x - bot.pos.x, z - bot.pos.z);
    if (dist >= bestDist) continue;
    if (!botCanSeePoint(bot, x, z, eyeY)) continue;
    bestDist = dist;
    best = {
      kind: isPlayer ? 'player' : 'bot',
      entity,
      x,
      z,
      team: isPlayer ? 'T' : entity.team
    };
  }
  return best;
}

function damageTarget(enemy, amount, headshot, source) {
  if (!enemy || !enemy.entity || !enemy.entity.alive) return;
  if (enemy.kind === 'player') {
    damagePlayer(amount, { name: source && source.name ? source.name : 'CT', lastHeadshot: headshot });
  } else if (enemy.team === 'T') {
    damageTBot(enemy.entity, amount, headshot, source);
  } else {
    damageBot(enemy.entity, amount, headshot, source);
  }
}

function botShoot(bot, diff, enemy = bot.enemy) {
  if (!enemy || !enemy.entity || !enemy.entity.alive || state.time < bot.reactionAt) return;
  const dist = Math.hypot(enemy.x - bot.pos.x, enemy.z - bot.pos.z);
  if (dist > 48) return;
  const from = new THREE.Vector3(bot.pos.x, 1.38, bot.pos.z);
  const targetY = enemy.kind === 'player'
    ? player.pos.y + (player.crouching ? 0.95 : 1.3)
    : enemy.entity.pos.y + 1.3;
  const to = new THREE.Vector3(enemy.x, targetY, enemy.z);
  const moving = enemy.kind === 'player' && Math.hypot(player.vel.x, player.vel.z) > 3;
  const holdingAngle = bot.team === 'T' && (bot.state === 'posthold' || bot.state === 'contest');
  const blinded = state.time < (bot.blindUntil || 0);
  const chance = clamp(0.95 - dist * 0.013 - diff.spread * 5.2 - (moving ? 0.1 : 0) + (holdingAngle ? 0.18 : 0) - (blinded ? 0.45 : 0), 0.12, 0.93);
  const hit = Math.random() < chance;
  const end = hit ? to : to.clone().add(new THREE.Vector3(rand(-1.6, 1.6), rand(-0.7, 1.3), rand(-1.6, 1.6)));
  spawnTracer(from, end, bot.team === 'T' ? 0xffc56a : 0xff8b6a);
  audio.shot('rifle');
  bot.spotUntil = state.time + 1.4;
  if (bot.team === 'T') {
    tNoise(bot.pos, 26);
    noise(bot.pos, 26);
  } else {
    noise(bot.pos, 26);
    tNoise(bot.pos, 26);
  }
  if (hit) {
    const headshot = Math.random() < (holdingAngle ? 0.11 : 0.07);
    bot.lastHeadshot = headshot;
    const source = { name: bot.name, x: bot.pos.x, z: bot.pos.z, lastHeadshot: headshot, team: bot.team };
    damageTarget(enemy, diff.damage * (headshot ? 1.9 : rand(0.85, 1.12)), headshot, source);
  } else if (enemy.kind === 'player') {
    state.hurt = clamp(state.hurt + 0.08, 0, 1);
  }
}

function botBurstFire(bot, diff, dt) {
  if (!bot.enemy || !bot.enemy.entity.alive || state.time < bot.reactionAt) return;
  bot.fireCd -= dt;
  if (bot.fireCd > 0) return;
  if (bot.burstLeft > 0) {
    botShoot(bot, diff, bot.enemy);
    bot.burstLeft--;
    bot.fireCd = 0.11;
    if (bot.burstLeft <= 0) bot.fireCd = diff.rest * rand(0.75, 1.35);
  } else {
    bot.burstLeft = diff.burst;
    bot.fireCd = 0.16;
  }
}

function updateBots(dt) {
  const diff = botDifficulty();
  for (const bot of bots) {
    if (!bot.alive) continue;
    bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
    bot.enemy = findVisibleEnemy(bot);
    bot.canSeeEnemy = !!bot.enemy;
    if (bot.enemy) {
      const enemy = bot.enemy;
      if (!bot.wasSeen) bot.reactionAt = state.time + diff.reaction * rand(0.85, 1.2);
      bot.lastSeenAt = state.time;
      bot.lastKnown = { x: enemy.x, z: enemy.z };
      bot.intelAt = state.time;
      bot.spotUntil = state.time + 1.1;
      registerTeamContact(enemy.x, enemy.z, bot);
      const keepTakingPost = bot.role !== 'mid' && bot.state === 'advance' && bot.mode === 'setup'
        && Math.hypot(enemy.x - bot.pos.x, enemy.z - bot.pos.z) > 26;
      if (!keepTakingPost) {
        bot.state = 'engage';
        botFace(bot, enemy.x, enemy.z);
      }
    } else if (bot.state === 'engage' && state.time - bot.lastSeenAt > 2.4) {
      bot.state = 'push';
      bot.path = [];
      bot.waypoints = [];
      if (bomb.state === 'planted' && bot.retakeRole) {
        bot.mode = 'retake';
      } else if (bot.lastKnown && botAnchorAtDistance(bot, bot.lastKnown.x, bot.lastKnown.z)) {
        botPlanAdvance(bot);
      } else if (bot.lastKnown) {
        botSetObjective(bot, bot.lastKnown.x, bot.lastKnown.z, 'hunt');
      } else {
        botPlanAdvance(bot);
      }
    }
    bot.wasSeen = bot.canSeeEnemy;

    if (bomb.state === 'planted' && state.phase === 'live' && bot.retakeRole) {
      const enemyDist = bot.enemy ? Math.hypot(bot.enemy.x - bot.pos.x, bot.enemy.z - bot.pos.z) : Infinity;
      if (!bot.enemy || enemyDist > 15) {
        updateBotRetake(bot, dt, diff);
        if (bot.enemy) botBurstFire(bot, diff, dt);
        continue;
      }
    }

    if (bot.state === 'engage') {
      if (bot.enemy && botAnchorAtDistance(bot, bot.enemy.x, bot.enemy.z)) {
        botFace(bot, bot.enemy.x, bot.enemy.z);
        bot.model.update(dt, 0);
      } else {
        updateBotCombat(bot, dt, diff, bot.enemy);
      }
      if (bot.enemy && state.time >= bot.reactionAt && bot.enemy.entity.alive) {
        bot.fireCd -= dt;
        if (bot.fireCd <= 0) {
          if (bot.burstLeft > 0) {
            botShoot(bot, diff, bot.enemy);
            bot.burstLeft--;
            bot.fireCd = 0.11;
            if (bot.burstLeft <= 0) bot.fireCd = diff.rest * rand(0.75, 1.35);
          } else {
            bot.burstLeft = diff.burst;
            bot.fireCd = 0.16;
          }
        }
      }
    } else if (bot.state === 'advance') {
      if (!bot.target) botPlanAdvance(bot);
      if (botAdvanceObjective(bot, dt, diff.speed * 0.92)) {
        botTakeHold(bot, botSetupPlan(bot).holds[bot.holdIndex]);
      }
    } else if (bot.state === 'hold') {
      botUpdateHold(bot, dt);
    } else if (bot.state === 'push') {
      if (!bot.target) {
        botPlanAdvance(bot);
        continue;
      }
      const speed = diff.speed * (bot.mode === 'flank' ? 1.06 : 1.03);
      if (botAdvanceObjective(bot, dt, speed)) {
        if (bot.mode === 'cutoff') {
          bot.state = 'hold';
          bot.target = null;
          bot.waypoints = [];
          bot.nextMoveAt = state.time + rand(5, 7);
        } else if (bot.lastKnown) {
          botBeginSearch(bot, bot.lastKnown.x, bot.lastKnown.z);
        } else {
          botPlanAdvance(bot);
        }
      }
    } else if (bot.state === 'search') {
      botUpdateSearch(bot, dt, diff.speed * 0.9);
    } else if (bot.state === 'defuse') {
      bot.model.update(dt, 0);
      botFace(bot, bomb.x, bomb.z);
      if (bomb.state !== 'planted' || Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) > 2.4) {
        if (bomb.state === 'planted' && bot.retakeRole) bot.state = 'push';
        else botPlanAdvance(bot);
      }
    } else {
      bot.model.update(dt, 0);
      botPlanAdvance(bot);
    }
  }

  // Keep bots from stacking, but respect walls.
  for (let i = 0; i < bots.length; i++) {
    if (!bots[i].alive) continue;
    for (let j = i + 1; j < bots.length; j++) {
      if (!bots[j].alive) continue;
      const a = bots[i].pos;
      const b = bots[j].pos;
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.001 && d < 0.8) {
        const push = (0.8 - d) * 0.5;
        const ar = world.move(a, -(dx / d) * push, -(dz / d) * push, 0.36, 1.8);
        const br = world.move(b, (dx / d) * push, (dz / d) * push, 0.36, 1.8);
        a.x = ar.x;
        a.z = ar.z;
        b.x = br.x;
        b.z = br.z;
        bots[i].model.group.position.set(a.x, 0, a.z);
        bots[j].model.group.position.set(b.x, 0, b.z);
      }
    }
  }

  if (botTeam.active && state.time - botTeam.lastKnownAt > 8) botTeam.active = false;
}

// ---------------------------------------------------------------- T-side bots
function tAliveBots() {
  return tBots.filter((bot) => bot.alive);
}

function tCarrier() {
  return tBots.find((bot) => bot.alive && bot.hasBomb) || null;
}

function tSiteClear(site) {
  if (!site) return false;
  return !bots.some((bot) => bot.alive
    && Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) < site.r + 7.5);
}

function tSite() {
  return world.sites.find((site) => site.name === (tBots[0] ? tBots[0].site : 'A')) || world.sites[0];
}

function tAssignPostPlant() {
  for (const bot of tAliveBots()) {
    if (!bot.post) bot.post = bot.plan.postHolds[bot.index % bot.plan.postHolds.length];
    bot.state = 'post';
    bot.mode = 'post';
    bot.target = null;
    bot.path = [];
    bot.pathIndex = 0;
    bot.repathAt = 0;
    bot.waypoints = [];
    bot.plantProgress = 0;
    bot.plantSite = null;
    bot.postLook = bot.post.look || { x: bomb.x, z: bomb.z };
  }
}

function tStartPlant(bot) {
  if (!bot || !bot.alive || !bot.hasBomb || bomb.state !== 'carried') return false;
  const site = tSite();
  if (!site) return false;
  bot.state = 'plant';
  bot.mode = 'plant';
  bot.plantSite = site;
  bot.plantProgress = 0;
  bot.plantPauseUntil = 0;
  bot.waypoints = [];
  botSetObjective(bot, site.x, site.z, 'plant');
  return true;
}

function tUpdatePlant(bot, dt, diff) {
  if (!bot.hasBomb || bomb.state !== 'carried') {
    bot.state = 'post';
    return;
  }
  const site = bot.plantSite || tSite();
  if (!site) return;
  if (Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) > 0.9) {
    if (!botAdvanceObjective(bot, dt, diff.speed * 0.95)) return;
  }
  bot.model.update(dt, 0);
  botFace(bot, site.x, site.z);
  bot.plantProgress += dt;
  if (bot.plantProgress >= PLANT_TIME) {
    bot.hasBomb = false;
    plantBomb(site, bot.pos.x, bot.pos.z);
  }
}

function tUpdateSetup(bot, dt, diff) {
  const stage = bot.stage;
  if (bot.state === 'advance') {
    if (!bot.target) botSetObjective(bot, stage.x, stage.z, 'setup');
    if (botAdvanceObjective(bot, dt, diff.speed * 0.96)) {
      bot.state = 'hold';
      bot.mode = 'setup';
      bot.target = null;
      bot.path = [];
      bot.pathIndex = 0;
      bot.waypoints = [];
      bot.postLook = stage.look || null;
      bot.nextMoveAt = tTeam.executeAt + (bot.role === 'lurk' ? rand(1.2, 2.4) : rand(0, 0.8));
    }
    return;
  }
  bot.model.update(dt, 0);
  if (bot.postLook) {
    const base = Math.atan2(bot.postLook.x - bot.pos.x, bot.postLook.z - bot.pos.z);
    botTurnToYaw(bot, base + Math.sin(state.time * 0.7 + bot.index * 2.1) * 0.16, dt, 2.1);
  }
  if (state.time >= Math.max(tTeam.executeAt, bot.nextMoveAt)) {
    bot.state = 'execute';
    const target = bot.role === 'lurk' ? bot.plan.lurkAttack : bot.plan.mainAttack;
    bot.postLook = target.look || null;
    botSetObjective(bot, target.x, target.z, 'execute');
  }
}

function tUpdateExecute(bot, dt, diff) {
  const site = tSite();
  const target = bot.role === 'lurk' ? bot.plan.lurkAttack : bot.role === 'entry'
    ? { x: site.x, z: site.z, look: { x: site.x, z: site.z } }
    : bot.plan.mainAttack;
  if (!bot.target || Math.hypot(bot.target.x - target.x, bot.target.z - target.z) > 0.4) {
    botSetObjective(bot, target.x, target.z, 'execute');
  }
  if (botAdvanceObjective(bot, dt, diff.speed * 1.04)) {
    bot.state = 'cover';
    bot.mode = 'cover';
    bot.target = null;
    bot.path = [];
    bot.pathIndex = 0;
    bot.waypoints = [];
    bot.postLook = target.look || { x: site.x, z: site.z };
    bot.coverPushAt = state.time + rand(6, 9) + (bot.role === 'lurk' ? 4 : 0);
  }
}

function tBeginSiteSearch(bot) {
  const site = tSite();
  const spots = botSearchPoints(site.x, site.z);
  bot.searchSpots = spots;
  bot.searchIndex = 0;
  bot.state = 'search';
  bot.mode = 'search';
  bot.searchPauseUntil = 0;
  bot.postLook = { x: site.x, z: site.z };
  botSetObjective(bot, spots[0].x, spots[0].z, 'search');
}

function tUpdateSiteSearch(bot, dt, diff) {
  if (state.time < bot.searchPauseUntil) {
    bot.model.update(dt, 0);
    if (bot.postLook) botFace(bot, bot.postLook.x, bot.postLook.z);
    return;
  }
  if (botAdvanceObjective(bot, dt, diff.speed * 0.98)) {
    bot.searchIndex++;
    if (bot.searchIndex >= bot.searchSpots.length) {
      bot.state = 'cover';
      bot.mode = 'cover';
      bot.target = null;
      bot.path = [];
      bot.waypoints = [];
      bot.coverPushAt = state.time + rand(5, 8);
      return;
    }
    const next = bot.searchSpots[bot.searchIndex];
    botSetObjective(bot, next.x, next.z, 'search');
    bot.searchPauseUntil = state.time + rand(0.35, 0.7);
  }
}

function tUpdateHunt(bot, dt, diff) {
  if (!bot.lastKnown) {
    bot.state = state.time >= tTeam.executeAt ? 'execute' : 'hold';
    bot.target = null;
    return;
  }
  if (!bot.target || Math.hypot(bot.target.x - bot.lastKnown.x, bot.target.z - bot.lastKnown.z) > 0.5) {
    botSetObjective(bot, bot.lastKnown.x, bot.lastKnown.z, 'hunt');
  }
  if (botAdvanceObjective(bot, dt, diff.speed * 1.03)) {
    bot.state = 'search';
    tBeginSiteSearch(bot);
  }
}

function tUpdateCover(bot, dt, diff) {
  const site = tSite();
  if (bot.hasBomb && bomb.state === 'carried' && Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) > site.r * 0.85) {
    bot.state = 'execute';
    botSetObjective(bot, site.x, site.z, 'execute');
    return;
  }
  bot.model.update(dt, 0);
  if (bot.postLook) {
    const look = bot.postLook;
    botTurnToYaw(bot, Math.atan2(look.x - bot.pos.x, look.z - bot.pos.z) + Math.sin(state.time * 0.6 + bot.index) * 0.2, dt, 2.2);
  }
  if (!tSiteClear(site) && state.time >= bot.coverPushAt) tBeginSiteSearch(bot);
}

function tUpdatePost(bot, dt, diff) {
  const site = tSite();
  if (bot.state === 'post') {
    if (!bot.post) bot.post = bot.plan.postHolds[bot.index % bot.plan.postHolds.length];
    if (!bot.target) botSetObjective(bot, bot.post.x, bot.post.z, 'post');
    if (botAdvanceObjective(bot, dt, diff.speed * 0.96)) {
      bot.state = 'posthold';
      bot.target = null;
      bot.path = [];
      bot.pathIndex = 0;
      bot.waypoints = [];
      bot.postLook = bot.post.look || { x: bomb.x, z: bomb.z };
      bot.postHoldAt = state.time;
    }
    return;
  }
  bot.model.update(dt, 0);
  const contact = state.time - tTeam.lastKnownAt < 6 ? tTeam.lastKnown : null;
  const look = contact || bot.postLook || { x: bomb.x, z: bomb.z };
  const scan = contact ? 0.08 : 0.2;
  botTurnToYaw(bot, Math.atan2(look.x - bot.pos.x, look.z - bot.pos.z) + Math.sin(state.time * 0.9 + bot.index * 1.7) * scan, dt, contact ? 4.2 : 2.0);
  if (bomb.defuse > 0.2) {
    const close = Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) < 8;
    if (close || bot.role === 'entry') {
      bot.state = 'contest';
      bot.contestUntil = state.time + 6;
      botSetObjective(bot, bomb.x, bomb.z, 'contest');
      return;
    }
  }
  if (!tSiteClear(site) && state.time - bot.postHoldAt > 14) tBeginSiteSearch(bot);
}

function tUpdateContest(bot, dt, diff) {
  if (Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) > 2.4) {
    botSetObjective(bot, bomb.x, bomb.z, 'contest');
    botAdvanceObjective(bot, dt, diff.speed * 1.04);
    return;
  }
  bot.model.update(dt, 0);
  botFace(bot, bomb.x, bomb.z);
  if (bomb.defuse <= 0 && state.time > bot.contestUntil) {
    bot.state = 'post';
    bot.target = null;
    bot.postLook = bot.post.look || { x: bomb.x, z: bomb.z };
  }
}

function tFire(bot, diff, dt) {
  if (!bot.enemy || !bot.enemy.entity.alive || state.time < bot.reactionAt) return;
  bot.fireCd -= dt;
  if (bot.fireCd > 0) return;
  if (bot.burstLeft > 0) {
    botShoot(bot, diff, bot.enemy);
    bot.burstLeft--;
    bot.fireCd = 0.11;
    if (bot.burstLeft <= 0) bot.fireCd = diff.rest * rand(0.75, 1.35);
  } else {
    bot.burstLeft = diff.burst;
    bot.fireCd = 0.16;
  }
}

function tUpdateEngage(bot, dt, diff) {
  if (!bot.enemy) {
    bot.model.update(dt, 0);
    return;
  }
  updateBotCombat(bot, dt, diff, bot.enemy);
  tFire(bot, diff, dt);
}

function updateTBots(dt) {
  if (state.phase !== 'live') return;
  const diff = botDifficulty();
  const site = tSite();
  for (const bot of tBots) {
    if (!bot.alive) continue;
    bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
    bot.enemy = findVisibleEnemy(bot);
    bot.canSeeEnemy = !!bot.enemy;
    if (bot.enemy) {
      const enemy = bot.enemy;
      if (!bot.wasSeen) bot.reactionAt = state.time + diff.reaction * rand(0.85, 1.2);
      bot.lastSeenAt = state.time;
      bot.lastKnown = { x: enemy.x, z: enemy.z };
      bot.intelAt = state.time;
      bot.spotUntil = state.time + 1.1;
      tTeam.lastKnown = { x: enemy.x, z: enemy.z };
      tTeam.lastKnownAt = state.time;
      const enemyDist = Math.hypot(enemy.x - bot.pos.x, enemy.z - bot.pos.z);
      const holdingPost = bot.state === 'post' || bot.state === 'posthold';
      if (bot.state === 'plant') {
        if (enemyDist < 12) {
          bot.plantProgress = 0;
          bot.state = 'engage';
          botFace(bot, enemy.x, enemy.z);
        }
      } else if (holdingPost) {
        if (enemyDist < 6.5) {
          bot.state = 'engage';
          botFace(bot, enemy.x, enemy.z);
        }
      } else if (bot.state === 'engage' || enemyDist < 9.5) {
        bot.state = 'engage';
        botFace(bot, enemy.x, enemy.z);
      }
    } else if (bot.state === 'engage' && state.time - bot.lastSeenAt > 2.3) {
      bot.path = [];
      bot.waypoints = [];
      if (bomb.state === 'planted') {
        bot.state = 'post';
        bot.target = null;
        bot.postLook = bot.post ? bot.post.look : { x: bomb.x, z: bomb.z };
      } else if (bot.lastKnown) {
        bot.state = 'hunt';
        botSetObjective(bot, bot.lastKnown.x, bot.lastKnown.z, 'hunt');
      } else if (state.time >= tTeam.executeAt) {
        bot.state = 'execute';
        bot.target = null;
      } else {
        bot.state = 'hold';
        bot.target = null;
      }
    }
    bot.wasSeen = bot.canSeeEnemy;

    if (bot.tradeAt > 0 && state.time >= bot.tradeAt && bomb.state !== 'planted'
      && (bot.state === 'cover' || bot.state === 'search')) {
      bot.tradeAt = 0;
      if (bot.tradeTarget) {
        bot.lastKnown = { ...bot.tradeTarget };
        bot.state = 'hunt';
        botSetObjective(bot, bot.tradeTarget.x, bot.tradeTarget.z, 'hunt');
      }
    }

    if (bomb.state === 'planted') {
      if (bot.state === 'engage') tUpdateEngage(bot, dt, diff);
      else if (bot.state === 'post' || bot.state === 'posthold') tUpdatePost(bot, dt, diff);
      else if (bot.state === 'contest') tUpdateContest(bot, dt, diff);
      else {
        bot.state = 'post';
        tUpdatePost(bot, dt, diff);
      }
      if (bot.enemy && bot.state !== 'engage') tFire(bot, diff, dt);
      continue;
    }

    if (bot.state === 'engage') {
      tUpdateEngage(bot, dt, diff);
      continue;
    }
    if (bot.state === 'plant') {
      tUpdatePlant(bot, dt, diff);
      continue;
    }
    if (bot.state === 'advance' || bot.state === 'hold' || bot.state === 'setup') {
      tUpdateSetup(bot, dt, diff);
    } else if (bot.state === 'execute') {
      tUpdateExecute(bot, dt, diff);
    } else if (bot.state === 'cover') {
      tUpdateCover(bot, dt, diff);
    } else if (bot.state === 'search') {
      tUpdateSiteSearch(bot, dt, diff);
    } else if (bot.state === 'hunt') {
      tUpdateHunt(bot, dt, diff);
    } else if (bot.state === 'post' || bot.state === 'posthold') {
      tUpdatePost(bot, dt, diff);
    } else {
      tUpdateSetup(bot, dt, diff);
    }

    if (bot.enemy && bot.state !== 'engage' && bot.state !== 'plant') tFire(bot, diff, dt);

    const carrier = tCarrier();
    if (carrier && carrier.state !== 'engage' && carrier.state !== 'plant' && carrier.hasBomb && bomb.state === 'carried'
      && tSiteClear(site) && Math.hypot(carrier.pos.x - site.x, carrier.pos.z - site.z) <= site.r + 1.4) {
      tStartPlant(carrier);
    }
  }

  for (let i = 0; i < tBots.length; i++) {
    if (!tBots[i].alive) continue;
    for (let j = i + 1; j < tBots.length; j++) {
      if (!tBots[j].alive) continue;
      const a = tBots[i].pos;
      const b = tBots[j].pos;
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.001 && d < 0.8) {
        const push = (0.8 - d) * 0.5;
        const ar = world.move(a, -(dx / d) * push, -(dz / d) * push, 0.36, 1.8);
        const br = world.move(b, (dx / d) * push, (dz / d) * push, 0.36, 1.8);
        a.x = ar.x; a.z = ar.z; b.x = br.x; b.z = br.z;
        tBots[i].model.group.position.set(a.x, 0, a.z);
        tBots[j].model.group.position.set(b.x, 0, b.z);
      }
    }
  }
  tTeam.active = state.time - tTeam.lastKnownAt < 8;
}

function tNoise(position, radius) {
  const approx = { x: position.x + rand(-2.2, 2.2), z: position.z + rand(-2.2, 2.2) };
  let heard = false;
  for (const bot of tBots) {
    if (!bot.alive) continue;
    const dist = Math.hypot(bot.pos.x - position.x, bot.pos.z - position.z);
    if (dist > radius) continue;
    heard = true;
    if (state.time - bot.noiseAt < 1.2) continue;
    bot.noiseAt = state.time;
    bot.lastKnown = { ...approx };
    bot.intelAt = state.time;
    if (bomb.state === 'planted') continue;
    if (dist < 24 && (bot.state === 'cover' || bot.state === 'search')) {
      bot.state = 'hunt';
      botSetObjective(bot, approx.x, approx.z, 'hunt');
    }
  }
  if (heard && bomb.state !== 'planted') {
    tTeam.lastKnown = approx;
    tTeam.lastKnownAt = state.time;
  }
}

function tScheduleTrade(deadBot, source) {
  if (!source || source.team !== 'CT' || bomb.state === 'planted') return;
  const point = { x: source.x, z: source.z };
  const allies = tAliveBots()
    .filter((bot) => bot.state !== 'plant' && Math.hypot(bot.pos.x - deadBot.pos.x, bot.pos.z - deadBot.pos.z) < 30)
    .sort((a, b) => Math.hypot(a.pos.x - deadBot.pos.x, a.pos.z - deadBot.pos.z) - Math.hypot(b.pos.x - deadBot.pos.x, b.pos.z - deadBot.pos.z))
    .slice(0, 2);
  allies.forEach((bot, index) => {
    bot.tradeAt = state.time + 0.55 + index * 0.3;
    bot.tradeTarget = point;
  });
}

function transferTBomb(bot) {
  if (!bot.hasBomb) return;
  bot.hasBomb = false;
  if (bomb.state !== 'carried') return;
  const next = tAliveBots()
    .sort((a, b) => Math.hypot(a.pos.x - bot.pos.x, a.pos.z - bot.pos.z) - Math.hypot(b.pos.x - bot.pos.x, b.pos.z - bot.pos.z))[0];
  if (next) next.hasBomb = true;
}

function damageBot(bot, amount, headshot, source) {
  if (!bot.alive) return;
  const sourceName = source && source.name ? source.name : 'YOU';
  const sourceX = source && typeof source.x === 'number' ? source.x : player.pos.x;
  const sourceZ = source && typeof source.z === 'number' ? source.z : player.pos.z;
  bot.hp -= amount;
  bot.lastKnown = { x: sourceX, z: sourceZ };
  bot.intelAt = state.time;
  bot.combatSwitchAt = 0;
  if (!bot.canSeeEnemy && (bot.state === 'hold' || bot.state === 'advance' || bot.state === 'search' || bot.state === 'defuse' || bot.state === 'push')) {
    bot.state = 'push';
    botSetObjective(bot, sourceX, sourceZ, 'hunt');
  }
  registerTeamContact(sourceX, sourceZ, bot, { sound: true });
  if (sourceName !== 'YOU') tNoise(bot.pos, 30);
  if (bot.hp <= 0) killBot(bot, headshot, source);
}

function killBot(bot, headshot, source) {
  if (!bot.alive) return;
  const byPlayer = !source || source.name === 'YOU';
  const attacker = source && source.name ? source.name : 'YOU';
  bot.alive = false;
  bot.hp = 0;
  bot.state = 'dead';
  bot.model.setDead();
  if (byPlayer) {
    state.kills++;
    if (headshot) state.headshots++;
    state.money += KILL_REWARD;
    updateAmmo();
  }
  audio.kill();
  addKillFeed({ attacker, victim: bot.name }, headshot, byPlayer);
  if (bomb.state === 'planted') {
    assignRetakeRoles();
  } else {
    registerTeamContact(bot.pos.x, bot.pos.z, null, { sound: true });
  }
  checkEliminations();
}

function damageTBot(bot, amount, headshot, source) {
  if (!bot.alive) return;
  bot.hp -= amount;
  const sourceX = source && typeof source.x === 'number' ? source.x : bot.pos.x;
  const sourceZ = source && typeof source.z === 'number' ? source.z : bot.pos.z;
  const hitDist = Math.hypot(sourceX - bot.pos.x, sourceZ - bot.pos.z);
  bot.lastKnown = { x: sourceX, z: sourceZ };
  bot.intelAt = state.time;
  bot.combatSwitchAt = 0;
  if (bot.state === 'plant' && hitDist < 12) bot.plantProgress = 0;
  if (bot.state !== 'engage' && bot.state !== 'post' && bot.state !== 'posthold' && bot.state !== 'contest' && hitDist < 8) {
    bot.state = 'hunt';
    botSetObjective(bot, sourceX, sourceZ, 'hunt');
  }
  tTeam.lastKnown = { x: sourceX, z: sourceZ };
  tTeam.lastKnownAt = state.time;
  tNoise({ x: sourceX, z: sourceZ }, 30);
  if (bot.hp <= 0) killTBot(bot, headshot, source);
}

function killTBot(bot, headshot, source) {
  if (!bot.alive) return;
  bot.alive = false;
  bot.hp = 0;
  bot.state = 'dead';
  bot.plantProgress = 0;
  bot.model.setDead();
  addKillFeed({ attacker: source && source.name ? source.name : 'CT', victim: bot.name }, headshot, false);
  if (source && source.team === 'CT') tScheduleTrade(bot, source);
  transferTBomb(bot);
  checkEliminations();
}

function checkEliminations() {
  if (state.phase !== 'live') return;
  if (bots.every((bot) => !bot.alive)) {
    endRound('T', 'Enemy team eliminated');
    return;
  }
  if (!player.alive && tBots.every((bot) => !bot.alive) && bomb.state !== 'planted') {
    endRound('CT', 'T team eliminated');
  }
}

function alertBotsToBomb() {
  botTeam.active = false;
  botTeam.retake = false;
  assignRetakeRoles();
}

function noise(position, radius) {
  // Gunfire is directional, not a wallhack: teammates investigate an area.
  const approx = { x: position.x + rand(-2.2, 2.2), z: position.z + rand(-2.2, 2.2) };
  let heard = false;
  for (const bot of bots) {
    if (!bot.alive) continue;
    const dist = Math.hypot(bot.pos.x - position.x, bot.pos.z - position.z);
    if (dist > radius) continue;
    heard = true;
    if (state.time - bot.noiseAt < 1.1) continue;
    bot.noiseAt = state.time;
    bot.lastKnown = { ...approx };
    bot.intelAt = state.time;
    if (bomb.state === 'planted') continue;
    if (dist < 16 && (bot.state === 'hold' || bot.state === 'advance' || bot.state === 'search')) {
      bot.state = 'push';
      botSetObjective(bot, approx.x, approx.z, 'hunt');
    }
  }
  if (!heard || bomb.state === 'planted') return;
  if (state.time - botTeam.noisePlanAt < 4) return;
  botTeam.noisePlanAt = state.time;
  registerTeamContact(approx.x, approx.z, null, { sound: true });
}

// ---------------------------------------------------------------- grenades
const GRENADE_ORDER = ['he', 'flash', 'smoke', 'molotov', 'decoy'];
const GRENADE_COLORS = { he: 0x5a6a3a, flash: 0xd8dde2, smoke: 0x8a968c, molotov: 0xb65a2a, decoy: 0xc49a3a };

function disposeUtilityGroup(group) {
  scene.remove(group);
  disposeTree(group);
}

function throwGrenade() {
  if (!player.alive || state.phase !== 'live' || state.paused) return;
  const type = GRENADE_ORDER.find((key) => player.grenades[key] > 0);
  if (!type) {
    toast('No grenades — buy one during the buy phase.');
    return;
  }
  player.grenades[type]--;
  const angles = aimAngles();
  const dir = forwardFrom(angles.yaw, clamp(angles.pitch + 0.12, -1.2, 1.2));
  const group = new THREE.Group();
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 8, 6),
    new THREE.MeshStandardMaterial({ color: GRENADE_COLORS[type], roughness: 0.55, metalness: 0.25 })
  ));
  group.position.copy(camera.position).addScaledVector(dir, 0.45);
  scene.add(group);
  utilityProjectiles.push({
    type,
    group,
    vel: dir.clone().multiplyScalar(17).add(new THREE.Vector3(0, 3.2, 0)),
    fuse: type === 'molotov' ? 2.2 : 1.7
  });
  audio.uiClick();
  updateUtilityHud();
  toast(`${GRENADES[type].name} thrown.`, 1100);
}

function flashScreen(opacity = 0.8, ms = 350) {
  flash.style.transition = 'none';
  flash.style.opacity = String(opacity);
  requestAnimationFrame(() => {
    flash.style.transition = `opacity ${ms}ms ease-out`;
    flash.style.opacity = '0';
  });
}

function spawnUtilityBurst(center, color, grow = 6, life = 0.4) {
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), mat);
  mesh.position.copy(center);
  scene.add(mesh);
  utilityBursts.push({ mesh, mat, life, max: life, grow });
}

function spawnSmokeCloud(center) {
  const group = new THREE.Group();
  const ground = world.groundAt(center.x, center.z, center.y + 2);
  group.position.set(center.x, Math.max(ground, center.y - 0.2) + 0.9, center.z);
  const mat = new THREE.MeshBasicMaterial({ color: 0xc3c9c2, transparent: true, opacity: 0.42, depthWrite: false });
  for (let i = 0; i < 8; i++) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(rand(0.65, 1.05), 1), mat);
    puff.position.set(rand(-1.1, 1.1), rand(-0.3, 1.1), rand(-1.1, 1.1));
    group.add(puff);
  }
  scene.add(group);
  smokeClouds.push({ group, x: group.position.x, z: group.position.z, r: 2.7, until: state.time + 12 });
}

function smokeBlocks(x1, z1, x2, z2) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len2 = dx * dx + dz * dz;
  for (const cloud of smokeClouds) {
    if (state.time > cloud.until) continue;
    const t = len2 ? clamp(((cloud.x - x1) * dx + (cloud.z - z1) * dz) / len2, 0, 1) : 0;
    const px = x1 + dx * t;
    const pz = z1 + dz * t;
    if (Math.hypot(px - cloud.x, pz - cloud.z) < cloud.r) return true;
  }
  return false;
}

function spawnFireZone(center) {
  const group = new THREE.Group();
  const ground = world.groundAt(center.x, center.z, center.y + 2);
  group.position.set(center.x, ground + 0.02, center.z);
  for (let i = 0; i < 9; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: i % 2 ? 0xff8a1f : 0xffc45c,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(rand(0.18, 0.34), rand(0.7, 1.5), 5), mat);
    flame.position.set(rand(-2.3, 2.3), 0.55, rand(-2.3, 2.3));
    group.add(flame);
  }
  scene.add(group);
  fireZones.push({ group, x: group.position.x, z: group.position.z, r: 3.1, until: state.time + 7, tick: 0 });
}

function spawnDecoy(center) {
  const group = new THREE.Group();
  const ground = world.groundAt(center.x, center.z, center.y + 2);
  group.position.set(center.x, ground + 0.12, center.z);
  group.add(new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.2, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x6b5a32, roughness: 0.8 })
  ));
  scene.add(group);
  decoys.push({ group, x: group.position.x, z: group.position.z, until: state.time + 8, next: 0.2 });
}

function detonateGrenade(item) {
  const center = item.group.position.clone();
  disposeUtilityGroup(item.group);
  if (item.type === 'he') {
    spawnUtilityBurst(center, 0xff9a3c, 7, 0.38);
    audio.explode();
    state.shake = Math.max(state.shake, 0.7);
    flashScreen(0.4, 220);
    for (const bot of bots) {
      if (!bot.alive) continue;
      const dist = Math.hypot(bot.pos.x - center.x, bot.pos.z - center.z);
      if (dist > 8) continue;
      if (!world.canSee(center.x, center.z, bot.pos.x, bot.pos.z, 1.2, 1.4)) continue;
      damageBot(bot, 70 * (1 - dist / 8), false, { name: 'YOU', x: player.pos.x, z: player.pos.z, team: 'T' });
    }
    const playerDist = Math.hypot(player.pos.x - center.x, player.pos.z - center.z);
    if (playerDist < 6.5) damagePlayer(52 * (1 - playerDist / 6.5), { name: 'HE GRENADE', lastHeadshot: false });
  } else if (item.type === 'flash') {
    spawnUtilityBurst(center, 0xffffff, 5, 0.3);
    for (const bot of bots) {
      if (!bot.alive) continue;
      if (Math.hypot(bot.pos.x - center.x, bot.pos.z - center.z) > 14) continue;
      if (!world.canSee(center.x, center.z, bot.pos.x, bot.pos.z, 1.2, 1.5)) continue;
      bot.blindUntil = state.time + 3.2;
      bot.reactionAt = Math.max(bot.reactionAt, state.time + 0.55);
    }
    if (Math.hypot(player.pos.x - center.x, player.pos.z - center.z) < 12) flashScreen(0.9, 650);
    audio.beep(true);
  } else if (item.type === 'smoke') {
    spawnSmokeCloud(center);
    audio.defuseTick();
  } else if (item.type === 'molotov') {
    spawnFireZone(center);
    audio.explode();
    state.shake = Math.max(state.shake, 0.35);
  } else if (item.type === 'decoy') {
    spawnDecoy(center);
    audio.beep(false);
  }
}

function updateUtility(dt) {
  for (let i = utilityProjectiles.length - 1; i >= 0; i--) {
    const item = utilityProjectiles[i];
    item.fuse -= dt;
    item.vel.y -= 17.5 * dt;
    const res = world.move(item.group.position, item.vel.x * dt, item.vel.z * dt, 0.09, 0.2);
    item.group.position.x = res.x;
    item.group.position.z = res.z;
    if (res.blockedX) item.vel.x *= -0.35;
    if (res.blockedZ) item.vel.z *= -0.35;
    let y = item.group.position.y + item.vel.y * dt;
    const ground = world.groundAt(item.group.position.x, item.group.position.z, y + 1.2);
    let onGround = false;
    if (y <= ground + 0.09) {
      y = ground + 0.09;
      onGround = true;
      item.vel.y = item.vel.y < -0.6 ? item.vel.y * -0.38 : 0;
      item.vel.x *= 0.68;
      item.vel.z *= 0.68;
    }
    item.group.position.y = y;
    item.group.rotation.x += dt * 5;
    item.group.rotation.z += dt * 3.5;
    if (item.fuse <= 0 || (item.type === 'molotov' && onGround && Math.abs(item.vel.y) < 0.1)) {
      detonateGrenade(item);
      utilityProjectiles.splice(i, 1);
    }
  }

  for (let i = utilityBursts.length - 1; i >= 0; i--) {
    const burst = utilityBursts[i];
    burst.life -= dt;
    const t = 1 - Math.max(0, burst.life) / burst.max;
    burst.mesh.scale.setScalar(0.6 + t * burst.grow);
    burst.mat.opacity = Math.max(0, 0.85 * (1 - t));
    if (burst.life <= 0) {
      disposeUtilityGroup(burst.mesh);
      utilityBursts.splice(i, 1);
    }
  }

  for (let i = smokeClouds.length - 1; i >= 0; i--) {
    const cloud = smokeClouds[i];
    cloud.group.rotation.y += dt * 0.08;
    if (state.time > cloud.until) {
      disposeUtilityGroup(cloud.group);
      smokeClouds.splice(i, 1);
    }
  }

  for (let i = fireZones.length - 1; i >= 0; i--) {
    const zone = fireZones[i];
    zone.group.children.forEach((flame, index) => {
      flame.scale.y = 0.8 + Math.sin(state.time * 9 + index) * 0.25;
    });
    zone.tick -= dt;
    if (zone.tick <= 0) {
      zone.tick = 0.25;
      for (const bot of bots) {
        if (!bot.alive) continue;
        if (Math.hypot(bot.pos.x - zone.x, bot.pos.z - zone.z) > zone.r) continue;
        damageBot(bot, 4, false, { name: 'YOU', x: player.pos.x, z: player.pos.z, team: 'T' });
      }
      if (player.alive && Math.hypot(player.pos.x - zone.x, player.pos.z - zone.z) < zone.r * 0.85) {
        damagePlayer(4, { name: 'FIRE', lastHeadshot: false });
      }
    }
    if (state.time > zone.until) {
      disposeUtilityGroup(zone.group);
      fireZones.splice(i, 1);
    }
  }

  for (let i = decoys.length - 1; i >= 0; i--) {
    const decoy = decoys[i];
    decoy.next -= dt;
    if (decoy.next <= 0) {
      decoy.next = rand(0.55, 0.9);
      audio.shot('pistol');
      noise({ x: decoy.x, z: decoy.z }, 36);
    }
    if (state.time > decoy.until) {
      disposeUtilityGroup(decoy.group);
      decoys.splice(i, 1);
    }
  }
}

function clearUtility() {
  for (const item of utilityProjectiles) disposeUtilityGroup(item.group);
  utilityProjectiles.length = 0;
  for (const burst of utilityBursts) disposeUtilityGroup(burst.mesh);
  utilityBursts.length = 0;
  for (const cloud of smokeClouds) disposeUtilityGroup(cloud.group);
  smokeClouds.length = 0;
  for (const zone of fireZones) disposeUtilityGroup(zone.group);
  fireZones.length = 0;
  for (const decoy of decoys) disposeUtilityGroup(decoy.group);
  decoys.length = 0;
}

// ---------------------------------------------------------------- match flow
function pickRoundStrategies() {
  const last = state.lastRoundWinner === 'T' ? 1 : state.lastRoundWinner === 'CT' ? -1 : 0;
  const seed = state.round - 1 + last + (state.botAdapt > 0 ? 1 : 0);
  let tIndex = ((seed % T_STRATEGIES.length) + T_STRATEGIES.length) % T_STRATEGIES.length;
  let ctIndex = ((seed + 2) % CT_STRATEGIES.length + CT_STRATEGIES.length) % CT_STRATEGIES.length;
  if (T_STRATEGIES[tIndex].id === state.tStrategy) tIndex = (tIndex + 1) % T_STRATEGIES.length;
  if (CT_STRATEGIES[ctIndex].id === state.ctStrategy) ctIndex = (ctIndex + 1) % CT_STRATEGIES.length;
  state.tStrategy = T_STRATEGIES[tIndex].id;
  state.ctStrategy = CT_STRATEGIES[ctIndex].id;
}

function clearBombModel() {
  if (bomb.model) {
    scene.remove(bomb.model.group);
    bomb.model = null;
  }
}

function startMatch(difficulty) {
  state.started = true;
  state.practice = false;
  state.scoped = false;
  camera.fov = 74;
  camera.updateProjectionMatrix();
  document.body.classList.remove('range-mode', 'range-scoped');
  if (ui.rangeHud) ui.rangeHud.hidden = true;
  if (ui.scopeOverlay) ui.scopeOverlay.hidden = true;
  state.difficulty = DIFFICULTY[difficulty] ? difficulty : 'casual';
  state.botAdapt = clamp(Math.round((ranked.elo - 1000) / 300), -2, 2);
  state.lastRoundWinner = null;
  state.tStrategy = 'split';
  state.ctStrategy = 'split';
  state.scoreT = 0;
  state.scoreCT = 0;
  state.round = 1;
  state.money = START_MONEY;
  state.kills = 0;
  state.deaths = 0;
  state.headshots = 0;
  state.shots = 0;
  state.hits = 0;
  state.matchPending = false;
  state.matchSettled = false;
  state.lastEloDelta = 0;
  state.paused = false;
  state.spectating = false;
  player.primary = null;
  player.secondary = 'pistol';
  player.weapon = 'pistol';
  player.helmet = false;
  player.armor = 0;
  resetAmmo();
  fillWeapon('pistol');
  clearGrenadeInventory();
  clearUtility();
  updateUtilityHud();
  settingsOpen = false;
  settingsOrigin = null;
  bindCapture = null;
  ui.settingsScreen.hidden = true;
  ui.loadingScreen && (ui.loadingScreen.hidden = true);
  ui.startScreen.hidden = true;
  ui.pauseMenu.hidden = true;
  ui.matchOver.hidden = true;
  ui.deathScreen.hidden = true;
  ui.hud.hidden = false;
  ui.buyMenu.hidden = true;
  updateRankUi();
  startBuyPhase();
}

function startBuyPhase() {
  pickRoundStrategies();
  state.phase = 'buy';
  state.buyTimer = BUY_TIME;
  state.timer = BUY_TIME;
  state.paused = false;
  state.spectating = false;
  state.roundWinner = null;
  player.alive = true;
  player.health = 100;
  player.pos.set(world.spawn.x, 0, world.spawn.z);
  player.vel.set(0, 0, 0);
  player.yaw = 0;
  player.pitch = 0;
  player.recoilPitch = 0;
  player.recoilYaw = 0;
  player.eye = PLAYER.eye;
  player.onGround = true;
  player.reloading = 0;
  player.switching = 0;
  player.fireCooldown = 0;
  player.firing = false;
  player.weapon = player.primary || player.secondary;
  fillWeapon(player.primary);
  fillWeapon(player.secondary);
  setScoped(false);
  clearUtility();
  clearKeys();
  firingHeld = false;

  clearBombModel();
  bomb = { state: 'carried', x: 0, z: 0, timer: 0, site: null, plant: 0, defuse: 0, defuseBot: null };
  state.bombBeep = 0.8;
  state.defuseTick = 0;
  ui.bombBanner.hidden = true;
  ui.plantPrompt.hidden = true;
  ui.defusePrompt.hidden = true;
  ui.plantBar.style.width = '0%';
  ui.defuseBar.style.width = '0%';
  ui.deathScreen.hidden = true;
  ui.roundBanner.hidden = true;
  ui.matchOver.hidden = true;
  ui.buyMenu.hidden = false;
  ui.lockHint.hidden = true;
  ui.objective.textContent = `Buy gear · T ${strategyLabel(state.tStrategy)} / CT ${strategyLabel(state.ctStrategy)}`;
  ui.roundLabel.textContent = `ROUND ${state.round}`;
  ui.bombTimer.textContent = BOMB_TIME.toFixed(1);

  spawnBots();
  updateBuyUI();
  updateAmmo();
  updateVitals();
  updateHud(true);
  updateViewmodelWeapon();
  setCameraForMenu();
  updateLockHint();
}

function deploy() {
  if (state.phase !== 'buy') return;
  state.phase = 'live';
  state.timer = ROUND_TIME;
  tTeam.executeAt = state.time + (state.tStrategy === 'rush' ? rand(3.5, 5.2) : rand(8, 11));
  ui.buyMenu.hidden = true;
  ui.objective.textContent = 'Plant the bomb at A or B before the clock runs out';
  audio.roundStart();
  requestLock();
  updateLockHint();
  toast('Round live — take the site and plant the bomb.', 2600);
}

function equipWeapon(id) {
  player.weapon = id;
  player.reloading = 0;
  player.switching = 0.1;
  player.fireCooldown = 0.1;
  firingHeld = false;
  setScoped(false);
}

function finishBuy() {
  audio.buy();
  updateBuyUI();
  updateAmmo();
  updateVitals();
  updateViewmodelWeapon();
  updateUtilityHud();
  updateHud();
}

function buy(item) {
  if (state.phase !== 'buy') { toast('Buying is only available between rounds.'); return false; }
  const weapon = WEAPONS[item];
  if (weapon) {
    if (player[weapon.slot] === item) { toast(`${weapon.name} already equipped.`); return false; }
    if (state.money < weapon.price) { toast(`Not enough credits for the ${weapon.name}.`); return false; }
    state.money -= weapon.price;
    player[weapon.slot] = item;
    fillWeapon(item);
    equipWeapon(item);
    toast(`${weapon.name} acquired.`);
    finishBuy();
    return true;
  }
  if (GRENADES[item]) {
    const def = GRENADES[item];
    if (player.grenades[item] > 0) { toast(`You already carry a ${def.name}.`); return false; }
    if (totalGrenades() >= MAX_GRENADES) { toast('All 4 grenade slots are full.'); return false; }
    if (state.money < def.price) { toast(`Not enough credits for the ${def.name}.`); return false; }
    state.money -= def.price;
    player.grenades[item] = 1;
    toast(`${def.name} acquired.`);
    finishBuy();
    return true;
  }
  if (item === 'armor') {
    if (player.armor >= 100) { toast('Kevlar already at full condition.'); return false; }
    if (state.money < ARMOR_PRICE) { toast('Not enough credits for kevlar.'); return false; }
    state.money -= ARMOR_PRICE;
    player.armor = 100;
    toast('Kevlar equipped.');
  } else if (item === 'helmet') {
    if (player.helmet) { toast('Helmet already equipped.'); return false; }
    const price = player.armor >= 100 ? HELMET_UPGRADE : HELMET_PRICE;
    if (state.money < price) { toast('Not enough credits for the helmet.'); return false; }
    state.money -= price;
    player.armor = 100;
    player.helmet = true;
    toast('Kevlar and helmet equipped.');
  } else if (item === 'ammo') {
    const equipped = [player.primary, player.secondary].filter(Boolean);
    if (equipped.every((id) => player.reserve[id] >= WEAPONS[id].reserveMax)) {
      toast('Reserves are already full.');
      return false;
    }
    if (state.money < AMMO_PRICE) { toast('Not enough credits for ammo.'); return false; }
    state.money -= AMMO_PRICE;
    for (const id of equipped) player.reserve[id] = WEAPONS[id].reserveMax;
    toast('Ammo reserves refilled.');
  } else {
    return false;
  }
  finishBuy();
  return true;
}

function endRound(winner, reason) {
  if (state.phase !== 'live') return;
  state.phase = 'roundover';
  state.roundWinner = winner;
  state.phaseTimer = 5.2;
  state.spectating = false;
  firingHeld = false;
  ui.deathScreen.hidden = true;
  ui.plantPrompt.hidden = true;
  ui.defusePrompt.hidden = true;
  ui.bombBanner.hidden = true;
  document.exitPointerLock?.();
  if (winner === 'T') {
    state.scoreT++;
    state.money += WIN_REWARD;
  } else {
    state.scoreCT++;
    state.money += LOSS_REWARD;
  }
  state.lastRoundWinner = winner;
  const adaptBefore = state.botAdapt || 0;
  state.botAdapt = clamp(adaptBefore + (winner === 'T' ? 1 : -1), -2, 3);
  if (ui.roundRankNote) {
    const level = state.botAdapt > 0 ? `+${state.botAdapt}` : String(state.botAdapt);
    const atLimit = winner === 'T' ? state.botAdapt === 3 && adaptBefore === 3 : state.botAdapt === -2 && adaptBefore === -2;
    if (atLimit) {
      ui.roundRankNote.textContent = `BOTS AT ${winner === 'T' ? 'MAX' : 'MIN'} LEVEL ${level} · STRATEGY STILL SHIFTS`;
    } else {
      ui.roundRankNote.textContent = `BOTS ${winner === 'T' ? 'ADAPTING UP' : 'EASING DOWN'} · LEVEL ${level} · NEXT ROUND STRATEGY SHIFTS`;
    }
  }
  if (winner === 'T') audio.roundWin(); else audio.roundLose();
  ui.roundResultTitle.textContent = winner === 'T' ? 'ROUND WON' : 'ROUND LOST';
  ui.roundResultSub.textContent = reason;
  ui.roundScore.textContent = `T ${state.scoreT} — ${state.scoreCT} CT`;
  ui.roundBanner.classList.toggle('win', winner === 'T');
  ui.roundBanner.classList.toggle('lose', winner !== 'T');
  ui.roundBanner.hidden = false;
  state.matchPending = state.scoreT >= WIN_SCORE || state.scoreCT >= WIN_SCORE;
  updateHud(true);
}

function nextRound() {
  state.round++;
  startBuyPhase();
}

function matchInProgress() {
  return !!(state.started && !state.practice &&
    (state.phase === 'buy' || state.phase === 'live' || state.phase === 'roundover'));
}

function activeRankedMatch() {
  return matchInProgress() && !state.matchSettled;
}

function rankedMatchResult() {
  const completed = state.matchPending || state.scoreT >= WIN_SCORE || state.scoreCT >= WIN_SCORE;
  return { completed, won: completed && state.scoreT > state.scoreCT };
}

function forfeitRankedMatch(reason) {
  if (!activeRankedMatch()) return 0;
  const message = `${reason} will count this ranked match as a loss. Continue?`;
  if (typeof window.confirm === 'function' && !window.confirm(message)) return null;
  const { completed, won } = rankedMatchResult();
  return settleRankedMatch(won, !completed);
}

function settleRankedOnExit() {
  if (!activeRankedMatch()) return;
  const { completed, won } = rankedMatchResult();
  settleRankedMatch(won, !completed);
}

// A bfcache restore brings back a frozen round whose exit was already charged as a
// loss, so it could never settle again. Start from a clean menu instead.
function handleRankedPageShow(event) {
  if (event.persisted && state.matchSettled && matchInProgress()) location.reload();
}

// A settlement in another tab must not be overwritten by this tab's stale copy.
function syncRankedFromStorage(event) {
  if (event.key && event.key !== RANKED_KEY) return;
  ranked = loadRanked();
  updateRankUi();
}

function settleRankedMatch(won, forfeit = false) {
  if (state.matchSettled) return 0;
  state.matchSettled = true;
  // Fold the return into the latest stored profile so tabs settle on top of each other.
  ranked = loadRanked();
  const before = ranked.elo;
  const opponent = before + (DIFFICULTY_ELO[state.difficulty] || 0) + state.botAdapt * 20;
  const expected = 1 / (1 + Math.pow(10, (opponent - before) / 400));
  const margin = forfeit ? -8 : clamp((state.scoreT - state.scoreCT) * 2, -8, 8);
  const delta = clamp(Math.round(32 * ((won ? 1 : 0) - expected) + margin), -40, 40);
  ranked.elo = Math.max(100, before + delta);
  ranked.matches += 1;
  if (won) ranked.wins += 1; else ranked.losses += 1;
  ranked.streak = won ? Math.max(1, ranked.streak + 1) : Math.min(-1, ranked.streak - 1);
  state.lastEloDelta = ranked.elo - before;
  saveRanked();
  updateRankUi();
  return state.lastEloDelta;
}

function endMatch() {
  state.phase = 'matchover';
  document.exitPointerLock?.();
  const won = state.scoreT > state.scoreCT;
  const delta = settleRankedMatch(won);
  const accuracy = state.shots > 0 ? Math.round((state.hits / state.shots) * 100) : 0;
  const rank = rankFor(ranked.elo);
  ui.matchTitle.textContent = won ? 'Victory' : 'Defeat';
  ui.matchScore.textContent = `T ${state.scoreT} — ${state.scoreCT} CT`;
  ui.matchStats.textContent = `Kills ${state.kills} · Headshots ${state.headshots} · Accuracy ${accuracy}% · Rounds ${state.round} · ${ranked.wins}W ${ranked.losses}L`;
  if (ui.matchRank) {
    ui.matchRank.textContent = `${delta >= 0 ? '+' : ''}${delta} ELO · ${rank.name} · ${Math.round(ranked.elo)} ELO`;
    ui.matchRank.classList.toggle('win', delta >= 0);
    ui.matchRank.classList.toggle('loss', delta < 0);
  }
  ui.matchOver.hidden = false;
  ui.roundBanner.hidden = true;
  ui.hud.hidden = true;
  ui.deathScreen.hidden = true;
}

function updateRound(dt) {
  if (state.phase === 'buy') {
    state.buyTimer -= dt;
    state.timer = state.buyTimer;
    if (state.buyTimer <= 0) deploy();
  } else if (state.phase === 'live') {
    state.timer = Math.max(0, state.timer - dt);
    if (state.timer <= 0 && bomb.state !== 'planted') endRound('CT', 'Time expired');
    updateBomb(dt);
    checkEliminations();
  } else if (state.phase === 'roundover') {
    state.phaseTimer -= dt;
    if (state.phaseTimer <= 0) {
      ui.roundBanner.hidden = true;
      if (state.matchPending) endMatch();
      else nextRound();
    }
  }
}

// ---------------------------------------------------------------- bomb
function updateBomb(dt) {
  if (state.phase !== 'live') return;
  if (bomb.state === 'carried') {
    const site = nearSite();
    const show = !!site && player.alive;
    ui.plantPrompt.hidden = !show;
    if (!show && bomb.plant > 0) {
      bomb.plant = Math.max(0, bomb.plant - dt * 1.6);
      ui.plantBar.style.width = `${(bomb.plant / PLANT_TIME) * 100}%`;
    }
  } else if (bomb.state === 'planted') {
    bomb.timer = Math.max(0, bomb.timer - dt);
    ui.bombBanner.hidden = false;
    ui.bombTimer.textContent = Math.max(0, bomb.timer).toFixed(1);
    ui.plantPrompt.hidden = true;
    state.bombBeep -= dt;
    if (state.bombBeep <= 0) {
      audio.beep(bomb.timer < 10);
      state.bombBeep = bomb.timer < 10 ? 0.26 : clamp(bomb.timer / 45, 0.28, 0.9);
    }
    if (bomb.model) {
      bomb.model.led.visible = Math.sin(state.time * (bomb.timer < 10 ? 18 : 6)) > 0;
    }
    if (bomb.timer <= 0) {
      explodeBomb();
      return;
    }
    let defuser = null;
    let best = 2.2;
    for (const bot of bots) {
      if (!bot.alive || bot.canSeeEnemy) continue;
      const d = Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z);
      if (d < best) { best = d; defuser = bot; }
    }
    bomb.defuseBot = defuser;
    const defusing = !!defuser;
    ui.defusePrompt.hidden = !defusing;
    if (!defusing && bomb.defuse > 0) {
      bomb.defuse = Math.max(0, bomb.defuse - dt * 4);
      ui.defuseBar.style.width = `${(bomb.defuse / DEFUSE_TIME) * 100}%`;
    }
    if (defusing) {
      bomb.defuse = Math.min(DEFUSE_TIME, bomb.defuse + dt);
      ui.defuseBar.style.width = `${(bomb.defuse / DEFUSE_TIME) * 100}%`;
      state.defuseTick -= dt;
      if (state.defuseTick <= 0) {
        audio.defuseTick();
        state.defuseTick = 0.55;
      }
      if (bomb.defuse >= DEFUSE_TIME) {
        defuseBomb();
        return;
      }
    }
    ui.objective.textContent = defusing
      ? `Defuse in progress at ${bomb.site ? bomb.site.name : 'the site'} — stop it!`
      : `Bomb ticking at ${bomb.site ? bomb.site.name : 'the site'} — defend it`;
  }
}

function explodeBomb() {
  if (bomb.state === 'exploded') return;
  bomb.state = 'exploded';
  audio.explode();
  state.shake = 1.6;
  flash.style.transition = 'none';
  flash.style.opacity = '0.92';
  requestAnimationFrame(() => {
    flash.style.transition = 'opacity .8s';
    flash.style.opacity = '0';
  });
  if (bomb.model) bomb.model.group.visible = false;
  if (player.alive) {
    player.alive = false;
    player.health = 0;
    dropPrimary();
    player.armor = 0;
    player.helmet = false;
    clearGrenadeInventory();
    updateUtilityHud();
    setScoped(false);
    updateVitals();
  }
  for (const bot of tBots) {
    if (!bot.alive) continue;
    bot.alive = false;
    bot.hp = 0;
    bot.state = 'dead';
    bot.plantProgress = 0;
    bot.model.setDead();
  }
  endRound('T', 'Bomb detonated');
}

function defuseBomb() {
  if (bomb.state !== 'planted') return;
  bomb.state = 'defused';
  audio.defused();
  ui.defusePrompt.hidden = true;
  if (bomb.model) bomb.model.led.visible = false;
  endRound('CT', 'Bomb defused');
}
// ---------------------------------------------------------------- HUD
function updateVitals() {
  ui.health.textContent = String(Math.max(0, Math.round(player.health)));
  ui.armor.textContent = String(Math.max(0, Math.round(player.armor)));
  if (ui.helmetBadge) ui.helmetBadge.hidden = !player.helmet;
  ui.firstVital?.classList.toggle('low', player.alive && player.health <= 30);
  ui.damage.classList.toggle('low', player.alive && player.health <= 30);
}

function updateAmmo() {
  const weapon = WEAPONS[player.weapon];
  ui.ammo.textContent = String(player.mag[player.weapon]);
  ui.reserve.textContent = String(player.reserve[player.weapon]);
  ui.weaponName.textContent = weapon.displayName || weapon.name;
  ui.ammoBox.classList.toggle('low', player.mag[player.weapon] === 0);
  ui.ammoBox.classList.toggle('reloading', player.reloading > 0);
}

function updateViewmodelWeapon() {
  const model = WEAPONS[player.weapon]?.model;
  for (const [key, vm] of Object.entries(viewmodels)) vm.group.visible = key === model;
}

const BUY_CATEGORIES = ['Pistols', 'SMGs', 'Rifles', 'Heavy', 'Gear', 'Grenades'];
let activeBuyCategory = 'Rifles';

function buyMenuEntries() {
  const entries = Object.entries(WEAPONS).map(([id, def]) => ({
    id,
    name: def.name,
    price: def.price,
    category: def.category,
    sub: `${def.slot === 'primary' ? 'Primary' : 'Sidearm'} · ${def.auto ? 'Auto' : 'Semi'} · ${def.magSize} rounds`
  }));
  entries.push(...BUY_GEAR);
  for (const [id, def] of Object.entries(GRENADES)) {
    entries.push({ id, name: def.name, price: def.price, category: def.category, sub: def.sub });
  }
  return entries;
}

function renderBuyMenu() {
  if (!ui.buyGrid || !ui.buyTabs) return;
  ui.buyTabs.innerHTML = '';
  ui.buyGrid.innerHTML = '';
  const entries = buyMenuEntries();
  for (const category of BUY_CATEGORIES) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'buy-tab';
    tab.dataset.buyTab = category;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(category === activeBuyCategory));
    tab.textContent = category;
    ui.buyTabs.append(tab);

    const items = entries
      .filter((entry) => entry.category === category)
      .sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    for (const entry of items) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'buy-item';
      button.dataset.buy = entry.id;
      button.dataset.category = category;
      button.dataset.price = String(entry.price);
      const name = document.createElement('span');
      name.className = 'bi-name';
      name.textContent = entry.name;
      const sub = document.createElement('span');
      sub.className = 'bi-sub';
      sub.textContent = entry.sub;
      const price = document.createElement('span');
      price.className = 'bi-price';
      price.textContent = entry.price ? `$${entry.price}` : 'INCLUDED';
      button.append(name, sub, price);
      button.hidden = category !== activeBuyCategory;
      ui.buyGrid.append(button);
    }
  }
  showBuyCategory(activeBuyCategory);
}

function showBuyCategory(category) {
  activeBuyCategory = category;
  if (!ui.buyGrid || !ui.buyTabs) return;
  ui.buyTabs.querySelectorAll('.buy-tab').forEach((tab) => {
    tab.setAttribute('aria-selected', String(tab.dataset.buyTab === category));
  });
  ui.buyGrid.querySelectorAll('.buy-item').forEach((button) => {
    button.hidden = button.dataset.category !== category;
  });
  updateBuyUI();
}

function updateBuyUI() {
  if (!ui.buyMoney || !ui.buyTimer) return;
  ui.buyMoney.textContent = `$${state.money}`;
  ui.buyTimer.textContent = String(Math.ceil(Math.max(0, state.buyTimer)));
  document.querySelectorAll('.buy-item').forEach((button) => {
    const item = button.dataset.buy;
    const weapon = WEAPONS[item];
    let owned = false;
    let price = Number(button.dataset.price) || 0;
    if (weapon) {
      owned = player.primary === item || player.secondary === item;
      price = weapon.price;
    } else if (item === 'armor') {
      owned = player.armor >= 100;
      price = ARMOR_PRICE;
    } else if (item === 'helmet') {
      owned = player.helmet;
      price = player.armor >= 100 ? HELMET_UPGRADE : HELMET_PRICE;
    } else if (item === 'ammo') {
      const equipped = [player.primary, player.secondary].filter(Boolean);
      owned = equipped.length > 0 && equipped.every((id) => player.reserve[id] >= WEAPONS[id].reserveMax);
      price = AMMO_PRICE;
    } else if (GRENADES[item]) {
      owned = player.grenades[item] > 0;
      price = GRENADES[item].price;
    }
    const slotsFull = !!GRENADES[item] && !owned && totalGrenades() >= MAX_GRENADES;
    button.dataset.price = String(price);
    const priceNode = button.querySelector('.bi-price');
    if (priceNode) priceNode.textContent = price ? `$${price}` : 'INCLUDED';
    button.classList.toggle('owned', owned);
    button.disabled = owned || slotsFull || state.money < price || state.phase !== 'buy';
    if (slotsFull) button.title = 'All 4 grenade slots are full';
    else if (owned) button.title = 'Already equipped';
    else button.removeAttribute('title');
  });
}

function updateHud() {
  updateVitals();
  ui.money.textContent = String(Math.round(state.money));
  ui.scoreT.textContent = String(state.scoreT);
  ui.scoreCT.textContent = String(state.scoreCT);
  ui.roundLabel.textContent = `ROUND ${state.round}`;
  const remaining = state.phase === 'buy' ? Math.max(0, state.buyTimer) : Math.max(0, state.timer);
  const minutes = Math.floor(remaining / 60);
  const seconds = String(Math.floor(remaining % 60)).padStart(2, '0');
  ui.timer.textContent = `${minutes}:${seconds}`;
  ui.clock.classList.toggle('urgent', (state.phase === 'live' && state.timer <= 20) || (state.phase === 'buy' && state.buyTimer <= 5));
  updateAmmo();
  if (state.phase === 'buy') {
    ui.buyMoney.textContent = `$${state.money}`;
    ui.buyTimer.textContent = String(Math.ceil(state.buyTimer));
  }
}

function updateRadar() {
  const botState = bots.map((bot) => {
    let visible = false;
    if (bot.alive && player.alive) {
      const distance = Math.hypot(bot.pos.x - player.pos.x, bot.pos.z - player.pos.z);
      visible = (distance < 50 && !smokeBlocks(player.pos.x, player.pos.z, bot.pos.x, bot.pos.z)
        && world.canSee(player.pos.x, player.pos.z, bot.pos.x, bot.pos.z, 1.5, 1.4)) ||
        (bot.spotUntil > state.time && distance < 34);
    }
    return { x: bot.pos.x, z: bot.pos.z, alive: bot.alive, visible };
  });
  const planted = bomb.state === 'planted';
  radar.draw({
    bounds: world.bounds,
    walls: world.wallRects,
    sites: world.sites,
    player: { x: player.pos.x, z: player.pos.z, yaw: player.yaw },
    bots: botState,
    bomb: {
      x: planted ? bomb.x : player.pos.x,
      z: planted ? bomb.z : player.pos.z,
      planted,
      carried: bomb.state === 'carried' && player.alive
    },
    objective: state.phase === 'buy' ? 'BUY PHASE' : state.phase === 'live' ? (planted ? 'DEFEND' : 'PLANT') : '',
    blink: Math.floor(state.time * 2) % 2 === 0
  });
}

// ---------------------------------------------------------------- menus
function openPause() {
  if (settingsOpen) return;
  if ((state.phase !== 'live' && state.phase !== 'buy') || state.paused) return;
  state.paused = true;
  firingHeld = false;
  document.exitPointerLock?.();
  ui.pauseMenu.hidden = false;
  updateLockHint();
}

function closePause() {
  if (!state.paused) return;
  state.paused = false;
  ui.pauseMenu.hidden = true;
  if (state.phase === 'live' && !state.testMode) requestLock();
  updateLockHint();
}

function bindUi() {
  document.querySelectorAll('.diff').forEach((button) => {
    button.addEventListener('click', () => {
      state.difficulty = button.dataset.difficulty;
      document.querySelectorAll('.diff').forEach((other) => {
        other.setAttribute('aria-pressed', String(other === button));
      });
      audio.resume();
      audio.uiClick();
    });
  });

  ui.startBtn.addEventListener('click', () => {
    audio.resume();
    audio.uiClick();
    startMatch(state.difficulty);
  });

  ui.buyGrid?.addEventListener('click', (event) => {
    const button = event.target.closest('.buy-item');
    if (!button || button.disabled) return;
    audio.resume();
    buy(button.dataset.buy);
  });

  ui.buyTabs?.addEventListener('click', (event) => {
    const tab = event.target.closest('.buy-tab');
    if (!tab) return;
    audio.resume();
    audio.uiClick();
    showBuyCategory(tab.dataset.buyTab);
  });

  ui.buyDeploy.addEventListener('click', () => {
    audio.resume();
    audio.uiClick();
    deploy();
  });

  ui.resumeBtn.addEventListener('click', () => {
    audio.resume();
    closePause();
  });

  ui.restartBtn.addEventListener('click', () => {
    audio.resume();
    const forfeitDelta = forfeitRankedMatch('Restarting the match');
    if (forfeitDelta === null) return;
    state.paused = false;
    ui.pauseMenu.hidden = true;
    startMatch(state.difficulty);
    if (forfeitDelta) toast(`Match forfeited · ${forfeitDelta >= 0 ? '+' : ''}${forfeitDelta} ELO.`, 3200);
  });

  ui.playAgainBtn.addEventListener('click', () => {
    audio.resume();
    startMatch(state.difficulty);
  });

  ui.sens.addEventListener('input', () => {
    settings.mouse.sens = clamp(parseFloat(ui.sens.value) || 1, 0.2, 3);
    applyMouseSettings();
    saveSettings();
  });

  ui.volume.addEventListener('input', () => {
    settings.audio.volume = Math.round(clamp(parseFloat(ui.volume.value) || 0, 0, 1) * 100);
    if (settings.audio.volume > 0) settings.audio.muted = false;
    applyAudioSettings();
    saveSettings();
  });

  bindSettingsUi();
}

function bindSettingsUi() {
  if (!ui.settingsScreen) return;
  ui.settingsBtnStart?.addEventListener('click', () => { audio.resume(); audio.uiClick(); openSettings('start'); });
  ui.settingsBtn?.addEventListener('click', () => { audio.resume(); audio.uiClick(); openSettings('pause'); });
  ui.closeSettingsBtn?.addEventListener('click', () => { audio.resume(); audio.uiClick(); closeSettings(); });

  ui.resetSettingsBtn?.addEventListener('click', () => {
    Object.assign(settings, cloneSettingsDefaults());
    applyAllSettings();
    saveSettings();
    if (ui.bindStatus) ui.bindStatus.textContent = 'Defaults restored.';
    audio.uiClick();
    toast('Settings restored to defaults.');
  });

  ui.resetBindsBtn?.addEventListener('click', () => {
    settings.bindings = { ...DEFAULT_BINDINGS };
    applyBindings();
    saveSettings();
    if (ui.bindStatus) ui.bindStatus.textContent = 'Key bindings restored.';
    audio.uiClick();
  });

  for (const button of ui.settingsTabs) {
    button.addEventListener('click', () => {
      audio.uiClick();
      setSettingsTab(button.dataset.settingsTab);
    });
  }

  ui.fullscreenBtn?.addEventListener('click', () => {
    audio.resume();
    audio.uiClick();
    toggleFullscreen();
  });
  ui.fullscreenFallbackExit?.addEventListener('click', () => {
    audio.resume();
    audio.uiClick();
    exitFallbackFullscreen('Exited in-page fullscreen.');
  });
  for (const eventName of ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange']) {
    document.addEventListener(eventName, syncFullscreenUi);
  }

  if (ui.aspectSelect) ui.aspectSelect.addEventListener('change', () => {
    settings.video.aspect = ui.aspectSelect.value === 'stretched43' ? 'stretched43' : 'native';
    applyRenderSettings();
    saveSettings();
  });
  if (ui.renderScaleSelect) ui.renderScaleSelect.addEventListener('change', () => {
    const value = Number(ui.renderScaleSelect.value);
    settings.video.renderScale = [1, 0.85, 0.7, 0.5].includes(value) ? value : 1;
    applyRenderSettings();
    saveSettings();
  });
  if (ui.graphicsSelect) ui.graphicsSelect.addEventListener('change', () => {
    settings.video.quality = ['high', 'medium', 'low'].includes(ui.graphicsSelect.value) ? ui.graphicsSelect.value : 'high';
    applyRenderSettings();
    saveSettings();
  });
  if (ui.brightness) ui.brightness.addEventListener('input', () => {
    settings.video.brightness = clamp(parseInt(ui.brightness.value, 10) || 100, 70, 130);
    ui.brightnessVal.textContent = `${settings.video.brightness}%`;
    renderer.domElement.style.filter = `brightness(${settings.video.brightness / 100})`;
    saveSettings();
  });

  if (ui.settingsSens) ui.settingsSens.addEventListener('input', () => {
    settings.mouse.sens = clamp(parseFloat(ui.settingsSens.value) || 1, 0.2, 3);
    applyMouseSettings();
    saveSettings();
  });
  if (ui.dpi) ui.dpi.addEventListener('change', () => {
    settings.mouse.dpi = Math.round(clamp(parseFloat(ui.dpi.value) || 800, 100, 32000));
    applyMouseSettings();
    saveSettings();
  });
  if (ui.invertY) ui.invertY.addEventListener('change', () => {
    settings.mouse.invertY = ui.invertY.checked;
    applyMouseSettings();
    saveSettings();
  });

  if (ui.chColor) ui.chColor.addEventListener('input', () => {
    if (/^#[0-9a-f]{6}$/i.test(ui.chColor.value)) settings.crosshair.color = ui.chColor.value.toLowerCase();
    applyCrosshairSettings();
    saveSettings();
  });
  if (ui.chSize) ui.chSize.addEventListener('input', () => {
    settings.crosshair.size = Math.round(clamp(parseInt(ui.chSize.value, 10) || 8, 2, 14));
    applyCrosshairSettings();
    saveSettings();
  });
  if (ui.chGap) ui.chGap.addEventListener('input', () => {
    settings.crosshair.gap = Math.round(clamp(parseInt(ui.chGap.value, 10) || 0, 0, 16));
    applyCrosshairSettings();
    saveSettings();
  });
  if (ui.chThickness) ui.chThickness.addEventListener('input', () => {
    settings.crosshair.thickness = Math.round(clamp(parseInt(ui.chThickness.value, 10) || 2, 1, 5));
    applyCrosshairSettings();
    saveSettings();
  });
  if (ui.chDot) ui.chDot.addEventListener('change', () => {
    settings.crosshair.dot = ui.chDot.checked;
    applyCrosshairSettings();
    saveSettings();
  });
  if (ui.chOutline) ui.chOutline.addEventListener('change', () => {
    settings.crosshair.outline = ui.chOutline.checked;
    applyCrosshairSettings();
    saveSettings();
  });

  if (ui.viewHand) ui.viewHand.addEventListener('change', () => {
    settings.viewmodel.hand = ui.viewHand.value === 'left' ? 'left' : 'right';
    applyViewmodelSettings();
    saveSettings();
  });
  if (ui.viewScale) ui.viewScale.addEventListener('input', () => {
    settings.viewmodel.scale = Math.round(clamp(parseInt(ui.viewScale.value, 10) || 100, 80, 120));
    applyViewmodelSettings();
    saveSettings();
  });
  if (ui.viewFov) ui.viewFov.addEventListener('input', () => {
    settings.viewmodel.fov = Math.round(clamp(parseInt(ui.viewFov.value, 10) || 58, 45, 70));
    applyViewmodelSettings();
    saveSettings();
  });
  if (ui.viewBob) ui.viewBob.addEventListener('change', () => {
    settings.viewmodel.bob = ui.viewBob.checked;
    applyViewmodelSettings();
    saveSettings();
  });

  if (ui.hudScale) ui.hudScale.addEventListener('input', () => {
    settings.hud.scale = Math.round(clamp(parseInt(ui.hudScale.value, 10) || 100, 85, 115));
    applyHudSettings();
    saveSettings();
  });
  if (ui.hudRadar) ui.hudRadar.addEventListener('change', () => {
    settings.hud.radar = ui.hudRadar.checked;
    applyHudSettings();
    saveSettings();
  });
  if (ui.hudKillfeed) ui.hudKillfeed.addEventListener('change', () => {
    settings.hud.killfeed = ui.hudKillfeed.checked;
    applyHudSettings();
    saveSettings();
  });
  if (ui.hudFps) ui.hudFps.addEventListener('change', () => {
    settings.hud.fps = ui.hudFps.checked;
    applyHudSettings();
    saveSettings();
  });

  if (ui.audioVolume) ui.audioVolume.addEventListener('input', () => {
    settings.audio.volume = Math.round(clamp(parseInt(ui.audioVolume.value, 10) || 0, 0, 100));
    if (settings.audio.volume > 0) settings.audio.muted = false;
    applyAudioSettings();
    saveSettings();
  });
  if (ui.audioMute) ui.audioMute.addEventListener('change', () => {
    settings.audio.muted = ui.audioMute.checked;
    applyAudioSettings();
    saveSettings();
  });
  if (ui.testSoundBtn) ui.testSoundBtn.addEventListener('click', () => {
    audio.resume();
    audio.shot('pistol');
  });

  for (const button of [ui.practiceBtnMenu, ui.practiceBtnSettings]) {
    button?.addEventListener('click', () => {
      audio.resume();
      audio.uiClick();
      startPractice();
    });
  }
  if (ui.rangeDpi) ui.rangeDpi.addEventListener('change', () => {
    settings.mouse.dpi = Math.round(clamp(parseFloat(ui.rangeDpi.value) || 800, 100, 32000));
    applyMouseSettings();
    saveSettings();
  });
  if (ui.rangeSens) ui.rangeSens.addEventListener('input', () => {
    settings.mouse.sens = clamp(parseFloat(ui.rangeSens.value) || 1, 0.2, 3);
    applyMouseSettings();
    saveSettings();
  });
  if (ui.rangeScoped) ui.rangeScoped.addEventListener('input', () => {
    settings.mouse.scopedSens = clamp(parseFloat(ui.rangeScoped.value) || 1, 0.4, 2);
    applyMouseSettings();
    saveSettings();
  });
  if (ui.scopedSens) ui.scopedSens.addEventListener('input', () => {
    settings.mouse.scopedSens = clamp(parseFloat(ui.scopedSens.value) || 1, 0.4, 2);
    applyMouseSettings();
    saveSettings();
  });
  if (ui.rangeReset) ui.rangeReset.addEventListener('click', () => {
    audio.uiClick();
    resetRangeScores();
  });
  if (ui.rangeDrillBtn) ui.rangeDrillBtn.addEventListener('click', toggleRangeDrill);
  if (ui.rangeExit) ui.rangeExit.addEventListener('click', () => {
    audio.uiClick();
    exitPractice();
  });
  if (ui.rangeHide) ui.rangeHide.addEventListener('click', () => {
    const collapsed = ui.rangeHud.classList.toggle('collapsed');
    ui.rangeHide.textContent = collapsed ? 'SHOW' : 'HIDE';
    ui.rangeHide.setAttribute('aria-expanded', String(!collapsed));
    audio.uiClick();
  });
}

// ---------------------------------------------------------------- debug API
function playerSnapshot() {
  return {
    x: player.pos.x,
    y: player.pos.y,
    z: player.pos.z,
    yaw: player.yaw,
    pitch: player.pitch,
    health: player.health,
    armor: player.armor,
    alive: player.alive,
    weapon: player.weapon,
    mag: player.mag[player.weapon],
    reserve: player.reserve[player.weapon],
    money: state.money,
    primary: player.primary,
    secondary: player.secondary,
    hasRifle: !!player.primary,
    helmet: player.helmet,
    grenades: { ...player.grenades },
    crouching: player.crouching
  };
}

function stateSnapshot() {
  return {
    phase: state.phase,
    paused: state.paused,
    round: state.round,
    scoreT: state.scoreT,
    scoreCT: state.scoreCT,
    timer: state.timer,
    phaseTimer: state.phaseTimer,
    clock: state.time,
    buyTimer: state.buyTimer,
    money: state.money,
    kills: state.kills,
    headshots: state.headshots,
    shots: state.shots,
    hits: state.hits,
    spectating: state.spectating,
    difficulty: state.difficulty,
    started: state.started,
    elo: ranked.elo,
    rank: rankFor(ranked.elo).name,
    botAdapt: state.botAdapt,
    tStrategy: state.tStrategy,
    ctStrategy: state.ctStrategy,
    lastEloDelta: state.lastEloDelta,
    matchSettled: state.matchSettled
  };
}

function botsSnapshot() {
  return bots.map((bot) => ({
    name: bot.name,
    hp: bot.hp,
    alive: bot.alive,
    x: bot.pos.x,
    z: bot.pos.z,
    state: bot.state,
    mode: bot.mode,
    role: bot.role,
    retakeRole: bot.retakeRole,
    target: bot.target ? { x: +bot.target.x.toFixed(2), z: +bot.target.z.toFixed(2) } : null,
    pathLength: bot.path.length,
    pathIndex: bot.pathIndex,
    waypoints: bot.waypoints.length,
    sees: !!bot.canSeeEnemy,
    yaw: bot.yaw
  }));
}

function tBotsSnapshot() {
  return tBots.map((bot) => ({
    name: bot.name,
    role: bot.role,
    site: bot.site,
    hp: bot.hp,
    alive: bot.alive,
    x: bot.pos.x,
    z: bot.pos.z,
    state: bot.state,
    mode: bot.mode,
    hasBomb: !!bot.hasBomb,
    plantProgress: bot.plantProgress || 0,
    target: bot.target ? { x: +bot.target.x.toFixed(2), z: +bot.target.z.toFixed(2) } : null,
    pathLength: bot.path.length,
    pathIndex: bot.pathIndex,
    waypoints: bot.waypoints.length,
    sees: !!bot.canSeeEnemy,
    enemy: bot.enemy ? bot.enemy.entity.name : null,
    fireCd: +bot.fireCd.toFixed(2),
    burst: bot.burstLeft,
    yaw: bot.yaw
  }));
}

function bombSnapshot() {
  return {
    state: bomb.state,
    x: bomb.x,
    z: bomb.z,
    timer: bomb.timer,
    plant: bomb.plant,
    defuse: bomb.defuse,
    site: bomb.site ? bomb.site.name : null,
    defuser: bomb.defuseBot ? bomb.defuseBot.name : null,
    carrier: tCarrier() ? tCarrier().name : null
  };
}

function lookAtPoint(x, y, z) {
  const dx = x - camera.position.x;
  const dy = y - camera.position.y;
  const dz = z - camera.position.z;
  player.yaw = Math.atan2(-dx, -dz);
  player.pitch = Math.atan2(dy, Math.hypot(dx, dz));
  updateCamera(0.016);
}

function hudSnapshot() {
  return {
    health: ui.health.textContent,
    armor: ui.armor.textContent,
    money: ui.money.textContent,
    ammo: ui.ammo.textContent,
    reserve: ui.reserve.textContent,
    weapon: ui.weaponName.textContent,
    timer: ui.timer.textContent,
    round: ui.roundLabel.textContent,
    scoreT: ui.scoreT.textContent,
    scoreCT: ui.scoreCT.textContent,
    objective: ui.objective.textContent,
    bombTimer: ui.bombTimer.textContent,
    fps: ui.fps.textContent,
    startHidden: ui.startScreen.hidden,
    buyHidden: ui.buyMenu.hidden,
    roundBannerHidden: ui.roundBanner.hidden,
    matchHidden: ui.matchOver.hidden
  };
}

function rangeSnapshot() {
  return {
    active: rangeDrill.active,
    timeLeft: Math.max(0, +rangeDrill.timeLeft.toFixed(2)),
    score: rangeDrill.score,
    streak: rangeDrill.streak,
    mult: +rangeDrill.mult.toFixed(2),
    best: rangeDrill.best,
    targets: targets.map((target) => ({
      index: target.index,
      visible: target.group.visible,
      down: +(target.down || 0).toFixed(2),
      x: +target.group.position.x.toFixed(2),
      y: +target.group.position.y.toFixed(2),
      z: +target.group.position.z.toFixed(2)
    }))
  };
}

function installDebugApi() {
  window.__csgo = {
    start(difficulty = 'casual') {
      state.testMode = true;
      startMatch(difficulty);
      return true;
    },
    buy,
    deploy,
    phase: () => state.phase,
    state: stateSnapshot,
    player: playerSnapshot,
    bots: botsSnapshot,
    tBots: tBotsSnapshot,
    bomb: bombSnapshot,
    hud: hudSnapshot,
    range: rangeSnapshot,
    utility() {
      return {
        projectiles: utilityProjectiles.length,
        smokes: smokeClouds.length,
        fires: fireZones.length,
        decoys: decoys.length,
        grenades: { ...player.grenades }
      };
    },
    teleport(x, z, y) {
      player.pos.set(x, typeof y === 'number' ? y : world.groundAt(x, z, 2.8), z);
      player.vel.set(0, 0, 0);
      updateCamera(0.016);
      return playerSnapshot();
    },
    teleportToSite(name = 'A') {
      const site = world.sites.find((entry) => entry.name === name) || world.sites[0];
      return window.__csgo.teleport(site.x, site.z);
    },
    lookAt: lookAtPoint,
    aimAtBot(index) {
      const bot = bots[index];
      if (!bot) return false;
      lookAtPoint(bot.pos.x, bot.pos.y + 1.62, bot.pos.z);
      return true;
    },
    shoot() {
      player.fireCooldown = 0;
      player.recoilPitch = 0;
      player.recoilYaw = 0;
      tryFire();
      return true;
    },
    shootAt(index) {
      if (!window.__csgo.aimAtBot(index)) return false;
      return window.__csgo.shoot();
    },
    reload,
    switchWeapon,
    plantNow() {
      const site = nearSite();
      if (!site || bomb.state !== 'carried') return false;
      plantBomb(site);
      return true;
    },
    defuseNow() {
      defuseBomb();
      return true;
    },
    explodeNow() {
      explodeBomb();
      return true;
    },
    kill(index) {
      const bot = bots[index];
      if (!bot || !bot.alive) return false;
      killBot(bot, true);
      return true;
    },
    killAll() {
      for (const bot of bots) if (bot.alive) killBot(bot, true);
    },
    killT(index) {
      const bot = tBots[index];
      if (!bot || !bot.alive) return false;
      killTBot(bot, true, { name: 'CT-TEST', team: 'CT', x: bot.pos.x, z: bot.pos.z });
      return true;
    },
    killTAll() {
      for (const bot of tBots) if (bot.alive) killTBot(bot, true, { name: 'CT-TEST', team: 'CT' });
    },
    setTBotPos(index, x, z) {
      const bot = tBots[index];
      if (!bot) return false;
      bot.pos.set(x, 0, z);
      bot.model.group.position.set(x, 0, z);
      return true;
    },
    damageBot(index, amount = 34, head = false) {
      const bot = bots[index];
      if (!bot || !bot.alive) return false;
      damageBot(bot, amount, head);
      return true;
    },
    hurtPlayer(amount = 20) {
      damagePlayer(amount, { name: 'TEST' });
    },
    setGod(value) { state.god = !!value; },
    setMoney(value) {
      state.money = Math.max(0, Math.round(Number(value) || 0));
      updateBuyUI();
      updateHud();
      return state.money;
    },
    setTime(seconds) { state.timer = seconds; },
    advance(seconds = 5) {
      const steps = Math.min(900, Math.ceil(seconds / 0.033));
      for (let i = 0; i < steps; i++) stepSimulation(0.033);
      updateHud();
      return stateSnapshot();
    },
    setAmmo(mag, reserve) {
      player.mag[player.weapon] = mag;
      player.reserve[player.weapon] = reserve;
      updateAmmo();
    },
    path(x1, z1, x2, z2) {
      return world.nav.findPath(x1, z1, x2, z2);
    },
    setBotPos(index, x, z) {
      const bot = bots[index];
      if (!bot) return false;
      bot.pos.set(x, 0, z);
      bot.model.group.position.set(x, 0, z);
      return true;
    },
    camera() {
      return { x: camera.position.x, y: camera.position.y, z: camera.position.z, yaw: player.yaw, pitch: player.pitch };
    },
    pause: openPause,
    resume: closePause,
    settings: () => JSON.parse(JSON.stringify(settings)),
    settingsOpen: () => settingsOpen,
    openSettings(origin = 'start') {
      openSettings(origin);
      return true;
    },
    closeSettings() {
      closeSettings();
      return true;
    },
    renderInfo() {
      return {
        width: canvas.width,
        height: canvas.height,
        aspect: camera.aspect,
        fog: [scene.fog.near, scene.fog.far],
        hudScale: getComputedStyle(document.documentElement).getPropertyValue('--hud-scale').trim()
      };
    },
    ready: true
  };
}

// ---------------------------------------------------------------- loop
renderer.autoClear = false;
renderer.setClearColor(0x0b0c0c, 1);
renderBuyMenu();
bindUi();
updateRankUi();
installDebugApi();
// Both events fire on a normal exit; settleRankedMatch's matchSettled guard makes that one loss.
window.addEventListener('pagehide', settleRankedOnExit);
window.addEventListener('beforeunload', settleRankedOnExit);
window.addEventListener('pageshow', handleRankedPageShow);
window.addEventListener('storage', syncRankedFromStorage);
updateVitals();
updateAmmo();
updateBuyUI();
updateUtilityHud();
updateHud();
updateViewmodelWeapon();

function stepSimulation(dt) {
  state.time += dt;
  world.update(dt);
  updateTracers(dt);
  updateImpacts(dt);

  if (state.phase === 'live') {
    updateUtility(dt);
    if (state.phase === 'live') updatePlayer(dt);
    if (state.phase === 'live') updateBots(dt);
    if (state.phase === 'live') updateTBots(dt);
    updateRound(dt);
  } else if (state.phase === 'practice') {
    updatePlayer(dt);
    updateTargets(dt);
    updateDrill(dt);
  } else if (state.phase === 'buy' || state.phase === 'roundover') {
    updateRound(dt);
    if (state.spectating) updateCamera(dt);
  }

  state.hurt = Math.max(0, state.hurt - dt * 0.85);
  ui.damage.style.setProperty('--hurt', state.hurt.toFixed(3));
}

function loop(timestamp) {
  requestAnimationFrame(loop);
  const raw = (timestamp - state.lastFrame) / 1000;
  state.lastFrame = timestamp;
  const dt = clamp(Number.isFinite(raw) && raw > 0 ? raw : 0.016, 0.0005, 0.05);

  if (!state.paused) stepSimulation(dt);

  if (state.phase !== 'menu' && state.phase !== 'matchover') updateHud();
  updateRadar();

  const glance = (state.phase === 'live' || state.phase === 'practice') && player.alive && !state.spectating && !state.scoped;
  for (const [key, vm] of Object.entries(viewmodels)) {
    vm.group.visible = glance && key === player.weapon;
  }

  renderer.clear();
  renderer.render(scene, camera);
  renderer.clearDepth();
  renderer.render(gunScene, gunCamera);

  state.fpsFrames++;
  state.fpsTime += dt;
  if (state.fpsTime >= 0.5) {
    state.fps = Math.round(state.fpsFrames / state.fpsTime);
    state.fpsFrames = 0;
    state.fpsTime = 0;
    ui.fps.textContent = `${state.fps} FPS`;
  }
}

function runLoadingScreen() {
  if (!ui.loadingScreen || !ui.loadBar) return;
  if (state.testMode) { ui.loadingScreen.hidden = true; return; }
  const statuses = ['Preparing the compound…', 'Placing CT operatives…', 'Checking the bomb sites…'];
  let progress = 0;
  let stage = 0;
  const timer = setInterval(() => {
    progress = Math.min(100, progress + rand(7, 15));
    ui.loadBar.style.width = `${progress}%`;
    const nextStage = progress > 72 ? 2 : progress > 38 ? 1 : 0;
    if (nextStage !== stage) {
      stage = nextStage;
      ui.loadStatus.textContent = statuses[stage];
    }
    if (progress >= 100) {
      clearInterval(timer);
      ui.loadStatus.textContent = 'Ready.';
      setTimeout(() => {
        ui.loadingScreen.classList.add('done');
        setTimeout(() => { ui.loadingScreen.hidden = true; }, 560);
      }, 220);
    }
  }, 80);
}

try {
  renderer.render(scene, camera);
  state.lastFrame = performance.now();
  requestAnimationFrame(loop);
  window.__csgoReady = true;
  if (ui.errorBox) ui.errorBox.hidden = true;
  runLoadingScreen();
} catch (error) {
  console.error('[csgo]', error);
  if (ui.loadingScreen) ui.loadingScreen.hidden = true;
  if (ui.errorText) ui.errorText.textContent = error && error.message ? error.message : 'The game failed to start.';
  if (ui.errorBox) ui.errorBox.hidden = false;
}
