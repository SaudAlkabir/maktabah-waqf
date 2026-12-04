const V='maktabah-v1',BOOKS='maktabah-books-v1',RT='maktabah-rt-v1';
const SHELL=['./','index.html','app.css?v=1','app.js?v=1','data.js?v=1','icon.svg','manifest.webmanifest','vendor/pdfjs/pdf.min.mjs','vendor/pdfjs/pdf.worker.min.mjs'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>![V,BOOKS,RT].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
 // books: only cached when the reader explicitly saves them; cache-first
 if(/\/books\/[^/]+\.pdf$/.test(u.pathname)){e.respondWith(caches.open(BOOKS).then(c=>c.match(r.url).then(m=>m||fetch(r))));return}
 // pdf.js assets: cache-first (runtime cache for cmaps/fonts)
 if(u.pathname.includes('/vendor/pdfjs/')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(RT).then(c=>c.put(r,cp))}return res})));return}
 // app shell: network-first, fallback to cache
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined)).then(m=>m||Response.error())))});
