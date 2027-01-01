import { OBS, MIX } from './obstacles.js';
import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { makeSky, makeOcean, SUN, SUN_U, sea } from './ocean.js';
import { Spray, Wake, makeProps, makeCoast, makeBoard } from './fx.js';
import { loadCharacter, Surfer, standPose } from './character.js';
import { Game, TRICKS, MOVES, EN, LAND } from './game.js';
import { WS } from './waveset.js';
import { COMBOS } from './tricks.js';
import { judge } from './rhythm.js';
import { createBoardShop } from './boardshop.js';
import { equippedBoard, BOARDS } from './boards.js';
import { syncDone as syncBoardMissions } from './missions.js';
import { CHARS, PREM, MISSIONS, STAT_NAMES, loadSave, store, applyRun, shopLeft, readyToHire } from './data.js';
import { ALL, CATS, DAILY_POOL, DAILY_ALL_BONUS, STREAK_REWARD, CHEST_EVERY, CHEST_REWARD, EXCL, ensureM, refreshDaily, progress, isClaimed, unlockedChain, claim, claimDailyBonus, claimStreak, claimChest, chestReady, syncDone, claimable, liveCheck, runStats } from './missions.js';
import { SPOTS, spotById } from './spots.js';
import { TK as TKT, tk, tkNext, tkUse, tkAdLeft, tkAd, mmss } from './tickets.js';
import { audio, sfx } from './audio.js';

const $=id=>document.getElementById(id), $$=s=>[...document.querySelectorAll(s)];
const Q=new URLSearchParams(location.search);
const save=loadSave();audio.vol=save.vol; audio.music=save.music;
const fmt=n=>Math.floor(n).toLocaleString('ko-KR');
const ua=navigator.userAgent, isIOS=/iP(hone|ad|od)/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1), isTouch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
const mobile=isIOS||/Android|Mobi/.test(ua);

// ---------- iOS guards ----------
for(const e of ['gesturestart','gesturechange','gestureend','dblclick']) document.addEventListener(e,ev=>ev.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{ if(e.touches.length>1||!e.target.closest('.box,.panel,input,.cards,#slist,.board-scroll')) e.preventDefault(); },{passive:false});
let lastTouch=0; document.addEventListener('touchend',e=>{ const n=Date.now(); if(n-lastTouch<320&&!e.target.closest('input')){ e.preventDefault(); const b=e.target.closest('button,.portrait'); if(b&&!b.classList.contains('cb')) b.click(); } lastTouch=n; },{passive:false});
for(const e of ['touchend','pointerup','keydown','click']) document.addEventListener(e,()=>{ if(!audio.ctx||audio.ctx.state!=='running') audio.unlock(); },true);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('click',e=>{ if(e.target.closest('button:not(.cb)')) sfx.click(); },true);

// ---------- loading ----------
let loaded=0,total=1;
async function fetchBuf(url,w=1){ const r=await fetch(url); if(!r.ok) throw new Error(url); 
  if(!r.body||!r.body.getReader){ const b=await r.arrayBuffer(); loaded+=w; prog(); return b; }
  const len=+r.headers.get('content-length')||500000, rd=r.body.getReader(), ch=[]; let got=0,acc=0;
  for(;;){ const {done,value}=await rd.read(); if(done) break; ch.push(value); got+=value.length; const k=Math.min(w,w*got/len); loaded+=k-acc; acc=k; prog(); }
  loaded+=w-acc; prog(); return await new Blob(ch).arrayBuffer(); }
function prog(){ $('lbar').style.width=Math.min(100,loaded/total*100)+'%'; }
const blobUrl=(b,t)=>URL.createObjectURL(new Blob([b],{type:t}));
const TL=new THREE.TextureLoader();
async function tex(n,rep,srgb){ const u=blobUrl(await fetchBuf('assets/'+n+'.webp'),'image/webp'); const t=await TL.loadAsync(u); setTimeout(()=>URL.revokeObjectURL(u),5000);
  if(rep) t.wrapS=t.wrapT=THREE.RepeatWrapping; if(srgb) t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); return t; }

// ---------- renderer ----------
let renderer; try{ renderer=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance',stencil:false}); }catch(e){ $('ltxt').textContent='이 기기에서 WebGL을 사용할 수 없어요.'; throw e; }
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.0; renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
$('gl').addEventListener('webglcontextlost',e=>{e.preventDefault();}); $('gl').addEventListener('webglcontextrestored',()=>location.reload());
const TIERS=[{dpr:1,px:0.9e6,spray:0.4,sh:0},{dpr:1.75,px:1.8e6,spray:0.7,sh:1024},{dpr:mobile?3:2,px:mobile?3.2e6:4.5e6,spray:1,sh:2048}];
let tier=2, dprScale=1;

const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(55,1,0.1,6000);
const sky=makeSky(); scene.add(sky.mesh);
const studio=new THREE.Scene(), scam=new THREE.PerspectiveCamera(28,1,0.1,500);
const sky2=makeSky().mesh; sky2.material.uniforms.uSky=sky.U.uSky; sky2.renderOrder=-10; sky2.frustumCulled=false; studio.add(sky2);
const sunL=new THREE.DirectionalLight(0xfff0dc,2.4); sunL.position.copy(SUN).multiplyScalar(20); scene.add(sunL,sunL.target); scene.add(new THREE.HemisphereLight(0xcfe6ff,0x1d5a66,0.6));
const key=new THREE.DirectionalLight(0xfff4ea,1.7); key.position.set(1.6,3.4,4.0); key.castShadow=true; Object.assign(key.shadow.camera,{left:-1.6,right:1.6,top:2.4,bottom:-1,near:1,far:12}); key.shadow.bias=-0.0004; key.shadow.normalBias=0.015; key.shadow.radius=4; studio.add(key);
const rim=new THREE.DirectionalLight(0xffdcb8,2.0); rim.position.set(-3,3,-3); studio.add(rim); const rim2=new THREE.DirectionalLight(0xd8ecff,1.1); rim2.position.set(3,2.4,-3); studio.add(rim2); const fill=new THREE.DirectionalLight(0xfff0e6,0.7); fill.position.set(-3,1.6,3.5); studio.add(fill);

let W,game,chars={},screen='load',paused=false,time=0,mode='select',cur=0,prev=0,view3d=false,rot=0.25,rotV=0,idle=0;
const show={};

let VW=0,VH=0;
function measure(){ const de=document.documentElement; return [Math.round(innerWidth||de.clientWidth),Math.round(innerHeight||de.clientHeight)]; }
const relayout=()=>{ resize(); layoutSel(); if(screen==='hud'&&game){ hudKey=''; layoutHud(); fitPops(); } };
function resize(){ const [w,h]=measure(),T=TIERS[tier]; VW=w; VH=h; const ds=document.documentElement.style; ds.setProperty('--app',h+'px'); ds.setProperty('--vh',(h/100)+'px'); let d=Math.min(devicePixelRatio||1,T.dpr); d=Math.min(d,Math.sqrt(T.px/(w*h))); d=Math.max(0.6,d*dprScale);
  renderer.setPixelRatio(d); renderer.setSize(w,h,false); camera.aspect=scam.aspect=w/h; camera.updateProjectionMatrix(); scam.updateProjectionMatrix(); }
function setTier(t){ tier=t; dprScale=1; const T=TIERS[t]; if(W){ W.ocean.setQuality(t); W.spray.clear(); W.spray.cap=Math.floor(W.spray.max*T.spray); W.spray.i=0; }
  key.castShadow=T.sh>0; if(T.sh&&key.shadow.mapSize.x!==T.sh){ key.shadow.mapSize.set(T.sh,T.sh); if(key.shadow.map){key.shadow.map.dispose();key.shadow.map=null;} } resize(); }
function applyQ(){ hold=false; stuck=0; setTier({high:2,mid:1,low:0}[save.q]??2); }
// iOS reports stale sizes right after rotating or resuming, so measure again a few times
const settle=()=>{ scrollTo(0,0); relayout(); for(const t of [120,350,800]) setTimeout(relayout,t); };
addEventListener('resize',relayout); addEventListener('orientationchange',settle); addEventListener('pageshow',settle);
if(window.visualViewport) visualViewport.addEventListener('resize',relayout);
if(window.screen.orientation) window.screen.orientation.addEventListener('change',settle);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) settle(); });
setInterval(()=>{ const [w,h]=measure(); if(w!==VW||h!==VH) relayout(); },500);
// anything iOS leaves outside the viewport is painted in the page colour
const EDGE={title:['#1d3a52','#0a1c2a'],select:['#3a566a','#0a1c2a'],spots:['#0b2a3c','#061624'],hud:['#0b2a3c','#0a2233']};
function edgeColor(id){ const [t,b]=EDGE[id]||EDGE.hud; document.documentElement.style.backgroundColor=b; document.body.style.backgroundColor=b; $('cap').style.backgroundColor=t; }

const portraits={}; const purl=(c,i)=>portraits[c.id+i]||'assets/p_'+c.id+'0.webp';
async function getChar(id){ if(chars[id]) return chars[id];
  const p=charLoads[id]||(charLoads[id]=(async()=>{ const [g,s]=await Promise.all([fetchBuf('assets/'+id+'.glb',4),fetchBuf('assets/'+id+'_skin_lo.webp',1)]); const su=blobUrl(s,'image/webp'); const src=await loadCharacter(g,su); setTimeout(()=>URL.revokeObjectURL(su),5000); src.tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); chars[id]=src; hiQ.push(()=>hiSkin(id,src)); return src; })().catch(e=>{delete charLoads[id];throw e;}));
  return p; }
const charLoads={}, hiQ=[];
async function hiSkin(id,src){ if(tier===0) return; const t=await tex(id+'_skin',0,1); t.flipY=false; const old=src.tex; src.tex=t;
  for(const k of ['s','g']){ const s=show[id+k]; if(!s) continue; for(const n of ['body','shorts']) if(s.meshes[n]) s.meshes[n].material.map=t; } old.dispose(); }
async function drain(){ while(hiQ.length){ try{await hiQ.shift()();}catch(e){} } }
function getSurfer(id,kind){ const k=id+kind; return show[k]||(show[k]=new Surfer(chars[id],kind)); }

// ---------- studio ----------
function drawStudio(cam){ renderer.toneMapping=THREE.NeutralToneMapping; renderer.toneMappingExposure=0.92; renderer.render(studio,cam); renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1; }
const turn=new THREE.Group(); studio.add(turn); let sBoard=null, sCur=null;
function buildStudio(T){
  T.sand.repeat.set(35,35);
  const ground=new THREE.Mesh(new THREE.CircleGeometry(70,64).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:T.sand,roughness:1,bumpMap:T.sand,bumpScale:0.6})); ground.receiveShadow=true; studio.add(ground);
  const cv=document.createElement('canvas'); cv.width=cv.height=128; const x=cv.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64); g.addColorStop(0,'rgba(30,20,10,.5)');g.addColorStop(1,'rgba(30,20,10,0)'); x.fillStyle=g;x.fillRect(0,0,128,128);
  const blob=new THREE.Mesh(new THREE.PlaneGeometry(1.1,0.9).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false})); blob.position.y=0.005; studio.add(blob);
  studio.fog=new THREE.Fog(0xa9bccb,25,110);
  // distant sea band
  const sea=new THREE.Mesh(new THREE.RingGeometry(60,400,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x3f7f9a,fog:true})); sea.position.y=-0.05; studio.add(sea);
}
function standOn(ch,ci,locked){ if(!chars[ch.id]) return; const s=getSurfer(ch.id,'s'); if(sCur&&sCur!==s) turn.remove(sCur.group); sCur=s; turn.add(s.group); s.setCostume(ch.cos[ci]); s.setSilhouette(locked?1:0);
  if(sBoard) turn.remove(sBoard); sBoard=locked?null:makeBoard([ch.color,ch.cos[ci].c[1],'#cfd8de'],equippedBoard(save).id); if(sBoard){ sBoard.position.set(0.62,0.95,-0.6); sBoard.rotation.order='ZYX'; sBoard.rotation.set(Math.PI/2,0.35,-0.07); sBoard.scale.setScalar(0.92); turn.add(sBoard);} }
function stageRect(){ const w=innerWidth,h=innerHeight,p=document.querySelector('.panel'); let r;
  const pr=$('portrait'), rx=pr.offsetLeft+pr.offsetWidth; if(w>h) r={x:rx-10,y:30,w:Math.max(140,(p.offsetLeft||w*0.55)-rx+10),h:h-30}; else { const y=Math.max(60,document.querySelector('.top').getBoundingClientRect().bottom+4), x0=view3d?Math.max(w*0.16,rx-6):w*0.16; r={x:x0,y,w:Math.min(w*0.8,w-x0),h:(p.offsetTop||h*0.55)-y+2}; } return r; }
function layoutSel(){ const p=document.querySelector('.panel'), s=$('select').style; s.setProperty('--sh',(p.offsetTop+8)+'px'); s.setProperty('--sw',p.offsetLeft+'px'); }
let camC=null;
function frameCam(cam,w,h,r,L){ const H=L.height, zk=0; const fH=H*1.06; const ty=H*0.5; const visH=fH*h/Math.max(120,r.h-16); const dist=visH/(2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2)));
  cam.position.set(0,ty+0.25*(1-zk),dist); cam.lookAt(0,ty,0); cam.setViewOffset(w,h,w/2-(r.x+r.w/2),h/2-(r.y+r.h/2),w,h); cam.updateProjectionMatrix(); }
const thumbs={}; const turl=(c,i)=>thumbs[c.id+i]||purl(c,i);
function bakePortrait(ch){ // outfit renders (neck down) for outfits without artwork
  for(let i=1;i<ch.cos.length;i++){ const k=ch.id+i; if(thumbs[k]) continue;
  const s=getSurfer(ch.id,'s'); const old=sCur; if(old) turn.remove(old.group); if(sBoard) sBoard.visible=false; turn.add(s.group);
  const r0=turn.rotation.y; s.setCostume(ch.cos[i]); s.setSilhouette(0); s.pose(standPose(1,s.L.fem)); turn.rotation.y=0.3;
  const pw=360,ph=480,pr=renderer.getPixelRatio(); const cam=new THREE.PerspectiveCamera(24,pw/ph,0.1,500); const L=s.L, top=L.neck+0.012, ty=top-L.height*0.31;
  cam.position.set(0,ty+0.05,L.height*0.62/(2*Math.tan(THREE.MathUtils.degToRad(12)))); cam.lookAt(0,ty,0);
  const cw=innerWidth,chh=innerHeight, sc=Math.min(1,cw/pw,chh/ph), vw=Math.floor(pw*sc), vh=Math.floor(ph*sc);
  renderer.setViewport(0,0,vw,vh); renderer.setScissor(0,0,vw,vh); renderer.setScissorTest(true); drawStudio(cam);
  const c=document.createElement('canvas'); c.width=Math.floor(vw*pr); c.height=Math.floor(vh*pr); const cx=c.getContext('2d'); try{ cx.drawImage(renderer.domElement,0,renderer.domElement.height-c.height,c.width,c.height,0,0,c.width,c.height); const u=c.toDataURL('image/jpeg',0.9); thumbs[k]=u;}catch(e){}
  renderer.setScissorTest(false); renderer.setViewport(0,0,cw,chh); turn.remove(s.group); if(old) turn.add(old.group); if(sBoard) sBoard.visible=true; turn.rotation.y=r0;
 } }

// ---------- UI ----------
// ---------- spots ----------
const stars=n=>'<span class="stars">'+'★'.repeat(n)+'<i>'+'★'.repeat(6-n)+'</i></span>';
function openSpots(){ showScr('spots'); renderSpots(); }
function renderSpots(){ $$('.coins').forEach(e=>e.textContent=fmt(save.coins)); if(!save.spots.includes(save.spot)) save.spot='waikiki';
  $('slist').innerHTML=SPOTS.map((s,i)=>{ const u=save.spots.includes(s.id), b=save.spotBest[s.id];
    return '<button class="spot'+(s.id===save.spot?' sel':'')+(u?'':' locked')+'" data-s="'+s.id+'"><img alt="" src="assets/s_'+s.id+'.webp"><div class="lv lv'+s.stars+'">'+s.lv+'</div><div class="pay"><span class="coin">x'+s.coin.toFixed(1)+'</span></div>'+
    '<div class="stx"><div class="sh"><b>'+s.n+'</b>'+stars(s.stars)+'</div><small>'+s.loc+(b?' · 최고 '+fmt(b):'')+'</small><p>'+(u?s.desc:'🔒 '+SPOTS[i-1].n+'에서 한 판에 '+fmt(s.need)+'점 · 보상 '+fmt(s.prize)+' 코인')+'</p></div></button>'; }).join('');
  $('bPlay').textContent=spotById(save.spot).n+'에서 파도 타기'; }
