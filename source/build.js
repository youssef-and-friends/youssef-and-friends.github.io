// Merge story parts, validate everything, write publishable files to out/data/.
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data'), out = path.join(__dirname, 'out', 'data');
fs.mkdirSync(out, { recursive: true });
const errs = [], warn = [];
const BAN = /تصالح|reconciliation/i;
const counts = {};
// extra quiz questions (data-q) and step lessons (data-lessons)
const XQ = {}; const qdir = path.join(__dirname, 'data-q');
if (fs.existsSync(qdir)) for (const f of fs.readdirSync(qdir).filter(f => f.endsWith('.json'))) Object.assign(XQ, JSON.parse(fs.readFileSync(path.join(qdir, f), 'utf8')));
const QN = { ar: 5, en: 10 };
let stories = 0, topicsN = 0, qsN = 0;
const seenIds = new Set(), seenTitles = new Set(), seenNorm = new Set(), dropped = [];
const STARTER = ['الحمامة والنملة','الثعلب والعنب','يوسف والشجرة','لولو تقول الحقيقة','العصفور الصغير يطير','يوسف يساعد جدته','الجمل الصبور','المحفظة الضائعة','السمكة نونو','الشمس والريح','النحلة زوزو','يوسف في رمضان'];
const STARTER_EN = ['The Lion and the Mouse','The Tortoise and the Hare','The Ant and the Grasshopper','The Clever Crow','The Boy Who Cried Wolf','The Little Red Hen','The Dog and His Bone','Youssef and the Kite','Sam the Little Seed','The Lost Puppy','Max Brushes His Teeth','Lily’s Rainy Day'];
function normTitle(t) { return String(t).replace(/[ً-ْٰ]/g, '').toLowerCase().replace(/[’'.,!?؟،:]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').split(/\s+/).filter(w => w && !['the','a','an'].includes(w)).map(w => w.replace(/^(و|ف)?(ال)/, '').replace(/s$/, '')).sort().join(' '); }
STARTER.forEach(t => seenNorm.add('ar|' + normTitle(t))); STARTER_EN.forEach(t => seenNorm.add('en|' + normTitle(t)));
function checkQ(q, where) {
  if (!q || typeof q.p !== 'string' || !q.p.trim()) errs.push(where + ': empty question');
  if (!Array.isArray(q.opts) || q.opts.length !== 3) errs.push(where + ': opts must be 3');
  else {
    if (q.opts.some(o => typeof o !== 'string' || !o.trim())) errs.push(where + ': bad opt');
    if (new Set(q.opts.map(o => String(o).trim())).size !== 3) errs.push(where + ': duplicate opts');
  }
}
for (let g = 1; g <= 6; g++) for (const L of ['ar', 'en']) {
  let list = [];
  for (const p of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
    const tk = path.join(__dirname, 'data-tk', `stories-g${g}-${L}-${p}.json`);
    if (L === 'ar' && p <= 2 && !fs.existsSync(tk)) warn.push('no tashkeel yet ' + tk);
    const f = L === 'ar' && fs.existsSync(tk) ? tk : path.join(dir, `stories-g${g}-${L}-${p}.json`);
    if (!fs.existsSync(f)) { if (p <= 2) errs.push('missing ' + f); continue; }
    try { list = list.concat(JSON.parse(fs.readFileSync(f, 'utf8'))); } catch (e) { errs.push('parse ' + f + ' ' + e.message); }
  }
  list = list.filter(s => { const k = L + '|' + normTitle(s.t); if (seenNorm.has(k)) { dropped.push(s.id + ' ' + s.t); return false; } seenNorm.add(k); return true; });
  list.forEach((s, i) => {
    const w = `g${g}-${L}#${i} ${s.t}`;
    if (XQ[s.id]) s.q = (Array.isArray(s.q) ? s.q : [s.q]).concat(XQ[s.id]);
    if ((Array.isArray(s.q) ? s.q : [s.q]).length !== QN[L]) warn.push(w + ': questions ' + (Array.isArray(s.q) ? s.q.length : 1));
    if (!s.id || seenIds.has(s.id)) errs.push(w + ': id missing/dup ' + s.id); seenIds.add(s.id);
    const tk = L + '|' + String(s.t).trim(); if (seenTitles.has(tk)) warn.push('dup title ' + tk); seenTitles.add(tk);
    if (!s.c || !s.t) errs.push(w + ': no cover/title');
    if (!Array.isArray(s.pages) || s.pages.length < 4) errs.push(w + ': pages<4');
    else s.pages.forEach((pg, k) => {
      if (!Array.isArray(pg) || pg.length !== 2 || !pg[1]) errs.push(w + ' p' + k + ': bad page');
      else if (pg[1].includes('"')) errs.push(w + ' p' + k + ': ascii quote');
    });
    const qs = Array.isArray(s.q) ? s.q : [s.q];
    if (!qs.length) errs.push(w + ': no q');
    qs.forEach((q, k) => checkQ(q, w + ' q' + k));
    if (BAN.test(JSON.stringify(s))) errs.push(w + ': banned word');
    if (L === 'ar' && /[a-z]{4,}/i.test(s.pages.map(p => p[1]).join(' '))) warn.push(w + ': latin text in arabic story');
  });
  stories += list.length;
  counts[`g${g}-${L}`] = list.length;
  fs.writeFileSync(path.join(out, `stories-g${g}-${L}.json`), JSON.stringify(list));
}
const LD = path.join(__dirname, 'data-lessons'); const lessonCounts = {};
for (const subj of ['math', 'science', 'social', 'english', 'arabic', 'islamic']) for (let g = 1; g <= 6; g++) {
  const whole = ['english', 'arabic', 'islamic'].includes(subj);
  const f = whole ? path.join(LD, `curr-${subj}-g${g}.json`) : path.join(dir, `curr-${subj}-g${g}.json`);
  if (!fs.existsSync(f)) { (whole ? warn : errs).push('missing ' + f); continue; }
  let a; try { a = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { errs.push('parse ' + f + ' ' + e.message); continue; }
  const xf = path.join(LD, `curr-${subj}-g${g}-b.json`); let extraT = [];
  if (!whole && fs.existsSync(xf)) { try { extraT = JSON.parse(fs.readFileSync(xf, 'utf8')); } catch (e) { errs.push('parse ' + xf + ' ' + e.message); } }
  a.forEach((tp, i) => {
    const w = `${subj}-g${g}#${i} ${tp.t}`;
    if (!tp.t || !tp.i) errs.push(w + ': no title/icon');
    if (whole) { if (!Array.isArray(tp.steps) || tp.steps.length < 5) errs.push(w + ': steps'); else tp.steps.forEach((st, k) => st.try && checkQ(st.try, w + ' step' + k)); }
    else if (!Array.isArray(tp.lesson) || tp.lesson.length < 3) errs.push(w + ': lesson');
    else tp.lesson.forEach((l, k) => { if (!Array.isArray(l) || l.length !== 2) errs.push(w + ' lesson' + k); });
    if (!Array.isArray(tp.qs) || tp.qs.length < 10) errs.push(w + ': qs<10');
    else tp.qs.forEach((q, k) => checkQ(q, w + ' q' + k));
    topicsN++; qsN += (tp.qs || []).length;
    if (BAN.test(JSON.stringify(tp))) errs.push(w + ': banned word');
  });
  const lf = path.join(__dirname, 'data-lessons', `curr-${subj}-g${g}.json`);
  if (whole) {} else if (fs.existsSync(lf)) { try { const ls = JSON.parse(fs.readFileSync(lf, 'utf8')); a.forEach((tp, i) => { const m = ls.find(x => x.t === tp.t) || ls[i]; if (!m || !Array.isArray(m.steps) || m.steps.length < 3) { warn.push('no steps ' + subj + g + ' ' + tp.t); return; }
    m.steps.forEach((st, k) => { if (!st.e || !st.say) errs.push(`steps ${subj}-g${g} ${tp.t} #${k} missing e/say`); if (st.try) checkQ(st.try, `steps ${subj}-g${g} ${tp.t} #${k}`); });
    if (BAN.test(JSON.stringify(m))) errs.push('banned word in steps ' + tp.t); tp.steps = m.steps; }); } catch (e) { errs.push('parse ' + lf + ' ' + e.message); } } else warn.push('no lesson file ' + lf);
  extraT.forEach((tp, i) => { const w = `${subj}-g${g}-b#${i} ${tp.t}`; if (!Array.isArray(tp.qs) || tp.qs.length < 10) errs.push(w + ': qs'); else tp.qs.forEach((q, k) => checkQ(q, w + ' q' + k)); (tp.steps || []).forEach((st, k) => st.try && checkQ(st.try, w + ' step' + k)); if (BAN.test(JSON.stringify(tp))) errs.push(w + ': banned'); topicsN++; qsN += tp.qs.length; });
  a = a.concat(extraT); lessonCounts[`${subj}-g${g}`] = a.length;
  fs.writeFileSync(path.join(out, `curr-${subj}-g${g}.json`), JSON.stringify(a));
}
{ const st = JSON.parse(fs.readFileSync(path.join(__dirname, 'starter-stories.json'), 'utf8')); const xo = {};
  for (const L of ['ar', 'en']) st[L].forEach(s => { if (XQ[s.id]) xo[s.id] = XQ[s.id]; if ((Array.isArray(s.q) ? s.q.length : 1) + (XQ[s.id] || []).length !== QN[L]) warn.push('starter questions ' + s.id); });
  fs.writeFileSync(path.join(out, 'extra-q.json'), JSON.stringify(xo)); }
console.log(JSON.stringify(lessonCounts));
console.log({ stories, topicsN, qsN, errors: errs.length, warnings: warn.length, dropped: dropped.length }); console.log(JSON.stringify(counts)); fs.writeFileSync(path.join(__dirname, 'dropped.txt'), dropped.join('\n'));
errs.slice(0, 60).forEach(e => console.log('ERR', e));
warn.slice(0, 40).forEach(e => console.log('WARN', e));
