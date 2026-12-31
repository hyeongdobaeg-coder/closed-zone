import { setProfile } from './ocean.js';
import { SPOTS } from './spots.js';
// H height, W width, C concavity, len [min,max] in meters, mult score factor, air hang-time factor,
// vb/vm speed offsets, peel whitewater speed above base speed, tint water colour
// v4: shape ramp over the section [h0,h1], osc [amp,period], gust periodic speed/peel pulses, chop, sway, lip, zone [gap,len], pulses tube windows
export const KINDS={
  warm:{n:'워밍업 웨이브',tip:'펌핑으로 속도를 모으세요',H:8.5,W:13,C:0.45,len:[300,300],mult:1,air:1,vb:0,vm:0,peel:-5,obs:0.6,tint:[1,1,1]},
  small:{n:'잔잔한 파도',tip:'작고 완만해요 · 코인이 많아요',H:5.8,W:11,C:0.15,len:[260,320],mult:0.9,air:0.95,vb:-0.5,vm:-1.5,peel:-6,obs:0.7,coins:1.5,tint:[1.1,1.25,0.95]},
  mid:{n:'클린 웨이브',tip:'길게 펼쳐진 깔끔한 벽',H:9,W:13,C:0.45,len:[260,340],mult:1,air:1,vb:0,vm:0,peel:-3,obs:1,tint:[1,1,1]},
  steep:{n:'웨지 웨이브',tip:'가파른 벽 · 에어가 높아져요',H:9.5,W:11,C:0.85,len:[240,300],mult:1.15,air:1.2,vb:0.5,vm:1,peel:-1,obs:0.8,tint:[0.9,1.1,1.1]},
  big:{n:'빅 웨이브',tip:'빠르고 큰 파도 · 점수 x1.3',H:13.5,W:17.5,C:0.5,len:[320,380],mult:1.3,air:1.2,vb:2,vm:4,peel:0,obs:0.9,tint:[0.8,0.85,1.15]},
  tube:{n:'튜브 구간',tip:'파도 아래쪽 절반에서 버티세요!',H:11,W:15,C:0.8,len:[230,270],mult:1.2,air:1,vb:1,vm:1,peel:0,obs:0,tube:1,tint:[0.85,1.25,0.95]},
  rush:{n:'추격 구간',tip:'흰 물살이 쫓아와요! 펌핑!',H:9,W:12,C:0.65,len:[280,330],mult:1.25,air:1,vb:0,vm:1.5,peel:2.2,obs:0.5,rush:1,tint:[0.95,1.05,1.05]},
  close:{n:'클로즈아웃 구간',tip:'앞에서 무너지는 파도를 뛰어넘으세요',H:8.5,W:13,C:0.4,len:[340,400],mult:1.15,air:1,vb:0,vm:0.5,peel:-2,obs:0.3,close:1,tint:[1.1,1.05,1]},
  huge:{n:'몬스터 세트!!',tip:'오늘의 최대 파도 · 점수 x1.6',H:19,W:22,C:0.55,len:[440,480],mult:1.6,air:1.4,vb:3.5,vm:7,peel:1.5,obs:0.7,huge:1,tint:[0.7,0.8,1.25]},

  roller:{n:'롱보드 롤러',tip:'길고 느긋한 파도 · 코인이 많아요',H:6.8,W:15,C:0.1,len:[240,300],mult:0.95,air:1,vb:-0.5,vm:-0.5,peel:-6,obs:0.4,coins:1.6,lip:10,tint:[1.15,1.25,0.9]},
  ramp:{n:'A프레임 램프',tip:'점점 커지는 점프대 · 에어가 길어져요',H:9,W:13,C:0.6,ramp:[0.7,1.4],len:[220,270],mult:1.15,air:1.45,vb:1.5,vm:2,peel:-3,obs:0.3,cd:0.5,tint:[1.1,1.05,1.1]},
  stair:{n:'롤러코스터 세트',tip:'큰 봉우리와 골짜기가 번갈아 와요',H:10,W:14,C:0.5,osc:[0.3,110],len:[300,360],mult:1.2,air:1.15,vb:1,vm:2,peel:-1,obs:0.6,tint:[0.95,1.15,1.05]},
  runway:{n:'러너웨이 구간',tip:'옆으로 빠르게 달리는 벽 · 풀스피드!',H:10,W:12,C:0.7,len:[280,340],mult:1.25,air:1.1,vb:4,vm:5,peel:1.2,obs:0.4,lip:26,coins:1.3,tint:[0.85,1.1,1.2]},
  chop:{n:'바람 처피',tip:'거친 물결이 보드를 흔들어요 · 균형!',H:9.5,W:14,C:0.4,osc:[0.1,45],len:[240,300],mult:1.3,air:1,vb:0.5,vm:1,peel:-1,obs:0.7,chop:1,tint:[1.05,0.95,0.95]},
  gust:{n:'돌풍 펄스',tip:'빨라졌다 느려져요 · 리듬 타기!',H:10.5,W:14,C:0.6,osc:[0.15,80],len:[280,330],mult:1.3,air:1.15,vb:1.5,vm:2.5,peel:0.6,gust:2.2,obs:0.6,tint:[1.1,1.0,1.15]},
  bowl:{n:'보울 배럴',tip:'짧고 묵직한 배럴 · 점수 x1.4',H:12.5,W:16,C:0.95,len:[200,230],mult:1.4,air:1,vb:1.5,vm:2.5,peel:0,obs:0,tube:1,sway:1.5,tint:[0.8,1.3,1.1]},
  twin:{n:'트윈 배럴',tip:'튜브가 두 번 연달아 열려요!',H:11,W:15,C:0.8,len:[420,440],mult:1.25,air:1.1,vb:1,vm:1.5,peel:0,obs:0,tube:1,gap:1,tint:[0.9,1.2,1.2]},
  mega:{n:'메가 배럴!!',tip:'거대한 동굴 튜브 · 점수 x1.6',H:16,W:20,C:0.85,len:[280,320],mult:1.6,air:1.2,vb:2.5,vm:4,peel:0,obs:0,tube:1,huge:1,sway:2,tint:[0.7,1.1,1.25]},
  slab:{n:'더블업 슬랩',tip:'넓은 클로즈아웃이 연달아 무너져요',H:12,W:14,C:0.9,len:[330,380],mult:1.4,air:1.2,vb:1.5,vm:3,peel:0.5,obs:0.3,close:1,zone:[85,24],tint:[0.85,0.9,1.05]},
  surge:{n:'폭풍 서지',tip:'점점 불어나는 파도와 거센 추격!',H:13,W:17,C:0.6,ramp:[0.8,1.35],len:[320,370],mult:1.45,air:1.25,vb:2.5,vm:5,peel:2.6,obs:0.6,rush:1,gust:0.8,tint:[0.8,0.9,1.1]},
};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const cache={};
function spec(sp,k){ const key=sp.id+k; if(cache[key]) return cache[key]; const B=KINDS[k];
  const H=Math.min(25,Math.max(4.5,B.H*sp.h)); const Wd=Math.min(22,B.W*sp.w);
  const peel=B.peel>0?Math.max(0.3,B.peel+sp.peel*(B.rush?0.7:0.3)):B.peel;
  return cache[key]={...B,H,W:Wd,C:Math.min(1,Math.max(0,B.C+(B.tube?sp.c*0.4:sp.c))),peel,vb:B.vb+sp.spd,vm:B.vm+sp.spd*1.5,
    mult:Math.round(B.mult*sp.mult*10)/10,air:B.air*(sp.air||1)}; }
