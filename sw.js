// Keeps the app shell (page, icons, fonts) on the phone so it opens with no signal.
// The manual text and page scans are kept in IndexedDB by index.html itself.
const V='shell-13';
const SHELL=['./','index.html','manifest.webmanifest','skylark-icon.svg','skylark-icon-64.png','skylark-icon-180.png','skylark-icon-192.png','skylark-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function timeout(ms){return new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),ms))}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin&&(r.mode==='navigate'||SHELL.some(s=>u.pathname.endsWith('/'+s.replace('./',''))))){
  // network first (so updates arrive), cached copy if the signal is gone or too slow
  e.respondWith((async()=>{const c=await caches.open(V);const key=r.mode==='navigate'?'./':r;
   try{const res=await Promise.race([fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}),timeout(4000)]);if(res.ok)c.put(key,res.clone());return res}
   catch(err){return (await c.match(key))||(await c.match('index.html'))||Response.error()}})());return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith((async()=>{const c=await caches.open('fonts');const hit=await c.match(r);if(hit)return hit;
   try{const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}catch(err){return Response.error()}})())}
});
