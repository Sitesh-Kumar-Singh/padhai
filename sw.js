/* Padhai service worker: offline app shell + daily reminder.
   Bump VERSION (and the ?v= in index.html) whenever any file changes so phones pick up the update. */
var VERSION = 'padhai-v1.0.10';
var SHELL = ['./', 'index.html', 'css/app.css?v=1.0.10', 'js/data.js?v=1.0.10', 'js/logic.js?v=1.0.10', 'js/cards/math.js?v=1.0.10', 'js/cards/bio.js?v=1.0.10', 'js/cards/gen.js?v=1.0.10', 'js/cards/eng.js?v=1.0.10', 'js/cards/pam-plant.js?v=1.0.10', 'js/cards/pam-animal.js?v=1.0.10', 'js/cards/rdna.js?v=1.0.10', 'js/cards/ga.js?v=1.0.10', 'js/quotes.js?v=1.0.10', 'js/app.js?v=1.0.10', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION && k !== 'padhai-meta' && k !== 'padhai-fonts'; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('padhai-fonts').then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) { c.put(req, res.clone()); return res; }).catch(function () { return hit; });
        return hit || net;
      });
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Fresh page when online, cached shell when offline.
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put('index.html', copy); });
      return res;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  }));
});

// Daily reminder via Periodic Background Sync (Chrome on Android, installed app).
function pad(n) { return (n < 10 ? '0' : '') + n; }
function todayStr() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

self.addEventListener('periodicsync', function (e) {
  if (e.tag !== 'padhai-daily') return;
  e.waitUntil(caches.open('padhai-meta').then(function (c) {
    return c.match('reminder.json').then(function (res) { return res ? res.json() : null; }).then(function (cfg) {
      if (!cfg || !cfg.on) return;
      var now = new Date(), p = (cfg.time || '07:00').split(':');
      var due = new Date(); due.setHours(+p[0], +p[1], 0, 0);
      if (now < due) return;
      return c.match('last-shown').then(function (r) { return r ? r.text() : ''; }).then(function (last) {
        if (last === todayStr()) return;
        var title = cfg.days > 0 ? cfg.days + ' days to GATE' : 'Padhai';
        return self.registration.showNotification(title, { body: cfg.body || 'Your study plan is ready', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'padhai-daily' })
          .then(function () { return c.put('last-shown', new Response(todayStr())); });
      });
    });
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './#/today';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if ('focus' in list[i]) {
      var c = list[i];
      return c.focus().then(function (w) { return w && w.navigate ? w.navigate(url).catch(function () { return w; }) : w; });
    }
    return self.clients.openWindow(url);
  }));
});
