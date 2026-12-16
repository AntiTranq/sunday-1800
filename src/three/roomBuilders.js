import * as THREE from 'three';
import {
  DEFAULT_CAMERAS,
  addContactShadow,
  addWallGlow,
  buildBookCluster,
  buildClayShell,
  buildCouple,
  buildCurvedTable,
  buildEspressoMachine,
  buildFairyLights,
  buildFramedArt,
  buildHeartBurst,
  buildLayeredRug,
  buildPendantLamp,
  buildPlatedFood,
  buildPlushChair,
  buildRecessedWindow,
  buildSculptedPlant,
  buildSnowSystem,
  buildSteamSystem,
  buildStool,
  buildStudioLighting,
  buildStylizedCharacter,
  buildTableLamp,
  buildVinylTurntable,
  clayMat,
  glassMat,
  glowMat,
  makeDetailGroup,
  makeMesh,
  roundedBox,
} from './primitives.js';
import { getBrickTex } from './textures.js';

function createSceneBase(bgHex, lightingOpts = {}) {
  const scene = new THREE.Scene();
  const lights = buildStudioLighting(scene, bgHex, lightingOpts);
  const { detailGroup, setTarget, update: updateDetail } = makeDetailGroup(scene);
  const hearts = buildHeartBurst(scene);
  return { scene, lights, detailGroup, setTarget, updateDetail, hearts };
}

function finalizeRoom({
  scene,
  couple,
  snow,
  hearts,
  updateDetail,
  setTarget,
  shellUpdate = null,
  extraUpdates = [],
  cameraPresets = {},
}) {
  return {
    scene,
    snow,
    cameraPresets: {
      overview: { ...DEFAULT_CAMERAS.overview, ...cameraPresets.overview },
      inside: { ...DEFAULT_CAMERAS.inside, ...cameraPresets.inside },
      table: {
        ...DEFAULT_CAMERAS.table,
        target: [couple.midPos.x, couple.midPos.y - 0.36, couple.midPos.z],
        ...cameraPresets.table,
      },
    },
    setDetailFactor(val) {
      setTarget(val);
    },
    setSnowVisible(vis) {
      snow.group.visible = vis;
    },
    triggerTap() {
      hearts.trigger(couple.midPos);
    },
    update(t, dt) {
      couple.update(t);
      snow.update(t, dt);
      hearts.update(dt);
      updateDetail(dt);
      if (shellUpdate) shellUpdate(t);
      for (const fn of extraUpdates) fn(t, dt);
    },
  };
}

