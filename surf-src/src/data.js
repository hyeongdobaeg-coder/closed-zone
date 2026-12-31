import { migrateBoards } from './boards.js';
import { migrateM, recordRun, ensureM, bindData, EXCL, exclIndex } from './missions.js';
export const TITLE='빅웨이브 라이더';
export const STAT_NAMES=[['spd','속도'],['turn','회전력'],['trick','트릭'],['bal','균형']];
export const CHARS=[
 {id:'jun',name:'강준',role:'올라운드 라이더',color:'#22b8cf',desc:'어디서든 흔들림 없는 균형파. 첫 파도를 함께할 든든한 파트너.',st:{spd:7,turn:7,trick:6,bal:8},
  cos:[{n:'딥오션 웻슈트',style:0,c:['#0e8fa8','#1b2430','#e9f1f2'],price:0},{n:'블루 보드숏',style:2,c:['#1677c4','#0d3260','#8fe3f5'],price:850}]},
 {id:'seoyun',name:'에밀리',role:'카빙의 여왕',color:'#ff7a6b',desc:'캘리포니아 출신 카빙 장인. 칼로 베듯 날카로운 턴.',st:{spd:7,turn:9,trick:7,bal:7},need:['m1','m2'],
  cos:[{n:'코랄 웻슈트',style:0,c:['#e2604f','#23262e','#e2604f'],price:0},{n:'코랄 원피스 수영복',style:2,mode:4,c:['#ef6a5b','#b8433a','#fff1e0'],price:1700},
   {n:'마린 스트라이프 하이컷 원피스',style:2,mode:5,pat:1,c:['#1f4e9c','#f4f4f0','#e8505b'],price:2000},{n:'트로피컬 플라워 래시가드 세트',style:2,mode:7,pat:2,c:['#ff9f1c','#c2185b','#fff3d6'],price:2300},
   {n:'선셋 글로우 마이크로 비키니',style:2,mode:3,micro:1,c:['#ff4f7b','#c2255c','#ffd166'],prem:1,price:5200}]},
 {id:'harin',name:'클로이',role:'에어 스페셜리스트',color:'#2fd6b5',desc:'공중이 곧 무대인 아일랜드계 트릭 메이커.',st:{spd:8,turn:7,trick:10,bal:6},need:['m3','m4'],price:1050,
  cos:[{n:'민트 스프링슈트',style:1,c:['#6ccfb9','#1b2a4a','#f2d23c'],price:0},{n:'선셋 스포츠 스프링수트',style:1,c:['#f2a516','#d9532b','#fff3d6'],price:1900},
   {n:'민트 웨이브 원피스 수영복',style:2,mode:4,pat:3,c:['#17b8a3','#0b5d63','#ffffff'],price:2200},{n:'에메랄드 도트 레트로 원피스',style:2,mode:6,pat:4,c:['#0f7a4f','#f5f0dc','#f7d046'],price:2500},
   {n:'골드 리프 마이크로 비키니',style:2,mode:3,micro:1,c:['#12a37a','#0b6b50','#ffd45e'],prem:1,price:5900}]},
 {id:'roa',name:'소피아',role:'빅웨이브 챔피언',color:'#9b83ff',desc:'지중해에서 온 전설의 챔피언. 모든 능력이 최상급.',st:{spd:10,turn:9,trick:9,bal:9},need:['m5','m6'],price:2100,
  cos:[{n:'바이올렛 스프링슈트',style:1,c:['#5e3bb8','#1c1a24','#8a6be0'],price:0},{n:'바이올렛 원피스 수영복',style:2,mode:4,c:['#6a4be0','#2b1d7a','#f0c35a'],price:2100},
   {n:'로쏘 골드 컷아웃 모노키니',style:2,mode:9,c:['#c8102e','#7d0a1c','#f0c35a'],price:2400},{n:'미드나잇 플로럴 하이컷 원피스',style:2,mode:5,pat:2,c:['#1e2244','#c77dff','#f0c35a'],price:2700},
   {n:'미드나잇 골드 마이크로 비키니',style:2,mode:3,micro:1,c:['#1b1b24','#3a3347','#f0c35a'],prem:1,price:6300}]},
 {id:'camila',name:'카밀라',role:'리듬 카버',color:'#ffc21a',desc:'리우 해변에서 자란 리듬 천재. 회전과 균형이 뛰어나요.',st:{spd:9,turn:10,trick:9,bal:9},need:['m9','m10'],price:3400,
  cos:[{n:'삼바 스프링슈트',style:1,c:['#f2c312','#17733a','#f2c312'],price:0},{n:'이파네마 하이컷 원피스',style:2,mode:5,c:['#f5c518','#1f8a46','#ffffff'],price:2300},
   {n:'하이비스커스 레트로 원피스',style:2,mode:6,pat:2,c:['#ff5a5f','#ffd23f','#2a9d8f'],price:2800},
   {n:'리우 골드 마이크로 비키니',style:2,mode:3,micro:1,c:['#1fb35a','#14803f','#ffd23f'],prem:1,price:6900}]},
 {id:'ingrid',name:'잉그리드',role:'아이스 스프린터',color:'#8fd3ff',desc:'차가운 북해를 가르는 노르웨이의 스피드 스타.',st:{spd:10,turn:9,trick:9,bal:10},need:['m11','m12'],price:5000,
  cos:[{n:'피오르 웻슈트',style:0,c:['#a9d6f5','#3c4350','#f4f8ff'],price:0},{n:'글레이셔 스포츠 스프링수트',style:1,c:['#7cc8f2','#2d6fa8','#ffffff'],price:2500},
   {n:'노르딕 스트라이프 래시가드 세트',style:2,mode:7,pat:1,c:['#e23d4f','#ffffff','#1d3557'],price:2900},
   {n:'오로라 마이크로 비키니',style:2,mode:3,micro:1,c:['#2f8fe0','#1d5fae','#f4f8ff'],prem:1,price:7600}]},
 {id:'yuna',name:'유나',role:'K-웨이브 에이스',color:'#4f8dff',desc:'부산 송정에서 자란 한국의 에이스. 거침없는 속도와 화려한 트릭.',st:{spd:10,turn:9,trick:10,bal:10},need:['m13','m14'],price:7400,
  cos:[{n:'네이비 웻슈트',style:0,c:['#eef1f6','#1c2a4f','#d6283a'],price:0},{n:'송정 스포츠 스프링수트',style:1,c:['#1f3f8c','#d6283a','#ffffff'],price:2700},
   {n:'마린 화이트 원피스 수영복',style:2,mode:4,pat:1,c:['#f4f4f0','#1f3f8c','#d6283a'],price:3200},
   {n:'사파이어 블루 마이크로 비키니',style:2,mode:3,micro:1,c:['#2552d9','#132f80','#ffffff'],prem:1,price:8400}]},
 {id:'mio',name:'미오',role:'사쿠라 플로우',color:'#ff9fb8',desc:'일본 쇼난 해변의 스타. 꽃잎처럼 부드럽게 흐르는 카빙.',st:{spd:9,turn:10,trick:10,bal:10},need:['m15','m16'],price:7800,
  cos:[{n:'사쿠라 스프링슈트',style:1,c:['#f4a6b8','#3a3c45','#ffffff'],price:0},{n:'쇼난 피치 원피스 수영복',style:2,mode:4,c:['#ff9e80','#e0605a','#ffffff'],price:2700},
   {n:'벚꽃 레트로 원피스',style:2,mode:6,pat:2,c:['#fff0f4','#f08aa8','#ffd1dc'],price:3200},
   {n:'사쿠라 핑크 마이크로 비키니',style:2,mode:3,micro:1,c:['#ff8fab','#d9567a','#ffffff'],prem:1,price:8400}]},
 {id:'victoria',name:'빅토리아',role:'월드 투어 레전드',color:'#ff4fa8',desc:'모든 바다를 정복한 월드 투어의 전설.',st:{spd:10,turn:10,trick:10,bal:10},need:['m17','m18'],price:8600,
  cos:[{n:'마젠타 웻슈트',style:0,c:['#e0198a','#17161c','#e0198a'],price:0},{n:'본다이 도트 원피스 수영복',style:2,mode:4,pat:4,c:['#e0198a','#ffe0f0','#1b1b24'],price:2700},
   {n:'루비 웨이브 하이컷 원피스',style:2,mode:5,pat:3,c:['#b3001b','#ff5d73','#ffd166'],price:3200},
   {n:'레전드 마젠타 마이크로 비키니',style:2,mode:3,micro:1,c:['#ff1f8f','#a3005a','#ffd700'],prem:1,price:8400}]},
];
export const MISSIONS=[
 {id:'m1',s:'3,000점',t:'한 판에 3,000점',k:'score',goal:3000,reward:150},
 {id:'m2',s:'트릭 3회',t:'에어 트릭 3회 성공 (한 판)',k:'tricks',goal:3,reward:150},
 {id:'m3',s:'60초 라이딩',t:'한 판에 60초 라이딩',k:'time',goal:60,reward:250},
 {id:'m4',s:'콤보 x4',t:'콤보 x4 달성',k:'combo',goal:4,reward:250},
 {id:'m5',s:'15,000점',t:'한 판에 15,000점',k:'score',goal:15000,reward:400},
 {id:'m6',s:'누적 트릭 30',t:'에어 트릭 누적 30회 성공',k:'totalTricks',goal:30,reward:400},
 {id:'m7',t:'코인 누적 400개 모으기',k:'totalCoins',goal:400,reward:250},
 {id:'m8',t:'콤보 x6 달성',k:'combo',goal:6,reward:300},
 {id:'m9',s:'20,000점',t:'한 판에 20,000점',k:'score',goal:20000,reward:400},
 {id:'m10',s:'튜브 6초',t:'튜브 라이드 6초 버티기',k:'tube',goal:6,reward:400},
 {id:'m11',s:'25,000점',t:'한 판에 25,000점',k:'score',goal:25000,reward:500},
 {id:'m12',s:'트릭 15회',t:'에어 트릭 15회 성공 (한 판)',k:'tricks',goal:15,reward:500},
 {id:'m13',s:'30,000점',t:'한 판에 30,000점',k:'score',goal:30000,reward:650},
 {id:'m14',s:'누적 트릭 150',t:'에어 트릭 누적 150회 성공',k:'totalTricks',goal:150,reward:650},
 {id:'m15',s:'콤보 x10',t:'콤보 x10 달성',k:'combo',goal:10,reward:650},
 {id:'m16',s:'35,000점',t:'한 판에 35,000점',k:'score',goal:35000,reward:650},
 {id:'m17',s:'튜브 8초',t:'튜브 라이드 8초 버티기',k:'tube',goal:8,reward:650},
 {id:'m18',s:'누적 트릭 200',t:'에어 트릭 누적 200회 성공',k:'totalTricks',goal:200,reward:650},
];
// v4.4 exclusive outfit colours, earned through missions (never sold)
for(const x of EXCL){ const c=CHARS.find(c=>c.id===x.rider); if(!c.cos.some(o=>o.excl===x.excl)) c.cos.push({n:x.n,style:x.style,mode:x.mode,micro:x.micro,c:x.c,price:0,excl:x.excl}); }
// v5.3: micro bikinis are premium mission rewards (never sold); each woman's shop micro maps to her premium mission
export const PREM={};
for(const c of CHARS){ const i=c.cos.findIndex(o=>o.micro&&!o.excl); if(i>0){ c.cos[i].prem=1; PREM[c.id]={i,m:'pm_'+c.id}; } }
bindData(CHARS,MISSIONS);
const KEY='bigwave_save_v1';
const fresh=()=>({coins:0,best:{},unlocked:['jun'],done:[],prog:{},owned:{},wear:{},sel:'jun',q:'auto',vol:0.8,music:true,closeup:true,beat:true,tut:0,spot:'waikiki',spots:['waikiki'],spotBest:{},boards:['basic'],board:'basic',v:4});
export function migrate(o){
  const s=Object.assign(fresh(),o||{});
  if(!o||o.v!==4){ // older saves: scores reached before count toward the new score missions
    const best=Math.max(0,...Object.values(s.best||{}).map(Number).filter(isFinite));
    for(const m of MISSIONS) if(m.k==='score') s.prog={...s.prog,[m.id]:Math.max(s.prog?.[m.id]||0,Math.min(m.goal,best))};
    s.v=4; }
  for(const k of ['best','prog','owned','wear','spotBest']) if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k])) s[k]={};
  for(const k of ['unlocked','done','spots']) if(!Array.isArray(s[k])) s[k]=fresh()[k];
  // v4.1: earlier records count toward the missions added later; rewards are paid on the next run
  for(const m of MISSIONS.slice(14)) if(s.prog[m.id]==null){
    const prev=Math.max(0,...MISSIONS.slice(0,14).filter(o=>o.k===m.k).map(o=>+s.prog[o.id]||0));
    if(prev>0) s.prog[m.id]=prev; }
  s.unlocked=s.unlocked.filter(id=>CHARS.some(c=>c.id===id)); if(!s.unlocked.includes('jun')) s.unlocked.unshift('jun');
  // keep the roster in order; fill legacy gaps among the first six riders.
  // v5.8: Victoria is now last. Preserve ownership after Ingrid exactly, without revoking or granting late riders.
  const head=CHARS.slice(0,6);
  const last=Math.max(...s.unlocked.map(id=>{const i=CHARS.findIndex(c=>c.id===id);return Math.min(i,head.length-1);}));
  const ownedRiders=new Set([...head.slice(0,last+1).map(c=>c.id),...s.unlocked]);
  s.unlocked=CHARS.filter(c=>ownedRiders.has(c.id)).map(c=>c.id);
  if(!s.unlocked.includes(s.sel)) s.sel='jun';
  if(!s.spots.includes('waikiki')) s.spots.unshift('waikiki');
  s.coins=Math.max(0,Math.floor(+s.coins||0));
  migrateM(s,o); // v4.4: mission rewards, dailies, streaks; new spots on the ladder
  // v5.3: outfit indices are unchanged, so owned bikinis become the replacement swimsuits in the same slot and bought micro bikinis stay owned
  for(const c of CHARS){ const q=PREM[c.id]; if(q&&s.done.includes(q.m)){ const o=Array.isArray(s.owned[c.id])?s.owned[c.id]:(s.owned[c.id]=[]); if(!o.includes(q.i)) o.push(q.i); } }
  migrateBoards(s); // v5.7: add the free default board; keep all previously owned items
  for(const c of CHARS){ if(s.owned[c.id]) s.owned[c.id]=(Array.isArray(s.owned[c.id])?s.owned[c.id]:[]).filter(i=>c.cos[i]); if(s.wear[c.id]&&!(s.owned[c.id]||[]).includes(s.wear[c.id])) s.wear[c.id]=0; }
  return s; }
