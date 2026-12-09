self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

function isShopPage(c) {
  try { return !/^\/admin/i.test(new URL(c.url).pathname); } catch (e) { return true; }
}

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var d = e.notification.data || {};
  var base = d.url || (self.location.origin + '/');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    var shop = cs.filter(isShopPage)[0];
    if (shop) {
      shop.postMessage({ type: 'cl-notify' });
      return shop.focus();
    }
    var u = base + (base.indexOf('?') < 0 ? '?' : '&') + 'notif=1';
    return self.clients.openWindow(u);
  }));
});
