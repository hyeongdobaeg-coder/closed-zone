// v5.2: cinematic full-body camera for air tricks. Faces remain distant; portrait cut-ins are unchanged.
import * as THREE from 'three';
import { faceY, cyc, waterY } from './ocean.js';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=f=>{f=clamp(f,0,1);return f*f*(3-2*f);};
const D=Math.PI/180;

export function closeupCam(g,dt,snap,port,landShow){
  const cam=g.w.camera,p=g.root.position;
  let c=g.cc;
  if(snap||!c) c=g.cc={k:0,hold:0,w:0,air:null,punch:9,gate:1};
  const a=g.state==='air'&&!g.ended?g.air:null;
  if(a!==c.air){
    if(a){ c.fit=1; c.dx=0; c.dy=0; if(c.air&&c.w>0) c.k=0; }
    if(!a&&c.air){
      // Landing or wipe-out: a normal landing has already pulled the camera back.
      c.k=c.w; c.hold=0;
    }
    c.air=a; c.punch=9; c.hold=0;
  }
  const enabled=g.closeupOn!==false&&!g.camOv;
  let target=0;
  if(a&&enabled){
    const rem=a.T-a.t;
    if(g.trick&&a.tricked){
      c.hold=a.chart?0.48:0.22;
      c.level=a.chart?1:0.52;
    }
    if(c.hold>0) target=c.level||1;
    if(!(g.trick&&a.tricked)) c.hold=Math.max(0,c.hold-dt);
    if(!c.hold) target=0;
    // Keep the existing trick close-up duration and restore the camera before touchdown.
    c.gate=ease((rem-(landShow+0.02))/0.34);
    if(rem<=landShow+0.02) c.gate=0;
  } else if(!enabled){
    c.hold=0;
  } else {
    c.hold=0;
  }
  if(target>c.k) c.k=Math.min(target,c.k+dt/0.30*target);
  else if(target<c.k) c.k=Math.max(target,c.k-dt/0.36);
  if(a&&c.gate<=0){ c.k=0; c.hold=0; }
  if(!enabled&&c.k<=0) c.k=0;
  c.punch+=dt;
  const gate=a?c.gate:1;
  // Free tricks use a partial blend. Scale partial values so a light push is still visibly smooth.
  const level=c.level||1;
  const w=ease(c.k/level)*level*gate;
  c.w=w;
  c.punchW=0;

  const restore=()=>{
    if(c.applied){
      cam.fov=g.fov; cam.clearViewOffset(); cam.updateProjectionMatrix(); c.applied=false;
    }
  };
  if(w<=1e-5){ c.w=0; restore(); return; }

  const pt=c.punch;
  const punch=pt<0.42?(pt<0.08?ease(pt/0.08):1-ease((pt-0.08)/0.34)):0;
  c.punchW=punch*w;

  const H=((g.surfer&&g.surfer.L&&g.surfer.L.height)||1.75)*1.08;
  const center=new THREE.Vector3();
  g.pivot.updateWorldMatrix(true,false);
  g.pivot.getWorldPosition(center);
  // Blend between the upright body center and the rotating pivot so flips stay framed without jitter.
  const upright=new THREE.Vector3(0,H*0.47,0);
  g.root.localToWorld(upright);
  const flipped=!!(g.trick&&(g.trick.def.fam==='flip'||g.trick.k==='rodeo'));
  c.flip=c.flip||0; c.flip+=( (flipped?1:0)-c.flip)*(1-Math.exp(-10*dt));
  center.lerp(upright,0.35);
  const focus=upright.clone().lerp(center,0.55+0.45*c.flip);

  const drift=a?clamp(a.t/Math.max(0.1,a.T),0,1):0;
  const az=(port?43+7*drift:57+8*drift)*D;
  const dist=6.7;
  let cy=focus.y-0.12;
  const cp=new THREE.Vector3(focus.x+Math.sin(az)*dist,cy,focus.z+Math.cos(az)*dist);
  const floor=Math.max(faceY(cp.x+cyc.off),faceY(cp.x),waterY(cp.x,cp.z,g.d))+0.65;
  if(cp.y<floor) cp.y=floor;

  // Keep the actual head (including flips) at least as far away as the existing gameplay camera limit.
  const head=new THREE.Vector3();
  const hb=g.surfer&&g.surfer.bones&&g.surfer.bones.Head;
  if(hb) hb.getWorldPosition(head); else head.set(p.x,p.y+1.55,p.z);

  const base=cam.position.clone();
  const v0=base.clone().sub(focus), v1=cp.clone().sub(focus);
  const r0=v0.length(), r1=v1.length();
  const a0=Math.atan2(v0.x,v0.z), a1=Math.atan2(v1.x,v1.z);
  let da=a1-a0; while(da>Math.PI)da-=Math.PI*2; while(da<-Math.PI)da+=Math.PI*2;
  const e0=Math.asin(clamp(v0.y/(r0||1),-1,1)), e1=Math.asin(clamp(v1.y/(r1||1),-1,1));
  const aa=a0+da*w, ee=e0+(e1-e0)*w, rr=r0+(r1-r0)*w;
  cam.position.set(focus.x+Math.sin(aa)*Math.cos(ee)*rr, focus.y+Math.sin(ee)*rr, focus.z+Math.cos(aa)*Math.cos(ee)*rr);
  if(punch>0){
    const sh=0.035*punch*w;
    cam.position.x+=Math.sin(pt*71)*sh;
    cam.position.y+=Math.cos(pt*59)*sh;
  }
  const water=Math.max(faceY(cam.position.x+cyc.off),waterY(cam.position.x,cam.position.z,g.d))+0.5;
  if(cam.position.y<water) cam.position.y=water;

  const MIN=6.0;
  for(let i=0;i<3;i++){
    const anchors=[head,new THREE.Vector3(p.x,p.y+((g.surfer&&g.surfer.L&&g.surfer.L.eye)||1.55),p.z)];
    for(const an of anchors){
      const d=cam.position.distanceTo(an);
      if(d<MIN&&d>1e-4){ cam.position.sub(an).multiplyScalar(MIN/d).add(an); }
    }
  }

  // Desired full-body framing. The board and spread arms must fit inside narrow portrait screens.
  const depth=cam.position.distanceTo(focus);
  const closeDepth=cp.distanceTo(focus);
  let frac=(port?0.455:0.51)*(1+0.08*punch);
  // Portrait width: choose a slightly wider lens on unusually narrow screens.
  if(port&&cam.aspect<0.44) frac*=Math.max(0.9,cam.aspect/0.44);
  const tanClose=H/(2*frac*closeDepth);
  const tanBase=Math.tan(g.fov*D/2);
  let tanF=Math.exp(Math.log(tanBase)*(1-w)+Math.log(Math.min(tanBase,tanClose))*w);
  // Never enlarge the rider beyond 55% of the screen during a close-up.
  const cap=H/(2*0.55*Math.max(0.1,depth));
  tanF=Math.max(tanF,Math.min(tanBase,cap));

  // Widen only as much as needed to keep the whole rider and board on screen during spins and flips.
  const tan0=tanF;
  cam.fov=2*Math.atan(tanF)/D;

  const look=cam.position.clone();
  const m=new THREE.Matrix4().lookAt(look,focus,THREE.Object3D.DEFAULT_UP);
  const q=new THREE.Quaternion().setFromRotationMatrix(m);
  cam.quaternion.slerp(q,w);

  // Screen-space framing is not mirrored: UI stays on the same side on reversed waves.
  let sx=port?0.49:0.49, sy=port?0.475:0.55;
  if(g.mirror) sx=1-sx;
  const ww=1000*cam.aspect, hh=1000;
  cam.setViewOffset(ww,hh,(0.5-sx)*ww*w,(0.5-sy)*hh*w,ww,hh);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);

  g.root.updateMatrixWorld(true);
  const points=[];
  const addLocal=(o,x,y,z)=>{ if(o) points.push(o.localToWorld(new THREE.Vector3(x,y,z))); };
  addLocal(g.board,0,0,-1.02); addLocal(g.board,0,0,1.02);
  addLocal(g.board,-0.27,0,0); addLocal(g.board,0.27,0,0);
  const bones=(g.surfer&&g.surfer.bones)||{};
  for(const n of ['Head','LeftHand','RightHand','LeftFoot','RightFoot']) if(bones[n]) points.push(bones[n].getWorldPosition(new THREE.Vector3()));
  // Approximate the top of the head along the body's up axis.
  if(hb&&bones.Hips){
    const hips=bones.Hips.getWorldPosition(new THREE.Vector3());
    points.push(head.clone().add(head.clone().sub(hips).normalize().multiplyScalar(0.24)));
  } else addLocal(g.root,0,H,0);

  const screen=v=>{ const q=v.clone().project(cam); return {x:g.mirror?(1-q.x)/2:(q.x+1)/2,y:(1-q.y)/2,z:q.z}; };
  const optical=screen(cam.localToWorld(new THREE.Vector3(0,0,-10)));
  const left=0.02,right=0.98,top=port?0.23:0.24,bottom=port?0.715:0.93;
  const qs=points.map(screen).filter(q=>q.z<1);
  const minX=Math.min(...qs.map(q=>q.x)),maxX=Math.max(...qs.map(q=>q.x));
  const minY=Math.min(...qs.map(q=>q.y)),maxY=Math.max(...qs.map(q=>q.y));
  let need=Math.max(1,(maxX-minX)/(right-left),(maxY-minY)/(bottom-top));
  need=1+(Math.min(need,1.3)-1)*w;
  if(!c.fit) c.fit=1;
  if(need>c.fit*1.03) c.fit=need/1.03;
  const speed=need>c.fit?40:7;
  c.fit+=(need-c.fit)*(1-Math.exp(-speed*dt));

  const fit=c.fit;
  const x0=optical.x+(minX-optical.x)/fit,x1=optical.x+(maxX-optical.x)/fit;
  const y0=optical.y+(minY-optical.y)/fit,y1=optical.y+(maxY-optical.y)/fit;
  let dx=0,dy=0;
  if(x0<left) dx=left-x0; else if(x1>right) dx=right-x1;
  if(y0<top) dy=top-y0; else if(y1>bottom) dy=bottom-y1;
  dx*=w;dy*=w;
  c.dx=c.dx||0;c.dy=c.dy||0;
  const follow=1-Math.exp(-32*dt);
  c.dx+=(dx-c.dx)*follow;c.dy+=(dy-c.dy)*follow;
  // At full close-up, prevent smoothing lag from letting the board leave the screen.
  if(w>0.95){
    const lo=left-x0,hi=right-x1;
    const corr=lo<=hi?clamp(c.dx,lo,hi):(lo+hi)/2;
    c.dx+=(corr-c.dx)*ease((w-0.95)/0.05);
  }

  const fitted=Math.min(Math.max(tan0,tanBase*0.95),tan0*fit);
  cam.fov=2*Math.atan(fitted)/D;
  const shiftX=g.mirror?-c.dx:c.dx;
  cam.setViewOffset(ww,hh,((0.5-sx)*w-shiftX)*ww,((0.5-sy)*w-c.dy)*hh,ww,hh);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
  c.applied=true;
}
