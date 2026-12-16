import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  getArtTex,
  getContactShadowTex,
  getCornerAOTex,
  getFaceTex,
  getFloorAOMap,
  getFoodTex,
  getRugTex,
  getWallAOMap,
  getWallGlowTex,
  getWindowVistaTex,
  getWoodPlankTex,
} from './textures.js';

function toCssHex(c) {
  if (typeof c === 'string') return c.startsWith('#') ? c : `#${c}`;
  return `#${Number(c).toString(16).padStart(6, '0')}`;
}

function mixCssHex(hexA, hexB, t = 0.35) {
  const parse = (h) => {
    const n = parseInt(toCssHex(h).slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const [ar, ag, ab] = parse(hexA);
  const [br, bg, bb] = parse(hexB);
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const b = Math.round(ab + (bb - ab) * t);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function normalizePlanarUV(geo, minX, spanX, minY, spanY) {
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const u = Math.max(0, Math.min(1, (pos.getX(i) - minX) / spanX));
    const v = Math.max(0, Math.min(1, (pos.getY(i) - minY) / spanY));
    uv[i * 2] = u;
    uv[i * 2 + 1] = v;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

export function clayMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.68,
    metalness: opts.metalness ?? 0.03,
    ...opts,
  });
}

export function glassMat(color = 0xdbeeff, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.14,
    metalness: opts.metalness ?? 0.12,
    transparent: true,
    opacity: opts.opacity ?? 0.34,
    ...opts,
  });
}

export function glowMat(color, intensity = 1.35, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.35,
    metalness: 0.04,
    ...opts,
  });
}

export function roundedBox(w, h, d, radius = 0.08, segments = 3) {
  return new RoundedBoxGeometry(w, h, d, segments, Math.min(radius, w * 0.46, h * 0.46, d * 0.46));
}

export function makeMesh(
  geometry,
  material,
  { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], cast = true, receive = true } = {}
) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.scale.set(...scale);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

export function addContactShadow(parent, w = 1.0, d = 1.0, y = 0.004, shape = 'circle', opacity = 0.72) {
  const mat = new THREE.MeshBasicMaterial({
    map: getContactShadowTex(shape),
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.renderOrder = 1;
  parent.add(m);
  return m;
}

export function addWallGlow(parent, pos, rotY, size = 1.5, hexColor = '#ffd89a', opacity = 0.78) {
  const mat = new THREE.MeshBasicMaterial({
    map: getWallGlowTex(hexColor),
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
  m.position.set(...pos);
  m.rotation.y = rotY;
  parent.add(m);
  return m;
}

export function buildStudioLighting(scene, bgHex, opts = {}) {
  scene.background = new THREE.Color(bgHex);

  const hemi = new THREE.HemisphereLight(
    opts.skyColor ?? 0xffebd6,
    opts.groundColor ?? 0x53383c,
    opts.hemiIntensity ?? 0.48
  );
  scene.add(hemi);

  const key = new THREE.DirectionalLight(opts.keyColor ?? 0xffe8cc, opts.keyIntensity ?? 1.6);
  key.position.set(...(opts.keyPos ?? [-1.4, 8.6, 7.8]));
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 24;
  key.shadow.camera.left = -4.4;
  key.shadow.camera.right = 4.4;
  key.shadow.camera.top = 4.4;
  key.shadow.camera.bottom = -4.4;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.015;
  key.shadow.radius = 5;
  scene.add(key);

  const rim = new THREE.DirectionalLight(opts.rimColor ?? 0xdcb8a2, opts.rimIntensity ?? 0.28);
  rim.position.set(5.4, 4.2, -3.6);
  scene.add(rim);

  const warm = new THREE.PointLight(opts.warmColor ?? 0xffb868, opts.warmIntensity ?? 1.75, 10, 1.45);
  warm.position.set(...(opts.warmPos ?? [0.65, 1.85, -0.85]));
  scene.add(warm);

  return { hemi, key, rim, warm };
}

function makeRoundedSquareShape(size, radius) {
  const s = new THREE.Shape();
  const h = size / 2;
  const r = Math.min(radius, h * 0.8);
  s.moveTo(-h + r, -h);
  s.lineTo(h - r, -h);
  s.quadraticCurveTo(h, -h, h, -h + r);
  s.lineTo(h, h - r);
  s.quadraticCurveTo(h, h, h - r, h);
  s.lineTo(-h + r, h);
  s.quadraticCurveTo(-h, h, -h, h - r);
  s.lineTo(-h, -h + r);
  s.quadraticCurveTo(-h, -h, -h + r, -h);
  return s;
}

function makeCurvedWallShape(length, height, outerCurveR = 0.82) {
  const s = new THREE.Shape();
  const h = length / 2;
  const r = Math.min(outerCurveR, length * 0.4, height * 0.48);
  s.moveTo(-h, 0);
  s.lineTo(h, 0);
  s.lineTo(h, height - r);
  s.quadraticCurveTo(h, height, h - r, height);
  s.lineTo(-h, height);
  s.closePath();
  return s;
}

export function buildClayShell(
  scene,
  {
    floorColor = 0xe6c8d0,
    floorMap = null,
    woodFloorHex = null,
    woodLineHex = null,
    leftWallColor = 0xd6a6b2,
    rightWallColor = 0xe0b7c0,
    leftWallMap = null,
    rightWallMap = null,
    seamColor = null,
    cornerAOColor = null,
    trimColor = null,
    wallHeight = 3.1,
    size = 4.7,
    outdoor = false,
    leftWarmSpots = [],
    rightWarmSpots = [],
  } = {}
) {
  const root = new THREE.Group();
  const half = size / 2;
  const cornerHex = toCssHex(cornerAOColor ?? mixCssHex(rightWallColor, '#3b1e20', 0.45));

  // Soft diorama drop shadow underneath floating slab
  addContactShadow(root, size + 1.85, size + 1.85, -0.45, 'rect', 0.65);

  // Thick pillowy beveled clay floor slab (total height 0.40, top surface flush at y = 0)
  const slabBevel = 0.08;
  const slabShape = makeRoundedSquareShape(size, 0.56);
  const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: slabBevel,
    bevelSize: slabBevel,
    bevelSegments: 6,
    curveSegments: 20,
  });
  normalizePlanarUV(slabGeo, -half - slabBevel, size + slabBevel * 2, -half - slabBevel, size + slabBevel * 2);

  const floorTex =
    floorMap ||
    getFloorAOMap({
      baseHex: toCssHex(floorColor),
      cornerHex,
    });
  const slabMat = clayMat(0xffffff, { map: floorTex, roughness: outdoor ? 0.68 : 0.78 });
  const slab = makeMesh(slabGeo, slabMat, {
    pos: [0, -0.32, 0],
    rot: [-Math.PI / 2, 0, 0],
    cast: true,
    receive: true,
  });
  root.add(slab);

  if (woodFloorHex) {
    const topShape = makeRoundedSquareShape(size - 0.14, 0.48);
    const topGeo = new THREE.ShapeGeometry(topShape, 16);
    normalizePlanarUV(topGeo, -half + 0.07, size - 0.14, -half + 0.07, size - 0.14);
    const topMat = clayMat(0xffffff, {
      map: getWoodPlankTex(woodFloorHex, woodLineHex || '#d4b795'),
      roughness: 0.72,
    });
    const topMesh = new THREE.Mesh(topGeo, topMat);
    topMesh.rotation.x = -Math.PI / 2;
    topMesh.position.y = 0.002;
    topMesh.receiveShadow = true;
    root.add(topMesh);
  }

  if (!outdoor) {
    const wallT = 0.26;
    const wallBevel = 0.06;
    const wallShape = makeCurvedWallShape(size, wallHeight, 0.82);
    const wallExt = {
      depth: wallT,
      bevelEnabled: true,
      bevelThickness: wallBevel,
      bevelSize: wallBevel,
      bevelSegments: 5,
      curveSegments: 20,
    };

    // Both rear edges meet on world X = Z, including the bevel rings.
    // Overlapping horizontal faces here used to fight for the same depth.
    const wallOrigin = -half + 0.04;
    const makeWall = (left) => {
      const geo = new THREE.ExtrudeGeometry(wallShape, wallExt);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        if (pos.getX(i) > -half + wallBevel) continue;
        const z = pos.getZ(i);
        pos.setX(i, wallOrigin + (left ? wallT - z : z));
      }
      geo.computeVertexNormals();
      return geo;
    };

    const leftWallGeo = makeWall(true);
    normalizePlanarUV(leftWallGeo, -half - wallBevel, size + wallBevel * 2, 0, wallHeight + wallBevel);
    const leftTex =
      leftWallMap ||
      getWallAOMap({
        baseHex: toCssHex(leftWallColor),
        cornerHex,
        floorHex: cornerHex,
        cornerSide: 'left',
        warmSpots: leftWarmSpots,
      });
    const leftWall = makeMesh(leftWallGeo, clayMat(0xffffff, { map: leftTex, roughness: 0.8 }), {
      pos: [wallOrigin + wallT, -0.02, 0],
      rot: [0, -Math.PI / 2, 0],
    });

    const rightWallGeo = makeWall(false);
    normalizePlanarUV(rightWallGeo, -half - wallBevel, size + wallBevel * 2, 0, wallHeight + wallBevel);
    const rightTex =
      rightWallMap ||
      getWallAOMap({
        baseHex: toCssHex(rightWallColor),
        cornerHex,
        floorHex: cornerHex,
        cornerSide: 'left',
        warmSpots: rightWarmSpots,
      });
    const rightWall = makeMesh(rightWallGeo, clayMat(0xffffff, { map: rightTex, roughness: 0.8 }), {
      pos: [0, -0.02, wallOrigin],
      rot: [0, 0, 0],
    });

    // Softly shaded vertical corner seam column to fuse the L-joint seamlessly
    const seamCol = seamColor ? toCssHex(seamColor) : mixCssHex(toCssHex(leftWallColor), cornerHex, 0.44);
    const cornerFillet = makeMesh(
      new THREE.CylinderGeometry(0.15, 0.15, wallHeight + 0.02, 18),
      clayMat(seamCol, { roughness: 0.8 }),
      { pos: [-half + wallT + 0.03, wallHeight / 2 - 0.01, -half + wallT + 0.03] }
    );
    root.add(leftWall, rightWall, cornerFillet);

    // Subtle soft corner AO reinforcement along floor-wall joints
    const aoMat = new THREE.MeshBasicMaterial({
      map: getCornerAOTex(),
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const aoFloorLeft = new THREE.Mesh(new THREE.PlaneGeometry(size - 0.65, 0.34), aoMat);
    aoFloorLeft.rotation.order = 'YXZ';
    aoFloorLeft.rotation.set(-Math.PI / 2, Math.PI / 2, 0);
    aoFloorLeft.position.set(-half + wallT + 0.24, 0.004, 0.12);

    const aoFloorRight = new THREE.Mesh(new THREE.PlaneGeometry(size - 0.65, 0.34), aoMat);
    aoFloorRight.rotation.set(-Math.PI / 2, 0, 0);
    aoFloorRight.position.set(0.12, 0.004, -half + wallT + 0.24);
    root.add(aoFloorLeft, aoFloorRight);

    if (trimColor) {
      const tMat = clayMat(trimColor, { roughness: 0.65 });
      root.add(
        makeMesh(roundedBox(0.055, 0.11, size - 0.36, 0.024), tMat, {
          pos: [-half + wallT + 0.08, 0.055, 0.08],
          cast: false,
        }),
        makeMesh(roundedBox(size - 0.36, 0.11, 0.055, 0.024), tMat, {
          pos: [0.08, 0.055, -half + wallT + 0.08],
          cast: false,
        })
      );
    }
  }

  scene.add(root);
  return { root };
}

export function buildLayeredRug(pos = [0, 0, 0], radius = 1.25, colors = ['#e6c57a', '#f6e7c3', '#edd299']) {
  const g = new THREE.Group();
  g.position.set(...pos);
  addContactShadow(g, radius * 2.15, radius * 2.15, 0.003, 'circle', 0.55);

  const rimMat = clayMat(colors[0], { roughness: 0.88 });
  const topMat = clayMat(0xffffff, {
    map: getRugTex(colors[0], colors[1], colors[2] || colors[0]),
    roughness: 0.9,
  });
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.01, 0.042, 42), [rimMat, topMat, rimMat]);
  rug.position.y = 0.022;
  rug.receiveShadow = true;
  g.add(rug);
  return g;
}

export function buildPlushChair(pos = [0, 0, 0], rotY = 0, fabricColor = 0xe89ca8, legColor = 0xd9b489) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.y = rotY;
  addContactShadow(g, 0.76, 0.76, 0.004, 'circle', 0.72);

  const fab = clayMat(fabricColor, { roughness: 0.84 });
  const leg = clayMat(legColor, { roughness: 0.54 });

  // Softly domed seat cushion + piped rim look
  g.add(makeMesh(roundedBox(0.48, 0.115, 0.48, 0.055, 4), fab, { pos: [0, 0.34, 0] }));
  // Curved enveloping backrest + plush pillow
  g.add(
    makeMesh(roundedBox(0.49, 0.38, 0.115, 0.055, 4), fab, { pos: [0, 0.55, -0.195] }),
    makeMesh(roundedBox(0.36, 0.24, 0.075, 0.036, 3), clayMat(mixCssHex(fabricColor, '#ffffff', 0.18), { roughness: 0.88 }), {
      pos: [0, 0.51, -0.135],
      rot: [-0.08, 0, 0],
    }),
    makeMesh(roundedBox(0.105, 0.23, 0.42, 0.05, 4), fab, { pos: [-0.215, 0.46, -0.02] }),
    makeMesh(roundedBox(0.105, 0.23, 0.42, 0.05, 4), fab, { pos: [0.215, 0.46, -0.02] })
  );

  // Tapered splayed wooden legs
  const legGeo = new THREE.CylinderGeometry(0.028, 0.018, 0.34, 12);
  for (const [lx, lz, rx, rz] of [
    [-0.16, -0.16, -0.1, 0.1],
    [0.16, -0.16, -0.1, -0.1],
    [-0.16, 0.16, 0.1, 0.1],
    [0.16, 0.16, 0.1, -0.1],
  ]) {
    g.add(makeMesh(legGeo, leg, { pos: [lx, 0.16, lz], rot: [rx, 0, rz] }));
  }
  return g;
}

