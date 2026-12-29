(()=>{var Yt=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var sb=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function On(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function Wb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xb(i,e,t){return i!==e?(t-i)/(e-i):0}function ka(i,e,t){return(1-t)*i+t*e}function qb(i,e,t,n){return ka(i,e,1-Math.exp(-t*n))}function jb(i,e=1){return e-Math.abs(ud(i,e*2)-e)}function Kb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jb(i,e){return i+Math.random()*(e-i)}function Qb(i){return i*(.5-Math.random())}function $b(i){i!==void 0&&(dp=i);let e=dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ex(i){return i*Da}function tx(i){return i*Gr}function nx(i){return(i&i-1)===0&&i!==0}function ix(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Vm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ax(){let i=Ga("canvas");return i.style.display="block",i}function Pa(i){i in fp||(fp[i]=!0,console.warn(i))}function ox(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function cx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lx(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ih(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function gh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function yx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function _x(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ft(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function Mx(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}function wx(i,e,t,n,s,r,a,o){let c;if(e.side===nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ai,o),c===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($o);return l<t.near||l>t.far?null:{distance:l,point:$o.clone(),object:i}}function ec(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Yo),i.getVertexPosition(c,Zo),i.getVertexPosition(l,Jo);let h=wx(i,e,t,n,Yo,Zo,Jo,Pp);if(h){let u=new P;rs.getBarycoord(Pp,Yo,Zo,Jo,u),s&&(h.uv=rs.getInterpolatedAttribute(s,o,c,l,u,new $)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,c,l,u,new $)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};rs.getNormal(Yo,Zo,Jo,d.normal),h.face=d,h.barycoord=u}return h}function Xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Xr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ex(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}function Xm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ix(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],b=u[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let b=u[f];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function d_(i,e,t,n,s,r,a){let o=new Le(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function b(y){let v=!1,x=g(y);x===null?p(o,c):x&&x.isColor&&(p(x,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===il)?(h===void 0&&(h=new Ge(new Bs(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Xr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ds.copy(v.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(Ds)),h.material.toneMapped=tt.getTransfer(x.colorSpace)!==bt,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ge(new hs(2,2),new Nt({name:"BackgroundMaterial",uniforms:Xr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(nc,Wm(i)),n.buffers.color.setClear(nc.r,nc.g,nc.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:b,addToRenderList:m}}function f_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,I,D,U,k){let V=!1,B=u(U,D,I);r!==B&&(r=B,l(r.object)),V=f(_,U,D,k),V&&g(_,U,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(_,I,D,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,I,D){let U=D.wireframe===!0,k=n[_.id];k===void 0&&(k={},n[_.id]=k);let V=k[I.id];V===void 0&&(V={},k[I.id]=V);let B=V[U];return B===void 0&&(B=d(c()),V[U]=B),B}function d(_){let I=[],D=[],U=[];for(let k=0;k<t;k++)I[k]=0,D[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:_,attributes:{},index:null}}function f(_,I,D,U){let k=r.attributes,V=I.attributes,B=0,te=D.getAttributes();for(let q in te)if(te[q].location>=0){let ue=k[q],_e=V[q];if(_e===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(_e=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(_e=_.instanceColor)),ue===void 0||ue.attribute!==_e||_e&&ue.data!==_e.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function g(_,I,D,U){let k={},V=I.attributes,B=0,te=D.getAttributes();for(let q in te)if(te[q].location>=0){let ue=V[q];ue===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let _e={};_e.attribute=ue,ue&&ue.data&&(_e.data=ue.data),k[q]=_e,B++}r.attributes=k,r.attributesNum=B,r.index=U}function b(){let _=r.newAttributes;for(let I=0,D=_.length;I<D;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){let D=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;D[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),k[_]!==I&&(i.vertexAttribDivisor(_,I),k[_]=I)}function y(){let _=r.newAttributes,I=r.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==_[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function v(_,I,D,U,k,V,B){B===!0?i.vertexAttribIPointer(_,I,D,k,V):i.vertexAttribPointer(_,I,D,U,k,V)}function x(_,I,D,U){b();let k=U.attributes,V=D.getAttributes(),B=I.defaultAttributeValues;for(let te in V){let q=V[te];if(q.location>=0){let re=k[te];if(re===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),re!==void 0){let ue=re.normalized,_e=re.itemSize,De=e.get(re);if(De===void 0)continue;let Ze=De.buffer,K=De.type,ae=De.bytesPerElement,we=K===i.INT||K===i.UNSIGNED_INT||re.gpuType===sd;if(re.isInterleavedBufferAttribute){let ce=re.data,ke=ce.stride,ze=re.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<q.locationSize;Oe++)p(q.location+Oe,ce.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)m(q.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Oe=0;Oe<q.locationSize;Oe++)v(q.location+Oe,_e/q.locationSize,K,ue,ke*ae,(ze+_e/q.locationSize*Oe)*ae,we)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<q.locationSize;ce++)p(q.location+ce,re.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<q.locationSize;ce++)m(q.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ce=0;ce<q.locationSize;ce++)v(q.location+ce,_e/q.locationSize,K,ue,_e*ae,_e/q.locationSize*ce*ae,we)}}else if(B!==void 0){let ue=B[te];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(q.location,ue);break;case 3:i.vertexAttrib3fv(q.location,ue);break;case 4:i.vertexAttrib4fv(q.location,ue);break;default:i.vertexAttrib1fv(q.location,ue)}}}}y()}function A(){R();for(let _ in n){let I=n[_];for(let D in I){let U=I[D];for(let k in U)h(U[k].object),delete U[k];delete I[D]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let D in I){let U=I[D];for(let k in U)h(U[k].object),delete U[k];delete I[D]}delete n[_.id]}function T(_){for(let I in n){let D=n[I];if(D[_.id]===void 0)continue;let U=D[_.id];for(let k in U)h(U[k].object),delete U[k];delete D[_.id]}}function R(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function p_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function m_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==yn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Di&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fn&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function g_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ci,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,x=p.clippingState||null;c.value=x,x=h(g,d,v,f);for(let A=0;A!==v;++A)x[A]=t[A];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=f+b*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==b;++v,x+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function b_(i){let e=new WeakMap;function t(a,o){return o===za?a.mapping=Fr:o===Wh&&(a.mapping=Or),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===za||o===Wh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Mu(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function x_(i){let e=[],t=[],n=[],s=i,r=i-Pr+1+Dp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Pr?c=Dp[a-i+Pr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,b=3,m=2,p=1,y=new Float32Array(b*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,R=w>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,b*g*w),v.set(d,m*g*w);let _=[w,w,w,w,w,w];x.set(_,p*g*w)}let A=new lt;A.setAttribute("position",new dt(y,b)),A.setAttribute("uv",new dt(v,m)),A.setAttribute("faceIndex",new dt(x,p)),e.push(A),s>Pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Up(i,e,t){let n=new ki(i,e,t);return n.texture.mapping=il,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ic(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function v_(i,e,t){let n=new Float32Array(Fs),s=new P(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dd(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Fp(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Op(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function y_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===za||c===Wh,h=c===Fr||c===Or;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new jr(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new jr(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function __(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let m=0,p=b.length;m<p;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let b=f[g];for(let m=0,p=b.length;m<p;m++)e.update(b[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,b=0;if(f!==null){let y=f.array;b=f.version;for(let v=0,x=y.length;v<x;v+=3){let A=y[v+0],w=y[v+1],T=y[v+2];d.push(A,w,w,T,T,A)}}else if(g!==void 0){let y=g.array;b=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let A=v+0,w=v+1,T=v+2;d.push(A,w,w,T,T,A)}}else return;let m=new(Vm(d)?Rc:Ac)(d,1);m.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function S_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*b[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,e,t){let n=new WeakMap,s=new Ve;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let x=o.attributes.position.count*v,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*A*4*u),T=new Ec(w,x,A,u);T.type=fn,T.needsUpdate=!0;let R=v*4;for(let _=0;_<u;_++){let I=m[_],D=p[_],U=y[_],k=x*A*4*_;for(let V=0;V<I.count;V++){let B=V*R;f===!0&&(s.fromBufferAttribute(I,V),w[k+B+0]=s.x,w[k+B+1]=s.y,w[k+B+2]=s.z,w[k+B+3]=0),g===!0&&(s.fromBufferAttribute(D,V),w[k+B+4]=s.x,w[k+B+5]=s.y,w[k+B+6]=s.z,w[k+B+7]=0),b===!0&&(s.fromBufferAttribute(U,V),w[k+B+8]=s.x,w[k+B+9]=s.y,w[k+B+10]=s.z,w[k+B+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new $(x,A)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function T_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}function ta(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=Hp[e];t===void 0&&(t=new Int32Array(e),Hp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Wp.set(n),i.uniformMatrix2fv(this.addr,!1,Wp),Ht(t,n)}}function L_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),Ht(t,n)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),Ht(t,n)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bp.compareFunction=Hm,r=Bp):r=qm,t.setTexture2D(e||r,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Km,s)}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ym,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jm,s)}function q_(i){switch(i){case 5126:return A_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return k_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function j_(i,e){i.uniform1fv(this.addr,e)}function K_(i,e){let t=ta(e,this.size,2);i.uniform2fv(this.addr,t)}function Y_(i,e){let t=ta(e,this.size,3);i.uniform3fv(this.addr,t)}function Z_(i,e){let t=ta(e,this.size,4);i.uniform4fv(this.addr,t)}function J_(i,e){let t=ta(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q_(i,e){let t=ta(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $_(i,e){let t=ta(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e1(i,e){i.uniform1iv(this.addr,e)}function t1(i,e){i.uniform2iv(this.addr,e)}function n1(i,e){i.uniform3iv(this.addr,e)}function i1(i,e){i.uniform4iv(this.addr,e)}function s1(i,e){i.uniform1uiv(this.addr,e)}function r1(i,e){i.uniform2uiv(this.addr,e)}function a1(i,e){i.uniform3uiv(this.addr,e)}function o1(i,e){i.uniform4uiv(this.addr,e)}function c1(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||qm,r[a])}function l1(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Km,r[a])}function h1(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ym,r[a])}function u1(i,e,t){let n=this.cache,s=e.length,r=al(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jm,r[a])}function d1(i){switch(i){case 5126:return j_;case 35664:return K_;case 35665:return Y_;case 35666:return Z_;case 35674:return J_;case 35675:return Q_;case 35676:return $_;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function Xp(i,e){i.seq.push(e),i.map[e.id]=e}function f1(i,e,t){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xp(t,l===void 0?new Su(o,i,e):new wu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Eu(o),Xp(t,u)),t=u}}}function qp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function g1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function b1(i){tt._getMatrix(jp,tt.workingColorSpace,i);let e=`mat3( ${jp.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case rl:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+g1(i.getShaderSource(e),a)}else return s}function x1(i,e){let t=b1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v1(i,e){let t;switch(e){case Ab:t="Linear";break;case Rb:t="Reinhard";break;case Cb:t="Cineon";break;case no:t="ACESFilmic";break;case Ib:t="AgX";break;case nl:t="Neutral";break;case Pb:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function y1(){tt.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function M1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ia(i){return i!==""}function Yp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Tu(i){return i.replace(w1,T1)}function T1(i,e){let t=Xe[e];if(t===void 0){let n=E1.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}function Jp(i){return i.replace(A1,R1)}function R1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function C1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Am?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function P1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fr:case Or:e="ENVMAP_TYPE_CUBE";break;case il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Or&&(e="ENVMAP_MODE_REFRACTION"),e}function L1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rm:e="ENVMAP_BLENDING_MULTIPLY";break;case Eb:e="ENVMAP_BLENDING_MIX";break;case Tb:e="ENVMAP_BLENDING_ADD";break}return e}function D1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function k1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=C1(t),l=P1(t),h=I1(t),u=L1(t),d=D1(t),f=_1(t),g=M1(r),b=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(m=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?Xe.tonemapping_pars_fragment:"",t.toneMapping!==cs?v1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,x1("linearToOutputTexel",t.outputColorSpace),y1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Tu(a),a=Yp(a,t),a=Zp(a,t),o=Tu(o),o=Yp(o,t),o=Zp(o,t),a=Jp(a),o=Jp(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===up?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,x=y+p+o,A=qp(s,s.VERTEX_SHADER,v),w=qp(s,s.FRAGMENT_SHADER,x);s.attachShader(b,A),s.attachShader(b,w),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function T(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(b).trim(),U=s.getShaderInfoLog(A).trim(),k=s.getShaderInfoLog(w).trim(),V=!0,B=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,A,w);else{let te=Kp(s,A,"vertex"),q=Kp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+te+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(B=!1);B&&(I.diagnostics={runnable:V,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(A),s.deleteShader(w),R=new Nr(s,b),M=S1(s,b)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,p1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m1++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=w,this}function U1(i,e,t,n,s,r,a){let o=new Tc,c=new Au,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,I,D,U){let k=D.fog,V=U.geometry,B=M.isMeshStandardMaterial?D.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),q=te&&te.mapping===il?te.image.height:null,re=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_e=ue!==void 0?ue.length:0,De=0;V.morphAttributes.position!==void 0&&(De=1),V.morphAttributes.normal!==void 0&&(De=2),V.morphAttributes.color!==void 0&&(De=3);let Ze,K,ae,we;if(re){let pt=ri[re];Ze=pt.vertexShader,K=pt.fragmentShader}else Ze=M.vertexShader,K=M.fragmentShader,c.update(M),ae=c.getVertexShaderID(M),we=c.getFragmentShaderID(M);let ce=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,Oe=U.isBatchedMesh===!0,st=!!M.map,Q=!!M.matcap,se=!!te,L=!!M.aoMap,Pe=!!M.lightMap,ne=!!M.bumpMap,ye=!!M.normalMap,he=!!M.displacementMap,Ue=!!M.emissiveMap,xe=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,z=M.clearcoat>0,Y=M.dispersion>0,ee=M.iridescence>0,Z=M.sheen>0,Te=M.transmission>0,fe=S&&!!M.anisotropyMap,ve=z&&!!M.clearcoatMap,et=z&&!!M.clearcoatNormalMap,ie=z&&!!M.clearcoatRoughnessMap,Me=ee&&!!M.iridescenceMap,Fe=ee&&!!M.iridescenceThicknessMap,Be=Z&&!!M.sheenColorMap,Se=Z&&!!M.sheenRoughnessMap,nt=!!M.specularMap,Je=!!M.specularColorMap,Mt=!!M.specularIntensityMap,N=Te&&!!M.transmissionMap,pe=Te&&!!M.thicknessMap,j=!!M.gradientMap,J=!!M.alphaMap,be=M.alphaTest>0,me=!!M.alphaHash,je=!!M.extensions,It=cs;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(It=i.toneMapping);let $t={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:Ze,fragmentShader:K,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:we,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ot,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:Q,envMap:se,envMapMode:se&&te.mapping,envMapCubeUVHeight:q,aoMap:L,lightMap:Pe,bumpMap:ne,normalMap:ye,displacementMap:d&&he,emissiveMap:Ue,normalMapObjectSpace:ye&&M.normalMapType===Ub,normalMapTangentSpace:ye&&M.normalMapType===zm,metalnessMap:xe,roughnessMap:C,anisotropy:S,anisotropyMap:fe,clearcoat:z,clearcoatMap:ve,clearcoatNormalMap:et,clearcoatRoughnessMap:ie,dispersion:Y,iridescence:ee,iridescenceMap:Me,iridescenceThicknessMap:Fe,sheen:Z,sheenColorMap:Be,sheenRoughnessMap:Se,specularMap:nt,specularColorMap:Je,specularIntensityMap:Mt,transmission:Te,transmissionMap:N,thicknessMap:pe,gradientMap:j,opaque:M.transparent===!1&&M.blending===Lr&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:be,alphaHash:me,combine:M.combine,mapUv:st&&b(M.map.channel),aoMapUv:L&&b(M.aoMap.channel),lightMapUv:Pe&&b(M.lightMap.channel),bumpMapUv:ne&&b(M.bumpMap.channel),normalMapUv:ye&&b(M.normalMap.channel),displacementMapUv:he&&b(M.displacementMap.channel),emissiveMapUv:Ue&&b(M.emissiveMap.channel),metalnessMapUv:xe&&b(M.metalnessMap.channel),roughnessMapUv:C&&b(M.roughnessMap.channel),anisotropyMapUv:fe&&b(M.anisotropyMap.channel),clearcoatMapUv:ve&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:et&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:Se&&b(M.sheenRoughnessMap.channel),specularMapUv:nt&&b(M.specularMap.channel),specularColorMapUv:Je&&b(M.specularColorMap.channel),specularIntensityMapUv:Mt&&b(M.specularIntensityMap.channel),transmissionMapUv:N&&b(M.transmissionMap.channel),thicknessMapUv:pe&&b(M.thicknessMap.channel),alphaMapUv:J&&b(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ye||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(st||J),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:De,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===bt,decodeVideoTextureEmissive:Ue&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yt,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:je&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&M.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)_.push(I),_.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(_,M),v(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function y(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let _=g[M.type],I;if(_){let D=ri[_];I=Tx.clone(D.uniforms)}else I=M.uniforms;return I}function A(M,_){let I;for(let D=0,U=h.length;D<U;D++){let k=h[D];if(k.cacheKey===_){I=k,++I.usedTimes;break}}return I===void 0&&(I=new k1(i,_,M,r),h.push(I)),I}function w(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:R}}function F1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function em(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,b,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function o(u,d,f,g,b,m){let p=a(u,d,f,g,b,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,b,m){let p=a(u,d,f,g,b,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||O1),n.length>1&&n.sort(d||$p),s.length>1&&s.sort(d||$p)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function B1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new em,i.set(n,[a])):s>=r.length?(a=new em,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function H1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function G1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function W1(i){let e=new z1,t=H1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Ne,a=new Ne;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,y=0,v=0,x=0,A=0,w=0,T=0;l.sort(G1);for(let M=0,_=l.length;M<_;M++){let I=l[M],D=I.color,U=I.intensity,k=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],U);T++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,q=t.get(I);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=B,f++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(D).multiplyScalar(U),B.distance=k,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[b]=B;let te=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,te.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[b]=te.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=V,x++}b++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(D).multiplyScalar(U),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=B,m++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let te=I.shadow,q=t.get(I);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,q.shadowCameraNear=te.camera.near,q.shadowCameraFar=te.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(U),B.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=b,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=T,n.version=V1++)}function c(l,h){let u=0,d=0,f=0,g=0,b=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function tm(i){let e=new W1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function X1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new tm(i),e.set(s,[o])):r>=a.length?(o=new tm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function K1(i,e,t){let n=new Wa,s=new $,r=new $,a=new Ve,o=new Cu({depthPacking:Nb}),c=new Pu,l={},h=t.maxTextureSize,u={[ai]:nn,[nn]:ai,[yt]:yt},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:q1,fragmentShader:j1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Am;let p=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(os),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==Ri&&this.type===Ri,k=p===Ri&&this.type!==Ri;for(let V=0,B=w.length;V<B;V++){let te=w[V],q=te.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let re=q.getFrameExtents();if(s.multiply(re),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,q.mapSize.y=r.y)),q.map===null||U===!0||k===!0){let _e=this.type!==Ri?{minFilter:sn,magFilter:sn}:{};q.map!==null&&q.map.dispose(),q.map=new ki(s.x,s.y,_e),q.map.texture.name=te.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ue=q.getViewportCount();for(let _e=0;_e<ue;_e++){let De=q.getViewport(_e);a.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),D.viewport(a),q.updateMatrices(te,_e),n=q.getFrustum(),x(T,R,q.camera,te,this.type)}q.isPointLightShadow!==!0&&this.type===Ri&&y(q,R),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,I)};function y(w,T){let R=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ki(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,R,f,b,null)}function v(w,T,R,M){let _=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)_=I;else if(_=R.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=_.uuid,U=T.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let V=k[U];V===void 0&&(V=_.clone(),k[U]=V,T.addEventListener("dispose",A)),_=V}if(_.visible=T.visible,_.wireframe=T.wireframe,M===Ri?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=R}return _}function x(w,T,R,M,_){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let U=e.update(w),k=w.material;if(Array.isArray(k)){let V=U.groups;for(let B=0,te=V.length;B<te;B++){let q=V[B],re=k[q.materialIndex];if(re&&re.visible){let ue=v(w,re,M,_);w.onBeforeShadow(i,w,T,R,U,ue,q),i.renderBufferDirect(R,null,U,ue,w,q),w.onAfterShadow(i,w,T,R,U,ue,q)}}}else if(k.visible){let V=v(w,k,M,_);w.onBeforeShadow(i,w,T,R,U,V,null),i.renderBufferDirect(R,null,U,V,w,null),w.onAfterShadow(i,w,T,R,U,V,null)}}let D=w.children;for(let U=0,k=D.length;U<k;U++)x(D[U],T,R,M,_)}function A(w){w.target.removeEventListener("dispose",A);for(let R in l){let M=l[R],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}function Z1(i,e){function t(){let N=!1,pe=new Ve,j=null,J=new Ve(0,0,0,0);return{setMask:function(be){j!==be&&!N&&(i.colorMask(be,be,be,be),j=be)},setLocked:function(be){N=be},setClear:function(be,me,je,It,$t){$t===!0&&(be*=It,me*=It,je*=It),pe.set(be,me,je,It),J.equals(pe)===!1&&(i.clearColor(be,me,je,It),J.copy(pe))},reset:function(){N=!1,j=null,J.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,j=null,J=null,be=null;return{setReversed:function(me){if(pe!==me){let je=e.get("EXT_clip_control");pe?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let It=be;be=null,this.setClear(It)}pe=me},getReversed:function(){return pe},setTest:function(me){me?ce(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(me){j!==me&&!N&&(i.depthMask(me),j=me)},setFunc:function(me){if(pe&&(me=Y1[me]),J!==me){switch(me){case Fh:i.depthFunc(i.NEVER);break;case Oh:i.depthFunc(i.ALWAYS);break;case Bh:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case zh:i.depthFunc(i.EQUAL);break;case Hh:i.depthFunc(i.GEQUAL);break;case Vh:i.depthFunc(i.GREATER);break;case Gh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=me}},setLocked:function(me){N=me},setClear:function(me){be!==me&&(pe&&(me=1-me),i.clearDepth(me),be=me)},reset:function(){N=!1,j=null,J=null,be=null,pe=!1}}}function s(){let N=!1,pe=null,j=null,J=null,be=null,me=null,je=null,It=null,$t=null;return{setTest:function(pt){N||(pt?ce(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(pt){pe!==pt&&!N&&(i.stencilMask(pt),pe=pt)},setFunc:function(pt,Yn,yi){(j!==pt||J!==Yn||be!==yi)&&(i.stencilFunc(pt,Yn,yi),j=pt,J=Yn,be=yi)},setOp:function(pt,Yn,yi){(me!==pt||je!==Yn||It!==yi)&&(i.stencilOp(pt,Yn,yi),me=pt,je=Yn,It=yi)},setLocked:function(pt){N=pt},setClear:function(pt){$t!==pt&&(i.clearStencil(pt),$t=pt)},reset:function(){N=!1,pe=null,j=null,J=null,be=null,me=null,je=null,It=null,$t=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,y=null,v=null,x=null,A=null,w=null,T=new Le(0,0,0),R=0,M=!1,_=null,I=null,D=null,U=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,te=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=te>=2);let re=null,ue={},_e=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Ze=new Ve().fromArray(_e),K=new Ve().fromArray(De);function ae(N,pe,j,J){let be=new Uint8Array(4),me=i.createTexture();i.bindTexture(N,me),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<j;je++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(pe+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return me}let we={};we[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Ur),ne(!1),ye(ip),ce(i.CULL_FACE),L(os);function ce(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ke(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ze(N,pe){return u[N]!==pe?(i.bindFramebuffer(N,pe),u[N]=pe,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Oe(N,pe){let j=f,J=!1;if(N){j=d.get(pe),j===void 0&&(j=[],d.set(pe,j));let be=N.textures;if(j.length!==be.length||j[0]!==i.COLOR_ATTACHMENT0){for(let me=0,je=be.length;me<je;me++)j[me]=i.COLOR_ATTACHMENT0+me;j.length=be.length,J=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,J=!0);J&&i.drawBuffers(j)}function st(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Q={[Us]:i.FUNC_ADD,[cb]:i.FUNC_SUBTRACT,[lb]:i.FUNC_REVERSE_SUBTRACT};Q[hb]=i.MIN,Q[ub]=i.MAX;let se={[db]:i.ZERO,[fb]:i.ONE,[pb]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[yb]:i.SRC_ALPHA_SATURATE,[xb]:i.DST_COLOR,[gb]:i.DST_ALPHA,[mb]:i.ONE_MINUS_SRC_COLOR,[Uh]:i.ONE_MINUS_SRC_ALPHA,[vb]:i.ONE_MINUS_DST_COLOR,[bb]:i.ONE_MINUS_DST_ALPHA,[_b]:i.CONSTANT_COLOR,[Mb]:i.ONE_MINUS_CONSTANT_COLOR,[Sb]:i.CONSTANT_ALPHA,[wb]:i.ONE_MINUS_CONSTANT_ALPHA};function L(N,pe,j,J,be,me,je,It,$t,pt){if(N===os){b===!0&&(ke(i.BLEND),b=!1);return}if(b===!1&&(ce(i.BLEND),b=!0),N!==ob){if(N!==m||pt!==M){if((p!==Us||x!==Us)&&(i.blendEquation(i.FUNC_ADD),p=Us,x=Us),pt)switch(N){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.ONE,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,A=null,w=null,T.set(0,0,0),R=0,m=N,M=pt}return}be=be||pe,me=me||j,je=je||J,(pe!==p||be!==x)&&(i.blendEquationSeparate(Q[pe],Q[be]),p=pe,x=be),(j!==y||J!==v||me!==A||je!==w)&&(i.blendFuncSeparate(se[j],se[J],se[me],se[je]),y=j,v=J,A=me,w=je),(It.equals(T)===!1||$t!==R)&&(i.blendColor(It.r,It.g,It.b,$t),T.copy(It),R=$t),m=N,M=!1}function Pe(N,pe){N.side===yt?ke(i.CULL_FACE):ce(i.CULL_FACE);let j=N.side===nn;pe&&(j=!j),ne(j),N.blending===Lr&&N.transparent===!1?L(os):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let J=N.stencilWrite;o.setTest(J),J&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function ye(N){N!==rb?(ce(i.CULL_FACE),N!==I&&(N===ip?i.cullFace(i.BACK):N===ab?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),I=N}function he(N){N!==D&&(B&&i.lineWidth(N),D=N)}function Ue(N,pe,j){N?(ce(i.POLYGON_OFFSET_FILL),(U!==pe||k!==j)&&(i.polygonOffset(pe,j),U=pe,k=j)):ke(i.POLYGON_OFFSET_FILL)}function xe(N){N?ce(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+V-1),re!==N&&(i.activeTexture(N),re=N)}function S(N,pe,j){j===void 0&&(re===null?j=i.TEXTURE0+V-1:j=re);let J=ue[j];J===void 0&&(J={type:void 0,texture:void 0},ue[j]=J),(J.type!==N||J.texture!==pe)&&(re!==j&&(i.activeTexture(j),re=j),i.bindTexture(N,pe||we[N]),J.type=N,J.texture=pe)}function z(){let N=ue[re];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(N){Ze.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ze.copy(N))}function Se(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function nt(N,pe){let j=l.get(pe);j===void 0&&(j=new WeakMap,l.set(pe,j));let J=j.get(N);J===void 0&&(J=i.getUniformBlockIndex(pe,N.name),j.set(N,J))}function Je(N,pe){let J=l.get(pe).get(N);c.get(pe)!==J&&(i.uniformBlockBinding(pe,J,N.__bindingPointIndex),c.set(pe,J))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,ue={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,y=null,v=null,x=null,A=null,w=null,T=new Le(0,0,0),R=0,M=!1,_=null,I=null,D=null,U=null,k=null,Ze.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:ke,bindFramebuffer:ze,drawBuffers:Oe,useProgram:st,setBlending:L,setMaterial:Pe,setFlipSided:ne,setCullFace:ye,setLineWidth:he,setPolygonOffset:Ue,setScissorTest:xe,activeTexture:C,bindTexture:S,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:ee,texImage2D:Me,texImage3D:Fe,updateUBOMapping:nt,uniformBlockBinding:Je,texStorage2D:et,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Te,compressedTexSubImage2D:fe,compressedTexSubImage3D:ve,scissor:Be,viewport:Se,reset:Mt}}function nm(i,e,t,n){let s=J1(n);switch(t){case Dm:return i*e;case Nm:return i*e;case Um:return i*e*2;case od:return i*e/s.components*s.byteLength;case cd:return i*e/s.components*s.byteLength;case Fm:return i*e*2/s.components*s.byteLength;case ld:return i*e*2/s.components*s.byteLength;case km:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case hd:return i*e*4/s.components*s.byteLength;case xc:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qh:case Kh:return Math.max(i,16)*Math.max(e,8)/4;case Xh:case jh:return Math.max(i,8)*Math.max(e,8)/2;case Yh:case Zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case eu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case iu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case su:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ru:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case du:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Om:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mu:case gu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J1(i){switch(i){case Di:case Pm:return{byteLength:1,components:1};case Va:case Im:case Pn:return{byteLength:2,components:1};case rd:case ad:return{byteLength:2,components:4};case Os:case sd:case fn:return{byteLength:4,components:1};case Lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Q1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Ga("canvas")}function b(C,S,z){let Y=1,ee=xe(C);if((ee.width>z||ee.height>z)&&(Y=z/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(Y*ee.width),Te=Math.floor(Y*ee.height);u===void 0&&(u=g(Z,Te));let fe=S?g(Z,Te):u;return fe.width=Z,fe.height=Te,fe.getContext("2d").drawImage(C,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Te+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,S,z,Y,ee=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),S===i.RGBA){let Te=ee?rl:tt.getTransfer(Y);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=Te===bt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(C,S){let z;return C?S===null||S===Os||S===Br?z=i.DEPTH24_STENCIL8:S===fn?z=i.DEPTH32F_STENCIL8:S===Va&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Os||S===Br?z=i.DEPTH_COMPONENT24:S===fn?z=i.DEPTH_COMPONENT32F:S===Va&&(z=i.DEPTH_COMPONENT16),z}function A(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==sn&&C.minFilter!==Lt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){let S=C.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&h.delete(S)}function T(C){let S=C.target;S.removeEventListener("dispose",T),_(S)}function R(C){let S=n.get(C);if(S.__webglInit===void 0)return;let z=C.source,Y=d.get(z);if(Y){let ee=Y[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(C),Object.keys(Y).length===0&&d.delete(z)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let z=C.source,Y=d.get(z);delete Y[S.__cacheKey],a.memory.textures--}function _(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let ee=0;ee<S.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=C.textures;for(let Y=0,ee=z.length;Y<ee;Y++){let Z=n.get(z[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(C)}let I=0;function D(){I=0}function U(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function k(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){let z=n.get(C);if(C.isVideoTexture&&he(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,C,S);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function B(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){K(z,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function te(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){K(z,C,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function q(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){ae(z,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let re={[oi]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},ue={[sn]:i.NEAREST,[id]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},_e={[Fb]:i.NEVER,[Gb]:i.ALWAYS,[Ob]:i.LESS,[Hm]:i.LEQUAL,[Bb]:i.EQUAL,[Vb]:i.GEQUAL,[zb]:i.GREATER,[Hb]:i.NOTEQUAL};function De(C,S){if(S.type===fn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Lt||S.magFilter===La||S.magFilter===Cr||S.magFilter===ti||S.minFilter===Lt||S.minFilter===La||S.minFilter===Cr||S.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,re[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,re[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,re[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ue[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ue[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==Cr&&S.minFilter!==ti||S.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ze(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",w));let Y=S.source,ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));let Z=k(S);if(Z!==C.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[Z].usedTimes++;let Te=ee[C.__cacheKey];Te!==void 0&&(ee[C.__cacheKey].usedTimes--,Te.usedTimes===0&&M(S)),C.__cacheKey=Z,C.__webglTexture=ee[Z].texture}return z}function K(C,S,z){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let ee=Ze(C,S),Z=S.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+z);let Te=n.get(Z);if(Z.version!==Te.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);let fe=tt.getPrimaries(tt.workingColorSpace),ve=S.colorSpace===ss?null:tt.getPrimaries(S.colorSpace),et=S.colorSpace===ss||fe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ie=b(S.image,!1,s.maxTextureSize);ie=Ue(S,ie);let Me=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),Be=v(S.internalFormat,Me,Fe,S.colorSpace,S.isVideoTexture);De(Y,S);let Se,nt=S.mipmaps,Je=S.isVideoTexture!==!0,Mt=Te.__version===void 0||ee===!0,N=Z.dataReady,pe=A(S,ie);if(S.isDepthTexture)Be=x(S.format===zr,S.type),Mt&&(Je?t.texStorage2D(i.TEXTURE_2D,1,Be,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Be,ie.width,ie.height,0,Me,Fe,null));else if(S.isDataTexture)if(nt.length>0){Je&&Mt&&t.texStorage2D(i.TEXTURE_2D,pe,Be,nt[0].width,nt[0].height);for(let j=0,J=nt.length;j<J;j++)Se=nt[j],Je?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Se.width,Se.height,Me,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,j,Be,Se.width,Se.height,0,Me,Fe,Se.data);S.generateMipmaps=!1}else Je?(Mt&&t.texStorage2D(i.TEXTURE_2D,pe,Be,ie.width,ie.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Me,Fe,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Be,ie.width,ie.height,0,Me,Fe,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Je&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Be,nt[0].width,nt[0].height,ie.depth);for(let j=0,J=nt.length;j<J;j++)if(Se=nt[j],S.format!==yn)if(Me!==null)if(Je){if(N)if(S.layerUpdates.size>0){let be=nm(Se.width,Se.height,S.format,S.type);for(let me of S.layerUpdates){let je=Se.data.subarray(me*be/Se.data.BYTES_PER_ELEMENT,(me+1)*be/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,me,Se.width,Se.height,1,Me,je)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,ie.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Be,Se.width,Se.height,ie.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,ie.depth,Me,Fe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Be,Se.width,Se.height,ie.depth,0,Me,Fe,Se.data)}else{Je&&Mt&&t.texStorage2D(i.TEXTURE_2D,pe,Be,nt[0].width,nt[0].height);for(let j=0,J=nt.length;j<J;j++)Se=nt[j],S.format!==yn?Me!==null?Je?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Be,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Se.width,Se.height,Me,Fe,Se.data):t.texImage2D(i.TEXTURE_2D,j,Be,Se.width,Se.height,0,Me,Fe,Se.data)}else if(S.isDataArrayTexture)if(Je){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Be,ie.width,ie.height,ie.depth),N)if(S.layerUpdates.size>0){let j=nm(ie.width,ie.height,S.format,S.type);for(let J of S.layerUpdates){let be=ie.data.subarray(J*j/ie.data.BYTES_PER_ELEMENT,(J+1)*j/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,Me,Fe,be)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(S.isData3DTexture)Je?(Mt&&t.texStorage3D(i.TEXTURE_3D,pe,Be,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Be,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(S.isFramebufferTexture){if(Mt)if(Je)t.texStorage2D(i.TEXTURE_2D,pe,Be,ie.width,ie.height);else{let j=ie.width,J=ie.height;for(let be=0;be<pe;be++)t.texImage2D(i.TEXTURE_2D,be,Be,j,J,0,Me,Fe,null),j>>=1,J>>=1}}else if(nt.length>0){if(Je&&Mt){let j=xe(nt[0]);t.texStorage2D(i.TEXTURE_2D,pe,Be,j.width,j.height)}for(let j=0,J=nt.length;j<J;j++)Se=nt[j],Je?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Me,Fe,Se):t.texImage2D(i.TEXTURE_2D,j,Be,Me,Fe,Se);S.generateMipmaps=!1}else if(Je){if(Mt){let j=xe(ie);t.texStorage2D(i.TEXTURE_2D,pe,Be,j.width,j.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,Be,Me,Fe,ie);m(S)&&p(Y),Te.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ae(C,S,z){if(S.image.length!==6)return;let Y=Ze(C,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let Z=n.get(ee);if(ee.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let Te=tt.getPrimaries(tt.workingColorSpace),fe=S.colorSpace===ss?null:tt.getPrimaries(S.colorSpace),ve=S.colorSpace===ss||Te===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let et=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let J=0;J<6;J++)!et&&!ie?Me[J]=b(S.image[J],!0,s.maxCubemapSize):Me[J]=ie?S.image[J].image:S.image[J],Me[J]=Ue(S,Me[J]);let Fe=Me[0],Be=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),nt=v(S.internalFormat,Be,Se,S.colorSpace),Je=S.isVideoTexture!==!0,Mt=Z.__version===void 0||Y===!0,N=ee.dataReady,pe=A(S,Fe);De(i.TEXTURE_CUBE_MAP,S);let j;if(et){Je&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,Fe.width,Fe.height);for(let J=0;J<6;J++){j=Me[J].mipmaps;for(let be=0;be<j.length;be++){let me=j[be];S.format!==yn?Be!==null?Je?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,me.width,me.height,Be,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,nt,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,me.width,me.height,Be,Se,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,nt,me.width,me.height,0,Be,Se,me.data)}}}else{if(j=S.mipmaps,Je&&Mt){j.length>0&&pe++;let J=xe(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Je?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me[J].width,Me[J].height,Be,Se,Me[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,nt,Me[J].width,Me[J].height,0,Be,Se,Me[J].data);for(let be=0;be<j.length;be++){let je=j[be].image[J].image;Je?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,je.width,je.height,Be,Se,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,nt,je.width,je.height,0,Be,Se,je.data)}}else{Je?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Be,Se,Me[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,nt,Be,Se,Me[J]);for(let be=0;be<j.length;be++){let me=j[be];Je?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,Be,Se,me.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,nt,Be,Se,me.image[J])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=ee.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function we(C,S,z,Y,ee,Z){let Te=r.convert(z.format,z.colorSpace),fe=r.convert(z.type),ve=v(z.internalFormat,Te,fe,z.colorSpace),et=n.get(S),ie=n.get(z);if(ie.__renderTarget=S,!et.__hasExternalTextures){let Me=Math.max(1,S.width>>Z),Fe=Math.max(1,S.height>>Z);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,ve,Me,Fe,S.depth,0,Te,fe,null):t.texImage2D(ee,Z,ve,Me,Fe,0,Te,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ye(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ee,ie.__webglTexture,0,ne(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ee,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let Y=S.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,Z=x(S.stencilBuffer,ee),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=ne(S);ye(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,Z,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{let Y=S.textures;for(let ee=0;ee<Y.length;ee++){let Z=Y[ee],Te=r.convert(Z.format,Z.colorSpace),fe=r.convert(Z.type),ve=v(Z.internalFormat,Te,fe,Z.colorSpace),et=ne(S);z&&ye(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,ve,S.width,S.height):ye(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ve,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let ee=Y.__webglTexture,Z=ne(S);if(S.depthTexture.format===Dr)ye(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(S.depthTexture.format===zr)ye(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ze(C){let S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=Y}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ke(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),ce(S.__webglDepthbuffer[Y],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ce(S.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(C,S,z){let Y=n.get(C);S!==void 0&&we(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ze(C)}function st(C){let S=C.texture,z=n.get(C),Y=n.get(S);C.addEventListener("dispose",T);let ee=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let ve=0;ve<S.mipmaps.length;ve++)z.__webglFramebuffer[fe][ve]=i.createFramebuffer()}else z.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)z.__webglFramebuffer[fe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let fe=0,ve=ee.length;fe<ve;fe++){let et=n.get(ee[fe]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ye(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){let ve=ee[fe];z.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);let et=r.convert(ve.format,ve.colorSpace),ie=r.convert(ve.type),Me=v(ve.internalFormat,et,ie,ve.colorSpace,C.isXRRenderTarget===!0),Fe=ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),De(i.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)we(z.__webglFramebuffer[fe][ve],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else we(z.__webglFramebuffer[fe],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,ve=ee.length;fe<ve;fe++){let et=ee[fe],ie=n.get(et);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),De(i.TEXTURE_2D,et),we(z.__webglFramebuffer,C,et,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),m(et)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Y.__webglTexture),De(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)we(z.__webglFramebuffer[ve],C,S,i.COLOR_ATTACHMENT0,fe,ve);else we(z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,fe,0);m(S)&&p(fe),t.unbindTexture()}C.depthBuffer&&ze(C)}function Q(C){let S=C.textures;for(let z=0,Y=S.length;z<Y;z++){let ee=S[z];if(m(ee)){let Z=y(C),Te=n.get(ee).__webglTexture;t.bindTexture(Z,Te),p(Z),t.unbindTexture()}}}let se=[],L=[];function Pe(C){if(C.samples>0){if(ye(C)===!1){let S=C.textures,z=C.width,Y=C.height,ee=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),fe=S.length>1;if(fe)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let et=n.get(S[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,ee,i.NEAREST),c===!0&&(se.length=0,L.length=0,se.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.resolveDepthBuffer===!1&&(se.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let et=n.get(S[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ne(C){return Math.min(s.maxSamples,C.samples)}function ye(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ue(C,S){let z=C.colorSpace,Y=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ot&&z!==ss&&(tt.getTransfer(z)===bt?(Y!==yn||ee!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=te,this.setTextureCube=q,this.rebindTextures=Oe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ye}function $1(i,e){function t(n,s=ss){let r,a=tt.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===rd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ad)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pm)return i.BYTE;if(n===Im)return i.SHORT;if(n===Va)return i.UNSIGNED_SHORT;if(n===sd)return i.INT;if(n===Os)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Dm)return i.ALPHA;if(n===km)return i.RGB;if(n===yn)return i.RGBA;if(n===Nm)return i.LUMINANCE;if(n===Um)return i.LUMINANCE_ALPHA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===od)return i.RED;if(n===cd)return i.RED_INTEGER;if(n===Fm)return i.RG;if(n===ld)return i.RG_INTEGER;if(n===hd)return i.RGBA_INTEGER;if(n===xc||n===vc||n===yc||n===_c)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xh||n===qh||n===jh||n===Kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yh||n===Zh||n===Jh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yh||n===Zh)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qh||n===$h||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===cu||n===lu||n===hu||n===uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$h)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===iu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===su)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ru)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===au)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ou)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===du||n===fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Om||n===pu||n===mu||n===gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function sM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,ks.copy(x),ks.x*=-1,ks.y*=-1,ks.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(ks)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let x=i.createBuffer(),A=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],x=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,T=x.length;w<T;w++){let R=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,_=R.length;M<_;M++){let I=R[M];if(f(I,w,M,A)===!0){let D=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],k=0;for(let V=0;V<U.length;V++){let B=U[V],te=b(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+k,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,k),k+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,x,A){let w=y.value,T=v+"_"+x;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let R=A[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){let v=y.uniforms,x=0,A=16;for(let T=0,R=v.length;T<R;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,I=M.length;_<I;_++){let D=M[_],U=Array.isArray(D.value)?D.value:[D.value];for(let k=0,V=U.length;k<V;k++){let B=U[k],te=b(B),q=x%A,re=q%te.boundary,ue=q+re;x+=re,ue!==0&&A-ue<te.storage&&(x+=A-ue),D.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=te.storage}}}let w=x%A;return w>0&&(x+=A-w),y.__size=x,y.__cache={},this}function b(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}function oc(i,e,t,n,s,r){Ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wa.x=r*Ar.x-s*Ar.y,wa.y=s*Ar.x+r*Ar.y):wa.copy(Ar),i.copy(e),i.x+=wa.x,i.y+=wa.y,i.applyMatrix4(Zm)}function uc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Uc.fromBufferAttribute(a,s),Fc.fromBufferAttribute(a,r),t.distanceSqToSegment(Uc,Fc,Ch,pm)>n)return;Ch.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ch);if(!(c<e.near||c>e.far))return{distance:c,point:pm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function xm(i,e,t,n,s,r,a){let o=ku.distanceSqToPoint(i);if(o<t){let c=new P;ku.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function fd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function vm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function lM(i,e){let t=1-i;return t*t*e}function hM(i,e){return 2*(1-i)*i*e}function uM(i,e){return i*i*e}function Ua(i,e,t,n){return lM(i,e)+hM(i,t)+uM(i,n)}function dM(i,e){let t=1-i;return t*t*t*e}function fM(i,e){let t=1-i;return 3*t*t*i*e}function pM(i,e){return 3*(1-i)*i*i*e}function mM(i,e){return i*i*i*e}function Fa(i,e,t,n,s){return dM(i,e)+fM(i,t)+pM(i,n)+mM(i,s)}function Jm(i,e,t,n,s){let r,a;if(s===LM(i,e,t,n)>0)for(r=e;r<t;r+=n)a=ym(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=ym(r,i[r],i[r+1],a);return a&&ol(a,a.next)&&($a(a),a=a.next),a}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ol(t,t.next)||Rt(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ja(i,e,t,n,s,r,a){if(!i)return;!a&&r&&TM(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?xM(i,n,s,r):bM(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),$a(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=vM(Xs(i),e,t),Ja(i,e,t,n,s,r,2)):a===2&&yM(i,e,t,n,s,r):Ja(Xs(i),e,t,n,s,r,1);break}}}function bM(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ir(s,o,r,c,a,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xM(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,b=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Gu(f,g,e,t,n),y=Gu(b,m,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=y;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ir(o,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ir(o,h,c,u,l,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ir(o,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ir(o,h,c,u,l,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function vM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ol(s,r)&&Qm(s,n,n.next,r)&&Qa(s,r)&&Qa(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),$a(n),$a(n.next),n=i=r),n=n.next}while(n!==i);return Xs(n)}function yM(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&CM(a,o)){let c=$m(a,o);a=Xs(a,a.next),c=Xs(c,c.next),Ja(a,e,t,n,s,r,0),Ja(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _M(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Jm(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(RM(l));for(s.sort(MM),r=0;r<s.length;r++)t=SM(s[r],t);return t}function MM(i,e){return i.x-e.x}function SM(i,e){let t=wM(i,e);if(!t)return e;let n=$m(t,i);return Xs(n,n.next),Xs(t,t.next)}function wM(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ir(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Qa(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&EM(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function EM(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function TM(i,e,t,n){let s=i;do s.z===0&&(s.z=Gu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,AM(s)}function AM(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function Gu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function RM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ir(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function CM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!PM(i,e)&&(Qa(i,e)&&Qa(e,i)&&IM(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||ol(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ol(i,e){return i.x===e.x&&i.y===e.y}function Qm(i,e,t,n){let s=gc(Rt(i,e,t)),r=gc(Rt(i,e,n)),a=gc(Rt(t,n,i)),o=gc(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&mc(i,t,e)||r===0&&mc(i,n,e)||a===0&&mc(t,i,n)||o===0&&mc(t,e,n))}function mc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gc(i){return i>0?1:i<0?-1:0}function PM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qa(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function IM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $m(i,e){let t=new Wu(i.i,i.x,i.y),n=new Wu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ym(i,e,t,n){let s=new Wu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function LM(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function _m(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function kM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function bc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function NM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function UM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function e0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function FM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Yc;case"quaternion":return Fi;case"bool":case"boolean":return ps;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function OM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=FM(i.type);if(i.times===void 0){let t=[],n=[];e0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var rb,ip,ab,Am,nd,Ri,ai,nn,yt,os,Lr,Ba,sp,rp,ob,Us,cb,lb,hb,ub,db,fb,pb,mb,Nh,Uh,gb,bb,xb,vb,yb,_b,Mb,Sb,wb,Fh,Oh,Bh,Ur,zh,Hh,Vh,Gh,Rm,Eb,Tb,cs,Ab,Rb,Cb,no,Pb,Ib,nl,ap,Lb,Cm,Fr,Or,za,Wh,il,oi,An,Ha,sn,id,Cr,Lt,La,ti,Di,Pm,Im,Va,sd,Os,fn,Pn,rd,ad,Br,Lm,Dm,km,yn,Nm,Um,Dr,zr,od,cd,Fm,ld,hd,xc,vc,yc,_c,Xh,qh,jh,Kh,Yh,Zh,Jh,Qh,$h,eu,tu,nu,iu,su,ru,au,ou,cu,lu,hu,uu,Mc,du,fu,Om,pu,mu,gu,Hr,Vr,$l,op,cp,lp,Db,Bm,sl,io,kb,Nb,zm,Ub,ss,vt,Ot,rl,bt,hr,hp,Fb,Ob,Bb,Hm,zb,Hb,Vb,Gb,bu,Bi,up,Ii,Sc,ls,en,dp,Da,Gr,bs,$,Ye,eh,fp,tt,pp,mp,gp,bp,xp,ur,xu,hx,wc,ux,qt,Ve,vu,ki,Ec,yu,rn,P,nh,vp,Bn,Mi,Jn,Bo,dr,fr,pr,Qi,$i,Cs,va,zo,Ho,Ps,dx,ya,sh,Rn,Si,rh,Vo,es,ah,Go,oh,Wr,Ne,mr,Qn,fx,px,ts,Wo,En,yp,_p,zn,Tc,mx,Mp,gr,wi,Xo,_a,gx,bx,Sp,wp,Ep,Tp,xx,br,ch,At,$n,Ei,lh,Ti,xr,vr,Ap,hh,uh,dh,fh,ph,mh,rs,Gm,ns,qo,Le,tn,vx,_n,pn,Pi,qs,Ut,jo,dt,Ac,Rc,qe,Sx,Fn,bh,yr,Tn,Ma,Xt,lt,Rp,Is,Ko,Cp,Yo,Zo,Jo,xh,Qo,Pp,$o,Ge,Bs,Tx,Ax,Rx,Nt,Cc,is,Ip,Lp,kt,_r,Mr,_u,Pc,Mu,vh,Cx,Px,Ci,Ls,tc,Wa,hs,Lx,Dx,kx,Nx,Ux,Fx,Ox,Bx,zx,Hx,Vx,Gx,Wx,Xx,qx,jx,Kx,Yx,Zx,Jx,Qx,$x,ev,tv,nv,iv,sv,rv,av,ov,cv,lv,hv,uv,dv,fv,pv,mv,gv,bv,xv,vv,yv,_v,Mv,Sv,wv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,kv,Nv,Uv,Fv,Ov,Bv,zv,Hv,Vv,Gv,Wv,Xv,qv,jv,Kv,Yv,Zv,Jv,Qv,$v,ey,ty,ny,iy,sy,ry,ay,oy,cy,ly,hy,uy,dy,fy,py,my,gy,by,xy,vy,yy,_y,My,Sy,wy,Ey,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,ky,Ny,Uy,Fy,Oy,By,zy,Hy,Vy,Gy,Wy,Xy,qy,jy,Ky,Yy,Zy,Jy,Qy,$y,e_,t_,n_,i_,s_,r_,a_,o_,c_,l_,h_,Xe,de,ri,nc,Ds,u_,qr,Pr,Dp,Fs,yh,kp,_h,Mh,Sh,wh,Ns,Sr,Np,jr,Ic,qm,Bp,jm,Km,Ym,zp,Hp,Vp,Gp,Wp,Su,wu,Eu,Eh,Nr,p1,m1,jp,sc,w1,E1,A1,N1,Au,Ru,V1,Cu,Pu,q1,j1,Y1,Iu,ct,eM,Na,tM,nM,Lu,Du,ks,iM,Lc,Dc,Xa,Kr,un,zs,us,wr,Sa,Er,Tr,Ar,wa,Zm,rc,Ea,ac,im,Th,sm,Hs,rm,am,om,aM,cm,cc,Ah,lm,Rh,Vs,qa,Gs,hm,oM,kc,Ws,Rr,um,lc,dm,cM,Ta,Aa,Nc,ja,Uc,Fc,fm,Ra,hc,Ch,pm,Yr,mm,gm,Oc,Bc,Ka,bm,ku,dc,fc,Zr,ci,Hn,Ya,Nu,pc,Ph,Ih,Lh,Uu,zc,Fu,Hc,Ou,Vc,Bu,Gc,zu,Hu,Wc,Xc,qc,ds,Jr,Vu,Za,gM,Oa,jc,DM,Kc,Qr,Ni,eo,ft,Cn,fs,Xu,qu,ju,Vn,ps,Yc,Ui,Ku,Fi,ms,Oi,Zc,as,Yu,BM,li,Ai,Zu,$r,Ju,Jc,hi,ea,Qc,Dh,wm,Em,to,Qu,$c,Tm,Ca,kh,$u,el,ed,ui,gs,tl,pd,zM,md,HM,VM,GM,WM,XM,qM,jM,td,wt,Sw,di=Yt(()=>{rb=0,ip=1,ab=2,Am=1,nd=2,Ri=3,ai=0,nn=1,yt=2,os=0,Lr=1,Ba=2,sp=3,rp=4,ob=5,Us=100,cb=101,lb=102,hb=103,ub=104,db=200,fb=201,pb=202,mb=203,Nh=204,Uh=205,gb=206,bb=207,xb=208,vb=209,yb=210,_b=211,Mb=212,Sb=213,wb=214,Fh=0,Oh=1,Bh=2,Ur=3,zh=4,Hh=5,Vh=6,Gh=7,Rm=0,Eb=1,Tb=2,cs=0,Ab=1,Rb=2,Cb=3,no=4,Pb=5,Ib=6,nl=7,ap="attached",Lb="detached",Cm=300,Fr=301,Or=302,za=303,Wh=304,il=306,oi=1e3,An=1001,Ha=1002,sn=1003,id=1004,Cr=1005,Lt=1006,La=1007,ti=1008,Di=1009,Pm=1010,Im=1011,Va=1012,sd=1013,Os=1014,fn=1015,Pn=1016,rd=1017,ad=1018,Br=1020,Lm=35902,Dm=1021,km=1022,yn=1023,Nm=1024,Um=1025,Dr=1026,zr=1027,od=1028,cd=1029,Fm=1030,ld=1031,hd=1033,xc=33776,vc=33777,yc=33778,_c=33779,Xh=35840,qh=35841,jh=35842,Kh=35843,Yh=36196,Zh=37492,Jh=37496,Qh=37808,$h=37809,eu=37810,tu=37811,nu=37812,iu=37813,su=37814,ru=37815,au=37816,ou=37817,cu=37818,lu=37819,hu=37820,uu=37821,Mc=36492,du=36494,fu=36495,Om=36283,pu=36284,mu=36285,gu=36286,Hr=2300,Vr=2301,$l=2302,op=2400,cp=2401,lp=2402,Db=2500,Bm=0,sl=1,io=2,kb=3200,Nb=3201,zm=0,Ub=1,ss="",vt="srgb",Ot="srgb-linear",rl="linear",bt="srgb",hr=7680,hp=519,Fb=512,Ob=513,Bb=514,Hm=515,zb=516,Hb=517,Vb=518,Gb=519,bu=35044,Bi=35048,up="300 es",Ii=2e3,Sc=2001,ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,Da=Math.PI/180,Gr=180/Math.PI;bs={DEG2RAD:Da,RAD2DEG:Gr,generateUUID:On,clamp:Ft,euclideanModulo:ud,mapLinear:Wb,inverseLerp:Xb,lerp:ka,damp:qb,pingpong:jb,smoothstep:Kb,smootherstep:Yb,randInt:Zb,randFloat:Jb,randFloatSpread:Qb,seededRandom:$b,degToRad:ex,radToDeg:tx,isPowerOfTwo:nx,ceilPowerOfTwo:ix,floorPowerOfTwo:sx,setQuaternionFromProperEuler:rx,normalize:mt,denormalize:ei},$=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],b=s[0],m=s[3],p=s[6],y=s[1],v=s[4],x=s[7],A=s[2],w=s[5],T=s[8];return r[0]=a*b+o*y+c*A,r[3]=a*m+o*v+c*w,r[6]=a*p+o*x+c*T,r[1]=l*b+h*y+u*A,r[4]=l*m+h*v+u*w,r[7]=l*p+h*x+u*T,r[2]=d*b+f*y+g*A,r[5]=d*m+f*v+g*w,r[8]=d*p+f*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eh.makeScale(e,t)),this}rotate(e){return this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eh=new Ye;fp={};tt={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=kr(i.r),i.g=kr(i.g),i.b=kr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ss?rl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};pp=[.64,.33,.3,.6,.15,.06],mp=[.2126,.7152,.0722],gp=[.3127,.329],bp=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Ot]:{primaries:pp,whitePoint:gp,transfer:rl,toXYZ:bp,fromXYZ:xp,luminanceCoefficients:mp,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:pp,whitePoint:gp,transfer:bt,toXYZ:bp,fromXYZ:xp,luminanceCoefficients:mp,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}});xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ur===void 0&&(ur=Ga("canvas")),ur.width=e.width,ur.height=e.height;let n=ur.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ur}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hx=0,wc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(th(s[a].image)):r.push(th(s[a]))}else r=th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};ux=0,qt=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Lt,a=ti,o=yn,c=Di,l=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=On(),this.name="",this.source=new wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Cm;qt.DEFAULT_ANISOTROPY=1;Ve=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(f+1)/2,A=(p+1)/2,w=(h+d)/4,T=(u+b)/4,R=(g+m)/4;return v>x&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=T/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-b)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new wc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends vu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ec=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yu=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*b,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,p*y);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}let x=o*y;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+b*x,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new P,vp=new rn,Bn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),zo.subVectors(this.max,va),dr.subVectors(e.a,va),fr.subVectors(e.b,va),pr.subVectors(e.c,va),Qi.subVectors(fr,dr),$i.subVectors(pr,fr),Cs.subVectors(dr,pr);let t=[0,-Qi.z,Qi.y,0,-$i.z,$i.y,0,-Cs.z,Cs.y,Qi.z,0,-Qi.x,$i.z,0,-$i.x,Cs.z,0,-Cs.x,-Qi.y,Qi.x,0,-$i.y,$i.x,0,-Cs.y,Cs.x,0];return!ih(t,dr,fr,pr,zo)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,dr,fr,pr,zo))?!1:(Ho.crossVectors(Qi,$i),t=[Ho.x,Ho.y,Ho.z],ih(t,dr,fr,pr,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new P,new P,new P,new P,new P,new P,new P,new P],Jn=new P,Bo=new Bn,dr=new P,fr=new P,pr=new P,Qi=new P,$i=new P,Cs=new P,va=new P,zo=new P,Ho=new P,Ps=new P;dx=new Bn,ya=new P,sh=new P,Rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(sh)),this.expandByPoint(ya.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new P,rh=new P,Vo=new P,es=new P,ah=new P,Go=new P,oh=new P,Wr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rh.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vo),o=es.dot(this.direction),c=-es.dot(Vo),l=es.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(Vo,d),f}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){ah.subVectors(t,e),Go.subVectors(n,e),oh.crossVectors(ah,Go);let a=this.direction.dot(oh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;es.subVectors(this.origin,e);let c=o*this.direction.dot(Go.crossVectors(es,Go));if(c<0)return null;let l=o*this.direction.dot(ah.cross(es));if(l<0||c+l>a)return null;let h=-o*es.dot(oh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fx,e,px)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ts.crossVectors(n,En),ts.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ts.crossVectors(n,En)),ts.normalize(),Wo.crossVectors(En,ts),s[0]=ts.x,s[4]=Wo.x,s[8]=En.x,s[1]=ts.y,s[5]=Wo.y,s[9]=En.y,s[2]=ts.z,s[6]=Wo.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],y=n[3],v=n[7],x=n[11],A=n[15],w=s[0],T=s[4],R=s[8],M=s[12],_=s[1],I=s[5],D=s[9],U=s[13],k=s[2],V=s[6],B=s[10],te=s[14],q=s[3],re=s[7],ue=s[11],_e=s[15];return r[0]=a*w+o*_+c*k+l*q,r[4]=a*T+o*I+c*V+l*re,r[8]=a*R+o*D+c*B+l*ue,r[12]=a*M+o*U+c*te+l*_e,r[1]=h*w+u*_+d*k+f*q,r[5]=h*T+u*I+d*V+f*re,r[9]=h*R+u*D+d*B+f*ue,r[13]=h*M+u*U+d*te+f*_e,r[2]=g*w+b*_+m*k+p*q,r[6]=g*T+b*I+m*V+p*re,r[10]=g*R+b*D+m*B+p*ue,r[14]=g*M+b*U+m*te+p*_e,r[3]=y*w+v*_+x*k+A*q,r[7]=y*T+v*I+x*V+A*re,r[11]=y*R+v*D+x*B+A*ue,r[15]=y*M+v*U+x*te+A*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+b*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],y=u*m*l-b*d*l+b*c*f-o*m*f-u*c*p+o*d*p,v=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,x=h*b*l-g*u*l+g*o*f-a*b*f-h*o*p+a*u*p,A=g*u*c-h*b*c-g*o*d+a*b*d+h*o*m-a*u*m,w=t*y+n*v+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=y*T,e[1]=(b*d*r-u*m*r-b*s*f+n*m*f+u*s*p-n*d*p)*T,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*p+n*c*p)*T,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*T,e[4]=v*T,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*T,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*T,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*T,e[8]=x*T,e[9]=(g*u*r-h*b*r-g*n*f+t*b*f+h*n*p-t*u*p)*T,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*T,e[12]=A*T,e[13]=(h*b*s-g*u*s+g*n*d-t*b*d-h*n*m+t*u*m)*T,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*T,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,b=a*h,m=a*u,p=o*u,y=c*l,v=c*h,x=c*u,A=n.x,w=n.y,T=n.z;return s[0]=(1-(b+p))*A,s[1]=(f+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+v)*T,s[9]=(m-y)*T,s[10]=(1-(d+b))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),a=mr.set(s[4],s[5],s[6]).length(),o=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let l=1/r,h=1/a,u=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ii){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===Ii)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sc)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ii){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,f=(n+s)*h,g,b;if(o===Ii)g=(a+r)*u,b=-2*u;else if(o===Sc)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new P,Qn=new Ne,fx=new P(0,0,0),px=new P(1,1,1),ts=new P,Wo=new P,En=new P,yp=new Ne,_p=new rn,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _p.setFromEuler(this),this.setFromQuaternion(_p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";Tc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mx=0,Mp=new P,gr=new rn,wi=new Ne,Xo=new P,_a=new P,gx=new P,bx=new rn,Sp=new P(1,0,0),wp=new P(0,1,0),Ep=new P(0,0,1),Tp={type:"added"},xx={type:"removed"},br={type:"childadded",child:null},ch={type:"childremoved",child:null},At=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new zn,n=new rn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Sp,e)}rotateY(e){return this.rotateOnAxis(wp,e)}rotateZ(e){return this.rotateOnAxis(Ep,e)}translateOnAxis(e,t){return Mp.copy(e).applyQuaternion(this.quaternion),this.position.add(Mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sp,e)}translateY(e){return this.translateOnAxis(wp,e)}translateZ(e){return this.translateOnAxis(Ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xo.copy(e):Xo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(_a,Xo,this.up):wi.lookAt(Xo,_a,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(wi),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tp),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xx),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tp),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new P(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new P,Ei=new P,lh=new P,Ti=new P,xr=new P,vr=new P,Ap=new P,hh=new P,uh=new P,dh=new P,fh=new Ve,ph=new Ve,mh=new Ve,rs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Ei.subVectors(n,t),lh.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Ei),c=$n.dot(lh),l=Ei.dot(Ei),h=Ei.dot(lh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(a,Ti.y),c.addScaledVector(o,Ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fh.setScalar(0),ph.setScalar(0),mh.setScalar(0),fh.fromBufferAttribute(e,t),ph.fromBufferAttribute(e,n),mh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(ph,r.y),a.addScaledVector(mh,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Ei.subVectors(e,t),$n.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),$n.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;xr.subVectors(s,n),vr.subVectors(r,n),hh.subVectors(e,n);let c=xr.dot(hh),l=vr.dot(hh);if(c<=0&&l<=0)return t.copy(n);uh.subVectors(e,s);let h=xr.dot(uh),u=vr.dot(uh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(xr,a);dh.subVectors(e,r);let f=xr.dot(dh),g=vr.dot(dh);if(g>=0&&f<=g)return t.copy(r);let b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(vr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ap.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ap,o);let p=1/(m+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(xr,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},qo={h:0,s:0,l:0};Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=ud(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gh(a,r,e+1/3),this.g=gh(a,r,e),this.b=gh(a,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return tt.fromWorkingColorSpace(tn.copy(this),e),Math.round(Ft(tn.r*255,0,255))*65536+Math.round(Ft(tn.g*255,0,255))*256+Math.round(Ft(tn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=vt){tt.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(qo);let n=ka(ns.h,qo.h,t),s=ka(ns.s,qo.s,t),r=ka(ns.l,qo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Le;Le.NAMES=Gm;vx=0,_n=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=On(),this.name="",this.blending=Lr,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nh&&(n.blendSrc=this.blendSrc),this.blendDst!==Uh&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pn=class extends _n{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pi=yx();qs={toHalfFloat:_x,fromHalfFloat:Mx},Ut=new P,jo=new $,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bu&&(e.usage=this.usage),e}},Ac=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Rc=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},qe=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sx=0,Fn=new Ne,bh=new At,yr=new P,Tn=new Bn,Ma=new Bn,Xt=new P,lt=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vm(e)?Rc:Ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Tn.min,Ma.min),Tn.expandByPoint(Xt),Xt.addVectors(Tn.max,Ma.max),Tn.expandByPoint(Xt)):(Tn.expandByPoint(Ma.min),Tn.expandByPoint(Ma.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(yr.fromBufferAttribute(e,l),Xt.add(yr)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new P,c[R]=new P;let l=new P,h=new P,u=new P,d=new $,f=new $,g=new $,b=new P,m=new P;function p(R,M,_){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[R].add(b),o[M].add(b),o[_].add(b),c[R].add(m),c[M].add(m),c[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){let _=y[R],I=_.start,D=_.count;for(let U=I,k=I+D;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new P,x=new P,A=new P,w=new P;function T(R){A.fromBufferAttribute(s,R),w.copy(A);let M=o[R];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),x.crossVectors(w,M);let I=x.dot(c[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,M=y.length;R<M;++R){let _=y[R],I=_.start,D=_.count;for(let U=I,k=I+D;U<k;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new Ne,Is=new Wr,Ko=new Rn,Cp=new P,Yo=new P,Zo=new P,Jo=new P,xh=new P,Qo=new P,Pp=new P,$o=new P,Ge=class extends At{constructor(e=new lt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(xh.fromBufferAttribute(u,e),a?Qo.addScaledVector(xh,h):Qo.addScaledVector(xh.sub(t),h))}t.add(Qo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Ko.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ko,Cp)===null||Is.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Rp.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=v;x<A;x+=3){let w=o.getX(x),T=o.getX(x+1),R=o.getX(x+2);s=ec(this,p,e,n,l,h,u,w,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=ec(this,a,e,n,l,h,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=v;x<A;x+=3){let w=x,T=x+1,R=x+2;s=ec(this,p,e,n,l,h,u,w,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let y=m,v=m+1,x=m+2;s=ec(this,a,e,n,l,h,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Bs=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function g(b,m,p,y,v,x,A,w,T,R,M){let _=x/T,I=A/R,D=x/2,U=A/2,k=w/2,V=T+1,B=R+1,te=0,q=0,re=new P;for(let ue=0;ue<B;ue++){let _e=ue*I-U;for(let De=0;De<V;De++){let Ze=De*_-D;re[b]=Ze*y,re[m]=_e*v,re[p]=k,l.push(re.x,re.y,re.z),re[b]=0,re[m]=0,re[p]=w>0?1:-1,h.push(re.x,re.y,re.z),u.push(De/T),u.push(1-ue/R),te+=1}}for(let ue=0;ue<R;ue++)for(let _e=0;_e<T;_e++){let De=d+_e+V*ue,Ze=d+_e+V*(ue+1),K=d+(_e+1)+V*(ue+1),ae=d+(_e+1)+V*ue;c.push(De,Ze,ae),c.push(Ze,K,ae),q+=6}o.addGroup(f,q,M),f+=q,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Tx={clone:Xr,merge:dn},Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends _n{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=Ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Cc=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new P,Ip=new $,Lp=new $,kt=class extends Cc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Ip,Lp),t.subVectors(Lp,Ip)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Mr=1,_u=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(_r,Mr,e,t);s.layers=this.layers,this.add(s);let r=new kt(_r,Mr,e,t);r.layers=this.layers,this.add(r);let a=new kt(_r,Mr,e,t);a.layers=this.layers,this.add(a);let o=new kt(_r,Mr,e,t);o.layers=this.layers,this.add(o);let c=new kt(_r,Mr,e,t);c.layers=this.layers,this.add(c);let l=new kt(_r,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Pc=class extends qt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Fr,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mu=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Lt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:os});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===ti&&(t.minFilter=Lt),new _u(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vh=new P,Cx=new P,Px=new Ye,Ci=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vh.subVectors(n,t).cross(Cx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Px.getNormalMatrix(e),s=this.coplanarPoint(vh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new Rn,tc=new P,Wa=class{constructor(e=new Ci,t=new Ci,n=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],b=s[10],m=s[11],p=s[12],y=s[13],v=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,m-f,x-p).normalize(),n[1].setComponents(c+r,d+l,m+f,x+p).normalize(),n[2].setComponents(c+a,d+h,m+g,x+y).normalize(),n[3].setComponents(c-a,d-h,m-g,x-y).normalize(),n[4].setComponents(c-o,d-u,m-b,x-v).normalize(),t===Ii)n[5].setComponents(c+o,d+u,m+b,x+v).normalize();else if(t===Sc)n[5].setComponents(o,u,b,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tc.x=s.normal.x>0?e.max.x:e.min.x,tc.y=s.normal.y>0?e.max.y:e.min.y,tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};hs=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let v=0;v<l;v++){let x=v*u-r;g.push(x,-y,0),b.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let v=y+l*p,x=y+l*(p+1),A=y+1+l*(p+1),w=y+1+l*p;f.push(v,x,w),f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(b,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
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
#endif`,kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ox=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tv=`#define PI 3.141592653589793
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
} // validated`,nv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iv=`vec3 transformedNormal = objectNormal;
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
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vv=`#ifdef USE_GRADIENTMAP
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
}`,yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_v=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sv=`uniform bool receiveShadow;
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
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cv=`PhysicalMaterial material;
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
#endif`,Pv=`struct PhysicalMaterial {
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
}`,Iv=`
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hv=`#if defined( USE_POINTS_UV )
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
#endif`,Vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,Zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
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
#endif`,ey=`#ifdef USE_NORMALMAP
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
#endif`,ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,My=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,Oy=`#if DEPTH_PACKING == 3200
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
}`,By=`#define DISTANCE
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
}`,zy=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,Yy=`#define MATCAP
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
}`,Zy=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,Qy=`#define NORMAL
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
}`,$y=`#define PHONG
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
}`,e_=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,n_=`#define STANDARD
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
}`,i_=`#define TOON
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
}`,s_=`#define TOON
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
}`,r_=`uniform float size;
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
}`,a_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Lx,alphahash_pars_fragment:Dx,alphamap_fragment:kx,alphamap_pars_fragment:Nx,alphatest_fragment:Ux,alphatest_pars_fragment:Fx,aomap_fragment:Ox,aomap_pars_fragment:Bx,batching_pars_vertex:zx,batching_vertex:Hx,begin_vertex:Vx,beginnormal_vertex:Gx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Zx,color_fragment:Jx,color_pars_fragment:Qx,color_pars_vertex:$x,color_vertex:ev,common:tv,cube_uv_reflection_fragment:nv,defaultnormal_vertex:iv,displacementmap_pars_vertex:sv,displacementmap_vertex:rv,emissivemap_fragment:av,emissivemap_pars_fragment:ov,colorspace_fragment:cv,colorspace_pars_fragment:lv,envmap_fragment:hv,envmap_common_pars_fragment:uv,envmap_pars_fragment:dv,envmap_pars_vertex:fv,envmap_physical_pars_fragment:wv,envmap_vertex:pv,fog_vertex:mv,fog_pars_vertex:gv,fog_fragment:bv,fog_pars_fragment:xv,gradientmap_pars_fragment:vv,lightmap_pars_fragment:yv,lights_lambert_fragment:_v,lights_lambert_pars_fragment:Mv,lights_pars_begin:Sv,lights_toon_fragment:Ev,lights_toon_pars_fragment:Tv,lights_phong_fragment:Av,lights_phong_pars_fragment:Rv,lights_physical_fragment:Cv,lights_physical_pars_fragment:Pv,lights_fragment_begin:Iv,lights_fragment_maps:Lv,lights_fragment_end:Dv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Nv,logdepthbuf_pars_vertex:Uv,logdepthbuf_vertex:Fv,map_fragment:Ov,map_pars_fragment:Bv,map_particle_fragment:zv,map_particle_pars_fragment:Hv,metalnessmap_fragment:Vv,metalnessmap_pars_fragment:Gv,morphinstance_vertex:Wv,morphcolor_vertex:Xv,morphnormal_vertex:qv,morphtarget_pars_vertex:jv,morphtarget_vertex:Kv,normal_fragment_begin:Yv,normal_fragment_maps:Zv,normal_pars_fragment:Jv,normal_pars_vertex:Qv,normal_vertex:$v,normalmap_pars_fragment:ey,clearcoat_normal_fragment_begin:ty,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:ay,premultiplied_alpha_fragment:oy,project_vertex:cy,dithering_fragment:ly,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:dy,shadowmap_pars_fragment:fy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:by,skinning_pars_vertex:xy,skinning_vertex:vy,skinnormal_vertex:yy,specularmap_fragment:_y,specularmap_pars_fragment:My,tonemapping_fragment:Sy,tonemapping_pars_fragment:wy,transmission_fragment:Ey,transmission_pars_fragment:Ty,uv_pars_fragment:Ay,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Py,background_vert:Iy,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:ky,cube_vert:Ny,cube_frag:Uy,depth_vert:Fy,depth_frag:Oy,distanceRGBA_vert:By,distanceRGBA_frag:zy,equirect_vert:Hy,equirect_frag:Vy,linedashed_vert:Gy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:jy,meshlambert_frag:Ky,meshmatcap_vert:Yy,meshmatcap_frag:Zy,meshnormal_vert:Jy,meshnormal_frag:Qy,meshphong_vert:$y,meshphong_frag:e_,meshphysical_vert:t_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:s_,points_vert:r_,points_frag:a_,shadow_vert:o_,shadow_frag:c_,sprite_vert:l_,sprite_frag:h_},de={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ri={basic:{uniforms:dn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:dn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:dn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:dn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:dn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:dn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:dn([de.points,de.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:dn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:dn([de.common,de.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:dn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:dn([de.sprite,de.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:dn([de.common,de.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:dn([de.lights,de.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};nc={r:0,b:0,g:0},Ds=new zn,u_=new Ne;qr=class extends Cc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pr=4,Dp=[.125,.215,.35,.446,.526,.582],Fs=20,yh=new qr,kp=new Le,_h=null,Mh=0,Sh=0,wh=!1,Ns=(1+Math.sqrt(5))/2,Sr=1/Ns,Np=[new P(-Ns,Sr,0),new P(Ns,Sr,0),new P(-Sr,0,Ns),new P(Sr,0,Ns),new P(0,Ns,-Sr),new P(0,Ns,Sr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],jr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){_h=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_h,Mh,Sh),this._renderer.xr.enabled=wh,e.scissorTest=!1,ic(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_h=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Pn,format:yn,colorSpace:Ot,depthBuffer:!1},s=Up(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Up(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x_(r)),this._blurMaterial=v_(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,yh)}_sceneToCubeUV(e,t,n,s){let o=new kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kp),h.toneMapping=cs,h.autoClear=!1;let f=new pn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new Ge(new Bs,f),b=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,b=!0):(f.color.copy(kp),b=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let v=this._cubeSize;ic(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),b&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fr||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ic(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,yh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Np[(s-r-1)%Np.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fs-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):Fs;m>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let p=[],y=0;for(let T=0;T<Fs;++T){let R=T/b,M=Math.exp(-R*R/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[s],A=3*x*(s>v-Pr?s-v+Pr:0),w=4*(this._cubeSize-x);ic(t,A,w,3*x,2*x),c.setRenderTarget(t),c.render(u,yh)}};Ic=class extends qt{constructor(e,t,n,s,r,a,o,c,l,h=Dr){if(h!==Dr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Dr&&(n=Os),n===void 0&&h===zr&&(n=Br),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qm=new qt,Bp=new Ic(1,1),jm=new Ec,Km=new yu,Ym=new Pc,zp=[],Hp=[],Vp=new Float32Array(16),Gp=new Float32Array(9),Wp=new Float32Array(4);Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q_(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d1(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);f1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};p1=37297,m1=0;jp=new Ye;sc=new P;w1=/^[ \t]*#include +<([\w\d./]+)>/gm;E1=new Map;A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;N1=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ru(e),t.set(e,n)),n}},Ru=class{constructor(e){this.id=N1++,this.code=e,this.usedTimes=0}};V1=0;Cu=class extends _n{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pu=class extends _n{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j1=`uniform sampler2D shadow_pass;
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
}`;Y1={[Fh]:Oh,[Bh]:Vh,[zh]:Gh,[Ur]:Hh,[Oh]:Fh,[Vh]:Bh,[Gh]:zh,[Hh]:Ur};Iu=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ct=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},eM={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eM)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,b=new Lu,m=t.getContextAttributes(),p=null,y=null,v=[],x=[],A=new $,w=null,T=new kt;T.viewport=new Ve;let R=new kt;R.viewport=new Ve;let M=[T,R],_=new Iu,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=v[K];return ae===void 0&&(ae=new Na,v[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=v[K];return ae===void 0&&(ae=new Na,v[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=v[K];return ae===void 0&&(ae=new Na,v[K]=ae),ae.getHandSpace()};function U(K){let ae=x.indexOf(K.inputSource);if(ae===-1)return;let we=v[ae];we!==void 0&&(we.update(K.inputSource,K.frame,l||a),we.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let K=0;K<v.length;K++){let ae=x[K];ae!==null&&(x[K]=null,v[K].disconnect(ae))}I=null,D=null,b.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ki(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,we=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?zr:Dr,we=m.stencil?Br:Os);let ke={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ki(d.textureWidth,d.textureHeight,{format:yn,type:Di,depthTexture:new Ic(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function V(K){for(let ae=0;ae<K.removed.length;ae++){let we=K.removed[ae],ce=x.indexOf(we);ce>=0&&(x[ce]=null,v[ce].disconnect(we))}for(let ae=0;ae<K.added.length;ae++){let we=K.added[ae],ce=x.indexOf(we);if(ce===-1){for(let ze=0;ze<v.length;ze++)if(ze>=x.length){x.push(we),ce=ze;break}else if(x[ze]===null){x[ze]=we,ce=ze;break}if(ce===-1)break}let ke=v[ce];ke&&ke.connect(we)}}let B=new P,te=new P;function q(K,ae,we){B.setFromMatrixPosition(ae.matrixWorld),te.setFromMatrixPosition(we.matrixWorld);let ce=B.distanceTo(te),ke=ae.projectionMatrix.elements,ze=we.projectionMatrix.elements,Oe=ke[14]/(ke[10]-1),st=ke[14]/(ke[10]+1),Q=(ke[9]+1)/ke[5],se=(ke[9]-1)/ke[5],L=(ke[8]-1)/ke[0],Pe=(ze[8]+1)/ze[0],ne=Oe*L,ye=Oe*Pe,he=ce/(-L+Pe),Ue=he*-L;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ue),K.translateZ(he),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ke[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let xe=Oe+he,C=st+he,S=ne-Ue,z=ye+(ce-Ue),Y=Q*st/C*xe,ee=se*st/C*xe;K.projectionMatrix.makePerspective(S,z,Y,ee,xe,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function re(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,we=K.far;b.texture!==null&&(b.depthNear>0&&(ae=b.depthNear),b.depthFar>0&&(we=b.depthFar)),_.near=R.near=T.near=ae,_.far=R.far=T.far=we,(I!==_.near||D!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,D=_.far),T.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,_.layers.mask=T.layers.mask|R.layers.mask;let ce=K.parent,ke=_.cameras;re(_,ce);for(let ze=0;ze<ke.length;ze++)re(ke[ze],ce);ke.length===2?q(_,T,R):_.projectionMatrix.copy(T.projectionMatrix),ue(K,_,ce)};function ue(K,ae,we){we===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let _e=null;function De(K,ae){if(h=ae.getViewerPose(l||a),g=ae,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ce=!1;we.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let ze=0;ze<we.length;ze++){let Oe=we[ze],st=null;if(f!==null)st=f.getViewport(Oe);else{let se=u.getViewSubImage(d,Oe);st=se.viewport,ze===0&&(e.setRenderTargetTextures(y,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(y))}let Q=M[ze];Q===void 0&&(Q=new kt,Q.layers.enable(ze),Q.viewport=new Ve,M[ze]=Q),Q.matrix.fromArray(Oe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Oe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(st.x,st.y,st.width,st.height),ze===0&&(_.matrix.copy(Q.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(Q)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let ze=u.getDepthInformation(we[0]);ze&&ze.isValid&&ze.texture&&b.init(e,ze,s.renderState)}}for(let we=0;we<v.length;we++){let ce=x[we],ke=v[we];ce!==null&&ke!==void 0&&ke.update(ce,ae,l||a)}_e&&_e(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Ze=new Xm;Ze.setAnimationLoop(De),this.setAnimationLoop=function(K){_e=K},this.dispose=function(){}}},ks=new zn,iM=new Ne;Lc=class{constructor(e={}){let{canvas:t=ax(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=cs,this.toneMappingExposure=1;let x=this,A=!1,w=0,T=0,R=null,M=-1,_=null,I=new Ve,D=new Ve,U=null,k=new Le(0),V=0,B=t.width,te=t.height,q=1,re=null,ue=null,_e=new Ve(0,0,B,te),De=new Ve(0,0,B,te),Ze=!1,K=new Wa,ae=!1,we=!1,ce=new Ne,ke=new Ne,ze=new P,Oe=new Ve,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function se(){return R===null?q:1}let L=n;function Pe(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){let F="webgl2";if(L=Pe(F,E),L===null)throw Pe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ne,ye,he,Ue,xe,C,S,z,Y,ee,Z,Te,fe,ve,et,ie,Me,Fe,Be,Se,nt,Je,Mt,N;function pe(){ne=new __(L),ne.init(),Je=new $1(L,ne),ye=new m_(L,ne,e,Je),he=new Z1(L,ne),ye.reverseDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Ue=new w_(L),xe=new F1,C=new Q1(L,ne,he,xe,ye,Je,Ue),S=new b_(x),z=new y_(x),Y=new Ix(L),Mt=new f_(L,Y),ee=new M_(L,Y,Ue,Mt),Z=new T_(L,ee,Y,Ue),Be=new E_(L,ye,C),ie=new g_(xe),Te=new U1(x,S,z,ne,ye,Mt,ie),fe=new sM(x,xe),ve=new B1,et=new X1(ne),Fe=new d_(x,S,z,he,Z,f,c),Me=new K1(x,Z,ye),N=new rM(L,Ue,ye,he),Se=new p_(L,ne,Ue),nt=new S_(L,ne,Ue),Ue.programs=Te.programs,x.capabilities=ye,x.extensions=ne,x.properties=xe,x.renderLists=ve,x.shadowMap=Me,x.state=he,x.info=Ue}pe();let j=new Du(x,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(B,te,!1))},this.getSize=function(E){return E.set(B,te)},this.setSize=function(E,F,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,te=F,t.width=Math.floor(E*q),t.height=Math.floor(F*q),W===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(B*q,te*q).floor()},this.setDrawingBufferSize=function(E,F,W){B=E,te=F,q=W,t.width=Math.floor(E*W),t.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,F,W,X){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,F,W,X),he.viewport(I.copy(_e).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(De)},this.setScissor=function(E,F,W,X){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,F,W,X),he.scissor(D.copy(De).multiplyScalar(q).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){he.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(E=!0,F=!0,W=!0){let X=0;if(E){let O=!1;if(R!==null){let oe=R.texture.format;O=oe===hd||oe===ld||oe===cd}if(O){let oe=R.texture.type,ge=oe===Di||oe===Os||oe===Va||oe===Br||oe===rd||oe===ad,Ae=Fe.getClearColor(),Re=Fe.getClearAlpha(),He=Ae.r,Ke=Ae.g,Ce=Ae.b;ge?(g[0]=He,g[1]=Ke,g[2]=Ce,g[3]=Re,L.clearBufferuiv(L.COLOR,0,g)):(b[0]=He,b[1]=Ke,b[2]=Ce,b[3]=Re,L.clearBufferiv(L.COLOR,0,b))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ve.dispose(),et.dispose(),xe.dispose(),S.dispose(),z.dispose(),Z.dispose(),Mt.dispose(),N.dispose(),Te.dispose(),j.dispose(),j.removeEventListener("sessionstart",Yf),j.removeEventListener("sessionend",Zf),Rs.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Ue.autoReset,F=Me.enabled,W=Me.autoUpdate,X=Me.needsUpdate,O=Me.type;pe(),Ue.autoReset=E,Me.enabled=F,Me.autoUpdate=W,Me.needsUpdate=X,Me.type=O}function me(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function je(E){let F=E.target;F.removeEventListener("dispose",je),It(F)}function It(E){$t(E),xe.remove(E)}function $t(E){let F=xe.get(E).programs;F!==void 0&&(F.forEach(function(W){Te.releaseProgram(W)}),E.isShaderMaterial&&Te.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,X,O,oe){F===null&&(F=st);let ge=O.isMesh&&O.matrixWorld.determinant()<0,Ae=tb(E,F,W,X,O);he.setMaterial(X,ge);let Re=W.index,He=1;if(X.wireframe===!0){if(Re=ee.getWireframeAttribute(W),Re===void 0)return;He=2}let Ke=W.drawRange,Ce=W.attributes.position,ot=Ke.start*He,St=(Ke.start+Ke.count)*He;oe!==null&&(ot=Math.max(ot,oe.start*He),St=Math.min(St,(oe.start+oe.count)*He)),Re!==null?(ot=Math.max(ot,0),St=Math.min(St,Re.count)):Ce!=null&&(ot=Math.max(ot,0),St=Math.min(St,Ce.count));let Et=St-ot;if(Et<0||Et===1/0)return;Mt.setup(O,X,Ae,W,Re);let vn,ht=Se;if(Re!==null&&(vn=Y.get(Re),ht=nt,ht.setIndex(vn)),O.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*se()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(O.isLine){let Ie=X.linewidth;Ie===void 0&&(Ie=1),he.setLineWidth(Ie*se()),O.isLineSegments?ht.setMode(L.LINES):O.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else O.isPoints?ht.setMode(L.POINTS):O.isSprite&&ht.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ie=O._multiDrawStarts,_i=O._multiDrawCounts,ut=O._multiDrawCount,Zn=Re?Y.get(Re).bytesPerElement:1,lr=xe.get(X).currentProgram.getUniforms();for(let wn=0;wn<ut;wn++)lr.setValue(L,"_gl_DrawID",wn),ht.render(Ie[wn]/Zn,_i[wn])}else if(O.isInstancedMesh)ht.renderInstances(ot,Et,O.count);else if(W.isInstancedBufferGeometry){let Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,_i=Math.min(W.instanceCount,Ie);ht.renderInstances(ot,Et,_i)}else ht.render(ot,Et)};function pt(E,F,W){E.transparent===!0&&E.side===yt&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,Oo(E,F,W),E.side=ai,E.needsUpdate=!0,Oo(E,F,W),E.side=yt):Oo(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),p=et.get(W),p.init(F),v.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==W&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let oe=O.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){let Ae=oe[ge];pt(Ae,W,O),X.add(Ae)}else pt(oe,W,O),X.add(oe)}),v.pop(),p=null,X},this.compileAsync=function(E,F,W=null){let X=this.compile(E,F,W);return new Promise(O=>{function oe(){if(X.forEach(function(ge){xe.get(ge).currentProgram.isReady()&&X.delete(ge)}),X.size===0){O(E);return}setTimeout(oe,10)}ne.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Yn=null;function yi(E){Yn&&Yn(E)}function Yf(){Rs.stop()}function Zf(){Rs.start()}let Rs=new Xm;Rs.setAnimationLoop(yi),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(E){Yn=E,j.setAnimationLoop(E),E===null?Rs.stop():Rs.start()},j.addEventListener("sessionstart",Yf),j.addEventListener("sessionend",Zf),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,R),p=et.get(E,v.length),p.init(F),v.push(p),ke.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(ke),we=this.localClippingEnabled,ae=ie.init(this.clippingPlanes,we),m=ve.get(E,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&Ql(oe,F,-1/0,x.sortObjects)}Ql(E,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(re,ue),Q=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Q&&Fe.addToRenderList(m,E),this.info.render.frame++,ae===!0&&ie.beginShadows();let W=p.state.shadowsArray;Me.render(W,E,F),ae===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let oe=F.cameras;if(O.length>0)for(let ge=0,Ae=oe.length;ge<Ae;ge++){let Re=oe[ge];Qf(X,O,E,Re)}Q&&Fe.render(E);for(let ge=0,Ae=oe.length;ge<Ae;ge++){let Re=oe[ge];Jf(m,E,Re,Re.viewport)}}else O.length>0&&Qf(X,O,E,F),Q&&Fe.render(E),Jf(m,E,F);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,F),Mt.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],ae===!0&&ie.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ql(E,F,W,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){X&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ke);let ge=Z.update(E),Ae=E.material;Ae.visible&&m.push(E,ge,Ae,W,Oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let ge=Z.update(E),Ae=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Oe.copy(ge.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(ke)),Array.isArray(Ae)){let Re=ge.groups;for(let He=0,Ke=Re.length;He<Ke;He++){let Ce=Re[He],ot=Ae[Ce.materialIndex];ot&&ot.visible&&m.push(E,ge,ot,W,Oe.z,Ce)}}else Ae.visible&&m.push(E,ge,Ae,W,Oe.z,null)}}let oe=E.children;for(let ge=0,Ae=oe.length;ge<Ae;ge++)Ql(oe[ge],F,W,X)}function Jf(E,F,W,X){let O=E.opaque,oe=E.transmissive,ge=E.transparent;p.setupLightsView(W),ae===!0&&ie.setGlobalState(x.clippingPlanes,W),X&&he.viewport(I.copy(X)),O.length>0&&Fo(O,F,W),oe.length>0&&Fo(oe,F,W),ge.length>0&&Fo(ge,F,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Qf(E,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ki(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Pn:Di,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let oe=p.state.transmissionRenderTarget[X.id],ge=X.viewport||I;oe.setSize(ge.z,ge.w);let Ae=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(k),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Q&&Fe.render(W);let Re=x.toneMapping;x.toneMapping=cs;let He=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ae===!0&&ie.setGlobalState(x.clippingPlanes,X),Fo(E,W,X),C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ce=0,ot=F.length;Ce<ot;Ce++){let St=F[Ce],Et=St.object,vn=St.geometry,ht=St.material,Ie=St.group;if(ht.side===yt&&Et.layers.test(X.layers)){let _i=ht.side;ht.side=nn,ht.needsUpdate=!0,$f(Et,W,X,vn,ht,Ie),ht.side=_i,ht.needsUpdate=!0,Ke=!0}}Ke===!0&&(C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe))}x.setRenderTarget(Ae),x.setClearColor(k,V),He!==void 0&&(X.viewport=He),x.toneMapping=Re}function Fo(E,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,oe=E.length;O<oe;O++){let ge=E[O],Ae=ge.object,Re=ge.geometry,He=X===null?ge.material:X,Ke=ge.group;Ae.layers.test(W.layers)&&$f(Ae,F,W,Re,He,Ke)}}function $f(E,F,W,X,O,oe){E.onBeforeRender(x,F,W,X,O,oe),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,F,W,X,E,oe),O.transparent===!0&&O.side===yt&&O.forceSinglePass===!1?(O.side=nn,O.needsUpdate=!0,x.renderBufferDirect(W,F,X,O,E,oe),O.side=ai,O.needsUpdate=!0,x.renderBufferDirect(W,F,X,O,E,oe),O.side=yt):x.renderBufferDirect(W,F,X,O,E,oe),E.onAfterRender(x,F,W,X,O,oe)}function Oo(E,F,W){F.isScene!==!0&&(F=st);let X=xe.get(E),O=p.state.lights,oe=p.state.shadowsArray,ge=O.state.version,Ae=Te.getParameters(E,O.state,oe,F,W),Re=Te.getProgramCacheKey(Ae),He=X.programs;X.environment=E.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(E.isMeshStandardMaterial?z:S).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",je),He=new Map,X.programs=He);let Ke=He.get(Re);if(Ke!==void 0){if(X.currentProgram===Ke&&X.lightsStateVersion===ge)return tp(E,Ae),Ke}else Ae.uniforms=Te.getUniforms(E),E.onBeforeCompile(Ae,x),Ke=Te.acquireProgram(Ae,Re),He.set(Re,Ke),X.uniforms=Ae.uniforms;let Ce=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=ie.uniform),tp(E,Ae),X.needsLights=ib(E),X.lightsStateVersion=ge,X.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Ke,X.uniformsList=null,Ke}function ep(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Nr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function tp(E,F){let W=xe.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function tb(E,F,W,X,O){F.isScene!==!0&&(F=st),C.resetTextureUnits();let oe=F.fog,ge=X.isMeshStandardMaterial?F.environment:null,Ae=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ot,Re=(X.isMeshStandardMaterial?z:S).get(X.envMap||ge),He=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ke=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,St=!!W.morphAttributes.color,Et=cs;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Et=x.toneMapping);let vn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=vn!==void 0?vn.length:0,Ie=xe.get(X),_i=p.state.lights;if(ae===!0&&(we===!0||E!==_)){let Un=E===_&&X.id===M;ie.setState(X,E,Un)}let ut=!1;X.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==_i.state.version||Ie.outputColorSpace!==Ae||O.isBatchedMesh&&Ie.batching===!1||!O.isBatchedMesh&&Ie.batching===!0||O.isBatchedMesh&&Ie.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ie.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ie.instancing===!1||!O.isInstancedMesh&&Ie.instancing===!0||O.isSkinnedMesh&&Ie.skinning===!1||!O.isSkinnedMesh&&Ie.skinning===!0||O.isInstancedMesh&&Ie.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ie.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ie.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ie.instancingMorph===!1&&O.morphTexture!==null||Ie.envMap!==Re||X.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ie.numPlanes||Ie.numIntersection!==ie.numIntersection)||Ie.vertexAlphas!==He||Ie.vertexTangents!==Ke||Ie.morphTargets!==Ce||Ie.morphNormals!==ot||Ie.morphColors!==St||Ie.toneMapping!==Et||Ie.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Ie.__version=X.version);let Zn=Ie.currentProgram;ut===!0&&(Zn=Oo(X,F,O));let lr=!1,wn=!1,ba=!1,Tt=Zn.getUniforms(),si=Ie.uniforms;if(he.useProgram(Zn.program)&&(lr=!0,wn=!0,ba=!0),X.id!==M&&(M=X.id,wn=!0),lr||_!==E){he.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),cx(ce),lx(ce),Tt.setValue(L,"projectionMatrix",ce)):Tt.setValue(L,"projectionMatrix",E.projectionMatrix),Tt.setValue(L,"viewMatrix",E.matrixWorldInverse);let Zi=Tt.map.cameraPosition;Zi!==void 0&&Zi.setValue(L,ze.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&Tt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,wn=!0,ba=!0)}if(O.isSkinnedMesh){Tt.setOptional(L,O,"bindMatrix"),Tt.setOptional(L,O,"bindMatrixInverse");let Un=O.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Tt.setValue(L,"boneTexture",Un.boneTexture,C))}O.isBatchedMesh&&(Tt.setOptional(L,O,"batchingTexture"),Tt.setValue(L,"batchingTexture",O._matricesTexture,C),Tt.setOptional(L,O,"batchingIdTexture"),Tt.setValue(L,"batchingIdTexture",O._indirectTexture,C),Tt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Tt.setValue(L,"batchingColorTexture",O._colorsTexture,C));let xa=W.morphAttributes;if((xa.position!==void 0||xa.normal!==void 0||xa.color!==void 0)&&Be.update(O,W,Zn),(wn||Ie.receiveShadow!==O.receiveShadow)&&(Ie.receiveShadow=O.receiveShadow,Tt.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(si.envMap.value=Re,si.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(si.envMapIntensity.value=F.environmentIntensity),wn&&(Tt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&nb(si,ba),oe&&X.fog===!0&&fe.refreshFogUniforms(si,oe),fe.refreshMaterialUniforms(si,X,q,te,p.state.transmissionRenderTarget[E.id]),Nr.upload(L,ep(Ie),si,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nr.upload(L,ep(Ie),si,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(L,"center",O.center),Tt.setValue(L,"modelViewMatrix",O.modelViewMatrix),Tt.setValue(L,"normalMatrix",O.normalMatrix),Tt.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Un=X.uniformsGroups;for(let Zi=0,Ji=Un.length;Zi<Ji;Zi++){let np=Un[Zi];N.update(np,Zn),N.bind(np,Zn)}}return Zn}function nb(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ib(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,W){xe.get(E.texture).__webglTexture=F,xe.get(E.depthTexture).__webglTexture=W;let X=xe.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let W=xe.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,W=0){R=E,w=F,T=W;let X=!0,O=null,oe=!1,ge=!1;if(E){let Re=xe.get(E);if(Re.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Re.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Re.__hasExternalTextures)C.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ce=E.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&xe.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ge=!0);let Ke=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ke[F])?O=Ke[F][W]:O=Ke[F],oe=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?O=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ke)?O=Ke[W]:O=Ke,I.copy(E.viewport),D.copy(E.scissor),U=E.scissorTest}else I.copy(_e).multiplyScalar(q).floor(),D.copy(De).multiplyScalar(q).floor(),U=Ze;if(he.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&he.drawBuffers(E,O),he.viewport(I),he.scissor(D),he.setScissorTest(U),oe){let Re=xe.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Re.__webglTexture,W)}else if(ge){let Re=xe.get(E.texture),He=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.__webglTexture,W||0,He)}M=-1},this.readRenderTargetPixels=function(E,F,W,X,O,oe,ge){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Ae=Ae[ge]),Ae){he.bindFramebuffer(L.FRAMEBUFFER,Ae);try{let Re=E.texture,He=Re.format,Ke=Re.type;if(!ye.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&W>=0&&W<=E.height-O&&L.readPixels(F,W,X,O,Je.convert(He),Je.convert(Ke),oe)}finally{let Re=R!==null?xe.get(R).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(E,F,W,X,O,oe,ge){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Ae=Ae[ge]),Ae){let Re=E.texture,He=Re.format,Ke=Re.type;if(!ye.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-X&&W>=0&&W<=E.height-O){he.bindFramebuffer(L.FRAMEBUFFER,Ae);let Ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),L.readPixels(F,W,X,O,Je.convert(He),Je.convert(Ke),0);let ot=R!==null?xe.get(R).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,ot);let St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ox(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.deleteBuffer(Ce),L.deleteSync(St),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,W=0){E.isTexture!==!0&&(Pa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(E.image.width*X),oe=Math.floor(E.image.height*X),ge=F!==null?F.x:0,Ae=F!==null?F.y:0;C.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,ge,Ae,O,oe),he.unbindTexture()},this.copyTextureToTexture=function(E,F,W=null,X=null,O=0){E.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let oe,ge,Ae,Re,He,Ke,Ce,ot,St,Et=E.isCompressedTexture?E.mipmaps[O]:E.image;W!==null?(oe=W.max.x-W.min.x,ge=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,He=W.min.y,Ke=W.isBox3?W.min.z:0):(oe=Et.width,ge=Et.height,Ae=Et.depth||1,Re=0,He=0,Ke=0),X!==null?(Ce=X.x,ot=X.y,St=X.z):(Ce=0,ot=0,St=0);let vn=Je.convert(F.format),ht=Je.convert(F.type),Ie;F.isData3DTexture?(C.setTexture3D(F,0),Ie=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Ie=L.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Ie=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let _i=L.getParameter(L.UNPACK_ROW_LENGTH),ut=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=L.getParameter(L.UNPACK_SKIP_PIXELS),lr=L.getParameter(L.UNPACK_SKIP_ROWS),wn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Et.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),L.pixelStorei(L.UNPACK_SKIP_ROWS,He),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ke);let ba=E.isDataArrayTexture||E.isData3DTexture,Tt=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let si=xe.get(E),xa=xe.get(F),Un=xe.get(si.__renderTarget),Zi=xe.get(xa.__renderTarget);he.bindFramebuffer(L.READ_FRAMEBUFFER,Un.__webglFramebuffer),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let Ji=0;Ji<Ae;Ji++)ba&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,O,Ke+Ji),E.isDepthTexture?(Tt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(F).__webglTexture,O,St+Ji),L.blitFramebuffer(Re,He,oe,ge,Ce,ot,oe,ge,L.DEPTH_BUFFER_BIT,L.NEAREST)):Tt?L.copyTexSubImage3D(Ie,O,Ce,ot,St+Ji,Re,He,oe,ge):L.copyTexSubImage2D(Ie,O,Ce,ot,St+Ji,Re,He,oe,ge);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Tt?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ie,O,Ce,ot,St,oe,ge,Ae,vn,ht,Et.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,O,Ce,ot,St,oe,ge,Ae,vn,Et.data):L.texSubImage3D(Ie,O,Ce,ot,St,oe,ge,Ae,vn,ht,Et):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Ce,ot,oe,ge,vn,ht,Et.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Ce,ot,Et.width,Et.height,vn,Et.data):L.texSubImage2D(L.TEXTURE_2D,O,Ce,ot,oe,ge,vn,ht,Et);L.pixelStorei(L.UNPACK_ROW_LENGTH,_i),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,lr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wn),O===0&&F.generateMipmaps&&L.generateMipmap(Ie),he.unbindTexture()},this.copyTextureToTexture3D=function(E,F,W=null,X=null,O=0){return E.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,W,X,O)},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,he.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}},Dc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new P,zs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},us=class extends _n{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sa=new P,Er=new P,Tr=new P,Ar=new $,wa=new $,Zm=new Ne,rc=new P,Ea=new P,ac=new P,im=new $,Th=new $,sm=new $,Hs=class extends At{constructor(e=new us){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new zs(n,3,0,!1)),wr.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new $(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Zm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;oc(rc.set(-.5,-.5,0),Tr,a,Er,s,r),oc(Ea.set(.5,-.5,0),Tr,a,Er,s,r),oc(ac.set(.5,.5,0),Tr,a,Er,s,r),im.set(0,0),Th.set(1,0),sm.set(1,1);let o=e.ray.intersectTriangle(rc,Ea,ac,!1,Sa);if(o===null&&(oc(Ea.set(-.5,.5,0),Tr,a,Er,s,r),Th.set(0,1),o=e.ray.intersectTriangle(rc,ac,Ea,!1,Sa),o===null))return;let c=e.ray.origin.distanceTo(Sa);c<e.near||c>e.far||t.push({distance:c,point:Sa.clone(),uv:rs.getInterpolation(Sa,rc,Ea,ac,im,Th,sm,new $),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};rm=new P,am=new Ve,om=new Ve,aM=new P,cm=new Ne,cc=new P,Ah=new Rn,lm=new Ne,Rh=new Wr,Vs=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ap,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cc),this.boundingSphere.expandByPoint(cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(s),e.ray.intersectsSphere(Ah)!==!1&&(lm.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(lm),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ap?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lb?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;am.fromBufferAttribute(s.attributes.skinIndex,e),om.fromBufferAttribute(s.attributes.skinWeight,e),rm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=om.getComponent(r);if(a!==0){let o=am.getComponent(r);cm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(aM.copy(rm).applyMatrix4(cm),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},qa=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gs=class extends qt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=sn,h=sn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hm=new Ne,oM=new Ne,kc=class i{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:oM;hm.multiplyMatrices(o,t[r]),hm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gs(t,e,e,yn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new qa),this.bones.push(a),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ws=class extends dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new Ne,um=new Ne,lc=[],dm=new Bn,cM=new Ne,Ta=new Ge,Aa=new Rn,Nc=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),dm.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Aa.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),e.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),um.multiplyMatrices(n,Rr),Ta.matrixWorld=um,Ta.raycast(e,lc);for(let a=0,o=lc.length;a<o;a++){let c=lc[a];c.instanceId=r,c.object=this,t.push(c)}lc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,od,fn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ja=class extends _n{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uc=new P,Fc=new P,fm=new Ne,Ra=new Wr,hc=new Rn,Ch=new P,pm=new P,Yr=class extends At{constructor(e=new lt,t=new ja){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uc.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uc.distanceTo(Fc);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;fm.copy(s).invert(),Ra.copy(e.ray).applyMatrix4(fm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){let p=h.getX(b),y=h.getX(b+1),v=uc(this,e,Ra,c,p,y);v&&t.push(v)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(f),p=uc(this,e,Ra,c,b,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){let p=uc(this,e,Ra,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=uc(this,e,Ra,c,g-1,f);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};mm=new P,gm=new P,Oc=class extends Yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)mm.fromBufferAttribute(t,s),gm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mm.distanceTo(gm);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bc=class extends Yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ka=class extends _n{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bm=new Ne,ku=new Wr,dc=new Rn,fc=new P,Zr=class extends At{constructor(e=new lt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,e.ray.intersectsSphere(dc)===!1)return;bm.copy(s).invert(),ku.copy(e.ray).applyMatrix4(bm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,b=f;g<b;g++){let m=l.getX(g);fc.fromBufferAttribute(u,m),xm(fc,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,b=f;g<b;g++)fc.fromBufferAttribute(u,g),xm(fc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ci=class extends qt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new $:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],a=[],o=new P,c=new Ne;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ya=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new $){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nu=class extends Ya{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};pc=new P,Ph=new fd,Ih=new fd,Lh=new fd,Uu=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(pc.subVectors(s[0],s[1]).add(s[0]),l=pc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Ph.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,b,m),Ih.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,b,m),Lh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ih.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Lh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ph.calc(c),Ih.calc(c),Lh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};zc=class extends Hn{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,s.x,r.x,a.x,o.x),Fa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fu=class extends Hn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,s.x,r.x,a.x,o.x),Fa(e,s.y,r.y,a.y,o.y),Fa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hc=class extends Hn{constructor(e=new $,t=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ou=class extends Hn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends Hn{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bu=class extends Hn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y),Ua(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vm(o,c.x,l.x,h.x,u.x),vm(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $().fromArray(s))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:Nu,CatmullRomCurve3:Uu,CubicBezierCurve:zc,CubicBezierCurve3:Fu,EllipseCurve:Ya,LineCurve:Hc,LineCurve3:Ou,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:Bu,SplineCurve:Gc}),Hu=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zu[s.type]().fromJSON(s))}return this}},Wc=class extends Hu{constructor(e){super(),this.type="Path",this.currentPoint=new $,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Hc(this.currentPoint.clone(),new $(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vc(this.currentPoint.clone(),new $(e,t),new $(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new zc(this.currentPoint.clone(),new $(e,t),new $(n,s),new $(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ya(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xc=class i extends lt{constructor(e=[new $(0,-.5),new $(.5,0),new $(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ft(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,d=new $,f=new P,g=new P,b=new P,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(g)}for(let y=0;y<=t;y++){let v=n+y*h*s,x=Math.sin(v),A=Math.cos(v);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);let T=c[3*w+0]*x,R=c[3*w+1],M=c[3*w+0]*A;l.push(T,R,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let x=v+y*e.length,A=x,w=x+e.length,T=x+e.length+1,R=x+1;r.push(A,w,R),r.push(T,R,w)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},qc=class i extends lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,h=new $;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ds=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,b=[],m=n/2,p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function y(){let x=new P,A=new P,w=0,T=(t-e)/n;for(let R=0;R<=r;R++){let M=[],_=R/r,I=_*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,k=U*c+o,V=Math.sin(k),B=Math.cos(k);A.x=I*V,A.y=-_*n+m,A.z=I*B,u.push(A.x,A.y,A.z),x.set(V,T,B).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-_),M.push(g++)}b.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let _=b[M][R],I=b[M+1][R],D=b[M+1][R+1],U=b[M][R+1];(e>0||M!==0)&&(h.push(_,I,U),w+=3),(t>0||M!==r-1)&&(h.push(I,D,U),w+=3)}l.addGroup(p,w,0),p+=w}function v(x){let A=g,w=new $,T=new P,R=0,M=x===!0?e:t,_=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let k=D/s*c+o,V=Math.cos(k),B=Math.sin(k);T.x=M*B,T.y=m*_,T.z=M*V,u.push(T.x,T.y,T.z),d.push(0,_,0),w.x=V*.5+.5,w.y=B*.5*_+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){let U=A+D,k=I+D;x===!0?h.push(k,k+1,U):h.push(k+1,k,U),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class i extends ds{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vu=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new P,x=new P,A=new P;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],x),f(t[w+2],A),c(v,x,A,y)}function c(y,v,x,A){let w=A+1,T=[];for(let R=0;R<=w;R++){T[R]=[];let M=y.clone().lerp(x,R/w),_=v.clone().lerp(x,R/w),I=w-R;for(let D=0;D<=I;D++)D===0&&R===w?T[R][D]=M:T[R][D]=M.clone().lerp(_,D/I)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){let _=Math.floor(M/2);M%2===0?(d(T[R][_+1]),d(T[R+1][_]),d(T[R][_])):(d(T[R][_+1]),d(T[R+1][_+1]),d(T[R+1][_]))}}function l(y){let v=new P;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let x=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],x=a[y+2],A=a[y+4],w=Math.max(v,x,A),T=Math.min(v,x,A);w>.9&&T<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let y=new P,v=new P,x=new P,A=new P,w=new $,T=new $,R=new $;for(let M=0,_=0;M<r.length;M+=9,_+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(a[_+0],a[_+1]),T.set(a[_+2],a[_+3]),R.set(a[_+4],a[_+5]),A.copy(y).add(v).add(x).divideScalar(3);let I=m(A);b(w,_+0,y,I),b(T,_+2,v,I),b(R,_+4,x,I)}}function b(y,v,x,A){A<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Za=class extends Wc{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Wc().fromJSON(s))}return this}},gM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Jm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=_M(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Ja(r,a,t,o,c,f,0),a}};Oa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_m(e),Mm(n,e);let a=e.length;t.forEach(_m);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Mm(n,t[c]);let o=gM.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};jc=class i extends lt{constructor(e=new Za([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:DM,v,x=!1,A,w,T,R;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,A=p.computeFrenetFrames(h,!1),w=new P,T=new P,R=new P),d||(m=0,f=0,g=0,b=0);let M=o.extractPoints(l),_=M.shape,I=M.holes;if(!Oa.isClockWise(_)){_=_.reverse();for(let Q=0,se=I.length;Q<se;Q++){let L=I[Q];Oa.isClockWise(L)&&(I[Q]=L.reverse())}}let U=Oa.triangulateShape(_,I),k=_;for(let Q=0,se=I.length;Q<se;Q++){let L=I[Q];_=_.concat(L)}function V(Q,se,L){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(se,L)}let B=_.length,te=U.length;function q(Q,se,L){let Pe,ne,ye,he=Q.x-se.x,Ue=Q.y-se.y,xe=L.x-Q.x,C=L.y-Q.y,S=he*he+Ue*Ue,z=he*C-Ue*xe;if(Math.abs(z)>Number.EPSILON){let Y=Math.sqrt(S),ee=Math.sqrt(xe*xe+C*C),Z=se.x-Ue/Y,Te=se.y+he/Y,fe=L.x-C/ee,ve=L.y+xe/ee,et=((fe-Z)*C-(ve-Te)*xe)/(he*C-Ue*xe);Pe=Z+he*et-Q.x,ne=Te+Ue*et-Q.y;let ie=Pe*Pe+ne*ne;if(ie<=2)return new $(Pe,ne);ye=Math.sqrt(ie/2)}else{let Y=!1;he>Number.EPSILON?xe>Number.EPSILON&&(Y=!0):he<-Number.EPSILON?xe<-Number.EPSILON&&(Y=!0):Math.sign(Ue)===Math.sign(C)&&(Y=!0),Y?(Pe=-Ue,ne=he,ye=Math.sqrt(S)):(Pe=he,ne=Ue,ye=Math.sqrt(S/2))}return new $(Pe/ye,ne/ye)}let re=[];for(let Q=0,se=k.length,L=se-1,Pe=Q+1;Q<se;Q++,L++,Pe++)L===se&&(L=0),Pe===se&&(Pe=0),re[Q]=q(k[Q],k[L],k[Pe]);let ue=[],_e,De=re.concat();for(let Q=0,se=I.length;Q<se;Q++){let L=I[Q];_e=[];for(let Pe=0,ne=L.length,ye=ne-1,he=Pe+1;Pe<ne;Pe++,ye++,he++)ye===ne&&(ye=0),he===ne&&(he=0),_e[Pe]=q(L[Pe],L[ye],L[he]);ue.push(_e),De=De.concat(_e)}for(let Q=0;Q<m;Q++){let se=Q/m,L=f*Math.cos(se*Math.PI/2),Pe=g*Math.sin(se*Math.PI/2)+b;for(let ne=0,ye=k.length;ne<ye;ne++){let he=V(k[ne],re[ne],Pe);ce(he.x,he.y,-L)}for(let ne=0,ye=I.length;ne<ye;ne++){let he=I[ne];_e=ue[ne];for(let Ue=0,xe=he.length;Ue<xe;Ue++){let C=V(he[Ue],_e[Ue],Pe);ce(C.x,C.y,-L)}}}let Ze=g+b;for(let Q=0;Q<B;Q++){let se=d?V(_[Q],De[Q],Ze):_[Q];x?(T.copy(A.normals[0]).multiplyScalar(se.x),w.copy(A.binormals[0]).multiplyScalar(se.y),R.copy(v[0]).add(T).add(w),ce(R.x,R.y,R.z)):ce(se.x,se.y,0)}for(let Q=1;Q<=h;Q++)for(let se=0;se<B;se++){let L=d?V(_[se],De[se],Ze):_[se];x?(T.copy(A.normals[Q]).multiplyScalar(L.x),w.copy(A.binormals[Q]).multiplyScalar(L.y),R.copy(v[Q]).add(T).add(w),ce(R.x,R.y,R.z)):ce(L.x,L.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let se=Q/m,L=f*Math.cos(se*Math.PI/2),Pe=g*Math.sin(se*Math.PI/2)+b;for(let ne=0,ye=k.length;ne<ye;ne++){let he=V(k[ne],re[ne],Pe);ce(he.x,he.y,u+L)}for(let ne=0,ye=I.length;ne<ye;ne++){let he=I[ne];_e=ue[ne];for(let Ue=0,xe=he.length;Ue<xe;Ue++){let C=V(he[Ue],_e[Ue],Pe);x?ce(C.x,C.y+v[h-1].y,v[h-1].x+L):ce(C.x,C.y,u+L)}}}K(),ae();function K(){let Q=s.length/3;if(d){let se=0,L=B*se;for(let Pe=0;Pe<te;Pe++){let ne=U[Pe];ke(ne[2]+L,ne[1]+L,ne[0]+L)}se=h+m*2,L=B*se;for(let Pe=0;Pe<te;Pe++){let ne=U[Pe];ke(ne[0]+L,ne[1]+L,ne[2]+L)}}else{for(let se=0;se<te;se++){let L=U[se];ke(L[2],L[1],L[0])}for(let se=0;se<te;se++){let L=U[se];ke(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}n.addGroup(Q,s.length/3-Q,0)}function ae(){let Q=s.length/3,se=0;we(k,se),se+=k.length;for(let L=0,Pe=I.length;L<Pe;L++){let ne=I[L];we(ne,se),se+=ne.length}n.addGroup(Q,s.length/3-Q,1)}function we(Q,se){let L=Q.length;for(;--L>=0;){let Pe=L,ne=L-1;ne<0&&(ne=Q.length-1);for(let ye=0,he=h+m*2;ye<he;ye++){let Ue=B*ye,xe=B*(ye+1),C=se+Pe+Ue,S=se+ne+Ue,z=se+ne+xe,Y=se+Pe+xe;ze(C,S,z,Y)}}}function ce(Q,se,L){c.push(Q),c.push(se),c.push(L)}function ke(Q,se,L){Oe(Q),Oe(se),Oe(L);let Pe=s.length/3,ne=y.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);st(ne[0]),st(ne[1]),st(ne[2])}function ze(Q,se,L,Pe){Oe(Q),Oe(se),Oe(Pe),Oe(se),Oe(L),Oe(Pe);let ne=s.length/3,ye=y.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);st(ye[0]),st(ye[1]),st(ye[3]),st(ye[1]),st(ye[2]),st(ye[3])}function Oe(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function st(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zu[s.type]().fromJSON(s)),new i(n,e.options)}},DM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new $(r,a),new $(o,c),new $(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new $(a,1-c),new $(l,1-u),new $(d,1-g),new $(b,1-p)]:[new $(o,1-c),new $(h,1-u),new $(f,1-g),new $(m,1-p)]}};Kc=class i extends Vu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qr=class i extends lt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new P,g=new $;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,x=y+n+1,A=y+n+2,w=y+1;o.push(v,x,w),o.push(x,A,w)}}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ni=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(w+x,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],x=h[p][y],A=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(v,x,w),(p!==n-1||c<Math.PI)&&f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(b,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},eo=class i extends lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let b=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let b=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(b,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ft=class extends _n{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zm,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends ft{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xu=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:op,endingEnd:op}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cp:r=e,o=2*t-n;break;case lp:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cp:a=e,c=2*n-t;break;case lp:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*b+.5*g,x=f*m-f*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[l+A]+v*a[c+A]+x*a[u+A];return r}},qu=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ju=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case $l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&NM(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Vr;ps=class extends Vn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Hr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;Yc=class extends Vn{};Yc.prototype.ValueTypeName="color";Ui=class extends Vn{};Ui.prototype.ValueTypeName="number";Ku=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fi=class extends Vn{InterpolantFactoryMethodLinear(e){return new Ku(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;ms=class extends Vn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Hr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;Oi=class extends Vn{};Oi.prototype.ValueTypeName="vector";Zc=class{constructor(e="",t=-1,n=[],s=Db){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=On(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(OM(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=UM(c);c=Sm(c,1,h),l=Sm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ui(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,b){if(f.length!==0){let m=[],p=[];e0(f,m,p,g),m.length!==0&&b.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)f[d[g].morphTargets[b]]=-1;for(let b in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),p.push(v.morphTarget===b?1:0)}s.push(new Ui(".morphTargetInfluence["+b+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(Oi,f+".position",d,"pos",s),n(Fi,f+".quaternion",d,"rot",s),n(Oi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};as={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},BM=new Yu,li=class{constructor(e){this.manager=e!==void 0?e:BM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";Ai={},Zu=class extends Error{constructor(e,t){super(e),this.response=t}},$r=class extends li{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=as.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:s});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ai[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,b=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:x})=>{if(v)p.close();else{b+=x.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let w=0,T=h.length;w<T;w++){let R=h[w];R.onProgress&&R.onProgress(A)}p.enqueue(x),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Zu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{as.add(e,l);let h=Ai[e];delete Ai[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ai[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ai[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Ju=class extends li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=as.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ga("img");function c(){h(),as.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}},Jc=class extends li{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Gs,o=new $r(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:An,a.wrapT=l.wrapT!==void 0?l.wrapT:An,a.magFilter=l.magFilter!==void 0?l.magFilter:Lt,a.minFilter=l.minFilter!==void 0?l.minFilter:Lt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=ti),l.mipmapCount===1&&(a.minFilter=Lt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}},hi=class extends li{constructor(e){super(e)}load(e,t,n,s){let r=new qt,a=new Ju(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ea=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qc=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dh=new Ne,wm=new P,Em=new P,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wm.setFromMatrixPosition(e.matrixWorld),t.position.copy(wm),Em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Em),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qu=class extends to{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$c=class extends ea{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tm=new Ne,Ca=new P,kh=new P,$u=class extends to{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ca.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ca),kh.copy(n.position),kh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(kh),n.updateMatrixWorld(),s.makeTranslation(-Ca.x,-Ca.y,-Ca.z),Tm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tm)}},el=class extends ea{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ed=class extends to{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ui=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},tl=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=as.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return as.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),as.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});as.add(e,c),r.manager.itemStart(e)}},pd="\\[\\]\\.:\\/",zM=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",HM="[^"+pd.replace("\\.","")+"]",VM=/((?:WC+[\/:])*)/.source.replace("WC",md),GM=/(WCOD+)?/.source.replace("WCOD",HM),WM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),XM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),qM=new RegExp("^"+VM+GM+WM+XM+"$"),jM=["material","materials","bones","map"],td=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zM,"")}static parseTrackName(e){let t=qM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=td;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Sw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function t0(i,e,t){ia.base=i,ia.n=t,In.set(e.subarray(0,t*4))}function zi(i,e=KM){let t=(i-ia.base)/mn.STEP,n=ia.n;if(!n)return e.H=9,e.W=13,e.C=.45,e.F=0,e;t=Math.min(n-1.001,Math.max(0,t));let s=t|0,r=s*4,a=t-s;return e.H=In[r]+(In[r+4]-In[r])*a,e.W=In[r+1]+(In[r+5]-In[r+1])*a,e.C=In[r+2]+(In[r+6]-In[r+2])*a,e.F=In[r+3]+(In[r+7]-In[r+3])*a,e}function YM(i,e){let t=i*i*(1.6-.6*i),n=i*i*i*(.4+.6*i);return t+(n-t)*e}function Bt(i,e=mn){let t=Math.min(1,Math.max(0,1-i/e.W));return e.H*YM(t,e.C)}function js(i,e=mn){let t=.02*e.W,n=Math.max(0,i-t),s=Math.min(e.W,Math.max(i+t,.04*e.W));return(Bt(n,e)-Bt(s,e))/(s-n)}function Ln(i,e=mn){if(i<=0)return e.W-i;if(i>=Ct)return 0;let t=0,n=200;for(;n-t>1;){let r=t+n>>1;fi[r][0]<i?t=r:n=r}let s=fi[t][1]+(fi[n][1]-fi[t][1])*(i-fi[t][0])/(fi[n][0]-fi[t][0]);return e.W*(1-s)}function JM(i,e){let t=(i-.5)*Math.PI*2+n0,n=(.5-e)*Math.PI;return new P(Math.cos(n)*Math.sin(t),Math.sin(n),-Math.cos(n)*Math.cos(t))}function xd(){let i={uSky:{value:null},uSun:{value:so},uRot:{value:n0},HOR:{value:new P(.55,.64,.74)},uZen:{value:new P(.2,.4,.8)},uGrade:{value:new $(0,1)},uLight:{value:new P(1,1,1)}},e=new Nt({uniforms:i,side:nn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww;}",fragmentShader:"varying vec3 vD;"+i0+`
void main(){ vec3 d=normalize(vD); vec2 uv=skyUV(d);
  vec3 l=grade(delin(textureLod(uSky,uv,0.0).rgb),d);
  float s=max(dot(d,uSun),0.0); l+=vec3(1.0,0.9,0.75)*(pow(s,1500.0)*10.0+pow(s,80.0)*0.3)*min(uLight.g*uLight.g,1.2);
  l+=HOR*uGrade.x*0.5*pow(s,6.0);
  l=mix(l,HOR,smoothstep(0.05,0.0,d.y));
  gl_FragColor=vec4(l,1.);`+s0+"}"}),t=new Ge(new Ni(100,48,24),e);return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,U:i}}function r0(i,e){let t=Object.assign({},i.U,{uT:{value:0},uD:{value:0},uN:{value:e.wnorm},uF:{value:e.foam},uQ:{value:1},uBreak:{value:-14},uS:{value:new Ve},uSF:{value:new $(0,-1)},uP:{value:Array.from({length:36},()=>new Ve(9,13,.45,0))},uPo:{value:60},uLip:{value:new Ve(16,0,0,30)},uTint:{value:new P(1,1,1)},uChase:{value:0},uDeep:{value:new P(.004,.05,.09)},uMid:{value:new P(0,.105,.14)},uGlow:{value:new P(.1,.55,.46)},uWx:{value:new $(1,0)}}),n=`uniform float uT,uD,uBreak; uniform vec2 uWx; attribute vec2 aG; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vLip; varying vec4 vP;
`,s=n+gd+`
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
`+i0+gd+`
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
  gl_FragColor=vec4(col,1.);`+s0+"}",a=new Nt({uniforms:t,vertexShader:s,fragmentShader:r}),o=(v,x)=>{let A=new lt;return A.setAttribute("aG",new qe(v,2)),A.setAttribute("position",new dt(new Float32Array(v.length/2*3),3)),A.setIndex(x),A},c=(v,x)=>{let A=[];for(let w=0;w<x;w++)for(let T=0;T<v;T++){let R=w*(v+1)+T;A.push(R,R+1,R+v+1,R+1,R+v+2,R+v+1)}return A};function l(v,x){let A=[];for(let w=0;w<=x;w++){let T=(w/x-.35)/.65,R=T<0?-(Math.pow(-T/.538,2.5)*1200-T*60):Math.pow(T,3)*2500+T*70;for(let M=0;M<=v;M++){let _=M/v,I;_<.2?I=-Math.pow(1-_/.2,3.5)*1800:_<.7?I=(_-.2)/.5*24:I=24+Math.pow((_-.7)/.3,3.5)*2500,A.push(I,R)}}return o(A,c(v,x))}let h=new Ge(l(140,190),a);h.frustumCulled=!1;let u=n+gd+`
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
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,d=new Nt({uniforms:t,vertexShader:u,fragmentShader:r,side:yt}),f=[],g=24,b=90;for(let v=0;v<=b;v++)for(let x=0;x<=g;x++)f.push(x/g,v/b);let m=new Ge(o(f,c(g,b)),d);m.frustumCulled=!1;let p=new ct;p.add(h,m);let y=140;return{group:p,U:t,sync(v){let x=ia.base+Math.floor((v-ia.base)/10)*10-60;t.uPo.value=v-x;for(let A=0;A<36;A++){let w=zi(x+A*10);t.uP.value[A].set(w.H,w.W,w.C,w.F)}},setQuality(v){t.uQ.value=v>0?1:0;let x=v>1?140:v>0?100:70;x!==y&&(y=x,h.geometry.dispose(),h.geometry=l(x,Math.round(x*1.35)))}}}var mn,In,ia,KM,fi,Ct,bd,ZM,n0,so,i0,s0,gd,sa=Yt(()=>{di();mn={H:9,W:13,C:.45,STEP:10,N:40},In=new Float32Array(4*4096),ia={base:0,n:0};KM={H:9,W:13,C:.45,F:0};fi=[];{let i=0,e=t=>9*(t*t*(.55+.45*t));fi.push([0,0]);for(let t=1;t<=200;t++)i+=Math.hypot(13/200,e(t/200)-e((t-1)/200)),fi.push([i,t/200])}Ct=fi[200][0];bd=.5947,ZM=.2324,n0=.75;so=JM(bd,ZM).normalize(),i0=`
uniform sampler2D uSky; uniform vec3 uSun; uniform float uRot; uniform vec3 HOR; uniform vec3 uZen; uniform vec2 uGrade; uniform vec3 uLight;
vec3 delin(vec3 c){ vec3 l=pow(c,vec3(2.2)); float g=dot(l,vec3(.3,.59,.11)); l=mix(vec3(g),l,0.8); return l/(1.05-l*0.7); }
vec2 skyUV(vec3 d){ float u=(atan(d.x,-d.z)-uRot)/6.2831853+0.5; float v=0.5-asin(clamp(d.y,0.0,1.0))/3.14159265; return vec2(u,clamp(v/0.515625,0.002,0.96)); }
vec3 grade(vec3 l,vec3 d){ float g=dot(l,vec3(.3,.59,.11)); l=max(mix(vec3(g),l,uGrade.y),0.0);
  vec3 ramp=mix(HOR,uZen,pow(clamp(d.y*2.2,0.0,1.0),0.9)); float cl=clamp((g-0.25)/0.9,0.0,1.2); return mix(l,ramp*(0.75+cl*1.3)+HOR*cl*0.25,uGrade.x); }
vec3 skyCol(vec3 d,float lod){ return grade(delin(textureLod(uSky,skyUV(d),lod).rgb),d); }
`,s0=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;gd=`
uniform vec4 uP[36]; uniform float uPo; uniform vec4 uLip; // x: throw length, y: whitewater shift, z: unused
vec4 P; // H W C F for the current a
void pickP(float a){ float f=clamp((a+uPo)/10.0,0.0,34.99); int i=int(f); P=mix(uP[i],uP[i+1],f-float(i)); }
float prof(float x){ float u=clamp(1.0-x/P.y,0.0,1.0); return P.x*mix(u*u*(1.6-0.6*u),u*u*u*(0.4+0.6*u),P.z); }
float amp(float a){ return mix(1.0,0.0,smoothstep(70.0,290.0,a))*mix(0.6,1.0,smoothstep(-70.0,-25.0,a)); }
#define WH (P.x)
#define WW (P.y)
`});function a0(i,e){let t=ro[i].w,n=Object.keys(t).filter(e),s=n.reduce((r,a)=>r+t[a],0)*Math.random();for(let r of n)if(s-=t[r],s<=0)return r;return n[0]}function $M(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.beginPath(),t.moveTo(64,10),t.lineTo(120,108),t.lineTo(8,108),t.closePath(),t.lineJoin="round",t.lineWidth=12,t.strokeStyle="#1a0806",t.stroke(),t.fillStyle=i,t.fill(),t.fillStyle="#1a0806",t.font="900 72px sans-serif",t.textAlign="center",t.fillText("!",64,100);let n=new ci(e);return n.colorSpace=vt,n}function eS(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,20,64,64,62);return t.addColorStop(0,"rgba(255,255,255,0.12)"),t.addColorStop(.8,"rgba(255,255,255,0.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.strokeStyle="#fff",e.lineWidth=9,e.setLineDash([16,9]),e.beginPath(),e.arc(64,64,54,0,7),e.stroke(),new ci(i)}function c0(i){let e=Mn(7029798,{roughness:.9}),t=Mn(14267264),n=Mn(5595162,{roughness:.7}),s=Mn(9206306),r=Mn(4151834),a=Mn(15921902),o=Mn(2785236),c=Mn(14172207),l=Mn(10119740,{roughness:.9}),h=Mn(14262394),u=Mn(1844272),d=Mn(3811868),f=[16765471,16732013,5232895].map(A=>Mn(A,{emissive:A,emissiveIntensity:.15})),g=[16777215,16747050,9067775].map(A=>Mn(A,{roughness:.3})),b=new ft({color:16728264,emissive:16719784,emissiveIntensity:.8,transparent:!0,opacity:.95,roughness:.2,side:yt}),m=new ft({color:16761584,emissive:12602032,emissiveIntensity:.6,transparent:!0,opacity:.75}),p=eS(),y={},v={};for(let A in gn){let w=gn[A];y[A]=new pn({map:p,color:w.col,transparent:!0,depthWrite:!1,side:yt}),v[A]=new us({map:$M(w.col),depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1})}function x(A,w){let T=new ct,R=f[w%3],M=g[(w>>1)%3];if(A==="rock"||A==="buoy"){let _=i(A,w);T.add(_.children[0]),A==="buoy"&&T.children[0].scale.setScalar(1.15)}if(A==="log"&&(xt(T,"cyl",e,0,.3,0,.9,3.2,.9,0,0,Math.PI/2),xt(T,"cyl",t,0,.3,0,.75,3.24,.75,0,0,Math.PI/2),xt(T,"cyl",e,.4,.6,0,.25,.8,.25,0,0,-.6),xt(T,"cyl",e,-.8,.3,.4,.22,.7,.22,1.2),T.rotation.y=.35),A==="weed")for(let _=0;_<16;_++){let I=_*2.4,D=.3+_*7%10/10;xt(T,_%3?"sph":"box",[n,s,r][_%3],Math.cos(I)*D*1.3,.08,Math.sin(I)*D*2.2,.35,.14,1.3,0,I,0)}if(A==="debris"&&(xt(T,"box",l,-.5,.12,-.6,.4,.16,1.8,0,.5,.1),xt(T,"box",l,.5,.18,.3,.35,.16,1.5,0,-.8,-.1),xt(T,"box",o,.6,.25,-1,.7,.55,.6,.2,.4,.2),xt(T,"cyl",a,-.7,.2,.8,.4,.8,.4,Math.PI/2,0,.6),xt(T,"box",c,-.1,.2,1.3,.8,.35,.5,0,.3,0),xt(T,"sph",c,0,.18,0,.5,.4,.5)),A==="jelly")for(let[_,I,D,U]of[[0,.75,0,1.25],[.9,.5,.7,.8],[-.8,.45,-.6,.75]]){let k=new ct;k.position.set(_,I,D),k.scale.setScalar(U),T.add(k),xt(k,"dome",b,0,0,0,1.1,1.1,1.1),xt(k,"sph",m,0,.05,0,.6,.35,.6);for(let V=0;V<6;V++){let B=V*1.05;xt(k,"cyl",m,Math.cos(B)*.3,-.35,Math.sin(B)*.3,.07,.7,.07,Math.sin(B)*.2,0,Math.cos(B)*.2)}}if(A==="surfer"){xt(T,"sph",M,0,.08,0,.75,.14,2.6),xt(T,"cyl",u,0,.4,.1,.5,.45,.36),xt(T,"cyl",R,0,.85,.1,.56,.6,.36),xt(T,"sph",h,0,1.38,.1,.34,.38,.34),xt(T,"sph",d,0,1.48,.13,.37,.26,.37);for(let _ of[-1,1])xt(T,"cyl",u,_*.3,.25,0,.2,.6,.2,0,0,_*.7),xt(T,"cyl",R,_*.4,.85,0,.16,.6,.16,.4,0,_*.5);T.rotation.y=.6}if(A==="board"){xt(T,"box",R,0,.14,-.35,.75,.12,1.3),xt(T,"sph",u,0,.36,0,.6,.36,1.1),xt(T,"sph",h,0,.62,-.6,.32,.34,.32),xt(T,"sph",d,0,.7,-.56,.35,.24,.35);for(let _ of[-1,1])xt(T,"cyl",u,_*.16,.3,.8,.2,.8,.2,Math.PI/2),xt(T,"box",f[(w+1)%3],_*.18,.3,1.35,.3,.06,.5),xt(T,"cyl",u,_*.36,.3,-.5,.15,.6,.15,Math.PI/2);T.scale.setScalar(1.3)}return T}return(A,w)=>{let T=new ct,R=new ct,M=x(A,w);R.add(M),T.add(R);let _=new hs(2,2,10,1),I=new Ge(_,y[A]);_.userData.base=_.attributes.position.array.slice(),I.frustumCulled=!1,I.renderOrder=3,T.add(I);let D=new Hs(v[A]);return D.renderOrder=20,T.add(D),T.userData.b=M,T.userData.tilt=R,T.userData.ring=I,T.userData.mk=D,T}}function vd(i,e,t,n){let s=gn[i.type],r=i.o.userData,a=i.d-e,o=zi(i.d,l0),c=o0(a),l=Ln(i.s,o),h=Bt(l,o)*c,u=js(l,o)*c;i.o.position.set(l,h+(i.type==="rock"?-.2:0),-a);let d=Math.atan(Math.min(u,2));r.tilt.rotation.z=-d*s.tilt;let f=(.9+Math.max(0,Math.min(.7,(o.H-8)/18)))*(i.type==="rock"?.85:1.15);if(r.tilt.scale.setScalar(f),r.ring.visible=a<90&&a>-4&&!i.hit,r.tilt.visible=!i.hit,r.ring.visible){let b=r.ring.geometry.attributes.position,m=r.ring.geometry.userData.base,p=1.3+.1*Math.sin(t*8),y=i.o.position;for(let v=0;v<b.count;v++){let x=Ln(i.s+m[v*3]*s.r*p,o),A=Math.min(3,js(x,o)*c),w=Math.hypot(1,A);b.setXYZ(v,x+A/w*.15-y.x,Bt(x,o)*c+.15/w-y.y,m[v*3+1]*Math.max(1.8,s.len*1.8)*p/1.3)}b.needsUpdate=!0}if(r.mk.visible=a>6&&a<120&&!i.hit,r.mk.visible){let b=(n?.85:.55)*(1+a/28)*f*(n?1+.15*Math.sin(t*14):1);r.mk.scale.set(b,b,1),r.mk.position.set(.6*f,(i.type==="buoy"?3:2.4)*f+b*.4,0)}let g=t+i.d;i.type==="jelly"?r.b.children.forEach((b,m)=>{b.position.y=.7+.15*Math.sin(g*3+m)-m*.12}):i.type==="surfer"||i.type==="board"||i.type==="log"||i.type==="debris"?(r.tilt.position.y=.06*Math.sin(g*2.5),i.type!=="log"&&(r.b.rotation.x=.06*Math.sin(g*2))):i.type==="buoy"&&(r.b.children[0].rotation.z=Math.sin(g*3)*.12)}var gn,ro,cl,o0,Mn,QM,xt,l0,ll,hl=Yt(()=>{di();sa();gn={weed:{n:"\uD574\uCD08",hit:"\uD574\uCD08\uC5D0 \uAC78\uB838\uC5B4\uC694!",cost:8,r:1.3,len:2.2,lo:.25,hi:.6,slow:4,tilt:1,col:"#ffd23f"},debris:{n:"\uBD80\uC720\uBB3C",hit:"\uBD80\uC720\uBB3C\uC5D0 \uAC78\uB838\uC5B4\uC694!",cost:8,r:1.15,len:1.6,lo:.25,hi:.65,slow:4,tilt:1,col:"#ffd23f"},jelly:{n:"\uD574\uD30C\uB9AC",hit:"\uD574\uD30C\uB9AC\uC5D0 \uC3D8\uC600\uC5B4\uC694!",cost:12,r:1,len:1.2,lo:.25,hi:.68,slow:5,sting:1,tilt:.6,col:"#ff5fd2"},buoy:{n:"\uBD80\uD45C",hit:"\uBD80\uD45C \uCDA9\uB3CC!",cost:15,r:.85,len:1,lo:.25,hi:.7,slow:5,hard:1,tilt:.2,col:"#ff8a2a"},log:{n:"\uC720\uBAA9",hit:"\uD1B5\uB098\uBB34 \uCDA9\uB3CC!",cost:15,r:1.35,len:1,lo:.25,hi:.65,slow:5,hard:1,tilt:1,drift:.5,col:"#ff8a2a"},surfer:{n:"\uC11C\uD37C",hit:"\uB2E4\uB978 \uC11C\uD37C\uC640 \uCDA9\uB3CC!",cost:20,r:1,len:1.3,lo:.22,hi:.55,slow:6,hard:1,tilt:.4,drift:.8,col:"#ff5a3c"},board:{n:"\uBCF4\uB514\uBCF4\uB354",hit:"\uBCF4\uB514\uBCF4\uB354\uC640 \uCDA9\uB3CC!",cost:20,r:.95,len:1.2,lo:.25,hi:.6,slow:6,hard:1,tilt:.9,drift:1,col:"#ff5a3c"},rock:{n:"\uBC14\uC704",hit:"\uBC14\uC704\uC5D0 \uBD80\uB52A\uD614\uC5B4\uC694!",cost:30,r:1.25,len:1.4,lo:.12,hi:.32,slow:8,hard:2,tilt:0,col:"#ff2b2b"}},ro={waikiki:{gap:320,w:{weed:4,buoy:3,surfer:1.5}},bondi:{gap:210,w:{buoy:3,weed:2,surfer:2,board:2,jelly:1.5}},uluwatu:{gap:170,w:{surfer:2.5,jelly:2.5,log:2,debris:1.5,rock:1.2}},pipeline:{gap:120,w:{rock:1.6,surfer:2,board:2,log:2,jelly:1.5}},teahupoo:{gap:105,w:{rock:1.8,log:2.5,board:2,debris:2,jelly:1.5}},nazare:{gap:90,w:{rock:2,log:2.5,debris:2.5,buoy:2,jelly:1.5}},songjeong:{gap:280,w:{weed:3,buoy:3,surfer:1.5,debris:1}},shonan:{gap:220,w:{buoy:3,surfer:2,board:2,debris:1.5,weed:1.5}},malibu:{gap:215,w:{surfer:3,board:2,buoy:2,weed:1.5}},jeffreys:{gap:160,w:{surfer:2.5,rock:1.2,log:1.5,jelly:2,debris:1.5}},hossegor:{gap:115,w:{rock:1.2,surfer:2,board:2.5,log:2,debris:1.5,jelly:1}},cloudbreak:{gap:100,w:{rock:2,log:2,debris:2,jelly:1.5,surfer:1.5}},mavericks:{gap:85,w:{rock:2.5,log:2.5,debris:2.5,buoy:1.5,jelly:1}}};cl=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},o0=i=>1-cl(70,290,i),Mn=(i,e={})=>new ft({color:i,roughness:.55,...e}),QM={box:new Bs(1,1,1),sph:new Ni(.5,14,10),cyl:new ds(.5,.5,1,12),cone:new Jr(.5,1,8),dome:new Ni(.5,16,8,0,Math.PI*2,0,Math.PI/2)},xt=(i,e,t,n,s,r,a,o,c,l=0,h=0,u=0)=>{let d=new Ge(QM[e],t);return d.position.set(n,s,r),d.scale.set(a,o,c),d.rotation.set(l,h,u),i.add(d),d};l0={};ll=class{constructor(e,t){this.cf=e,this.hw=t;let n=this.N=48,s=this.C=7;this.pos=new Float32Array(n*s*3),this.uv=new Float32Array(n*s*3);let r=[];for(let o=0;o<n-1;o++)for(let c=0;c<s-1;c++){let l=o*s+c;r.push(l,l+1,l+s,l+1,l+s+1,l+s)}let a=new lt;a.setAttribute("position",new dt(this.pos,3).setUsage(Bi)),a.setAttribute("aU",new dt(this.uv,3).setUsage(Bi)),a.setIndex(r),this.U={uT:{value:0},uOn:{value:0}},this.mesh=new Ge(a,new Nt({transparent:!0,depthWrite:!1,side:yt,uniforms:this.U,vertexShader:"attribute vec3 aU; varying vec3 vU; void main(){vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uT,uOn; varying vec3 vU; void main(){ float e=abs(vU.x); float edge=smoothstep(0.92,0.97,e);float c=fract((vU.y+e*1.8)/6.0 - uT*0.6); float ch=smoothstep(0.0,0.04,c)*(1.0-smoothstep(0.16,0.22,c))*(1.0-smoothstep(0.45,0.7,e));float a=(0.07+0.08*uOn+edge*0.55+ch*(0.32+0.25*uOn))*vU.z; vec3 col=mix(vec3(0.25,1.0,0.45),vec3(0.75,1.0,0.7),max(edge,ch));gl_FragColor=vec4(col,clamp(a,0.,1.));}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.visible=!1}update(e){this.mesh.visible=!1}}});var ul,h0=Yt(()=>{di();ul=class extends Jc{constructor(e){super(e),this.type=Pn}parse(e){let a=function(R,M){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},u=function(R,M,_){M=M||1024;let D=R.pos,U=-1,k=0,V="",B=String.fromCharCode.apply(null,new Uint16Array(R.subarray(D,D+128)));for(;0>(U=B.indexOf(`
`))&&k<M&&D<R.byteLength;)V+=B,k+=B.length,D+=128,B+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(D,D+128)));return-1<U?(_!==!1&&(R.pos+=k+U+1),V+B.slice(0,U)):!1},d=function(R){let M=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,k={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,B;for((R.pos>=R.byteLength||!(V=u(R)))&&a(1,"no header found"),(B=V.match(M))||a(3,"bad initial token"),k.valid|=1,k.programtype=B[1],k.string+=V+`
`;V=u(R),V!==!1;){if(k.string+=V+`
`,V.charAt(0)==="#"){k.comments+=V+`
`;continue}if((B=V.match(_))&&(k.gamma=parseFloat(B[1])),(B=V.match(I))&&(k.exposure=parseFloat(B[1])),(B=V.match(D))&&(k.valid|=2,k.format=B[1]),(B=V.match(U))&&(k.valid|=4,k.height=parseInt(B[1],10),k.width=parseInt(B[2],10)),k.valid&2&&k.valid&4)break}return k.valid&2||a(3,"missing format specifier"),k.valid&4||a(3,"missing image size specifier"),k},f=function(R,M,_){let I=M;if(I<8||I>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);I!==(R[2]<<8|R[3])&&a(3,"wrong scanline width");let D=new Uint8Array(4*M*_);D.length||a(4,"unable to allocate buffer space");let U=0,k=0,V=4*I,B=new Uint8Array(4),te=new Uint8Array(V),q=_;for(;q>0&&k<R.byteLength;){k+4>R.byteLength&&a(1),B[0]=R[k++],B[1]=R[k++],B[2]=R[k++],B[3]=R[k++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=I)&&a(3,"bad rgbe scanline format");let re=0,ue;for(;re<V&&k<R.byteLength;){ue=R[k++];let De=ue>128;if(De&&(ue-=128),(ue===0||re+ue>V)&&a(3,"bad scanline data"),De){let Ze=R[k++];for(let K=0;K<ue;K++)te[re++]=Ze}else te.set(R.subarray(k,k+ue),re),re+=ue,k+=ue}let _e=I;for(let De=0;De<_e;De++){let Ze=0;D[U]=te[De+Ze],Ze+=I,D[U+1]=te[De+Ze],Ze+=I,D[U+2]=te[De+Ze],Ze+=I,D[U+3]=te[De+Ze],U+=4}q--}return D},g=function(R,M,_,I){let D=R[M+3],U=Math.pow(2,D-128)/255;_[I+0]=R[M+0]*U,_[I+1]=R[M+1]*U,_[I+2]=R[M+2]*U,_[I+3]=1},b=function(R,M,_,I){let D=R[M+3],U=Math.pow(2,D-128)/255;_[I+0]=qs.toHalfFloat(Math.min(R[M+0]*U,65504)),_[I+1]=qs.toHalfFloat(Math.min(R[M+1]*U,65504)),_[I+2]=qs.toHalfFloat(Math.min(R[M+2]*U,65504)),_[I+3]=qs.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),y=p.width,v=p.height,x=f(m.subarray(m.pos),y,v),A,w,T;switch(this.type){case fn:T=x.length/4;let R=new Float32Array(T*4);for(let _=0;_<T;_++)g(x,_*4,R,_*4);A=R,w=fn;break;case Pn:T=x.length/4;let M=new Uint16Array(T*4);for(let _=0;_<T;_++)b(x,_*4,M,_*4);A=M,w=Pn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:v,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case fn:case Pn:a.colorSpace=Ot,a.minFilter=Lt,a.magFilter=Lt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}}});function pl(i){let s=[],r=[],a=[];for(let f=0;f<=28;f++){let g=f/28,b=.27*Math.pow(Math.sin(Math.PI*Math.min(1,.12+g*.88)),.55)*(g<.05?.8:1)*(f===28?.02:1)*(1-.1*g),m=.034*Math.sin(Math.PI*(.08+g*.9)),p=.13*Math.pow(Math.max(0,g-.55)/.45,2)+.05*Math.pow(Math.max(0,.3-g)/.3,2);for(let y=0;y<=20;y++){let v=y/20*Math.PI*2,x=Math.cos(v),A=Math.sin(v);s.push(x*b,p+Math.sign(A)*Math.pow(Math.abs(A),.6)*m,2/2-g*2),r.push(.5+x*b/.56,g)}}for(let f=0;f<28;f++)for(let g=0;g<20;g++){let b=f*21+g;a.push(b,b+20+1,b+1,b+1,b+20+1,b+20+2)}let o=new lt;o.setAttribute("position",new qe(s,3)),o.setAttribute("uv",new qe(r,2)),o.setIndex(a),o.computeVertexNormals();let c=document.createElement("canvas");c.width=256,c.height=1024;let l=c.getContext("2d");l.fillStyle="#f4f1ea",l.fillRect(0,0,256,1024),l.fillStyle=i[0],l.fillRect(0,0,256,330),l.fillStyle=i[1],l.beginPath(),l.moveTo(0,330),l.lineTo(256,250),l.lineTo(256,420),l.lineTo(0,500),l.fill(),l.fillStyle=i[2],l.fillRect(0,530,256,18),l.fillRect(0,566,256,8),l.fillStyle="#6b4a2c",l.fillRect(126,0,4,1024),l.fillStyle="#222831",l.fillRect(60,800,136,190);let h=new ci(c);h.colorSpace=vt,h.anisotropy=8;let u=new Ge(o,new ft({map:h,roughness:.25,side:yt}));u.castShadow=!0;let d=new Ge(new Jr(.05,.13,4),new ft({color:2236962}));return d.scale.set(.2,1,1.4),d.rotation.x=Math.PI,d.position.set(0,-.05,.8),u.add(d),u}function yd(i){let e=new Kc(1,5),t=e.attributes.position,n=new P,s=(c,l,h)=>Math.sin(c*2.1+i)*Math.cos(l*1.7+i*2)+Math.sin(h*2.9+c*1.3+i);for(let c=0;c<t.count;c++){n.fromBufferAttribute(t,c);let l=1+.22*s(n.x,n.y,n.z)+.08*s(n.x*3.1,n.y*3.3,n.z*2.7)+.03*s(n.x*9,n.y*8,n.z*7);n.multiplyScalar(l),t.setXYZ(c,n.x,n.y,n.z)}e.deleteAttribute("normal"),e.computeVertexNormals();let r=e.attributes.normal,a=new Map,o=c=>t.getX(c).toFixed(3)+t.getY(c).toFixed(3)+t.getZ(c).toFixed(3);for(let c=0;c<t.count;c++){let l=o(c),h=a.get(l);h||a.set(l,h=[0,0,0]),h[0]+=r.getX(c),h[1]+=r.getY(c),h[2]+=r.getZ(c)}for(let c=0;c<t.count;c++){let l=a.get(o(c));n.set(...l).normalize(),r.setXYZ(c,n.x,n.y,n.z)}return e}function u0(i){let e={rock:[],buoy:[],coin:[],energy:[]},t=new ft({map:i.rock,roughness:.55,bumpMap:i.rock,bumpScale:2});t.map.repeat.set(2,2);let n=[yd(1),yd(4),yd(9)],s=new Qr(.8,1.8,40,1);s.rotateX(-Math.PI/2);let r=new Nt({transparent:!0,depthWrite:!1,uniforms:{uF:{value:i.foam},uT:{value:0}},side:yt,vertexShader:"varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uF;uniform float uT;varying vec3 vP;void main(){float r=(length(vP.xz)-0.8);float f=texture2D(uF,vP.xz*0.5+uT*0.1).r;float a=smoothstep(0.2,0.6,f+(1.-r)*0.6-0.1)*(1.-smoothstep(0.3,1.,r));gl_FragColor=vec4(0.95,0.98,1.,a);}"}),a=new ds(.36,.36,.07,32);a.rotateX(Math.PI/2);let o=new eo(.27,.025,8,28),c=new ft({color:16761402,metalness:.9,roughness:.25,emissive:6963712,emissiveIntensity:.8}),l=document.createElement("canvas");l.width=l.height=64;let h=l.getContext("2d"),u=h.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"rgba(255,220,120,.55)"),u.addColorStop(1,"rgba(255,200,80,0)"),h.fillStyle=u,h.fillRect(0,0,64,64);let d=new us({map:new ci(l),blending:Ba,depthWrite:!1,transparent:!0}),f=[[0,-.5],[.45,-.4],[.55,0],[.5,.25],[.28,.5],[.12,1.5],[.16,1.6],[.1,1.8],[0,1.85]].map(D=>new $(...D)),g=new Xc(f,24),b=new ft({color:14831900,roughness:.4}),m=new ds(.2,.25,.3,20),p=new ft({color:15921906,roughness:.4}),y=new Ni(.12,12,8),v=new ft({color:16768341,emissive:16755200}),x=new Za([[.15,.65],[-.35,-.08],[-.02,-.08],[-.15,-.65],[.35,.12],[.03,.12]].map(D=>new $(...D))),A=new jc(x,{depth:.18,bevelEnabled:!1});A.translate(0,0,-.09);let w=new ft({color:8257386,emissive:2872890,emissiveIntensity:1.3,roughness:.3}),T=new eo(.78,.06,8,36),R=new us({map:d.map,color:4259712,blending:Ba,depthWrite:!1,transparent:!0});function M(D,U){let k=new ct;if(D==="rock"){let V=new Ge(n[U%3],t);V.scale.set(1.1,1.3,1.2),V.rotation.y=U,k.add(V);let B=new Ge(s,r);k.add(B)}if(D==="buoy"){let V=new Ge(g,b),B=new Ge(m,p);B.position.y=.85;let te=new Ge(y,v);te.position.y=1.9;let q=new ct;q.add(V,B,te),k.add(q);let re=new Ge(s,r);re.scale.setScalar(.55),k.add(re)}if(D==="coin"){let V=new ct;V.add(new Ge(a,c));for(let te of[-.04,.04]){let q=new Ge(o,c);q.position.z=te,V.add(q)}k.add(V);let B=new Hs(d);B.scale.setScalar(1.5),k.add(B)}if(D==="energy"){let V=new ct;V.add(new Ge(A,w),new Ge(T,w)),k.add(V);let B=new Hs(R);B.scale.setScalar(3),k.add(B)}return k}let _=0,I=c0(M);for(let D in gn)e[D]=[];return{ringM:r,get(D){let U=e[D].pop()||(gn[D]?I(D,_++):M(D,_++));return U.userData.type=D,U.visible=!0,U.scale.setScalar(1),U},put(D){D.visible=!1,D.removeFromParent(),e[D.userData.type].push(D)}}}function d0(i){let e=new ct,t={},n=new hi,s=null,r=(a,o,c,l,h,u)=>{let f=Math.PI/180,g=o*f*2200,b=g/l*h,m=32,p=[],y=[],v=[];for(let w=0;w<=m;w++){let T=w/m,R=(c+(T-.5)*o)*f,M=Math.sin(R)*2200,_=-Math.cos(R)*2200,I=u?1-T:T;if(p.push(M,-b*.04-6,_,M,b,_),y.push(I,.01,I,1),w<m){let D=w*2;v.push(D,D+1,D+2,D+1,D+3,D+2)}}let x=new lt;x.setAttribute("position",new qe(p,3)),x.setAttribute("uv",new qe(y,2)),x.setIndex(v);let A=new Ge(x,a);return A.frustumCulled=!1,A};return{group:e,set(a){for(let d in t)t[d].visible=!1;if(s=a.id,t[a.id]){t[a.id].visible=!0;return}let o=t[a.id]=new ct;e.add(o);let[c,l,h,u]=tS[a.id];n.load("assets/b_"+a.id+".webp",d=>{d.colorSpace=vt;let f=d.image.width/d.image.height,g=new Nt({transparent:!0,depthWrite:!1,side:yt,uniforms:{map:{value:d},HOR:i.U.HOR,uHaze:{value:u},uTint:{value:new P(...a.light)}},vertexShader:"varying vec2 vU; void main(){vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map; uniform vec3 HOR,uTint; uniform float uHaze; varying vec2 vU; void main(){ vec4 c=texture2D(map,vU); float f=smoothstep(0.0,0.12,vU.y); vec3 col=mix(HOR,c.rgb*mix(vec3(1.),uTint,0.5),f*(1.-uHaze)); gl_FragColor=vec4(col,c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});o.add(r(g,c*.75,l+c*.85,f,h*.8,!0),r(g,c,l,f,h,!1),r(g,c*.7,l-c*.9,f,h*.7,!0))})}}}var dl,fl,tS,_d=Yt(()=>{di();sa();hl();dl=class{constructor(e=2400){this.max=e,this.cap=e,this.i=0,this.pos=new Float32Array(e*3).fill(-999),this.vel=new Float32Array(e*3),this.dat=new Float32Array(e*2),this.life=new Float32Array(e),this.age=new Float32Array(e),this.st=new Float32Array(e*3);let t=new lt;t.setAttribute("position",new dt(this.pos,3).setUsage(Bi)),t.setAttribute("aD",new dt(this.dat,2).setUsage(Bi)),this.mat=new Nt({transparent:!0,depthWrite:!1,uniforms:{uK:{value:500},uLight:{value:new P(1,1,1)}},vertexShader:"attribute vec2 aD; uniform float uK; varying float vA; varying float vS; void main(){vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=min(160.,aD.x*uK/max(-mv.z,0.5)); vA=aD.y*smoothstep(0.8,3.0,-mv.z); vS=fract(float(gl_VertexID)*0.618);}",fragmentShader:`uniform vec3 uLight; varying float vA,vS; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c)*2.; if(r>1.) discard; float n=0.75+0.25*sin(c.x*14.+vS*20.)*sin(c.y*13.+vS*9.);
        float a=pow(1.-r,1.6)*vA*n; gl_FragColor=vec4(vec3(1.0,1.04,1.08)*(0.85+0.3*(0.5-gl_PointCoord.y))*uLight,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),this.points=new Zr(t,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(e,t,n,s,r,a,o,c,l=.8,h=1.5,u=9){let d=this.i;this.i=(this.i+1)%this.cap;let f=this.pos,g=this.vel,b=d*3;f[b]=e,f[b+1]=t,f[b+2]=n,g[b]=s,g[b+1]=r,g[b+2]=a,this.life[d]=c,this.age[d]=0,this.st[b]=o,this.st[b+1]=l,this.st[b+2]=u}burst(e,t,n=6,s=0){t=Math.round(t*this.cap/this.max);for(let r=0;r<t;r++){let a=Math.random()*6.283,o=Math.random()*n,c=(.4+Math.random())*n;this.emit(e.x+(Math.random()-.5),e.y,e.z+(Math.random()-.5),Math.cos(a)*o*.7,c,Math.sin(a)*o*.7+s,.15+Math.random()*.6,.6+Math.random()*.8,.55+Math.random()*.4)}}update(e,t){let n=this.pos,s=this.vel,r=this.dat;for(let o=0;o<this.max;o++){if(this.life[o]<=0)continue;let c=o*3;this.age[o]+=e;let l=this.age[o]/this.life[o];if(l>=1){this.life[o]=0,n[c+1]=-999,r[o*2+1]=0;continue}s[c+1]-=this.st[c+2]*e;let h=Math.exp(-1.2*e);s[c]*=h,s[c+2]*=h,n[c]+=s[c]*e,n[c+1]+=s[c+1]*e,n[c+2]+=s[c+2]*e+t,r[o*2]=this.st[c]*(.6+1.4*l),r[o*2+1]=this.st[c+1]*(1-l)*Math.min(1,l*8)}let a=this.points.geometry;a.attributes.position.needsUpdate=!0,a.attributes.aD.needsUpdate=!0}clear(){this.life.fill(0),this.pos.fill(-999),this.dat.fill(0)}},fl=class{constructor(e,t=60){this.n=t,this.pts=[],this.acc=0;let n=new lt;this.pos=new Float32Array(t*6),this.uv=new Float32Array(t*4),this.al=new Float32Array(t*2),n.setAttribute("position",new dt(this.pos,3).setUsage(Bi)),n.setAttribute("aU",new dt(this.uv,2).setUsage(Bi)),n.setAttribute("aA",new dt(this.al,1).setUsage(Bi));let s=[];for(let r=0;r<t-1;r++){let a=r*2;s.push(a,a+1,a+2,a+1,a+3,a+2)}n.setIndex(s),this.mesh=new Ge(n,new Nt({transparent:!0,depthWrite:!1,side:yt,uniforms:{uF:{value:e}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec2 aU; attribute float aA; varying vec2 vU; varying float vA; void main(){vU=aU;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uF; varying vec2 vU; varying float vA; void main(){ float e=1.-abs(vU.x*2.-1.); vec4 f=texture2D(uF,vU*vec2(0.5,0.25)); float a=smoothstep(0.35,0.95,e*0.6+f.r*0.7+f.g*0.3-0.3)*vA*smoothstep(0.,0.4,e);
      gl_FragColor=vec4(1.05,1.1,1.15,a*0.7);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}clear(){this.pts=[]}update(e,t,n,s,r){if(this.acc+=e,!this.pts.length||this.acc>.03)this.acc=0,this.pts.unshift({d:t,s:n,on:s?1:0,w:r,t:0}),this.pts.length>this.n&&this.pts.pop();else{let o=this.pts[0];o.d=t,o.s=n,o.on=s?1:0}for(let o=0;o<this.n;o++){let c=this.pts[Math.min(o,this.pts.length-1)];o<this.pts.length&&(c.t+=e);let l=c.t/1.6,h=.13+c.t*.4+c.w*.2,u=t-c.d;for(let d=0;d<2;d++){let f=Ln(c.s-c.t*.6+(d?h:-h)),g=(o*2+d)*3;this.pos[g]=f+.03,this.pos[g+1]=Bt(f)+.05,this.pos[g+2]=u,this.uv[(o*2+d)*2]=d,this.uv[(o*2+d)*2+1]=c.d%1e3,this.al[o*2+d]=c.on*Math.max(0,1-l)*(o>=this.pts.length?0:1)}}let a=this.mesh.geometry.attributes;a.position.needsUpdate=a.aU.needsUpdate=a.aA.needsUpdate=!0}};tS={waikiki:[80,-2,1.25,.12],bondi:[85,16,1.2,.15],uluwatu:[80,22,.95,.15],pipeline:[85,16,1.15,.12],teahupoo:[90,14,1.25,.12],nazare:[90,18,1.4,.2],songjeong:[84,6,1.2,.12],shonan:[92,10,1.1,.1],malibu:[88,14,1.15,.12],jeffreys:[86,12,1.1,.14],hossegor:[90,8,1.1,.16],cloudbreak:[90,4,1,.18],mavericks:[80,12,1.3,.35]}});function Md(i,e){if(e===Bm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===io||e===sl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===io)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var f0=Yt(()=>{di()});function nS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function Ks(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function oS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cS(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ed(t.attributes):e=i.indices+":"+Ed(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ed(i.targets[n]);return e}function Ed(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function lS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function uS(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=Zd(ra[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let b=Zd(ra[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function b0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Yd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return tt.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Hi(i,e),uS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?aS(i,e.targets,t):i})}var ml,$e,Td,Ad,Rd,Cd,Pd,Id,Ld,Dd,kd,Nd,Ud,Fd,Od,Bd,zd,Hd,Vd,Gd,x0,ao,p0,Wd,Xd,qd,jd,gl,iS,Kd,Gn,ra,m0,g0,Sd,Yd,xs,sS,wd,hS,Jd,v0=Yt(()=>{di();f0();ml=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Gd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);a=gs.resolveURL(l,this.path)}else a=gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new $r(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===x0){try{a[$e.KHR_BINARY_GLTF]=new Wd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Jd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:a[u]=new Ad;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[u]=new Xd(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[u]=new qd;break;case $e.KHR_MESH_QUANTIZATION:a[u]=new jd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};$e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Td=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ot);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ui(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new el(h),l.distance=u;break;case"spot":l=new $c(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ad=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ot),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $(o,o)}return Promise.all(r)}},Pd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ot)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,vt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(o[0],o[1],o[2],Ot),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(o[0],o[1],o[2],Ot),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,vt)),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},zd=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hd=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vd=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Gd=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Gn.TRIANGLES&&l.mode!==Gn.TRIANGLE_STRIP&&l.mode!==Gn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let b=new Ne,m=new P,p=new rn,y=new P(1,1,1),v=new Nc(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,b.compose(m,p,y));for(let x in c)if(x==="_COLOR_0"){let A=c[x];v.instanceColor=new Ws(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);At.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},x0="glTF",ao=12,p0={JSON:1313821514,BIN:5130562},Wd=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==x0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ao,r=new DataView(e,ao),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===p0.JSON){let l=new Uint8Array(e,ao+a,o);this.content=n.decode(l)}else if(c===p0.BIN){let l=ao+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Yd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Yd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ra[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let b=f.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(f)},o,l,Ot,d)})})}},qd=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jd=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},gl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,b=g-l,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let x=0;x!==o;x++){let A=a[b+x+o],w=a[b+x+c]*h,T=a[g+x+o],R=a[g+x]*h;r[x]=y*A+v*w+m*T+p*R}return r}},iS=new rn,Kd=class extends gl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return iS.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},m0={9728:sn,9729:Lt,9984:id,9985:La,9986:Cr,9987:ti},g0={33071:An,33648:Ha,10497:oi},Sd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sS={CUBICSPLINE:void 0,LINEAR:Vr,STEP:Hr},wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};hS=new Ne,Jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new hi(this.options.manager):this.textureLoader=new tl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $r(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ks(r,o,s),Hi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Sd[s.type],o=ra[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new dt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Sd[s.type],l=ra[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(y);v||(b=new l(o,p*f,s.count*f/h),v=new Kr(b,f/h),t.cache.add(y,v)),m=new zs(v,c,d%f/h,g)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new dt(b,c,g);if(s.sparse!==void 0){let p=Sd.SCALAR,y=ra[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,A=new y(a[1],v,s.sparse.count*p),w=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=A.length;T<R;T++){let M=A[T];if(m.setX(M,w[T*c]),c>=2&&m.setY(M,w[T*c+1]),c>=3&&m.setZ(M,w[T*c+2]),c>=4&&m.setW(M,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=m0[d.magFilter]||Lt,h.minFilter=m0[d.minFilter]||ti,h.wrapS=g0[d.wrapS]||oi,h.wrapT=g0[d.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==Lt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let m=new qt(b);m.needsUpdate=!0,d(m)}),t.load(gs.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Hi(u,a),u.userData.mimeType=a.mimeType||lS(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ka,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ja,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ft}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let u=s[$e.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ot),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yt);let h=r.alphaMode||wd.OPAQUE;if(h===wd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==pn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new $(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==pn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==pn){let u=r.emissiveFactor;o.emissive=new Le().setRGB(u[0],u[1],u[2],Ot)}return r.emissiveTexture!==void 0&&a!==pn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,vt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ks(s,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return b0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=cS(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=b0(new lt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?rS(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let b=h[f],m=a[f],p,y=l[f];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Vs(b,y):new Ge(b,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Gn.TRIANGLE_STRIP?p.geometry=Md(p.geometry,sl):m.mode===Gn.TRIANGLE_FAN&&(p.geometry=Md(p.geometry,io));else if(m.mode===Gn.LINES)p=new Oc(b,y);else if(m.mode===Gn.LINE_STRIP)p=new Yr(b,y);else if(m.mode===Gn.LINE_LOOP)p=new Bc(b,y);else if(m.mode===Gn.POINTS)p=new Zr(b,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&oS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Hi(p,r),m.extensions&&Ks(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ks(s,u[0],r),u[0];let d=new ct;r.extensions&&Ks(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(bs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new qr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new kc(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],b=f.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let y=0,v=d.length;y<v;y++){let x=d[y],A=f[y],w=g[y],T=b[y],R=m[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let M=n._createAnimationTracks(x,A,w,T,R);if(M)for(let _=0;_<M.length;_++)p.push(M[_])}return new Zc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,hS)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new qa:l.length>1?h=new ct:l.length===1?h=l[0]:h=new At,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Hi(h,r),r.extensions&&Ks(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ct;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&Ks(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof _n||d instanceof qt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];xs[r.path]===xs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(xs[r.path]){case xs.weights:l=Ui;break;case xs.rotation:l=Fi;break;case xs.position:case xs.scale:l=Oi;break;default:n.itemSize===1?l=Ui:l=Oi;break}let h=s.interpolation!==void 0?sS[s.interpolation]:Vr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+xs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fi?Kd:gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var y0,_0=Yt(()=>{y0=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),v=0;v<p.length;++v){var x=p.charCodeAt(v);y[v]=x>96?x-97:x>64?x-39:x+4}for(var A=0,v=0;v<p.length;++v)y[A++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,A)}function c(p,y,v,x,A,w){var T=r.exports.sbrk,R=v+3&-4,M=T(R*x),_=T(A.length),I=new Uint8Array(r.exports.memory.buffer);I.set(A,_);var D=p(M,v,x,_,A.length);if(D==0&&w&&w(M,R,x),y.set(I.subarray(M,M+v*x)),T(M-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(v){var x=v.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function g(p){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),v=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(v),A=0;A<p;++A)u[A]=f(x);URL.revokeObjectURL(x)}function b(p,y,v,x,A){for(var w=u[0],T=1;T<u.length;++T)u[T].pending<w.pending&&(w=u[T]);return new Promise(function(R,M){var _=new Uint8Array(v),I=d++;w.pending+=p,w.requests[I]={resolve:R,reject:M},w.object.postMessage({id:I,count:p,size:y,source:_,mode:x,filter:A},[_.buffer])})}function m(p){a.then(function(){var y=p.data;try{var v=new Uint8Array(y.count*y.size);c(r.exports[y.mode],v,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(x){self.postMessage({id:y.id,count:y.count,action:"reject",value:x})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,v,x,A){c(r.exports.meshopt_decodeVertexBuffer,p,y,v,x,r.exports[l[A]])},decodeIndexBuffer:function(p,y,v,x){c(r.exports.meshopt_decodeIndexBuffer,p,y,v,x)},decodeIndexSequence:function(p,y,v,x){c(r.exports.meshopt_decodeIndexSequence,p,y,v,x)},decodeGltfBuffer:function(p,y,v,x,A,w){c(r.exports[h[A]],p,y,v,x,r.exports[l[w]])},decodeGltfBufferAsync:function(p,y,v,x,A){return u.length>0?b(p,y,v,h[x],l[A]):a.then(function(){var w=new Uint8Array(p*y);return c(r.exports[h[x]],w,p,y,v,r.exports[l[A]]),w})}}})()});function M0(i){let e=new Map,t=new Map,n=i.clone();return S0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function S0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)S0(i.children[n],e.children[n],t)}var w0=Yt(()=>{});function E0(i,e,t,n){let s=new ft({map:e,roughness:.5,metalness:0});s.defines=n?{V42:1,HQ:1}:{V42:1};let r=!!i.mh;return r&&(s.defines.MH=1),s.onBeforeCompile=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1; varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN; varying float vFw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position; vArm=vec2(max(uv1.x,0.0),uv1.y); vFw=max(-uv1.x,0.0); vRestN=normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vFw; float gSkin;
`+A0).replace("#include <lights_physical_pars_fragment>",dS).replace("#include <map_fragment>",`#include <map_fragment>
vec3 gcol; float gr,gb; float gd=garment(gcol,gr,gb); float gm=aa(gd); gSkin=1.0-gm;
`+(r?"float faceK=0.0;":n?"vec2 fuv=vec2(vRest.x/uFr.y*0.5+0.5,(uFr.x-vRest.y)/uFr.y*0.5+0.5); vec4 fc=texture2D(uFace,clamp(fuv,0.0,1.0)); float faceK=fc.a*smoothstep(0.2,0.8,vFw)*(1.0-gm); diffuseColor.rgb=mix(diffuseColor.rgb,fc.rgb,faceK);":"float faceK=smoothstep(0.3,1.0,vFw)*(1.0-smoothstep(0.7,1.1,length(vec2(vRest.x/0.07,(vRest.y-uEye+0.02)/0.1))));")+"float weave=vn(vRest*700.0)*0.5+vn(vRest*260.0)*0.5; float folds=vn(vRest*vec3(18.,45.,18.)); gcol*=0.95+0.07*weave+0.08*(folds-0.5);diffuseColor.rgb*=1.0-0.22*(1.0-smoothstep(0.0,0.012,gd))*(1.0-gm); diffuseColor.rgb=mix(diffuseColor.rgb,gcol,gm);").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(0.55+0.06*(weave-0.5),max(gr,0.32)+0.12*(folds-0.5),gm);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectSpecular*=mix(1.0,0.55,gSkin);`+(n?"reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.12,1.06,1.02),gSkin);":"")).replace("#include <opaque_fragment>",(n?`float rimF=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.0); float headK=smoothstep(uEye-0.16,uEye-0.12,vRest.y)*(1.0-smoothstep(0.08,0.1,abs(vRest.x))); outgoingLight+=rimF*vec3(1.0,0.86,0.72)*uLook.z*(0.4+0.6*gSkin)*(1.0-headK)*clamp(normal.y*0.5+0.6,0.,1.);
`:"")+(r?n?xl("0.25*headK*(1.0-gm)"):"#include <opaque_fragment>":xl(n?"max(faceK,0.6*headK*(1.0-gm))":"faceK"))).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},s.customProgramCacheKey=()=>"surf42"+(n?1:0)+(r?"m":""),s}function fS(i,e){let t=new ft({roughness:.6,metalness:0});return t.defines=e?{HQ:1}:{},t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform sampler2D uFace; uniform vec2 uFr; uniform vec3 uLook; uniform float uSoft;`).replace("#include <map_fragment>","diffuseColor.rgb=texture2D(uFace,vec2(vRest.x/uFr.y*0.5+0.5,(uFr.x-vRest.y)/uFr.y*0.5+0.5)).rgb;").replace("#include <opaque_fragment>",xl("1.0"))},t.customProgramCacheKey=()=>"eye42"+(e?1:0),t}function bl(i,e,t,n,s){let r=new ft({map:e,side:yt,roughness:.8,metalness:0});return s===1?(r.transparent=!0,r.depthWrite=!1):n?r.alphaTest=.55:(r.alphaTest=.35,r.alphaToCoverage=!0),r.defines=n?{HQ:1}:{},s===1&&(r.defines.SOFT=1),r.onBeforeCompile=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1; attribute vec4 tangent; uniform vec4 uSway; varying vec3 vT; varying vec3 vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=vec3(uv1,position.x*9.0+position.z*7.0);`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
vT=normalMatrix*(skinMatrix*vec4(tangent.xyz,0.0)).xyz;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
float sw=uv1.x*uv1.x; float ph=uSway.w*2.2+vH.z-uv1.x*3.0; transformed+=sw*(uSway.xyz+vec3(sin(ph)*0.004,0.0,cos(ph*0.8)*0.003)*uAmp);`).replace("uniform vec4 uSway;","uniform vec4 uSway; uniform float uAmp;"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},r.customProgramCacheKey=()=>"hair42"+(n?1:0)+s,r}function pS(i,e,t,n){let s=new ft({map:e,roughness:.5,metalness:0});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1; varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position; vArm=uv1; vRestN=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+A0).replace("#include <map_fragment>",`#include <map_fragment>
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
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},n&&(s.defines={SHELL:1}),s.customProgramCacheKey=()=>"surfbody"+(n?1:0),s}async function R0(i,e){let t=new ml;t.setMeshoptDecoder(y0);let[n,s]=await Promise.all([t.parseAsync(i,""),new hi().loadAsync(e)]);s.flipY=!1,s.colorSpace=vt,s.anisotropy=8;let a=n.scene.children[0].userData;return{scene:n.scene,tex:s,L:a}}function T0(i,e,t){let n=C0.copy(t).addScaledVector(e,-t.dot(e));n.lengthSq()<1e-6&&n.set(1,0,0).addScaledVector(e,-e.x),n.normalize(),yl.crossVectors(n,e),i.makeBasis(e,n,yl)}function P0(i,e,t){if(t<=0)return i;if(t>=1)return e;let n={...i};for(let s in i)Array.isArray(i[s])&&e[s]?n[s]=i[s].map((r,a)=>r+((e[s][a]??0)-r)*t):typeof i[s]=="number"&&e[s]!=null&&(n[s]=i[s]+(e[s]-i[s])*t);return n}function _l(i,e){let t=Math.sin(i*1.7),n=Math.sin(i*.8);return e?{hip:[.03+.006*n,.985+.002*t,0],hr:[0,-.12,.07],sp:[-.03+.01*t,.14,-.1],hd:[.04,.06-.06*Math.sin(i*.5),.08],fL:[.06,0,0,.15],fR:[-.09,0,.08,-.1,0],kL:[.1,0,1],kR:[.1,0,1],hL:[.07,-.56,.08],hR:[.06,-.555,.1],eL:[.4,0,-1],eR:[.4,0,-1],pL:[-1,0,-.25],pR:[-1,0,-.25],curl:.4,hang:!0}:{hip:[.015+.008*n,.985+.002*t,0],hr:[0,0,.035],sp:[-.02+.01*t,0,-.045],hd:[.02,-.08*Math.sin(i*.5),.03],fL:[e?.09:.13,0,.03,.15],fR:[e?-.1:-.13,0,-.02,-.2],kL:[.15,0,1],kR:[-.15,0,1],hL:[e?.1:.07,-.56,.07],hR:[e?.1:.07,-.56,.07],eL:[.4,0,-1],eR:[.4,0,-1],pL:[-1,0,-.25],pR:[-1,0,-.25],curl:.45,hang:!0}}function I0(i,e,t,n=0){let s=Math.sin(i*2.3),r=Math.sin(i*3.1+1);return{hip:[0,.8-.16*t+.006*s,-.07-.05*t+e*.08],hr:[.2+.2*t+e*.25,.55,0],sp:[.22+.15*t+e*.2,.35,-e*.1+.03*s],hd:[-.28-.22*t-e*.3,.55,.1],fL:[.29,0,0,.35],fR:[-.27,0,0,.1],kL:[.75,0,1],kR:[.35,0,1],hL:[.4,-.16+.04*r+e*.1,.22],hR:[.36,-.24+.04*s-e*.12,.12],eL:[.3,-1,-.3],eR:[.4,-1,-.3],pL:[0,-1,0],pR:[0,-1,0],curl:.3}}function L0(i){let e=Math.sin(i*9),t=Math.cos(i*7);return{hip:[0,.9,0],hr:[-.3,.3,.2],sp:[-.3,.2*e,.1],hd:[.3,.3,0],fL:[.35,.2+.1*e,.25,.3,.4],fR:[-.3,.3-.1*e,-.1,-.3,.5],kL:[.5,0,1],kR:[-.5,0,1],hL:[.4,.25*e,.15],hR:[.42,-.25*t,.2],eL:[.3,-1,0],eR:[.3,-1,0],pL:[0,0,1],pR:[0,0,1],curl:.1}}var A0,jt,tf,dS,xl,vl,mS,C0,yl,vs,gS,Qd,$d,ef,an,Wn,nf=Yt(()=>{di();v0();_0();w0();A0=`varying vec3 vRest; varying vec2 vArm; varying vec3 vRestN;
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
    float v=uMode; vec2 q=vec2(x,y);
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
    d=mix(0.05,d,1.0-smoothstep(0.45,0.55,arm));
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
`,jt=(i=0,e=0,t=0)=>new P(i,e,t),tf=()=>new rn,dS=Xe.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","float nl=dot(geometryNormal,directLight.direction); vec3 wr=vec3(0.4,0.22,0.15)*gSkin; vec3 wd=clamp((nl+wr)/(1.0+wr),0.0,1.0)/(1.0+wr*0.5); reflectedLight.directDiffuse += mix(irradiance,wd*wd/(wd+0.12)*1.12*directLight.color,gSkin) * BRDF_Lambert( material.diffuseColor );").replace("reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );","reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material )*mix(1.0,0.75,gSkin);"),xl=i=>"{vec3 dif=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse; vec3 irr=clamp(dif/max(material.diffuseColor,vec3(0.01)),0.0,3.0); float fk="+i+`; irr=mix(vec3(dot(irr,vec3(0.3,0.6,0.1))),irr,0.5); irr=mix(vec3(uLook.x),irr,uLook.y); irr+=vec3(0.06)*clamp(dot(normal,normalize(vec3(0.3,0.5,0.8)))-0.6,0.,1.)*(1.0-uLook.y); outgoingLight=mix(outgoingLight,diffuseColor.rgb*irr,fk);}
#include <opaque_fragment>`;vl=class{constructor(e,t){this.src=e;let n=this.L=e.L;this.group=new ct,this.model=M0(e.scene),this.group.add(this.model),this.U={uA:{value:new Ve(...n.apex,n.crotch)},uB:{value:new Ve(n.hips,n.knee,n.neck,n.sh[0])},uC:{value:new Ve(n.hipx,n.hipy,n.ankle,n.fem?1:0)},uSh:{value:new Ve(n.sh[1],n.sh[2],n.zc,0)},uC1:{value:new Le},uC2:{value:new Le},uC3:{value:new Le},uSil:{value:0},uMode:{value:0},uPat:{value:0},uEye:{value:n.fem?n.eye:0},uSoft:{value:.66}},this.bones={},this.rest={},this.meshes={},this.model.traverse(r=>{if(r.isBone&&(this.bones[r.name]=r,this.rest[r.name]=jt()),r.isSkinnedMesh){let a=r.name.replace(/^m_/,"");this.meshes[a]=r,r.frustumCulled=!1}}),this.model.updateMatrixWorld(!0);let s=this.meshes.body.skeleton;if(s.bones.forEach((r,a)=>{this.rest[r.name].setFromMatrixPosition(new Ne().copy(s.boneInverses[a]).invert())}),n.mh){let r=this.hq=t!=="g",a=this.U,o=n.yoke,c=this.meshes.body,l=this.meshes.eyes,h=this.meshes.hair,u=h.material.map;if(u.anisotropy=8,Object.assign(a,{uYoke:{value:new Ve(o[0],o[1],o[2],o[3]||0)},uSuit:{value:new P(...o.slice(4).concat([0,0,0]).slice(0,3))},uLook:{value:new P(r?1.15:.85,r?.45:.7,.08)},uSway:{value:new Ve},uAmp:{value:r?1:2.2},uHs:{value:new $(n.sheen,r?.8:.5)}}),c.material=E0(n,e.tex,a,r),c.castShadow=!0,c.receiveShadow=!1,l.material=new ft({map:l.material.map,color:14734540,roughness:.5}),h.material=bl(n,u,a,r,0),h.castShadow=!0,r){let d=new Vs(h.geometry,bl(n,u,a,!0,1));d.bind(h.skeleton,h.bindMatrix),d.frustumCulled=!1,d.renderOrder=3,d.name="m_hairsoft",h.parent.add(d),this.hairSoft=d}this.sp=jt(),this.sv=jt(),this.lp=null}else if(n.v42){let r=this.hq=t!=="g",a=this.U,o=n.yoke,c=this.meshes.eyes.material.map,l=this.meshes.hair.material.map;c.anisotropy=l.anisotropy=8,c.wrapS=c.wrapT=An,Object.assign(a,{uYoke:{value:new Ve(o[0],o[1],o[2],o[3]||0)},uSuit:{value:new P(...o.slice(4).concat([0,0,0]).slice(0,3))},uFace:{value:c},uFr:{value:new $(...n.face)},uLook:{value:new P(r?1.15:.85,r?.45:.7,.08)},uSway:{value:new Ve},uAmp:{value:r?1:2.2},uHs:{value:new $(n.sheen,r?.8:.5)}});let h=this.meshes.body,u=this.meshes.eyes,d=this.meshes.hair;if(h.material=E0(n,e.tex,a,r),h.castShadow=!0,h.receiveShadow=!1,u.material=fS(a,r),d.material=bl(n,l,a,r,0),d.castShadow=!0,r){let f=new Vs(d.geometry,bl(n,l,a,!0,1));f.bind(d.skeleton,d.bindMatrix),f.frustumCulled=!1,f.renderOrder=3,f.name="m_hairsoft",d.parent.add(f),this.hairSoft=f}else{let f=d.geometry,g=new lt;for(let b in f.attributes)g.setAttribute(b,f.attributes[b]);g.setIndex(f.index),g.setDrawRange(0,n.hlod),d.geometry=g}this.sp=jt(),this.sv=jt(),this.lp=null}else for(let r in this.meshes){let a=this.meshes[r];if(a.material.userData.orig=!0,r==="body"||r==="shorts")a.material=pS(n,e.tex,this.U,r==="shorts"),r==="shorts"&&(a.material.side=yt),a.castShadow=!0,a.receiveShadow=!1;else{let o=a.material.map;o.anisotropy=4;let c;r==="eyes"?(c=new ft({map:o,roughness:n.fem?.7:.3,color:16777215}),n.fem&&(c.onBeforeCompile=l=>{l.uniforms.uSoft=this.U.uSoft,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSoft;`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*uSoft,0.6);
#include <opaque_fragment>`)})):r==="brow"||r==="lash"?(c=new ft({map:o,transparent:!0,depthWrite:!1,roughness:.8,side:yt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),a.renderOrder=2):(c=new ft({map:o,alphaTest:.35,alphaToCoverage:!0,side:yt,roughness:n.fem?.68:.5,metalness:0}),c.onBeforeCompile=l=>{l.uniforms.uSil=this.U.uSil,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSil;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
`+(n.fem?"":"normal*=faceDirection;")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(n.fem?"totalEmissiveRadiance+=diffuseColor.rgb*0.1;":"")).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(0.02,0.05,0.09),uSil);`)},a.castShadow=!0),a.material=c}}this.wp={},this.wq={};for(let r in this.bones)this.wp[r]=jt(),this.wq[r]=tf();this.len=(r,a)=>this.rest[r].distanceTo(this.rest[a]),this.palm={},this.curlAx={};for(let r of["Left","Right"]){let a=this.rest[r+"Hand"],o=this.rest[r+"HandMiddle1"],c=this.rest[r+"HandIndex1"],l=this.rest[r+"HandPinky1"],h=o.clone().sub(a).normalize(),u=c.clone().sub(l).normalize(),d=r==="Right"?u.clone().cross(h).normalize():h.clone().cross(u).normalize();this.palm[r]={f:h,a:u,n:d},this.curlAx[r]=h.clone().cross(d).normalize()}}setCostume(e){let t=this.U;t.uSh.value.w=e.style,t.uMode.value=e.mode||0,t.uPat.value=e.pat||0,t.uC1.value.set(e.c[0]),t.uC2.value.set(e.c[1]),t.uC3.value.set(e.c[2]),this.meshes.shorts&&(this.meshes.shorts.visible=e.style===2)}sway(e,t,n){if(!this.sp||e<=0)return;e=Math.min(e,.05),this.bones.Head.updateWorldMatrix(!0,!1);let s=this.bones.Head.getWorldDirection(C0),r=Math.atan2(s.x,s.z);if(this.lp===null&&(this.lp=r),this.hq){let o=r-this.lp;o=Math.atan2(Math.sin(o),Math.cos(o)),this.lp=r;let c=bs.clamp(o/e,-6,6);yl.set(0,0,0),this.sv.x-=c*.05*e*6}let a=yl.set(n?n[0]:0,n?n[1]:0,n?n[2]:0);this.sv.addScaledVector(a.sub(this.sp),90*e).multiplyScalar(Math.exp(-7*e)),this.sp.addScaledVector(this.sv,e).clampLength(0,.05),this.U.uSway.value.set(this.sp.x,this.sp.y,this.sp.z,t%1e3)}setHairLod(e){this.sp&&!this.hq&&this.meshes.hair.geometry.setDrawRange(0,e?1/0:this.L.hlod)}setSilhouette(e){this.U.uSil.value=e;for(let t of["eyes","brow","lash"])this.meshes[t]&&(this.meshes[t].visible=e<.5)}place(e){let t=this.bones[e],n=t.parent.name;this.wp[e].copy(this.rest[e]).sub(this.rest[n]).applyQuaternion(this.wq[n]).add(this.wp[n])}set(e,t){let n=this.bones[e];this.wq[e].copy(t),n.quaternion.copy(this.wq[n.parent.name]).invert().multiply(t)}rel(e,t,n,s,r){let a=this.bones[e].parent.name;vs.setFromEuler(Qd.set(n||0,s||0,r||0,"YXZ")),this.place(e),this.set(e,gS.copy(this.wq[a]).multiply(vs))}orient(e,t,n,s,r){let a=mS.copy(this.rest[t]).sub(this.rest[e]).normalize();if(!s){vs.setFromUnitVectors(a,n),this.set(e,vs);return}T0($d,a,s),T0(ef,n,r),$d.transpose(),ef.multiply($d),vs.setFromRotationMatrix(ef),this.set(e,vs)}ik(e,t,n,s,r,a){this.place(e);let o=this.wp[e],c=this.len(e,t),l=this.len(t,n),h=jt().subVectors(s,o),u=h.length();h.normalize(),u=Math.min(Math.max(u,.05),(c+l)*.999);let d=(c*c-l*l+u*u)/(2*u),f=Math.sqrt(Math.max(0,c*c-d*d)),g=r.clone().addScaledVector(h,-r.dot(h)).normalize(),b=o.clone().addScaledVector(h,d).addScaledVector(g,f),m=o.clone().addScaledVector(h,u),p=jt(0,0,a?-1:1);this.orient(e,t,b.clone().sub(o).normalize(),p,g),this.place(t),this.orient(t,n,m.clone().sub(b).normalize(),p,g),this.place(n)}hand(e,t,n,s){let r=this.palm[e];this.orient(e+"Hand",e+"HandMiddle1",t,r.n,n);let a=1;for(let o of["Index","Middle","Ring","Pinky"]){let c=1;for(let l=1;l<=3;l++)this.bones[e+"Hand"+o+l].quaternion.setFromAxisAngle(this.curlAx[e],s*(.7+.15*["Index","Middle","Ring","Pinky"].indexOf(o))*(l===1?.8:1))}this.bones[e+"HandThumb2"].quaternion.setFromAxisAngle(this.curlAx[e],s*.3)}pose(e){let t=this.bones,n=this.L.height/1.75,s=this.L.fem;this.wp.Hips.set(e.hip[0]*n,this.rest.Hips.y*e.hip[1],e.hip[2]*n),t.Hips.position.copy(this.wp.Hips),this.wq.Hips.setFromEuler(Qd.set(e.hr[0],e.hr[1],e.hr[2],"YXZ")),t.Hips.quaternion.copy(this.wq.Hips);let r=e.sp;for(let o of["Spine","Spine1","Spine2"])this.rel(o,0,r[0]/3,r[1]/3,r[2]/3);this.rel("Neck",0,e.hd[0]*.4,e.hd[1]*.4,e.hd[2]*.4),this.rel("Head",0,e.hd[0]*.6,e.hd[1]*.6,e.hd[2]*.6);let a=this.rest.LeftFoot.y;["Left","Right"].forEach((o,c)=>{let l=c?-1:1,h=c?"R":"L",u=e["f"+h],d=jt(u[0]*n,a+u[1]*n,u[2]*n),f=e["k"+h]||[.15*l,0,1];this.ik(o+"UpLeg",o+"Leg",o+"Foot",d,jt(...f)),vs.setFromEuler(Qd.set(u[4]||0,u[3]||0,0,"YXZ")),this.set(o+"Foot",vs),this.rel(o+"Shoulder",0,0,0,0),this.place(o+"Arm");let g=e["h"+h],b=this.wq.Spine2,m=jt(g[0]*l*n,g[1]*n,g[2]*n);e.abs||m.applyQuaternion(b);let p=jt(...e["e"+h]||[.5,-.5,-.6]);p.x*=l,this.ik(o+"Arm",o+"ForeArm",o+"Hand",this.wp[o+"Arm"].clone().add(m),p,!0);let y=jt().subVectors(this.wp[o+"Hand"],this.wp[o+"ForeArm"]).normalize();e.hang&&(y.x-=l*.08,y.normalize());let v=e["p"+h]?jt(...e["p"+h]):jt(-l,0,0);e["p"+h]&&(v.x*=l),this.hand(o,y,v.normalize(),e.curl??.35)})}},mS=jt(),C0=jt(),yl=jt(),vs=tf(),gS=tf(),Qd=new zn,$d=new Ne,ef=new Ne;an={grab:{hip:[0,.52,-.06],hr:[.55,.4,0],sp:[.5,.2,0],hd:[-.7,.6,.1],fL:[.26,0,0,.35],fR:[-.24,0,0,.1],kL:[.8,0,1],kR:[-.5,0,1],hL:[.42,.18+0,.05],hR:[.05,-.52,.12],eL:[.3,-1,-.3],eR:[.6,0,-.5],pL:[0,-1,0],pR:[0,-1,0],curl:.6,abs:!0},spin:{hip:[0,.62,-.07],hr:[.4,.5,0],sp:[.35,.4,0],hd:[-.5,.7,.1],fL:[.28,0,0,.35],fR:[-.26,0,0,.1],kL:[.75,0,1],kR:[.35,0,1],hL:[.15,-.25,.3],hR:[.25,-.2,.2],eL:[.8,-1,0],eR:[.8,-1,0],pL:[0,-1,0],pR:[0,-1,0],curl:.4},flip:{hip:[0,.5,-.05],hr:[.6,.3,0],sp:[.55,.2,0],hd:[-.6,.4,0],fL:[.25,0,0,.35],fR:[-.23,0,0,.1],kL:[.8,0,1],kR:[-.6,0,1],hL:[.1,-.3,.35],hR:[.1,-.3,.35],eL:[1,-.5,0],eR:[1,-.5,0],pL:[0,-1,0],pR:[0,-1,0],curl:.6}},Wn=(i,e)=>Object.assign({},i,e);Object.assign(an,{tuck:Wn(an.flip,{hip:[0,.48,0],hr:[.75,.9,0],sp:[.6,.4,0],hd:[-.1,.5,0],hL:[-.05,-.42,.3],hR:[0,-.45,.3]}),tall:Wn(an.spin,{hip:[0,.78,-.04],hr:[.15,.6,0],sp:[.1,.4,0],hd:[-.2,.6,0],hL:[.5,.12,.1],hR:[.5,.12,.05]}),hop:Wn(an.grab,{abs:!1,hip:[0,.82,-.05],hr:[.4,.5,0],sp:[.3,.3,0],fL:[.28,.22,.05,.35],fR:[-.26,.22,.05,.1],hL:[.48,.05,.2],hR:[.48,.05,.2]}),mute:Wn(an.grab,{hip:[.05,.52,-.05],sp:[.55,.35,.1],hL:[-.08,-.52,.14],hR:[.42,.22,0],eL:[.6,0,-.5],eR:[.3,-1,-.3]}),method:Wn(an.grab,{hip:[0,.55,.08],hr:[-.1,.3,0],sp:[-.3,.3,.15],hd:[.1,.6,0],kL:[.6,0,1],fL:[.3,.02,-.05,.35],fR:[-.2,.05,-.1,.1],hL:[.05,-.45,-.25],hR:[.45,.25,.15],eL:[.8,0,-.8]}),spread:Wn(an.spin,{hip:[0,.9,0],hr:[-.05,.2,0],sp:[-.25,.2,0],hd:[-.2,.4,0],fL:[.2,0,0,.3],fR:[-.2,0,0,.1],hL:[.42,.38,0],hR:[.42,.38,0],curl:.1}),super:{hip:[-.15,.55,0],hr:[1.45,1.5708,0],sp:[0,0,0],hd:[-.9,0,0],fL:[-1,.6,-.13,1.5708,1.4],fR:[-1,.5,.13,1.5708,1.4],kL:[0,-1,0],kR:[0,-1,0],hL:[.05,-.42,.3],hR:[.05,-.42,.3],eL:[1,0,0],eR:[1,0,0],pL:[0,-1,0],pR:[0,-1,0],curl:.7},snap:Wn(an.spin,{hip:[-.08,.62,-.08],hr:[.45,.2,-.15],sp:[.35,-.5,.1],hd:[-.5,-.3,0],hL:[.2,-.1,.42],hR:[.5,.15,-.15]}),float:Wn(an.spin,{hip:[0,.6,-.06],hr:[.4,.45,0],sp:[.3,.35,0],fL:[.31,0,0,.35],fR:[-.29,0,0,.1],hL:[.5,0,.15],hR:[.5,.05,.1]}),carve:Wn(an.spin,{hip:[0,.58,-.16],hr:[.6,.3,0],sp:[.3,.6,.1],hd:[-.7,.8,0],hL:[.45,-.25,.2],hR:[.3,-.45,-.2]}),layback:Wn(an.spin,{hip:[-.1,.55,-.15],hr:[-.25,.4,.45],sp:[-.3,.2,.25],hd:[.3,.6,0],fL:[.36,.03,.05,.35],fR:[-.25,0,0,.1],hL:[.3,.35,.25],hR:[.25,-.45,-.3]}),soul:Wn(an.spin,{hip:[.1,.92,0],hr:[-.12,.5,0],sp:[-.35,.2,0],hd:[-.35,.5,0],fL:[.3,0,0,.4],fR:[-.05,0,0,.3],hL:[.55,.1,.1],hR:[.55,0,-.05],curl:.1}),tube:Wn(an.flip,{hip:[0,.5,-.08],hr:[.6,.5,0],sp:[.45,.4,0],hd:[-.85,.6,0],fL:[.29,0,0,.35],fR:[-.27,0,0,.1],hL:[.25,-.25,.35],hR:[.35,-.3,-.35]})})});function sf(i,e,t=.7){let n=Qe.ctx,s=n.createBufferSource();s.buffer=wl,s.loop=!0;let r=n.createBiquadFilter();r.type=i,r.frequency.value=e,r.Q.value=t;let a=n.createGain();return a.gain.value=0,s.connect(r).connect(a).connect(Vi),s.start(0,Math.random()*2),[r,a]}function z0(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)}function Vt(i,e=.2,t="sine",n=.2,s=0,r,a){let o=Qe.ctx;if(!o)return;let c=o.currentTime+s,l=o.createOscillator(),h=o.createGain();l.type=t,l.frequency.setValueAtTime(i,c),r&&l.frequency.exponentialRampToValueAtTime(r,c+e),z0(h,c,.005,n,e),l.connect(h).connect(a||Vi),l.start(c),l.stop(c+e+.05)}function Xn(i,e,t,n,s="lowpass",r=.01,a=0,o){let c=Qe.ctx;if(!c)return;let l=c.currentTime+a,h=c.createBufferSource(),u=c.createBiquadFilter(),d=c.createGain();h.buffer=wl,u.type=s,u.frequency.setValueAtTime(i,l),u.frequency.exponentialRampToValueAtTime(e,l+t),z0(d,l,r,n,t),h.connect(u).connect(d).connect(o||Vi),h.start(l,Math.random()),h.stop(l+r+t+.05)}function yS(){let i=Qe.ctx;if(!(!i||i.state!=="running"))for(oo<i.currentTime&&(oo=i.currentTime+.05);oo<i.currentTime+.2;){if(Qe.music){let e=oo-i.currentTime,t=Math.floor(co/8)%4,n=co%8,s=xS[t];(n===0||n===5)&&Vt(Sl(s[0]-12),.5,"sine",.35,e,0,ni),(n%2===1||n===0)&&Vt(Sl(s[n*3%4]+12),.35,"triangle",.12,e,0,ni),(n===0||n===3||n===6)&&s.forEach((a,o)=>Vt(Sl(a),.6,"sine",.07,e+o*.015,0,ni));let r=vS[co%32];r!==-1&&Math.floor(co/32)%2===1&&Vt(Sl(69+r+12),.5,"triangle",.1,e,0,ni),n%2===1&&Xn(8e3,7e3,.04,.12,"highpass",.003,e,ni),(n===0||n===4)&&Vt(120,.15,"sine",.3,e,45,ni)}oo+=.27,co++}}var Qe,Vi,wl,k0,N0,U0,F0,O0,B0,ni,oo,co,bS,aa,Ml,rf,D0,We,xS,vS,Sl,af=Yt(()=>{Qe={ctx:null,vol:.8,music:!0},oo=0,co=0;Qe.unlock=()=>{try{if(!Qe.ctx){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=Qe.ctx=new e;Vi=t.createGain(),Vi.gain.value=Qe.vol;let n=t.createDynamicsCompressor();Vi.connect(n).connect(t.destination),wl=t.createBuffer(1,t.sampleRate*3,t.sampleRate);let s=wl.getChannelData(0),r=0;for(let a=0;a<s.length;a++){let o=Math.random()*2-1;r=(r+.06*o)/1.02,s[a]=o*.35+r*1.6}[N0,k0]=sf("lowpass",500),[F0,U0]=sf("bandpass",2200,.6),[B0,O0]=sf("bandpass",600,1.2),ni=t.createGain(),ni.gain.value=Qe.music?.32:0,ni.connect(Vi),bS=setInterval(yS,60)}Qe.ctx.state!=="running"&&Qe.ctx.resume();let i=Qe.ctx.createBufferSource();i.buffer=Qe.ctx.createBuffer(1,1,22050),i.connect(Qe.ctx.destination),i.start(0)}catch{}};Qe.setVol=i=>{Qe.vol=i,Vi&&(Vi.gain.value=i)};Qe.setMusic=i=>{Qe.music=i,ni&&(ni.gain.value=i?.32:0)};Qe.suspend=()=>{Qe.ctx&&Qe.ctx.state==="running"&&Qe.ctx.suspend()};aa=(i,e)=>i.setTargetAtTime(e,Qe.ctx.currentTime,.12);Qe.update=(i,e)=>{if(!Qe.ctx)return;let t=.5+.5*Math.sin(i*.7)+.3*Math.sin(i*1.31),n=e.on?1:.45,s=e.tube||0,r=e.chase||0;aa(k0.gain,(.22+.14*t+.25*e.power+.3*s+.25*r)*n),aa(N0.frequency,(300+250*t+900*e.power+500*r)*(1-.6*s)),aa(U0.gain,e.on&&!e.air?.05+.14*e.spd+.35*e.carve:0),aa(F0.frequency,1400+1800*e.spd+800*e.carve),aa(O0.gain,e.on?e.air?.25:.08*e.spd:0),aa(B0.frequency,400+700*e.spd)};Ml=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},rf=0,D0=0,We={click:()=>Vt(660,.06,"triangle",.12),coin:()=>{let i=performance.now();rf=i-D0<700?Math.min(rf+1,10):0,D0=i;let e=990*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][rf]/12);Vt(e,.15,"triangle",.13),Vt(e*1.5,.25,"sine",.1,.05)},launch:()=>{Xn(400,3e3,.6,.5,"bandpass",.12),Ml(15)},boost:(i=1)=>{Xn(300,2600+2400*i,.45+.3*i,.35+.25*i,"bandpass",.05),Vt(420+200*i,.3,"sawtooth",.05+.05*i,.02,900+600*i),Ml(Math.round(10+20*i))},trick:()=>Xn(800,2400,.25,.35,"bandpass",.06),land:(i=1)=>{Xn(5e3,300,.7,.9*i),Xn(7e3,2500,.3,.4,"highpass"),Vt(110,.35,"sine",.6*i,0,40),Ml([35,20,25])},wipe:()=>{Xn(4e3,120,1.8,1.3),Vt(90,.8,"sine",.8,0,30),Vt(300,.6,"triangle",.12,.2,90),Ml(250)},good:(i=1)=>{let e=523*Math.pow(2,Math.min(i-1,8)/12);[1,1.25,1.5].forEach((t,n)=>Vt(e*t,.3,"triangle",.12,n*.07))},combo:()=>[784,988,1175,1568].forEach((i,e)=>Vt(i,.35,"triangle",.1,.12+e*.06)),section:(i=0)=>{i===2?(Xn(200,1800,2.2,1,"lowpass",.8),Vt(70,1.6,"sine",.7,0,40)):i===1?Xn(500,2500,1.2,.5,"bandpass",.4):Xn(600,1500,.8,.25,"bandpass",.3)},near:()=>Xn(1500,400,.3,.4,"bandpass",.05),unlock:()=>{[523,659,784,1047,1319].forEach((i,e)=>{Vt(i,.9,"triangle",.13,e*.11),Vt(i*2,.6,"sine",.05,e*.11)}),Xn(500,6e3,1,.3,"bandpass",.5)},buy:()=>{Vt(880,.1,"square",.06),Vt(1320,.4,"triangle",.15,.08)}},xS=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]],vS=[0,-1,7,-1,9,-1,7,4,-1,-1,2,-1,4,-1,-1,-1,0,-1,4,-1,5,-1,4,0,-1,-1,-3,-1,-1,-1,-1,-1],Sl=i=>440*Math.pow(2,(i-69)/12)});var _t,of,lo=Yt(()=>{_t=[{id:"waikiki",n:"\uC640\uC774\uD0A4\uD0A4",loc:"\uD558\uC640\uC774 \uC624\uC544\uD6C4",stars:1,lv:"\uC26C\uC6C0",coin:1,need:0,desc:"\uC644\uB9CC\uD55C \uB871\uBCF4\uB4DC \uD30C\uB3C4. \uD574\uCD08\uC640 \uBD80\uD45C\uAC00 \uB4DC\uBB38\uB4DC\uBB38 \uC788\uC5B4\uC694.",h:.75,w:1.05,c:-.2,spd:-.5,peel:-1,mult:1,air:1.05,tol:-.15,zl:.8,gap:1.2,fill:["roller","small","mid","ramp","stair"],haz:[["tube"],["close"],["rush","runway"]],fin:["big","huge"],sky:[[.6,.75,.9],[.15,.4,.9],0,1.15],deep:[.004,.08,.1],mid:[.01,.2,.2],glow:[.2,.72,.55],light:[1.05,1.03,1],sun:16774112,land:"waikiki"},{id:"songjeong",n:"\uBD80\uC0B0 \uC1A1\uC815",loc:"\uB300\uD55C\uBBFC\uAD6D \uBD80\uC0B0 \xB7 \uC720\uB098\uC758 \uACE0\uD5A5",stars:2,lv:"\uC26C\uC6C0+",coin:1.2,need:3500,prize:100,diff:1.5,desc:"\uC720\uB098\uAC00 \uC790\uB780 \uBD80\uC0B0 \uC1A1\uC815. \uC544\uCE68 \uD587\uC0B4 \uC544\uB798 \uC794\uC794\uD558\uACE0 \uAE34 \uD30C\uB3C4.",h:.85,w:1.05,c:-.1,spd:0,peel:-.6,mult:1.05,air:1.05,tol:-.08,zl:.9,gap:1.15,fill:["roller","small","mid","ramp","stair"],haz:[["tube"],["close"],["rush"]],fin:["big","huge"],sky:[[.72,.82,.95],[.18,.46,.92],.15,1.1],deep:[.004,.07,.1],mid:[.01,.18,.2],glow:[.22,.7,.58],light:[1.04,1.03,1],sun:16774886,land:"songjeong"},{id:"bondi",n:"\uBCF8\uB2E4\uC774 \uBE44\uCE58",loc:"\uD638\uC8FC \uC2DC\uB4DC\uB2C8",stars:2,lv:"\uBCF4\uD1B5",coin:1.4,need:5e3,prize:150,desc:"\uC544\uCE68 \uD587\uC0B4\uC758 \uBE44\uCE58 \uBE0C\uB808\uC774\uD06C. \uB2E4\uB978 \uC11C\uD37C\uC640 \uD574\uD30C\uB9AC\uB97C \uD53C\uD558\uC138\uC694.",h:1,w:1,c:0,spd:.5,peel:0,mult:1.1,tol:0,fill:["mid","steep","ramp","stair","small","chop"],haz:[["tube","twin"],["close"],["rush","gust"]],fin:["huge"],sky:[[1,.72,.55],[.3,.55,.95],.5,1.05],deep:[.005,.06,.07],mid:[.02,.13,.12],glow:[.32,.6,.42],light:[1.08,.98,.86],sun:16766888,land:"bondi"},{id:"shonan",n:"\uC1FC\uB09C",loc:"\uC77C\uBCF8 \uAC00\uB098\uAC00\uC640 \xB7 \uBBF8\uC624\uC758 \uACE0\uD5A5",stars:2,lv:"\uBCF4\uD1B5",coin:1.5,need:6200,prize:180,diff:2.3,desc:"\uBBF8\uC624\uC758 \uACE0\uD5A5, \uB2EC\uBE5B \uC544\uB798 \uD6C4\uC9C0\uC0B0\uC774 \uBCF4\uC774\uB294 \uBC24\uBC14\uB2E4. \uC794\uBB3C\uACB0\uC774 \uBCF4\uB4DC\uB97C \uD754\uB4E4\uC5B4\uC694.",h:.98,w:1,c:0,spd:.4,peel:-.2,mult:1.1,tol:0,fill:["mid","chop","ramp","stair","small"],haz:[["tube","twin"],["close"],["rush","gust"]],fin:["huge"],sky:[[.07,.1,.22],[.01,.02,.08],.9,.7],deep:[.002,.015,.04],mid:[.004,.04,.08],glow:[.06,.2,.36],light:[.5,.58,.82],sun:10467583,land:"shonan"},{id:"malibu",n:"\uB9D0\uB9AC\uBD80",loc:"\uBBF8\uAD6D \uCE98\uB9AC\uD3EC\uB2C8\uC544",stars:2,lv:"\uBCF4\uD1B5",coin:1.6,need:7200,prize:220,diff:2.6,desc:"\uB178\uC744\uBE5B \uB9D0\uB9AC\uBD80 \uD3EC\uC778\uD2B8. \uAE38\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uBC00\uB824\uC624\uB294 \uBCBD\uC5D0\uC11C \uB871 \uB77C\uC774\uB529.",h:1,w:1.08,c:-.05,spd:.3,peel:-.3,mult:1.12,tol:0,fill:["runway","mid","roller","stair","ramp"],haz:[["tube"],["close","twin"],["rush"]],fin:["big","huge"],sky:[[1.35,.55,.3],[.4,.28,.55],.85,1.2],deep:[.01,.05,.08],mid:[.03,.12,.14],glow:[.55,.5,.35],light:[1.12,.86,.72],sun:16752736,land:"malibu"},{id:"uluwatu",n:"\uC6B8\uB8E8\uC640\uD22C",loc:"\uC778\uB3C4\uB124\uC2DC\uC544 \uBC1C\uB9AC",stars:3,lv:"\uB3C4\uC804",coin:1.8,need:8e3,prize:250,desc:"\uC808\uBCBD \uC544\uB798\uB85C \uAE38\uAC8C \uB2EC\uB9AC\uB294 \uB9AC\uD504 \uBE0C\uB808\uC774\uD06C. \uBC14\uC704\uC640 \uC720\uBAA9 \uC8FC\uC758.",h:1.12,w:1.02,c:.1,spd:1.5,peel:.4,mult:1.2,tol:.03,fill:["runway","mid","steep","big","stair","gust"],haz:[["twin","tube"],["close","gust"],["rush","runway"]],fin:["huge","mega"],sky:[[1.25,.6,.22],[.35,.45,.55],.8,1.1],deep:[.01,.06,.05],mid:[.03,.15,.09],glow:[.5,.66,.26],light:[1.1,.92,.74],sun:16758896,land:"uluwatu"},{id:"jeffreys",n:"\uC81C\uD504\uB9AC\uC2A4 \uBCA0\uC774",loc:"\uB0A8\uC544\uD504\uB9AC\uCE74\uACF5\uD654\uAD6D",stars:3,lv:"\uB3C4\uC804",coin:2,need:9500,prize:320,diff:3.4,desc:"\uB05D\uC5C6\uC774 \uC774\uC5B4\uC9C0\uB294 \uD3EC\uC778\uD2B8 \uBE0C\uB808\uC774\uD06C. \uBE60\uB978 \uBCBD\uACFC \uAE34 \uB7EC\uB108\uC6E8\uC774.",h:1.15,w:1,c:.15,spd:2.2,peel:.5,mult:1.22,tol:.03,fill:["runway","mid","steep","stair","gust"],haz:[["twin","tube"],["close","gust"],["rush","runway"]],fin:["huge","mega"],sky:[[.62,.78,.95],[.1,.36,.88],.2,1.2],deep:[.003,.05,.11],mid:[0,.12,.2],glow:[.12,.55,.75],light:[1.02,1.02,1.04],sun:16775406,land:"jeffreys"},{id:"pipeline",n:"\uD30C\uC774\uD504\uB77C\uC778",loc:"\uD558\uC640\uC774 \uB178\uC2A4\uC1FC\uC5B4",stars:4,lv:"\uC5B4\uB824\uC6C0",coin:2.3,need:11e3,prize:400,desc:"\uBB35\uC9C1\uD55C \uBC30\uB7F4\uC758 \uC131\uC9C0. \uBC14\uC704\uC640 \uC11C\uD37C\uAC00 \uB9CE\uC544\uC694.",h:1.25,w:1.1,c:.3,spd:2,peel:.6,mult:1.3,tol:.06,zl:1.15,fill:["steep","runway","big","chop","gust"],haz:[["bowl","twin"],["tube","bowl"],["slab","rush"]],fin:["mega","huge"],sky:[[.55,.7,.85],[.08,.25,.7],.35,1.3],deep:[.002,.035,.12],mid:[0,.09,.22],glow:[.08,.5,.85],light:[1,1.02,1.08],sun:16777215,land:"pipeline"},{id:"hossegor",n:"\uD638\uC138\uACE0\uB974",loc:"\uD504\uB791\uC2A4 \uB0A8\uC11C\uBD80",stars:4,lv:"\uC5B4\uB824\uC6C0",coin:2.6,need:12500,prize:500,diff:4.4,desc:"\uD574 \uC9C8 \uB158 \uBAA8\uB798\uD1B1 \uC704\uB85C \uBB34\uB108\uC9C0\uB294 \uB450\uAEBC\uC6B4 \uBE44\uCE58 \uBE0C\uB808\uC774\uD06C. \uB3CC\uD48D\uACFC \uD074\uB85C\uC988\uC544\uC6C3.",h:1.3,w:1.08,c:.35,spd:2.2,peel:.7,mult:1.32,tol:.06,zl:1.15,fill:["steep","chop","big","gust","runway"],haz:[["bowl","slab"],["tube","bowl"],["slab","rush"]],fin:["mega","huge"],sky:[[1.1,.62,.42],[.28,.34,.58],.7,1],deep:[.006,.045,.06],mid:[.02,.11,.12],glow:[.36,.52,.42],light:[1.06,.9,.8],sun:16760976,land:"hossegor"},{id:"teahupoo",n:"\uD2F0\uC544\uD6C4\uD478",loc:"\uD0C0\uD788\uD2F0",stars:5,lv:"\uB9E4\uC6B0 \uC5B4\uB824\uC6C0",coin:2.9,need:14e3,prize:600,desc:"\uB178\uC744 \uC18D \uAD34\uBB3C \uC2AC\uB7A9. \uAC70\uB300 \uBC30\uB7F4, \uBC14\uC704\uC640 \uC720\uBAA9.",h:1.42,w:1.18,c:.45,spd:2.8,peel:.8,mult:1.4,tol:.08,zl:1.25,gap:.95,fill:["steep","big","runway","gust","chop"],haz:[["mega","bowl"],["slab"],["surge","rush"]],fin:["huge","mega"],sky:[[1.3,.45,.2],[.45,.2,.45],.85,1.2],deep:[.005,.04,.07],mid:[.01,.12,.14],glow:[.2,.6,.55],light:[1.05,.8,.82],sun:16751232,land:"teahupoo"},{id:"cloudbreak",n:"\uD074\uB77C\uC6B0\uB4DC\uBE0C\uB808\uC774\uD06C",loc:"\uD53C\uC9C0",stars:5,lv:"\uB9E4\uC6B0 \uC5B4\uB824\uC6C0",coin:3.2,need:15500,prize:800,diff:5.4,desc:"\uAD6C\uB984 \uC544\uB798 \uBA3C\uBC14\uB2E4 \uB9AC\uD504\uC758 \uAC70\uB300\uD55C \uC67C\uD30C\uB3C4. \uB450\uAEBC\uC6B4 \uBC30\uB7F4\uACFC \uBE60\uB978 \uBCBD.",h:1.5,w:1.2,c:.4,spd:3,peel:.85,mult:1.42,tol:.08,zl:1.25,gap:.95,fill:["big","steep","runway","gust","stair"],haz:[["mega","bowl"],["slab","twin"],["surge","rush"]],fin:["huge","mega"],sky:[[.95,.82,.62],[.3,.42,.62],.6,1],deep:[.003,.07,.1],mid:[.01,.18,.2],glow:[.2,.72,.7],light:[1,.98,.94],sun:16769720,land:"cloudbreak"},{id:"nazare",n:"\uB098\uC790\uB808",loc:"\uD3EC\uB974\uD22C\uAC08",stars:6,lv:"\uC775\uC2A4\uD2B8\uB9BC",coin:3.6,need:17e3,prize:1e3,desc:"\uD3ED\uD48D \uC18D \uC9C0\uAD6C \uCD5C\uB300\uAE09 \uD30C\uB3C4. \uBC14\uC704\uC640 \uC794\uD574\uAC00 \uBE7D\uBE7D\uD574\uC694.",h:1.75,w:1.3,c:.1,spd:4,peel:1,mult:1.5,air:1.1,tol:.1,zl:1.3,gap:.9,fill:["big","chop","gust","runway","stair"],haz:[["surge"],["slab","close"],["mega","rush"]],fin:["huge"],sky:[[.34,.38,.43],[.07,.08,.11],.9,.3],deep:[.01,.025,.035],mid:[.04,.07,.08],glow:[.22,.32,.32],light:[.72,.78,.85],sun:12110044,land:"nazare",storm:.4},{id:"mavericks",n:"\uB9E4\uBC84\uB9AD\uC2A4",loc:"\uBBF8\uAD6D \uCE98\uB9AC\uD3EC\uB2C8\uC544 \uBD81\uBD80",stars:6,lv:"\uB808\uC804\uB4DC",coin:4.2,need:2e4,prize:1400,diff:6.8,desc:"\uCC28\uAC00\uC6B4 \uC548\uAC1C \uC18D \uC804\uC124\uC758 \uBE45\uC6E8\uC774\uBE0C. \uB098\uC790\uB808\uBCF4\uB2E4 \uAC70\uC13C \uD30C\uB3C4\uC640 \uBE7D\uBE7D\uD55C \uC704\uD5D8.",h:1.9,w:1.32,c:.15,spd:4.4,peel:1.1,mult:1.55,air:1.1,tol:.11,zl:1.3,gap:.88,fill:["big","chop","gust","surge","stair"],haz:[["surge"],["slab","close"],["mega","rush"]],fin:["huge"],sky:[[.5,.54,.58],[.2,.23,.27],.92,.25],deep:[.012,.03,.035],mid:[.035,.065,.07],glow:[.2,.3,.3],light:[.7,.76,.8],sun:13161178,land:"mavericks",storm:.55}],of=i=>_t.find(e=>e.id===i)||_t[0]});function _S(i,e){let t=i.id+e;if(cf[t])return cf[t];let n=H0[e],s=Math.min(25,Math.max(4.5,n.H*i.h)),r=Math.min(22,n.W*i.w),a=n.peel>0?Math.max(.3,n.peel+i.peel*(n.rush?.7:.3)):n.peel;return cf[t]={...n,H:s,W:r,C:Math.min(1,Math.max(0,n.C+(n.tube?i.c*.4:i.c))),peel:a,vb:n.vb+i.spd,vm:n.vm+i.spd*1.5,mult:Math.round(n.mult*i.mult*10)/10,air:n.air*(i.air||1)}}function MS(i,e){let t=[];return()=>(t.length||(t=V0(e)),t.pop())}function G0(i,e=_t[1],t){let n=MS(e,e.fill),s=V0(e.haz.map(El)),r=t||["warm",n(),s[0],n(),s[1],n(),s[2]||n(),El(e.fin)];if(!t)for(let g=0;g<50;g++)r.push(g%2?El(El(e.haz)):n());let a=Math.floor(i/10)*10-100,o=i,c=[],l=[];r.forEach((g,b)=>{let m=_S(e,g),p=(m.len[0]+Math.random()*(m.len[1]-m.len[0]))*(m.gap?1:m.tube?.92:.8)+(Math.max(0,e.spd)+Math.max(0,H0[g].vb))*12,y={k:g,K:m,i:b,d0:b?o:a,d1:o+p,ph:Math.random()*6,sc:m.tube?1:b?.93+Math.random()*.14:1,dc:(Math.random()-.5)*.2};if(c.push(y),m.close){let[v,x]=m.zone||[100,16],A=Math.max(70,v*(e.gap||1));for(let w=o+80;w<o+p-40;w+=A+Math.random()*25)l.push({d0:w,d1:w+x*(e.zl||1)})}o+=p});let h=Math.min(4e3,Math.ceil((o-a)/10)),u=new Float32Array(h*4),d=(g,b)=>{let m=g.K,p=Math.min(1,Math.max(0,(b-g.d0)/(g.d1-g.d0))),y=1;return m.ramp&&(y*=m.ramp[0]+(m.ramp[1]-m.ramp[0])*p),m.osc&&(y*=1+m.osc[0]*Math.sin((b-g.d0)/m.osc[1]*6.283)),[Math.min(28,Math.max(4,m.H*g.sc*y*(1+.05*Math.sin(b/47+g.ph)))),m.tube?m.W:Math.min(23.5,m.W*(.5+.5*g.sc)*(.6+.4*y)*(1+.04*Math.sin(b/61+g.ph))),Math.min(1,Math.max(0,m.C+(m.tube?0:g.dc+.12*Math.sin(b/39+g.ph))))]},f=0;for(let g=0;g<h;g++){let b=a+g*10;for(;f<c.length-1&&b>=c[f].d1;)f++;let m=c[f],p=d(m,b),y=70,v=null,x=0;if(f>0&&b-m.d0<y/2?(v=c[f-1],x=.5-(b-m.d0)/y):f<c.length-1&&m.d1-b<y/2&&(v=c[f+1],x=.5-(m.d1-b)/y),v){let w=d(v,b),T=x*x*(3-2*x);p=p.map((R,M)=>R+(w[M]-R)*T)}let A=0;for(let w of l){let T=Math.max(w.d0-b,b-w.d1,0);A=Math.max(A,Math.min(1,1.2-T/14))}u[g*4]=p[0],u[g*4+1]=p[1],u[g*4+2]=p[2],u[g*4+3]=Math.max(0,A)}return t0(a,u,h),{secs:c,zones:l,at(g){for(let b of c)if(g<b.d1)return b;return c[c.length-1]}}}var H0,El,V0,cf,W0=Yt(()=>{sa();lo();H0={warm:{n:"\uC6CC\uBC0D\uC5C5 \uC6E8\uC774\uBE0C",tip:"\uD38C\uD551\uC73C\uB85C \uC18D\uB3C4\uB97C \uBAA8\uC73C\uC138\uC694",H:8.5,W:13,C:.45,len:[300,300],mult:1,air:1,vb:0,vm:0,peel:-5,obs:.6,tint:[1,1,1]},small:{n:"\uC794\uC794\uD55C \uD30C\uB3C4",tip:"\uC791\uACE0 \uC644\uB9CC\uD574\uC694 \xB7 \uCF54\uC778\uC774 \uB9CE\uC544\uC694",H:5.8,W:11,C:.15,len:[260,320],mult:.9,air:.95,vb:-.5,vm:-1.5,peel:-6,obs:.7,coins:1.5,tint:[1.1,1.25,.95]},mid:{n:"\uD074\uB9B0 \uC6E8\uC774\uBE0C",tip:"\uAE38\uAC8C \uD3BC\uCCD0\uC9C4 \uAE54\uB054\uD55C \uBCBD",H:9,W:13,C:.45,len:[260,340],mult:1,air:1,vb:0,vm:0,peel:-3,obs:1,tint:[1,1,1]},steep:{n:"\uC6E8\uC9C0 \uC6E8\uC774\uBE0C",tip:"\uAC00\uD30C\uB978 \uBCBD \xB7 \uC5D0\uC5B4\uAC00 \uB192\uC544\uC838\uC694",H:9.5,W:11,C:.85,len:[240,300],mult:1.15,air:1.2,vb:.5,vm:1,peel:-1,obs:.8,tint:[.9,1.1,1.1]},big:{n:"\uBE45 \uC6E8\uC774\uBE0C",tip:"\uBE60\uB974\uACE0 \uD070 \uD30C\uB3C4 \xB7 \uC810\uC218 x1.3",H:13.5,W:17.5,C:.5,len:[320,380],mult:1.3,air:1.2,vb:2,vm:4,peel:0,obs:.9,tint:[.8,.85,1.15]},tube:{n:"\uD29C\uBE0C \uAD6C\uAC04",tip:"\uD30C\uB3C4 \uC544\uB798\uCABD \uC808\uBC18\uC5D0\uC11C \uBC84\uD2F0\uC138\uC694!",H:11,W:15,C:.8,len:[230,270],mult:1.2,air:1,vb:1,vm:1,peel:0,obs:0,tube:1,tint:[.85,1.25,.95]},rush:{n:"\uCD94\uACA9 \uAD6C\uAC04",tip:"\uD770 \uBB3C\uC0B4\uC774 \uCAD3\uC544\uC640\uC694! \uD38C\uD551!",H:9,W:12,C:.65,len:[280,330],mult:1.25,air:1,vb:0,vm:1.5,peel:2.2,obs:.5,rush:1,tint:[.95,1.05,1.05]},close:{n:"\uD074\uB85C\uC988\uC544\uC6C3 \uAD6C\uAC04",tip:"\uC55E\uC5D0\uC11C \uBB34\uB108\uC9C0\uB294 \uD30C\uB3C4\uB97C \uB6F0\uC5B4\uB118\uC73C\uC138\uC694",H:8.5,W:13,C:.4,len:[340,400],mult:1.15,air:1,vb:0,vm:.5,peel:-2,obs:.3,close:1,tint:[1.1,1.05,1]},huge:{n:"\uBAAC\uC2A4\uD130 \uC138\uD2B8!!",tip:"\uC624\uB298\uC758 \uCD5C\uB300 \uD30C\uB3C4 \xB7 \uC810\uC218 x1.6",H:19,W:22,C:.55,len:[440,480],mult:1.6,air:1.4,vb:3.5,vm:7,peel:1.5,obs:.7,huge:1,tint:[.7,.8,1.25]},roller:{n:"\uB871\uBCF4\uB4DC \uB864\uB7EC",tip:"\uAE38\uACE0 \uB290\uAE0B\uD55C \uD30C\uB3C4 \xB7 \uCF54\uC778\uC774 \uB9CE\uC544\uC694",H:6.8,W:15,C:.1,len:[240,300],mult:.95,air:1,vb:-.5,vm:-.5,peel:-6,obs:.4,coins:1.6,lip:10,tint:[1.15,1.25,.9]},ramp:{n:"A\uD504\uB808\uC784 \uB7A8\uD504",tip:"\uC810\uC810 \uCEE4\uC9C0\uB294 \uC810\uD504\uB300 \xB7 \uC5D0\uC5B4\uAC00 \uAE38\uC5B4\uC838\uC694",H:9,W:13,C:.6,ramp:[.7,1.4],len:[220,270],mult:1.15,air:1.45,vb:1.5,vm:2,peel:-3,obs:.3,cd:.5,tint:[1.1,1.05,1.1]},stair:{n:"\uB864\uB7EC\uCF54\uC2A4\uD130 \uC138\uD2B8",tip:"\uD070 \uBD09\uC6B0\uB9AC\uC640 \uACE8\uC9DC\uAE30\uAC00 \uBC88\uAC08\uC544 \uC640\uC694",H:10,W:14,C:.5,osc:[.3,110],len:[300,360],mult:1.2,air:1.15,vb:1,vm:2,peel:-1,obs:.6,tint:[.95,1.15,1.05]},runway:{n:"\uB7EC\uB108\uC6E8\uC774 \uAD6C\uAC04",tip:"\uC606\uC73C\uB85C \uBE60\uB974\uAC8C \uB2EC\uB9AC\uB294 \uBCBD \xB7 \uD480\uC2A4\uD53C\uB4DC!",H:10,W:12,C:.7,len:[280,340],mult:1.25,air:1.1,vb:4,vm:5,peel:1.2,obs:.4,lip:26,coins:1.3,tint:[.85,1.1,1.2]},chop:{n:"\uBC14\uB78C \uCC98\uD53C",tip:"\uAC70\uCE5C \uBB3C\uACB0\uC774 \uBCF4\uB4DC\uB97C \uD754\uB4E4\uC5B4\uC694 \xB7 \uADE0\uD615!",H:9.5,W:14,C:.4,osc:[.1,45],len:[240,300],mult:1.3,air:1,vb:.5,vm:1,peel:-1,obs:.7,chop:1,tint:[1.05,.95,.95]},gust:{n:"\uB3CC\uD48D \uD384\uC2A4",tip:"\uBE68\uB77C\uC84C\uB2E4 \uB290\uB824\uC838\uC694 \xB7 \uB9AC\uB4EC \uD0C0\uAE30!",H:10.5,W:14,C:.6,osc:[.15,80],len:[280,330],mult:1.3,air:1.15,vb:1.5,vm:2.5,peel:.6,gust:2.2,obs:.6,tint:[1.1,1,1.15]},bowl:{n:"\uBCF4\uC6B8 \uBC30\uB7F4",tip:"\uC9E7\uACE0 \uBB35\uC9C1\uD55C \uBC30\uB7F4 \xB7 \uC810\uC218 x1.4",H:12.5,W:16,C:.95,len:[200,230],mult:1.4,air:1,vb:1.5,vm:2.5,peel:0,obs:0,tube:1,sway:1.5,tint:[.8,1.3,1.1]},twin:{n:"\uD2B8\uC708 \uBC30\uB7F4",tip:"\uD29C\uBE0C\uAC00 \uB450 \uBC88 \uC5F0\uB2EC\uC544 \uC5F4\uB824\uC694!",H:11,W:15,C:.8,len:[420,440],mult:1.25,air:1.1,vb:1,vm:1.5,peel:0,obs:0,tube:1,gap:1,tint:[.9,1.2,1.2]},mega:{n:"\uBA54\uAC00 \uBC30\uB7F4!!",tip:"\uAC70\uB300\uD55C \uB3D9\uAD74 \uD29C\uBE0C \xB7 \uC810\uC218 x1.6",H:16,W:20,C:.85,len:[280,320],mult:1.6,air:1.2,vb:2.5,vm:4,peel:0,obs:0,tube:1,huge:1,sway:2,tint:[.7,1.1,1.25]},slab:{n:"\uB354\uBE14\uC5C5 \uC2AC\uB7A9",tip:"\uB113\uC740 \uD074\uB85C\uC988\uC544\uC6C3\uC774 \uC5F0\uB2EC\uC544 \uBB34\uB108\uC838\uC694",H:12,W:14,C:.9,len:[330,380],mult:1.4,air:1.2,vb:1.5,vm:3,peel:.5,obs:.3,close:1,zone:[85,24],tint:[.85,.9,1.05]},surge:{n:"\uD3ED\uD48D \uC11C\uC9C0",tip:"\uC810\uC810 \uBD88\uC5B4\uB098\uB294 \uD30C\uB3C4\uC640 \uAC70\uC13C \uCD94\uACA9!",H:13,W:17,C:.6,ramp:[.8,1.35],len:[320,370],mult:1.45,air:1.25,vb:2.5,vm:5,peel:2.6,obs:.6,rush:1,gust:.8,tint:[.8,.9,1.1]}},El=i=>i[Math.floor(Math.random()*i.length)],V0=i=>{i=[...i];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i},cf={}});function X0(i){let e=null;for(let t of hf){let n=t.seq.length;if(i.length<n)continue;let s=i.slice(-n);t.seq.every((r,a)=>r===s[a]||r==="air"&&SS.has(s[a]))&&(!e||t.p>e.p)&&(e=t)}return e}var ho,Tl,on,Ys,lf,Gi,hf,SS,uf=Yt(()=>{ho=Math.PI*2,Tl=i=>i*i*(3-2*i),on=i=>Math.min(1,Math.sin(Math.PI*Math.min(1,Math.max(0,i)))*1.8),Ys={spin:{n:"360 \uC2A4\uD540",tail:"\uC2A4\uD540",fam:"spin",t:.55,p:100,pose:"spin",spin:1,rot:(i,e)=>[0,e.ang,.12*on(i)],how:"\u2190"},spinL:{n:"\uBC31\uC0AC\uC774\uB4DC 360",tail:"\uBC31\uC0AC\uC774\uB4DC",fam:"spin",t:.55,p:110,pose:"spin",spin:-1,rot:(i,e)=>[0,-e.ang,0],how:"\u2192"},flip:{n:"\uBC31\uD50C\uB9BD",fam:"flip",t:.78,p:180,pose:"flip",rot:i=>[Tl(i)*ho,0,0],how:"\u2191"},fflip:{n:"\uD504\uB860\uD2B8\uD50C\uB9BD",fam:"flip",t:.78,p:180,pose:"tuck",rot:i=>[-Tl(i)*ho,0,0],how:"\u2197"},rodeo:{n:"\uB85C\uB370\uC624 \uD50C\uB9BD",fam:"flip",t:.85,p:240,pose:"grab",rot:i=>{let e=Tl(i);return[e*ho,e*ho,.5*on(i)]},how:"\u2196"},oop:{n:"\uC54C\uB9AC\uC6C1",fam:"spec",t:.6,p:130,pose:"tall",rot:i=>[.35*on(i),-Tl(i)*ho,.45*on(i)],how:"\u2199"},superman:{n:"\uC288\uD37C\uB9E8",fam:"spec",t:.72,p:200,pose:"super",super:1,safe:1,rot:i=>[-.25*on(i),.35*on(i),0],how:"\uC81C\uC790\uB9AC \uAFB9"},shove:{n:"\uC1FC\uBE57",fam:"spec",t:.5,p:110,pose:"hop",board:1,rot:()=>[0,0,0],how:"\uD1A1"},grab:{n:"\uC778\uB514 \uADF8\uB7A9",fam:"grab",t:.5,p:80,pose:"grab",safe:1,rot:i=>[.1*on(i),0,.25*on(i)],how:"\u2193"},mute:{n:"\uBBA4\uD2B8 \uADF8\uB7A9",fam:"grab",t:.5,p:85,pose:"mute",safe:1,rot:i=>[-.25*on(i),.3*on(i),.15*on(i)],how:""},method:{n:"\uBA54\uC18C\uB4DC \uADF8\uB7A9",fam:"grab",t:.58,p:110,pose:"method",safe:1,rot:i=>[.15*on(i),-.4*on(i),-.95*on(i)],how:"\u2198"},christ:{n:"\uBC31 \uC544\uCE58 \uC5D0\uC5B4",fam:"grab",t:.58,p:110,pose:"spread",safe:1,rot:i=>[.3*on(i),0,-.2*on(i)],how:""}},lf={spin:["spin","spinL"],flip:["flip","fflip","rodeo"],spec:["superman","oop","shove"],grab:["grab","method","mute","christ"]},Gi={snap:{n:"\uC2A4\uB0C5",fam:"top",t:.7,p:70,pose:"snap"},floater:{n:"\uD50C\uB85C\uD130",fam:"top",t:1.3,p:90,pose:"float"},cutback:{n:"\uCEF7\uBC31",fam:"turn",t:1.1,p:75,pose:"carve"},roundhouse:{n:"\uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 \uCEF7\uBC31",fam:"turn",t:1.3,p:100,pose:"carve"},layback:{n:"\uB808\uC774\uBC31",fam:"top",t:.9,p:90,pose:"layback"},slide:{n:"360 \uC2AC\uB77C\uC774\uB4DC",fam:"turn",t:.85,p:85,pose:"grab"},soul:{n:"\uC18C\uC6B8 \uC544\uCE58",fam:"style",t:1,p:60,pose:"soul"},carve:{n:"\uD30C\uC6CC \uCE74\uBE59",fam:"turn",p:45},reentry:{n:"\uB9AC\uC5D4\uD2B8\uB9AC",fam:"top",p:55},bottom:{n:"\uBC14\uD140 \uD134",fam:"basic",p:25},topturn:{n:"\uD0D1 \uD134",fam:"basic",p:25},tube:{n:"\uD29C\uBE0C \uB77C\uC774\uB4DC",fam:"tube",p:0},deep:{n:"\uB525 \uD29C\uBE0C",fam:"tube",p:0},leap:{n:"\uD074\uB85C\uC988\uC544\uC6C3 \uB3CC\uD30C",fam:"top",p:90},escape:{n:"\uCD94\uACA9 \uD0C8\uCD9C",fam:"style",p:80}},hf=[{n:"\uC11C\uD551 \uAD50\uACFC\uC11C",seq:["turn","top"],p:60},{n:"\uCE74\uBE59 \uD22C \uC5D0\uC5B4",seq:["turn","spin"],p:70},{n:"\uC2A4\uB0C5 \uD22C \uD50C\uB9BD",seq:["top","flip"],p:90},{n:"\uD2B8\uC704\uC2A4\uD130",seq:["spin","flip"],p:90},{n:"\uC2A4\uD0C0\uC77C\uB9AC\uC2DC",seq:["flip","grab"],p:80},{n:"\uC11C\uCEE4\uC2A4 \uC1FC",seq:["spec","flip"],p:100},{n:"\uB354\uBE14 \uB864",seq:["flip","flip"],p:110},{n:"\uD29C\uBE0C \uD0C8\uCD9C \uC1FC",seq:["tube","air"],p:160},{n:"\uCEF7\uBC31 \uD22C \uD29C\uBE0C",seq:["turn","tube"],p:120},{n:"\uADF8\uB79C\uB4DC \uB77C\uC778",seq:["turn","top","air"],p:180},{n:"\uC62C\uC2A4\uD0C0",seq:["spin","flip","grab"],p:220},{n:"\uC62C\uB77C\uC6B4\uB354",seq:["grab","spin","spec"],p:200},{n:"\uD398\uC774\uC2A4 \uB9C8\uC2A4\uD130",seq:["turn","top","style"],p:140}],SS=new Set(["spin","flip","spec","grab"])});var wS,Gt,q0,j0,Dt,gt,qi,Pt,Wi,uo,ES,Xi,K0,fo,ys,oa,po,Y0,TS,AS,Al,Z0=Yt(()=>{di();sa();nf();_d();af();W0();lo();hl();uf();wS=10,Gt={drain:1.6,ramp:80,hard:.08,air:.032,move:.022,combo:.014,tube:2.6,sweet:1.3,pick:15,strike:15,fall:20,sloppy:8,near:1.5,over:4},q0=i=>Ct*(.55+.16*Math.sin(i/110)),j0=Ct*.13,Dt=(i,e,t)=>Math.max(e,Math.min(t,i)),gt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),qi=i=>(i=Dt(i,0,1),i*i*(3-2*i)),Pt=i=>Math.sin(Math.PI*Dt(i,0,1)),Wi=Ct*.9,uo=1.5,ES=Ct*.52,Xi=Math.PI*2,K0=new Ne,fo=new P,ys=new P,oa=new P,po=new rn,Y0=.34,TS={snap:(i,e)=>({s:i.s0+(Math.min(Wi,i.s0+2)-i.s0)*(e<.35?qi(e/.35):1-1.9*qi((e-.35)/.65)),yaw:e<.3?.5:e<.55?.5-2.4*qi((e-.3)/.25):-1.9*(1-qi((e-.55)/.45)),roll:.4*Pt(e),adv:.8}),layback:(i,e)=>({s:i.s0+1.2*Pt(e)-2*e,yaw:-1.5*Pt(e),roll:-.5*Pt(e),pitch:.2*Pt(e),adv:.8}),floater:(i,e)=>({s:i.s0+(Math.max(i.s0,Math.min(Wi,i.s0+4))-i.s0)*Math.min(1,1.6*Pt(e))-1.5*e,yaw:.7*Math.min(1,2*Pt(e)),lift:.35*Pt(e),adv:1}),cutback:(i,e)=>({s:i.s0+i.dir*3.2*Pt(e)*1+(e>.5?-i.dir*1.5*Pt((e-.5)*2):0),yaw:-i.dir*2.2*Pt(e),roll:.45*Pt(e),adv:1-.9*Pt(e)}),roundhouse:(i,e)=>({s:i.s0+3.5*Math.sin(e*Xi),yaw:-2.5*Pt(e*1.25)+(e>.8?.6*Pt((e-.8)*5):0),roll:-.45*Pt(e),adv:1-1*Pt(e)}),slide:(i,e)=>({s:i.s0-1.2*e,yaw:Xi*qi(e),roll:.15*Pt(e),adv:.9}),soul:(i,e)=>({s:i.s0+.5*Pt(e),yaw:.15*Math.sin(e*Xi),roll:0,adv:1})},AS={high:["snap","floater","layback"],mid:["cutback","slide"],low:["roundhouse","soul"]},Al=class{constructor(e,t){this.w=e,this.ui=t,this.root=new ct,this.pivot=new ct,this.rig=new ct,this.root.add(this.pivot),this.pivot.add(this.rig),this.pivot.position.y=.6,this.rig.position.y=-.6,e.scene.add(this.root),this.root.visible=!1,this.lane=new ll(q0,j0),e.scene.add(this.lane.mesh),this.items=[],this.input=0,this.cam=new P,this.look=new P,this.d=0,this.tint=new P(1,1,1),this.P={}}start(e,t,n){this.ch=e;let s=e.st;this.vB0=this.vBase=12+s.spd*.35,this.vM0=this.vMax=21+s.spd*.7,this.turn=2.3+s.turn*.17,this.trickK=1.3-s.trick*.05,this.tol=.8-s.bal*.035,this.surfer&&this.rig.remove(this.surfer.group),this.board&&this.rig.remove(this.board),this.surfer=t,t.setCostume(n),t.setSilhouette(0),t.group.visible=!0,this.board=pl([e.color,n.c[1],"#9aa6b2"]),this.rig.add(this.board,t.group),t.group.position.set(0,.03,0),t.group.rotation.set(0,Math.PI/2,0),t.group.scale.setScalar(1.08),this.spot=this.spot||_t[1];let r=this.spot;this.tol=Dt(this.tol+r.tol,.3,.95),this.strikes=0,this.gustK=0,Object.assign(this,{wob:0,hurtT:0,sting:0,dodges:0,hinted:{},lastObs:"",obsWarn:null,energy:100,enGain:0,enFlash:0,sweet:0,inSweet:!1,enWarn:!1,nextEn:this.d+450+Math.random()*300}),this.course=G0(this.d,r,this.force),this.d0=this.d,this.sec=this.course.secs[0],this.sample(this.d),this.tint.set(...this.sec.K.tint),Object.assign(this,{s:Ct*.45,a:-.2,av:0,v:this.vBase+2,lean:0,crouch:.3,state:"ride",time:0,score:0,combo:1,comboT:0,maxCombo:1,tricks:0,coins:0,steer:0,shake:0,dip:0,air:null,trick:null,poseW:0,poseK:"grab",lastDir:0,trav:0,nextSpawn:this.d+90,nextObs:this.d+200,brk:16,chainN:0,safe:0,airCD:.5,wipeT:0,ended:!1,pemit:0,cemit:0,fov:0,slow:1,reason:"",used:{},seen:new Set,chain:[],fams:[],bestChain:0,maxTrick:"",maxTrickP:0,moves:0,move:null,moveCD:0,cycle:{},hold:null,yawOff:0,tubeK:0,tubeT:0,inTube:!1,tubeBest:0,bigAirs:0,nears:0,overs:0,picks:0,hits:0,tubes:0,cleanT:0,cleanBest:0,sweetT:0,barrel:0,chase:0,caught:0,rushOn:!1,warned:-1,chaseV:0,brkV:16,turnS:Ct*.45,maxS:0,lipX:16,lipShift:12,comboUsed:{}}),this.pivot.rotation.set(0,0,0);for(let a of this.items)this.w.props.put(a.o);this.items=[],this.w.spray.clear(),this.w.wake.clear(),this.root.visible=!0,this.place(1,!0),this.updateCam(1,!0)}get strikeCost(){return Gt.strike+Math.max(0,this.spot.stars-2)*3}strike(){let e=this.strikeCost;return this.strikes++,this.knock(e,"\uD770 \uBB3C\uC0B4\uC5D0 \uB9C8\uC9C0\uB9C9 \uD798\uC744 \uC783\uC5C8\uC5B4\uC694"),"-"+e+"\u26A1"}knock(e,t){return this.hurt(e),this.wob=Math.max(this.wob,Math.min(1.4,.6+e/25)),this.hurtT=.6,this.energy<=0?(this.wipe(t),!0):!1}get drain(){let e=this.time/Gt.ramp;return Gt.drain*(1+Gt.hard*((this.spot.diff??this.spot.stars)-1))*(1+.5*e+.5*e*e)}get sweetC(){return q0(this.d)}refill(e,t=!0){if(e*=1+.04*(this.combo-1),e<=0)return 0;let n=Math.min(100-this.energy,e);return this.energy+=n,this.enGain+=n,t&&e>=1&&(this.enFlash=.5,this.ui.energy&&this.ui.energy(Math.round(e))),n}hurt(e){this.energy=Math.max(0,this.energy-e),this.enFlash=0,this.ui.energy&&this.ui.energy(-e)}updateEnergy(e){if(this.enFlash-=e,this.hurtT-=e,this.wob=Math.max(0,this.wob-e*1.3),this.sting>0){let t=Math.min(e,this.sting);this.sting-=t,this.enLock||(this.energy=Math.max(0,this.energy-2.5*t))}this.enLock||(this.energy=Math.max(0,this.energy-this.drain*e*(this.state==="air"?.6:1))),this.inTube&&this.refill(Gt.tube*e*(this.stall>0?1.4:1)/(1+Math.max(0,this.spot.stars-2)*.15),!1),this.inSweet=this.state==="ride"&&this.tubeK<.3&&Math.abs(this.s-this.sweetC)<j0&&this.v>this.vBase+2,this.inSweet&&(this.sweetT=(this.sweetT||0)+e,this.sweet+=e,this.refill(Gt.sweet*e,!1)),this.energy<25&&!this.enWarn?(this.enWarn=!0,We.section(1),this.ui.hint("\uC5D0\uB108\uC9C0 \uBD80\uC871! \uD2B8\uB9AD\xB7\uD29C\uBE0C\uB85C \uCDA9\uC804\uD558\uC138\uC694",2400)):this.energy>40&&(this.enWarn=!1)}stop(){this.root.visible=!1,this.lane.mesh.visible=!1;for(let e of this.items)this.w.props.put(e.o);this.items=[]}sample(e){let t=zi(e,this.P);mn.H=t.H,mn.W=t.W,mn.C=t.C,this.foam=t.F}get comboMax(){return 6+this.ch.st.bal*.15}get statK(){return this.ch.st.trick*.05+.65}dropCombo(){this.combo=1,this.comboT=0,this.chainN=0,this.chain=[],this.fams=[]}freshness(e){let t=this.used[e]||0;return[1,.65,.45,.3][Math.min(3,Math.ceil(t-.25)<0?0:Math.ceil(t-.25))]}bank(e,t,n="",s=1,r=this.combo){let a=this.combo,o=Math.round(e*r*this.sec.K.mult*Y0);if(this.score+=o,s&&(this.chainN+=s,(this.chainN>=2||this.combo<2)&&(this.chainN=0,this.combo=Math.min(wS,this.combo+1)),this.comboT=this.comboMax,this.maxCombo=Math.max(this.maxCombo,this.combo)),s&&this.ui.cut){let c=[10,8,5].find(l=>a<l&&this.combo>=l);c&&this.ui.cut("combo","COMBO x"+this.combo,c>=8?"\uBA48\uCD9C \uC218 \uC5C6\uC5B4!":"\uD750\uB984 \uD0D4\uB2E4!",1)}return t&&this.ui.pop(t,e?"+"+o.toLocaleString():"",n),o}record(e,t,n,s,r=!0){let a=this.freshness(e),o=!this.seen.has(e),c=s*this.statK*a*(o?1.25:1),l=o?"NEW":a<1?"\uBC18\uBCF5 -"+Math.round((1-a)*100)+"%":"";return c*=1+.05*Math.min(6,this.chain.length),r&&this.commit({id:e,name:t,fam:n,f:a}),{id:e,name:t,fam:n,f:a,v:c,tag:l,isNew:o}}commit(e){this.used[e.id]=Math.min(4,(this.used[e.id]||0)+1),this.seen.add(e.id),e.fam!=="basic"&&(this.chain.push(e.name),this.fams.push(e.fam),this.chain.length>12&&(this.chain.shift(),this.fams.shift()))}named(){let e=X0(this.fams);if(!e)return 0;let t=this.comboUsed[e.n]||0;this.comboUsed[e.n]=t+1,this.fams=[];let n=this.bank(e.p*(t>1?.5:1),"","",0);return this.ui.cut&&t<1&&this.ui.cut("combo","SKILL COMBO",e.n,2),this.ui.pop(e.n+"!","\uCF64\uBCF4 +"+n.toLocaleString(),"combo"),We.combo(),this.refill(e.p*(t>1?.5:1)*Gt.combo),n}award(e,t,n="",s=1,r){let a=Gi[e],o=this.record(e,r||a.n,a.fam,t??a.p),c=o.f<.5?(this.comboT=Math.max(this.comboT,2.5),0):s,l=this.bank(o.v,o.name,n,c);return o.tag&&a.fam!=="basic"&&this.ui.tag(o.tag,o.isNew),l>this.maxTrickP&&a.fam!=="basic"&&(this.maxTrickP=l,this.maxTrick=o.name),a.fam!=="basic"&&(this.moves++,a.fam!=="tube"&&this.refill((t??a.p)*o.f*Gt.move),this.named()),l}get canAir(){return this.state==="ride"&&this.tubeK<.3&&this.s>Ct*.45&&this.v>this.vBase+4&&this.airCD<=0}jump(){if(!(this.state!=="ride"||this.airCD>0)){if(this.tubeK>=.3){this.ui.hint("\uD29C\uBE0C \uC548\uC5D0\uC11C\uB294 \uC810\uD504\uD560 \uC218 \uC5C6\uC5B4\uC694");return}if(!this.canAir){this.ui.hint(this.v<=this.vBase+4?"\uC18D\uB3C4\uAC00 \uBD80\uC871\uD574\uC694! \uC704\uC544\uB798\uB85C \uD38C\uD551\uD558\uC138\uC694":"\uD30C\uB3C4 \uC704\uCABD\uC5D0\uC11C \uC810\uD504\uD560 \uC218 \uC788\uC5B4\uC694");return}this.launch(.9)}}launch(e){let t=this.surfPos(new P),n=Dt((this.v-this.vBase)/(this.vMax-this.vBase),0,1),s=Ct*.5,r=Ln(s),a=Bt(r)+.05,o=Dt((this.s-Ct*.45)/(Wi-Ct*.45),0,1),c=o*o*(3-2*o),l=((1.6+.75*n)*e+(this.ch.st.trick-7)*.04)*this.sec.K.air*(.8+.42*c),h=Math.max(6.5,8*(2.2+1.6*n)*Math.pow(this.sec.K.air,1.5)/(l*l)),u=(a-t.y+.5*h*l*l)/l;this.air={t:0,T:l,g:h,vy:u,x0:t.x,y0:t.y,x1:r,y1:a,landS:s,pts:0,n:0,list:[],h:c},this.move=null,this.state="air",this.trick=null,this.hold=null,this.yawOff=0;let d=(.2+3.6*c)*(.65+.35*n);this.v=Math.min(this.vMax+2,Math.max(this.vBase+.5,this.v-(this.v-this.vBase)*.45)+d),this.dropBoost=c,this.boostT=0,this.boostFx=.35+.65*c,this.w.spray.burst(t,70+Math.round(60*c),5+2*c,-this.v*.4),We.launch(),c>.25&&We.boost&&We.boost(c),this.ui.air(!0),c>=.8&&(this.bigAirs=(this.bigAirs||0)+1),this.ui.boost&&this.ui.boost(c,d)}nextOf(e){let t=lf[e],n=t[0],s=1e9,r=this.cycle[e]||0;return t.forEach((a,o)=>{let c=(this.used[a]||0)+(this.air?this.air.list.filter(l=>l.base===a).length:0)+(o-r+t.length)%t.length*.01;c<s&&(s=c,n=a)}),n}press(e){return this.doTrick(this.nextOf(e),!0)}release(){this.hold=null,this.trick&&(this.trick.held=!1)}doTrick(e,t=!1){if(this.state!=="air")return!1;let n=Ys[e];if(this.trick)return this.air.queue=e,this.hold=t?e:null,!1;let s=lf[n.fam];s&&(this.cycle[n.fam]=(s.indexOf(e)+1)%s.length);let r=n.t*this.trickK;return this.trick={k:e,kind:n.safe?"grab":n.fam,def:n,t:0,dur:r,dur0:r,held:t,deg:n.spin?360:0,ang:0,seg0:0,segT:r,extra:0,name:n.n},this.hold=t?e:null,We.trick(),this.ui.live(n.n),!0}risk(e){let t=Ys[e];if(t.safe||!this.air)return!1;let n=this.trick?this.trick.dur-this.trick.t:0;return t.t*this.trickK*this.tol>this.air.T-this.air.t-n}trickProg(){let e=this.trick;return e.def.spin?(e.t-e.seg0)/e.segT:Math.min(1,e.t/e.dur0)}stepTrick(e){let t=this.trick,n=this.air,s=n.T-n.t;if(t.t+=e,this.poseK=t.def.pose,t.def.spin){if(t.held&&t.deg<900&&t.t-t.seg0>t.segT*.6&&!t.ext){let o=.24*this.trickK,c=t.dur-t.t;s>c+o*.8+.05&&(t.ext=!0,t.deg+=180,t.dur+=o,t.name=t.def.tail==="\uC2A4\uD540"?t.deg+" \uC2A4\uD540":"\uBC31\uC0AC\uC774\uB4DC "+t.deg,We.trick(),this.ui.live(t.name))}t.ext&&t.t>=t.seg0+t.segT&&(t.a0=(t.a0||0)+(t.segA||Xi),t.seg0+=t.segT,t.segT=.24*this.trickK,t.segA=Math.PI,t.ext=!1);let r=Dt((t.t-t.seg0)/t.segT,0,1),a=t.ext||t.a0?r:.5*r+.5*qi(r);t.ang=(t.a0||0)+(t.segA||Xi)*a,t.ang=Math.min(t.ang,t.deg/360*Xi)}else t.def.safe&&t.held&&t.extra<.7&&s>.3&&t.t>t.dur0*.5&&(t.t-=e,t.extra+=e,t.extra>.35&&!t.long&&(t.long=!0,t.name="\uB871 "+t.def.n,this.ui.live(t.name)));t.t>=t.dur&&this.finishTrick()}trickF(){let e=this.trick;return Dt(e.t/(e.def.spin?e.dur:e.dur0),0,1)}finishTrick(){let e=this.trick,t=this.air;t.n++;let n=e.def.spin?(e.deg-360)/180:0,s=e.def.p*(1+.55*n)*(e.long?1.4:1),r=e.def.spin?e.k+e.deg:e.k,a=this.record(r,e.name,e.def.fam,s*(1+.2*(t.n-1)),!1);a.base=e.k,a.en=s*a.f;let o=t.list.filter(l=>l.id===r).length;o&&(a.v*=.65/a.f*Math.min(a.f,1)*(o>1?.7:1),a.tag="\uBC18\uBCF5",a.isNew=!1),a.isNew&&this.seen.add(r),t.list.push(a),this.trick=null,this.ui.live(""),e.def.spin&&e.deg/180%2&&(this.yawOff=(this.yawOff+Math.PI)%Xi),this.ui.pop(e.name,"","tk"),a.tag&&this.ui.tag(a.tag,a.isNew);let c=t.queue;t.queue=null,c&&this.doTrick(c,this.hold===c)}land(){let e=this.air;if(this.ui.live(""),this.trick){let n=this.trickProg();this.trick.kind!=="grab"&&n>.12&&n<this.tol?(e.fail=!0,e.n=0,e.list=[]):n>=this.tol&&(this.trick.kind!=="grab"&&n<.95&&n-this.tol<.1&&(e.sloppy=!0),this.finishTrick())}this.trick=null,e.queue=null,this.air=null,this.hold=null,this.ui.live(""),this.state="ride",this.s=e.landS,this.a=-.45,this.av=0,this.airCD=2.2*(this.sec.K.cd||1),this.safe=1.2,this.crouch=1,this.dip=1,this.shake=.6,this.lastDir=-1,this.trav=0,this.turnS=this.s,this.maxS=this.s,this.pivot.rotation.set(0,this.yawOff,0),this.board.rotation.set(0,0,0),this.board.position.set(0,0,0),this.surfer.group.position.set(0,.03,0),this.v=Math.min(this.vMax+1.5*(e.h||0),this.v+Math.min(3,e.n)+2.2*(e.h||0)),this.boostT=2.6*(e.h||0),(e.h||0)>.3&&(this.boostFx=.3+.7*e.h,We.boost&&We.boost(e.h*.7));let t=this.surfPos(new P);if(this.w.spray.burst(t,130,6.5,-this.v*.5),We.land(),this.ui.air(!1),this.tricks+=e.n,!(e.fail&&(this.dropCombo(),this.v=this.vBase,We.wipe(),this.shake=1,this.ui.pop("\uCC29\uC9C0 \uC2E4\uD328!","-"+Gt.fall+"\u26A1","bad"),this.knock(Gt.fall,"\uCC29\uC9C0 \uC2E4\uD328\uB85C \uD798\uC744 \uB2E4 \uC37C\uC5B4\uC694")))){if(e.sloppy&&(this.hurt(Gt.sloppy),this.v=Math.max(this.vBase,this.v-2)),e.n){We.good(this.combo);let n=0;this.refill(e.list.reduce((a,o,c)=>a+o.en*(1+.15*c),0)*Gt.air*(e.sloppy?.5:1));for(let a of e.list){this.commit(a);let o=this.bank(a.v,"","",a.f<.5?.5:e.n>1?1:2);this.comboT=this.comboMax,n+=o,o>this.maxTrickP&&(this.maxTrickP=o,this.maxTrick=a.name)}if(n+=this.bank(e.T*40,"","",0),this.bestChain=Math.max(this.bestChain,e.n),this.ui.pop(e.sloppy?"\uBD88\uC548\uC815\uD55C \uCC29\uC9C0":e.n>1?e.list.slice(-3).map(a=>a.name).join(" \u2192 "):e.list[0].name+" \uCC29\uC9C0!","+"+n.toLocaleString(),"big"),!e.sloppy&&this.ui.cut){let a=e.list.reduce((o,c)=>o+c.en,0);(e.n>1||a>=180)&&this.ui.cut("trick",e.n>1||a>=300?"INSANE AIR!":"BIG AIR!",e.n>1?e.n+"\uC5F0\uC18D \uD2B8\uB9AD":e.list[0].name,a>=300?3:2)}let s=this.fams.slice(),r=!1;for(let a=s.length;a>s.length-e.n&&a>0&&!r;a--)this.fams=s.slice(0,a),this.named()&&(r=!0);r||(this.fams=s)}else e.fail||this.bank(e.T*40,"\uD074\uB9B0 \uC5D0\uC5B4","",1);e.over&&!e.fail&&(this.overs=(this.overs||0)+e.over,e.n?(this.dodges++,this.refill(Gt.over*e.over/(1+.04*(this.combo-1))),this.bank(120*e.over,"\uC810\uD504 \uD68C\uD53C!"+(e.over>1?" x"+e.over:""),"combo",1)):this.bank(50,"\uC810\uD504 \uD68C\uD53C","",.5))}}wipe(e){if(this.state==="wipe"||this.ended)return;this.state="wipe",this.reason=e,this.wipeT=0,this.trick=null,this.air=null,this.move=null,this.hold=null,this.inTube=!1,this.pivot.rotation.set(0,0,0),this.board.rotation.set(0,0,0);let t=this.root.position;this.w.spray.burst(t,220,8),this.shake=1,We.wipe(),this.energy=0,this.inSweet=!1,this.lane.mesh.visible=!1,this.obsWarn=null,this.ui.live(""),this.ui.air(!1),this.ui.wipe(e)}surfPos(e){let t=Ln(this.s);return e.set(t,Bt(t)+.04,0)}zoneAhead(e){return this.course.zones.find(t=>!t.done&&t.d1>this.d&&t.d0-this.d<e)}get nextMove(){if(this.zoneAhead(this.v*.9))return"floater";if(this.tubeK>.3)return"stall";let e=this.s>Ct*.62?"high":this.s>Ct*.33?"mid":"low",t=AS[e],n=t[0];for(let s of t)(this.used[s]||0)<(this.used[n]||0)-.01&&(n=s);return n}get canMove(){return this.state==="ride"&&!this.move&&this.moveCD<=0&&!this.ended}doMove(e){if(!this.canMove)return!1;if(e=e||this.nextMove,e==="stall")return this.stall=1.2,this.moveCD=1.5,We.near(),this.ui.pop("\uC2A4\uD1A8! \uD29C\uBE0C \uAE4A\uC219\uC774","",""),!0;let t=e==="floater"&&this.zoneAhead(this.v*.9),n=Gi[e];return this.move={k:e,t:0,dur:t?Math.max(n.t,(t.d1+4-this.d)/this.v):n.t,s0:this.s,dir:this.s>Ct*.45?-1:1},this.burstKick=1.4,We.trick(),We.near(),this.ui.live(n.n),!0}update(e){if(this.state!=="wipe"&&!this.ended&&(this.cleanT=(this.cleanT||0)+e,this.cleanBest=Math.max(this.cleanBest||0,this.cleanT)),this.state==="wipe"){this.updateWipe(e);return}if(this.ended)return;let t=e,n=1;this.air&&this.air.t>.25&&this.air.t<this.air.T*.7&&(n=.8),this.slow=gt(this.slow,n,8,e),e*=this.slow,this.time+=e,this.airCD-=e,this.safe-=e,this.moveCD-=e;for(let l in this.used)this.used[l]-=e/14,this.used[l]<=0&&delete this.used[l];this.sample(this.d),this.updateSection(e);let s=this.sec.K;this.gustK=s.gust?s.gust*Math.sin(this.time*1.6):0,this.vBase=gt(this.vBase,this.vB0+s.vb+this.gustK,s.gust?3:1.5,e),this.vMax=gt(this.vMax,this.vM0+s.vm+this.gustK,s.gust?3:1.5,e),s.chop&&this.state==="ride"&&(this.shake=Math.max(this.shake,.22));let r=this.input;this.steer=gt(this.steer,r,14,e);let a=Dt((this.v-this.vBase)/(this.vMax-this.vBase),0,1),o,c=Math.pow(9/mn.H,.35);if(this.state==="ride"&&this.move){let l=this.move;l.t+=e;let h=Dt(l.t/l.dur,0,1),u=TS[l.k](l,h);l.o=u,this.s=Dt(u.s,uo,Wi),o=this.v*u.adv*e,this.a=gt(this.a,0,8,e),this.av=gt(this.av,0,8,e),this.lean=gt(this.lean,l.k==="soul"?0:Math.sin(h*Math.PI)*(l.dir||1),10,e),this.poseK=Gi[l.k].pose,this.score+=o*(.4+a*.8),h>=1&&(this.move=null,this.moveCD=1.6,this.ui.live(""),this.lastDir=0,this.trav=0,this.turnS=this.maxS=this.s,this.v=Math.min(this.vMax,this.v+.8),We.good(this.combo),this.award(l.k,null,""),l.k!=="soul"&&this.w.spray.burst(this.root.position,50,5,-this.v*.4))}else if(this.state==="ride"){let l=this.steer*1;s.chop&&(l+=.28*Math.sin(this.time*2.3)*Math.sin(this.time*.9+1)*(1.5-this.ch.st.bal*.08)),this.s<uo+2.5&&(l=Math.max(l,-1.2*(this.s-uo)/2.5+.1)),this.s<uo&&(l=.2);let h=this.tubeK>=.3,u=h?Ct*.68:Wi,d=this.v>this.vBase+5&&this.airCD<=0&&!h;this.s>u-2&&!(d&&r>.5)&&(l=Math.min(l,(u-this.s)/2.5-.15));let f=l-this.a,g=this.turn*(.85+.3*(1-a)),b=Dt(f*5.5,-g,g);this.av=gt(this.av,b,12,e),this.a+=this.av*e;let m=Math.sin(this.a)*this.v*.62*c*e;this.s=Dt(this.s+m,0,Wi+.2),o=Math.cos(this.a)*this.v*e*(this.stall>0?.85:1);let p=js(Ln(this.s)),y=-Math.sin(this.a);this.boostT=Math.max(0,(this.boostT||0)-e);let v=y*Math.min(p,1.4)*(y>0?6.5*(1+.9*(this.dropBoost||0)*Math.min(1,this.boostT/1.2)):4.4),x=this.a>.25?1:this.a<-.25?-1:0;this.trav+=Math.abs(m),this.maxS=Math.max(this.maxS,this.s),this.peak=Math.max(this.peak||0,Math.abs(this.a)),x&&x!==this.lastDir&&(this.lastDir&&this.trav>3.2&&(this.v=Math.min(this.vMax,this.v+(1+this.ch.st.turn*.1)*Math.min(1.2,this.trav/6)),this.burstKick=1,x<0&&this.maxS>Wi-2.2&&this.trav>4?(this.award("reentry"),this.burstKick=1.8,We.near(),this.w.spray.burst(this.root.position,60,6,-this.v*.4)):this.trav>9&&this.peak>.75?(this.award("carve",Gi.carve.p+this.trav*3),this.burstKick=1.5,We.near()):this.trav>6.5?this.award(x>0?"bottom":"topturn",Gi.bottom.p+this.trav*2,"",.34):Math.random()<.4&&this.time<25&&this.ui.pump()),this.lastDir=x,this.trav=0,this.maxS=this.s,this.peak=0);let A=(this.v-this.vBase)*(.2-this.ch.st.bal*.006+(s.chop?.05:0));this.v=Dt(this.v+(v-A+(this.inTube?.6:0))*e,this.vBase-1.5,this.vMax+2+1.5*(this.boostT>0&&this.dropBoost||0)),this.v>this.vMax&&(this.v=gt(this.v,this.vMax,this.boostT>0?.8:4,e)),this.lean=gt(this.lean,Dt(this.av/2.6,-1,1),7,e),this.crouch=gt(this.crouch,Dt(.2+a*.35+Math.abs(this.lean)*.4+(y>.2?.1:0),0,1),5,e),this.inTube&&(this.poseK="tube"),this.s>=Wi-.05&&this.a>.3&&d&&this.launch(1),this.score+=o*(.4+a*.8)*s.mult}else{let l=this.air;if(l.t+=e,o=this.v*1.1*e,this.trick&&this.stepTrick(e),l.t>=l.T&&this.land(),this.state==="wipe")return}this.d+=o,this.stall=(this.stall||0)-e,this.combo>1?(this.state==="ride"&&!this.move&&!this.inTube&&(this.comboT-=e),this.comboT<=0&&this.dropCombo()):this.chain.length&&this.state==="ride"&&!this.move&&(this.comboT-=e,this.comboT<=0&&this.dropCombo()),this.place(e),this.effects(e,o,a),this.updateWater(e,o),this.state!=="wipe"&&(this.w.wake.update(e,this.d,this.s,this.state==="ride",Math.abs(this.lean)),this.updateItems(e,o),this.state!=="wipe"&&(this.updateEnergy(e),this.energy<=0&&this.state==="ride"&&!this.move&&!this.ended&&(this.tubeT>0&&this.endTube(),this.ended=!0,this.ui.live(""),this.ui.end(!1)),this.updateCam(t)))}effects(e,t,n){let s=this.w.spray,r=this.root.position,a=s.cap/s.max;if(this.state==="ride"){let u=Math.max(Math.abs(this.lean),this.burstKick||0);this.burstKick=gt(this.burstKick||0,0,4,e);let d=this.fwd,f=this.right,g=this.lean>0?1:-1;for(this.pemit+=e*(60+120*n+420*u)*a;this.pemit>=1;){this.pemit--;let b=Math.random,m=(1.5+u*7)*(.5+b()*.8),p=r.x-d.x*.8+f.x*g*.15,y=r.y-d.y*.8,v=r.z-d.z*.8,x=1+u*4.5*b()+b()*1.5;s.emit(p,y,v,f.x*g*m+ys.x*x+(b()-.5),f.y*g*m*.8+x*.9+b(),-d.z*.3+f.z*g*m-this.v*.35*(.5+b()*.5),.08+b()*(.18+u*.4),.35+b()*(.3+u*.6),.35+b()*.5,1,11)}}let o=mn.H,c=mn.W,l=Math.random;for(this.cemit+=e*(70+80*this.chase+60*this.tubeK)*a*(this.noFx?0:1);this.cemit>=1;)if(this.cemit--,this.tubeK>.5)l()<.5?s.emit(c*(.25+l()*.35),o*(.15+l()*.4),this.brk+8+l()*14,(l()-.5)*2,l()*1.5,-this.v-6-l()*8,1.5+l()*2.5,.9+l()*.6,.3,1,0):s.emit(c*.86+(l()-.5),.3,this.brk-l()*(this.lipX-14),(l()-.3)*2,2+l()*4,-this.v*.6,.5+l()*1.2,.6+l()*.5,.45,1,7);else{let u=this.chaseV>.2?-6+l()*(8+this.chaseV*14):-this.brkV-10+l()*16,d=l()*c*(this.chaseV>.2?.25+.2*(1-Math.max(0,u)/20):1);s.emit(d,Bt(d)+.3+l(),-u,(l()-.2)*5,2+l()*5,-this.v*(.6+l()*.4),.8+l()*2.4,.8+l()*.8,.4,1,4)}let h=this.zoneAhead(90);if(h)for(this.zemit=(this.zemit||0)+e*160*a;this.zemit>=1;){this.zemit--;let u=h.d0+l()*(h.d1-h.d0),d=zi(u),f=l()*d.W;s.emit(f,Bt(f,d)+.5+l()*1.5,this.d-u,2+l()*4,1+l()*4,0,1.6+l()*3,.6+l()*.6,.6,1,4)}if(o>11&&this.tubeK<.3)for(this.wemit=(this.wemit||0)+e*(o-10)*6*a;this.wemit>=1;){this.wemit--;let u=-10+l()*90,d=zi(this.d+u);s.emit(l(),d.H,-u,-3-l()*4,1+l()*2,0,1.5+l()*3,1+l(),.28,1,.5)}s.update(e,t)}updateSection(e){let t=this.course.at(this.d);t!==this.sec&&(this.sec.K.rush&&this.rushOn&&this.award("escape",null,"big",2),this.sec=t,this.rushOn=!!t.K.rush,this.stall=0,We.section(t.K.huge?2:t.K.tube||t.K.rush?1:0),this.ui.section(t.K),t.K.huge&&(this.shake=.5),t.K.rush&&(this.brk=Math.max(this.brk,11)));let n=this.course.secs[t.i+1];n&&this.warned!==n.i&&n.d0-this.d<90&&(this.warned=n.i,(n.K.tube||n.K.huge||n.K.close||n.K.rush||n.K.chop||n.K.gust)&&this.ui.hint("\uACE7 "+n.K.n+"! "+n.K.tip,2200));let s=t.K.tint;this.tint.x=gt(this.tint.x,s[0],.8,e),this.tint.y=gt(this.tint.y,s[1],.8,e),this.tint.z=gt(this.tint.z,s[2],.8,e)}endTube(){let e=this.tubeT;if(this.tubeT=0,this.inTube=!1,this.ui.live(""),e<.8)return;this.tubes=(this.tubes||0)+1,e>=5&&(this.barrel=(this.barrel||0)+1),this.tubeBest=Math.max(this.tubeBest,e);let t=e>5;this.ui.cut&&e>=2&&this.energy>0&&this.ui.cut("tube",t?"DEEP BARREL!":"BARREL EXIT",e.toFixed(1)+"\uCD08 \uD29C\uBE0C \uD0C8\uCD9C",t?3:2),this.award(t?"deep":"tube",150+e*60,"big",2,(t?"\uB525 \uD29C\uBE0C ":"\uD29C\uBE0C \uB77C\uC774\uB4DC ")+e.toFixed(1)+"\uCD08"),We.good(8),this.w.spray.burst(this.root.position,120,7,-this.v*.9),this.dip=.6}updateWater(e,t){let n=this.sec.K,s=this.state==="ride",r=(this.sec.d0+this.sec.d1-30)/2,a=n.tube&&this.d<this.sec.d1-30&&s&&!(n.gap&&Math.abs(this.d-r)<35);this.tubeK=gt(this.tubeK,a?1:0,a?1.6:2.5,e);let o=this.move?this.v*.95:t/Math.max(e,1e-4),c=15+4*Math.sin(this.time*.4);if(a)c=(this.stall>0?7:10)+(n.sway||0)*Math.sin(this.time*1.8),this.brk=gt(this.brk,c,1.5,e),this.chase=gt(this.chase,0,3,e);else{let d=this.vBase+n.peel+(n.gust&&n.peel>0?Math.max(-.5,this.gustK*.6):0);if(this.brk+=(o-d)*e*.8,n.peel<0&&(this.brk=gt(this.brk,Math.max(c,Math.min(this.brk,22)),.5,e)),this.brk=Dt(this.brk,n.peel>0?0:9,24),this.chase=n.peel>0?Dt(1-(this.brk-1)/14,0,1):gt(this.chase,0,2,e),n.peel>0&&this.brk<1.5&&s){if(this.caught+=e,this.shake=Math.max(this.shake,.5),this.caught>.6){this.caught=0,this.rushOn=!1,this.dropCombo();let f=this.strike();if(this.state==="wipe")return;this.brk=14,this.v=this.vBase+3,this.safe=1,this.shake=1,We.land(),this.w.spray.burst(this.root.position,160,7,-this.v*.6),this.ui.pop("\uD770 \uBB3C\uC0B4\uC5D0 \uD718\uB9D0\uB838\uC5B4\uC694",f,"bad")}}else this.caught=Math.max(0,this.caught-e)}this.chaseV=gt(this.chaseV||0,this.chase,2.5,e);let l=12+this.brk/24*10;this.brkV=l+(this.brk-l)*qi(this.tubeK*1.5);let h=n.lip||16+Math.max(0,n.C-.6)*30;this.lipB=gt(this.lipB||16,h,1.2,e),this.lipX=this.lipB+(this.brkV+38-this.lipB)*this.tubeK,this.lipShift=(10+this.chaseV*6)*(1-this.tubeK);let u=this.inTube;if(this.inTube=a&&this.tubeK>.6&&this.s<ES*(1-Math.max(0,this.spot.stars-2)*.04),this.inTube){let d=this.stall>0?1.6:1;this.tubeT<1&&this.tubeT+e*d>=1&&this.ui.cut&&this.ui.cut("tube","IN THE TUBE","\uADF8\uB9B0\uB8F8 \uC9C4\uC785!",2),this.tubeT+=e*d,this.score+=e*60*d*Y0,this.comboT=Math.max(this.comboT,3)}u&&!this.inTube&&(!a||this.tubeK<=.6)?this.endTube():!this.inTube&&!a&&this.tubeT>0&&this.endTube();for(let d of this.course.zones)if(!(d.done||this.d<d.d0-4)){if(this.d>d.d1+4){d.done=1,d.in>0&&d.bad<.35&&(We.good(this.combo),this.award("leap",null,"big",2));continue}if(this.d>=d.d0-2&&this.d<=d.d1+2&&(d.in=(d.in||0)+e,d.bad=d.bad||0,s&&!(this.move&&this.move.k==="floater")&&(d.bad+=e,this.shake=Math.max(this.shake,.45),d.bad>=.35&&!d.hit))){d.hit=1,this.hits=(this.hits||0)+1,this.cleanT=0;let f=this.strike();if(this.state==="wipe"){this.reason="\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uB9C8\uC9C0\uB9C9 \uD798\uC744 \uC783\uC5C8\uC5B4\uC694";return}this.v=Math.max(this.vBase,this.v-4),this.dropCombo(),We.land(.8),this.w.spray.burst(this.root.position,100,6,-this.v*.5),this.ui.pop("\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uAC78\uB838\uC5B4\uC694",f,"bad")}}}updateItems(e){let t=Math.random;for(;this.nextSpawn<this.d+170;){let s=this.nextSpawn,r=t(),a=this.course.at(s).K,o=a.tube?Ct*(.25+t()*.15):Ct*(.3+t()*.4);for(let c=0;c<4;c++){let l=Dt(o+(r<.4||a.tube?0:r<.75?Math.sin(c/3*3.14)*3:(c-1.5)*1.2),uo+1.5,Wi-1.5);this.spawn("coin",s+c*6,l)}this.nextSpawn+=(100+t()*45)/(a.coins||1)}for(;this.nextEn<this.d+170;){let s=this.course.at(this.nextEn).K;this.spawn("energy",this.nextEn,Ct*(s.tube?.25+t()*.15:.35+t()*.35)),this.nextEn+=650+t()*450}for(;this.nextObs<this.d+170;){let s=this.nextObs,r=this.course.at(s).K;if(!(r.obs>0&&!r.rush&&!this.course.zones.some(o=>Math.abs((o.d0+o.d1)/2-s)<40)&&this.course.at(s+50).K.obs>0&&this.course.at(s-40).K.obs>0)){this.nextObs+=20;continue}{let o=a0(this.spot.id,l=>!(l==="rock"&&(s-this.d0<450||this.lastObs==="rock"||r.peel>.9))),c=gn[o];if(c){let l=Ct*(c.lo+t()*(c.hi-c.lo));(u=>this.items.some(d=>(d.type==="coin"||d.type==="energy")&&Math.abs(d.d-s)<10&&Math.abs(d.s-u)<3))(l)&&(l=l>Ct*(c.lo+c.hi)/2?Ct*c.lo:Ct*c.hi);for(let u=this.items.length-1;u>=0;u--){let d=this.items[u];!gn[d.type]&&Math.abs(d.d-s)<12&&Math.abs(d.s-l)<c.r+1.6&&(d.type==="energy"&&(this.nextEn=s+40),this.remove(u))}this.spawn(o,s,l),this.lastObs=o}}this.nextObs+=Math.max(70,ro[this.spot.id].gap*(1-Math.min(.2,this.time/600))*(.85+t()*.35)+Math.max(0,this.spot.spd)*4)}let n=this.root.position;this.obsWarn=null;for(let s=this.items.length-1;s>=0;s--){let r=this.items[s],a=this.d-r.d,o=gn[r.type];if(o){o.drift&&(r.s=r.s0+o.drift*Math.sin(this.time*.9+r.d));let h=Math.abs(r.s-this.s),u=-a>0&&-a<75&&this.state==="ride",d=u&&h<o.r+1.5;if(this.noFx?r.o.position.z=a:vd(r,this.d,this.time,d),d&&(!this.obsWarn||r.d<this.obsWarn.d)&&(this.obsWarn=r),-a<90&&-a>0&&!this.hinted[r.type]&&this.time>3&&(this.hinted[r.type]=1,this.ui.hint("\u26A0 "+o.n+" \uC8FC\uC758! \uBD80\uB52A\uD788\uBA74 -"+o.cost+"\u26A1",1800)),!r.done)if(Math.abs(a)<o.len){if(r.min=Math.min(r.min??99,h),this.state==="air")r.air=1;else if(h<o.r-this.ch.st.bal*.02&&this.safe<=0){if(r.done=r.hit=1,this.hits=(this.hits||0)+1,this.cleanT=0,this.v=Math.max(this.vBase-1,this.v-o.slow),this.safe=1.2,o.hard&&this.dropCombo(),o.sting&&(this.sting=2),this.shake=o.hard?.5+.3*o.hard:.35,We.land(o.hard?.8:.45),this.ui.pop(o.hit,"-"+o.cost+"\u26A1","bad"),this.w.spray.burst(n,o.hard?60:25,4),this.knock(o.cost,o.hit.replace("!","")+" \xB7 \uD798\uC744 \uB2E4 \uC37C\uC5B4\uC694"))return;o.hard>1&&(this.wob=1.6)}}else a>=o.len&&(r.done=1,r.air?this.air&&(r.min??99)<o.r+3.5&&(this.air.over=(this.air.over||0)+1):this.state==="ride"&&r.min!==void 0&&r.min>=o.r-this.ch.st.bal*.02&&r.min<o.r+2.2&&(this.dodges++,this.nears=(this.nears||0)+1,We.near(),this.refill(Gt.near/(1+.04*(this.combo-1))),this.bank(60,"\uC544\uC2AC\uC544\uC2AC!","",1)));a>30&&this.remove(s);continue}r.o.position.z=a;let c=Ln(r.s),l=Bt(c);if(r.type==="coin"?r.o.children[0].rotation.y=this.time*4+s:r.type==="energy"&&(r.o.children[0].rotation.y=this.time*3,r.o.children[0].position.y=Math.sin(this.time*4)*.15),Math.abs(a)<3&&this.state!=="wipe"){let h=Math.abs(r.s-this.s);if(r.type==="coin"){let u=Math.hypot(n.x+ys.x*.8-c,n.y+.8-r.o.position.y);if(Math.abs(a)<1.6&&(this.state==="ride"?h<1.9:u<2.4)){this.coins++,this.score+=10,We.coin(),this.remove(s);continue}}else if(r.type==="energy"&&Math.abs(a)<2&&(this.state==="ride"?h<2.6:Math.hypot(n.x-c,n.y-r.o.position.y)<3)){this.picks=(this.picks||0)+1,this.refill(Gt.pick/(1+.04*(this.combo-1))),this.ui.pop("\uC5D0\uB108\uC9C0 \uCDA9\uC804!","+"+Gt.pick+"\u26A1","air"),We.good(8),this.remove(s);continue}}a>30&&this.remove(s)}this.noFx||this.lane.update(this)}spawn(e,t,n){let s=zi(t),r=this.w.props.get(e),a=Ln(n,s);r.position.set(a,Bt(a,s)+(e==="coin"?.9:e==="energy"?1.1:0),this.d-t),this.w.scene.add(r);let o={type:e,d:t,s:n,s0:n,o:r};return this.items.push(o),gn[e]&&!this.noFx&&vd(o,this.d,this.time,!1),o}remove(e){this.w.props.put(this.items[e].o),this.items.splice(e,1)}place(e,t){this.fwd=this.fwd||new P,this.right=this.right||new P;let n=this.fwd,s=0;if(this.pivot.position.y=.6,this.state==="air"){let a=this.air,o=Dt(a.t/a.T,0,1),c=Ln(a.landS),l=Bt(c)+.05;this.root.position.set(a.x0+(a.x1-a.x0)*o+(c-a.x1)*o+Math.sin(o*3.14)*.6,Math.max(a.y0+a.vy*a.t-.5*a.g*a.t*a.t+(l-a.y1)*o,0),0),ys.set(.35*(.3+o),1,0).normalize(),n.set(0,(a.vy-a.g*a.t)*.03,-1).normalize();let h=[0,0,0],u=0,d=0;if(this.trick){let f=this.trick,g=this.trickF();h=f.def.rot(g,f),s=1,f.def.board&&(u=qi(g)*Xi,d=.12*Pt(g),s=Math.min(1,Pt(g)*2.5)),f.def.super&&(s=Math.min(1,Pt(g)*2.2))}this.pivot.rotation.set(h[0],h[1]+this.yawOff,h[2],"YXZ"),this.board.rotation.y=u,this.board.position.y=-d,this.surfer.group.position.y=.03+d,this.poseW=this.trick&&(this.trick.def.super||this.trick.def.board)?s:gt(this.poseW,s,this.trick?16:9,e)}else{this.surfPos(this.root.position);let a=this.root.position.x,o=js(a);ys.set(Math.min(o,this.inTube?1:1.6)*(this.inTube?.6:1),1,0).normalize();let c=new P(-1,o,0).normalize();n.set(0,0,-Math.cos(this.a)).addScaledVector(c,Math.sin(this.a)*.75).normalize(),this.yawOff&&(this.yawOff+=e*13,this.yawOff>Xi&&(this.yawOff=0));let l=this.move&&this.move.o;l?(this.pivot.rotation.set(l.pitch||0,l.yaw||0,l.roll||0,"YXZ"),this.root.position.y+=l.lift||0,s=Math.min(1,Pt(this.move.t/this.move.dur)*2.5),this.poseW=s):(this.pivot.rotation.set(0,this.yawOff+Math.sin(this.time*22)*.35*this.wob,0),this.poseW=gt(this.poseW,this.inTube?.8:0,this.inTube?5:10,e)),this.root.position.addScaledVector(ys,.02)}if(oa.copy(n).negate(),fo.crossVectors(ys,oa).normalize(),ys.crossVectors(oa,fo),this.right.copy(fo),K0.makeBasis(fo,ys,oa),po.setFromRotationMatrix(K0),po.multiply(new rn().setFromAxisAngle(oa.set(0,0,1),this.state==="ride"?this.lean*.32+Math.sin(this.time*18)*.35*this.wob:0)),t?this.root.quaternion.copy(po):this.root.quaternion.slerp(po,1-Math.exp(-(this.state==="air"?6:16)*e)),this.noPose)return;let r=I0(this.time,this.lean*.8,this.state==="air"?.6:this.crouch);this.poseW>.01&&(r=P0(r,an[this.poseK]||an.grab,this.poseW)),this.surfer.pose(r)}updateWipe(e){this.wipeT+=e;let t=this.root.position;this.v=gt(this.v,0,3,e);let n=this.v*e;this.d+=n;let s=this.surfer.group,r=this.wipeT,a=Math.max(0,1-r/1.2);s.position.set(.6*Math.min(1,r*1.5),.6*Math.sin(Math.min(Math.PI,r*4))-Math.max(0,r-.8)*.8,-.8*Math.min(1,r*1.5)),s.rotation.set(Math.min(1.3,r*3),Math.PI/2,.5*Math.min(1,r*2)),this.board.position.set(-.8*Math.min(1,r),.15+1.1*Math.max(0,Math.sin(Math.min(Math.PI,r*3))),-1.5*Math.min(1.5,r)),this.board.rotation.x+=e*7*a,this.board.rotation.z+=e*4*a,this.root.quaternion.slerp(po.identity(),1-Math.exp(-8*e)),t.y=gt(t.y,Bt(t.x),6,e),this.surfer.pose(L0(this.wipeT)),this.wipeT>.5&&this.wipeT<1.3&&Math.random()<.6&&this.w.spray.burst(s.getWorldPosition(new P),14,5),Math.abs(r-.7)<e&&this.w.spray.burst(s.getWorldPosition(new P),120,6);for(let o of this.items)o.o.position.z=this.d-o.d;this.w.spray.update(e,n),this.w.wake.update(e,this.d,this.s,!1,0),this.updateCam(e),this.wipeT>2.3&&!this.ended&&(this.ended=!0,this.ui.end(!0))}updateCam(e,t){let n=this.w.camera,s=this.root.position,r=n.aspect<1,a=Dt((this.v-this.vB0)/(this.vM0-this.vB0),0,1.3),o=this.state==="air",c=new P,l=new P,h=Dt((mn.H-9)/10,-.4,1.1),u=h*4.5;if(this.camOv?(c.set(...this.camOv[0]),l.set(...this.camOv[1]),this.cam.copy(c),this.look.copy(l)):r?(c.set(Math.max(s.x+(o?4.6:3.3)+u*.5,5.2),s.y*(o?.85:.9)+(o?1.6:2.1),6.8+a*.5+(o?1:0)+u*.6),l.set(s.x-(o?.1:.5),s.y+(o?.3:.6),o?-1:-4)):(c.set(Math.max(s.x+(o?4:3)+u*.5,5.2),s.y*(o?.85:.9)+(o?1.3:1.7),5.2+a*.5+(o?1.5:0)+u*.6),l.set(s.x-(o?.2:.7),s.y+(o?1.1:1.2),o?-2:-4)),!this.camOv&&!o){c.y-=Math.max(0,h)*1,l.y+=Math.max(0,h)*(r?2.2:1.6),l.x-=Math.max(0,h)*1;let m=this.chaseV||0;c.x+=m*1.2,l.z+=m*2,l.x-=m*1.2}if(this.tubeK>.01&&!this.camOv){let m=qi(this.tubeK),p=Dt(s.x+1.6,mn.W*.45,mn.W*.66),y=Math.max(Bt(p)+1.6,Math.min(s.y+1.8,mn.H*.42));c.lerp(fo.set(p,y,r?5.2:4.6),m),l.lerp(oa.set(s.x+(r?0:-.3),s.y+(r?1.1:1.5),-6),m)}let d=Bt(c.x)+1.2;c.y<d&&(c.y=d),t?(this.cam.copy(c),this.look.copy(l)):(this.cam.lerp(c,1-Math.exp(-4.5*e)),this.look.lerp(l,1-Math.exp(-7*e))),this.cam.y=Math.max(this.cam.y,Bt(this.cam.x)+.8),this.shake=gt(this.shake,0,5,e),this.dip=gt(this.dip,0,5,e);let f=performance.now()/1e3,g=.012+.03*a*(this.state==="ride"?1:.3)+this.shake*.22+this.chase*.06;{let m=this.surfer&&this.surfer.L&&this.surfer.L.eye||1.55,p=this.cam.x-s.x,y=this.cam.y-(s.y+m),v=this.cam.z-s.z,x=Math.hypot(p,y,v),A=6;if(x<A&&x>.001){let w=A/x;this.cam.x=s.x+p*w,this.cam.y=s.y+m+y*w,this.cam.z=s.z+v*w}}n.position.copy(this.cam),n.position.y+=-this.dip*.45+Math.sin(f*23)*g*.6+Math.sin(f*37.3)*g*.4,n.position.x+=Math.sin(f*29.1)*g*.6,n.lookAt(this.look),n.rotateZ(this.state==="ride"?this.lean*.06+this.a*.04:0);let b=(r?64:55)+a*9+(o?5:0)-this.dip*4+h*5+this.tubeK*6;this.fov=t||!this.fov?b:gt(this.fov,b,3.5,e),Math.abs(n.fov-this.fov)>.01&&(n.fov=this.fov,n.updateProjectionMatrix())}}});function rg(i,e){if(ca.length)return;ca=i,la=e,Rl=ca.filter(s=>s.id!=="jun");let t=[];Rl.forEach((s,r)=>{t.push(le("cr_"+s.id+"_1","crew",s.name+"(\uC73C)\uB85C 3\uD310 \uD0C0\uAE30","riderRuns",3,260+r*40,{rider:s.id})),t.push(le("cr_"+s.id+"_2","crew",s.name+"(\uC73C)\uB85C \uD55C \uD310\uC5D0 "+(12e3+r*3e3).toLocaleString("ko-KR")+"\uC810","riderScore",12e3+r*3e3,420+r*70,{rider:s.id,prev:"cr_"+s.id+"_1"}))}),t.push(le("cr_all","crew","\uBAA8\uB4E0 \uC5EC\uC131 \uB77C\uC774\uB354\uB85C \uD55C \uD310 \uC774\uC0C1 \uD0C0\uAE30","womenRidden",Rl.length,1600,{title:"\uB4DC\uB9BC \uD300"}));let n=la.map(s=>({...s,cat:"rider",reward:RS[s.id]||Math.round(s.reward*1.6/10)*10}));Dn.push(...n,...CS,...Cl,...t,...IS,...LS)}function kS(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function tg(i){let e=Zs.map(s=>s.id),t=kS("bigwave"+i),n=[];for(;n.length<3;){t=Math.imul(t,1103515245)+12345>>>0;let s=t%e.length;n.push(e.splice(s,1)[0])}return n}function pi(i){let e=i.m&&typeof i.m=="object"?i.m:i.m={};return e.claimed=Array.isArray(e.claimed)?e.claimed:[],e.life=e.life&&typeof e.life=="object"?e.life:{},e.spotRuns=e.spotRuns&&typeof e.spotRuns=="object"?e.spotRuns:{},e.riderRuns=e.riderRuns&&typeof e.riderRuns=="object"?e.riderRuns:{},e.riderBest=e.riderBest&&typeof e.riderBest=="object"?e.riderBest:{},e.daily=e.daily&&typeof e.daily=="object"?e.daily:{},e.streak=e.streak&&typeof e.streak=="object"?e.streak:{n:0,last:"",claimed:""},e.titles=Array.isArray(e.titles)?e.titles:[],e.chests=+e.chests||0,typeof e.title!="string"&&(e.title=""),e}function _s(i,e=DS()){let t=pi(i),n=!1;t.daily.date!==e&&(t.daily={date:e,ids:tg(e),prog:{},done:[],claimed:[],bonus:0,runs:0,spots:[]},n=!0),(!Array.isArray(t.daily.ids)||t.daily.ids.length!==3)&&(t.daily.ids=tg(e));let s=t.streak;if(s.last!==e){let r=s.last?eg(e)-eg(s.last):99;s.n=r===1?(s.n||0)+1:1,s.last=e,n=!0}return n}function ag(i,e){let t=e&&e.m&&typeof e.m=="object",n=pi(i);t||(n.claimed=[...new Set([...n.claimed,...i.done])],n.life.totalTricks=Math.max(n.life.totalTricks||0,ng(i,"totalTricks")),n.life.totalCoins=Math.max(n.life.totalCoins||0,ng(i,"totalCoins")),n.life.runs=n.life.runs||0);let s=Math.max(...i.spots.map(r=>_t.findIndex(a=>a.id===r)));if(s>0)for(let r=0;r<s;r++)i.spots.includes(_t[r].id)||i.spots.push(_t[r].id);return i.spots=_t.filter(r=>i.spots.includes(r.id)).map(r=>r.id),_s(i),i}function Ll(i,e){let t=i.m.life,n=e.k;return n==="spotScore"?i.spotBest[e.spot]||0:n==="spotTime"?(i.m.spotRuns[e.spot]||{}).time||0:n==="spotsRidden"?_t.filter(s=>i.m.spotRuns[s.id]).length:n==="riderRuns"?i.m.riderRuns[e.rider]||0:n==="riderScore"?i.m.riderBest[e.rider]||0:n==="womenRidden"?Rl.filter(s=>i.m.riderRuns[s.id]).length:n==="riders"?i.unlocked.length:n==="spots"?i.spots.length:n==="outfits"?ca.reduce((s,r)=>s+(i.owned[r.id]||[]).filter(a=>r.cos[a]&&!r.cos[a].excl).length,0):n==="claimed"?i.m.claimed.length:n==="bestCombo"?t.bestCombo||0:J0[n]?t[J0[n]]||0:n in(i.prog||{})||la.some(s=>s.id===e.id)?i.prog[e.id]||0:t["best_"+n]||0}function og(i,e){return Math.min(e.goal,Dl(e)?i.prog[e.id]||0:Ll(i,e))}function cg(i,e,t,n){let s=pi(i);_s(i);let r=s.life,a=(h,u)=>r[h]=(r[h]||0)+(u||0);r.runs=(r.runs||0)+1,a("tricks",t.tricks),a("moves",t.moves),a("big",t.big),a("near",t.near),a("over",t.over),a("picks",t.picks),a("tubes",t.tubes),a("time",t.time),a("dist",t.dist),a("barrel",t.barrel),r.bestCombo=Math.max(r.bestCombo||0,t.combo||0);for(let h of["score","time","tricks","moves","combo","tube","tubes","big","near","over","picks","clean","coins","dist","sweet","barrel"])r["best_"+h]=Math.max(r["best_"+h]||0,Math.floor(t[h]||0));if(n){let h=s.spotRuns[n.id]||(s.spotRuns[n.id]={time:0,runs:0});h.runs++,h.time=Math.max(h.time,t.time||0)}s.riderRuns[e]=(s.riderRuns[e]||0)+1,s.riderBest[e]=Math.max(s.riderBest[e]||0,t.score||0);let o=s.daily;o.runs=(o.runs||0)+1,o.spots=o.spots||[],n&&!o.spots.includes(n.id)&&o.spots.push(n.id);for(let h of o.ids){let u=Zs.find(f=>f.id===h);if(!u)continue;let d;u.k==="dayRuns"?d=o.runs:u.k==="daySpots"?d=o.spots.length:d=Math.floor(t[u.k==="combo"?"combo":u.k]||0),o.prog[h]=Math.max(o.prog[h]||0,d),o.prog[h]>=u.goal&&!o.done.includes(h)&&o.done.push(h)}let c=[];for(let h of Dn){if(i.done.includes(h.id)||!ha(i,h))continue;(Dl(h)?i.prog[h.id]||0:Ll(i,h))>=h.goal&&(i.done.push(h.id),c.push(h))}for(let h=!0;h;){h=!1;for(let u of Dn){if(i.done.includes(u.id)||!ha(i,u))continue;(Dl(u)?i.prog[u.id]||0:Ll(i,u))>=u.goal&&(i.done.push(u.id),c.push(u),h=!0)}}let l=o.done.filter(h=>!(o.seen||[]).includes(h));return o.seen=[...o.done],{newly:c,dailyNew:l.map(h=>Zs.find(u=>u.id===h))}}function ig(i,e){let t=i.m,n={coins:e.reward||0,title:null,outfit:null};if(i.coins+=n.coins,e.title&&!t.titles.includes(e.title)&&(t.titles.push(e.title),n.title=e.title,t.title||(t.title=e.title)),e.outfit){let s=mo.find(c=>c.excl===e.outfit),r=ca.find(c=>c.id===s.rider),a=PS(s),o=i.owned[r.id]=i.owned[r.id]||[];o.includes(a)||o.push(a),n.outfit=s}return n}function lg(i){pi(i);let e=[];for(let t=!0;t;){t=!1;for(let n of Dn){if(i.done.includes(n.id)||!ha(i,n))continue;(Dl(n)?i.prog[n.id]||0:Ll(i,n))>=n.goal&&(i.done.push(n.id),e.push(n),t=!0)}}return e}function Nl(i,e){let t=pi(i);_s(i);let n=Zs.find(r=>r.id===e);if(n){let r=t.daily;return!r.ids.includes(e)||!r.done.includes(e)||r.claimed.includes(e)?null:(r.claimed.push(e),t.claimN=(t.claimN||0)+1,{m:n,...ig(i,n)})}let s=Dn.find(r=>r.id===e);return!s||!i.done.includes(e)||t.claimed.includes(e)?null:(t.claimed.push(e),{m:s,...ig(i,s)})}function df(i){let e=pi(i);_s(i);let t=e.daily;return t.bonus||t.claimed.length<3?null:(t.bonus=1,i.coins+=Pl,{coins:Pl})}function ff(i){let e=pi(i);_s(i);let t=e.streak;if(t.claimed===t.last)return null;t.claimed=t.last;let n=kl[(Math.max(1,t.n)-1)%7];return i.coins+=n,{coins:n,day:t.n}}function pf(i){return go(i)?(i.m.chests++,i.coins+=Il,{coins:Il}):null}function bo(i){let e=pi(i),t=0;for(let s of Dn)i.done.includes(s.id)&&!e.claimed.includes(s.id)&&t++;let n=e.daily;return t+=n.done.filter(s=>!n.claimed.includes(s)).length,!n.bonus&&n.claimed.length>=3&&t++,e.streak.claimed!==e.streak.last&&t++,go(i)&&t++,t}function hg(i,e,t,n,s){let r=[],a=mf(e);for(let c of Dn){if(i.done.includes(c.id)||s.has(c.id)||!ha(i,c))continue;let l=null,h=c.k;if(la.some(u=>u.id===c.id)){if(h==="totalTricks"||h==="totalCoins")continue;l=Math.max(i.prog[c.id]||0,a[h]||0)}else["score","time","tricks","moves","combo","tube","tubes","big","near","over","picks","clean","coins","dist","sweet","barrel"].includes(h)?l=Math.max(i.m.life["best_"+h]||0,a[h]||0):h==="spotScore"&&n&&c.spot===n.id?l=Math.max(i.spotBest[n.id]||0,a.score):h==="spotTime"&&n&&c.spot===n.id?l=Math.max((i.m.spotRuns[n.id]||{}).time||0,a.time):h==="riderScore"&&c.rider===t?l=Math.max(i.m.riderBest[t]||0,a.score):h==="bestCombo"&&(l=Math.max(i.m.life.bestCombo||0,a.combo));l!=null&&l>=c.goal&&(s.add(c.id),r.push(c))}let o=i.m.daily;for(let c of o.ids||[]){let l=Zs.find(h=>h.id===c);!l||o.done.includes(c)||s.has(c)||l.k.startsWith("day")||Math.max(o.prog[c]||0,a[l.k]||0)>=l.goal&&(s.add(c),r.push(l))}return r}function mf(i){return{score:Math.floor(i.score),tricks:i.tricks,moves:i.moves,time:Math.floor(i.time),combo:i.maxCombo,coins:i.coins,tube:Math.floor(i.tubeBest),tubes:i.tubes||0,barrel:i.barrel||0,big:i.bigAirs||0,near:i.nears||0,over:i.overs||0,picks:i.picks||0,clean:Math.floor(i.cleanBest||0),dist:Math.floor(Math.max(0,i.d-i.d0)),sweet:Math.floor(i.sweetT||0)}}var ca,la,Rl,J0,RS,le,sg,CS,Q0,$0,Cl,mo,PS,IS,LS,Dn,Zs,Pl,kl,ua,Il,DS,eg,ng,Js,ha,Dl,go,gf=Yt(()=>{lo();ca=[],la=[],Rl=[],J0={runs:"runs",totalTricks:"tricks",totalCoins:"coins",totalMoves:"moves",totalBig:"big",totalNear:"near",totalOver:"over",totalPicks:"picks",totalTubes:"tubes",totalTime:"time",totalDist:"dist",totalBarrel:"barrel"},RS={m1:130,m2:130,m3:190,m4:190,m5:290,m6:290,m7:190,m8:240,m9:320,m10:320,m11:400,m12:400,m13:480,m14:480,m15:480,m16:480,m17:480,m18:480},le=(i,e,t,n,s,r,a={})=>({id:i,cat:e,t,k:n,goal:s,reward:r,...a}),sg=[["daily","\u{1F4C5} \uC77C\uC77C"],["rider","\u{1F3C4} \uC601\uC785"],["run","\u{1F3AF} \uB3C4\uC804"],["spot","\u{1F30A} \uC7A5\uC18C"],["crew","\u{1F46F} \uB77C\uC774\uB354"],["collect","\u{1F457} \uC218\uC9D1"],["life","\u{1F4C8} \uB204\uC801"]],CS=[le("r_score1","run","\uD55C \uD310\uC5D0 8,000\uC810","score",8e3,200),le("r_score2","run","\uD55C \uD310\uC5D0 40,000\uC810","score",4e4,650,{prev:"r_score1"}),le("r_score3","run","\uD55C \uD310\uC5D0 60,000\uC810","score",6e4,1100,{prev:"r_score2",title:"\uC810\uC218 \uC0AC\uB0E5\uAFBC"}),le("r_time1","run","\uD55C \uD310\uC5D0 90\uCD08 \uB77C\uC774\uB529","time",90,220),le("r_time2","run","\uD55C \uD310\uC5D0 150\uCD08 \uB77C\uC774\uB529","time",150,480,{prev:"r_time1"}),le("r_time3","run","\uD55C \uD310\uC5D0 240\uCD08 \uB77C\uC774\uB529","time",240,950,{prev:"r_time2",title:"\uC9C0\uCE58\uC9C0 \uC54A\uB294 \uB77C\uC774\uB354"}),le("r_dist1","run","\uD55C \uD310\uC5D0 1,500m \uB2EC\uB9AC\uAE30","dist",1500,200),le("r_dist2","run","\uD55C \uD310\uC5D0 3,500m \uB2EC\uB9AC\uAE30","dist",3500,520,{prev:"r_dist1"}),le("r_trick1","run","\uC5D0\uC5B4 \uD2B8\uB9AD 8\uD68C \uC131\uACF5 (\uD55C \uD310)","tricks",8,220),le("r_trick2","run","\uC5D0\uC5B4 \uD2B8\uB9AD 25\uD68C \uC131\uACF5 (\uD55C \uD310)","tricks",25,620,{prev:"r_trick1",title:"\uC5D0\uC5B4 \uB9C8\uC2A4\uD130"}),le("r_move1","run","\uD30C\uB3C4 \uAE30\uC220 15\uD68C (\uD55C \uD310)","moves",15,200),le("r_move2","run","\uD30C\uB3C4 \uAE30\uC220 35\uD68C (\uD55C \uD310)","moves",35,520,{prev:"r_move1"}),le("r_combo1","run","\uCF64\uBCF4 x8 \uB2EC\uC131","combo",8,320),le("r_combo2","run","\uCD5C\uB300 \uCF64\uBCF4 x10 \uB2EC\uC131","combo",10,720,{prev:"r_combo1",title:"\uCF64\uBCF4 \uC7A5\uC778"}),le("r_tube1","run","\uD29C\uBE0C \uB77C\uC774\uB4DC 4\uCD08 \uBC84\uD2F0\uAE30","tube",4,240),le("r_tube2","run","\uD29C\uBE0C \uB77C\uC774\uB4DC 10\uCD08 \uBC84\uD2F0\uAE30","tube",10,680,{prev:"r_tube1",title:"\uD29C\uBE0C \uD5CC\uD130"}),le("r_tubes1","run","\uD55C \uD310\uC5D0 \uD29C\uBE0C 3\uD68C \uD1B5\uACFC","tubes",3,300),le("r_barrel1","run","\uD55C \uD310\uC5D0 \uB525 \uD29C\uBE0C(5\uCD08 \uC774\uC0C1) 2\uD68C","barrel",2,560,{prev:"r_tubes1"}),le("r_big1","run","\uBE45 \uC5D0\uC5B4 2\uD68C (\uD55C \uD310)","big",2,260),le("r_big2","run","\uBE45 \uC5D0\uC5B4 6\uD68C (\uD55C \uD310)","big",6,680,{prev:"r_big1",title:"\uBE45 \uC5D0\uC5B4 \uD0B9"}),le("r_near1","run","\uC7A5\uC560\uBB3C \uC544\uC2AC\uC544\uC2AC \uD68C\uD53C 3\uD68C (\uD55C \uD310)","near",3,220),le("r_near2","run","\uC7A5\uC560\uBB3C \uC544\uC2AC\uC544\uC2AC \uD68C\uD53C 8\uD68C (\uD55C \uD310)","near",8,560,{prev:"r_near1"}),le("r_over1","run","\uC810\uD504\uB85C \uC7A5\uC560\uBB3C \uB118\uAE30 2\uD68C (\uD55C \uD310)","over",2,240),le("r_over2","run","\uC810\uD504\uB85C \uC7A5\uC560\uBB3C \uB118\uAE30 6\uD68C (\uD55C \uD310)","over",6,600,{prev:"r_over1",title:"\uD5C8\uB4E4 \uC810\uD37C"}),le("r_pick1","run","\u26A1 \uC5D0\uB108\uC9C0 \uC544\uC774\uD15C 3\uAC1C (\uD55C \uD310)","picks",3,200),le("r_pick2","run","\u26A1 \uC5D0\uB108\uC9C0 \uC544\uC774\uD15C 7\uAC1C (\uD55C \uD310)","picks",7,500,{prev:"r_pick1"}),le("r_clean1","run","\uBD80\uB52A\uD788\uC9C0 \uC54A\uACE0 60\uCD08 \uB77C\uC774\uB529","clean",60,260),le("r_clean2","run","\uBD80\uB52A\uD788\uC9C0 \uC54A\uACE0 120\uCD08 \uB77C\uC774\uB529","clean",120,640,{prev:"r_clean1",title:"\uBB34\uACB0\uC810 \uB77C\uC774\uB354"}),le("r_coin1","run","\uD55C \uD310\uC5D0 \uCF54\uC778 25\uAC1C \uBAA8\uC73C\uAE30","coins",25,220),le("r_sweet1","run","\uD30C\uC6CC\uC874\uC5D0\uC11C 20\uCD08 \uB2EC\uB9AC\uAE30 (\uD55C \uD310)","sweet",20,260)],Q0=[6e3,8e3,1e4,11e3,12e3,14e3,16e3,18e3,2e4,23e3,26e3,3e4,36e3],$0=[250,300,350,380,420,480,540,620,700,820,950,1150,1500],Cl=[];_t.forEach((i,e)=>{Cl.push(le("sp_"+i.id+"_1","spot",i.n+"\uC5D0\uC11C \uD55C \uD310\uC5D0 "+Q0[e].toLocaleString("ko-KR")+"\uC810","spotScore",Q0[e],$0[e],{spot:i.id}));let t=Math.round((45+e*7)/5)*5;Cl.push(le("sp_"+i.id+"_2","spot",i.n+"\uC5D0\uC11C "+t+"\uCD08 \uB77C\uC774\uB529","spotTime",t,Math.round($0[e]*.8/10)*10,{spot:i.id,prev:"sp_"+i.id+"_1"}))});Cl.push(le("sp_all","spot","\uBAA8\uB4E0 \uC7A5\uC18C\uC5D0\uC11C \uD55C \uD310 \uC774\uC0C1 \uD0C0\uAE30","spotsRidden",_t.length,1500,{title:"\uC6D4\uB4DC \uD22C\uC5B4"}));mo=[{rider:"seoyun",n:"\uC624\uB85C\uB77C \uCF54\uB784 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff7ab8","#7a5cff","#9fffe0"],excl:"x_seoyun"},{rider:"harin",n:"\uB124\uC628 \uBBFC\uD2B8 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#39ffb0","#0b8f7a","#eaff6b"],excl:"x_harin"},{rider:"roa",n:"\uAC24\uB7ED\uC2DC \uBC14\uC774\uC62C\uB81B \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#3b2a8c","#b06bff","#7ff3ff"],excl:"x_roa"},{rider:"yuna",n:"\uC1A1\uC815 \uC120\uC14B \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff8a3d","#d6283a","#ffe0a3"],excl:"x_yuna"},{rider:"mio",n:"\uC1FC\uB09C \uBB38\uB77C\uC774\uD2B8 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#2a3f8f","#8fb8ff","#ffffff"],excl:"x_mio"},{rider:"victoria",n:"\uB808\uC804\uB4DC \uACE8\uB4DC \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#f5c518","#b8860b","#ffffff"],excl:"x_victoria"}],PS=i=>ca.find(t=>t.id===i.rider).cos.findIndex(t=>t.excl===i.excl),IS=[le("co_rider3","collect","\uB77C\uC774\uB354 3\uBA85 \uC601\uC785","riders",3,300),le("co_rider6","collect","\uB77C\uC774\uB354 6\uBA85 \uC601\uC785","riders",6,700,{prev:"co_rider3"}),le("co_rider9","collect","\uB77C\uC774\uB354 9\uBA85 \uBAA8\uB450 \uC601\uC785","riders",9,1500,{prev:"co_rider6",title:"\uD300 \uCEA1\uD2F4"}),le("co_out1","collect","\uC758\uC0C1 3\uBC8C \uBAA8\uC73C\uAE30","outfits",3,300),le("co_out2","collect","\uC758\uC0C1 10\uBC8C \uBAA8\uC73C\uAE30","outfits",10,800,{prev:"co_out1"}),le("co_out3","collect","\uC758\uC0C1 20\uBC8C \uBAA8\uC73C\uAE30","outfits",20,1600,{prev:"co_out2",outfit:"x_roa"}),le("co_spot4","collect","\uC7A5\uC18C 4\uACF3 \uD574\uAE08","spots",4,350),le("co_spot8","collect","\uC7A5\uC18C 8\uACF3 \uD574\uAE08","spots",8,800,{prev:"co_spot4"}),le("co_spot13","collect","\uC7A5\uC18C 13\uACF3 \uBAA8\uB450 \uD574\uAE08","spots",13,1800,{prev:"co_spot8",outfit:"x_victoria",title:"\uBC14\uB2E4\uC758 \uAC1C\uCC99\uC790"}),le("co_x1","collect","\uBE45 \uC5D0\uC5B4 \uB204\uC801 20\uD68C\uB85C \uC5D0\uBC00\uB9AC \uC804\uC6A9 \uCEEC\uB7EC \uD574\uAE08","totalBig",20,400,{outfit:"x_seoyun"}),le("co_x2","collect","\uCF64\uBCF4 x10\uC744 \uB2EC\uC131\uD574 \uD074\uB85C\uC774 \uC804\uC6A9 \uCEEC\uB7EC \uD574\uAE08","bestCombo",10,400,{outfit:"x_harin"}),le("co_x3","collect","\uBD80\uC0B0 \uC1A1\uC815\uC5D0\uC11C 12,000\uC810\uC73C\uB85C \uC720\uB098 \uC804\uC6A9 \uCEEC\uB7EC \uD574\uAE08","spotScore",12e3,500,{spot:"songjeong",outfit:"x_yuna"}),le("co_x4","collect","\uC1FC\uB09C\uC5D0\uC11C 12,000\uC810\uC73C\uB85C \uBBF8\uC624 \uC804\uC6A9 \uCEEC\uB7EC \uD574\uAE08","spotScore",12e3,500,{spot:"shonan",outfit:"x_mio"})],LS=[le("l_runs1","life","\uB204\uC801 10\uD310 \uD0C0\uAE30","runs",10,250),le("l_runs2","life","\uB204\uC801 50\uD310 \uD0C0\uAE30","runs",50,800,{prev:"l_runs1"}),le("l_runs3","life","\uB204\uC801 150\uD310 \uD0C0\uAE30","runs",150,1800,{prev:"l_runs2",title:"\uD30C\uB3C4\uC758 \uC8FC\uC778"}),le("l_coin1","life","\uCF54\uC778 \uB204\uC801 2,000\uAC1C \uBAA8\uC73C\uAE30","totalCoins",2e3,300),le("l_coin2","life","\uCF54\uC778 \uB204\uC801 10,000\uAC1C \uBAA8\uC73C\uAE30","totalCoins",1e4,900,{prev:"l_coin1"}),le("l_coin3","life","\uCF54\uC778 \uB204\uC801 30,000\uAC1C \uBAA8\uC73C\uAE30","totalCoins",3e4,2e3,{prev:"l_coin2",title:"\uD669\uAE08 \uC11C\uD37C"}),le("l_trick1","life","\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 400\uD68C","totalTricks",400,600,{prev:"m18"}),le("l_time1","life","\uB204\uC801 30\uBD84 \uB77C\uC774\uB529","totalTime",1800,500),le("l_time2","life","\uB204\uC801 2\uC2DC\uAC04 \uB77C\uC774\uB529","totalTime",7200,1500,{prev:"l_time1"}),le("l_dist1","life","\uB204\uC801 20km \uB2EC\uB9AC\uAE30","totalDist",2e4,600),le("l_big1","life","\uBE45 \uC5D0\uC5B4 \uB204\uC801 60\uD68C","totalBig",60,800,{prev:"co_x1"}),le("l_tube1","life","\uD29C\uBE0C \uB204\uC801 50\uD68C \uD1B5\uACFC","totalTubes",50,700),le("l_near1","life","\uC544\uC2AC\uC544\uC2AC \uD68C\uD53C \uB204\uC801 80\uD68C","totalNear",80,700),le("l_claim1","life","\uBBF8\uC158 \uBCF4\uC0C1 30\uAC1C \uBC1B\uAE30","claimed",30,600),le("l_claim2","life","\uBBF8\uC158 \uBCF4\uC0C1 70\uAC1C \uBC1B\uAE30","claimed",70,1500,{prev:"l_claim1",title:"\uBBF8\uC158 \uD5CC\uD130"})],Dn=[];Zs=[le("d_score","daily","\uC624\uB298 \uD55C \uD310\uC5D0 10,000\uC810","score",1e4,300),le("d_score2","daily","\uC624\uB298 \uD55C \uD310\uC5D0 20,000\uC810","score",2e4,420),le("d_time","daily","\uC624\uB298 \uD55C \uD310\uC5D0 80\uCD08 \uB77C\uC774\uB529","time",80,300),le("d_tricks","daily","\uC624\uB298 \uC5D0\uC5B4 \uD2B8\uB9AD 8\uD68C (\uD55C \uD310)","tricks",8,300),le("d_moves","daily","\uC624\uB298 \uD30C\uB3C4 \uAE30\uC220 15\uD68C (\uD55C \uD310)","moves",15,280),le("d_combo","daily","\uC624\uB298 \uCF64\uBCF4 x6 \uB2EC\uC131","combo",6,320),le("d_tube","daily","\uC624\uB298 \uD29C\uBE0C 5\uCD08 \uBC84\uD2F0\uAE30","tube",5,340),le("d_big","daily","\uC624\uB298 \uBE45 \uC5D0\uC5B4 3\uD68C (\uD55C \uD310)","big",3,340),le("d_near","daily","\uC624\uB298 \uC544\uC2AC\uC544\uC2AC \uD68C\uD53C 4\uD68C (\uD55C \uD310)","near",4,300),le("d_over","daily","\uC624\uB298 \uC810\uD504\uB85C \uC7A5\uC560\uBB3C \uB118\uAE30 2\uD68C","over",2,300),le("d_picks","daily","\uC624\uB298 \u26A1 \uC544\uC774\uD15C 3\uAC1C (\uD55C \uD310)","picks",3,280),le("d_clean","daily","\uC624\uB298 \uBD80\uB52A\uD788\uC9C0 \uC54A\uACE0 50\uCD08","clean",50,320),le("d_coins","daily","\uC624\uB298 \uD55C \uD310\uC5D0 \uCF54\uC778 20\uAC1C","coins",20,280),le("d_dist","daily","\uC624\uB298 \uD55C \uD310\uC5D0 2,000m","dist",2e3,300),le("d_runs","daily","\uC624\uB298 3\uD310 \uD0C0\uAE30","dayRuns",3,300),le("d_spots","daily","\uC624\uB298 \uC11C\uB85C \uB2E4\uB978 \uC7A5\uC18C 2\uACF3\uC5D0\uC11C \uD0C0\uAE30","daySpots",2,340)],Pl=700,kl=[150,200,250,300,400,500,1200],ua=10,Il=800,DS=(i=new Date)=>i.getFullYear()+"-"+String(i.getMonth()+1).padStart(2,"0")+"-"+String(i.getDate()).padStart(2,"0"),eg=i=>{let[e,t,n]=i.split("-").map(Number);return Math.round(Date.UTC(e,t-1,n)/864e5)};ng=(i,e)=>Math.max(0,...la.filter(t=>t.k===e).map(t=>+i.prog[t.id]||0));Js=(i,e)=>i.m.claimed.includes(e.id),ha=(i,e)=>!e.prev||i.done.includes(e.prev),Dl=i=>la.some(e=>e.id===i.id);go=i=>Math.floor(i.m.claimed.length/ua)>i.m.chests});function dg(i){let e=Object.assign(ug(),i||{});if(!i||i.v!==4){let n=Math.max(0,...Object.values(e.best||{}).map(Number).filter(isFinite));for(let s of Ms)s.k==="score"&&(e.prog={...e.prog,[s.id]:Math.max(e.prog?.[s.id]||0,Math.min(s.goal,n))});e.v=4}for(let n of["best","prog","owned","wear","spotBest"])(!e[n]||typeof e[n]!="object"||Array.isArray(e[n]))&&(e[n]={});for(let n of["unlocked","done","spots"])Array.isArray(e[n])||(e[n]=ug()[n]);for(let n of Ms.slice(14))if(e.prog[n.id]==null){let s=Math.max(0,...Ms.slice(0,14).filter(r=>r.k===n.k).map(r=>+e.prog[r.id]||0));s>0&&(e.prog[n.id]=s)}e.unlocked=e.unlocked.filter(n=>rt.some(s=>s.id===n)),e.unlocked.includes("jun")||e.unlocked.unshift("jun");let t=Math.max(...e.unlocked.map(n=>rt.findIndex(s=>s.id===n)));e.unlocked=rt.slice(0,t+1).map(n=>n.id),e.unlocked.includes(e.sel)||(e.sel="jun"),e.spots.includes("waikiki")||e.spots.unshift("waikiki"),e.coins=Math.max(0,Math.floor(+e.coins||0)),ag(e,i);for(let n of rt)e.owned[n.id]&&(e.owned[n.id]=(Array.isArray(e.owned[n.id])?e.owned[n.id]:[]).filter(s=>n.cos[s])),e.wear[n.id]&&!(e.owned[n.id]||[]).includes(e.wear[n.id])&&(e.wear[n.id]=0);return e}function mg(){try{let i=localStorage.getItem(pg);return dg(i?JSON.parse(i):null)}catch{return dg(null)}}function Zt(i){try{localStorage.setItem(pg,JSON.stringify(i))}catch{}}function bf(i,e,t,n=[],s){t.scoreCoins=Math.min(45,Math.floor(t.score/500)),t.trickCoins=Math.min(32,(t.tricks||0)*2+Math.floor((t.moves||0)/2)),t.finishCoins=Math.min(15,Math.floor((t.time||0)/8)),t.spotCoins=Math.round((t.coins+t.scoreCoins+t.trickCoins+t.finishCoins)*((s?s.coin:1)-1)),t.bonus=t.scoreCoins+t.trickCoins+t.finishCoins+t.spotCoins,i.spotBest=i.spotBest||{},i.spots=i.spots||["waikiki"],i.best[e]=Math.max(i.best[e]||0,t.score);let r=[];if(s){i.spotBest[s.id]=Math.max(i.spotBest[s.id]||0,t.score);let h=n[n.indexOf(s)+1];h&&!i.spots.includes(h.id)&&t.score>=h.need&&(i.spots.push(h.id),r.push(h),i.coins+=h.prize||0)}t.spotPrize=r.reduce((h,u)=>h+(u.prize||0),0);for(let h of Ms){let u=t[h.k]||0;h.k==="totalTricks"?u=(i.prog[h.id]||0)+(t.tricks||0):h.k==="totalCoins"?u=(i.prog[h.id]||0)+t.coins+t.bonus:u=Math.max(i.prog[h.id]||0,Math.floor(u)),i.prog[h.id]=u}for(let h of Ms)!i.done.includes(h.id)&&i.prog[h.id]>=h.goal&&i.done.push(h.id);let a=cg(i,e,t,s),o=a.newly;t.dailyNew=a.dailyNew,t.missionCoins=0;let c=[],l=[];for(let h of rt)if(!i.unlocked.includes(h.id))if(h.need.every(u=>i.done.includes(u))){if(h.price){l.push(h);break}i.unlocked.push(h.id),c.push(h)}else break;return pi(i).life.totalCoins=(i.m.life.totalCoins||0)+t.coins+t.bonus,t.earned=t.coins+t.bonus+t.missionCoins+t.spotPrize,i.coins+=t.coins+t.bonus,Zt(i),{newly:o,unlocked:c,ready:l,newSpots:r}}function xf(i){let e=[];for(let t of rt)i.unlocked.includes(t.id)&&t.cos.forEach((n,s)=>{s&&!n.excl&&!(i.owned[t.id]||[]).includes(s)&&e.push({c:t,o:n,i:s})});return e.sort((t,n)=>t.o.price-n.o.price)}var fg,rt,Ms,pg,ug,xo,gg=Yt(()=>{gf();fg=[["spd","\uC18D\uB3C4"],["turn","\uD68C\uC804\uB825"],["trick","\uD2B8\uB9AD"],["bal","\uADE0\uD615"]],rt=[{id:"jun",name:"\uAC15\uC900",role:"\uC62C\uB77C\uC6B4\uB4DC \uB77C\uC774\uB354",color:"#22b8cf",desc:"\uC5B4\uB514\uC11C\uB4E0 \uD754\uB4E4\uB9BC \uC5C6\uB294 \uADE0\uD615\uD30C. \uCCAB \uD30C\uB3C4\uB97C \uD568\uAED8\uD560 \uB4E0\uB4E0\uD55C \uD30C\uD2B8\uB108.",st:{spd:7,turn:7,trick:6,bal:8},cos:[{n:"\uB525\uC624\uC158 \uC6FB\uC288\uD2B8",style:0,c:["#0e8fa8","#1b2430","#e9f1f2"],price:0},{n:"\uBE14\uB8E8 \uBCF4\uB4DC\uC20F",style:2,c:["#1677c4","#0d3260","#8fe3f5"],price:400}]},{id:"seoyun",name:"\uC5D0\uBC00\uB9AC",role:"\uCE74\uBE59\uC758 \uC5EC\uC655",color:"#ff7a6b",desc:"\uCE98\uB9AC\uD3EC\uB2C8\uC544 \uCD9C\uC2E0 \uCE74\uBE59 \uC7A5\uC778. \uCE7C\uB85C \uBCA0\uB4EF \uB0A0\uCE74\uB85C\uC6B4 \uD134.",st:{spd:7,turn:9,trick:7,bal:7},need:["m1","m2"],cos:[{n:"\uCF54\uB784 \uC6FB\uC288\uD2B8",style:0,c:["#e2604f","#23262e","#e2604f"],price:0},{n:"\uCF54\uB784 \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#ef6a5b","#b8433a","#fff1e0"],price:800},{n:"\uB9C8\uB9B0 \uC2A4\uD2B8\uB77C\uC774\uD504",style:2,mode:1,pat:1,c:["#1f4e9c","#f4f4f0","#e8505b"],price:950},{n:"\uD2B8\uB85C\uD53C\uCEEC \uD50C\uB77C\uC6CC",style:2,mode:2,pat:2,c:["#ff9f1c","#c2185b","#fff3d6"],price:1100},{n:"\uC120\uC14B \uAE00\uB85C\uC6B0 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff4f7b","#c2255c","#ffd166"],price:2500}]},{id:"harin",name:"\uD074\uB85C\uC774",role:"\uC5D0\uC5B4 \uC2A4\uD398\uC15C\uB9AC\uC2A4\uD2B8",color:"#2fd6b5",desc:"\uACF5\uC911\uC774 \uACE7 \uBB34\uB300\uC778 \uC544\uC77C\uB79C\uB4DC\uACC4 \uD2B8\uB9AD \uBA54\uC774\uCEE4.",st:{spd:8,turn:7,trick:10,bal:6},need:["m3","m4"],price:500,cos:[{n:"\uBBFC\uD2B8 \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#6ccfb9","#1b2a4a","#f2d23c"],price:0},{n:"\uC120\uC14B \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#f2a516","#d9532b","#fff3d6"],price:900},{n:"\uBBFC\uD2B8 \uC6E8\uC774\uBE0C",style:2,mode:0,pat:3,c:["#17b8a3","#0b5d63","#ffffff"],price:1050},{n:"\uC5D0\uBA54\uB784\uB4DC \uB3C4\uD2B8",style:2,mode:2,pat:4,c:["#0f7a4f","#f5f0dc","#f7d046"],price:1200},{n:"\uACE8\uB4DC \uB9AC\uD504 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#12a37a","#0b6b50","#ffd45e"],price:2800}]},{id:"roa",name:"\uC18C\uD53C\uC544",role:"\uBE45\uC6E8\uC774\uBE0C \uCC54\uD53C\uC5B8",color:"#9b83ff",desc:"\uC9C0\uC911\uD574\uC5D0\uC11C \uC628 \uC804\uC124\uC758 \uCC54\uD53C\uC5B8. \uBAA8\uB4E0 \uB2A5\uB825\uC774 \uCD5C\uC0C1\uAE09.",st:{spd:10,turn:9,trick:9,bal:9},need:["m5","m6"],price:1e3,cos:[{n:"\uBC14\uC774\uC62C\uB81B \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#5e3bb8","#1c1a24","#8a6be0"],price:0},{n:"\uBC14\uC774\uC62C\uB81B \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#6a4be0","#2b1d7a","#f0c35a"],price:1e3},{n:"\uB85C\uC3D8 \uACE8\uB4DC",style:2,mode:2,pat:3,c:["#c8102e","#7d0a1c","#f0c35a"],price:1150},{n:"\uBBF8\uB4DC\uB098\uC787 \uD50C\uB85C\uB7F4",style:2,mode:1,pat:2,c:["#1e2244","#c77dff","#f0c35a"],price:1300},{n:"\uBBF8\uB4DC\uB098\uC787 \uACE8\uB4DC \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#1b1b24","#3a3347","#f0c35a"],price:3e3}]},{id:"camila",name:"\uCE74\uBC00\uB77C",role:"\uB9AC\uB4EC \uCE74\uBC84",color:"#ffc21a",desc:"\uB9AC\uC6B0 \uD574\uBCC0\uC5D0\uC11C \uC790\uB780 \uB9AC\uB4EC \uCC9C\uC7AC. \uD68C\uC804\uACFC \uADE0\uD615\uC774 \uB6F0\uC5B4\uB098\uC694.",st:{spd:8,turn:10,trick:9,bal:9},need:["m9","m10"],price:1600,cos:[{n:"\uC0BC\uBC14 \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#f2c312","#17733a","#f2c312"],price:0},{n:"\uC774\uD30C\uB124\uB9C8 \uC11C\uD504 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#f5c518","#1f8a46","#ffffff"],price:1100},{n:"\uD558\uC774\uBE44\uC2A4\uCEE4\uC2A4 \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:2,c:["#ff5a5f","#ffd23f","#2a9d8f"],price:1350},{n:"\uB9AC\uC6B0 \uACE8\uB4DC \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#1fb35a","#14803f","#ffd23f"],price:3300}]},{id:"ingrid",name:"\uC789\uADF8\uB9AC\uB4DC",role:"\uC544\uC774\uC2A4 \uC2A4\uD504\uB9B0\uD130",color:"#8fd3ff",desc:"\uCC28\uAC00\uC6B4 \uBD81\uD574\uB97C \uAC00\uB974\uB294 \uB178\uB974\uC6E8\uC774\uC758 \uC2A4\uD53C\uB4DC \uC2A4\uD0C0.",st:{spd:10,turn:9,trick:9,bal:10},need:["m11","m12"],price:2400,cos:[{n:"\uD53C\uC624\uB974 \uC6FB\uC288\uD2B8",style:0,c:["#a9d6f5","#3c4350","#f4f8ff"],price:0},{n:"\uAE00\uB808\uC774\uC154 \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#7cc8f2","#2d6fa8","#ffffff"],price:1200},{n:"\uB178\uB974\uB515 \uC2A4\uD2B8\uB77C\uC774\uD504",style:2,mode:0,pat:1,c:["#e23d4f","#ffffff","#1d3557"],price:1400},{n:"\uC624\uB85C\uB77C \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#2f8fe0","#1d5fae","#f4f8ff"],price:3600}]},{id:"victoria",name:"\uBE45\uD1A0\uB9AC\uC544",role:"\uC6D4\uB4DC \uD22C\uC5B4 \uB808\uC804\uB4DC",color:"#ff4fa8",desc:"\uBAA8\uB4E0 \uBC14\uB2E4\uB97C \uC815\uBCF5\uD55C \uC6D4\uB4DC \uD22C\uC5B4\uC758 \uC804\uC124.",st:{spd:10,turn:10,trick:10,bal:10},need:["m13","m14"],price:3500,cos:[{n:"\uB9C8\uC820\uD0C0 \uC6FB\uC288\uD2B8",style:0,c:["#e0198a","#17161c","#e0198a"],price:0},{n:"\uBCF8\uB2E4\uC774 \uB3C4\uD2B8 \uBE44\uD0A4\uB2C8",style:2,mode:1,pat:4,c:["#e0198a","#ffe0f0","#1b1b24"],price:1300},{n:"\uB8E8\uBE44 \uC6E8\uC774\uBE0C \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:3,c:["#b3001b","#ff5d73","#ffd166"],price:1500},{n:"\uB808\uC804\uB4DC \uB9C8\uC820\uD0C0 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff1f8f","#a3005a","#ffd700"],price:4e3}]},{id:"yuna",name:"\uC720\uB098",role:"K-\uC6E8\uC774\uBE0C \uC5D0\uC774\uC2A4",color:"#4f8dff",desc:"\uBD80\uC0B0 \uC1A1\uC815\uC5D0\uC11C \uC790\uB780 \uD55C\uAD6D\uC758 \uC5D0\uC774\uC2A4. \uAC70\uCE68\uC5C6\uB294 \uC18D\uB3C4\uC640 \uD654\uB824\uD55C \uD2B8\uB9AD.",st:{spd:10,turn:9,trick:10,bal:10},need:["m15","m16"],price:3700,cos:[{n:"\uB124\uC774\uBE44 \uC6FB\uC288\uD2B8",style:0,c:["#eef1f6","#1c2a4f","#d6283a"],price:0},{n:"\uC1A1\uC815 \uC2A4\uD3EC\uCE20 \uBE44\uD0A4\uB2C8",style:2,mode:1,c:["#1f3f8c","#d6283a","#ffffff"],price:1300},{n:"\uB9C8\uB9B0 \uD654\uC774\uD2B8 \uBE44\uD0A4\uB2C8",style:2,mode:0,pat:1,c:["#f4f4f0","#1f3f8c","#d6283a"],price:1500},{n:"\uC0AC\uD30C\uC774\uC5B4 \uBE14\uB8E8 \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#2552d9","#132f80","#ffffff"],price:4e3}]},{id:"mio",name:"\uBBF8\uC624",role:"\uC0AC\uCFE0\uB77C \uD50C\uB85C\uC6B0",color:"#ff9fb8",desc:"\uC77C\uBCF8 \uC1FC\uB09C \uD574\uBCC0\uC758 \uC2A4\uD0C0. \uAF43\uC78E\uCC98\uB7FC \uBD80\uB4DC\uB7FD\uAC8C \uD750\uB974\uB294 \uCE74\uBE59.",st:{spd:9,turn:10,trick:10,bal:10},need:["m17","m18"],price:3900,cos:[{n:"\uC0AC\uCFE0\uB77C \uC2A4\uD504\uB9C1\uC288\uD2B8",style:1,c:["#f4a6b8","#3a3c45","#ffffff"],price:0},{n:"\uC1FC\uB09C \uD53C\uCE58 \uBE44\uD0A4\uB2C8",style:2,mode:0,c:["#ff9e80","#e0605a","#ffffff"],price:1300},{n:"\uBC9A\uAF43 \uD50C\uB77C\uC6CC \uBE44\uD0A4\uB2C8",style:2,mode:2,pat:2,c:["#fff0f4","#f08aa8","#ffd1dc"],price:1500},{n:"\uC0AC\uCFE0\uB77C \uD551\uD06C \uB9C8\uC774\uD06C\uB85C \uBE44\uD0A4\uB2C8",style:2,mode:3,micro:1,c:["#ff8fab","#d9567a","#ffffff"],price:4e3}]}],Ms=[{id:"m1",s:"3,000\uC810",t:"\uD55C \uD310\uC5D0 3,000\uC810",k:"score",goal:3e3,reward:80},{id:"m2",s:"\uD2B8\uB9AD 3\uD68C",t:"\uC5D0\uC5B4 \uD2B8\uB9AD 3\uD68C \uC131\uACF5 (\uD55C \uD310)",k:"tricks",goal:3,reward:80},{id:"m3",s:"60\uCD08 \uB77C\uC774\uB529",t:"\uD55C \uD310\uC5D0 60\uCD08 \uB77C\uC774\uB529",k:"time",goal:60,reward:120},{id:"m4",s:"\uCF64\uBCF4 x4",t:"\uCF64\uBCF4 x4 \uB2EC\uC131",k:"combo",goal:4,reward:120},{id:"m5",s:"15,000\uC810",t:"\uD55C \uD310\uC5D0 15,000\uC810",k:"score",goal:15e3,reward:180},{id:"m6",s:"\uB204\uC801 \uD2B8\uB9AD 30",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 30\uD68C \uC131\uACF5",k:"totalTricks",goal:30,reward:180},{id:"m7",t:"\uCF54\uC778 \uB204\uC801 200\uAC1C \uBAA8\uC73C\uAE30",k:"totalCoins",goal:200,reward:120},{id:"m8",t:"\uCF64\uBCF4 x6 \uB2EC\uC131",k:"combo",goal:6,reward:150},{id:"m9",s:"20,000\uC810",t:"\uD55C \uD310\uC5D0 20,000\uC810",k:"score",goal:2e4,reward:200},{id:"m10",s:"\uD29C\uBE0C 6\uCD08",t:"\uD29C\uBE0C \uB77C\uC774\uB4DC 6\uCD08 \uBC84\uD2F0\uAE30",k:"tube",goal:6,reward:200},{id:"m11",s:"25,000\uC810",t:"\uD55C \uD310\uC5D0 25,000\uC810",k:"score",goal:25e3,reward:250},{id:"m12",s:"\uD2B8\uB9AD 15\uD68C",t:"\uC5D0\uC5B4 \uD2B8\uB9AD 15\uD68C \uC131\uACF5 (\uD55C \uD310)",k:"tricks",goal:15,reward:250},{id:"m13",s:"30,000\uC810",t:"\uD55C \uD310\uC5D0 30,000\uC810",k:"score",goal:3e4,reward:300},{id:"m14",s:"\uB204\uC801 \uD2B8\uB9AD 150",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 150\uD68C \uC131\uACF5",k:"totalTricks",goal:150,reward:300},{id:"m15",s:"\uCF64\uBCF4 x10",t:"\uCF64\uBCF4 x10 \uB2EC\uC131",k:"combo",goal:10,reward:300},{id:"m16",s:"35,000\uC810",t:"\uD55C \uD310\uC5D0 35,000\uC810",k:"score",goal:35e3,reward:300},{id:"m17",s:"\uD29C\uBE0C 8\uCD08",t:"\uD29C\uBE0C \uB77C\uC774\uB4DC 8\uCD08 \uBC84\uD2F0\uAE30",k:"tube",goal:8,reward:300},{id:"m18",s:"\uB204\uC801 \uD2B8\uB9AD 200",t:"\uC5D0\uC5B4 \uD2B8\uB9AD \uB204\uC801 200\uD68C \uC131\uACF5",k:"totalTricks",goal:200,reward:300}];for(let i of mo){let e=rt.find(t=>t.id===i.rider);e.cos.some(t=>t.excl===i.excl)||e.cos.push({n:i.n,style:i.style,mode:i.mode,micro:i.micro,c:i.c,price:0,excl:i.excl})}rg(rt,Ms);pg="bigwave_save_v1",ug=()=>({coins:0,best:{},unlocked:["jun"],done:[],prog:{},owned:{},wear:{},sel:"jun",q:"auto",vol:.8,music:!0,tut:0,spot:"waikiki",spots:["waikiki"],spotBest:{},v:4});xo=(i,e)=>e>0&&!i.unlocked.includes(rt[e].id)&&i.unlocked.includes(rt[e-1].id)&&rt[e].need.every(t=>i.done.includes(t))});var _w=sb(()=>{hl();di();h0();sa();_d();nf();Z0();uf();gg();gf();lo();af();var G=i=>document.getElementById(i),Ts=i=>[...document.querySelectorAll(i)],Lg=new URLSearchParams(location.search),H=mg();Qe.vol=H.vol;Qe.music=H.music;var at=i=>Math.floor(i).toLocaleString("ko-KR"),Sf=navigator.userAgent,NS=/iP(hone|ad|od)/.test(Sf)||/Macintosh/.test(Sf)&&navigator.maxTouchPoints>1,zf=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,wf=NS||/Android|Mobi/.test(Sf);for(let i of["gesturestart","gesturechange","gestureend","dblclick"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{(i.touches.length>1||!i.target.closest(".box,.panel,input,.cards,#slist"))&&i.preventDefault()},{passive:!1});var bg=0;document.addEventListener("touchend",i=>{let e=Date.now();if(e-bg<320&&!i.target.closest("input")){i.preventDefault();let t=i.target.closest("button,.portrait");t&&!t.classList.contains("cb")&&t.click()}bg=e},{passive:!1});for(let i of["touchend","pointerup","keydown","click"])document.addEventListener(i,()=>{(!Qe.ctx||Qe.ctx.state!=="running")&&Qe.unlock()},!0);document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("click",i=>{i.target.closest("button:not(.cb)")&&We.click()},!0);var Fl=0,Dg=1;async function Gl(i,e=1){let t=await fetch(i);if(!t.ok)throw new Error(i);if(!t.body||!t.body.getReader){let c=await t.arrayBuffer();return Fl+=e,vf(),c}let n=+t.headers.get("content-length")||5e5,s=t.body.getReader(),r=[],a=0,o=0;for(;;){let{done:c,value:l}=await s.read();if(c)break;r.push(l),a+=l.length;let h=Math.min(e,e*a/n);Fl+=h-o,o=h,vf()}return Fl+=e-o,vf(),await new Blob(r).arrayBuffer()}function vf(){G("lbar").style.width=Math.min(100,Fl/Dg*100)+"%"}var kg=(i,e)=>URL.createObjectURL(new Blob([i],{type:e})),US=new hi;async function $s(i,e,t){let n=kg(await Gl("assets/"+i+".webp"),"image/webp"),s=await US.loadAsync(n);return setTimeout(()=>URL.revokeObjectURL(n),5e3),e&&(s.wrapS=s.wrapT=oi),t&&(s.colorSpace=vt),s.anisotropy=Math.min(8,it.capabilities.getMaxAnisotropy()),s}var it;try{it=new Lc({canvas:G("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(i){throw G("ltxt").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C WebGL\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694.",i}it.toneMapping=no;it.toneMappingExposure=1;it.shadowMap.enabled=!0;it.shadowMap.type=nd;G("gl").addEventListener("webglcontextlost",i=>{i.preventDefault()});G("gl").addEventListener("webglcontextrestored",()=>location.reload());var Ng=[{dpr:1,px:9e5,spray:.4,sh:0},{dpr:1.75,px:18e5,spray:.7,sh:1024},{dpr:wf?3:2,px:wf?32e5:45e5,spray:1,sh:2048}],As=2,Wl=1,gi=new Xa,ji=new kt(55,1,.1,6e3),fa=xd();gi.add(fa.mesh);var ln=new Xa,mi=new kt(28,1,.1,500),Uo=xd().mesh;Uo.material.uniforms.uSky=fa.U.uSky;Uo.renderOrder=-10;Uo.frustumCulled=!1;ln.add(Uo);var To=new ui(16773340,2.4);To.position.copy(so).multiplyScalar(20);gi.add(To,To.target);gi.add(new Qc(13625087,1923686,.6));var kn=new ui(16774378,1.7);kn.position.set(1.6,3.4,4);kn.castShadow=!0;Object.assign(kn.shadow.camera,{left:-1.6,right:1.6,top:2.4,bottom:-1,near:1,far:12});kn.shadow.bias=-4e-4;kn.shadow.normalBias=.015;kn.shadow.radius=4;ln.add(kn);var Ug=new ui(16768184,2);Ug.position.set(-3,3,-3);ln.add(Ug);var Fg=new ui(14216447,1.1);Fg.position.set(3,2.4,-3);ln.add(Fg);var Og=new ui(16773350,.7);Og.position.set(-3,1.6,3.5);ln.add(Og);var Wt,Ee,ws={},Ki="load",hn=!1,jn=0,Nn="select",cn=0,Sn=0,Kn=!1,ii=.25,Ao=0,ar=0,Ef={},Ro=0,pa=0;function Bg(){let i=document.documentElement;return[Math.round(innerWidth||i.clientWidth),Math.round(innerHeight||i.clientHeight)]}var Co=()=>{Hf(),Hg()};function Hf(){let[i,e]=Bg(),t=Ng[As];Ro=i,pa=e;let n=document.documentElement.style;n.setProperty("--app",e+"px"),n.setProperty("--vh",e/100+"px");let s=Math.min(devicePixelRatio||1,t.dpr);s=Math.min(s,Math.sqrt(t.px/(i*e))),s=Math.max(.6,s*Wl),it.setPixelRatio(s),it.setSize(i,e,!1),ji.aspect=mi.aspect=i/e,ji.updateProjectionMatrix(),mi.updateProjectionMatrix()}function Xl(i){As=i,Wl=1;let e=Ng[i];Wt&&(Wt.ocean.setQuality(i),Wt.spray.clear(),Wt.spray.cap=Math.floor(Wt.spray.max*e.spray),Wt.spray.i=0),kn.castShadow=e.sh>0,e.sh&&kn.shadow.mapSize.x!==e.sh&&(kn.shadow.mapSize.set(e.sh,e.sh),kn.shadow.map&&(kn.shadow.map.dispose(),kn.shadow.map=null)),Hf()}function Tf(){Of=!1,Qg=0,Xl({high:2,mid:1,low:0}[H.q]??2)}var Yl=()=>{scrollTo(0,0),Co();for(let i of[120,350,800])setTimeout(Co,i)};addEventListener("resize",Co);addEventListener("orientationchange",Yl);addEventListener("pageshow",Yl);window.visualViewport&&visualViewport.addEventListener("resize",Co);window.screen.orientation&&window.screen.orientation.addEventListener("change",Yl);document.addEventListener("visibilitychange",()=>{document.hidden||Yl()});setInterval(()=>{let[i,e]=Bg();(i!==Ro||e!==pa)&&Co()},500);var xg={title:["#1d3a52","#0a1c2a"],select:["#3a566a","#0a1c2a"],spots:["#0b2a3c","#061624"],hud:["#0b2a3c","#0a2233"]};function FS(i){let[e,t]=xg[i]||xg.hud;document.documentElement.style.backgroundColor=t,document.body.style.backgroundColor=t,G("cap").style.backgroundColor=e}var Zl={},Po=(i,e)=>Zl[i.id+e]||"assets/p_"+i.id+"0.webp";async function vo(i){return ws[i]?ws[i]:yf[i]||(yf[i]=(async()=>{let[t,n]=await Promise.all([Gl("assets/"+i+".glb",4),Gl("assets/"+i+"_skin_lo.webp",1)]),s=kg(n,"image/webp"),r=await R0(t,s);return setTimeout(()=>URL.revokeObjectURL(s),5e3),r.tex.anisotropy=Math.min(8,it.capabilities.getMaxAnisotropy()),ws[i]=r,Af.push(()=>OS(i,r)),r})().catch(t=>{throw delete yf[i],t}))}var yf={},Af=[];async function OS(i,e){if(As===0)return;let t=await $s(i+"_skin",0,1);t.flipY=!1;let n=e.tex;e.tex=t;for(let s of["s","g"]){let r=Ef[i+s];if(r)for(let a of["body","shorts"])r.meshes[a]&&(r.meshes[a].material.map=t)}n.dispose()}async function Ol(){for(;Af.length;)try{await Af.shift()()}catch{}}function Jl(i,e){let t=i+e;return Ef[t]||(Ef[t]=new vl(ws[i],e))}function zg(i){it.toneMapping=nl,it.toneMappingExposure=.92,it.render(ln,i),it.toneMapping=no,it.toneMappingExposure=1}var bn=new ct;ln.add(bn);var Kt=null,Qt=null;function BS(i){i.sand.repeat.set(35,35);let e=new Ge(new qc(70,64).rotateX(-Math.PI/2),new ft({map:i.sand,roughness:1,bumpMap:i.sand,bumpScale:.6}));e.receiveShadow=!0,ln.add(e);let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(30,20,10,.5)"),s.addColorStop(1,"rgba(30,20,10,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new Ge(new hs(1.1,.9).rotateX(-Math.PI/2),new pn({map:new ci(t),transparent:!0,depthWrite:!1}));r.position.y=.005,ln.add(r),ln.fog=new Dc(11123915,25,110);let a=new Ge(new Qr(60,400,64).rotateX(-Math.PI/2),new pn({color:4161434,fog:!0}));a.position.y=-.05,ln.add(a)}function Rf(i,e,t){if(!ws[i.id])return;let n=Jl(i.id,"s");Qt&&Qt!==n&&bn.remove(Qt.group),Qt=n,bn.add(n.group),n.setCostume(i.cos[e]),n.setSilhouette(t?1:0),Kt&&bn.remove(Kt),Kt=t?null:pl([i.color,i.cos[e].c[1],"#cfd8de"]),Kt&&(Kt.position.set(.62,.95,-.6),Kt.rotation.order="ZYX",Kt.rotation.set(Math.PI/2,.35,-.07),Kt.scale.setScalar(.92),bn.add(Kt))}function zS(){let i=innerWidth,e=innerHeight,t=document.querySelector(".panel"),n,s=G("portrait"),r=s.offsetLeft+s.offsetWidth;if(i>e)n={x:r-10,y:30,w:Math.max(140,(t.offsetLeft||i*.55)-r+10),h:e-30};else{let a=Math.max(60,document.querySelector(".top").getBoundingClientRect().bottom+4),o=Kn?Math.max(i*.16,r-6):i*.16;n={x:o,y:a,w:Math.min(i*.8,i-o),h:(t.offsetTop||e*.55)-a+2}}return n}function Hg(){let i=document.querySelector(".panel"),e=G("select").style;e.setProperty("--sh",i.offsetTop+8+"px"),e.setProperty("--sw",i.offsetLeft+"px")}var Ss=null;function HS(i,e,t,n,s){let r=s.height,a=0,o=r*1.06,c=r*.5,h=o*t/Math.max(120,n.h-16)/(2*Math.tan(bs.degToRad(i.fov/2)));i.position.set(0,c+.25*(1-a),h),i.lookAt(0,c,0),i.setViewOffset(e,t,e/2-(n.x+n.w/2),t/2-(n.y+n.h/2),e,t),i.updateProjectionMatrix()}var Io={},VS=(i,e)=>Io[i.id+e]||Po(i,e);function Cf(i){for(let e=1;e<i.cos.length;e++){let t=i.id+e;if(Io[t])continue;let n=Jl(i.id,"s"),s=Qt;s&&bn.remove(s.group),Kt&&(Kt.visible=!1),bn.add(n.group);let r=bn.rotation.y;n.setCostume(i.cos[e]),n.setSilhouette(0),n.pose(_l(1,n.L.fem)),bn.rotation.y=.3;let a=360,o=480,c=it.getPixelRatio(),l=new kt(24,a/o,.1,500),h=n.L,u=h.neck+.012,d=u-h.height*.31;l.position.set(0,d+.05,h.height*.62/(2*Math.tan(bs.degToRad(12)))),l.lookAt(0,d,0);let f=innerWidth,g=innerHeight,b=Math.min(1,f/a,g/o),m=Math.floor(a*b),p=Math.floor(o*b);it.setViewport(0,0,m,p),it.setScissor(0,0,m,p),it.setScissorTest(!0),zg(l);let y=document.createElement("canvas");y.width=Math.floor(m*c),y.height=Math.floor(p*c);let v=y.getContext("2d");try{v.drawImage(it.domElement,0,it.domElement.height-y.height,y.width,y.height,0,0,y.width,y.height);let x=y.toDataURL("image/jpeg",.9);Io[t]=x}catch{}it.setScissorTest(!1),it.setViewport(0,0,f,g),bn.remove(n.group),s&&bn.add(s.group),Kt&&(Kt.visible=!0),bn.rotation.y=r}}var GS=i=>'<span class="stars">'+"\u2605".repeat(i)+"<i>"+"\u2605".repeat(6-i)+"</i></span>";function ql(){or("spots"),Vg()}function Vg(){Ts(".coins").forEach(i=>i.textContent=at(H.coins)),H.spots.includes(H.spot)||(H.spot="waikiki"),G("slist").innerHTML=_t.map((i,e)=>{let t=H.spots.includes(i.id),n=H.spotBest[i.id];return'<button class="spot'+(i.id===H.spot?" sel":"")+(t?"":" locked")+'" data-s="'+i.id+'"><img alt="" src="assets/s_'+i.id+'.webp"><div class="lv lv'+i.stars+'">'+i.lv+'</div><div class="pay"><span class="coin">x'+i.coin.toFixed(1)+'</span></div><div class="stx"><div class="sh"><b>'+i.n+"</b>"+GS(i.stars)+"</div><small>"+i.loc+(n?" \xB7 \uCD5C\uACE0 "+at(n):"")+"</small><p>"+(t?i.desc:"\u{1F512} "+_t[e-1].n+"\uC5D0\uC11C \uD55C \uD310\uC5D0 "+at(i.need)+"\uC810 \xB7 \uBCF4\uC0C1 "+at(i.prize)+" \uCF54\uC778")+"</p></div></button>"}).join(""),G("bPlay").textContent=of(H.spot).n+"\uC5D0\uC11C \uD30C\uB3C4 \uD0C0\uAE30"}G("slist").onclick=i=>{let e=i.target.closest(".spot");if(!e)return;let t=_t.findIndex(s=>s.id===e.dataset.s);if(!H.spots.includes(_t[t].id))return ma(_t[t-1].n+"\uC5D0\uC11C "+at(_t[t].need)+"\uC810\uC744 \uB118\uAE30\uBA74 \uC5F4\uB824\uC694");H.spot=_t[t].id,Zt(H);let n=G("slist").scrollTop;Vg(),G("slist").scrollTop=n};G("bPlay").onclick=()=>Xf(cn,!0);G("bSBack").onclick=()=>{or("select"),xn()};function WS(i){Ee.spot=i;let e=Wt.ocean.U;e.HOR.value.set(...i.sky[0]),e.uZen.value.set(...i.sky[1]),e.uGrade.value.set(i.sky[2],i.sky[3]),e.uLight.value.set(...i.light),e.uDeep.value.set(...i.deep),e.uMid.value.set(...i.mid),e.uGlow.value.set(...i.glow),e.uWx.value.set(1+(i.storm||0)*2.5+(i.stars-1)*.15,0),Wt.spray.mat.uniforms.uLight.value.set(...i.light),To.color.setHex(i.sun),To.intensity=i.storm?1.6:2.4,Wt.coast.set(i)}function or(i){Ki=i,FS(i);for(let e of["title","select","spots","hud"])G(e).classList.toggle("on",e===i);i==="title"&&jl()}var vg;function ma(i){G("toast").textContent=i,G("toast").classList.add("on"),clearTimeout(vg),vg=setTimeout(()=>G("toast").classList.remove("on"),2e3)}function jl(){ir();let i=Math.max(0,...Object.values(H.best));G("tbest").innerHTML=(H.m&&H.m.title?'<span class="ttag">\u{1F3C5} '+H.m.title+"</span><br>":"")+(i?"\uCD5C\uACE0 \uAE30\uB85D "+at(i)+"\uC810 \xB7 ":"")+'<span class="coin">'+at(H.coins)+"</span>"+(xf(H).some(e=>e.o.price<=H.coins)?'<br><span style="color:var(--gold);font-weight:800">\u{1F457} \uC0B4 \uC218 \uC788\uB294 \uC758\uC0C1\uC774 \uC788\uC5B4\uC694!</span>':"")}var sr=i=>H.unlocked.includes(i.id),xi=i=>H.wear[i.id]||0,da=(i,e)=>e===0||(H.owned[i.id]||[]).includes(e),yg=i=>Ms.find(e=>e.id===i),XS=i=>i.k==="combo"?(H.prog[i.id]||0)+"/"+i.goal:at(Math.min(i.goal,H.prog[i.id]||0))+"/"+at(i.goal);function xn(){let i=rt[cn],e=sr(i),t=Nn==="shop"?Sn:xi(i);document.documentElement.style.setProperty("--ac",i.color),Ts(".coins").forEach(u=>u.textContent=at(H.coins));let n=G("cards").scrollLeft;G("cards").innerHTML=rt.map((u,d)=>{let f=sr(u),g=f?"":'<div class="locki">\u{1F512}'+u.need.map(b=>"<i>"+yg(b).s+"</i>").join("")+"</div>";return'<button class="card'+(d===cn?" sel":"")+(f||xo(H,d)?"":" sil")+'" style="--c:'+u.color+'" data-i="'+d+'"><img alt="" src="'+Po(u,f?xi(u):0)+'">'+g+(f&&u.cos.some((b,m)=>!da(u,m)&&b.price<=H.coins)?'<i class="new"></i>':"")+"<span>"+(f?u.name:xo(H,d)?u.name+" \uC601\uC785":"???")+"</span></button>"}).join("");{let u=G("cards");if(u.scrollLeft=n,u._c!==cn){u._c=cn;let d=u.children[cn];u.scrollLeft=d.offsetLeft-u.clientWidth/2+d.clientWidth/2}}let s=xo(H,cn),r=e||s,a=t===0||!!Zl[i.id+t],o=Io[i.id+t];G("select").classList.toggle("shopping",Nn==="shop"),G("select").classList.toggle("hero",!0),G("select").classList.toggle("ins",!1),G("portrait").className="portrait"+(r?"":" sil");let c=Po(i,e?t:0);if(G("pimg").getAttribute("src")!==c){let u=G("pimg");u.src=c,u.classList.remove("in"),u.offsetWidth,u.classList.add("in"),G("herobg").style.backgroundImage="url("+c+")"}G("herobg").style.display=r?"":"none",o&&!a&&(G("iimg").src=o,G("iname").textContent=i.cos[t].n),G("hname").textContent=r?i.name:"\uC7A0\uAE34 \uB77C\uC774\uB354",G("pname").textContent=i.name,G("hrole").textContent=i.role,G("hbest").textContent=e&&H.best[i.id]?"\uCD5C\uACE0 "+at(H.best[i.id]):"",G("bZoom").textContent=Kn?"\u{1F4F7} \uD504\uB85C\uD544 \uBCF4\uAE30":"\u{1F504} 3D \uBCF4\uAE30",G("cname").textContent=e?i.name:"\uC7A0\uAE34 \uB77C\uC774\uB354",G("crole").textContent=i.role,G("cbest").textContent=e&&H.best[i.id]?"\uCD5C\uACE0 "+at(H.best[i.id]):"",s&&(G("hbest").textContent="\uC601\uC785\uD560 \uC218 \uC788\uC5B4\uC694!"),G("cdesc").textContent=r?i.desc:"\uBBF8\uC158\uC744 \uB2EC\uC131\uD574 \uC0C8 \uB77C\uC774\uB354\uB97C \uC601\uC785\uD558\uC138\uC694.",G("stats").innerHTML=fg.map(([u,d])=>'<div class="stat"><label>'+d+'</label><div><i style="width:'+i.st[u]*10+'%"></i></div><u>'+i.st[u]+"</u></div>").join(""),G("stats").style.display=!e&&innerHeight<900&&innerWidth<innerHeight?"none":"",G("need").style.display=e?"none":"",G("need").innerHTML=e?"":(i.price?'<div class="'+(H.coins>=i.price?"ok":"")+'"><span>\uC601\uC785 \uBE44\uC6A9</span><span class="coin">'+at(i.price)+"</span></div>":"")+(sr(rt[cn-1])?"":"<div><span>\uBA3C\uC800 \uC55E \uB77C\uC774\uB354\uB97C \uD574\uAE08\uD558\uC138\uC694</span></div>")+i.need.map(u=>{let d=yg(u),f=H.done.includes(u);return'<div class="'+(f?"ok":"")+'"><span>'+(f?"\u2713 ":"")+d.t+"</span><span>"+XS(d)+"</span></div>"}).join(""),G("selBody").style.display=Nn==="shop"?"none":"",G("shopBody").style.display=Nn==="shop"?"":"none",G("selT").textContent=Nn==="shop"?"\uC758\uC0C1 \uC0C1\uC810":"\uB77C\uC774\uB354 \uC120\uD0DD",G("bShop").disabled=!e;let l=e?i.cos.filter((u,d)=>!da(i,d)&&u.price<=H.coins).length:0;G("bShop").innerHTML="\u{1F457} \uC758\uC0C1 \uC0C1\uC810"+(l?'<span class="badge">\uC0B4 \uC218 \uC788\uC5B4\uC694 '+l+"</span>":""),G("bZoom").style.visibility=e?"":"hidden";let h=G("bGo");if(Nn==="shop"){G("items").innerHTML=i.cos.map((d,f)=>d.excl&&!da(i,f)?"":'<button class="item'+(f===Sn?" sel":"")+(d.micro?" prem":"")+'" data-i="'+f+'"><img alt="" src="'+VS(i,f)+'"><div>'+(d.micro?"<em>\u2605 \uD504\uB9AC\uBBF8\uC5C4</em>":"")+"<b>"+d.n+"</b>"+(d.excl?'<em class="ex">\u2605 \uBBF8\uC158 \uD55C\uC815</em>':"")+"<small>"+(xi(i)===f?'<span class="ok">\uCC29\uC6A9 \uC911</span>':d.excl?'<span class="ok">\uBBF8\uC158 \uBCF4\uC0C1</span>':da(i,f)?"\uBCF4\uC720":'<span class="coin'+(d.price<=H.coins?" can":"")+'">'+at(d.price)+"</span>")+"</small></div></button>").join("");let u=i.cos[Sn];h.disabled=xi(i)===Sn,h.textContent=xi(i)===Sn?"\uCC29\uC6A9 \uC911":da(i,Sn)?"\uCC29\uC6A9\uD558\uAE30":H.coins>=u.price?at(u.price)+" \uCF54\uC778\uC73C\uB85C \uAD6C\uB9E4":at(u.price-H.coins)+" \uCF54\uC778\uC774 \uB354 \uD544\uC694\uD574\uC694 ("+at(H.coins)+"/"+at(u.price)+")",G("note").textContent="\uD30C\uB3C4 \uC704 \uCF54\uC778\uACFC \uC810\uC218\xB7\uD2B8\uB9AD \uBCF4\uB108\uC2A4\uB85C \uBAA8\uC544\uC694"}else s?(h.disabled=!1,h.textContent=H.coins>=i.price?at(i.price)+" \uCF54\uC778\uC73C\uB85C \uC601\uC785":at(i.price-H.coins)+" \uCF54\uC778\uC774 \uB354 \uD544\uC694\uD574\uC694 ("+at(H.coins)+"/"+at(i.price)+")",G("note").textContent=""):(h.disabled=!e||!ws[i.id],h.textContent=e?ws[i.id]?"\uB2E4\uC74C \xB7 \uC11C\uD551 \uC7A5\uC18C \uC120\uD0DD":"\uBD88\uB7EC\uC624\uB294 \uC911\u2026":"\u{1F512} \uC7A0\uAE40",G("note").textContent="");Rf(i,t,!e),Hg()}async function Gg(i){cn=i,Sn=xi(rt[i]);let e=rt[i];if(sr(e)&&(H.sel=e.id,Zt(H)),ar=3,xn(),!ws[e.id]){Qt&&(bn.remove(Qt.group),Qt=null),Kt&&(bn.remove(Kt),Kt=null);try{await vo(e.id)}catch{ma("\uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694");return}}await Ol(),Cf(e),cn===i&&xn()}G("cards").onclick=i=>{let e=i.target.closest(".card");if(!e)return;let t=+e.dataset.i;if(Nn==="shop"&&!sr(rt[t]))return ma("\uC7A0\uAE34 \uB77C\uC774\uB354\uC608\uC694");Gg(t)};G("items").onclick=i=>{let e=i.target.closest(".item");e&&(Sn=+e.dataset.i,xn())};G("portrait").onclick=()=>{Kn&&(Kn=!1,xn())};G("bZoom").onclick=()=>{Kn=!1,ii=.3,ar=4,xn()};G("inset").onclick=()=>{Kn=!1,ii=.3,ar=4,xn()};G("bShop").onclick=()=>{Nn="shop",Kn=!1,ii=.3,Sn=xi(rt[cn]),xn()};G("bBack").onclick=()=>{Nn==="shop"?(Nn="select",Kn=!1,xn()):or("title")};G("bStart").onclick=()=>So();function So(i){Nn="select",Kn=!1,or("select"),Gg(i??Math.max(0,rt.findIndex(e=>e.id===H.sel)))}G("bGo").onclick=()=>{let i=rt[cn];if(Nn==="select"){if(sr(i))return ql();if(!xo(H,cn))return;if(H.coins<i.price)return ma("\uCF54\uC778\uC774 "+at(i.price-H.coins)+"\uAC1C \uBD80\uC871\uD574\uC694");H.coins-=i.price,H.unlocked.push(i.id),H.sel=i.id,Zt(H),We.buy(),xn(),Wf([i],xn);return}let e=i.cos[Sn];if(!da(i,Sn)){if(H.coins<e.price)return ma("\uCF54\uC778\uC774 "+(e.price-H.coins)+"\uAC1C \uBD80\uC871\uD574\uC694");H.coins-=e.price,(H.owned[i.id]=H.owned[i.id]||[]).push(Sn),We.buy(),ma(e.n+" \uAD6C\uB9E4 \uC644\uB8CC!")}H.wear[i.id]=Sn,Zt(H),xn()};{let i=null,e=G("stage");e.onpointerdown=t=>{i={x:t.clientX},Ao=0,e.setPointerCapture(t.pointerId)},e.onpointermove=t=>{if(!i)return;let n=(t.clientX-i.x)*.012;i.x=t.clientX,ii+=n,Ao=n*40,ar=4},e.onpointerup=e.onpointercancel=()=>{i=null}}function Es(i,e){let t=G("mbox");t.className="box"+(e?" "+e:""),t.innerHTML=i,t.scrollTop=0;let n=t.querySelector(".stickyr");if(n){let s=document.createElement("div");for(s.className="mbody";t.firstChild!==n;)s.appendChild(t.firstChild);t.prepend(s),n.className="rfoot",t.classList.add("split")}G("modal").classList.add("on")}function Lo(){G("modal").classList.remove("on")}var qS='<div class="stickyr"><button class="btn sub" data-close>\uB2EB\uAE30</button></div>',tr=(i,e)=>'<div class="tl"><h3>'+i+"</h3>"+e.map(([t,n])=>"<div><span>"+t+"</span><b>"+n+"</b></div>").join("")+"</div>",_g='<div class="stickyr"><button class="btn" data-close>\uB2EB\uAE30</button></div>',Mg=()=>tr("\uACF5\uC911 \uAE30\uC220 \xB7 \uBC84\uD2BC",[["\uC2A4\uD540: 360. \uAFB9 \uB204\uB974\uBA74 540\xB7720\xB7900","\uC2A4\uD540"],["\uBC31\uD50C\uB9BD \xB7 \uD504\uB860\uD2B8\uD50C\uB9BD \xB7 \uB85C\uB370\uC624 \uD50C\uB9BD","\uD50C\uB9BD"],["\uC288\uD37C\uB9E8 \xB7 \uC54C\uB9AC\uC6C1 \xB7 \uC1FC\uBE57","\uC2A4\uD398\uC15C"],["\uC778\uB514 \xB7 \uBA54\uC18C\uB4DC \xB7 \uBBA4\uD2B8 \uADF8\uB7A9 \xB7 \uBC31 \uC544\uCE58 \uC5D0\uC5B4 (\uC548\uC804, \uAFB9 \uB204\uB974\uBA74 \uB871)","\uADF8\uB7A9"]])+tr("\uACF5\uC911 \uAE30\uC220 \xB7 \uC2A4\uC640\uC774\uD504",Object.values(Ys).filter(i=>i.how).map(i=>[i.n,i.how]))+tr("\uD30C\uB3C4 \uC704 \uAE30\uC220",[["\uD30C\uB3C4 \uC704\uCABD: \uC2A4\uB0C5 \xB7 \uD50C\uB85C\uD130 \xB7 \uB808\uC774\uBC31","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uB3C4 \uC911\uAC04: \uCEF7\uBC31 \xB7 360 \uC2AC\uB77C\uC774\uB4DC","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uB3C4 \uC544\uB798\uCABD: \uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 \uCEF7\uBC31 \xB7 \uC18C\uC6B8 \uC544\uCE58","\uBCF4\uB77C \uBC84\uD2BC"],["\uD30C\uC6CC \uCE74\uBE59","\uD06C\uAC8C \uD55C \uBC88 \uD134"],["\uB9AC\uC5D4\uD2B8\uB9AC","\uAF2D\uB300\uAE30\uC5D0\uC11C \uAE09\uBC18\uC804"],["\uD29C\uBE0C \uB77C\uC774\uB4DC (\uC2A4\uD1A8\uB85C \uB354 \uAE4A\uAC8C)","\uD29C\uBE0C \uC544\uB798\uCABD"],["\uD074\uB85C\uC988\uC544\uC6C3 \uB3CC\uD30C","\uC810\uD504\xB7\uD50C\uB85C\uD130"],["\uCD94\uACA9 \uD0C8\uCD9C","\uB05D\uAE4C\uC9C0 \uB3C4\uB9DD"]])+tr("\uC810\uC218 \uD301",[["\uB9E4\uBC88 \uB2E4\uB978 \uAE30\uC220\uC744 \uC4F0\uC138\uC694. \uAC19\uC740 \uAE30\uC220\uC744 \uBC18\uBCF5\uD558\uBA74 \uC810\uC218\uAC00 \uC904\uC5B4\uC694","\uB2E4\uC591\uC131"],["\uAE30\uC220\uC744 \uC774\uC5B4 \uAC00\uBA74 \uBC30\uC218 \uCD5C\uB300 x10","\uCF64\uBCF4"],[hf.map(i=>i.n).join(", "),"\uC774\uB984 \uCF64\uBCF4"]]),nr="daily",Do=i=>Math.floor(i).toLocaleString("ko-KR"),jS=i=>({time:"\uCD08",tube:"\uCD08",clean:"\uCD08",sweet:"\uCD08",spotTime:"\uCD08",dist:"m",totalDist:"m",totalTime:"\uCD08",score:"\uC810",spotScore:"\uC810",riderScore:"\uC810"})[i.k]||"";function KS(i,e){let t=jS(e),n=s=>(e.k==="totalDist"||e.k==="dist",Do(s));return n(i)+t+" / "+n(e.goal)+t}function YS(i){return'<span class="mrw"><span class="coin">'+Do(i.reward)+"</span></span>"}function ZS(i){let e=i.outfit&&mo.find(t=>t.excl===i.outfit);return!i.title&&!e?"":'<div class="mcos">'+(i.title?"\u{1F3C5} \uCE6D\uD638 \u300C"+i.title+"\u300D":"")+(i.title&&e?" \xB7 ":"")+(e?"\u{1F457} "+rt.find(t=>t.id===e.rider).name+" \uC804\uC6A9 \u300C"+e.n+"\u300D":"")+"</div>"}function Wg(i,e){let t=Math.min(i.goal,e.v),n=Math.round(t/i.goal*100),s="mis"+(e.claimed?" done":e.done?" claim":"")+(e.locked?" lock":""),r=e.claimed?'<span class="mstate">\u2713 \uBC1B\uC74C</span>':e.done?'<button class="btn claimb" data-claim="'+i.id+'">\uBC1B\uAE30</button>':e.locked?'<span class="mstate">\u{1F512}</span>':'<span class="mstate">'+n+"%</span>",a=i.prev?'<em class="tier">\uB2E4\uC74C \uB2E8\uACC4</em>':"";return'<div class="'+s+'" data-mid="'+i.id+'"><div class="mm"><div class="mt"><span>'+(e.claimed?"\u2713 ":"")+i.t+a+"</span>"+YS(i)+"</div>"+ZS(i)+'<div class="bar"><i style="width:'+(e.locked?0:n)+'%"></i></div><small><span>'+(e.locked?"\uC774\uC804 \uBBF8\uC158\uC744 \uC644\uB8CC\uD558\uBA74 \uC5F4\uB824\uC694":e.done&&!e.claimed?"\uC644\uB8CC! \uBCF4\uC0C1\uC744 \uBC1B\uC73C\uC138\uC694":KS(t,i))+"</span></small></div>"+r+"</div>"}function JS(i){let e=!ha(H,i)&&!H.done.includes(i.id);return{v:og(H,i),done:H.done.includes(i.id),claimed:Js(H,i),locked:e}}var QS=i=>i.map(e=>[e,JS(e)]).sort((e,t)=>{let n=s=>s[1].done&&!s[1].claimed?0:s[1].locked?3:s[1].claimed?2:1;return n(e)-n(t)});function $S(){_s(H);let i=H.m,e=i.daily,t=i.streak,n=new Date,s=n.getMonth()+1+"\uC6D4 "+n.getDate()+"\uC77C",r=e.ids.map(u=>{let d=Zs.find(m=>m.id===u),f=e.done.includes(u),g=e.claimed.includes(u),b=Math.min(d.goal,e.prog[u]||0);return Wg(d,{v:b,done:f,claimed:g,locked:!1})}).join(""),a=e.claimed.length>=3,o='<div class="mbox2'+(e.bonus?" done":a?" claim":"")+'"><div><b>\u{1F381} \uC624\uB298\uC758 \uBBF8\uC158 3\uAC1C \uBAA8\uB450 \uC644\uB8CC</b><small>'+e.claimed.length+' / 3 \uBC1B\uC74C \xB7 \uBCF4\uB108\uC2A4 <span class="coin">'+Pl+"</span></small></div>"+(e.bonus?'<span class="mstate">\u2713 \uBC1B\uC74C</span>':a?'<button class="btn claimb" data-mbonus="1">\uC0C1\uC790 \uC5F4\uAE30</button>':'<span class="mstate">'+e.claimed.length+"/3</span>")+"</div>",c=(Math.max(1,t.n)-1)%7+1,l=t.claimed===t.last,h='<div class="mbox2 streak'+(l?" done":" claim")+'"><div><b>\u{1F525} \uC5F0\uC18D \uC811\uC18D '+t.n+'\uC77C\uC9F8</b><div class="sdots">'+kl.map((u,d)=>'<i class="'+(d<c?"on":"")+(d===6?" big":"")+'">'+(d===6?"\u{1F381}":d+1)+"<small>"+u+"</small></i>").join("")+"</div></div>"+(l?'<span class="mstate">\u2713 \uC624\uB298 \uBC1B\uC74C</span>':'<button class="btn claimb" data-mstreak="1">'+kl[c-1]+" \uBC1B\uAE30</button>")+"</div>";return'<div class="lead">'+s+"\uC758 \uC77C\uC77C \uBBF8\uC158\uC774\uC5D0\uC694. \uB9E4\uC77C \uC790\uC815(\uD604\uC9C0 \uC2DC\uAC04)\uC5D0 \uC0C8\uB85C\uC6B4 \uBBF8\uC158 3\uAC1C\uB85C \uBC14\uB00C\uC5B4\uC694.</div>"+h+r+o}function ew(){let i=H.m.claimed.length,e=i%ua,t=go(H);return'<div class="mbox2 chest'+(t?" claim":"")+'"><div><b>\u{1F9F0} \uBCF4\uB108\uC2A4 \uC0C1\uC790</b><small>\uBBF8\uC158 \uBCF4\uC0C1 '+ua+"\uAC1C\uB9C8\uB2E4 \uC5F4\uB824\uC694 \xB7 "+(t?"\uC0C1\uC790\uAC00 \uC900\uBE44\uB410\uC5B4\uC694!":e+" / "+ua)+' \xB7 <span class="coin">'+Il+"</span></small></div>"+(t?'<button class="btn claimb" data-mchest="1">\uC0C1\uC790 \uC5F4\uAE30</button>':'<span class="mstate">'+e+"/"+ua+"</span>")+"</div>"}function tw(){let i=H.m.titles;return i.length?'<div class="titles"><small>\uCE6D\uD638</small><button class="tt'+(H.m.title?"":" sel")+'" data-title="">\uC5C6\uC74C</button>'+i.map(e=>'<button class="tt'+(H.m.title===e?" sel":"")+'" data-title="'+e+'">'+e+"</button>").join("")+"</div>":""}function Vf(){_s(H),lg(H).length&&Zt(H);let i=s=>{if(s==="daily"){let r=H.m.daily;return r.done.filter(a=>!r.claimed.includes(a)).length+(!r.bonus&&r.claimed.length>=3?1:0)+(H.m.streak.claimed!==H.m.streak.last?1:0)}return Dn.filter(r=>r.cat===s&&H.done.includes(r.id)&&!Js(H,r)).length},e='<div class="mtabs">'+sg.map(([s,r])=>{let a=i(s);return'<button data-mtab="'+s+'" class="'+(nr===s?"sel":"")+'">'+r+(a?"<i>"+a+"</i>":"")+"</button>"}).join("")+"</div>",t;if(nr==="daily")t=$S();else{let s=Dn.filter(o=>o.cat===nr),r=s.filter(o=>Js(H,o)).length;t='<div class="lead">'+({rider:"\uBBF8\uC158\uC744 \uB2EC\uC131\uD558\uBA74 \uC0C8 \uB77C\uC774\uB354\uB97C \uCC28\uB840\uB85C \uC601\uC785\uD560 \uC218 \uC788\uC5B4\uC694.",run:"\uD55C \uD310 \uC548\uC758 \uBAA9\uD45C\uC608\uC694. \uC644\uB8CC\uD558\uBA74 \uB354 \uC5B4\uB824\uC6B4 \uB2E4\uC74C \uB2E8\uACC4\uAC00 \uC5F4\uB824\uC694.",spot:"\uC7A5\uC18C\uB9C8\uB2E4 \uC810\uC218\uC640 \uB77C\uC774\uB529 \uC2DC\uAC04 \uBBF8\uC158\uC774 \uC788\uC5B4\uC694.",crew:"\uC5EC\uC131 \uB77C\uC774\uB354\uC640 \uD568\uAED8 \uB2EC\uB824 \uBCF4\uC138\uC694.",collect:"\uB77C\uC774\uB354\xB7\uC758\uC0C1\xB7\uC7A5\uC18C\uB97C \uBAA8\uC73C\uBA74 \uD55C\uC815 \uCEEC\uB7EC\uC640 \uCE6D\uD638\uB97C \uBC1B\uC544\uC694.",life:"\uC624\uB798 \uD50C\uB808\uC774\uD560\uC218\uB85D \uC313\uC774\uB294 \uB204\uC801 \uAE30\uB85D\uC774\uC5D0\uC694."}[nr]||"")+" <b>"+r+" / "+s.length+"</b></div>"+QS(s).map(([o,c])=>Wg(o,c)).join("")}let n=bo(H);return'<div class="mhead"><h2>\uBBF8\uC158</h2><span class="pill glass coin coins">'+Do(H.coins)+"</span></div>"+e+ew()+tw()+t+'<div class="stickyr"><div class="row">'+(n?'<button class="btn" data-mclaimall="1">\u{1F381} \uBAA8\uB450 \uBC1B\uAE30 ('+n+")</button>":"")+'<button class="btn sub" data-close>\uB2EB\uAE30</button></div></div>'}function nw(i){i&&(nr=i),bi="missions",Es(Vf(),"missions"),ir()}function er(){if(bi!=="missions"||!G("modal").classList.contains("on"))return;let i=G("mbox").querySelector(".mbody")?.scrollTop||0;Es(Vf(),"missions");let e=G("mbox").querySelector(".mbody");e&&(e.scrollTop=i)}function ir(){let i=bo(H);document.querySelectorAll('[data-open="missions"]').forEach(e=>{let t=e.querySelector(".mdot");i&&!t&&(t=document.createElement("i"),t.className="mdot",e.appendChild(t)),t&&(i?t.textContent=i:t.remove()),e.classList.toggle("hasdot",!!i)})}function yo(i,e,t){let n=document.createElement("div");n.className="cfx";let s=i?i.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0},r=s.left+s.width/2,a=s.top+s.height/2;n.style.left=r+"px",n.style.top=a+"px";let o='<b class="cgain">+'+Do(e)+' <span class="coin"></span></b>'+(t?"<em>"+t+"</em>":"");for(let c=0;c<14;c++){let l=Math.random()*Math.PI*2,h=60+Math.random()*90;o+='<i style="--x:'+Math.round(Math.cos(l)*h)+"px;--y:"+Math.round(Math.sin(l)*h-40)+"px;animation-delay:"+(Math.random()*.12).toFixed(2)+'s"></i>'}n.innerHTML=o,document.body.appendChild(n),setTimeout(()=>n.remove(),1500),document.querySelectorAll(".coins").forEach(c=>{c.classList.remove("cbump"),c.offsetWidth,c.classList.add("cbump")})}function iw(i,e){let t=Nl(H,i);t&&(Zt(H),We.coin(),setTimeout(()=>We.coin(),90),setTimeout(()=>We.good(6),180),yo(e,t.coins,(t.title?"\u{1F3C5} \uCE6D\uD638 \u300C"+t.title+"\u300D \uD68D\uB4DD!":"")+(t.outfit?"\u{1F457} "+t.outfit.n+" \uD574\uAE08!":"")),er(),ir(),jl())}document.addEventListener("click",i=>{let e=i.target.closest("[data-mtab],[data-claim],[data-mbonus],[data-mstreak],[data-mchest],[data-mclaimall],[data-title],[data-mgo]");if(e){if(i.stopPropagation(),e.dataset.mtab){nr=e.dataset.mtab,er();let t=G("mbox").querySelector(".mbody");t&&(t.scrollTop=0);return}if(e.dataset.claim)return iw(e.dataset.claim,e);if(e.dataset.mbonus){let t=df(H);t&&(Zt(H),We.unlock(),yo(e,t.coins,"\u{1F381} \uC624\uB298\uC758 \uBBF8\uC158 \uBAA8\uB450 \uC644\uB8CC!"),er(),ir());return}if(e.dataset.mstreak){let t=ff(H);t&&(Zt(H),We.coin(),yo(e,t.coins,"\u{1F525} \uC5F0\uC18D \uC811\uC18D "+t.day+"\uC77C\uC9F8"),er(),ir());return}if(e.dataset.mchest){let t=pf(H);t&&(Zt(H),We.unlock(),yo(e,t.coins,"\u{1F9F0} \uBCF4\uB108\uC2A4 \uC0C1\uC790!"),er(),ir());return}if(e.dataset.mclaimall){let t=0,n=[];for(let o of Dn)if(H.done.includes(o.id)&&!Js(H,o)){let c=Nl(H,o.id);c&&(t+=c.coins,c.title&&n.push("\u{1F3C5} "+c.title),c.outfit&&n.push("\u{1F457} "+c.outfit.n))}let s=H.m.daily;for(let o of[...s.done])if(!s.claimed.includes(o)){let c=Nl(H,o);c&&(t+=c.coins)}let r=df(H);r&&(t+=r.coins);let a=ff(H);for(a&&(t+=a.coins);go(H);){let o=pf(H);t+=o.coins,n.push("\u{1F9F0} \uBCF4\uB108\uC2A4 \uC0C1\uC790")}Zt(H),We.unlock(),yo(e,t,n.join(" \xB7 ")),er(),ir(),jl();return}if(e.dataset.title!==void 0){H.m.title=e.dataset.title,Zt(H),er(),jl();return}if(e.dataset.mgo){Lo(),hn=!1,Ee.stop(),nw();return}}},!0);var Xg=new Set,Gf=[],Pf=!1,Sg=0;function sw(i){Gf.push(i),Pf||qg()}function qg(){let i=Gf.shift(),e=G("mtoast");if(!i){Pf=!1;return}Pf=!0,e.innerHTML="<b>\u{1F3AF} "+(i.cat==="daily"?"\uC77C\uC77C ":"")+"\uBBF8\uC158 \uC644\uB8CC!</b><span>"+i.t+'</span><small>\uBCF4\uC0C1 <span class="coin">'+i.reward+"</span> \xB7 \uBBF8\uC158\uC5D0\uC11C \uBC1B\uAE30</small>",e.classList.add("on"),setTimeout(()=>{e.classList.remove("on"),setTimeout(qg,350)},2600)}function rw(){if(Ki!=="hud"||!Ee||Ee.ended||hn)return;let i=performance.now();if(!(i-Sg<500)){Sg=i;for(let e of hg(H,Ee,Ee.ch.id,Ee.spot,Xg))sw(e)}}var wo={missions:()=>Vf(),help:()=>"<h2>\uC870\uC791\uBC95</h2>"+tr("\uAE30\uBCF8",[["\uC704(\uC67C\uCABD)\uB85C \uC624\uB974\uACE0 \uC544\uB798(\uC624\uB978\uCABD)\uB85C \uB0B4\uB824\uAC00\uC694","\uB4DC\uB798\uADF8"],["\uC704\uC544\uB798\uB85C \uC624\uB974\uB0B4\uB9AC\uBA74 \uBE68\uB77C\uC838\uC694","\uD38C\uD551"],["\uC18D\uB3C4 \uAC8C\uC774\uC9C0\uAC00 \uD770 \uC120\uC744 \uB118\uC73C\uBA74","\uC810\uD504"],["\uBE68\uAC04 \uC810\uC120 \uAE30\uC220\uC740 \uCC29\uC9C0\uC5D0 \uC2E4\uD328\uD558\uBA74 -"+Gt.fall+"\u26A1. \uADF8\uB7A9\uACFC \uC288\uD37C\uB9E8\uC740 \uC548\uC804","\uC8FC\uC758"],["\u26A0 \uC7A5\uC560\uBB3C\uC5D0 \uBD80\uB52A\uD788\uBA74 \uC5D0\uB108\uC9C0\uAC00 \uAE4E\uC5EC\uC694 (\uD574\uCD08\xB7\uBD80\uC720\uBB3C -8 ~ \uBC14\uC704 -30)","\uC7A5\uC560\uBB3C"],["\uBC14\uC9DD \uD53C\uD558\uAC70\uB098, \uC810\uD504\uD574 \uD2B8\uB9AD\uC744 \uC4F0\uBA70 \uB118\uC73C\uBA74 \uC810\uC218\uC640 \uC5D0\uB108\uC9C0 \uBCF4\uB108\uC2A4","\uD68C\uD53C"],["\uC5D0\uB108\uC9C0\uAC00 0\uC774 \uB418\uBA74 \uB05D. \uC624\uB798 \uD0C8\uC218\uB85D, \uC5B4\uB824\uC6B4 \uACF3\uC77C\uC218\uB85D \uBE68\uB9AC \uC904\uC5B4\uC694","\u26A1 \uC5D0\uB108\uC9C0"],["\uD070 \uD2B8\uB9AD\uC77C\uC218\uB85D \uB9CE\uC774 \uCDA9\uC804. \uCF64\uBCF4\xB7\uD29C\uBE0C\xB7\u26A1 \uC544\uC774\uD15C\uC73C\uB85C\uB3C4 \uCC44\uC6CC\uC694","\uCDA9\uC804"],["\uC18D\uB3C4\uB97C \uB0B4\uC11C \uD30C\uC6CC\uC874\uC744 \uB530\uB77C\uAC00\uBA74 \uC870\uAE08\uC529 \uCDA9\uC804\uB3FC\uC694 (HUD\uC5D0 \u26A1 \uD30C\uC6CC\uC874 \uD45C\uC2DC)","\uD30C\uC6CC\uC874"],["\uCF54\uC778 + \uC810\uC218\xB7\uD2B8\uB9AD \uBCF4\uB108\uC2A4\uB85C \uC758\uC0C1\uC744 \uC0AC\uC694","\uCF54\uC778"],["\uC5B4\uB824\uC6B4 \uC7A5\uC18C\uC77C\uC218\uB85D \uCF54\uC778 \uBC30\uC218\uAC00 \uCEE4\uC694","\uC7A5\uC18C"],["\uD770 \uBB3C\uC0B4\xB7\uD074\uB85C\uC988\uC544\uC6C3\uC5D0 \uAC78\uB9AC\uBA74 \uC5D0\uB108\uC9C0\uAC00 \uC904\uC5B4\uC694. \uC5B4\uB824\uC6B4 \uACF3\uC77C\uC218\uB85D \uB9CE\uC774 \uC904\uC5B4\uC694","\uC704\uD5D8"]])+Mg()+tr("\uD0A4\uBCF4\uB4DC",[["\uC870\uD5A5","\uBC29\uD5A5\uD0A4/WASD"],["\uC810\uD504 \xB7 \uD30C\uB3C4 \uAE30\uC220","Space \xB7 E/F"],["\uC2A4\uD540 \xB7 \uD50C\uB9BD \xB7 \uADF8\uB7A9 \xB7 \uC2A4\uD398\uC15C","J \xB7 K \xB7 L \xB7 I"],["\uC77C\uC2DC\uC815\uC9C0","Esc"]])+_g,tricks:()=>"<h2>\uAE30\uC220 \uBAA9\uB85D</h2>"+Mg()+_g,tut:()=>'<h2>\uD30C\uB3C4 \uD0C0\uAE30 \uAC00\uC774\uB4DC</h2><div class="lead">\u26A1 \uC5D0\uB108\uC9C0\uAC00 \uB2E4 \uB2F3\uAE30 \uC804\uAE4C\uC9C0 \uB2EC\uB9AC\uC138\uC694. \uD2B8\uB9AD\uACFC \uD29C\uBE0C\uB85C \uCDA9\uC804\uD558\uACE0, \u26A0 \uC7A5\uC560\uBB3C\uC740 \uD53C\uD558\uC138\uC694.</div>'+tr("\uB531 \uB124 \uAC00\uC9C0\uB9CC \uAE30\uC5B5\uD558\uC138\uC694",[[zf?"\uD654\uBA74\uC744 \uC704\uC544\uB798\uB85C \uB04C\uC5B4 \uC18D\uB3C4 \uC62C\uB9AC\uAE30":"\u2191\u2193 \uD0A4\uB85C \uC624\uB974\uB0B4\uB9AC\uBA70 \uC18D\uB3C4 \uC62C\uB9AC\uAE30","1 \uD38C\uD551"],["\uBCF4\uB77C \uBC84\uD2BC\uC73C\uB85C \uD30C\uB3C4 \uC704 \uAE30\uC220 \uC4F0\uAE30","2 \uAE30\uC220"],["\uC18D\uB3C4\uACC4\uAC00 \uC8FC\uD669\uC0C9\uC774\uBA74 \uC810\uD504! \uAFB9 \uB204\uB974\uBA74 \uB354 \uB3CC\uC544\uC694","3 \uC5D0\uC5B4"],["\uD29C\uBE0C\uB97C \uB9CC\uB098\uBA74 \uC544\uB798\uCABD\uC5D0\uC11C \uBC84\uD2F0\uAE30","4 \uD29C\uBE0C"]])+'<p class="help" style="margin-top:8px">\uB2E4\uB978 \uAE30\uC220\uC744 \uACE8\uACE0\uB8E8 \uC774\uC73C\uBA74 \uC810\uC218\uAC00 \uCEE4\uC838\uC694. \uC804\uCCB4 \uBAA9\uB85D\uC740 \uC77C\uC2DC\uC815\uC9C0 \uBA54\uB274\uC5D0 \uC788\uC5B4\uC694.</p><div class="stickyr"><div class="row"><button class="btn sub" data-open="tricks">\uAE30\uC220 \uBAA9\uB85D</button><button class="btn" data-a="resume" id="bTut">\uCD9C\uBC1C!</button></div></div>',options:()=>{let i=(e,t)=>'<div class="seg">'+t.map(([n,s])=>'<button data-k="'+e+'" data-v="'+n+'" class="'+(String(H[e])===String(n)?"sel":"")+'">'+s+"</button>").join("")+"</div>";return'<h2>\uC124\uC815</h2><div class="opt">\uD654\uC9C8'+i("q",[["auto","\uC790\uB3D9"],["high","\uB192\uC74C"],["mid","\uC911\uAC04"],["low","\uB0AE\uC74C"]])+'</div><div class="opt">\uC18C\uB9AC<input type="range" min="0" max="1" step="0.05" value="'+H.vol+'" id="vol"></div><div class="opt">\uBC30\uACBD \uC74C\uC545'+i("music",[[!0,"\uCF1C\uAE30"],[!1,"\uB044\uAE30"]])+'</div><div class="opt" style="border:0"><span style="opacity:.6;font-size:12px">\uD604\uC7AC \uD654\uC9C8: '+["\uB0AE\uC74C","\uC911\uAC04","\uB192\uC74C"][As]+'</span><a href="CREDITS.txt" target="_blank" rel="noopener" style="color:#9fe;font-size:12px">\uC81C\uC791 \uC815\uBCF4</a></div><div style="opacity:.55;font-size:11px;text-align:center;margin:-4px 0 10px">Characters created with MetaHuman (Epic Games)</div>'+qS},pause:()=>'<h2>\uC77C\uC2DC\uC815\uC9C0</h2><div class="lead">'+Ee.spot.n+" \xB7 "+"\u2605".repeat(Ee.spot.stars)+" "+Ee.spot.lv+'</div><div style="display:grid;gap:8px"><button class="btn" data-a="resume">\uACC4\uC18D\uD558\uAE30</button><button class="btn sub" data-open="tricks">\u{1F4D6} \uAE30\uC220 \uBAA9\uB85D</button><button class="btn sub" data-a="retry">\uB2E4\uC2DC \uD558\uAE30</button><button class="btn sub" data-a="spots">\uC7A5\uC18C \uBC14\uAFB8\uAE30</button><button class="btn sub" data-open="options">\uC124\uC815</button><button class="btn sub" data-a="quit">\uADF8\uB9CC\uB450\uAE30</button></div>'},bi="";document.addEventListener("click",i=>{let e=i.target.closest("[data-open]");if(e){if(bi=e.dataset.open,bi==="missions"){let s=H.m.daily;nr=s.done.some(r=>!s.claimed.includes(r))||!s.bonus&&s.claimed.length>=3||H.m.streak.claimed!==H.m.streak.last?"daily":Dn.some(r=>H.done.includes(r.id)&&!Js(H,r))?Dn.find(r=>H.done.includes(r.id)&&!Js(H,r)).cat:"daily"}return Es(wo[bi]())}if(i.target.closest("[data-close]")){hn?(bi=bi==="tricks"&&ga?"tut":"pause",Es(wo[bi]())):Lo();return}let t=i.target.closest("[data-k]");if(t){let s=t.dataset.k,r=t.dataset.v;return H[s]=r==="true"?!0:r==="false"?!1:r,Zt(H),s==="q"&&Tf(),s==="music"&&Qe.setMusic(H.music),Es(wo.options())}let n=i.target.closest("[data-a]");if(n){let s=n.dataset.a;if(Lo(),hn=!1,ga&&(ga=!1,H.tut=1,Zt(H),Yg()),s==="shop"){Ee.stop();let r=+n.dataset.c;So(r),Nn="shop",Kn=!0,ii=.3,Sn=+n.dataset.i,xn();return}if(s==="spot"){Ee.stop(),H.spot=n.dataset.s,Zt(H),ql();return}if(s==="hire"){Ee.stop(),So(+n.dataset.c);return}if(s==="spots"){Ee.stop(),ql();return}s==="retry"&&Xf(cn),s==="quit"&&(Ee.stop(),So(cn))}});document.addEventListener("input",i=>{i.target.id==="vol"&&(H.vol=+i.target.value,Qe.setVol(H.vol),Zt(H))});var jg=[],If=null,Lf=[];function Wf(i,e){jg=[...i],If=e,Kg()}function Kg(){let i=jg.shift(),e=G("reveal");if(Lf.forEach(clearTimeout),!i){e.className="scr",If&&If();return}e.style.setProperty("--ac",i.color),G("rimg").src=Po(i,0),G("rname").textContent=i.name,G("rrole").textContent=i.role+" \uD569\uB958!",e.className="scr",e.offsetWidth,e.className="scr on",Lf=[setTimeout(()=>e.classList.add("pre"),1e3),setTimeout(()=>{e.className="scr on go",We.unlock()},1700)]}G("bRev").onclick=()=>{G("reveal").classList.contains("go")&&Kg()};G("reveal").onclick=i=>{i.target!==G("bRev")&&!G("reveal").classList.contains("go")&&(Lf.forEach(clearTimeout),G("reveal").className="scr on go",We.unlock())};var wg,ko=(i,e=1800)=>{G("hint").textContent=i,G("hint").classList.add("on"),clearTimeout(wg),wg=setTimeout(()=>G("hint").classList.remove("on"),e)},_f=null,rr={pop(i,e,t){if(!i)return;let n=document.createElement("div");n.className="pop "+(t||""),n.innerHTML=i+(e?"<span>"+e+"</span>":"");let s=G("pops");for(G("live").after(n),_f=n,t==="big"&&[...s.querySelectorAll(".pop.tk")].forEach(r=>r.remove());s.children.length>4;)s.lastChild.remove();if(setTimeout(()=>{window.__hold||n.remove()},1500),Ee.combo>1&&Nf!==Ee.combo){let r=G("combo");r.classList.remove("bump"),r.offsetWidth,r.classList.add("bump")}Nf=Ee.combo},cut(i,e,t,n=1){if(Ee.noFx||Ee.ended||Ki!=="hud")return;let s=Ee.time,r=s-Bl;if(r<.4?n<=Df:r<(n>=3?5:9))return;Bl=r<.4?Bl:s,Df=n,G("cutb").textContent=e,G("cuts").textContent=t||"";let a=G("cutin"),o=G("avatar");a.className=i,o.classList.remove("bump"),a.offsetWidth,a.className=i+(window.__hold?" on hold":" on"),o.classList.add("bump"),clearTimeout(kf),kf=setTimeout(()=>{window.__hold||Eo()},1400)},energy(i){let e=G("endelta"),t=performance.now();i>0&&e._v>0&&t-e._t<250&&(i+=e._v),e._v=i,e._t=t,e.textContent=(i>0?"+":"")+i+"\u26A1",e.className="",e.offsetWidth,e.className=i>0?"up":"dn"},tag(i,e){if(!_f)return;let t=document.createElement("em");t.textContent=i,e||(t.className="rep"),_f.prepend(t),t.style.margin="0 6px 0 0"},live(i){G("live").textContent=i&&Ee.air?i:i?i+"\u2026":""},section(i){G("bnt").textContent=i.n,G("bns").textContent=i.tip;let e=G("banner");e.classList.remove("on"),e.offsetWidth,e.classList.add("on")},hint:ko,air(i){G("ctl").classList.toggle("air",i),i&&!window.__hold&&Eo(),i&&(Yi(),Eg||(Eg=!0,ko(zf?"\uBC84\uD2BC\uC774\uB098 \uC2A4\uC640\uC774\uD504\uB85C \uD2B8\uB9AD! \uC2A4\uD540\uC740 \uAFB9 \uB20C\uB7EC \uBCF4\uC138\uC694":"J K L I \uD0A4\uB85C \uD2B8\uB9AD! \uAFB9 \uB204\uB974\uBA74 \uB354 \uB3CC\uC544\uC694",2600)))},boost(i,e){let t=G("boostfx");t&&(t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),120+260*i)),i>=.8?rr.pop("\uBE45 \uC5D0\uC5B4!","+"+e.toFixed(1)+" \uAC00\uC18D","boost"):i>=.35&&rr.pop("\uC5D0\uC5B4 \uBD80\uC2A4\uD2B8!","+"+e.toFixed(1),"air")},pump(){rr.pop("\uD38C\uD551! \uC18D\uB3C4 UP","","air")},wipe(i){Eo(),G("why").textContent=i;let e=G("flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Yi()},end(i){ow(i)}},Bl=-99,Df=0,kf;function Eo(){clearTimeout(kf),G("cutin").className="",G("avatar").classList.remove("bump")}var aw=(i,e)=>"assets/c_"+i.id+(Zl[i.id+e]?e:0)+".webp",Eg=!1,Nf=1,Uf=0,ga=!1,Yg=()=>ko(Uf++<2?zf?"\uD654\uBA74\uC744 \uC704\uC544\uB798\uB85C \uB04C\uC5B4 \uD38C\uD551\uD558\uBA74 \uBE68\uB77C\uC838\uC694":"\u2191\u2193 \uD0A4\uB85C \uD38C\uD551\uD574 \uC18D\uB3C4\uB97C \uC62C\uB9AC\uC138\uC694":"\uC88B\uC740 \uD30C\uB3C4\uC608\uC694!",3200);function Xf(i,e){cn=i;let t=rt[i];Lo(),hn=!1,or("hud"),cr.clear(),Yi(),G("ctl").classList.remove("air"),G("flash").classList.remove("on"),G("banner").classList.remove("on"),Ts(".pop").forEach(s=>s.remove()),Eo(),Bl=-99,Df=0,document.documentElement.style.setProperty("--ac",t.color),G("avimg").src=G("cutimg").src=aw(t,xi(t)),WS(of(H.spot));let n=Jl(t.id,"g");if(n.setHairLod(As>=2&&!wf),Ee.start(t,n,t.cos[xi(t)]),Ee.input=0,Xg=new Set,Gf=[],G("mtoast").classList.remove("on"),rr.live(""),bw(),Kl(),Kf(),ga=!!e&&!H.tut,ga)hn=!0,bi="tut",Es(wo.tut());else{Yg();let s=Ee.spot;rr.section({n:s.n,tip:"\u2605".repeat(s.stars)+" "+s.lv+" \xB7 \uCF54\uC778 x"+s.coin.toFixed(1)})}}function ow(i){let e=Ee,t=e.ch,n={score:Math.floor(e.score),tricks:e.tricks,moves:e.moves,finished:!i,time:Math.floor(e.time),en:Math.round(e.enGain),combo:e.maxCombo,coins:e.coins,tube:Math.floor(e.tubeBest),...mf(e)},s=H.best[t.id]||0,r=n.score>s,a=e.spot,o=bf(H,t.id,n,_t,a);Lg.has("unlock")&&(H.unlocked=rt.map(A=>A.id),H.spots=_t.map(A=>A.id));let c=xf(H),l=c.filter(A=>A.o.price<=H.coins),h=l.find(A=>A.c===t)||l[0],u=o.newSpots[0],d=o.ready[0],f=_t[_t.indexOf(a)+1],b=(u?'<button class="buytip can" data-a="spot" data-s="'+u.id+'">\u{1F30A} \uC0C8 \uC7A5\uC18C \uD574\uAE08! '+u.n+" ("+u.lv+" \xB7 \uCF54\uC778 x"+u.coin.toFixed(1)+") \u203A</button>":f&&!H.spots.includes(f.id)?'<div class="buytip">'+f.n+" \uD574\uAE08\uAE4C\uC9C0: "+a.n+"\uC5D0\uC11C "+at(f.need)+'\uC810<div class="cbar" style="margin-top:6px"><i style="width:'+Math.min(100,H.spotBest[a.id]/f.need*100)+'%"></i></div></div>':"")+(d?'<button class="buytip can" data-a="hire" data-c="'+rt.indexOf(d)+'">\u{1F3C4} '+d.name+" \uC601\uC785 \uAC00\uB2A5 \xB7 "+at(d.price)+" \uCF54\uC778 \u203A</button>":"")+(h?'<button class="buytip can" data-a="shop" data-c="'+rt.indexOf(h.c)+'" data-i="'+h.i+'">\u{1F457} \uC0B4 \uC218 \uC788\uB294 \uC758\uC0C1 '+l.length+"\uAC1C! "+(h.c.name+" \xB7 "+h.o.n)+" \u203A</button>":c.length?'<div class="buytip">'+c[0].o.n+"\uAE4C\uC9C0 "+at(c[0].o.price-H.coins)+' \uCF54\uC778 \uB0A8\uC558\uC5B4\uC694<div class="cbar" style="margin-top:6px"><i style="width:'+H.coins/c[0].o.price*100+'%"></i></div></div>':""),m=(A,w,T)=>"<div"+(T?' class="'+T+'"':"")+"><span>"+A+"</span><span>"+w+"</span></div>",p=xi(t),v='<div class="rhero"><img class="rp" alt="" src="'+Po(t,p)+'">'+""+'<div class="rht"><h2>\uC5D0\uB108\uC9C0 \uC18C\uC9C4!</h2><div class="lead">'+(i?e.reason+" \xB7 "+n.time+"\uCD08":t.name+" \xB7 "+a.n+"\uC5D0\uC11C "+n.time+"\uCD08 \uB77C\uC774\uB529")+'</div><div class="bigs" id="rscore">'+at(n.score)+'</div><div class="nb">'+(r?"\u2605 \uCD5C\uACE0 \uAE30\uB85D \uACBD\uC2E0!":"\uCD5C\uACE0 \uAE30\uB85D "+at(s))+'</div></div></div><div class="rbody"><div class="kv"><div>\uB77C\uC774\uB529 \uC2DC\uAC04<b>'+n.time+"\uCD08</b></div><div>\uCDA9\uC804\uD55C \uC5D0\uB108\uC9C0<b>\u26A1"+at(n.en)+"</b></div><div>\uCD5C\uC7A5 \uD29C\uBE0C<b>"+e.tubeBest.toFixed(1)+"\uCD08</b></div><div>\uC5D0\uC5B4 \uD2B8\uB9AD<b>"+n.tricks+"\uD68C</b></div><div>\uD30C\uB3C4 \uAE30\uC220<b>"+n.moves+"\uD68C</b></div><div>\uCD5C\uB300 \uCF64\uBCF4<b>x"+n.combo+"</b></div>"+(e.maxTrick?'<div class="wide">\uBCA0\uC2A4\uD2B8 \uAE30\uC220<span> </span><b>'+e.maxTrick+" +"+at(e.maxTrickP)+"</b></div>":"")+'</div><div class="earn">'+m("\uBAA8\uC740 \uCF54\uC778","+"+n.coins)+m("\uC810\uC218 \uBCF4\uB108\uC2A4","+"+n.scoreCoins)+m("\uD2B8\uB9AD \uBCF4\uB108\uC2A4","+"+n.trickCoins)+(n.finishCoins?m("\uC2DC\uAC04 \uBCF4\uB108\uC2A4","+"+n.finishCoins):"")+(n.spotCoins?m("\uC7A5\uC18C \uBCF4\uB108\uC2A4 x"+a.coin.toFixed(1),"+"+n.spotCoins):"")+(n.spotPrize?m("\uC7A5\uC18C \uD574\uAE08 \uBCF4\uC0C1","+"+n.spotPrize):"")+(n.missionCoins?m("\uBBF8\uC158 \uBCF4\uC0C1","+"+n.missionCoins):"")+m("\uC774\uBC88\uC5D0 \uD68D\uB4DD","+"+at(n.earned),"tot")+m("\uBCF4\uC720 \uCF54\uC778",'<span class="coin" id="rbal">'+at(H.coins)+"</span>","bal")+"</div>"+b+o.newly.map(A=>'<div class="tag">\u{1F3AF} \uBBF8\uC158 \uC644\uB8CC: '+A.t+" \xB7 \uBCF4\uC0C1 "+A.reward+" \uCF54\uC778 (\uBBF8\uC158\uC5D0\uC11C \uBC1B\uAE30)</div>").join("")+(n.dailyNew||[]).map(A=>'<div class="tag">\u{1F4C5} \uC77C\uC77C \uBBF8\uC158 \uC644\uB8CC: '+A.t+" \xB7 \uBCF4\uC0C1 "+A.reward+" \uCF54\uC778</div>").join("")+(bo(H)?'<button class="buytip can" data-mgo="1">\u{1F381} \uBC1B\uC744 \uC218 \uC788\uB294 \uBBF8\uC158 \uBCF4\uC0C1 '+bo(H)+"\uAC1C \u203A</button>":"")+'</div><div class="rfoot"><div class="row"><button class="btn sub" data-a="quit" id="bQuit">\uB77C\uC774\uB354</button><button class="btn sub" data-a="spots" id="bSpots">\uC7A5\uC18C</button><button class="btn" data-a="retry" id="bRetry">\uB2E4\uC2DC \uD558\uAE30</button></div></div>';Yi(),Eo(),G("hint").classList.remove("on"),i||We.good(5);let x=()=>Es(v,"res");o.unlocked.length?Wf(o.unlocked,x):x()}function qf(){Ki!=="hud"||hn||Ee.ended||(hn=!0,Yi(),cr.clear(),bi="pause",Es(wo.pause()))}G("bPause").onclick=qf;document.addEventListener("visibilitychange",()=>{document.hidden?(qf(),Qe.suspend()):Qe.ctx&&Qe.ctx.resume()});var cr=new Set,vi=null,Jt=null,No=null;function Yi(){vi=null,Jt&&clearTimeout(Jt.to),Jt=null,No=null,G("stick").classList.remove("held"),jf(0),Ts(".cb.dn").forEach(i=>i.classList.remove("dn")),Ee&&(Ee.input=0,Ee.release())}function jf(i){let e=i*Math.PI/3,t=112-70*Math.cos(e),n=84-70*Math.sin(e);for(let s of["knob","knobin","kglow"]){let r=document.getElementById(s);r&&(r.setAttribute("cx",t.toFixed(1)),r.setAttribute("cy",n.toFixed(1)))}}var cw=()=>Math.max(45,Math.min(innerWidth,innerHeight)*.14),lw=["spinL","fflip","flip","rodeo","spin","oop","grab","method"],hw=G("hud");hw.addEventListener("pointerdown",i=>{if(!(i.target.closest("button")||hn||!Ee)){if(Ee.state==="air"){Jt&&Yi();let e=Jt={id:i.pointerId,x:i.clientX,y:i.clientY,done:!1};e.to=setTimeout(()=>{Jt===e&&!e.done&&!hn&&(e.done=!0,Ee.doTrick("superman",!0))},300);return}vi||i.clientX>innerWidth*(innerWidth>innerHeight?.5:.62)||(vi={id:i.pointerId,x:i.clientX,y:i.clientY},G("stick").classList.add("held"),jf(0))}});addEventListener("pointermove",i=>{if(Jt&&i.pointerId===Jt.id){if(Jt.done)return;let c=i.clientX-Jt.x,l=i.clientY-Jt.y;if(Math.hypot(c,l)>10&&clearTimeout(Jt.to),Math.hypot(c,l)>34){Jt.done=!0,clearTimeout(Jt.to);let h=(Math.round(Math.atan2(-l,c)/(Math.PI/4))+8)%8;Ee.doTrick(lw[h],!0)}return}if(!vi||i.pointerId!==vi.id)return;let e=cw(),t=i.clientX-vi.x,n=i.clientY-vi.y,s=Math.atan2(-n,e-t);s>Math.PI/2?s-=Math.PI*2:s<-Math.PI/2&&(s+=Math.PI*2);let r=Math.PI/3,a=Math.max(-1,Math.min(1,s/r)),o=Math.abs(a);Ee.input=o<.06?0:Math.sign(a)*Math.pow((o-.06)/.94,.85),jf(a)});var Zg=i=>{Jt&&i.pointerId===Jt.id?(!Jt.done&&i.type==="pointerup"&&Ee.doTrick("shove"),Yi()):vi&&i.pointerId===vi.id?Yi():No===i.pointerId&&(No=null,Ee.release(),Ts(".cb.dn").forEach(e=>e.classList.remove("dn")))};addEventListener("pointerup",Zg);addEventListener("pointercancel",Zg);for(let i of Ts(".cb"))i.addEventListener("pointerdown",e=>{if(e.preventDefault(),e.stopPropagation(),!hn){if(i.classList.add("dn"),i.dataset.t){No!==null&&(Ee.release(),Ts(".cb.dn").forEach(t=>t!==i&&t.classList.remove("dn"))),No=e.pointerId,Ee.press(i.dataset.t);return}setTimeout(()=>i.classList.remove("dn"),120),i.id==="bJump"?Ee.jump():Ee.doMove()}});var uw=["ArrowUp","KeyW","ArrowLeft","KeyA"],dw=["ArrowDown","KeyS","ArrowRight","KeyD"],fw={KeyJ:"spin",ArrowLeft:"L",KeyA:"L",KeyD:"R",ArrowRight:"R",KeyK:"flip",KeyW:"flip",ArrowUp:"flip",KeyL:"grab",KeyS:"grab",ArrowDown:"grab",KeyI:"spec",Space:"spec"},Ff=null;addEventListener("keydown",i=>{if(Ki==="hud"){if(i.code==="Escape"||i.code==="KeyP"){if(ga)return;hn?(Lo(),hn=!1):qf();return}if(!(hn||Ee.ended)){if(i.preventDefault(),Ee.state==="air"){let e=fw[i.code];!i.repeat&&e&&(Ee.release(),Ff=i.code,e==="L"?Ee.doTrick("spin",!0):e==="R"?Ee.doTrick("spinL",!0):Ee.press(e));return}if(i.code==="Space"){i.repeat||Ee.jump();return}if(["KeyE","KeyF","KeyJ","ShiftLeft"].includes(i.code)){i.repeat||Ee.doMove();return}cr.add(i.code)}}});addEventListener("keyup",i=>{cr.delete(i.code),i.code===Ff&&(Ff=null,Ee.release())});addEventListener("blur",()=>{cr.clear(),Yi()});var Tg=!1,Ag=!1,Rg={},qn=(i,e)=>{Rg[i]!==e&&(Rg[i]=e,G(i).textContent=e)},pw=Ts(".tk"),Cg=[0,1,2].map(()=>{let i=document.createElement("div");return i.className="mk",G("marks").appendChild(i),i}),Qs=new P;function mw(i){let e=0;if(ji.updateMatrixWorld(),i.state!=="wipe"&&!i.ended)for(let t of i.items){let n=gn[t.type];if(!n||t.done||e>=3)continue;let s=t.d-i.d;if(s<5||s>110||(Qs.copy(t.o.position),Qs.y+=.8,Qs.project(ji),Qs.z<1&&Math.abs(Qs.x)<.82&&Math.abs(Qs.y)<.85))continue;let r=Cg[e++],a=Qs.x>0,o=Math.abs(t.s-i.s)<n.r+2.5,c=(a?"":"\u25C0 ")+"\u26A0 "+n.n+" "+Math.round(s)+"m"+(a?" \u25B6":"");r._t!==c&&(r._t=c,r.textContent=c),r.style.setProperty("--c",n.col),r.className="mk on"+(o?" hot":"");let l=gw(),h=a?Ro-l[1]-6:l[0]+6,u=Ro<pa?pa*.56:pa*.36;r.style.transform="translate("+Math.round(h)+"px,"+Math.round(u+(e-1)*30)+"px)"+(a?" translateX(-100%)":"")}for(;e<3;e++)Cg[e].className="mk"}var Pg=null,Ig="";function gw(){let i=Ro+"x"+pa;if(i!==Ig){Ig=i;let e=getComputedStyle(G("topbar"));Pg=[parseFloat(e.left)-10||0,parseFloat(e.right)-10||0]}return Pg}function Kf(){rw();let i=Ee;Nf=i.combo,mw(i);let e=Math.ceil(i.energy),t=Math.max(0,Math.min(1,(i.v-i.vBase)/(i.vMax-i.vBase)));qn("score",at(i.score)),qn("hcoin",i.coins),qn("enval",e+"%"),G("enbar").style.width=i.energy.toFixed(1)+"%";let n=i.state==="ride"&&(i.inTube||i.inSweet),s="hb2"+(e<=25?" low":e<=50?" mid":"")+(n?" fill":"")+(i.hurtT>0?" hurt":"");G("energy").className!==s&&(G("energy").className=s,G("avatar").classList.toggle("low",e<=25)),qn("enlab",e<=25&&!i.inTube?"\u26A1 \uC704\uD5D8":n?i.inTube?"\u26A1 \uCDA9\uC804 \uC911":"\u26A1 \uD30C\uC6CC\uC874":"\u26A1 \uC5D0\uB108\uC9C0"),G("combo").classList.toggle("on",i.combo>1),qn("ctext","COMBO x"+i.combo),qn("chain",i.chain.slice(-2).map(d=>d.replace(/ [\d.]+초$/,"")).join(" \u203A ")),qn("kmh",Math.round(i.v*3.6)),G("cbar").style.width=Math.min(100,i.comboT/i.comboMax*100)+"%";let r=i.v>i.vBase+4,a=i.tubeK>=.3;G("sbar").style.width=8+t*92+"%",G("smark").style.left=8+4/(i.vMax-i.vBase)*92+"%",G("spd").classList.toggle("go",r&&!a),qn("stxt",i.air?"\uACF5\uC911!":a?"\uD29C\uBE0C \uB77C\uC774\uB529":i.canAir?"\uC810\uD504 \uAC00\uB2A5!":r?i.airCD>0?"\uC88B\uC544\uC694":"\uC704\uB85C \uC62C\uB77C\uAC00\uC138\uC694":"\uD38C\uD551\uD558\uC138\uC694"),G("bJump").classList.toggle("ready",i.canAir);let o=i.sec.K;qn("wname","\u{1F30A} "+o.n.replace("!!","")+(o.mult>1?"  x"+o.mult:"")),G("wname").classList.toggle("hot",!!(o.huge||o.rush||o.close||o.tube||o.gust));let c=i.zoneAhead(70),l="",h=0,u=!1;if(i.state==="wipe")l="";else if(a)l=i.inTube?"\uD29C\uBE0C \uB77C\uC774\uB4DC "+i.tubeT.toFixed(1)+"\uCD08":"\u2B07 \uC544\uB798\uB85C \uB0B4\uB824\uAC00\uC138\uC694!",u=!i.inTube,h=i.tubeT/10;else if(i.chase>.25)l="\u26A0 \uD770 \uBB3C\uC0B4 \uC811\uADFC! \uD38C\uD551!",u=!0,h=i.chase;else if(c)l="\u26A0 \uD074\uB85C\uC988\uC544\uC6C3! \uC810\uD504\xB7\uD50C\uB85C\uD130",u=!0,h=1-Math.max(0,c.d0-i.d)/70;else if(i.obsWarn&&i.hurtT<=0){let d=i.obsWarn;l="\u26A0 "+gn[d.type].n+"! "+(d.s>i.s?"\u2B07 \uC544\uB798\uB85C":"\u2B06 \uC704\uB85C")+" \uD53C\uD558\uAE30",u=!0,h=1-Math.max(0,d.d-i.d)/75}if(G("status").className="hb2"+(l?" on":"")+(u?" warn":""),l&&(qn("stt",l),G("stb").style.width=Math.min(100,h*100)+"%"),!i.air){let d=i.move?i.move.k:i.nextMove;qn("mname",d==="stall"?"\uC2A4\uD1A8":Gi[d].n.replace("\uB77C\uC6B4\uB4DC\uD558\uC6B0\uC2A4 ","\uB77C\uC6B4\uB4DC ")),G("bMove").classList.toggle("off",!i.canMove&&!i.move)}if(!Tg&&i.canAir&&Uf===1&&i.s>9?(Tg=!0,ko("\uC9C0\uAE08\uC774\uC5D0\uC694! \uAF2D\uB300\uAE30\uAE4C\uC9C0 \uC624\uB974\uAC70\uB098 \uC810\uD504!",2200)):!Ag&&Uf===1&&i.time>9&&!i.moves&&!i.air&&(Ag=!0,ko("\uBCF4\uB77C\uC0C9 \uBC84\uD2BC\uC73C\uB85C \uD30C\uB3C4 \uC704 \uAE30\uC220\uC744 \uC368 \uBCF4\uC138\uC694",2600)),i.air){let d=i.air.T-i.air.t;G("airb").style.width=d/i.air.T*100+"%";for(let f of pw){let g=f.dataset.t,b=i.nextOf(g);f.classList.toggle("risk",i.risk(b));let m=g==="spin"?"\uAFB9: \uB354 \uD68C\uC804":Ys[b].n.replace(" \uADF8\uB7A9","");f._s!==m&&(f._s=m,f.lastChild.textContent=m)}qn("airt",d<.45?"\uCC29\uC9C0 \uC900\uBE44!":"\uCC29\uC9C0\uAE4C\uC9C0")}G("edge").style.opacity=(i.chase*.9).toFixed(2)}var _o=0,zl=0,Hl=0,Jg=0,Vl=0,Mo=0,Of=!1,Qg=0;function bw(){_o=0,zl=0,Hl=2.5,Vl=0,Mo=0}function xw(i){if(H.q!=="auto"||Lg.has("noauto")||Of||i>.5)return;if(Hl>0){Hl-=i;return}if(_o+=i,zl++,_o<2)return;let e=zl/_o;if(_o=0,zl=0,e>=40){Vl=0,Mo=0;return}if(Mo&&e<Mo*1.08&&++Qg>2){Of=!0,Xl(2);return}++Vl<2&&e>25||(Vl=0,Mo=e,Wl>.8&&it.getPixelRatio()>1.1?(Wl-=.15,Hf()):As>0&&Xl(As-1),Hl=1)}var Bf=performance.now(),$g=!1,Mf=0,Ul=0;function eb(i){requestAnimationFrame(eb);let e=(i-Bf)/1e3;Bf=i,vw(Math.min(Math.max(e,0),.1),e)}function vw(i,e=i){if(Mf++,Ul+=e,Ul>1&&(Jg=Mf/Ul,Mf=0,Ul=0),Wt.spray.mat.uniforms.uK.value=it.domElement.height/(2*Math.tan(bs.degToRad(ji.fov/2))),Ki==="hud"){if(!hn&&!$g){jn+=i,vi||(Ee.input=(uw.some(r=>cr.has(r))?1:0)-(dw.some(r=>cr.has(r))?1:0));let s=Math.ceil(i/.034)||1;for(let r=0;r<s;r++)Ee.update(i/s);Kf(),xw(e),Kl()}let t=Ee,n=Math.max(0,Math.min(1,(t.v-t.vBase)/(t.vMax-t.vBase)));Qe.update(jn,{on:!hn&&!t.ended,power:n,spd:n,carve:Math.abs(t.lean),air:t.state==="air",tube:t.tubeK,chase:t.chase}),it.render(gi,ji)}else if(Ki==="select"){if(jn+=i,Qe.update(jn,{on:!1,power:0,spd:0,carve:0}),!Kn&&!Ss)return;if(Qt){if(ar-=i,ii+=Ao*i,Ao*=Math.exp(-5*i),ar<=0){let t=Math.round(ii/(Math.PI*2))*Math.PI*2+.2+.4*Math.sin(jn*.5);ii+=(t-ii)*(1-Math.exp(-2*i))}if(bn.rotation.y=ii,Qt.pose(_l(Ss&&Ss[2]!=null?Ss[2]:jn,Qt.L.fem)),Qt.sway(i,jn),Ss){let t=Qt.L.eye-Ss[0];mi.clearViewOffset(),mi.position.set(0,t+.05,Ss[1]),mi.lookAt(0,t,0),mi.updateProjectionMatrix()}else HS(mi,innerWidth,innerHeight,zS(),Qt.L);Uo.position.copy(mi.position)}zg(mi)}else jn+=i,Qe.update(jn,{on:!1,power:0,spd:0,carve:0})}function Kl(){let i=Wt.ocean.U,e=Ee;if(e.surfer&&e.surfer.sp){let n=e.time-(e.surfer.lt??e.time);e.surfer.lt=e.time,e.surfer.sway(n,e.time,[-.025+(e.lean||0)*.02,e.state==="air"?.008:0,-.012])}i.uT.value=jn,i.uD.value=e.d%4e3,i.uBreak.value=-e.brkV,i.uChase.value=e.chaseV,i.uWx.value.y+=((e.sec.K.chop?1:0)+(e.spot&&e.spot.storm||0)*.6-i.uWx.value.y)*.05,Wt.ocean.sync(e.d),i.uLip.value.set(e.lipX,e.lipShift,e.tubeK,30-12*e.tubeK),i.uTint.value.copy(e.tint);let t=e.root.position;i.uS.value.set(t.x,t.y,t.z,e.state==="ride"?1:0),i.uSF.value.set(e.fwd.x,e.fwd.z).normalize(),Wt.props.ringM.uniforms.uT.value=jn,fa.mesh.position.copy(ji.position)}async function yw(){Tf();let i=rt.find(f=>f.id===H.sel&&sr(f))||rt[0];Dg=13,G("ltxt").textContent="\uBC14\uB2E4\uB97C \uBD88\uB7EC\uC624\uB294 \uC911\u2026";let[e,t,n]=await Promise.all([Promise.all([$s("wnorm",1),$s("foam",1),$s("rock",1,1),$s("sand",1,1)]).then(([f,g,b,m])=>({wnorm:f,foam:g,rock:b,sand:m})),Gl("assets/env.hdr",3),$s("sky_lo"),vo(i.id)]),s=f=>{f.flipY=!1,f.wrapS=oi,f.needsUpdate=!0,fa.U.uSky.value=f};s(n),G("ltxt").textContent="\uD587\uBE5B\uC744 \uC900\uBE44\uD558\uB294 \uC911\u2026";let r=new ul().setDataType(Pn).parse(t),a=qs,o=a.toHalfFloat(12);for(let f=0;f<r.data.length;f++)(f&3)!==3&&a.fromHalfFloat(r.data[f])>12&&(r.data[f]=o);let c=new Gs(r.data,r.width,r.height,yn,Pn);c.mapping=za,c.minFilter=c.magFilter=Lt,c.flipY=!0,c.colorSpace=Ot,c.needsUpdate=!0;let l=new jr(it),h=l.fromEquirectangular(c).texture;c.dispose(),l.dispose(),gi.environment=ln.environment=h,gi.environmentIntensity=.9,ln.environmentIntensity=.85;let u=(bd-.5)*Math.PI*2,d=Math.atan2(so.z,so.x);gi.environmentRotation.y=-(d-u),ln.environmentRotation.y=1.5,Wt={scene:gi,camera:ji,ocean:r0(fa,e),spray:new dl,wake:new fl(e.foam),props:u0(e)},gi.add(Wt.ocean.group,Wt.spray.points,Wt.wake.mesh,(Wt.coast=d0(fa)).group),BS(e),Ee=new Al(Wt,rr),Tf(),Zl.jun1="assets/p_jun1.webp",Ee.start(i,Jl(i.id,"g"),i.cos[0]),Kl(),Cf(i),Rf(i,0,!1),Qt.pose(_l(0,Qt.L.fem));try{it.compile(gi,ji),it.toneMapping=nl,it.compile(ln,mi)}catch{}it.toneMapping=no,Ee.stop(),window.__={studio:ln,cur:()=>Qt,renderer:it,board:f=>{Kt&&(Kt.visible=f)},load:async f=>{await vo(rt[f].id),await Ol()},camCustom:f=>{Ss=f},showCos:(f,g)=>{let b=rt[f];Rf(b,g,!1)},hold:()=>{window.__hold=1},game:Ee,save:H,CHARS:rt,SPOTS:_t,openSpots:ql,startRun:async(f,g)=>{g&&(H.spot=g),await vo(rt[f].id),Xf(f)},applyRun:bf,reveal:Wf,step:(f,g=1/60)=>{for(let b=0;b<f;b++)jn+=g,Ee.update(g);Kf(),Kl()},freeze:f=>{$g=f},fps:()=>Jg,tier:()=>As,setTier:Xl,setRot:f=>{ii=f,Ao=0,ar=99},set3d:f=>{Kn=!!f,xn()},info:()=>({dpr:it.getPixelRatio(),calls:it.info.render.calls,tris:it.info.render.triangles}),openSelect:So,showScr:or,EN:Gt,OBS:gn,MIX:ro,TRICKS:Ys,MOVES:Gi,ui:rr},G("lbar").style.width="100%",or("title"),G("load").style.opacity=0,setTimeout(()=>G("load").classList.remove("on"),500),requestAnimationFrame(f=>{Bf=f,eb(f)}),$s("sky_hi").then(f=>{s(f),n.dispose()}).catch(()=>{}),await Ol();for(let f of rt)try{for(await vo(f.id),await Ol();Ki==="hud";)await new Promise(g=>setTimeout(g,1e3));Io[f.id+1]||(Cf(f),Ki==="select"&&xn())}catch{}window.__.allLoaded=!0}yw().catch(i=>{console.error(i),G("ltxt").textContent="\uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694."});"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{})});_w();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
