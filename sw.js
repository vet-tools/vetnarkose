// VetNarkose · © 2026 Andreas Gebel · SPDX-License-Identifier: EUPL-1.2
// Service Worker: hält die App offline verfügbar.
// Jede Version legt beim Installieren ALLE Dateien in einen eigenen Cache und liefert danach nur
// aus diesem Cache. So gehören index.html, dosen.js usw. immer zur selben Version.
// Der Cache-Name kommt aus version.js (von der GitHub Action geschrieben) – nichts von Hand hochzählen.
//   Beta:  neue Version wartet, bis jemand in der App auf „Aktualisieren“ tippt (nicht während einer Narkose).
//   Alpha: neue Version übernimmt sofort (nur zum Testen).
importScripts('version.js');
const B = self.VN_BUILD || {};
const KANAL = B.kanal === 'beta' ? 'beta' : 'alpha';
const CACHE = ['vetnarkose', KANAL, B.version || B.nach || '0', B.commit || 'dev', B.datum || ''].join('-');
const FILES = [
  './',
  'index.html',
  'version.js',
  'dosen.js',
  'CHANGELOG.md',
  'docs/VetNarkose-Kurzanleitung.pdf',
  'manifest.webmanifest',
  'lib/jspdf.umd.min.js',
  'lib/jspdf.plugin.autotable.min.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'
];
const SCOPE = new URL(self.registration.scope).pathname;   // z. B. /vetnarkose/ oder /vetnarkose/alpha/

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => { if (KANAL === 'alpha') return self.skipWaiting(); })
  );
});

self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

// Nur Caches des eigenen Kanals aufräumen (Beta auch die alten „vetnarkose-v…“ bis v38).
const ownCache = k => KANAL === 'alpha' ? k.startsWith('vetnarkose-alpha-') : k.startsWith('vetnarkose-') && !k.startsWith('vetnarkose-alpha-');
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => ownCache(k) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(SCOPE)) return;
  // Die Beta (Bereich /vetnarkose/) ist auch für /vetnarkose/alpha/ zuständig, solange die Alpha
  // keinen eigenen Service Worker hat: dort nichts abfangen und nichts speichern.
  if (KANAL === 'beta' && url.pathname.startsWith(SCOPE + 'alpha/')) return;
  const key = req.mode === 'navigate' ? 'index.html' : req;
  e.respondWith(
    caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true }).then(hit => hit || fetch(req)))
  );
});
