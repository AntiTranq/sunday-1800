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
  const key = `shadow:${shape}`;
  if (cache.has(key)) return cache.get(key);
  const [c, ctx] = makeCanvas(256, 256);

  if (shape === 'rect') {
    const grad = ctx.createRadialGradient(128, 128, 42, 128, 128, 126);
    grad.addColorStop(0, 'rgba(42, 26, 40, 0.32)');
    grad.addColorStop(0.55, 'rgba(42, 26, 40, 0.16)');
    grad.addColorStop(1, 'rgba(42, 26, 40, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(12, 12, 232, 232, 48);
    ctx.fill();
  } else {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 122);
    grad.addColorStop(0, 'rgba(42, 26, 40, 0.36)');
    grad.addColorStop(0.45, 'rgba(42, 26, 40, 0.18)');
    grad.addColorStop(1, 'rgba(42, 26, 40, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = toTex(c, false);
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
    sky.addColorStop(0, '#2c385a');
    sky.addColorStop(0.55, '#596b96');
    sky.addColorStop(1, '#b7a9c9');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 320);

  // Glowing moon & soft clouds
  ctx.fillStyle = 'rgba(255, 245, 214, 0.9)';
  ctx.beginPath();
  ctx.arc(185, 58, 22, 0, Math.PI * 2);
  ctx.fill();

  // Stars
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [sx, sy, sr] of [[38, 42, 2], [75, 28, 1.5], [115, 62, 2.2], [52, 88, 1.4], [140, 36, 1.8], [220, 92, 1.5]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  if (theme === 'dome_roofs') {
    // Distant SPb cathedral dome + factory chimney & crane
    ctx.fillStyle = '#3f4766';
    ctx.beginPath();
    ctx.arc(88, 228, 42, Math.PI, 0);
    ctx.lineTo(130, 320);
    ctx.lineTo(46, 320);
    ctx.fill();
    ctx.fillRect(85, 168, 6, 20);
    ctx.fillStyle = '#575878';
    ctx.fillRect(168, 155, 24, 165);
    ctx.fillRect(0, 232, 256, 88);
    // Snowy roof tops
    ctx.fillStyle = '#eef4ff';
    ctx.fillRect(0, 230, 256, 7);
    ctx.fillRect(166, 152, 28, 5);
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
