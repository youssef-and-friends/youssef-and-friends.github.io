// merges part files into data-tk/stories-g6-ar-{1,2}.json; id/c/topic/emoji copied from input
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
for (const [f, starts] of [[1, [0, 4, 9]], [2, [0, 4, 9]]]) {
  const src = JSON.parse(fs.readFileSync(path.join(root, 'data', `stories-g6-ar-${f}.json`), 'utf8'));
  let out = [];
  for (const s of starts) out = out.concat(JSON.parse(fs.readFileSync(path.join(__dirname, `p${f}-${s}.json`), 'utf8')));
  if (out.length !== src.length) throw new Error('count ' + f);
  const res = src.map((s, i) => {
    const t = out[i];
    if (t.id !== s.id) throw new Error('order ' + s.id);
    return { id: s.id, t: t.t, c: s.c, topic: s.topic, pages: s.pages.map((pg, k) => [pg[0], t.pages[k][1]]), q: t.q };
  });
  fs.writeFileSync(path.join(root, 'data-tk', `stories-g6-ar-${f}.json`), JSON.stringify(res, null, 1), 'utf8');
}
console.log('merged');
