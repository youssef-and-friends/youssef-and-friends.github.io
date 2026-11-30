// usage: node check-part.js <file 1|2> <start> <end-inclusive>
// compares data-tk/parts/p<file>-<start>.json with data/stories-g6-ar-<file>.json slice
const fs = require('fs'), path = require('path');
const [f, st, en] = process.argv.slice(2).map(Number);
const strip = s => String(s).replace(/[ً-ْٰـ]/g, '');
const H = /[ً-ْ]/;
const a = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', `stories-g6-ar-${f}.json`), 'utf8')).slice(st, en + 1);
const b = JSON.parse(fs.readFileSync(path.join(__dirname, `p${f}-${st}.json`), 'utf8'));
let bad = 0, bare = [];
if (a.length !== b.length) { console.log('COUNT', a.length, b.length); process.exit(1); }
a.forEach((s, i) => {
  const t = b[i];
  if (s.id !== t.id || s.c !== t.c || s.topic !== t.topic || s.pages.length !== t.pages.length) { console.log('SHAPE', s.id); bad++; }
  const pairs = [[s.t, t.t]];
  s.pages.forEach((pg, k) => { if (pg[0] !== (t.pages[k] || [])[0]) { console.log('EMOJI', s.id, k); bad++; } pairs.push([pg[1], t.pages[k] && t.pages[k][1]]); });
  s.q.forEach((q, k) => { pairs.push([q.p, t.q[k] && t.q[k].p]); q.opts.forEach((o, j) => pairs.push([o, t.q[k] && t.q[k].opts[j]])); });
  for (const [x, y] of pairs) {
    if (strip(x) !== strip(y)) {
      bad++;
      const X = strip(x), Y = strip(y || '');
      let d = 0; while (d < X.length && X[d] === Y[d]) d++;
      console.log('CHANGED', s.id, '| want:', X.slice(Math.max(0, d - 15), d + 25), '| got:', Y.slice(Math.max(0, d - 15), d + 25));
    }
    for (const w of String(y || '').split(/\s+/)) if (/[ء-ي]{2,}/.test(w) && !H.test(w)) bare.push(w);
  }
});
console.log(`p${f}-${st}: changed=${bad} bare=${bare.length} ${bare.join(' ')}`);
