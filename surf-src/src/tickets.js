// v6.2 boarding tickets (탑승권): each run uses one. Start with 3, +1 every 30 minutes up to 3,
// and a stand-in ad gives +1 (up to 5 a day; tickets from ads can go above 3, up to 9).
export const TK={start:3,cap:3,max:9,regen:30*60*1000,adDay:5,adSec:5};
const today=()=>{ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); };
export function tk(s){ const now=Date.now(); let t=s.tk;
  if(!t||typeof t!=='object') t=s.tk={n:TK.start,t:now,ad:0,ady:today()};
  t.n=Math.max(0,Math.min(TK.max,Math.floor(+t.n||0)));
  if(!(+t.t<=now)) t.t=now; // clock moved back
  if(t.n>=TK.cap) t.t=now;
  else { const k=Math.floor((now-t.t)/TK.regen); if(k>0){ t.n=Math.min(TK.cap,t.n+k); t.t=t.n>=TK.cap?now:t.t+k*TK.regen; } }
  if(t.ady!==today()){ t.ady=today(); t.ad=0; }
  t.ad=Math.max(0,Math.floor(+t.ad||0)); return t; }
export const tkNext=s=>{ const t=tk(s); return t.n>=TK.cap?0:Math.max(0,TK.regen-(Date.now()-t.t)); };
export function tkUse(s){ const t=tk(s); if(t.n<=0) return false; if(t.n>=TK.cap) t.t=Date.now(); t.n--; return true; }
export const tkAdLeft=s=>Math.max(0,TK.adDay-tk(s).ad);
export function tkAd(s){ const t=tk(s); if(t.ad>=TK.adDay||t.n>=TK.max) return false; t.ad++; t.n++; return true; }
export const mmss=ms=>{ const x=Math.ceil(ms/1000), m=Math.floor(x/60), r=x%60; return m+':'+(r<10?'0':'')+r; };
