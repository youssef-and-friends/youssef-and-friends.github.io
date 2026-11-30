// usage: node skel-check.js <grade>  -> compares data/stories-gN-ar-{1,2}.json with data-tk/ versions
const fs = require('fs'), path = require('path');
const g = process.argv[2];
const strip = s => String(s).replace(/[\u064B-\u0652\u0670\u0640]/g, '');
const HARAKAT = /[\u064B-\u0652]/g;
let bad = 0, words = 0, bare = 0;
for (const p of [1, 2]) {
  const a = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', `stories-g${g}-ar-${p}.json`), 'utf8'));
  const fb = path.join(__dirname, 'data-tk', `stories-g${g}-ar-${p}.json`);
  if (!fs.existsSync(fb)) { console.log('MISSING', fb); bad++; continue; }
  const b = JSON.parse(fs.readFileSync(fb, 'utf8'));
  if (a.length !== b.length) { console.log('COUNT', p, a.length, b.length); bad++; continue; }
  a.forEach((s, i) => {
    const t = b[i];
    const pairs = [[s.t, t.t]];
    s.pages.forEach((pg, k) => pairs.push([pg[1], t.pages[k] && t.pages[k][1]]));
    const qa = Array.isArray(s.q) ? s.q : [s.q], qb = Array.isArray(t.q) ? t.q : [t.q];
    qa.forEach((q, k) => { pairs.push([q.p, qb[k] && qb[k].p]); q.opts.forEach((o, j) => pairs.push([o, qb[k] && qb[k].opts[j]])); });
    if (s.id !== t.id || s.pages.length !== t.pages.length) { console.log('SHAPE', s.id); bad++; }
    for (const [x, y] of pairs) {
      if (strip(x) !== strip(y)) { bad++; if (bad < 15) console.log('CHANGED', s.id, '|', strip(x).slice(0, 60), '=>', strip(y || '').slice(0, 60)); }
      for (const w of String(y || '').split(/\s+/)) { if (/[\u0621-\u064A]{2,}/.test(w)) { words++; if (!HARAKAT.test(w)) bare++; HARAKAT.lastIndex = 0; } }
    }
  });
}
console.log(`grade ${g}: changed=${bad} arabicWords=${words} wordsWithoutAnyHaraka=${bare}`);
