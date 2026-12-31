// v4.4 missions: many more missions, claim-based rewards, daily missions, streaks, titles and exclusive outfit colours.
import { SPOTS } from './spots.js';
let CHARS=[],MISSIONS=[],WOMEN=[];

// metric kinds. run = best/total within one run, life = lifetime totals, spot = best score at a spot, rider = runs/score with a rider
export const KIND_UNIT={score:'점',time:'초',tricks:'회',moves:'회',combo:'',tube:'초',tubes:'회',spits:'회',totalSpits:'회',big:'회',near:'회',over:'회',picks:'개',pearls:'개',totalPearls:'개',clean:'초',coins:'개',dist:'m',sweet:'초',barrel:'회',
  waves:'개',perfects:'회',sets:'회',totalWaves:'개',totalPerfects:'회',totalSets:'회',landP:'회',landS:'연속',landC:'회',rhyP:'회',rhyF:'회',rhyC:'체인',namedC:'회',namedK:'종',
  runs:'판',riders:'명',spots:'곳',outfits:'벌',boards:'개',claimed:'개',spotScore:'점',riderRuns:'판',riderScore:'점'};
const LIFE={runs:'runs',totalTricks:'tricks',totalCoins:'coins',totalMoves:'moves',totalBig:'big',totalNear:'near',totalOver:'over',totalPicks:'picks',totalTubes:'tubes',totalTime:'time',totalDist:'dist',totalBarrel:'barrel',totalSpits:'spits',totalPearls:'pearls',totalWaves:'waves',totalPerfects:'perfects',totalSets:'sets'};
const WS_KEYS=['waves','perfects','sets'];

// existing 18 missions (ids kept: rider hiring depends on them). v4.4 rewards are about 1.6x the v4.3 values.
const OLD_REWARD={m1:250,m2:250,m3:400,m4:400,m5:600,m6:600,m7:400,m8:500,m9:650,m10:650,m11:850,m12:850,m13:1000,m14:1000,m15:1000,m16:1000,m17:1000,m18:1000};
const OLD_CAT={};

const M=(id,cat,t,k,goal,reward,o={})=>({id,cat,t,k,goal,reward,...o});
export const CATS=[['daily','📅 일일'],['rider','🏄 영입'],['run','🎯 도전'],['spot','🌊 장소'],['crew','👯 라이더'],['collect','👗 수집'],['life','📈 누적'],['prem','👑 프리미엄']];

