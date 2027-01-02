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
// Player metrics converted from real CS:GO Hammer units (1 u = 0.0254 m) to
// match the real Dust 2 map scale: 32 u wide (radius 0.406 m), 72 u tall,
// 64 u eye, 46 u crouch eye, 215 u/s run speed with a rifle, 130 u/s walk,
// 85 u/s crouch, 302 u/s jump impulse and 800 u/s^2 gravity (57 u jump).
const PLAYER = {
  radius: 0.406,
  height: 1.829,
  eye: 1.628,
  crouchEye: 1.168,
  speed: 5.461,
  walkSpeed: 3.302,
  crouchSpeed: 2.159,
  accel: 52,
  airAccel: 9,
  friction: 11,
  counterStrafe: 130, // hard braking when the movement key opposes the velocity
  jump: 7.671,
  gravity: 20.32
};
const WEAPON_DEFAULTS = {
  category: 'Pistols', slot: 'secondary', model: 'pistol', auto: false, scope: false,
  price: 0, magSize: 12, reserveMax: 36, rpm: 400, damage: 30, headMult: 4,
  legMult: 0.75, reload: 1.8, range: 208, penetration: 0.5
};
const gun = (def) => ({ ...WEAPON_DEFAULTS, ...def });
const WEAPONS = {
  // Pistols
  pistol: gun({ name: 'USP-S', displayName: 'USP-S | GOLD DUNE', side: 'CT', magSize: 12, reserveMax: 36, rpm: 380, damage: 22, headMult: 3.4, reload: 1.55, penetration: 0.55 }),
  glock: gun({ name: 'Glock-18', side: 'T', price: 200, magSize: 20, reserveMax: 120, rpm: 400, damage: 30, spread: 0.0095, recoil: 0.009, reload: 1.6, penetration: 0.5 }),
  p2000: gun({ name: 'P2000', side: 'CT', price: 200, magSize: 13, reserveMax: 52, rpm: 352, damage: 32, spread: 0.0085, recoil: 0.01, reload: 1.7, penetration: 0.55 }),
  fiveseven: gun({ name: 'Five-SeveN', side: 'CT', price: 500, magSize: 20, reserveMax: 100, rpm: 400, damage: 32, spread: 0.008, recoil: 0.01, reload: 1.9, penetration: 0.55 }),
  p250: gun({ name: 'P250', price: 300, magSize: 13, reserveMax: 26, rpm: 400, damage: 38, spread: 0.0085, recoil: 0.011, reload: 1.5, penetration: 0.6 }),
  tec9: gun({ name: 'Tec-9', side: 'T', price: 500, magSize: 18, reserveMax: 90, rpm: 500, damage: 33, reload: 1.7, penetration: 0.55 }),
  elite: gun({ name: 'Dual Berettas', price: 300, magSize: 30, reserveMax: 120, rpm: 500, damage: 26, spread: 0.012, moveSpread: 0.05, reload: 2, penetration: 0.55 }),
  deagle: gun({ name: 'Desert Eagle', price: 700, magSize: 7, reserveMax: 35, rpm: 267, damage: 63, reload: 2, penetration: 0.75 }),
  revolver: gun({ name: 'R8 Revolver', price: 600, magSize: 8, reserveMax: 8, rpm: 150, damage: 86, reload: 2.2, penetration: 0.8 }),
  cz75: gun({ name: 'CZ75-Auto', price: 500, magSize: 12, reserveMax: 12, rpm: 1000, damage: 33, auto: true, reload: 2.4, penetration: 0.55 }),
  // SMGs
  mac10: gun({ name: 'MAC-10', side: 'T', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1050, magSize: 30, reserveMax: 100, rpm: 800, damage: 29, reload: 1.9, penetration: 0.6 }),
  mp9: gun({ name: 'MP9', side: 'CT', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1250, magSize: 30, reserveMax: 120, rpm: 850, damage: 26, reload: 2, penetration: 0.6 }),
  mp7: gun({ name: 'MP7', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1500, magSize: 30, reserveMax: 120, rpm: 750, damage: 29, reload: 2, penetration: 0.6 }),
  mp5: gun({ name: 'MP5-SD', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1500, magSize: 30, reserveMax: 120, rpm: 750, damage: 27, reload: 2.2, penetration: 0.6 }),
  ump45: gun({ name: 'UMP-45', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1200, magSize: 25, reserveMax: 100, rpm: 650, damage: 35, reload: 2.1, penetration: 0.65 }),
  p90: gun({ name: 'P90', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 2350, magSize: 50, reserveMax: 100, rpm: 850, damage: 26, reload: 2.4, penetration: 0.65 }),
  bizon: gun({ name: 'PP-Bizon', category: 'SMGs', slot: 'primary', model: 'smg', auto: true, price: 1400, magSize: 64, reserveMax: 120, rpm: 750, damage: 27, reload: 2.2, penetration: 0.6 }),
  // Rifles
  galil: gun({ name: 'Galil AR', side: 'T', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, price: 1800, magSize: 35, reserveMax: 90, rpm: 666, damage: 30, reload: 2.3, penetration: 0.85 }),
  famas: gun({ name: 'FAMAS', side: 'CT', category: 'Rifles', slot: 'primary', model: 'm4', auto: true, price: 2050, magSize: 25, reserveMax: 90, rpm: 666, damage: 30, reload: 2.3, penetration: 0.85 }),
  rifle: gun({ name: 'AK-47', displayName: 'AK-47 | SOLAR STRIKE', side: 'T', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, price: 2700, magSize: 30, reserveMax: 90, rpm: 600, damage: 33, legMult: 0.72, reload: 2.35, penetration: 1.05 }),
  m4a4: gun({ name: 'M4A4', side: 'CT', category: 'Rifles', slot: 'primary', model: 'm4', auto: true, price: 3100, magSize: 30, reserveMax: 90, rpm: 666, damage: 33, reload: 2.4, penetration: 1 }),
  m4a1s: gun({ name: 'M4A1-S', side: 'CT', category: 'Rifles', slot: 'primary', model: 'm4', auto: true, price: 2900, magSize: 20, reserveMax: 80, rpm: 600, damage: 38, reload: 2.5, penetration: 1 }),
  sg553: gun({ name: 'SG 553', side: 'T', category: 'Rifles', slot: 'primary', model: 'rifle', auto: true, scope: true, price: 3000, magSize: 30, reserveMax: 90, rpm: 545, damage: 30, reload: 2.4, penetration: 1.05 }),
  aug: gun({ name: 'AUG', side: 'CT', category: 'Rifles', slot: 'primary', model: 'm4', auto: true, scope: true, price: 3300, magSize: 30, reserveMax: 90, rpm: 666, damage: 28, reload: 2.4, penetration: 1.05 }),
  // Snipers
  ssg08: gun({ name: 'SSG 08', category: 'Snipers', slot: 'primary', model: 'sniper', scope: true, price: 1700, magSize: 10, reserveMax: 90, rpm: 48, damage: 88, reload: 2.6, penetration: 1.1 }),
  awp: gun({ name: 'AWP', category: 'Snipers', slot: 'primary', model: 'sniper', scope: true, price: 4750, magSize: 10, reserveMax: 30, rpm: 41, damage: 115, reload: 3, penetration: 1.6 }),
  g3sg1: gun({ name: 'G3SG1', side: 'T', category: 'Snipers', slot: 'primary', model: 'sniper', auto: true, scope: true, price: 5000, magSize: 20, reserveMax: 90, rpm: 240, damage: 80, reload: 3.2, penetration: 1.3 }),
  scar20: gun({ name: 'SCAR-20', side: 'CT', category: 'Snipers', slot: 'primary', model: 'sniper', auto: true, scope: true, price: 5000, magSize: 20, reserveMax: 90, rpm: 240, damage: 80, reload: 3.2, penetration: 1.3 }),
  // Heavy
  nova: gun({ name: 'Nova', category: 'Heavy', slot: 'primary', model: 'shotgun', price: 1050, magSize: 8, reserveMax: 32, rpm: 68, damage: 12, headMult: 2, pellets: 8, reload: 2.4, penetration: 0.3 }),
  xm1014: gun({ name: 'XM1014', category: 'Heavy', slot: 'primary', model: 'shotgun', auto: true, price: 2000, magSize: 7, reserveMax: 32, rpm: 171, damage: 10, headMult: 2, pellets: 7, reload: 2.6, penetration: 0.3 }),
  sawedoff: gun({ name: 'Sawed-Off', side: 'T', category: 'Heavy', slot: 'primary', model: 'shotgun', price: 1100, magSize: 7, reserveMax: 32, rpm: 68, damage: 16, headMult: 2, pellets: 8, reload: 2.4, penetration: 0.3 }),
  mag7: gun({ name: 'MAG-7', side: 'CT', category: 'Heavy', slot: 'primary', model: 'shotgun', price: 1300, magSize: 5, reserveMax: 32, rpm: 68, damage: 14, headMult: 2, pellets: 8, reload: 2.5, penetration: 0.3 }),
  m249: gun({ name: 'M249', category: 'Heavy', slot: 'primary', model: 'lmg', auto: true, price: 5200, magSize: 100, reserveMax: 200, rpm: 750, damage: 32, reload: 4.2, penetration: 1.2 }),
  negev: gun({ name: 'Negev', category: 'Heavy', slot: 'primary', model: 'lmg', auto: true, price: 1700, magSize: 150, reserveMax: 300, rpm: 800, damage: 35, reload: 5.2, penetration: 1.2 }),
  // Gear
  zeus: gun({ name: 'Zeus x27', category: 'Gear', model: 'pistol', price: 200, magSize: 1, reserveMax: 0, rpm: 60, damage: 500, headMult: 1, reload: 2, range: 4.6, penetration: 0 }),
  // Always carried; never bought, dropped or listed in the buy menu.
  knife: gun({ name: 'Knife', category: 'Melee', slot: 'knife', model: 'knife', price: 0, magSize: 0, reserveMax: 0, rpm: 120, damage: 40, headMult: 1, legMult: 1, reload: 0, range: 2.1, melee: true, penetration: 0 }),
};
// Weapons without a `side` field are sold to both sides: P250, Dual Berettas,
// Desert Eagle, R8 Revolver, CZ75-Auto, MP7, MP5-SD, UMP-45, P90, PP-Bizon,
// SSG 08, AWP, Nova, XM1014, M249, Negev and Zeus x27.

// CS:GO accuracy and recoil data for every weapon, taken from the CS:GO weapon scripts
// (Spread, InaccuracyCrouch/Stand/Jump/Land/Fire/Move, RecoveryTimeStand/Crouch,
// RecoilAngle/AngleVariance/Magnitude/MagnitudeVariance/Seed, MaxPlayerSpeed). Values
// are in thousandths of a radian, metres are converted with 39.37 CS:GO units per metre.
// Scoped weapons carry an `alt` block (their scoped accuracy and move speed).
const CS_ACCURACY = {
  pistol: { speed: 240, spread: 2.5, stand: 4.9, crouch: 3.68, jump: 94.48, jumpInit: 96.6, land: 0.191, fire: 71, move: 13.87, recStand: 0.349532, recCrouch: 0.291277, angle: 0, angleVar: 0, mag: 29, magVar: 0, seed: 5426 },
  glock: { speed: 240, spread: 2, stand: 5.6, crouch: 4.2, jump: 87.87, jumpInit: 96.6, land: 0.185, fire: 56, move: 12, recStand: 0.331572, recCrouch: 0.27631, angle: 0, angleVar: 20, mag: 18, magVar: 0, seed: 4484 },
  p2000: { speed: 240, spread: 2, stand: 4.9, crouch: 3.68, jump: 94.48, jumpInit: 96.6, land: 0.191, fire: 50, move: 13, recStand: 0.349532, recCrouch: 0.291277, angle: 0, angleVar: 0, mag: 26, magVar: 0, seed: 5426 },
  fiveseven: { speed: 240, spread: 2, stand: 9.1, crouch: 6.83, jump: 89.7, jumpInit: 99.9, land: 0.19, fire: 32.45, move: 13.41, recStand: 0.332613, recCrouch: 0.273844, angle: 0, angleVar: 5, mag: 25, magVar: 4, seed: 33244 },
  p250: { speed: 240, spread: 2, stand: 9.1, crouch: 6.83, jump: 92.96, jumpInit: 96.6, land: 0.19, fire: 52.45, move: 13.41, recStand: 0.345388, recCrouch: 0.287823, angle: 0, angleVar: 10, mag: 26, magVar: 3, seed: 9788 },
  tec9: { speed: 240, spread: 2, stand: 9.43, crouch: 7.57, jump: 79.78, jumpInit: 71.2, land: 0.211, fire: 36.88, move: 3.81, recStand: 0.386834, recCrouch: 0.322362, angle: 0, angleVar: 60, mag: 23, magVar: 3, seed: 789 },
  elite: { speed: 240, spread: 2, stand: 7, crouch: 5.25, jump: 158.42, jumpInit: 95.9, land: 0.255, fire: 11.16, move: 17.85, recStand: 0.524989, recCrouch: 0.437491, angle: 0, angleVar: 20, mag: 27, magVar: 4, seed: 24563 },
  deagle: { speed: 230, spread: 2, stand: 4.2, crouch: 2.18, jump: 371.55, jumpInit: 548.8, land: 0.73, fire: 72.23, move: 48.1, recStand: 0.8112, recCrouch: 0.449927, angle: 0, angleVar: 60, mag: 48.2, magVar: 18, seed: 1454 },
  revolver: { speed: 220, spread: 0.5, stand: 2, crouch: 1, jump: 53.2, jumpInit: 18.6, land: 0.1, fire: 50, move: 6.5, recStand: 0.811, recCrouch: 0.45, angle: 0, angleVar: 40, mag: 20, magVar: 0, seed: 12345 },
  cz75: { speed: 240, spread: 3, stand: 10.43, crouch: 7.6, jump: 92.96, jumpInit: 96.6, land: 0.19, fire: 35, move: 13.41, recStand: 0.345388, recCrouch: 0.287823, angle: 0, angleVar: 120, mag: 31, magVar: 16, seed: 9788 },
  mac10: { speed: 240, spread: 0.6, stand: 13.3, crouch: 9.98, jump: 33.3, jumpInit: 35, land: 0.069, fire: 4.76, move: 13.99, recStand: 0.399729, recCrouch: 0.285521, angle: 0, angleVar: 70, mag: 18, magVar: 1, seed: 34079 },
  mp9: { speed: 240, spread: 0.6, stand: 9, crouch: 5.5, jump: 18.43, jumpInit: 37.3, land: 0.056, fire: 3.7, move: 29.04, recStand: 0.25789, recCrouch: 0.184207, angle: 0, angleVar: 70, mag: 19, magVar: 1, seed: 50729 },
  mp7: { speed: 220, spread: 0.6, stand: 10, crouch: 5.92, jump: 59.6, jumpInit: 55.4, land: 0.115, fire: 2.18, move: 19.86, recStand: 0.437491, recCrouch: 0.312494, angle: 0, angleVar: 70, mag: 16, magVar: 1, seed: 61649 },
  mp5: { speed: 235, spread: 0.6, stand: 10, crouch: 8.5, jump: 59.6, jumpInit: 55.4, land: 0.1, fire: 2.2, move: 30, recStand: 0.438, recCrouch: 0.313, angle: 0, angleVar: 70, mag: 16, magVar: 1, seed: 61649 },
  ump45: { speed: 230, spread: 1, stand: 13.43, crouch: 10.07, jump: 37.25, jumpInit: 47.2, land: 0.085, fire: 3.42, move: 28.76, recStand: 0.349993, recCrouch: 0.249995, angle: 0, angleVar: 40, mag: 23, magVar: 1, seed: 59299 },
  p90: { speed: 230, spread: 1, stand: 13.65, crouch: 10.24, jump: 90.08, jumpInit: 104.6, land: 0.082, fire: 2.85, move: 31, recStand: 0.372098, recCrouch: 0.265784, angle: 0, angleVar: 70, mag: 16, magVar: 1, seed: 6213 },
  bizon: { speed: 240, spread: 1, stand: 14, crouch: 10.5, jump: 33.47, jumpInit: 45.9, land: 0.08, fire: 2.88, move: 27.57, recStand: 0.331572, recCrouch: 0.236837, angle: 0, angleVar: 70, mag: 18, magVar: 1, seed: 36387 },
  galil: { speed: 215, spread: 0.6, stand: 8.77, crouch: 6.58, jump: 180.1, jumpInit: 105.4, land: 0.256, fire: 8.78, move: 123.56, recStand: 0.538805, recCrouch: 0.384861, angle: 0, angleVar: 70, mag: 21, magVar: 1, seed: 51191 },
  famas: { speed: 220, spread: 0.6, stand: 9.85, crouch: 7.39, jump: 37.8, jumpInit: 94.8, land: 0.205, fire: 6.7, move: 99.34, recStand: 0.470648, recCrouch: 0.336177, angle: 0, angleVar: 60, mag: 20, magVar: 1, seed: 39623 },
  rifle: { speed: 215, spread: 0.6, stand: 6.41, crouch: 4.81, jump: 140.76, jumpInit: 100.9, land: 0.242, fire: 7.8, move: 175.06, recStand: 0.46, recCrouch: 0.381571, angle: 0, angleVar: 70, mag: 30, magVar: 0, seed: 223 },
  m4a4: { speed: 225, spread: 0.6, stand: 4.9, crouch: 3.68, jump: 97.27, jumpInit: 94.4, land: 0.192, fire: 7, move: 137.88, recStand: 0.423676, recCrouch: 0.302625, angle: 0, angleVar: 70, mag: 23, magVar: 0, seed: 38965 },
  m4a1s: { speed: 225, spread: 0.6, stand: 4.9, crouch: 3.68, jump: 99.7, jumpInit: 96.8, land: 0.197, fire: 12, move: 92.88, recStand: 0.423676, recCrouch: 0.302625, angle: 0, angleVar: 65, mag: 25, magVar: 3, seed: 38965 },
  sg553: { speed: 210, spread: 0.5, stand: 3.78, crouch: 2.84, jump: 109, jumpInit: 78.8, land: 0.188, fire: 6.68, move: 136.01, recStand: 0.452886, recCrouch: 0.379204, angle: 0, angleVar: 60, mag: 28, magVar: 2, seed: 43500, alt: { spread: 0.3, stand: 2.18, crouch: 1.04, jump: 109, jumpInit: 78.8, land: 0.188, fire: 6.68, move: 136.01, speed: 150 } },
  aug: { speed: 220, spread: 0.5, stand: 3.85, crouch: 2.88, jump: 105.99, jumpInit: 101.6, land: 0.208, fire: 6.16, move: 135.45, recStand: 0.429727, recCrouch: 0.30552, angle: 0, angleVar: 60, mag: 26, magVar: 0, seed: 24204, alt: { spread: 0.3, stand: 2.12, crouch: 1.01, jump: 105.99, jumpInit: 101.6, land: 0.208, fire: 6.16, move: 105.45, speed: 150 } },
  ssg08: { speed: 230, spread: 0.28, stand: 31.7, crouch: 23.78, jump: 5.72, jumpInit: 208.7, land: 0.215, fire: 22.92, move: 123.45, recStand: 0.142096, recCrouch: 0.055783, angle: 0, angleVar: 20, mag: 33, magVar: 15, seed: 1278, alt: { spread: 0.23, stand: 3, crouch: 2.8, jump: 5.72, jumpInit: 208.7, land: 0.215, fire: 22.92, move: 123.45, speed: 230 } },
  awp: { speed: 200, spread: 0.2, stand: 80.8, crouch: 60.6, jump: 133.83, jumpInit: 172.9, land: 0.307, fire: 53.85, move: 176.48, recStand: 0.34539, recCrouch: 0.24671, angle: 0, angleVar: 20, mag: 78, magVar: 15, seed: 4100, alt: { spread: 0.2, stand: 2, crouch: 1.5, jump: 133.83, jumpInit: 172.9, land: 0.1, fire: 53.85, move: 176.48, speed: 150 } },
  g3sg1: { speed: 215, spread: 0.3, stand: 25.8, crouch: 19.35, jump: 153.77, jumpInit: 107.7, land: 0.262, fire: 18.61, move: 150.48, recStand: 0.544331, recCrouch: 0.388808, angle: 0, angleVar: 30, mag: 30, magVar: 4, seed: 29908, alt: { spread: 0.3, stand: 2, crouch: 1.5, jump: 153.77, jumpInit: 107.7, land: 0.262, fire: 18.61, move: 150.48, speed: 150 } },
  scar20: { speed: 215, spread: 0.3, stand: 25.8, crouch: 19.35, jump: 153.77, jumpInit: 107.7, land: 0.262, fire: 18.61, move: 150.48, recStand: 0.544331, recCrouch: 0.388808, angle: 0, angleVar: 30, mag: 31, magVar: 4, seed: 19364, alt: { spread: 0.3, stand: 2, crouch: 1.5, jump: 153.77, jumpInit: 107.7, land: 0.262, fire: 18.61, move: 150.48, speed: 150 } },
  nova: { speed: 220, spread: 40, stand: 7, crouch: 5.25, jump: 126.31, jumpInit: 109.7, land: 0.236, fire: 9.72, move: 36.75, recStand: 0.460517, recCrouch: 0.328941, angle: 0, angleVar: 20, mag: 143, magVar: 22, seed: 7763 },
  xm1014: { speed: 215, spread: 38, stand: 7, crouch: 5.25, jump: 130.83, jumpInit: 100.4, land: 0.232, fire: 8.83, move: 36.03, recStand: 0.506569, recCrouch: 0.361835, angle: 0, angleVar: 20, mag: 80, magVar: 20, seed: 24862 },
  sawedoff: { speed: 210, spread: 62, stand: 7, crouch: 5.25, jump: 57.7, jumpInit: 50.1, land: 0.108, fire: 9.72, move: 16.8, recStand: 0.460517, recCrouch: 0.328941, angle: 0, angleVar: 20, mag: 143, magVar: 22, seed: 1089 },
  mag7: { speed: 225, spread: 40, stand: 7, crouch: 5.25, jump: 50.09, jumpInit: 52.6, land: 0.103, fire: 11.19, move: 15.99, recStand: 0.399729, recCrouch: 0.285521, angle: 0, angleVar: 20, mag: 165, magVar: 25, seed: 12518 },
  m249: { speed: 195, spread: 2, stand: 7.7, crouch: 5.34, jump: 279.47, jumpInit: 118.3, land: 0.398, fire: 3.56, move: 156.25, recStand: 0.828931, recCrouch: 0.592093, angle: 0, angleVar: 50, mag: 25, magVar: 2, seed: 50310 },
  negev: { speed: 195, spread: 2, stand: 10.17, crouch: 7.63, jump: 292.23, jumpInit: 116.3, land: 0.409, fire: 3.37, move: 159.14, recStand: 0.874982, recCrouch: 0.624987, angle: 0, angleVar: 50, mag: 22, magVar: 2, seed: 57966 },
  zeus: { speed: 220, spread: 0, stand: 0, crouch: 0, jump: 0, jumpInit: 0, land: 0, fire: 0, move: 0, recStand: 0.3, recCrouch: 0.25, angle: 0, angleVar: 0, mag: 0, magVar: 0, seed: 1 },
  knife: { speed: 250, spread: 0, stand: 0, crouch: 0, jump: 0, jumpInit: 0, land: 0, fire: 0, move: 0, recStand: 0.3, recCrouch: 0.25, angle: 0, angleVar: 0, mag: 0, magVar: 0, seed: 1 },
};
const GRENADES = {
  he: { name: 'HE Grenade', short: 'HE', price: 300, category: 'Grenades', sub: 'Grenade · area damage' },
  flash: { name: 'Flashbang', short: 'FLASH', price: 200, category: 'Grenades', sub: 'Grenade · blinds enemies' },
  smoke: { name: 'Smoke Grenade', short: 'SMOKE', price: 300, category: 'Grenades', sub: 'Grenade · blocks vision' },
  molotov: { name: 'Molotov', short: 'FIRE', side: 'T', price: 400, category: 'Grenades', sub: 'Grenade · fire area · T only' },
  incendiary: { name: 'Incendiary Grenade', short: 'FIRE', side: 'CT', price: 400, category: 'Grenades', sub: 'Grenade · fire area · CT only' },
  decoy: { name: 'Decoy Grenade', short: 'DECOY', price: 50, category: 'Grenades', sub: 'Grenade · creates noise' }
};
const MAX_GRENADES = 4;
// Real CS:GO HE grenade: 98 damage at the centre, linear falloff to 0 at 350
// Hammer units (8.89 m). Kevlar cuts it to 57 at the centre and loses armor.
const HE_MAX_DAMAGE = 98;
const HE_ARMOR_DAMAGE = 57;
const HE_ARMOR_MULT = HE_ARMOR_DAMAGE / HE_MAX_DAMAGE;
const HE_RADIUS_UNITS = 350;
const HE_RADIUS = HE_RADIUS_UNITS * 0.0254;
// Real CS:GO smoke: land, bloom after 1.5 s, stay for 18 s (~144 unit radius).
const SMOKE_DEPLOY_TIME = 1.5;
const SMOKE_DURATION = 18;
const SMOKE_RADIUS = 3.7;
// Real CS:GO Molotov / Incendiary: 7 s fire, 40 damage per second, 100% armor
// penetration (it ignores kevlar and does not damage armor).
const FIRE_DURATION = 7;
const FIRE_TICK = 0.2;
const FIRE_TICK_DAMAGE = 8;
const FIRE_RADIUS = 3.8;
// Grenade throw physics shared by the player and the bots: overhand launch
// speed and lift, the collision radius, and the floor bounce and friction.
const GRENADE_THROW_SPEED = 18.4;
const GRENADE_THROW_UP = 3.5;
const GRENADE_RADIUS = 0.09;
const GRENADE_FLOOR_OFFSET = 0.09;
const GRENADE_BOUNCE_Y = 0.38;
const GRENADE_GROUND_FRICTION = 0.68;
const ARMOR_PRICE = 650;
const HELMET_PRICE = 1000;
const HELMET_UPGRADE = 350;
const DEFUSE_KIT_PRICE = 400;
const AMMO_PRICE = 100;
const BUY_GEAR = [
  { id: 'armor', name: 'Kevlar', sub: 'Gear · 100 armor', price: ARMOR_PRICE, category: 'Gear' },
  { id: 'helmet', name: 'Kevlar + Helmet', sub: 'Gear · head protection', price: HELMET_PRICE, category: 'Gear' },
  { id: 'kit', name: 'Defuse Kit', sub: 'Gear · 5 s defuse · CT only', price: DEFUSE_KIT_PRICE, category: 'Gear' },
  { id: 'ammo', name: 'Ammo', sub: 'Gear · refill reserve', price: AMMO_PRICE, category: 'Gear' }
];
const DIFFICULTY = {
  casual: { name: 'Casual', reaction: 0.72, spread: 0.075, damage: 8, speed: 4.2, burst: 2, rest: 1.05, hp: 100, headshot: 0.04 },
  competitive: { name: 'Competitive', reaction: 0.44, spread: 0.045, damage: 12, speed: 5.0, burst: 3, rest: 0.85, hp: 100, headshot: 0.08 },
  elite: { name: 'Elite', reaction: 0.24, spread: 0.024, damage: 16, speed: 5.7, burst: 4, rest: 0.62, hp: 100, headshot: 0.13 }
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

// The site T calls for this round: the strategy can force A or B, otherwise
// the teams alternate sites so rounds do not all look the same.
function tPlanSiteFor(round = state.round, strategy = state.tStrategy) {
  if (strategy === 'force_a') return 'A';
  if (strategy === 'force_b') return 'B';
  return round % 2 === 1 ? 'A' : 'B';
}

function tPlanShort() {
  const site = state.tPlanSite || 'A';
  if (state.tStrategy === 'rush') return `RUSH ${site}`;
  if (state.tStrategy === 'split') return `SPLIT ${site}`;
  return `HIT ${site}`;
}

function tPlanFull() {
  const site = state.tPlanSite || 'A';
  return `${strategyLabel(state.tStrategy)} – SITE ${site}`;
}

function ctPlanShort() {
  if (state.ctStrategy === 'stack_a') return 'STACK A';
  if (state.ctStrategy === 'stack_b') return 'STACK B';
  if (state.ctStrategy === 'mid_stack') return 'MID STACK';
  return 'HOLD A+B';
}

function ctPlanFull() {
  if (state.ctStrategy === 'split') {
    const holds = state.ctPlan && state.ctPlan.holds;
    if (holds) return `SPLIT DEFENSE (${holds.A} A · ${holds.mid} MID · ${holds.B} B)`;
    return 'SPLIT DEFENSE';
  }
  if (state.ctStrategy === 'mid_stack') return 'MID STACK'; // 2 mid, 1 B
  return strategyLabel(state.ctStrategy);
}

function recentBotCall() {
  const call = botTeam.call;
  if (!call || state.time - call.at > 5) return null;
  return call;
}

function tPlanBuyText() {
  if (state.tStrategy === 'force_a' || state.tStrategy === 'force_b') return strategyLabel(state.tStrategy);
  return `${strategyLabel(state.tStrategy)} — site ${state.tPlanSite || 'A'}`;
}

// `split` is a T strategy id too, so CT needs its own label (SPLIT DEFENSE).
function ctPlanLabel() {
  return state.ctStrategy === 'split' ? 'SPLIT DEFENSE' : strategyLabel(state.ctStrategy);
}

function updateBuyPlan() {
  if (!ui.buyPlan) return;
  ui.buyPlan.textContent = `T plan: ${tPlanBuyText()} · CT plan: ${ctPlanLabel()}`;
}

function playerCanDefuseInTime() {
  if (bomb.state !== 'planted' || !player.alive || state.playerSide !== 'CT') return false;
  // Use the walking route, not the straight line: walls can make it much longer.
  const route = navRouteLength(player.pos.x, player.pos.z, bomb.x, bomb.z);
  const defuseTime = player.hasKit ? DEFUSE_TIME / 2 : DEFUSE_TIME;
  return route / 4.5 + defuseTime + BOMB_DEFUSE_MARGIN <= bomb.timer;
}

// Short plan label for the phone HUD chip beside the radar.
function radarPlanText() {
  if (state.phase === 'buy') {
    return state.playerSide === 'T' ? `T PLAN · ${tPlanShort()}` : `CT PLAN · ${ctPlanShort()}`;
  }
  if (state.phase !== 'live' || bomb.state === 'planted') return '';
  if (state.playerSide === 'T') {
    const siteName = bomb.site ? bomb.site.name : (state.tPlanSite || 'A');
    if (bomb.state === 'planting') return `PLANTING ${siteName}`;
    if (bomb.state === 'dropped') return 'BOMB DOWN';
    if (playerCarriesBomb()) return 'YOU HAVE C4';
    return `T PLAN · ${tPlanShort()}`;
  }
  const call = recentBotCall();
  if (call) return `${call.area} CONTACT`;
  return `CT PLAN · ${ctPlanShort()}`;
}

// One line above the play area that says what the player's team is doing.
function objectiveLine() {
  const side = state.playerSide;
  const siteName = bomb.site ? bomb.site.name : (state.tPlanSite || 'A');
  if (state.phase === 'buy') {
    return side === 'CT'
      ? `You are CT · Buy gear · CT plan: ${ctPlanFull()} · defuse kit available`
      : `You are T · Buy gear · T plan: ${tPlanBuyText()} · CT: ${ctPlanLabel()}`;
  }
  if (state.phase !== 'live') return ui.objective ? ui.objective.textContent : '';
  if (side === 'T') {
    if (bomb.state === 'planted') {
      if (bomb.defuse > 0) return `Bomb being defused at ${siteName} — stop it!`;
      return `Bomb ticking at ${siteName} — defend it`;
    }
    if (bomb.state === 'planting') {
      return bomb.planter === 'player' ? 'Planting the bomb — hold still' : `Planting at ${siteName} — cover the planter`;
    }
    if (bomb.state === 'dropped') {
      const near = player.alive && Math.hypot(player.pos.x - bomb.x, player.pos.z - bomb.z) < 6;
      return near ? 'Bomb on the ground — walk over it to pick it up' : `Bomb dropped — T plan: ${tPlanShort()} · go get it`;
    }
    if (playerCarriesBomb()) {
      const site = nearSite();
      return site ? `Hold E to plant at site ${site.name}` : `You have the bomb — plant at site ${tSite().name}`;
    }
    return `T plan: ${tPlanBuyText()} — plant the bomb`;
  }
  if (bomb.state === 'planted') {
    const playerNearBomb = player.alive && Math.hypot(player.pos.x - bomb.x, player.pos.z - bomb.z) < 2.0;
    const playerDefusing = playerNearBomb && !!keys.KeyE && Math.hypot(player.vel.x, player.vel.z) < 1.1;
    if (playerDefusing) return `Defusing the bomb at ${siteName} — hold still`;
    if (bomb.defuse > 0) return `Defuse in progress at ${siteName} — cover the defuser!`;
    if (botTeam.save && !playerCanDefuseInTime()) return `Bomb at ${siteName} — too late to defuse. Save your weapon.`;
    return `Bomb ticking at ${siteName} — defuse it!`;
  }
  const call = recentBotCall();
  if (call) return `${call.sound ? 'Sound' : 'Contact'} at ${call.area} — CT plan: ${ctPlanShort()}`;
  return `CT plan: ${strategyLabel(state.ctStrategy)} — hold A and B`;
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
    rest: clamp(base.rest * (1 - adapt * 0.08), 0.35, 1.7),
    headshot: clamp(base.headshot * (1 + adapt * 0.08), 0.02, 0.25)
  };
}

// Per-bot skill. Every team has a mix of easy and hard bots; the match
// difficulty shifts the whole ladder, and botAdapt still nudges it per round.
const BOT_SKILL_TIERS = {
  rookie: { id: 'rookie', label: 'ROOKIE', stars: 1, reaction: 1.45, aim: 1.65, headshot: 0.45, burst: 0.65, rest: 1.3, speed: 0.86, damage: 0.72, trackRate: 0.55 },
  easy: { id: 'easy', label: 'EASY', stars: 2, reaction: 1.16, aim: 1.25, headshot: 0.68, burst: 0.82, rest: 1.14, speed: 0.93, damage: 0.86, trackRate: 0.75 },
  solid: { id: 'solid', label: 'SOLID', stars: 3, reaction: 0.95, aim: 0.98, headshot: 1, burst: 1, rest: 1, speed: 1, damage: 1, trackRate: 1 },
  hard: { id: 'hard', label: 'HARD', stars: 4, reaction: 0.76, aim: 0.76, headshot: 1.25, burst: 1.16, rest: 0.85, speed: 1.05, damage: 1.13, trackRate: 1.28 },
  expert: { id: 'expert', label: 'EXPERT', stars: 5, reaction: 0.6, aim: 0.57, headshot: 1.48, burst: 1.32, rest: 0.72, speed: 1.09, damage: 1.22, trackRate: 1.55 }
};
const BOT_SKILL_SETS = {
  casual: { CT: ['hard', 'rookie', 'easy'], T: ['hard', 'easy', 'rookie'] },
  competitive: { CT: ['hard', 'easy', 'solid'], T: ['hard', 'easy', 'solid'] },
  elite: { CT: ['expert', 'easy', 'hard'], T: ['expert', 'easy', 'hard'] }
};
let botProfiles = { CT: [], T: [] };
let botTeamLoss = { CT: 1, T: 1 };

function freshBotLoadout() {
  return { primary: null, armor: 0, helmet: false, hasKit: false, grenades: { smoke: false, flash: false, molotov: false } };
}

function makeBotProfile(team, index, tierId, startMoney = START_MONEY) {
  return {
    name: `${team}-${index + 1}`,
    team,
    index,
    skill: BOT_SKILL_TIERS[tierId] || BOT_SKILL_TIERS.solid,
    kills: 0,
    deaths: 0,
    assists: 0,
    plants: 0,
    defuses: 0,
    money: startMoney,
    loadout: freshBotLoadout(),
    lastBuy: null,
    roundIncome: 0
  };
}

function initBotProfiles() {
  const set = BOT_SKILL_SETS[state.difficulty] || BOT_SKILL_SETS.casual;
  botProfiles = {
    CT: set.CT.map((tierId, index) => makeBotProfile('CT', index, tierId, START_MONEY)),
    T: set.T.map((tierId, index) => makeBotProfile('T', index, tierId, START_MONEY))
  };
  botTeamLoss = { CT: 1, T: 1 };
}

// Halftime and overtime restock both teams: $800 (or $10,000 in overtime) and
// pistols. Match K/D and the per-bot skill carry over.
function resetBotProfilesForHalf(overtime = false) {
  const startMoney = overtime ? OT_START_MONEY : START_MONEY;
  for (const team of ['CT', 'T']) {
    for (const profile of botProfiles[team] || []) {
      profile.money = startMoney;
      profile.loadout = freshBotLoadout();
      profile.lastBuy = null;
      profile.roundIncome = 0;
    }
  }
  botTeamLoss = { CT: 1, T: 1 };
}

function botDifficultyFor(bot) {
  const base = botDifficulty();
  const tier = bot && bot.skill ? bot.skill : BOT_SKILL_TIERS.solid;
  return {
    ...base,
    reaction: clamp(base.reaction * tier.reaction, 0.1, 2.2),
    spread: clamp(base.spread * tier.aim, 0.006, 0.24),
    damage: base.damage * tier.damage,
    speed: base.speed * tier.speed,
    burst: clamp(Math.round(base.burst * tier.burst), 1, 7),
    rest: clamp(base.rest * tier.rest, 0.32, 2.0),
    headshot: clamp(base.headshot * tier.headshot, 0.015, 0.34),
    trackRate: tier.trackRate,
    skill: tier
  };
}

// Kevlar soaks half of body damage until it is gone; a helmet softens headshots.
// Fire ignores armor, and HE uses the real armored ratio (HE_ARMOR_MULT).
function botArmorDamage(bot, amount, headshot, opts = {}) {
  if (opts && opts.ignoreArmor) return amount;
  if (headshot) return bot.helmet ? amount * 0.55 : amount;
  if (bot.armor > 0) {
    if (opts && typeof opts.armorMult === 'number') {
      const fullAbsorb = amount * 0.5;
      const absorbed = Math.min(bot.armor, fullAbsorb);
      const frac = fullAbsorb > 0 ? absorbed / fullAbsorb : 0;
      bot.armor = Math.max(0, bot.armor - absorbed);
      return amount * (1 - (1 - clamp(opts.armorMult, 0, 1)) * frac);
    }
    const absorbed = Math.min(bot.armor, amount * 0.5);
    bot.armor = Math.max(0, bot.armor - absorbed);
    return amount - absorbed;
  }
  return amount;
}

function botStartingPistol(team) {
  return team === 'CT' ? 'pistol' : 'glock';
}

// A bot spends its own money at the start of the round, inside its side's
// buy rules. It keeps a surviving primary and armor, saves when poor, takes a
// cheap SMG or cheap rifle on a force, and buys a rifle plus armor and utility
// when it can afford them. Pistol rounds stay on the starting pistol.
function buyBotLoadout(team, index) {
  const profile = botProfiles[team]?.[index];
  const pistol = botStartingPistol(team);
  if (!profile) return { weapon: pistol, armor: 0, helmet: false, hasKit: false, grenades: { smoke: false, flash: false, molotov: false } };
  const loadout = profile.loadout || (profile.loadout = freshBotLoadout());
  const currentLoadout = () => ({
    weapon: loadout.primary || pistol,
    armor: loadout.armor,
    helmet: loadout.helmet,
    hasKit: loadout.hasKit,
    grenades: loadout.grenades
  });
  // Buy time has ended: the shop is shut, so the bot keeps its money and gear.
  if (state.phase !== 'buy') {
    profile.lastBuy = {
      pistolRound: false,
      skipped: 'buy time ended',
      bought: [],
      spend: 0,
      saved: profile.money,
      weapon: loadout.primary || pistol,
      armor: loadout.armor,
      helmet: loadout.helmet,
      hasKit: loadout.hasKit
    };
    return currentLoadout();
  }
  const bought = [];
  let spend = 0;
  const can = (cost) => profile.money >= cost;
  const pay = (cost, label) => {
    profile.money -= cost;
    spend += cost;
    bought.push(`${label} $${cost}`);
  };
  // Only the two regulation half starts are pistol rounds. Overtime starts with
  // $10,000 and a full buy for both sides.
  if (state.round === 1 || state.round === 13) {
    loadout.primary = null;
    loadout.armor = 0;
    loadout.helmet = false;
    loadout.hasKit = false;
    loadout.grenades = { smoke: false, flash: false, molotov: false };
    profile.lastBuy = { pistolRound: true, bought, spend: 0, saved: profile.money, weapon: pistol };
    return { weapon: pistol, armor: 0, helmet: false, hasKit: false, grenades: loadout.grenades };
  }
  const armorGap = loadout.armor >= 100 ? 0 : ARMOR_PRICE;
  // A surviving SMG owner upgrades to a rifle once the money is there.
  const smgUpgrade = !!loadout.primary && WEAPONS[loadout.primary] && WEAPONS[loadout.primary].category === 'SMGs';
  if (!loadout.primary || smgUpgrade) {
    // Rifle first, then the cheaper rifle, then the SMG. Each one must fit
    // with armor, so a bot that cannot afford the pair saves its money.
    const choices = team === 'T' ? ['rifle', 'galil', 'mac10'] : ['m4a4', 'm4a1s', 'famas', 'mp9'];
    for (const id of choices) {
      const def = WEAPONS[id];
      if (!def || !sideAllowsWeapon(id, team)) continue;
      if (smgUpgrade && def.category !== 'Rifles') continue;
      if (!can(def.price + armorGap)) continue;
      pay(def.price, def.name);
      loadout.primary = id;
      break;
    }
  }
  const hasPrimary = !!loadout.primary;
  // No primary means the bot is on an eco: it saves the rest of its money
  // instead of burning it on armor or utility with a pistol.
  if (hasPrimary) {
    // Kevlar first, then the defuse kit, then grenades, and only then the
    // helmet upgrade. A bot with $4050 gets a rifle, Kevlar, a smoke and a
    // flashbang instead of skipping utility for a helmet.
    if (loadout.armor < 100 && can(ARMOR_PRICE)) {
      pay(ARMOR_PRICE, 'Kevlar');
      loadout.armor = 100;
    }
    // Each bot owns the grenades it pays for: only that bot can throw them,
    // survivors keep unused ones, and a dead bot's grenades are gone. Entry
    // bots buy the execute smoke first; the others buy their flashbang first.
    // Both teams buy from the same GRENADES prices as the player. A CT buys
    // its defuse kit only after its first flashbang or smoke, so a tight buy
    // still gives it utility.
    if (loadout.grenades) {
      const order = team === 'T'
        ? (index === 0 ? ['smoke', 'flash'] : ['flash', 'smoke'])
        : (index === 0 ? ['smoke', 'flash', 'molotov'] : ['flash', 'smoke', 'molotov']);
      for (let step = 0; step < order.length; step++) {
        const type = order[step];
        if (!loadout.grenades[type]) {
          const id = type === 'molotov' ? (team === 'CT' ? 'incendiary' : 'molotov') : type;
          const def = GRENADES[id];
          if (def && sideAllowsGrenade(id, team) && can(def.price)) {
            pay(def.price, def.name);
            loadout.grenades[type] = true;
          }
        }
        if (step === 0 && team === 'CT' && !loadout.hasKit && can(DEFUSE_KIT_PRICE)) {
          pay(DEFUSE_KIT_PRICE, 'Defuse Kit');
          loadout.hasKit = true;
        }
      }
    }
    if (loadout.armor >= 100 && !loadout.helmet && can(HELMET_UPGRADE)) {
      pay(HELMET_UPGRADE, 'Helmet');
      loadout.helmet = true;
    }
  }
  profile.lastBuy = {
    pistolRound: false,
    bought,
    spend,
    saved: profile.money,
    weapon: loadout.primary || pistol,
    armor: loadout.armor,
    helmet: loadout.helmet,
    hasKit: loadout.hasKit
  };
  return {
    weapon: loadout.primary || pistol,
    armor: loadout.armor,
    helmet: loadout.helmet,
    hasKit: loadout.hasKit,
    grenades: loadout.grenades
  };
}

// Put a bought loadout on a live bot and on the weapon it holds in its hands.
function applyBotLoadout(bot, loadout) {
  if (!bot || !loadout) return;
  bot.weapon = loadout.weapon;
  bot.armor = loadout.armor;
  bot.helmet = !!loadout.helmet;
  bot.hasKit = !!loadout.hasKit;
  if (loadout.grenades) bot.grenades = { ...(bot.grenades || {}), ...loadout.grenades };
  bot.money = bot.profile ? bot.profile.money : bot.money;
  if (bot.model && typeof bot.model.setWeapon === 'function') bot.model.setWeapon(bot.weapon);
}

// Write surviving bots' gear back to their profiles before next round's buy,
// so damaged armor keeps its real value and unused grenades stay in the bag.
function persistSurvivingBotGear() {
  for (const bot of [...bots, ...tBots]) {
    if (!bot.alive || !bot.profile) continue;
    const loadout = bot.profile.loadout || (bot.profile.loadout = freshBotLoadout());
    loadout.armor = clamp(Math.round(bot.armor || 0), 0, 100);
    loadout.helmet = !!bot.helmet;
    loadout.hasKit = !!bot.hasKit;
    if (bot.grenades) loadout.grenades = { ...loadout.grenades, ...bot.grenades };
    const primary = bot.weapon && WEAPONS[bot.weapon] && WEAPONS[bot.weapon].slot === 'primary' ? bot.weapon : null;
    if (primary) loadout.primary = primary;
  }
}

function awardBotRoundMoney(winner, objective) {
  for (const team of ['CT', 'T']) {
    const won = team === winner;
    let amount;
    if (won) {
      amount = objective ? WIN_REWARD_OBJECTIVE : WIN_REWARD_ELIM;
      botTeamLoss[team] = Math.max(0, botTeamLoss[team] - 1);
    } else {
      const planted = team === 'T' && (bomb.state === 'planted' || bomb.state === 'defused' || bomb.state === 'exploded');
      amount = LOSS_BONUS_BASE + LOSS_BONUS_STEP * botTeamLoss[team] + (planted ? PLANT_LOSS_BONUS : 0);
      botTeamLoss[team] = Math.min(LOSS_BONUS_MAX_STEP, botTeamLoss[team] + 1);
    }
    for (const profile of botProfiles[team] || []) {
      profile.money = clamp(profile.money + amount, 0, MAX_MONEY);
      profile.roundIncome = amount;
    }
  }
}

// CS:GO competitive rules (gamemode_competitive): MR12 (12-round halves, first
// to 13), MR3 overtime at 12-12 (first to 4 overtime rounds, sides swap every
// 3 rounds, $10,000 restocked each overtime half), 1:55 round time, 40 s bomb,
// 3.2 s plant, 10 s defuse (5 s with kit), $800 start money, $16,000 cap.
const ROUND_TIME = 115;
const BUY_TIME = 20;
const BOMB_TIME = 40;
const DEFUSE_TIME = 10;
const PLANT_TIME = 3.2;
const BOMB_PICKUP_RADIUS = 1.25;
const BOMB_DROP_SETTLE = 0.25;
const BOMB_DEFUSE_MARGIN = 0.45;
const WIN_SCORE = 13;
const REGULATION_ROUNDS = 24;
const OT_WINS = 4;
const OT_PERIOD_ROUNDS = 6;
const OT_START_MONEY = 10000;
const START_MONEY = 800;
const MAX_MONEY = 16000;
const WIN_REWARD_ELIM = 3250;
const WIN_REWARD_OBJECTIVE = 3500;
const LOSS_BONUS_BASE = 1400;
const LOSS_BONUS_STEP = 500;
const LOSS_BONUS_MAX_STEP = 4;
const PLANT_REWARD = 300;
const PLANT_LOSS_BONUS = 800;
const DEFUSE_REWARD = 300;
const DEFAULT_KILL_REWARD = 300;
// CS:GO C4: 500 damage at the centre, 1750-unit (44.45 m) radius, Gaussian
// falloff with the radius at 3 sigma, walls do not block it, kevlar halves it.
const C4_DAMAGE = 500;
const C4_RADIUS = 1750 * 0.0254;
const C4_SIGMA = C4_RADIUS / 3;
const DROP_PICKUP_RADIUS = 1.75;
const MAX_DROPPED_WEAPONS = 12;
const AUTO_PICKUP_RADIUS = 0.9;
const AUTO_PICKUP_ARM_RADIUS = 1.4;

// ---------------------------------------------------------------- DOM
const canvas = $('#game');
const ui = {
  hud: $('#hud'),
  health: $('#health'),
  armor: $('#armor'),
  helmetBadge: $('#helmetBadge'),
  kitBadge: $('#kitBadge'),
  money: $('#moneyValue'),
  ammo: $('#ammo'),
  reserve: $('#reserve'),
  weaponName: $('#weaponName'),
  ammoBox: $('#ammoBox'),
  grenadeHud: $('#grenadeHud'),
  btnGrenade: $('#btnGrenade'),
  btnGrenadeLabel: $('#btnGrenadeLabel'),
  scoreT: $('#scoreT'),
  scoreCT: $('#scoreCT'),
  roundLabel: $('#roundLabel'),
  timer: $('#timer'),
  objective: $('#objective'),
  freezeBanner: $('#freezeBanner'),
  freezeTimer: $('#freezeTimer'),
  freezeSide: $('#freezeSide'),
  bombBanner: $('#bombBanner'),
  bombTimer: $('#bombTimer'),
  bombLabel: $('#bombLabel'),
  bombKicker: $('#bombKicker'),
  plantPrompt: $('#plantPrompt'),
  plantBar: $('#plantBar'),
  defusePrompt: $('#defusePrompt'),
  defuseBar: $('#defuseBar'),
  pickupPrompt: $('#pickupPrompt'),
  pickupName: $('#pickupName'),
  crosshair: $('#crosshair'),
  hitmarker: $('#hitmarker'),
  hitPop: $('#hitPop'),
  hurtPop: $('#hurtPop'),
  hitArc: $('#hitArc'),
  damage: $('#damage'),
  killfeed: $('#killfeed'),
  moneyFeed: $('#moneyFeed'),
  buyFeed: $('#buyFeed'),
  toast: $('#toast'),
  lockHint: $('#lockHint'),
  fps: $('#fps'),
  radar: $('#radar'),
  radarPlan: $('#radarPlan'),
  startScreen: $('#startScreen'),
  startBtn: $('#startBtn'),
  buyMenu: $('#buyMenu'),
  buyMoney: $('#buyMoney'),
  buyTimer: $('#buyTimer'),
  buyNote: $('#buyNote'),
  buyPlan: $('#buyPlan'),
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
  roundResultYou: $('#roundResultYou'),
  roundScore: $('#roundScore'),
  deathScreen: $('#deathScreen'),
  deathSub: $('#deathSub'),
  spectateLabel: $('#spectateLabel'),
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
  pauseMute: $('#pauseMute'),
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
  scoreboard: $('#scoreboard'),
  sbScore: $('#sbScore'),
  sbBody: $('#sbBody'),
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
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
// Warm desert haze: distant walls, plateaus and rooftops fade into pale sand.
scene.fog = new THREE.Fog(0xe6d2b0, 85, 340);

const camera = new THREE.PerspectiveCamera(74, 1, 0.05, 520);
camera.rotation.order = 'YXZ';

const gunScene = new THREE.Scene();
const gunCamera = new THREE.PerspectiveCamera(58, 1, 0.01, 6);
gunScene.add(new THREE.AmbientLight(0xfff2dc, 0.9));
const gunSun = new THREE.DirectionalLight(0xffe3b8, 1.5);
gunSun.position.set(-1.5, 2, 1.2);
gunScene.add(gunSun);
const gunFill = new THREE.PointLight(0xfff1da, 4.5, 5);
gunFill.position.set(0.7, 0.8, 0.45);
gunScene.add(gunFill);
const gunRim = new THREE.DirectionalLight(0xa9c8ee, 0.85);
gunRim.position.set(1.4, -0.6, -0.8);
gunScene.add(gunRim);

// Cool sky light and a neutral ground bounce keep shaded walls blue-grey and
// readable instead of muddy brown. The sun does the warm Desert 2 colouring.
scene.add(new THREE.HemisphereLight(0xc4dcff, 0x8f8778, 1.0));
// Warm desert sun with a soft shadow map that follows the player.
const SUN_DIR = new THREE.Vector3(60, 68, -85).normalize();
const sunLight = new THREE.DirectionalLight(0xffe8c2, 3.3);
sunLight.position.copy(SUN_DIR).multiplyScalar(80);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -27;
sunLight.shadow.camera.right = 27;
sunLight.shadow.camera.top = 27;
sunLight.shadow.camera.bottom = -27;
sunLight.shadow.camera.near = 8;
sunLight.shadow.camera.far = 160;
sunLight.shadow.bias = -0.0006;
sunLight.shadow.normalBias = 0.05;
sunLight.shadow.radius = 3;
const sunTarget = new THREE.Object3D();
scene.add(sunTarget);
sunLight.target = sunTarget;
scene.add(sunLight);
const fillLight = new THREE.DirectionalLight(0xa9c9f2, 0.52);
fillLight.position.set(-50, 30, 60);
scene.add(fillLight);
scene.add(new THREE.AmbientLight(0xe9eef8, 0.15));

const world = createWorld(THREE);
scene.add(world.group);

const audio = createAudio();
// WebAudio starts only after the first click or tap (a user gesture the browser allows).
window.addEventListener('pointerdown', () => audio.resume(), { capture: true, passive: true });
const radar = createRadar(ui.radar);

// ---------------------------------------------------------------- effects
// Tracers: bright additive streaks that fly from the muzzle to the hit point.
const tracers = [];
for (let i = 0; i < 20; i++) {
  const mat = new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 1), mat);
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  tracers.push({ mesh, mat, life: 0, dur: 0.09, from: new THREE.Vector3(), to: new THREE.Vector3(), dir: new THREE.Vector3(), dist: 0, seg: 4 });
}
let tracerIndex = 0;

function spawnTracer(from, to, color = 0xffd9a0, width = 1) {
  if (lowFx) return;
  const t = tracers[tracerIndex++ % tracers.length];
  t.from.copy(from);
  t.to.copy(to);
  t.dir.copy(to).sub(from);
  t.dist = t.dir.length();
  if (t.dist < 0.2) return;
  t.dir.multiplyScalar(1 / t.dist);
  t.seg = Math.min(t.dist, 4.2 * width);
  t.dur = Math.max(0.045, Math.min(0.16, t.dist / 420));
  t.life = t.dur;
  t.mat.color.setHex(color);
  t.mat.opacity = 0.92;
  t.mesh.scale.set(width, width, t.seg);
  t.mesh.position.copy(from).addScaledVector(t.dir, t.seg / 2);
  t.mesh.lookAt(to);
  t.mesh.visible = true;
}

function updateTracers(dt) {
  for (const t of tracers) {
    if (!t.mesh.visible) continue;
    t.life -= dt;
    if (t.life <= 0) { t.mesh.visible = false; continue; }
    const p = 1 - t.life / t.dur;
    const head = Math.min(t.dist, p * (t.dist + t.seg));
    const tail = Math.max(0, head - t.seg);
    t.mesh.position.copy(t.from).addScaledVector(t.dir, (head + tail) / 2);
    t.mesh.scale.z = Math.max(0.01, head - tail);
    t.mat.opacity = 0.92 * (1 - p * p);
  }
}

const impactTexture = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Dark bullet hole core, chipped ring and radial cracks.
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 42);
    g.addColorStop(0, 'rgba(8,6,4,1)');
    g.addColorStop(0.3, 'rgba(20,14,10,.95)');
    g.addColorStop(0.58, 'rgba(70,52,32,.5)');
    g.addColorStop(1, 'rgba(80,60,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(24,16,10,.72)';
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + (i % 2) * 0.22;
      const len = 24 + (i * 37) % 34;
      ctx.lineWidth = 1.2 + (i % 3) * 0.7;
      ctx.beginPath();
      ctx.moveTo(64 + Math.cos(a) * 9, 64 + Math.sin(a) * 9);
      ctx.lineTo(64 + Math.cos(a) * len, 64 + Math.sin(a) * len);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(232,216,186,.42)';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.arc(64 + Math.cos(a) * (14 + (i % 3) * 4), 64 + Math.sin(a) * (14 + (i % 3) * 4), 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
})();
const impacts = [];
for (let i = 0; i < 56; i++) {
  const mat = new THREE.MeshBasicMaterial({ map: impactTexture, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.15), mat);
  mesh.visible = false;
  scene.add(mesh);
  impacts.push({ mesh, mat, life: 0, max: 18, baseOpacity: 0.9 });
}
let impactIndex = 0;

// Surface normal for a bullet hole: snaps to the wall cell face, prop box
// face or the ground so the decal sticks flat to the surface.
function surfaceNormalAt(point, fallback = null) {
  if (point.y < 0.06) return new THREE.Vector3(0, 1, 0);
  for (const b of world.colliders || []) {
    if (point.x < b.minX - 0.09 || point.x > b.maxX + 0.09 || point.z < b.minZ - 0.09 || point.z > b.maxZ + 0.09 || point.y < b.minY - 0.09 || point.y > b.maxY + 0.09) continue;
    const dx = Math.min(Math.abs(point.x - b.minX), Math.abs(point.x - b.maxX));
    const dz = Math.min(Math.abs(point.z - b.minZ), Math.abs(point.z - b.maxZ));
    const dy = Math.min(Math.abs(point.y - b.minY), Math.abs(point.y - b.maxY));
    if (dy <= dx && dy <= dz) return new THREE.Vector3(0, point.y < (b.minY + b.maxY) / 2 ? -1 : 1, 0);
    if (dx <= dz) return new THREE.Vector3(point.x < (b.minX + b.maxX) / 2 ? -1 : 1, 0, 0);
    return new THREE.Vector3(0, 0, point.z < (b.minZ + b.maxZ) / 2 ? -1 : 1);
  }
  const e = 0.18;
  const xp = world.solidAt(point.x + e, point.z), xn = world.solidAt(point.x - e, point.z);
  const zp = world.solidAt(point.x, point.z + e), zn = world.solidAt(point.x, point.z - e);
  if (xp && !xn) return new THREE.Vector3(-1, 0, 0);
  if (xn && !xp) return new THREE.Vector3(1, 0, 0);
  if (zp && !zn) return new THREE.Vector3(0, 0, -1);
  if (zn && !zp) return new THREE.Vector3(0, 0, 1);
  if (fallback) return fallback.clone().normalize();
  return null;
}

// Particle bursts: pale dust puffs and bright metal sparks.
function createParticleSystem(count, opts) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 16);
    g.addColorStop(0, opts.core || 'rgba(255,255,255,1)');
    g.addColorStop(0.5, opts.mid || 'rgba(255,255,255,.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 32);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) positions[i * 3 + 1] = -999;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: opts.size, map: tex, transparent: true, opacity: opts.opacity ?? 0.85, depthWrite: false,
    vertexColors: true, blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 6;
  scene.add(points);
  return {
    geo, positions, colors, next: 0, dirty: false,
    items: Array.from({ length: count }, () => ({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, gravity: 7, drag: 1.2 }))
  };
}
const dustFx = createParticleSystem(110, { size: 0.17, opacity: 0.55, core: 'rgba(255,250,240,.9)', mid: 'rgba(255,244,224,.45)' });
const sparkFx = createParticleSystem(70, { size: 0.08, opacity: 1, additive: true, core: 'rgba(255,250,220,1)', mid: 'rgba(255,170,60,.85)' });
function emitParticle(sys, x, y, z, vx, vy, vz, life, r, g, b, gravity = 7, drag = 1.2) {
  if (lowFx) return;
  const i = sys.next;
  sys.next = (sys.next + 1) % sys.items.length;
  const p = sys.items[i];
  p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.life = life; p.max = life; p.gravity = gravity; p.drag = drag;
  sys.positions[i * 3] = x; sys.positions[i * 3 + 1] = y; sys.positions[i * 3 + 2] = z;
  sys.colors[i * 3] = r; sys.colors[i * 3 + 1] = g; sys.colors[i * 3 + 2] = b;
  sys.dirty = true;
}
function updateParticleSystem(sys, dt) {
  let any = false;
  for (let i = 0; i < sys.items.length; i++) {
    const p = sys.items[i];
    if (p.life <= 0) continue;
    any = true;
    p.life -= dt;
    if (p.life <= 0) { sys.positions[i * 3 + 1] = -999; continue; }
    p.vy -= p.gravity * dt;
    const damp = Math.exp(-p.drag * dt);
    p.vx *= damp; p.vz *= damp;
    if (p.gravity > 2) p.vy *= damp;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    if (p.y < 0.03) { p.y = 0.03; p.vy = 0; p.vx *= 0.6; p.vz *= 0.6; }
    sys.positions[i * 3] = p.x; sys.positions[i * 3 + 1] = p.y; sys.positions[i * 3 + 2] = p.z;
  }
  if (any || sys.dirty) {
    sys.geo.attributes.position.needsUpdate = true;
    sys.geo.attributes.color.needsUpdate = true;
    sys.dirty = any;
  }
}
function emitImpactParticles(point, normal, type) {
  const n = normal || new THREE.Vector3(0, 1, 0);
  if (type === 'flesh') {
    for (let i = 0; i < 8; i++) {
      emitParticle(dustFx, point.x, point.y, point.z,
        n.x * rand(0.4, 1.4) + rand(-1, 1), rand(0.2, 1.3), n.z * rand(0.4, 1.4) + rand(-1, 1),
        rand(0.25, 0.45), 0.36, 0.05, 0.04, 6, 2.2);
    }
    return;
  }
  const metal = type === 'metal';
  for (let i = 0; i < 6; i++) {
    const sp = rand(0.3, 1.0);
    emitParticle(dustFx, point.x + n.x * 0.03, point.y + n.y * 0.03, point.z + n.z * 0.03,
      n.x * sp + rand(-0.5, 0.5), n.y * sp + rand(0.1, 0.7), n.z * sp + rand(-0.5, 0.5),
      rand(0.35, 0.7), 0.82, 0.74, 0.6, 1.4, 2.8);
  }
  if (metal) {
    for (let i = 0; i < 7; i++) {
      const sp = rand(1.5, 3.4);
      emitParticle(sparkFx, point.x, point.y, point.z,
        n.x * sp + rand(-1, 1), n.y * sp + rand(0.2, 1.2), n.z * sp + rand(-1, 1),
        rand(0.12, 0.26), 1.0, 0.72, 0.3, 7.5, 0.8);
    }
  }
}

function spawnImpact(point, headshot = false, normal = null, kind = 'wall') {
  if (kind === 'flesh') {
    emitImpactParticles(point, null, 'flesh');
    audio.impact('flesh', { x: point.x, z: point.z });
    return;
  }
  const n = surfaceNormalAt(point, normal);
  const imp = impacts[impactIndex++ % impacts.length];
  imp.mesh.position.copy(point);
  if (n) {
    imp.mesh.position.addScaledVector(n, 0.012);
    imp.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  } else {
    imp.mesh.position.addScaledVector(camera.position.clone().sub(point).normalize(), 0.012);
    imp.mesh.lookAt(camera.position);
  }
  imp.mesh.rotateZ(Math.random() * Math.PI * 2);
  imp.mat.color.setHex(kind === 'metal' ? 0xd9d9d9 : 0xffffff);
  imp.mesh.scale.setScalar(rand(0.85, 1.2));
  imp.mesh.visible = true;
  imp.life = imp.max;
  emitImpactParticles(point, n, kind);
  audio.impact(kind, { x: point.x, z: point.z });
}

function updateImpacts(dt) {
  for (const imp of impacts) {
    if (!imp.mesh.visible) continue;
    imp.life -= dt;
    imp.mat.opacity = Math.min(1, imp.life / 2.4) * imp.baseOpacity;
    if (imp.life <= 0) imp.mesh.visible = false;
  }
}

// Spent brass casings that eject, spin, drop and bounce on the ground.
const casings = [];
{
  const geo = new THREE.CylinderGeometry(0.008, 0.008, 0.03, 6);
  const mat = new THREE.MeshStandardMaterial({ color: 0xe2b95c, roughness: 0.34, metalness: 0.25, emissive: 0x3a2909, emissiveIntensity: 0.4 });
  for (let i = 0; i < 20; i++) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    casings.push({ mesh, vel: new THREE.Vector3(), spin: new THREE.Vector3(), life: 0, rest: false });
  }
}
let casingIndex = 0;
function ejectCasing() {
  if (lowFx) return;
  const c = casings[casingIndex++ % casings.length];
  const right = rightFrom(player.yaw);
  const fwd = forwardFrom(player.yaw, player.pitch);
  c.mesh.position.copy(camera.position).addScaledVector(right, 0.17).addScaledVector(fwd, 0.46);
  c.mesh.position.y -= 0.1;
  c.mesh.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
  c.vel.copy(player.vel).addScaledVector(right, rand(1.2, 1.9)).addScaledVector(fwd, rand(-0.2, 0.25));
  c.vel.y += rand(1.0, 1.6);
  c.spin.set(rand(-20, 20), rand(-16, 16), rand(-20, 20));
  c.life = 7;
  c.rest = false;
  c.mesh.visible = true;
}
function updateCasings(dt) {
  for (const c of casings) {
    if (!c.mesh.visible) continue;
    c.life -= dt;
    if (c.life <= 0) { c.mesh.visible = false; continue; }
    if (c.rest) continue;
    c.vel.y -= 9.8 * dt;
    c.mesh.position.addScaledVector(c.vel, dt);
    c.mesh.rotation.x += c.spin.x * dt;
    c.mesh.rotation.y += c.spin.y * dt;
    c.mesh.rotation.z += c.spin.z * dt;
    const floor = world.groundAt(c.mesh.position.x, c.mesh.position.z, c.mesh.position.y + 1) + 0.013;
    if (c.mesh.position.y <= floor) {
      c.mesh.position.y = floor;
      if (Math.abs(c.vel.y) > 0.7) {
        c.vel.y = -c.vel.y * 0.32;
        c.vel.x *= 0.55;
        c.vel.z *= 0.55;
        c.spin.multiplyScalar(0.5);
      } else {
        c.rest = true;
        c.mesh.rotation.x = Math.PI / 2;
        c.mesh.rotation.z = 0;
      }
    }
  }
}
function updateEffects(dt) {
  updateParticleSystem(dustFx, dt);
  updateParticleSystem(sparkFx, dt);
  updateCasings(dt);
}

// Flash white-out layer (flashbang and HE).
const flash = document.createElement('div');
flash.id = 'flashOverlay';
flash.style.cssText = 'position:fixed;inset:0;z-index:18;pointer-events:none;background:radial-gradient(circle at 50% 50%, #fff 0%, #fff 46%, rgba(255,255,255,.94) 72%, rgba(255,255,255,.82) 100%);opacity:0';
document.body.appendChild(flash);
let flashTimer = 0;

// ---------------------------------------------------------------- viewmodels
const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x7a6a4a, roughness: 0.94, metalness: 0.02 });
const cuffMat = new THREE.MeshStandardMaterial({ color: 0x3a3123, roughness: 0.9, metalness: 0.04 });
const gloveMat = new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 0.86, metalness: 0.02 });
const glovePadMat = new THREE.MeshStandardMaterial({ color: 0x2b2925, roughness: 0.8, metalness: 0.03 });
// T: dusty tan shirt sleeve with brown leather gloves. CT: navy sleeve with
// black tactical gloves and slate knuckle guards.
const PALETTE = {
  T: { sleeve: 0x7a6a4a, cuff: 0x3a3123, glove: 0x523f2d, pad: 0x3b352c },
  CT: { sleeve: 0x24344a, cuff: 0x121923, glove: 0x1f252b, pad: 0x3a444f }
};
let paletteSide = '';
function applyViewmodelPalette() {
  const side = state.playerSide === 'CT' ? 'CT' : 'T';
  if (paletteSide === side) return;
  paletteSide = side;
  const c = PALETTE[side];
  sleeveMat.color.setHex(c.sleeve);
  cuffMat.color.setHex(c.cuff);
  gloveMat.color.setHex(c.glove);
  glovePadMat.color.setHex(c.pad);
}
// Gloved right hand wrapped round a vertical pistol grip. Origin = grip axis:
// palm on the right, four fingers round the front, knuckle guards facing the
// camera and the thumb curled over the near side.
function makeGripHand() {
  const hand = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.084, 0.076), gloveMat);
  palm.position.set(0.03, -0.006, 0.004);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.064, 0.018), glovePadMat);
  back.position.set(0.028, -0.006, 0.044);
  hand.add(palm, back);
  for (let i = 0; i < 4; i++) {
    const y = 0.03 - i * 0.021;
    const prox = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.018, 0.028), gloveMat);
    prox.position.set(0.0, y, -0.04);
    const dist = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.0175, 0.036), gloveMat);
    dist.position.set(-0.028, y, -0.023);
    dist.rotation.y = 0.25;
    // Separate small knuckle pads with a gap, so they read as fingers.
    const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.014, 0.011), glovePadMat);
    knuckle.position.set(0.034, y, 0.04);
    hand.add(prox, dist, knuckle);
  }
  const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.019, 0.052, 0.022), gloveMat);
  thumb.position.set(0.05, 0.034, -0.016);
  thumb.rotation.set(-0.35, 0, -0.3);
  const wrist = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.058, 0.066), gloveMat);
  wrist.position.set(0.05, -0.055, 0.048);
  hand.add(thumb, wrist);
  return hand;
}
// Left support hand cupping a handguard from below: palm underneath, four
// gloved fingers wrapping up the camera side with armour pads, thumb on the
// near side.
function makeSupportHand() {
  const hand = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.028, 0.088), gloveMat);
  palm.position.set(-0.006, -0.058, 0.004);
  const heel = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.034, 0.04), glovePadMat);
  heel.position.set(-0.03, -0.07, 0.042);
  hand.add(palm, heel);
  for (let i = 0; i < 4; i++) {
    const z = -0.036 + i * 0.024;
    const finger = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.07, 0.019), gloveMat);
    finger.position.set(0.043, -0.022, z);
    finger.rotation.z = -0.16;
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.02, 0.026), gloveMat);
    tip.position.set(0.036, 0.02, z);
    const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.024, 0.02), glovePadMat);
    knuckle.position.set(0.057, -0.034, z);
    hand.add(finger, tip, knuckle);
  }
  const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.026, 0.06), gloveMat);
  thumb.position.set(-0.05, -0.03, -0.006);
  thumb.rotation.z = 0.35;
  hand.add(thumb);
  return hand;
}
// Where each hand meets the weapon, in gun-model space (barrel along -Z).
const VIEW_GRIPS = {
  rifle: { right: [0.004, -0.088, 0.07], left: [0, -0.006, -0.29] },
  m4: { right: [0.004, -0.088, 0.07], left: [0, 0.0, -0.31] },
  smg: { right: [0.004, -0.088, 0.055], left: [0, -0.006, -0.22] },
  sniper: { right: [0.004, -0.088, 0.065], left: [0, -0.006, -0.34] },
  shotgun: { right: [0.004, -0.075, 0.085], left: [0, -0.025, -0.34] },
  lmg: { right: [0.004, -0.1, 0.085], left: [0, -0.02, -0.3] },
  pistol: { right: [0.006, -0.088, 0.06], left: [-0.03, -0.1, 0.04] },
  knife: { right: [0.0, -0.004, 0.08] }
};
function addViewmodelArms(group, kind) {
  const arms = new THREE.Group();
  arms.name = 'viewmodel-arms';
  // A tapered sleeve that runs from a wrist point back to the elbow, with a
  // cuff ring at the glove.
  const sleeve = (from, to, rWrist = 0.05, rElbow = 0.07) => {
    const a = new THREE.Vector3(from[0], from[1], from[2]);
    const b = new THREE.Vector3(to[0], to[1], to[2]);
    const dir = b.clone().sub(a);
    const len = dir.length();
    dir.multiplyScalar(1 / len);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rElbow, rWrist, len, 12, 1), sleeveMat);
    mesh.position.copy(a).addScaledVector(dir, len / 2);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    arms.add(mesh);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(rWrist + 0.006, rWrist + 0.011, 0.07, 12), cuffMat);
    cuff.position.copy(a).addScaledVector(dir, 0.036);
    cuff.quaternion.copy(mesh.quaternion);
    arms.add(cuff);
  };
  const grips = VIEW_GRIPS[kind] || VIEW_GRIPS.rifle;
  // Right hand on the grip, sleeve down to the bottom-right corner.
  const right = makeGripHand();
  right.position.set(grips.right[0], grips.right[1] - (kind === 'knife' ? 0.012 : 0), grips.right[2]);
  right.scale.setScalar(kind === 'knife' ? 0.82 : 0.92);
  arms.add(right);
  sleeve([grips.right[0] + 0.05, grips.right[1] - 0.06, grips.right[2] + 0.055], [0.46, -0.42, 0.3]);
  // Left hand supporting the weapon, sleeve from the bottom-left.
  if (grips.left) {
    const left = kind === 'pistol' ? makeGripHand() : makeSupportHand();
    left.position.set(grips.left[0], grips.left[1], grips.left[2]);
    left.scale.setScalar(0.94);
    if (kind === 'pistol') left.rotation.set(0, -0.55, 0.2);
    else left.rotation.set(0.06, -0.12, 0.14);
    arms.add(left);
    const off = kind === 'pistol' ? [0.0, -0.06, 0.05] : [-0.06, -0.062, 0.035];
    sleeve([grips.left[0] + off[0], grips.left[1] + off[1], grips.left[2] + off[2]], [-0.22, -0.58, 0.3]);
  }
  group.add(arms);
}
function makeViewmodel(kind) {
  const model = createWeaponModel(THREE, kind);
  addViewmodelArms(model.group, kind);
  model.group.visible = false;
  model.group.frustumCulled = false;
  const sprite = createMuzzleSprite(THREE);
  sprite.position.set(0, 0, 0);
  model.muzzle.add(sprite);
  gunScene.add(model.group);
  // Pose per class, in gun-camera space. The gun sits low and to the right,
  // angled in toward the crosshair like the CS:GO viewmodel.
  const POSES = {
    rifle:   { base: [0.265, -0.245, -0.60], rot: [0.02, 0.15, -0.02], scale: 0.95 },
    m4:      { base: [0.265, -0.245, -0.60], rot: [0.02, 0.15, -0.02], scale: 0.95 },
    smg:     { base: [0.255, -0.235, -0.58], rot: [0.02, 0.14, -0.01], scale: 0.95 },
    sniper:  { base: [0.26, -0.24, -0.62], rot: [0.01, 0.13, 0.0], scale: 0.93 },
    shotgun: { base: [0.26, -0.245, -0.60], rot: [0.02, 0.14, -0.01], scale: 0.95 },
    lmg:     { base: [0.27, -0.255, -0.62], rot: [0.02, 0.16, -0.02], scale: 0.92 },
    pistol:  { base: [0.215, -0.2, -0.6], rot: [0.02, 0.1, 0.0], scale: 0.95 },
    knife:   { base: [0.235, -0.205, -0.56], rot: [0.33, 0.5, -0.22], scale: 0.95 }
  };
  const pose = POSES[kind] || POSES.rifle;
  const base = new THREE.Vector3(pose.base[0], pose.base[1], pose.base[2]);
  const baseRot = { x: pose.rot[0], y: pose.rot[1], z: pose.rot[2] };
  const baseX = base.x;
  const baseScale = pose.scale;
  model.group.position.copy(base);
  model.group.rotation.set(baseRot.x, baseRot.y, baseRot.z);
  model.group.scale.setScalar(baseScale);
  const magBaseY = model.mag ? model.mag.position.y : 0;
  const magBaseZ = model.mag ? model.mag.position.z : 0;
  return { ...model, base, baseX, baseRot, baseScale, flash: sprite, kick: 0, lower: 0, magBaseY, magBaseZ };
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
// Point light in the main scene so each shot briefly lights the walls.
const muzzleShotLight = new THREE.PointLight(0xffb266, 0, 18, 2);
scene.add(muzzleShotLight);
let flashTime = 0;

const grenadeViewmodel = (() => {
  const group = new THREE.Group();
  const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.55, metalness: 0.25 });
  const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.115, 1), bodyMaterial);
  body.scale.set(1, 1.15, 1);
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.07, 8),
    new THREE.MeshStandardMaterial({ color: 0x3b3d3c, roughness: 0.45, metalness: 0.7 })
  );
  cap.position.y = 0.12;
  const pin = new THREE.Mesh(
    new THREE.TorusGeometry(0.035, 0.008, 6, 10),
    new THREE.MeshStandardMaterial({ color: 0xb08a4a, roughness: 0.35, metalness: 0.8 })
  );
  pin.position.set(0.04, 0.14, 0.01);
  pin.rotation.y = Math.PI / 2;
  group.add(body, cap, pin);
  group.visible = false;
  gunScene.add(group);
  return { group, bodyMaterial };
})();

// ---------------------------------------------------------------- state
const state = {
  phase: 'menu',
  paused: false,
  started: false,
  locked: false,
  dragLook: false,
  difficulty: 'casual',
  botAdapt: 0,
  tStrategy: 'split',
  ctStrategy: 'split',
  tPlanSite: 'A',
  lastRoundWinner: null,
  lastEloDelta: 0,
  lossStreak: 1,
  assists: 0,
  roundKills: 0,
  lastMvp: null,
  scoreboardOpen: false,
  tagSlow: 0,
  tagScale: 1,
  zoomStep: 0,
  inspect: 0,
  grenade: null,
  grenadeWindup: null,
  matchSettled: false,
  round: 1,
  playerSide: 'T',
  otPeriod: 0,
  otBaseT: 0,
  otBaseCT: 0,
  scoreT: 0,
  scoreCT: 0,
  money: START_MONEY,
  timer: 0,
  buyTimer: 0,
  lastBuyWarnSec: 0,
  phaseTimer: 0,
  roundWinner: null,
  spectating: false,
  spectateIndex: 0,
  deathInfo: null,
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
let lastScoreboardRender = 0;
let lastObjectiveLine = '';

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
  reload: 'KeyR', primary: 'Digit1', secondary: 'Digit2', knife: 'Digit3', buy: 'KeyB', grenade: 'KeyG',
  drop: 'KeyX', inspect: 'KeyF'
});
const BIND_ACTIONS = Object.freeze([
  ['forward', 'Move forward'], ['back', 'Move back'], ['left', 'Move left'], ['right', 'Move right'],
  ['jump', 'Jump'], ['crouch', 'Crouch'], ['walk', 'Walk'], ['plant', 'Plant bomb'],
  ['reload', 'Reload'], ['primary', 'Primary weapon'], ['secondary', 'Secondary weapon'], ['knife', 'Knife'],
  ['grenade', 'Grenade slot'], ['drop', 'Drop weapon'], ['inspect', 'Inspect weapon'], ['buy', 'Buy hint']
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
  recoilVelPitch: 0,
  recoilVelYaw: 0,
  recoilIndex: 0,
  accPenalty: 0,
  lastShotAt: -99,
  landDip: 0,
  landVel: 0,
  eye: PLAYER.eye,
  crouching: false,
  onGround: true,
  alive: true,
  health: 100,
  armor: 0,
  weapon: 'pistol',
  primary: null,
  secondary: 'pistol',
  // Money paid for the primary and secondary, refunded if a half-time side
  // swap makes the weapon illegal for the new side. Found guns add 0.
  paid: { primary: 0, secondary: 0 },
  helmet: false,
  hasKit: false,
  // True only while this player carries the C4 this round.
  hasBomb: false,
  grenades: { he: 0, flash: 0, smoke: 0, molotov: 0, incendiary: 0, decoy: 0 },
  mag: Object.fromEntries(Object.keys(WEAPONS).map((id) => [id, 0])),
  reserve: Object.fromEntries(Object.keys(WEAPONS).map((id) => [id, 0])),
  reloading: 0,
  switching: 0,
  fireCooldown: 0,
  firing: false,
  blindUntil: -99,
  flashFactor: 0,
  bob: 0,
  stepDist: 0,
  crouchT: 0,
  // Damage each attacker dealt to the player this round (for assists).
  roundDamageBy: {}
};
player.mag.pistol = WEAPONS.pistol.magSize;
player.reserve.pistol = WEAPONS.pistol.reserveMax;

const utilityProjectiles = [];
const utilityBursts = [];
const smokeClouds = [];
const fireZones = [];
const decoys = [];
const droppedWeapons = [];

let bots = [];
let tBots = [];
function emptyBomb() {
  return {
    state: 'carried', x: 0, z: 0, timer: 0, site: null, plant: 0, defuse: 0, defuseBot: null, plantedAt: 0,
    carrier: null, planter: null, recoverer: null, droppedAt: 0, droppedBy: null, defuseBotLast: null, model: null
  };
}
let bomb = emptyBomb();
const tTeam = {
  lastKnown: null,
  lastKnownAt: -99,
  executeAt: 0,
  tradeAt: -99,
  executeSmokeDone: false,
  executeFlashDone: false,
  executeFlashAt: 0
};
const botTeam = {
  lastKnown: null,
  lastKnownAt: -99,
  lastSeenAt: -99,
  planAt: -99,
  noisePlanAt: -99,
  active: false,
  retake: false,
  save: false,
  defusePossible: true,
  retakeDefuser: null,
  retakeEta: null,
  call: null,
  retakeSmokeAt: -99,
  retakeFlashAt: -99,
  utility: { smoke: true, flash: true, molotov: true }
};

// Lightweight event log for bots (buy, calls, rotates, bomb moves, plants,
// defuses). It is cheap: only a few short entries per round.
const botEvents = [];
function logBotEvent(type, text, bot = null, extra = null) {
  const name = bot && bot.name ? bot.name : (typeof bot === 'string' ? bot : null);
  const entry = { t: +state.time.toFixed(2), round: state.round, type, text, bot: name };
  if (extra) Object.assign(entry, extra);
  botEvents.push(entry);
  if (botEvents.length > 400) botEvents.shift();
  return entry;
}

// ---------------------------------------------------------------- helpers
// Camera view: the aim punch is shown at view_recoil_tracking 0.45 of the bullet offset.
function aimAngles() {
  return {
    yaw: player.yaw + player.recoilYaw * CS_VIEW_RECOIL_SCALE,
    pitch: clamp(player.pitch + player.recoilPitch * CS_VIEW_RECOIL_SCALE, -1.48, 1.48)
  };
}

// Bullet direction: the view angles plus the aim punch × weapon_recoil_scale (2).
function bulletAngles() {
  return {
    yaw: player.yaw + player.recoilYaw * CS_RECOIL_SCALE,
    pitch: clamp(player.pitch + player.recoilPitch * CS_RECOIL_SCALE, -1.48, 1.48)
  };
}

function forwardFrom(yaw, pitch) {
  const cp = Math.cos(pitch);
  return new THREE.Vector3(-Math.sin(yaw) * cp, Math.sin(pitch), -Math.cos(yaw) * cp);
}

function rightFrom(yaw) {
  return new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
}

// CS:GO recoil cvars (public values): weapon_recoil_scale 2, weapon_recoil_decay2_exp 8,
// weapon_recoil_decay2_lin 18, weapon_recoil_vel_decay 4.5. Inaccuracy values are in
// thousandths of a radian. Recoil tables are built from each weapon's real CS:GO recoil
// seed, angle, angle variance, magnitude and magnitude variance.
const CS_INACCURACY_UNIT = 0.001;
const CS_RECOIL_SCALE = 2; // weapon_recoil_scale: the aim punch moves the shot by twice the punch
const CS_VIEW_RECOIL_SCALE = CS_RECOIL_SCALE * 0.45; // view_recoil_tracking 0.45: camera shows 45 % of the bullet offset
const CS_RECOIL_DECAY_EXP = 8;
const CS_RECOIL_DECAY_LIN = 18;
const CS_RECOIL_VEL_DECAY = 4.5;
const CS_RECOIL_TABLE = 64;
const CS_RECOIL_INDEX_DECAY = Math.LN10 * 2; // weapon_recoil_decay_coefficient 2.0
const CS_RECOIL_INDEX_DELAY = 1.1; // index decay starts after cycle time × 1.1
const CS_MOVE_INACCURACY_START = 0.34; // CS_PLAYER_SPEED_DUCK_MODIFIER
const CS_MOVE_INACCURACY_FULL = 0.95;
const CS_MOVE_CURVE_EXP = 0.25; // MOVEMENT_CURVE01_EXPONENT
const CS_AIR_RECOVERY_MULT = 4; // recovery time is 4× slower in the air
const CS_JUMP_IMPULSE_UNITS = 302; // sv_jump_impulse (7.67 m/s)
const CS_UNITS_PER_METRE = 1 / 0.0254;
const CS_DEG = Math.PI / 180;
const CS_PLAYER_SPEED_UNITS = 215; // PLAYER.speed (5.461 m/s) in CS:GO units/s
const CS_CROUCH_SPEED_UNITS = 85;
const CS_WALK_SPEED_UNITS = 130;
// Bullet tagging: hit zone → base slow time (s) and speed scale. A leg hit
// slows more and longer than a chest hit. The attacker's weapon scales the slow
// (CS:GO flinch modifiers): rifles, snipers and LMGs tag hardest, SMGs and
// shotguns a little less, and pistols are the lightest tag. Fire, HE, the knife
// and the Zeus do not tag.
const TAG_RULES = {
  legs: { time: 0.65, scale: 0.38 },
  head: { time: 0.5, scale: 0.5 },
  body: { time: 0.45, scale: 0.56 }
};
const TAG_WEAPON_STRENGTH = { pistol: 0.55, smg: 0.8, rifle: 1, m4: 1, sniper: 1, shotgun: 0.8, lmg: 1 };
function tagStrengthFor(weaponId) {
  const def = WEAPONS[weaponId];
  if (!def || def.melee || def.category === 'Gear') return 0;
  return TAG_WEAPON_STRENGTH[def.model] ?? 0;
}
function tagRule(zone, weaponId) {
  const base = TAG_RULES[zone] || TAG_RULES.body;
  const strength = tagStrengthFor(weaponId);
  if (strength <= 0) return null;
  return {
    time: base.time * (0.8 + 0.2 * strength),
    scale: 1 - (1 - base.scale) * strength
  };
}

function accuracyFor(name) {
  return CS_ACCURACY[name] || CS_ACCURACY.rifle;
}

// Precompute the scoped accuracy block (base values overridden by `alt`, as in CS:GO).
for (const acc of Object.values(CS_ACCURACY)) {
  if (acc.alt) acc.scoped = Object.assign({}, acc, acc.alt);
}

// The weapon's active accuracy block: scoped weapons use their scoped values while scoped.
function activeAccuracy(name = player.weapon) {
  const acc = accuracyFor(name);
  return state.scoped && acc.scoped ? acc.scoped : acc;
}

// On-ground inaccuracy in thousandths of a radian: stance base + the movement
// ramp (34 % to 95 % of the weapon's max speed, fourth-root curve). Used by the
// live shot and by the buy-menu readout, so the two cannot disagree.
function groundInaccuracyUnits(acc, uSpeed, stanceBase = acc.stand) {
  let value = stanceBase;
  const lo = acc.speed * CS_MOVE_INACCURACY_START;
  const hi = acc.speed * CS_MOVE_INACCURACY_FULL;
  const f = uSpeed <= lo ? 0 : uSpeed >= hi ? 1 : (uSpeed - lo) / (hi - lo);
  if (f > 0) value += acc.move * Math.pow(f, CS_MOVE_CURVE_EXP);
  return value;
}

// CS:GO inaccuracy in thousandths of a radian. On the ground: stance base + the movement
// ramp + fire/landing penalty. In the air: standing base + at least the jump (apex) penalty
// + a vertical-speed term that is zero near the apex and reaches jumpInit at full jump
// speed (up to 2× when falling fast).
function currentInaccuracyUnits() {
  const acc = activeAccuracy();
  const penalty = player.accPenalty || 0;
  if (!player.onGround) {
    const jumpInit = acc.jumpInit || 0;
    const vz = Math.abs(player.vel.y) * CS_UNITS_PER_METRE;
    const t = jumpInit > 0 && vz > 0 ? clamp((Math.sqrt(vz / CS_JUMP_IMPULSE_UNITS) - 0.25) / 0.75, 0, 2) : 0;
    return acc.stand + Math.max(penalty, acc.jump) + jumpInit * t;
  }
  const uSpeed = Math.hypot(player.vel.x, player.vel.z) * CS_UNITS_PER_METRE;
  return groundInaccuracyUnits(acc, uSpeed, player.crouching ? acc.crouch : acc.stand) + penalty;
}

// Radians for the current shot: the inaccuracy disc radius and the per-pellet spread radius.
function currentSpread() {
  const acc = activeAccuracy();
  return { inaccuracy: currentInaccuracyUnits() * CS_INACCURACY_UNIT, spread: acc.spread * CS_INACCURACY_UNIT };
}

// Buy-menu accuracy readout: the first-shot cone (inaccuracy disc + pellet
// spread) in thousandths of a radian, still, at walk speed and at full run
// speed. Scoped weapons show their scoped accuracy and are marked SCOPED.
function weaponAccuracyReadout(id) {
  const base = accuracyFor(id);
  const scoped = !!base.scoped;
  const acc = base.scoped || base;
  const spread = acc.spread || 0;
  return {
    scoped,
    still: groundInaccuracyUnits(acc, 0) + spread,
    walk: groundInaccuracyUnits(acc, acc.speed * (CS_WALK_SPEED_UNITS / CS_PLAYER_SPEED_UNITS)) + spread,
    run: groundInaccuracyUnits(acc, acc.speed) + spread
  };
}
function formatInaccuracy(value) {
  return value >= 100 ? String(Math.round(value)) : value.toFixed(1);
}

// One draw inside an inaccuracy disc: a random point (right, up in radians) of that radius.
function inaccuracyOffset(radius) {
  if (!(radius > 0)) return { x: 0, y: 0 };
  const r = Math.sqrt(Math.random()) * radius;
  const a = Math.random() * Math.PI * 2;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
}

// Final bullet direction: the shot's inaccuracy offset plus a fresh spread disc for each pellet.
function shotDirection(dir, inacc, spread) {
  let ox = inacc.x;
  let oy = inacc.y;
  if (spread > 0) {
    const r = Math.sqrt(Math.random()) * spread;
    const a = Math.random() * Math.PI * 2;
    ox += Math.cos(a) * r;
    oy += Math.sin(a) * r;
  }
  if (ox === 0 && oy === 0) return dir.clone();
  const right = new THREE.Vector3().crossVectors(dir, camera.up).normalize();
  if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
  const up = new THREE.Vector3().crossVectors(right, dir).normalize();
  return dir.clone().addScaledVector(right, ox).addScaledVector(up, oy).normalize();
}

// Seeded PRNG so every weapon's spray pattern is fixed, like CS:GO's pre-set tables.
function csRandom(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const recoilTables = new Map();
const CS_RECOIL_SWEEP = 16; // shots per left/right sweep of the pattern
const CS_RECOIL_SWEEP_SCALE = 0.8; // keeps the climb strong while the kick sweeps
function recoilTableFor(name) {
  if (recoilTables.has(name)) return recoilTables.get(name);
  const acc = accuracyFor(name);
  const rnd = csRandom(acc.seed);
  const table = [];
  const phase = rnd() * Math.PI * 2;
  let noise = 0;
  for (let i = 0; i < CS_RECOIL_TABLE; i++) {
    // First shots climb almost straight. The kick direction then sweeps left and
    // right across the weapon's angle band in alternating lobes, with seeded
    // noise and phase so every weapon has its own fixed pattern.
    const ramp = clamp((i - 2) / 5, 0, 1);
    noise += ((rnd() * 2 - 1) - noise) * 0.35;
    const sweep = Math.sin(((i - 2) * Math.PI * 2) / CS_RECOIL_SWEEP + phase);
    const dir = clamp((sweep * CS_RECOIL_SWEEP_SCALE + noise * 0.2) * ramp, -1, 1);
    // A small band floor gives weapons with no scripted variance (USP-S,
    // P2000) a slight left/right sway instead of a dead-straight pull.
    const band = Math.max(acc.angleVar, 10);
    const angle = (acc.angle + dir * band) * CS_DEG;
    const mag = Math.max(0, acc.mag + (rnd() * 2 - 1) * acc.magVar);
    table.push({ angle, mag });
  }
  recoilTables.set(name, table);
  return table;
}

function recoilPattern(name, step) {
  const table = recoilTableFor(name);
  const i = ((step % CS_RECOIL_TABLE) + CS_RECOIL_TABLE) % CS_RECOIL_TABLE;
  return table[i];
}

function toast(message, ms = 2200) {
  ui.toast.textContent = message;
  ui.toast.classList.add('on');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => ui.toast.classList.remove('on'), ms);
}

function announceHit(headshot = false, kill = false) {
  const hm = ui.hitmarker;
  if (!hm) return;
  hm.classList.remove('on', 'head', 'kill');
  hm.dataset.headshot = headshot ? 'true' : 'false';
  hm.dataset.kill = kill ? 'true' : 'false';
  void hm.offsetWidth;
  hm.classList.add('on');
  if (kill) hm.classList.add('kill');
  else if (headshot) hm.classList.add('head');
  clearTimeout(announceHit._timer);
  announceHit._timer = setTimeout(() => hm.classList.remove('on', 'head', 'kill'), kill ? 420 : 260);
}

let hitPopTimer = 0;
function showHitPop(info) {
  const el = ui.hitPop;
  if (!el || !info) return;
  const dealt = Math.max(1, Math.round(info.dealt || 0));
  const blocked = Math.max(0, Math.round(info.blocked || 0));
  const label = info.kill ? ' · KILL' : info.headshot ? ' · HEADSHOT' : '';
  el.innerHTML = `<b class="${info.kill ? 'kill' : info.headshot ? 'head' : ''}">+${dealt} DMG${label}</b><span>${blocked} blocked by armor</span>`;
  el.dataset.dmg = String(dealt);
  el.dataset.blocked = String(blocked);
  el.dataset.headshot = info.headshot ? 'true' : 'false';
  el.dataset.kill = info.kill ? 'true' : 'false';
  el.classList.remove('on');
  void el.offsetWidth;
  el.classList.add('on');
  clearTimeout(hitPopTimer);
  hitPopTimer = setTimeout(() => el.classList.remove('on'), 900);
}

let hurtPopTimer = 0;
function showHurtPop(lost, blocked) {
  const el = ui.hurtPop;
  if (!el) return;
  const dmg = Math.max(1, Math.round(lost || 0));
  const arm = Math.max(0, Math.round(blocked || 0));
  el.innerHTML = `<b>−${dmg}</b><span>HP${arm > 0 ? ` · ${arm} blocked` : ''}</span>`;
  el.dataset.dmg = String(dmg);
  el.dataset.blocked = String(arm);
  el.classList.remove('on');
  void el.offsetWidth;
  el.classList.add('on');
  clearTimeout(hurtPopTimer);
  hurtPopTimer = setTimeout(() => el.classList.remove('on'), 1150);
  if (ui.firstVital) {
    ui.firstVital.classList.remove('hit');
    void ui.firstVital.offsetWidth;
    ui.firstVital.classList.add('hit');
    clearTimeout(showHurtPop._flash);
    showHurtPop._flash = setTimeout(() => ui.firstVital.classList.remove('hit'), 420);
  }
}

function feedSideClass(name) {
  if (!name) return '';
  if (name === 'YOU') return state.playerSide === 'T' ? 's-t' : 's-ct';
  if (name === 'T' || name.startsWith('T-')) return 's-t';
  if (name.startsWith('CT')) return 's-ct';
  return '';
}

// Killfeed weapon icons, one shape per weapon family. Knife, grenade, fire
// and C4 kills get their own mark instead of the rifle line.
const FEED_ICONS = {
  rifle: '<path d="M1 6h9l2-2h8V1h3v3h4l2 2h4v3h-5l-1 2h-4v3h-3v-3h-4l-2-2H6V6H1z"/>',
  pistol: '<path d="M7 2h21v5h-3l-1 2h-2l-1 5h-6l-1-5h-3l-1-2H7z"/>',
  smg: '<path d="M2 5h8l2-2h7l2 2h6l2-2h3v3h3v4h-4l-2 3h-5v3h-3v-3H9l-2-2H2z"/>',
  sniper: '<path d="M1 6h7l2-2h9V1h3v3h8l3 3h3v2h-6l-2 2h-5v3h-3v-3H8L6 9H1z"/>',
  shotgun: '<path d="M1 6h11l2-2h6v3h9l2 2h4v3h-6l-2 2h-6v3h-3v-3H7L5 12H1z"/>',
  lmg: '<path d="M1 6h8l2-2h9V2h3v2h6l2 3h4v3h-5l-2 2h-5v3h-3v-3h-8l-2-2H1z"/>',
  knife: '<path d="M2 12l7-5 13-6 11-2-3 5-12 5-9 5-5 1z"/>',
  he: '<circle cx="18" cy="8.5" r="4.6"/><rect x="16" y="1.5" width="4" height="2.6"/><rect x="19.5" y="1.8" width="7" height="1.5"/>',
  fire: '<path d="M18 1c3 4 6 5 6 8.5A6 6 0 0112 9.5C12 6 15 5 18 1z"/><path d="M18 7c1.4 2 2.6 2.5 2.6 4.2A2.6 2.6 0 0115.4 11c0-1.7 1.2-2.2 2.6-4z" fill="#ffd27a"/>',
  c4: '<rect x="9" y="3" width="18" height="8" rx="1"/><rect x="12" y="1.5" width="5" height="2"/><rect x="22" y="5" width="2.4" height="2.4" fill="#ff6a5a"/><path d="M13 6h5v2h-5z" fill="#2a2f2a"/>'
};

function killFeedWeaponInfo(id) {
  if (id && GRENADES[id]) {
    return {
      id,
      name: GRENADES[id].name,
      kind: id === 'he' ? 'he' : (id === 'molotov' || id === 'incendiary') ? 'fire' : 'rifle'
    };
  }
  if (id === 'c4') return { id, name: 'C4 Explosive', kind: 'c4' };
  const def = id && WEAPONS[id];
  if (def) return { id, name: def.name, kind: def.melee ? 'knife' : (def.model || 'pistol') };
  return { id: id || '', name: '', kind: 'rifle' };
}

function addKillFeed(entry, headshot = false, isPlayer = false) {
  const attacker = entry && entry.attacker ? entry.attacker : '?';
  const victim = entry && entry.victim ? entry.victim : '?';
  const weapon = killFeedWeaponInfo(entry && entry.weapon);
  const row = document.createElement('div');
  row.className = 'kf' + (isPlayer ? ' me' : '') + (weapon.kind === 'c4' ? ' bomb' : '');
  const a = feedSideClass(attacker);
  const v = feedSideClass(victim);
  const icon = `<svg class="kf-ico kf-${weapon.kind}" viewBox="0 0 36 14" aria-hidden="true" focusable="false">${FEED_ICONS[weapon.kind] || FEED_ICONS.rifle}</svg>`;
  row.innerHTML = `<b class="${a}">${attacker}</b>${icon}${headshot ? '<span class="hs" title="Headshot">HS</span>' : ''}<span class="vic ${v}">${victim}</span>`;
  row.dataset.weapon = weapon.name;
  row.dataset.kind = weapon.kind;
  row.dataset.headshot = headshot ? 'true' : 'false';
  row.dataset.attacker = attacker;
  row.dataset.victim = victim;
  row.title = weapon.name || '';
  row.setAttribute('aria-label', `${attacker}${weapon.name ? ` with ${weapon.name}` : ''} killed ${victim}${headshot ? ' (headshot)' : ''}`);
  ui.killfeed.prepend(row);
  while (ui.killfeed.children.length > 5) ui.killfeed.lastElementChild.remove();
  setTimeout(() => row.remove(), 5200);
  return row;
}

let hitArcSource = null;
let hitArcTimer = 0;

function updateHitArc() {
  if (!ui.hitArc) return;
  let angle = 0;
  if (hitArcSource) {
    const dx = hitArcSource.x - player.pos.x;
    const dz = hitArcSource.z - player.pos.z;
    if (Math.hypot(dx, dz) > 0.05) {
      const right = dx * Math.cos(player.yaw) - dz * Math.sin(player.yaw);
      const forward = -dx * Math.sin(player.yaw) - dz * Math.cos(player.yaw);
      angle = Math.atan2(right, forward) * 180 / Math.PI;
    }
  }
  ui.hitArc.style.setProperty('--hit-angle', `${angle.toFixed(1)}deg`);
}

function showHitArc(source) {
  const el = ui.hitArc;
  if (!el) return;
  hitArcSource = source && Number.isFinite(source.x) && Number.isFinite(source.z) ? { x: source.x, z: source.z } : null;
  updateHitArc();
  el.classList.remove('on');
  void el.offsetWidth;
  el.classList.add('on');
  clearTimeout(hitArcTimer);
  hitArcTimer = setTimeout(() => {
    el.classList.remove('on');
    hitArcSource = null;
  }, 950);
}

function damagePlayer(amount, source) {
  if (state.god || !player.alive || state.phase !== 'live') return;
  // Bullet tagging: a leg hit slows more and longer than a chest hit, and a
  // rifle hit slows harder than a pistol hit. Fire (ignoreArmor) and HE
  // (armorMult) do not tag.
  if (source && !source.ignoreArmor && typeof source.armorMult !== 'number') {
    const zone = source.zone || (source.lastHeadshot ? 'head' : 'body');
    const tag = tagRule(zone, source.weapon);
    if (tag) {
      if (state.tagSlow <= 0) state.tagScale = 1;
      state.tagSlow = Math.max(state.tagSlow, tag.time);
      state.tagScale = Math.min(state.tagScale || 1, tag.scale);
    }
  }
  const raw = amount;
  let remaining = amount;
  if (source?.lastHeadshot) {
    // A helmet softens headshots; Kevlar alone does not protect the head.
    if (player.helmet) remaining *= 0.55;
  } else if (player.armor > 0 && !source?.ignoreArmor) {
    if (typeof source?.armorMult === 'number') {
      // HE grenade: kevlar cuts health damage to the real armored ratio
      // (57/98 at the centre) and loses armor while it lasts.
      const fullAbsorb = remaining * 0.5;
      const absorbed = Math.min(player.armor, fullAbsorb);
      const frac = fullAbsorb > 0 ? absorbed / fullAbsorb : 0;
      player.armor = Math.max(0, player.armor - absorbed);
      remaining *= 1 - (1 - clamp(source.armorMult, 0, 1)) * frac;
    } else {
      // Kevlar absorbs half of body damage until it runs out.
      const absorbed = Math.min(player.armor, remaining * 0.5);
      player.armor = Math.max(0, player.armor - absorbed);
      remaining -= absorbed;
    }
  }
  const blocked = Math.max(0, raw - remaining);
  const hpBefore = player.health;
  player.health = Math.max(0, player.health - remaining);
  const lost = hpBefore - player.health;
  // Tick who hurt the player this round so assists can be credited on death.
  if (source && source.bot && source.name && source.name !== 'YOU') {
    if (!player.roundDamageBy) player.roundDamageBy = {};
    player.roundDamageBy[source.name] = (player.roundDamageBy[source.name] || 0) + lost;
  }
  state.hurt = clamp(state.hurt + amount / 55 + 0.18, 0, 1);
  if (player.health > 0) audio.hurt();
  showHitArc(source);
  showHurtPop(lost, blocked);
  if (player.health <= 0) killPlayer(source);
  updateVitals();
}

function killPlayer(source) {
  if (!player.alive) return;
  player.alive = false;
  player.health = 0;
  state.deaths++;
  const attacker = source?.name || (state.playerSide === 'T' ? 'CT' : 'T');
  const weapon = source?.weapon || '';
  if (source && source.bot) creditBotKill(source);
  creditAssists(player.roundDamageBy, attacker);
  player.roundDamageBy = {};
  const weaponInfo = killFeedWeaponInfo(weapon);
  state.deathInfo = { attacker, weapon: weaponInfo.name, headshot: !!source?.lastHeadshot };
  player.firing = false;
  player.reloading = 0;
  dropBombFromPlayer('killed');
  dropEquippedWeapons();
  if (ui.pickupPrompt) ui.pickupPrompt.hidden = true;
  player.armor = 0;
  player.helmet = false;
  player.hasKit = false;
  clearGrenadeInventory();
  updateUtilityHud();
  updateAmmo();
  setScoped(false);
  document.exitPointerLock?.();
  ui.deathScreen.hidden = false;
  audio.hurt();
  addKillFeed({ attacker, victim: 'YOU', weapon }, !!source?.lastHeadshot, true);
  updateVitals();
  checkEliminations();
  if (state.phase === 'live') {
    state.spectating = true;
    state.spectateIndex = 0;
    showSpectate();
  }
}

// Alive teammates the player can watch after dying. A and D (or a click)
// cycle through them while the round continues.
function spectateCandidates() {
  return (state.playerSide === 'T' ? tBots : bots).filter((bot) => bot.alive);
}

function currentSpectateTarget() {
  const list = spectateCandidates();
  if (!list.length) return null;
  state.spectateIndex = ((state.spectateIndex % list.length) + list.length) % list.length;
  return list[state.spectateIndex];
}

function updateSpectateHud() {
  const info = state.deathInfo || {};
  if (ui.deathSub) {
    ui.deathSub.textContent = info.attacker
      ? `Killed by ${info.attacker}${info.weapon ? ` · ${info.weapon}` : ''}${info.headshot ? ' · headshot' : ''}`
      : 'You were eliminated';
  }
  if (ui.spectateLabel) {
    const list = spectateCandidates();
    const target = list.length ? list[((state.spectateIndex % list.length) + list.length) % list.length] : null;
    if (target) {
      const weaponName = WEAPONS[target.weapon] ? WEAPONS[target.weapon].name : target.weapon;
      const carried = [];
      if (target.grenades && target.grenades.smoke) carried.push('Smoke');
      if (target.grenades && target.grenades.flash) carried.push('Flashbang');
      if (target.grenades && target.grenades.molotov) carried.push(target.team === 'CT' ? 'Incendiary' : 'Molotov');
      ui.spectateLabel.textContent = `Spectating ${target.name} · ${weaponName} · ${carried.length ? carried.join(', ') : 'no grenades'} · A/D change`;
    } else {
      ui.spectateLabel.textContent = 'No teammates left · watching the site';
    }
  }
}

function cycleSpectate(dir = 1) {
  if (!state.spectating || state.phase !== 'live') return false;
  const list = spectateCandidates();
  if (!list.length) {
    updateSpectateHud();
    return false;
  }
  state.spectateIndex = ((state.spectateIndex + (dir < 0 ? -1 : 1)) % list.length + list.length) % list.length;
  updateSpectateHud();
  return true;
}

function showSpectate() {
  state.spectating = true;
  ui.deathScreen.hidden = false;
  ui.lockHint.hidden = true;
  updateSpectateHud();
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
  if (ui.scopedEdpi) ui.scopedEdpi.textContent = String(scopedEdpiValue());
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
  if (ui.pauseMute) {
    ui.pauseMute.textContent = settings.audio.muted ? 'SOUND MUTED' : 'MUTE SOUND';
    ui.pauseMute.setAttribute('aria-pressed', settings.audio.muted ? 'true' : 'false');
  }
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

let renderBaseW = 1280;
let renderBaseH = 720;
// Low graphics turns off the extra effects as well as the scenery trims: no
// tracers, particles, shell casings or muzzle lights, and no shadows.
let lowFx = false;
let adaptiveScale = 1;
let adaptiveCooldown = 0;
let shadowTick = 0;
const ADAPTIVE_RES = new URLSearchParams(location.search).get('adaptive') !== '0';

function applyCanvasSize() {
  const width = Math.max(320, Math.round(renderBaseW * adaptiveScale));
  const height = Math.max(180, Math.round(renderBaseH * adaptiveScale));
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  gunCamera.aspect = width / height;
  gunCamera.updateProjectionMatrix();
}

function applyRenderSettings() {
  const quality = world.setQuality(settings.video.quality);
  lowFx = settings.video.quality === 'low';
  muzzleShotLight.visible = !lowFx;
  muzzleLight.visible = !lowFx;
  if (lowFx) {
    muzzleShotLight.intensity = 0;
    muzzleLight.intensity = 0;
    flashTime = 0;
    for (const t of tracers) t.mesh.visible = false;
    for (const c of casings) c.mesh.visible = false;
  }
  scene.fog.near = quality.fog[0];
  scene.fog.far = quality.fog[1];
  sunLight.castShadow = quality.shadows !== false;
  sunLight.shadow.autoUpdate = false;
  sunLight.shadow.needsUpdate = true;
  if (renderer.shadowMap) renderer.shadowMap.needsUpdate = true;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const scale = settings.video.renderScale;
  const baseHeight = window.innerHeight * dpr;
  let baseWidth = window.innerWidth * dpr;
  if (settings.video.aspect === 'stretched43') baseWidth = baseHeight * 4 / 3;
  renderBaseW = baseWidth * scale;
  renderBaseH = baseHeight * scale;
  if (!ADAPTIVE_RES) adaptiveScale = 1;
  applyCanvasSize();
  renderer.domElement.style.filter = `brightness(${settings.video.brightness / 100})`;
  updateDisplayInfo();
}

function updateSunShadow() {
  const menu = state.phase === 'menu';
  const cx = menu ? (world.bounds.minX + world.bounds.maxX) / 2 : camera.position.x - Math.sin(camera.rotation.y) * 9;
  const cz = menu ? (world.bounds.minZ + world.bounds.maxZ) / 2 : camera.position.z - Math.cos(camera.rotation.y) * 9;
  sunTarget.position.set(cx, 0, cz);
  sunLight.position.set(cx + SUN_DIR.x * 72, SUN_DIR.y * 72, cz + SUN_DIR.z * 72);
  sunTarget.updateMatrixWorld();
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
  ui.controlsHint.innerHTML = `Desktop only · Mouse + keyboard · Click the map to capture the mouse — if capture is blocked, just move the mouse. ${key('forward')}${key('left')}${key('back')}${key('right')} move · ${key('walk')} walk · ${key('crouch')} crouch · ${key('jump')} jump · <kbd>LMB</kbd> fire · ${key('reload')} reload · ${key('primary')}${key('secondary')}${key('knife')} or <kbd>Wheel</kbd> weapons · ${key('drop')} drop · ${key('grenade')} grenade slot · <kbd>LMB</kbd>/<kbd>RMB</kbd> throw · ${key('plant')} plant/pick up · ${key('inspect')} inspect · ${key('buy')} buy · <kbd>Tab</kbd> scoreboard · <kbd>Esc</kbd> pause`;
}

function updatePlantPrompt() {
  const prompt = ui.plantPrompt && ui.plantPrompt.querySelector('span');
  if (prompt) prompt.innerHTML = `HOLD <kbd>${keyLabel(settings.bindings.plant)}</kbd> TO PLANT`;
}

function updatePickupPrompt() {
  if (!ui.pickupPrompt) return;
  const target = nearestDroppedWeapon();
  const canPlant = state.phase === 'live' && state.playerSide === 'T' && playerCarriesBomb() && !!nearSite();
  const show = !!target && !canPlant && player.alive
    && (state.phase === 'live' || state.phase === 'practice')
    && !state.paused && !state.spectating;
  ui.pickupPrompt.hidden = !show;
  if (!show) return;
  if (ui.pickupName) ui.pickupName.textContent = WEAPONS[target.name].name;
  const key = ui.pickupPrompt.querySelector('kbd');
  if (key) key.textContent = keyLabel(settings.bindings.plant);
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

  const rawBindings = r.bindings && typeof r.bindings === 'object' ? { ...r.bindings } : {};
  // Old builds bound grenades to G and drop to nothing, then swapped them to
  // 4 = grenade / G = drop. Move both old layouts to G = grenade, X = drop.
  if (!rawBindings.drop && rawBindings.grenade === 'KeyG') {
    rawBindings.drop = 'KeyX';
    rawBindings.grenade = DEFAULT_BINDINGS.grenade;
  } else if (rawBindings.grenade === 'Digit4' && rawBindings.drop === 'KeyG') {
    rawBindings.drop = 'KeyX';
    rawBindings.grenade = 'KeyG';
  }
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
  closeScoreboard();
  settingsOpen = true;
  settingsOrigin = origin;
  bindCapture = null;
  if (ui.bindStatus) ui.bindStatus.textContent = '';
  firingHeld = false;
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

function enableFreeLook(message) {
  const wasFreeLook = state.dragLook;
  state.dragLook = true;
  canvas.style.cursor = 'none';
  if (!wasFreeLook && message) toast(message, 3200);
  updateLockHint();
}

function requestLock() {
  if (state.testMode || settingsOpen) return;
  if (pointerLocked()) return;
  if (!canvas.requestPointerLock) {
    enableFreeLook('Mouse capture is unavailable — move the mouse to aim.');
    return;
  }
  try {
    const request = canvas.requestPointerLock();
    if (request && request.catch) {
      request.catch(() => enableFreeLook('Mouse capture was blocked — move the mouse to aim, or reload.'));
    }
  } catch {
    enableFreeLook('Mouse capture was blocked — move the mouse to aim, or reload.');
  }
}

document.addEventListener('pointerlockchange', () => {
  state.locked = pointerLocked();
  canvas.style.cursor = state.locked ? 'none' : '';
  if (state.locked) state.dragLook = false;
  if (!state.locked && state.started && state.phase === 'live' && !state.paused && !state.testMode && !settingsOpen && player.alive && !state.spectating) {
    openPause();
  }
  updateLockHint();
});
document.addEventListener('pointerlockerror', () => {
  enableFreeLook('Mouse capture was blocked — move the mouse to aim, or reload.');
});

document.addEventListener('mousemove', (event) => {
  if (state.paused || settingsOpen) return;
  const active = state.locked || state.dragLook || state.testMode;
  if (!active) return;
  if (state.testMode && !state.locked) return;
  if (state.phase !== 'live' && state.phase !== 'buy' && state.phase !== 'practice') return;
  if (!player.alive) return;
  // Scoped sensitivity follows the zoom level: a tighter zoom turns slower.
  const scoped = state.scoped ? settings.mouse.scopedSens * (camera.fov / DEFAULT_FOV) : 1;
  const factor = 0.0021 * state.sens * scoped;
  player.yaw -= event.movementX * factor;
  const invert = settings.mouse.invertY ? -1 : 1;
  player.pitch = clamp(player.pitch - event.movementY * factor * invert, -1.48, 1.48);
});

canvas.addEventListener('contextmenu', (event) => event.preventDefault());

canvas.addEventListener('mousedown', (event) => {
  if (settingsOpen) return;
  if (state.spectating && event.button === 0) {
    if (state.phase === 'live' && !state.paused) cycleSpectate(1);
    return;
  }
  if (event.button === 2) {
    if (state.grenade) { throwGrenade(true); return; }
    if (player.weapon === 'knife') meleeAttack(true);
    else if (canScope()) toggleScope();
    return;
  }
  if (event.button !== 0) return;
  if (state.paused || (state.phase !== 'live' && state.phase !== 'practice') || !player.alive) return;
  if (!state.locked && !state.testMode && !state.dragLook) {
    requestLock();
    return;
  }
  if (state.grenade) { throwGrenade(false); return; }
  firingHeld = true;
  if (!WEAPONS[player.weapon].auto) tryFire();
});
document.addEventListener('mouseup', () => { firingHeld = false; });

let lastWheelSwitch = 0;
document.addEventListener('wheel', (event) => {
  if (settingsOpen || state.paused || event.ctrlKey || !event.deltaY) return;
  if (state.phase !== 'live' && state.phase !== 'practice') return;
  if (!player.alive || (!state.locked && !state.dragLook && !state.testMode)) return;
  event.preventDefault();
  const now = performance.now();
  if (now - lastWheelSwitch < 180) return;
  lastWheelSwitch = now;
  if (player.weapon === player.primary && player.secondary) switchWeapon('secondary');
  else if (player.weapon === player.secondary && player.primary) switchWeapon('primary');
}, { passive: false });
window.addEventListener('blur', () => { firingHeld = false; clearKeys(); closeScoreboard(); });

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
  if (code === 'Tab' && !event.repeat) {
    if (state.phase === 'live' || state.phase === 'buy' || state.phase === 'roundover') {
      event.preventDefault();
      openScoreboard();
    }
    return;
  }
  if (code === 'KeyQ' && !event.repeat && !state.grenade && canScope()) {
    event.preventDefault();
    toggleScope();
    return;
  }
  if (state.spectating && state.phase === 'live' && !state.paused && !event.repeat) {
    if (code === 'KeyA' || code === 'ArrowLeft') {
      event.preventDefault();
      cycleSpectate(-1);
      return;
    }
    if (code === 'KeyD' || code === 'ArrowRight' || code === 'Space') {
      event.preventDefault();
      cycleSpectate(1);
      return;
    }
  }
  if (state.practice) {
    if (code === 'KeyT' && !event.repeat) {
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
  if (state.phase === 'buy' && !state.paused) {
    const quick = /^Digit([1-9])$/.exec(code);
    if (quick) {
      event.preventDefault();
      if (!event.repeat) quickBuy(Number(quick[1]) - 1);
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
  else if (binding.action === 'knife') switchWeapon('knife');
  else if (binding.action === 'inspect') startInspect();
  else if (binding.action === 'grenade') cycleGrenade();
  else if (binding.action === 'drop') dropActiveWeapon();
  else if (binding.action === 'plant') {
    if (!(state.phase === 'live' && state.playerSide === 'T' && playerCarriesBomb() && nearSite())) tryPickupDroppedWeapon();
  } else if (binding.action === 'buy') toast('Buying is only available between rounds.');
});

document.addEventListener('keyup', (event) => {
  if (event.code === 'Tab') closeScoreboard();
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

function logMoney(amount, reason = '') {
  const delta = Math.round(amount);
  if (!delta) return;
  const label = reason || (delta > 0 ? 'Income' : 'Purchase');
  // The HUD ledger is hidden behind the shop overlay, so mirror every entry
  // inside the buy card while the player is spending.
  const pushRow = (el, cap) => {
    if (!el) return;
    const row = document.createElement('div');
    row.className = 'mf ' + (delta > 0 ? 'up' : 'down');
    row.innerHTML = `<b>${delta > 0 ? '+' : '−'}$${Math.abs(delta)}</b><span></span>`;
    row.querySelector('span').textContent = label;
    row.dataset.amount = String(delta);
    row.dataset.reason = reason;
    el.prepend(row);
    while (el.children.length > cap) el.lastElementChild.remove();
    setTimeout(() => row.remove(), 5200);
  };
  pushRow(ui.moneyFeed, 4);
  pushRow(ui.buyFeed, 3);
  if (ui.money) {
    ui.money.classList.remove('bump');
    void ui.money.offsetWidth;
    ui.money.classList.add('bump');
  }
}

function addMoney(amount, reason = '') {
  const before = state.money;
  state.money = clamp(state.money + Math.round(amount), 0, MAX_MONEY);
  const applied = state.money - before;
  if (applied) logMoney(applied, reason);
  return state.money;
}

function spendMoney(amount, reason = '') {
  const before = state.money;
  state.money = Math.max(0, state.money - Math.round(amount));
  const applied = state.money - before;
  if (applied) logMoney(applied, reason);
  return state.money;
}

// CS:GO KillAward values from the weapon scripts: knife $1500, CZ75-Auto $100,
// AWP $100, P90 $300, other SMGs $600, shotguns $900, everything else $300.
function killRewardFor(name) {
  const def = WEAPONS[name];
  if (!def) return DEFAULT_KILL_REWARD;
  if (def.melee) return 1500;
  if (name === 'cz75') return 100;
  if (def.slot !== 'primary') return DEFAULT_KILL_REWARD;
  if (def.model === 'smg') return name === 'p90' ? 300 : 600;
  if (def.model === 'shotgun') return 900;
  if (name === 'awp') return 100;
  return DEFAULT_KILL_REWARD;
}

function buyZoneCenter() {
  return state.playerSide === 'CT' && world.botSpawns.length ? world.botSpawns[0] : world.spawn;
}

function inBuyZone() {
  const center = buyZoneCenter();
  return Math.hypot(player.pos.x - center.x, player.pos.z - center.z) <= 10;
}

function startInspect() {
  if (state.grenade || !player.alive || settingsOpen || state.paused) return;
  if (state.phase !== 'live' && state.phase !== 'practice') return;
  const def = WEAPONS[player.weapon];
  if (!def || def.melee) return;
  state.inspect = 1;
}

// Cancel the current spray and aim punch so the next shot starts from the top
// of the weapon's pattern. Used when switching weapons or reloading.
function resetSpray() {
  player.recoilPitch = 0;
  player.recoilYaw = 0;
  player.recoilVelPitch = 0;
  player.recoilVelYaw = 0;
  player.recoilIndex = 0;
  player.lastShotAt = -99;
  player.viewKick = 0;
}

function switchWeapon(slot) {
  // A reload is committed: only death stops it. Switching waits for it to end.
  if (player.reloading > 0) return;
  if (state.grenade) exitGrenadeMode();
  let name = null;
  if (slot === 'primary' || slot === 'rifle') name = player.primary;
  else if (slot === 'secondary' || slot === 'pistol') name = player.secondary;
  else if (slot === 'knife' || slot === 'melee') name = 'knife';
  else if (WEAPONS[slot]) name = slot;
  if (!name) {
    toast(slot === 'primary' || slot === 'rifle' ? 'No primary — buy one between rounds.' : 'No sidearm equipped.');
    return;
  }
  if (name !== player.primary && name !== player.secondary && name !== 'knife') return;
  if (player.weapon === name) return;
  setScoped(false);
  player.weapon = name;
  // Switching cancels the current spray: the punch and the pattern index reset,
  // so the next shot starts from the top of the pattern.
  resetSpray();
  player.switching = 0.42;
  player.fireCooldown = Math.max(player.fireCooldown, 0.2);
  state.inspect = 0;
  firingHeld = false;
  audio.switchWeapon();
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

function dropEquippedWeapons() {
  for (const [slot, offset] of [['primary', -0.22], ['secondary', 0.22]]) {
    const name = player[slot];
    if (!name) continue;
    const mag = player.mag[name];
    const reserve = player.reserve[name];
    player[slot] = null;
    player.mag[name] = 0;
    player.reserve[name] = 0;
    spawnDroppedWeapon(name, slot, mag, reserve, player.pos.x + offset, player.pos.z);
  }
}

function removeDroppedWeapon(drop) {
  const index = droppedWeapons.indexOf(drop);
  if (index >= 0) droppedWeapons.splice(index, 1);
  scene.remove(drop.group);
  drop.group.traverse((child) => {
    if (!child.isMesh) return;
    child.geometry?.dispose?.();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    for (const mat of mats) {
      mat?.map?.dispose?.();
      mat?.dispose?.();
    }
  });
}

function clearDroppedWeapons() {
  for (let i = droppedWeapons.length - 1; i >= 0; i--) removeDroppedWeapon(droppedWeapons[i]);
}

function spawnDroppedWeapon(name, slot, mag, reserve, x, z) {
  const def = WEAPONS[name];
  if (!def) return null;
  const model = createWeaponModel(THREE, def.model, { withoutHands: true });
  const group = model.group;
  group.position.set(x, world.groundAt(x, z, 2) + 0.24, z);
  group.rotation.y = rand(0, Math.PI * 2);
  group.scale.setScalar(slot === 'primary' ? 1.05 : 1.15);
  scene.add(group);
  const drop = {
    name,
    slot,
    mag: Math.max(0, Math.round(Number(mag) || 0)),
    reserve: Math.max(0, Math.round(Number(reserve) || 0)),
    autoPickupArmed: false,
    group
  };
  droppedWeapons.push(drop);
  while (droppedWeapons.length > MAX_DROPPED_WEAPONS) removeDroppedWeapon(droppedWeapons[0]);
  return drop;
}

function dropBotWeapon(bot) {
  const fallback = bot.team === 'T' ? 'rifle' : 'm4a4';
  const name = bot.weapon && WEAPONS[bot.weapon] && sideAllowsWeapon(bot.weapon, bot.team) ? bot.weapon : fallback;
  const def = WEAPONS[name];
  spawnDroppedWeapon(name, def.slot, def.magSize, def.reserveMax, bot.pos.x, bot.pos.z);
}

function nearestDroppedWeapon() {
  let best = null;
  let bestDist = DROP_PICKUP_RADIUS;
  for (const drop of droppedWeapons) {
    const distance = Math.hypot(player.pos.x - drop.group.position.x, player.pos.z - drop.group.position.z);
    if (distance < bestDist) {
      best = drop;
      bestDist = distance;
    }
  }
  return best;
}

function autoPickupDroppedWeapon() {
  if (!player.alive || player.reloading > 0 || (state.phase !== 'live' && state.phase !== 'practice') || state.paused || state.spectating) return;
  for (const drop of droppedWeapons) {
    const distance = Math.hypot(player.pos.x - drop.group.position.x, player.pos.z - drop.group.position.z);
    if (distance > AUTO_PICKUP_ARM_RADIUS) {
      drop.autoPickupArmed = true;
      continue;
    }
    if (!drop.autoPickupArmed || distance > AUTO_PICKUP_RADIUS || player[drop.slot]) continue;
    removeDroppedWeapon(drop);
    player[drop.slot] = drop.name;
    player.mag[drop.name] = drop.mag;
    player.reserve[drop.name] = drop.reserve;
    setHeldWeapon(drop.name);
    audio.uiClick();
    toast(`Picked up ${WEAPONS[drop.name].name}.`, 1200);
    return;
  }
}

function setHeldWeapon(name) {
  exitGrenadeMode();
  player.weapon = name;
  resetSpray();
  player.reloading = 0;
  state.inspect = 0;
  player.switching = 0.35;
  player.fireCooldown = Math.max(player.fireCooldown, 0.2);
  firingHeld = false;
  setScoped(false);
  updateAmmo();
  updateViewmodelWeapon();
}

function dropActiveWeapon() {
  if (!player.alive || (state.phase !== 'live' && !state.practice) || state.paused) return false;
  if (player.reloading > 0) return false;
  if (state.grenade) exitGrenadeMode();
  if (player.weapon === 'knife') {
    toast('You cannot drop your knife.', 1400);
    return false;
  }
  const slot = player.weapon === player.primary ? 'primary' : player.weapon === player.secondary ? 'secondary' : null;
  if (!slot) {
    toast('Nothing to drop.', 1400);
    return false;
  }
  const other = slot === 'primary' ? player.secondary : player.primary;
  if (!other) {
    toast('Cannot drop your only weapon.', 1600);
    return false;
  }
  const name = player[slot];
  const mag = player.mag[name];
  const reserve = player.reserve[name];
  player[slot] = null;
  if (player.paid) player.paid[slot] = 0;
  player.mag[name] = 0;
  player.reserve[name] = 0;
  spawnDroppedWeapon(name, slot, mag, reserve, player.pos.x, player.pos.z);
  setHeldWeapon(other);
  audio.uiClick();
  toast(`Dropped ${WEAPONS[name].name}.`, 1500);
  return true;
}

function tryPickupDroppedWeapon() {
  if (!player.alive || player.reloading > 0 || (state.phase !== 'live' && !state.practice) || state.paused || state.spectating) return false;
  const target = nearestDroppedWeapon();
  if (!target) return false;
  const current = player[target.slot];
  const oldMag = current ? player.mag[current] : 0;
  const oldReserve = current ? player.reserve[current] : 0;
  if (current) {
    player.mag[current] = 0;
    player.reserve[current] = 0;
  }
  removeDroppedWeapon(target);
  if (current) spawnDroppedWeapon(current, target.slot, oldMag, oldReserve, player.pos.x, player.pos.z);
  player[target.slot] = target.name;
  if (player.paid) player.paid[target.slot] = 0;
  player.mag[target.name] = target.mag;
  player.reserve[target.name] = target.reserve;
  setHeldWeapon(target.name);
  audio.uiClick();
  toast(`Picked up ${WEAPONS[target.name].name}.`, 1500);
  return true;
}

function clearGrenadeInventory() {
  for (const key of Object.keys(player.grenades)) player.grenades[key] = 0;
  state.grenade = null;
  state.grenadeWindup = null;
}

function totalGrenades() {
  return Object.values(player.grenades).reduce((sum, count) => sum + count, 0);
}

let lastTouchGrenadeKey = '';

function updateGrenadeTouchButton() {
  if (!ui.btnGrenade) return;
  const selected = selectedGrenade();
  const types = availableGrenadeTypes();
  const usable = player.alive && (state.phase === 'live' || state.phase === 'practice') && !state.paused;
  const key = `${selected || ''}|${types.join(',')}|${usable ? 1 : 0}|${state.grenadeWindup ? 1 : 0}`;
  if (key === lastTouchGrenadeKey) return;
  lastTouchGrenadeKey = key;
  if (selected) {
    ui.btnGrenade.classList.add('active');
    if (ui.btnGrenadeLabel) ui.btnGrenadeLabel.textContent = state.grenadeWindup ? 'THROWING' : `THROW ${GRENADES[selected].short}`;
    ui.btnGrenade.setAttribute('aria-label', `Throw ${GRENADES[selected].name}`);
  } else if (types.length) {
    ui.btnGrenade.classList.remove('active');
    if (ui.btnGrenadeLabel) ui.btnGrenadeLabel.textContent = `SELECT ${GRENADES[types[0]].short}`;
    ui.btnGrenade.setAttribute('aria-label', 'Select grenade');
  } else {
    ui.btnGrenade.classList.remove('active');
    if (ui.btnGrenadeLabel) ui.btnGrenadeLabel.textContent = 'NO NADES';
    ui.btnGrenade.setAttribute('aria-label', 'No grenades');
  }
  ui.btnGrenade.disabled = !usable || (!selected && !types.length) || !!state.grenadeWindup;
}

// One phone button does both steps: tap to select a grenade, tap again to throw.
function touchGrenadeTap() {
  if (!player.alive || state.paused || (state.phase !== 'live' && state.phase !== 'practice')) return false;
  if (state.grenadeWindup) return false;
  if (!selectedGrenade()) return cycleGrenade();
  return throwGrenade(false);
}

function updateUtilityHud() {
  updateGrenadeTouchButton();
  if (!ui.grenadeHud) return;
  const selected = selectedGrenade();
  const carried = Object.entries(player.grenades)
    .filter(([, count]) => count > 0)
    .map(([key, count]) => {
      const label = count > 1 ? `${GRENADES[key].short}×${count}` : GRENADES[key].short;
      return key === selected ? `[${label}]` : label;
    });
  ui.grenadeHud.textContent = carried.length ? carried.join(' · ') : '';
  ui.grenadeHud.hidden = carried.length === 0;
  ui.ammoBox?.classList.toggle('grenade-mode', !!selected);
}

function reload() {
  if (state.grenade || !player.alive || player.reloading > 0 || player.switching > 0) return;
  const w = WEAPONS[player.weapon];
  const mag = player.mag[player.weapon];
  const reserve = player.reserve[player.weapon];
  if (mag >= w.magSize || reserve <= 0) return;
  // Reloading cancels the current spray so the first shot after it starts from
  // the top of the pattern.
  resetSpray();
  player.reloading = w.reload;
  ui.ammoBox.classList.add('reloading');
  audio.reload(w.reload);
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

function playerNoise(position, radius) {
  // The player's noise goes to the enemy team only: T noises alert CT bots,
  // CT noises alert T bots.
  if (state.playerSide === 'T') noise(position, radius);
  else tNoise(position, radius);
}

function sideForRound(round) {
  if (round <= 12) return 'T';
  if (round <= REGULATION_ROUNDS) return 'CT';
  // Overtime: stay on the second-half side for 3 rounds, then swap every 3.
  return Math.floor((round - 25) / 3) % 2 === 0 ? 'CT' : 'T';
}

function enemyBotsForPlayer() {
  return state.playerSide === 'T' ? bots : tBots;
}

function allyBotsForPlayer() {
  return state.playerSide === 'T' ? tBots : bots;
}

function teamAlive(team) {
  if (state.playerSide === team && player.alive) return true;
  return (team === 'T' ? tBots : bots).some((bot) => bot.alive);
}

function defaultPistol() {
  // CS:GO pistol rounds: Terrorists start with the Glock-18, CTs with the USP-S.
  return state.playerSide === 'CT' ? 'pistol' : 'glock';
}

function sideAllowsWeapon(id, side) {
  const def = WEAPONS[id];
  if (!def) return false;
  return !def.side || def.side === side;
}

function sideLockedWeapon(id) {
  return !sideAllowsWeapon(id, state.playerSide);
}

// Take any weapon the player's current side cannot buy out of the inventory.
// The refund is the money the player actually paid for it (a found weapon or
// free starter pistol adds 0).
function collectSideRestrictedWeapons() {
  const removed = [];
  let refund = 0;
  for (const slot of ['primary', 'secondary']) {
    const id = player[slot];
    if (!id || sideAllowsWeapon(id, state.playerSide)) continue;
    const paid = Math.max(0, Math.round(player.paid?.[slot] || 0));
    removed.push({
      id, slot, refund: paid,
      mag: Math.max(0, Math.round(player.mag[id] || 0)),
      reserve: Math.max(0, Math.round(player.reserve[id] || 0))
    });
    player.mag[id] = 0;
    player.reserve[id] = 0;
    refund += paid;
    player[slot] = null;
    if (player.paid) player.paid[slot] = 0;
  }
  return { removed, refund };
}

function dropCollectedWeapons(removed, x, z) {
  for (const item of removed) {
    const def = WEAPONS[item.id];
    if (!def || def.melee) continue;
    spawnDroppedWeapon(item.id, item.slot, item.mag, item.reserve, x + rand(-0.6, 0.6), z + rand(-0.6, 0.6));
  }
}

// Side-restricted Molotov / Incendiary cannot stay after a side swap. Remove
// them and refund the price.
function collectSideRestrictedGrenades() {
  const removed = [];
  let refund = 0;
  for (const id of Object.keys(GRENADES)) {
    const count = player.grenades[id] || 0;
    if (!count || sideAllowsGrenade(id, state.playerSide)) continue;
    const value = count * (GRENADES[id].price || 0);
    removed.push({ id, count, refund: value });
    refund += value;
    player.grenades[id] = 0;
  }
  if (removed.length) {
    state.grenadeWindup = null;
    state.grenade = selectedGrenade() || availableGrenadeTypes()[0] || null;
    updateUtilityHud();
    updateAmmo();
  }
  return { removed, refund };
}

// Fix the loadout after a side change that does not reset the loadout (for
// example the overtime side swap). Drops are spawned by the caller after the
// new buy phase clears old ground drops.
function fixPlayerLoadoutAfterSideSwap() {
  const { removed, refund } = collectSideRestrictedWeapons();
  const nades = collectSideRestrictedGrenades();
  if (!removed.length && !nades.removed.length) return { removed, refund: 0, nades: [] };
  if (removed.length) {
    const starter = defaultPistol();
    if (!player.secondary) {
      player.secondary = starter;
      fillWeapon(starter);
    }
    const validWeapon = player.weapon && sideAllowsWeapon(player.weapon, state.playerSide)
      && (player.weapon === 'knife' || player.weapon === player.primary || player.weapon === player.secondary);
    if (!validWeapon) {
      const nextWeapon = player.primary || player.secondary || starter;
      player.weapon = nextWeapon;
      fillWeapon(nextWeapon);
      equipWeapon(nextWeapon);
    }
  }
  finishBuy();
  return { removed, refund: refund + nades.refund, nades: nades.removed };
}

function playerScoreDiff() {
  return state.playerSide === 'T' ? state.scoreT - state.scoreCT : state.scoreCT - state.scoreT;
}

function resetLoadoutForHalf() {
  // CS:GO matches start each half and each overtime half from pistols and the
  // half's start money, with no carried weapons, armor, kit or grenades.
  const starter = defaultPistol();
  player.primary = null;
  player.secondary = starter;
  player.weapon = starter;
  player.paid = { primary: 0, secondary: 0 };
  player.armor = 0;
  player.helmet = false;
  player.hasKit = false;
  resetAmmo();
  fillWeapon(starter);
  clearGrenadeInventory();
}

function halfLabel() {
  if (state.round <= 12) return 'HALF 1';
  if (state.round <= REGULATION_ROUNDS) return 'HALF 2';
  return `OT ${Math.max(1, state.otPeriod || 1)}`;
}

function roundLabelText() {
  return `ROUND ${state.round} · ${halfLabel()}`;
}

function meleeAttack(heavy) {
  if (!player.alive || (state.phase !== 'live' && state.phase !== 'practice') || state.paused) return;
  if (player.switching > 0 || player.fireCooldown > 0) return;
  const angles = aimAngles();
  const dir = forwardFrom(angles.yaw, angles.pitch);
  const origin = camera.position.clone();
  const enemies = enemyBotsForPlayer();
  const enemyKey = state.playerSide === 'T' ? 'botIndex' : 'tBotIndex';
  for (const bot of enemies) if (bot.alive) bot.model.group.updateMatrixWorld(true);
  const ray = new THREE.Raycaster(origin, dir, 0.1, WEAPONS.knife.range);
  const groups = enemies.filter((bot) => bot.alive).map((bot) => bot.model.group);
  const hit = ray.intersectObjects(groups, true)[0];
  player.fireCooldown = heavy ? 0.9 : 0.42;
  firingHeld = false;
  audio.uiClick();
  if (!hit) return;
  let node = hit.object;
  let index = null;
  while (node) {
    if (node.userData && Number.isInteger(node.userData[enemyKey])) { index = node.userData[enemyKey]; break; }
    node = node.parent;
  }
  const bot = index === null ? null : enemies[index];
  if (!bot || !bot.alive) return;
  const dx = player.pos.x - bot.pos.x;
  const dz = player.pos.z - bot.pos.z;
  const len = Math.hypot(dx, dz) || 1;
  const behind = (Math.sin(bot.yaw) * dx + Math.cos(bot.yaw) * dz) / len < -0.35;
  const damage = behind ? 200 : heavy ? 65 : 40;
  state.inspect = 0;
  const meleeSource = { name: 'YOU', x: player.pos.x, z: player.pos.z, team: state.playerSide, weapon: 'knife' };
  const meleeResult = state.playerSide === 'T'
    ? damageBot(bot, damage, false, meleeSource)
    : damageTBot(bot, damage, false, meleeSource);
  spawnImpact(hit.point, false, null, 'flesh');
  audio.hit(behind);
  announceHit(behind, !!(meleeResult && meleeResult.killed));
  if (meleeResult) showHitPop({ dealt: meleeResult.dealt, blocked: meleeResult.blocked, headshot: false, kill: meleeResult.killed });
}

// Weapon classes each get their own gunshot voice.
function shotKindFor(name, def) {
  const w = def || WEAPONS[name];
  if (!w) return 'rifle';
  if (w.model === 'pistol') return 'pistol';
  if (w.model === 'smg') return 'smg';
  if (w.model === 'sniper') return name === 'awp' ? 'awp' : 'sniper';
  if (w.model === 'shotgun') return 'shotgun';
  return 'rifle';
}

function tryFire() {
  if (!player.alive || (state.phase !== 'live' && state.phase !== 'practice') || state.paused) return;
  if (state.grenade) { throwGrenade(false); return; }
  if (player.switching > 0 || player.reloading > 0) return;
  if (player.fireCooldown > 0) return;
  const name = player.weapon;
  const w = WEAPONS[name];
  if (w.melee) { meleeAttack(false); return; }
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
  const shotKind = shotKindFor(name, w);
  audio.shot(shotKind);
  playerNoise(player.pos, w.model === 'sniper' ? 70 : w.model === 'shotgun' ? 52 : 46);
  flashTime = 0.055;
  const vm = viewmodelFor(name);
  vm.kick = Math.min(1.35, vm.kick + 0.9);
  muzzleLight.intensity = 6;
  const fireFwd = forwardFrom(player.yaw, player.pitch);
  muzzleShotLight.position.copy(camera.position).addScaledVector(fireFwd, 0.85).addScaledVector(rightFrom(player.yaw), 0.14);
  muzzleShotLight.position.y -= 0.12;
  if (!lowFx) muzzleShotLight.intensity = 30;
  ejectCasing();
  if (w.model === 'sniper' || w.model === 'shotgun') state.shake = Math.max(state.shake, 0.16);

  const angles = bulletAngles();
  const baseDir = forwardFrom(angles.yaw, angles.pitch);
  const accNow = activeAccuracy(name);
  const cone = currentSpread();
  const inacc = inaccuracyOffset(cone.inaccuracy);
  player.lastShotAt = state.time;
  // CS:GO recoil index: the pattern entry is the integer part; the index then grows by one
  // and decays as a float after the shot cycle (see updatePlayer), so taps return to the
  // start of the pattern while a held spray walks up the weapon's fixed pattern.
  const pattern = recoilPattern(name, Math.floor(player.recoilIndex + 1e-4));
  player.recoilIndex += 1;
  // CS:GO aim punch: the shot adds velocity from the pattern (unit kick; bullets use ×2,
  // the camera shows 0.45 of the bullet offset).
  player.recoilVelPitch = (player.recoilVelPitch || 0) + Math.cos(pattern.angle) * pattern.mag * CS_DEG;
  player.recoilVelYaw = (player.recoilVelYaw || 0) - Math.sin(pattern.angle) * pattern.mag * CS_DEG;
  player.viewKick = 1;
  // Fire penalty grows with every shot and fades over recovery time (faster crouched).
  player.accPenalty = (player.accPenalty || 0) + accNow.fire;

  const origin = camera.position.clone();
  const maxDist = w.range || WEAPON_DEFAULTS.range;
  const pellets = Math.max(1, Math.round(w.pellets || 1));
  const budget = Math.max(0, w.penetration || 0);
  const muzzle = new THREE.Vector3(0.18, -0.12, -0.5).applyMatrix4(camera.matrixWorld);
  for (const bot of enemyBotsForPlayer()) if (bot.alive) bot.model.group.updateMatrixWorld(true);
  for (const target of targets) target.group.updateMatrixWorld(true);
  let anyBotHit = false;
  let anyHeadshot = false;
  let anyKill = false;
  let shotDealt = 0;
  let shotBlocked = 0;
  let anyTargetHit = false;

  for (let pellet = 0; pellet < pellets; pellet++) {
    const dir = shotDirection(baseDir, inacc, cone.spread);
    // Wall penetration: trace the bullet through wall cells and props. The
    // bullet stops when its penetration budget is used up, so bots behind a
    // thin wall can be hit through it with reduced damage.
    const trace = world.traceBullet(origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, maxDist, budget);
    const reach = trace.stopDist;
    const impactPoint = (t) => new THREE.Vector3(origin.x + dir.x * t, origin.y + dir.y * t, origin.z + dir.z * t);

    const ray = new THREE.Raycaster(origin, dir, 0.1, reach);
    const enemies = enemyBotsForPlayer();
    const enemyKey = state.playerSide === 'T' ? 'botIndex' : 'tBotIndex';
    const groups = enemies.filter((b) => b.alive).map((b) => b.model.group);
    const hits = ray.intersectObjects(groups, true);
    let botHit = null;
    let botDistance = Infinity;
    for (const hit of hits) {
      let node = hit.object;
      let index = null;
      while (node) {
        if (node.userData && Number.isInteger(node.userData[enemyKey])) { index = node.userData[enemyKey]; break; }
        node = node.parent;
      }
      if (index === null) continue;
      const bot = enemies[index];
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
        const plateRay = new THREE.Raycaster(origin, dir, 0.1, reach);
        const plateHits = plateRay.intersectObjects(plates, true);
        if (plateHits.length) targetHit = plateHits[0];
      }
    }

    let end;
    let hitDistance = Infinity;
    if (botHit && botDistance <= reach) {
      end = botHit.point;
      hitDistance = botDistance;
    } else if (targetHit) {
      end = targetHit.point;
      hitDistance = targetHit.distance;
    } else if (trace.impacts.length) {
      end = impactPoint(trace.impacts[0].t);
    } else {
      end = origin.clone().addScaledVector(dir, Math.min(140, reach));
    }
    spawnTracer(muzzle, end);

    for (const imp of trace.impacts) {
      if (imp.t < hitDistance - 0.05) {
        spawnImpact(impactPoint(imp.t), false, null, imp.wall ? 'wall' : (imp.box && imp.box.kind === 'metal' ? 'metal' : 'wood'));
      }
    }

    if (botHit) {
      const zone = botHit.zone;
      const mult = zone === 'head' ? w.headMult : zone === 'legs' ? w.legMult : 1;
      const falloffStart = w.model === 'shotgun' ? 8 : 35;
      const falloffRate = w.model === 'shotgun' ? 0.02 : 0.0018;
      const falloffFloor = w.model === 'shotgun' ? 0.35 : 0.6;
      const falloff = clamp(1 - Math.max(0, botDistance - falloffStart) * falloffRate, falloffFloor, 1);
      const wallCost = trace.costAt(botDistance);
      const wallMult = clamp(1 - wallCost * 0.55, 0.25, 1);
      const hitDamage = w.damage * mult * falloff * wallMult;
      const hitSource = { name: 'YOU', x: player.pos.x, z: player.pos.z, team: state.playerSide, zone, weapon: name };
      const hitResult = state.playerSide === 'T'
        ? damageBot(botHit.bot, hitDamage, zone === 'head', hitSource)
        : damageTBot(botHit.bot, hitDamage, zone === 'head', hitSource);
      if (hitResult) {
        shotDealt += hitResult.dealt;
        shotBlocked += hitResult.blocked;
        if (hitResult.killed) anyKill = true;
      }
      spawnImpact(botHit.point, zone === 'head', null, 'flesh');
      anyBotHit = true;
      if (zone === 'head') anyHeadshot = true;
    } else if (targetHit) {
      let node = targetHit.object;
      let index = null;
      while (node) {
        if (node.userData && Number.isInteger(node.userData.targetIndex)) { index = node.userData.targetIndex; break; }
        node = node.parent;
      }
      if (index !== null) registerTargetHit(targetHit.point, index);
      const targetNormal = targetHit.face ? targetHit.face.normal.clone().transformDirection(targetHit.object.matrixWorld) : null;
      spawnImpact(targetHit.point, false, targetNormal, 'metal');
      anyTargetHit = true;
    }
  }

  if (anyBotHit) {
    state.hits++;
    announceHit(anyHeadshot, anyKill);
    audio.hit(anyHeadshot);
    showHitPop({ dealt: shotDealt, blocked: shotBlocked, headshot: anyHeadshot, kill: anyKill });
  } else if (anyTargetHit) {
    state.rangeHits++;
    announceHit(false);
    audio.hit(false);
  }
  if (state.practice && rangeDrill.active && !anyTargetHit && !anyBotHit) {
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
  const tagScale = state.tagSlow > 0 ? (state.tagScale || 0.55) : 1;
  // Real CS:GO weapon move speeds (MaxPlayerSpeed, and the scoped speed for scoped guns).
  const accState = activeAccuracy(player.weapon);
  const maxSpeed = PLAYER.speed * ((accState.speed || CS_PLAYER_SPEED_UNITS) / CS_PLAYER_SPEED_UNITS);
  const baseSpeed = player.crouching
    ? maxSpeed * (CS_CROUCH_SPEED_UNITS / CS_PLAYER_SPEED_UNITS)
    : keys.ShiftLeft ? maxSpeed * (CS_WALK_SPEED_UNITS / CS_PLAYER_SPEED_UNITS) : maxSpeed;
  const targetSpeed = baseSpeed * tagScale;
  state.tagSlow = Math.max(0, state.tagSlow - dt);
  if (state.tagSlow <= 0) state.tagScale = 1;
  const accel = player.onGround ? PLAYER.accel : PLAYER.airAccel;
  const targetX = wish.x * targetSpeed;
  const targetZ = wish.z * targetSpeed;
  const curSpeed = Math.hypot(player.vel.x, player.vel.z);
  const opposing = player.onGround && moving && curSpeed > 0.05
    && (wish.x * player.vel.x + wish.z * player.vel.z) / curSpeed < -0.15;
  if (opposing) {
    // Counter-strafe: the opposite key brakes hard, so a short tap brings the
    // player to a stop at once and the next shot is accurate.
    const drop = PLAYER.counterStrafe * dt;
    if (drop >= curSpeed) {
      player.vel.x = 0;
      player.vel.z = 0;
    } else {
      const k = (curSpeed - drop) / curSpeed;
      player.vel.x *= k;
      player.vel.z *= k;
    }
  } else {
    const k = clamp(accel * dt / Math.max(1, targetSpeed), 0, 1);
    player.vel.x = lerp(player.vel.x, targetX, k);
    player.vel.z = lerp(player.vel.z, targetZ, k);
  }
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
    if (!player.onGround) {
      const fell = (player.airTime || 0) > 0.05;
      const fallSpeed = Math.max(0, -player.vel.y);
      player.airTime = 0;
      if (fell) {
        // Soft landing: a quiet thud that scales with the fall speed and a small
        // view dip. There is no fall damage in CS:GO.
        if (fallSpeed > 2.5) {
          audio.land(clamp((fallSpeed - 1.5) / 10, 0.25, 1));
          player.landDip = Math.min(0.11, 0.012 + fallSpeed * 0.011);
          player.landVel = 0;
        }
        // CS:GO landing inaccuracy joins the fire/air penalty and fades over recovery time.
        player.accPenalty = (player.accPenalty || 0) + activeAccuracy(player.weapon).land;
      }
    }
    feet = ground;
    player.vel.y = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
    player.airTime = (player.airTime || 0) + dt;
  }
  player.pos.y = feet;
  // Landing view dip: a small spring that settles in about a quarter second.
  if (player.landDip || player.landVel) {
    player.landVel += (-player.landDip * 170 - player.landVel * 26) * dt;
    player.landDip += player.landVel * dt;
    if (Math.abs(player.landDip) < 0.0002 && Math.abs(player.landVel) < 0.002) {
      player.landDip = 0;
      player.landVel = 0;
    }
  }

  const eyeTarget = player.crouching ? PLAYER.crouchEye : PLAYER.eye;
  player.eye = lerp(player.eye, eyeTarget, clamp(dt * 10, 0, 1));

  const horizSpeed = Math.hypot(player.vel.x, player.vel.z);
  if (player.onGround && horizSpeed > 0.4) {
    player.bob += dt * (6 + horizSpeed * 1.3);
    player.stepDist += horizSpeed * dt;
    if (player.stepDist > (player.crouching ? 2.8 : keys.ShiftLeft ? 2.6 : 2.1)) {
      player.stepDist = 0;
      // Crouch-walking is slow and quiet: a soft step the enemy bots cannot hear.
      audio.footstep(horizSpeed > 4 && !player.crouching && !keys.ShiftLeft, {
        surface: footstepSurfaceAt(player.pos.x, player.pos.z, player.pos.y),
        quiet: player.crouching
      });
      const footRadius = player.crouching ? 0 : keys.ShiftLeft ? 8 : 16;
      if (footRadius > 0) playerNoise(player.pos, footRadius);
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
  if (state.grenadeWindup) {
    state.grenadeWindup.t += dt;
    if (state.grenadeWindup.t >= state.grenadeWindup.duration) {
      const windup = state.grenadeWindup;
      state.grenadeWindup = null;
      releaseGrenadeThrow(windup);
    }
  }

  // CS:GO aim punch: the kick velocity integrates, then decays at weapon_recoil_vel_decay
  // (4.5/s); the punch decays exponentially (weapon_recoil_decay2_exp 8/s) and linearly
  // (weapon_recoil_decay2_lin 18 deg/s).
  player.recoilPitch += player.recoilVelPitch * dt;
  player.recoilYaw += player.recoilVelYaw * dt;
  const velDecay = Math.exp(-CS_RECOIL_VEL_DECAY * dt);
  player.recoilVelPitch *= velDecay;
  player.recoilVelYaw *= velDecay;
  const punchLen = Math.hypot(player.recoilPitch, player.recoilYaw);
  if (punchLen > 0) {
    const nextLen = Math.max(0, punchLen * Math.exp(-CS_RECOIL_DECAY_EXP * dt) - (CS_RECOIL_DECAY_LIN * CS_DEG) * dt);
    const punchScale = nextLen / punchLen;
    player.recoilPitch *= punchScale;
    player.recoilYaw *= punchScale;
  }
  // CS:GO accuracy penalty: in the air the weapon's jump (apex) penalty is the floor and it
  // lingers after landing; recovery is 4× slower in the air and faster crouched on the ground.
  if (!player.onGround && accState.jump > (player.accPenalty || 0)) player.accPenalty = accState.jump;
  const recovery = Math.max(0.01, !player.onGround ? accState.recCrouch * CS_AIR_RECOVERY_MULT : player.crouching ? accState.recCrouch : accState.recStand);
  player.accPenalty = (player.accPenalty || 0) * Math.exp(-dt * Math.LN10 / recovery);
  if (player.accPenalty < 1e-4) player.accPenalty = 0;
  // CS:GO recoil index: decays toward 0 after cycle time × 1.1 at ln(10) × 2/s.
  const cycle = 60 / ((WEAPONS[player.weapon] && WEAPONS[player.weapon].rpm) || 600);
  if (player.recoilIndex > 0 && state.time > (player.lastShotAt ?? -99) + cycle * CS_RECOIL_INDEX_DELAY) {
    player.recoilIndex *= Math.exp(-dt * CS_RECOIL_INDEX_DECAY);
    if (player.recoilIndex < 0.01) player.recoilIndex = 0;
  }

  if (WEAPONS[player.weapon]?.auto && firingHeld && !state.paused && !state.grenade) tryFire();

  if (state.phase === 'live' && state.playerSide === 'T') {
    const planting = bomb.state === 'planting' && bomb.planter === 'player';
    if (keys.KeyE && (player.hasBomb || planting)) tryPlant(dt);
    else if (planting) cancelBombPlant('player', 'released the plant key');
  }

  updateCamera(dt);
  updateCrosshair();
}

function updateCamera(dt) {
  const eyeY = player.pos.y + player.eye + Math.sin(player.bob * 2) * 0.022 + (player.viewKick || 0) * -0.01 - (player.landDip || 0);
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
    const mate = currentSpectateTarget();
    if (mate) {
      // Watch an alive teammate from behind the shoulder; bots face (sin yaw, cos yaw).
      const fx = Math.sin(mate.yaw);
      const fz = Math.cos(mate.yaw);
      const baseY = mate.pos.y || 0;
      camera.position.set(mate.pos.x - fx * 3.3, baseY + 2.35, mate.pos.z - fz * 3.3);
      camera.lookAt(mate.pos.x + fx * 3.4, baseY + 1.35, mate.pos.z + fz * 3.4);
    } else {
      const point = bomb.state === 'planted' ? new THREE.Vector3(bomb.x, 0, bomb.z) : new THREE.Vector3(world.spawn.x, 0, world.spawn.z);
      const t = state.time * 0.35;
      camera.position.set(point.x + Math.cos(t) * 7.5, 6.4, point.z + Math.sin(t) * 7.5);
      camera.lookAt(point.x, 0.4, point.z);
    }
  }

  // Muzzle light sits in front of the barrel and dies away in about 0.06 s.
  const fwd = forwardFrom(player.yaw, player.pitch);
  muzzleShotLight.position.copy(camera.position).addScaledVector(fwd, 0.85).addScaledVector(rightFrom(player.yaw), 0.14);
  muzzleShotLight.position.y -= 0.12;
  muzzleShotLight.intensity = Math.max(0, muzzleShotLight.intensity - dt * 520);

  applyViewmodelPalette();
  // Viewmodel: idle sway, walk bob, recoil kick, reload and switch animation.
  const currentModel = WEAPONS[player.weapon]?.model;
  const vm = viewmodels[currentModel] || viewmodels.rifle;
  const grenade = selectedGrenade();
  const speed = Math.hypot(player.vel.x, player.vel.z);
  const bobAmp = settings.viewmodel.bob && player.onGround ? Math.min(1, speed / 5.1) : 0;
  const t = state.time;
  const swayX = Math.cos(player.bob) * 0.014 * bobAmp + Math.sin(t * 1.25) * 0.0022;
  const swayY = Math.abs(Math.sin(player.bob)) * 0.011 * bobAmp + Math.sin(t * 1.7 + 0.8) * 0.0016;
  const swayR = Math.cos(player.bob) * 0.012 * bobAmp + Math.sin(t * 1.1) * 0.003;
  if (grenade) {
    grenadeViewmodel.bodyMaterial.color.setHex(GRENADE_COLORS[grenade]);
    const side = settings.viewmodel.hand === 'left' ? -1 : 1;
    const scale = 0.62 * settings.viewmodel.scale / 100;
    // Short wind-up: pull the grenade back, then whip it forward on release.
    let windT = 0;
    let releaseT = 0;
    let underhand = false;
    if (state.grenadeWindup) {
      const p = clamp(state.grenadeWindup.t / state.grenadeWindup.duration, 0, 1);
      underhand = state.grenadeWindup.underhand;
      windT = p < 0.68 ? Math.sin((p / 0.68) * Math.PI * 0.5) : 1 - (p - 0.68) / 0.32;
      releaseT = p > 0.68 ? (p - 0.68) / 0.32 : 0;
    }
    grenadeViewmodel.group.position.set(
      side * 0.34 + swayX + (underhand ? 0.02 : 0),
      -0.3 + swayY + windT * (underhand ? 0.1 : 0.2) - releaseT * 0.1,
      -0.72 + windT * (underhand ? 0.16 : 0.3) - releaseT * 0.5
    );
    grenadeViewmodel.group.rotation.set(-0.12 + windT * (underhand ? 0.3 : 0.7) - releaseT * 0.5, 0.35, 0.08 - windT * 0.14);
    grenadeViewmodel.group.scale.setScalar(scale);
  }
  vm.kick = Math.max(0, vm.kick - dt * 8.5);
  const inspectT = state.inspect > 0 ? Math.sin((1 - state.inspect) * Math.PI) : 0;
  state.inspect = Math.max(0, state.inspect - dt * 1.1);
  const reloadDur = Math.max(0.2, WEAPONS[player.weapon]?.reload || 1.5);
  const reloading = player.reloading > 0;
  const rp = reloading ? clamp(1 - player.reloading / reloadDur, 0, 1) : 0;
  const reloadT = reloading ? Math.sin(rp * Math.PI) : 0;
  // Multi-phase reload: dip and tilt the gun, drop the magazine, bring it back, then rack the bolt.
  const magDrop = reloading ? (rp < 0.32 ? Math.sin((rp / 0.32) * Math.PI * 0.5) : rp < 0.64 ? 1 : Math.max(0, 1 - (rp - 0.64) / 0.22)) : 0;
  const boltRack = reloading && rp > 0.78 ? Math.sin(((rp - 0.78) / 0.22) * Math.PI) : 0;
  const switchT = player.switching > 0 ? player.switching / 0.42 : 0;
  const kick = vm.kick;
  // A landing dips the gun with the camera; hard falls dip it further.
  const landDip = Math.min(0.1, player.landDip || 0);
  const br = vm.baseRot || { x: 0, y: 0.13, z: 0 };
  vm.group.position.set(
    vm.base.x + swayX + kick * 0.012 - landDip * 0.25,
    vm.base.y + swayY - switchT * 0.34 - reloadT * 0.1 - boltRack * 0.012 - landDip * 1.25,
    vm.base.z + kick * 0.062 + swayY * 0.4
  );
  vm.group.rotation.set(
    br.x - kick * 0.085 + switchT * 0.55 + inspectT * 0.32 + reloadT * 0.22 + boltRack * 0.025 + landDip * 1.3,
    br.y + swayX * 2.2 + reloadT * 0.34 + inspectT * 0.9,
    br.z + swayR + reloadT * 0.42 - switchT * 0.25 + inspectT * 0.4
  );
  if (vm.mag) {
    vm.mag.position.y = vm.magBaseY - magDrop * 0.26;
    vm.mag.position.z = vm.magBaseZ + magDrop * 0.05;
    vm.mag.visible = !(reloading && rp > 0.52 && rp < 0.64);
  }
  vm.flash.visible = flashTime > 0;
  if (flashTime > 0) {
    flashTime -= dt;
    const fs = currentModel === 'pistol' ? 0.44 : (currentModel === 'sniper' || currentModel === 'shotgun') ? 0.72 : 0.58;
    vm.flash.scale.set(fs * rand(0.82, 1.15), fs * rand(0.82, 1.15), 1);
    vm.flash.material.rotation = rand(0, Math.PI * 2);
  }
  muzzleLight.intensity = !lowFx && flashTime > 0 ? 6 : Math.max(0, muzzleLight.intensity - dt * 90);
}

function updateCrosshair() {
  const cone = currentSpread();
  const spread = cone.inaccuracy + cone.spread;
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

// --- C4 ownership and ground state ---------------------------------------
// bomb.state is one of:
//   'carried'  - a T bot (hasBomb) or the player (hasBomb) holds the C4
//   'dropped'  - the C4 model lies on the ground at bomb.x / bomb.z
//   'planting' - the C4 lies on the ground while a T bot or the player plants
//   'planted'  - the C4 is armed (bomb.timer counts down)
//   'defused' / 'exploded' - round over
function playerCarriesBomb() {
  return state.playerSide === 'T' && player.alive && player.hasBomb && bomb.state === 'carried';
}

function syncBombHeldPosition() {
  if (bomb.state !== 'carried') return;
  if (playerCarriesBomb()) {
    bomb.x = player.pos.x;
    bomb.z = player.pos.z;
    return;
  }
  const holder = tCarrier();
  if (holder) {
    bomb.x = holder.pos.x;
    bomb.z = holder.pos.z;
  }
}

function ensureBombModel(x, z) {
  if (!bomb.model) {
    bomb.model = createBombModel(THREE);
    scene.add(bomb.model.group);
  }
  const model = bomb.model;
  model.group.visible = true;
  model.group.position.set(x, 0, z);
  if (model.led) {
    model.led.visible = false;
    if (model.led.material) model.led.material.emissiveIntensity = 0.25;
  }
  if (model.glow) model.glow.material.opacity = 0.1;
  return model;
}

// The bomb is put on the ground 0.55 m ahead of the planter, kept inside the
// site and clear of walls.
function bombPlantSpot(x, z, fx, fz, site) {
  const px = x + fx * 0.55;
  const pz = z + fz * 0.55;
  if (world.solidAt(px, pz)) return { x, z };
  if (site && Math.hypot(px - site.x, pz - site.z) > site.r - 0.15) return { x, z };
  return { x: px, z: pz };
}

function dropBombAt(x, z, by = null, why = 'dropped') {
  if (bomb.state === 'planted' || bomb.state === 'defused' || bomb.state === 'exploded') return false;
  if (!Number.isFinite(x) || !Number.isFinite(z)) return false;
  for (const bot of tBots) bot.hasBomb = false;
  player.hasBomb = false;
  bomb.state = 'dropped';
  bomb.carrier = null;
  bomb.planter = null;
  bomb.recoverer = null;
  bomb.site = null;
  bomb.x = x;
  bomb.z = z;
  bomb.plant = 0;
  bomb.droppedAt = state.time;
  bomb.droppedBy = by && by.name ? by.name : (typeof by === 'string' ? by : null);
  ensureBombModel(x, z);
  logBotEvent('bomb_dropped', `Bomb dropped at ${contactArea(x, z)}`, bomb.droppedBy, { x: +x.toFixed(2), z: +z.toFixed(2), why });
  ensureBombRecovery();
  return true;
}

function dropBombFromPlayer(why = 'killed') {
  if (bomb.state === 'planting' && bomb.planter === 'player') return cancelBombPlant('player', why, true);
  if (player.hasBomb) {
    const x = player.pos.x;
    const z = player.pos.z;
    player.hasBomb = false;
    return dropBombAt(x, z, 'player', why);
  }
  return false;
}

function cancelBombPlant(bot, why = 'cancelled', leaveOnGround = false) {
  if (bomb.state !== 'planting' || bomb.planter !== bot) return false;
  if (bot === 'player' && !leaveOnGround) {
    // The player pulled the C4 back out: it stays in his hands.
    bomb.state = 'carried';
    bomb.planter = null;
    bomb.site = null;
    bomb.plant = 0;
    bomb.carrier = 'player';
    player.hasBomb = true;
    if (bomb.model) bomb.model.group.visible = false;
    ui.plantBar.style.width = '0%';
    return true;
  }
  bomb.state = 'dropped';
  bomb.planter = null;
  bomb.carrier = null;
  bomb.site = null;
  bomb.plant = 0;
  bomb.droppedAt = state.time;
  bomb.droppedBy = bot && bot.name ? bot.name : 'player';
  bomb.recoverer = null;
  if (bomb.model) bomb.model.group.visible = true;
  logBotEvent('bomb_dropped', `Bomb left on the ground at ${bomb.site ? `site ${bomb.site.name}` : contactArea(bomb.x, bomb.z)}`, bomb.droppedBy, { x: +bomb.x.toFixed(2), z: +bomb.z.toFixed(2), why });
  ensureBombRecovery();
  return true;
}

function takeBombByBot(bot) {
  if (!bot || !bot.alive || bomb.state !== 'dropped') return false;
  if (state.time - (bomb.droppedAt || 0) < BOMB_DROP_SETTLE) return false;
  if (Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) > BOMB_PICKUP_RADIUS) return false;
  for (const other of tBots) other.hasBomb = false;
  player.hasBomb = false;
  bot.hasBomb = true;
  bomb.state = 'carried';
  bomb.carrier = bot;
  bomb.planter = null;
  bomb.recoverer = null;
  bomb.site = null;
  bomb.plant = 0;
  bomb.x = bot.pos.x;
  bomb.z = bot.pos.z;
  if (bomb.model) bomb.model.group.visible = false;
  logBotEvent('bomb_picked', `${bot.name} picked up the bomb`, bot, { x: +bot.pos.x.toFixed(2), z: +bot.pos.z.toFixed(2) });
  if (bot.state !== 'engage') resumeTPlanWithBomb(bot);
  return true;
}

function tryPlayerPickupBomb() {
  if (state.phase !== 'live' || state.playerSide !== 'T' || !player.alive || player.hasBomb) return false;
  if (bomb.state !== 'dropped') return false;
  if (state.time - (bomb.droppedAt || 0) < BOMB_DROP_SETTLE) return false;
  if (Math.hypot(player.pos.x - bomb.x, player.pos.z - bomb.z) > BOMB_PICKUP_RADIUS) return false;
  for (const bot of tBots) bot.hasBomb = false;
  player.hasBomb = true;
  bomb.state = 'carried';
  bomb.carrier = 'player';
  bomb.planter = null;
  bomb.recoverer = null;
  bomb.x = player.pos.x;
  bomb.z = player.pos.z;
  if (bomb.model) bomb.model.group.visible = false;
  logBotEvent('bomb_picked', 'You picked up the bomb', 'player');
  toast(`You picked up the bomb. Hold E at site ${tSite().name} to plant.`, 2800);
  return true;
}

function tryPlant(dt) {
  if (!player.alive || state.phase !== 'live' || state.playerSide !== 'T') return;
  if (!player.hasBomb && !(bomb.state === 'planting' && bomb.planter === 'player')) return;
  const site = nearSite();
  const onSpot = !!site && player.onGround && Math.hypot(player.vel.x, player.vel.z) < 3.2;
  if (bomb.state === 'carried' && player.hasBomb) {
    if (!onSpot) return;
    // Put the C4 on the ground in front of the player, then plant it.
    const spot = bombPlantSpot(player.pos.x, player.pos.z, -Math.sin(player.yaw), -Math.cos(player.yaw), site);
    for (const bot of tBots) bot.hasBomb = false;
    player.hasBomb = false;
    bomb.state = 'planting';
    bomb.carrier = null;
    bomb.planter = 'player';
    bomb.recoverer = null;
    bomb.site = site;
    bomb.x = spot.x;
    bomb.z = spot.z;
    bomb.plant = 0;
    ensureBombModel(spot.x, spot.z);
    logBotEvent('plant_start', `You put the bomb down at site ${site.name}`, 'player', { site: site.name });
  }
  if (bomb.state !== 'planting' || bomb.planter !== 'player') return;
  if (!onSpot) {
    cancelBombPlant('player', 'stepped off the site');
    return;
  }
  bomb.plant = Math.min(PLANT_TIME, bomb.plant + dt);
  ui.plantBar.style.width = `${clamp(bomb.plant / PLANT_TIME, 0, 1) * 100}%`;
  if (bomb.plant >= PLANT_TIME) {
    plantBomb(site, bomb.x, bomb.z, 'player');
  }
}

function plantBomb(site, x = player.pos.x, z = player.pos.z, planter = 'player') {
  for (const bot of tBots) bot.hasBomb = false;
  player.hasBomb = false;
  bomb.state = 'planted';
  bomb.site = site;
  bomb.x = x;
  bomb.z = z;
  bomb.timer = BOMB_TIME;
  bomb.plantedAt = state.time;
  bomb.plant = PLANT_TIME;
  bomb.defuse = 0;
  bomb.carrier = null;
  bomb.planter = null;
  bomb.recoverer = null;
  bomb.defuseBotLast = null;
  state.bombBeep = 0.9;
  audio.plant({ x: bomb.x, z: bomb.z });
  audio.beep(true, { x: bomb.x, z: bomb.z });
  ensureBombModel(bomb.x, bomb.z);
  const byPlayer = planter === 'player' && state.playerSide === 'T';
  const defender = state.playerSide === 'T';
  logBotEvent('planted', planter === 'player' ? `Bomb planted by you at site ${site.name}` : `Bomb planted by ${planter && planter.name ? planter.name : 'T'} at site ${site.name}`, planter && planter.name ? planter : 'player', { site: site.name });
  ui.bombBanner.hidden = false;
  ui.bombBanner.dataset.site = site.name;
  ui.bombTimer.textContent = bomb.timer.toFixed(1);
  if (ui.bombKicker) ui.bombKicker.textContent = `BOMB PLANTED · SITE ${site.name}`;
  ui.bombLabel.textContent = defender ? `Defend site ${site.name}` : `Defuse at site ${site.name}`;
  ui.plantPrompt.hidden = true;
  // Only the planter gets the $300 CS:GO plant reward.
  if (byPlayer) {
    addMoney(PLANT_REWARD, 'Bomb planted');
  } else if (planter && typeof planter === 'object' && planter.profile) {
    planter.profile.money = clamp(planter.profile.money + PLANT_REWARD, 0, MAX_MONEY);
    planter.profile.plants = (planter.profile.plants || 0) + 1;
    planter.money = planter.profile.money;
    planter.plantRewardAt = state.time;
  }
  updateHud();
  alertBotsToBomb();
  tAssignPostPlant();
  toast(defender ? `Bomb planted at ${site.name}. Hold the site.` : `Bomb planted at ${site.name}! Defuse it.`, 3200);
}

// ---------------------------------------------------------------- range
const targets = [];
let rangeBuilt = false;
const RANGE_SPECS = [
  // Two open sightlines from the T spawn lane on the real Dust 2 map.
  { kind: 'static', x: -7.45, z: 21.3, y: PLAYER.eye },
  { kind: 'static', x: 4.55, z: 21.4, y: 1.5 },
  { kind: 'strafe', x: -1.45, z: 22.4, y: 1.3, amp: 1.4, speed: 1.15, phase: 0.6 },
  { kind: 'static', x: -45.45, z: 22.5, y: 1.36 },
  { kind: 'strafe', x: -37.45, z: 21.98, y: 1.45, amp: 1.8, speed: 0.85, phase: 2.4 }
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
  if (ui.rangeScopedEdpi) ui.rangeScopedEdpi.textContent = String(scopedEdpiValue());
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

const DEFAULT_FOV = 74;
// Real CS:GO zoom steps in degrees of field of view: the AWP and the auto
// snipers (and the SSG 08) zoom twice; the SG 553 and AUG zoom once.
const ZOOM_STEPS = { awp: [40, 10], ssg08: [40, 15], g3sg1: [40, 15], scar20: [40, 15], sg553: [45], aug: [45] };

function zoomStepsFor(name = player.weapon) {
  const def = WEAPONS[name];
  if (def && def.scope) return ZOOM_STEPS[name] || [45];
  return state.practice ? [46] : [];
}

// Scoped sensitivity follows the zoom FOV, so show the real eDPI for the
// current (or first) zoom step.
function scopedEdpiValue() {
  const steps = zoomStepsFor();
  const fov = state.scoped ? camera.fov : (steps[0] || DEFAULT_FOV);
  return Math.round(settings.mouse.sens * settings.mouse.dpi * settings.mouse.scopedSens * (fov / DEFAULT_FOV));
}

function setScoped(value, step = 1) {
  const steps = zoomStepsFor();
  state.scoped = !!value && canScope() && steps.length > 0;
  state.zoomStep = state.scoped ? clamp(Math.round(Number(step) || 1), 1, steps.length) : 0;
  camera.fov = state.scoped ? steps[state.zoomStep - 1] : DEFAULT_FOV;
  camera.updateProjectionMatrix();
  document.body.classList.toggle('range-scoped', state.scoped);
  document.body.classList.toggle('scoped', state.scoped);
  if (ui.scopeOverlay) {
    ui.scopeOverlay.hidden = !state.scoped;
    ui.scopeOverlay.dataset.zoom = String(state.zoomStep || 1);
    ui.scopeOverlay.dataset.steps = String(steps.length);
  }
  if (ui.rangeScopedState) ui.rangeScopedState.textContent = state.scoped
    ? `SCOPED ${state.zoomStep}/${steps.length} · RMB or Q for next zoom`
    : 'RMB or Q to scope (scoped sens) · [ ] to nudge sens';
  if (state.practice) updatePracticeHud();
}

// RMB / Q cycle the zoom: unscoped → step 1 → step 2 → unscoped.
function toggleScope() {
  if (!canScope()) return;
  const steps = zoomStepsFor();
  if (!state.scoped) setScoped(true, 1);
  else if (state.zoomStep < steps.length) setScoped(true, state.zoomStep + 1);
  else setScoped(false);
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

function   startPractice() {
    closeScoreboard();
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
  bomb = emptyBomb();
  restoreRangeTargets();
  resetRangeDrill();
  state.practice = true;
  state.phase = 'practice';
  state.paused = false;
  state.started = true;
  state.spectating = false;
  state.spectateIndex = 0;
  state.deathInfo = null;
  player.roundDamageBy = {};
  state.matchPending = false;
  state.matchSettled = false;
  state.rangeShots = 0;
  state.rangeHits = 0;
  state.rangeCenters = 0;
  state.shake = 0;
  state.hurt = 0;
  state.tagSlow = 0;
  state.tagScale = 1;
  state.zoomStep = 0;
  player.alive = true;
  player.health = 100;
  player.armor = 0;
  player.pos.set(world.spawn.x, 0, world.spawn.z);
  player.vel.set(0, 0, 0);
  player.yaw = -Math.PI / 2; // face east down the open T spawn lane (three targets ahead)
  player.pitch = 0;
  player.recoilPitch = 0;
  player.recoilYaw = 0;
  player.recoilVelPitch = 0;
  player.recoilVelYaw = 0;
  player.recoilIndex = 0;
  player.accPenalty = 0;
  player.lastShotAt = -99;
  player.landDip = 0;
  player.landVel = 0;
  player.airTime = 0;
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
  clearDroppedWeapons();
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
  if (ui.pickupPrompt) ui.pickupPrompt.hidden = true;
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
  const show = state.started && (state.phase === 'live' || state.phase === 'practice') && !state.paused && !state.locked && !state.testMode && !state.spectating && !state.dragLook;
  ui.lockHint.hidden = !show;
}

function setCameraForMenu() {
  camera.position.set(world.spawn.x, PLAYER.eye + 0.1, world.spawn.z);
  camera.rotation.set(-0.03, 0.5, 0);
}

// Slow aerial flyby behind the start screen.
let menuTime = 0;
function updateMenuCamera(dt) {
  menuTime += dt;
  const angle = menuTime * 0.045 + 0.7;
  const cx = (world.bounds.minX + world.bounds.maxX) / 2;
  const cz = (world.bounds.minZ + world.bounds.maxZ) / 2;
  const radius = 66;
  camera.position.set(cx + Math.cos(angle) * radius, 15 + Math.sin(menuTime * 0.11) * 1.8, cz + Math.sin(angle) * radius);
  camera.lookAt(cx, 4.6, cz);
}

updateMenuCamera(0);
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

function isPistolRound(round = state.round) {
  return round === 1 || isHalfStartRound(round);
}

function spawnBots() {
  for (const bot of bots) {
    scene.remove(bot.model.group);
  }
  for (const bot of tBots) {
    scene.remove(bot.model.group);
  }
  if (!botProfiles.CT.length || !botProfiles.T.length) initBotProfiles();
  const ctFocus = state.ctStrategy === 'stack_a' ? 'A'
    : state.ctStrategy === 'stack_b' ? 'B'
      : state.ctStrategy === 'mid_stack' ? 'mid' : null;
  bots = world.botSpawns.map((spawn, index) => {
    const model = createBotModel(THREE, index);
    model.group.position.set(spawn.x, 0, spawn.z);
    model.group.rotation.y = spawn.yaw || 0;
    model.group.userData.botIndex = index;
    scene.add(model.group);
    const profile = botProfiles.CT[index];
    const loadout = buyBotLoadout('CT', index);
    model.setWeapon(loadout.weapon);
    const holdRole = ctFocus || (spawn.post === 'mid' ? 'mid' : spawn.post);
    return {
      index,
      team: 'CT',
      name: profile.name,
      profile,
      skill: profile.skill,
      weapon: loadout.weapon,
      armor: loadout.armor,
      helmet: loadout.helmet,
      hasKit: loadout.hasKit,
      grenades: { ...(loadout.grenades || { smoke: false, flash: false, molotov: false }) },
      money: profile.money,
      routeName: holdRole === 'mid' ? 'Mid doors' : `${holdRole} site`,
      kills: profile.kills,
      deaths: profile.deaths,
      assists: profile.assists || 0,
      roundKills: 0,
      playerDamage: 0,
      roundDamageBy: {},
      role: holdRole,
      enemy: null,
      canSeeEnemy: false,
      model,
      pos: new THREE.Vector3(spawn.x, 0, spawn.z),
      yaw: spawn.yaw || 0,
      hp: 100,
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
      checkUntil: 0,
      checkLook: null,
      checkCount: 0,
      lastMoveYaw: null,
      lastCornerCheck: -99,
      lastHurtAt: -99,
      shotsFired: 0,
      lastAlive: false,
      rotatedAt: -99,
      rotationFrom: null,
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
      trackSince: 0,
      fireCd: rand(0.5, 1.4),
      burstLeft: 0,
      combatDir: index % 2 ? -1 : 1,
      combatSwitchAt: 0,
      spotUntil: 0,
      strafe: index % 2 ? -1 : 1,
      stuckSince: 0,
      coverPoint: null,
      coverUntil: 0,
      coverCheckAt: 0,
      tagUntil: -99,
      tagScale: 1,
      stopUntil: 0,
      prevX: spawn.x,
      prevZ: spawn.z,
      velX: 0,
      velZ: 0
    };
  });
  botTeam.lastKnown = null;
  botTeam.lastKnownAt = -99;
  botTeam.lastSeenAt = -99;
  botTeam.planAt = -99;
  botTeam.noisePlanAt = -99;
  botTeam.active = false;
  botTeam.retake = false;
  botTeam.save = false;
  botTeam.defusePossible = false;
  botTeam.retakeDefuser = null;
  botTeam.retakeEta = null;
  botTeam.call = null;
  botTeam.callAt = {};
  botTeam.retakeSmokeAt = -99;
  botTeam.retakeFlashAt = -99;
  botTeam.utility = { smoke: false, flash: false, molotov: false };

  const tStrategy = state.tStrategy || 'split';
  const tSite = tPlanSiteFor();
  const tRush = tStrategy === 'rush';
  const tPlan = world.tacticalT[tSite];
  state.tPlanSite = tSite;
  tBots = world.tBotSpawns.map((spawn, index) => {
    const model = createBotModel(THREE, index + 3);
    model.group.position.set(spawn.x, 0, spawn.z);
    model.group.rotation.y = spawn.yaw || 0;
    model.group.userData.tBotIndex = index;
    scene.add(model.group);
    const profile = botProfiles.T[index];
    const loadout = buyBotLoadout('T', index);
    model.setWeapon(loadout.weapon);
    const role = tRush && spawn.role === 'lurk' ? 'support' : spawn.role;
    const stage = tPlan[tRush && spawn.role === 'lurk' ? 'mainStage' : spawn.stage];
    const isLurk = spawn.role === 'lurk' && !tRush;
    const routeName = tSite === 'A'
      ? (isLurk ? 'short A' : 'long A')
      : (isLurk ? 'mid to B (lower tunnels)' : 'B tunnels (lower)');
    return {
      index,
      team: 'T',
      name: profile.name,
      profile,
      skill: profile.skill,
      weapon: loadout.weapon,
      armor: loadout.armor,
      helmet: loadout.helmet,
      grenades: { ...(loadout.grenades || { smoke: false, flash: false, molotov: false }) },
      money: profile.money,
      routeName,
      kills: profile.kills,
      deaths: profile.deaths,
      assists: profile.assists || 0,
      roundKills: 0,
      roundDamageBy: {},
      role,
      site: tSite,
      plan: tPlan,
      stage,
      attack: isLurk ? tPlan.lurkAttack : tPlan.mainAttack,
      post: tPlan.postHolds[index % tPlan.postHolds.length],
      hasBomb: index === 0,
      model,
      pos: new THREE.Vector3(spawn.x, 0, spawn.z),
      yaw: spawn.yaw || 0,
      hp: 100,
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
      checkUntil: 0,
      checkLook: null,
      checkCount: 0,
      lastMoveYaw: null,
      lastCornerCheck: -99,
      lastHurtAt: -99,
      shotsFired: 0,
      lastAlive: false,
      rotatedAt: -99,
      rotationFrom: null,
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
      trackSince: 0,
      fireCd: rand(0.5, 1.4),
      burstLeft: 0,
      combatDir: index % 2 ? -1 : 1,
      combatSwitchAt: 0,
      spotUntil: 0,
      strafe: index % 2 ? -1 : 1,
      stuckSince: 0,
      coverPoint: null,
      coverUntil: 0,
      coverCheckAt: 0,
      tagUntil: -99,
      tagScale: 1,
      stopUntil: 0,
      prevX: spawn.x,
      prevZ: spawn.z,
      velX: 0,
      velZ: 0
    };
  });
  tTeam.lastKnown = null;
  tTeam.lastKnownAt = -99;
  tTeam.executeAt = 0;
  tTeam.tradeAt = -99;
  tTeam.executeSmokeDone = false;
  tTeam.executeFlashDone = false;
  tTeam.executeFlashAt = 0;
  botTeam.lastRotate = null;

  // The round plan is fixed for both sides: T calls a site to hit, CT spreads
  // or stacks. The HUD and radar show it so the round does not feel random.
  const holds = { A: 0, B: 0, mid: 0 };
  for (const bot of bots) if (holds[bot.role] !== undefined) holds[bot.role]++;
  state.ctPlan = { style: state.ctStrategy, holds };

  // The bomb starts with the first T bot. If that bot dies, the C4 drops on
  // the ground and the team has to pick it up again.
  player.hasBomb = false;
  for (const bot of tBots) bot.hasBomb = false;
  const bombCarrier = tBots[0] || null;
  if (bombCarrier) {
    bombCarrier.hasBomb = true;
    bomb.state = 'carried';
    bomb.carrier = bombCarrier;
    bomb.planter = null;
    bomb.recoverer = null;
    bomb.site = null;
    bomb.plant = 0;
    bomb.x = bombCarrier.pos.x;
    bomb.z = bombCarrier.pos.z;
  }
  for (const bot of [...bots, ...tBots]) {
    const buy = bot.profile && bot.profile.lastBuy;
    if (!buy) continue;
    if (buy.pistolRound) logBotEvent('buy', `${bot.name} saves on the pistol round ($${bot.profile.money})`, bot, { weapon: bot.weapon, armor: bot.armor, spend: 0, saved: bot.profile.money });
    else if (buy.bought && buy.bought.length) logBotEvent('buy', `${bot.name} bought ${buy.bought.join(' + ')}`, bot, { weapon: bot.weapon, armor: bot.armor, spend: buy.spend, saved: buy.saved });
    else logBotEvent('buy', `${bot.name} saves ($${bot.profile.money})`, bot, { weapon: bot.weapon, armor: bot.armor, spend: 0, saved: bot.profile.money });
  }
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
    if (near < 2.8 || near > 13 || nodeDist > currentDist + 2) continue;
    const toNode = world.nav.findPath(bot.pos.x, bot.pos.z, node.x, node.z);
    if (!toNode || !toNode.length) continue;
    const toTarget = world.nav.findPath(node.x, node.z, tx, tz);
    if (!toTarget || toTarget.length < 2) continue;
    const targetEnd = toTarget[toTarget.length - 1];
    if (Math.hypot(targetEnd.x - tx, targetEnd.z - tz) > 3.2) continue;
    const score = near + toTarget.length * 3.0;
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
    if (near < 0.9 || near > 5) continue;
    const toTarget = world.nav.findPath(node.x, node.z, tx, tz);
    if (!toTarget || !toTarget.length) continue;
    const end = toTarget[toTarget.length - 1];
    if (Math.hypot(end.x - tx, end.z - tz) > 5) continue;
    const directPenalty = toTarget.length < 2 ? 6 : 0;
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
  if (distToTarget < 0.45) return true;
  speed *= botTagScale(bot);
  // Corner check: stop, turn to peek the corner, then keep walking the route.
  if (state.time < (bot.checkUntil || 0) && !bot.enemy) {
    botTurnToYaw(bot, typeof bot.checkLook === 'number' ? bot.checkLook : bot.yaw, dt, 3.6);
    bot.model.update(dt, 0);
    return false;
  }
  const targetChanged = typeof bot.recoverTargetX !== 'number'
    || Math.hypot(tx - bot.recoverTargetX, tz - bot.recoverTargetZ) > 0.65;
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
    if ((net < 0.95 || progress < 0.75) && distToTarget > 2.6) {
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
  while (wp && Math.hypot(wp.x - bot.pos.x, wp.z - bot.pos.z) < 0.7) {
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
  const desiredYaw = Math.atan2(nx, nz);
  if (!bot.enemy && typeof bot.lastMoveYaw === 'number'
    && Math.abs(shortestAngle(bot.lastMoveYaw, desiredYaw)) > 0.8
    && state.time - (bot.lastCornerCheck ?? -99) > 2.2 && distToTarget > 3.5
    && ['setup', 'execute', 'post', 'flank', 'hunt', 'retake', 'cutoff'].includes(bot.mode)) {
    bot.lastCornerCheck = state.time;
    bot.checkUntil = state.time + rand(0.28, 0.46);
    bot.checkLook = desiredYaw + (bot.strafe >= 0 ? 0.42 : -0.42);
    bot.lastMoveYaw = desiredYaw;
    bot.checkCount = (bot.checkCount || 0) + 1;
    botTurnToYaw(bot, bot.checkLook, dt, 3.6);
    bot.model.update(dt, 0);
    return false;
  }
  bot.lastMoveYaw = desiredYaw;
  bot.yaw = desiredYaw;
  const step = Math.min(speed * dt, len);
  const res = world.move(bot.pos, nx * step, nz * step, 0.4, 1.83);
  let moved = false;
  if (res.x !== bot.pos.x || res.z !== bot.pos.z) {
    bot.pos.x = res.x;
    bot.pos.z = res.z;
    moved = true;
  }
  if (res.blockedX && res.blockedZ) {
    const side = world.move(bot.pos, -nz * bot.strafe * step, nx * bot.strafe * step, 0.4, 1.83);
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
  } else if (state.time - bot.stuckSince > 1.0) {
    const detour = state.time - (bot.detourAt || -99) > 1.8 ? botFindDetour(bot, tx, tz) : null;
    if (detour) {
      bot.waypoints.unshift({ x: detour.x, z: detour.z });
      bot.detourAt = state.time;
    }
    const side = world.move(bot.pos, -nz * bot.strafe * 1.5, nx * bot.strafe * 1.5, 0.4, 1.83);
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
  return Math.hypot(tx - bot.pos.x, tz - bot.pos.z) < 1.1;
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
  bot.checkUntil = 0;
  bot.lastMoveYaw = null;
}

function botAdvanceObjective(bot, dt, speed) {
  const point = bot.waypoints.length ? bot.waypoints[0] : bot.target;
  if (!point) return true;
  // Stop to shoot: a bot that can see an enemy pauses its route while its burst fires.
  if (bot.enemy && (state.time < (bot.stopUntil || 0) || botReadyToFire(bot, dt))) {
    if (state.time >= (bot.stopUntil || 0)) bot.stopUntil = state.time + 0.05;
    botFace(bot, bot.enemy.x, bot.enemy.z);
    bot.model.update(dt, 0);
    return false;
  }
  // Slow down while aiming: a bot on the move with an enemy in sight walks
  // at half speed instead of full sprint speed.
  const aimSlow = bot.enemy && state.phase === 'live' ? 0.5 : 1;
  const arrived = botMoveToward(bot, point.x, point.z, dt, speed * aimSlow);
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
  bot.nextMoveAt = state.time + rand(10, 16);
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
    .filter((node) => node.d > 3.2 && node.d < 17)
    .sort((a, b) => a.d - b.d);
  for (const node of nodes) {
    if (points.some((point) => Math.hypot(point.x - node.x, point.z - node.z) < 3.2)) continue;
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
  bot.searchUntil = state.time + 9;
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
    bot.searchPauseUntil = state.time + rand(0.55, 1.1);
    if (bot.lastKnown) bot.postLook = { ...bot.lastKnown };
  }
}

function contactArea(x, z) {
  for (const site of world.sites) {
    if (Math.hypot(x - site.x, z - site.z) <= site.r + 5) return site.name;
  }
  if (x > 12) return 'A';
  if (x < -12) return 'B';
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

function recordBotCall(bot, x, z, sound = false) {
  const area = contactArea(x, z);
  // One call per spot every 1.5 s, even when two bots call two areas at once
  // (a single "last call" slot got overwritten back and forth and flooded).
  const key = `${bot ? bot.name : 'CT'}:${area}:${sound ? 's' : 'c'}`;
  if (!botTeam.callAt) botTeam.callAt = {};
  const lastAt = botTeam.callAt[key];
  if (lastAt !== undefined && state.time - lastAt < 1.5) {
    if (botTeam.call && botTeam.call.area === area) {
      botTeam.call.x = x;
      botTeam.call.z = z;
      botTeam.call.at = state.time;
    }
    return botTeam.call;
  }
  botTeam.callAt[key] = state.time;
  botTeam.call = { area, x, z, at: state.time, by: bot ? bot.name : null, sound: !!sound };
  logBotEvent('call', `${bot ? bot.name : 'CT'} called ${sound ? 'sound' : 'contact'} at ${area}`, bot, { area, x: +x.toFixed(2), z: +z.toFixed(2), sound: !!sound });
  return botTeam.call;
}

function registerTeamContact(x, z, source = null, { sound = false } = {}) {
  if (sound && state.time - botTeam.lastSeenAt < 3) return;
  recordBotCall(source, x, z, sound);
  if (teamAliveCount('CT') === 1) {
    botTeam.lastKnown = { x, z };
    botTeam.lastKnownAt = state.time;
    return;
  }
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
  if (state.time - botTeam.planAt < 4) return;
  botTeam.planAt = state.time;
  const area = contactArea(x, z);
  const plan = world.tactical[area] || world.tactical.mid;
  const byDistance = (a, b) => Math.hypot(a.pos.x - x, a.pos.z - z) - Math.hypot(b.pos.x - x, b.pos.z - z);
  const free = (bot) => bot.alive && bot !== source && !bot.lastAlive
    && !(bot.role !== 'mid' && bot.state === 'advance' && bot.mode === 'setup');
  let responders = bots.filter((bot) => free(bot) && !botIsAnchoredElsewhere(bot, area)).sort(byDistance);
  if (!responders.length) {
    // Split defense with the mid player gone: the other site's anchor is the
    // only one left, so he rotates to answer the call.
    responders = bots.filter((bot) => free(bot) && bot.role !== area).sort(byDistance);
  }
  const answerCall = (bot, kind) => {
    if (!bot) return;
    const from = bot.role;
    if (kind === 'hunt') assignHunt(bot, { x, z });
    else if (kind === 'flank') assignFlank(bot, { x, z }, plan.flank);
    else assignCutoff(bot, plan.cutoff, { x, z });
    if (from !== area) {
      bot.rotatingTo = area;
      botTeam.lastRotate = { from, to: area, bot: bot.name, at: state.time, kind, call: true };
      logBotEvent('rotate', `${bot.name} answers the call at ${area} (from ${from}, ${kind})`, bot, { from, to: area, kind });
    }
  };
  answerCall(responders[0], 'hunt');
  answerCall(responders[1], 'flank');
  answerCall(responders[2], 'cutoff');
}

function botIsAnchoredElsewhere(bot, area) {
  if (bot.role === 'mid' || bot.mode !== 'setup' || bot.role === area) return false;
  const site = world.sites.find((entry) => entry.name === bot.role);
  return !!site && Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) <= 18;
}

function botDefuseTimeFor(bot) {
  return bot.hasKit ? DEFUSE_TIME / 2 : DEFUSE_TIME;
}

// Length of the bot nav route. The path never runs shorter than the straight
// line, so a bad path cannot make a bot think it can defuse in time.
function navRouteLength(x1, z1, x2, z2) {
  const straight = Math.hypot(x2 - x1, z2 - z1);
  const path = world.nav.findPath(x1, z1, x2, z2);
  if (!path || !path.length) return straight;
  let len = 0;
  let px = x1;
  let pz = z1;
  for (const point of path) {
    len += Math.hypot(point.x - px, point.z - pz);
    px = point.x;
    pz = point.z;
  }
  len += Math.hypot(x2 - px, z2 - pz);
  return Math.max(straight * 0.9, len);
}

// Seconds for this bot to reach the bomb and finish the defuse.
function botDefuseEta(bot) {
  const route = navRouteLength(bot.pos.x, bot.pos.z, bomb.x, bomb.z);
  const speed = Math.max(2, botDifficultyFor(bot).speed);
  return route / speed + botDefuseTimeFor(bot) + BOMB_DEFUSE_MARGIN;
}

function botCanDefuseInTime(bot) {
  if (!bot || bomb.state !== 'planted') return false;
  return botDefuseEta(bot) <= bomb.timer;
}

// After the plant, CT picks the fastest bot that can finish the defuse before
// the timer ends. The others guard the retake. If no bot can make it in time,
// the bots save instead of feeding the site.
function assignRetakeRoles() {
  if (bomb.state !== 'planted') return;
  const area = bomb.site ? bomb.site.name : 'A';
  const plan = world.tactical[area] || world.tactical.A;
  const alive = bots.filter((bot) => bot.alive);
  botTeam.retake = true;
  botTeam.save = false;
  const ranked = alive
    .map((bot) => ({ bot, eta: botDefuseEta(bot) }))
    .sort((a, b) => a.eta - b.eta);
  const best = ranked[0] || null;
  const defuser = best && best.eta <= bomb.timer ? best.bot : null;
  botTeam.defusePossible = !!defuser;
  botTeam.retakeDefuser = defuser ? defuser.name : null;
  botTeam.retakeEta = best ? +best.eta.toFixed(1) : null;
  if (defuser) {
    alive.forEach((bot, index) => {
      const isDefuser = bot === defuser;
      const guard = isDefuser ? null : plan.guards[index % plan.guards.length];
      bot.retakeRole = isDefuser ? 'defuse' : 'guard';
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
      bot.defuseCheckAt = 0;
    });
    logBotEvent('retake', `CT retake ${area}: ${defuser.name} goes to defuse (needs ${best.eta.toFixed(1)}s, bomb has ${bomb.timer.toFixed(1)}s)`, defuser, { site: area, eta: +best.eta.toFixed(1), timer: +bomb.timer.toFixed(1), defuser: defuser.name });
    return;
  }
  if (!alive.length) {
    // Only the human CT is left; the player decides whether to try the defuse.
    botTeam.retake = false;
    return;
  }
  botTeam.retake = false;
  botTeam.save = true;
  for (const bot of alive) {
    bot.retakeRole = 'save';
    bot.retakeGuard = null;
    bot.rotatingTo = null;
    bot.state = 'save';
    bot.mode = 'save';
    bot.target = null;
    bot.waypoints = [];
    bot.path = [];
    bot.pathIndex = 0;
    bot.repathAt = 0;
    bot.nextMoveAt = state.time + 999;
    botSetObjective(bot, bot.home.x, bot.home.z, 'save');
  }
  logBotEvent('ct_save', `No CT can reach the bomb in time (${bomb.timer.toFixed(1)}s left) — bots save`, null, { site: area, timer: +bomb.timer.toFixed(1) });
}

function updateBotSave(bot, dt, diff) {
  const home = bot.home || { x: 0, z: 0 };
  if (Math.hypot(bot.pos.x - home.x, bot.pos.z - home.z) > 1.8) {
    if (!bot.target || Math.hypot(bot.target.x - home.x, bot.target.z - home.z) > 0.3) {
      botSetObjective(bot, home.x, home.z, 'save');
    }
    botAdvanceObjective(bot, dt, diff.speed * 1.06);
    return;
  }
  bot.target = null;
  bot.model.update(dt, 0);
  const look = bomb.state === 'planted' ? bomb : home;
  botTurnToYaw(bot, Math.atan2(look.x - bot.pos.x, look.z - bot.pos.z), dt, 2.2);
}

function updateBotRetake(bot, dt, diff) {
  if (bot.retakeRole === 'save') return;
  if (!bot.retakeRole) {
    assignRetakeRoles();
    if (!bot.retakeRole || bot.retakeRole === 'save') {
      if (!bot.retakeRole) botPlanAdvance(bot);
      return;
    }
  }
  const defusing = bot.retakeRole === 'defuse';
  const target = defusing ? { x: bomb.x, z: bomb.z } : bot.retakeGuard;
  if (!target) {
    botPlanAdvance(bot);
    return;
  }
  const distToBomb = Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z);
  if (defusing && distToBomb <= 2.1) {
    bot.state = 'defuse';
    bot.mode = 'retake';
    bot.target = null;
    bot.waypoints = [];
    bot.postLook = null;
    botFace(bot, bomb.x, bomb.z);
    bot.model.update(dt, 0);
    return;
  }
  // The timer keeps running: if the defuser can no longer finish in time,
  // pick roles again (the bots then save if nobody can make it).
  if (defusing && state.time >= (bot.defuseCheckAt || 0)) {
    bot.defuseCheckAt = state.time + 0.5;
    if (distToBomb > 2.6 && !botCanDefuseInTime(bot)) {
      assignRetakeRoles();
      return;
    }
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

function plantingTarget() {
  // The C4 is on the ground and counting down to the plant.
  if (bomb.state !== 'planting') return null;
  for (const tBot of tBots) {
    if (tBot.alive && tBot.state === 'plant' && tBot.plantProgress > 0.25) {
      return { x: tBot.pos.x, z: tBot.pos.z };
    }
  }
  if (state.playerSide === 'T' && player.alive && bomb.plant > 0.35 && nearSite()) return { x: player.pos.x, z: player.pos.z };
  return null;
}

// ---- Bot grenades: the same overhand launch (18.4 m/s, +3.5 m/s up),
// gravity, fuse and bounce rules as the player's throw. A throw is only made
// when the whole arc is clear of walls and props, so bots never bounce one
// off a wall next to themselves.
const BOT_THROW_ORIGIN_Y = 1.45;
const FLASH_MAX_DIST = 18;
const FLASH_FULL_DIST = 5;
const FLASH_MAX_BOT_BLIND = 3.2;
const FLASH_MAX_PLAYER_BLIND_MS = 1800;
let flashClassTimer = 0;

// How hard one flashbang hits an observer: 0..1 from distance (full within
// 5 m, 0 at 18 m) and from the angle he faces (full within ~37 degrees,
// nothing beyond ~84 degrees). Shared by bots and the player.
function flashBlindFactor(cx, cy, cz, ex, ey, ez, fx, fy, fz) {
  // Direction from the observer's eye to the burst.
  const dx = cx - ex;
  const dy = cy - ey;
  const dz = cz - ez;
  const dist = Math.hypot(dx, dy, dz);
  if (dist >= FLASH_MAX_DIST) return 0;
  if (dist < 0.01) return 1;
  const fl = Math.hypot(fx, fy, fz) || 1;
  const dot = clamp((dx * fx + dy * fy + dz * fz) / (dist * fl), -1, 1);
  const ang = clamp((dot - 0.1) / 0.7, 0, 1);
  const angFactor = ang * ang * (3 - 2 * ang);
  const distFactor = dist <= FLASH_FULL_DIST ? 1
    : Math.sqrt(clamp(1 - (dist - FLASH_FULL_DIST) / (FLASH_MAX_DIST - FLASH_FULL_DIST), 0, 1));
  return angFactor * distFactor;
}

// Ballistic flight for the player's overhand launch to land on (tx, tz, y).
// Returns the short arc and (when it exists) the high lob, or [] if out of range.
function solveBotFlights(origin, tx, tz, targetY, gravity) {
  const dx = tx - origin.x;
  const dz = tz - origin.z;
  const d = Math.hypot(dx, dz);
  const h = targetY - origin.y;
  if (d < 1.2) return [];
  const f = (t) => {
    const vh = d / t;
    const vy = (h + 0.5 * gravity * t * t) / t;
    return vh * vh + (vy - GRENADE_THROW_UP) * (vy - GRENADE_THROW_UP) - GRENADE_THROW_SPEED * GRENADE_THROW_SPEED;
  };
  const out = [];
  let prevT = 0.08;
  let prevV = f(prevT);
  if (prevV <= 0) return out;
  for (let t = 0.1; t <= 3.6 && out.length < 2; t += 0.02) {
    const v = f(t);
    if ((prevV > 0 && v <= 0) || (prevV <= 0 && v > 0)) {
      let lo = prevT;
      let hi = t;
      const loSign = prevV > 0;
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if ((f(mid) > 0) === loSign) lo = mid;
        else hi = mid;
      }
      const tt = (lo + hi) / 2;
      out.push({ t: tt, vx: dx / tt, vy: (h + 0.5 * gravity * tt * tt) / tt, vz: dz / tt });
    }
    prevT = t;
    prevV = v;
  }
  return out;
}

// Step a landed grenade with the rules of updateUtility() (floor bounce
// 0.38, ground friction 0.68, gravity 20.32) so smoke and fire land where the
// plan says. The 0.033 s step matches the game's fixed simulation step.
function simulateBotThrow(origin, vel, type, fuse) {
  const pos = { x: origin.x, y: origin.y, z: origin.z };
  const v = { x: vel.vx, y: vel.vy, z: vel.vz };
  const dt = 0.033;
  const smoke = type === 'smoke';
  const fire = isFireGrenade(type);
  let t = 0;
  for (let steps = 0; steps < 240; steps++) {
    t += dt;
    v.y -= PLAYER.gravity * dt;
    pos.x += v.x * dt;
    pos.z += v.z * dt;
    let y = pos.y + v.y * dt;
    const ground = world.groundAt(pos.x, pos.z, y + 1.2);
    let onGround = false;
    if (y <= ground + GRENADE_FLOOR_OFFSET) {
      y = ground + GRENADE_FLOOR_OFFSET;
      onGround = true;
      v.y = v.y < -0.6 ? v.y * -GRENADE_BOUNCE_Y : 0;
      v.x *= GRENADE_GROUND_FRICTION;
      v.z *= GRENADE_GROUND_FRICTION;
    }
    pos.y = y;
    if (smoke && ((onGround && Math.hypot(v.x, v.z) < 0.9 && Math.abs(v.y) < 0.9) || t >= fuse)) return { x: pos.x, y: pos.y, z: pos.z, t };
    if (fire && ((onGround && Math.abs(v.y) < 0.1) || t >= fuse)) return { x: pos.x, y: pos.y, z: pos.z, t };
  }
  return null;
}

// Sweep the free-flight arc with rays (centre plus two side rays for the
// grenade's width). Any wall or prop in the way means there is no room for
// the throw, so the bot keeps its grenade and walks in instead.
function botThrowClear(origin, vel, total) {
  const dt = 0.05;
  const nx = -vel.vz;
  const nz = vel.vx;
  const nh = Math.hypot(nx, nz) || 1;
  const ux = (nx / nh) * 0.13;
  const uz = (nz / nh) * 0.13;
  let px = origin.x;
  let py = origin.y;
  let pz = origin.z;
  for (let t = dt; ; t += dt) {
    const tt = Math.min(t, total);
    const qx = origin.x + vel.vx * tt;
    const qy = origin.y + vel.vy * tt - 0.5 * PLAYER.gravity * tt * tt;
    const qz = origin.z + vel.vz * tt;
    const dx = qx - px;
    const dy = qy - py;
    const dz = qz - pz;
    const len = Math.hypot(dx, dy, dz);
    if (len > 1e-4) {
      const ix = dx / len;
      const iy = dy / len;
      const iz = dz / len;
      for (const off of [-1, 0, 1]) {
        if (world.raycast(px + ux * off, py, pz + uz * off, ix, iy, iz, len, false)) return false;
      }
    }
    px = qx;
    py = qy;
    pz = qz;
    if (tt >= total - 1e-6) break;
  }
  return true;
}

// Work out a legal bot throw to a spot, with the player's overhand launch,
// fuse and bounce rules. Smoke (6 s) and fire (2.2 s) are aimed to land on the
// target. A flashbang (1.7 s fuse) is thrown so that it bursts right over the
// target at 1.7 s: steeper at short range, flatter at long range.
function planBotThrow(bot, type, target) {
  const actualType = type === 'molotov' && bot.team === 'CT' ? 'incendiary' : type;
  const fuse = actualType === 'smoke' ? 6 : isFireGrenade(actualType) ? 2.2 : 1.7;
  const origin = { x: bot.pos.x, y: BOT_THROW_ORIGIN_Y, z: bot.pos.z };
  const tx = target.x;
  const tz = target.z;
  const tdx = tx - origin.x;
  const tdz = tz - origin.z;
  const tdist = Math.hypot(tdx, tdz);
  if (tdist < 4.2 || tdist > 21.5) return null;
  if (world.solidAt(tx, tz)) return null;
  if (actualType === 'flash') {
    const vh = tdist / fuse;
    if (vh > GRENADE_THROW_SPEED * 0.97) return null;
    const vy = GRENADE_THROW_UP + Math.sqrt(GRENADE_THROW_SPEED * GRENADE_THROW_SPEED - vh * vh);
    const vel = { vx: (tdx / tdist) * vh, vy, vz: (tdz / tdist) * vh };
    if (!botThrowClear(origin, vel, fuse)) return null;
    const by = origin.y + vy * fuse - 0.5 * PLAYER.gravity * fuse * fuse;
    const above = by - world.groundAt(tx, tz, 2);
    if (above < 1.2 || above > 11) return null;
    return { type: actualType, fuse, vel, det: { x: tx, y: by, z: tz, t: fuse }, flight: fuse };
  }
  // Smoke and fire roll a little after landing, so try landing on the target
  // and a little short of it, and keep the arc that finishes closest.
  const ux = tdx / tdist;
  const uz = tdz / tdist;
  const allow = actualType === 'smoke' ? 2.4 : 1.8;
  const backs = actualType === 'smoke' ? [0, 1.5, 3, 4.5, 6] : [0, 1, 2, 3, 4.5];
  let best = null;
  for (const back of backs) {
    const lx = tx - ux * back;
    const lz = tz - uz * back;
    if (Math.hypot(lx - origin.x, lz - origin.z) < 4.2) continue;
    if (world.solidAt(lx, lz)) continue;
    const ly = world.groundAt(lx, lz, 2) + 0.09;
    for (const flight of solveBotFlights(origin, lx, lz, ly, PLAYER.gravity)) {
      const det = simulateBotThrow(origin, flight, actualType, fuse);
      if (!det) continue;
      const off = Math.hypot(det.x - tx, det.z - tz);
      if (off > allow || (best && off >= best.off - 0.05)) continue;
      if (!botThrowClear(origin, flight, flight.t)) continue;
      best = { vel: flight, det, off, flight: flight.t };
    }
  }
  if (!best) return null;
  return { type: actualType, fuse, vel: best.vel, det: best.det, flight: best.flight };
}

// A teammate must not be caught by the blast: no mate (or same-side player)
// that would be blinded by a flash, and nobody inside a fire's burn area.
function botThrowSafe(bot, type, det) {
  const mates = (bot.team === 'CT' ? bots : tBots).filter((mate) => mate !== bot && mate.alive);
  const sameSidePlayer = state.playerSide === bot.team && player.alive;
  const selfDist = Math.hypot(bot.pos.x - det.x, bot.pos.z - det.z);
  if (type === 'flash') {
    if (selfDist < 8) return false;
    const pAngles = aimAngles();
    const pFwd = forwardFrom(pAngles.yaw, pAngles.pitch);
    const danger = (x, y, z, fx, fy, fz) => {
      const d = Math.hypot(x - det.x, z - det.z);
      if (d > FLASH_MAX_DIST || !world.canSee(det.x, det.z, x, z, det.y, y)) return false;
      if (d < 6) return true;
      return flashBlindFactor(det.x, det.y, det.z, x, y, z, fx, fy, fz) > 0.08;
    };
    for (const mate of mates) {
      const my = world.groundAt(mate.pos.x, mate.pos.z, 2) + 1.45;
      if (danger(mate.pos.x, my, mate.pos.z, Math.sin(mate.yaw || 0), 0.12, Math.cos(mate.yaw || 0))) return false;
    }
    if (sameSidePlayer && danger(player.pos.x, camera.position.y, player.pos.z, pFwd.x, pFwd.y, pFwd.z)) return false;
    return true;
  }
  if (isFireGrenade(type)) {
    const r = FIRE_RADIUS + 1.0;
    if (selfDist < r + 2) return false;
    for (const mate of mates) if (Math.hypot(mate.pos.x - det.x, mate.pos.z - det.z) < r) return false;
    if (sameSidePlayer && Math.hypot(player.pos.x - det.x, player.pos.z - det.z) < r) return false;
    return true;
  }
  return true;
}

function syncBotTeamUtility() {
  botTeam.utility = {
    smoke: bots.some((b) => b.alive && b.grenades && b.grenades.smoke),
    flash: bots.some((b) => b.alive && b.grenades && b.grenades.flash),
    molotov: bots.some((b) => b.alive && b.grenades && b.grenades.molotov)
  };
}

function consumeBotGrenade(bot, type) {
  if (bot.grenades) bot.grenades[type] = false;
  if (bot.profile && bot.profile.loadout && bot.profile.loadout.grenades) bot.profile.loadout.grenades[type] = false;
  syncBotTeamUtility();
  if (state.spectating && state.phase === 'live') updateSpectateHud();
}

// Where the execute utility lands on each site: the smoke covers the CT
// sightlines into the site, the flash bursts over the site centre.
function tExecuteSpots(site) {
  const cx = site ? site.x : 28.05;
  const cz = site ? site.z : -63.02;
  // The smoke sits a little toward the CT side of the site so it covers the
  // sightlines onto the bomb; the flash bursts right over the site centre.
  if (site && site.name === 'B') return { smoke: { x: cx + 0.95, z: cz - 0.98 }, flash: { x: cx, z: cz } };
  return { smoke: { x: cx + 1.95, z: cz + 0.02 }, flash: { x: cx, z: cz } };
}

// T execute: once the push is called, the entry buys the site with a smoke
// and then a flashbang. He throws each one once and keeps walking in. If the
// arc has no room he simply walks in without throwing, and a dead entry passes
// the throw to the next T in the push.
function tryTBotExecuteUtility(bot) {
  if (state.phase !== 'live' || state.time < tTeam.executeAt) return false;
  if (!bot.grenades || bot.state !== 'execute' || state.time < (bot.blindUntil || 0)) return false;
  if (state.time < (bot.utilityNextAt || 0)) return false;
  const site = tSite();
  const spots = tExecuteSpots(site);
  const pool = (type) => tBots.filter((b) => b.alive && b.state === 'execute' && b.role !== 'lurk' && b.grenades && b.grenades[type]);
  const isThrower = (type) => {
    const list = pool(type);
    if (!list.length) return false;
    list.sort((a, b) => (a.role === 'entry' ? 0 : 1) - (b.role === 'entry' ? 0 : 1));
    return list[0] === bot;
  };
  bot.utilityNextAt = state.time + 0.2;
  if (!tTeam.executeSmokeDone) {
    // Smoke first, then the flashbang 0.35 s later.
    if (pool('smoke').length) {
      if (!isThrower('smoke')) return false;
      const target = spots.smoke;
      const dist = Math.hypot(bot.pos.x - target.x, bot.pos.z - target.z);
      if (dist > 21.5) return false;
      if (dist < 5.5) {
        tTeam.executeSmokeDone = true;
        return false;
      }
      if (smokeClouds.some((cloud) => Math.hypot(cloud.x - target.x, cloud.z - target.z) < SMOKE_RADIUS)) {
        tTeam.executeSmokeDone = true;
        return false;
      }
      const plan = planBotThrow(bot, 'smoke', target);
      if (!plan) return false;
      if (!throwBotUtility(bot, 'smoke', target, plan)) return false;
      consumeBotGrenade(bot, 'smoke');
      tTeam.executeSmokeDone = true;
      tTeam.executeFlashAt = state.time + 0.35;
      logBotEvent('bot_utility', `${bot.name} throws a smoke into site ${site.name}`, bot, { kind: 'smoke', team: 'T', site: site.name, x: +plan.det.x.toFixed(2), z: +plan.det.z.toFixed(2), flight: +plan.flight.toFixed(2) });
      return true;
    }
    // Nobody carries a smoke: go straight to the flashbang.
    if (!pool('flash').length) return false;
    tTeam.executeSmokeDone = true;
  }
  if (tTeam.executeFlashDone || !bot.grenades.flash) return false;
  if (!isThrower('flash')) return false;
  if (state.time < (tTeam.executeFlashAt || 0)) return false;
  const target = spots.flash;
  const dist = Math.hypot(bot.pos.x - target.x, bot.pos.z - target.z);
  if (dist > 21.5) return false;
  const plan = planBotThrow(bot, 'flash', target);
  if (!plan || !botThrowSafe(bot, 'flash', plan.det)) return false;
  if (!throwBotUtility(bot, 'flash', target, plan)) return false;
  consumeBotGrenade(bot, 'flash');
  tTeam.executeFlashDone = true;
  logBotEvent('bot_utility', `${bot.name} throws a flashbang over site ${site.name}`, bot, { kind: 'flash', team: 'T', site: site.name, x: +plan.det.x.toFixed(2), z: +plan.det.z.toFixed(2), flight: +plan.flight.toFixed(2) });
  return true;
}

// CT retake smoke: a cloud on the bomb so the CT can reach it unseen.
function tryBotRetakeSmoke(bot) {
  if (!bot.grenades || !bot.grenades.smoke) return false;
  if (bomb.state !== 'planted' || !bot.retakeRole) return false;
  if (state.time - (bomb.plantedAt || 0) < 1.0) return false;
  // One retake smoke per push: the first CT with one throws it for the team.
  if (state.time - (botTeam.retakeSmokeAt ?? -99) < 5) return false;
  const target = { x: bomb.x, z: bomb.z };
  const dist = Math.hypot(target.x - bot.pos.x, target.z - bot.pos.z);
  if (dist < 5.5 || dist > 21.5) return false;
  if (smokeClouds.some((cloud) => Math.hypot(cloud.x - target.x, cloud.z - target.z) < SMOKE_RADIUS)) return false;
  if (utilityProjectiles.some((p) => p.type === 'smoke' && p.team === bot.team && Math.hypot(p.group.position.x - target.x, p.group.position.z - target.z) < 7)) return false;
  const plan = planBotThrow(bot, 'smoke', target);
  if (!plan || Math.hypot(plan.det.x - target.x, plan.det.z - target.z) > 3.2) return false;
  if (!throwBotUtility(bot, 'smoke', target, plan)) return false;
  botTeam.retakeSmokeAt = state.time;
  consumeBotGrenade(bot, 'smoke');
  logBotEvent('bot_utility', `${bot.name} throws a smoke on the bomb`, bot, { kind: 'smoke', team: 'CT', site: bomb.site ? bomb.site.name : null, x: +plan.det.x.toFixed(2), z: +plan.det.z.toFixed(2), flight: +plan.flight.toFixed(2) });
  return true;
}

// CT retake flash: burst over the bomb before the defuser walks in.
function tryBotRetakeFlash(bot) {
  if (!bot.grenades || !bot.grenades.flash) return false;
  if (bomb.state !== 'planted' || !bot.retakeRole) return false;
  if (state.time - (bomb.plantedAt || 0) < 1.2) return false;
  if (state.time - (botTeam.retakeFlashAt ?? -99) < 6) return false;
  const threat = (state.playerSide === 'T' && player.alive && Math.hypot(player.pos.x - bomb.x, player.pos.z - bomb.z) < 14)
    || tBots.some((tBot) => tBot.alive && Math.hypot(tBot.pos.x - bomb.x, tBot.pos.z - bomb.z) < 14);
  if (!threat) return false;
  const target = { x: bomb.x, z: bomb.z };
  const dist = Math.hypot(target.x - bot.pos.x, target.z - bot.pos.z);
  if (dist < 6 || dist > 21.5) return false;
  const plan = planBotThrow(bot, 'flash', target);
  if (!plan || Math.hypot(plan.det.x - target.x, plan.det.z - target.z) > 5) return false;
  if (!botThrowSafe(bot, 'flash', plan.det)) return false;
  if (!throwBotUtility(bot, 'flash', target, plan)) return false;
  botTeam.retakeFlashAt = state.time;
  consumeBotGrenade(bot, 'flash');
  logBotEvent('bot_utility', `${bot.name} throws a flashbang on the retake`, bot, { kind: 'flash', team: 'CT', site: bomb.site ? bomb.site.name : null, x: +plan.det.x.toFixed(2), z: +plan.det.z.toFixed(2), flight: +plan.flight.toFixed(2) });
  return true;
}

// CT molotov / incendiary: burn a T who is planting the bomb.
function tryBotMolotov(bot) {
  if (!bot.grenades || !bot.grenades.molotov) return false;
  const target = plantingTarget();
  if (!target) return false;
  const dist = Math.hypot(target.x - bot.pos.x, target.z - bot.pos.z);
  if (dist < 6 || dist > 21.5) return false;
  const plan = planBotThrow(bot, 'molotov', target);
  if (!plan || Math.hypot(plan.det.x - target.x, plan.det.z - target.z) > 2.2) return false;
  if (!botThrowSafe(bot, 'molotov', plan.det)) return false;
  if (!throwBotUtility(bot, 'molotov', target, plan)) return false;
  consumeBotGrenade(bot, 'molotov');
  logBotEvent('bot_utility', `${bot.name} throws a molotov to stop the plant`, bot, { kind: 'molotov', team: 'CT', x: +plan.det.x.toFixed(2), z: +plan.det.z.toFixed(2), flight: +plan.flight.toFixed(2) });
  return true;
}

function updateBotUtility(bot) {
  if (state.time < (bot.blindUntil || 0) || bot.state === 'defuse') return;
  if (state.time < (bot.utilityNextAt || 0)) return;
  bot.utilityNextAt = state.time + 0.2;
  if (tryBotMolotov(bot)) return;
  if (tryBotRetakeSmoke(bot)) return;
  tryBotRetakeFlash(bot);
}

function botFindCover(bot, enemy) {
  let best = null;
  let bestScore = Infinity;
  for (const maxDist of [15, 26]) {
    for (const node of world.nav.nodes) {
      const d = Math.hypot(node.x - bot.pos.x, node.z - bot.pos.z);
      if (d < 1.8 || d > maxDist) continue;
      const enemyDist = Math.hypot(node.x - enemy.x, node.z - enemy.z);
      if (enemyDist < 7) continue;
      if (world.canSee(node.x, node.z, enemy.x, enemy.z, 1.5, 1.5)) continue;
      const score = d + Math.max(0, 12 - enemyDist) * 0.4;
      if (score < bestScore) {
        bestScore = score;
        best = node;
      }
    }
    if (best) break;
  }
  return best;
}

// Bullet tagging for bots: same rules as the player. A leg hit slows more and
// longer than a chest hit, and the player's rifle slows a bot harder than a
// pistol does.
function applyBotTag(bot, zone, weaponId) {
  const tag = tagRule(zone, weaponId);
  if (!tag) return;
  if (state.time >= (bot.tagUntil || 0)) bot.tagScale = 1;
  bot.tagUntil = Math.max(bot.tagUntil || 0, state.time + tag.time);
  bot.tagScale = Math.min(bot.tagScale || 1, tag.scale);
}

function botTagScale(bot) {
  return state.time < (bot.tagUntil || 0) ? (bot.tagScale || TAG_RULES.body.scale) : 1;
}

// A bot is about to start or continue a burst; it holds still for the shot.
function botReadyToFire(bot, dt) {
  return state.time >= (bot.reactionAt || 0)
    && ((bot.burstLeft || 0) > 0 || (bot.fireCd || 0) <= dt + 0.08);
}

function updateBotCombat(bot, dt, diff, enemy) {
  if (!enemy) return;
  // Take cover when badly hurt OR when a shot just landed.
  const hurtRecently = state.time - (bot.lastHurtAt ?? -99) < 1.4;
  if ((bot.hp < 38 || hurtRecently) && state.time >= (bot.coverCheckAt || 0)
    && !(bot.coverPoint && state.time < (bot.coverSeekAt || 0) + 0.7)) {
    bot.coverCheckAt = state.time + 1.0;
    const cover = botFindCover(bot, enemy);
    if (cover) {
      bot.coverPoint = { x: cover.x, z: cover.z };
      bot.coverUntil = state.time + 4.2;
      bot.coverSeekAt = state.time;
    }
  }
  if (bot.coverPoint && state.time < bot.coverUntil) {
    const coverDist = Math.hypot(bot.coverPoint.x - bot.pos.x, bot.coverPoint.z - bot.pos.z);
    if (coverDist > 0.7) {
      botMoveToward(bot, bot.coverPoint.x, bot.coverPoint.z, dt, diff.speed * 1.0);
      botFace(bot, enemy.x, enemy.z);
      bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
      return;
    }
    botFace(bot, enemy.x, enemy.z);
    bot.model.update(dt, 0);
    return;
  }
  if (bot.coverPoint) {
    bot.coverPoint = null;
    bot.path = [];
    bot.pathIndex = 0;
    bot.repathAt = 0;
  }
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
  let speed;
  const reacting = state.time < (bot.reactionAt || 0);
  if (dist > 18) {
    // Long range: stop to shoot once the reaction settles. Only a short
    // strafe while the aim is still settling.
    mx = -nz * bot.combatDir * 0.5;
    mz = nx * bot.combatDir * 0.5;
    speed = diff.speed * (reacting ? 0.42 : 0);
  } else if (dist < 4.5) {
    mx = -nx;
    mz = -nz;
    speed = diff.speed * 0.72;
  } else {
    // Close and mid range: strafe a little while shooting.
    mx = -nz * bot.combatDir;
    mz = nx * bot.combatDir;
    speed = diff.speed * 0.46;
  }
  // Tagged bots move slower, the same way the player does.
  speed *= botTagScale(bot);
  // Stop to shoot: hold still for the burst, starting just before the first shot.
  if (state.time < (bot.stopUntil || 0)) speed = 0;
  else if (botReadyToFire(bot, dt)) {
    speed = 0;
    bot.stopUntil = state.time + 0.05;
  }
  const step = speed * dt;
  const res = world.move(bot.pos, mx * step, mz * step, 0.4, 1.83);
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
  if (!site || Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) > 18) return false;
  return Math.hypot(x - site.x, z - site.z) > 20;
}

function botCanSeePoint(bot, x, z, eyeY) {
  if (state.phase !== 'live') return false;
  const dx = x - bot.pos.x;
  const dz = z - bot.pos.z;
  const dist = Math.hypot(dx, dz);
  if (dist > 78) return false;
  if (dist > 7) {
    const fx = Math.sin(bot.yaw);
    const fz = Math.cos(bot.yaw);
    const dot = (dx * fx + dz * fz) / dist;
    const alert = bot.state === 'engage' || bot.state === 'hunt' || bot.state === 'search' || bot.state === 'push' || bot.mode === 'retake';
    if (dot < (alert ? 0.2 : 0.45)) return false;
  }
  if (smokeBlocks(bot.pos.x, bot.pos.z, x, z)) return false;
  return world.canSee(bot.pos.x, bot.pos.z, x, z, PLAYER.eye - 0.03, eyeY);
}

function findVisibleEnemy(bot) {
  // The player joins T in the first half and CT in the second half, so the
  // candidate list depends on the current side, not on the bot's team alone.
  const playerTeam = state.playerSide;
  let candidates;
  if (bot.team === 'T') candidates = playerTeam === 'CT' ? [player, ...bots] : bots;
  else candidates = playerTeam === 'T' ? [player, ...tBots] : tBots;
  let best = null;
  let bestDist = Infinity;
  for (const entity of candidates) {
    if (!entity || !entity.alive) continue;
    const isPlayer = entity === player;
    if (isPlayer && playerTeam === 'T' && bomb.state === 'planted'
      && Math.hypot(player.pos.x - bomb.x, player.pos.z - bomb.z) > 23) continue;
    const x = isPlayer ? player.pos.x : entity.pos.x;
    const z = isPlayer ? player.pos.z : entity.pos.z;
    const eyeY = isPlayer ? (player.crouching ? PLAYER.crouchEye : PLAYER.eye) : 1.55;
    const dist = Math.hypot(x - bot.pos.x, z - bot.pos.z);
    if (dist >= bestDist) continue;
    if (!botCanSeePoint(bot, x, z, eyeY)) continue;
    bestDist = dist;
    best = {
      kind: isPlayer ? 'player' : 'bot',
      entity,
      x,
      z,
      team: isPlayer ? playerTeam : entity.team
    };
  }
  return best;
}

function damageTarget(enemy, amount, headshot, source) {
  if (!enemy || !enemy.entity || !enemy.entity.alive) return;
  if (enemy.kind === 'player') {
    damagePlayer(amount, {
      name: source?.name || 'CT',
      x: source?.x,
      z: source?.z,
      lastHeadshot: headshot,
      bot: source?.bot || null,
      team: source?.team,
      weapon: source?.weapon,
      zone: source?.zone || (headshot ? 'head' : 'body')
    });
  } else if (enemy.team === 'T') {
    damageTBot(enemy.entity, amount, headshot, source);
  } else {
    damageBot(enemy.entity, amount, headshot, source);
  }
}

function botLineBlockedByAlly(bot, enemy) {
  const dx = enemy.x - bot.pos.x;
  const dz = enemy.z - bot.pos.z;
  const len = Math.hypot(dx, dz);
  if (len < 1.5) return false;
  const nx = dx / len;
  const nz = dz / len;
  const allies = bot.team === 'T' ? tBots : bots;
  for (const ally of allies) {
    if (ally === bot || !ally.alive) continue;
    const ax = ally.pos.x - bot.pos.x;
    const az = ally.pos.z - bot.pos.z;
    const along = ax * nx + az * nz;
    if (along <= 0.6 || along >= len - 0.6) continue;
    const perp = Math.abs(ax * nz - az * nx);
    if (perp < 0.55) {
      bot.blockedAllyShots = (bot.blockedAllyShots || 0) + 1;
      return true;
    }
  }
  if (state.playerSide === bot.team && player.alive) {
    const ax = player.pos.x - bot.pos.x;
    const az = player.pos.z - bot.pos.z;
    const along = ax * nx + az * nz;
    if (along > 0.6 && along < len - 0.6 && Math.abs(ax * nz - az * nx) < 0.55) {
      bot.blockedAllyShots = (bot.blockedAllyShots || 0) + 1;
      return true;
    }
  }
  return false;
}

// A shot line that passes close to the player's head makes a whizz cue.
function shotPassPoint(from, end) {
  if (!player.alive) return null;
  const dx = end.x - from.x;
  const dz = end.z - from.z;
  const len2 = dx * dx + dz * dz;
  if (len2 < 0.01) return null;
  const t = clamp(((player.pos.x - from.x) * dx + (player.pos.z - from.z) * dz) / len2, 0, 1);
  if (t < 0.03) return null;
  const nx = from.x + dx * t;
  const nz = from.z + dz * t;
  if (Math.hypot(player.pos.x - nx, player.pos.z - nz) > 1.6) return null;
  return { x: nx, z: nz };
}

function botShoot(bot, diff, enemy = bot.enemy) {
  if (!enemy || !enemy.entity || !enemy.entity.alive || state.time < bot.reactionAt) return;
  const dist = Math.hypot(enemy.x - bot.pos.x, enemy.z - bot.pos.z);
  if (dist > 75) return;
  const targetEyeY = enemy.kind === 'player' ? (player.crouching ? PLAYER.crouchEye : PLAYER.eye) : 1.55;
  const targetY = enemy.kind === 'player'
    ? player.pos.y + targetEyeY
    : enemy.entity.pos.y + targetEyeY;
  if (smokeBlocks(bot.pos.x, bot.pos.z, enemy.x, enemy.z)
    || !world.canSee(bot.pos.x, bot.pos.z, enemy.x, enemy.z, PLAYER.eye - 0.03, targetEyeY)) {
    bot.blockedWallShots = (bot.blockedWallShots || 0) + 1;
    return;
  }
  if (botLineBlockedByAlly(bot, enemy)) return;
  const targetVelX = enemy.kind === 'player' ? player.vel.x : (enemy.entity.velX || 0);
  const targetVelZ = enemy.kind === 'player' ? player.vel.z : (enemy.entity.velZ || 0);
  const targetSpeed = Math.hypot(targetVelX, targetVelZ);
  const lead = clamp(dist / 140, 0, 0.35);
  const aimX = enemy.x + targetVelX * lead;
  const aimZ = enemy.z + targetVelZ * lead;
  const from = new THREE.Vector3(bot.pos.x, PLAYER.eye - 0.03, bot.pos.z);
  const to = new THREE.Vector3(aimX, targetY, aimZ);
  const moving = targetSpeed > 2.5;
  const holdingAngle = bot.team === 'T' && (bot.state === 'posthold' || bot.state === 'contest');
  const blinded = state.time < (bot.blindUntil || 0);
  // Aim settles after the reaction time: the first shots are rushed, then the
  // error shrinks the longer the bot keeps the enemy in sight. Sharper bots
  // settle faster.
  const aimingSince = Math.max(bot.trackSince || state.time, bot.reactionAt || 0);
  const trackTime = Math.max(0.35, 1.6 / (diff.trackRate || 1));
  const settled = clamp((state.time - aimingSince) / trackTime, 0, 1);
  // Aim error starts wide and shrinks the longer the bot keeps the enemy in
  // sight. Settled aim gives a much better shot than the first snap.
  const aimError = 1 - settled * 0.8;
  const botMoving = Math.hypot(bot.velX || 0, bot.velZ || 0) > 0.8;
  const baseChance = 0.95 - dist * 0.0105 - (moving ? 0.12 : 0) + (holdingAngle ? 0.2 : 0) - (blinded ? 0.45 : 0);
  const chance = clamp(baseChance - diff.spread * 5.2 * aimError, 0.08, 0.95);
  bot.lastShotInfo = { chance: +chance.toFixed(3), aimError: +aimError.toFixed(2), settled: +settled.toFixed(2), dist: +dist.toFixed(1), moving, botMoving, holdingAngle, blinded, headshotChance: null, headshot: null };
  const hit = Math.random() < chance;
  const missScale = 0.55 + aimError * 0.9;
  const end = hit ? to : to.clone().add(new THREE.Vector3(rand(-1.8, 1.8) * missScale, rand(-0.8, 1.4) * missScale, rand(-1.8, 1.8) * missScale));
  bot.shotsFired = (bot.shotsFired || 0) + 1;
  // A bot stops moving to fire its burst, then strafes again.
  bot.stopUntil = state.time + 0.34;
  spawnTracer(from, end, bot.team === 'T' ? 0xffc56a : 0xff8b6a);
  const botGun = WEAPONS[bot.weapon];
  const botShotKind = shotKindFor(bot.weapon, botGun);
  audio.shot(botShotKind, { x: bot.pos.x, z: bot.pos.z });
  // Incoming fire also chips walls: play the first surface the shot hits.
  const shotDx = end.x - from.x, shotDy = end.y - from.y, shotDz = end.z - from.z;
  const shotLen = Math.hypot(shotDx, shotDy, shotDz);
  if (shotLen > 0.2) {
    const shotTrace = world.traceBullet(from.x, from.y, from.z, shotDx / shotLen, shotDy / shotLen, shotDz / shotLen, shotLen, 1);
    if (shotTrace.impacts.length) {
      const imp = shotTrace.impacts[0];
      audio.impact(imp.wall ? 'wall' : (imp.box && imp.box.kind === 'metal' ? 'metal' : 'wood'), {
        x: from.x + (shotDx / shotLen) * imp.t,
        z: from.z + (shotDz / shotLen) * imp.t
      });
    }
  }
  if (!(hit && enemy.kind === 'player') && bot.team !== state.playerSide) {
    const near = shotPassPoint(from, end);
    if (near) audio.whizz(near);
  }
  bot.spotUntil = state.time + 1.4;
  if (bot.team === 'T') {
    tNoise(bot.pos, 40);
    noise(bot.pos, 40);
  } else {
    noise(bot.pos, 40);
    tNoise(bot.pos, 40);
  }
  if (hit) {
    // Headshots fit the range: likelier up close, much rarer at long range.
    const rangeFit = clamp(1.25 - dist / 42, 0.35, 1.15);
    const headshotChance = clamp((diff.headshot ?? 0.07) * rangeFit * (0.75 + settled * 0.45) + (holdingAngle ? 0.03 : 0), 0.01, 0.42);
    const headshot = Math.random() < headshotChance;
    if (bot.lastShotInfo) {
      bot.lastShotInfo.headshotChance = +headshotChance.toFixed(3);
      bot.lastShotInfo.headshot = headshot;
    }
    bot.lastHeadshot = headshot;
    // A body hit can land on the legs; leg hits slow more (see TAG_RULES).
    const zone = headshot ? 'head' : (Math.random() < 0.2 ? 'legs' : 'body');
    const source = { name: bot.name, x: bot.pos.x, z: bot.pos.z, lastHeadshot: headshot, team: bot.team, weapon: bot.weapon, bot, zone };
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
  // Keep stereo sound aligned with the current view, including spectating.
  if (state.spectating) audio.setListener(camera.position.x, camera.position.z, camera.rotation.y);
  else audio.setListener(player.pos.x, player.pos.z, player.yaw);
  for (const bot of bots) {
    if (!bot.alive) continue;
    const diff = botDifficultyFor(bot);
    const safeDt = Math.max(dt, 0.001);
    bot.velX = (bot.pos.x - (bot.prevX ?? bot.pos.x)) / safeDt;
    bot.velZ = (bot.pos.z - (bot.prevZ ?? bot.pos.z)) / safeDt;
    bot.prevX = bot.pos.x;
    bot.prevZ = bot.pos.z;
    bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
    bot.enemy = findVisibleEnemy(bot);
    bot.canSeeEnemy = !!bot.enemy;
    if (bot.enemy) {
      const enemy = bot.enemy;
      if (!bot.wasSeen) {
        bot.reactionAt = state.time + diff.reaction * rand(0.85, 1.2);
        bot.trackSince = state.time;
      }
      bot.lastSeenAt = state.time;
      bot.lastKnown = { x: enemy.x, z: enemy.z };
      bot.intelAt = state.time;
      bot.spotUntil = state.time + 1.1;
      registerTeamContact(enemy.x, enemy.z, bot);
      const keepTakingPost = bot.role !== 'mid' && bot.state === 'advance' && bot.mode === 'setup'
        && Math.hypot(enemy.x - bot.pos.x, enemy.z - bot.pos.z) > 33;
      if (!keepTakingPost) {
        bot.state = 'engage';
        botFace(bot, enemy.x, enemy.z);
      }
    } else if (bot.state === 'engage' && state.time - bot.lastSeenAt > 3.0) {
      bot.trackSince = 0;
      bot.state = 'push';
      bot.path = [];
      bot.waypoints = [];
      if (bomb.state === 'planted' && bot.retakeRole === 'save') {
        bot.mode = 'save';
        bot.state = 'save';
        bot.target = null;
        botSetObjective(bot, bot.home.x, bot.home.z, 'save');
      } else if (bomb.state === 'planted' && bot.retakeRole) {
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

    // Last CT alive: stop hunting when the bomb is not down; fall back to the
    // site hold and make the enemy come to you. Once planted, retake as usual.
    bot.lastAlive = teamAliveCount('CT') === 1;
    if (bot.lastAlive && bomb.state !== 'planted' && !bot.enemy
      && (bot.state === 'push' || bot.state === 'search' || bot.state === 'engage'
        || bot.mode === 'flank' || bot.mode === 'cutoff')) {
      bot.path = [];
      bot.waypoints = [];
      bot.retakeRole = null;
      botPlanAdvance(bot);
    }

    if (bomb.state === 'planted' && state.phase === 'live' && bot.retakeRole && bot.retakeRole !== 'save') {
      const enemyDist = bot.enemy ? Math.hypot(bot.enemy.x - bot.pos.x, bot.enemy.z - bot.pos.z) : Infinity;
      // The defuser keeps running for the bomb even under fire (he shoots back
      // on the move); guards stop to fight when an enemy is close.
      if (!bot.enemy || enemyDist > 19 || bot.retakeRole === 'defuse') {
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
    } else if (bot.state === 'save') {
      updateBotSave(bot, dt, diff);
    } else if (bot.state === 'defuse') {
      bot.model.update(dt, 0);
      botFace(bot, bomb.x, bomb.z);
      if (bomb.state !== 'planted' || Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) > 3.0) {
        if (bomb.state === 'planted' && bot.retakeRole) bot.state = 'push';
        else botPlanAdvance(bot);
      }
    } else {
      bot.model.update(dt, 0);
      botPlanAdvance(bot);
    }
  }

  for (const bot of bots) {
    if (!bot.alive) continue;
    updateBotUtility(bot);
  }
  syncBotTeamUtility();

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
        const ar = world.move(a, -(dx / d) * push, -(dz / d) * push, 0.4, 1.83);
        const br = world.move(b, (dx / d) * push, (dz / d) * push, 0.4, 1.83);
        a.x = ar.x;
        a.z = ar.z;
        b.x = br.x;
        b.z = br.z;
        bots[i].model.group.position.set(a.x, 0, a.z);
        bots[j].model.group.position.set(b.x, 0, b.z);
      }
    }
  }

  if (botTeam.active && state.time - botTeam.lastKnownAt > 10) botTeam.active = false;
}

// Footstep surface: wood on crates and counters, metal on the car and barrels, sand on the ground.
function footstepSurfaceAt(x, z, feetY = 0) {
  let top = null;
  for (const c of world.colliders || []) {
    if (x + 0.01 < c.minX || x - 0.01 > c.maxX || z + 0.01 < c.minZ || z - 0.01 > c.maxZ) continue;
    if (c.maxY > feetY + 0.3 || c.maxY < feetY - 0.3) continue;
    if (!top || c.maxY > top.maxY) top = c;
  }
  if (top) return top.kind === 'metal' ? 'metal' : 'wood';
  return 'sand';
}

// Enemy steps are positional: audio.js handles reach, pan and distance.
function updateEnemyFootsteps(dt) {
  if (!player.alive || state.phase !== 'live') return;
  for (const bot of enemyBotsForPlayer()) {
    if (!bot.alive) { bot.stepDist = 0; continue; }
    const speed = Math.hypot(bot.velX || 0, bot.velZ || 0);
    if (speed < 1.4 || speed > 9) { bot.stepDist = 0; continue; }
    bot.stepDist = (bot.stepDist || 0) + speed * dt;
    if (bot.stepDist >= 2.1) {
      bot.stepDist = 0;
      audio.footstep(speed > 3.0, { x: bot.pos.x, z: bot.pos.z, surface: footstepSurfaceAt(bot.pos.x, bot.pos.z, bot.pos.y || 0) });
    }
  }
  // Allied bots use the same positional steps, so nearby teammates are audible too.
  const allies = state.playerSide === 'T' ? tBots : bots;
  for (const bot of allies) {
    if (!bot.alive) { bot.stepDist = 0; continue; }
    const speed = Math.hypot(bot.velX || 0, bot.velZ || 0);
    if (speed < 1.4 || speed > 9) { bot.stepDist = 0; continue; }
    bot.stepDist = (bot.stepDist || 0) + speed * dt;
    if (bot.stepDist >= 2.1) {
      bot.stepDist = 0;
      audio.footstep(speed > 3.0, { x: bot.pos.x, z: bot.pos.z, surface: footstepSurfaceAt(bot.pos.x, bot.pos.z, bot.pos.y || 0) });
    }
  }
}

// ---------------------------------------------------------------- T-side bots
function tAliveBots() {
  return tBots.filter((bot) => bot.alive);
}

function tCarrier() {
  return tBots.find((bot) => bot.alive && bot.hasBomb) || null;
}

// Where this bot should go on the execute. The bomb carrier always walks to
// the called site centre and plants; the others take their plan spots.
function tAttackPoint(bot) {
  const site = tSite();
  if (bot.hasBomb && bomb.state === 'carried') return { x: site.x, z: site.z, look: { x: site.x, z: site.z } };
  if (bot.role === 'lurk') return bot.plan.lurkAttack;
  if (bot.role === 'entry') return { x: site.x, z: site.z, look: { x: site.x, z: site.z } };
  return bot.plan.mainAttack;
}

// Send a bot that just got the bomb (or a bot that lost it) back into the plan.
function resumeTPlanWithBomb(bot) {
  if (!bot || !bot.alive) return;
  bot.target = null;
  bot.path = [];
  bot.waypoints = [];
  bot.pathIndex = 0;
  bot.repathAt = 0;
  if (state.time >= tTeam.executeAt) {
    bot.state = 'execute';
    bot.mode = 'execute';
    const target = tAttackPoint(bot);
    bot.postLook = target.look || null;
    botSetObjective(bot, target.x, target.z, 'execute');
  } else {
    bot.state = 'advance';
    bot.mode = 'setup';
    bot.nextMoveAt = 0;
    bot.postLook = bot.stage.look || null;
    botSetObjective(bot, bot.stage.x, bot.stage.z, 'setup');
  }
}

// If the bomb lies on the ground, the nearest free T bot goes to pick it up.
function ensureBombRecovery() {
  if (state.phase !== 'live' || bomb.state !== 'dropped') return null;
  const alive = tAliveBots();
  if (!alive.length) return null;
  let recoverer = bomb.recoverer ? alive.find((bot) => bot.name === bomb.recoverer) : null;
  if (!recoverer) {
    const pool = alive.filter((bot) => bot.state !== 'plant');
    const choices = pool.length ? pool : alive;
    recoverer = choices.slice().sort((a, b) => Math.hypot(a.pos.x - bomb.x, a.pos.z - bomb.z) - Math.hypot(b.pos.x - bomb.x, b.pos.z - bomb.z))[0];
    if (!recoverer) return null;
    bomb.recoverer = recoverer.name;
    logBotEvent('bomb_recover', `${recoverer.name} goes to pick up the bomb`, recoverer, { x: +bomb.x.toFixed(2), z: +bomb.z.toFixed(2) });
  }
  if (recoverer.state === 'recover' || recoverer.state === 'engage') return recoverer;
  recoverer.state = 'recover';
  recoverer.mode = 'recover';
  recoverer.lastKnown = { x: bomb.x, z: bomb.z };
  recoverer.intelAt = state.time;
  botSetObjective(recoverer, bomb.x, bomb.z, 'recover');
  return recoverer;
}

function tUpdateRecover(bot, dt, diff) {
  if (bomb.state !== 'dropped') {
    if (bot.hasBomb) resumeTPlanWithBomb(bot);
    else {
      bot.state = 'advance';
      bot.mode = 'setup';
      bot.target = null;
      bot.nextMoveAt = 0;
      botSetObjective(bot, bot.stage.x, bot.stage.z, 'setup');
    }
    return;
  }
  // Flames on the C4: step out of them, and wait for them to burn out
  // before walking back to pick the bomb up.
  const inFire = fireZones.find((zone) => Math.hypot(bot.pos.x - zone.x, bot.pos.z - zone.z) < zone.r + 0.8);
  if (inFire) {
    const ax = bot.pos.x - inFire.x;
    const az = bot.pos.z - inFire.z;
    const d = Math.hypot(ax, az) || 1;
    const tx = inFire.x + (ax / d) * (inFire.r + 2.6);
    const tz = inFire.z + (az / d) * (inFire.r + 2.6);
    if (!bot.fireEscape || Math.hypot(bot.fireEscape.x - tx, bot.fireEscape.z - tz) > 0.8) {
      bot.fireEscape = { x: tx, z: tz };
      botSetObjective(bot, tx, tz, 'recover');
    }
    botAdvanceObjective(bot, dt, diff.speed * 1.08);
    return;
  }
  if (fireZones.some((zone) => Math.hypot(bomb.x - zone.x, bomb.z - zone.z) < zone.r + 0.6)) {
    bot.model.update(dt, 0);
    return;
  }
  if (state.time - (bomb.droppedAt || 0) < BOMB_DROP_SETTLE) {
    bot.model.update(dt, 0);
    return;
  }
  if (Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) <= BOMB_PICKUP_RADIUS) {
    if (!takeBombByBot(bot)) bot.model.update(dt, 0);
    return;
  }
  if (!bot.target || Math.hypot(bot.target.x - bomb.x, bot.target.z - bomb.z) > 0.6) {
    botSetObjective(bot, bomb.x, bomb.z, 'recover');
  }
  if (botAdvanceObjective(bot, dt, diff.speed * 1.06)) {
    if (!takeBombByBot(bot)) bot.model.update(dt, 0);
  }
}

function tSiteClear(site) {
  if (!site) return false;
  if (state.playerSide === 'CT' && player.alive
    && Math.hypot(player.pos.x - site.x, player.pos.z - site.z) < site.r + 1) return false;
  return !bots.some((bot) => bot.alive
    && Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) < site.r + 9.5);
}

// The carrier only waits to plant when a CT is right on top of him (or on the
// site). A last CT hiding elsewhere must not stop the plant forever.
function tPlantSafe(site, carrier) {
  if (!site || !carrier) return false;
  if (state.playerSide === 'CT' && player.alive
    && Math.hypot(player.pos.x - site.x, player.pos.z - site.z) < site.r + 1) return false;
  return !bots.some((bot) => bot.alive && Math.hypot(bot.pos.x - carrier.pos.x, bot.pos.z - carrier.pos.z) < 6.5);
}

function tSite() {
  return world.sites.find((site) => site.name === (state.tPlanSite || (tBots[0] ? tBots[0].site : 'A'))) || world.sites[0];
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
  logBotEvent('post_plant', `T bots hold site ${bomb.site ? bomb.site.name : tSite().name} around the bomb`, null, { site: bomb.site ? bomb.site.name : tSite().name });
}

function tStartPlant(bot) {
  if (!bot || !bot.alive || !bot.hasBomb || bomb.state !== 'carried') return false;
  const site = tSite();
  if (!site) return false;
  // Put the C4 on the ground just ahead of the bot, inside the site, then plant.
  const spot = bombPlantSpot(bot.pos.x, bot.pos.z, Math.sin(bot.yaw), Math.cos(bot.yaw), site);
  bot.hasBomb = false;
  bomb.state = 'planting';
  bomb.carrier = null;
  bomb.planter = bot;
  bomb.recoverer = null;
  bomb.site = site;
  bomb.x = spot.x;
  bomb.z = spot.z;
  bomb.plant = 0;
  ensureBombModel(spot.x, spot.z);
  bot.state = 'plant';
  bot.mode = 'plant';
  bot.plantSite = site;
  bot.plantProgress = 0;
  bot.plantPauseUntil = 0;
  bot.waypoints = [];
  bot.path = [];
  bot.target = null;
  botFace(bot, spot.x, spot.z);
  logBotEvent('plant_start', `${bot.name} puts the C4 down at site ${site.name}`, bot, { site: site.name, x: +spot.x.toFixed(2), z: +spot.z.toFixed(2) });
  return true;
}

function tUpdatePlant(bot, dt, diff) {
  if (bomb.state !== 'planting' || bomb.planter !== bot) {
    if (bomb.state === 'planted') {
      bot.state = 'post';
      bot.mode = 'post';
      bot.target = null;
      bot.post = bot.post || bot.plan.postHolds[bot.index % bot.plan.postHolds.length];
      bot.postLook = bot.post.look || { x: bomb.x, z: bomb.z };
      return;
    }
    if (bomb.state === 'dropped') {
      // The plant was cancelled: rejoin the plan (the C4 is on the ground).
      bot.state = 'advance';
      bot.mode = 'setup';
      bot.target = null;
      bot.nextMoveAt = 0;
      return;
    }
    bot.state = 'execute';
    bot.mode = 'execute';
    bot.target = null;
    return;
  }
  const site = bot.plantSite || tSite();
  if (Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) > 1.25) {
    // Walk to the C4 lying on the ground first.
    if (!bot.target || Math.hypot(bot.target.x - bomb.x, bot.target.z - bomb.z) > 0.2) {
      botSetObjective(bot, bomb.x, bomb.z, 'plant');
    }
    if (!botAdvanceObjective(bot, dt, diff.speed * 0.95)) return;
  }
  // Fire on the C4: stop the plant, leave the bomb on the ground and step off.
  if (fireZones.some((zone) => Math.hypot(bot.pos.x - zone.x, bot.pos.z - zone.z) < zone.r)) {
    cancelBombPlant(bot, 'fire on the bomb');
    return;
  }
  bot.model.update(dt, 0);
  botFace(bot, site.x, site.z);
  bot.plantProgress += dt;
  bomb.plant = Math.min(PLANT_TIME, bot.plantProgress);
  if (bot.plantProgress >= PLANT_TIME) {
    plantBomb(site, bomb.x, bomb.z, bot);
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
      bot.nextMoveAt = tTeam.executeAt + (bot.role === 'lurk' ? rand(1.5, 3.0) : rand(0, 1.0));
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
    bot.mode = 'execute';
    const target = tAttackPoint(bot);
    bot.postLook = target.look || null;
    botSetObjective(bot, target.x, target.z, 'execute');
  }
}

function tUpdateExecute(bot, dt, diff) {
  const site = tSite();
  const target = tAttackPoint(bot);
  if (!bot.target || Math.hypot(bot.target.x - target.x, bot.target.z - target.z) > 0.5) {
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
    bot.coverPushAt = state.time + rand(7, 11) + (bot.role === 'lurk' ? 5 : 0);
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
    bot.searchPauseUntil = state.time + rand(0.45, 0.9);
  }
}

function tUpdateHunt(bot, dt, diff) {
  // The bomb carrier plants first: chase only while the site is not clear.
  if (bot.hasBomb && bomb.state === 'carried' && state.time >= tTeam.executeAt && tPlantSafe(tSite(), bot)) {
    bot.state = 'execute';
    bot.mode = 'execute';
    bot.target = null;
    bot.path = [];
    bot.waypoints = [];
    return;
  }
  if (!bot.lastKnown) {
    bot.state = state.time >= tTeam.executeAt ? 'execute' : 'hold';
    bot.target = null;
    return;
  }
  if (!bot.target || Math.hypot(bot.target.x - bot.lastKnown.x, bot.target.z - bot.lastKnown.z) > 0.6) {
    botSetObjective(bot, bot.lastKnown.x, bot.lastKnown.z, 'hunt');
  }
  if (botAdvanceObjective(bot, dt, diff.speed * 1.03)) {
    bot.state = 'search';
    tBeginSiteSearch(bot);
  }
}

function tUpdateCover(bot, dt, diff) {
  const site = tSite();
  if (bot.hasBomb && bomb.state === 'carried' && Math.hypot(bot.pos.x - site.x, bot.pos.z - site.z) > site.r * 0.9) {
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
  const contact = state.time - tTeam.lastKnownAt < 8 ? tTeam.lastKnown : null;
  const look = contact || bot.postLook || { x: bomb.x, z: bomb.z };
  const scan = contact ? 0.08 : 0.2;
  botTurnToYaw(bot, Math.atan2(look.x - bot.pos.x, look.z - bot.pos.z) + Math.sin(state.time * 0.9 + bot.index * 1.7) * scan, dt, contact ? 4.2 : 2.0);
  if (bomb.defuse > 0.2) {
    const close = Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) < 10;
    if (close || bot.role === 'entry') {
      bot.state = 'contest';
      bot.contestUntil = state.time + 6;
      botSetObjective(bot, bomb.x, bomb.z, 'contest');
      return;
    }
  }
  if (!tSiteClear(site) && state.time - bot.postHoldAt > 18) tBeginSiteSearch(bot);
}

function tUpdateContest(bot, dt, diff) {
  if (Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) > 3.0) {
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
  const site = tSite();
  for (const bot of tBots) {
    if (!bot.alive) continue;
    const diff = botDifficultyFor(bot);
    const safeDt = Math.max(dt, 0.001);
    bot.velX = (bot.pos.x - (bot.prevX ?? bot.pos.x)) / safeDt;
    bot.velZ = (bot.pos.z - (bot.prevZ ?? bot.pos.z)) / safeDt;
    bot.prevX = bot.pos.x;
    bot.prevZ = bot.pos.z;
    bot.model.group.position.set(bot.pos.x, 0, bot.pos.z);
    bot.enemy = findVisibleEnemy(bot);
    bot.canSeeEnemy = !!bot.enemy;
    // Walk over the dropped C4 to pick it up (after a short settle delay).
    if (bomb.state === 'dropped' && state.time - (bomb.droppedAt || 0) >= BOMB_DROP_SETTLE
      && Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z) <= BOMB_PICKUP_RADIUS) {
      takeBombByBot(bot);
    }
    if (bot.enemy) {
      const enemy = bot.enemy;
      if (!bot.wasSeen) {
        bot.reactionAt = state.time + diff.reaction * rand(0.85, 1.2);
        bot.trackSince = state.time;
      }
      bot.lastSeenAt = state.time;
      bot.lastKnown = { x: enemy.x, z: enemy.z };
      bot.intelAt = state.time;
      bot.spotUntil = state.time + 1.1;
      tTeam.lastKnown = { x: enemy.x, z: enemy.z };
      tTeam.lastKnownAt = state.time;
      for (const ally of tBots) {
        if (ally === bot || !ally.alive || ally.lastAlive) continue;
        if (ally.state === 'plant' || ally.state === 'post' || ally.state === 'posthold' || ally.state === 'contest') continue;
        if (ally.hasBomb && bomb.state === 'carried') continue;
        if (Math.hypot(ally.pos.x - bot.pos.x, ally.pos.z - bot.pos.z) > 26) continue;
        ally.lastKnown = { x: enemy.x, z: enemy.z };
        ally.intelAt = state.time;
        if (ally.state === 'cover' || ally.state === 'search' || ally.state === 'hold') {
          ally.state = 'hunt';
          botSetObjective(ally, enemy.x, enemy.z, 'hunt');
        }
      }
      const enemyDist = Math.hypot(enemy.x - bot.pos.x, enemy.z - bot.pos.z);
      const holdingPost = bot.state === 'post' || bot.state === 'posthold';
      if (bot.state === 'plant') {
        // Keep planting under distant fire; only an enemy right on top of the
        // planter makes him stop, and the C4 stays on the ground.
        if (enemyDist < 6.5 && bot.plantProgress < PLANT_TIME - 0.6) {
          if (bomb.state === 'planting' && bomb.planter === bot) cancelBombPlant(bot, 'enemy on top of the planter');
          bot.plantProgress = 0;
          bot.state = 'engage';
          botFace(bot, enemy.x, enemy.z);
        }
      } else if (holdingPost) {
        if (enemyDist < 8.5) {
          bot.state = 'engage';
          botFace(bot, enemy.x, enemy.z);
        }
      } else if (bot.state === 'engage' || enemyDist < 12) {
        bot.state = 'engage';
        botFace(bot, enemy.x, enemy.z);
      }
    } else if (bot.state === 'engage' && state.time - bot.lastSeenAt > 2.9) {
      bot.trackSince = 0;
      bot.path = [];
      bot.waypoints = [];
      if (bomb.state === 'planted') {
        bot.state = 'post';
        bot.mode = 'post';
        bot.target = null;
        bot.postLook = bot.post ? bot.post.look : { x: bomb.x, z: bomb.z };
      } else if (bot.hasBomb && bomb.state === 'carried') {
        // Picked the C4 up mid-fight and lost sight: rejoin the plan.
        resumeTPlanWithBomb(bot);
      } else if (bomb.state === 'dropped' && bot.name === bomb.recoverer) {
        bot.state = 'recover';
        bot.mode = 'recover';
        bot.lastKnown = { x: bomb.x, z: bomb.z };
        botSetObjective(bot, bomb.x, bomb.z, 'recover');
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

    // Last T alive: if the bomb is down, stop hunting and hold a post; if it is
    // still carried, stop chasing and go plant it yourself.
    bot.lastAlive = teamAliveCount('T') === 1;
    if (bot.lastAlive && !bot.enemy) {
      bot.tradeAt = 0;
      if (bomb.state === 'planted') {
        if (bot.state === 'hunt' || bot.state === 'search' || bot.state === 'cover' || bot.state === 'engage') {
          bot.state = 'post';
          bot.mode = 'post';
          bot.target = null;
          bot.path = [];
          bot.waypoints = [];
          bot.postLook = bot.post ? bot.post.look : { x: bomb.x, z: bomb.z };
        }
      } else if (bomb.state === 'dropped'
        && (bot.state === 'hunt' || bot.state === 'search' || bot.state === 'hold' || bot.state === 'advance'
          || (bot.state === 'recover' && bot.name !== bomb.recoverer))) {
        bot.state = 'recover';
        bot.mode = 'recover';
        bot.target = null;
        bot.path = [];
        bot.waypoints = [];
        botSetObjective(bot, bomb.x, bomb.z, 'recover');
      } else if (bomb.state === 'carried'
        && (bot.state === 'hunt' || bot.state === 'search' || bot.state === 'hold' || bot.state === 'advance')) {
        bot.state = 'execute';
        bot.mode = 'execute';
        bot.target = null;
        bot.path = [];
        bot.waypoints = [];
        bot.postLook = bot.attack ? (bot.attack.look || null) : null;
      }
    }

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
    } else if (bot.state === 'recover') {
      tUpdateRecover(bot, dt, diff);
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

    // Execute utility: the entry (or the next T in the push) throws one smoke
    // into the site and one flashbang over it, then keeps walking in.
    if (bot.state === 'execute' && bomb.state === 'carried') tryTBotExecuteUtility(bot);

    if (bot.enemy && bot.state !== 'engage' && bot.state !== 'plant') tFire(bot, diff, dt);

    const carrier = tCarrier();
    if (carrier && carrier.state !== 'engage' && carrier.state !== 'plant' && carrier.hasBomb && bomb.state === 'carried'
      && tPlantSafe(site, carrier) && Math.hypot(carrier.pos.x - site.x, carrier.pos.z - site.z) <= Math.max(1.4, site.r - 0.1)) {
      tStartPlant(carrier);
    }
  }
  ensureBombRecovery();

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
        const ar = world.move(a, -(dx / d) * push, -(dz / d) * push, 0.4, 1.83);
        const br = world.move(b, (dx / d) * push, (dz / d) * push, 0.4, 1.83);
        a.x = ar.x; a.z = ar.z; b.x = br.x; b.z = br.z;
        tBots[i].model.group.position.set(a.x, 0, a.z);
        tBots[j].model.group.position.set(b.x, 0, b.z);
      }
    }
  }
  tTeam.active = state.time - tTeam.lastKnownAt < 10;
}

function tNoise(position, radius) {
  const approx = { x: position.x + rand(-2.8, 2.8), z: position.z + rand(-2.8, 2.8) };
  let heard = false;
  for (const bot of tBots) {
    if (!bot.alive) continue;
    const dist = Math.hypot(bot.pos.x - position.x, bot.pos.z - position.z);
    if (dist > radius) continue;
    heard = true;
    if (bot.lastAlive) continue;
    if (state.time - bot.noiseAt < 1.2) continue;
    bot.noiseAt = state.time;
    bot.lastKnown = { ...approx };
    bot.intelAt = state.time;
    if (bomb.state === 'planted') continue;
    if (bot.hasBomb && bomb.state === 'carried') continue;
    if (dist < 30 && (bot.state === 'cover' || bot.state === 'search')) {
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
    .filter((bot) => !bot.lastAlive && bot.state !== 'plant' && !(bot.hasBomb && bomb.state === 'carried') && Math.hypot(bot.pos.x - deadBot.pos.x, bot.pos.z - deadBot.pos.z) < 38)
    .sort((a, b) => Math.hypot(a.pos.x - deadBot.pos.x, a.pos.z - deadBot.pos.z) - Math.hypot(b.pos.x - deadBot.pos.x, b.pos.z - deadBot.pos.z))
    .slice(0, 2);
  allies.forEach((bot, index) => {
    bot.tradeAt = state.time + 0.7 + index * 0.4;
    bot.tradeTarget = point;
  });
}

// The C4 falls where the carrier died. A bot that was planting drops it too.
function dropBombOnTBotDeath(bot) {
  if (!bot) return;
  if (bot.hasBomb) {
    bot.hasBomb = false;
    dropBombAt(bot.pos.x, bot.pos.z, bot, 'carrier killed');
    return;
  }
  if (bomb.state === 'planting' && bomb.planter === bot) {
    cancelBombPlant(bot, 'planter killed');
  }
}

function damageBot(bot, amount, headshot, source) {
  if (!bot.alive) return null;
  const raw = amount;
  if (source && source.zone) applyBotTag(bot, source.zone, source.weapon);
  amount = botArmorDamage(bot, amount, headshot, source || {});
  const sourceName = source && source.name ? source.name : 'YOU';
  const sourceX = source && typeof source.x === 'number' ? source.x : player.pos.x;
  const sourceZ = source && typeof source.z === 'number' ? source.z : player.pos.z;
  const hpBefore = bot.hp;
  bot.hp -= amount;
  const dealt = Math.max(0, Math.min(hpBefore, amount));
  const blocked = Math.max(0, raw - amount);
  if (sourceName !== bot.name) {
    if (!bot.roundDamageBy) bot.roundDamageBy = {};
    bot.roundDamageBy[sourceName] = (bot.roundDamageBy[sourceName] || 0) + dealt;
  }
  bot.lastHurtAt = state.time;
  if (sourceName === 'YOU') bot.playerDamage = (bot.playerDamage || 0) + amount;
  bot.lastKnown = { x: sourceX, z: sourceZ };
  bot.intelAt = state.time;
  bot.combatSwitchAt = 0;
  if (!bot.canSeeEnemy) {
    if ((bot.state === 'push' || bot.state === 'search' || bot.state === 'defuse')
      && !(bot.lastAlive && bomb.state !== 'planted')) {
      bot.state = 'push';
      botSetObjective(bot, sourceX, sourceZ, 'hunt');
    } else if (bot.state === 'hold' || bot.state === 'advance') {
      // Shot while holding: do not abandon the angle. Face the shot instead.
      bot.postLook = { x: sourceX, z: sourceZ };
    }
  }
  registerTeamContact(sourceX, sourceZ, bot, { sound: true });
  if (sourceName !== 'YOU') tNoise(bot.pos, 38);
  let killed = false;
  if (bot.hp <= 0) {
    killBot(bot, headshot, source);
    killed = true;
  }
  return { dealt, blocked, killed };
}

function teamAliveCount(team) {
  const list = team === 'CT' ? bots : tBots;
  let count = 0;
  for (const bot of list) if (bot.alive) count++;
  if (player.alive && state.playerSide === team) count++;
  return count;
}

// A site anchor died before the plant: the mid player (or a spare anchor from
// a stacked site) rotates across to fill the empty site role.
function rotateCTOnDeath(deadBot) {
  if (bomb.state === 'planted' || state.phase !== 'live') return;
  const area = deadBot.role;
  if (area !== 'A' && area !== 'B') return;
  const alive = bots.filter((bot) => bot.alive);
  if (alive.length < 2) return;
  const anchorsAt = (role) => alive.filter((bot) => bot.role === role).length;
  if (anchorsAt(area) > 0) return;
  const candidates = alive
    .filter((bot) => bot.role === 'mid' || anchorsAt(bot.role) > 1)
    .sort((a, b) => Math.hypot(a.pos.x - deadBot.pos.x, a.pos.z - deadBot.pos.z) - Math.hypot(b.pos.x - deadBot.pos.x, b.pos.z - deadBot.pos.z));
  const rotator = candidates[0];
  if (!rotator) return;
  const plan = world.tactical[area] || world.tactical.mid;
  rotator.rotationFrom = rotator.role;
  rotator.role = area;
  rotator.retakeRole = null;
  rotator.rotatedAt = state.time;
  rotator.holdIndex = ((deadBot.holdIndex ?? 0) + 1) % Math.max(1, plan.holds.length);
  rotator.checkUntil = 0;
  botPlanAdvance(rotator);
  const idx = bots.indexOf(rotator);
  if (idx >= 0) {
    botTeam.lastRotate = { from: rotator.rotationFrom, to: area, bot: rotator.name, at: state.time, dead: deadBot.name };
    logBotEvent('rotate', `${rotator.name} rotates from ${rotator.rotationFrom} to ${area} after ${deadBot.name} died`, rotator, { from: rotator.rotationFrom, to: area, reason: 'death' });
  }
}

function creditBotKill(source) {
  if (!source) return;
  const bot = source.bot || (source.profile ? source : null);
  if (!bot) return;
  if (typeof bot.roundKills === 'number') bot.roundKills++;
  if (typeof bot.kills === 'number') bot.kills++;
  if (bot.profile) bot.profile.kills = (bot.profile.kills || 0) + 1;
}

function findBotProfile(name) {
  for (const team of ['CT', 'T']) {
    for (const profile of botProfiles[team] || []) if (profile.name === name) return profile;
  }
  return null;
}

// An assist goes to every other attacker who dealt 40+ damage to the victim
// (the same threshold CS:GO uses). Works for the player and for bots.
function creditAssists(record, killerName) {
  if (!record) return;
  for (const [name, damage] of Object.entries(record)) {
    if (name === killerName || !(damage >= 40)) continue;
    if (name === 'YOU') {
      state.assists++;
      continue;
    }
    const profile = findBotProfile(name);
    if (profile) profile.assists = (profile.assists || 0) + 1;
    for (const entity of bots) if (entity.name === name) entity.assists = (entity.assists || 0) + 1;
    for (const entity of tBots) if (entity.name === name) entity.assists = (entity.assists || 0) + 1;
  }
}

function killBot(bot, headshot, source) {
  if (!bot.alive) return;
  const byPlayer = !source || source.name === 'YOU';
  const attacker = source && source.name ? source.name : 'YOU';
  const weaponId = (source && source.weapon) || (byPlayer ? player.weapon : '');
  bot.alive = false;
  bot.hp = 0;
  bot.state = 'dead';
  bot.model.setDead();
  dropBotWeapon(bot);
  bot.deaths = (bot.deaths || 0) + 1;
  if (bot.profile) {
    bot.profile.deaths = bot.deaths;
    bot.profile.loadout = freshBotLoadout();
  }
  if (byPlayer) {
    state.kills++;
    state.roundKills++;
    if (headshot) state.headshots++;
    const rewardWeapon = source && source.weapon && (WEAPONS[source.weapon] || GRENADES[source.weapon]) ? source.weapon : player.weapon;
    addMoney(killRewardFor(rewardWeapon), 'Kill');
    updateAmmo();
  } else if (source && source.team === 'T') {
    creditBotKill(source);
  }
  creditAssists(bot.roundDamageBy, attacker);
  bot.roundDamageBy = {};
  audio.kill(byPlayer && headshot);
  addKillFeed({ attacker, victim: bot.name, weapon: weaponId }, headshot, byPlayer);
  if (state.spectating) updateSpectateHud();
  if (bomb.state === 'planted') {
    if (bot.retakeRole === 'defuse') assignRetakeRoles();
  } else {
    const contactX = source && typeof source.x === 'number' ? source.x : bot.pos.x;
    const contactZ = source && typeof source.z === 'number' ? source.z : bot.pos.z;
    registerTeamContact(contactX, contactZ, null, { sound: true });
    rotateCTOnDeath(bot);
  }
  checkEliminations();
}

function damageTBot(bot, amount, headshot, source) {
  if (!bot.alive) return null;
  const raw = amount;
  if (source && source.zone) applyBotTag(bot, source.zone, source.weapon);
  amount = botArmorDamage(bot, amount, headshot, source || {});
  const sourceName = source && source.name ? source.name : '';
  const hpBefore = bot.hp;
  bot.hp -= amount;
  const dealt = Math.max(0, Math.min(hpBefore, amount));
  const blocked = Math.max(0, raw - amount);
  if (sourceName && sourceName !== bot.name) {
    if (!bot.roundDamageBy) bot.roundDamageBy = {};
    bot.roundDamageBy[sourceName] = (bot.roundDamageBy[sourceName] || 0) + dealt;
  }
  bot.lastHurtAt = state.time;
  const sourceX = source && typeof source.x === 'number' ? source.x : bot.pos.x;
  const sourceZ = source && typeof source.z === 'number' ? source.z : bot.pos.z;
  const hitDist = Math.hypot(sourceX - bot.pos.x, sourceZ - bot.pos.z);
  bot.lastKnown = { x: sourceX, z: sourceZ };
  bot.intelAt = state.time;
  bot.combatSwitchAt = 0;
  // Being hit does not stop a plant (only death or an enemy on top of the
  // planter does), so the shooter cannot reset the C4 forever from afar.
  if (bot.state !== 'engage' && bot.state !== 'plant' && bot.state !== 'post' && bot.state !== 'posthold' && bot.state !== 'contest'
    && hitDist < 10 && !(bot.lastAlive && bomb.state !== 'planted')) {
    bot.state = 'hunt';
    botSetObjective(bot, sourceX, sourceZ, 'hunt');
  } else if (bot.state === 'post' || bot.state === 'posthold' || bot.state === 'contest' || bot.state === 'hold') {
    bot.postLook = { x: sourceX, z: sourceZ };
  }
  tTeam.lastKnown = { x: sourceX, z: sourceZ };
  tTeam.lastKnownAt = state.time;
  tNoise({ x: sourceX, z: sourceZ }, 38);
  let killed = false;
  if (bot.hp <= 0) {
    killTBot(bot, headshot, source);
    killed = true;
  }
  return { dealt, blocked, killed };
}

function killTBot(bot, headshot, source) {
  if (!bot.alive) return;
  bot.alive = false;
  bot.hp = 0;
  bot.state = 'dead';
  bot.plantProgress = 0;
  bot.deaths = (bot.deaths || 0) + 1;
  if (bot.profile) {
    bot.profile.deaths = bot.deaths;
    bot.profile.loadout = freshBotLoadout();
  }
  const byPlayer = !!source && source.name === 'YOU';
  const attacker = byPlayer ? 'YOU' : (source && source.name ? source.name : 'CT');
  const weaponId = (source && source.weapon) || (byPlayer ? player.weapon : '');
  if (byPlayer) {
    state.kills++;
    state.roundKills++;
    if (headshot) state.headshots++;
    const rewardWeapon = source && source.weapon && (WEAPONS[source.weapon] || GRENADES[source.weapon]) ? source.weapon : player.weapon;
    addMoney(killRewardFor(rewardWeapon), 'Kill');
    updateAmmo();
    audio.kill(headshot);
  } else if (source && source.team === 'CT') {
    creditBotKill(source);
  }
  creditAssists(bot.roundDamageBy, attacker);
  bot.roundDamageBy = {};
  bot.model.setDead();
  dropBotWeapon(bot);
  addKillFeed({ attacker, victim: bot.name, weapon: weaponId }, headshot, byPlayer);
  if (state.spectating) updateSpectateHud();
  dropBombOnTBotDeath(bot);
  if (source && source.team === 'CT') tScheduleTrade(bot, source);
  checkEliminations();
}

function checkEliminations() {
  if (state.phase !== 'live') return;
  if (!teamAlive('CT')) {
    endRound('T', 'Enemy team eliminated');
    return;
  }
  if (!teamAlive('T') && bomb.state !== 'planted') {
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
  const approx = { x: position.x + rand(-2.8, 2.8), z: position.z + rand(-2.8, 2.8) };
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
    if (bomb.state === 'planted' || bot.lastAlive) continue;
    if (dist < 20 && (bot.state === 'hold' || bot.state === 'advance' || bot.state === 'search')) {
      bot.state = 'push';
      botSetObjective(bot, approx.x, approx.z, 'hunt');
    }
  }
  if (!heard || bomb.state === 'planted') return;
  if (state.time - botTeam.noisePlanAt < 5) return;
  botTeam.noisePlanAt = state.time;
  registerTeamContact(approx.x, approx.z, null, { sound: true });
}

// ---------------------------------------------------------------- grenades
const GRENADE_ORDER = ['he', 'flash', 'smoke', 'molotov', 'incendiary', 'decoy'];
const GRENADE_COLORS = { he: 0x5a6a3a, flash: 0xd8dde2, smoke: 0x8a968c, molotov: 0xb65a2a, incendiary: 0xd84315, decoy: 0xc49a3a };
const GRENADE_WINDUP_TIME = 0.38;

function sideAllowsGrenade(id, side) {
  const def = GRENADES[id];
  if (!def) return false;
  return !def.side || def.side === side;
}

function sideLockedGrenade(id) {
  return !sideAllowsGrenade(id, state.playerSide);
}

function isFireGrenade(type) {
  return type === 'molotov' || type === 'incendiary';
}

function disposeUtilityGroup(group) {
  scene.remove(group);
  disposeTree(group);
}

function availableGrenadeTypes() {
  return GRENADE_ORDER.filter((key) => player.grenades[key] > 0);
}

function selectedGrenade() {
  return state.grenade && player.grenades[state.grenade] > 0 ? state.grenade : null;
}

function exitGrenadeMode() {
  state.grenadeWindup = null;
  if (!state.grenade) return;
  state.grenade = null;
  updateUtilityHud();
  updateAmmo();
}

function cycleGrenade() {
  if (!player.alive || (state.phase !== 'live' && state.phase !== 'practice') || state.paused) return false;
  if (state.grenadeWindup) return false;
  const types = availableGrenadeTypes();
  if (!types.length) {
    state.grenade = null;
    updateUtilityHud();
    updateAmmo();
    toast('No grenades — buy one during the buy phase.');
    return false;
  }
  const index = types.indexOf(selectedGrenade());
  state.grenade = types[(index + 1) % types.length];
  player.switching = Math.max(player.switching, 0.18);
  state.inspect = 0;
  setScoped(false);
  firingHeld = false;
  updateUtilityHud();
  updateAmmo();
  toast(`${GRENADES[state.grenade].name} ready · LMB throw · RMB underhand`, 1500);
  return true;
}

// LMB / RMB / phone button starts a short wind-up; the grenade leaves the hand
// when the wind-up finishes (releaseGrenadeThrow).
function throwGrenade(underhand = false) {
  if (!player.alive || (state.phase !== 'live' && state.phase !== 'practice') || state.paused) return false;
  if (state.grenadeWindup) return false;
  const type = selectedGrenade() || availableGrenadeTypes()[0];
  if (!type) {
    state.grenade = null;
    updateUtilityHud();
    updateAmmo();
    toast('No grenades — buy one during the buy phase.');
    return false;
  }
  state.grenade = type;
  state.grenadeWindup = { type, underhand: !!underhand, t: 0, duration: GRENADE_WINDUP_TIME };
  state.inspect = 0;
  setScoped(false);
  firingHeld = false;
  audio.pin();
  audio.uiClick();
  updateUtilityHud();
  updateAmmo();
  return true;
}

function releaseGrenadeThrow({ type, underhand }) {
  if (!player.alive || (state.phase !== 'live' && state.phase !== 'practice') || state.paused) return false;
  if ((player.grenades[type] || 0) <= 0) {
    state.grenade = selectedGrenade() || availableGrenadeTypes()[0] || null;
    updateUtilityHud();
    updateAmmo();
    return false;
  }
  player.grenades[type]--;
  const angles = aimAngles();
  const dir = forwardFrom(angles.yaw, clamp(angles.pitch + (underhand ? 0.02 : 0.12), -1.2, 1.2));
  const group = new THREE.Group();
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 8, 6),
    new THREE.MeshStandardMaterial({ color: GRENADE_COLORS[type], roughness: 0.55, metalness: 0.25 })
  ));
  const origin = camera.position.clone().addScaledVector(dir, underhand ? 0.32 : 0.45);
  if (underhand) origin.y -= 0.22;
  group.position.copy(origin);
  scene.add(group);
  utilityProjectiles.push({
    type,
    team: state.playerSide,
    underhand,
    group,
    originX: origin.x,
    originZ: origin.z,
    vel: dir.clone().multiplyScalar(underhand ? 9.7 : GRENADE_THROW_SPEED).add(new THREE.Vector3(0, underhand ? 2.2 : GRENADE_THROW_UP, 0)),
    fuse: type === 'smoke' ? 6 : isFireGrenade(type) ? 2.2 : 1.7
  });
  const remaining = availableGrenadeTypes();
  state.grenade = remaining.includes(type) ? type : remaining[0] || null;
  audio.uiClick();
  updateUtilityHud();
  updateAmmo();
  const next = state.grenade ? ` · ${GRENADES[state.grenade].short} next` : ' — no grenades left';
  toast(`${GRENADES[type].name} ${underhand ? 'lobbed' : 'thrown'}${next}.`, 1200);
  return true;
}

function throwBotUtility(bot, type, target, plan) {
  if (!plan || !plan.vel) return false;
  // CT bots carry the Incendiary Grenade; T bots carry the Molotov.
  const actualType = plan.type || (type === 'molotov' && bot.team === 'CT' ? 'incendiary' : type);
  const origin = new THREE.Vector3(bot.pos.x, BOT_THROW_ORIGIN_Y, bot.pos.z);
  const group = new THREE.Group();
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 8, 6),
    new THREE.MeshStandardMaterial({ color: GRENADE_COLORS[actualType], roughness: 0.55, metalness: 0.25 })
  ));
  group.position.copy(origin);
  scene.add(group);
  utilityProjectiles.push({
    type: actualType,
    team: bot.team,
    owner: bot,
    underhand: false,
    group,
    originX: origin.x,
    originZ: origin.z,
    vel: new THREE.Vector3(plan.vel.vx, plan.vel.vy, plan.vel.vz),
    fuse: plan.fuse
  });
  botFace(bot, target.x, target.z);
  return true;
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
  group.position.set(center.x, Math.max(ground, center.y - 1.0) + 1.3, center.z);
  const mat = new THREE.MeshBasicMaterial({ color: 0xd6dcd6, transparent: true, opacity: 0.88, depthWrite: false });
  const mat2 = new THREE.MeshBasicMaterial({ color: 0xb9c2bc, transparent: true, opacity: 0.82, depthWrite: false });
  mat.userData.baseOpacity = 0.88;
  mat2.userData.baseOpacity = 0.82;
  // A thick cloud of puffs fills the 3.7 m smoke radius.
  for (let i = 0; i < 16; i++) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(rand(1.0, 1.55), 1), i % 2 ? mat2 : mat);
    const angle = (i / 16) * Math.PI * 2 + rand(-0.3, 0.3);
    const radius = i < 6 ? rand(0, 0.9) : rand(1.1, 2.2);
    puff.position.set(Math.cos(angle) * radius, rand(-0.35, 1.55), Math.sin(angle) * radius);
    puff.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
    group.add(puff);
  }
  group.visible = false;
  group.scale.setScalar(0.15);
  scene.add(group);
  const born = state.time;
  smokeClouds.push({
    group, mats: [mat, mat2],
    x: group.position.x, z: group.position.z, r: SMOKE_RADIUS,
    born, bloomAt: born + SMOKE_DEPLOY_TIME, until: born + SMOKE_DEPLOY_TIME + SMOKE_DURATION
  });
}

function smokeBlocks(x1, z1, x2, z2) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len2 = dx * dx + dz * dz;
  for (const cloud of smokeClouds) {
    if (state.time < cloud.bloomAt || state.time > cloud.until) continue;
    const t = len2 ? clamp(((cloud.x - x1) * dx + (cloud.z - z1) * dz) / len2, 0, 1) : 0;
    const px = x1 + dx * t;
    const pz = z1 + dz * t;
    if (Math.hypot(px - cloud.x, pz - cloud.z) < cloud.r) return true;
  }
  return false;
}

function spawnFireZone(center, item = null) {
  const group = new THREE.Group();
  const ground = world.groundAt(center.x, center.z, center.y + 2);
  group.position.set(center.x, ground + 0.02, center.z);
  const scorch = new THREE.Mesh(
    new THREE.CircleGeometry(FIRE_RADIUS * 0.85, 24),
    new THREE.MeshBasicMaterial({ color: 0x1c0f08, transparent: true, opacity: 0.5, depthWrite: false })
  );
  scorch.rotation.x = -Math.PI / 2;
  scorch.position.y = 0.012;
  group.add(scorch);
  for (let i = 0; i < 14; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: i % 3 === 0 ? 0xffd166 : i % 3 === 1 ? 0xff8a1f : 0xff5a1f,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(rand(0.18, 0.4), rand(0.7, 1.7), 5), mat);
    const angle = rand(0, Math.PI * 2);
    const radius = Math.sqrt(Math.random()) * FIRE_RADIUS * 0.82;
    flame.position.set(Math.cos(angle) * radius, 0.5, Math.sin(angle) * radius);
    flame.userData.baseY = flame.position.y;
    flame.userData.phase = rand(0, Math.PI * 2);
    group.add(flame);
  }
  const light = new THREE.PointLight(0xff7a1f, 1.8, FIRE_RADIUS * 2.6, 2);
  light.position.y = 1.1;
  group.add(light);
  scene.add(group);
  fireZones.push({
    group,
    x: group.position.x,
    z: group.position.z,
    r: FIRE_RADIUS,
    until: state.time + FIRE_DURATION,
    tick: 0,
    type: item && isFireGrenade(item.type) ? item.type : 'molotov',
    team: item && item.team === 'CT' ? 'CT' : 'T',
    ownerName: item && item.owner ? item.owner.name : null,
    owner: item && item.owner ? item.owner : null
  });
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

function heGrenadeDamage(distanceMeters) {
  if (!(distanceMeters >= 0) || distanceMeters >= HE_RADIUS) return 0;
  return HE_MAX_DAMAGE * (1 - distanceMeters / HE_RADIUS);
}

function detonateGrenade(item) {
  const center = item.group.position.clone();
  disposeUtilityGroup(item.group);
  const throwTeam = item.team === 'CT' ? 'CT' : 'T';
  if (item.type === 'he') {
    spawnUtilityBurst(center, 0xff9a3c, 7, 0.38);
    audio.heExplosion({ x: center.x, z: center.z });
    state.shake = Math.max(state.shake, 0.7);
    flashScreen(0.4, 220);
    const ownerName = item.owner && item.owner.name ? item.owner.name : 'YOU';
    const sourceX = Number.isFinite(item.originX) ? item.originX : (item.owner ? item.owner.pos.x : player.pos.x);
    const sourceZ = Number.isFinite(item.originZ) ? item.originZ : (item.owner ? item.owner.pos.z : player.pos.z);
    const source = { name: ownerName, x: sourceX, z: sourceZ, team: throwTeam, weapon: 'he', bot: item.owner || null, armorMult: HE_ARMOR_MULT };
    // Real CS:GO HE: 98 damage at the centre, linear falloff to 0 at 350 units
    // (8.89 m). Kevlar halves it (damagePlayer absorbs half).
    for (const bot of (throwTeam === 'T' ? bots : tBots)) {
      if (!bot.alive) continue;
      const dist = Math.hypot(bot.pos.x - center.x, bot.pos.z - center.z);
      const dmg = heGrenadeDamage(dist);
      if (dmg <= 0) continue;
      if (!world.canSee(center.x, center.z, bot.pos.x, bot.pos.z, 1.2, 1.4)) continue;
      if (throwTeam === 'T') damageBot(bot, dmg, false, source);
      else damageTBot(bot, dmg, false, source);
    }
    // Enemy grenades hurt the player; the player's own HE can hurt the player too.
    if (player.alive && (throwTeam !== state.playerSide || !item.owner)) {
      const playerDist = Math.hypot(player.pos.x - center.x, player.pos.z - center.z);
      const dmg = heGrenadeDamage(playerDist);
      if (dmg > 0 && world.canSee(center.x, center.z, player.pos.x, player.pos.z, 1.2, player.crouching ? PLAYER.crouchEye : PLAYER.eye)) {
        const playerSource = throwTeam === state.playerSide && !item.owner
          ? { name: 'HE GRENADE', x: center.x, z: center.z, lastHeadshot: false, armorMult: HE_ARMOR_MULT, bot: null, weapon: 'he' }
          : { name: ownerName, x: sourceX, z: sourceZ, lastHeadshot: false, armorMult: HE_ARMOR_MULT, bot: item.owner || null, team: throwTeam, weapon: 'he' };
        damagePlayer(dmg, playerSource);
      }
    }
  } else if (item.type === 'flash') {
    spawnUtilityBurst(center, 0xffffff, 5, 0.3);
    // One rule for every flashbang, whether the player or a bot threw it:
    // it blinds anyone who can see it, by distance and by how much the
    // observer faces the burst. Bots and the player use the same factors.
    for (const entity of [...bots, ...tBots]) {
      if (!entity || !entity.alive) continue;
      // A bot that threw the flashbang looks away from it, so it never blinds
      // itself; the player still has to turn away from his own flash.
      if (item.owner && entity === item.owner) continue;
      const ex = entity.pos.x;
      const ez = entity.pos.z;
      if (Math.hypot(ex - center.x, ez - center.z) > FLASH_MAX_DIST) continue;
      const ey = world.groundAt(ex, ez, 2) + 1.45;
      if (!world.canSee(center.x, center.z, ex, ez, center.y, ey)) continue;
      const fx = Math.sin(entity.yaw || 0);
      const fz = Math.cos(entity.yaw || 0);
      const factor = flashBlindFactor(center.x, center.y, center.z, ex, ey, ez, fx, 0.12, fz);
      if (factor < 0.06) continue;
      const seconds = FLASH_MAX_BOT_BLIND * factor;
      if (state.time + seconds > (entity.blindUntil || 0)) {
        entity.blindUntil = state.time + seconds;
        entity.reactionAt = Math.max(entity.reactionAt || 0, state.time + 0.35 + 0.4 * factor);
      }
    }
    let playerFlashed = false;
    let blindMs = 0;
    if (player.alive) {
      const pAngles = aimAngles();
      const pFwd = forwardFrom(pAngles.yaw, pAngles.pitch);
      if (Math.hypot(player.pos.x - center.x, player.pos.z - center.z) <= FLASH_MAX_DIST
        && world.canSee(center.x, center.z, player.pos.x, player.pos.z, center.y, camera.position.y)) {
        const factor = flashBlindFactor(center.x, center.y, center.z, camera.position.x, camera.position.y, camera.position.z, pFwd.x, pFwd.y, pFwd.z);
        if (factor >= 0.06) {
          blindMs = Math.round(FLASH_MAX_PLAYER_BLIND_MS * factor);
          player.blindUntil = state.time + blindMs / 1000;
          player.flashFactor = factor;
          playerFlashed = true;
          // Same fade as the original blind: whiteout and soft HUD fade together.
          flashScreen(clamp(0.55 + 0.45 * factor, 0, 1), blindMs);
          document.body.classList.add('flashed');
          clearTimeout(flashClassTimer);
          flashClassTimer = setTimeout(() => document.body.classList.remove('flashed'), blindMs);
        } else {
          player.flashFactor = 0;
        }
      } else {
        player.flashFactor = 0;
      }
    }
    audio.flashBang({ x: center.x, z: center.z });
    if (playerFlashed) audio.flashRing(blindMs / 1000 + 1.0);
  } else if (item.type === 'smoke') {
    spawnSmokeCloud(center);
    audio.smokeHiss({ x: center.x, z: center.z });
  } else if (isFireGrenade(item.type)) {
    spawnFireZone(center, item);
    audio.molotovIgnite({ x: center.x, z: center.z });
    state.shake = Math.max(state.shake, 0.35);
  } else if (item.type === 'decoy') {
    spawnDecoy(center);
    audio.beep(false, { x: center.x, z: center.z });
  }
}

function updateUtility(dt) {
  for (let i = utilityProjectiles.length - 1; i >= 0; i--) {
    const item = utilityProjectiles[i];
    item.fuse -= dt;
    item.vel.y -= PLAYER.gravity * dt;
    const res = world.move(item.group.position, item.vel.x * dt, item.vel.z * dt, GRENADE_RADIUS, 0.2);
    item.group.position.x = res.x;
    item.group.position.z = res.z;
    let bounceSpeed = 0;
    if (res.blockedX) { bounceSpeed = Math.max(bounceSpeed, Math.abs(item.vel.x)); item.vel.x *= -0.35; }
    if (res.blockedZ) { bounceSpeed = Math.max(bounceSpeed, Math.abs(item.vel.z)); item.vel.z *= -0.35; }
    let y = item.group.position.y + item.vel.y * dt;
    const ground = world.groundAt(item.group.position.x, item.group.position.z, y + 1.2);
    let onGround = false;
    if (y <= ground + GRENADE_FLOOR_OFFSET) {
      y = ground + GRENADE_FLOOR_OFFSET;
      onGround = true;
      if (item.vel.y < -0.6) bounceSpeed = Math.max(bounceSpeed, -item.vel.y);
      item.vel.y = item.vel.y < -0.6 ? item.vel.y * -GRENADE_BOUNCE_Y : 0;
      item.vel.x *= GRENADE_GROUND_FRICTION;
      item.vel.z *= GRENADE_GROUND_FRICTION;
    }
    item.group.position.y = y;
    if (bounceSpeed > 1.1 && state.time - (item.lastBounceSound || -9) > 0.07) {
      item.lastBounceSound = state.time;
      audio.bounce({ x: item.group.position.x, z: item.group.position.z }, clamp(bounceSpeed / 14, 0.25, 1));
    }
    item.group.rotation.x += dt * 5;
    item.group.rotation.z += dt * 3.5;
    const smoke = item.type === 'smoke';
    const fire = isFireGrenade(item.type);
    let detonate = false;
    if (smoke) {
      // Smoke waits until it lands and almost stops, then blooms 1.5 s later.
      detonate = item.fuse <= 0 || (onGround && Math.hypot(item.vel.x, item.vel.z) < 0.9 && Math.abs(item.vel.y) < 0.9);
    } else if (fire) {
      detonate = item.fuse <= 0 || (onGround && Math.abs(item.vel.y) < 0.1);
    } else {
      detonate = item.fuse <= 0;
    }
    if (detonate) {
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
    if (state.time >= cloud.bloomAt) {
      if (!cloud.popped) {
        cloud.popped = true;
        audio.smokePop({ x: cloud.x, z: cloud.z });
      }
      cloud.group.visible = true;
      const grow = clamp((state.time - cloud.bloomAt) / 0.5, 0, 1);
      cloud.group.scale.setScalar(0.15 + 0.85 * (1 - Math.pow(1 - grow, 3)));
      cloud.group.rotation.y += dt * 0.06;
      const fade = clamp((cloud.until - state.time) / 1.2, 0, 1);
      for (const mat of cloud.mats) mat.opacity = mat.userData.baseOpacity * fade;
    }
    if (state.time > cloud.until) {
      disposeUtilityGroup(cloud.group);
      smokeClouds.splice(i, 1);
    }
  }

  for (let i = fireZones.length - 1; i >= 0; i--) {
    const zone = fireZones[i];
    zone.group.children.forEach((flame, index) => {
      if (!flame.userData || !flame.userData.baseY) return;
      const wave = Math.sin(state.time * 11 + index * 1.7 + (flame.userData.phase || 0));
      flame.scale.y = 0.85 + wave * 0.28;
      flame.scale.x = 0.92 + Math.sin(state.time * 8 + index) * 0.12;
    });
    zone.soundAt = (zone.soundAt == null ? rand(0.05, 0.25) : zone.soundAt) - dt;
    if (zone.soundAt <= 0) {
      zone.soundAt = rand(0.09, 0.24);
      audio.fireCrackle({ x: zone.x, z: zone.z });
    }
    zone.tick -= dt;
    if (zone.tick <= 0) {
      zone.tick = FIRE_TICK;
      const fireTeam = zone.team === 'CT' ? 'CT' : 'T';
      const source = {
        name: zone.ownerName || 'YOU',
        x: zone.x,
        z: zone.z,
        team: fireTeam,
        weapon: zone.type || 'molotov',
        bot: zone.owner || null,
        ignoreArmor: true
      };
      for (const bot of (fireTeam === 'CT' ? tBots : bots)) {
        if (!bot.alive) continue;
        if (Math.hypot(bot.pos.x - zone.x, bot.pos.z - zone.z) > zone.r) continue;
        // Fire stays on the ground plane and does not pass through walls or props.
        if (Math.abs((bot.pos.y || 0) - zone.group.position.y) > 1.5) continue;
        if (!world.canSee(zone.x, zone.z, bot.pos.x, bot.pos.z, 0.5, 0.8)) continue;
        if (fireTeam === 'CT') damageTBot(bot, FIRE_TICK_DAMAGE, false, source);
        else damageBot(bot, FIRE_TICK_DAMAGE, false, source);
      }
      if (player.alive && Math.hypot(player.pos.x - zone.x, player.pos.z - zone.z) < zone.r * 0.85
        && Math.abs(player.pos.y - zone.group.position.y) < 1.4
        && world.canSee(zone.x, zone.z, player.pos.x, player.pos.z, 0.5, 0.9)) {
        damagePlayer(FIRE_TICK_DAMAGE, { name: zone.ownerName || 'FIRE', x: zone.x, z: zone.z, lastHeadshot: false, ignoreArmor: true, bot: zone.owner || null, team: fireTeam, weapon: zone.type || 'molotov' });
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
      audio.shot('pistol', { x: decoy.x, z: decoy.z });
      playerNoise({ x: decoy.x, z: decoy.z }, 44);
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
  state.zoomStep = 0;
  camera.fov = DEFAULT_FOV;
  camera.updateProjectionMatrix();
  document.body.classList.remove('range-mode', 'range-scoped', 'scoped');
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
  state.playerSide = 'T';
  state.otPeriod = 0;
  state.otBaseT = 0;
  state.otBaseCT = 0;
  state.money = START_MONEY;
  state.lossStreak = 1;
  state.assists = 0;
  state.roundKills = 0;
  state.lastMvp = null;
  state.scoreboardOpen = false;
  state.tagSlow = 0;
  state.tagScale = 1;
  state.inspect = 0;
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
  state.spectateIndex = 0;
  state.deathInfo = null;
  if (ui.killfeed) ui.killfeed.textContent = '';
  if (ui.moneyFeed) ui.moneyFeed.textContent = '';
  if (ui.hitPop) ui.hitPop.classList.remove('on');
  if (ui.hurtPop) ui.hurtPop.classList.remove('on');
  player.roundDamageBy = {};
  const starter = defaultPistol();
  player.primary = null;
  player.secondary = starter;
  player.weapon = starter;
  player.paid = { primary: 0, secondary: 0 };
  player.helmet = false;
  player.armor = 0;
  player.hasKit = false;
  resetAmmo();
  fillWeapon(starter);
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
  if (ui.scoreboard) ui.scoreboard.hidden = true;
  initBotProfiles();
  updateRankUi();
  startBuyPhase();
}

function startBuyPhase() {
  clearDroppedWeapons();
  pickRoundStrategies();
  state.phase = 'buy';
  state.buyTimer = BUY_TIME;
  state.lastBuyWarnSec = 0;
  state.timer = BUY_TIME;
  state.paused = false;
  state.spectating = false;
  state.spectateIndex = 0;
  state.deathInfo = null;
  state.roundWinner = null;
  state.roundKills = 0;
  player.roundDamageBy = {};
  if (ui.hitPop) ui.hitPop.classList.remove('on');
  if (ui.hurtPop) ui.hurtPop.classList.remove('on');
  if (ui.hitmarker) ui.hitmarker.classList.remove('on', 'head', 'kill');
  state.tagSlow = 0;
  state.tagScale = 1;
  state.zoomStep = 0;
  state.inspect = 0;
  state.grenade = null;
  state.grenadeWindup = null;
  state.scoreboardOpen = false;
  player.alive = true;
  player.health = 100;
  // CT spawn: stand in front of the CT bots' spawn points, clear of their models.
  const spawnPoint = state.playerSide === 'CT' && world.botSpawns.length
    ? { x: world.botSpawns[0].x - 1.15, z: world.botSpawns[0].z + 4.2, yaw: world.botSpawns[0].yaw }
    : world.spawn;
  player.pos.set(spawnPoint.x, 0, spawnPoint.z);
  player.vel.set(0, 0, 0);
  player.yaw = Number.isFinite(spawnPoint.yaw) ? spawnPoint.yaw : 0;
  player.pitch = 0;
  player.recoilPitch = 0;
  player.recoilYaw = 0;
  player.recoilVelPitch = 0;
  player.recoilVelYaw = 0;
  player.recoilIndex = 0;
  player.accPenalty = 0;
  player.lastShotAt = -99;
  player.landDip = 0;
  player.landVel = 0;
  player.airTime = 0;
  player.eye = PLAYER.eye;
  player.onGround = true;
  player.reloading = 0;
  player.switching = 0;
  player.fireCooldown = 0;
  player.firing = false;
  if (!player.secondary) player.secondary = defaultPistol();
  player.weapon = player.primary || player.secondary;
  fillWeapon(player.primary);
  fillWeapon(player.secondary);
  setScoped(false);
  clearUtility();
  clearKeys();
  firingHeld = false;

  player.hasBomb = false;
  clearBombModel();
  bomb = emptyBomb();
  state.bombBeep = 0.8;
  state.defuseTick = 0;
  ui.bombBanner.hidden = true;
  ui.plantPrompt.hidden = true;
  ui.defusePrompt.hidden = true;
  if (ui.pickupPrompt) ui.pickupPrompt.hidden = true;
  ui.plantBar.style.width = '0%';
  ui.defuseBar.style.width = '0%';
  ui.deathScreen.hidden = true;
  ui.roundBanner.hidden = true;
  ui.matchOver.hidden = true;
  ui.buyMenu.hidden = false;
  if (ui.scoreboard) ui.scoreboard.hidden = true;
  ui.lockHint.hidden = true;
  ui.roundLabel.textContent = roundLabelText();
  ui.bombTimer.textContent = BOMB_TIME.toFixed(1);

  spawnBots();
  updateBuyPlan();
  lastObjectiveLine = '';
  renderBuyMenu();
  updateBuyUI();
  updateAmmo();
  updateUtilityHud();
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
  audio.roundStart();
  requestLock();
  updateLockHint();
  updateHud();
  toast(state.playerSide === 'CT'
    ? 'Round live — hold the sites and stop the plant.'
    : 'Round live — take the site and plant the bomb.', 2600);
}

function equipWeapon(id) {
  exitGrenadeMode();
  player.weapon = id;
  player.recoilIndex = 0;
  player.recoilVelPitch = 0;
  player.recoilVelYaw = 0;
  player.lastShotAt = -99;
  player.reloading = 0;
  player.switching = 0.1;
  player.fireCooldown = 0.1;
  firingHeld = false;
  setScoped(false);
  audio.switchWeapon();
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
  if (!inBuyZone()) { toast('Return to the buy zone to purchase.'); return false; }
  const weapon = WEAPONS[item];
  if (weapon) {
    if (sideLockedWeapon(item)) {
      const sideName = weapon.side === 'CT' ? 'Counter-Terrorists' : 'Terrorists';
      toast(`${weapon.name} can only be bought by ${sideName}.`);
      return false;
    }
    if (player[weapon.slot] === item) { toast(`${weapon.name} already equipped.`); return false; }
    if (state.money < weapon.price) { toast(`Not enough credits for the ${weapon.name}.`); return false; }
    spendMoney(weapon.price, weapon.name);
    player[weapon.slot] = item;
    player.paid[weapon.slot] = weapon.price;
    fillWeapon(item);
    equipWeapon(item);
    toast(`${weapon.name} acquired.`);
    finishBuy();
    return true;
  }
  if (GRENADES[item]) {
    const def = GRENADES[item];
    if (sideLockedGrenade(item)) {
      const sideName = def.side === 'CT' ? 'Counter-Terrorists' : 'Terrorists';
      toast(`${def.name} can only be bought by ${sideName}.`);
      return false;
    }
    if (player.grenades[item] >= 1) { toast(`Limit 1 ${def.name} per round.`); return false; }
    if (totalGrenades() >= MAX_GRENADES) { toast('All 4 grenade slots are full.'); return false; }
    if (state.money < def.price) { toast(`Not enough credits for the ${def.name}.`); return false; }
    spendMoney(def.price, def.name);
    player.grenades[item] += 1;
    toast(`${def.name} acquired${def.side ? ` (${def.side} only)` : ''}.`);
    finishBuy();
    return true;
  }
  if (item === 'kit') {
    if (state.playerSide !== 'CT') { toast('Defuse kits are only for Counter-Terrorists.'); return false; }
    if (player.hasKit) { toast('Defuse kit already equipped.'); return false; }
    if (state.money < DEFUSE_KIT_PRICE) { toast('Not enough credits for the defuse kit.'); return false; }
    spendMoney(DEFUSE_KIT_PRICE, 'Defuse Kit');
    player.hasKit = true;
    toast('Defuse kit equipped — 5 second defuse.');
  } else if (item === 'armor') {
    if (player.armor >= 100) { toast('Kevlar already at full condition.'); return false; }
    if (state.money < ARMOR_PRICE) { toast('Not enough credits for kevlar.'); return false; }
    spendMoney(ARMOR_PRICE, 'Kevlar');
    player.armor = 100;
    toast('Kevlar equipped.');
  } else if (item === 'helmet') {
    if (player.helmet) { toast('Helmet already equipped.'); return false; }
    const price = player.armor >= 100 ? HELMET_UPGRADE : HELMET_PRICE;
    if (state.money < price) { toast('Not enough credits for the helmet.'); return false; }
    spendMoney(price, 'Kevlar + Helmet');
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
    spendMoney(AMMO_PRICE, 'Ammo');
    for (const id of equipped) player.reserve[id] = WEAPONS[id].reserveMax;
    toast('Ammo reserves refilled.');
  } else {
    return false;
  }
  finishBuy();
  return true;
}

function roundEndReasonText(reason, winner) {
  if (reason === 'Bomb detonated') return 'The bomb exploded';
  if (reason === 'Bomb defused') return 'The bomb was defused';
  if (reason === 'Time expired') return 'Time ran out';
  if (reason === 'Enemy team eliminated') return winner === 'T' ? 'All Counter-Terrorists were eliminated' : 'All enemies were eliminated';
  if (reason === 'T team eliminated') return 'All Terrorists were eliminated';
  return reason || 'Round over';
}

function endRound(winner, reason) {
  if (state.phase !== 'live') return;
  setScoped(false);
  state.phase = 'roundover';
  state.roundWinner = winner;
  state.phaseTimer = 7;
  state.spectating = false;
  firingHeld = false;
  state.grenade = null;
  state.grenadeWindup = null;
  updateUtilityHud();
  updateAmmo();
  ui.deathScreen.hidden = true;
  ui.plantPrompt.hidden = true;
  ui.defusePrompt.hidden = true;
  if (ui.pickupPrompt) ui.pickupPrompt.hidden = true;
  ui.bombBanner.hidden = true;
  document.exitPointerLock?.();
  // CS:GO money rules, from the player's side of the swap:
  // win by elimination/time +$3250, win by bomb (detonated or defused) +$3500;
  // loss pays the loss-bonus ladder ($1400 + $500 per loss count, cap $3400)
  // and Terrorists add $800 when the bomb was planted. A win removes one loss
  // count, a loss adds one.
  const playerTeam = state.playerSide;
  const playerWon = winner === playerTeam;
  const moneyBefore = state.money;
  let moneyReason = '';
  if (winner === 'T') state.scoreT++; else state.scoreCT++;
  if (playerWon) {
    const objective = reason === 'Bomb detonated' || reason === 'Bomb defused';
    moneyReason = 'Round win';
    addMoney(objective ? WIN_REWARD_OBJECTIVE : WIN_REWARD_ELIM, moneyReason);
    state.lossStreak = Math.max(0, state.lossStreak - 1);
  } else {
    const planted = playerTeam === 'T'
      && (bomb.state === 'planted' || bomb.state === 'defused' || bomb.state === 'exploded');
    moneyReason = planted ? 'Loss bonus + plant' : 'Loss bonus';
    addMoney(LOSS_BONUS_BASE + LOSS_BONUS_STEP * state.lossStreak + (planted ? PLANT_LOSS_BONUS : 0), moneyReason);
    state.lossStreak = Math.min(LOSS_BONUS_MAX_STEP, state.lossStreak + 1);
  }
  const roundMoney = state.money - moneyBefore;
  persistSurvivingBotGear();
  awardBotRoundMoney(winner, reason === 'Bomb detonated' || reason === 'Bomb defused');
  pickRoundMvp(winner);
  state.lastRoundWinner = winner;
  const adaptBefore = state.botAdapt || 0;
  state.botAdapt = clamp(adaptBefore + (playerWon ? 1 : -1), -2, 3);
  if (ui.roundRankNote) {
    const level = state.botAdapt > 0 ? `+${state.botAdapt}` : String(state.botAdapt);
    const atLimit = playerWon ? state.botAdapt === 3 && adaptBefore === 3 : state.botAdapt === -2 && adaptBefore === -2;
    if (atLimit) {
      ui.roundRankNote.textContent = `BOTS AT ${playerWon ? 'MAX' : 'MIN'} LEVEL ${level} · STRATEGY STILL SHIFTS`;
    } else {
      ui.roundRankNote.textContent = `BOTS ${playerWon ? 'ADAPTING UP' : 'EASING DOWN'} · LEVEL ${level} · NEXT ROUND STRATEGY SHIFTS`;
    }
  }
  if (playerWon) audio.roundWin(); else audio.roundLose();
  ui.roundResultTitle.textContent = winner === 'T' ? 'TERRORISTS WIN' : 'COUNTER-TERRORISTS WIN';
  ui.roundResultSub.textContent = roundEndReasonText(reason, winner);
  if (ui.roundResultYou) {
    ui.roundResultYou.textContent = `${playerWon ? 'YOU WON THE ROUND' : 'YOU LOST THE ROUND'}${roundMoney ? ` · ${roundMoney > 0 ? '+' : '−'}$${Math.abs(Math.round(roundMoney))} ${moneyReason}` : ''}`;
  }
  ui.roundScore.textContent = `T ${state.scoreT} — ${state.scoreCT} CT`;
  ui.roundBanner.classList.toggle('win', playerWon);
  ui.roundBanner.classList.toggle('lose', !playerWon);
  ui.roundBanner.classList.toggle('t', winner === 'T');
  ui.roundBanner.classList.toggle('ct', winner === 'CT');
  ui.roundBanner.hidden = false;
  // MR12: first to 13 in regulation; at 12-12, MR3 overtime is first to 4
  // overtime rounds (a 3-3 overtime starts a new overtime).
  if (state.round <= REGULATION_ROUNDS) {
    state.matchPending = state.scoreT >= WIN_SCORE || state.scoreCT >= WIN_SCORE;
  } else {
    const otT = state.scoreT - (state.otBaseT || 0);
    const otCT = state.scoreCT - (state.otBaseCT || 0);
    state.matchPending = otT >= OT_WINS || otCT >= OT_WINS;
  }
  updateHud(true);
}

function isHalfStartRound(round) {
  return round === 13 || (round > REGULATION_ROUNDS && (round - 25) % OT_PERIOD_ROUNDS === 0);
}

function nextRound() {
  const next = state.round + 1;
  state.round = next;
  const overtime = next > REGULATION_ROUNDS;
  const previousSide = state.playerSide;
  state.playerSide = sideForRound(next);
  // Every half start restocks: $800 + pistols at halftime, $10,000 + pistols
  // at the start of overtime and at each overtime side swap.
  const halfStart = isHalfStartRound(next);
  let sideDrops = [];
  let sideRefund = 0;
  let sideNades = [];
  let sideNadeRefund = 0;
  if (halfStart) {
    if (overtime) {
      state.otPeriod = (state.otPeriod || 0) + 1;
      state.otBaseT = state.scoreT;
      state.otBaseCT = state.scoreCT;
    }
    // A side-restricted weapon cannot stay after the swap: drop it and
    // refund the money paid for it, on top of the half's start money.
    const restricted = collectSideRestrictedWeapons();
    const restrictedNades = collectSideRestrictedGrenades();
    sideDrops = restricted.removed;
    sideRefund = restricted.refund;
    sideNades = restrictedNades.removed;
    sideNadeRefund = restrictedNades.refund;
    const restockBefore = state.money;
    state.money = clamp((overtime ? OT_START_MONEY : START_MONEY) + sideRefund + sideNadeRefund, 0, MAX_MONEY);
    if (state.money !== restockBefore) logMoney(state.money - restockBefore, overtime ? 'Overtime restock' : 'Half restock');
    state.lossStreak = 1;
    resetLoadoutForHalf();
    resetBotProfilesForHalf(overtime);
  } else if (state.playerSide !== previousSide) {
    const fixed = fixPlayerLoadoutAfterSideSwap();
    sideDrops = fixed.removed;
    sideRefund = Math.max(0, fixed.refund - (fixed.nades || []).reduce((sum, item) => sum + item.refund, 0));
    sideNades = fixed.nades || [];
    sideNadeRefund = fixed.refund - sideRefund;
    if (fixed.refund > 0) addMoney(fixed.refund, 'Side refund');
  }
  startBuyPhase();
  // startBuyPhase clears old ground drops, so place the new drops after it.
  if (sideDrops.length) dropCollectedWeapons(sideDrops, player.pos.x, player.pos.z);
  const sideName = state.playerSide === 'CT' ? 'Counter-Terrorists' : 'Terrorists';
  const droppedNote = sideDrops.length || sideNades.length
    ? ` Not allowed for ${sideName}:${sideDrops.length ? ` dropped ${[...new Set(sideDrops.map((item) => WEAPONS[item.id]?.name || item.id))].join(', ')}` : ''}${sideDrops.length && sideNades.length ? ',' : ''}${sideNades.length ? ` removed ${[...new Set(sideNades.map((item) => GRENADES[item.id]?.name || item.id))].join(', ')}` : ''}${sideRefund + sideNadeRefund ? ` — $${sideRefund + sideNadeRefund} refunded` : ''}.`
    : '';
  if (next === 13) {
    toast(`HALFTIME — sides swapped. You are now Counter-Terrorist. $800 and pistols.${droppedNote}`, 5200);
  } else if (overtime && isHalfStartRound(next)) {
    toast(`OVERTIME ${state.otPeriod} — MR3, first to ${OT_WINS}. You are now ${state.playerSide}. $10,000 restocked.${droppedNote}`, 5200);
  } else if (overtime && halfStart) {
    toast(`Overtime side swap. You are now ${state.playerSide}. $10,000 restocked.${droppedNote}`, 5200);
  } else if (droppedNote) {
    toast(`Side swap — you are now ${sideName}.${droppedNote}`, 5200);
  }
}

function matchInProgress() {
  return !!(state.started && !state.practice &&
    (state.phase === 'buy' || state.phase === 'live' || state.phase === 'roundover'));
}

function activeRankedMatch() {
  return matchInProgress() && !state.matchSettled;
}

function rankedMatchResult() {
  // A match is only complete once endRound has decided it (score 13 in MR12,
  // or 4 overtime wins). Leaving during a live overtime is still a forfeit.
  const completed = !!state.matchPending;
  return { completed, won: completed && playerScoreDiff() > 0 };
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
  const margin = forfeit ? -8 : clamp(playerScoreDiff() * 2, -8, 8);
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
  closeScoreboard();
  document.exitPointerLock?.();
  const won = playerScoreDiff() > 0;
  audio.matchEnd(won);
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
  if (ui.pickupPrompt) ui.pickupPrompt.hidden = true;
  clearDroppedWeapons();
}

function updateRound(dt) {
  if (state.phase === 'buy') {
    state.buyTimer -= dt;
    state.timer = state.buyTimer;
    const sec = Math.ceil(Math.max(0, state.buyTimer));
    if (sec >= 1 && sec <= 3 && sec !== state.lastBuyWarnSec) {
      state.lastBuyWarnSec = sec;
      audio.freezeWarning(sec === 1);
    }
    if (state.buyTimer <= 0) deploy();
  } else if (state.phase === 'live') {
    state.timer = Math.max(0, state.timer - dt);
    // A plant that has already started may finish after the clock reaches 0:00.
    if (state.timer <= 0 && bomb.state !== 'planted' && bomb.state !== 'planting') endRound('CT', 'Time expired');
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
    syncBombHeldPosition();
    const site = nearSite();
    const show = playerCarriesBomb() && !!site;
    ui.plantPrompt.hidden = !show;
    if (!show) ui.plantBar.style.width = '0%';
  } else if (bomb.state === 'dropped' || bomb.state === 'planting') {
    if (bomb.state === 'dropped') tryPlayerPickupBomb();
    const playerPlanting = bomb.state === 'planting' && bomb.planter === 'player';
    ui.plantPrompt.hidden = !playerPlanting;
    if (!playerPlanting) ui.plantBar.style.width = '0%';
    if (bomb.model) bomb.model.group.position.set(bomb.x, 0, bomb.z);
  } else if (bomb.state === 'planted') {
    bomb.timer = Math.max(0, bomb.timer - dt);
    ui.bombBanner.hidden = false;
    ui.bombTimer.textContent = Math.max(0, bomb.timer).toFixed(1);
    ui.plantPrompt.hidden = true;
    state.bombBeep -= dt;
    if (state.bombBeep <= 0) {
      audio.beep(bomb.timer < 10, { x: bomb.x, z: bomb.z });
      state.bombBeep = clamp(bomb.timer / 45, 0.16, 0.9);
    }
    if (bomb.model) {
      const fast = bomb.timer < 10;
      const on = Math.sin(state.time * (fast ? 20 : 6)) > 0.15;
      bomb.model.led.visible = on;
      if (bomb.model.led.material) bomb.model.led.material.emissiveIntensity = on ? 2.8 : 0.25;
      if (bomb.model.glow) {
        bomb.model.glow.material.opacity = on ? 0.95 : 0.12;
        const s = (0.34 + (fast ? 0.22 : 0.08)) * (on ? 1 : 0.35);
        bomb.model.glow.scale.set(s, s, 1);
      }
    }
    if (bomb.timer <= 0) {
      explodeBomb();
      return;
    }
    // CT defuse: the player holds E next to the bomb (10 s, 5 s with a kit)
    // and must stand still; otherwise an alive CT bot defuses 10 s (5 s kit).
    const playerDist = Math.hypot(player.pos.x - bomb.x, player.pos.z - bomb.z);
    const playerNearBomb = player.alive && state.playerSide === 'CT' && playerDist < 2.0;
    const playerDefusing = playerNearBomb && !!keys.KeyE && Math.hypot(player.vel.x, player.vel.z) < 1.1;
    let defuser = null;
    if (!playerDefusing) {
      let best = 2.2;
      for (const bot of bots) {
        if (!bot.alive || bot.retakeRole !== 'defuse' || (bot.canSeeEnemy && bot.state !== 'defuse')) continue;
        const d = Math.hypot(bot.pos.x - bomb.x, bot.pos.z - bomb.z);
        if (d < best) { best = d; defuser = bot; }
      }
    }
    if (defuser && bomb.defuseBotLast !== defuser.name && bomb.defuse <= 0) {
      bomb.defuseBotLast = defuser.name;
      logBotEvent('defuse_start', `${defuser.name} started defusing at site ${bomb.site ? bomb.site.name : 'A'}`, defuser);
    }
    bomb.defuseBot = defuser;
    const defusing = playerDefusing || !!defuser;
    const defuseTime = playerDefusing
      ? (player.hasKit ? DEFUSE_TIME / 2 : DEFUSE_TIME)
      : (defuser && defuser.hasKit ? DEFUSE_TIME / 2 : DEFUSE_TIME);
    const label = ui.defusePrompt && ui.defusePrompt.querySelector('span');
    const showPrompt = defusing || playerNearBomb;
    ui.defusePrompt.hidden = !showPrompt;
    if (showPrompt && label) {
      if (playerDefusing) label.textContent = player.hasKit ? 'DEFUSING · KIT · HOLD STILL' : 'DEFUSING · HOLD STILL';
      else if (defuser) label.textContent = defuser.hasKit ? 'BOMB BEING DEFUSED · KIT' : 'BOMB BEING DEFUSED';
      else label.textContent = player.hasKit ? 'HOLD E TO DEFUSE · KIT' : 'HOLD E TO DEFUSE';
    }
    if (!defusing && bomb.defuse > 0) {
      // Like CS:GO, an interrupted defuse restarts from zero.
      bomb.defuse = 0;
      ui.defuseBar.style.width = '0%';
    }
    if (defusing) {
      bomb.defuse = Math.min(defuseTime, bomb.defuse + dt);
      ui.defuseBar.style.width = `${(bomb.defuse / defuseTime) * 100}%`;
      state.defuseTick -= dt;
      if (state.defuseTick <= 0) {
        audio.defuseTick({ x: bomb.x, z: bomb.z });
        state.defuseTick = 0.55;
      }
      if (bomb.defuse >= defuseTime) {
        // CS:GO pays the defuser $300 on top of the $3500 CT round win.
        if (playerDefusing) addMoney(DEFUSE_REWARD, 'Bomb defused');
        defuseBomb();
        return;
      }
    }
  }
}

function c4DamageAt(x, z) {
  const dist = Math.hypot(x - bomb.x, z - bomb.z);
  if (dist >= C4_RADIUS) return 0;
  return C4_DAMAGE * Math.exp(-(dist * dist) / (2 * C4_SIGMA * C4_SIGMA));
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
  // CS:GO C4 blast: 500 damage at the centre, 1750-unit (44.45 m) radius,
  // Gaussian falloff (radius = 3 sigma), walls do not block it, kevlar
  // halves the damage. At 788 units with kevlar or 1046 without, 100 HP
  // survives with 1 HP, which is the known CS:GO survival threshold.
  const c4Victims = [];
  for (const bot of [...bots, ...tBots]) {
    if (!bot.alive) continue;
    const dmg = c4DamageAt(bot.pos.x, bot.pos.z);
    if (dmg <= 0) continue;
    if (bot.hp - dmg <= 0) {
      bot.hp = 0;
      bot.alive = false;
      bot.state = 'dead';
      bot.plantProgress = 0;
      bot.deaths = (bot.deaths || 0) + 1;
      if (bot.profile) {
        bot.profile.deaths = bot.deaths;
        bot.profile.loadout = freshBotLoadout();
      }
      bot.model.setDead();
      c4Victims.push(bot);
    } else {
      bot.hp -= dmg;
    }
  }
  for (const bot of c4Victims) addKillFeed({ attacker: 'BOMB', victim: bot.name, weapon: 'c4' }, false, false);
  const playerDmg = player.alive ? c4DamageAt(player.pos.x, player.pos.z) : 0;
  if (player.alive && playerDmg > 0) {
    let remaining = playerDmg;
    if (player.armor > 0) {
      // CS:GO kevlar halves C4 damage while any armor remains.
      const absorbed = remaining * 0.5;
      player.armor = Math.max(0, player.armor - absorbed);
      remaining -= absorbed;
    }
    player.health = Math.max(0, player.health - remaining);
    if (player.health <= 0) {
      player.alive = false;
      state.deaths++;
      player.health = 0;
      player.firing = false;
      player.reloading = 0;
      dropEquippedWeapons();
      if (ui.pickupPrompt) ui.pickupPrompt.hidden = true;
      player.armor = 0;
      player.helmet = false;
      player.hasKit = false;
      clearGrenadeInventory();
      updateUtilityHud();
      updateAmmo();
      setScoped(false);
      document.exitPointerLock?.();
      ui.deathScreen.hidden = false;
      state.deathInfo = { attacker: 'BOMB', weapon: 'C4 Explosive', headshot: false };
      addKillFeed({ attacker: 'BOMB', victim: 'YOU', weapon: 'c4' }, false, true);
    }
    updateVitals();
  }
  endRound('T', 'Bomb detonated');
}

function defuseBomb() {
  if (bomb.state !== 'planted') return;
  bomb.state = 'defused';
  audio.defused({ x: bomb.x, z: bomb.z });
  ui.defusePrompt.hidden = true;
  if (bomb.model) bomb.model.led.visible = false;
  const botDefuser = bomb.defuseBot;
  if (botDefuser && botDefuser.profile) {
    botDefuser.profile.money = clamp(botDefuser.profile.money + DEFUSE_REWARD, 0, MAX_MONEY);
    botDefuser.profile.defuses = (botDefuser.profile.defuses || 0) + 1;
    botDefuser.money = botDefuser.profile.money;
  }
  endRound('CT', 'Bomb defused');
}
// ---------------------------------------------------------------- HUD
function updateVitals() {
  ui.health.textContent = String(Math.max(0, Math.round(player.health)));
  ui.armor.textContent = String(Math.max(0, Math.round(player.armor)));
  if (ui.helmetBadge) ui.helmetBadge.hidden = !player.helmet;
  if (ui.kitBadge) ui.kitBadge.hidden = !player.hasKit;
  ui.firstVital?.classList.toggle('low', player.alive && player.health <= 30);
  ui.damage.classList.toggle('low', player.alive && player.health <= 30);
}

function updateAmmo() {
  updateGrenadeTouchButton();
  const selected = selectedGrenade();
  ui.ammoBox.classList.toggle('grenade-mode', !!selected);
  if (selected) {
    ui.weaponName.textContent = GRENADES[selected].name;
    ui.ammo.textContent = `×${player.grenades[selected]}`;
    ui.reserve.textContent = 'LMB / RMB';
    ui.ammoBox.classList.remove('low', 'reloading');
    return;
  }
  const weapon = WEAPONS[player.weapon];
  if (!weapon || weapon.melee) {
    ui.ammo.textContent = '—';
    ui.reserve.textContent = '—';
    ui.weaponName.textContent = weapon ? weapon.name : 'Knife';
    ui.ammoBox.classList.remove('low', 'reloading');
    return;
  }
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

const BUY_CATEGORIES = ['Pistols', 'SMGs', 'Rifles', 'Snipers', 'Heavy', 'Gear', 'Grenades'];
let activeBuyCategory = 'Rifles';
let renderedBuySide = '';

function buyMenuEntries() {
  const entries = Object.entries(WEAPONS)
    .filter(([id, def]) => !def.melee && sideAllowsWeapon(id, state.playerSide))
    .map(([id, def]) => ({
        id,
        name: def.name,
        price: def.price,
        category: def.category,
        kind: def.melee ? 'knife' : (def.model || 'pistol'),
        sub: `${def.slot === 'primary' ? 'Primary' : 'Sidearm'} · ${def.auto ? 'Auto' : 'Semi'} · ${def.magSize} rounds`
      }));
  for (const gear of BUY_GEAR) {
    entries.push({ ...gear, kind: gear.id === 'ammo' ? 'ammo' : 'gear' });
  }
  for (const [id, def] of Object.entries(GRENADES)) {
    if (!sideAllowsGrenade(id, state.playerSide)) continue;
    entries.push({
      id, name: def.name, price: def.price, category: def.category, kind: 'grenade',
      sub: `${def.sub} · 1 max · ${MAX_GRENADES} total`
    });
  }
  return entries;
}

// Small buy-menu card row: still, walking and running first-shot cone, with a
// SCOPED marker when the numbers come from the scoped accuracy block.
function createAccuracyReadout(id) {
  const readout = weaponAccuracyReadout(id);
  const wrap = document.createElement('span');
  wrap.className = 'bi-acc';
  wrap.title = `First-shot spread in thousandths of a radian (lower is better): still, walking, running.${readout.scoped ? ' Scoped values.' : ''} Includes pellet spread.`;
  wrap.dataset.still = readout.still.toFixed(2);
  wrap.dataset.walk = readout.walk.toFixed(2);
  wrap.dataset.run = readout.run.toFixed(2);
  if (readout.scoped) {
    wrap.dataset.scoped = 'true';
    const tag = document.createElement('em');
    tag.className = 'bi-acc-scope';
    tag.textContent = 'SCOPED';
    wrap.append(tag);
  }
  for (const [key, label] of [['still', 'STILL'], ['walk', 'WALK'], ['run', 'RUN']]) {
    const cell = document.createElement('span');
    cell.className = 'bi-acc-cell';
    cell.dataset.cell = key;
    const name = document.createElement('i');
    name.textContent = label;
    const value = document.createElement('b');
    value.textContent = formatInaccuracy(readout[key]);
    cell.append(name, value);
    wrap.append(cell);
  }
  return wrap;
}

function renderBuyMenu(force = false) {
  if (!ui.buyGrid || !ui.buyTabs) return;
  // The weapon tabs depend on the player's side, so rebuild them after a swap.
  if (!force && renderedBuySide === state.playerSide && ui.buyTabs.children.length) return;
  renderedBuySide = state.playerSide;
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
    items.forEach((entry, hotkeyIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'buy-item';
      button.dataset.buy = entry.id;
      button.dataset.category = category;
      button.dataset.price = String(entry.price);
      button.dataset.kind = entry.kind || 'gear';
      if (entry.kind === 'grenade') button.dataset.limit = '1';
      if (hotkeyIndex < 9) button.dataset.hotkey = String(hotkeyIndex + 1);
      const icon = document.createElement('span');
      icon.className = 'bi-ico';
      icon.setAttribute('aria-hidden', 'true');
      const name = document.createElement('span');
      name.className = 'bi-name';
      name.textContent = entry.name;
      const sub = document.createElement('span');
      sub.className = 'bi-sub';
      sub.textContent = entry.sub;
      const price = document.createElement('span');
      price.className = 'bi-price';
      price.textContent = entry.price ? `$${entry.price}` : 'INCLUDED';
      button.append(icon, name, sub);
      // Small accuracy readout for guns: still, walking and running first-shot spread.
      const weaponDef = WEAPONS[entry.id];
      if (weaponDef && !weaponDef.melee && weaponDef.category !== 'Gear') {
        button.append(createAccuracyReadout(entry.id));
      }
      button.append(price);
      if (hotkeyIndex < 9) {
        const key = document.createElement('kbd');
        key.className = 'bi-key';
        key.textContent = String(hotkeyIndex + 1);
        button.append(key);
      }
      button.hidden = category !== activeBuyCategory;
      ui.buyGrid.append(button);
    });
  }
  showBuyCategory(activeBuyCategory);
}

// Number keys 1-9 quick-buy items in the open buy tab. The purchase goes
// through buy(), so a side-restricted weapon is refused there as well.
function quickBuy(index) {
  if (state.phase !== 'buy' || state.paused || !ui.buyGrid) return false;
  const buttons = [...ui.buyGrid.querySelectorAll('.buy-item:not([hidden])')];
  const button = buttons[index];
  if (!button || !button.dataset.buy) return false;
  audio.resume();
  audio.uiClick();
  return buy(button.dataset.buy);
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
    } else if (item === 'kit') {
      owned = player.hasKit;
      price = DEFUSE_KIT_PRICE;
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
      owned = player.grenades[item] >= 1;
      price = GRENADES[item].price;
    }
    const slotsFull = !!GRENADES[item] && !owned && totalGrenades() >= MAX_GRENADES;
    button.dataset.price = String(price);
    const priceNode = button.querySelector('.bi-price');
    if (priceNode) priceNode.textContent = price ? `$${price}` : 'INCLUDED';
    const kitLocked = item === 'kit' && state.playerSide !== 'CT';
    button.classList.toggle('owned', owned);
    button.disabled = owned || slotsFull || kitLocked || state.money < price || state.phase !== 'buy';
    if (slotsFull) button.title = 'All 4 grenade slots are full';
    else if (owned) button.title = 'Already equipped';
    else if (kitLocked) button.title = 'Counter-Terrorists only';
    else button.removeAttribute('title');
  });
}

function updateHud() {
  updateVitals();
  if (ui.objective) {
    const line = objectiveLine();
    if (line !== lastObjectiveLine) {
      lastObjectiveLine = line;
      ui.objective.textContent = line;
    }
  }
  ui.money.textContent = String(Math.round(state.money));
  ui.scoreT.textContent = String(state.scoreT);
  ui.scoreCT.textContent = String(state.scoreCT);
  const buying = state.phase === 'buy';
  const planted = state.phase === 'live' && bomb.state === 'planted';
  ui.roundLabel.textContent = planted && bomb.site
    ? `BOMB · SITE ${bomb.site.name}`
    : buying ? `BUY PHASE · ROUND ${state.round}` : roundLabelText();
  let timerText;
  if (planted) {
    timerText = Math.max(0, bomb.timer).toFixed(1);
  } else {
    const remaining = buying ? Math.max(0, state.buyTimer) : Math.max(0, state.timer);
    const minutes = Math.floor(remaining / 60);
    const seconds = String(Math.floor(remaining % 60)).padStart(2, '0');
    timerText = `${minutes}:${seconds}`;
  }
  ui.timer.textContent = timerText;
  ui.clock.classList.toggle('bomb', planted);
  ui.clock.classList.toggle('buying', buying);
  ui.clock.classList.toggle('urgent', (planted && bomb.timer <= 10) || (state.phase === 'live' && !planted && state.timer <= 20) || (buying && state.buyTimer <= 5));
  if (ui.freezeBanner) {
    const showFreeze = state.phase === 'buy';
    ui.freezeBanner.hidden = !showFreeze;
    if (showFreeze) {
      if (ui.freezeTimer) ui.freezeTimer.textContent = String(Math.ceil(Math.max(0, state.buyTimer)));
      if (ui.freezeSide) {
        ui.freezeSide.textContent = state.playerSide === 'T' ? 'TERRORISTS' : 'COUNTER-TERRORISTS';
        ui.freezeSide.className = 'fb-side ' + (state.playerSide === 'T' ? 't' : 'ct');
      }
      ui.freezeBanner.classList.toggle('ct', state.playerSide === 'CT');
    }
    if (ui.objective) ui.objective.classList.toggle('buying', showFreeze);
  }
  updateAmmo();
  if (state.phase === 'buy') {
    ui.buyMoney.textContent = `$${state.money}`;
    ui.buyTimer.textContent = String(Math.ceil(state.buyTimer));
  }
}

function pickRoundMvp(winner) {
  let best = null;
  const consider = (name, kills) => {
    if (!best || kills > best.kills) best = { name, kills };
  };
  if (winner === state.playerSide) consider('YOU', state.roundKills);
  const teamBots = winner === 'T' ? tBots : bots;
  for (const bot of teamBots) consider(bot.name, bot.roundKills || 0);
  state.lastMvp = best && best.kills > 0 ? best.name : null;
}

function openScoreboard() {
  if (!ui.scoreboard) return;
  state.scoreboardOpen = true;
  renderScoreboard();
  ui.scoreboard.hidden = false;
}

function closeScoreboard() {
  state.scoreboardOpen = false;
  if (ui.scoreboard) ui.scoreboard.hidden = true;
}

function renderScoreboard() {
  if (!ui.scoreboard || !ui.sbBody) return;
  if (ui.sbScore) ui.sbScore.textContent = `T ${state.scoreT} — ${state.scoreCT} CT`;
  const row = (name, kills, deaths, assists, money, alive, skill = null) => {
    const mvp = state.lastMvp === name ? '★ ' : '';
    const tag = skill
      ? `<span class="sb-skill ${skill.id}" title="${skill.label} bot · ${'★'.repeat(skill.stars)}${'☆'.repeat(5 - skill.stars)}">${skill.label}</span>`
      : '';
    return `<div class="sb-row${alive ? '' : ' dead'}${name === 'YOU' ? ' me' : ''}">
      <span class="sb-name">${mvp}${name}${tag}</span>
      <span>${kills}</span><span>${deaths}</span><span>${assists}</span><span>${money}</span>
    </div>`;
  };
  const botRow = (bot) => {
    const profile = bot.profile;
    return row(
      bot.name,
      profile ? profile.kills : (bot.kills || 0),
      profile ? profile.deaths : (bot.deaths || 0),
      profile && typeof profile.assists === 'number' ? profile.assists : (bot.assists || 0),
      `$${Math.round(profile ? profile.money : (bot.money || 0))}`,
      bot.alive,
      bot.skill
    );
  };
  const rows = ['<div class="sb-team t">TERRORISTS</div>'];
  if (state.playerSide === 'T') {
    rows.push(row('YOU', state.kills, state.deaths, state.assists, `$${Math.round(state.money)}`, player.alive));
  }
  for (const bot of tBots) rows.push(botRow(bot));
  rows.push('<div class="sb-team ct">COUNTER-TERRORISTS</div>');
  if (state.playerSide === 'CT') {
    rows.push(row('YOU', state.kills, state.deaths, state.assists, `$${Math.round(state.money)}`, player.alive));
  }
  for (const bot of bots) rows.push(botRow(bot));
  ui.sbBody.innerHTML = rows.join('');
}

function updateRadar() {
  const enemies = enemyBotsForPlayer();
  const allies = allyBotsForPlayer();
  const botState = enemies.map((bot) => {
    let visible = false;
    if (bot.alive && player.alive) {
      const distance = Math.hypot(bot.pos.x - player.pos.x, bot.pos.z - player.pos.z);
      visible = (distance < 50 && !smokeBlocks(player.pos.x, player.pos.z, bot.pos.x, bot.pos.z)
        && world.canSee(player.pos.x, player.pos.z, bot.pos.x, bot.pos.z, 1.5, 1.4)) ||
        (bot.spotUntil > state.time && distance < 34);
    }
    return { x: bot.pos.x, z: bot.pos.z, alive: bot.alive, visible };
  });
  const allyState = allies.map((bot) => ({ x: bot.pos.x, z: bot.pos.z, alive: bot.alive }));
  const planted = bomb.state === 'planted';
  const planText = radarPlanText();
  const call = recentBotCall();
  const planSide = state.playerSide === 'T' ? 't' : 'ct';
  const planSite = state.playerSide === 'T'
    ? (state.phase === 'buy' || state.phase === 'live' ? tSite().name : null)
    : (call && !planted ? call.area : null);
  // T sees the C4 on the radar while it is carried, planting, or on the ground.
  // CT only sees it once it is planted.
  const tBombVisible = state.playerSide === 'T' && Number.isFinite(bomb.x) && Number.isFinite(bomb.z)
    && (bomb.state === 'dropped' || bomb.state === 'planting' || bomb.state === 'carried');
  radar.draw({
    bounds: world.bounds,
    walls: world.wallRects,
    sites: world.sites,
    player: { x: player.pos.x, z: player.pos.z, yaw: player.yaw },
    playerSide: state.playerSide,
    bots: botState,
    allies: allyState,
    plan: { label: planText, site: planSite, side: planSide },
    call: call && state.playerSide === 'CT' && !planted ? { x: call.x, z: call.z, age: state.time - call.at, sound: !!call.sound } : null,
    plantedSite: planted && bomb.site ? bomb.site.name : null,
    bomb: {
      x: planted ? bomb.x : (tBombVisible ? bomb.x : NaN),
      z: planted ? bomb.z : (tBombVisible ? bomb.z : NaN),
      planted,
      carried: bomb.state === 'carried' && tBombVisible,
      dropped: bomb.state === 'dropped' && state.playerSide === 'T',
      planting: bomb.state === 'planting' && state.playerSide === 'T'
    },
    blink: Math.floor(state.time * 2) % 2 === 0
  });
  if (ui.radarPlan) {
    if (planText) ui.radarPlan.textContent = planText;
    ui.radarPlan.hidden = !planText;
    ui.radarPlan.dataset.side = planSide;
  }
}

// ---------------------------------------------------------------- menus
function openPause() {
  if (settingsOpen) return;
  if ((state.phase !== 'live' && state.phase !== 'buy') || state.paused) return;
  closeScoreboard();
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

  ui.btnGrenade?.addEventListener('click', (event) => {
    event.preventDefault();
    audio.resume();
    touchGrenadeTap();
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

  ui.pauseMute?.addEventListener('click', () => {
    audio.resume();
    settings.audio.muted = !settings.audio.muted;
    applyAudioSettings();
    saveSettings();
    audio.uiClick();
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
    assists: state.assists,
    lossStreak: state.lossStreak,
    tagSlow: +state.tagSlow.toFixed(2),
    tagScale: +(state.tagScale || 1).toFixed(2),
    speed: +Math.hypot(player.vel.x, player.vel.z).toFixed(3),
    verticalSpeed: +player.vel.y.toFixed(3),
    onGround: !!player.onGround,
    eye: +player.eye.toFixed(3),
    landDip: +(player.landDip || 0).toFixed(4),
    helmet: player.helmet,
    hasKit: !!player.hasKit,
    hasBomb: !!player.hasBomb,
    side: state.playerSide,
    grenades: { ...player.grenades },
    blinded: +Math.max(0, (player.blindUntil || 0) - state.time).toFixed(2),
    flashFactor: +(player.flashFactor || 0).toFixed(2),
    crouching: player.crouching
  };
}

function stateSnapshot() {
  return {
    phase: state.phase,
    paused: state.paused,
    round: state.round,
    side: state.playerSide,
    scoreT: state.scoreT,
    scoreCT: state.scoreCT,
    otPeriod: state.otPeriod || 0,
    otBaseT: state.otBaseT || 0,
    otBaseCT: state.otBaseCT || 0,
    matchPending: !!state.matchPending,
    timer: state.timer,
    phaseTimer: state.phaseTimer,
    clock: state.time,
    buyTimer: state.buyTimer,
    money: state.money,
    kills: state.kills,
    deaths: state.deaths,
    assists: state.assists,
    lossStreak: state.lossStreak,
    lastMvp: state.lastMvp,
    grenade: state.grenade,
    grenadeWindup: state.grenadeWindup ? {
      type: state.grenadeWindup.type,
      underhand: state.grenadeWindup.underhand,
      progress: +(state.grenadeWindup.t / state.grenadeWindup.duration).toFixed(2)
    } : null,
    headshots: state.headshots,
    shots: state.shots,
    hits: state.hits,
    spectating: state.spectating,
    spectateIndex: state.spectateIndex || 0,
    deathInfo: state.deathInfo ? { ...state.deathInfo } : null,
    difficulty: state.difficulty,
    started: state.started,
    elo: ranked.elo,
    rank: rankFor(ranked.elo).name,
    botAdapt: state.botAdapt,
    tStrategy: state.tStrategy,
    ctStrategy: state.ctStrategy,
    tPlanSite: state.tPlanSite || null,
    lastEloDelta: state.lastEloDelta,
    matchSettled: state.matchSettled,
    scoped: state.scoped,
    zoomStep: state.zoomStep || 0,
    fov: +camera.fov.toFixed(1)
  };
}

function botsSnapshot() {
  return bots.map((bot) => ({
    name: bot.name,
    weapon: bot.weapon,
    hp: bot.hp,
    alive: bot.alive,
    hasKit: !!bot.hasKit,
    grenades: { ...(bot.grenades || {}) },
    blindUntil: +(bot.blindUntil || 0).toFixed(2),
    kills: bot.kills || 0,
    deaths: bot.deaths || 0,
    assists: bot.assists || 0,
    roundKills: bot.roundKills || 0,
    x: bot.pos.x,
    z: bot.pos.z,
    state: bot.state,
    mode: bot.mode,
    role: bot.role,
    skill: bot.skill ? bot.skill.label : null,
    skillStars: bot.skill ? bot.skill.stars : 0,
    armor: bot.armor || 0,
    helmet: !!bot.helmet,
    money: bot.profile ? bot.profile.money : (bot.money || 0),
    route: bot.routeName || null,
    checkCount: bot.checkCount || 0,
    checking: state.time < (bot.checkUntil || 0),
    lastAlive: !!bot.lastAlive,
    cover: bot.coverPoint ? { x: +bot.coverPoint.x.toFixed(2), z: +bot.coverPoint.z.toFixed(2) } : null,
    shotsFired: bot.shotsFired || 0,
    blockedAllyShots: bot.blockedAllyShots || 0,
    blockedWallShots: bot.blockedWallShots || 0,
    lastShot: bot.lastShotInfo || null,
    tagSlow: +Math.max(0, (bot.tagUntil || 0) - state.time).toFixed(2),
    tagScale: state.time < (bot.tagUntil || 0) ? +(bot.tagScale || 1).toFixed(2) : 1,
    stopUntil: +(bot.stopUntil || 0).toFixed(2),
    speed: +Math.hypot(bot.velX || 0, bot.velZ || 0).toFixed(2),
    reactionAt: +(bot.reactionAt || 0).toFixed(2),
    trackSince: +(bot.trackSince || 0).toFixed(2),
    rotatedAt: bot.rotatedAt ?? -99,
    rotationFrom: bot.rotationFrom || null,
    rotatingTo: bot.rotatingTo || null,
    retakeRole: bot.retakeRole,
    modelWeapon: bot.model && bot.model.weaponId ? bot.model.weaponId : null,
    weaponClass: bot.model && bot.model.weaponClass ? bot.model.weaponClass : null,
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
    weapon: bot.weapon,
    role: bot.role,
    site: bot.site,
    hp: bot.hp,
    alive: bot.alive,
    x: bot.pos.x,
    z: bot.pos.z,
    state: bot.state,
    mode: bot.mode,
    skill: bot.skill ? bot.skill.label : null,
    skillStars: bot.skill ? bot.skill.stars : 0,
    armor: bot.armor || 0,
    helmet: !!bot.helmet,
    money: bot.profile ? bot.profile.money : (bot.money || 0),
    route: bot.routeName || null,
    checkCount: bot.checkCount || 0,
    checking: state.time < (bot.checkUntil || 0),
    lastAlive: !!bot.lastAlive,
    cover: bot.coverPoint ? { x: +bot.coverPoint.x.toFixed(2), z: +bot.coverPoint.z.toFixed(2) } : null,
    shotsFired: bot.shotsFired || 0,
    blockedAllyShots: bot.blockedAllyShots || 0,
    blockedWallShots: bot.blockedWallShots || 0,
    lastShot: bot.lastShotInfo || null,
    tagSlow: +Math.max(0, (bot.tagUntil || 0) - state.time).toFixed(2),
    tagScale: state.time < (bot.tagUntil || 0) ? +(bot.tagScale || 1).toFixed(2) : 1,
    stopUntil: +(bot.stopUntil || 0).toFixed(2),
    speed: +Math.hypot(bot.velX || 0, bot.velZ || 0).toFixed(2),
    reactionAt: +(bot.reactionAt || 0).toFixed(2),
    trackSince: +(bot.trackSince || 0).toFixed(2),
    hasBomb: !!bot.hasBomb,
    plantSite: bot.plantSite ? bot.plantSite.name : null,
    recovering: bomb.recoverer === bot.name,
    modelWeapon: bot.model && bot.model.weaponId ? bot.model.weaponId : null,
    weaponClass: bot.model && bot.model.weaponClass ? bot.model.weaponClass : null,
    plantProgress: bot.plantProgress || 0,
    grenades: { ...(bot.grenades || {}) },
    blindUntil: +(bot.blindUntil || 0).toFixed(2),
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
  const carrier = bomb.state === 'carried'
    ? (playerCarriesBomb() ? 'player' : (tCarrier() ? tCarrier().name : null))
    : null;
  return {
    state: bomb.state,
    x: Number.isFinite(bomb.x) ? bomb.x : null,
    z: Number.isFinite(bomb.z) ? bomb.z : null,
    timer: +bomb.timer.toFixed(2),
    nextBeep: +state.bombBeep.toFixed(3),
    plant: +bomb.plant.toFixed(2),
    defuse: +bomb.defuse.toFixed(2),
    site: bomb.site ? bomb.site.name : null,
    defuser: bomb.defuseBot ? bomb.defuseBot.name : null,
    carrier,
    planter: bomb.planter ? (bomb.planter === 'player' ? 'player' : bomb.planter.name) : null,
    recoverer: bomb.recoverer || null,
    droppedBy: bomb.droppedBy || null,
    droppedAt: bomb.droppedAt != null ? +bomb.droppedAt.toFixed(2) : null,
    reachable: !!botTeam.defusePossible,
    defusePossible: !!botTeam.defusePossible,
    save: !!botTeam.save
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
    plan: {
      radar: ui.radarPlan ? ui.radarPlan.textContent : '',
      radarHidden: ui.radarPlan ? !!ui.radarPlan.hidden : true,
      buy: ui.buyPlan ? ui.buyPlan.textContent : '',
      buyHidden: ui.buyPlan ? !!ui.buyPlan.hidden : true
    },
    retake: {
      active: !!botTeam.retake,
      save: !!botTeam.save,
      possible: !!botTeam.defusePossible,
      defuser: botTeam.retakeDefuser || null,
      eta: botTeam.retakeEta ?? null
    },
    bombTimer: ui.bombTimer.textContent,
    fps: ui.fps.textContent,
    startHidden: ui.startScreen.hidden,
    buyHidden: ui.buyMenu.hidden,
    roundBannerHidden: ui.roundBanner.hidden,
    matchHidden: ui.matchOver.hidden,
    touchGrenade: ui.btnGrenade ? {
      visible: getComputedStyle(ui.btnGrenade).display !== 'none' && ui.btnGrenade.getBoundingClientRect().width > 0,
      label: ui.btnGrenadeLabel ? ui.btnGrenadeLabel.textContent : '',
      disabled: !!ui.btnGrenade.disabled
    } : null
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
    perf() {
      return {
        fps: state.fps,
        adaptiveScale,
        renderWidth: renderer.domElement.width,
        renderHeight: renderer.domElement.height,
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        quality: settings.video.quality,
        shadows: sunLight.castShadow
      };
    },
    phase: () => state.phase,
    state: stateSnapshot,
    player: playerSnapshot,
    bots: botsSnapshot,
    tBots: tBotsSnapshot,
    bomb: bombSnapshot,
    hud: hudSnapshot,
    range: rangeSnapshot,
    sites() {
      return world.sites.map((site) => {
        const plan = world.tacticalT[site.name];
        return {
          name: site.name,
          x: site.x,
          z: site.z,
          r: site.r,
          choke: plan && plan.mainAttack ? { x: plan.mainAttack.x, z: plan.mainAttack.z } : null,
          look: plan && plan.mainAttack && plan.mainAttack.look ? { x: plan.mainAttack.look.x, z: plan.mainAttack.look.z } : null
        };
      });
    },
    canSee(x1, z1, x2, z2) {
      return world.canSee(x1, z1, x2, z2, 1.5, 1.2);
    },
    map() {
      return {
        ...world.info,
        bounds: world.bounds,
        spawn: world.spawn,
        sites: world.sites,
        botSpawns: world.botSpawns,
        tBotSpawns: world.tBotSpawns,
        tactical: world.tactical,
        tacticalT: world.tacticalT
      };
    },
    probe(x, z) {
      return {
        solid: world.solidAt(x, z),
        inside: x > world.bounds.minX && x < world.bounds.maxX && z > world.bounds.minZ && z < world.bounds.maxZ,
        ground: world.groundAt(x, z, 2.8)
      };
    },
    audio() {
      return {
        ...audio.debugState(),
        settings: { volume: settings.audio.volume, muted: settings.audio.muted },
        pauseMute: ui.pauseMute ? { text: ui.pauseMute.textContent, pressed: ui.pauseMute.getAttribute('aria-pressed') } : null
      };
    },
    surfaceAt(x, z, feetY = 0) {
      return footstepSurfaceAt(Number(x) || 0, Number(z) || 0, Number(feetY) || 0);
    },
    wallTrace(x, y, z, dx, dy, dz, maxDist = 60, budget = 1) {
      const len = Math.hypot(dx, dy, dz) || 1;
      const trace = world.traceBullet(x, y, z, dx / len, dy / len, dz / len, maxDist, budget);
      return {
        stopDist: +trace.stopDist.toFixed(3),
        stopped: trace.stopped,
        impacts: trace.impacts.map((imp) => ({ t: +imp.t.toFixed(3), wall: imp.wall })),
        spans: trace.spans.map((s) => ({ t0: +s.t0.toFixed(3), t1: +s.t1.toFixed(3), w: s.w })),
        totalCost: +trace.costAt(trace.stopDist).toFixed(3)
      };
    },
    botTeam() {
      return JSON.parse(JSON.stringify(botTeam));
    },
    events(since = 0) {
      const from = Number(since) || 0;
      return botEvents.filter((entry) => entry.t >= from).map((entry) => ({ ...entry }));
    },
    plan() {
      return {
        phase: state.phase,
        tStrategy: state.tStrategy,
        ctStrategy: state.ctStrategy,
        tPlanSite: state.tPlanSite || null,
        tPlan: tPlanFull(),
        tPlanShort: tPlanShort(),
        ctPlan: ctPlanFull(),
        ctPlanShort: ctPlanShort(),
        buyPlan: ui.buyPlan ? ui.buyPlan.textContent : '',
        objective: ui.objective ? ui.objective.textContent : '',
        radarPlan: ui.radarPlan ? ui.radarPlan.textContent : '',
        radarPlanHidden: ui.radarPlan ? !!ui.radarPlan.hidden : true,
        ctPlanState: JSON.parse(JSON.stringify(state.ctPlan || null)),
        retake: {
          active: !!botTeam.retake,
          save: !!botTeam.save,
          possible: !!botTeam.defusePossible,
          defuser: botTeam.retakeDefuser || null,
          eta: botTeam.retakeEta ?? null
        },
        call: botTeam.call ? { ...botTeam.call } : null,
        lastRotate: botTeam.lastRotate ? { ...botTeam.lastRotate } : null,
        playerHasBomb: !!player.hasBomb,
        playerCanDefuseInTime: state.playerSide === 'CT' ? playerCanDefuseInTime() : null
      };
    },
    botProfiles() {
      return JSON.parse(JSON.stringify(botProfiles));
    },
    botBuy(team, index, money) {
      const profile = botProfiles[team] && botProfiles[team][index];
      if (!profile) return null;
      // Outside buy time the shop is shut: never touch the bot's money or gear.
      if (state.phase !== 'buy') {
        const res = buyBotLoadout(team, index);
        return { ...profile.lastBuy, moneyLeft: profile.money, weapon: res.weapon, armor: res.armor, helmet: res.helmet, hasKit: res.hasKit, utility: res.grenades };
      }
      if (money !== undefined && Number.isFinite(Number(money))) {
        profile.money = clamp(Math.round(Number(money)), 0, MAX_MONEY);
        profile.loadout = freshBotLoadout();
      }
      const res = buyBotLoadout(team, index);
      const bot = (team === 'CT' ? bots : tBots)[index];
      if (bot) {
        bot.loadout = profile.loadout;
        applyBotLoadout(bot, { ...res, grenades: res.grenades });
      }
      return { ...profile.lastBuy, moneyLeft: profile.money, weapon: res.weapon, armor: res.armor, helmet: res.helmet, hasKit: res.hasKit, utility: res.grenades };
    },
    botAimPreview(team, index, dist = 20) {
      const profile = botProfiles[team] && botProfiles[team][index];
      if (!profile) return null;
      const diff = botDifficultyFor({ skill: profile.skill });
      const calc = (settled) => {
        const aimError = 1 - settled * 0.8;
        const chance = clamp(0.95 - dist * 0.0105 - diff.spread * 5.2 * aimError, 0.08, 0.95);
        const rangeFit = clamp(1.25 - dist / 42, 0.35, 1.15);
        const headshot = clamp((diff.headshot ?? 0.07) * rangeFit * (0.75 + settled * 0.45), 0.01, 0.42);
        return { chance: +chance.toFixed(3), headshot: +headshot.toFixed(3), aimError: +aimError.toFixed(2) };
      };
      return { skill: profile.skill.label, reaction: +diff.reaction.toFixed(2), settleTime: +Math.max(0.35, 1.6 / (diff.trackRate || 1)).toFixed(2), burst: diff.burst, start: calc(0), settled: calc(1) };
    },
    setBotMoney(team, index, value) {
      const profile = botProfiles[team] && botProfiles[team][index];
      if (!profile) return false;
      profile.money = clamp(Math.round(Number(value) || 0), 0, MAX_MONEY);
      const bot = (team === 'CT' ? bots : tBots)[index];
      if (bot) bot.money = profile.money;
      return profile.money;
    },
    utility() {
      return {
        selected: state.grenade,
        windup: state.grenadeWindup ? {
          type: state.grenadeWindup.type,
          underhand: state.grenadeWindup.underhand,
          progress: +(state.grenadeWindup.t / state.grenadeWindup.duration).toFixed(2)
        } : null,
        projectiles: utilityProjectiles.length,
        airborne: utilityProjectiles.map((item) => ({
          type: item.type,
          team: item.team || 'T',
          owner: item.owner ? item.owner.name : null,
          underhand: !!item.underhand,
          x: +item.group.position.x.toFixed(2),
          y: +item.group.position.y.toFixed(2),
          z: +item.group.position.z.toFixed(2),
          vx: +item.vel.x.toFixed(2),
          vy: +item.vel.y.toFixed(2),
          vz: +item.vel.z.toFixed(2)
        })),
        smokes: smokeClouds.length,
        clouds: smokeClouds.map((cloud) => ({
          x: +cloud.x.toFixed(2), z: +cloud.z.toFixed(2), r: cloud.r,
          born: +cloud.born.toFixed(2), bloomAt: +cloud.bloomAt.toFixed(2), until: +cloud.until.toFixed(2),
          deployIn: +Math.max(0, cloud.bloomAt - state.time).toFixed(2),
          remaining: +Math.max(0, cloud.until - state.time).toFixed(2),
          active: state.time >= cloud.bloomAt,
          phase: state.time < cloud.bloomAt ? 'deploying' : 'active',
          puffs: cloud.group.children.length,
          visible: cloud.group.visible
        })),
        fires: fireZones.length,
        fireList: fireZones.map((zone) => ({
          x: +zone.x.toFixed(2), z: +zone.z.toFixed(2), r: zone.r, type: zone.type, team: zone.team,
          remaining: +Math.max(0, zone.until - state.time).toFixed(2),
          dps: +(FIRE_TICK_DAMAGE / FIRE_TICK).toFixed(1)
        })),
        decoys: decoys.length,
        grenades: { ...player.grenades }
      };
    },
    heDamage(distanceMeters) {
      return +heGrenadeDamage(Math.max(0, Number(distanceMeters) || 0)).toFixed(2);
    },
    planThrow(team, index, type, x, z) {
      const bot = (team === 'T' ? tBots : bots)[Number(index)];
      if (!bot || !GRENADES[type === 'molotov' && team === 'CT' ? 'incendiary' : type]) return null;
      const plan = planBotThrow(bot, type, { x: Number(x), z: Number(z) });
      if (!plan) return null;
      return {
        type: plan.type, fuse: plan.fuse, flight: +plan.flight.toFixed(2),
        det: { x: +plan.det.x.toFixed(2), y: +plan.det.y.toFixed(2), z: +plan.det.z.toFixed(2) },
        safe: botThrowSafe(bot, plan.type, plan.det)
      };
    },
    heStats() {
      return {
        maxDamage: HE_MAX_DAMAGE, armorMaxDamage: HE_ARMOR_DAMAGE, armorMult: +HE_ARMOR_MULT.toFixed(4),
        radiusUnits: HE_RADIUS_UNITS, radiusMeters: +HE_RADIUS.toFixed(3)
      };
    },
    smokeBlocked(x1, z1, x2, z2) {
      return smokeBlocks(Number(x1), Number(z1), Number(x2), Number(z2));
    },
    spawnUtility(type, x, z, team = state.playerSide) {
      if (!GRENADES[type] || !Number.isFinite(Number(x)) || !Number.isFinite(Number(z))) return false;
      const px = Number(x);
      const pz = Number(z);
      const ground = world.groundAt(px, pz, 3);
      const group = new THREE.Group();
      group.add(new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 8, 6),
        new THREE.MeshStandardMaterial({ color: GRENADE_COLORS[type], roughness: 0.55, metalness: 0.25 })
      ));
      group.position.set(px, ground + 0.1, pz);
      scene.add(group);
      utilityProjectiles.push({
        type, team: team === 'CT' ? 'CT' : 'T', owner: null, underhand: false, group,
        originX: px, originZ: pz, vel: new THREE.Vector3(0, 0, 0), fuse: 0
      });
      updateUtility(0);
      return true;
    },
    botSeesPoint(index, x, z, eyeY = 1.55) {
      const bot = bots[index];
      if (!bot || !bot.alive) return false;
      const px = Number(x), pz = Number(z), py = Number.isFinite(Number(eyeY)) ? Number(eyeY) : 1.55;
      const prevYaw = bot.yaw;
      bot.yaw = Math.atan2(px - bot.pos.x, pz - bot.pos.z);
      const seen = botCanSeePoint(bot, px, pz, py);
      bot.yaw = prevYaw;
      return seen;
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
      player.recoilVelPitch = 0;
      player.recoilVelYaw = 0;
      player.recoilIndex = 0;
      player.accPenalty = 0;
      player.lastShotAt = -99;
      tryFire();
      return true;
    },
    shootRaw() {
      player.fireCooldown = 0;
      tryFire();
      return true;
    },
    resetRecoil() {
      player.recoilPitch = 0;
      player.recoilYaw = 0;
      player.recoilVelPitch = 0;
      player.recoilVelYaw = 0;
      player.recoilIndex = 0;
      player.accPenalty = 0;
      player.lastShotAt = -99;
      return true;
    },
    accuracy() {
      const acc = activeAccuracy();
      const cone = currentSpread();
      const next = recoilPattern(player.weapon, Math.floor(player.recoilIndex + 1e-4));
      return {
        weapon: player.weapon, scoped: state.scoped, onGround: player.onGround, crouching: player.crouching,
        inaccuracy: +currentInaccuracyUnits().toFixed(3),
        inaccuracyRad: +cone.inaccuracy.toFixed(5), spreadRad: +cone.spread.toFixed(5),
        punchPitchDeg: +(player.recoilPitch / CS_DEG).toFixed(2), punchYawDeg: +(player.recoilYaw / CS_DEG).toFixed(2),
        bulletPitchOffsetDeg: +(player.recoilPitch * CS_RECOIL_SCALE / CS_DEG).toFixed(2),
        bulletYawOffsetDeg: +(player.recoilYaw * CS_RECOIL_SCALE / CS_DEG).toFixed(2),
        viewPitchOffsetDeg: +(player.recoilPitch * CS_VIEW_RECOIL_SCALE / CS_DEG).toFixed(2),
        viewYawOffsetDeg: +(player.recoilYaw * CS_VIEW_RECOIL_SCALE / CS_DEG).toFixed(2),
        punchVelPitchDeg: +((player.recoilVelPitch || 0) / CS_DEG).toFixed(2), punchVelYawDeg: +((player.recoilVelYaw || 0) / CS_DEG).toFixed(2),
        recoilIndex: +player.recoilIndex.toFixed(3), penalty: +(player.accPenalty || 0).toFixed(3),
        speedUnits: +(Math.hypot(player.vel.x, player.vel.z) * CS_UNITS_PER_METRE).toFixed(1), maxSpeedUnits: acc.speed,
        tagSlow: +state.tagSlow.toFixed(2), tagScale: +(state.tagScale || 1).toFixed(2), landDip: +(player.landDip || 0).toFixed(4),
        verticalUnits: +(Math.abs(player.vel.y) * CS_UNITS_PER_METRE).toFixed(1),
        recovery: acc.recStand, recoveryCrouch: acc.recCrouch,
        nextPattern: { angleDeg: +(next.angle / CS_DEG).toFixed(2), magnitude: +next.mag.toFixed(2) }
      };
    },
    setScope(value) {
      setScoped(!!value);
      return state.scoped;
    },
    scope() {
      const steps = zoomStepsFor();
      return {
        scoped: state.scoped, step: state.zoomStep || 0, steps: steps.length,
        fov: +camera.fov.toFixed(1), weapon: player.weapon,
        overlayHidden: ui.scopeOverlay ? ui.scopeOverlay.hidden : true,
        overlayZoom: ui.scopeOverlay ? ui.scopeOverlay.dataset.zoom : null,
        bodyScoped: document.body.classList.contains('scoped'),
        crosshairDisplay: ui.crosshair ? getComputedStyle(ui.crosshair).display : null
      };
    },
    cycleScope() {
      toggleScope();
      return window.__csgo.scope();
    },
    impacts() {
      return impacts
        .filter((imp) => imp.mesh.visible)
        .map((imp) => ({ x: +imp.mesh.position.x.toFixed(4), y: +imp.mesh.position.y.toFixed(4), z: +imp.mesh.position.z.toFixed(4), life: +imp.life.toFixed(3) }))
        .sort((a, b) => b.life - a.life);
    },
    shootAt(index) {
      if (!window.__csgo.aimAtBot(index)) return false;
      return window.__csgo.shoot();
    },
    reload,
    switchWeapon,
    cycleGrenade,
    throwGrenade,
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
    plantAt(siteName = 'A', planter = 'bot') {
      const site = world.sites.find((entry) => entry.name === siteName) || world.sites[0];
      if (!site || bomb.state === 'planted') return false;
      if (state.phase !== 'live') return false;
      plantBomb(site, site.x, site.z, planter === 'player' ? 'player' : 'T-BOT');
      return true;
    },
    setBombTime(seconds) {
      if (bomb.state !== 'planted') return false;
      bomb.timer = Math.max(0.5, Number(seconds) || 0.5);
      return +bomb.timer.toFixed(2);
    },
    jumpToRound(round, scoreT = state.scoreT, scoreCT = state.scoreCT) {
      if (!state.started || state.practice) return false;
      state.scoreT = Math.max(0, Math.round(Number(scoreT) || 0));
      state.scoreCT = Math.max(0, Math.round(Number(scoreCT) || 0));
      state.round = Math.max(1, Math.round(Number(round) || 1)) - 1;
      state.matchPending = false;
      state.phase = 'roundover';
      nextRound();
      return stateSnapshot();
    },
    c4Damage(distance) {
      const d = Math.max(0, Number(distance) || 0);
      if (d >= C4_RADIUS) return 0;
      return C4_DAMAGE * Math.exp(-(d * d) / (2 * C4_SIGMA * C4_SIGMA));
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
    damageBot(index, amount = 34, head = false, zone = 'body', weapon) {
      const bot = bots[index];
      if (!bot || !bot.alive) return false;
      const source = { name: 'YOU', x: player.pos.x, z: player.pos.z, team: 'T', zone, weapon: weapon || player.weapon };
      return damageBot(bot, amount, head, source);
    },
    damageTBot(index, amount = 34, head = false, zone = 'body', weapon) {
      const bot = tBots[index];
      if (!bot || !bot.alive) return false;
      const source = { name: 'YOU', x: player.pos.x, z: player.pos.z, team: 'CT', zone, weapon: weapon || player.weapon };
      return damageTBot(bot, amount, head, source);
    },
    hurtPlayer(amount = 20, headshot = false, x, z, zone, weapon) {
      const source = { name: 'TEST', lastHeadshot: !!headshot, zone: zone || (headshot ? 'head' : 'body'), weapon: weapon || player.weapon };
      if (Number.isFinite(x) && Number.isFinite(z)) { source.x = x; source.z = z; }
      damagePlayer(amount, source);
    },
    setKey(code, down) {
      if (!code) return false;
      keys[String(code)] = !!down;
      return true;
    },
    setBotHp(team, index, hp) {
      const bot = (team === 'CT' ? bots : tBots)[index];
      if (!bot) return false;
      bot.hp = Math.max(1, Number(hp) || 100);
      return bot.hp;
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
      updateRadar();
      return stateSnapshot();
    },
    setAmmo(mag, reserve) {
      player.mag[player.weapon] = mag;
      player.reserve[player.weapon] = reserve;
      updateAmmo();
    },
    dropWeapon() { return dropActiveWeapon(); },
    pickupWeapon() { return tryPickupDroppedWeapon(); },
    scoreboard() {
      return {
        open: state.scoreboardOpen,
        text: ui.scoreboard ? ui.scoreboard.textContent.replace(/\s+/g, ' ').trim() : ''
      };
    },
    killfeed() {
      return Array.from(ui.killfeed.children).map((row) => ({
        attacker: row.dataset.attacker,
        victim: row.dataset.victim,
        weapon: row.dataset.weapon,
        kind: row.dataset.kind,
        headshot: row.dataset.headshot === 'true',
        mine: row.classList.contains('me'),
        attackerClass: (row.querySelector('b') || {}).className || '',
        victimClass: (row.querySelector('.vic') || {}).className || '',
        title: row.title,
        label: row.getAttribute('aria-label')
      }));
    },
    fx() {
      return {
        hitmarker: {
          className: ui.hitmarker ? ui.hitmarker.className : '',
          headshot: ui.hitmarker ? ui.hitmarker.dataset.headshot : null,
          kill: ui.hitmarker ? ui.hitmarker.dataset.kill : null
        },
        hitPop: ui.hitPop ? {
          text: ui.hitPop.textContent.trim(),
          dmg: ui.hitPop.dataset.dmg,
          blocked: ui.hitPop.dataset.blocked,
          headshot: ui.hitPop.dataset.headshot,
          kill: ui.hitPop.dataset.kill,
          on: ui.hitPop.classList.contains('on')
        } : null,
        hurtPop: ui.hurtPop ? {
          text: ui.hurtPop.textContent.trim(),
          dmg: ui.hurtPop.dataset.dmg,
          blocked: ui.hurtPop.dataset.blocked,
          on: ui.hurtPop.classList.contains('on')
        } : null,
        hitArc: ui.hitArc ? {
          on: ui.hitArc.classList.contains('on'),
          angle: ui.hitArc.style.getPropertyValue('--hit-angle')
        } : null,
        hurt: +state.hurt.toFixed(2),
        moneyFeed: ui.moneyFeed ? Array.from(ui.moneyFeed.children).map((row) => ({
          text: row.textContent.trim(),
          amount: Number(row.dataset.amount),
          reason: row.dataset.reason || ''
        })) : []
      };
    },
    banners() {
      return {
        timer: { text: ui.timer.textContent, label: ui.roundLabel.textContent, classes: ui.clock ? ui.clock.className : '' },
        freeze: { hidden: ui.freezeBanner.hidden, text: ui.freezeBanner.textContent.replace(/\s+/g, ' ').trim() },
        bomb: {
          hidden: ui.bombBanner.hidden,
          text: ui.bombBanner.textContent.replace(/\s+/g, ' ').trim(),
          kicker: ui.bombKicker ? ui.bombKicker.textContent : '',
          timer: ui.bombTimer.textContent,
          site: ui.bombBanner.dataset.site || null
        },
        round: {
          hidden: ui.roundBanner.hidden,
          title: ui.roundResultTitle.textContent,
          sub: ui.roundResultSub.textContent,
          you: ui.roundResultYou ? ui.roundResultYou.textContent : '',
          score: ui.roundScore.textContent,
          classes: ui.roundBanner.className
        },
        death: {
          hidden: ui.deathScreen.hidden,
          text: ui.deathScreen.textContent.replace(/\s+/g, ' ').trim(),
          sub: ui.deathSub ? ui.deathSub.textContent : '',
          label: ui.spectateLabel ? ui.spectateLabel.textContent : ''
        }
      };
    },
    spectate() {
      const mate = state.spectating && state.phase === 'live' ? currentSpectateTarget() : null;
      return {
        spectating: state.spectating,
        index: state.spectateIndex || 0,
        candidates: spectateCandidates().map((bot) => bot.name),
        target: mate ? mate.name : null,
        targetPos: mate ? { x: +mate.pos.x.toFixed(2), z: +mate.pos.z.toFixed(2) } : null,
        camera: { x: +camera.position.x.toFixed(2), y: +camera.position.y.toFixed(2), z: +camera.position.z.toFixed(2) },
        label: ui.spectateLabel ? ui.spectateLabel.textContent : ''
      };
    },
    cycleSpectate(dir = 1) {
      return cycleSpectate(dir);
    },
    botKill(attackerTeam, attackerIndex, victimTeam, victimIndex, weapon = 'rifle', headshot = false) {
      const killer = (attackerTeam === 'CT' ? bots : tBots)[attackerIndex];
      const victim = (victimTeam === 'CT' ? bots : tBots)[victimIndex];
      if (!killer || !killer.alive || !victim || !victim.alive) return false;
      const source = { name: killer.name, x: killer.pos.x, z: killer.pos.z, team: killer.team, weapon, bot: killer, zone: headshot ? 'head' : 'body' };
      const result = victimTeam === 'CT'
        ? damageBot(victim, 999, headshot, source)
        : damageTBot(victim, 999, headshot, source);
      return !!(result && result.killed);
    },
    botDamage(attackerTeam, attackerIndex, victimTeam, victimIndex, amount = 50, zone = 'body') {
      const killer = (attackerTeam === 'CT' ? bots : tBots)[attackerIndex];
      const victim = (victimTeam === 'CT' ? bots : tBots)[victimIndex];
      if (!killer || !killer.alive || !victim || !victim.alive) return false;
      const source = { name: killer.name, x: killer.pos.x, z: killer.pos.z, team: killer.team, weapon: killer.weapon, bot: killer, zone };
      const result = victimTeam === 'CT'
        ? damageBot(victim, amount, false, source)
        : damageTBot(victim, amount, false, source);
      return result || false;
    },
    droppedWeapons() {
      return droppedWeapons.map((drop) => ({
        name: drop.name,
        slot: drop.slot,
        mag: drop.mag,
        reserve: drop.reserve,
        x: +drop.group.position.x.toFixed(2),
        z: +drop.group.position.z.toFixed(2)
      }));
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
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        fps: state.fps,
        quality: settings.video.quality,
        lowFx,
        fx: {
          casings: casings.filter((c) => c.mesh.visible).length,
          tracers: tracers.filter((t) => t.mesh.visible).length,
          muzzleLight: muzzleLight.visible && muzzleLight.intensity > 0,
          muzzleShotLight: muzzleShotLight.visible && muzzleShotLight.intensity > 0,
          decals: impacts.filter((imp) => imp.mesh.visible).length
        },
        scenery: world.sceneryInfo(),
        hudScale: getComputedStyle(document.documentElement).getPropertyValue('--hud-scale').trim()
      };
    },
    ready: true
  };
}

// ---------------------------------------------------------------- loop
renderer.autoClear = false;
renderer.info.autoReset = false;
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
  updateEffects(dt);

  if (state.phase === 'live') {
    updateUtility(dt);
    if (state.phase === 'live') updatePlayer(dt);
    if (state.phase === 'live') updateBots(dt);
    if (state.phase === 'live') updateTBots(dt);
    if (state.phase === 'live') updateEnemyFootsteps(dt);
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
  autoPickupDroppedWeapon();
  updatePickupPrompt();
  if (state.scoreboardOpen && state.time - lastScoreboardRender > 0.25) {
    lastScoreboardRender = state.time;
    renderScoreboard();
  }
  if (hitArcSource) updateHitArc();
}

function loop(timestamp) {
  requestAnimationFrame(loop);
  const raw = (timestamp - state.lastFrame) / 1000;
  state.lastFrame = timestamp;
  const rawDt = Number.isFinite(raw) && raw > 0 ? raw : 0.016;
  const dt = clamp(rawDt, 0.0005, 0.05);

  if (!state.paused) stepSimulation(dt);

  if (state.phase !== 'menu' && state.phase !== 'matchover') updateHud();
  updateRadar();

  const grenade = selectedGrenade();
  const glance = (state.phase === 'live' || state.phase === 'practice') && player.alive && !state.spectating && !state.scoped;
  const heldModel = WEAPONS[player.weapon]?.model;
  for (const [key, vm] of Object.entries(viewmodels)) {
    vm.group.visible = glance && !grenade && key === heldModel;
  }
  grenadeViewmodel.group.visible = glance && !!grenade;

  if (state.phase === 'menu') updateMenuCamera(dt);
  updateSunShadow();
  // Refresh the sun shadow map every other frame: half the cost, no visible lag.
  shadowTick ^= 1;
  if (shadowTick === 0) sunLight.shadow.needsUpdate = true;

  renderer.info.reset();
  renderer.clear();
  renderer.render(scene, camera);
  renderer.clearDepth();
  renderer.render(gunScene, gunCamera);

  state.fpsFrames++;
  state.fpsTime += Math.min(rawDt, 1);
  if (state.fpsTime >= 0.5) {
    state.fps = Math.round(state.fpsFrames / state.fpsTime);
    state.fpsFrames = 0;
    state.fpsTime = 0;
    ui.fps.textContent = `${state.fps} FPS`;
    // Dynamic resolution keeps low-end laptops smooth; it only changes the
    // internal render size and never the HUD layout.
    if (ADAPTIVE_RES) {
      adaptiveCooldown -= 0.5;
      if (adaptiveCooldown <= 0 && state.fps > 0) {
        if (state.fps < 42 && adaptiveScale > 0.58) {
          adaptiveScale = Math.max(0.58, +(adaptiveScale - 0.12).toFixed(2));
          applyCanvasSize();
          adaptiveCooldown = 0.6;
        } else if (state.fps >= 57 && adaptiveScale < 1) {
          adaptiveScale = Math.min(1, +(adaptiveScale + 0.06).toFixed(2));
          applyCanvasSize();
          adaptiveCooldown = 2;
        }
      }
    }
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
