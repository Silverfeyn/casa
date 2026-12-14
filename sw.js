// Casa · keeps the app on the phone so it opens without network; always tries the newest version first.
var CACHE = 'casa-v0.26-2';
var FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './badge-96.png', './firebase-app-compat.js', './firebase-messaging-compat.js'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;     // Odín's account, weather: straight to the network
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) {     // always ask GitHub (no 10-minute browser copy)
    if (r.redirected || !r.ok) return fetch(e.request);
    var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    return r;
  }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('./index.html'); }); }));
});
// notifications sent by Odín's account (through Firebase): title, body, tag (a newer one with the same tag replaces the older)
self.addEventListener('push', function (e) {
  var p = {};
  try { p = e.data ? e.data.json() : {}; } catch (er) {}
  var d = p.data || p.notification || p;
  e.waitUntil(self.registration.showNotification(d.title || 'Casa', { body: d.body || '', tag: d.tag || 'casa', icon: 'icon-192.png', badge: 'badge-96.png', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow((e.notification.data && e.notification.data.url) || './');
  }));
});