// ---------------------------------------------------------------------------
// 0. HERO SCENE (Glass Card Ui floating Spline aesthetic)
// ---------------------------------------------------------------------------
export function buildHeroScene() {
  const scene = new THREE.Scene();
  scene.background = null;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa2d6, 1.55));
  const key = new THREE.DirectionalLight(0xfff5e8, 1.75);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xc8b6ff, 1.15);
  rim.position.set(-4, -2, 3);
  scene.add(rim);

  const cluster = new THREE.Group();
  scene.add(cluster);

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.92, 0.27, 110, 22, 2, 3),
    new THREE.MeshPhysicalMaterial({
      color: 0xb7a6ff,
      roughness: 0.16,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    })
  );
  knot.position.set(-0.35, 0.08, -0.35);
  cluster.add(knot);

  const cupGroup = new THREE.Group();
  cupGroup.position.set(1.05, -0.18, 0.55);
  cupGroup.rotation.set(0.24, -0.45, -0.14);
  cupGroup.add(
    makeMesh(new THREE.CylinderGeometry(0.46, 0.34, 0.07, 28), clayMat(0xffffff, { roughness: 0.3 }), { pos: [0, -0.22, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.32, 0.24, 0.44, 28), clayMat(0xffe9dc, { roughness: 0.35 }), { pos: [0, 0.04, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 24), clayMat(0x8e593e, { roughness: 0.25 }), { pos: [0, 0.25, 0] }),
    makeMesh(new THREE.TorusGeometry(0.14, 0.036, 12, 22), clayMat(0xffe9dc, { roughness: 0.35 }), { pos: [0.3, 0.05, 0] })
  );
  cluster.add(cupGroup);

  const orbs = [
    { c: 0xf7b277, r: 0.25, p: [1.55, 0.72, -0.25] },
    { c: 0xe695df, r: 0.2, p: [-1.45, -0.58, 0.45] },
    { c: 0x8ec5ff, r: 0.15, p: [0.25, 0.96, 0.55] },
  ].map((o) => {
    const m = makeMesh(new THREE.SphereGeometry(o.r, 22, 20), clayMat(o.c, { roughness: 0.22, metalness: 0.08 }), {
      pos: o.p,
      cast: false,
      receive: false,
    });
    cluster.add(m);
    return { m, baseY: o.p[1], phase: o.p[0] };
  });

  const snow = buildSnowSystem({ count: 48, xRange: [-3.2, 3.2], yRange: [-1.6, 2.0], zRange: [-1.5, 2.0] });
  scene.add(snow.group);

  return {
    scene,
    update(t, dt) {
      knot.rotation.x = t * 0.22;
      knot.rotation.y = t * 0.31;
      cupGroup.position.y = -0.15 + Math.sin(t * 1.5) * 0.09;
      cupGroup.rotation.z = -0.14 + Math.cos(t * 1.1) * 0.06;
      for (const o of orbs) o.m.position.y = o.baseY + Math.sin(t * 1.4 + o.phase) * 0.12;
      snow.update(t, dt);
    },
  };
}

// ---------------------------------------------------------------------------
// 1. SOLARIS LAB (#D8B8C4) — Mini Room - Art dusty-rose palette, dome window, stove, telescope
// ---------------------------------------------------------------------------
function buildSolaris() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#D8B8C4', {
    warmColor: 0xffba78,
    warmPos: [-1.1, 1.35, -1.1],
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xe6c8d0,
    leftWallColor: 0xdfb5bd,
    rightWallColor: 0xd6a6b0,
    trimColor: 0xc28f9b,
    pebbleColors: [0xe998aa, 0xf3d494, 0x9aaee8],
  });

  // Concentric mustard-cream rug (inspired directly by Mini Room - Art!)
  scene.add(buildLayeredRug([0.2, 0, 0.35], 1.28, ['#e5be75', '#f5e4bc', '#edd094']));

  // Arched dome window with snowy roofs & chimney vista
  scene.add(
    buildRecessedWindow({
      pos: [-2.05, 1.48, 0.48],
      width: 1.48,
      height: 1.38,
      frameColor: 0xf4e3e6,
      vistaTheme: 'dome_roofs',
      arched: true,
    })
  );

  // Wall art & shelf on right wall
  scene.add(
    buildFramedArt([-0.48, 2.02, -2.06], 0, 0.56, 0.72, 0x8d636e, 'starry_spb'),
    buildFramedArt([1.72, 1.92, -2.06], 0, 0.48, 0.62, 0x8d636e, 'coffee_print')
  );
  addWallGlow(scene, [-1.4, 1.25, -2.05], 0, 1.8, '#ffb678', 0.62);

  // Cozy plum-slate stove (soft clay charcoal, zero pure black)
  const stove = new THREE.Group();
  stove.position.set(-1.42, 0, -1.42);
  addContactShadow(stove, 0.9, 0.9, 0.004, 'circle', 0.75);
  stove.add(
    makeMesh(roundedBox(0.62, 0.85, 0.56, 0.1), clayMat(0x524956, { roughness: 0.55, metalness: 0.25 }), { pos: [0, 0.44, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 2.15, 14), clayMat(0x524956, { roughness: 0.5, metalness: 0.25 }), { pos: [0, 1.82, 0] })
  );
  const emberMat = glowMat(0xff8e47, 2.1);
  stove.add(makeMesh(roundedBox(0.32, 0.24, 0.06, 0.04), emberMat, { pos: [0.06, 0.42, 0.27], cast: false }));
  scene.add(stove);

  // Brass telescope by the dome window
  const tele = new THREE.Group();
  tele.position.set(-1.38, 0, 1.48);
  tele.rotation.y = 0.72;
  addContactShadow(tele, 0.55, 0.55, 0.004, 'circle', 0.55);
  const legMat = clayMat(0x8e6b58);
  tele.add(
    makeMesh(new THREE.CylinderGeometry(0.024, 0.018, 0.92, 8), legMat, { pos: [0, 0.44, 0.14], rot: [-0.25, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.024, 0.018, 0.92, 8), legMat, { pos: [-0.13, 0.44, -0.1], rot: [0.2, 0, -0.22] }),
    makeMesh(new THREE.CylinderGeometry(0.024, 0.018, 0.92, 8), legMat, { pos: [0.13, 0.44, -0.1], rot: [0.2, 0, 0.22] }),
    makeMesh(new THREE.CylinderGeometry(0.08, 0.055, 0.76, 16), clayMat(0xdfb263, { roughness: 0.3, metalness: 0.5 }), {
      pos: [0, 0.96, 0],
      rot: [0, 0, Math.PI / 2 - 0.38],
    })
  );
  scene.add(tele);

  // Creamy oak pour-over counter + espresso machine + barista
  const bar = makeMesh(roundedBox(1.85, 0.74, 0.68, 0.09), clayMat(0xf0d6ba, { roughness: 0.6 }), { pos: [0.75, 0.37, -1.58] });
  addContactShadow(scene, 2.0, 0.9, 0.004, 'rect', 0.6);
  scene.add(bar);
  scene.add(buildEspressoMachine([0.35, 0.74, -1.56], 0xf7e7ec));
  scene.add(buildTableLamp([1.35, 0.74, -1.58], { shadeColor: 0xf6cf74, scale: 0.92 }));
  addWallGlow(scene, [1.35, 1.15, -2.05], 0, 1.1, '#ffe49e', 0.72);

  const barista = buildStylizedCharacter({ sweaterColor: 0x5c677d, apronColor: 0xf5ece4, pose: 'standing', cupColor: 0xffffff });
  barista.root.position.set(0.95, 0.06, -1.96);
  barista.root.rotation.y = 0.2;
  scene.add(barista.root);

  const steam = buildSteamSystem([0.38, 1.18, -1.48], 5);
  scene.add(steam.group);

  // Anton & Dima seated in plush round armchairs at wooden table with latte art!
  scene.add(buildCurvedTable([0.2, 0, 0.42], { radius: 0.48, height: 0.54, topColor: 0xf6e6d0 }));
  scene.add(buildPlatedFood([0.04, 0.57, 0.42], 'latte', 0.12), buildPlatedFood([0.36, 0.57, 0.42], 'latte', 0.12));
  scene.add(buildPlushChair([-0.46, 0, 0.42], Math.PI / 2, 0xe79ba8), buildPlushChair([0.86, 0, 0.42], -Math.PI / 2, 0x8ea2d6));
  const couple = buildCouple({ antonPos: [-0.44, 0, 0.42], dimaPos: [0.84, 0, 0.42], cupColor: 0xf7e6d4 });
  scene.add(couple.group);

  scene.add(buildSculptedPlant([1.75, 0, 1.52], { potColor: 0xe69fb0, leafColor: 0x62966d }));

  // Detail layer: hanging pastel Saturn & moon + open book + extra candles
  const planet1 = makeMesh(new THREE.SphereGeometry(0.17, 20, 18), glowMat(0xf5c894, 0.6), { pos: [0.32, 2.38, -0.15] });
  const ring = makeMesh(new THREE.TorusGeometry(0.27, 0.028, 10, 26), clayMat(0xf7e3d4), { pos: [0.32, 2.38, -0.15], rot: [1.2, 0.3, 0] });
  const planet2 = makeMesh(new THREE.SphereGeometry(0.12, 16, 14), glowMat(0xa5bfff, 0.6), { pos: [1.05, 2.18, 0.35] });
  detailGroup.add(
    planet1,
    ring,
    planet2,
    buildPlatedFood([0.2, 0.57, 0.56], 'buns', 0.11),
    buildFramedArt([-2.05, 1.9, -1.0], Math.PI / 2, 0.48, 0.58, 0x8d636e, 'botanical')
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 95 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        steam.update(t);
        lights.warm.intensity = 1.7 + Math.sin(t * 7.0) * 0.25;
        emberMat.emissiveIntensity = 1.9 + Math.sin(t * 6.5) * 0.35;
        barista.rightArmGroup.rotation.x = Math.sin(t * 2.2) * 0.32;
        planet1.position.y = 2.38 + Math.sin(t * 1.3) * 0.055;
        ring.position.y = planet1.position.y;
        ring.rotation.z = t * 0.4;
        planet2.position.y = 2.18 + Math.cos(t * 1.6) * 0.055;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 2. СЕВКАБЕЛЬ ПОРТ (#C2D5EE) — Glossy rink, textured red-brick Tsekh, open kiosk, skaters
// ---------------------------------------------------------------------------
function buildSevkabel() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#C2D5EE', {
    skyColor: 0xedf4ff,
    groundColor: 0x8094b8,
    warmPos: [0.8, 1.8, -0.8],
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xaab7ca,
    outdoor: true,
    pebbleColors: [0xa6c8ef, 0xf2cfa0, 0xd4b6ec],
  });

  // Glossy icy rink pad + deep sea water border on left
  scene.add(
    makeMesh(roundedBox(3.35, 0.05, 3.45, 0.24), clayMat(0xe6f4ff, { roughness: 0.14, metalness: 0.18 }), { pos: [0.42, 0.025, 0.32] }),
    makeMesh(roundedBox(0.95, 0.05, 4.35, 0.12), clayMat(0x436085, { roughness: 0.22 }), { pos: [-1.72, 0.02, 0] })
  );

  // Snowy wooden boardwalk railing
  const railMat = clayMat(0x886c5a);
  scene.add(makeMesh(roundedBox(0.08, 0.07, 4.05, 0.025), railMat, { pos: [-1.28, 0.44, 0] }));
  for (let z = -1.75; z <= 1.75; z += 0.87) {
    scene.add(makeMesh(roundedBox(0.08, 0.46, 0.08, 0.02), railMat, { pos: [-1.28, 0.23, z] }));
  }

  // Pastel red-brick industrial Tsekh building with curved roof trim & glowing windows
  const brickMat = clayMat(0xffffff, { map: getBrickTex('#c97a6b', '#e6cfc6'), roughness: 0.82 });
  scene.add(makeMesh(roundedBox(2.45, 2.25, 0.42, 0.12), brickMat, { pos: [0.95, 1.12, -1.96] }));
  for (const wx of [0.22, 0.95, 1.68]) {
    scene.add(makeMesh(roundedBox(0.42, 0.85, 0.06, 0.03), glowMat(0xffe09c, 1.3), { pos: [wx, 1.25, -1.74], cast: false }));
  }

  // Open-front winter kiosk with glowing menu sign & vendor cleanly visible inside
  const kWood = clayMat(0xe6be94);
  scene.add(
    makeMesh(roundedBox(1.18, 0.72, 0.62, 0.08), kWood, { pos: [-0.95, 0.36, -1.36] }),
    makeMesh(roundedBox(1.18, 1.48, 0.14, 0.06), kWood, { pos: [-0.95, 0.74, -2.02] }),
    makeMesh(roundedBox(0.1, 1.48, 0.1, 0.04), kWood, { pos: [-1.46, 0.74, -1.24] }),
    makeMesh(roundedBox(0.1, 1.48, 0.1, 0.04), kWood, { pos: [-0.44, 0.74, -1.24] }),
    makeMesh(roundedBox(1.36, 0.16, 1.14, 0.06), clayMat(0x5a6a85), { pos: [-0.95, 1.54, -1.58] })
  );
  const vendor = buildStylizedCharacter({ sweaterColor: 0x4b7f69, scarfColor: 0xf4d38c, beanieColor: 0xe68875, pose: 'standing', cupColor: 0xfff0d8 });
  vendor.root.position.set(-0.95, 0.06, -1.74);
  scene.add(vendor.root);

  const f1 = buildFairyLights([[-1.28, 1.98, -1.2], [0.05, 1.72, -1.55], [1.95, 2.08, -1.68]]);
  const f2 = buildFairyLights([[-1.28, 1.92, 1.55], [0.22, 1.68, 0.25], [1.95, 2.05, -1.32]]);
  scene.add(f1.group, f2.group);

  // Anton & Dima skating together in scarves + beanies
  const couple = buildCouple({
    antonPos: [-0.32, 0.05, 0],
    dimaPos: [0.32, 0.05, 0],
    antonRotY: 0.22,
    dimaRotY: -0.22,
    pose: 'skating',
    outdoor: true,
    cupColor: 0xf6b979,
  });
  scene.add(couple.group);

  const skater = buildStylizedCharacter({ sweaterColor: 0xe691ab, scarfColor: 0xffffff, beanieColor: 0x8ea2d6, pose: 'skating' });
  scene.add(skater.root);

  // Detail layer: pine tree with glowing baubles + wooden bench + lamppost
  const tree = new THREE.Group();
  tree.position.set(1.78, 0, -1.22);
  addContactShadow(tree, 0.9, 0.9, 0.004, 'circle', 0.55);
  tree.add(
    makeMesh(new THREE.CylinderGeometry(0.08, 0.11, 0.3, 12), clayMat(0x88624b), { pos: [0, 0.15, 0] }),
    makeMesh(new THREE.ConeGeometry(0.42, 0.85, 16), clayMat(0x528868), { pos: [0, 0.65, 0] }),
    makeMesh(new THREE.ConeGeometry(0.32, 0.68, 16), clayMat(0x639b7a), { pos: [0, 1.08, 0] }),
    makeMesh(new THREE.OctahedronGeometry(0.08, 0), glowMat(0xffe178, 1.8), { pos: [0, 1.5, 0] })
  );
  detailGroup.add(tree, makeMesh(roundedBox(0.95, 0.26, 0.32, 0.05), clayMat(0xaa8263), { pos: [-1.05, 0.13, 1.55] }));

  const snow = buildSnowSystem({ count: 120, xRange: [-2.5, 2.5], yRange: [0.08, 3.8], zRange: [-2.5, 2.5] });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        f1.update(t);
        f2.update(t + 1.2);
        const a = t * 0.44;
        couple.group.position.set(0.38 + Math.cos(a) * 0.62, 0, 0.45 + Math.sin(a) * 0.52);
        couple.group.rotation.y = -a;
        couple.midPos.set(couple.group.position.x, 1.18, couple.group.position.z);

        const b = -t * 0.6 + 2.1;
        skater.root.position.set(0.4 + Math.cos(b) * 1.08, 0.05, 0.4 + Math.sin(b) * 0.92);
        skater.root.rotation.y = b;
        vendor.headGroup.rotation.y = Math.sin(t * 1.4) * 0.2;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 3. НОВАЯ ГОЛЛАНДИЯ И «БУТЫЛКА» (#DFC2B6) — Curved brick arches, winter firepit, pine
// ---------------------------------------------------------------------------
function buildNewHolland() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#DFC2B6', {
    warmColor: 0xff9a4d,
    warmPos: [0.15, 0.95, 0.25],
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xe6ddd8,
    outdoor: true,
    pebbleColors: [0xdfa08b, 0xf2d194, 0x9aaee8],
  });

  scene.add(makeMesh(new THREE.CylinderGeometry(1.78, 1.86, 0.04, 34), clayMat(0xf5f7fc, { roughness: 0.9 }), { pos: [0.15, 0.02, 0.15] }));

  // Curved red-brick arcade facade of "Бутылка"
  const brickMat = clayMat(0xffffff, { map: getBrickTex('#ce7b65', '#ebcfc6'), roughness: 0.8 });
  const winGlow = glowMat(0xffe19e, 1.35);
  for (let i = 0; i < 4; i++) {
    const bay = new THREE.Group();
    bay.position.set(-1.5 + i * 1.02, 0, -1.85 + Math.abs(i - 1.5) * 0.16);
    bay.rotation.y = (i - 1.5) * 0.18;
    bay.add(
      makeMesh(roundedBox(0.94, 2.32, 0.28, 0.08), brickMat, { pos: [0, 1.16, 0] }),
      makeMesh(roundedBox(0.42, 0.68, 0.06, 0.06), winGlow, { pos: [0, 0.65, 0.14], cast: false }),
      makeMesh(roundedBox(0.42, 0.52, 0.06, 0.06), winGlow, { pos: [0, 1.65, 0.14], cast: false })
    );
    scene.add(bay);
  }

  // Stone firepit with warm animated flames
  const pit = new THREE.Group();
  pit.position.set(0.15, 0, 0.25);
  addContactShadow(pit, 1.15, 1.15, 0.006, 'circle', 0.65);
  pit.add(
    makeMesh(new THREE.TorusGeometry(0.42, 0.11, 14, 24), clayMat(0x88818a, { roughness: 0.82 }), { pos: [0, 0.12, 0], rot: [Math.PI / 2, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 18), glowMat(0xff6b35, 1.2), { pos: [0, 0.08, 0], cast: false })
  );
  const flame1 = makeMesh(new THREE.ConeGeometry(0.16, 0.42, 12), glowMat(0xff9b42, 2.1), { pos: [0, 0.3, 0], cast: false });
  const flame2 = makeMesh(new THREE.ConeGeometry(0.11, 0.32, 12), glowMat(0xffe073, 2.3), { pos: [0.06, 0.26, -0.04], cast: false });
  pit.add(flame1, flame2);
  scene.add(pit);

  const couple = buildCouple({
    antonPos: [-0.46, 0, 0.58],
    antonRotY: 0.72,
    dimaPos: [0.76, 0, 0.58],
    dimaRotY: -0.72,
    pose: 'standing',
    outdoor: true,
    cupColor: 0xc95555,
  });
  scene.add(couple.group);

  // Decorated pine
  const pine = new THREE.Group();
  pine.position.set(-1.45, 0, 0.85);
  addContactShadow(pine, 1.1, 1.1, 0.004, 'circle', 0.6);
  pine.add(
    makeMesh(new THREE.CylinderGeometry(0.09, 0.12, 0.34, 12), clayMat(0x7c5844), { pos: [0, 0.17, 0] }),
    makeMesh(new THREE.ConeGeometry(0.54, 1.05, 18), clayMat(0x4b7e60), { pos: [0, 0.75, 0] }),
    makeMesh(new THREE.ConeGeometry(0.39, 0.85, 18), clayMat(0x5b9171), { pos: [0, 1.28, 0] }),
    makeMesh(new THREE.OctahedronGeometry(0.1, 0), glowMat(0xffe17d, 1.9), { pos: [0, 1.8, 0] })
  );
  scene.add(pine);

  const visitor = buildStylizedCharacter({ sweaterColor: 0xa67494, scarfColor: 0xf4e4c1, beanieColor: 0xde8d75, pose: 'standing' });
  scene.add(visitor.root);

  const stall = new THREE.Group();
  stall.position.set(1.48, 0, 1.22);
  stall.rotation.y = -0.5;
  addContactShadow(stall, 1.1, 0.75, 0.004, 'rect', 0.55);
  stall.add(
    makeMesh(roundedBox(0.9, 0.76, 0.52, 0.08), clayMat(0xc89a74), { pos: [0, 0.38, 0] }),
    makeMesh(roundedBox(1.04, 0.14, 0.66, 0.05), clayMat(0xd46a64), { pos: [0, 1.25, 0] })
  );
  const fl = buildFairyLights([[-1.45, 1.8, 0.85], [0.15, 1.65, -0.35], [1.6, 1.9, -1.2]]);
  detailGroup.add(stall, fl.group);

  const snow = buildSnowSystem({ count: 115, xRange: [-2.5, 2.5], yRange: [0.08, 3.8], zRange: [-2.5, 2.5] });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        fl.update(t);
        lights.warm.intensity = 1.85 + Math.sin(t * 8.5) * 0.32;
        flame1.scale.set(1 + Math.sin(t * 9) * 0.12, 1 + Math.cos(t * 11) * 0.18, 1);
        flame2.scale.set(1 + Math.cos(t * 10) * 0.14, 1 + Math.sin(t * 12) * 0.2, 1);
        visitor.root.position.set(-0.6 + Math.sin(t * 0.35) * 0.68, 0, -0.95);
        visitor.root.rotation.y = Math.cos(t * 0.35) > 0 ? Math.PI / 2 : -Math.PI / 2;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 4. COFFEE 22 / 22 BISTRO (#C7D8CB) — Moss wall, butter-oak bar, vinyl, latte art & wine
// ---------------------------------------------------------------------------
function buildCoffee22() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#C7D8CB', {
    warmColor: 0xffd29a,
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xd9e4da,
    woodFloorHex: '#eed9bd',
    woodLineHex: '#dfc29e',
    leftWallColor: 0xdce7de,
    rightWallColor: 0xd1dfd4,
    trimColor: 0x99b09d,
    pebbleColors: [0x92b89b, 0xf2cfa0, 0x9aaee8],
  });

  scene.add(buildLayeredRug([0.15, 0, 0.38], 1.25, ['#88a98f', '#f4ebe0', '#b8cfb9']));

  // Lush sculpted green moss wall on left wall
  const mossColors = [0x588a60, 0x6b9f70, 0x4b7752, 0x81b180];
  for (let i = 0; i < 18; i++) {
    const mz = -1.35 + (i % 4) * 0.54 + ((i * 13) % 7) * 0.02;
    const my = 0.65 + Math.floor(i / 4) * 0.42 + ((i * 7) % 5) * 0.02;
    scene.add(
      makeMesh(new THREE.SphereGeometry(0.24 + (i % 3) * 0.05, 14, 12), clayMat(mossColors[i % mossColors.length], { roughness: 0.9 }), {
        pos: [-1.96, my, mz],
        scale: [0.42, 1, 1.15],
      })
    );
  }

  scene.add(buildFramedArt([0.75, 1.95, -2.06], 0, 0.65, 0.82, 0x8d6e56, 'coffee_print'));
  addWallGlow(scene, [1.55, 1.2, -2.05], 0, 1.2, '#ffe39c', 0.7);

  // Espresso bar + machine + barista + lamp
  addContactShadow(scene, 2.2, 0.9, 0.004, 'rect', 0.62);
  scene.add(makeMesh(roundedBox(2.05, 0.74, 0.68, 0.09), clayMat(0xe5c8a8), { pos: [0.75, 0.37, -1.56] }));
  scene.add(buildEspressoMachine([0.32, 0.74, -1.54], 0xe9f2eb));
  scene.add(buildTableLamp([1.52, 0.74, -1.54], { shadeColor: 0xf6cf74, scale: 0.9 }));

  const barista = buildStylizedCharacter({ sweaterColor: 0x4b6b57, apronColor: 0xf7efe4, pose: 'standing' });
  barista.root.position.set(1.05, 0.06, -1.96);
  scene.add(barista.root);
  const steam = buildSteamSystem([0.35, 1.18, -1.46], 5);
  scene.add(steam.group);

  // Spinning vinyl credenza
  addContactShadow(scene, 1.05, 0.65, 0.004, 'rect', 0.58);
  scene.add(makeMesh(roundedBox(0.92, 0.72, 0.52, 0.08), clayMat(0xcfa178), { pos: [-1.25, 0.36, -1.62] }));
  const vinyl = buildVinylTurntable([-1.25, 0.75, -1.62]);
  scene.add(vinyl.group);

  // Anton & Dima at round table with latte art & wine
  scene.add(buildCurvedTable([0.15, 0, 0.38], { radius: 0.48, topColor: 0xf7ecdd }));
  scene.add(buildPlatedFood([0.0, 0.59, 0.38], 'latte', 0.11));
  scene.add(makeMesh(new THREE.CylinderGeometry(0.055, 0.025, 0.15, 14), glassMat(0xb2445b, { opacity: 0.85 }), { pos: [0.3, 0.66, 0.38] }));
  scene.add(buildPlushChair([-0.5, 0, 0.38], Math.PI / 2, 0x8ea993), buildPlushChair([0.8, 0, 0.38], -Math.PI / 2, 0xe4a598));
  const couple = buildCouple({ antonPos: [-0.48, 0, 0.38], dimaPos: [0.78, 0, 0.38], cupColor: 0xf5e5d8 });
  scene.add(couple.group);

  scene.add(buildPendantLamp([0.15, 2.38, 0.38], { shadeColor: 0xe6b984 }));
  scene.add(buildSculptedPlant([1.72, 0, 1.52], { potColor: 0xe39e85 }));

  detailGroup.add(
    buildFramedArt([-2.05, 2.05, 1.48], Math.PI / 2, 0.52, 0.64, 0x8d6e56, 'vinyl_cover'),
    buildPlatedFood([0.15, 0.59, 0.52], 'buns', 0.1)
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 85 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t, dt) => {
        vinyl.disc.rotation.y += dt * 2.4;
        steam.update(t);
        barista.rightArmGroup.rotation.x = Math.sin(t * 2.4) * 0.32;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 5. «ПОДПИСНЫЕ ИЗДАНИЯ» + «ДЖО» (#DFCEB8) — Warm oak bookshelves, ladder, buns
// ---------------------------------------------------------------------------
function buildPodpisnye() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#DFCEB8', {
    warmColor: 0xffcb88,
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xe3d2bc,
    woodFloorHex: '#e9cfaf',
    woodLineHex: '#d7b892',
    leftWallColor: 0xebe0ce,
    rightWallColor: 0xe4d5be,
    trimColor: 0x9c7b5c,
    pebbleColors: [0xd9967a, 0xf2cf84, 0x7a99b8],
  });

  scene.add(buildLayeredRug([0.15, 0, 0.55], 1.24, ['#c97b68', '#f6eadb', '#e2a98e']));

  const shelfMat = clayMat(0x9a7356, { roughness: 0.65 });
  const bookPalette = [0xd46f64, 0x678cb8, 0xe2af5c, 0x689878, 0xa87cb6, 0xefe2c9];

  function addBookcase(pos, rotY, width = 1.68) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.y = rotY;
    addContactShadow(g, width + 0.25, 0.55, 0.004, 'rect', 0.55);
    g.add(makeMesh(roundedBox(width, 2.35, 0.32, 0.06), shelfMat, { pos: [0, 1.18, 0] }));
    for (let row = 0; row < 4; row++) {
      g.add(buildBookCluster([-width * 0.38, 0.3 + row * 0.5, 0.1], 10, bookPalette));
    }
    scene.add(g);
  }

  addBookcase([-1.88, 0, -0.58], Math.PI / 2, 1.75);
  addBookcase([-0.68, 0, -1.88], 0, 1.85);
  scene.add(makeMesh(roundedBox(2.2, 0.1, 0.65, 0.04), shelfMat, { pos: [-0.72, 1.68, -1.84] }));
  scene.add(
    makeMesh(roundedBox(0.045, 2.0, 0.045, 0.015), clayMat(0xb88b68), { pos: [-1.42, 0.96, -1.45], rot: [0.22, 0, 0] }),
    makeMesh(roundedBox(0.045, 2.0, 0.045, 0.015), clayMat(0xb88b68), { pos: [-1.14, 0.96, -1.45], rot: [0.22, 0, 0] })
  );

  // Pastry counter + glass cloche with cinnamon buns
  addContactShadow(scene, 1.55, 0.8, 0.004, 'rect', 0.55);
  scene.add(makeMesh(roundedBox(1.42, 0.72, 0.62, 0.08), clayMat(0xcfa884), { pos: [1.32, 0.36, -1.55] }));
  scene.add(buildPlatedFood([1.02, 0.72, -1.45], 'buns', 0.14));
  scene.add(makeMesh(new THREE.SphereGeometry(0.18, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), glassMat(0xffffff, { opacity: 0.36 }), { pos: [1.02, 0.72, -1.45] }));
  scene.add(buildTableLamp([1.68, 0.72, -1.55], { shadeColor: 0x6f9878, scale: 0.85 }));
  addWallGlow(scene, [1.68, 1.15, -2.04], 0, 1.1, '#ffe4a3', 0.68);

  const barista = buildStylizedCharacter({ sweaterColor: 0x4b775b, apronColor: 0xf7efe4, pose: 'standing' });
  barista.root.position.set(1.35, 0.06, -1.94);
  scene.add(barista.root);

  // Anton & Dima reading with coffee & books
  scene.add(buildCurvedTable([0.15, 0, 0.55], { radius: 0.48, topColor: 0xf6ead7 }));
  scene.add(buildPlatedFood([0.0, 0.59, 0.55], 'latte', 0.11));
  scene.add(buildPlushChair([-0.5, 0, 0.55], Math.PI / 2, 0x6c9278), buildPlushChair([0.8, 0, 0.55], -Math.PI / 2, 0xd88e79));
  const couple = buildCouple({ antonPos: [-0.48, 0, 0.55], dimaPos: [0.78, 0, 0.55], cupColor: 0xfff5e8 });
  scene.add(couple.group);
  scene.add(buildPendantLamp([0.15, 2.38, 0.55], { shadeColor: 0x6a9677 }));

  const browser = buildStylizedCharacter({ sweaterColor: 0xc98272, pose: 'standing' });
  browser.root.position.set(-1.32, 0, 0.92);
  browser.root.rotation.y = -Math.PI / 2;
  scene.add(browser.root);

  scene.add(buildFramedArt([-2.05, 1.75, 1.38], Math.PI / 2, 0.55, 0.68, 0x8f6b50, 'starry_spb'));

  detailGroup.add(
    makeMesh(roundedBox(0.28, 0.045, 0.2, 0.015), clayMat(0xfff9ef), { pos: [0.16, 0.62, 0.55], rot: [0, 0.25, 0] }),
    makeMesh(roundedBox(0.24, 0.04, 0.17, 0.015), clayMat(0x5d82a8), { pos: [0.25, 0.61, 0.42], rot: [0, -0.3, 0] }),
    buildSculptedPlant([1.72, 0, 1.55], { potColor: 0xd99b7e, scale: 0.88 })
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 85 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        barista.headGroup.rotation.y = Math.sin(t * 1.2) * 0.2;
        browser.headGroup.rotation.x = -0.14 + Math.sin(t * 1.4) * 0.08;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 6. БЕРТГОЛЬД ЦЕНТР (#E8D7AC) — Sunny ochre courtyard-well, zigzag lights, stairs
// ---------------------------------------------------------------------------
function buildBerthold() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#E8D7AC', {
    warmColor: 0xffce7c,
    warmPos: [0, 2.0, 0],
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xd4cdc4,
    leftWallColor: 0xebd393,
    rightWallColor: 0xe4c77f,
    trimColor: 0xb09f86,
    wallHeight: 3.1,
    pebbleColors: [0xe6be68, 0xe8a08e, 0x8ea6dc],
  });

  const winMat = glowMat(0xffe5a8, 1.15);
  for (const z of [-1.05, 0.15, 1.28]) {
    scene.add(
      makeMesh(roundedBox(0.06, 0.7, 0.46, 0.03), winMat, { pos: [-2.02, 1.0, z], cast: false }),
      makeMesh(roundedBox(0.06, 0.62, 0.46, 0.03), winMat, { pos: [-2.02, 2.15, z], cast: false })
    );
  }
  for (const x of [-0.95, 0.25, 1.35]) {
    scene.add(makeMesh(roundedBox(0.46, 0.62, 0.06, 0.03), winMat, { pos: [x, 2.15, -2.02], cast: false }));
  }

  // Courtyard staircase + cozy espresso window
  const stepMat = clayMat(0x636675);
  for (let s = 0; s < 6; s++) {
    scene.add(makeMesh(roundedBox(0.42, 0.12, 0.52, 0.03), stepMat, { pos: [-0.2 + s * 0.34, 0.2 + s * 0.28, -1.72] }));
  }
  addContactShadow(scene, 1.4, 0.8, 0.004, 'rect', 0.55);
  scene.add(makeMesh(roundedBox(1.25, 0.82, 0.64, 0.08), clayMat(0x5b776e), { pos: [1.35, 0.41, -1.6] }));
  scene.add(makeMesh(roundedBox(1.38, 0.15, 0.82, 0.05), clayMat(0xd47262), { pos: [1.35, 1.3, -1.52], rot: [0.18, 0, 0] }));

  const f1 = buildFairyLights([[-2.0, 2.55, -0.5], [0, 2.2, -0.9], [2.0, 2.55, -1.7]]);
  const f2 = buildFairyLights([[-2.0, 2.5, 1.2], [0.1, 2.15, 0.4], [1.9, 2.5, -0.3]]);
  scene.add(f1.group, f2.group);

  const couple = buildCouple({
    antonPos: [-0.45, 0, 0.55],
    antonRotY: 0.7,
    dimaPos: [0.48, 0, 0.65],
    dimaRotY: -0.7,
    pose: 'standing',
    outdoor: true,
    cupColor: 0xffe4c4,
  });
  scene.add(couple.group);

  const visitor = buildStylizedCharacter({ sweaterColor: 0x8e6fa6, scarfColor: 0xf2c879, beanieColor: 0xd97d64, pose: 'standing' });
  scene.add(visitor.root);

  detailGroup.add(
    buildSculptedPlant([-1.65, 0, 1.62], { potColor: 0x8c7b6b, leafColor: 0x528060 }),
    makeMesh(roundedBox(0.45, 0.26, 0.08, 0.03), glowMat(0xfff1c4, 1.2), { pos: [1.35, 1.62, -1.96] })
  );

  const snow = buildSnowSystem({ count: 110, xRange: [-2.1, 2.2], yRange: [0.06, 3.6], zRange: [-2.1, 2.2] });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        f1.update(t);
        f2.update(t + 1.4);
        visitor.root.position.set(-0.7 + Math.sin(t * 0.45) * 0.65, 0, -0.55 + Math.cos(t * 0.45) * 0.35);
        visitor.root.rotation.y = t * 0.45;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 7. TIGER LILY (#C2DBD1) — Flower-shop buckets, arched botanical window, retro thermos
// ---------------------------------------------------------------------------
function buildTigerLily() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#C2DBD1', {
    warmColor: 0xffd5a2,
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xd7e7e0,
    woodFloorHex: '#edd8c2',
    woodLineHex: '#dcc0a4',
    leftWallColor: 0xe3efe9,
    rightWallColor: 0xd8e8e0,
    trimColor: 0x6b8a7c,
    pebbleColors: [0xf28fa8, 0x76b099, 0xf2cf84],
  });

  scene.add(buildLayeredRug([0.28, 0, 0.42], 1.22, ['#709e8a', '#f5efe6', '#9fc4b2']));

  scene.add(
    buildRecessedWindow({
      pos: [0.55, 1.48, -2.05],
      rotY: -Math.PI / 2,
      width: 1.45,
      height: 1.42,
      frameColor: 0x5c7368,
      vistaTheme: 'stained_glass',
      arched: true,
    })
  );

  // Flower-shop entrance buckets overflowing with pastel clay blossoms
  addContactShadow(scene, 0.85, 1.75, 0.004, 'rect', 0.55);
  scene.add(makeMesh(roundedBox(0.55, 0.78, 1.52, 0.08), clayMat(0xb88b68), { pos: [-1.72, 0.39, 0.88] }));
  const flowerColors = [0xf288a9, 0xffb878, 0xf8e578, 0xbba4ff, 0xff857b];
  for (let i = 0; i < 5; i++) {
    const fz = 0.3 + i * 0.28;
    scene.add(makeMesh(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 14), clayMat(0x5b7a6b), { pos: [-1.7, 0.89, fz] }));
    for (let j = 0; j < 3; j++) {
      scene.add(
        makeMesh(new THREE.SphereGeometry(0.068, 12, 10), clayMat(flowerColors[(i + j) % flowerColors.length]), {
          pos: [-1.7 + (j - 1) * 0.045, 1.05 + (j % 2) * 0.045, fz + (j - 1) * 0.03],
        })
      );
    }
  }

  // Open kitchen counter + steaming dim-sum + chef
  addContactShadow(scene, 0.85, 1.45, 0.004, 'rect', 0.55);
  scene.add(makeMesh(roundedBox(1.3, 0.72, 0.65, 0.08), clayMat(0x637d71), { pos: [-1.52, 0.36, -1.25], rot: [0, Math.PI / 2, 0] }));
  const chef = buildStylizedCharacter({ sweaterColor: 0xf7f4ee, apronColor: 0x628575, pose: 'standing' });
  chef.root.position.set(-1.9, 0.06, -1.25);
  chef.root.rotation.y = Math.PI / 2;
  scene.add(chef.root);
  const steam = buildSteamSystem([-1.42, 0.82, -1.25], 6);
  scene.add(steam.group);

  // Anton & Dima with retro thermos & dim sum
  scene.add(buildCurvedTable([0.32, 0, 0.45], { radius: 0.48, topColor: 0xf7eee3 }));
  scene.add(
    makeMesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 14), clayMat(0xd45b5b), { pos: [0.32, 0.7, 0.42] }),
    makeMesh(new THREE.CylinderGeometry(0.045, 0.055, 0.06, 12), clayMat(0xead28d), { pos: [0.32, 0.85, 0.42] })
  );
  scene.add(buildPlushChair([-0.34, 0, 0.45], Math.PI / 2, 0x6b9380), buildPlushChair([0.98, 0, 0.45], -Math.PI / 2, 0xe8a596));
  const couple = buildCouple({ antonPos: [-0.32, 0, 0.45], dimaPos: [0.96, 0, 0.45], cupColor: 0xf5e5d8 });
  scene.add(couple.group);

  scene.add(
    buildSculptedPlant([1.72, 0, -1.42], { potColor: 0xe69f8a, scale: 1.05 }),
    buildSculptedPlant([1.68, 0, 1.5], { potColor: 0x7ca290, scale: 0.92 }),
    buildFramedArt([-2.05, 1.88, -0.35], Math.PI / 2, 0.56, 0.72, 0x5c7368, 'botanical')
  );

  detailGroup.add(
    buildSculptedPlant([-0.45, 0, -1.55], { potColor: 0xd98f6d, scale: 0.82 }),
    makeMesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 16), clayMat(0xd9b072), { pos: [0.22, 0.62, 0.56] }),
    buildPendantLamp([0.32, 2.4, 0.45], { shadeColor: 0x739f86 })
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 90 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        steam.update(t);
        chef.rightArmGroup.rotation.x = Math.sin(t * 2.8) * 0.34;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 8. CHANG (#E8CAB8) — SPb wall molding, woven lanterns, steaming Tom Yum bowls
// ---------------------------------------------------------------------------
function buildChang() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#E8CAB8', {
    warmColor: 0xffbf80,
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xebd2c0,
    woodFloorHex: '#e7c9ae',
    woodLineHex: '#d3b293',
    leftWallColor: 0xf4e4d8,
    rightWallColor: 0xedd8c8,
    trimColor: 0xd2b39c,
    pebbleColors: [0xe6886e, 0xf2cf84, 0x8ea6dc],
  });

  scene.add(buildLayeredRug([0.2, 0, 0.38], 1.25, ['#dc8b70', '#f6ece2', '#ebb099']));
  scene.add(buildRecessedWindow({ pos: [-2.05, 1.48, 0.45], width: 1.35, height: 1.42, frameColor: 0xf8eee6, vistaTheme: 'spb_street' }));
  scene.add(buildFramedArt([0.75, 1.85, -2.06], 0, 0.62, 0.78, 0x9b705a, 'botanical'));
  addWallGlow(scene, [0.15, 1.6, -2.05], 0, 1.5, '#ffcf8e', 0.55);

  scene.add(
    buildPendantLamp([0.2, 2.35, 0.38], { shadeColor: 0xdfa66a, glowColor: 0xffdc92 }),
    buildPendantLamp([-0.85, 2.42, -0.92], { shadeColor: 0xd28b5a, glowColor: 0xffcf82 })
  );

  // Anton & Dima with detailed Tom Yum bowls + rising steam
  scene.add(buildCurvedTable([0.2, 0, 0.38], { radius: 0.52, topColor: 0xf8eee2 }));
  scene.add(buildPlatedFood([0.0, 0.59, 0.38], 'tomyum', 0.145), buildPlatedFood([0.4, 0.59, 0.38], 'tomyum', 0.145));
  const steam1 = buildSteamSystem([0.0, 0.72, 0.38], 5);
  const steam2 = buildSteamSystem([0.4, 0.72, 0.38], 5);
  scene.add(steam1.group, steam2.group);

  scene.add(buildPlushChair([-0.48, 0, 0.38], Math.PI / 2, 0xdc8870), buildPlushChair([0.88, 0, 0.38], -Math.PI / 2, 0x7b92c2));
  const couple = buildCouple({ antonPos: [-0.46, 0, 0.38], dimaPos: [0.86, 0, 0.38], cupColor: 0xffe8d1 });
  scene.add(couple.group);

  const waiter = buildStylizedCharacter({ sweaterColor: 0x454a5c, apronColor: 0xf7efe6, pose: 'standing' });
  scene.add(waiter.root);

  scene.add(buildSculptedPlant([1.72, 0, -1.48], { potColor: 0xdc8b70, scale: 1.0 }));
  detailGroup.add(
    buildFramedArt([-2.05, 1.9, -1.0], Math.PI / 2, 0.5, 0.62, 0x9b705a, 'starry_spb'),
    makeMesh(new THREE.BoxGeometry(0.28, 0.02, 0.02), clayMat(0xc48b52), { pos: [0.2, 0.6, 0.58], rot: [0, 0.4, 0] })
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 85 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        steam1.update(t);
        steam2.update(t + 0.55);
        waiter.root.position.set(0.2 + Math.sin(t * 0.45) * 0.85, 0, -1.45);
        waiter.root.rotation.y = Math.cos(t * 0.45) > 0 ? Math.PI / 2 : -Math.PI / 2;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 9. SLURP RAMEN BAR (#CBCBE2) — Pastel loft, glowing neon ramen bowl, egg/nori ramen
// ---------------------------------------------------------------------------
function buildSlurp() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#CBCBE2', {
    warmColor: 0xff94a8,
    warmPos: [0.4, 1.85, -1.4],
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xc2c4d6,
    leftWallColor: 0xd6d7e8,
    rightWallColor: 0xcbcde0,
    trimColor: 0x7a7d96,
    pebbleColors: [0xff8aa6, 0x79d8f0, 0xf2cf84],
  });

  scene.add(buildLayeredRug([0.25, 0, 0.55], 1.18, ['#8e90b8', '#ececf6', '#b7b9db']));
  scene.add(buildRecessedWindow({ pos: [-2.05, 1.48, 0.55], width: 1.35, height: 1.4, frameColor: 0x676980, vistaTheme: 'spb_street' }));
  scene.add(buildFramedArt([-2.05, 1.85, -1.05], Math.PI / 2, 0.56, 0.72, 0x676980, 'ramen_poster'));

  // Glowing coral/cyan neon ramen sign on back wall with soft wall light halo!
  addWallGlow(scene, [0.45, 1.95, -2.04], 0, 1.75, '#ff94b0', 0.78);
  const neonPink = glowMat(0xff7898, 2.2);
  const neonCyan = glowMat(0x6ae6ff, 2.0);
  scene.add(
    makeMesh(new THREE.SphereGeometry(0.26, 20, 14, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), neonPink, { pos: [0.45, 1.92, -2.0], cast: false }),
    makeMesh(roundedBox(0.5, 0.05, 0.04, 0.02), neonCyan, { pos: [0.45, 2.22, -2.0], rot: [0, 0, 0.24], cast: false }),
    makeMesh(roundedBox(0.05, 0.72, 0.04, 0.02), neonCyan, { pos: [-0.85, 1.85, -2.0], cast: false })
  );

  // Ramen counter + chef
  addContactShadow(scene, 2.6, 0.85, 0.004, 'rect', 0.6);
  scene.add(makeMesh(roundedBox(2.5, 0.72, 0.65, 0.08), clayMat(0xdcb486), { pos: [0.25, 0.36, -1.15] }));
  const chef = buildStylizedCharacter({ sweaterColor: 0x45485c, apronColor: 0xf4f2ee, pose: 'standing' });
  chef.root.position.set(0.3, 0.06, -1.68);
  scene.add(chef.root);
  const steam = buildSteamSystem([0.05, 0.84, -1.1], 6);
  scene.add(steam.group);

  // Anton & Dima with detailed ramen bowls (egg, nori, narutomaki!)
  scene.add(buildCurvedTable([0.25, 0, 0.55], { radius: 0.5, topColor: 0x5c5f74, legColor: 0x7b7e96, woodTex: false }));
  scene.add(buildPlatedFood([0.04, 0.59, 0.55], 'ramen', 0.145), buildPlatedFood([0.46, 0.59, 0.55], 'ramen', 0.145));
  const steamTable = buildSteamSystem([0.25, 0.72, 0.55], 5);
  scene.add(steamTable.group);

  scene.add(buildStool([-0.42, 0, 0.55], 0x747796), buildStool([0.92, 0, 0.55], 0xd9879e));
  const couple = buildCouple({ antonPos: [-0.42, 0, 0.55], dimaPos: [0.92, 0, 0.55], cupColor: 0x4a4d63 });
  scene.add(couple.group);

  detailGroup.add(
    makeMesh(roundedBox(1.4, 0.06, 0.25, 0.025), clayMat(0x7a7d96), { pos: [0.45, 1.45, -1.96] }),
    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 10), clayMat(0x79d8b0), { pos: [0.05, 1.58, -1.94] }),
    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 10), clayMat(0xff9671), { pos: [0.22, 1.59, -1.94] }),
    buildPendantLamp([0.25, 2.38, 0.55], { shadeColor: 0x62657d, glowColor: 0xffc6a8 })
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 90 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        steam.update(t);
        steamTable.update(t + 0.7);
        neonPink.emissiveIntensity = 1.9 + Math.sin(t * 3.1) * 0.35;
        chef.rightArmGroup.rotation.x = Math.sin(t * 2.7) * 0.34;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 10. CAMORRA CHIMERICA (#DFBFAF) — Pastel brick, glowing dome pizza oven, pepperoni pizza
// ---------------------------------------------------------------------------
function buildCamorra() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#DFBFAF', {
    warmColor: 0xff9254,
    warmPos: [-1.15, 1.15, -1.15],
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xdccbc0,
    woodFloorHex: '#e2c5ac',
    woodLineHex: '#cca98d',
    leftWallColor: 0xd69682,
    rightWallColor: 0xcc8874,
    trimColor: 0x7c5a52,
    pebbleColors: [0xd97d68, 0xf2cf84, 0x8ea6dc],
  });

  scene.add(buildLayeredRug([0.2, 0, 0.5], 1.24, ['#c97660', '#f4e6d8', '#e29e88']));
  scene.add(buildRecessedWindow({ pos: [0.95, 1.55, -2.05], rotY: -Math.PI / 2, width: 1.15, height: 1.1, frameColor: 0x6e544d, vistaTheme: 'spb_street' }));
  scene.add(buildFramedArt([-2.05, 1.85, 0.85], Math.PI / 2, 0.58, 0.74, 0x6e544d, 'pizza_print'));
  addWallGlow(scene, [-1.35, 1.15, -2.05], 0, 1.8, '#ff9955', 0.65);

  // Glowing dome wood-fired pizza oven
  const oven = new THREE.Group();
  oven.position.set(-1.32, 0, -1.32);
  oven.rotation.y = Math.PI / 4;
  addContactShadow(oven, 1.4, 1.4, 0.004, 'circle', 0.65);
  oven.add(
    makeMesh(roundedBox(1.1, 0.72, 0.95, 0.1), clayMat(0x9b847a), { pos: [0, 0.36, 0] }),
    makeMesh(new THREE.SphereGeometry(0.52, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52), clayMat(0xe5b89e), { pos: [0, 0.72, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.11, 0.12, 1.2, 14), clayMat(0x63575a), { pos: [0, 1.55, -0.1] })
  );
  const ovenFire = makeMesh(new THREE.SphereGeometry(0.22, 14, 12), glowMat(0xff773b, 2.2), { pos: [0, 0.85, 0.36], cast: false });
  oven.add(ovenFire);
  scene.add(oven);

  // Cider taps & bartender
  addContactShadow(scene, 1.75, 0.75, 0.004, 'rect', 0.58);
  scene.add(makeMesh(roundedBox(1.65, 0.74, 0.6, 0.08), clayMat(0x7c6258), { pos: [1.05, 0.37, -1.48] }));
  for (let i = 0; i < 3; i++) {
    scene.add(makeMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.28, 10), clayMat(0xe2b862, { metalness: 0.5 }), { pos: [0.7 + i * 0.22, 0.89, -1.48] }));
  }
  const bartender = buildStylizedCharacter({ sweaterColor: 0x454a5c, apronColor: 0xf4e8d8, pose: 'standing' });
  bartender.root.position.set(1.05, 0.06, -1.92);
  scene.add(bartender.root);

  // Anton & Dima sharing detailed pizza!
  scene.add(buildCurvedTable([0.2, 0, 0.5], { radius: 0.52, topColor: 0xc28f67 }));
  scene.add(buildPlatedFood([0.2, 0.59, 0.5], 'pizza', 0.24));
  scene.add(buildPlushChair([-0.48, 0, 0.5], Math.PI / 2, 0xd47e6a), buildPlushChair([0.88, 0, 0.5], -Math.PI / 2, 0x798cb8));
  const couple = buildCouple({ antonPos: [-0.46, 0, 0.5], dimaPos: [0.86, 0, 0.5], cupColor: 0xf4b656 });
  scene.add(couple.group);

  const fl = buildFairyLights([[-1.9, 2.35, 1.1], [0.1, 2.15, 0.3], [1.9, 2.35, -1.3]]);
  detailGroup.add(fl.group, buildSculptedPlant([-1.65, 0, 1.55], { potColor: 0xd4856e, scale: 0.88 }));

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 90 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        fl.update(t);
        lights.warm.intensity = 1.85 + Math.sin(t * 7.8) * 0.3;
        ovenFire.scale.setScalar(1 + Math.sin(t * 8.5) * 0.12);
        bartender.rightArmGroup.rotation.x = Math.sin(t * 2.0) * 0.3;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 11. «ХРОНИКИ» (#CED4C4) — Scandi birch bar, amber tinctures, candlelit table
// ---------------------------------------------------------------------------
function buildHroniki() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#CED4C4', {
    warmColor: 0xffc672,
    warmPos: [0.15, 1.25, 0.42],
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xd8ddce,
    woodFloorHex: '#e7d5b8',
    woodLineHex: '#d2bd9c',
    leftWallColor: 0xe6eae0,
    rightWallColor: 0xdbe0d3,
    trimColor: 0x89927c,
    pebbleColors: [0x92a882, 0xf2cf84, 0x9aaee8],
  });

  scene.add(buildLayeredRug([0.15, 0, 0.42], 1.22, ['#8f9e7f', '#f4f2e8', '#b8c4a9']));
  scene.add(buildRecessedWindow({ pos: [-2.05, 1.48, 0.6], width: 1.32, height: 1.45, frameColor: 0xf4f5ef, vistaTheme: 'spb_street' }));
  scene.add(buildFramedArt([-2.05, 1.85, -0.95], Math.PI / 2, 0.56, 0.72, 0x7a8072, 'starry_spb'));

  // Birch wood bar counter + glowing amber bottles
  addContactShadow(scene, 2.3, 0.85, 0.004, 'rect', 0.55);
  scene.add(makeMesh(roundedBox(2.2, 0.74, 0.62, 0.08), clayMat(0xe5c79e), { pos: [0.55, 0.37, -1.52] }));
  scene.add(makeMesh(roundedBox(1.8, 0.06, 0.24, 0.025), clayMat(0xd4b288), { pos: [0.55, 1.55, -1.96] }));
  addWallGlow(scene, [0.55, 1.7, -2.05], 0, 1.75, '#ffd78c', 0.58);
  const bottleColors = [0xd48b44, 0x5c8566, 0xc96452, 0xe8bd66, 0x7a9673];
  for (let i = 0; i < 6; i++) {
    scene.add(
      makeMesh(new THREE.CylinderGeometry(0.045, 0.048, 0.24, 12), glowMat(bottleColors[i % bottleColors.length], 0.55), {
        pos: [-0.15 + i * 0.28, 1.7, -1.96],
      })
    );
  }
  const bartender = buildStylizedCharacter({ sweaterColor: 0x5c6858, apronColor: 0xf5f2ea, pose: 'standing' });
  bartender.root.position.set(0.65, 0.06, -1.95);
  scene.add(bartender.root);

  // Anton & Dima at intimate candlelit table
  scene.add(buildCurvedTable([0.15, 0, 0.42], { radius: 0.48, topColor: 0xf6efe4 }));
  const candleFlame = makeMesh(new THREE.SphereGeometry(0.045, 12, 10), glowMat(0xffc95c, 2.5), { pos: [0.15, 0.74, 0.42], cast: false });
  scene.add(makeMesh(new THREE.CylinderGeometry(0.032, 0.032, 0.12, 12), clayMat(0xfff9ec), { pos: [0.15, 0.65, 0.42] }), candleFlame);
  scene.add(buildPlushChair([-0.5, 0, 0.42], Math.PI / 2, 0x99a68a), buildPlushChair([0.8, 0, 0.42], -Math.PI / 2, 0xdfa28c));
  const couple = buildCouple({ antonPos: [-0.48, 0, 0.42], dimaPos: [0.78, 0, 0.42], cupColor: 0xd98b54 });
  scene.add(couple.group);

  scene.add(buildSculptedPlant([1.72, 0, 1.48], { potColor: 0x9aa68a, scale: 0.92 }));
  detailGroup.add(
    buildPlatedFood([-0.03, 0.59, 0.52], 'buns', 0.1),
    buildTableLamp([1.35, 0.74, -1.52], { shadeColor: 0xf2cf7c, scale: 0.85 })
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 85 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t) => {
        lights.warm.intensity = 1.6 + Math.sin(t * 7.5) * 0.25;
        candleFlame.scale.setScalar(0.9 + Math.sin(t * 10) * 0.16);
        bartender.rightArmGroup.rotation.x = Math.sin(t * 2.1) * 0.3;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 12. «МУЗЫКА КОФЕ И ВИНА» (#D9BAC6) — Dusty mauve salon, coffee-on-sand turka, upright piano
// ---------------------------------------------------------------------------
function buildMkv() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#D9BAC6', {
    warmColor: 0xffca8a,
  });

  const shell = buildClayShell(scene, {
    floorColor: 0xe6cad4,
    woodFloorHex: '#e6cab2',
    woodLineHex: '#d0b095',
    leftWallColor: 0xe5c7d2,
    rightWallColor: 0xdcb8c6,
    trimColor: 0xa67889,
    pebbleColors: [0xe394ac, 0xf2cf84, 0x9aaee8],
  });

  scene.add(buildLayeredRug([0.32, 0, 0.52], 1.24, ['#be7790', '#f5e8ed', '#db9eb2']));
  scene.add(buildRecessedWindow({ pos: [-2.05, 1.48, 0.72], width: 1.18, height: 1.42, frameColor: 0xf7eef2, vistaTheme: 'spb_street' }));
  scene.add(buildFramedArt([0.95, 1.88, -2.06], 0, 0.62, 0.78, 0x7d4c5d, 'jazz_sax'));
  addWallGlow(scene, [-0.6, 1.45, -2.05], 0, 1.4, '#ffe19e', 0.62);

  // Coffee-on-sand brass bar + copper turka + steam
  addContactShadow(scene, 1.75, 0.85, 0.004, 'rect', 0.58);
  scene.add(makeMesh(roundedBox(1.58, 0.74, 0.64, 0.08), clayMat(0x885c58), { pos: [0.95, 0.37, -1.55] }));
  scene.add(makeMesh(roundedBox(0.66, 0.1, 0.42, 0.04), clayMat(0xebd29e), { pos: [0.85, 0.78, -1.55] }));
  scene.add(makeMesh(new THREE.ConeGeometry(0.06, 0.12, 12), clayMat(0xd48e48, { metalness: 0.45 }), { pos: [0.78, 0.88, -1.55] }));
  const steam = buildSteamSystem([0.78, 0.96, -1.55], 5);
  scene.add(steam.group);

  // Warm walnut upright piano in corner + swaying pianist
  const piano = new THREE.Group();
  piano.position.set(-1.35, 0, -1.55);
  piano.rotation.y = Math.PI / 5;
  addContactShadow(piano, 1.25, 0.75, 0.004, 'rect', 0.55);
  piano.add(
    makeMesh(roundedBox(1.05, 1.1, 0.46, 0.07), clayMat(0x6d4b52), { pos: [0, 0.55, 0] }),
    makeMesh(roundedBox(0.95, 0.06, 0.22, 0.02), clayMat(0xf8f5ef), { pos: [0, 0.74, 0.22] })
  );
  scene.add(piano);

  const pianist = buildStylizedCharacter({ sweaterColor: 0x9b5a72, pose: 'seated' });
  pianist.root.position.set(-1.08, 0, -1.16);
  pianist.root.rotation.y = Math.PI + Math.PI / 5;
  scene.add(pianist.root);

  // Anton & Dima at cozy salon table
  scene.add(buildCurvedTable([0.32, 0, 0.52], { radius: 0.48, topColor: 0xf7ece8 }));
  scene.add(buildPlatedFood([0.16, 0.59, 0.52], 'latte', 0.11));
  scene.add(makeMesh(new THREE.CylinderGeometry(0.055, 0.025, 0.15, 14), glassMat(0xb2445b, { opacity: 0.85 }), { pos: [0.48, 0.66, 0.52] }));
  scene.add(buildPlushChair([-0.34, 0, 0.52], Math.PI / 2, 0xb86d86), buildPlushChair([0.98, 0, 0.52], -Math.PI / 2, 0xe8a596));
  const couple = buildCouple({ antonPos: [-0.32, 0, 0.52], dimaPos: [0.96, 0, 0.52], cupColor: 0xd99b66 });
  scene.add(couple.group);

  const vinyl = buildVinylTurntable([1.35, 0.78, -1.55]);
  detailGroup.add(
    vinyl.group,
    buildSculptedPlant([1.72, 0, 1.48], { potColor: 0xb86d86, scale: 0.9 }),
    buildPendantLamp([0.32, 2.38, 0.52], { shadeColor: 0xd987a0 })
  );

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 85 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    shellUpdate: shell.update,
    extraUpdates: [
      (t, dt) => {
        steam.update(t);
        vinyl.disc.rotation.y += dt * 2.2;
        pianist.bodyGroup.rotation.z = Math.sin(t * 2.0) * 0.08;
        pianist.rightArmGroup.rotation.x = -0.3 + Math.sin(t * 4.0) * 0.16;
      },
    ],
  });
}

const BUILDERS = {
  solaris: buildSolaris,
  sevkabel: buildSevkabel,
  newholland: buildNewHolland,
  coffee22: buildCoffee22,
  podpisnye: buildPodpisnye,
  berthold: buildBerthold,
  tigerlily: buildTigerLily,
  chang: buildChang,
  slurp: buildSlurp,
  camorra: buildCamorra,
  hroniki: buildHroniki,
  mkv: buildMkv,
};

export function buildRoomById(id) {
  const fn = BUILDERS[id];
  if (!fn) throw new Error(`Unknown room id: ${id}`);
  return fn();
}
