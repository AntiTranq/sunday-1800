import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  getArtTex,
  getContactShadowTex,
  getCornerAOTex,
  getFoodTex,
  getRugTex,
  getWallGlowTex,
  getWindowVistaTex,
  getWoodPlankTex,
} from './textures.js';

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
    opts.skyColor ?? 0xfff8f2,
    opts.groundColor ?? 0xa593a8,
    opts.hemiIntensity ?? 1.25
  );
  scene.add(hemi);

  const key = new THREE.DirectionalLight(opts.keyColor ?? 0xfff3e4, opts.keyIntensity ?? 1.5);
  key.position.set(6.5, 9.2, 5.8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 24;
  key.shadow.camera.left = -4.2;
  key.shadow.camera.right = 4.2;
  key.shadow.camera.top = 4.2;
  key.shadow.camera.bottom = -4.2;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.015;
  key.shadow.radius = 4.5;
  scene.add(key);

  const rim = new THREE.DirectionalLight(opts.rimColor ?? 0xdfe7ff, opts.rimIntensity ?? 0.55);
  rim.position.set(-5.2, 4.8, -5.2);
  scene.add(rim);

  const warm = new THREE.PointLight(opts.warmColor ?? 0xffc686, opts.warmIntensity ?? 1.9, 10, 1.45);
  warm.position.set(...(opts.warmPos ?? [0.15, 2.05, 0.25]));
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

function makeCurvedWallShape(length, height, outerCurveR = 0.78) {
  // Back edge at x = -length/2 (y = 0..height), front outer edge at x = +length/2 with curved top corner!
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
    floorColor = 0xe9d4d9,
    woodFloorHex = null,
    woodLineHex = null,
    leftWallColor = 0xdfb5bd,
    rightWallColor = 0xd8aab4,
    trimColor = null,
    wallHeight = 3.05,
    size = 4.65,
    outdoor = false,
    pebbleColors = [0xe8a5b5, 0xf3d494, 0x9aaee8],
  } = {}
) {
  const root = new THREE.Group();
  const half = size / 2;

  // Soft diorama shadow floating underneath slab
  addContactShadow(root, size + 1.5, size + 1.5, -0.4, 'rect', 0.52);

  // Pillowy beveled clay floor slab (top sits flush at y = 0.0)
  const slabShape = makeRoundedSquareShape(size, 0.55);
  const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.075,
    bevelSize: 0.075,
    bevelSegments: 5,
    curveSegments: 16,
  });
  const slabMat = clayMat(floorColor, { roughness: outdoor ? 0.65 : 0.72 });
  const slab = makeMesh(slabGeo, slabMat, {
    pos: [0, -0.295, 0],
    rot: [-Math.PI / 2, 0, 0],
    cast: true,
    receive: true,
  });
  root.add(slab);

  if (woodFloorHex) {
    const topShape = makeRoundedSquareShape(size - 0.14, 0.48);
    const topGeo = new THREE.ShapeGeometry(topShape, 14);
    const topMat = clayMat(0xffffff, {
      map: getWoodPlankTex(woodFloorHex, woodLineHex || '#d4b795'),
      roughness: 0.68,
    });
    const topMesh = new THREE.Mesh(topGeo, topMat);
    topMesh.rotation.x = -Math.PI / 2;
    topMesh.position.y = 0.002;
    topMesh.receiveShadow = true;
    root.add(topMesh);
  }

  if (!outdoor) {
    const wallT = 0.2;
    const wallShape = makeCurvedWallShape(size, wallHeight, 0.78);
    const wallExt = {
      depth: wallT,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.055,
      bevelSegments: 4,
      curveSegments: 18,
    };

    // Left-back wall along x = -half + wallT
    const leftWallGeo = new THREE.ExtrudeGeometry(wallShape, wallExt);
    const leftWall = makeMesh(leftWallGeo, clayMat(leftWallColor, { roughness: 0.74 }), {
      pos: [-half + 0.04, 0, 0],
      rot: [0, -Math.PI / 2, 0],
    });
    // Fix facing: rotate +Math.PI/2 around Y so +x (front of shape) becomes -z or +z!
    // Wait: let's position precisely so +x of shape -> +z (front-left edge) and thickness goes into +x!
    leftWall.rotation.set(0, -Math.PI / 2, 0);
    // In shape: x in [-half, +half]. After rotY(-PI/2), shape x -> +z, shape z (0..wallT) -> -x!
    // So placing at x = -half + wallT puts outer face at -half and inner face at -half + wallT!
    leftWall.position.set(-half + wallT + 0.05, -0.02, 0);

    // Right-back wall along z = -half + wallT
    const rightWallGeo = new THREE.ExtrudeGeometry(wallShape, wallExt);
    const rightWall = makeMesh(rightWallGeo, clayMat(rightWallColor, { roughness: 0.74 }), {
      pos: [0, -0.02, -half + 0.05],
      rot: [0, 0, 0],
    });

    // Smooth vertical inner corner pillar to fuse the L-seam cleanly
    const cornerFillet = makeMesh(
      new THREE.CylinderGeometry(0.14, 0.14, wallHeight + 0.02, 16),
      clayMat(leftWallColor, { roughness: 0.74 }),
      { pos: [-half + wallT + 0.04, wallHeight / 2 - 0.01, -half + wallT + 0.04] }
    );
    root.add(leftWall, rightWall, cornerFillet);

    // Soft baked AO gradient strips along the floor-wall joints
    const aoMat = new THREE.MeshBasicMaterial({
      map: getCornerAOTex(),
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const aoFloorLeft = new THREE.Mesh(new THREE.PlaneGeometry(size - 0.65, 0.38), aoMat);
    aoFloorLeft.rotation.order = 'YXZ';
    aoFloorLeft.rotation.set(-Math.PI / 2, Math.PI / 2, 0);
    aoFloorLeft.position.set(-half + wallT + 0.24, 0.004, 0.1);

    const aoFloorRight = new THREE.Mesh(new THREE.PlaneGeometry(size - 0.65, 0.38), aoMat);
    aoFloorRight.rotation.set(-Math.PI / 2, 0, 0);
    aoFloorRight.position.set(0.1, 0.004, -half + wallT + 0.25);
    root.add(aoFloorLeft, aoFloorRight);

    if (trimColor) {
      const tMat = clayMat(trimColor, { roughness: 0.6 });
      root.add(
        makeMesh(roundedBox(0.06, 0.14, size - 0.35, 0.025), tMat, {
          pos: [-half + wallT + 0.08, 0.07, 0.06],
          cast: false,
        }),
        makeMesh(roundedBox(size - 0.35, 0.14, 0.06, 0.025), tMat, {
          pos: [0.06, 0.07, -half + wallT + 0.08],
          cast: false,
        })
      );
    }
  }

  // 3 signature floating pastel pebbles outside front-right edge (straight from Mini Room - Art!)
  const pebbles = [];
  const pebbleCoords = [
    [1.82, -0.34, 2.75],
    [2.32, -0.36, 2.48],
    [2.74, -0.32, 2.1],
  ];
  pebbleCoords.forEach((p, i) => {
    const mesh = makeMesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.08, 22),
      clayMat(pebbleColors[i % pebbleColors.length], { roughness: 0.45 }),
      { pos: p }
    );
    // Soft shadow under pebble
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.45, 0.45),
      new THREE.MeshBasicMaterial({ map: getContactShadowTex('circle'), transparent: true, opacity: 0.45, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(p[0], -0.43, p[2]);
    root.add(mesh, sh);
    pebbles.push({ mesh, baseY: p[1], phase: i * 1.4 });
  });

  scene.add(root);

  function update(t) {
    for (const pb of pebbles) {
      pb.mesh.position.y = pb.baseY + Math.sin(t * 1.7 + pb.phase) * 0.035;
    }
  }

  return { root, update };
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
  addContactShadow(g, 0.72, 0.72, 0.004, 'circle', 0.65);

  const fab = clayMat(fabricColor, { roughness: 0.82 });
  const leg = clayMat(legColor, { roughness: 0.55 });

  // Pillowy seat cushion
  g.add(makeMesh(roundedBox(0.46, 0.11, 0.46, 0.05, 3), fab, { pos: [0, 0.34, 0] }));
  // Curved enveloping backrest + cozy side arms
  g.add(makeMesh(roundedBox(0.48, 0.36, 0.11, 0.05, 3), fab, { pos: [0, 0.54, -0.19] }));
  g.add(makeMesh(roundedBox(0.1, 0.22, 0.4, 0.045, 3), fab, { pos: [-0.21, 0.46, -0.02] }));
  g.add(makeMesh(roundedBox(0.1, 0.22, 0.4, 0.045, 3), fab, { pos: [0.21, 0.46, -0.02] }));

  // Tapered splayed wooden legs
  const legGeo = new THREE.CylinderGeometry(0.028, 0.018, 0.34, 10);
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
  addContactShadow(g, 0.5, 0.5, 0.004, 'circle', 0.6);
  const legMat = clayMat(legColor, { roughness: 0.55 });
  g.add(makeMesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 24), clayMat(topColor, { roughness: 0.72 }), { pos: [0, 0.34, 0] }));
  const legGeo = new THREE.CylinderGeometry(0.024, 0.016, 0.34, 10);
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
  addContactShadow(g, radius * 2.2, radius * 2.2, 0.004, 'circle', 0.7);

  const mat = woodTex
    ? clayMat(topColor, { map: getWoodPlankTex('#f4e2c7', '#e5cba8'), roughness: 0.56 })
    : clayMat(topColor, { roughness: 0.52 });

  g.add(makeMesh(new THREE.CylinderGeometry(radius, radius * 0.96, 0.065, 34), mat, { pos: [0, height, 0] }));
  // Sleek tapered pedestal + wide disc foot
  const pedMat = clayMat(legColor, { roughness: 0.5 });
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.045, 0.06, height, 16), pedMat, { pos: [0, height / 2, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.24, 0.27, 0.036, 24), pedMat, { pos: [0, 0.018, 0] })
  );
  return g;
}

