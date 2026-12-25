// 한 줄 퍼즐: keeps the game working offline after the first play.
// When you change any file, bump V (oneline-v2, v3, ...) so phones pick up the new version.
const V='oneline-v15';
const CORE=['./','index.html','manifest.webmanifest','girl.webp','poster.webp','addr.webp','g-cheer.webp','g-win.webp','g-think.webp','g-wow.webp','g-sad.webp','g-sleep.webp','cat.webp','bg.webp','bg-nature.webp','bg-city.webp','bg-space.webp','click.mp3','clear.mp3','bgm.mp3','apple-touch-icon.png','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('oneline-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // the page itself: network first so updates show up, cache when offline
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  // pictures, sounds, fonts: cache first, saved the first time they load
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
