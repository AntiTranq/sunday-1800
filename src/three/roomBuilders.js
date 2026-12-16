import * as THREE from 'three';
import {
  DEFAULT_CAMERAS,
  addContactShadow,
  addWallGlow,
  buildArtDecoChandelier,
  buildBookCluster,
  buildClayShell,
  buildCouple,
  skateStride,
  buildCurvedTable,
  buildEspressoMachine,
  buildFairyLights,
  buildFramedArt,
  buildHeartBurst,
  buildLayeredRug,
  buildLinearPendant,
  buildMoravianStar,
  buildPendantLamp,
  buildPlatedFood,
  buildPlushChair,
  buildPortholeWindow,
  buildRecessedWindow,
  buildSculptedPlant,
  buildSnowSystem,
  buildSteamSystem,
  buildStool,
  buildStudioLighting,
  buildStylizedCharacter,
  buildTableLamp,
  buildVinylTurntable,
  buildWallSconce,
  clayMat,
  glassMat,
  glowMat,
  makeDetailGroup,
  makeMesh,
  roundedBox,
} from './primitives.js';
import {
  getBrickWallAOMap,
  getCheckerFloorTex,
  getConcretePlasterAOMap,
  getGinghamTex,
  getKanjiWallAOMap,
  getLedTickerTex,
  getSubwayTileWallAOMap,
  getWainscotWallAOMap,
  getWoodPanelWallAOMap,
  getZebraPlywoodTex,
} from './textures.js';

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
  extraUpdates = [],
  cameraPresets = {},
}) {
  const ambient = [];
  scene.traverse(obj => {
    if (obj.userData.animate) ambient.push(obj.userData.animate);
  });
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
      for (const animate of ambient) animate(t, snow.group.visible);
      couple.update(t);
      snow.update(t, dt);
      hearts.update(dt);
      updateDetail(dt);
      for (const fn of extraUpdates) fn(t, dt);
    },
  };
}

// ---------------------------------------------------------------------------
// 1. SOLARIS LAB (#5C3B3A) — Refs: solaris_1.jpg, solaris_2.jpg
// Red brick loft, twin porthole windows, center brass wall sconce, dark wood bar & candelabra
// ---------------------------------------------------------------------------
// A short trip between two stations, with a pause at each end.
function serviceShift(person, distance, speed, phase = 0) {
  const start = person.root.position.x;
  person.root.userData.animate = t => {
    const a = t * speed + phase;
    const travel = THREE.MathUtils.smoothstep(Math.sin(a), -0.84, 0.84);
    const stride = Math.abs(Math.sin(a)) < 0.84 ? Math.cos(a) * Math.sin(9 * a) : 0;
    person.root.position.x = start + distance * travel;
    person.root.rotation.y = Math.sign(distance) * Math.cos(a) * 0.85;
    person.headGroup.rotation.x = 0.32 * Math.sin(a) ** 6;
    person.legs[0].rotation.x = stride * 0.36;
    person.legs[1].rotation.x = -stride * 0.36;
    person.leftArm.rotation.x = -0.6 - 0.85 * Math.sin(a) ** 6;
  };
}