const RUN=[
  M('r_score1','run','한 판에 8,000점','score',8000,400),
  M('r_score2','run','한 판에 40,000점','score',40000,1350,{prev:'r_score1'}),
  M('r_score3','run','한 판에 60,000점','score',60000,2300,{prev:'r_score2',title:'점수 사냥꾼'}),
  M('r_time1','run','한 판에 90초 라이딩','time',90,450),
  M('r_time2','run','한 판에 150초 라이딩','time',150,1000,{prev:'r_time1'}),
  M('r_time3','run','한 판에 240초 라이딩','time',240,2000,{prev:'r_time2',title:'지치지 않는 라이더'}),
  M('r_dist1','run','한 판에 1,500m 달리기','dist',1500,400),
  M('r_dist2','run','한 판에 3,500m 달리기','dist',3500,1100,{prev:'r_dist1'}),
  M('r_trick1','run','에어 트릭 8회 성공 (한 판)','tricks',8,450),
  M('r_trick2','run','에어 트릭 25회 성공 (한 판)','tricks',25,1300,{prev:'r_trick1',title:'에어 마스터'}),
  M('r_move1','run','파도 기술 15회 (한 판)','moves',15,400),
  M('r_move2','run','파도 기술 35회 (한 판)','moves',35,1100,{prev:'r_move1'}),
  M('r_combo1','run','콤보 x8 달성','combo',8,650),
  M('r_combo2','run','최대 콤보 x10 달성','combo',10,1500,{prev:'r_combo1',title:'콤보 장인'}),
  M('r_tube1','run','튜브 라이드 4초 버티기','tube',4,500),
  M('r_tube2','run','튜브 라이드 10초 버티기','tube',10,1450,{prev:'r_tube1',title:'튜브 헌터'}),
  M('r_tubes1','run','한 판에 튜브 3회 통과','tubes',3,650),
  M('r_barrel1','run','한 판에 딥 튜브(5초 이상) 2회','barrel',2,1200,{prev:'r_tubes1'}),
  M('r_big1','run','빅 에어 2회 (한 판)','big',2,550),
  M('r_big2','run','빅 에어 6회 (한 판)','big',6,1450,{prev:'r_big1',title:'빅 에어 킹'}),
  M('r_near1','run','장애물 아슬아슬 회피 3회 (한 판)','near',3,450),
  M('r_near2','run','장애물 아슬아슬 회피 8회 (한 판)','near',8,1200,{prev:'r_near1'}),
  M('r_over1','run','점프로 장애물 넘기 2회 (한 판)','over',2,500),
  M('r_over2','run','점프로 장애물 넘기 6회 (한 판)','over',6,1250,{prev:'r_over1',title:'허들 점퍼'}),
  M('r_pick1','run','⚡ 에너지 아이템 3개 (한 판)','picks',3,400),
  M('r_pick2','run','⚡ 에너지 아이템 7개 (한 판)','picks',7,1050,{prev:'r_pick1'}),
  M('r_clean1','run','부딪히지 않고 60초 라이딩','clean',60,550),
  M('r_clean2','run','부딪히지 않고 120초 라이딩','clean',120,1350,{prev:'r_clean1',title:'무결점 라이더'}),
  M('r_coin1','run','한 판에 코인 50개 모으기','coins',50,450),
  M('r_sweet1','run','파워존에서 20초 달리기 (한 판)','sweet',20,550),
  // v4.5 tube play
  M('r_spit1','run','스핏 탈출 2회 (한 판)','spits',2,750),
  M('r_spit2','run','스핏 탈출 5회 (한 판)','spits',5,1700,{prev:'r_spit1',title:'스핏 마스터'}),
  M('r_pearl1','run','튜브 진주 6개 모으기 (한 판)','pearls',6,700),
  M('r_pearl2','run','튜브 진주 15개 모으기 (한 판)','pearls',15,1650,{prev:'r_pearl1'}),
  M('r_drag1','run','손 짚기 튜브 3초 (한 판)','drag',3,800),
  M('r_pocket1','run','튜브 포켓 스위트 스팟 8초 (한 판)','pocket',8,900,{title:'포켓 라이더'}),
  // v4.7 wave sets
  M('r_wave1','run','한 판에 파도 3개 타기','waves',3,650),
  M('r_wave2','run','한 판에 파도 5개 타기','waves',5,1450,{prev:'r_wave1',title:'웨이브 체이서'}),
  M('r_perf1','run','퍼펙트 테이크오프 2회 (한 판)','perfects',2,750),
  M('r_set1','run','세트 웨이브 타기','sets',1,650),
  // v4.9 landing missions (new ids; progress lives in life.best_* so older saves simply start at 0)
  M('r_land1','run','퍼펙트 착지 3회 (한 판)','landP',3,600),
  M('r_land2','run','퍼펙트 착지 10회 (한 판)','landP',10,1450,{prev:'r_land1'}),
  M('r_landS1','run','퍼펙트 착지 3연속 (한 판)','landS',3,950),
  M('r_landS2','run','퍼펙트 착지 5연속 (한 판)','landS',5,1900,{prev:'r_landS1',title:'착지의 달인'}),
  M('r_landC1','run','3연속 트릭 이상 후 퍼펙트 착지','landC',1,1200,{title:'완벽한 마무리'}),
  // v5.0 rhythm missions (new ids; progress lives in life.best_* so older saves simply start at 0)
  M('r_rhy1','run','리듬 노트 PERFECT 10회 (한 판)','rhyP',10,650),
  M('r_rhy2','run','리듬 노트 PERFECT 30회 (한 판)','rhyP',30,1600,{prev:'r_rhy1'}),
  M('r_rhyF1','run','한 번의 점프에서 리듬 노트 전부 성공 (풀체인)','rhyF',1,800),
  M('r_rhyF2','run','리듬 풀체인 5회 (한 판)','rhyF',5,1850,{prev:'r_rhyF1',title:'리듬 라이더'}),
  M('r_rhyC1','run','리듬 체인 4연속 (한 판)','rhyC',4,900),
  // v5.1 named air combo missions (new ids; older saves start at 0)
  M('r_nc1','run','이름 있는 공중 콤보 1회 성공 (토네이도·사이클론 등)','namedC',1,900),
  M('r_nc2','run','이름 있는 공중 콤보 6회 성공 (한 판)','namedC',6,2100,{prev:'r_nc1',title:'콤보 마스터'}),
  M('r_nc3','run','서로 다른 이름 콤보 3종 성공 (한 판)','namedK',3,1600),
];

