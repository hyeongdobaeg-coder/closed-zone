import * as THREE from 'three';
// Wave profile along the line. Sections are sampled at fixed spacing in world distance.
// Each sample: H height, W face width, C concavity (0 gentle .. 1 hollow), F foam (closeout).
export const WAVE={H:9,W:13,C:0.45,STEP:10,N:40};
const smp=new Float32Array(4*4096);
export const profile={base:0,n:0};
// v4.7 wave cycle: k scales every height in the profile (1 = full wave, 0 = flat sea), foam adds wash while a wave dies, soft rounds the face
export const cyc={k:1,foam:0,soft:0,off:0,wide:0,swell:0};
// v6.7: the ocean shader's clock, distance and weather, copied each frame so waterY can add the same chop the player sees
export const sea={t:0,d:0,wx:1,wy:0};
export function resetCyc(){ cyc.k=1; cyc.foam=0; cyc.soft=0; cyc.off=0; cyc.wide=0; cyc.swell=0; }
export function setProfile(base,arr,n){ profile.base=base; profile.n=n; smp.set(arr.subarray(0,n*4)); }
const _s={H:9,W:13,C:0.45,F:0};
export function sampleAt(d,o=_s){ let f=(d-profile.base)/WAVE.STEP; const n=profile.n; if(!n){o.H=9;o.W=13;o.C=0.45;o.F=0;return o;} f=Math.min(n-1.001,Math.max(0,f)); const i=f|0,k=i*4,t=f-i;
  o.H=smp[k]+(smp[k+4]-smp[k])*t; o.W=smp[k+1]+(smp[k+5]-smp[k+1])*t; o.C=smp[k+2]+(smp[k+6]-smp[k+2])*t; o.F=smp[k+3]+(smp[k+7]-smp[k+3])*t;
  if(cyc.k<1||cyc.foam>0||cyc.soft>0){ o.H=Math.max(0.02,o.H*cyc.k); o.C*=1-cyc.soft; o.F=Math.max(o.F*Math.min(1,cyc.k*1.5),cyc.foam); if(cyc.swell) o.F=0; } return o; }
// shape(u,C): blend between a straight ramp-ish curve and a cupped one
function shape(u,C){ const soft=u*u*(1.6-0.6*u), hard=u*u*u*(0.4+0.6*u); return soft+(hard-soft)*C; }
export function faceY(x,P=WAVE){ const u=Math.min(1,Math.max(0,1-x/P.W)); return P.H*shape(u,P.C); }
export function faceSlope(x,P=WAVE){ const e=0.02*P.W, x0=Math.max(0,x-e), x1=Math.min(P.W,Math.max(x+e,0.04*P.W)); return (faceY(x0,P)-faceY(x1,P))/(x1-x0); }
// logical distance along the face; fixed so that gameplay ranges stay put whatever the size
const TBL=[]; { let acc=0; const y0=u=>9*(u*u*(0.55+0.45*u)); TBL.push([0,0]); for(let i=1;i<=200;i++){acc+=Math.hypot(13/200,y0(i/200)-y0((i-1)/200));TBL.push([acc,i/200]);} }
export const FACE_LEN=TBL[200][0];
export function sToX(s,P=WAVE){ if(s<=0) return P.W-s; if(s>=FACE_LEN) return 0; let lo=0,hi=200; while(hi-lo>1){const m=(lo+hi)>>1; if(TBL[m][0]<s) lo=m; else hi=m;} const u=TBL[lo][1]+(TBL[hi][1]-TBL[lo][1])*(s-TBL[lo][0])/(TBL[hi][0]-TBL[lo][0]); return P.W*(1-u); }

// Lip cross-section. reach is how far out the sheet lands when fully thrown.
export const LIP_REACH=0.86;
export const SUN_U=0.5947, SUN_V=0.2324;
export const SKY_ROT=0.75;
function skyDir(u,v){ const th=(u-0.5)*Math.PI*2+SKY_ROT, el=(0.5-v)*Math.PI; return new THREE.Vector3(Math.cos(el)*Math.sin(th),Math.sin(el),-Math.cos(el)*Math.cos(th)); }
export const SUN=skyDir(SUN_U,SUN_V).normalize();

