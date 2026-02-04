const CACHE_NAME = "muveapp-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/login.html",
  "/register.html",
  "/passenger.html",
  "/driver.html",
  "/admin.html",
  "/ride.html",
  "/support.html",
  "/profile.html",
  "/styles.css",
  "/app.js",
  "/manifest.json",
  "/assets/icon.svg",
  "/assets/favicon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      )
    )
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
