/* Youssef Rush — a 3D endless runner in our own world (three.js). window.RUSH = { menu, start } */
(function () {
  'use strict';
  const T = window.THREE, R = Math.random, PI = Math.PI, LANE = 2.7;
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const store = { get: k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const CSS = `
#rush{position:fixed;inset:0;z-index:9999;background:#000;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;font-family:inherit;direction:ltr}
#rush canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block}
#rush .hud{position:absolute;left:max(10px,env(safe-area-inset-left));top:max(8px,env(safe-area-inset-top));display:flex;gap:10px;align-items:flex-start;pointer-events:none}
#rush .pip{width:104px;height:104px;border:4px solid #fff;border-radius:10px;box-shadow:0 4px 14px rgba(0,0,0,.45);box-sizing:border-box}
#rush .stat{display:flex;flex-direction:column;gap:6px}
#rush .pill{background:rgba(10,20,50,.55);color:#fff;font-weight:900;font-size:20px;padding:5px 14px;border-radius:999px;backdrop-filter:blur(4px);text-shadow:0 2px 0 rgba(0,0,0,.35);white-space:nowrap}
#rush .pill b{color:#ffd84a}
#rush .pw{display:flex;gap:6px}#rush .pw span{background:rgba(10,20,50,.55);border-radius:12px;padding:3px 8px;font-size:18px;color:#fff;font-weight:800}
#rush .top{position:absolute;right:max(10px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));display:flex;gap:8px}
#rush .tb{border:0;border-radius:999px;width:46px;height:46px;font-size:20px;background:rgba(10,20,50,.55);color:#fff;font-weight:900}
#rush .ban{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:min(9vw,54px);font-weight:900;color:#fff;-webkit-text-stroke:2px #3a1a8a;text-shadow:0 5px 0 #3a1a8a,0 0 26px rgba(255,220,90,.9);pointer-events:none;opacity:0;transform:scale(.6);transition:opacity .25s,transform .25s;direction:rtl}
#rush .ban.on{opacity:1;transform:scale(1)}
#rush .fx{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(ellipse at center,rgba(255,255,255,0) 45%,rgba(120,220,255,.55) 100%)}
#rush .fl{position:absolute;inset:0;pointer-events:none;opacity:0;background:#fff}#rush .prog{position:absolute;top:12px;left:50%;transform:translateX(-50%);width:30%;height:12px;border-radius:9px;background:rgba(0,0,0,.35);overflow:hidden;border:2px solid #fff;direction:ltr}#rush .prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd84a,#7dff6a)}#rush .hit{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(255,0,0,0) 40%,rgba(255,30,30,.6) 100%)}
#rush .cb{position:absolute;border:0;border-radius:50%;color:#fff;font-weight:900;background:rgba(40,100,255,.5);box-shadow:0 5px 0 rgba(10,40,130,.6);touch-action:none;-webkit-tap-highlight-color:transparent;width:min(21vmin,92px);height:min(21vmin,92px);font-size:32px;bottom:max(14px,env(safe-area-inset-bottom))}
#rush .cb:active{transform:translateY(4px)}
#rush .cb.l{left:max(14px,env(safe-area-inset-left))}#rush .cb.r{left:calc(max(14px,env(safe-area-inset-left)) + min(21vmin,92px) + 12px)}
#rush .cb.u{right:max(14px,env(safe-area-inset-right));bottom:calc(max(14px,env(safe-area-inset-bottom)) + min(21vmin,92px) + 10px);background:rgba(255,138,31,.6);box-shadow:0 5px 0 rgba(130,60,0,.6)}
#rush .cb.d{right:max(14px,env(safe-area-inset-right));background:rgba(24,160,88,.6);box-shadow:0 5px 0 rgba(8,80,40,.6)}
#rush .panel{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(5,8,30,.72);backdrop-filter:blur(6px);direction:rtl}
#rush .panel.on{display:flex}
#rush .card{background:linear-gradient(160deg,#2b3fd0,#7a35d8);border-radius:28px;padding:18px 22px;color:#fff;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.5);max-width:92vw;max-height:94vh;overflow:auto}
#rush .card h2{margin:0 0 6px;font-size:28px}#rush .card .big{font-size:40px;font-weight:900;color:#ffd84a;margin:4px 0}
#rush .card .row{display:flex;gap:14px;justify-content:center;font-size:19px;font-weight:800;margin:6px 0;flex-wrap:wrap}
#rush .btn{border:0;border-radius:999px;padding:13px 24px;margin:6px 4px;font-size:19px;font-weight:900;color:#fff;background:#ff8a1f;box-shadow:0 5px 0 #b85a00;font-family:inherit}
#rush .btn.g{background:#18a058;box-shadow:0 5px 0 #0c6b3a}#rush .btn.x{background:#556;box-shadow:0 5px 0 #223}
#rush .cnt{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4vh;font-size:min(22vw,130px);font-weight:900;color:#fff;-webkit-text-stroke:4px #3a1a8a;text-shadow:0 8px 0 #3a1a8a;pointer-events:none}
.rush-menu{max-width:620px;margin:0 auto;text-align:center}
.rush-menu .face{width:150px;height:150px;border-radius:50%;border:6px solid #fff;box-shadow:0 8px 0 rgba(0,0,0,.25);margin:8px auto;display:block;background:#e9b08a}
.rush-menu .mb{display:inline-block;border:0;border-radius:999px;padding:13px 22px;margin:6px;font-size:18px;font-weight:900;color:#fff;background:#2f7bff;box-shadow:0 5px 0 #1b4fb5;font-family:inherit}
.rush-menu .mb.go{background:#ff8a1f;box-shadow:0 6px 0 #b85a00;font-size:24px;padding:16px 40px}
.rush-menu .mb.sel{outline:4px solid #ffd84a}.rush-menu .mb.gh{background:#667;box-shadow:0 5px 0 #334}
.rush-menu p{color:#bcd;font-weight:700;margin:8px 0}
.rush-crop{position:fixed;inset:0;z-index:10000;background:rgba(5,8,30,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;direction:rtl;color:#fff;font-weight:800}
.rush-crop canvas{border-radius:50%;border:6px solid #fff;touch-action:none;max-width:80vw}
.rush-crop input[type=range]{width:min(300px,80vw)}`;
  function css() { if (!document.getElementById('rushcss')) { const s = document.createElement('style'); s.id = 'rushcss'; s.textContent = CSS; document.head.appendChild(s); } }

  /* ---------- face: photo kept on this device only, or a drawn cartoon ---------- */
  function cartoonFace(g, S) {
    g.fillStyle = '#e9b08a'; g.fillRect(0, 0, S, S);
    const e = (x) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, S * .47, S * .085, S * .095, 0, 0, 7); g.fill(); g.fillStyle = '#3a2010'; g.beginPath(); g.arc(x, S * .48, S * .05, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + S * .015, S * .465, S * .016, 0, 7); g.fill(); };
    e(S * .34); e(S * .66);
    g.strokeStyle = '#3a2418'; g.lineWidth = S * .025; g.lineCap = 'round'; g.beginPath(); g.moveTo(S * .25, S * .33); g.quadraticCurveTo(S * .34, S * .29, S * .43, S * .33); g.moveTo(S * .57, S * .33); g.quadraticCurveTo(S * .66, S * .29, S * .75, S * .33); g.stroke();
    g.fillStyle = 'rgba(255,120,120,.35)'; g.beginPath(); g.arc(S * .22, S * .64, S * .07, 0, 7); g.arc(S * .78, S * .64, S * .07, 0, 7); g.fill();
    g.fillStyle = '#c98a62'; g.beginPath(); g.arc(S * .5, S * .6, S * .022, 0, 7); g.fill();
    g.fillStyle = '#7a2a1a'; g.beginPath(); g.moveTo(S * .33, S * .68); g.quadraticCurveTo(S * .5, S * .88, S * .67, S * .68); g.closePath(); g.fill();
    g.fillStyle = '#fff'; g.fillRect(S * .4, S * .685, S * .085, S * .05); g.fillRect(S * .515, S * .685, S * .085, S * .05);
  }
  function faceCanvas(photo) {
    return new Promise(res => {
      const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
      if (!photo) photo = 'game/youssef-face.jpg';
      const im = new Image();
      im.onload = () => {
        const t = document.createElement('canvas'); t.width = t.height = 16; const tg = t.getContext('2d'); tg.drawImage(im, 0, 0, 16, 16);
        let r = 0, gg = 0, b = 0, n = 0; [[3, 9], [12, 9], [3, 10], [12, 10], [7, 8], [8, 8]].forEach(q => { const d = tg.getImageData(q[0], q[1], 1, 1).data; r += d[0]; gg += d[1]; b += d[2]; n++; }); r *= 1.06; gg *= 1.06; b *= 1.06;
        const skin = 'rgb(' + Math.min(255, Math.round(r / n)) + ',' + Math.min(255, Math.round(gg / n)) + ',' + Math.min(255, Math.round(b / n)) + ')';
        const hp = tg.getImageData(6, 0, 4, 1).data, hair = 'rgb(' + [0, 1, 2].map(i => Math.round((hp[i] + hp[i + 4] + hp[i + 8] + hp[i + 12]) / 4 * .8)).join(',') + ')'; const m = document.createElement('canvas'); m.width = m.height = S; const mg = m.getContext('2d'); mg.drawImage(im, 0, 0, S, S);
        const gr = mg.createRadialGradient(S / 2, S / 2, S * .4, S / 2, S / 2, S * .5); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); mg.globalCompositeOperation = 'destination-in'; mg.fillStyle = gr; mg.fillRect(0, 0, S, S);
        g.fillStyle = skin; g.fillRect(0, 0, S, S); g.drawImage(m, 0, 0); res({ cv, skin, hair, photo: true });
      };
      im.onerror = () => { cartoonFace(g, S); res({ cv, skin: '#e9b08a', photo: false }); };
      im.src = photo;
    });
  }
  function pickFace(done) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = () => {
      const f = inp.files && inp.files[0]; if (!f) return; const url = URL.createObjectURL(f), im = new Image();
      im.onload = () => {
        const S = 300, w = document.createElement('div'); w.className = 'rush-crop';
        w.innerHTML = '<div>حَرِّكِ الصُّورَةَ وَكَبِّرِيهَا لِحَدِّ مَا وَشّ يُوسُف يِمْلَا الدَّايْرَة</div><canvas width="' + S + '" height="' + S + '"></canvas><input type="range" min="1" max="6" step="0.01" value="1.6"><div><button class="mb go" id="ok" style="border:0;border-radius:999px;padding:12px 30px;font-size:20px;font-weight:900;color:#fff;background:#ff8a1f">تَمَام ✔</button> <button id="no" style="border:0;border-radius:999px;padding:12px 24px;font-size:18px;font-weight:900;color:#fff;background:#556">إِلْغَاء</button></div>';
        document.body.appendChild(w);
        const cv = w.querySelector('canvas'), g = cv.getContext('2d'), rg = w.querySelector('input'); const base = S / Math.min(im.width, im.height); let z = 1.6, ox = 0, oy = -im.height * base * .12;
        const paint = () => { g.fillStyle = '#222'; g.fillRect(0, 0, S, S); const sw = im.width * base * z, sh = im.height * base * z; g.drawImage(im, S / 2 - sw / 2 + ox, S / 2 - sh / 2 + oy, sw, sh); };
        paint(); rg.oninput = () => { z = +rg.value; paint(); };
        let dn = 0, lx = 0, ly = 0; cv.addEventListener('pointerdown', e => { dn = 1; lx = e.clientX; ly = e.clientY; cv.setPointerCapture(e.pointerId); });
        cv.addEventListener('pointermove', e => { if (!dn) return; const k = S / cv.getBoundingClientRect().width; ox += (e.clientX - lx) * k; oy += (e.clientY - ly) * k; lx = e.clientX; ly = e.clientY; paint(); });
        cv.addEventListener('pointerup', () => dn = 0);
        w.querySelector('#no').onclick = () => { w.remove(); URL.revokeObjectURL(url); };
        w.querySelector('#ok').onclick = () => { const o = document.createElement('canvas'); o.width = o.height = 256; o.getContext('2d').drawImage(cv, 0, 0, 256, 256); const data = o.toDataURL('image/jpeg', .85); store.set('yf_face', data); w.remove(); URL.revokeObjectURL(url); done(data); };
      };
      im.src = url;
    };
    inp.click();
  }

  /* ---------- menu (drawn inside the app page) ---------- */
  const dayKey = () => { const d = new Date(); return d.getFullYear() * 1000 + Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); };
  const missions = S => { const k = dayKey(); if (!S.ms || S.ms.day !== k) { const d = k % 1000; S.ms = { day: k, m: [{ t: 'coins', n: 100 + (d % 3) * 50, p: 0 }, { t: 'fruit', n: 5 + d % 4, p: 0 }, { t: 'stage', n: 2 + d % 3, p: 0 }] }; } return S.ms.m; };
  const MS_TXT = { coins: ['⭐ اجْمَعْ ', ' نَجْمَة'], fruit: ['🍎 كُلْ ', ' فَاكْهَة'], stage: ['🚩 اِنْجَحْ فِي ', ' مَرَاحِل'] };
  const SKINS = [['rogue', '🟢 الْمُغَامِر', 1], ['knight', '🛡️ الْفَارِس', 2], ['mage', '🧙 السَّاحِر', 3], ['barb', '🪓 الْمُحَارِب', 4]];
  function menu(api) {
    css(); const S = store.get('yf_rush') || {}; let who = S.who || 'kid', face = store.get('yf_face');
    const draw = () => {
      api.root.innerHTML = `<section class="room" dir="rtl" style="--c:var(--math)"><div class="bar"><button class="back" id="rb">→ رجوع</button><h2>🏝️ جَزِيرَةُ يُوسُف — Youssef Rush</h2></div>
        <div class="rush-menu"><canvas class="face" id="rf" width="256" height="256"></canvas>
        <button class="mb" id="rp">📷 ${face ? 'غَيِّرِي صُورَةَ يُوسُف' : 'حُطِّي صُورَةَ يُوسُف'}</button>${face ? '<button class="mb gh" id="rx">امْسَحِي الصُّورَة</button>' : ''}
        <p>الصُّورَةُ بِتِتْحِفِظ عَلَى الْجِهَازِ دَه بَسّ، وَمَبْتِتْرِفِعْش عَلَى الْإِنْتَرْنِت 🔒</p>
        
        <div style="background:rgba(255,255,255,.08);border-radius:18px;padding:10px 14px;margin:8px auto;max-width:420px"><b>🎯 مَهَامُّ الْيَوْم · كُلُّ مُهِمَّة +٥ ⭐</b>${missions(S).map(m => `<div style="display:flex;justify-content:space-between;gap:10px;margin-top:6px;font-weight:800"><span>${m.p >= m.n ? '✅' : '⬜'} ${MS_TXT[m.t][0]}${m.n}${MS_TXT[m.t][1]}</span><span dir="ltr">${Math.min(m.p, m.n)}/${m.n}</span></div>`).join('')}</div>
        <div>${SKINS.map(k => { const ok = (S.stage || 1) >= k[2]; return `<button class="mb ${(S.skin || 'rogue') === k[0] ? 'sel' : ''}" data-sk="${k[0]}" ${ok ? '' : 'disabled style="opacity:.55"'}>${ok ? k[1] : '🔒 ' + k[1] + ' · مَرْحَلَة ' + k[2]}</button>`; }).join('')}</div>
        <p>🚩 أَعْلَى مَرْحَلَة: ${S.stage || 1} · 🏆 ${S.best || 0} م</p>
        <button class="mb go" id="rgo">▶ يَلَّا نِجْرِي!</button>
        <p>🏁 اوْصَلْ خَطَّ النِّهَايَة وَادْخُلْ مَرْحَلَة جَدِيدَة! · 🍎 كُلِ الْفَاكْهَة تِبْقَى أَسْرَع · 🧦 الْحَاجَة الْغَلَط تِبَطَّأَك · اِسْحَبْ يَمِين وَشِمَال · لِفُوق قَفْز · لِتَحْت انْزِلَاق</p></div></section>`;
      faceCanvas(face).then(f => { const c = api.root.querySelector('#rf'); if (c) c.getContext('2d').drawImage(f.cv, 0, 0); });
      api.root.querySelector('#rb').onclick = api.back;
      api.root.querySelector('#rp').onclick = () => pickFace(d => { face = d; draw(); });
      const rx = api.root.querySelector('#rx'); if (rx) rx.onclick = () => { try { localStorage.removeItem('yf_face'); } catch (e) {} face = null; draw(); };
      api.root.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { who = b.dataset.w; S.who = who; store.set('yf_rush', S); draw(); });
      api.root.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => { S.skin = b.dataset.sk; store.set('yf_rush', S); draw(); });
      api.root.querySelector('#rgo').onclick = () => start({ who, face, skin: S.skin || 'rogue', addStar: api.addStar, exit: () => menu(api) });
    };
    draw();
  }

  /* ---------- the game ---------- */
  const BIOMES = [
    { n: '🏙️ مَدِينَةُ يُوسُف', top: '#2f8fff', bot: '#cfeaff', ground: '#c3ccd4', road: '#6a7280', curb: '#ffffff', sun: '#fff6d0', light: 2.6, amb: 1.7, set: 'city', night: 0 },
    { n: '🎃 غَابَةُ الْقَرْع', top: '#ff8a3c', bot: '#ffe2b0', ground: '#b98a4a', road: '#8a6a4c', curb: '#ffd24a', sun: '#ffe0a0', light: 2.4, amb: 1.6, set: 'hw', night: 0 },
    { n: '🚀 مَحَطَّةُ الْفَضَاء', top: '#05021a', bot: '#3a1466', ground: '#6a5a8a', road: '#4a4470', curb: '#28e0ff', sun: '#d0b8ff', light: 2.0, amb: 1.6, set: 'sp', night: 1 },
    { n: '🏰 قَلْعَةُ الْكَنْز', top: '#4f9ae8', bot: '#e8f4d8', ground: '#7fae5a', road: '#a89a88', curb: '#e8d8b0', sun: '#fff6d0', light: 2.6, amb: 1.7, set: 'dg', night: 0 },
    { n: '🌃 الْمَدِينَةُ بِاللَّيْل', top: '#0a0c2c', bot: '#5a2a9a', ground: '#3a3a66', road: '#3b3970', curb: '#28e0ff', sun: '#b9c8ff', light: 1.9, amb: 1.6, set: 'city', night: 1 },
    { n: '🌙 غَابَةُ اللَّيْل', top: '#140c34', bot: '#7a3a8a', ground: '#5a4a6a', road: '#4a3a5c', curb: '#ff9a2a', sun: '#ffd0a0', light: 1.9, amb: 1.6, set: 'hw', night: 1 },
    { n: '🪐 الْكَوْكَبُ الْأَحْمَر', top: '#e8603a', bot: '#ffd0a0', ground: '#c8683f', road: '#8a4a3a', curb: '#ffe14a', sun: '#fff0c0', light: 2.5, amb: 1.6, set: 'sp', night: 0 },
    { n: '🌅 قَلْعَةُ الْغُرُوب', top: '#ff6a5a', bot: '#ffd8a0', ground: '#9a8a4a', road: '#9a8474', curb: '#ffd24a', sun: '#ffd0a0', light: 2.3, amb: 1.6, set: 'dg', night: 0 }
  ];
  function start(opt) {
    css();
    const old = document.getElementById('rush'); if (old) old.remove();
    const root = document.createElement('div'); root.id = 'rush';
    root.innerHTML = `<canvas class="gl"></canvas><div class="fx"></div><div class="hit"></div><div class="fl"></div><div class="prog"><i id="hg"></i></div>
      <div class="hud"><div class="pip"></div><div class="stat"><div class="pill">⭐ <b id="hc">0</b></div><div class="pill"><span id="hd">0</span> م <span id="hm"></span></div><div class="pill">🏁 <b id="hr">4</b>/4</div><div class="pill">🚩 <b id="hs">1</b></div><div class="pill">💨 <b id="hv">0</b></div><div class="pw" id="hp"></div></div></div>
      <div class="top"><button class="tb" id="tm">🔊</button><button class="tb" id="tp">⏸</button><button class="tb" id="tx">✖</button></div>
      <div class="ban" id="ban"></div><div class="cnt" id="cnt"></div>
      <button class="cb l" id="cl">◀</button><button class="cb r" id="cr">▶</button><button class="cb u" id="cu">▲</button><button class="cb d" id="cd">▼</button>
      <div class="panel" id="pn"><div class="card" id="card"></div></div>`;
    document.body.appendChild(root); const stg0 = opt.stage || 0, st0 = stg0 % BIOMES.length;
    try { (root.requestFullscreen || root.webkitRequestFullscreen || (() => {})).call(root); screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
    const $ = s => root.querySelector(s), canvas = $('canvas.gl');
    let renderer;
    try { renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { root.remove(); alert('الجهاز ده مش بيدعم الألعاب الـ3D'); opt.exit(); return; }
    renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(64, 1, .1, 700), cam2 = new T.PerspectiveCamera(42, 1, .1, 200);
    const fogC = new T.Color(BIOMES[st0].bot); scene.fog = new T.Fog(fogC, 70, 215);
    const bendU = { value: 0 }, dropU = { value: .0013 };
    const bend = m => { m.onBeforeCompile = sh => { sh.uniforms.uBend = bendU; sh.uniforms.uDrop = dropU; sh.vertexShader = 'uniform float uBend;uniform float uDrop;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n float bz = min(0.0, mvPosition.z + 8.0); mvPosition.y -= bz*bz*uDrop; mvPosition.x += bz*bz*uBend; gl_Position = projectionMatrix * mvPosition;'); if (m.isMeshLambertMaterial && !m.userData.noRim) sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight += pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.5) * 0.3 * (diffuseColor.rgb * 0.6 + 0.4);' + String.fromCharCode(10) + '#include <opaque_fragment>'); }; return m; };
    const mat = (color, o) => bend(new T.MeshLambertMaterial(Object.assign({ color }, o || {})));
    const tex = (w, h, fn, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; } t.anisotropy = 4; return t; };
    const mesh = (g, m, x, y, z, sh) => { const o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); if (sh) o.castShadow = true; return o; };
    const M = {}; const M_ = (k, c, o) => M[k] || (M[k] = mat(c, o));
    /* sky */
    const skyCv = document.createElement('canvas'); skyCv.width = 4; skyCv.height = 128; const skyG = skyCv.getContext('2d'), skyT = new T.CanvasTexture(skyCv); skyT.colorSpace = T.SRGBColorSpace; scene.background = skyT;
    const cur = { top: new T.Color(BIOMES[st0].top), bot: new T.Color(BIOMES[st0].bot), ground: new T.Color(BIOMES[st0].ground), road: new T.Color(BIOMES[st0].road), curb: new T.Color(BIOMES[st0].curb), sun: new T.Color(BIOMES[st0].sun), light: BIOMES[st0].light, amb: BIOMES[st0].amb, night: 0 };
    const paintSky = () => { const g = skyG.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#' + cur.top.getHexString()); g.addColorStop(.62, '#' + cur.bot.getHexString()); g.addColorStop(1, '#' + cur.bot.getHexString()); skyG.fillStyle = g; skyG.fillRect(0, 0, 4, 128); skyT.needsUpdate = true; };
    paintSky();
    const hemi = new T.HemisphereLight(0xffffff, 0x88aa66, cur.amb); scene.add(hemi);
    const sunL = new T.DirectionalLight(0xffffff, cur.light); sunL.position.set(14, 26, 10); sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024); const sc = sunL.shadow.camera; sc.left = -14; sc.right = 14; sc.top = 30; sc.bottom = -12; sc.near = 1; sc.far = 80; sunL.shadow.bias = -.0015; scene.add(sunL); sunL.target.position.set(0, 0, -8); scene.add(sunL.target);
    const glowT = tex(128, 128, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.75)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
    const sun = mesh(new T.PlaneGeometry(150, 150), new T.MeshBasicMaterial({ map: glowT, transparent: true, fog: false, depthWrite: false, blending: T.AdditiveBlending }), 90, 95, -420); scene.add(sun);
    const cloudT = tex(256, 128, (g) => { g.fillStyle = '#fff'; [[70, 80, 46], [120, 62, 56], [176, 80, 44], [128, 92, 60]].forEach(a => { g.beginPath(); g.arc(a[0], a[1], a[2] * .8, 0, 7); g.fill(); }); });
    const clouds = []; for (let i = 0; i < 9; i++) { const c = mesh(new T.PlaneGeometry(90, 45), new T.MeshBasicMaterial({ map: cloudT, transparent: true, fog: false, depthWrite: false, opacity: .9 }), (R() - .5) * 600, 60 + R() * 70, -300 - R() * 150); clouds.push(c); scene.add(c); }
    const starG = new T.BufferGeometry(); { const p = []; for (let i = 0; i < 500; i++) { const a = R() * PI * 2, e = R() * 1.2 + .05; p.push(Math.cos(a) * Math.cos(e) * 500, Math.sin(e) * 500, -Math.abs(Math.sin(a) * Math.cos(e)) * 500); } starG.setAttribute('position', new T.Float32BufferAttribute(p, 3)); }
    const stars = new T.Points(starG, new T.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0, depthWrite: false })); scene.add(stars);
    const hillM = new T.MeshLambertMaterial({ color: 0xffffff, fog: false }); for (let i = 0; i < 12; i++) { const hh = mesh(new T.SphereGeometry(40 + R() * 45, 14, 10), hillM, (i - 5.5) * 75 + R() * 30, -34, -330 - R() * 50); hh.scale.y = .55 + R() * .5; scene.add(hh); }
    /* ground + road */
    const groundT = tex(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, w / 2, w / 2); g.fillRect(w / 2, w / 2, w / 2, w / 2); for (let i = 0; i < 90; i++) { g.fillStyle = R() < .5 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(R() * w, R() * w, 2 + R() * 5, 0, 7); g.fill(); } }, true);
    groundT.repeat.set(40, 40);
    const groundM = mat(0xffffff, { map: groundT, userData: { noRim: true } }); const ground = mesh(new T.PlaneGeometry(420, 340, 30, 70), groundM, 0, -.06, -150); ground.rotation.x = -PI / 2; ground.receiveShadow = true; ground.frustumCulled = false; scene.add(ground);
    const roadT = tex(256, 256, (g, w) => { g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, w, w); g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(0, 0, w, w / 2); g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 3; g.strokeRect(0, 0, w, w / 2); g.fillStyle = '#ffffff'; [w / 3, 2 * w / 3].forEach(x => { g.fillRect(x - 5, 20, 10, w / 2 - 40); }); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, 8, w); g.fillRect(w - 8, 0, 8, w); }, true);
    roadT.repeat.set(1, 42);
    const roadM = mat(0xffffff, { map: roadT, userData: { noRim: true } }); const road = mesh(new T.PlaneGeometry(LANE * 3 + .6, 340, 6, 110), roadM, 0, 0, -150); road.rotation.x = -PI / 2; road.receiveShadow = true; road.frustumCulled = false; scene.add(road);
    const curbT = tex(32, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 32, 64); g.fillStyle = '#d02a3a'; g.fillRect(0, 0, 32, 32); }, true); curbT.repeat.set(1, 85);
    const curbM = mat(0xffffff, { map: curbT, userData: { noRim: true } }); [-1, 1].forEach(s => { const c = mesh(new T.BoxGeometry(.5, .3, 340, 1, 1, 110), curbM, s * (LANE * 1.5 + .55), .12, -150); c.frustumCulled = false; scene.add(c); });
    /* ---------- characters ---------- */
    const skinM = mat('#e9b08a');
    function makeKid(face) {
      const root = new T.Group(), inner = new T.Group(); root.add(inner); skinM.color.set(face.skin);
      const red = M_('red', '#e8212b'), yel = M_('yel', '#ffd84a'), wht = M_('wht', '#ffffff'), blu = M_('blu', '#2f6df6'), hair = mat(face.hair || '#3a2418'), blk = M_('blk', '#15151a');
      inner.add(mesh(new T.CapsuleGeometry(.4, .45, 6, 14), red, 0, 1.3, 0, 1));
      inner.add(mesh(new T.CylinderGeometry(.42, .4, .36, 14), yel, 0, .86, 0, 1));
      const limb = (x, y, m1, len, r, foot) => { const g = new T.Group(); g.position.set(x, y, 0); g.add(mesh(new T.CapsuleGeometry(r, len, 4, 8), m1, 0, -len / 2 - r * .3, 0, 1)); if (foot) { const s = mesh(new T.BoxGeometry(.24, .17, .42), wht, 0, -len - r - .05, .08, 1); g.add(s); g.add(mesh(new T.BoxGeometry(.25, .06, .43), blu, 0, -len - r - .1, .08)); } else g.add(mesh(new T.SphereGeometry(r * 1.25, 8, 8), skinM, 0, -len - r * 1.2, 0, 1)); inner.add(g); return g; };
      const legL = limb(-.2, .72, skinM, .34, .11, 1), legR = limb(.2, .72, skinM, .34, .11, 1), armL = limb(-.52, 1.6, skinM, .3, .1), armR = limb(.52, 1.6, skinM, .3, .1); [armL, armR].forEach(a => a.add(mesh(new T.SphereGeometry(.17, 10, 8), red, 0, -.07, 0)));
      const head = new T.Group(); head.position.set(0, 2.18, 0); inner.add(head);
      head.add(mesh(new T.SphereGeometry(.56, 28, 20), skinM, 0, 0, 0, 1));
      const ft = new T.CanvasTexture(face.cv); ft.colorSpace = T.SRGBColorSpace; ft.wrapS = T.RepeatWrapping; ft.repeat.x = -1; ft.offset.x = 1;
      head.add(mesh(new T.SphereGeometry(.566, 28, 20, PI / 2 - 1.08, 2.16, PI / 2 - .98, 1.96), bend(new T.MeshLambertMaterial({ map: ft }))));
      head.add(mesh(new T.SphereGeometry(.6, 24, 12, 0, PI * 2, 0, .98), hair, 0, .02, -.02, 1));
      head.add(mesh(new T.SphereGeometry(.6, 20, 12, PI + .25, PI - .5, .5, 1.5), hair, 0, 0, -.02));
      if (!face.photo) { [[-.26, .38, .4, .2], [0, .43, .43, .22], [.24, .39, .4, .2]].forEach(a => { const f = mesh(new T.SphereGeometry(a[3], 10, 8), hair, a[0], a[1], a[2]); f.scale.set(1.3, .6, .8); head.add(f); });
        [-.21, .21].forEach(x => { const t = mesh(new T.TorusGeometry(.185, .03, 8, 22), blk, x, .03, .53); head.add(t); }); head.add(mesh(new T.BoxGeometry(.1, .035, .03), blk, 0, .05, .56)); }
      [-1, 1].forEach(s => { head.add(mesh(new T.SphereGeometry(.11, 8, 8), skinM, s * .56, -.02, 0)); const a = mesh(new T.BoxGeometry(.035, .04, .5), yel, s * .5, .06, .28); a.rotation.y = s * -.18; head.add(a); });
      root.rotation.y = PI; return { root, inner, head, legL, legR, armL, armR, kind: 'kid' };
    }
    function makeHog(c1, c2) {
      const root = new T.Group(), inner = new T.Group(); root.add(inner);
      const b1 = M_('hb' + (c1 || ''), c1 || '#1e63ff'), b2 = M_('hb2' + (c2 || ''), c2 || '#0b3bb8'), sk = M_('hsk', '#ffe0b8'), wht = M_('wht', '#ffffff'), blk = M_('blk', '#15151a'), yel = M_('yel', '#ffd84a'), org = M_('org', '#ff7a1a');
      inner.add(mesh(new T.SphereGeometry(.5, 18, 14), b1, 0, .95, 0, 1)); const belly = mesh(new T.SphereGeometry(.36, 14, 10), sk, 0, .9, .2); inner.add(belly);
      const limb = (x, y, len, foot) => { const g = new T.Group(); g.position.set(x, y, 0); g.add(mesh(new T.CylinderGeometry(.07, .07, len, 8), foot ? b1 : sk, 0, -len / 2, 0, 1)); if (foot) { const s = mesh(new T.SphereGeometry(.2, 10, 8), yel, 0, -len - .08, .1, 1); s.scale.set(1, .7, 1.6); g.add(s); g.add(mesh(new T.BoxGeometry(.3, .07, .12), org, 0, -len - .02, .1)); } else g.add(mesh(new T.SphereGeometry(.15, 10, 8), wht, 0, -len - .08, 0, 1)); inner.add(g); return g; };
      const legL = limb(-.2, .58, .34, 1), legR = limb(.2, .58, .34, 1), armL = limb(-.52, 1.1, .36), armR = limb(.52, 1.1, .36);
      const head = new T.Group(); head.position.set(0, 1.72, 0); inner.add(head);
      head.add(mesh(new T.SphereGeometry(.5, 20, 16), b1, 0, 0, 0, 1)); const mz = mesh(new T.SphereGeometry(.3, 14, 10), sk, 0, -.14, .3); mz.scale.set(1.2, .8, 1); head.add(mz);
      [-.17, .17].forEach(x => { const e = mesh(new T.SphereGeometry(.17, 12, 10), wht, x, .1, .37); e.scale.set(.9, 1.25, .6); head.add(e); head.add(mesh(new T.SphereGeometry(.075, 8, 8), blk, x * .95, .1, .48)); });
      head.add(mesh(new T.SphereGeometry(.07, 8, 8), blk, 0, -.08, .6));
      [[0, .42, -.2, -.5], [0, .12, -.5, -1.2], [0, -.2, -.5, -1.6], [-.32, .2, -.36, -1.1], [.32, .2, -.36, -1.1]].forEach(q => { const c = mesh(new T.ConeGeometry(.2, .75, 8), b2, q[0], q[1], q[2], 1); c.rotation.x = q[3]; head.add(c); });
      [-1, 1].forEach(s => { const e = mesh(new T.ConeGeometry(.13, .28, 6), b1, s * .3, .44, .05); e.rotation.z = s * -.3; head.add(e); });
      [[0, 1.05, -.48, -1.5], [0, .7, -.42, -1.9]].forEach(q => { const c = mesh(new T.ConeGeometry(.2, .6, 8), b2, q[0], q[1], q[2], 1); c.rotation.x = q[3]; inner.add(c); });
      const scarf = mesh(new T.TorusGeometry(.36, .09, 8, 18), yel, 0, 1.38, 0); scarf.rotation.x = PI / 2; inner.add(scarf);
      root.rotation.y = PI; return { root, inner, head, legL, legR, armL, armR, kind: 'hog' };
    }
    function makeModel(key, o) {
      const g = A[key], sc = T.SkeletonUtils.clone(g.scene), root = new T.Group(), inner = new T.Group(); inner.add(sc); root.add(inner); sc.scale.setScalar(1.5); let head = null;
      sc.traverse(n => { n.frustumCulled = false; if (n.isBone && n.name === 'head') head = n; if (n.isMesh && !n.isSkinnedMesh) { const pn = (n.parent && n.parent.name) || ''; if (/handslot/.test(pn) || (o && o.noCape && /Cape|Helmet/.test(n.name))) n.visible = false; } });
      const mixer = new T.AnimationMixer(sc), acts = {}; ['Running_A', 'Running_B', 'Jump_Idle', 'Idle', 'Cheer', 'Death_A', 'Dodge_Forward', 'Hit_A'].forEach(n => { const c = T.AnimationClip.findByName(g.animations, n); if (c) acts[n] = mixer.clipAction(c); });
      ['Death_A', 'Dodge_Forward', 'Hit_A'].forEach(n => { if (acts[n]) { acts[n].setLoop(T.LoopOnce); acts[n].clampWhenFinished = true; } }); sc.position.y = -1; inner.position.y = 1;
      root.rotation.y = PI; return { root, inner, sc, head, mixer, acts, cur: null, kind: 'model' };
    }
    const setAct = (m, n, ts) => { const a = m.acts[n]; if (!a) return; if (m.cur !== a) { a.reset().fadeIn(.12).play(); if (m.cur) m.cur.fadeOut(.12); m.cur = a; } a.timeScale = ts || 1; };
    function addFace(m, f) { const ft = new T.CanvasTexture(f.cv); ft.colorSpace = T.SRGBColorSpace; ft.wrapS = T.RepeatWrapping; ft.repeat.x = -1; ft.offset.x = 1; const fm = mesh(new T.SphereGeometry(FACE.r, 28, 20, PI / 2 - 1.08, 2.16, PI / 2 - .98, 1.96), bend(new T.MeshLambertMaterial({ map: ft }))); fm.position.set(0, FACE.y, FACE.z); fm.frustumCulled = false; m.head.add(fm); m.face = fm; }
    const FACE = { r: .44, y: .3, z: .07 };
    function pose(m, t, st) { // st: {air, slide, spin, dx}
      if (m.kind === 'none') return;
      if (m.mixer) { let n = 'Running_A', ts = (st.speedK || 1) * 1.05;
        if (st.dead) { n = 'Death_A'; ts = 1; } else if (st.idle) { n = st.cheer ? 'Cheer' : 'Idle'; ts = 1; } else if (st.hit) { n = 'Hit_A'; ts = 1.3; } else if (st.slide) { n = 'Dodge_Forward'; ts = .75; } else if (st.air) { n = 'Jump_Idle'; ts = 1; } else if (st.cheer) { n = 'Cheer'; ts = 1.7; } else if (st.fast) { n = 'Running_B'; ts *= 1.15; }
        setAct(m, n, ts);
        if (st.air && st.flip) m.inner.rotation.x -= st.dt * 10; else m.inner.rotation.x = lerp(((m.inner.rotation.x + PI) % (PI * 2) + PI * 2) % (PI * 2) - PI, 0, .3);
        m.inner.scale.y = lerp(m.inner.scale.y, st.air ? clamp(1 + (st.vy || 0) * .012, .88, 1.16) : 1, .3);
        m.mixer.update(st.dt); return; }
      const k = st.speedK || 1, ph = t * 11 * k, s = Math.sin(ph), c = Math.cos(ph);
      if (st.spin) { m.inner.rotation.x -= st.dt * 16; m.inner.position.y = .9; m.inner.scale.setScalar(.82); m.legL.rotation.x = m.legR.rotation.x = 1.4; m.armL.rotation.x = m.armR.rotation.x = -1.3; m.inner.position.z = 0; return; }
      m.inner.scale.setScalar(1); m.inner.position.z = 0;
      if (st.slide) { m.inner.rotation.x = lerp(m.inner.rotation.x, -1.15, .35); m.inner.position.y = lerp(m.inner.position.y, -.38, .35); m.legL.rotation.x = -.5; m.legR.rotation.x = -.2; m.armL.rotation.x = m.armR.rotation.x = -2.2; return; }
      if (st.air) { m.inner.rotation.x = lerp(m.inner.rotation.x, st.flip ? m.inner.rotation.x - .4 : .05, st.flip ? 1 : .3); m.inner.position.y = lerp(m.inner.position.y, 0, .3); m.legL.rotation.x = -1.1; m.legR.rotation.x = .5; m.armL.rotation.x = -2.6; m.armR.rotation.x = -2.2; return; }
      m.inner.rotation.x = lerp(((m.inner.rotation.x + PI) % (PI * 2) + PI * 2) % (PI * 2) - PI, .2, .3); m.inner.position.y = lerp(m.inner.position.y, Math.abs(s) * .1, .5);
      m.legL.rotation.x = s * 1.05; m.legR.rotation.x = -s * 1.05; m.armL.rotation.x = -s * 1.2; m.armR.rotation.x = s * 1.2; m.head.rotation.x = -.12 + c * .03;
    }
    /* ---------- pools ---------- */
    const pools = {}, live = [];
    const take = (k, make) => { const p = pools[k] || (pools[k] = []); const o = p.pop() || make(); o.visible = true; scene.add(o); return o; };
    const give = (k, o) => { o.visible = false; scene.remove(o); (pools[k] || (pools[k] = [])).push(o); };
    const stripeT = tex(64, 64, (g) => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#222'; for (let i = -64; i < 64; i += 32) { g.beginPath(); g.moveTo(i, 64); g.lineTo(i + 16, 64); g.lineTo(i + 80, 0); g.lineTo(i + 64, 0); g.fill(); } }, true);
    const emoji = (ch, bg) => tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, '#fff'); r.addColorStop(.5, bg); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); g.font = '70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 64, 70); });
    const coinG = new T.CylinderGeometry(.42, .42, .1, 20), coinM = bend(new T.MeshLambertMaterial({ color: '#ffcf2a', emissive: '#a86a00', emissiveIntensity: .7 }));
    const starShape = (() => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 - PI / 2, r = i % 2 ? .13 : .3; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new T.ExtrudeGeometry(s, { depth: .14, bevelEnabled: false }); })();
    const starM = bend(new T.MeshLambertMaterial({ color: '#fff4b0', emissive: '#ffb000', emissiveIntensity: .9 }));
    const F = {
      coin: () => { const g = new T.Group(); const c = mesh(coinG, coinM); c.rotation.x = PI / 2; g.add(c); const s = mesh(starShape, starM, 0, 0, -.07); g.add(s); return g; },
      low: () => { const g = new T.Group(); const m = mat(0xffffff, { map: stripeT }); g.add(mesh(new T.BoxGeometry(2.3, .55, .35), m, 0, .8, 0, 1)); [-1, 1].forEach(s => g.add(mesh(new T.BoxGeometry(.22, 1.1, .3), M_('post', '#d8d8e0'), s * 1.05, .55, 0, 1))); const l = mesh(new T.SphereGeometry(.14, 8, 8), bend(new T.MeshBasicMaterial({ color: '#ff3030' })), -1.05, 1.2, 0); g.add(l); const l2 = l.clone(); l2.position.x = 1.05; g.add(l2); return g; },
      high: () => { const g = new T.Group(); const m = mat(0xffffff, { map: stripeT }); g.add(mesh(new T.BoxGeometry(2.5, .9, .4), m, 0, 2.25, 0, 1)); [-1, 1].forEach(s => g.add(mesh(new T.CylinderGeometry(.12, .12, 2.7, 8), M_('post', '#d8d8e0'), s * 1.2, 1.35, 0, 1))); const a = mesh(new T.PlaneGeometry(1.2, .6), new T.MeshBasicMaterial({ map: emoji('⬇️', 'rgba(255,255,255,.0)'), transparent: true, depthWrite: false }), 0, 2.25, .22); g.add(a); return g; },
      block: () => { const g = new T.Group(); const c = [0xff5a5a, 0x4d8cff, 0x7dd957, 0xffa02a][Math.floor(R() * 4)]; g.add(mesh(new T.BoxGeometry(2.3, 2.6, 5.4), mat(c), 0, 1.5, 0, 1)); g.add(mesh(new T.BoxGeometry(2.34, .5, 5.44), M_('wht', '#ffffff'), 0, 1.5, 0)); g.add(mesh(new T.BoxGeometry(2, .9, .1), M_('glass', '#bfe9ff', { emissive: '#3a6a9a', emissiveIntensity: .5 }), 0, 2.1, 2.72)); [-1, 1].forEach(s => [-1.7, 1.7].forEach(z => { const w = mesh(new T.CylinderGeometry(.42, .42, .3, 12), M_('blk', '#15151a'), s * 1.1, .42, z, 1); w.rotation.z = PI / 2; g.add(w); })); return g; },
      bug: () => { const g = new T.Group(); const body = mesh(new T.SphereGeometry(.75, 16, 12, 0, PI * 2, 0, PI / 2), mat('#8a3cf0', { emissive: '#2a0a66', emissiveIntensity: .4 }), 0, .35, 0, 1); g.add(body); g.add(mesh(new T.CylinderGeometry(.78, .78, .2, 16), M_('dk', '#2a2a3a'), 0, .3, 0)); [-.28, .28].forEach(x => { g.add(mesh(new T.SphereGeometry(.2, 10, 8), M_('wht', '#ffffff'), x, .75, .55)); g.add(mesh(new T.SphereGeometry(.09, 8, 8), bend(new T.MeshBasicMaterial({ color: '#ff2a2a' })), x, .75, .72)); }); [-1, 1].forEach(s => { const a = mesh(new T.CylinderGeometry(.03, .03, .6, 6), M_('dk', '#2a2a3a'), s * .3, 1.25, 0); a.rotation.z = s * -.4; g.add(a); g.add(mesh(new T.SphereGeometry(.09, 8, 8), bend(new T.MeshBasicMaterial({ color: '#ffe14a' })), s * .42, 1.52, 0)); }); return g; },
      ramp: () => { const g = new T.Group(); const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(3.2, 0); s.lineTo(3.2, 1.1); s.closePath(); const e = new T.ExtrudeGeometry(s, { depth: 2.4, bevelEnabled: false }); const r = mesh(e, mat('#ff8a1f', { emissive: '#7a2a00', emissiveIntensity: .5 }), -1.2, 0, 1.6, 1); r.rotation.y = PI / 2; g.add(r); const a = mesh(new T.PlaneGeometry(1.8, 1.8), new T.MeshBasicMaterial({ map: emoji('⏫', 'rgba(255,255,255,0)'), transparent: true, depthWrite: false }), 0, .75, 0); a.rotation.x = -1.22; g.add(a); return g; },
      bomb: () => { const g = new T.Group(); g.add(mesh(new T.SphereGeometry(.7, 16, 12), M_('bomb', '#1a1a22', { emissive: '#400', emissiveIntensity: .6 }), 0, .7, 0, 1)); g.add(mesh(new T.CylinderGeometry(.12, .12, .3, 8), M_('post', '#d8d8e0'), 0, 1.45, 0)); g.add(mesh(new T.SphereGeometry(.16, 8, 8), bend(new T.MeshBasicMaterial({ color: '#ffb020' })), 0, 1.7, 0)); const ring = mesh(new T.RingGeometry(1, 1.25, 24), bend(new T.MeshBasicMaterial({ color: '#ff2a2a', transparent: true, opacity: .8, side: T.DoubleSide })), 0, .04, 0); ring.rotation.x = -PI / 2; g.add(ring); return g; }
    };
    const PW = { magnet: ['🧲', '#ff5a7a'], shield: ['🛡️', '#4dc8ff'], boost: ['⚡', '#ffd84a'], x2: ['✖️2', '#a0ff6a'] };
    Object.keys(PW).forEach(k => { F['pw_' + k] = () => { const g = new T.Group(); const m = new T.MeshBasicMaterial({ map: emoji(PW[k][0], PW[k][1]), transparent: true, depthWrite: false }); const p = mesh(new T.PlaneGeometry(1.9, 1.9), m, 0, 1.3, 0); g.add(p); g.userData.face = p; return g; }; });
    [['fd_good', ['🍎', '🍌', '🍓', '🍊', '🍇'], '#7dff6a'], ['fd_bad', ['🧦', '🌶️', '🧅'], '#8a3cf0']].forEach(d => { F[d[0]] = () => { const g = new T.Group(); const m = new T.MeshBasicMaterial({ map: emoji(d[1][Math.floor(R() * d[1].length)], d[2]), transparent: true, depthWrite: false }); const p = mesh(new T.PlaneGeometry(2.1, 2.1), m, 0, 1.3, 0); g.add(p); g.userData.face = p; return g; }; });
    /* scenery */
    const winT = tex(64, 128, (g) => { g.fillStyle = '#1a1840'; g.fillRect(0, 0, 64, 128); for (let y = 6; y < 128; y += 14) for (let x = 6; x < 64; x += 14) { g.fillStyle = R() < .6 ? ['#ffe27a', '#6ae8ff', '#ff7ad8'][Math.floor(R() * 3)] : '#2a2860'; g.fillRect(x, y, 8, 8); } });
    const P = {
      tree: () => { const g = new T.Group(); g.add(mesh(new T.CylinderGeometry(.3, .45, 3, 8), M_('trunk', '#8a5a2a'), 0, 1.5, 0)); const c = [0x2fae58, 0x45c964, 0x239a4a][Math.floor(R() * 3)], m = mat(c); g.add(mesh(new T.SphereGeometry(2, 10, 8), m, 0, 4.2, 0)); g.add(mesh(new T.SphereGeometry(1.4, 10, 8), m, 1.2, 3.4, .4)); g.add(mesh(new T.SphereGeometry(1.5, 10, 8), m, -1.1, 3.6, -.3)); return g; },
      rock: () => { const g = new T.Group(); const r = mesh(new T.DodecahedronGeometry(1.2 + R(), 0), M_('rock', '#9a9aa8'), 0, .7, 0); r.scale.y = .7; g.add(r); return g; },
      flower: () => { const g = new T.Group(); for (let i = 0; i < 5; i++) { const x = (R() - .5) * 3, z = (R() - .5) * 3; g.add(mesh(new T.CylinderGeometry(.04, .04, .7, 5), M_('stem', '#2a8a3a'), x, .35, z)); g.add(mesh(new T.SphereGeometry(.22, 8, 6), M_('fl' + (i % 3), ['#ff5a8a', '#ffd84a', '#ffffff'][i % 3]), x, .78, z)); } return g; },
      palm: () => { const g = new T.Group(); const t = mesh(new T.CylinderGeometry(.22, .34, 6, 8), M_('ptr', '#a8743a'), .5, 3, 0); t.rotation.z = -.16; g.add(t); for (let i = 0; i < 7; i++) { const l = mesh(new T.ConeGeometry(.5, 3.4, 5), M_('pl', '#2fae58'), 1, 6, 0); l.scale.z = .25; l.rotation.z = PI / 2 + .5; const h = new T.Group(); h.position.set(1, 6, 0); l.position.set(1.5, -.4, 0); h.add(l); h.rotation.y = i * PI * 2 / 7; g.add(h); } return g; },
      umbrella: () => { const g = new T.Group(); g.add(mesh(new T.CylinderGeometry(.06, .06, 3, 6), M_('wht', '#ffffff'), 0, 1.5, 0)); g.add(mesh(new T.ConeGeometry(2, .9, 10), mat([0xff5a5a, 0x4dc8ff, 0xffd84a][Math.floor(R() * 3)]), 0, 3.2, 0)); return g; },
      lolly: () => { const g = new T.Group(); g.add(mesh(new T.CylinderGeometry(.12, .12, 4.5, 8), M_('wht', '#ffffff'), 0, 2.25, 0)); const c = [0xff4d9a, 0x6ae8ff, 0xffd84a, 0x9a6aff][Math.floor(R() * 4)]; const d = mesh(new T.CylinderGeometry(1.5, 1.5, .4, 20), mat(c), 0, 5.4, 0); d.rotation.x = PI / 2; g.add(d); const t = mesh(new T.TorusGeometry(.8, .16, 8, 20), M_('wht', '#ffffff'), 0, 5.4, .22); g.add(t); return g; },
      cupcake: () => { const g = new T.Group(); g.add(mesh(new T.CylinderGeometry(1.4, 1, 1.5, 12), M_('cup', '#c98a4a'), 0, .75, 0)); g.add(mesh(new T.SphereGeometry(1.5, 12, 10), M_('ice' + Math.floor(R() * 2), R() < .5 ? '#ffffff' : '#ff9ad0'), 0, 1.9, 0)); g.add(mesh(new T.SphereGeometry(.3, 8, 8), M_('red', '#e8212b'), 0, 3.4, 0)); return g; },
      tower: () => { const g = new T.Group(); const h = 10 + R() * 22, w = 4 + R() * 3; const t = winT.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1, h / 10); g.add(mesh(new T.BoxGeometry(w, h, w), bend(new T.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .9 })), 0, h / 2, 0)); return g; },
      crystal: () => { const g = new T.Group(); const c = [0x6ae8ff, 0xd86aff, 0xff6ab8][Math.floor(R() * 3)], m = mat(c, { emissive: c, emissiveIntensity: .7 }); for (let i = 0; i < 3; i++) { const k = mesh(new T.OctahedronGeometry(.8 + R() * 1.2, 0), m, (R() - .5) * 2.5, 1.2 + R(), (R() - .5) * 2.5); k.scale.y = 2; g.add(k); } return g; },
      planet: () => { const g = new T.Group(); const c = [0xffa04a, 0x6ad8ff, 0xff6ab8, 0xa0ff8a][Math.floor(R() * 4)]; g.add(mesh(new T.SphereGeometry(4, 16, 12), mat(c, { emissive: c, emissiveIntensity: .25 }), 0, 16 + R() * 10, 0)); const r = mesh(new T.TorusGeometry(6, .35, 6, 28), M_('wht', '#ffffff'), 0, 0, 0); r.position.copy(g.children[0].position); r.rotation.x = 1.2; g.add(r); return g; }
    };
    const SETS = { meadow: ['tree', 'tree', 'rock', 'flower'], beach: ['palm', 'palm', 'umbrella', 'rock'], candy: ['lolly', 'lolly', 'cupcake'], neon: ['tower', 'tower', 'tower'], space: ['crystal', 'crystal', 'planet', 'rock'] };
    const chkT = tex(256, 64, g => { for (let y = 0; y < 4; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#111111' : '#ffffff'; g.fillRect(x * 16, y * 16, 16, 16); } });
    const finishF = () => { const g = new T.Group(); [-1, 1].forEach(s => g.add(mesh(new T.CylinderGeometry(.28, .28, 7.4, 10), M_('post', '#d8d8e0'), s * (LANE * 1.5 + .7), 3.7, 0, 1))); g.add(mesh(new T.BoxGeometry(LANE * 3 + 2, 1.7, .25), mat(0xffffff, { map: chkT }), 0, 6.5, 0)); const fl = mesh(new T.PlaneGeometry(LANE * 3, 2.6), mat(0xffffff, { map: chkT })); fl.rotation.x = -PI / 2; fl.position.y = .04; g.add(fl); return g; };
    const gateF = () => { const g = new T.Group(); const t = mesh(new T.TorusGeometry(6.4, .5, 8, 28, PI), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: .35 }), 0, 0, 0); g.add(t); g.userData.m = t.material; return g; };
    /* particles */
    const PN = 1000, pPos = new Float32Array(PN * 3), pCol = new Float32Array(PN * 3), pVel = new Float32Array(PN * 3), pLife = new Float32Array(PN); let pI = 0;
    const pG = new T.BufferGeometry(); pG.setAttribute('position', new T.BufferAttribute(pPos, 3)); pG.setAttribute('color', new T.BufferAttribute(pCol, 3));
    const pts = new T.Points(pG, bend(new T.PointsMaterial({ size: .55, map: glowT, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }))); pts.frustumCulled = false; scene.add(pts);
    for (let i = 0; i < PN; i++) pPos[i * 3 + 1] = -99;
    const tc = new T.Color(); const burst = (x, y, z, n, col, sp, up) => { tc.set(col); for (let i = 0; i < n; i++) { const k = pI = (pI + 1) % PN, a = R() * PI * 2, e = (R() - .3) * PI, v = sp * (.4 + R() * .6); pPos[k * 3] = x; pPos[k * 3 + 1] = y; pPos[k * 3 + 2] = z; pVel[k * 3] = Math.cos(a) * Math.cos(e) * v; pVel[k * 3 + 1] = Math.sin(e) * v + (up || 0); pVel[k * 3 + 2] = Math.sin(a) * Math.cos(e) * v; pCol[k * 3] = tc.r; pCol[k * 3 + 1] = tc.g; pCol[k * 3 + 2] = tc.b; pLife[k] = .5 + R() * .5; } };
    /* speed lines */
    const SL = []; { const m = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false }); for (let i = 0; i < 26; i++) { const l = mesh(new T.PlaneGeometry(.06, 7), m); l.rotation.x = -PI / 2; l.position.set((R() < .5 ? -1 : 1) * (4 + R() * 9), .6 + R() * 7, -R() * 90); scene.add(l); SL.push(l); } SL.m = m; }
    /* shield bubble + magnet ring on player */
    const bubble = mesh(new T.SphereGeometry(1.5, 20, 14), new T.MeshBasicMaterial({ color: 0x6ad8ff, transparent: true, opacity: .28, depthWrite: false, blending: T.AdditiveBlending }), 0, 1.3, 0); bubble.visible = false; scene.add(bubble);
    /* boss drone */
    const drone = new T.Group(); { const b = mesh(new T.SphereGeometry(2.2, 18, 14), mat('#5a2ad0', { emissive: '#2a0a66', emissiveIntensity: .5 }), 0, 0, 0, 1); b.scale.y = .7; drone.add(b); drone.add(mesh(new T.SphereGeometry(1.2, 14, 10, 0, PI * 2, 0, PI / 2), mat('#9ae8ff', { emissive: '#2a8ad0', emissiveIntensity: .7, transparent: true, opacity: .8 }), 0, .6, 0)); [-1, 1].forEach(s => { const e = mesh(new T.SphereGeometry(.4, 10, 8), bend(new T.MeshBasicMaterial({ color: '#ff2a2a' })), s * .8, -.1, 1.9); drone.add(e); const r = mesh(new T.CylinderGeometry(1.3, 1.3, .08, 16), mat('#d8d8e0', { transparent: true, opacity: .55 }), s * 3, .9, 0); drone.add(r); r.userData.rot = 1; }); drone.visible = false; scene.add(drone); }

    /* ---------- state ---------- */
    const S = store.get('yf_rush') || {}; let mute = !!S.mute;
    const st = { t: 0, dist: 0, speed: 0, coins: 0, lane: 1, x: 0, y: 0, vy: 0, slide: 0, hurt: 0, boost: 0, magnet: 0, shield: 0, x2: 0, mode: 'intro', intro: 0, biome: st0, stage: stg0, stageLen: Math.min(700, 400 + stg0 * 50), stageEnd: Math.min(700, 400 + stg0 * 50), fin: 0, pace: 0, spawnZ: 60, propZ: 0, gateZ: 40, shake: 0, flip: 0, bossAt: 1e9, boss: 0, bossFire: 0, over: 0, lapAt: 1000, rank: 4, paused: false, fov: 64, lastSafe: 1 };
    let player, pal, face;
    const ents = []; // {k, o, lane, z, h, dead, ...}
    const props = [], rivals = [];
    const spawn = (k, lane, z, extra) => { const pk = k === 'block' || k === 'low' || k === 'bomb' ? k + '_' + BIOMES[st.biome].set : k; const o = take(pk, F[pk]); const e = Object.assign({ k, pk, o, lane, z, y: 0, dead: false }, extra || {}); o.position.set((lane - 1) * LANE, e.y, -z); o.rotation.set(0, 0, 0); ents.push(e); return e; };
    const coinsLine = (lane, z, n, gap, fy) => { for (let i = 0; i < n; i++) spawn('coin', lane, z + i * gap, { y: fy ? fy(i) : 1.1 }); };
    function pattern(z) {
      const m = st.dist, hard = clamp(m / 2500, 0, 1), r = R();
      if (R() < .2) { const ls = [0, 1, 2].sort(() => R() - .5); spawn('fd_good', ls[0], z); spawn('fd_bad', ls[1], z); coinsLine(ls[2], z - 4, 4, 3); return 26; }
      if (r < .26) { const free = Math.floor(R() * 3), kinds = ['low', 'high', 'block', 'bug']; for (let l = 0; l < 3; l++) if (l !== free && R() < .75 + hard * .25) spawn(kinds[Math.floor(R() * (hard > .15 ? 4 : 3))], l, z + (R() < .3 ? 6 : 0)); coinsLine(free, z - 8, 7, 3.2); return 34 - hard * 8; }
      if (r < .42) { const l = Math.floor(R() * 3); spawn('low', l, z); coinsLine(l, z - 6.5, 7, 2.2, i => 1.1 + Math.sin(i / 6 * PI) * 2); return 28; }
      if (r < .56) { const l = Math.floor(R() * 3); spawn('high', l, z); coinsLine(l, z - 7, 6, 2.8, () => .55); const o = (l + 1 + Math.floor(R() * 2)) % 3; if (R() < .6) spawn('block', o, z + 2); return 30; }
      if (r < .7) { const ph = R() * 6; for (let i = 0; i < 14; i++) spawn('coin', Math.round(1 + Math.sin(ph + i * .5)), z + i * 3, { y: 1.1 }); return 50; }
      if (r < .82) { const l = Math.floor(R() * 3); for (let i = 0; i < 3; i++) spawn('bug', l, z + i * 7); coinsLine((l + 1) % 3, z, 6, 3.4); return 32; }
      if (r < .92) { const l = Math.floor(R() * 3); spawn('ramp', l, z); for (let i = 0; i < 12; i++) spawn('coin', l, z + 5 + i * 3.2, { y: 1.2 + Math.sin(i / 11 * PI) * 5.2 }); spawn('block', l, z + 16); return 52; }
      const l = Math.floor(R() * 3), ks = Object.keys(PW); spawn('pw_' + ks[Math.floor(R() * ks.length)], l, z); coinsLine(l, z + 5, 5, 3); return 30;
    }
    /* ---------- audio ---------- */
    let ac = null, mg = null, nb = null, musT = 0, musI = 0;
    const audio = () => { if (ac || mute) return; try { ac = new (window.AudioContext || window.webkitAudioContext)(); mg = ac.createGain(); mg.gain.value = .5; const cp = ac.createDynamicsCompressor(); mg.connect(cp); cp.connect(ac.destination); nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); { const ch = nb.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = R() * 2 - 1; } } catch (e) {} };
    const tone = (f, d, type, v, f2, when) => { if (!ac || mute) return; const t0 = when || ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d); g.gain.setValueAtTime(v || .05, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g); g.connect(mg); o.start(t0); o.stop(t0 + d + .02); };
    const noise = (d, v) => { if (!ac || mute) return; const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = (R() * 2 - 1) * (1 - i / ch.length); const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = v || .2; s.buffer = b; s.connect(g); g.connect(mg); s.start(); };
    const SONGS = [
      { root: 261.63, sc: [0, 2, 4, 5, 7, 9, 11], ch: [0, 5, 3, 4], bpm: 132, lead: 'square', m: [0, 2, 4, 7, 4, 2, 4, -1, 5, 4, 2, 4, 2, 0, 2, -1, 0, 2, 4, 7, 9, 7, 4, -1, 5, 7, 5, 4, 2, 1, 0, -1] },
      { root: 220, sc: [0, 2, 3, 5, 7, 8, 10], ch: [0, 5, 2, 4], bpm: 120, lead: 'triangle', m: [0, -1, 0, 3, -1, 4, -1, 3, 0, -1, 0, 6, -1, 4, -1, 3, 0, -1, 0, 3, -1, 4, 6, 7, 6, 4, 3, 0, -1, -1, 0, -1] },
      { root: 293.66, sc: [0, 2, 3, 5, 7, 9, 10], ch: [0, 3, 6, 4], bpm: 140, lead: 'sawtooth', m: [4, -1, 4, 2, 0, -1, 2, 4, 5, -1, 5, 4, 2, -1, 0, -1, 4, -1, 7, 5, 4, -1, 2, 4, 2, 0, 1, 2, 0, -1, -1, -1] },
      { root: 349.23, sc: [0, 2, 4, 5, 7, 9, 10], ch: [0, 3, 4, 0], bpm: 126, lead: 'square', m: [7, 5, 4, 2, 4, 5, 7, -1, 9, 7, 5, 4, 5, 7, 9, -1, 7, 5, 4, 2, 4, 2, 0, -1, 2, 4, 5, 7, 4, 2, 0, -1] }];
    const deg = (G, d) => G.root * Math.pow(2, (G.sc[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7)) / 12);
    const nz = (d, v, when, hp) => { if (!ac || mute || !nb) return; const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; s.buffer = nb; g.gain.setValueAtTime(v, when); g.gain.exponentialRampToValueAtTime(.0001, when + d); s.connect(f); f.connect(g); g.connect(mg); s.start(when, R() * .5, d + .02); };
    const music = () => { if (!ac || mute || st.mode !== 'run' || st.paused) return; const G = SONGS[st.stage % 4], step = 30 / G.bpm / (1 + (st.speed - 16) / 90);
      while (musT < ac.currentTime + .12) { if (musT < ac.currentTime - .5) musT = ac.currentTime; const i = musI++, cd = G.ch[Math.floor(i / 8) % 4], n = G.m[i % 32];
        if (n >= 0) tone(deg(G, n + 7), step * 1.5, G.lead, G.lead === 'triangle' ? .05 : .02, 0, musT);
        if (i % 2 === 0) tone(deg(G, cd - 14 + (i % 8 === 4 ? 4 : 0)), step * 1.7, 'triangle', .075, 0, musT);
        tone(deg(G, cd + [0, 2, 4, 2][i % 4]), step * .9, 'sine', .024, 0, musT);
        if (i % 4 === 0) tone(150, .13, 'sine', .15, 42, musT); if (i % 4 === 2) nz(.11, .05, musT, 1500); nz(.03, .016, musT, 6000);
        musT += step; } };
    /* ---------- ui helpers ---------- */
    const banEl = $('#ban'); let banT = 0; const banner = (t) => { banEl.textContent = t; banEl.classList.add('on'); banT = 1.8; };
    const hr = $('#hr'), hc = $('#hc'), hd = $('#hd'), hm = $('#hm'), hp = $('#hp'), fx = $('.fx'), hitEl = $('.hit'), cnt = $('#cnt'), flEl = $('.fl'), hs = $('#hs'), hg = $('#hg'), hv = $('#hv');
    function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    addEventListener('resize', resize);
    /* ---------- input ---------- */
    const act = {
      l: () => { if (st.mode !== 'run') return; if (st.lane > 0) { st.lane--; tone(520, .07, 'triangle', .04, 760); } },
      r: () => { if (st.mode !== 'run') return; if (st.lane < 2) { st.lane++; tone(520, .07, 'triangle', .04, 760); } },
      u: () => { if (st.mode !== 'run') return; if (st.y <= .01) { st.vy = 12.2; st.slide = 0; tone(380, .18, 'square', .04, 820); burst(st.x, .2, 0, 8, '#ffffff', 3, 1); } },
      d: () => { if (st.mode !== 'run') return; if (st.y > .01) st.vy = -22; else if (st.slide <= 0) { st.slide = .75; tone(260, .16, 'sawtooth', .04, 110); } }
    };
    let px0 = 0, py0 = 0, pdn = false, used = false;
    const down = (x, y) => { audio(); px0 = x; py0 = y; pdn = true; used = false; };
    const moveP = (x, y) => { if (!pdn || used) return; const dx = x - px0, dy = y - py0, th = 22; if (Math.abs(dx) > th && Math.abs(dx) > Math.abs(dy)) { act[dx > 0 ? 'r' : 'l'](); used = true; } else if (Math.abs(dy) > th && Math.abs(dy) > Math.abs(dx)) { act[dy < 0 ? 'u' : 'd'](); used = true; } };
    const upP = () => { if (pdn && !used) act.u(); pdn = false; };
    canvas.addEventListener('touchstart', e => { const t = e.changedTouches[0]; down(t.clientX, t.clientY); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('touchmove', e => { const t = e.changedTouches[0]; moveP(t.clientX, t.clientY); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('touchend', e => { upP(); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('mousedown', e => down(e.clientX, e.clientY)); canvas.addEventListener('mousemove', e => moveP(e.clientX, e.clientY)); canvas.addEventListener('mouseup', upP);
    [['#cl', 'l'], ['#cr', 'r'], ['#cu', 'u'], ['#cd', 'd']].forEach(([id, k]) => { const b = $(id); const h = e => { e.preventDefault(); e.stopPropagation(); audio(); act[k](); }; b.addEventListener('touchstart', h, { passive: false }); b.addEventListener('mousedown', h); });
    const KM = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ' ': 'u', ArrowDown: 'd', s: 'd', S: 'd' };
    const kd = e => { if (KM[e.key]) { e.preventDefault(); audio(); if (!e.repeat) act[KM[e.key]](); } }; addEventListener('keydown', kd);
    let alive = true, raf = 0;
    const quit = () => { alive = false; cancelAnimationFrame(raf); removeEventListener('keydown', kd); removeEventListener('resize', resize); try { ac && ac.close(); } catch (e) {} try { renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); } catch (e) {} root.remove(); try { document.fullscreenElement && document.exitFullscreen(); } catch (e) {} };
    $('#tx').onclick = () => { quit(); opt.exit(); };
    $('#tm').onclick = () => { mute = !mute; S.mute = mute; store.set('yf_rush', S); $('#tm').textContent = mute ? '🔇' : '🔊'; if (!mute) audio(); }; $('#tm').textContent = mute ? '🔇' : '🔊';
    const pn = $('#pn'), card = $('#card');
    $('#tp').onclick = () => { if (st.mode !== 'run') return; st.paused = true; pn.classList.add('on'); card.innerHTML = '<h2>⏸ اسْتِرَاحَة</h2><button class="btn g" id="go">▶ كَمِّل</button><button class="btn x" id="ex">خُرُوج</button>'; card.querySelector('#go').onclick = () => { st.paused = false; pn.classList.remove('on'); }; card.querySelector('#ex').onclick = () => { quit(); opt.exit(); }; };
    function gameOver() {
      st.mode = 'over'; st.over = 0; store.set('yf_rush', S); const m = Math.floor(st.dist), stars = Math.min(40, Math.floor(st.coins / 8) + Math.floor(m / 150)); if (m > (S.best || 0)) { S.best = m; store.set('yf_rush', S); }
      for (let i = 0; i < stars; i++) setTimeout(() => opt.addStar && opt.addStar(), i * 110);
      setTimeout(() => { if (!alive) return; pn.classList.add('on'); card.innerHTML = `<h2>🎉 جَرْيَة جَامْدَة يَا يُوسُف!</h2><div class="big">${m} م</div><div class="row"><span>🚩 الْمَرْحَلَة ${st.stage + 1}</span><span>🏁 الْمَرْكَز ${st.rank}</span><span>⭐ ${st.coins}</span><span>🏆 ${S.best || m} م</span><span>🎁 +${stars} نَجْمَة</span></div><canvas id="wh" width="260" height="260" style="display:none;margin:6px auto"></canvas><div id="wr" style="font-size:22px;font-weight:900;color:#ffd84a"></div><button class="btn g" id="ag">▶ الْعَبْ تَانِي</button><button class="btn" id="wb">🎡 عَجَلَةُ الْحَظّ</button><button class="btn x" id="ex">خُرُوج</button>`;
        card.querySelector('#ag').onclick = () => { quit(); start(Object.assign({}, opt, { stage: st.stage })); }; card.querySelector('#ex').onclick = () => { quit(); opt.exit(); };
        const wb = card.querySelector('#wb'), wh = card.querySelector('#wh'), PR = [1, 2, 1, 3, 1, 5, 2, 10], COL = ['#ff4d6d', '#ffd24a', '#4dd0ff', '#7dff6a', '#d94dff', '#ff8a1f', '#4d8cff', '#ffffff']; let a = 0, v = 0, spun = false;
        const dw = () => { const g = wh.getContext('2d'), r = 120, sg = PI / 4; g.clearRect(0, 0, 260, 260); for (let i = 0; i < 8; i++) { g.fillStyle = COL[i]; g.beginPath(); g.moveTo(130, 130); g.arc(130, 130, r, a + i * sg, a + (i + 1) * sg); g.fill(); g.save(); g.translate(130, 130); g.rotate(a + (i + .5) * sg); g.fillStyle = '#222'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.fillText(PR[i] + '⭐', r * .66, 7); g.restore(); } g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(130, 130, r, 0, 7); g.stroke(); g.fillStyle = '#e8212b'; g.beginPath(); g.moveTo(118, 2); g.lineTo(142, 2); g.lineTo(130, 26); g.fill(); };
        wb.onclick = () => { if (spun) return; spun = true; wh.style.display = 'block'; wb.style.display = 'none'; v = .3 + R() * .25; const sp = () => { if (!alive) return; a += v; v *= .985; dw(); if (v > .004) requestAnimationFrame(sp); else { const th = (((-PI / 2 - a) % (PI * 2)) + PI * 2) % (PI * 2), n = PR[Math.floor(th / (PI / 4))]; card.querySelector('#wr').textContent = 'كَسَبْتَ +' + n + ' ⭐'; for (let i = 0; i < n; i++) setTimeout(() => opt.addStar && opt.addStar(), i * 140); tone(700, .5, 'triangle', .07, 1600); } }; sp(); };
      }, 1500);
    }
    function crash(e) {
      if (st.boost > 0) { e.dead = true; burst(e.o.position.x, 1.2, e.o.position.z, 30, '#ffd84a', 9, 3); st.shake = .3; noise(.2, .2); st.coins += 2; return; }
      if (st.shield > 0) { st.shield = 0; e.dead = true; bubble.visible = false; burst(st.x, 1.3, 0, 40, '#6ad8ff', 9, 2); st.shake = .35; st.hurt = 1; tone(300, .3, 'sawtooth', .07, 900); banner('🛡️ الدِّرْعُ حَمَاك!'); return; }
      if (st.hurt > 0) { st.speed = 0; st.shake = .6; noise(.5, .35); tone(260, .7, 'sawtooth', .08, 50); burst(st.x, 1.2, 0, 60, '#ff5a3a', 10, 4); hitEl.style.opacity = 1; gameOver(); return; }
      st.hurt = 2.6; e.dead = true; st.shake = .45; st.speed *= .55; noise(.25, .3); tone(220, .3, 'sawtooth', .07, 80); burst(st.x, 1.2, 0, 30, '#ffd84a', 8, 4); const lost = Math.min(st.coins, 10); st.coins -= lost; hitEl.style.opacity = .9; setTimeout(() => hitEl.style.opacity = 0, 250); banner('😵 خُد بَالَك!');
    }
    const msAdd = (t, k) => { missions(S).forEach(m => { if (m.t === t && m.p < m.n) { m.p = Math.min(m.n, m.p + k); if (m.p >= m.n) { banner('🎯 مُهِمَّة تَمَّت! +٥ ⭐'); for (let i = 0; i < 5; i++) setTimeout(() => opt.addStar && opt.addStar(), i * 140); store.set('yf_rush', S); } } }); };
    function nextStage() {
      const rank = st.rank, bonus = [30, 15, 8, 3][rank - 1]; st.coins += bonus; st.stage++;
      if (st.stage + 1 > (S.stage || 1)) { S.stage = st.stage + 1; store.set('yf_rush', S); }
      for (let i = 0; i < 6 - rank; i++) setTimeout(() => opt.addStar && opt.addStar(), i * 140);
      for (let i = ents.length - 1; i >= 0; i--) give(ents[i].pk, ents[i].o); ents.length = 0;
      for (let i = props.length - 1; i >= 0; i--) give(props[i].k, props[i].o); props.length = 0;
      st.biome = st.stage % BIOMES.length; const b = BIOMES[st.biome];
      cur.top.set(b.top); cur.bot.set(b.bot); cur.ground.set(b.ground); cur.road.set(b.road); cur.curb.set(b.curb); cur.sun.set(b.sun); cur.light = b.light; cur.amb = b.amb; cur.night = b.night;
      msAdd('stage', 1); store.set('yf_rush', S); st.stageLen = Math.min(700, 400 + st.stage * 50); st.stageEnd = st.dist + st.stageLen; st.fin = 0; st.propZ = -14; st.spawnZ = 70; st.hurt = 0; st.boss = 0; drone.visible = false; st.bossAt = st.dist + st.stageLen * .4;
      rivals.forEach((r, i) => { r.d = st.dist + 9 + i * 8; });
      flEl.style.transition = 'none'; flEl.style.opacity = 1; setTimeout(() => { flEl.style.transition = 'opacity .8s'; flEl.style.opacity = 0; }, 90);
      banner('🎉 نَجَحْت! الْمَرْحَلَة ' + (st.stage + 1) + ' — ' + b.n); banT = 3; st.cheerT = 1.1; st.fw = 3;
      [523, 659, 784, 1047].forEach((q, i) => tone(q, .22, 'triangle', .07, 0, ac ? ac.currentTime + i * .13 : 0)); burst(st.x, 2, -2, 90, '#ffd84a', 12, 5);
    }
    const AMB = { hw: [['#ff8a2a', '#ffd24a', '#c8501a'], .6], hwN: [['#ff8a2a', '#ffd24a', '#fff0a0'], .6], spN: [['#9ae8ff', '#ffffff', '#d86aff'], .45], sp: [['#ffd0a0', '#ffffff'], .3], cityN: [['#ffe27a', '#6ae8ff'], .35], dg: [['#ffffff', '#ffb0d0', '#fff0a0'], .3] };
    /* ---------- update ---------- */
    const camPos = new T.Vector3(0, 5, 9), look = new T.Vector3();
    function update(dt) {
      st.t += dt; const b = BIOMES[st.biome];
      // colour blend toward biome
      const k = Math.min(1, dt * 1.2); const c = tc; cur.top.lerp(c.set(b.top), k); cur.bot.lerp(c.set(b.bot), k); cur.ground.lerp(c.set(b.ground), k); cur.road.lerp(c.set(b.road), k); cur.curb.lerp(c.set(b.curb), k); cur.sun.lerp(c.set(b.sun), k); cur.light = lerp(cur.light, b.light, k); cur.amb = lerp(cur.amb, b.amb, k); cur.night = lerp(cur.night, b.night, k);
      paintSky(); fogC.copy(cur.bot); groundM.color.copy(cur.ground); hillM.color.copy(cur.ground).lerp(cur.bot, .55); roadM.color.copy(cur.road); curbM.color.copy(cur.curb); sun.material.color.copy(cur.sun); sunL.intensity = cur.light; hemi.intensity = cur.amb; hemi.groundColor.copy(cur.ground).lerp(c.set('#ffffff'), .65); stars.material.opacity = cur.night; clouds.forEach(cl => { cl.material.opacity = .9 * (1 - cur.night * .8); cl.position.x += dt * 1.5; if (cl.position.x > 320) cl.position.x = -320; });
      bendU.value = Math.sin(st.dist * .0052) * .0013 + Math.sin(st.dist * .0131) * .0005; dropU.value = .0012 + Math.sin(st.dist * .0041 + 1) * .0016;
      if (st.mode === 'intro') { st.intro += dt; const a = clamp((st.intro - 1.5) / 1.5, 0, 1), e = a * a * (3 - 2 * a), ang = e * PI, rad = lerp(4.2, 9.2, e); camPos.set(Math.sin(ang) * rad * .8 + (1 - e) * .5, lerp(2.5, 5.1, e), -Math.cos(ang) * rad); cam.position.copy(camPos); look.set(0, lerp(2.0, 1.9, e), lerp(0, -12, e * e)); cam.lookAt(look); const n = 3 - Math.floor(st.intro); cnt.textContent = st.intro < 3 ? n : 'GO!'; if (Math.floor(st.intro) !== Math.floor(st.intro - dt)) { audio(); tone(st.intro >= 3 ? 880 : 440, .2, 'square', .06); } if (!st.pre) { st.pre = 1; st.propZ = -14; spawnProps(BIOMES[st0]); } pose(pal, st.t, { dt, idle: 1, cheer: 1 }); rivals.forEach(r => pose(r.m, st.t, { dt, idle: 1 })); if (st.intro >= 3) { st.mode = 'run'; st.speed = 15; st.goT = .7; banner('الْمَرْحَلَة ' + (st.stage + 1) + ' — ' + BIOMES[st0].n); } return; }
      if (st.goT > 0) { st.goT -= dt; if (st.goT <= 0) cnt.textContent = ''; }
      if (st.mode === 'over') { st.over += dt; const a = clamp(st.over / 1.4, 0, 1), ang = a * PI * .9; cam.position.lerp(look.set(st.x + Math.sin(ang) * 6, 3, Math.cos(ang) * 8 - (a * 3)), .08); cam.lookAt(st.x, 1.6, 0); pose(pal, st.t, { dt, dead: 1 }); updParts(dt); return; }
      // speed
      const base0 = Math.min(26, 15 + st.stage * 1.3), target = clamp(base0 + st.pace, 10, 38) * (st.boost > 0 ? 1.6 : 1); st.speed += (target - st.speed) * dt * (st.boost > 0 ? 3 : .9); const dz = st.speed * dt; st.dist += dz;
      ['hurt', 'boost', 'magnet', 'shield', 'x2', 'slide', 'shake', 'cheerT', 'fw'].forEach(kk => { if (st[kk] > 0) st[kk] = Math.max(0, st[kk] - dt); });
      // biome
      if (!st.fin && st.stageEnd - st.dist < 200) { st.fin = 1; const o = take('finish', finishF); o.position.set(0, 0, -(st.stageEnd - st.dist)); props.push({ k: 'finish', o }); }
      if (st.dist >= st.stageEnd) nextStage();
      // player motion
      const tx = (st.lane - 1) * LANE, pxv = (tx - st.x); st.x += pxv * Math.min(1, dt * 14);
      if (st.y > 0 || st.vy > 0) { st.vy -= 32 * dt; st.y += st.vy * dt; if (st.y <= 0) { st.y = 0; st.vy = 0; st.flip = 0; burst(st.x, .2, 0, 10, '#ffffff', 3, 1); tone(140, .08, 'sine', .06, 70); } }
      pal.root.position.set(st.x, st.y, 0); pal.root.rotation.z = lerp(pal.root.rotation.z, -pxv * .16, .3); pal.root.rotation.y = PI - clamp(pxv * .28, -.6, .6);
      pose(pal, st.t, { dt, air: st.y > .05, slide: st.slide > 0, hit: st.hurt > 2.15, cheer: st.cheerT > 0, fast: st.boost > 0, vy: st.vy, spin: (pal.kind === 'hog' && (st.y > .05 || st.slide > 0)) || st.boost > 0 && pal.kind === 'hog', flip: st.flip, speedK: st.speed / 20 });
      pal.root.visible = !(st.hurt > 0 && Math.floor(st.t * 14) % 2 === 0);
      // buddy
      const side = st.lane === 2 ? -1 : st.lane === 0 ? 1 : (bud.side || 1); bud.side = side; const bx = st.x + side * 1.55; bud.root.position.x = lerp(bud.root.position.x, bx, dt * 5); bud.by = lerp(bud.by || 0, st.y, dt * 7); bud.root.position.set(bud.root.position.x, bud.by, 1.5); bud.root.rotation.y = PI;
      pose(bud, st.t + .3, { dt, air: bud.by > .2, spin: bud.kind === 'hog' && bud.by > .2, speedK: st.speed / 20 });
      // race
      { const base = clamp(base0 + st.pace * .6, 10, 38); let rank = 1; rivals.forEach(r => { const gap = r.d - st.dist; let v = base * (.955 + .05 * Math.sin(st.t * .5 + r.ph)); if (gap > 38) v *= .8; else if (gap < -22) v *= 1.15; r.d += v * dt; r.t -= dt; if (r.t <= 0) { r.t = 1.5 + R() * 3; r.lane = clamp(r.lane + (R() < .5 ? -1 : 1), 0, 2); if (R() < .4 && r.y <= 0) r.vy = 11; } r.x = lerp(r.x, (r.lane - 1) * LANE, Math.min(1, dt * 8)); if (r.y > 0 || r.vy > 0) { r.vy -= 32 * dt; r.y = Math.max(0, r.y + r.vy * dt); if (r.y <= 0) r.vy = 0; } const g2 = r.d - st.dist; if (g2 > 0) rank++; r.m.root.visible = g2 > -14 && g2 < 150; r.m.root.position.set(r.x, r.y, -g2); pose(r.m, st.t + r.ph, { dt, air: r.y > .05, spin: r.y > .05, speedK: v / 20 }); }); st.rank = rank;
         }
      // scroll world
      roadT.offset.y += dz / 8.1; groundT.offset.y += dz / 8.5; curbT.offset.y += dz / 4;
      // spawn
      st.spawnZ -= dz; st.propZ -= dz; st.gateZ -= dz;
      if (st.boss > 0) { st.boss -= dt; drone.visible = true; drone.position.set(Math.sin(st.t * 1.3) * LANE, 8 + Math.sin(st.t * 2) * .8, -42); drone.rotation.z = Math.sin(st.t * 1.3) * -.2; drone.children.forEach(ch => { if (ch.userData.rot) ch.rotation.y += dt * 30; }); st.bossFire -= dt; if (st.bossFire <= 0) { st.bossFire = Math.max(.75, 1.25 - st.dist / 6000); const free = Math.floor(R() * 3); for (let l = 0; l < 3; l++) if (l !== free) spawn('bomb', l, 120); coinsLine(free, 118, 4, 3); tone(240, .22, 'sawtooth', .05, 90); } st.spawnZ = Math.max(st.spawnZ, 40);
        if (st.boss <= 0) { drone.visible = false; burst(drone.position.x, 8, -42, 80, '#ffb020', 16, 4); burst(drone.position.x, 8, -42, 50, '#ffffff', 12, 4); noise(.6, .4); st.shake = .5; st.coins += 25; banner('🏆 هَزَمْتَ الْوَحْش! +٢٥ ⭐'); for (let i = 0; i < 3; i++) setTimeout(() => opt.addStar && opt.addStar(), i * 150); } }
      else { drone.visible = false; if (st.dist > st.bossAt) { st.bossAt = 1e9; st.boss = 9; st.bossFire = 1.5; banner(BOSSN[BIOMES[st.biome].set]); tone(160, .9, 'sawtooth', .08, 60); } while (st.spawnZ < 190) { if (st.dist + st.spawnZ > st.stageEnd - 16) { st.spawnZ += 30; continue; } st.spawnZ += pattern(st.spawnZ + 0); } }
      { const bm = BOSS[BIOMES[st.biome].set]; for (const k in BOSS) BOSS[k].visible = false; if (bm && drone.visible) { bm.visible = true; bm.position.copy(drone.position); bm.position.y -= 2; bm.rotation.y = Math.sin(st.t * 1.3) * .4; bm.rotation.z = drone.rotation.z; drone.visible = false; } }
      spawnProps(BIOMES[st.biome]);
      function spawnProps(b) { const C = SETCFG[b.set], s = b.set, put = (k, x, z, r) => { const o = take('p_' + k, P[k]); o.position.set(x, 0, z); o.rotation.y = r; props.push({ k: 'p_' + k, o }); };
        while (st.propZ < 215) { [-1, 1].forEach(sd => { const ry = sd < 0 ? PI / 2 : -PI / 2; put(s + 'B', sd * C.bx, -st.propZ, C.rnd ? R() * 6 : ry); put(s + 'F', sd * C.fx, -st.propZ - C.step / 2, C.rnd ? R() * 6 : ry); put(s + 'L', sd * (LANE * 1.5 + 1.5), -st.propZ - C.step / 2, ry); if (R() < .75) put(s + 'S', sd * (LANE * 1.5 + 3.6 + R() * 1.5), -st.propZ - 2 - R() * (C.step - 4), R() < .5 ? ry : R() * 6); }); st.propZ += C.step; } }
      for (let i = props.length - 1; i >= 0; i--) { const p = props[i]; p.o.position.z += dz; if (p.o.position.z > 16) { give(p.k, p.o); props.splice(i, 1); } }
      // entities
      const ph = st.y, sliding = st.slide > 0, spin = pal.kind === 'hog' && (ph > .05 || sliding);
      for (let i = ents.length - 1; i >= 0; i--) {
        const e = ents[i]; e.z -= dz * (e.k === 'bomb' ? 1.25 : 1); const o = e.o; o.position.z = -e.z;
        if (e.k === 'coin') { o.rotation.y += dt * 5; if (st.magnet > 0 && e.z < 26 && e.z > -2) { o.position.x = lerp(o.position.x, st.x, dt * 9); e.y = lerp(e.y, ph + 1.2, dt * 9); e.mag = 1; } o.position.y = e.y; }
        else if (e.k === 'bug') { o.position.y = Math.abs(Math.sin(st.t * 5 + i)) * .25; o.rotation.y = Math.sin(st.t * 3 + i) * .4; }
        else if (e.k.startsWith('pw_') || e.k.startsWith('fd_')) { o.userData.face.position.y = 1.3 + Math.sin(st.t * 4) * .2; o.userData.face.rotation.y = Math.sin(st.t * 2) * .5; }
        else if (e.k === 'bomb') { o.children[0].scale.setScalar(1 + Math.sin(st.t * 16) * .06); }
        if (!e.dead && e.z < 1.3 && e.z > -1.3) {
          const near = e.mag || Math.abs(o.position.x - st.x) < 1.25;
          if (near) {
            if (e.k === 'coin') { if (e.mag || Math.abs(e.y - (ph + 1.1)) < 1.5) { e.dead = true; st.pace = Math.min(12, st.pace + .06); st.coins += st.x2 > 0 ? 2 : 1; msAdd('coins', st.x2 > 0 ? 2 : 1); burst(o.position.x, e.y, 0, 6, '#ffe36b', 4, 2); tone(988 + (st.coins % 6) * 60, .07, 'triangle', .05); tone(1480, .09, 'triangle', .03, 0, ac ? ac.currentTime + .05 : 0); } }
            else if (e.k === 'fd_good') { e.dead = true; msAdd('fruit', 1); st.pace = Math.min(12, st.pace + 1.5); st.speed += 3; st.coins += 2; banner('😋 أَسْرَع!'); burst(st.x, 1.4, 0, 36, '#7dff6a', 9, 3); tone(660, .25, 'triangle', .06, 1320); }
            else if (e.k === 'fd_bad') { if (ph < 1.6) { e.dead = true; st.pace = Math.max(-5, st.pace - 2.5); st.speed *= .6; st.shake = .2; banner('🤢 أَبْطَأ!'); burst(st.x, 1.4, 0, 30, '#8a3cf0', 7, 2); tone(220, .4, 'sawtooth', .06, 90); } }
            else if (e.k.startsWith('pw_')) { e.dead = true; const kk = e.k.slice(3); st[kk] = kk === 'boost' ? 5 : kk === 'magnet' ? 9 : kk === 'x2' ? 12 : 14; banner({ magnet: '🧲 مَغْنَاطِيس!', shield: '🛡️ دِرْع!', boost: '⚡ سُرْعَةٌ خَارِقَة!', x2: '✖️2 نُجُوم دُوبْل!' }[kk]); burst(st.x, 1.4, 0, 40, PW[kk][1], 9, 3); tone(330, .5, 'sawtooth', .06, 1320); }
            else if (e.k === 'ramp') { if (ph < .6) { st.vy = 19; st.y = .1; st.flip = 1; st.slide = 0; e.dead = 2; tone(300, .4, 'sine', .08, 1200); banner('🚀 طَيَرَان!'); burst(st.x, .5, 0, 24, '#ff8a1f', 8, 4); } }
            else if (e.k === 'low' || e.k === 'bomb') { if (ph < (e.k === 'bomb' ? 1.3 : 1.0)) crash(e); }
            else if (e.k === 'high') { if (!sliding && ph < 2.4) crash(e); }
            else if (e.k === 'bug') { if (ph > .5 && st.vy < 0 || spin || st.boost > 0) { e.dead = true; st.coins += 3; st.vy = Math.max(st.vy, 9); burst(o.position.x, .8, 0, 30, '#b06aff', 8, 3); noise(.15, .2); tone(300, .2, 'triangle', .07, 900); st.shake = .15; } else if (ph < .9) crash(e); }
          }
          if (e.k === 'block' && Math.abs(o.position.x - st.x) < 1.6 && e.z < 3.2 && e.z > -3 && ph < 1.6) crash(e);
        } else if (!e.dead && e.k === 'block' && Math.abs(o.position.x - st.x) < 1.6 && e.z < 3.2 && e.z > -3 && ph < 1.6) crash(e);
        if (e.dead === true || e.z < -14) { give(e.pk, o); ents.splice(i, 1); }
      }
      if (st.mode !== 'run') return;
      // fx
      if (st.fw > 0 && Math.floor(st.t * 5) !== Math.floor((st.t - dt) * 5)) { burst((R() - .5) * 18, 7 + R() * 7, -18 - R() * 22, 45, ['#ff4d6d', '#ffd84a', '#4dd0ff', '#7dff6a', '#d94dff', '#ffffff'][Math.floor(R() * 6)], 9, 3); tone(900 + R() * 600, .12, 'triangle', .03, 300); }
      { const bb = BIOMES[st.biome], amb = AMB[bb.set + (bb.night ? 'N' : '')]; if (amb && R() < amb[1]) burst((R() - .5) * 26, 5 + R() * 6, -4 - R() * 45, 1, amb[0][Math.floor(R() * amb[0].length)], .6, 0); }
      bubble.visible = st.shield > 0; bubble.position.set(st.x, st.y + 1.3, 0); bubble.material.opacity = .22 + Math.sin(st.t * 6) * .08;
      if (st.boost > 0) for (let i = 0; i < 3; i++) burst(st.x + (R() - .5) * .6, st.y + .5 + R() * 1.4, .6, 1, R() < .5 ? '#ffd84a' : '#6ad8ff', 1.5, 0);
      else if (st.y <= 0 && Math.floor(st.t * 30) % 3 === 0) burst(st.x, .1, .5, 1, '#ffffff', 1.2, .5);
      if (st.magnet > 0 && Math.floor(st.t * 30) % 2 === 0) burst(st.x + Math.cos(st.t * 9) * 1.2, st.y + 1.3 + Math.sin(st.t * 9) * 1.2, 0, 1, '#ff5a7a', .5, 0);
      updParts(dt);
      const sk = clamp((st.speed - 22) / 14, 0, 1) * .5 + (st.boost > 0 ? .5 : 0); SL.m.opacity = sk * .55; SL.forEach(l => { l.position.z += (st.speed * 2.6) * dt; if (l.position.z > 6) { l.position.z = -80 - R() * 30; l.position.x = (R() < .5 ? -1 : 1) * (4 + R() * 9) + st.x * .5; } });
      fx.style.opacity = st.boost > 0 ? 1 : 0;
      // camera
      st.fov = lerp(st.fov, 64 + clamp((st.speed - 16) * .5, 0, 9) + (st.boost > 0 ? 12 : 0), dt * 4); if (Math.abs(cam.fov - st.fov) > .05) { cam.fov = st.fov; cam.updateProjectionMatrix(); }
      const shx = st.shake > 0 ? (R() - .5) * st.shake * 1.6 : 0, shy = st.shake > 0 ? (R() - .5) * st.shake * 1.6 : 0;
      camPos.set(st.x * .62 + shx, 5.1 + st.y * .45 + shy, 9.2); cam.position.lerp(camPos, Math.min(1, dt * 9)); cam.lookAt(st.x * .75, 1.9 + st.y * .5, -12); cam.rotation.z += -pxv * .012;
      sunL.position.set(st.x + 14, 26, 10); sunL.target.position.set(st.x, 0, -8);
      // hud
      hc.textContent = st.coins; hd.textContent = Math.floor(st.dist); hr.textContent = st.rank; hs.textContent = st.stage + 1; hv.textContent = Math.round(st.speed * 2); hg.style.width = Math.round(clamp(1 - (st.stageEnd - st.dist) / st.stageLen, 0, 1) * 100) + '%'; hm.textContent = st.x2 > 0 ? '✖️2' : '';
      let s = ''; [['boost', '⚡'], ['magnet', '🧲'], ['shield', '🛡️'], ['x2', '✖️2']].forEach(a => { if (st[a[0]] > 0) s += '<span>' + a[1] + ' ' + Math.ceil(st[a[0]]) + '</span>'; }); if (st.boss > 0) s += '<span>🤖 ' + Math.ceil(st.boss) + '</span>'; if (hp._s !== s) { hp.innerHTML = s; hp._s = s; }
      music();
    }
    function updParts(dt) { for (let i = 0; i < PN; i++) { if (pLife[i] > 0) { pLife[i] -= dt; pVel[i * 3 + 1] -= 9 * dt; pPos[i * 3] += pVel[i * 3] * dt; pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt; pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt + (st.mode === 'run' ? st.speed * dt * .6 : 0); if (pLife[i] <= 0) pPos[i * 3 + 1] = -99; } } pG.attributes.position.needsUpdate = true; pG.attributes.color.needsUpdate = true; if (banT > 0) { banT -= dt; if (banT <= 0) banEl.classList.remove('on'); } }
    /* ---------- render (main + selfie cam) ---------- */
    function render() {
      const w = innerWidth, h = innerHeight; renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h); renderer.render(scene, cam);
      const r = $('.pip').getBoundingClientRect(); if (r.width > 10) { const x = r.left + 4, y = h - r.bottom + 4, s = r.width - 8; cam2.position.set(st.x + .9, st.y + 2.35, -3.6); cam2.lookAt(st.x, st.y + 2.05, 0); renderer.setScissorTest(true); renderer.setScissor(x, y, s, s); renderer.setViewport(x, y, s, s); const sh = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.render(scene, cam2); renderer.shadowMap.autoUpdate = sh; renderer.setScissorTest(false); }
    }
    const GL = new T.GLTFLoader(), A = {}; const loadM = (k, f) => GL.loadAsync('game/models/' + f).then(g => { g.scene.traverse(n => { if (n.isMesh) { n.castShadow = true; if (n.material && !n.material.userData.bent) { bend(n.material); n.material.userData.bent = 1; } } }); A[k] = g; });
    const HW = ['tree_pine_orange_large', 'tree_pine_yellow_large', 'tree_pine_orange_medium', 'tree_pine_yellow_medium', 'tree_dead_medium', 'pumpkin_orange', 'pumpkin_orange_jackolantern', 'pumpkin_yellow', 'pumpkin_yellow_jackolantern', 'pumpkin_orange_small', 'post_lantern', 'fence', 'bench_decorated'];
    const SP = ['basemodule_A', 'basemodule_B', 'basemodule_C', 'basemodule_D', 'lander_A', 'lander_B', 'solarpanel', 'windturbine_tall', 'rocks_A', 'rocks_B', 'cargo_A_stacked', 'spacetruck', 'spacetruck_large', 'lights', 'structure_tall', 'drill_structure'];
    const DG = ['column', 'pillar_decorated', 'barrel_large', 'barrel_small_stack', 'box_stacked', 'crates_stacked', 'chest_gold', 'keg_decorated', 'torch_lit', 'wall', 'wall_arched', 'wall_window_open', 'coin_stack_large'];
    const SETCFG = { city: { step: 12.4, bx: 15, fx: 31 }, hw: { step: 9, bx: 12, fx: 25, rnd: 1 }, sp: { step: 13, bx: 14.5, fx: 31 }, dg: { step: 10.4, bx: 12, fx: 27 } };
    const CITY = ['building_A', 'building_B', 'building_C', 'building_D', 'building_E', 'building_F', 'building_G', 'building_H', 'car_taxi', 'car_sedan', 'car_hatchback', 'car_police', 'car_stationwagon', 'streetlight', 'bush', 'bench', 'firehydrant', 'dumpster', 'watertower'];
    cnt.textContent = '⏳'; const ready = Promise.all([loadM('rogue', 'Rogue_Hooded.glb'), loadM('knight', 'Knight.glb'), loadM('mage', 'Mage.glb'), loadM('barb', 'Barbarian.glb')].concat(CITY.concat(HW, SP).map(n => loadM(n, n + '.gltf')), DG.map(n => loadM(n, n + '.glb'))));
    const cl = (k, sc, ry, yo) => { const o = A[k].scene.clone(); o.scale.setScalar(sc); o.rotation.y = ry || 0; o.position.y = yo || 0; const g = new T.Group(); g.add(o); return g; };
    const CARS = ['car_taxi', 'car_sedan', 'car_hatchback', 'car_police', 'car_stationwagon'], pick = a => a[Math.floor(R() * a.length)], pk2 = a => { const q = pick(a); return cl(q[0], q[1], q[3] || 0, q[2] || 0); };
    P.cityB = () => cl('building_' + pick('ABCDEFGH'.split('')), 6); P.cityF = () => cl('building_' + pick('ABCDEFGH'.split('')), 11.4); P.cityL = () => cl('streetlight', 5); P.cityS = () => R() < .4 ? cl(pick(CARS), 4.4) : cl(pick(['bush', 'bench', 'firehydrant', 'dumpster']), 4);
    F.block_city = () => cl(pick(CARS), 4.6, PI);
    P.hwB = () => pk2([['tree_pine_orange_large', 2.2, 1.3], ['tree_pine_yellow_large', 2.2, 1.3], ['tree_pine_orange_medium', 2.4, 1.2], ['tree_pine_yellow_medium', 2.4, 1.2]]); P.hwF = () => pk2([['tree_pine_orange_large', 3.8, 2.2], ['tree_pine_yellow_large', 3.8, 2.2]]); P.hwL = () => cl('post_lantern', 1.7, 0, 2.2);
    P.hwS = () => pk2([['pumpkin_orange', 2.2], ['pumpkin_yellow', 2.2], ['pumpkin_orange_jackolantern', 1.5], ['pumpkin_yellow_jackolantern', 1.5], ['pumpkin_orange_small', 2.6], ['fence', 1.1], ['bench_decorated', 1.6], ['tree_dead_medium', 1.7, .5]]);
    F.block_hw = () => { const g = new T.Group(), a = cl('pumpkin_orange_jackolantern', 1.6), c = cl('pumpkin_yellow_jackolantern', 1.5); a.position.z = 1.3; c.position.z = -1.3; g.add(a); g.add(c); return g; };
    P.spB = () => pk2([['structure_tall', 5], ['basemodule_A', 5.5], ['basemodule_B', 5.5], ['basemodule_C', 5.5], ['basemodule_D', 5.5], ['lander_A', 5.5], ['drill_structure', 4.5, 4]]); P.spF = () => pk2([['structure_tall', 9], ['lander_B', 9], ['basemodule_A', 9]]); P.spL = () => cl('lights', 3.2);
    P.spS = () => pk2([['rocks_A', 3], ['rocks_B', 2.5], ['cargo_A_stacked', 2.2], ['solarpanel', 4], ['windturbine_tall', 3.6, 1.8], ['lander_B', 2.6]]);
    F.block_sp = () => cl(pick(['spacetruck', 'spacetruck_large']), 4.4, PI, .44);
    P.dgB = () => cl(pick(['wall', 'wall_arched', 'wall_window_open']), 2.6); P.dgF = () => cl('pillar_decorated', 4.5); P.dgL = () => { const g = cl('column', 2.6), t = cl('torch_lit', 1.9, 0, 4.4); g.add(t); return g; };
    P.dgS = () => pk2([['barrel_large', 1.2], ['barrel_small_stack', 1.3], ['keg_decorated', 1.1], ['chest_gold', 1.4, .28], ['coin_stack_large', 1.3], ['box_stacked', .8]]);
    F.block_dg = () => cl('crates_stacked', 1.15);
    F.low_city = F.low; F.low_hw = () => cl('fence', .56); F.low_sp = () => cl('rocks_A', 1.7); F.low_dg = () => cl('chest_gold', 1.15, PI, .25);
    const BOSS = {}, BOSSN = { city: '🤖 الرُّوبُوتُ الطَّائِر!', hw: '🎃 الْقَرْعَةُ الْعِمْلَاقَة!', sp: '🛸 سَفِينَةُ الْفَضَاء!', dg: '🛢️ الْبِرْمِيلُ الطَّائِر!' };
    const bmb = (k, sc) => () => { const g = new T.Group(); g.add(cl(k, sc)); const ring = mesh(new T.RingGeometry(1, 1.25, 24), bend(new T.MeshBasicMaterial({ color: '#ff2a2a', transparent: true, opacity: .8, side: T.DoubleSide })), 0, .04, 0); ring.rotation.x = -PI / 2; g.add(ring); return g; };
    F.bomb_city = F.bomb; F.bomb_hw = bmb('pumpkin_orange', 1.7); F.bomb_sp = bmb('cargo_A_stacked', 1.3); F.bomb_dg = bmb('barrel_large', .7);
    let last = 0, bud;
    function loop(ts) { if (!alive) return; raf = requestAnimationFrame(loop); if (!root.isConnected) { quit(); return; } const dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts; if (!st.paused) update(dt); render(); }
    Promise.all([faceCanvas(opt.face), ready]).then(([f]) => {
      if (!alive) return; face = f; const SK = A[opt.skin] ? opt.skin : 'rogue'; pal = makeModel(SK, { noCape: 1 }); addFace(pal, f); bud = { root: new T.Group(), inner: new T.Group(), kind: 'none' };
[['hw', 'pumpkin_orange_jackolantern', 4.2], ['sp', 'lander_A', 4.6], ['dg', 'keg_decorated', 2.4]].forEach(q => { const o = cl(q[1], q[2]); o.visible = false; scene.add(o); BOSS[q[0]] = o; });
      scene.add(pal.root); scene.add(bud.root); [['#ff4f9a', '#c81e6e'], ['#ff9a1f', '#c85a00'], ['#e8262b', '#96101a']].forEach((c, i) => { const m = makeModel(['knight', 'mage', 'barb', 'rogue'].filter(k => k !== SK)[i]); m.root.position.set((i - 1) * LANE, 0, -(8 + i * 7)); scene.add(m.root); rivals.push({ m, d: 8 + i * 7, lane: i, x: (i - 1) * LANE, y: 0, vy: 0, ph: R() * 6, t: 1 + R() * 3 }); }); bud.root.scale.setScalar(.9); bud.root.position.set(1.6, 0, 1.5);
      resize(); cam.position.set(0, 2.4, -5.5); cam.lookAt(0, 1.9, 0);
      window.__rush = { st, act, ents, step: (n, dt) => { for (let i = 0; i < n; i++) update(dt || 1 / 60); render(); }, renderer, scene };
      raf = requestAnimationFrame(t => { last = t; loop(t); });
    });
  }
  window.RUSH = { menu, start };
})();
