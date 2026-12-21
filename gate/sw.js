// 레전드콜: keeps the game working offline after the first play.
const V='gate-v45';
const CORE=['./','index.html','manifest.webmanifest','app-icon-192.png','app-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
const AC='gate-assets'; // 그림·소리는 판이 바뀌어도 남겨 둠(바뀐 그림은 주소의 ?h= 지문이 달라져서 새로 받음)
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gate-')&&k!==V&&k!==AC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // page itself: network first so updates show up, cache as fallback
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  // pictures and sounds: cache first, saved the first time they load (?r= retries share one cache entry)
  const h=u.searchParams.get('h'),key=u.origin+u.pathname+(h?'?h='+h:'');
  e.respondWith(caches.open(AC).then(x=>x.match(key).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.status===200){const c=res.clone();x.put(key,c)}return res}))));
});
