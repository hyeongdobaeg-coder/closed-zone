// 레전드콜: keeps the game working offline after the first play.
const V='gate-v78';
const CORE=['./','index.html','manifest.webmanifest','app-icon-192.png','app-icon-512.png','app-icon-maskable-512.png','app-touch-icon.png','app-favicon.png','about/','about/index.html','contact/','contact/index.html'];
const AC='gate-assets'; // 그림·소리는 판이 바뀌어도 남겨 둠(바뀐 그림은 주소의 ?h= 지문이 달라져서 새로 받음)
function absUrl(path){return new URL(path,self.registration.scope).href}
function parseJsonAfter(html,marker){
  const i=html.indexOf(marker);if(i<0)return{};
  const s=html.indexOf('{',i);if(s<0)return{};
  let d=0;for(let j=s;j<html.length;j++){const ch=html[j];if(ch==='{')d++;else if(ch==='}'){d--;if(!d){try{return JSON.parse(html.slice(s,j+1))}catch(e){return{}}}}}
  return{};
}
async function cacheEach(cache,urls){
  const q=urls.slice();
  await Promise.all(Array.from({length:6},async()=>{
    while(q.length){
      const url=q.shift();
      try{if(await cache.match(url))continue;const res=await fetch(url);if(res.ok&&res.status===200)await cache.put(url,res)}catch(e){}
    }
  }));
}
async function precachePlayAssets(){
  const html=await (await fetch(absUrl('index.html'))).text();
  const assets=parseJsonAfter(html,'const ASSET_V='),audio=parseJsonAfter(html,'AUDIO_V=');
  const ac=await caches.open(AC),urls=[];
  for(const n of Object.keys(assets))urls.push(absUrl('assets/'+n+'.png?h='+assets[n]));
  for(const p of Object.keys(audio)){urls.push(absUrl('audio/'+p+'.mp3?h='+audio[p]));urls.push(absUrl('audio/'+p+'.mp3'))}
  await cacheEach(ac,urls);
}
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>cacheEach(c,CORE.map(absUrl))).then(()=>precachePlayAssets().catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gate-')&&k!==V&&k!==AC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==self.location.origin)return;
  // page itself: network first so updates show up, cache as fallback
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/about/')||u.pathname.endsWith('/contact/')||u.pathname.endsWith('/about')||u.pathname.endsWith('/contact')){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match(u.pathname.endsWith('/about/')||u.pathname.endsWith('/about')?'about/index.html':u.pathname.endsWith('/contact/')||u.pathname.endsWith('/contact')?'contact/index.html':'index.html'))));return}
  // pictures and sounds: cache first, saved the first time they load (?r= retries share one cache entry)
  const h=u.searchParams.get('h'),key=u.origin+u.pathname+(h?'?h='+h:''),plain=u.origin+u.pathname;
  e.respondWith(caches.open(AC).then(x=>x.match(key).then(m=>m||(h?x.match(plain):null)).then(m=>m||caches.match(r)).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.status===200){const c=res.clone();x.put(key,c)}return res}))));
});
