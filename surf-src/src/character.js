
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';

const COSTUME = `varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;
uniform vec4 uA; // apex xyz, crotch
uniform vec4 uB; // hips, knee, neck, shoulderX
uniform vec4 uC; // hipx, hipy, ankle, fem
uniform vec4 uSh; // shoulder y z, zc, style
uniform vec3 uC1,uC2,uC3; uniform float uSil; uniform float uMode; uniform float uPat; uniform float uEye; uniform float uSoft;
#ifdef V42
uniform vec4 uYoke; uniform vec3 uSuit; uniform sampler2D uFace; uniform vec2 uFr; uniform vec3 uLook;
#endif
float aa(float d){ float w=clamp(fwidth(d),0.0005,0.004); return 1.0-smoothstep(-w,w,d); }
float line(float d,float w){ return aa(abs(d)-w); }
float h3(vec3 p){ p=fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}

float sdTriangle(vec2 p, vec2 p0, vec2 p1, vec2 p2){
  vec2 e0=p1-p0,e1=p2-p1,e2=p0-p2; vec2 v0=p-p0,v1=p-p1,v2=p-p2;
  vec2 pq0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.,1.); vec2 pq1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.,1.); vec2 pq2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.,1.);
  float s=sign(e0.x*e2.y-e0.y*e2.x);
  vec2 d=min(min(vec2(dot(pq0,pq0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(pq1,pq1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(pq2,pq2),s*(v2.x*e2.y-v2.y*e2.x)));
  return -sqrt(d.x)*sign(d.y);}
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
#ifdef SHELL
const bool isShell=true;
#else
const bool isShell=false;
#endif
float garment(out vec3 gc, out float rough, out float bump){
  float x=abs(vRest.x), y=vRest.y, z=vRest.z;
  float arm=vArm.x, t=vArm.y;
  float apy=uA.y, apx=uA.x, cr=uA.w, hips=uB.x, knee=uB.y, neck=uB.z, sx=uB.w;
  float fz=z-uSh.z; float front=smoothstep(-0.015,0.015,fz);
  vec3 col=uC1; rough=0.42; bump=0.0; float d;
  float bodyP=1.0-smoothstep(0.3,0.7,arm);
  if(uSh.w<1.5){
    bool spring=uSh.w>0.5;
    float collar=neck+0.012-0.012*smoothstep(0.0,0.08,fz);
    float hem=spring? mix(cr,knee,0.5):uC.z+0.05;
    float sleeve=spring?0.5:1.92;
    d=mix((t-sleeve)*0.26,max(y-collar,hem-y),bodyP);
    float yy=(y-cr)/(neck-cr);
#ifdef MH
    float legc=uC.x-0.012+max(0.0,uC.y-y)*0.05;
#else
    float legc=uC.x+max(0.0,uC.y-y)*0.1;
#endif
    float side=mix(legc+0.045, sx*0.66+0.025*cos(yy*7.0), smoothstep(cr-0.05,hips+0.08,y))-x;
    float yoke=(apy+0.085)-x*0.45-(y);
    if(uC.w>0.5) yoke=(spring?(apy-0.045+2.6*x*x):(apy+0.075-2.2*x*x)) - y;
    #ifdef V42
    if(uYoke.z>0.5) yoke=apy+uYoke.x+uYoke.y*(x-0.05)-y;
    #endif
    yoke-= (1.0-front)*0.03;
    vec3 bc=uC2;
    bc=mix(bc,uC2*0.5,aa(side));
    float stripe=aa(abs(side-0.014)-0.006)*step(y,apy);
    #ifdef V42
    bc=mix(bc,uSuit.x>0.5?uC3:(uSuit.y>0.5?uC2*0.6:uC1),stripe);
    #else
    bc=mix(bc,uC1,stripe);
    #endif
    #ifdef V42
    bc=mix(bc,uC3,line(yoke-0.008,0.003)*uYoke.w);
    #else
    bc=mix(bc,uC3,line(yoke-0.012,0.0025));
    #endif
    bc=mix(bc,uC1,aa(yoke));
    #ifdef MH
    float kp=aa(length(vec2((x-(uC.x+0.022)),(y-knee)*0.55))-0.045)*front;
#else
    float kp=aa(length(vec2((x-(uC.x+0.04)),(y-knee)*0.55))-0.045)*front;
#endif
    if(!spring) bc=mix(bc,uC2*0.5,kp);
    bc=mix(bc,vec3(0.02),aa(x-0.003)*(1.0-front)*step(apy,y));
    float top=vRestN.y+abs(vRestN.x)*0.6;
    float ay=(apy+0.085)-x*0.45-y-(1.0-front)*0.03; vec3 acol=mix(uC2,uC1,aa(min(ay,(mix(t*0.26-0.02,1.0,1.0-smoothstep(-0.2,0.6,top))))));
    if(uC.w>0.5) acol=spring?uC1:mix(uC2,uC1,aa(t*0.26-0.09));
    #ifdef V42
    if(uSuit.z>0.5){ acol=mix(uC2,uC3,aa(t*0.26-0.06)); bc=mix(bc,uC3,aa(sx-0.035-x)*aa(uSh.x-0.1-y)); }
    #endif
    if(!(uC.w>0.5&&!spring)) acol=mix(acol,uC3,aa(abs(t-sleeve+(uC.w>0.5?0.07:0.2))-(uC.w>0.5?0.08:0.035)));
    #ifdef V42
    col=mix(acol,bc,aa(arm-0.5));
    #else
    col=mix(acol,bc,bodyP);
    #endif
    col*=mix(0.55,1.0,smoothstep(0.010,0.013,-d));
    rough=0.55; bump=line(yoke,0.003);
  } else if(uC.w<0.5) {
    float top=hips+0.025, hem=knee+0.08;
    d=max(y-top,hem-y); d=mix(d,1.0,step(0.3,arm));
    float th=atan(vRest.z-uSh.z,x)*(x<0.03&&y>cr?0.3:1.0);
    float legc=uC.x+max(0.0,uC.y-y)*0.1;
    float wv=(y-(cr-0.06))+0.12*(x-0.1);
    col=mix(uC1,uC2,aa(wv));
    col=mix(col,uC3,aa(abs(wv+0.035)-0.01));
    col=mix(col,uC3,aa(abs(wv+0.06)-0.004));
    col=mix(col,uC3*0.9,aa(top-y-0.04));
    if(!isShell) col=uC1*0.5;
    rough=0.75;
  } else {
    float vm=uMode; float v=vm>3.5?((vm>6.5&&vm<7.5)?2.0:1.0):vm; vec2 q=vec2(x,y); // v5.3: new swimsuits use the sports-top / bandeau base
    float lo=apy-0.078;
    float dF, dB;
#ifdef MH
    // fitted to the MetaHuman proportions; cup coordinate wraps around each side of the chest
    lo=apy-0.074;
    float cx=0.074;
    float u=x+0.45*max(0.0,uA.z-0.015-z)*smoothstep(cx,cx+0.03,x);
    vec2 qc=vec2(u,y);
    float dS;
    if(v>2.5){ // premium string triangle, still fully covering
      float ml=apy-0.066;
      dF=sdTriangle(qc,vec2(cx-0.034,ml+0.026),vec2(cx+0.036,ml+0.026),vec2(cx-0.006,apy+0.046))-0.024;
      dF=max(dF,ml-y); dF=max(dF,0.012-fz);
      dS=abs(y-(ml+0.006))-0.005;
      float tt=clamp((y-(apy+0.05))/(neck-(apy+0.05)),0.,1.);
      dF=min(dF,max(abs(x-mix(cx-0.008,0.046,tt))-0.005,max(apy+0.04-y,y-neck)));
      dB=max(abs(x-0.046)-0.005,neck-0.02-y);
    } else if(v<0.5){
      dF=sdTriangle(qc,vec2(cx-0.034,lo+0.03),vec2(cx+0.05,lo+0.03),vec2(cx-0.01,apy+0.055))-0.03;
      dF=max(dF,lo-y); dF=max(dF,0.0-fz);
      dS=abs(y-(lo+0.018))-0.018;
      float tt=clamp((y-(apy+0.06))/(neck-(apy+0.06)),0.,1.);
      dF=min(dF,max(abs(x-mix(cx-0.01,0.048,tt))-0.009,max(apy+0.04-y,y-neck)));
      dB=dS;
    } else if(v>1.5){
      float topT=apy+0.115;
      dF=max(max(lo-0.012-y, y-topT), x-mix(0.2,0.06,smoothstep(apy-0.005,topT,y)));
      dF=min(dF,max(abs(x-0.044)-0.017,lo-y));
      dB=max(abs(x-0.044)-0.014,neck-0.012-y);
      dS=abs(y-(lo+0.022))-0.034;
    } else {
      float neckT=apy+0.05+0.1*smoothstep(0.0,0.1,x);
      float outer=mix(0.2,0.1,smoothstep(apy-0.02,apy+0.08,y));
      dF=max(max(lo-0.005-y, y-neckT), x-outer);
      dF=min(dF,max(abs(x-0.085)-0.015,lo-y));
      dB=max(max(lo-0.005-y,y-(lo+0.065+0.06*smoothstep(0.02,0.085,x))),mix(x-0.2,x-0.1,smoothstep(lo+0.05,apy+0.04,y)));
      dB=min(dB,max(abs(x-mix(0.058,0.085,smoothstep(lo+0.06,apy+0.1,y)))-0.015,lo-y));
      dS=abs(y-(lo+0.028))-0.033;
    }
    dF=min(dF,dS); dB=min(dB,dS);
    float dTop=max(fz>0.0?dF:dB,y-(neck+0.005));
    float bTop=cr+(v<0.5?0.14:v>1.5?0.185:0.155)-0.01*front*(1.0-smoothstep(0.,0.15,x));
    float rF=cr-0.025+(v<0.5?0.115:0.11)*clamp((x-0.042)/0.145,0.0,1.0);
    float rB=cr-0.03+0.11*pow(clamp((x-0.075)/0.13,0.0,1.0),2.0);
    float bLo=mix(rB,rF,smoothstep(-0.02,0.06,fz));
    float dBot=max(y-bTop,bLo-y);
    if(v>2.5){
      bTop=cr+0.12+0.045*smoothstep(0.03,0.18,x);
      rF=cr-0.025+0.155*pow(clamp((x-0.04)/0.13,0.0,1.0),0.9);
      rB=cr-0.03+0.155*pow(clamp((x-0.065)/0.12,0.0,1.0),1.6);
      bLo=mix(rB,rF,smoothstep(-0.02,0.06,fz));
      dBot=max(y-bTop,bLo-y);
      dBot=min(dBot,abs(y-(bTop-0.004))-0.005);
    }
#else
    if(v>2.5){ // premium string triangle, still fully covering
      float ml=apy-0.066;
      dF=sdTriangle(q,vec2(0.062,ml+0.026),vec2(0.122,ml+0.026),vec2(apx-0.012,apy+0.042))-0.024;
      dF=max(dF,ml-y);
      dB=abs(y-(ml+0.006))-0.005;
      float tt=clamp((y-(apy+0.05))/(neck-(apy+0.05)),0.,1.);
      dF=min(dF,max(abs(x-mix(apx-0.012,0.048,tt))-0.005,max(apy+0.04-y,y-neck)));
      dF=min(dF,dB);
      dB=min(dB,max(abs(x-0.046)-0.005,neck-0.02-y));
    } else if(v<0.5){
      dF=sdTriangle(q,vec2(0.05,lo+0.03),vec2(0.125,lo+0.03),vec2(apx-0.015,apy+0.05))-0.03;
      dF=max(dF,lo-y);
      dB=abs(y-(lo+0.018))-0.018;
      float tt=clamp((y-(apy+0.06))/(neck-(apy+0.06)),0.,1.);
      float tie=max(abs(x-mix(apx-0.015,0.05,tt))-0.009,max(apy+0.04-y,y-neck));
      dF=min(dF,tie);
    } else if(v>1.5){ // halter-neck crop top
      float topT=apy+0.115;
      dF=max(max(lo-0.012-y, y-topT), x-mix(0.2,0.062,smoothstep(apy-0.01,topT,y)));
      dF=min(dF,max(abs(x-0.045)-0.017,lo-y));
      dB=abs(y-(lo+0.02))-0.03;
      dB=min(dB,max(abs(x-0.045)-0.014,neck-0.012-y));
    } else {
      float neckT=apy+0.05+0.1*smoothstep(0.0,0.1,x);
      float outer;
      outer=mix(0.2,0.105,smoothstep(apy-0.03,apy+0.08,y));
      dF=max(max(lo-0.005-y, y-neckT), x-outer);
      dF=min(dF,max(abs(x-0.09)-0.015,lo-y));
      dB=max(max(lo-0.005-y,y-(lo+0.065+0.06*smoothstep(0.02,0.09,x))),mix(x-0.2,x-0.105,smoothstep(lo+0.05,apy+0.04,y)));
      dB=min(dB,max(abs(x-mix(0.06,0.09,smoothstep(lo+0.06,apy+0.1,y)))-0.015,lo-y));
    }
    // wrap around side
    float dS=v>2.5?abs(y-(lo+0.018))-0.005:abs(y-(lo+(v<0.5?0.016:0.028)))-(v<0.5?0.016:0.033);
    dF=min(dF,dS); dB=min(dB,dS);
    float dTop=max(fz>0.0?dF:dB,y-(neck+0.005));
    float bTop=cr+(v<0.5?0.135:v>1.5?0.185:0.15)-0.01*front*(1.0-smoothstep(0.,0.15,x));
    float rF=cr-0.02+(v<0.5?0.105:0.1)*pow(clamp((x-0.04)/0.135,0.0,1.0),1.0);
    float rB=cr-0.025+0.105*pow(clamp((x-0.07)/0.12,0.0,1.0),2.0);
    float bLo=mix(rB,rF,smoothstep(-0.02,0.06,fz));
    float dBot=max(y-bTop,bLo-y);
    if(v>2.5){
      bTop=cr+0.115+0.045*smoothstep(0.03,0.17,x);
      rF=cr-0.02+0.15*pow(clamp((x-0.038)/0.12,0.0,1.0),0.9);
      rB=cr-0.025+0.15*pow(clamp((x-0.06)/0.11,0.0,1.0),1.6);
      bLo=mix(rB,rF,smoothstep(-0.02,0.06,fz));
      dBot=max(y-bTop,bLo-y);
      dBot=min(dBot,abs(y-(bTop-0.004))-0.005);
    }
#endif
    d=min(dTop,dBot);
    // v5.3 swimsuits (replace the old bikinis): 4 one-piece, 5 high-cut one-piece, 6 retro one-piece, 7 rashguard set, 9 cut-out monokini
    if(vm>3.5){
      float midW=mix(0.2,0.15,smoothstep(cr+0.02,lo,y));
      float bridge=max(max(bTop-0.012-y,y-(lo+0.012)),x-midW);
      float strapX=mix(0.066,0.052,smoothstep(apy+0.03,neck,y));
      float strap=max(abs(x-strapX)-0.014,max(apy+0.02-y,y-(neck-0.004)));
      d=min(min(d,bridge),strap);
      if(vm>4.5&&vm<5.5){ // high-cut legs
        float hiF=cr-0.005+0.2*pow(clamp((x-0.03)/0.15,0.,1.),0.85);
        float hiB=cr-0.01+0.19*pow(clamp((x-0.055)/0.13,0.,1.),1.4);
        float hi=mix(hiB,hiF,smoothstep(-0.02,0.06,fz));
        d=max(d,min(hi-y,bTop+0.01-y));
      }
      if(vm>5.5&&vm<6.5){ // retro: fuller brief cut, sweetheart neckline
        float loF=cr-0.04+0.075*clamp((x-0.04)/0.15,0.,1.);
        float loB=cr-0.045+0.065*pow(clamp((x-0.07)/0.13,0.,1.),2.);
        float lo2=mix(loB,loF,smoothstep(-0.02,0.06,fz));
        d=min(d,max(max(lo2-y,y-(cr+0.17)),x-0.2));
        float sw=apy+0.075-0.03*exp(-x*x/0.0009)+0.012*smoothstep(0.05,0.12,x);
        d=max(d,min(y-sw,apy+0.03-y)*front);
      }
      if(vm>6.5&&vm<7.5){ // rashguard set: crew neck, boy-short legs
        float shF=cr-0.035+0.05*clamp((x-0.04)/0.15,0.,1.);
        float shB=cr-0.04+0.045*pow(clamp((x-0.07)/0.13,0.,1.),2.);
        float sh2=mix(shB,shF,smoothstep(-0.02,0.06,fz));
        d=min(d,max(max(sh2-y,y-(cr+0.17)),x-0.2));
        d=max(d,min(y-(neck-0.012-0.03*smoothstep(0.0,0.06,x)),neck-0.05-y));
      }
      if(vm>8.5){ // tasteful monokini: oval cut-outs at the waist sides
        float cut=length(vec2((x-0.15)*1.0,(y-(lo-0.035))*0.75))-0.03;
        d=max(d,-cut);
      }
    }
    d=mix(0.05,d,1.0-smoothstep(0.45,0.55,arm));
    if(vm>6.5&&vm<7.5&&uSh.w>1.5) d=min(d,(t-0.34)*0.26); // rashguard short sleeves
    col=uC1;
    vec2 pq=vec2(vRest.x+(1.0-front)*0.37+fz*0.3,y);
    if(uPat>0.5&&uPat<1.5) col=mix(col,uC2,aa(abs(fract(y/0.036)-0.5)*0.036-0.008));
    else if(uPat>1.5&&uPat<2.5){ vec2 g=pq/0.07; g.x+=0.5*mod(floor(g.y),2.0); vec2 cell=fract(g)-0.5; float an=atan(cell.y,cell.x)+h3(vec3(floor(g),1.))*6.; float rr=length(cell);
      col=mix(col,uC2,aa((rr-(0.2+0.09*cos(an*5.0)))*0.07)); col=mix(col,uC3,aa((rr-0.07)*0.07)); }
    else if(uPat>2.5&&uPat<3.5){ float wv=y+0.012*sin(pq.x*90.0); col=mix(col,uC2,aa(abs(fract(wv/0.045)-0.5)*0.045-0.006)); }
    else if(uPat>3.5){ vec2 g=pq/0.032; g.x+=0.5*mod(floor(g.y),2.0); col=mix(col,uC2,aa((length(fract(g)-0.5)-0.2)*0.032)); }
    if(v>2.5){ // satin with a metallic trim and small gold rings
      #ifdef MH
      col=mix(uC1,uC2,0.35*smoothstep(0.2,0.8,-vRestN.y));
#else
      col=mix(uC1,uC2,0.5*smoothstep(0.1,0.6,-vRestN.y));
#endif
      float ring=dTop<dBot?length(vec2(x,y-(lo+0.03))):length(vec2(x-0.125,y-(bTop-0.012)));
      col=mix(col,uC3,max(aa(-d-0.004),aa(ring-0.009)));
      rough=0.28; gc=col; return d; }
    if(dBot<dTop){ col=mix(col,uC2,aa(bTop-y-(v<0.5?0.018:0.03))); }
    else if(v>0.5){ col=mix(col,uC2,aa(y-lo-0.022)); }
    else if(uPat>0.5){ col=mix(col,uC2,aa(y-lo-0.016)); }
    else { col=mix(col,uC2,aa(abs(dTop+0.016)-0.003)*step(lo+0.012,y)); col=mix(col,uC2,aa(y-lo-0.016)); }
    if(v>0.5&&dTop<dBot){ col=mix(col,uC2,aa(0.125-x)*step(y,apy+0.02)); }
    col=mix(col,uC3,aa(-d-0.005));
    rough=0.48;
  }
  gc=col; return d;
}
`;

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const Q=()=>new THREE.Quaternion();


