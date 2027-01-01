import * as THREE from 'three';
import { WAVE, faceY, faceSlope, sToX, FACE_LEN, sampleAt, cyc, waterY } from './ocean.js';
import { WaveSet, WS } from './waveset.js';
import { ridePose, mixPose, POSES, wipePose } from './character.js';
import { makeBoard } from './fx.js';
import { boardById, boardFx } from './boards.js';
import { sfx } from './audio.js';
import { makeCourse } from './waves.js';
import { SPOTS } from './spots.js';
import { OBS, MIX, pickObs, placeObs, PowerLane } from './obstacles.js';
import { TRICKS, MOVES, FAMILY, findCombo } from './tricks.js';
import { RHY, makeChart, judge, rhySpeed, namedDone, namedProg } from './rhythm.js';
import { closeupCam } from './closeup.js';
const a0chart=g=>!!(g.air&&g.air.chart);
export { TRICKS, MOVES };

export const MAX_COMBO=10;
// energy per 100 points: drain per second, refill per point of raw trick value
export const LAND={show:1.2,sweep:0.9,perfect:0.06,yellow:0.07,mobileYellowEarly:0.075,mobileYellowLate:0.08,center:0.20,mobileCenter:0.23,goodK:0.8}; // v6.0: timed landing gauge; take-off marker spans 1.8 s
export const EN={drain:1.6,ramp:80,hard:0.08,air:0.032,move:0.022,combo:0.014,tube:2.6,sweet:1.3,pick:15,strike:15,fall:20,sloppy:8,near:1.5,over:4};
const sweetAt=d=>FACE_LEN*(0.55+0.16*Math.sin(d/110)), SWEET_W=FACE_LEN*0.13;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
const ease=f=>{f=clamp(f,0,1);return f*f*(3-2*f);}, bump=f=>Math.sin(Math.PI*clamp(f,0,1));
const LIP=FACE_LEN*0.9, LOW=1.5, TUBE_HI=FACE_LEN*0.52, TAU=Math.PI*2;
const _m=new THREE.Matrix4(),_x=new THREE.Vector3(),_y=new THREE.Vector3(),_z=new THREE.Vector3(),_q=new THREE.Quaternion();
export const SCORE_K=0.34;
// v5.4 press your luck: bank after this many real seconds of riding; pot multiplier by number of chained airs
export const POT={chainCD:1.3,bank:2.0,mult:[1,1.2,1.5,2,2.5,3,3.5,4]};

const scriptMoves={
  snap:(m,f)=>({s:m.s0+(Math.min(LIP,m.s0+2)-m.s0)*(f<0.35?ease(f/0.35):1-1.9*ease((f-0.35)/0.65)),yaw:f<0.3?0.5:f<0.55?0.5-2.4*ease((f-0.3)/0.25):-1.9*(1-ease((f-0.55)/0.45)),roll:0.4*bump(f),adv:0.8}),
  layback:(m,f)=>({s:m.s0+1.2*bump(f)-2*f,yaw:-1.5*bump(f),roll:-0.5*bump(f),pitch:0.2*bump(f),adv:0.8}),
  floater:(m,f)=>({s:m.s0+(Math.max(m.s0,Math.min(LIP,m.s0+4))-m.s0)*Math.min(1,1.6*bump(f))-1.5*f,yaw:0.7*Math.min(1,2*bump(f)),lift:0.35*bump(f),adv:1}),
  cutback:(m,f)=>({s:m.s0+(m.dir*3.2)*bump(f)*1+ (f>0.5?-m.dir*1.5*bump((f-0.5)*2):0),yaw:-m.dir*2.2*bump(f),roll:0.45*bump(f),adv:1-0.9*bump(f)}),
  roundhouse:(m,f)=>({s:m.s0+3.5*Math.sin(f*TAU),yaw:-2.5*bump(f*1.25)+(f>0.8?0.6*bump((f-0.8)*5):0),roll:-0.45*bump(f),adv:1-1.0*bump(f)}),
  slide:(m,f)=>({s:m.s0-1.2*f,yaw:TAU*ease(f),roll:0.15*bump(f),adv:0.9}),
  soul:(m,f)=>({s:m.s0+0.5*bump(f),yaw:0.15*Math.sin(f*TAU),roll:0,adv:1}),
};
const ZONES={high:['snap','floater','layback'],mid:['cutback','slide'],low:['roundhouse','soul']};

export class Game{
  constructor(w,ui){ this.w=w; this.ui=ui; this.root=new THREE.Group(); this.pivot=new THREE.Group(); this.rig=new THREE.Group(); this.root.add(this.pivot); this.pivot.add(this.rig);
    this.pivot.position.y=0.6; this.rig.position.y=-0.6; w.scene.add(this.root); this.root.visible=false;
    this.lane=new PowerLane(sweetAt,SWEET_W); w.scene.add(this.lane.mesh); this.items=[]; this.input=0; this.cam=new THREE.Vector3(); this.look=new THREE.Vector3(); this.d=0; this.tint=new THREE.Vector3(1,1,1); this.P={}; }
  start(ch,surfer,cos,boardId='basic'){
    this.runId=(this.runId||0)+1; this.endCycle(); this.lull=null; this.x0=0;
    this.ch=ch; const s=ch.st;
    this.boardDef=boardById(boardId); const bf=this.bf=boardFx(this.boardDef);
    this.vB0=this.vBase=(12+s.spd*0.35)*bf.spd; this.vM0=this.vMax=(21+s.spd*0.7)*bf.spd; this.turn=(2.3+s.turn*0.17)*bf.turn; this.trickK=1.3-s.trick*0.05; this.tol=0.80-s.bal*0.035;
    if(this.surfer) this.rig.remove(this.surfer.group); if(this.board) this.rig.remove(this.board);
    this.surfer=surfer; surfer.setCostume(cos); surfer.setSilhouette(0); surfer.group.visible=true;
    this.board=makeBoard([ch.color,cos.c[1],'#9aa6b2'],this.boardDef.id); this.rig.add(this.board,surfer.group);
    surfer.group.position.set(0,0.03,0); surfer.group.rotation.set(0,Math.PI/2,0); surfer.group.scale.setScalar(1.08);
    this.spot=this.spot||SPOTS[1]; const SP=this.spot; this.tol=clamp(this.tol+SP.tol,0.3,0.95); this.strikes=0; this.gustK=0;
    Object.assign(this,{wob:0,hurtT:0,sting:0,dodges:0,hinted:{},lastObs:'',obsWarn:null,energy:100,enGain:0,enFlash:0,sweet:0,inSweet:false,enWarn:false,nextEn:this.d+450+Math.random()*300});
    this.course=makeCourse(this.d,SP,this.force); this.d0=this.d; this.sec=this.course.secs[0]; this.sample(this.d);
    this.tint.set(...this.sec.K.tint);
    Object.assign(this,{s:FACE_LEN*0.45,a:-0.2,av:0,v:this.vBase+2,lean:0,crouch:0.3,state:'ride',time:0,score:0,combo:1,comboT:0,maxCombo:1,tricks:0,coins:0,steer:0,shake:0,dip:0,
      air:null,trick:null,poseW:0,poseK:'grab',lastDir:0,trav:0,nextSpawn:this.d+90,nextObs:this.d+200,brk:16,chainN:0,safe:0,airCD:0.5,wipeT:0,ended:false,pemit:0,cemit:0,fov:0,slow:1,reason:'',
      used:{},seen:new Set(),chain:[],fams:[],bestChain:0,maxTrick:'',maxTrickP:0,moves:0,move:null,moveCD:0,cycle:{},hold:null,yawOff:0,
      tubeK:0,tubeT:0,inTube:false,tubeBest:0,bigAirs:0,nears:0,overs:0,picks:0,hits:0,tubes:0,cleanT:0,cleanBest:0,sweetT:0,barrel:0,chase:0,caught:0,rushOn:false,warned:-1,chaseV:0,brkV:16,turnS:FACE_LEN*0.45,maxS:0,lipX:16,lipShift:12,comboUsed:{},handDrag:false,pocketU:0.5,pocketMul:1,pocketSweetT:0,deepT:0,shalT:0,dragCur:0,dragBest:0,dragTotal:0,spits:0,pearls:0,closeouts:0,spitT:0,tubeClosed:false,tubeCool:0,pearlSec:-1,pocketBands:[0.12,0.36,0.74,0.9],stall:0,boostT:0,dropBoost:0,boostFx:0,burstKick:0,peak:0,lipB:16,zeroT:0,pot:0,potN:0,potT:0,potAir:false,potEv:null,potSeq:0,potBanked:0,potLost:0}); this.clearPearls();
    if(!isFinite(this.d)) this.d=0;
    this.pivot.rotation.set(0,0,0); this.pivot.visible=this.rig.visible=this.board.visible=true; this.root.scale.setScalar(1); surfer.lt=0;
    for(const it of this.items) this.w.props.put(it.o); this.items=[]; this.w.spray.clear(); this.w.wake.clear();
    this.initCycle();
    this.root.visible=true; this.place(1,true); this.updateCam(1,true);
  }
  get strikeCost(){ return EN.strike+Math.max(0,this.spot.stars-2)*3; }
  strike(){ const c=this.strikeCost; this.strikes++; this.knock(c,'흰 물살에 마지막 힘을 잃었어요'); return '-'+c+'⚡'; }
  // loses energy; an empty gauge ends the run with a tumble
  knock(c,why){ this.stretch(-WS.hitCut); this.hurt(c); this.wob=Math.max(this.wob,Math.min(1.4,0.6+c/25)); this.hurtT=0.6; if(this.energy<=0){ this.wipe(why); return true; } return false; }
  // ---------- energy ----------
  get drain(){ const t=this.time/EN.ramp; return EN.drain*(1+EN.hard*((this.spot.diff??this.spot.stars)-1))*(1+0.5*t+0.5*t*t); }
  // where the power of the wave sits; drifts slowly up and down
  get sweetC(){ return sweetAt(this.d); }
  refill(v,show=true){ v*=1+0.04*(this.combo-1); if(v<=0) return 0; const got=Math.min(100-this.energy,v); this.energy+=got; this.enGain+=got;
    if(show&&v>=1){ this.enFlash=0.5; this.ui.energy&&this.ui.energy(Math.round(v)); } return got; }
  hurt(v){ this.energy=Math.max(0,this.energy-v); this.enFlash=0; this.ui.energy&&this.ui.energy(-v); }
  updateEnergy(dt){
    this.enFlash-=dt; this.hurtT-=dt; this.wob=Math.max(0,this.wob-dt*1.3);
    if(this.sting>0){ const s=Math.min(dt,this.sting); this.sting-=s; if(!this.enLock) this.energy=Math.max(0,this.energy-2.5*s); }
    if(!this.enLock) this.energy=Math.max(0,this.energy-this.drain*dt*(this.state==='air'?0.6:this.state==='lull'?(this.opening?WS.openDrain:WS.lullDrain):1));
    const empty=this.energy<=0&&!this.enLock;
    if(this.inTube&&!empty) this.refill(EN.tube*dt*(this.stall>0?1.4:1)/(1+Math.max(0,this.spot.stars-2)*0.15),false);
    // sweet spot: carving with some speed through the middle-upper band of the face
    this.inSweet=this.state==='ride'&&this.riding&&this.tubeK<0.3&&Math.abs(this.s-this.sweetC)<SWEET_W&&this.v>this.vBase+2;
    if(this.inSweet){ this.sweetT=(this.sweetT||0)+dt; this.sweet+=dt; if(!empty) this.refill(EN.sweet*dt,false); }
    if(this.energy<25&&!this.enWarn){ this.enWarn=true; sfx.section(1); this.ui.hint('에너지 부족! 트릭·튜브로 충전하세요',2400); } else if(this.energy>40) this.enWarn=false; }
  stop(){ this.endCycle(); this.root.visible=false; this.clearPearls(); this.slow=1; this.spitT=0; this.handDrag=false; this.lane.mesh.visible=false; for(const it of this.items) this.w.props.put(it.o); this.items=[]; }
  sample(d){ const q=sampleAt(d,this.P); WAVE.H=q.H; WAVE.W=q.W; WAVE.C=q.C; this.foam=q.F; }
  get comboMax(){ return 6+this.ch.st.bal*0.15; }
  get statK(){ return this.ch.st.trick*0.05+0.65; }

