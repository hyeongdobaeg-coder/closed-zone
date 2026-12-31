// v5.0 rhythm air tricks, v5.1 combo strings: on medium/big air a note chart is generated; notes close in on the 4 trick buttons
// (shrinking approach rings). Tapping a button when its note lands plays that family's trick.
// v5.1: charts come in quick bursts (combo strings) of at least 3 notes, and contain named combo sequences.
import { TRICKS, FAMILY } from './tricks.js';
export const RHY={cap:0.4,approach:0.78,perfect:0.1,good:0.24,late:0.19,early:0.2,mobileEarly:0.23,mobileLate:0.26,latency:0.06,first:0.42,dbl:0.17,hold:0.3,landShow:0.62,/* existing chart end is preserved; the v5.5 landing button appears once the chart is done */tail:0.04,minH:0.22};
export const RHY_FAMS=['spec','grab','flip','spin'];
// v5.1 named air combos: button orders that finish a combo string (original names)
export const NAMED=[
  {n:'토네이도',seq:['grab','flip','spin'],p:450},
  {n:'사이클론',seq:['spin','spin','spec'],p:480},
  {n:'피닉스',seq:['flip','grab','spec'],p:480},
  {n:'드래곤 롤',seq:['grab','grab','flip','spin'],p:800},
  {n:'타이푼',seq:['flip','spin','flip'],p:520},
  {n:'메테오',seq:['spec','flip','grab'],p:460},
];
// rhythm tricks are sped up to finish within RHY.cap seconds, so combo strings can be dense and still end before the 착지 button
export const rhySpeed=k=>Math.max(1,(Math.max(...Object.values(TRICKS).map(d=>d.t))*k+0.06)/RHY.cap);
const longest=k=>(Math.max(...Object.values(TRICKS).map(d=>d.t))*k+0.06)/rhySpeed(k);
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
// named combo completed by the tail of the hit history H
export function namedDone(H){ let best=null; for(const c of NAMED){ const L=c.seq.length; if(H.length>=L&&eq(H.slice(-L),c.seq)&&(!best||c.p>best.p)) best=c; } return best; }
// best partial progress: the longest prefix (>=1, not complete) of a named combo that the tail of H matches
export function namedProg(H){ let best=null; for(const c of NAMED){ for(let k=c.seq.length-1;k>=1;k--){ if(H.length>=k&&eq(H.slice(-k),c.seq.slice(0,k))){ if(!best||k>best.k||(k===best.k&&c.seq.length<best.L)) best={n:c.n,k,L:c.seq.length}; break; } } } return best; }
// chart sized to the air time T; notes arrive in bursts of 2-4 at ~0.2-0.28 s spacing
export function makeChart(T,h,stars,trickK,rnd=Math.random){
  const end=T-RHY.landShow-longest(trickK)-RHY.tail; // last note leaves time for its trick to finish before the 착지 button
  const span=end-RHY.first;
  if(span<0.4) return null;
  const dk=1+0.04*Math.max(0,(stars||1)-1);
  const bg=0.30/dk, gg=0.45; // v5.3: slower combo strings (was 0.22 / 0.34) within-burst spacing, gap between bursts
  let target=Math.round(3+5*Math.min(1,Math.max(0,(h-0.25)/0.7))); target=Math.max(3,Math.min(8,target));
  // split into bursts
  const split=n=>{ const bs=[]; let left=n; while(left>0){ let b=left<=4?left:Math.min(4,Math.ceil(left/2)); if(left-b===1) b--; bs.push(b); left-=b; } return bs; };
  const need=(bs,g)=>bs.reduce((s,b)=>s+(b-1)*g,0)+(bs.length-1)*gg;
  let n=target, bs=split(n), g=bg;
  // v5.3: never compress the spacing; short air drops notes instead (a chart needs at least 2 notes)
  while(n>2&&need(bs,g)>span){ n--; bs=split(n); }
  if(need(bs,g)>span) return null;
  const total=need(bs,g), off=Math.max(0,(span-total)*0.35);
  const times=[]; let t=RHY.first+off;
  bs.forEach((b,bi)=>{ for(let j=0;j<b;j++){ times.push(t); if(j<b-1) t+=g; } if(bi<bs.length-1) t+=gg; });
  // families: embed a named combo sequence that fits inside one burst when possible, fill the rest at random
  const fams=new Array(n).fill(null); let emb=null;
  if(rnd()<0.85){ const cands=NAMED.filter(c=>bs.some(b=>b>=c.seq.length)||c.seq.length<=n);
    if(cands.length){ const c=cands[Math.floor(rnd()*cands.length)]; const L=c.seq.length;
      const starts=[]; let s0=0; for(const b of bs){ if(b>=L) for(let j=0;j+L<=b;j++) starts.push(s0+j); s0+=b; }
      if(!starts.length) for(let j=0;j+L<=n;j++) starts.push(j);
      const st=starts[Math.floor(rnd()*starts.length)]; c.seq.forEach((f,j)=>fams[st+j]=f); emb={n:c.n,at:st,len:L}; } }
  for(let i=0;i<n;i++){ if(fams[i]) continue; let f; do{ f=RHY_FAMS[Math.floor(rnd()*4)]; }while(f===fams[i-1]&&rnd()<0.6); fams[i]=f; }
  const notes=times.map((tt,i)=>({i,t:tt,fam:fams[i],kind:'tap',state:null,q:null,held:false,dbl1:null}));
  return {notes,n,end,gap:+g.toFixed(3),bursts:bs,emb,chain:0,best:0,perfect:0,good:0,miss:0,done:false,full:false,hist:[],named:[],namedN:0};
}
export function judge(dt,mobile=false){
  if(!mobile){ const a=Math.abs(dt); return a<=RHY.perfect?'perfect':a<=RHY.good?'good':null; }
  // Touch input arrives late: shift the accepted window toward later taps while still accepting an exact tap.
  if(dt>=-RHY.perfect&&dt<=RHY.perfect+RHY.latency) return 'perfect';
  if(dt>=-RHY.mobileEarly&&dt<=RHY.mobileLate) return 'good';
  return null;
 }
export const nextTrick=(g,fam)=>g.nextOf(fam);
