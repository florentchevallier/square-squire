/* The Square Squire service worker: makes the tool installable and lets it open offline.
   The page itself is network first (revalidated with the server, never from the HTTP cache), so an update shows as soon as you are online;
   libraries and images are cache first. Map tiles and the build number are never cached. */
const CACHE = 'square-squire-v2';
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
];
const CORE = ['./', 'manifest.json', 'assets/logo-32.png', 'assets/logo-192.png', 'assets/logo-512.png',
  'assets/mascot-192.png', 'assets/santa-192.png', ...LIBS];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === location.origin && url.pathname.startsWith(new URL('./', location).pathname);
  if (req.mode === 'navigate' && own) {           // the page: network first, cache as fallback
    e.respondWith(fetch(req, { cache:'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put('./', c)); return r; })
      .catch(() => caches.match('./')));
  } else if (LIBS.includes(req.url) || (own && url.pathname.includes('/assets/'))) {   // cache first
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); } return r; })));
  }                                                // everything else (map tiles, GitHub API): plain network
});
