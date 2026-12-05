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
const WEAPONS = {
  pistol: {
    name: 'USP-S', displayName: 'USP-S | GOLD DUNE', magSize: 12, reserveMax: 36,
    rpm: 380, damage: 22, headMult: 3.4, legMult: 0.75,
    spread: 0.0055, moveSpread: 0.03, recoil: 0.011, reload: 1.55
  },
  rifle: {
    name: 'AK-47', displayName: 'AK-47 | SOLAR STRIKE', magSize: 30, reserveMax: 90,
    rpm: 600, damage: 33, headMult: 4, legMult: 0.72,
    spread: 0.0032, moveSpread: 0.042, recoil: 0.019, reload: 2.35
  }
};
const BUY = { rifle: 2700, armor: 650, ammo: 100 };
const DIFFICULTY = {
  casual: { name: 'Casual', reaction: 0.72, spread: 0.075, damage: 8, speed: 3.3, burst: 2, rest: 1.05, hp: 100 },
  competitive: { name: 'Competitive', reaction: 0.44, spread: 0.045, damage: 12, speed: 3.8, burst: 3, rest: 0.85, hp: 100 },
  elite: { name: 'Elite', reaction: 0.24, spread: 0.024, damage: 16, speed: 4.35, burst: 4, rest: 0.62, hp: 100 }
};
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
  money: $('#moneyValue'),
  ammo: $('#ammo'),
  reserve: $('#reserve'),
  weaponName: $('#weaponName'),
  ammoBox: $('#ammoBox'),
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
  const base = kind === 'rifle' ? new THREE.Vector3(0.3, -0.3, -0.7) : new THREE.Vector3(0.14, -0.16, -0.68);
  const baseX = base.x;
  const baseScale = 0.92;
  model.group.position.copy(base);
  model.group.rotation.set(0, 0, 0);
  model.group.scale.setScalar(baseScale);
  return { ...model, base, baseX, baseScale, flash: sprite, kick: 0, lower: 0 };
}
const viewmodels = { rifle: makeViewmodel('rifle'), pistol: makeViewmodel('pistol') };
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

// ---------------------------------------------------------------- settings
const STORAGE_KEY = 'csgo.settings.v1';
const DEFAULT_BINDINGS = Object.freeze({
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD',
  jump: 'Space', crouch: 'ControlLeft', walk: 'ShiftLeft', plant: 'KeyE',
  reload: 'KeyR', primary: 'Digit1', secondary: 'Digit2', buy: 'KeyB'
});
const BIND_ACTIONS = Object.freeze([
  ['forward', 'Move forward'], ['back', 'Move back'], ['left', 'Move left'], ['right', 'Move right'],
  ['jump', 'Jump'], ['crouch', 'Crouch'], ['walk', 'Walk'], ['plant', 'Plant bomb'],
  ['reload', 'Reload'], ['primary', 'Primary weapon'], ['secondary', 'Secondary weapon'], ['buy', 'Buy hint']
]);
const CANONICAL_KEYS = Object.freeze({
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD', jump: 'Space',
  crouch: 'ControlLeft', walk: 'ShiftLeft', plant: 'KeyE'
});
const DEFAULT_SETTINGS = {
  mouse: { sens: 1, dpi: 800, invertY: false },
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
  hasRifle: false,
  mag: { pistol: WEAPONS.pistol.magSize, rifle: 0 },
  reserve: { pistol: WEAPONS.pistol.reserveMax, rifle: 0 },
  reloading: 0,
  switching: 0,
  fireCooldown: 0,
  firing: false,
  bob: 0,
  stepDist: 0,
  crouchT: 0
};

let bots = [];
let bomb = { state: 'carried', x: 0, z: 0, timer: 0, site: null, plant: 0, defuse: 0, defuseBot: null };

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
  player.hasRifle = false;
  player.armor = 0;
  player.reserve.rifle = 0;
  document.exitPointerLock?.();
  ui.deathScreen.hidden = false;
  audio.hurt();
  addKillFeed({ attacker: source?.name || 'CT', victim: 'YOU' }, !!source?.lastHeadshot, true);
  updateVitals();
  if (bomb.state === 'planted') {
    state.spectating = true;
    showSpectate();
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
  if (state.phase !== 'live' && state.phase !== 'buy') return;
  if (!player.alive) return;
  const factor = 0.0021 * state.sens;
  player.yaw -= event.movementX * factor;
  const invert = settings.mouse.invertY ? -1 : 1;
  player.pitch = clamp(player.pitch - event.movementY * factor * invert, -1.48, 1.48);
});