$('slist').onclick=e=>{ const b=e.target.closest('.spot'); if(!b) return; const i=SPOTS.findIndex(s=>s.id===b.dataset.s); if(!save.spots.includes(SPOTS[i].id)) return toast(SPOTS[i-1].n+'에서 '+fmt(SPOTS[i].need)+'점을 넘기면 열려요'); save.spot=SPOTS[i].id; store(save); const y=$('slist').scrollTop; renderSpots(); $('slist').scrollTop=y; };
$('bPlay').onclick=()=>startRun(cur,true); $('bSBack').onclick=()=>{showScr('select');refresh();};
function applySpot(s){ game.spot=s; const U=W.ocean.U; U.HOR.value.set(...s.sky[0]); U.uZen.value.set(...s.sky[1]); U.uGrade.value.set(s.sky[2],s.sky[3]); U.uLight.value.set(...s.light);
  U.uDeep.value.set(...s.deep); U.uMid.value.set(...s.mid); U.uGlow.value.set(...s.glow); U.uWx.value.set(1+(s.storm||0)*2.5+(s.stars-1)*0.15,0); W.spray.mat.uniforms.uLight.value.set(...s.light); sunL.color.setHex(s.sun); sunL.intensity=s.storm?1.6:2.4; W.coast.set(s); }
function showScr(id){ if(typeof boardShop!=='undefined'&&boardShop&&boardShop.isOpen)boardShop.close(); screen=id; edgeColor(id); for(const s of ['title','select','spots','hud']) $(s).classList.toggle('on',s===id); if(id==='title') refreshTitle(); }
let tt; function toast(m){ $('toast').textContent=m; $('toast').classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>$('toast').classList.remove('on'),2000); }
function refreshTitle(){ updateMissionDots(); const b=Math.max(0,...Object.values(save.best)); $('tbest').innerHTML=(save.m&&save.m.title?'<span class="ttag">🏅 '+save.m.title+'</span><br>':'')+(b?'최고 기록 '+fmt(b)+'점 · ':'')+'<span class="coin">'+fmt(save.coins)+'</span>'+(shopLeft(save).some(x=>x.o.price<=save.coins)?'<br><span style="color:var(--gold);font-weight:800">👗 살 수 있는 의상이 있어요!</span>':''); }
const isUn=c=>save.unlocked.includes(c.id), wear=c=>save.wear[c.id]||0, owns=(c,i)=>i===0||(save.owned[c.id]||[]).includes(i);
// v5.3: a premium micro bikini is owned if bought before v5.3 (grandfathered) or if its premium mission is complete
const premOpen=(c,i)=>{ const q=PREM[c.id]; if(!q||q.i!==i) return false; const m=ALL.find(x=>x.id===q.m); return !!m&&save.done.includes(m.id); };
const owns0=owns; const ownsP=(c,i)=>owns0(c,i)||premOpen(c,i);
const premM=c=>{ const q=PREM[c.id]; return q&&ALL.find(x=>x.id===q.m); };
const M=id=>MISSIONS.find(m=>m.id===id), mtxt=m=>m.k==='combo'?(save.prog[m.id]||0)+'/'+m.goal:fmt(Math.min(m.goal,save.prog[m.id]||0))+'/'+fmt(m.goal);
function refresh(){
  const ch=CHARS[cur], un=isUn(ch), ci=mode==='shop'?prev:wear(ch); document.documentElement.style.setProperty('--ac',ch.color);
  $$('.coins').forEach(e=>e.textContent=fmt(save.coins));
  const sc0=$('cards').scrollLeft;
  $('cards').innerHTML=CHARS.map((c,i)=>{ const u=isUn(c); const lock=!u?'<div class="locki">🔒'+c.need.map(n=>'<i>'+M(n).s+'</i>').join('')+'</div>':'';
    return '<button class="card'+(i===cur?' sel':'')+(u||readyToHire(save,i)?'':' sil')+'" style="--c:'+c.color+'" data-i="'+i+'"><img alt="" src="'+purl(c,u?wear(c):0)+'">'+lock+(u&&c.cos.some((o,j)=>!ownsP(c,j)&&o.price<=save.coins)?'<i class="new"></i>':'')+'<span>'+(u?c.name:readyToHire(save,i)?c.name+' 영입':'???')+'</span></button>'; }).join('');
  { const cc=$('cards'); cc.scrollLeft=sc0; if(cc._c!==cur){ cc._c=cur; const el=cc.children[cur]; cc.scrollLeft=el.offsetLeft-cc.clientWidth/2+el.clientWidth/2; } }
  const hire=readyToHire(save,cur), shown=un||hire; const hasArt=ci===0||!!portraits[ch.id+ci]; const th=thumbs[ch.id+ci];
  $('select').classList.toggle('shopping',mode==='shop'); $('select').classList.toggle('hero',true); $('select').classList.toggle('ins',false); // v4.2b: menus always show the portrait
  $('portrait').className='portrait'+(shown?'':' sil'); const src=purl(ch,un?ci:0); if($('pimg').getAttribute('src')!==src){ const pi=$('pimg'); pi.src=src; pi.classList.remove('in'); void pi.offsetWidth; pi.classList.add('in'); $('herobg').style.backgroundImage='url('+src+')'; } $('herobg').style.display=shown?'':'none';
  if(th&&!hasArt){ $('iimg').src=th; $('iname').textContent=ch.cos[ci].n; }
  $('hname').textContent=shown?ch.name:'잠긴 라이더'; $('pname').textContent=ch.name; $('hrole').textContent=ch.role; $('hbest').textContent=un&&save.best[ch.id]?'최고 '+fmt(save.best[ch.id]):'';
  $('bZoom').textContent=view3d?'📷 프로필 보기':'🔄 3D 보기';
  $('cname').textContent=un?ch.name:'잠긴 라이더'; $('crole').textContent=ch.role; $('cbest').textContent=un&&save.best[ch.id]?'최고 '+fmt(save.best[ch.id]):'';
  if(hire) $('hbest').textContent='영입할 수 있어요!';
  $('cdesc').textContent=shown?ch.desc:'미션을 달성해 새 라이더를 영입하세요.';
  $('stats').innerHTML=STAT_NAMES.map(([k,n])=>'<div class="stat"><label>'+n+'</label><div><i style="width:'+ch.st[k]*10+'%"></i></div><u>'+ch.st[k]+'</u></div>').join('');
  $('stats').style.display=(!un&&innerHeight<900&&innerWidth<innerHeight)?'none':'';
  $('need').style.display=un?'none':''; $('need').innerHTML=un?'':(ch.price?'<div class="'+(save.coins>=ch.price?'ok':'')+'"><span>영입 비용</span><span class="coin">'+fmt(ch.price)+'</span></div>':'')+(isUn(CHARS[cur-1])?'':'<div><span>먼저 앞 라이더를 해금하세요</span></div>')+ch.need.map(n=>{const m=M(n),d=save.done.includes(n);return '<div class="'+(d?'ok':'')+'"><span>'+(d?'✓ ':'')+m.t+'</span><span>'+mtxt(m)+'</span></div>';}).join('');
  $('selBody').style.display=mode==='shop'?'none':''; $('shopBody').style.display=mode==='shop'?'':'none'; $('selT').textContent=mode==='shop'?'의상 상점':'라이더 선택';
  $('bShop').disabled=!un; const can=un?ch.cos.filter((o,j)=>!ownsP(ch,j)&&!o.prem&&o.price<=save.coins).length:0; $('bShop').innerHTML='👗 의상 상점'+(can?'<span class="badge">살 수 있어요 '+can+'</span>':''); $('bZoom').style.visibility=un?'':'hidden';
  const go=$('bGo');
  if(mode==='shop'){ $('items').innerHTML=ch.cos.map((o,i)=>{ if(o.excl&&!ownsP(ch,i)) return ''; const pm=o.prem&&!o.excl; const locked=pm&&!ownsP(ch,i); const m=pm?premM(ch):null;
      const badge=pm?'<em class="pg">👑 프리미엄 · 미션 보상</em>':(o.micro?'<em>★ 프리미엄</em>':'');
      const st=wear(ch)===i?'<span class="ok">착용 중</span>':o.excl?'<span class="ok">미션 보상</span>':ownsP(ch,i)?(pm&&!(save.owned[ch.id]||[]).includes(i)?'<span class="ok">미션 달성 · 보유</span>':'보유'):locked?'🔒 미션 달성 시 해금':('<span class="coin'+(o.price<=save.coins?' can':'')+'">'+fmt(o.price)+'</span>');
      const req=locked&&m?'<small class="preq">'+m.t.replace('[프리미엄] ','')+'<br>진행 '+progText(progress(save,m),m)+'</small>':'';
      return '<button class="item'+(i===prev?' sel':'')+(o.micro?' prem':'')+(locked?' plock':'')+'" data-i="'+i+'"><img alt="" src="'+turl(ch,i)+'"><div>'+badge+'<b>'+o.n+'</b>'+(o.excl?'<em class="ex">★ 미션 한정</em>':'')+'<small>'+st+'</small>'+req+'</div></button>'; }).join('');
    const o=ch.cos[prev]; const plock=o.prem&&!o.excl&&!ownsP(ch,prev);
    go.disabled=wear(ch)===prev||plock; go.textContent=wear(ch)===prev?'착용 중':plock?'🔒 프리미엄 · 미션 보상 (코인 구매 불가)':ownsP(ch,prev)?'착용하기':(save.coins>=o.price?fmt(o.price)+' 코인으로 구매':fmt(o.price-save.coins)+' 코인이 더 필요해요 ('+fmt(save.coins)+'/'+fmt(o.price)+')'); $('note').textContent=o.prem&&!o.excl?'마이크로 비키니는 프리미엄 미션을 성공하면 받아요':'파도 위 코인과 점수·트릭 보너스로 모아요'; }
  else if(hire){ go.disabled=false; go.textContent=save.coins>=ch.price?fmt(ch.price)+' 코인으로 영입':fmt(ch.price-save.coins)+' 코인이 더 필요해요 ('+fmt(save.coins)+'/'+fmt(ch.price)+')'; $('note').textContent=''; }
  else { go.disabled=!un||!chars[ch.id]; go.textContent=!un?'🔒 잠김':chars[ch.id]?'다음 · 서핑 장소 선택':'불러오는 중…'; $('note').textContent=''; }
  standOn(ch,ci,!un); layoutSel();
}
async function pick(i){ cur=i; prev=wear(CHARS[i]); const ch=CHARS[i]; if(isUn(ch)){save.sel=ch.id;store(save);} idle=3; refresh();
  if(!chars[ch.id]){ if(sCur){turn.remove(sCur.group);sCur=null;} if(sBoard){turn.remove(sBoard);sBoard=null;} try{await getChar(ch.id);}catch(e){toast('불러오지 못했어요');return;} }
  await drain(); bakePortrait(ch); if(cur===i) refresh(); }
$('cards').onclick=e=>{const b=e.target.closest('.card'); if(!b) return; const i=+b.dataset.i; if(mode==='shop'&&!isUn(CHARS[i])) return toast('잠긴 라이더예요'); pick(i);};
$('items').onclick=e=>{const b=e.target.closest('.item'); if(b){prev=+b.dataset.i;refresh();}};
$('portrait').onclick=()=>{ if(view3d){view3d=false;refresh();} };
$('bZoom').onclick=()=>{view3d=false;rot=0.3;idle=4;refresh();}; $('inset').onclick=()=>{view3d=false;rot=0.3;idle=4;refresh();};
$('bShop').onclick=()=>{mode='shop';view3d=false;rot=0.3;prev=wear(CHARS[cur]);refresh();};
$('bBack').onclick=()=>{ if(mode==='shop'){mode='select';view3d=false;refresh();} else showScr('title'); };
$('bStart').onclick=()=>openSelect();
function openSelect(i){ mode='select'; view3d=false; showScr('select'); pick(i??Math.max(0,CHARS.findIndex(c=>c.id===save.sel))); }
$('bGo').onclick=()=>{ const ch=CHARS[cur];
  if(mode==='select') { if(isUn(ch)) return openSpots(); if(!readyToHire(save,cur)) return; if(save.coins<ch.price) return toast('코인이 '+fmt(ch.price-save.coins)+'개 부족해요'); save.coins-=ch.price; save.unlocked.push(ch.id); save.sel=ch.id; store(save); sfx.buy(); refresh(); reveal([ch],refresh); return; }
  const o=ch.cos[prev]; if(!ownsP(ch,prev)&&o.prem&&!o.excl) return toast('프리미엄 미션을 성공하면 받을 수 있어요'); if(!ownsP(ch,prev)){ if(save.coins<o.price) return toast('코인이 '+(o.price-save.coins)+'개 부족해요'); save.coins-=o.price; (save.owned[ch.id]=save.owned[ch.id]||[]).push(prev); sfx.buy(); toast(o.n+' 구매 완료!'); }
  save.wear[ch.id]=prev; store(save); refresh(); };

const boardShop=createBoardShop({renderer,studio,save,store,toast,sfx,syncDone:syncBoardMissions,
 onClose:()=>{if(screen==='select')refresh();else if(screen==='title')refreshTitle();},
 onOutfits:()=>{
   if(screen!=='select')openSelect();
   const ch=CHARS[cur];
   if(!isUn(ch)){mode='select';refresh();toast('잠긴 라이더예요');return;}
   mode='shop';view3d=false;rot=0.3;prev=wear(ch);refresh();
 }});
$('bBoards').onclick=()=>boardShop.open();
$('bTitleBoards').onclick=()=>boardShop.open();
$('bShopBoards').onclick=()=>boardShop.open();

// studio drag
{ let drag=null; const st=$('stage'); st.onpointerdown=e=>{drag={x:e.clientX};rotV=0;st.setPointerCapture(e.pointerId);}; st.onpointermove=e=>{ if(!drag) return; const d=(e.clientX-drag.x)*0.012; drag.x=e.clientX; rot+=d; rotV=d*40; idle=4;}; st.onpointerup=st.onpointercancel=()=>{drag=null;}; }

// modals
function modal(h,cls){ const bx=$('mbox'); bx.className='box'+(cls?' '+cls:''); bx.innerHTML=h; bx.scrollTop=0;
  // body scrolls, footer stays pinned below it
  const f=bx.querySelector('.stickyr'); if(f){ const body=document.createElement('div'); body.className='mbody'; while(bx.firstChild!==f) body.appendChild(bx.firstChild); bx.prepend(body); f.className='rfoot'; bx.classList.add('split'); }
  $('modal').classList.add('on'); }
function closeModal(){ $('modal').classList.remove('on'); }
const closeB='<div class="stickyr"><button class="btn sub" data-close>닫기</button></div>';
const tbl=(t,rows)=>'<div class="tl"><h3>'+t+'</h3>'+rows.map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'</div>';
const stickC='<div class="stickyr"><button class="btn" data-close>닫기</button></div>';
const trickList=()=>
 tbl('공중 기술 · 버튼',[['스핀: 360. 꾹 누르면 540·720·900','스핀'],['백플립 · 프론트플립 · 로데오 플립','플립'],['슈퍼맨 · 알리웁 · 쇼빗','스페셜'],['인디 · 메소드 · 뮤트 그랩 · 백 아치 에어 (안전, 꾹 누르면 롱)','그랩']])+
 tbl('공중 기술 · 스와이프',Object.values(TRICKS).filter(t=>t.how).map(t=>[t.n,t.how]))+
 tbl('파도 위 기술',[['파도 위쪽: 스냅 · 플로터 · 레이백','보라 버튼'],['파도 중간: 컷백 · 360 슬라이드','보라 버튼'],['파도 아래쪽: 라운드하우스 컷백 · 소울 아치','보라 버튼'],['파워 카빙','크게 한 번 턴'],['리엔트리','꼭대기에서 급반전'],['튜브 라이드 (스톨로 더 깊게)','튜브 아래쪽'],['클로즈아웃 돌파','점프·플로터'],['추격 탈출','끝까지 도망']])+
 tbl('점수 팁',[['매번 다른 기술을 쓰세요. 같은 기술을 반복하면 점수가 줄어요','다양성'],['기술을 이어 가면 배수 최대 x10','콤보'],[COMBOS.map(c=>c.n).join(', '),'이름 콤보']]);

