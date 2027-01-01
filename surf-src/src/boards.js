// v5.7 surfboards: shared by every rider, bought with in-game coins only. Stats 1..10, default is 5.
export const BOARD_STATS=[['spd','속도'],['turn','회전'],['air','에어/점프'],['bal','안정성']];
// v6.5: the landing gauge's green (perfect) band grows with the board's price: basic x1 ... most expensive x2
export const BOARDS=[
 {id:'basic',green:1,n:'기본 보드',price:0,st:[5,5,5,5],desc:'어느 파도에서나 무난하게 타는 올라운드 보드.',finN:'단일 핀',fin:'single',c:['#22b8cf','#1b2430','#f4f1ea'],w:1,l:1},
 {id:'sunset',green:1.15,n:'코랄 선셋',price:4000,st:[4,8,4,6],desc:'짧은 턴이 빠른 보드. 지그재그 코스에 좋아요.',finN:'트윈 핀',fin:'twin',c:['#ff6b4a','#ffc857','#7b2d5e'],w:1.08,l:.94},
 {id:'wood',green:1.3,n:'송정 우드 롱',price:5500,st:[5,4,3,9],desc:'흔들림이 적고 착지가 넉넉한 넓은 롱보드.',finN:'대형 우드 핀',fin:'long',c:['#c8945a','#f3e2bc','#2f6f62'],w:1.13,l:1.08},
 {id:'mint',green:1.45,n:'민트 스카이',price:7000,st:[5,5,9,3],desc:'가볍고 높이 떠오르는 에어 전용 보드.',finN:'쿼드 핀',fin:'quad',c:['#43e0c1','#effff7','#167d9c'],w:.98,l:.96},
 {id:'arrow',green:1.6,n:'블루 애로우',price:9000,st:[9,4,5,4],desc:'좁고 길쭉한 코로 곧게 질주하는 스피드 보드.',finN:'스러스터 핀',fin:'thruster',c:['#1556c7','#5ce1ff','#ffffff'],w:.88,l:1.08},
 {id:'ember',green:1.75,n:'크림슨 엠버',price:12000,st:[7,7,6,3],desc:'속도와 회전을 함께 살린 공격적인 보드.',finN:'레드 스러스터',fin:'thruster',c:['#32151f','#ff3d32','#ffa733'],w:.96,l:1},
 {id:'aurora',green:1.9,n:'오로라 드리프트',price:15000,st:[6,6,4,8],desc:'빠른 순항과 안정적인 착지를 갖춘 큰 파도용 보드.',finN:'오로라 쿼드',fin:'quad',c:['#102344','#39e6a4','#a56cff'],w:1.04,l:1.06},
 {id:'nebula',green:2,n:'골든 네뷸라',price:20000,st:[7,4,8,5],desc:'빠르게 달리며 높이 뛰어오르는 컬렉션 보드.',finN:'골드 트윈 핀',fin:'twin',c:['#211344','#f4c95d','#ff78c8'],w:1,l:1.02},
];
export const boardById=id=>BOARDS.find(b=>b.id===id)||BOARDS[0];
export const ownsBoard=(s,id)=>id==='basic'||(Array.isArray(s.boards)&&s.boards.includes(id));
export function equippedBoard(s){ return s&&ownsBoard(s,s.board)?boardById(s.board):BOARDS[0]; }
export function migrateBoards(s){
 const a=Array.isArray(s.boards)?s.boards:[];
 s.boards=['basic',...new Set(a.filter(id=>id!=='basic'&&BOARDS.some(b=>b.id===id)))];
 if(!BOARDS.some(b=>b.id===s.board)||!ownsBoard(s,s.board)) s.board='basic';
}
export function buyBoard(s,id){
 const b=BOARDS.find(x=>x.id===id); if(!b) return 'invalid';
 if(ownsBoard(s,id)) return 'owned';
 if(s.coins<b.price) return 'poor';
 s.coins-=b.price; s.boards.push(id); s.board=id; return 'ok';
}
export function equipBoard(s,id){
 if(!BOARDS.some(b=>b.id===id)||!ownsBoard(s,id)) return false;
 s.board=id; return true;
}
// gameplay multipliers relative to the default board
export function boardFx(b){ const [spd,turn,air,bal]=(b||BOARDS[0]).st.map(v=>v-5);
 return {spd:1+spd*.02,turn:1+turn*.06,air:1+air*.04,green:(b||BOARDS[0]).green||1,damage:1-bal*.06,stat:{spd,turn,air,bal}}; }

