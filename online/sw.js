// Bahinza Studio online: birinchi ochilgandan keyin internetsiz ham ochiladi
const C = 'bonline-e985a351fd', P = 'bpic-1'; // P: rasmlar, yangi versiyada ham saqlanadi
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bonline-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(n => { if (n.ok && u.pathname.includes('/online/rasm/')) { const c = n.clone(); e.waitUntil(caches.open(P).then(p => p.put(e.request, c))); } return n; })));
});
