// Копия для работы без интернета: сначала свежая страница из сети, без сети последняя сохранённая
const V='mrsh1zuky-3',ROOT=new URL('./',location).pathname;
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mrsh1zuky-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin&&/^(edit|media)/.test(u.pathname.slice(ROOT.length)))return;
 if(r.mode==='navigate'){if(u.pathname!==ROOT)return;e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put('./',c)))}return x}).catch(()=>caches.match('./',{cacheName:V})));return}
 if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x});if(h){e.waitUntil(n.catch(()=>{}));return h}return n})))});
