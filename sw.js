/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
/* Mandarin Cifocus · service worker. Hanya menghapus cache miliknya sendiri (awalan mcf-) dan cache lama aplikasi Mandarin ini. */
const CACHE = 'mcf-v4';
const OLD_MANDARIN = ['zhongwen-v1', 'zhongwen-v1-ext'];
const FILES = ['./', 'index.html', 'app.css', 'core.js', 'art.js', 'world.js', 'data-v1.js', 'data-v2.js', 'data-v3.js', 'data-x.js', 'data-les.js', 'data-les2.js', 'data-txt.js', 'data-ui.js', 'data-say.js', 'say.js', 'bank.js', 'pages.js', 'prof.js', 'arena.js', 'sim.js', 'fx.js', 'boot.js', 'lab.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const EXT = 'mcf-ext-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('mcf-') && k !== CACHE && k !== EXT) || OLD_MANDARIN.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  /* data goresan & pustaka Hanzi Writer dari jsDelivr: simpan setelah pertama diunduh */
  if (u.hostname === 'cdn.jsdelivr.net') { e.respondWith(caches.open(EXT).then(c => c.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; })))); return; }
  if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); return res; }).catch(() => caches.match('index.html', { ignoreSearch: true }))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => { const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => hit); return hit || net; }));
});
