// Zeigt Push-Nachrichten an, auch wenn die App geschlossen ist. Speichert bewusst nichts zwischen.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const fenster = () => self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => l.filter((c) => c.url.startsWith(self.registration.scope)));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = (e.data && e.data.json().data) || {}; } catch (_) {}
  e.waitUntil(fenster().then((l) => l.forEach((c) => c.postMessage('pe-push'))).catch(() => {}));
  e.waitUntil(self.registration.showNotification(d.titel || 'PE Kalender', {
    body: d.text || 'Es gibt Neuigkeiten im Kalender.', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', lang: 'de-CH',
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(fenster().then(async (l) => {
    if (!l.length) return self.clients.openWindow(self.registration.scope);
    l[0].postMessage('pe-geoeffnet');
    return l[0].focus();
  }));
});
