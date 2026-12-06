const CACHE = 'chispin-v1';
const PRECACHE = [
  '/',
  '/index.html',
];
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      if (res.ok && e.request.url.startsWith(self.location.origin) && e.request.method === 'GET') {
        const c = caches.open(CACHE); c.then(ca => ca.put(e.request, res.clone()));
      }
      return res;
    }).catch(() => caches.match('/index.html')))
  );
});
