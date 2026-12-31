import { playZz, sfxLog } from './zzsfx.js';
export const audio={ctx:null,vol:0.8,music:true};
let master,noise,wave,waveF,hiss,hissF,wind,windF,mus,nextT=0,step=0,timer;
function loopNoise(type,f,q=0.7){ const c=audio.ctx,s=c.createBufferSource(); s.buffer=noise; s.loop=true; const fl=c.createBiquadFilter(); fl.type=type; fl.frequency.value=f; fl.Q.value=q; const g=c.createGain(); g.gain.value=0; s.connect(fl).connect(g).connect(master); s.start(0,Math.random()*2); return [fl,g]; }
audio.unlock=()=>{
  try{
    if(!audio.ctx){ try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){} const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return; const c=audio.ctx=new AC();
      master=c.createGain(); master.gain.value=audio.vol; const comp=c.createDynamicsCompressor(); master.connect(comp).connect(c.destination);
      noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate); const d=noise.getChannelData(0); let b=0; for(let i=0;i<d.length;i++){const w=Math.random()*2-1; b=(b+0.06*w)/1.02; d[i]=w*0.35+b*1.6;}
      [waveF,wave]=loopNoise('lowpass',500); [hissF,hiss]=loopNoise('bandpass',2200,0.6); [windF,wind]=loopNoise('bandpass',600,1.2);
      mus=c.createGain(); mus.gain.value=audio.music?0.32:0; mus.connect(master); timer=setInterval(tick,60);
    }
    if(audio.ctx.state!=='running') audio.ctx.resume();
    const s=audio.ctx.createBufferSource(); s.buffer=audio.ctx.createBuffer(1,1,22050); s.connect(audio.ctx.destination); s.start(0);
  }catch(e){}
};
audio.setVol=v=>{audio.vol=v; if(master) master.gain.value=v;};
audio.setMusic=on=>{audio.music=on; if(mus) mus.gain.value=on?0.32:0;};
audio.suspend=()=>{ if(audio.ctx&&audio.ctx.state==='running') audio.ctx.suspend(); };
const set=(p,v)=>p.setTargetAtTime(v,audio.ctx.currentTime,0.12);
audio.update=(t,o)=>{ if(!audio.ctx) return; const sw=0.5+0.5*Math.sin(t*0.7)+0.3*Math.sin(t*1.31);
  const on=o.on?1:0.45; const tb=o.tube||0, cz=o.chase||0; set(wave.gain,(0.22+0.14*sw+0.25*o.power+0.3*tb+0.25*cz)*on); set(waveF.frequency,(300+250*sw+900*o.power+500*cz)*(1-0.6*tb));
  set(hiss.gain,o.on&&!o.air?(0.05+0.14*o.spd+0.35*o.carve):0.0); set(hissF.frequency,1400+1800*o.spd+800*o.carve);
  set(wind.gain,o.on?(o.air?0.25:0.08*o.spd):0); set(windF.frequency,400+700*o.spd); };
