const CACHE_NAME = 'mrspandas-cache-v1';
const URLS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json'
];

// 初回インストール時にファイルを保存する
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(URLS_TO_CACHE);
    })
  );
});

// オフライン時は保存したデータを返す
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