export function buildTableLamp(pos = [0, 0.6, 0], { shadeColor = 0xf7cf74, baseColor = 0xf5ece4, scale = 1 } = {}) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.scale.setScalar(scale);
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 18), clayMat(baseColor, { roughness: 0.45 }), { pos: [0, 0.025, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 10), clayMat(0xdcb46b, { metalness: 0.35 }), { pos: [0, 0.14, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.09, 0.17, 0.17, 22), clayMat(shadeColor, { emissive: shadeColor, emissiveIntensity: 0.28, roughness: 0.5 }), {
      pos: [0, 0.29, 0],
    }),
    makeMesh(new THREE.SphereGeometry(0.055, 12, 10), glowMat(0xfff0be, 1.9), { pos: [0, 0.22, 0], cast: false })
  );
  return g;
}

export function buildPendantLamp(pos = [0, 2.45, 0], { shadeColor = 0xf4c884, glowColor = 0xffe8ba, cordLen = 0.6 } = {}) {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.012, 0.012, cordLen, 8), clayMat(0x7c7078), { pos: [0, cordLen / 2, 0], cast: false }),
    makeMesh(new THREE.SphereGeometry(0.2, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.54), clayMat(shadeColor, { roughness: 0.45, side: THREE.DoubleSide }), {
      pos: [0, 0.04, 0],
    }),
    makeMesh(new THREE.SphereGeometry(0.068, 12, 10), glowMat(glowColor, 1.75), { pos: [0, -0.02, 0], cast: false })
  );
  return g;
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
  addContactShadow(g, 0.58, 0.58, 0.004, 'circle', 0.6);

  const pMat = clayMat(potColor, { roughness: 0.65 });
  g.add(
    makeMesh(new THREE.CylinderGeometry(0.2, 0.14, 0.34, 20), pMat, { pos: [0, 0.17, 0] }),
    makeMesh(new THREE.TorusGeometry(0.195, 0.025, 10, 22), pMat, { pos: [0, 0.34, 0], rot: [Math.PI / 2, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 16), clayMat(0x6e5346), { pos: [0, 0.33, 0], cast: false })
  );

  const lMat = clayMat(leafColor, { roughness: 0.58 });
  const leafGeo = new THREE.CapsuleGeometry(0.045, 0.34, 4, 10);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + (i % 2) * 0.18;
    const tilt = 0.28 + (i % 3) * 0.14;
    const leaf = makeMesh(leafGeo, lMat, {
      pos: [Math.cos(a) * 0.09, 0.48 + (i % 2) * 0.05, Math.sin(a) * 0.09],
      rot: [Math.sin(a) * tilt, -a, -Math.cos(a) * tilt],
      scale: [1.35, 1.0, 0.28],
    });
    g.add(leaf);
  }
  return g;
}

