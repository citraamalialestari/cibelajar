'use strict';
/* Mandarin Cifocus · Latihan, Progres, Tamanku, rencana, tes penempatan, Profil, cadangan */
/* ---------- LATIHAN ---------- */
const PRAC = [
  ['mix', 'Campuran', 'var(--lav)', 'fox', b => true], ['vocab', 'Kosakata', 'var(--mint)', 'goat', b => ['pic', 'mean', 'rev', 'mw'].includes(b.type)], ['listen', '听力', 'var(--sky)', 'mouse', b => ['listen', 'lmean', 'listenT'].includes(b.type)],
  ['read', '阅读', 'var(--peach)', 'redpanda', b => ['read', 'tf', 'qa'].includes(b.type)], ['write', '书写', 'var(--sakura)', 'silkworm', b => ['order', 'write'].includes(b.type)], ['tone', 'Nada', 'var(--sky)', 'frog', b => b.type === 'tone'],
  ['pinyin', 'Pinyin', 'var(--mint)', 'butterfly', b => ['hz2py', 'py2hz', 'dict'].includes(b.type)], ['grammar', 'Tata bahasa', 'var(--lav)', 'cat', b => ['fill', 'err', 'mw'].includes(b.type)]
];
R.practice = v => {
  const lvS = LS.get('pracLv', +CFG.target || 1); const lanN = Object.values(LS.get('lan', {})).filter(x => !x.lit).length;
  v.innerHTML = pageHead(t('Latihan'), t('Bank {n} soal. Soal tidak berulang sampai semuanya keluar.', { n: bankCount().toLocaleString(locale()) }), tt({ size: 110, eyes: 'happy', props: ['headband'] }), 'var(--sakura)') + `
  <div class="row scroll">${[1, 2, 3].map(n => `<button class="chip ${n === lvS ? 'on' : ''}" data-lv="${n}">${t('Sampai')} HSK ${n}</button>`).join('')}</div>
  <div class="grid" style="margin-top:12px">${PRAC.map(p => `<button class="tile" style="--tc:${p[2]}" data-p="${p[0]}"><b>${esc(t(p[1]))}</b><span>${t('10 soal')}</span>${friend(p[3], 52)}</button>`).join('')}</div>
  <div class="grid" style="margin-top:12px">
   <a class="card c-peach" href="#/review" style="text-decoration:none;color:inherit"><h3>${t('Lentera kesalahan')}</h3><p class="small">${t('{n} lentera belum menyala', { n: lanN })}</p></a>
   <a class="card c-lav" href="#/daily" style="text-decoration:none;color:inherit"><h3>${t('Tantangan harian')}</h3><p class="small">${LS.get('dailyDone', '') === dkey() ? t('Sudah selesai hari ini') : t('10 soal, sama untuk hari ini')}</p></a>
   <a class="card c-mint" href="#/placement" style="text-decoration:none;color:inherit"><h3>${t('Tes penempatan')}</h3><p class="small">${t('±30 soal untuk menentukan level')}</p></a>
  </div>
  <div class="sec"><h2>${t('Generator tanpa batas')}</h2></div>
  <div class="row">${['num', 'money', 'time', 'date', 'phone', 'tonegen'].map(k => `<button class="chip" data-g="${k}">${esc(t(TYPE_NAME[k]))}</button>`).join('')}</div>
  <div class="sec"><h2>${t('Pilih jenis soal')}</h2></div>
  <div class="row">${WTYPES.concat(['err', 'read', 'listenT']).map(k => `<button class="chip" data-ty="${k}">${esc(t(TYPE_NAME[k]))}</button>`).join('')}</div>`;
  $$('[data-lv]', v).forEach(b => b.onclick = () => { LS.set('pracLv', +b.dataset.lv); R.practice(v); });
  const start = (title, f) => need('txt').then(() => { BANK = null; runSession(v, { title, qs: draw(10, b => b.lv <= lvS && f(b)), again: { fn: () => start(title, f), back: 'practice' } }); });
  $$('[data-p]', v).forEach(b => b.onclick = () => { const p = PRAC.find(x => x[0] === b.dataset.p); start(t(p[1]), p[4]); });
  $$('[data-ty]', v).forEach(b => b.onclick = () => start(t(TYPE_NAME[b.dataset.ty]), x => x.type === b.dataset.ty));
  $$('[data-g]', v).forEach(b => b.onclick = () => { const k = b.dataset.g; const run = () => runSession(v, { title: t(TYPE_NAME[k]), qs: Array.from({ length: 10 }, () => genQ(k)), again: { fn: run, back: 'practice' } }); run(); });
};
R.daily = v => need('txt').then(() => { BANK = null; const rnd = seeded(+dkey().replace(/-/g, '') * 7); const pool = bank().filter(b => b.lv <= (+CFG.target || 1)); const qs = sshuffle(pool, rnd).slice(0, 14).map(build).filter(Boolean).slice(0, 10);
  runSession(v, { title: t('Tantangan harian'), qs, onDone: () => LS.set('dailyDone', dkey()), again: { fn: () => go('home'), back: 'home' } }); });
