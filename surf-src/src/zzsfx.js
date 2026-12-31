// v5.9 short accents synthesized with vendored ZzFX 1.4.0 (MIT, Frank Force)
import { ZZFX } from './vendor/ZzFX.js';

const cache=new Map();
const log=[];
export function sfxLog(){ return log.slice(-40); }

const DEF={
  coin:[0.22,0.02,880,0,0.02,0.09,1,1.4,0,0,0,0,0,0],
  hit:[0.28,0.04,140,0,0.03,0.12,4,1,-2,0,0,0,0,0.6],
  wipe:[0.32,0.03,90,0.01,0.08,0.28,4,1,-4,0,0,0,0,0.8],
  launch:[0.24,0.02,320,0,0.03,0.1,0,1,6,0,180,0.04,0,0],
  landPerfect:[0.22,0.01,660,0,0.04,0.16,1,1.2,2,0,220,0.05,0,0],
  landGood:[0.18,0.01,440,0,0.03,0.12,1,1.1,0,0,0,0,0,0],
  wobble:[0.22,0.03,240,0,0.05,0.16,2,1,-5,0.4,0,0,0,0.15],
  trickHit:[0.18,0.02,740,0,0.015,0.07,1,1.3,1,0,0,0,0,0],
  trickMiss:[0.16,0.02,180,0,0.02,0.1,3,1,-3,0,0,0,0,0.2],
  bank:[0.24,0.01,523,0,0.05,0.18,1,1.1,0,0,262,0.06,0,0],
  buy:[0.22,0.01,784,0,0.03,0.14,0,1,1,0,392,0.05,0,0],
};

function bufferFor(ctx,name,freq){
  const key=name+':'+(freq||0);
  if(cache.has(key)) return cache.get(key);
  const p=(DEF[name]||DEF.coin).slice();
  if(freq) p[2]=freq;
  ZZFX.sampleRate=ctx.sampleRate;
  const samples=ZZFX.buildSamples(...p);
  const buf=ctx.createBuffer(1,samples.length,ctx.sampleRate);
  buf.getChannelData(0).set(samples);
  cache.set(key,buf);
  return buf;
}

let coinLast=0;
export function playZz(ctx, master, name, opt={}){
  if(!ctx||!master||ctx.state!=='running') return false;
  const now=performance.now();
  if(name==='coin'){
    if(now-coinLast<70){ log.push({name,skipped:true,t:now}); return false; }
    coinLast=now;
  }
  try{
    const src=ctx.createBufferSource();
    src.buffer=bufferFor(ctx,name,opt.freq);
    const g=ctx.createGain();
    g.gain.value=opt.gain??1;
    src.connect(g).connect(master);
    src.start();
    log.push({name,t:now,freq:opt.freq||null});
    return true;
  }catch(e){ return false; }
}