export function buildEspressoMachine(pos = [0, 0.78, -1.5], color = 0xf4e3dc) {
  const g = new THREE.Group();
  g.position.set(...pos);
  const bodyMat = clayMat(color, { roughness: 0.42, metalness: 0.12 });
  const chrome = clayMat(0xdce2eb, { roughness: 0.22, metalness: 0.72 });

  g.add(
    makeMesh(roundedBox(0.54, 0.36, 0.36, 0.06), bodyMat, { pos: [0, 0.18, 0] }),
    makeMesh(roundedBox(0.48, 0.05, 0.16, 0.02), chrome, { pos: [0, 0.03, 0.18] }),
    // Two group heads & portafilters
    makeMesh(new THREE.CylinderGeometry(0.042, 0.042, 0.06, 12), chrome, { pos: [-0.11, 0.22, 0.2] }),
    makeMesh(new THREE.CylinderGeometry(0.042, 0.042, 0.06, 12), chrome, { pos: [0.11, 0.22, 0.2] }),
    // Stacked cups on cup warmer top
    makeMesh(new THREE.CylinderGeometry(0.042, 0.032, 0.075, 12), clayMat(0xffffff), { pos: [-0.14, 0.4, -0.02] }),
    makeMesh(new THREE.CylinderGeometry(0.042, 0.032, 0.075, 12), clayMat(0xf5c8b8), { pos: [-0.02, 0.4, -0.02] }),
    makeMesh(new THREE.CylinderGeometry(0.042, 0.032, 0.075, 12), clayMat(0xffffff), { pos: [-0.08, 0.47, -0.02] })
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
  const ceramic = clayMat(0xfffaf4, { roughness: 0.35 });
  const topMat = new THREE.MeshStandardMaterial({
    map: getFoodTex(kind),
    roughness: 0.35,
  });

  if (kind === 'pizza') {
    g.add(
      makeMesh(new THREE.CylinderGeometry(radius + 0.04, radius + 0.03, 0.022, 24), clayMat(0xcfa57b), { pos: [0, 0.011, 0] }),
      makeMesh(new THREE.CylinderGeometry(radius, radius, 0.018, 24), topMat, { pos: [0, 0.025, 0], cast: false })
    );
  } else {
    g.add(
      makeMesh(new THREE.CylinderGeometry(radius, radius * 0.68, 0.085, 22), ceramic, { pos: [0, 0.042, 0] }),
      makeMesh(new THREE.CircleGeometry(radius * 0.88, 22), topMat, { pos: [0, 0.086, 0], rot: [-Math.PI / 2, 0, 0], cast: false })
    );
  }
  return g;
}

// ---------------------------------------------------------------------------
// Redesigned Spline Designer-Toy Characters (Anton & Dima + NPCs)
// ---------------------------------------------------------------------------
export function buildStylizedCharacter({
  sweaterColor = 0xe38466,
  collarColor = 0xf7efe8,
  pantsColor = 0x454a5e,
  shoeColor = 0xf5f0ea,
  hairColor = 0x2b232a,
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
  const swMat = clayMat(sweaterColor, { roughness: 0.76 });
  const ptMat = clayMat(pantsColor, { roughness: 0.78 });
  const shMat = clayMat(shoeColor, { roughness: 0.55 });
  const skMat = clayMat(skinColor, { roughness: 0.58 });
  const hrMat = clayMat(hairColor, { roughness: 0.68 });
  const eyeMat = clayMat(0x281c19, { roughness: 0.22 });

  addContactShadow(root, 0.52, 0.52, 0.005, 'circle', 0.45);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const hipY = pose === 'seated' ? 0.36 : 0.42;

  // Sculpted capsule torso + cozy collar ring
  bodyGroup.add(
    makeMesh(new THREE.CapsuleGeometry(0.145, 0.16, 8, 16), swMat, { pos: [0, hipY + 0.17, 0], scale: [1.08, 1, 0.88] }),
    makeMesh(new THREE.TorusGeometry(0.088, 0.032, 10, 18), clayMat(collarColor, { roughness: 0.78 }), {
      pos: [0, hipY + 0.33, 0],
      rot: [Math.PI / 2, 0, 0],
    })
  );

  if (apronColor) {
    bodyGroup.add(
      makeMesh(roundedBox(0.24, 0.28, 0.04, 0.02), clayMat(apronColor, { roughness: 0.8 }), {
        pos: [0, hipY + 0.1, 0.12],
      })
    );
  }

  // Smooth Capsule legs + cute rounded shoes
  const thighGeo = new THREE.CapsuleGeometry(0.052, 0.16, 6, 12);
  const shinGeo = new THREE.CapsuleGeometry(0.048, 0.16, 6, 12);
  const shoeGeo = roundedBox(0.09, 0.06, 0.14, 0.03);

  if (pose === 'seated') {
    for (const sx of [-0.075, 0.075]) {
      bodyGroup.add(
        makeMesh(thighGeo, ptMat, { pos: [sx, 0.35, 0.11], rot: [Math.PI / 2 - 0.1, 0, 0] }),
        makeMesh(shinGeo, ptMat, { pos: [sx, 0.18, 0.23] }),
        makeMesh(shoeGeo, shMat, { pos: [sx, 0.05, 0.26] })
      );
    }
  } else {
    const standLegGeo = new THREE.CapsuleGeometry(0.054, 0.25, 6, 12);
    for (const sx of [-0.075, 0.075]) {
      bodyGroup.add(
        makeMesh(standLegGeo, ptMat, { pos: [sx, 0.23, 0] }),
        makeMesh(shoeGeo, shMat, { pos: [sx, 0.05, 0.03] })
      );
      if (pose === 'skating') {
        bodyGroup.add(
          makeMesh(new THREE.BoxGeometry(0.022, 0.032, 0.18), clayMat(0xe5eef8, { metalness: 0.72, roughness: 0.2 }), {
            pos: [sx, 0.016, 0.03],
          })
        );
      }
    }
  }

  // Smooth Capsule arms + little hands
  const armGeo = new THREE.CapsuleGeometry(0.046, 0.17, 6, 12);
  const handGeo = new THREE.SphereGeometry(0.045, 12, 10);
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.18, hipY + 0.26, 0.01);
  leftArm.add(
    makeMesh(armGeo, swMat, { pos: [-0.01, -0.09, 0.04], rot: [-0.35, 0, 0.18] }),
    makeMesh(handGeo, skMat, { pos: [-0.03, -0.19, 0.09] })
  );

  const rightArmGroup = new THREE.Group();
  rightArmGroup.position.set(0.18, hipY + 0.26, 0.01);
  rightArmGroup.add(
    makeMesh(armGeo, swMat, { pos: [0.01, -0.09, 0.05], rot: [-0.55, 0, -0.14] }),
    makeMesh(handGeo, skMat, { pos: [0.02, -0.18, 0.13] })
  );

  if (cupColor) {
    rightArmGroup.add(
      makeMesh(new THREE.CylinderGeometry(0.044, 0.034, 0.085, 14), clayMat(cupColor, { roughness: 0.35 }), {
        pos: [0.02, -0.19, 0.18],
      })
    );
  }
  bodyGroup.add(leftArm, rightArmGroup);

  if (scarfColor) {
    const scMat = clayMat(scarfColor, { roughness: 0.85 });
    bodyGroup.add(
      makeMesh(new THREE.TorusGeometry(0.115, 0.046, 12, 22), scMat, { pos: [0, hipY + 0.35, 0], rot: [Math.PI / 2, 0, 0] }),
      makeMesh(roundedBox(0.075, 0.18, 0.04, 0.02), scMat, { pos: [0.05, hipY + 0.24, 0.12], rot: [0, 0, -0.16] })
    );
  }

  // Sculpted head + layered fringe hair + charming face
  const headGroup = new THREE.Group();
  headGroup.position.set(0, hipY + 0.49, 0);
  bodyGroup.add(headGroup);

  headGroup.add(makeMesh(new THREE.SphereGeometry(0.162, 24, 20), skMat, { pos: [0, 0, 0] }));
  // Ears
  headGroup.add(
    makeMesh(new THREE.SphereGeometry(0.032, 10, 10), skMat, { pos: [-0.155, -0.01, 0], scale: [0.65, 1, 0.8] }),
    makeMesh(new THREE.SphereGeometry(0.032, 10, 10), skMat, { pos: [0.155, -0.01, 0], scale: [0.65, 1, 0.8] })
  );

  if (beanieColor) {
    const bMat = clayMat(beanieColor, { roughness: 0.88 });
    headGroup.add(
      makeMesh(new THREE.SphereGeometry(0.17, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), bMat, { pos: [0, 0.025, -0.01], rot: [-0.18, 0, 0] }),
      makeMesh(new THREE.TorusGeometry(0.155, 0.032, 10, 22), bMat, { pos: [0, 0.06, -0.01], rot: [Math.PI / 2 - 0.18, 0, 0] }),
      makeMesh(new THREE.SphereGeometry(0.052, 12, 10), bMat, { pos: [0, 0.2, -0.04] })
    );
  } else {
    // Base hair dome + cute bangs puffs
    headGroup.add(
      makeMesh(new THREE.SphereGeometry(0.172, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), hrMat, {
        pos: [0, 0.015, -0.022],
        rot: [-0.28, 0, 0],
      })
    );
    if (hairStyle === 'wavy') {
      headGroup.add(
        makeMesh(new THREE.SphereGeometry(0.068, 12, 10), hrMat, { pos: [-0.05, 0.12, 0.095], scale: [1.1, 0.72, 0.85] }),
        makeMesh(new THREE.SphereGeometry(0.072, 12, 10), hrMat, { pos: [0.035, 0.13, 0.09], scale: [1.15, 0.75, 0.85] }),
        makeMesh(new THREE.SphereGeometry(0.055, 10, 10), hrMat, { pos: [0.1, 0.095, 0.065], scale: [0.9, 0.85, 0.85] })
      );
    } else {
      headGroup.add(
        makeMesh(new THREE.SphereGeometry(0.075, 12, 10), hrMat, { pos: [-0.06, 0.115, 0.088], scale: [1.2, 0.65, 0.82] }),
        makeMesh(new THREE.SphereGeometry(0.065, 12, 10), hrMat, { pos: [0.065, 0.115, 0.088], scale: [1.1, 0.65, 0.82] })
      );
    }
  }

  // Soft smaller eyes + rosy cheeks
  headGroup.add(
    makeMesh(new THREE.SphereGeometry(0.014, 10, 10), eyeMat, { pos: [-0.052, -0.005, 0.148], cast: false }),
    makeMesh(new THREE.SphereGeometry(0.014, 10, 10), eyeMat, { pos: [0.052, -0.005, 0.148], cast: false })
  );
  const blushMat = clayMat(0xf09fa2, { roughness: 0.72 });
  headGroup.add(
    makeMesh(new THREE.SphereGeometry(0.021, 8, 8), blushMat, { pos: [-0.086, -0.034, 0.13], scale: [1.2, 0.62, 0.45], cast: false }),
    makeMesh(new THREE.SphereGeometry(0.021, 8, 8), blushMat, { pos: [0.086, -0.034, 0.13], scale: [1.2, 0.62, 0.45], cast: false })
  );

  if (glasses) {
    const rimMat = clayMat(0x3a3742, { roughness: 0.28, metalness: 0.55 });
    const ringGeo = new THREE.TorusGeometry(0.036, 0.005, 8, 20);
    headGroup.add(
      makeMesh(ringGeo, rimMat, { pos: [-0.052, -0.004, 0.162], cast: false }),
      makeMesh(ringGeo, rimMat, { pos: [0.052, -0.004, 0.162], cast: false }),
      makeMesh(new THREE.BoxGeometry(0.032, 0.006, 0.006), rimMat, { pos: [0, -0.002, 0.163], cast: false })
    );
  }

  return { root, bodyGroup, headGroup, rightArmGroup, leftArm };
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
    hairColor: 0x5c4235,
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

  function update(t) {
    anton.bodyGroup.position.y = Math.sin(t * 2.1) * 0.01;
    anton.headGroup.rotation.y = Math.sin(t * 1.1) * 0.14;
    anton.headGroup.rotation.x = Math.sin(t * 1.9) * 0.055;
    anton.rightArmGroup.rotation.x = Math.sin(t * 1.3) * 0.15;

    dima.bodyGroup.position.y = Math.sin(t * 2.1 + 1.2) * 0.01;
    dima.headGroup.rotation.y = -Math.sin(t * 1.05 + 0.6) * 0.14;
    dima.headGroup.rotation.x = Math.sin(t * 1.7 + 0.9) * 0.055;
    dima.rightArmGroup.rotation.x = Math.sin(t * 1.25 + 1.8) * 0.15;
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
      size: 0.14,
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
  const geo = new THREE.SphereGeometry(0.052, 10, 10);

  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const m = new THREE.Mesh(geo, mat);
    group.add(m);
    puffs.push({ mesh: m, mat, offset: i / count, wobble: i * 1.7 });
  }

  function update(t) {
    for (const p of puffs) {
      const cycle = (t * 0.45 + p.offset) % 1;
      p.mesh.position.set(
        Math.sin(t * 2.1 + p.wobble) * 0.055,
        cycle * 0.58,
        Math.cos(t * 1.8 + p.wobble) * 0.045
      );
      p.mesh.scale.setScalar(0.5 + cycle * 1.1);
      p.mat.opacity = (1 - cycle) * 0.45;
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

export const DEFAULT_CAMERAS = {
  overview: { azimuth: Math.PI / 4, polar: 0.96, radius: 13.5, target: [0, 0.92, 0], fov: 22 },
  inside: { azimuth: Math.PI / 4 + 0.06, polar: 1.07, radius: 7.8, target: [0, 0.78, 0.14], fov: 28 },
  table: { azimuth: Math.PI / 4 - 0.14, polar: 1.15, radius: 5.5, target: [0.15, 0.72, 0.28], fov: 30 },
};
