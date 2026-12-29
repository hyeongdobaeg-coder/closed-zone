(()=>{var sn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var X0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Fn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function Lg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dg(i,t,e){return i!==t?(e-i)/(t-i):0}function _o(i,t,e){return(1-e)*i+e*t}function Ng(i,t,e,n){return _o(i,t,1-Math.exp(-e*n))}function Ug(i,t=1){return t-Math.abs(Pu(i,t*2)-t)}function Fg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Og(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kg(i,t){return i+Math.random()*(t-i)}function zg(i){return i*(.5-Math.random())}function Hg(i){i!==void 0&&(bf=i);let t=bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vg(i){return i*vo}function Gg(i){return i*Ir}function Wg(i){return(i&i-1)===0&&i!==0}function Xg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kg(){let i=Ro("canvas");return i.style.display="block",i}function mo(i){i in Sf||(Sf[i]=!0,console.warn(i))}function Zg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $g(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function bl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function cx(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function lx(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ue(i,-65504,65504),wi.floatView[0]=i;let t=wi.uint32View[0],e=t>>23&511;return wi.baseTable[e]+((t&8388607)>>wi.shiftTable[e])}function hx(i){let t=i>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[t]+(i&1023)]+wi.exponentTable[t],wi.floatView[0]}function dx(i,t,e,n,s,r,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===si,a),c===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ca);return l<e.near||l>e.far?null:{distance:l,point:Ca.clone(),object:i}}function Ia(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ea),i.getVertexPosition(c,Ta),i.getVertexPosition(l,Aa);let h=dx(i,t,e,n,Ea,Ta,Aa,zf);if(h){let u=new I;Qi.getBarycoord(zf,Ea,Ta,Aa,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,c,l,u,new tt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,c,l,u,new tt)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};Qi.getNormal(Ea,Ta,Aa,d.normal),h.face=d,h.barycoord=u}return h}function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function fx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}function em(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _x(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function ty(i,t,e,n,s,r,o){let a=new It(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,v=g(M);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Dc)?(h===void 0&&(h=new Ht(new Cs(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Lr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ss.copy(_.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(Ss)),h.material.toneMapped=Qt.getTransfer(v.colorSpace)!==pe,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ht(new ss(2,2),new Pe({name:"BackgroundMaterial",uniforms:Lr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(La,tm(i)),n.buffers.color.setClear(La.r,La.g,La.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m}}function ey(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,P,D,F,N){let H=!1,k=u(F,D,P);r!==k&&(r=k,l(r.object)),H=f(y,F,D,N),H&&g(y,F,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(y,P,D,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,D){let F=D.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let H=N[P.id];H===void 0&&(H={},N[P.id]=H);let k=H[F];return k===void 0&&(k=d(c()),H[F]=k),k}function d(y){let P=[],D=[],F=[];for(let N=0;N<e;N++)P[N]=0,D[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,P,D,F){let N=r.attributes,H=P.attributes,k=0,Q=D.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=N[W],yt=H[W];if(yt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(y,P,D,F){let N={},H=P.attributes,k=0,Q=D.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=H[W];ht===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));let yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),N[W]=yt,k++}r.attributes=N,r.attributesNum=k,r.index=F}function x(){let y=r.newAttributes;for(let P=0,D=y.length;P<D;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let D=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;D[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),N[y]!==P&&(i.vertexAttribDivisor(y,P),N[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let D=0,F=P.length;D<F;D++)P[D]!==y[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function _(y,P,D,F,N,H,k){k===!0?i.vertexAttribIPointer(y,P,D,N,H):i.vertexAttribPointer(y,P,D,F,N,H)}function v(y,P,D,F){x();let N=F.attributes,H=D.getAttributes(),k=P.defaultAttributeValues;for(let Q in H){let W=H[Q];if(W.location>=0){let rt=N[Q];if(rt===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){let ht=rt.normalized,yt=rt.itemSize,Pt=t.get(rt);if(Pt===void 0)continue;let qt=Pt.buffer,Y=Pt.type,ot=Pt.bytesPerElement,St=Y===i.INT||Y===i.UNSIGNED_INT||rt.gpuType===wu;if(rt.isInterleavedBufferAttribute){let ct=rt.data,Lt=ct.stride,kt=rt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<W.locationSize;Ot++)p(W.location+Ot,ct.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)m(W.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Ot=0;Ot<W.locationSize;Ot++)_(W.location+Ot,yt/W.locationSize,Y,ht,Lt*ot,(kt+yt/W.locationSize*Ot)*ot,St)}else{if(rt.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,rt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let ct=0;ct<W.locationSize;ct++)_(W.location+ct,yt/W.locationSize,Y,ht,yt*ot,yt/W.locationSize*ct*ot,St)}}else if(k!==void 0){let ht=k[Q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}M()}function C(){A();for(let y in n){let P=n[y];for(let D in P){let F=P[D];for(let N in F)h(F[N].object),delete F[N];delete P[D]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let D in P){let F=P[D];for(let N in F)h(F[N].object),delete F[N];delete P[D]}delete n[y.id]}function T(y){for(let P in n){let D=n[P];if(D[y.id]===void 0)continue;let F=D[y.id];for(let N in F)h(F[N].object),delete F[N];delete D[y.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function ny(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function iy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==gn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ai&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==an&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function sy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Si,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,_=M*4,v=p.clippingState||null;c.value=v,v=h(g,d,_,f);for(let C=0;C!==_;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ry(i){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=wr:a===lh&&(o.mapping=Er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===lh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function oy(i){let t=[],e=[],n=[],s=i,r=i-xr+1+Gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xr?c=Gf[o-i+xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,A=E>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];M.set(b,x*g*E),_.set(d,m*g*E);let y=[E,E,E,E,E,E];v.set(y,p*g*E)}let C=new le;C.setAttribute("position",new ce(M,x)),C.setAttribute("uv",new ce(_,m)),C.setAttribute("faceIndex",new ce(v,p)),t.push(C),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qf(i,t,e){let n=new Ri(i,t,e);return n.texture.mapping=Dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ay(i,t,e){let n=new Float32Array(As),s=new I(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Yf(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Kf(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Lu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Eo||c===lh,h=c===wr||c===Er;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Nr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Nr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ly(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hy(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let _=0,v=M.length;_<v;_+=3){let C=M[_+0],E=M[_+1],T=M[_+2];d.push(C,E,E,T,T,C)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){let C=_+0,E=_+1,T=_+2;d.push(C,E,E,T,T,C)}}else return;let m=new(jp(d)?sc:ic)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function uy(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fy(i,t,e){let n=new WeakMap,s=new Zt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*C*4*u),T=new ec(E,v,C,u);T.type=an,T.needsUpdate=!0;let A=_*4;for(let y=0;y<u;y++){let P=m[y],D=p[y],F=M[y],N=v*C*4*y;for(let H=0;H<P.count;H++){let k=H*A;f===!0&&(s.fromBufferAttribute(P,H),E[N+k+0]=s.x,E[N+k+1]=s.y,E[N+k+2]=s.z,E[N+k+3]=0),g===!0&&(s.fromBufferAttribute(D,H),E[N+k+4]=s.x,E[N+k+5]=s.y,E[N+k+6]=s.z,E[N+k+7]=0),x===!0&&(s.fromBufferAttribute(F,H),E[N+k+8]=s.x,E[N+k+9]=s.y,E[N+k+10]=s.z,E[N+k+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new tt(v,C)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function py(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function Gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fc(i,t){let e=$f[t];e===void 0&&(e=new Int32Array(t),$f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function my(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function _y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),ke(e,n)}}function yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),ke(e,n)}}function My(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),ke(e,n)}}function by(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zf.compareFunction=$p,r=Zf):r=nm,e.setTexture2D(t||r,s)}function Py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sm,s)}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rm,s)}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||im,s)}function Ny(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return vy;case 35674:return _y;case 35675:return yy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Sy;case 35668:case 35672:return wy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}function Uy(i,t){i.uniform1fv(this.addr,t)}function Fy(i,t){let e=Gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Oy(i,t){let e=Gr(t,this.size,3);i.uniform3fv(this.addr,e)}function By(i,t){let e=Gr(t,this.size,4);i.uniform4fv(this.addr,e)}function ky(i,t){let e=Gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zy(i,t){let e=Gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hy(i,t){let e=Gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vy(i,t){i.uniform1iv(this.addr,t)}function Gy(i,t){i.uniform2iv(this.addr,t)}function Wy(i,t){i.uniform3iv(this.addr,t)}function Xy(i,t){i.uniform4iv(this.addr,t)}function qy(i,t){i.uniform1uiv(this.addr,t)}function Yy(i,t){i.uniform2uiv(this.addr,t)}function Ky(i,t){i.uniform3uiv(this.addr,t)}function Zy(i,t){i.uniform4uiv(this.addr,t)}function Jy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||nm,r[o])}function $y(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sm,r[o])}function jy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rm,r[o])}function Qy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||im,r[o])}function t1(i){switch(i){case 5126:return Uy;case 35664:return Fy;case 35665:return Oy;case 35666:return By;case 35674:return ky;case 35675:return zy;case 35676:return Hy;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return Yy;case 36295:return Ky;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function ep(i,t){i.seq.push(t),i.map[t.id]=t}function e1(i,t,e){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ep(e,l===void 0?new Vh(a,i,t):new Gh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Wh(a),ep(e,u)),e=u}}}function np(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function s1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function r1(i){Qt._getMatrix(ip,Qt.workingColorSpace,i);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Uc:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s1(i.getShaderSource(t),o)}else return s}function o1(i,t){let e=r1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a1(i,t){let e;switch(t){case pg:e="Linear";break;case mg:e="Reinhard";break;case gg:e="Cineon";break;case bu:e="ACESFilmic";break;case vg:e="AgX";break;case _g:e="Neutral";break;case xg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function c1(){Qt.getLuminanceCoefficients(Na);let i=Na.x.toFixed(4),t=Na.y.toFixed(4),e=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function h1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function go(i){return i!==""}function rp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function op(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Xh(i){return i.replace(d1,p1)}function p1(i,t){let e=Kt[t];if(e===void 0){let n=f1.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xh(e)}function ap(i){return i.replace(m1,g1)}function g1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Op?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function v1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Er:t="ENVMAP_TYPE_CUBE";break;case Dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Er&&(t="ENVMAP_MODE_REFRACTION"),t}function y1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bp:t="ENVMAP_BLENDING_MULTIPLY";break;case dg:t="ENVMAP_BLENDING_MIX";break;case fg:t="ENVMAP_BLENDING_ADD";break}return t}function M1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=x1(e),l=v1(e),h=_1(e),u=y1(e),d=M1(e),f=l1(e),g=h1(r),x=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),p.length>0&&(p+=`
`)):(m=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),p=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ns?a1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,o1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=Xh(o),o=rp(o,e),o=op(o,e),a=Xh(a),a=rp(a,e),a=op(a,e),o=ap(o),a=ap(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,v=M+p+a,C=np(s,s.VERTEX_SHADER,_),E=np(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(E).trim(),H=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{let Q=sp(s,C,"vertex"),W=sp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+Q+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||N==="")&&(k=!1);k&&(P.diagnostics={runnable:H,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(C),s.deleteShader(E),A=new br(s,x),b=u1(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,n1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}function w1(i,t,e,n,s,r,o){let a=new nc,c=new qh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,P,D,F){let N=D.fog,H=F.geometry,k=b.isMeshStandardMaterial?D.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),W=Q&&Q.mapping===Dc?Q.image.height:null,rt=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,yt=ht!==void 0?ht.length:0,Pt=0;H.morphAttributes.position!==void 0&&(Pt=1),H.morphAttributes.normal!==void 0&&(Pt=2),H.morphAttributes.color!==void 0&&(Pt=3);let qt,Y,ot,St;if(rt){let ue=ii[rt];qt=ue.vertexShader,Y=ue.fragmentShader}else qt=b.vertexShader,Y=b.fragmentShader,c.update(b),ot=c.getVertexShaderID(b),St=c.getFragmentShaderID(b);let ct=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),kt=F.isInstancedMesh===!0,Ot=F.isBatchedMesh===!0,ee=!!b.map,$=!!b.matcap,st=!!Q,L=!!b.aoMap,Rt=!!b.lightMap,et=!!b.bumpMap,_t=!!b.normalMap,lt=!!b.displacementMap,Ut=!!b.emissiveMap,xt=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,K=b.dispersion>0,j=b.iridescence>0,Z=b.sheen>0,wt=b.transmission>0,dt=S&&!!b.anisotropyMap,vt=z&&!!b.clearcoatMap,jt=z&&!!b.clearcoatNormalMap,it=z&&!!b.clearcoatRoughnessMap,Mt=j&&!!b.iridescenceMap,Ft=j&&!!b.iridescenceThicknessMap,Bt=Z&&!!b.sheenColorMap,bt=Z&&!!b.sheenRoughnessMap,te=!!b.specularMap,Yt=!!b.specularColorMap,ve=!!b.specularIntensityMap,U=wt&&!!b.transmissionMap,ft=wt&&!!b.thicknessMap,q=!!b.gradientMap,J=!!b.alphaMap,gt=b.alphaTest>0,pt=!!b.alphaHash,Gt=!!b.extensions,Re=ns;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Re=i.toneMapping);let Ye={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:qt,fragmentShader:Y,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&F._colorsTexture!==null,instancing:kt,instancingColor:kt&&F.instanceColor!==null,instancingMorph:kt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Fe,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:$,envMap:st,envMapMode:st&&Q.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:Rt,bumpMap:et,normalMap:_t,displacementMap:d&&lt,emissiveMap:Ut,normalMapObjectSpace:_t&&b.normalMapType===wg,normalMapTangentSpace:_t&&b.normalMapType===Jp,metalnessMap:xt,roughnessMap:R,anisotropy:S,anisotropyMap:dt,clearcoat:z,clearcoatMap:vt,clearcoatNormalMap:jt,clearcoatRoughnessMap:it,dispersion:K,iridescence:j,iridescenceMap:Mt,iridescenceThicknessMap:Ft,sheen:Z,sheenColorMap:Bt,sheenRoughnessMap:bt,specularMap:te,specularColorMap:Yt,specularIntensityMap:ve,transmission:wt,transmissionMap:U,thicknessMap:ft,gradientMap:q,opaque:b.transparent===!1&&b.blending===_r&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:gt,alphaHash:pt,combine:b.combine,mapUv:ee&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Rt&&x(b.lightMap.channel),bumpMapUv:et&&x(b.bumpMap.channel),normalMapUv:_t&&x(b.normalMap.channel),displacementMapUv:lt&&x(b.displacementMap.channel),emissiveMapUv:Ut&&x(b.emissiveMap.channel),metalnessMapUv:xt&&x(b.metalnessMap.channel),roughnessMapUv:R&&x(b.roughnessMap.channel),anisotropyMapUv:dt&&x(b.anisotropyMap.channel),clearcoatMapUv:vt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(b.sheenRoughnessMap.channel),specularMapUv:te&&x(b.specularMap.channel),specularColorMapUv:Yt&&x(b.specularColorMap.channel),specularIntensityMapUv:ve&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:ft&&x(b.thicknessMap.channel),alphaMapUv:J&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_t||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(ee||J),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&Qt.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Me,flipSided:b.side===Je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(y,b),_(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function _(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=g[b.type],P;if(y){let D=ii[y];P=px.clone(D.uniforms)}else P=b.uniforms;return P}function C(b,y){let P;for(let D=0,F=h.length;D<F;D++){let N=h[D];if(N.cacheKey===y){P=N,++P.usedTimes;break}}return P===void 0&&(P=new b1(i,y,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:A}}function E1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||T1),n.length>1&&n.sort(d||lp),s.length>1&&s.sort(d||lp)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function A1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hp,i.set(n,[o])):s>=r.length?(o=new hp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function P1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L1(i){let t=new R1,e=C1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Nt,o=new Nt;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,_=0,v=0,C=0,E=0,T=0;l.sort(P1);for(let b=0,y=l.length;b<y;b++){let P=l[b],D=P.color,F=P.intensity,N=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],F);T++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=k,f++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(D).multiplyScalar(F),k.distance=N,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[x]=k;let Q=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,Q.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=H,v++}x++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(D).multiplyScalar(F),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let Q=P.shadow,W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(F),k.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==C||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=C,A.numLightProbes=T,n.version=I1++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function up(i){let t=new L1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function D1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new up(i),t.set(s,[a])):r>=o.length?(a=new up(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function F1(i,t,e){let n=new Co,s=new tt,r=new tt,o=new Zt,a=new Kh({depthPacking:Sg}),c=new Zh,l={},h=e.maxTextureSize,u={[si]:Je,[Je]:si,[Me]:Me},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:N1,fragmentShader:U1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Op;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(es),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==bi&&this.type===bi,N=p===bi&&this.type!==bi;for(let H=0,k=E.length;H<k;H++){let Q=E[H],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||F===!0||N===!0){let yt=this.type!==bi?{minFilter:$e,magFilter:$e}:{};W.map!==null&&W.map.dispose(),W.map=new Ri(s.x,s.y,yt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ht=W.getViewportCount();for(let yt=0;yt<ht;yt++){let Pt=W.getViewport(yt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),D.viewport(o),W.updateMatrices(Q,yt),n=W.getFrustum(),v(T,A,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&M(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,P)};function M(E,T){let A=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ri(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,A,f,x,null)}function _(E,T,A,b){let y=null,P=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=y.uuid,F=T.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let H=N[F];H===void 0&&(H=y.clone(),N[F]=H,T.addEventListener("dispose",C)),y=H}if(y.visible=T.visible,y.wireframe=T.wireframe,b===bi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=A}return y}function v(E,T,A,b,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===bi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let F=t.update(E),N=E.material;if(Array.isArray(N)){let H=F.groups;for(let k=0,Q=H.length;k<Q;k++){let W=H[k],rt=N[W.materialIndex];if(rt&&rt.visible){let ht=_(E,rt,b,y);E.onBeforeShadow(i,E,T,A,F,ht,W),i.renderBufferDirect(A,null,F,ht,E,W),E.onAfterShadow(i,E,T,A,F,ht,W)}}}else if(N.visible){let H=_(E,N,b,y);E.onBeforeShadow(i,E,T,A,F,H,null),i.renderBufferDirect(A,null,F,H,E,null),E.onAfterShadow(i,E,T,A,F,H,null)}}let D=E.children;for(let F=0,N=D.length;F<N;F++)v(D[F],T,A,b,y)}function C(E){E.target.removeEventListener("dispose",C);for(let A in l){let b=l[A],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}function B1(i,t){function e(){let U=!1,ft=new Zt,q=null,J=new Zt(0,0,0,0);return{setMask:function(gt){q!==gt&&!U&&(i.colorMask(gt,gt,gt,gt),q=gt)},setLocked:function(gt){U=gt},setClear:function(gt,pt,Gt,Re,Ye){Ye===!0&&(gt*=Re,pt*=Re,Gt*=Re),ft.set(gt,pt,Gt,Re),J.equals(ft)===!1&&(i.clearColor(gt,pt,Gt,Re),J.copy(ft))},reset:function(){U=!1,q=null,J.set(-1,0,0,0)}}}function n(){let U=!1,ft=!1,q=null,J=null,gt=null;return{setReversed:function(pt){if(ft!==pt){let Gt=t.get("EXT_clip_control");ft?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Re=gt;gt=null,this.setClear(Re)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?ct(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(pt){q!==pt&&!U&&(i.depthMask(pt),q=pt)},setFunc:function(pt){if(ft&&(pt=O1[pt]),J!==pt){switch(pt){case nh:i.depthFunc(i.NEVER);break;case ih:i.depthFunc(i.ALWAYS);break;case sh:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case rh:i.depthFunc(i.EQUAL);break;case oh:i.depthFunc(i.GEQUAL);break;case ah:i.depthFunc(i.GREATER);break;case ch:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=pt}},setLocked:function(pt){U=pt},setClear:function(pt){gt!==pt&&(ft&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){U=!1,q=null,J=null,gt=null,ft=!1}}}function s(){let U=!1,ft=null,q=null,J=null,gt=null,pt=null,Gt=null,Re=null,Ye=null;return{setTest:function(ue){U||(ue?ct(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(ue){ft!==ue&&!U&&(i.stencilMask(ue),ft=ue)},setFunc:function(ue,Wn,pi){(q!==ue||J!==Wn||gt!==pi)&&(i.stencilFunc(ue,Wn,pi),q=ue,J=Wn,gt=pi)},setOp:function(ue,Wn,pi){(pt!==ue||Gt!==Wn||Re!==pi)&&(i.stencilOp(ue,Wn,pi),pt=ue,Gt=Wn,Re=pi)},setLocked:function(ue){U=ue},setClear:function(ue){Ye!==ue&&(i.clearStencil(ue),Ye=ue)},reset:function(){U=!1,ft=null,q=null,J=null,gt=null,pt=null,Gt=null,Re=null,Ye=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,C=null,E=null,T=new It(0,0,0),A=0,b=!1,y=null,P=null,D=null,F=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=Q>=2);let rt=null,ht={},yt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),qt=new Zt().fromArray(yt),Y=new Zt().fromArray(Pt);function ot(U,ft,q,J){let gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(U,pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<q;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ft+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}let St={};St[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Sr),et(!1),_t(ff),ct(i.CULL_FACE),L(es);function ct(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function kt(U,ft){return u[U]!==ft?(i.bindFramebuffer(U,ft),u[U]=ft,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ot(U,ft){let q=f,J=!1;if(U){q=d.get(ft),q===void 0&&(q=[],d.set(ft,q));let gt=U.textures;if(q.length!==gt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Gt=gt.length;pt<Gt;pt++)q[pt]=i.COLOR_ATTACHMENT0+pt;q.length=gt.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function ee(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let $={[Ts]:i.FUNC_ADD,[Z0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};$[$0]=i.MIN,$[j0]=i.MAX;let st={[Q0]:i.ZERO,[tg]:i.ONE,[eg]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[ag]:i.SRC_ALPHA_SATURATE,[rg]:i.DST_COLOR,[ig]:i.DST_ALPHA,[ng]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[sg]:i.ONE_MINUS_DST_ALPHA,[cg]:i.CONSTANT_COLOR,[lg]:i.ONE_MINUS_CONSTANT_COLOR,[hg]:i.CONSTANT_ALPHA,[ug]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,ft,q,J,gt,pt,Gt,Re,Ye,ue){if(U===es){x===!0&&(Lt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),U!==K0){if(U!==m||ue!==b){if((p!==Ts||v!==Ts)&&(i.blendEquation(i.FUNC_ADD),p=Ts,v=Ts),ue)switch(U){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.ONE,i.ONE);break;case pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,C=null,E=null,T.set(0,0,0),A=0,m=U,b=ue}return}gt=gt||ft,pt=pt||q,Gt=Gt||J,(ft!==p||gt!==v)&&(i.blendEquationSeparate($[ft],$[gt]),p=ft,v=gt),(q!==M||J!==_||pt!==C||Gt!==E)&&(i.blendFuncSeparate(st[q],st[J],st[pt],st[Gt]),M=q,_=J,C=pt,E=Gt),(Re.equals(T)===!1||Ye!==A)&&(i.blendColor(Re.r,Re.g,Re.b,Ye),T.copy(Re),A=Ye),m=U,b=!1}function Rt(U,ft){U.side===Me?Lt(i.CULL_FACE):ct(i.CULL_FACE);let q=U.side===Je;ft&&(q=!q),et(q),U.blending===_r&&U.transparent===!1?L(es):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let J=U.stencilWrite;a.setTest(J),J&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ut(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function _t(U){U!==q0?(ct(i.CULL_FACE),U!==P&&(U===ff?i.cullFace(i.BACK):U===Y0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),P=U}function lt(U){U!==D&&(k&&i.lineWidth(U),D=U)}function Ut(U,ft,q){U?(ct(i.POLYGON_OFFSET_FILL),(F!==ft||N!==q)&&(i.polygonOffset(ft,q),F=ft,N=q)):Lt(i.POLYGON_OFFSET_FILL)}function xt(U){U?ct(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+H-1),rt!==U&&(i.activeTexture(U),rt=U)}function S(U,ft,q){q===void 0&&(rt===null?q=i.TEXTURE0+H-1:q=rt);let J=ht[q];J===void 0&&(J={type:void 0,texture:void 0},ht[q]=J),(J.type!==U||J.texture!==ft)&&(rt!==q&&(i.activeTexture(q),rt=q),i.bindTexture(U,ft||St[U]),J.type=U,J.texture=ft)}function z(){let U=ht[rt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(U){qt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),qt.copy(U))}function bt(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function te(U,ft){let q=l.get(ft);q===void 0&&(q=new WeakMap,l.set(ft,q));let J=q.get(U);J===void 0&&(J=i.getUniformBlockIndex(ft,U.name),q.set(U,J))}function Yt(U,ft){let J=l.get(ft).get(U);c.get(ft)!==J&&(i.uniformBlockBinding(ft,J,U.__bindingPointIndex),c.set(ft,J))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ht={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,C=null,E=null,T=new It(0,0,0),A=0,b=!1,y=null,P=null,D=null,F=null,N=null,qt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Lt,bindFramebuffer:kt,drawBuffers:Ot,useProgram:ee,setBlending:L,setMaterial:Rt,setFlipSided:et,setCullFace:_t,setLineWidth:lt,setPolygonOffset:Ut,setScissorTest:xt,activeTexture:R,bindTexture:S,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:j,texImage2D:Mt,texImage3D:Ft,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:jt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:vt,scissor:Bt,viewport:bt,reset:ve}}function dp(i,t,e,n){let s=k1(n);switch(e){case Gp:return i*t;case Xp:return i*t;case qp:return i*t*2;case Au:return i*t/s.components*s.byteLength;case Ru:return i*t/s.components*s.byteLength;case Yp:return i*t*2/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case Wp:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Iu:return i*t*4/s.components*s.byteLength;case Ka:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uh:case fh:return Math.max(i,16)*Math.max(t,8)/4;case hh:case dh:return Math.max(i,8)*Math.max(t,8)/2;case ph:case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ja:case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kp:case Dh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nh:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k1(i){switch(i){case Ai:case zp:return{byteLength:1,components:1};case Ao:case Hp:case Rn:return{byteLength:2,components:1};case Eu:case Tu:return{byteLength:2,components:4};case Rs:case wu:case an:return{byteLength:4,components:1};case Vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function z1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Ro("canvas")}function x(R,S,z){let K=1,j=xt(R);if((j.width>z||j.height>z)&&(K=z/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(K*j.width),wt=Math.floor(K*j.height);u===void 0&&(u=g(Z,wt));let dt=S?g(Z,wt):u;return dt.width=Z,dt.height=wt,dt.getContext("2d").drawImage(R,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+wt+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,S,z,K,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),S===i.RGBA){let wt=j?Uc:Qt.getTransfer(K);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=wt===pe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,S){let z;return R?S===null||S===Rs||S===Tr?z=i.DEPTH24_STENCIL8:S===an?z=i.DEPTH32F_STENCIL8:S===Ao&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Rs||S===Tr?z=i.DEPTH_COMPONENT24:S===an?z=i.DEPTH_COMPONENT32F:S===Ao&&(z=i.DEPTH_COMPONENT16),z}function C(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==Ce?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S)}function T(R){let S=R.target;S.removeEventListener("dispose",T),y(S)}function A(R){let S=n.get(R);if(S.__webglInit===void 0)return;let z=R.source,K=d.get(z);if(K){let j=K[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(R),Object.keys(K).length===0&&d.delete(z)}n.remove(R)}function b(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let z=R.source,K=d.get(z);delete K[S.__cacheKey],o.memory.textures--}function y(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let j=0;j<S.__webglFramebuffer[K].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[K][j]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=R.textures;for(let K=0,j=z.length;K<j;K++){let Z=n.get(z[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(R)}let P=0;function D(){P=0}function F(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function N(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function H(R,S){let z=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,S);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function k(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Q(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function W(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){ot(z,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let rt={[ri]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},ht={[$e]:i.NEAREST,[Su]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Ce]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},yt={[Eg]:i.NEVER,[Pg]:i.ALWAYS,[Tg]:i.LESS,[$p]:i.LEQUAL,[Ag]:i.EQUAL,[Ig]:i.GEQUAL,[Rg]:i.GREATER,[Cg]:i.NOTEQUAL};function Pt(R,S){if(S.type===an&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ce||S.magFilter===xo||S.magFilter===gr||S.magFilter===$n||S.minFilter===Ce||S.minFilter===xo||S.minFilter===gr||S.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,rt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,rt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,rt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ht[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==gr&&S.minFilter!==$n||S.type===an&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qt(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let K=S.source,j=d.get(K);j===void 0&&(j={},d.set(K,j));let Z=N(S);if(Z!==R.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[Z].usedTimes++;let wt=j[R.__cacheKey];wt!==void 0&&(j[R.__cacheKey].usedTimes--,wt.usedTimes===0&&b(S)),R.__cacheKey=Z,R.__webglTexture=j[Z].texture}return z}function Y(R,S,z){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let j=qt(R,S),Z=S.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+z);let wt=n.get(Z);if(Z.version!==wt.__version||j===!0){e.activeTexture(i.TEXTURE0+z);let dt=Qt.getPrimaries(Qt.workingColorSpace),vt=S.colorSpace===ji?null:Qt.getPrimaries(S.colorSpace),jt=S.colorSpace===ji||dt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let it=x(S.image,!1,s.maxTextureSize);it=Ut(S,it);let Mt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),Bt=_(S.internalFormat,Mt,Ft,S.colorSpace,S.isVideoTexture);Pt(K,S);let bt,te=S.mipmaps,Yt=S.isVideoTexture!==!0,ve=wt.__version===void 0||j===!0,U=Z.dataReady,ft=C(S,it);if(S.isDepthTexture)Bt=v(S.format===Ar,S.type),ve&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Bt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Bt,it.width,it.height,0,Mt,Ft,null));else if(S.isDataTexture)if(te.length>0){Yt&&ve&&e.texStorage2D(i.TEXTURE_2D,ft,Bt,te[0].width,te[0].height);for(let q=0,J=te.length;q<J;q++)bt=te[q],Yt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,bt.width,bt.height,Mt,Ft,bt.data):e.texImage2D(i.TEXTURE_2D,q,Bt,bt.width,bt.height,0,Mt,Ft,bt.data);S.generateMipmaps=!1}else Yt?(ve&&e.texStorage2D(i.TEXTURE_2D,ft,Bt,it.width,it.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,Mt,Ft,it.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,it.width,it.height,0,Mt,Ft,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Bt,te[0].width,te[0].height,it.depth);for(let q=0,J=te.length;q<J;q++)if(bt=te[q],S.format!==gn)if(Mt!==null)if(Yt){if(U)if(S.layerUpdates.size>0){let gt=dp(bt.width,bt.height,S.format,S.type);for(let pt of S.layerUpdates){let Gt=bt.data.subarray(pt*gt/bt.data.BYTES_PER_ELEMENT,(pt+1)*gt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,pt,bt.width,bt.height,1,Mt,Gt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,bt.width,bt.height,it.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Bt,bt.width,bt.height,it.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,bt.width,bt.height,it.depth,Mt,Ft,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Bt,bt.width,bt.height,it.depth,0,Mt,Ft,bt.data)}else{Yt&&ve&&e.texStorage2D(i.TEXTURE_2D,ft,Bt,te[0].width,te[0].height);for(let q=0,J=te.length;q<J;q++)bt=te[q],S.format!==gn?Mt!==null?Yt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Bt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,bt.width,bt.height,Mt,Ft,bt.data):e.texImage2D(i.TEXTURE_2D,q,Bt,bt.width,bt.height,0,Mt,Ft,bt.data)}else if(S.isDataArrayTexture)if(Yt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Bt,it.width,it.height,it.depth),U)if(S.layerUpdates.size>0){let q=dp(it.width,it.height,S.format,S.type);for(let J of S.layerUpdates){let gt=it.data.subarray(J*q/it.data.BYTES_PER_ELEMENT,(J+1)*q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,Mt,Ft,gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Mt,Ft,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,it.width,it.height,it.depth,0,Mt,Ft,it.data);else if(S.isData3DTexture)Yt?(ve&&e.texStorage3D(i.TEXTURE_3D,ft,Bt,it.width,it.height,it.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Mt,Ft,it.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,it.width,it.height,it.depth,0,Mt,Ft,it.data);else if(S.isFramebufferTexture){if(ve)if(Yt)e.texStorage2D(i.TEXTURE_2D,ft,Bt,it.width,it.height);else{let q=it.width,J=it.height;for(let gt=0;gt<ft;gt++)e.texImage2D(i.TEXTURE_2D,gt,Bt,q,J,0,Mt,Ft,null),q>>=1,J>>=1}}else if(te.length>0){if(Yt&&ve){let q=xt(te[0]);e.texStorage2D(i.TEXTURE_2D,ft,Bt,q.width,q.height)}for(let q=0,J=te.length;q<J;q++)bt=te[q],Yt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Mt,Ft,bt):e.texImage2D(i.TEXTURE_2D,q,Bt,Mt,Ft,bt);S.generateMipmaps=!1}else if(Yt){if(ve){let q=xt(it);e.texStorage2D(i.TEXTURE_2D,ft,Bt,q.width,q.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ft,it)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Mt,Ft,it);m(S)&&p(K),wt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ot(R,S,z){if(S.image.length!==6)return;let K=qt(R,S),j=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let Z=n.get(j);if(j.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+z);let wt=Qt.getPrimaries(Qt.workingColorSpace),dt=S.colorSpace===ji?null:Qt.getPrimaries(S.colorSpace),vt=S.colorSpace===ji||wt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let jt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let J=0;J<6;J++)!jt&&!it?Mt[J]=x(S.image[J],!0,s.maxCubemapSize):Mt[J]=it?S.image[J].image:S.image[J],Mt[J]=Ut(S,Mt[J]);let Ft=Mt[0],Bt=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),te=_(S.internalFormat,Bt,bt,S.colorSpace),Yt=S.isVideoTexture!==!0,ve=Z.__version===void 0||K===!0,U=j.dataReady,ft=C(S,Ft);Pt(i.TEXTURE_CUBE_MAP,S);let q;if(jt){Yt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,Ft.width,Ft.height);for(let J=0;J<6;J++){q=Mt[J].mipmaps;for(let gt=0;gt<q.length;gt++){let pt=q[gt];S.format!==gn?Bt!==null?Yt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,0,0,pt.width,pt.height,Bt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,te,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,0,0,pt.width,pt.height,Bt,bt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt,te,pt.width,pt.height,0,Bt,bt,pt.data)}}}else{if(q=S.mipmaps,Yt&&ve){q.length>0&&ft++;let J=xt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,J.width,J.height)}for(let J=0;J<6;J++)if(it){Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt[J].width,Mt[J].height,Bt,bt,Mt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,te,Mt[J].width,Mt[J].height,0,Bt,bt,Mt[J].data);for(let gt=0;gt<q.length;gt++){let Gt=q[gt].image[J].image;Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,0,0,Gt.width,Gt.height,Bt,bt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,te,Gt.width,Gt.height,0,Bt,bt,Gt.data)}}else{Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Bt,bt,Mt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,te,Bt,bt,Mt[J]);for(let gt=0;gt<q.length;gt++){let pt=q[gt];Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,0,0,Bt,bt,pt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,gt+1,te,Bt,bt,pt.image[J])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function St(R,S,z,K,j,Z){let wt=r.convert(z.format,z.colorSpace),dt=r.convert(z.type),vt=_(z.internalFormat,wt,dt,z.colorSpace),jt=n.get(S),it=n.get(z);if(it.__renderTarget=S,!jt.__hasExternalTextures){let Mt=Math.max(1,S.width>>Z),Ft=Math.max(1,S.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,vt,Mt,Ft,S.depth,0,wt,dt,null):e.texImage2D(j,Z,vt,Mt,Ft,0,wt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,j,it.__webglTexture,0,et(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,j,it.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(R,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let K=S.depthTexture,j=K&&K.isDepthTexture?K.type:null,Z=v(S.stencilBuffer,j),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=et(S);_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let K=S.textures;for(let j=0;j<K.length;j++){let Z=K[j],wt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),vt=_(Z.internalFormat,wt,dt,Z.colorSpace),jt=et(S);z&&_t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,vt,S.width,S.height):_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,vt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,vt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let j=K.__webglTexture,Z=et(S);if(S.depthTexture.format===yr)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Ar)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function kt(R){let S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Lt(S.__webglFramebuffer,R)}else if(z){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),ct(S.__webglDepthbuffer[K],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ct(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(R,S,z){let K=n.get(R);S!==void 0&&St(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&kt(R)}function ee(R){let S=R.texture,z=n.get(R),K=n.get(S);R.addEventListener("dispose",T);let j=R.textures,Z=R.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[dt]=[];for(let vt=0;vt<S.mipmaps.length;vt++)z.__webglFramebuffer[dt][vt]=i.createFramebuffer()}else z.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)z.__webglFramebuffer[dt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let dt=0,vt=j.length;dt<vt;dt++){let jt=n.get(j[dt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_t(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let dt=0;dt<j.length;dt++){let vt=j[dt];z.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[dt]);let jt=r.convert(vt.format,vt.colorSpace),it=r.convert(vt.type),Mt=_(vt.internalFormat,jt,it,vt.colorSpace,R.isXRRenderTarget===!0),Ft=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,z.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)St(z.__webglFramebuffer[dt][vt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,vt);else St(z.__webglFramebuffer[dt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,vt=j.length;dt<vt;dt++){let jt=j[dt],it=n.get(jt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Pt(i.TEXTURE_2D,jt),St(z.__webglFramebuffer,R,jt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),Pt(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)St(z.__webglFramebuffer[vt],R,S,i.COLOR_ATTACHMENT0,dt,vt);else St(z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,dt,0);m(S)&&p(dt),e.unbindTexture()}R.depthBuffer&&kt(R)}function $(R){let S=R.textures;for(let z=0,K=S.length;z<K;z++){let j=S[z];if(m(j)){let Z=M(R),wt=n.get(j).__webglTexture;e.bindTexture(Z,wt),p(Z),e.unbindTexture()}}}let st=[],L=[];function Rt(R){if(R.samples>0){if(_t(R)===!1){let S=R.textures,z=R.width,K=R.height,j=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),dt=S.length>1;if(dt)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let jt=n.get(S[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,j,i.NEAREST),c===!0&&(st.length=0,L.length=0,st.push(i.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(st.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let jt=n.get(S[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function lt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ut(R,S){let z=R.colorSpace,K=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Fe&&z!==ji&&(Qt.getTransfer(z)===pe?(K!==gn||j!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Ot,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=_t}function H1(i,t){function e(n,s=ji){let r,o=Qt.getTransfer(s);if(n===Ai)return i.UNSIGNED_BYTE;if(n===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zp)return i.BYTE;if(n===Hp)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===wu)return i.INT;if(n===Rs)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Gp)return i.ALPHA;if(n===Wp)return i.RGB;if(n===gn)return i.RGBA;if(n===Xp)return i.LUMINANCE;if(n===qp)return i.LUMINANCE_ALPHA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===Au)return i.RED;if(n===Ru)return i.RED_INTEGER;if(n===Yp)return i.RG;if(n===Cu)return i.RG_INTEGER;if(n===Iu)return i.RGBA_INTEGER;if(n===Ka||n===Za||n===Ja||n===$a)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hh||n===uh||n===dh||n===fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ph||n===mh||n===gh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ph||n===mh)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xh||n===vh||n===_h||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_h)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ah)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ch)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ih)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Ph||n===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kp||n===Dh||n===Nh||n===Uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function q1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,tm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,ws.copy(v),ws.x*=-1,ws.y*=-1,ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(ws)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let v=_.program;n.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(M,C);let E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let _=u();M.__bindingPointIndex=_;let v=i.createBuffer(),C=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],v=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,y=A.length;b<y;b++){let P=A[b];if(f(P,E,b,C)===!0){let D=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],N=0;for(let H=0;H<F.length;H++){let k=F[H],Q=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+N,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,v,C){let E=M.value,T=_+"_"+v;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{let A=C[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return C[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(M){let _=M.uniforms,v=0,C=16;for(let T=0,A=_.length;T<A;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,P=b.length;y<P;y++){let D=b[y],F=Array.isArray(D.value)?D.value:[D.value];for(let N=0,H=F.length;N<H;N++){let k=F[N],Q=x(k),W=v%C,rt=W%Q.boundary,ht=W+rt;v+=rt,ht!==0&&C-ht<Q.storage&&(v+=C-ht),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Q.storage}}}let E=v%C;return E>0&&(v+=C-E),M.__size=v,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}function Oa(i,t,e,n,s,r){pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(co.x=r*pr.x-s*pr.y,co.y=s*pr.x+r*pr.y):co.copy(pr),i.copy(t),i.x+=co.x,i.y+=co.y,i.applyMatrix4(om)}function Ha(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),pc.fromBufferAttribute(o,r),e.distanceSqToSegment(fc,pc,Kl,wp)>n)return;Kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kl);if(!(c<t.near||c>t.far))return{distance:c,point:wp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Rp(i,t,e,n,s,r,o){let a=Qh.distanceSqToPoint(i);if(a<e){let c=new I;Qh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Du(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Cp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function $1(i,t){let e=1-i;return e*e*t}function j1(i,t){return 2*(1-i)*i*t}function Q1(i,t){return i*i*t}function Mo(i,t,e,n){return $1(i,t)+j1(i,e)+Q1(i,n)}function tM(i,t){let e=1-i;return e*e*e*t}function eM(i,t){let e=1-i;return 3*e*e*i*t}function nM(i,t){return 3*(1-i)*i*i*t}function iM(i,t){return i*i*i*t}function bo(i,t,e,n,s){return tM(i,t)+eM(i,e)+nM(i,n)+iM(i,s)}function am(i,t,e,n,s){let r,o;if(s===yM(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ip(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ip(r,i[r],i[r+1],o);return o&&Oc(o,o.next)&&(Bo(o),o=o.next),o}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Oc(e,e.next)||Te(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&pM(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?oM(i,n,s,r):rM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=aM(Ns(i),t,e),Fo(i,t,e,n,s,r,2)):o===2&&cM(i,t,e,n,s,r):Fo(Ns(i),t,e,n,s,r,1);break}}}function rM(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&vr(s,a,r,c,o,l,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function oM(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=cu(f,g,t,e,n),M=cu(x,m,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&vr(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vr(a,h,c,u,l,d,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&vr(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vr(a,h,c,u,l,d,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function aM(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Oc(s,r)&&cm(s,n,n.next,r)&&Oo(s,r)&&Oo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Bo(n),Bo(n.next),n=i=r),n=n.next}while(n!==i);return Ns(n)}function cM(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xM(o,a)){let c=lm(o,a);o=Ns(o,o.next),c=Ns(c,c.next),Fo(o,t,e,n,s,r,0),Fo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function lM(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=am(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(gM(l));for(s.sort(hM),r=0;r<s.length;r++)e=uM(s[r],e);return e}function hM(i,t){return i.x-t.x}function uM(i,t){let e=dM(i,t);if(!e)return t;let n=lm(e,i);return Ns(n,n.next),Ns(e,e.next)}function dM(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&vr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Oo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&fM(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function fM(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function pM(i,t,e,n){let s=i;do s.z===0&&(s.z=cu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mM(s)}function mM(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function cu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vM(i,t)&&(Oo(i,t)&&Oo(t,i)&&_M(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Oc(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Oc(i,t){return i.x===t.x&&i.y===t.y}function cm(i,t,e,n){let s=qa(Te(i,t,e)),r=qa(Te(i,t,n)),o=qa(Te(e,n,i)),a=qa(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&Xa(i,e,t)||r===0&&Xa(i,n,t)||o===0&&Xa(e,i,n)||a===0&&Xa(e,t,n))}function Xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qa(i){return i>0?1:i<0?-1:0}function vM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function _M(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lm(i,t){let e=new lu(i.i,i.x,i.y),n=new lu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ip(i,t,e,n){let s=new lu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yM(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Pp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function bM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Ya(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function SM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wM(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Dp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function hm(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}function EM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return Li;case"color":return Tc;case"quaternion":return Pi;case"bool":case"boolean":return cs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function TM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=EM(i.type);if(i.times===void 0){let e=[],n=[];hm(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var q0,ff,Y0,Op,Mu,bi,si,Je,Me,es,_r,wo,pf,mf,K0,Ts,Z0,J0,$0,j0,Q0,tg,eg,ng,th,eh,ig,sg,rg,og,ag,cg,lg,hg,ug,nh,ih,sh,Sr,rh,oh,ah,ch,Bp,dg,fg,ns,pg,mg,gg,bu,xg,vg,_g,gf,yg,kp,wr,Er,Eo,lh,Dc,ri,Jn,To,$e,Su,gr,Ce,xo,$n,Ai,zp,Hp,Ao,wu,Rs,an,Rn,Eu,Tu,Tr,Vp,Gp,Wp,gn,Xp,qp,yr,Ar,Au,Ru,Yp,Cu,Iu,Ka,Za,Ja,$a,hh,uh,dh,fh,ph,mh,gh,xh,vh,_h,yh,Mh,bh,Sh,wh,Eh,Th,Ah,Rh,Ch,Ih,ja,Ph,Lh,Kp,Dh,Nh,Uh,Rr,Cr,vl,xf,vf,_f,Mg,Zp,Nc,Ho,bg,Sg,Jp,wg,ji,xe,Fe,Uc,pe,$s,yf,Eg,Tg,Ag,$p,Rg,Cg,Ig,Pg,Fh,Ni,Mf,Ei,Qa,is,Ke,bf,vo,Ir,Vr,tt,Xt,_l,Sf,Qt,wf,Ef,Tf,Af,Rf,js,Oh,jg,tc,Qg,We,Zt,Bh,Ri,ec,kh,je,I,Ml,Cf,On,gi,qn,ma,Qs,tr,er,qi,Yi,_s,io,ga,xa,ys,tx,so,Sl,Tn,xi,wl,va,Ki,El,_a,Tl,Pr,Nt,nr,Yn,ex,nx,Zi,ya,wn,If,Pf,Bn,nc,ix,Lf,ir,vi,Ma,ro,sx,rx,Df,Nf,Uf,Ff,ox,sr,Al,Ee,Kn,_i,Rl,yi,rr,or,Of,Cl,Il,Pl,Ll,Dl,Nl,Qi,Qp,Ji,ba,It,Ze,ax,xn,cn,wi,Us,Ne,Sa,ce,ic,sc,Vt,ux,Un,Fl,ar,En,oo,Ge,le,Bf,Ms,wa,kf,Ea,Ta,Aa,Ol,Ra,zf,Ca,Ht,Cs,px,mx,gx,Pe,rc,$i,Hf,Vf,Ie,cr,lr,zh,oc,Hh,Bl,xx,vx,Si,bs,Pa,Co,ss,yx,Mx,bx,Sx,wx,Ex,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,kx,zx,Hx,Vx,Gx,Wx,Xx,qx,Yx,Kx,Zx,Jx,$x,jx,Qx,tv,ev,nv,iv,sv,rv,ov,av,cv,lv,hv,uv,dv,fv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,wv,Ev,Tv,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,Kv,Zv,Jv,$v,jv,Qv,t_,e_,n_,i_,s_,r_,o_,a_,c_,l_,h_,u_,d_,f_,p_,m_,g_,x_,v_,__,y_,M_,b_,S_,w_,E_,T_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,V_,G_,W_,X_,q_,Y_,K_,Z_,J_,$_,j_,Kt,ut,ii,La,Ss,Q_,Dr,xr,Gf,As,kl,Wf,zl,Hl,Vl,Gl,Es,hr,Xf,Nr,ac,nm,Zf,im,sm,rm,Jf,$f,jf,Qf,tp,Vh,Gh,Wh,Wl,br,n1,i1,ip,Na,d1,f1,m1,S1,qh,Yh,I1,Kh,Zh,N1,U1,O1,Jh,se,V1,yo,G1,W1,$h,jh,ws,X1,cc,lc,Io,Ur,rn,Is,rs,ur,ao,dr,fr,pr,co,om,Ua,lo,Fa,fp,Xl,pp,Ps,mp,gp,xp,K1,vp,Ba,ql,_p,Yl,hc,Po,Ls,yp,Z1,uc,Ds,mr,Mp,ka,bp,J1,ho,uo,dc,Lo,fc,pc,Sp,fo,za,Kl,wp,Fr,Ep,Tp,mc,gc,Do,Ap,Qh,Va,Ga,Or,oi,kn,No,tu,Wa,Zl,Jl,$l,eu,xc,nu,vc,iu,_c,su,yc,ru,ou,Mc,bc,Sc,os,Br,au,Uo,sM,So,wc,MM,Ec,kr,Ci,ko,be,An,as,hu,uu,du,zn,cs,Tc,Ii,fu,Pi,ls,Li,Ac,ts,pu,AM,ai,Mi,mu,zr,gu,Rc,ci,Hr,Cc,jl,Np,Up,zo,xu,Ic,Fp,po,Ql,vu,Pc,_u,Di,hs,Lc,Nu,RM,Uu,CM,IM,PM,LM,DM,NM,UM,yu,ye,Wb,li=sn(()=>{q0=0,ff=1,Y0=2,Op=1,Mu=2,bi=3,si=0,Je=1,Me=2,es=0,_r=1,wo=2,pf=3,mf=4,K0=5,Ts=100,Z0=101,J0=102,$0=103,j0=104,Q0=200,tg=201,eg=202,ng=203,th=204,eh=205,ig=206,sg=207,rg=208,og=209,ag=210,cg=211,lg=212,hg=213,ug=214,nh=0,ih=1,sh=2,Sr=3,rh=4,oh=5,ah=6,ch=7,Bp=0,dg=1,fg=2,ns=0,pg=1,mg=2,gg=3,bu=4,xg=5,vg=6,_g=7,gf="attached",yg="detached",kp=300,wr=301,Er=302,Eo=303,lh=304,Dc=306,ri=1e3,Jn=1001,To=1002,$e=1003,Su=1004,gr=1005,Ce=1006,xo=1007,$n=1008,Ai=1009,zp=1010,Hp=1011,Ao=1012,wu=1013,Rs=1014,an=1015,Rn=1016,Eu=1017,Tu=1018,Tr=1020,Vp=35902,Gp=1021,Wp=1022,gn=1023,Xp=1024,qp=1025,yr=1026,Ar=1027,Au=1028,Ru=1029,Yp=1030,Cu=1031,Iu=1033,Ka=33776,Za=33777,Ja=33778,$a=33779,hh=35840,uh=35841,dh=35842,fh=35843,ph=36196,mh=37492,gh=37496,xh=37808,vh=37809,_h=37810,yh=37811,Mh=37812,bh=37813,Sh=37814,wh=37815,Eh=37816,Th=37817,Ah=37818,Rh=37819,Ch=37820,Ih=37821,ja=36492,Ph=36494,Lh=36495,Kp=36283,Dh=36284,Nh=36285,Uh=36286,Rr=2300,Cr=2301,vl=2302,xf=2400,vf=2401,_f=2402,Mg=2500,Zp=0,Nc=1,Ho=2,bg=3200,Sg=3201,Jp=0,wg=1,ji="",xe="srgb",Fe="srgb-linear",Uc="linear",pe="srgb",$s=7680,yf=519,Eg=512,Tg=513,Ag=514,$p=515,Rg=516,Cg=517,Ig=518,Pg=519,Fh=35044,Ni=35048,Mf="300 es",Ei=2e3,Qa=2001,is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,vo=Math.PI/180,Ir=180/Math.PI;Vr={DEG2RAD:vo,RAD2DEG:Ir,generateUUID:Fn,clamp:Ue,euclideanModulo:Pu,mapLinear:Lg,inverseLerp:Dg,lerp:_o,damp:Ng,pingpong:Ug,smoothstep:Fg,smootherstep:Og,randInt:Bg,randFloat:kg,randFloatSpread:zg,seededRandom:Hg,degToRad:Vg,radToDeg:Gg,isPowerOfTwo:Wg,ceilPowerOfTwo:Xg,floorPowerOfTwo:qg,setQuaternionFromProperEuler:Yg,normalize:de,denormalize:Zn},tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],_=s[4],v=s[7],C=s[2],E=s[5],T=s[8];return r[0]=o*x+a*M+c*C,r[3]=o*m+a*_+c*E,r[6]=o*p+a*v+c*T,r[1]=l*x+h*M+u*C,r[4]=l*m+h*_+u*E,r[7]=l*p+h*v+u*T,r[2]=d*x+f*M+g*C,r[5]=d*m+f*_+g*E,r[8]=d*p+f*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_l=new Xt;Sf={};Qt={enabled:!0,workingColorSpace:Fe,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ji?Uc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};wf=[.64,.33,.3,.6,.15,.06],Ef=[.2126,.7152,.0722],Tf=[.3127,.329],Af=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Fe]:{primaries:wf,whitePoint:Tf,transfer:Uc,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:Ef,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:wf,whitePoint:Tf,transfer:pe,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:Ef,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});Oh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{js===void 0&&(js=Ro("canvas")),js.width=t.width,js.height=t.height;let n=js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jg=0,tc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Qg=0,We=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Ce,o=$n,a=gn,c=Ai,l=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Fn(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=kp;We.DEFAULT_ANISOTROPY=1;Zt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(f+1)/2,C=(p+1)/2,E=(h+d)/4,T=(u+x)/4,A=(g+m)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bh=class extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new tc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends Bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ec=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},kh=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,p*M);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let v=a*M;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ml.copy(this).projectOnVector(t),this.sub(Ml)}reflect(t){return this.sub(Ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new I,Cf=new je,On=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),ga.subVectors(this.max,io),Qs.subVectors(t.a,io),tr.subVectors(t.b,io),er.subVectors(t.c,io),qi.subVectors(tr,Qs),Yi.subVectors(er,tr),_s.subVectors(Qs,er);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-_s.z,_s.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,_s.z,0,-_s.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-_s.y,_s.x,0];return!bl(e,Qs,tr,er,ga)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,Qs,tr,er,ga))?!1:(xa.crossVectors(qi,Yi),e=[xa.x,xa.y,xa.z],bl(e,Qs,tr,er,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gi=[new I,new I,new I,new I,new I,new I,new I,new I],qn=new I,ma=new On,Qs=new I,tr=new I,er=new I,qi=new I,Yi=new I,_s=new I,io=new I,ga=new I,xa=new I,ys=new I;tx=new On,so=new I,Sl=new I,Tn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(Sl)),this.expandByPoint(so.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new I,wl=new I,va=new I,Ki=new I,El=new I,_a=new I,Tl=new I,Pr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wl.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(wl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=Ki.dot(this.direction),c=-Ki.dot(va),l=Ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wl).addScaledVector(va,d),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){El.subVectors(e,t),_a.subVectors(n,t),Tl.crossVectors(El,_a);let o=this.direction.dot(Tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let c=a*this.direction.dot(_a.crossVectors(Ki,_a));if(c<0)return null;let l=a*this.direction.dot(El.cross(Ki));if(l<0||c+l>o)return null;let h=-a*Ki.dot(Tl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ex,t,nx)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Zi.crossVectors(n,wn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Zi.crossVectors(n,wn)),Zi.normalize(),ya.crossVectors(wn,Zi),s[0]=Zi.x,s[4]=ya.x,s[8]=wn.x,s[1]=Zi.y,s[5]=ya.y,s[9]=wn.y,s[2]=Zi.z,s[6]=ya.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],_=n[7],v=n[11],C=n[15],E=s[0],T=s[4],A=s[8],b=s[12],y=s[1],P=s[5],D=s[9],F=s[13],N=s[2],H=s[6],k=s[10],Q=s[14],W=s[3],rt=s[7],ht=s[11],yt=s[15];return r[0]=o*E+a*y+c*N+l*W,r[4]=o*T+a*P+c*H+l*rt,r[8]=o*A+a*D+c*k+l*ht,r[12]=o*b+a*F+c*Q+l*yt,r[1]=h*E+u*y+d*N+f*W,r[5]=h*T+u*P+d*H+f*rt,r[9]=h*A+u*D+d*k+f*ht,r[13]=h*b+u*F+d*Q+f*yt,r[2]=g*E+x*y+m*N+p*W,r[6]=g*T+x*P+m*H+p*rt,r[10]=g*A+x*D+m*k+p*ht,r[14]=g*b+x*F+m*Q+p*yt,r[3]=M*E+_*y+v*N+C*W,r[7]=M*T+_*P+v*H+C*rt,r[11]=M*A+_*D+v*k+C*ht,r[15]=M*b+_*F+v*Q+C*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,_=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,E=e*M+n*_+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=M*T,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*T,t[4]=_*T,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*T,t[8]=v*T,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*T,t[12]=C*T,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,_=c*h,v=c*u,C=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*C,s[1]=(f+v)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+_)*T,s[9]=(m-M)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let l=1/r,h=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ei){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Ei)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,g,x;if(a===Ei)g=(o+r)*u,x=-2*u;else if(a===Qa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new I,Yn=new Nt,ex=new I(0,0,0),nx=new I(1,1,1),Zi=new I,ya=new I,wn=new I,If=new Nt,Pf=new je,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return If.makeRotationFromQuaternion(t),this.setFromRotationMatrix(If,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";nc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ix=0,Lf=new I,ir=new je,vi=new Nt,Ma=new I,ro=new I,sx=new I,rx=new je,Df=new I(1,0,0),Nf=new I(0,1,0),Uf=new I(0,0,1),Ff={type:"added"},ox={type:"removed"},sr={type:"childadded",child:null},Al={type:"childremoved",child:null},Ee=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Bn,n=new je,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Xt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Uf,t)}translateOnAxis(t,e){return Lf.copy(t).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ro,Ma,this.up):vi.lookAt(Ma,ro,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(vi),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ff),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ox),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ff),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,sx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new I(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Kn=new I,_i=new I,Rl=new I,yi=new I,rr=new I,or=new I,Of=new I,Cl=new I,Il=new I,Pl=new I,Ll=new Zt,Dl=new Zt,Nl=new Zt,Qi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),_i.subVectors(n,e),Rl.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(_i),c=Kn.dot(Rl),l=_i.dot(_i),h=_i.dot(Rl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),_i.subVectors(t,e),Kn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),Cl.subVectors(t,n);let c=rr.dot(Cl),l=or.dot(Cl);if(c<=0&&l<=0)return e.copy(n);Il.subVectors(t,s);let h=rr.dot(Il),u=or.dot(Il);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(rr,o);Pl.subVectors(t,r);let f=rr.dot(Pl),g=or.dot(Pl);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(or,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Of.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Of,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ba={h:0,s:0,l:0};It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Pu(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Qt.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Ue(Ze.r*255,0,255))*65536+Math.round(Ue(Ze.g*255,0,255))*256+Math.round(Ue(Ze.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=xe){Qt.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(ba);let n=_o(Ji.h,ba.h,e),s=_o(Ji.s,ba.s,e),r=_o(Ji.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new It;It.NAMES=Qp;ax=0,xn=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Fn(),this.name="",this.blending=_r,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==th&&(n.blendSrc=this.blendSrc),this.blendDst!==eh&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cn=class extends xn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wi=cx();Us={toHalfFloat:lx,fromHalfFloat:hx},Ne=new I,Sa=new tt,ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fh,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fh&&(t.usage=this.usage),t}},ic=class extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}},sc=class extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Vt=class extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},ux=0,Un=new Nt,Fl=new Ee,ar=new I,En=new On,oo=new On,Ge=new I,le=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jp(t)?sc:ic)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Fl.lookAt(t),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(En.min,oo.min),En.expandByPoint(Ge),Ge.addVectors(En.max,oo.max),En.expandByPoint(Ge)):(En.expandByPoint(oo.min),En.expandByPoint(oo.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(t,l),Ge.add(ar)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new I,c[A]=new I;let l=new I,h=new I,u=new I,d=new tt,f=new tt,g=new tt,x=new I,m=new I;function p(A,b,y){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[b].add(x),a[y].add(x),c[A].add(m),c[b].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,b=M.length;A<b;++A){let y=M[A],P=y.start,D=y.count;for(let F=P,N=P+D;F<N;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new I,v=new I,C=new I,E=new I;function T(A){C.fromBufferAttribute(s,A),E.copy(C);let b=a[A];_.copy(b),_.sub(C.multiplyScalar(C.dot(b))).normalize(),v.crossVectors(E,b);let P=v.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,b=M.length;A<b;++A){let y=M[A],P=y.start,D=y.count;for(let F=P,N=P+D;F<N;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bf=new Nt,Ms=new Pr,wa=new Tn,kf=new I,Ea=new I,Ta=new I,Aa=new I,Ol=new I,Ra=new I,zf=new I,Ca=new I,Ht=class extends Ee{constructor(t=new le,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ol.fromBufferAttribute(u,t),o?Ra.addScaledVector(Ol,h):Ra.addScaledVector(Ol.sub(e),h))}e.add(Ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(wa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(wa,kf)===null||Ms.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(Bf.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,C=_;v<C;v+=3){let E=a.getX(v),T=a.getX(v+1),A=a.getX(v+2);s=Ia(this,p,t,n,l,h,u,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Ia(this,o,t,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,C=_;v<C;v+=3){let E=v,T=v+1,A=v+2;s=Ia(this,p,t,n,l,h,u,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,v=m+2;s=Ia(this,o,t,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Cs=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,m,p,M,_,v,C,E,T,A,b){let y=v/T,P=C/A,D=v/2,F=C/2,N=E/2,H=T+1,k=A+1,Q=0,W=0,rt=new I;for(let ht=0;ht<k;ht++){let yt=ht*P-F;for(let Pt=0;Pt<H;Pt++){let qt=Pt*y-D;rt[x]=qt*M,rt[m]=yt*_,rt[p]=N,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Pt/T),u.push(1-ht/A),Q+=1}}for(let ht=0;ht<A;ht++)for(let yt=0;yt<T;yt++){let Pt=d+yt+H*ht,qt=d+yt+H*(ht+1),Y=d+(yt+1)+H*(ht+1),ot=d+(yt+1)+H*ht;c.push(Pt,qt,ot),c.push(qt,Y,ot),W+=6}a.addGroup(f,W,b),f+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};px={clone:Lr,merge:on},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends xn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=fx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rc=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new I,Hf=new tt,Vf=new tt,Ie=class extends rc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Vf),e.subVectors(Vf,Hf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cr=-90,lr=1,zh=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(cr,lr,t,e);s.layers=this.layers,this.add(s);let r=new Ie(cr,lr,t,e);r.layers=this.layers,this.add(r);let o=new Ie(cr,lr,t,e);o.layers=this.layers,this.add(o);let a=new Ie(cr,lr,t,e);a.layers=this.layers,this.add(a);let c=new Ie(cr,lr,t,e);c.layers=this.layers,this.add(c);let l=new Ie(cr,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oc=class extends We{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:wr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hh=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ce}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cs(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:es});r.uniforms.tEquirect.value=e;let o=new Ht(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=Ce),new zh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Bl=new I,xx=new I,vx=new Xt,Si=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bl.subVectors(n,e).cross(xx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vx.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new Tn,Pa=new I,Co=class{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+o,d+h,m+g,v+M).normalize(),n[3].setComponents(c-o,d-h,m-g,v-M).normalize(),n[4].setComponents(c-a,d-u,m-x,v-_).normalize(),e===Ei)n[5].setComponents(c+a,d+u,m+x,v+_).normalize();else if(e===Qa)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pa.x=s.normal.x>0?t.max.x:t.min.x,Pa.y=s.normal.y>0?t.max.y:t.min.y,Pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ss=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let _=0;_<l;_++){let v=_*u-r;g.push(v,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,v=M+l*(p+1),C=M+1+l*(p+1),E=M+1+l*p;f.push(_,v,E),f.push(v,C,E)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Nx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,vv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_v=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,s_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,r_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,__=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,T_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,A_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,R_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,W_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,K_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,j_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:yx,alphahash_pars_fragment:Mx,alphamap_fragment:bx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Ex,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Ix,beginnormal_vertex:Px,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Bx,color_fragment:kx,color_pars_fragment:zx,color_pars_vertex:Hx,color_vertex:Vx,common:Gx,cube_uv_reflection_fragment:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:Kx,emissivemap_pars_fragment:Zx,colorspace_fragment:Jx,colorspace_pars_fragment:$x,envmap_fragment:jx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:tv,envmap_pars_vertex:ev,envmap_physical_pars_fragment:dv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:sv,fog_fragment:rv,fog_pars_fragment:ov,gradientmap_pars_fragment:av,lightmap_pars_fragment:cv,lights_lambert_fragment:lv,lights_lambert_pars_fragment:hv,lights_pars_begin:uv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:xv,lights_physical_pars_fragment:vv,lights_fragment_begin:_v,lights_fragment_maps:yv,lights_fragment_end:Mv,logdepthbuf_fragment:bv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Ev,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Rv,map_particle_pars_fragment:Cv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Lv,morphcolor_vertex:Dv,morphnormal_vertex:Nv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Fv,normal_fragment_begin:Ov,normal_fragment_maps:Bv,normal_pars_fragment:kv,normal_pars_vertex:zv,normal_vertex:Hv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:qv,opaque_fragment:Yv,packing:Kv,premultiplied_alpha_fragment:Zv,project_vertex:Jv,dithering_fragment:$v,dithering_pars_fragment:jv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:s_,skinbase_vertex:r_,skinning_pars_vertex:o_,skinning_vertex:a_,skinnormal_vertex:c_,specularmap_fragment:l_,specularmap_pars_fragment:h_,tonemapping_fragment:u_,tonemapping_pars_fragment:d_,transmission_fragment:f_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:x_,worldpos_vertex:v_,background_vert:__,background_frag:y_,backgroundCube_vert:M_,backgroundCube_frag:b_,cube_vert:S_,cube_frag:w_,depth_vert:E_,depth_frag:T_,distanceRGBA_vert:A_,distanceRGBA_frag:R_,equirect_vert:C_,equirect_frag:I_,linedashed_vert:P_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:N_,meshlambert_vert:U_,meshlambert_frag:F_,meshmatcap_vert:O_,meshmatcap_frag:B_,meshnormal_vert:k_,meshnormal_frag:z_,meshphong_vert:H_,meshphong_frag:V_,meshphysical_vert:G_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:q_,points_vert:Y_,points_frag:K_,shadow_vert:Z_,shadow_frag:J_,sprite_vert:$_,sprite_frag:j_},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ii={basic:{uniforms:on([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:on([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:on([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:on([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:on([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:on([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:on([ut.points,ut.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:on([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:on([ut.common,ut.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:on([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:on([ut.sprite,ut.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:on([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:on([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ii.physical={uniforms:on([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};La={r:0,b:0,g:0},Ss=new Bn,Q_=new Nt;Dr=class extends rc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xr=4,Gf=[.125,.215,.35,.446,.526,.582],As=20,kl=new Dr,Wf=new It,zl=null,Hl=0,Vl=0,Gl=!1,Es=(1+Math.sqrt(5))/2,hr=1/Es,Xf=[new I(-Es,hr,0),new I(Es,hr,0),new I(-hr,0,Es),new I(hr,0,Es),new I(0,Es,-hr),new I(0,Es,hr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Hl,Vl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ce,minFilter:Ce,generateMipmaps:!1,type:Rn,format:gn,colorSpace:Fe,depthBuffer:!1},s=qf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oy(r)),this._blurMaterial=ay(r,t,e)}return s}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,n,s){let a=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Wf),h.toneMapping=ns,h.autoClear=!1;let f=new cn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Ht(new Cs,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Wf),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Da(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Da(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,kl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xf[(s-r-1)%Xf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*As-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let p=[],M=0;for(let T=0;T<As;++T){let A=T/x,b=Math.exp(-A*A/2);p.push(b),T===0?M+=b:T<m&&(M+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-xr?s-_+xr:0),E=4*(this._cubeSize-v);Da(e,C,E,3*v,2*v),c.setRenderTarget(e),c.render(u,kl)}};ac=class extends We{constructor(t,e,n,s,r,o,a,c,l,h=yr){if(h!==yr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===yr&&(n=Rs),n===void 0&&h===Ar&&(n=Tr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nm=new We,Zf=new ac(1,1),im=new ec,sm=new kh,rm=new oc,Jf=[],$f=[],jf=new Float32Array(16),Qf=new Float32Array(9),tp=new Float32Array(4);Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ny(e.type)}},Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);e1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};n1=37297,i1=0;ip=new Xt;Na=new I;d1=/^[ \t]*#include +<([\w\d./]+)>/gm;f1=new Map;m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;S1=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yh(t),e.set(t,n)),n}},Yh=class{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}};I1=0;Kh=class extends xn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zh=class extends xn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;O1={[nh]:ih,[sh]:ah,[rh]:ch,[Sr]:oh,[ih]:nh,[ah]:sh,[ch]:rh,[oh]:Sr};Jh=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},se=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:G1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=new $h,m=e.getContextAttributes(),p=null,M=null,_=[],v=[],C=new tt,E=null,T=new Ie;T.viewport=new Zt;let A=new Ie;A.viewport=new Zt;let b=[T,A],y=new Jh,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=_[Y];return ot===void 0&&(ot=new yo,_[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=_[Y];return ot===void 0&&(ot=new yo,_[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=_[Y];return ot===void 0&&(ot=new yo,_[Y]=ot),ot.getHandSpace()};function F(Y){let ot=v.indexOf(Y.inputSource);if(ot===-1)return;let St=_[ot];St!==void 0&&(St.update(Y.inputSource,Y.frame,l||o),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<_.length;Y++){let ot=v[Y];ot!==null&&(v[Y]=null,_[Y].disconnect(ot))}P=null,D=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ri(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,St=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Ar:yr,St=m.stencil?Tr:Rs);let Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ri(d.textureWidth,d.textureHeight,{format:gn,type:Ai,depthTexture:new ac(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Y){for(let ot=0;ot<Y.removed.length;ot++){let St=Y.removed[ot],ct=v.indexOf(St);ct>=0&&(v[ct]=null,_[ct].disconnect(St))}for(let ot=0;ot<Y.added.length;ot++){let St=Y.added[ot],ct=v.indexOf(St);if(ct===-1){for(let kt=0;kt<_.length;kt++)if(kt>=v.length){v.push(St),ct=kt;break}else if(v[kt]===null){v[kt]=St,ct=kt;break}if(ct===-1)break}let Lt=_[ct];Lt&&Lt.connect(St)}}let k=new I,Q=new I;function W(Y,ot,St){k.setFromMatrixPosition(ot.matrixWorld),Q.setFromMatrixPosition(St.matrixWorld);let ct=k.distanceTo(Q),Lt=ot.projectionMatrix.elements,kt=St.projectionMatrix.elements,Ot=Lt[14]/(Lt[10]-1),ee=Lt[14]/(Lt[10]+1),$=(Lt[9]+1)/Lt[5],st=(Lt[9]-1)/Lt[5],L=(Lt[8]-1)/Lt[0],Rt=(kt[8]+1)/kt[0],et=Ot*L,_t=Ot*Rt,lt=ct/(-L+Rt),Ut=lt*-L;if(ot.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ut),Y.translateZ(lt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Lt[10]===-1)Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let xt=Ot+lt,R=ee+lt,S=et-Ut,z=_t+(ct-Ut),K=$*ee/R*xt,j=st*ee/R*xt;Y.projectionMatrix.makePerspective(S,z,K,j,xt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function rt(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ot=Y.near,St=Y.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(St=x.depthFar)),y.near=A.near=T.near=ot,y.far=A.far=T.far=St,(P!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,D=y.far),T.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,y.layers.mask=T.layers.mask|A.layers.mask;let ct=Y.parent,Lt=y.cameras;rt(y,ct);for(let kt=0;kt<Lt.length;kt++)rt(Lt[kt],ct);Lt.length===2?W(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),ht(Y,y,ct)};function ht(Y,ot,St){St===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ir*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let yt=null;function Pt(Y,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ct=!1;St.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let kt=0;kt<St.length;kt++){let Ot=St[kt],ee=null;if(f!==null)ee=f.getViewport(Ot);else{let st=u.getViewSubImage(d,Ot);ee=st.viewport,kt===0&&(t.setRenderTargetTextures(M,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(M))}let $=b[kt];$===void 0&&($=new Ie,$.layers.enable(kt),$.viewport=new Zt,b[kt]=$),$.matrix.fromArray(Ot.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Ot.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ee.x,ee.y,ee.width,ee.height),kt===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push($)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let kt=u.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let St=0;St<_.length;St++){let ct=v[St],Lt=_[St];ct!==null&&Lt!==void 0&&Lt.update(ct,ot,l||o)}yt&&yt(Y,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let qt=new em;qt.setAnimationLoop(Pt),this.setAnimationLoop=function(Y){yt=Y},this.dispose=function(){}}},ws=new Bn,X1=new Nt;cc=class{constructor(t={}){let{canvas:e=Kg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=ns,this.toneMappingExposure=1;let v=this,C=!1,E=0,T=0,A=null,b=-1,y=null,P=new Zt,D=new Zt,F=null,N=new It(0),H=0,k=e.width,Q=e.height,W=1,rt=null,ht=null,yt=new Zt(0,0,k,Q),Pt=new Zt(0,0,k,Q),qt=!1,Y=new Co,ot=!1,St=!1,ct=new Nt,Lt=new Nt,kt=new I,Ot=new Zt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function st(){return A===null?W:1}let L=n;function Rt(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),L===null){let O="webgl2";if(L=Rt(O,w),L===null)throw Rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let et,_t,lt,Ut,xt,R,S,z,K,j,Z,wt,dt,vt,jt,it,Mt,Ft,Bt,bt,te,Yt,ve,U;function ft(){et=new ly(L),et.init(),Yt=new H1(L,et),_t=new iy(L,et,t,Yt),lt=new B1(L,et),_t.reverseDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),Ut=new dy(L),xt=new E1,R=new z1(L,et,lt,xt,_t,Yt,Ut),S=new ry(v),z=new cy(v),K=new _x(L),ve=new ey(L,K),j=new hy(L,K,Ut,ve),Z=new py(L,j,K,Ut),Bt=new fy(L,_t,R),it=new sy(xt),wt=new w1(v,S,z,et,_t,ve,it),dt=new q1(v,xt),vt=new A1,jt=new D1(et),Ft=new ty(v,S,z,lt,Z,f,c),Mt=new F1(v,Z,_t),U=new Y1(L,Ut,_t,lt),bt=new ny(L,et,Ut),te=new uy(L,et,Ut),Ut.programs=wt.programs,v.capabilities=_t,v.extensions=et,v.properties=xt,v.renderLists=vt,v.shadowMap=Mt,v.state=lt,v.info=Ut}ft();let q=new jh(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(k,Q,!1))},this.getSize=function(w){return w.set(k,Q)},this.setSize=function(w,O,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,Q=O,e.width=Math.floor(w*W),e.height=Math.floor(O*W),V===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(k*W,Q*W).floor()},this.setDrawingBufferSize=function(w,O,V){k=w,Q=O,W=V,e.width=Math.floor(w*V),e.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,O,V,G){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,O,V,G),lt.viewport(P.copy(yt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,O,V,G){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,O,V,G),lt.scissor(D.copy(Pt).multiplyScalar(W).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(w){lt.setScissorTest(qt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(w=!0,O=!0,V=!0){let G=0;if(w){let B=!1;if(A!==null){let at=A.texture.format;B=at===Iu||at===Cu||at===Ru}if(B){let at=A.texture.type,mt=at===Ai||at===Rs||at===Ao||at===Tr||at===Eu||at===Tu,Et=Ft.getClearColor(),Tt=Ft.getClearAlpha(),zt=Et.r,Wt=Et.g,At=Et.b;mt?(g[0]=zt,g[1]=Wt,g[2]=At,g[3]=Tt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=zt,x[1]=Wt,x[2]=At,x[3]=Tt,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}O&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),vt.dispose(),jt.dispose(),xt.dispose(),S.dispose(),z.dispose(),Z.dispose(),ve.dispose(),U.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",rf),q.removeEventListener("sessionend",of),vs.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=Ut.autoReset,O=Mt.enabled,V=Mt.autoUpdate,G=Mt.needsUpdate,B=Mt.type;ft(),Ut.autoReset=w,Mt.enabled=O,Mt.autoUpdate=V,Mt.needsUpdate=G,Mt.type=B}function pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gt(w){let O=w.target;O.removeEventListener("dispose",Gt),Re(O)}function Re(w){Ye(w),xt.remove(w)}function Ye(w){let O=xt.get(w).programs;O!==void 0&&(O.forEach(function(V){wt.releaseProgram(V)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,G,B,at){O===null&&(O=ee);let mt=B.isMesh&&B.matrixWorld.determinant()<0,Et=V0(w,O,V,G,B);lt.setMaterial(G,mt);let Tt=V.index,zt=1;if(G.wireframe===!0){if(Tt=j.getWireframeAttribute(V),Tt===void 0)return;zt=2}let Wt=V.drawRange,At=V.attributes.position,ie=Wt.start*zt,_e=(Wt.start+Wt.count)*zt;at!==null&&(ie=Math.max(ie,at.start*zt),_e=Math.min(_e,(at.start+at.count)*zt)),Tt!==null?(ie=Math.max(ie,0),_e=Math.min(_e,Tt.count)):At!=null&&(ie=Math.max(ie,0),_e=Math.min(_e,At.count));let Se=_e-ie;if(Se<0||Se===1/0)return;ve.setup(B,G,Et,V,Tt);let mn,oe=bt;if(Tt!==null&&(mn=K.get(Tt),oe=te,oe.setIndex(mn)),B.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*st()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(B.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),lt.setLineWidth(Ct*st()),B.isLineSegments?oe.setMode(L.LINES):B.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else B.isPoints?oe.setMode(L.POINTS):B.isSprite&&oe.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)oe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))oe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ct=B._multiDrawStarts,mi=B._multiDrawCounts,ae=B._multiDrawCount,Xn=Tt?K.get(Tt).bytesPerElement:1,Js=xt.get(G).currentProgram.getUniforms();for(let Sn=0;Sn<ae;Sn++)Js.setValue(L,"_gl_DrawID",Sn),oe.render(Ct[Sn]/Xn,mi[Sn])}else if(B.isInstancedMesh)oe.renderInstances(ie,Se,B.count);else if(V.isInstancedBufferGeometry){let Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,mi=Math.min(V.instanceCount,Ct);oe.renderInstances(ie,Se,mi)}else oe.render(ie,Se)};function ue(w,O,V){w.transparent===!0&&w.side===Me&&w.forceSinglePass===!1?(w.side=Je,w.needsUpdate=!0,pa(w,O,V),w.side=si,w.needsUpdate=!0,pa(w,O,V),w.side=Me):pa(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),p=jt.get(V),p.init(O),_.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==V&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let at=B.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){let Et=at[mt];ue(Et,V,B),G.add(Et)}else ue(at,V,B),G.add(at)}),_.pop(),p=null,G},this.compileAsync=function(w,O,V=null){let G=this.compile(w,O,V);return new Promise(B=>{function at(){if(G.forEach(function(mt){xt.get(mt).currentProgram.isReady()&&G.delete(mt)}),G.size===0){B(w);return}setTimeout(at,10)}et.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Wn=null;function pi(w){Wn&&Wn(w)}function rf(){vs.stop()}function of(){vs.start()}let vs=new em;vs.setAnimationLoop(pi),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(w){Wn=w,q.setAnimationLoop(w),w===null?vs.stop():vs.start()},q.addEventListener("sessionstart",rf),q.addEventListener("sessionend",of),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,A),p=jt.get(w,_.length),p.init(O),_.push(p),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(Lt),St=this.localClippingEnabled,ot=it.init(this.clippingPlanes,St),m=vt.get(w,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&xl(at,O,-1/0,v.sortObjects)}xl(w,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(rt,ht),$=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$&&Ft.addToRenderList(m,w),this.info.render.frame++,ot===!0&&it.beginShadows();let V=p.state.shadowsArray;Mt.render(V,w,O),ot===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let at=O.cameras;if(B.length>0)for(let mt=0,Et=at.length;mt<Et;mt++){let Tt=at[mt];cf(G,B,w,Tt)}$&&Ft.render(w);for(let mt=0,Et=at.length;mt<Et;mt++){let Tt=at[mt];af(m,w,Tt,Tt.viewport)}}else B.length>0&&cf(G,B,w,O),$&&Ft.render(w),af(m,w,O);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,O),ve.resetDefaultState(),b=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],ot===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function xl(w,O,V,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){G&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Lt);let mt=Z.update(w),Et=w.material;Et.visible&&m.push(w,mt,Et,V,Ot.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let mt=Z.update(w),Et=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ot.copy(mt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(Lt)),Array.isArray(Et)){let Tt=mt.groups;for(let zt=0,Wt=Tt.length;zt<Wt;zt++){let At=Tt[zt],ie=Et[At.materialIndex];ie&&ie.visible&&m.push(w,mt,ie,V,Ot.z,At)}}else Et.visible&&m.push(w,mt,Et,V,Ot.z,null)}}let at=w.children;for(let mt=0,Et=at.length;mt<Et;mt++)xl(at[mt],O,V,G)}function af(w,O,V,G){let B=w.opaque,at=w.transmissive,mt=w.transparent;p.setupLightsView(V),ot===!0&&it.setGlobalState(v.clippingPlanes,V),G&&lt.viewport(P.copy(G)),B.length>0&&fa(B,O,V),at.length>0&&fa(at,O,V),mt.length>0&&fa(mt,O,V),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function cf(w,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ri(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Rn:Ai,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let at=p.state.transmissionRenderTarget[G.id],mt=G.viewport||P;at.setSize(mt.z,mt.w);let Et=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(N),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),$&&Ft.render(V);let Tt=v.toneMapping;v.toneMapping=ns;let zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ot===!0&&it.setGlobalState(v.clippingPlanes,G),fa(w,V,G),R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at),et.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let At=0,ie=O.length;At<ie;At++){let _e=O[At],Se=_e.object,mn=_e.geometry,oe=_e.material,Ct=_e.group;if(oe.side===Me&&Se.layers.test(G.layers)){let mi=oe.side;oe.side=Je,oe.needsUpdate=!0,lf(Se,V,G,mn,oe,Ct),oe.side=mi,oe.needsUpdate=!0,Wt=!0}}Wt===!0&&(R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at))}v.setRenderTarget(Et),v.setClearColor(N,H),zt!==void 0&&(G.viewport=zt),v.toneMapping=Tt}function fa(w,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let B=0,at=w.length;B<at;B++){let mt=w[B],Et=mt.object,Tt=mt.geometry,zt=G===null?mt.material:G,Wt=mt.group;Et.layers.test(V.layers)&&lf(Et,O,V,Tt,zt,Wt)}}function lf(w,O,V,G,B,at){w.onBeforeRender(v,O,V,G,B,at),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,O,V,G,w,at),B.transparent===!0&&B.side===Me&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,at),B.side=si,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,at),B.side=Me):v.renderBufferDirect(V,O,G,B,w,at),w.onAfterRender(v,O,V,G,B,at)}function pa(w,O,V){O.isScene!==!0&&(O=ee);let G=xt.get(w),B=p.state.lights,at=p.state.shadowsArray,mt=B.state.version,Et=wt.getParameters(w,B.state,at,O,V),Tt=wt.getProgramCacheKey(Et),zt=G.programs;G.environment=w.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",Gt),zt=new Map,G.programs=zt);let Wt=zt.get(Tt);if(Wt!==void 0){if(G.currentProgram===Wt&&G.lightsStateVersion===mt)return uf(w,Et),Wt}else Et.uniforms=wt.getUniforms(w),w.onBeforeCompile(Et,v),Wt=wt.acquireProgram(Et,Tt),zt.set(Tt,Wt),G.uniforms=Et.uniforms;let At=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=it.uniform),uf(w,Et),G.needsLights=W0(w),G.lightsStateVersion=mt,G.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Wt,G.uniformsList=null,Wt}function hf(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=br.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function uf(w,O){let V=xt.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function V0(w,O,V,G,B){O.isScene!==!0&&(O=ee),R.resetTextureUnits();let at=O.fog,mt=G.isMeshStandardMaterial?O.environment:null,Et=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fe,Tt=(G.isMeshStandardMaterial?z:S).get(G.envMap||mt),zt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,_e=!!V.morphAttributes.color,Se=ns;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=v.toneMapping);let mn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=mn!==void 0?mn.length:0,Ct=xt.get(G),mi=p.state.lights;if(ot===!0&&(St===!0||w!==y)){let Nn=w===y&&G.id===b;it.setState(G,w,Nn)}let ae=!1;G.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==mi.state.version||Ct.outputColorSpace!==Et||B.isBatchedMesh&&Ct.batching===!1||!B.isBatchedMesh&&Ct.batching===!0||B.isBatchedMesh&&Ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ct.instancing===!1||!B.isInstancedMesh&&Ct.instancing===!0||B.isSkinnedMesh&&Ct.skinning===!1||!B.isSkinnedMesh&&Ct.skinning===!0||B.isInstancedMesh&&Ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ct.instancingMorph===!1&&B.morphTexture!==null||Ct.envMap!==Tt||G.fog===!0&&Ct.fog!==at||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==Wt||Ct.morphTargets!==At||Ct.morphNormals!==ie||Ct.morphColors!==_e||Ct.toneMapping!==Se||Ct.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Ct.__version=G.version);let Xn=Ct.currentProgram;ae===!0&&(Xn=pa(G,O,B));let Js=!1,Sn=!1,eo=!1,we=Xn.getUniforms(),ni=Ct.uniforms;if(lt.useProgram(Xn.program)&&(Js=!0,Sn=!0,eo=!0),G.id!==b&&(b=G.id,Sn=!0),Js||y!==w){lt.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),Jg(ct),$g(ct),we.setValue(L,"projectionMatrix",ct)):we.setValue(L,"projectionMatrix",w.projectionMatrix),we.setValue(L,"viewMatrix",w.matrixWorldInverse);let Wi=we.map.cameraPosition;Wi!==void 0&&Wi.setValue(L,kt.setFromMatrixPosition(w.matrixWorld)),_t.logarithmicDepthBuffer&&we.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&we.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Sn=!0,eo=!0)}if(B.isSkinnedMesh){we.setOptional(L,B,"bindMatrix"),we.setOptional(L,B,"bindMatrixInverse");let Nn=B.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),we.setValue(L,"boneTexture",Nn.boneTexture,R))}B.isBatchedMesh&&(we.setOptional(L,B,"batchingTexture"),we.setValue(L,"batchingTexture",B._matricesTexture,R),we.setOptional(L,B,"batchingIdTexture"),we.setValue(L,"batchingIdTexture",B._indirectTexture,R),we.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&we.setValue(L,"batchingColorTexture",B._colorsTexture,R));let no=V.morphAttributes;if((no.position!==void 0||no.normal!==void 0||no.color!==void 0)&&Bt.update(B,V,Xn),(Sn||Ct.receiveShadow!==B.receiveShadow)&&(Ct.receiveShadow=B.receiveShadow,we.setValue(L,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ni.envMap.value=Tt,ni.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(ni.envMapIntensity.value=O.environmentIntensity),Sn&&(we.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&G0(ni,eo),at&&G.fog===!0&&dt.refreshFogUniforms(ni,at),dt.refreshMaterialUniforms(ni,G,W,Q,p.state.transmissionRenderTarget[w.id]),br.upload(L,hf(Ct),ni,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(br.upload(L,hf(Ct),ni,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&we.setValue(L,"center",B.center),we.setValue(L,"modelViewMatrix",B.modelViewMatrix),we.setValue(L,"normalMatrix",B.normalMatrix),we.setValue(L,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Nn=G.uniformsGroups;for(let Wi=0,Xi=Nn.length;Wi<Xi;Wi++){let df=Nn[Wi];U.update(df,Xn),U.bind(df,Xn)}}return Xn}function G0(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function W0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,O,V){xt.get(w.texture).__webglTexture=O,xt.get(w.depthTexture).__webglTexture=V;let G=xt.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let V=xt.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,V=0){A=w,E=O,T=V;let G=!0,B=null,at=!1,mt=!1;if(w){let Tt=xt.get(w);if(Tt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Tt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Tt.__hasExternalTextures)R.rebindTextures(w,xt.get(w.texture).__webglTexture,xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let At=w.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&xt.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(mt=!0);let Wt=xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?B=Wt[O][V]:B=Wt[O],at=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?B=xt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[V]:B=Wt,P.copy(w.viewport),D.copy(w.scissor),F=w.scissorTest}else P.copy(yt).multiplyScalar(W).floor(),D.copy(Pt).multiplyScalar(W).floor(),F=qt;if(lt.bindFramebuffer(L.FRAMEBUFFER,B)&&G&&lt.drawBuffers(w,B),lt.viewport(P),lt.scissor(D),lt.setScissorTest(F),at){let Tt=xt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,V)}else if(mt){let Tt=xt.get(w.texture),zt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,V||0,zt)}b=-1},this.readRenderTargetPixels=function(w,O,V,G,B,at,mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){lt.bindFramebuffer(L.FRAMEBUFFER,Et);try{let Tt=w.texture,zt=Tt.format,Wt=Tt.type;if(!_t.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B&&L.readPixels(O,V,G,B,Yt.convert(zt),Yt.convert(Wt),at)}finally{let Tt=A!==null?xt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(L.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,G,B,at,mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){let Tt=w.texture,zt=Tt.format,Wt=Tt.type;if(!_t.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B){lt.bindFramebuffer(L.FRAMEBUFFER,Et);let At=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.bufferData(L.PIXEL_PACK_BUFFER,at.byteLength,L.STREAM_READ),L.readPixels(O,V,G,B,Yt.convert(zt),Yt.convert(Wt),0);let ie=A!==null?xt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(L.FRAMEBUFFER,ie);let _e=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zg(L,_e,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,at),L.deleteBuffer(At),L.deleteSync(_e),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,V=0){w.isTexture!==!0&&(mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(w.image.width*G),at=Math.floor(w.image.height*G),mt=O!==null?O.x:0,Et=O!==null?O.y:0;R.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,mt,Et,B,at),lt.unbindTexture()},this.copyTextureToTexture=function(w,O,V=null,G=null,B=0){w.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],O=arguments[2],B=arguments[3]||0,V=null);let at,mt,Et,Tt,zt,Wt,At,ie,_e,Se=w.isCompressedTexture?w.mipmaps[B]:w.image;V!==null?(at=V.max.x-V.min.x,mt=V.max.y-V.min.y,Et=V.isBox3?V.max.z-V.min.z:1,Tt=V.min.x,zt=V.min.y,Wt=V.isBox3?V.min.z:0):(at=Se.width,mt=Se.height,Et=Se.depth||1,Tt=0,zt=0,Wt=0),G!==null?(At=G.x,ie=G.y,_e=G.z):(At=0,ie=0,_e=0);let mn=Yt.convert(O.format),oe=Yt.convert(O.type),Ct;O.isData3DTexture?(R.setTexture3D(O,0),Ct=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Ct=L.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Ct=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let mi=L.getParameter(L.UNPACK_ROW_LENGTH),ae=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Xn=L.getParameter(L.UNPACK_SKIP_PIXELS),Js=L.getParameter(L.UNPACK_SKIP_ROWS),Sn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let eo=w.isDataArrayTexture||w.isData3DTexture,we=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ni=xt.get(w),no=xt.get(O),Nn=xt.get(ni.__renderTarget),Wi=xt.get(no.__renderTarget);lt.bindFramebuffer(L.READ_FRAMEBUFFER,Nn.__webglFramebuffer),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let Xi=0;Xi<Et;Xi++)eo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.get(w).__webglTexture,B,Wt+Xi),w.isDepthTexture?(we&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.get(O).__webglTexture,B,_e+Xi),L.blitFramebuffer(Tt,zt,at,mt,At,ie,at,mt,L.DEPTH_BUFFER_BIT,L.NEAREST)):we?L.copyTexSubImage3D(Ct,B,At,ie,_e+Xi,Tt,zt,at,mt):L.copyTexSubImage2D(Ct,B,At,ie,_e+Xi,Tt,zt,at,mt);lt.bindFramebuffer(L.READ_FRAMEBUFFER,null),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else we?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ct,B,At,ie,_e,at,mt,Et,mn,oe,Se.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,B,At,ie,_e,at,mt,Et,mn,Se.data):L.texSubImage3D(Ct,B,At,ie,_e,at,mt,Et,mn,oe,Se):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,At,ie,at,mt,mn,oe,Se.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,At,ie,Se.width,Se.height,mn,Se.data):L.texSubImage2D(L.TEXTURE_2D,B,At,ie,at,mt,mn,oe,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,mi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Js),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sn),B===0&&O.generateMipmaps&&L.generateMipmap(Ct),lt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V=null,G=null,B=0){return w.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,V,G,B)},this.initRenderTarget=function(w){xt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,lt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}},lc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Io=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ur=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fh,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new I,Is=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rs=class extends xn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ao=new I,dr=new I,fr=new I,pr=new tt,co=new tt,om=new Nt,Ua=new I,lo=new I,Fa=new I,fp=new tt,Xl=new tt,pp=new tt,Ps=class extends Ee{constructor(t=new rs){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ur(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Is(n,3,0,!1)),ur.setAttribute("uv",new Is(n,2,3,!1))}this.geometry=ur,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),om.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oa(Ua.set(-.5,-.5,0),fr,o,dr,s,r),Oa(lo.set(.5,-.5,0),fr,o,dr,s,r),Oa(Fa.set(.5,.5,0),fr,o,dr,s,r),fp.set(0,0),Xl.set(1,0),pp.set(1,1);let a=t.ray.intersectTriangle(Ua,lo,Fa,!1,ao);if(a===null&&(Oa(lo.set(-.5,.5,0),fr,o,dr,s,r),Xl.set(0,1),a=t.ray.intersectTriangle(Ua,Fa,lo,!1,ao),a===null))return;let c=t.ray.origin.distanceTo(ao);c<t.near||c>t.far||e.push({distance:c,point:ao.clone(),uv:Qi.getInterpolation(ao,Ua,lo,Fa,fp,Xl,pp,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};mp=new I,gp=new Zt,xp=new Zt,K1=new I,vp=new Nt,Ba=new I,ql=new Tn,_p=new Nt,Yl=new Pr,hc=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gf,this.bindMatrix=new Nt,this.bindMatrixInverse=new Nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ql.copy(this.boundingSphere),ql.applyMatrix4(s),t.ray.intersectsSphere(ql)!==!1&&(_p.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(_p),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Zt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;gp.fromBufferAttribute(s.attributes.skinIndex,t),xp.fromBufferAttribute(s.attributes.skinWeight,t),mp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=xp.getComponent(r);if(o!==0){let a=gp.getComponent(r);vp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(K1.copy(mp).applyMatrix4(vp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Po=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ls=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,c,l=$e,h=$e,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yp=new Nt,Z1=new Nt,uc=class i{constructor(t=[],e=[]){this.uuid=Fn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Nt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Nt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Z1;yp.multiplyMatrices(a,e[r]),yp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ls(e,t,t,gn,an);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Po),this.bones.push(o),this.boneInverses.push(new Nt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ds=class extends ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new Nt,Mp=new Nt,ka=[],bp=new On,J1=new Nt,ho=new Ht,uo=new Tn,dc=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),bp.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(bp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),uo.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Mp.multiplyMatrices(n,mr),ho.matrixWorld=Mp,ho.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,e.push(c)}ka.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(s*this.count),s,this.count,Au,an));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Lo=class extends xn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fc=new I,pc=new I,Sp=new Nt,fo=new Pr,za=new Tn,Kl=new I,wp=new I,Fr=class extends Ee{constructor(t=new le,e=new Lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fc.fromBufferAttribute(e,s-1),pc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fc.distanceTo(pc);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;Sp.copy(s).invert(),fo.copy(t.ray).applyMatrix4(Sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=h.getX(x),M=h.getX(x+1),_=Ha(this,t,fo,c,p,M);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ha(this,t,fo,c,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Ha(this,t,fo,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Ha(this,t,fo,c,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ep=new I,Tp=new I,mc=class extends Fr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ep.fromBufferAttribute(e,s),Tp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ep.distanceTo(Tp);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},gc=class extends Fr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Do=class extends xn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ap=new Nt,Qh=new Pr,Va=new Tn,Ga=new I,Or=class extends Ee{constructor(t=new le,e=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;Ap.copy(s).invert(),Qh.copy(t.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);Ga.fromBufferAttribute(u,m),Rp(Ga,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ga.fromBufferAttribute(u,g),Rp(Ga,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};oi=class extends We{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new tt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,c=new Nt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},No=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tu=class extends No{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Wa=new I,Zl=new Du,Jl=new Du,$l=new Du,eu=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Jl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),$l.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Jl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),$l.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zl.calc(c),Jl.calc(c),$l.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};xc=class extends kn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nu=class extends kn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y),bo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends kn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},iu=class extends kn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends kn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},su=class extends kn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y),Mo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cp(a,c.x,l.x,h.x,u.x),Cp(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:eu,CubicBezierCurve:xc,CubicBezierCurve3:nu,EllipseCurve:No,LineCurve:vc,LineCurve3:iu,QuadraticBezierCurve:_c,QuadraticBezierCurve3:su,SplineCurve:yc}),ou=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ru[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ru[s.type]().fromJSON(s))}return this}},Mc=class extends ou{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vc(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _c(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xc(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new No(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bc=class i extends le{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,d=new tt,f=new I,g=new I,x=new I,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){let _=n+M*h*s,v=Math.sin(_),C=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*C,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);let T=c[3*E+0]*v,A=c[3*E+1],b=c[3*E+0]*C;l.push(T,A,b)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let v=_+M*t.length,C=v,E=v+t.length,T=v+t.length+1,A=v+1;r.push(C,E,A),r.push(T,A,E)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Sc=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},os=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function M(){let v=new I,C=new I,E=0,T=(e-t)/n;for(let A=0;A<=r;A++){let b=[],y=A/r,P=y*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,N=F*c+a,H=Math.sin(N),k=Math.cos(N);C.x=P*H,C.y=-y*n+m,C.z=P*k,u.push(C.x,C.y,C.z),v.set(H,T,k).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-y),b.push(g++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let y=x[b][A],P=x[b+1][A],D=x[b+1][A+1],F=x[b][A+1];(t>0||b!==0)&&(h.push(y,P,F),E+=3),(e>0||b!==r-1)&&(h.push(P,D,F),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){let C=g,E=new tt,T=new I,A=0,b=v===!0?t:e,y=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let N=D/s*c+a,H=Math.cos(N),k=Math.sin(N);T.x=b*k,T.y=m*y,T.z=b*H,u.push(T.x,T.y,T.z),d.push(0,y,0),E.x=H*.5+.5,E.y=k*.5*y+.5,f.push(E.x,E.y),g++}for(let D=0;D<s;D++){let F=C+D,N=P+D;v===!0?h.push(N,N+1,F):h.push(N+1,N,F),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends os{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new I,v=new I,C=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],v),f(e[E+2],C),c(_,v,C,M)}function c(M,_,v,C){let E=C+1,T=[];for(let A=0;A<=E;A++){T[A]=[];let b=M.clone().lerp(v,A/E),y=_.clone().lerp(v,A/E),P=E-A;for(let D=0;D<=P;D++)D===0&&A===E?T[A][D]=b:T[A][D]=b.clone().lerp(y,D/P)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){let y=Math.floor(b/2);b%2===0?(d(T[A][y+1]),d(T[A+1][y]),d(T[A][y])):(d(T[A][y+1]),d(T[A+1][y+1]),d(T[A+1][y]))}}function l(M){let _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let M=new I;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let v=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(v,1-C)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let _=o[M+0],v=o[M+2],C=o[M+4],E=Math.max(_,v,C),T=Math.min(_,v,C);E>.9&&T<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){let v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let M=new I,_=new I,v=new I,C=new I,E=new tt,T=new tt,A=new tt;for(let b=0,y=0;b<r.length;b+=9,y+=6){M.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),C.copy(M).add(_).add(v).divideScalar(3);let P=m(C);x(E,y+0,M,P),x(T,y+2,_,P),x(A,y+4,v,P)}}function x(M,_,v,C){C<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Uo=class extends Mc{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mc().fromJSON(s))}return this}},sM={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=am(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=lM(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Fo(r,o,e,a,c,f,0),o}};So=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pp(t),Lp(n,t);let o=t.length;e.forEach(Pp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Lp(n,e[c]);let a=sM.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};wc=class i extends le{constructor(t=new Uo([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:MM,_,v=!1,C,E,T,A;p&&(_=p.getSpacedPoints(h),v=!0,d=!1,C=p.computeFrenetFrames(h,!1),E=new I,T=new I,A=new I),d||(m=0,f=0,g=0,x=0);let b=a.extractPoints(l),y=b.shape,P=b.holes;if(!So.isClockWise(y)){y=y.reverse();for(let $=0,st=P.length;$<st;$++){let L=P[$];So.isClockWise(L)&&(P[$]=L.reverse())}}let F=So.triangulateShape(y,P),N=y;for(let $=0,st=P.length;$<st;$++){let L=P[$];y=y.concat(L)}function H($,st,L){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(st,L)}let k=y.length,Q=F.length;function W($,st,L){let Rt,et,_t,lt=$.x-st.x,Ut=$.y-st.y,xt=L.x-$.x,R=L.y-$.y,S=lt*lt+Ut*Ut,z=lt*R-Ut*xt;if(Math.abs(z)>Number.EPSILON){let K=Math.sqrt(S),j=Math.sqrt(xt*xt+R*R),Z=st.x-Ut/K,wt=st.y+lt/K,dt=L.x-R/j,vt=L.y+xt/j,jt=((dt-Z)*R-(vt-wt)*xt)/(lt*R-Ut*xt);Rt=Z+lt*jt-$.x,et=wt+Ut*jt-$.y;let it=Rt*Rt+et*et;if(it<=2)return new tt(Rt,et);_t=Math.sqrt(it/2)}else{let K=!1;lt>Number.EPSILON?xt>Number.EPSILON&&(K=!0):lt<-Number.EPSILON?xt<-Number.EPSILON&&(K=!0):Math.sign(Ut)===Math.sign(R)&&(K=!0),K?(Rt=-Ut,et=lt,_t=Math.sqrt(S)):(Rt=lt,et=Ut,_t=Math.sqrt(S/2))}return new tt(Rt/_t,et/_t)}let rt=[];for(let $=0,st=N.length,L=st-1,Rt=$+1;$<st;$++,L++,Rt++)L===st&&(L=0),Rt===st&&(Rt=0),rt[$]=W(N[$],N[L],N[Rt]);let ht=[],yt,Pt=rt.concat();for(let $=0,st=P.length;$<st;$++){let L=P[$];yt=[];for(let Rt=0,et=L.length,_t=et-1,lt=Rt+1;Rt<et;Rt++,_t++,lt++)_t===et&&(_t=0),lt===et&&(lt=0),yt[Rt]=W(L[Rt],L[_t],L[lt]);ht.push(yt),Pt=Pt.concat(yt)}for(let $=0;$<m;$++){let st=$/m,L=f*Math.cos(st*Math.PI/2),Rt=g*Math.sin(st*Math.PI/2)+x;for(let et=0,_t=N.length;et<_t;et++){let lt=H(N[et],rt[et],Rt);ct(lt.x,lt.y,-L)}for(let et=0,_t=P.length;et<_t;et++){let lt=P[et];yt=ht[et];for(let Ut=0,xt=lt.length;Ut<xt;Ut++){let R=H(lt[Ut],yt[Ut],Rt);ct(R.x,R.y,-L)}}}let qt=g+x;for(let $=0;$<k;$++){let st=d?H(y[$],Pt[$],qt):y[$];v?(T.copy(C.normals[0]).multiplyScalar(st.x),E.copy(C.binormals[0]).multiplyScalar(st.y),A.copy(_[0]).add(T).add(E),ct(A.x,A.y,A.z)):ct(st.x,st.y,0)}for(let $=1;$<=h;$++)for(let st=0;st<k;st++){let L=d?H(y[st],Pt[st],qt):y[st];v?(T.copy(C.normals[$]).multiplyScalar(L.x),E.copy(C.binormals[$]).multiplyScalar(L.y),A.copy(_[$]).add(T).add(E),ct(A.x,A.y,A.z)):ct(L.x,L.y,u/h*$)}for(let $=m-1;$>=0;$--){let st=$/m,L=f*Math.cos(st*Math.PI/2),Rt=g*Math.sin(st*Math.PI/2)+x;for(let et=0,_t=N.length;et<_t;et++){let lt=H(N[et],rt[et],Rt);ct(lt.x,lt.y,u+L)}for(let et=0,_t=P.length;et<_t;et++){let lt=P[et];yt=ht[et];for(let Ut=0,xt=lt.length;Ut<xt;Ut++){let R=H(lt[Ut],yt[Ut],Rt);v?ct(R.x,R.y+_[h-1].y,_[h-1].x+L):ct(R.x,R.y,u+L)}}}Y(),ot();function Y(){let $=s.length/3;if(d){let st=0,L=k*st;for(let Rt=0;Rt<Q;Rt++){let et=F[Rt];Lt(et[2]+L,et[1]+L,et[0]+L)}st=h+m*2,L=k*st;for(let Rt=0;Rt<Q;Rt++){let et=F[Rt];Lt(et[0]+L,et[1]+L,et[2]+L)}}else{for(let st=0;st<Q;st++){let L=F[st];Lt(L[2],L[1],L[0])}for(let st=0;st<Q;st++){let L=F[st];Lt(L[0]+k*h,L[1]+k*h,L[2]+k*h)}}n.addGroup($,s.length/3-$,0)}function ot(){let $=s.length/3,st=0;St(N,st),st+=N.length;for(let L=0,Rt=P.length;L<Rt;L++){let et=P[L];St(et,st),st+=et.length}n.addGroup($,s.length/3-$,1)}function St($,st){let L=$.length;for(;--L>=0;){let Rt=L,et=L-1;et<0&&(et=$.length-1);for(let _t=0,lt=h+m*2;_t<lt;_t++){let Ut=k*_t,xt=k*(_t+1),R=st+Rt+Ut,S=st+et+Ut,z=st+et+xt,K=st+Rt+xt;kt(R,S,z,K)}}}function ct($,st,L){c.push($),c.push(st),c.push(L)}function Lt($,st,L){Ot($),Ot(st),Ot(L);let Rt=s.length/3,et=M.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);ee(et[0]),ee(et[1]),ee(et[2])}function kt($,st,L,Rt){Ot($),Ot(st),Ot(Rt),Ot(st),Ot(L),Ot(Rt);let et=s.length/3,_t=M.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);ee(_t[0]),ee(_t[1]),ee(_t[3]),ee(_t[1]),ee(_t[2]),ee(_t[3])}function Ot($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function ee($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bM(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ru[s.type]().fromJSON(s)),new i(n,t.options)}},MM={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new tt(r,o),new tt(a,c),new tt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new tt(o,1-c),new tt(l,1-u),new tt(d,1-g),new tt(x,1-p)]:[new tt(a,1-c),new tt(h,1-u),new tt(f,1-g),new tt(m,1-p)]}};Ec=class i extends au{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},kr=class i extends le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new I,g=new tt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,_=M,v=M+n+1,C=M+n+2,E=M+1;a.push(_,v,E),a.push(v,C,E)}}this.setIndex(a),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ci=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let _=h[p][M+1],v=h[p][M],C=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(_,v,E),(p!==n-1||c<Math.PI)&&f.push(v,C,E)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ko=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},be=class extends xn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jp,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},An=class extends be{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hu=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xf,endingEnd:xf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vf:r=t,a=2*e-n;break;case _f:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vf:o=t,c=2*n-e;break;case _f:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+M*o[l+C]+_*o[c+C]+v*o[u+C];return r}},uu=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},du=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ya(e,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ya(t.times,Array),values:Ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case Cr:e=this.InterpolantFactoryMethodLinear;break;case vl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&SM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Cr;cs=class extends zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Rr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;Tc=class extends zn{};Tc.prototype.ValueTypeName="color";Ii=class extends zn{};Ii.prototype.ValueTypeName="number";fu=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)je.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pi=class extends zn{InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;ls=class extends zn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Rr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;Li=class extends zn{};Li.prototype.ValueTypeName="vector";Ac=class{constructor(t="",e=-1,n=[],s=Mg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(TM(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=wM(c);c=Dp(c,1,h),l=Dp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ii(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];hm(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Ii(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+e[u].name+"]";n(Li,f+".position",d,"pos",s),n(Pi,f+".quaternion",d,"rot",s),n(Li,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};ts={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},pu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},AM=new pu,ai=class{constructor(t){this.manager=t!==void 0?t:AM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";Mi={},mu=class extends Error{constructor(t,e){super(t),this.response=e}},zr=class extends ai{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ts.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Mi[t]!==void 0){Mi[t].push({onLoad:e,onProgress:n,onError:s});return}Mi[t]=[],Mi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Mi[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,T=h.length;E<T;E++){let A=h[E];A.onProgress&&A.onProgress(C)}p.enqueue(v),M()}},_=>{p.error(_)})}}});return new Response(m)}else throw new mu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ts.add(t,l);let h=Mi[t];delete Mi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Mi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Mi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},gu=class extends ai{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ts.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ro("img");function c(){h(),ts.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},Rc=class extends ai{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new Ls,a=new zr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Jn,o.wrapT=l.wrapT!==void 0?l.wrapT:Jn,o.magFilter=l.magFilter!==void 0?l.magFilter:Ce,o.minFilter=l.minFilter!==void 0?l.minFilter:Ce,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=$n),l.mipmapCount===1&&(o.minFilter=Ce),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},n,s),o}},ci=class extends ai{constructor(t){super(t)}load(t,e,n,s){let r=new We,o=new gu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Hr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Cc=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jl=new Nt,Np=new I,Up=new I,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Np.setFromMatrixPosition(t.matrixWorld),e.position.copy(Np),Up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Up),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xu=class extends zo{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ir*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ic=class extends Hr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Fp=new Nt,po=new I,Ql=new I,vu=class extends zo{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(t.matrixWorld),n.position.copy(po),Ql.copy(n.position),Ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),Fp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fp)}},Pc=class extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_u=class extends zo{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hs=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Lc=class extends ai{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ts.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ts.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),ts.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});ts.add(t,c),r.manager.itemStart(t)}},Nu="\\[\\]\\.:\\/",RM=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",CM="[^"+Nu.replace("\\.","")+"]",IM=/((?:WC+[\/:])*)/.source.replace("WC",Uu),PM=/(WCOD+)?/.source.replace("WCOD",CM),LM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),DM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),NM=new RegExp("^"+IM+PM+LM+DM+"$"),UM=["material","materials","bones","map"],yu=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(RM,"")}static parseTrackName(t){let e=NM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);UM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=yu;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Wb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function um(i,t,e){Xr.base=i,Xr.n=e,Cn.set(t.subarray(0,e*4))}function Ui(i,t=FM){let e=(i-Xr.base)/ln.STEP,n=Xr.n;if(!n)return t.H=9,t.W=13,t.C=.45,t.F=0,t;e=Math.min(n-1.001,Math.max(0,e));let s=e|0,r=s*4,o=e-s;return t.H=Cn[r]+(Cn[r+4]-Cn[r])*o,t.W=Cn[r+1]+(Cn[r+5]-Cn[r+1])*o,t.C=Cn[r+2]+(Cn[r+6]-Cn[r+2])*o,t.F=Cn[r+3]+(Cn[r+7]-Cn[r+3])*o,t}function OM(i,t){let e=i*i*(1.6-.6*i),n=i*i*i*(.4+.6*i);return e+(n-e)*t}function Oe(i,t=ln){let e=Math.min(1,Math.max(0,1-i/t.W));return t.H*OM(e,t.C)}function Fs(i,t=ln){let e=.02*t.W,n=Math.max(0,i-e),s=Math.min(t.W,Math.max(i+e,.04*t.W));return(Oe(n,t)-Oe(s,t))/(s-n)}function In(i,t=ln){if(i<=0)return t.W-i;if(i>=Le)return 0;let e=0,n=200;for(;n-e>1;){let r=e+n>>1;hi[r][0]<i?e=r:n=r}let s=hi[e][1]+(hi[n][1]-hi[e][1])*(i-hi[e][0])/(hi[n][0]-hi[e][0]);return t.W*(1-s)}function kM(i,t){let e=(i-.5)*Math.PI*2+dm,n=(.5-t)*Math.PI;return new I(Math.cos(n)*Math.sin(e),Math.sin(n),-Math.cos(n)*Math.cos(e))}function Bu(){let i={uSky:{value:null},uSun:{value:Vo},uRot:{value:dm},HOR:{value:new I(.55,.64,.74)},uZen:{value:new I(.2,.4,.8)},uGrade:{value:new tt(0,1)},uLight:{value:new I(1,1,1)}},t=new Pe({uniforms:i,side:Je,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww;}",fragmentShader:"varying vec3 vD;"+fm+`
void main(){ vec3 d=normalize(vD); vec2 uv=skyUV(d);
  vec3 l=grade(delin(textureLod(uSky,uv,0.0).rgb),d);
  float s=max(dot(d,uSun),0.0); l+=vec3(1.0,0.9,0.75)*(pow(s,1500.0)*10.0+pow(s,80.0)*0.3)*min(uLight.g*uLight.g,1.2);
  l+=HOR*uGrade.x*0.5*pow(s,6.0);
  l=mix(l,HOR,smoothstep(0.05,0.0,d.y));
  gl_FragColor=vec4(l,1.);`+pm+"}"}),e=new Ht(new Ci(100,48,24),t);return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,U:i}}function mm(i,t){let e=Object.assign({},i.U,{uT:{value:0},uD:{value:0},uN:{value:t.wnorm},uF:{value:t.foam},uQ:{value:1},uBreak:{value:-14},uS:{value:new Zt},uSF:{value:new tt(0,-1)},uP:{value:Array.from({length:36},()=>new Zt(9,13,.45,0))},uPo:{value:60},uLip:{value:new Zt(16,0,0,30)},uTint:{value:new I(1,1,1)},uChase:{value:0},uDeep:{value:new I(.004,.05,.09)},uMid:{value:new I(0,.105,.14)},uGlow:{value:new I(.1,.55,.46)},uWx:{value:new tt(1,0)}}),n=`uniform float uT,uD,uBreak; uniform vec2 uWx; attribute vec2 aG; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vLip; varying vec4 vP;
`,s=n+Fu+`
vec3 surf(vec2 g){
  float x=g.x, a=g.y, z=-a, A=amp(a), wz=z-uD; pickP(a);
  float h = x>=0.0 ? prof(x)*A : WH*A*exp(-pow(max(-x,0.0)/16.0,1.6));
  float fl=clamp(smoothstep(WW*1.2,WW*2.5,x)+smoothstep(-10.0,-30.0,x),0.0,1.0);
  float sw=sin(wz*0.11+x*0.05+uT*0.8)*0.35+sin(wz*0.23-x*0.19+uT*1.3)*0.18+sin(x*0.4+wz*0.17-uT*1.7)*0.1;
  h+=sw*fl*(1.0-smoothstep(150.,500.,length(g)))*uWx.x;
  h+=uWx.y*0.22*sin(wz*1.1+x*0.7+uT*3.0)*sin(wz*0.63-x*1.2)*(1.0-smoothstep(20.,80.,abs(a)));
  float b=smoothstep(uBreak-20.0+uLip.y,uBreak-40.0+uLip.y,a)*(1.0-smoothstep(WW,WW*2.2,x))*smoothstep(-14.,-4.,x);
  h=mix(h,WH*0.5*A*(1.0-smoothstep(-4.0,WW*2.0,x))+0.35*sin(wz*0.9+x*1.3+uT*4.0)*(1.0-smoothstep(WW,WW*2.0,x)),b);
  h+=P.w*(0.6+1.0*smoothstep(4.0,30.0,abs(a)))*(0.6+0.4*sin(wz*0.7+x*1.1+uT*5.0)*sin(wz*0.43-x*0.8+uT*3.0))*smoothstep(0.0,3.0,x)*(1.0-smoothstep(WW,WW*1.6,x));
  return vec3(x,h,z);
}
void main(){ vec3 p=surf(aG); float e=0.2; vec3 px=surf(aG+vec2(e,0.))-p, pa=surf(aG+vec2(0.,e))-p;
  pickP(aG.y); vP=P; vN=normalize(cross(px,pa)); vW=p; vG=aG; vLip=0.0; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,r=`uniform float uT,uD,uBreak,uQ; uniform sampler2D uN,uF; uniform vec4 uS; uniform vec2 uSF; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vLip; varying vec4 vP; uniform vec3 uTint; uniform float uChase; uniform vec3 uDeep,uMid,uGlow; uniform vec2 uWx;
`+fm+Fu+`
void main(){ P=vP;
  vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
  float wz=vW.z-uD; float isL=step(0.001,vLip);
  float face=(1.0-smoothstep(WW*0.95,WW*1.6,vW.x))*smoothstep(-3.0,0.5,vW.x);
  float hy=clamp(vW.y/WH,0.0,1.0);
  float cr=vW.x-vW.y*0.8;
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
  float ns=mix(0.45,0.24,face)*fade*(1.0+uWx.y*0.9);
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
  vec3 body=mix(deep,turq,max(face,isL)*0.9);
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
  float brk=smoothstep(-8.0+uLip.y,-26.0+uLip.y,br)*(1.0-smoothstep(WW*1.1,WW*2.3,vW.x))*smoothstep(-12.,-4.,vW.x);
  float clo=smoothstep(0.05,0.5,P.w)*1.4*(1.0-smoothstep(WW*1.0,WW*1.7,vW.x))*smoothstep(-8.,-1.,vW.x);
  float chf=vG.y-hy*hy*(4.0+18.0*uChase)+3.0-6.0*uChase+(fm.g-0.5)*8.0; float chs=smoothstep(0.1,0.6,uChase)*smoothstep(4.0,-6.0,chf)*face*1.15; float cov=max(max(max(feather,brk*1.15),clo),chs);
  float pat=f2.r*0.65+fm.g*0.55;
  if(isL>0.5){ f3=texture2D(uF,vec2(wz*0.35,vG.x*0.15-uT*0.8)); pat=f3.r*0.6+f3.b*0.6; cov=vLip; }
  float foam=smoothstep(1.05-cov,1.3-cov,pat);
  float lace=smoothstep(0.6,0.95,f3.r*0.7+f3.b*0.5)*smoothstep(0.5,0.8,fm.g)*face*(0.2+0.6*hy)*(1.0-isL);
  float lace2=smoothstep(0.7,1.0,f2.r*0.8+fm.g*0.5)*0.35*(1.0-face)*(1.0-isL);
  float near=1.0-smoothstep(50.,150.,dist);
  // spray wash behind board
  float bw=(1.0-smoothstep(0.0,0.25+max(-al,0.)*0.25,abs(sd)))*step(al,0.6)*smoothstep(-7.0,-0.5,al)*uS.w;
  float bfoam=smoothstep(0.3,0.9,bw*(0.5+f2.r))*(1.0-isL);
  foam=clamp(max(foam,max(max(lace,lace2)*near,bfoam)),0.0,1.0);
  vec3 fcol=vec3(1.0,1.04,1.08)*(0.7+0.45*dif+0.15*(f2.r-0.4))*uLight;
  col=mix(col,fcol,foam*0.92);
  col=mix(col,HOR,max(smoothstep(150.0,1600.0,dist),0.15*smoothstep(20.,250.,dist)));
  gl_FragColor=vec4(col,1.);`+pm+"}",o=new Pe({uniforms:e,vertexShader:s,fragmentShader:r}),a=(_,v)=>{let C=new le;return C.setAttribute("aG",new Vt(_,2)),C.setAttribute("position",new ce(new Float32Array(_.length/2*3),3)),C.setIndex(v),C},c=(_,v)=>{let C=[];for(let E=0;E<v;E++)for(let T=0;T<_;T++){let A=E*(_+1)+T;C.push(A,A+1,A+_+1,A+1,A+_+2,A+_+1)}return C};function l(_,v){let C=[];for(let E=0;E<=v;E++){let T=(E/v-.35)/.65,A=T<0?-(Math.pow(-T/.538,2.5)*1200-T*60):Math.pow(T,3)*2500+T*70;for(let b=0;b<=_;b++){let y=b/_,P;y<.2?P=-Math.pow(1-y/.2,3.5)*1800:y<.7?P=(y-.2)/.5*24:P=24+Math.pow((y-.7)/.3,3.5)*2500,C.push(P,A)}}return a(C,c(_,v))}let h=new Ht(l(140,190),o);h.frustumCulled=!1;let u=n+Fu+`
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
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,d=new Pe({uniforms:e,vertexShader:u,fragmentShader:r,side:Me}),f=[],g=24,x=90;for(let _=0;_<=x;_++)for(let v=0;v<=g;v++)f.push(v/g,_/x);let m=new Ht(a(f,c(g,x)),d);m.frustumCulled=!1;let p=new se;p.add(h,m);let M=140;return{group:p,U:e,sync(_){let v=Xr.base+Math.floor((_-Xr.base)/10)*10-60;e.uPo.value=_-v;for(let C=0;C<36;C++){let E=Ui(v+C*10);e.uP.value[C].set(E.H,E.W,E.C,E.F)}},setQuality(_){e.uQ.value=_>0?1:0;let v=_>1?140:_>0?100:70;v!==M&&(M=v,h.geometry.dispose(),h.geometry=l(v,Math.round(v*1.35)))}}}var ln,Cn,Xr,FM,hi,Le,Ou,BM,dm,Vo,fm,pm,Fu,qr=sn(()=>{li();ln={H:9,W:13,C:.45,STEP:10,N:40},Cn=new Float32Array(4*4096),Xr={base:0,n:0};FM={H:9,W:13,C:.45,F:0};hi=[];{let i=0,t=e=>9*(e*e*(.55+.45*e));hi.push([0,0]);for(let e=1;e<=200;e++)i+=Math.hypot(13/200,t(e/200)-t((e-1)/200)),hi.push([i,e/200])}Le=hi[200][0];Ou=.5947,BM=.2324,dm=.75;Vo=kM(Ou,BM).normalize(),fm=`
uniform sampler2D uSky; uniform vec3 uSun; uniform float uRot; uniform vec3 HOR; uniform vec3 uZen; uniform vec2 uGrade; uniform vec3 uLight;
vec3 delin(vec3 c){ vec3 l=pow(c,vec3(2.2)); float g=dot(l,vec3(.3,.59,.11)); l=mix(vec3(g),l,0.8); return l/(1.05-l*0.7); }
vec2 skyUV(vec3 d){ float u=(atan(d.x,-d.z)-uRot)/6.2831853+0.5; float v=0.5-asin(clamp(d.y,0.0,1.0))/3.14159265; return vec2(u,clamp(v/0.515625,0.002,0.96)); }
vec3 grade(vec3 l,vec3 d){ float g=dot(l,vec3(.3,.59,.11)); l=max(mix(vec3(g),l,uGrade.y),0.0);
  vec3 ramp=mix(HOR,uZen,pow(clamp(d.y*2.2,0.0,1.0),0.9)); float cl=clamp((g-0.25)/0.9,0.0,1.2); return mix(l,ramp*(0.75+cl*1.3)+HOR*cl*0.25,uGrade.x); }
vec3 skyCol(vec3 d,float lod){ return grade(delin(textureLod(uSky,skyUV(d),lod).rgb),d); }
`,pm=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;Fu=`
uniform vec4 uP[36]; uniform float uPo; uniform vec4 uLip; // x: throw length, y: whitewater shift, z: unused
vec4 P; // H W C F for the current a
void pickP(float a){ float f=clamp((a+uPo)/10.0,0.0,34.99); int i=int(f); P=mix(uP[i],uP[i+1],f-float(i)); }
float prof(float x){ float u=clamp(1.0-x/P.y,0.0,1.0); return P.x*mix(u*u*(1.6-0.6*u),u*u*u*(0.4+0.6*u),P.z); }
float amp(float a){ return mix(1.0,0.0,smoothstep(70.0,290.0,a))*mix(0.6,1.0,smoothstep(-70.0,-25.0,a)); }
#define WH (P.x)
#define WW (P.y)
`});function gm(i,t){let e=Go[i].w,n=Object.keys(e).filter(t),s=n.reduce((r,o)=>r+e[o],0)*Math.random();for(let r of n)if(s-=e[r],s<=0)return r;return n[0]}function HM(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.beginPath(),e.moveTo(64,10),e.lineTo(120,108),e.lineTo(8,108),e.closePath(),e.lineJoin="round",e.lineWidth=12,e.strokeStyle="#1a0806",e.stroke(),e.fillStyle=i,e.fill(),e.fillStyle="#1a0806",e.font="900 72px sans-serif",e.textAlign="center",e.fillText("!",64,100);let n=new oi(t);return n.colorSpace=xe,n}function VM(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,20,64,64,62);return e.addColorStop(0,"rgba(255,255,255,0.12)"),e.addColorStop(.8,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.strokeStyle="#fff",t.lineWidth=9,t.setLineDash([16,9]),t.beginPath(),t.arc(64,64,54,0,7),t.stroke(),new oi(i)}function vm(i){let t=vn(7029798,{roughness:.9}),e=vn(14267264),n=vn(5595162,{roughness:.7}),s=vn(9206306),r=vn(4151834),o=vn(15921902),a=vn(2785236),c=vn(14172207),l=vn(10119740,{roughness:.9}),h=vn(14262394),u=vn(1844272),d=vn(3811868),f=[16765471,16732013,5232895].map(C=>vn(C,{emissive:C,emissiveIntensity:.15})),g=[16777215,16747050,9067775].map(C=>vn(C,{roughness:.3})),x=new be({color:16728264,emissive:16719784,emissiveIntensity:.8,transparent:!0,opacity:.95,roughness:.2,side:Me}),m=new be({color:16761584,emissive:12602032,emissiveIntensity:.6,transparent:!0,opacity:.75}),p=VM(),M={},_={};for(let C in hn){let E=hn[C];M[C]=new cn({map:p,color:E.col,transparent:!0,depthWrite:!1,side:Me}),_[C]=new rs({map:HM(E.col),depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1})}function v(C,E){let T=new se,A=f[E%3],b=g[(E>>1)%3];if(C==="rock"||C==="buoy"){let y=i(C,E);T.add(y.children[0]),C==="buoy"&&T.children[0].scale.setScalar(1.15)}if(C==="log"&&(me(T,"cyl",t,0,.3,0,.9,3.2,.9,0,0,Math.PI/2),me(T,"cyl",e,0,.3,0,.75,3.24,.75,0,0,Math.PI/2),me(T,"cyl",t,.4,.6,0,.25,.8,.25,0,0,-.6),me(T,"cyl",t,-.8,.3,.4,.22,.7,.22,1.2),T.rotation.y=.35),C==="weed")for(let y=0;y<16;y++){let P=y*2.4,D=.3+y*7%10/10;me(T,y%3?"sph":"box",[n,s,r][y%3],Math.cos(P)*D*1.3,.08,Math.sin(P)*D*2.2,.35,.14,1.3,0,P,0)}if(C==="debris"&&(me(T,"box",l,-.5,.12,-.6,.4,.16,1.8,0,.5,.1),me(T,"box",l,.5,.18,.3,.35,.16,1.5,0,-.8,-.1),me(T,"box",a,.6,.25,-1,.7,.55,.6,.2,.4,.2),me(T,"cyl",o,-.7,.2,.8,.4,.8,.4,Math.PI/2,0,.6),me(T,"box",c,-.1,.2,1.3,.8,.35,.5,0,.3,0),me(T,"sph",c,0,.18,0,.5,.4,.5)),C==="jelly")for(let[y,P,D,F]of[[0,.75,0,1.25],[.9,.5,.7,.8],[-.8,.45,-.6,.75]]){let N=new se;N.position.set(y,P,D),N.scale.setScalar(F),T.add(N),me(N,"dome",x,0,0,0,1.1,1.1,1.1),me(N,"sph",m,0,.05,0,.6,.35,.6);for(let H=0;H<6;H++){let k=H*1.05;me(N,"cyl",m,Math.cos(k)*.3,-.35,Math.sin(k)*.3,.07,.7,.07,Math.sin(k)*.2,0,Math.cos(k)*.2)}}if(C==="surfer"){me(T,"sph",b,0,.08,0,.75,.14,2.6),me(T,"cyl",u,0,.4,.1,.5,.45,.36),me(T,"cyl",A,0,.85,.1,.56,.6,.36),me(T,"sph",h,0,1.38,.1,.34,.38,.34),me(T,"sph",d,0,1.48,.13,.37,.26,.37);for(let y of[-1,1])me(T,"cyl",u,y*.3,.25,0,.2,.6,.2,0,0,y*.7),me(T,"cyl",A,y*.4,.85,0,.16,.6,.16,.4,0,y*.5);T.rotation.y=.6}if(C==="board"){me(T,"box",A,0,.14,-.35,.75,.12,1.3),me(T,"sph",u,0,.36,0,.6,.36,1.1),me(T,"sph",h,0,.62,-.6,.32,.34,.32),me(T,"sph",d,0,.7,-.56,.35,.24,.35);for(let y of[-1,1])me(T,"cyl",u,y*.16,.3,.8,.2,.8,.2,Math.PI/2),me(T,"box",f[(E+1)%3],y*.18,.3,1.35,.3,.06,.5),me(T,"cyl",u,y*.36,.3,-.5,.15,.6,.15,Math.PI/2);T.scale.setScalar(1.3)}return T}return(C,E)=>{let T=new se,A=new se,b=v(C,E);A.add(b),T.add(A);let y=new ss(2,2,10,1),P=new Ht(y,M[C]);y.userData.base=y.attributes.position.array.slice(),P.frustumCulled=!1,P.renderOrder=3,T.add(P);let D=new Ps(_[C]);return D.renderOrder=20,T.add(D),T.userData.b=b,T.userData.tilt=A,T.userData.ring=P,T.userData.mk=D,T}}function ku(i,t,e,n){let s=hn[i.type],r=i.o.userData,o=i.d-t,a=Ui(i.d,_m),c=xm(o),l=In(i.s,a),h=Oe(l,a)*c,u=Fs(l,a)*c;i.o.position.set(l,h+(i.type==="rock"?-.2:0),-o);let d=Math.atan(Math.min(u,2));r.tilt.rotation.z=-d*s.tilt;let f=(.9+Math.max(0,Math.min(.7,(a.H-8)/18)))*(i.type==="rock"?.85:1.15);if(r.tilt.scale.setScalar(f),r.ring.visible=o<90&&o>-4&&!i.hit,r.tilt.visible=!i.hit,r.ring.visible){let x=r.ring.geometry.attributes.position,m=r.ring.geometry.userData.base,p=1.3+.1*Math.sin(e*8),M=i.o.position;for(let _=0;_<x.count;_++){let v=In(i.s+m[_*3]*s.r*p,a),C=Math.min(3,Fs(v,a)*c),E=Math.hypot(1,C);x.setXYZ(_,v+C/E*.15-M.x,Oe(v,a)*c+.15/E-M.y,m[_*3+1]*Math.max(1.8,s.len*1.8)*p/1.3)}x.needsUpdate=!0}if(r.mk.visible=o>6&&o<120&&!i.hit,r.mk.visible){let x=(n?.85:.55)*(1+o/28)*f*(n?1+.15*Math.sin(e*14):1);r.mk.scale.set(x,x,1),r.mk.position.set(.6*f,(i.type==="buoy"?3:2.4)*f+x*.4,0)}let g=e+i.d;i.type==="jelly"?r.b.children.forEach((x,m)=>{x.position.y=.7+.15*Math.sin(g*3+m)-m*.12}):i.type==="surfer"||i.type==="board"||i.type==="log"||i.type==="debris"?(r.tilt.position.y=.06*Math.sin(g*2.5),i.type!=="log"&&(r.b.rotation.x=.06*Math.sin(g*2))):i.type==="buoy"&&(r.b.children[0].rotation.z=Math.sin(g*3)*.12)}var hn,Go,Bc,xm,vn,zM,me,_m,kc,zc=sn(()=>{li();qr();hn={weed:{n:"\uD574\uCD08",hit:"\uD574\uCD08\uC5D0 \uAC78\uB838\uC5B4\uC694!",cost:8,r:1.3,len:2.2,lo:.25,hi:.6,slow:4,tilt:1,col:"#ffd23f"},debris:{n:"\uBD80\uC720\uBB3C",hit:"\uBD80\uC720\uBB3C\uC5D0 \uAC78\uB838\uC5B4\uC694!",cost:8,r:1.15,len:1.6,lo:.25,hi:.65,slow:4,tilt:1,col:"#ffd23f"},jelly:{n:"\uD574\uD30C\uB9AC",hit:"\uD574\uD30C\uB9AC\uC5D0 \uC3D8\uC600\uC5B4\uC694!",cost:12,r:1,len:1.2,lo:.25,hi:.68,slow:5,sting:1,tilt:.6,col:"#ff5fd2"},buoy:{n:"\uBD80\uD45C",hit:"\uBD80\uD45C \uCDA9\uB3CC!",cost:15,r:.85,len:1,lo:.25,hi:.7,slow:5,hard:1,tilt:.2,col:"#ff8a2a"},log:{n:"\uC720\uBAA9",hit:"\uD1B5\uB098\uBB34 \uCDA9\uB3CC!",cost:15,r:1.35,len:1,lo:.25,hi:.65,slow:5,hard:1,tilt:1,drift:.5,col:"#ff8a2a"},surfer:{n:"\uC11C\uD37C",hit:"\uB2E4\uB978 \uC11C\uD37C\uC640 \uCDA9\uB3CC!",cost:20,r:1,len:1.3,lo:.22,hi:.55,slow:6,hard:1,tilt:.4,drift:.8,col:"#ff5a3c"},board:{n:"\uBCF4\uB514\uBCF4\uB354",hit:"\uBCF4\uB514\uBCF4\uB354\uC640 \uCDA9\uB3CC!",cost:20,r:.95,len:1.2,lo:.25,hi:.6,slow:6,hard:1,tilt:.9,drift:1,col:"#ff5a3c"},rock:{n:"\uBC14\uC704",hit:"\uBC14\uC704\uC5D0 \uBD80\uB52A\uD614\uC5B4\uC694!",cost:30,r:1.25,len:1.4,lo:.12,hi:.32,slow:8,hard:2,tilt:0,col:"#ff2b2b"}},Go={waikiki:{gap:320,w:{weed:4,buoy:3,surfer:1.5}},bondi:{gap:210,w:{buoy:3,weed:2,surfer:2,board:2,jelly:1.5}},uluwatu:{gap:170,w:{surfer:2.5,jelly:2.5,log:2,debris:1.5,rock:1.2}},pipeline:{gap:120,w:{rock:1.6,surfer:2,board:2,log:2,jelly:1.5}},teahupoo:{gap:105,w:{rock:1.8,log:2.5,board:2,debris:2,jelly:1.5}},nazare:{gap:90,w:{rock:2,log:2.5,debris:2.5,buoy:2,jelly:1.5}}};Bc=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},xm=i=>1-Bc(70,290,i),vn=(i,t={})=>new be({color:i,roughness:.55,...t}),zM={box:new Cs(1,1,1),sph:new Ci(.5,14,10),cyl:new os(.5,.5,1,12),cone:new Br(.5,1,8),dome:new Ci(.5,16,8,0,Math.PI*2,0,Math.PI/2)},me=(i,t,e,n,s,r,o,a,c,l=0,h=0,u=0)=>{let d=new Ht(zM[t],e);return d.position.set(n,s,r),d.scale.set(o,a,c),d.rotation.set(l,h,u),i.add(d),d};_m={};kc=class{constructor(t,e){this.cf=t,this.hw=e;let n=this.N=48,s=this.C=7;this.pos=new Float32Array(n*s*3),this.uv=new Float32Array(n*s*3);let r=[];for(let a=0;a<n-1;a++)for(let c=0;c<s-1;c++){let l=a*s+c;r.push(l,l+1,l+s,l+1,l+s+1,l+s)}let o=new le;o.setAttribute("position",new ce(this.pos,3).setUsage(Ni)),o.setAttribute("aU",new ce(this.uv,3).setUsage(Ni)),o.setIndex(r),this.U={uT:{value:0},uOn:{value:0}},this.mesh=new Ht(o,new Pe({transparent:!0,depthWrite:!1,side:Me,uniforms:this.U,vertexShader:"attribute vec3 aU; varying vec3 vU; void main(){vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uT,uOn; varying vec3 vU; void main(){ float e=abs(vU.x); float edge=smoothstep(0.92,0.97,e);float c=fract((vU.y+e*1.8)/6.0 - uT*0.6); float ch=smoothstep(0.0,0.04,c)*(1.0-smoothstep(0.16,0.22,c))*(1.0-smoothstep(0.45,0.7,e));float a=(0.07+0.08*uOn+edge*0.55+ch*(0.32+0.25*uOn))*vU.z; vec3 col=mix(vec3(0.25,1.0,0.45),vec3(0.75,1.0,0.7),max(edge,ch));gl_FragColor=vec4(col,clamp(a,0.,1.));}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.visible=!1}update(t){if(this.mesh.visible=t.state!=="wipe"&&!t.ended,!this.mesh.visible)return;this.U.uT.value=t.time,this.U.uOn.value+=((t.inSweet?1:0)-this.U.uOn.value)*.15;let e=Math.floor(t.d/2)*2,n=1-Bc(0,.3,t.tubeK);for(let r=0;r<this.N;r++){let o=e-10+r*2.5,a=o-t.d,c=Ui(o,_m),l=xm(a),h=this.cf(o),u=t.course.at(o).K,d=t.course.at(o+25).K,f=n*(u.tube||d.tube?0:1)*Bc(-8,0,a)*(1-Bc(50,105,a))*(1-Math.min(1,c.F*2));for(let g=0;g<this.C;g++){let x=g/(this.C-1)*2-1,m=In(h+x*this.hw,c),p=Fs(m,c)*l,M=Math.hypot(1,p),_=(r*this.C+g)*3;this.pos[_]=m+p/M*.1,this.pos[_+1]=Oe(m,c)*l+.1/M,this.pos[_+2]=-a,this.uv[_]=x,this.uv[_+1]=o%600,this.uv[_+2]=f*.85}}let s=this.mesh.geometry.attributes;s.position.needsUpdate=s.aU.needsUpdate=!0}}});var Hc,ym=sn(()=>{li();Hc=class extends Rc{constructor(t){super(t),this.type=Rn}parse(t){let o=function(A,b){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},u=function(A,b,y){b=b||1024;let D=A.pos,F=-1,N=0,H="",k=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));for(;0>(F=k.indexOf(`
`))&&N<b&&D<A.byteLength;)H+=k,N+=k.length,D+=128,k+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));return-1<F?(y!==!1&&(A.pos+=N+F+1),H+k.slice(0,F)):!1},d=function(A){let b=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,k;for((A.pos>=A.byteLength||!(H=u(A)))&&o(1,"no header found"),(k=H.match(b))||o(3,"bad initial token"),N.valid|=1,N.programtype=k[1],N.string+=H+`
`;H=u(A),H!==!1;){if(N.string+=H+`
`,H.charAt(0)==="#"){N.comments+=H+`
`;continue}if((k=H.match(y))&&(N.gamma=parseFloat(k[1])),(k=H.match(P))&&(N.exposure=parseFloat(k[1])),(k=H.match(D))&&(N.valid|=2,N.format=k[1]),(k=H.match(F))&&(N.valid|=4,N.height=parseInt(k[1],10),N.width=parseInt(k[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||o(3,"missing format specifier"),N.valid&4||o(3,"missing image size specifier"),N},f=function(A,b,y){let P=b;if(P<8||P>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);P!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*b*y);D.length||o(4,"unable to allocate buffer space");let F=0,N=0,H=4*P,k=new Uint8Array(4),Q=new Uint8Array(H),W=y;for(;W>0&&N<A.byteLength;){N+4>A.byteLength&&o(1),k[0]=A[N++],k[1]=A[N++],k[2]=A[N++],k[3]=A[N++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=P)&&o(3,"bad rgbe scanline format");let rt=0,ht;for(;rt<H&&N<A.byteLength;){ht=A[N++];let Pt=ht>128;if(Pt&&(ht-=128),(ht===0||rt+ht>H)&&o(3,"bad scanline data"),Pt){let qt=A[N++];for(let Y=0;Y<ht;Y++)Q[rt++]=qt}else Q.set(A.subarray(N,N+ht),rt),rt+=ht,N+=ht}let yt=P;for(let Pt=0;Pt<yt;Pt++){let qt=0;D[F]=Q[Pt+qt],qt+=P,D[F+1]=Q[Pt+qt],qt+=P,D[F+2]=Q[Pt+qt],qt+=P,D[F+3]=Q[Pt+qt],F+=4}W--}return D},g=function(A,b,y,P){let D=A[b+3],F=Math.pow(2,D-128)/255;y[P+0]=A[b+0]*F,y[P+1]=A[b+1]*F,y[P+2]=A[b+2]*F,y[P+3]=1},x=function(A,b,y,P){let D=A[b+3],F=Math.pow(2,D-128)/255;y[P+0]=Us.toHalfFloat(Math.min(A[b+0]*F,65504)),y[P+1]=Us.toHalfFloat(Math.min(A[b+1]*F,65504)),y[P+2]=Us.toHalfFloat(Math.min(A[b+2]*F,65504)),y[P+3]=Us.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let p=d(m),M=p.width,_=p.height,v=f(m.subarray(m.pos),M,_),C,E,T;switch(this.type){case an:T=v.length/4;let A=new Float32Array(T*4);for(let y=0;y<T;y++)g(v,y*4,A,y*4);C=A,E=an;break;case Rn:T=v.length/4;let b=new Uint16Array(T*4);for(let y=0;y<T;y++)x(v,y*4,b,y*4);C=b,E=Rn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:_,data:C,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(t){return this.type=t,this}load(t,e,n,s){function r(o,a){switch(o.type){case an:case Rn:o.colorSpace=Fe,o.minFilter=Ce,o.magFilter=Ce,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,r,n,s)}}});function Wc(i){let s=[],r=[],o=[];for(let f=0;f<=28;f++){let g=f/28,x=.27*Math.pow(Math.sin(Math.PI*Math.min(1,.12+g*.88)),.55)*(g<.05?.8:1)*(f===28?.02:1)*(1-.1*g),m=.034*Math.sin(Math.PI*(.08+g*.9)),p=.13*Math.pow(Math.max(0,g-.55)/.45,2)+.05*Math.pow(Math.max(0,.3-g)/.3,2);for(let M=0;M<=20;M++){let _=M/20*Math.PI*2,v=Math.cos(_),C=Math.sin(_);s.push(v*x,p+Math.sign(C)*Math.pow(Math.abs(C),.6)*m,2/2-g*2),r.push(.5+v*x/.56,g)}}for(let f=0;f<28;f++)for(let g=0;g<20;g++){let x=f*21+g;o.push(x,x+20+1,x+1,x+1,x+20+1,x+20+2)}let a=new le;a.setAttribute("position",new Vt(s,3)),a.setAttribute("uv",new Vt(r,2)),a.setIndex(o),a.computeVertexNormals();let c=document.createElement("canvas");c.width=256,c.height=1024;let l=c.getContext("2d");l.fillStyle="#f4f1ea",l.fillRect(0,0,256,1024),l.fillStyle=i[0],l.fillRect(0,0,256,330),l.fillStyle=i[1],l.beginPath(),l.moveTo(0,330),l.lineTo(256,250),l.lineTo(256,420),l.lineTo(0,500),l.fill(),l.fillStyle=i[2],l.fillRect(0,530,256,18),l.fillRect(0,566,256,8),l.fillStyle="#6b4a2c",l.fillRect(126,0,4,1024),l.fillStyle="#222831",l.fillRect(60,800,136,190);let h=new oi(c);h.colorSpace=xe,h.anisotropy=8;let u=new Ht(a,new be({map:h,roughness:.25,side:Me}));u.castShadow=!0;let d=new Ht(new Br(.05,.13,4),new be({color:2236962}));return d.scale.set(.2,1,1.4),d.rotation.x=Math.PI,d.position.set(0,-.05,.8),u.add(d),u}function zu(i){let t=new Ec(1,5),e=t.attributes.position,n=new I,s=(c,l,h)=>Math.sin(c*2.1+i)*Math.cos(l*1.7+i*2)+Math.sin(h*2.9+c*1.3+i);for(let c=0;c<e.count;c++){n.fromBufferAttribute(e,c);let l=1+.22*s(n.x,n.y,n.z)+.08*s(n.x*3.1,n.y*3.3,n.z*2.7)+.03*s(n.x*9,n.y*8,n.z*7);n.multiplyScalar(l),e.setXYZ(c,n.x,n.y,n.z)}t.deleteAttribute("normal"),t.computeVertexNormals();let r=t.attributes.normal,o=new Map,a=c=>e.getX(c).toFixed(3)+e.getY(c).toFixed(3)+e.getZ(c).toFixed(3);for(let c=0;c<e.count;c++){let l=a(c),h=o.get(l);h||o.set(l,h=[0,0,0]),h[0]+=r.getX(c),h[1]+=r.getY(c),h[2]+=r.getZ(c)}for(let c=0;c<e.count;c++){let l=o.get(a(c));n.set(...l).normalize(),r.setXYZ(c,n.x,n.y,n.z)}return t}function Mm(i){let t={rock:[],buoy:[],coin:[],energy:[]},e=new be({map:i.rock,roughness:.55,bumpMap:i.rock,bumpScale:2});e.map.repeat.set(2,2);let n=[zu(1),zu(4),zu(9)],s=new kr(.8,1.8,40,1);s.rotateX(-Math.PI/2);let r=new Pe({transparent:!0,depthWrite:!1,uniforms:{uF:{value:i.foam},uT:{value:0}},side:Me,vertexShader:"varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uF;uniform float uT;varying vec3 vP;void main(){float r=(length(vP.xz)-0.8);float f=texture2D(uF,vP.xz*0.5+uT*0.1).r;float a=smoothstep(0.2,0.6,f+(1.-r)*0.6-0.1)*(1.-smoothstep(0.3,1.,r));gl_FragColor=vec4(0.95,0.98,1.,a);}"}),o=new os(.36,.36,.07,32);o.rotateX(Math.PI/2);let a=new ko(.27,.025,8,28),c=new be({color:16761402,metalness:.9,roughness:.25,emissive:6963712,emissiveIntensity:.8}),l=document.createElement("canvas");l.width=l.height=64;let h=l.getContext("2d"),u=h.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"rgba(255,220,120,.55)"),u.addColorStop(1,"rgba(255,200,80,0)"),h.fillStyle=u,h.fillRect(0,0,64,64);let d=new rs({map:new oi(l),blending:wo,depthWrite:!1,transparent:!0}),f=[[0,-.5],[.45,-.4],[.55,0],[.5,.25],[.28,.5],[.12,1.5],[.16,1.6],[.1,1.8],[0,1.85]].map(D=>new tt(...D)),g=new bc(f,24),x=new be({color:14831900,roughness:.4}),m=new os(.2,.25,.3,20),p=new be({color:15921906,roughness:.4}),M=new Ci(.12,12,8),_=new be({color:16768341,emissive:16755200}),v=new Uo([[.15,.65],[-.35,-.08],[-.02,-.08],[-.15,-.65],[.35,.12],[.03,.12]].map(D=>new tt(...D))),C=new wc(v,{depth:.18,bevelEnabled:!1});C.translate(0,0,-.09);let E=new be({color:8257386,emissive:2872890,emissiveIntensity:1.3,roughness:.3}),T=new ko(.78,.06,8,36),A=new rs({map:d.map,color:4259712,blending:wo,depthWrite:!1,transparent:!0});function b(D,F){let N=new se;if(D==="rock"){let H=new Ht(n[F%3],e);H.scale.set(1.1,1.3,1.2),H.rotation.y=F,N.add(H);let k=new Ht(s,r);N.add(k)}if(D==="buoy"){let H=new Ht(g,x),k=new Ht(m,p);k.position.y=.85;let Q=new Ht(M,_);Q.position.y=1.9;let W=new se;W.add(H,k,Q),N.add(W);let rt=new Ht(s,r);rt.scale.setScalar(.55),N.add(rt)}if(D==="coin"){let H=new se;H.add(new Ht(o,c));for(let Q of[-.04,.04]){let W=new Ht(a,c);W.position.z=Q,H.add(W)}N.add(H);let k=new Ps(d);k.scale.setScalar(1.5),N.add(k)}if(D==="energy"){let H=new se;H.add(new Ht(C,E),new Ht(T,E)),N.add(H);let k=new Ps(A);k.scale.setScalar(3),N.add(k)}return N}let y=0,P=vm(b);for(let D in hn)t[D]=[];return{ringM:r,get(D){let F=t[D].pop()||(hn[D]?P(D,y++):b(D,y++));return F.userData.type=D,F.visible=!0,F.scale.setScalar(1),F},put(D){D.visible=!1,D.removeFromParent(),t[D.userData.type].push(D)}}}function bm(i){let t=new se,e={},n=new ci,s=null,r=(o,a,c,l,h,u)=>{let f=Math.PI/180,g=a*f*2200,x=g/l*h,m=32,p=[],M=[],_=[];for(let E=0;E<=m;E++){let T=E/m,A=(c+(T-.5)*a)*f,b=Math.sin(A)*2200,y=-Math.cos(A)*2200,P=u?1-T:T;if(p.push(b,-x*.04-6,y,b,x,y),M.push(P,.01,P,1),E<m){let D=E*2;_.push(D,D+1,D+2,D+1,D+3,D+2)}}let v=new le;v.setAttribute("position",new Vt(p,3)),v.setAttribute("uv",new Vt(M,2)),v.setIndex(_);let C=new Ht(v,o);return C.frustumCulled=!1,C};return{group:t,set(o){for(let d in e)e[d].visible=!1;if(s=o.id,e[o.id]){e[o.id].visible=!0;return}let a=e[o.id]=new se;t.add(a);let[c,l,h,u]=GM[o.id];n.load("assets/b_"+o.id+".webp",d=>{d.colorSpace=xe;let f=d.image.width/d.image.height,g=new Pe({transparent:!0,depthWrite:!1,side:Me,uniforms:{map:{value:d},HOR:i.U.HOR,uHaze:{value:u},uTint:{value:new I(...o.light)}},vertexShader:"varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map; uniform vec3 HOR,uTint; uniform float uHaze; varying vec2 vU; void main(){ vec4 c=texture2D(map,vU); float f=smoothstep(0.0,0.12,vU.y); vec3 col=mix(HOR,c.rgb*mix(vec3(1.),uTint,0.5),f*(1.-uHaze)); gl_FragColor=vec4(col,c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});a.add(r(g,c*.75,l+c*.85,f,h*.8,!0),r(g,c,l,f,h,!1),r(g,c*.7,l-c*.9,f,h*.7,!0))})}}}var Vc,Gc,GM,Hu=sn(()=>{li();qr();zc();Vc=class{constructor(t=2400){this.max=t,this.cap=t,this.i=0,this.pos=new Float32Array(t*3).fill(-999),this.vel=new Float32Array(t*3),this.dat=new Float32Array(t*2),this.life=new Float32Array(t),this.age=new Float32Array(t),this.st=new Float32Array(t*3);let e=new le;e.setAttribute("position",new ce(this.pos,3).setUsage(Ni)),e.setAttribute("aD",new ce(this.dat,2).setUsage(Ni)),this.mat=new Pe({transparent:!0,depthWrite:!1,uniforms:{uK:{value:500},uLight:{value:new I(1,1,1)}},vertexShader:"attribute vec2 aD; uniform float uK; varying float vA; varying float vS; void main(){vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=min(160.,aD.x*uK/max(-mv.z,0.5)); vA=aD.y*smoothstep(0.8,3.0,-mv.z); vS=fract(float(gl_VertexID)*0.618);}",fragmentShader:`uniform vec3 uLight; varying float vA,vS; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c)*2.; if(r>1.) discard; float n=0.75+0.25*sin(c.x*14.+vS*20.)*sin(c.y*13.+vS*9.);
        float a=pow(1.-r,1.6)*vA*n; gl_FragColor=vec4(vec3(1.0,1.04,1.08)*(0.85+0.3*(0.5-gl_PointCoord.y))*uLight,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),this.points=new Or(e,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(t,e,n,s,r,o,a,c,l=.8,h=1.5,u=9){let d=this.i;this.i=(this.i+1)%this.cap;let f=this.pos,g=this.vel,x=d*3;f[x]=t,f[x+1]=e,f[x+2]=n,g[x]=s,g[x+1]=r,g[x+2]=o,this.life[d]=c,this.age[d]=0,this.st[x]=a,this.st[x+1]=l,this.st[x+2]=u}burst(t,e,n=6,s=0){e=Math.round(e*this.cap/this.max);for(let r=0;r<e;r++){let o=Math.random()*6.283,a=Math.random()*n,c=(.4+Math.random())*n;this.emit(t.x+(Math.random()-.5),t.y,t.z+(Math.random()-.5),Math.cos(o)*a*.7,c,Math.sin(o)*a*.7+s,.15+Math.random()*.6,.6+Math.random()*.8,.55+Math.random()*.4)}}update(t,e){let n=this.pos,s=this.vel,r=this.dat;for(let a=0;a<this.max;a++){if(this.life[a]<=0)continue;let c=a*3;this.age[a]+=t;let l=this.age[a]/this.life[a];if(l>=1){this.life[a]=0,n[c+1]=-999,r[a*2+1]=0;continue}s[c+1]-=this.st[c+2]*t;let h=Math.exp(-1.2*t);s[c]*=h,s[c+2]*=h,n[c]+=s[c]*t,n[c+1]+=s[c+1]*t,n[c+2]+=s[c+2]*t+e,r[a*2]=this.st[c]*(.6+1.4*l),r[a*2+1]=this.st[c+1]*(1-l)*Math.min(1,l*8)}let o=this.points.geometry;o.attributes.position.needsUpdate=!0,o.attributes.aD.needsUpdate=!0}clear(){this.life.fill(0),this.pos.fill(-999),this.dat.fill(0)}},Gc=class{constructor(t,e=60){this.n=e,this.pts=[],this.acc=0;let n=new le;this.pos=new Float32Array(e*6),this.uv=new Float32Array(e*4),this.al=new Float32Array(e*2),n.setAttribute("position",new ce(this.pos,3).setUsage(Ni)),n.setAttribute("aU",new ce(this.uv,2).setUsage(Ni)),n.setAttribute("aA",new ce(this.al,1).setUsage(Ni));let s=[];for(let r=0;r<e-1;r++){let o=r*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}n.setIndex(s),this.mesh=new Ht(n,new Pe({transparent:!0,depthWrite:!1,side:Me,uniforms:{uF:{value:t}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec2 aU; attribute float aA; varying vec2 vU; varying float vA; void main(){vU=aU;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uF; varying vec2 vU; varying float vA; void main(){ float e=1.-abs(vU.x*2.-1.); vec4 f=texture2D(uF,vU*vec2(0.5,0.25)); float a=smoothstep(0.35,0.95,e*0.6+f.r*0.7+f.g*0.3-0.3)*vA*smoothstep(0.,0.4,e);
      gl_FragColor=vec4(1.05,1.1,1.15,a*0.7);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}clear(){this.pts=[]}update(t,e,n,s,r){if(this.acc+=t,!this.pts.length||this.acc>.03)this.acc=0,this.pts.unshift({d:e,s:n,on:s?1:0,w:r,t:0}),this.pts.length>this.n&&this.pts.pop();else{let a=this.pts[0];a.d=e,a.s=n,a.on=s?1:0}for(let a=0;a<this.n;a++){let c=this.pts[Math.min(a,this.pts.length-1)];a<this.pts.length&&(c.t+=t);let l=c.t/1.6,h=.13+c.t*.4+c.w*.2,u=e-c.d;for(let d=0;d<2;d++){let f=In(c.s-c.t*.6+(d?h:-h)),g=(a*2+d)*3;this.pos[g]=f+.03,this.pos[g+1]=Oe(f)+.05,this.pos[g+2]=u,this.uv[(a*2+d)*2]=d,this.uv[(a*2+d)*2+1]=c.d%1e3,this.al[a*2+d]=c.on*Math.max(0,1-l)*(a>=this.pts.length?0:1)}}let o=this.mesh.geometry.attributes;o.position.needsUpdate=o.aU.needsUpdate=o.aA.needsUpdate=!0}};GM={waikiki:[80,-2,1.25,.12],bondi:[85,16,1.2,.15],uluwatu:[80,22,.95,.15],pipeline:[85,16,1.15,.12],teahupoo:[90,14,1.25,.12],nazare:[90,18,1.4,.2]}});function Vu(i,t){if(t===Zp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Ho||t===Nc){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===Ho)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Sm=sn(()=>{li()});function WM(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function YM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Os(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Fi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function KM(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ZM(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function JM(i){let t,e=i.extensions&&i.extensions[$t.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xu(e.attributes):t=i.indices+":"+Xu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Xu(i.targets[n]);return t}function Xu(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function gd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $M(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function QM(i,t,e){let n=t.attributes,s=new On;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=gd(Yr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=gd(Yr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Am(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=md[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Qt.workingColorSpace!==Fe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qt.workingColorSpace}" not supported.`),Fi(i,t),QM(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?KM(i,t.targets,e):i})}var Xc,$t,qu,Yu,Ku,Zu,Ju,$u,ju,Qu,td,ed,nd,id,sd,rd,od,ad,cd,ld,Rm,Wo,wm,hd,ud,dd,fd,qc,XM,pd,Hn,Yr,Em,Tm,Gu,md,us,qM,Wu,jM,xd,Cm=sn(()=>{li();Sm();Xc=class extends ai{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Zu(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new sd(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new cd(e)}),this.register(function(e){return new ld(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=hs.extractUrlBase(t);o=hs.resolveURL(l,this.path)}else o=hs.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new zr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Rm){try{o[$t.KHR_BINARY_GLTF]=new hd(t)}catch(u){s&&s(u);return}r=JSON.parse(o[$t.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new xd(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case $t.KHR_MATERIALS_UNLIT:o[u]=new Yu;break;case $t.KHR_DRACO_MESH_COMPRESSION:o[u]=new ud(r,this.dracoLoader);break;case $t.KHR_TEXTURE_TRANSFORM:o[u]=new dd;break;case $t.KHR_MESH_QUANTIZATION:o[u]=new fd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};$t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(t){this.parser=t,this.name=$t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new It(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Fe);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Di(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pc(h),l.distance=u;break;case"spot":l=new Ic(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Fi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Yu=class{constructor(){this.name=$t.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(t,e,n){let s=[];t.color=new It(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Fe),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,xe))}return Promise.all(s)}},Ku=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Zu=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}},Ju=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},$u=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ju=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new It(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Fe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,xe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qu=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},td=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new It().setRGB(a[0],a[1],a[2],Fe),Promise.all(r)}},ed=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nd=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new It().setRGB(a[0],a[1],a[2],Fe),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,xe)),Promise.all(r)}},id=class{constructor(t){this.parser=t,this.name=$t.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},sd=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rd=class{constructor(t){this.parser=t,this.name=$t.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},od=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},ad=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},cd=class{constructor(t){this.name=$t.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},ld=class{constructor(t){this.name=$t.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let x=new Nt,m=new I,p=new je,M=new I(1,1,1),_=new dc(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&M.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(m,p,M));for(let v in c)if(v==="_COLOR_0"){let C=c[v];_.instanceColor=new Ds(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Ee.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Rm="glTF",Wo=12,wm={JSON:1313821514,BIN:5130562},hd=class{constructor(t){this.name=$t.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Rm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Wo,r=new DataView(t,Wo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===wm.JSON){let l=new Uint8Array(t,Wo+o,a);this.content=n.decode(l)}else if(c===wm.BIN){let l=Wo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ud=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$t.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=md[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=md[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=Yr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(f)},a,l,Fe,d)})})}},dd=class{constructor(){this.name=$t.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},fd=class{constructor(){this.name=$t.KHR_MESH_QUANTIZATION}},qc=class extends as{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,g=t*l,x=g-l,m=-2*f+3*d,p=f-d,M=1-m,_=p-d+u;for(let v=0;v!==a;v++){let C=o[x+v+a],E=o[x+v+c]*h,T=o[g+v+a],A=o[g+v]*h;r[v]=M*C+_*E+m*T+p*A}return r}},XM=new je,pd=class extends qc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return XM.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Em={9728:$e,9729:Ce,9984:Su,9985:xo,9986:gr,9987:$n},Tm={33071:Jn,33648:To,10497:ri},Gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qM={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};jM=new Nt,xd=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new WM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ci(this.options.manager):this.textureLoader=new Lc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Os(r,a,s),Fi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[$t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(hs.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Gu[s.type],a=Yr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ce(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Gu[s.type],l=Yr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=e.cache.get(M);_||(x=new l(a,p*f,s.count*f/h),_=new Ur(x,f/h),e.cache.add(M,_)),m=new Is(_,c,d%f/h,g)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),m=new ce(x,c,g);if(s.sparse!==void 0){let p=Gu.SCALAR,M=Yr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,C=new M(o[1],_,s.sparse.count*p),E=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new ce(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=C.length;T<A;T++){let b=C[T];if(m.setX(b,E[T*c]),c>=2&&m.setY(b,E[T*c+1]),c>=3&&m.setZ(b,E[T*c+2]),c>=4&&m.setW(b,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Em[d.magFilter]||Ce,h.minFilter=Em[d.minFilter]||$n,h.wrapS=Tm[d.wrapS]||ri,h.wrapT=Tm[d.wrapT]||ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$e&&h.minFilter!==Ce,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){let m=new We(x);m.needsUpdate=!0,d(m)}),e.load(hs.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Fi(u,o),u.userData.mimeType=o.mimeType||$M(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Do,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Lo,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return be}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[$t.KHR_MATERIALS_UNLIT]){let u=s[$t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new It(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Fe),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,xe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Me);let h=r.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==cn&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==cn&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==cn){let u=r.emissiveFactor;a.emissive=new It().setRGB(u[0],u[1],u[2],Fe)}return r.emissiveTexture!==void 0&&o!==cn&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,xe)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Fi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Os(s,u,r),u})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[$t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Am(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=JM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[$t.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Am(new le,l,e),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?YM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,M=l[f];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new hc(x,M):new Ht(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=Vu(p.geometry,Nc):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=Vu(p.geometry,Ho));else if(m.mode===Hn.LINES)p=new mc(x,M);else if(m.mode===Hn.LINE_STRIP)p=new Fr(x,M);else if(m.mode===Hn.LINE_LOOP)p=new gc(x,M);else if(m.mode===Hn.POINTS)p=new Or(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ZM(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Fi(p,r),m.extensions&&Os(s,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Os(s,u[0],r),u[0];let d=new se;r.extensions&&Os(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ie(Vr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Dr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Fi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Nt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new uc(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let M=0,_=d.length;M<_;M++){let v=d[M],C=f[M],E=g[M],T=x[M],A=m[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let b=n._createAnimationTracks(v,C,E,T,A);if(b)for(let y=0;y<b.length;y++)p.push(b[y])}return new Ac(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,jM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Po:l.length>1?h=new se:l.length===1?h=l[0]:h=new Ee,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Fi(h,r),r.extensions&&Os(n,h,r),r.matrix!==void 0){let u=new Nt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new se;n.name&&(r.name=s.createUniqueName(n.name)),Fi(r,n),n.extensions&&Os(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof xn||d instanceof We)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];us[r.path]===us.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(us[r.path]){case us.weights:l=Ii;break;case us.rotation:l=Pi;break;case us.position:case us.scale:l=Li;break;default:n.itemSize===1?l=Ii:l=Li;break}let h=s.interpolation!==void 0?qM[s.interpolation]:Cr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+us[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=gd(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Pi?pd:qc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Im(i){let t=new Map,e=new Map,n=i.clone();return Pm(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Pm(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Pm(i.children[n],t.children[n],e)}var Lm=sn(()=>{});function eb(i,t,e,n){let s=new be({map:t,roughness:.5,metalness:0});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1; varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position; vArm=uv1; vRestN=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+tb).replace("#include <map_fragment>",`#include <map_fragment>
      vec3 gcol; float gr,gb; float gd=garment(gcol,gr,gb); float gm=aa(gd); if(isShell){ if(gd>0.0) discard; gm=1.0; }
      float weave=vn(vRest*700.0)*0.5+vn(vRest*260.0)*0.5;
      float folds=vn(vRest*vec3(18.,45.,18.));
      gcol*=0.93+0.1*weave+0.1*(folds-0.5);
      // ambient occlusion-ish contact near garment edge
      diffuseColor.rgb*=1.0-0.25*(1.0-smoothstep(0.0,0.012,gd))*(1.0-gm);
      diffuseColor.rgb=mix(diffuseColor.rgb,gcol,gm);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
float faceK=uEye>0.0?1.0-smoothstep(0.75,1.25,length(vec2(vRest.x/0.075,(vRest.y-uEye+0.02)/0.11))):0.0; faceK*=smoothstep(uSh.z,uSh.z+0.06,vRest.z); roughnessFactor=mix((uEye>0.0?0.66:0.52)+0.08*(weave-0.5),gr+0.1*(folds-0.5),gm);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.0,0.55,0.4)*0.07*(1.0-gm);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*uSoft,faceK*0.6);
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},n&&(s.defines={SHELL:1}),s.customProgramCacheKey=()=>"surfbody"+(n?1:0),s}async function Um(i,t){let e=new Xc,[n,s]=await Promise.all([e.parseAsync(i,""),new ci().loadAsync(t)]);s.flipY=!1,s.colorSpace=xe,s.anisotropy=8;let o=n.scene.children[0].userData;return{scene:n.scene,tex:s,L:o}}function Nm(i,t,e){let n=ib.copy(e).addScaledVector(t,-e.dot(t));n.lengthSq()<1e-6&&n.set(1,0,0).addScaledVector(t,-t.x),n.normalize(),Dm.crossVectors(n,t),i.makeBasis(t,n,Dm)}function Fm(i,t,e){if(e<=0)return i;if(e>=1)return t;let n={...i};for(let s in i)Array.isArray(i[s])&&t[s]?n[s]=i[s].map((r,o)=>r+((t[s][o]??0)-r)*e):typeof i[s]=="number"&&t[s]!=null&&(n[s]=i[s]+(t[s]-i[s])*e);return n}function Kc(i,t){let e=Math.sin(i*1.7),n=Math.sin(i*.8);return t?{hip:[.03+.006*n,.985+.002*e,0],hr:[0,-.12,.07],sp:[-.03+.01*e,.14,-.1],hd:[.04,.06-.06*Math.sin(i*.5),.08],fL:[.06,0,0,.15],fR:[-.09,0,.08,-.1,0],kL:[.1,0,1],kR:[.1,0,1],hL:[.07,-.56,.08],hR:[.06,-.555,.1],eL:[.4,0,-1],eR:[.4,0,-1],pL:[-1,0,-.25],pR:[-1,0,-.25],curl:.4,hang:!0}:{hip:[.015+.008*n,.985+.002*e,0],hr:[0,0,.035],sp:[-.02+.01*e,0,-.045],hd:[.02,-.08*Math.sin(i*.5),.03],fL:[t?.09:.13,0,.03,.15],fR:[t?-.1:-.13,0,-.02,-.2],kL:[.15,0,1],kR:[-.15,0,1],hL:[t?.1:.07,-.56,.07],hR:[t?.1:.07,-.56,.07],eL:[.4,0,-1],eR:[.4,0,-1],pL:[-1,0,-.25],pR:[-1,0,-.25],curl:.45,hang:!0}}function Om(i,t,e,n=0){let s=Math.sin(i*2.3),r=Math.sin(i*3.1+1);return{hip:[0,.8-.16*e+.006*s,-.07-.05*e+t*.08],hr:[.2+.2*e+t*.25,.55,0],sp:[.22+.15*e+t*.2,.35,-t*.1+.03*s],hd:[-.28-.22*e-t*.3,.55,.1],fL:[.29,0,0,.35],fR:[-.27,0,0,.1],kL:[.75,0,1],kR:[.35,0,1],hL:[.4,-.16+.04*r+t*.1,.22],hR:[.36,-.24+.04*s-t*.12,.12],eL:[.3,-1,-.3],eR:[.4,-1,-.3],pL:[0,-1,0],pR:[0,-1,0],curl:.3}}function Bm(i){let t=Math.sin(i*9),e=Math.cos(i*7);return{hip:[0,.9,0],hr:[-.3,.3,.2],sp:[-.3,.2*t,.1],hd:[.3,.3,0],fL:[.35,.2+.1*t,.25,.3,.4],fR:[-.3,.3-.1*t,-.1,-.3,.5],kL:[.5,0,1],kR:[-.5,0,1],hL:[.4,.25*t,.15],hR:[.42,-.25*e,.2],eL:[.3,-1,0],eR:[.3,-1,0],pL:[0,0,1],pR:[0,0,1],curl:.1}}var tb,_n,Md,Yc,nb,ib,Dm,ds,sb,vd,_d,yd,Qe,Vn,bd=sn(()=>{li();Cm();Lm();tb=`varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;
uniform vec4 uA; // apex xyz, crotch
uniform vec4 uB; // hips, knee, neck, shoulderX
uniform vec4 uC; // hipx, hipy, ankle, fem
uniform vec4 uSh; // shoulder y z, zc, style
uniform vec3 uC1,uC2,uC3; uniform float uSil; uniform float uMode; uniform float uPat; uniform float uEye; uniform float uSoft;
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
    float legc=uC.x+max(0.0,uC.y-y)*0.1;
    float side=mix(legc+0.045, sx*0.66+0.025*cos(yy*7.0), smoothstep(cr-0.05,hips+0.08,y))-x;
    float yoke=(apy+0.085)-x*0.45-(y);
    if(uC.w>0.5) yoke=(spring?(apy-0.045+2.6*x*x):(apy+0.075-2.2*x*x)) - y;
    yoke-= (1.0-front)*0.03;
    vec3 bc=uC2;
    bc=mix(bc,uC2*0.5,aa(side));
    float stripe=aa(abs(side-0.014)-0.006)*step(y,apy);
    bc=mix(bc,uC1,stripe);
    bc=mix(bc,uC3,line(yoke-0.012,0.0025));
    bc=mix(bc,uC1,aa(yoke));
    float kp=aa(length(vec2((x-(uC.x+0.04)),(y-knee)*0.55))-0.045)*front;
    if(!spring) bc=mix(bc,uC2*0.5,kp);
    bc=mix(bc,vec3(0.02),aa(x-0.003)*(1.0-front)*step(apy,y));
    float top=vRestN.y+abs(vRestN.x)*0.6;
    float ay=(apy+0.085)-x*0.45-y-(1.0-front)*0.03; vec3 acol=mix(uC2,uC1,aa(min(ay,(mix(t*0.26-0.02,1.0,1.0-smoothstep(-0.2,0.6,top))))));
    if(uC.w>0.5) acol=spring?uC1:mix(uC2,uC1,aa(t*0.26-0.09));
    if(!(uC.w>0.5&&!spring)) acol=mix(acol,uC3,aa(abs(t-sleeve+(uC.w>0.5?0.07:0.2))-(uC.w>0.5?0.08:0.035)));
    col=mix(acol,bc,bodyP);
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
    float v=uMode; vec2 q=vec2(x,y);
    float lo=apy-0.078;
    float dF, dB;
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
    d=min(dTop,dBot);
    d=mix(0.05,d,1.0-smoothstep(0.45,0.55,arm));
    col=uC1;
    vec2 pq=vec2(vRest.x+(1.0-front)*0.37+fz*0.3,y);
    if(uPat>0.5&&uPat<1.5) col=mix(col,uC2,aa(abs(fract(y/0.036)-0.5)*0.036-0.008));
    else if(uPat>1.5&&uPat<2.5){ vec2 g=pq/0.07; g.x+=0.5*mod(floor(g.y),2.0); vec2 cell=fract(g)-0.5; float an=atan(cell.y,cell.x)+h3(vec3(floor(g),1.))*6.; float rr=length(cell);
      col=mix(col,uC2,aa((rr-(0.2+0.09*cos(an*5.0)))*0.07)); col=mix(col,uC3,aa((rr-0.07)*0.07)); }
    else if(uPat>2.5&&uPat<3.5){ float wv=y+0.012*sin(pq.x*90.0); col=mix(col,uC2,aa(abs(fract(wv/0.045)-0.5)*0.045-0.006)); }
    else if(uPat>3.5){ vec2 g=pq/0.032; g.x+=0.5*mod(floor(g.y),2.0); col=mix(col,uC2,aa((length(fract(g)-0.5)-0.2)*0.032)); }
    if(v>2.5){ // satin with a metallic trim and small gold rings
      col=mix(uC1,uC2,0.5*smoothstep(0.1,0.6,-vRestN.y));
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
`,_n=(i=0,t=0,e=0)=>new I(i,t,e),Md=()=>new je;Yc=class{constructor(t){this.src=t;let e=this.L=t.L;this.group=new se,this.model=Im(t.scene),this.group.add(this.model),this.U={uA:{value:new Zt(...e.apex,e.crotch)},uB:{value:new Zt(e.hips,e.knee,e.neck,e.sh[0])},uC:{value:new Zt(e.hipx,e.hipy,e.ankle,e.fem?1:0)},uSh:{value:new Zt(e.sh[1],e.sh[2],e.zc,0)},uC1:{value:new It},uC2:{value:new It},uC3:{value:new It},uSil:{value:0},uMode:{value:0},uPat:{value:0},uEye:{value:e.fem?e.eye:0},uSoft:{value:.66}},this.bones={},this.rest={},this.meshes={},this.model.traverse(s=>{if(s.isBone&&(this.bones[s.name]=s,this.rest[s.name]=_n()),s.isSkinnedMesh){let r=s.name.replace(/^m_/,"");this.meshes[r]=s,s.frustumCulled=!1}}),this.model.updateMatrixWorld(!0);let n=this.meshes.body.skeleton;n.bones.forEach((s,r)=>{this.rest[s.name].setFromMatrixPosition(new Nt().copy(n.boneInverses[r]).invert())});for(let s in this.meshes){let r=this.meshes[s];if(r.material.userData.orig=!0,s==="body"||s==="shorts")r.material=eb(e,t.tex,this.U,s==="shorts"),s==="shorts"&&(r.material.side=Me),r.castShadow=!0,r.receiveShadow=!1;else{let o=r.material.map;o.anisotropy=4;let a;s==="eyes"?(a=new be({map:o,roughness:e.fem?.7:.3,color:16777215}),e.fem&&(a.onBeforeCompile=c=>{c.uniforms.uSoft=this.U.uSoft,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSoft;`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*uSoft,0.6);
#include <opaque_fragment>`)})):s==="brow"||s==="lash"?(a=new be({map:o,transparent:!0,depthWrite:!1,roughness:.8,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r.renderOrder=2):(a=new be({map:o,alphaTest:.35,alphaToCoverage:!0,side:Me,roughness:e.fem?.68:.5,metalness:0}),a.onBeforeCompile=c=>{c.uniforms.uSil=this.U.uSil,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSil;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
`+(e.fem?"":"normal*=faceDirection;")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(e.fem?"totalEmissiveRadiance+=diffuseColor.rgb*0.1;":"")).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},r.castShadow=!0),r.material=a}}this.wp={},this.wq={};for(let s in this.bones)this.wp[s]=_n(),this.wq[s]=Md();this.len=(s,r)=>this.rest[s].distanceTo(this.rest[r]),this.palm={},this.curlAx={};for(let s of["Left","Right"]){let r=this.rest[s+"Hand"],o=this.rest[s+"HandMiddle1"],a=this.rest[s+"HandIndex1"],c=this.rest[s+"HandPinky1"],l=o.clone().sub(r).normalize(),h=a.clone().sub(c).normalize(),u=s==="Right"?h.clone().cross(l).normalize():l.clone().cross(h).normalize();this.palm[s]={f:l,a:h,n:u},this.curlAx[s]=l.clone().cross(u).normalize()}}setCostume(t){let e=this.U;e.uSh.value.w=t.style,e.uMode.value=t.mode||0,e.uPat.value=t.pat||0,e.uC1.value.set(t.c[0]),e.uC2.value.set(t.c[1]),e.uC3.value.set(t.c[2]),this.meshes.shorts&&(this.meshes.shorts.visible=t.style===2)}setSilhouette(t){this.U.uSil.value=t;for(let e of["eyes","brow","lash"])this.meshes[e]&&(this.meshes[e].visible=t<.5)}place(t){let e=this.bones[t],n=e.parent.name;this.wp[t].copy(this.rest[t]).sub(this.rest[n]).applyQuaternion(this.wq[n]).add(this.wp[n])}set(t,e){let n=this.bones[t];this.wq[t].copy(e),n.quaternion.copy(this.wq[n.parent.name]).invert().multiply(e)}rel(t,e,n,s,r){let o=this.bones[t].parent.name;ds.setFromEuler(vd.set(n||0,s||0,r||0,"YXZ")),this.place(t),this.set(t,sb.copy(this.wq[o]).multiply(ds))}orient(t,e,n,s,r){let o=nb.copy(this.rest[e]).sub(this.rest[t]).normalize();if(!s){ds.setFromUnitVectors(o,n),this.set(t,ds);return}Nm(_d,o,s),Nm(yd,n,r),_d.transpose(),yd.multiply(_d),ds.setFromRotationMatrix(yd),this.set(t,ds)}ik(t,e,n,s,r,o){this.place(t);let a=this.wp[t],c=this.len(t,e),l=this.len(e,n),h=_n().subVectors(s,a),u=h.length();h.normalize(),u=Math.min(Math.max(u,.05),(c+l)*.999);let d=(c*c-l*l+u*u)/(2*u),f=Math.sqrt(Math.max(0,c*c-d*d)),g=r.clone().addScaledVector(h,-r.dot(h)).normalize(),x=a.clone().addScaledVector(h,d).addScaledVector(g,f),m=a.clone().addScaledVector(h,u),p=_n(0,0,o?-1:1);this.orient(t,e,x.clone().sub(a).normalize(),p,g),this.place(e),this.orient(e,n,m.clone().sub(x).normalize(),p,g),this.place(n)}hand(t,e,n,s){let r=this.palm[t];this.orient(t+"Hand",t+"HandMiddle1",e,r.n,n);let o=1;for(let a of["Index","Middle","Ring","Pinky"]){let c=1;for(let l=1;l<=3;l++)this.bones[t+"Hand"+a+l].quaternion.setFromAxisAngle(this.curlAx[t],s*(.7+.15*["Index","Middle","Ring","Pinky"].indexOf(a))*(l===1?.8:1))}this.bones[t+"HandThumb2"].quaternion.setFromAxisAngle(this.curlAx[t],s*.3)}pose(t){let e=this.bones,n=this.L.height/1.75,s=this.L.fem;this.wp.Hips.set(t.hip[0]*n,this.rest.Hips.y*t.hip[1],t.hip[2]*n),e.Hips.position.copy(this.wp.Hips),this.wq.Hips.setFromEuler(vd.set(t.hr[0],t.hr[1],t.hr[2],"YXZ")),e.Hips.quaternion.copy(this.wq.Hips);let r=t.sp;for(let a of["Spine","Spine1","Spine2"])this.rel(a,0,r[0]/3,r[1]/3,r[2]/3);this.rel("Neck",0,t.hd[0]*.4,t.hd[1]*.4,t.hd[2]*.4),this.rel("Head",0,t.hd[0]*.6,t.hd[1]*.6,t.hd[2]*.6);let o=this.rest.LeftFoot.y;["Left","Right"].forEach((a,c)=>{let l=c?-1:1,h=c?"R":"L",u=t["f"+h],d=_n(u[0]*n,o+u[1]*n,u[2]*n),f=t["k"+h]||[.15*l,0,1];this.ik(a+"UpLeg",a+"Leg",a+"Foot",d,_n(...f)),ds.setFromEuler(vd.set(u[4]||0,u[3]||0,0,"YXZ")),this.set(a+"Foot",ds),this.rel(a+"Shoulder",0,0,0,0),this.place(a+"Arm");let g=t["h"+h],x=this.wq.Spine2,m=_n(g[0]*l*n,g[1]*n,g[2]*n);t.abs||m.applyQuaternion(x);let p=_n(...t["e"+h]||[.5,-.5,-.6]);p.x*=l,this.ik(a+"Arm",a+"ForeArm",a+"Hand",this.wp[a+"Arm"].clone().add(m),p,!0);let M=_n().subVectors(this.wp[a+"Hand"],this.wp[a+"ForeArm"]).normalize();t.hang&&(M.x-=l*.08,M.normalize());let _=t["p"+h]?_n(...t["p"+h]):_n(-l,0,0);t["p"+h]&&(_.x*=l),this.hand(a,M,_.normalize(),t.curl??.35)})}},nb=_n(),ib=_n(),Dm=_n(),ds=Md(),sb=Md(),vd=new Bn,_d=new Nt,yd=new Nt;Qe={grab:{hip:[0,.52,-.06],hr:[.55,.4,0],sp:[.5,.2,0],hd:[-.7,.6,.1],fL:[.26,0,0,.35],fR:[-.24,0,0,.1],kL:[.8,0,1],kR:[-.5,0,1],hL:[.42,.18+0,.05],hR:[.05,-.52,.12],eL:[.3,-1,-.3],eR:[.6,0,-.5],pL:[0,-1,0],pR:[0,-1,0],curl:.6,abs:!0},spin:{hip:[0,.62,-.07],hr:[.4,.5,0],sp:[.35,.4,0],hd:[-.5,.7,.1],fL:[.28,0,0,.35],fR:[-.26,0,0,.1],kL:[.75,0,1],kR:[.35,0,1],hL:[.15,-.25,.3],hR:[.25,-.2,.2],eL:[.8,-1,0],eR:[.8,-1,0],pL:[0,-1,0],pR:[0,-1,0],curl:.4},flip:{hip:[0,.5,-.05],hr:[.6,.3,0],sp:[.55,.2,0],hd:[-.6,.4,0],fL:[.25,0,0,.35],fR:[-.23,0,0,.1],kL:[.8,0,1],kR:[-.6,0,1],hL:[.1,-.3,.35],hR:[.1,-.3,.35],eL:[1,-.5,0],eR:[1,-.5,0],pL:[0,-1,0],pR:[0,-1,0],curl:.6}},Vn=(i,t)=>Object.assign({},i,t);Object.assign(Qe,{tuck:Vn(Qe.flip,{hip:[0,.48,0],hr:[.75,.9,0],sp:[.6,.4,0],hd:[-.1,.5,0],hL:[-.05,-.42,.3],hR:[0,-.45,.3]}),tall:Vn(Qe.spin,{hip:[0,.78,-.04],hr:[.15,.6,0],sp:[.1,.4,0],hd:[-.2,.6,0],hL:[.5,.12,.1],hR:[.5,.12,.05]}),hop:Vn(Qe.grab,{abs:!1,hip:[0,.82,-.05],hr:[.4,.5,0],sp:[.3,.3,0],fL:[.28,.22,.05,.35],fR:[-.26,.22,.05,.1],hL:[.48,.05,.2],hR:[.48,.05,.2]}),mute:Vn(Qe.grab,{hip:[.05,.52,-.05],sp:[.55,.35,.1],hL:[-.08,-.52,.14],hR:[.42,.22,0],eL:[.6,0,-.5],eR:[.3,-1,-.3]}),method:Vn(Qe.grab,{hip:[0,.55,.08],hr:[-.1,.3,0],sp:[-.3,.3,.15],hd:[.1,.6,0],kL:[.6,0,1],fL:[.3,.02,-.05,.35],fR:[-.2,.05,-.1,.1],hL:[.05,-.45,-.25],hR:[.45,.25,.15],eL:[.8,0,-.8]}),spread:Vn(Qe.spin,{hip:[0,.9,0],hr:[-.05,.2,0],sp:[-.25,.2,0],hd:[-.2,.4,0],fL:[.2,0,0,.3],fR:[-.2,0,0,.1],hL:[.42,.38,0],hR:[.42,.38,0],curl:.1}),super:{hip:[-.15,.55,0],hr:[1.45,1.5708,0],sp:[0,0,0],hd:[-.9,0,0],fL:[-1,.6,-.13,1.5708,1.4],fR:[-1,.5,.13,1.5708,1.4],kL:[0,-1,0],kR:[0,-1,0],hL:[.05,-.42,.3],hR:[.05,-.42,.3],eL:[1,0,0],eR:[1,0,0],pL:[0,-1,0],pR:[0,-1,0],curl:.7},snap:Vn(Qe.spin,{hip:[-.08,.62,-.08],hr:[.45,.2,-.15],sp:[.35,-.5,.1],hd:[-.5,-.3,0],hL:[.2,-.1,.42],hR:[.5,.15,-.15]}),float:Vn(Qe.spin,{hip:[0,.6,-.06],hr:[.4,.45,0],sp:[.3,.35,0],fL:[.31,0,0,.35],fR:[-.29,0,0,.1],hL:[.5,0,.15],hR:[.5,.05,.1]}),carve:Vn(Qe.spin,{hip:[0,.58,-.16],hr:[.6,.3,0],sp:[.3,.6,.1],hd:[-.7,.8,0],hL:[.45,-.25,.2],hR:[.3,-.45,-.2]}),layback:Vn(Qe.spin,{hip:[-.1,.55,-.15],hr:[-.25,.4,.45],sp:[-.3,.2,.25],hd:[.3,.6,0],fL:[.36,.03,.05,.35],fR:[-.25,0,0,.1],hL:[.3,.35,.25],hR:[.25,-.45,-.3]}),soul:Vn(Qe.spin,{hip:[.1,.92,0],hr:[-.12,.5,0],sp:[-.35,.2,0],hd:[-.35,.5,0],fL:[.3,0,0,.4],fR:[-.05,0,0,.3],hL:[.55,.1,.1],hR:[.55,0,-.05],curl:.1}),tube:Vn(Qe.flip,{hip:[0,.5,-.08],hr:[.6,.5,0],sp:[.45,.4,0],hd:[-.85,.6,0],fL:[.29,0,0,.35],fR:[-.27,0,0,.1],hL:[.25,-.25,.35],hR:[.35,-.3,-.35]})})});function Sd(i,t,e=.7){let n=Jt.ctx,s=n.createBufferSource();s.buffer=Jc,s.loop=!0;let r=n.createBiquadFilter();r.type=i,r.frequency.value=t,r.Q.value=e;let o=n.createGain();return o.gain.value=0,s.connect(r).connect(o).connect(Oi),s.start(0,Math.random()*2),[r,o]}function qm(i,t,e,n,s){i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function Xe(i,t=.2,e="sine",n=.2,s=0,r,o){let a=Jt.ctx;if(!a)return;let c=a.currentTime+s,l=a.createOscillator(),h=a.createGain();l.type=e,l.frequency.setValueAtTime(i,c),r&&l.frequency.exponentialRampToValueAtTime(r,c+t),qm(h,c,.005,n,t),l.connect(h).connect(o||Oi),l.start(c),l.stop(c+t+.05)}function jn(i,t,e,n,s="lowpass",r=.01,o=0,a){let c=Jt.ctx;if(!c)return;let l=c.currentTime+o,h=c.createBufferSource(),u=c.createBiquadFilter(),d=c.createGain();h.buffer=Jc,u.type=s,u.frequency.setValueAtTime(i,l),u.frequency.exponentialRampToValueAtTime(t,l+e),qm(d,l,r,n,e),h.connect(u).connect(d).connect(a||Oi),h.start(l,Math.random()),h.stop(l+r+e+.05)}function cb(){let i=Jt.ctx;if(!(!i||i.state!=="running"))for(Xo<i.currentTime&&(Xo=i.currentTime+.05);Xo<i.currentTime+.2;){if(Jt.music){let t=Xo-i.currentTime,e=Math.floor(qo/8)%4,n=qo%8,s=ob[e];(n===0||n===5)&&Xe(Zc(s[0]-12),.5,"sine",.35,t,0,Qn),(n%2===1||n===0)&&Xe(Zc(s[n*3%4]+12),.35,"triangle",.12,t,0,Qn),(n===0||n===3||n===6)&&s.forEach((o,a)=>Xe(Zc(o),.6,"sine",.07,t+a*.015,0,Qn));let r=ab[qo%32];r!==-1&&Math.floor(qo/32)%2===1&&Xe(Zc(69+r+12),.5,"triangle",.1,t,0,Qn),n%2===1&&jn(8e3,7e3,.04,.12,"highpass",.003,t,Qn),(n===0||n===4)&&Xe(120,.15,"sine",.3,t,45,Qn)}Xo+=.27,qo++}}var Jt,Oi,Jc,zm,Hm,Vm,Gm,Wm,Xm,Qn,Xo,qo,rb,Kr,wd,Ed,km,re,ob,ab,Zc,Td=sn(()=>{Jt={ctx:null,vol:.8,music:!0},Xo=0,qo=0;Jt.unlock=()=>{try{if(!Jt.ctx){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=Jt.ctx=new t;Oi=e.createGain(),Oi.gain.value=Jt.vol;let n=e.createDynamicsCompressor();Oi.connect(n).connect(e.destination),Jc=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let s=Jc.getChannelData(0),r=0;for(let o=0;o<s.length;o++){let a=Math.random()*2-1;r=(r+.06*a)/1.02,s[o]=a*.35+r*1.6}[Hm,zm]=Sd("lowpass",500),[Gm,Vm]=Sd("bandpass",2200,.6),[Xm,Wm]=Sd("bandpass",600,1.2),Qn=e.createGain(),Qn.gain.value=Jt.music?.32:0,Qn.connect(Oi),rb=setInterval(cb,60)}Jt.ctx.state!=="running"&&Jt.ctx.resume();let i=Jt.ctx.createBufferSource();i.buffer=Jt.ctx.createBuffer(1,1,22050),i.connect(Jt.ctx.destination),i.start(0)}catch{}};Jt.setVol=i=>{Jt.vol=i,Oi&&(Oi.gain.value=i)};Jt.setMusic=i=>{Jt.music=i,Qn&&(Qn.gain.value=i?.32:0)};Jt.suspend=()=>{Jt.ctx&&Jt.ctx.state==="running"&&Jt.ctx.suspend()};Kr=(i,t)=>i.setTargetAtTime(t,Jt.ctx.currentTime,.12);Jt.update=(i,t)=>{if(!Jt.ctx)return;let e=.5+.5*Math.sin(i*.7)+.3*Math.sin(i*1.31),n=t.on?1:.45,s=t.tube||0,r=t.chase||0;Kr(zm.gain,(.22+.14*e+.25*t.power+.3*s+.25*r)*n),Kr(Hm.frequency,(300+250*e+900*t.power+500*r)*(1-.6*s)),Kr(Vm.gain,t.on&&!t.air?.05+.14*t.spd+.35*t.carve:0),Kr(Gm.frequency,1400+1800*t.spd+800*t.carve),Kr(Wm.gain,t.on?t.air?.25:.08*t.spd:0),Kr(Xm.frequency,400+700*t.spd)};wd=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},Ed=0,km=0,re={click:()=>Xe(660,.06,"triangle",.12),coin:()=>{let i=performance.now();Ed=i-km<700?Math.min(Ed+1,10):0,km=i;let t=990*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][Ed]/12);Xe(t,.15,"triangle",.13),Xe(t*1.5,.25,"sine",.1,.05)},launch:()=>{jn(400,3e3,.6,.5,"bandpass",.12),wd(15)},trick:()=>jn(800,2400,.25,.35,"bandpass",.06),land:(i=1)=>{jn(5e3,300,.7,.9*i),jn(7e3,2500,.3,.4,"highpass"),Xe(110,.35,"sine",.6*i,0,40),wd([35,20,25])},wipe:()=>{jn(4e3,120,1.8,1.3),Xe(90,.8,"sine",.8,0,30),Xe(300,.6,"triangle",.12,.2,90),wd(250)},good:(i=1)=>{let t=523*Math.pow(2,Math.min(i-1,8)/12);[1,1.25,1.5].forEach((e,n)=>Xe(t*e,.3,"triangle",.12,n*.07))},combo:()=>[784,988,1175,1568].forEach((i,t)=>Xe(i,.35,"triangle",.1,.12+t*.06)),section:(i=0)=>{i===2?(jn(200,1800,2.2,1,"lowpass",.8),Xe(70,1.6,"sine",.7,0,40)):i===1?jn(500,2500,1.2,.5,"bandpass",.4):jn(600,1500,.8,.25,"bandpass",.3)},near:()=>jn(1500,400,.3,.4,"bandpass",.05),unlock:()=>{[523,659,784,1047,1319].forEach((i,t)=>{Xe(i,.9,"triangle",.13,t*.11),Xe(i*2,.6,"sine",.05,t*.11)}),jn(500,6e3,1,.3,"bandpass",.5)},buy:()=>{Xe(880,.1,"square",.06),Xe(1320,.4,"triangle",.15,.08)}},ob=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]],ab=[0,-1,7,-1,9,-1,7,4,-1,-1,2,-1,4,-1,-1,-1,0,-1,4,-1,5,-1,4,0,-1,-1,-3,-1,-1,-1,-1,-1],Zc=i=>440*Math.pow(2,(i-69)/12)});var ze,Ad,$c=sn(()=>{ze=[{id:"waikiki",n:"\uC640\uC774\uD0A4\uD0A4",loc:"\uD558\uC640\uC774 \uC624\uC544\uD6C4",stars:1,lv:"\uC26C\uC6C0",coin:1,need:0,desc:"\uC644\uB9CC\uD55C \uB871\uBCF4\uB4DC \uD30C\uB3C4. \uD574\uCD08\uC640 \uBD80\uD45C\uAC00 \uB4DC\uBB38\uB4DC\uBB38 \uC788\uC5B4\uC694.",h:.75,w:1.05,c:-.2,spd:-.5,peel:-1,mult:1,air:1.05,tol:-.15,zl:.8,gap:1.2,fill:["roller","small","mid","ramp","stair"],haz:[["tube"],["close"],["rush","runway"]],fin:["big","huge"],sky:[[.6,.75,.9],[.15,.4,.9],0,1.15],deep:[.004,.08,.1],mid:[.01,.2,.2],glow:[.2,.72,.55],light:[1.05,1.03,1],sun:16774112,land:"waikiki"},{id:"bondi",n:"\uBCF8\uB2E4\uC774 \uBE44\uCE58",loc:"\uD638\uC8FC \uC2DC\uB4DC\uB2C8",stars:2,lv:"\uBCF4\uD1B5",coin:1.4,need:5e3,prize:150,desc:"\uC544\uCE68 \uD587\uC0B4\uC758 \uBE44\uCE58 \uBE0C\uB808\uC774\uD06C. \uB2E4\uB978 \uC11C\uD37C\uC640 \uD574\uD30C\uB9AC\uB97C \uD53C\uD558\uC138\uC694.",h:1,w:1,c:0,spd:.5,peel:0,mult:1.1,tol:0,fill:["mid","steep","ramp","stair","small","chop"],haz:[["tube","twin"],["close"],["rush","gust"]],fin:["huge"],sky:[[1,.72,.55],[.3,.55,.95],.5,1.05],deep:[.005,.06,.07],mid:[.02,.13,.12],glow:[.32,.6,.42],light:[1.08,.98,.86],sun:16766888,land:"bondi"},{id:"uluwatu",n:"\uC6B8\uB8E8\uC640\uD22C",loc:"\uC778\uB3C4\uB124\uC2DC\uC544 \uBC1C\uB9AC",stars:3,lv:"\uB3C4\uC804",coin:1.8,need:8e3,prize:250,desc:"\uC808\uBCBD \uC544\uB798\uB85C \uAE38\uAC8C \uB2EC\uB9AC\uB294 \uB9AC\uD504 \uBE0C\uB808\uC774\uD06C. \uBC14\uC704\uC640 \uC720\uBAA9 \uC8FC\uC758.",h:1.12,w:1.02,c:.1,spd:1.5,peel:.4,mult:1.2,tol:.03,fill:["runway","mid","steep","big","stair","gust"],haz:[["twin","tube"],["close","gust"],["rush","runway"]],fin:["huge","mega"],sky:[[1.25,.6,.22],[.35,.45,.55],.8,1.1],deep:[.01,.06,.05],mid:[.03,.15,.09],glow:[.5,.66,.26],light:[1.1,.92,.74],sun:16758896,land:"uluwatu"},{id:"pipeline",n:"\uD30C\uC774\uD504\uB77C\uC778",loc:"\uD558\uC640\uC774 \uB178\uC2A4\uC1FC\uC5B4",stars:4,lv:"\uC5B4\uB824\uC6C0",coin:2.3,need:11e3,prize:400,desc:"\uBB35\uC9C1\uD55C \uBC30\uB7F4\uC758 \uC131\uC9C0. \uBC14\uC704\uC640 \uC11C\uD37C\uAC00 \uB9CE\uC544\uC694.",h:1.25,w:1.1,c:.3,spd:2,peel:.6,mult:1.3,tol:.06,zl:1.15,fill:["steep","runway","big","chop","gust"],haz:[["bowl","twin"],["tube","bowl"],["slab","rush"]],fin:["mega","huge"],sky:[[.55,.7,.85],[.08,.25,.7],.35,1.3],deep:[.002,.035,.12],mid:[0,.09,.22],glow:[.08,.5,.85],light:[1,1.02,1.08],sun:16777215,land:"pipeline"},{id:"teahupoo",n:"\uD2F0\uC544\uD6C4\uD478",loc:"\uD0C0\uD788\uD2F0",stars:5,lv:"\uB9E4\uC6B0 \uC5B4\uB824\uC6C0",coin:2.9,need:14e3,prize:600,desc:"\uB178\uC744 \uC18D \uAD34\uBB3C \uC2AC\uB7A9. \uAC70\uB300 \uBC30\uB7F4, \uBC14\uC704\uC640 \uC720\uBAA9.",h:1.42,w:1.18,c:.45,spd:2.8,peel:.8,mult:1.4,tol:.08,zl:1.25,gap:.95,fill:["steep","big","runway","gust","chop"],haz:[["mega","bowl"],["slab"],["surge","rush"]],fin:["huge","mega"],sky:[[1.3,.45,.2],[.45,.2,.45],.85,1.2],deep:[.005,.04,.07],mid:[.01,.12,.14],glow:[.2,.6,.55],light:[1.05,.8,.82],sun:16751232,land:"teahupoo"},{id:"nazare",n:"\uB098\uC790\uB808",loc:"\uD3EC\uB974\uD22C\uAC08",stars:6,lv:"\uC775\uC2A4\uD2B8\uB9BC",coin:3.6,need:17e3,prize:1e3,desc:"\uD3ED\uD48D \uC18D \uC9C0\uAD6C \uCD5C\uB300\uAE09 \uD30C\uB3C4. \uBC14\uC704\uC640 \uC794\uD574\uAC00 \uBE7D\uBE7D\uD574\uC694.",h:1.75,w:1.3,c:.1,spd:4,peel:1,mult:1.5,air:1.1,tol:.1,zl:1.3,gap:.9,fill:["big","chop","gust","runway","stair"],haz:[["surge"],["slab","close"],["mega","rush"]],fin:["huge"],sky:[[.34,.38,.43],[.07,.08,.11],.9,.3],deep:[.01,.025,.035],mid:[.04,.07,.08],glow:[.22,.32,.32],light:[.72,.78,.85],sun:12110044,land:"nazare",storm:.4}],Ad=i=>ze.find(t=>t.id===i)||ze[0]});function lb(i,t){let e=i.id+t;if(Rd[e])return Rd[e];let n=Ym[t],s=Math.min(25,Math.max(4.5,n.H*i.h)),r=Math.min(22,n.W*i.w),o=n.peel>0?Math.max(.3,n.peel+i.peel*(n.rush?.7:.3)):n.peel;return Rd[e]={...n,H:s,W:r,C:Math.min(1,Math.max(0,n.C+(n.tube?i.c*.4:i.c))),peel:o,vb:n.vb+i.spd,vm:n.vm+i.spd*1.5,mult:Math.round(n.mult*i.mult*10)/10,air:n.air*(i.air||1)}}function hb(i,t){let e=[];return()=>(e.length||(e=Km(t)),e.pop())}function Zm(i,t=ze[1],e){let n=hb(t,t.fill),s=Km(t.haz.map(jc)),r=e||["warm",n(),s[0],n(),s[1],n(),s[2]||n(),jc(t.fin)];if(!e)for(let g=0;g<50;g++)r.push(g%2?jc(jc(t.haz)):n());let o=Math.floor(i/10)*10-100,a=i,c=[],l=[];r.forEach((g,x)=>{let m=lb(t,g),p=(m.len[0]+Math.random()*(m.len[1]-m.len[0]))*(m.gap?1:m.tube?.92:.8)+(Math.max(0,t.spd)+Math.max(0,Ym[g].vb))*12,M={k:g,K:m,i:x,d0:x?a:o,d1:a+p,ph:Math.random()*6,sc:m.tube?1:x?.93+Math.random()*.14:1,dc:(Math.random()-.5)*.2};if(c.push(M),m.close){let[_,v]=m.zone||[100,16],C=Math.max(70,_*(t.gap||1));for(let E=a+80;E<a+p-40;E+=C+Math.random()*25)l.push({d0:E,d1:E+v*(t.zl||1)})}a+=p});let h=Math.min(4e3,Math.ceil((a-o)/10)),u=new Float32Array(h*4),d=(g,x)=>{let m=g.K,p=Math.min(1,Math.max(0,(x-g.d0)/(g.d1-g.d0))),M=1;return m.ramp&&(M*=m.ramp[0]+(m.ramp[1]-m.ramp[0])*p),m.osc&&(M*=1+m.osc[0]*Math.sin((x-g.d0)/m.osc[1]*6.283)),[Math.min(28,Math.max(4,m.H*g.sc*M*(1+.05*Math.sin(x/47+g.ph)))),m.tube?m.W:Math.min(23.5,m.W*(.5+.5*g.sc)*(.6+.4*M)*(1+.04*Math.sin(x/61+g.ph))),Math.min(1,Math.max(0,m.C+(m.tube?0:g.dc+.12*Math.sin(x/39+g.ph))))]},f=0;for(let g=0;g<h;g++){let x=o+g*10;for(;f<c.length-1&&x>=c[f].d1;)f++;let m=c[f],p=d(m,x),M=70,_=null,v=0;if(f>0&&x-m.d0<M/2?(_=c[f-1],v=.5-(x-m.d0)/M):f<c.length-1&&m.d1-x<M/2&&(_=c[f+1],v=.5-(m.d1-x)/M),_){let E=d(_,x),T=v*v*(3-2*v);p=p.map((A,b)=>A+(E[b]-A)*T)}let C=0;for(let E of l){let T=Math.max(E.d0-x,x-E.d1,0);C=Math.max(C,Math.min(1,1.2-T/14))}u[g*4]=p[0],u[g*4+1]=p[1],u[g*4+2]=p[2],u[g*4+3]=Math.max(0,C)}return um(o,u,h),{secs:c,zones:l,at(g){for(let x of c)if(g<x.d1)return x;return c[c.length-1]}}}var Ym,jc,Km,Rd,Jm=sn(()=>{qr();$c();Ym={warm:{n:"\uC6CC\uBC0D\uC5C5 \uC6E8\uC774\uBE0C",tip:"\uD38C\uD551\uC73C\uB85C \uC18D\uB3C4\uB97C \uBAA8\uC73C\uC138\uC694",H:8.5,W:13,C:.45,len:[300,300],mult:1,air:1,vb:0,vm:0,peel:-5,obs:.6,tint:[1,1,1]},small:{n:"\uC794\uC794\uD55C \uD30C\uB3C4",tip:"\uC791\uACE0 \uC644\uB9CC\uD574\uC694 \xB7 \uCF54\uC778\uC774 \uB9CE\uC544\uC694",H:5.8,W:11,C:.15,len:[260,320],mult:.9,air:.95,vb:-.5,vm:-1.5,peel:-6,obs:.7,coins:1.5,tint:[1.1,1.25,.95]},mid:{n:"\uD074\uB9B0 \uC6E8\uC774\uBE0C",tip:"\uAE38\uAC8C \uD3BC\uCCD0\uC9C4 \uAE54\uB054\uD55C \uBCBD",H:9,W:13,C:.45,len:[260,340],mult:1,air:1,vb:0,vm:0,peel:-3,obs:1,tint:[1,1,1]},steep:{n:"\uC6E8\uC9C0 \uC6E8\uC774\uBE0C",tip:"\uAC00\uD30C\uB978 \uBCBD \xB7 \uC5D0\uC5B4\uAC00 \uB192\uC544\uC838\uC694",H:9.5,W:11,C:.85,len:[240,300],mult:1.15,air:1.2,vb:.5,vm:1,peel:-1,obs:.8,tint:[.9,1.1,1.1]},big:{n:"\uBE45 \uC6E8\uC774\uBE0C",tip:"\uBE60\uB974\uACE0 \uD070 \uD30C\uB3C4 \xB7 \uC810\uC218 x1.3",H:13.5,W:17.5,C:.5,len:[320,380],mult:1.3,air:1.2,vb:2,vm:4,peel:0,obs:.9,tint:[.8,.85,1.15]},tube:{n:"\uD29C\uBE0C \uAD6C\uAC04",tip:"\uD30C\uB3C4 \uC544\uB798\uCABD \uC808\uBC18\uC5D0\uC11C \uBC84\uD2F0\uC138\uC694!",H:11,W:15,C:.8,len:[230,270],mult:1.2,air:1,vb:1,vm:1,peel:0,obs:0,tube:1,tint:[.85,1.25,.95]},rush:{n:"\uCD94\uACA9 \uAD6C\uAC04",tip:"\uD770 \uBB3C\uC0B4\uC774 \uCAD3\uC544\uC640\uC694! \uD38C\uD551!",H:9,W:12,C:.65,len:[280,330],mult:1.25,air:1,vb:0,vm:1.5,peel:2.2,obs:.5,rush:1,tint:[.95,1.05,1.05]},close:{n:"\uD074\uB85C\uC988\uC544\uC6C3 \uAD6C\uAC04",tip:"\uC55E\uC5D0\uC11C \uBB34\uB108\uC9C0\uB294 \uD30C\uB3C4\uB97C \uB6F0\uC5B4\uB118\uC73C\uC138\uC694",H:8.5,W:13,C:.4,len:[340,400],mult:1.15,air:1,vb:0,vm:.5,peel:-2,obs:.3,close:1,tint:[1.1,1.05,1]},huge:{n:"\uBAAC\uC2A4\uD130 \uC138\uD2B8!!",tip:"\uC624\uB298\uC758 \uCD5C\uB300 \uD30C\uB3C4 \xB7 \uC810\uC218 x1.6",H:19,W:22,C:.55,len:[440,480],mult:1.6,air:1.4,vb:3.5,vm:7,peel:1.5,obs:.7,huge:1,tint:[.7,.8,1.25]},roller:{n:"\uB871\uBCF4\uB4DC \uB864\uB7EC",tip:"\uAE38\uACE0 \uB290\uAE0B\uD55C \uD30C\uB3C4 \xB7 \uCF54\uC778\uC774 \uB9CE\uC544\uC694",H:6.8,W:15,C:.1,len:[240,300],mult:.95,air:1,vb:-.5,vm:-.5,peel:-6,obs:.4,coins:1.6,lip:10,tint:[1.15,1.25,.9]},ramp:{n:"A\uD504\uB808\uC784 \uB7A8\uD504",tip:"\uC810\uC810 \uCEE4\uC9C0\uB294 \uC810\uD504\uB300 \xB7 \uC5D0\uC5B4\uAC00 \uAE38\uC5B4\uC838\uC694",H:9,W:13,C:.6,ramp:[.7,1.4],len:[220,270],mult:1.15,air:1.45,vb:1.5,vm:2,peel:-3,obs:.3,cd:.5,tint:[1.1,1.05,1.1]},stair:{n:"\uB864\uB7EC\uCF54\uC2A4\uD130 \uC138\uD2B8",tip:"\uD070 \uBD09\uC6B0\uB9AC\uC640 \uACE8\uC9DC\uAE30\uAC00 \uBC88\uAC08\uC544 \uC640\uC694",H:10,W:14,C:.5,osc:[.3,110],len:[300,360],mult:1.2,air:1.15,vb:1,vm:2,peel:-1,obs:.6,tint:[.95,1.15,1.05]},runway:{n:"\uB7EC\uB108\uC6E8\uC774 \uAD6C\uAC04",tip:"\uC606\uC73C\uB85C \uBE60\uB974\uAC8C \uB2EC\uB9AC\uB294 \uBCBD \xB7 \uD480\uC2A4\uD53C\uB4DC!",H:10,W:12,C:.7,len:[280,340],mult:1.25,air:1.1,vb:4,vm:5,peel:1.2,obs:.4,lip:26,coins:1.3,tint:[.85,1.1,1.2]},chop:{n:"\uBC14\uB78C \uCC98\uD53C",tip:"\uAC70\uCE5C \uBB3C\uACB0\uC774 \uBCF4\uB4DC\uB97C \uD754\uB4E4\uC5B4\uC694 \xB7 \uADE0\uD615!",H:9.5,W:14,C:.4,osc:[.1,45],len:[240,300],mult:1.3,air:1,vb:.5,vm:1,peel:-1,obs:.7,chop:1,tint:[1.05,.95,.95]},gust:{n:"\uB3CC\uD48D \uD384\uC2A4",tip:"\uBE68\uB77C\uC84C\uB2E4 \uB290\uB824\uC838\uC694 \xB7 \uB9AC\uB4EC \uD0C0\uAE30!",H:10.5,W:14,C:.6,osc:[.15,80],len:[280,330],mult:1.3,air:1.15,vb:1.5,vm:2.5,peel:.6,gust:2.2,obs:.6,tint:[1.1,1,1.15]},bowl:{n:"\uBCF4\uC6B8 \uBC30\uB7F4",tip:"\uC9E7\uACE0 \uBB35\uC9C1\uD55C \uBC30\uB7F4 \xB7 \uC810\uC218 x1.4",H:12.5,W:16,C:.95,len:[200,230],mult:1.4,air:1,vb:1.5,vm:2.5,peel:0,obs:0,tube:1,sway:1.5,tint:[.8,1.3,1.1]},twin:{n:"\uD2B8\uC708 \uBC30\uB7F4",tip:"\uD29C\uBE0C\uAC00 \uB450 \uBC88 \uC5F0\uB2EC\uC544 \uC5F4\uB824\uC694!",H:11,W:15,C:.8,len:[420,440],mult:1.25,air:1.1,vb:1,vm:1.5,peel:0,obs:0,tube:1,gap:1,tint:[.9,1.2,1.2]},mega:{n:"\uBA54\uAC00 \uBC30\uB7F4!!",tip:"\uAC70\uB300\uD55C \uB3D9\uAD74 \uD29C\uBE0C \xB7 \uC810\uC218 x1.6",H:16,W:20,C:.85,len:[280,320],mult:1.6,air:1.2,vb:2.5,vm:4,peel:0,obs:0,tube:1,huge:1,sway:2,tint:[.7,1.1,1.25]},slab:{n:"\uB354\uBE14\uC5C5 \uC2AC\uB7A9",tip:"\uB113\uC740 \uD074\uB85C\uC988\uC544\uC6C3\uC774 \uC5F0\uB2EC\uC544 \uBB34\uB108\uC838\uC694",H:12,W:14,C:.9,len:[330,380],mult:1.4,air:1.2,vb:1.5,vm:3,peel:.5,obs:.3,close:1,zone:[85,24],tint:[.85,.9,1.05]},surge:{n:"\uD3ED\uD48D \uC11C\uC9C0",tip:"\uC810\uC810 \uBD88\uC5B4\uB098\uB294 \uD30C\uB3C4\uC640 \uAC70\uC13C \uCD94\uACA9!",H:13,W:17,C:.6,ramp:[.8,1.35],len:[320,370],mult:1.45,air:1.25,vb:2.5,vm:5,peel:2.6,obs:.6,rush:1,gust:.8,tint:[.8,.9,1.1]}},jc=i=>i[Math.floor(Math.random()*i.length)],Km=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i},Rd={}});function $m(i){let t=null;for(let e of Id){let n=e.seq.length;if(i.length<n)continue;let s=i.slice(-n);e.seq.every((r,o)=>r===s[o]||r==="air"&&ub.has(s[o]))&&(!t||e.p>t.p)&&(t=e)}return t}var Yo,Qc,tn,Bs,Cd,Bi,Id,ub,Pd=sn(()=>{Yo=Math.PI*2,Qc=i=>i*i*(3-2*i),tn=i=>Math.min(1,Math.sin(Math.PI*Math.min(1,Math.max(0,i)))*1.8),Bs={spin:{n:"360 \uC2A4\uD540",tail:"\uC2A4\uD540",fam:"spin",t:.55,p:100,pose:"spin",spin:1,rot:(i,t)=>[0,t.ang,.12*tn(i)],how:"\u2190"},spinL:{n:"\uBC31\uC0AC\uC774\uB4DC 360",tail:"\uBC31\uC0AC\uC774\uB4DC",fam:"spin",t:.55,p:110,pose:"spin",spin:-1,rot:(i,t)=>[0,-t.ang,0],how:"\u2192"},flip:{n:"\uBC31\uD50C\uB9BD",fam:"flip",t:.78,p:180,pose:"flip",rot:i=>[Qc(i)*Yo,0,0],how:"\u2191"},fflip:{n:"\uD504\uB860\uD2B8\uD50C\uB9BD",fam:"flip",t:.78,p:180,pose:"tuck",rot:i=>[-Qc(i)*Yo,0,0],how:"\u2197"},rodeo:{n:"\uB85C\uB370\uC624 \uD50C\uB9BD",fam:"flip",t:.85,p:240,pose:"grab",rot:i=>{let t=Qc(i);return[t*Yo,t*Yo,.5*tn(i)]},how:"\u2196"},oop:{n:"\uC54C\uB9AC\uC6C1",fam:"spec",t:.6,p:130,pose:"tall",rot:i=>[.35*tn(i),-Qc(i)*Yo,.45*tn(i)],how:"\u2199"},superman:{n:"\uC288\uD37C\uB9E8",fam:"spec",t:.72,p:200,pose:"super",super:1,safe:1,rot:i=>[-.25*tn(i),.35*tn(i),0],how:"\uC81C\uC790\uB9AC \uAFB9"},shove:{n:"\uC1FC\uBE57",fam:"spec",t:.5,p:110,pose:"hop",board:1,rot:()=>[0,0,0],how:"\uD1A1"},grab:{n:"\uC778\uB514 \uADF8\uB7A9",fam:"grab",t:.5,p:80,pose:"grab",safe:1,rot:i=>[.1*tn(i),0,.25*tn(i)],how:"\u2193"},mute:{n:"\uBBA4\uD2B8 \uADF8\uB7A9",fam:"grab",t:.5,p:85,pose:"mute",safe:1,rot:i=>[-.25*tn(i),.3*tn(i),.15*tn(i)],how:""},method:{n:"\uBA54\uC18C\uB4DC \uADF8\uB7A9",fam:"grab",t:.58,p:110,pose:"method",safe:1,rot:i=>[.15*tn(i),-.4*tn(i),-.95*tn(i)],how:"\u2198"},christ:{n:"\uBC31 \uC544\uCE58 \uC5D0\uC5B4",fam:"grab",t:.58,p:110,pose:"spread",safe:1,rot:i=>[.3*tn(i),0,-.2*tn(i)],how:""}},Cd={spin:["spin","spinL"],flip:["flip","fflip","rodeo"],spec:["superman","oop","shove"],grab:["grab","method","mute","christ"]},Bi={snap:{n:"\uC2A4\uB0C5",fam:"top",t:.7,p:70,pose:"snap"},floater:{n:"\uD50C\uB85C\uD130",fam:"top",t:1.3,p:90,pose:"float"},cutback:{n:"\uCEF7\uBC31",fam:"turn",t:1.1,p:75,pose:"carve"},roundhouse:{n:"\uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 \uCEF7\uBC31",fam:"turn",t:1.3,p:100,pose:"carve"},layback:{n:"\uB808\uC774\uBC31",fam:"top",t:.9,p:90,pose:"layback"},slide:{n:"360 \uC2AC\uB77C\uC774\uB4DC",fam:"turn",t:.85,p:85,pose:"grab"},soul:{n:"\uC18C\uC6B8 \uC544\uCE58",fam:"style",t:1,p:60,pose:"soul"},carve:{n:"\uD30C\uC6CC \uCE74\uBE59",fam:"turn",p:45},reentry:{n:"\uB9AC\uC5D4\uD2B8\uB9AC",fam:"top",p:55},bottom:{n:"\uBC14\uD140 \uD134",fam:"basic",p:25},topturn:{n:"\uD0D1 \uD134",fam:"basic",p:25},tube:{n:"\uD29C\uBE0C \uB77C\uC774\uB4DC",fam:"tube",p:0},deep:{n:"\uB525 \uD29C\uBE0C",fam:"tube",p:0},leap:{n:"\uD074\uB85C\uC988\uC544\uC6C3 \uB3CC\uD30C",fam:"top",p:90},escape:{n:"\uCD94\uACA9 \uD0C8\uCD9C",fam:"style",p:80}},Id=[{n:"\uC11C\uD551 \uAD50\uACFC\uC11C",seq:["turn","top"],p:60},{n:"\uCE74\uBE59 \uD22C \uC5D0\uC5B4",seq:["turn","spin"],p:70},{n:"\uC2A4\uB0C5 \uD22C \uD50C\uB9BD",seq:["top","flip"],p:90},{n:"\uD2B8\uC704\uC2A4\uD130",seq:["spin","flip"],p:90},{n:"\uC2A4\uD0C0\uC77C\uB9AC\uC2DC",seq:["flip","grab"],p:80},{n:"\uC11C\uCEE4\uC2A4 \uC1FC",seq:["spec","flip"],p:100},{n:"\uB354\uBE14 \uB864",seq:["flip","flip"],p:110},{n:"\uD29C\uBE0C \uD0C8\uCD9C \uC1FC",seq:["tube","air"],p:160},{n:"\uCEF7\uBC31 \uD22C \uD29C\uBE0C",seq:["turn","tube"],p:120},{n:"\uADF8\uB79C\uB4DC \uB77C\uC778",seq:["turn","top","air"],p:180},{n:"\uC62C\uC2A4\uD0C0",seq:["spin","flip","grab"],p:220},{n:"\uC62C\uB77C\uC6B4\uB354",seq:["grab","spin","spec"],p:200},{n:"\uD398\uC774\uC2A4 \uB9C8\uC2A4\uD130",seq:["turn","top","style"],p:140}],ub=new Set(["spin","flip","spec","grab"])});var db,He,jm,Qm,De,fe,zi,Ae,ps,Ko,fb,ki,t0,Zo,fs,Zr,Jo,e0,pb,mb,tl,n0=sn(()=>{li();qr();bd();Hu();Td();Jm();$c();zc();Pd();db=10,He={drain:1.6,ramp:80,hard:.08,air:.032,move:.022,combo:.014,tube:2.6,sweet:1.3,pick:15,strike:15,fall:20,sloppy:8,near:1.5,over:4},jm=i=>Le*(.55+.16*Math.sin(i/110)),Qm=Le*.13,De=(i,t,e)=>Math.max(t,Math.min(e,i)),fe=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),zi=i=>(i=De(i,0,1),i*i*(3-2*i)),Ae=i=>Math.sin(Math.PI*De(i,0,1)),ps=Le*.9,Ko=1.5,fb=Le*.52,ki=Math.PI*2,t0=new Nt,Zo=new I,fs=new I,Zr=new I,Jo=new je,e0=.34,pb={snap:(i,t)=>({s:i.s0+(Math.min(ps,i.s0+2)-i.s0)*(t<.35?zi(t/.35):1-1.9*zi((t-.35)/.65)),yaw:t<.3?.5:t<.55?.5-2.4*zi((t-.3)/.25):-1.9*(1-zi((t-.55)/.45)),roll:.4*Ae(t),adv:.8}),layback:(i,t)=>({s:i.s0+1.2*Ae(t)-2*t,yaw:-1.5*Ae(t),roll:-.5*Ae(t),pitch:.2*Ae(t),adv:.8}),floater:(i,t)=>({s:i.s0+(Math.max(i.s0,Math.min(ps,i.s0+4))-i.s0)*Math.min(1,1.6*Ae(t))-1.5*t,yaw:.7*Math.min(1,2*Ae(t)),lift:.35*Ae(t),adv:1}),cutback:(i,t)=>({s:i.s0+i.dir*3.2*Ae(t)*1+(t>.5?-i.dir*1.5*Ae((t-.5)*2):0),yaw:-i.dir*2.2*Ae(t),roll:.45*Ae(t),adv:1-.9*Ae(t)}),roundhouse:(i,t)=>({s:i.s0+3.5*Math.sin(t*ki),yaw:-2.5*Ae(t*1.25)+(t>.8?.6*Ae((t-.8)*5):0),roll:-.45*Ae(t),adv:1-1*Ae(t)}),slide:(i,t)=>({s:i.s0-1.2*t,yaw:ki*zi(t),roll:.15*Ae(t),adv:.9}),soul:(i,t)=>({s:i.s0+.5*Ae(t),yaw:.15*Math.sin(t*ki),roll:0,adv:1})},mb={high:["snap","floater","layback"],mid:["cutback","slide"],low:["roundhouse","soul"]},tl=class{constructor(t,e){this.w=t,this.ui=e,this.root=new se,this.pivot=new se,this.rig=new se,this.root.add(this.pivot),this.pivot.add(this.rig),this.pivot.position.y=.6,this.rig.position.y=-.6,t.scene.add(this.root),this.root.visible=!1,this.lane=new kc(jm,Qm),t.scene.add(this.lane.mesh),this.items=[],this.input=0,this.cam=new I,this.look=new I,this.d=0,this.tint=new I(1,1,1),this.P={}}start(t,e,n){this.ch=t;let s=t.st;this.vB0=this.vBase=12+s.spd*.35,this.vM0=this.vMax=21+s.spd*.7,this.turn=2.3+s.turn*.17,this.trickK=1.3-s.trick*.05,this.tol=.8-s.bal*.035,this.surfer&&this.rig.remove(this.surfer.group),this.board&&this.rig.remove(this.board),this.surfer=e,e.setCostume(n),e.setSilhouette(0),e.group.visible=!0,this.board=Wc([t.color,n.c[1],"#9aa6b2"]),this.rig.add(this.board,e.group),e.group.position.set(0,.03,0),e.group.rotation.set(0,Math.PI/2,0),e.group.scale.setScalar(1.08),this.spot=this.spot||ze[1];let r=this.spot;this.tol=De(this.tol+r.tol,.3,.95),this.strikes=0,this.gustK=0,Object.assign(this,{wob:0,hurtT:0,sting:0,dodges:0,hinted:{},lastObs:"",obsWarn:null,energy:100,enGain:0,enFlash:0,sweet:0,inSweet:!1,enWarn:!1,nextEn:this.d+450+Math.random()*300}),this.course=Zm(this.d,r,this.force),this.d0=this.d,this.sec=this.course.secs[0],this.sample(this.d),this.tint.set(...this.sec.K.tint),Object.assign(this,{s:Le*.45,a:-.2,av:0,v:this.vBase+2,lean:0,crouch:.3,state:"ride",time:0,score:0,combo:1,comboT:0,maxCombo:1,tricks:0,coins:0,steer:0,shake:0,dip:0,air:null,trick:null,poseW:0,poseK:"grab",lastDir:0,trav:0,nextSpawn:this.d+90,nextObs:this.d+200,brk:16,chainN:0,safe:0,airCD:.5,wipeT:0,ended:!1,pemit:0,cemit:0,fov:0,slow:1,reason:"",used:{},seen:new Set,chain:[],fams:[],bestChain:0,maxTrick:"",maxTrickP:0,moves:0,move:null,moveCD:0,cycle:{},hold:null,yawOff:0,tubeK:0,tubeT:0,inTube:!1,tubeBest:0,chase:0,caught:0,rushOn:!1,warned:-1,chaseV:0,brkV:16,turnS:Le*.45,maxS:0,lipX:16,lipShift:12,comboUsed:{}}),this.pivot.rotation.set(0,0,0);for(let o of this.items)this.w.props.put(o.o);this.items=[],this.w.spray.clear(),this.w.wake.clear(),this.root.visible=!0,this.place(1,!0),this.updateCam(1,!0)}get strikeCost(){return He.strike+Math.max(0,this.spot.stars-2)*3}strike(){let t=this.strikeCost;return this.strikes++,this.knock(t,"\uD770 \uBB3C\uC0B4\uC5D0 \uB9C8\uC9C0\uB9C9 \uD798\uC744 \uC783\uC5C8\uC5B4\uC694"),"-"+t+"\u26A1"}knock(t,e){return this.hurt(t),this.wob=Math.max(this.wob,Math.min(1.4,.6+t/25)),this.hurtT=.6,this.energy<=0?(this.wipe(e),!0):!1}get drain(){let t=this.time/He.ramp;return He.drain*(1+He.hard*(this.spot.stars-1))*(1+.5*t+.5*t*t)}get sweetC(){return jm(this.d)}refill(t,e=!0){if(t*=1+.04*(this.combo-1),t<=0)return 0;let n=Math.min(100-this.energy,t);return this.energy+=n,this.enGain+=n,e&&t>=1&&(this.enFlash=.5,this.ui.energy&&this.ui.energy(Math.round(t))),n}hurt(t){this.energy=Math.max(0,this.energy-t),this.enFlash=0,this.ui.energy&&this.ui.energy(-t)}updateEnergy(t){if(this.enFlash-=t,this.hurtT-=t,this.wob=Math.max(0,this.wob-t*1.3),this.sting>0){let e=Math.min(t,this.sting);this.sting-=e,this.enLock||(this.energy=Math.max(0,this.energy-2.5*e))}this.enLock||(this.energy=Math.max(0,this.energy-this.drain*t*(this.state==="air"?.6:1))),this.inTube&&this.refill(He.tube*t*(this.stall>0?1.4:1)/(1+Math.max(0,this.spot.stars-2)*.15),!1),this.inSweet=this.state==="ride"&&this.tubeK<.3&&Math.abs(this.s-this.sweetC)<Qm&&this.v>this.vBase+2,this.inSweet&&(this.sweet+=t,this.refill(He.sweet*t,!1)),this.energy<25&&!this.enWarn?(this.enWarn=!0,re.section(1),this.ui.hint("\uC5D0\uB108\uC9C0 \uBD80\uC871! \uD2B8\uB9AD\xB7\uD29C\uBE0C\uB85C \uCDA9\uC804\uD558\uC138\uC694",2400)):this.energy>40&&(this.enWarn=!1)}stop(){this.root.visible=!1,this.lane.mesh.visible=!1;for(let t of this.items)this.w.props.put(t.o);this.items=[]}sample(t){let e=Ui(t,this.P);ln.H=e.H,ln.W=e.W,ln.C=e.C,this.foam=e.F}get comboMax(){return 6+this.ch.st.bal*.15}get statK(){return this.ch.st.trick*.05+.65}dropCombo(){this.combo=1,this.comboT=0,this.chainN=0,this.chain=[],this.fams=[]}freshness(t){let e=this.used[t]||0;return[1,.65,.45,.3][Math.min(3,Math.ceil(e-.25)<0?0:Math.ceil(e-.25))]}bank(t,e,n="",s=1,r=this.combo){let o=Math.round(t*r*this.sec.K.mult*e0);return this.score+=o,s&&(this.chainN+=s,(this.chainN>=2||this.combo<2)&&(this.chainN=0,this.combo=Math.min(db,this.combo+1)),this.comboT=this.comboMax,this.maxCombo=Math.max(this.maxCombo,this.combo)),e&&this.ui.pop(e,t?"+"+o.toLocaleString():"",n),o}record(t,e,n,s,r=!0){let o=this.freshness(t),a=!this.seen.has(t),c=s*this.statK*o*(a?1.25:1),l=a?"NEW":o<1?"\uBC18\uBCF5 -"+Math.round((1-o)*100)+"%":"";return c*=1+.05*Math.min(6,this.chain.length),r&&this.commit({id:t,name:e,fam:n,f:o}),{id:t,name:e,fam:n,f:o,v:c,tag:l,isNew:a}}commit(t){this.used[t.id]=Math.min(4,(this.used[t.id]||0)+1),this.seen.add(t.id),t.fam!=="basic"&&(this.chain.push(t.name),this.fams.push(t.fam),this.chain.length>12&&(this.chain.shift(),this.fams.shift()))}named(){let t=$m(this.fams);if(!t)return 0;let e=this.comboUsed[t.n]||0;this.comboUsed[t.n]=e+1,this.fams=[];let n=this.bank(t.p*(e>1?.5:1),"","",0);return this.ui.pop(t.n+"!","\uCF64\uBCF4 +"+n.toLocaleString(),"combo"),re.combo(),this.refill(t.p*(e>1?.5:1)*He.combo),n}award(t,e,n="",s=1,r){let o=Bi[t],a=this.record(t,r||o.n,o.fam,e??o.p),c=a.f<.5?(this.comboT=Math.max(this.comboT,2.5),0):s,l=this.bank(a.v,a.name,n,c);return a.tag&&o.fam!=="basic"&&this.ui.tag(a.tag,a.isNew),l>this.maxTrickP&&o.fam!=="basic"&&(this.maxTrickP=l,this.maxTrick=a.name),o.fam!=="basic"&&(this.moves++,o.fam!=="tube"&&this.refill((e??o.p)*a.f*He.move),this.named()),l}get canAir(){return this.state==="ride"&&this.tubeK<.3&&this.s>Le*.45&&this.v>this.vBase+4&&this.airCD<=0}jump(){if(!(this.state!=="ride"||this.airCD>0)){if(this.tubeK>=.3){this.ui.hint("\uD29C\uBE0C \uC548\uC5D0\uC11C\uB294 \uC810\uD504\uD560 \uC218 \uC5C6\uC5B4\uC694");return}if(!this.canAir){this.ui.hint(this.v<=this.vBase+4?"\uC18D\uB3C4\uAC00 \uBD80\uC871\uD574\uC694! \uC704\uC544\uB798\uB85C \uD38C\uD551\uD558\uC138\uC694":"\uD30C\uB3C4 \uC704\uCABD\uC5D0\uC11C \uC810\uD504\uD560 \uC218 \uC788\uC5B4\uC694");return}this.launch(.9)}}launch(t){let e=this.surfPos(new I),n=De((this.v-this.vBase)/(this.vMax-this.vBase),0,1),s=Le*.5,r=In(s),o=Oe(r)+.05,a=((1.6+.75*n)*t+(this.ch.st.trick-7)*.04)*this.sec.K.air,c=Math.max(6.5,8*(2.2+1.6*n)*Math.pow(this.sec.K.air,1.5)/(a*a)),l=(o-e.y+.5*c*a*a)/a;this.air={t:0,T:a,g:c,vy:l,x0:e.x,y0:e.y,x1:r,y1:o,landS:s,pts:0,n:0,list:[]},this.move=null,this.state="air",this.trick=null,this.hold=null,this.yawOff=0,this.v=Math.max(this.vBase+.5,this.v-(this.v-this.vBase)*.45),this.w.spray.burst(e,70,5,-this.v*.4),re.launch(),this.ui.air(!0)}nextOf(t){let e=Cd[t],n=e[0],s=1e9,r=this.cycle[t]||0;return e.forEach((o,a)=>{let c=(this.used[o]||0)+(this.air?this.air.list.filter(l=>l.base===o).length:0)+(a-r+e.length)%e.length*.01;c<s&&(s=c,n=o)}),n}press(t){return this.doTrick(this.nextOf(t),!0)}release(){this.hold=null,this.trick&&(this.trick.held=!1)}doTrick(t,e=!1){if(this.state!=="air")return!1;let n=Bs[t];if(this.trick)return this.air.queue=t,this.hold=e?t:null,!1;let s=Cd[n.fam];s&&(this.cycle[n.fam]=(s.indexOf(t)+1)%s.length);let r=n.t*this.trickK;return this.trick={k:t,kind:n.safe?"grab":n.fam,def:n,t:0,dur:r,dur0:r,held:e,deg:n.spin?360:0,ang:0,seg0:0,segT:r,extra:0,name:n.n},this.hold=e?t:null,re.trick(),this.ui.live(n.n),!0}risk(t){let e=Bs[t];if(e.safe||!this.air)return!1;let n=this.trick?this.trick.dur-this.trick.t:0;return e.t*this.trickK*this.tol>this.air.T-this.air.t-n}trickProg(){let t=this.trick;return t.def.spin?(t.t-t.seg0)/t.segT:Math.min(1,t.t/t.dur0)}stepTrick(t){let e=this.trick,n=this.air,s=n.T-n.t;if(e.t+=t,this.poseK=e.def.pose,e.def.spin){if(e.held&&e.deg<900&&e.t-e.seg0>e.segT*.6&&!e.ext){let a=.24*this.trickK,c=e.dur-e.t;s>c+a*.8+.05&&(e.ext=!0,e.deg+=180,e.dur+=a,e.name=e.def.tail==="\uC2A4\uD540"?e.deg+" \uC2A4\uD540":"\uBC31\uC0AC\uC774\uB4DC "+e.deg,re.trick(),this.ui.live(e.name))}e.ext&&e.t>=e.seg0+e.segT&&(e.a0=(e.a0||0)+(e.segA||ki),e.seg0+=e.segT,e.segT=.24*this.trickK,e.segA=Math.PI,e.ext=!1);let r=De((e.t-e.seg0)/e.segT,0,1),o=e.ext||e.a0?r:.5*r+.5*zi(r);e.ang=(e.a0||0)+(e.segA||ki)*o,e.ang=Math.min(e.ang,e.deg/360*ki)}else e.def.safe&&e.held&&e.extra<.7&&s>.3&&e.t>e.dur0*.5&&(e.t-=t,e.extra+=t,e.extra>.35&&!e.long&&(e.long=!0,e.name="\uB871 "+e.def.n,this.ui.live(e.name)));e.t>=e.dur&&this.finishTrick()}trickF(){let t=this.trick;return De(t.t/(t.def.spin?t.dur:t.dur0),0,1)}finishTrick(){let t=this.trick,e=this.air;e.n++;let n=t.def.spin?(t.deg-360)/180:0,s=t.def.p*(1+.55*n)*(t.long?1.4:1),r=t.def.spin?t.k+t.deg:t.k,o=this.record(r,t.name,t.def.fam,s*(1+.2*(e.n-1)),!1);o.base=t.k,o.en=s*o.f;let a=e.list.filter(l=>l.id===r).length;a&&(o.v*=.65/o.f*Math.min(o.f,1)*(a>1?.7:1),o.tag="\uBC18\uBCF5",o.isNew=!1),o.isNew&&this.seen.add(r),e.list.push(o),this.trick=null,this.ui.live(""),t.def.spin&&t.deg/180%2&&(this.yawOff=(this.yawOff+Math.PI)%ki),this.ui.pop(t.name,"","tk"),o.tag&&this.ui.tag(o.tag,o.isNew);let c=e.queue;e.queue=null,c&&this.doTrick(c,this.hold===c)}land(){let t=this.air;if(this.ui.live(""),this.trick){let n=this.trickProg();this.trick.kind!=="grab"&&n>.12&&n<this.tol?(t.fail=!0,t.n=0,t.list=[]):n>=this.tol&&(this.trick.kind!=="grab"&&n<.95&&n-this.tol<.1&&(t.sloppy=!0),this.finishTrick())}this.trick=null,t.queue=null,this.air=null,this.hold=null,this.ui.live(""),this.state="ride",this.s=t.landS,this.a=-.45,this.av=0,this.airCD=2.2*(this.sec.K.cd||1),this.safe=1.2,this.crouch=1,this.dip=1,this.shake=.6,this.lastDir=-1,this.trav=0,this.turnS=this.s,this.maxS=this.s,this.pivot.rotation.set(0,this.yawOff,0),this.board.rotation.set(0,0,0),this.board.position.set(0,0,0),this.surfer.group.position.set(0,.03,0),this.v=Math.min(this.vMax,this.v+Math.min(3,t.n));let e=this.surfPos(new I);if(this.w.spray.burst(e,130,6.5,-this.v*.5),re.land(),this.ui.air(!1),this.tricks+=t.n,!(t.fail&&(this.dropCombo(),this.v=this.vBase,re.wipe(),this.shake=1,this.ui.pop("\uCC29\uC9C0 \uC2E4\uD328!","-"+He.fall+"\u26A1","bad"),this.knock(He.fall,"\uCC29\uC9C0 \uC2E4\uD328\uB85C \uD798\uC744 \uB2E4 \uC37C\uC5B4\uC694")))){if(t.sloppy&&(this.hurt(He.sloppy),this.v=Math.max(this.vBase,this.v-2)),t.n){re.good(this.combo);let n=0;this.refill(t.list.reduce((o,a,c)=>o+a.en*(1+.15*c),0)*He.air*(t.sloppy?.5:1));for(let o of t.list){this.commit(o);let a=this.bank(o.v,"","",o.f<.5?.5:t.n>1?1:2);this.comboT=this.comboMax,n+=a,a>this.maxTrickP&&(this.maxTrickP=a,this.maxTrick=o.name)}n+=this.bank(t.T*40,"","",0),this.bestChain=Math.max(this.bestChain,t.n),this.ui.pop(t.sloppy?"\uBD88\uC548\uC815\uD55C \uCC29\uC9C0":t.n>1?t.list.slice(-3).map(o=>o.name).join(" \u2192 "):t.list[0].name+" \uCC29\uC9C0!","+"+n.toLocaleString(),"big");let s=this.fams.slice(),r=!1;for(let o=s.length;o>s.length-t.n&&o>0&&!r;o--)this.fams=s.slice(0,o),this.named()&&(r=!0);r||(this.fams=s)}else t.fail||this.bank(t.T*40,"\uD074\uB9B0 \uC5D0\uC5B4","",1);t.over&&!t.fail&&(t.n?(this.dodges++,this.refill(He.over*t.over/(1+.04*(this.combo-1))),this.bank(120*t.over,"\uC810\uD504 \uD68C\uD53C!"+(t.over>1?" x"+t.over:""),"combo",1)):this.bank(50,"\uC810\uD504 \uD68C\uD53C","",.5))}}wipe(t){if(this.state==="wipe"||this.ended)return;this.state="wipe",this.reason=t,this.wipeT=0,this.trick=null,this.air=null,this.move=null,this.hold=null,this.inTube=!1,this.pivot.rotation.set(0,0,0),this.board.rotation.set(0,0,0);let e=this.root.position;this.w.spray.burst(e,220,8),this.shake=1,re.wipe(),this.energy=0,this.inSweet=!1,this.lane.mesh.visible=!1,this.obsWarn=null,this.ui.live(""),this.ui.air(!1),this.ui.wipe(t)}surfPos(t){let e=In(this.s);return t.set(e,Oe(e)+.04,0)}zoneAhead(t){return this.course.zones.find(e=>!e.done&&e.d1>this.d&&e.d0-this.d<t)}get nextMove(){if(this.zoneAhead(this.v*.9))return"floater";if(this.tubeK>.3)return"stall";let t=this.s>Le*.62?"high":this.s>Le*.33?"mid":"low",e=mb[t],n=e[0];for(let s of e)(this.used[s]||0)<(this.used[n]||0)-.01&&(n=s);return n}get canMove(){return this.state==="ride"&&!this.move&&this.moveCD<=0&&!this.ended}doMove(t){if(!this.canMove)return!1;if(t=t||this.nextMove,t==="stall")return this.stall=1.2,this.moveCD=1.5,re.near(),this.ui.pop("\uC2A4\uD1A8! \uD29C\uBE0C \uAE4A\uC219\uC774","",""),!0;let e=t==="floater"&&this.zoneAhead(this.v*.9),n=Bi[t];return this.move={k:t,t:0,dur:e?Math.max(n.t,(e.d1+4-this.d)/this.v):n.t,s0:this.s,dir:this.s>Le*.45?-1:1},this.burstKick=1.4,re.trick(),re.near(),this.ui.live(n.n),!0}update(t){if(this.state==="wipe"){this.updateWipe(t);return}if(this.ended)return;let e=t,n=1;this.air&&this.air.t>.25&&this.air.t<this.air.T*.7&&(n=.8),this.slow=fe(this.slow,n,8,t),t*=this.slow,this.time+=t,this.airCD-=t,this.safe-=t,this.moveCD-=t;for(let l in this.used)this.used[l]-=t/14,this.used[l]<=0&&delete this.used[l];this.sample(this.d),this.updateSection(t);let s=this.sec.K;this.gustK=s.gust?s.gust*Math.sin(this.time*1.6):0,this.vBase=fe(this.vBase,this.vB0+s.vb+this.gustK,s.gust?3:1.5,t),this.vMax=fe(this.vMax,this.vM0+s.vm+this.gustK,s.gust?3:1.5,t),s.chop&&this.state==="ride"&&(this.shake=Math.max(this.shake,.22));let r=this.input;this.steer=fe(this.steer,r,14,t);let o=De((this.v-this.vBase)/(this.vMax-this.vBase),0,1),a,c=Math.pow(9/ln.H,.35);if(this.state==="ride"&&this.move){let l=this.move;l.t+=t;let h=De(l.t/l.dur,0,1),u=pb[l.k](l,h);l.o=u,this.s=De(u.s,Ko,ps),a=this.v*u.adv*t,this.a=fe(this.a,0,8,t),this.av=fe(this.av,0,8,t),this.lean=fe(this.lean,l.k==="soul"?0:Math.sin(h*Math.PI)*(l.dir||1),10,t),this.poseK=Bi[l.k].pose,this.score+=a*(.4+o*.8),h>=1&&(this.move=null,this.moveCD=1.6,this.ui.live(""),this.lastDir=0,this.trav=0,this.turnS=this.maxS=this.s,this.v=Math.min(this.vMax,this.v+.8),re.good(this.combo),this.award(l.k,null,""),l.k!=="soul"&&this.w.spray.burst(this.root.position,50,5,-this.v*.4))}else if(this.state==="ride"){let l=this.steer*1;s.chop&&(l+=.28*Math.sin(this.time*2.3)*Math.sin(this.time*.9+1)*(1.5-this.ch.st.bal*.08)),this.s<Ko+2.5&&(l=Math.max(l,-1.2*(this.s-Ko)/2.5+.1)),this.s<Ko&&(l=.2);let h=this.tubeK>=.3,u=h?Le*.68:ps,d=this.v>this.vBase+5&&this.airCD<=0&&!h;this.s>u-2&&!(d&&r>.5)&&(l=Math.min(l,(u-this.s)/2.5-.15));let f=l-this.a,g=this.turn*(.85+.3*(1-o)),x=De(f*5.5,-g,g);this.av=fe(this.av,x,12,t),this.a+=this.av*t;let m=Math.sin(this.a)*this.v*.62*c*t;this.s=De(this.s+m,0,ps+.2),a=Math.cos(this.a)*this.v*t*(this.stall>0?.85:1);let p=Fs(In(this.s)),M=-Math.sin(this.a),_=M*Math.min(p,1.4)*(M>0?6.5:4.4),v=this.a>.25?1:this.a<-.25?-1:0;this.trav+=Math.abs(m),this.maxS=Math.max(this.maxS,this.s),this.peak=Math.max(this.peak||0,Math.abs(this.a)),v&&v!==this.lastDir&&(this.lastDir&&this.trav>3.2&&(this.v=Math.min(this.vMax,this.v+(1+this.ch.st.turn*.1)*Math.min(1.2,this.trav/6)),this.burstKick=1,v<0&&this.maxS>ps-2.2&&this.trav>4?(this.award("reentry"),this.burstKick=1.8,re.near(),this.w.spray.burst(this.root.position,60,6,-this.v*.4)):this.trav>9&&this.peak>.75?(this.award("carve",Bi.carve.p+this.trav*3),this.burstKick=1.5,re.near()):this.trav>6.5?this.award(v>0?"bottom":"topturn",Bi.bottom.p+this.trav*2,"",.34):Math.random()<.4&&this.time<25&&this.ui.pump()),this.lastDir=v,this.trav=0,this.maxS=this.s,this.peak=0);let C=(this.v-this.vBase)*(.2-this.ch.st.bal*.006+(s.chop?.05:0));this.v=De(this.v+(_-C+(this.inTube?.6:0))*t,this.vBase-1.5,this.vMax+2),this.v>this.vMax&&(this.v=fe(this.v,this.vMax,4,t)),this.lean=fe(this.lean,De(this.av/2.6,-1,1),7,t),this.crouch=fe(this.crouch,De(.2+o*.35+Math.abs(this.lean)*.4+(M>.2?.1:0),0,1),5,t),this.inTube&&(this.poseK="tube"),this.s>=ps-.05&&this.a>.3&&d&&this.launch(1),this.score+=a*(.4+o*.8)*s.mult}else{let l=this.air;if(l.t+=t,a=this.v*1.1*t,this.trick&&this.stepTrick(t),l.t>=l.T&&this.land(),this.state==="wipe")return}this.d+=a,this.stall=(this.stall||0)-t,this.combo>1?(this.state==="ride"&&!this.move&&!this.inTube&&(this.comboT-=t),this.comboT<=0&&this.dropCombo()):this.chain.length&&this.state==="ride"&&!this.move&&(this.comboT-=t,this.comboT<=0&&this.dropCombo()),this.place(t),this.effects(t,a,o),this.updateWater(t,a),this.state!=="wipe"&&(this.w.wake.update(t,this.d,this.s,this.state==="ride",Math.abs(this.lean)),this.updateItems(t,a),this.state!=="wipe"&&(this.updateEnergy(t),this.energy<=0&&this.state==="ride"&&!this.move&&!this.ended&&(this.tubeT>0&&this.endTube(),this.ended=!0,this.ui.live(""),this.ui.end(!1)),this.updateCam(e)))}effects(t,e,n){let s=this.w.spray,r=this.root.position,o=s.cap/s.max;if(this.state==="ride"){let u=Math.max(Math.abs(this.lean),this.burstKick||0);this.burstKick=fe(this.burstKick||0,0,4,t);let d=this.fwd,f=this.right,g=this.lean>0?1:-1;for(this.pemit+=t*(60+120*n+420*u)*o;this.pemit>=1;){this.pemit--;let x=Math.random,m=(1.5+u*7)*(.5+x()*.8),p=r.x-d.x*.8+f.x*g*.15,M=r.y-d.y*.8,_=r.z-d.z*.8,v=1+u*4.5*x()+x()*1.5;s.emit(p,M,_,f.x*g*m+fs.x*v+(x()-.5),f.y*g*m*.8+v*.9+x(),-d.z*.3+f.z*g*m-this.v*.35*(.5+x()*.5),.08+x()*(.18+u*.4),.35+x()*(.3+u*.6),.35+x()*.5,1,11)}}let a=ln.H,c=ln.W,l=Math.random;for(this.cemit+=t*(70+80*this.chase+60*this.tubeK)*o*(this.noFx?0:1);this.cemit>=1;)if(this.cemit--,this.tubeK>.5)l()<.5?s.emit(c*(.25+l()*.35),a*(.15+l()*.4),this.brk+8+l()*14,(l()-.5)*2,l()*1.5,-this.v-6-l()*8,1.5+l()*2.5,.9+l()*.6,.3,1,0):s.emit(c*.86+(l()-.5),.3,this.brk-l()*(this.lipX-14),(l()-.3)*2,2+l()*4,-this.v*.6,.5+l()*1.2,.6+l()*.5,.45,1,7);else{let u=this.chaseV>.2?-6+l()*(8+this.chaseV*14):-this.brkV-10+l()*16,d=l()*c*(this.chaseV>.2?.25+.2*(1-Math.max(0,u)/20):1);s.emit(d,Oe(d)+.3+l(),-u,(l()-.2)*5,2+l()*5,-this.v*(.6+l()*.4),.8+l()*2.4,.8+l()*.8,.4,1,4)}let h=this.zoneAhead(90);if(h)for(this.zemit=(this.zemit||0)+t*160*o;this.zemit>=1;){this.zemit--;let u=h.d0+l()*(h.d1-h.d0),d=Ui(u),f=l()*d.W;s.emit(f,Oe(f,d)+.5+l()*1.5,this.d-u,2+l()*4,1+l()*4,0,1.6+l()*3,.6+l()*.6,.6,1,4)}if(a>11&&this.tubeK<.3)for(this.wemit=(this.wemit||0)+t*(a-10)*6*o;this.wemit>=1;){this.wemit--;let u=-10+l()*90,d=Ui(this.d+u);s.emit(l(),d.H,-u,-3-l()*4,1+l()*2,0,1.5+l()*3,1+l(),.28,1,.5)}s.update(t,e)}updateSection(t){let e=this.course.at(this.d);e!==this.sec&&(this.sec.K.rush&&this.rushOn&&this.award("escape",null,"big",2),this.sec=e,this.rushOn=!!e.K.rush,this.stall=0,re.section(e.K.huge?2:e.K.tube||e.K.rush?1:0),this.ui.section(e.K),e.K.huge&&(this.shake=.5),e.K.rush&&(this.brk=Math.max(this.brk,11)));let n=this.course.secs[e.i+1];n&&this.warned!==n.i&&n.d0-this.d<90&&(this.warned=n.i,(n.K.tube||n.K.huge||n.K.close||n.K.rush||n.K.chop||n.K.gust)&&this.ui.hint("\uACE7 "+n.K.n+"! "+n.K.tip,2200));let s=e.K.tint;this.tint.x=fe(this.tint.x,s[0],.8,t),this.tint.y=fe(this.tint.y,s[1],.8,t),this.tint.z=fe(this.tint.z,s[2],.8,t)}endTube(){let t=this.tubeT;if(this.tubeT=0,this.inTube=!1,this.ui.live(""),t<.8)return;this.tubeBest=Math.max(this.tubeBest,t);let e=t>5;this.award(e?"deep":"tube",150+t*60,"big",2,(e?"\uB525 \uD29C\uBE0C ":"\uD29C\uBE0C \uB77C\uC774\uB4DC ")+t.toFixed(1)+"\uCD08"),re.good(8),this.w.spray.burst(this.root.position,120,7,-this.v*.9),this.dip=.6}updateWater(t,e){let n=this.sec.K,s=this.state==="ride",r=(this.sec.d0+this.sec.d1-30)/2,o=n.tube&&this.d<this.sec.d1-30&&s&&!(n.gap&&Math.abs(this.d-r)<35);this.tubeK=fe(this.tubeK,o?1:0,o?1.6:2.5,t);let a=this.move?this.v*.95:e/Math.max(t,1e-4),c=15+4*Math.sin(this.time*.4);if(o)c=(this.stall>0?7:10)+(n.sway||0)*Math.sin(this.time*1.8),this.brk=fe(this.brk,c,1.5,t),this.chase=fe(this.chase,0,3,t);else{let d=this.vBase+n.peel+(n.gust&&n.peel>0?Math.max(-.5,this.gustK*.6):0);if(this.brk+=(a-d)*t*.8,n.peel<0&&(this.brk=fe(this.brk,Math.max(c,Math.min(this.brk,22)),.5,t)),this.brk=De(this.brk,n.peel>0?0:9,24),this.chase=n.peel>0?De(1-(this.brk-1)/14,0,1):fe(this.chase,0,2,t),n.peel>0&&this.brk<1.5&&s){if(this.caught+=t,this.shake=Math.max(this.shake,.5),this.caught>.6){this.caught=0,this.rushOn=!1,this.dropCombo();let f=this.strike();if(this.state==="wipe")return;this.brk=14,this.v=this.vBase+3,this.safe=1,this.shake=1,re.land(),this.w.spray.burst(this.root.position,160,7,-this.v*.6),this.ui.pop("\uD770 \uBB3C\uC0B4\uC5D0 \uD718\uB9D0\uB838\uC5B4\uC694",f,"bad")}}else this.caught=Math.max(0,this.caught-t)}this.chaseV=fe(this.chaseV||0,this.chase,2.5,t);let l=12+this.brk/24*10;this.brkV=l+(this.brk-l)*zi(this.tubeK*1.5);let h=n.lip||16+Math.max(0,n.C-.6)*30;this.lipB=fe(this.lipB||16,h,1.2,t),this.lipX=this.lipB+(this.brkV+38-this.lipB)*this.tubeK,this.lipShift=(10+this.chaseV*6)*(1-this.tubeK);let u=this.inTube;if(this.inTube=o&&this.tubeK>.6&&this.s<fb*(1-Math.max(0,this.spot.stars-2)*.04),this.inTube){let d=this.stall>0?1.6:1;this.tubeT+=t*d,this.score+=t*60*d*e0,this.comboT=Math.max(this.comboT,3)}u&&!this.inTube&&(!o||this.tubeK<=.6)?this.endTube():!this.inTube&&!o&&this.tubeT>0&&this.endTube();for(let d of this.course.zones)if(!(d.done||this.d<d.d0-4)){if(this.d>d.d1+4){d.done=1,d.in>0&&d.bad<.35&&(re.good(this.combo),this.award("leap",null,"big",2));continue}if(this.d>=d.d0-2&&this.d<=d.d1+2&&(d.in=(d.in||0)+t,d.bad=d.bad||0,s&&!(this.move&&this.move.k==="floater")&&(d.bad+=t,this.shake=Math.max(this.shake,.45),d.bad>=.35&&!d.hit))){d.hit=1;let f=this.strike();if(this.state==="wipe"){this.reason="\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uB9C8\uC9C0\uB9C9 \uD798\uC744 \uC783\uC5C8\uC5B4\uC694";return}this.v=Math.max(this.vBase,this.v-4),this.dropCombo(),re.land(.8),this.w.spray.burst(this.root.position,100,6,-this.v*.5),this.ui.pop("\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uAC78\uB838\uC5B4\uC694",f,"bad")}}}updateItems(t){let e=Math.random;for(;this.nextSpawn<this.d+170;){let s=this.nextSpawn,r=e(),o=this.course.at(s).K,a=o.tube?Le*(.25+e()*.15):Le*(.3+e()*.4);for(let c=0;c<4;c++){let l=De(a+(r<.4||o.tube?0:r<.75?Math.sin(c/3*3.14)*3:(c-1.5)*1.2),Ko+1.5,ps-1.5);this.spawn("coin",s+c*6,l)}this.nextSpawn+=(100+e()*45)/(o.coins||1)}for(;this.nextEn<this.d+170;){let s=this.course.at(this.nextEn).K;this.spawn("energy",this.nextEn,Le*(s.tube?.25+e()*.15:.35+e()*.35)),this.nextEn+=650+e()*450}for(;this.nextObs<this.d+170;){let s=this.nextObs,r=this.course.at(s).K;if(!(r.obs>0&&!r.rush&&!this.course.zones.some(a=>Math.abs((a.d0+a.d1)/2-s)<40)&&this.course.at(s+50).K.obs>0&&this.course.at(s-40).K.obs>0)){this.nextObs+=20;continue}{let a=gm(this.spot.id,l=>!(l==="rock"&&(s-this.d0<450||this.lastObs==="rock"||r.peel>.9))),c=hn[a];if(c){let l=Le*(c.lo+e()*(c.hi-c.lo));(u=>this.items.some(d=>(d.type==="coin"||d.type==="energy")&&Math.abs(d.d-s)<10&&Math.abs(d.s-u)<3))(l)&&(l=l>Le*(c.lo+c.hi)/2?Le*c.lo:Le*c.hi);for(let u=this.items.length-1;u>=0;u--){let d=this.items[u];!hn[d.type]&&Math.abs(d.d-s)<12&&Math.abs(d.s-l)<c.r+1.6&&(d.type==="energy"&&(this.nextEn=s+40),this.remove(u))}this.spawn(a,s,l),this.lastObs=a}}this.nextObs+=Math.max(70,Go[this.spot.id].gap*(1-Math.min(.2,this.time/600))*(.85+e()*.35)+Math.max(0,this.spot.spd)*4)}let n=this.root.position;this.obsWarn=null;for(let s=this.items.length-1;s>=0;s--){let r=this.items[s],o=this.d-r.d,a=hn[r.type];if(a){a.drift&&(r.s=r.s0+a.drift*Math.sin(this.time*.9+r.d));let h=Math.abs(r.s-this.s),u=-o>0&&-o<75&&this.state==="ride",d=u&&h<a.r+1.5;if(this.noFx?r.o.position.z=o:ku(r,this.d,this.time,d),d&&(!this.obsWarn||r.d<this.obsWarn.d)&&(this.obsWarn=r),-o<90&&-o>0&&!this.hinted[r.type]&&this.time>3&&(this.hinted[r.type]=1,this.ui.hint("\u26A0 "+a.n+" \uC8FC\uC758! \uBD80\uB52A\uD788\uBA74 -"+a.cost+"\u26A1",1800)),!r.done)if(Math.abs(o)<a.len){if(r.min=Math.min(r.min??99,h),this.state==="air")r.air=1;else if(h<a.r-this.ch.st.bal*.02&&this.safe<=0){if(r.done=r.hit=1,this.v=Math.max(this.vBase-1,this.v-a.slow),this.safe=1.2,a.hard&&this.dropCombo(),a.sting&&(this.sting=2),this.shake=a.hard?.5+.3*a.hard:.35,re.land(a.hard?.8:.45),this.ui.pop(a.hit,"-"+a.cost+"\u26A1","bad"),this.w.spray.burst(n,a.hard?60:25,4),this.knock(a.cost,a.hit.replace("!","")+" \xB7 \uD798\uC744 \uB2E4 \uC37C\uC5B4\uC694"))return;a.hard>1&&(this.wob=1.6)}}else o>=a.len&&(r.done=1,r.air?this.air&&(r.min??99)<a.r+3.5&&(this.air.over=(this.air.over||0)+1):this.state==="ride"&&r.min!==void 0&&r.min>=a.r-this.ch.st.bal*.02&&r.min<a.r+2.2&&(this.dodges++,re.near(),this.refill(He.near/(1+.04*(this.combo-1))),this.bank(60,"\uC544\uC2AC\uC544\uC2AC!","",1)));o>30&&this.remove(s);continue}r.o.position.z=o;let c=In(r.s),l=Oe(c);if(r.type==="coin"?r.o.children[0].rotation.y=this.time*4+s:r.type==="energy"&&(r.o.children[0].rotation.y=this.time*3,r.o.children[0].position.y=Math.sin(this.time*4)*.15),Math.abs(o)<3&&this.state!=="wipe"){let h=Math.abs(r.s-this.s);if(r.type==="coin"){let u=Math.hypot(n.x+fs.x*.8-c,n.y+.8-r.o.position.y);if(Math.abs(o)<1.6&&(this.state==="ride"?h<1.9:u<2.4)){this.coins++,this.score+=10,re.coin(),this.remove(s);continue}}else if(r.type==="energy"&&Math.abs(o)<2&&(this.state==="ride"?h<2.6:Math.hypot(n.x-c,n.y-r.o.position.y)<3)){this.refill(He.pick/(1+.04*(this.combo-1))),this.ui.pop("\uC5D0\uB108\uC9C0 \uCDA9\uC804!","+"+He.pick+"\u26A1","air"),re.good(8),this.remove(s);continue}}o>30&&this.remove(s)}this.noFx||this.lane.update(this)}spawn(t,e,n){let s=Ui(e),r=this.w.props.get(t),o=In(n,s);r.position.set(o,Oe(o,s)+(t==="coin"?.9:t==="energy"?1.1:0),this.d-e),this.w.scene.add(r);let a={type:t,d:e,s:n,s0:n,o:r};return this.items.push(a),hn[t]&&!this.noFx&&ku(a,this.d,this.time,!1),a}remove(t){this.w.props.put(this.items[t].o),this.items.splice(t,1)}place(t,e){this.fwd=this.fwd||new I,this.right=this.right||new I;let n=this.fwd,s=0;if(this.pivot.position.y=.6,this.state==="air"){let o=this.air,a=De(o.t/o.T,0,1),c=In(o.landS),l=Oe(c)+.05;this.root.position.set(o.x0+(o.x1-o.x0)*a+(c-o.x1)*a+Math.sin(a*3.14)*.6,Math.max(o.y0+o.vy*o.t-.5*o.g*o.t*o.t+(l-o.y1)*a,0),0),fs.set(.35*(.3+a),1,0).normalize(),n.set(0,(o.vy-o.g*o.t)*.03,-1).normalize();let h=[0,0,0],u=0,d=0;if(this.trick){let f=this.trick,g=this.trickF();h=f.def.rot(g,f),s=1,f.def.board&&(u=zi(g)*ki,d=.12*Ae(g),s=Math.min(1,Ae(g)*2.5)),f.def.super&&(s=Math.min(1,Ae(g)*2.2))}this.pivot.rotation.set(h[0],h[1]+this.yawOff,h[2],"YXZ"),this.board.rotation.y=u,this.board.position.y=-d,this.surfer.group.position.y=.03+d,this.poseW=this.trick&&(this.trick.def.super||this.trick.def.board)?s:fe(this.poseW,s,this.trick?16:9,t)}else{this.surfPos(this.root.position);let o=this.root.position.x,a=Fs(o);fs.set(Math.min(a,this.inTube?1:1.6)*(this.inTube?.6:1),1,0).normalize();let c=new I(-1,a,0).normalize();n.set(0,0,-Math.cos(this.a)).addScaledVector(c,Math.sin(this.a)*.75).normalize(),this.yawOff&&(this.yawOff+=t*13,this.yawOff>ki&&(this.yawOff=0));let l=this.move&&this.move.o;l?(this.pivot.rotation.set(l.pitch||0,l.yaw||0,l.roll||0,"YXZ"),this.root.position.y+=l.lift||0,s=Math.min(1,Ae(this.move.t/this.move.dur)*2.5),this.poseW=s):(this.pivot.rotation.set(0,this.yawOff+Math.sin(this.time*22)*.35*this.wob,0),this.poseW=fe(this.poseW,this.inTube?.8:0,this.inTube?5:10,t)),this.root.position.addScaledVector(fs,.02)}if(Zr.copy(n).negate(),Zo.crossVectors(fs,Zr).normalize(),fs.crossVectors(Zr,Zo),this.right.copy(Zo),t0.makeBasis(Zo,fs,Zr),Jo.setFromRotationMatrix(t0),Jo.multiply(new je().setFromAxisAngle(Zr.set(0,0,1),this.state==="ride"?this.lean*.32+Math.sin(this.time*18)*.35*this.wob:0)),e?this.root.quaternion.copy(Jo):this.root.quaternion.slerp(Jo,1-Math.exp(-(this.state==="air"?6:16)*t)),this.noPose)return;let r=Om(this.time,this.lean*.8,this.state==="air"?.6:this.crouch);this.poseW>.01&&(r=Fm(r,Qe[this.poseK]||Qe.grab,this.poseW)),this.surfer.pose(r)}updateWipe(t){this.wipeT+=t;let e=this.root.position;this.v=fe(this.v,0,3,t);let n=this.v*t;this.d+=n;let s=this.surfer.group,r=this.wipeT,o=Math.max(0,1-r/1.2);s.position.set(.6*Math.min(1,r*1.5),.6*Math.sin(Math.min(Math.PI,r*4))-Math.max(0,r-.8)*.8,-.8*Math.min(1,r*1.5)),s.rotation.set(Math.min(1.3,r*3),Math.PI/2,.5*Math.min(1,r*2)),this.board.position.set(-.8*Math.min(1,r),.15+1.1*Math.max(0,Math.sin(Math.min(Math.PI,r*3))),-1.5*Math.min(1.5,r)),this.board.rotation.x+=t*7*o,this.board.rotation.z+=t*4*o,this.root.quaternion.slerp(Jo.identity(),1-Math.exp(-8*t)),e.y=fe(e.y,Oe(e.x),6,t),this.surfer.pose(Bm(this.wipeT)),this.wipeT>.5&&this.wipeT<1.3&&Math.random()<.6&&this.w.spray.burst(s.getWorldPosition(new I),14,5),Math.abs(r-.7)<t&&this.w.spray.burst(s.getWorldPosition(new I),120,6);for(let a of this.items)a.o.position.z=this.d-a.d;this.w.spray.update(t,n),this.w.wake.update(t,this.d,this.s,!1,0),this.updateCam(t),this.wipeT>2.3&&!this.ended&&(this.ended=!0,this.ui.end(!0))}updateCam(t,e){let n=this.w.camera,s=this.root.position,r=n.aspect<1,o=De((this.v-this.vB0)/(this.vM0-this.vB0),0,1.3),a=this.state==="air",c=new I,l=new I,h=De((ln.H-9)/10,-.4,1.1),u=h*4.5;if(this.camOv?(c.set(...this.camOv[0]),l.set(...this.camOv[1]),this.cam.copy(c),this.look.copy(l)):r?(c.set(Math.max(s.x+(a?4.6:3.3)+u*.5,5.2),s.y*(a?.85:.9)+(a?1.6:2.1),6.8+o*.5+(a?1:0)+u*.6),l.set(s.x-(a?.1:.5),s.y+(a?.3:.6),a?-1:-4)):(c.set(Math.max(s.x+(a?4:3)+u*.5,5.2),s.y*(a?.85:.9)+(a?1.3:1.7),5.2+o*.5+(a?1.5:0)+u*.6),l.set(s.x-(a?.2:.7),s.y+(a?1.1:1.2),a?-2:-4)),!this.camOv&&!a){c.y-=Math.max(0,h)*1,l.y+=Math.max(0,h)*(r?2.2:1.6),l.x-=Math.max(0,h)*1;let m=this.chaseV||0;c.x+=m*1.2,l.z+=m*2,l.x-=m*1.2}if(this.tubeK>.01&&!this.camOv){let m=zi(this.tubeK),p=De(s.x+1.6,ln.W*.45,ln.W*.66),M=Math.max(Oe(p)+1.6,Math.min(s.y+1.8,ln.H*.42));c.lerp(Zo.set(p,M,r?5.2:4.6),m),l.lerp(Zr.set(s.x+(r?0:-.3),s.y+(r?1.1:1.5),-6),m)}let d=Oe(c.x)+1.2;c.y<d&&(c.y=d),e?(this.cam.copy(c),this.look.copy(l)):(this.cam.lerp(c,1-Math.exp(-4.5*t)),this.look.lerp(l,1-Math.exp(-7*t))),this.cam.y=Math.max(this.cam.y,Oe(this.cam.x)+.8),this.shake=fe(this.shake,0,5,t),this.dip=fe(this.dip,0,5,t);let f=performance.now()/1e3,g=.012+.03*o*(this.state==="ride"?1:.3)+this.shake*.22+this.chase*.06;n.position.copy(this.cam),n.position.y+=-this.dip*.45+Math.sin(f*23)*g*.6+Math.sin(f*37.3)*g*.4,n.position.x+=Math.sin(f*29.1)*g*.6,n.lookAt(this.look),n.rotateZ(this.state==="ride"?this.lean*.06+this.a*.04:0);let x=(r?64:55)+o*9+(a?5:0)-this.dip*4+h*5+this.tubeK*6;this.fov=e||!this.fov?x:fe(this.fov,x,3.5,t),Math.abs(n.fov-this.fov)>.01&&(n.fov=this.fov,n.updateProjectionMatrix())}}});function gb(i){let t=Object.assign(el(),i||{});if(!i||i.v!==4){let n=Math.max(0,...Object.values(t.best||{}).map(Number).filter(isFinite));for(let s of ms)s.k==="score"&&(t.prog={...t.prog,[s.id]:Math.max(t.prog?.[s.id]||0,Math.min(s.goal,n))});t.v=4}for(let n of["best","prog","owned","wear","spotBest"])(!t[n]||typeof t[n]!="object"||Array.isArray(t[n]))&&(t[n]={});for(let n of["unlocked","done","spots"])Array.isArray(t[n])||(t[n]=el()[n]);for(let n of ms.slice(14))if(t.prog[n.id]==null){let s=Math.max(0,...ms.slice(0,14).filter(r=>r.k===n.k).map(r=>+t.prog[r.id]||0));s>0&&(t.prog[n.id]=s)}t.unlocked=t.unlocked.filter(n=>he.some(s=>s.id===n)),t.unlocked.includes("jun")||t.unlocked.unshift("jun");let e=Math.max(...t.unlocked.map(n=>he.findIndex(s=>s.id===n)));t.unlocked=he.slice(0,e+1).map(n=>n.id),t.unlocked.includes(t.sel)||(t.sel="jun"),t.spots.includes("waikiki")||t.spots.unshift("waikiki"),t.coins=Math.max(0,Math.floor(+t.coins||0));for(let n of he)t.owned[n.id]&&(t.owned[n.id]=(Array.isArray(t.owned[n.id])?t.owned[n.id]:[]).filter(s=>n.cos[s])),t.wear[n.id]&&!(t.owned[n.id]||[]).includes(t.wear[n.id])&&(t.wear[n.id]=0);return t}function r0(){try{let i=localStorage.getItem(s0);return i?gb(JSON.parse(i)):el()}catch{return el()}}function ui(i){try{localStorage.setItem(s0,JSON.stringify(i))}catch{}}function Ld(i,t,e,n=[],s){e.scoreCoins=Math.min(45,Math.floor(e.score/500)),e.trickCoins=Math.min(32,(e.tricks||0)*2+Math.floor((e.moves||0)/2)),e.finishCoins=Math.min(15,Math.floor((e.time||0)/8)),e.spotCoins=Math.round((e.coins+e.scoreCoins+e.trickCoins+e.finishCoins)*((s?s.coin:1)-1)),e.bonus=e.scoreCoins+e.trickCoins+e.finishCoins+e.spotCoins,i.spotBest=i.spotBest||{},i.spots=i.spots||["waikiki"],i.best[t]=Math.max(i.best[t]||0,e.score);let r=[];if(s){i.spotBest[s.id]=Math.max(i.spotBest[s.id]||0,e.score);let l=n[n.indexOf(s)+1];l&&!i.spots.includes(l.id)&&e.score>=l.need&&(i.spots.push(l.id),r.push(l),i.coins+=l.prize||0)}e.spotPrize=r.reduce((l,h)=>l+(h.prize||0),0);for(let l of ms){let h=e[l.k]||0;l.k==="totalTricks"?h=(i.prog[l.id]||0)+(e.tricks||0):l.k==="totalCoins"?h=(i.prog[l.id]||0)+e.coins+e.bonus:h=Math.max(i.prog[l.id]||0,Math.floor(h)),i.prog[l.id]=h}let o=[];e.missionCoins=0;for(let l of ms)!i.done.includes(l.id)&&i.prog[l.id]>=l.goal&&(i.done.push(l.id),i.coins+=l.reward,e.missionCoins+=l.reward,o.push(l));let a=[],c=[];for(let l of he)if(!i.unlocked.includes(l.id))if(l.need.every(h=>i.done.includes(h))){if(l.price){c.push(l);break}i.unlocked.push(l.id),a.push(l)}else break;return e.earned=e.coins+e.bonus+e.missionCoins+e.spotPrize,i.coins+=e.coins+e.bonus,ui(i),{newly:o,unlocked:a,ready:c,newSpots:r}}function Dd(i){let t=[];for(let e of he)i.unlocked.includes(e.id)&&e.cos.forEach((n,s)=>{s&&!(i.owned[e.id]||[]).includes(s)&&t.push({c:e,o:n,i:s})});return t.sort((e,n)=>e.o.price-n.o.price)}var i0,he,ms,s0,el,$o,o0=sn(()=>{i0=[["spd","\uC18D\uB3C4"],["turn","\uD68C\uC804\uB825"],["trick","\uD2B8\uB9AD"],["bal","\uADE0\uD615"]],he=[{id:"jun",name:"\uAC15\uC900",role:"\uC62C\uB77C\uC6B4\uB4DC \uB77C\uC774\uB354",color:"#22b8cf",desc:"\uC5B4\uB514\uC11C\uB4E0 \uD754\uB4E4\uB9BC \uC5C6\uB294 \uADE0\uD615\uD30C. \uCCAB \uD30C\uB3C4\uB97C \uD568\uAED8\uD560 \uB4E0\uB4E0\uD55C \uD30C\uD2B8\uB108.",st:{spd:7,turn:7,trick:6,bal:8},cos:[{n:"\uB525\uC624\uC158 \uC6FB\uC288\uD2B8",style:0,c:["#0e8fa8","#1b2430","#e9f1f2"],price:0},{n:"\uBE14\uB8E8 \uBCF4\uB4DC\uC20F",style:2,c:["#1677c4","#0d3260","#8fe3f5"],price:400}]},{id:"seoyun",name:"\uC5D0\uBC00\uB9AC",role:"\uCE74\uBE59\uC758 \uC5EC\uC655",color:"#ff7a6b",desc:"\uCE98\uB9AC\uD3EC\uB2C8\uC544 \uCD9C\uC2E0 \uCE74\uBE59 \uC7A5\uC778. \uCE7C\uB85C \uBCA0\uB4EF \uB0A0\uCE74\uB85C\uC6B4 \uD134.",st:{spd:7,turn:9,trick:7,bal:7},need:["m1","m2"],cos:[{n:"\uCF54\uB784 \uC6FB\uC288\uD2B8",style:0,c:["#e2604f","#23262e","#e2604f"],price:0},{n:"\uCF54\uB784 \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#ef6a5b","#b8433a","#fff1e0"],price:800},{n:"\uB9C8\uB9B0 \uC2A4\uD2B8\uB77C\uC774\uD504",style:2,mode:1,pat:1,c:["#1f4e9c","#f4f4f0","#e8505b"],price:950},{n:"\uD2B8\uB85C\uD53C\uCEEC \uD50C\uB77C\uC6CC",style:2,mode:2,pat:2,c:["#ff9f1c","#c2185b","#fff3d6"],price:1100},{n:"\uC120\uC14B \uAE00\uB85C\uC6B0 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff4f7b","#c2255c","#ffd166"],price:2500}]},{id:"harin",name:"\uD074\uB85C\uC774",role:"\uC5D0\uC5B4 \uC2A4\uD398\uC15C\uB9AC\uC2A4\uD2B8",color:"#2fd6b5",desc:"\uACF5\uC911\uC774 \uACE7 \uBB34\uB300\uC778 \uC544\uC77C\uB79C\uB4DC\uACC4 \uD2B8\uB9AD \uBA54\uC774\uCEE4.",st:{spd:8,turn:7,trick:10,bal:6},need:["m3","m4"],price:500,cos:[{n:"\uBBFC\uD2B8 \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#6ccfb9","#1b2a4a","#f2d23c"],price:0},{n:"\uC120\uC14B \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#f2a516","#d9532b","#fff3d6"],price:900},{n:"\uBBFC\uD2B8 \uC6E8\uC774\uBE0C",style:2,mode:0,pat:3,c:["#17b8a3","#0b5d63","#ffffff"],price:1050},{n:"\uC5D0\uBA54\uB784\uB4DC \uB3C4\uD2B8",style:2,mode:2,pat:4,c:["#0f7a4f","#f5f0dc","#f7d046"],price:1200},{n:"\uACE8\uB4DC \uB9AC\uD504 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#12a37a","#0b6b50","#ffd45e"],price:2800}]},{id:"roa",name:"\uC18C\uD53C\uC544",role:"\uBE45\uC6E8\uC774\uBE0C \uCC54\uD53C\uC5B8",color:"#9b83ff",desc:"\uC9C0\uC911\uD574\uC5D0\uC11C \uC628 \uC804\uC124\uC758 \uCC54\uD53C\uC5B8. \uBAA8\uB4E0 \uB2A5\uB825\uC774 \uCD5C\uC0C1\uAE09.",st:{spd:10,turn:9,trick:9,bal:9},need:["m5","m6"],price:1e3,cos:[{n:"\uBC14\uC774\uC62C\uB81B \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#5e3bb8","#1c1a24","#8a6be0"],price:0},{n:"\uBC14\uC774\uC62C\uB81B \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#6a4be0","#2b1d7a","#f0c35a"],price:1e3},{n:"\uB85C\uC3D8 \uACE8\uB4DC",style:2,mode:2,pat:3,c:["#c8102e","#7d0a1c","#f0c35a"],price:1150},{n:"\uBBF8\uB4DC\uB098\uC787 \uD50C\uB85C\uB7F4",style:2,mode:1,pat:2,c:["#1e2244","#c77dff","#f0c35a"],price:1300},{n:"\uBBF8\uB4DC\uB098\uC787 \uACE8\uB4DC \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#1b1b24","#3a3347","#f0c35a"],price:3e3}]},{id:"camila",name:"\uCE74\uBC00\uB77C",role:"\uB9AC\uB4EC \uCE74\uBC84",color:"#ffc21a",desc:"\uB9AC\uC6B0 \uD574\uBCC0\uC5D0\uC11C \uC790\uB780 \uB9AC\uB4EC \uCC9C\uC7AC. \uD68C\uC804\uACFC \uADE0\uD615\uC774 \uB6F0\uC5B4\uB098\uC694.",st:{spd:8,turn:10,trick:9,bal:9},need:["m9","m10"],price:1600,cos:[{n:"\uC0BC\uBC14 \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#f2c312","#17733a","#f2c312"],price:0},{n:"\uC774\uD30C\uB124\uB9C8 \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#f5c518","#1f8a46","#ffffff"],price:1100},{n:"\uD558\uC774\uBE44\uC2A4\uCEE4\uC2A4 \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:2,c:["#ff5a5f","#ffd23f","#2a9d8f"],price:1350},{n:"\uB9AC\uC6B0 \uACE8\uB4DC \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#1fb35a","#14803f","#ffd23f"],price:3300}]},{id:"ingrid",name:"\uC789\uADF8\uB9AC\uB4DC",role:"\uC544\uC774\uC2A4 \uC2A4\uD504\uB9B0\uD130",color:"#8fd3ff",desc:"\uCC28\uAC00\uC6B4 \uBD81\uD574\uB97C \uAC00\uB974\uB294 \uB178\uB974\uC6E8\uC774\uC758 \uC2A4\uD53C\uB4DC \uC2A4\uD0C0.",st:{spd:10,turn:9,trick:9,bal:10},need:["m11","m12"],price:2400,cos:[{n:"\uD53C\uC624\uB974 \uC6FB\uC288\uD2B8",style:0,c:["#a9d6f5","#3c4350","#f4f8ff"],price:0},{n:"\uAE00\uB808\uC774\uC154 \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#7cc8f2","#2d6fa8","#ffffff"],price:1200},{n:"\uB178\uB974\uB515 \uC2A4\uD2B8\uB77C\uC774\uD504",style:2,mode:0,pat:1,c:["#e23d4f","#ffffff","#1d3557"],price:1400},{n:"\uC624\uB85C\uB77C \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#2f8fe0","#1d5fae","#f4f8ff"],price:3600}]},{id:"victoria",name:"\uBE45\uD1A0\uB9AC\uC544",role:"\uC6D4\uB4DC \uD22C\uC5B4 \uB808\uC804\uB4DC",color:"#ff4fa8",desc:"\uBAA8\uB4E0 \uBC14\uB2E4\uB97C \uC815\uBCF5\uD55C \uC6D4\uB4DC \uD22C\uC5B4\uC758 \uC804\uC124.",st:{spd:10,turn:10,trick:10,bal:10},need:["m13","m14"],price:3500,cos:[{n:"\uB9C8\uC820\uD0C0 \uC6FB\uC288\uD2B8",style:0,c:["#e0198a","#17161c","#e0198a"],price:0},{n:"\uBCF8\uB2E4\uC774 \uB3C4\uD2B8 \uBE44\uD0A4\uB2C8",style:2,mode:1,pat:4,c:["#e0198a","#ffe0f0","#1b1b24"],price:1300},{n:"\uB8E8\uBE44 \uC6E8\uC774\uBE0C \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:3,c:["#b3001b","#ff5d73","#ffd166"],price:1500},{n:"\uB808\uC804\uB4DC \uB9C8\uC820\uD0C0 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff1f8f","#a3005a","#ffd700"],price:4e3}]},{id:"yuna",name:"\uC720\uB098",role:"K-\uC6E8\uC774\uBE0C \uC5D0\uC774\uC2A4",color:"#4f8dff",desc:"\uBD80\uC0B0 \uC1A1\uC815\uC5D0\uC11C \uC790\uB780 \uD55C\uAD6D\uC758 \uC5D0\uC774\uC2A4. \uAC70\uCE68\uC5C6\uB294 \uC18D\uB3C4\uC640 \uD654\uB824\uD55C \uD2B8\uB9AD.",st:{spd:10,turn:9,trick:10,bal:10},need:["m15","m16"],price:3700,cos:[{n:"\uB124\uC774\uBE44 \uC6FB\uC288\uD2B8",style:0,c:["#eef1f6","#1c2a4f","#d6283a"],price:0},{n:"\uC1A1\uC815 \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#1f3f8c","#d6283a","#ffffff"],price:1300},{n:"\uB9C8\uB9B0 \uD654\uC774\uD2B8 \uBE44\uD0A4\uB2C8",style:2,mode:0,pat:1,c:["#f4f4f0","#1f3f8c","#d6283a"],price:1500},{n:"\uC0AC\uD30C\uC774\uC5B4 \uBE14\uB8E8 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#2552d9","#132f80","#ffffff"],price:4e3}]},{id:"mio",name:"\uBBF8\uC624",role:"\uC0AC\uCFE0\uB77C \uD50C\uB85C\uC6B0",color:"#ff9fb8",desc:"\uC77C\uBCF8 \uC1FC\uB09C \uD574\uBCC0\uC758 \uC2A4\uD0C0. \uAF43\uC78E\uCC98\uB7FC \uBD80\uB4DC\uB7FD\uAC8C \uD750\uB974\uB294 \uCE74\uBE59.",st:{spd:9,turn:10,trick:10,bal:10},need:["m17","m18"],price:3900,cos:[{n:"\uC0AC\uCFE0\uB77C \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#f4a6b8","#3a3c45","#ffffff"],price:0},{n:"\uC1FC\uB09C \uD53C\uCE58 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#ff9e80","#e0605a","#ffffff"],price:1300},{n:"\uBC9A\uAF43 \uD50C\uB77C\uC6CC \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:2,c:["#fff0f4","#f08aa8","#ffd1dc"],price:1500},{n:"\uC0AC\uCFE0\uB77C \uD551\uD06C \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff8fab","#d9567a","#ffffff"],price:4e3}]}],ms=[{id:"m1",s:"3,000\uC810",t:"\uD55C \uD310\uC5D0 3,000\uC810",k:"score",goal:3e3,reward:80},{id:"m2",s:"\uD2B8\uB9AD 3\uD68C",t:"\uC5D0\uC5B4 \uD2B8\uB9AD 3\uD68C \uC131\uACF5 (\uD55C \uD310)",k:"tricks",goal:3,reward:80},{id:"m3",s:"60\uCD08 \uB77C\uC774\uB529",t:"\uD55C \uD310\uC5D0 60\uCD08 \uB77C\uC774\uB529",k:"time",goal:60,reward:120},{id:"m4",s:"\uCF64\uBCF4 x4",t:"\uCF64\uBCF4 x4 \uB2EC\uC131",k:"combo",goal:4,reward:120},{id:"m5",s:"15,000\uC810",t:"\uD55C \uD310\uC5D0 15,000\uC810",k:"score",goal:15e3,reward:180},{id:"m6",s:"\uB204\uC801 \uD2B8\uB9AD 30",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 30\uD68C \uC131\uACF5",k:"totalTricks",goal:30,reward:180},{id:"m7",t:"\uCF54\uC778 \uB204\uC801 200\uAC1C \uBAA8\uC73C\uAE30",k:"totalCoins",goal:200,reward:120},{id:"m8",t:"\uCF64\uBCF4 x6 \uB2EC\uC131",k:"combo",goal:6,reward:150},{id:"m9",s:"20,000\uC810",t:"\uD55C \uD310\uC5D0 20,000\uC810",k:"score",goal:2e4,reward:200},{id:"m10",s:"\uD29C\uBE0C 6\uCD08",t:"\uD29C\uBE0C \uB77C\uC774\uB4DC 6\uCD08 \uBC84\uD2F0\uAE30",k:"tube",goal:6,reward:200},{id:"m11",s:"25,000\uC810",t:"\uD55C \uD310\uC5D0 25,000\uC810",k:"score",goal:25e3,reward:250},{id:"m12",s:"\uD2B8\uB9AD 15\uD68C",t:"\uC5D0\uC5B4 \uD2B8\uB9AD 15\uD68C \uC131\uACF5 (\uD55C \uD310)",k:"tricks",goal:15,reward:250},{id:"m13",s:"30,000\uC810",t:"\uD55C \uD310\uC5D0 30,000\uC810",k:"score",goal:3e4,reward:300},{id:"m14",s:"\uB204\uC801 \uD2B8\uB9AD 150",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 150\uD68C \uC131\uACF5",k:"totalTricks",goal:150,reward:300},{id:"m15",s:"\uCF64\uBCF4 x10",t:"\uCF64\uBCF4 x10 \uB2EC\uC131",k:"combo",goal:10,reward:300},{id:"m16",s:"35,000\uC810",t:"\uD55C \uD310\uC5D0 35,000\uC810",k:"score",goal:35e3,reward:300},{id:"m17",s:"\uD29C\uBE0C 8\uCD08",t:"\uD29C\uBE0C \uB77C\uC774\uB4DC 8\uCD08 \uBC84\uD2F0\uAE30",k:"tube",goal:8,reward:300},{id:"m18",s:"\uB204\uC801 \uD2B8\uB9AD 200",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 200\uD68C \uC131\uACF5",k:"totalTricks",goal:200,reward:300}],s0="bigwave_save_v1",el=()=>({coins:0,best:{},unlocked:["jun"],done:[],prog:{},owned:{},wear:{},sel:"jun",q:"auto",vol:.8,music:!0,tut:0,spot:"waikiki",spots:["waikiki"],spotBest:{},v:4});$o=(i,t)=>t>0&&!i.unlocked.includes(he[t].id)&&i.unlocked.includes(he[t-1].id)&&he[t].need.every(e=>i.done.includes(e))});var Vb=X0(()=>{zc();li();ym();qr();Hu();bd();n0();Pd();o0();$c();Td();var X=i=>document.getElementById(i),xs=i=>[...document.querySelectorAll(i)],S0=new URLSearchParams(location.search),nt=r0();Jt.vol=nt.vol;Jt.music=nt.music;var ne=i=>Math.floor(i).toLocaleString("ko-KR"),Bd=navigator.userAgent,xb=/iP(hone|ad|od)/.test(Bd)||/Macintosh/.test(Bd)&&navigator.maxTouchPoints>1,jd=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,a0=xb||/Android|Mobi/.test(Bd);for(let i of["gesturestart","gesturechange","gestureend","dblclick"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{(i.touches.length>1||!i.target.closest(".box,.panel,input,.cards,#slist"))&&i.preventDefault()},{passive:!1});var c0=0;document.addEventListener("touchend",i=>{let t=Date.now();if(t-c0<320&&!i.target.closest("input")){i.preventDefault();let e=i.target.closest("button,.portrait");e&&!e.classList.contains("cb")&&e.click()}c0=t},{passive:!1});for(let i of["touchend","pointerup","keydown","click"])document.addEventListener(i,()=>{(!Jt.ctx||Jt.ctx.state!=="running")&&Jt.unlock()},!0);document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("click",i=>{i.target.closest("button:not(.cb)")&&re.click()},!0);var il=0,w0=1;async function cl(i,t=1){let e=await fetch(i);if(!e.ok)throw new Error(i);if(!e.body||!e.body.getReader){let c=await e.arrayBuffer();return il+=t,Nd(),c}let n=+e.headers.get("content-length")||5e5,s=e.body.getReader(),r=[],o=0,a=0;for(;;){let{done:c,value:l}=await s.read();if(c)break;r.push(l),o+=l.length;let h=Math.min(t,t*o/n);il+=h-a,a=h,Nd()}return il+=t-a,Nd(),await new Blob(r).arrayBuffer()}function Nd(){X("lbar").style.width=Math.min(100,il/w0*100)+"%"}var E0=(i,t)=>URL.createObjectURL(new Blob([i],{type:t})),vb=new ci;async function zs(i,t,e){let n=E0(await cl("assets/"+i+".webp"),"image/webp"),s=await vb.loadAsync(n);return setTimeout(()=>URL.revokeObjectURL(n),5e3),t&&(s.wrapS=s.wrapT=ri),e&&(s.colorSpace=xe),s.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()),s}var ge;try{ge=new cc({canvas:X("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(i){throw X("ltxt").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C WebGL\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694.",i}ge.toneMapping=bu;ge.toneMappingExposure=1;ge.shadowMap.enabled=!0;ge.shadowMap.type=Mu;X("gl").addEventListener("webglcontextlost",i=>{i.preventDefault()});X("gl").addEventListener("webglcontextrestored",()=>location.reload());var T0=[{dpr:1,px:9e5,spray:.4,sh:0},{dpr:1.75,px:18e5,spray:.7,sh:1024},{dpr:a0?3:2,px:a0?32e5:45e5,spray:1,sh:2048}],Ws=2,ll=1,fi=new Io,Vi=new Ie(55,1,.1,6e3),Jr=Bu();fi.add(Jr.mesh);var fn=new Io,di=new Ie(28,1,.1,500),da=Bu().mesh;da.material.uniforms.uSky=Jr.U.uSky;da.renderOrder=-10;da.frustumCulled=!1;fn.add(da);var sa=new Di(16773340,2.4);sa.position.copy(Vo).multiplyScalar(20);fi.add(sa,sa.target);fi.add(new Cc(13625087,1923686,.6));var Pn=new Di(16772829,1.9);Pn.position.set(1.8,3.2,4.2);Pn.castShadow=!0;Object.assign(Pn.shadow.camera,{left:-1.6,right:1.6,top:2.4,bottom:-1,near:1,far:12});Pn.shadow.bias=-4e-4;Pn.shadow.normalBias=.015;Pn.shadow.radius=4;fn.add(Pn);var A0=new Di(16767408,1.8);A0.position.set(-3,3,-3);fn.add(A0);var R0=new Di(16771548,.9);R0.position.set(-3,1,3);fn.add(R0);var Ve,Dt,gs={},Xs="load",bn=!1,ti=0,Ln="select",nn=0,Mn=0,Dn=!1,ei=.25,ra=0,qs=0,kd={},oa=0,$r=0;function C0(){let i=document.documentElement;return[Math.round(innerWidth||i.clientWidth),Math.round(innerHeight||i.clientHeight)]}var aa=()=>{Qd(),I0()};function Qd(){let[i,t]=C0(),e=T0[Ws];oa=i,$r=t;let n=document.documentElement.style;n.setProperty("--app",t+"px"),n.setProperty("--vh",t/100+"px");let s=Math.min(devicePixelRatio||1,e.dpr);s=Math.min(s,Math.sqrt(e.px/(i*t))),s=Math.max(.6,s*ll),ge.setPixelRatio(s),ge.setSize(i,t,!1),Vi.aspect=di.aspect=i/t,Vi.updateProjectionMatrix(),di.updateProjectionMatrix()}function hl(i){Ws=i,ll=1;let t=T0[i];Ve&&(Ve.ocean.setQuality(i),Ve.spray.clear(),Ve.spray.cap=Math.floor(Ve.spray.max*t.spray),Ve.spray.i=0),Pn.castShadow=t.sh>0,t.sh&&Pn.shadow.mapSize.x!==t.sh&&(Pn.shadow.mapSize.set(t.sh,t.sh),Pn.shadow.map&&(Pn.shadow.map.dispose(),Pn.shadow.map=null)),Qd()}function zd(){Jd=!1,k0=0,hl({high:2,mid:1,low:0}[nt.q]??2)}var pl=()=>{scrollTo(0,0),aa();for(let i of[120,350,800])setTimeout(aa,i)};addEventListener("resize",aa);addEventListener("orientationchange",pl);addEventListener("pageshow",pl);window.visualViewport&&visualViewport.addEventListener("resize",aa);window.screen.orientation&&window.screen.orientation.addEventListener("change",pl);document.addEventListener("visibilitychange",()=>{document.hidden||pl()});setInterval(()=>{let[i,t]=C0();(i!==oa||t!==$r)&&aa()},500);var l0={title:["#1d3a52","#0a1c2a"],select:["#3a566a","#0a1c2a"],spots:["#0b2a3c","#061624"],hud:["#0b2a3c","#0a2233"]};function _b(i){let[t,e]=l0[i]||l0.hud;document.documentElement.style.backgroundColor=e,document.body.style.backgroundColor=e,X("cap").style.backgroundColor=t}var ml={},ca=(i,t)=>ml[i.id+t]||"assets/p_"+i.id+"0.webp";async function sl(i){return gs[i]?gs[i]:Ud[i]||(Ud[i]=(async()=>{let[e,n]=await Promise.all([cl("assets/"+i+".glb",4),cl("assets/"+i+"_skin_lo.webp",1)]),s=E0(n,"image/webp"),r=await Um(e,s);return setTimeout(()=>URL.revokeObjectURL(s),5e3),r.tex.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()),gs[i]=r,Hd.push(()=>yb(i,r)),r})().catch(e=>{throw delete Ud[i],e}))}var Ud={},Hd=[];async function yb(i,t){if(Ws===0)return;let e=await zs(i+"_skin",0,1);e.flipY=!1;let n=t.tex;t.tex=e;for(let s of["s","g"]){let r=kd[i+s];if(r)for(let o of["body","shorts"])r.meshes[o]&&(r.meshes[o].material.map=e)}n.dispose()}async function Vd(){for(;Hd.length;)try{await Hd.shift()()}catch{}}function gl(i,t){let e=i+t;return kd[e]||(kd[e]=new Yc(gs[i]))}var un=new se;fn.add(un);var en=null,dn=null;function Mb(i){i.sand.repeat.set(35,35);let t=new Ht(new Sc(70,64).rotateX(-Math.PI/2),new be({map:i.sand,roughness:1,bumpMap:i.sand,bumpScale:.6}));t.receiveShadow=!0,fn.add(t);let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(30,20,10,.5)"),s.addColorStop(1,"rgba(30,20,10,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new Ht(new ss(1.1,.9).rotateX(-Math.PI/2),new cn({map:new oi(e),transparent:!0,depthWrite:!1}));r.position.y=.005,fn.add(r),fn.fog=new lc(11123915,25,110);let o=new Ht(new kr(60,400,64).rotateX(-Math.PI/2),new cn({color:4161434,fog:!0}));o.position.y=-.05,fn.add(o)}function Gd(i,t,e){if(!gs[i.id])return;let n=gl(i.id,"s");dn&&dn!==n&&un.remove(dn.group),dn=n,un.add(n.group),n.setCostume(i.cos[t]),n.setSilhouette(e?1:0),en&&un.remove(en),en=e?null:Wc([i.color,i.cos[t].c[1],"#cfd8de"]),en&&(en.position.set(.62,.95,-.6),en.rotation.order="ZYX",en.rotation.set(Math.PI/2,.35,-.07),en.scale.setScalar(.92),un.add(en))}function bb(){let i=innerWidth,t=innerHeight,e=document.querySelector(".panel"),n,s=X("portrait"),r=s.offsetLeft+s.offsetWidth;if(i>t)n={x:r-10,y:30,w:Math.max(140,(e.offsetLeft||i*.55)-r+10),h:t-30};else{let o=Math.max(60,document.querySelector(".top").getBoundingClientRect().bottom+4);n={x:i*.16,y:o,w:i*.8,h:(e.offsetTop||t*.55)-o+2}}return n}function I0(){let i=document.querySelector(".panel"),t=X("select").style;t.setProperty("--sh",i.offsetTop+8+"px"),t.setProperty("--sw",i.offsetLeft+"px")}var jo=null;function Sb(i,t,e,n,s){let r=s.height,o=0,a=r*1.06,c=r*.5,h=a*e/Math.max(120,n.h-16)/(2*Math.tan(Vr.degToRad(i.fov/2)));i.position.set(0,c+.25*(1-o),h),i.lookAt(0,c,0),i.setViewOffset(t,e,t/2-(n.x+n.w/2),e/2-(n.y+n.h/2),t,e),i.updateProjectionMatrix()}var Ys={},wb=(i,t)=>Ys[i.id+t]||ca(i,t);function Wd(i){for(let t=1;t<i.cos.length;t++){let e=i.id+t;if(Ys[e])continue;let n=gl(i.id,"s"),s=dn;s&&un.remove(s.group),en&&(en.visible=!1),un.add(n.group);let r=un.rotation.y;n.setCostume(i.cos[t]),n.setSilhouette(0),n.pose(Kc(1,n.L.fem)),un.rotation.y=.3;let o=360,a=480,c=ge.getPixelRatio(),l=new Ie(24,o/a,.1,500),h=n.L,u=h.neck+.012,d=u-h.height*.31;l.position.set(0,d+.05,h.height*.62/(2*Math.tan(Vr.degToRad(12)))),l.lookAt(0,d,0);let f=innerWidth,g=innerHeight,x=Math.min(1,f/o,g/a),m=Math.floor(o*x),p=Math.floor(a*x);ge.setViewport(0,0,m,p),ge.setScissor(0,0,m,p),ge.setScissorTest(!0),ge.render(fn,l);let M=document.createElement("canvas");M.width=Math.floor(m*c),M.height=Math.floor(p*c);let _=M.getContext("2d");try{_.drawImage(ge.domElement,0,ge.domElement.height-M.height,M.width,M.height,0,0,M.width,M.height);let v=M.toDataURL("image/jpeg",.9);Ys[e]=v}catch{}ge.setScissorTest(!1),ge.setViewport(0,0,f,g),un.remove(n.group),s&&un.add(s.group),en&&(en.visible=!0),un.rotation.y=r}}var Eb=i=>'<span class="stars">'+"\u2605".repeat(i)+"<i>"+"\u2605".repeat(6-i)+"</i></span>";function ul(){Ks("spots"),P0()}function P0(){xs(".coins").forEach(i=>i.textContent=ne(nt.coins)),nt.spots.includes(nt.spot)||(nt.spot="waikiki"),X("slist").innerHTML=ze.map((i,t)=>{let e=nt.spots.includes(i.id),n=nt.spotBest[i.id];return'<button class="spot'+(i.id===nt.spot?" sel":"")+(e?"":" locked")+'" data-s="'+i.id+'"><img alt="" src="assets/s_'+i.id+'.webp"><div class="lv lv'+i.stars+'">'+i.lv+'</div><div class="pay"><span class="coin">x'+i.coin.toFixed(1)+'</span></div><div class="stx"><div class="sh"><b>'+i.n+"</b>"+Eb(i.stars)+"</div><small>"+i.loc+(n?" \xB7 \uCD5C\uACE0 "+ne(n):"")+"</small><p>"+(e?i.desc:"\u{1F512} "+ze[t-1].n+"\uC5D0\uC11C \uD55C \uD310\uC5D0 "+ne(i.need)+"\uC810 \xB7 \uBCF4\uC0C1 "+ne(i.prize)+" \uCF54\uC778")+"</p></div></button>"}).join(""),X("bPlay").textContent=Ad(nt.spot).n+"\uC5D0\uC11C \uD30C\uB3C4 \uD0C0\uAE30"}X("slist").onclick=i=>{let t=i.target.closest(".spot");if(!t)return;let e=ze.findIndex(s=>s.id===t.dataset.s);if(!nt.spots.includes(ze[e].id))return jr(ze[e-1].n+"\uC5D0\uC11C "+ne(ze[e].need)+"\uC810\uC744 \uB118\uAE30\uBA74 \uC5F4\uB824\uC694");nt.spot=ze[e].id,ui(nt);let n=X("slist").scrollTop;P0(),X("slist").scrollTop=n};X("bPlay").onclick=()=>ef(nn,!0);X("bSBack").onclick=()=>{Ks("select"),pn()};function Tb(i){Dt.spot=i;let t=Ve.ocean.U;t.HOR.value.set(...i.sky[0]),t.uZen.value.set(...i.sky[1]),t.uGrade.value.set(i.sky[2],i.sky[3]),t.uLight.value.set(...i.light),t.uDeep.value.set(...i.deep),t.uMid.value.set(...i.mid),t.uGlow.value.set(...i.glow),t.uWx.value.set(1+(i.storm||0)*2.5+(i.stars-1)*.15,0),Ve.spray.mat.uniforms.uLight.value.set(...i.light),sa.color.setHex(i.sun),sa.intensity=i.storm?1.6:2.4,Ve.coast.set(i)}function Ks(i){Xs=i,_b(i);for(let t of["title","select","spots","hud"])X(t).classList.toggle("on",t===i);i==="title"&&Ab()}var h0;function jr(i){X("toast").textContent=i,X("toast").classList.add("on"),clearTimeout(h0),h0=setTimeout(()=>X("toast").classList.remove("on"),2e3)}function Ab(){let i=Math.max(0,...Object.values(nt.best));X("tbest").innerHTML=(i?"\uCD5C\uACE0 \uAE30\uB85D "+ne(i)+"\uC810 \xB7 ":"")+'<span class="coin">'+ne(nt.coins)+"</span>"+(Dd(nt).some(t=>t.o.price<=nt.coins)?'<br><span style="color:var(--gold);font-weight:800">\u{1F457} \uC0B4 \uC218 \uC788\uB294 \uC758\uC0C1\uC774 \uC788\uC5B4\uC694!</span>':"")}var Gs=i=>nt.unlocked.includes(i.id),Hi=i=>nt.wear[i.id]||0,Qo=(i,t)=>t===0||(nt.owned[i.id]||[]).includes(t),u0=i=>ms.find(t=>t.id===i),L0=i=>i.k==="combo"?(nt.prog[i.id]||0)+"/"+i.goal:ne(Math.min(i.goal,nt.prog[i.id]||0))+"/"+ne(i.goal);function pn(){let i=he[nn],t=Gs(i),e=Ln==="shop"?Mn:Hi(i);document.documentElement.style.setProperty("--ac",i.color),xs(".coins").forEach(u=>u.textContent=ne(nt.coins));let n=X("cards").scrollLeft;X("cards").innerHTML=he.map((u,d)=>{let f=Gs(u),g=f?"":'<div class="locki">\u{1F512}'+u.need.map(x=>"<i>"+u0(x).s+"</i>").join("")+"</div>";return'<button class="card'+(d===nn?" sel":"")+(f||$o(nt,d)?"":" sil")+'" style="--c:'+u.color+'" data-i="'+d+'"><img alt="" src="'+ca(u,f?Hi(u):0)+'">'+g+(f&&u.cos.some((x,m)=>!Qo(u,m)&&x.price<=nt.coins)?'<i class="new"></i>':"")+"<span>"+(f?u.name:$o(nt,d)?u.name+" \uC601\uC785":"???")+"</span></button>"}).join("");{let u=X("cards");if(u.scrollLeft=n,u._c!==nn){u._c=nn;let d=u.children[nn];u.scrollLeft=d.offsetLeft-u.clientWidth/2+d.clientWidth/2}}let s=$o(nt,nn),r=t||s,o=e===0||!!ml[i.id+e],a=Ys[i.id+e];X("select").classList.toggle("shopping",Ln==="shop"),X("select").classList.toggle("hero",!t||!Dn),X("select").classList.toggle("ins",t&&!o&&!!a),X("portrait").className="portrait"+(r?"":" sil");let c=ca(i,t?e:0);X("pimg").getAttribute("src")!==c&&(X("pimg").src=c,X("herobg").style.backgroundImage="url("+c+")"),X("herobg").style.display=r?"":"none",a&&!o&&(X("iimg").src=a,X("iname").textContent=i.cos[e].n),X("hname").textContent=r?i.name:"\uC7A0\uAE34 \uB77C\uC774\uB354",X("hrole").textContent=i.role,X("hbest").textContent=t&&nt.best[i.id]?"\uCD5C\uACE0 "+ne(nt.best[i.id]):"",X("bZoom").textContent=Dn?"\u{1F4F7} \uD504\uB85C\uD544 \uBCF4\uAE30":"\u{1F504} 3D \uBCF4\uAE30",X("cname").textContent=t?i.name:"\uC7A0\uAE34 \uB77C\uC774\uB354",X("crole").textContent=i.role,X("cbest").textContent=t&&nt.best[i.id]?"\uCD5C\uACE0 "+ne(nt.best[i.id]):"",s&&(X("hbest").textContent="\uC601\uC785\uD560 \uC218 \uC788\uC5B4\uC694!"),X("cdesc").textContent=r?i.desc:"\uBBF8\uC158\uC744 \uB2EC\uC131\uD574 \uC0C8 \uB77C\uC774\uB354\uB97C \uC601\uC785\uD558\uC138\uC694.",X("stats").innerHTML=i0.map(([u,d])=>'<div class="stat"><label>'+d+'</label><div><i style="width:'+i.st[u]*10+'%"></i></div><u>'+i.st[u]+"</u></div>").join(""),X("stats").style.display=!t&&innerHeight<900&&innerWidth<innerHeight?"none":"",X("need").style.display=t?"none":"",X("need").innerHTML=t?"":(i.price?'<div class="'+(nt.coins>=i.price?"ok":"")+'"><span>\uC601\uC785 \uBE44\uC6A9</span><span class="coin">'+ne(i.price)+"</span></div>":"")+(Gs(he[nn-1])?"":"<div><span>\uBA3C\uC800 \uC55E \uB77C\uC774\uB354\uB97C \uD574\uAE08\uD558\uC138\uC694</span></div>")+i.need.map(u=>{let d=u0(u),f=nt.done.includes(u);return'<div class="'+(f?"ok":"")+'"><span>'+(f?"\u2713 ":"")+d.t+"</span><span>"+L0(d)+"</span></div>"}).join(""),X("selBody").style.display=Ln==="shop"?"none":"",X("shopBody").style.display=Ln==="shop"?"":"none",X("selT").textContent=Ln==="shop"?"\uC758\uC0C1 \uC0C1\uC810":"\uB77C\uC774\uB354 \uC120\uD0DD",X("bShop").disabled=!t;let l=t?i.cos.filter((u,d)=>!Qo(i,d)&&u.price<=nt.coins).length:0;X("bShop").innerHTML="\u{1F457} \uC758\uC0C1 \uC0C1\uC810"+(l?'<span class="badge">\uC0B4 \uC218 \uC788\uC5B4\uC694 '+l+"</span>":""),X("bZoom").style.visibility=t?"":"hidden";let h=X("bGo");if(Ln==="shop"){X("items").innerHTML=i.cos.map((d,f)=>'<button class="item'+(f===Mn?" sel":"")+(d.micro?" prem":"")+'" data-i="'+f+'"><img alt="" src="'+wb(i,f)+'"><div>'+(d.micro?"<em>\u2605 \uD504\uB9AC\uBBF8\uC5C4</em>":"")+"<b>"+d.n+"</b><small>"+(Hi(i)===f?'<span class="ok">\uCC29\uC6A9 \uC911</span>':Qo(i,f)?"\uBCF4\uC720":'<span class="coin'+(d.price<=nt.coins?" can":"")+'">'+ne(d.price)+"</span>")+"</small></div></button>").join("");let u=i.cos[Mn];h.disabled=Hi(i)===Mn,h.textContent=Hi(i)===Mn?"\uCC29\uC6A9 \uC911":Qo(i,Mn)?"\uCC29\uC6A9\uD558\uAE30":nt.coins>=u.price?ne(u.price)+" \uCF54\uC778\uC73C\uB85C \uAD6C\uB9E4":ne(u.price-nt.coins)+" \uCF54\uC778\uC774 \uB354 \uD544\uC694\uD574\uC694 ("+ne(nt.coins)+"/"+ne(u.price)+")",X("note").textContent="\uD30C\uB3C4 \uC704 \uCF54\uC778\uACFC \uC810\uC218\xB7\uD2B8\uB9AD \uBCF4\uB108\uC2A4\uB85C \uBAA8\uC544\uC694"}else s?(h.disabled=!1,h.textContent=nt.coins>=i.price?ne(i.price)+" \uCF54\uC778\uC73C\uB85C \uC601\uC785":ne(i.price-nt.coins)+" \uCF54\uC778\uC774 \uB354 \uD544\uC694\uD574\uC694 ("+ne(nt.coins)+"/"+ne(i.price)+")",X("note").textContent=""):(h.disabled=!t||!gs[i.id],h.textContent=t?gs[i.id]?"\uB2E4\uC74C \xB7 \uC11C\uD551 \uC7A5\uC18C \uC120\uD0DD":"\uBD88\uB7EC\uC624\uB294 \uC911\u2026":"\u{1F512} \uC7A0\uAE40",X("note").textContent="");Gd(i,e,!t),I0()}async function D0(i){nn=i,Mn=Hi(he[i]);let t=he[i];if(Gs(t)&&(nt.sel=t.id,ui(nt)),qs=3,pn(),!gs[t.id]){dn&&(un.remove(dn.group),dn=null),en&&(un.remove(en),en=null);try{await sl(t.id)}catch{jr("\uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694");return}}await Vd(),Wd(t),nn===i&&pn()}X("cards").onclick=i=>{let t=i.target.closest(".card");if(!t)return;let e=+t.dataset.i;if(Ln==="shop"&&!Gs(he[e]))return jr("\uC7A0\uAE34 \uB77C\uC774\uB354\uC608\uC694");D0(e)};X("items").onclick=i=>{let t=i.target.closest(".item");t&&(Mn=+t.dataset.i,pn())};X("portrait").onclick=()=>{Dn&&(Dn=!1,pn())};X("bZoom").onclick=()=>{Dn=!Dn,ei=.3,qs=4,pn()};X("inset").onclick=()=>{Dn=!0,ei=.3,qs=4,pn()};X("bShop").onclick=()=>{Ln="shop",Dn=!0,ei=.3,Mn=Hi(he[nn]),pn()};X("bBack").onclick=()=>{Ln==="shop"?(Ln="select",Dn=!1,pn()):Ks("title")};X("bStart").onclick=()=>na();function na(i){Ln="select",Dn=!1,Ks("select"),D0(i??Math.max(0,he.findIndex(t=>t.id===nt.sel)))}X("bGo").onclick=()=>{let i=he[nn];if(Ln==="select"){if(Gs(i))return ul();if(!$o(nt,nn))return;if(nt.coins<i.price)return jr("\uCF54\uC778\uC774 "+ne(i.price-nt.coins)+"\uAC1C \uBD80\uC871\uD574\uC694");nt.coins-=i.price,nt.unlocked.push(i.id),nt.sel=i.id,ui(nt),re.buy(),pn(),tf([i],pn);return}let t=i.cos[Mn];if(!Qo(i,Mn)){if(nt.coins<t.price)return jr("\uCF54\uC778\uC774 "+(t.price-nt.coins)+"\uAC1C \uBD80\uC871\uD574\uC694");nt.coins-=t.price,(nt.owned[i.id]=nt.owned[i.id]||[]).push(Mn),re.buy(),jr(t.n+" \uAD6C\uB9E4 \uC644\uB8CC!")}nt.wear[i.id]=Mn,ui(nt),pn()};{let i=null,t=X("stage");t.onpointerdown=e=>{i={x:e.clientX},ra=0,t.setPointerCapture(e.pointerId)},t.onpointermove=e=>{if(!i)return;let n=(e.clientX-i.x)*.012;i.x=e.clientX,ei+=n,ra=n*40,qs=4},t.onpointerup=t.onpointercancel=()=>{i=null}}function Qr(i,t){let e=X("mbox");e.className="box"+(t?" "+t:""),e.innerHTML=i,e.scrollTop=0;let n=e.querySelector(".stickyr");if(n){let s=document.createElement("div");for(s.className="mbody";e.firstChild!==n;)s.appendChild(e.firstChild);e.prepend(s),n.className="rfoot",e.classList.add("split")}X("modal").classList.add("on")}function dl(){X("modal").classList.remove("on")}var d0='<div class="stickyr"><button class="btn sub" data-close>\uB2EB\uAE30</button></div>',Vs=(i,t)=>'<div class="tl"><h3>'+i+"</h3>"+t.map(([e,n])=>"<div><span>"+e+"</span><b>"+n+"</b></div>").join("")+"</div>",f0='<div class="stickyr"><button class="btn" data-close>\uB2EB\uAE30</button></div>',p0=()=>Vs("\uACF5\uC911 \uAE30\uC220 \xB7 \uBC84\uD2BC",[["\uC2A4\uD540: 360. \uAFB9 \uB204\uB974\uBA74 540\xB7720\xB7900","\uC2A4\uD540"],["\uBC31\uD50C\uB9BD \xB7 \uD504\uB860\uD2B8\uD50C\uB9BD \xB7 \uB85C\uB370\uC624 \uD50C\uB9BD","\uD50C\uB9BD"],["\uC288\uD37C\uB9E8 \xB7 \uC54C\uB9AC\uC6C1 \xB7 \uC1FC\uBE57","\uC2A4\uD398\uC15C"],["\uC778\uB514 \xB7 \uBA54\uC18C\uB4DC \xB7 \uBBA4\uD2B8 \uADF8\uB7A9 \xB7 \uBC31 \uC544\uCE58 \uC5D0\uC5B4 (\uC548\uC804, \uAFB9 \uB204\uB974\uBA74 \uB871)","\uADF8\uB7A9"]])+Vs("\uACF5\uC911 \uAE30\uC220 \xB7 \uC2A4\uC640\uC774\uD504",Object.values(Bs).filter(i=>i.how).map(i=>[i.n,i.how]))+Vs("\uD30C\uB3C4 \uC704 \uAE30\uC220",[["\uD30C\uB3C4 \uC704\uCABD: \uC2A4\uB0C5 \xB7 \uD50C\uB85C\uD130 \xB7 \uB808\uC774\uBC31","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uB3C4 \uC911\uAC04: \uCEF7\uBC31 \xB7 360 \uC2AC\uB77C\uC774\uB4DC","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uB3C4 \uC544\uB798\uCABD: \uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 \uCEF7\uBC31 \xB7 \uC18C\uC6B8 \uC544\uCE58","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uC6CC \uCE74\uBE59","\uD06C\uAC8C \uD55C \uBC88 \uD134"],["\uB9AC\uC5D4\uD2B8\uB9AC","\uAF2D\uB300\uAE30\uC5D0\uC11C \uAE09\uBC18\uC804"],["\uD29C\uBE0C \uB77C\uC774\uB4DC (\uC2A4\uD1A8\uB85C \uB354 \uAE4A\uAC8C)","\uD29C\uBE0C \uC544\uB798\uCABD"],["\uD074\uB85C\uC988\uC544\uC6C3 \uB3CC\uD30C","\uC810\uD504\xB7\uD50C\uB85C\uD130"],["\uCD94\uACA9 \uD0C8\uCD9C","\uB05D\uAE4C\uC9C0 \uB3C4\uB9DD"]])+Vs("\uC810\uC218 \uD301",[["\uB9E4\uBC88 \uB2E4\uB978 \uAE30\uC220\uC744 \uC4F0\uC138\uC694. \uAC19\uC740 \uAE30\uC220\uC744 \uBC18\uBCF5\uD558\uBA74 \uC810\uC218\uAC00 \uC904\uC5B4\uC694","\uB2E4\uC591\uC131"],["\uAE30\uC220\uC744 \uC774\uC5B4 \uAC00\uBA74 \uBC30\uC218 \uCD5C\uB300 x10","\uCF64\uBCF4"],[Id.map(i=>i.n).join(", "),"\uC774\uB984 \uCF64\uBCF4"]]),ia={missions:()=>'<h2>\uBBF8\uC158</h2><div class="lead">\uBBF8\uC158\uC744 \uB2EC\uC131\uD558\uBA74 \uCF54\uC778\uC744 \uBC1B\uACE0 \uC0C8 \uB77C\uC774\uB354\uB97C \uCC28\uB840\uB85C \uC601\uC785\uD560 \uC218 \uC788\uC5B4\uC694. \uC5B4\uB824\uC6B4 \uC7A5\uC18C\uC77C\uC218\uB85D \uCF54\uC778\uC774 \uB9CE\uC544\uC694.</div>'+ms.map(i=>{let t=nt.done.includes(i.id),e=Math.min(i.goal,nt.prog[i.id]||0),n=he.findIndex(s=>s.need&&s.need.includes(i.id));return'<div class="mis'+(t?" done":"")+'"><div class="mt"><span>'+(t?"\u2713 ":"")+i.t+'</span><span class="coin">'+i.reward+'</span></div><div class="bar"><i style="width:'+e/i.goal*100+'%"></i></div><small><span>'+(n>0?n+1+"\uBC88\uC9F8 \uB77C\uC774\uB354 \uD574\uAE08 \uC870\uAC74":"\uBCF4\uB108\uC2A4 \uBBF8\uC158")+"</span><span>"+(t?"\uC644\uB8CC":L0(i))+"</span></small></div>"}).join("")+d0,help:()=>"<h2>\uC870\uC791\uBC95</h2>"+Vs("\uAE30\uBCF8",[["\uC704(\uC67C\uCABD)\uB85C \uC624\uB974\uACE0 \uC544\uB798(\uC624\uB978\uCABD)\uB85C \uB0B4\uB824\uAC00\uC694","\uB4DC\uB798\uADF8"],["\uC704\uC544\uB798\uB85C \uC624\uB974\uB0B4\uB9AC\uBA74 \uBE68\uB77C\uC838\uC694","\uD38C\uD551"],["\uC18D\uB3C4 \uAC8C\uC774\uC9C0\uAC00 \uD770 \uC120\uC744 \uB118\uC73C\uBA74","\uC810\uD504"],["\uBE68\uAC04 \uC810\uC120 \uAE30\uC220\uC740 \uCC29\uC9C0\uC5D0 \uC2E4\uD328\uD558\uBA74 -"+He.fall+"\u26A1. \uADF8\uB7A9\uACFC \uC288\uD37C\uB9E8\uC740 \uC548\uC804","\uC8FC\uC758"],["\u26A0 \uC7A5\uC560\uBB3C\uC5D0 \uBD80\uB52A\uD788\uBA74 \uC5D0\uB108\uC9C0\uAC00 \uAE4E\uC5EC\uC694 (\uD574\uCD08\xB7\uBD80\uC720\uBB3C -8 ~ \uBC14\uC704 -30)","\uC7A5\uC560\uBB3C"],["\uBC14\uC9DD \uD53C\uD558\uAC70\uB098, \uC810\uD504\uD574 \uD2B8\uB9AD\uC744 \uC4F0\uBA70 \uB118\uC73C\uBA74 \uC810\uC218\uC640 \uC5D0\uB108\uC9C0 \uBCF4\uB108\uC2A4","\uD68C\uD53C"],["\uC5D0\uB108\uC9C0\uAC00 0\uC774 \uB418\uBA74 \uB05D. \uC624\uB798 \uD0C8\uC218\uB85D, \uC5B4\uB824\uC6B4 \uACF3\uC77C\uC218\uB85D \uBE68\uB9AC \uC904\uC5B4\uC694","\u26A1 \uC5D0\uB108\uC9C0"],["\uD070 \uD2B8\uB9AD\uC77C\uC218\uB85D \uB9CE\uC774 \uCDA9\uC804. \uCF64\uBCF4\xB7\uD29C\uBE0C\xB7\u26A1 \uC544\uC774\uD15C\uC73C\uB85C\uB3C4 \uCC44\uC6CC\uC694","\uCDA9\uC804"],["\uC18D\uB3C4\uB97C \uB0B4\uC11C \uCD08\uB85D \uD654\uC0B4\uD45C \uAE38\uC744 \uB530\uB77C\uAC00\uBA74 \uC870\uAE08\uC529 \uCDA9\uC804\uB3FC\uC694","\uD30C\uC6CC\uC874"],["\uCF54\uC778 + \uC810\uC218\xB7\uD2B8\uB9AD \uBCF4\uB108\uC2A4\uB85C \uC758\uC0C1\uC744 \uC0AC\uC694","\uCF54\uC778"],["\uC5B4\uB824\uC6B4 \uC7A5\uC18C\uC77C\uC218\uB85D \uCF54\uC778 \uBC30\uC218\uAC00 \uCEE4\uC694","\uC7A5\uC18C"],["\uD770 \uBB3C\uC0B4\xB7\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uAC78\uB9AC\uBA74 \uC5D0\uB108\uC9C0\uAC00 \uC904\uC5B4\uC694. \uC5B4\uB824\uC6B4 \uACF3\uC77C\uC218\uB85D \uB9CE\uC774 \uC904\uC5B4\uC694","\uC704\uD5D8"]])+p0()+Vs("\uD0A4\uBCF4\uB4DC",[["\uC870\uD5A5","\uBC29\uD5A5\uD0A4/WASD"],["\uC810\uD504 \xB7 \uD30C\uB3C4 \uAE30\uC220","Space \xB7 E/F"],["\uC2A4\uD540 \xB7 \uD50C\uB9BD \xB7 \uADF8\uB7A9 \xB7 \uC2A4\uD398\uC15C","J \xB7 K \xB7 L \xB7 I"],["\uC77C\uC2DC\uC815\uC9C0","Esc"]])+f0,tricks:()=>"<h2>\uAE30\uC220 \uBAA9\uB85D</h2>"+p0()+f0,tut:()=>'<h2>\uD30C\uB3C4 \uD0C0\uAE30 \uAC00\uC774\uB4DC</h2><div class="lead">\u26A1 \uC5D0\uB108\uC9C0\uAC00 \uB2E4 \uB2F3\uAE30 \uC804\uAE4C\uC9C0 \uB2EC\uB9AC\uC138\uC694. \uD2B8\uB9AD\uACFC \uD29C\uBE0C\uB85C \uCDA9\uC804\uD558\uACE0, \u26A0 \uC7A5\uC560\uBB3C\uC740 \uD53C\uD558\uC138\uC694.</div>'+Vs("\uB531 \uB124 \uAC00\uC9C0\uB9CC \uAE30\uC5B5\uD558\uC138\uC694",[[jd?"\uD654\uBA74\uC744 \uC704\uC544\uB798\uB85C \uB04C\uC5B4 \uC18D\uB3C4 \uC62C\uB9AC\uAE30":"\u2191\u2193 \uD0A4\uB85C \uC624\uB974\uB0B4\uB9AC\uBA70 \uC18D\uB3C4 \uC62C\uB9AC\uAE30","1 \uD38C\uD551"],["\uBCF4\uB77C \uBC84\uD2BC\uC73C\uB85C \uD30C\uB3C4 \uC704 \uAE30\uC220 \uC4F0\uAE30","2 \uAE30\uC220"],["\uC18D\uB3C4\uACC4\uAC00 \uC8FC\uD669\uC0C9\uC774\uBA74 \uC810\uD504! \uAFB9 \uB204\uB974\uBA74 \uB354 \uB3CC\uC544\uC694","3 \uC5D0\uC5B4"],["\uD29C\uBE0C\uB97C \uB9CC\uB098\uBA74 \uC544\uB798\uCABD\uC5D0\uC11C \uBC84\uD2F0\uAE30","4 \uD29C\uBE0C"]])+'<p class="help" style="margin-top:8px">\uB2E4\uB978 \uAE30\uC220\uC744 \uACE8\uACE0\uB8E8 \uC774\uC73C\uBA74 \uC810\uC218\uAC00 \uCEE4\uC838\uC694. \uC804\uCCB4 \uBAA9\uB85D\uC740 \uC77C\uC2DC\uC815\uC9C0 \uBA54\uB274\uC5D0 \uC788\uC5B4\uC694.</p><div class="stickyr"><div class="row"><button class="btn sub" data-open="tricks">\uAE30\uC220 \uBAA9\uB85D</button><button class="btn" data-a="resume" id="bTut">\uCD9C\uBC1C!</button></div></div>',options:()=>{let i=(t,e)=>'<div class="seg">'+e.map(([n,s])=>'<button data-k="'+t+'" data-v="'+n+'" class="'+(String(nt[t])===String(n)?"sel":"")+'">'+s+"</button>").join("")+"</div>";return'<h2>\uC124\uC815</h2><div class="opt">\uD654\uC9C8'+i("q",[["auto","\uC790\uB3D9"],["high","\uB192\uC74C"],["mid","\uC911\uAC04"],["low","\uB0AE\uC74C"]])+'</div><div class="opt">\uC18C\uB9AC<input type="range" min="0" max="1" step="0.05" value="'+nt.vol+'" id="vol"></div><div class="opt">\uBC30\uACBD \uC74C\uC545'+i("music",[[!0,"\uCF1C\uAE30"],[!1,"\uB044\uAE30"]])+'</div><div class="opt" style="border:0"><span style="opacity:.6;font-size:12px">\uD604\uC7AC \uD654\uC9C8: '+["\uB0AE\uC74C","\uC911\uAC04","\uB192\uC74C"][Ws]+'</span><a href="CREDITS.txt" target="_blank" rel="noopener" style="color:#9fe;font-size:12px">\uC81C\uC791 \uC815\uBCF4</a></div>'+d0},pause:()=>'<h2>\uC77C\uC2DC\uC815\uC9C0</h2><div class="lead">'+Dt.spot.n+" \xB7 "+"\u2605".repeat(Dt.spot.stars)+" "+Dt.spot.lv+'</div><div style="display:grid;gap:8px"><button class="btn" data-a="resume">\uACC4\uC18D\uD558\uAE30</button><button class="btn sub" data-open="tricks">\u{1F4D6} \uAE30\uC220 \uBAA9\uB85D</button><button class="btn sub" data-a="retry">\uB2E4\uC2DC \uD558\uAE30</button><button class="btn sub" data-a="spots">\uC7A5\uC18C \uBC14\uAFB8\uAE30</button><button class="btn sub" data-open="options">\uC124\uC815</button><button class="btn sub" data-a="quit">\uADF8\uB9CC\uB450\uAE30</button></div>'},Hs="";document.addEventListener("click",i=>{let t=i.target.closest("[data-open]");if(t)return Hs=t.dataset.open,Qr(ia[Hs]());if(i.target.closest("[data-close]")){bn?(Hs=Hs==="tricks"&&to?"tut":"pause",Qr(ia[Hs]())):dl();return}let e=i.target.closest("[data-k]");if(e){let s=e.dataset.k,r=e.dataset.v;return nt[s]=r==="true"?!0:r==="false"?!1:r,ui(nt),s==="q"&&zd(),s==="music"&&Jt.setMusic(nt.music),Qr(ia.options())}let n=i.target.closest("[data-a]");if(n){let s=n.dataset.a;if(dl(),bn=!1,to&&(to=!1,nt.tut=1,ui(nt),F0()),s==="shop"){Dt.stop();let r=+n.dataset.c;na(r),Ln="shop",Dn=!0,ei=.3,Mn=+n.dataset.i,pn();return}if(s==="spot"){Dt.stop(),nt.spot=n.dataset.s,ui(nt),ul();return}if(s==="hire"){Dt.stop(),na(+n.dataset.c);return}if(s==="spots"){Dt.stop(),ul();return}s==="retry"&&ef(nn),s==="quit"&&(Dt.stop(),na(nn))}});document.addEventListener("input",i=>{i.target.id==="vol"&&(nt.vol=+i.target.value,Jt.setVol(nt.vol),ui(nt))});var N0=[],Xd=null,qd=[];function tf(i,t){N0=[...i],Xd=t,U0()}function U0(){let i=N0.shift(),t=X("reveal");if(qd.forEach(clearTimeout),!i){t.className="scr",Xd&&Xd();return}t.style.setProperty("--ac",i.color),X("rimg").src=ca(i,0),X("rname").textContent=i.name,X("rrole").textContent=i.role+" \uD569\uB958!",t.className="scr",t.offsetWidth,t.className="scr on",qd=[setTimeout(()=>t.classList.add("pre"),1e3),setTimeout(()=>{t.className="scr on go",re.unlock()},1700)]}X("bRev").onclick=()=>{X("reveal").classList.contains("go")&&U0()};X("reveal").onclick=i=>{i.target!==X("bRev")&&!X("reveal").classList.contains("go")&&(qd.forEach(clearTimeout),X("reveal").className="scr on go",re.unlock())};var m0,la=(i,t=1800)=>{X("hint").textContent=i,X("hint").classList.add("on"),clearTimeout(m0),m0=setTimeout(()=>X("hint").classList.remove("on"),t)},Fd=null,ha={pop(i,t,e){if(!i)return;let n=document.createElement("div");n.className="pop "+(e||""),n.innerHTML=i+(t?"<span>"+t+"</span>":"");let s=X("pops");for(X("live").after(n),Fd=n,e==="big"&&[...s.querySelectorAll(".pop.tk")].forEach(r=>r.remove());s.children.length>4;)s.lastChild.remove();if(setTimeout(()=>{window.__hold||n.remove()},1500),Dt.combo>1&&Yd!==Dt.combo){let r=X("combo");r.classList.remove("bump"),r.offsetWidth,r.classList.add("bump")}Yd=Dt.combo},energy(i){let t=X("endelta"),e=performance.now();i>0&&t._v>0&&e-t._t<250&&(i+=t._v),t._v=i,t._t=e,t.textContent=(i>0?"+":"")+i+"\u26A1",t.className="",t.offsetWidth,t.className=i>0?"up":"dn"},tag(i,t){if(!Fd)return;let e=document.createElement("em");e.textContent=i,t||(e.className="rep"),Fd.prepend(e),e.style.margin="0 6px 0 0"},live(i){X("live").textContent=i&&Dt.air?i:i?i+"\u2026":""},section(i){X("bnt").textContent=i.n,X("bns").textContent=i.tip;let t=X("banner");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},hint:la,air(i){X("ctl").classList.toggle("air",i),i&&(Gi(),g0||(g0=!0,la(jd?"\uBC84\uD2BC\uC774\uB098 \uC2A4\uC640\uC774\uD504\uB85C \uD2B8\uB9AD! \uC2A4\uD540\uC740 \uAFB9 \uB20C\uB7EC \uBCF4\uC138\uC694":"J K L I \uD0A4\uB85C \uD2B8\uB9AD! \uAFB9 \uB204\uB974\uBA74 \uB354 \uB3CC\uC544\uC694",2600)))},pump(){ha.pop("\uD38C\uD551! \uC18D\uB3C4 UP","","air")},wipe(i){X("why").textContent=i;let t=X("flash");t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),Gi()},end(i){Rb(i)}},g0=!1,Yd=1,Kd=0,to=!1,F0=()=>la(Kd++<2?jd?"\uD654\uBA74\uC744 \uC704\uC544\uB798\uB85C \uB04C\uC5B4 \uD38C\uD551\uD558\uBA74 \uBE68\uB77C\uC838\uC694":"\u2191\u2193 \uD0A4\uB85C \uD38C\uD551\uD574 \uC18D\uB3C4\uB97C \uC62C\uB9AC\uC138\uC694":"\uC88B\uC740 \uD30C\uB3C4\uC608\uC694!",3200);function ef(i,t){nn=i;let e=he[i];if(dl(),bn=!1,Ks("hud"),Zs.clear(),Gi(),X("ctl").classList.remove("air"),X("flash").classList.remove("on"),X("banner").classList.remove("on"),xs(".pop").forEach(n=>n.remove()),Tb(Ad(nt.spot)),Dt.start(e,gl(e.id,"g"),e.cos[Hi(e)]),Dt.input=0,ha.live(""),Bb(),fl(),sf(),to=!!t&&!nt.tut,to)bn=!0,Hs="tut",Qr(ia.tut());else{F0();let n=Dt.spot;ha.section({n:n.n,tip:"\u2605".repeat(n.stars)+" "+n.lv+" \xB7 \uCF54\uC778 x"+n.coin.toFixed(1)})}}function Rb(i){let t=Dt,e=t.ch,n={score:Math.floor(t.score),tricks:t.tricks,moves:t.moves,finished:!i,time:Math.floor(t.time),en:Math.round(t.enGain),combo:t.maxCombo,coins:t.coins,tube:Math.floor(t.tubeBest)},s=nt.best[e.id]||0,r=n.score>s,o=t.spot,a=Ld(nt,e.id,n,ze,o);S0.has("unlock")&&(nt.unlocked=he.map(C=>C.id),nt.spots=ze.map(C=>C.id));let c=Dd(nt),l=c.filter(C=>C.o.price<=nt.coins),h=l.find(C=>C.c===e)||l[0],u=a.newSpots[0],d=a.ready[0],f=ze[ze.indexOf(o)+1],x=(u?'<button class="buytip can" data-a="spot" data-s="'+u.id+'">\u{1F30A} \uC0C8 \uC7A5\uC18C \uD574\uAE08! '+u.n+" ("+u.lv+" \xB7 \uCF54\uC778 x"+u.coin.toFixed(1)+") \u203A</button>":f&&!nt.spots.includes(f.id)?'<div class="buytip">'+f.n+" \uD574\uAE08\uAE4C\uC9C0: "+o.n+"\uC5D0\uC11C "+ne(f.need)+'\uC810<div class="cbar" style="margin-top:6px"><i style="width:'+Math.min(100,nt.spotBest[o.id]/f.need*100)+'%"></i></div></div>':"")+(d?'<button class="buytip can" data-a="hire" data-c="'+he.indexOf(d)+'">\u{1F3C4} '+d.name+" \uC601\uC785 \uAC00\uB2A5 \xB7 "+ne(d.price)+" \uCF54\uC778 \u203A</button>":"")+(h?'<button class="buytip can" data-a="shop" data-c="'+he.indexOf(h.c)+'" data-i="'+h.i+'">\u{1F457} \uC0B4 \uC218 \uC788\uB294 \uC758\uC0C1 '+l.length+"\uAC1C! "+(h.c.name+" \xB7 "+h.o.n)+" \u203A</button>":c.length?'<div class="buytip">'+c[0].o.n+"\uAE4C\uC9C0 "+ne(c[0].o.price-nt.coins)+' \uCF54\uC778 \uB0A8\uC558\uC5B4\uC694<div class="cbar" style="margin-top:6px"><i style="width:'+nt.coins/c[0].o.price*100+'%"></i></div></div>':""),m=(C,E,T)=>"<div"+(T?' class="'+T+'"':"")+"><span>"+C+"</span><span>"+E+"</span></div>",p=Hi(e),M=p&&!ml[e.id+p]&&Ys[e.id+p]?'<img class="ri" alt="" src="'+Ys[e.id+p]+'">':"",_='<div class="rhero"><img class="rp" alt="" src="'+ca(e,p)+'">'+M+'<div class="rht"><h2>\uC5D0\uB108\uC9C0 \uC18C\uC9C4!</h2><div class="lead">'+(i?t.reason+" \xB7 "+n.time+"\uCD08":e.name+" \xB7 "+o.n+"\uC5D0\uC11C "+n.time+"\uCD08 \uB77C\uC774\uB529")+'</div><div class="bigs" id="rscore">'+ne(n.score)+'</div><div class="nb">'+(r?"\u2605 \uCD5C\uACE0 \uAE30\uB85D \uACBD\uC2E0!":"\uCD5C\uACE0 \uAE30\uB85D "+ne(s))+'</div></div></div><div class="rbody"><div class="kv"><div>\uB77C\uC774\uB529 \uC2DC\uAC04<b>'+n.time+"\uCD08</b></div><div>\uCDA9\uC804\uD55C \uC5D0\uB108\uC9C0<b>\u26A1"+ne(n.en)+"</b></div><div>\uCD5C\uC7A5 \uD29C\uBE0C<b>"+t.tubeBest.toFixed(1)+"\uCD08</b></div><div>\uC5D0\uC5B4 \uD2B8\uB9AD<b>"+n.tricks+"\uD68C</b></div><div>\uD30C\uB3C4 \uAE30\uC220<b>"+n.moves+"\uD68C</b></div><div>\uCD5C\uB300 \uCF64\uBCF4<b>x"+n.combo+"</b></div>"+(t.maxTrick?'<div class="wide">\uBCA0\uC2A4\uD2B8 \uAE30\uC220<span> </span><b>'+t.maxTrick+" +"+ne(t.maxTrickP)+"</b></div>":"")+'</div><div class="earn">'+m("\uBAA8\uC740 \uCF54\uC778","+"+n.coins)+m("\uC810\uC218 \uBCF4\uB108\uC2A4","+"+n.scoreCoins)+m("\uD2B8\uB9AD \uBCF4\uB108\uC2A4","+"+n.trickCoins)+(n.finishCoins?m("\uC2DC\uAC04 \uBCF4\uB108\uC2A4","+"+n.finishCoins):"")+(n.spotCoins?m("\uC7A5\uC18C \uBCF4\uB108\uC2A4 x"+o.coin.toFixed(1),"+"+n.spotCoins):"")+(n.spotPrize?m("\uC7A5\uC18C \uD574\uAE08 \uBCF4\uC0C1","+"+n.spotPrize):"")+(n.missionCoins?m("\uBBF8\uC158 \uBCF4\uC0C1","+"+n.missionCoins):"")+m("\uC774\uBC88\uC5D0 \uD68D\uB4DD","+"+ne(n.earned),"tot")+m("\uBCF4\uC720 \uCF54\uC778",'<span class="coin" id="rbal">'+ne(nt.coins)+"</span>","bal")+"</div>"+x+a.newly.map(C=>'<div class="tag">\u{1F3AF} \uBBF8\uC158 \uC644\uB8CC: '+C.t+" (+"+C.reward+")</div>").join("")+'</div><div class="rfoot"><div class="row"><button class="btn sub" data-a="quit" id="bQuit">\uB77C\uC774\uB354</button><button class="btn sub" data-a="spots" id="bSpots">\uC7A5\uC18C</button><button class="btn" data-a="retry" id="bRetry">\uB2E4\uC2DC \uD558\uAE30</button></div></div>';Gi(),X("hint").classList.remove("on"),i||re.good(5);let v=()=>Qr(_,"res");a.unlocked.length?tf(a.unlocked,v):v()}function nf(){Xs!=="hud"||bn||Dt.ended||(bn=!0,Gi(),Zs.clear(),Hs="pause",Qr(ia.pause()))}X("bPause").onclick=nf;document.addEventListener("visibilitychange",()=>{document.hidden?(nf(),Jt.suspend()):Jt.ctx&&Jt.ctx.resume()});var Zs=new Set,yn=null,qe=null,ua=null;function Gi(){yn=null,qe&&clearTimeout(qe.to),qe=null,ua=null,X("stick").style.display="none",xs(".cb.dn").forEach(i=>i.classList.remove("dn")),Dt&&(Dt.input=0,Dt.release())}var Cb=()=>Math.max(45,Math.min(innerWidth,innerHeight)*.14),Ib=["spinL","fflip","flip","rodeo","spin","oop","grab","method"],Pb=X("hud");Pb.addEventListener("pointerdown",i=>{if(i.target.closest("button")||bn||!Dt)return;if(Dt.state==="air"){qe&&Gi();let e=qe={id:i.pointerId,x:i.clientX,y:i.clientY,done:!1};e.to=setTimeout(()=>{qe===e&&!e.done&&!bn&&(e.done=!0,Dt.doTrick("superman",!0))},300);return}if(yn)return;yn={id:i.pointerId,x:i.clientX,y:i.clientY};let t=X("stick");t.style.display="block",t.style.left=i.clientX+"px",t.style.top=i.clientY+"px",t.firstChild.style.transform=""});addEventListener("pointermove",i=>{if(qe&&i.pointerId===qe.id){if(qe.done)return;let c=i.clientX-qe.x,l=i.clientY-qe.y;if(Math.hypot(c,l)>10&&clearTimeout(qe.to),Math.hypot(c,l)>34){qe.done=!0,clearTimeout(qe.to);let h=(Math.round(Math.atan2(-l,c)/(Math.PI/4))+8)%8;Dt.doTrick(Ib[h],!0)}return}if(!yn||i.pointerId!==yn.id)return;let t=i.clientX-yn.x,e=i.clientY-yn.y,n=Cb(),s=(-e-t*.8)/n,r=Math.hypot(t,e);if(r>n*1.2){let c=(r-n*1.2)/r;yn.x+=t*c,yn.y+=e*c,t*=1-c,e*=1-c,X("stick").style.left=yn.x+"px",X("stick").style.top=yn.y+"px"}s=Math.max(-1,Math.min(1,s));let o=Math.abs(s);Dt.input=o<.06?0:Math.sign(s)*Math.pow((o-.06)/.94,.85);let a=Math.min(1,40/(Math.hypot(t,e)||1));X("stick").firstChild.style.transform="translate("+t*a+"px,"+e*a+"px)"});var O0=i=>{qe&&i.pointerId===qe.id?(!qe.done&&i.type==="pointerup"&&Dt.doTrick("shove"),Gi()):yn&&i.pointerId===yn.id?Gi():ua===i.pointerId&&(ua=null,Dt.release(),xs(".cb.dn").forEach(t=>t.classList.remove("dn")))};addEventListener("pointerup",O0);addEventListener("pointercancel",O0);for(let i of xs(".cb"))i.addEventListener("pointerdown",t=>{if(t.preventDefault(),t.stopPropagation(),!bn){if(i.classList.add("dn"),i.dataset.t){ua!==null&&(Dt.release(),xs(".cb.dn").forEach(e=>e!==i&&e.classList.remove("dn"))),ua=t.pointerId,Dt.press(i.dataset.t);return}setTimeout(()=>i.classList.remove("dn"),120),i.id==="bJump"?Dt.jump():Dt.doMove()}});var Lb=["ArrowUp","KeyW","ArrowLeft","KeyA"],Db=["ArrowDown","KeyS","ArrowRight","KeyD"],Nb={KeyJ:"spin",ArrowLeft:"L",KeyA:"L",KeyD:"R",ArrowRight:"R",KeyK:"flip",KeyW:"flip",ArrowUp:"flip",KeyL:"grab",KeyS:"grab",ArrowDown:"grab",KeyI:"spec",Space:"spec"},Zd=null;addEventListener("keydown",i=>{if(Xs==="hud"){if(i.code==="Escape"||i.code==="KeyP"){if(to)return;bn?(dl(),bn=!1):nf();return}if(!(bn||Dt.ended)){if(i.preventDefault(),Dt.state==="air"){let t=Nb[i.code];!i.repeat&&t&&(Dt.release(),Zd=i.code,t==="L"?Dt.doTrick("spin",!0):t==="R"?Dt.doTrick("spinL",!0):Dt.press(t));return}if(i.code==="Space"){i.repeat||Dt.jump();return}if(["KeyE","KeyF","KeyJ","ShiftLeft"].includes(i.code)){i.repeat||Dt.doMove();return}Zs.add(i.code)}}});addEventListener("keyup",i=>{Zs.delete(i.code),i.code===Zd&&(Zd=null,Dt.release())});addEventListener("blur",()=>{Zs.clear(),Gi()});var x0=!1,v0=!1,_0={},Gn=(i,t)=>{_0[i]!==t&&(_0[i]=t,X(i).textContent=t)},Ub=xs(".tk"),y0=[0,1,2].map(()=>{let i=document.createElement("div");return i.className="mk",X("marks").appendChild(i),i}),ks=new I;function Fb(i){let t=0;if(Vi.updateMatrixWorld(),i.state!=="wipe"&&!i.ended)for(let e of i.items){let n=hn[e.type];if(!n||e.done||t>=3)continue;let s=e.d-i.d;if(s<5||s>110||(ks.copy(e.o.position),ks.y+=.8,ks.project(Vi),ks.z<1&&Math.abs(ks.x)<.82&&Math.abs(ks.y)<.85))continue;let r=y0[t++],o=ks.x>0,a=Math.abs(e.s-i.s)<n.r+2.5,c=(o?"":"\u25C0 ")+"\u26A0 "+n.n+" "+Math.round(s)+"m"+(o?" \u25B6":"");r._t!==c&&(r._t=c,r.textContent=c),r.style.setProperty("--c",n.col),r.className="mk on"+(a?" hot":"");let l=Ob(),h=o?oa-l[1]-6:l[0]+6,u=oa<$r?$r*.56:$r*.36;r.style.transform="translate("+Math.round(h)+"px,"+Math.round(u+(t-1)*30)+"px)"+(o?" translateX(-100%)":"")}for(;t<3;t++)y0[t].className="mk"}var M0=null,b0="";function Ob(){let i=oa+"x"+$r;if(i!==b0){b0=i;let t=getComputedStyle(X("topbar"));M0=[parseFloat(t.left)-10||0,parseFloat(t.right)-10||0]}return M0}function sf(){let i=Dt;Yd=i.combo,Fb(i);let t=Math.ceil(i.energy),e=Math.max(0,Math.min(1,(i.v-i.vBase)/(i.vMax-i.vBase)));Gn("score",ne(i.score)),Gn("hcoin",i.coins),Gn("enval",t+"%"),X("enbar").style.width=i.energy.toFixed(1)+"%";let n=i.state==="ride"&&(i.inTube||i.inSweet),s="hb2"+(t<=25?" low":t<=50?" mid":"")+(n?" fill":"")+(i.hurtT>0?" hurt":"");X("energy").className!==s&&(X("energy").className=s),Gn("enlab",t<=25&&!i.inTube?"\u26A1 \uC704\uD5D8":n?i.inTube?"\u26A1 \uCDA9\uC804 \uC911":"\u26A1 \uD30C\uC6CC\uC874":"\u26A1 \uC5D0\uB108\uC9C0"),X("combo").classList.toggle("on",i.combo>1),Gn("ctext","COMBO x"+i.combo),Gn("chain",i.chain.slice(-2).map(d=>d.replace(/ [\d.]+초$/,"")).join(" \u203A ")),Gn("kmh",Math.round(i.v*3.6)),X("cbar").style.width=Math.min(100,i.comboT/i.comboMax*100)+"%";let r=i.v>i.vBase+4,o=i.tubeK>=.3;X("sbar").style.width=8+e*92+"%",X("smark").style.left=8+4/(i.vMax-i.vBase)*92+"%",X("spd").classList.toggle("go",r&&!o),Gn("stxt",i.air?"\uACF5\uC911!":o?"\uD29C\uBE0C \uB77C\uC774\uB529":i.canAir?"\uC810\uD504 \uAC00\uB2A5!":r?i.airCD>0?"\uC88B\uC544\uC694":"\uC704\uB85C \uC62C\uB77C\uAC00\uC138\uC694":"\uD38C\uD551\uD558\uC138\uC694"),X("bJump").classList.toggle("ready",i.canAir);let a=i.sec.K;Gn("wname","\u{1F30A} "+a.n.replace("!!","")+(a.mult>1?"  x"+a.mult:"")),X("wname").classList.toggle("hot",!!(a.huge||a.rush||a.close||a.tube||a.gust));let c=i.zoneAhead(70),l="",h=0,u=!1;if(i.state==="wipe")l="";else if(o)l=i.inTube?"\uD29C\uBE0C \uB77C\uC774\uB4DC "+i.tubeT.toFixed(1)+"\uCD08":"\u2B07 \uC544\uB798\uB85C \uB0B4\uB824\uAC00\uC138\uC694!",u=!i.inTube,h=i.tubeT/10;else if(i.chase>.25)l="\u26A0 \uD770 \uBB3C\uC0B4 \uC811\uADFC! \uD38C\uD551!",u=!0,h=i.chase;else if(c)l="\u26A0 \uD074\uB85C\uC988\uC544\uC6C3! \uC810\uD504\xB7\uD50C\uB85C\uD130",u=!0,h=1-Math.max(0,c.d0-i.d)/70;else if(i.obsWarn&&i.hurtT<=0){let d=i.obsWarn;l="\u26A0 "+hn[d.type].n+"! "+(d.s>i.s?"\u2B07 \uC544\uB798\uB85C":"\u2B06 \uC704\uB85C")+" \uD53C\uD558\uAE30",u=!0,h=1-Math.max(0,d.d-i.d)/75}if(X("status").className="hb2"+(l?" on":"")+(u?" warn":""),l&&(Gn("stt",l),X("stb").style.width=Math.min(100,h*100)+"%"),!i.air){let d=i.move?i.move.k:i.nextMove;Gn("mname",d==="stall"?"\uC2A4\uD1A8":Bi[d].n.replace("\uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 ","\uB77C\uC6B4\uB4DC ")),X("bMove").classList.toggle("off",!i.canMove&&!i.move)}if(!x0&&i.canAir&&Kd===1&&i.s>9?(x0=!0,la("\uC9C0\uAE08\uC774\uC5D0\uC694! \uAF2D\uB300\uAE30\uAE4C\uC9C0 \uC624\uB974\uAC70\uB098 \uC810\uD504!",2200)):!v0&&Kd===1&&i.time>9&&!i.moves&&!i.air&&(v0=!0,la("\uBCF4\uB77C\uC0C9 \uBC84\uD2BC\uC73C\uB85C \uD30C\uB3C4 \uC704 \uAE30\uC220\uC744 \uC368 \uBCF4\uC138\uC694",2600)),i.air){let d=i.air.T-i.air.t;X("airb").style.width=d/i.air.T*100+"%";for(let f of Ub){let g=f.dataset.t,x=i.nextOf(g);f.classList.toggle("risk",i.risk(x));let m=g==="spin"?"\uAFB9: \uB354 \uD68C\uC804":Bs[x].n.replace(" \uADF8\uB7A9","");f._s!==m&&(f._s=m,f.lastChild.textContent=m)}Gn("airt",d<.45?"\uCC29\uC9C0 \uC900\uBE44!":"\uCC29\uC9C0\uAE4C\uC9C0")}X("edge").style.opacity=(i.chase*.9).toFixed(2)}var ta=0,rl=0,ol=0,B0=0,al=0,ea=0,Jd=!1,k0=0;function Bb(){ta=0,rl=0,ol=2.5,al=0,ea=0}function kb(i){if(nt.q!=="auto"||S0.has("noauto")||Jd||i>.5)return;if(ol>0){ol-=i;return}if(ta+=i,rl++,ta<2)return;let t=rl/ta;if(ta=0,rl=0,t>=40){al=0,ea=0;return}if(ea&&t<ea*1.08&&++k0>2){Jd=!0,hl(2);return}++al<2&&t>25||(al=0,ea=t,ll>.8&&ge.getPixelRatio()>1.1?(ll-=.15,Qd()):Ws>0&&hl(Ws-1),ol=1)}var $d=performance.now(),z0=!1,Od=0,nl=0;function H0(i){requestAnimationFrame(H0);let t=(i-$d)/1e3;$d=i,zb(Math.min(Math.max(t,0),.1),t)}function zb(i,t=i){if(Od++,nl+=t,nl>1&&(B0=Od/nl,Od=0,nl=0),Ve.spray.mat.uniforms.uK.value=ge.domElement.height/(2*Math.tan(Vr.degToRad(Vi.fov/2))),Xs==="hud"){if(!bn&&!z0){ti+=i,yn||(Dt.input=(Lb.some(r=>Zs.has(r))?1:0)-(Db.some(r=>Zs.has(r))?1:0));let s=Math.ceil(i/.034)||1;for(let r=0;r<s;r++)Dt.update(i/s);sf(),kb(t),fl()}let e=Dt,n=Math.max(0,Math.min(1,(e.v-e.vBase)/(e.vMax-e.vBase)));Jt.update(ti,{on:!bn&&!e.ended,power:n,spd:n,carve:Math.abs(e.lean),air:e.state==="air",tube:e.tubeK,chase:e.chase}),ge.render(fi,Vi)}else if(Xs==="select"){if(ti+=i,Jt.update(ti,{on:!1,power:0,spd:0,carve:0}),!Dn&&!jo)return;if(dn){if(qs-=i,ei+=ra*i,ra*=Math.exp(-5*i),qs<=0){let e=Math.round(ei/(Math.PI*2))*Math.PI*2+.2+.4*Math.sin(ti*.5);ei+=(e-ei)*(1-Math.exp(-2*i))}if(un.rotation.y=ei,dn.pose(Kc(ti,dn.L.fem)),jo){let e=dn.L.eye-jo[0];di.clearViewOffset(),di.position.set(0,e+.05,jo[1]),di.lookAt(0,e,0),di.updateProjectionMatrix()}else Sb(di,innerWidth,innerHeight,bb(),dn.L);da.position.copy(di.position)}ge.render(fn,di)}else ti+=i,Jt.update(ti,{on:!1,power:0,spd:0,carve:0})}function fl(){let i=Ve.ocean.U,t=Dt;i.uT.value=ti,i.uD.value=t.d%4e3,i.uBreak.value=-t.brkV,i.uChase.value=t.chaseV,i.uWx.value.y+=((t.sec.K.chop?1:0)+(t.spot&&t.spot.storm||0)*.6-i.uWx.value.y)*.05,Ve.ocean.sync(t.d),i.uLip.value.set(t.lipX,t.lipShift,t.tubeK,30-12*t.tubeK),i.uTint.value.copy(t.tint);let e=t.root.position;i.uS.value.set(e.x,e.y,e.z,t.state==="ride"?1:0),i.uSF.value.set(t.fwd.x,t.fwd.z).normalize(),Ve.props.ringM.uniforms.uT.value=ti,Jr.mesh.position.copy(Vi.position)}async function Hb(){zd();let i=he.find(f=>f.id===nt.sel&&Gs(f))||he[0];w0=13,X("ltxt").textContent="\uBC14\uB2E4\uB97C \uBD88\uB7EC\uC624\uB294 \uC911\u2026";let[t,e,n]=await Promise.all([Promise.all([zs("wnorm",1),zs("foam",1),zs("rock",1,1),zs("sand",1,1)]).then(([f,g,x,m])=>({wnorm:f,foam:g,rock:x,sand:m})),cl("assets/env.hdr",3),zs("sky_lo"),sl(i.id)]),s=f=>{f.flipY=!1,f.wrapS=ri,f.needsUpdate=!0,Jr.U.uSky.value=f};s(n),X("ltxt").textContent="\uD587\uBE5B\uC744 \uC900\uBE44\uD558\uB294 \uC911\u2026";let r=new Hc().setDataType(Rn).parse(e),o=Us,a=o.toHalfFloat(12);for(let f=0;f<r.data.length;f++)(f&3)!==3&&o.fromHalfFloat(r.data[f])>12&&(r.data[f]=a);let c=new Ls(r.data,r.width,r.height,gn,Rn);c.mapping=Eo,c.minFilter=c.magFilter=Ce,c.flipY=!0,c.colorSpace=Fe,c.needsUpdate=!0;let l=new Nr(ge),h=l.fromEquirectangular(c).texture;c.dispose(),l.dispose(),fi.environment=fn.environment=h,fi.environmentIntensity=.9,fn.environmentIntensity=.75;let u=(Ou-.5)*Math.PI*2,d=Math.atan2(Vo.z,Vo.x);fi.environmentRotation.y=-(d-u),fn.environmentRotation.y=1.5,Ve={scene:fi,camera:Vi,ocean:mm(Jr,t),spray:new Vc,wake:new Gc(t.foam),props:Mm(t)},fi.add(Ve.ocean.group,Ve.spray.points,Ve.wake.mesh,(Ve.coast=bm(Jr)).group),Mb(t),Dt=new tl(Ve,ha),zd(),ml.jun1="assets/p_jun1.webp",Dt.start(i,gl(i.id,"g"),i.cos[0]),fl(),Wd(i),Gd(i,0,!1),dn.pose(Kc(0,dn.L.fem));try{ge.compile(fi,Vi),ge.compile(fn,di)}catch{}Dt.stop(),window.__={camCustom:f=>{jo=f},showCos:(f,g)=>{let x=he[f];Gd(x,g,!1)},hold:()=>{window.__hold=1},game:Dt,save:nt,CHARS:he,SPOTS:ze,openSpots:ul,startRun:async(f,g)=>{g&&(nt.spot=g),await sl(he[f].id),ef(f)},applyRun:Ld,reveal:tf,step:(f,g=1/60)=>{for(let x=0;x<f;x++)ti+=g,Dt.update(g);sf(),fl()},freeze:f=>{z0=f},fps:()=>B0,tier:()=>Ws,setTier:hl,setRot:f=>{ei=f,ra=0,qs=99},set3d:f=>{Dn=!!f,pn()},info:()=>({dpr:ge.getPixelRatio(),calls:ge.info.render.calls,tris:ge.info.render.triangles}),openSelect:na,showScr:Ks,EN:He,OBS:hn,MIX:Go,TRICKS:Bs,MOVES:Bi,ui:ha},X("lbar").style.width="100%",Ks("title"),X("load").style.opacity=0,setTimeout(()=>X("load").classList.remove("on"),500),requestAnimationFrame(f=>{$d=f,H0(f)}),zs("sky_hi").then(f=>{s(f),n.dispose()}).catch(()=>{}),await Vd();for(let f of he)try{for(await sl(f.id),await Vd();Xs==="hud";)await new Promise(g=>setTimeout(g,1e3));Ys[f.id+1]||(Wd(f),Xs==="select"&&pn())}catch{}window.__.allLoaded=!0}Hb().catch(i=>{console.error(i),X("ltxt").textContent="\uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694."});"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})});Vb();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
