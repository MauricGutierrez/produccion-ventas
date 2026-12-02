// Cambiá VERSION cada vez que subas una actualización de la app.
const VERSION = 'v2';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'fuentes').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.hostname.endsWith('googleapis.com') && !u.hostname.startsWith('fonts')) return; // Drive: siempre a la red
  if (u.hostname === 'accounts.google.com') return;
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('fuentes').then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { c.put(e.request, n.clone()); return n; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  // Red primero para tener siempre la última versión; si no hay conexión, la copia guardada.
  e.respondWith(fetch(e.request).then(n => { const c = n.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); return n; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
