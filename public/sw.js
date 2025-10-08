// New: public/sw.js (Service Worker)
self.addEventListener('push', event => {
  const data = event.data.json();
  const options = {
    body: data.body,
    icon: 'images/logo.svg',
    badge: '/images/badge.png'
  };
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});