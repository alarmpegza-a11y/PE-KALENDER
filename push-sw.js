// Zeigt Push-Nachrichten an, auch wenn die App geschlossen ist. Speichert bewusst nichts zwischen.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = (e.data && e.data.json().data) || {}; } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.titel || 'PE Kalender', {
    body: d.text || 'Es gibt Neuigkeiten im Kalender.', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', lang: 'de-CH',
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => {
    const offen = l.find((c) => c.url.startsWith(self.registration.scope));
    return offen ? offen.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