export function buildStool(pos = [0, 0, 0], topColor = 0xe89ba8, legColor = 0xdcb98f) {
  const g = new THREE.Group();
  g.position.set(...pos);
  addContactShadow(g, 0.54, 0.54, 0.004, 'circle', 0.68);
  const legMat = clayMat(legColor, { roughness: 0.55 });
  const cushionPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.19, 0.0),
    new THREE.Vector2(0.21, 0.032),
    new THREE.Vector2(0.19, 0.068),
    new THREE.Vector2(0.0, 0.072),
  ];
  g.add(makeMesh(new THREE.LatheGeometry(cushionPts, 28), clayMat(topColor, { roughness: 0.76 }), { pos: [0, 0.305, 0] }));
  const legGeo = new THREE.CylinderGeometry(0.025, 0.016, 0.34, 12);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    g.add(
      makeMesh(legGeo, legMat, {
        pos: [Math.cos(a) * 0.11, 0.16, Math.sin(a) * 0.11],
        rot: [Math.sin(a) * 0.14, 0, -Math.cos(a) * 0.14],
      })
    );
  }
  return g;
}

export function buildCurvedTable(
  pos = [0, 0, 0],
  { radius = 0.52, height = 0.56, topColor = 0xf4e3ca, legColor = 0xd6b084, woodTex = true } = {}
) {
  const g = new THREE.Group();
  g.position.set(...pos);
  addContactShadow(g, radius * 2.25, radius * 2.25, 0.004, 'circle', 0.76);

  const mat = woodTex
    ? clayMat(topColor, { map: getWoodPlankTex('#f4e2c7', '#e5cba8'), roughness: 0.56 })
    : clayMat(topColor, { roughness: 0.52 });

  // Softly beveled LatheGeometry tabletop
  const topPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(radius * 0.94, 0),
    new THREE.Vector2(radius, 0.028),
    new THREE.Vector2(radius * 0.96, 0.064),
    new THREE.Vector2(0, 0.064),
  ];
  const topMesh = makeMesh(new THREE.LatheGeometry(topPts, 36), mat, { pos: [0, height - 0.032, 0] });
  g.add(topMesh);

  // Sculpted tulip pedestal via LatheGeometry
  const pedMat = clayMat(legColor, { roughness: 0.48 });
  const pedPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.25, 0),
    new THREE.Vector2(0.24, 0.025),
    new THREE.Vector2(0.085, 0.055),
    new THREE.Vector2(0.048, height * 0.52),
    new THREE.Vector2(0.085, height - 0.03),
    new THREE.Vector2(0, height - 0.03),
  ];
  g.add(makeMesh(new THREE.LatheGeometry(pedPts, 28), pedMat, { pos: [0, 0, 0] }));
  return g;
}

