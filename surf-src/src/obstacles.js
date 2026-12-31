import * as THREE from 'three';
import { faceY, faceSlope, sToX, sampleAt } from './ocean.js';

// cost: energy lost. r/len: hit radius across / along the wave. lo/hi: band on the face (fraction of FACE_LEN)
// slow: speed lost. hard: drops combo and wobbles harder. drift: sideways wander.
export const OBS={
  weed:{n:'해초',hit:'해초에 걸렸어요!',cost:8,r:1.3,len:2.2,lo:0.25,hi:0.6,slow:4,tilt:1,col:'#ffd23f'},
  debris:{n:'부유물',hit:'부유물에 걸렸어요!',cost:8,r:1.15,len:1.6,lo:0.25,hi:0.65,slow:4,tilt:1,col:'#ffd23f'},
  jelly:{n:'해파리',hit:'해파리에 쏘였어요!',cost:12,r:1.0,len:1.2,lo:0.25,hi:0.68,slow:5,sting:1,tilt:0.6,col:'#ff5fd2'},
  buoy:{n:'부표',hit:'부표 충돌!',cost:15,r:0.85,len:1.0,lo:0.25,hi:0.7,slow:5,hard:1,tilt:0.2,col:'#ff8a2a'},
  log:{n:'유목',hit:'통나무 충돌!',cost:15,r:1.35,len:1.0,lo:0.25,hi:0.65,slow:5,hard:1,tilt:1,drift:0.5,col:'#ff8a2a'},
  surfer:{n:'서퍼',hit:'다른 서퍼와 충돌!',cost:20,r:1.0,len:1.3,lo:0.22,hi:0.55,slow:6,hard:1,tilt:0.4,drift:0.8,col:'#ff5a3c'},
  board:{n:'보디보더',hit:'보디보더와 충돌!',cost:20,r:0.95,len:1.2,lo:0.25,hi:0.6,slow:6,hard:1,tilt:0.9,drift:1.0,col:'#ff5a3c'},
  rock:{n:'바위',hit:'바위에 부딪혔어요!',cost:30,r:1.25,len:1.4,lo:0.12,hi:0.32,slow:8,hard:2,tilt:0,col:'#ff2b2b'},
};
// per spot: spacing in metres and weighted mix
export const MIX={
  waikiki:{gap:320,w:{weed:4,buoy:3,surfer:1.5}},
  bondi:{gap:210,w:{buoy:3,weed:2,surfer:2,board:2,jelly:1.5}},
  uluwatu:{gap:170,w:{surfer:2.5,jelly:2.5,log:2,debris:1.5,rock:1.2}},
  pipeline:{gap:120,w:{rock:1.6,surfer:2,board:2,log:2,jelly:1.5}},
  teahupoo:{gap:105,w:{rock:1.8,log:2.5,board:2,debris:2,jelly:1.5}},
  nazare:{gap:90,w:{rock:2,log:2.5,debris:2.5,buoy:2,jelly:1.5}},
  songjeong:{gap:280,w:{weed:3,buoy:3,surfer:1.5,debris:1}},
  shonan:{gap:220,w:{buoy:3,surfer:2,board:2,debris:1.5,weed:1.5}},
  malibu:{gap:215,w:{surfer:3,board:2,buoy:2,weed:1.5}},
  jeffreys:{gap:160,w:{surfer:2.5,rock:1.2,log:1.5,jelly:2,debris:1.5}},
  hossegor:{gap:115,w:{rock:1.2,surfer:2,board:2.5,log:2,debris:1.5,jelly:1}},
  cloudbreak:{gap:100,w:{rock:2,log:2,debris:2,jelly:1.5,surfer:1.5}},
  mavericks:{gap:85,w:{rock:2.5,log:2.5,debris:2.5,buoy:1.5,jelly:1}},
};
export function pickObs(id,ok){ const w=MIX[id].w; const L=Object.keys(w).filter(ok); let t=L.reduce((a,k)=>a+w[k],0)*Math.random();
  for(const k of L){ t-=w[k]; if(t<=0) return k; } return L[0]; }

const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
export const ampAt=a=>1-smooth(70,290,a);

const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:0.55,...o});
const G={box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(0.5,14,10),cyl:new THREE.CylinderGeometry(0.5,0.5,1,12),cone:new THREE.ConeGeometry(0.5,1,8),dome:new THREE.SphereGeometry(0.5,16,8,0,Math.PI*2,0,Math.PI/2)};
const part=(p,geo,mat,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(G[geo],mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);p.add(m);return m;};

