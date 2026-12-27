const V='dairyos-v2',F=['./','index.html','m.js','manifest.json','icon.svg','firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js','jspdf.js','xlsx.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dairyos-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));

self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('admin.html')) return;
  if(/(firebase-|jspdf|xlsx)/.test(u.pathname)){ e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))); return; }
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(V).then(x=>x.put(e.request,c)); } return r; }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html')))); });
