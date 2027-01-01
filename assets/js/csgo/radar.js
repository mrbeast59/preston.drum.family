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

    // Backdrop and faint world-aligned grid.
    ctx.fillStyle = 'rgba(10, 12, 14, .42)';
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

    ctx.strokeStyle = 'rgba(217, 199, 161, .07)';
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

    // Solid geometry.
    const walls = Array.isArray(state.walls) ? state.walls : [];
    ctx.fillStyle = 'rgba(217, 199, 161, .48)';
    ctx.strokeStyle = 'rgba(176, 154, 116, .5)';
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
    const sites = Array.isArray(state.sites) ? state.sites : [];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 12px "Segoe UI", Arial, sans-serif';
    for (let i = 0; i < sites.length; i++) {
      const site = sites[i];
      if (!site || !site.name) continue;
      const siteX = toX(Number(site.x) || 0);
      const siteZ = toZ(Number(site.z) || 0);
      const radius = Math.max(6, (Number(site.r) || 3) * scale);
      const active = planted && objective === site.name;
      ctx.beginPath();
      ctx.arc(siteX, siteZ, radius, 0, Math.PI * 2);
      ctx.fillStyle = active ? 'rgba(229, 83, 75, .17)' : 'rgba(240, 160, 60, .13)';
      ctx.fill();
      ctx.strokeStyle = active ? 'rgba(229, 83, 75, .52)' : 'rgba(240, 160, 60, .34)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = active ? '#ff6a5e' : '#f0a03c';
      ctx.fillText(String(site.name), siteX, siteZ + 0.5);
    }

    // Bomb marker.
    const blink = clamp(Number(state.blink) || 0, 0, 1);
    if (bomb && (planted || bomb.carried) && Number.isFinite(bomb.x) && Number.isFinite(bomb.z)) {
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
      ctx.arc(botX, botZ, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = '#e5534b';
      ctx.fill();
      ctx.strokeStyle = 'rgba(18, 10, 10, .72)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Teammates (always shown, like the real radar).
    const allies = Array.isArray(state.allies) ? state.allies : [];
    for (let i = 0; i < allies.length; i++) {
      const ally = allies[i];
      if (!ally || !ally.alive) continue;
      const allyX = toX(Number(ally.x));
      const allyZ = toZ(Number(ally.z));
      if (!Number.isFinite(allyX) || !Number.isFinite(allyZ)) continue;
      ctx.beginPath();
      ctx.arc(allyX, allyZ, 3.0, 0, Math.PI * 2);
      ctx.fillStyle = '#5aa9e6';
      ctx.fill();
      ctx.strokeStyle = 'rgba(10, 18, 24, .72)';
      ctx.lineWidth = 1;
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

      const coneLength = 26;
      const spread = 0.42;
      const coneLeftX = playerX + (forwardX * Math.cos(spread) - forwardZ * Math.sin(spread)) * coneLength;
      const coneLeftZ = playerZ + (forwardX * Math.sin(spread) + forwardZ * Math.cos(spread)) * coneLength;
      const coneRightX = playerX + (forwardX * Math.cos(spread) + forwardZ * Math.sin(spread)) * coneLength;
      const coneRightZ = playerZ + (-forwardX * Math.sin(spread) + forwardZ * Math.cos(spread)) * coneLength;
      ctx.beginPath();
      ctx.moveTo(playerX, playerZ);
      ctx.lineTo(coneLeftX, coneLeftZ);
      ctx.lineTo(coneRightX, coneRightZ);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 178, 94, .18)';
      ctx.fill();

      const tipX = playerX + forwardX * 7.5;
      const tipZ = playerZ + forwardZ * 7.5;
      const wingX = rightX * 4.5;
      const wingZ = rightZ * 4.5;
      const backX = forwardX * 4.5;
      const backZ = forwardZ * 4.5;
      ctx.beginPath();
      ctx.moveTo(tipX, tipZ);
      ctx.lineTo(playerX - backX + wingX, playerZ - backZ + wingZ);
      ctx.lineTo(playerX - backX - wingX, playerZ - backZ - wingZ);
      ctx.closePath();
      ctx.fillStyle = '#ffb25e';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, .9)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.restore();
  }

  return { draw };
}
