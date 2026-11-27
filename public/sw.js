// Stale-while-revalidate: serve from cache (works offline), refresh in the background,
// so edits to data.js etc. show up on the next load without bumping CACHE.
const CACHE = 'teddy-v2';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'audio.js', 'data.js', 'art.js', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

// Page sends item images and voice clips from data.js; cache any we don't have yet.
self.addEventListener('message', e => e.waitUntil(caches.open(CACHE).then(c =>
  Promise.all(e.data.map(u => c.match(u).then(hit => hit || c.add(u)).catch(() => {})))
)));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
