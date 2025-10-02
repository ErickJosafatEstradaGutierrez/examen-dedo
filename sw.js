const CACHE_NAME = "mi-universidad-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/manifest.json"
];

// Instalación y cacheo inicial del App Shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Estrategia Cache First para que funcione offline
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