// ---------- v4.4 mission board ----------
let mtab='daily';
const mfmt=n=>Math.floor(n).toLocaleString('ko-KR');
const unitOf=m=>({time:'초',tube:'초',clean:'초',sweet:'초',drag:'초',pocket:'초',spotTime:'초',dist:'m',totalDist:'m',totalTime:'초',score:'점',spotScore:'점',riderScore:'점'}[m.k]||'');
function progText(v,m){ const u=unitOf(m); const f=n=>m.k==='totalDist'||m.k==='dist'?mfmt(n):mfmt(n); return f(v)+u+' / '+f(m.goal)+u; }
function rewardHtml(m){ return '<span class="mrw"><span class="coin">'+mfmt(m.reward)+'</span></span>'; }
function cosHtml(m){ const x0=m.outfit&&EXCL.find(e=>e.excl===m.outfit), x=x0&&CHARS.some(c=>c.id===x0.rider)?x0:null; if(!m.title&&!x) return ''; return '<div class="mcos">'+(m.title?'🏅 칭호 「'+m.title+'」':'')+(m.title&&x?' · ':'')+(x?'👗 '+CHARS.find(c=>c.id===x.rider).name+' 전용 「'+x.n+'」':'')+'</div>'; }
function missionRow(m,st){ // st: prog value, done, claimed, locked
  const v=Math.min(m.goal,st.v), pct=Math.round(v/m.goal*100);
  const cls='mis'+(st.claimed?' done':st.done?' claim':'')+(st.locked?' lock':'');
  const btn=st.claimed?'<span class="mstate">✓ 받음</span>':st.done?'<button class="btn claimb" data-claim="'+m.id+'">받기</button>':st.locked?'<span class="mstate">🔒</span>':'<span class="mstate">'+pct+'%</span>';
  const tier=m.prev?'<em class="tier">다음 단계</em>':'';
  return '<div class="'+cls+'" data-mid="'+m.id+'"><div class="mm"><div class="mt"><span>'+(st.claimed?'✓ ':'')+m.t+tier+'</span>'+rewardHtml(m)+'</div>'+
    cosHtml(m)+'<div class="bar"><i style="width:'+(st.locked?0:pct)+'%"></i></div><small><span>'+(st.locked?'이전 미션을 완료하면 열려요':st.done&&!st.claimed?'완료! 보상을 받으세요':progText(v,m))+'</span></small></div>'+btn+'</div>'; }
function stateOf(m){ const locked=!unlockedChain(save,m)&&!save.done.includes(m.id); return {v:progress(save,m),done:save.done.includes(m.id),claimed:isClaimed(save,m),locked}; }
const sortRows=list=>list.map(m=>[m,stateOf(m)]).sort((a,b)=>{ const r=x=>x[1].done&&!x[1].claimed?0:x[1].locked?3:x[1].claimed?2:1; return r(a)-r(b); });
function dailyHtml(){
  refreshDaily(save); const m=save.m, d=m.daily, st=m.streak;
  const today=new Date(); const ds=(today.getMonth()+1)+'월 '+today.getDate()+'일';
  const rows=d.ids.map(id=>{ const dm=DAILY_POOL.find(x=>x.id===id); const done=d.done.includes(id), claimed=d.claimed.includes(id), v=Math.min(dm.goal,d.prog[id]||0);
    return missionRow(dm,{v,done,claimed,locked:false}); }).join('');
  const allClaimed=d.claimed.length>=3;
  const bonus='<div class="mbox2'+(d.bonus?' done':allClaimed?' claim':'')+'"><div><b>🎁 오늘의 미션 3개 모두 완료</b><small>'+d.claimed.length+' / 3 받음 · 보너스 <span class="coin">'+DAILY_ALL_BONUS+'</span></small></div>'+
    (d.bonus?'<span class="mstate">✓ 받음</span>':allClaimed?'<button class="btn claimb" data-mbonus="1">상자 열기</button>':'<span class="mstate">'+d.claimed.length+'/3</span>')+'</div>';
  const day=((Math.max(1,st.n)-1)%7)+1, got=st.claimed===st.last;
  const streak='<div class="mbox2 streak'+(got?' done':' claim')+'"><div><b>🔥 연속 접속 '+st.n+'일째</b><div class="sdots">'+STREAK_REWARD.map((c,i)=>'<i class="'+(i<day?'on':'')+(i===6?' big':'')+'">'+(i===6?'🎁':i+1)+'<small>'+c+'</small></i>').join('')+'</div></div>'+
    (got?'<span class="mstate">✓ 오늘 받음</span>':'<button class="btn claimb" data-mstreak="1">'+STREAK_REWARD[day-1]+' 받기</button>')+'</div>';
  return '<div class="lead">'+ds+'의 일일 미션이에요. 매일 자정(현지 시간)에 새로운 미션 3개로 바뀌어요.</div>'+streak+rows+bonus; }
function chestHtml(){ const n=save.m.claimed.length, k=n%CHEST_EVERY, ready=chestReady(save);
  return '<div class="mbox2 chest'+(ready?' claim':'')+'"><div><b>🧰 보너스 상자</b><small>미션 보상 '+CHEST_EVERY+'개마다 열려요 · '+(ready?'상자가 준비됐어요!':k+' / '+CHEST_EVERY)+' · <span class="coin">'+CHEST_REWARD+'</span></small></div>'+
    (ready?'<button class="btn claimb" data-mchest="1">상자 열기</button>':'<span class="mstate">'+k+'/'+CHEST_EVERY+'</span>')+'</div>'; }
function titleHtml(){ const t=save.m.titles; if(!t.length) return '';
  return '<div class="titles"><small>칭호</small><button class="tt'+(save.m.title?'':' sel')+'" data-title="">없음</button>'+t.map(x=>'<button class="tt'+(save.m.title===x?' sel':'')+'" data-title="'+x+'">'+x+'</button>').join('')+'</div>'; }
function missionsHtml(){
  refreshDaily(save); if(syncDone(save).length) store(save);
  const cnt=c=>{ if(c==='daily'){ const d=save.m.daily; return d.done.filter(x=>!d.claimed.includes(x)).length+(!d.bonus&&d.claimed.length>=3?1:0)+(save.m.streak.claimed!==save.m.streak.last?1:0); } return ALL.filter(m=>m.cat===c&&save.done.includes(m.id)&&!isClaimed(save,m)).length; };
  const tabs='<div class="mtabs">'+CATS.map(([c,n])=>{ const k=cnt(c); return '<button data-mtab="'+c+'" class="'+(mtab===c?'sel':'')+'">'+n+(k?'<i>'+k+'</i>':'')+'</button>'; }).join('')+'</div>';
  let body;
  if(mtab==='daily') body=dailyHtml();
  else { const list=ALL.filter(m=>m.cat===mtab); const doneN=list.filter(m=>isClaimed(save,m)).length;
    const lead={rider:'미션을 달성하면 새 라이더를 차례로 영입할 수 있어요.',run:'한 판 안의 목표예요. 완료하면 더 어려운 다음 단계가 열려요.',spot:'장소마다 점수와 라이딩 시간 미션이 있어요.',crew:'여성 라이더와 함께 달려 보세요.',collect:'라이더·의상·장소를 모으면 한정 컬러와 칭호를 받아요.',life:'오래 플레이할수록 쌓이는 누적 기록이에요.'}[mtab]||'';
    body='<div class="lead">'+lead+' <b>'+doneN+' / '+list.length+'</b></div>'+sortRows(list).map(([m,st])=>missionRow(m,st)).join(''); }
  const n=claimable(save);
  return '<div class="mhead"><h2>미션</h2><span class="pill glass coin coins">'+mfmt(save.coins)+'</span></div>'+tabs+chestHtml()+titleHtml()+body+
    '<div class="stickyr"><div class="row">'+(n?'<button class="btn" data-mclaimall="1">🎁 모두 받기 ('+n+')</button>':'')+'<button class="btn sub" data-close>'+(onResult()?'결과로':'닫기')+'</button></div></div>'; }
// v4.6: the finished run's result stays available behind the mission board
let lastRes=null, resRun=-1;
const onResult=()=>screen==='hud'&&!!game&&game.ended&&!!lastRes&&resRun===game.runId;
function openMissions(tab){ if(tab) mtab=tab; mstack='missions'; modal(missionsHtml(),'missions'); updateMissionDots(); }
function refreshMissions(){ if(mstack!=='missions'||!$('modal').classList.contains('on')) return; const y=$('mbox').querySelector('.mbody')?.scrollTop||0; modal(missionsHtml(),'missions'); const b=$('mbox').querySelector('.mbody'); if(b) b.scrollTop=y; }
function updateMissionDots(){ const n=claimable(save); document.querySelectorAll('[data-open="missions"]').forEach(b=>{ let d=b.querySelector('.mdot'); if(n&&!d){ d=document.createElement('i'); d.className='mdot'; b.appendChild(d);} if(d){ if(n) d.textContent=n; else d.remove(); } b.classList.toggle('hasdot',!!n); }); }
// claim effect: coins burst from the button
function coinBurst(el,coins,extra){ const fx=document.createElement('div'); fx.className='cfx'; const r=el?el.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};
  const cx=r.left+r.width/2, cy=r.top+r.height/2; fx.style.left=cx+'px'; fx.style.top=cy+'px';
  let h='<b class="cgain">+'+mfmt(coins)+' <span class="coin"></span></b>'+(extra?'<em>'+extra+'</em>':'');
  for(let i=0;i<14;i++){ const a=Math.random()*Math.PI*2, dd=60+Math.random()*90; h+='<i style="--x:'+Math.round(Math.cos(a)*dd)+'px;--y:'+Math.round(Math.sin(a)*dd-40)+'px;animation-delay:'+(Math.random()*0.12).toFixed(2)+'s"></i>'; }
  fx.innerHTML=h; document.body.appendChild(fx); setTimeout(()=>fx.remove(),1500);
  document.querySelectorAll('.coins').forEach(e=>{ e.classList.remove('cbump'); void e.offsetWidth; e.classList.add('cbump'); }); }
function afterClaim(){ refreshMissions(); updateMissionDots(); refreshTitle(); $$('.coins').forEach(e=>e.textContent=fmt(save.coins)); if(screen==='select') refresh(); }
function doClaim(id,el){ const g=claim(save,id); if(!g) return; store(save); sfx.coin(); setTimeout(()=>sfx.coin(),90); setTimeout(()=>sfx.good(6),180);
  coinBurst(el,g.coins,(g.title?'🏅 칭호 「'+g.title+'」 획득!':'')+(g.outfit?'👗 '+g.outfit.n+' 해금!':'')); afterClaim(); }
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-mtab],[data-claim],[data-mbonus],[data-mstreak],[data-mchest],[data-mclaimall],[data-title],[data-mgo]'); if(!t) return;
  e.stopPropagation();
  try{ missionClick(t); }catch(err){ logErr(err); store(save); toast('보상을 처리하지 못했어요. 다시 시도해 주세요'); try{ refreshMissions(); }catch(e2){ logErr(e2); dismissModal(); } }
},true);
function missionClick(t){
  if(t.dataset.mtab){ mtab=t.dataset.mtab; refreshMissions(); const b=$('mbox').querySelector('.mbody'); if(b) b.scrollTop=0; return; }
  if(t.dataset.claim) return doClaim(t.dataset.claim,t);
  if(t.dataset.mbonus){ const g=claimDailyBonus(save); if(g){ store(save); sfx.unlock(); coinBurst(t,g.coins,'🎁 오늘의 미션 모두 완료!'); afterClaim(); } return; }
  if(t.dataset.mstreak){ const g=claimStreak(save); if(g){ store(save); sfx.coin(); coinBurst(t,g.coins,'🔥 연속 접속 '+g.day+'일째'); afterClaim(); } return; }
  if(t.dataset.mchest){ const g=claimChest(save); if(g){ store(save); sfx.unlock(); coinBurst(t,g.coins,'🧰 보너스 상자!'); afterClaim(); } return; }
  if(t.dataset.mclaimall){ let sum=0, extra=[];
    for(let pass=0;pass<20;pass++){ let n=0; for(const m of ALL) if(save.done.includes(m.id)&&!isClaimed(save,m)){ const g=claim(save,m.id); if(g){ n++; sum+=g.coins; if(g.title) extra.push('🏅 '+g.title); if(g.outfit) extra.push('👗 '+g.outfit.n); } } if(!n||!syncDone(save).length) break; } // claiming can complete 'claims made' missions
    const d=save.m.daily; for(const id of [...d.done]) if(!d.claimed.includes(id)){ const g=claim(save,id); if(g) sum+=g.coins; }
    const b=claimDailyBonus(save); if(b) sum+=b.coins; const s2=claimStreak(save); if(s2) sum+=s2.coins; while(chestReady(save)){ const c=claimChest(save); if(!c) break; sum+=c.coins; extra.push('🧰 보너스 상자'); }
    store(save); sfx.unlock(); coinBurst(t,sum,extra.length>3?extra.slice(0,3).join(' · ')+' 외 '+(extra.length-3)+'개':extra.join(' · ')); afterClaim(); return; }
  if(t.dataset.title!==undefined){ save.m.title=t.dataset.title; store(save); refreshMissions(); refreshTitle(); return; }
  if(t.dataset.mgo){ if(lastRes){ const rb=$('mbox').querySelector('.rbody'); lastRes.y=rb?rb.scrollTop:0; lastRes.c0=save.coins; } paused=false; openMissions(firstClaimTab()); return; }
}
function firstClaimTab(){ const d=save.m.daily; if(d.done.some(x=>!d.claimed.includes(x))||(!d.bonus&&d.claimed.length>=3)) return 'daily'; const m=ALL.find(m=>save.done.includes(m.id)&&!isClaimed(save,m)); return m?m.cat:'daily'; }
// closing any modal: never leave the player on a finished run with nothing to press
function dismissModal(){ if(paused){mstack=mstack==='tricks'&&inTut?'tut':'pause';modal(MODALS[mstack]()); return; }
  if(screen==='hud'&&game&&game.ended){ if(onResult()) showResult(); else leaveRun(); return; } mstack=''; closeModal(); }
function leaveRun(){ lastRes=null; mstack=''; paused=false; inTut=false; revQ=[]; revDone=null; revT.forEach(clearTimeout); $('reveal').className='scr'; closeModal(); try{ endStick(); clearCut(); game.stop(); }catch(e){ logErr(e); } try{ openSelect(cur); }catch(e){ logErr(e); showScr('title'); } }
// in-run mission toast
let seenLive=new Set(), toastQ=[], toastBusy=false, liveT=0;
function missionToast(m){ toastQ.push(m); if(!toastBusy) nextToast(); }
function nextToast(){ const m=toastQ.shift(); const el=$('mtoast'); if(!m){ toastBusy=false; return; } toastBusy=true;
  el.innerHTML='<b>🎯 '+(m.cat==='daily'?'일일 ':'')+'미션 완료!</b><span>'+m.t+'</span><small>보상 <span class="coin">'+m.reward+'</span> · 미션에서 받기</small>'; el.classList.add('on');
  setTimeout(()=>{ el.classList.remove('on'); setTimeout(nextToast,350); },2600); }
function liveMissions(){ if(screen!=='hud'||!game||game.ended||paused) return; const now=performance.now(); if(now-liveT<500) return; liveT=now;
  for(const m of liveCheck(save,game,game.ch.id,game.spot,seenLive)) missionToast(m); }