  // ---------- scoring ----------
  dropCombo(){ this.combo=1; this.comboT=0; this.chainN=0; this.chain=[]; this.fams=[]; }
  freshness(id){ const r=this.used[id]||0; return [1,0.65,0.45,0.3][Math.min(3,Math.ceil(r-0.25)<0?0:Math.ceil(r-0.25))]; }
  bank(pts,label,o='',chain=1,mult=this.combo){ const prevC=this.combo; const got=Math.round(pts*mult*this.sec.K.mult*SCORE_K); if(this.potAir) this.potIn(got); else this.score+=got; // v5.4: air trick points wait in the pot
    if(chain){ this.stretch(WS.extPer*Math.min(1.5,chain)); this.chainN+=chain; if(this.chainN>=2||this.combo<2){ this.chainN=0; this.combo=Math.min(MAX_COMBO,this.combo+1);} this.comboT=this.comboMax; this.maxCombo=Math.max(this.maxCombo,this.combo);} 
    if(chain&&this.ui.cut){ const m=[10,8,5].find(q=>prevC<q&&this.combo>=q); if(m) this.ui.cut('combo','COMBO x'+this.combo,m>=8?'멈출 수 없어!':'흐름 탔다!',1); }
    if(label) this.ui.pop(label,pts?'+'+got.toLocaleString():'',o); return got; }
  // records one move and returns its pre-multiplier value and tag
  record(id,name,fam,pts,record=true){
    const f=this.freshness(id), isNew=!this.seen.has(id); let v=pts*this.statK*f*(isNew?1.25:1);
    const tag=isNew?'NEW':f<1?'반복 -'+Math.round((1-f)*100)+'%':'';
    v*=1+0.05*Math.min(6,this.chain.length);
    if(record) this.commit({id,name,fam,f});
    return {id,name,fam,f,v,tag,isNew}; }
  commit(r){ this.used[r.id]=Math.min(4,(this.used[r.id]||0)+1); this.seen.add(r.id);
    if(r.fam==='basic') return; this.chain.push(r.name); this.fams.push(r.fam); if(this.chain.length>12){this.chain.shift();this.fams.shift();} }
  named(){ const c=findCombo(this.fams); if(!c) return 0; const n=this.comboUsed[c.n]||0; this.comboUsed[c.n]=n+1; this.fams=[];
    const got=this.bank(c.p*(n>1?0.5:1),'','',0); if(this.ui.cut&&n<1) this.ui.cut('combo','SKILL COMBO',c.n,2); this.ui.pop(c.n+'!','콤보 +'+got.toLocaleString(),'combo'); sfx.combo(); this.refill(c.p*(n>1?0.5:1)*EN.combo); return got; }
  award(id,pts,o='',chain=1,name){ const M=MOVES[id]; const r=this.record(id,name||M.n,M.fam,pts??M.p);
    const c=r.f<0.5?(this.comboT=Math.max(this.comboT,2.5),0):chain;
    const got=this.bank(r.v,r.name,o,c); if(r.tag&&M.fam!=='basic') this.ui.tag(r.tag,r.isNew);
    if(got>this.maxTrickP&&M.fam!=='basic'){this.maxTrickP=got;this.maxTrick=r.name;}
    if(M.fam!=='basic'){ this.moves++; if(M.fam!=='tube') this.refill((pts??M.p)*r.f*EN.move); this.named(); } return got; }

