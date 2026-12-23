// Energizer offline cache. Bump VERSION when the app changes.
const VERSION = "energizer-v5";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./data.js"];
// cache: "reload" salta la copia del browser, cosi' index.html e data.js sono sempre della stessa versione.
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Serve from cache at once, refresh the cache from the network in the background.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const cache = caches.open(VERSION);
  const net = fetch(e.request).then(async r => { if (r.ok) await (await cache).put(e.request, r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(cache.then(c => c.match(e.request, {ignoreSearch: true})).then(hit => hit || net));
});
