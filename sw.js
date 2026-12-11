// Офлайн-кэш. При каждом обновлении приложения меняется номер версии.
const CACHE = 'romana-v1.3';
const AUDIO_CACHE = 'romana-audio-1';
const FILES = [
  './', 'index.html', 'app.js', 'icons.js', 'audio/index.js', 'manifest.webmanifest', 'fonts/fonts.css',
  'fonts/mulish-cyrillic-500-normal.woff2', 'fonts/mulish-cyrillic-600-normal.woff2', 'fonts/mulish-cyrillic-700-normal.woff2', 'fonts/mulish-cyrillic-800-normal.woff2', 'fonts/mulish-latin-500-normal.woff2', 'fonts/mulish-latin-600-normal.woff2', 'fonts/mulish-latin-700-normal.woff2', 'fonts/mulish-latin-800-normal.woff2', 'fonts/mulish-latin-ext-500-normal.woff2', 'fonts/mulish-latin-ext-600-normal.woff2', 'fonts/mulish-latin-ext-700-normal.woff2', 'fonts/mulish-latin-ext-800-normal.woff2',
  'content/lessons.js', 'content/vocab.js', 'content/packs.js', 'content/tech.js', 'content/grammar.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== AUDIO_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Записи: из кэша записей, с поддержкой Range (Safari запрашивает аудио частями)
async function audioResponse(req) {
  let r = await caches.match(req.url);
  if (!r) {
    try { r = await fetch(req.url); if (r.ok) { const c = await caches.open(AUDIO_CACHE); c.put(req.url, r.clone()); } }
    catch (e) { return new Response('', { status: 504 }); }
  }
  const range = req.headers.get('range');
  if (!range || !r.ok) return r;
  const buf = await r.arrayBuffer(), total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = m[1] ? +m[1] : 0, end = Math.min(m[2] ? +m[2] : total - 1, total - 1);
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': 'audio/mp4', 'Content-Range': `bytes ${start}-${end}/${total}`,
    'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin && /\/audio\/[^/]+\.m4a$/.test(url.pathname)) { e.respondWith(audioResponse(e.request)); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(resp => {
    if (resp.ok && url.origin === location.origin) { const copy = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return resp;
  }).catch(() => caches.match('index.html'))));
});