function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);}
function tone(f,dec=0.2,type='sine',peak=0.2,delay=0,f2,dest){ const c=audio.ctx; if(!c) return; const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain(); o.type=type;o.frequency.setValueAtTime(f,t); if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dec); env(g,t,0.005,peak,dec); o.connect(g).connect(dest||master); o.start(t); o.stop(t+dec+0.05); }
function burst(f,f2,dec,peak,type='lowpass',a=0.01,delay=0,dest){ const c=audio.ctx; if(!c) return; const t=c.currentTime+delay,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain(); s.buffer=noise; fl.type=type; fl.frequency.setValueAtTime(f,t); fl.frequency.exponentialRampToValueAtTime(f2,t+dec); env(g,t,a,peak,dec); s.connect(fl).connect(g).connect(dest||master); s.start(t,Math.random()); s.stop(t+a+dec+0.05); }
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p);}catch(e){}};
let coinN=0,coinT=0;
export const sfx={
  click:()=>tone(660,0.06,'triangle',0.12),
  coin:()=>{const n=performance.now(); coinN=n-coinT<700?Math.min(coinN+1,10):0; coinT=n; const f=990*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][coinN]/12); tone(f,0.15,'triangle',0.13); tone(f*1.5,0.25,'sine',0.1,0.05); playZz(audio.ctx,master,'coin',{freq:f,gain:0.7});},
  launch:()=>{burst(400,3000,0.6,0.5,'bandpass',0.12); playZz(audio.ctx,master,'launch',{gain:0.55}); vib(15);},
  boost:(h=1)=>{burst(300,2600+2400*h,0.45+0.3*h,0.35+0.25*h,'bandpass',0.05); tone(420+200*h,0.3,'sawtooth',0.05+0.05*h,0.02,900+600*h); vib(Math.round(10+20*h));}, // v4.2: speed-boost whoosh, stronger for higher launches
  beat:()=>{tone(1180,0.055,'sine',0.075); tone(2360,0.025,'sine',0.018);},
  trick:()=>burst(800,2400,0.25,0.35,'bandpass',0.06),
  land:(k=1)=>{burst(5000,300,0.7,0.9*k); burst(7000,2500,0.3,0.4,'highpass'); tone(110,0.35,'sine',0.6*k,0,40); vib([35,20,25]);},
  wipe:()=>{burst(4000,120,1.8,1.3); tone(90,0.8,'sine',0.8,0,30); tone(300,0.6,'triangle',0.12,0.2,90); playZz(audio.ctx,master,'wipe',{gain:0.45}); vib(250);},
  good:(m=1)=>{const b=523*Math.pow(2,Math.min(m-1,8)/12); [1,1.25,1.5].forEach((r,i)=>tone(b*r,0.3,'triangle',0.12,i*0.07));},
  combo:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,0.35,'triangle',0.1,0.12+i*0.06)),
  // v5.1 air combo hits: pitch climbs with the chain
  rhyHit:(chain=1,perfect=true)=>{const b=523*Math.pow(2,Math.min(Math.max(chain-1,0),11)/12)*(perfect?1:0.94); tone(b,0.16,'triangle',0.13); tone(b*2,0.1,'sine',0.06,0.01); if(chain>=3) tone(b*1.5,0.12,'triangle',0.05,0.03); playZz(audio.ctx,master,'trickHit',{freq:b,gain:0.55});},
  section:(k=0)=>{ if(k===2){ burst(200,1800,2.2,1.0,'lowpass',0.8); tone(70,1.6,'sine',0.7,0,40); } else if(k===1) burst(500,2500,1.2,0.5,'bandpass',0.4); else burst(600,1500,0.8,0.25,'bandpass',0.3); },
  near:()=>burst(1500,400,0.3,0.4,'bandpass',0.05),
  bank:(m=1)=>{[0,4,7,12].forEach((n,i)=>tone(660*Math.pow(2,n/12)*(m>1.4?1.12:1),0.32,'triangle',0.14,i*0.06)); tone(1320,0.5,'sine',0.08,0.24); playZz(audio.ctx,master,'bank',{gain:0.5}); vib([15,30,25]);},
  unlock:()=>{[523,659,784,1047,1319].forEach((f,i)=>{tone(f,0.9,'triangle',0.13,i*0.11);tone(f*2,0.6,'sine',0.05,i*0.11);}); burst(500,6000,1.0,0.3,'bandpass',0.5);},
  buy:()=>{tone(880,0.1,'square',0.06);tone(1320,0.4,'triangle',0.15,0.08); playZz(audio.ctx,master,'buy',{gain:0.55});},
  hit:()=>playZz(audio.ctx,master,'hit',{gain:0.7}),
  wobble:()=>playZz(audio.ctx,master,'wobble',{gain:0.65}),
  landGood:()=>playZz(audio.ctx,master,'landGood',{gain:0.6}),
  landPerfect:()=>playZz(audio.ctx,master,'landPerfect',{gain:0.6}),
  rhyMiss:()=>playZz(audio.ctx,master,'trickMiss',{gain:0.55}),
  zzLog:()=>sfxLog(),
};
// original relaxed surf loop
const CH=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]], MEL=[0,-1,7,-1,9,-1,7,4,-1,-1,2,-1,4,-1,-1,-1, 0,-1,4,-1,5,-1,4,0,-1,-1,-3,-1,-1,-1,-1,-1];
const mf=m=>440*Math.pow(2,(m-69)/12);
function tick(){ const c=audio.ctx; if(!c||c.state!=='running') return; if(nextT<c.currentTime) nextT=c.currentTime+0.05;
  while(nextT<c.currentTime+0.2){ if(audio.music){ const d=nextT-c.currentTime, bar=Math.floor(step/8)%4, s=step%8, ch=CH[bar];
      if(s===0||s===5) tone(mf(ch[0]-12),0.5,'sine',0.35,d,0,mus);
      if(s%2===1||s===0) tone(mf(ch[(s*3)%4]+12),0.35,'triangle',0.12,d,0,mus);
      if(s===0||s===3||s===6) ch.forEach((n,i)=>tone(mf(n),0.6,'sine',0.07,d+i*0.015,0,mus));
      const m=MEL[step%32]; if(m!==-1&&Math.floor(step/32)%2===1) tone(mf(69+m+12),0.5,'triangle',0.1,d,0,mus);
      if(s%2===1) burst(8000,7000,0.04,0.12,'highpass',0.003,d,mus);
      if(s===0||s===4) tone(120,0.15,'sine',0.3,d,45,mus); }
    nextT+=0.27; step++; } }