// per spot: score goal and reward rise with the spot's place on the ladder
const SPOT_GOAL=[6000,8000,10000,11000,12000,14000,16000,18000,20000,23000,26000,30000,36000];
const SPOT_RW=[500,650,750,800,900,1000,1150,1300,1450,1700,2000,2400,3200];
const SPOTM=[];
SPOTS.forEach((sp,i)=>{
  SPOTM.push(M('sp_'+sp.id+'_1','spot',sp.n+'에서 한 판에 '+SPOT_GOAL[i].toLocaleString('ko-KR')+'점','spotScore',SPOT_GOAL[i],SPOT_RW[i],{spot:sp.id}));
  const t2=Math.round((45+i*7)/5)*5;
  SPOTM.push(M('sp_'+sp.id+'_2','spot',sp.n+'에서 '+t2+'초 라이딩','spotTime',t2,Math.round(SPOT_RW[i]*0.8/50)*50,{spot:sp.id,prev:'sp_'+sp.id+'_1'}));
});
SPOTM.push(M('sp_all','spot','모든 장소에서 한 판 이상 타기','spotsRidden',SPOTS.length,3200,{title:'월드 투어'}));

// exclusive outfit colours (cosmetic, earned only through missions)
export const EXCL=[
  {rider:'seoyun',n:'오로라 코랄 마이크로 비키니',style:2,mode:3,micro:1,c:['#ff7ab8','#7a5cff','#9fffe0'],excl:'x_seoyun'},
  {rider:'harin',n:'네온 민트 마이크로 비키니',style:2,mode:3,micro:1,c:['#39ffb0','#0b8f7a','#eaff6b'],excl:'x_harin'},
  {rider:'roa',n:'갤럭시 바이올렛 마이크로 비키니',style:2,mode:3,micro:1,c:['#3b2a8c','#b06bff','#7ff3ff'],excl:'x_roa'},
  {rider:'yuna',n:'송정 선셋 마이크로 비키니',style:2,mode:3,micro:1,c:['#ff8a3d','#d6283a','#ffe0a3'],excl:'x_yuna'},
  {rider:'mio',n:'쇼난 문라이트 마이크로 비키니',style:2,mode:3,micro:1,c:['#2a3f8f','#8fb8ff','#ffffff'],excl:'x_mio'},
  {rider:'victoria',n:'레전드 골드 마이크로 비키니',style:2,mode:3,micro:1,c:['#f5c518','#b8860b','#ffffff'],excl:'x_victoria'},
];
export const exclIndex=(x)=>{ const c=CHARS.find(c=>c.id===x.rider); return c.cos.findIndex(o=>o.excl===x.excl); };

const COLLECT=[
  M('co_rider3','collect','라이더 3명 영입','riders',3,650),
  M('co_rider6','collect','라이더 6명 영입','riders',6,1450,{prev:'co_rider3'}),
  M('co_rider9','collect','라이더 9명 모두 영입','riders',9,3200,{prev:'co_rider6',title:'팀 캡틴'}),
  M('co_board1','collect','새 서핑보드 1개 구입하기','boards',1,800),
  M('co_board2','collect','새 서핑보드 3개 모으기','boards',3,2000,{prev:'co_board1',title:'보드 컬렉터'}),
  M('co_out1','collect','의상 3벌 모으기','outfits',3,650),
  M('co_out2','collect','의상 10벌 모으기','outfits',10,1700,{prev:'co_out1'}),
  M('co_out3','collect','의상 20벌 모으기','outfits',20,3400,{prev:'co_out2',outfit:'x_roa'}),
  M('co_spot4','collect','장소 4곳 해금','spots',4,750),
  M('co_spot8','collect','장소 8곳 해금','spots',8,1700,{prev:'co_spot4'}),
  M('co_spot13','collect','장소 13곳 모두 해금','spots',13,3800,{prev:'co_spot8',outfit:'x_victoria',title:'바다의 개척자'}),
  M('co_x1','collect','빅 에어 누적 20회로 에밀리 전용 컬러 해금','totalBig',20,850,{outfit:'x_seoyun'}),
  M('co_x2','collect','콤보 x10을 달성해 클로이 전용 컬러 해금','bestCombo',10,850,{outfit:'x_harin'}),
  M('co_x3','collect','부산 송정에서 12,000점으로 유나 전용 컬러 해금','spotScore',12000,1050,{spot:'songjeong',outfit:'x_yuna'}),
  M('co_x4','collect','쇼난에서 12,000점으로 미오 전용 컬러 해금','spotScore',12000,1050,{spot:'shonan',outfit:'x_mio'}),
];

