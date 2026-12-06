// Offline-Speicher: Die App läuft auch ohne Internet. Bei jeder Änderung an der App die Nummer erhöhen.
const CACHE = 'emom-v4';
const FILES = ['./', 'datenschutz', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png',
  'icon-maskable.png', 'apple-touch-icon.png', 'qr.svg', 'fonts/space-grotesk-700.woff2',
  'sport/langlaufen.png', 'sport/skibergsteigen.png', 'sport/laufen.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

// Zuerst der gespeicherte Stand (schnell, auch ohne Netz); im Hintergrund wird aus dem Netz nachgeladen.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r.ok && !r.redirected) { const kopie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, kopie)); }
        return r;
      }).catch(() => hit || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()));
      return hit || net;
    })
  );
});
