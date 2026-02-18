// public/service-worker.js
const CACHE_NAME = "reports-cache-v1";
const PRECACHE_URLS = ["/", "/index.html"];

// Install: cache static GET resources
self.addEventListener("install", (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

// Fetch: only handle GET requests for caching
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return; // skip POST/PUT/DELETE

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((resp) => {
          // only cache successful (200) responses
          if (!resp || resp.status !== 200 || resp.type !== "basic") return resp;
          try {
            const respClone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, respClone));
          } catch (e) {
            console.warn("Cache put failed:", e);
          }
          return resp;
        })
        .catch(() => cached || Promise.reject("Network failure"));
    })
  );
});