const LIFE_M=[
  M('l_runs1','life','누적 10판 타기','runs',10,500),
  M('l_runs2','life','누적 50판 타기','runs',50,1700,{prev:'l_runs1'}),
  M('l_runs3','life','누적 150판 타기','runs',150,3800,{prev:'l_runs2',title:'파도의 주인'}),
  M('l_coin1','life','코인 누적 4,000개 모으기','totalCoins',4000,650),
  M('l_coin2','life','코인 누적 20,000개 모으기','totalCoins',20000,1900,{prev:'l_coin1'}),
  M('l_coin3','life','코인 누적 60,000개 모으기','totalCoins',60000,4200,{prev:'l_coin2',title:'황금 서퍼'}),
  M('l_trick1','life','에어 트릭 누적 400회','totalTricks',400,1250,{prev:'m18'}),
  M('l_time1','life','누적 30분 라이딩','totalTime',1800,1050),
  M('l_time2','life','누적 2시간 라이딩','totalTime',7200,3200,{prev:'l_time1'}),
  M('l_dist1','life','누적 20km 달리기','totalDist',20000,1250),
  M('l_big1','life','빅 에어 누적 60회','totalBig',60,1700,{prev:'co_x1'}),
  M('l_tube1','life','튜브 누적 50회 통과','totalTubes',50,1450),
  M('l_spit1','life','스핏 탈출 누적 20회','totalSpits',20,1900),
  M('l_pearl1','life','튜브 진주 누적 60개','totalPearls',60,1700),
  M('l_wave1','life','파도 누적 50개 타기','totalWaves',50,1700),
  M('l_perf1','life','퍼펙트 테이크오프 누적 20회','totalPerfects',20,1900,{title:'테이크오프 장인'}),
  M('l_near1','life','아슬아슬 회피 누적 80회','totalNear',80,1450),
  M('l_claim1','life','미션 보상 30개 받기','claimed',30,1250),
  M('l_claim2','life','미션 보상 70개 받기','claimed',70,3200,{prev:'l_claim1',title:'미션 헌터'}),
];

export const ALL=[];
export function bindData(c,m){ if(CHARS.length) return; CHARS=c; MISSIONS=m; WOMEN=CHARS.filter(x=>x.id!=='jun');
const CREW=[];
  WOMEN.forEach((c,i)=>{
    CREW.push(M('cr_'+c.id+'_1','crew',c.name+'(으)로 3판 타기','riderRuns',3,550+i*100,{rider:c.id}));
    CREW.push(M('cr_'+c.id+'_2','crew',c.name+'(으)로 한 판에 '+(12000+i*3000).toLocaleString('ko-KR')+'점','riderScore',12000+i*3000,900+i*150,{rider:c.id,prev:'cr_'+c.id+'_1'}));
  });
  CREW.push(M('cr_all','crew','모든 여성 라이더로 한 판 이상 타기','womenRidden',WOMEN.length,3400,{title:'드림 팀'}));
  const RIDER=MISSIONS.map(x=>({...x,cat:'rider',reward:OLD_REWARD[x.id]||Math.round(x.reward*1.6/10)*10}));
  // v5.3 premium missions: one hard mission per woman unlocks her micro bikini (mission reward only, never sold)
  const PREMM=[
    M('pm_seoyun','prem','[프리미엄] 에밀리로 한 판에 30,000점','riderScore',30000,1700,{rider:'seoyun',prem:'seoyun'}),
    M('pm_harin','prem','[프리미엄] 한 판에 이름 있는 공중 콤보 5회 성공','namedC',5,1700,{prem:'harin'}),
    M('pm_roa','prem','[프리미엄] 퍼펙트 착지 5연속 (한 판)','landS',5,1900,{prem:'roa'}),
    M('pm_camila','prem','[프리미엄] 파이프라인(★★★★)에서 한 판에 26,000점','spotScore',26000,1900,{spot:'pipeline',prem:'camila'}),
    M('pm_ingrid','prem','[프리미엄] 서로 다른 이름 콤보 4종 성공 (한 판)','namedK',4,1900,{prem:'ingrid'}),
    M('pm_yuna','prem','[프리미엄] 유나로 한 판에 40,000점','riderScore',40000,2100,{rider:'yuna',prem:'yuna'}),
    M('pm_mio','prem','[프리미엄] 티아후푸(★★★★★)에서 한 판에 32,000점','spotScore',32000,2100,{spot:'teahupoo',prem:'mio'}),
    M('pm_victoria','prem','[프리미엄] 나자레(★★★★★★)에서 한 판에 36,000점','spotScore',36000,2500,{spot:'nazare',prem:'victoria'}),
  ];
  ALL.push(...RIDER,...RUN,...SPOTM,...CREW,...COLLECT,...LIFE_M,...PREMM); }
