self.addEventListener('install', e => {
  e.waitUntil(caches.open('lova-v1').then(cache => cache.addAll(['./lova_final_profil.html'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