export function buildTableLamp(
  pos = [0, 0.6, 0],
  { shadeColor = 0xf7cf74, baseColor = 0xf5ece4, scale = 1, warmPool = true } = {}
) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.scale.setScalar(scale);

  // Turned gourd base + brass neck + flared Lathe shade
  const basePts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.115, 0),
    new THREE.Vector2(0.12, 0.022),
    new THREE.Vector2(0.082, 0.065),
    new THREE.Vector2(0.1, 0.12),
    new THREE.Vector2(0.055, 0.165),
    new THREE.Vector2(0, 0.168),
  ];
  const shadePts = [
    new THREE.Vector2(0.075, 0.2),
    new THREE.Vector2(0.175, 0),
    new THREE.Vector2(0.162, 0),
    new THREE.Vector2(0.068, 0.185),
  ];
  g.add(
    makeMesh(new THREE.LatheGeometry(basePts, 24), clayMat(baseColor, { roughness: 0.44 }), { pos: [0, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.018, 0.02, 0.12, 12), clayMat(0xdcb46b, { metalness: 0.38, roughness: 0.35 }), {
      pos: [0, 0.2, 0],
    }),
    makeMesh(
      new THREE.LatheGeometry(shadePts, 26),
      clayMat(shadeColor, { emissive: shadeColor, emissiveIntensity: 0.34, roughness: 0.48, side: THREE.DoubleSide }),
      { pos: [0, 0.22, 0] }
    ),
    makeMesh(new THREE.SphereGeometry(0.055, 14, 12), glowMat(0xfff1bf, 2.0), { pos: [0, 0.26, 0], cast: false })
  );

  if (warmPool) {
    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.86),
      new THREE.MeshBasicMaterial({ map: getWallGlowTex('#ffe29c'), transparent: true, opacity: 0.62, depthWrite: false })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.004;
    g.add(pool);
  }
  return g;
}

export function buildPendantLamp(pos = [0, 2.45, 0], { shadeColor = 0xf4c884, glowColor = 0xffe8ba, cordLen = 0.6 } = {}) {
  const g = new THREE.Group();
  g.position.set(...pos);
  const suspension = new THREE.Group();
  suspension.position.set(...pos);
  suspension.position.y += cordLen + 0.18;
  g.position.set(0, -cordLen - 0.18, 0);
  suspension.add(g);
  suspension.userData.animate = t => {
    suspension.rotation.z = 0.115 * Math.sin(2.3 * t + pos[2]) + 0.03 * Math.sin(3.4 * t);
  };
  const bellPts = [
    new THREE.Vector2(0, 0.19),
    new THREE.Vector2(0.045, 0.185),
    new THREE.Vector2(0.11, 0.135),
    new THREE.Vector2(0.205, 0.0),
    new THREE.Vector2(0.185, 0.0),
    new THREE.Vector2(0.095, 0.12),
    new THREE.Vector2(0, 0.165),
  ];
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.012, 0.012, cordLen, 8), clayMat(0x6e626c), { pos: [0, 0.18 + cordLen / 2, 0], cast: false }),
    makeMesh(new THREE.LatheGeometry(bellPts, 28), clayMat(shadeColor, { roughness: 0.42, side: THREE.DoubleSide }), { pos: [0, -0.02, 0] }),
    makeMesh(new THREE.SphereGeometry(0.066, 14, 12), glowMat(glowColor, 1.85), { pos: [0, -0.01, 0], cast: false })
  );
  return suspension;
}

export function buildFramedArt(pos = [0, 1.6, -2.0], rotY = 0, w = 0.65, h = 0.82, frameColor = 0x9c7258, artKind = 'starry_spb') {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.y = rotY;
  // Soft drop shadow on wall
  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(w + 0.14, h + 0.14),
    new THREE.MeshBasicMaterial({ map: getContactShadowTex('rect'), transparent: true, opacity: 0.4, depthWrite: false })
  );
  sh.position.set(0.01, -0.02, 0.005);
  g.add(sh);

  g.add(makeMesh(roundedBox(w, h, 0.055, 0.025), clayMat(frameColor, { roughness: 0.55 }), { pos: [0, 0, 0.03] }));
  const canvasMat = new THREE.MeshStandardMaterial({
    map: getArtTex(artKind),
    roughness: 0.62,
    metalness: 0.02,
  });
  g.add(makeMesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), canvasMat, { pos: [0, 0, 0.062], cast: false }));
  return g;
}

// Each pane has its own phase. Repaint only visible rooms, at a lower rate than the 3D pass.
function animateWindow(group, material, theme, pos) {
  const still = material.map.image;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  material.map = material.emissiveMap = tex;
  const phase = 8 + pos[0] + pos[2];
  let frame = -1;
  group.userData.animate = (time, snow) => {
    const t = time + phase;
    const tick = Math.floor(t * 15);
    if (tick === frame) return;
    frame = tick;
    ctx.drawImage(still, 0, 0, 128, 160);
    if (theme === 'spb_street') {
      // A red tram passes behind the window mullions.
      const x = (t * 69) % 390 - 115;
      ctx.fillStyle = '#b44937';
      ctx.fillRect(x, 123, 108, 32);
      ctx.fillStyle = '#ffdfa1';
      for (let i = 0; i < 7; i++) ctx.fillRect(x + 4 + i * 15, 126, 11, 14);
      ctx.fillRect(x, 144, 108, 2);
    } else if (theme === 'dome_roofs') {
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.28 + i / 6) % 1;
        ctx.fillStyle = 'rgba(209,211,239,' + (0.48 * (1-u)) + ')';
        ctx.beginPath();
        ctx.arc(90 - 52*u + Math.sin(7*u)*4, 76 - 67*u, 3 + 11*u, 0, Math.PI*2);
        ctx.fill();
      }
    }
    if (snow) {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 31; i++) {
        const x = (i * 47 + 9 * t + 6 * Math.sin(i + t * 2)) % 128;
        const y = (i * 61 + t * (31 + i % 5 * 7)) % 160;
        ctx.beginPath();
        ctx.arc(x, y, 1 + (i % 3) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    tex.needsUpdate = true;
  };
}

export function buildRecessedWindow({
  pos = [-2.05, 1.55, 0.3],
  rotY = 0,
  width = 1.4,
  height = 1.45,
  frameColor = 0xf4e7e2,
  vistaTheme = 'spb_street',
  arched = false,
} = {}) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.y = rotY;

  const fMat = clayMat(frameColor, { roughness: 0.58 });
  const vistaMat = new THREE.MeshStandardMaterial({
    map: getWindowVistaTex(vistaTheme),
    emissive: 0xffffff,
    emissiveMap: getWindowVistaTex(vistaTheme),
    emissiveIntensity: 0.42,
    roughness: 0.25,
  });

  animateWindow(g, vistaMat, vistaTheme, pos);
  // Outer thick clay frame + sill ledge
  g.add(makeMesh(roundedBox(0.12, height, width, 0.05), fMat, { pos: [0, 0, 0] }));
  g.add(makeMesh(roundedBox(0.24, 0.075, width + 0.14, 0.03), fMat, { pos: [0.06, -height / 2, 0] }));

  // Vista glass pane
  g.add(makeMesh(new THREE.BoxGeometry(0.03, height - 0.18, width - 0.18), vistaMat, { pos: [0.052, 0, 0], cast: false }));

  if (arched) {
    g.add(
      makeMesh(new THREE.CylinderGeometry(width / 2, width / 2, 0.12, 26), fMat, {
        pos: [0, height / 2, 0],
        rot: [0, 0, Math.PI / 2],
      }),
      makeMesh(new THREE.CylinderGeometry((width - 0.18) / 2, (width - 0.18) / 2, 0.03, 24), vistaMat, {
        pos: [0.052, height / 2, 0],
        rot: [0, 0, Math.PI / 2],
        cast: false,
      })
    );
  }

  // Mullions
  g.add(
    makeMesh(roundedBox(0.05, height - 0.12, 0.04, 0.015), fMat, { pos: [0.06, 0, 0], cast: false }),
    makeMesh(roundedBox(0.05, 0.04, width - 0.12, 0.015), fMat, { pos: [0.06, 0.12, 0], cast: false })
  );

  // Cute tiny succulent on windowsill!
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.065, 0.048, 0.09, 12), clayMat(0xe59c84), { pos: [0.1, -height / 2 + 0.08, width * 0.25] }),
    makeMesh(new THREE.SphereGeometry(0.058, 10, 10), clayMat(0x699b72), { pos: [0.1, -height / 2 + 0.14, width * 0.25], scale: [1, 1.3, 1] })
  );

  return g;
}

