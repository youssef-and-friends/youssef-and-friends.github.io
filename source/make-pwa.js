// Turns the artifact page into a standalone installable web app in ./pwa
const fs = require('fs'), path = require('path');
const here = __dirname, out = path.join(here, 'pwa');
fs.mkdirSync(path.join(out, 'data'), { recursive: true });
fs.mkdirSync(path.join(out, 'icons'), { recursive: true });

let page = fs.readFileSync(path.join(here, 'yousef.html'), 'utf8');
page = page.replace(/<title>[^<]*<\/title>\s*/, '').replace(/<meta name="claude:viewport-fit-sides"[^>]*>\s*/, '');
const dataFiles = fs.readdirSync(path.join(here, 'out', 'data')).filter(f => f.endsWith('.json'));
dataFiles.forEach(f => fs.copyFileSync(path.join(here, 'out', 'data', f), path.join(out, 'data', f)));
const version = 'yf-' + Date.now();

const head = `<!doctype html>
<html lang="en" translate="no" class="notranslate">
<head>
<meta charset="utf-8">
<meta name="google" content="notranslate">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Youssef &amp; Friends</title>
<meta name="description" content="Youssef &amp; Friends: Arabic, Islamic studies, English, Math, Science, Social Studies and 336 read-aloud stories.">
<meta name="theme-color" content="#3D6BFF">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Youssef &amp; Friends">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<style>
:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
body{margin:0;font-size:14px}img{max-width:100%}[hidden]{display:none!important}
</style>
</head>
<body>
`;
const tail = `
<script>document.getElementById('ver').textContent = 'Version ${new Date().toISOString().slice(0,16).replace('T',' ')}';</script>
<script>
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(r => { r.update(); setInterval(() => r.update(), 30 * 60 * 1000); }).catch(() => {}));
  // a new version took over: reload once so the child always sees the latest
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && navigator.serviceWorker.controller) { reloaded = true; location.reload(); } });
}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(out, 'index.html'), head + page + tail);

const manifest = {
  name: 'Youssef & Friends',
  short_name: 'Youssef & Friends',
  description: 'Learn Arabic, Islamic studies, English, Math, Science and Social Studies, with 336 read-aloud stories.',
  start_url: './',
  scope: './',
  display: 'standalone',
  orientation: 'any',
  background_color: '#EEF6FF',
  theme_color: '#3D6BFF',
  lang: 'en',
  dir: 'auto',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
};
fs.writeFileSync(path.join(out, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));

const precache = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']
  .concat(dataFiles.filter(f => f.startsWith('curr-') || /g1-/.test(f)).map(f => 'data/' + f));
const sw = `// Youssef & Friends offline cache
const CACHE = '${version}';
const PRECACHE = ${JSON.stringify(precache)};
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
`;
fs.writeFileSync(path.join(out, 'sw.js'), sw);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('pwa built:', dataFiles.length, 'data files, version', version);