export function deck(sp,pool){ let bag=[]; return ()=>{ if(!bag.length) bag=shuffle(pool); return bag.pop(); }; }
// v4.7: one queue of sections per run, dealt out wave by wave so every signature hazard still shows up
export function courseQueue(sp){ const F=deck(sp,sp.fill), H=shuffle(sp.haz.map(pick));
  const q=[F(),H[0],F(),H[1],F(),H[2]||F()]; for(let i=0;i<q.length;i++) if(typeof q[i]==='function') q[i]=F();
  return {sp,q,back(list){ q.unshift(...list); },take(n){ for(let i=0;i<n;i++) this.next(); },next(){ if(!q.length) q.push(pick(pick(sp.haz)),F()); return q.shift(); },fill:()=>F(),fin:()=>pick(sp.fin),peek:()=>q[0]}; }
export function waveOrder(Q,set){ const o=[];
  if(set){ const f=Q.fin(); o.push(KINDS[f].tube?'big':f); if(KINDS[f].tube) o.push(f); }
  else { const n=Q.peek(); if(n&&!KINDS[n].tube&&!KINDS[n].close&&!KINDS[n].rush){ o.push(Q.next()); o.taken=[n]; } else o.push(Q.fill()); }
  o.taken=(o.taken||[]); const nx=()=>{ const k=Q.next(); o.taken.push(k); return k; };
  o.push(nx(),nx());
  o.extra=12-o.length; const rest=Q.q.slice(); let i=0; while(o.length<12) o.push(rest.length?rest.shift():(i++%2?Q.fill():pick(pick(Q.sp.haz)))); return o; }