  // ---------- air ----------
  // v6.0: the panel appears first; the marker then sweeps faster than the take-off marker
  get landShow(){ return LAND.show; }
  get landZones(){ const m=!!(this.touchRhythm||this.landTouch), bal=this.bf?this.bf.stat.bal:0, c=m?LAND.mobileCenter:LAND.center;
    // Mobile judgement extends by the existing 60 ms touch-latency offset. Stable boards widen the zone slightly.
    const pe=LAND.perfect, pl=LAND.perfect+(m?RHY.latency:0), gk=this.bf?this.bf.green:1; // v6.5: green width set by the board (price), not by the stability stat
    const ye=m?LAND.mobileYellowEarly:LAND.yellow, yl=m?LAND.mobileYellowLate:LAND.yellow;
    // v6.4: green (perfect) band is a quarter of its old width (v6.3 had half), around its old middle; the yellow band keeps its outer edges
    // v6.5: pricier boards widen it (x1 basic ... x2 most expensive)
    const P0=c+pe,P1=c-pl,gm=(P0+P1)/2,gh=(P0-P1)/8*gk,p0=gm+gh,p1=gm-gh,y0=P0+ye,y1=Math.max(0.02,P1-yl);
    const pc=rem=>clamp((LAND.sweep-rem)/LAND.sweep,0,1);
    return {c,p0,p1,y0,y1,green:pc(p0),greenEnd:pc(p1),yellow:pc(y0),yellowEnd:pc(y1)}; }
  get landMarker(){ const a=this.air; if(!a) return 0; const rem=a.lq&&a.lqRem!=null&&!a.landOver?a.lqRem:a.T-a.t; return clamp((LAND.sweep-rem)/LAND.sweep,0,1); }
  landGrade(rem){ const z=this.landZones,e=1e-6; if(rem<=z.p0+e&&rem>=z.p1-e) return 'perfect'; if(rem<=z.y0+e&&rem>=z.y1-e) return 'good'; return 'miss'; }
  boardDamage(c){ if(!this.bf||this.bf.damage===1) return c; return Math.round(c*this.bf.damage*10)/10; }
  get landMul(){ return 1+0.1*Math.min(10,Math.max(0,(this.landStreak||0)-1)); }
  get landNeed(){ const a=this.air; return !!a&&((a.h||0)>=0.45||a.n>0||!!this.trick||!!a.tricked); }
  get canAir(){ return this.state==='ride'&&this.riding&&this.tubeK<0.3&&this.s>FACE_LEN*0.45&&this.v>this.vBase+4&&this.airCD<=0; }
  jump(){ if(this.state==='lull'){ this.takeoff(); return; } if(this.calm){ if(this.ph==='fade') this.ui.hint('파도가 끝나가요. 다음 파도를 기다리세요'); return; }
    if(this.state!=='ride'||this.ended||this.airCD>0) return; if(this.tubeK>=0.3){ this.ui.hint('튜브 안에서는 점프할 수 없어요'); return; }
    if(!this.canAir){ this.ui.hint(this.v<=this.vBase+4?'속도가 부족해요! 위아래로 펌핑하세요':'파도 위쪽에서 점프할 수 있어요'); return; } this.launch(0.9); }
  launch(q){
    const chained=this.pot>0; if(chained){ this.potN=(this.potN||1)+1; this.potT=0; } // v5.4: another air before banking raises the pot multiplier
    const p=this.surfPos(new THREE.Vector3()); const k=clamp((this.v-this.vBase)/(this.vMax-this.vBase),0,1);
    const landS=FACE_LEN*0.5, landX=sToX(landS), landY=faceY(landX)+0.05;
    // v4.2: launch height on the face scales air height and the speed boost (low on the face = small jump, near the lip = big air)
    const h=clamp((this.s-FACE_LEN*0.45)/(LIP-FACE_LEN*0.45),0,1), hs=h*h*(3-2*h);
    const T=((1.6+0.75*k)*q+(this.ch.st.trick-7)*0.04)*this.sec.K.air*(0.8+0.42*hs)*(this.bf?this.bf.air:1); const g=Math.max(6.5,(8*(2.2+1.6*k)*Math.pow(this.sec.K.air,1.5))/(T*T)), vy=(landY-p.y+0.5*g*T*T)/T;
    this.air={t:0,T,g,vy,x0:p.x,y0:p.y,x1:landX,y1:landY,landS,pts:0,n:0,list:[],h:hs,lq:null}; this.landQ=false;
    // v5.0: big air gets a rhythm chart (small hops keep free tricks)
    this.air.chained=chained;
    this.air.chart=(hs>=RHY.minH)?makeChart(T,hs,(this.spot&&this.spot.stars)||2,this.trickK):null; this.rhyPend=null;
    this.move=null; this.state='air'; this.trick=null; this.hold=null; this.yawOff=0;
    const boost=(0.2+3.6*hs)*(0.65+0.35*k);
    this.v=Math.min(this.vMax+2,Math.max(this.vBase+0.5,this.v-(this.v-this.vBase)*0.45)+boost); this.dropBoost=hs; this.boostT=0; this.boostFx=0.35+0.65*hs;
    this.w.spray.burst(p,70+Math.round(60*hs),5+2*hs,-this.v*0.4); sfx.launch(); if(hs>0.25&&sfx.boost) sfx.boost(hs); this.ui.air(true); if(hs>=0.8) this.bigAirs=(this.bigAirs||0)+1; // v4.4 mission stat
    if(this.ui.boost) this.ui.boost(hs,boost);
  }
  nextOf(fam){ const L=FAMILY[fam]; let best=L[0],bs=1e9; const c=this.cycle[fam]||0;
    L.forEach((k,i)=>{ const u=(this.used[k]||0)+(this.air?this.air.list.filter(r=>r.base===k).length:0)+((i-c+L.length)%L.length)*0.01; if(u<bs){bs=u;best=k;} }); return best; }
  press(fam){ return this.doTrick(this.nextOf(fam),true); }
  release(){ this.hold=null; if(this.trick) this.trick.held=false; }
  doTrick(k,held=false){ if(this.state!=='air') return false; const def=TRICKS[k];
    if(this.trick){ this.air.queue=k; this.hold=held?k:null; return false; }
    const L=FAMILY[def.fam]; if(L) this.cycle[def.fam]=(L.indexOf(k)+1)%L.length;
    const dur=def.t*this.trickK/(a0chart(this)?rhySpeed(this.trickK):1); // v5.0: rhythm tricks play faster so the chart ends before landing
    if(this.air) this.air.tricked=true;
    this.trick={k,kind:def.safe?'grab':def.fam,def,t:0,dur,dur0:dur,held,deg:def.spin?360:0,ang:0,seg0:0,segT:dur,extra:0,name:def.n};
    this.hold=held?k:null; sfx.trick(); this.ui.live(def.n); return true; }
  risk(k){ const def=TRICKS[k]; if(def.safe||!this.air) return false; const busy=this.trick?this.trick.dur-this.trick.t:0; return def.t*this.trickK*this.tol>this.air.T-this.air.t-busy; }
  trickProg(){ const t=this.trick; return t.def.spin?(t.t-t.seg0)/t.segT:Math.min(1,t.t/t.dur0); }
  stepTrick(dt){ const t=this.trick,a=this.air,rem=a.T-a.t; t.t+=dt; this.poseK=t.def.pose;
    if(t.def.spin){
      if(t.held&&t.deg<900&&t.t-t.seg0>t.segT*0.6&&!t.ext){ const add=0.24*this.trickK, left=t.dur-t.t; if(rem>left+add*0.8+0.05){ t.ext=true; t.deg+=180; t.dur+=add; t.name=(t.def.tail==='스핀'?t.deg+' 스핀':'백사이드 '+t.deg); sfx.trick(); this.ui.live(t.name); } }
      if(t.ext&&t.t>=t.seg0+t.segT){ t.a0=(t.a0||0)+(t.segA||TAU); t.seg0+=t.segT; t.segT=0.24*this.trickK; t.segA=Math.PI; t.ext=false; }
      const f=clamp((t.t-t.seg0)/t.segT,0,1), e=t.ext||t.a0?f:0.5*f+0.5*ease(f); t.ang=(t.a0||0)+(t.segA||TAU)*e;
      t.ang=Math.min(t.ang,t.deg/360*TAU);
    } else if(t.def.safe&&t.held&&t.extra<0.7&&rem>0.3){ if(t.t>t.dur0*0.5){ t.t-=dt; t.extra+=dt; if(t.extra>0.35&&!t.long){t.long=true;t.name='롱 '+t.def.n;this.ui.live(t.name);} } }
    if(t.t>=t.dur) this.finishTrick(); }
  trickF(){ const t=this.trick; return clamp(t.t/(t.def.spin?t.dur:t.dur0),0,1); }
  finishTrick(){ const t=this.trick,a=this.air;
    if(t&&t.off){
      // Capped, diminishing rewards: spamming off-beat tricks cannot outperform timed hits.
      const i=a.offDone||0; a.offDone=i+1;
      a.offPts=(a.offPts||0)+(i<4?[12,6,3,2][i]:0);
      this.trick=null; this.ui.live(''); a.queue=null;
      if(t.def.spin&&(t.deg/180)%2) this.yawOff=(this.yawOff+Math.PI)%TAU;
      return;
    }
    a.n++;
    const steps=t.def.spin?(t.deg-360)/180:0; let base=t.def.p*(1+0.55*steps)*(t.long?1.4:1);
    const id=t.def.spin?t.k+t.deg:t.k;
    if(t.rq){ const c=t.rhyChain||1; base*=t.rq==='perfect'?1.35+0.1*Math.min(5,c-1):1+0.05*Math.min(5,c-1); } // v5.0 rhythm bonus: PERFECT and longer chains score more
    const r=this.record(id,t.name,t.def.fam,base*(1+0.2*(a.n-1)),false); r.base=t.k; r.en=base*r.f;
    // count repeats inside the same jump too
    const same=a.list.filter(q=>q.id===id).length; if(same){ r.v*=0.65/r.f*Math.min(r.f,1)*(same>1?0.7:1); r.tag='반복'; r.isNew=false; }
    if(r.isNew) this.seen.add(id);
    a.list.push(r); this.trick=null; this.ui.live('');
    if(t.def.spin&&(t.deg/180)%2) this.yawOff=(this.yawOff+Math.PI)%TAU;
    this.ui.pop(t.name,'','tk'); if(r.tag) this.ui.tag(r.tag,r.isNew);
    const q=a.queue; a.queue=null; if(q){ this.doTrick(q,this.hold===q); if(this.trick&&this.rhyPend){ this.trick.rq=this.rhyPend.q; this.trick.rhyChain=this.rhyPend.chain; this.rhyPend=null; } } }
  // ---------- v5.0 rhythm air tricks ----------
  get rhyOn(){ const a=this.air; return this.state==='air'&&!!a&&!!a.chart&&!this.landQ; }
  rhyFeedback(fam,q,chain,nc){ if(this.ui.rhyHit) this.ui.rhyHit(fam,q,chain,nc); }
  rhyStart(note,q){ const a=this.air, c=a.chart; note.state='hit'; note.q=q;
    c.chain++; c.best=Math.max(c.best,c.chain); if(q==='perfect'){ c.perfect++; this.rhyPerfect=(this.rhyPerfect||0)+1; } else c.good++;
    this.rhyBestChain=Math.max(this.rhyBestChain||0,c.chain);
    const k=this.nextOf(note.fam);
    // v5.1: combo strings cancel the previous trick into the next one, so chained hits read as one flowing combo
    if(this.trick){ a.queue=null; this.rhyPend=null; this.trick.t=this.trick.dur; this.finishTrick(); a.queue=null; }
    this.doTrick(k,false); if(this.trick){ this.trick.rq=q; this.trick.rhyChain=c.chain; this.trick.rhy=true; }
    // v5.1: named combo sequences over the current (unbroken) chain
    c.hist.push(note.fam); let nc=null; const done=namedDone(c.hist);
    if(done){ const bonus=Math.round(done.p*(q==='perfect'?1.25:1)*(1+0.08*Math.min(6,c.chain))); this.potIn(bonus); c.named.push(done.n); c.namedN++; // v5.4 unbanked
      if(this.cc) this.cc.punch=0; this.namedCombo=(this.namedCombo||0)+1; (this.namedKinds||(this.namedKinds=new Set())).add(done.n); nc={n:done.n,bonus,done:true};
      this.w.spray.burst(this.root.position,90,6,-this.v*0.3); if(sfx.combo) sfx.combo(); }
    else { const pr=namedProg(c.hist); if(pr) nc={n:pr.n,k:pr.k,L:pr.L,done:false}; }
    c.nc=nc;
    if(sfx.rhyHit) sfx.rhyHit(c.chain,q==='perfect'); else if(q==='perfect') sfx.good(Math.min(9,2+c.chain)); else sfx.trick();
    try{ navigator.vibrate&&navigator.vibrate(nc&&nc.done?[20,30,40]:q==='perfect'?18:10); }catch(e){}
    this.rhyFeedback(note.fam,q,c.chain,nc); }
  rhyMiss(note,fam){ const c=this.air.chart; if(note){ note.state='miss'; } c.miss++; c.chain=0; c.hist=[]; c.nc=null; this.rhyFeedback(fam||(note&&note.fam),'miss',0); if(sfx.rhyMiss) sfx.rhyMiss(); }
  // button press on a trick family. Returns true if the rhythm system handled it.
  rhyPress(fam){ if(!this.rhyOn) return false; const a=this.air, c=a.chart, t=a.t;
    // second tap of a double note
    const d=c.notes.find(n=>n.state==='dbl'&&n.fam===fam);
    if(d&&t-d.dbl1<=RHY.dbl+0.14){ d.state='hit'; this.rhyStart(d,d.q); return true; }
    let best=null, bd=1e9;
    // v5.1: combo strings are dense (~0.2 s apart); a late tap belongs to the most recent note that already passed, not to the next one
    const late=this.touchRhythm?RHY.mobileLate:RHY.late, early=this.touchRhythm?RHY.mobileEarly:RHY.early;
    for(const n of c.notes){ if(n.state||n.fam!==fam) continue; const dt=t-n.t; if(dt>=0&&dt<=late&&(!best||n.t>best.t)) best=n; }
    if(!best) for(const n of c.notes){ if(n.state||n.fam!==fam) continue; const dt=n.t-t; if(dt>0&&dt<=early&&dt<bd){ bd=dt; best=n; } }
    if(!best){
      // v5.2: an off-beat tap still performs the chosen trick, but breaks the chain and gives only a small reward.
      this.freeOffbeat(fam);
      return true;
    }
    const q=judge(t-best.t,!!this.touchRhythm)||'good';
    if(best.kind==='dbl'){ best.state='dbl'; best.dbl1=t; best.q=q; this.rhyFeedback(fam,'dbl',c.chain); return true; }
    if(best.kind==='hold'){ best.held=true; best.q=q; best.holdT=t; this.rhyFeedback(fam,'hold',c.chain); return true; }
    this.rhyStart(best,q); return true; }
  freeOffbeat(fam){
    const a=this.air,c=a.chart; c.chain=0; c.hist=[]; c.nc=null; c.off=(c.off||0)+1;
    const k=this.nextOf(fam);
    if(this.trick){ a.queue=null; this.rhyPend=null; this.trick.t=this.trick.dur; this.finishTrick(); a.queue=null; }
    this.doTrick(k,false);
    if(this.trick){
      const tr=this.trick, rem=a.T-a.t;
      const dur=Math.max(0.001,Math.min(0.24,tr.dur,rem-0.035));
      tr.dur=tr.dur0=tr.segT=dur; tr.off=true;
    }
    this.rhyFeedback(fam,'off',0);
  }
  // Shared button input. Every press during a jump starts a trick immediately.
  trickButton(fam,held=true){
    if(this.state!=='air'||!this.air||this.ended) return false;
    if(this.rhyOn) return this.rhyPress(fam);
    if(this.air.chart){ this.freeOffbeat(fam); return true; }
    const k=this.nextOf(fam);
    if(this.trick){
      const a=this.air; a.queue=null;
      this.trick.t=this.trick.dur; this.finishTrick(); a.queue=null;
    }
    return this.doTrick(k,held);
  }
  rhyRelease(fam){ if(this.state!=='air'||!this.air||!this.air.chart) return; const a=this.air;
    for(const n of a.chart.notes){ if(n.state||!n.held||n.fam!==fam) continue; n.held=false;
      if(a.t-n.holdT>=RHY.hold) this.rhyStart(n,n.q); else this.rhyMiss(n,fam); } }
  stepChart(a){ const c=a.chart, t=a.t;
    for(const n of c.notes){ if(!n.ticked&&t>=n.t){ n.ticked=true; if(this.beatOn!==false&&t-n.t<0.15&&sfx.beat) sfx.beat(); } }
    for(const n of c.notes){ if(n.state==='hit'||n.state==='miss') continue;
      if(n.state==='dbl'&&t-n.dbl1>RHY.dbl+0.14){ this.rhyMiss(n,n.fam); continue; }
      if(n.held){ if(t-n.holdT>=RHY.hold){ n.held=false; this.rhyStart(n,n.q); } continue; }
      if(t-n.t>(this.touchRhythm?RHY.mobileLate:RHY.late)) this.rhyMiss(n,n.fam); }
    if(this.rhyPend&&this.trick&&this.trick.rq==null&&!a.queue){ this.trick.rq=this.rhyPend.q; this.trick.rhyChain=this.rhyPend.chain; this.rhyPend=null; }
  }
  endChart(a){ const c=a.chart; for(const n of c.notes){ if(n.state!=='hit'){ if(n.state!=='miss'){ n.state='miss'; c.miss++; } } }
    c.done=true; c.full=c.n>=2&&c.miss===0&&c.notes.every(n=>n.state==='hit'); }
  // v6.0: only the first press counts. A press during the short preparation phase is ignored.
  landTap(){ const a=this.air; if(!a||this.state!=='air'||this.ended||!this.landNeed||!this.landQ||a.lq) return false;
    const rem=a.T-a.t; if(rem>LAND.sweep+1e-6) return false;
    a.lq=this.landGrade(rem); a.lqRem=rem; return true; }
  land(){ const a=this.air; this.ui.live('');
    if(a.chart) this.endChart(a);
    const need=this.landNeed; let lq=null, mid=false;
    if(this.trick){ const f=this.trickProg();
      // v4.9: a trick still animating at touchdown is lost (risk of stacking tricks)
      if(need||(this.trick.kind!=='grab'&&f>0.12)){ mid=true; a.fail=true; a.n=0; a.list=[]; }
      else if(this.trick.kind!=='grab'&&f>0.12&&f<this.tol){ a.fail=true; a.n=0; a.list=[]; } else if(f>=this.tol){ if(this.trick.kind!=='grab'&&f<0.95&&f-this.tol<0.1) a.sloppy=true; this.finishTrick(); } }
    if(need&&!mid){ lq=a.lq||'miss'; }
    this.landQ=false; this.potAir=true; const pot0=this.pot;
    if(a.offPts&&!a.fail) this.potIn(a.offPts);
    this.trick=null; a.queue=null; this.air=null; this.hold=null; this.ui.live('');
    this.state='ride'; this.s=a.landS; this.a=-0.45; this.av=0; this.airCD=2.2*(this.sec.K.cd||1); this.safe=1.2; this.crouch=1; this.dip=1; this.shake=0.6; this.lastDir=-1; this.trav=0; this.turnS=this.s; this.maxS=this.s; this.pivot.rotation.set(0,this.yawOff,0);
    this.board.rotation.set(0,0,0); this.board.position.set(0,0,0); this.surfer.group.position.set(0,0.03,0);
    this.v=Math.min(this.vMax+1.5*(a.h||0),this.v+Math.min(3,a.n)+2.2*(a.h||0)); this.boostT=2.6*(a.h||0); // v4.2: high launches land with extra speed and a downhill boost
    if((a.h||0)>0.3){ this.boostFx=0.3+0.7*a.h; if(sfx.boost) sfx.boost(a.h*0.7); }
    const p=this.surfPos(new THREE.Vector3()); this.w.spray.burst(p,130,6.5,-this.v*0.5);
    sfx.land(); this.ui.air(false);
    this.tricks+=a.n;
    this.lastLand={q:lq,mid,need,n:a.n,h:a.h||0,rhy:a.chart?{n:a.chart.n,perfect:a.chart.perfect,good:a.chart.good,miss:a.chart.miss,best:a.chart.best,full:a.chart.full}:null};
    if(a.chart&&a.chart.full&&!mid&&!a.fail&&lq!=='miss'){ const bonus=Math.round(80*a.chart.n*(1+0.1*a.chart.perfect)); this.potIn(bonus); this.rhyFull=(this.rhyFull||0)+1; this.ui.pop('리듬 풀체인!','+'+bonus.toLocaleString(),'big'); }
    this.potAir=false;
    if(lq==='miss'){
      this.landStreak=0; this.dropCombo(); this.place(0);
      this.potLose('착지 넘어짐');
      this.wipe(a.landOver||!a.lq?'착지 타이밍을 놓쳐 넘어졌어요':'착지 타이밍이 맞지 않아 넘어졌어요');
      return;
    }
    if(mid){ this.landStreak=0; this.dropCombo(); this.v=this.vBase; sfx.wipe(); this.shake=1.2; this.wob=1.4; this.ui.pop('트릭 중 착지!','트릭 점수 실패 · -'+EN.fall+'⚡','bad'); if(this.knock(EN.fall,'트릭을 끝내지 못하고 착지했어요')) return; }
    else if(a.fail){ this.landStreak=0; this.dropCombo(); this.v=this.vBase; sfx.wipe(); this.shake=1; this.ui.pop('착지 실패!','-'+EN.fall+'⚡','bad'); if(this.knock(EN.fall,'착지 실패로 힘을 다 썼어요')) return; }
    if(lq){
      if(lq==='perfect'){ this.landStreak=(this.landStreak||0)+1; this.landPerfect=(this.landPerfect||0)+1; this.landStreakBest=Math.max(this.landStreakBest||0,this.landStreak);
        if(a.n>=3) this.landCombo3=(this.landCombo3||0)+1;
        const mul=this.landMul; const bonus=Math.round((120+60*a.n)*mul); this.potIn(bonus); this.refill(4+2*Math.min(5,this.landStreak),false);
        this.landSlow=0.55; this.w.spray.burst(p,260,9,-this.v*0.5); sfx.good(this.combo+2); if(sfx.landPerfect) sfx.landPerfect();
        this._lp=['퍼펙트 착지!',(this.landStreak>1?'연속 '+this.landStreak+' · ':'')+'+'+bonus.toLocaleString()+(mul>1?' · 착지 x'+mul.toFixed(1):''),'big perfect']; }
      else if(lq==='good'){ this.landStreak=0; this.v=Math.max(this.vBase,this.v-1.5); this.wob=Math.max(this.wob||0,0.55);
        if(a.chained&&this.potN>1) this.potN--;
        if(sfx.landGood) sfx.landGood();
        this._lp=['불완전 착지','대기 점수 80% · 이번 연쇄 보너스 없음','big']; }
    }
    if(a.sloppy){ this.hurt(EN.sloppy); this.v=Math.max(this.vBase,this.v-2); }
    if(a.n){ sfx.good(this.combo); let tot=0; this.refill(a.list.reduce((s,r,i)=>s+r.en*(1+0.15*i),0)*EN.air*(a.sloppy?0.5:1));
      for(const r of a.list){ this.commit(r); const got=this.bank(r.v,'','',r.f<0.5?0.5:(a.n>1?1:2)); this.comboT=this.comboMax; tot+=got; if(got>this.maxTrickP){this.maxTrickP=got;this.maxTrick=r.name;} }
      tot+=this.bank(a.T*40,'','',0); this.bestChain=Math.max(this.bestChain,a.n);
      this.ui.pop(a.sloppy?'불안정한 착지':a.n>1?a.list.slice(-3).map(r=>r.name).join(' → '):a.list[0].name+' 착지!','+'+tot.toLocaleString(),'big');
      if(!a.sloppy&&this.ui.cut){ const pw=a.list.reduce((s,r)=>s+r.en,0); if(a.n>1||pw>=180) this.ui.cut('trick',a.n>1||pw>=300?'INSANE AIR!':'BIG AIR!',a.n>1?a.n+'연속 트릭':a.list[0].name,pw>=300?3:2); }
      // find a named combo ending at any point of this jump
      const all=this.fams.slice(); let done=false; for(let i=all.length;i>all.length-a.n&&i>0&&!done;i--){ this.fams=all.slice(0,i); if(this.named()) done=true; } if(!done) this.fams=all;
    } else if(!a.fail) this.bank(a.T*40,'클린 에어','',1);
    if(a.over&&!a.fail){ this.overs=(this.overs||0)+a.over; if(a.n){ this.dodges++; this.refill(EN.over*a.over/(1+0.04*(this.combo-1))); this.bank(120*a.over,'점프 회피!'+(a.over>1?' x'+a.over:''),'combo',1); } else this.bank(50,'점프 회피','',0.5); }  if(this._lp&&this.state!=='wipe'){ this.ui.pop(...this._lp); } this._lp=null;
    // v5.4 press-your-luck: failed landings lose the pot, clean landings start the 2 s bank timer
    const badLand=mid||a.fail||(lq&&lq!=='perfect'&&lq!=='good')||a.sloppy;
    if(this.state==='wipe') this.potLose('와이프아웃');
    else if(badLand) this.potLose(mid||a.fail?'착지 실패':'착지 휘청');
    else if(this.pot>0){ if(lq==='good') this.pot=Math.max(1,Math.round(this.pot*LAND.goodK)); if(!this.potN) this.potN=1; this.potT=POT.bank; this.airCD=Math.min(this.airCD,POT.chainCD); } // v5.4: while the pot waits, the next jump is ready sooner so airs can be chained
    else this.potT=0; }
  // ---------- v5.4 press your luck: air/trick points wait in an unbanked pot ----------
  get potMul(){ return POT.mult[Math.min(POT.mult.length-1,Math.max(0,(this.potN||1)-1))]; }
  get potShow(){ return Math.round((this.pot||0)*this.potMul); }
  potIn(n){ if(!(n>0)) return; if(!this.potN) this.potN=1; this.pot=(this.pot||0)+n; }
  potBank(end=false){ if(!(this.pot>0)){ this.potT=0; return 0; } const got=this.potShow, mul=this.potMul; this.score+=got; this.potBanked=(this.potBanked||0)+got;
    this.potEv={k:'bank',v:got,mul,seq:++this.potSeq,end}; this.pot=0; this.potN=0; this.potT=0; if(!end){ if(sfx.bank) sfx.bank(mul); } return got; }
  potLose(why){ if(!(this.pot>0)){ this.potT=0; this.potN=0; return 0; } const lost=this.potShow; this.potLost=(this.potLost||0)+lost;
    this.potEv={k:'lost',v:lost,why,seq:++this.potSeq}; this.pot=0; this.potN=0; this.potT=0; if(this.ui.potLost) this.ui.potLost(lost); return lost; }
  // deliberate instant bank: tap the 확정 chip while riding with a pending pot
  potCash(){ if(!(this.pot>0)||this.state!=='ride'||this.ended||!(this.potT>0)) return false; this.potBank(); return true; }
  potTick(raw){ if(!(this.pot>0)||!(this.potT>0)||this.state!=='ride') return; this.potT-=raw; if(this.potT<=0) this.potBank(); }

