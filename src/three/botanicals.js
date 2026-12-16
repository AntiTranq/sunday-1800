import * as T from 'three';
import { clayMat, makeMesh, addContactShadow } from './primitives.js';

const pots = {
  cactus: [0xe3aa70, .21, .26],
  lavender: [0xeee0bb, .16, .37],
  tulips: [0x328c89, .17, .41],
  snake: [0xe2a035, .19, .34],
  lemon: [0xc15e39, .2, .3],
  daisies: [0x5482ab, .14, .42],
};

export function buildBotanical(pos, kind) {
  const root = new T.Group();
  root.position.set(...pos);
  const [color, radius, h] = pots[kind];
  const vase = kind === 'daisies' || kind === 'tulips';
  const profile = vase
    ? [[0,0],[.72,0],[1,.22],[1.08,.46],[.96,.6],[.56,.82],[.56,.94],[.64,1],[0,1]]
    : [[0,0],[.74,0],[.96,.84],[1,.86],[1,1],[0,1]];
  root.add(makeMesh(new T.LatheGeometry(profile.map(([x,y]) => new T.Vector2(x*radius,y*h)), 24), clayMat(color)));
  root.add(makeMesh(new T.CylinderGeometry(radius*(vase?.48:.89), radius*.45,.01,24), clayMat(0x513326), {pos:[0,h,0]}));
  addContactShadow(root, radius*3, radius*3);

  // Batch the leaves, stems and petals into one draw call per arrangement.
  const parts = [];
  function oval(x,y,z,w,l,d,tint,tilt=0,turn=0) {
    const obj = new T.Object3D();
    obj.position.set(x,y,z);
    obj.rotation.set(0,turn,tilt,'YXZ');
    obj.scale.set(w,l,d);
    obj.updateMatrix();
    parts.push([obj.matrix,tint]);
  }
  if (kind === 'cactus') {
    for (const [x,y,a] of [[0,.45,0],[-.15,.63,.74],[.113,.712,-.48],[-.22,.86,-.1]]) {
      oval(x,y,-x,.118,.203,.062,0x569467,a,.785);
      for (let i=-1;i<=1;i++) oval(x+.044-i*.063*Math.sin(a)*.707,y+i*.063*Math.cos(a),.044-x+i*.063*Math.sin(a)*.707,.012,.014,.012,0xf5d688);
    }
    for (let i=-1;i<=1;i++) oval(-.22+i*.035,1.07,.22,.036,.058,.035,0xff5581,-i*.7);
  } else if (kind === 'lemon') {
    oval(0,.58,0,.043,.39,.043,0x79492b);
    oval(0,.96,0,.29,.31,.29,0x44743a);
    for(let i=0;i<14;i++) {
      const a=i*2.4, y=.76+i*.032, r=.23-Math.abs(y-.96)*.45;
      const x=r*Math.cos(a), z=r*Math.sin(a);
      oval(x,y,z,.15,.17,.15,i%2?0x648f39:0x397141);
      if(i%3!==1) oval(x*1.6,y-.046,z*1.6,.062,.082,.062,0xffc526,.4);
    }
  } else {
    const count = {snake:12, lavender:15, daisies:5, tulips:7}[kind];
    for(let i=0;i<count;i++) {
      const a=i*2.4, spread=Math.sqrt(i/count);
      const length=(kind==='snake'?.94:.72)-.22*spread+.07*Math.sin(i*4);
      const tilt=spread*(kind==='snake'?.35:.57);
      const x=Math.cos(a)*Math.sin(tilt)*length, z=-Math.sin(a)*Math.sin(tilt)*length;
      const y=h+Math.cos(tilt)*length;
      const blade=kind==='snake';
      const w=blade?.062:.012;
      oval(x/2,(h+y)/2,z/2,w,length*.51,blade?.033:w,i%2?0x558745:0x34674b,-tilt,a);
      if(blade) {
        oval(x/2+.028*Math.cos(a),(h+y)/2,z/2-.028*Math.sin(a),.04,length*.48,.023,0xc0c859,-tilt,a);
        continue;
      }
      oval(x*.72,(h+y)/2,z*.72,.036,.15,.047,0x649541,-tilt-.36,a);
      if(kind==='lavender') {
        oval(x,y,z,.042,.125,.042,i%2?0x9861c8:0xbf92f2,-tilt,a);
      } else if(kind==='tulips') {
        for(let j=0;j<3;j++) oval(x+.046*Math.cos(j*2.1),y,z+.046*Math.sin(j*2.1),.061,.12,.061,[0xff604f,0xffab74,0xf74477][i%3],-tilt*.5,a);
      } else {
        for(let j=0;j<8;j++) {
          const u=.068*Math.cos(j*Math.PI/4), v=.068*Math.sin(j*Math.PI/4);
          oval(x+u-v*.48,y+v,z-u-v*.48,.044,.048,.044,0xfff5dc);
        }
        oval(x+.024,y+.024,z+.024,.06,.06,.06,0xffb120);
      }
    }
  }
  const mesh = new T.InstancedMesh(new T.SphereGeometry(1,12,8),clayMat(0xffffff),parts.length);
  parts.forEach(([matrix,tint],i) => {
    mesh.setMatrixAt(i,matrix);
    mesh.setColorAt(i,new T.Color(tint));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  root.add(mesh);
  return root;
}
