// Cashbook service worker v6: network first, saved copy only when offline
const CACHE = 'cashbook-v6';
const FILES = ['./', './index.html', './manifest.json', './firebase-config.js', './icon-192.png', './icon-512.png'];
const LIBS = ['www.gstatic.com', 'cdnjs.cloudflare.com'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.all(FILES.map(f => fetch(f, { cache: 'reload' }).then(r => r.ok && c.put(f, r)).catch(() => {})))
  ));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => /cashbook/i.test(k) && k !== CACHE);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    // reload the open app once so the new version shows immediately
    const pages = await self.clients.matchAll({ type: 'window' });
    pages.forEach(p => p.navigate(p.url).catch(() => {}));
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const own = url.origin === location.origin;
  if (!own && !LIBS.includes(url.hostname)) return; // never touch Firebase data requests
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await (own ? fetch(req.url, { cache: 'no-cache' }) : fetch(req));
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    } catch (err) {
      const saved = await cache.match(req, { ignoreSearch: own }) ||
        (req.mode === 'navigate' && await cache.match('./index.html'));
      return saved || Response.error();
    }
  })());
});
