// CSGO tactical radar — a dependency-free, north-up canvas minimap.
// The caller draws it every frame; it only touches 2D canvas APIs.

const DEFAULT_BOUNDS = { minX: -24, maxX: 24, minZ: -22, maxZ: 18 };
const PAD = 8;
const GRID_STEP = 8;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function safeBounds(bounds) {
  if (!bounds) return DEFAULT_BOUNDS;
  const values = [bounds.minX, bounds.maxX, bounds.minZ, bounds.maxZ];
  if (!values.every((value) => Number.isFinite(value))) return DEFAULT_BOUNDS;
  const minX = Math.min(bounds.minX, bounds.maxX);
  const maxX = Math.max(bounds.minX, bounds.maxX);
  const minZ = Math.min(bounds.minZ, bounds.maxZ);
  const maxZ = Math.max(bounds.minZ, bounds.maxZ);
  if (maxX - minX < 1 || maxZ - minZ < 1) return DEFAULT_BOUNDS;
  return { minX, maxX, minZ, maxZ };
}

export function createRadar(canvas) {
  const ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
  if (!ctx) return { draw() {} };

  function draw(state) {
    if (!canvas || !ctx) return;

    const rect = typeof canvas.getBoundingClientRect === 'function' ? canvas.getBoundingClientRect() : null;
    const width = rect && rect.width ? rect.width : (canvas.clientWidth || 0);
    const height = rect && rect.height ? rect.height : (canvas.clientHeight || 0);
    // Hidden canvases have no layout size. Skip them instead of treating the
    // backing-store size as CSS pixels, which would grow it every frame.
    if (!width || !height) return;

    const dpr = Math.min(Math.max((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 1), 2);
    const backingW = Math.round(width * dpr);
    const backingH = Math.round(height * dpr);
    if (canvas.width !== backingW || canvas.height !== backingH) {
      canvas.width = backingW;
      canvas.height = backingH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (!state) return;

    // CS:GO style slate backdrop and faint world-aligned grid.
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, 'rgba(28, 37, 44, .94)');
    bg.addColorStop(1, 'rgba(13, 18, 22, .96)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const bounds = safeBounds(state.bounds);
    const worldW = bounds.maxX - bounds.minX;
    const worldH = bounds.maxZ - bounds.minZ;
    const scale = Math.min((width - PAD * 2) / worldW, (height - PAD * 2) / worldH);
    if (!Number.isFinite(scale) || scale <= 0) return;

    const originX = (width - worldW * scale) / 2 - bounds.minX * scale;
    const originZ = (height - worldH * scale) / 2 - bounds.minZ * scale;
    const toX = (x) => originX + x * scale;
    const toZ = (z) => originZ + z * scale;
    const mapX = toX(bounds.minX);
    const mapZ = toZ(bounds.minZ);
    const mapW = worldW * scale;
    const mapH = worldH * scale;

    ctx.save();
    ctx.beginPath();
    ctx.rect(mapX, mapZ, mapW, mapH);
    ctx.clip();

    ctx.strokeStyle = 'rgba(190, 210, 224, .055)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(bounds.minX / GRID_STEP) * GRID_STEP; x <= bounds.maxX; x += GRID_STEP) {
      const lineX = Math.round(toX(x)) + 0.5;
      ctx.moveTo(lineX, mapZ);
      ctx.lineTo(lineX, mapZ + mapH);
    }
    for (let z = Math.ceil(bounds.minZ / GRID_STEP) * GRID_STEP; z <= bounds.maxZ; z += GRID_STEP) {
      const lineZ = Math.round(toZ(z)) + 0.5;
      ctx.moveTo(mapX, lineZ);
      ctx.lineTo(mapX + mapW, lineZ);
    }
    ctx.stroke();

    // Solid geometry: pale map mass, like the CS:GO radar.
    const walls = Array.isArray(state.walls) ? state.walls : [];
    ctx.fillStyle = 'rgba(214, 204, 180, .72)';
    ctx.strokeStyle = 'rgba(22, 28, 32, .5)';
    ctx.lineWidth = 1;
    for (let i = 0; i < walls.length; i++) {
      const wall = walls[i];
      if (!wall) continue;
      const wallW = (Number(wall.w) || 0) * scale;
      const wallD = (Number(wall.d) || 0) * scale;
      if (wallW <= 0 || wallD <= 0) continue;
      const wallX = toX(Number(wall.x) || 0) - wallW / 2;
      const wallZ = toZ(Number(wall.z) || 0) - wallD / 2;
      ctx.fillRect(wallX, wallZ, wallW, wallD);
      if (wallW > 2 && wallD > 2) {
        ctx.strokeRect(Math.round(wallX) + 0.5, Math.round(wallZ) + 0.5, Math.round(wallW) - 1, Math.round(wallD) - 1);
      }
    }

    // Bomb sites.
    const bomb = state.bomb && typeof state.bomb === 'object' ? state.bomb : null;
    const planted = !!(bomb && bomb.planted);
    const objective = state.objective || null;
    const plantedSite = state.plantedSite || (planted && objective ? objective : null);
    const plan = state.plan && typeof state.plan === 'object' ? state.plan : null;
    const planSite = plan && plan.site ? String(plan.site) : null;
    const planRgb = plan && plan.side === 'ct' ? '111, 184, 245' : '255, 178, 94';
    const sites = Array.isArray(state.sites) ? state.sites : [];
    const blink = clamp(Number(state.blink) || 0, 0, 1);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 15px "Segoe UI", Arial, sans-serif';
    for (let i = 0; i < sites.length; i++) {
      const site = sites[i];
      if (!site || !site.name) continue;
      const siteX = toX(Number(site.x) || 0);
      const siteZ = toZ(Number(site.z) || 0);
      const radius = Math.max(7, (Number(site.r) || 3) * scale);
      const active = !!plantedSite && plantedSite === site.name;
      const planned = !!planSite && planSite === site.name;
      ctx.beginPath();
      ctx.arc(siteX, siteZ, radius, 0, Math.PI * 2);
      ctx.fillStyle = active ? 'rgba(229, 83, 75, .2)' : (planned ? `rgba(${planRgb}, .15)` : 'rgba(240, 160, 60, .14)');
      ctx.fill();
      ctx.strokeStyle = active ? 'rgba(255, 106, 94, .85)' : (planned ? `rgba(${planRgb}, .82)` : 'rgba(240, 160, 60, .72)');
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Pulsing ring on the site this team is playing this round.
      if (planned && !active) {
        ctx.beginPath();
        ctx.arc(siteX, siteZ, radius + 2.5 + blink * 2.5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${planRgb}, ${(0.55 - blink * 0.3).toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(12, 16, 18, .75)';
      ctx.strokeText(String(site.name), siteX, siteZ + 0.5);
      ctx.fillStyle = active ? '#ff8a7e' : (planned ? `rgb(${planRgb})` : '#f6b04e');
      ctx.fillText(String(site.name), siteX, siteZ + 0.5);
    }

    // Contact ping: a teammate called an enemy (or a sound) here.
    const call = state.call && typeof state.call === 'object' ? state.call : null;
    if (call && Number.isFinite(Number(call.x)) && Number.isFinite(Number(call.z))) {
      const callX = toX(Number(call.x));
      const callZ = toZ(Number(call.z));
      const age = clamp((Number(call.age) || 0) / 5, 0, 1);
      const fade = 1 - age;
      if (fade > 0.05) {
        ctx.beginPath();
        ctx.arc(callX, callZ, 4 + age * 12, 0, Math.PI * 2);
        ctx.strokeStyle = call.sound ? `rgba(255, 214, 120, ${(fade * 0.9).toFixed(3)})` : `rgba(255, 92, 80, ${(fade * 0.95).toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(callX, callZ, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = call.sound ? 'rgba(255, 214, 120, .9)' : 'rgba(255, 92, 80, .95)';
        ctx.fill();
      }
    }

    // Bomb marker.
    if (bomb && (planted || bomb.carried || bomb.dropped || bomb.planting) && Number.isFinite(bomb.x) && Number.isFinite(bomb.z)) {
      const bombX = toX(bomb.x);
      const bombZ = toZ(bomb.z);
      if (planted) {
        ctx.beginPath();
        ctx.arc(bombX, bombZ, 7 + blink * 5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(229, 83, 75, ${((1 - blink) * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(bombX, bombZ - 4.5);
        ctx.lineTo(bombX + 4.5, bombZ);
        ctx.lineTo(bombX, bombZ + 4.5);
        ctx.lineTo(bombX - 4.5, bombZ);
        ctx.closePath();
        ctx.fillStyle = `rgba(255, 82, 72, ${(0.45 + blink * 0.55).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 232, 225, .8)';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else if (bomb.dropped) {
        // Dropped C4: pulsing gold diamond so the player knows to grab it.
        ctx.beginPath();
        ctx.arc(bombX, bombZ, 5.5 + blink * 3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 196, 84, ${(0.55 + blink * 0.4).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(bombX, bombZ - 3.6);
        ctx.lineTo(bombX + 3.6, bombZ);
        ctx.lineTo(bombX, bombZ + 3.6);
        ctx.lineTo(bombX - 3.6, bombZ);
        ctx.closePath();
        ctx.fillStyle = '#ffc454';
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(bombX, bombZ, 3, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, .72)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }

    // Spotted enemies.
    const bots = Array.isArray(state.bots) ? state.bots : [];
    for (let i = 0; i < bots.length; i++) {
      const bot = bots[i];
      if (!bot || !bot.alive || !bot.visible) continue;
      const botX = toX(Number(bot.x));
      const botZ = toZ(Number(bot.z));
      if (!Number.isFinite(botX) || !Number.isFinite(botZ)) continue;
      ctx.beginPath();
      ctx.arc(botX, botZ, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = '#ff4d42';
      ctx.fill();
      ctx.strokeStyle = 'rgba(16, 8, 8, .8)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Teammates use the player's team colour, like CS:GO.
    const isCT = state.playerSide === 'CT';
    const teamColor = isCT ? '#6fb8f5' : '#ffb25e';
    const teamRgb = isCT ? '111, 184, 245' : '255, 178, 94';
    const allies = Array.isArray(state.allies) ? state.allies : [];
    for (let i = 0; i < allies.length; i++) {
      const ally = allies[i];
      if (!ally || !ally.alive) continue;
      const allyX = toX(Number(ally.x));
      const allyZ = toZ(Number(ally.z));
      if (!Number.isFinite(allyX) || !Number.isFinite(allyZ)) continue;
      ctx.beginPath();
      ctx.arc(allyX, allyZ, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = teamColor;
      ctx.fill();
      ctx.strokeStyle = 'rgba(8, 14, 18, .85)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Player arrow and view cone.
    const player = state.player;
    if (player && Number.isFinite(player.x) && Number.isFinite(player.z)) {
      const playerX = toX(player.x);
      const playerZ = toZ(player.z);
      const yaw = Number.isFinite(player.yaw) ? player.yaw : 0;
      const forwardX = -Math.sin(yaw);
      const forwardZ = -Math.cos(yaw);
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);

      const coneLength = 28;
      const spread = 0.42;
      const coneLeftX = playerX + (forwardX * Math.cos(spread) - forwardZ * Math.sin(spread)) * coneLength;
      const coneLeftZ = playerZ + (forwardX * Math.sin(spread) + forwardZ * Math.cos(spread)) * coneLength;
      const coneRightX = playerX + (forwardX * Math.cos(spread) + forwardZ * Math.sin(spread)) * coneLength;
      const coneRightZ = playerZ + (-forwardX * Math.sin(spread) + forwardZ * Math.cos(spread)) * coneLength;
      const coneGrad = ctx.createRadialGradient(playerX, playerZ, 2, playerX, playerZ, coneLength);
      coneGrad.addColorStop(0, `rgba(${teamRgb}, .34)`);
      coneGrad.addColorStop(1, `rgba(${teamRgb}, 0)`);
      ctx.beginPath();
      ctx.moveTo(playerX, playerZ);
      ctx.lineTo(coneLeftX, coneLeftZ);
      ctx.lineTo(coneRightX, coneRightZ);
      ctx.closePath();
      ctx.fillStyle = coneGrad;
      ctx.fill();

      const tipX = playerX + forwardX * 8.5;
      const tipZ = playerZ + forwardZ * 8.5;
      const wingX = rightX * 5.2;
      const wingZ = rightZ * 5.2;
      const backX = forwardX * 5.2;
      const backZ = forwardZ * 5.2;
      ctx.beginPath();
      ctx.moveTo(tipX, tipZ);
      ctx.lineTo(playerX - backX + wingX, playerZ - backZ + wingZ);
      ctx.lineTo(playerX - backX * 0.35, playerZ - backZ * 0.35);
      ctx.lineTo(playerX - backX - wingX, playerZ - backZ - wingZ);
      ctx.closePath();
      ctx.fillStyle = teamColor;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, .95)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.restore();
  }

  return { draw };
}