canvas.addEventListener('mousedown', (event) => {
  if (event.button !== 0 || settingsOpen) return;
  if (state.paused || state.phase !== 'live' || !player.alive) return;
  if (!state.locked && !state.testMode) {
    if (state.dragLook) { state.dragging = true; return; }
    requestLock();
    return;
  }
  firingHeld = true;
  if (player.weapon === 'pistol') tryFire();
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
    if (state.phase === 'live' || state.phase === 'buy') {
      event.preventDefault();
      if (state.paused) closePause();
      else openPause();
    }
    return;
  }
  if (state.phase !== 'live' || state.paused || !player.alive) return;
  const binding = bindingMap[code];
  if (!binding) return;
  if (binding.canonical) keys[binding.canonical] = true;
  if (binding.action === 'jump') event.preventDefault();
  if (event.repeat) return;
  if (binding.action === 'reload') reload();
  else if (binding.action === 'primary') switchWeapon('rifle');
  else if (binding.action === 'secondary') switchWeapon('pistol');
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

function switchWeapon(name) {
  if (name === 'rifle' && !player.hasRifle) { toast('No rifle — buy one between rounds.'); return; }
  if (player.weapon === name) return;
  if (player.reloading > 0) player.reloading = 0;
  player.weapon = name;
  player.switching = 0.42;
  player.fireCooldown = Math.max(player.fireCooldown, 0.2);
  firingHeld = false;
  updateAmmo();
  updateViewmodelWeapon();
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
  if (!player.alive || state.phase !== 'live' || state.paused) return;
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
  player.mag[name]--;
  player.fireCooldown = 60 / w.rpm;
  state.shots++;
  audio.shot(name === 'pistol' ? 'pistol' : 'rifle');
  noise(player.pos, 34);
  flashTime = 0.045;
  const vm = viewmodels[name];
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
  const wallHit = world.raycast(origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, 140);
  const wallDist = wallHit ? wallHit.dist : 140;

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

  const muzzle = new THREE.Vector3(0.18, -0.12, -0.5).applyMatrix4(camera.matrixWorld);
  const end = botHit && botDistance < wallDist ? botHit.point : (wallHit ? new THREE.Vector3(wallHit.x, wallHit.y, wallHit.z) : origin.clone().addScaledVector(dir, 60));
  spawnTracer(muzzle, end);

  if (botHit) {
    const zone = botHit.zone;
    const mult = zone === 'head' ? w.headMult : zone === 'legs' ? w.legMult : 1;
    state.hits++;
    damageBot(botHit.bot, w.damage * mult, zone === 'head');
    spawnImpact(botHit.point, zone === 'head');
    announceHit(zone === 'head');
    audio.hit(zone === 'head');
  } else if (wallHit) {
    spawnImpact(end);
  }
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

  if (player.weapon === 'rifle' && firingHeld && !state.paused) tryFire();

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
  const vm = viewmodels[player.weapon];
  for (const key of Object.keys(viewmodels)) viewmodels[key].group.visible = key === player.weapon && !state.spectating && player.alive;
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

function plantBomb(site) {
  bomb.state = 'planted';
  bomb.site = site;
  bomb.x = player.pos.x;
  bomb.z = player.pos.z;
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
  toast(`Bomb planted at ${site.name}. Hold the site.`, 3200);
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
  const show = state.started && state.phase === 'live' && !state.paused && !state.locked && !state.testMode && !state.spectating;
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
  bots = world.botSpawns.map((spawn, index) => {
    const model = createBotModel(THREE, index);
    model.group.position.set(spawn.x, 0, spawn.z);
    model.group.rotation.y = spawn.yaw || 0;
    model.group.userData.botIndex = index;
    scene.add(model.group);
    return {
      index,
      name: `CT-${index + 1}`,
      model,
      pos: new THREE.Vector3(spawn.x, 0, spawn.z),
      yaw: spawn.yaw || 0,
      hp: DIFFICULTY[state.difficulty].hp,
      alive: true,
      state: 'hold',
      home: spawn,
      path: [],
      pathIndex: 0,
      repathAt: 0,
      canSeePlayer: false,
      wasSeen: false,
      lastSeenAt: -99,
      lastKnown: null,
      reactionAt: 0,
      fireCd: rand(0.5, 1.4),
      burstLeft: 0,
      strafe: Math.random() < 0.5 ? -1 : 1,
      spotUntil: 0
    };
  });
}

function botFace(bot, x, z) {
  const dx = x - bot.pos.x;
  const dz = z - bot.pos.z;
  if (Math.hypot(dx, dz) < 0.001) return;
  bot.yaw = Math.atan2(dx, dz);
  bot.model.group.rotation.y = bot.yaw;
}

function botMoveToward(bot, tx, tz, dt, speed) {
  const distToTarget = Math.hypot(tx - bot.pos.x, tz - bot.pos.z);
  if (distToTarget < 0.35) return true;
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
  return Math.hypot(tx - bot.pos.x, tz - bot.pos.z) < 0.9;
}

function botCanSeePlayer(bot) {
  if (!player.alive || state.phase !== 'live') return false;
  const dx = player.pos.x - bot.pos.x;
  const dz = player.pos.z - bot.pos.z;
  const dist = Math.hypot(dx, dz);
  if (dist > 52) return false;
  if (dist > 5.5) {
    const fx = Math.sin(bot.yaw);
    const fz = Math.cos(bot.yaw);
    const dot = (dx * fx + dz * fz) / dist;
    if (dot < 0.08) return false;
  }
  return world.canSee(bot.pos.x, bot.pos.z, player.pos.x, player.pos.z, 1.5, player.crouching ? 1.0 : 1.5);
}

function botShoot(bot, diff) {
  if (!bot.canSeePlayer || !player.alive || state.time < bot.reactionAt) return;
  const dist = Math.hypot(player.pos.x - bot.pos.x, player.pos.z - bot.pos.z);
  if (dist > 48) return;
  const from = new THREE.Vector3(bot.pos.x, 1.38, bot.pos.z);
  const to = new THREE.Vector3(player.pos.x, player.pos.y + (player.crouching ? 0.95 : 1.3), player.pos.z);
  const chance = clamp(0.95 - dist * 0.013 - diff.spread * 5.2 - (Math.hypot(player.vel.x, player.vel.z) > 3 ? 0.1 : 0), 0.12, 0.88);
  const hit = Math.random() < chance;
  const end = hit ? to : to.clone().add(new THREE.Vector3(rand(-1.6, 1.6), rand(-0.7, 1.3), rand(-1.6, 1.6)));
  spawnTracer(from, end, 0xff8b6a);
  audio.shot('rifle');
  bot.spotUntil = state.time + 1.4;
  if (hit) {
    const headshot = Math.random() < 0.07;
    bot.lastHeadshot = headshot;
    damagePlayer(diff.damage * (headshot ? 1.9 : rand(0.85, 1.12)), { name: bot.name, lastHeadshot: headshot });
  } else {
    state.hurt = clamp(state.hurt + 0.08, 0, 1);
  }
}

function updateBots(dt) {
  const diff = DIFFICULTY[state.difficulty];
  for (const bot of bots) {
    if (!bot.alive) continue;
    bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
    bot.canSeePlayer = botCanSeePlayer(bot);
    if (bot.canSeePlayer) {
      if (!bot.wasSeen) bot.reactionAt = state.time + diff.reaction * rand(0.85, 1.2);
      bot.lastSeenAt = state.time;
      bot.lastKnown = { x: player.pos.x, z: player.pos.z };
      bot.spotUntil = state.time + 1.1;
      bot.state = 'engage';
      botFace(bot, player.pos.x, player.pos.z);
    } else if (bot.state === 'engage' && state.time - bot.lastSeenAt > 2.4) {
      bot.state = 'push';
      bot.path = [];
    }
    bot.wasSeen = bot.canSeePlayer;

    if (bomb.state === 'planted' && !bot.canSeePlayer && state.phase === 'live') {
      const distBomb = Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z);
      if (distBomb < 2.1) {
        bot.state = 'defuse';
        botFace(bot, bomb.x, bomb.z);
        bot.model.update(dt, 0);
        continue;
      }
      if (bot.state !== 'engage') {
        bot.state = 'push';
        bot.lastKnown = { x: bomb.x, z: bomb.z };
        botMoveToward(bot, bomb.x, bomb.z, dt, diff.speed * 1.12);
        continue;
      }
    }

    if (bot.state === 'engage') {
      botFace(bot, player.pos.x, player.pos.z);
      bot.model.update(dt, 0);
      if (state.time >= bot.reactionAt && player.alive) {
        bot.fireCd -= dt;
        if (bot.fireCd <= 0) {
          if (bot.burstLeft > 0) {
            botShoot(bot, diff);
            bot.burstLeft--;
            bot.fireCd = 0.11;
            if (bot.burstLeft <= 0) bot.fireCd = diff.rest * rand(0.75, 1.35);
          } else {
            bot.burstLeft = diff.burst;
            bot.fireCd = 0.16;
          }
        }
      }
    } else if (bot.state === 'push') {
      const target = bot.lastKnown || (bomb.state === 'planted' ? { x: bomb.x, z: bomb.z } : { x: bot.home.x, z: bot.home.z });
      const arrived = botMoveToward(bot, target.x, target.z, dt, diff.speed);
      if (arrived && !bot.canSeePlayer) {
        bot.state = 'hold';
        bot.path = [];
        bot.lastKnown = null;
      }
    } else if (bot.state === 'defuse') {
      bot.model.update(dt, 0);
      botFace(bot, bomb.x, bomb.z);
      if (Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) > 2.4 || bot.canSeePlayer) bot.state = 'push';
    } else {
      bot.model.update(dt, 0);
    }
  }

  // keep bots from stacking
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
        a.x -= (dx / d) * push;
        a.z -= (dz / d) * push;
        b.x += (dx / d) * push;
        b.z += (dz / d) * push;
        bots[i].model.group.position.set(a.x, 0, a.z);
        bots[j].model.group.position.set(b.x, 0, b.z);
      }
    }
  }
}

