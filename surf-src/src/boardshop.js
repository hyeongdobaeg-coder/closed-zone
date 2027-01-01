import * as THREE from 'three';
import { BOARDS, BOARD_STATS, boardById, ownsBoard, equippedBoard, buyBoard, equipBoard, boardCanvas, boardFx } from './boards.js';
import { makeBoard, disposeBoard } from './fx.js';

const fmt=n=>Math.floor(n).toLocaleString('ko-KR');
const thumbs={};
function thumbnail(b){
 if(thumbs[b.id])return thumbs[b.id];
 let src;
 if(b.id==='basic'){
  src=document.createElement('canvas');src.width=256;src.height=1024;const x=src.getContext('2d');
  x.fillStyle='#f4f1ea';x.fillRect(0,0,256,1024);x.fillStyle=b.c[0];x.fillRect(0,0,256,330);
  x.fillStyle=b.c[1];x.beginPath();x.moveTo(0,330);x.lineTo(256,250);x.lineTo(256,420);x.lineTo(0,500);x.fill();
  x.fillStyle=b.c[2];x.fillRect(0,530,256,18);x.fillRect(0,566,256,8);x.fillStyle='#6b4a2c';x.fillRect(126,0,4,1024);
  x.fillStyle='#222831';x.fillRect(60,800,136,190);
 }else src=boardCanvas(b.id);
 const c=document.createElement('canvas');c.width=100;c.height=200;const x=c.getContext('2d');
 x.beginPath();x.moveTo(50,2);x.bezierCurveTo(78,30,91,80,89,125);x.bezierCurveTo(88,165,77,194,60,197);
 x.lineTo(40,197);x.bezierCurveTo(23,194,12,165,11,125);x.bezierCurveTo(9,80,22,30,50,2);x.closePath();
 x.save();x.clip();x.drawImage(src,0,0,100,200);x.restore();x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=1.5;x.stroke();
 return thumbs[b.id]=c.toDataURL('image/png');
}
const pct=v=>(v>0?'+':'')+Math.round(v*100)+'%';
export function createBoardShop({renderer,studio,save,store,toast,sfx,syncDone,onClose,onOutfits}){
 const el=document.createElement('div');el.id='boardShop';el.className='scr';
 el.innerHTML=`<div class="bs-top"><button class="pill glass" id="bsBack">‹ 뒤로</button><h2>상점</h2><span class="bs-sp"></span><span class="pill glass coin" id="bsCoins"></span></div>
 <div class="shop-tabs"><button data-shop-tab="outfits">👗 의상</button><button class="sel" aria-current="page">🏄 서핑보드</button></div>
 <div class="bs-main">
  <div class="bs-preview" id="bsPreview"><canvas id="bsCanvas"></canvas><button class="pill glass bs-flip" id="bsFlip">↻ 핀 보기</button><small class="bs-tip">드래그해서 돌려 보세요</small></div>
  <div class="bs-detail" id="bsDetail"></div>
  <div class="bs-list board-scroll" id="bsList"></div>
  <div class="bs-foot"><button class="btn" id="bsGo"></button><div id="bsNote"></div></div>
 </div>`;
 document.body.insertBefore(el,document.getElementById('modal'));
 const $=id=>document.getElementById(id);
 const sc=new THREE.Scene();
 sc.add(new THREE.HemisphereLight(0xffffff,0x426276,1.6));
 const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(-2,3,4);sc.add(key);
 const rim=new THREE.DirectionalLight(0xc4ecff,1.6);rim.position.set(3,-1,2);sc.add(rim);
 const rimB=new THREE.DirectionalLight(0xffffff,1.8);rimB.position.set(-1,1,-4);sc.add(rimB);
 const tilt=new THREE.Group(), spin=new THREE.Group();tilt.add(spin);sc.add(tilt);
 const cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,30);cam.position.set(0,0,8);cam.lookAt(0,0,0);
 let open=false,sel='basic',mesh=null,angle=0,drag=null,underside=false,confirm=null,clock=0;
 const canvas=$('bsCanvas'),ctx=canvas.getContext('2d');

 function choose(id){
  sel=boardById(id).id;confirm=null;
  if(mesh){spin.remove(mesh);disposeBoard(mesh);}
  const b=boardById(sel);mesh=makeBoard(b.c,b.id);mesh.rotation.x=Math.PI/2;
  spin.add(mesh);angle=underside?Math.PI:0;
  renderUI();
 }
 function renderUI(){
  const b=boardById(sel),own=ownsBoard(save,b.id),eq=equippedBoard(save).id===b.id,fx=boardFx(b);
  $('bsCoins').textContent=fmt(save.coins);
  $('bsPreview').style.setProperty('--bc',b.c[0]);
  const dmg=Math.round((fx.damage-1)*100), gp=Math.round((fx.green-1)*100);
  const effects=[pct(fx.spd-1),pct(fx.turn-1),pct(fx.air-1),dmg?'충돌 피해 '+(dmg>0?'+':'−')+Math.abs(dmg)+'%':'충돌 피해 0%'];
  const greenRow=`<div class="bs-stat" data-stat="green"><div><span>착지 초록 칸</span><b class="${gp>0?'up':''}">${gp?'+'+gp+'%':'기본'}</b></div><div class="bs-bar"><u style="width:${Math.round(fx.green/2*100)}%"></u></div></div>`;
  $('bsDetail').innerHTML=`<div class="bs-name"><small>${b.id==='basic'?'무료':'공유 서핑보드'}</small><h3>${b.n}</h3><p>${b.desc}</p><em>${b.finN}</em></div>
   <div class="bs-stats">${BOARD_STATS.map(([,n],i)=>{const v=b.st[i],d=v-5;return `<div class="bs-stat" data-stat="${BOARD_STATS[i][0]}"><div><span>${n}</span><b class="${d>0?'up':d<0?'down':''}">${v}/10 <i>${effects[i]}</i></b></div><div class="bs-bar"><u class="${d<0?'low':''}" style="width:${v*10}%"></u></div></div>`;}).join('')}${greenRow}</div>`;
  const y=$('bsList').scrollTop;
  $('bsList').innerHTML=BOARDS.map(o=>{
   const st=equippedBoard(save).id===o.id?'<span class="bs-eq">장착 중</span>':ownsBoard(save,o.id)?'<span>보유</span>':`<span class="coin ${save.coins>=o.price?'can':''}">${fmt(o.price)}</span>`;
   return `<button class="bs-card${o.id===sel?' sel':''}" data-board="${o.id}" style="--bc:${o.c[0]}"><span class="bs-img"><img alt="" src="${thumbnail(o)}"></span><b>${o.n}</b>${st}</button>`;
  }).join('');
  $('bsList').scrollTop=y;
  const go=$('bsGo');go.disabled=eq;
  go.textContent=eq?'장착 중':own?'이 보드 장착하기':save.coins<b.price?`코인이 ${fmt(b.price-save.coins)}개 부족해요`:confirm===b.id?`구매 확정 · ${fmt(b.price)} 코인`:`${fmt(b.price)} 코인으로 구매`;
  $('bsNote').textContent=confirm===b.id?'한 번 더 누르면 구매하고 바로 장착해요':'모든 라이더가 함께 사용할 수 있어요 · 기본 보드 대비 성능';
  $('bsFlip').textContent=underside?'↻ 윗면 보기':'↻ 핀 보기';
 }
 function close(){
  if(!open)return;open=false;el.classList.remove('on');drag=null;
  if(mesh){spin.remove(mesh);disposeBoard(mesh);mesh=null;}
 }
 el.addEventListener('click',e=>{
  const card=e.target.closest('[data-board]');if(card){choose(card.dataset.board);return;}
  if(e.target.closest('[data-shop-tab="outfits"]')){close();onOutfits();return;}
 });
 $('bsBack').onclick=()=>{close();onClose();};
 $('bsFlip').onclick=()=>{underside=!underside;$('bsFlip').textContent=underside?'↻ 윗면 보기':'↻ 핀 보기';angle=underside?Math.PI:0;};
 $('bsGo').onclick=()=>{
  const b=boardById(sel);
  if(ownsBoard(save,b.id)){equipBoard(save,b.id);store(save);toast(b.n+' 장착 완료!');renderUI();return;}
  if(save.coins<b.price){toast('코인이 '+fmt(b.price-save.coins)+'개 부족해요');return;}
  if(confirm!==b.id){confirm=b.id;renderUI();return;}
  confirm=null;
  if(buyBoard(save,b.id)==='ok'){syncDone(save);store(save);sfx.buy();toast(b.n+' 구매 완료! 바로 장착했어요');}
  renderUI();
 };
 const pv=$('bsPreview');
 pv.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={x:e.clientX,a:angle};pv.setPointerCapture(e.pointerId);});
 pv.addEventListener('pointermove',e=>{if(drag)angle=drag.a+(e.clientX-drag.x)*.016;});
 pv.addEventListener('pointerup',()=>{drag=null;});pv.addEventListener('pointercancel',()=>{drag=null;});

 function draw(dt){
  if(!open||!mesh)return;
  const r=pv.getBoundingClientRect();if(r.width<2||r.height<2)return;
  clock+=dt;
  const target=underside?Math.PI:0;
  if(!drag){const diff=Math.atan2(Math.sin(target-angle),Math.cos(target-angle));angle+=diff*(1-Math.exp(-3.2*dt));}
  const wide=r.width>r.height*1.25;
  tilt.rotation.set(0,0,wide?-Math.PI/2+.12:-.18);
  spin.rotation.set(.10,angle+(drag?0:(underside?-.65:0)+Math.sin(clock*1.1)*.25),0,'YXZ');
  tilt.position.y=.07+Math.sin(clock*1.4)*.025;
  const aspect=r.width/r.height;
  // fit the entire board in either orientation
  let vh=wide?1.45:2.36;
  const vwNeed=wide?2.40:1.20;
  vh=Math.max(vh,vwNeed/aspect);
  cam.left=-vh*aspect/2;cam.right=vh*aspect/2;cam.top=vh/2;cam.bottom=-vh/2;cam.updateProjectionMatrix();
  sc.environment=studio.environment;sc.environmentIntensity=.8;
  const cw=renderer.domElement.width,ch=renderer.domElement.height,pr=renderer.getPixelRatio();
  const scale=Math.min(1,innerWidth/r.width,innerHeight/r.height);
  const vw=Math.max(1,Math.floor(r.width*scale)),vh2=Math.max(1,Math.floor(r.height*scale));
  const oldTarget=renderer.getRenderTarget(),tone=renderer.toneMapping,exp=renderer.toneMappingExposure;
  const clear=renderer.getClearColor(new THREE.Color()),alpha=renderer.getClearAlpha();
  renderer.setRenderTarget(null);renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=.95;
  renderer.setClearColor(0x000000,0);
  renderer.setViewport(0,0,vw,vh2);renderer.setScissor(0,0,vw,vh2);renderer.setScissorTest(true);renderer.clear();
  renderer.render(sc,cam);
  const sw=Math.min(cw,Math.floor(vw*pr)),sh=Math.min(ch,Math.floor(vh2*pr));
  if(canvas.width!==sw||canvas.height!==sh){canvas.width=sw;canvas.height=sh;}
  ctx.clearRect(0,0,sw,sh);ctx.drawImage(renderer.domElement,0,ch-sh,sw,sh,0,0,sw,sh);
  renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight);
  renderer.setClearColor(clear,alpha);renderer.toneMapping=tone;renderer.toneMappingExposure=exp;renderer.setRenderTarget(oldTarget);
 }
 return {
  get isOpen(){return open;},
  open(){open=true;underside=false;el.classList.add('on');const eq=equippedBoard(save).id;choose(eq==='basic'?'sunset':eq);draw(0);},
  close,draw,
  info(){return {open,selected:sel,board:mesh&&mesh.userData.boardId,fins:mesh?mesh.children.length:0};}
 };
}