// v4.2 women: wrapped (subsurface-like) diffuse plus a soft specular lobe
const SKIN_LIGHT=THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
 'float nl=dot(geometryNormal,directLight.direction); vec3 wr=vec3(0.4,0.22,0.15)*gSkin; vec3 wd=clamp((nl+wr)/(1.0+wr),0.0,1.0)/(1.0+wr*0.5); reflectedLight.directDiffuse += mix(irradiance,wd*wd/(wd+0.12)*1.12*directLight.color,gSkin) * BRDF_Lambert( material.diffuseColor );')
 .replace('reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );','reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material )*mix(1.0,0.75,gSkin);');
// keeps the photographed face close to its original colours while still picking up the scene light
const FACE_MIX=(k)=>'{vec3 dif=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse; vec3 irr=clamp(dif/max(material.diffuseColor,vec3(0.01)),0.0,3.0); float fk='+k+'; irr=mix(vec3(dot(irr,vec3(0.3,0.6,0.1))),irr,0.5); irr=mix(vec3(uLook.x),irr,uLook.y); irr+=vec3(0.06)*clamp(dot(normal,normalize(vec3(0.3,0.5,0.8)))-0.6,0.,1.)*(1.0-uLook.y); outgoingLight=mix(outgoingLight,diffuseColor.rgb*irr,fk);}\n#include <opaque_fragment>';
function bodyMaterial42(L,tex,U,hq){
  const m=new THREE.MeshStandardMaterial({map:tex,roughness:0.5,metalness:0});
  m.defines=hq?{V42:1,HQ:1}:{V42:1}; const mh=!!L.mh; if(mh) m.defines.MH=1;
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 uv1; varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN; varying float vFw;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position; vArm=vec2(max(uv1.x,0.0),uv1.y); vFw=max(-uv1.x,0.0); vRestN=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vFw; float gSkin;\n'+COSTUME)
    .replace('#include <lights_physical_pars_fragment>',SKIN_LIGHT)
    .replace('#include <map_fragment>','#include <map_fragment>\n'+
      'vec3 gcol; float gr,gb; float gd=garment(gcol,gr,gb); float gm=aa(gd); gSkin=1.0-gm;\n'+
      (mh?'float faceK=0.0;':hq?'vec2 fuv=vec2(vRest.x/uFr.y*0.5+0.5,(uFr.x-vRest.y)/uFr.y*0.5+0.5); vec4 fc=texture2D(uFace,clamp(fuv,0.0,1.0)); float faceK=fc.a*smoothstep(0.2,0.8,vFw)*(1.0-gm); diffuseColor.rgb=mix(diffuseColor.rgb,fc.rgb,faceK);'
        :'float faceK=smoothstep(0.3,1.0,vFw)*(1.0-smoothstep(0.7,1.1,length(vec2(vRest.x/0.07,(vRest.y-uEye+0.02)/0.1))));')+
      'float weave=vn(vRest*700.0)*0.5+vn(vRest*260.0)*0.5; float folds=vn(vRest*vec3(18.,45.,18.)); gcol*=0.95+0.07*weave+0.08*(folds-0.5);'+
      'diffuseColor.rgb*=1.0-0.22*(1.0-smoothstep(0.0,0.012,gd))*(1.0-gm); diffuseColor.rgb=mix(diffuseColor.rgb,gcol,gm);')
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(0.55+0.06*(weave-0.5),max(gr,0.32)+0.12*(folds-0.5),gm);')
    .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectSpecular*=mix(1.0,0.55,gSkin);'+(hq?'reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.12,1.06,1.02),gSkin);':''))
    .replace('#include <opaque_fragment>',(hq?'float rimF=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.0); float headK=smoothstep(uEye-0.16,uEye-0.12,vRest.y)*(1.0-smoothstep(0.08,0.1,abs(vRest.x))); outgoingLight+=rimF*vec3(1.0,0.86,0.72)*uLook.z*(0.4+0.6*gSkin)*(1.0-headK)*clamp(normal.y*0.5+0.6,0.,1.);\n':'')+(mh?(hq?FACE_MIX('0.25*headK*(1.0-gm)'):'#include <opaque_fragment>'):hq?FACE_MIX('max(faceK,0.6*headK*(1.0-gm))'):FACE_MIX('faceK')))
    .replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);');
  };
  m.customProgramCacheKey=()=>'surf42'+(hq?1:0)+(mh?'m':''); return m;
}
function eyeMaterial42(U,hq){
  const m=new THREE.MeshStandardMaterial({roughness:0.6,metalness:0}); m.defines=hq?{HQ:1}:{};
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRest;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRest; uniform sampler2D uFace; uniform vec2 uFr; uniform vec3 uLook; uniform float uSoft;')
      .replace('#include <map_fragment>','diffuseColor.rgb=texture2D(uFace,vec2(vRest.x/uFr.y*0.5+0.5,(uFr.x-vRest.y)/uFr.y*0.5+0.5)).rgb;')
      .replace('#include <opaque_fragment>',FACE_MIX('1.0')); };
  m.customProgramCacheKey=()=>'eye42'+(hq?1:0); return m;
}
function hairMaterial42(L,map,U,hq,pass){
  const m=new THREE.MeshStandardMaterial({map,side:THREE.DoubleSide,roughness:0.8,metalness:0});
  if(pass===1){ m.transparent=true; m.depthWrite=false; }
  else if(hq) m.alphaTest=0.55; else { m.alphaTest=0.35; m.alphaToCoverage=true; }
  m.defines=hq?{HQ:1}:{}; if(pass===1) m.defines.SOFT=1;
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 uv1; attribute vec4 tangent; uniform vec4 uSway; varying vec3 vT; varying vec3 vH;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvH=vec3(uv1,position.x*9.0+position.z*7.0);')
      .replace('#include <skinnormal_vertex>','#include <skinnormal_vertex>\nvT=normalMatrix*(skinMatrix*vec4(tangent.xyz,0.0)).xyz;')
      .replace('#include <skinning_vertex>','#include <skinning_vertex>\nfloat sw=uv1.x*uv1.x; float ph=uSway.w*2.2+vH.z-uv1.x*3.0; transformed+=sw*(uSway.xyz+vec3(sin(ph)*0.004,0.0,cos(ph*0.8)*0.003)*uAmp);')
      .replace('uniform vec4 uSway;','uniform vec4 uSway; uniform float uAmp;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uSil; uniform vec2 uHs; varying vec3 vT; varying vec3 vH;')
      .replace('#include <color_fragment>','#include <color_fragment>\n#ifdef SOFT\nif(diffuseColor.a>0.55||diffuseColor.a<0.04) discard; diffuseColor.a=min(1.0,diffuseColor.a*1.6);\n#endif\ndiffuseColor.rgb*=vH.y;')
      .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')
      .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=0.15; reflectedLight.indirectSpecular*=0.4; reflectedLight.directDiffuse=reflectedLight.directDiffuse*0.8+diffuseColor.rgb*0.06;')
      .replace('#include <opaque_fragment>',
       'vec3 Vd=normalize(vViewPosition); vec3 Tn=normalize(vT); float jit=(vn2(vMapUv*vec2(420.,6.))-0.5)*0.35;\n'+
       'vec3 Ld=normalize(vec3(0.35,0.55,0.75)); vec3 Hh=normalize(Ld+Vd); float ndl=smoothstep(-0.2,0.5,dot(normal,Ld));\n'+
       'vec3 t1=normalize(Tn+normal*(0.08+jit)); float d1=dot(t1,Hh); float s1=pow(sqrt(max(0.,1.-d1*d1)),90.);\n'+
       'vec3 t2=normalize(Tn+normal*(-0.12+jit*1.3)); float d2=dot(t2,Hh); float s2=pow(sqrt(max(0.,1.-d2*d2)),22.);\n'+
       'outgoingLight+=(vec3(1.0,0.96,0.92)*s1*0.07+(diffuseColor.rgb*1.6+0.015)*s2*0.22)*ndl*uHs.x*vH.y*0.7;\n'+
       'float hr=pow(1.0-clamp(dot(normal,Vd),0.,1.),3.); outgoingLight+=hr*(diffuseColor.rgb*0.6+0.02)*uHs.y*clamp(normal.y+0.5,0.,1.);\n#include <opaque_fragment>')
      .replace('uniform vec2 uHs;','uniform vec2 uHs; float hh1(float n){return fract(sin(n)*43758.5453);} float vn2(vec2 p){float i=floor(p.x),f=fract(p.x); return mix(hh1(i),hh1(i+1.),f*f*(3.-2.*f));}')
      .replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);');
  };
  m.customProgramCacheKey=()=>'hair42'+(hq?1:0)+pass; return m;
}
function bodyMaterial(L, tex, U, shell){
  const m=new THREE.MeshStandardMaterial({map:tex,roughness:0.5,metalness:0});
  m.onBeforeCompile=(s)=>{
    Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 uv1; varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position; vArm=uv1; vRestN=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+COSTUME)
    .replace('#include <map_fragment>',`#include <map_fragment>
      vec3 gcol; float gr,gb; float gd=garment(gcol,gr,gb); float gm=aa(gd); if(isShell){ if(gd>0.0) discard; gm=1.0; }
      float weave=vn(vRest*700.0)*0.5+vn(vRest*260.0)*0.5;
      float folds=vn(vRest*vec3(18.,45.,18.));
      gcol*=0.93+0.1*weave+0.1*(folds-0.5);
      // ambient occlusion-ish contact near garment edge
      diffuseColor.rgb*=1.0-0.25*(1.0-smoothstep(0.0,0.012,gd))*(1.0-gm);
      diffuseColor.rgb=mix(diffuseColor.rgb,gcol,gm);`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nfloat faceK=uEye>0.0?1.0-smoothstep(0.75,1.25,length(vec2(vRest.x/0.075,(vRest.y-uEye+0.02)/0.11))):0.0; faceK*=smoothstep(uSh.z,uSh.z+0.06,vRest.z); roughnessFactor=mix((uEye>0.0?0.66:0.52)+0.08*(weave-0.5),gr+0.1*(folds-0.5),gm);')
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(1.0,0.55,0.4)*0.07*(1.0-gm);'
    ).replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb*uSoft,faceK*0.6);\n#include <opaque_fragment>')
    .replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);');
  };
  if(shell) m.defines={SHELL:1}; m.customProgramCacheKey=()=>'surfbody'+(shell?1:0);
  return m;
}

