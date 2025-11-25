// Development Service Worker
// This is a placeholder service worker for development
self.addEventListener('install', (event) => {
  console.log('Dev service worker installed');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Dev service worker activated');
  event.waitUntil(
    clients.claim()
  );
});

self.addEventListener('fetch', (event) => {
  // In development, we don't want to intercept requests
  // Just let them go through to the network
  return;
});