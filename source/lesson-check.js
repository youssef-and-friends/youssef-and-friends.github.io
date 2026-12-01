// node lesson-check.js <file> [expectedTopics]  — validates a lessons file (full topics with steps + qs)
const fs = require('fs'); const f = process.argv[2]; const want = +process.argv[3] || 0; const errs = [];
let a; try { a = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.log('JSON ERROR', e.message); process.exit(1); }
const ar = /arabic|islamic/.test(f);
const q3 = (q, w) => { if (!q || typeof q.p !== 'string' || !q.p.trim()) errs.push(w + ' empty p'); if (!Array.isArray(q.opts) || q.opts.length !== 3 || q.opts.some(o => typeof o !== 'string' || !o.trim()) || new Set(q.opts.map(o => o.trim())).size !== 3) errs.push(w + ' opts must be 3 different strings'); };
if (!Array.isArray(a)) errs.push('not an array'); else {
  if (want && a.length !== want) errs.push(`has ${a.length} topics, expected ${want}`);
  a.forEach((tp, i) => { const w = `#${i} ${tp.t}`;
    if (!tp.t || !tp.i) errs.push(w + ' missing t/i');
    if (!Array.isArray(tp.steps) || tp.steps.length < 5 || tp.steps.length > 8) errs.push(w + ' steps must be 5-7');
    else { let tries = 0; tp.steps.forEach((s, k) => { if (!s.e || !s.say) errs.push(`${w} step${k} missing e/say`); if (s.show && s.show.length > 70) errs.push(`${w} step${k} show too long`); if (s.try) { tries++; q3(s.try, `${w} step${k} try`); } }); if (tries < 3) errs.push(w + ' needs 3+ try'); }
    if (!Array.isArray(tp.qs) || tp.qs.length !== 12) errs.push(w + ' qs must be exactly 12'); else tp.qs.forEach((q, k) => q3(q, `${w} q${k}`));
    const txt = JSON.stringify(tp);
    if (/تصالح|reconciliation/i.test(txt)) errs.push(w + ' banned word');
    if (ar && /[A-Za-z]{2,}/.test(txt.replace(/"(t|i|std|steps|e|say|show|try|p|opts|qs|v)"/g, '').replace(/"std":"[^"]*"/g, ''))) errs.push(w + ' Latin letters in Arabic text');
    if (ar) { let bare = 0; txt.replace(/"std":"[^"]*"/g, '').split(/[^\u0621-\u0652\u0670]+/).forEach(x => { if (x.length >= 3 && !/[\u064B-\u0652]/.test(x)) bare++; }); if (bare > 2) errs.push(`${w} ${bare} Arabic words without tashkeel`); }
  });
}
if (errs.length) { errs.slice(0, 40).forEach(e => console.log('ERR', e)); process.exit(1); } console.log('OK', a.length, 'topics');
