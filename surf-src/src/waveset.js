import * as THREE from 'three';
import { WAVE, faceY, sToX, FACE_LEN, sampleAt, cyc, resetCyc, waterY } from './ocean.js';
import { ridePose, mixPose, sitPose, paddlePose } from './character.js';
import { sfx } from './audio.js';
import { courseQueue, waveOrder, makeCourse } from './waves.js';
import { OBS } from './obstacles.js';

// v4.7 wave sets. A run is a chain of waves: ride -> fade -> lull (swell approaches, take-off timing) -> rise -> ride.
// The combo timer is frozen from the fade through the lull. A perfect or good take-off carries the combo into the next wave;
// an early or late one drops it. Score always carries over.
export const WS={minLen:20,maxLen:45,maxExt:8,extPer:0.5,hitCut:2,fade:3.5,rise:2.2,hold:8,
  lullMin:6,lullMax:10,lullDrain:0.35,lead:1.0,good:0.34,late:0.8,openLen:5.6,openDrain:0,lateCost:9,
  // v4.9 paddle speed: taps add padPow (0..1), it decays slowly; below padNeed the wave cannot be caught cleanly
  padStart:0.15,padTap:0.1,padDecay:0.05,padNeed:0.45,padBonus:5,
  // v5.6: once the paddle speed is enough, the swell closes in faster (quickT s before the ideal moment), and the pop-up is short
  quick:2.2,quickT:1.3,riseFast:0.8,
  setSize:1.3,setMult:1.35,setSpd:2,far:130};
// real-world handedness: 'L' left, 'R' right, 'B' both (beach breaks alternate)
const HAND={waikiki:'B',songjeong:'B',bondi:'B',shonan:'B',malibu:'R',uluwatu:'L',jeffreys:'R',pipeline:'L',hossegor:'B',teahupoo:'L',cloudbreak:'L',nazare:'B',mavericks:'R'};
const LONG={malibu:3,jeffreys:4,uluwatu:2,songjeong:1};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
const ease=f=>{f=clamp(f,0,1);return f*f*(3-2*f);};
const R=Math.random;
const _v=new THREE.Vector3(),_w=new THREE.Vector3(),_q=new THREE.Quaternion(),_e=new THREE.Euler();
const lvl=sp=>clamp(((sp.diff??sp.stars)-1)/5.8,0,1);

export function spotCycle(sp){ const u=lvl(sp);
  return {len:22+5*u+(LONG[sp.id]||0),lull:4.6+2.6*u,perfect:0.17-0.05*u,hand:HAND[sp.id]||'B',setEvery:sp.stars>=5?2:3}; }

