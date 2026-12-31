import * as THREE from 'three';
import { boardById, boardCanvas } from './boards.js';
import { faceY, sToX, FACE_LEN } from './ocean.js';
import { OBS, makeObsFactory } from './obstacles.js';

export class Spray{
  constructor(max=2400){
    this.max=max; this.cap=max; this.i=0;
    this.pos=new Float32Array(max*3).fill(-999); this.vel=new Float32Array(max*3); this.dat=new Float32Array(max*2); this.life=new Float32Array(max); this.age=new Float32Array(max); this.st=new Float32Array(max*3);
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(this.pos,3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aD',new THREE.BufferAttribute(this.dat,2).setUsage(THREE.DynamicDrawUsage));
    this.mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uK:{value:500},uLight:{value:new THREE.Vector3(1,1,1)}},
      vertexShader:'attribute vec2 aD; uniform float uK; varying float vA; varying float vS; void main(){vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=min(160.,aD.x*uK/max(-mv.z,0.5)); vA=aD.y*smoothstep(0.8,3.0,-mv.z); vS=fract(float(gl_VertexID)*0.618);}',
      fragmentShader:`uniform vec3 uLight; varying float vA,vS; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c)*2.; if(r>1.) discard; float n=0.75+0.25*sin(c.x*14.+vS*20.)*sin(c.y*13.+vS*9.);
        float a=pow(1.-r,1.6)*vA*n; gl_FragColor=vec4(vec3(1.0,1.04,1.08)*(0.85+0.3*(0.5-gl_PointCoord.y))*uLight,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
    this.points=new THREE.Points(g,this.mat); this.points.frustumCulled=false; this.points.renderOrder=5;
  }
  emit(x,y,z,vx,vy,vz,size,life,alpha=0.8,grow=1.5,grav=9){
    const i=this.i; this.i=(this.i+1)%this.cap; const p=this.pos,v=this.vel,k=i*3;
    p[k]=x;p[k+1]=y;p[k+2]=z;v[k]=vx;v[k+1]=vy;v[k+2]=vz; this.life[i]=life; this.age[i]=0; this.st[k]=size;this.st[k+1]=alpha;this.st[k+2]=grav;
  }
  burst(p,n,power=6,adv=0){ n=Math.round(n*this.cap/this.max);
    for(let i=0;i<n;i++){const a=Math.random()*6.283,r=Math.random()*power,up=(0.4+Math.random())*power;
      this.emit(p.x+(Math.random()-.5),p.y,p.z+(Math.random()-.5),Math.cos(a)*r*0.7,up,Math.sin(a)*r*0.7+adv,0.15+Math.random()*0.6,0.6+Math.random()*0.8,0.55+Math.random()*0.4);} }
  update(dt,scroll){
    const p=this.pos,v=this.vel,d=this.dat;
    for(let i=0;i<this.max;i++){ if(this.life[i]<=0) continue; const k=i*3; this.age[i]+=dt; const t=this.age[i]/this.life[i];
      if(t>=1){this.life[i]=0;p[k+1]=-999;d[i*2+1]=0;continue;}
      v[k+1]-=this.st[k+2]*dt; const dr=Math.exp(-1.2*dt); v[k]*=dr;v[k+2]*=dr;
      p[k]+=v[k]*dt;p[k+1]+=v[k+1]*dt;p[k+2]+=v[k+2]*dt+scroll;
      d[i*2]=this.st[k]*(0.6+1.4*t); d[i*2+1]=this.st[k+1]*(1-t)*Math.min(1,t*8); }
    const g=this.points.geometry; g.attributes.position.needsUpdate=true; g.attributes.aD.needsUpdate=true;
  }
  clear(){this.life.fill(0);this.pos.fill(-999);this.dat.fill(0);}
}

// foam wake laid on the face
export class Wake{
  constructor(tex,n=60){
    this.n=n; this.pts=[]; this.acc=0;
    const g=new THREE.BufferGeometry(); this.pos=new Float32Array(n*6); this.uv=new Float32Array(n*4); this.al=new Float32Array(n*2);
    g.setAttribute('position',new THREE.BufferAttribute(this.pos,3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aU',new THREE.BufferAttribute(this.uv,2).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aA',new THREE.BufferAttribute(this.al,1).setUsage(THREE.DynamicDrawUsage));
    const idx=[]; for(let i=0;i<n-1;i++){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);} g.setIndex(idx);
    this.mesh=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uF:{value:tex}},polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,
      vertexShader:'attribute vec2 aU; attribute float aA; varying vec2 vU; varying float vA; void main(){vU=aU;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform sampler2D uF; varying vec2 vU; varying float vA; void main(){ float e=1.-abs(vU.x*2.-1.); vec4 f=texture2D(uF,vU*vec2(0.5,0.25)); float a=smoothstep(0.35,0.95,e*0.6+f.r*0.7+f.g*0.3-0.3)*vA*smoothstep(0.,0.4,e);
      gl_FragColor=vec4(1.05,1.1,1.15,a*0.7);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));
    this.mesh.frustumCulled=false; this.mesh.renderOrder=2;
  }
  clear(){this.pts=[];}
  update(dt,d,s,on,w){
    this.acc+=dt;
    if(!this.pts.length||this.acc>0.03){this.acc=0;this.pts.unshift({d,s,on:on?1:0,w,t:0}); if(this.pts.length>this.n)this.pts.pop();}
    else {const p=this.pts[0]; p.d=d;p.s=s;p.on=on?1:0;}
    for(let i=0;i<this.n;i++){ const p=this.pts[Math.min(i,this.pts.length-1)]; if(i<this.pts.length)p.t+=dt;
      const age=p.t/1.6, hw=0.13+p.t*0.4+p.w*0.2, z=d-p.d;
      for(let k=0;k<2;k++){const x=sToX(p.s-p.t*0.6+(k?hw:-hw)); const o=(i*2+k)*3; this.pos[o]=x+0.03;this.pos[o+1]=faceY(x)+0.05;this.pos[o+2]=z;
        this.uv[(i*2+k)*2]=k; this.uv[(i*2+k)*2+1]=p.d%1000; this.al[i*2+k]=p.on*Math.max(0,1-age)*(i>=this.pts.length?0:1);} }
    const a=this.mesh.geometry.attributes; a.position.needsUpdate=a.aU.needsUpdate=a.aA.needsUpdate=true;
  }
}

export function makeBoard(c,id='basic'){
  const def=boardById(id); if(def.id!=='basic') return makeCustomBoard(def);
  // board along Z, nose at -Z, length 2.0
  const L=2.0, NS=28, NR=20, pos=[],uvs=[],idx=[];
  for(let i=0;i<=NS;i++){ const t=i/NS; // 0 tail 1 nose
    const w=0.27*Math.pow(Math.sin(Math.PI*Math.min(1,0.12+t*0.88)),0.55)*(t<0.05?0.8:1)*(i===NS?0.02:1)*(1-0.1*t);
    const th=0.034*Math.sin(Math.PI*(0.08+t*0.9)); const rock=0.13*Math.pow(Math.max(0,t-0.55)/0.45,2)+0.05*Math.pow(Math.max(0,0.3-t)/0.3,2);
    for(let j=0;j<=NR;j++){ const a=j/NR*Math.PI*2; const cx=Math.cos(a), cy=Math.sin(a); pos.push(cx*w,rock+Math.sign(cy)*Math.pow(Math.abs(cy),0.6)*th,L/2-t*L); uvs.push(0.5+cx*w/0.56,t); } }
  for(let i=0;i<NS;i++)for(let j=0;j<NR;j++){const k=i*(NR+1)+j; idx.push(k,k+NR+1,k+1,k+1,k+NR+1,k+NR+2);}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2)); g.setIndex(idx); g.computeVertexNormals();
  const cv=document.createElement('canvas'); cv.width=256; cv.height=1024; const x=cv.getContext('2d');
  x.fillStyle='#f4f1ea'; x.fillRect(0,0,256,1024); x.fillStyle=c[0]; x.fillRect(0,0,256,330); x.fillStyle=c[1]; x.beginPath(); x.moveTo(0,330);x.lineTo(256,250);x.lineTo(256,420);x.lineTo(0,500);x.fill();
  x.fillStyle=c[2]; x.fillRect(0,530,256,18); x.fillRect(0,566,256,8); x.fillStyle='#6b4a2c'; x.fillRect(126,0,4,1024);
  x.fillStyle='#222831'; x.fillRect(60,800,136,190);
  const tx=new THREE.CanvasTexture(cv); tx.colorSpace=THREE.SRGBColorSpace; tx.anisotropy=8;
  const b=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tx,roughness:0.25,side:THREE.DoubleSide})); b.castShadow=true; b.userData.boardId='basic';
  const fin=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.13,4),new THREE.MeshStandardMaterial({color:0x222222})); fin.scale.set(0.2,1,1.4); fin.rotation.x=Math.PI; fin.position.set(0,-0.05,0.8); b.add(fin);
  return b;
}

const boardTex={};
function makeCustomBoard(def){
  const L=2.0, NS=40, NR=24, pos=[],uvs=[],idx=[];
  for(let i=0;i<=NS;i++){ const t=i/NS;
    let w=0.27*Math.pow(Math.sin(Math.PI*Math.min(1,0.12+t*0.88)),0.55)*(t<0.05?0.8:1)*(i===NS?0.02:1)*(1-0.1*t)*def.w;
    if(def.id==='wood') w=0.30*Math.pow(Math.sin(Math.PI*Math.min(1,0.08+t*0.92)),0.36)*(i===NS?0.02:1);
    if((def.id==='sunset'||def.id==='nebula')&&t<0.45) w*=1+0.13*(1-t/0.45);
    if(def.id==='arrow'&&t>0.5) w*=1-0.2*(t-0.5)/0.5;
    const th=0.034*Math.sin(Math.PI*(0.08+t*0.9)); const rock=0.13*Math.pow(Math.max(0,t-0.55)/0.45,2)+0.05*Math.pow(Math.max(0,0.3-t)/0.3,2);
    for(let j=0;j<=NR;j++){ const a=j/NR*Math.PI*2, cx=Math.cos(a), cy=Math.sin(a);
      let z=L/2-t*L;
      
      pos.push(cx*w,rock+Math.sign(cy)*Math.pow(Math.abs(cy),0.6)*th,z); uvs.push(0.5+cx*0.48,t); } }
  for(let i=0;i<NS;i++)for(let j=0;j<NR;j++){const k=i*(NR+1)+j; idx.push(k,k+NR+1,k+1,k+1,k+NR+1,k+NR+2);}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2)); g.setIndex(idx); g.computeVertexNormals();
  let tx=boardTex[def.id];
  if(!tx){tx=boardTex[def.id]=new THREE.CanvasTexture(boardCanvas(def.id));tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;}
  const b=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tx,roughness:.3,metalness:def.id==='nebula'?.15:0,side:THREE.DoubleSide}));
  b.castShadow=true; b.scale.z=def.l; b.userData.boardId=def.id;
  const layouts={twin:[[-.15,.72,.20,.21],[.15,.72,.20,.21]],long:[[0,.70,.27,.28]],quad:[[-.16,.62,.14,.16],[.16,.62,.14,.16],[-.12,.83,.17,.17],[.12,.83,.17,.17]],thruster:[[-.16,.68,.16,.17],[.16,.68,.16,.17],[0,.84,.20,.19]]};
  const finCol={sunset:'#7b2d5e',wood:'#2f6f62',mint:'#167d9c',arrow:'#0c2d78',ember:'#ff3d32',aurora:'#39e6a4',nebula:'#f4c95d'}[def.id];
  const mat=new THREE.MeshStandardMaterial({color:finCol,roughness:.3,metalness:def.id==='nebula'?.65:.1,side:THREE.DoubleSide});
  for(const [fx,fz,fh,fl] of layouts[def.fin]){
    const sh=new THREE.Shape(); sh.moveTo(0,0); sh.lineTo(fl,0); sh.quadraticCurveTo(fl*.95,fh*.45,fl*1.05,fh); sh.quadraticCurveTo(fl*.45,fh*.78,0,0);
    const fg=new THREE.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:8});
    fg.rotateY(-Math.PI/2);
    const fin=new THREE.Mesh(fg,mat); fin.scale.y=-1; fin.position.set(fx,.015,fz-fl/2); fin.rotation.z=-fx*.8; fin.castShadow=true; b.add(fin);
  }
  return b;
}
export function disposeBoard(b){
 if(!b)return;
 const mats=new Set();
 b.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)mats.add(o.material);});
 for(const m of mats){if(m.map&&(!b.userData.boardId||b.userData.boardId==='basic'))m.map.dispose();m.dispose();}
}

function rockGeo(seed){
  const g=new THREE.IcosahedronGeometry(1,5); const p=g.attributes.position; const v=new THREE.Vector3();
  const n=(x,y,z)=>Math.sin(x*2.1+seed)*Math.cos(y*1.7+seed*2)+Math.sin(z*2.9+x*1.3+seed);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i); const r=1+0.22*n(v.x,v.y,v.z)+0.08*n(v.x*3.1,v.y*3.3,v.z*2.7)+0.03*n(v.x*9,v.y*8,v.z*7); v.multiplyScalar(r); p.setXYZ(i,v.x,v.y,v.z);}
  g.deleteAttribute('normal'); g.computeVertexNormals(); 
  // smooth normals by position
  const nor=g.attributes.normal, map=new Map(), key=i=>p.getX(i).toFixed(3)+p.getY(i).toFixed(3)+p.getZ(i).toFixed(3);
  for(let i=0;i<p.count;i++){const k=key(i); let m=map.get(k); if(!m)map.set(k,m=[0,0,0]); m[0]+=nor.getX(i);m[1]+=nor.getY(i);m[2]+=nor.getZ(i);}
  for(let i=0;i<p.count;i++){const m=map.get(key(i)); v.set(...m).normalize(); nor.setXYZ(i,v.x,v.y,v.z);}
  return g;
}
export function makeProps(tex){
  const groups={rock:[],buoy:[],coin:[],energy:[]};
  const rm=new THREE.MeshStandardMaterial({map:tex.rock,roughness:0.55,bumpMap:tex.rock,bumpScale:2}); rm.map.repeat.set(2,2);
  const rg=[rockGeo(1),rockGeo(4),rockGeo(9)];
  const ringG=new THREE.RingGeometry(0.8,1.8,40,1); ringG.rotateX(-Math.PI/2);
  const ringM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uF:{value:tex.foam},uT:{value:0}},side:THREE.DoubleSide,
    vertexShader:'varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D uF;uniform float uT;varying vec3 vP;void main(){float r=(length(vP.xz)-0.8);float f=texture2D(uF,vP.xz*0.5+uT*0.1).r;float a=smoothstep(0.2,0.6,f+(1.-r)*0.6-0.1)*(1.-smoothstep(0.3,1.,r));gl_FragColor=vec4(0.95,0.98,1.,a);}'});
  const coinG=new THREE.CylinderGeometry(0.36,0.36,0.07,32); coinG.rotateX(Math.PI/2);
  const rimG=new THREE.TorusGeometry(0.27,0.025,8,28);
  const coinM=new THREE.MeshStandardMaterial({color:0xffc23a,metalness:0.9,roughness:0.25,emissive:0x6a4200,emissiveIntensity:0.8});
  const glowC=document.createElement('canvas'); glowC.width=glowC.height=64; const gx=glowC.getContext('2d'); const gr=gx.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,220,120,.55)');gr.addColorStop(1,'rgba(255,200,80,0)'); gx.fillStyle=gr; gx.fillRect(0,0,64,64);
  const glowM=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(glowC),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true});
  const prof=[[0,-0.5],[0.45,-0.4],[0.55,0],[0.5,0.25],[0.28,0.5],[0.12,1.5],[0.16,1.6],[0.1,1.8],[0,1.85]].map(a=>new THREE.Vector2(...a));
  const buoyG=new THREE.LatheGeometry(prof,24); const buoyM=new THREE.MeshStandardMaterial({color:0xe2511c,roughness:0.4});
  const bandG=new THREE.CylinderGeometry(0.2,0.25,0.3,20); const bandM=new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:0.4});
  const lampG=new THREE.SphereGeometry(0.12,12,8), lampM=new THREE.MeshStandardMaterial({color:0xffdd55,emissive:0xffaa00});
  const boltS=new THREE.Shape([[0.15,0.65],[-0.35,-0.08],[-0.02,-0.08],[-0.15,-0.65],[0.35,0.12],[0.03,0.12]].map(q=>new THREE.Vector2(...q)));
  const boltG=new THREE.ExtrudeGeometry(boltS,{depth:0.18,bevelEnabled:false}); boltG.translate(0,0,-0.09);
  const boltM=new THREE.MeshStandardMaterial({color:0x7dff6a,emissive:0x2bd63a,emissiveIntensity:1.3,roughness:0.3});
  const boltR=new THREE.TorusGeometry(0.78,0.06,8,36), boltG2=new THREE.SpriteMaterial({map:glowM.map,color:0x40ff80,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true});
  function make(type,i){
    const g=new THREE.Group();
    if(type==='rock'){const m=new THREE.Mesh(rg[i%3],rm); m.scale.set(1.1,1.3,1.2); m.rotation.y=i; g.add(m); const r=new THREE.Mesh(ringG,ringM); g.add(r);}
    if(type==='buoy'){const m=new THREE.Mesh(buoyG,buoyM); const b=new THREE.Mesh(bandG,bandM); b.position.y=0.85; const l=new THREE.Mesh(lampG,lampM); l.position.y=1.9; const inner=new THREE.Group(); inner.add(m,b,l); g.add(inner); const r=new THREE.Mesh(ringG,ringM); r.scale.setScalar(0.55); g.add(r);}
    if(type==='coin'){const inner=new THREE.Group(); inner.add(new THREE.Mesh(coinG,coinM)); for(const z of[-0.04,0.04]){const r=new THREE.Mesh(rimG,coinM);r.position.z=z;inner.add(r);} g.add(inner); const s=new THREE.Sprite(glowM); s.scale.setScalar(1.5); g.add(s);}
    if(type==='energy'){const inner=new THREE.Group(); inner.add(new THREE.Mesh(boltG,boltM),new THREE.Mesh(boltR,boltM)); g.add(inner); const s=new THREE.Sprite(boltG2); s.scale.setScalar(3); g.add(s);}
    return g;
  }
  let cnt=0; const obsF=makeObsFactory(make); for(const k in OBS) groups[k]=[];
  return {ringM,get(type){const o=groups[type].pop()||(OBS[type]?obsF(type,cnt++):make(type,cnt++)); o.userData.type=type; o.visible=true; o.scale.setScalar(1); return o;}, put(o){o.visible=false;o.removeFromParent();groups[o.userData.type].push(o);}};
}

// Painted coastline panoramas placed around the horizon, one set per spot.
const LAYOUT={ // [angular width deg, center azimuth deg (+ = right), vertical stretch, haze, wrap]
  waikiki:[86,-22,1.2,0.12,0],bondi:[90,-18,1.15,0.15,0],uluwatu:[86,-16,0.95,0.15,0],pipeline:[92,-18,1.12,0.12,0],teahupoo:[96,-18,1.2,0.12,0],nazare:[94,-16,1.3,0.2,0],
  songjeong:[90,-20,1.15,0.12,0],shonan:[96,-20,1.1,0.1,1],malibu:[116,-18,1.15,0.12,0],jeffreys:[92,-20,1.08,0.14,0],hossegor:[88,-20,1.12,0.16,1],cloudbreak:[94,-22,1.0,0.18,0],mavericks:[88,-20,1.25,0.35,0]};
export function makeCoast(sky){
  const g=new THREE.Group(), cache={}, TL=new THREE.TextureLoader(); let cur=null;
  // v4.9: sit cleanly on the 3D ocean horizon (y=0) with no stretched skirt or depth-offset override.
  // The ocean mesh extends to 3200m and naturally occludes anything below y=0; soft horizon mist blends the waterline.
  const card=(mat,deg,az,asp,st,flip,rep=1,hc)=>{ const R=2200, D=Math.PI/180; const w=deg*D*R, h=hc??(w/rep)/asp*st; const N=rep>1?64:32,pos=[],uv=[],idx=[];
    const yb=-h*0.06-4;
    for(let i=0;i<=N;i++){ const u=i/N, a=(az+(u-0.5)*deg)*D, x=Math.sin(a)*R, z=-Math.cos(a)*R; const tu=(flip?1-u:u)*rep;
      pos.push(x,yb,z,x,h,z); uv.push(tu,0,tu,1); if(i<N){const k=i*2; idx.push(k,k+1,k+2,k+1,k+3,k+2);} }
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.setIndex(idx);
    const m=new THREE.Mesh(geo,mat); m.frustumCulled=false; return m; };
  return {group:g, fade(k){ const grp=cache[cur]; if(!grp||!grp.userData.uSide) return; grp.userData.uSide.value=k; }, set(sp){ for(const k in cache) cache[k].visible=false; cur=sp.id; if(cache[sp.id]){cache[sp.id].visible=true;return;}
    const grp=cache[sp.id]=new THREE.Group(); g.add(grp); const [deg,az,st,haze,wrap]=LAYOUT[sp.id];
    TL.load('assets/b_'+sp.id+'.webp',t=>{ t.colorSpace=THREE.SRGBColorSpace; if(wrap) t.wrapS=THREE.RepeatWrapping; const asp=t.image.width/t.image.height;
      const uSide={value:1}; grp.userData.uSide=uSide;
      const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{map:{value:t},HOR:sky.U.HOR,uHaze:{value:haze},uOp:{value:1},uEdge:{value:wrap?0:1},uTint:{value:new THREE.Vector3(...sp.light)}},
        vertexShader:'varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:'uniform sampler2D map; uniform vec3 HOR,uTint; uniform float uHaze,uOp,uEdge; varying vec2 vU; void main(){ vec4 c=texture2D(map,vU); float f=smoothstep(0.03,0.16,vU.y); vec3 tint=mix(vec3(1.),uTint,0.5); vec3 col=mix(HOR,c.rgb*tint,f*(1.-uHaze)); float ef=uEdge>0.5?smoothstep(0.0,0.05,vU.x)*smoothstep(1.0,0.95,vU.x):1.0; gl_FragColor=vec4(col,c.a*uOp*ef);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
      if(wrap){
        // Single continuous 240-deg seamless panorama (hossegor, shonan) -> zero seams anywhere
        const span=240, rep=span/deg;
        grp.add(card(mat,span,-20,asp,st,false,rep));
      } else {
        const side=mat.clone(); side.uniforms.HOR=sky.U.HOR; side.uniforms.uOp=uSide; side.uniforms.map=mat.uniforms.map; side.uniforms.uHaze={value:Math.min(0.65,haze+0.2)};
        const farR=mat.clone(); farR.uniforms.HOR=sky.U.HOR; farR.uniforms.map=mat.uniforms.map; farR.uniforms.uHaze={value:Math.min(0.65,haze+0.2)};
        const wR=deg*0.75, wL=deg*0.72, gap=6;
        const cC=card(mat,deg,az,asp,st,false,1);
        const cR=card(farR,wR,az+deg*0.5+wR*0.5+gap,asp,st*0.72,false,1);
        const cL=card(side,wL,az-deg*0.5-wL*0.5-gap,asp,st*0.7,false,1);
        grp.add(cL,cR,cC);
      }
    }); }};
}
