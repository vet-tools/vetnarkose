// Service Worker: hält die App offline verfügbar.
// Bei jeder Änderung an den Dateien VERSION erhöhen, damit Tablets die neue Version laden.
const VERSION = 'v38';
const CACHE = 'vetnarkose-' + VERSION;
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'lib/jspdf.umd.min.js',
  'lib/jspdf.plugin.autotable.min.js',
  'dosen.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('vetnarkose-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Alle Dateien: erst Netz (damit App und Dosistabelle immer zusammenpassen), sonst Cache (offline).
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const key = req.mode === 'navigate' ? 'index.html' : req;
  e.respondWith(
    (req.mode === 'navigate' ? fetch(req) : fetch(req.url, { cache: 'no-cache' })).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      return res;
    }).catch(() => caches.match(key).then(hit => hit || caches.match(req, { ignoreSearch: true })))
  );
});
