// Neueste Version aus dem Netz, ohne Netz die gespeicherte
const C = 'cesky-cestou-8';
const FILES = ['./', 'index.html', 'lektionen.js', 'sammlung.js', 'wiederholung.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('cesky-cestou-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const net = fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  });
  const slow = new Promise((_, no) => setTimeout(no, 3000));
  e.respondWith(Promise.race([net, slow]).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || net)));
});