R.review = v => {
  const lan = LS.get('lan', {}); const es = Object.entries(lan).sort((a, b) => (a[1].lit - b[1].lit) || b[1].n - a[1].n);
  const dark = es.filter(x => !x[1].lit);
  v.innerHTML = pageHead(t('Lentera kesalahan'), t('Setiap kesalahan menjadi lentera. Jawab benar dua kali dan lenteranya menyala.'), scene('lantern', 110), 'var(--peach)') + `
   <div class="row"><button class="btn" data-go ${dark.length ? '' : 'disabled'}>${IC.play} ${t('Ulangi {n} lentera', { n: Math.min(10, dark.length) })}</button></div>
   <div class="row" style="margin-top:12px">${es.slice(0, 60).map(([k, x]) => { const w = x.w ? WK(x.w) : null; return `<div class="lan">${lanternSvg(x.lit)}<span class="zh">${w ? esc(w.h) : '·'}</span></div>`; }).join('') || `<div class="card c-peach daycard" style="width:100%">${scene('lantern', 84)}<p style="margin:0">${t('Belum ada lentera. Kesalahan nanti muncul di sini, dan itu wajar.')}</p></div>`}</div>
   <a class="btn soft" href="#/journal" style="margin-top:12px">${t('Buka jurnal kesalahan')}</a>`;
  const b = $('[data-go]', v); if (b) b.onclick = () => need('txt').then(() => { const qs = []; dark.slice(0, 14).forEach(([k, x]) => { const bk = bank().find(y => y.key === x.k); const q = bk ? build(bk) : null; if (q) qs.push(q); }); runSession(v, { title: t('Lentera kesalahan'), qs: qs.slice(0, 10), again: { fn: () => R.review(v), back: 'review' } }); });
};
const lanternSvg = lit => `<svg viewBox="0 0 40 52" width="40" height="52" aria-hidden="true"><path d="M20 2v6" stroke="#4E4870" stroke-width="2"/><rect x="12" y="7" width="16" height="4" rx="2" fill="#AFA1E2"/><ellipse cx="20" cy="27" rx="15" ry="16" fill="${lit ? '#F9D9E3' : '#D9D5E6'}" stroke="#4E4870" stroke-width="2.4"/>${lit ? '<ellipse cx="20" cy="27" rx="7" ry="9" fill="#FFF4F8"/>' : ''}<path d="M10 27h20M20 11v32" stroke="#4E4870" stroke-width="1.4" opacity=".4"/><rect x="13" y="42" width="14" height="4" rx="2" fill="#AFA1E2"/></svg>`;
R.journal = v => {
  const lan = LS.get('lan', {}); const es = Object.entries(lan).sort((a, b) => (b[1].last || b[1].d || '').localeCompare(a[1].last || a[1].d || ''));
  v.innerHTML = pageHead(t('Jurnal kesalahan'), t('Tulis kenapa salah. Menulis alasannya membantu ingatan.'), friend('hedgehog', 90), 'var(--peach)') +
   (es.length ? es.slice(0, 120).map(([k, x]) => { const w = x.w ? WK(x.w) : null; return `<div class="card" style="margin:10px 0"><div class="row">${lanternSvg(x.lit)}${w ? hz(w.h, w.p, 'big') : ''}<div class="sp"><b>${w ? esc(mean(w)) : esc(t(TYPE_NAME[(x.k || '').split(':')[0]] || ''))}</b><div class="tiny mute">${esc(x.last || x.d)} · ${t('salah {n}×', { n: x.n })}${x.lit ? ' · ' + t('menyala') : ''}</div></div></div><p class="small">${esc(x.why || '')}</p><label class="small">${t('Kenapa salah?')}<textarea rows="2" data-k="${esc(k)}">${esc(x.note || '')}</textarea></label></div>`; }).join('') : `<div class="card">${t('Belum ada catatan.')}</div>`);
  $$('textarea[data-k]', v).forEach(ta => ta.onchange = () => { const l = LS.get('lan', {}); if (l[ta.dataset.k]) { l[ta.dataset.k].note = ta.value; LS.set('lan', l); toast(t('Tersimpan.')); } });
};