export const byId=id=>ALL.find(m=>m.id===id)||DAILY_POOL.find(m=>m.id===id);

// daily pool: 3 per day, picked from the local date
export const DAILY_POOL=[
  M('d_score','daily','오늘 한 판에 10,000점','score',10000,650),
  M('d_score2','daily','오늘 한 판에 20,000점','score',20000,900),
  M('d_time','daily','오늘 한 판에 80초 라이딩','time',80,650),
  M('d_tricks','daily','오늘 에어 트릭 8회 (한 판)','tricks',8,650),
  M('d_moves','daily','오늘 파도 기술 15회 (한 판)','moves',15,600),
  M('d_combo','daily','오늘 콤보 x6 달성','combo',6,650),
  M('d_tube','daily','오늘 튜브 5초 버티기','tube',5,700),
  M('d_big','daily','오늘 빅 에어 3회 (한 판)','big',3,700),
  M('d_near','daily','오늘 아슬아슬 회피 4회 (한 판)','near',4,650),
  M('d_over','daily','오늘 점프로 장애물 넘기 2회','over',2,650),
  M('d_picks','daily','오늘 ⚡ 아이템 3개 (한 판)','picks',3,600),
  M('d_clean','daily','오늘 부딪히지 않고 50초','clean',50,650),
  M('d_coins','daily','오늘 한 판에 코인 40개','coins',40,600),
  M('d_dist','daily','오늘 한 판에 2,000m','dist',2000,650),
  M('d_runs','daily','오늘 3판 타기','dayRuns',3,650),
  M('d_spots','daily','오늘 서로 다른 장소 2곳에서 타기','daySpots',2,700),
];
export const DAILY_ALL_BONUS=1450;
export const STREAK_REWARD=[300,400,500,650,850,1050,2500]; // day 1..7 of the login streak, repeats weekly
export const CHEST_EVERY=10, CHEST_REWARD=1700; // bonus chest for every 10 mission rewards claimed

export const localDate=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dayNum=s=>{ const [y,m,d]=s.split('-').map(Number); return Math.round(Date.UTC(y,m-1,d)/864e5); };
function hash(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619);} return h>>>0; }
export function dailyFor(date){ // 3 distinct dailies, deterministic per local date
  const pool=DAILY_POOL.map(m=>m.id); let h=hash('bigwave'+date); const out=[];
  while(out.length<3){ h=(Math.imul(h,1103515245)+12345)>>>0; const i=h%pool.length; out.push(pool.splice(i,1)[0]); }
  return out; }

export function ensureM(s){
  const m=s.m&&typeof s.m==='object'?s.m:(s.m={});
  m.claimed=Array.isArray(m.claimed)?m.claimed:[];
  m.life=m.life&&typeof m.life==='object'?m.life:{};
  m.spotRuns=m.spotRuns&&typeof m.spotRuns==='object'?m.spotRuns:{};
  m.riderRuns=m.riderRuns&&typeof m.riderRuns==='object'?m.riderRuns:{};
  m.riderBest=m.riderBest&&typeof m.riderBest==='object'?m.riderBest:{};
  m.daily=m.daily&&typeof m.daily==='object'?m.daily:{};
  m.streak=m.streak&&typeof m.streak==='object'?m.streak:{n:0,last:'',claimed:''};
  m.titles=Array.isArray(m.titles)?m.titles:[];
  m.chests=+m.chests||0;
  if(typeof m.title!=='string') m.title='';
  // v4.7: wave-set counters start at zero on older saves
  for(const k of WS_KEYS){ const v=+m.life[k]; m.life[k]=isFinite(v)&&v>0?Math.floor(v):0; } m.wv=1;
  return m; }