function damageBot(bot, amount, headshot) {
  if (!bot.alive) return;
  bot.hp -= amount;
  bot.lastKnown = { x: player.pos.x, z: player.pos.z };
  if (bot.state === 'hold' || bot.state === 'defuse') bot.state = 'push';
  if (bot.hp <= 0) killBot(bot, headshot);
}

function killBot(bot, headshot) {
  if (!bot.alive) return;
  bot.alive = false;
  bot.hp = 0;
  bot.state = 'dead';
  bot.model.setDead();
  state.kills++;
  if (headshot) state.headshots++;
  state.money += KILL_REWARD;
  audio.kill();
  addKillFeed({ attacker: 'YOU', victim: bot.name }, headshot, true);
  for (const other of bots) {
    if (!other.alive || other === bot) continue;
    if (Math.hypot(other.pos.x - player.pos.x, other.pos.z - player.pos.z) < 32) {
      other.lastKnown = { x: player.pos.x, z: player.pos.z };
      other.state = 'push';
      other.path = [];
    }
  }
  updateAmmo();
  if (bots.every((b) => !b.alive)) endRound('T', 'Site cleared');
}

function alertBotsToBomb() {
  for (const bot of bots) {
    if (!bot.alive) continue;
    bot.state = 'push';
    bot.lastKnown = { x: bomb.x, z: bomb.z };
    bot.path = [];
    bot.repathAt = 0;
  }
}