const MODALS={
 missions:()=>missionsHtml(),
 help:()=>'<h2>조작법</h2>'+tbl('기본',[['위(왼쪽)로 오르고 아래(오른쪽)로 내려가요','드래그'],['위아래로 오르내리면 빨라져요','펌핑'],['속도 게이지가 흰 선을 넘으면','점프'],['빨간 점선 기술은 착지에 실패하면 -'+EN.fall+'⚡. 그랩과 슈퍼맨은 안전','주의'],['⚠ 장애물에 부딪히면 에너지가 깎여요 (해초·부유물 -8 ~ 바위 -30)','장애물'],['바짝 피하거나, 점프해 트릭을 쓰며 넘으면 점수와 에너지 보너스','회피'],['에너지가 0이 되면 끝. 오래 탈수록, 어려운 곳일수록 빨리 줄어요','⚡ 에너지'],['큰 트릭일수록 많이 충전. 콤보·튜브·⚡ 아이템으로도 채워요','충전'],['속도를 내서 파워존을 따라가면 조금씩 충전돼요 (HUD에 ⚡ 파워존 표시)','파워존'],['코인 + 점수·트릭 보너스로 의상을 사요','코인'],['어려운 장소일수록 코인 배수가 커요','장소'],['왼쪽을 터치하면 그 자리에 5시~11시 조이스틱이 나타나요. 11시로 밀면 립 쪽, 8시는 트림, 5시로 밀면 바텀 쪽','조이스틱'],['튜브 안에서는 포켓 밸런스 게이지의 초록 구간에 머무르세요. 너무 깊으면 클로즈아웃, 너무 얕으면 튜브가 일찍 끝나요. 초록 구간에 오래 있을수록 튜브 배수가 올라가요','튜브 밸런스'],['튜브 안에서 보라 버튼(손 짚기)을 꾹 누르면 벽에 손을 짚고 깊숙이 들어가요. 진주(코인 3개 + 에너지)를 모으고, 구간 끝까지 버티면 스핏 탈출 보너스!','튜브 기술'],['한 판은 여러 파도로 이어져요. 잘 탈수록 파도가 길어지고, 파도 사이에는 에너지가 천천히 줄어요','파도 세트'],['착지 게이지의 초록에서 착지 버튼이나 화면을 누르면 퍼펙트, 노랑은 불완전 착지, 빨강이나 누르지 않으면 넘어져요','에어 착지'],['다음 파도가 오면 막대가 초록 구간에 닿을 때 테이크오프 버튼! 퍼펙트면 가속·점수·에너지 보너스와 함께 콤보가 이어져요','테이크오프'],['가끔 오는 세트 웨이브는 더 크고 점수 배수가 높아요','세트 웨이브'],['흰 물살·클로즈아웃에 걸리면 에너지가 줄어요. 어려운 곳일수록 많이 줄어요','위험']])+trickList()+tbl('키보드',[['조향','방향키/WASD'],['점프 · 파도 기술','Space · E/F'],['스핀 · 플립 · 그랩 · 스페셜','J · K · L · I'],['일시정지','Esc']])+stickC,
 tricks:()=>'<h2>기술 목록</h2>'+trickList()+stickC,
 tut:()=>'<h2>파도 타기 가이드</h2><div class="lead">⚡ 에너지가 다 닳기 전까지 달리세요. 트릭과 튜브로 충전하고, ⚠ 장애물은 피하세요.</div>'+tbl('딱 네 가지만 기억하세요',[[isTouch?'화면을 위아래로 끌어 속도 올리기':'↑↓ 키로 오르내리며 속도 올리기','1 펌핑'],['보라 버튼으로 파도 위 기술 쓰기','2 기술'],['속도계가 주황색이면 점프! 꾹 누르면 더 돌아요','3 에어'],['튜브를 만나면 아래쪽에서 버티고, 게이지를 초록 구간에 맞춰요','4 튜브']])+'<p class="help" style="margin-top:8px">파도가 끝나면 다음 파도가 와요. 초록 구간에서 테이크오프! 다른 기술을 골고루 이으면 점수가 커져요. 전체 목록은 일시정지 메뉴에 있어요.</p><div class="stickyr"><div class="row"><button class="btn sub" data-open="tricks">기술 목록</button><button class="btn" data-a="resume" id="bTut">출발!</button></div></div>',
 options:()=>{ const seg=(k,o)=>'<div class="seg">'+o.map(([v,n])=>'<button data-k="'+k+'" data-v="'+v+'" class="'+(String(save[k])===String(v)?'sel':'')+'">'+n+'</button>').join('')+'</div>';
   return '<h2>설정</h2><div class="opt">화질'+seg('q',[['auto','자동'],['high','높음'],['mid','중간'],['low','낮음']])+'</div><div class="opt">소리<input type="range" min="0" max="1" step="0.05" value="'+save.vol+'" id="vol"></div><div class="opt">배경 음악'+seg('music',[[true,'켜기'],[false,'끄기']])+'</div><div class="opt">기술 클로즈업'+seg('closeup',[[true,'켜기'],[false,'끄기']])+'</div><div class="opt">박자 소리'+seg('beat',[[true,'켜기'],[false,'끄기']])+'</div><div class="opt" style="border:0"><span style="opacity:.6;font-size:12px">현재 화질: '+['낮음','중간','높음'][tier]+'</span><a href="CREDITS.txt" target="_blank" rel="noopener" style="color:#9fe;font-size:12px">제작 정보</a></div><div style="opacity:.55;font-size:11px;text-align:center;margin:-4px 0 10px">Characters created with MetaHuman (Epic Games)</div>'+closeB; },
 pause:()=>'<h2>일시정지</h2><div class="lead">'+game.spot.n+' · '+'★'.repeat(game.spot.stars)+' '+game.spot.lv+'</div><div style="display:grid;gap:8px"><button class="btn" data-a="resume">계속하기</button><button class="btn sub" data-open="tricks">📖 기술 목록</button><button class="btn sub" data-a="retry">다시 하기</button><button class="btn sub" data-a="spots">장소 바꾸기</button><button class="btn sub" data-open="options">설정</button><button class="btn sub" data-a="quit">그만두기</button></div>'};
let mstack='';
document.addEventListener('click',e=>{ const o=e.target.closest('[data-open]'); if(o){ mstack=o.dataset.open; if(mstack==='missions'){ const d=save.m.daily; mtab=(d.done.some(x=>!d.claimed.includes(x))||(!d.bonus&&d.claimed.length>=3)||save.m.streak.claimed!==save.m.streak.last)?'daily':(ALL.some(m=>save.done.includes(m.id)&&!isClaimed(save,m))?(ALL.find(m=>save.done.includes(m.id)&&!isClaimed(save,m)).cat):'daily'); } return modal(MODALS[mstack]()); }
  if(e.target.closest('[data-close]')){ dismissModal(); return; }
  const sg=e.target.closest('[data-k]'); if(sg){ const k=sg.dataset.k,v=sg.dataset.v; save[k]=v==='true'?true:v==='false'?false:v; store(save); if(k==='q') applyQ(); if(k==='music') audio.setMusic(save.music); if(k==='closeup') game.closeupOn=save.closeup!==false; if(k==='beat') game.beatOn=save.beat!==false; return modal(MODALS.options()); }
  const a=e.target.closest('[data-a]'); if(a){ const k=a.dataset.a; if(k==='resume'&&game&&game.ended){ dismissModal(); return; } if(k!=='resume') lastRes=null; mstack=''; closeModal(); paused=false; if(inTut){inTut=false;save.tut=1;store(save);firstHint();} if(k==='shop'){ game.stop(); const i=+a.dataset.c; openSelect(i); mode='shop'; view3d=true; rot=0.3; prev=+a.dataset.i; refresh(); return; } if(k==='spot'){ game.stop(); save.spot=a.dataset.s; store(save); openSpots(); return; } if(k==='hire'){ game.stop(); openSelect(+a.dataset.c); return; } if(k==='spots'){ game.stop(); openSpots(); return; }
  if(k==='retry') startRun(cur); if(k==='quit'){game.stop();openSelect(cur);} } });

document.addEventListener('input',e=>{ if(e.target.id==='vol'){save.vol=+e.target.value;audio.setVol(save.vol);store(save);} });

// reveal
let revQ=[],revDone=null,revT=[];
function reveal(list,done){ revQ=[...list]; revDone=done; nextRev(); }
function nextRev(){ const c=revQ.shift(); const r=$('reveal'); revT.forEach(clearTimeout); if(!c){ r.className='scr'; const f=revDone; revDone=null; if(f) f(); return; }
  r.style.setProperty('--ac',c.color); $('rimg').src=purl(c,0); $('rname').textContent=c.name; $('rrole').textContent=c.role+' 합류!'; r.className='scr'; void r.offsetWidth; r.className='scr on';
  revT=[setTimeout(()=>r.classList.add('pre'),1000),setTimeout(()=>{r.className='scr on go';sfx.unlock();},1700)]; }
$('bRev').onclick=()=>{ if($('reveal').classList.contains('go')) nextRev(); };
$('reveal').onclick=e=>{ if(e.target!==$('bRev')&&!$('reveal').classList.contains('go')){revT.forEach(clearTimeout);$('reveal').className='scr on go';sfx.unlock();} };

// ---------- gameplay ----------
let hintT; const hint=(m,d=1800)=>{ $('hint').textContent=m; $('hint').classList.add('on'); clearTimeout(hintT); hintT=setTimeout(()=>$('hint').classList.remove('on'),d); };
let lastPop=null;
// v4.6: popups are fitted into their fixed slot: long chains shrink and wrap, and older lines give way
const POPF={big:[24,20],tk:[23,20],combo:[21,19],boost:[23,20],air:[16,15]};
function fitPops(){ const box=$('pops'), H=box.clientHeight; if(!H) return; const land=VW>VH;
  const pops=[...box.querySelectorAll('.pop')]; while(pops.length>2) pops.pop().remove();
  const used=()=>{ let u=0; for(const c of box.children) if(c.offsetHeight) u+=c.offsetHeight+1; return u; };
  for(const p of pops){ const k=p.classList[1], base=(POPF[k]||[19,17])[land?1:0], n=p._n||0; p.style.fontSize=(n>30?base*0.8:n>18?base*0.92:base).toFixed(1)+'px'; }
  let guard=0; while(used()>H&&guard++<12){ let any=false; for(const p of pops){ const f=parseFloat(p.style.fontSize); if(f>12.5){ p.style.fontSize=Math.max(12.5,f-1.5).toFixed(1)+'px'; any=true; } }
    if(!any||(pops.length>1&&guard>3)){ if(pops.length>1){ pops.pop().remove(); return fitPops(); } break; } } }
