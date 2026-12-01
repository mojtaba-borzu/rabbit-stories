const shell = "burrow-shell-" + BUILD;
const pages = "burrow-reading-v1";
const core = ["/", "/offline.html", "/manifest.webmanifest", "/icons/orbit-96.png", ...ASSETS];

async function save(cache, path) {
  const response = await fetch(path, {cache: "reload"});
  if (!response.ok || response.redirected) throw new Error("Resource unavailable");
  await cache.put(path, response);
}

self.addEventListener("install", event => {
  event.waitUntil(caches.open(shell).then(cache => Promise.all(core.map(path => save(cache, path)))));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("burrow-shell-") && key !== shell) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("message", event => {
  const {type, pathname, image} = event.data || {};
  if (type !== "save-page" || !/^\/(?:stories|category)\/[a-z0-9-]+\/?$/.test(pathname)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(pages);
    const paths = [pathname.replace(/\/?$/, "/")];
    if (/^\/orbit-\d+\.webp$/.test(image)) paths.push(image);
    await Promise.all(paths.map(path => save(cache, path)));
  })().catch(() => {}));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(async () =>
      (await caches.match(url.pathname)) || (await caches.match("/offline.html"))));
  } else if (ASSETS.includes(url.pathname) || /^\/orbit-\d+\.webp$/.test(url.pathname)) {
    event.respondWith((async () => {
      const hit = await caches.match(url.pathname);
      if (hit) return hit;
      const response = await fetch(request);
      if (response.ok && !response.redirected) {
        const cache = await caches.open(ASSETS.includes(url.pathname) ? shell : pages);
        await cache.put(url.pathname, response.clone());
      }
      return response;
    })());
  }
});