function noise(position, radius) {
  for (const bot of bots) {
    if (!bot.alive) continue;
    if (Math.hypot(bot.pos.x - position.x, bot.pos.z - position.z) < radius) {
      bot.lastKnown = { x: position.x, z: position.z };
      if (bot.state === 'hold' || bot.state === 'defuse') bot.state = 'push';
      bot.path = [];
    }
  }
}

// ---------------------------------------------------------------- match flow
function clearBombModel() {
  if (bomb.model) {
    scene.remove(bomb.model.group);
    bomb.model = null;
  }
}

function startMatch(difficulty) {
  state.started = true;
  state.difficulty = DIFFICULTY[difficulty] ? difficulty : 'casual';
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
  state.paused = false;
  state.spectating = false;
  player.hasRifle = false;
  player.armor = 0;
  player.reserve.rifle = 0;
  player.mag.rifle = 0;
  player.reserve.pistol = WEAPONS.pistol.reserveMax;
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
  startBuyPhase();
}

function startBuyPhase() {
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
  player.weapon = player.hasRifle ? 'rifle' : 'pistol';
  player.mag.pistol = WEAPONS.pistol.magSize;
  if (player.hasRifle) player.mag.rifle = WEAPONS.rifle.magSize;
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
  ui.objective.textContent = 'Buy gear, then start the round';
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
  ui.buyMenu.hidden = true;
  ui.objective.textContent = 'Plant the bomb at A or B before the clock runs out';
  audio.roundStart();
  requestLock();
  updateLockHint();
  toast('Round live — take the site and plant the bomb.', 2600);
}

