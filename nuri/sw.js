// 네온 러너 누리: keeps the game working offline after the first play.
// When you change any file, bump V (nuri-v2, v3, ...) so phones pick up the new version.
const V='nuri-v12';
const CORE=['./','index.html','manifest.webmanifest','CREDITS.txt','lib/three.min.js','lib/meshopt_decoder.js','lib/GLTFLoader.js','lib/postfx.js','lib/Tone.js','apple-touch-icon.png','icon-192.png','art/ui/title.webp','art/nuri.glb','art/nuri_lod1.glb','art/mob_crawler.glb','art/mob_drone.glb','art/mob_enforcer.glb','art/boss_haetae.glb','art/map_kit.glb'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nuri-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  // music: leave to the browser (it streams with range requests)
  if(u.pathname.endsWith('.mp3'))return;
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.status===200&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