const ui={pop(a,b,k){ if(!a) return; const p=document.createElement('div'); p.className='pop '+(k||''); p._n=String(a).length; p.innerHTML=a+(b?'<span>'+b+'</span>':''); const box=$('pops'); $('live').after(p); lastPop=p;
    if(k==='big') [...box.querySelectorAll('.pop.tk')].forEach(e=>e.remove());
    if(k==='tk') [...box.querySelectorAll('.pop.tk')].forEach(e=>{ if(e!==p) e.remove(); });
    while(box.children.length>3) box.lastChild.remove(); fitPops(); setTimeout(()=>{ if(!window.__hold){ p.remove(); } },1500);
    if(game.combo>1&&lastCombo!==game.combo){const c=$('combo');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');} lastCombo=game.combo; },
  cut(kind,title,sub,pri=1){ if(game.noFx||game.ended||screen!=='hud') return;
    const now=game.time, gap=now-cutT;
    // one cut-in at a time; a stronger one may replace a weaker one that started together
    if(gap<0.4?pri<=cutP:gap<(pri>=3?5:9)) return;
    cutT=gap<0.4?cutT:now; cutP=pri; $('cutb').textContent=title; $('cuts').textContent=sub||'';
    const e=$('cutin'), a=$('avatar'); e.className=kind; a.classList.remove('bump'); void e.offsetWidth; e.className=kind+(window.__hold?' on hold':' on'); a.classList.add('bump');
    clearTimeout(cutTO); cutTO=setTimeout(()=>{ if(!window.__hold) clearCut(); },1400); },
  energy(v){ const e=$('endelta'), now=performance.now(); if(v>0&&e._v>0&&now-e._t<250) v+=e._v; e._v=v; e._t=now; e.textContent=(v>0?'+':'')+v+'⚡'; e.className=''; void e.offsetWidth; e.className=v>0?'up':'dn'; },
  tag(t,good){ if(!lastPop) return; const e=document.createElement('em'); e.textContent=t; if(!good) e.className='rep'; lastPop.prepend(e); e.style.margin='0 6px 0 0'; fitPops(); },
  live(t){ $('live').textContent=t&&game.air?t:t?t+'…':''; if(t) fitPops(); },
  section(K){ $('bnt').textContent=K.n; $('bns').textContent=K.tip; const b=$('banner'); b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); },
  // v5.0 rhythm judgement text, shown next to the trick buttons
  rhyHit(fam,q,chain,nc){ const J=$('rhyJ'); const L={perfect:'PERFECT',good:'GOOD',miss:'MISS',dbl:'한번 더!',hold:'꾹~',off:''}[q];
    if(q==='off'){
      const b=tks.find(x=>x.dataset.t===fam); if(b){ b.classList.remove('roff'); void b.offsetWidth; b.classList.add('roff'); }
      J.className='on off'; J.firstChild.textContent='박자 놓침'; J.lastChild.textContent=game.trick?game.trick.name:'';
      $('airCombo').classList.remove('on','hot'); $('airSeq').className='';
      clearTimeout(J._t); J._t=setTimeout(()=>{ J.className=''; },1100);
      return;
    }
    J.className='on '+q; J.firstChild.textContent=L; J.lastChild.textContent=nc&&!nc.done?nc.n+' '+nc.k+'/'+nc.L:(q==='perfect'||q==='good')&&chain>=2?'체인 '+chain:'';
    // v5.1 air combo counter + named combo cut-in
    const A=$('airCombo'); if(q==='perfect'||q==='good'){ A.classList.add('on'); A.querySelector('b').textContent='AIR COMBO x'+chain; A.classList.remove('bump'); void A.offsetWidth; A.classList.add('bump'); A.classList.toggle('hot',chain>=4);
      const sq=$('airSeq'); if(nc){ sq.textContent=nc.done?'★ '+nc.n+'! +'+nc.bonus.toLocaleString():nc.n+' '+nc.k+'/'+nc.L; sq.className='on'+(nc.done?' done':''); } else sq.className=''; }
    else if(q==='miss'){ A.classList.remove('on','hot'); $('airSeq').className=''; A.classList.remove('brk'); void A.offsetWidth; A.classList.add('brk'); }
    if(nc&&nc.done){ const N=$('ncCut'); N.querySelector('b').textContent=nc.n+'!'; N.querySelector('small').textContent='콤보 피니시 +'+nc.bonus.toLocaleString(); N.className=''; void N.offsetWidth; N.className='on'+(window.__hold?' hold':''); clearTimeout(N._t); N._t=setTimeout(()=>{ if(!window.__hold) N.className=''; },1800);
      const F=$('ncFlash'); F.classList.remove('on'); void F.offsetWidth; F.classList.add('on'); }
    clearTimeout(J._t); J._t=setTimeout(()=>{ J.className=''; },1100);
    const b=tks.find(x=>x.dataset.t===fam); if(b&&(q==='perfect'||q==='good')){ b.classList.remove('rhit'); void b.offsetWidth; b.classList.add('rhit'); } },
  hint, air(on){ $('ctl').classList.toggle('air',on); if(on&&!window.__hold) clearCut(); if(on){ endStick(); if(!seenAir){seenAir=true;hint(game.air&&game.air.chart?'콤보처럼! 링이 버튼에 닿을 때 순서대로 누르세요':'버튼이나 스와이프로 트릭! 스핀은 꾹 눌러 보세요',2600);} } },
  boost(h,b){ const fx=$('boostfx'); if(fx){ fx.classList.add('on'); clearTimeout(fx._t); fx._t=setTimeout(()=>fx.classList.remove('on'),120+260*h); }
    if(h>=0.8) ui.pop('빅 에어!','+'+b.toFixed(1)+' 가속','boost'); else if(h>=0.35) ui.pop('에어 부스트!','+'+b.toFixed(1),'air'); },
  flashBoost(){ const fx=$('boostfx'); if(fx){ fx.classList.add('on'); clearTimeout(fx._t); fx._t=setTimeout(()=>fx.classList.remove('on'),400); } },
  pump(){ ui.pop('펌핑! 속도 UP','','air'); },
  wipe(r){ clearCut(); $('why').textContent=r; const f=$('flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); endStick(); },
  end(wiped){ endRun(wiped); } };
let cutT=-99,cutP=0,cutTO; function clearCut(){ clearTimeout(cutTO); $('cutin').className=''; $('avatar').classList.remove('bump'); }
const curl=(c,i)=>'assets/c_'+c.id+(portraits[c.id+i]?i:0)+'.webp';
let seenAir=false,lastCombo=1,runs=0,inTut=false;
const firstHint=()=>hint(runs++<2?(isTouch?'화면을 위아래로 끌어 펌핑하면 빨라져요':'↑↓ 키로 펌핑해 속도를 올리세요'):'좋은 파도예요!',3200);
// v6.2 boarding tickets: every run uses one (the very first guided run is free)
let tkPend=null, tkAdT=0;
// v6.8: bigger ticket badge: big count with 장, the time to the next ticket on a small second line
function tkText(){ const t=tk(save), nx=tkNext(save); return '<span class="tki">🎫</span><span class="tkn"><b>'+t.n+'</b>장</span><small>'+(nx?'+1 '+mmss(nx):'가득')+'</small>'; }
function tkPaint(){ const v=tkText(); $$('.tks').forEach(e=>{ if(e.innerHTML!==v) e.innerHTML=v; }); if($('tkmodal')&&!tkAdT) tkFill(); }
function tkHtml(){ return '<h2>🎫 탑승권</h2><div id="tkmodal"></div><div class="stickyr"><button class="btn sub" data-close>닫기</button></div>'; }
function tkFill(){ const el=$('tkmodal'); if(!el) return; const t=tk(save), nx=tkNext(save), ads=tkAdLeft(save);
  el.innerHTML='<div class="tkbig">'+'🎫'.repeat(Math.min(t.n,TKT.max))+(t.n?'':'<span class="tkzero">0장</span>')+'</div>'+
   '<div class="lead">'+(t.n?'탑승권 '+t.n+'장이 있어요. 한 판에 1장을 써요.':'탑승권이 없어요. 한 판에 1장이 필요해요.')+'</div>'+
   '<div class="tl"><div><span>'+(nx?'다음 탑승권까지':'탑승권이 가득 찼어요')+'</span><b>'+(nx?mmss(nx):TKT.cap+'장')+'</b></div><div><span>30분마다 1장씩 생겨요 (최대 '+TKT.cap+'장)</span><b>자동</b></div><div><span>광고를 보면 1장 더 (오늘 '+ads+'번 남음)</span><b>광고</b></div></div>'+
   (ads&&t.n<TKT.max?'<button class="btn" data-tkad="1">📺 광고 보고 탑승권 받기</button>':'<div class="note">'+(ads?'탑승권을 더 가질 수 없어요':'오늘 광고 보상을 다 받았어요')+'</div>')+
   (tkPend&&t.n?'<button class="btn" data-tkgo="1" style="margin-top:8px">🏄 파도 타기</button>':''); }
function tkOpen(pend){ tkPend=pend||null; mstack=''; modal(tkHtml()); tkFill(); }
function tkWatch(){ if(tkAdT) return; const el=$('tkmodal'); if(!el) return; let n=TKT.adSec; tkAdT=1;
  const draw=()=>{ const m=$('tkmodal'); if(m) m.innerHTML='<div class="tkad"><b>광고</b><span>'+n+'초 뒤에 탑승권을 받아요</span></div>'; };
  draw(); const iv=setInterval(()=>{ n--; if(n>0){ draw(); return; } clearInterval(iv); tkAdT=0;
    if(tkAd(save)){ store(save); sfx.unlock(); toast('🎫 탑승권 +1'); } tkPaint(); tkFill(); },1000); }
document.addEventListener('click',e=>{ const t=e.target;
  if(t.closest('.tks')){ e.stopPropagation(); tkOpen(null); return; }
  if(t.closest('[data-tkad]')){ tkWatch(); return; }
  if(t.closest('[data-tkgo]')){ const f=tkPend; tkPend=null; mstack=''; closeModal(); if(f) f(); return; } });
setInterval(tkPaint,1000);
function startRun(i,tut){ const free=!!tut&&!save.tut;
  if(!free){ if(!tkUse(save)){ if(screen==='hud') leaveRun(); tkOpen(()=>startRun(i,tut)); toast('탑승권이 없어요'); return; } store(save); tkPaint(); }
  try{ beginRun(i,tut); }catch(e){ logErr(e); leaveRun(); toast('경기를 시작하지 못했어요. 다시 시도해 주세요'); } }
function beginRun(i,tut){ cur=i; lastRes=null; resRun=-1; mstack=''; orphanT=0; revQ=[]; revDone=null; revT.forEach(clearTimeout); $('reveal').className='scr'; dragId=null; dragKey=null; holdKey=null; $('bMove').classList.remove('drag'); $('endelta').className=''; $('boostfx').classList.remove('on'); lastCombo=1; const ch=CHARS[i]; closeModal(); paused=false; showScr('hud'); keys.clear(); endStick(); $('ctl').classList.remove('air'); $('flash').classList.remove('on'); $('banner').classList.remove('on'); $$('.pop').forEach(e=>e.remove());
  clearCut(); cutT=-99; cutP=0; document.documentElement.style.setProperty('--ac',ch.color); $('avimg').src=$('cutimg').src=curl(ch,wear(ch));
  applySpot(spotById(save.spot)); const gs=getSurfer(ch.id,'g'); gs.setHairLod(tier>=2&&!mobile); game.start(ch,gs,ch.cos[wear(ch)]||ch.cos[0],equippedBoard(save).id); hudKey=''; game.input=0; seenLive=new Set(); toastQ=[]; $('mtoast').classList.remove('on'); ui.live(''); fpsReset(); syncWorld(); drawHud();
  inTut=!!tut&&!save.tut; if(inTut){ paused=true; mstack='tut'; modal(MODALS.tut()); } else { if(game.opening&&game.state==='lull') hint('패들 연타! 속도를 올려 첫 파도를 잡으세요. 초록 구간에서 테이크오프!',3200); else firstHint(); const s=game.spot; ui.section({n:s.n,tip:'★'.repeat(s.stars)+' '+s.lv+' · 코인 x'+s.coin.toFixed(1)}); } }
function endRun(wiped){ if(resRun===game.runId){ if(lastRes&&!$('reveal').classList.contains('on')) showResult(); return; } resRun=game.runId; lastRes=null;
  try{ buildResult(wiped); }catch(e){ logErr(e); store(save); lastRes={html:'<h2>에너지 소진!</h2><div class="bigs" id="rscore">'+fmt(game.score||0)+'</div><div class="rbody"><div class="earn"><div class="bal"><span>보유 코인</span><span><span class="coin" id="rbal">'+fmt(save.coins)+'</span></span></div></div><div id="rclaim">'+claimLink()+'</div></div><div class="rfoot"><div class="row"><button class="btn sub" data-a="quit" id="bQuit">라이더</button><button class="btn" data-a="retry" id="bRetry">다시 하기</button></div></div>',got:0,y:0,c0:save.coins}; showResult(); } }
function claimLink(){ let n=0; try{ n=claimable(save); }catch(e){ logErr(e); } const got=lastRes&&lastRes.got||0;
  return (got?'<div class="tag got">✅ 미션 보상 +'+fmt(got)+' 코인 받았어요</div>':'')+(n?'<button class="buytip can" data-mgo="1">🎁 받을 수 있는 미션 보상 '+n+'개 ›</button>':''); }
function showResult(){ if(!lastRes) return leaveRun(); $('mtoast').classList.remove('on'); toastQ=[]; if(lastRes.c0!=null){ lastRes.got+=Math.max(0,save.coins-lastRes.c0); lastRes.c0=null; }
  mstack='res'; modal(lastRes.html,'res'); const rb=$('rbal'); if(rb) rb.textContent=fmt(save.coins); const rc=$('rclaim'); if(rc) rc.innerHTML=claimLink();
  if(lastRes.got&&!claimable(save)) $('mbox').querySelectorAll('.tag:not(.got)').forEach(e=>e.textContent=e.textContent.replace(' (미션에서 받기)','').replace('🎯 미션 완료','✓ 미션 완료'));
  const body=$('mbox').querySelector('.rbody'); if(body&&lastRes.y) body.scrollTop=lastRes.y; }
// v5.4 so-close bar: this run's banked score vs the most relevant upcoming goal
function nextGoal(r,sp){ const c=[];
  const nxs=SPOTS[SPOTS.indexOf(sp)+1]; if(nxs&&!save.spots.includes(nxs.id)) c.push({kind:'spot',goal:nxs.need,label:nxs.n+' 해금'});
  const nr=CHARS.find(x=>!save.unlocked.includes(x.id));
  if(nr){ const ms=(nr.need||[]).map(id=>MISSIONS.find(m=>m.id===id)).filter(m=>m&&m.k==='score'&&!save.done.includes(m.id)); if(ms.length) c.push({kind:'rider',goal:Math.max(...ms.map(m=>m.goal)),label:nr.name+' 해금'}); }
  for(const m of MISSIONS) if(m.k==='score'&&!save.done.includes(m.id)) c.push({kind:'mission',goal:m.goal,label:'미션 「'+m.t+'」'});
  if(!c.length) return null;
  const ahead=c.filter(x=>x.goal>r.score).sort((a,b)=>a.goal-b.goal); return ahead[0]||c.sort((a,b)=>b.goal-a.goal)[0]; }
function soCloseHtml(r,sp,pb,res){ const g=nextGoal(r,sp); if(!g) return '';
  const pct=Math.min(100,r.score/g.goal*100), left=Math.max(0,g.goal-r.score), done=left<=0;
  const txt2=done?'목표 달성! '+g.label+' 완료':(pct>=70?'목표까지 ':'')+Math.floor(pct)+'%! '+g.label+'까지 '+fmt(left)+'점';
  const mk=pb>0?'<u style="left:'+Math.min(100,pb/g.goal*100).toFixed(1)+'%" title="최고 기록"></u>':'';
  return '<div id="soClose"'+(done?' class="done"':'')+' data-goal="'+g.goal+'" data-score="'+r.score+'" data-kind="'+g.kind+'" data-pb="'+pb+'"><div class="sct">'+txt2+'</div><div class="scb"><i style="width:'+pct.toFixed(1)+'%"></i>'+mk+'</div><div class="scl"><span>이번 점수 '+fmt(r.score)+'</span><span>'+(pb>0?'▏ '+sp.n+' 최고 '+fmt(pb)+' · ':'')+'목표 '+fmt(g.goal)+'</span></div></div>'; }
function buildResult(wiped){ const g=game,ch=g.ch; const r={score:Math.floor(g.score),tricks:g.tricks,moves:g.moves,finished:!wiped,time:Math.floor(g.time),en:Math.round(g.enGain),combo:g.maxCombo,coins:g.coins,tube:Math.floor(g.tubeBest),...runStats(g)};
  const best=save.best[ch.id]||0, nb=r.score>best; const sp=g.spot; const pb0=(save.spotBest&&save.spotBest[sp.id])||0; const res=applyRun(save,ch.id,r,SPOTS,sp);
  if(Q.has('unlock')){ save.unlocked=CHARS.map(c=>c.id); save.spots=SPOTS.map(s=>s.id); }
  const left=shopLeft(save), can=left.filter(x=>x.o.price<=save.coins);
  const pickC=can.find(x=>x.c===ch)||can[0];
  const ns=res.newSpots[0], rc=res.ready[0], nxs=SPOTS[SPOTS.indexOf(sp)+1];
  const tip2=(ns?'<button class="buytip can" data-a="spot" data-s="'+ns.id+'">🌊 새 장소 해금! '+ns.n+' ('+ns.lv+' · 코인 x'+ns.coin.toFixed(1)+') ›</button>':nxs&&!save.spots.includes(nxs.id)?'<div class="buytip">'+nxs.n+' 해금까지: '+sp.n+'에서 '+fmt(nxs.need)+'점<div class="cbar" style="margin-top:6px"><i style="width:'+Math.min(100,save.spotBest[sp.id]/nxs.need*100)+'%"></i></div></div>':'')+(rc?'<button class="buytip can" data-a="hire" data-c="'+CHARS.indexOf(rc)+'">🏄 '+rc.name+' 영입 가능 · '+fmt(rc.price)+' 코인 ›</button>':'');
  const tip=tip2+(pickC?'<button class="buytip can" data-a="shop" data-c="'+CHARS.indexOf(pickC.c)+'" data-i="'+pickC.i+'">👗 살 수 있는 의상 '+can.length+'개! '+(pickC.c.name+' · '+pickC.o.n)+' ›</button>':left.length?'<div class="buytip">'+left[0].o.n+'까지 '+fmt(left[0].o.price-save.coins)+' 코인 남았어요<div class="cbar" style="margin-top:6px"><i style="width:'+(save.coins/left[0].o.price*100)+'%"></i></div></div>':'');
  const line=(t,v,c)=>'<div'+(c?' class="'+c+'"':'')+'><span>'+t+'</span><span>'+v+'</span></div>';
  const wi=wear(ch), ins=''; // v4.2b: no 3D outfit inset on the result
  const html='<div class="rhero"><img class="rp" alt="" src="'+purl(ch,wi)+'">'+ins+'<div class="rht"><h2>'+'에너지 소진!'+'</h2><div class="lead">'+(wiped?g.reason+' · '+r.time+'초':ch.name+' · '+sp.n+'에서 '+r.time+'초 라이딩'+(g.cycOn?' · 파도 '+g.waves+'개':''))+'</div><div class="bigs" id="rscore">'+fmt(r.score)+'</div><div class="nb">'+(nb?'★ 최고 기록 경신!':'최고 기록 '+fmt(best))+'</div></div></div><div class="rbody">'+
   '<div class="kv"><div>라이딩 시간<b>'+r.time+'초</b></div><div>충전한 에너지<b>⚡'+fmt(r.en)+'</b></div><div>최장 튜브<b>'+g.tubeBest.toFixed(1)+'초</b></div><div>에어 트릭<b>'+r.tricks+'회</b></div><div>파도 기술<b>'+r.moves+'회</b></div><div>최대 콤보<b>x'+r.combo+'</b></div>'+(g.maxTrick?'<div class="wide">베스트 기술<span> </span><b>'+g.maxTrick+' +'+fmt(g.maxTrickP)+'</b></div>':'')+'</div>'+
  
   '<div class="earn">'+line('모은 코인','+'+r.coins)+line('점수 보너스','+'+r.scoreCoins)+line('트릭 보너스','+'+r.trickCoins)+(r.finishCoins?line('시간 보너스','+'+r.finishCoins):'')+(r.spotCoins?line('장소 보너스 x'+sp.coin.toFixed(1),'+'+r.spotCoins):'')+(r.spotPrize?line('장소 해금 보상','+'+r.spotPrize):'')+(r.missionCoins?line('미션 보상','+'+r.missionCoins):'')+line('이번에 획득','+'+fmt(r.earned),'tot')+line('보유 코인','<span class="coin" id="rbal">'+fmt(save.coins)+'</span>','bal')+'</div>'+
   tip+'<div id="rclaim"></div>'+res.newly.map(m=>'<div class="tag">🎯 미션 완료: '+m.t+' · 보상 '+m.reward+' 코인 (미션에서 받기)</div>').join('')+(r.dailyNew||[]).map(m=>'<div class="tag">📅 일일 미션 완료: '+m.t+' · 보상 '+m.reward+' 코인</div>').join('')+
   '</div>'+soCloseHtml(r,sp,pb0,res)+'<div class="rfoot"><div class="row"><button class="btn sub" data-a="quit" id="bQuit">라이더</button><button class="btn sub" data-a="spots" id="bSpots">장소</button><button class="btn" data-a="retry" id="bRetry">다시하기</button></div></div>';
  endStick(); clearCut(); $('hint').classList.remove('on'); if(!wiped) sfx.good(5);
  lastRes={html,got:0,y:0,c0:null}; const fin=()=>showResult(); if(res.unlocked.length) reveal(res.unlocked,fin); else fin(); }
function pause(){ if(screen!=='hud'||paused||game.ended) return; paused=true; endStick(); keys.clear(); mstack='pause'; modal(MODALS.pause()); }
$('bPause').onclick=pause;
document.addEventListener('visibilitychange',()=>{ if(document.hidden){pause();audio.suspend();} else if(audio.ctx) audio.ctx.resume(); });

// input
const keys=new Set(); let stick=null, swp=null, holdId=null, dragId=null;
function endStick(){ stick=null; if(swp) clearTimeout(swp.to); swp=null; holdId=null; $('stick').classList.remove('held'); setKnob(0);
  const keepTricks=typeof trickPointers!=='undefined'&&game&&game.state==='air'&&!paused&&!game.ended&&screen==='hud';
  if(typeof trickPointers!=='undefined'&&!keepTricks) trickPointers.clear();
  $$('.cb.dn').forEach(b=>{ if(!keepTricks||![...trickPointers.values()].some(p=>p.b===b)) b.classList.remove('dn'); });
  if(game){ game.input=0; if(!keepTricks||!trickPointers.size) game.release(); if(game.ended||paused||game.state==='wipe'){ dragId=null; game.handDrag=false; $('bMove').classList.remove('drag'); } } }
// v4.5 arc: centre (150,118), radius 94 in the 250x244 stick box. v=+1 at 11 o'clock, 0 at 8 o'clock (neutral), -1 at 5 o'clock.
const STK={cx:150,cy:118,R:94,kx:68.6,ky:165.0,W:250,H:244};
let stickFlip=false; // v4.8: arc orientation locked for the current touch (true = mirrored arc on reversed waves)
const wantFlip=()=>!!(game&&game.mirror);
function setArcFlip(f){ stickFlip=!!f; const el=$('stick'); el.classList.toggle('flip',stickFlip); placeLabels(); const g=document.getElementById('arcgeo'); if(g){ if(stickFlip) g.setAttribute('transform','translate('+(2*STK.kx)+' 0) scale(-1 1)'); else g.removeAttribute('transform'); } }
// labels follow the mirrored geometry (mirrored about the neutral point x=68.6) but their text is never mirrored
const SLAB={up:118,mid:4,dn:226};
function placeLabels(){ for(const c in SLAB){ const e=$('stick').querySelector('.slab.'+c); if(!e) continue; if(stickFlip){ const wpx=e.offsetWidth||26; e.style.left=(2*STK.kx-SLAB[c]-wpx).toFixed(1)+'px'; } else e.style.left=''; } }
function setKnob(v){ const t=(-150-90*v)*Math.PI/180; let x=STK.cx+STK.R*Math.cos(t); const y=STK.cy-STK.R*Math.sin(t); if(stickFlip) x=2*STK.kx-x; for(const id of ['knob','knobin','kglow']){ const k=document.getElementById(id); if(k){ k.setAttribute('cx',x.toFixed(1)); k.setAttribute('cy',y.toFixed(1)); } } }
const stickScale=()=>{ const land=innerWidth>innerHeight&&innerHeight<=560; return land?0.8:1; };
// place the floating arc so its neutral point (8 o'clock) sits on the touch, kept inside safe areas and off the action buttons
function placeStick(tx,ty){ const el=$('stick'), sc=stickScale(), W=STK.W*sc, H=STK.H*sc; const cs=getComputedStyle(document.documentElement); const px=n=>parseFloat(cs.getPropertyValue(n))||0;
  const sl=px('--l'), sr=px('--r'), sb=px('--b');
  let L=tx-STK.kx*sc, T=ty-STK.ky*sc; // v4.8: the flipped arc is mirrored about the neutral point, so the neutral point stays under the thumb
  L=Math.max(stickFlip?sl+2-(STK.W-STK.R-STK.cx-16)*sc:sl+2,Math.min(L,innerWidth-sr-W-2)); // flipped: the empty right part of the box may leave the screen, the arc itself stays visible T=Math.max(4,Math.min(T,innerHeight-sb-H*0.92-2));
  const hits=(L,T,r)=>L<r.right+4&&L+W>r.left-4&&T<r.bottom+4&&T+H>r.top-4;
  for(const id of ['bMove','bJump']){ const r=$(id).getBoundingClientRect(); if(hits(L,T,r)){ const l2=r.left-6-W; if(l2>=sl+2) L=l2; else T=r.top-6-H; } }
  el.style.left=L.toFixed(1)+'px'; el.style.top=T.toFixed(1)+'px'; el.style.bottom='auto'; el.dataset.scale=sc; }
const RANGE=()=>Math.max(60,Math.min(innerWidth,innerHeight)*0.19);
const SWIPES=['spinL','fflip','flip','rodeo','spin','oop','grab','method']; // anticlockwise from right
const hud=$('hud');
document.getElementById('potCash').addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); if(paused||!game||game.ended) return; game.potCash(); drawPot(game); txt('score',fmt(game.score)); });
hud.addEventListener('pointerdown',e=>{ if(e.target.closest('button')||paused||!game||game.ended) return;
  if(game.state==='air'){ if(game.air&&game.air.chart) return; if(swp) endStick(); const s=swp={id:e.pointerId,x:e.clientX,y:e.clientY,done:false}; s.to=setTimeout(()=>{ if(swp===s&&!s.done&&!paused){ s.done=true; game.doTrick('superman',true); } },300); return; }
  if(game.state==='lull'&&game.lull&&game.lull.open){ game.takeoff(); return; } // v4.7: a tap anywhere counts during the take-off window
  if(game.state==='lull'&&game.lull&&e.clientX>innerWidth*(innerWidth>innerHeight?0.5:0.62)){ game.paddleStroke(); return; } // v4.9: tap the right side to paddle before the take-off window
  if(stick) return; if(e.clientX>innerWidth*(innerWidth>innerHeight?0.5:0.62)) return; // v4.4: the left zone grabs the arc stick
  stick={id:e.pointerId,x:e.clientX,y:e.clientY}; setArcFlip(wantFlip()); placeStick(e.clientX,e.clientY); $('stick').classList.add('held'); setKnob(0); });