  wipe(reason){ if(this.state==='wipe'||this.ended) return; this.potLose('와이프아웃'); this.clearFloats(); this.veil=0; this.sitK=0; this.state='wipe'; this.reason=reason; this.wipeT=0; this.slow=1; this.spitT=0; this.handDrag=false; this.tubeT=0; this.trick=null; this.air=null; this.move=null; this.hold=null; this.inTube=false; this.pivot.rotation.set(0,0,0); this.board.rotation.set(0,0,0);
    const p=this.root.position; this.w.spray.burst(p,220,8); this.shake=1; sfx.wipe(); this.energy=0; this.inSweet=false; this.lane.mesh.visible=false; this.obsWarn=null; this.ui.live(''); this.ui.air(false); this.ui.wipe(reason); }
  surfPos(o){ const x=sToX(this.s); o.set(x,faceY(x+cyc.off)+0.04,0);
    // v4.9: while a wave dies or rises the drawn water no longer follows faceY; keep the board on the real surface
    if(this.cycOn&&(this.ph==='fade'||this.ph==='rise')){ const wy=waterY(o.x,0,this.d)+0.06; o.y=Math.max(o.y,wy); }
    return o; }

  // ---------- face moves ----------
  zoneAhead(dist){ return this.course.zones.find(z=>!z.done&&z.d1>this.d&&z.d0-this.d<dist); }
  get nextMove(){ if(this.zoneAhead(this.v*0.9)) return 'floater'; if(this.tubeK>0.3) return 'stall';
    const z=this.s>FACE_LEN*0.62?'high':this.s>FACE_LEN*0.33?'mid':'low', L=ZONES[z]; let best=L[0]; for(const k of L) if((this.used[k]||0)<(this.used[best]||0)-0.01) best=k; return best; }
  get canMove(){ return this.state==='ride'&&this.riding&&!this.move&&this.moveCD<=0&&!this.ended; }
  doMove(k){ if(this.state==='lull') return !!this.takeoff(); if(!this.canMove) return false; k=k||this.nextMove;
    if(k==='stall'){ this.stall=1.2; this.moveCD=1.5; sfx.near(); this.ui.pop('스톨! 튜브 깊숙이','',''); return true; }
    const zn=k==='floater'&&this.zoneAhead(this.v*0.9), M=MOVES[k]; this.move={k,t:0,dur:zn?Math.max(M.t,(zn.d1+4-this.d)/this.v):M.t,s0:this.s,dir:this.s>FACE_LEN*0.45?-1:1}; this.burstKick=1.4; sfx.trick(); sfx.near(); this.ui.live(M.n); return true; }

