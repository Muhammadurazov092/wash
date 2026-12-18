const C='aquafix-v1',F=['index.html','admin.html','css/style.css','js/translations.js','js/app.js','js/admin.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html')))));