addEventListener('pointermove',e=>{
  if(swp&&e.pointerId===swp.id){ if(swp.done) return; const dx=e.clientX-swp.x,dy=e.clientY-swp.y; if(Math.hypot(dx,dy)>10) clearTimeout(swp.to); if(Math.hypot(dx,dy)>34){ swp.done=true; clearTimeout(swp.to); const i=(Math.round(Math.atan2(-dy,dx)/(Math.PI/4))+8)%8; game.doTrick(SWIPES[i],true); } return; }
  if(!stick||e.pointerId!==stick.id) return;
  // v4.5 floating arc stick: the touch point is 8 o'clock of a virtual circle whose centre lies up and to the right of it.
  // Moving the thumb along the arc toward 11 o'clock (up) climbs, toward 5 o'clock (down) drops; full deflection at each end.
  const R=RANGE(), dx=e.clientX-stick.x, dy=e.clientY-stick.y;
  const fm=stickFlip?-1:1; // v4.8: mirrored arc -> mirror the horizontal finger offset, so 1 o'clock climbs and 7 o'clock drops
  const dxm=dx*fm;
  const cx=0.8660254*R, cy=-0.5*R; // centre relative to the touch point
  let phi=Math.atan2(-(dy-cy),dxm-cx)*180/Math.PI; // math angle of the finger around the centre
  let dl=phi-(-150); while(dl>180) dl-=360; while(dl<-180) dl+=360; // degrees from 8 o'clock, + toward 11
  let v=Math.max(-1,Math.min(1,-dl/90));
  // a straight vertical drag keeps the classic feel: up climbs, down drops (blended out as the thumb follows the arc sideways)
  { const hr=dy>0?Math.abs(dxm)/Math.max(Math.abs(dy),1):9, k=Math.max(0,Math.min(1,(hr-0.25)/0.45)); const vert=Math.max(-1,Math.min(1,-dy/(R*0.8))); v=vert*(1-k)+v*k; } // clockwise (decreasing math angle) from 8 toward 11 is up
  const m=Math.abs(v); game.input=m<0.06?0:Math.sign(v)*Math.pow((m-0.06)/0.94,0.85);
  setKnob(v); });
const trickPointers=new Map();
function refreshTrickButtons(){
  for(const b of $$('.cb.tk')) b.classList.toggle('dn',[...trickPointers.values()].some(p=>p.b===b));
}
function centerOf(b){ const r=b.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2,r:(b.offsetWidth||r.width)/2}; }
function nearestTrick(x,y,extended=true){
  let best=null,bd=Infinity;
  for(const b of $$('.cb.tk')){
    const c=centerOf(b), d=Math.hypot(x-c.x,y-c.y);
    const limit=extended?c.r*1.38+4:c.r;
    if(d<=limit&&d<bd){ best=b; bd=d; }
  }
  return best;
}
function airControlAt(e){
  if(screen!=='hud'||paused||!game||game.ended||game.state!=='air'||!game.air||modalUp()) return null;
  const target=e.target&&e.target.closest?e.target:null;
  const other=target&&target.closest('button:not(.cb)');
  if(other) return null;
  const x=e.clientX,y=e.clientY, ctl=$('ctl');
  // Route by the controls the player can actually see, even if the simulation changed phase between HUD frames.
  if(ctl.classList.contains('landq')){
    const L=$('bLand'), c=centerOf(L);
    if(Math.hypot(x-c.x,y-c.y)<=c.r+16){
      const since=game.air.t-(game.air.landQAt??game.air.t);
      // A tap immediately after the cluster changes was most likely aimed at the trick button that was there.
      if(since>=-0.05&&since<0.09&&!game.air.lq){
        const previous=nearestTrick(x,y,true);
        if(previous) return previous;
      }
      return L;
    }
    // v6.0: like take-off, tapping anywhere during the landing window counts.
    const since=game.air.t-(game.air.landQAt??game.air.t);
    if(since>=-0.05&&since<0.09&&!game.air.lq){
      const previous=nearestTrick(x,y,true);
      if(previous) return previous;
    }
    return L;
  }
  const direct=target&&target.closest('.cb.tk');
  if(direct&&ctl.classList.contains('air')) return direct;
  if(ctl.classList.contains('air')) return nearestTrick(x,y,true);
  return null;
}
function pressAirControl(b,id,touch){
  if(b.id==='bLand'){
    b.classList.add('dn'); setTimeout(()=>b.classList.remove('dn'),120);
    if(touch) game.touchRhythm=true;
    game.landTap();
    drawHud();
    return;
  }
  if(touch){ game.touchRhythm=true; }
  // A new press replaces any previous hold, while each finger remains independently tracked.
  if(trickPointers.size){ for(const p of trickPointers.values()){ if(p.rhythm) game.rhyRelease(p.fam); } game.release(); }
  const rhythm=!!game.air.chart, fam=b.dataset.t;
  trickPointers.set(id,{b,fam,rhythm,air:game.air});
  refreshTrickButtons();
  game.trickButton(fam,!rhythm);
  drawHud();
}
document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0) return;
  const b=airControlAt(e); if(!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  pressAirControl(b,e.pointerId,e.pointerType==='touch'||e.pointerType==='pen');
},{capture:true,passive:false});
document.addEventListener('touchstart',e=>{
  if(screen!=='hud'||paused||!game||game.ended||game.state!=='air'||modalUp()) return;
  for(const t of e.changedTouches){
    if(airControlAt({clientX:t.clientX,clientY:t.clientY,target:t.target})){
      if(e.cancelable) e.preventDefault();
      break;
    }
  }
},{capture:true,passive:false});

const up=e=>{
  const tp=trickPointers.get(e.pointerId);
  if(tp){
    trickPointers.delete(e.pointerId);
    if(game&&tp.air===game.air){
      if(tp.rhythm) game.rhyRelease(tp.fam);
      else game.release();
    }
    refreshTrickButtons(); return;
  }
  if(swp&&e.pointerId===swp.id){ if(!swp.done&&e.type==='pointerup') game.doTrick('shove'); endStick(); }
  else if(stick&&e.pointerId===stick.id) endStick();
  else if(dragId===e.pointerId){ dragId=null; game.handDrag=false; $('bMove').classList.remove('dn','drag'); }
  else if(holdId===e.pointerId){ holdId=null; if(holdFam){ game.rhyRelease(holdFam); holdFam=null; } game.release(); $$('.cb.dn').forEach(b=>b.classList.remove('dn')); }
};
addEventListener('pointerup',up); addEventListener('pointercancel',up);
for(const b of $$('.cb')){ b.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); if(paused||!game||game.ended) return;
  // Stale trick or landing buttons never trigger a different action.
  if(b.dataset.t||b.id==='bLand'){
    if(game.state==='air'&&game.air){
      if(b.dataset.t) pressAirControl(b,e.pointerId,e.pointerType==='touch');
    }
    return;
  }
  b.classList.add('dn');
  if(b.id==='bMove'&&game.tubeK>=0.3&&game.state==='ride'){ dragId=e.pointerId; game.handDrag=true; b.classList.add('drag'); return; } // v4.5 hold to drag a hand on the tube wall
  setTimeout(()=>b.classList.remove('dn'),120); if(b.id==='bJump') game.jump(); else game.doMove(); }); }
const UP=['ArrowUp','KeyW','ArrowLeft','KeyA'], DN=['ArrowDown','KeyS','ArrowRight','KeyD'];
const TK={KeyJ:'spin',ArrowLeft:'L',KeyA:'L',KeyD:'R',ArrowRight:'R',KeyK:'flip',KeyW:'flip',ArrowUp:'flip',KeyL:'grab',KeyS:'grab',ArrowDown:'grab',KeyI:'spec',Space:'spec'};
let holdKey=null, dragKey=null, holdFam=null;
addEventListener('keydown',e=>{ if(screen!=='hud') return; if(e.code==='Escape'||e.code==='KeyP'){ if(inTut) return; if(paused){closeModal();paused=false;} else if(game.ended){ if(mstack==='missions'&&e.code==='Escape') dismissModal(); } else pause(); return; } if(paused||game.ended) return; e.preventDefault();
  if(game.state==='air'&&game.landQ&&(e.code==='Space'||e.code==='Enter')){ if(!e.repeat) game.landTap(); drawHud(); return; }
  if(game.state==='air'&&game.air&&game.air.chart){ const t=TK[e.code]; if(!e.repeat&&t){ const f=t==='L'||t==='R'?'spin':t; holdKey=e.code; holdFam=f; game.trickButton(f,false); } return; }
  if(game.state==='air'){ const t=TK[e.code]; if(!e.repeat&&t){ game.release(); holdKey=e.code; if(t==='L') game.doTrick('spin',true); else if(t==='R') game.doTrick('spinL',true); else game.press(t); } return; }
  if(e.code==='Space'){ if(!e.repeat) game.jump(); return; } if(['KeyE','KeyF','KeyJ','ShiftLeft'].includes(e.code)){ if(!e.repeat){ if(game.tubeK>=0.3&&game.state==='ride'){ game.handDrag=true; dragKey=e.code; } else game.doMove(); } return; } keys.add(e.code); });
addEventListener('keyup',e=>{ keys.delete(e.code); if(e.code===holdKey){ holdKey=null; if(holdFam){ game.rhyRelease(holdFam); holdFam=null; } game.release(); } if(dragKey&&e.code===dragKey){ dragKey=null; game.handDrag=false; } }); addEventListener('blur',()=>{keys.clear();endStick();});

// v4.5 pocket balance meter (only while inside the tube)
const pkArc=(u0,u1)=>{ const pt=u=>{const a=Math.PI*(1-u); return [60+48*Math.cos(a),60-48*Math.sin(a)];}; const A=pt(u0),B=pt(u1); return 'M'+A[0].toFixed(1)+' '+A[1].toFixed(1)+' A48 48 0 0 1 '+B[0].toFixed(1)+' '+B[1].toFixed(1); };
let pkInit=false;
function drawPocket(g){ const el=$('pocket'); if(!el) return; const on=!!(g.inTube&&g.state==='ride'&&!g.ended);
  if(el.classList.contains('on')!==on) el.classList.toggle('on',on); if(!on) return;
  if(!pkInit){ pkInit=true; const P=g.pocketBands||[0.1,0.36,0.74,0.9]; $('pkDeep').setAttribute('d',pkArc(0,P[0])); $('pkSweet').setAttribute('d',pkArc(P[1],P[2])); $('pkShal').setAttribute('d',pkArc(P[3],1)); }
  const u=Math.max(0,Math.min(1,g.pocketU??0.5)), a=Math.PI*(1-u), m=$('pkMark'); m.setAttribute('cx',(60+48*Math.cos(a)).toFixed(1)); m.setAttribute('cy',(60-48*Math.sin(a)).toFixed(1));
  const P=g.pocketBands||[0.1,0.36,0.74,0.9]; const z=u<P[1]?'deep':u>P[2]?'shal':'sweet';
  el.className='on '+z+(g.handDrag?' drag':'');
  txt('pkMul','x'+(g.pocketMul||1).toFixed(1));
  txt('pkLab',g.handDrag?'손 짚기 '+(g.dragCur||0).toFixed(1)+'초':z==='deep'?(u<P[0]?'너무 깊어요!':'깊숙해요'):z==='shal'?(u>P[3]?'너무 얕아요!':'얕아요'):'스위트 스팟');
}
let pumpHint=false, moveHint=false; const $c={}; const txt=(id,v)=>{ if($c[id]!==v){ $c[id]=v; $(id).textContent=v; } };
const tks=$$('.tk');
const marks=[0,1,2].map(()=>{const e=document.createElement('div');e.className='mk';$('marks').appendChild(e);return e;}), _pv=new THREE.Vector3();
// obstacles ahead but outside the frame get a tag on the screen edge
function drawMarks(g){ let n=0; camera.updateMatrixWorld();
  if(g.state!=='wipe'&&!g.ended) for(const it of g.items){ const O=OBS[it.type]; if(!O||it.done||n>=3) continue; const a=it.d-g.d; if(a<5||a>110) continue;
    _pv.copy(it.o.position); _pv.y+=0.8; _pv.project(camera); if(g.mirror) _pv.x=-_pv.x; if(_pv.z<1&&Math.abs(_pv.x)<0.82&&Math.abs(_pv.y)<0.85) continue;
    const e=marks[n++], right=_pv.x>0, hot=Math.abs(it.s-g.s)<O.r+2.5, t=(right?'':'◀ ')+'⚠ '+O.n+' '+Math.round(a)+'m'+(right?' ▶':'');
    if(e._t!==t){e._t=t;e.textContent=t;} e.style.setProperty('--c',O.col); e.className='mk on'+(hot?' hot':'');
    const ins=insLR(); const x=right?VW-ins[1]-6:ins[0]+6;
    const y=VW<VH?Math.max(VH*0.56,bandB+8):Math.max(VH*0.36,right?(bandB+6):(cutB+6));
    e.style.transform='translate('+Math.round(x)+'px,'+Math.round(y+(n-1)*30)+'px)'+(right?' translateX(-100%)':''); }
  for(;n<3;n++) marks[n].className='mk'; }
