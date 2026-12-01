// Usage: node qcheck.js <grade> <ar|en>   — reports stories whose total questions (existing + data-q/q-g{G}-{L}-*.json) != target (ar 5, en 10)
const fs = require('fs'), path = require('path');
const [g, L] = [process.argv[2], process.argv[3]]; const need = L === 'ar' ? 5 : 10;
let list = JSON.parse(fs.readFileSync(path.join(__dirname, 'out/data', `stories-g${g}-${L}.json`), 'utf8'));
if (g === '1') list = list.concat(require('./starter-stories.json')[L]);
const extra = {}; const errs = [];
for (const f of fs.readdirSync(path.join(__dirname, 'data-q')).filter(f => f.startsWith(`q-g${g}-${L}-`) && f.endsWith('.json'))) {
  let o; try { o = JSON.parse(fs.readFileSync(path.join(__dirname, 'data-q', f), 'utf8')); } catch (e) { errs.push(f + ' JSON ERROR ' + e.message); continue; }
  for (const [id, qs] of Object.entries(o)) { if (extra[id]) errs.push('id in two files: ' + id); extra[id] = qs;
    qs.forEach((q, k) => { if (!q || typeof q.p !== 'string' || !q.p.trim() || !Array.isArray(q.opts) || q.opts.length !== 3 || q.opts.some(x => typeof x !== 'string' || !x.trim()) || new Set(q.opts.map(x => x.trim())).size !== 3) errs.push(`${f} ${id} q${k} bad shape`);
      if (/تصالح|reconciliation/i.test(JSON.stringify(q))) errs.push(`${f} ${id} banned word`); }); }
}
const ids = new Set(list.map(s => s.id)); Object.keys(extra).forEach(id => ids.has(id) || errs.push('unknown id ' + id));
let ok = 0; const bad = [];
list.forEach(s => { const sq = Array.isArray(s.q) ? s.q : [s.q], x = extra[s.id] || []; const merged = x.length && sq.some(q => q.p === x[x.length - 1].p); const have = merged ? sq.length : sq.length + x.length; have === need ? ok++ : bad.push(`${s.id} has ${have}`); });
console.log(`g${g}-${L}: ${ok}/${list.length} complete (target ${need} questions each)`); errs.slice(0, 30).forEach(e => console.log('ERR', e)); if (bad.length) console.log('NOT DONE (' + bad.length + '):', bad.slice(0, 40).join(', '));