export async function loadCharacter(glb,skin){
  const gl=new GLTFLoader(); gl.setMeshoptDecoder(MeshoptDecoder);
  const [g,tex]=await Promise.all([gl.parseAsync(glb,''), new THREE.TextureLoader().loadAsync(skin)]);
  tex.flipY=false; tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=8;
  const root=g.scene.children[0]; const L=root.userData;
  return {scene:g.scene,tex,L};
}

export class Surfer{
  constructor(src,kind){
    this.src=src; const L=this.L=src.L;
    this.group=new THREE.Group();
    this.model=skClone(src.scene); this.group.add(this.model);
    this.U={uA:{value:new THREE.Vector4(...L.apex,L.crotch)},uB:{value:new THREE.Vector4(L.hips,L.knee,L.neck,L.sh[0])},
      uC:{value:new THREE.Vector4(L.hipx,L.hipy,L.ankle,L.fem?1:0)},uSh:{value:new THREE.Vector4(L.sh[1],L.sh[2],L.zc,0)},
      uC1:{value:new THREE.Color()},uC2:{value:new THREE.Color()},uC3:{value:new THREE.Color()},uSil:{value:0},uMode:{value:0},uPat:{value:0},uEye:{value:L.fem?L.eye:0},uSoft:{value:0.66}};
    this.bones={}; this.rest={}; this.meshes={};
    this.model.traverse(o=>{
      if(o.isBone){ this.bones[o.name]=o; this.rest[o.name]=V(); }
      if(o.isSkinnedMesh){ const n=o.name.replace(/^m_/,''); this.meshes[n]=o; o.frustumCulled=false; }
    });
    this.model.updateMatrixWorld(true);
    const sk=this.meshes.body.skeleton;
    sk.bones.forEach((b,i)=>{ this.rest[b.name].setFromMatrixPosition(new THREE.Matrix4().copy(sk.boneInverses[i]).invert()); });
    if(L.mh){
      // v4.3: MetaHuman bodies (LOD1) share the costume shader, so every outfit keeps its cut, colours and pattern
      const hq=this.hq=kind!=='g', U=this.U, y=L.yoke, b=this.meshes.body, e=this.meshes.eyes, h=this.meshes.hair, hm=h.material.map;
      hm.anisotropy=8;
      Object.assign(U,{uYoke:{value:new THREE.Vector4(y[0],y[1],y[2],y[3]||0)},uSuit:{value:new THREE.Vector3(...(y.slice(4).concat([0,0,0]).slice(0,3)))},
        uLook:{value:new THREE.Vector3(hq?1.15:0.85,hq?0.45:0.7,0.08)},
        uSway:{value:new THREE.Vector4()},uAmp:{value:hq?1:2.2},uHs:{value:new THREE.Vector2(L.sheen,hq?0.8:0.5)}});
      b.material=bodyMaterial42(L,src.tex,U,hq); b.castShadow=true; b.receiveShadow=false;
      e.material=new THREE.MeshStandardMaterial({map:e.material.map,color:0xe0d4cc,roughness:0.5});
      h.material=hairMaterial42(L,hm,U,hq,0); h.castShadow=true;
      if(hq){ const f=new THREE.SkinnedMesh(h.geometry,hairMaterial42(L,hm,U,true,1)); f.bind(h.skeleton,h.bindMatrix); f.frustumCulled=false; f.renderOrder=3; f.name='m_hairsoft'; h.parent.add(f); this.hairSoft=f; }
      this.sp=V(); this.sv=V(); this.lp=null;
    } else if(L.v42){
      const hq=this.hq=kind!=='g', U=this.U, y=L.yoke, fm=this.meshes.eyes.material.map, hm=this.meshes.hair.material.map;
      fm.anisotropy=hm.anisotropy=8; fm.wrapS=fm.wrapT=THREE.ClampToEdgeWrapping;
      Object.assign(U,{uYoke:{value:new THREE.Vector4(y[0],y[1],y[2],y[3]||0)},uSuit:{value:new THREE.Vector3(...(y.slice(4).concat([0,0,0]).slice(0,3)))},
        uFace:{value:fm},uFr:{value:new THREE.Vector2(...L.face)},uLook:{value:new THREE.Vector3(hq?1.15:0.85,hq?0.45:0.7,0.08)},
        uSway:{value:new THREE.Vector4()},uAmp:{value:hq?1:2.2},uHs:{value:new THREE.Vector2(L.sheen,hq?0.8:0.5)}});
      const b=this.meshes.body,e=this.meshes.eyes,h=this.meshes.hair;
      b.material=bodyMaterial42(L,src.tex,U,hq); b.castShadow=true; b.receiveShadow=false;
      e.material=eyeMaterial42(U,hq); h.material=hairMaterial42(L,hm,U,hq,0); h.castShadow=true;
      if(hq){ const f=new THREE.SkinnedMesh(h.geometry,hairMaterial42(L,hm,U,true,1)); f.bind(h.skeleton,h.bindMatrix); f.frustumCulled=false; f.renderOrder=3; f.name='m_hairsoft'; h.parent.add(f); this.hairSoft=f; }
      else { const g0=h.geometry, g1=new THREE.BufferGeometry(); for(const k in g0.attributes) g1.setAttribute(k,g0.attributes[k]); g1.setIndex(g0.index); g1.setDrawRange(0,L.hlod); h.geometry=g1; }
      this.sp=V(); this.sv=V(); this.lp=null;
    } else
    for(const n in this.meshes){
      const o=this.meshes[n]; o.material.userData.orig=true;
      if(n==='body'||n==='shorts'){ o.material=bodyMaterial(L,src.tex,this.U,n==='shorts'); if(n==='shorts') o.material.side=THREE.DoubleSide; o.castShadow=true; o.receiveShadow=false; }
      else {
        const map=o.material.map; map.anisotropy=4;
        let m;
        if(n==='eyes'){ m=new THREE.MeshStandardMaterial({map,roughness:L.fem?0.7:0.3,color:0xffffff});
          if(L.fem) m.onBeforeCompile=s=>{ s.uniforms.uSoft=this.U.uSoft; s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uSoft;').replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb*uSoft,0.6);\n#include <opaque_fragment>'); }; }
        else if(n==='brow'||n==='lash'){ m=new THREE.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:0.8,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}); o.renderOrder=2; }
        else { m=new THREE.MeshStandardMaterial({map,alphaTest:0.35,alphaToCoverage:true,side:THREE.DoubleSide,roughness:L.fem?0.68:0.5,metalness:0});
          m.onBeforeCompile=s=>{ s.uniforms.uSil=this.U.uSil;
            s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uSil;')
            .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n'+(L.fem?'':'normal*=faceDirection;'))
            .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(L.fem?'totalEmissiveRadiance+=diffuseColor.rgb*0.1;':''))
            .replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);'); };
          o.castShadow=true; }
        o.material=m;
      }
    }
    this.wp={}; this.wq={};
    for(const n in this.bones){ this.wp[n]=V(); this.wq[n]=Q(); }
    this.len=(a,b)=>this.rest[a].distanceTo(this.rest[b]);
    // palm normals
    this.palm={}; this.curlAx={};
    for(const s of ['Left','Right']){
      const h=this.rest[s+'Hand'], m=this.rest[s+'HandMiddle1'], i=this.rest[s+'HandIndex1'], p=this.rest[s+'HandPinky1'];
      const f=m.clone().sub(h).normalize(), a=i.clone().sub(p).normalize();
      const n=s==='Right'?a.clone().cross(f).normalize():f.clone().cross(a).normalize();
      this.palm[s]={f,a,n}; this.curlAx[s]=f.clone().cross(n).normalize();
    }
  }
  setCostume(c){
    const U=this.U; U.uSh.value.w=c.style; U.uMode.value=c.mode||0; U.uPat.value=c.pat||0; U.uC1.value.set(c.c[0]); U.uC2.value.set(c.c[1]); U.uC3.value.set(c.c[2]);
    if(this.meshes.shorts) this.meshes.shorts.visible=c.style===2;
  }
  // damped spring driving the hair sway in the vertex shader
  sway(dt,t,push){ if(!this.sp||dt<=0) return; dt=Math.min(dt,0.05);
    this.bones.Head.updateWorldMatrix(true,false); const f=this.bones.Head.getWorldDirection(_v2); const yaw=Math.atan2(f.x,f.z); if(this.lp===null) this.lp=yaw;
    if(this.hq){ let d=yaw-this.lp; d=Math.atan2(Math.sin(d),Math.cos(d)); this.lp=yaw; const v=THREE.MathUtils.clamp(d/dt,-6,6); _v3.set(0,0,0); this.sv.x-=v*0.05*dt*6; }
    const tgt=_v3.set(push?push[0]:0,push?push[1]:0,push?push[2]:0);
    this.sv.addScaledVector(tgt.sub(this.sp),90*dt).multiplyScalar(Math.exp(-7*dt)); this.sp.addScaledVector(this.sv,dt).clampLength(0,0.05);
    this.U.uSway.value.set(this.sp.x,this.sp.y,this.sp.z,t%1000); }
  setHairLod(full){ if(this.sp&&!this.hq) this.meshes.hair.geometry.setDrawRange(0,full?Infinity:this.L.hlod); }
  setSilhouette(v){ this.U.uSil.value=v; for(const n of ['eyes','brow','lash']) if(this.meshes[n]) this.meshes[n].visible=v<0.5; }
  // --- FK helpers in model space ---
  place(n){ const b=this.bones[n], p=b.parent.name; this.wp[n].copy(this.rest[n]).sub(this.rest[p]).applyQuaternion(this.wq[p]).add(this.wp[p]); }
  set(n,q){ const b=this.bones[n]; this.wq[n].copy(q); b.quaternion.copy(this.wq[b.parent.name]).invert().multiply(q); }
  rel(n,e,x,y,z){ const p=this.bones[n].parent.name; _q.setFromEuler(_e.set(x||0,y||0,z||0,'YXZ')); this.place(n); this.set(n,_q2.copy(this.wq[p]).multiply(_q)); }
  orient(n,child,dir,hintN,hintT){
    // rotate bone so rest dir->dir; optionally align hint
    const r=_v1.copy(this.rest[child]).sub(this.rest[n]).normalize();
    if(!hintN){ _q.setFromUnitVectors(r,dir); this.set(n,_q); return; }
    basis(_m1,r,hintN); basis(_m2,dir,hintT);
    _m1.transpose(); _m2.multiply(_m1); _q.setFromRotationMatrix(_m2); this.set(n,_q);
  }
  ik(a,b,c,target,pole,isArm){
    this.place(a);
    const A=this.wp[a], l1=this.len(a,b), l2=this.len(b,c);
    const d=V().subVectors(target,A); let dist=d.length(); d.normalize();
    dist=Math.min(Math.max(dist,0.05),(l1+l2)*0.999);
    const x=(l1*l1-l2*l2+dist*dist)/(2*dist), h=Math.sqrt(Math.max(0,l1*l1-x*x));
    const p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();
    const K=A.clone().addScaledVector(d,x).addScaledVector(p,h), T=A.clone().addScaledVector(d,dist);
    const hn=V(0,0,isArm?-1:1);
    this.orient(a,b,K.clone().sub(A).normalize(),hn,p);
    this.place(b);
    this.orient(b,c,T.clone().sub(K).normalize(),hn,p);
    this.place(c);
  }
  hand(s,dir,palm,curl){
    const P=this.palm[s]; this.orient(s+'Hand',s+'HandMiddle1',dir,P.n,palm);
    const sg=1;
    for(const f of ['Index','Middle','Ring','Pinky']){ let k=1;
      for(let i=1;i<=3;i++) this.bones[s+'Hand'+f+i].quaternion.setFromAxisAngle(this.curlAx[s],curl*(0.7+0.15*['Index','Middle','Ring','Pinky'].indexOf(f))*(i===1?0.8:1)); }
    this.bones[s+'HandThumb2'].quaternion.setFromAxisAngle(this.curlAx[s],curl*0.3);
  }
  pose(o){
    const B=this.bones,H=this.L.height/1.75, fem=this.L.fem;
    this.wp.Hips.set(o.hip[0]*H,this.rest.Hips.y*o.hip[1],o.hip[2]*H);
    B.Hips.position.copy(this.wp.Hips);
    this.wq.Hips.setFromEuler(_e.set(o.hr[0],o.hr[1],o.hr[2],'YXZ')); B.Hips.quaternion.copy(this.wq.Hips);
    const s=o.sp; for(const n of ['Spine','Spine1','Spine2']) this.rel(n,0,s[0]/3,s[1]/3,s[2]/3);
    this.rel('Neck',0,o.hd[0]*0.4,o.hd[1]*0.4,o.hd[2]*0.4); this.rel('Head',0,o.hd[0]*0.6,o.hd[1]*0.6,o.hd[2]*0.6);
    const ank=this.rest.LeftFoot.y;
    ['Left','Right'].forEach((sd,i)=>{
      const sg=i?-1:1, k=i?'R':'L';
      const f=o['f'+k]; const tgt=V(f[0]*H,ank+f[1]*H,f[2]*H);
      const pl=o['k'+k]||[0.15*sg,0,1];
      this.ik(sd+'UpLeg',sd+'Leg',sd+'Foot',tgt,V(...pl));
      _q.setFromEuler(_e.set(f[4]||0,f[3]||0,0,'YXZ')); this.set(sd+'Foot',_q);
      this.rel(sd+'Shoulder',0,0,0,0);
      this.place(sd+'Arm');
      const hd=o['h'+k];
      // hand target relative to shoulder, partially in chest frame
      const cq=this.wq.Spine2;
      const off=V(hd[0]*sg*H,hd[1]*H,hd[2]*H); if(!o.abs) off.applyQuaternion(cq);
      const pole=V(...(o['e'+k]||[0.5,-0.5,-0.6])); pole.x*=sg;
      this.ik(sd+'Arm',sd+'ForeArm',sd+'Hand',this.wp[sd+'Arm'].clone().add(off),pole,true);
      const dir=V().subVectors(this.wp[sd+'Hand'],this.wp[sd+'ForeArm']).normalize(); if(o.hang){dir.x-=sg*0.08;dir.normalize();}
      const pn=o['p'+k]?V(...o['p'+k]):V(-sg,0,0); if(o['p'+k]) pn.x*=sg;
      this.hand(sd,dir,pn.normalize(),o.curl??0.35);
    });
  }
}
const _v1=V(),_v2=V(),_v3=V(),_q=Q(),_q2=Q(),_e=new THREE.Euler(),_m1=new THREE.Matrix4(),_m2=new THREE.Matrix4();
function basis(m,d,h){ const z=_v2.copy(h).addScaledVector(d,-h.dot(d)); if(z.lengthSq()<1e-6) z.set(1,0,0).addScaledVector(d,-d.x); z.normalize(); _v3.crossVectors(z,d); m.makeBasis(d,z,_v3); }