export function buildSculptedPlant(pos = [0, 0, 0], { potColor = 0xe8a492, leafColor = 0x5c9466, scale = 1 } = {}) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.scale.setScalar(scale);
  addContactShadow(g, 0.64, 0.64, 0.004, 'circle', 0.68);

  const pMat = clayMat(potColor, { roughness: 0.66 });
  // Fluted pot body via LatheGeometry + subtle vertical clay splines
  const potPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.135, 0),
    new THREE.Vector2(0.165, 0.12),
    new THREE.Vector2(0.195, 0.28),
    new THREE.Vector2(0.21, 0.34),
    new THREE.Vector2(0.185, 0.34),
    new THREE.Vector2(0.168, 0.29),
    new THREE.Vector2(0, 0.29),
  ];
  g.add(
    makeMesh(new THREE.LatheGeometry(potPts, 28), pMat, { pos: [0, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 18), clayMat(0x644a3e), { pos: [0, 0.31, 0], cast: false })
  );
  const fluteGeo = new THREE.CylinderGeometry(0.016, 0.012, 0.28, 8);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(
      makeMesh(fluteGeo, pMat, {
        pos: [Math.cos(a) * 0.172, 0.16, Math.sin(a) * 0.172],
        rot: [Math.sin(a) * 0.14, 0, -Math.cos(a) * 0.14],
        cast: false,
      })
    );
  }

  // Arching TubeGeometry botanical stems + angled leaf blades
  const stemMat = clayMat(mixCssHex(leafColor, '#3f6e49', 0.22), { roughness: 0.6 });
  const leafMat = clayMat(leafColor, { roughness: 0.56 });
  const leafLightMat = clayMat(mixCssHex(leafColor, '#a7d68d', 0.28), { roughness: 0.54 });
  const bladeGeo = new THREE.CapsuleGeometry(0.044, 0.22, 5, 10);

  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + (i % 2) * 0.14;
    const h = 0.44 + (i % 3) * 0.13;
    const reach = 0.16 + (i % 3) * 0.07;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.03, 0.31, Math.sin(a) * 0.03),
      new THREE.Vector3(Math.cos(a) * (reach * 0.55), 0.31 + h * 0.68, Math.sin(a) * (reach * 0.55)),
      new THREE.Vector3(Math.cos(a) * reach, 0.31 + h, Math.sin(a) * reach),
    ]);
    g.add(makeMesh(new THREE.TubeGeometry(curve, 12, 0.013, 6, false), stemMat, { cast: true }));
    const tip = curve.getPoint(0.86);
    g.add(
      makeMesh(bladeGeo, i % 3 === 0 ? leafLightMat : leafMat, {
        pos: [tip.x + Math.cos(a) * 0.04, tip.y + 0.05, tip.z + Math.sin(a) * 0.04],
        rot: [Math.sin(a) * 0.65, -a, -Math.cos(a) * 0.65],
        scale: [1.35, 1.0, 0.26],
      })
    );
  }
  return g;
}

export function buildEspressoMachine(pos = [0, 0.78, -1.5], color = 0xf4e3dc) {
  const g = new THREE.Group();
  g.position.set(...pos);
  const bodyMat = clayMat(color, { roughness: 0.42, metalness: 0.1 });
  const chrome = clayMat(0xdce2eb, { roughness: 0.22, metalness: 0.72 });
  const walnut = clayMat(0x8e5c42, { roughness: 0.55 });

  // Porcelain cup Lathe profile for stack
  const cupPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.03, 0),
    new THREE.Vector2(0.042, 0.072),
    new THREE.Vector2(0.034, 0.072),
    new THREE.Vector2(0.025, 0.012),
    new THREE.Vector2(0, 0.012),
  ];
  const cupGeo = new THREE.LatheGeometry(cupPts, 16);

  g.add(
    makeMesh(roundedBox(0.56, 0.36, 0.36, 0.06, 4), bodyMat, { pos: [0, 0.18, 0] }),
    // Cup warmer rail + dial gauge
    makeMesh(roundedBox(0.52, 0.022, 0.32, 0.01), chrome, { pos: [0, 0.37, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.034, 0.034, 0.02, 16), chrome, { pos: [0, 0.28, 0.185], rot: [Math.PI / 2, 0, 0] }),
    // Stainless drip tray
    makeMesh(roundedBox(0.48, 0.052, 0.17, 0.02), chrome, { pos: [0, 0.026, 0.185] }),
    // Dual group heads + portafilter walnut handles
    makeMesh(new THREE.CylinderGeometry(0.044, 0.044, 0.06, 14), chrome, { pos: [-0.12, 0.21, 0.2] }),
    makeMesh(new THREE.CylinderGeometry(0.014, 0.012, 0.11, 8), walnut, { pos: [-0.12, 0.18, 0.27], rot: [Math.PI / 2 + 0.12, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.044, 0.044, 0.06, 14), chrome, { pos: [0.12, 0.21, 0.2] }),
    makeMesh(new THREE.CylinderGeometry(0.014, 0.012, 0.11, 8), walnut, { pos: [0.12, 0.18, 0.27], rot: [Math.PI / 2 + 0.12, 0, 0] }),
    // Steam wand + stainless milk frothing pitcher
    makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.13, 8), chrome, { pos: [0.22, 0.18, 0.18], rot: [0.2, 0, -0.25] }),
    makeMesh(new THREE.CylinderGeometry(0.038, 0.046, 0.082, 14), chrome, { pos: [0.2, 0.09, 0.21] }),
    // Stacked Latte cups on warmer
    makeMesh(cupGeo, clayMat(0xffffff), { pos: [-0.15, 0.38, -0.02] }),
    makeMesh(cupGeo, clayMat(0xf5c8b8), { pos: [-0.03, 0.38, -0.02] }),
    makeMesh(cupGeo, clayMat(0xffffff), { pos: [-0.09, 0.45, -0.02] })
  );
  return g;
}

export function buildBookCluster(pos = [0, 0, 0], count = 6, palette = [0xd4766b, 0x6c8cb8, 0xe2b363, 0x6b9e7a, 0xa882ba]) {
  const g = new THREE.Group();
  g.position.set(...pos);
  for (let i = 0; i < count; i++) {
    const h = 0.22 + (i % 3) * 0.035;
    g.add(
      makeMesh(roundedBox(0.055, h, 0.18, 0.012), clayMat(palette[i % palette.length], { roughness: 0.65 }), {
        pos: [i * 0.062, h / 2, 0],
        rot: i === count - 1 ? [0, 0, 0.16] : [0, 0, 0],
      })
    );
  }
  return g;
}

