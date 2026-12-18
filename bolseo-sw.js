const CACHE = "bolseo-app-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).then(res => {
    if (res.ok && new URL(event.request.url).origin === self.location.origin) {
      const copia = res.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copia));
    }
    return res;
  }).catch(() => caches.match(event.request)));
});