// called on load: refresh the daily set when the local date changed, and advance the login streak
export function refreshDaily(s,today=localDate()){
  const m=ensureM(s); let changed=false;
  if(m.daily.date!==today){ m.daily={date:today,ids:dailyFor(today),prog:{},done:[],claimed:[],bonus:0,runs:0,spots:[]}; changed=true; }
  const d=m.daily, known=id=>DAILY_POOL.some(x=>x.id===id);
  if(!Array.isArray(d.ids)||d.ids.length!==3||!d.ids.every(known)) d.ids=dailyFor(today);
  d.done=Array.isArray(d.done)?d.done.filter(known):[]; d.claimed=Array.isArray(d.claimed)?d.claimed:[]; if(!d.prog||typeof d.prog!=='object') d.prog={};
  const st=m.streak;
  if(st.last!==today){ const gap=st.last?dayNum(today)-dayNum(st.last):99; st.n=gap===1?(st.n||0)+1:1; st.last=today; changed=true; }
  return changed; }

const oldProg=(s,k)=>Math.max(0,...MISSIONS.filter(o=>o.k===k).map(o=>+s.prog[o.id]||0));
export function migrateM(s,raw){
  const had=raw&&raw.m&&typeof raw.m==='object';
  const m=ensureM(s);
  if(!had){ // v4.3 or older: missions already paid their rewards automatically, so they count as claimed
    m.claimed=[...new Set([...m.claimed,...s.done])];
    m.life.totalTricks=Math.max(m.life.totalTricks||0,oldProg(s,'totalTricks'));
    m.life.totalCoins=Math.max(m.life.totalCoins||0,oldProg(s,'totalCoins'));
    m.life.runs=m.life.runs||0;
  }
  // spots inserted into the ladder: anyone who had unlocked a later spot keeps the path open
  const far=Math.max(...s.spots.map(id=>SPOTS.findIndex(x=>x.id===id)));
  if(far>0) for(let i=0;i<far;i++) if(!s.spots.includes(SPOTS[i].id)) s.spots.push(SPOTS[i].id);
  s.spots=SPOTS.filter(x=>s.spots.includes(x.id)).map(x=>x.id);
  refreshDaily(s);
  // missions finished under the old automatic payout are already paid
  return s; }

// value of a metric for the save (after the run has been folded in)
export function value(s,m){
  const L=s.m.life, k=m.k;
  if(k==='spotScore') return s.spotBest[m.spot]||0;
  if(k==='spotTime') return (s.m.spotRuns[m.spot]||{}).time||0;
  if(k==='spotsRidden') return SPOTS.filter(x=>s.m.spotRuns[x.id]).length;
  if(k==='riderRuns') return s.m.riderRuns[m.rider]||0;
  if(k==='riderScore') return s.m.riderBest[m.rider]||0;
  if(k==='womenRidden') return WOMEN.filter(c=>s.m.riderRuns[c.id]).length;
  if(k==='riders') return s.unlocked.length;
  if(k==='spots') return s.spots.length;
  if(k==='outfits') return CHARS.reduce((a,c)=>a+(s.owned[c.id]||[]).filter(i=>c.cos[i]&&!c.cos[i].excl).length,0);
  if(k==='boards') return Array.isArray(s.boards)?s.boards.filter(id=>id!=='basic').length:0;
  if(k==='claimed') return s.m.claimed.length;
  if(k==='bestCombo') return L.bestCombo||0;
  if(LIFE[k]) return L[LIFE[k]]||0;
  if(k in (s.prog||{}) || MISSIONS.some(o=>o.id===m.id)) return s.prog[m.id]||0;
  return L['best_'+k]||0; }

export const isDone=(s,m)=>s.done.includes(m.id);
export const isClaimed=(s,m)=>s.m.claimed.includes(m.id);
export const unlockedChain=(s,m)=>!m.prev||s.done.includes(m.prev);
const isOld=m=>MISSIONS.some(o=>o.id===m.id);
export function progress(s,m){ return Math.min(m.goal, isOld(m)?(s.prog[m.id]||0):value(s,m)); }