  // ---------- loop ----------
  update(dt){ if(!(dt>=0)) dt=0; if(!this.ended&&this.state!=='wipe'&&(!isFinite(this.s)||!isFinite(this.v)||!isFinite(this.d)||!isFinite(this.energy))) throw new Error('non-finite game state');
    if(this.state!=='wipe'&&!this.ended){ this.cleanT=(this.cleanT||0)+dt; this.cleanBest=Math.max(this.cleanBest||0,this.cleanT); }
    if(this.state==='wipe'){ this.updateWipe(dt); return; }
    if(this.ended) return;
    const raw=dt;
    let target=1; if(this.air&&this.air.t>0.25&&this.air.t<this.air.T*0.7) target=0.8; if(this.spitT>0){ this.spitT-=raw; target=Math.min(target,0.32); } if(this.landSlow>0){ this.landSlow-=raw; target=Math.min(target,0.35); } this.slow=damp(this.slow>0&&this.slow<=1?this.slow:1,target,8,dt); dt*=this.slow;
    this.potTick(raw); this.time+=dt; this.airCD-=dt; this.safe-=dt; this.moveCD-=dt;
    for(const k in this.used){ this.used[k]-=dt/14; if(this.used[k]<=0) delete this.used[k]; }
    if(this.state==='lull'){ this.updateLull(dt); return; }
    this.updateCycle(dt); if(this.state==='lull') return;
    this.sample(this.d); this.updateSection(dt);
    const K=this.sec.K; this.gustK=K.gust?K.gust*Math.sin(this.time*1.6):0; this.vBase=damp(this.vBase,this.vB0+K.vb+this.gustK,K.gust?3:1.5,dt); this.vMax=damp(this.vMax,this.vM0+K.vm+this.gustK,K.gust?3:1.5,dt);
    if(K.chop&&this.state==='ride'){ this.shake=Math.max(this.shake,0.22); }
    let inp=this.input; this.steer=damp(this.steer,inp,14,dt);
    const sp=clamp((this.v-this.vBase)/(this.vMax-this.vBase),0,1);
    let adv; const scale=Math.pow(9/Math.max(4,WAVE.H),0.35);
    if(this.state==='ride'&&this.move){
      const m=this.move; m.t+=dt; const f=clamp(m.t/m.dur,0,1), o=scriptMoves[m.k](m,f); m.o=o;
      this.s=clamp(o.s,LOW,LIP); adv=this.v*o.adv*dt; this.a=damp(this.a,0,8,dt); this.av=damp(this.av,0,8,dt);
      this.lean=damp(this.lean,m.k==='soul'?0:Math.sin(f*Math.PI)*(m.dir||1),10,dt); this.poseK=MOVES[m.k].pose; this.score+=adv*(0.4+sp*0.8);
      if(f>=1){ this.move=null; this.moveCD=1.6; this.ui.live(''); this.lastDir=0; this.trav=0; this.turnS=this.maxS=this.s; this.v=Math.min(this.vMax,this.v+0.8); sfx.good(this.combo); this.award(m.k,null,''); if(m.k!=='soul') this.w.spray.burst(this.root.position,50,5,-this.v*0.4); }
    } else if(this.state==='ride'&&this.calm&&this.ph!=='rise'){
      // gliding out of a dying wave, or dropping into a new one
      const fade=this.ph==='fade'; this.v=damp(this.v,fade?7:Math.max(this.v,this.vBase-1),fade?0.9:1,dt); adv=this.v*dt;
      this.a=damp(this.a,0,5,dt); this.av=0; this.lean=damp(this.lean,0,5,dt); this.s=damp(this.s,FACE_LEN*(fade?0.35:0.45),1.5,dt);
      this.crouch=damp(this.crouch,fade?0.15:0.7,4,dt); this.score+=adv*0.4*K.mult;
    } else if(this.state==='ride'){
      let goal=this.steer*1.0;
      if(K.chop) goal+=0.28*Math.sin(this.time*2.3)*Math.sin(this.time*0.9+1)*(1.5-this.ch.st.bal*0.08);
      if(this.s<LOW+2.5) goal=Math.max(goal,-1.2*(this.s-LOW)/2.5+0.1);
      if(this.s<LOW) goal=0.2;
      const inT=this.tubeK>=0.3, top=inT?FACE_LEN*0.68:LIP;
      const fast=this.v>this.vBase+5&&this.airCD<=0&&!inT;
      if(this.s>top-2&&!(fast&&inp>0.5)){ goal=Math.min(goal,(top-this.s)/2.5-0.15); }
      const diff=goal-this.a; const maxR=this.turn*(0.85+0.3*(1-sp));
      const bk=this.bf?this.bf.turn:1;
      const want=clamp(diff*5.5*bk,-maxR,maxR); this.av=damp(this.av,want,12,dt); this.a+=this.av*dt;
      const ds=Math.sin(this.a)*this.v*0.62*scale*dt*(this.bf?1+(this.bf.turn-1)*0.65:1); this.s=clamp(this.s+ds,0,LIP+0.2); if(this.handDrag&&this.inTube) this.s=Math.max(LOW-0.3,this.s-1.5*dt); adv=Math.cos(this.a)*this.v*dt*(this.stall>0?0.85:1)*(this.handDrag&&this.inTube?0.78:1);
      const slope=faceSlope(sToX(this.s)), down=-Math.sin(this.a);
      this.boostT=Math.max(0,(this.boostT||0)-dt);
      const acc=down*Math.min(slope,1.4)*(down>0?6.5*(1+0.9*(this.dropBoost||0)*Math.min(1,this.boostT/1.2)):4.4);
      const dir=this.a>0.25?1:this.a<-0.25?-1:0; this.trav+=Math.abs(ds); this.maxS=Math.max(this.maxS,this.s); this.peak=Math.max(this.peak||0,Math.abs(this.a));
      if(dir&&dir!==this.lastDir){
        if(this.lastDir&&this.trav>3.2){ this.v=Math.min(this.vMax,this.v+(1.0+this.ch.st.turn*0.1)*Math.min(1.2,this.trav/6)); this.burstKick=1;
          if(dir<0&&this.maxS>LIP-2.2&&this.trav>4){ this.award('reentry'); this.burstKick=1.8; sfx.near(); this.w.spray.burst(this.root.position,60,6,-this.v*0.4); }
          else if(this.trav>9&&this.peak>0.75){ this.award('carve',MOVES.carve.p+this.trav*3); this.burstKick=1.5; sfx.near(); }
          else if(this.trav>6.5) this.award(dir>0?'bottom':'topturn',MOVES.bottom.p+this.trav*2,'',0.34);
          else if(Math.random()<0.4&&this.time<25) this.ui.pump(); }
        this.lastDir=dir; this.trav=0; this.maxS=this.s; this.peak=0; }
      const drag=(this.v-this.vBase)*(0.2-this.ch.st.bal*0.006+(K.chop?0.05:0));
      this.v=clamp(this.v+(acc-drag+(this.inTube?0.6:0))*dt,this.vBase-1.5,this.vMax+2+1.5*(this.boostT>0?(this.dropBoost||0):0));
      if(this.v>this.vMax) this.v=damp(this.v,this.vMax,this.boostT>0?0.8:4,dt);
      this.lean=damp(this.lean,clamp(this.av/2.6,-1,1),7,dt);
      this.crouch=damp(this.crouch,clamp(0.2+sp*0.35+Math.abs(this.lean)*0.4+(down>0.2?0.1:0),0,1),5,dt);
      if(this.inTube) this.poseK=this.handDrag?'drag':'tube';
      if(this.s>=LIP-0.05&&this.a>0.3&&fast) this.launch(1);
      this.score+=adv*(0.4+sp*0.8)*K.mult;
    } else {
      const a=this.air; a.t+=dt; adv=this.v*1.1*dt;
      if(this.trick) this.stepTrick(dt);
      if(a.chart) this.stepChart(a);
      // Show after the rhythm chart has finished; existing charts keep their note count and spacing.
      const pending=!!a.chart&&a.chart.notes.some(n=>n.state!=='hit'&&n.state!=='miss');
      const was=this.landQ;
      const descending=a.vy-a.g*a.t<=0||a.t>=a.T*0.5;
      this.landQ=was&&!!this.landNeed||this.landNeed&&descending&&(a.T-a.t)<=Math.min(a.T*.8,this.landShow)&&!pending;
      if(this.landQ&&!was) a.landQAt=a.t;
      if(this.landQ&&!a.lq&&(a.T-a.t)<this.landZones.y1-1e-6){ a.lq='miss'; a.landOver=true; a.lqRem=a.T-a.t; }
      if(a.t>=a.T) this.land(); if(this.state==='wipe') return;
    }
    this.d+=adv; this.stall=(this.stall||0)-dt;
    if(this.calm){} // combo timer frozen between waves
    else if(this.combo>1){ if(this.state==='ride'&&!this.move&&!this.inTube) this.comboT-=dt; if(this.comboT<=0) this.dropCombo(); }
    else if(this.chain.length&&this.state==='ride'&&!this.move){ this.comboT-=dt; if(this.comboT<=0) this.dropCombo(); }
    this.place(dt);
    this.effects(dt,adv,sp);
    this.updateWater(dt,adv); if(this.state==='wipe') return;
    this.w.wake.update(dt,this.d,this.s,this.state==='ride',Math.abs(this.lean));
    this.updateItems(dt,adv);
    if(this.state==='wipe') return;
    this.updateEnergy(dt);
    // v4.6: an empty gauge always ends the run, even if a move or jump never finishes
    this.zeroT=this.energy<=0?(this.zeroT||0)+raw:0;
    if(this.energy<=0&&!this.ended&&((this.state==='ride'&&!this.move)||this.zeroT>5)) this.finish();
    this.updateCam(raw);
  }
  finish(){ if(this.ended) return; if(this.pot>0){ if(this.state!=='air'&&this.state!=='wipe'&&this.potT>0) this.potBank(true); else this.potLose('공중에서 종료'); } this.clearFloats(); this.veil=0; if(this.tubeT>0) this.endTube(); this.move=null; this.slow=1; this.spitT=0; this.handDrag=false; this.inTube=false; if(this.air){ this.air=null; this.trick=null; this.state='ride'; this.ui.air(false); } this.ended=true; this.ui.live(''); this.ui.end(false); }
  effects(dt,adv,sp){
    const S=this.w.spray, p=this.root.position, q=S.cap/S.max;
    if(this.state==='ride'){
      const carve=Math.max(Math.abs(this.lean),this.burstKick||0); this.burstKick=damp(this.burstKick||0,0,4,dt);
      const F=this.fwd, R=this.right; const out=this.lean>0?1:-1;
      this.pemit+=dt*(60+120*sp+420*carve)*q;
      while(this.pemit>=1){ this.pemit--; const r=Math.random, pw=(1.5+carve*7)*(0.5+r()*0.8);
        const bx=p.x-F.x*0.8+R.x*out*0.15, by=p.y-F.y*0.8, bz=p.z-F.z*0.8, lift=1+carve*4.5*r()+(r()*1.5);
        S.emit(bx,by,bz, R.x*out*pw+_y.x*lift+(r()-.5), R.y*out*pw*0.8+lift*0.9+(r()), -F.z*0.3+R.z*out*pw-this.v*0.35*(0.5+r()*0.5),
          0.08+r()*(0.18+carve*0.4), 0.35+r()*(0.3+carve*0.6), 0.35+r()*0.5, 1, 11); }
    }
    const H=WAVE.H, Wd=WAVE.W, r=Math.random;
    this.cemit+=dt*(70+80*this.chase+60*this.tubeK)*q*(this.noFx||cyc.k<0.6||cyc.off>0.5?0:1);
    while(this.cemit>=1){this.cemit--;
      if(this.tubeK>0.5){ // spit from deep inside and spray where the sheet lands
        if(r()<0.5) S.emit(Wd*(0.25+r()*0.35),H*(0.15+r()*0.4),this.brk+8+r()*14,(r()-.5)*2,r()*1.5,-this.v-6-r()*8,1.5+r()*2.5,0.9+r()*0.6,0.3,1,0);
        else S.emit(Wd*0.86+(r()-.5),(0.3),this.brk-r()*(this.lipX-14),(r()-.3)*2,2+r()*4,-this.v*0.6,0.5+r()*1.2,0.6+r()*0.5,0.45,1,7);
      } else { const al=this.chaseV>0.2?-6+r()*(8+this.chaseV*14):-this.brkV-10+r()*16, x=r()*Wd*(this.chaseV>0.2?0.25+0.2*(1-Math.max(0,al)/20):1); S.emit(x,faceY(x)+0.3+r(),-al,(r()-0.2)*5,2+r()*5,-this.v*(0.6+r()*0.4),0.8+r()*2.4,0.8+r()*0.8,0.4,1,4); } }
    // closeout spray and wind off the crest of big sets
    const z=this.zoneAhead(90); if(z){ this.zemit=(this.zemit||0)+dt*160*q; while(this.zemit>=1){this.zemit--; const dd=z.d0+r()*(z.d1-z.d0), P=sampleAt(dd), x=r()*P.W; S.emit(x,faceY(x,P)+0.5+r()*1.5,this.d-dd,2+r()*4,1+r()*4,0,1.6+r()*3,0.6+r()*0.6,0.6,1,4);} }
    if(H>11&&this.tubeK<0.3){ this.wemit=(this.wemit||0)+dt*(H-10)*6*q; while(this.wemit>=1){this.wemit--; const al=-10+r()*90, P=sampleAt(this.d+al); S.emit(r(),P.H,-al,-3-r()*4,1+r()*2,0,1.5+r()*3,1+r(),0.28,1,0.5);} }
    S.update(dt,adv);
  }
  updateSection(dt){
    const sec=this.course.at(this.d);
    if(this.calm){ if(sec!==this.sec){ this.sec=sec; this.rushOn=!!sec.K.rush; } }
    else if(sec!==this.sec){ const old=this.sec.K; if(old.rush&&this.rushOn) this.award('escape',null,'big',2); this.sec=sec; this.rushOn=!!sec.K.rush; this.stall=0;
      sfx.section(sec.K.huge?2:sec.K.tube||sec.K.rush?1:0); this.ui.section(sec.K); if(sec.K.huge) this.shake=0.5;
      if(sec.K.rush) this.brk=Math.max(this.brk,11); }
    const nx=this.course.secs[sec.i+1];
    if(nx&&this.riding&&this.warned!==nx.i&&nx.d0-this.d<90&&!(this.cycOn&&this.waveLeft<8)){ this.warned=nx.i; if(nx.K.tube||nx.K.huge||nx.K.close||nx.K.rush||nx.K.chop||nx.K.gust) this.ui.hint('곧 '+nx.K.n+'! '+nx.K.tip,2200); }
    const t=sec.K.tint; this.tint.x=damp(this.tint.x,t[0],0.8,dt); this.tint.y=damp(this.tint.y,t[1],0.8,dt); this.tint.z=damp(this.tint.z,t[2],0.8,dt);
  }