export function loadSave(){ try{const r=localStorage.getItem(KEY); return migrate(r?JSON.parse(r):null);}catch(e){return migrate(null);} }
export function store(s){ try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){} }
export const readyToHire=(s,i)=>i>0&&!s.unlocked.includes(CHARS[i].id)&&s.unlocked.includes(CHARS[i-1].id)&&CHARS[i].need.every(n=>s.done.includes(n));
export function applyRun(s,id,r,spots=[],spot){
  r.scoreCoins=Math.min(45,Math.floor(r.score/500)); r.trickCoins=Math.min(32,(r.tricks||0)*2+Math.floor((r.moves||0)/2)); r.finishCoins=Math.min(15,Math.floor((r.time||0)/8));
  r.spotCoins=Math.round((r.coins+r.scoreCoins+r.trickCoins+r.finishCoins)*((spot?spot.coin:1)-1));
  r.bonus=r.scoreCoins+r.trickCoins+r.finishCoins+r.spotCoins;
  s.spotBest=s.spotBest||{}; s.spots=s.spots||['waikiki'];
  s.best[id]=Math.max(s.best[id]||0,r.score);
  const newSpots=[];
  if(spot){ s.spotBest[spot.id]=Math.max(s.spotBest[spot.id]||0,r.score); const nx=spots[spots.indexOf(spot)+1];
    if(nx&&!s.spots.includes(nx.id)&&r.score>=nx.need){ s.spots.push(nx.id); newSpots.push(nx); s.coins+=nx.prize||0; } }
  r.spotPrize=newSpots.reduce((a,x)=>a+(x.prize||0),0);
  for(const m of MISSIONS){ let v=r[m.k]||0;
    if(m.k==='totalTricks') v=(s.prog[m.id]||0)+(r.tricks||0); else if(m.k==='totalCoins') v=(s.prog[m.id]||0)+r.coins+r.bonus; else v=Math.max(s.prog[m.id]||0,Math.floor(v));
    s.prog[m.id]=v; }
  // v4.4: mission rewards are no longer paid automatically; completed missions wait for the claim button
  for(const m of MISSIONS) if(!s.done.includes(m.id)&&s.prog[m.id]>=m.goal) s.done.push(m.id);
  const mr=recordRun(s,id,r,spot); const newly=mr.newly; r.dailyNew=mr.dailyNew; r.missionCoins=0;
  const unlocked=[], ready=[]; for(const c of CHARS){ if(s.unlocked.includes(c.id)) continue; if(c.need.every(n=>s.done.includes(n))){ if(c.price){ready.push(c);break;} s.unlocked.push(c.id);unlocked.push(c);} else break; }
  ensureM(s).life.totalCoins=(s.m.life.totalCoins||0)+r.coins+r.bonus;
  r.earned=r.coins+r.bonus+r.missionCoins+r.spotPrize; s.coins+=r.coins+r.bonus; store(s); return {newly,unlocked,ready,newSpots};
}
// unowned shop items of unlocked riders, cheapest first
export function shopLeft(s){ const out=[]; for(const c of CHARS) if(s.unlocked.includes(c.id)) c.cos.forEach((o,i)=>{ if(i&&!o.excl&&!o.prem&&!(s.owned[c.id]||[]).includes(i)) out.push({c,o,i}); }); return out.sort((a,b)=>a.o.price-b.o.price); }
