// FestiveGuest's notifications (src/utils/push.js): shows what the API sends while the site is closed, and opens the
// right page when one is tapped. Nothing else: no caching, the site never loads through here.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let note = {};
  try { note = event.data.json(); } catch { /* an empty push: show the plain one */ }
  event.waitUntil((async () => {
    // A message while FestiveGuest is on screen: the page already shows it.
    if (note.kind === 'message') {
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      if (windows.some((w) => w.visibilityState === 'visible')) return;
    }
    await self.registration.showNotification(note.title || 'FestiveGuest', {
      body: note.body || '',
      icon: '/apple-touch-icon.png?v=3',
      tag: note.tag,
      renotify: !!note.tag,
      data: { url: note.url || '/' },
    });
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || '/', self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = windows.find((w) => new URL(w.url).origin === self.location.origin);
    if (!open) return self.clients.openWindow(url);
    await open.focus().catch(() => {}); // the page still changes even if the browser won't bring the tab forward
    if (open.url !== url) await open.navigate(url).catch(() => self.clients.openWindow(url));
  })());
});
