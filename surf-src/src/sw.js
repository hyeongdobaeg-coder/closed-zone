const P='surf-v4', C='surf-v6.3-__V__', F=__FILES__;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.indexOf(P)===0).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.indexOf(self.registration.scope)!==0)return;
 if(r.mode==='navigate'){const u=new URL(r.url).pathname,home=new URL(self.registration.scope).pathname;if(u!==home&&u!==home+'index.html'){ if(u===home+'about/'||u===home+'contact/') e.respondWith(fetch(r).catch(()=>caches.open(C).then(c=>c.match(u.slice(home.length))))); return; }
  e.respondWith(fetch(r).then(res=>{if(res.ok&&!res.redirected){const c=res.clone();caches.open(C).then(x=>x.put('index.html',c));}return res;}).catch(()=>caches.open(C).then(c=>c.match('index.html'))));return;}
 e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:r.url.indexOf('game.js')<0})).then(m=>m||fetch(r)));});
