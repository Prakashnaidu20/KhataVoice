const CACHE = 'khata-v3-four-languages';
const ASSETS = ['/', '/index.html', '/style.css', '/app.js', '/core.js', '/vendor/react.js', '/vendor/react-dom.js', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || u.pathname.startsWith('/api/'))
    return; e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('/') : Response.error()))); });
