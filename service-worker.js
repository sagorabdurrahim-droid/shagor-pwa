const CACHE_NAME = "shagor-pwa-v4";
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            key.startsWith("shagor-pwa-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );

      await self.clients.claim();

      console.log("SHAGOR PWA ACTIVATED AND CLAIMED");
    })()
  );
});