export function buildPlatedFood(pos = [0, 0.6, 0], kind = 'latte', radius = 0.14) {
  const g = new THREE.Group();
  g.position.set(...pos);
  const ceramic = clayMat(0xfffaf4, { roughness: 0.34 });
  const topMat = new THREE.MeshStandardMaterial({
    map: getFoodTex(kind),
    roughness: 0.35,
  });

  if (kind === 'pizza') {
    g.add(
      makeMesh(new THREE.CylinderGeometry(radius + 0.04, radius + 0.03, 0.022, 24), clayMat(0xcfa57b), { pos: [0, 0.011, 0] }),
      makeMesh(new THREE.CylinderGeometry(radius, radius, 0.018, 24), topMat, { pos: [0, 0.025, 0], cast: false })
    );
  } else if (kind === 'buns') {
    const saucerPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.72, 0),
      new THREE.Vector2(radius * 1.15, 0.026),
      new THREE.Vector2(radius * 1.05, 0.032),
      new THREE.Vector2(radius * 0.65, 0.012),
      new THREE.Vector2(0, 0.012),
    ];
    g.add(
      makeMesh(new THREE.LatheGeometry(saucerPts, 24), ceramic, { pos: [0, 0, 0] }),
      makeMesh(new THREE.CylinderGeometry(radius * 0.78, radius * 0.72, 0.045, 22), topMat, { pos: [0, 0.035, 0] })
    );
  } else if (kind === 'latte' || kind === 'coffee' || kind === 'tea' || kind === 'wine') {
    const saucerPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.72, 0),
      new THREE.Vector2(radius * 1.24, 0.026),
      new THREE.Vector2(radius * 1.16, 0.032),
      new THREE.Vector2(radius * 0.68, 0.012),
      new THREE.Vector2(0, 0.012),
    ];
    const cupPts = [
      new THREE.Vector2(0, 0.012),
      new THREE.Vector2(radius * 0.56, 0.012),
      new THREE.Vector2(radius * 0.78, 0.048),
      new THREE.Vector2(radius * 0.88, 0.1),
      new THREE.Vector2(radius * 0.79, 0.1),
      new THREE.Vector2(radius * 0.66, 0.03),
      new THREE.Vector2(0, 0.03),
    ];
    g.add(
      makeMesh(new THREE.LatheGeometry(saucerPts, 26), ceramic, { pos: [0, 0, 0] }),
      makeMesh(new THREE.LatheGeometry(cupPts, 26), ceramic, { pos: [0, 0, 0] }),
      makeMesh(new THREE.TorusGeometry(radius * 0.28, 0.012, 8, 16), ceramic, { pos: [radius * 0.88, 0.062, 0], cast: false }),
      makeMesh(new THREE.CircleGeometry(radius * 0.78, 22), topMat, { pos: [0, 0.095, 0], rot: [-Math.PI / 2, 0, 0], cast: false })
    );
  } else {
    const bowlPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.58, 0),
      new THREE.Vector2(radius * 0.94, 0.045),
      new THREE.Vector2(radius * 1.02, 0.092),
      new THREE.Vector2(radius * 0.92, 0.092),
      new THREE.Vector2(radius * 0.52, 0.018),
      new THREE.Vector2(0, 0.018),
    ];
    g.add(
      makeMesh(new THREE.LatheGeometry(bowlPts, 24), ceramic, { pos: [0, 0, 0] }),
      makeMesh(new THREE.CircleGeometry(radius * 0.9, 22), topMat, { pos: [0, 0.088, 0], rot: [-Math.PI / 2, 0, 0], cast: false })
    );
  }
  return g;
}