/* ---------- LENCANA ---------- */
const BADGES = [
  ['first', 'Langkah pertama', 'Jawab 1 soal', 'turtle', () => ST.n >= 1], ['q100', '100 soal', 'Jawab 100 soal', 'koi', () => ST.n >= 100], ['q500', '500 soal', 'Jawab 500 soal', 'cat', () => ST.n >= 500], ['q1000', '1.000 soal', 'Jawab 1.000 soal', 'dragon', () => ST.n >= 1000],
  ['les1', 'Teratai pertama', 'Selesaikan 1 pelajaran', 'frog', () => Object.keys(lesDone()).length >= 1], ['les20', '20 teratai', 'Selesaikan 20 pelajaran', 'butterfly', () => Object.keys(lesDone()).length >= 20], ['lesAll', 'Kolam penuh', 'Selesaikan semua pelajaran', 'elephant', () => Object.keys(lesDone()).length >= D.LES.length],
  ['s3', '3 hari beruntun', '3 hari belajar berturut-turut', 'deer', () => streak() >= 3], ['s7', 'Seminggu penuh', '7 hari beruntun', 'redpanda', () => streak() >= 7], ['s30', 'Bulan purnama', '30 hari beruntun', 'otter', () => streak() >= 30],
  ['story', 'Teman perjalanan', 'Selesaikan semua bab cerita', 'goat', () => D.STORY && Object.keys(LS.get('storyStars', {})).length >= D.STORY.length], ['sim', 'Siap ujian', 'Selesaikan 1 simulasi', 'monkey', () => LS.get('simh', []).length >= 1],
  ['game5', 'Pemain Arena', 'Main 5 permainan', 'fox', () => (LS.get('games', {}).n || 0) >= 5], ['words300', '300 kata', 'Kenali 300 kata', 'silkworm', () => LS.get('known', []).length >= 300], ['lan10', 'Penyala lentera', 'Nyalakan 10 lentera', 'hedgehog', () => Object.values(LS.get('lan', {})).filter(x => x.lit).length >= 10], ['xp1000', '1.000 XP', 'Kumpulkan 1.000 XP', 'mouse', () => ST.xp >= 1000]
];
const badgesGot = () => BADGES.filter(b => { try { return b[4](); } catch (e) { return false; } });