function buy(item) {
  if (state.phase !== 'buy') { toast('Buying is only available between rounds.'); return false; }
  if (item === 'rifle') {
    if (player.hasRifle) { toast('Rifle already equipped.'); return false; }
    if (state.money < BUY.rifle) { toast('Not enough credits for the AK-47.'); return false; }
    state.money -= BUY.rifle;
    player.hasRifle = true;
    player.mag.rifle = WEAPONS.rifle.magSize;
    player.reserve.rifle = WEAPONS.rifle.reserveMax;
    player.weapon = 'rifle';
    toast('AK-47 acquired. One-tap the CTs.');
  } else if (item === 'armor') {
    if (player.armor >= 100) { toast('Kevlar already at full condition.'); return false; }
    if (state.money < BUY.armor) { toast('Not enough credits for kevlar.'); return false; }
    state.money -= BUY.armor;
    player.armor = 100;
    toast('Kevlar equipped.');
  } else if (item === 'ammo') {
    const fullPistol = player.reserve.pistol >= WEAPONS.pistol.reserveMax;
    const fullRifle = !player.hasRifle || player.reserve.rifle >= WEAPONS.rifle.reserveMax;
    if (fullPistol && fullRifle) { toast('Reserves are already full.'); return false; }
    if (state.money < BUY.ammo) { toast('Not enough credits for ammo.'); return false; }
    state.money -= BUY.ammo;
    player.reserve.pistol = WEAPONS.pistol.reserveMax;
    if (player.hasRifle) player.reserve.rifle = WEAPONS.rifle.reserveMax;
    toast('Ammo reserves refilled.');
  } else {
    return false;
  }
  audio.buy();
  updateBuyUI();
  updateAmmo();
  updateVitals();
  updateViewmodelWeapon();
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

function endMatch() {
  state.phase = 'matchover';
  document.exitPointerLock?.();
  const won = state.scoreT > state.scoreCT;
  const accuracy = state.shots > 0 ? Math.round((state.hits / state.shots) * 100) : 0;
  ui.matchTitle.textContent = won ? 'Victory' : 'Defeat';
  ui.matchScore.textContent = `T ${state.scoreT} — ${state.scoreCT} CT`;
  ui.matchStats.textContent = `Kills ${state.kills} · Headshots ${state.headshots} · Accuracy ${accuracy}% · Rounds ${state.round}`;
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
    if (state.phase === 'live' && bots.every((bot) => !bot.alive)) endRound('T', 'Site cleared');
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
      if (!bot.alive || bot.canSeePlayer) continue;
      const d = Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z);
      if (d < best) { best = d; defuser = bot; }
    }
    bomb.defuseBot = defuser;
    const defusing = !!defuser;
    ui.defusePrompt.hidden = !defusing;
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
    player.hasRifle = false;
    player.armor = 0;
    updateVitals();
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
  for (const [key, vm] of Object.entries(viewmodels)) vm.group.visible = key === player.weapon;
}

function updateBuyUI() {
  ui.buyMoney.textContent = `$${state.money}`;
  ui.buyTimer.textContent = String(Math.ceil(Math.max(0, state.buyTimer)));
  document.querySelectorAll('.buy-item').forEach((button) => {
    const item = button.dataset.buy;
    const price = Number(button.dataset.price) || 0;
    let owned = false;
    if (item === 'rifle') owned = player.hasRifle;
    else if (item === 'armor') owned = player.armor >= 100;
    else if (item === 'ammo') {
      owned = player.reserve.pistol >= WEAPONS.pistol.reserveMax &&
        (!player.hasRifle || player.reserve.rifle >= WEAPONS.rifle.reserveMax);
    }
    button.classList.toggle('owned', owned);
    button.disabled = owned || state.money < price || state.phase !== 'buy';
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
      visible = (distance < 50 && world.canSee(player.pos.x, player.pos.z, bot.pos.x, bot.pos.z, 1.5, 1.4)) ||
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

  document.querySelectorAll('.buy-item').forEach((button) => {
    button.addEventListener('click', () => {
      audio.resume();
      buy(button.dataset.buy);
    });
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
    state.paused = false;
    ui.pauseMenu.hidden = true;
    startMatch(state.difficulty);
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
    hasRifle: player.hasRifle,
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
    started: state.started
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
    sees: bot.canSeePlayer,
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
    defuser: bomb.defuseBot ? bomb.defuseBot.name : null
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
    bomb: bombSnapshot,
    hud: hudSnapshot,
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
bindUi();
installDebugApi();
updateVitals();
updateAmmo();
updateBuyUI();
updateHud();
updateViewmodelWeapon();

function stepSimulation(dt) {
  state.time += dt;
  world.update(dt);
  updateTracers(dt);
  updateImpacts(dt);

  if (state.phase === 'live') {
    updatePlayer(dt);
    if (state.phase === 'live') updateBots(dt);
    updateRound(dt);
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

  const glance = state.phase === 'live' && player.alive && !state.spectating;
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