let hudKey='', bandB=0, cutB=0;
// v4.6: anchor the lower HUD to the real bottom edge of the top bar
function layoutHud(){ if(screen!=='hud') return; const hudEl=$('hud'), tb=$('topbar'), row=$('row2'); const land=VW>VH;
  const k=[VW,VH,tb.offsetTop,tb.offsetHeight,row.offsetHeight,$('score').textContent.length].join(); if(k===hudKey) return; hudKey=k;
  const hb=tb.offsetTop+tb.offsetHeight; hudEl.style.setProperty('--hb2',hb+'px');
  if(land){ const sc=tb.querySelector('.scb').getBoundingClientRect(), en=$('energy').getBoundingClientRect(); const cw=parseFloat(getComputedStyle(hudEl).getPropertyValue('--cutw'))||200;
    const left=sc.left; const cy=Math.round((left+cw+8>en.left?hb:sc.bottom)+8); hudEl.style.setProperty('--cuty',cy+'px'); cutB=cy+84; bandB=row.offsetTop+row.offsetHeight;
    const pb=hb+8+$('pops').offsetHeight; hudEl.style.setProperty('--bny',Math.max(pb+6,Math.round(VH*0.5))+'px'); document.documentElement.style.setProperty('--mty',(pb+6)+'px'); }
  else { const t2=$('top2').offsetTop, band=$('band').offsetTop; cutB=t2+band+112; bandB=Math.max(cutB,t2+band+row.offsetHeight);
    hudEl.style.setProperty('--bny',Math.round(Math.max(bandB+8,VH*0.44))+'px'); document.documentElement.style.setProperty('--mty',Math.round(bandB+8)+'px'); } }
let _ins=null,_insK=''; function insLR(){ const k=VW+'x'+VH; if(k!==_insK){ _insK=k; const cs=getComputedStyle($('topbar')); _ins=[parseFloat(cs.left)-10||0,parseFloat(cs.right)-10||0]; } return _ins; }
// v4.7 wave-set HUD
const jb=$('bJump'); let jumpLab='점프|AIR';
function setJump(a,b){ const k=a+'|'+b; if(k===jumpLab) return; jumpLab=k; jb.firstChild.textContent=a; jb.lastChild.textContent=b; }
function drawCycle(g){ const live=!g.ended&&g.state!=='wipe', lull=live&&g.state==='lull'&&!!g.lull, l=g.lull;
  const err=lull?l.t-l.T:0, open=lull&&l.open, now=open&&Math.abs(err)<=g.sc.perfect;
  const nw=$('nextw'), showN=lull&&!open; const nc=showN?'hb2 on'+(g.nextW.set?' set':''):'hb2'; if(nw.className!==nc) nw.className=nc;
  if(showN){ const w=g.nextW; txt('nwh',w.set?'세트 웨이브':'다음 파도'); txt('nwd',g.lullDist+'m');
    txt('nws',(w.set?'':w.label+' · ')+Math.round(w.H)+'m · x'+w.score+' · '+(w.dir==='L'?'레프트':'라이트'));
    const p=g.root.position; _pv.set(p.x-Math.max(30,g.lullDist),4,-10).project(camera); let ax=_pv.x*(g.mirror?-1:1), ay=_pv.y; if(_pv.z>1){ ax=-ax; ay=-ay; }
    $('nwa').style.transform='rotate('+Math.round(Math.atan2(ax*0.6,Math.max(0.5,ay+0.5))*57.3)+'deg)'; }
  const tc=open?'hb2 on'+(now?' now':''):'hb2'; if($('take').className!==tc){ $('take').className=tc; if(open) $('hint').classList.remove('on'); }
  if(open){ const span=WS.lead+WS.late, pc=v=>((v+WS.lead)/span*100); const zone=(id,h)=>{ const s=$(id).style; s.left=pc(-h)+'%'; s.width=(pc(h)-pc(-h))+'%'; };
    zone('tgood',WS.good); zone('tperf',g.sc.perfect); $('tmark').style.left=Math.min(100,pc(err)).toFixed(1)+'%';
    txt('taket',now?'지금!':err<-WS.good?'준비… 테이크오프!':err<0?'테이크오프!':'테이크오프!'); txt('takes',isTouch?'초록 구간에서 버튼이나 화면을 톡!':'초록 구간에서 Space!'); }
  $('ctl').classList.toggle('lull',lull); $('ctl').classList.toggle('take',open); $('hud').classList.toggle('taking',open); $('ctl').classList.toggle('now',now);
  if(open) setJump('테이크오프!','지금'); else if(lull) setJump('패들!','연타'); else setJump('점프','AIR');
  $('wname').classList.toggle('set',!!(g.cycOn&&g.wave&&g.wave.set&&!lull));
  $('veil').style.opacity=(g.veil||0).toFixed(2); }
// v5.4 press your luck HUD
let potSeqSeen=0, potMsgT=null, potRun=-1;
function potMsg(txt,cls){ const el=$('potMsg'); el.textContent=txt; el.className='on '+cls; clearTimeout(potMsgT); potMsgT=setTimeout(()=>el.classList.remove('on'),2000); }
function drawPot(g){ const el=$('pot'); if(!el) return;
  if(potRun!==g.runId){ potRun=g.runId; potSeqSeen=g.potSeq||0; $('potMsg').className=''; }
  const ev=g.potEv; if(ev&&ev.seq!==potSeqSeen){ potSeqSeen=ev.seq; if(ev.k==='bank') potMsg('확정! +'+fmt(ev.v)+(ev.mul>1?' · x'+ev.mul.toFixed(1):''),'bank'); else if(ev.k==='lost') potMsg('날아감 -'+fmt(ev.v),'lost'); }
  const live=!g.ended&&g.state!=='wipe';
  let pend=0; if(g.state==='air'&&g.air){ pend=(g.air.offPts||0); for(const r of g.air.list||[]) pend+=r.v*g.combo*g.sec.K.mult*0.34; }
  const show=live&&((g.pot||0)>0||pend>0);
  el.classList.toggle('on',!!show); if(!show) return;
  const mul=(g.state==='air'&&!(g.potN>0))?1:g.potMul;
  const val=Math.round(((g.pot||0)+pend)*mul);
  txt('potV','+'+fmt(val)+' 대기'); txt('potS',(mul>1?'x'+mul.toFixed(1)+' · ':'')+(g.state==='air'?'착지하면 쌓여요':g.potT>0?'착지 후 '+Math.max(0,g.potT).toFixed(1)+'초':'대기'));
  el.classList.toggle('air',g.state==='air'); el.classList.toggle('ride',g.state==='ride'&&g.potT>0&&g.pot>0);
  $('potR').style.width=(g.state==='ride'&&g.potT>0?Math.min(100,(1-g.potT/2)*100):0).toFixed(0)+'%';
}
function drawHud(){ liveMissions(); const g=game; if(!g.air){ const bs=$('beatSeq'); if(bs) bs.classList.remove('on'); $('ctl').classList.remove('rhythm'); } $('hud').classList.toggle('closeup',!!(g.cc&&g.cc.w>0.01)); lastCombo=g.combo; drawMarks(g); drawCycle(g); const inL=g.state==='lull';
  const en=Math.ceil(g.energy), sp=Math.max(0,Math.min(1,(g.v-g.vBase)/(g.vMax-g.vBase)));
  txt('score',fmt(g.score)); txt('hcoin',g.coins); txt('enval',en+'%'); $('enbar').style.width=g.energy.toFixed(1)+'%'; const zone=g.state==='ride'&&(g.inTube||g.inSweet);
  const ec='hb2'+(en<=25?' low':en<=50?' mid':'')+(zone?' fill':'')+(g.hurtT>0?' hurt':''); if($('energy').className!==ec){ $('energy').className=ec; $('avatar').classList.toggle('low',en<=25); }
  txt('enlab',en<=25&&!g.inTube?'⚡ 위험':zone?(g.inTube?'⚡ 충전 중':'⚡ 파워존'):inL?'⚡ 휴식':'⚡ 에너지');
  drawPot(g); $('combo').classList.toggle('on',g.combo>1); txt('ctext','COMBO x'+g.combo); txt('chain',g.chain.slice(-2).map(s=>s.replace(/ [\d.]+초$/,'')).join(' › ')); txt('kmh',Math.round(g.v*3.6));
  $('cbar').style.width=Math.min(100,g.comboT/g.comboMax*100)+'%';
  const fast=g.v>g.vBase+4, inT=g.tubeK>=0.3; $('sbar').style.width=(8+sp*92)+'%'; $('smark').style.left=(8+4/(g.vMax-g.vBase)*92)+'%';
  if(inL){ const pw=g.lull.pw??0; $('sbar').style.width=(8+pw*92)+'%'; $('spd').classList.toggle('go',pw>=0.45); txt('stxt',pw<0.45?'패들 연타! 속도 '+Math.round(pw*100)+'%':g.lull.open?'테이크오프!':'패들 속도 '+Math.round(pw*100)+'%'); }
  else { $('spd').classList.toggle('go',fast&&!inT); txt('stxt',g.calm?(g.ph==='fade'?'파도 마무리':'드롭인!'):g.air?'공중!':inT?'튜브 라이딩':g.canAir?'점프 가능!':fast?(g.airCD>0?'좋아요':'위로 올라가세요'):'펌핑하세요'); }
  $('bJump').classList.toggle('ready',g.canAir);
  const K=g.sec.K; txt('wname',inL?'🌊 잔잔한 바다':(g.cycOn&&g.wave.set?'🔥 세트 웨이브':'🌊 '+K.n.replace('!!',''))+(K.mult>1?'  x'+K.mult:'')); $('wname').classList.toggle('hot',!!(K.huge||K.rush||K.close||K.tube||K.gust));
  const z=g.zoneAhead(70); let st='',sv=0,warn=false;
  if(g.state==='wipe'||inL) st='';
  else if(g.calm){ if(g.ph==='fade'){ st='파도가 끝나가요'; sv=1-g.phT/WS.fade; } }
  else if(inT){ st=g.inTube?'튜브 라이드 '+g.tubeT.toFixed(1)+'초':'⬇ 아래로 내려가세요!'; warn=!g.inTube; sv=g.tubeT/10; }
  else if(g.chase>0.25){ st='⚠ 흰 물살 접근! 펌핑!'; warn=true; sv=g.chase; }
  else if(z){ st='⚠ 클로즈아웃! 점프·플로터'; warn=true; sv=1-Math.max(0,z.d0-g.d)/70; }
  else if(g.obsWarn&&g.hurtT<=0){ const o=g.obsWarn, O=OBS[o.type]; st='⚠ '+O.n+'! '+(o.s>g.s?'⬇ 아래로':'⬆ 위로')+' 피하기'; warn=true; sv=1-Math.max(0,o.d-g.d)/75; }
  else if(g.cycOn&&g.waveLeft<7&&g.wave.held<1){ st='곧 파도가 끝나요'; sv=g.waveLeft/g.waveLen*3; }
  $('status').className='hb2'+(st?' on':'')+(warn?' warn':''); if(st){ txt('stt',st); $('stb').style.width=Math.min(100,sv*100)+'%'; }
  drawPocket(g); layoutHud();
  if(!g.air){ const k=g.move?g.move.k:g.nextMove; txt('mname',inL?'대기':!g.air&&g.tubeK>=0.3?'손 짚기':k==='stall'?'스톨':MOVES[k].n.replace('라운드하우스 ','라운드 ')); $('bMove').classList.toggle('off',!g.canMove&&!g.move); }
  if(!pumpHint&&g.canAir&&runs===1&&g.s>9){pumpHint=true;hint('지금이에요! 꼭대기까지 오르거나 점프!',2200);}
  else if(!moveHint&&runs===1&&g.time>9&&!g.moves&&!g.air&&g.riding){moveHint=true;hint('보라색 버튼으로 파도 위 기술을 써 보세요',2600);}
  { const on=!!(g.state==='air'&&g.air&&g.landQ&&!g.ended), G=$('landGauge');
    let cls='hb2';
    if(on){ const a=g.air,z=g.landZones;
      const grade=a.lq||(a.T-a.t<=LAND.sweep?g.landGrade(a.T-a.t):null);
      cls+=' on'+(grade==='perfect'?' now':grade==='good'?' good':a.lq==='miss'?' miss':'');
      const zone=(id,x,y)=>{const s=$(id).style;s.left=(x*100).toFixed(2)+'%';s.width=((y-x)*100).toFixed(2)+'%';};
      zone('lgood',z.yellow,z.yellowEnd);zone('lperf',z.green,z.greenEnd);
      $('lmark').style.left=(g.landMarker*100).toFixed(2)+'%';
      txt('landGt',a.lq==='perfect'?'퍼펙트 착지!':a.lq==='good'?'불완전 착지':a.lq==='miss'?'넘어짐':'착지 준비... 초록에서 착지!');
    }
    if(G.className!==cls)G.className=cls;
    $('hud').classList.toggle('landing',on);
  }
  if(g.air){ const rem=g.air.T-g.air.t; 
    for(const b of tks){ const f=b.dataset.t, k=g.nextOf(f); b.classList.toggle('risk',g.risk(k)); const s=f==='spin'?'꾹: 더 회전':TRICKS[k].n.replace(' 그랩',''); if(b._s!==s){b._s=s;b.querySelector('small').textContent=s;} }
    drawRhythm(g,rem);
    // v6.0 landing button and gauge
    const lq=!!g.landQ; $('ctl').classList.toggle('landq',lq); $('bLand').classList.toggle('tapped',!!(g.landQ&&g.air.lq));
  } else { $('ctl').classList.remove('landq'); }
  { const lm=$('landMul'), st=g.landStreak||0; lm.classList.toggle('on',st>=2); if(st>=2) lm.textContent='착지 x'+g.landMul.toFixed(1)+' · '+st+'연속'; }
  $('edge').style.opacity=(g.chase*0.9).toFixed(2); }

