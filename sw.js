// sw.js — CODED service worker. Goals:
//   • installable / offline-capable PWA
//   • FORCE UPDATES: app code (html/css/js/json) is network-first, so a fresh
//     open always pulls the latest build when online. The SW itself skips
//     waiting and claims clients immediately, and the page reloads once the new
//     worker takes control (see src/pwa.js).
//   • be kind to mobile data: heavy static media (images/video/fonts/audio) is
//     cache-first — fetched once, reused — since those change by filename.
//
// Bump CACHE_VERSION on any change you want to guarantee invalidates old caches.
const CACHE_VERSION = "coded-v12";
const CACHE = CACHE_VERSION;

// Best-effort precache of the shell so a cold offline launch still works.
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./styles/app.css",
  "./styles/ui.css",
  "./styles/game.css",
  "./src/main.js",
  "./assets/brand/logo.png",
  "./assets/brand/icon-192.png"
];

const MEDIA_RE = /\.(?:png|jpg|jpeg|gif|webp|svg|ico|mp4|webm|mov|woff2?|ttf|otf|mp3|ogg|wav)$/i;

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(SHELL.map((u) => c.add(u)))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// let the page tell a waiting worker to take over right now
self.addEventListener("message", (e) => { if (e.data === "SKIP_WAITING") self.skipWaiting(); });

async function cacheFirst(req) {
  const cached = await caches.match(req);
  if (cached) return cached;
  const res = await fetch(req);
  if (res && res.ok) { const c = await caches.open(CACHE); c.put(req, res.clone()); }
  return res;
}

async function networkFirst(req) {
  // Bypass the browser HTTP cache for app code (js/css/json) so a fresh open
  // always pulls the newest build — otherwise a stale HTTP-cached module can
  // keep an old UI on screen even though the SW is "network-first". Navigations
  // are left to default fetch (a navigate Request can't take a custom cache
  // init), and they revalidate anyway.
  const init = req.mode === "navigate" ? undefined : { cache: "no-store" };
  try {
    const res = init ? await fetch(req, init) : await fetch(req);
    if (res && res.ok) { const c = await caches.open(CACHE); c.put(req, res.clone()); }
    return res;
  } catch (err) {
    const cached = await caches.match(req);
    if (cached) return cached;
    if (req.mode === "navigate") {
      const shell = await caches.match("./index.html");
      if (shell) return shell;
    }
    throw err;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // let cross-origin (fonts CDN) pass through
  if (MEDIA_RE.test(url.pathname)) e.respondWith(cacheFirst(req));
  else e.respondWith(networkFirst(req));
});
