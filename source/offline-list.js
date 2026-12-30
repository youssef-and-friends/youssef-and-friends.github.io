// Lists every file Grade 1 needs without internet -> data/offline-g1.json. Run from the repo root after adding content.
const fs = require('fs');
const s = fs.readFileSync('index.html', 'utf8').replace(/\r/g, '');
const key = eval('(' + s.match(/function audioKey[\s\S]*?\n}/)[0] + ')');
const idx = JSON.parse(fs.readFileSync('audio/index.json'));
const collect = grades => {
  const S = new Set();
  const add = (l, t) => { t = String(t || '').trim(); if (t) S.add(key(l, t)); };
  const parts = x => x.match(/[^.!?؟]+[.!?؟]*[”"]?/g) || [x];
  for (const sub of ['math', 'science', 'social', 'english', 'arabic', 'islamic']) for (const g of grades) {
    const f = `data/curr-${sub}-g${g}.json`; if (!fs.existsSync(f)) continue;
    const L = ['arabic', 'islamic'].includes(sub) ? 'ar' : 'en';
    for (const tp of JSON.parse(fs.readFileSync(f))) {
      add(L, tp.t);
      (tp.lesson || []).forEach(([, x]) => parts(x).forEach(y => add('en', y)));
      tp.qs.forEach(q => add(L, q.p.replace(/[«»"…]/g, '')));
      (tp.steps || []).forEach(st => { parts(st.say).forEach(y => add(L, y)); if (st.try) add(L, st.try.p); });
    }
  }
  for (const g of grades) for (const L of ['ar', 'en']) {
    const f = `data/stories-g${g}-${L}.json`; if (!fs.existsSync(f)) continue;
    for (const st of JSON.parse(fs.readFileSync(f))) {
      st.pages.forEach(([, t]) => parts(t).forEach(y => add(L, y.trim().replace(/[“”"]/g, ''))));
      (Array.isArray(st.q) ? st.q : [st.q]).forEach(q => q && add(L, q.p));
    }
  }
  return S;
};
// every recording except the ones only higher grades use
const one = collect([1]), app = new Set();
// anything written inside the app itself is kept, even if a higher grade says the same sentence
for (const m of s.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g)) { const t = (m[1] ?? m[2]).replace(/\\(.)/g, '$1').trim(); for (const l of ['en', 'ar']) { app.add(key(l, t)); app.add(key(l, t.replace(/[«»"…]/g, ''))); } }
const other = new Set([...collect([2, 3, 4, 5, 6])].filter(k => !one.has(k) && !app.has(k)));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
const files = [
  ...idx.filter(k => !other.has(k)).map(k => `audio/${k.slice(0, 2)}/${k}.mp3`),
  ...walk('spell').filter(f => f.endsWith('.mp3')).map(f => f + '?v=2'),
  ...walk('game').filter(f => !f.endsWith('.txt')),
  ...walk('data').filter(f => f.endsWith('.json') && !f.includes('offline-') && !/-g[2-6]/.test(f))
];
const bytes = files.reduce((n, f) => n + fs.statSync(f.split('?')[0]).size, 0);
fs.writeFileSync('data/offline-g1.json', JSON.stringify({ mb: Math.round(bytes / 1048576), files }));
console.log(files.length, 'files', Math.round(bytes / 1048576), 'MB');
