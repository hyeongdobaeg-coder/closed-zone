const PI2=Math.PI*2, ss=f=>f*f*(3-2*f), env=f=>Math.min(1,Math.sin(Math.PI*Math.min(1,Math.max(0,f)))*1.8);
// rot(f,t) -> [pitch,yaw,roll]; safe tricks never wipe out. fam groups for combos.
export const TRICKS={
  spin:{n:'360 스핀',tail:'스핀',fam:'spin',t:0.55,p:100,pose:'spin',spin:1,rot:(f,t)=>[0,t.ang,0.12*env(f)],how:'←'},
  spinL:{n:'백사이드 360',tail:'백사이드',fam:'spin',t:0.55,p:110,pose:'spin',spin:-1,rot:(f,t)=>[0,-t.ang,0],how:'→'},
  flip:{n:'백플립',fam:'flip',t:0.78,p:180,pose:'flip',rot:f=>[ss(f)*PI2,0,0],how:'↑'},
  fflip:{n:'프론트플립',fam:'flip',t:0.78,p:180,pose:'tuck',rot:f=>[-ss(f)*PI2,0,0],how:'↗'},
  rodeo:{n:'로데오 플립',fam:'flip',t:0.85,p:240,pose:'grab',rot:f=>{const e=ss(f);return [e*PI2,e*PI2,0.5*env(f)];},how:'↖'},
  oop:{n:'알리웁',fam:'spec',t:0.6,p:130,pose:'tall',rot:f=>[0.35*env(f),-ss(f)*PI2,0.45*env(f)],how:'↙'},
  superman:{n:'슈퍼맨',fam:'spec',t:0.72,p:200,pose:'super',super:1,safe:1,rot:f=>[-0.25*env(f),0.35*env(f),0],how:'제자리 꾹'},
  shove:{n:'쇼빗',fam:'spec',t:0.5,p:110,pose:'hop',board:1,rot:()=>[0,0,0],how:'톡'},
  grab:{n:'인디 그랩',fam:'grab',t:0.5,p:80,pose:'grab',safe:1,rot:f=>[0.1*env(f),0,0.25*env(f)],how:'↓'},
  mute:{n:'뮤트 그랩',fam:'grab',t:0.5,p:85,pose:'mute',safe:1,rot:f=>[-0.25*env(f),0.3*env(f),0.15*env(f)],how:''},
  method:{n:'메소드 그랩',fam:'grab',t:0.58,p:110,pose:'method',safe:1,rot:f=>[0.15*env(f),-0.4*env(f),-0.95*env(f)],how:'↘'},
  christ:{n:'백 아치 에어',fam:'grab',t:0.58,p:110,pose:'spread',safe:1,rot:f=>[0.3*env(f),0,-0.2*env(f)],how:''},
};
// buttons and the tricks each cycles through
export const FAMILY={spin:['spin','spinL'],flip:['flip','fflip','rodeo'],spec:['superman','oop','shove'],grab:['grab','method','mute','christ']};
export const MOVES={
  snap:{n:'스냅',fam:'top',t:0.7,p:70,pose:'snap'},
  floater:{n:'플로터',fam:'top',t:1.3,p:90,pose:'float'},
  cutback:{n:'컷백',fam:'turn',t:1.1,p:75,pose:'carve'},
  roundhouse:{n:'라운드하우스 컷백',fam:'turn',t:1.3,p:100,pose:'carve'},
  layback:{n:'레이백',fam:'top',t:0.9,p:90,pose:'layback'},
  slide:{n:'360 슬라이드',fam:'turn',t:0.85,p:85,pose:'grab'},
  soul:{n:'소울 아치',fam:'style',t:1.0,p:60,pose:'soul'},
  carve:{n:'파워 카빙',fam:'turn',p:45},
  reentry:{n:'리엔트리',fam:'top',p:55},
  bottom:{n:'바텀 턴',fam:'basic',p:25},
  topturn:{n:'탑 턴',fam:'basic',p:25},
  tube:{n:'튜브 라이드',fam:'tube',p:0},
  deep:{n:'딥 튜브',fam:'tube',p:0},
  spit:{n:'스핏 탈출',fam:'tube',p:0},
  leap:{n:'클로즈아웃 돌파',fam:'top',p:90},
  escape:{n:'추격 탈출',fam:'style',p:80},
};
// named combos: consecutive families (or ids) in one chain
export const COMBOS=[
  {n:'서핑 교과서',seq:['turn','top'],p:60},
  {n:'카빙 투 에어',seq:['turn','spin'],p:70},
  {n:'스냅 투 플립',seq:['top','flip'],p:90},
  {n:'트위스터',seq:['spin','flip'],p:90},
  {n:'스타일리시',seq:['flip','grab'],p:80},
  {n:'서커스 쇼',seq:['spec','flip'],p:100},
  {n:'더블 롤',seq:['flip','flip'],p:110},
  {n:'튜브 탈출 쇼',seq:['tube','air'],p:160},
  {n:'컷백 투 튜브',seq:['turn','tube'],p:120},
  {n:'그랜드 라인',seq:['turn','top','air'],p:180},
  {n:'올스타',seq:['spin','flip','grab'],p:220},
  {n:'올라운더',seq:['grab','spin','spec'],p:200},
  {n:'페이스 마스터',seq:['turn','top','style'],p:140},
];
const AIRF=new Set(['spin','flip','spec','grab']);
export const isAirFam=f=>AIRF.has(f);
export function findCombo(fams){ let best=null;
  for(const c of COMBOS){ const L=c.seq.length; if(fams.length<L) continue; const tail=fams.slice(-L);
    if(c.seq.every((s,i)=>s===tail[i]||(s==='air'&&AIRF.has(tail[i])))&&(!best||c.p>best.p)) best=c; }
  return best; }