const cache={};
function flower(x,cx,cy,r,col,center){ x.fillStyle=col; for(let i=0;i<5;i++){ const a=i/5*Math.PI*2; x.beginPath(); x.ellipse(cx+Math.cos(a)*r*.62,cy+Math.sin(a)*r*.62,r*.55,r*.34,a,0,Math.PI*2); x.fill(); } x.fillStyle=center; x.beginPath(); x.arc(cx,cy,r*.25,0,Math.PI*2); x.fill(); }
export function boardCanvas(id){
 if(cache[id]) return cache[id];
 const b=boardById(id), cv=document.createElement('canvas'); cv.width=256; cv.height=1024;
 const x=cv.getContext('2d'), c=b.c; let seed=7; const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647);
 const grad=(...cs)=>{const g=x.createLinearGradient(0,0,0,1024);cs.forEach((v,i)=>g.addColorStop(i/(cs.length-1),v));return g;};
 if(b.id==='sunset'){
  x.fillStyle=grad('#7b2d5e','#e64f62','#ff8b45','#ffc857','#ff6b4a','#7b2d5e');x.fillRect(0,0,256,1024);
  x.fillStyle='#ffe7a0';x.beginPath();x.arc(128,280,92,0,Math.PI*2);x.fill();
  x.fillStyle='#ef6650';for(let i=0;i<5;i++)x.fillRect(0,285+i*19,256,4+i*2);
  ['#7b2d5e','#ffcf78','#ff6b4a','#4b234f','#ffb35c'].forEach((col,i)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,1024);for(let px=0;px<=256;px+=8)x.lineTo(px,410+i*105+Math.sin(px/256*Math.PI*2+i)*30);x.lineTo(256,1024);x.closePath();x.fill();});
  flower(x,92,690,43,'#ffe3b0','#e64f62');flower(x,167,590,30,'#ff9d7a','#7b2d5e');
 }else if(b.id==='wood'){
  const cols=['#c8945a','#e0b982','#b9814b','#efd5a6'];for(let i=0;i<8;i++){x.fillStyle=cols[i%4];x.fillRect(i*32,0,32,1024);}
  for(let i=0;i<46;i++){x.strokeStyle='rgba(92,55,25,.18)';x.lineWidth=1+rnd()*2;x.beginPath();const px=rnd()*256;x.moveTo(px,0);for(let y=0;y<=1024;y+=64)x.lineTo(px+Math.sin(y/110+i)*3,y);x.stroke();}
  for(const y of [150,700]){x.fillStyle='#2f6f62';x.fillRect(0,y,256,90);x.fillStyle='#f3e2bc';x.fillRect(0,y+14,256,8);x.fillRect(0,y+68,256,8);
   x.strokeStyle='#f3e2bc';x.lineWidth=6;for(const yy of [y+36,y+51]){x.beginPath();for(let px=0;px<=256;px+=8){const py=yy+Math.sin(px/256*Math.PI*6)*7;px?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();}}
 }else if(b.id==='mint'){
  x.fillStyle=grad('#effff7','#9ff3df','#43e0c1','#167d9c');x.fillRect(0,0,256,1024);
  for(let i=0;i<6;i++){const y=100+i*125;x.fillStyle=i%2?'rgba(255,255,255,.88)':'#167d9c';x.beginPath();x.moveTo(-10,y+150);x.lineTo(128,y);x.lineTo(266,y+150);x.lineTo(266,y+195);x.lineTo(128,y+45);x.lineTo(-10,y+195);x.closePath();x.fill();}
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(128,470,58,0,Math.PI*2);x.fill();
 }else if(b.id==='arrow'){
  x.fillStyle=grad('#0c2d78','#1556c7','#0b3b9e');x.fillRect(0,0,256,1024);
  x.save();x.translate(128,0);for(const [w,col] of [[100,'#ffffff'],[76,'#1556c7'],[54,'#5ce1ff'],[14,'#0c2d78']]){x.fillStyle=col;x.beginPath();x.moveTo(0,0);x.lineTo(w/2,180);x.lineTo(w/2,1024);x.lineTo(-w/2,1024);x.lineTo(-w/2,180);x.closePath();x.fill();}x.restore();
  for(let row=0;row<3;row++)for(let col=0;col<8;col++){x.fillStyle=(row+col)%2?'#ffffff':'#0c2d78';x.fillRect(col*32,300+row*32,32,32);}
  x.strokeStyle='#5ce1ff';x.lineWidth=12;for(const side of [-1,1]){x.beginPath();x.moveTo(128+side*128,480);x.lineTo(128+side*55,650);x.lineTo(128+side*55,1024);x.stroke();}
 }else if(b.id==='ember'){
  x.fillStyle=grad('#32151f','#1b1420','#3b1620');x.fillRect(0,0,256,1024);
  const flame=(scale,col)=>{x.save();x.translate(128,1024);x.scale(scale,1);x.fillStyle=col;x.beginPath();x.moveTo(-128,0);x.lineTo(-128,-1000);x.bezierCurveTo(-70,-840,-125,-740,-60,-590);x.bezierCurveTo(-65,-760,10,-780,0,-1010);x.bezierCurveTo(45,-850,100,-790,65,-620);x.bezierCurveTo(110,-700,105,-820,128,-930);x.lineTo(128,0);x.closePath();x.fill();x.restore();};
  flame(1,'#e8322d');x.save();x.translate(0,170);flame(.68,'#ff8a2a');x.restore();x.save();x.translate(0,430);flame(.36,'#ffd166');x.restore();
  for(let i=0;i<28;i++){x.fillStyle=i%2?'#ffcf70':'#ff8a2a';x.beginPath();x.arc(rnd()*256,rnd()*300,2+rnd()*4,0,Math.PI*2);x.fill();}
 }else if(b.id==='aurora'){
  x.fillStyle=grad('#0b1733','#102344','#1d1745','#0b2038');x.fillRect(0,0,256,1024);
  for(let i=0;i<70;i++){x.fillStyle='rgba(255,255,255,'+(.35+rnd()*.65)+')';x.beginPath();x.arc(rnd()*256,rnd()*1024,.8+rnd()*2,0,Math.PI*2);x.fill();}
  for(let k=0;k<3;k++){const g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,k===1?'#a56cff':'#39e6a4');g.addColorStop(1,k===1?'#39e6a4':'#a56cff');
   x.strokeStyle=g;for(const [lw,al] of [[54,.18],[30,.4],[12,.95]]){x.globalAlpha=al;x.lineWidth=lw;x.beginPath();for(let y=-20;y<=1044;y+=16){const px=128+Math.sin(y/170+k*1.5)*72;y===-20?x.moveTo(px,y):x.lineTo(px,y);}x.stroke();}}
  x.globalAlpha=1;
 }else if(b.id==='nebula'){
  x.fillStyle=grad('#160d30','#3a1760','#211344','#120c2b');x.fillRect(0,0,256,1024);
  for(const [cx,cy,r,col] of [[60,300,160,'rgba(255,91,180,.65)'],[210,570,180,'rgba(76,150,255,.55)'],[80,790,140,'rgba(255,120,200,.4)']]){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(30,10,60,0)');x.fillStyle=g;x.fillRect(0,0,256,1024);}
  const star=(cx,cy,r)=>{x.fillStyle='#f4c95d';x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?r*.32:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}x.closePath();x.fill();};
  for(let i=0;i<55;i++){x.fillStyle='#fff4d6';x.beginPath();x.arc(rnd()*256,rnd()*1024,.8+rnd()*1.8,0,Math.PI*2);x.fill();}
  x.strokeStyle='#f4c95d';x.lineWidth=5;x.beginPath();x.ellipse(128,400,94,32,-.45,0,Math.PI*2);
  x.fillStyle='#f4c95d';x.beginPath();x.arc(128,400,55,0,Math.PI*2);x.fill();x.fillStyle='#5c287f';for(let i=-1;i<=1;i++)x.fillRect(70,400+i*18,116,7);
  x.stroke();star(105,160,30);star(165,590,23);star(85,690,17);star(170,90,13);
  x.fillStyle='#f4c95d';x.fillRect(24,0,5,1024);x.fillRect(227,0,5,1024);
 }
 // central stringer and traction pad
 if(b.id!=='basic'){
  x.fillStyle=b.id==='wood'?'#6b4325':'rgba(255,255,255,.34)';x.fillRect(127,0,2,1024);
  x.fillStyle='rgba(20,25,34,.88)';x.beginPath();
  x.moveTo(57,810);x.lineTo(199,810);x.lineTo(195,918);x.lineTo(61,918);x.closePath();x.fill();
  x.beginPath();x.moveTo(61,930);x.lineTo(195,930);x.lineTo(174,986);x.lineTo(82,986);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.16)';for(let y=822;y<978;y+=16)for(let px=70;px<190;px+=16)x.fillRect(px,y,7,5);
  x.fillStyle=c[1];x.fillRect(61,921,134,5);
 }
 cv.dataset.board=b.id; return cache[id]=cv;
}
