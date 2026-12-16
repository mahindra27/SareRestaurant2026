// This site no longer uses a service worker.
// Any browser that still has the old one installed will pick up this
// version, delete the old cached pages and remove itself.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.map(key => caches.delete(key))))
            .then(() => self.registration.unregister())
    );
});