function markTex(col){ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d');
  x.beginPath(); x.moveTo(64,10); x.lineTo(120,108); x.lineTo(8,108); x.closePath(); x.lineJoin='round'; x.lineWidth=12; x.strokeStyle='#1a0806'; x.stroke(); x.fillStyle=col; x.fill();
  x.fillStyle='#1a0806'; x.font='900 72px sans-serif'; x.textAlign='center'; x.fillText('!',64,100);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
function ringTex(){ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,20,64,64,62); g.addColorStop(0,'rgba(255,255,255,0.12)'); g.addColorStop(0.8,'rgba(255,255,255,0.35)'); g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g; x.fillRect(0,0,128,128); x.strokeStyle='#fff'; x.lineWidth=9; x.setLineDash([16,9]); x.beginPath(); x.arc(64,64,54,0,7); x.stroke();
  return new THREE.CanvasTexture(c); }

export function makeObsFactory(base){
  const bark=M(0x6b4426,{roughness:0.9}), cut=M(0xd9b380), kelp=M(0x55601a,{roughness:0.7}), kelp2=M(0x8c7a22), kelp3=M(0x3f5a1a);
  const white=M(0xf2f2ee), blue=M(0x2a7fd4), red=M(0xd8402f), plank=M(0x9a6a3c,{roughness:0.9}), skin=M(0xd9a07a), suit=M(0x1c2430), hair=M(0x3a2a1c);
  const shirts=[0xffd21f,0xff4f6d,0x4fd8ff].map(c=>M(c,{emissive:c,emissiveIntensity:0.15})), boards=[0xffffff,0xff8a2a,0x8a5cff].map(c=>M(c,{roughness:0.3}));
  const jel=new THREE.MeshStandardMaterial({color:0xff40c8,emissive:0xff1fa8,emissiveIntensity:0.8,transparent:true,opacity:0.95,roughness:0.2,side:THREE.DoubleSide});
  const jel2=new THREE.MeshStandardMaterial({color:0xffc2f0,emissive:0xc04ab0,emissiveIntensity:0.6,transparent:true,opacity:0.75});
  const rt=ringTex();
  const ringM={}, markM={};
  for(const k in OBS){ const o=OBS[k]; ringM[k]=new THREE.MeshBasicMaterial({map:rt,color:o.col,transparent:true,depthWrite:false,side:THREE.DoubleSide,});
    markM[k]=new THREE.SpriteMaterial({map:markTex(o.col),depthTest:false,depthWrite:false,transparent:true,toneMapped:false}); }
  function body(type,i){ const b=new THREE.Group(); const sh=shirts[i%3], bd=boards[(i>>1)%3];
    if(type==='rock'||type==='buoy'){ const o=base(type,i); b.add(o.children[0]); if(type==='buoy') b.children[0].scale.setScalar(1.15); }
    if(type==='log'){ part(b,'cyl',bark,0,0.3,0,0.9,3.2,0.9,0,0,Math.PI/2); part(b,'cyl',cut,0,0.3,0,0.75,3.24,0.75,0,0,Math.PI/2); part(b,'cyl',bark,0.4,0.6,0,0.25,0.8,0.25,0,0,-0.6); part(b,'cyl',bark,-0.8,0.3,0.4,0.22,0.7,0.22,1.2); b.rotation.y=0.35; }
    if(type==='weed'){ for(let j=0;j<16;j++){ const a=j*2.4, r=0.3+((j*7)%10)/10; part(b,j%3?'sph':'box',[kelp,kelp2,kelp3][j%3],Math.cos(a)*r*1.3,0.08,Math.sin(a)*r*2.2,0.35,0.14,1.3,0,a,0); } }
    if(type==='debris'){ part(b,'box',plank,-0.5,0.12,-0.6,0.4,0.16,1.8,0,0.5,0.1); part(b,'box',plank,0.5,0.18,0.3,0.35,0.16,1.5,0,-0.8,-0.1); part(b,'box',blue,0.6,0.25,-1.0,0.7,0.55,0.6,0.2,0.4,0.2); part(b,'cyl',white,-0.7,0.2,0.8,0.4,0.8,0.4,Math.PI/2,0,0.6); part(b,'box',red,-0.1,0.2,1.3,0.8,0.35,0.5,0,0.3,0); part(b,'sph',red,0,0.18,0,0.5,0.4,0.5); }
    if(type==='jelly'){ for(const [x,y,z,s] of [[0,0.75,0,1.25],[0.9,0.5,0.7,0.8],[-0.8,0.45,-0.6,0.75]]){ const j=new THREE.Group(); j.position.set(x,y,z); j.scale.setScalar(s); b.add(j);
        part(j,'dome',jel,0,0,0,1.1,1.1,1.1); part(j,'sph',jel2,0,0.05,0,0.6,0.35,0.6); for(let q=0;q<6;q++){const a=q*1.05; part(j,'cyl',jel2,Math.cos(a)*0.3,-0.35,Math.sin(a)*0.3,0.07,0.7,0.07,Math.sin(a)*0.2,0,Math.cos(a)*0.2);} } }
    if(type==='surfer'){ // sitting astride the board, facing out
      part(b,'sph',bd,0,0.08,0,0.75,0.14,2.6); part(b,'cyl',suit,0,0.4,0.1,0.5,0.45,0.36); part(b,'cyl',sh,0,0.85,0.1,0.56,0.6,0.36);
      part(b,'sph',skin,0,1.38,0.1,0.34,0.38,0.34); part(b,'sph',hair,0,1.48,0.13,0.37,0.26,0.37);
      for(const s of[-1,1]){ part(b,'cyl',suit,s*0.3,0.25,0.0,0.2,0.6,0.2,0,0,s*0.7); part(b,'cyl',sh,s*0.4,0.85,0.0,0.16,0.6,0.16,0.4,0,s*0.5); }
      b.rotation.y=0.6; }
    if(type==='board'){ part(b,'box',sh,0,0.14,-0.35,0.75,0.12,1.3); part(b,'sph',suit,0,0.36,0,0.6,0.36,1.1); part(b,'sph',skin,0,0.62,-0.6,0.32,0.34,0.32); part(b,'sph',hair,0,0.7,-0.56,0.35,0.24,0.35);
      for(const s of[-1,1]){ part(b,'cyl',suit,s*0.16,0.3,0.8,0.2,0.8,0.2,Math.PI/2); part(b,'box',shirts[(i+1)%3],s*0.18,0.3,1.35,0.3,0.06,0.5); part(b,'cyl',suit,s*0.36,0.3,-0.5,0.15,0.6,0.15,Math.PI/2); }
      b.scale.setScalar(1.3); }
    return b; }
  return (type,i)=>{ const g=new THREE.Group(), base2=new THREE.Group(), b=body(type,i); base2.add(b); g.add(base2);
    const qg=new THREE.PlaneGeometry(2,2,10,1), ring=new THREE.Mesh(qg,ringM[type]); qg.userData.base=qg.attributes.position.array.slice(); ring.frustumCulled=false; ring.renderOrder=3; g.add(ring);
    const mk=new THREE.Sprite(markM[type]); mk.renderOrder=20; g.add(mk);
    g.userData.b=b; g.userData.tilt=base2; g.userData.ring=ring; g.userData.mk=mk; return g; };
}
const _p={};
// keeps an obstacle glued to the water and sizes its warning marks
export function placeObs(it,d,time,threat){ const O=OBS[it.type], u=it.o.userData, a=it.d-d, P=sampleAt(it.d,_p), A=ampAt(a), x=sToX(it.s,P), y=faceY(x,P)*A, sl=faceSlope(x,P)*A;
  it.o.position.set(x,y+(it.type==='rock'?-0.2:0),-a);
  const ang=Math.atan(Math.min(sl,2)); u.tilt.rotation.z=-ang*O.tilt;
  const big=(0.9+Math.max(0,Math.min(0.7,(P.H-8)/18)))*(it.type==='rock'?0.85:1.15); u.tilt.scale.setScalar(big);
  u.ring.visible=a<90&&a>-4&&!it.hit; u.tilt.visible=!it.hit;
  if(u.ring.visible){ const q=u.ring.geometry.attributes.position, B=u.ring.geometry.userData.base, pulse=1.3+0.1*Math.sin(time*8), o=it.o.position;
    for(let i=0;i<q.count;i++){ const rx=sToX(it.s+B[i*3]*O.r*pulse,P), rs=Math.min(3,faceSlope(rx,P)*A), n=Math.hypot(1,rs); q.setXYZ(i,rx+rs/n*0.15-o.x,faceY(rx,P)*A+0.15/n-o.y,B[i*3+1]*Math.max(1.8,O.len*1.8)*pulse/1.3); } q.needsUpdate=true; }
  u.mk.visible=a>6&&a<120&&!it.hit;
  if(u.mk.visible){ const s=(threat?0.85:0.55)*(1+a/28)*big*(threat?1+0.15*Math.sin(time*14):1); u.mk.scale.set(s,s,1); u.mk.position.set(0.6*big,(it.type==='buoy'?3:2.4)*big+s*0.4,0); }
  const t=time+it.d;
  if(it.type==='jelly') u.b.children.forEach((c,i)=>{c.position.y=0.7+0.15*Math.sin(t*3+i)-i*0.12;});
  else if(it.type==='surfer'||it.type==='board'||it.type==='log'||it.type==='debris'){ u.tilt.position.y=0.06*Math.sin(t*2.5); if(it.type!=='log') u.b.rotation.x=0.06*Math.sin(t*2); }
  else if(it.type==='buoy') u.b.children[0].rotation.z=Math.sin(t*3)*0.12;
}

