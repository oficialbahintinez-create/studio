// Alohida internetsiz ilova yopildi: eski nusxa o'chadi va ochiq oynalar yangi ilovaga o'tadi. Dizaynlarga tegilmaydi
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (/^bahinza-[0-9a-f]{10}$/.test(k)) await caches.delete(k); await self.registration.unregister(); for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(new URL('../online/', self.registration.scope).href).catch(() => { }); })()));
