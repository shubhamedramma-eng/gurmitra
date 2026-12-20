const CACHE='gurmitra-v3-1-pwa';
const ASSETS=['./','./index.html','./manifest.webmanifest','./Mukund_Organic_New_Logo.jpg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 const firebaseSdk=u.hostname==='www.gstatic.com' && u.pathname.includes('/firebasejs/');
 if(firebaseSdk){e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return response;})));return;}
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
