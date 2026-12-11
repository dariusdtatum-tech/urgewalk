// Urge Walk: Site 2.0 (11 Dec 2026) has no offline worker. This one replaces the old book-era worker:
// it deletes every cache it made and unregisters itself, so returning visitors load the new pages.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then((cs) => cs.forEach((c) => c.navigate(c.url))))
})