// fold a finished run into lifetime stats and mark newly completed missions (rewards are claimed by the player)
export function recordRun(s,id,r,spot){
  const m=ensureM(s); refreshDaily(s);
  const L=m.life; const add=(k,v)=>L[k]=(L[k]||0)+(v||0);
  L.runs=(L.runs||0)+1; add('tricks',r.tricks); add('moves',r.moves); add('big',r.big); add('near',r.near); add('over',r.over); add('picks',r.picks);
  add('tubes',r.tubes); add('time',r.time); add('dist',r.dist); add('barrel',r.barrel); add('spits',r.spits); add('pearls',r.pearls); for(const k of WS_KEYS){ add(k,r[k]); L['best_'+k]=Math.max(L['best_'+k]||0,Math.floor(r[k]||0)); }
  L.bestCombo=Math.max(L.bestCombo||0,r.combo||0);
  for(const k of ['score','time','tricks','moves','combo','tube','tubes','big','near','over','picks','clean','coins','dist','sweet','barrel','spits','pearls','drag','pocket',...['landP','landS','landC','rhyP','rhyF','rhyC','namedC','namedK']]) L['best_'+k]=Math.max(L['best_'+k]||0,Math.floor(r[k]||0));
  if(spot){ const sr=m.spotRuns[spot.id]||(m.spotRuns[spot.id]={time:0,runs:0}); sr.runs++; sr.time=Math.max(sr.time,r.time||0); }
  m.riderRuns[id]=(m.riderRuns[id]||0)+1; m.riderBest[id]=Math.max(m.riderBest[id]||0,r.score||0);
  // daily
  const d=m.daily; d.runs=(d.runs||0)+1; d.spots=d.spots||[]; if(spot&&!d.spots.includes(spot.id)) d.spots.push(spot.id);
  for(const did of d.ids){ const dm=DAILY_POOL.find(x=>x.id===did); if(!dm) continue; let v;
    if(dm.k==='dayRuns') v=d.runs; else if(dm.k==='daySpots') v=d.spots.length; else v=Math.floor(r[dm.k==='combo'?'combo':dm.k]||0);
    d.prog[did]=Math.max(d.prog[did]||0,v); if(d.prog[did]>=dm.goal&&!d.done.includes(did)) d.done.push(did); }
  const newly=[];
  for(const x of ALL){ if(s.done.includes(x.id)) continue; if(!unlockedChain(s,x)) continue;
    const v=isOld(x)?(s.prog[x.id]||0):value(s,x);
    if(v>=x.goal){ s.done.push(x.id); newly.push(x); } }
  // chains may unlock right after their previous step completes in the same run
  for(let again=true;again;){ again=false; for(const x of ALL){ if(s.done.includes(x.id)||!unlockedChain(s,x)) continue; const v=isOld(x)?(s.prog[x.id]||0):value(s,x); if(v>=x.goal){ s.done.push(x.id); newly.push(x); again=true; } } }
  const dailyNew=d.done.filter(x=>!(d.seen||[]).includes(x)); d.seen=[...d.done];
  return {newly,dailyNew:dailyNew.map(x=>DAILY_POOL.find(y=>y.id===x)).filter(Boolean)};
}

function grant(s,x){ const m=s.m; const got={coins:x.reward||0,title:null,outfit:null};
  s.coins+=got.coins;
  if(x.title&&!m.titles.includes(x.title)){ m.titles.push(x.title); got.title=x.title; if(!m.title) m.title=x.title; }
  if(x.prem){ const c=CHARS.find(c=>c.id===x.prem), i=c?c.cos.findIndex(o=>o.prem&&!o.excl):-1; if(i>0){ const o=s.owned[c.id]=s.owned[c.id]||[]; if(!o.includes(i)) o.push(i); got.outfit={n:c.cos[i].n,rider:c.id}; } }
  if(x.outfit){ const e=EXCL.find(y=>y.excl===x.outfit), c=e&&CHARS.find(c=>c.id===e.rider), i=c?exclIndex(e):-1; if(i>0){ const o=s.owned[c.id]=s.owned[c.id]||[]; if(!o.includes(i)) o.push(i); got.outfit=e; } }
  return got; }

// mark missions whose conditions are already met (collection, unlocks, migrated records) as complete, without paying
export function syncDone(s){ ensureM(s); const newly=[];
  for(let again=true;again;){ again=false; for(const x of ALL){ if(s.done.includes(x.id)||!unlockedChain(s,x)) continue;
    const v=isOld(x)?(s.prog[x.id]||0):value(s,x); if(v>=x.goal){ s.done.push(x.id); newly.push(x); again=true; } } }
  return newly; }
export function claim(s,id){
  const m=ensureM(s); refreshDaily(s);
  const dm=DAILY_POOL.find(x=>x.id===id);
  if(dm){ const d=m.daily; if(!d.ids.includes(id)||!d.done.includes(id)||d.claimed.includes(id)) return null; d.claimed.push(id); m.claimN=(m.claimN||0)+1; return {m:dm,...grant(s,dm)}; }
  const x=ALL.find(y=>y.id===id); if(!x||!s.done.includes(id)||m.claimed.includes(id)) return null;
  m.claimed.push(id); return {m:x,...grant(s,x)}; }
