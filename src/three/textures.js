import * as THREE from 'three';

const cache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function toTex(canvas, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function getContactShadowTex(shape = 'circle') {
  const key = `shadow:v2:${shape}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 256);

  if (shape === 'rect') {
    const grad = ctx.createRadialGradient(128, 128, 38, 128, 128, 126);
    grad.addColorStop(0, 'rgba(38, 22, 36, 0.42)');
    grad.addColorStop(0.55, 'rgba(38, 22, 36, 0.2)');
    grad.addColorStop(1, 'rgba(38, 22, 36, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(12, 12, 232, 232, 48);
    ctx.fill();
  } else {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 122);
    grad.addColorStop(0, 'rgba(38, 22, 36, 0.46)');
    grad.addColorStop(0.45, 'rgba(38, 22, 36, 0.24)');
    grad.addColorStop(1, 'rgba(38, 22, 36, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = toTex(c, false);
  cache.set(key, tex);
  return tex;
}

function paintClayGrain(ctx, w, h, seedStart = 17, count = 3200) {
  let seed = seedStart;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.6 + rand() * 1.4;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 255, 0.022)' : 'rgba(42, 24, 38, 0.024)';
    ctx.fillRect(x, y, r, r);
  }
}

function applyWallAOAndSpots(ctx, W, H, {
  cornerHex = '#52302c',
  floorHex = '#482824',
  cornerSide = 'left',
  warmSpots = [],
} = {}) {
  // Corner seam AO along inner corner (u=0 when cornerSide='left')
  const [cr, cg, cb] = hexToRgb(cornerHex);
  const cGrad =
    cornerSide === 'right'
      ? ctx.createLinearGradient(W, 0, W * 0.56, 0)
      : ctx.createLinearGradient(0, 0, W * 0.44, 0);
  cGrad.addColorStop(0, `rgba(${cr},${cg},${cb},0.52)`);
  cGrad.addColorStop(0.22, `rgba(${cr},${cg},${cb},0.31)`);
  cGrad.addColorStop(0.55, `rgba(${cr},${cg},${cb},0.1)`);
  cGrad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
  ctx.fillStyle = cGrad;
  ctx.fillRect(0, 0, W, H);

  // Floor-wall seam AO along bottom edge (v=0 -> canvas y=H)
  const [fr, fg, fb] = hexToRgb(floorHex);
  const fGrad = ctx.createLinearGradient(0, H, 0, H * 0.56);
  fGrad.addColorStop(0, `rgba(${fr},${fg},${fb},0.4)`);
  fGrad.addColorStop(0.25, `rgba(${fr},${fg},${fb},0.18)`);
  fGrad.addColorStop(0.6, `rgba(${fr},${fg},${fb},0.05)`);
  fGrad.addColorStop(1, `rgba(${fr},${fg},${fb},0)`);
  ctx.fillStyle = fGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle top lip highlight to give rounded cutaway thickness extra softness
  const topGrad = ctx.createLinearGradient(0, 0, 0, 26);
  topGrad.addColorStop(0, 'rgba(255, 244, 232, 0.08)');
  topGrad.addColorStop(1, 'rgba(255, 244, 232, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, 26);

  // Warm ambient light pools baked directly into wall
  for (const spot of warmSpots) {
    const cx = spot.u * W;
    const cy = (1 - spot.v) * H;
    const rad = (spot.r ?? 0.28) * W;
    const [sr, sg, sb] = hexToRgb(spot.color ?? '#ffcf88');
    const alpha = spot.alpha ?? 0.36;
    const wGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    wGrad.addColorStop(0, `rgba(${sr},${sg},${sb},${alpha})`);
    wGrad.addColorStop(0.45, `rgba(${sr},${sg},${sb},${alpha * 0.42})`);
    wGrad.addColorStop(1, `rgba(${sr},${sg},${sb},0)`);
    ctx.fillStyle = wGrad;
    ctx.fillRect(0, 0, W, H);
  }
}

export function getWallAOMap({
  baseHex = '#dfb6bf',
  cornerHex = '#8d5d6b',
  floorHex = '#865865',
  cornerSide = 'left',
  warmSpots = [],
} = {}) {
  const spotKey = warmSpots.map((s) => `${s.u},${s.v},${s.r},${s.color},${s.alpha ?? 0.36}`).join('|');
  const key = `wallAO:${baseHex}:${cornerHex}:${floorHex}:${cornerSide}:${spotKey}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, W, H);
  paintClayGrain(ctx, W, H, 101, 3400);
  applyWallAOAndSpots(ctx, W, H, { cornerHex, floorHex, cornerSide, warmSpots });

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getBrickWallAOMap({
  brickHex = '#9a523c',
  mortarHex = '#52342c',
  cornerHex = '#3a1f1c',
  cornerSide = 'left',
  warmSpots = [],
} = {}) {
  const spotKey = warmSpots.map((s) => `${s.u},${s.v},${s.r},${s.color},${s.alpha ?? 0.4}`).join('|');
  const key = `brickWall:${brickHex}:${mortarHex}:${cornerHex}:${cornerSide}:${spotKey}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, W, H);

  const [br, bg, bb] = hexToRgb(brickHex);
  const rows = 16;
  const rowH = H / rows;
  const colW = 64;
  let seed = 421;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW / 2);
    for (let x = -colW; x < W + colW; x += colW) {
      const delta = (rand() - 0.5) * 32;
      const cr = Math.max(0, Math.min(255, Math.round(br + delta)));
      const cg = Math.max(0, Math.min(255, Math.round(bg + delta * 0.72)));
      const cb = Math.max(0, Math.min(255, Math.round(bb + delta * 0.6)));
      ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctx.beginPath();
      ctx.roundRect(x + offset + 2.5, r * rowH + 2.5, colW - 5, rowH - 5, 3);
      ctx.fill();
    }
  }
  paintClayGrain(ctx, W, H, 513, 3000);
  applyWallAOAndSpots(ctx, W, H, { cornerHex, floorHex: cornerHex, cornerSide, warmSpots });

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getSubwayTileWallAOMap({
  upperHex = '#6c6864',
  tileHex = '#e9e3d8',
  groutHex = '#c5bdb0',
  splitV = 0.62,
  cornerHex = '#3a3430',
  warmSpots = [],
} = {}) {
  const spotKey = warmSpots.map((s) => `${s.u},${s.v},${s.r},${s.color},${s.alpha ?? 0.36}`).join('|');
  const key = `subwayWall:${upperHex}:${tileHex}:${groutHex}:${splitV}:${cornerHex}:${spotKey}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  const splitY = Math.round((1 - splitV) * H);

  ctx.fillStyle = upperHex;
  ctx.fillRect(0, 0, W, splitY);

  ctx.fillStyle = groutHex;
  ctx.fillRect(0, splitY, W, H - splitY);
  const tileH = 22;
  const tileW = 46;
  for (let y = splitY + 3, r = 0; y < H; y += tileH, r++) {
    const off = (r % 2) * (tileW / 2);
    for (let x = -tileW; x < W + tileW; x += tileW) {
      ctx.fillStyle = tileHex;
      ctx.beginPath();
      ctx.roundRect(x + off + 1.5, y + 1.5, tileW - 3, tileH - 3, 2);
      ctx.fill();
    }
  }
  // Glossy tile cap molding strip
  ctx.fillStyle = '#d6cfc3';
  ctx.fillRect(0, splitY - 4, W, 6);

  paintClayGrain(ctx, W, H, 619, 2200);
  applyWallAOAndSpots(ctx, W, H, { cornerHex, floorHex: cornerHex, cornerSide: 'left', warmSpots });

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getWoodPanelWallAOMap({
  woodHex = '#9c6b3b',
  seamHex = '#613e1e',
  cornerHex = '#3a2210',
  warmSpots = [],
} = {}) {
  const spotKey = warmSpots.map((s) => `${s.u},${s.v},${s.r},${s.color},${s.alpha ?? 0.42}`).join('|');
  const key = `woodWall:${woodHex}:${seamHex}:${cornerHex}:${spotKey}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = woodHex;
  ctx.fillRect(0, 0, W, H);

  // Subtle vertical honey oak panelling + brass trim seams
  const panelW = 128;
  for (let x = 0; x < W; x += panelW) {
    ctx.fillStyle = (x / panelW) % 2 === 0 ? 'rgba(255,220,168,0.05)' : 'rgba(42,20,6,0.06)';
    ctx.fillRect(x, 0, panelW, H);
    ctx.fillStyle = seamHex;
    ctx.fillRect(x, 0, 3, H);
    ctx.fillStyle = 'rgba(218, 174, 112, 0.28)';
    ctx.fillRect(x + 3, 0, 2, H);
  }
  // Top dark crown frieze matching Coffee 22 photo
  ctx.fillStyle = seamHex;
  ctx.fillRect(0, 0, W, 72);

  paintClayGrain(ctx, W, H, 733, 2400);
  applyWallAOAndSpots(ctx, W, H, { cornerHex, floorHex: cornerHex, cornerSide: 'left', warmSpots });

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getConcretePlasterAOMap({
  baseHex = '#8c7e6a',
  mottleHex = '#6b5e4d',
  cornerHex = '#3a3128',
  warmSpots = [],
} = {}) {
  const spotKey = warmSpots.map((s) => `${s.u},${s.v},${s.r},${s.color},${s.alpha ?? 0.35}`).join('|');
  const key = `concreteWall:${baseHex}:${mottleHex}:${cornerHex}:${spotKey}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, W, H);

  const [mr, mg, mb] = hexToRgb(mottleHex);
  let seed = 881;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 65; i++) {
    const cx = rand() * W;
    const cy = rand() * H;
    const r = 34 + rand() * 88;
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, `rgba(${mr},${mg},${mb},0.22)`);
    g.addColorStop(1, `rgba(${mr},${mg},${mb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  paintClayGrain(ctx, W, H, 887, 3800);
  applyWallAOAndSpots(ctx, W, H, { cornerHex, floorHex: cornerHex, cornerSide: 'left', warmSpots });

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getWainscotWallAOMap({
  upperHex = '#9c7852',
  lowerHex = '#2a3347',
  trimHex = '#75563b',
  splitV = 0.42,
  cornerHex = '#241c24',
  warmSpots = [],
} = {}) {
  const spotKey = warmSpots.map((s) => `${s.u},${s.v},${s.r},${s.color},${s.alpha ?? 0.36}`).join('|');
  const key = `wainscot:${upperHex}:${lowerHex}:${trimHex}:${splitV}:${cornerHex}:${spotKey}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  const splitY = Math.round((1 - splitV) * H);

  ctx.fillStyle = upperHex;
  ctx.fillRect(0, 0, W, splitY);

  ctx.fillStyle = lowerHex;
  ctx.fillRect(0, splitY, W, H - splitY);
  // Subtle recessed navy wood panel insets
  for (let x = 24; x < W - 24; x += 96) {
    ctx.strokeStyle = 'rgba(255, 224, 186, 0.08)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, splitY + 24, 72, H - splitY - 46);
  }
  // Wooden dado chair rail
  ctx.fillStyle = trimHex;
  ctx.fillRect(0, splitY - 12, W, 18);

  paintClayGrain(ctx, W, H, 941, 2400);
  applyWallAOAndSpots(ctx, W, H, { cornerHex, floorHex: cornerHex, cornerSide: 'left', warmSpots });

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getKanjiWallAOMap({
  baseHex = '#34313c',
  inkHex = '#ede8e0',
  cornerHex = '#1a1820',
  flipTextX = true,
  warmSpots = [],
} = {}) {
  const spotKey = warmSpots.map((s) => `${s.u},${s.v},${s.r},${s.color},${s.alpha ?? 0.35}`).join('|');
  const key = `kanji:${baseHex}:${inkHex}:${cornerHex}:${flipTextX}:${spotKey}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, W, H);
  paintClayGrain(ctx, W, H, 991, 3200);

  // Brush-painted white Japanese kana ("ぎ る") matching Slurp photo
  // Left wall U runs back-to-front (-Z -> +Z), so flip X to read left-to-right from camera
  ctx.save();
  ctx.translate(W * 0.56, 0);
  if (flipTextX) ctx.scale(-1, 1);
  ctx.strokeStyle = inkHex;
  ctx.fillStyle = inkHex;
  ctx.globalAlpha = 0.88;
  ctx.font = 'bold 126px serif';
  ctx.textAlign = 'center';
  ctx.fillText('ぎる', 0, H * 0.44);
  ctx.font = 'bold 34px sans-serif';
  ctx.globalAlpha = 0.48;
  ctx.fillText('SLURP · RAMEN', 0, H * 0.56);
  ctx.restore();

  applyWallAOAndSpots(ctx, W, H, { cornerHex, floorHex: cornerHex, cornerSide: 'left', warmSpots });
  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getCheckerFloorTex({
  lightHex = '#e6dac8',
  darkHex = '#38343a',
  cornerHex = '#2a2222',
} = {}) {
  const key = `checker:${lightHex}:${darkHex}:${cornerHex}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = lightHex;
  ctx.fillRect(0, 0, W, H);

  // Diagonal checkerboard tiles matching Podpisnye Izdaniya hall
  const step = 48;
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate(Math.PI / 4);
  for (let gx = -12; gx <= 12; gx++) {
    for (let gy = -12; gy <= 12; gy++) {
      if ((gx + gy) % 2 === 0) {
        ctx.fillStyle = darkHex;
        ctx.fillRect(gx * step, gy * step, step - 1, step - 1);
      }
    }
  }
  ctx.restore();

  // Inner corner & dual wall edge AO (px=0 and py=0)
  const [cr, cg, cb] = hexToRgb(cornerHex);
  const leftGrad = ctx.createLinearGradient(0, 0, W * 0.36, 0);
  leftGrad.addColorStop(0, `rgba(${cr},${cg},${cb},0.46)`);
  leftGrad.addColorStop(0.4, `rgba(${cr},${cg},${cb},0.16)`);
  leftGrad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
  ctx.fillStyle = leftGrad;
  ctx.fillRect(0, 0, W, H);

  const topGrad = ctx.createLinearGradient(0, 0, 0, H * 0.36);
  topGrad.addColorStop(0, `rgba(${cr},${cg},${cb},0.46)`);
  topGrad.addColorStop(0.4, `rgba(${cr},${cg},${cb},0.16)`);
  topGrad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, H);

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getGinghamTex(colorA = '#c9453c', colorB = '#f7efe4') {
  const key = `gingham:${colorA}:${colorB}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(128, 128);
  const [ar, ag, ab] = hexToRgb(colorA);
  ctx.fillStyle = colorB;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = `rgba(${ar},${ag},${ab},0.48)`;
  for (let i = 0; i < 128; i += 32) {
    ctx.fillRect(i, 0, 16, 128);
    ctx.fillRect(0, i, 128, 16);
  }
  const tex = toTex(c, true);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 3.5);
  cache.set(key, tex);
  return tex;
}

export function getZebraPlywoodTex() {
  const key = 'zebraPly';
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#e8dfd1';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#252624';
  ctx.lineWidth = 7;
  for (let x = -20; x < 280; x += 22) {
    ctx.beginPath();
    for (let y = 0; y <= 256; y += 16) {
      const px = x + Math.sin(y * 0.045 + x * 0.08) * 14;
      if (y === 0) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
  }
  const tex = toTex(c, true);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 2.5);
  cache.set(key, tex);
  return tex;
}

export function getLedTickerTex(text = 'ТОМ ЯМ • SANUK & SABAI • CHANG • ') {
  const key = `led:${text}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(1024, 128);
  ctx.fillStyle = '#181a18';
  ctx.fillRect(0, 0, 1024, 128);
  ctx.fillStyle = '#fff8ea';
  ctx.font = 'bold 54px monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(text + text, 16, 66);
  // Subtle LED matrix grid overlay
  ctx.fillStyle = 'rgba(24, 26, 24, 0.35)';
  for (let x = 0; x < 1024; x += 8) ctx.fillRect(x, 0, 2, 128);
  for (let y = 0; y < 128; y += 8) ctx.fillRect(0, y, 1024, 2);

  const tex = toTex(c, true);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getFloorAOMap({ baseHex = '#e6c8d0', cornerHex = '#8d5d6b' } = {}) {
  const key = `floorAO:${baseHex}:${cornerHex}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, W, H);
  paintClayGrain(ctx, W, H, 307, 3600);

  const [cr, cg, cb] = hexToRgb(cornerHex);
  // Left wall seam along u=0 (canvas x=0 -> x=190)
  const leftGrad = ctx.createLinearGradient(0, 0, W * 0.38, 0);
  leftGrad.addColorStop(0, `rgba(${cr},${cg},${cb},0.34)`);
  leftGrad.addColorStop(0.28, `rgba(${cr},${cg},${cb},0.16)`);
  leftGrad.addColorStop(0.65, `rgba(${cr},${cg},${cb},0.04)`);
  leftGrad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
  ctx.fillStyle = leftGrad;
  ctx.fillRect(0, 0, W, H);

  // Right wall seam along v=1 (canvas y=0 -> y=190)
  const topGrad = ctx.createLinearGradient(0, 0, 0, H * 0.38);
  topGrad.addColorStop(0, `rgba(${cr},${cg},${cb},0.34)`);
  topGrad.addColorStop(0.28, `rgba(${cr},${cg},${cb},0.16)`);
  topGrad.addColorStop(0.65, `rgba(${cr},${cg},${cb},0.04)`);
  topGrad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, H);

  // Compounding inner-corner radial occlusion near (24, 24)
  const cornerGrad = ctx.createRadialGradient(24, 24, 6, 24, 24, 225);
  cornerGrad.addColorStop(0, `rgba(${cr},${cg},${cb},0.28)`);
  cornerGrad.addColorStop(0.45, `rgba(${cr},${cg},${cb},0.1)`);
  cornerGrad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
  ctx.fillStyle = cornerGrad;
  ctx.fillRect(0, 0, W, H);

  const tex = toTex(c, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, tex);
  return tex;
}

export function getFaceTex({
  skinHex = '#f5d2be',
  eyeHex = '#2c2023',
  blushHex = '#eb9aa0',
} = {}) {
  const key = `face:${skinHex}:${eyeHex}:${blushHex}`;
  if (cache.has(key)) return cache.get(key);

  const W = 512;
  const H = 256;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = skinHex;
  ctx.fillRect(0, 0, W, H);

  // UV (0.25, 0.50) maps directly to the +Z front center of SphereGeometry
  const cx = W * 0.25;
  const cy = H * 0.5;

  // Soft warm rosy cheeks (2:1 equirectangular: ~81.5 px/rad)
  const [br, bg, bb] = hexToRgb(blushHex);
  for (const dx of [-33, 33]) {
    const chGrad = ctx.createRadialGradient(cx + dx, cy + 12, 1, cx + dx, cy + 12, 15);
    chGrad.addColorStop(0, `rgba(${br},${bg},${bb},0.5)`);
    chGrad.addColorStop(0.6, `rgba(${br},${bg},${bb},0.17)`);
    chGrad.addColorStop(1, `rgba(${br},${bg},${bb},0)`);
    ctx.fillStyle = chGrad;
    ctx.fillRect(cx + dx - 18, cy - 6, 36, 36);
  }

  // Minimal vinyl-toy oval eyes aligned at ±0.258 rad (x ≈ ±0.043 on R=0.168 head)
  ctx.fillStyle = eyeHex;
  for (const dx of [-21, 21]) {
    ctx.beginPath();
    ctx.ellipse(cx + dx, cy + 2, 4.2, 5.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.beginPath();
    ctx.arc(cx + dx - 1.2, cy - 0.2, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = eyeHex;
  }

  // Subtle warm brow curves
  ctx.strokeStyle = 'rgba(84, 56, 52, 0.56)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(cx + side * 21, cy - 8, 6.8, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  }

  // Tiny gentle smile
  ctx.strokeStyle = 'rgba(136, 70, 68, 0.72)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy + 11.5, 7.2, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.stroke();

  const tex = toTex(c, true);
  cache.set(key, tex);
  return tex;
}

export function getCornerAOTex() {
  const key = 'cornerAO';
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(64, 128);
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, 'rgba(45, 28, 42, 0.24)');
  grad.addColorStop(0.35, 'rgba(45, 28, 42, 0.09)');
  grad.addColorStop(1, 'rgba(45, 28, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 128);
  const tex = toTex(c, false);
  cache.set(key, tex);
  return tex;
}

export function getWallGlowTex(hexColor = '#ffd89a') {
  const key = `glow:${hexColor}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 256);
  const [r, g, b] = hexToRgb(hexColor);
  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
  grad.addColorStop(0, `rgba(${r},${g},${b},0.62)`);
  grad.addColorStop(0.42, `rgba(${r},${g},${b},0.25)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = toTex(c, true);
  cache.set(key, tex);
  return tex;
}

export function getRugTex(outerHex = '#e6c57a', midHex = '#f5e4bc', innerHex = '#edd299') {
  const key = `rug:${outerHex}:${midHex}:${innerHex}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = outerHex;
  ctx.fillRect(0, 0, 512, 512);

  const rings = [
    { r: 248, col: outerHex },
    { r: 215, col: midHex },
    { r: 162, col: innerHex },
    { r: 102, col: midHex },
    { r: 55, col: outerHex },
  ];
  for (const ring of rings) {
    ctx.beginPath();
    ctx.arc(256, 256, ring.r, 0, Math.PI * 2);
    ctx.fillStyle = ring.col;
    ctx.fill();
  }
  // Subtle stitched woven rings
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 8]);
  for (const rad of [232, 186, 132]) {
    ctx.beginPath();
    ctx.arc(256, 256, rad, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  const tex = toTex(c, true);
  cache.set(key, tex);
  return tex;
}

export function getWoodPlankTex(baseHex = '#edd5b5', lineHex = '#dfc19c') {
  const key = `wood:${baseHex}:${lineHex}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);
  const plankH = 64;
  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += plankH) {
    ctx.fillStyle = (y / plankH) % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(90,55,30,0.03)';
    ctx.fillRect(0, y, 512, plankH);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    // Gentle wood grain waves
    ctx.strokeStyle = 'rgba(130, 92, 60, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, y + 22);
    ctx.bezierCurveTo(150, y + 14, 340, y + 32, 512, y + 20);
    ctx.stroke();
    ctx.strokeStyle = lineHex;
  }
  const tex = toTex(c, true);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1.5);
  cache.set(key, tex);
  return tex;
}

export function getBrickTex(brickHex = '#cf8575', mortarHex = '#e6cfc6') {
  const key = `brick:${brickHex}:${mortarHex}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, 256, 256);
  const rowH = 32;
  const colW = 64;
  for (let r = 0; r < 8; r++) {
    const offset = (r % 2) * (colW / 2);
    for (let x = -colW; x < 256 + colW; x += colW) {
      const shade = ((r * 7 + x) % 3) * 0.04;
      ctx.fillStyle = brickHex;
      ctx.beginPath();
      ctx.roundRect(x + offset + 3, r * rowH + 3, colW - 6, rowH - 6, 4);
      ctx.fill();
      if (shade > 0) {
        ctx.fillStyle = `rgba(255,255,255,${shade})`;
        ctx.fill();
      }
    }
  }
  const tex = toTex(c, true);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  cache.set(key, tex);
  return tex;
}

export function getWindowVistaTex(theme = 'spb_street') {
  const key = `vista:${theme}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 320);

  // Winter twilight sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  if (theme === 'stained_glass') {
    sky.addColorStop(0, '#729bb2');
    sky.addColorStop(0.6, '#b7d4d9');
    sky.addColorStop(1, '#dcebe6');
  } else if (theme === 'gulf_ice') {
    sky.addColorStop(0, '#30486d');
    sky.addColorStop(0.58, '#6688b5');
    sky.addColorStop(1, '#b8d1eb');
  } else {
    sky.addColorStop(0, '#1f2844');
    sky.addColorStop(0.55, '#424e73');
    sky.addColorStop(1, '#8c7a94');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 320);

  // Glowing moon & warm horizon glow
  ctx.fillStyle = 'rgba(255, 232, 184, 0.92)';
  ctx.beginPath();
  ctx.arc(185, 58, 20, 0, Math.PI * 2);
  ctx.fill();

  // Stars
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [sx, sy, sr] of [[38, 42, 2], [75, 28, 1.5], [115, 62, 2.2], [52, 88, 1.4], [140, 36, 1.8], [220, 92, 1.5]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  if (theme === 'dome_roofs') {
    // Deep twilight SPb roofs, factory chimney & glowing warm roof windows
    ctx.fillStyle = '#2d324c';
    ctx.beginPath();
    ctx.arc(88, 228, 42, Math.PI, 0);
    ctx.lineTo(130, 320);
    ctx.lineTo(46, 320);
    ctx.fill();
    ctx.fillRect(85, 168, 6, 20);
    ctx.fillStyle = '#3d3f5a';
    ctx.fillRect(168, 155, 24, 165);
    ctx.fillRect(0, 232, 256, 88);
    ctx.fillStyle = '#e8ecf6';
    ctx.fillRect(0, 230, 256, 7);
    ctx.fillRect(166, 152, 28, 5);
    ctx.fillStyle = '#ffcf7a';
    for (const [wx, wy] of [[24, 252], [68, 258], [138, 252], [212, 260]]) {
      ctx.fillRect(wx, wy, 14, 18);
    }
  } else if (theme === 'stained_glass') {
    // Soft greenhouse foliage silhouette outside Tiger Lily arched window
    ctx.fillStyle = 'rgba(72, 128, 102, 0.55)';
    for (const [lx, ly, lr] of [[50, 240, 48], [130, 255, 58], [210, 235, 44]]) {
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Cozy snowy Petersburg roofs with warm lit apartment windows across street
    ctx.fillStyle = '#474f72';
    ctx.fillRect(10, 175, 110, 145);
    ctx.fillRect(136, 155, 112, 165);
    ctx.fillStyle = '#eef3fc';
    ctx.fillRect(8, 172, 114, 7);
    ctx.fillRect(134, 152, 116, 7);
    ctx.fillStyle = '#ffda8e';
    for (const [wx, wy] of [[30, 198], [72, 198], [30, 242], [156, 182], [198, 182], [198, 228]]) {
      ctx.beginPath();
      ctx.roundRect(wx, wy, 20, 28, 3);
      ctx.fill();
    }
  }

  // Falling snowflakes in vista
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.arc((i * 47 + 19) % 246 + 5, (i * 61 + 13) % 290 + 10, 1.8 + (i % 3) * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = toTex(c, true);
  cache.set(key, tex);
  return tex;
}

export function getArtTex(kind = 'starry_spb') {
  const key = `art:${kind}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 320);

  if (kind === 'botanical') {
    ctx.fillStyle = '#f7efe3';
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#e7cbbd';
    ctx.beginPath();
    ctx.arc(128, 145, 76, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4f7f64';
    for (const [x, y, rx, ry, rot] of [[128, 155, 26, 68, 0], [92, 180, 20, 52, -0.5], [164, 178, 20, 52, 0.5]]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#d47c5d';
    ctx.fillRect(88, 232, 80, 54);
  } else if (kind === 'coffee_print') {
    ctx.fillStyle = '#f6ece0';
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#d98a6c';
    ctx.beginPath();
    ctx.arc(128, 130, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(76, 136, 104, 82, [10, 10, 44, 44]);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(182, 172, 18, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.fillStyle = '#4a3d39';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SPB · 18:00', 128, 274);
  } else if (kind === 'vinyl_cover') {
    ctx.fillStyle = '#eed7de';
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#e07a5f';
    ctx.beginPath();
    ctx.arc(128, 148, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2d3142';
    ctx.beginPath();
    ctx.arc(128, 148, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f4d35e';
    ctx.beginPath();
    ctx.arc(128, 148, 18, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'ramen_poster') {
    ctx.fillStyle = '#f5e7dc';
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#ee6c6c';
    ctx.beginPath();
    ctx.arc(128, 128, 64, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334257';
    ctx.beginPath();
    ctx.arc(128, 175, 76, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#334257';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(155, 86);
    ctx.lineTo(205, 165);
    ctx.moveTo(175, 82);
    ctx.lineTo(220, 165);
    ctx.stroke();
  } else if (kind === 'pizza_print') {
    ctx.fillStyle = '#f8eedf';
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#e3b05d';
    ctx.beginPath();
    ctx.moveTo(128, 56);
    ctx.lineTo(212, 248);
    ctx.lineTo(44, 248);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d45a44';
    for (const [px, py] of [[128, 145], [104, 200], [150, 208]]) {
      ctx.beginPath();
      ctx.arc(px, py, 16, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'jazz_sax') {
    ctx.fillStyle = '#f1dce3';
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#9c4a66';
    ctx.fillRect(28, 28, 200, 264);
    ctx.fillStyle = '#f6c86e';
    ctx.beginPath();
    ctx.arc(128, 130, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3f2a35';
    ctx.fillRect(92, 160, 72, 110);
  } else if (kind === 'la_dolce_vita') {
    ctx.fillStyle = '#f2e4ce';
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#b93f32';
    ctx.fillRect(18, 22, 220, 208);
    ctx.fillStyle = '#f5cb78';
    ctx.beginPath();
    ctx.arc(128, 128, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#252126';
    ctx.beginPath();
    ctx.arc(128, 122, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 24px serif';
    ctx.textAlign = 'center';
    ctx.fillText('LA DOLCE VITA', 128, 272);
  } else if (kind === 'ramen_brush') {
    ctx.fillStyle = '#2a2832';
    ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#f4efe6';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(64, 92);
    ctx.lineTo(192, 92);
    ctx.moveTo(128, 60);
    ctx.lineTo(116, 224);
    ctx.moveTo(74, 156);
    ctx.lineTo(186, 148);
    ctx.stroke();
    ctx.fillStyle = '#e56e5c';
    ctx.fillRect(168, 218, 42, 42);
  } else {
    // 'starry_spb' inspired directly by the framed art in Mini Room - Art
    const g = ctx.createLinearGradient(0, 0, 0, 320);
    g.addColorStop(0, '#3a5b88');
    g.addColorStop(0.65, '#729ac6');
    g.addColorStop(1, '#4c7b5c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 320);
    ctx.fillStyle = '#f7e58b';
    ctx.beginPath();
    ctx.arc(185, 78, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 246, 255, 0.72)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(92, 118, 34, 0.2, Math.PI * 1.45);
    ctx.stroke();
    ctx.fillStyle = '#5a8f6a';
    ctx.beginPath();
    ctx.moveTo(0, 250);
    ctx.quadraticCurveTo(90, 195, 256, 240);
    ctx.lineTo(256, 320);
    ctx.lineTo(0, 320);
    ctx.fill();
  }

  const tex = toTex(c, true);
  cache.set(key, tex);
  return tex;
}

export function getFoodTex(kind = 'latte') {
  const key = `food:${kind}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 256);

  if (kind === 'latte') {
    ctx.fillStyle = '#a8744e';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#fff5ea';
    ctx.beginPath();
    ctx.arc(105, 112, 34, 0, Math.PI * 2);
    ctx.arc(151, 112, 34, 0, Math.PI * 2);
    ctx.moveTo(73, 125);
    ctx.lineTo(128, 192);
    ctx.lineTo(183, 125);
    ctx.fill();
  } else if (kind === 'tomyum') {
    ctx.fillStyle = '#e55f38';
    ctx.fillRect(0, 0, 256, 256);
    // Creamy coconut swirl
    ctx.strokeStyle = 'rgba(255, 232, 206, 0.75)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(128, 128, 58, 0.4, 4.2);
    ctx.stroke();
    // Shrimp curl + lime wedge + herbs
    ctx.strokeStyle = '#ff9d7a';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(108, 118, 28, 0.3, 3.8);
    ctx.stroke();
    ctx.fillStyle = '#7bbd5c';
    ctx.beginPath();
    ctx.arc(165, 152, 24, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#3c8c4c';
    for (const [cx, cy] of [[86, 165], [148, 86], [134, 132]]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'ramen') {
    ctx.fillStyle = '#e6b268';
    ctx.fillRect(0, 0, 256, 256);
    // Noodles
    ctx.strokeStyle = '#f8dea0';
    ctx.lineWidth = 10;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(128, 145, 34 + i * 14, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
    // Soft-boiled egg
    ctx.fillStyle = '#fff9f0';
    ctx.beginPath();
    ctx.ellipse(90, 96, 28, 36, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9933';
    ctx.beginPath();
    ctx.arc(92, 100, 14, 0, Math.PI * 2);
    ctx.fill();
    // Narutomaki + nori
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(164, 112, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f07f9c';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(164, 112, 10, 0, Math.PI * 1.7);
    ctx.stroke();
    ctx.fillStyle = '#2d4034';
    ctx.fillRect(142, 48, 44, 34);
  } else if (kind === 'pizza') {
    ctx.fillStyle = '#e8be7d';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#de6349';
    ctx.beginPath();
    ctx.arc(128, 128, 106, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff4d8';
    for (const [mx, my] of [[92, 92], [164, 96], [128, 132], [88, 164], [162, 164]]) {
      ctx.beginPath();
      ctx.arc(mx, my, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#c43e33';
    for (const [px, py] of [[126, 78], [80, 128], [174, 130], [126, 178], [104, 114], [150, 150]]) {
      ctx.beginPath();
      ctx.arc(px, py, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#538a57';
    for (const [bx, by] of [[128, 128], [108, 165], [148, 92]]) {
      ctx.beginPath();
      ctx.ellipse(bx, by, 10, 5, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // 'buns' cinnamon swirl
    ctx.fillStyle = '#d9985b';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#9c5a2d';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(128, 128, 66, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff4e4';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(128, 128, 36, 0, Math.PI * 1.6);
    ctx.stroke();
  }

  const tex = toTex(c, true);
  cache.set(key, tex);
  return tex;
}