  // ---------- v4.5 tube play ----------
  tubeLim(){ return TUBE_HI*(1-Math.max(0,this.spot.stars-2)*0.04); }
  clearPearls(){ if(this.pearlList) for(const q of this.pearlList){ q.o.removeFromParent(); } this.pearlList=[]; }
  pearlMesh(){ const g=new THREE.Group(); const m=new THREE.Mesh(new THREE.SphereGeometry(0.42,18,14),new THREE.MeshStandardMaterial({color:0xfff1fb,emissive:0xff8fe0,emissiveIntensity:1.1,roughness:0.15,metalness:0.2})); g.add(m);
    const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,210,245,.9)'); gr.addColorStop(.4,'rgba(150,240,255,.45)'); gr.addColorStop(1,'rgba(120,220,255,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true})); sp.scale.setScalar(2.6); g.add(sp); return g; }
  spawnPearls(){ this.clearPearls(); const lim=this.tubeLim(), span=lim-LOW; const d0=this.sec.d0, d1=this.sec.d1-40; const n=5;
    for(let i=0;i<n;i++){ const d=Math.max(this.d+25,d0+30)+(d1-Math.max(this.d+25,d0+30))*(i+0.5)/n; if(d<=this.d+8||d>=d1) continue; const u=0.42+0.26*(0.5+0.5*Math.sin(i*2.1+d0)); const s=LOW+span*u; const o=this.pearlMesh(); this.w.scene.add(o); this.pearlList.push({d,s,o}); } }
  updatePearls(dt){ if(!this.pearlList) this.pearlList=[]; const K=this.sec.K;
    if(K.tube&&this.pearlSec!==this.sec.i){ this.pearlSec=this.sec.i; this.spawnPearls(); }
    if(!K.tube&&this.pearlList.length) this.clearPearls();
    for(let i=this.pearlList.length-1;i>=0;i--){ const q=this.pearlList[i], z=this.d-q.d; const P=sampleAt(q.d), x=sToX(q.s,P); q.o.position.set(x,faceY(x,P)+1.0+Math.sin(this.time*3+i)*0.12,z); q.o.rotation.y=this.time*2;
      if(Math.abs(z)<2.2&&this.state==='ride'&&Math.abs(q.s-this.s)<2.0){ this.pearls=(this.pearls||0)+1; this.coins+=3; this.score+=60; this.refill(6,false); sfx.coin(); this.ui.pop('튜브 진주!','+3 코인 · +6⚡','air'); this.w.spray.burst(q.o.position,30,4); q.o.removeFromParent(); this.pearlList.splice(i,1); continue; }
      if(z>25){ q.o.removeFromParent(); this.pearlList.splice(i,1); } } }
  updatePocket(dt){ const lim=this.tubeLim(), span=lim-LOW; this.pocketU=clamp((this.s-LOW)/span,0,1); const B=this.pocketBands;
    if(!this.inTube){ this.pocketMul=damp(this.pocketMul||1,1,2,dt); this.deepT=0; this.shalT=0; this.dragCur=0; this.tubeCool=Math.max(0,(this.tubeCool||0)-dt); return; }
    const u=this.pocketU, sweet=u>=B[1]&&u<=B[2];
    if(sweet){ this.pocketMul=Math.min(2.5,(this.pocketMul||1)+0.3*dt); this.pocketSweetT=(this.pocketSweetT||0)+dt; this.score+=dt*90*((this.pocketMul||1)-0.5)*SCORE_K; }
    else this.pocketMul=Math.max(1,(this.pocketMul||1)-0.25*dt);
    if(this.handDrag){ this.dragCur=(this.dragCur||0)+dt; this.dragTotal=(this.dragTotal||0)+dt; this.dragBest=Math.max(this.dragBest||0,this.dragCur);
      if(!this.noFx&&Math.random()<dt*40){ const p=this.root.position; this.w.spray.emit(p.x+0.9,p.y+1.3,p.z+0.6,(Math.random()-.5)*1.5,1+Math.random()*2,2+Math.random()*3,0.25+Math.random()*0.3,0.5+Math.random()*0.4,0.6,1.4,6); } }
    else this.dragCur=0;
    if(u<B[0]) this.deepT=(this.deepT||0)+dt; else this.deepT=Math.max(0,(this.deepT||0)-dt*1.5);
    if(u>B[3]) this.shalT=(this.shalT||0)+dt; else this.shalT=Math.max(0,(this.shalT||0)-dt*1.5);
    if(this.deepT>0.7){ this.deepT=0; this.closeouts=(this.closeouts||0)+1; this.tubeClosed=true; this.hits=(this.hits||0)+1; this.cleanT=0; this.dropCombo(); this.pocketMul=1;
      const msg=this.strikeCost?'-'+this.strikeCost+'⚡':''; this.ui.pop('클로즈아웃!',msg,'bad'); sfx.land(0.8); this.shake=1; this.w.spray.burst(this.root.position,160,7,-this.v*0.5);
      this.potLose('클로즈아웃'); const cost=Math.max(12,this.strikeCost||12); this.handDrag=false; if(this.knock(cost,'클로즈아웃에 마지막 힘을 잃었어요')){ this.inTube=false; this.tubeT=0; this.ui.live(''); return; }
      this.inTube=false; this.tubeT=0; this.tubeCool=1.6; this.s=Math.min(lim-0.5,this.s+2.2); this.v=Math.max(this.vBase,this.v-3); this.ui.live(''); return; }
    if(this.shalT>0.6){ this.shalT=0; this.tubeCool=1.2; this.ui.pop('튜브에서 벗어났어요','','bad'); this.endTube('shallow'); }
  }
  endTube(why){ const T=this.tubeT; this.tubeT=0; this.inTube=false; this.ui.live(''); const closed=this.tubeClosed; this.tubeClosed=false; this.handDrag=false; this.dragCur=0;
    if(T<0.8) return;
    const spit=why==='exit'&&!closed&&T>=1.5; this.tubes=(this.tubes||0)+1; if(T>=5) this.barrel=(this.barrel||0)+1; this.tubeBest=Math.max(this.tubeBest,T); const deep=T>5;
    if(this.ui.cut&&T>=2&&this.energy>0) this.ui.cut('tube',deep?'DEEP BARREL!':'BARREL EXIT',T.toFixed(1)+'초 튜브 탈출',deep?3:2);
    if(spit){ this.spits=(this.spits||0)+1; this.spitT=1.0; const mul=this.pocketMul||1;
      if(this.ui.cut&&this.energy>0) this.ui.cut('tube','SPIT EXIT','스핏 탈출!',3);
      this.award('spit',420+T*70,'boost',2,'스핏 탈출! '+T.toFixed(1)+'초');
      const bonus=Math.round(600*mul); this.score+=bonus; this.refill(8,false); this.coins+=2;
      sfx.good(8); const p=this.root.position; this.w.spray.burst(p,260,10,this.v*1.1); this.w.spray.burst(p,120,6,this.v*0.6); this.dip=0.8; this.shake=Math.max(this.shake,0.45); this.pocketMul=1; return; }
    this.award(deep?'deep':'tube',150+T*60,'big',2,(deep?'딥 튜브 ':'튜브 라이드 ')+T.toFixed(1)+'초'); sfx.good(8); this.w.spray.burst(this.root.position,120,7,-this.v*0.9); this.dip=0.6; this.pocketMul=1; }
  updateWater(dt,adv){
    const K=this.sec.K, ride=this.state==='ride';
    if(this.calm){ this.tubeK=damp(this.tubeK,0,3,dt); this.chase=damp(this.chase,0,3,dt); this.chaseV=damp(this.chaseV||0,0,3,dt); this.brk=damp(this.brk,16,2,dt); this.brkV=12+this.brk/24*10; this.lipB=damp(this.lipB||16,K.lip||16,1.2,dt); this.lipX=this.lipB; this.lipShift=10; this.inTube=false; this.caught=0; this.updatePocket(dt); return; }
    const tm=(this.sec.d0+this.sec.d1-30)/2; const tubeOn=K.tube&&this.d<this.sec.d1-30&&ride&&!(K.gap&&Math.abs(this.d-tm)<35);
    this.tubeK=damp(this.tubeK,tubeOn?1:0,tubeOn?1.6:2.5,dt);
    // whitewater chase
    const speed=(this.move?this.v*0.95:adv/Math.max(dt,1e-4)); let goalB=15+4*Math.sin(this.time*0.4);
    if(tubeOn){ goalB=(this.stall>0||this.handDrag?7:10)+(K.sway||0)*Math.sin(this.time*1.8); this.brk=damp(this.brk,goalB,1.5,dt); this.chase=damp(this.chase,0,3,dt); }
    else { const peel=this.vBase+K.peel+(K.gust&&K.peel>0?Math.max(-0.5,this.gustK*0.6):0); this.brk+=(speed-peel)*dt*0.8;
      if(K.peel<0) this.brk=damp(this.brk,Math.max(goalB,Math.min(this.brk,22)),0.5,dt);
      this.brk=clamp(this.brk,K.peel>0?0:9,24);
      this.chase=K.peel>0?clamp(1-(this.brk-1)/14,0,1):damp(this.chase,0,2,dt);
      if(K.peel>0&&this.brk<1.5&&ride){ this.caught+=dt; this.shake=Math.max(this.shake,0.5);
        if(this.caught>0.6){ this.caught=0; this.rushOn=false; this.dropCombo(); const msg=this.strike(); if(this.state==='wipe') return; this.brk=14; this.v=this.vBase+3; this.safe=1; this.shake=1; sfx.land(); this.w.spray.burst(this.root.position,160,7,-this.v*0.6); this.ui.pop('흰 물살에 휘말렸어요',msg,'bad'); } }
      else this.caught=Math.max(0,this.caught-dt); }
    // while chased, the lip throws further forward so the approaching break is in view
    this.chaseV=damp(this.chaseV||0,this.chase,2.5,dt);
    const bb=12+this.brk/24*10; this.brkV=bb+(this.brk-bb)*ease(this.tubeK*1.5); const lx=K.lip||(16+Math.max(0,K.C-0.6)*30); this.lipB=damp(this.lipB||16,lx,1.2,dt); this.lipX=this.lipB+(this.brkV+38-this.lipB)*this.tubeK; this.lipShift=(10+this.chaseV*6)*(1-this.tubeK);
    // tube ride
    const was=this.inTube; this.inTube=tubeOn&&this.tubeK>0.6&&this.s<TUBE_HI*(1-Math.max(0,this.spot.stars-2)*0.04)&&!(this.tubeCool>0);
    if(this.inTube){ const r=this.stall>0?1.6:1; if(this.tubeT<1&&this.tubeT+dt*r>=1&&this.ui.cut) this.ui.cut('tube','IN THE TUBE','그린룸 진입!',2); this.tubeT+=dt*r; this.score+=dt*60*r*SCORE_K*(this.pocketMul||1); this.comboT=Math.max(this.comboT,3); }
    if(was&&!this.inTube&&(!tubeOn||this.tubeK<=0.6)) this.endTube(tubeOn?'shallow':'exit');
    else if(!this.inTube&&!tubeOn&&this.tubeT>0) this.endTube('exit');
    else if(was&&!this.inTube&&this.tubeT>0) this.endTube('shallow');
    this.updatePocket(dt); if(this.state==='wipe') return; this.updatePearls(dt);
    // closeouts
    for(const z of this.course.zones){ if(z.done||this.d<z.d0-4) continue; if(this.d>z.d1+4){ z.done=1; if(z.in>0){ if(z.bad<0.35){ sfx.good(this.combo); this.award('leap',null,'big',2); } } continue; }
      if(this.d>=z.d0-2&&this.d<=z.d1+2){ z.in=(z.in||0)+dt; z.bad=z.bad||0;
        if(ride&&!(this.move&&this.move.k==='floater')){ z.bad+=dt; this.shake=Math.max(this.shake,0.45);
          if(z.bad>=0.35&&!z.hit){ z.hit=1; this.potLose('클로즈아웃'); this.hits=(this.hits||0)+1; this.cleanT=0; const msg=this.strike(); if(this.state==='wipe'){ this.reason='클로즈아웃에 마지막 힘을 잃었어요'; return; } this.v=Math.max(this.vBase,this.v-4); this.dropCombo(); sfx.land(0.8); this.w.spray.burst(this.root.position,100,6,-this.v*0.5); this.ui.pop('클로즈아웃에 걸렸어요',msg,'bad'); } } } }
  }
  updateItems(dt){
    const R=Math.random, gen=this.riding;
    while(gen&&this.nextObs<this.d+170){ const d=this.nextObs, K=this.course.at(d).K;
      const clear=K.obs>0&&!this.course.zones.some(z=>Math.abs((z.d0+z.d1)/2-d)<40)&&this.course.at(d+50).K.obs>0&&this.course.at(d-40).K.obs>0;
      if(!clear){ this.nextObs+=20; continue; }
      { const type=pickObs(this.spot.id,k=>!(k==='rock'&&(d-this.d0<450||this.lastObs==='rock'||K.peel>0.9))); const O=OBS[type];
        if(O){ let s=FACE_LEN*(O.lo+R()*(O.hi-O.lo)); const clash=q=>this.items.some(it=>(it.type==='coin'||it.type==='energy')&&Math.abs(it.d-d)<10&&Math.abs(it.s-q)<3);
          if(clash(s)) s=s>FACE_LEN*(O.lo+O.hi)/2?FACE_LEN*O.lo:FACE_LEN*O.hi;
          // drop any pickup that still overlaps, so nothing baits into a hit
          for(let i=this.items.length-1;i>=0;i--){ const it=this.items[i]; if(!OBS[it.type]&&Math.abs(it.d-d)<12&&Math.abs(it.s-s)<O.r+1.6){ if(it.type==='energy') this.nextEn=d+40; this.remove(i); } }
          this.spawn(type,d,s); this.lastObs=type; } }
      // never closer than ~3 seconds apart, one at a time
      // v5.6: many more obstacles; density ramps up over the run (x1.0 at start -> x1.6 after ~3 min), never closer than ~2.2 s
      const ramp=1-0.375*Math.min(1,this.time/180);
      this.nextObs+=Math.max(70,(MIX[this.spot.id].gap*0.34+Math.max(0,MIX[this.spot.id].gap-210)*0.25)*ramp*(0.85+R()*0.35)+Math.max(0,this.spot.spd)*1.5); }
    while(gen&&this.nextSpawn<this.d+170){ const d0=this.nextSpawn, kind=R(), K=this.course.at(d0).K; const c=K.tube?FACE_LEN*(0.25+R()*0.15):FACE_LEN*(0.3+R()*0.4);
      this.spawnTrail(d0,c,kind,K); }
    while(gen&&this.nextEn<this.d+170){ const K=this.course.at(this.nextEn).K; this.spawn('energy',this.nextEn,FACE_LEN*(K.tube?0.25+R()*0.15:0.35+R()*0.35)); this.nextEn+=650+R()*450; }
    const p=this.root.position; this.obsWarn=null;
    for(let i=this.items.length-1;i>=0;i--){ const it=this.items[i], z=this.d-it.d; const O=OBS[it.type];
      if(O){ if(O.drift){ it.s=it.s0+O.drift*Math.sin(this.time*0.9+it.d);
          // v5.6: a drifting obstacle sweeps coins out of its path so a coin trail never leads into a hit
          for(let j=this.items.length-1;j>=0;j--){ const c=this.items[j]; if(c.type==='coin'&&Math.abs(c.d-it.d)<12&&Math.abs(c.s-it.s)<O.r+1.7){ this.remove(j); if(j<i) i--; } } }
        const gap=Math.abs(it.s-this.s), near=-z>0&&-z<75&&this.state==='ride', threat=near&&gap<O.r+1.5;
        if(!this.noFx) placeObs(it,this.d,this.time,threat); else it.o.position.z=z;
        if(threat&&(!this.obsWarn||it.d<this.obsWarn.d)) this.obsWarn=it;
        if(-z<90&&-z>0&&!this.hinted[it.type]&&this.time>3){ this.hinted[it.type]=1; this.ui.hint('⚠ '+O.n+' 주의! 부딪히면 -'+O.cost+'⚡',1800); }
        if(!it.done){ if(Math.abs(z)<O.len){ it.min=Math.min(it.min??99,gap);
            if(this.state==='air') it.air=1;
            else if(gap<O.r-this.ch.st.bal*0.02&&this.safe<=0){ it.done=it.hit=1; this.hits=(this.hits||0)+1; this.cleanT=0; this.v=Math.max(this.vBase-1,this.v-O.slow); this.safe=1.2;
              if(O.hard) this.dropCombo(); if(O.sting) this.sting=2; this.shake=O.hard?0.5+0.3*O.hard:0.35; sfx.land(O.hard?0.8:0.45); if(sfx.hit) sfx.hit(); this.ui.pop(O.hit,'-'+this.boardDamage(O.cost)+'⚡','bad'); this.w.spray.burst(p,O.hard?60:25,4);
              if(this.knock(this.boardDamage(O.cost),O.hit.replace('!','')+' · 힘을 다 썼어요')) return; if(O.hard>1) this.wob=1.6; } }
          else if(z>=O.len){ it.done=1; if(it.air){ if(this.air&&(it.min??99)<O.r+3.5) this.air.over=(this.air.over||0)+1; }
            else if(this.state==='ride'&&it.min!==undefined&&it.min>=O.r-this.ch.st.bal*0.02&&it.min<O.r+2.2){ this.dodges++; this.nears=(this.nears||0)+1; sfx.near(); this.refill(EN.near/(1+0.04*(this.combo-1))); this.bank(60,'아슬아슬!','',1); } } }
        if(z>30) this.remove(i); continue; }
      it.o.position.z=z; const x=sToX(it.s), y=faceY(x); if(this.calm) it.o.position.y=y+(it.type==='coin'?0.9:1.1);
      if(it.type==='coin'){ it.o.children[0].rotation.y=this.time*4+i; }
      else if(it.type==='energy'){ it.o.children[0].rotation.y=this.time*3; it.o.children[0].position.y=Math.sin(this.time*4)*0.15; }
      if(Math.abs(z)<3&&this.state!=='wipe'){ const dsv=Math.abs(it.s-this.s);
        if(it.type==='coin'){ const dd=Math.hypot(p.x+_y.x*0.8-x,p.y+0.8-it.o.position.y); if(Math.abs(z)<1.6&&(this.state==='ride'?dsv<1.9:dd<2.4)){ this.coins++; this.score+=10; sfx.coin(); this.remove(i); continue; } }
        else if(it.type==='energy'){ if(Math.abs(z)<2&&(this.state==='ride'?dsv<2.6:Math.hypot(p.x-x,p.y-it.o.position.y)<3)){ this.picks=(this.picks||0)+1; this.refill(EN.pick/(1+0.04*(this.combo-1))); this.ui.pop('에너지 충전!','+'+EN.pick+'⚡','air'); sfx.good(8); this.remove(i); continue; } } }
      if(z>30) this.remove(i); }
    if(!this.noFx) this.lane.update(this);
  }
  // v5.6: coin trails that draw the riding line: curves up and down the face, climbs toward the lip (ramps/air), drops toward the pocket.
  // Each coin is worth 1 as before. Trails bend around obstacles so they never bait the rider into a hit.
  spawnTrail(d0,c,kind,K){ const R=Math.random, n=8+(R()<0.5?0:1)+(K.coins?1:0), step=4.2;
    const lo=LOW+1.6, hi=LIP-1.8, tube=!!K.tube;
    const base=tube?FACE_LEN*(0.26+R()*0.1):clamp(c,FACE_LEN*0.34,FACE_LEN*0.62);
    const amp=tube?FACE_LEN*0.06:FACE_LEN*(0.13+R()*0.06);
    const shape=tube?0:kind<0.4?0:kind<0.7?1:2; // 0 = S-curve up/down, 1 = climb to the lip, 2 = drop to the pocket
    let side=0;
    for(let i=0;i<n;i++){ const d=d0+i*step, f=i/(n-1); let s;
      if(shape===0) s=base+amp*Math.sin(f*Math.PI*2+(kind<0.2?Math.PI:0));
      else if(shape===1) s=base-amp*0.6+amp*1.9*ease(f);
      else s=base+amp*0.7-amp*1.8*ease(f);
      s=clamp(s,lo,hi);
      for(const it of this.items){ const O=OBS[it.type]; if(!O||Math.abs(it.d-d)>13) continue;
        const clear=O.r+2.3; if(Math.abs(it.s-s)<clear){
          if(!side){ const up=it.s+clear<=hi, dn=it.s-clear>=lo; side=up&&(!dn||it.s<FACE_LEN*0.45)?1:dn?-1:0; if(!side) side=2; }
          if(side===1) s=it.s+clear; else if(side===-1) s=it.s-clear; }
      }
      s=clamp(s,lo,hi);
      if(side===2) continue;
      if(this.items.some(it=>OBS[it.type]&&Math.abs(it.d-d)<12&&Math.abs(it.s-s)<OBS[it.type].r+1.7)) continue;
      const it=this.spawn('coin',d,s); it.trail=1; }
    // safety net: drop trail coins that still touch an obstacle (incl. drifting logs/surfers), so a trail never leads into a hit
    for(let i=this.items.length-1;i>=0;i--){ const c=this.items[i]; if(c.type!=='coin'||!c.trail) continue;
      if(this.items.some(o=>OBS[o.type]&&Math.abs(o.d-c.d)<12&&Math.abs(o.s-c.s)<OBS[o.type].r+(OBS[o.type].drift||0)+1.7)) this.remove(i); }
    this.nextSpawn=d0+n*step+(24+R()*18)/(K.coins||1); }
  spawn(type,d,s){ const P=sampleAt(d), o=this.w.props.get(type), x=sToX(s,P); o.position.set(x,faceY(x,P)+(type==='coin'?0.9:type==='energy'?1.1:0),this.d-d); this.w.scene.add(o); const it={type,d,s,s0:s,o}; this.items.push(it); if(OBS[type]&&!this.noFx) placeObs(it,this.d,this.time,false); return it; }
  remove(i){ this.w.props.put(this.items[i].o); this.items.splice(i,1); }
  place(dt,snap){
    this.fwd=this.fwd||new THREE.Vector3(); this.right=this.right||new THREE.Vector3(); const F=this.fwd; let pw=0;
    this.pivot.position.y=0.6;
    if(this.state==='air'){ const a=this.air,u=clamp(a.t/a.T,0,1); const lx=sToX(a.landS), ly=faceY(lx)+0.05;
      this.root.position.set(a.x0+(a.x1-a.x0)*u+(lx-a.x1)*u+Math.sin(u*3.14)*0.6, Math.max(a.y0+a.vy*a.t-0.5*a.g*a.t*a.t+(ly-a.y1)*u, 0),0);
      _y.set(0.35*(0.3+u),1,0).normalize(); F.set(0,(a.vy-a.g*a.t)*0.03,-1).normalize();
      let ro=[0,0,0],by=0,lift=0;
      if(this.trick){ const t=this.trick,f=this.trickF(); ro=t.def.rot(f,t); pw=1; if(t.def.board){by=ease(f)*TAU; lift=0.12*bump(f); pw=Math.min(1,bump(f)*2.5);} if(t.def.super) pw=Math.min(1,bump(f)*2.2); }
      this.pivot.rotation.set(ro[0],ro[1]+this.yawOff,ro[2],'YXZ'); this.board.rotation.y=by; this.board.position.y=-lift; this.surfer.group.position.y=0.03+lift;
      this.poseW=this.trick&&(this.trick.def.super||this.trick.def.board)?pw:damp(this.poseW,pw,this.trick?16:9,dt);
    } else { this.surfPos(this.root.position); const x=this.root.position.x, sl=faceSlope(x); _y.set(Math.min(sl,this.inTube?1:1.6)*(this.inTube?0.6:1),1,0).normalize();
      const up=new THREE.Vector3(-1,sl,0).normalize(); F.set(0,0,-Math.cos(this.a)).addScaledVector(up,Math.sin(this.a)*0.75).normalize();
      if(this.yawOff){ this.yawOff+=dt*13; if(this.yawOff>TAU) this.yawOff=0; }
      const o=this.move&&this.move.o;
      if(o){ this.pivot.rotation.set(o.pitch||0,o.yaw||0,o.roll||0,'YXZ'); this.root.position.y+=o.lift||0; pw=Math.min(1,bump(this.move.t/this.move.dur)*2.5); this.poseW=pw; }
      else { this.pivot.rotation.set(0,this.yawOff+Math.sin(this.time*22)*0.35*this.wob,0); this.poseW=damp(this.poseW,this.inTube?0.8:0,this.inTube?5:10,dt); }
      this.root.position.addScaledVector(_y,0.02); if(this.x0){ this.x0=damp(this.x0,0,4,dt); if(Math.abs(this.x0)<0.01) this.x0=0; this.root.position.x+=this.x0; } }
    _z.copy(F).negate(); _x.crossVectors(_y,_z).normalize(); _y.crossVectors(_z,_x); this.right.copy(_x);
    _m.makeBasis(_x,_y,_z); _q.setFromRotationMatrix(_m); _q.multiply(new THREE.Quaternion().setFromAxisAngle(_z.set(0,0,1),this.state==='ride'?this.lean*0.32+Math.sin(this.time*18)*0.35*this.wob:0));
    if(snap) this.root.quaternion.copy(_q); else this.root.quaternion.slerp(_q,1-Math.exp(-(this.state==='air'?6:16)*dt));
    if(this.sitK>0){ this.surfer.group.rotation.set(0,Math.PI/2*(1+ease(this.sitK)),0); if(!this.noPose) this.surfer.pose(this.lullPose()); return; }
    if(this.noPose) return;
    let pose=ridePose(this.time,this.lean*0.8,this.state==='air'?0.6:this.crouch);
    if(this.poseW>0.01) pose=mixPose(pose,POSES[this.poseK]||POSES.grab,this.poseW);
    this.surfer.pose(pose);
  }
  updateWipe(dt){
    this.wipeT+=dt; const p=this.root.position; this.v=damp(this.v,0,3,dt); const adv=this.v*dt; this.d+=adv;
    const g=this.surfer.group, u=this.wipeT, k=Math.max(0,1-u/1.2);
    g.position.set(0.6*Math.min(1,u*1.5),0.6*Math.sin(Math.min(Math.PI,u*4))-Math.max(0,u-0.8)*0.8,-0.8*Math.min(1,u*1.5)); g.rotation.set(Math.min(1.3,u*3),Math.PI/2,0.5*Math.min(1,u*2));
    this.board.position.set(-0.8*Math.min(1,u),0.15+1.1*Math.max(0,Math.sin(Math.min(Math.PI,u*3))), -1.5*Math.min(1.5,u)); this.board.rotation.x+=dt*7*k; this.board.rotation.z+=dt*4*k;
    this.root.quaternion.slerp(_q.identity(),1-Math.exp(-8*dt));
    p.y=damp(p.y,faceY(p.x),6,dt);
    this.surfer.pose(wipePose(this.wipeT));
    if(this.wipeT>0.5&&this.wipeT<1.3&&Math.random()<0.6) this.w.spray.burst(g.getWorldPosition(new THREE.Vector3()),14,5); if(Math.abs(u-0.7)<dt) this.w.spray.burst(g.getWorldPosition(new THREE.Vector3()),120,6);
    for(const it of this.items) it.o.position.z=this.d-it.d;
    this.w.spray.update(dt,adv); this.w.wake.update(dt,this.d,this.s,false,0); this.updateCam(dt);
    if(this.wipeT>2.3&&!this.ended){this.ended=true;this.ui.end(true);}
  }
  updateCam(dt,snap){
    const cam=this.w.camera, p=this.root.position, port=cam.aspect<1; const sp=clamp((this.v-this.vB0)/(this.vM0-this.vB0),0,1.3), air=this.state==='air';
    const tgt=new THREE.Vector3(), lk=new THREE.Vector3();
    const big=clamp((WAVE.H-9)/10,-0.4,1.1), bk=big*4.5;
    if(this.camOv){ tgt.set(...this.camOv[0]); lk.set(...this.camOv[1]); this.cam.copy(tgt); this.look.copy(lk); }
    else if(port){ tgt.set(Math.max(p.x+(air?4.6:3.3)+bk*0.5,5.2),p.y*(air?0.85:0.9)+(air?1.6:2.1),6.8+sp*0.5+(air?1.0:0)+bk*0.6); lk.set(p.x-(air?0.1:0.5),p.y+(air?0.3:0.6),air?-1:-4); }
    else { tgt.set(Math.max(p.x+(air?4.0:3.0)+bk*0.5,5.2),p.y*(air?0.85:0.9)+(air?1.3:1.7),5.2+sp*0.5+(air?1.5:0)+bk*0.6); lk.set(p.x-(air?0.2:0.7),p.y+(air?1.1:1.2),air?-2:-4); }
    if(!this.camOv&&!air){ tgt.y-=Math.max(0,big)*1.0; lk.y+=Math.max(0,big)*(port?2.2:1.6); lk.x-=Math.max(0,big)*1.0;
      const c=this.chaseV||0; tgt.x+=c*1.2; lk.z+=c*2; lk.x-=c*1.2; }
    if(this.tubeK>0.01&&!this.camOv){ const k=ease(this.tubeK), cx=clamp(p.x+1.6,WAVE.W*0.45,WAVE.W*0.66);
      const cy=Math.max(faceY(cx)+1.6,Math.min(p.y+1.8,WAVE.H*0.42));
      tgt.lerp(_x.set(cx,cy,port?5.2:4.6),k); lk.lerp(_z.set(p.x+(port?0.0:-0.3),p.y+(port?1.1:1.5),-6),k); }
    if(this.camK>0&&!this.camOv) this.lullCam(tgt,lk,port);
    if(this.state==='lull'&&this.lull.open&&!port&&!this.camOv){ tgt.y+=1.0; lk.y-=1.8+Math.max(0,big)*2; }
    const minY=faceY(tgt.x+cyc.off)+1.2; if(tgt.y<minY) tgt.y=minY;
    if(snap){this.cam.copy(tgt);this.look.copy(lk);} else { this.cam.lerp(tgt,1-Math.exp(-4.5*dt)); this.look.lerp(lk,1-Math.exp(-7*dt)); }
    this.cam.y=Math.max(this.cam.y,faceY(this.cam.x+cyc.off)+0.8);
    this.shake=damp(this.shake,0,5,dt); this.dip=damp(this.dip,0,5,dt);
    const t=performance.now()/1000, tr=0.012+0.03*sp*(this.state==='ride'?1:0.3)+this.shake*0.22+this.chase*0.06;
    // v4.2b: keep the camera far enough that the 3D face is never readable (close-ups use portraits)
    { const hd=this.surfer&&this.surfer.L&&this.surfer.L.eye||1.55, dx=this.cam.x-p.x, dy=this.cam.y-(p.y+hd), dz=this.cam.z-p.z, dd=Math.hypot(dx,dy,dz), MIN=6.0;
      if(dd<MIN&&dd>1e-3){ const k=MIN/dd; this.cam.x=p.x+dx*k; this.cam.y=p.y+hd+dy*k; this.cam.z=p.z+dz*k; } }
    cam.position.copy(this.cam); cam.position.y+=-this.dip*0.45+Math.sin(t*23)*tr*0.6+Math.sin(t*37.3)*tr*0.4; cam.position.x+=Math.sin(t*29.1)*tr*0.6;
    cam.lookAt(this.look); cam.rotateZ(this.state==='ride'?this.lean*0.06+this.a*0.04:0);
    let fov=(port?64:55)+sp*9+(air?5:0)-this.dip*4+big*5+this.tubeK*6; this.fov=snap||!this.fov?fov:damp(this.fov,fov,3.5,dt); if(Math.abs(cam.fov-this.fov)>0.01||(this.cc&&this.cc.applied&&cam.fov!==this.fov)){cam.fov=this.fov;cam.updateProjectionMatrix();}
    closeupCam(this,dt,snap,port,RHY.landShow);
  }
}
Object.defineProperties(Game.prototype,Object.getOwnPropertyDescriptors(WaveSet));