export function mixPose(a,b,t){
  if(t<=0) return a; if(t>=1) return b; const o={...a};
  for(const k in a){ if(Array.isArray(a[k])&&b[k]) o[k]=a[k].map((v,i)=>v+((b[k][i]??0)-v)*t); else if(typeof a[k]==='number'&&b[k]!=null) o[k]=a[k]+(b[k]-a[k])*t; }
  return o;
}
// Standing pose on the select screen. Right hand rests on a surfboard.
export function standPose(t,fem){
  const br=Math.sin(t*1.7), sw=Math.sin(t*0.8);
  if(fem) return {hip:[0.03+0.006*sw,0.985+0.002*br,0],hr:[0,-0.12,0.07],sp:[-0.03+0.01*br,0.14,-0.1],hd:[0.04,0.06-0.06*Math.sin(t*0.5),0.08],
    fL:[0.06,0,0.0,0.15],fR:[-0.09,0.0,0.08,-0.1,0.0],kL:[0.1,0,1],kR:[0.1,0,1],
    hL:[0.07,-0.56,0.08],hR:[0.06,-0.555,0.1],eL:[0.4,0,-1],eR:[0.4,0,-1],pL:[-1,0,-0.25],pR:[-1,0,-0.25],curl:0.4,hang:true};
  return {hip:[0.015+0.008*sw,0.985+0.002*br,0],hr:[0,0,0.035],sp:[-0.02+0.01*br,0,-0.045],hd:[0.02,-0.08*Math.sin(t*0.5),0.03],
    fL:[fem?0.09:0.13,0,0.03,0.15],fR:[fem?-0.1:-0.13,0,-0.02,-0.2],kL:[0.15,0,1],kR:[-0.15,0,1],
    hL:[fem?0.10:0.07,-0.56,0.07],hR:[fem?0.10:0.07,-0.56,0.07],eL:[0.4,0,-1],eR:[0.4,0,-1],pL:[-1,0,-0.25],pR:[-1,0,-0.25],curl:0.45,hang:true};
}
// Riding: character's left side points toward the nose of the board.
export function ridePose(t,lean,crouch,spd=0){
  const w=Math.sin(t*2.3), w2=Math.sin(t*3.1+1);
  return {hip:[0.0,0.80-0.16*crouch+0.006*w,-0.07-0.05*crouch+lean*0.08],hr:[0.2+0.2*crouch+lean*0.25,0.55,0],
    sp:[0.22+0.15*crouch+lean*0.2,0.35,-lean*0.1+0.03*w],hd:[-0.28-0.22*crouch-lean*0.3,0.55,0.1],
    fL:[0.29,0,0.0,0.35],fR:[-0.27,0,0.0,0.1],kL:[0.75,0,1],kR:[0.35,0,1],
    hL:[0.40,-0.16+0.04*w2+lean*0.1,0.22],hR:[0.36,-0.24+0.04*w-lean*0.12,0.12],
    eL:[0.3,-1,-0.3],eR:[0.4,-1,-0.3],pL:[0,-1,0],pR:[0,-1,0],curl:0.3};
}
export const POSES={
  grab:{hip:[0.0,0.52,-0.06],hr:[0.55,0.4,0],sp:[0.5,0.2,0],hd:[-0.7,0.6,0.1],fL:[0.26,0,0,0.35],fR:[-0.24,0,0,0.1],kL:[0.8,0,1],kR:[-0.5,0,1],
    hL:[0.42,0.18+0,0.05],hR:[0.05,-0.52,0.12],eL:[0.3,-1,-0.3],eR:[0.6,0,-0.5],pL:[0,-1,0],pR:[0,-1,0],curl:0.6, abs:true},
  spin:{hip:[0.0,0.62,-0.07],hr:[0.4,0.5,0],sp:[0.35,0.4,0],hd:[-0.5,0.7,0.1],fL:[0.28,0,0,0.35],fR:[-0.26,0,0,0.1],kL:[0.75,0,1],kR:[0.35,0,1],
    hL:[0.15,-0.25,0.3],hR:[0.25,-0.2,0.2],eL:[0.8,-1,0],eR:[0.8,-1,0],pL:[0,-1,0],pR:[0,-1,0],curl:0.4},
  flip:{hip:[0.0,0.5,-0.05],hr:[0.6,0.3,0],sp:[0.55,0.2,0],hd:[-0.6,0.4,0],fL:[0.25,0,0,0.35],fR:[-0.23,0,0,0.1],kL:[0.8,0,1],kR:[-0.6,0,1],
    hL:[0.1,-0.3,0.35],hR:[0.1,-0.3,0.35],eL:[1,-0.5,0],eR:[1,-0.5,0],pL:[0,-1,0],pR:[0,-1,0],curl:0.6},
};
const P=(b,o)=>Object.assign({},b,o);
Object.assign(POSES,{
  tuck:P(POSES.flip,{hip:[0,0.48,0.0],hr:[0.75,0.9,0],sp:[0.6,0.4,0],hd:[-0.1,0.5,0],hL:[-0.05,-0.42,0.3],hR:[0.0,-0.45,0.3]}),
  tall:P(POSES.spin,{hip:[0,0.78,-0.04],hr:[0.15,0.6,0],sp:[0.1,0.4,0],hd:[-0.2,0.6,0],hL:[0.5,0.12,0.1],hR:[0.5,0.12,0.05]}),
  hop:P(POSES.grab,{abs:false,hip:[0,0.82,-0.05],hr:[0.4,0.5,0],sp:[0.3,0.3,0],fL:[0.28,0.22,0.05,0.35],fR:[-0.26,0.22,0.05,0.1],hL:[0.48,0.05,0.2],hR:[0.48,0.05,0.2]}),
  mute:P(POSES.grab,{hip:[0.05,0.52,-0.05],sp:[0.55,0.35,0.1],hL:[-0.08,-0.52,0.14],hR:[0.42,0.22,0.0],eL:[0.6,0,-0.5],eR:[0.3,-1,-0.3]}),
  method:P(POSES.grab,{hip:[0,0.55,0.08],hr:[-0.1,0.3,0],sp:[-0.3,0.3,0.15],hd:[0.1,0.6,0],kL:[0.6,0,1],fL:[0.3,0.02,-0.05,0.35],fR:[-0.2,0.05,-0.1,0.1],hL:[0.05,-0.45,-0.25],hR:[0.45,0.25,0.15],eL:[0.8,0,-0.8]}),
  spread:P(POSES.spin,{hip:[0,0.9,0],hr:[-0.05,0.2,0],sp:[-0.25,0.2,0],hd:[-0.2,0.4,0],fL:[0.2,0,0,0.3],fR:[-0.2,0,0,0.1],hL:[0.42,0.38,0.0],hR:[0.42,0.38,0.0],curl:0.1}),
  super:{hip:[-0.15,0.55,0.0],hr:[1.45,1.5708,0],sp:[0.0,0,0],hd:[-0.9,0,0],fL:[-1.0,0.6,-0.13,1.5708,1.4],fR:[-1.0,0.5,0.13,1.5708,1.4],kL:[0,-1,0],kR:[0,-1,0],
    hL:[0.05,-0.42,0.3],hR:[0.05,-0.42,0.3],eL:[1,0,0],eR:[1,0,0],pL:[0,-1,0],pR:[0,-1,0],curl:0.7},
  snap:P(POSES.spin,{hip:[-0.08,0.62,-0.08],hr:[0.45,0.2,-0.15],sp:[0.35,-0.5,0.1],hd:[-0.5,-0.3,0],hL:[0.2,-0.1,0.42],hR:[0.5,0.15,-0.15]}),
  float:P(POSES.spin,{hip:[0,0.6,-0.06],hr:[0.4,0.45,0],sp:[0.3,0.35,0],fL:[0.31,0,0,0.35],fR:[-0.29,0,0,0.1],hL:[0.5,0.0,0.15],hR:[0.5,0.05,0.1]}),
  carve:P(POSES.spin,{hip:[0,0.58,-0.16],hr:[0.6,0.3,0],sp:[0.3,0.6,0.1],hd:[-0.7,0.8,0],hL:[0.45,-0.25,0.2],hR:[0.3,-0.45,-0.2]}),
  layback:P(POSES.spin,{hip:[-0.1,0.55,-0.15],hr:[-0.25,0.4,0.45],sp:[-0.3,0.2,0.25],hd:[0.3,0.6,0],fL:[0.36,0.03,0.05,0.35],fR:[-0.25,0,0,0.1],hL:[0.3,0.35,0.25],hR:[0.25,-0.45,-0.3]}),
  soul:P(POSES.spin,{hip:[0.1,0.92,0],hr:[-0.12,0.5,0],sp:[-0.35,0.2,0],hd:[-0.35,0.5,0],fL:[0.3,0,0,0.4],fR:[-0.05,0,0,0.3],hL:[0.55,0.1,0.1],hR:[0.55,0.0,-0.05],curl:0.1}),
  tube:P(POSES.flip,{hip:[0,0.5,-0.08],hr:[0.6,0.5,0],sp:[0.45,0.4,0],hd:[-0.85,0.6,0],fL:[0.29,0,0,0.35],fR:[-0.27,0,0,0.1],hL:[0.25,-0.25,0.35],hR:[0.35,-0.3,-0.35]}),
  drag:P(POSES.flip,{hip:[0,0.42,-0.12],hr:[0.7,0.55,0.1],sp:[0.55,0.55,0.15],hd:[-0.8,0.75,0],fL:[0.29,0,0,0.35],fR:[-0.27,0,0,0.1],hL:[0.62,0.42,0.05],hR:[0.3,-0.42,-0.3],curl:0.05}),
});
// v4.7 lull poses, authored facing +z (the group is turned to face the nose)
export function sitPose(t){ const w=Math.sin(t*1.8);
  return {hip:[0,0.14,-0.05],hr:[-0.05,0,0],sp:[0.12+0.02*w,0,0],hd:[-0.05,0.25*Math.sin(t*0.7),0],
    fL:[0.36,-0.42,0.22,0.2,0.6],fR:[-0.36,-0.42,0.22,-0.2,0.6],kL:[0.8,0.3,1],kR:[-0.8,0.3,1],
    hL:[0.12,-0.46,0.16],hR:[0.12,-0.46,0.16],eL:[0.6,-0.3,-1],eR:[0.6,-0.3,-1],pL:[0,-1,0],pR:[0,-1,0],curl:0.3,abs:true}; }
