const CACHE_NAME = 'meow-math-v6';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './cats/orange-kitten.jpg',
  './cats/ragdoll.jpg',
  './cats/british-blue.jpg',
  './cats/siamese.jpg',
  './cats/cow-kitten.jpg',
  './cats/fluffy-grey.jpg',
  './cats/bengal-highfive.jpg',
  './cats/fold-kitten.jpg',
  './cats/leaf-kitten.jpg',
  './cats/cream-blue.jpg',
  './cats/tabby-tiny.jpg',
  './cats/calico-duo.jpg',
  './pets/corgi-puppy.jpg',
  './pets/shiba-smile.jpg',
  './pets/golden-puppy.jpg',
  './pets/smiling-lamb.jpg',
  './pets/meadow-lamb.jpg',
  './pets/red-squirrel.jpg',
  './pets/chipmunk.jpg',
  './pets/yellow-duckling.jpg',
  './pets/swim-duckling.jpg',
  './pets/scarf-snowman.jpg',
  './pets/redhat-snowman.jpg',
  './pets/lop-bunny.jpg',
  './pets/panda-cub.jpg',
  './pets/penguin-chick.jpg',
  './pets/grape-hamster.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // NEVER cache API sync or health endpoints!
  if (url.pathname.startsWith('/api/') || url.pathname === '/health') return;
  if (url.pathname.includes('/@') || url.pathname.includes('/src/') || url.pathname.includes('hot-update')) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
