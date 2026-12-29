(()=>{var an=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var ng=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Ou(i,e){return(i%e+e)%e}function Vg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gg(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function Wg(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function Xg(i,e=1){return e-Math.abs(Ou(i,e*2)-e)}function qg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zg(i,e){return i+Math.random()*(e-i)}function Jg(i){return i*(.5-Math.random())}function $g(i){i!==void 0&&(If=i);let e=If+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(i){return i*yo}function Qg(i){return i*Lr}function ex(i){return(i&i-1)===0&&i!==0}function tx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ix(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function om(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sx(){let i=Io("canvas");return i.style.display="block",i}function xo(i){i in Pf||(Pf[i]=!0,console.warn(i))}function rx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ox(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ax(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Cl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=e.dot(ws),l=t.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function vx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function _x(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ut(i,-65504,65504),Ti.floatView[0]=i;let e=Ti.uint32View[0],t=e>>23&511;return Ti.baseTable[t]+((e&8388607)>>Ti.shiftTable[t])}function yx(i){let e=i>>10;return Ti.uint32View[0]=Ti.mantissaTable[Ti.offsetTable[e]+(i&1023)]+Ti.exponentTable[e],Ti.floatView[0]}function bx(i,e,t,n,s,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Da);return l<t.near||l>t.far?null:{distance:l,point:Da.clone(),object:i}}function Na(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ca),i.getVertexPosition(c,Ia),i.getVertexPosition(l,Pa);let h=bx(i,e,t,n,Ca,Ia,Pa,Kf);if(h){let u=new I;es.getBarycoord(Kf,Ca,Ia,Pa,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,c,l,u,new j)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,c,l,u,new j)),o&&(h.normal=es.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};es.getNormal(Ca,Ia,Pa,d.normal),h.face=d,h.barycoord=u}return h}function Nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Nr(i[t]);for(let s in n)e[s]=n[s]}return e}function Sx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}function lm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cx(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function hy(i,e,t,n,s,r,o){let a=new Pe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1,v=g(M);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Oc)?(h===void 0&&(h=new He(new Ds(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Nr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(_.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(As)),h.material.toneMapped=Qe.getTransfer(v.colorSpace)!==gt,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new He(new rs(2,2),new Dt({name:"BackgroundMaterial",uniforms:Nr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Fa,cm(i)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m}}function uy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,P,D,F,N){let H=!1,k=u(F,D,P);r!==k&&(r=k,l(r.object)),H=f(y,F,D,N),H&&g(y,F,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(y,P,D,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,D){let F=D.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let H=N[P.id];H===void 0&&(H={},N[P.id]=H);let k=H[F];return k===void 0&&(k=d(c()),H[F]=k),k}function d(y){let P=[],D=[],F=[];for(let N=0;N<t;N++)P[N]=0,D[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,P,D,F){let N=r.attributes,H=P.attributes,k=0,ee=D.getAttributes();for(let X in ee)if(ee[X].location>=0){let he=N[X],ye=H[X];if(ye===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),he===void 0||he.attribute!==ye||ye&&he.data!==ye.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(y,P,D,F){let N={},H=P.attributes,k=0,ee=D.getAttributes();for(let X in ee)if(ee[X].location>=0){let he=H[X];he===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));let ye={};ye.attribute=he,he&&he.data&&(ye.data=he.data),N[X]=ye,k++}r.attributes=N,r.attributesNum=k,r.index=F}function x(){let y=r.newAttributes;for(let P=0,D=y.length;P<D;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let D=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;D[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),N[y]!==P&&(i.vertexAttribDivisor(y,P),N[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let D=0,F=P.length;D<F;D++)P[D]!==y[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function _(y,P,D,F,N,H,k){k===!0?i.vertexAttribIPointer(y,P,D,N,H):i.vertexAttribPointer(y,P,D,F,N,H)}function v(y,P,D,F){x();let N=F.attributes,H=D.getAttributes(),k=P.defaultAttributeValues;for(let ee in H){let X=H[ee];if(X.location>=0){let re=N[ee];if(re===void 0&&(ee==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),ee==="instanceColor"&&y.instanceColor&&(re=y.instanceColor)),re!==void 0){let he=re.normalized,ye=re.itemSize,Le=e.get(re);if(Le===void 0)continue;let Ke=Le.buffer,Y=Le.type,oe=Le.bytesPerElement,Se=Y===i.INT||Y===i.UNSIGNED_INT||re.gpuType===Iu;if(re.isInterleavedBufferAttribute){let ce=re.data,De=ce.stride,ke=re.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<X.locationSize;Oe++)p(X.location+Oe,ce.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<X.locationSize;Oe++)m(X.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let Oe=0;Oe<X.locationSize;Oe++)_(X.location+Oe,ye/X.locationSize,Y,he,De*oe,(ke+ye/X.locationSize*Oe)*oe,Se)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)p(X.location+ce,re.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let ce=0;ce<X.locationSize;ce++)_(X.location+ce,ye/X.locationSize,Y,he,ye*oe,ye/X.locationSize*ce*oe,Se)}}else if(k!==void 0){let he=k[ee];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(X.location,he);break;case 3:i.vertexAttrib3fv(X.location,he);break;case 4:i.vertexAttrib4fv(X.location,he);break;default:i.vertexAttrib1fv(X.location,he)}}}}M()}function C(){A();for(let y in n){let P=n[y];for(let D in P){let F=P[D];for(let N in F)h(F[N].object),delete F[N];delete P[D]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let D in P){let F=P[D];for(let N in F)h(F[N].object),delete F[N];delete P[D]}delete n[y.id]}function T(y){for(let P in n){let D=n[P];if(D[y.id]===void 0)continue;let F=D[y.id];for(let N in F)h(F[N].object),delete F[N];delete D[y.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function dy(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==xn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ci&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function py(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ei,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,_=M*4,v=p.clippingState||null;c.value=v,v=h(g,d,_,f);for(let C=0;C!==_;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function my(i){let e=new WeakMap;function t(o,a){return a===Ao?o.mapping=Tr:a===gh&&(o.mapping=Ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ao||a===gh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function gy(i){let e=[],t=[],n=[],s=i,r=i-_r+1+$f.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-_r?c=$f[o-i+_r-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,A=E>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];M.set(b,x*g*E),_.set(d,m*g*E);let y=[E,E,E,E,E,E];v.set(y,p*g*E)}let C=new at;C.setAttribute("position",new ut(M,x)),C.setAttribute("uv",new ut(_,m)),C.setAttribute("faceIndex",new ut(v,p)),e.push(C),s>_r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ep(i,e,t){let n=new Ii(i,e,t);return n.texture.mapping=Oc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xy(i,e,t){let n=new Float32Array(Ps),s=new I(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function tp(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function np(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function vy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ao||c===gh,h=c===Tr||c===Ar;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Fr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Fr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _y(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let _=0,v=M.length;_<v;_+=3){let C=M[_+0],E=M[_+1],T=M[_+2];d.push(C,E,E,T,T,C)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){let C=_+0,E=_+1,T=_+2;d.push(C,E,E,T,T,C)}}else return;let m=new(om(d)?cc:ac)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function My(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function by(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,e,t){let n=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*C*4*u),T=new rc(E,v,C,u);T.type=hn,T.needsUpdate=!0;let A=_*4;for(let y=0;y<u;y++){let P=m[y],D=p[y],F=M[y],N=v*C*4*y;for(let H=0;H<P.count;H++){let k=H*A;f===!0&&(s.fromBufferAttribute(P,H),E[N+k+0]=s.x,E[N+k+1]=s.y,E[N+k+2]=s.z,E[N+k+3]=0),g===!0&&(s.fromBufferAttribute(D,H),E[N+k+4]=s.x,E[N+k+5]=s.y,E[N+k+6]=s.z,E[N+k+7]=0),x===!0&&(s.fromBufferAttribute(F,H),E[N+k+8]=s.x,E[N+k+9]=s.y,E[N+k+10]=s.z,E[N+k+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new j(v,C)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zc(i,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),kt(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),kt(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),kt(t,n)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ip.compareFunction=rm,r=ip):r=hm,t.setTexture2D(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dm,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fm,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||um,s)}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Xy(i,e){i.uniform1fv(this.addr,e)}function qy(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yy(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ky(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zy(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jy(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $y(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jy(i,e){i.uniform1iv(this.addr,e)}function Qy(i,e){i.uniform2iv(this.addr,e)}function e1(i,e){i.uniform3iv(this.addr,e)}function t1(i,e){i.uniform4iv(this.addr,e)}function n1(i,e){i.uniform1uiv(this.addr,e)}function i1(i,e){i.uniform2uiv(this.addr,e)}function s1(i,e){i.uniform3uiv(this.addr,e)}function r1(i,e){i.uniform4uiv(this.addr,e)}function o1(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hm,r[o])}function a1(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dm,r[o])}function c1(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fm,r[o])}function l1(i,e,t){let n=this.cache,s=e.length,r=zc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||um,r[o])}function h1(i){switch(i){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Ky;case 35674:return Zy;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}function lp(i,e){i.seq.push(e),i.map[e.id]=e}function u1(i,e,t){let n=i.name,s=n.length;for($l.lastIndex=0;;){let r=$l.exec(n),o=$l.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lp(t,l===void 0?new Zh(a,i,e):new Jh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new $h(a),lp(t,u)),t=u}}}function hp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function p1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function m1(i){Qe._getMatrix(up,Qe.workingColorSpace,i);let e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case kc:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+p1(i.getShaderSource(e),o)}else return s}function g1(i,e){let t=m1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x1(i,e){let t;switch(e){case Eg:t="Linear";break;case Tg:t="Reinhard";break;case Ag:t="Cineon";break;case Go:t="ACESFilmic";break;case Cg:t="AgX";break;case Fc:t="Neutral";break;case Rg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function v1(){Qe.getLuminanceCoefficients(Ba);let i=Ba.x.toFixed(4),e=Ba.y.toFixed(4),t=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function y1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vo(i){return i!==""}function fp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function jh(i){return i.replace(b1,w1)}function w1(i,e){let t=Ve[e];if(t===void 0){let n=S1.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jh(t)}function mp(i){return i.replace(E1,T1)}function T1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function R1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Tr:case Ar:e="ENVMAP_TYPE_CUBE";break;case Oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ar&&(e="ENVMAP_MODE_REFRACTION"),e}function I1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qp:e="ENVMAP_BLENDING_MULTIPLY";break;case Sg:e="ENVMAP_BLENDING_MIX";break;case wg:e="ENVMAP_BLENDING_ADD";break}return e}function P1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=A1(t),l=R1(t),h=C1(t),u=I1(t),d=P1(t),f=_1(t),g=y1(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vo).join(`
`),p.length>0&&(p+=`
`)):(m=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?Ve.tonemapping_pars_fragment:"",t.toneMapping!==is?x1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,g1("linearToOutputTexel",t.outputColorSpace),v1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),o=jh(o),o=fp(o,t),o=pp(o,t),a=jh(a),a=fp(a,t),a=pp(a,t),o=mp(o),a=mp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,v=M+p+a,C=hp(s,s.VERTEX_SHADER,_),E=hp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(E).trim(),H=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{let ee=dp(s,C,"vertex"),X=dp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+ee+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||N==="")&&(k=!1);k&&(P.diagnostics={runnable:H,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(C),s.deleteShader(E),A=new wr(s,x),b=M1(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,d1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}function N1(i,e,t,n,s,r,o){let a=new oc,c=new Qh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,P,D,F){let N=D.fog,H=F.geometry,k=b.isMeshStandardMaterial?D.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),X=ee&&ee.mapping===Oc?ee.image.height:null,re=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ye=he!==void 0?he.length:0,Le=0;H.morphAttributes.position!==void 0&&(Le=1),H.morphAttributes.normal!==void 0&&(Le=2),H.morphAttributes.color!==void 0&&(Le=3);let Ke,Y,oe,Se;if(re){let dt=ii[re];Ke=dt.vertexShader,Y=dt.fragmentShader}else Ke=b.vertexShader,Y=b.fragmentShader,c.update(b),oe=c.getVertexShaderID(b),Se=c.getFragmentShaderID(b);let ce=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),ke=F.isInstancedMesh===!0,Oe=F.isBatchedMesh===!0,it=!!b.map,$=!!b.matcap,se=!!ee,L=!!b.aoMap,Re=!!b.lightMap,te=!!b.bumpMap,_e=!!b.normalMap,le=!!b.displacementMap,Ue=!!b.emissiveMap,xe=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,K=b.dispersion>0,Q=b.iridescence>0,Z=b.sheen>0,we=b.transmission>0,de=S&&!!b.anisotropyMap,ve=z&&!!b.clearcoatMap,je=z&&!!b.clearcoatNormalMap,ie=z&&!!b.clearcoatRoughnessMap,Me=Q&&!!b.iridescenceMap,Fe=Q&&!!b.iridescenceThicknessMap,Be=Z&&!!b.sheenColorMap,be=Z&&!!b.sheenRoughnessMap,tt=!!b.specularMap,Ze=!!b.specularColorMap,yt=!!b.specularIntensityMap,U=we&&!!b.transmissionMap,fe=we&&!!b.thicknessMap,q=!!b.gradientMap,J=!!b.alphaMap,ge=b.alphaTest>0,pe=!!b.alphaHash,Xe=!!b.extensions,Ct=is;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let Zt={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:Ke,fragmentShader:Y,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&F._colorsTexture!==null,instancing:ke,instancingColor:ke&&F.instanceColor!==null,instancingMorph:ke&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ft,alphaToCoverage:!!b.alphaToCoverage,map:it,matcap:$,envMap:se,envMapMode:se&&ee.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:Re,bumpMap:te,normalMap:_e,displacementMap:d&&le,emissiveMap:Ue,normalMapObjectSpace:_e&&b.normalMapType===Ng,normalMapTangentSpace:_e&&b.normalMapType===sm,metalnessMap:xe,roughnessMap:R,anisotropy:S,anisotropyMap:de,clearcoat:z,clearcoatMap:ve,clearcoatNormalMap:je,clearcoatRoughnessMap:ie,dispersion:K,iridescence:Q,iridescenceMap:Me,iridescenceThicknessMap:Fe,sheen:Z,sheenColorMap:Be,sheenRoughnessMap:be,specularMap:tt,specularColorMap:Ze,specularIntensityMap:yt,transmission:we,transmissionMap:U,thicknessMap:fe,gradientMap:q,opaque:b.transparent===!1&&b.blending===Mr&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:ge,alphaHash:pe,combine:b.combine,mapUv:it&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Re&&x(b.lightMap.channel),bumpMapUv:te&&x(b.bumpMap.channel),normalMapUv:_e&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:Ue&&x(b.emissiveMap.channel),metalnessMapUv:xe&&x(b.metalnessMap.channel),roughnessMapUv:R&&x(b.roughnessMap.channel),anisotropyMapUv:de&&x(b.anisotropyMap.channel),clearcoatMapUv:ve&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(b.sheenRoughnessMap.channel),specularMapUv:tt&&x(b.specularMap.channel),specularColorMapUv:Ze&&x(b.specularColorMap.channel),specularIntensityMapUv:yt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:fe&&x(b.thicknessMap.channel),alphaMapUv:J&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_e||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(it||J),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:it&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:Ue&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_t,flipSided:b.side===jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(y,b),_(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function _(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=g[b.type],P;if(y){let D=ii[y];P=wx.clone(D.uniforms)}else P=b.uniforms;return P}function C(b,y){let P;for(let D=0,F=h.length;D<F;D++){let N=h[D];if(N.cacheKey===y){P=N,++P.usedTimes;break}}return P===void 0&&(P=new L1(i,y,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:A}}function U1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||F1),n.length>1&&n.sort(d||xp),s.length>1&&s.sort(d||xp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function O1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new vp,i.set(n,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function k1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function H1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V1(i){let e=new B1,t=k1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Ne,o=new Ne;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,_=0,v=0,C=0,E=0,T=0;l.sort(H1);for(let b=0,y=l.length;b<y;b++){let P=l[b],D=P.color,F=P.intensity,N=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],F);T++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,X=t.get(P);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=k,f++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(D).multiplyScalar(F),k.distance=N,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[x]=k;let ee=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,ee.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=ee.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=H,v++}x++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(D).multiplyScalar(F),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let ee=P.shadow,X=t.get(P);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(F),k.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==C||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=C,A.numLightProbes=T,n.version=z1++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function _p(i){let e=new V1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function G1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _p(i),e.set(s,[a])):r>=o.length?(a=new _p(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function q1(i,e,t){let n=new Po,s=new j,r=new j,o=new Ge,a=new tu({depthPacking:Dg}),c=new nu,l={},h=t.maxTextureSize,u={[si]:jt,[jt]:si,[_t]:_t},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xp;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ns),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==wi&&this.type===wi,N=p===wi&&this.type!==wi;for(let H=0,k=E.length;H<k;H++){let ee=E[H],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let re=X.getFrameExtents();if(s.multiply(re),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,X.mapSize.y=r.y)),X.map===null||F===!0||N===!0){let ye=this.type!==wi?{minFilter:Qt,magFilter:Qt}:{};X.map!==null&&X.map.dispose(),X.map=new Ii(s.x,s.y,ye),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let he=X.getViewportCount();for(let ye=0;ye<he;ye++){let Le=X.getViewport(ye);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),D.viewport(o),X.updateMatrices(ee,ye),n=X.getFrustum(),v(T,A,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===wi&&M(X,A),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,P)};function M(E,T){let A=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ii(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,A,f,x,null)}function _(E,T,A,b){let y=null,P=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=y.uuid,F=T.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let H=N[F];H===void 0&&(H=y.clone(),N[F]=H,T.addEventListener("dispose",C)),y=H}if(y.visible=T.visible,y.wireframe=T.wireframe,b===wi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=A}return y}function v(E,T,A,b,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===wi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let F=e.update(E),N=E.material;if(Array.isArray(N)){let H=F.groups;for(let k=0,ee=H.length;k<ee;k++){let X=H[k],re=N[X.materialIndex];if(re&&re.visible){let he=_(E,re,b,y);E.onBeforeShadow(i,E,T,A,F,he,X),i.renderBufferDirect(A,null,F,he,E,X),E.onAfterShadow(i,E,T,A,F,he,X)}}}else if(N.visible){let H=_(E,N,b,y);E.onBeforeShadow(i,E,T,A,F,H,null),i.renderBufferDirect(A,null,F,H,E,null),E.onAfterShadow(i,E,T,A,F,H,null)}}let D=E.children;for(let F=0,N=D.length;F<N;F++)v(D[F],T,A,b,y)}function C(E){E.target.removeEventListener("dispose",C);for(let A in l){let b=l[A],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}function K1(i,e){function t(){let U=!1,fe=new Ge,q=null,J=new Ge(0,0,0,0);return{setMask:function(ge){q!==ge&&!U&&(i.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){U=ge},setClear:function(ge,pe,Xe,Ct,Zt){Zt===!0&&(ge*=Ct,pe*=Ct,Xe*=Ct),fe.set(ge,pe,Xe,Ct),J.equals(fe)===!1&&(i.clearColor(ge,pe,Xe,Ct),J.copy(fe))},reset:function(){U=!1,q=null,J.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,q=null,J=null,ge=null;return{setReversed:function(pe){if(fe!==pe){let Xe=e.get("EXT_clip_control");fe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let Ct=ge;ge=null,this.setClear(Ct)}fe=pe},getReversed:function(){return fe},setTest:function(pe){pe?ce(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(pe){q!==pe&&!U&&(i.depthMask(pe),q=pe)},setFunc:function(pe){if(fe&&(pe=Y1[pe]),J!==pe){switch(pe){case lh:i.depthFunc(i.NEVER);break;case hh:i.depthFunc(i.ALWAYS);break;case uh:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case dh:i.depthFunc(i.EQUAL);break;case fh:i.depthFunc(i.GEQUAL);break;case ph:i.depthFunc(i.GREATER);break;case mh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=pe}},setLocked:function(pe){U=pe},setClear:function(pe){ge!==pe&&(fe&&(pe=1-pe),i.clearDepth(pe),ge=pe)},reset:function(){U=!1,q=null,J=null,ge=null,fe=!1}}}function s(){let U=!1,fe=null,q=null,J=null,ge=null,pe=null,Xe=null,Ct=null,Zt=null;return{setTest:function(dt){U||(dt?ce(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(dt){fe!==dt&&!U&&(i.stencilMask(dt),fe=dt)},setFunc:function(dt,Yn,gi){(q!==dt||J!==Yn||ge!==gi)&&(i.stencilFunc(dt,Yn,gi),q=dt,J=Yn,ge=gi)},setOp:function(dt,Yn,gi){(pe!==dt||Xe!==Yn||Ct!==gi)&&(i.stencilOp(dt,Yn,gi),pe=dt,Xe=Yn,Ct=gi)},setLocked:function(dt){U=dt},setClear:function(dt){Zt!==dt&&(i.clearStencil(dt),Zt=dt)},reset:function(){U=!1,fe=null,q=null,J=null,ge=null,pe=null,Xe=null,Ct=null,Zt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,C=null,E=null,T=new Pe(0,0,0),A=0,b=!1,y=null,P=null,D=null,F=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ee=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=ee>=2);let re=null,he={},ye=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Ke=new Ge().fromArray(ye),Y=new Ge().fromArray(Le);function oe(U,fe,q,J){let ge=new Uint8Array(4),pe=i.createTexture();i.bindTexture(U,pe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<q;Xe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(fe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return pe}let Se={};Se[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Er),te(!1),_e(Mf),ce(i.CULL_FACE),L(ns);function ce(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function De(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ke(U,fe){return u[U]!==fe?(i.bindFramebuffer(U,fe),u[U]=fe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Oe(U,fe){let q=f,J=!1;if(U){q=d.get(fe),q===void 0&&(q=[],d.set(fe,q));let ge=U.textures;if(q.length!==ge.length||q[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Xe=ge.length;pe<Xe;pe++)q[pe]=i.COLOR_ATTACHMENT0+pe;q.length=ge.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function it(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let $={[Is]:i.FUNC_ADD,[og]:i.FUNC_SUBTRACT,[ag]:i.FUNC_REVERSE_SUBTRACT};$[cg]=i.MIN,$[lg]=i.MAX;let se={[hg]:i.ZERO,[ug]:i.ONE,[dg]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[vg]:i.SRC_ALPHA_SATURATE,[gg]:i.DST_COLOR,[pg]:i.DST_ALPHA,[fg]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[xg]:i.ONE_MINUS_DST_COLOR,[mg]:i.ONE_MINUS_DST_ALPHA,[_g]:i.CONSTANT_COLOR,[yg]:i.ONE_MINUS_CONSTANT_COLOR,[Mg]:i.CONSTANT_ALPHA,[bg]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,fe,q,J,ge,pe,Xe,Ct,Zt,dt){if(U===ns){x===!0&&(De(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),U!==rg){if(U!==m||dt!==b){if((p!==Is||v!==Is)&&(i.blendEquation(i.FUNC_ADD),p=Is,v=Is),dt)switch(U){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.ONE,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,C=null,E=null,T.set(0,0,0),A=0,m=U,b=dt}return}ge=ge||fe,pe=pe||q,Xe=Xe||J,(fe!==p||ge!==v)&&(i.blendEquationSeparate($[fe],$[ge]),p=fe,v=ge),(q!==M||J!==_||pe!==C||Xe!==E)&&(i.blendFuncSeparate(se[q],se[J],se[pe],se[Xe]),M=q,_=J,C=pe,E=Xe),(Ct.equals(T)===!1||Zt!==A)&&(i.blendColor(Ct.r,Ct.g,Ct.b,Zt),T.copy(Ct),A=Zt),m=U,b=!1}function Re(U,fe){U.side===_t?De(i.CULL_FACE):ce(i.CULL_FACE);let q=U.side===jt;fe&&(q=!q),te(q),U.blending===Mr&&U.transparent===!1?L(ns):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let J=U.stencilWrite;a.setTest(J),J&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function _e(U){U!==ig?(ce(i.CULL_FACE),U!==P&&(U===Mf?i.cullFace(i.BACK):U===sg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),P=U}function le(U){U!==D&&(k&&i.lineWidth(U),D=U)}function Ue(U,fe,q){U?(ce(i.POLYGON_OFFSET_FILL),(F!==fe||N!==q)&&(i.polygonOffset(fe,q),F=fe,N=q)):De(i.POLYGON_OFFSET_FILL)}function xe(U){U?ce(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+H-1),re!==U&&(i.activeTexture(U),re=U)}function S(U,fe,q){q===void 0&&(re===null?q=i.TEXTURE0+H-1:q=re);let J=he[q];J===void 0&&(J={type:void 0,texture:void 0},he[q]=J),(J.type!==U||J.texture!==fe)&&(re!==q&&(i.activeTexture(q),re=q),i.bindTexture(U,fe||Se[U]),J.type=U,J.texture=fe)}function z(){let U=he[re];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){Ke.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ke.copy(U))}function be(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function tt(U,fe){let q=l.get(fe);q===void 0&&(q=new WeakMap,l.set(fe,q));let J=q.get(U);J===void 0&&(J=i.getUniformBlockIndex(fe,U.name),q.set(U,J))}function Ze(U,fe){let J=l.get(fe).get(U);c.get(fe)!==J&&(i.uniformBlockBinding(fe,J,U.__bindingPointIndex),c.set(fe,J))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,he={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,C=null,E=null,T=new Pe(0,0,0),A=0,b=!1,y=null,P=null,D=null,F=null,N=null,Ke.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:De,bindFramebuffer:ke,drawBuffers:Oe,useProgram:it,setBlending:L,setMaterial:Re,setFlipSided:te,setCullFace:_e,setLineWidth:le,setPolygonOffset:Ue,setScissorTest:xe,activeTexture:R,bindTexture:S,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:Me,texImage3D:Fe,updateUBOMapping:tt,uniformBlockBinding:Ze,texStorage2D:je,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:we,compressedTexSubImage2D:de,compressedTexSubImage3D:ve,scissor:Be,viewport:be,reset:yt}}function yp(i,e,t,n){let s=Z1(n);switch(t){case $p:return i*e;case Qp:return i*e;case em:return i*e*2;case Du:return i*e/s.components*s.byteLength;case Nu:return i*e/s.components*s.byteLength;case tm:return i*e*2/s.components*s.byteLength;case Uu:return i*e*2/s.components*s.byteLength;case jp:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Fu:return i*e*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:case yh:return Math.max(i,16)*Math.max(e,8)/4;case xh:case _h:return Math.max(i,8)*Math.max(e,8)/2;case Mh:case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nc:case Bh:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nm:case zh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hh:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z1(i){switch(i){case Ci:case Kp:return{byteLength:1,components:1};case Co:case Zp:case Cn:return{byteLength:2,components:1};case Pu:case Lu:return{byteLength:2,components:4};case Ls:case Iu:case hn:return{byteLength:4,components:1};case Jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function J1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new j,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Io("canvas")}function x(R,S,z){let K=1,Q=xe(R);if((Q.width>z||Q.height>z)&&(K=z/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(K*Q.width),we=Math.floor(K*Q.height);u===void 0&&(u=g(Z,we));let de=S?g(Z,we):u;return de.width=Z,de.height=we,de.getContext("2d").drawImage(R,0,0,Z,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+we+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,S,z,K,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),S===i.RGBA){let we=Q?kc:Qe.getTransfer(K);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=we===gt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(R,S){let z;return R?S===null||S===Ls||S===Rr?z=i.DEPTH24_STENCIL8:S===hn?z=i.DEPTH32F_STENCIL8:S===Co&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ls||S===Rr?z=i.DEPTH_COMPONENT24:S===hn?z=i.DEPTH_COMPONENT32F:S===Co&&(z=i.DEPTH_COMPONENT16),z}function C(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qt&&R.minFilter!==It?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S)}function T(R){let S=R.target;S.removeEventListener("dispose",T),y(S)}function A(R){let S=n.get(R);if(S.__webglInit===void 0)return;let z=R.source,K=d.get(z);if(K){let Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(R),Object.keys(K).length===0&&d.delete(z)}n.remove(R)}function b(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let z=R.source,K=d.get(z);delete K[S.__cacheKey],o.memory.textures--}function y(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=R.textures;for(let K=0,Q=z.length;K<Q;K++){let Z=n.get(z[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(R)}let P=0;function D(){P=0}function F(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function N(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function H(R,S){let z=n.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,S);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function k(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function ee(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function X(R,S){let z=n.get(R);if(R.version>0&&z.__version!==R.version){oe(z,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let re={[ri]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},he={[Qt]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},ye={[Ug]:i.NEVER,[Hg]:i.ALWAYS,[Fg]:i.LESS,[rm]:i.LEQUAL,[Og]:i.EQUAL,[zg]:i.GEQUAL,[Bg]:i.GREATER,[kg]:i.NOTEQUAL};function Le(R,S){if(S.type===hn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===It||S.magFilter===_o||S.magFilter===vr||S.magFilter===Qn||S.minFilter===It||S.minFilter===_o||S.minFilter===vr||S.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,re[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,re[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,re[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,he[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,he[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==vr&&S.minFilter!==Qn||S.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ke(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let K=S.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let Z=N(S);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[Z].usedTimes++;let we=Q[R.__cacheKey];we!==void 0&&(Q[R.__cacheKey].usedTimes--,we.usedTimes===0&&b(S)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return z}function Y(R,S,z){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let Q=Ke(R,S),Z=S.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+z);let we=n.get(Z);if(Z.version!==we.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);let de=Qe.getPrimaries(Qe.workingColorSpace),ve=S.colorSpace===Qi?null:Qe.getPrimaries(S.colorSpace),je=S.colorSpace===Qi||de===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ie=x(S.image,!1,s.maxTextureSize);ie=Ue(S,ie);let Me=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),Be=_(S.internalFormat,Me,Fe,S.colorSpace,S.isVideoTexture);Le(K,S);let be,tt=S.mipmaps,Ze=S.isVideoTexture!==!0,yt=we.__version===void 0||Q===!0,U=Z.dataReady,fe=C(S,ie);if(S.isDepthTexture)Be=v(S.format===Cr,S.type),yt&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,Be,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Be,ie.width,ie.height,0,Me,Fe,null));else if(S.isDataTexture)if(tt.length>0){Ze&&yt&&t.texStorage2D(i.TEXTURE_2D,fe,Be,tt[0].width,tt[0].height);for(let q=0,J=tt.length;q<J;q++)be=tt[q],Ze?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,Me,Fe,be.data):t.texImage2D(i.TEXTURE_2D,q,Be,be.width,be.height,0,Me,Fe,be.data);S.generateMipmaps=!1}else Ze?(yt&&t.texStorage2D(i.TEXTURE_2D,fe,Be,ie.width,ie.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Me,Fe,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Be,ie.width,ie.height,0,Me,Fe,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ze&&yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Be,tt[0].width,tt[0].height,ie.depth);for(let q=0,J=tt.length;q<J;q++)if(be=tt[q],S.format!==xn)if(Me!==null)if(Ze){if(U)if(S.layerUpdates.size>0){let ge=yp(be.width,be.height,S.format,S.type);for(let pe of S.layerUpdates){let Xe=be.data.subarray(pe*ge/be.data.BYTES_PER_ELEMENT,(pe+1)*ge/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,pe,be.width,be.height,1,Me,Xe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ie.depth,Me,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Be,be.width,be.height,ie.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,be.width,be.height,ie.depth,Me,Fe,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Be,be.width,be.height,ie.depth,0,Me,Fe,be.data)}else{Ze&&yt&&t.texStorage2D(i.TEXTURE_2D,fe,Be,tt[0].width,tt[0].height);for(let q=0,J=tt.length;q<J;q++)be=tt[q],S.format!==xn?Me!==null?Ze?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Be,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be.width,be.height,Me,Fe,be.data):t.texImage2D(i.TEXTURE_2D,q,Be,be.width,be.height,0,Me,Fe,be.data)}else if(S.isDataArrayTexture)if(Ze){if(yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Be,ie.width,ie.height,ie.depth),U)if(S.layerUpdates.size>0){let q=yp(ie.width,ie.height,S.format,S.type);for(let J of S.layerUpdates){let ge=ie.data.subarray(J*q/ie.data.BYTES_PER_ELEMENT,(J+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,Me,Fe,ge)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(S.isData3DTexture)Ze?(yt&&t.texStorage3D(i.TEXTURE_3D,fe,Be,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Be,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(S.isFramebufferTexture){if(yt)if(Ze)t.texStorage2D(i.TEXTURE_2D,fe,Be,ie.width,ie.height);else{let q=ie.width,J=ie.height;for(let ge=0;ge<fe;ge++)t.texImage2D(i.TEXTURE_2D,ge,Be,q,J,0,Me,Fe,null),q>>=1,J>>=1}}else if(tt.length>0){if(Ze&&yt){let q=xe(tt[0]);t.texStorage2D(i.TEXTURE_2D,fe,Be,q.width,q.height)}for(let q=0,J=tt.length;q<J;q++)be=tt[q],Ze?U&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Me,Fe,be):t.texImage2D(i.TEXTURE_2D,q,Be,Me,Fe,be);S.generateMipmaps=!1}else if(Ze){if(yt){let q=xe(ie);t.texStorage2D(i.TEXTURE_2D,fe,Be,q.width,q.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,Be,Me,Fe,ie);m(S)&&p(K),we.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function oe(R,S,z){if(S.image.length!==6)return;let K=Ke(R,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let Z=n.get(Q);if(Q.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+z);let we=Qe.getPrimaries(Qe.workingColorSpace),de=S.colorSpace===Qi?null:Qe.getPrimaries(S.colorSpace),ve=S.colorSpace===Qi||we===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let je=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let J=0;J<6;J++)!je&&!ie?Me[J]=x(S.image[J],!0,s.maxCubemapSize):Me[J]=ie?S.image[J].image:S.image[J],Me[J]=Ue(S,Me[J]);let Fe=Me[0],Be=r.convert(S.format,S.colorSpace),be=r.convert(S.type),tt=_(S.internalFormat,Be,be,S.colorSpace),Ze=S.isVideoTexture!==!0,yt=Z.__version===void 0||K===!0,U=Q.dataReady,fe=C(S,Fe);Le(i.TEXTURE_CUBE_MAP,S);let q;if(je){Ze&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,tt,Fe.width,Fe.height);for(let J=0;J<6;J++){q=Me[J].mipmaps;for(let ge=0;ge<q.length;ge++){let pe=q[ge];S.format!==xn?Be!==null?Ze?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,pe.width,pe.height,Be,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,tt,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,pe.width,pe.height,Be,be,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,tt,pe.width,pe.height,0,Be,be,pe.data)}}}else{if(q=S.mipmaps,Ze&&yt){q.length>0&&fe++;let J=xe(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,tt,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me[J].width,Me[J].height,Be,be,Me[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,tt,Me[J].width,Me[J].height,0,Be,be,Me[J].data);for(let ge=0;ge<q.length;ge++){let Xe=q[ge].image[J].image;Ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Xe.width,Xe.height,Be,be,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,tt,Xe.width,Xe.height,0,Be,be,Xe.data)}}else{Ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Be,be,Me[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,tt,Be,be,Me[J]);for(let ge=0;ge<q.length;ge++){let pe=q[ge];Ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Be,be,pe.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,tt,Be,be,pe.image[J])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Se(R,S,z,K,Q,Z){let we=r.convert(z.format,z.colorSpace),de=r.convert(z.type),ve=_(z.internalFormat,we,de,z.colorSpace),je=n.get(S),ie=n.get(z);if(ie.__renderTarget=S,!je.__hasExternalTextures){let Me=Math.max(1,S.width>>Z),Fe=Math.max(1,S.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,ve,Me,Fe,S.depth,0,we,de,null):t.texImage2D(Q,Z,ve,Me,Fe,0,we,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,ie.__webglTexture,0,te(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(R,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Z=v(S.stencilBuffer,Q),we=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=te(S);_e(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Z,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,R)}else{let K=S.textures;for(let Q=0;Q<K.length;Q++){let Z=K[Q],we=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),ve=_(Z.internalFormat,we,de,Z.colorSpace),je=te(S);z&&_e(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,ve,S.width,S.height):_e(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ve,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let Q=K.__webglTexture,Z=te(S);if(S.depthTexture.format===br)_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Cr)_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ke(R){let S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");De(S.__webglFramebuffer,R)}else if(z){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),ce(S.__webglDepthbuffer[K],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ce(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(R,S,z){let K=n.get(R);S!==void 0&&Se(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ke(R)}function it(R){let S=R.texture,z=n.get(R),K=n.get(S);R.addEventListener("dispose",T);let Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,we=Q.length>1;if(we||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let ve=0;ve<S.mipmaps.length;ve++)z.__webglFramebuffer[de][ve]=i.createFramebuffer()}else z.__webglFramebuffer[de]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)z.__webglFramebuffer[de]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(we)for(let de=0,ve=Q.length;de<ve;de++){let je=n.get(Q[de]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_e(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){let ve=Q[de];z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[de]);let je=r.convert(ve.format,ve.colorSpace),ie=r.convert(ve.type),Me=_(ve.internalFormat,je,ie,ve.colorSpace,R.isXRRenderTarget===!0),Fe=te(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Le(i.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Se(z.__webglFramebuffer[de][ve],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else Se(z.__webglFramebuffer[de],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let de=0,ve=Q.length;de<ve;de++){let je=Q[de],ie=n.get(je);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Le(i.TEXTURE_2D,je),Se(z.__webglFramebuffer,R,je,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),Le(de,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Se(z.__webglFramebuffer[ve],R,S,i.COLOR_ATTACHMENT0,de,ve);else Se(z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,de,0);m(S)&&p(de),t.unbindTexture()}R.depthBuffer&&ke(R)}function $(R){let S=R.textures;for(let z=0,K=S.length;z<K;z++){let Q=S[z];if(m(Q)){let Z=M(R),we=n.get(Q).__webglTexture;t.bindTexture(Z,we),p(Z),t.unbindTexture()}}}let se=[],L=[];function Re(R){if(R.samples>0){if(_e(R)===!1){let S=R.textures,z=R.width,K=R.height,Q=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(R),de=S.length>1;if(de)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let je=n.get(S[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,Q,i.NEAREST),c===!0&&(se.length=0,L.length=0,se.push(i.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let je=n.get(S[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function te(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ue(R,S){let z=R.colorSpace,K=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ft&&z!==Qi&&(Qe.getTransfer(z)===gt?(K!==xn||Q!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=Oe,this.setupRenderTarget=it,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=_e}function $1(i,e){function t(n,s=Qi){let r,o=Qe.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Pu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kp)return i.BYTE;if(n===Zp)return i.SHORT;if(n===Co)return i.UNSIGNED_SHORT;if(n===Iu)return i.INT;if(n===Ls)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===$p)return i.ALPHA;if(n===jp)return i.RGB;if(n===xn)return i.RGBA;if(n===Qp)return i.LUMINANCE;if(n===em)return i.LUMINANCE_ALPHA;if(n===br)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===Du)return i.RED;if(n===Nu)return i.RED_INTEGER;if(n===tm)return i.RG;if(n===Uu)return i.RG_INTEGER;if(n===Fu)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===ec||n===tc)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===vh||n===_h||n===yh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===bh||n===Sh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mh||n===bh)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ah)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ih)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===Bh||n===kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nm||n===zh||n===Hh||n===Vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function nM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(Rs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let v=_.program;n.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(M,C);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let _=u();M.__bindingPointIndex=_;let v=i.createBuffer(),C=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],v=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,y=A.length;b<y;b++){let P=A[b];if(f(P,E,b,C)===!0){let D=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],N=0;for(let H=0;H<F.length;H++){let k=F[H],ee=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+N,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,N),N+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,v,C){let E=M.value,T=_+"_"+v;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{let A=C[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return C[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(M){let _=M.uniforms,v=0,C=16;for(let T=0,A=_.length;T<A;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,P=b.length;y<P;y++){let D=b[y],F=Array.isArray(D.value)?D.value:[D.value];for(let N=0,H=F.length;N<H;N++){let k=F[N],ee=x(k),X=v%C,re=X%ee.boundary,he=X+re;v+=re,he!==0&&C-he<ee.storage&&(v+=C-he),D.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=ee.storage}}}let E=v%C;return E>0&&(v+=C-E),M.__size=v,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}function Ha(i,e,t,n,s,r){gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ho.x=r*gr.x-s*gr.y,ho.y=s*gr.x+r*gr.y):ho.copy(gr),i.copy(e),i.x+=ho.x,i.y+=ho.y,i.applyMatrix4(pm)}function Xa(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(gc.fromBufferAttribute(o,s),xc.fromBufferAttribute(o,r),t.distanceSqToSegment(gc,xc,th,Lp)>n)return;th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(th);if(!(c<e.near||c>e.far))return{distance:c,point:Lp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Fp(i,e,t,n,s,r,o){let a=ou.distanceSqToPoint(i);if(a<t){let c=new I;ou.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function ku(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Op(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function aM(i,e){let t=1-i;return t*t*e}function cM(i,e){return 2*(1-i)*i*e}function lM(i,e){return i*i*e}function So(i,e,t,n){return aM(i,e)+cM(i,t)+lM(i,n)}function hM(i,e){let t=1-i;return t*t*t*e}function uM(i,e){let t=1-i;return 3*t*t*i*e}function dM(i,e){return 3*(1-i)*i*i*e}function fM(i,e){return i*i*i*e}function wo(i,e,t,n,s){return hM(i,e)+uM(i,t)+dM(i,n)+fM(i,s)}function mm(i,e,t,n,s){let r,o;if(s===IM(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Bp(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Bp(r,i[r],i[r+1],o);return o&&Hc(o,o.next)&&(zo(o),o=o.next),o}function Bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hc(t,t.next)||Tt(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&wM(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?gM(i,n,s,r):mM(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),zo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xM(Bs(i),e,t),Bo(i,e,t,n,s,r,2)):o===2&&vM(i,e,t,n,s,r):Bo(Bs(i),e,t,n,s,r,1);break}}}function mM(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&yr(s,a,r,c,o,l,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gM(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=mu(f,g,e,t,n),M=mu(x,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yr(a,h,c,u,l,d,_.x,_.y)&&Tt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&yr(a,h,c,u,l,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yr(a,h,c,u,l,d,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&yr(a,h,c,u,l,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Hc(s,r)&&gm(s,n,n.next,r)&&ko(s,r)&&ko(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),zo(n),zo(n.next),n=i=r),n=n.next}while(n!==i);return Bs(n)}function vM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&AM(o,a)){let c=xm(o,a);o=Bs(o,o.next),c=Bs(c,c.next),Bo(o,e,t,n,s,r,0),Bo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _M(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=mm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(TM(l));for(s.sort(yM),r=0;r<s.length;r++)t=MM(s[r],t);return t}function yM(i,e){return i.x-e.x}function MM(i,e){let t=bM(i,e);if(!t)return e;let n=xm(t,i);return Bs(n,n.next),Bs(t,t.next)}function bM(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&yr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ko(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&SM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function SM(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function wM(i,e,t,n){let s=i;do s.z===0&&(s.z=mu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,EM(s)}function EM(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function mu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function TM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function AM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!RM(i,e)&&(ko(i,e)&&ko(e,i)&&CM(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Hc(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hc(i,e){return i.x===e.x&&i.y===e.y}function gm(i,e,t,n){let s=Ja(Tt(i,e,t)),r=Ja(Tt(i,e,n)),o=Ja(Tt(t,n,i)),a=Ja(Tt(t,n,e));return!!(s!==r&&o!==a||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||o===0&&Za(t,i,n)||a===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function RM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ko(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function CM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xm(i,e){let t=new gu(i.i,i.x,i.y),n=new gu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bp(i,e,t,n){let s=new gu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function IM(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function kp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function LM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function $a(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function DM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function NM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Hp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function vm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function UM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return Cc;case"quaternion":return Di;case"bool":case"boolean":return ls;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function FM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=UM(i.type);if(i.times===void 0){let t=[],n=[];vm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ig,Mf,sg,Xp,Ru,wi,si,jt,_t,ns,Mr,To,bf,Sf,rg,Is,og,ag,cg,lg,hg,ug,dg,fg,ah,ch,pg,mg,gg,xg,vg,_g,yg,Mg,bg,lh,hh,uh,Er,dh,fh,ph,mh,qp,Sg,wg,is,Eg,Tg,Ag,Go,Rg,Cg,Fc,wf,Ig,Yp,Tr,Ar,Ao,gh,Oc,ri,Tn,Ro,Qt,Cu,vr,It,_o,Qn,Ci,Kp,Zp,Co,Iu,Ls,hn,Cn,Pu,Lu,Rr,Jp,$p,jp,xn,Qp,em,br,Cr,Du,Nu,tm,Uu,Fu,ja,Qa,ec,tc,xh,vh,_h,yh,Mh,bh,Sh,wh,Eh,Th,Ah,Rh,Ch,Ih,Ph,Lh,Dh,Nh,Uh,Fh,Oh,nc,Bh,kh,nm,zh,Hh,Vh,Ir,Pr,El,Ef,Tf,Af,Pg,im,Bc,Wo,Lg,Dg,sm,Ng,Qi,vt,Ft,kc,gt,Qs,Rf,Ug,Fg,Og,rm,Bg,kg,zg,Hg,Gh,Ui,Cf,Ai,ic,ss,Jt,If,yo,Lr,ds,j,Ye,Tl,Pf,Qe,Lf,Df,Nf,Uf,Ff,er,Wh,cx,sc,lx,Xt,Ge,Xh,Ii,rc,qh,en,I,Rl,Of,On,vi,Zn,_a,tr,nr,ir,Yi,Ki,Ss,ro,ya,Ma,ws,hx,oo,Il,An,_i,Pl,ba,Zi,Ll,Sa,Dl,Dr,Ne,sr,Jn,ux,dx,Ji,wa,wn,Bf,kf,Bn,oc,fx,zf,rr,yi,Ea,ao,px,mx,Hf,Vf,Gf,Wf,gx,or,Nl,Et,$n,Mi,Ul,bi,ar,cr,Xf,Fl,Ol,Bl,kl,zl,Hl,es,am,$i,Ta,Pe,$t,xx,vn,un,Ti,ks,Nt,Aa,ut,ac,cc,We,Mx,Un,Gl,lr,En,co,Wt,at,qf,Es,Ra,Yf,Ca,Ia,Pa,Wl,La,Kf,Da,He,Ds,wx,Ex,Tx,Dt,lc,ji,Zf,Jf,Lt,hr,ur,Yh,hc,Kh,Xl,Ax,Rx,Ei,Ts,Ua,Po,rs,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,kx,zx,Hx,Vx,Gx,Wx,Xx,qx,Yx,Kx,Zx,Jx,$x,jx,Qx,ev,tv,nv,iv,sv,rv,ov,av,cv,lv,hv,uv,dv,fv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,wv,Ev,Tv,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,Kv,Zv,Jv,$v,jv,Qv,e_,t_,n_,i_,s_,r_,o_,a_,c_,l_,h_,u_,d_,f_,p_,m_,g_,x_,v_,__,y_,M_,b_,S_,w_,E_,T_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,V_,G_,W_,X_,q_,Y_,K_,Z_,J_,$_,j_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,cy,Ve,ue,ii,Fa,As,ly,Ur,_r,$f,Ps,ql,jf,Yl,Kl,Zl,Jl,Cs,dr,Qf,Fr,uc,hm,ip,um,dm,fm,sp,rp,op,ap,cp,Zh,Jh,$h,$l,wr,d1,f1,up,Ba,b1,S1,E1,D1,Qh,eu,z1,tu,nu,W1,X1,Y1,iu,ot,j1,bo,Q1,eM,su,ru,Rs,tM,dc,fc,Lo,Or,cn,Ns,os,fr,lo,pr,mr,gr,ho,pm,ka,uo,za,Mp,jl,bp,Us,Sp,wp,Ep,sM,Tp,Va,Ql,Ap,eh,Br,Do,Fs,Rp,rM,pc,Os,xr,Cp,Ga,Ip,oM,fo,po,mc,No,gc,xc,Pp,mo,Wa,th,Lp,kr,Dp,Np,vc,_c,Uo,Up,ou,qa,Ya,zr,oi,kn,Fo,au,Ka,nh,ih,sh,cu,yc,lu,Mc,hu,bc,uu,Sc,du,fu,wc,Ec,Tc,as,Hr,pu,Oo,pM,Eo,Ac,PM,Rc,Vr,Pi,Ho,pt,Rn,cs,xu,vu,_u,zn,ls,Cc,Li,yu,Di,hs,Ni,Ic,ts,Mu,OM,ai,Si,bu,Gr,Su,Pc,ci,Wr,Lc,rh,Vp,Gp,Vo,wu,Dc,Wp,go,oh,Eu,Nc,Tu,li,us,Uc,zu,BM,Hu,kM,zM,HM,VM,GM,WM,XM,Au,bt,nS,hi=an(()=>{ig=0,Mf=1,sg=2,Xp=1,Ru=2,wi=3,si=0,jt=1,_t=2,ns=0,Mr=1,To=2,bf=3,Sf=4,rg=5,Is=100,og=101,ag=102,cg=103,lg=104,hg=200,ug=201,dg=202,fg=203,ah=204,ch=205,pg=206,mg=207,gg=208,xg=209,vg=210,_g=211,yg=212,Mg=213,bg=214,lh=0,hh=1,uh=2,Er=3,dh=4,fh=5,ph=6,mh=7,qp=0,Sg=1,wg=2,is=0,Eg=1,Tg=2,Ag=3,Go=4,Rg=5,Cg=6,Fc=7,wf="attached",Ig="detached",Yp=300,Tr=301,Ar=302,Ao=303,gh=304,Oc=306,ri=1e3,Tn=1001,Ro=1002,Qt=1003,Cu=1004,vr=1005,It=1006,_o=1007,Qn=1008,Ci=1009,Kp=1010,Zp=1011,Co=1012,Iu=1013,Ls=1014,hn=1015,Cn=1016,Pu=1017,Lu=1018,Rr=1020,Jp=35902,$p=1021,jp=1022,xn=1023,Qp=1024,em=1025,br=1026,Cr=1027,Du=1028,Nu=1029,tm=1030,Uu=1031,Fu=1033,ja=33776,Qa=33777,ec=33778,tc=33779,xh=35840,vh=35841,_h=35842,yh=35843,Mh=36196,bh=37492,Sh=37496,wh=37808,Eh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ih=37814,Ph=37815,Lh=37816,Dh=37817,Nh=37818,Uh=37819,Fh=37820,Oh=37821,nc=36492,Bh=36494,kh=36495,nm=36283,zh=36284,Hh=36285,Vh=36286,Ir=2300,Pr=2301,El=2302,Ef=2400,Tf=2401,Af=2402,Pg=2500,im=0,Bc=1,Wo=2,Lg=3200,Dg=3201,sm=0,Ng=1,Qi="",vt="srgb",Ft="srgb-linear",kc="linear",gt="srgb",Qs=7680,Rf=519,Ug=512,Fg=513,Og=514,rm=515,Bg=516,kg=517,zg=518,Hg=519,Gh=35044,Ui=35048,Cf="300 es",Ai=2e3,ic=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,yo=Math.PI/180,Lr=180/Math.PI;ds={DEG2RAD:yo,RAD2DEG:Lr,generateUUID:Fn,clamp:Ut,euclideanModulo:Ou,mapLinear:Vg,inverseLerp:Gg,lerp:Mo,damp:Wg,pingpong:Xg,smoothstep:qg,smootherstep:Yg,randInt:Kg,randFloat:Zg,randFloatSpread:Jg,seededRandom:$g,degToRad:jg,radToDeg:Qg,isPowerOfTwo:ex,ceilPowerOfTwo:tx,floorPowerOfTwo:nx,setQuaternionFromProperEuler:ix,normalize:ft,denormalize:jn},j=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],_=s[4],v=s[7],C=s[2],E=s[5],T=s[8];return r[0]=o*x+a*M+c*C,r[3]=o*m+a*_+c*E,r[6]=o*p+a*v+c*T,r[1]=l*x+h*M+u*C,r[4]=l*m+h*_+u*E,r[7]=l*p+h*v+u*T,r[2]=d*x+f*M+g*C,r[5]=d*m+f*_+g*E,r[8]=d*p+f*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new Ye;Pf={};Qe={enabled:!0,workingColorSpace:Ft,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?kc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Lf=[.64,.33,.3,.6,.15,.06],Df=[.2126,.7152,.0722],Nf=[.3127,.329],Uf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[Ft]:{primaries:Lf,whitePoint:Nf,transfer:kc,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:Df,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:Lf,whitePoint:Nf,transfer:gt,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:Df,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}});Wh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{er===void 0&&(er=Io("canvas")),er.width=e.width,er.height=e.height;let n=er.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=er}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cx=0,sc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};lx=0,Xt=class i extends ss{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=It,o=Qn,a=xn,c=Ci,l=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Fn(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Yp;Xt.DEFAULT_ANISOTROPY=1;Ge=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(f+1)/2,C=(p+1)/2,E=(h+d)/4,T=(u+x)/4,A=(g+m)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xh=class extends ss{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Xh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rc=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qh=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,p*M);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let v=a*M;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new I,Of=new en,On=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),ya.subVectors(this.max,ro),tr.subVectors(e.a,ro),nr.subVectors(e.b,ro),ir.subVectors(e.c,ro),Yi.subVectors(nr,tr),Ki.subVectors(ir,nr),Ss.subVectors(tr,ir);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-Ss.z,Ss.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,Ss.z,0,-Ss.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-Ss.y,Ss.x,0];return!Cl(t,tr,nr,ir,ya)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,tr,nr,ir,ya))?!1:(Ma.crossVectors(Yi,Ki),t=[Ma.x,Ma.y,Ma.z],Cl(t,tr,nr,ir,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new I,new I,new I,new I,new I,new I,new I,new I],Zn=new I,_a=new On,tr=new I,nr=new I,ir=new I,Yi=new I,Ki=new I,Ss=new I,ro=new I,ya=new I,Ma=new I,ws=new I;hx=new On,oo=new I,Il=new I,An=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(Il)),this.expandByPoint(oo.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new I,Pl=new I,ba=new I,Zi=new I,Ll=new I,Sa=new I,Dl=new I,Dr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Pl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=Zi.dot(this.direction),c=-Zi.dot(ba),l=Zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pl).addScaledVector(ba,d),f}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){Ll.subVectors(t,e),Sa.subVectors(n,e),Dl.crossVectors(Ll,Sa);let o=this.direction.dot(Dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let c=a*this.direction.dot(Sa.crossVectors(Zi,Sa));if(c<0)return null;let l=a*this.direction.dot(Ll.cross(Zi));if(l<0||c+l>o)return null;let h=-a*Zi.dot(Dl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ux,e,dx)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ji.crossVectors(n,wn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ji.crossVectors(n,wn)),Ji.normalize(),wa.crossVectors(wn,Ji),s[0]=Ji.x,s[4]=wa.x,s[8]=wn.x,s[1]=Ji.y,s[5]=wa.y,s[9]=wn.y,s[2]=Ji.z,s[6]=wa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],_=n[7],v=n[11],C=n[15],E=s[0],T=s[4],A=s[8],b=s[12],y=s[1],P=s[5],D=s[9],F=s[13],N=s[2],H=s[6],k=s[10],ee=s[14],X=s[3],re=s[7],he=s[11],ye=s[15];return r[0]=o*E+a*y+c*N+l*X,r[4]=o*T+a*P+c*H+l*re,r[8]=o*A+a*D+c*k+l*he,r[12]=o*b+a*F+c*ee+l*ye,r[1]=h*E+u*y+d*N+f*X,r[5]=h*T+u*P+d*H+f*re,r[9]=h*A+u*D+d*k+f*he,r[13]=h*b+u*F+d*ee+f*ye,r[2]=g*E+x*y+m*N+p*X,r[6]=g*T+x*P+m*H+p*re,r[10]=g*A+x*D+m*k+p*he,r[14]=g*b+x*F+m*ee+p*ye,r[3]=M*E+_*y+v*N+C*X,r[7]=M*T+_*P+v*H+C*re,r[11]=M*A+_*D+v*k+C*he,r[15]=M*b+_*F+v*ee+C*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,_=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,E=t*M+n*_+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=M*T,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*T,e[4]=_*T,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*T,e[8]=v*T,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*T,e[12]=C*T,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,_=c*h,v=c*u,C=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*C,s[1]=(f+v)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+_)*T,s[9]=(m-M)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,h=1/o,u=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ai){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ic)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,g,x;if(a===Ai)g=(o+r)*u,x=-2*u;else if(a===ic)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new I,Jn=new Ne,ux=new I(0,0,0),dx=new I(1,1,1),Ji=new I,wa=new I,wn=new I,Bf=new Ne,kf=new en,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";oc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fx=0,zf=new I,rr=new en,yi=new Ne,Ea=new I,ao=new I,px=new I,mx=new en,Hf=new I(1,0,0),Vf=new I(0,1,0),Gf=new I(0,0,1),Wf={type:"added"},gx={type:"removed"},or={type:"childadded",child:null},Nl={type:"childremoved",child:null},Et=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Bn,n=new en,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Hf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Gf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(ao,Ea,this.up):yi.lookAt(Ea,ao,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(yi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gx),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,px),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,mx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new I(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new I,Mi=new I,Ul=new I,bi=new I,ar=new I,cr=new I,Xf=new I,Fl=new I,Ol=new I,Bl=new I,kl=new Ge,zl=new Ge,Hl=new Ge,es=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Mi.subVectors(n,t),Ul.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Mi),c=$n.dot(Ul),l=Mi.dot(Mi),h=Mi.dot(Ul),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return kl.setScalar(0),zl.setScalar(0),Hl.setScalar(0),kl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(zl,r.y),o.addScaledVector(Hl,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Mi.subVectors(e,t),$n.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),$n.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),cr.subVectors(r,n),Fl.subVectors(e,n);let c=ar.dot(Fl),l=cr.dot(Fl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,s);let h=ar.dot(Ol),u=cr.dot(Ol);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ar,o);Bl.subVectors(e,r);let f=ar.dot(Bl),g=cr.dot(Bl);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(cr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Xf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Xf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ta={h:0,s:0,l:0};Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Ou(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Qe.fromWorkingColorSpace($t.copy(this),e),Math.round(Ut($t.r*255,0,255))*65536+Math.round(Ut($t.g*255,0,255))*256+Math.round(Ut($t.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=vt){Qe.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ta);let n=Mo($i.h,Ta.h,t),s=Mo($i.s,Ta.s,t),r=Mo($i.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Pe;Pe.NAMES=am;xx=0,vn=class extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Fn(),this.name="",this.blending=Mr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=ch,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ah&&(n.blendSrc=this.blendSrc),this.blendDst!==ch&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},un=class extends vn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ti=vx();ks={toHalfFloat:_x,fromHalfFloat:yx},Nt=new I,Aa=new j,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gh&&(e.usage=this.usage),e}},ac=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cc=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}},We=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mx=0,Un=new Ne,Gl=new Et,lr=new I,En=new On,co=new On,Wt=new I,at=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?cc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(En.min,co.min),En.expandByPoint(Wt),Wt.addVectors(En.max,co.max),En.expandByPoint(Wt)):(En.expandByPoint(co.min),En.expandByPoint(co.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(lr.fromBufferAttribute(e,l),Wt.add(lr)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new I,c[A]=new I;let l=new I,h=new I,u=new I,d=new j,f=new j,g=new j,x=new I,m=new I;function p(A,b,y){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[b].add(x),a[y].add(x),c[A].add(m),c[b].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,b=M.length;A<b;++A){let y=M[A],P=y.start,D=y.count;for(let F=P,N=P+D;F<N;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new I,v=new I,C=new I,E=new I;function T(A){C.fromBufferAttribute(s,A),E.copy(C);let b=a[A];_.copy(b),_.sub(C.multiplyScalar(C.dot(b))).normalize(),v.crossVectors(E,b);let P=v.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,b=M.length;A<b;++A){let y=M[A],P=y.start,D=y.count;for(let F=P,N=P+D;F<N;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new Ne,Es=new Dr,Ra=new An,Yf=new I,Ca=new I,Ia=new I,Pa=new I,Wl=new I,La=new I,Kf=new I,Da=new I,He=class extends Et{constructor(e=new at,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Wl.fromBufferAttribute(u,e),o?La.addScaledVector(Wl,h):La.addScaledVector(Wl.sub(t),h))}t.add(La)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(Ra.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ra,Yf)===null||Es.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(qf.copy(r).invert(),Es.copy(e.ray).applyMatrix4(qf),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,C=_;v<C;v+=3){let E=a.getX(v),T=a.getX(v+1),A=a.getX(v+2);s=Na(this,p,e,n,l,h,u,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Na(this,o,e,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,C=_;v<C;v+=3){let E=v,T=v+1,A=v+2;s=Na(this,p,e,n,l,h,u,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,v=m+2;s=Na(this,o,e,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Ds=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(x,m,p,M,_,v,C,E,T,A,b){let y=v/T,P=C/A,D=v/2,F=C/2,N=E/2,H=T+1,k=A+1,ee=0,X=0,re=new I;for(let he=0;he<k;he++){let ye=he*P-F;for(let Le=0;Le<H;Le++){let Ke=Le*y-D;re[x]=Ke*M,re[m]=ye*_,re[p]=N,l.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=E>0?1:-1,h.push(re.x,re.y,re.z),u.push(Le/T),u.push(1-he/A),ee+=1}}for(let he=0;he<A;he++)for(let ye=0;ye<T;ye++){let Le=d+ye+H*he,Ke=d+ye+H*(he+1),Y=d+(ye+1)+H*(he+1),oe=d+(ye+1)+H*he;c.push(Le,Ke,oe),c.push(Ke,Y,oe),X+=6}a.addGroup(f,X,b),f+=X,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};wx={clone:Nr,merge:ln},Ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends vn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ex,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},lc=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new I,Zf=new j,Jf=new j,Lt=class extends lc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Zf,Jf),t.subVectors(Jf,Zf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,ur=1,Yh=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new Lt(hr,ur,e,t);r.layers=this.layers,this.add(r);let o=new Lt(hr,ur,e,t);o.layers=this.layers,this.add(o);let a=new Lt(hr,ur,e,t);a.layers=this.layers,this.add(a);let c=new Lt(hr,ur,e,t);c.layers=this.layers,this.add(c);let l=new Lt(hr,ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ic)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hc=class extends Xt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Tr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kh=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:It}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ns});r.uniforms.tEquirect.value=t;let o=new He(s,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=It),new Yh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xl=new I,Ax=new I,Rx=new Ye,Ei=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xl.subVectors(n,t).cross(Ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rx.getNormalMatrix(e),s=this.coplanarPoint(Xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new An,Ua=new I,Po=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+o,d+h,m+g,v+M).normalize(),n[3].setComponents(c-o,d-h,m-g,v-M).normalize(),n[4].setComponents(c-a,d-u,m-x,v-_).normalize(),t===Ai)n[5].setComponents(c+a,d+u,m+x,v+_).normalize();else if(t===ic)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};rs=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let _=0;_<l;_++){let v=_*u-r;g.push(v,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,v=M+l*(p+1),C=M+1+l*(p+1),E=M+1+l*p;f.push(_,v,E),f.push(v,C,E)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qx=`#define PI 3.141592653589793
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
} // validated`,ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ov="gl_FragColor = linearToOutputTexel( gl_FragColor );",av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cv=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xv=`#ifdef USE_GRADIENTMAP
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
}`,vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_v=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mv=`uniform bool receiveShadow;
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
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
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
#endif`,Rv=`struct PhysicalMaterial {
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
}`,Cv=`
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Ix,alphahash_pars_fragment:Px,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Ox,batching_pars_vertex:Bx,batching_vertex:kx,begin_vertex:zx,beginnormal_vertex:Hx,bsdfs:Vx,iridescence_fragment:Gx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Kx,color_fragment:Zx,color_pars_fragment:Jx,color_pars_vertex:$x,color_vertex:jx,common:Qx,cube_uv_reflection_fragment:ev,defaultnormal_vertex:tv,displacementmap_pars_vertex:nv,displacementmap_vertex:iv,emissivemap_fragment:sv,emissivemap_pars_fragment:rv,colorspace_fragment:ov,colorspace_pars_fragment:av,envmap_fragment:cv,envmap_common_pars_fragment:lv,envmap_pars_fragment:hv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:bv,envmap_vertex:dv,fog_vertex:fv,fog_pars_vertex:pv,fog_fragment:mv,fog_pars_fragment:gv,gradientmap_pars_fragment:xv,lightmap_pars_fragment:vv,lights_lambert_fragment:_v,lights_lambert_pars_fragment:yv,lights_pars_begin:Mv,lights_toon_fragment:Sv,lights_toon_pars_fragment:wv,lights_phong_fragment:Ev,lights_phong_pars_fragment:Tv,lights_physical_fragment:Av,lights_physical_pars_fragment:Rv,lights_fragment_begin:Cv,lights_fragment_maps:Iv,lights_fragment_end:Pv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Uv,map_fragment:Fv,map_pars_fragment:Ov,map_particle_fragment:Bv,map_particle_pars_fragment:kv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Vv,morphcolor_vertex:Gv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:qv,normal_fragment_begin:Yv,normal_fragment_maps:Kv,normal_pars_fragment:Zv,normal_pars_vertex:Jv,normal_vertex:$v,normalmap_pars_fragment:jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:o_,dithering_fragment:a_,dithering_pars_fragment:c_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:d_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:x_,skinnormal_vertex:v_,specularmap_fragment:__,specularmap_pars_fragment:y_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:S_,transmission_pars_fragment:w_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:I_,backgroundCube_vert:P_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:N_,depth_vert:U_,depth_frag:F_,distanceRGBA_vert:O_,distanceRGBA_frag:B_,equirect_vert:k_,equirect_frag:z_,linedashed_vert:H_,linedashed_frag:V_,meshbasic_vert:G_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:K_,meshnormal_vert:Z_,meshnormal_frag:J_,meshphong_vert:$_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:oy,sprite_vert:ay,sprite_frag:cy},ue={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ii={basic:{uniforms:ln([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:ln([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:ln([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:ln([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:ln([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:ln([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:ln([ue.points,ue.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:ln([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:ln([ue.common,ue.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:ln([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:ln([ue.sprite,ue.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:ln([ue.common,ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:ln([ue.lights,ue.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ii.physical={uniforms:ln([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};Fa={r:0,b:0,g:0},As=new Bn,ly=new Ne;Ur=class extends lc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_r=4,$f=[.125,.215,.35,.446,.526,.582],Ps=20,ql=new Ur,jf=new Pe,Yl=null,Kl=0,Zl=0,Jl=!1,Cs=(1+Math.sqrt(5))/2,dr=1/Cs,Qf=[new I(-Cs,dr,0),new I(Cs,dr,0),new I(-dr,0,Cs),new I(dr,0,Cs),new I(0,Cs,-dr),new I(0,Cs,dr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Yl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Kl,Zl),this._renderer.xr.enabled=Jl,e.scissorTest=!1,Oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:Cn,format:xn,colorSpace:Ft,depthBuffer:!1},s=ep(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=xy(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,ql)}_sceneToCubeUV(e,t,n,s){let a=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(jf),h.toneMapping=is,h.autoClear=!1;let f=new un({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new He(new Ds,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(jf),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Oa(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Tr||e.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Oa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ql)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qf[(s-r-1)%Qf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let p=[],M=0;for(let T=0;T<Ps;++T){let A=T/x,b=Math.exp(-A*A/2);p.push(b),T===0?M+=b:T<m&&(M+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-_r?s-_+_r:0),E=4*(this._cubeSize-v);Oa(t,C,E,3*v,2*v),c.setRenderTarget(t),c.render(u,ql)}};uc=class extends Xt{constructor(e,t,n,s,r,o,a,c,l,h=br){if(h!==br&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===br&&(n=Ls),n===void 0&&h===Cr&&(n=Rr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qt,this.minFilter=c!==void 0?c:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hm=new Xt,ip=new uc(1,1),um=new rc,dm=new qh,fm=new hc,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),cp=new Float32Array(4);Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h1(t.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);u1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};d1=37297,f1=0;up=new Ye;Ba=new I;b1=/^[ \t]*#include +<([\w\d./]+)>/gm;S1=new Map;E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;D1=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eu(e),t.set(e,n)),n}},eu=class{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}};z1=0;tu=class extends vn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends vn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;Y1={[lh]:hh,[uh]:ph,[dh]:mh,[Er]:fh,[hh]:lh,[ph]:uh,[mh]:dh,[fh]:Er};iu=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ot=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Xt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Q1,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends ss{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=new su,m=t.getContextAttributes(),p=null,M=null,_=[],v=[],C=new j,E=null,T=new Lt;T.viewport=new Ge;let A=new Lt;A.viewport=new Ge;let b=[T,A],y=new iu,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=_[Y];return oe===void 0&&(oe=new bo,_[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=_[Y];return oe===void 0&&(oe=new bo,_[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=_[Y];return oe===void 0&&(oe=new bo,_[Y]=oe),oe.getHandSpace()};function F(Y){let oe=v.indexOf(Y.inputSource);if(oe===-1)return;let Se=_[oe];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,l||o),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<_.length;Y++){let oe=v[Y];oe!==null&&(v[Y]=null,_[Y].disconnect(oe))}P=null,D=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ii(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,Se=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Cr:br,Se=m.stencil?Rr:Ls);let De={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ii(d.textureWidth,d.textureHeight,{format:xn,type:Ci,depthTexture:new uc(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Y){for(let oe=0;oe<Y.removed.length;oe++){let Se=Y.removed[oe],ce=v.indexOf(Se);ce>=0&&(v[ce]=null,_[ce].disconnect(Se))}for(let oe=0;oe<Y.added.length;oe++){let Se=Y.added[oe],ce=v.indexOf(Se);if(ce===-1){for(let ke=0;ke<_.length;ke++)if(ke>=v.length){v.push(Se),ce=ke;break}else if(v[ke]===null){v[ke]=Se,ce=ke;break}if(ce===-1)break}let De=_[ce];De&&De.connect(Se)}}let k=new I,ee=new I;function X(Y,oe,Se){k.setFromMatrixPosition(oe.matrixWorld),ee.setFromMatrixPosition(Se.matrixWorld);let ce=k.distanceTo(ee),De=oe.projectionMatrix.elements,ke=Se.projectionMatrix.elements,Oe=De[14]/(De[10]-1),it=De[14]/(De[10]+1),$=(De[9]+1)/De[5],se=(De[9]-1)/De[5],L=(De[8]-1)/De[0],Re=(ke[8]+1)/ke[0],te=Oe*L,_e=Oe*Re,le=ce/(-L+Re),Ue=le*-L;if(oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ue),Y.translateZ(le),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),De[10]===-1)Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let xe=Oe+le,R=it+le,S=te-Ue,z=_e+(ce-Ue),K=$*it/R*xe,Q=se*it/R*xe;Y.projectionMatrix.makePerspective(S,z,K,Q,xe,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function re(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,Se=Y.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),y.near=A.near=T.near=oe,y.far=A.far=T.far=Se,(P!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,D=y.far),T.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,y.layers.mask=T.layers.mask|A.layers.mask;let ce=Y.parent,De=y.cameras;re(y,ce);for(let ke=0;ke<De.length;ke++)re(De[ke],ce);De.length===2?X(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),he(Y,y,ce)};function he(Y,oe,Se){Se===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Lr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ye=null;function Le(Y,oe){if(h=oe.getViewerPose(l||o),g=oe,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ce=!1;Se.length!==y.cameras.length&&(y.cameras.length=0,ce=!0);for(let ke=0;ke<Se.length;ke++){let Oe=Se[ke],it=null;if(f!==null)it=f.getViewport(Oe);else{let se=u.getViewSubImage(d,Oe);it=se.viewport,ke===0&&(e.setRenderTargetTextures(M,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(M))}let $=b[ke];$===void 0&&($=new Lt,$.layers.enable(ke),$.viewport=new Ge,b[ke]=$),$.matrix.fromArray(Oe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Oe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(it.x,it.y,it.width,it.height),ke===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ce===!0&&y.cameras.push($)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){let ke=u.getDepthInformation(Se[0]);ke&&ke.isValid&&ke.texture&&x.init(e,ke,s.renderState)}}for(let Se=0;Se<_.length;Se++){let ce=v[Se],De=_[Se];ce!==null&&De!==void 0&&De.update(ce,oe,l||o)}ye&&ye(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ke=new lm;Ke.setAnimationLoop(Le),this.setAnimationLoop=function(Y){ye=Y},this.dispose=function(){}}},Rs=new Bn,tM=new Ne;dc=class{constructor(e={}){let{canvas:t=sx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=is,this.toneMappingExposure=1;let v=this,C=!1,E=0,T=0,A=null,b=-1,y=null,P=new Ge,D=new Ge,F=null,N=new Pe(0),H=0,k=t.width,ee=t.height,X=1,re=null,he=null,ye=new Ge(0,0,k,ee),Le=new Ge(0,0,k,ee),Ke=!1,Y=new Po,oe=!1,Se=!1,ce=new Ne,De=new Ne,ke=new I,Oe=new Ge,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function se(){return A===null?X:1}let L=n;function Re(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let O="webgl2";if(L=Re(O,w),L===null)throw Re(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,_e,le,Ue,xe,R,S,z,K,Q,Z,we,de,ve,je,ie,Me,Fe,Be,be,tt,Ze,yt,U;function fe(){te=new _y(L),te.init(),Ze=new $1(L,te),_e=new fy(L,te,e,Ze),le=new K1(L,te),_e.reverseDepthBuffer&&d&&le.buffers.depth.setReversed(!0),Ue=new by(L),xe=new U1,R=new J1(L,te,le,xe,_e,Ze,Ue),S=new my(v),z=new vy(v),K=new Cx(L),yt=new uy(L,K),Q=new yy(L,K,Ue,yt),Z=new wy(L,Q,K,Ue),Be=new Sy(L,_e,R),ie=new py(xe),we=new N1(v,S,z,te,_e,yt,ie),de=new nM(v,xe),ve=new O1,je=new G1(te),Fe=new hy(v,S,z,le,Z,f,c),Me=new q1(v,Z,_e),U=new iM(L,Ue,_e,le),be=new dy(L,te,Ue),tt=new My(L,te,Ue),Ue.programs=we.programs,v.capabilities=_e,v.extensions=te,v.properties=xe,v.renderLists=ve,v.shadowMap=Me,v.state=le,v.info=Ue}fe();let q=new ru(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(k,ee,!1))},this.getSize=function(w){return w.set(k,ee)},this.setSize=function(w,O,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,ee=O,t.width=Math.floor(w*X),t.height=Math.floor(O*X),V===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(k*X,ee*X).floor()},this.setDrawingBufferSize=function(w,O,V){k=w,ee=O,X=V,t.width=Math.floor(w*V),t.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,O,V,G){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,O,V,G),le.viewport(P.copy(ye).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Le)},this.setScissor=function(w,O,V,G){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,O,V,G),le.scissor(D.copy(Le).multiplyScalar(X).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(w){le.setScissorTest(Ke=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){he=w},this.getClearColor=function(w){return w.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(w=!0,O=!0,V=!0){let G=0;if(w){let B=!1;if(A!==null){let ae=A.texture.format;B=ae===Fu||ae===Uu||ae===Nu}if(B){let ae=A.texture.type,me=ae===Ci||ae===Ls||ae===Co||ae===Rr||ae===Pu||ae===Lu,Ee=Fe.getClearColor(),Te=Fe.getClearAlpha(),ze=Ee.r,qe=Ee.g,Ae=Ee.b;me?(g[0]=ze,g[1]=qe,g[2]=Ae,g[3]=Te,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=ze,x[1]=qe,x[2]=Ae,x[3]=Te,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}O&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ve.dispose(),je.dispose(),xe.dispose(),S.dispose(),z.dispose(),Z.dispose(),yt.dispose(),U.dispose(),we.dispose(),q.dispose(),q.removeEventListener("sessionstart",ff),q.removeEventListener("sessionend",pf),bs.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=Ue.autoReset,O=Me.enabled,V=Me.autoUpdate,G=Me.needsUpdate,B=Me.type;fe(),Ue.autoReset=w,Me.enabled=O,Me.autoUpdate=V,Me.needsUpdate=G,Me.type=B}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xe(w){let O=w.target;O.removeEventListener("dispose",Xe),Ct(O)}function Ct(w){Zt(w),xe.remove(w)}function Zt(w){let O=xe.get(w).programs;O!==void 0&&(O.forEach(function(V){we.releaseProgram(V)}),w.isShaderMaterial&&we.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,G,B,ae){O===null&&(O=it);let me=B.isMesh&&B.matrixWorld.determinant()<0,Ee=Q0(w,O,V,G,B);le.setMaterial(G,me);let Te=V.index,ze=1;if(G.wireframe===!0){if(Te=Q.getWireframeAttribute(V),Te===void 0)return;ze=2}let qe=V.drawRange,Ae=V.attributes.position,rt=qe.start*ze,Mt=(qe.start+qe.count)*ze;ae!==null&&(rt=Math.max(rt,ae.start*ze),Mt=Math.min(Mt,(ae.start+ae.count)*ze)),Te!==null?(rt=Math.max(rt,0),Mt=Math.min(Mt,Te.count)):Ae!=null&&(rt=Math.max(rt,0),Mt=Math.min(Mt,Ae.count));let St=Mt-rt;if(St<0||St===1/0)return;yt.setup(B,G,Ee,V,Te);let gn,lt=be;if(Te!==null&&(gn=K.get(Te),lt=tt,lt.setIndex(gn)),B.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*se()),lt.setMode(L.LINES)):lt.setMode(L.TRIANGLES);else if(B.isLine){let Ce=G.linewidth;Ce===void 0&&(Ce=1),le.setLineWidth(Ce*se()),B.isLineSegments?lt.setMode(L.LINES):B.isLineLoop?lt.setMode(L.LINE_LOOP):lt.setMode(L.LINE_STRIP)}else B.isPoints?lt.setMode(L.POINTS):B.isSprite&&lt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)lt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))lt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ce=B._multiDrawStarts,xi=B._multiDrawCounts,ht=B._multiDrawCount,Kn=Te?K.get(Te).bytesPerElement:1,js=xe.get(G).currentProgram.getUniforms();for(let Sn=0;Sn<ht;Sn++)js.setValue(L,"_gl_DrawID",Sn),lt.render(Ce[Sn]/Kn,xi[Sn])}else if(B.isInstancedMesh)lt.renderInstances(rt,St,B.count);else if(V.isInstancedBufferGeometry){let Ce=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xi=Math.min(V.instanceCount,Ce);lt.renderInstances(rt,St,xi)}else lt.render(rt,St)};function dt(w,O,V){w.transparent===!0&&w.side===_t&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,va(w,O,V),w.side=si,w.needsUpdate=!0,va(w,O,V),w.side=_t):va(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),p=je.get(V),p.init(O),_.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==V&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ae=B.material;if(ae)if(Array.isArray(ae))for(let me=0;me<ae.length;me++){let Ee=ae[me];dt(Ee,V,B),G.add(Ee)}else dt(ae,V,B),G.add(ae)}),_.pop(),p=null,G},this.compileAsync=function(w,O,V=null){let G=this.compile(w,O,V);return new Promise(B=>{function ae(){if(G.forEach(function(me){xe.get(me).currentProgram.isReady()&&G.delete(me)}),G.size===0){B(w);return}setTimeout(ae,10)}te.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Yn=null;function gi(w){Yn&&Yn(w)}function ff(){bs.stop()}function pf(){bs.start()}let bs=new lm;bs.setAnimationLoop(gi),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(w){Yn=w,q.setAnimationLoop(w),w===null?bs.stop():bs.start()},q.addEventListener("sessionstart",ff),q.addEventListener("sessionend",pf),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,A),p=je.get(w,_.length),p.init(O),_.push(p),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(De),Se=this.localClippingEnabled,oe=ie.init(this.clippingPlanes,Se),m=ve.get(w,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){let ae=v.xr.getDepthSensingMesh();ae!==null&&wl(ae,O,-1/0,v.sortObjects)}wl(w,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(re,he),$=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$&&Fe.addToRenderList(m,w),this.info.render.frame++,oe===!0&&ie.beginShadows();let V=p.state.shadowsArray;Me.render(V,w,O),oe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ae=O.cameras;if(B.length>0)for(let me=0,Ee=ae.length;me<Ee;me++){let Te=ae[me];gf(G,B,w,Te)}$&&Fe.render(w);for(let me=0,Ee=ae.length;me<Ee;me++){let Te=ae[me];mf(m,w,Te,Te.viewport)}}else B.length>0&&gf(G,B,w,O),$&&Fe.render(w),mf(m,w,O);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,O),yt.resetDefaultState(),b=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],oe===!0&&ie.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function wl(w,O,V,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){G&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(De);let me=Z.update(w),Ee=w.material;Ee.visible&&m.push(w,me,Ee,V,Oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let me=Z.update(w),Ee=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Oe.copy(me.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(De)),Array.isArray(Ee)){let Te=me.groups;for(let ze=0,qe=Te.length;ze<qe;ze++){let Ae=Te[ze],rt=Ee[Ae.materialIndex];rt&&rt.visible&&m.push(w,me,rt,V,Oe.z,Ae)}}else Ee.visible&&m.push(w,me,Ee,V,Oe.z,null)}}let ae=w.children;for(let me=0,Ee=ae.length;me<Ee;me++)wl(ae[me],O,V,G)}function mf(w,O,V,G){let B=w.opaque,ae=w.transmissive,me=w.transparent;p.setupLightsView(V),oe===!0&&ie.setGlobalState(v.clippingPlanes,V),G&&le.viewport(P.copy(G)),B.length>0&&xa(B,O,V),ae.length>0&&xa(ae,O,V),me.length>0&&xa(me,O,V),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function gf(w,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ii(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Cn:Ci,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ae=p.state.transmissionRenderTarget[G.id],me=G.viewport||P;ae.setSize(me.z,me.w);let Ee=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(N),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),$&&Fe.render(V);let Te=v.toneMapping;v.toneMapping=is;let ze=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),oe===!0&&ie.setGlobalState(v.clippingPlanes,G),xa(w,V,G),R.updateMultisampleRenderTarget(ae),R.updateRenderTargetMipmap(ae),te.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ae=0,rt=O.length;Ae<rt;Ae++){let Mt=O[Ae],St=Mt.object,gn=Mt.geometry,lt=Mt.material,Ce=Mt.group;if(lt.side===_t&&St.layers.test(G.layers)){let xi=lt.side;lt.side=jt,lt.needsUpdate=!0,xf(St,V,G,gn,lt,Ce),lt.side=xi,lt.needsUpdate=!0,qe=!0}}qe===!0&&(R.updateMultisampleRenderTarget(ae),R.updateRenderTargetMipmap(ae))}v.setRenderTarget(Ee),v.setClearColor(N,H),ze!==void 0&&(G.viewport=ze),v.toneMapping=Te}function xa(w,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ae=w.length;B<ae;B++){let me=w[B],Ee=me.object,Te=me.geometry,ze=G===null?me.material:G,qe=me.group;Ee.layers.test(V.layers)&&xf(Ee,O,V,Te,ze,qe)}}function xf(w,O,V,G,B,ae){w.onBeforeRender(v,O,V,G,B,ae),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,O,V,G,w,ae),B.transparent===!0&&B.side===_t&&B.forceSinglePass===!1?(B.side=jt,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,ae),B.side=si,B.needsUpdate=!0,v.renderBufferDirect(V,O,G,B,w,ae),B.side=_t):v.renderBufferDirect(V,O,G,B,w,ae),w.onAfterRender(v,O,V,G,B,ae)}function va(w,O,V){O.isScene!==!0&&(O=it);let G=xe.get(w),B=p.state.lights,ae=p.state.shadowsArray,me=B.state.version,Ee=we.getParameters(w,B.state,ae,O,V),Te=we.getProgramCacheKey(Ee),ze=G.programs;G.environment=w.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",Xe),ze=new Map,G.programs=ze);let qe=ze.get(Te);if(qe!==void 0){if(G.currentProgram===qe&&G.lightsStateVersion===me)return _f(w,Ee),qe}else Ee.uniforms=we.getUniforms(w),w.onBeforeCompile(Ee,v),qe=we.acquireProgram(Ee,Te),ze.set(Te,qe),G.uniforms=Ee.uniforms;let Ae=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=ie.uniform),_f(w,Ee),G.needsLights=tg(w),G.lightsStateVersion=me,G.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMap.value=B.state.directionalShadowMap,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotShadowMap.value=B.state.spotShadowMap,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMap.value=B.state.pointShadowMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=qe,G.uniformsList=null,qe}function vf(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=wr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function _f(w,O){let V=xe.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Q0(w,O,V,G,B){O.isScene!==!0&&(O=it),R.resetTextureUnits();let ae=O.fog,me=G.isMeshStandardMaterial?O.environment:null,Ee=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ft,Te=(G.isMeshStandardMaterial?z:S).get(G.envMap||me),ze=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!V.morphAttributes.position,rt=!!V.morphAttributes.normal,Mt=!!V.morphAttributes.color,St=is;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(St=v.toneMapping);let gn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,lt=gn!==void 0?gn.length:0,Ce=xe.get(G),xi=p.state.lights;if(oe===!0&&(Se===!0||w!==y)){let Nn=w===y&&G.id===b;ie.setState(G,w,Nn)}let ht=!1;G.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==xi.state.version||Ce.outputColorSpace!==Ee||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==Te||G.fog===!0&&Ce.fog!==ae||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==qe||Ce.morphTargets!==Ae||Ce.morphNormals!==rt||Ce.morphColors!==Mt||Ce.toneMapping!==St||Ce.morphTargetsCount!==lt)&&(ht=!0):(ht=!0,Ce.__version=G.version);let Kn=Ce.currentProgram;ht===!0&&(Kn=va(G,O,B));let js=!1,Sn=!1,io=!1,wt=Kn.getUniforms(),ni=Ce.uniforms;if(le.useProgram(Kn.program)&&(js=!0,Sn=!0,io=!0),G.id!==b&&(b=G.id,Sn=!0),js||y!==w){le.buffers.depth.getReversed()?(ce.copy(w.projectionMatrix),ox(ce),ax(ce),wt.setValue(L,"projectionMatrix",ce)):wt.setValue(L,"projectionMatrix",w.projectionMatrix),wt.setValue(L,"viewMatrix",w.matrixWorldInverse);let Xi=wt.map.cameraPosition;Xi!==void 0&&Xi.setValue(L,ke.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&wt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&wt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Sn=!0,io=!0)}if(B.isSkinnedMesh){wt.setOptional(L,B,"bindMatrix"),wt.setOptional(L,B,"bindMatrixInverse");let Nn=B.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),wt.setValue(L,"boneTexture",Nn.boneTexture,R))}B.isBatchedMesh&&(wt.setOptional(L,B,"batchingTexture"),wt.setValue(L,"batchingTexture",B._matricesTexture,R),wt.setOptional(L,B,"batchingIdTexture"),wt.setValue(L,"batchingIdTexture",B._indirectTexture,R),wt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&wt.setValue(L,"batchingColorTexture",B._colorsTexture,R));let so=V.morphAttributes;if((so.position!==void 0||so.normal!==void 0||so.color!==void 0)&&Be.update(B,V,Kn),(Sn||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,wt.setValue(L,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ni.envMap.value=Te,ni.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(ni.envMapIntensity.value=O.environmentIntensity),Sn&&(wt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&eg(ni,io),ae&&G.fog===!0&&de.refreshFogUniforms(ni,ae),de.refreshMaterialUniforms(ni,G,X,ee,p.state.transmissionRenderTarget[w.id]),wr.upload(L,vf(Ce),ni,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(wr.upload(L,vf(Ce),ni,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&wt.setValue(L,"center",B.center),wt.setValue(L,"modelViewMatrix",B.modelViewMatrix),wt.setValue(L,"normalMatrix",B.normalMatrix),wt.setValue(L,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Nn=G.uniformsGroups;for(let Xi=0,qi=Nn.length;Xi<qi;Xi++){let yf=Nn[Xi];U.update(yf,Kn),U.bind(yf,Kn)}}return Kn}function eg(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function tg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,O,V){xe.get(w.texture).__webglTexture=O,xe.get(w.depthTexture).__webglTexture=V;let G=xe.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let V=xe.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,V=0){A=w,E=O,T=V;let G=!0,B=null,ae=!1,me=!1;if(w){let Te=xe.get(w);if(Te.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Te.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Te.__hasExternalTextures)R.rebindTextures(w,xe.get(w.texture).__webglTexture,xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ae=w.depthTexture;if(Te.__boundDepthTexture!==Ae){if(Ae!==null&&xe.has(Ae)&&(w.width!==Ae.image.width||w.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(me=!0);let qe=xe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[O])?B=qe[O][V]:B=qe[O],ae=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?B=xe.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?B=qe[V]:B=qe,P.copy(w.viewport),D.copy(w.scissor),F=w.scissorTest}else P.copy(ye).multiplyScalar(X).floor(),D.copy(Le).multiplyScalar(X).floor(),F=Ke;if(le.bindFramebuffer(L.FRAMEBUFFER,B)&&G&&le.drawBuffers(w,B),le.viewport(P),le.scissor(D),le.setScissorTest(F),ae){let Te=xe.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te.__webglTexture,V)}else if(me){let Te=xe.get(w.texture),ze=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.__webglTexture,V||0,ze)}b=-1},this.readRenderTargetPixels=function(w,O,V,G,B,ae,me){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Ee){le.bindFramebuffer(L.FRAMEBUFFER,Ee);try{let Te=w.texture,ze=Te.format,qe=Te.type;if(!_e.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B&&L.readPixels(O,V,G,B,Ze.convert(ze),Ze.convert(qe),ae)}finally{let Te=A!==null?xe.get(A).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,G,B,ae,me){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Ee){let Te=w.texture,ze=Te.format,qe=Te.type;if(!_e.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-G&&V>=0&&V<=w.height-B){le.bindFramebuffer(L.FRAMEBUFFER,Ee);let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,ae.byteLength,L.STREAM_READ),L.readPixels(O,V,G,B,Ze.convert(ze),Ze.convert(qe),0);let rt=A!==null?xe.get(A).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,rt);let Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rx(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ae),L.deleteBuffer(Ae),L.deleteSync(Mt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,V=0){w.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(w.image.width*G),ae=Math.floor(w.image.height*G),me=O!==null?O.x:0,Ee=O!==null?O.y:0;R.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,me,Ee,B,ae),le.unbindTexture()},this.copyTextureToTexture=function(w,O,V=null,G=null,B=0){w.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],O=arguments[2],B=arguments[3]||0,V=null);let ae,me,Ee,Te,ze,qe,Ae,rt,Mt,St=w.isCompressedTexture?w.mipmaps[B]:w.image;V!==null?(ae=V.max.x-V.min.x,me=V.max.y-V.min.y,Ee=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,ze=V.min.y,qe=V.isBox3?V.min.z:0):(ae=St.width,me=St.height,Ee=St.depth||1,Te=0,ze=0,qe=0),G!==null?(Ae=G.x,rt=G.y,Mt=G.z):(Ae=0,rt=0,Mt=0);let gn=Ze.convert(O.format),lt=Ze.convert(O.type),Ce;O.isData3DTexture?(R.setTexture3D(O,0),Ce=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Ce=L.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let xi=L.getParameter(L.UNPACK_ROW_LENGTH),ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Kn=L.getParameter(L.UNPACK_SKIP_PIXELS),js=L.getParameter(L.UNPACK_SKIP_ROWS),Sn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Te),L.pixelStorei(L.UNPACK_SKIP_ROWS,ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qe);let io=w.isDataArrayTexture||w.isData3DTexture,wt=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ni=xe.get(w),so=xe.get(O),Nn=xe.get(ni.__renderTarget),Xi=xe.get(so.__renderTarget);le.bindFramebuffer(L.READ_FRAMEBUFFER,Nn.__webglFramebuffer),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qi=0;qi<Ee;qi++)io&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(w).__webglTexture,B,qe+qi),w.isDepthTexture?(wt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(O).__webglTexture,B,Mt+qi),L.blitFramebuffer(Te,ze,ae,me,Ae,rt,ae,me,L.DEPTH_BUFFER_BIT,L.NEAREST)):wt?L.copyTexSubImage3D(Ce,B,Ae,rt,Mt+qi,Te,ze,ae,me):L.copyTexSubImage2D(Ce,B,Ae,rt,Mt+qi,Te,ze,ae,me);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else wt?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ce,B,Ae,rt,Mt,ae,me,Ee,gn,lt,St.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,B,Ae,rt,Mt,ae,me,Ee,gn,St.data):L.texSubImage3D(Ce,B,Ae,rt,Mt,ae,me,Ee,gn,lt,St):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Ae,rt,ae,me,gn,lt,St.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Ae,rt,St.width,St.height,gn,St.data):L.texSubImage2D(L.TEXTURE_2D,B,Ae,rt,ae,me,gn,lt,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,xi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Kn),L.pixelStorei(L.UNPACK_SKIP_ROWS,js),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sn),B===0&&O.generateMipmaps&&L.generateMipmap(Ce),le.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V=null,G=null,B=0){return w.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,V,G,B)},this.initRenderTarget=function(w){xe.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,le.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}},fc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lo=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new I,Ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},os=class extends vn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lo=new I,pr=new I,mr=new I,gr=new j,ho=new j,pm=new Ne,ka=new I,uo=new I,za=new I,Mp=new j,jl=new j,bp=new j,Us=class extends Et{constructor(e=new os){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Or(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Ns(n,3,0,!1)),fr.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=fr,this.material=e,this.center=new j(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ha(ka.set(-.5,-.5,0),mr,o,pr,s,r),Ha(uo.set(.5,-.5,0),mr,o,pr,s,r),Ha(za.set(.5,.5,0),mr,o,pr,s,r),Mp.set(0,0),jl.set(1,0),bp.set(1,1);let a=e.ray.intersectTriangle(ka,uo,za,!1,lo);if(a===null&&(Ha(uo.set(-.5,.5,0),mr,o,pr,s,r),jl.set(0,1),a=e.ray.intersectTriangle(ka,za,uo,!1,lo),a===null))return;let c=e.ray.origin.distanceTo(lo);c<e.near||c>e.far||t.push({distance:c,point:lo.clone(),uv:es.getInterpolation(lo,ka,uo,za,Mp,jl,bp,new j),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Sp=new I,wp=new Ge,Ep=new Ge,sM=new I,Tp=new Ne,Va=new I,Ql=new An,Ap=new Ne,eh=new Dr,Br=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wf,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingSphere.expandByPoint(Va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(s),e.ray.intersectsSphere(Ql)!==!1&&(Ap.copy(s).invert(),eh.copy(e.ray).applyMatrix4(Ap),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ge,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ig?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wp.fromBufferAttribute(s.attributes.skinIndex,e),Ep.fromBufferAttribute(s.attributes.skinWeight,e),Sp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ep.getComponent(r);if(o!==0){let a=wp.getComponent(r);Tp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(sM.copy(Sp).applyMatrix4(Tp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Do=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fs=class extends Xt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Qt,h=Qt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rp=new Ne,rM=new Ne,pc=class i{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:rM;Rp.multiplyMatrices(a,t[r]),Rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fs(t,e,e,xn,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Do),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Os=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Ne,Cp=new Ne,Ga=[],Ip=new On,oM=new Ne,fo=new He,po=new An,mc=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,oM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Ip.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),po.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),e.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Cp.multiplyMatrices(n,xr),fo.matrixWorld=Cp,fo.raycast(e,Ga);for(let o=0,a=Ga.length;o<a;o++){let c=Ga[o];c.instanceId=r,c.object=this,t.push(c)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,Du,hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},No=class extends vn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gc=new I,xc=new I,Pp=new Ne,mo=new Dr,Wa=new An,th=new I,Lp=new I,kr=class extends Et{constructor(e=new at,t=new No){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(xc);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;Pp.copy(s).invert(),mo.copy(e.ray).applyMatrix4(Pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=h.getX(x),M=h.getX(x+1),_=Xa(this,e,mo,c,p,M);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Xa(this,e,mo,c,x,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Xa(this,e,mo,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Xa(this,e,mo,c,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Dp=new I,Np=new I,vc=class extends kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dp.fromBufferAttribute(t,s),Np.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dp.distanceTo(Np);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_c=class extends kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Uo=class extends vn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Up=new Ne,ou=new Dr,qa=new An,Ya=new I,zr=class extends Et{constructor(e=new at,t=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Up.copy(s).invert(),ou.copy(e.ray).applyMatrix4(Up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);Ya.fromBufferAttribute(u,m),Fp(Ya,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ya.fromBufferAttribute(u,g),Fp(Ya,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};oi=class extends Xt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new j:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],o=[],a=new I,c=new Ne;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fo=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new j){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},au=class extends Fo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ka=new I,nh=new ku,ih=new ku,sh=new ku,cu=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ka.subVectors(s[0],s[1]).add(s[0]),l=Ka);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),ih.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),sh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ih.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),sh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(nh.calc(c),ih.calc(c),sh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};yc=class extends kn{constructor(e=new j,t=new j,n=new j,s=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lu=class extends kn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y),wo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends kn{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends kn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends kn{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends kn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y),So(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new j){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Op(a,c.x,l.x,h.x,u.x),Op(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this}},du=Object.freeze({__proto__:null,ArcCurve:au,CatmullRomCurve3:cu,CubicBezierCurve:yc,CubicBezierCurve3:lu,EllipseCurve:Fo,LineCurve:Mc,LineCurve3:hu,QuadraticBezierCurve:bc,QuadraticBezierCurve3:uu,SplineCurve:Sc}),fu=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new du[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new du[s.type]().fromJSON(s))}return this}},wc=class extends fu{constructor(e){super(),this.type="Path",this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mc(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bc(this.currentPoint.clone(),new j(e,t),new j(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new yc(this.currentPoint.clone(),new j(e,t),new j(n,s),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Fo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ec=class i extends at{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new I,d=new j,f=new I,g=new I,x=new I,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=t;M++){let _=n+M*h*s,v=Math.sin(_),C=Math.cos(_);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*C,o.push(u.x,u.y,u.z),d.x=M/t,d.y=E/(e.length-1),a.push(d.x,d.y);let T=c[3*E+0]*v,A=c[3*E+1],b=c[3*E+0]*C;l.push(T,A,b)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let v=_+M*e.length,C=v,E=v+e.length,T=v+e.length+1,A=v+1;r.push(C,E,A),r.push(T,A,E)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Tc=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,h=new j;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},as=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function M(){let v=new I,C=new I,E=0,T=(t-e)/n;for(let A=0;A<=r;A++){let b=[],y=A/r,P=y*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,N=F*c+a,H=Math.sin(N),k=Math.cos(N);C.x=P*H,C.y=-y*n+m,C.z=P*k,u.push(C.x,C.y,C.z),v.set(H,T,k).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-y),b.push(g++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let y=x[b][A],P=x[b+1][A],D=x[b+1][A+1],F=x[b][A+1];(e>0||b!==0)&&(h.push(y,P,F),E+=3),(t>0||b!==r-1)&&(h.push(P,D,F),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){let C=g,E=new j,T=new I,A=0,b=v===!0?e:t,y=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let N=D/s*c+a,H=Math.cos(N),k=Math.sin(N);T.x=b*k,T.y=m*y,T.z=b*H,u.push(T.x,T.y,T.z),d.push(0,y,0),E.x=H*.5+.5,E.y=k*.5*y+.5,f.push(E.x,E.y),g++}for(let D=0;D<s;D++){let F=C+D,N=P+D;v===!0?h.push(N,N+1,F):h.push(N+1,N,F),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class i extends as{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pu=class i extends at{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new I,v=new I,C=new I;for(let E=0;E<t.length;E+=3)f(t[E+0],_),f(t[E+1],v),f(t[E+2],C),c(_,v,C,M)}function c(M,_,v,C){let E=C+1,T=[];for(let A=0;A<=E;A++){T[A]=[];let b=M.clone().lerp(v,A/E),y=_.clone().lerp(v,A/E),P=E-A;for(let D=0;D<=P;D++)D===0&&A===E?T[A][D]=b:T[A][D]=b.clone().lerp(y,D/P)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){let y=Math.floor(b/2);b%2===0?(d(T[A][y+1]),d(T[A+1][y]),d(T[A][y])):(d(T[A][y+1]),d(T[A+1][y+1]),d(T[A+1][y]))}}function l(M){let _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let M=new I;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let v=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(v,1-C)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let _=o[M+0],v=o[M+2],C=o[M+4],E=Math.max(_,v,C),T=Math.min(_,v,C);E>.9&&T<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){let v=M*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let M=new I,_=new I,v=new I,C=new I,E=new j,T=new j,A=new j;for(let b=0,y=0;b<r.length;b+=9,y+=6){M.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),C.copy(M).add(_).add(v).divideScalar(3);let P=m(C);x(E,y+0,M,P),x(T,y+2,_,P),x(A,y+4,v,P)}}function x(M,_,v,C){C<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Oo=class extends wc{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new wc().fromJSON(s))}return this}},pM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=mm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=_M(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Bo(r,o,t,a,c,f,0),o}};Eo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kp(e),zp(n,e);let o=e.length;t.forEach(kp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zp(n,t[c]);let a=pM.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Ac=class i extends at{constructor(e=new Oo([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:PM,_,v=!1,C,E,T,A;p&&(_=p.getSpacedPoints(h),v=!0,d=!1,C=p.computeFrenetFrames(h,!1),E=new I,T=new I,A=new I),d||(m=0,f=0,g=0,x=0);let b=a.extractPoints(l),y=b.shape,P=b.holes;if(!Eo.isClockWise(y)){y=y.reverse();for(let $=0,se=P.length;$<se;$++){let L=P[$];Eo.isClockWise(L)&&(P[$]=L.reverse())}}let F=Eo.triangulateShape(y,P),N=y;for(let $=0,se=P.length;$<se;$++){let L=P[$];y=y.concat(L)}function H($,se,L){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(se,L)}let k=y.length,ee=F.length;function X($,se,L){let Re,te,_e,le=$.x-se.x,Ue=$.y-se.y,xe=L.x-$.x,R=L.y-$.y,S=le*le+Ue*Ue,z=le*R-Ue*xe;if(Math.abs(z)>Number.EPSILON){let K=Math.sqrt(S),Q=Math.sqrt(xe*xe+R*R),Z=se.x-Ue/K,we=se.y+le/K,de=L.x-R/Q,ve=L.y+xe/Q,je=((de-Z)*R-(ve-we)*xe)/(le*R-Ue*xe);Re=Z+le*je-$.x,te=we+Ue*je-$.y;let ie=Re*Re+te*te;if(ie<=2)return new j(Re,te);_e=Math.sqrt(ie/2)}else{let K=!1;le>Number.EPSILON?xe>Number.EPSILON&&(K=!0):le<-Number.EPSILON?xe<-Number.EPSILON&&(K=!0):Math.sign(Ue)===Math.sign(R)&&(K=!0),K?(Re=-Ue,te=le,_e=Math.sqrt(S)):(Re=le,te=Ue,_e=Math.sqrt(S/2))}return new j(Re/_e,te/_e)}let re=[];for(let $=0,se=N.length,L=se-1,Re=$+1;$<se;$++,L++,Re++)L===se&&(L=0),Re===se&&(Re=0),re[$]=X(N[$],N[L],N[Re]);let he=[],ye,Le=re.concat();for(let $=0,se=P.length;$<se;$++){let L=P[$];ye=[];for(let Re=0,te=L.length,_e=te-1,le=Re+1;Re<te;Re++,_e++,le++)_e===te&&(_e=0),le===te&&(le=0),ye[Re]=X(L[Re],L[_e],L[le]);he.push(ye),Le=Le.concat(ye)}for(let $=0;$<m;$++){let se=$/m,L=f*Math.cos(se*Math.PI/2),Re=g*Math.sin(se*Math.PI/2)+x;for(let te=0,_e=N.length;te<_e;te++){let le=H(N[te],re[te],Re);ce(le.x,le.y,-L)}for(let te=0,_e=P.length;te<_e;te++){let le=P[te];ye=he[te];for(let Ue=0,xe=le.length;Ue<xe;Ue++){let R=H(le[Ue],ye[Ue],Re);ce(R.x,R.y,-L)}}}let Ke=g+x;for(let $=0;$<k;$++){let se=d?H(y[$],Le[$],Ke):y[$];v?(T.copy(C.normals[0]).multiplyScalar(se.x),E.copy(C.binormals[0]).multiplyScalar(se.y),A.copy(_[0]).add(T).add(E),ce(A.x,A.y,A.z)):ce(se.x,se.y,0)}for(let $=1;$<=h;$++)for(let se=0;se<k;se++){let L=d?H(y[se],Le[se],Ke):y[se];v?(T.copy(C.normals[$]).multiplyScalar(L.x),E.copy(C.binormals[$]).multiplyScalar(L.y),A.copy(_[$]).add(T).add(E),ce(A.x,A.y,A.z)):ce(L.x,L.y,u/h*$)}for(let $=m-1;$>=0;$--){let se=$/m,L=f*Math.cos(se*Math.PI/2),Re=g*Math.sin(se*Math.PI/2)+x;for(let te=0,_e=N.length;te<_e;te++){let le=H(N[te],re[te],Re);ce(le.x,le.y,u+L)}for(let te=0,_e=P.length;te<_e;te++){let le=P[te];ye=he[te];for(let Ue=0,xe=le.length;Ue<xe;Ue++){let R=H(le[Ue],ye[Ue],Re);v?ce(R.x,R.y+_[h-1].y,_[h-1].x+L):ce(R.x,R.y,u+L)}}}Y(),oe();function Y(){let $=s.length/3;if(d){let se=0,L=k*se;for(let Re=0;Re<ee;Re++){let te=F[Re];De(te[2]+L,te[1]+L,te[0]+L)}se=h+m*2,L=k*se;for(let Re=0;Re<ee;Re++){let te=F[Re];De(te[0]+L,te[1]+L,te[2]+L)}}else{for(let se=0;se<ee;se++){let L=F[se];De(L[2],L[1],L[0])}for(let se=0;se<ee;se++){let L=F[se];De(L[0]+k*h,L[1]+k*h,L[2]+k*h)}}n.addGroup($,s.length/3-$,0)}function oe(){let $=s.length/3,se=0;Se(N,se),se+=N.length;for(let L=0,Re=P.length;L<Re;L++){let te=P[L];Se(te,se),se+=te.length}n.addGroup($,s.length/3-$,1)}function Se($,se){let L=$.length;for(;--L>=0;){let Re=L,te=L-1;te<0&&(te=$.length-1);for(let _e=0,le=h+m*2;_e<le;_e++){let Ue=k*_e,xe=k*(_e+1),R=se+Re+Ue,S=se+te+Ue,z=se+te+xe,K=se+Re+xe;ke(R,S,z,K)}}}function ce($,se,L){c.push($),c.push(se),c.push(L)}function De($,se,L){Oe($),Oe(se),Oe(L);let Re=s.length/3,te=M.generateTopUV(n,s,Re-3,Re-2,Re-1);it(te[0]),it(te[1]),it(te[2])}function ke($,se,L,Re){Oe($),Oe(se),Oe(Re),Oe(se),Oe(L),Oe(Re);let te=s.length/3,_e=M.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);it(_e[0]),it(_e[1]),it(_e[3]),it(_e[1]),it(_e[2]),it(_e[3])}function Oe($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function it($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return LM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new du[s.type]().fromJSON(s)),new i(n,e.options)}},PM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new j(r,o),new j(a,c),new j(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new j(o,1-c),new j(l,1-u),new j(d,1-g),new j(x,1-p)]:[new j(a,1-c),new j(h,1-u),new j(f,1-g),new j(m,1-p)]}};Rc=class i extends pu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vr=class i extends at{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new I,g=new j;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,_=M,v=M+n+1,C=M+n+2,E=M+1;a.push(_,v,E),a.push(v,C,E)}}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Pi=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let E=C/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let _=h[p][M+1],v=h[p][M],C=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(_,v,E),(p!==n-1||c<Math.PI)&&f.push(v,C,E)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ho=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},pt=class extends vn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sm,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends pt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xu=class extends cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ef,endingEnd:Ef}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tf:r=e,a=2*t-n;break;case Af:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tf:o=e,c=2*n-t;break;case Af:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+M*o[l+C]+_*o[c+C]+v*o[u+C];return r}},vu=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},_u=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&DM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Pr;ls=class extends zn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ir;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;Cc=class extends zn{};Cc.prototype.ValueTypeName="color";Li=class extends zn{};Li.prototype.ValueTypeName="number";yu=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},Di=class extends zn{InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;hs=class extends zn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ir;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;Ni=class extends zn{};Ni.prototype.ValueTypeName="vector";Ic=class{constructor(e="",t=-1,n=[],s=Pg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(FM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=NM(c);c=Hp(c,1,h),l=Hp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Li(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];vm(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Li(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Ni,f+".position",d,"pos",s),n(Di,f+".quaternion",d,"rot",s),n(Ni,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Mu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},OM=new Mu,ai=class{constructor(e){this.manager=e!==void 0?e:OM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";Si={},bu=class extends Error{constructor(e,t){super(e),this.response=t}},Gr=class extends ai{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ts.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,T=h.length;E<T;E++){let A=h[E];A.onProgress&&A.onProgress(C)}p.enqueue(v),M()}},_=>{p.error(_)})}}});return new Response(m)}else throw new bu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ts.add(e,l);let h=Si[e];delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),l;delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Su=class extends ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Io("img");function c(){h(),ts.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Pc=class extends ai{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new Fs,a=new Gr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Tn,o.wrapT=l.wrapT!==void 0?l.wrapT:Tn,o.magFilter=l.magFilter!==void 0?l.magFilter:It,o.minFilter=l.minFilter!==void 0?l.minFilter:It,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Qn),l.mipmapCount===1&&(o.minFilter=It),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},ci=class extends ai{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,o=new Su(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Wr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lc=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rh=new Ne,Vp=new I,Gp=new I,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Po,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vp),Gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gp),t.updateMatrixWorld(),rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=class extends Vo{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Lr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Dc=class extends Wr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wp=new Ne,go=new I,oh=new I,Eu=class extends Vo{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),go.setFromMatrixPosition(e.matrixWorld),n.position.copy(go),oh.copy(n.position),oh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(oh),n.updateMatrixWorld(),s.makeTranslation(-go.x,-go.y,-go.z),Wp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wp)}},Nc=class extends Wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tu=class extends Vo{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},li=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},us=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Uc=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ts.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ts.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(e,c),r.manager.itemStart(e)}},zu="\\[\\]\\.:\\/",BM=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",kM="[^"+zu.replace("\\.","")+"]",zM=/((?:WC+[\/:])*)/.source.replace("WC",Hu),HM=/(WCOD+)?/.source.replace("WCOD",kM),VM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),GM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),WM=new RegExp("^"+zM+HM+VM+GM+"$"),XM=["material","materials","bones","map"],Au=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(BM,"")}static parseTrackName(e){let t=WM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);XM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Au;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];nS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function _m(i,e,t){Yr.base=i,Yr.n=t,In.set(e.subarray(0,t*4))}function Fi(i,e=qM){let t=(i-Yr.base)/dn.STEP,n=Yr.n;if(!n)return e.H=9,e.W=13,e.C=.45,e.F=0,e;t=Math.min(n-1.001,Math.max(0,t));let s=t|0,r=s*4,o=t-s;return e.H=In[r]+(In[r+4]-In[r])*o,e.W=In[r+1]+(In[r+5]-In[r+1])*o,e.C=In[r+2]+(In[r+6]-In[r+2])*o,e.F=In[r+3]+(In[r+7]-In[r+3])*o,e}function YM(i,e){let t=i*i*(1.6-.6*i),n=i*i*i*(.4+.6*i);return t+(n-t)*e}function Ot(i,e=dn){let t=Math.min(1,Math.max(0,1-i/e.W));return e.H*YM(t,e.C)}function zs(i,e=dn){let t=.02*e.W,n=Math.max(0,i-t),s=Math.min(e.W,Math.max(i+t,.04*e.W));return(Ot(n,e)-Ot(s,e))/(s-n)}function Pn(i,e=dn){if(i<=0)return e.W-i;if(i>=At)return 0;let t=0,n=200;for(;n-t>1;){let r=t+n>>1;ui[r][0]<i?t=r:n=r}let s=ui[t][1]+(ui[n][1]-ui[t][1])*(i-ui[t][0])/(ui[n][0]-ui[t][0]);return e.W*(1-s)}function ZM(i,e){let t=(i-.5)*Math.PI*2+ym,n=(.5-e)*Math.PI;return new I(Math.cos(n)*Math.sin(t),Math.sin(n),-Math.cos(n)*Math.cos(t))}function Wu(){let i={uSky:{value:null},uSun:{value:Xo},uRot:{value:ym},HOR:{value:new I(.55,.64,.74)},uZen:{value:new I(.2,.4,.8)},uGrade:{value:new j(0,1)},uLight:{value:new I(1,1,1)}},e=new Dt({uniforms:i,side:jt,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww;}",fragmentShader:"varying vec3 vD;"+Mm+`
void main(){ vec3 d=normalize(vD); vec2 uv=skyUV(d);
  vec3 l=grade(delin(textureLod(uSky,uv,0.0).rgb),d);
  float s=max(dot(d,uSun),0.0); l+=vec3(1.0,0.9,0.75)*(pow(s,1500.0)*10.0+pow(s,80.0)*0.3)*min(uLight.g*uLight.g,1.2);
  l+=HOR*uGrade.x*0.5*pow(s,6.0);
  l=mix(l,HOR,smoothstep(0.05,0.0,d.y));
  gl_FragColor=vec4(l,1.);`+bm+"}"}),t=new He(new Pi(100,48,24),e);return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,U:i}}function Sm(i,e){let t=Object.assign({},i.U,{uT:{value:0},uD:{value:0},uN:{value:e.wnorm},uF:{value:e.foam},uQ:{value:1},uBreak:{value:-14},uS:{value:new Ge},uSF:{value:new j(0,-1)},uP:{value:Array.from({length:36},()=>new Ge(9,13,.45,0))},uPo:{value:60},uLip:{value:new Ge(16,0,0,30)},uTint:{value:new I(1,1,1)},uChase:{value:0},uDeep:{value:new I(.004,.05,.09)},uMid:{value:new I(0,.105,.14)},uGlow:{value:new I(.1,.55,.46)},uWx:{value:new j(1,0)}}),n=`uniform float uT,uD,uBreak; uniform vec2 uWx; attribute vec2 aG; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vLip; varying vec4 vP;
`,s=n+Vu+`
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
`+Mm+Vu+`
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
  gl_FragColor=vec4(col,1.);`+bm+"}",o=new Dt({uniforms:t,vertexShader:s,fragmentShader:r}),a=(_,v)=>{let C=new at;return C.setAttribute("aG",new We(_,2)),C.setAttribute("position",new ut(new Float32Array(_.length/2*3),3)),C.setIndex(v),C},c=(_,v)=>{let C=[];for(let E=0;E<v;E++)for(let T=0;T<_;T++){let A=E*(_+1)+T;C.push(A,A+1,A+_+1,A+1,A+_+2,A+_+1)}return C};function l(_,v){let C=[];for(let E=0;E<=v;E++){let T=(E/v-.35)/.65,A=T<0?-(Math.pow(-T/.538,2.5)*1200-T*60):Math.pow(T,3)*2500+T*70;for(let b=0;b<=_;b++){let y=b/_,P;y<.2?P=-Math.pow(1-y/.2,3.5)*1800:y<.7?P=(y-.2)/.5*24:P=24+Math.pow((y-.7)/.3,3.5)*2500,C.push(P,A)}}return a(C,c(_,v))}let h=new He(l(140,190),o);h.frustumCulled=!1;let u=n+Vu+`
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
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,d=new Dt({uniforms:t,vertexShader:u,fragmentShader:r,side:_t}),f=[],g=24,x=90;for(let _=0;_<=x;_++)for(let v=0;v<=g;v++)f.push(v/g,_/x);let m=new He(a(f,c(g,x)),d);m.frustumCulled=!1;let p=new ot;p.add(h,m);let M=140;return{group:p,U:t,sync(_){let v=Yr.base+Math.floor((_-Yr.base)/10)*10-60;t.uPo.value=_-v;for(let C=0;C<36;C++){let E=Fi(v+C*10);t.uP.value[C].set(E.H,E.W,E.C,E.F)}},setQuality(_){t.uQ.value=_>0?1:0;let v=_>1?140:_>0?100:70;v!==M&&(M=v,h.geometry.dispose(),h.geometry=l(v,Math.round(v*1.35)))}}}var dn,In,Yr,qM,ui,At,Gu,KM,ym,Xo,Mm,bm,Vu,Kr=an(()=>{hi();dn={H:9,W:13,C:.45,STEP:10,N:40},In=new Float32Array(4*4096),Yr={base:0,n:0};qM={H:9,W:13,C:.45,F:0};ui=[];{let i=0,e=t=>9*(t*t*(.55+.45*t));ui.push([0,0]);for(let t=1;t<=200;t++)i+=Math.hypot(13/200,e(t/200)-e((t-1)/200)),ui.push([i,t/200])}At=ui[200][0];Gu=.5947,KM=.2324,ym=.75;Xo=ZM(Gu,KM).normalize(),Mm=`
uniform sampler2D uSky; uniform vec3 uSun; uniform float uRot; uniform vec3 HOR; uniform vec3 uZen; uniform vec2 uGrade; uniform vec3 uLight;
vec3 delin(vec3 c){ vec3 l=pow(c,vec3(2.2)); float g=dot(l,vec3(.3,.59,.11)); l=mix(vec3(g),l,0.8); return l/(1.05-l*0.7); }
vec2 skyUV(vec3 d){ float u=(atan(d.x,-d.z)-uRot)/6.2831853+0.5; float v=0.5-asin(clamp(d.y,0.0,1.0))/3.14159265; return vec2(u,clamp(v/0.515625,0.002,0.96)); }
vec3 grade(vec3 l,vec3 d){ float g=dot(l,vec3(.3,.59,.11)); l=max(mix(vec3(g),l,uGrade.y),0.0);
  vec3 ramp=mix(HOR,uZen,pow(clamp(d.y*2.2,0.0,1.0),0.9)); float cl=clamp((g-0.25)/0.9,0.0,1.2); return mix(l,ramp*(0.75+cl*1.3)+HOR*cl*0.25,uGrade.x); }
vec3 skyCol(vec3 d,float lod){ return grade(delin(textureLod(uSky,skyUV(d),lod).rgb),d); }
`,bm=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;Vu=`
uniform vec4 uP[36]; uniform float uPo; uniform vec4 uLip; // x: throw length, y: whitewater shift, z: unused
vec4 P; // H W C F for the current a
void pickP(float a){ float f=clamp((a+uPo)/10.0,0.0,34.99); int i=int(f); P=mix(uP[i],uP[i+1],f-float(i)); }
float prof(float x){ float u=clamp(1.0-x/P.y,0.0,1.0); return P.x*mix(u*u*(1.6-0.6*u),u*u*u*(0.4+0.6*u),P.z); }
float amp(float a){ return mix(1.0,0.0,smoothstep(70.0,290.0,a))*mix(0.6,1.0,smoothstep(-70.0,-25.0,a)); }
#define WH (P.x)
#define WW (P.y)
`});function wm(i,e){let t=qo[i].w,n=Object.keys(t).filter(e),s=n.reduce((r,o)=>r+t[o],0)*Math.random();for(let r of n)if(s-=t[r],s<=0)return r;return n[0]}function $M(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.beginPath(),t.moveTo(64,10),t.lineTo(120,108),t.lineTo(8,108),t.closePath(),t.lineJoin="round",t.lineWidth=12,t.strokeStyle="#1a0806",t.stroke(),t.fillStyle=i,t.fill(),t.fillStyle="#1a0806",t.font="900 72px sans-serif",t.textAlign="center",t.fillText("!",64,100);let n=new oi(e);return n.colorSpace=vt,n}function jM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,20,64,64,62);return t.addColorStop(0,"rgba(255,255,255,0.12)"),t.addColorStop(.8,"rgba(255,255,255,0.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.strokeStyle="#fff",e.lineWidth=9,e.setLineDash([16,9]),e.beginPath(),e.arc(64,64,54,0,7),e.stroke(),new oi(i)}function Tm(i){let e=_n(7029798,{roughness:.9}),t=_n(14267264),n=_n(5595162,{roughness:.7}),s=_n(9206306),r=_n(4151834),o=_n(15921902),a=_n(2785236),c=_n(14172207),l=_n(10119740,{roughness:.9}),h=_n(14262394),u=_n(1844272),d=_n(3811868),f=[16765471,16732013,5232895].map(C=>_n(C,{emissive:C,emissiveIntensity:.15})),g=[16777215,16747050,9067775].map(C=>_n(C,{roughness:.3})),x=new pt({color:16728264,emissive:16719784,emissiveIntensity:.8,transparent:!0,opacity:.95,roughness:.2,side:_t}),m=new pt({color:16761584,emissive:12602032,emissiveIntensity:.6,transparent:!0,opacity:.75}),p=jM(),M={},_={};for(let C in fn){let E=fn[C];M[C]=new un({map:p,color:E.col,transparent:!0,depthWrite:!1,side:_t}),_[C]=new os({map:$M(E.col),depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1})}function v(C,E){let T=new ot,A=f[E%3],b=g[(E>>1)%3];if(C==="rock"||C==="buoy"){let y=i(C,E);T.add(y.children[0]),C==="buoy"&&T.children[0].scale.setScalar(1.15)}if(C==="log"&&(xt(T,"cyl",e,0,.3,0,.9,3.2,.9,0,0,Math.PI/2),xt(T,"cyl",t,0,.3,0,.75,3.24,.75,0,0,Math.PI/2),xt(T,"cyl",e,.4,.6,0,.25,.8,.25,0,0,-.6),xt(T,"cyl",e,-.8,.3,.4,.22,.7,.22,1.2),T.rotation.y=.35),C==="weed")for(let y=0;y<16;y++){let P=y*2.4,D=.3+y*7%10/10;xt(T,y%3?"sph":"box",[n,s,r][y%3],Math.cos(P)*D*1.3,.08,Math.sin(P)*D*2.2,.35,.14,1.3,0,P,0)}if(C==="debris"&&(xt(T,"box",l,-.5,.12,-.6,.4,.16,1.8,0,.5,.1),xt(T,"box",l,.5,.18,.3,.35,.16,1.5,0,-.8,-.1),xt(T,"box",a,.6,.25,-1,.7,.55,.6,.2,.4,.2),xt(T,"cyl",o,-.7,.2,.8,.4,.8,.4,Math.PI/2,0,.6),xt(T,"box",c,-.1,.2,1.3,.8,.35,.5,0,.3,0),xt(T,"sph",c,0,.18,0,.5,.4,.5)),C==="jelly")for(let[y,P,D,F]of[[0,.75,0,1.25],[.9,.5,.7,.8],[-.8,.45,-.6,.75]]){let N=new ot;N.position.set(y,P,D),N.scale.setScalar(F),T.add(N),xt(N,"dome",x,0,0,0,1.1,1.1,1.1),xt(N,"sph",m,0,.05,0,.6,.35,.6);for(let H=0;H<6;H++){let k=H*1.05;xt(N,"cyl",m,Math.cos(k)*.3,-.35,Math.sin(k)*.3,.07,.7,.07,Math.sin(k)*.2,0,Math.cos(k)*.2)}}if(C==="surfer"){xt(T,"sph",b,0,.08,0,.75,.14,2.6),xt(T,"cyl",u,0,.4,.1,.5,.45,.36),xt(T,"cyl",A,0,.85,.1,.56,.6,.36),xt(T,"sph",h,0,1.38,.1,.34,.38,.34),xt(T,"sph",d,0,1.48,.13,.37,.26,.37);for(let y of[-1,1])xt(T,"cyl",u,y*.3,.25,0,.2,.6,.2,0,0,y*.7),xt(T,"cyl",A,y*.4,.85,0,.16,.6,.16,.4,0,y*.5);T.rotation.y=.6}if(C==="board"){xt(T,"box",A,0,.14,-.35,.75,.12,1.3),xt(T,"sph",u,0,.36,0,.6,.36,1.1),xt(T,"sph",h,0,.62,-.6,.32,.34,.32),xt(T,"sph",d,0,.7,-.56,.35,.24,.35);for(let y of[-1,1])xt(T,"cyl",u,y*.16,.3,.8,.2,.8,.2,Math.PI/2),xt(T,"box",f[(E+1)%3],y*.18,.3,1.35,.3,.06,.5),xt(T,"cyl",u,y*.36,.3,-.5,.15,.6,.15,Math.PI/2);T.scale.setScalar(1.3)}return T}return(C,E)=>{let T=new ot,A=new ot,b=v(C,E);A.add(b),T.add(A);let y=new rs(2,2,10,1),P=new He(y,M[C]);y.userData.base=y.attributes.position.array.slice(),P.frustumCulled=!1,P.renderOrder=3,T.add(P);let D=new Us(_[C]);return D.renderOrder=20,T.add(D),T.userData.b=b,T.userData.tilt=A,T.userData.ring=P,T.userData.mk=D,T}}function Xu(i,e,t,n){let s=fn[i.type],r=i.o.userData,o=i.d-e,a=Fi(i.d,Am),c=Em(o),l=Pn(i.s,a),h=Ot(l,a)*c,u=zs(l,a)*c;i.o.position.set(l,h+(i.type==="rock"?-.2:0),-o);let d=Math.atan(Math.min(u,2));r.tilt.rotation.z=-d*s.tilt;let f=(.9+Math.max(0,Math.min(.7,(a.H-8)/18)))*(i.type==="rock"?.85:1.15);if(r.tilt.scale.setScalar(f),r.ring.visible=o<90&&o>-4&&!i.hit,r.tilt.visible=!i.hit,r.ring.visible){let x=r.ring.geometry.attributes.position,m=r.ring.geometry.userData.base,p=1.3+.1*Math.sin(t*8),M=i.o.position;for(let _=0;_<x.count;_++){let v=Pn(i.s+m[_*3]*s.r*p,a),C=Math.min(3,zs(v,a)*c),E=Math.hypot(1,C);x.setXYZ(_,v+C/E*.15-M.x,Ot(v,a)*c+.15/E-M.y,m[_*3+1]*Math.max(1.8,s.len*1.8)*p/1.3)}x.needsUpdate=!0}if(r.mk.visible=o>6&&o<120&&!i.hit,r.mk.visible){let x=(n?.85:.55)*(1+o/28)*f*(n?1+.15*Math.sin(t*14):1);r.mk.scale.set(x,x,1),r.mk.position.set(.6*f,(i.type==="buoy"?3:2.4)*f+x*.4,0)}let g=t+i.d;i.type==="jelly"?r.b.children.forEach((x,m)=>{x.position.y=.7+.15*Math.sin(g*3+m)-m*.12}):i.type==="surfer"||i.type==="board"||i.type==="log"||i.type==="debris"?(r.tilt.position.y=.06*Math.sin(g*2.5),i.type!=="log"&&(r.b.rotation.x=.06*Math.sin(g*2))):i.type==="buoy"&&(r.b.children[0].rotation.z=Math.sin(g*3)*.12)}var fn,qo,Vc,Em,_n,JM,xt,Am,Gc,Wc=an(()=>{hi();Kr();fn={weed:{n:"\uD574\uCD08",hit:"\uD574\uCD08\uC5D0 \uAC78\uB838\uC5B4\uC694!",cost:8,r:1.3,len:2.2,lo:.25,hi:.6,slow:4,tilt:1,col:"#ffd23f"},debris:{n:"\uBD80\uC720\uBB3C",hit:"\uBD80\uC720\uBB3C\uC5D0 \uAC78\uB838\uC5B4\uC694!",cost:8,r:1.15,len:1.6,lo:.25,hi:.65,slow:4,tilt:1,col:"#ffd23f"},jelly:{n:"\uD574\uD30C\uB9AC",hit:"\uD574\uD30C\uB9AC\uC5D0 \uC3D8\uC600\uC5B4\uC694!",cost:12,r:1,len:1.2,lo:.25,hi:.68,slow:5,sting:1,tilt:.6,col:"#ff5fd2"},buoy:{n:"\uBD80\uD45C",hit:"\uBD80\uD45C \uCDA9\uB3CC!",cost:15,r:.85,len:1,lo:.25,hi:.7,slow:5,hard:1,tilt:.2,col:"#ff8a2a"},log:{n:"\uC720\uBAA9",hit:"\uD1B5\uB098\uBB34 \uCDA9\uB3CC!",cost:15,r:1.35,len:1,lo:.25,hi:.65,slow:5,hard:1,tilt:1,drift:.5,col:"#ff8a2a"},surfer:{n:"\uC11C\uD37C",hit:"\uB2E4\uB978 \uC11C\uD37C\uC640 \uCDA9\uB3CC!",cost:20,r:1,len:1.3,lo:.22,hi:.55,slow:6,hard:1,tilt:.4,drift:.8,col:"#ff5a3c"},board:{n:"\uBCF4\uB514\uBCF4\uB354",hit:"\uBCF4\uB514\uBCF4\uB354\uC640 \uCDA9\uB3CC!",cost:20,r:.95,len:1.2,lo:.25,hi:.6,slow:6,hard:1,tilt:.9,drift:1,col:"#ff5a3c"},rock:{n:"\uBC14\uC704",hit:"\uBC14\uC704\uC5D0 \uBD80\uB52A\uD614\uC5B4\uC694!",cost:30,r:1.25,len:1.4,lo:.12,hi:.32,slow:8,hard:2,tilt:0,col:"#ff2b2b"}},qo={waikiki:{gap:320,w:{weed:4,buoy:3,surfer:1.5}},bondi:{gap:210,w:{buoy:3,weed:2,surfer:2,board:2,jelly:1.5}},uluwatu:{gap:170,w:{surfer:2.5,jelly:2.5,log:2,debris:1.5,rock:1.2}},pipeline:{gap:120,w:{rock:1.6,surfer:2,board:2,log:2,jelly:1.5}},teahupoo:{gap:105,w:{rock:1.8,log:2.5,board:2,debris:2,jelly:1.5}},nazare:{gap:90,w:{rock:2,log:2.5,debris:2.5,buoy:2,jelly:1.5}}};Vc=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Em=i=>1-Vc(70,290,i),_n=(i,e={})=>new pt({color:i,roughness:.55,...e}),JM={box:new Ds(1,1,1),sph:new Pi(.5,14,10),cyl:new as(.5,.5,1,12),cone:new Hr(.5,1,8),dome:new Pi(.5,16,8,0,Math.PI*2,0,Math.PI/2)},xt=(i,e,t,n,s,r,o,a,c,l=0,h=0,u=0)=>{let d=new He(JM[e],t);return d.position.set(n,s,r),d.scale.set(o,a,c),d.rotation.set(l,h,u),i.add(d),d};Am={};Gc=class{constructor(e,t){this.cf=e,this.hw=t;let n=this.N=48,s=this.C=7;this.pos=new Float32Array(n*s*3),this.uv=new Float32Array(n*s*3);let r=[];for(let a=0;a<n-1;a++)for(let c=0;c<s-1;c++){let l=a*s+c;r.push(l,l+1,l+s,l+1,l+s+1,l+s)}let o=new at;o.setAttribute("position",new ut(this.pos,3).setUsage(Ui)),o.setAttribute("aU",new ut(this.uv,3).setUsage(Ui)),o.setIndex(r),this.U={uT:{value:0},uOn:{value:0}},this.mesh=new He(o,new Dt({transparent:!0,depthWrite:!1,side:_t,uniforms:this.U,vertexShader:"attribute vec3 aU; varying vec3 vU; void main(){vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uT,uOn; varying vec3 vU; void main(){ float e=abs(vU.x); float edge=smoothstep(0.92,0.97,e);float c=fract((vU.y+e*1.8)/6.0 - uT*0.6); float ch=smoothstep(0.0,0.04,c)*(1.0-smoothstep(0.16,0.22,c))*(1.0-smoothstep(0.45,0.7,e));float a=(0.07+0.08*uOn+edge*0.55+ch*(0.32+0.25*uOn))*vU.z; vec3 col=mix(vec3(0.25,1.0,0.45),vec3(0.75,1.0,0.7),max(edge,ch));gl_FragColor=vec4(col,clamp(a,0.,1.));}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.visible=!1}update(e){this.mesh.visible=!1}}});var Xc,Rm=an(()=>{hi();Xc=class extends Pc{constructor(e){super(e),this.type=Cn}parse(e){let o=function(A,b){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},u=function(A,b,y){b=b||1024;let D=A.pos,F=-1,N=0,H="",k=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));for(;0>(F=k.indexOf(`
`))&&N<b&&D<A.byteLength;)H+=k,N+=k.length,D+=128,k+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(D,D+128)));return-1<F?(y!==!1&&(A.pos+=N+F+1),H+k.slice(0,F)):!1},d=function(A){let b=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,k;for((A.pos>=A.byteLength||!(H=u(A)))&&o(1,"no header found"),(k=H.match(b))||o(3,"bad initial token"),N.valid|=1,N.programtype=k[1],N.string+=H+`
`;H=u(A),H!==!1;){if(N.string+=H+`
`,H.charAt(0)==="#"){N.comments+=H+`
`;continue}if((k=H.match(y))&&(N.gamma=parseFloat(k[1])),(k=H.match(P))&&(N.exposure=parseFloat(k[1])),(k=H.match(D))&&(N.valid|=2,N.format=k[1]),(k=H.match(F))&&(N.valid|=4,N.height=parseInt(k[1],10),N.width=parseInt(k[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||o(3,"missing format specifier"),N.valid&4||o(3,"missing image size specifier"),N},f=function(A,b,y){let P=b;if(P<8||P>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);P!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*b*y);D.length||o(4,"unable to allocate buffer space");let F=0,N=0,H=4*P,k=new Uint8Array(4),ee=new Uint8Array(H),X=y;for(;X>0&&N<A.byteLength;){N+4>A.byteLength&&o(1),k[0]=A[N++],k[1]=A[N++],k[2]=A[N++],k[3]=A[N++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=P)&&o(3,"bad rgbe scanline format");let re=0,he;for(;re<H&&N<A.byteLength;){he=A[N++];let Le=he>128;if(Le&&(he-=128),(he===0||re+he>H)&&o(3,"bad scanline data"),Le){let Ke=A[N++];for(let Y=0;Y<he;Y++)ee[re++]=Ke}else ee.set(A.subarray(N,N+he),re),re+=he,N+=he}let ye=P;for(let Le=0;Le<ye;Le++){let Ke=0;D[F]=ee[Le+Ke],Ke+=P,D[F+1]=ee[Le+Ke],Ke+=P,D[F+2]=ee[Le+Ke],Ke+=P,D[F+3]=ee[Le+Ke],F+=4}X--}return D},g=function(A,b,y,P){let D=A[b+3],F=Math.pow(2,D-128)/255;y[P+0]=A[b+0]*F,y[P+1]=A[b+1]*F,y[P+2]=A[b+2]*F,y[P+3]=1},x=function(A,b,y,P){let D=A[b+3],F=Math.pow(2,D-128)/255;y[P+0]=ks.toHalfFloat(Math.min(A[b+0]*F,65504)),y[P+1]=ks.toHalfFloat(Math.min(A[b+1]*F,65504)),y[P+2]=ks.toHalfFloat(Math.min(A[b+2]*F,65504)),y[P+3]=ks.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),M=p.width,_=p.height,v=f(m.subarray(m.pos),M,_),C,E,T;switch(this.type){case hn:T=v.length/4;let A=new Float32Array(T*4);for(let y=0;y<T;y++)g(v,y*4,A,y*4);C=A,E=hn;break;case Cn:T=v.length/4;let b=new Uint16Array(T*4);for(let y=0;y<T;y++)x(v,y*4,b,y*4);C=b,E=Cn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:_,data:C,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case hn:case Cn:o.colorSpace=Ft,o.minFilter=It,o.magFilter=It,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}}});function Kc(i){let s=[],r=[],o=[];for(let f=0;f<=28;f++){let g=f/28,x=.27*Math.pow(Math.sin(Math.PI*Math.min(1,.12+g*.88)),.55)*(g<.05?.8:1)*(f===28?.02:1)*(1-.1*g),m=.034*Math.sin(Math.PI*(.08+g*.9)),p=.13*Math.pow(Math.max(0,g-.55)/.45,2)+.05*Math.pow(Math.max(0,.3-g)/.3,2);for(let M=0;M<=20;M++){let _=M/20*Math.PI*2,v=Math.cos(_),C=Math.sin(_);s.push(v*x,p+Math.sign(C)*Math.pow(Math.abs(C),.6)*m,2/2-g*2),r.push(.5+v*x/.56,g)}}for(let f=0;f<28;f++)for(let g=0;g<20;g++){let x=f*21+g;o.push(x,x+20+1,x+1,x+1,x+20+1,x+20+2)}let a=new at;a.setAttribute("position",new We(s,3)),a.setAttribute("uv",new We(r,2)),a.setIndex(o),a.computeVertexNormals();let c=document.createElement("canvas");c.width=256,c.height=1024;let l=c.getContext("2d");l.fillStyle="#f4f1ea",l.fillRect(0,0,256,1024),l.fillStyle=i[0],l.fillRect(0,0,256,330),l.fillStyle=i[1],l.beginPath(),l.moveTo(0,330),l.lineTo(256,250),l.lineTo(256,420),l.lineTo(0,500),l.fill(),l.fillStyle=i[2],l.fillRect(0,530,256,18),l.fillRect(0,566,256,8),l.fillStyle="#6b4a2c",l.fillRect(126,0,4,1024),l.fillStyle="#222831",l.fillRect(60,800,136,190);let h=new oi(c);h.colorSpace=vt,h.anisotropy=8;let u=new He(a,new pt({map:h,roughness:.25,side:_t}));u.castShadow=!0;let d=new He(new Hr(.05,.13,4),new pt({color:2236962}));return d.scale.set(.2,1,1.4),d.rotation.x=Math.PI,d.position.set(0,-.05,.8),u.add(d),u}function qu(i){let e=new Rc(1,5),t=e.attributes.position,n=new I,s=(c,l,h)=>Math.sin(c*2.1+i)*Math.cos(l*1.7+i*2)+Math.sin(h*2.9+c*1.3+i);for(let c=0;c<t.count;c++){n.fromBufferAttribute(t,c);let l=1+.22*s(n.x,n.y,n.z)+.08*s(n.x*3.1,n.y*3.3,n.z*2.7)+.03*s(n.x*9,n.y*8,n.z*7);n.multiplyScalar(l),t.setXYZ(c,n.x,n.y,n.z)}e.deleteAttribute("normal"),e.computeVertexNormals();let r=e.attributes.normal,o=new Map,a=c=>t.getX(c).toFixed(3)+t.getY(c).toFixed(3)+t.getZ(c).toFixed(3);for(let c=0;c<t.count;c++){let l=a(c),h=o.get(l);h||o.set(l,h=[0,0,0]),h[0]+=r.getX(c),h[1]+=r.getY(c),h[2]+=r.getZ(c)}for(let c=0;c<t.count;c++){let l=o.get(a(c));n.set(...l).normalize(),r.setXYZ(c,n.x,n.y,n.z)}return e}function Cm(i){let e={rock:[],buoy:[],coin:[],energy:[]},t=new pt({map:i.rock,roughness:.55,bumpMap:i.rock,bumpScale:2});t.map.repeat.set(2,2);let n=[qu(1),qu(4),qu(9)],s=new Vr(.8,1.8,40,1);s.rotateX(-Math.PI/2);let r=new Dt({transparent:!0,depthWrite:!1,uniforms:{uF:{value:i.foam},uT:{value:0}},side:_t,vertexShader:"varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uF;uniform float uT;varying vec3 vP;void main(){float r=(length(vP.xz)-0.8);float f=texture2D(uF,vP.xz*0.5+uT*0.1).r;float a=smoothstep(0.2,0.6,f+(1.-r)*0.6-0.1)*(1.-smoothstep(0.3,1.,r));gl_FragColor=vec4(0.95,0.98,1.,a);}"}),o=new as(.36,.36,.07,32);o.rotateX(Math.PI/2);let a=new Ho(.27,.025,8,28),c=new pt({color:16761402,metalness:.9,roughness:.25,emissive:6963712,emissiveIntensity:.8}),l=document.createElement("canvas");l.width=l.height=64;let h=l.getContext("2d"),u=h.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"rgba(255,220,120,.55)"),u.addColorStop(1,"rgba(255,200,80,0)"),h.fillStyle=u,h.fillRect(0,0,64,64);let d=new os({map:new oi(l),blending:To,depthWrite:!1,transparent:!0}),f=[[0,-.5],[.45,-.4],[.55,0],[.5,.25],[.28,.5],[.12,1.5],[.16,1.6],[.1,1.8],[0,1.85]].map(D=>new j(...D)),g=new Ec(f,24),x=new pt({color:14831900,roughness:.4}),m=new as(.2,.25,.3,20),p=new pt({color:15921906,roughness:.4}),M=new Pi(.12,12,8),_=new pt({color:16768341,emissive:16755200}),v=new Oo([[.15,.65],[-.35,-.08],[-.02,-.08],[-.15,-.65],[.35,.12],[.03,.12]].map(D=>new j(...D))),C=new Ac(v,{depth:.18,bevelEnabled:!1});C.translate(0,0,-.09);let E=new pt({color:8257386,emissive:2872890,emissiveIntensity:1.3,roughness:.3}),T=new Ho(.78,.06,8,36),A=new os({map:d.map,color:4259712,blending:To,depthWrite:!1,transparent:!0});function b(D,F){let N=new ot;if(D==="rock"){let H=new He(n[F%3],t);H.scale.set(1.1,1.3,1.2),H.rotation.y=F,N.add(H);let k=new He(s,r);N.add(k)}if(D==="buoy"){let H=new He(g,x),k=new He(m,p);k.position.y=.85;let ee=new He(M,_);ee.position.y=1.9;let X=new ot;X.add(H,k,ee),N.add(X);let re=new He(s,r);re.scale.setScalar(.55),N.add(re)}if(D==="coin"){let H=new ot;H.add(new He(o,c));for(let ee of[-.04,.04]){let X=new He(a,c);X.position.z=ee,H.add(X)}N.add(H);let k=new Us(d);k.scale.setScalar(1.5),N.add(k)}if(D==="energy"){let H=new ot;H.add(new He(C,E),new He(T,E)),N.add(H);let k=new Us(A);k.scale.setScalar(3),N.add(k)}return N}let y=0,P=Tm(b);for(let D in fn)e[D]=[];return{ringM:r,get(D){let F=e[D].pop()||(fn[D]?P(D,y++):b(D,y++));return F.userData.type=D,F.visible=!0,F.scale.setScalar(1),F},put(D){D.visible=!1,D.removeFromParent(),e[D.userData.type].push(D)}}}function Im(i){let e=new ot,t={},n=new ci,s=null,r=(o,a,c,l,h,u)=>{let f=Math.PI/180,g=a*f*2200,x=g/l*h,m=32,p=[],M=[],_=[];for(let E=0;E<=m;E++){let T=E/m,A=(c+(T-.5)*a)*f,b=Math.sin(A)*2200,y=-Math.cos(A)*2200,P=u?1-T:T;if(p.push(b,-x*.04-6,y,b,x,y),M.push(P,.01,P,1),E<m){let D=E*2;_.push(D,D+1,D+2,D+1,D+3,D+2)}}let v=new at;v.setAttribute("position",new We(p,3)),v.setAttribute("uv",new We(M,2)),v.setIndex(_);let C=new He(v,o);return C.frustumCulled=!1,C};return{group:e,set(o){for(let d in t)t[d].visible=!1;if(s=o.id,t[o.id]){t[o.id].visible=!0;return}let a=t[o.id]=new ot;e.add(a);let[c,l,h,u]=QM[o.id];n.load("assets/b_"+o.id+".webp",d=>{d.colorSpace=vt;let f=d.image.width/d.image.height,g=new Dt({transparent:!0,depthWrite:!1,side:_t,uniforms:{map:{value:d},HOR:i.U.HOR,uHaze:{value:u},uTint:{value:new I(...o.light)}},vertexShader:"varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map; uniform vec3 HOR,uTint; uniform float uHaze; varying vec2 vU; void main(){ vec4 c=texture2D(map,vU); float f=smoothstep(0.0,0.12,vU.y); vec3 col=mix(HOR,c.rgb*mix(vec3(1.),uTint,0.5),f*(1.-uHaze)); gl_FragColor=vec4(col,c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});a.add(r(g,c*.75,l+c*.85,f,h*.8,!0),r(g,c,l,f,h,!1),r(g,c*.7,l-c*.9,f,h*.7,!0))})}}}var qc,Yc,QM,Yu=an(()=>{hi();Kr();Wc();qc=class{constructor(e=2400){this.max=e,this.cap=e,this.i=0,this.pos=new Float32Array(e*3).fill(-999),this.vel=new Float32Array(e*3),this.dat=new Float32Array(e*2),this.life=new Float32Array(e),this.age=new Float32Array(e),this.st=new Float32Array(e*3);let t=new at;t.setAttribute("position",new ut(this.pos,3).setUsage(Ui)),t.setAttribute("aD",new ut(this.dat,2).setUsage(Ui)),this.mat=new Dt({transparent:!0,depthWrite:!1,uniforms:{uK:{value:500},uLight:{value:new I(1,1,1)}},vertexShader:"attribute vec2 aD; uniform float uK; varying float vA; varying float vS; void main(){vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=min(160.,aD.x*uK/max(-mv.z,0.5)); vA=aD.y*smoothstep(0.8,3.0,-mv.z); vS=fract(float(gl_VertexID)*0.618);}",fragmentShader:`uniform vec3 uLight; varying float vA,vS; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c)*2.; if(r>1.) discard; float n=0.75+0.25*sin(c.x*14.+vS*20.)*sin(c.y*13.+vS*9.);
        float a=pow(1.-r,1.6)*vA*n; gl_FragColor=vec4(vec3(1.0,1.04,1.08)*(0.85+0.3*(0.5-gl_PointCoord.y))*uLight,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),this.points=new zr(t,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(e,t,n,s,r,o,a,c,l=.8,h=1.5,u=9){let d=this.i;this.i=(this.i+1)%this.cap;let f=this.pos,g=this.vel,x=d*3;f[x]=e,f[x+1]=t,f[x+2]=n,g[x]=s,g[x+1]=r,g[x+2]=o,this.life[d]=c,this.age[d]=0,this.st[x]=a,this.st[x+1]=l,this.st[x+2]=u}burst(e,t,n=6,s=0){t=Math.round(t*this.cap/this.max);for(let r=0;r<t;r++){let o=Math.random()*6.283,a=Math.random()*n,c=(.4+Math.random())*n;this.emit(e.x+(Math.random()-.5),e.y,e.z+(Math.random()-.5),Math.cos(o)*a*.7,c,Math.sin(o)*a*.7+s,.15+Math.random()*.6,.6+Math.random()*.8,.55+Math.random()*.4)}}update(e,t){let n=this.pos,s=this.vel,r=this.dat;for(let a=0;a<this.max;a++){if(this.life[a]<=0)continue;let c=a*3;this.age[a]+=e;let l=this.age[a]/this.life[a];if(l>=1){this.life[a]=0,n[c+1]=-999,r[a*2+1]=0;continue}s[c+1]-=this.st[c+2]*e;let h=Math.exp(-1.2*e);s[c]*=h,s[c+2]*=h,n[c]+=s[c]*e,n[c+1]+=s[c+1]*e,n[c+2]+=s[c+2]*e+t,r[a*2]=this.st[c]*(.6+1.4*l),r[a*2+1]=this.st[c+1]*(1-l)*Math.min(1,l*8)}let o=this.points.geometry;o.attributes.position.needsUpdate=!0,o.attributes.aD.needsUpdate=!0}clear(){this.life.fill(0),this.pos.fill(-999),this.dat.fill(0)}},Yc=class{constructor(e,t=60){this.n=t,this.pts=[],this.acc=0;let n=new at;this.pos=new Float32Array(t*6),this.uv=new Float32Array(t*4),this.al=new Float32Array(t*2),n.setAttribute("position",new ut(this.pos,3).setUsage(Ui)),n.setAttribute("aU",new ut(this.uv,2).setUsage(Ui)),n.setAttribute("aA",new ut(this.al,1).setUsage(Ui));let s=[];for(let r=0;r<t-1;r++){let o=r*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}n.setIndex(s),this.mesh=new He(n,new Dt({transparent:!0,depthWrite:!1,side:_t,uniforms:{uF:{value:e}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec2 aU; attribute float aA; varying vec2 vU; varying float vA; void main(){vU=aU;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uF; varying vec2 vU; varying float vA; void main(){ float e=1.-abs(vU.x*2.-1.); vec4 f=texture2D(uF,vU*vec2(0.5,0.25)); float a=smoothstep(0.35,0.95,e*0.6+f.r*0.7+f.g*0.3-0.3)*vA*smoothstep(0.,0.4,e);
      gl_FragColor=vec4(1.05,1.1,1.15,a*0.7);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}clear(){this.pts=[]}update(e,t,n,s,r){if(this.acc+=e,!this.pts.length||this.acc>.03)this.acc=0,this.pts.unshift({d:t,s:n,on:s?1:0,w:r,t:0}),this.pts.length>this.n&&this.pts.pop();else{let a=this.pts[0];a.d=t,a.s=n,a.on=s?1:0}for(let a=0;a<this.n;a++){let c=this.pts[Math.min(a,this.pts.length-1)];a<this.pts.length&&(c.t+=e);let l=c.t/1.6,h=.13+c.t*.4+c.w*.2,u=t-c.d;for(let d=0;d<2;d++){let f=Pn(c.s-c.t*.6+(d?h:-h)),g=(a*2+d)*3;this.pos[g]=f+.03,this.pos[g+1]=Ot(f)+.05,this.pos[g+2]=u,this.uv[(a*2+d)*2]=d,this.uv[(a*2+d)*2+1]=c.d%1e3,this.al[a*2+d]=c.on*Math.max(0,1-l)*(a>=this.pts.length?0:1)}}let o=this.mesh.geometry.attributes;o.position.needsUpdate=o.aU.needsUpdate=o.aA.needsUpdate=!0}};QM={waikiki:[80,-2,1.25,.12],bondi:[85,16,1.2,.15],uluwatu:[80,22,.95,.15],pipeline:[85,16,1.15,.12],teahupoo:[90,14,1.25,.12],nazare:[90,18,1.4,.2]}});function Ku(i,e){if(e===im)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wo||e===Bc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Pm=an(()=>{hi()});function eb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function ib(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function rb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ob(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$u(t.attributes):e=i.indices+":"+$u(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+$u(i.targets[n]);return e}function $u(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ab(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function lb(i,e,t){let n=e.attributes,s=new On;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=bd(Zr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=bd(Zr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Um(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Md[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Qe.workingColorSpace!==Ft&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Oi(i,e),lb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sb(i,e.targets,t):i})}var Zc,$e,ju,Qu,ed,td,nd,id,sd,rd,od,ad,cd,ld,hd,ud,dd,fd,pd,md,Fm,Yo,Lm,gd,xd,vd,_d,Jc,tb,yd,Hn,Zr,Dm,Nm,Zu,Md,fs,nb,Ju,cb,Sd,Om=an(()=>{hi();Pm();Zc=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=us.extractUrlBase(e);o=us.resolveURL(l,this.path)}else o=us.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Gr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Fm){try{o[$e.KHR_BINARY_GLTF]=new gd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Sd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:o[u]=new Qu;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[u]=new xd(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[u]=new vd;break;case $e.KHR_MESH_QUANTIZATION:o[u]=new _d;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};$e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ju=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ft);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new li(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Nc(h),l.distance=u;break;case"spot":l=new Dc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Qu=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ft),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new j(a,a)}return Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ft)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],Ft),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],Ft),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vt)),Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},dd=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},fd=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},pd=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},md=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let x=new Ne,m=new I,p=new en,M=new I(1,1,1),_=new mc(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&M.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(m,p,M));for(let v in c)if(v==="_COLOR_0"){let C=c[v];_.instanceColor=new Os(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Et.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Fm="glTF",Yo=12,Lm={JSON:1313821514,BIN:5130562},gd=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Yo,r=new DataView(e,Yo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Lm.JSON){let l=new Uint8Array(e,Yo+o,a);this.content=n.decode(l)}else if(c===Lm.BIN){let l=Yo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Md[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Md[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Zr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(f)},a,l,Ft,d)})})}},vd=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_d=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Jc=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,M=1-m,_=p-d+u;for(let v=0;v!==a;v++){let C=o[x+v+a],E=o[x+v+c]*h,T=o[g+v+a],A=o[g+v]*h;r[v]=M*C+_*E+m*T+p*A}return r}},tb=new en,yd=class extends Jc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return tb.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dm={9728:Qt,9729:It,9984:Cu,9985:_o,9986:vr,9987:Qn},Nm={33071:Tn,33648:Ro,10497:ri},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nb={CUBICSPLINE:void 0,LINEAR:Pr,STEP:Ir},Ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};cb=new Ne,Sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ci(this.options.manager):this.textureLoader=new Uc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Hs(r,a,s),Oi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(us.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Zu[s.type],a=Zr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ut(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Zu[s.type],l=Zr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(M);_||(x=new l(a,p*f,s.count*f/h),_=new Or(x,f/h),t.cache.add(M,_)),m=new Ns(_,c,d%f/h,g)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),m=new ut(x,c,g);if(s.sparse!==void 0){let p=Zu.SCALAR,M=Zr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,C=new M(o[1],_,s.sparse.count*p),E=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=C.length;T<A;T++){let b=C[T];if(m.setX(b,E[T*c]),c>=2&&m.setY(b,E[T*c+1]),c>=3&&m.setZ(b,E[T*c+2]),c>=4&&m.setW(b,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Dm[d.magFilter]||It,h.minFilter=Dm[d.minFilter]||Qn,h.wrapS=Nm[d.wrapS]||ri,h.wrapT=Nm[d.wrapT]||ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==It,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Xt(x);m.needsUpdate=!0,d(m)}),t.load(us.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Oi(u,o),u.userData.mimeType=o.mimeType||ab(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Uo,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new No,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return pt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let u=s[$e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ft),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=_t);let h=r.alphaMode||Ju.OPAQUE;if(h===Ju.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ju.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==un&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new j(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==un&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==un){let u=r.emissiveFactor;a.emissive=new Pe().setRGB(u[0],u[1],u[2],Ft)}return r.emissiveTexture!==void 0&&o!==un&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Hs(s,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Um(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ob(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Um(new at,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?ib(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,M=l[f];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Br(x,M):new He(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=Ku(p.geometry,Bc):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=Ku(p.geometry,Wo));else if(m.mode===Hn.LINES)p=new vc(x,M);else if(m.mode===Hn.LINE_STRIP)p=new kr(x,M);else if(m.mode===Hn.LINE_LOOP)p=new _c(x,M);else if(m.mode===Hn.POINTS)p=new zr(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&rb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Oi(p,r),m.extensions&&Hs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Hs(s,u[0],r),u[0];let d=new ot;r.extensions&&Hs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(ds.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ur(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new pc(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let M=0,_=d.length;M<_;M++){let v=d[M],C=f[M],E=g[M],T=x[M],A=m[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let b=n._createAnimationTracks(v,C,E,T,A);if(b)for(let y=0;y<b.length;y++)p.push(b[y])}return new Ic(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,cb)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Do:l.length>1?h=new ot:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Oi(h,r),r.extensions&&Hs(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ot;n.name&&(r.name=s.createUniqueName(n.name)),Oi(r,n),n.extensions&&Hs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof vn||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];fs[r.path]===fs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(fs[r.path]){case fs.weights:l=Li;break;case fs.rotation:l=Di;break;case fs.position:case fs.scale:l=Ni;break;default:n.itemSize===1?l=Li:l=Ni;break}let h=s.interpolation!==void 0?nb[s.interpolation]:Pr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+fs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Di?yd:Jc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Bm(i){let e=new Map,t=new Map,n=i.clone();return km(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function km(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)km(i.children[n],e.children[n],t)}var zm=an(()=>{});function ub(i,e,t,n){let s=new pt({map:e,roughness:.5,metalness:0});return s.defines=n?{V42:1,HQ:1}:{V42:1},s.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1; varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN; varying float vFw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position; vArm=vec2(max(uv1.x,0.0),uv1.y); vFw=max(-uv1.x,0.0); vRestN=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFw; float gSkin;
`+Gm).replace("#include <lights_physical_pars_fragment>",hb).replace("#include <map_fragment>",`#include <map_fragment>
vec3 gcol; float gr,gb; float gd=garment(gcol,gr,gb); float gm=aa(gd); gSkin=1.0-gm;
`+(n?"vec2 fuv=vec2(vRest.x/uFr.y*0.5+0.5,(uFr.x-vRest.y)/uFr.y*0.5+0.5); vec4 fc=texture2D(uFace,clamp(fuv,0.0,1.0)); float faceK=fc.a*smoothstep(0.2,0.8,vFw)*(1.0-gm); diffuseColor.rgb=mix(diffuseColor.rgb,fc.rgb,faceK);":"float faceK=smoothstep(0.3,1.0,vFw)*(1.0-smoothstep(0.7,1.1,length(vec2(vRest.x/0.07,(vRest.y-uEye+0.02)/0.1))));")+"float weave=vn(vRest*700.0)*0.5+vn(vRest*260.0)*0.5; float folds=vn(vRest*vec3(18.,45.,18.)); gcol*=0.95+0.07*weave+0.08*(folds-0.5);diffuseColor.rgb*=1.0-0.22*(1.0-smoothstep(0.0,0.012,gd))*(1.0-gm); diffuseColor.rgb=mix(diffuseColor.rgb,gcol,gm);").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(0.55+0.06*(weave-0.5),max(gr,0.32)+0.12*(folds-0.5),gm);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=mix(1.0,0.55,gSkin);`+(n?"reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.12,1.06,1.02),gSkin);":"")).replace("#include <opaque_fragment>",(n?`float rimF=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.0); float headK=smoothstep(uEye-0.16,uEye-0.12,vRest.y)*(1.0-smoothstep(0.08,0.1,abs(vRest.x))); outgoingLight+=rimF*vec3(1.0,0.86,0.72)*uLook.z*(0.4+0.6*gSkin)*(1.0-headK)*clamp(normal.y*0.5+0.6,0.,1.);
`:"")+Ad(n?"max(faceK,0.6*headK*(1.0-gm))":"faceK")).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},s.customProgramCacheKey=()=>"surf42"+(n?1:0),s}function db(i,e){let t=new pt({roughness:.6,metalness:0});return t.defines=e?{HQ:1}:{},t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform sampler2D uFace; uniform vec2 uFr; uniform vec3 uLook; uniform float uSoft;`).replace("#include <map_fragment>","diffuseColor.rgb=texture2D(uFace,vec2(vRest.x/uFr.y*0.5+0.5,(uFr.x-vRest.y)/uFr.y*0.5+0.5)).rgb;").replace("#include <opaque_fragment>",Ad("1.0"))},t.customProgramCacheKey=()=>"eye42"+(e?1:0),t}function Hm(i,e,t,n,s){let r=new pt({map:e,side:_t,roughness:.8,metalness:0});return s===1?(r.transparent=!0,r.depthWrite=!1):n?r.alphaTest=.55:(r.alphaTest=.35,r.alphaToCoverage=!0),r.defines=n?{HQ:1}:{},s===1&&(r.defines.SOFT=1),r.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1; attribute vec4 tangent; uniform vec4 uSway; varying vec3 vT; varying vec3 vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=vec3(uv1,position.x*9.0+position.z*7.0);`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
vT=normalMatrix*(skinMatrix*vec4(tangent.xyz,0.0)).xyz;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
float sw=uv1.x*uv1.x; float ph=uSway.w*2.2+vH.z-uv1.x*3.0; transformed+=sw*(uSway.xyz+vec3(sin(ph)*0.004,0.0,cos(ph*0.8)*0.003)*uAmp);`).replace("uniform vec4 uSway;","uniform vec4 uSway; uniform float uAmp;"),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSil; uniform vec2 uHs; varying vec3 vT; varying vec3 vH;`).replace("#include <color_fragment>",`#include <color_fragment>
#ifdef SOFT
if(diffuseColor.a>0.55||diffuseColor.a<0.04) discard; diffuseColor.a=min(1.0,diffuseColor.a*1.6);
#endif
diffuseColor.rgb*=vH.y;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular*=0.15; reflectedLight.indirectSpecular*=0.4; reflectedLight.directDiffuse=reflectedLight.directDiffuse*0.8+diffuseColor.rgb*0.06;`).replace("#include <opaque_fragment>",`vec3 Vd=normalize(vViewPosition); vec3 Tn=normalize(vT); float jit=(vn2(vMapUv*vec2(420.,6.))-0.5)*0.35;
vec3 Ld=normalize(vec3(0.35,0.55,0.75)); vec3 Hh=normalize(Ld+Vd); float ndl=smoothstep(-0.2,0.5,dot(normal,Ld));
vec3 t1=normalize(Tn+normal*(0.08+jit)); float d1=dot(t1,Hh); float s1=pow(sqrt(max(0.,1.-d1*d1)),90.);
vec3 t2=normalize(Tn+normal*(-0.12+jit*1.3)); float d2=dot(t2,Hh); float s2=pow(sqrt(max(0.,1.-d2*d2)),22.);
outgoingLight+=(vec3(1.0,0.96,0.92)*s1*0.07+(diffuseColor.rgb*1.6+0.015)*s2*0.22)*ndl*uHs.x*vH.y*0.7;
float hr=pow(1.0-clamp(dot(normal,Vd),0.,1.),3.); outgoingLight+=hr*(diffuseColor.rgb*0.6+0.02)*uHs.y*clamp(normal.y+0.5,0.,1.);
#include <opaque_fragment>`).replace("uniform vec2 uHs;","uniform vec2 uHs; float hh1(float n){return fract(sin(n)*43758.5453);} float vn2(vec2 p){float i=floor(p.x),f=fract(p.x); return mix(hh1(i),hh1(i+1.),f*f*(3.-2.*f));}").replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},r.customProgramCacheKey=()=>"hair42"+(n?1:0)+s,r}function fb(i,e,t,n){let s=new pt({map:e,roughness:.5,metalness:0});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1; varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position; vArm=uv1; vRestN=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Gm).replace("#include <map_fragment>",`#include <map_fragment>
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
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},n&&(s.defines={SHELL:1}),s.customProgramCacheKey=()=>"surfbody"+(n?1:0),s}async function Wm(i,e){let t=new Zc,[n,s]=await Promise.all([t.parseAsync(i,""),new ci().loadAsync(e)]);s.flipY=!1,s.colorSpace=vt,s.anisotropy=8;let o=n.scene.children[0].userData;return{scene:n.scene,tex:s,L:o}}function Vm(i,e,t){let n=Xm.copy(t).addScaledVector(e,-t.dot(e));n.lengthSq()<1e-6&&n.set(1,0,0).addScaledVector(e,-e.x),n.normalize(),jc.crossVectors(n,e),i.makeBasis(e,n,jc)}function qm(i,e,t){if(t<=0)return i;if(t>=1)return e;let n={...i};for(let s in i)Array.isArray(i[s])&&e[s]?n[s]=i[s].map((r,o)=>r+((e[s][o]??0)-r)*t):typeof i[s]=="number"&&e[s]!=null&&(n[s]=i[s]+(e[s]-i[s])*t);return n}function Qc(i,e){let t=Math.sin(i*1.7),n=Math.sin(i*.8);return e?{hip:[.03+.006*n,.985+.002*t,0],hr:[0,-.12,.07],sp:[-.03+.01*t,.14,-.1],hd:[.04,.06-.06*Math.sin(i*.5),.08],fL:[.06,0,0,.15],fR:[-.09,0,.08,-.1,0],kL:[.1,0,1],kR:[.1,0,1],hL:[.07,-.56,.08],hR:[.06,-.555,.1],eL:[.4,0,-1],eR:[.4,0,-1],pL:[-1,0,-.25],pR:[-1,0,-.25],curl:.4,hang:!0}:{hip:[.015+.008*n,.985+.002*t,0],hr:[0,0,.035],sp:[-.02+.01*t,0,-.045],hd:[.02,-.08*Math.sin(i*.5),.03],fL:[e?.09:.13,0,.03,.15],fR:[e?-.1:-.13,0,-.02,-.2],kL:[.15,0,1],kR:[-.15,0,1],hL:[e?.1:.07,-.56,.07],hR:[e?.1:.07,-.56,.07],eL:[.4,0,-1],eR:[.4,0,-1],pL:[-1,0,-.25],pR:[-1,0,-.25],curl:.45,hang:!0}}function Ym(i,e,t,n=0){let s=Math.sin(i*2.3),r=Math.sin(i*3.1+1);return{hip:[0,.8-.16*t+.006*s,-.07-.05*t+e*.08],hr:[.2+.2*t+e*.25,.55,0],sp:[.22+.15*t+e*.2,.35,-e*.1+.03*s],hd:[-.28-.22*t-e*.3,.55,.1],fL:[.29,0,0,.35],fR:[-.27,0,0,.1],kL:[.75,0,1],kR:[.35,0,1],hL:[.4,-.16+.04*r+e*.1,.22],hR:[.36,-.24+.04*s-e*.12,.12],eL:[.3,-1,-.3],eR:[.4,-1,-.3],pL:[0,-1,0],pR:[0,-1,0],curl:.3}}function Km(i){let e=Math.sin(i*9),t=Math.cos(i*7);return{hip:[0,.9,0],hr:[-.3,.3,.2],sp:[-.3,.2*e,.1],hd:[.3,.3,0],fL:[.35,.2+.1*e,.25,.3,.4],fR:[-.3,.3-.1*e,-.1,-.3,.5],kL:[.5,0,1],kR:[-.5,0,1],hL:[.4,.25*e,.15],hR:[.42,-.25*t,.2],eL:[.3,-1,0],eR:[.3,-1,0],pL:[0,0,1],pR:[0,0,1],curl:.1}}var Gm,tn,Rd,hb,Ad,$c,pb,Xm,jc,ps,mb,wd,Ed,Td,nn,Vn,Cd=an(()=>{hi();Om();zm();Gm=`varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;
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
    float legc=uC.x+max(0.0,uC.y-y)*0.1;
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
    float kp=aa(length(vec2((x-(uC.x+0.04)),(y-knee)*0.55))-0.045)*front;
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
`,tn=(i=0,e=0,t=0)=>new I(i,e,t),Rd=()=>new en,hb=Ve.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","float nl=dot(geometryNormal,directLight.direction); vec3 wr=vec3(0.4,0.22,0.15)*gSkin; vec3 wd=clamp((nl+wr)/(1.0+wr),0.0,1.0)/(1.0+wr*0.5); reflectedLight.directDiffuse += mix(irradiance,wd*wd/(wd+0.12)*1.12*directLight.color,gSkin) * BRDF_Lambert( material.diffuseColor );").replace("reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );","reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material )*mix(1.0,0.75,gSkin);"),Ad=i=>"{vec3 dif=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse; vec3 irr=clamp(dif/max(material.diffuseColor,vec3(0.01)),0.0,3.0); float fk="+i+`; irr=mix(vec3(dot(irr,vec3(0.3,0.6,0.1))),irr,0.5); irr=mix(vec3(uLook.x),irr,uLook.y); irr+=vec3(0.06)*clamp(dot(normal,normalize(vec3(0.3,0.5,0.8)))-0.6,0.,1.)*(1.0-uLook.y); outgoingLight=mix(outgoingLight,diffuseColor.rgb*irr,fk);}
#include <opaque_fragment>`;$c=class{constructor(e,t){this.src=e;let n=this.L=e.L;this.group=new ot,this.model=Bm(e.scene),this.group.add(this.model),this.U={uA:{value:new Ge(...n.apex,n.crotch)},uB:{value:new Ge(n.hips,n.knee,n.neck,n.sh[0])},uC:{value:new Ge(n.hipx,n.hipy,n.ankle,n.fem?1:0)},uSh:{value:new Ge(n.sh[1],n.sh[2],n.zc,0)},uC1:{value:new Pe},uC2:{value:new Pe},uC3:{value:new Pe},uSil:{value:0},uMode:{value:0},uPat:{value:0},uEye:{value:n.fem?n.eye:0},uSoft:{value:.66}},this.bones={},this.rest={},this.meshes={},this.model.traverse(r=>{if(r.isBone&&(this.bones[r.name]=r,this.rest[r.name]=tn()),r.isSkinnedMesh){let o=r.name.replace(/^m_/,"");this.meshes[o]=r,r.frustumCulled=!1}}),this.model.updateMatrixWorld(!0);let s=this.meshes.body.skeleton;if(s.bones.forEach((r,o)=>{this.rest[r.name].setFromMatrixPosition(new Ne().copy(s.boneInverses[o]).invert())}),n.v42){let r=this.hq=t!=="g",o=this.U,a=n.yoke,c=this.meshes.eyes.material.map,l=this.meshes.hair.material.map;c.anisotropy=l.anisotropy=8,c.wrapS=c.wrapT=Tn,Object.assign(o,{uYoke:{value:new Ge(a[0],a[1],a[2],a[3]||0)},uSuit:{value:new I(...a.slice(4).concat([0,0,0]).slice(0,3))},uFace:{value:c},uFr:{value:new j(...n.face)},uLook:{value:new I(r?1.15:.85,r?.45:.7,.08)},uSway:{value:new Ge},uAmp:{value:r?1:2.2},uHs:{value:new j(n.sheen,r?.8:.5)}});let h=this.meshes.body,u=this.meshes.eyes,d=this.meshes.hair;if(h.material=ub(n,e.tex,o,r),h.castShadow=!0,h.receiveShadow=!1,u.material=db(o,r),d.material=Hm(n,l,o,r,0),d.castShadow=!0,r){let f=new Br(d.geometry,Hm(n,l,o,!0,1));f.bind(d.skeleton,d.bindMatrix),f.frustumCulled=!1,f.renderOrder=3,f.name="m_hairsoft",d.parent.add(f),this.hairSoft=f}else{let f=d.geometry,g=new at;for(let x in f.attributes)g.setAttribute(x,f.attributes[x]);g.setIndex(f.index),g.setDrawRange(0,n.hlod),d.geometry=g}this.sp=tn(),this.sv=tn(),this.lp=null}else for(let r in this.meshes){let o=this.meshes[r];if(o.material.userData.orig=!0,r==="body"||r==="shorts")o.material=fb(n,e.tex,this.U,r==="shorts"),r==="shorts"&&(o.material.side=_t),o.castShadow=!0,o.receiveShadow=!1;else{let a=o.material.map;a.anisotropy=4;let c;r==="eyes"?(c=new pt({map:a,roughness:n.fem?.7:.3,color:16777215}),n.fem&&(c.onBeforeCompile=l=>{l.uniforms.uSoft=this.U.uSoft,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSoft;`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*uSoft,0.6);
#include <opaque_fragment>`)})):r==="brow"||r==="lash"?(c=new pt({map:a,transparent:!0,depthWrite:!1,roughness:.8,side:_t,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o.renderOrder=2):(c=new pt({map:a,alphaTest:.35,alphaToCoverage:!0,side:_t,roughness:n.fem?.68:.5,metalness:0}),c.onBeforeCompile=l=>{l.uniforms.uSil=this.U.uSil,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSil;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
`+(n.fem?"":"normal*=faceDirection;")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(n.fem?"totalEmissiveRadiance+=diffuseColor.rgb*0.1;":"")).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},o.castShadow=!0),o.material=c}}this.wp={},this.wq={};for(let r in this.bones)this.wp[r]=tn(),this.wq[r]=Rd();this.len=(r,o)=>this.rest[r].distanceTo(this.rest[o]),this.palm={},this.curlAx={};for(let r of["Left","Right"]){let o=this.rest[r+"Hand"],a=this.rest[r+"HandMiddle1"],c=this.rest[r+"HandIndex1"],l=this.rest[r+"HandPinky1"],h=a.clone().sub(o).normalize(),u=c.clone().sub(l).normalize(),d=r==="Right"?u.clone().cross(h).normalize():h.clone().cross(u).normalize();this.palm[r]={f:h,a:u,n:d},this.curlAx[r]=h.clone().cross(d).normalize()}}setCostume(e){let t=this.U;t.uSh.value.w=e.style,t.uMode.value=e.mode||0,t.uPat.value=e.pat||0,t.uC1.value.set(e.c[0]),t.uC2.value.set(e.c[1]),t.uC3.value.set(e.c[2]),this.meshes.shorts&&(this.meshes.shorts.visible=e.style===2)}sway(e,t,n){if(!this.sp||e<=0)return;e=Math.min(e,.05),this.bones.Head.updateWorldMatrix(!0,!1);let s=this.bones.Head.getWorldDirection(Xm),r=Math.atan2(s.x,s.z);if(this.lp===null&&(this.lp=r),this.hq){let a=r-this.lp;a=Math.atan2(Math.sin(a),Math.cos(a)),this.lp=r;let c=ds.clamp(a/e,-6,6);jc.set(0,0,0),this.sv.x-=c*.05*e*6}let o=jc.set(n?n[0]:0,n?n[1]:0,n?n[2]:0);this.sv.addScaledVector(o.sub(this.sp),90*e).multiplyScalar(Math.exp(-7*e)),this.sp.addScaledVector(this.sv,e).clampLength(0,.05),this.U.uSway.value.set(this.sp.x,this.sp.y,this.sp.z,t%1e3)}setHairLod(e){this.sp&&!this.hq&&this.meshes.hair.geometry.setDrawRange(0,e?1/0:this.L.hlod)}setSilhouette(e){this.U.uSil.value=e;for(let t of["eyes","brow","lash"])this.meshes[t]&&(this.meshes[t].visible=e<.5)}place(e){let t=this.bones[e],n=t.parent.name;this.wp[e].copy(this.rest[e]).sub(this.rest[n]).applyQuaternion(this.wq[n]).add(this.wp[n])}set(e,t){let n=this.bones[e];this.wq[e].copy(t),n.quaternion.copy(this.wq[n.parent.name]).invert().multiply(t)}rel(e,t,n,s,r){let o=this.bones[e].parent.name;ps.setFromEuler(wd.set(n||0,s||0,r||0,"YXZ")),this.place(e),this.set(e,mb.copy(this.wq[o]).multiply(ps))}orient(e,t,n,s,r){let o=pb.copy(this.rest[t]).sub(this.rest[e]).normalize();if(!s){ps.setFromUnitVectors(o,n),this.set(e,ps);return}Vm(Ed,o,s),Vm(Td,n,r),Ed.transpose(),Td.multiply(Ed),ps.setFromRotationMatrix(Td),this.set(e,ps)}ik(e,t,n,s,r,o){this.place(e);let a=this.wp[e],c=this.len(e,t),l=this.len(t,n),h=tn().subVectors(s,a),u=h.length();h.normalize(),u=Math.min(Math.max(u,.05),(c+l)*.999);let d=(c*c-l*l+u*u)/(2*u),f=Math.sqrt(Math.max(0,c*c-d*d)),g=r.clone().addScaledVector(h,-r.dot(h)).normalize(),x=a.clone().addScaledVector(h,d).addScaledVector(g,f),m=a.clone().addScaledVector(h,u),p=tn(0,0,o?-1:1);this.orient(e,t,x.clone().sub(a).normalize(),p,g),this.place(t),this.orient(t,n,m.clone().sub(x).normalize(),p,g),this.place(n)}hand(e,t,n,s){let r=this.palm[e];this.orient(e+"Hand",e+"HandMiddle1",t,r.n,n);let o=1;for(let a of["Index","Middle","Ring","Pinky"]){let c=1;for(let l=1;l<=3;l++)this.bones[e+"Hand"+a+l].quaternion.setFromAxisAngle(this.curlAx[e],s*(.7+.15*["Index","Middle","Ring","Pinky"].indexOf(a))*(l===1?.8:1))}this.bones[e+"HandThumb2"].quaternion.setFromAxisAngle(this.curlAx[e],s*.3)}pose(e){let t=this.bones,n=this.L.height/1.75,s=this.L.fem;this.wp.Hips.set(e.hip[0]*n,this.rest.Hips.y*e.hip[1],e.hip[2]*n),t.Hips.position.copy(this.wp.Hips),this.wq.Hips.setFromEuler(wd.set(e.hr[0],e.hr[1],e.hr[2],"YXZ")),t.Hips.quaternion.copy(this.wq.Hips);let r=e.sp;for(let a of["Spine","Spine1","Spine2"])this.rel(a,0,r[0]/3,r[1]/3,r[2]/3);this.rel("Neck",0,e.hd[0]*.4,e.hd[1]*.4,e.hd[2]*.4),this.rel("Head",0,e.hd[0]*.6,e.hd[1]*.6,e.hd[2]*.6);let o=this.rest.LeftFoot.y;["Left","Right"].forEach((a,c)=>{let l=c?-1:1,h=c?"R":"L",u=e["f"+h],d=tn(u[0]*n,o+u[1]*n,u[2]*n),f=e["k"+h]||[.15*l,0,1];this.ik(a+"UpLeg",a+"Leg",a+"Foot",d,tn(...f)),ps.setFromEuler(wd.set(u[4]||0,u[3]||0,0,"YXZ")),this.set(a+"Foot",ps),this.rel(a+"Shoulder",0,0,0,0),this.place(a+"Arm");let g=e["h"+h],x=this.wq.Spine2,m=tn(g[0]*l*n,g[1]*n,g[2]*n);e.abs||m.applyQuaternion(x);let p=tn(...e["e"+h]||[.5,-.5,-.6]);p.x*=l,this.ik(a+"Arm",a+"ForeArm",a+"Hand",this.wp[a+"Arm"].clone().add(m),p,!0);let M=tn().subVectors(this.wp[a+"Hand"],this.wp[a+"ForeArm"]).normalize();e.hang&&(M.x-=l*.08,M.normalize());let _=e["p"+h]?tn(...e["p"+h]):tn(-l,0,0);e["p"+h]&&(_.x*=l),this.hand(a,M,_.normalize(),e.curl??.35)})}},pb=tn(),Xm=tn(),jc=tn(),ps=Rd(),mb=Rd(),wd=new Bn,Ed=new Ne,Td=new Ne;nn={grab:{hip:[0,.52,-.06],hr:[.55,.4,0],sp:[.5,.2,0],hd:[-.7,.6,.1],fL:[.26,0,0,.35],fR:[-.24,0,0,.1],kL:[.8,0,1],kR:[-.5,0,1],hL:[.42,.18+0,.05],hR:[.05,-.52,.12],eL:[.3,-1,-.3],eR:[.6,0,-.5],pL:[0,-1,0],pR:[0,-1,0],curl:.6,abs:!0},spin:{hip:[0,.62,-.07],hr:[.4,.5,0],sp:[.35,.4,0],hd:[-.5,.7,.1],fL:[.28,0,0,.35],fR:[-.26,0,0,.1],kL:[.75,0,1],kR:[.35,0,1],hL:[.15,-.25,.3],hR:[.25,-.2,.2],eL:[.8,-1,0],eR:[.8,-1,0],pL:[0,-1,0],pR:[0,-1,0],curl:.4},flip:{hip:[0,.5,-.05],hr:[.6,.3,0],sp:[.55,.2,0],hd:[-.6,.4,0],fL:[.25,0,0,.35],fR:[-.23,0,0,.1],kL:[.8,0,1],kR:[-.6,0,1],hL:[.1,-.3,.35],hR:[.1,-.3,.35],eL:[1,-.5,0],eR:[1,-.5,0],pL:[0,-1,0],pR:[0,-1,0],curl:.6}},Vn=(i,e)=>Object.assign({},i,e);Object.assign(nn,{tuck:Vn(nn.flip,{hip:[0,.48,0],hr:[.75,.9,0],sp:[.6,.4,0],hd:[-.1,.5,0],hL:[-.05,-.42,.3],hR:[0,-.45,.3]}),tall:Vn(nn.spin,{hip:[0,.78,-.04],hr:[.15,.6,0],sp:[.1,.4,0],hd:[-.2,.6,0],hL:[.5,.12,.1],hR:[.5,.12,.05]}),hop:Vn(nn.grab,{abs:!1,hip:[0,.82,-.05],hr:[.4,.5,0],sp:[.3,.3,0],fL:[.28,.22,.05,.35],fR:[-.26,.22,.05,.1],hL:[.48,.05,.2],hR:[.48,.05,.2]}),mute:Vn(nn.grab,{hip:[.05,.52,-.05],sp:[.55,.35,.1],hL:[-.08,-.52,.14],hR:[.42,.22,0],eL:[.6,0,-.5],eR:[.3,-1,-.3]}),method:Vn(nn.grab,{hip:[0,.55,.08],hr:[-.1,.3,0],sp:[-.3,.3,.15],hd:[.1,.6,0],kL:[.6,0,1],fL:[.3,.02,-.05,.35],fR:[-.2,.05,-.1,.1],hL:[.05,-.45,-.25],hR:[.45,.25,.15],eL:[.8,0,-.8]}),spread:Vn(nn.spin,{hip:[0,.9,0],hr:[-.05,.2,0],sp:[-.25,.2,0],hd:[-.2,.4,0],fL:[.2,0,0,.3],fR:[-.2,0,0,.1],hL:[.42,.38,0],hR:[.42,.38,0],curl:.1}),super:{hip:[-.15,.55,0],hr:[1.45,1.5708,0],sp:[0,0,0],hd:[-.9,0,0],fL:[-1,.6,-.13,1.5708,1.4],fR:[-1,.5,.13,1.5708,1.4],kL:[0,-1,0],kR:[0,-1,0],hL:[.05,-.42,.3],hR:[.05,-.42,.3],eL:[1,0,0],eR:[1,0,0],pL:[0,-1,0],pR:[0,-1,0],curl:.7},snap:Vn(nn.spin,{hip:[-.08,.62,-.08],hr:[.45,.2,-.15],sp:[.35,-.5,.1],hd:[-.5,-.3,0],hL:[.2,-.1,.42],hR:[.5,.15,-.15]}),float:Vn(nn.spin,{hip:[0,.6,-.06],hr:[.4,.45,0],sp:[.3,.35,0],fL:[.31,0,0,.35],fR:[-.29,0,0,.1],hL:[.5,0,.15],hR:[.5,.05,.1]}),carve:Vn(nn.spin,{hip:[0,.58,-.16],hr:[.6,.3,0],sp:[.3,.6,.1],hd:[-.7,.8,0],hL:[.45,-.25,.2],hR:[.3,-.45,-.2]}),layback:Vn(nn.spin,{hip:[-.1,.55,-.15],hr:[-.25,.4,.45],sp:[-.3,.2,.25],hd:[.3,.6,0],fL:[.36,.03,.05,.35],fR:[-.25,0,0,.1],hL:[.3,.35,.25],hR:[.25,-.45,-.3]}),soul:Vn(nn.spin,{hip:[.1,.92,0],hr:[-.12,.5,0],sp:[-.35,.2,0],hd:[-.35,.5,0],fL:[.3,0,0,.4],fR:[-.05,0,0,.3],hL:[.55,.1,.1],hR:[.55,0,-.05],curl:.1}),tube:Vn(nn.flip,{hip:[0,.5,-.08],hr:[.6,.5,0],sp:[.45,.4,0],hd:[-.85,.6,0],fL:[.29,0,0,.35],fR:[-.27,0,0,.1],hL:[.25,-.25,.35],hR:[.35,-.3,-.35]})})});function Id(i,e,t=.7){let n=Je.ctx,s=n.createBufferSource();s.buffer=nl,s.loop=!0;let r=n.createBiquadFilter();r.type=i,r.frequency.value=e,r.Q.value=t;let o=n.createGain();return o.gain.value=0,s.connect(r).connect(o).connect(Bi),s.start(0,Math.random()*2),[r,o]}function n0(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)}function zt(i,e=.2,t="sine",n=.2,s=0,r,o){let a=Je.ctx;if(!a)return;let c=a.currentTime+s,l=a.createOscillator(),h=a.createGain();l.type=t,l.frequency.setValueAtTime(i,c),r&&l.frequency.exponentialRampToValueAtTime(r,c+e),n0(h,c,.005,n,e),l.connect(h).connect(o||Bi),l.start(c),l.stop(c+e+.05)}function Gn(i,e,t,n,s="lowpass",r=.01,o=0,a){let c=Je.ctx;if(!c)return;let l=c.currentTime+o,h=c.createBufferSource(),u=c.createBiquadFilter(),d=c.createGain();h.buffer=nl,u.type=s,u.frequency.setValueAtTime(i,l),u.frequency.exponentialRampToValueAtTime(e,l+t),n0(d,l,r,n,t),h.connect(u).connect(d).connect(a||Bi),h.start(l,Math.random()),h.stop(l+r+t+.05)}function _b(){let i=Je.ctx;if(!(!i||i.state!=="running"))for(Ko<i.currentTime&&(Ko=i.currentTime+.05);Ko<i.currentTime+.2;){if(Je.music){let e=Ko-i.currentTime,t=Math.floor(Zo/8)%4,n=Zo%8,s=xb[t];(n===0||n===5)&&zt(tl(s[0]-12),.5,"sine",.35,e,0,ei),(n%2===1||n===0)&&zt(tl(s[n*3%4]+12),.35,"triangle",.12,e,0,ei),(n===0||n===3||n===6)&&s.forEach((o,a)=>zt(tl(o),.6,"sine",.07,e+a*.015,0,ei));let r=vb[Zo%32];r!==-1&&Math.floor(Zo/32)%2===1&&zt(tl(69+r+12),.5,"triangle",.1,e,0,ei),n%2===1&&Gn(8e3,7e3,.04,.12,"highpass",.003,e,ei),(n===0||n===4)&&zt(120,.15,"sine",.3,e,45,ei)}Ko+=.27,Zo++}}var Je,Bi,nl,Jm,$m,jm,Qm,e0,t0,ei,Ko,Zo,gb,Jr,el,Pd,Zm,et,xb,vb,tl,Ld=an(()=>{Je={ctx:null,vol:.8,music:!0},Ko=0,Zo=0;Je.unlock=()=>{try{if(!Je.ctx){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=Je.ctx=new e;Bi=t.createGain(),Bi.gain.value=Je.vol;let n=t.createDynamicsCompressor();Bi.connect(n).connect(t.destination),nl=t.createBuffer(1,t.sampleRate*3,t.sampleRate);let s=nl.getChannelData(0),r=0;for(let o=0;o<s.length;o++){let a=Math.random()*2-1;r=(r+.06*a)/1.02,s[o]=a*.35+r*1.6}[$m,Jm]=Id("lowpass",500),[Qm,jm]=Id("bandpass",2200,.6),[t0,e0]=Id("bandpass",600,1.2),ei=t.createGain(),ei.gain.value=Je.music?.32:0,ei.connect(Bi),gb=setInterval(_b,60)}Je.ctx.state!=="running"&&Je.ctx.resume();let i=Je.ctx.createBufferSource();i.buffer=Je.ctx.createBuffer(1,1,22050),i.connect(Je.ctx.destination),i.start(0)}catch{}};Je.setVol=i=>{Je.vol=i,Bi&&(Bi.gain.value=i)};Je.setMusic=i=>{Je.music=i,ei&&(ei.gain.value=i?.32:0)};Je.suspend=()=>{Je.ctx&&Je.ctx.state==="running"&&Je.ctx.suspend()};Jr=(i,e)=>i.setTargetAtTime(e,Je.ctx.currentTime,.12);Je.update=(i,e)=>{if(!Je.ctx)return;let t=.5+.5*Math.sin(i*.7)+.3*Math.sin(i*1.31),n=e.on?1:.45,s=e.tube||0,r=e.chase||0;Jr(Jm.gain,(.22+.14*t+.25*e.power+.3*s+.25*r)*n),Jr($m.frequency,(300+250*t+900*e.power+500*r)*(1-.6*s)),Jr(jm.gain,e.on&&!e.air?.05+.14*e.spd+.35*e.carve:0),Jr(Qm.frequency,1400+1800*e.spd+800*e.carve),Jr(e0.gain,e.on?e.air?.25:.08*e.spd:0),Jr(t0.frequency,400+700*e.spd)};el=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},Pd=0,Zm=0,et={click:()=>zt(660,.06,"triangle",.12),coin:()=>{let i=performance.now();Pd=i-Zm<700?Math.min(Pd+1,10):0,Zm=i;let e=990*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][Pd]/12);zt(e,.15,"triangle",.13),zt(e*1.5,.25,"sine",.1,.05)},launch:()=>{Gn(400,3e3,.6,.5,"bandpass",.12),el(15)},boost:(i=1)=>{Gn(300,2600+2400*i,.45+.3*i,.35+.25*i,"bandpass",.05),zt(420+200*i,.3,"sawtooth",.05+.05*i,.02,900+600*i),el(Math.round(10+20*i))},trick:()=>Gn(800,2400,.25,.35,"bandpass",.06),land:(i=1)=>{Gn(5e3,300,.7,.9*i),Gn(7e3,2500,.3,.4,"highpass"),zt(110,.35,"sine",.6*i,0,40),el([35,20,25])},wipe:()=>{Gn(4e3,120,1.8,1.3),zt(90,.8,"sine",.8,0,30),zt(300,.6,"triangle",.12,.2,90),el(250)},good:(i=1)=>{let e=523*Math.pow(2,Math.min(i-1,8)/12);[1,1.25,1.5].forEach((t,n)=>zt(e*t,.3,"triangle",.12,n*.07))},combo:()=>[784,988,1175,1568].forEach((i,e)=>zt(i,.35,"triangle",.1,.12+e*.06)),section:(i=0)=>{i===2?(Gn(200,1800,2.2,1,"lowpass",.8),zt(70,1.6,"sine",.7,0,40)):i===1?Gn(500,2500,1.2,.5,"bandpass",.4):Gn(600,1500,.8,.25,"bandpass",.3)},near:()=>Gn(1500,400,.3,.4,"bandpass",.05),unlock:()=>{[523,659,784,1047,1319].forEach((i,e)=>{zt(i,.9,"triangle",.13,e*.11),zt(i*2,.6,"sine",.05,e*.11)}),Gn(500,6e3,1,.3,"bandpass",.5)},buy:()=>{zt(880,.1,"square",.06),zt(1320,.4,"triangle",.15,.08)}},xb=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]],vb=[0,-1,7,-1,9,-1,7,4,-1,-1,2,-1,4,-1,-1,-1,0,-1,4,-1,5,-1,4,0,-1,-1,-3,-1,-1,-1,-1,-1],tl=i=>440*Math.pow(2,(i-69)/12)});var Ht,Dd,il=an(()=>{Ht=[{id:"waikiki",n:"\uC640\uC774\uD0A4\uD0A4",loc:"\uD558\uC640\uC774 \uC624\uC544\uD6C4",stars:1,lv:"\uC26C\uC6C0",coin:1,need:0,desc:"\uC644\uB9CC\uD55C \uB871\uBCF4\uB4DC \uD30C\uB3C4. \uD574\uCD08\uC640 \uBD80\uD45C\uAC00 \uB4DC\uBB38\uB4DC\uBB38 \uC788\uC5B4\uC694.",h:.75,w:1.05,c:-.2,spd:-.5,peel:-1,mult:1,air:1.05,tol:-.15,zl:.8,gap:1.2,fill:["roller","small","mid","ramp","stair"],haz:[["tube"],["close"],["rush","runway"]],fin:["big","huge"],sky:[[.6,.75,.9],[.15,.4,.9],0,1.15],deep:[.004,.08,.1],mid:[.01,.2,.2],glow:[.2,.72,.55],light:[1.05,1.03,1],sun:16774112,land:"waikiki"},{id:"bondi",n:"\uBCF8\uB2E4\uC774 \uBE44\uCE58",loc:"\uD638\uC8FC \uC2DC\uB4DC\uB2C8",stars:2,lv:"\uBCF4\uD1B5",coin:1.4,need:5e3,prize:150,desc:"\uC544\uCE68 \uD587\uC0B4\uC758 \uBE44\uCE58 \uBE0C\uB808\uC774\uD06C. \uB2E4\uB978 \uC11C\uD37C\uC640 \uD574\uD30C\uB9AC\uB97C \uD53C\uD558\uC138\uC694.",h:1,w:1,c:0,spd:.5,peel:0,mult:1.1,tol:0,fill:["mid","steep","ramp","stair","small","chop"],haz:[["tube","twin"],["close"],["rush","gust"]],fin:["huge"],sky:[[1,.72,.55],[.3,.55,.95],.5,1.05],deep:[.005,.06,.07],mid:[.02,.13,.12],glow:[.32,.6,.42],light:[1.08,.98,.86],sun:16766888,land:"bondi"},{id:"uluwatu",n:"\uC6B8\uB8E8\uC640\uD22C",loc:"\uC778\uB3C4\uB124\uC2DC\uC544 \uBC1C\uB9AC",stars:3,lv:"\uB3C4\uC804",coin:1.8,need:8e3,prize:250,desc:"\uC808\uBCBD \uC544\uB798\uB85C \uAE38\uAC8C \uB2EC\uB9AC\uB294 \uB9AC\uD504 \uBE0C\uB808\uC774\uD06C. \uBC14\uC704\uC640 \uC720\uBAA9 \uC8FC\uC758.",h:1.12,w:1.02,c:.1,spd:1.5,peel:.4,mult:1.2,tol:.03,fill:["runway","mid","steep","big","stair","gust"],haz:[["twin","tube"],["close","gust"],["rush","runway"]],fin:["huge","mega"],sky:[[1.25,.6,.22],[.35,.45,.55],.8,1.1],deep:[.01,.06,.05],mid:[.03,.15,.09],glow:[.5,.66,.26],light:[1.1,.92,.74],sun:16758896,land:"uluwatu"},{id:"pipeline",n:"\uD30C\uC774\uD504\uB77C\uC778",loc:"\uD558\uC640\uC774 \uB178\uC2A4\uC1FC\uC5B4",stars:4,lv:"\uC5B4\uB824\uC6C0",coin:2.3,need:11e3,prize:400,desc:"\uBB35\uC9C1\uD55C \uBC30\uB7F4\uC758 \uC131\uC9C0. \uBC14\uC704\uC640 \uC11C\uD37C\uAC00 \uB9CE\uC544\uC694.",h:1.25,w:1.1,c:.3,spd:2,peel:.6,mult:1.3,tol:.06,zl:1.15,fill:["steep","runway","big","chop","gust"],haz:[["bowl","twin"],["tube","bowl"],["slab","rush"]],fin:["mega","huge"],sky:[[.55,.7,.85],[.08,.25,.7],.35,1.3],deep:[.002,.035,.12],mid:[0,.09,.22],glow:[.08,.5,.85],light:[1,1.02,1.08],sun:16777215,land:"pipeline"},{id:"teahupoo",n:"\uD2F0\uC544\uD6C4\uD478",loc:"\uD0C0\uD788\uD2F0",stars:5,lv:"\uB9E4\uC6B0 \uC5B4\uB824\uC6C0",coin:2.9,need:14e3,prize:600,desc:"\uB178\uC744 \uC18D \uAD34\uBB3C \uC2AC\uB7A9. \uAC70\uB300 \uBC30\uB7F4, \uBC14\uC704\uC640 \uC720\uBAA9.",h:1.42,w:1.18,c:.45,spd:2.8,peel:.8,mult:1.4,tol:.08,zl:1.25,gap:.95,fill:["steep","big","runway","gust","chop"],haz:[["mega","bowl"],["slab"],["surge","rush"]],fin:["huge","mega"],sky:[[1.3,.45,.2],[.45,.2,.45],.85,1.2],deep:[.005,.04,.07],mid:[.01,.12,.14],glow:[.2,.6,.55],light:[1.05,.8,.82],sun:16751232,land:"teahupoo"},{id:"nazare",n:"\uB098\uC790\uB808",loc:"\uD3EC\uB974\uD22C\uAC08",stars:6,lv:"\uC775\uC2A4\uD2B8\uB9BC",coin:3.6,need:17e3,prize:1e3,desc:"\uD3ED\uD48D \uC18D \uC9C0\uAD6C \uCD5C\uB300\uAE09 \uD30C\uB3C4. \uBC14\uC704\uC640 \uC794\uD574\uAC00 \uBE7D\uBE7D\uD574\uC694.",h:1.75,w:1.3,c:.1,spd:4,peel:1,mult:1.5,air:1.1,tol:.1,zl:1.3,gap:.9,fill:["big","chop","gust","runway","stair"],haz:[["surge"],["slab","close"],["mega","rush"]],fin:["huge"],sky:[[.34,.38,.43],[.07,.08,.11],.9,.3],deep:[.01,.025,.035],mid:[.04,.07,.08],glow:[.22,.32,.32],light:[.72,.78,.85],sun:12110044,land:"nazare",storm:.4}],Dd=i=>Ht.find(e=>e.id===i)||Ht[0]});function yb(i,e){let t=i.id+e;if(Nd[t])return Nd[t];let n=i0[e],s=Math.min(25,Math.max(4.5,n.H*i.h)),r=Math.min(22,n.W*i.w),o=n.peel>0?Math.max(.3,n.peel+i.peel*(n.rush?.7:.3)):n.peel;return Nd[t]={...n,H:s,W:r,C:Math.min(1,Math.max(0,n.C+(n.tube?i.c*.4:i.c))),peel:o,vb:n.vb+i.spd,vm:n.vm+i.spd*1.5,mult:Math.round(n.mult*i.mult*10)/10,air:n.air*(i.air||1)}}function Mb(i,e){let t=[];return()=>(t.length||(t=s0(e)),t.pop())}function r0(i,e=Ht[1],t){let n=Mb(e,e.fill),s=s0(e.haz.map(sl)),r=t||["warm",n(),s[0],n(),s[1],n(),s[2]||n(),sl(e.fin)];if(!t)for(let g=0;g<50;g++)r.push(g%2?sl(sl(e.haz)):n());let o=Math.floor(i/10)*10-100,a=i,c=[],l=[];r.forEach((g,x)=>{let m=yb(e,g),p=(m.len[0]+Math.random()*(m.len[1]-m.len[0]))*(m.gap?1:m.tube?.92:.8)+(Math.max(0,e.spd)+Math.max(0,i0[g].vb))*12,M={k:g,K:m,i:x,d0:x?a:o,d1:a+p,ph:Math.random()*6,sc:m.tube?1:x?.93+Math.random()*.14:1,dc:(Math.random()-.5)*.2};if(c.push(M),m.close){let[_,v]=m.zone||[100,16],C=Math.max(70,_*(e.gap||1));for(let E=a+80;E<a+p-40;E+=C+Math.random()*25)l.push({d0:E,d1:E+v*(e.zl||1)})}a+=p});let h=Math.min(4e3,Math.ceil((a-o)/10)),u=new Float32Array(h*4),d=(g,x)=>{let m=g.K,p=Math.min(1,Math.max(0,(x-g.d0)/(g.d1-g.d0))),M=1;return m.ramp&&(M*=m.ramp[0]+(m.ramp[1]-m.ramp[0])*p),m.osc&&(M*=1+m.osc[0]*Math.sin((x-g.d0)/m.osc[1]*6.283)),[Math.min(28,Math.max(4,m.H*g.sc*M*(1+.05*Math.sin(x/47+g.ph)))),m.tube?m.W:Math.min(23.5,m.W*(.5+.5*g.sc)*(.6+.4*M)*(1+.04*Math.sin(x/61+g.ph))),Math.min(1,Math.max(0,m.C+(m.tube?0:g.dc+.12*Math.sin(x/39+g.ph))))]},f=0;for(let g=0;g<h;g++){let x=o+g*10;for(;f<c.length-1&&x>=c[f].d1;)f++;let m=c[f],p=d(m,x),M=70,_=null,v=0;if(f>0&&x-m.d0<M/2?(_=c[f-1],v=.5-(x-m.d0)/M):f<c.length-1&&m.d1-x<M/2&&(_=c[f+1],v=.5-(m.d1-x)/M),_){let E=d(_,x),T=v*v*(3-2*v);p=p.map((A,b)=>A+(E[b]-A)*T)}let C=0;for(let E of l){let T=Math.max(E.d0-x,x-E.d1,0);C=Math.max(C,Math.min(1,1.2-T/14))}u[g*4]=p[0],u[g*4+1]=p[1],u[g*4+2]=p[2],u[g*4+3]=Math.max(0,C)}return _m(o,u,h),{secs:c,zones:l,at(g){for(let x of c)if(g<x.d1)return x;return c[c.length-1]}}}var i0,sl,s0,Nd,o0=an(()=>{Kr();il();i0={warm:{n:"\uC6CC\uBC0D\uC5C5 \uC6E8\uC774\uBE0C",tip:"\uD38C\uD551\uC73C\uB85C \uC18D\uB3C4\uB97C \uBAA8\uC73C\uC138\uC694",H:8.5,W:13,C:.45,len:[300,300],mult:1,air:1,vb:0,vm:0,peel:-5,obs:.6,tint:[1,1,1]},small:{n:"\uC794\uC794\uD55C \uD30C\uB3C4",tip:"\uC791\uACE0 \uC644\uB9CC\uD574\uC694 \xB7 \uCF54\uC778\uC774 \uB9CE\uC544\uC694",H:5.8,W:11,C:.15,len:[260,320],mult:.9,air:.95,vb:-.5,vm:-1.5,peel:-6,obs:.7,coins:1.5,tint:[1.1,1.25,.95]},mid:{n:"\uD074\uB9B0 \uC6E8\uC774\uBE0C",tip:"\uAE38\uAC8C \uD3BC\uCCD0\uC9C4 \uAE54\uB054\uD55C \uBCBD",H:9,W:13,C:.45,len:[260,340],mult:1,air:1,vb:0,vm:0,peel:-3,obs:1,tint:[1,1,1]},steep:{n:"\uC6E8\uC9C0 \uC6E8\uC774\uBE0C",tip:"\uAC00\uD30C\uB978 \uBCBD \xB7 \uC5D0\uC5B4\uAC00 \uB192\uC544\uC838\uC694",H:9.5,W:11,C:.85,len:[240,300],mult:1.15,air:1.2,vb:.5,vm:1,peel:-1,obs:.8,tint:[.9,1.1,1.1]},big:{n:"\uBE45 \uC6E8\uC774\uBE0C",tip:"\uBE60\uB974\uACE0 \uD070 \uD30C\uB3C4 \xB7 \uC810\uC218 x1.3",H:13.5,W:17.5,C:.5,len:[320,380],mult:1.3,air:1.2,vb:2,vm:4,peel:0,obs:.9,tint:[.8,.85,1.15]},tube:{n:"\uD29C\uBE0C \uAD6C\uAC04",tip:"\uD30C\uB3C4 \uC544\uB798\uCABD \uC808\uBC18\uC5D0\uC11C \uBC84\uD2F0\uC138\uC694!",H:11,W:15,C:.8,len:[230,270],mult:1.2,air:1,vb:1,vm:1,peel:0,obs:0,tube:1,tint:[.85,1.25,.95]},rush:{n:"\uCD94\uACA9 \uAD6C\uAC04",tip:"\uD770 \uBB3C\uC0B4\uC774 \uCAD3\uC544\uC640\uC694! \uD38C\uD551!",H:9,W:12,C:.65,len:[280,330],mult:1.25,air:1,vb:0,vm:1.5,peel:2.2,obs:.5,rush:1,tint:[.95,1.05,1.05]},close:{n:"\uD074\uB85C\uC988\uC544\uC6C3 \uAD6C\uAC04",tip:"\uC55E\uC5D0\uC11C \uBB34\uB108\uC9C0\uB294 \uD30C\uB3C4\uB97C \uB6F0\uC5B4\uB118\uC73C\uC138\uC694",H:8.5,W:13,C:.4,len:[340,400],mult:1.15,air:1,vb:0,vm:.5,peel:-2,obs:.3,close:1,tint:[1.1,1.05,1]},huge:{n:"\uBAAC\uC2A4\uD130 \uC138\uD2B8!!",tip:"\uC624\uB298\uC758 \uCD5C\uB300 \uD30C\uB3C4 \xB7 \uC810\uC218 x1.6",H:19,W:22,C:.55,len:[440,480],mult:1.6,air:1.4,vb:3.5,vm:7,peel:1.5,obs:.7,huge:1,tint:[.7,.8,1.25]},roller:{n:"\uB871\uBCF4\uB4DC \uB864\uB7EC",tip:"\uAE38\uACE0 \uB290\uAE0B\uD55C \uD30C\uB3C4 \xB7 \uCF54\uC778\uC774 \uB9CE\uC544\uC694",H:6.8,W:15,C:.1,len:[240,300],mult:.95,air:1,vb:-.5,vm:-.5,peel:-6,obs:.4,coins:1.6,lip:10,tint:[1.15,1.25,.9]},ramp:{n:"A\uD504\uB808\uC784 \uB7A8\uD504",tip:"\uC810\uC810 \uCEE4\uC9C0\uB294 \uC810\uD504\uB300 \xB7 \uC5D0\uC5B4\uAC00 \uAE38\uC5B4\uC838\uC694",H:9,W:13,C:.6,ramp:[.7,1.4],len:[220,270],mult:1.15,air:1.45,vb:1.5,vm:2,peel:-3,obs:.3,cd:.5,tint:[1.1,1.05,1.1]},stair:{n:"\uB864\uB7EC\uCF54\uC2A4\uD130 \uC138\uD2B8",tip:"\uD070 \uBD09\uC6B0\uB9AC\uC640 \uACE8\uC9DC\uAE30\uAC00 \uBC88\uAC08\uC544 \uC640\uC694",H:10,W:14,C:.5,osc:[.3,110],len:[300,360],mult:1.2,air:1.15,vb:1,vm:2,peel:-1,obs:.6,tint:[.95,1.15,1.05]},runway:{n:"\uB7EC\uB108\uC6E8\uC774 \uAD6C\uAC04",tip:"\uC606\uC73C\uB85C \uBE60\uB974\uAC8C \uB2EC\uB9AC\uB294 \uBCBD \xB7 \uD480\uC2A4\uD53C\uB4DC!",H:10,W:12,C:.7,len:[280,340],mult:1.25,air:1.1,vb:4,vm:5,peel:1.2,obs:.4,lip:26,coins:1.3,tint:[.85,1.1,1.2]},chop:{n:"\uBC14\uB78C \uCC98\uD53C",tip:"\uAC70\uCE5C \uBB3C\uACB0\uC774 \uBCF4\uB4DC\uB97C \uD754\uB4E4\uC5B4\uC694 \xB7 \uADE0\uD615!",H:9.5,W:14,C:.4,osc:[.1,45],len:[240,300],mult:1.3,air:1,vb:.5,vm:1,peel:-1,obs:.7,chop:1,tint:[1.05,.95,.95]},gust:{n:"\uB3CC\uD48D \uD384\uC2A4",tip:"\uBE68\uB77C\uC84C\uB2E4 \uB290\uB824\uC838\uC694 \xB7 \uB9AC\uB4EC \uD0C0\uAE30!",H:10.5,W:14,C:.6,osc:[.15,80],len:[280,330],mult:1.3,air:1.15,vb:1.5,vm:2.5,peel:.6,gust:2.2,obs:.6,tint:[1.1,1,1.15]},bowl:{n:"\uBCF4\uC6B8 \uBC30\uB7F4",tip:"\uC9E7\uACE0 \uBB35\uC9C1\uD55C \uBC30\uB7F4 \xB7 \uC810\uC218 x1.4",H:12.5,W:16,C:.95,len:[200,230],mult:1.4,air:1,vb:1.5,vm:2.5,peel:0,obs:0,tube:1,sway:1.5,tint:[.8,1.3,1.1]},twin:{n:"\uD2B8\uC708 \uBC30\uB7F4",tip:"\uD29C\uBE0C\uAC00 \uB450 \uBC88 \uC5F0\uB2EC\uC544 \uC5F4\uB824\uC694!",H:11,W:15,C:.8,len:[420,440],mult:1.25,air:1.1,vb:1,vm:1.5,peel:0,obs:0,tube:1,gap:1,tint:[.9,1.2,1.2]},mega:{n:"\uBA54\uAC00 \uBC30\uB7F4!!",tip:"\uAC70\uB300\uD55C \uB3D9\uAD74 \uD29C\uBE0C \xB7 \uC810\uC218 x1.6",H:16,W:20,C:.85,len:[280,320],mult:1.6,air:1.2,vb:2.5,vm:4,peel:0,obs:0,tube:1,huge:1,sway:2,tint:[.7,1.1,1.25]},slab:{n:"\uB354\uBE14\uC5C5 \uC2AC\uB7A9",tip:"\uB113\uC740 \uD074\uB85C\uC988\uC544\uC6C3\uC774 \uC5F0\uB2EC\uC544 \uBB34\uB108\uC838\uC694",H:12,W:14,C:.9,len:[330,380],mult:1.4,air:1.2,vb:1.5,vm:3,peel:.5,obs:.3,close:1,zone:[85,24],tint:[.85,.9,1.05]},surge:{n:"\uD3ED\uD48D \uC11C\uC9C0",tip:"\uC810\uC810 \uBD88\uC5B4\uB098\uB294 \uD30C\uB3C4\uC640 \uAC70\uC13C \uCD94\uACA9!",H:13,W:17,C:.6,ramp:[.8,1.35],len:[320,370],mult:1.45,air:1.25,vb:2.5,vm:5,peel:2.6,obs:.6,rush:1,gust:.8,tint:[.8,.9,1.1]}},sl=i=>i[Math.floor(Math.random()*i.length)],s0=i=>{i=[...i];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i},Nd={}});function a0(i){let e=null;for(let t of Fd){let n=t.seq.length;if(i.length<n)continue;let s=i.slice(-n);t.seq.every((r,o)=>r===s[o]||r==="air"&&bb.has(s[o]))&&(!e||t.p>e.p)&&(e=t)}return e}var Jo,rl,sn,Vs,Ud,ki,Fd,bb,Od=an(()=>{Jo=Math.PI*2,rl=i=>i*i*(3-2*i),sn=i=>Math.min(1,Math.sin(Math.PI*Math.min(1,Math.max(0,i)))*1.8),Vs={spin:{n:"360 \uC2A4\uD540",tail:"\uC2A4\uD540",fam:"spin",t:.55,p:100,pose:"spin",spin:1,rot:(i,e)=>[0,e.ang,.12*sn(i)],how:"\u2190"},spinL:{n:"\uBC31\uC0AC\uC774\uB4DC 360",tail:"\uBC31\uC0AC\uC774\uB4DC",fam:"spin",t:.55,p:110,pose:"spin",spin:-1,rot:(i,e)=>[0,-e.ang,0],how:"\u2192"},flip:{n:"\uBC31\uD50C\uB9BD",fam:"flip",t:.78,p:180,pose:"flip",rot:i=>[rl(i)*Jo,0,0],how:"\u2191"},fflip:{n:"\uD504\uB860\uD2B8\uD50C\uB9BD",fam:"flip",t:.78,p:180,pose:"tuck",rot:i=>[-rl(i)*Jo,0,0],how:"\u2197"},rodeo:{n:"\uB85C\uB370\uC624 \uD50C\uB9BD",fam:"flip",t:.85,p:240,pose:"grab",rot:i=>{let e=rl(i);return[e*Jo,e*Jo,.5*sn(i)]},how:"\u2196"},oop:{n:"\uC54C\uB9AC\uC6C1",fam:"spec",t:.6,p:130,pose:"tall",rot:i=>[.35*sn(i),-rl(i)*Jo,.45*sn(i)],how:"\u2199"},superman:{n:"\uC288\uD37C\uB9E8",fam:"spec",t:.72,p:200,pose:"super",super:1,safe:1,rot:i=>[-.25*sn(i),.35*sn(i),0],how:"\uC81C\uC790\uB9AC \uAFB9"},shove:{n:"\uC1FC\uBE57",fam:"spec",t:.5,p:110,pose:"hop",board:1,rot:()=>[0,0,0],how:"\uD1A1"},grab:{n:"\uC778\uB514 \uADF8\uB7A9",fam:"grab",t:.5,p:80,pose:"grab",safe:1,rot:i=>[.1*sn(i),0,.25*sn(i)],how:"\u2193"},mute:{n:"\uBBA4\uD2B8 \uADF8\uB7A9",fam:"grab",t:.5,p:85,pose:"mute",safe:1,rot:i=>[-.25*sn(i),.3*sn(i),.15*sn(i)],how:""},method:{n:"\uBA54\uC18C\uB4DC \uADF8\uB7A9",fam:"grab",t:.58,p:110,pose:"method",safe:1,rot:i=>[.15*sn(i),-.4*sn(i),-.95*sn(i)],how:"\u2198"},christ:{n:"\uBC31 \uC544\uCE58 \uC5D0\uC5B4",fam:"grab",t:.58,p:110,pose:"spread",safe:1,rot:i=>[.3*sn(i),0,-.2*sn(i)],how:""}},Ud={spin:["spin","spinL"],flip:["flip","fflip","rodeo"],spec:["superman","oop","shove"],grab:["grab","method","mute","christ"]},ki={snap:{n:"\uC2A4\uB0C5",fam:"top",t:.7,p:70,pose:"snap"},floater:{n:"\uD50C\uB85C\uD130",fam:"top",t:1.3,p:90,pose:"float"},cutback:{n:"\uCEF7\uBC31",fam:"turn",t:1.1,p:75,pose:"carve"},roundhouse:{n:"\uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 \uCEF7\uBC31",fam:"turn",t:1.3,p:100,pose:"carve"},layback:{n:"\uB808\uC774\uBC31",fam:"top",t:.9,p:90,pose:"layback"},slide:{n:"360 \uC2AC\uB77C\uC774\uB4DC",fam:"turn",t:.85,p:85,pose:"grab"},soul:{n:"\uC18C\uC6B8 \uC544\uCE58",fam:"style",t:1,p:60,pose:"soul"},carve:{n:"\uD30C\uC6CC \uCE74\uBE59",fam:"turn",p:45},reentry:{n:"\uB9AC\uC5D4\uD2B8\uB9AC",fam:"top",p:55},bottom:{n:"\uBC14\uD140 \uD134",fam:"basic",p:25},topturn:{n:"\uD0D1 \uD134",fam:"basic",p:25},tube:{n:"\uD29C\uBE0C \uB77C\uC774\uB4DC",fam:"tube",p:0},deep:{n:"\uB525 \uD29C\uBE0C",fam:"tube",p:0},leap:{n:"\uD074\uB85C\uC988\uC544\uC6C3 \uB3CC\uD30C",fam:"top",p:90},escape:{n:"\uCD94\uACA9 \uD0C8\uCD9C",fam:"style",p:80}},Fd=[{n:"\uC11C\uD551 \uAD50\uACFC\uC11C",seq:["turn","top"],p:60},{n:"\uCE74\uBE59 \uD22C \uC5D0\uC5B4",seq:["turn","spin"],p:70},{n:"\uC2A4\uB0C5 \uD22C \uD50C\uB9BD",seq:["top","flip"],p:90},{n:"\uD2B8\uC704\uC2A4\uD130",seq:["spin","flip"],p:90},{n:"\uC2A4\uD0C0\uC77C\uB9AC\uC2DC",seq:["flip","grab"],p:80},{n:"\uC11C\uCEE4\uC2A4 \uC1FC",seq:["spec","flip"],p:100},{n:"\uB354\uBE14 \uB864",seq:["flip","flip"],p:110},{n:"\uD29C\uBE0C \uD0C8\uCD9C \uC1FC",seq:["tube","air"],p:160},{n:"\uCEF7\uBC31 \uD22C \uD29C\uBE0C",seq:["turn","tube"],p:120},{n:"\uADF8\uB79C\uB4DC \uB77C\uC778",seq:["turn","top","air"],p:180},{n:"\uC62C\uC2A4\uD0C0",seq:["spin","flip","grab"],p:220},{n:"\uC62C\uB77C\uC6B4\uB354",seq:["grab","spin","spec"],p:200},{n:"\uD398\uC774\uC2A4 \uB9C8\uC2A4\uD130",seq:["turn","top","style"],p:140}],bb=new Set(["spin","flip","spec","grab"])});var Sb,Vt,c0,l0,Pt,mt,Vi,Rt,zi,$o,wb,Hi,h0,jo,ms,$r,Qo,u0,Eb,Tb,ol,d0=an(()=>{hi();Kr();Cd();Yu();Ld();o0();il();Wc();Od();Sb=10,Vt={drain:1.6,ramp:80,hard:.08,air:.032,move:.022,combo:.014,tube:2.6,sweet:1.3,pick:15,strike:15,fall:20,sloppy:8,near:1.5,over:4},c0=i=>At*(.55+.16*Math.sin(i/110)),l0=At*.13,Pt=(i,e,t)=>Math.max(e,Math.min(t,i)),mt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Vi=i=>(i=Pt(i,0,1),i*i*(3-2*i)),Rt=i=>Math.sin(Math.PI*Pt(i,0,1)),zi=At*.9,$o=1.5,wb=At*.52,Hi=Math.PI*2,h0=new Ne,jo=new I,ms=new I,$r=new I,Qo=new en,u0=.34,Eb={snap:(i,e)=>({s:i.s0+(Math.min(zi,i.s0+2)-i.s0)*(e<.35?Vi(e/.35):1-1.9*Vi((e-.35)/.65)),yaw:e<.3?.5:e<.55?.5-2.4*Vi((e-.3)/.25):-1.9*(1-Vi((e-.55)/.45)),roll:.4*Rt(e),adv:.8}),layback:(i,e)=>({s:i.s0+1.2*Rt(e)-2*e,yaw:-1.5*Rt(e),roll:-.5*Rt(e),pitch:.2*Rt(e),adv:.8}),floater:(i,e)=>({s:i.s0+(Math.max(i.s0,Math.min(zi,i.s0+4))-i.s0)*Math.min(1,1.6*Rt(e))-1.5*e,yaw:.7*Math.min(1,2*Rt(e)),lift:.35*Rt(e),adv:1}),cutback:(i,e)=>({s:i.s0+i.dir*3.2*Rt(e)*1+(e>.5?-i.dir*1.5*Rt((e-.5)*2):0),yaw:-i.dir*2.2*Rt(e),roll:.45*Rt(e),adv:1-.9*Rt(e)}),roundhouse:(i,e)=>({s:i.s0+3.5*Math.sin(e*Hi),yaw:-2.5*Rt(e*1.25)+(e>.8?.6*Rt((e-.8)*5):0),roll:-.45*Rt(e),adv:1-1*Rt(e)}),slide:(i,e)=>({s:i.s0-1.2*e,yaw:Hi*Vi(e),roll:.15*Rt(e),adv:.9}),soul:(i,e)=>({s:i.s0+.5*Rt(e),yaw:.15*Math.sin(e*Hi),roll:0,adv:1})},Tb={high:["snap","floater","layback"],mid:["cutback","slide"],low:["roundhouse","soul"]},ol=class{constructor(e,t){this.w=e,this.ui=t,this.root=new ot,this.pivot=new ot,this.rig=new ot,this.root.add(this.pivot),this.pivot.add(this.rig),this.pivot.position.y=.6,this.rig.position.y=-.6,e.scene.add(this.root),this.root.visible=!1,this.lane=new Gc(c0,l0),e.scene.add(this.lane.mesh),this.items=[],this.input=0,this.cam=new I,this.look=new I,this.d=0,this.tint=new I(1,1,1),this.P={}}start(e,t,n){this.ch=e;let s=e.st;this.vB0=this.vBase=12+s.spd*.35,this.vM0=this.vMax=21+s.spd*.7,this.turn=2.3+s.turn*.17,this.trickK=1.3-s.trick*.05,this.tol=.8-s.bal*.035,this.surfer&&this.rig.remove(this.surfer.group),this.board&&this.rig.remove(this.board),this.surfer=t,t.setCostume(n),t.setSilhouette(0),t.group.visible=!0,this.board=Kc([e.color,n.c[1],"#9aa6b2"]),this.rig.add(this.board,t.group),t.group.position.set(0,.03,0),t.group.rotation.set(0,Math.PI/2,0),t.group.scale.setScalar(1.08),this.spot=this.spot||Ht[1];let r=this.spot;this.tol=Pt(this.tol+r.tol,.3,.95),this.strikes=0,this.gustK=0,Object.assign(this,{wob:0,hurtT:0,sting:0,dodges:0,hinted:{},lastObs:"",obsWarn:null,energy:100,enGain:0,enFlash:0,sweet:0,inSweet:!1,enWarn:!1,nextEn:this.d+450+Math.random()*300}),this.course=r0(this.d,r,this.force),this.d0=this.d,this.sec=this.course.secs[0],this.sample(this.d),this.tint.set(...this.sec.K.tint),Object.assign(this,{s:At*.45,a:-.2,av:0,v:this.vBase+2,lean:0,crouch:.3,state:"ride",time:0,score:0,combo:1,comboT:0,maxCombo:1,tricks:0,coins:0,steer:0,shake:0,dip:0,air:null,trick:null,poseW:0,poseK:"grab",lastDir:0,trav:0,nextSpawn:this.d+90,nextObs:this.d+200,brk:16,chainN:0,safe:0,airCD:.5,wipeT:0,ended:!1,pemit:0,cemit:0,fov:0,slow:1,reason:"",used:{},seen:new Set,chain:[],fams:[],bestChain:0,maxTrick:"",maxTrickP:0,moves:0,move:null,moveCD:0,cycle:{},hold:null,yawOff:0,tubeK:0,tubeT:0,inTube:!1,tubeBest:0,chase:0,caught:0,rushOn:!1,warned:-1,chaseV:0,brkV:16,turnS:At*.45,maxS:0,lipX:16,lipShift:12,comboUsed:{}}),this.pivot.rotation.set(0,0,0);for(let o of this.items)this.w.props.put(o.o);this.items=[],this.w.spray.clear(),this.w.wake.clear(),this.root.visible=!0,this.place(1,!0),this.updateCam(1,!0)}get strikeCost(){return Vt.strike+Math.max(0,this.spot.stars-2)*3}strike(){let e=this.strikeCost;return this.strikes++,this.knock(e,"\uD770 \uBB3C\uC0B4\uC5D0 \uB9C8\uC9C0\uB9C9 \uD798\uC744 \uC783\uC5C8\uC5B4\uC694"),"-"+e+"\u26A1"}knock(e,t){return this.hurt(e),this.wob=Math.max(this.wob,Math.min(1.4,.6+e/25)),this.hurtT=.6,this.energy<=0?(this.wipe(t),!0):!1}get drain(){let e=this.time/Vt.ramp;return Vt.drain*(1+Vt.hard*(this.spot.stars-1))*(1+.5*e+.5*e*e)}get sweetC(){return c0(this.d)}refill(e,t=!0){if(e*=1+.04*(this.combo-1),e<=0)return 0;let n=Math.min(100-this.energy,e);return this.energy+=n,this.enGain+=n,t&&e>=1&&(this.enFlash=.5,this.ui.energy&&this.ui.energy(Math.round(e))),n}hurt(e){this.energy=Math.max(0,this.energy-e),this.enFlash=0,this.ui.energy&&this.ui.energy(-e)}updateEnergy(e){if(this.enFlash-=e,this.hurtT-=e,this.wob=Math.max(0,this.wob-e*1.3),this.sting>0){let t=Math.min(e,this.sting);this.sting-=t,this.enLock||(this.energy=Math.max(0,this.energy-2.5*t))}this.enLock||(this.energy=Math.max(0,this.energy-this.drain*e*(this.state==="air"?.6:1))),this.inTube&&this.refill(Vt.tube*e*(this.stall>0?1.4:1)/(1+Math.max(0,this.spot.stars-2)*.15),!1),this.inSweet=this.state==="ride"&&this.tubeK<.3&&Math.abs(this.s-this.sweetC)<l0&&this.v>this.vBase+2,this.inSweet&&(this.sweet+=e,this.refill(Vt.sweet*e,!1)),this.energy<25&&!this.enWarn?(this.enWarn=!0,et.section(1),this.ui.hint("\uC5D0\uB108\uC9C0 \uBD80\uC871! \uD2B8\uB9AD\xB7\uD29C\uBE0C\uB85C \uCDA9\uC804\uD558\uC138\uC694",2400)):this.energy>40&&(this.enWarn=!1)}stop(){this.root.visible=!1,this.lane.mesh.visible=!1;for(let e of this.items)this.w.props.put(e.o);this.items=[]}sample(e){let t=Fi(e,this.P);dn.H=t.H,dn.W=t.W,dn.C=t.C,this.foam=t.F}get comboMax(){return 6+this.ch.st.bal*.15}get statK(){return this.ch.st.trick*.05+.65}dropCombo(){this.combo=1,this.comboT=0,this.chainN=0,this.chain=[],this.fams=[]}freshness(e){let t=this.used[e]||0;return[1,.65,.45,.3][Math.min(3,Math.ceil(t-.25)<0?0:Math.ceil(t-.25))]}bank(e,t,n="",s=1,r=this.combo){let o=this.combo,a=Math.round(e*r*this.sec.K.mult*u0);if(this.score+=a,s&&(this.chainN+=s,(this.chainN>=2||this.combo<2)&&(this.chainN=0,this.combo=Math.min(Sb,this.combo+1)),this.comboT=this.comboMax,this.maxCombo=Math.max(this.maxCombo,this.combo)),s&&this.ui.cut){let c=[10,8,5].find(l=>o<l&&this.combo>=l);c&&this.ui.cut("combo","COMBO x"+this.combo,c>=8?"\uBA48\uCD9C \uC218 \uC5C6\uC5B4!":"\uD750\uB984 \uD0D4\uB2E4!",1)}return t&&this.ui.pop(t,e?"+"+a.toLocaleString():"",n),a}record(e,t,n,s,r=!0){let o=this.freshness(e),a=!this.seen.has(e),c=s*this.statK*o*(a?1.25:1),l=a?"NEW":o<1?"\uBC18\uBCF5 -"+Math.round((1-o)*100)+"%":"";return c*=1+.05*Math.min(6,this.chain.length),r&&this.commit({id:e,name:t,fam:n,f:o}),{id:e,name:t,fam:n,f:o,v:c,tag:l,isNew:a}}commit(e){this.used[e.id]=Math.min(4,(this.used[e.id]||0)+1),this.seen.add(e.id),e.fam!=="basic"&&(this.chain.push(e.name),this.fams.push(e.fam),this.chain.length>12&&(this.chain.shift(),this.fams.shift()))}named(){let e=a0(this.fams);if(!e)return 0;let t=this.comboUsed[e.n]||0;this.comboUsed[e.n]=t+1,this.fams=[];let n=this.bank(e.p*(t>1?.5:1),"","",0);return this.ui.cut&&t<1&&this.ui.cut("combo","SKILL COMBO",e.n,2),this.ui.pop(e.n+"!","\uCF64\uBCF4 +"+n.toLocaleString(),"combo"),et.combo(),this.refill(e.p*(t>1?.5:1)*Vt.combo),n}award(e,t,n="",s=1,r){let o=ki[e],a=this.record(e,r||o.n,o.fam,t??o.p),c=a.f<.5?(this.comboT=Math.max(this.comboT,2.5),0):s,l=this.bank(a.v,a.name,n,c);return a.tag&&o.fam!=="basic"&&this.ui.tag(a.tag,a.isNew),l>this.maxTrickP&&o.fam!=="basic"&&(this.maxTrickP=l,this.maxTrick=a.name),o.fam!=="basic"&&(this.moves++,o.fam!=="tube"&&this.refill((t??o.p)*a.f*Vt.move),this.named()),l}get canAir(){return this.state==="ride"&&this.tubeK<.3&&this.s>At*.45&&this.v>this.vBase+4&&this.airCD<=0}jump(){if(!(this.state!=="ride"||this.airCD>0)){if(this.tubeK>=.3){this.ui.hint("\uD29C\uBE0C \uC548\uC5D0\uC11C\uB294 \uC810\uD504\uD560 \uC218 \uC5C6\uC5B4\uC694");return}if(!this.canAir){this.ui.hint(this.v<=this.vBase+4?"\uC18D\uB3C4\uAC00 \uBD80\uC871\uD574\uC694! \uC704\uC544\uB798\uB85C \uD38C\uD551\uD558\uC138\uC694":"\uD30C\uB3C4 \uC704\uCABD\uC5D0\uC11C \uC810\uD504\uD560 \uC218 \uC788\uC5B4\uC694");return}this.launch(.9)}}launch(e){let t=this.surfPos(new I),n=Pt((this.v-this.vBase)/(this.vMax-this.vBase),0,1),s=At*.5,r=Pn(s),o=Ot(r)+.05,a=Pt((this.s-At*.45)/(zi-At*.45),0,1),c=a*a*(3-2*a),l=((1.6+.75*n)*e+(this.ch.st.trick-7)*.04)*this.sec.K.air*(.8+.42*c),h=Math.max(6.5,8*(2.2+1.6*n)*Math.pow(this.sec.K.air,1.5)/(l*l)),u=(o-t.y+.5*h*l*l)/l;this.air={t:0,T:l,g:h,vy:u,x0:t.x,y0:t.y,x1:r,y1:o,landS:s,pts:0,n:0,list:[],h:c},this.move=null,this.state="air",this.trick=null,this.hold=null,this.yawOff=0;let d=(.2+3.6*c)*(.65+.35*n);this.v=Math.min(this.vMax+2,Math.max(this.vBase+.5,this.v-(this.v-this.vBase)*.45)+d),this.dropBoost=c,this.boostT=0,this.boostFx=.35+.65*c,this.w.spray.burst(t,70+Math.round(60*c),5+2*c,-this.v*.4),et.launch(),c>.25&&et.boost&&et.boost(c),this.ui.air(!0),this.ui.boost&&this.ui.boost(c,d)}nextOf(e){let t=Ud[e],n=t[0],s=1e9,r=this.cycle[e]||0;return t.forEach((o,a)=>{let c=(this.used[o]||0)+(this.air?this.air.list.filter(l=>l.base===o).length:0)+(a-r+t.length)%t.length*.01;c<s&&(s=c,n=o)}),n}press(e){return this.doTrick(this.nextOf(e),!0)}release(){this.hold=null,this.trick&&(this.trick.held=!1)}doTrick(e,t=!1){if(this.state!=="air")return!1;let n=Vs[e];if(this.trick)return this.air.queue=e,this.hold=t?e:null,!1;let s=Ud[n.fam];s&&(this.cycle[n.fam]=(s.indexOf(e)+1)%s.length);let r=n.t*this.trickK;return this.trick={k:e,kind:n.safe?"grab":n.fam,def:n,t:0,dur:r,dur0:r,held:t,deg:n.spin?360:0,ang:0,seg0:0,segT:r,extra:0,name:n.n},this.hold=t?e:null,et.trick(),this.ui.live(n.n),!0}risk(e){let t=Vs[e];if(t.safe||!this.air)return!1;let n=this.trick?this.trick.dur-this.trick.t:0;return t.t*this.trickK*this.tol>this.air.T-this.air.t-n}trickProg(){let e=this.trick;return e.def.spin?(e.t-e.seg0)/e.segT:Math.min(1,e.t/e.dur0)}stepTrick(e){let t=this.trick,n=this.air,s=n.T-n.t;if(t.t+=e,this.poseK=t.def.pose,t.def.spin){if(t.held&&t.deg<900&&t.t-t.seg0>t.segT*.6&&!t.ext){let a=.24*this.trickK,c=t.dur-t.t;s>c+a*.8+.05&&(t.ext=!0,t.deg+=180,t.dur+=a,t.name=t.def.tail==="\uC2A4\uD540"?t.deg+" \uC2A4\uD540":"\uBC31\uC0AC\uC774\uB4DC "+t.deg,et.trick(),this.ui.live(t.name))}t.ext&&t.t>=t.seg0+t.segT&&(t.a0=(t.a0||0)+(t.segA||Hi),t.seg0+=t.segT,t.segT=.24*this.trickK,t.segA=Math.PI,t.ext=!1);let r=Pt((t.t-t.seg0)/t.segT,0,1),o=t.ext||t.a0?r:.5*r+.5*Vi(r);t.ang=(t.a0||0)+(t.segA||Hi)*o,t.ang=Math.min(t.ang,t.deg/360*Hi)}else t.def.safe&&t.held&&t.extra<.7&&s>.3&&t.t>t.dur0*.5&&(t.t-=e,t.extra+=e,t.extra>.35&&!t.long&&(t.long=!0,t.name="\uB871 "+t.def.n,this.ui.live(t.name)));t.t>=t.dur&&this.finishTrick()}trickF(){let e=this.trick;return Pt(e.t/(e.def.spin?e.dur:e.dur0),0,1)}finishTrick(){let e=this.trick,t=this.air;t.n++;let n=e.def.spin?(e.deg-360)/180:0,s=e.def.p*(1+.55*n)*(e.long?1.4:1),r=e.def.spin?e.k+e.deg:e.k,o=this.record(r,e.name,e.def.fam,s*(1+.2*(t.n-1)),!1);o.base=e.k,o.en=s*o.f;let a=t.list.filter(l=>l.id===r).length;a&&(o.v*=.65/o.f*Math.min(o.f,1)*(a>1?.7:1),o.tag="\uBC18\uBCF5",o.isNew=!1),o.isNew&&this.seen.add(r),t.list.push(o),this.trick=null,this.ui.live(""),e.def.spin&&e.deg/180%2&&(this.yawOff=(this.yawOff+Math.PI)%Hi),this.ui.pop(e.name,"","tk"),o.tag&&this.ui.tag(o.tag,o.isNew);let c=t.queue;t.queue=null,c&&this.doTrick(c,this.hold===c)}land(){let e=this.air;if(this.ui.live(""),this.trick){let n=this.trickProg();this.trick.kind!=="grab"&&n>.12&&n<this.tol?(e.fail=!0,e.n=0,e.list=[]):n>=this.tol&&(this.trick.kind!=="grab"&&n<.95&&n-this.tol<.1&&(e.sloppy=!0),this.finishTrick())}this.trick=null,e.queue=null,this.air=null,this.hold=null,this.ui.live(""),this.state="ride",this.s=e.landS,this.a=-.45,this.av=0,this.airCD=2.2*(this.sec.K.cd||1),this.safe=1.2,this.crouch=1,this.dip=1,this.shake=.6,this.lastDir=-1,this.trav=0,this.turnS=this.s,this.maxS=this.s,this.pivot.rotation.set(0,this.yawOff,0),this.board.rotation.set(0,0,0),this.board.position.set(0,0,0),this.surfer.group.position.set(0,.03,0),this.v=Math.min(this.vMax+1.5*(e.h||0),this.v+Math.min(3,e.n)+2.2*(e.h||0)),this.boostT=2.6*(e.h||0),(e.h||0)>.3&&(this.boostFx=.3+.7*e.h,et.boost&&et.boost(e.h*.7));let t=this.surfPos(new I);if(this.w.spray.burst(t,130,6.5,-this.v*.5),et.land(),this.ui.air(!1),this.tricks+=e.n,!(e.fail&&(this.dropCombo(),this.v=this.vBase,et.wipe(),this.shake=1,this.ui.pop("\uCC29\uC9C0 \uC2E4\uD328!","-"+Vt.fall+"\u26A1","bad"),this.knock(Vt.fall,"\uCC29\uC9C0 \uC2E4\uD328\uB85C \uD798\uC744 \uB2E4 \uC37C\uC5B4\uC694")))){if(e.sloppy&&(this.hurt(Vt.sloppy),this.v=Math.max(this.vBase,this.v-2)),e.n){et.good(this.combo);let n=0;this.refill(e.list.reduce((o,a,c)=>o+a.en*(1+.15*c),0)*Vt.air*(e.sloppy?.5:1));for(let o of e.list){this.commit(o);let a=this.bank(o.v,"","",o.f<.5?.5:e.n>1?1:2);this.comboT=this.comboMax,n+=a,a>this.maxTrickP&&(this.maxTrickP=a,this.maxTrick=o.name)}if(n+=this.bank(e.T*40,"","",0),this.bestChain=Math.max(this.bestChain,e.n),this.ui.pop(e.sloppy?"\uBD88\uC548\uC815\uD55C \uCC29\uC9C0":e.n>1?e.list.slice(-3).map(o=>o.name).join(" \u2192 "):e.list[0].name+" \uCC29\uC9C0!","+"+n.toLocaleString(),"big"),!e.sloppy&&this.ui.cut){let o=e.list.reduce((a,c)=>a+c.en,0);(e.n>1||o>=180)&&this.ui.cut("trick",e.n>1||o>=300?"INSANE AIR!":"BIG AIR!",e.n>1?e.n+"\uC5F0\uC18D \uD2B8\uB9AD":e.list[0].name,o>=300?3:2)}let s=this.fams.slice(),r=!1;for(let o=s.length;o>s.length-e.n&&o>0&&!r;o--)this.fams=s.slice(0,o),this.named()&&(r=!0);r||(this.fams=s)}else e.fail||this.bank(e.T*40,"\uD074\uB9B0 \uC5D0\uC5B4","",1);e.over&&!e.fail&&(e.n?(this.dodges++,this.refill(Vt.over*e.over/(1+.04*(this.combo-1))),this.bank(120*e.over,"\uC810\uD504 \uD68C\uD53C!"+(e.over>1?" x"+e.over:""),"combo",1)):this.bank(50,"\uC810\uD504 \uD68C\uD53C","",.5))}}wipe(e){if(this.state==="wipe"||this.ended)return;this.state="wipe",this.reason=e,this.wipeT=0,this.trick=null,this.air=null,this.move=null,this.hold=null,this.inTube=!1,this.pivot.rotation.set(0,0,0),this.board.rotation.set(0,0,0);let t=this.root.position;this.w.spray.burst(t,220,8),this.shake=1,et.wipe(),this.energy=0,this.inSweet=!1,this.lane.mesh.visible=!1,this.obsWarn=null,this.ui.live(""),this.ui.air(!1),this.ui.wipe(e)}surfPos(e){let t=Pn(this.s);return e.set(t,Ot(t)+.04,0)}zoneAhead(e){return this.course.zones.find(t=>!t.done&&t.d1>this.d&&t.d0-this.d<e)}get nextMove(){if(this.zoneAhead(this.v*.9))return"floater";if(this.tubeK>.3)return"stall";let e=this.s>At*.62?"high":this.s>At*.33?"mid":"low",t=Tb[e],n=t[0];for(let s of t)(this.used[s]||0)<(this.used[n]||0)-.01&&(n=s);return n}get canMove(){return this.state==="ride"&&!this.move&&this.moveCD<=0&&!this.ended}doMove(e){if(!this.canMove)return!1;if(e=e||this.nextMove,e==="stall")return this.stall=1.2,this.moveCD=1.5,et.near(),this.ui.pop("\uC2A4\uD1A8! \uD29C\uBE0C \uAE4A\uC219\uC774","",""),!0;let t=e==="floater"&&this.zoneAhead(this.v*.9),n=ki[e];return this.move={k:e,t:0,dur:t?Math.max(n.t,(t.d1+4-this.d)/this.v):n.t,s0:this.s,dir:this.s>At*.45?-1:1},this.burstKick=1.4,et.trick(),et.near(),this.ui.live(n.n),!0}update(e){if(this.state==="wipe"){this.updateWipe(e);return}if(this.ended)return;let t=e,n=1;this.air&&this.air.t>.25&&this.air.t<this.air.T*.7&&(n=.8),this.slow=mt(this.slow,n,8,e),e*=this.slow,this.time+=e,this.airCD-=e,this.safe-=e,this.moveCD-=e;for(let l in this.used)this.used[l]-=e/14,this.used[l]<=0&&delete this.used[l];this.sample(this.d),this.updateSection(e);let s=this.sec.K;this.gustK=s.gust?s.gust*Math.sin(this.time*1.6):0,this.vBase=mt(this.vBase,this.vB0+s.vb+this.gustK,s.gust?3:1.5,e),this.vMax=mt(this.vMax,this.vM0+s.vm+this.gustK,s.gust?3:1.5,e),s.chop&&this.state==="ride"&&(this.shake=Math.max(this.shake,.22));let r=this.input;this.steer=mt(this.steer,r,14,e);let o=Pt((this.v-this.vBase)/(this.vMax-this.vBase),0,1),a,c=Math.pow(9/dn.H,.35);if(this.state==="ride"&&this.move){let l=this.move;l.t+=e;let h=Pt(l.t/l.dur,0,1),u=Eb[l.k](l,h);l.o=u,this.s=Pt(u.s,$o,zi),a=this.v*u.adv*e,this.a=mt(this.a,0,8,e),this.av=mt(this.av,0,8,e),this.lean=mt(this.lean,l.k==="soul"?0:Math.sin(h*Math.PI)*(l.dir||1),10,e),this.poseK=ki[l.k].pose,this.score+=a*(.4+o*.8),h>=1&&(this.move=null,this.moveCD=1.6,this.ui.live(""),this.lastDir=0,this.trav=0,this.turnS=this.maxS=this.s,this.v=Math.min(this.vMax,this.v+.8),et.good(this.combo),this.award(l.k,null,""),l.k!=="soul"&&this.w.spray.burst(this.root.position,50,5,-this.v*.4))}else if(this.state==="ride"){let l=this.steer*1;s.chop&&(l+=.28*Math.sin(this.time*2.3)*Math.sin(this.time*.9+1)*(1.5-this.ch.st.bal*.08)),this.s<$o+2.5&&(l=Math.max(l,-1.2*(this.s-$o)/2.5+.1)),this.s<$o&&(l=.2);let h=this.tubeK>=.3,u=h?At*.68:zi,d=this.v>this.vBase+5&&this.airCD<=0&&!h;this.s>u-2&&!(d&&r>.5)&&(l=Math.min(l,(u-this.s)/2.5-.15));let f=l-this.a,g=this.turn*(.85+.3*(1-o)),x=Pt(f*5.5,-g,g);this.av=mt(this.av,x,12,e),this.a+=this.av*e;let m=Math.sin(this.a)*this.v*.62*c*e;this.s=Pt(this.s+m,0,zi+.2),a=Math.cos(this.a)*this.v*e*(this.stall>0?.85:1);let p=zs(Pn(this.s)),M=-Math.sin(this.a);this.boostT=Math.max(0,(this.boostT||0)-e);let _=M*Math.min(p,1.4)*(M>0?6.5*(1+.9*(this.dropBoost||0)*Math.min(1,this.boostT/1.2)):4.4),v=this.a>.25?1:this.a<-.25?-1:0;this.trav+=Math.abs(m),this.maxS=Math.max(this.maxS,this.s),this.peak=Math.max(this.peak||0,Math.abs(this.a)),v&&v!==this.lastDir&&(this.lastDir&&this.trav>3.2&&(this.v=Math.min(this.vMax,this.v+(1+this.ch.st.turn*.1)*Math.min(1.2,this.trav/6)),this.burstKick=1,v<0&&this.maxS>zi-2.2&&this.trav>4?(this.award("reentry"),this.burstKick=1.8,et.near(),this.w.spray.burst(this.root.position,60,6,-this.v*.4)):this.trav>9&&this.peak>.75?(this.award("carve",ki.carve.p+this.trav*3),this.burstKick=1.5,et.near()):this.trav>6.5?this.award(v>0?"bottom":"topturn",ki.bottom.p+this.trav*2,"",.34):Math.random()<.4&&this.time<25&&this.ui.pump()),this.lastDir=v,this.trav=0,this.maxS=this.s,this.peak=0);let C=(this.v-this.vBase)*(.2-this.ch.st.bal*.006+(s.chop?.05:0));this.v=Pt(this.v+(_-C+(this.inTube?.6:0))*e,this.vBase-1.5,this.vMax+2+1.5*(this.boostT>0&&this.dropBoost||0)),this.v>this.vMax&&(this.v=mt(this.v,this.vMax,this.boostT>0?.8:4,e)),this.lean=mt(this.lean,Pt(this.av/2.6,-1,1),7,e),this.crouch=mt(this.crouch,Pt(.2+o*.35+Math.abs(this.lean)*.4+(M>.2?.1:0),0,1),5,e),this.inTube&&(this.poseK="tube"),this.s>=zi-.05&&this.a>.3&&d&&this.launch(1),this.score+=a*(.4+o*.8)*s.mult}else{let l=this.air;if(l.t+=e,a=this.v*1.1*e,this.trick&&this.stepTrick(e),l.t>=l.T&&this.land(),this.state==="wipe")return}this.d+=a,this.stall=(this.stall||0)-e,this.combo>1?(this.state==="ride"&&!this.move&&!this.inTube&&(this.comboT-=e),this.comboT<=0&&this.dropCombo()):this.chain.length&&this.state==="ride"&&!this.move&&(this.comboT-=e,this.comboT<=0&&this.dropCombo()),this.place(e),this.effects(e,a,o),this.updateWater(e,a),this.state!=="wipe"&&(this.w.wake.update(e,this.d,this.s,this.state==="ride",Math.abs(this.lean)),this.updateItems(e,a),this.state!=="wipe"&&(this.updateEnergy(e),this.energy<=0&&this.state==="ride"&&!this.move&&!this.ended&&(this.tubeT>0&&this.endTube(),this.ended=!0,this.ui.live(""),this.ui.end(!1)),this.updateCam(t)))}effects(e,t,n){let s=this.w.spray,r=this.root.position,o=s.cap/s.max;if(this.state==="ride"){let u=Math.max(Math.abs(this.lean),this.burstKick||0);this.burstKick=mt(this.burstKick||0,0,4,e);let d=this.fwd,f=this.right,g=this.lean>0?1:-1;for(this.pemit+=e*(60+120*n+420*u)*o;this.pemit>=1;){this.pemit--;let x=Math.random,m=(1.5+u*7)*(.5+x()*.8),p=r.x-d.x*.8+f.x*g*.15,M=r.y-d.y*.8,_=r.z-d.z*.8,v=1+u*4.5*x()+x()*1.5;s.emit(p,M,_,f.x*g*m+ms.x*v+(x()-.5),f.y*g*m*.8+v*.9+x(),-d.z*.3+f.z*g*m-this.v*.35*(.5+x()*.5),.08+x()*(.18+u*.4),.35+x()*(.3+u*.6),.35+x()*.5,1,11)}}let a=dn.H,c=dn.W,l=Math.random;for(this.cemit+=e*(70+80*this.chase+60*this.tubeK)*o*(this.noFx?0:1);this.cemit>=1;)if(this.cemit--,this.tubeK>.5)l()<.5?s.emit(c*(.25+l()*.35),a*(.15+l()*.4),this.brk+8+l()*14,(l()-.5)*2,l()*1.5,-this.v-6-l()*8,1.5+l()*2.5,.9+l()*.6,.3,1,0):s.emit(c*.86+(l()-.5),.3,this.brk-l()*(this.lipX-14),(l()-.3)*2,2+l()*4,-this.v*.6,.5+l()*1.2,.6+l()*.5,.45,1,7);else{let u=this.chaseV>.2?-6+l()*(8+this.chaseV*14):-this.brkV-10+l()*16,d=l()*c*(this.chaseV>.2?.25+.2*(1-Math.max(0,u)/20):1);s.emit(d,Ot(d)+.3+l(),-u,(l()-.2)*5,2+l()*5,-this.v*(.6+l()*.4),.8+l()*2.4,.8+l()*.8,.4,1,4)}let h=this.zoneAhead(90);if(h)for(this.zemit=(this.zemit||0)+e*160*o;this.zemit>=1;){this.zemit--;let u=h.d0+l()*(h.d1-h.d0),d=Fi(u),f=l()*d.W;s.emit(f,Ot(f,d)+.5+l()*1.5,this.d-u,2+l()*4,1+l()*4,0,1.6+l()*3,.6+l()*.6,.6,1,4)}if(a>11&&this.tubeK<.3)for(this.wemit=(this.wemit||0)+e*(a-10)*6*o;this.wemit>=1;){this.wemit--;let u=-10+l()*90,d=Fi(this.d+u);s.emit(l(),d.H,-u,-3-l()*4,1+l()*2,0,1.5+l()*3,1+l(),.28,1,.5)}s.update(e,t)}updateSection(e){let t=this.course.at(this.d);t!==this.sec&&(this.sec.K.rush&&this.rushOn&&this.award("escape",null,"big",2),this.sec=t,this.rushOn=!!t.K.rush,this.stall=0,et.section(t.K.huge?2:t.K.tube||t.K.rush?1:0),this.ui.section(t.K),t.K.huge&&(this.shake=.5),t.K.rush&&(this.brk=Math.max(this.brk,11)));let n=this.course.secs[t.i+1];n&&this.warned!==n.i&&n.d0-this.d<90&&(this.warned=n.i,(n.K.tube||n.K.huge||n.K.close||n.K.rush||n.K.chop||n.K.gust)&&this.ui.hint("\uACE7 "+n.K.n+"! "+n.K.tip,2200));let s=t.K.tint;this.tint.x=mt(this.tint.x,s[0],.8,e),this.tint.y=mt(this.tint.y,s[1],.8,e),this.tint.z=mt(this.tint.z,s[2],.8,e)}endTube(){let e=this.tubeT;if(this.tubeT=0,this.inTube=!1,this.ui.live(""),e<.8)return;this.tubeBest=Math.max(this.tubeBest,e);let t=e>5;this.ui.cut&&e>=2&&this.energy>0&&this.ui.cut("tube",t?"DEEP BARREL!":"BARREL EXIT",e.toFixed(1)+"\uCD08 \uD29C\uBE0C \uD0C8\uCD9C",t?3:2),this.award(t?"deep":"tube",150+e*60,"big",2,(t?"\uB525 \uD29C\uBE0C ":"\uD29C\uBE0C \uB77C\uC774\uB4DC ")+e.toFixed(1)+"\uCD08"),et.good(8),this.w.spray.burst(this.root.position,120,7,-this.v*.9),this.dip=.6}updateWater(e,t){let n=this.sec.K,s=this.state==="ride",r=(this.sec.d0+this.sec.d1-30)/2,o=n.tube&&this.d<this.sec.d1-30&&s&&!(n.gap&&Math.abs(this.d-r)<35);this.tubeK=mt(this.tubeK,o?1:0,o?1.6:2.5,e);let a=this.move?this.v*.95:t/Math.max(e,1e-4),c=15+4*Math.sin(this.time*.4);if(o)c=(this.stall>0?7:10)+(n.sway||0)*Math.sin(this.time*1.8),this.brk=mt(this.brk,c,1.5,e),this.chase=mt(this.chase,0,3,e);else{let d=this.vBase+n.peel+(n.gust&&n.peel>0?Math.max(-.5,this.gustK*.6):0);if(this.brk+=(a-d)*e*.8,n.peel<0&&(this.brk=mt(this.brk,Math.max(c,Math.min(this.brk,22)),.5,e)),this.brk=Pt(this.brk,n.peel>0?0:9,24),this.chase=n.peel>0?Pt(1-(this.brk-1)/14,0,1):mt(this.chase,0,2,e),n.peel>0&&this.brk<1.5&&s){if(this.caught+=e,this.shake=Math.max(this.shake,.5),this.caught>.6){this.caught=0,this.rushOn=!1,this.dropCombo();let f=this.strike();if(this.state==="wipe")return;this.brk=14,this.v=this.vBase+3,this.safe=1,this.shake=1,et.land(),this.w.spray.burst(this.root.position,160,7,-this.v*.6),this.ui.pop("\uD770 \uBB3C\uC0B4\uC5D0 \uD718\uB9D0\uB838\uC5B4\uC694",f,"bad")}}else this.caught=Math.max(0,this.caught-e)}this.chaseV=mt(this.chaseV||0,this.chase,2.5,e);let l=12+this.brk/24*10;this.brkV=l+(this.brk-l)*Vi(this.tubeK*1.5);let h=n.lip||16+Math.max(0,n.C-.6)*30;this.lipB=mt(this.lipB||16,h,1.2,e),this.lipX=this.lipB+(this.brkV+38-this.lipB)*this.tubeK,this.lipShift=(10+this.chaseV*6)*(1-this.tubeK);let u=this.inTube;if(this.inTube=o&&this.tubeK>.6&&this.s<wb*(1-Math.max(0,this.spot.stars-2)*.04),this.inTube){let d=this.stall>0?1.6:1;this.tubeT<1&&this.tubeT+e*d>=1&&this.ui.cut&&this.ui.cut("tube","IN THE TUBE","\uADF8\uB9B0\uB8F8 \uC9C4\uC785!",2),this.tubeT+=e*d,this.score+=e*60*d*u0,this.comboT=Math.max(this.comboT,3)}u&&!this.inTube&&(!o||this.tubeK<=.6)?this.endTube():!this.inTube&&!o&&this.tubeT>0&&this.endTube();for(let d of this.course.zones)if(!(d.done||this.d<d.d0-4)){if(this.d>d.d1+4){d.done=1,d.in>0&&d.bad<.35&&(et.good(this.combo),this.award("leap",null,"big",2));continue}if(this.d>=d.d0-2&&this.d<=d.d1+2&&(d.in=(d.in||0)+e,d.bad=d.bad||0,s&&!(this.move&&this.move.k==="floater")&&(d.bad+=e,this.shake=Math.max(this.shake,.45),d.bad>=.35&&!d.hit))){d.hit=1;let f=this.strike();if(this.state==="wipe"){this.reason="\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uB9C8\uC9C0\uB9C9 \uD798\uC744 \uC783\uC5C8\uC5B4\uC694";return}this.v=Math.max(this.vBase,this.v-4),this.dropCombo(),et.land(.8),this.w.spray.burst(this.root.position,100,6,-this.v*.5),this.ui.pop("\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uAC78\uB838\uC5B4\uC694",f,"bad")}}}updateItems(e){let t=Math.random;for(;this.nextSpawn<this.d+170;){let s=this.nextSpawn,r=t(),o=this.course.at(s).K,a=o.tube?At*(.25+t()*.15):At*(.3+t()*.4);for(let c=0;c<4;c++){let l=Pt(a+(r<.4||o.tube?0:r<.75?Math.sin(c/3*3.14)*3:(c-1.5)*1.2),$o+1.5,zi-1.5);this.spawn("coin",s+c*6,l)}this.nextSpawn+=(100+t()*45)/(o.coins||1)}for(;this.nextEn<this.d+170;){let s=this.course.at(this.nextEn).K;this.spawn("energy",this.nextEn,At*(s.tube?.25+t()*.15:.35+t()*.35)),this.nextEn+=650+t()*450}for(;this.nextObs<this.d+170;){let s=this.nextObs,r=this.course.at(s).K;if(!(r.obs>0&&!r.rush&&!this.course.zones.some(a=>Math.abs((a.d0+a.d1)/2-s)<40)&&this.course.at(s+50).K.obs>0&&this.course.at(s-40).K.obs>0)){this.nextObs+=20;continue}{let a=wm(this.spot.id,l=>!(l==="rock"&&(s-this.d0<450||this.lastObs==="rock"||r.peel>.9))),c=fn[a];if(c){let l=At*(c.lo+t()*(c.hi-c.lo));(u=>this.items.some(d=>(d.type==="coin"||d.type==="energy")&&Math.abs(d.d-s)<10&&Math.abs(d.s-u)<3))(l)&&(l=l>At*(c.lo+c.hi)/2?At*c.lo:At*c.hi);for(let u=this.items.length-1;u>=0;u--){let d=this.items[u];!fn[d.type]&&Math.abs(d.d-s)<12&&Math.abs(d.s-l)<c.r+1.6&&(d.type==="energy"&&(this.nextEn=s+40),this.remove(u))}this.spawn(a,s,l),this.lastObs=a}}this.nextObs+=Math.max(70,qo[this.spot.id].gap*(1-Math.min(.2,this.time/600))*(.85+t()*.35)+Math.max(0,this.spot.spd)*4)}let n=this.root.position;this.obsWarn=null;for(let s=this.items.length-1;s>=0;s--){let r=this.items[s],o=this.d-r.d,a=fn[r.type];if(a){a.drift&&(r.s=r.s0+a.drift*Math.sin(this.time*.9+r.d));let h=Math.abs(r.s-this.s),u=-o>0&&-o<75&&this.state==="ride",d=u&&h<a.r+1.5;if(this.noFx?r.o.position.z=o:Xu(r,this.d,this.time,d),d&&(!this.obsWarn||r.d<this.obsWarn.d)&&(this.obsWarn=r),-o<90&&-o>0&&!this.hinted[r.type]&&this.time>3&&(this.hinted[r.type]=1,this.ui.hint("\u26A0 "+a.n+" \uC8FC\uC758! \uBD80\uB52A\uD788\uBA74 -"+a.cost+"\u26A1",1800)),!r.done)if(Math.abs(o)<a.len){if(r.min=Math.min(r.min??99,h),this.state==="air")r.air=1;else if(h<a.r-this.ch.st.bal*.02&&this.safe<=0){if(r.done=r.hit=1,this.v=Math.max(this.vBase-1,this.v-a.slow),this.safe=1.2,a.hard&&this.dropCombo(),a.sting&&(this.sting=2),this.shake=a.hard?.5+.3*a.hard:.35,et.land(a.hard?.8:.45),this.ui.pop(a.hit,"-"+a.cost+"\u26A1","bad"),this.w.spray.burst(n,a.hard?60:25,4),this.knock(a.cost,a.hit.replace("!","")+" \xB7 \uD798\uC744 \uB2E4 \uC37C\uC5B4\uC694"))return;a.hard>1&&(this.wob=1.6)}}else o>=a.len&&(r.done=1,r.air?this.air&&(r.min??99)<a.r+3.5&&(this.air.over=(this.air.over||0)+1):this.state==="ride"&&r.min!==void 0&&r.min>=a.r-this.ch.st.bal*.02&&r.min<a.r+2.2&&(this.dodges++,et.near(),this.refill(Vt.near/(1+.04*(this.combo-1))),this.bank(60,"\uC544\uC2AC\uC544\uC2AC!","",1)));o>30&&this.remove(s);continue}r.o.position.z=o;let c=Pn(r.s),l=Ot(c);if(r.type==="coin"?r.o.children[0].rotation.y=this.time*4+s:r.type==="energy"&&(r.o.children[0].rotation.y=this.time*3,r.o.children[0].position.y=Math.sin(this.time*4)*.15),Math.abs(o)<3&&this.state!=="wipe"){let h=Math.abs(r.s-this.s);if(r.type==="coin"){let u=Math.hypot(n.x+ms.x*.8-c,n.y+.8-r.o.position.y);if(Math.abs(o)<1.6&&(this.state==="ride"?h<1.9:u<2.4)){this.coins++,this.score+=10,et.coin(),this.remove(s);continue}}else if(r.type==="energy"&&Math.abs(o)<2&&(this.state==="ride"?h<2.6:Math.hypot(n.x-c,n.y-r.o.position.y)<3)){this.refill(Vt.pick/(1+.04*(this.combo-1))),this.ui.pop("\uC5D0\uB108\uC9C0 \uCDA9\uC804!","+"+Vt.pick+"\u26A1","air"),et.good(8),this.remove(s);continue}}o>30&&this.remove(s)}this.noFx||this.lane.update(this)}spawn(e,t,n){let s=Fi(t),r=this.w.props.get(e),o=Pn(n,s);r.position.set(o,Ot(o,s)+(e==="coin"?.9:e==="energy"?1.1:0),this.d-t),this.w.scene.add(r);let a={type:e,d:t,s:n,s0:n,o:r};return this.items.push(a),fn[e]&&!this.noFx&&Xu(a,this.d,this.time,!1),a}remove(e){this.w.props.put(this.items[e].o),this.items.splice(e,1)}place(e,t){this.fwd=this.fwd||new I,this.right=this.right||new I;let n=this.fwd,s=0;if(this.pivot.position.y=.6,this.state==="air"){let o=this.air,a=Pt(o.t/o.T,0,1),c=Pn(o.landS),l=Ot(c)+.05;this.root.position.set(o.x0+(o.x1-o.x0)*a+(c-o.x1)*a+Math.sin(a*3.14)*.6,Math.max(o.y0+o.vy*o.t-.5*o.g*o.t*o.t+(l-o.y1)*a,0),0),ms.set(.35*(.3+a),1,0).normalize(),n.set(0,(o.vy-o.g*o.t)*.03,-1).normalize();let h=[0,0,0],u=0,d=0;if(this.trick){let f=this.trick,g=this.trickF();h=f.def.rot(g,f),s=1,f.def.board&&(u=Vi(g)*Hi,d=.12*Rt(g),s=Math.min(1,Rt(g)*2.5)),f.def.super&&(s=Math.min(1,Rt(g)*2.2))}this.pivot.rotation.set(h[0],h[1]+this.yawOff,h[2],"YXZ"),this.board.rotation.y=u,this.board.position.y=-d,this.surfer.group.position.y=.03+d,this.poseW=this.trick&&(this.trick.def.super||this.trick.def.board)?s:mt(this.poseW,s,this.trick?16:9,e)}else{this.surfPos(this.root.position);let o=this.root.position.x,a=zs(o);ms.set(Math.min(a,this.inTube?1:1.6)*(this.inTube?.6:1),1,0).normalize();let c=new I(-1,a,0).normalize();n.set(0,0,-Math.cos(this.a)).addScaledVector(c,Math.sin(this.a)*.75).normalize(),this.yawOff&&(this.yawOff+=e*13,this.yawOff>Hi&&(this.yawOff=0));let l=this.move&&this.move.o;l?(this.pivot.rotation.set(l.pitch||0,l.yaw||0,l.roll||0,"YXZ"),this.root.position.y+=l.lift||0,s=Math.min(1,Rt(this.move.t/this.move.dur)*2.5),this.poseW=s):(this.pivot.rotation.set(0,this.yawOff+Math.sin(this.time*22)*.35*this.wob,0),this.poseW=mt(this.poseW,this.inTube?.8:0,this.inTube?5:10,e)),this.root.position.addScaledVector(ms,.02)}if($r.copy(n).negate(),jo.crossVectors(ms,$r).normalize(),ms.crossVectors($r,jo),this.right.copy(jo),h0.makeBasis(jo,ms,$r),Qo.setFromRotationMatrix(h0),Qo.multiply(new en().setFromAxisAngle($r.set(0,0,1),this.state==="ride"?this.lean*.32+Math.sin(this.time*18)*.35*this.wob:0)),t?this.root.quaternion.copy(Qo):this.root.quaternion.slerp(Qo,1-Math.exp(-(this.state==="air"?6:16)*e)),this.noPose)return;let r=Ym(this.time,this.lean*.8,this.state==="air"?.6:this.crouch);this.poseW>.01&&(r=qm(r,nn[this.poseK]||nn.grab,this.poseW)),this.surfer.pose(r)}updateWipe(e){this.wipeT+=e;let t=this.root.position;this.v=mt(this.v,0,3,e);let n=this.v*e;this.d+=n;let s=this.surfer.group,r=this.wipeT,o=Math.max(0,1-r/1.2);s.position.set(.6*Math.min(1,r*1.5),.6*Math.sin(Math.min(Math.PI,r*4))-Math.max(0,r-.8)*.8,-.8*Math.min(1,r*1.5)),s.rotation.set(Math.min(1.3,r*3),Math.PI/2,.5*Math.min(1,r*2)),this.board.position.set(-.8*Math.min(1,r),.15+1.1*Math.max(0,Math.sin(Math.min(Math.PI,r*3))),-1.5*Math.min(1.5,r)),this.board.rotation.x+=e*7*o,this.board.rotation.z+=e*4*o,this.root.quaternion.slerp(Qo.identity(),1-Math.exp(-8*e)),t.y=mt(t.y,Ot(t.x),6,e),this.surfer.pose(Km(this.wipeT)),this.wipeT>.5&&this.wipeT<1.3&&Math.random()<.6&&this.w.spray.burst(s.getWorldPosition(new I),14,5),Math.abs(r-.7)<e&&this.w.spray.burst(s.getWorldPosition(new I),120,6);for(let a of this.items)a.o.position.z=this.d-a.d;this.w.spray.update(e,n),this.w.wake.update(e,this.d,this.s,!1,0),this.updateCam(e),this.wipeT>2.3&&!this.ended&&(this.ended=!0,this.ui.end(!0))}updateCam(e,t){let n=this.w.camera,s=this.root.position,r=n.aspect<1,o=Pt((this.v-this.vB0)/(this.vM0-this.vB0),0,1.3),a=this.state==="air",c=new I,l=new I,h=Pt((dn.H-9)/10,-.4,1.1),u=h*4.5;if(this.camOv?(c.set(...this.camOv[0]),l.set(...this.camOv[1]),this.cam.copy(c),this.look.copy(l)):r?(c.set(Math.max(s.x+(a?4.6:3.3)+u*.5,5.2),s.y*(a?.85:.9)+(a?1.6:2.1),6.8+o*.5+(a?1:0)+u*.6),l.set(s.x-(a?.1:.5),s.y+(a?.3:.6),a?-1:-4)):(c.set(Math.max(s.x+(a?4:3)+u*.5,5.2),s.y*(a?.85:.9)+(a?1.3:1.7),5.2+o*.5+(a?1.5:0)+u*.6),l.set(s.x-(a?.2:.7),s.y+(a?1.1:1.2),a?-2:-4)),!this.camOv&&!a){c.y-=Math.max(0,h)*1,l.y+=Math.max(0,h)*(r?2.2:1.6),l.x-=Math.max(0,h)*1;let m=this.chaseV||0;c.x+=m*1.2,l.z+=m*2,l.x-=m*1.2}if(this.tubeK>.01&&!this.camOv){let m=Vi(this.tubeK),p=Pt(s.x+1.6,dn.W*.45,dn.W*.66),M=Math.max(Ot(p)+1.6,Math.min(s.y+1.8,dn.H*.42));c.lerp(jo.set(p,M,r?5.2:4.6),m),l.lerp($r.set(s.x+(r?0:-.3),s.y+(r?1.1:1.5),-6),m)}let d=Ot(c.x)+1.2;c.y<d&&(c.y=d),t?(this.cam.copy(c),this.look.copy(l)):(this.cam.lerp(c,1-Math.exp(-4.5*e)),this.look.lerp(l,1-Math.exp(-7*e))),this.cam.y=Math.max(this.cam.y,Ot(this.cam.x)+.8),this.shake=mt(this.shake,0,5,e),this.dip=mt(this.dip,0,5,e);let f=performance.now()/1e3,g=.012+.03*o*(this.state==="ride"?1:.3)+this.shake*.22+this.chase*.06;{let m=this.surfer&&this.surfer.L&&this.surfer.L.eye||1.55,p=this.cam.x-s.x,M=this.cam.y-(s.y+m),_=this.cam.z-s.z,v=Math.hypot(p,M,_),C=6;if(v<C&&v>.001){let E=C/v;this.cam.x=s.x+p*E,this.cam.y=s.y+m+M*E,this.cam.z=s.z+_*E}}n.position.copy(this.cam),n.position.y+=-this.dip*.45+Math.sin(f*23)*g*.6+Math.sin(f*37.3)*g*.4,n.position.x+=Math.sin(f*29.1)*g*.6,n.lookAt(this.look),n.rotateZ(this.state==="ride"?this.lean*.06+this.a*.04:0);let x=(r?64:55)+o*9+(a?5:0)-this.dip*4+h*5+this.tubeK*6;this.fov=t||!this.fov?x:mt(this.fov,x,3.5,e),Math.abs(n.fov-this.fov)>.01&&(n.fov=this.fov,n.updateProjectionMatrix())}}});function Ab(i){let e=Object.assign(al(),i||{});if(!i||i.v!==4){let n=Math.max(0,...Object.values(e.best||{}).map(Number).filter(isFinite));for(let s of gs)s.k==="score"&&(e.prog={...e.prog,[s.id]:Math.max(e.prog?.[s.id]||0,Math.min(s.goal,n))});e.v=4}for(let n of["best","prog","owned","wear","spotBest"])(!e[n]||typeof e[n]!="object"||Array.isArray(e[n]))&&(e[n]={});for(let n of["unlocked","done","spots"])Array.isArray(e[n])||(e[n]=al()[n]);for(let n of gs.slice(14))if(e.prog[n.id]==null){let s=Math.max(0,...gs.slice(0,14).filter(r=>r.k===n.k).map(r=>+e.prog[r.id]||0));s>0&&(e.prog[n.id]=s)}e.unlocked=e.unlocked.filter(n=>ct.some(s=>s.id===n)),e.unlocked.includes("jun")||e.unlocked.unshift("jun");let t=Math.max(...e.unlocked.map(n=>ct.findIndex(s=>s.id===n)));e.unlocked=ct.slice(0,t+1).map(n=>n.id),e.unlocked.includes(e.sel)||(e.sel="jun"),e.spots.includes("waikiki")||e.spots.unshift("waikiki"),e.coins=Math.max(0,Math.floor(+e.coins||0));for(let n of ct)e.owned[n.id]&&(e.owned[n.id]=(Array.isArray(e.owned[n.id])?e.owned[n.id]:[]).filter(s=>n.cos[s])),e.wear[n.id]&&!(e.owned[n.id]||[]).includes(e.wear[n.id])&&(e.wear[n.id]=0);return e}function m0(){try{let i=localStorage.getItem(p0);return i?Ab(JSON.parse(i)):al()}catch{return al()}}function di(i){try{localStorage.setItem(p0,JSON.stringify(i))}catch{}}function Bd(i,e,t,n=[],s){t.scoreCoins=Math.min(45,Math.floor(t.score/500)),t.trickCoins=Math.min(32,(t.tricks||0)*2+Math.floor((t.moves||0)/2)),t.finishCoins=Math.min(15,Math.floor((t.time||0)/8)),t.spotCoins=Math.round((t.coins+t.scoreCoins+t.trickCoins+t.finishCoins)*((s?s.coin:1)-1)),t.bonus=t.scoreCoins+t.trickCoins+t.finishCoins+t.spotCoins,i.spotBest=i.spotBest||{},i.spots=i.spots||["waikiki"],i.best[e]=Math.max(i.best[e]||0,t.score);let r=[];if(s){i.spotBest[s.id]=Math.max(i.spotBest[s.id]||0,t.score);let l=n[n.indexOf(s)+1];l&&!i.spots.includes(l.id)&&t.score>=l.need&&(i.spots.push(l.id),r.push(l),i.coins+=l.prize||0)}t.spotPrize=r.reduce((l,h)=>l+(h.prize||0),0);for(let l of gs){let h=t[l.k]||0;l.k==="totalTricks"?h=(i.prog[l.id]||0)+(t.tricks||0):l.k==="totalCoins"?h=(i.prog[l.id]||0)+t.coins+t.bonus:h=Math.max(i.prog[l.id]||0,Math.floor(h)),i.prog[l.id]=h}let o=[];t.missionCoins=0;for(let l of gs)!i.done.includes(l.id)&&i.prog[l.id]>=l.goal&&(i.done.push(l.id),i.coins+=l.reward,t.missionCoins+=l.reward,o.push(l));let a=[],c=[];for(let l of ct)if(!i.unlocked.includes(l.id))if(l.need.every(h=>i.done.includes(h))){if(l.price){c.push(l);break}i.unlocked.push(l.id),a.push(l)}else break;return t.earned=t.coins+t.bonus+t.missionCoins+t.spotPrize,i.coins+=t.coins+t.bonus,di(i),{newly:o,unlocked:a,ready:c,newSpots:r}}function kd(i){let e=[];for(let t of ct)i.unlocked.includes(t.id)&&t.cos.forEach((n,s)=>{s&&!(i.owned[t.id]||[]).includes(s)&&e.push({c:t,o:n,i:s})});return e.sort((t,n)=>t.o.price-n.o.price)}var f0,ct,gs,p0,al,ea,g0=an(()=>{f0=[["spd","\uC18D\uB3C4"],["turn","\uD68C\uC804\uB825"],["trick","\uD2B8\uB9AD"],["bal","\uADE0\uD615"]],ct=[{id:"jun",name:"\uAC15\uC900",role:"\uC62C\uB77C\uC6B4\uB4DC \uB77C\uC774\uB354",color:"#22b8cf",desc:"\uC5B4\uB514\uC11C\uB4E0 \uD754\uB4E4\uB9BC \uC5C6\uB294 \uADE0\uD615\uD30C. \uCCAB \uD30C\uB3C4\uB97C \uD568\uAED8\uD560 \uB4E0\uB4E0\uD55C \uD30C\uD2B8\uB108.",st:{spd:7,turn:7,trick:6,bal:8},cos:[{n:"\uB525\uC624\uC158 \uC6FB\uC288\uD2B8",style:0,c:["#0e8fa8","#1b2430","#e9f1f2"],price:0},{n:"\uBE14\uB8E8 \uBCF4\uB4DC\uC20F",style:2,c:["#1677c4","#0d3260","#8fe3f5"],price:400}]},{id:"seoyun",name:"\uC5D0\uBC00\uB9AC",role:"\uCE74\uBE59\uC758 \uC5EC\uC655",color:"#ff7a6b",desc:"\uCE98\uB9AC\uD3EC\uB2C8\uC544 \uCD9C\uC2E0 \uCE74\uBE59 \uC7A5\uC778. \uCE7C\uB85C \uBCA0\uB4EF \uB0A0\uCE74\uB85C\uC6B4 \uD134.",st:{spd:7,turn:9,trick:7,bal:7},need:["m1","m2"],cos:[{n:"\uCF54\uB784 \uC6FB\uC288\uD2B8",style:0,c:["#e2604f","#23262e","#e2604f"],price:0},{n:"\uCF54\uB784 \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#ef6a5b","#b8433a","#fff1e0"],price:800},{n:"\uB9C8\uB9B0 \uC2A4\uD2B8\uB77C\uC774\uD504",style:2,mode:1,pat:1,c:["#1f4e9c","#f4f4f0","#e8505b"],price:950},{n:"\uD2B8\uB85C\uD53C\uCEEC \uD50C\uB77C\uC6CC",style:2,mode:2,pat:2,c:["#ff9f1c","#c2185b","#fff3d6"],price:1100},{n:"\uC120\uC14B \uAE00\uB85C\uC6B0 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff4f7b","#c2255c","#ffd166"],price:2500}]},{id:"harin",name:"\uD074\uB85C\uC774",role:"\uC5D0\uC5B4 \uC2A4\uD398\uC15C\uB9AC\uC2A4\uD2B8",color:"#2fd6b5",desc:"\uACF5\uC911\uC774 \uACE7 \uBB34\uB300\uC778 \uC544\uC77C\uB79C\uB4DC\uACC4 \uD2B8\uB9AD \uBA54\uC774\uCEE4.",st:{spd:8,turn:7,trick:10,bal:6},need:["m3","m4"],price:500,cos:[{n:"\uBBFC\uD2B8 \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#6ccfb9","#1b2a4a","#f2d23c"],price:0},{n:"\uC120\uC14B \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#f2a516","#d9532b","#fff3d6"],price:900},{n:"\uBBFC\uD2B8 \uC6E8\uC774\uBE0C",style:2,mode:0,pat:3,c:["#17b8a3","#0b5d63","#ffffff"],price:1050},{n:"\uC5D0\uBA54\uB784\uB4DC \uB3C4\uD2B8",style:2,mode:2,pat:4,c:["#0f7a4f","#f5f0dc","#f7d046"],price:1200},{n:"\uACE8\uB4DC \uB9AC\uD504 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#12a37a","#0b6b50","#ffd45e"],price:2800}]},{id:"roa",name:"\uC18C\uD53C\uC544",role:"\uBE45\uC6E8\uC774\uBE0C \uCC54\uD53C\uC5B8",color:"#9b83ff",desc:"\uC9C0\uC911\uD574\uC5D0\uC11C \uC628 \uC804\uC124\uC758 \uCC54\uD53C\uC5B8. \uBAA8\uB4E0 \uB2A5\uB825\uC774 \uCD5C\uC0C1\uAE09.",st:{spd:10,turn:9,trick:9,bal:9},need:["m5","m6"],price:1e3,cos:[{n:"\uBC14\uC774\uC62C\uB81B \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#5e3bb8","#1c1a24","#8a6be0"],price:0},{n:"\uBC14\uC774\uC62C\uB81B \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#6a4be0","#2b1d7a","#f0c35a"],price:1e3},{n:"\uB85C\uC3D8 \uACE8\uB4DC",style:2,mode:2,pat:3,c:["#c8102e","#7d0a1c","#f0c35a"],price:1150},{n:"\uBBF8\uB4DC\uB098\uC787 \uD50C\uB85C\uB7F4",style:2,mode:1,pat:2,c:["#1e2244","#c77dff","#f0c35a"],price:1300},{n:"\uBBF8\uB4DC\uB098\uC787 \uACE8\uB4DC \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#1b1b24","#3a3347","#f0c35a"],price:3e3}]},{id:"camila",name:"\uCE74\uBC00\uB77C",role:"\uB9AC\uB4EC \uCE74\uBC84",color:"#ffc21a",desc:"\uB9AC\uC6B0 \uD574\uBCC0\uC5D0\uC11C \uC790\uB780 \uB9AC\uB4EC \uCC9C\uC7AC. \uD68C\uC804\uACFC \uADE0\uD615\uC774 \uB6F0\uC5B4\uB098\uC694.",st:{spd:8,turn:10,trick:9,bal:9},need:["m9","m10"],price:1600,cos:[{n:"\uC0BC\uBC14 \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#f2c312","#17733a","#f2c312"],price:0},{n:"\uC774\uD30C\uB124\uB9C8 \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#f5c518","#1f8a46","#ffffff"],price:1100},{n:"\uD558\uC774\uBE44\uC2A4\uCEE4\uC2A4 \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:2,c:["#ff5a5f","#ffd23f","#2a9d8f"],price:1350},{n:"\uB9AC\uC6B0 \uACE8\uB4DC \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#1fb35a","#14803f","#ffd23f"],price:3300}]},{id:"ingrid",name:"\uC789\uADF8\uB9AC\uB4DC",role:"\uC544\uC774\uC2A4 \uC2A4\uD504\uB9B0\uD130",color:"#8fd3ff",desc:"\uCC28\uAC00\uC6B4 \uBD81\uD574\uB97C \uAC00\uB974\uB294 \uB178\uB974\uC6E8\uC774\uC758 \uC2A4\uD53C\uB4DC \uC2A4\uD0C0.",st:{spd:10,turn:9,trick:9,bal:10},need:["m11","m12"],price:2400,cos:[{n:"\uD53C\uC624\uB974 \uC6FB\uC288\uD2B8",style:0,c:["#a9d6f5","#3c4350","#f4f8ff"],price:0},{n:"\uAE00\uB808\uC774\uC154 \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#7cc8f2","#2d6fa8","#ffffff"],price:1200},{n:"\uB178\uB974\uB515 \uC2A4\uD2B8\uB77C\uC774\uD504",style:2,mode:0,pat:1,c:["#e23d4f","#ffffff","#1d3557"],price:1400},{n:"\uC624\uB85C\uB77C \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#2f8fe0","#1d5fae","#f4f8ff"],price:3600}]},{id:"victoria",name:"\uBE45\uD1A0\uB9AC\uC544",role:"\uC6D4\uB4DC \uD22C\uC5B4 \uB808\uC804\uB4DC",color:"#ff4fa8",desc:"\uBAA8\uB4E0 \uBC14\uB2E4\uB97C \uC815\uBCF5\uD55C \uC6D4\uB4DC \uD22C\uC5B4\uC758 \uC804\uC124.",st:{spd:10,turn:10,trick:10,bal:10},need:["m13","m14"],price:3500,cos:[{n:"\uB9C8\uC820\uD0C0 \uC6FB\uC288\uD2B8",style:0,c:["#e0198a","#17161c","#e0198a"],price:0},{n:"\uBCF8\uB2E4\uC774 \uB3C4\uD2B8 \uBE44\uD0A4\uB2C8",style:2,mode:1,pat:4,c:["#e0198a","#ffe0f0","#1b1b24"],price:1300},{n:"\uB8E8\uBE44 \uC6E8\uC774\uBE0C \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:3,c:["#b3001b","#ff5d73","#ffd166"],price:1500},{n:"\uB808\uC804\uB4DC \uB9C8\uC820\uD0C0 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff1f8f","#a3005a","#ffd700"],price:4e3}]},{id:"yuna",name:"\uC720\uB098",role:"K-\uC6E8\uC774\uBE0C \uC5D0\uC774\uC2A4",color:"#4f8dff",desc:"\uBD80\uC0B0 \uC1A1\uC815\uC5D0\uC11C \uC790\uB780 \uD55C\uAD6D\uC758 \uC5D0\uC774\uC2A4. \uAC70\uCE68\uC5C6\uB294 \uC18D\uB3C4\uC640 \uD654\uB824\uD55C \uD2B8\uB9AD.",st:{spd:10,turn:9,trick:10,bal:10},need:["m15","m16"],price:3700,cos:[{n:"\uB124\uC774\uBE44 \uC6FB\uC288\uD2B8",style:0,c:["#eef1f6","#1c2a4f","#d6283a"],price:0},{n:"\uC1A1\uC815 \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#1f3f8c","#d6283a","#ffffff"],price:1300},{n:"\uB9C8\uB9B0 \uD654\uC774\uD2B8 \uBE44\uD0A4\uB2C8",style:2,mode:0,pat:1,c:["#f4f4f0","#1f3f8c","#d6283a"],price:1500},{n:"\uC0AC\uD30C\uC774\uC5B4 \uBE14\uB8E8 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#2552d9","#132f80","#ffffff"],price:4e3}]},{id:"mio",name:"\uBBF8\uC624",role:"\uC0AC\uCFE0\uB77C \uD50C\uB85C\uC6B0",color:"#ff9fb8",desc:"\uC77C\uBCF8 \uC1FC\uB09C \uD574\uBCC0\uC758 \uC2A4\uD0C0. \uAF43\uC78E\uCC98\uB7FC \uBD80\uB4DC\uB7FD\uAC8C \uD750\uB974\uB294 \uCE74\uBE59.",st:{spd:9,turn:10,trick:10,bal:10},need:["m17","m18"],price:3900,cos:[{n:"\uC0AC\uCFE0\uB77C \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#f4a6b8","#3a3c45","#ffffff"],price:0},{n:"\uC1FC\uB09C \uD53C\uCE58 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#ff9e80","#e0605a","#ffffff"],price:1300},{n:"\uBC9A\uAF43 \uD50C\uB77C\uC6CC \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:2,c:["#fff0f4","#f08aa8","#ffd1dc"],price:1500},{n:"\uC0AC\uCFE0\uB77C \uD551\uD06C \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff8fab","#d9567a","#ffffff"],price:4e3}]}],gs=[{id:"m1",s:"3,000\uC810",t:"\uD55C \uD310\uC5D0 3,000\uC810",k:"score",goal:3e3,reward:80},{id:"m2",s:"\uD2B8\uB9AD 3\uD68C",t:"\uC5D0\uC5B4 \uD2B8\uB9AD 3\uD68C \uC131\uACF5 (\uD55C \uD310)",k:"tricks",goal:3,reward:80},{id:"m3",s:"60\uCD08 \uB77C\uC774\uB529",t:"\uD55C \uD310\uC5D0 60\uCD08 \uB77C\uC774\uB529",k:"time",goal:60,reward:120},{id:"m4",s:"\uCF64\uBCF4 x4",t:"\uCF64\uBCF4 x4 \uB2EC\uC131",k:"combo",goal:4,reward:120},{id:"m5",s:"15,000\uC810",t:"\uD55C \uD310\uC5D0 15,000\uC810",k:"score",goal:15e3,reward:180},{id:"m6",s:"\uB204\uC801 \uD2B8\uB9AD 30",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 30\uD68C \uC131\uACF5",k:"totalTricks",goal:30,reward:180},{id:"m7",t:"\uCF54\uC778 \uB204\uC801 200\uAC1C \uBAA8\uC73C\uAE30",k:"totalCoins",goal:200,reward:120},{id:"m8",t:"\uCF64\uBCF4 x6 \uB2EC\uC131",k:"combo",goal:6,reward:150},{id:"m9",s:"20,000\uC810",t:"\uD55C \uD310\uC5D0 20,000\uC810",k:"score",goal:2e4,reward:200},{id:"m10",s:"\uD29C\uBE0C 6\uCD08",t:"\uD29C\uBE0C \uB77C\uC774\uB4DC 6\uCD08 \uBC84\uD2F0\uAE30",k:"tube",goal:6,reward:200},{id:"m11",s:"25,000\uC810",t:"\uD55C \uD310\uC5D0 25,000\uC810",k:"score",goal:25e3,reward:250},{id:"m12",s:"\uD2B8\uB9AD 15\uD68C",t:"\uC5D0\uC5B4 \uD2B8\uB9AD 15\uD68C \uC131\uACF5 (\uD55C \uD310)",k:"tricks",goal:15,reward:250},{id:"m13",s:"30,000\uC810",t:"\uD55C \uD310\uC5D0 30,000\uC810",k:"score",goal:3e4,reward:300},{id:"m14",s:"\uB204\uC801 \uD2B8\uB9AD 150",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 150\uD68C \uC131\uACF5",k:"totalTricks",goal:150,reward:300},{id:"m15",s:"\uCF64\uBCF4 x10",t:"\uCF64\uBCF4 x10 \uB2EC\uC131",k:"combo",goal:10,reward:300},{id:"m16",s:"35,000\uC810",t:"\uD55C \uD310\uC5D0 35,000\uC810",k:"score",goal:35e3,reward:300},{id:"m17",s:"\uD29C\uBE0C 8\uCD08",t:"\uD29C\uBE0C \uB77C\uC774\uB4DC 8\uCD08 \uBC84\uD2F0\uAE30",k:"tube",goal:8,reward:300},{id:"m18",s:"\uB204\uC801 \uD2B8\uB9AD 200",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 200\uD68C \uC131\uACF5",k:"totalTricks",goal:200,reward:300}],p0="bigwave_save_v1",al=()=>({coins:0,best:{},unlocked:["jun"],done:[],prog:{},owned:{},wear:{},sel:"jun",q:"auto",vol:.8,music:!0,tut:0,spot:"waikiki",spots:["waikiki"],spotBest:{},v:4});ea=(i,e)=>e>0&&!i.unlocked.includes(ct[e].id)&&i.unlocked.includes(ct[e-1].id)&&ct[e].need.every(t=>i.done.includes(t))});var eS=ng(()=>{Wc();hi();Rm();Kr();Yu();Cd();d0();Od();g0();il();Ld();var W=i=>document.getElementById(i),_s=i=>[...document.querySelectorAll(i)],L0=new URLSearchParams(location.search),ne=m0();Je.vol=ne.vol;Je.music=ne.music;var st=i=>Math.floor(i).toLocaleString("ko-KR"),Wd=navigator.userAgent,Rb=/iP(hone|ad|od)/.test(Wd)||/Macintosh/.test(Wd)&&navigator.maxTouchPoints>1,af=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Xd=Rb||/Android|Mobi/.test(Wd);for(let i of["gesturestart","gesturechange","gestureend","dblclick"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{(i.touches.length>1||!i.target.closest(".box,.panel,input,.cards,#slist"))&&i.preventDefault()},{passive:!1});var x0=0;document.addEventListener("touchend",i=>{let e=Date.now();if(e-x0<320&&!i.target.closest("input")){i.preventDefault();let t=i.target.closest("button,.portrait");t&&!t.classList.contains("cb")&&t.click()}x0=e},{passive:!1});for(let i of["touchend","pointerup","keydown","click"])document.addEventListener(i,()=>{(!Je.ctx||Je.ctx.state!=="running")&&Je.unlock()},!0);document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("click",i=>{i.target.closest("button:not(.cb)")&&et.click()},!0);var ll=0,D0=1;async function ml(i,e=1){let t=await fetch(i);if(!t.ok)throw new Error(i);if(!t.body||!t.body.getReader){let c=await t.arrayBuffer();return ll+=e,zd(),c}let n=+t.headers.get("content-length")||5e5,s=t.body.getReader(),r=[],o=0,a=0;for(;;){let{done:c,value:l}=await s.read();if(c)break;r.push(l),o+=l.length;let h=Math.min(e,e*o/n);ll+=h-a,a=h,zd()}return ll+=e-a,zd(),await new Blob(r).arrayBuffer()}function zd(){W("lbar").style.width=Math.min(100,ll/D0*100)+"%"}var N0=(i,e)=>URL.createObjectURL(new Blob([i],{type:e})),Cb=new ci;async function Ws(i,e,t){let n=N0(await ml("assets/"+i+".webp"),"image/webp"),s=await Cb.loadAsync(n);return setTimeout(()=>URL.revokeObjectURL(n),5e3),e&&(s.wrapS=s.wrapT=ri),t&&(s.colorSpace=vt),s.anisotropy=Math.min(8,nt.capabilities.getMaxAnisotropy()),s}var nt;try{nt=new dc({canvas:W("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(i){throw W("ltxt").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C WebGL\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694.",i}nt.toneMapping=Go;nt.toneMappingExposure=1;nt.shadowMap.enabled=!0;nt.shadowMap.type=Ru;W("gl").addEventListener("webglcontextlost",i=>{i.preventDefault()});W("gl").addEventListener("webglcontextrestored",()=>location.reload());var U0=[{dpr:1,px:9e5,spray:.4,sh:0},{dpr:1.75,px:18e5,spray:.7,sh:1024},{dpr:Xd?3:2,px:Xd?32e5:45e5,spray:1,sh:2048}],ys=2,gl=1,pi=new Lo,Gi=new Lt(55,1,.1,6e3),jr=Wu();pi.add(jr.mesh);var on=new Lo,fi=new Lt(28,1,.1,500),ga=Wu().mesh;ga.material.uniforms.uSky=jr.U.uSky;ga.renderOrder=-10;ga.frustumCulled=!1;on.add(ga);var ca=new li(16773340,2.4);ca.position.copy(Xo).multiplyScalar(20);pi.add(ca,ca.target);pi.add(new Lc(13625087,1923686,.6));var Ln=new li(16774378,1.7);Ln.position.set(1.6,3.4,4);Ln.castShadow=!0;Object.assign(Ln.shadow.camera,{left:-1.6,right:1.6,top:2.4,bottom:-1,near:1,far:12});Ln.shadow.bias=-4e-4;Ln.shadow.normalBias=.015;Ln.shadow.radius=4;on.add(Ln);var F0=new li(16768184,2);F0.position.set(-3,3,-3);on.add(F0);var O0=new li(14216447,1.1);O0.position.set(3,2.4,-3);on.add(O0);var B0=new li(16773350,.7);B0.position.set(-3,1.6,3.5);on.add(B0);var Gt,Ie,vs={},Ms="load",bn=!1,Xn=0,Dn="select",rn=0,Mn=0,qn=!1,ti=.25,la=0,Zs=0,qd={},ha=0,Qr=0;function k0(){let i=document.documentElement;return[Math.round(innerWidth||i.clientWidth),Math.round(innerHeight||i.clientHeight)]}var ua=()=>{cf(),H0()};function cf(){let[i,e]=k0(),t=U0[ys];ha=i,Qr=e;let n=document.documentElement.style;n.setProperty("--app",e+"px"),n.setProperty("--vh",e/100+"px");let s=Math.min(devicePixelRatio||1,t.dpr);s=Math.min(s,Math.sqrt(t.px/(i*e))),s=Math.max(.6,s*gl),nt.setPixelRatio(s),nt.setSize(i,e,!1),Gi.aspect=fi.aspect=i/e,Gi.updateProjectionMatrix(),fi.updateProjectionMatrix()}function xl(i){ys=i,gl=1;let e=U0[i];Gt&&(Gt.ocean.setQuality(i),Gt.spray.clear(),Gt.spray.cap=Math.floor(Gt.spray.max*e.spray),Gt.spray.i=0),Ln.castShadow=e.sh>0,e.sh&&Ln.shadow.mapSize.x!==e.sh&&(Ln.shadow.mapSize.set(e.sh,e.sh),Ln.shadow.map&&(Ln.shadow.map.dispose(),Ln.shadow.map=null)),cf()}function Yd(){rf=!1,J0=0,xl({high:2,mid:1,low:0}[ne.q]??2)}var Ml=()=>{scrollTo(0,0),ua();for(let i of[120,350,800])setTimeout(ua,i)};addEventListener("resize",ua);addEventListener("orientationchange",Ml);addEventListener("pageshow",Ml);window.visualViewport&&visualViewport.addEventListener("resize",ua);window.screen.orientation&&window.screen.orientation.addEventListener("change",Ml);document.addEventListener("visibilitychange",()=>{document.hidden||Ml()});setInterval(()=>{let[i,e]=k0();(i!==ha||e!==Qr)&&ua()},500);var v0={title:["#1d3a52","#0a1c2a"],select:["#3a566a","#0a1c2a"],spots:["#0b2a3c","#061624"],hud:["#0b2a3c","#0a2233"]};function Ib(i){let[e,t]=v0[i]||v0.hud;document.documentElement.style.backgroundColor=t,document.body.style.backgroundColor=t,W("cap").style.backgroundColor=e}var bl={},da=(i,e)=>bl[i.id+e]||"assets/p_"+i.id+"0.webp";async function ta(i){return vs[i]?vs[i]:Hd[i]||(Hd[i]=(async()=>{let[t,n]=await Promise.all([ml("assets/"+i+".glb",4),ml("assets/"+i+"_skin_lo.webp",1)]),s=N0(n,"image/webp"),r=await Wm(t,s);return setTimeout(()=>URL.revokeObjectURL(s),5e3),r.tex.anisotropy=Math.min(8,nt.capabilities.getMaxAnisotropy()),vs[i]=r,Kd.push(()=>Pb(i,r)),r})().catch(t=>{throw delete Hd[i],t}))}var Hd={},Kd=[];async function Pb(i,e){if(ys===0)return;let t=await Ws(i+"_skin",0,1);t.flipY=!1;let n=e.tex;e.tex=t;for(let s of["s","g"]){let r=qd[i+s];if(r)for(let o of["body","shorts"])r.meshes[o]&&(r.meshes[o].material.map=t)}n.dispose()}async function hl(){for(;Kd.length;)try{await Kd.shift()()}catch{}}function Sl(i,e){let t=i+e;return qd[t]||(qd[t]=new $c(vs[i],e))}function z0(i){nt.toneMapping=Fc,nt.toneMappingExposure=.92,nt.render(on,i),nt.toneMapping=Go,nt.toneMappingExposure=1}var pn=new ot;on.add(pn);var qt=null,Kt=null;function Lb(i){i.sand.repeat.set(35,35);let e=new He(new Tc(70,64).rotateX(-Math.PI/2),new pt({map:i.sand,roughness:1,bumpMap:i.sand,bumpScale:.6}));e.receiveShadow=!0,on.add(e);let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(30,20,10,.5)"),s.addColorStop(1,"rgba(30,20,10,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new He(new rs(1.1,.9).rotateX(-Math.PI/2),new un({map:new oi(t),transparent:!0,depthWrite:!1}));r.position.y=.005,on.add(r),on.fog=new fc(11123915,25,110);let o=new He(new Vr(60,400,64).rotateX(-Math.PI/2),new un({color:4161434,fog:!0}));o.position.y=-.05,on.add(o)}function Zd(i,e,t){if(!vs[i.id])return;let n=Sl(i.id,"s");Kt&&Kt!==n&&pn.remove(Kt.group),Kt=n,pn.add(n.group),n.setCostume(i.cos[e]),n.setSilhouette(t?1:0),qt&&pn.remove(qt),qt=t?null:Kc([i.color,i.cos[e].c[1],"#cfd8de"]),qt&&(qt.position.set(.62,.95,-.6),qt.rotation.order="ZYX",qt.rotation.set(Math.PI/2,.35,-.07),qt.scale.setScalar(.92),pn.add(qt))}function Db(){let i=innerWidth,e=innerHeight,t=document.querySelector(".panel"),n,s=W("portrait"),r=s.offsetLeft+s.offsetWidth;if(i>e)n={x:r-10,y:30,w:Math.max(140,(t.offsetLeft||i*.55)-r+10),h:e-30};else{let o=Math.max(60,document.querySelector(".top").getBoundingClientRect().bottom+4),a=qn?Math.max(i*.16,r-6):i*.16;n={x:a,y:o,w:Math.min(i*.8,i-a),h:(t.offsetTop||e*.55)-o+2}}return n}function H0(){let i=document.querySelector(".panel"),e=W("select").style;e.setProperty("--sh",i.offsetTop+8+"px"),e.setProperty("--sw",i.offsetLeft+"px")}var xs=null;function Nb(i,e,t,n,s){let r=s.height,o=0,a=r*1.06,c=r*.5,h=a*t/Math.max(120,n.h-16)/(2*Math.tan(ds.degToRad(i.fov/2)));i.position.set(0,c+.25*(1-o),h),i.lookAt(0,c,0),i.setViewOffset(e,t,e/2-(n.x+n.w/2),t/2-(n.y+n.h/2),e,t),i.updateProjectionMatrix()}var fa={},Ub=(i,e)=>fa[i.id+e]||da(i,e);function Jd(i){for(let e=1;e<i.cos.length;e++){let t=i.id+e;if(fa[t])continue;let n=Sl(i.id,"s"),s=Kt;s&&pn.remove(s.group),qt&&(qt.visible=!1),pn.add(n.group);let r=pn.rotation.y;n.setCostume(i.cos[e]),n.setSilhouette(0),n.pose(Qc(1,n.L.fem)),pn.rotation.y=.3;let o=360,a=480,c=nt.getPixelRatio(),l=new Lt(24,o/a,.1,500),h=n.L,u=h.neck+.012,d=u-h.height*.31;l.position.set(0,d+.05,h.height*.62/(2*Math.tan(ds.degToRad(12)))),l.lookAt(0,d,0);let f=innerWidth,g=innerHeight,x=Math.min(1,f/o,g/a),m=Math.floor(o*x),p=Math.floor(a*x);nt.setViewport(0,0,m,p),nt.setScissor(0,0,m,p),nt.setScissorTest(!0),z0(l);let M=document.createElement("canvas");M.width=Math.floor(m*c),M.height=Math.floor(p*c);let _=M.getContext("2d");try{_.drawImage(nt.domElement,0,nt.domElement.height-M.height,M.width,M.height,0,0,M.width,M.height);let v=M.toDataURL("image/jpeg",.9);fa[t]=v}catch{}nt.setScissorTest(!1),nt.setViewport(0,0,f,g),pn.remove(n.group),s&&pn.add(s.group),qt&&(qt.visible=!0),pn.rotation.y=r}}var Fb=i=>'<span class="stars">'+"\u2605".repeat(i)+"<i>"+"\u2605".repeat(6-i)+"</i></span>";function vl(){Js("spots"),V0()}function V0(){_s(".coins").forEach(i=>i.textContent=st(ne.coins)),ne.spots.includes(ne.spot)||(ne.spot="waikiki"),W("slist").innerHTML=Ht.map((i,e)=>{let t=ne.spots.includes(i.id),n=ne.spotBest[i.id];return'<button class="spot'+(i.id===ne.spot?" sel":"")+(t?"":" locked")+'" data-s="'+i.id+'"><img alt="" src="assets/s_'+i.id+'.webp"><div class="lv lv'+i.stars+'">'+i.lv+'</div><div class="pay"><span class="coin">x'+i.coin.toFixed(1)+'</span></div><div class="stx"><div class="sh"><b>'+i.n+"</b>"+Fb(i.stars)+"</div><small>"+i.loc+(n?" \xB7 \uCD5C\uACE0 "+st(n):"")+"</small><p>"+(t?i.desc:"\u{1F512} "+Ht[e-1].n+"\uC5D0\uC11C \uD55C \uD310\uC5D0 "+st(i.need)+"\uC810 \xB7 \uBCF4\uC0C1 "+st(i.prize)+" \uCF54\uC778")+"</p></div></button>"}).join(""),W("bPlay").textContent=Dd(ne.spot).n+"\uC5D0\uC11C \uD30C\uB3C4 \uD0C0\uAE30"}W("slist").onclick=i=>{let e=i.target.closest(".spot");if(!e)return;let t=Ht.findIndex(s=>s.id===e.dataset.s);if(!ne.spots.includes(Ht[t].id))return eo(Ht[t-1].n+"\uC5D0\uC11C "+st(Ht[t].need)+"\uC810\uC744 \uB118\uAE30\uBA74 \uC5F4\uB824\uC694");ne.spot=Ht[t].id,di(ne);let n=W("slist").scrollTop;V0(),W("slist").scrollTop=n};W("bPlay").onclick=()=>hf(rn,!0);W("bSBack").onclick=()=>{Js("select"),mn()};function Ob(i){Ie.spot=i;let e=Gt.ocean.U;e.HOR.value.set(...i.sky[0]),e.uZen.value.set(...i.sky[1]),e.uGrade.value.set(i.sky[2],i.sky[3]),e.uLight.value.set(...i.light),e.uDeep.value.set(...i.deep),e.uMid.value.set(...i.mid),e.uGlow.value.set(...i.glow),e.uWx.value.set(1+(i.storm||0)*2.5+(i.stars-1)*.15,0),Gt.spray.mat.uniforms.uLight.value.set(...i.light),ca.color.setHex(i.sun),ca.intensity=i.storm?1.6:2.4,Gt.coast.set(i)}function Js(i){Ms=i,Ib(i);for(let e of["title","select","spots","hud"])W(e).classList.toggle("on",e===i);i==="title"&&Bb()}var _0;function eo(i){W("toast").textContent=i,W("toast").classList.add("on"),clearTimeout(_0),_0=setTimeout(()=>W("toast").classList.remove("on"),2e3)}function Bb(){let i=Math.max(0,...Object.values(ne.best));W("tbest").innerHTML=(i?"\uCD5C\uACE0 \uAE30\uB85D "+st(i)+"\uC810 \xB7 ":"")+'<span class="coin">'+st(ne.coins)+"</span>"+(kd(ne).some(e=>e.o.price<=ne.coins)?'<br><span style="color:var(--gold);font-weight:800">\u{1F457} \uC0B4 \uC218 \uC788\uB294 \uC758\uC0C1\uC774 \uC788\uC5B4\uC694!</span>':"")}var Ys=i=>ne.unlocked.includes(i.id),mi=i=>ne.wear[i.id]||0,na=(i,e)=>e===0||(ne.owned[i.id]||[]).includes(e),y0=i=>gs.find(e=>e.id===i),G0=i=>i.k==="combo"?(ne.prog[i.id]||0)+"/"+i.goal:st(Math.min(i.goal,ne.prog[i.id]||0))+"/"+st(i.goal);function mn(){let i=ct[rn],e=Ys(i),t=Dn==="shop"?Mn:mi(i);document.documentElement.style.setProperty("--ac",i.color),_s(".coins").forEach(u=>u.textContent=st(ne.coins));let n=W("cards").scrollLeft;W("cards").innerHTML=ct.map((u,d)=>{let f=Ys(u),g=f?"":'<div class="locki">\u{1F512}'+u.need.map(x=>"<i>"+y0(x).s+"</i>").join("")+"</div>";return'<button class="card'+(d===rn?" sel":"")+(f||ea(ne,d)?"":" sil")+'" style="--c:'+u.color+'" data-i="'+d+'"><img alt="" src="'+da(u,f?mi(u):0)+'">'+g+(f&&u.cos.some((x,m)=>!na(u,m)&&x.price<=ne.coins)?'<i class="new"></i>':"")+"<span>"+(f?u.name:ea(ne,d)?u.name+" \uC601\uC785":"???")+"</span></button>"}).join("");{let u=W("cards");if(u.scrollLeft=n,u._c!==rn){u._c=rn;let d=u.children[rn];u.scrollLeft=d.offsetLeft-u.clientWidth/2+d.clientWidth/2}}let s=ea(ne,rn),r=e||s,o=t===0||!!bl[i.id+t],a=fa[i.id+t];W("select").classList.toggle("shopping",Dn==="shop"),W("select").classList.toggle("hero",!0),W("select").classList.toggle("ins",!1),W("portrait").className="portrait"+(r?"":" sil");let c=da(i,e?t:0);if(W("pimg").getAttribute("src")!==c){let u=W("pimg");u.src=c,u.classList.remove("in"),u.offsetWidth,u.classList.add("in"),W("herobg").style.backgroundImage="url("+c+")"}W("herobg").style.display=r?"":"none",a&&!o&&(W("iimg").src=a,W("iname").textContent=i.cos[t].n),W("hname").textContent=r?i.name:"\uC7A0\uAE34 \uB77C\uC774\uB354",W("pname").textContent=i.name,W("hrole").textContent=i.role,W("hbest").textContent=e&&ne.best[i.id]?"\uCD5C\uACE0 "+st(ne.best[i.id]):"",W("bZoom").textContent=qn?"\u{1F4F7} \uD504\uB85C\uD544 \uBCF4\uAE30":"\u{1F504} 3D \uBCF4\uAE30",W("cname").textContent=e?i.name:"\uC7A0\uAE34 \uB77C\uC774\uB354",W("crole").textContent=i.role,W("cbest").textContent=e&&ne.best[i.id]?"\uCD5C\uACE0 "+st(ne.best[i.id]):"",s&&(W("hbest").textContent="\uC601\uC785\uD560 \uC218 \uC788\uC5B4\uC694!"),W("cdesc").textContent=r?i.desc:"\uBBF8\uC158\uC744 \uB2EC\uC131\uD574 \uC0C8 \uB77C\uC774\uB354\uB97C \uC601\uC785\uD558\uC138\uC694.",W("stats").innerHTML=f0.map(([u,d])=>'<div class="stat"><label>'+d+'</label><div><i style="width:'+i.st[u]*10+'%"></i></div><u>'+i.st[u]+"</u></div>").join(""),W("stats").style.display=!e&&innerHeight<900&&innerWidth<innerHeight?"none":"",W("need").style.display=e?"none":"",W("need").innerHTML=e?"":(i.price?'<div class="'+(ne.coins>=i.price?"ok":"")+'"><span>\uC601\uC785 \uBE44\uC6A9</span><span class="coin">'+st(i.price)+"</span></div>":"")+(Ys(ct[rn-1])?"":"<div><span>\uBA3C\uC800 \uC55E \uB77C\uC774\uB354\uB97C \uD574\uAE08\uD558\uC138\uC694</span></div>")+i.need.map(u=>{let d=y0(u),f=ne.done.includes(u);return'<div class="'+(f?"ok":"")+'"><span>'+(f?"\u2713 ":"")+d.t+"</span><span>"+G0(d)+"</span></div>"}).join(""),W("selBody").style.display=Dn==="shop"?"none":"",W("shopBody").style.display=Dn==="shop"?"":"none",W("selT").textContent=Dn==="shop"?"\uC758\uC0C1 \uC0C1\uC810":"\uB77C\uC774\uB354 \uC120\uD0DD",W("bShop").disabled=!e;let l=e?i.cos.filter((u,d)=>!na(i,d)&&u.price<=ne.coins).length:0;W("bShop").innerHTML="\u{1F457} \uC758\uC0C1 \uC0C1\uC810"+(l?'<span class="badge">\uC0B4 \uC218 \uC788\uC5B4\uC694 '+l+"</span>":""),W("bZoom").style.visibility=e?"":"hidden";let h=W("bGo");if(Dn==="shop"){W("items").innerHTML=i.cos.map((d,f)=>'<button class="item'+(f===Mn?" sel":"")+(d.micro?" prem":"")+'" data-i="'+f+'"><img alt="" src="'+Ub(i,f)+'"><div>'+(d.micro?"<em>\u2605 \uD504\uB9AC\uBBF8\uC5C4</em>":"")+"<b>"+d.n+"</b><small>"+(mi(i)===f?'<span class="ok">\uCC29\uC6A9 \uC911</span>':na(i,f)?"\uBCF4\uC720":'<span class="coin'+(d.price<=ne.coins?" can":"")+'">'+st(d.price)+"</span>")+"</small></div></button>").join("");let u=i.cos[Mn];h.disabled=mi(i)===Mn,h.textContent=mi(i)===Mn?"\uCC29\uC6A9 \uC911":na(i,Mn)?"\uCC29\uC6A9\uD558\uAE30":ne.coins>=u.price?st(u.price)+" \uCF54\uC778\uC73C\uB85C \uAD6C\uB9E4":st(u.price-ne.coins)+" \uCF54\uC778\uC774 \uB354 \uD544\uC694\uD574\uC694 ("+st(ne.coins)+"/"+st(u.price)+")",W("note").textContent="\uD30C\uB3C4 \uC704 \uCF54\uC778\uACFC \uC810\uC218\xB7\uD2B8\uB9AD \uBCF4\uB108\uC2A4\uB85C \uBAA8\uC544\uC694"}else s?(h.disabled=!1,h.textContent=ne.coins>=i.price?st(i.price)+" \uCF54\uC778\uC73C\uB85C \uC601\uC785":st(i.price-ne.coins)+" \uCF54\uC778\uC774 \uB354 \uD544\uC694\uD574\uC694 ("+st(ne.coins)+"/"+st(i.price)+")",W("note").textContent=""):(h.disabled=!e||!vs[i.id],h.textContent=e?vs[i.id]?"\uB2E4\uC74C \xB7 \uC11C\uD551 \uC7A5\uC18C \uC120\uD0DD":"\uBD88\uB7EC\uC624\uB294 \uC911\u2026":"\u{1F512} \uC7A0\uAE40",W("note").textContent="");Zd(i,t,!e),H0()}async function W0(i){rn=i,Mn=mi(ct[i]);let e=ct[i];if(Ys(e)&&(ne.sel=e.id,di(ne)),Zs=3,mn(),!vs[e.id]){Kt&&(pn.remove(Kt.group),Kt=null),qt&&(pn.remove(qt),qt=null);try{await ta(e.id)}catch{eo("\uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694");return}}await hl(),Jd(e),rn===i&&mn()}W("cards").onclick=i=>{let e=i.target.closest(".card");if(!e)return;let t=+e.dataset.i;if(Dn==="shop"&&!Ys(ct[t]))return eo("\uC7A0\uAE34 \uB77C\uC774\uB354\uC608\uC694");W0(t)};W("items").onclick=i=>{let e=i.target.closest(".item");e&&(Mn=+e.dataset.i,mn())};W("portrait").onclick=()=>{qn&&(qn=!1,mn())};W("bZoom").onclick=()=>{qn=!1,ti=.3,Zs=4,mn()};W("inset").onclick=()=>{qn=!1,ti=.3,Zs=4,mn()};W("bShop").onclick=()=>{Dn="shop",qn=!1,ti=.3,Mn=mi(ct[rn]),mn()};W("bBack").onclick=()=>{Dn==="shop"?(Dn="select",qn=!1,mn()):Js("title")};W("bStart").onclick=()=>ra();function ra(i){Dn="select",qn=!1,Js("select"),W0(i??Math.max(0,ct.findIndex(e=>e.id===ne.sel)))}W("bGo").onclick=()=>{let i=ct[rn];if(Dn==="select"){if(Ys(i))return vl();if(!ea(ne,rn))return;if(ne.coins<i.price)return eo("\uCF54\uC778\uC774 "+st(i.price-ne.coins)+"\uAC1C \uBD80\uC871\uD574\uC694");ne.coins-=i.price,ne.unlocked.push(i.id),ne.sel=i.id,di(ne),et.buy(),mn(),lf([i],mn);return}let e=i.cos[Mn];if(!na(i,Mn)){if(ne.coins<e.price)return eo("\uCF54\uC778\uC774 "+(e.price-ne.coins)+"\uAC1C \uBD80\uC871\uD574\uC694");ne.coins-=e.price,(ne.owned[i.id]=ne.owned[i.id]||[]).push(Mn),et.buy(),eo(e.n+" \uAD6C\uB9E4 \uC644\uB8CC!")}ne.wear[i.id]=Mn,di(ne),mn()};{let i=null,e=W("stage");e.onpointerdown=t=>{i={x:t.clientX},la=0,e.setPointerCapture(t.pointerId)},e.onpointermove=t=>{if(!i)return;let n=(t.clientX-i.x)*.012;i.x=t.clientX,ti+=n,la=n*40,Zs=4},e.onpointerup=e.onpointercancel=()=>{i=null}}function to(i,e){let t=W("mbox");t.className="box"+(e?" "+e:""),t.innerHTML=i,t.scrollTop=0;let n=t.querySelector(".stickyr");if(n){let s=document.createElement("div");for(s.className="mbody";t.firstChild!==n;)s.appendChild(t.firstChild);t.prepend(s),n.className="rfoot",t.classList.add("split")}W("modal").classList.add("on")}function _l(){W("modal").classList.remove("on")}var M0='<div class="stickyr"><button class="btn sub" data-close>\uB2EB\uAE30</button></div>',qs=(i,e)=>'<div class="tl"><h3>'+i+"</h3>"+e.map(([t,n])=>"<div><span>"+t+"</span><b>"+n+"</b></div>").join("")+"</div>",b0='<div class="stickyr"><button class="btn" data-close>\uB2EB\uAE30</button></div>',S0=()=>qs("\uACF5\uC911 \uAE30\uC220 \xB7 \uBC84\uD2BC",[["\uC2A4\uD540: 360. \uAFB9 \uB204\uB974\uBA74 540\xB7720\xB7900","\uC2A4\uD540"],["\uBC31\uD50C\uB9BD \xB7 \uD504\uB860\uD2B8\uD50C\uB9BD \xB7 \uB85C\uB370\uC624 \uD50C\uB9BD","\uD50C\uB9BD"],["\uC288\uD37C\uB9E8 \xB7 \uC54C\uB9AC\uC6C1 \xB7 \uC1FC\uBE57","\uC2A4\uD398\uC15C"],["\uC778\uB514 \xB7 \uBA54\uC18C\uB4DC \xB7 \uBBA4\uD2B8 \uADF8\uB7A9 \xB7 \uBC31 \uC544\uCE58 \uC5D0\uC5B4 (\uC548\uC804, \uAFB9 \uB204\uB974\uBA74 \uB871)","\uADF8\uB7A9"]])+qs("\uACF5\uC911 \uAE30\uC220 \xB7 \uC2A4\uC640\uC774\uD504",Object.values(Vs).filter(i=>i.how).map(i=>[i.n,i.how]))+qs("\uD30C\uB3C4 \uC704 \uAE30\uC220",[["\uD30C\uB3C4 \uC704\uCABD: \uC2A4\uB0C5 \xB7 \uD50C\uB85C\uD130 \xB7 \uB808\uC774\uBC31","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uB3C4 \uC911\uAC04: \uCEF7\uBC31 \xB7 360 \uC2AC\uB77C\uC774\uB4DC","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uB3C4 \uC544\uB798\uCABD: \uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 \uCEF7\uBC31 \xB7 \uC18C\uC6B8 \uC544\uCE58","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uC6CC \uCE74\uBE59","\uD06C\uAC8C \uD55C \uBC88 \uD134"],["\uB9AC\uC5D4\uD2B8\uB9AC","\uAF2D\uB300\uAE30\uC5D0\uC11C \uAE09\uBC18\uC804"],["\uD29C\uBE0C \uB77C\uC774\uB4DC (\uC2A4\uD1A8\uB85C \uB354 \uAE4A\uAC8C)","\uD29C\uBE0C \uC544\uB798\uCABD"],["\uD074\uB85C\uC988\uC544\uC6C3 \uB3CC\uD30C","\uC810\uD504\xB7\uD50C\uB85C\uD130"],["\uCD94\uACA9 \uD0C8\uCD9C","\uB05D\uAE4C\uC9C0 \uB3C4\uB9DD"]])+qs("\uC810\uC218 \uD301",[["\uB9E4\uBC88 \uB2E4\uB978 \uAE30\uC220\uC744 \uC4F0\uC138\uC694. \uAC19\uC740 \uAE30\uC220\uC744 \uBC18\uBCF5\uD558\uBA74 \uC810\uC218\uAC00 \uC904\uC5B4\uC694","\uB2E4\uC591\uC131"],["\uAE30\uC220\uC744 \uC774\uC5B4 \uAC00\uBA74 \uBC30\uC218 \uCD5C\uB300 x10","\uCF64\uBCF4"],[Fd.map(i=>i.n).join(", "),"\uC774\uB984 \uCF64\uBCF4"]]),oa={missions:()=>'<h2>\uBBF8\uC158</h2><div class="lead">\uBBF8\uC158\uC744 \uB2EC\uC131\uD558\uBA74 \uCF54\uC778\uC744 \uBC1B\uACE0 \uC0C8 \uB77C\uC774\uB354\uB97C \uCC28\uB840\uB85C \uC601\uC785\uD560 \uC218 \uC788\uC5B4\uC694. \uC5B4\uB824\uC6B4 \uC7A5\uC18C\uC77C\uC218\uB85D \uCF54\uC778\uC774 \uB9CE\uC544\uC694.</div>'+gs.map(i=>{let e=ne.done.includes(i.id),t=Math.min(i.goal,ne.prog[i.id]||0),n=ct.findIndex(s=>s.need&&s.need.includes(i.id));return'<div class="mis'+(e?" done":"")+'"><div class="mt"><span>'+(e?"\u2713 ":"")+i.t+'</span><span class="coin">'+i.reward+'</span></div><div class="bar"><i style="width:'+t/i.goal*100+'%"></i></div><small><span>'+(n>0?n+1+"\uBC88\uC9F8 \uB77C\uC774\uB354 \uD574\uAE08 \uC870\uAC74":"\uBCF4\uB108\uC2A4 \uBBF8\uC158")+"</span><span>"+(e?"\uC644\uB8CC":G0(i))+"</span></small></div>"}).join("")+M0,help:()=>"<h2>\uC870\uC791\uBC95</h2>"+qs("\uAE30\uBCF8",[["\uC704(\uC67C\uCABD)\uB85C \uC624\uB974\uACE0 \uC544\uB798(\uC624\uB978\uCABD)\uB85C \uB0B4\uB824\uAC00\uC694","\uB4DC\uB798\uADF8"],["\uC704\uC544\uB798\uB85C \uC624\uB974\uB0B4\uB9AC\uBA74 \uBE68\uB77C\uC838\uC694","\uD38C\uD551"],["\uC18D\uB3C4 \uAC8C\uC774\uC9C0\uAC00 \uD770 \uC120\uC744 \uB118\uC73C\uBA74","\uC810\uD504"],["\uBE68\uAC04 \uC810\uC120 \uAE30\uC220\uC740 \uCC29\uC9C0\uC5D0 \uC2E4\uD328\uD558\uBA74 -"+Vt.fall+"\u26A1. \uADF8\uB7A9\uACFC \uC288\uD37C\uB9E8\uC740 \uC548\uC804","\uC8FC\uC758"],["\u26A0 \uC7A5\uC560\uBB3C\uC5D0 \uBD80\uB52A\uD788\uBA74 \uC5D0\uB108\uC9C0\uAC00 \uAE4E\uC5EC\uC694 (\uD574\uCD08\xB7\uBD80\uC720\uBB3C -8 ~ \uBC14\uC704 -30)","\uC7A5\uC560\uBB3C"],["\uBC14\uC9DD \uD53C\uD558\uAC70\uB098, \uC810\uD504\uD574 \uD2B8\uB9AD\uC744 \uC4F0\uBA70 \uB118\uC73C\uBA74 \uC810\uC218\uC640 \uC5D0\uB108\uC9C0 \uBCF4\uB108\uC2A4","\uD68C\uD53C"],["\uC5D0\uB108\uC9C0\uAC00 0\uC774 \uB418\uBA74 \uB05D. \uC624\uB798 \uD0C8\uC218\uB85D, \uC5B4\uB824\uC6B4 \uACF3\uC77C\uC218\uB85D \uBE68\uB9AC \uC904\uC5B4\uC694","\u26A1 \uC5D0\uB108\uC9C0"],["\uD070 \uD2B8\uB9AD\uC77C\uC218\uB85D \uB9CE\uC774 \uCDA9\uC804. \uCF64\uBCF4\xB7\uD29C\uBE0C\xB7\u26A1 \uC544\uC774\uD15C\uC73C\uB85C\uB3C4 \uCC44\uC6CC\uC694","\uCDA9\uC804"],["\uC18D\uB3C4\uB97C \uB0B4\uC11C \uD30C\uC6CC\uC874\uC744 \uB530\uB77C\uAC00\uBA74 \uC870\uAE08\uC529 \uCDA9\uC804\uB3FC\uC694 (HUD\uC5D0 \u26A1 \uD30C\uC6CC\uC874 \uD45C\uC2DC)","\uD30C\uC6CC\uC874"],["\uCF54\uC778 + \uC810\uC218\xB7\uD2B8\uB9AD \uBCF4\uB108\uC2A4\uB85C \uC758\uC0C1\uC744 \uC0AC\uC694","\uCF54\uC778"],["\uC5B4\uB824\uC6B4 \uC7A5\uC18C\uC77C\uC218\uB85D \uCF54\uC778 \uBC30\uC218\uAC00 \uCEE4\uC694","\uC7A5\uC18C"],["\uD770 \uBB3C\uC0B4\xB7\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uAC78\uB9AC\uBA74 \uC5D0\uB108\uC9C0\uAC00 \uC904\uC5B4\uC694. \uC5B4\uB824\uC6B4 \uACF3\uC77C\uC218\uB85D \uB9CE\uC774 \uC904\uC5B4\uC694","\uC704\uD5D8"]])+S0()+qs("\uD0A4\uBCF4\uB4DC",[["\uC870\uD5A5","\uBC29\uD5A5\uD0A4/WASD"],["\uC810\uD504 \xB7 \uD30C\uB3C4 \uAE30\uC220","Space \xB7 E/F"],["\uC2A4\uD540 \xB7 \uD50C\uB9BD \xB7 \uADF8\uB7A9 \xB7 \uC2A4\uD398\uC15C","J \xB7 K \xB7 L \xB7 I"],["\uC77C\uC2DC\uC815\uC9C0","Esc"]])+b0,tricks:()=>"<h2>\uAE30\uC220 \uBAA9\uB85D</h2>"+S0()+b0,tut:()=>'<h2>\uD30C\uB3C4 \uD0C0\uAE30 \uAC00\uC774\uB4DC</h2><div class="lead">\u26A1 \uC5D0\uB108\uC9C0\uAC00 \uB2E4 \uB2F3\uAE30 \uC804\uAE4C\uC9C0 \uB2EC\uB9AC\uC138\uC694. \uD2B8\uB9AD\uACFC \uD29C\uBE0C\uB85C \uCDA9\uC804\uD558\uACE0, \u26A0 \uC7A5\uC560\uBB3C\uC740 \uD53C\uD558\uC138\uC694.</div>'+qs("\uB531 \uB124 \uAC00\uC9C0\uB9CC \uAE30\uC5B5\uD558\uC138\uC694",[[af?"\uD654\uBA74\uC744 \uC704\uC544\uB798\uB85C \uB04C\uC5B4 \uC18D\uB3C4 \uC62C\uB9AC\uAE30":"\u2191\u2193 \uD0A4\uB85C \uC624\uB974\uB0B4\uB9AC\uBA70 \uC18D\uB3C4 \uC62C\uB9AC\uAE30","1 \uD38C\uD551"],["\uBCF4\uB77C \uBC84\uD2BC\uC73C\uB85C \uD30C\uB3C4 \uC704 \uAE30\uC220 \uC4F0\uAE30","2 \uAE30\uC220"],["\uC18D\uB3C4\uACC4\uAC00 \uC8FC\uD669\uC0C9\uC774\uBA74 \uC810\uD504! \uAFB9 \uB204\uB974\uBA74 \uB354 \uB3CC\uC544\uC694","3 \uC5D0\uC5B4"],["\uD29C\uBE0C\uB97C \uB9CC\uB098\uBA74 \uC544\uB798\uCABD\uC5D0\uC11C \uBC84\uD2F0\uAE30","4 \uD29C\uBE0C"]])+'<p class="help" style="margin-top:8px">\uB2E4\uB978 \uAE30\uC220\uC744 \uACE8\uACE0\uB8E8 \uC774\uC73C\uBA74 \uC810\uC218\uAC00 \uCEE4\uC838\uC694. \uC804\uCCB4 \uBAA9\uB85D\uC740 \uC77C\uC2DC\uC815\uC9C0 \uBA54\uB274\uC5D0 \uC788\uC5B4\uC694.</p><div class="stickyr"><div class="row"><button class="btn sub" data-open="tricks">\uAE30\uC220 \uBAA9\uB85D</button><button class="btn" data-a="resume" id="bTut">\uCD9C\uBC1C!</button></div></div>',options:()=>{let i=(e,t)=>'<div class="seg">'+t.map(([n,s])=>'<button data-k="'+e+'" data-v="'+n+'" class="'+(String(ne[e])===String(n)?"sel":"")+'">'+s+"</button>").join("")+"</div>";return'<h2>\uC124\uC815</h2><div class="opt">\uD654\uC9C8'+i("q",[["auto","\uC790\uB3D9"],["high","\uB192\uC74C"],["mid","\uC911\uAC04"],["low","\uB0AE\uC74C"]])+'</div><div class="opt">\uC18C\uB9AC<input type="range" min="0" max="1" step="0.05" value="'+ne.vol+'" id="vol"></div><div class="opt">\uBC30\uACBD \uC74C\uC545'+i("music",[[!0,"\uCF1C\uAE30"],[!1,"\uB044\uAE30"]])+'</div><div class="opt" style="border:0"><span style="opacity:.6;font-size:12px">\uD604\uC7AC \uD654\uC9C8: '+["\uB0AE\uC74C","\uC911\uAC04","\uB192\uC74C"][ys]+'</span><a href="CREDITS.txt" target="_blank" rel="noopener" style="color:#9fe;font-size:12px">\uC81C\uC791 \uC815\uBCF4</a></div>'+M0},pause:()=>'<h2>\uC77C\uC2DC\uC815\uC9C0</h2><div class="lead">'+Ie.spot.n+" \xB7 "+"\u2605".repeat(Ie.spot.stars)+" "+Ie.spot.lv+'</div><div style="display:grid;gap:8px"><button class="btn" data-a="resume">\uACC4\uC18D\uD558\uAE30</button><button class="btn sub" data-open="tricks">\u{1F4D6} \uAE30\uC220 \uBAA9\uB85D</button><button class="btn sub" data-a="retry">\uB2E4\uC2DC \uD558\uAE30</button><button class="btn sub" data-a="spots">\uC7A5\uC18C \uBC14\uAFB8\uAE30</button><button class="btn sub" data-open="options">\uC124\uC815</button><button class="btn sub" data-a="quit">\uADF8\uB9CC\uB450\uAE30</button></div>'},Xs="";document.addEventListener("click",i=>{let e=i.target.closest("[data-open]");if(e)return Xs=e.dataset.open,to(oa[Xs]());if(i.target.closest("[data-close]")){bn?(Xs=Xs==="tricks"&&no?"tut":"pause",to(oa[Xs]())):_l();return}let t=i.target.closest("[data-k]");if(t){let s=t.dataset.k,r=t.dataset.v;return ne[s]=r==="true"?!0:r==="false"?!1:r,di(ne),s==="q"&&Yd(),s==="music"&&Je.setMusic(ne.music),to(oa.options())}let n=i.target.closest("[data-a]");if(n){let s=n.dataset.a;if(_l(),bn=!1,no&&(no=!1,ne.tut=1,di(ne),Y0()),s==="shop"){Ie.stop();let r=+n.dataset.c;ra(r),Dn="shop",qn=!0,ti=.3,Mn=+n.dataset.i,mn();return}if(s==="spot"){Ie.stop(),ne.spot=n.dataset.s,di(ne),vl();return}if(s==="hire"){Ie.stop(),ra(+n.dataset.c);return}if(s==="spots"){Ie.stop(),vl();return}s==="retry"&&hf(rn),s==="quit"&&(Ie.stop(),ra(rn))}});document.addEventListener("input",i=>{i.target.id==="vol"&&(ne.vol=+i.target.value,Je.setVol(ne.vol),di(ne))});var X0=[],$d=null,jd=[];function lf(i,e){X0=[...i],$d=e,q0()}function q0(){let i=X0.shift(),e=W("reveal");if(jd.forEach(clearTimeout),!i){e.className="scr",$d&&$d();return}e.style.setProperty("--ac",i.color),W("rimg").src=da(i,0),W("rname").textContent=i.name,W("rrole").textContent=i.role+" \uD569\uB958!",e.className="scr",e.offsetWidth,e.className="scr on",jd=[setTimeout(()=>e.classList.add("pre"),1e3),setTimeout(()=>{e.className="scr on go",et.unlock()},1700)]}W("bRev").onclick=()=>{W("reveal").classList.contains("go")&&q0()};W("reveal").onclick=i=>{i.target!==W("bRev")&&!W("reveal").classList.contains("go")&&(jd.forEach(clearTimeout),W("reveal").className="scr on go",et.unlock())};var w0,pa=(i,e=1800)=>{W("hint").textContent=i,W("hint").classList.add("on"),clearTimeout(w0),w0=setTimeout(()=>W("hint").classList.remove("on"),e)},Vd=null,Ks={pop(i,e,t){if(!i)return;let n=document.createElement("div");n.className="pop "+(t||""),n.innerHTML=i+(e?"<span>"+e+"</span>":"");let s=W("pops");for(W("live").after(n),Vd=n,t==="big"&&[...s.querySelectorAll(".pop.tk")].forEach(r=>r.remove());s.children.length>4;)s.lastChild.remove();if(setTimeout(()=>{window.__hold||n.remove()},1500),Ie.combo>1&&tf!==Ie.combo){let r=W("combo");r.classList.remove("bump"),r.offsetWidth,r.classList.add("bump")}tf=Ie.combo},cut(i,e,t,n=1){if(Ie.noFx||Ie.ended||Ms!=="hud")return;let s=Ie.time,r=s-ul;if(r<.4?n<=Qd:r<(n>=3?5:9))return;ul=r<.4?ul:s,Qd=n,W("cutb").textContent=e,W("cuts").textContent=t||"";let o=W("cutin"),a=W("avatar");o.className=i,a.classList.remove("bump"),o.offsetWidth,o.className=i+(window.__hold?" on hold":" on"),a.classList.add("bump"),clearTimeout(ef),ef=setTimeout(()=>{window.__hold||aa()},1400)},energy(i){let e=W("endelta"),t=performance.now();i>0&&e._v>0&&t-e._t<250&&(i+=e._v),e._v=i,e._t=t,e.textContent=(i>0?"+":"")+i+"\u26A1",e.className="",e.offsetWidth,e.className=i>0?"up":"dn"},tag(i,e){if(!Vd)return;let t=document.createElement("em");t.textContent=i,e||(t.className="rep"),Vd.prepend(t),t.style.margin="0 6px 0 0"},live(i){W("live").textContent=i&&Ie.air?i:i?i+"\u2026":""},section(i){W("bnt").textContent=i.n,W("bns").textContent=i.tip;let e=W("banner");e.classList.remove("on"),e.offsetWidth,e.classList.add("on")},hint:pa,air(i){W("ctl").classList.toggle("air",i),i&&!window.__hold&&aa(),i&&(Wi(),E0||(E0=!0,pa(af?"\uBC84\uD2BC\uC774\uB098 \uC2A4\uC640\uC774\uD504\uB85C \uD2B8\uB9AD! \uC2A4\uD540\uC740 \uAFB9 \uB20C\uB7EC \uBCF4\uC138\uC694":"J K L I \uD0A4\uB85C \uD2B8\uB9AD! \uAFB9 \uB204\uB974\uBA74 \uB354 \uB3CC\uC544\uC694",2600)))},boost(i,e){let t=W("boostfx");t&&(t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),120+260*i)),i>=.8?Ks.pop("\uBE45 \uC5D0\uC5B4!","+"+e.toFixed(1)+" \uAC00\uC18D","boost"):i>=.35&&Ks.pop("\uC5D0\uC5B4 \uBD80\uC2A4\uD2B8!","+"+e.toFixed(1),"air")},pump(){Ks.pop("\uD38C\uD551! \uC18D\uB3C4 UP","","air")},wipe(i){aa(),W("why").textContent=i;let e=W("flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Wi()},end(i){zb(i)}},ul=-99,Qd=0,ef;function aa(){clearTimeout(ef),W("cutin").className="",W("avatar").classList.remove("bump")}var kb=(i,e)=>"assets/c_"+i.id+(bl[i.id+e]?e:0)+".webp",E0=!1,tf=1,nf=0,no=!1,Y0=()=>pa(nf++<2?af?"\uD654\uBA74\uC744 \uC704\uC544\uB798\uB85C \uB04C\uC5B4 \uD38C\uD551\uD558\uBA74 \uBE68\uB77C\uC838\uC694":"\u2191\u2193 \uD0A4\uB85C \uD38C\uD551\uD574 \uC18D\uB3C4\uB97C \uC62C\uB9AC\uC138\uC694":"\uC88B\uC740 \uD30C\uB3C4\uC608\uC694!",3200);function hf(i,e){rn=i;let t=ct[i];_l(),bn=!1,Js("hud"),$s.clear(),Wi(),W("ctl").classList.remove("air"),W("flash").classList.remove("on"),W("banner").classList.remove("on"),_s(".pop").forEach(s=>s.remove()),aa(),ul=-99,Qd=0,document.documentElement.style.setProperty("--ac",t.color),W("avimg").src=W("cutimg").src=kb(t,mi(t)),Ob(Dd(ne.spot));let n=Sl(t.id,"g");if(n.setHairLod(ys>=2&&!Xd),Ie.start(t,n,t.cos[mi(t)]),Ie.input=0,Ks.live(""),Jb(),yl(),df(),no=!!e&&!ne.tut,no)bn=!0,Xs="tut",to(oa.tut());else{Y0();let s=Ie.spot;Ks.section({n:s.n,tip:"\u2605".repeat(s.stars)+" "+s.lv+" \xB7 \uCF54\uC778 x"+s.coin.toFixed(1)})}}function zb(i){let e=Ie,t=e.ch,n={score:Math.floor(e.score),tricks:e.tricks,moves:e.moves,finished:!i,time:Math.floor(e.time),en:Math.round(e.enGain),combo:e.maxCombo,coins:e.coins,tube:Math.floor(e.tubeBest)},s=ne.best[t.id]||0,r=n.score>s,o=e.spot,a=Bd(ne,t.id,n,Ht,o);L0.has("unlock")&&(ne.unlocked=ct.map(C=>C.id),ne.spots=Ht.map(C=>C.id));let c=kd(ne),l=c.filter(C=>C.o.price<=ne.coins),h=l.find(C=>C.c===t)||l[0],u=a.newSpots[0],d=a.ready[0],f=Ht[Ht.indexOf(o)+1],x=(u?'<button class="buytip can" data-a="spot" data-s="'+u.id+'">\u{1F30A} \uC0C8 \uC7A5\uC18C \uD574\uAE08! '+u.n+" ("+u.lv+" \xB7 \uCF54\uC778 x"+u.coin.toFixed(1)+") \u203A</button>":f&&!ne.spots.includes(f.id)?'<div class="buytip">'+f.n+" \uD574\uAE08\uAE4C\uC9C0: "+o.n+"\uC5D0\uC11C "+st(f.need)+'\uC810<div class="cbar" style="margin-top:6px"><i style="width:'+Math.min(100,ne.spotBest[o.id]/f.need*100)+'%"></i></div></div>':"")+(d?'<button class="buytip can" data-a="hire" data-c="'+ct.indexOf(d)+'">\u{1F3C4} '+d.name+" \uC601\uC785 \uAC00\uB2A5 \xB7 "+st(d.price)+" \uCF54\uC778 \u203A</button>":"")+(h?'<button class="buytip can" data-a="shop" data-c="'+ct.indexOf(h.c)+'" data-i="'+h.i+'">\u{1F457} \uC0B4 \uC218 \uC788\uB294 \uC758\uC0C1 '+l.length+"\uAC1C! "+(h.c.name+" \xB7 "+h.o.n)+" \u203A</button>":c.length?'<div class="buytip">'+c[0].o.n+"\uAE4C\uC9C0 "+st(c[0].o.price-ne.coins)+' \uCF54\uC778 \uB0A8\uC558\uC5B4\uC694<div class="cbar" style="margin-top:6px"><i style="width:'+ne.coins/c[0].o.price*100+'%"></i></div></div>':""),m=(C,E,T)=>"<div"+(T?' class="'+T+'"':"")+"><span>"+C+"</span><span>"+E+"</span></div>",p=mi(t),_='<div class="rhero"><img class="rp" alt="" src="'+da(t,p)+'">'+""+'<div class="rht"><h2>\uC5D0\uB108\uC9C0 \uC18C\uC9C4!</h2><div class="lead">'+(i?e.reason+" \xB7 "+n.time+"\uCD08":t.name+" \xB7 "+o.n+"\uC5D0\uC11C "+n.time+"\uCD08 \uB77C\uC774\uB529")+'</div><div class="bigs" id="rscore">'+st(n.score)+'</div><div class="nb">'+(r?"\u2605 \uCD5C\uACE0 \uAE30\uB85D \uACBD\uC2E0!":"\uCD5C\uACE0 \uAE30\uB85D "+st(s))+'</div></div></div><div class="rbody"><div class="kv"><div>\uB77C\uC774\uB529 \uC2DC\uAC04<b>'+n.time+"\uCD08</b></div><div>\uCDA9\uC804\uD55C \uC5D0\uB108\uC9C0<b>\u26A1"+st(n.en)+"</b></div><div>\uCD5C\uC7A5 \uD29C\uBE0C<b>"+e.tubeBest.toFixed(1)+"\uCD08</b></div><div>\uC5D0\uC5B4 \uD2B8\uB9AD<b>"+n.tricks+"\uD68C</b></div><div>\uD30C\uB3C4 \uAE30\uC220<b>"+n.moves+"\uD68C</b></div><div>\uCD5C\uB300 \uCF64\uBCF4<b>x"+n.combo+"</b></div>"+(e.maxTrick?'<div class="wide">\uBCA0\uC2A4\uD2B8 \uAE30\uC220<span> </span><b>'+e.maxTrick+" +"+st(e.maxTrickP)+"</b></div>":"")+'</div><div class="earn">'+m("\uBAA8\uC740 \uCF54\uC778","+"+n.coins)+m("\uC810\uC218 \uBCF4\uB108\uC2A4","+"+n.scoreCoins)+m("\uD2B8\uB9AD \uBCF4\uB108\uC2A4","+"+n.trickCoins)+(n.finishCoins?m("\uC2DC\uAC04 \uBCF4\uB108\uC2A4","+"+n.finishCoins):"")+(n.spotCoins?m("\uC7A5\uC18C \uBCF4\uB108\uC2A4 x"+o.coin.toFixed(1),"+"+n.spotCoins):"")+(n.spotPrize?m("\uC7A5\uC18C \uD574\uAE08 \uBCF4\uC0C1","+"+n.spotPrize):"")+(n.missionCoins?m("\uBBF8\uC158 \uBCF4\uC0C1","+"+n.missionCoins):"")+m("\uC774\uBC88\uC5D0 \uD68D\uB4DD","+"+st(n.earned),"tot")+m("\uBCF4\uC720 \uCF54\uC778",'<span class="coin" id="rbal">'+st(ne.coins)+"</span>","bal")+"</div>"+x+a.newly.map(C=>'<div class="tag">\u{1F3AF} \uBBF8\uC158 \uC644\uB8CC: '+C.t+" (+"+C.reward+")</div>").join("")+'</div><div class="rfoot"><div class="row"><button class="btn sub" data-a="quit" id="bQuit">\uB77C\uC774\uB354</button><button class="btn sub" data-a="spots" id="bSpots">\uC7A5\uC18C</button><button class="btn" data-a="retry" id="bRetry">\uB2E4\uC2DC \uD558\uAE30</button></div></div>';Wi(),aa(),W("hint").classList.remove("on"),i||et.good(5);let v=()=>to(_,"res");a.unlocked.length?lf(a.unlocked,v):v()}function uf(){Ms!=="hud"||bn||Ie.ended||(bn=!0,Wi(),$s.clear(),Xs="pause",to(oa.pause()))}W("bPause").onclick=uf;document.addEventListener("visibilitychange",()=>{document.hidden?(uf(),Je.suspend()):Je.ctx&&Je.ctx.resume()});var $s=new Set,yn=null,Yt=null,ma=null;function Wi(){yn=null,Yt&&clearTimeout(Yt.to),Yt=null,ma=null,W("stick").style.display="none",_s(".cb.dn").forEach(i=>i.classList.remove("dn")),Ie&&(Ie.input=0,Ie.release())}var Hb=()=>Math.max(45,Math.min(innerWidth,innerHeight)*.14),Vb=["spinL","fflip","flip","rodeo","spin","oop","grab","method"],Gb=W("hud");Gb.addEventListener("pointerdown",i=>{if(i.target.closest("button")||bn||!Ie)return;if(Ie.state==="air"){Yt&&Wi();let t=Yt={id:i.pointerId,x:i.clientX,y:i.clientY,done:!1};t.to=setTimeout(()=>{Yt===t&&!t.done&&!bn&&(t.done=!0,Ie.doTrick("superman",!0))},300);return}if(yn)return;yn={id:i.pointerId,x:i.clientX,y:i.clientY};let e=W("stick");e.style.display="block",e.style.left=i.clientX+"px",e.style.top=i.clientY+"px",e.firstChild.style.transform=""});addEventListener("pointermove",i=>{if(Yt&&i.pointerId===Yt.id){if(Yt.done)return;let c=i.clientX-Yt.x,l=i.clientY-Yt.y;if(Math.hypot(c,l)>10&&clearTimeout(Yt.to),Math.hypot(c,l)>34){Yt.done=!0,clearTimeout(Yt.to);let h=(Math.round(Math.atan2(-l,c)/(Math.PI/4))+8)%8;Ie.doTrick(Vb[h],!0)}return}if(!yn||i.pointerId!==yn.id)return;let e=i.clientX-yn.x,t=i.clientY-yn.y,n=Hb(),s=(-t-e*.8)/n,r=Math.hypot(e,t);if(r>n*1.2){let c=(r-n*1.2)/r;yn.x+=e*c,yn.y+=t*c,e*=1-c,t*=1-c,W("stick").style.left=yn.x+"px",W("stick").style.top=yn.y+"px"}s=Math.max(-1,Math.min(1,s));let o=Math.abs(s);Ie.input=o<.06?0:Math.sign(s)*Math.pow((o-.06)/.94,.85);let a=Math.min(1,40/(Math.hypot(e,t)||1));W("stick").firstChild.style.transform="translate("+e*a+"px,"+t*a+"px)"});var K0=i=>{Yt&&i.pointerId===Yt.id?(!Yt.done&&i.type==="pointerup"&&Ie.doTrick("shove"),Wi()):yn&&i.pointerId===yn.id?Wi():ma===i.pointerId&&(ma=null,Ie.release(),_s(".cb.dn").forEach(e=>e.classList.remove("dn")))};addEventListener("pointerup",K0);addEventListener("pointercancel",K0);for(let i of _s(".cb"))i.addEventListener("pointerdown",e=>{if(e.preventDefault(),e.stopPropagation(),!bn){if(i.classList.add("dn"),i.dataset.t){ma!==null&&(Ie.release(),_s(".cb.dn").forEach(t=>t!==i&&t.classList.remove("dn"))),ma=e.pointerId,Ie.press(i.dataset.t);return}setTimeout(()=>i.classList.remove("dn"),120),i.id==="bJump"?Ie.jump():Ie.doMove()}});var Wb=["ArrowUp","KeyW","ArrowLeft","KeyA"],Xb=["ArrowDown","KeyS","ArrowRight","KeyD"],qb={KeyJ:"spin",ArrowLeft:"L",KeyA:"L",KeyD:"R",ArrowRight:"R",KeyK:"flip",KeyW:"flip",ArrowUp:"flip",KeyL:"grab",KeyS:"grab",ArrowDown:"grab",KeyI:"spec",Space:"spec"},sf=null;addEventListener("keydown",i=>{if(Ms==="hud"){if(i.code==="Escape"||i.code==="KeyP"){if(no)return;bn?(_l(),bn=!1):uf();return}if(!(bn||Ie.ended)){if(i.preventDefault(),Ie.state==="air"){let e=qb[i.code];!i.repeat&&e&&(Ie.release(),sf=i.code,e==="L"?Ie.doTrick("spin",!0):e==="R"?Ie.doTrick("spinL",!0):Ie.press(e));return}if(i.code==="Space"){i.repeat||Ie.jump();return}if(["KeyE","KeyF","KeyJ","ShiftLeft"].includes(i.code)){i.repeat||Ie.doMove();return}$s.add(i.code)}}});addEventListener("keyup",i=>{$s.delete(i.code),i.code===sf&&(sf=null,Ie.release())});addEventListener("blur",()=>{$s.clear(),Wi()});var T0=!1,A0=!1,R0={},Wn=(i,e)=>{R0[i]!==e&&(R0[i]=e,W(i).textContent=e)},Yb=_s(".tk"),C0=[0,1,2].map(()=>{let i=document.createElement("div");return i.className="mk",W("marks").appendChild(i),i}),Gs=new I;function Kb(i){let e=0;if(Gi.updateMatrixWorld(),i.state!=="wipe"&&!i.ended)for(let t of i.items){let n=fn[t.type];if(!n||t.done||e>=3)continue;let s=t.d-i.d;if(s<5||s>110||(Gs.copy(t.o.position),Gs.y+=.8,Gs.project(Gi),Gs.z<1&&Math.abs(Gs.x)<.82&&Math.abs(Gs.y)<.85))continue;let r=C0[e++],o=Gs.x>0,a=Math.abs(t.s-i.s)<n.r+2.5,c=(o?"":"\u25C0 ")+"\u26A0 "+n.n+" "+Math.round(s)+"m"+(o?" \u25B6":"");r._t!==c&&(r._t=c,r.textContent=c),r.style.setProperty("--c",n.col),r.className="mk on"+(a?" hot":"");let l=Zb(),h=o?ha-l[1]-6:l[0]+6,u=ha<Qr?Qr*.56:Qr*.36;r.style.transform="translate("+Math.round(h)+"px,"+Math.round(u+(e-1)*30)+"px)"+(o?" translateX(-100%)":"")}for(;e<3;e++)C0[e].className="mk"}var I0=null,P0="";function Zb(){let i=ha+"x"+Qr;if(i!==P0){P0=i;let e=getComputedStyle(W("topbar"));I0=[parseFloat(e.left)-10||0,parseFloat(e.right)-10||0]}return I0}function df(){let i=Ie;tf=i.combo,Kb(i);let e=Math.ceil(i.energy),t=Math.max(0,Math.min(1,(i.v-i.vBase)/(i.vMax-i.vBase)));Wn("score",st(i.score)),Wn("hcoin",i.coins),Wn("enval",e+"%"),W("enbar").style.width=i.energy.toFixed(1)+"%";let n=i.state==="ride"&&(i.inTube||i.inSweet),s="hb2"+(e<=25?" low":e<=50?" mid":"")+(n?" fill":"")+(i.hurtT>0?" hurt":"");W("energy").className!==s&&(W("energy").className=s,W("avatar").classList.toggle("low",e<=25)),Wn("enlab",e<=25&&!i.inTube?"\u26A1 \uC704\uD5D8":n?i.inTube?"\u26A1 \uCDA9\uC804 \uC911":"\u26A1 \uD30C\uC6CC\uC874":"\u26A1 \uC5D0\uB108\uC9C0"),W("combo").classList.toggle("on",i.combo>1),Wn("ctext","COMBO x"+i.combo),Wn("chain",i.chain.slice(-2).map(d=>d.replace(/ [\d.]+초$/,"")).join(" \u203A ")),Wn("kmh",Math.round(i.v*3.6)),W("cbar").style.width=Math.min(100,i.comboT/i.comboMax*100)+"%";let r=i.v>i.vBase+4,o=i.tubeK>=.3;W("sbar").style.width=8+t*92+"%",W("smark").style.left=8+4/(i.vMax-i.vBase)*92+"%",W("spd").classList.toggle("go",r&&!o),Wn("stxt",i.air?"\uACF5\uC911!":o?"\uD29C\uBE0C \uB77C\uC774\uB529":i.canAir?"\uC810\uD504 \uAC00\uB2A5!":r?i.airCD>0?"\uC88B\uC544\uC694":"\uC704\uB85C \uC62C\uB77C\uAC00\uC138\uC694":"\uD38C\uD551\uD558\uC138\uC694"),W("bJump").classList.toggle("ready",i.canAir);let a=i.sec.K;Wn("wname","\u{1F30A} "+a.n.replace("!!","")+(a.mult>1?"  x"+a.mult:"")),W("wname").classList.toggle("hot",!!(a.huge||a.rush||a.close||a.tube||a.gust));let c=i.zoneAhead(70),l="",h=0,u=!1;if(i.state==="wipe")l="";else if(o)l=i.inTube?"\uD29C\uBE0C \uB77C\uC774\uB4DC "+i.tubeT.toFixed(1)+"\uCD08":"\u2B07 \uC544\uB798\uB85C \uB0B4\uB824\uAC00\uC138\uC694!",u=!i.inTube,h=i.tubeT/10;else if(i.chase>.25)l="\u26A0 \uD770 \uBB3C\uC0B4 \uC811\uADFC! \uD38C\uD551!",u=!0,h=i.chase;else if(c)l="\u26A0 \uD074\uB85C\uC988\uC544\uC6C3! \uC810\uD504\xB7\uD50C\uB85C\uD130",u=!0,h=1-Math.max(0,c.d0-i.d)/70;else if(i.obsWarn&&i.hurtT<=0){let d=i.obsWarn;l="\u26A0 "+fn[d.type].n+"! "+(d.s>i.s?"\u2B07 \uC544\uB798\uB85C":"\u2B06 \uC704\uB85C")+" \uD53C\uD558\uAE30",u=!0,h=1-Math.max(0,d.d-i.d)/75}if(W("status").className="hb2"+(l?" on":"")+(u?" warn":""),l&&(Wn("stt",l),W("stb").style.width=Math.min(100,h*100)+"%"),!i.air){let d=i.move?i.move.k:i.nextMove;Wn("mname",d==="stall"?"\uC2A4\uD1A8":ki[d].n.replace("\uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 ","\uB77C\uC6B4\uB4DC ")),W("bMove").classList.toggle("off",!i.canMove&&!i.move)}if(!T0&&i.canAir&&nf===1&&i.s>9?(T0=!0,pa("\uC9C0\uAE08\uC774\uC5D0\uC694! \uAF2D\uB300\uAE30\uAE4C\uC9C0 \uC624\uB974\uAC70\uB098 \uC810\uD504!",2200)):!A0&&nf===1&&i.time>9&&!i.moves&&!i.air&&(A0=!0,pa("\uBCF4\uB77C\uC0C9 \uBC84\uD2BC\uC73C\uB85C \uD30C\uB3C4 \uC704 \uAE30\uC220\uC744 \uC368 \uBCF4\uC138\uC694",2600)),i.air){let d=i.air.T-i.air.t;W("airb").style.width=d/i.air.T*100+"%";for(let f of Yb){let g=f.dataset.t,x=i.nextOf(g);f.classList.toggle("risk",i.risk(x));let m=g==="spin"?"\uAFB9: \uB354 \uD68C\uC804":Vs[x].n.replace(" \uADF8\uB7A9","");f._s!==m&&(f._s=m,f.lastChild.textContent=m)}Wn("airt",d<.45?"\uCC29\uC9C0 \uC900\uBE44!":"\uCC29\uC9C0\uAE4C\uC9C0")}W("edge").style.opacity=(i.chase*.9).toFixed(2)}var ia=0,dl=0,fl=0,Z0=0,pl=0,sa=0,rf=!1,J0=0;function Jb(){ia=0,dl=0,fl=2.5,pl=0,sa=0}function $b(i){if(ne.q!=="auto"||L0.has("noauto")||rf||i>.5)return;if(fl>0){fl-=i;return}if(ia+=i,dl++,ia<2)return;let e=dl/ia;if(ia=0,dl=0,e>=40){pl=0,sa=0;return}if(sa&&e<sa*1.08&&++J0>2){rf=!0,xl(2);return}++pl<2&&e>25||(pl=0,sa=e,gl>.8&&nt.getPixelRatio()>1.1?(gl-=.15,cf()):ys>0&&xl(ys-1),fl=1)}var of=performance.now(),$0=!1,Gd=0,cl=0;function j0(i){requestAnimationFrame(j0);let e=(i-of)/1e3;of=i,jb(Math.min(Math.max(e,0),.1),e)}function jb(i,e=i){if(Gd++,cl+=e,cl>1&&(Z0=Gd/cl,Gd=0,cl=0),Gt.spray.mat.uniforms.uK.value=nt.domElement.height/(2*Math.tan(ds.degToRad(Gi.fov/2))),Ms==="hud"){if(!bn&&!$0){Xn+=i,yn||(Ie.input=(Wb.some(r=>$s.has(r))?1:0)-(Xb.some(r=>$s.has(r))?1:0));let s=Math.ceil(i/.034)||1;for(let r=0;r<s;r++)Ie.update(i/s);df(),$b(e),yl()}let t=Ie,n=Math.max(0,Math.min(1,(t.v-t.vBase)/(t.vMax-t.vBase)));Je.update(Xn,{on:!bn&&!t.ended,power:n,spd:n,carve:Math.abs(t.lean),air:t.state==="air",tube:t.tubeK,chase:t.chase}),nt.render(pi,Gi)}else if(Ms==="select"){if(Xn+=i,Je.update(Xn,{on:!1,power:0,spd:0,carve:0}),!qn&&!xs)return;if(Kt){if(Zs-=i,ti+=la*i,la*=Math.exp(-5*i),Zs<=0){let t=Math.round(ti/(Math.PI*2))*Math.PI*2+.2+.4*Math.sin(Xn*.5);ti+=(t-ti)*(1-Math.exp(-2*i))}if(pn.rotation.y=ti,Kt.pose(Qc(xs&&xs[2]!=null?xs[2]:Xn,Kt.L.fem)),Kt.sway(i,Xn),xs){let t=Kt.L.eye-xs[0];fi.clearViewOffset(),fi.position.set(0,t+.05,xs[1]),fi.lookAt(0,t,0),fi.updateProjectionMatrix()}else Nb(fi,innerWidth,innerHeight,Db(),Kt.L);ga.position.copy(fi.position)}z0(fi)}else Xn+=i,Je.update(Xn,{on:!1,power:0,spd:0,carve:0})}function yl(){let i=Gt.ocean.U,e=Ie;if(e.surfer&&e.surfer.sp){let n=e.time-(e.surfer.lt??e.time);e.surfer.lt=e.time,e.surfer.sway(n,e.time,[-.025+(e.lean||0)*.02,e.state==="air"?.008:0,-.012])}i.uT.value=Xn,i.uD.value=e.d%4e3,i.uBreak.value=-e.brkV,i.uChase.value=e.chaseV,i.uWx.value.y+=((e.sec.K.chop?1:0)+(e.spot&&e.spot.storm||0)*.6-i.uWx.value.y)*.05,Gt.ocean.sync(e.d),i.uLip.value.set(e.lipX,e.lipShift,e.tubeK,30-12*e.tubeK),i.uTint.value.copy(e.tint);let t=e.root.position;i.uS.value.set(t.x,t.y,t.z,e.state==="ride"?1:0),i.uSF.value.set(e.fwd.x,e.fwd.z).normalize(),Gt.props.ringM.uniforms.uT.value=Xn,jr.mesh.position.copy(Gi.position)}async function Qb(){Yd();let i=ct.find(f=>f.id===ne.sel&&Ys(f))||ct[0];D0=13,W("ltxt").textContent="\uBC14\uB2E4\uB97C \uBD88\uB7EC\uC624\uB294 \uC911\u2026";let[e,t,n]=await Promise.all([Promise.all([Ws("wnorm",1),Ws("foam",1),Ws("rock",1,1),Ws("sand",1,1)]).then(([f,g,x,m])=>({wnorm:f,foam:g,rock:x,sand:m})),ml("assets/env.hdr",3),Ws("sky_lo"),ta(i.id)]),s=f=>{f.flipY=!1,f.wrapS=ri,f.needsUpdate=!0,jr.U.uSky.value=f};s(n),W("ltxt").textContent="\uD587\uBE5B\uC744 \uC900\uBE44\uD558\uB294 \uC911\u2026";let r=new Xc().setDataType(Cn).parse(t),o=ks,a=o.toHalfFloat(12);for(let f=0;f<r.data.length;f++)(f&3)!==3&&o.fromHalfFloat(r.data[f])>12&&(r.data[f]=a);let c=new Fs(r.data,r.width,r.height,xn,Cn);c.mapping=Ao,c.minFilter=c.magFilter=It,c.flipY=!0,c.colorSpace=Ft,c.needsUpdate=!0;let l=new Fr(nt),h=l.fromEquirectangular(c).texture;c.dispose(),l.dispose(),pi.environment=on.environment=h,pi.environmentIntensity=.9,on.environmentIntensity=.85;let u=(Gu-.5)*Math.PI*2,d=Math.atan2(Xo.z,Xo.x);pi.environmentRotation.y=-(d-u),on.environmentRotation.y=1.5,Gt={scene:pi,camera:Gi,ocean:Sm(jr,e),spray:new qc,wake:new Yc(e.foam),props:Cm(e)},pi.add(Gt.ocean.group,Gt.spray.points,Gt.wake.mesh,(Gt.coast=Im(jr)).group),Lb(e),Ie=new ol(Gt,Ks),Yd(),bl.jun1="assets/p_jun1.webp",Ie.start(i,Sl(i.id,"g"),i.cos[0]),yl(),Jd(i),Zd(i,0,!1),Kt.pose(Qc(0,Kt.L.fem));try{nt.compile(pi,Gi),nt.toneMapping=Fc,nt.compile(on,fi)}catch{}nt.toneMapping=Go,Ie.stop(),window.__={studio:on,cur:()=>Kt,renderer:nt,board:f=>{qt&&(qt.visible=f)},load:async f=>{await ta(ct[f].id),await hl()},camCustom:f=>{xs=f},showCos:(f,g)=>{let x=ct[f];Zd(x,g,!1)},hold:()=>{window.__hold=1},game:Ie,save:ne,CHARS:ct,SPOTS:Ht,openSpots:vl,startRun:async(f,g)=>{g&&(ne.spot=g),await ta(ct[f].id),hf(f)},applyRun:Bd,reveal:lf,step:(f,g=1/60)=>{for(let x=0;x<f;x++)Xn+=g,Ie.update(g);df(),yl()},freeze:f=>{$0=f},fps:()=>Z0,tier:()=>ys,setTier:xl,setRot:f=>{ti=f,la=0,Zs=99},set3d:f=>{qn=!!f,mn()},info:()=>({dpr:nt.getPixelRatio(),calls:nt.info.render.calls,tris:nt.info.render.triangles}),openSelect:ra,showScr:Js,EN:Vt,OBS:fn,MIX:qo,TRICKS:Vs,MOVES:ki,ui:Ks},W("lbar").style.width="100%",Js("title"),W("load").style.opacity=0,setTimeout(()=>W("load").classList.remove("on"),500),requestAnimationFrame(f=>{of=f,j0(f)}),Ws("sky_hi").then(f=>{s(f),n.dispose()}).catch(()=>{}),await hl();for(let f of ct)try{for(await ta(f.id),await hl();Ms==="hud";)await new Promise(g=>setTimeout(g,1e3));fa[f.id+1]||(Jd(f),Ms==="select"&&mn())}catch{}window.__.allLoaded=!0}Qb().catch(i=>{console.error(i),W("ltxt").textContent="\uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694."});"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})});eS();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
