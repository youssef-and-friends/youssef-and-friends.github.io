// Records natural-voice audio for the app. Usage: node record.js <grades e.g. 1,2> [--dry]
// Output: ../yousef/pwa/audio/<k2>/<key>.mp3 and ../yousef/pwa/audio/index.json
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const fs = require('fs'), path = require('path');
const Y = path.join(__dirname, '..', 'yousef');
const outArg = (process.argv.find(a => a.startsWith('--out=')) || '').slice(6);
const OUT = outArg ? path.join(Y, outArg) : path.join(Y, 'pwa', 'audio');
const MAIN = path.join(Y, 'pwa', 'audio');
const grades = (process.argv[2] || '1,2').split(',').map(Number);
const dry = process.argv.includes('--dry');
const storiesOnly = process.argv.includes('--stories-only');
const WORKERS = storiesOnly ? 2 : 3;
const VOICE = { ar: ['ar-EG-SalmaNeural', '-8%'], en: ['en-US-AnaNeural', '-5%'] };

function audioKey(lang, text) { // must match the app's audioKey()
  const s = lang + '|' + String(text).trim();
  let h1 = 0x811c9dc5, h2 = 0x5bd1e995;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 ^= c; h1 = Math.imul(h1, 0x01000193);
    h2 ^= c; h2 = Math.imul(h2, 0x5bd1e995); h2 ^= h2 >>> 15;
  }
  return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
}

// ---- collect phrases exactly as the app speaks them ----
const items = new Map();
const add = (lang, t) => { t = String(t || '').trim(); if (t) items.set(audioKey(lang, t), [lang, t]); };
if (!storiesOnly) JSON.parse(fs.readFileSync(path.join(Y, 'app-phrases.json'), 'utf8')).forEach(([l, t]) => add(l, t));
const D = path.join(Y, 'out', 'data');
for (const subj of storiesOnly ? [] : ['math', 'science', 'social', 'english', 'arabic', 'islamic']) for (let g = 1; g <= 6; g++) {
  const cf = path.join(D, `curr-${subj}-g${g}.json`); if (!fs.existsSync(cf)) continue;
  const LG = ['arabic', 'islamic'].includes(subj) ? 'ar' : 'en';
  JSON.parse(fs.readFileSync(cf, 'utf8')).forEach(tp => {
    add(LG, tp.t);
    (tp.lesson || []).forEach(([, txt]) => (txt.match(/[^.!?]+[.!?]*/g) || [txt]).map(x => x.trim()).filter(Boolean).forEach(x => add('en', x)));
    tp.qs.forEach(q => add(LG, q.p.replace(/[«»"…]/g, '')));
    (tp.steps || []).forEach(st => { (st.say.match(/[^.!?؟]+[.!?؟]*/g) || [st.say]).map(x => x.trim()).filter(Boolean).forEach(x => add(LG, x)); if (st.try) add(LG, st.try.p); });
  });
}
const storyFiles = grades.flatMap(g => ['ar', 'en'].map(L => [L, path.join(D, `stories-g${g}-${L}.json`)]));
const extra = path.join(Y, 'starter-stories.json');
const storyLists = storyFiles.map(([L, f]) => [L, JSON.parse(fs.readFileSync(f, 'utf8'))]);
if (grades.includes(1) && fs.existsSync(extra)) { const s = JSON.parse(fs.readFileSync(extra, 'utf8')); const xq = JSON.parse(fs.readFileSync(path.join(D, 'extra-q.json'), 'utf8')); for (const L of ['ar', 'en']) s[L].forEach(st => { st.q = (Array.isArray(st.q) ? st.q : [st.q]).concat(xq[st.id] || []); }); storyLists.push(['ar', s.ar], ['en', s.en]); }
for (const [L, list] of storyLists) for (const st of list) {
  st.pages.forEach(([, text]) => (text.match(/[^.!?؟]+[.!?؟]*[”"]?/g) || [text]).map(x => x.trim()).filter(Boolean).forEach(x => add(L, x.replace(/[“”"]/g, ''))));
  (Array.isArray(st.q) ? st.q : [st.q]).forEach(q => add(L, q.p));
}

if (process.argv.includes('--prune')) { let n = 0; for (const d of fs.readdirSync(OUT)) { const p = path.join(OUT, d); if (!fs.statSync(p).isDirectory()) continue; for (const f of fs.readdirSync(p)) if (f.endsWith('.mp3') && !items.has(f.slice(0, -4))) { fs.unlinkSync(path.join(p, f)); n++; } } console.log('pruned', n); }
const todo = [...items].filter(([k]) => !fs.existsSync(path.join(OUT, k.slice(0, 2), k + '.mp3')) && !fs.existsSync(path.join(MAIN, k.slice(0, 2), k + '.mp3')));
console.log(`phrases: ${items.size}, to record: ${todo.length}`);
if (dry) process.exit(0);

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
async function synth(lang, text, file) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(VOICE[lang][0], OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(esc(text), { rate: VOICE[lang][1] });
  const chunks = [];
  await new Promise((res, rej) => { audioStream.on('data', d => chunks.push(d)); audioStream.on('end', res); audioStream.on('error', rej); setTimeout(() => rej(new Error('timeout')), 30000); });
  try { tts.close(); } catch (e) {}
  const buf = Buffer.concat(chunks);
  if (buf.length < 1500) throw new Error('empty audio');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
}
function writeIndex() {
  const keys = [];
  if (fs.existsSync(OUT)) for (const d of fs.readdirSync(OUT)) { const p = path.join(OUT, d); if (fs.statSync(p).isDirectory()) fs.readdirSync(p).forEach(f => f.endsWith('.mp3') && keys.push(f.slice(0, -4))); }
  fs.writeFileSync(path.join(OUT, 'index.json.tmp' + process.pid), JSON.stringify(keys)); fs.renameSync(path.join(OUT, 'index.json.tmp' + process.pid), path.join(OUT, 'index.json'));
  return keys.length;
}
(async () => {
  let i = 0, done = 0, failed = 0;
  const worker = async () => {
    while (i < todo.length) {
      const [k, [lang, text]] = todo[i++];
      const file = path.join(OUT, k.slice(0, 2), k + '.mp3');
      for (let a = 0; a < 3; a++) {
        try { await synth(lang, text, file); done++; break; }
        catch (e) { if (a === 2) { failed++; fs.appendFileSync(path.join(__dirname, 'failed.log'), `${lang}\t${text}\t${e.message}\n`); } else await new Promise(r => setTimeout(r, 2000 * (a + 1))); }
      }
      if ((done + failed) % 200 === 0) { console.log(`${done + failed}/${todo.length} (failed ${failed})`); writeIndex(); }
    }
  };
  await Promise.all(Array.from({ length: WORKERS }, worker));
  console.log(`finished: recorded ${done}, failed ${failed}, index ${writeIndex()}`);
})();