// ---------------------------------------------------------------------------
// Redesigned Spline Vinyl-Toy Characters (Anton & Dima + NPCs)
// ---------------------------------------------------------------------------
export function buildStylizedCharacter({
  sweaterColor = 0xe38466,
  collarColor = 0xf7efe8,
  pantsColor = 0x454a5e,
  shoeColor = 0xf5f0ea,
  hairColor = 0x2b232a,
  beardColor = null,
  skinColor = 0xf5cfb8,
  scarfColor = null,
  beanieColor = null,
  apronColor = null,
  glasses = false,
  hairStyle = 'wavy', // 'wavy' | 'parted'
  pose = 'seated', // 'seated' | 'standing' | 'skating'
  cupColor = null,
} = {}) {
  const root = new THREE.Group();
  const swMat = clayMat(sweaterColor, { roughness: 0.78 });
  const ptMat = clayMat(pantsColor, { roughness: 0.78 });
  const shMat = clayMat(shoeColor, { roughness: 0.52 });
  const skMat = clayMat(skinColor, { roughness: 0.56 });
  const hrMat = clayMat(hairColor, { roughness: 0.7 });

  addContactShadow(root, 0.54, 0.54, 0.005, 'circle', 0.5);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const hipY = pose === 'seated' ? 0.34 : 0.4;

  // Oversized vinyl-toy sweater torso via LatheGeometry (soft pear bell silhouette)
  const torsoPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.165, 0),
    new THREE.Vector2(0.172, 0.06),
    new THREE.Vector2(0.155, 0.16),
    new THREE.Vector2(0.125, 0.25),
    new THREE.Vector2(0.082, 0.295),
    new THREE.Vector2(0, 0.3),
  ];
  bodyGroup.add(
    makeMesh(new THREE.LatheGeometry(torsoPts, 24), swMat, { pos: [0, hipY, 0], scale: [1.05, 1, 0.9] }),
    makeMesh(new THREE.TorusGeometry(0.086, 0.032, 12, 20), clayMat(collarColor, { roughness: 0.8 }), {
      pos: [0, hipY + 0.295, 0],
      rot: [Math.PI / 2, 0, 0],
    })
  );

  if (apronColor) {
    bodyGroup.add(
      makeMesh(roundedBox(0.24, 0.28, 0.045, 0.022), clayMat(apronColor, { roughness: 0.82 }), {
        pos: [0, hipY + 0.11, 0.142],
      })
    );
  }

  // Softly rounded legs + chunky matte sneakers
  const thighGeo = new THREE.CapsuleGeometry(0.056, 0.15, 6, 14);
  const shinGeo = new THREE.CapsuleGeometry(0.05, 0.16, 6, 14);
  const shoeGeo = roundedBox(0.095, 0.062, 0.145, 0.03);

  const legs = [];
  if (pose === 'seated') {
    for (const sx of [-0.075, 0.075]) {
      bodyGroup.add(
        makeMesh(thighGeo, ptMat, { pos: [sx, 0.33, 0.11], rot: [Math.PI / 2 - 0.08, 0, 0] }),
        makeMesh(shinGeo, ptMat, { pos: [sx, 0.17, 0.22] }),
        makeMesh(shoeGeo, shMat, { pos: [sx, 0.045, 0.25] })
      );
    }
  } else {
    const standLegGeo = new THREE.CapsuleGeometry(0.056, 0.24, 6, 14);
    for (const sx of [-0.075, 0.075]) {
      const leg = new THREE.Group();
      leg.position.set(sx, 0.38, 0);
      legs.push(leg);
      bodyGroup.add(leg);
      leg.add(
        makeMesh(standLegGeo, ptMat, { pos: [0, -0.16, 0] }),
        makeMesh(shoeGeo, shMat, { pos: [0, -0.335, 0.03] })
      );
      if (pose === 'skating') {
        leg.add(
          makeMesh(new THREE.BoxGeometry(0.022, 0.032, 0.18), clayMat(0xe5eef8, { metalness: 0.72, roughness: 0.2 }), {
            pos: [0, -0.364, 0.03],
          })
        );
      }
    }
  }

  // Smooth bent TubeGeometry arms flowing organically out of dropped sweater shoulders
  const handGeo = new THREE.SphereGeometry(0.044, 14, 12);
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.145, hipY + 0.23, 0.01);
  const leftCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.01, 0, 0),
    new THREE.Vector3(-0.045, -0.09, 0.035),
    new THREE.Vector3(-0.02, -0.17, 0.11),
  ]);
  leftArm.add(
    makeMesh(new THREE.TubeGeometry(leftCurve, 14, 0.044, 10, false), swMat),
    makeMesh(handGeo, skMat, { pos: [-0.02, -0.175, 0.12] })
  );

  const rightArmGroup = new THREE.Group();
  rightArmGroup.position.set(0.145, hipY + 0.23, 0.01);
  const rightCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.01, 0, 0),
    new THREE.Vector3(0.048, -0.085, 0.05),
    new THREE.Vector3(0.02, -0.155, 0.145),
  ]);
  rightArmGroup.add(
    makeMesh(new THREE.TubeGeometry(rightCurve, 14, 0.044, 10, false), swMat),
    makeMesh(handGeo, skMat, { pos: [0.02, -0.16, 0.155] })
  );

  const cup = cupColor ? makeMesh(
    new THREE.CylinderGeometry(0.055, 0.042, 0.098, 16),
    clayMat(cupColor, { roughness: 0.34 }), { pos: [0.02, -0.196, 0.199] }
  ) : null;
  if (cup) rightArmGroup.add(cup);
  bodyGroup.add(leftArm, rightArmGroup);

  if (scarfColor) {
    const scMat = clayMat(scarfColor, { roughness: 0.86 });
    bodyGroup.add(
      makeMesh(new THREE.TorusGeometry(0.115, 0.046, 12, 22), scMat, { pos: [0, hipY + 0.32, 0], rot: [Math.PI / 2, 0, 0] }),
      makeMesh(roundedBox(0.075, 0.18, 0.04, 0.02), scMat, { pos: [0.05, hipY + 0.21, 0.13], rot: [0, 0, -0.16] })
    );
  }

  // Smooth oversized designer vinyl-toy head mapped cleanly with painted equirectangular face
  const headGroup = new THREE.Group();
  headGroup.position.set(0, hipY + 0.455, 0);
  bodyGroup.add(headGroup);

  const faceMat = new THREE.MeshStandardMaterial({
    map: getFaceTex({ skinHex: toCssHex(skinColor), blushHex: '#eb9aa0' }),
    roughness: 0.56,
    metalness: 0.02,
  });
  headGroup.add(makeMesh(new THREE.SphereGeometry(0.168, 28, 22), faceMat, { pos: [0, 0, 0], scale: [1.0, 1.02, 0.96] }));

  if (beardColor != null) {
    // Wrap the jaw, dipping below the smile and tapering into the sideburns.
    const beard = new THREE.PlaneGeometry(1, 1, 64, 16);
    const { position, uv } = beard.attributes;
    for (let i = 0; i < position.count; i++) {
      const a = (uv.getX(i) - 0.25) * Math.PI * 2;
      const front = Math.cos(a);
      const t = 1 - uv.getY(i);
      const edge = 0.14 + 0.23 * front ** 2 + 1.12 * Math.max(0, -front) ** 2;
      const angle = edge + (Math.PI / 2 - edge) * t;
      const thickness = THREE.MathUtils.smoothstep(t, 0, 0.13);
      const r = (0.164 + 0.015 * thickness) * Math.cos(angle);
      position.setXYZ(i, r * Math.sin(a), -(0.167 + 0.018 * thickness) * Math.sin(angle),
        r * front * 0.96 + 0.016 * t);
    }
    beard.computeVertexNormals();
    headGroup.add(makeMesh(beard, clayMat(beardColor, { roughness: 0.86 })));
  }

  // Ears + tiny clay nose button
  headGroup.add(
    makeMesh(new THREE.SphereGeometry(0.032, 12, 10), skMat, { pos: [-0.16, -0.01, 0], scale: [0.65, 1, 0.8] }),
    makeMesh(new THREE.SphereGeometry(0.032, 12, 10), skMat, { pos: [0.16, -0.01, 0], scale: [0.65, 1, 0.8] }),
    makeMesh(new THREE.SphereGeometry(0.019, 10, 10), skMat, { pos: [0, -0.018, 0.161], scale: [1.1, 0.9, 0.7] })
  );

  if (beanieColor) {
    // Leave a little hair visible below the knitted brim.
    headGroup.add(
      makeMesh(new THREE.SphereGeometry(0.174, 24, 12, 0, Math.PI * 2, 1.12, 0.87), hrMat, {
        pos: [0, 0.012, -0.015], rot: [-0.53, 0, 0],
      })
    );
    const bMat = clayMat(beanieColor, { roughness: 0.88 });
    headGroup.add(
      makeMesh(new THREE.SphereGeometry(0.175, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), bMat, { pos: [0, 0.028, -0.01], rot: [-0.18, 0, 0] }),
      makeMesh(new THREE.TorusGeometry(0.158, 0.034, 12, 24), bMat, { pos: [0, 0.064, -0.01], rot: [Math.PI / 2 - 0.18, 0, 0] }),
      makeMesh(new THREE.SphereGeometry(0.054, 14, 12), bMat, { pos: [0, 0.205, -0.04] })
    );
  } else {
    headGroup.add(
      makeMesh(new THREE.SphereGeometry(0.178, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.63), hrMat, {
        pos: [0, 0.018, -0.022],
        rot: [-0.28, 0, 0],
      })
    );
    if (hairStyle === 'wavy') {
      headGroup.add(
        makeMesh(new THREE.SphereGeometry(0.072, 14, 12), hrMat, { pos: [-0.052, 0.125, 0.095], scale: [1.12, 0.72, 0.85] }),
        makeMesh(new THREE.SphereGeometry(0.074, 14, 12), hrMat, { pos: [0.038, 0.134, 0.09], scale: [1.16, 0.74, 0.85] }),
        makeMesh(new THREE.SphereGeometry(0.056, 12, 10), hrMat, { pos: [0.104, 0.098, 0.065], scale: [0.9, 0.85, 0.85] })
      );
    } else {
      headGroup.add(
        makeMesh(new THREE.SphereGeometry(0.076, 14, 12), hrMat, { pos: [-0.062, 0.12, 0.088], scale: [1.22, 0.65, 0.82] }),
        makeMesh(new THREE.SphereGeometry(0.068, 14, 12), hrMat, { pos: [0.066, 0.12, 0.088], scale: [1.12, 0.65, 0.82] })
      );
    }
  }

  if (glasses) {
    const rimMat = clayMat(0x3a3742, { roughness: 0.28, metalness: 0.52 });
    const ringGeo = new THREE.TorusGeometry(0.032, 0.0045, 8, 22);
    headGroup.add(
      makeMesh(ringGeo, rimMat, { pos: [-0.043, -0.004, 0.163], rot: [0, -0.22, 0], cast: false }),
      makeMesh(ringGeo, rimMat, { pos: [0.043, -0.004, 0.163], rot: [0, 0.22, 0], cast: false }),
      makeMesh(new THREE.BoxGeometry(0.024, 0.005, 0.005), rimMat, { pos: [0, -0.002, 0.167], cast: false })
    );
  }

  return { root, bodyGroup, headGroup, rightArmGroup, leftArm, legs, cup };
}

export function skateStride(person, t) {
  const shift = Math.sin(t * 3.5);
  person.legs.forEach((leg, i) => {
    const side = i ? 1 : -1;
    const push = Math.max(0, side * shift);
    leg.rotation.set(0.42 * push, side * 0.18, side * 0.39 * push);
  });
  person.leftArm.rotation.x = -0.65 + shift * 0.52;
  person.rightArmGroup.rotation.x = -0.65 - shift * 0.52;
  person.headGroup.rotation.z = shift * 0.15;
}

export function buildCouple({
  antonPos = [-0.56, 0, 0.25],
  antonRotY = 1.42,
  dimaPos = [0.56, 0, 0.25],
  dimaRotY = -1.42,
  pose = 'seated',
  outdoor = false,
  cupColor = 0xffffff,
} = {}) {
  const group = new THREE.Group();

  const anton = buildStylizedCharacter({
    sweaterColor: 0xe38a6d,
    collarColor: 0xf8efe8,
    pantsColor: 0x454a5c,
    hairColor: 0x2a2228,
    hairStyle: 'wavy',
    scarfColor: outdoor ? 0xf2cf8a : null,
    beanieColor: outdoor ? 0xd97d64 : null,
    glasses: false,
    pose,
    cupColor,
  });
  anton.root.position.set(...antonPos);
  anton.root.rotation.y = antonRotY;

  const dima = buildStylizedCharacter({
    sweaterColor: 0x7688c2,
    collarColor: 0xf5f5fa,
    pantsColor: 0x3f4456,
    hairColor: 0xefd292,
    beardColor: 0xc45b25,
    hairStyle: 'parted',
    scarfColor: outdoor ? 0xcad8f4 : null,
    beanieColor: outdoor ? 0x6779b5 : null,
    glasses: true,
    pose,
    cupColor,
  });
  dima.root.position.set(...dimaPos);
  dima.root.rotation.y = dimaRotY;

  group.add(anton.root, dima.root);

  const midX = (antonPos[0] + dimaPos[0]) * 0.5;
  const midZ = (antonPos[2] + dimaPos[2]) * 0.5;

  // Offset the conversation in each venue so adjacent cards never move in unison.
  const offset = (midX * 17 + midZ * 29 + 12) % 10;
  function converse(person, time, side) {
    const phase = time % 10;
    const beat = (center, width) => 1 - THREE.MathUtils.smoothstep(Math.abs(phase - center), 0, width);
    const talk = beat(1.1, 1.1) + 0.8 * beat(2.65, 0.85);
    const listen = beat(6.5, 1.35);
    const sip = person.cup ? beat(4.32, 1.05) : 0;
    const glance = beat(8.75, 1.12);
    const { headGroup, leftArm, rightArmGroup, cup } = person;
    headGroup.rotation.set(
      0.1 * sip + listen * (0.09 + 0.16 * Math.sin(time * 7)) - 0.13 * talk,
      side * (0.48 * glance + 0.13 * Math.sin(time * 2.6)) + 0.18 * sip,
      side * (0.13 * listen - 0.1 * talk)
    );
    leftArm.rotation.set(-0.46 - 1.1 * talk, -0.44 * talk, -0.18 * talk);
    // Raise from the shoulder, turn inward and keep the cup level until the sip.
    const lift = 1.06 + 0.40 * sip + 0.13 * listen;
    rightArmGroup.rotation.set(-lift, -0.54 * sip, 0, 'YXZ');
    if (cup) cup.rotation.x = lift - 0.36 * sip;
  }

  function update(t) {
    if (pose === 'skating') {
      skateStride(anton, t);
      skateStride(dima, t + 0.55);
      return;
    }
    converse(anton, t + offset, 1);
    converse(dima, t + offset + 5, -1);
  }

  return { group, anton, dima, midPos: new THREE.Vector3(midX, 1.18, midZ), update };
}