export function claimDailyBonus(s){ const m=ensureM(s); refreshDaily(s); const d=m.daily; if(d.bonus||d.claimed.length<3) return null; d.bonus=1; s.coins+=DAILY_ALL_BONUS; return {coins:DAILY_ALL_BONUS}; }
export function claimStreak(s){ const m=ensureM(s); refreshDaily(s); const st=m.streak; if(st.claimed===st.last) return null; st.claimed=st.last; const coins=STREAK_REWARD[((Math.max(1,st.n)-1)%7)]; s.coins+=coins; return {coins,day:st.n}; }
export const chestReady=s=>Math.floor(s.m.claimed.length/CHEST_EVERY)>s.m.chests;
export function claimChest(s){ if(!chestReady(s)) return null; s.m.chests++; s.coins+=CHEST_REWARD; return {coins:CHEST_REWARD}; }

export function claimable(s){
  const m=ensureM(s); let n=0;
  for(const x of ALL) if(s.done.includes(x.id)&&!m.claimed.includes(x.id)) n++;
  const d=m.daily; n+=d.done.filter(x=>!d.claimed.includes(x)).length; if(!d.bonus&&d.claimed.length>=3) n++;
  if(m.streak.claimed!==m.streak.last) n++; if(chestReady(s)) n++;
  return n; }

// live progress during a run, for the in-run completion toast
export function liveCheck(s,g,riderId,spot,seen){
  const out=[]; const r=runStats(g);
  for(const x of ALL){ if(s.done.includes(x.id)||seen.has(x.id)||!unlockedChain(s,x)) continue;
    let v=null; const k=x.k;
    if(MISSIONS.some(o=>o.id===x.id)){ if(k==='totalTricks'||k==='totalCoins') continue; v=Math.max(s.prog[x.id]||0, r[k]||0); }
    else if(['score','time','tricks','moves','combo','tube','tubes','big','near','over','picks','clean','coins','dist','sweet','barrel','spits','pearls','drag','pocket',...['landP','landS','landC','rhyP','rhyF','rhyC','namedC','namedK'],...WS_KEYS].includes(k)) v=Math.max(s.m.life['best_'+k]||0, r[k]||0);
    else if(k==='spotScore'&&spot&&x.spot===spot.id) v=Math.max(s.spotBest[spot.id]||0,r.score);
    else if(k==='spotTime'&&spot&&x.spot===spot.id) v=Math.max((s.m.spotRuns[spot.id]||{}).time||0,r.time);
    else if(k==='riderScore'&&x.rider===riderId) v=Math.max(s.m.riderBest[riderId]||0,r.score);
    else if(k==='bestCombo') v=Math.max(s.m.life.bestCombo||0,r.combo);
    if(v!=null&&v>=x.goal){ seen.add(x.id); out.push(x); } }
  const d=s.m.daily;
  for(const did of d.ids||[]){ const dm=DAILY_POOL.find(y=>y.id===did); if(!dm||d.done.includes(did)||seen.has(did)||dm.k.startsWith('day')) continue;
    if(Math.max(d.prog[did]||0, r[dm.k]||0)>=dm.goal){ seen.add(did); out.push(dm); } }
  return out; }
export function runStats(g){ return {score:Math.floor(g.score),tricks:g.tricks,moves:g.moves,time:Math.floor(g.time),combo:g.maxCombo,coins:g.coins,tube:Math.floor(g.tubeBest),
  tubes:g.tubes||0,barrel:g.barrel||0,big:g.bigAirs||0,near:g.nears||0,over:g.overs||0,picks:g.picks||0,clean:Math.floor(g.cleanBest||0),dist:Math.floor(Math.max(0,g.d-g.d0)),sweet:Math.floor(g.sweetT||0),spits:g.spits||0,pearls:g.pearls||0,drag:Math.floor(g.dragBest||0),pocket:Math.floor(g.pocketSweetT||0),waves:g.waves||0,perfects:g.perfects||0,sets:g.sets||0,landP:g.landPerfect||0,landS:g.landStreakBest||0,landC:g.landCombo3||0,rhyP:g.rhyPerfect||0,rhyF:g.rhyFull||0,rhyC:g.rhyBestChain||0,namedC:g.namedCombo||0,namedK:g.namedKinds?g.namedKinds.size:0}; }
