// Lets the app open with no signal. Always tries the network first, so updates arrive.
const CACHE = "fd27-v2";
const FILES = ["./", "index.html", "config.js", "manifest.webmanifest", "icon.png",
  "logo.png", "source-sans-400.woff2", "source-sans-600.woff2", "asap-condensed-700.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
