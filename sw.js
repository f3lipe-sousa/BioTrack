const CACHE_NAME = 'biotrack-v3';

const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './sw.js',

  // Ícones
  './icons/icon-192.png',
  './icons/icon-512.png'

  // Se você tiver CSS externo, adicione aqui:
  // './style.css',

  // Se você tiver JS externo, adicione aqui:
  // './app.js',
];

// Instala o Service Worker e salva arquivos em cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(FILES_TO_CACHE);
      })
      .then(() => {
        return self.skipWaiting();
      })
  );
});

// Ativa o Service Worker e remove caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(cacheName => cacheName !== CACHE_NAME)
            .map(cacheName => caches.delete(cacheName))
        );
      })
      .then(() => {
        return self.clients.claim();
      })
  );
});

// Intercepta requisições e responde com cache primeiro
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(event.request)
          .then(networkResponse => {
            return networkResponse;
          })
          .catch(() => {
            return caches.match('./index.html');
          });
      })
  );
});