export function buildFairyLights(points, color = 0xffdc96) {
  const group = new THREE.Group();
  const bulbs = [];
  const cordMat = clayMat(0x524b56, { roughness: 0.78 });

  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.012, 6, false), cordMat));

  const count = 9;
  const bulbGeo = new THREE.SphereGeometry(0.044, 10, 10);
  for (let i = 1; i < count; i++) {
    const pt = curve.getPoint(i / count);
    const mat = glowMat(color, 1.5);
    const b = makeMesh(bulbGeo, mat, { pos: [pt.x, pt.y - 0.032, pt.z], cast: false, receive: false });
    group.add(b);
    bulbs.push({ mat, phase: i * 0.85 });
  }

  function update(t) {
    for (const b of bulbs) {
      b.mat.emissiveIntensity = 1.15 + Math.sin(t * 2.5 + b.phase) * 0.42;
    }
  }
  return { group, update };
}

let cachedSoftDot = null;
function getSoftDotTexture() {
  if (cachedSoftDot) return cachedSoftDot;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.72)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  cachedSoftDot = new THREE.CanvasTexture(c);
  return cachedSoftDot;
}

export function buildSnowSystem({
  count = 95,
  xRange = [-3.6, 3.6],
  yRange = [0.05, 4.2],
  zRange = [-3.6, 3.6],
  outsideRoomOnly = false,
  roomHalf = 2.38,
} = {}) {
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const phases = new Float32Array(count);

  const pickOutside = (i) => {
    const zone = i % 3;
    if (zone === 0) {
      return [
        -roomHalf - 0.2 - Math.random() * 1.4,
        yRange[0] + Math.random() * (yRange[1] - yRange[0]),
        zRange[0] + Math.random() * (zRange[1] - zRange[0]),
      ];
    } else if (zone === 1) {
      return [
        xRange[0] + Math.random() * (xRange[1] - xRange[0]),
        yRange[0] + Math.random() * (yRange[1] - yRange[0]),
        -roomHalf - 0.2 - Math.random() * 1.4,
      ];
    }
    const edgeX = Math.random() < 0.5 ? 2.55 + Math.random() * 1.1 : xRange[0] + Math.random() * (xRange[1] - xRange[0]);
    const edgeZ = edgeX > 2.5 ? zRange[0] + Math.random() * (zRange[1] - zRange[0]) : 2.55 + Math.random() * 1.1;
    return [edgeX, yRange[0] + Math.random() * (yRange[1] - yRange[0]), edgeZ];
  };

  for (let i = 0; i < count; i++) {
    const [px, py, pz] = outsideRoomOnly
      ? pickOutside(i)
      : [
          xRange[0] + Math.random() * (xRange[1] - xRange[0]),
          yRange[0] + Math.random() * (yRange[1] - yRange[0]),
          zRange[0] + Math.random() * (zRange[1] - zRange[0]),
        ];
    positions[i * 3] = px;
    positions[i * 3 + 1] = py;
    positions[i * 3 + 2] = pz;
    speeds[i] = 0.4 + Math.random() * 0.45;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 2.8,
      sizeAttenuation: false,
      map: getSoftDotTexture(),
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
  );

  function update(t, dt) {
    if (!points.visible) return;
    const posAttr = geo.attributes.position;
    const arr = posAttr.array;
    const safeDt = Math.min(dt, 0.08);
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx + 1] -= speeds[i] * safeDt;
      arr[idx] += Math.sin(t * 1.4 + phases[i]) * 0.15 * safeDt;
      if (arr[idx + 1] < yRange[0]) arr[idx + 1] = yRange[1];
    }
    posAttr.needsUpdate = true;
  }

  return { group: points, update };
}

export function buildSteamSystem(origin = [0, 0.72, 0], count = 6) {
  const group = new THREE.Group();
  group.position.set(...origin);
  const puffs = [];
  for (let i = 0; i < count; i++) {
    const mat = new THREE.SpriteMaterial({
      map: getSoftDotTexture(), color: 0xfff4e4, depthWrite: false, transparent: true,
    });
    const m = new THREE.Sprite(mat);
    group.add(m);
    puffs.push({ mesh: m, mat, offset: i / count, wobble: i * 1.7 });
  }

  function update(t) {
    for (const p of puffs) {
      const cycle = (t * 0.45 + p.offset) % 1;
      p.mesh.position.set(
        Math.sin(t * 2.1 + p.wobble) * 0.055,
        cycle * 0.78,
        Math.cos(t * 1.8 + p.wobble) * 0.045
      );
      p.mesh.scale.set(0.1 + cycle * 0.26, 0.18 + cycle * 0.32, 1);
      p.mat.opacity = Math.sin(cycle * Math.PI) * 0.37;
    }
  }
  return { group, update };
}

export function buildVinylTurntable(pos = [0, 0.75, 0]) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.add(makeMesh(roundedBox(0.46, 0.07, 0.36, 0.025), clayMat(0xdcb084), { pos: [0, 0, 0] }));
  const disc = new THREE.Group();
  disc.position.set(-0.04, 0.045, 0);
  disc.add(
    makeMesh(new THREE.CylinderGeometry(0.14, 0.14, 0.015, 24), clayMat(0x32343e, { roughness: 0.32 }), { cast: false }),
    makeMesh(new THREE.CylinderGeometry(0.045, 0.045, 0.018, 16), clayMat(0xe57a64), { cast: false })
  );
  disc.add(makeMesh(new THREE.CircleGeometry(0.12, 20, 0, 0.42),
    clayMat(0x686378), { pos: [0, 0.008, 0], rot: [-Math.PI / 2, 0, 0], cast: false }));
  g.add(disc);
  g.add(makeMesh(new THREE.BoxGeometry(0.14, 0.015, 0.018), clayMat(0xd8dde8, { metalness: 0.55 }), { pos: [0.15, 0.05, -0.06], rot: [0, 0.45, 0] }));
  return { group: g, disc };
}

