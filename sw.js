const CACHE = 'antisismica-v3-5';
const FILES = ["./", "index.html", "manifest.webmanifest", "maskable-512.png", "icon-180.png", "icon-192.png", "icon-512.png", "barlow-condensed-latin-800-normal.woff2", "barlow-condensed-latin-600-normal.woff2", "barlow-latin-700-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-latin-400-normal.woff2", "barlow-latin-500-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; }).catch(() => caches.match('index.html'))));
});
