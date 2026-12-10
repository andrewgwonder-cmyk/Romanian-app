// Офлайн-кэш. При каждом обновлении приложения меняется номер версии.
const CACHE = 'romana-v1.2';
const FILES = [
  './', 'index.html', 'app.js', 'icons.js', 'manifest.webmanifest', 'fonts/fonts.css',
  'fonts/mulish-cyrillic-500-normal.woff2', 'fonts/mulish-cyrillic-600-normal.woff2', 'fonts/mulish-cyrillic-700-normal.woff2', 'fonts/mulish-cyrillic-800-normal.woff2', 'fonts/mulish-latin-500-normal.woff2', 'fonts/mulish-latin-600-normal.woff2', 'fonts/mulish-latin-700-normal.woff2', 'fonts/mulish-latin-800-normal.woff2', 'fonts/mulish-latin-ext-500-normal.woff2', 'fonts/mulish-latin-ext-600-normal.woff2', 'fonts/mulish-latin-ext-700-normal.woff2', 'fonts/mulish-latin-ext-800-normal.woff2',
  'content/lessons.js', 'content/vocab.js', 'content/packs.js', 'content/tech.js', 'content/grammar.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(resp => {
    if (resp.ok && new URL(e.request.url).origin === location.origin) { const copy = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return resp;
  }).catch(() => caches.match('index.html'))));
});