export function buildHeartBurst(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const particles = [];
  const geo = new THREE.OctahedronGeometry(0.072, 0);
  const colors = [0xff7eb3, 0xff9d76, 0x9b8cff, 0xffd166];

  function trigger(origin) {
    for (let i = 0; i < 9; i++) {
      const mat = glowMat(colors[i % colors.length], 1.2, { transparent: true, opacity: 0.95 });
      const mesh = new THREE.Mesh(geo, mat);
      const angle = (i / 9) * Math.PI * 2 + Math.random() * 0.4;
      mesh.position.copy(origin);
      group.add(mesh);
      particles.push({
        mesh,
        mat,
        vx: Math.cos(angle) * (0.32 + Math.random() * 0.32),
        vy: 0.85 + Math.random() * 0.65,
        vz: Math.sin(angle) * (0.32 + Math.random() * 0.32),
        age: 0,
        life: 1.15 + Math.random() * 0.35,
      });
    }
  }

  function update(dt) {
    const safeDt = Math.min(dt, 0.08);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += safeDt;
      const prog = p.age / p.life;
      if (prog >= 1) {
        group.remove(p.mesh);
        p.mat.dispose();
        particles.splice(i, 1);
        continue;
      }
      p.mesh.position.x += p.vx * safeDt;
      p.mesh.position.y += p.vy * safeDt;
      p.mesh.position.z += p.vz * safeDt;
      p.mesh.rotation.y += safeDt * 3.2;
      p.mesh.rotation.x += safeDt * 2.1;
      p.mesh.scale.setScalar(1 - prog * 0.65);
      p.mat.opacity = 1 - prog;
    }
  }

  return { trigger, update };
}

export function makeDetailGroup(scene) {
  const detailGroup = new THREE.Group();
  detailGroup.scale.setScalar(0.001);
  detailGroup.visible = false;
  scene.add(detailGroup);

  let current = 0;
  let target = 0;

  function setTarget(val) {
    target = val;
  }

  function update(dt) {
    const diff = target - current;
    if (Math.abs(diff) > 0.002) {
      current += diff * Math.min(1, dt * 8.5);
    } else {
      current = target;
    }
    if (current <= 0.01) {
      detailGroup.visible = false;
      detailGroup.scale.setScalar(0.001);
    } else {
      detailGroup.visible = true;
      detailGroup.scale.setScalar(current);
    }
  }

  return { detailGroup, setTarget, update };
}

const ISO_POLAR = Math.acos(1 / Math.sqrt(3));

export function buildPortholeWindow({
  pos = [0, 1.56, -1.96],
  rotY = 0,
  radius = 0.54,
  frameColor = 0x3b2c2a,
  vistaTheme = 'dome_roofs',
} = {}) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.y = rotY;
  const fMat = clayMat(frameColor, { roughness: 0.55 });
  const vistaMat = new THREE.MeshStandardMaterial({
    map: getWindowVistaTex(vistaTheme),
    emissive: 0xffffff,
    emissiveMap: getWindowVistaTex(vistaTheme),
    emissiveIntensity: 0.55,
    roughness: 0.25,
  });
  animateWindow(g, vistaMat, vistaTheme, pos);
  g.add(
    makeMesh(new THREE.TorusGeometry(radius, 0.068, 16, 36), fMat, { pos: [0, 0, 0.04] }),
    makeMesh(new THREE.CylinderGeometry(radius - 0.04, radius - 0.04, 0.08, 32, 1, true), fMat, {
      pos: [0, 0, 0.02],
      rot: [Math.PI / 2, 0, 0],
    }),
    makeMesh(new THREE.CircleGeometry(radius - 0.045, 32), vistaMat, { pos: [0, 0, 0.026], cast: false })
  );
  return g;
}

export function buildWallSconce(pos = [0, 1.56, -1.95], rotY = 0) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.y = rotY;
  const brass = clayMat(0xdab26d, { metalness: 0.45, roughness: 0.35 });
  const shadeMat = clayMat(0xffe6bd, { emissive: 0xffcf7d, emissiveIntensity: 0.92, roughness: 0.42, side: THREE.DoubleSide });
  addWallGlow(g, [0, 0.04, 0.008], 0, 1.15, '#ffcf86', 0.8);
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 16), brass, { pos: [0, -0.02, 0.014], rot: [Math.PI / 2, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.015, 0.015, 0.09, 10), brass, { pos: [0, -0.02, 0.055], rot: [Math.PI / 2, 0, 0] }),
    makeMesh(roundedBox(0.24, 0.022, 0.022, 0.01), brass, { pos: [0, -0.02, 0.095] }),
    makeMesh(new THREE.CylinderGeometry(0.042, 0.075, 0.125, 18), shadeMat, { pos: [-0.11, 0.06, 0.095] }),
    makeMesh(new THREE.CylinderGeometry(0.042, 0.075, 0.125, 18), shadeMat, { pos: [0.11, 0.06, 0.095] })
  );
  return g;
}

export function buildArtDecoChandelier(pos = [0, 2.45, 0], cordLen = 0.45) {
  const g = new THREE.Group();
  g.position.set(...pos);
  const brass = clayMat(0x4c423a, { roughness: 0.4, metalness: 0.35 });
  const lampGlass = glowMat(0xffe6bd, 1.15, { roughness: 0.42 });
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.015, 0.015, cordLen, 8), brass, { pos: [0, 0.2 + cordLen / 2, 0], cast: false }),
    makeMesh(new THREE.CylinderGeometry(0.12, 0.285, 0.03, 8), brass, { pos: [0, 0.22, 0], cast: false }),
    makeMesh(new THREE.TorusGeometry(0.285, 0.014, 8, 8), brass, { pos: [0, 0.205, 0], rot: [Math.PI / 2, 0, Math.PI / 8], cast: false }),
    makeMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.13, 8), lampGlass, { pos: [0, 0.14, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.285, 0.425, 0.024, 8), brass, { pos: [0, 0.072, 0], cast: false }),
    makeMesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 8), lampGlass, { pos: [0, 0.0, 0] }),
    makeMesh(new THREE.TorusGeometry(0.42, 0.015, 8, 8), brass, { pos: [0, 0.07, 0], rot: [Math.PI / 2, 0, Math.PI / 8], cast: false }),
    makeMesh(new THREE.TorusGeometry(0.42, 0.015, 8, 8), brass, { pos: [0, -0.07, 0], rot: [Math.PI / 2, 0, Math.PI / 8], cast: false })
  );
  // 8 dark-brass vertical frame mullions on both octagonal tiers
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const sinA = Math.sin(a);
    const cosA = Math.cos(a);
    g.add(
      makeMesh(new THREE.BoxGeometry(0.018, 0.135, 0.018), brass, {
        pos: [0.282 * sinA, 0.14, 0.282 * cosA],
        rot: [0, a, 0],
        cast: false,
      }),
      makeMesh(new THREE.BoxGeometry(0.02, 0.145, 0.02), brass, {
        pos: [0.422 * sinA, 0.0, 0.422 * cosA],
        rot: [0, a, 0],
        cast: false,
      })
    );
  }
  return g;
}

export function buildMoravianStar(pos = [0, 2.2, 0], radius = 0.16, color = 0xffe4a0) {
  const g = new THREE.Group();
  g.position.set(...pos);
  const mat = glowMat(color, 1.45);
  const geo = new THREE.OctahedronGeometry(radius, 0);
  g.add(
    makeMesh(geo, mat, { scale: [1.55, 0.34, 0.34], cast: false }),
    makeMesh(geo, mat, { scale: [0.34, 1.55, 0.34], cast: false }),
    makeMesh(geo, mat, { scale: [0.34, 0.34, 1.55], cast: false })
  );
  return g;
}

export function buildLinearPendant(pos = [0, 2.35, 0], len = 1.15, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.y = rotY;
  const dark = clayMat(0x28262b, { roughness: 0.42, metalness: 0.35 });
  const wire = clayMat(0x524c50);
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 6), wire, { pos: [-len * 0.36, 0.25, 0], cast: false }),
    makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 6), wire, { pos: [len * 0.36, 0.25, 0], cast: false }),
    makeMesh(roundedBox(len, 0.055, 0.072, 0.018), dark, { pos: [0, 0, 0] }),
    makeMesh(new THREE.BoxGeometry(len - 0.04, 0.016, 0.048), glowMat(0xffe8ba, 1.75), { pos: [0, -0.028, 0], cast: false })
  );
  return g;
}

export const DEFAULT_CAMERAS = {
  overview: { azimuth: Math.PI / 4, polar: ISO_POLAR, radius: 14, halfH: 4.08, zoom: 1.0, target: [0.05, 1.28, 0.05] },
  inside: { azimuth: Math.PI / 4 + 0.06, polar: 1.06, radius: 14, halfH: 4.08, zoom: 1.72, target: [0.04, 0.96, 0.08] },
  table: { azimuth: Math.PI / 4 - 0.12, polar: 1.13, radius: 14, halfH: 4.08, zoom: 2.3, target: [0.16, 0.72, 0.28] },
};