// green chevron lane on the face marking the power zone
export class PowerLane{
  constructor(cf,hw){ this.cf=cf; this.hw=hw; const N=this.N=48, C=this.C=7; this.pos=new Float32Array(N*C*3); this.uv=new Float32Array(N*C*3); const idx=[];
    for(let i=0;i<N-1;i++) for(let j=0;j<C-1;j++){const k=i*C+j; idx.push(k,k+1,k+C,k+1,k+C+1,k+C);}
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(this.pos,3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aU',new THREE.BufferAttribute(this.uv,3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(idx);
    this.U={uT:{value:0},uOn:{value:0}};
    this.mesh=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:this.U,
      vertexShader:'attribute vec3 aU; varying vec3 vU; void main(){vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader:'uniform float uT,uOn; varying vec3 vU; void main(){ float e=abs(vU.x); float edge=smoothstep(0.92,0.97,e);'+
        'float c=fract((vU.y+e*1.8)/6.0 - uT*0.6); float ch=smoothstep(0.0,0.04,c)*(1.0-smoothstep(0.16,0.22,c))*(1.0-smoothstep(0.45,0.7,e));'+
        'float a=(0.07+0.08*uOn+edge*0.55+ch*(0.32+0.25*uOn))*vU.z; vec3 col=mix(vec3(0.25,1.0,0.45),vec3(0.75,1.0,0.7),max(edge,ch));'+
        'gl_FragColor=vec4(col,clamp(a,0.,1.));}'}));
    this.mesh.frustumCulled=false; this.mesh.renderOrder=1; this.mesh.visible=false; }
  update(game){ this.mesh.visible=false; return; // v4.2: no green lane lines or chevrons on the water; the power zone shows only in the HUD
    if(!this.mesh.visible) return;
    this.U.uT.value=game.time; this.U.uOn.value+=((game.inSweet?1:0)-this.U.uOn.value)*0.15;
    const off=Math.floor(game.d/2)*2, glob=1-smooth(0,0.3,game.tubeK);
    for(let i=0;i<this.N;i++){ const d=off-10+i*2.5, a=d-game.d, P=sampleAt(d,_p), A=ampAt(a), c=this.cf(d), K=game.course.at(d).K, K2=game.course.at(d+25).K;
      const al=glob*(K.tube||K2.tube?0:1)*smooth(-8,0,a)*(1-smooth(50,105,a))*(1-Math.min(1,P.F*2));
      for(let j=0;j<this.C;j++){ const e=j/(this.C-1)*2-1, x=sToX(c+e*this.hw,P), sl=faceSlope(x,P)*A, n=Math.hypot(1,sl), o=(i*this.C+j)*3;
        this.pos[o]=x+sl/n*0.1; this.pos[o+1]=faceY(x,P)*A+0.1/n; this.pos[o+2]=-a; this.uv[o]=e; this.uv[o+1]=d%600; this.uv[o+2]=al*0.85; } }
    const at=this.mesh.geometry.attributes; at.position.needsUpdate=at.aU.needsUpdate=true; }
}