export function makeCourse(d0,sp=SPOTS[1],force,mod){
  // one of each signature hazard per run, in shuffled order, interleaved with the spot's own mix
  const F=deck(sp,sp.fill), H=shuffle(sp.haz.map(pick));
  const order=(mod&&mod.order)||force||['warm',F(),H[0],F(),H[1],F(),H[2]||F(),pick(sp.fin)];
  if(!force&&!(mod&&mod.order)) for(let i=0;i<50;i++) order.push(i%2?pick(pick(sp.haz)):F());
  const mc={}; const adj=k=>{ const K=spec(sp,k); if(!mod) return K; return mc[k]||(mc[k]={...K,H:Math.min(27,Math.max(4.5,K.H*(K.tube?1+(mod.size-1)*0.5:mod.size))),vb:K.vb+mod.spd,vm:K.vm+mod.spd*1.3,mult:Math.round(K.mult*mod.mult*10)/10}); };
  const base=Math.floor(d0/10)*10-100; let d=d0; const secs=[], zones=[];
  order.forEach((k,i)=>{ const K=adj(k); let len=(K.len[0]+Math.random()*(K.len[1]-K.len[0]))*(K.gap?1:K.tube?0.92:0.8)+(Math.max(0,sp.spd)+Math.max(0,KINDS[k].vb))*12;
    if(mod&&mod.order&&i===0) len*=0.7;
    const sec={k,K,i,d0:i?d:base,d1:d+len,ph:Math.random()*6,sc:K.tube?1:i?0.93+Math.random()*0.14:1,dc:(Math.random()-0.5)*0.2}; secs.push(sec);
    if(K.close){ const [gap,zl]=K.zone||[100,16]; const g2=Math.max(70,gap*(sp.gap||1)); for(let z=d+80;z<d+len-40;z+=g2+Math.random()*25) zones.push({d0:z,d1:z+zl*(sp.zl||1)}); }
    d+=len; });
  const n=Math.min(4000,Math.ceil((d-base)/10)); const arr=new Float32Array(n*4);
  const val=(s,x)=>{ const K=s.K, u=Math.min(1,Math.max(0,(x-s.d0)/(s.d1-s.d0))); let r=1;
    if(K.ramp) r*=K.ramp[0]+(K.ramp[1]-K.ramp[0])*u; if(K.osc) r*=1+K.osc[0]*Math.sin((x-s.d0)/K.osc[1]*6.283);
    return [Math.min(28,Math.max(4,K.H*s.sc*r*(1+0.05*Math.sin(x/47+s.ph)))), K.tube?K.W:Math.min(23.5,K.W*(0.5+0.5*s.sc)*(0.6+0.4*r)*(1+0.04*Math.sin(x/61+s.ph))), Math.min(1,Math.max(0,K.C+(K.tube?0:s.dc+0.12*Math.sin(x/39+s.ph))))]; };
  let j=0;
  for(let i=0;i<n;i++){ const x=base+i*10; while(j<secs.length-1&&x>=secs[j].d1) j++;
    const S=secs[j];
    let v=val(S,x); const B=70;
    let o=null,t=0; if(j>0&&x-S.d0<B/2){o=secs[j-1];t=0.5-(x-S.d0)/B;} else if(j<secs.length-1&&S.d1-x<B/2){o=secs[j+1];t=0.5-(S.d1-x)/B;}
    if(o){const w=val(o,x),e=t*t*(3-2*t); v=v.map((q,m)=>q+(w[m]-q)*e);}
    let f=0; for(const z of zones){ const dd=Math.max(z.d0-x,x-z.d1,0); f=Math.max(f,Math.min(1,1.2-dd/14));} 
    arr[i*4]=v[0];arr[i*4+1]=v[1];arr[i*4+2]=v[2];arr[i*4+3]=Math.max(0,f); }
  setProfile(base,arr,n);
  return {secs,zones,at(x){ for(const s of secs) if(x<s.d1) return s; return secs[secs.length-1]; }};
}
