// Minimal service worker so the site can be installed as an app.
// It always fetches fresh files from the network, so updates show up straight away.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {});