export function paddlePose(ph){ const a=Math.sin(ph), b=Math.cos(ph);
  return {hip:[0,0.13,-0.15],hr:[1.45,0,0],sp:[-0.38,0,0.06*a],hd:[-0.7,0,0],
    fL:[0.1,0.2,-1.0,0,1.2],fR:[-0.1,0.2,-1.0,0,1.2],kL:[0,-1,0.1],kR:[0,-1,0.1], // v6.6: legs lie almost straight along the deck, knees point down (the natural way), feet by the tail
    hL:[0.16,-0.28+0.16*b,0.36*a],hR:[0.16,-0.28-0.16*b,-0.36*a],eL:[1,0.6,0],eR:[1,0.6,0],pL:[0,-0.3,-1],pR:[0,-0.3,-1],curl:0.15,abs:true}; }
export function wipePose(t){
  const a=Math.sin(t*9), b=Math.cos(t*7);
  return {hip:[0,0.9,0],hr:[-0.3,0.3,0.2],sp:[-0.3,0.2*a,0.1],hd:[0.3,0.3,0],fL:[0.35,0.2+0.1*a,0.25,0.3,0.4],fR:[-0.3,0.3-0.1*a,-0.1,-0.3,0.5],kL:[0.5,0,1],kR:[-0.5,0,1],
    hL:[0.4,0.25*a,0.15],hR:[0.42,-0.25*b,0.2],eL:[0.3,-1,0],eR:[0.3,-1,0],pL:[0,0,1],pR:[0,0,1],curl:0.1};
}
