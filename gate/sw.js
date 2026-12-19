// 최후의 성문: keeps the game working offline after the first play.
const V='gate-v8';
const CORE=['./','index.html','manifest.webmanifest','app-icon-192.png','app-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gate-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // page itself: network first so updates show up, cache as fallback
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  // pictures and sounds: cache first, saved the first time they load (?r= retries share one cache entry)
  const key=u.origin+u.pathname;
  e.respondWith(caches.match(key).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.status===200){const c=res.clone();caches.open(V).then(x=>x.put(key,c))}return res})));
});
