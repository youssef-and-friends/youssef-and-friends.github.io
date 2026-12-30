// Youssef & Friends offline cache
const CACHE = 'yf-1798651557000';
// sounds are big and never change, so they survive app updates
const AUDIO = 'yf-audio';
const PRECACHE = ["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","game/BufferGeometryUtils.js","game/GLTFLoader.js","game/rush.js","game/SkeletonUtils.js","game/three-entry.js","game/three.module.min.js","data/curr-arabic-g1.json","data/curr-arabic-g2.json","data/curr-arabic-g3.json","data/curr-arabic-g4.json","data/curr-arabic-g5.json","data/curr-arabic-g6.json","data/curr-english-g1.json","data/curr-english-g2.json","data/curr-english-g3.json","data/curr-english-g4.json","data/curr-english-g5.json","data/curr-english-g6.json","data/curr-islamic-g1.json","data/curr-islamic-g2.json","data/curr-islamic-g3.json","data/curr-islamic-g4.json","data/curr-islamic-g5.json","data/curr-islamic-g6.json","data/curr-math-g1.json","data/curr-math-g2.json","data/curr-math-g3.json","data/curr-math-g4.json","data/curr-math-g5.json","data/curr-math-g6.json","data/curr-science-g1.json","data/curr-science-g2.json","data/curr-science-g3.json","data/curr-science-g4.json","data/curr-science-g5.json","data/curr-science-g6.json","data/curr-social-g1.json","data/curr-social-g2.json","data/curr-social-g3.json","data/curr-social-g4.json","data/curr-social-g5.json","data/curr-social-g6.json","data/stories-g1-ar.json","data/stories-g1-en.json","data/extra-q.json","audio/index.json","game/youssef-face.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: serve from cache, refresh in the background
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Pages: network first so updates arrive, cache when offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { caches.open(CACHE).then(c => c.put('index.html', r.clone())); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  if (/\.mp3$/.test(url.pathname)) { e.respondWith(sound(req)); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
// Players ask for byte ranges. Keep the whole file, answer the range from it.
async function sound(req) {
  const cache = await caches.open(AUDIO);
  let res = await cache.match(req.url);
  if (!res) {
    res = await fetch(req.url);
    if (res.status !== 200) return res;
    await cache.put(req.url, res.clone()).catch(() => {});
  }
  const range = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!range || (!range[1] && !range[2])) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const from = range[1] ? +range[1] : Math.max(0, size - +range[2]);
  const to = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
  return new Response(buf.slice(from, to + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${to}/${size}`, 'Content-Length': String(to - from + 1) } });
}
