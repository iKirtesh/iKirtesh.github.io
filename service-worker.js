const CACHE = "ikirtesh-shell-v8";
const SHELL = ["/assets/site.css?v=1", "/assets/home.css?v=1", "/", "/courses/", "/manifest.webmanifest", "/pwa-icon.svg", "/favicon.svg", "/courses/course-shell.css?v=8", "/courses/course-shell.js?v=12", "/courses/features.js?v=6", "/microservices/", "/sql/"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  // Network first, so updates show at once; the cache is only for offline use.
  event.respondWith(fetch(request, { cache: "no-cache" }).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(request, copy)); }
    return response;
  }).catch(() => caches.match(request).then(cached => cached ||
    (request.mode === "navigate" ? caches.match("/courses/").then(page => page || caches.match("/")) : Response.error()))));
});
