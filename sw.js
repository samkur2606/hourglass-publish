const scopeUrl = new URL(self.registration.scope);
const scopePath = scopeUrl.pathname;
const environment = scopePath.endsWith("/test/") ? "test" : "production";
const CACHE_NAME = `hourglass-${environment}-shell-v1`;
const CACHE_PREFIX = `hourglass-${environment}-`;

function inScope(url) {
  return url.origin === scopeUrl.origin && url.pathname.startsWith(scopePath)
    && (environment === "test" || !url.pathname.startsWith(scopePath + "test/"));
}

// Commit the HTML last so an interrupted update leaves a usable offline entry.
async function updateEntry(cache) {
  const page = await fetch(scopePath, { cache: "no-cache" });
  if (!page.ok) throw new Error("Unable to load application shell");
  const html = await page.clone().text();
  const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)]
    .map(match => new URL(match[1], scopeUrl))
    .filter(url => inScope(url) && url.pathname.startsWith(scopePath + "assets/"));
  if (!assets.length) throw new Error("Application shell is missing assets");
  await Promise.all(assets.map(async url => {
    if (!await cache.match(url.href)) await cache.add(url.href);
  }));
  await cache.put(scopePath, page.clone());
  return page;
}

self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll([scopePath + "manifest.webmanifest", scopePath + "icon.svg"]);
  await updateEntry(cache);
})()));

self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
  await self.clients.claim();
})()));

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!inScope(url)) return;
  if (request.mode === "navigate" && (url.pathname === scopePath || url.pathname === scopePath + "index.html")) {
    event.respondWith(caches.open(CACHE_NAME).then(async cache => {
      try { return await updateEntry(cache); }
      catch (error) {
        const offline = await cache.match(scopePath);
        if (offline) return offline;
        throw error;
      }
    }));
  } else if (url.pathname.startsWith(scopePath + "assets/") || [scopePath + "icon.svg", scopePath + "manifest.webmanifest"].includes(url.pathname)) {
    event.respondWith(caches.open(CACHE_NAME).then(async cache => {
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    }));
  }
});