// v5.0 rhythm rings: each pending note shows a ring around its button that shrinks onto it; the ring meets the button edge at the note time
// v5.1: the named-combo cut-in lives in the HUD root (fixed), not inside the control cluster
{ const N=$('ncCut'), F=$('ncFlash'); if(N) $('hud').appendChild(N); if(F) $('hud').appendChild(F); }
const RBTN={spec:'bSpec',grab:'bGrab',flip:'bFlip',spin:'bSpin'};
const RHYA=0.78; // v5.3 slower approach
for(const b of tks){ b.insertAdjacentHTML('beforeend','<i class="rtarget"></i><i class="rpulse"></i><i class="rring"></i><i class="rring2"></i><em class="rkind"></em><em class="rnum"></em>'); }
const beatSeq=document.createElement('div'); beatSeq.id='beatSeq'; beatSeq.setAttribute('aria-hidden','true'); $('hud').appendChild(beatSeq);
const RNAME={spec:'스페셜',grab:'그랩',flip:'플립',spin:'스핀'};
function drawRhythm(g,rem){ const c=g.air&&g.air.chart, t=g.air?g.air.t:0; const on=!!c&&!g.landQ;
  const pend=on?c.notes.filter(n=>n.state!=='hit'&&n.state!=='miss'):[];
  const vis=pend.filter(n=>n.t-t<=RHYA+0.05&&t-n.t<=(g.touchRhythm?0.26:0.2));
  const hintN=pend.find(n=>!vis.includes(n)&&n.t>t&&(!vis.length||n.t>vis[vis.length-1].t-1e-6));
  $('ctl').classList.toggle('rhythm',on);
  for(const b of tks){ const mine=vis.filter(n=>RBTN[n.fam]===b.id); const n=mine[0]||null;
    b.classList.toggle('rnote',!!n);
    const r=b.querySelector('.rring'), r2=b.querySelector('.rring2'), num=b.querySelector('.rnum');
    if(n){ const k=Math.max(0,(n.t-t)/RHYA); const sc=1+0.62*k; r.style.transform='translate(-50%,-50%) scale('+sc.toFixed(3)+')'; r.style.opacity='1';
      b.classList.toggle('near',judge(t-n.t,!!g.touchRhythm)==='perfect'||n.state==='dbl'||n.held);
      const kd=b.querySelector('.rkind'), txt2=n.kind==='dbl'?(n.state==='dbl'?'한번 더!':'×2'):n.kind==='hold'?'꾹':''; if(kd.textContent!==txt2) kd.textContent=txt2; kd.classList.toggle('on',!!txt2); }
    else b.classList.remove('near');
    const second=mine[1]||(!n&&hintN&&RBTN[hintN.fam]===b.id?hintN:null)||(n&&hintN&&RBTN[hintN.fam]===b.id&&!mine.includes(hintN)?hintN:null);
    if(second){ const k=Math.min(1,Math.max(0,(second.t-t)/RHYA)); r2.style.transform='translate(-50%,-50%) scale('+(1+0.62*k).toFixed(3)+')'; r2.style.opacity=second===hintN&&!mine.includes(second)?'0.9':'1'; r2.style.display='block'; }
    else r2.style.display='none';
    const isHint=!!hintN&&RBTN[hintN.fam]===b.id&&!mine.includes(hintN);
    b.classList.toggle('rhint',isHint);
    const order=pend.findIndex(q=>q===n);
    const label=n?String(n.i+1)+(second&&second!==n?' · '+(second.i+1):''):isHint?String(hintN.i+1):'';
    if(num.textContent!==label) num.textContent=label;
    num.classList.toggle('on',!!label);
    num.classList.toggle('first',!!n&&order===0);
    num.classList.toggle('later',!n&&isHint);
    // Pulse at the exact beat, including notes hit slightly early.
    const pulse=on?c.notes.find(q=>RBTN[q.fam]===b.id&&t-q.t>=0&&t-q.t<0.13):null;
    const pr=b.querySelector('.rpulse');
    if(pulse){ const f=(t-pulse.t)/0.13; pr.style.display='block'; pr.style.opacity=String(1-f); pr.style.transform='translate(-50%,-50%) scale('+(1+0.28*f).toFixed(3)+')'; }
    else pr.style.display='none';
    b.classList.toggle('rbeat',!!pulse);
  }
  const upcoming=pend.slice(0,3);
  const html=upcoming.map((n,i)=>'<span class="bs bs-'+n.fam+(i===0?' first':'')+(judge(t-n.t,!!g.touchRhythm)==='perfect'?' now':'')+'"><b>'+(n.i+1)+'</b>'+RNAME[n.fam]+'</span>').join('<i>›</i>');
  if(beatSeq._html!==html){ beatSeq.innerHTML=html; beatSeq._html=html; }
  beatSeq.classList.toggle('on',on&&upcoming.length>0);
  const C=$('rhyC'); if(c&&on){ const hits=c.perfect+c.good; C.classList.add('on'); const s='♪ 콤보 '+(hits)+'/'+c.n; if(C.textContent!==s) C.textContent=s; } else C.classList.remove('on');
  const A=$('airCombo'); if(!on){ A.classList.remove('on'); $('airSeq').className=''; $('ncCut').className=''; }
  else if(c.chain<1) A.classList.remove('on');
  if(!on&&!(g.air&&g.landQ&&$('rhyJ').classList.contains('off'))) $('rhyJ').classList.remove('on');
}
// ---------- auto quality ----------
let fAcc=0,fN=0,warm=0,fps=0,lowN=0,before=0,hold=false,stuck=0; function fpsReset(){fAcc=0;fN=0;warm=2.5;lowN=0;before=0;}
function autoQ(dt){ if(save.q!=='auto'||Q.has('noauto')||hold) return; if(dt>0.5) return; if(warm>0){warm-=dt;return;} fAcc+=dt; fN++; if(fAcc<2) return; const f=fN/fAcc; fAcc=0;fN=0;
  if(f>=40){lowN=0;before=0;return;}
  if(before&&f<before*1.08&&++stuck>2){ // lowering isn't helping (e.g. frame cap in low power mode)
    hold=true; setTier(2); return; }
  if(++lowN<2&&f>25) return; lowN=0; before=f;
  if(dprScale>0.8&&renderer.getPixelRatio()>1.1){ dprScale-=0.15; resize(); } else if(tier>0) setTier(tier-1); warm=1; }

// ---------- loop ----------
let last=performance.now(),freeze=false,fcount=0,ftime=0;
// v4.6 safety net: an exception in the loop is logged and the player is taken to the result or the menu
const errLog=[]; let orphanT=0, menuErrs=0;
function logErr(e){ console.error('[surf] '+(e&&e.stack||e)); errLog.push(String(e&&e.message||e)); if(errLog.length>20) errLog.shift(); }
function recover(e){ logErr(e);
  if(screen!=='hud'){ if(++menuErrs>30&&screen!=='title'){ menuErrs=0; try{ showScr('title'); }catch(e2){} } return; }
  try{ const g=game; g.slow=1; g.spitT=0; paused=false; inTut=false;
    if(!isFinite(g.d)) g.d=isFinite(g.d0)?g.d0:0; if(!isFinite(g.d0)) g.d0=g.d; if(!isFinite(g.s)) g.s=6; if(!isFinite(g.v)) g.v=g.vBase||12; if(!isFinite(g.energy)) g.energy=0;
    for(const k of ['score','time','coins','tricks','moves','enGain','tubeBest','lean','tubeK','chase','comboT']) if(!isFinite(g[k])) g[k]=0;
    if(!isFinite(g.cam.x+g.cam.y+g.cam.z+g.look.x+g.look.y+g.look.z)){ g.cam.set(10,5,8); g.look.set(0,3,0); }
    if(resRun===g.runId){ if(++menuErrs>20){ menuErrs=0; leaveRun(); return; } if(lastRes&&!modalUp()) showResult(); else if(!modalUp()) leaveRun(); return; } menuErrs=0;
    const wiped=g.state==='wipe'; g.ended=true; g.air=null; g.trick=null; g.move=null; g.inTube=false; g.state='ride'; $('ctl').classList.remove('air'); endStick();
    endRun(wiped); toast('문제가 생겨 이번 판을 마쳤어요');
  }catch(e2){ logErr(e2); leaveRun(); } }
const modalUp=()=>$('modal').classList.contains('on')||$('reveal').classList.contains('on');
function frame(now){ requestAnimationFrame(frame); const raw=(now-last)/1000; last=now; const dt=Math.min(Math.max(raw,0),0.1);
  try{ step(dt,raw); if(screen==='hud'&&game.ended&&!freeze&&!modalUp()){ orphanT+=dt; if(orphanT>0.6){ orphanT=0; if(onResult()) showResult(); else if(resRun!==game.runId) endRun(game.state==='wipe'); else leaveRun(); } } else orphanT=0; }
  catch(e){ recover(e); } }
addEventListener('error',e=>{ if(e&&e.error) errLog.push(String(e.message)); });
function step(dt,raw=dt){
  if(boardShop&&boardShop.isOpen){boardShop.draw(raw);return;}
  fcount++; ftime+=raw; if(ftime>1){fps=fcount/ftime;fcount=0;ftime=0;}
  W.spray.mat.uniforms.uK.value=renderer.domElement.height/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2)));
  if(screen==='hud'){
    if(!paused&&!freeze){ time+=dt; if(!stick) game.input=(UP.some(k=>keys.has(k))?1:0)-(DN.some(k=>keys.has(k))?1:0); const n=Math.ceil(dt/0.034)||1; for(let i=0;i<n;i++) game.update(dt/n); drawHud(); autoQ(raw); syncWorld(); }
    const g=game, sp=Math.max(0,Math.min(1,(g.v-g.vBase)/(g.vMax-g.vBase)));
    try{ audio.update(time,{on:!paused&&!g.ended,power:sp,spd:sp,carve:Math.abs(g.lean),air:g.state==='air',tube:g.tubeK,chase:g.chase}); }catch(e){}
    renderer.render(scene,camera);
  } else if(screen==='select'){ time+=dt; audio.update(time,{on:false,power:0,spd:0,carve:0});
    if(!view3d&&!camC) return;
    if(sCur){ idle-=dt; rot+=rotV*dt; rotV*=Math.exp(-5*dt);
      if(idle<=0){ const tgt=Math.round(rot/(Math.PI*2))*Math.PI*2+0.2+0.4*Math.sin(time*0.5); rot+=(tgt-rot)*(1-Math.exp(-2*dt)); }
      turn.rotation.y=rot; sCur.pose(standPose(camC&&camC[2]!=null?camC[2]:time,sCur.L.fem)); sCur.sway(dt,time); if(camC){ const ty=sCur.L.eye-camC[0]; scam.clearViewOffset(); scam.position.set(0,ty+0.05,camC[1]); scam.lookAt(0,ty,0); scam.updateProjectionMatrix(); } else frameCam(scam,innerWidth,innerHeight,stageRect(),sCur.L); sky2.position.copy(scam.position); }
    drawStudio(scam);
  } else { time+=dt; audio.update(time,{on:false,power:0,spd:0,carve:0}); }
}
function syncWorld(){ const U=W.ocean.U,g=game; $('gl').classList.toggle('mir',!!g.mirror); W.coast.fade(1-Math.min(1,(g.camK||0)*1.5)); if(g.surfer&&g.surfer.sp){ const dt=g.time-(g.surfer.lt??g.time); g.surfer.lt=g.time; g.surfer.sway(dt,g.time,[-0.025+(g.lean||0)*0.02,g.state==='air'?0.008:0,-0.012]); } U.uT.value=time; U.uD.value=g.d%4000; U.uBreak.value=-g.brkV; U.uChase.value=g.chaseV; U.uWx.value.y+=(((g.sec.K.chop?1:0)+(g.spot&&g.spot.storm||0)*0.6)-U.uWx.value.y)*0.05; sea.t=U.uT.value; sea.d=U.uD.value; sea.wx=U.uWx.value.x; sea.wy=U.uWx.value.y; W.ocean.sync(g.d); U.uLip.value.set(g.lipX,g.lipShift,g.tubeK,30-12*g.tubeK); U.uTint.value.copy(g.tint); const p=g.root.position; U.uS.value.set(p.x,p.y,p.z,g.state==='ride'?1:g.state==='lull'?0.6:0); U.uSF.value.set(g.fwd.x,g.fwd.z).normalize(); W.props.ringM.uniforms.uT.value=time; sky.mesh.position.copy(camera.position); }

async function boot(){
  applyQ(); const first=CHARS.find(c=>c.id===save.sel&&isUn(c))||CHARS[0]; total=5+5+3;
  $('ltxt').textContent='바다를 불러오는 중…';
  const [T,hdr,sk]=await Promise.all([Promise.all([tex('wnorm',1),tex('foam',1),tex('rock',1,1),tex('sand',1,1)]).then(([wnorm,foam,rock,sand])=>({wnorm,foam,rock,sand})),fetchBuf('assets/env.hdr',3),tex('sky_lo'),getChar(first.id)]);
  const setSky=t=>{t.flipY=false;t.wrapS=THREE.RepeatWrapping;t.needsUpdate=true;sky.U.uSky.value=t;}; setSky(sk);
  $('ltxt').textContent='햇빛을 준비하는 중…';
  const d=new RGBELoader().setDataType(THREE.HalfFloatType).parse(hdr); const half=THREE.DataUtils, cap=half.toHalfFloat(12);
  for(let i=0;i<d.data.length;i++) if((i&3)!==3&&half.fromHalfFloat(d.data[i])>12) d.data[i]=cap; // clamp sun, the key light supplies it
  const et=new THREE.DataTexture(d.data,d.width,d.height,THREE.RGBAFormat,THREE.HalfFloatType); et.mapping=THREE.EquirectangularReflectionMapping; et.minFilter=et.magFilter=THREE.LinearFilter; et.flipY=true; et.colorSpace=THREE.LinearSRGBColorSpace; et.needsUpdate=true;
  const pm=new THREE.PMREMGenerator(renderer); const env=pm.fromEquirectangular(et).texture; et.dispose(); pm.dispose();
  // three.js equirect: u = atan(z,x)/2pi+0.5 ; ours differs by -90deg + SKY_ROT
  scene.environment=studio.environment=env; scene.environmentIntensity=0.9; studio.environmentIntensity=0.85;
  const threeAz=(SUN_U-0.5)*Math.PI*2, myAz=Math.atan2(SUN.z,SUN.x); scene.environmentRotation.y=-(myAz-threeAz); studio.environmentRotation.y=1.5;
  W={scene,camera,ocean:makeOcean(sky,T),spray:new Spray(),wake:new Wake(T.foam),props:makeProps(T)};
  scene.add(W.ocean.group,W.spray.points,W.wake.mesh,(W.coast=makeCoast(sky)).group); buildStudio(T); game=new Game(W,ui); game.closeupOn=save.closeup!==false; game.beatOn=save.beat!==false; game.touchRhythm=mobile; game.landTouch=isTouch; applyQ();
  portraits.jun1='assets/p_jun1.webp';
  // warm up shaders
  game.start(first,getSurfer(first.id,'g'),first.cos[0],equippedBoard(save).id); syncWorld(); bakePortrait(first); standOn(first,0,false); sCur.pose(standPose(0,sCur.L.fem));
  try{ renderer.compile(scene,camera); renderer.toneMapping=THREE.NeutralToneMapping; renderer.compile(studio,scam);}catch(e){} renderer.toneMapping=THREE.ACESFilmicToneMapping; game.stop();
  window.__={LAND,sfx,audio,BOARDS,boardShop,studio,cur:()=>sCur,renderer,board:v=>{if(sBoard)sBoard.visible=v;},load:async i=>{await getChar(CHARS[i].id);await drain();},camCustom:(v)=>{camC=v;},showCos:(i,j)=>{const ch=CHARS[i];standOn(ch,j,false);},hold:()=>{window.__hold=1;},game,save,CHARS,SPOTS,openSpots,startRun:async(i,s)=>{if(s)save.spot=s;await getChar(CHARS[i].id);startRun(i);},applyRun,reveal,step:(n,dt=1/60)=>{for(let i=0;i<n;i++){time+=dt;game.update(dt);}drawHud();syncWorld();},freeze:v=>{freeze=v;},fps:()=>fps,tier:()=>tier,setTier,setRot:v=>{rot=v;rotV=0;idle=99;},set3d:v=>{view3d=!!v;refresh();},info:()=>({dpr:renderer.getPixelRatio(),calls:renderer.info.render.calls,tris:renderer.info.render.triangles}),openSelect,showScr,EN,OBS,MIX,TRICKS,MOVES,ui,errLog,ALL,WS,screen:()=>screen,layout:()=>{hudKey='';layoutHud();}};
  $('lbar').style.width='100%'; showScr('title'); $('load').style.opacity=0; setTimeout(()=>$('load').classList.remove('on'),500); requestAnimationFrame(t=>{last=t;frame(t);});
  // progressive: sharp sky, then the rest of the roster
  tex('sky_hi').then(t=>{setSky(t);sk.dispose();}).catch(()=>{});
  await drain();
  for(const c of CHARS){ try{ await getChar(c.id); await drain(); while(screen==='hud') await new Promise(r=>setTimeout(r,1000)); if(!thumbs[c.id+1]){ bakePortrait(c); if(screen==='select') refresh(); } }catch(e){} }
  window.__.allLoaded=true;
}
boot().catch(e=>{console.error(e);$('ltxt').textContent='불러오지 못했어요. 새로고침해 주세요.';});
if('serviceWorker' in navigator&&location.protocol==='https:') navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