const SKYFN=`
uniform sampler2D uSky; uniform vec3 uSun; uniform float uRot; uniform vec3 HOR; uniform vec3 uZen; uniform vec2 uGrade; uniform vec3 uLight;
vec3 delin(vec3 c){ vec3 l=pow(c,vec3(2.2)); float g=dot(l,vec3(.3,.59,.11)); l=mix(vec3(g),l,0.8); return l/(1.05-l*0.7); }
vec2 skyUV(vec3 d){ float u=(atan(d.x,-d.z)-uRot)/6.2831853+0.5; float v=0.5-asin(clamp(d.y,0.0,1.0))/3.14159265; return vec2(u,clamp(v/0.515625,0.002,0.96)); }
vec3 grade(vec3 l,vec3 d){ float g=dot(l,vec3(.3,.59,.11)); l=max(mix(vec3(g),l,uGrade.y),0.0);
  vec3 ramp=mix(HOR,uZen,pow(clamp(d.y*2.2,0.0,1.0),0.9)); float cl=clamp((g-0.25)/0.9,0.0,1.2); return mix(l,ramp*(0.75+cl*1.3)+HOR*cl*0.25,uGrade.x); }
vec3 skyCol(vec3 d,float lod){ return grade(delin(textureLod(uSky,skyUV(d),lod).rgb),d); }
`;
const POST=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;
export function makeSky(){
  const U={uSky:{value:null},uSun:{value:SUN},uRot:{value:SKY_ROT},HOR:{value:new THREE.Vector3(0.55,0.64,0.74)},uZen:{value:new THREE.Vector3(0.2,0.4,0.8)},uGrade:{value:new THREE.Vector2(0,1)},uLight:{value:new THREE.Vector3(1,1,1)}};
  const m=new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,depthTest:false,
    vertexShader:'varying vec3 vD; void main(){vD=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww;}',
    fragmentShader:'varying vec3 vD;'+SKYFN+`
void main(){ vec3 d=normalize(vD); vec2 uv=skyUV(d);
  vec3 l=grade(delin(textureLod(uSky,uv,0.0).rgb),d);
  float s=max(dot(d,uSun),0.0); l+=vec3(1.0,0.9,0.75)*(pow(s,1500.0)*10.0+pow(s,80.0)*0.3)*min(uLight.g*uLight.g,1.2);
  l+=HOR*uGrade.x*0.5*pow(s,6.0);
  l=mix(l,HOR,smoothstep(0.05,0.0,d.y));
  gl_FragColor=vec4(l,1.);`+POST+'}'});
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(100,48,24),m); mesh.renderOrder=-10; mesh.frustumCulled=false;
  return {mesh,U};
}
const WAVEFN=`
uniform vec4 uP[36]; uniform float uPo; uniform vec4 uLip; // x: throw length, y: whitewater shift, z: unused
uniform vec4 uCyc; // v4.7 x: crest offset out to sea, y: wave presence, z: swell roundness, w: wide swell envelope
vec4 P; // H W C F for the current a
void pickP(float a){ float f=clamp((a+uPo)/10.0,0.0,34.99); int i=int(f); P=mix(uP[i],uP[i+1],f-float(i)); }
float prof(float x){ float u=clamp(1.0-x/P.y,0.0,1.0); float f=P.x*mix(u*u*(1.6-0.6*u),u*u*u*(0.4+0.6*u),P.z);
  if(uCyc.z>0.0){ float q=x/(P.y*1.2); f=mix(f,P.x*exp(-q*q*2.2)*(1.0-smoothstep(30.0,44.0,x)),uCyc.z); } return f; }
float amp(float a){ float A=mix(1.0,0.0,smoothstep(70.0,290.0,a))*mix(0.6,1.0,smoothstep(-70.0,-25.0,a));
  if(uCyc.w>0.0) A=mix(A,mix(1.0,0.15,smoothstep(120.0,700.0,abs(a-60.0))),uCyc.w); return A; }
#define WH (P.x)
#define WW (P.y)
`;
export function makeOcean(sky,tex){
  const U=Object.assign({},sky.U,{uT:{value:0},uD:{value:0},uN:{value:tex.wnorm},uF:{value:tex.foam},uQ:{value:1},uBreak:{value:-14},
    uS:{value:new THREE.Vector4()},uSF:{value:new THREE.Vector2(0,-1)},
    uP:{value:Array.from({length:36},()=>new THREE.Vector4(9,13,0.45,0))},uPo:{value:60},uLip:{value:new THREE.Vector4(16,0,0,30)},uTint:{value:new THREE.Vector3(1,1,1)},uChase:{value:0},uDeep:{value:new THREE.Vector3(0.004,0.05,0.09)},uMid:{value:new THREE.Vector3(0,0.105,0.14)},uGlow:{value:new THREE.Vector3(0.1,0.55,0.46)},uWx:{value:new THREE.Vector2(1,0)},uCyc:{value:new THREE.Vector4(0,1,0,0)}});
  const vary='uniform float uT,uD,uBreak; uniform vec2 uWx; attribute vec2 aG; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vLip; varying vec4 vP;\n';
  const vs=vary+WAVEFN+`
uniform float uRib;
vec3 surf(vec2 g){
  float x=g.x, a=g.y, z=-a, A=amp(a), wz=z-uD; pickP(a);
  if(uRib>0.5){ // approaching swell on its own ribbon
    float hs = x>=0.0 ? prof(x)*A : WH*A*exp(-pow(max(-x,0.0)/(16.0+uCyc.z*14.0),1.6));
    hs-=0.9*(1.0-smoothstep(0.0,2.5,hs))*smoothstep(0.0,25.0,uCyc.x)+0.0; hs-=0.6*smoothstep(40.0,48.0,x)+0.6*smoothstep(-55.0,-70.0,x);
    return vec3(x-uCyc.x,hs,z); }
  float h = x>=0.0 ? prof(x)*A : WH*A*exp(-pow(max(-x,0.0)/(16.0+uCyc.z*14.0),1.6));
  float pres=uCyc.y, wx=x;
  float fl=max(clamp(smoothstep(WW*1.2,WW*2.5,x)+smoothstep(-10.0,-30.0,x),0.0,1.0),1.0-pres);
  float sw=sin(wz*0.11+wx*0.05+uT*0.8)*0.35+sin(wz*0.23-wx*0.19+uT*1.3)*0.18+sin(wx*0.4+wz*0.17-uT*1.7)*0.1;
  h+=sw*fl*(1.0-smoothstep(150.,500.,length(vec2(wx,a))))*uWx.x*mix(0.45,1.0,pres);
  h+=uWx.y*0.22*sin(wz*1.1+wx*0.7+uT*3.0)*sin(wz*0.63-wx*1.2)*(1.0-smoothstep(20.,80.,abs(a)))*pres;
  float b=smoothstep(uBreak-20.0+uLip.y,uBreak-40.0+uLip.y,a)*(1.0-smoothstep(WW,WW*2.2,x))*smoothstep(-14.,-4.,x);
  h=mix(h,WH*0.5*A*(1.0-smoothstep(-4.0,WW*2.0,x))+0.35*pres*sin(wz*0.9+x*1.3+uT*4.0)*(1.0-smoothstep(WW,WW*2.0,x)),b*pres*(1.0-uCyc.z));
  h+=pres*P.w*(0.6+1.0*smoothstep(4.0,30.0,abs(a)))*(0.6+0.4*sin(wz*0.7+x*1.1+uT*5.0)*sin(wz*0.43-x*0.8+uT*3.0))*smoothstep(0.0,3.0,x)*(1.0-smoothstep(WW,WW*1.6,x));
  return vec3(x,h,z);
}
void main(){ vec3 p=surf(aG); float e=0.2; vec3 px=surf(aG+vec2(e,0.))-p, pa=surf(aG+vec2(0.,e))-p;
  pickP(aG.y); vP=P; vN=normalize(cross(px,pa)); vW=p; vG=aG; vLip=0.0; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
  const fs=`uniform float uRib; uniform float uT,uD,uBreak,uQ; uniform sampler2D uN,uF; uniform vec4 uS; uniform vec2 uSF; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vLip; varying vec4 vP; uniform vec3 uTint; uniform float uChase; uniform vec3 uDeep,uMid,uGlow; uniform vec2 uWx;
`+SKYFN+WAVEFN+`
void main(){ P=vP;
  vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
  float wz=vW.z-uD; float isL=step(0.001,vLip);
  float gx=isL>0.5?vW.x:vG.x, pres=uCyc.y*(uRib>0.5?mix(1.0,smoothstep(0.0,0.35,vW.y/max(WH,0.02)),smoothstep(0.0,30.0,uCyc.x)):1.0);
  float face=(1.0-smoothstep(WW*0.95,WW*1.6,gx))*smoothstep(-3.0,0.5,gx)*pres;
  float hy=clamp(vW.y/max(WH,0.02),0.0,1.0)*pres;
  float cr=gx-vW.y*0.8;
  vec2 fw=vec2(wz,cr);
  vec2 fu=vec2(wz*0.9+cr*0.15,cr*0.7-uT*1.6);
  if(isL>0.5) fu=vec2(wz*1.5,vG.x-uT*6.0);
  vec2 ow=vec2(wz,vW.x)+vec2(uT*0.2,uT*0.5);
  vec2 base=mix(ow,fu,step(0.5,max(face,isL)));
  vec3 n1=texture2D(uN,base/8.0).xyz*2.-1.;
  vec3 n2=texture2D(uN,fw/21.0+vec2(-uT*0.01,uT*0.012)).xyz*2.-1.;
  vec2 nn=n1.xy*0.8+n2.xy*0.6;
  if(uQ>0.5){ nn+=(texture2D(uN,base/2.3+vec2(uT*0.03,uT*0.04)).xy*2.-1.)*0.5*(1.0-smoothstep(10.,45.,dist)); }
  float fade=1.0/(1.0+dist*0.015);
  vec3 N0=normalize(vN); float inner=0.0; if(dot(N0,V)<0.0){N0=-N0; inner=isL;}
  float ns=mix(0.45,0.24,face)*fade*(1.0+uWx.y*0.9*pres)*mix(0.7,1.0,pres);
  vec3 T=normalize(cross(N0,vec3(0.,0.,1.))+1e-4);
  vec3 N=normalize(N0+(vec3(0.,0.,1.)*nn.x+T*nn.y)*ns);
  float ndv=max(dot(N,V),0.0);
  float F=0.02+0.98*pow(1.0-ndv,5.0);
  vec3 R=reflect(-V,N); R.y=abs(R.y)+0.04; R=normalize(R);
  vec3 refl=skyCol(R,mix(1.5,4.5,1.0-fade));
  vec4 fm=texture2D(uF,fu*vec2(0.07,0.05));
  float sss=pow(smoothstep(0.0,1.05,hy),1.5)*max(face,0.3);
  vec3 deep=uDeep*uTint, turq=uMid*uTint, glow=uGlow*uTint;
  float inTube=uLip.z*(1.0-smoothstep(uBreak+uLip.x-10.0,uBreak+uLip.x+6.0,vG.y))*(1.0-isL)*face;
  vec3 body=mix(deep,turq,max(max(face,isL)*0.9,(1.0-pres)*0.6));
  body=mix(body,glow,clamp(sss+isL*0.9,0.0,1.0));
  body*=mix(1.0,0.72,inner);
  body=mix(body,body*vec3(0.55,0.8,0.85),inTube*(1.0-hy*0.5));
  float dif=max(dot(N,uSun),0.0);
  body*=(0.6+0.7*dif)*(0.82+0.36*fm.g)*(1.0+0.25*nn.y*fade);
  vec3 col=mix(body,refl,F*mix(1.0,0.6,max(face,isL))*(1.0-inner*0.7)*(1.0-inTube*0.6));
  float sp=max(dot(N,normalize(V+uSun)),0.0);
  col+=uLight*vec3(1.0,0.92,0.8)*(pow(sp,500.0)*5.0+pow(sp,60.0)*0.18);
  // board contact shadow & ao
  vec2 rel=vW.xz-uS.xz; float al=dot(rel,uSF), sd=dot(rel,vec2(-uSF.y,uSF.x));
  float shd=1.0-smoothstep(0.4,1.3,length(vec2(al/1.25,sd/0.5)));
  col*=1.0-0.55*shd*uS.w*(1.0-isL);
  // foam
  vec4 f2=texture2D(uF,fw/4.5+vec2(0.,-uT*0.15));
  vec4 f3=texture2D(uF,vec2(wz*0.3,cr*0.07-uT*0.1));
  float br=vG.y-uBreak;
  float feather=max(smoothstep(0.9,1.0,hy)*mix(0.85,0.45,smoothstep(10.0,80.0,br)),uWx.y*0.4*face);
  float brk=smoothstep(-8.0+uLip.y,-26.0+uLip.y,br)*(1.0-smoothstep(WW*1.1,WW*2.3,gx))*smoothstep(-12.,-4.,gx)*pres*(1.0-uCyc.z);
  float clo=smoothstep(0.05,0.5,P.w)*1.4*(1.0-smoothstep(WW*1.0,WW*1.7,gx))*smoothstep(-8.,-1.,gx);
  float chf=vG.y-hy*hy*(4.0+18.0*uChase)+3.0-6.0*uChase+(fm.g-0.5)*8.0; float chs=smoothstep(0.1,0.6,uChase)*smoothstep(4.0,-6.0,chf)*face*1.15; float cov=max(max(max(feather,brk*1.15),clo),chs);
  float pat=f2.r*0.65+fm.g*0.55;
  if(isL>0.5){ f3=texture2D(uF,vec2(wz*0.35,vG.x*0.15-uT*0.8)); pat=f3.r*0.6+f3.b*0.6; cov=vLip; }
  float foam=smoothstep(1.05-cov,1.3-cov,pat);
  float lace=smoothstep(0.6,0.95,f3.r*0.7+f3.b*0.5)*smoothstep(0.5,0.8,fm.g)*face*(0.2+0.6*hy)*(1.0-isL);
  float lace2=smoothstep(0.7,1.0,f2.r*0.8+fm.g*0.5)*0.35*(1.0-face)*(1.0-isL)*mix(0.25,1.0,pres);
  float near=(1.0-smoothstep(50.,150.,dist));
  // spray wash behind board
  float bw=(1.0-smoothstep(0.0,0.25+max(-al,0.)*0.25,abs(sd)))*step(al,0.6)*smoothstep(-7.0,-0.5,al)*uS.w;
  float bfoam=smoothstep(0.3,0.9,bw*(0.5+f2.r))*(1.0-isL);
  foam=clamp(max(foam,max(max(lace,lace2)*near,bfoam)),0.0,1.0);
  vec3 fcol=vec3(1.0,1.04,1.08)*(0.7+0.45*dif+0.15*(f2.r-0.4))*uLight;
  col=mix(col,fcol,foam*0.92);
  col=mix(col,HOR,max(smoothstep(150.0,1600.0,dist),0.15*smoothstep(20.,250.,dist)));
  gl_FragColor=vec4(col,1.);`+POST+'}';
  U.uRib={value:0};
  const mat=new THREE.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs});
  const mk=(g,idx)=>{const geo=new THREE.BufferGeometry(); geo.setAttribute('aG',new THREE.Float32BufferAttribute(g,2)); geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(g.length/2*3),3)); geo.setIndex(idx); return geo;};
  const tri=(nx,nz)=>{const idx=[];for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i; idx.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1);}return idx;};
  function grid(nx,nz){ const g=[];
    for(let j=0;j<=nz;j++){ const t=(j/nz-0.35)/0.65; const a=t<0?-(Math.pow(-t/0.538,2.5)*1500-t*60):(Math.pow(t,3)*3200+t*70);
      for(let i=0;i<=nx;i++){ const s=i/nx; let x;
        if(s<0.2) x=-Math.pow(1-s/0.2,3.5)*3200; else if(s<0.7) x=(s-0.2)/0.5*24; else x=24+Math.pow((s-0.7)/0.3,3.5)*3200;
        g.push(x,a);} }
    return mk(g,tri(nx,nz)); }
  const mesh=new THREE.Mesh(grid(140,190),mat); mesh.frustumCulled=false;
  const lipvs=vary+WAVEFN+`
vec3 lip(vec2 g){ float s=g.x, a=g.y, wa=a+uBreak; pickP(wa);
  float k=smoothstep(uLip.x,uLip.x-uLip.w,a); float A=WH*amp(wa);
  float len=mix(0.25,1.0,k); float t=s*len*mix(0.3,1.0,smoothstep(0.0,0.3,k));
  float R=WW*(0.1+0.76*k); float drop=mix(0.35,1.0,k)*A;
  float t2=t*t, it=1.0-t;
  vec2 p0=vec2(0.0,A-0.02), p1=vec2(R*0.55,A+drop*0.10), p2=vec2(R*1.12,A-drop*0.25), p3=vec2(R,A-drop-0.3);
  vec2 q=it*it*it*p0+3.0*it*it*t*p1+3.0*it*t2*p2+t2*t*p3;
  float wz=-wa-uD; q.x+=0.25*k*t*sin(wz*0.35)*sin(wz*0.13+1.0);
  q.y-=smoothstep(-24.+uLip.y,-40.+uLip.y,a)*WH*1.3;
  return vec3(q,-wa); }
void main(){ float len=uLip.x+42.0; vec2 g=vec2(aG.x,-42.0+aG.y*len); vec3 p=lip(g); vec3 px=lip(g+vec2(0.03,0.))-p, pa=lip(g+vec2(0.,0.4))-p; pickP(g.y+uBreak); vP=P;
  vN=normalize(cross(px,pa)+1e-6); vW=p; vG=vec2(g.x*8.0,g.y+uBreak);
  vLip=mix(0.04,0.01,uLip.z)+mix(0.5,0.75,uLip.z)*smoothstep(mix(0.3,0.72,uLip.z),1.0,g.x)+0.6*smoothstep(-10.+uLip.y,-24.+uLip.y,g.y)+0.8*P.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const lmat=new THREE.ShaderMaterial({uniforms:U,vertexShader:lipvs,fragmentShader:fs,side:THREE.DoubleSide});
  const lg=[],L1=24,L2=90; for(let j=0;j<=L2;j++)for(let i=0;i<=L1;i++) lg.push(i/L1,j/L2);
  const lipm=new THREE.Mesh(mk(lg,tri(L1,L2)),lmat); lipm.frustumCulled=false;
  // v4.7: the incoming swell, drawn only between waves
  const ribP=Array.from({length:36},()=>new THREE.Vector4(9,13,0.45,0));
  const RU=Object.assign({},U,{uP:{value:ribP},uRib:{value:1},uCyc:{value:new THREE.Vector4(0,1,1,1)}});
  const rg=[],R1=56,R2=80; for(let j=0;j<=R2;j++){ const t=j/R2*2-1, a=60+Math.sign(t)*Math.pow(Math.abs(t),1.8)*700; for(let i=0;i<=R1;i++){ const u=i/R1; rg.push(u<0.35?-70*Math.pow(1-u/0.35,2):(u-0.35)/0.65*48,a);} }
  const rib=new THREE.Mesh(mk(rg,tri(R1,R2)),new THREE.ShaderMaterial({uniforms:RU,vertexShader:vs,fragmentShader:fs})); rib.frustumCulled=false; rib.visible=false;
  const group=new THREE.Group(); group.add(mesh,lipm,rib);
  let lvl=140;
  return {group,U,sync(d){ const pres=Math.min(1,Math.max(0,(cyc.k-0.08)/0.4)), pe=pres*pres*(3-2*pres); rib.visible=!!cyc.swell&&cyc.k>0.01; if(cyc.swell){ RU.uCyc.value.set(cyc.off,pe,cyc.soft,cyc.wide); U.uCyc.value.set(0,0,0,0); } else U.uCyc.value.set(0,pe,cyc.soft,cyc.wide); lipm.visible=!cyc.swell&&cyc.k>0.55&&cyc.soft<0.3; const d0=profile.base+Math.floor((d-profile.base)/10)*10-60; U.uPo.value=d-d0; for(let i=0;i<36;i++){ const q=sampleAt(d0+i*10); U.uP.value[i].set(q.H,q.W,q.C,q.F);} if(cyc.swell){ for(let i=0;i<36;i++) U.uP.value[i].x=0.02; for(let i=0;i<36;i++){ const q=sampleAt(d0+i*10); ribP[i].set(q.H,q.W,q.C,0);} } },setQuality(q){ U.uQ.value=q>0?1:0; const n=q>1?140:q>0?100:70; if(n!==lvl){lvl=n; mesh.geometry.dispose(); mesh.geometry=grid(n,Math.round(n*1.35));} }};
}

// v4.9: CPU copy of the ocean vertex shader height, so the board can sit on the water that is actually drawn
// (during the fade the swell rounds off and rises under the rider, and between waves the incoming swell is its own ribbon).
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const _wA={H:9,W:13,C:0.45,F:0}, _wB={H:9,W:13,C:0.45,F:0}, _wP={H:9,W:13,C:0.45,F:0};
function pickP(d,a,flat,o){ const d0=profile.base+Math.floor((d-profile.base)/10)*10-60, po=d-d0;
  let f=Math.min(34.99,Math.max(0,(a+po)/10)); const i=Math.floor(f), t=f-i;
  const A=sampleAt(d0+i*10,_wA), B=sampleAt(d0+(i+1)*10,_wB);
  o.H=A.H+(B.H-A.H)*t; o.W=A.W+(B.W-A.W)*t; o.C=A.C+(B.C-A.C)*t; o.F=flat?0:A.F+(B.F-A.F)*t; if(flat) o.H=0.02; return o; }
// height of one ocean mesh at its own grid coordinate (gx, a); c = uCyc of that mesh
function meshH(gx,a,d,c,rib,flat){ const P=pickP(d,a,flat,_wP), pres=c[1];
  const u=Math.min(1,Math.max(0,1-gx/P.W)); let pr=P.H*(u*u*(1.6-0.6*u)*(1-P.C)+u*u*u*(0.4+0.6*u)*P.C);
  if(c[2]>0){ const q=gx/(P.W*1.2); const g=P.H*Math.exp(-q*q*2.2)*(1-sstep(30,44,gx)); pr+=(g-pr)*c[2]; }
  let A=(1-sstep(70,290,a))*(0.6+0.4*sstep(-70,-25,a));
  if(c[3]>0){ const m=1-0.85*sstep(120,700,Math.abs(a-60)); A+=(m-A)*c[3]; }
  let h=gx>=0?pr*A:P.H*A*Math.exp(-Math.pow(Math.max(-gx,0)/(16+c[2]*14),1.6));
  if(!rib){ // v6.7: swell chop and wind chop, exactly as the vertex shader adds them (they swing the water by up to ~0.6 m x weather)
    const wz=-a-sea.d, t=sea.t, wx=gx;
    const fl=Math.max(Math.min(1,Math.max(0,sstep(P.W*1.2,P.W*2.5,gx)+(1-sstep(-30,-10,gx)))),1-pres);
    const sw=Math.sin(wz*0.11+wx*0.05+t*0.8)*0.35+Math.sin(wz*0.23-wx*0.19+t*1.3)*0.18+Math.sin(wx*0.4+wz*0.17-t*1.7)*0.1;
    h+=sw*fl*(1-sstep(150,500,Math.hypot(wx,a)))*sea.wx*(0.45+0.55*pres);
    h+=sea.wy*0.22*Math.sin(wz*1.1+wx*0.7+t*3)*Math.sin(wz*0.63-wx*1.2)*(1-sstep(20,80,Math.abs(a)))*pres; }
  if(rib){ h-=0.9*(1-sstep(0,2.5,h))*sstep(0,25,c[0]); h-=0.6*sstep(40,48,gx)+0.6*sstep(-55,-70,gx); }
  return h; }
// base water height (without small chop) at world (x,z), for rider distance d
export function waterY(x,z,d){ const a=-z;
  const pres=Math.min(1,Math.max(0,(cyc.k-0.08)/0.4)), pe=pres*pres*(3-2*pres);
  const swell=!!cyc.swell&&cyc.k>0.01;
  const main=swell?meshH(x,a,d,[0,0,0,0],false,true):meshH(x,a,d,[0,pe,cyc.soft,cyc.wide],false,false);
  if(!swell) return main;
  return Math.max(main,meshH(x+cyc.off,a,d,[cyc.off,pe,cyc.soft,cyc.wide],true,false)); }