function buildSolaris() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#5C3B3A', {
    warmColor: 0xffb368,
    warmIntensity: 1.85,
    warmPos: [0.1, 1.75, -1.2],
  });

  const brickLeft = getBrickWallAOMap({
    brickHex: '#8d4838',
    mortarHex: '#462822',
    cornerHex: '#281412',
    warmSpots: [{ u: 0.52, v: 0.45, r: 0.34, color: '#ffbd74', alpha: 0.34 }],
  });
  const brickRight = getBrickWallAOMap({
    brickHex: '#9c523e',
    mortarHex: '#4d2c25',
    cornerHex: '#281412',
    warmSpots: [{ u: 0.5, v: 0.52, r: 0.42, color: '#ffd088', alpha: 0.52 }],
  });

  buildClayShell(scene, {
    floorColor: 0x6c4c45,
    woodFloorHex: '#7d5642',
    woodLineHex: '#59392a',
    leftWallMap: brickLeft,
    rightWallMap: brickRight,
    seamColor: 0x4b2621,
    cornerAOColor: '#281412',
    trimColor: 0x3b2723,
  });

  // Warm saffron-terracotta rug
  scene.add(buildLayeredRug([0.22, 0, 0.58], 1.22, ['#9e5b42', '#e8ccb0', '#c7885a']));

  // 2 signature circular porthole windows + center brass double sconce on right brick wall!
  scene.add(
    buildPortholeWindow({ pos: [-0.82, 1.58, -1.96], rotY: 0, radius: 0.48, frameColor: 0x2c201e, vistaTheme: 'dome_roofs' }),
    buildPortholeWindow({ pos: [0.82, 1.58, -1.96], rotY: 0, radius: 0.48, frameColor: 0x2c201e, vistaTheme: 'dome_roofs' }),
    buildWallSconce([0, 1.6, -1.95], 0)
  );

  // Left brick wall porthole + brass rooftop telescope + Moravian star
  scene.add(
    buildPortholeWindow({ pos: [-1.96, 1.58, 0.52], rotY: Math.PI / 2, radius: 0.44, frameColor: 0x2c201e, vistaTheme: 'dome_roofs' })
  );

  // Stone hearth + dark cast-iron stove with elbow pipe in corner
  const stove = new THREE.Group();
  stove.position.set(-1.46, 0, -1.42);
  addContactShadow(stove, 0.96, 0.92, 0.004, 'circle', 0.78);
  const ironMat = clayMat(0x3a343b, { roughness: 0.56, metalness: 0.25 });
  const logMat = clayMat(0x6e4a38, { roughness: 0.82 });
  stove.add(
    makeMesh(roundedBox(0.8, 0.07, 0.74, 0.03), clayMat(0x7c706b, { roughness: 0.8 }), { pos: [0, 0.035, 0] }),
    makeMesh(roundedBox(0.54, 0.74, 0.48, 0.09), ironMat, { pos: [0, 0.44, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), clayMat(0xdab26d, { metalness: 0.45 }), { pos: [0, 0.83, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.074, 0.074, 0.92, 14), ironMat, { pos: [0, 1.3, 0] }),
    makeMesh(new THREE.SphereGeometry(0.08, 12, 12), ironMat, { pos: [0, 1.76, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.074, 0.074, 0.54, 14), ironMat, { pos: [-0.26, 1.76, 0], rot: [0, 0, Math.PI / 2] }),
    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.32, 10), logMat, { pos: [-0.14, 0.12, 0.5], rot: [0, 0, Math.PI / 2] }),
    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.32, 10), logMat, { pos: [-0.14, 0.12, 0.62], rot: [0, 0, Math.PI / 2] })
  );
  const emberMat = glowMat(0xff8e47, 2.25);
  stove.add(makeMesh(roundedBox(0.28, 0.2, 0.06, 0.04), emberMat, { pos: [0.05, 0.42, 0.23], cast: false }));
  const hearth = new THREE.PointLight(0xff893b, 0.7, 1.95);
  hearth.position.set(0.1, 0.54, 0.55);
  hearth.userData.animate = t => {
    hearth.intensity = 0.74 + 0.23 * Math.sin(t * 4.3) + 0.14 * Math.sin(t * 9.7);
  };
  stove.add(hearth);
  scene.add(stove);
  const star = buildMoravianStar([0, -0.78, 0], 0.19, 0xffd993);
  const hanger = new THREE.Group();
  hanger.position.set(-0.55, 3.03, -1.15);
  hanger.add(star, makeMesh(new THREE.CylinderGeometry(0.009, 0.009, 0.78, 6), clayMat(0x986641),
    {pos: [0, -0.39, 0], cast: false}));
  hanger.userData.animate = t => {
    hanger.rotation.z = 0.24 * Math.sin(t * 2.2);
    star.rotation.y = t * 1.15;
  };
  scene.add(hanger);

  // Brass telescope by the left porthole
  const tele = new THREE.Group();
  tele.position.set(-1.35, 0, 1.56);
  tele.rotation.y = 0.78;
  addContactShadow(tele, 0.58, 0.58, 0.004, 'circle', 0.6);
  const legMat = clayMat(0x755644);
  tele.add(
    makeMesh(new THREE.CylinderGeometry(0.022, 0.016, 0.9, 10), legMat, { pos: [0, 0.44, 0.13], rot: [-0.24, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.022, 0.016, 0.9, 10), legMat, { pos: [-0.12, 0.44, -0.09], rot: [0.2, 0, -0.22] }),
    makeMesh(new THREE.CylinderGeometry(0.022, 0.016, 0.9, 10), legMat, { pos: [0.12, 0.44, -0.09], rot: [0.2, 0, 0.22] }),
    makeMesh(new THREE.CylinderGeometry(0.075, 0.05, 0.76, 16), clayMat(0xdab062, { roughness: 0.3, metalness: 0.55 }), {
      pos: [0, 0.95, 0],
      rot: [0, 0, Math.PI / 2 - 0.36],
    })
  );
  scene.add(tele);

  // Long dark walnut coffee bar (solaris_1.jpg foreground-to-back bar)
  const barGroup = new THREE.Group();
  barGroup.position.set(0.32, 0, -1.28);
  addContactShadow(barGroup, 3.0, 0.86, 0.004, 'rect', 0.72);
  barGroup.add(
    makeMesh(roundedBox(2.92, 0.72, 0.58, 0.05), clayMat(0x453027, { roughness: 0.72 }), { pos: [0, 0.36, 0] }),
    makeMesh(roundedBox(3.0, 0.065, 0.66, 0.028), clayMat(0x8c6045, { roughness: 0.56 }), { pos: [0, 0.74, 0] })
  );
  scene.add(barGroup);

  // Dark Simonelli-style espresso machine + mint-blue stacked cups + vintage white candelabra on bar!
  scene.add(buildEspressoMachine([-0.05, 0.775, -1.26], 0x2d292d));
  const cand = new THREE.Group();
  cand.position.set(1.42, 0.775, -1.26);
  const creamMat = clayMat(0xf4efe8, { roughness: 0.42 });
  cand.add(
    makeMesh(new THREE.CylinderGeometry(0.035, 0.08, 0.18, 14), creamMat, { pos: [0, 0.09, 0] }),
    makeMesh(roundedBox(0.22, 0.02, 0.03, 0.01), creamMat, { pos: [0, 0.17, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.016, 0.016, 0.1, 8), creamMat, { pos: [-0.09, 0.22, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 8), creamMat, { pos: [0, 0.24, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.016, 0.016, 0.1, 8), creamMat, { pos: [0.09, 0.22, 0] }),
    makeMesh(new THREE.SphereGeometry(0.018, 8, 8), glowMat(0xffd27a, 2.2), { pos: [-0.09, 0.28, 0], cast: false }),
    makeMesh(new THREE.SphereGeometry(0.018, 8, 8), glowMat(0xffd27a, 2.2), { pos: [0, 0.31, 0], cast: false }),
    makeMesh(new THREE.SphereGeometry(0.018, 8, 8), glowMat(0xffd27a, 2.2), { pos: [0.09, 0.28, 0], cast: false })
  );
  scene.add(cand);
  scene.add(buildBookCluster([-1.06, 0.775, -1.25], 5));

  const barista = buildStylizedCharacter({ sweaterColor: 0x4f6858, apronColor: 0xdfd3c6, pose: 'standing', cupColor: 0xd6eae6 });
  barista.root.position.set(0.55, 0, -1.76);
  serviceShift(barista, 0.64, 1.02);
  scene.add(barista.root);

  const steam = buildSteamSystem([-0.03, 1.22, -1.2], 5);
  scene.add(steam.group);

  // Anton & Dima at cozy oak table with latte art & bun
  scene.add(buildCurvedTable([0.22, 0, 0.58], { radius: 0.48, height: 0.54, topColor: 0xd9b38c, legColor: 0x6e4a38 }));
  scene.add(
    buildPlatedFood([0.04, 0.57, 0.58], 'latte', 0.115),
    buildPlatedFood([0.4, 0.57, 0.58], 'latte', 0.115),
    buildPlatedFood([0.22, 0.57, 0.76], 'buns', 0.105)
  );
  scene.add(
    buildPlushChair([-0.44, 0, 0.58], Math.PI / 2 - 0.08, 0xb85e58, 0x6e4a38),
    buildPlushChair([0.88, 0, 0.58], -Math.PI / 2 + 0.08, 0x5a7099, 0x6e4a38),
    buildStool([0.22, 0, 1.38], 0xc97b68, 0x6e4a38)
  );
  const couple = buildCouple({
    antonPos: [-0.41, 0, 0.58],
    antonRotY: 1.48,
    dimaPos: [0.85, 0, 0.58],
    dimaRotY: -1.48,
    cupColor: 0xf7e6d4,
  });
  scene.add(couple.group);

  scene.add(buildSculptedPlant([1.76, 0, 1.56], { potColor: 0xc27060, leafColor: 0x4f8459, scale: 1.04 }));

  // Detail layer: 2 dark linear ceiling lamps (solaris_2.jpg) + Saturn mobile positioned cleanly over front dining zone
  const pend1 = buildLinearPendant([-0.72, 2.52, 0.36], 1.1, 0.12);
  const pend2 = buildLinearPendant([0.85, 2.52, 0.36], 1.1, -0.12);
  const mobile = new THREE.Group();
  mobile.position.set(1.08, 2.55, 0.62);
  const planet1 = makeMesh(new THREE.SphereGeometry(0.14, 18, 16), glowMat(0xf5c894, 0.65), { pos: [0, 0, 0] });
  const ring = makeMesh(new THREE.TorusGeometry(0.23, 0.024, 10, 24), clayMat(0xf7e3d4), { pos: [0, 0, 0], rot: [1.2, 0.3, 0] });
  mobile.add(planet1, ring);
  detailGroup.add(pend1, pend2, mobile);

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 95 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t) => {
        steam.update(t);
        lights.warm.intensity = 1.75 + Math.sin(t * 7.0) * 0.22;
        emberMat.emissiveIntensity = 1.9 + Math.sin(t * 6.5) * 0.35;
        barista.rightArmGroup.rotation.x = Math.sin(t * 2.2) * 0.28;
        ring.rotation.z = t * 0.45;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 2. СЕВКАБЕЛЬ ПОРТ (#354359) — Refs: sevkabel_1.jpg, sevkabel_2.jpg
// Twilight ice rink with glowing hearts, orange slatted cedar overpass bridge, octagonal tree bench & ZSD pylon
// ---------------------------------------------------------------------------
function box(parent, color, dims, pos, radius = 0.02) {
  const mesh = makeMesh(roundedBox(...dims, radius), color.isMaterial ? color : clayMat(color), {pos});
  parent.add(mesh);
  return mesh;
}

function buildSevkabel() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#354359', {
    skyColor: 0xbfd4f2,
    groundColor: 0x263244,
    warmColor: 0xffa670,
    warmIntensity: 1.65,
    warmPos: [0.4, 1.5, -0.8],
  });

  buildClayShell(scene, {
    floorColor: 0x45536b,
    outdoor: true,
  });

  // The rink has a low slatted perimeter, a stepped pedestrian bridge and a
  // separate strip of the Gulf. Batch repeated rails, branches and lights.
  const beams = [];
  const lights = [];
  const up = new THREE.Vector3(0,1,0);
  const node = new THREE.Object3D();
  function beam(a,b,w,color,depth=w) {
    const start = new THREE.Vector3(...a);
    const end = new THREE.Vector3(...b);
    node.position.lerpVectors(start,end,0.5);
    node.scale.set(w,start.distanceTo(end),depth);
    node.quaternion.setFromUnitVectors(up,end.sub(start).normalize());
    node.updateMatrix();
    beams.push([node.matrix.clone(),color]);
  }
  function bulb(x,y,z,r=0.024) {
    lights.push([new THREE.Matrix4().makeScale(r,r,r).setPosition(x,y,z),0xffcf81]);
  }
  function batch(items,geo,mat) {
    const mesh = new THREE.InstancedMesh(geo,mat,items.length);
    items.forEach(([matrix,color],i) => {
      mesh.setMatrixAt(i,matrix);
      mesh.setColorAt(i,new THREE.Color(color));
    });
    mesh.receiveShadow = mesh.castShadow = !mat.isMeshBasicMaterial;
    scene.add(mesh);
  }

  const ice = document.createElement('canvas');
  ice.width = ice.height = 512;
  const ctx = ice.getContext('2d');
  const dusk = ctx.createLinearGradient(0,0,350,512);
  dusk.addColorStop(0,'#83a3c6');
  dusk.addColorStop(0.52,'#d7e8f4');
  dusk.addColorStop(1,'#93b7d0');
  ctx.fillStyle = dusk;
  ctx.fillRect(0,0,512,512);
  ctx.strokeStyle = 'rgba(255,255,255,0.32)';
  for (let i=0;i<130;i++) {
    ctx.beginPath();
    ctx.arc(i*79%512,i*47%512,35+i%85,i*2.7,i*2.7+1.65);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(200,88,123,0.46)';
  ctx.font = '44px serif';
  for (const [x,y] of [[85,240],[310,91],[384,340],[152,427],[241,182],[172,105]]) ctx.fillText('♥',x,y);
  const iceMap = new THREE.CanvasTexture(ice);
  iceMap.colorSpace = THREE.SRGBColorSpace;
  box(scene,0x93afc7,[3.46,0.048,3.55],[0.45,0.024,0.38]);
  scene.add(makeMesh(new THREE.PlaneGeometry(3.43,3.52),clayMat(0xffffff,{map:iceMap,roughness:0.31}),
    {pos:[0.45,0.05,0.38],rot:[-Math.PI/2,0,0],cast:false}));
  box(scene,0x24425c,[0.95,0.05,4.35],[-1.77,0.02,0]);
  for(let i=0;i<28;i++) {
    const x=-2.16+(i*0.37)%0.73, z=-2+i*0.145;
    beam([x,0.049,z],[x+0.12,0.049,z],0.009,i%3?0x537a92:0xe9b58e,0.014);
  }
  // Cable-stayed western bypass in the distance.
  for(const z of [-1.47,1.08]) {
    for(const side of [-1,1]) beam([-2.03+side*0.115,0.05,z],[-2.03+side*0.034,1.18,z],0.045,0xa5abb9);
    for(let i=-3;i<=3;i++) if(i) beam([-2.0,1.13,z],[-2.0,0.42,z+i*0.22],0.011,0xb6bed0);
  }
  beam([-2.03,0.4,-2.14],[-2.03,0.4,2.1],0.15,0x9194a2,0.065);
  for(let i=0;i<16;i++) bulb(-1.96,0.455,-2.04+0.269*i,0.015);

  const timber=0xad542e, honey=0xd88043;
  function rail(x,z,endX,endZ) {
    for(let i=0;i<4;i++) {
      const y=0.085+i*0.062;
      beam([x,y,z],[endX,y,endZ],0.045,i%2?honey:timber,0.043);
    }
    for(let i=0;i<=8;i++) {
      const px=x+(endX-x)*i/8,pz=z+(endZ-z)*i/8;
      beam([px,0.04,pz],[px,0.31,pz],0.048,timber);
    }
  }
  rail(-1.27,-1.34,-1.27,2.12);
  rail(2.16,-1.34,2.16,2.12);
  rail(-1.27,2.12,2.16,2.12);
  const center=0.4;
  box(scene,timber,[1.78,0.12,0.64],[center,1.04,-1.69]);
  for(const side of [-1,1]) {
    for(let i=0;i<8;i++){
      const height=(8-i)*0.127;
      box(scene,i%2?timber:honey,[0.124,height,0.62],[center+side*(0.95+i*0.122),height/2,-1.69],0.009);
    }
    for(const z of [-2,-1.38]) {
      const x=center+side*0.86;
      beam([x,0.04,z],[x,1.54,z],0.072,timber);
      for(let j=0;j<7;j++){
        const y=1.09+j*0.074;
        beam([x,y,z],[x+side*1.01,y-1.024,z],0.044,honey,0.048);
      }
    }
  }
  for(const z of [-2,-1.38]) {
    for(let i=0;i<7;i++) beam([-0.49,1.09+i*0.074,z],[1.29,1.09+i*0.074,z],0.046,honey);
    beam([center,1.05,z],[center,1.56,z],0.046,timber);
  }
  const sign=document.createElement('canvas');
  sign.width=512;sign.height=84;
  const pen=sign.getContext('2d');
  pen.fillStyle='#542423';pen.fillRect(0,0,512,84);
  pen.fillStyle='#fff3dd';pen.shadowColor='#ff5573';pen.shadowBlur=14;
  pen.font='bold 59px sans-serif';pen.textAlign='center';pen.fillText('КАТОК У МОРЯ',256,64);
  const map=new THREE.CanvasTexture(sign);
  map.colorSpace=THREE.SRGBColorSpace;
  scene.add(makeMesh(new THREE.PlaneGeometry(1.52,0.25),new THREE.MeshBasicMaterial({map}),
    {pos:[center,1.31,-1.335],cast:false}));
  for(let i=0;i<13;i++) bulb(-0.41+i*0.135,0.966,-1.39);

  function grove(x,z,r,h) {
    const bark=0x59413c;
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5,b=(i+1)*Math.PI/5;
      for(let j=0;j<4;j++){
        const y=0.09+j*0.068;
        beam([x+r*Math.cos(a),y,z+r*Math.sin(a)],[x+r*Math.cos(b),y,z+r*Math.sin(b)],0.042,j%2?honey:timber);
      }
    }
    scene.add(makeMesh(new THREE.CylinderGeometry(r*0.94,r*0.94,0.07,10),clayMat(0xe4edf7),{pos:[x,0.265,z]}));
    for(let i=0;i<3;i++){
      const tx=x+(i-1)*r*0.48,tz=z+(i%2)*0.06;
      const top=h*(i===1?1:0.82);
      beam([tx,0.29,tz],[tx+(i-1)*0.09,top,tz],0.032,bark);
      for(let j=0;j<8;j++){
        const a=j*2.4+i, y=top*(0.43+j*0.063), bx=tx+(i-1)*0.09*(y-0.29)/(top-0.29);
        const dx=Math.cos(a)*r*0.85,dz=Math.sin(a)*r*0.85;
        beam([bx,y,tz],[bx+dx,y+0.27,tz+dz],0.018,bark);
        beam([bx+dx*0.6,y+0.162,tz+dz*0.6],[bx+dx*0.58,y+0.34,tz+dz*0.58],0.01,bark);
        if(j%2===0) bulb(bx+dx,y+0.27,tz+dz);
      }
    }
  }
  grove(-0.87,-0.83,0.285,2.35);
  grove(0.5,0.41,0.173,1.62);
  for(const [x,z] of [[-1.27,1.57],[2.16,-1.1],[-1.27,-1.1]]) beam([x,0.04,z],[x,2.07,z],0.034,0x55403a);
  const f1=buildFairyLights([[-1.27,2.04,-1.1],[0.35,1.81,-1.1],[2.16,2.04,-1.1]],0xffc674);
  const f2=buildFairyLights([[-1.27,2.04,1.57],[0.35,1.74,0.29],[2.16,2.04,-1.1]],0xffdc9e);
  scene.add(f1.group,f2.group);
  batch(beams,new THREE.BoxGeometry(1,1,1),clayMat(0xffffff));
  batch(lights,new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial());

  // Anton & Dima skating together + extra skater
  const couple = buildCouple({
    antonPos: [-0.3, 0.05, 0],
    dimaPos: [0.3, 0.05, 0],
    antonRotY: 0.22,
    dimaRotY: -0.22,
    pose: 'skating',
    outdoor: true,
    cupColor: null,
  });
  scene.add(couple.group);

  const skater = buildStylizedCharacter({ sweaterColor: 0xe28ea6, scarfColor: 0xf7efe4, beanieColor: 0x7688b8, pose: 'skating' });
  scene.add(skater.root);

  // A shared clock keeps the solo skater on the opposite stretch, even after tab suspension.
  // The side-by-side pair follows the normal to the curve rather than facing the centre.
  const glide = (root, a, solo) => {
    const x = 0.5 + 0.91 * Math.cos(a) + 0.055 * Math.sin(2*a);
    const z = 0.41 + 0.93 * Math.sin(a) + 0.03 * Math.cos(2*a);
    const dx = -0.91 * Math.sin(a) + 0.11 * Math.cos(2*a);
    const dz = 0.93 * Math.cos(a) - 0.06 * Math.sin(2*a);
    // The solo skater cuts across the long bends instead of tracing the pair's tracks.
    const drift = solo ? 0.16 * Math.sin(3*a) : 0;
    const cut = solo ? 0.25 * Math.sin(a) ** 3 : 0;
    root.position.set(x + drift, solo ? 0.05 : 0, z - cut);
    root.rotation.y = Math.atan2(dx + (solo ? 0.48 * Math.cos(3*a) : 0),
      dz - (solo ? 0.75 * Math.sin(a) ** 2 * Math.cos(a) : 0));
  };

  const snow = buildSnowSystem({ count: 120, xRange: [-2.4, 2.4], yRange: [0.08, 3.4], zRange: [-2.4, 2.4] });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t) => {
        f1.update(t);
        f2.update(t + 1.2);
        const a = t * 0.68 + 0.17 * Math.sin(t * 1.36);
        glide(couple.group, a, false);
        couple.midPos.set(couple.group.position.x, 1.18, couple.group.position.z);
        skateStride(skater, t + 1.4);
        glide(skater.root, a + Math.PI + 0.28 * Math.cos(a), true);
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 3. НОВАЯ ГОЛЛАНДИЯ И «БУТЫЛКА» (#593534) — Refs: newholland_winter_1.jpg, newholland_winter_2.jpg
// Curved two-story red-brick Butylka ring, snowy zinc roof, central Xmas tree in circular snowy ring, spoke lights & firepit
// ---------------------------------------------------------------------------
function buildNewHolland() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#593534', {
    warmColor: 0xffa054,
    warmIntensity: 1.9,
    warmPos: [0.15, 1.35, 0.45],
  });

  buildClayShell(scene, {
    floorColor: 0x4b3f44,
    outdoor: true,
  });

  // Snowy circular stone plaza inside "Бутылка" courtyard
  scene.add(
    makeMesh(new THREE.CylinderGeometry(1.88, 1.94, 0.04, 36), clayMat(0xd6dce8, { roughness: 0.9 }), { pos: [0.1, 0.02, 0.2] })
  );

  // Curved 5-bay red-brick arc of «Бутылка» with snowy zinc sloped roofs & warm lit windows!
  const brickMat = clayMat(0xffffff, {
    map: getBrickWallAOMap({ brickHex: '#9c4c3a', mortarHex: '#522c26', cornerHex: '#2f1916' }),
    roughness: 0.82,
  });
  const winGlow = glowMat(0xffd27a, 1.55);
  const zincRoof = clayMat(0x5d6b7d, { roughness: 0.55 });
  const snowTrim = clayMat(0xeaf0fa, { roughness: 0.88 });

  for (let i = 0; i < 5; i++) {
    const bay = new THREE.Group();
    const angle = (i - 2) * 0.24;
    bay.position.set(-1.68 + i * 0.86, 0, -1.78 + Math.abs(i - 2) * 0.22);
    bay.rotation.y = angle;
    bay.add(
      makeMesh(roundedBox(0.86, 1.92, 0.34, 0.06), brickMat, { pos: [0, 0.96, 0] }),
      // Snowy zinc sloped roof eaves + tiny chimney
      makeMesh(roundedBox(0.94, 0.24, 0.46, 0.04), zincRoof, { pos: [0, 2.02, -0.02], rot: [0.22, 0, 0] }),
      makeMesh(roundedBox(0.96, 0.06, 0.46, 0.02), snowTrim, { pos: [0, 2.15, -0.02], rot: [0.22, 0, 0] }),
      // Warm ground & second floor glowing windows
      makeMesh(roundedBox(0.32, 0.52, 0.05, 0.03), winGlow, { pos: [0, 0.62, 0.165], cast: false }),
      makeMesh(roundedBox(0.32, 0.46, 0.05, 0.03), winGlow, { pos: [0, 1.38, 0.165], cast: false })
    );
    scene.add(bay);
  }

  // Snowy market stalls along the inner courtyard brick arc (newholland_winter_1.jpg)
  for (const [bx, bz, ry] of [[-1.12, -1.18, 0.38], [1.22, -1.1, -0.38]]) {
    const booth = new THREE.Group();
    booth.position.set(bx, 0, bz);
    booth.rotation.y = ry;
    addContactShadow(booth, 0.78, 0.56, 0.004, 'rect', 0.5);
    booth.add(
      makeMesh(roundedBox(0.68, 0.56, 0.42, 0.04), clayMat(0x885c42), { pos: [0, 0.28, 0] }),
      makeMesh(roundedBox(0.56, 0.26, 0.04, 0.02), glowMat(0xffe09a, 1.45), { pos: [0, 0.68, 0.16], cast: false }),
      makeMesh(roundedBox(0.76, 0.1, 0.52, 0.03), snowTrim, { pos: [0, 0.92, 0], rot: [0.16, 0, 0] })
    );
    scene.add(booth);
  }

  // Central courtyard Christmas tree inside circular snowy iron fence ring + radiating spoke garlands!
  const treeIsland = new THREE.Group();
  treeIsland.position.set(0.08, 0.04, -0.22);
  addContactShadow(treeIsland, 1.35, 1.35, 0.004, 'circle', 0.6);
  treeIsland.add(
    makeMesh(new THREE.CylinderGeometry(0.64, 0.66, 0.06, 26), snowTrim, { pos: [0, 0.03, 0] }),
    makeMesh(new THREE.TorusGeometry(0.62, 0.025, 8, 28), clayMat(0x2c3038), { pos: [0, 0.14, 0], rot: [Math.PI / 2, 0, 0] }),
    makeMesh(new THREE.ConeGeometry(0.54, 1.05, 18), clayMat(0x3a6a4d), { pos: [0, 0.68, 0] }),
    makeMesh(new THREE.ConeGeometry(0.4, 0.85, 18), clayMat(0x4a7d5e), { pos: [0, 1.22, 0] }),
    makeMesh(new THREE.ConeGeometry(0.24, 0.6, 16), clayMat(0x5a8d6e), { pos: [0, 1.65, 0] }),
    buildMoravianStar([0, 2.02, 0], 0.14, 0xffe49e)
  );
  // Chase warm lights around the three tiers without adding a light per bulb.
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.037, 8, 6),
    new THREE.MeshBasicMaterial(), 48);
  const bulb = new THREE.Object3D();
  const gold = new THREE.Color();
  for (let i = 0; i < bulbs.count; i++) {
    const tier = Math.floor(i / 16);
    const angle = i * Math.PI / 8;
    const radius = [0.49, 0.37, 0.225][tier];
    bulb.position.set(radius * Math.cos(angle), [0.29, 0.9, 1.43][tier] + 0.025 * Math.cos(angle * 4), radius * Math.sin(angle));
    bulb.updateMatrix();
    bulbs.setMatrixAt(i, bulb.matrix);
  }
  bulbs.userData.animate = t => {
    for (let i = 0; i < bulbs.count; i++) {
      const pulse = 0.55 + 0.45 * Math.sin(i * Math.PI / 4 - 3 * t + Math.floor(i / 16));
      bulbs.setColorAt(i, gold.setRGB(0.45 + pulse, 0.13 + 0.85*pulse, 0.03 + 0.4*pulse));
    }
    bulbs.instanceColor.needsUpdate = true;
  };
  treeIsland.add(bulbs);
  scene.add(treeIsland);

  const spokes = [];
  for (let s = 0; s < 5; s++) {
    const ax = -1.6 + s * 0.82;
    const fl = buildFairyLights([[0.08, 1.85, -0.22], [(ax + 0.08) * 0.5, 1.72, -0.95], [ax, 1.98, -1.68]], 0xffd582);
    scene.add(fl.group);
    spokes.push(fl);
  }

  // Foreground stone firepit with glowing warm logs & flickering flames + Anton & Dima
  const pit = new THREE.Group();
  pit.position.set(0.15, 0.04, 1.08);
  addContactShadow(pit, 1.0, 1.0, 0.006, 'circle', 0.65);
  pit.add(
    makeMesh(new THREE.TorusGeometry(0.36, 0.095, 14, 24), clayMat(0x6d666c, { roughness: 0.84 }), { pos: [0, 0.1, 0], rot: [Math.PI / 2, 0, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 18), glowMat(0xff6b35, 1.45), { pos: [0, 0.07, 0], cast: false })
  );
  const flame1 = makeMesh(new THREE.ConeGeometry(0.14, 0.38, 12), glowMat(0xff9b42, 2.2), { pos: [0, 0.28, 0], cast: false });
  const flame2 = makeMesh(new THREE.ConeGeometry(0.1, 0.28, 12), glowMat(0xffe073, 2.4), { pos: [0.05, 0.24, -0.04], cast: false });
  pit.add(flame1, flame2);
  scene.add(pit);
  const sparks = new THREE.InstancedMesh(new THREE.SphereGeometry(0.019, 6, 4), glowMat(0xffb64e, 2), 14);
  const spark = new THREE.Object3D();
  sparks.frustumCulled = false;
  pit.add(sparks);
  pit.userData.animate = t => {
    for (let i = 0; i < sparks.count; i++) {
      const u = (t * (0.55 + 0.08 * (i % 4)) + i / sparks.count) % 1;
      spark.position.set(0.1 * Math.sin(7*u + i) + 0.26*u*u, 0.34 + u, 0.1 * Math.cos(i));
      spark.scale.setScalar(1 - u);
      spark.updateMatrix();
      sparks.setMatrixAt(i, spark.matrix);
    }
    sparks.instanceMatrix.needsUpdate = true;
  };

  const couple = buildCouple({
    antonPos: [-0.46, 0.04, 1.25],
    antonRotY: 0.82,
    dimaPos: [0.76, 0.04, 1.25],
    dimaRotY: -0.82,
    pose: 'standing',
    outdoor: true,
    cupColor: 0xc95555,
  });
  scene.add(couple.group);

  // Detail layer: iconic glowing Moravian stars + New Holland neon seagull arch gateway (newholland_winter_2.jpg)
  const arch = new THREE.Group();
  arch.position.set(1.42, 0, 1.45);
  arch.rotation.y = -0.58;
  const iron = clayMat(0x2d3036);
  arch.add(
    makeMesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 8), iron, { pos: [-0.46, 0.78, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 8), iron, { pos: [0.46, 0.78, 0] }),
    makeMesh(roundedBox(1.06, 0.34, 0.05, 0.02), iron, { pos: [0, 1.52, 0] }),
    makeMesh(new THREE.TorusGeometry(0.15, 0.018, 8, 22), glowMat(0xffe8b0, 1.85), { pos: [0, 1.52, 0.03], cast: false }),
    buildMoravianStar([-1.25, 2.08, -0.45], 0.13, 0xffe4a0),
    buildMoravianStar([1.35, 2.04, -0.4], 0.13, 0xffe4a0)
  );
  detailGroup.add(arch);

  const snow = buildSnowSystem({ count: 115, xRange: [-2.4, 2.4], yRange: [0.08, 3.4], zRange: [-2.4, 2.4] });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t) => {
        for (const fl of spokes) fl.update(t);
        lights.warm.intensity = 1.9 + Math.sin(t * 8.5) * 0.3;
        flame1.scale.set(1 + Math.sin(t * 9) * 0.12, 1 + Math.cos(t * 11) * 0.18, 1);
        flame2.scale.set(1 + Math.cos(t * 10) * 0.14, 1 + Math.sin(t * 12) * 0.2, 1);
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 4. COFFEE 22 / 22 BISTRO (#5B4738) — Refs: coffee22_tm_1.jpg, coffee22_tm_2.jpg
// Warm oak panelling + orb sconces + green corduroy bench, aged plaster windows w/ potted sills, fluted column pedestal table
// ---------------------------------------------------------------------------
function buildCoffee22() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#5B4738', {
    warmColor: 0xffc682,
    warmIntensity: 1.8,
    warmPos: [0.55, 1.75, -0.95],
  });

  const plasterLeft = getConcretePlasterAOMap({
    baseHex: '#8d7d67',
    mottleHex: '#6a5d4b',
    cornerHex: '#35281c',
    warmSpots: [{ u: 0.48, v: 0.45, r: 0.34, color: '#ffe0a2', alpha: 0.28 }],
  });
  const oakRight = getWoodPanelWallAOMap({
    woodHex: '#9a6838',
    seamHex: '#59371a',
    cornerHex: '#352212',
    warmSpots: [
      { u: 0.26, v: 0.62, r: 0.26, color: '#ffdf9a', alpha: 0.45 },
      { u: 0.72, v: 0.62, r: 0.26, color: '#ffdf9a', alpha: 0.45 },
    ],
  });

  buildClayShell(scene, {
    floorColor: 0x7b6d62,
    leftWallMap: plasterLeft,
    rightWallMap: oakRight,
    seamColor: 0x563e2c,
    cornerAOColor: '#34241a',
    trimColor: 0x45352b,
  });

  // Two deep recessed dark-slate framed windows with sill plants & slatted radiators below (coffee22_tm_1.jpg)
  for (const wz of [-0.62, 1.02]) {
    scene.add(
      buildRecessedWindow({
        pos: [-1.96, 1.54, wz],
        rotY: 0,
        width: 1.08,
        height: 1.44,
        frameColor: 0x26262a,
        vistaTheme: 'spb_street',
      }),
      makeMesh(roundedBox(0.14, 0.54, 0.96, 0.02), clayMat(0xada498, { roughness: 0.7 }), { pos: [-1.88, 0.34, wz] })
    );
  }

  // Right oak-panel wall glowing frosted sphere sconces + sage-green corduroy banquette (coffee22_tm_1.jpg)
  for (const sx of [-1.05, 0.28]) {
    scene.add(makeMesh(new THREE.SphereGeometry(0.12, 16, 14), glowMat(0xfff1d6, 1.9), { pos: [sx, 1.78, -1.91], cast: false }));
  }
  const bench = new THREE.Group();
  bench.position.set(-0.68, 0, -1.68);
  addContactShadow(bench, 1.95, 0.68, 0.004, 'rect', 0.62);
  bench.add(
    makeMesh(roundedBox(1.88, 0.36, 0.56, 0.04), clayMat(0x885c32), { pos: [0, 0.18, 0] }),
    makeMesh(roundedBox(1.84, 0.12, 0.52, 0.04), clayMat(0x5f6b56, { roughness: 0.88 }), { pos: [0, 0.41, 0.02] }),
    makeMesh(roundedBox(1.84, 0.38, 0.12, 0.04), clayMat(0x5f6b56, { roughness: 0.88 }), { pos: [0, 0.62, -0.2] })
  );
  scene.add(bench);

  // Back-right oak wine & coffee bar with lit glassware shelves & horizontal brass bar pendant (coffee22_tm_2.jpg)
  addContactShadow(scene, 1.52, 0.78, 0.004, 'rect', 0.65);
  scene.add(
    makeMesh(roundedBox(1.42, 0.74, 0.6, 0.06), clayMat(0x8c5c32, { roughness: 0.62 }), { pos: [1.32, 0.37, -1.36] }),
    makeMesh(roundedBox(1.38, 0.05, 0.24, 0.02), clayMat(0x9b6b3e), { pos: [1.32, 1.56, -1.88] }),
    makeMesh(roundedBox(1.38, 0.05, 0.24, 0.02), clayMat(0x9b6b3e), { pos: [1.32, 1.94, -1.88] }),
    buildEspressoMachine([1.0, 0.74, -1.34], 0x2f2d32),
    buildLinearPendant([1.32, 1.72, -1.42], 1.18, 0)
  );
  for (let i = 0; i < 4; i++) {
    scene.add(makeMesh(new THREE.CylinderGeometry(0.036, 0.038, 0.19, 10), glassMat(0xd49654, { opacity: 0.75 }), { pos: [0.85 + i * 0.28, 1.68, -1.88] }));
  }
  const barista = buildStylizedCharacter({ sweaterColor: 0x454d46, apronColor: 0xebe0d4, pose: 'standing' });
  barista.root.position.set(1.12, 0, -1.82);
  serviceShift(barista, 0.58, 0.97, 2);
  scene.add(barista.root);
  const steam = buildSteamSystem([1.02, 1.18, -1.28], 5);
  scene.add(steam.group);

  // Signature Coffee 22 fluted cream stone pedestal table + wildflower vase + cane chairs (coffee22_tm_2.jpg!)
  const tableG = new THREE.Group();
  tableG.position.set(0.25, 0, 0.56);
  addContactShadow(tableG, 1.28, 1.28, 0.004, 'circle', 0.72);
  const stoneMat = clayMat(0xdfd3c2, { roughness: 0.52 });
  tableG.add(makeMesh(new THREE.CylinderGeometry(0.54, 0.52, 0.06, 32), stoneMat, { pos: [0, 0.55, 0] }));
  tableG.add(makeMesh(new THREE.CylinderGeometry(0.21, 0.22, 0.52, 24), stoneMat, { pos: [0, 0.26, 0] }));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    tableG.add(makeMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 8), stoneMat, { pos: [Math.cos(a) * 0.21, 0.26, Math.sin(a) * 0.21] }));
  }
  // Wildflower clear vase in center of table
  tableG.add(
    makeMesh(new THREE.CylinderGeometry(0.055, 0.048, 0.14, 14), glassMat(0xffffff, { opacity: 0.45 }), { pos: [0, 0.65, 0] }),
    makeMesh(new THREE.SphereGeometry(0.085, 10, 10), clayMat(0xe8a89a), { pos: [-0.03, 0.78, 0.02], scale: [1, 0.8, 1] }),
    makeMesh(new THREE.SphereGeometry(0.075, 10, 10), clayMat(0x6e946c), { pos: [0.04, 0.77, -0.02], scale: [1, 0.85, 1] })
  );
  scene.add(tableG);
  scene.add(
    buildPlatedFood([0.04, 0.58, 0.56], 'latte', 0.11),
    makeMesh(new THREE.CylinderGeometry(0.05, 0.022, 0.15, 14), glassMat(0xa8384d, { opacity: 0.85 }), { pos: [0.46, 0.66, 0.56] })
  );

  // Black-framed cane chairs & Anton + Dima
  scene.add(
    buildPlushChair([-0.46, 0, 0.56], Math.PI / 2, 0xc99c62, 0x262428),
    buildPlushChair([0.96, 0, 0.56], -Math.PI / 2, 0xc99c62, 0x262428)
  );
  const couple = buildCouple({ antonPos: [-0.43, 0, 0.56], dimaPos: [0.93, 0, 0.56], cupColor: 0xf4e8da });
  scene.add(couple.group);

  scene.add(
    buildPendantLamp([0.25, 2.38, 0.56], { shadeColor: 0xe8ded0, glowColor: 0xffe4aa }),
    buildSculptedPlant([1.76, 0, 1.54], { potColor: 0x8a6d56, leafColor: 0x528258 })
  );

  detailGroup.add(
    makeMesh(new THREE.SphereGeometry(0.16, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), glassMat(0xdce6ea, { opacity: 0.42 }), {
      pos: [1.56, 0.74, -1.28],
    }),
    buildFramedArt([-1.98, 1.98, 0.2], Math.PI / 2, 0.44, 0.56, 0x3b3530, 'coffee_print')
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
    extraUpdates: [
      (t) => {
        steam.update(t);
        barista.rightArmGroup.rotation.x = Math.sin(t * 2.4) * 0.32;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 5. «ПОДПИСНЫЕ ИЗДАНИЯ» + «ДЖО» (#4B3B3A) — Ref: podpisnye_1.jpg
// Black/cream diamond checker floor, dark 2-story shelves + ladder, burgundy elevator + gold grille, Prussian blue tiled counter, Art-Deco octagonal lanterns
// ---------------------------------------------------------------------------
function articulatedArm(arm, side) {
  const [sleeve, hand] = arm.children;
  sleeve.visible = false;
  const upper = makeMesh(new THREE.CylinderGeometry(0.045, 0.047, 1, 12), sleeve.material);
  const lower = makeMesh(new THREE.CylinderGeometry(0.038, 0.045, 1, 12), sleeve.material);
  const joint = makeMesh(new THREE.SphereGeometry(0.045, 12, 10), sleeve.material);
  arm.add(upper, lower, joint);
  const up = new THREE.Vector3(0, 1, 0);
  const origin = new THREE.Vector3();
  const bend = new THREE.Vector3();
  const axis = new THREE.Vector3();
  function link(mesh, from, to) {
    axis.subVectors(to, from);
    mesh.scale.y = axis.length();
    mesh.position.lerpVectors(from, to, 0.5);
    mesh.quaternion.setFromUnitVectors(up, axis.normalize());
  }
  const rest = hand.position.clone();
  return (target, amount = 1) => {
    hand.position.lerpVectors(rest, target, amount);
    // Bend the elbow outwards and down while keeping both sleeve segments connected.
    axis.copy(hand.position).normalize();
    bend.set(side * 0.48, -1, -0.2);
    bend.addScaledVector(axis, -bend.dot(axis)).normalize();
    joint.position.copy(hand.position).multiplyScalar(0.5)
      .addScaledVector(bend, Math.sqrt(Math.max(0, 0.18 ** 2 - hand.position.lengthSq() / 4)));
    link(upper, origin, joint.position);
    link(lower, joint.position, hand.position);
  };
}

function buildPodpisnye() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#4B3B3A', {
    warmColor: 0xffca84,
    warmIntensity: 1.8,
  });

  buildClayShell(scene, {
    floorMap: getCheckerFloorTex({ lightHex: '#dfd3c1', darkHex: '#35323a', cornerHex: '#22181a' }),
    leftWallColor: 0x8c857d,
    rightWallColor: 0xa1998f,
    seamColor: 0x625a54,
    cornerAOColor: '#2c2220',
    trimColor: 0x363438,
    leftWarmSpots: [{ u: 0.5, v: 0.65, r: 0.4, color: '#ffd996', alpha: 0.32 }],
    rightWarmSpots: [{ u: 0.45, v: 0.65, r: 0.4, color: '#ffd996', alpha: 0.36 }],
  });

  const darkShelfMat = clayMat(0x2d3238, { roughness: 0.68 });
  const bookPalette = [0xc9645a, 0x5c80aa, 0xdfa956, 0x5e8d6d, 0x9b71a8, 0xebd9be];

  // Tall dark charcoal bookcases + 2nd story mezzanine rail + rolling ladder (podpisnye_1.jpg!)
  function addBookcase(pos, rotY, width = 1.65) {
    const g = new THREE.Group();
    g.position.set(...pos);
    g.rotation.y = rotY;
    addContactShadow(g, width + 0.25, 0.55, 0.004, 'rect', 0.6);
    g.add(makeMesh(roundedBox(width, 2.38, 0.3, 0.05), darkShelfMat, { pos: [0, 1.19, 0] }));
    for (let row = 0; row < 4; row++) {
      const y = 0.16 + row * 0.51;
      box(g, darkShelfMat, [1.65, 0.043, 0.23], [0, y, 0.21]);
      g.add(buildBookCluster([-0.09, y+0.022, 0.2], 12, bookPalette));
      if (row !== 1) g.add(buildBookCluster([-0.71, y+0.022, 0.2], 9, bookPalette));
    }
    scene.add(g);
  }
  addBookcase([-1.82, 0, -0.25], Math.PI / 2, 1.68);
  // Mezzanine balcony floor edge & angled dark rolling ladder
  scene.add(
    makeMesh(roundedBox(0.55, 0.09, 2.25, 0.03), darkShelfMat, { pos: [-1.72, 1.68, -0.4] }),
    makeMesh(roundedBox(0.045, 2.05, 0.045, 0.015), darkShelfMat, { pos: [-1.42, 0.96, -0.95], rot: [0, 0, -0.22] }),
    makeMesh(roundedBox(0.045, 2.05, 0.045, 0.015), darkShelfMat, { pos: [-1.42, 0.96, -0.65], rot: [0, 0, -0.22] })
  );

  // Iconic deep terracotta-burgundy elevator accent block + golden Art-Deco sunburst grille (podpisnye_1.jpg!)
  const elev = new THREE.Group();
  elev.position.set(-0.78, 0, -1.68);
  addContactShadow(elev, 1.25, 0.65, 0.004, 'rect', 0.65);
  const burgundy = clayMat(0x8b3432);
  const brass = clayMat(0xeab760, { metalness: 0.32 });
  box(elev, burgundy, [1.22, 2.36, 0.09], [0, 1.18, -0.21]);
  box(elev, 0x774129, [0.8, 1.75, 0.04], [0, 0.88, -0.14]);
  box(elev, glowMat(0xffd28c, 0.84), [0.62, 1.28, 0.025], [0, 1.06, -0.108]);
  box(elev, brass, [0.78, 0.06, 0.45], [0, 0.035, 0.055]);
  box(elev, brass, [0.75, 0.04, 0.05], [0, 0.69, -0.05]);
  box(elev, burgundy, [1.25, 0.57, 0.52], [0, 2.06, 0]);
  box(elev, brass, [0.88, 0.08, 0.04], [0, 1.84, 0.27]);
  const indicator = box(elev, glowMat(0xffcb76, 1), [0.24, 0.12, 0.04], [0, 2.07, 0.27]);
  const opening = t => THREE.MathUtils.smoothstep(Math.sin(1.16*t), -0.46, 0.52);
  indicator.userData.animate = t => { indicator.material.emissiveIntensity = 0.1 + 2 * opening(t); };
  for (const side of [-1, 1]) {
    box(elev, burgundy, [0.245, 1.8, 0.48], [side * 0.495, 0.9, 0]);
    box(elev, brass, [0.035, 1.76, 0.04], [side * 0.39, 0.88, 0.256]);
    const door = box(elev, 0x542531, [0.37, 1.72, 0.048], [side * 0.187, 0.91, 0.185]);
    for (const x of [-0.14, 0, 0.14]) box(door, brass, [0.019, 1.66, 0.018], [x, 0, 0.026]);
    door.userData.animate = t => { door.position.x = side * (0.187 + 0.18 * opening(t)); door.scale.x = 1 - 0.9 * opening(t); };
  }
  scene.add(elev);

  // Tall windowed Liteiny wall panels on right wall
  scene.add(
    buildRecessedWindow({ pos: [0.85, 1.54, -1.96], rotY: -Math.PI / 2, width: 1.75, height: 1.42, frameColor: 0x36363c, vistaTheme: 'spb_street' })
  );

  // Curved Prussian-blue vertical ceramic tile pastry/book counter island (podpisnye_1.jpg center island!)
  const counter = new THREE.Group();
  counter.position.set(1.08, 0, -0.95);
  addContactShadow(counter, 1.65, 0.78, 0.004, 'rect', 0.65);
  counter.add(
    makeMesh(roundedBox(1.52, 0.72, 0.56, 0.14), clayMat(0x2f4d62, { roughness: 0.52 }), { pos: [0, 0.36, 0] }),
    makeMesh(roundedBox(1.58, 0.06, 0.62, 0.03), clayMat(0xbc8c5c, { roughness: 0.56 }), { pos: [0, 0.74, 0] }),
    buildBookCluster([-0.48, 0.77, 0.08], 6, bookPalette)
  );
  scene.add(counter);
  scene.add(
    buildPlatedFood([1.48, 0.77, -0.92], 'buns', 0.12),
    makeMesh(new THREE.SphereGeometry(0.16, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), glassMat(0xffffff, { opacity: 0.36 }), {
      pos: [1.48, 0.77, -0.92],
    })
  );
  const barista = buildStylizedCharacter({ sweaterColor: 0x456b56, apronColor: 0xf4e8d8, pose: 'standing' });
  barista.root.position.set(1.22, 0, -1.48);
  scene.add(barista.root);

  // Two tiered octagonal glowing Art-Deco lantern chandeliers (podpisnye_1.jpg signature lighting!)
  scene.add(buildArtDecoChandelier([-0.72, 2.58, 0.64], 0.35), buildArtDecoChandelier([1.38, 2.58, -0.4], 0.35));

  // Cozy coffee table + Anton & Dima reading with coffee & books
  scene.add(buildCurvedTable([0.2, 0, 0.72], { radius: 0.48, height: 0.54, topColor: 0xd9b892, legColor: 0x5c4234 }));
  scene.add(buildPlatedFood([0.04, 0.57, 0.72], 'latte', 0.11));
  scene.add(buildPlushChair([-0.46, 0, 0.72], Math.PI / 2, 0x4e7060, 0x3b3432), buildPlushChair([0.86, 0, 0.72], -Math.PI / 2, 0xa8554e, 0x3b3432));
  const couple = buildCouple({ antonPos: [-0.43, 0, 0.72], dimaPos: [0.83, 0, 0.72], cupColor: 0xf6eadc });
  scene.add(couple.group);

  const browser = buildStylizedCharacter({ sweaterColor: 0xb67264, pose: 'standing' });
  browser.root.position.set(-1.19, 0, 0.18);
  const book = new THREE.Group();
  browser.bodyGroup.add(book);
  const cloth = clayMat(0x196254);
  const paper = clayMat(0xffedc5);
  box(book, cloth, [0.046, 0.214, 0.018], [0, 0, 0], 0.008);

  // The covers and their page blocks rotate about the spine. Each grip is
  // expressed in cover coordinates, so it travels with the book even on return.
  const sides = [-1, 1].map(side => {
    const cover = new THREE.Group();
    cover.position.x = side * 0.021;
    book.add(cover);
    box(cover, cloth, [0.147, 0.214, 0.01], [side * 0.0735, 0, 0], 0.004);
    box(cover, paper, [0.14, 0.202, 0.014], [side * 0.07, 0, -0.011], 0.004);
    const arm = side < 0 ? browser.leftArm : browser.rightArmGroup;
    return { side, cover, arm, pose: articulatedArm(arm, side) };
  });
  const page = new THREE.Group();
  book.add(page);
  box(page, paper, [0.15, 0.193, 0.003], [0.075, 0, 0], 0.001);
  const grip = new THREE.Vector3();
  const ease = THREE.MathUtils.smoothstep;
  book.userData.animate = t => {
    const u = t % 10;
    const phase = Math.min(u, 10 - u);
    const reach = ease(phase, 0.2, 1.05);
    const pull = ease(phase, 1.1, 2.05);
    const turn = ease(phase, 2.04, 3.25);
    const open = ease(phase, 2.85, 3.8);
    const flip = ease(u, 4.38, 5.42);
    // Step clear before lowering the spine past the lip of the shelf.
    const step = ease(phase, 1.16, 2.03);
    browser.root.position.x = -1.19 + 0.115 * step;
    browser.legs.forEach((leg, i) => {
      const foot = ease(phase, 1.16 + i * 0.43, 1.6 + i * 0.43);
      leg.rotation.x = (foot - step) * 0.33;
      leg.position.y = 0.38 + 0.032 * Math.sin(Math.PI * foot);
    });
    browser.root.rotation.y = -Math.PI / 2 + 1.85 * turn;
    browser.headGroup.rotation.x = 0.12 + 0.39 * turn;
    browser.headGroup.rotation.y = 0.08 * Math.sin(t * 2.5) * turn;
    book.position.set(0, 0.799 - 0.22 * ease(phase, 1.96, 2.86) + 0.016 * ease(phase, 1.1, 1.4),
      0.439 - 0.081 * pull - 0.086 * ease(phase, 2.55, 3.18));
    book.rotation.x = 0.93 * open;
    const fold = Math.PI / 2 - 1.31 * open;
    page.visible = open > 0.98;
    page.position.z = -0.022;
    page.rotation.y = fold + flip * (Math.PI - 2 * fold);
    for (const {side, cover, arm, pose} of sides) {
      cover.rotation.y = side * fold;
      grip.set(side * 0.122, -0.066, 0.032).applyQuaternion(cover.quaternion)
        .add(cover.position).applyQuaternion(book.quaternion).add(book.position).sub(arm.position);
      pose(grip, reach);
    }
  };
  scene.add(browser.root);

  detailGroup.add(
    makeMesh(roundedBox(0.26, 0.04, 0.19, 0.012), clayMat(0xf5e9d8), { pos: [0.22, 0.6, 0.7], rot: [0, 0.25, 0] }),
    makeMesh(roundedBox(0.22, 0.036, 0.16, 0.012), clayMat(0x3b5c78), { pos: [0.29, 0.59, 0.56], rot: [0, -0.3, 0] }),
    buildSculptedPlant([1.72, 0, 1.56], { potColor: 0xb87058, scale: 0.9 })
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
    extraUpdates: [
      (t) => {
        barista.headGroup.rotation.y = Math.sin(t * 1.2) * 0.2;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 6. БЕРТГОЛЬД ЦЕНТР (#5F453B) — Ref: berthold_1.jpg
// Contrast red-brick & warm ochre facades, black iron spiral staircase to 2nd balcony with triangle pennants, large beige umbrella & disco balls
// ---------------------------------------------------------------------------
function buildBerthold() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#5F453B', {
    warmColor: 0xffcc78,
    warmIntensity: 1.8,
    warmPos: [0, 1.85, 0.15],
  });

  const brickLeft = getBrickWallAOMap({
    brickHex: '#9c5242',
    mortarHex: '#5a3832',
    cornerHex: '#2f1c18',
    warmSpots: [{ u: 0.45, v: 0.5, r: 0.35, color: '#ffcf88', alpha: 0.3 }],
  });
  buildClayShell(scene, {
    floorColor: 0x625a54,
    leftWallMap: brickLeft,
    rightWallColor: 0xc2b09a,
    seamColor: 0x70584a,
    cornerAOColor: '#362720',
    trimColor: 0x45413e,
    wallHeight: 3.1,
  });

  // Loft factory windows on left brick wall + warm doorways/windows on right ochre facade
  const winMat = glowMat(0xffe19c, 1.25);
  for (const z of [-1.05, 0.12, 1.25]) {
    scene.add(
      makeMesh(roundedBox(0.06, 0.68, 0.46, 0.025), winMat, { pos: [-1.96, 0.96, z], cast: false }),
      makeMesh(roundedBox(0.06, 0.62, 0.46, 0.025), winMat, { pos: [-1.96, 2.02, z], cast: false })
    );
  }
  for (const x of [-1.1, 0.15, 1.35]) {
    scene.add(
      makeMesh(roundedBox(0.46, 0.72, 0.06, 0.025), winMat, { pos: [x, 0.65, -1.96], cast: false }),
      makeMesh(roundedBox(0.46, 0.64, 0.06, 0.025), winMat, { pos: [x, 2.02, -1.96], cast: false })
    );
  }

  // Second-story dark iron balcony gallery along right wall + dark metal spiral staircase (berthold_1.jpg!)
  const ironMat = clayMat(0x323438, { roughness: 0.55, metalness: 0.35 });
  const plankMat = clayMat(0x8a6446);
  scene.add(
    makeMesh(roundedBox(3.45, 0.08, 0.66, 0.02), plankMat, { pos: [0.35, 1.38, -1.66] }),
    makeMesh(roundedBox(3.45, 0.04, 0.04, 0.01), ironMat, { pos: [0.35, 1.72, -1.35] })
  );
  for (let px = -1.25; px <= 1.95; px += 0.35) {
    scene.add(makeMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 8), ironMat, { pos: [px, 1.56, -1.35] }));
  }
  // Support columns & colorful triangle pennant bunting flags along balcony railing!
  for (const sx of [-1.2, 0.35, 1.9]) {
    scene.add(makeMesh(new THREE.CylinderGeometry(0.036, 0.036, 1.38, 10), ironMat, { pos: [sx, 0.69, -1.36] }));
  }
  const flags = new THREE.Group();
  scene.add(flags);
  flags.userData.animate = t => flags.children.forEach((flag, i) => {
    flag.rotation.x = Math.PI + 0.72 * Math.sin(t * 3.6 - i * 0.65);
  });
  const flagColors = [0xd45b4a, 0xe8bd52, 0x5682a6, 0x5c8f68, 0xe59066];
  for (let f = 0; f < 8; f++) {
    flags.add(
      makeMesh(new THREE.ConeGeometry(0.085, 0.22, 3), clayMat(flagColors[f % flagColors.length]), {
        pos: [-0.85 + f * 0.36, 1.62, -1.32],
        rot: [Math.PI, 0, 0],
      })
    );
  }
  // Spiral staircase in back-left courtyard corner ascending to y = 1.38
  const spiral = new THREE.Group();
  spiral.position.set(-1.35, 0, -1.25);
  spiral.add(makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 1.55, 10), ironMat, { pos: [0, 0.78, 0] }));
  for (let s = 0; s < 8; s++) {
    const sa = s * 0.65;
    spiral.add(
      makeMesh(roundedBox(0.36, 0.045, 0.16, 0.015), plankMat, {
        pos: [Math.cos(sa) * 0.2, 0.16 + s * 0.17, Math.sin(sa) * 0.2],
        rot: [0, -sa, 0],
      })
    );
  }
  scene.add(spiral);

  // Iconic giant beige outdoor courtyard umbrella over wooden cafe tables (berthold_1.jpg left)
  const umbrella = new THREE.Group();
  umbrella.position.set(-1.12, 0, 0.85);
  addContactShadow(umbrella, 1.4, 1.4, 0.004, 'circle', 0.5);
  umbrella.add(
    makeMesh(new THREE.CylinderGeometry(0.035, 0.04, 1.72, 10), clayMat(0x7c5840), { pos: [0, 0.86, 0] }),
    makeMesh(new THREE.ConeGeometry(0.88, 0.34, 14), clayMat(0xd6c4a8, { roughness: 0.78 }), { pos: [0, 1.72, 0], rot: [0.06, 0, -0.08] })
  );
  scene.add(umbrella);
  scene.add(makeMesh(roundedBox(0.88, 0.42, 0.46, 0.04), plankMat, { pos: [-0.95, 0.21, 0.65] }));

  // Crisscross courtyard fairy lights + Moravian stars + shiny silver disco ball!
  const f1 = buildFairyLights([[-1.94, 2.48, -0.5], [0, 2.15, -0.8], [1.94, 2.48, -1.6]], 0xffd584);
  const f2 = buildFairyLights([[-1.94, 2.45, 1.1], [0.1, 2.12, 0.35], [1.9, 2.45, -0.25]], 0xffd584);
  const disco = makeMesh(new THREE.SphereGeometry(0.14, 18, 14), clayMat(0xdbe2ea, { roughness: 0.14, metalness: 0.88 }), { pos: [-0.55, 2.22, -0.45] });
  // Moving reflections from the courtyard mirror ball, confined to the wall.
  const reflections = new THREE.InstancedMesh(new THREE.CircleGeometry(0.05, 10),
    new THREE.MeshBasicMaterial({ color: 0xffdda1, transparent: true, opacity: 0.56, depthWrite: false }), 16);
  const spot = new THREE.Object3D();
  reflections.frustumCulled = false;
  reflections.userData.animate = t => {
    for (let i = 0; i < reflections.count; i++) {
      const phase = 1.35 * t + i * 2.4;
      spot.position.set(0.23 + Math.cos(phase) * 1.66, 1.77 + 0.87 * Math.sin(phase + i), -1.94);
      spot.scale.set(1.45, 0.65, 1);
      spot.rotation.z = phase;
      spot.updateMatrix();
      reflections.setMatrixAt(i, spot.matrix);
    }
    reflections.instanceMatrix.needsUpdate = true;
  };
  scene.add(reflections);
  scene.add(f1.group, f2.group, disco, buildMoravianStar([0.55, 2.28, -0.45], 0.13, 0xffe4a0));

  const couple = buildCouple({
    antonPos: [-0.15, 0, 0.55],
    antonRotY: 0.72,
    dimaPos: [0.68, 0, 0.68],
    dimaRotY: -0.72,
    pose: 'standing',
    outdoor: true,
    cupColor: 0xffe4c4,
  });
  scene.add(couple.group);

  const visitor = buildStylizedCharacter({ sweaterColor: 0x7e5f92, scarfColor: 0xf2c879, beanieColor: 0xd4765e, pose: 'standing' });
  scene.add(visitor.root);

  detailGroup.add(
    buildSculptedPlant([1.68, 0, 1.48], { potColor: 0x7a6a5c, leafColor: 0x4f7d58 }),
    buildPlatedFood([-0.95, 0.42, 0.65], 'latte', 0.1)
  );

  const snow = buildSnowSystem({ count: 105, xRange: [-2.1, 2.1], yRange: [0.08, 3.3], zRange: [-2.1, 2.1] });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t, dt) => {
        f1.update(t);
        f2.update(t + 1.4);
        disco.rotation.y += dt * 0.9;
        visitor.root.position.set(0.3 + Math.sin(t * 0.45) * 0.65, 0, -0.45 + Math.cos(t * 0.45) * 0.3);
        visitor.root.rotation.y = Math.atan2(0.65 * Math.cos(t * 0.45), -0.3 * Math.sin(t * 0.45));
        const step = 0.31 * Math.sin(t * 5);
        visitor.legs[0].rotation.x = visitor.rightArmGroup.rotation.x = step;
        visitor.legs[1].rotation.x = visitor.leftArm.rotation.x = -step;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 7. TIGER LILY (#3B4D45) — Ref: tigerlily_2.jpg
// Cream plaster walls + 2 tall dark arched windows + white bell lamps + flower shop entrance corner + dark mahogany booth + burnt orange chairs + oval overhead tube
// ---------------------------------------------------------------------------
function buildTigerLily() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#3B4D45', {
    warmColor: 0xffd292,
    warmIntensity: 1.75,
  });

  const plasterLeft = getConcretePlasterAOMap({
    baseHex: '#baae9c',
    mottleHex: '#948878',
    cornerHex: '#3c4038',
    warmSpots: [{ u: 0.45, v: 0.55, r: 0.38, color: '#ffe0aa', alpha: 0.28 }],
  });
  const plasterRight = getConcretePlasterAOMap({
    baseHex: '#c8bcac',
    mottleHex: '#a39787',
    cornerHex: '#3c4038',
    warmSpots: [{ u: 0.65, v: 0.55, r: 0.38, color: '#ffe0aa', alpha: 0.34 }],
  });

  buildClayShell(scene, {
    floorColor: 0x8d867e,
    leftWallMap: plasterLeft,
    rightWallMap: plasterRight,
    seamColor: 0x726b62,
    cornerAOColor: '#353a34',
    trimColor: 0x3b4840,
  });

  scene.add(buildLayeredRug([0.28, 0, 0.55], 1.18, ['#4e7865', '#e4d8c8', '#7ba692']));

  // TWO tall dark-framed arched windows along left wall + white industrial enamel pendants (tigerlily_2.jpg!)
  scene.add(
    buildRecessedWindow({ pos: [-1.96, 1.48, -0.42], rotY: 0, width: 1.05, height: 1.38, frameColor: 0x26292e, vistaTheme: 'stained_glass', arched: true }),
    buildRecessedWindow({ pos: [-1.96, 1.48, 0.98], rotY: 0, width: 1.05, height: 1.38, frameColor: 0x26292e, vistaTheme: 'stained_glass', arched: true }),
    buildPendantLamp([-1.36, 2.25, -0.42], { shadeColor: 0xefe9e0, glowColor: 0xffe4aa, cordLen: 0.45 }),
    buildPendantLamp([-1.36, 2.25, 0.98], { shadeColor: 0xefe9e0, glowColor: 0xffe4aa, cordLen: 0.45 })
  );

  // Back-right flower-shop curtain doorway + terracotta pots + pastel flower buckets!
  addContactShadow(scene, 1.75, 0.85, 0.004, 'rect', 0.55);
  scene.add(
    makeMesh(roundedBox(0.75, 1.95, 0.14, 0.04), clayMat(0x4a3136, { roughness: 0.85 }), { pos: [1.45, 0.98, -1.92] }),
    makeMesh(roundedBox(0.95, 0.68, 0.58, 0.06), clayMat(0x7d6552), { pos: [0.45, 0.34, -1.55] })
  );
  // Pleated blinds at the flower shop entrance part in a draft.
  scene.add(makeMesh(roundedBox(0.66, 1.81, 0.03, 0.01), glowMat(0xffb968, 0.52), { pos: [1.45, 0.94, -1.83] }));
  for (const side of [-1, 1]) {
    const drape = new THREE.Group();
    drape.position.set(1.45 + side * 0.34, 1.86, -1.79);
    for (let i = 0; i < 5; i++) {
      drape.add(makeMesh(roundedBox(0.085, 1.73, 0.068, 0.03), clayMat(i % 2 ? 0x933d38 : 0xb85648),
        { pos: [-side * (i + 0.5) * 0.066, -0.86, 0] }));
    }
    drape.userData.animate = t => {
      const breeze = (1 + Math.sin(1.7 * t + side * 0.24)) / 2;
      drape.rotation.x = -0.16 * breeze;
      drape.scale.x = 0.96 - 0.47 * breeze;
    };
    scene.add(drape);
  }
  const flowerColors = [0xe87b9c, 0xf2a866, 0xf5dd70, 0x9b8ee0, 0xd85d56];
  for (let i = 0; i < 4; i++) {
    const fx = 0.05 + i * 0.25;
    scene.add(makeMesh(new THREE.CylinderGeometry(0.095, 0.075, 0.19, 14), clayMat(0x4a6658), { pos: [fx, 0.78, -1.52] }));
    for (let j = 0; j < 2; j++) {
      scene.add(makeMesh(new THREE.SphereGeometry(0.065, 10, 10), clayMat(flowerColors[(i + j) % flowerColors.length]), { pos: [fx + (j - 0.5) * 0.04, 0.94 + j * 0.03, -1.52] }));
    }
  }

  // Keep the cook in the open aisle to the right of the steamer cart.
  box(scene, 0x38534b, [0.65, 0.51, 0.92], [-1.48, 0.255, -1.31], 0.07);
  box(scene, 0xe3c2a0, [0.7, 0.055, 0.98], [-1.48, 0.537, -1.31]);
  for (let i = 0; i < 3; i++) {
    scene.add(makeMesh(new THREE.CylinderGeometry(0.166, 0.166, 0.068, 24), clayMat(i === 1 ? 0xb47845 : 0xe1ae67),
      {pos: [-1.37, 0.6 + i * 0.071, -1.22]}));
  }
  const chef = buildStylizedCharacter({ sweaterColor: 0xf4eee4, apronColor: 0x456355, pose: 'standing' });
  chef.root.position.set(-0.84, 0, -1.34);
  chef.root.rotation.y = -1.34;
  chef.leftArm.rotation.x = -1.12;
  scene.add(chef.root);
  const steam = buildSteamSystem([-1.37, 0.79, -1.22], 6);
  scene.add(steam.group);

  // Dark mahogany central diner booth bench + terrazzo table + burnt orange chairs + retro red-gold thermos (tigerlily_2.jpg!)
  scene.add(makeMesh(roundedBox(1.55, 0.84, 0.24, 0.05), clayMat(0x522b29, { roughness: 0.68 }), { pos: [0.28, 0.42, -0.22] }));
  scene.add(buildCurvedTable([0.28, 0, 0.58], { radius: 0.48, topColor: 0xe6ded2, legColor: 0x3b3532, woodTex: false }));
  scene.add(
    // Red & gold vintage thermos + bamboo dim-sum basket!
    makeMesh(new THREE.CylinderGeometry(0.052, 0.052, 0.23, 14), clayMat(0xc44642), { pos: [0.28, 0.69, 0.52] }),
    makeMesh(new THREE.CylinderGeometry(0.042, 0.052, 0.055, 12), clayMat(0xdfb868), { pos: [0.28, 0.83, 0.52] }),
    makeMesh(new THREE.CylinderGeometry(0.13, 0.13, 0.075, 16), clayMat(0xcfa668), { pos: [0.15, 0.61, 0.68] })
  );
  scene.add(
    buildPlushChair([-0.38, 0, 0.58], Math.PI / 2, 0xd67448, 0x3b3432),
    buildPlushChair([0.94, 0, 0.58], -Math.PI / 2, 0xd67448, 0x3b3432)
  );
  const couple = buildCouple({ antonPos: [-0.35, 0, 0.58], dimaPos: [0.91, 0, 0.58], cupColor: 0xf4e8d8 });
  scene.add(couple.group);

  scene.add(
    buildSculptedPlant([1.72, 0, 1.48], { potColor: 0xc26e58, leafColor: 0x4c7e5a, scale: 1.04 }),
    buildSculptedPlant([1.72, 0, -1.12], { potColor: 0x5c7c6c, scale: 0.85 })
  );

  // Detail layer: iconic suspended white glowing oval tube ring overhead (tigerlily_2.jpg!)
  const tube = new THREE.Group();
  tube.position.set(0.35, 2.52, -0.05);
  tube.add(
    makeMesh(new THREE.TorusGeometry(0.85, 0.032, 10, 36), glowMat(0xfff4e0, 1.5), { rot: [Math.PI / 2, 0, 0], scale: [1.35, 0.72, 1] })
  );
  detailGroup.add(tube);

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 90 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t) => {
        steam.update(t);
        chef.rightArmGroup.rotation.x = -1.12 + Math.sin(t * 2.8) * 0.23;
        chef.headGroup.rotation.y = Math.sin(t * 1.6) * 0.36;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 8. CHANG (#474B3C) — Refs: chang_real_1.jpg, chang_real_2.jpg, chang_1.jpg
// Zebra plywood columns, glossy lime totem, huge circular LED ticker chandelier over lime round table with fiddle-leaf fig, Tom Yum bowls
// ---------------------------------------------------------------------------
function stockedShelf(scene, x, y, z, width, count, wood) {
  box(scene, wood, [width, 0.055, 0.25], [x, y, z]);
  const colors = [0x397063, 0xb4543c, 0xe7c582, 0x586277];
  for (let i = 0; i < count; i++) {
    const px = x + (i - (count-1)/2) * (width - 0.12) / count;
    const h = 0.16 + (i % 3) * 0.038;
    const bottle = clayMat(colors[i % colors.length]);
    scene.add(makeMesh(new THREE.CylinderGeometry(0.046, 0.054, h, 12), bottle, {pos: [px, y+0.028+h/2, z]}),
      makeMesh(new THREE.CylinderGeometry(0.021, 0.024, 0.078, 10), bottle, {pos: [px, y+h+0.062, z]}));
    box(scene, 0xffebbe, [0.066, 0.075, 0.012], [px, y+0.11, z+0.047], 0.004);
  }
}

function inkLandscape() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f7ebcc';
  ctx.fillRect(0,0,768,320);
  ctx.fillStyle = '#dd7541';
  ctx.beginPath();
  ctx.arc(538,90,49,0,Math.PI*2);
  ctx.fill();
  ['#cdcab2','#a5b1a0','#68877b','#365a55'].forEach((ink, i) => {
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(0,320);
    for (let x=0; x<=768; x+=3) {
      const y = 105 + 50*i + 48*Math.sin(0.014*x+i*2) + 16*Math.cos(x*0.044+i) + 4*Math.sin(x*0.29);
      ctx.lineTo(x,y);
    }
    ctx.lineTo(768,320);
    ctx.fill();
  });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return clayMat(0xffffff, {map});
}

function buildChang() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#474B3C', {
    warmColor: 0xffd284,
    warmIntensity: 1.75,
  });

  const plasterWall = getConcretePlasterAOMap({
    baseHex: '#b8b6ad',
    mottleHex: '#8d8c83',
    cornerHex: '#424438',
    warmSpots: [{ u: 0.5, v: 0.65, r: 0.42, color: '#ffeaac', alpha: 0.25 }],
  });

  buildClayShell(scene, {
    floorColor: 0x7e7e74,
    leftWallMap: plasterWall,
    rightWallMap: plasterWall,
    seamColor: 0x626258,
    cornerAOColor: '#3a3d32',
    trimColor: 0x4b4e42,
  });

  // Dramatic black-and-cream zebra plywood columns + sculptural lime totem (chang_real_1/2.jpg!)
  const zebraMat = clayMat(0xffffff, { map: getZebraPlywoodTex(), roughness: 0.65 });
  const totem = new THREE.Group();
  totem.position.set(-1.58, 0, -1.48);
  totem.add(
    makeMesh(roundedBox(0.32, 2.38, 0.32, 0.02), zebraMat, { pos: [-0.22, 1.19, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.18, 0.18, 0.46, 16), clayMat(0x8c8a84), { pos: [0.16, 0.23, 0.14] }),
    makeMesh(new THREE.CylinderGeometry(0.14, 0.16, 1.18, 18), clayMat(0x9fb83d, { roughness: 0.32 }), { pos: [0.16, 1.05, 0.14] })
  );
  scene.add(totem);

  // Framed landscape and banquette along the windowless wall.
  const oak = clayMat(0xb78251);
  box(scene, oak, [0.08, 1.32, 2.58], [-1.93, 1.74, 0.36]);
  const mural = makeMesh(new THREE.PlaneGeometry(2.47, 1.21), inkLandscape(),
    {pos: [-1.884, 1.74, 0.36], rot: [0, Math.PI/2, 0]});
  scene.add(mural);
  box(scene, 0x825633, [0.5, 0.34, 2.54], [-1.69, 0.17, 0.36]);
  box(scene, 0xe5bc77, [0.51, 0.11, 2.54], [-1.69, 0.395, 0.36], 0.05);
  for (let i=0;i<9;i++) box(scene, 0xd19855, [0.15,0.49,0.27], [-1.88,0.69,-0.76+i*0.28],0.05);
  box(scene, glowMat(0xffd496, 0.95), [0.12,0.035,2.57], [-1.81,2.44,0.36]);

  // A low open service island leaves a full aisle on both sides.
  box(scene, 0x47644c, [2.2,0.51,0.46], [0.55,0.255,-0.86],0.045);
  box(scene, 0xe6c497, [2.3,0.067,0.57], [0.55,0.54,-0.86]);
  for (let i=0;i<18;i++) box(scene, 0x9da95e, [0.052,0.44,0.04], [-0.47+i*0.12,0.27,-0.62]);
  stockedShelf(scene,0.56,1.38,-1.83,2.33,10,oak);
  stockedShelf(scene,0.56,1.98,-1.83,2.33,8,oak);
  box(scene, glowMat(0xffdf93,1.15), [2.29,0.034,0.055], [0.56,1.93,-1.75]);
  for (const x of [-0.66,1.79]) box(scene,zebraMat,[0.12,2.42,0.18],[x,1.21,-1.84]);
  for (const x of [-0.24,1.31]) {
    scene.add(buildPlatedFood([x,0.58,-0.84], 'buns',0.145));
    scene.add(makeMesh(new THREE.SphereGeometry(0.185,20,10,0,Math.PI*2,0,Math.PI/2),
      glassMat(0xffefcf,{opacity:0.24}),{pos:[x,0.59,-0.84]}));
  }
  const waiter = buildStylizedCharacter({ sweaterColor: 0x3b403c, apronColor: 0xdfd8c8, pose: 'standing' });
  waiter.root.position.set(0.04, 0, -1.51);
  serviceShift(waiter, 1.05, 0.86);
  scene.add(waiter.root, buildSculptedPlant([1.93,0,-0.7], {potColor:0xbc663b,scale:1.18}));
  scene.add(buildStool([-0.76,0,1.24],0x797c6a,0x504b41),buildStool([-0.04,0,-0.16],0x797c6a,0x504b41));

  // Centerpiece: HUGE glossy lime-butter round table with central fiddle-leaf fig in concrete bowl + Circular LED ticker chandelier above (chang_real_1.jpg!)
  const limeTable = new THREE.Group();
  limeTable.position.set(-0.62, 0, 0.42);
  addContactShadow(limeTable, 1.25, 1.25, 0.004, 'circle', 0.6);
  limeTable.add(
    makeMesh(new THREE.CylinderGeometry(0.56, 0.54, 0.08, 32), clayMat(0xcfd474, { roughness: 0.24 }), { pos: [0, 0.54, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.18, 0.22, 0.52, 20), clayMat(0x9a9890), { pos: [0, 0.26, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.18, 0.16, 0.14, 18), clayMat(0xbdbbb2), { pos: [0, 0.64, 0] }),
    makeMesh(new THREE.CylinderGeometry(0.022, 0.03, 0.92, 8), clayMat(0x6e5442), { pos: [0, 1.1, 0] })
  );
  for (let l = 0; l < 6; l++) {
    const la = (l / 6) * Math.PI * 2;
    limeTable.add(makeMesh(new THREE.SphereGeometry(0.14, 12, 10), clayMat(0x467448), { pos: [Math.cos(la) * 0.14, 1.32 + (l % 2) * 0.16, Math.sin(la) * 0.14], scale: [1.2, 0.4, 0.8] }));
  }
  scene.add(limeTable);

  // Giant circular black LED ticker chandelier above lime table (FrontSide outer + opaque inner band)
  const ledTex = getLedTickerTex('ТОМ ЯМ • SANUK & SABAI • CHANG • ');
  const ledRing = new THREE.Group();
  ledRing.position.set(-0.62, 2.26, 0.42);
  ledRing.add(
    makeMesh(
      new THREE.CylinderGeometry(0.72, 0.72, 0.21, 42, 1, true),
      new THREE.MeshBasicMaterial({ map: ledTex, side: THREE.FrontSide }),
      { cast: false }
    ),
    makeMesh(
      new THREE.CylinderGeometry(0.712, 0.712, 0.21, 42, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x1a171c, side: THREE.BackSide }),
      { cast: false }
    ),
    makeMesh(new THREE.TorusGeometry(0.7, 0.022, 8, 36), glowMat(0xffecb8, 1.9), { pos: [0, -0.07, 0], rot: [Math.PI / 2, 0, 0], cast: false })
  );
  for (const x of [-0.63, 0.63]) box(ledRing, 0x423d32, [0.014,0.72,0.014], [x,0.46,0.33]);
  scene.add(ledRing);
  const tickerLight = new THREE.PointLight(0xff994a, 0.7, 2.35);
  ledRing.add(tickerLight);
  ledRing.userData.animate = t => {
    tickerLight.position.set(0.65 * Math.sin(t * 1.13), -0.22, 0.65 * Math.cos(t * 1.13));
  };

  for (const x of [-0.9, 1.24]) {
    box(scene, 0x4f4d42, [0.065,0.12,0.54], [x,2.72,-1.73]);
  }
  // Foreground Anton & Dima over two steaming bowls of red Tom Yum + purple Anchan glass!
  scene.add(buildCurvedTable([0.92, 0, 0.85], { radius: 0.48, topColor: 0xd6b892, legColor: 0x705842 }));
  scene.add(
    buildPlatedFood([0.75, 0.59, 0.85], 'tomyum', 0.135),
    buildPlatedFood([1.09, 0.59, 0.85], 'tomyum', 0.135),
    makeMesh(new THREE.CylinderGeometry(0.042, 0.036, 0.11, 14), glassMat(0x8a52cc, { opacity: 0.88 }), { pos: [0.92, 0.63, 1.02] })
  );
  const steam1 = buildSteamSystem([0.75, 0.72, 0.85], 4);
  const steam2 = buildSteamSystem([1.09, 0.72, 0.85], 4);
  scene.add(steam1.group, steam2.group);

  scene.add(
    buildPlushChair([0.28, 0, 0.85], Math.PI / 2, 0xb8a898, 0x3b3c3a),
    buildPlushChair([1.56, 0, 0.85], -Math.PI / 2, 0xb8a898, 0x3b3c3a)
  );
  const couple = buildCouple({ antonPos: [0.31, 0, 0.85], dimaPos: [1.53, 0, 0.85], cupColor: 0xffe8d1 });
  scene.add(couple.group);

  scene.add(
    makeMesh(new THREE.CylinderGeometry(0.11, 0.11, 3.7, 16), clayMat(0xb8c0c8, { metalness: 0.55, roughness: 0.35 }), {
      pos: [-0.15, 2.72, -1.35],
      rot: [0, 0, Math.PI / 2],
    })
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
    extraUpdates: [
      (t, dt) => {
        steam1.update(t);
        steam2.update(t + 0.5);
        ledTex.offset.x = (t * 0.18) % 1;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 9. SLURP RAMEN BAR (#3A3646) — Refs: slurp_sobaka_1/2/3.jpg
// Dark wall w/ bold white Japanese kana ("ぎる"), concrete + natural oak bar, rich glossy bowls of chashu ramen & halved soft-boiled eggs
// ---------------------------------------------------------------------------
function buildSlurp() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#3A3646', {
    warmColor: 0xffa088,
    warmIntensity: 1.75,
    warmPos: [0.4, 1.85, -1.2],
  });

  const leftKanji = getKanjiWallAOMap({
    baseHex: '#2c2934',
    inkHex: '#f0ece4',
    cornerHex: '#15131a',
    warmSpots: [{ u: 0.5, v: 0.48, r: 0.36, color: '#ff9c82', alpha: 0.25 }],
  });
  const rightStone = getConcretePlasterAOMap({
    baseHex: '#5b5864',
    mottleHex: '#43404c',
    cornerHex: '#1d1b24',
    warmSpots: [{ u: 0.52, v: 0.62, r: 0.38, color: '#ff9c82', alpha: 0.48 }],
  });

  buildClayShell(scene, {
    floorColor: 0x5c5864,
    leftWallMap: leftKanji,
    rightWallMap: rightStone,
    seamColor: 0x2f2c36,
    cornerAOColor: '#1a1820',
    trimColor: 0x26242c,
  });

  scene.add(buildLayeredRug([0.25, 0, 0.62], 1.15, ['#4c485a', '#c9c2ce', '#7c768e']));

  // Glowing coral/amber neon ramen emblem on right wall + wooden sake shelf
  addWallGlow(scene, [0.45, 1.92, -1.96], 0, 1.65, '#ff8f7a', 0.68);
  const neonPink = glowMat(0xff7888, 2.15);
  const neonAmber = glowMat(0xffcf78, 1.9);
  // Three curved tubes light up in sequence above the bowl.
  for (let i = 0; i < 3; i++) {
    const wave = new THREE.CatmullRomCurve3(Array.from({length: 9}, (_, k) =>
      new THREE.Vector3(0.29 + i * 0.16 + 0.033 * Math.sin(k * 0.8), 2.17 + k * 0.048, -1.92)));
    const tube = makeMesh(new THREE.TubeGeometry(wave, 16, 0.021, 6, false),
      new THREE.MeshBasicMaterial({color: 0xffbd94}), {cast: false});
    tube.userData.animate = t => {
      const intensity = 0.5 + 0.5 * Math.sin(t * 3.4 - 1.65 * i);
      tube.material.color.setRGB(0.32 + intensity, 0.04 + 0.65 * intensity, 0.06 + 0.56 * intensity);
    };
    scene.add(tube);
  }
  scene.add(
    makeMesh(new THREE.SphereGeometry(0.34, 24, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), neonPink, { pos: [0.45, 2.04, -1.91], scale: [1,0.85,0.2], cast: false }),
    makeMesh(roundedBox(0.76, 0.05, 0.04, 0.02), neonAmber, { pos: [0.45, 2.07, -1.90], cast: false }),
    buildFramedArt([1.65, 1.85, -1.98], 0, 0.48, 0.64, 0x26242c, 'ramen_brush')
  );

  // Open kitchen with a rail of paper lanterns, stacked bowls and a steaming stockpot.
  const charcoal = clayMat(0x292633);
  const oak = clayMat(0xc49464);
  box(scene, 0x585460, [2.84,0.54,0.53], [0.18,0.27,-0.87],0.045);
  box(scene, oak, [2.94,0.07,0.61], [0.18,0.575,-0.87]);
  box(scene, glowMat(0xffac64,0.85), [2.72,0.028,0.04], [0.18,0.51,-0.587]);
  for (let i=0;i<14;i++) box(scene, 0x744633, [0.08,0.42,0.045], [-1.12+i*0.2,0.23,-0.588]);
  stockedShelf(scene,0.39,1.18,-1.83,2.56,10,charcoal);
  box(scene,charcoal,[0.09,0.09,2.76],[-1.47,2.78,0.28]);
  for (const z of [-0.91,1.32]) box(scene,charcoal,[0.53,0.065,0.065],[-1.73,2.78,z]);
  for (let i=0;i<3;i++) {
    const lantern = new THREE.Group();
    lantern.position.set(-1.47,2.76,-0.75+i*1.01);
    box(lantern,charcoal,[0.021,0.34,0.021],[0,-0.17,0]);
    lantern.add(makeMesh(new THREE.SphereGeometry(0.17,18,12),glowMat(i===1?0xffdf9c:0xf14928,0.95),
      {pos:[0,-0.55,0],scale:[1,1.48,1]}));
    for (const h of [-0.31,-0.79]) lantern.add(makeMesh(new THREE.CylinderGeometry(0.092,0.092,0.056,12),charcoal,{pos:[0,h,0]}));
    lantern.userData.animate = t => { lantern.rotation.x = Math.sin(2.4*t+i)*0.12; };
    scene.add(lantern);
  }
  for (const x of [-0.9,1.26]) {
    for (let j=0;j<4;j++) scene.add(makeMesh(new THREE.CylinderGeometry(0.133,0.084,0.068,18),
      clayMat(j%2?0xf7ddbd:0x334b62), {pos:[x,0.645+j*0.046,-0.89]}));
    scene.add(buildStool([x,0,-0.27],0xb34132,0x242129));
  }
  const chef = buildStylizedCharacter({ sweaterColor: 0x2e313c, apronColor: 0xebe4d8, pose: 'standing' });
  chef.root.position.set(0.53, 0, -1.52);
  serviceShift(chef, -0.84, 1.14);
  scene.add(chef.root);
  scene.add(makeMesh(new THREE.CylinderGeometry(0.18,0.16,0.18,24),clayMat(0x87909a,{metalness:0.36}),{pos:[0.08,0.7,-0.93]}));
  for (const side of [-1,1]) box(scene,charcoal,[0.1,0.044,0.055],[0.08+side*0.2,0.75,-0.93]);
  const steam = buildSteamSystem([0.08, 0.79, -0.93], 6);
  scene.add(steam.group);

  // Anton & Dima at oak table with rich dark ramen bowls!
  scene.add(buildCurvedTable([0.25, 0, 0.62], { radius: 0.5, topColor: 0xc49464, legColor: 0x3b3944 }));
  scene.add(buildPlatedFood([0.04, 0.59, 0.62], 'ramen', 0.145), buildPlatedFood([0.46, 0.59, 0.62], 'ramen', 0.145));
  const steamTable = buildSteamSystem([0.25, 0.72, 0.62], 5);
  scene.add(steamTable.group);

  scene.add(buildStool([-0.42, 0, 0.62], 0x454450, 0x2c2b32), buildStool([0.92, 0, 0.62], 0xb8666a, 0x2c2b32));
  const couple = buildCouple({ antonPos: [-0.42, 0, 0.62], dimaPos: [0.92, 0, 0.62], cupColor: 0x3a3c48 });
  scene.add(couple.group);

  // Chopsticks rest across each bowl.
  for (const x of [0.04,0.46]) {
    scene.add(makeMesh(new THREE.SphereGeometry(0.04, 12, 8), clayMat(0xffefce), {pos:[x+0.067,0.682,0.57],scale:[1,0.43,1.25]}),
      makeMesh(new THREE.SphereGeometry(0.022,10,8), clayMat(0xff9f26), {pos:[x+0.067,0.698,0.57],scale:[1,0.5,1]}));
    for (const d of [-0.018,0.018]) box(scene,oak,[0.014,0.014,0.37],[x+d,0.689,0.62],0.005).rotation.y = 0.32;
  }

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 90 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t) => {
        steam.update(t);
        steamTable.update(t + 0.7);
        neonPink.emissiveIntensity = 1.9 + Math.sin(t * 3.1) * 0.35;
        chef.rightArmGroup.rotation.x = -1.08 + Math.sin(t * 2.7) * 0.24;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 10. CAMORRA ISOLA GRANDE (#523035) — Ref: camorra_1.jpg
// Dark cherry brick, concrete industrial pillar w/ coat hooks, green & white kitchen gingham curtains, Mutti tomato pyramid, red-white checkered table, wine barrel, gold mirror
// ---------------------------------------------------------------------------
function buildCamorra() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#523035', {
    warmColor: 0xff9d5c,
    warmIntensity: 1.85,
    warmPos: [-0.85, 1.45, -0.85],
  });

  const cherryBrick = getBrickWallAOMap({
    brickHex: '#5c2d34',
    mortarHex: '#2f161a',
    cornerHex: '#220f12',
    warmSpots: [{ u: 0.62, v: 0.55, r: 0.38, color: '#ffbd78', alpha: 0.38 }],
  });

  buildClayShell(scene, {
    floorColor: 0x7c7168,
    leftWallMap: cherryBrick,
    rightWallMap: cherryBrick,
    seamColor: 0x3b1c20,
    cornerAOColor: '#220f12',
    trimColor: 0x452c28,
  });

  // Signature bulky raw-concrete industrial pillar + ceiling beam + 3 white coat hooks (camorra_1.jpg foreground left!)
  const rawConcrete = clayMat(0x7c756c, { roughness: 0.88 });
  const pillar = new THREE.Group();
  pillar.position.set(-0.62, 0, -0.45);
  addContactShadow(pillar, 0.65, 0.65, 0.004, 'rect', 0.6);
  pillar.add(makeMesh(roundedBox(0.36, 2.65, 0.36, 0.03), rawConcrete, { pos: [0, 1.32, 0] }));
  for (let h = -1; h <= 1; h++) {
    pillar.add(makeMesh(new THREE.SphereGeometry(0.025, 8, 8), clayMat(0xf4efe8), { pos: [h * 0.085, 1.28, 0.19] }));
  }
  scene.add(pillar);
  scene.add(
    makeMesh(roundedBox(1.44, 0.24, 0.28, 0.02), rawConcrete, { pos: [-1.28, 2.52, -0.45] }),
    makeMesh(roundedBox(0.26, 0.24, 1.62, 0.02), rawConcrete, { pos: [-0.62, 2.52, -1.2] })
  );

  // A low pastry bench leaves a clear aisle between its rear edge and the wall.
  const gingham = clayMat(0xffffff, {map: getGinghamTex('#4e7c58', '#f4ede2')});
  box(scene, 0x412d26, [1.84,0.46,0.46], [-0.56,0.23,-1.23]);
  box(scene, 0xb7794f, [1.9,0.055,0.51], [-0.56,0.4875,-1.23]);
  box(scene, gingham, [1.7,0.36,0.025], [-0.56,0.25,-0.99]);
  box(scene, gingham, [0.8,0.26,0.06], [-1.12,1.68,-1.91]);
  const tomatoMat = clayMat(0xd43d36);
  for (let row=0; row<3; row++) {
    for (let i=0; i<3-row; i++) {
      const x = -1.26 + 0.13*i + 0.065*row;
      scene.add(makeMesh(new THREE.CylinderGeometry(0.055,0.055,0.135,14),tomatoMat,
        {pos:[x,0.583+0.136*row,-1.25]}));
    }
  }

  // Hollow vaulted oven. The arch is a continuous shell, open at the front.
  const oven = new THREE.Group();
  oven.position.set(1.33, 0, -1.42);
  oven.rotation.y = 0.36;
  addContactShadow(oven, 1.15, 1.15, 0.004, 'circle', 0.68);
  box(oven, 0x694139,[1.02,0.55,0.84],[0,0.275,0],0.06);
  box(oven, 0x39211d,[1.06,0.065,0.94],[0,0.58,0.02]);
  const arch = new THREE.Shape();
  arch.moveTo(-0.49,0);
  arch.lineTo(-0.49,0.12);
  arch.absarc(0,0.12,0.49,Math.PI,0,true);
  arch.lineTo(0.49,0);
  arch.lineTo(0.35,0);
  arch.lineTo(0.35,0.12);
  arch.absarc(0,0.12,0.35,0,Math.PI,false);
  arch.lineTo(-0.35,0);
  arch.closePath();
  oven.add(makeMesh(new THREE.ExtrudeGeometry(arch,{depth:0.72,bevelSize:0.014,bevelThickness:0.014,
    bevelSegments:3,curveSegments:20}),clayMat(0xb55a39),{pos:[0,0.61,-0.33]}),
    makeMesh(new THREE.CylinderGeometry(0.085,0.105,0.76,16),clayMat(0x443938),{pos:[0,1.56,-0.1]}));
  box(oven,0x211616,[0.76,0.38,0.07],[0,0.805,-0.3]);
  oven.add(makeMesh(new THREE.CircleGeometry(0.37,32,0,Math.PI),clayMat(0x211616),{pos:[0,0.73,-0.255]}));
  box(oven,0x472721,[0.56,0.075,0.19],[0,0.65,0.135]);
  const firelight = new THREE.PointLight(0xff7527, 0.6, 1.35);
  firelight.position.set(0, 0.79, 0.22);
  oven.add(firelight);
  for (let i=0; i<5; i++) {
    const flame = makeMesh(new THREE.ConeGeometry(0.068,0.21,12),
      glowMat(i%2 ? 0xffb22d : 0xff5418,1.75),{cast:false});
    flame.geometry.translate(0,0.105,0);
    flame.position.set((i-2)*0.097,0.68,0.11+(i%2)*0.064);
    flame.userData.animate = t => {
      flame.scale.y = (1-0.09*Math.abs(i-2))*(1+0.32*Math.sin(t*6+i*2)+0.2*Math.sin(t*11+i));
      flame.rotation.z = 0.17*Math.cos(t*5+i);
    };
    oven.add(flame);
  }
  scene.add(oven);

  // Gold-framed warm metallic bronze mirror on right cherry brick wall (camorra_1.jpg back right)
  const mirrorGroup = new THREE.Group();
  mirrorGroup.position.set(0.28, 1.52, -1.98);
  mirrorGroup.add(
    makeMesh(roundedBox(1.18, 0.64, 0.05, 0.02), clayMat(0xd4a456, { roughness: 0.32, metalness: 0.55 }), { pos: [0, 0, 0] }),
    makeMesh(roundedBox(1.06, 0.52, 0.03, 0.01), clayMat(0xcbb292, { roughness: 0.14, metalness: 0.72 }), { pos: [0, 0, 0.015], cast: false })
  );
  scene.add(mirrorGroup);

  const cook = buildStylizedCharacter({sweaterColor:0x2c2e34,apronColor:0xf4e8d8,pose:'standing'});
  cook.root.position.set(-0.06,0,-1.72);
  scene.add(cook.root);
  const dough = makeMesh(new THREE.CylinderGeometry(0.143,0.15,0.022,32),clayMat(0xffdd9c),
    {pos:[-0.06,0.526,-1.38]});
  const pin = new THREE.Group();
  pin.add(makeMesh(new THREE.CylinderGeometry(0.042,0.042,0.29,20),clayMat(0xcd864b),{rot:[0,0,Math.PI/2]}),
    makeMesh(new THREE.CylinderGeometry(0.016,0.016,0.46,12),clayMat(0x673a23),{rot:[0,0,Math.PI/2]}));
  scene.add(pin,dough);
  const hands = [cook.leftArm,cook.rightArmGroup].map((arm,i) => {
    const side = i ? 1 : -1;
    return {pose:articulatedArm(arm,side), target:new THREE.Vector3(side*0.04,-0.045,0)};
  });
  pin.userData.animate = t => {
    const push = (1 - Math.cos(3.55*t))/2;
    const reach = 0.278 + 0.101*push;
    pin.position.set(-0.06,0.579,-1.72+reach);
    pin.rotation.x = reach/0.042;
    dough.scale.z = 0.78+0.14*push;
    cook.headGroup.rotation.x = 0.35+0.12*push;
    cook.headGroup.rotation.y = Math.sin(t*1.1)*0.23;
    for (const {pose,target} of hands) {
      target.z = reach-0.01;
      pose(target);
    }
  };

  // Foreground red-and-white checkered tablecloth table (camorra_1.jpg!), pepperoni pizza & oak barrel!
  const checkMat = clayMat(0xffffff, { map: getGinghamTex('#c8443a', '#f7efe4'), roughness: 0.8 });
  scene.add(buildCurvedTable([0.28, 0, 0.78], { radius: 0.52, topColor: 0xc28f67, legColor: 0x3b3230 }));
  scene.add(makeMesh(new THREE.CylinderGeometry(0.55, 0.58, 0.16, 28), checkMat, { pos: [0.28, 0.51, 0.78] }));
  scene.add(buildPlatedFood([0.28, 0.6, 0.78], 'pizza', 0.24));

  // Classic coopered oak barrel standing in middle floor (camorra_1.jpg center)
  scene.add(
    makeMesh(new THREE.CylinderGeometry(0.24, 0.22, 0.62, 18), clayMat(0x9b6b42, { roughness: 0.68 }), { pos: [0.35, 0.31, -0.28] }),
    makeMesh(new THREE.TorusGeometry(0.23, 0.015, 8, 20), clayMat(0x3a383c), { pos: [0.35, 0.48, -0.28], rot: [Math.PI / 2, 0, 0] }),
    makeMesh(new THREE.TorusGeometry(0.23, 0.015, 8, 20), clayMat(0x3a383c), { pos: [0.35, 0.14, -0.28], rot: [Math.PI / 2, 0, 0] })
  );

  scene.add(buildPlushChair([-0.42, 0, 0.78], Math.PI / 2, 0x8d483e, 0x3b3230), buildPlushChair([0.98, 0, 0.78], -Math.PI / 2, 0x526b5c, 0x3b3230));
  const couple = buildCouple({ antonPos: [-0.39, 0, 0.78], dimaPos: [0.95, 0, 0.78], cupColor: 0xf4b656 });
  scene.add(couple.group);

  const fl = buildFairyLights([[-1.9, 2.35, 1.1], [0.1, 2.15, 0.3], [1.9, 2.35, -1.3]], 0xffd584);
  detailGroup.add(fl.group, buildSculptedPlant([1.72, 0, 1.55], { potColor: 0x7c463c, scale: 0.9 }));

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 90 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t) => {
        fl.update(t);
        lights.warm.intensity = 1.85 + Math.sin(t * 7.8) * 0.28;
        firelight.intensity = 0.68 + 0.18 * Math.sin(t * 7) + 0.12 * Math.sin(t * 12);
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 11. «ХРОНИКИ» (#47413D) — Refs: hroniki_real_1.jpg, hroniki_real_2.jpg
// Glossy cream subway tile walls w/ golden uplight over birch bottle cubbies, bronze bar + thick oak top, iron-cage round standing table, black bentwood chairs
// ---------------------------------------------------------------------------
function buildHroniki() {
  const { scene, lights, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#47413D', {
    warmColor: 0xffc876,
    warmIntensity: 1.85,
    warmPos: [0.35, 1.55, -1.0],
  });

  const tileWall = getSubwayTileWallAOMap({
    upperHex: '#635f5b',
    tileHex: '#e7e0d4',
    groutHex: '#bfb6a8',
    splitV: 0.68,
    cornerHex: '#332f2b',
    warmSpots: [{ u: 0.48, v: 0.54, r: 0.44, color: '#ffcf7d', alpha: 0.45 }],
  });

  buildClayShell(scene, {
    floorColor: 0x736f6a,
    leftWallMap: tileWall,
    rightWallMap: tileWall,
    seamColor: 0xbcb5a8,
    cornerAOColor: '#36312c',
    trimColor: 0x3b3835,
  });

  scene.add(buildLayeredRug([0.2, 0, 0.56], 1.15, ['#6b7562', '#ddd4c4', '#9aa48e']));
  scene.add(buildRecessedWindow({ pos: [-1.96, 1.5, 0.65], width: 1.25, height: 1.4, frameColor: 0x2c2b2e, vistaTheme: 'spb_street' }));

  // Open birch bottle cubbies along tile wall + warm amber strip light + glossy colorful tincture bottles + white Nekrasov bust + long bronze & thick oak bar
  addContactShadow(scene, 2.75, 0.62, 0.004, 'rect', 0.65).position.set(0.22, 0.004, -1.04);
  const birchWood = clayMat(0xb88b58, { roughness: 0.58 });
  scene.add(
    makeMesh(roundedBox(2.65, 0.68, 0.42, 0.04), clayMat(0x5a4c3b, { roughness: 0.55, metalness: 0.28 }), { pos: [0.22, 0.34, -1.04] }),
    makeMesh(roundedBox(2.75, 0.08, 0.49, 0.03), clayMat(0xa67c52, { roughness: 0.52 }), { pos: [0.22, 0.71, -1.04] }),
    makeMesh(roundedBox(2.26, 0.42, 0.02, 0.005), glowMat(0xffd07a, 0.72), { pos: [0.22, 1.38, -1.96], cast: false })
  );
  for (const sy of [1.14, 1.4, 1.66]) {
    scene.add(makeMesh(roundedBox(2.38, 0.032, 0.2, 0.01), birchWood, { pos: [0.22, sy, -1.87] }));
  }
  for (const dx of [-0.95, -0.36, 0.22, 0.8, 1.39]) {
    scene.add(makeMesh(roundedBox(0.032, 0.54, 0.2, 0.01), birchWood, { pos: [dx, 1.4, -1.87] }));
  }
  const bottleColors = [0xd48b44, 0x5c8566, 0xc96452, 0xe8bd66, 0x7a9673, 0xb8524a];
  const bottomXs = [-0.78, -0.53, -0.2, 0.06, 0.38, 0.64, 0.96, 1.22];
  bottomXs.forEach((bx, i) => {
    scene.add(
      makeMesh(new THREE.CylinderGeometry(0.04, 0.042, 0.21, 10), glowMat(bottleColors[i % bottleColors.length], 0.55), {
        pos: [bx, 1.26, -1.84],
      })
    );
  });
  [-0.65, -0.07, 0.51].forEach((tx, i) => {
    scene.add(
      makeMesh(new THREE.CylinderGeometry(0.038, 0.04, 0.19, 10), glowMat(bottleColors[(i + 2) % bottleColors.length], 0.55), {
        pos: [tx, 1.51, -1.84],
      })
    );
  });
  // Signature white Nekrasov bust on birch shelf plinth
  const whitePlaster = clayMat(0xf4efe8, { roughness: 0.55 });
  scene.add(
    makeMesh(roundedBox(0.12, 0.045, 0.12, 0.01), birchWood, { pos: [1.12, 1.44, -1.84] }),
    makeMesh(new THREE.CylinderGeometry(0.048, 0.07, 0.085, 12), whitePlaster, { pos: [1.12, 1.5, -1.84] }),
    makeMesh(new THREE.SphereGeometry(0.052, 12, 10), whitePlaster, { pos: [1.12, 1.57, -1.84] })
  );

  // Black leather bar stools + bartender
  for (let s = 0; s < 4; s++) {
    scene.add(buildStool([-0.68 + s * 0.58, 0, -0.54], 0x2a292e, 0x222024));
  }
  const bartender = buildStylizedCharacter({ sweaterColor: 0x3b403c, apronColor: 0xebe4d8, pose: 'standing' });
  bartender.root.position.set(0.28, 0, -1.72);
  serviceShift(bartender, 0.85, 0.91);
  bartender.root.name = "Hroniki bartender";
  const shaker = makeMesh(new THREE.CylinderGeometry(0.053, 0.04, 0.21, 14),
    clayMat(0xdce4ee, {metalness: 0.4, roughness: 0.25}), {pos: [0.018, -0.185, 0.18]});
  bartender.rightArmGroup.add(shaker);
  scene.add(bartender.root);

  // Iconic Hroniki round high cocktail table on cage of vertical black iron rods (hroniki_real_1.jpg foreground!)
  const cageTable = new THREE.Group();
  cageTable.position.set(1.52, 0, 0.62);
  addContactShadow(cageTable, 0.68, 0.68, 0.004, 'circle', 0.6);
  const blackIron = clayMat(0x222226, { roughness: 0.35, metalness: 0.4 });
  cageTable.add(
    makeMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 22), clayMat(0xb68858), { pos: [0, 0.72, 0] }),
    makeMesh(new THREE.TorusGeometry(0.26, 0.015, 8, 22), blackIron, { pos: [0, 0.02, 0], rot: [Math.PI / 2, 0, 0] })
  );
  for (let r = 0; r < 10; r++) {
    const ra = (r / 10) * Math.PI * 2;
    cageTable.add(makeMesh(new THREE.CylinderGeometry(0.01, 0.01, 0.7, 6), blackIron, { pos: [Math.cos(ra) * 0.25, 0.35, Math.sin(ra) * 0.25] }));
  }
  scene.add(cageTable);

  // Oak dining table + black bentwood chairs + flickering candle + stemmed crystal riumka glasses + Anton & Dima
  scene.add(buildCurvedTable([0.12, 0, 0.65], { radius: 0.48, topColor: 0xb68858, legColor: 0x2a292c }));
  const candleFlame = makeMesh(new THREE.SphereGeometry(0.042, 12, 10), glowMat(0xffc95c, 2.5), { pos: [0.12, 0.72, 0.65], cast: false });
  scene.add(makeMesh(new THREE.CylinderGeometry(0.028, 0.028, 0.11, 10), clayMat(0xfff9ec), { pos: [0.12, 0.63, 0.65] }), candleFlame);
  scene.add(
    makeMesh(new THREE.CylinderGeometry(0.036, 0.016, 0.11, 12), glassMat(0xf2ba5c, { opacity: 0.82 }), { pos: [-0.04, 0.62, 0.78] }),
    makeMesh(new THREE.CylinderGeometry(0.036, 0.016, 0.11, 12), glassMat(0xf2ba5c, { opacity: 0.82 }), { pos: [0.28, 0.62, 0.54] })
  );
  scene.add(buildPlushChair([-0.52, 0, 0.65], Math.PI / 2, 0x2a292e, 0x222024), buildPlushChair([0.76, 0, 0.65], -Math.PI / 2, 0x2a292e, 0x222024));
  const couple = buildCouple({ antonPos: [-0.49, 0, 0.65], dimaPos: [0.73, 0, 0.65], cupColor: 0xd98b54 });
  scene.add(couple.group);

  // Track ceiling rail with spotlights (hroniki_real_1.jpg top)
  const track = new THREE.Group();
  track.position.set(0.25, 2.54, -0.85);
  track.add(makeMesh(roundedBox(2.6, 0.035, 0.04, 0.01), blackIron, { pos: [0, 0, 0] }));
  for (let tx = -1.0; tx <= 1.0; tx += 0.5) {
    track.add(
      makeMesh(new THREE.CylinderGeometry(0.032, 0.038, 0.09, 10), blackIron, { pos: [tx, -0.05, 0.02], rot: [0.35, 0, 0] }),
      makeMesh(new THREE.SphereGeometry(0.024, 8, 8), glowMat(0xffe4a0, 1.8), { pos: [tx, -0.09, 0.04], cast: false })
    );
  }
  detailGroup.add(track, buildPlatedFood([-0.04, 0.59, 0.54], 'buns', 0.1));

  const snow = buildSnowSystem({ outsideRoomOnly: true, count: 85 });
  scene.add(snow.group);

  return finalizeRoom({
    scene,
    couple,
    snow,
    hearts,
    updateDetail,
    setTarget,
    extraUpdates: [
      (t) => {
        lights.warm.intensity = 1.8 + Math.sin(t * 7.5) * 0.25;
        candleFlame.scale.setScalar(0.9 + Math.sin(t * 10) * 0.16);
        const shake = THREE.MathUtils.smoothstep(Math.abs(Math.sin(t * 0.91)), 0.45, 0.88);
        bartender.rightArmGroup.rotation.x = -1.23 - shake * (0.42 + Math.sin(t * 15) * 0.29);
        shaker.rotation.x = 1.23 + shake * 0.76;
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// 12. «МУЗЫКА КОФЕ И ВИНА» (#453949) — Refs: mkv_1.jpg, mkv_2.jpg
// Midnight navy wood wainscoting lower half + caramel-ochre upper salon, Italian posters, trombone & reel-to-reel tape deck, yellow-lemon pillar, upright piano & sand turka
// ---------------------------------------------------------------------------
function buildMkv() {
  const { scene, detailGroup, setTarget, updateDetail, hearts } = createSceneBase('#453949', {
    warmColor: 0xffc680,
    warmIntensity: 1.8,
  });

  const salonWall = getWainscotWallAOMap({
    upperHex: '#96704c',
    lowerHex: '#232c3e',
    trimHex: '#6c4d35',
    splitV: 0.42,
    cornerHex: '#201822',
    warmSpots: [{ u: 0.5, v: 0.65, r: 0.38, color: '#ffd898', alpha: 0.36 }],
  });

  buildClayShell(scene, {
    floorColor: 0x74665c,
    woodFloorHex: '#8d6c54',
    woodLineHex: '#664a38',
    leftWallMap: salonWall,
    rightWallMap: salonWall,
    seamColor: 0x453b42,
    cornerAOColor: '#221a22',
    trimColor: 0x262d3c,
  });

  scene.add(buildLayeredRug([0.3, 0, 0.56], 1.2, ['#944e64', '#e8d8ce', '#bd7a8e']));

  // Signature vintage salon posters + brass trombone relief + reel-to-reel tape deck & yellow-lemon Sicilian pilaster (mkv_1.jpg!)
  scene.add(
    buildFramedArt([-1.98, 1.86, 0.52], Math.PI / 2, 0.5, 0.66, 0x5e4132, 'la_dolce_vita'),
    buildFramedArt([0.12, 1.92, -1.98], 0, 0.48, 0.62, 0x5e4132, 'jazz_sax'),
    // Sicilian yellow-lemon corner pilaster on right wall edge
    makeMesh(roundedBox(0.28, 2.35, 0.14, 0.03), clayMat(0xdfbc58, { roughness: 0.6 }), { pos: [1.62, 1.18, -1.92] }),
    makeMesh(roundedBox(0.82, 0.51, 0.12, 0.035), clayMat(0x343b48), { pos: [0.87, 1.68, -1.88] })
  );
  for (const x of [0.68, 1.06]) {
    const reel = new THREE.Group();
    reel.position.set(x, 1.72, -1.79);
    reel.add(makeMesh(new THREE.CylinderGeometry(0.167, 0.167, 0.036, 28),
      clayMat(0xd9cdaf), {rot: [Math.PI / 2, 0, 0]}));
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI * 2 / 3;
      reel.add(makeMesh(new THREE.CircleGeometry(0.043, 12), clayMat(0x29212a),
        {pos: [0.096 * Math.cos(a), 0.096 * Math.sin(a), 0.02], cast: false}));
    }
    reel.userData.animate = t => { reel.rotation.z = -2.3 * t; };
    scene.add(reel);
  }

  // Brass trombone framed relief on upper caramel wall
  scene.add(
    makeMesh(roundedBox(0.56, 0.34, 0.05, 0.02), clayMat(0x4b3528), { pos: [-0.92, 1.88, -1.96] }),
    makeMesh(new THREE.CylinderGeometry(0.015, 0.055, 0.36, 12), clayMat(0xe2b862, { metalness: 0.55 }), { pos: [-0.92, 1.88, -1.92], rot: [0, 0, Math.PI / 2 - 0.15] })
  );

  // Coffee-on-sand walnut bar + heated sand pit + copper turka + steam
  addContactShadow(scene, 1.65, 0.82, 0.004, 'rect', 0.62);
  scene.add(
    makeMesh(roundedBox(1.52, 0.72, 0.6, 0.06), clayMat(0x523430), { pos: [0.92, 0.36, -1.48] }),
    makeMesh(roundedBox(0.64, 0.1, 0.4, 0.03), clayMat(0xdcb87e), { pos: [0.82, 0.76, -1.48] }),
    makeMesh(new THREE.ConeGeometry(0.058, 0.12, 12), clayMat(0xd48e48, { metalness: 0.5 }), { pos: [0.76, 0.86, -1.48] })
  );
  const steam = buildSteamSystem([0.76, 0.94, -1.48], 5);
  scene.add(steam.group);

  // Walnut upright piano in corner + swaying pianist
  const piano = new THREE.Group();
  piano.position.set(-1.32, 0, -1.48);
  piano.rotation.y = Math.PI / 5;
  addContactShadow(piano, 1.2, 0.72, 0.004, 'rect', 0.6);
  piano.add(
    makeMesh(roundedBox(1.02, 1.08, 0.45, 0.06), clayMat(0x4b3032), { pos: [0, 0.54, 0] }),
    makeMesh(roundedBox(0.92, 0.06, 0.22, 0.02), clayMat(0xf5eee4), { pos: [0, 0.565, 0.22] })
  );
  scene.add(piano);

  const pianist = buildStylizedCharacter({ sweaterColor: 0x8d4c62, pose: 'seated' });
  pianist.root.position.set(0, 0, 0.54);
  pianist.root.rotation.y = Math.PI;
  piano.add(pianist.root);

  const bench = new THREE.Group();
  bench.position.z = pianist.root.position.z;
  const walnut = clayMat(0x4b3032);
  bench.add(
    makeMesh(roundedBox(0.56, 0.08, 0.31, 0.035), clayMat(0xbc7848), { pos: [0, 0.24, 0] }),
    makeMesh(roundedBox(0.52, 0.045, 0.28, 0.012), walnut, { pos: [0, 0.18, 0] })
  );
  for (const x of [-0.22, 0.22]) {
    for (const z of [-0.10, 0.10]) {
      bench.add(makeMesh(roundedBox(0.048, 0.17, 0.048, 0.009), walnut, { pos: [x, 0.085, z] }));
    }
  }
  addContactShadow(bench, 0.66, 0.4, 0.004, 'rect', 0.55);
  piano.add(bench);

  // Anton & Dima at cozy dark oak salon table w/ coffee, wine & candle
  scene.add(buildCurvedTable([0.3, 0, 0.56], { radius: 0.48, topColor: 0x9c6e4b, legColor: 0x3b2c2a }));
  scene.add(
    buildPlatedFood([0.14, 0.59, 0.56], 'latte', 0.11),
    makeMesh(new THREE.CylinderGeometry(0.05, 0.022, 0.15, 14), glassMat(0xa8384d, { opacity: 0.85 }), { pos: [0.46, 0.66, 0.56] })
  );
  scene.add(buildPlushChair([-0.36, 0, 0.56], Math.PI / 2, 0x8d4c62, 0x3b2c2a), buildPlushChair([0.96, 0, 0.56], -Math.PI / 2, 0xc27a68, 0x3b2c2a));
  const couple = buildCouple({ antonPos: [-0.33, 0, 0.56], dimaPos: [0.93, 0, 0.56], cupColor: 0xd99b66 });
  scene.add(couple.group);

  const vinyl = buildVinylTurntable([1.35, 0.76, -1.48]);
  scene.add(vinyl.group);
  detailGroup.add(
    buildSculptedPlant([1.72, 0, 1.48], { potColor: 0x8d4c62, scale: 0.9 }),
    buildPendantLamp([0.3, 2.38, 0.56], { shadeColor: 0xc2707a, glowColor: 0xffd592 })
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
    extraUpdates: [
      (t, dt) => {
        steam.update(t);
        vinyl.disc.rotation.y = t * 3.5;
        pianist.headGroup.rotation.x = 0.15 + Math.sin(t * 4) * 0.14;
        pianist.leftArm.rotation.z = 0.38 * Math.sin(t * 2.4);
        pianist.rightArmGroup.rotation.z = 0.35 * Math.cos(t * 3.2);
        pianist.headGroup.rotation.z = Math.sin(t * 2.0) * 0.08;
        pianist.leftArm.rotation.x = -1.15 + Math.sin(t * 4.0) * 0.05;
        pianist.rightArmGroup.rotation.x = -1.02 - Math.sin(t * 4.0) * 0.05;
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