export const WaveSet={
  initCycle(){
    resetCyc(); this.clearFloats();
    this.cycOn=!this.force&&!this.noCycle;
    Object.assign(this,{ph:'ride',phT:0,waves:0,opening:false,perfects:0,goods:0,sets:0,floats:0,lastTake:'',camK:0,sitK:0,padK:0,padPh:0,mirror:false,veil:0,nextW:null,wave:null,takeLock:0});
    if(!this.cycOn) return;
    this.sc=spotCycle(this.spot); this.queue=courseQueue(this.spot); this.setAt=3;
    this.wave={n:0,set:false,size:1,spd:0,mult:1,len:clamp(this.sc.len,WS.minLen,WS.maxLen),ext:0,t:0,held:0,dir:'L',end:'fade',label:'보통 파도'};
    this.beginOpening(); // v4.8: every run starts by paddling for the first wave
  },
  endCycle(){ resetCyc(); this.clearFloats(); this.cycOn=false; this.ph='ride'; this.camK=0; this.sitK=0; this.mirror=false; this.veil=0; },
  get riding(){ return !this.cycOn||this.ph==='ride'; },
  get calm(){ return this.cycOn&&this.ph!=='ride'; },
  planWave(force){ const n=this.wave.n+1, sc=this.sc, u=lvl(this.spot);
    const set=force&&force.set!=null?force.set:n>=this.setAt;
    if(set) this.setAt=n+sc.setEvery+(R()<0.35?1:0);
    const r=R(); let size,spd,mult,label;
    if(set){ size=WS.setSize; spd=WS.setSpd; mult=WS.setMult; label='세트 웨이브'; }
    else if(r<0.3){ size=0.82+R()*0.08; spd=-0.8; mult=0.95; label='작은 파도'; }
    else if(r<0.72){ size=0.97+R()*0.1; spd=0.3; mult=1.05; label='보통 파도'; }
    else { size=1.12+R()*0.1; spd=1.2; mult=1.15; label='큰 파도'; }
    const len=clamp(sc.len+(R()-0.5)*6+(set?5:0)+(size-1)*10,WS.minLen,WS.maxLen);
    const dir=sc.hand==='B'?(R()<0.5?(this.wave.dir==='L'?'R':'L'):this.wave.dir):'L';
    const end=(R()<0.25+0.4*u)?'close':'fade';
    return Object.assign({n,set,size,spd,mult,len,ext:0,t:0,held:0,dir,end,label},force||{}); },
  // good riding stretches the wave, mistakes shorten it
  stretch(v){ if(!this.cycOn||this.ph!=='ride') return; const w=this.wave; w.ext=clamp(w.ext+v,-4,WS.maxExt); },
  get waveLen(){ const w=this.wave; return w.fixed?w.len:clamp(w.len+w.ext,WS.minLen,WS.maxLen); },
  get waveLeft(){ return Math.max(0,this.waveLen-this.wave.t); },

  updateCycle(dt){ if(!this.cycOn) return; const w=this.wave; this.phT+=dt; this.takeLock-=dt;
    if(this.ph==='ride'){ w.t+=dt; this.camK=Math.max(0,this.camK-dt*1.2);
      if(w.t>=this.waveLen-WS.fade*0.5){ const K=this.sec.K;
        const busy=this.state!=='ride'||this.move||this.tubeK>0.15||(K.tube&&this.d<this.sec.d1-30)||this.zoneAhead(this.v*2.5)||this.spitT>0;
        if(busy&&(w.held<WS.hold||this.state!=='ride'||(this.move&&w.held<WS.hold+4))) w.held+=dt; else this.beginFade(); } }
    else if(this.ph==='fade'){ const f=this.phT/WS.fade; cyc.k=1-ease(f); cyc.soft=ease(f*1.6)*0.6;
      cyc.foam=Math.sin(Math.PI*clamp(f*1.1,0,1))*(w.end==='close'?0.2:0.08);
      this.camK=Math.min(1,this.camK+dt*0.25*(f>0.5?1:0));
      if(f>=1) this.beginLull(); }
    else if(this.ph==='rise'){ const f=this.phT/(this.riseDur||WS.rise); cyc.k=this.k0+(1-this.k0)*ease(f); cyc.soft=this.soft0*(1-ease(f*1.5)); cyc.off=this.off0*(1-ease(f*3)); if(cyc.swell&&f>=1/3){ cyc.swell=0; cyc.off=0; } cyc.wide=this.wide0*(1-ease(f*1.5));
      this.camK=Math.max(0,this.camK-dt*1.1); this.sitK=Math.max(0,this.sitK-dt*2.2);
      if(f>=1){ resetCyc(); this.ph='ride'; this.phT=0; this.sitK=0; this.surfer.group.rotation.set(0,Math.PI/2,0); } }
  },
  beginFade(){ const w=this.wave;
    if(this.tubeT>0) this.endTube('exit');
    if(this.sec.K.rush&&this.rushOn) this.award('escape',null,'big',2);
    this.rushOn=false; this.move=null; this.handDrag=false; this.inTube=false; this.stall=0; this.ui.live(''); this.clearPearls();
    for(const z of this.course.zones) z.done=1;
    for(let i=this.items.length-1;i>=0;i--){ const it=this.items[i]; if(OBS[it.type]) this.remove(i); else if(it.type==='energy'&&it.d>this.d){ this.nextEn=Math.min(this.nextEn,this.d+250); this.remove(i); } }
    this.obsWarn=null; this.ph='fade'; this.phT=0;
    const got=this.bank(150+w.t*6,'','',0);
    this.ui.pop(w.end==='close'?'파도가 무너져요':'파도가 잦아들어요','완주 +'+got.toLocaleString(),'');
    sfx.near(); },
  // v4.8 opening: calm water, rider lying and paddling, first swell approaches (~3.5 s), then the normal take-off prompt
  beginOpening(){
    const nw=this.nextW=this.planWave(this.forceWave); this.forceWave=null; nw.n=1; nw.set=false;
    nw.order=waveOrder(this.queue,false);
    this.course=makeCourse(this.d+40,this.spot,null,{order:nw.order,size:nw.size,spd:nw.spd,mult:nw.mult});
    this.sec=this.course.secs[0]; this.warned=-1; this.pearlSec=-1; this.rushOn=false;
    nw.H=this.sec.K.H; nw.score=this.sec.K.mult;
    const L=WS.openLen;
    this.lull={t:0,T:L-WS.late,len:L,open:false,lastPad:-9,pads:0,pw:WS.padStart,x:this.root.position.x,vx:0,flip:false,res:'',opening:true};
    Object.assign(this,{ph:'lull',phT:0,state:'lull',opening:true,tubeK:0,chase:0,chaseV:0,caught:0,inSweet:false,brk:16,brkV:17,lipX:16,lipShift:10,a:0,av:0,lean:0,yawOff:0,sitK:1,padK:1,camK:1});
    this.mirror=nw.dir==='R';
    this.pivot.rotation.set(0,0,0); cyc.k=0; cyc.foam=0; cyc.soft=1; cyc.wide=1; cyc.off=WS.far; cyc.swell=1;
    this.spawnFloats();
    this.ui.hint('패들 연타! 속도를 올려 첫 파도를 잡으세요. 초록 구간에서 테이크오프!',3000);
  },
  beginLull(){
    while(this.items.length) this.remove(0);
    const prev=this.wave; if(prev.n===1){ if(this.sec.i>=2) this.queue.take(2); }
    else if(prev.order){ const seen=this.sec.i+1, O=prev.order, n0=O.length-O.extra; if(seen<n0) this.queue.back(O.slice(seen,n0)); else this.queue.take(seen-n0); }
    const nw=this.nextW=this.planWave(this.forceWave); this.forceWave=null;
    nw.order=waveOrder(this.queue,nw.set);
    this.course=makeCourse(this.d+40,this.spot,null,{order:nw.order,size:nw.size,spd:nw.spd,mult:nw.mult});
    this.sec=this.course.secs[0]; this.warned=-1; this.pearlSec=-1; this.rushOn=false;
    nw.H=this.sec.K.H; nw.score=this.sec.K.mult;
    const L=clamp(this.sc.lull+2+(R()-0.5)*0.8+(nw.set?0.6:0),WS.lullMin+0.4,WS.lullMax); // v4.9: +2 s of paddling
    this.lull={t:0,T:L-WS.late,len:L,open:false,lastPad:-9,pads:0,pw:WS.padStart,x:this.root.position.x,vx:0,flip:(nw.dir==='R')!==this.mirror,res:''};
    if(this.pot>0&&this.potT>0&&this.state!=='air') this.potBank(); // v5.4: the wave ended after a clean landing, so the pot is safe
    Object.assign(this,{ph:'lull',phT:0,state:'lull',tubeK:0,chase:0,chaseV:0,caught:0,inSweet:false,brk:16,brkV:17,lipX:16,lipShift:10,a:0,av:0,lean:0,yawOff:0});
    this.pivot.rotation.set(0,0,0); cyc.k=0; cyc.foam=0; cyc.soft=1; cyc.wide=1; cyc.off=WS.far; cyc.swell=1;
    this.spawnFloats();
    if(nw.set){ sfx.section(2); this.ui.section({n:'세트 웨이브 접근!!',tip:'거대한 파도 · 점수 x'+nw.score}); }
    else sfx.section(0);
    if(!this.hinted.lull){ this.hinted.lull=1; this.ui.hint('다음 파도를 기다려요. 떠 있는 아이템을 주워 보세요',2200); }
  },
  get lullDist(){ const l=this.lull; if(!l) return 0; return Math.max(0,Math.round((l.T-l.t)/l.T*WS.far)); },
  clearFloats(){ if(this.floatList) for(const q of this.floatList){ if(q.type==='pearl') q.o.removeFromParent(); else this.w.props.put(q.o); } this.floatList=[]; },
  spawnFloats(){ this.clearFloats(); const l=this.lull, span=(l.T-WS.lead)*5.2, side=R()<0.5?-1:1;
    const kinds=this.wave.n%2===0||this.energy<30||this.spot.stars>=4?['pearl','energy','pearl']:['pearl','coin','pearl'];
    kinds.forEach((type,i)=>{ const o=type==='pearl'?this.floatPearl():this.w.props.get(type); this.w.scene.add(o);
      const off=[0,side*2.0,-side*1.4][i]; this.floatList.push({type,o,d:this.d+6+span*(i+0.3)/3.4,x:clamp(l.x+off,3,16)}); }); },
  floatPearl(){ if(!this._fp){ this._fp=this.pearlMesh(); this._fp.scale.setScalar(0.7); } return this._fp.clone(); },
  collect(q){ this.floats++;
    if(q.type==='energy'){ this.picks=(this.picks||0)+1; this.refill(8/(1+0.04*(this.combo-1))); this.ui.pop('에너지 충전!','+8⚡','air'); sfx.good(8); }
    else if(q.type==='pearl'){ this.coins+=2; this.score+=50; this.refill(2,false); sfx.coin(); this.ui.pop('바다 진주!','+2 코인 · +2⚡','air'); }
    else { this.coins+=2; this.score+=20; sfx.coin(); }
    this.w.spray.burst(q.o.position,24,3); },

  // the action button during the lull
  // v4.9: one paddle stroke (button, or a tap on the right side before the take-off window)
  paddleStroke(){ const l=this.lull; if(this.state!=='lull'||!l||l.res||this.ended) return false;
    if(l.t-l.lastPad<=0.1) return false; l.lastPad=l.t; l.pads++;
    l.pw=Math.min(1,(l.pw??WS.padStart)+WS.padTap*(1-0.35*(l.pw??WS.padStart)));
    this.v=Math.min(9,this.v+0.8); if(!l.open&&l.pads<=6&&l.T-l.t>WS.lead+0.4) l.t+=0.08; this.w.spray.burst(this.root.position,10,2); return true; },
  get padPow(){ return this.lull&&this.state==='lull'?(this.lull.pw??WS.padStart):0; },
  takeoff(){ const l=this.lull; if(this.state!=='lull'||!l||l.res||this.ended) return '';
    const err=l.t-l.T;
    if(!l.open||(err<-WS.good&&l.t-l.lastPad<0.3)){ this.paddleStroke(); return 'paddle'; }
    // v4.9: too little paddle speed -> the wave slips past (no catch until it is gone, then a weak late take-off)
    if((l.pw??WS.padStart)<WS.padNeed){ if(l.t-(l.slowHint??-9)>0.8){ l.slowHint=l.t; this.ui.hint('패들 속도 부족! 연타로 속도를 올리세요',1200); } return 'slow'; }
    const a=Math.abs(err); return this.catchWave(a<=this.sc.perfect?'perfect':a<=WS.good?'good':err<0?'early':'late'); },
  catchWave(res){ const l=this.lull, w=this.nextW; l.res=res; this.lastTake=res; this.clearFloats();
    this.wave=w; this.nextW=null; this.waves++; if(w.set) this.sets++;
    this.mirror=w.dir==='R'; this.veil=0;
    this.k0=cyc.k; this.soft0=cyc.soft; this.off0=cyc.off; this.wide0=cyc.wide; if(cyc.off<0.5){ cyc.swell=0; cyc.off=this.off0=0; }
    this.ph='rise'; this.phT=0; this.state='ride'; this.takeLock=0.6; this.riseDur=WS.riseFast; this.opening=false; // v5.6: short pop-up, steering works right away
    const K=this.sec.K; this.vBase=this.vB0+K.vb; this.vMax=this.vM0+K.vm;
    // start where the rider actually is, then drift to mid face
    let best=FACE_LEN*0.45,bd=1e9; for(let s=2;s<FACE_LEN*0.8;s+=0.25){ const dd=Math.abs(sToX(s)-l.x); if(dd<bd){bd=dd; best=s; } }
    this.s=best; this.x0=l.x-sToX(best); this.a=0; this.av=0; this.airCD=2.4; this.moveCD=1.2; this.safe=3; this.brk=20; this.lastDir=0; this.trav=0; this.turnS=this.maxS=this.s; this.crouch=0.9;
    this.nextSpawn=this.d+90; if(this.nextObs<1e8) this.nextObs=this.d+220; if(this.nextEn<this.d+120) this.nextEn=this.d+200;
    const p=this.root.position;
    if(res==='perfect'){ this.perfects++; this.goods++; this.v=this.vBase+6.5; this.boostT=2.5; this.dropBoost=0.7; this.boostFx=1;
      const got=this.bank(600,'','',2); this.refill(6); this.ui.pop('퍼펙트 테이크오프!','+'+got.toLocaleString(),'boost');
      if(this.ui.cut) this.ui.cut('combo','PERFECT!','퍼펙트 테이크오프',3); if(this.ui.flashBoost) this.ui.flashBoost();
      sfx.combo(); if(sfx.boost) sfx.boost(1); this.w.spray.burst(p,160,7,-this.v*0.5); this.dip=0.6; }
    else if(res==='good'){ this.goods++; this.v=this.vBase+4; const got=this.bank(280,'','',0); if(this.combo>1||this.chain.length) this.comboT=this.comboMax;
      this.refill(3,false); this.ui.pop('굿 테이크오프!','+'+got.toLocaleString(),'big'); sfx.good(this.combo); this.w.spray.burst(p,90,5,-this.v*0.5); }
    else if(res==='early'){ this.dropCombo(); this.v=this.vBase+0.8; this.bank(60,'','',0); this.ui.pop('조금 빨랐어요','느린 출발','bad'); sfx.near(); } // v4.9: stronger early penalty
    else { this.dropCombo(); this.v=this.vBase+0.5; this.wob=1.4; this.hurtT=0.6; this.shake=0.8;
      const c=Math.max(0,Math.min(WS.lateCost,Math.floor(this.energy-1))); if(c>0) this.hurt(c); // never ends the run
      this.ui.pop(l.slow?'패들 속도 부족! 파도를 놓쳤어요':'늦었어요! 휘청',c?'-'+c+'⚡':'느린 출발','bad'); sfx.land(0.7); this.w.spray.burst(p,140,6); }
    // v4.9: paddle speed carries into the ride as a speed-up bonus
    const pw=l.pw??WS.padStart; if(res==='perfect'||res==='good'){ const b=WS.padBonus*pw; this.v=Math.min(this.vMax+2,this.v+b); this.padBoost=b; if(b>=WS.padBonus*0.5) this.ui.pop('패들 스피드업!','+'+b.toFixed(1)+' 가속','boost'); }
    else this.padBoost=0;
    if(w.set){ this.ui.section({n:'세트 웨이브!!',tip:'점수 x'+w.score+' · 크고 빠른 파도'}); this.shake=Math.max(this.shake,0.5); }
    else this.ui.section({n:w.n+'번째 파도 · '+w.label,tip:(w.dir==='L'?'◀ 레프트':'라이트 ▶')+' · '+K.n.replace('!!','')});
    return res; },

  updateLull(dt){ const l=this.lull, nw=this.nextW; l.t+=dt; this.phT+=dt;
    // v5.6: good paddling pulls the take-off moment closer, so there is no long wait after paddling
    if((l.pw??WS.padStart)>=WS.padNeed&&l.T-l.t>WS.quickT) l.t+=dt*WS.quick;
    const f=clamp(l.t/l.T,0,1), err=l.t-l.T;
    // direction change hides under a short spray veil
    if(l.flip){ this.veil=Math.sin(Math.PI*clamp(l.t/0.7,0,1)); if(l.t>=0.35&&this.mirror!==(nw.dir==='R')){ this.mirror=nw.dir==='R'; this.camSnap=true; } if(l.t>0.7){ l.flip=false; this.veil=0; } }
    cyc.off=WS.far*Math.pow(1-f,1.15); cyc.k=(0.5+0.25*ease(f))*ease(l.t/1.0); cyc.soft=1-0.85*ease((f-0.5)/0.5); cyc.wide=1-ease((f-0.6)/0.4);
    if(!l.open&&err>=-WS.lead){ l.open=true; sfx.section(1); }
    this.steer=damp(this.steer,this.input,10,dt);
    const home=sToX(FACE_LEN*0.45);
    if(l.open) l.x=damp(l.x,home,2.5,dt); else l.x=clamp(l.x-this.steer*5*dt,3,16);
    const paddling=err>-2.6||l.t-l.lastPad<1.2;
    this.v=damp(this.v,l.open?8:5.2,1.5,dt); const adv=this.v*dt; this.d+=adv;
    this.sitK=Math.min(1,this.sitK+dt*2); this.padK=damp(this.padK,paddling?1:0,5,dt); this.padPh+=dt*(paddling?7:2);
    this.camK=err>-1.2?Math.max(0.35,this.camK-dt*0.8):Math.min(1,this.camK+dt*0.9);
    this.sample(this.d);
    const t=this.sec.K.tint; this.tint.x=damp(this.tint.x,t[0],0.8,dt); this.tint.y=damp(this.tint.y,t[1],0.8,dt); this.tint.z=damp(this.tint.z,t[2],0.8,dt);
    // floating pickups
    for(let i=this.floatList.length-1;i>=0;i--){ const q=this.floatList[i], z=this.d-q.d;
      if(z>-6&&Math.abs(q.x-l.x)<2.6) q.x=damp(q.x,l.x,4,dt);
      q.o.position.set(q.x,0.75+Math.sin(this.time*3+i)*0.12,z); q.o.children[0].rotation.y=this.time*3;
      const gone=z>12||l.open;
      if(Math.abs(z)<1.6&&Math.abs(q.x-l.x)<1.8){ this.collect(q); } else if(!gone) continue;
      if(q.type==='pearl') q.o.removeFromParent(); else this.w.props.put(q.o); this.floatList.splice(i,1); }
    this.placeLull(dt);
    const S=this.w.spray, p=this.root.position;
    if(!this.noFx){ if(this.padK>0.5&&R()<dt*14) S.emit(p.x+(R()<0.5?-0.5:0.5),p.y+0.1,p.z-0.3,(R()-.5),1+R(),1,0.15+R()*0.2,0.5,0.5,1,6);
      if(f>0.45&&R()<dt*30*f){ const a=-40+R()*140; S.emit(-cyc.off,WAVE.H,-a,-2-R()*3,1+R()*2,0,2+R()*3,1.2,0.3,1,0.5); } }
    S.update(dt,adv); this.w.wake.update(dt,this.d,this.s,false,0);
    this.updateEnergy(dt);
    if(this.energy<=0){ this.finish(); return; }
    l.pw=Math.max(0,(l.pw??WS.padStart)-WS.padDecay*dt*(0.5+(l.pw??WS.padStart)));
    if(err>WS.late){ if((l.pw??WS.padStart)<WS.padNeed) l.slow=true; this.catchWave('late'); }
    this.updateCam(dt,this.camSnap); this.camSnap=false; },
  placeLull(dt){ const l=this.lull, p=this.root.position;
    p.set(l.x,(waterY(l.x,-0.5,this.d)+waterY(l.x,0.5,this.d))*0.5+0.045+Math.sin(this.time*2.2)*0.02,0); // v4.9: float on the drawn swell; v6.7: the drawn water only (chop included), no faceY floor; v6.6: bottom at the waterline, deck in view (+0.16 floated, +0.02 sank out of sight)
    // v6.7: tilt with the water under the board (nose to tail and side to side)
    const wf=waterY(l.x,-0.9,this.d), wb=waterY(l.x,0.9,this.d), wl=waterY(l.x-0.35,0,this.d), wr=waterY(l.x+0.35,0,this.d);
    const pit=clamp(-Math.atan2(wb-wf,1.8),-0.3,0.3), rol=clamp(Math.atan2(wr-wl,0.7),-0.25,0.25);
    _q.setFromEuler(_e.set(pit+0.03*Math.sin(this.time*1.7),this.steer*0.35*(l.open?0:1),rol+0.03*Math.sin(this.time*1.3),'YXZ'));
    this.root.quaternion.slerp(_q,1-Math.exp(-6*dt)); this.fwd.set(0,0,-1); this.right.set(1,0,0);
    this.surfer.group.rotation.set(0,Math.PI/2*(1+ease(this.sitK)),0);
    if(!this.noPose) this.surfer.pose(this.lullPose()); },
  lullPose(){ const base=ridePose(this.time,0,0.8); const q=mixPose(sitPose(this.time),paddlePose(this.padPh),this.padK); q.abs=true;
    if(this.sitK>=0.99) return q; const m=mixPose(base,q,ease(this.sitK)); m.abs=this.sitK>0.5; return m; },
  // swing the camera round to look out to sea during the lull
  lullCam(tgt,lk,port){ const k=ease(this.camK); if(k<=0.001) return; const p=this.root.position;
    const big=this.nextW?clamp((this.nextW.H-9)/12,0,1.2):0;
    if(port){ _v.set(p.x+6.8,p.y+3.0,5.6); _w.set(p.x-5,p.y+1.5+big*1.2,-4.6); }
    else { _v.set(p.x+6.6,p.y+2.8,5.6); _w.set(p.x-5,p.y+0.6+big*1.0,-5); }
    tgt.lerp(_v,k); lk.lerp(_w,k); },
};