/* ---------- PROGRES ---------- */
R.progress = v => {
  const d = new Date(); const days = new Set(LS.get('days', [])); const sims = LS.get('simh', []); const known = LS.get('known', []);
  const chars = uniq(known.flatMap(h => [...h]).filter(c => HAN.test(c)));
  const pct = x => x && x.n ? Math.round(x.c / x.n * 100) : 0;
  const heat = []; const start = new Date(d); start.setDate(d.getDate() - 83);
  for (let i = 0; i < 84; i++) { const x = new Date(start); x.setDate(start.getDate() + i); const k = dkey(x); const n = (ST.day[k] || {}).n || 0; heat.push(`<i class="${n ? 'l' + Math.min(4, 1 + (n / 15 | 0)) : ''}" title="${k}: ${n}"></i>`); }
  const last14 = Array.from({ length: 14 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() - 13 + i); return (ST.day[dkey(x)] || {}).xp || 0; }); const mx = Math.max(10, ...last14);
  v.innerHTML = pageHead(t('Progres'), t('Level {l} · {x} XP', { l: level(ST.xp), x: ST.xp }), moon(Math.min(1, days.size / 30) || .04, 100), 'var(--sky)') + `
  <div class="cloudb" style="margin-top:22px"><div><b>${pct(ST)}%</b><span>${t('akurasi')}</span></div><div><b>${ST.n}</b><span>${t('soal')}</span></div><div><b>${chars.length}</b><span>${t('aksara dikuasai')}</span></div></div>
  <div class="grid" style="margin-top:16px"><a class="tile" href="#/garden" style="--tc:var(--mint)"><b>${t('Tamanku')}</b><span>${t('bambu, teratai, bulan, lentera')}</span>${friend('frog', 50)}</a><a class="tile" href="#/plan" style="--tc:var(--lav)"><b>${t('Rencana belajar')}</b><span>${CFG.weeks} ${t('minggu')}</span>${friend('turtle', 50)}</a><a class="tile" href="#/journal" style="--tc:var(--peach)"><b>${t('Jurnal kesalahan')}</b><span>${Object.keys(LS.get('lan', {})).length}</span>${friend('hedgehog', 50)}</a></div>
  <div class="sec"><h2>${t('Akurasi per keterampilan')}</h2></div>
  <div class="card bars">${Object.keys(SKILL_NAME).map(k => `<div class="r"><span>${esc(t(SKILL_NAME[k]))}</span><span class="t"><i style="width:${pct(ST.sk[k])}%"></i></span><span>${ST.sk[k] ? pct(ST.sk[k]) + '%' : '–'}</span></div>`).join('')}</div>
  <div class="sec"><h2>${t('Akurasi per nada')}</h2></div>
  <div class="card bars">${[1, 2, 3, 4, 0].map(n => `<div class="r"><span class="t${n}" style="font-weight:800">${n ? t('Nada') + ' ' + n + ' ' + PY.add('a', n) : t('Netral')}</span><span class="t"><i style="width:${pct(ST.tone[n])}%"></i></span><span>${ST.tone[n] ? pct(ST.tone[n]) + '%' : '–'}</span></div>`).join('')}</div>
  <div class="sec"><h2>${t('Akurasi per topik')}</h2></div>
  <div class="card bars">${Object.entries(ST.topic).sort((a, b) => b[1].n - a[1].n).slice(0, 12).map(([k, x]) => { const l = lesById(k); return `<div class="r"><span>${esc(l ? L({ id: l.t[0], en: l.t[1] }) : k)}</span><span class="t"><i style="width:${pct(x)}%"></i></span><span>${pct(x)}%</span></div>`; }).join('') || `<p class="small">${t('Belum ada data.')}</p>`}</div>
  <div class="sec"><h2>${t('XP 14 hari terakhir')}</h2></div>
  <div class="card"><div class="cols">${last14.map(x => `<i style="height:${x / mx * 100}%" title="${x}"></i>`).join('')}</div></div>
  <div class="sec"><h2>${t('Aktivitas 12 minggu')}</h2></div>
  <div class="card"><div class="heat" style="grid-template-columns:repeat(12,1fr);grid-auto-flow:column;grid-template-rows:repeat(7,1fr)">${heat.join('')}</div></div>
  <div class="sec"><h2>${t('Riwayat simulasi')}</h2></div>
  <div class="card">${sims.length ? `<table><tr><th>${t('Tanggal')}</th><th>${t('Paket')}</th><th>${t('Skor')}</th><th></th></tr>${sims.slice(-12).reverse().map(s => `<tr><td>${esc(s.d)}</td><td>HSK ${s.lv} · ${s.ver} · ${esc(s.p)}</td><td>${s.sc}/${s.max}</td><td>${s.pass ? `<span class="v">${t('perkiraan lulus')}</span>` : `<span class="x">${t('perlu latihan')}</span>`}</td></tr>`).join('')}</table>` : `<p class="small">${t('Belum ada simulasi.')}</p>`}</div>
  <div class="sec"><h2>${t('Lencana')}</h2></div>
  <div class="grid">${BADGES.map(b => { const got = badgesGot().includes(b); return `<div class="card ${got ? 'c-lav' : ''}" style="${got ? '' : 'opacity:.55'}"><div class="row">${friend(b[3], 46)}<div class="sp"><b>${esc(t(b[1]))}</b><div class="tiny">${esc(t(b[2]))}</div></div>${got ? '' : IC.lock.replace('<svg', '<svg width="20" height="20"')}</div></div>`; }).join('')}</div>
  <div class="sec"><h2>${t('Cadangan data')}</h2></div>
  <div class="card"><p class="small">${t('Data hanya tersimpan di perangkat ini. Buat cadangan berkala.')}</p><div class="row"><button class="btn" data-bk>${t('Unduh cadangan')}</button><label class="btn ghost">${t('Pulihkan dari file')}<input type="file" accept=".json,application/json" hidden data-rs></label></div></div>`;
  $('[data-bk]', v).onclick = backup; $('[data-rs]', v).onchange = e => restore(e.target.files[0]);
};
function backup() { const o = { app: 'mandarin-cifocus', v: 1, at: new Date().toISOString(), data: {} }; LS.keys().forEach(k => { o.data[k] = localStorage.getItem(k); }); const b = new Blob([JSON.stringify(o)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mandarin-cifocus-' + dkey() + '.json'; document.body.append(a); a.click(); a.remove(); toast(t('Cadangan diunduh.')); }
function restore(f) { if (!f) return; const r = new FileReader(); r.onload = () => { try { const o = JSON.parse(r.result); if (o.app !== 'mandarin-cifocus' || !o.data) throw 0; Object.entries(o.data).forEach(([k, v]) => { if (k.startsWith(PRE)) localStorage.setItem(k, v); }); toast(t('Data dipulihkan. Memuat ulang…')); setTimeout(() => location.reload(), 900); } catch (e) { toast(t('File cadangan tidak dikenali.')); } }; r.readAsText(f); }

/* ---------- TAMANKU ---------- */
R.garden = v => {
  const bamboo = Math.min(28, ST.n / 25 | 0), lotus = Math.min(24, Object.keys(lesDone()).length), days = LS.get('days', []).length, lan = Object.values(LS.get('lan', {})); const got = badgesGot();
  const W2 = 400, H2 = 260; const night = document.documentElement.dataset.theme === 'dark';
  let s = `<rect width="${W2}" height="${H2}" fill="${night ? '#2A2657' : '#E4F1FD'}"/><rect y="96" width="${W2}" height="164" fill="${night ? '#3A3474' : '#EFE9FD'}"/>`;
  s += `<path d="M0 140 Q80 104 160 132 Q240 100 320 128 Q370 112 400 120 V260 H0Z" fill="${night ? '#4A4392' : '#D8CCF7'}"/><path d="M0 182 Q100 166 200 178 Q300 164 400 176 V260 H0Z" fill="${night ? '#3F6E79' : '#BDE8D2'}"/>`;
  s += `<g transform="translate(296 12) scale(1.6)">${moon(Math.max(.06, Math.min(1, days / 30)), 52).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`;
  s += `<g class="drift1"><path transform="translate(40 30) scale(.8)" d="M0 22 q0 -13 15 -13 q4 -11 18 -9 q9 -9 22 0 q15 -2 15 13 q11 2 9 11 h-74 q-8 0 -5 -2z" fill="#fff" opacity="${night ? .3 : .95}"/></g>`;
  for (let i = 0; i < Math.max(1, bamboo); i++) { const x = 14 + (i % 14) * 11 + (i >= 14 ? 6 : 0), h = bamboo ? 56 + (i * 37 % 54) : 18; s += `<g class="sway ${i % 2 ? 'b' : ''}"><path d="M${x} 196 V${196 - h}" stroke="#72C3A0" stroke-width="6" stroke-linecap="round"/><path d="M${x} ${196 - h + 12} q10 -7 15 -1 q-8 4 -15 1z" fill="#86D2B0"/></g>`; }
  s += `<ellipse cx="270" cy="224" rx="124" ry="28" fill="${night ? '#5A6FB5' : '#AFD3F7'}"/><ellipse cx="270" cy="222" rx="104" ry="18" fill="${night ? '#7487C8' : '#CFE4FA'}" opacity=".7"/><g class="koi"><path d="M190 228 q10 -7 22 0 q-10 7 -22 0z" fill="#fff" stroke="#3F3866" stroke-width="1.4"/><path d="M212 228 l7 -5 v10z" fill="#F9C3AE" stroke="#3F3866" stroke-width="1.2"/></g>`;
  for (let i = 0; i < lotus; i++) { const x = 176 + (i % 8) * 25, y = 212 + (i / 8 | 0) * 11; s += `<ellipse cx="${x}" cy="${y + 5}" rx="10" ry="4" fill="#86D2B0"/><path d="M${x} ${y + 3} q-5 -8 0 -12 q5 4 0 12z M${x} ${y + 3} q-9 -1 -9 -8 q8 0 9 8z M${x} ${y + 3} q9 -1 9 -8 q-8 0 -9 8z" fill="#F5B5CB" stroke="#3F3866" stroke-width="1"/>`; }
  if (!lotus) s += `<ellipse cx="270" cy="226" rx="12" ry="4.5" fill="#86D2B0"/>`;
  lan.slice(0, 12).forEach((x, i) => { s += `<g transform="translate(${20 + i * 30} 4) scale(.6)">${lanternSvg(x.lit).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`; });
  v.innerHTML = pageHead(t('Tamanku'), t('Tamanmu tumbuh dari setiap usaha kecil.'), tt({ size: 100, eyes: 'happy', props: ['plum'] }), 'var(--mint)') + `
   <div class="hero" style="margin:0;height:auto;min-height:0;border-radius:28px"><svg class="garden" style="position:static;height:auto" viewBox="0 0 ${W2} ${H2}" width="100%" role="img" aria-label="${esc(t('Tamanku'))}">${s}</svg></div>
   <div class="row" style="margin-top:8px">${got.map(b => friend(b[3], 54)).join('')}</div>
   <div class="card" style="margin-top:12px"><p>${t('{n} bambu dari soal yang dijawab (1 per 25 soal)', { n: bamboo })}</p><p>${t('{n} teratai dari pelajaran yang selesai', { n: lotus })}</p><p>${t('Bulan terisi dari {n} hari belajar', { n: days })}</p><p>${t('{n} teman hewan dari lencana', { n: got.length })}</p><p>${t('{a} lentera, {b} sudah menyala', { a: lan.length, b: lan.filter(x => x.lit).length })}</p></div>`;
};

/* ---------- RENCANA BELAJAR ---------- */
function planItems(dayIx) {
  const ls = lesAll().filter(l => l.lv <= (+CFG.target || 1)); const per = Math.max(1, Math.ceil(ls.length / (CFG.weeks * 6)));
  const out = []; const wd = dayIx % 7;
  if (wd === 6) { out.push({ t: t('Hari santai: ulangi lentera kesalahan'), r: '#/review' }); if ((dayIx / 7 | 0) % 2 === 1) out.push({ t: t('Simulasi HSK {n}', { n: CFG.target || 1 }), r: '#/sim' }); return out; }
  const li = (dayIx - (dayIx / 7 | 0)) * per; for (let i = 0; i < per; i++) { const l = ls[(li + i) % ls.length]; out.push({ t: t('Pelajaran') + ': ' + L({ id: l.t[0], en: l.t[1] }), r: '#/lesson/' + l.id }); }
  out.push({ t: t('Latihan 10 soal'), r: '#/practice' });
  out.push(wd % 2 ? { t: t('Satu teks 听力'), r: '#/listen' } : { t: t('Satu teks 阅读'), r: '#/read' });
  if (wd === 2 || wd === 5) out.push({ t: t('Satu bab cerita'), r: '#/story' });
  return out;
}
function planStart() { if (!CFG.planStart) { CFG.planStart = dkey(); saveCfg(); } return new Date(CFG.planStart + 'T00:00:00'); }
function planToday() { const s = planStart(); const day = Math.max(0, Math.floor((new Date().setHours(0, 0, 0, 0) - s) / 864e5)); const done = (LS.get('planDone', {})[day]) || []; return { day, items: planItems(day), done }; }
function togglePlan(day, i, on) { const o = LS.get('planDone', {}); const a = new Set(o[day] || []); on ? a.add(i) : a.delete(i); o[day] = [...a]; LS.set('planDone', o); }
R.plan = v => {
  const p = planToday(); const s = planStart(); const total = CFG.weeks * 7; const pd = LS.get('planDone', {});
  v.innerHTML = pageHead(t('Rencana belajar'), t('Hari ke-{d} dari {t}', { d: p.day + 1, t: total }), friend('turtle', 96), 'var(--lav)') + `
   <div class="row scroll">${[4, 8, 12, 24].map(n => `<button class="chip ${+CFG.weeks === n ? 'on' : ''}" data-w="${n}">${n} ${t('minggu')}</button>`).join('')}</div>
   <p class="small">${t('Mulai')}: ${esc(CFG.planStart)} · ${t('target')}: HSK ${CFG.target || 1}${CFG.examDate ? ' · ' + t('ujian') + ': ' + esc(CFG.examDate) : ''} <button class="chip" data-rs>${t('Mulai ulang hari ini')}</button></p>
   ${Array.from({ length: Math.min(total - p.day, 14) }, (_, k) => { const day = p.day + k; const dt = new Date(s); dt.setDate(s.getDate() + day); const it = planItems(day); const dn = pd[day] || [];
     return `<div class="card" style="margin:10px 0"><b>${k === 0 ? t('Hari ini') : dt.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'short' })}</b>${it.map((x, i) => `<label class="row" style="padding:5px 0"><input type="checkbox" data-d="${day}" data-i="${i}" ${dn.includes(i) ? 'checked' : ''}><a class="sp" href="${x.r}" style="color:inherit">${esc(x.t)}</a></label>`).join('')}</div>`; }).join('')}`;
  $$('[data-w]', v).forEach(b => b.onclick = () => { CFG.weeks = +b.dataset.w; saveCfg(); R.plan(v); });
  $('[data-rs]', v).onclick = () => { CFG.planStart = dkey(); saveCfg(); LS.set('planDone', {}); R.plan(v); };
  $$('[data-d]', v).forEach(c => c.onchange = () => togglePlan(+c.dataset.d, +c.dataset.i, c.checked));
};

/* ---------- TES PENEMPATAN ---------- */
R.placement = v => {
  v.innerHTML = pageHead(t('Tes penempatan'), t('Sekitar 30 soal campuran HSK 1–3. Tidak perlu menebak: pilih “Tidak tahu” kalau ragu.'), tt({ size: 100, eyes: 'open', props: ['magnifier'] }), 'var(--mint)') + `
   <div class="card"><button class="btn wide" data-st>${IC.play} ${t('Mulai tes')}</button><button class="btn ghost wide" style="margin-top:10px" data-beg>${t('Saya benar-benar pemula')}</button></div>`;
  $('[data-beg]', v).onclick = () => { CFG.target = 1; saveCfg(); toast(t('Mulai dari bambu pertama: nada dan pinyin.')); go('lesson/py1'); };
  $('[data-st]', v).onclick = () => need('txt').then(() => { BANK = null; const qs = []; [1, 2, 3].forEach(n => qs.push(...draw(10, b => b.lv === n && ['mean', 'listen', 'fill', 'py2hz', 'read', 'listenT', 'err'].includes(b.type)))); qs.forEach(q => { if (q.opts && q.opts.length > 2) q.opts.push({ v: 'idk', h: t('Tidak tahu'), ok: false }); });
    runSession(v, { title: t('Tes penempatan'), qs, onDone: r => { const by = [1, 2, 3].map(n => { const a = r.log.filter(x => x.q.lv === n); return a.length ? a.filter(x => x.ok).length / a.length : 0; }); const lvR = by[2] >= .7 ? 3 : by[1] >= .7 ? 3 : by[0] >= .7 ? 2 : 1; CFG.target = lvR; saveCfg(); LS.set('placement', { d: dkey(), by, lv: lvR }); setTimeout(() => toast(t('Saran target: HSK {n}', { n: lvR })), 600); }, again: { fn: () => R.placement(v), back: 'home' } }); });
};

/* ---------- PROFIL ---------- */
const AVATARS = ['rabbit', 'tt-reading', 'tt-tea', 'tt-kite', 'tt-dance', 'tt-umbrella', 'turtle', 'koi', 'cat', 'redpanda', 'deer', 'frog', 'butterfly', 'dragon', 'goat', 'monkey', 'mouse', 'elephant', 'hedgehog', 'fox', 'otter'];
R.profile = v => {
  const vs = SP.all; const ph = LS.get('photo', '');
  const sel = (k, opts) => `<select data-c="${k}">${opts.map(([val, lab]) => `<option value="${esc(val)}" ${String(CFG[k]) === String(val) ? 'selected' : ''}>${esc(lab)}</option>`).join('')}</select>`;
  const partial = CFG.lang !== 'id' && CFG.lang !== 'en';
  v.innerHTML = pageHead(t('Profil'), esc(CFG.name || t('Teman taman bulan')), `<div class="avatar" style="position:static;width:96px;height:96px">${avatarHtml(96)}</div>`, 'var(--sakura)') + `
  <div class="card"><label>${t('Nama panggilan')}<input data-c="name" value="${esc(CFG.name)}" maxlength="24"></label>
   <p style="margin-top:12px"><b>${t('Foto profil')}</b> <span class="tiny mute">${t('hanya disimpan di perangkat ini')}</span></p>
   <div class="row"><label class="btn soft">${t('Pilih foto')}<input type="file" accept="image/*" hidden data-ph></label>${ph ? `<button class="btn ghost" data-rmph>${t('Hapus foto')}</button>` : ''}</div>
   <p style="margin-top:12px"><b>${t('Atau pilih kartun')}</b></p>
   <div class="row">${AVATARS.map(a => `<button class="avbtn" data-av="${a}" aria-label="${esc(a)}" style="width:58px;height:58px;border-radius:50%;background:var(--card);border:3px solid ${CFG.avatar === a && !ph ? 'var(--acc)' : 'var(--line)'};overflow:hidden;display:grid;place-items:center">${a === 'rabbit' ? ttHead(50) : a.startsWith('tt-') ? tt(Object.assign({}, SCN[a.slice(3)], { size: 50, vb: '-6 -44 212 212' })) : `<svg viewBox="-10 -8 140 120" width="48" height="42">${F[a]}</svg>`}</button>`).join('')}</div></div>
  <div class="card" style="margin-top:12px"><h3>${t('Belajar')}</h3>
   <label>${t('Target HSK')}${sel('target', [[1, 'HSK 1'], [2, 'HSK 2'], [3, 'HSK 3']])}</label>
   <label>${t('Tanggal ujian')}<input type="date" data-c="examDate" value="${esc(CFG.examDate)}"></label>
   <label>${t('Target XP harian')}${sel('xpGoal', [[30, '30'], [50, '50'], [100, '100'], [200, '200']])}</label>
   <label>${t('Format HSK')}${sel('hskVer', [['3', 'HSK 3.0 (' + t('berlaku sejak 13 Des 2026') + ')'], ['2', 'HSK 2.0 (' + t('format lama') + ')']])}</label></div>
  <div class="card" style="margin-top:12px"><h3>${t('Tampilan')}</h3>
   <label>${t('Bahasa')}${sel('lang', Object.entries(LANGS))}</label>${partial ? `<p class="tiny note">${t('Menu dan petunjuk sudah diterjemahkan. Arti kata dan penjelasan materi tampil dalam bahasa Inggris untuk bahasa ini.')}</p>` : ''}
   <label>${t('Pinyin')}${sel('py', [['always', t('Selalu tampil')], ['tap', t('Tampil saat diketuk')], ['hidden', t('Disembunyikan')]])}</label>
   <label class="row" style="margin:8px 0"><input type="checkbox" data-b="tone" ${CFG.tone ? 'checked' : ''}> ${t('Warna nada')} <span class="t1">ā</span> <span class="t2">á</span> <span class="t3">ǎ</span> <span class="t4">à</span> <span class="t0">a</span></label>
   <label class="row" style="margin:8px 0"><input type="checkbox" data-b="trad" ${CFG.trad ? 'checked' : ''}> ${t('Tampilkan aksara tradisional sebagai info tambahan')}</label>
   <label>${t('Tema')}${sel('theme', [['auto', t('Ikuti sistem')], ['light', t('Terang')], ['dark', t('Gelap')]])}</label></div>
  <div class="card" style="margin-top:12px"><h3>${t('Suara')}</h3>
   <label>${t('Suara Mandarin')}<select data-c="voice"><option value="">${t('Otomatis (terbaik)')}</option>${vs.map(x => `<option value="${esc(x.voiceURI)}" ${CFG.voice === x.voiceURI ? 'selected' : ''}>${esc(x.name)} · ${/tw|hant/i.test(x.lang) ? t('logat Taiwan') : 'zh-CN'}</option>`).join('')}</select></label>
   <p class="small">${voiceState() === 'ok' ? '' : voiceState() === 'twonly' ? t('Hanya suara logat Taiwan yang tersedia.') : t('Suara Mandarin belum ditemukan.')}</p>
   <label>${t('Kecepatan')}${sel('rate', [['normal', t('Normal')], ['slow', t('Pelan')]])}</label>
   <label class="row" style="margin:8px 0"><input type="checkbox" data-b="sfx" ${CFG.sfx ? 'checked' : ''}> ${t('Efek suara lembut')}</label>
   <label class="row" style="margin:8px 0"><input type="checkbox" data-b="ambient" ${CFG.ambient ? 'checked' : ''}> ${t('Suasana taman malam (suara latar)')}</label>
   <div class="row"><button class="btn soft" data-say="你好，我是团团。">${IC.vol} ${t('Tes suara')}</button></div>
   <details style="margin-top:10px"><summary><b>${t('Cara mengunduh suara Mandarin di iPhone')}</b></summary><ol class="small"><li>${t('Buka Pengaturan → Aksesibilitas → Konten Lisan → Suara.')}</li><li>${t('Pilih Mandarin (Tiongkok Daratan).')}</li><li>${t('Unduh Tingting, Li-mu, atau Yu-shu. Versi “Ditingkatkan/Premium” lebih jernih.')}</li><li>${t('Tutup aplikasi ini sepenuhnya, lalu buka lagi.')}</li></ol></details></div>
  <div class="card" style="margin-top:12px"><h3>${t('Data')}</h3><div class="row"><button class="btn" data-bk>${t('Unduh cadangan')}</button><label class="btn ghost">${t('Pulihkan dari file')}<input type="file" accept=".json,application/json" hidden data-rs></label></div>
   <p class="small" style="margin-top:10px">${t('Tombol di bawah hanya menghapus data aplikasi ini (awalan mcf_). Aplikasi lain di alamat yang sama tidak tersentuh.')}</p><button class="btn ghost" data-del style="color:var(--no)">${t('Hapus data aplikasi ini')}</button></div>
  <p class="tiny mute" style="margin-top:14px">${t('Mandarin Cifocus tidak berafiliasi dengan penyelenggara HSK. Tanpa akun, tanpa pelacak; semua data tetap di perangkatmu.')}</p>`;
  $$('[data-c]', v).forEach(i => i.onchange = () => { const k = i.dataset.c; CFG[k] = ['target', 'xpGoal'].includes(k) ? +i.value : i.value; saveCfg(); applyCfg(); if (['lang', 'py', 'theme'].includes(k)) { needUI().then(() => { buildTabs(); R.profile(v); }); } });
  $$('[data-b]', v).forEach(i => i.onchange = () => { CFG[i.dataset.b] = i.checked; saveCfg(); applyCfg(); if (i.dataset.b === 'ambient') ambient(i.checked); if (i.dataset.b === 'tone' || i.dataset.b === 'trad') R.profile(v); });
  $$('[data-av]', v).forEach(b => b.onclick = () => { CFG.avatar = b.dataset.av; LS.del('photo'); saveCfg(); R.profile(v); });
  $('[data-ph]', v).onchange = e => cropPhoto(e.target.files[0], () => R.profile(v));
  const rm = $('[data-rmph]', v); if (rm) rm.onclick = () => { LS.del('photo'); R.profile(v); };
  $('[data-bk]', v).onclick = backup; $('[data-rs]', v).onchange = e => restore(e.target.files[0]);
  $('[data-del]', v).onclick = () => { if (!confirm(t('Hapus semua data Mandarin Cifocus di perangkat ini? Progres tidak bisa kembali kecuali kamu punya cadangan.'))) return; LS.keys().forEach(k => localStorage.removeItem(k)); LS.set('ver', 1); location.reload(); };
};
function cropPhoto(f, done) { if (!f) return; const img = new Image(); const url = URL.createObjectURL(f); img.onload = () => { const s = Math.min(img.width, img.height); const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256); URL.revokeObjectURL(url); if (LS.set('photo', c.toDataURL('image/jpeg', .82))) toast(t('Foto disimpan di perangkat ini.')); done(); }; img.onerror = () => toast(t('Foto tidak bisa dibaca.')); img.src = url; }
