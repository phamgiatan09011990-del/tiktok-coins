// service-worker.js
const CACHE_NAME = 'tiktok-coins-v1';
const urlsToCache = [
  'index.html',
  'manifest.json'
];

// Cài đặt (install)
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Trả về file trong cache khi offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
