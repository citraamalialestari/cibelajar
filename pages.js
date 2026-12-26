'use strict';
/* Mandarin Cifocus · halaman belajar: Beranda, Belajar, pelajaran, kosakata, pinyin, aksara, bacaan, audio, cerita, berbicara, menulis, hari ujian, lab */
const TRK = {
  py: { n: 'Pinyin & nada', z: '拼音', c: 'var(--sakura)', fr: 'frog' }, hz: { n: 'Aksara & goresan', z: '汉字', c: 'var(--lav)', fr: 'dragon' },
  h1: { n: 'Tata bahasa HSK 1', z: '语法', c: 'var(--orchid)', fr: 'cat' }, h2: { n: 'Tata bahasa HSK 2', z: '语法', c: 'var(--orchid)', fr: 'koi' }, h3: { n: 'Tata bahasa HSK 3', z: '语法', c: 'var(--orchid)', fr: 'elephant' },
  sk: { n: 'Keterampilan ujian', z: '技能', c: 'var(--sky)', fr: 'mouse' }, bd: { n: 'Budaya', z: '文化', c: 'var(--peach)', fr: 'redpanda' }, ex: { n: 'Hari ujian', z: '考试', c: 'var(--aqua)', fr: 'turtle' }
};
const TORD = ['py', 'hz', 'h1', 'sk', 'bd', 'h2', 'h3', 'ex'];
const lesAll = () => TORD.flatMap(k => D.LES.filter(l => l.tr === k));
const lesById = id => D.LES.find(l => l.id === id);
const lesDone = () => LS.get('les', {});
function markLesson(id) { const d = lesDone(); if (!d[id]) { d[id] = dkey(); LS.set('les', d); today().les++; saveST(); addXP(20); } }
const nextLesson = () => { const d = lesDone(); const lv = +CFG.target || 1; return lesAll().filter(l => l.lv <= lv).find(l => !d[l.id]) || lesAll().find(l => !d[l.id]) || lesAll()[0]; };
const greet = () => ({ pagi: 'Selamat pagi', siang: 'Selamat siang', sore: 'Selamat sore', malam: 'Selamat malam' })[timeOfDay()];
const greetZh = () => ({ pagi: ['早上好', 'zǎoshang hǎo'], siang: ['中午好', 'zhōngwǔ hǎo'], sore: ['下午好', 'xiàwǔ hǎo'], malam: ['晚上好', 'wǎnshang hǎo'] })[timeOfDay()];
function avatarHtml(size = 54) { const ph = LS.get('photo', ''); if (ph) return `<img src="${ph}" alt="">`; const a = CFG.avatar || 'rabbit'; return a === 'rabbit' ? ttHead(size) : a.startsWith('tt-') ? tt(Object.assign({}, SCN[a.slice(3)] || {}, { size, vb: '-6 -44 212 212' })) : `<svg viewBox="-10 -8 140 120" aria-hidden="true">${F[a] || F.turtle}</svg>`; }
const TIPS = [
  ['Ucapkan keras-keras. Mulut perlu latihan seperti otot.', 'Say it out loud. Your mouth needs practice like a muscle.'],
  ['Nada 3 di tengah kalimat cukup rendah saja, tidak perlu naik penuh.', 'Inside a sentence, tone 3 just stays low; no need for the full dip.'],
  ['Lentera yang padam bukan kegagalan: itu daftar belajarmu berikutnya.', 'Unlit lanterns aren\'t failures; they\'re your next study list.'],
  ['Ketuk kata Mandarin mana pun untuk melihat artinya dan mendengarnya.', 'Tap any Chinese word to see its meaning and hear it.'],
  ['Sepuluh menit tiap hari lebih kuat daripada dua jam sekali seminggu.', 'Ten minutes a day beats two hours once a week.'],
  ['Coba sembunyikan pinyin di Profil supaya matamu terbiasa dengan aksara.', 'Try hiding pinyin in your Profile so your eyes get used to characters.'],
  ['Di ujian HSK, baca pilihan jawaban sebelum audionya mulai.', 'In the HSK, read the options before the audio starts.'],
  ['q bukan “k” dan x bukan “ks”. Tersenyumlah saat mengucapkannya.', 'q isn\'t “k” and x isn\'t “ks”. Smile while you say them.']
];
/* misi harian: tiga misi berganti setiap hari */
const MISSIONS = [
  { k: 'n', goal: 20, t: 'Jawab {g} soal', fr: 'monkey', r: '#/practice' }, { k: 'les', goal: 1, t: 'Selesaikan {g} pelajaran', fr: 'turtle', r: '#/learn' },
  { k: 'game', goal: 1, t: 'Main {g} permainan Arena', fr: 'fox', r: '#/arena' }, { k: 'lis', goal: 8, t: 'Jawab {g} soal 听力', fr: 'mouse', r: '#/listen' },
  { k: 'c', goal: 15, t: 'Jawab benar {g} soal', fr: 'deer', r: '#/practice' }, { k: 'xp', goal: 80, t: 'Kumpulkan {g} XP', fr: 'koi', r: '#/practice' }, { k: 'daily', goal: 1, t: 'Ikuti tantangan harian', fr: 'butterfly', r: '#/daily' }
];
function todayMissions() { const rnd = seeded(+dkey().replace(/-/g, '')); return sshuffle(MISSIONS, rnd).slice(0, 3); }
const missionVal = m => m.k === 'daily' ? (LS.get('dailyDone', '') === dkey() ? 1 : 0) : (today()[m.k] || 0);
function charOfDay() { const pool = W.filter(w => ONE(w) && w.lv <= (+CFG.target || 1)); return pool[+dkey().replace(/-/g, '') % pool.length]; }

/* ---------- BERANDA ---------- */
R.home = v => {
  const tod = timeOfDay(); const nm = CFG.name ? ', ' + esc(CFG.name) : ''; const g = greetZh();
  const tip = pick(TIPS); const nl = nextLesson(); const cw = charOfDay(); const ms = todayMissions(); const d = today();
  const stDone = Object.keys(LS.get('storyStars', {})).length; const nextStory = D.STORY ? (D.STORY.find(s => !LS.get('storyStars', {})[s.id]) || D.STORY[0]) : null;
  const plan = planToday(); const tgt = lesAll().filter(l => l.lv <= (+CFG.target || 1)); const frac = tgt.filter(l => lesDone()[l.id]).length / Math.max(1, tgt.length);
  v.innerHTML = `
  <section class="hero ${tod === 'malam' ? 'night' : ''}">${gardenLive(tod, frac)}
    <a class="avatar" href="#/profile" aria-label="${esc(t('Profil'))}">${avatarHtml()}</a>
    <div class="hgreet"><h1>${t(greet())}${nm}!</h1><div class="hsub">${hz(g[0], g[1])}</div></div>
    <div class="hbubble">${esc(L({ id: tip[0], en: tip[1] }))}</div>
    <button class="htt" type="button" aria-label="Tuantuan">${tt({ size: 140, eyes: tod === 'malam' ? 'closed' : 'happy', mouth: 'smile', armR: 140, props: tod === 'malam' ? ['nightcap'] : [] })}</button>
    <span class="hint">${t('Ketuk Tuantuan, lentera, dan kolam')}</span>
  </section>
  <div class="cloudb"><div>${friend('fox', 34).replace('class="fr', 'class="ico fr')}<b data-cu="${streak()}">0</b><span>${t('hari beruntun')}</span></div><div>${friend('koi', 34).replace('class="fr', 'class="ico fr')}<b data-cu="${d.n}">0</b><span>${t('soal hari ini')}</span></div><div>${moon(frac, 30).replace('class="moonph"', 'class="ico moonph"')}<b>HSK ${CFG.target || 1}</b><span>${t('target')}</span></div></div>
  <a class="btn pink wide" style="margin-top:10px" href="#/lesson/${nl.id}">${IC.play} ${t('Lanjut belajar')}: ${esc(L({ id: nl.t[0], en: nl.t[1] }))}</a>
  <div class="sec s-sakura"><h2>${t('Misi hari ini')}</h2></div>
  ${ms.map(m => { const val = Math.min(m.goal, missionVal(m)); return `<a class="mission ${val >= m.goal ? 'done' : ''}" href="${m.r}">${friend(m.fr, 52)}<div><b>${esc(t(m.t, { g: m.goal }))}</b><div class="bar ${val >= m.goal ? 'ok' : ''}"><i data-w="${val / m.goal * 100}%"></i></div></div><span class="small"><b>${val >= m.goal ? IC.check.replace('<svg', '<svg width="24" height="24"') : `${val}/${m.goal}`}</b></span></a>`; }).join('')}
  <div class="sec s-lav"><h2>${t('Aksara hari ini')}</h2></div>
  <div class="card c-sakura daycard"><div class="bigch">${hz(cw.h, cw.p)}</div><div><b style="font-size:18px">${esc(mean(cw))}</b>${cw.ex ? `<div class="exl" style="display:block">${zh(cw.ex)}</div><span class="tr">${esc(IDN() ? cw.exId : cw.exEn)}</span>` : ''}<div class="row" style="margin-top:8px">${sayB(cw.h)}<a class="btn" href="#/hanzi/${encodeURIComponent(cw.h)}">${IC.pen} ${t('Tulis')}</a></div></div></div>
  ${nextStory ? `<div class="sec s-sky"><h2>${t('Perjalanan Tuantuan')}</h2></div>
  <a class="card c-lav daycard" href="#/story/${nextStory.id}">${scene(nextStory.sc, 96)}<div><span class="small">${t('Bab')} ${D.STORY.indexOf(nextStory) + 1} · ${lv(nextStory.lv)}</span><h3>${esc(L({ id: nextStory.t[0], en: nextStory.t[1] }))}</h3><div class="bar"><i data-w="${stDone / D.STORY.length * 100}%" style="background:var(--acc)"></i></div><span class="small">${t('{n} dari {m} bab selesai', { n: stDone, m: D.STORY.length })}</span></div></a>` : ''}
  <div class="sec s-mint"><h2>${t('Rencana hari ini')}</h2><span class="sp"></span><a class="small" href="#/plan">${t('Lihat semua')}</a></div>
  <div class="card s-mint">${plan.items.map((x, i) => `<label class="row" style="padding:6px 0"><input type="checkbox" data-pi="${i}" ${plan.done.includes(i) ? 'checked' : ''}><a href="${x.r}" class="sp" style="color:inherit">${esc(x.t)}</a></label>`).join('')}</div>
  <div class="sec s-peach"><h2>${t('Jalan pintas')}</h2></div>
  <div class="grid">
   ${[['#/pinyin', 'Tabel pinyin', '拼音', 'var(--sakura)', 'frog'], ['#/vocab', 'Kosakata', '词汇', 'var(--mint)', 'silkworm'], ['#/review', 'Lentera kesalahan', '复习', 'var(--peach)', 'hedgehog'], ['#/garden', 'Tamanku', '花园', 'var(--aqua)', 'butterfly'], ['#/speak', 'Berbicara', '口语', 'var(--orchid)', 'monkey'], ['#/examday', 'Hari ujian', '考试', 'var(--sky)', 'turtle']].map(x => `<a class="tile" href="${x[0]}" style="--tc:${x[3]}"><b>${esc(t(x[1]))}</b><span class="zh">${x[2]}</span>${friend(x[4], 56)}</a>`).join('')}
  </div>`;
  $$('[data-pi]', v).forEach(c => c.onchange = () => { togglePlan(plan.day, +c.dataset.pi, c.checked); if (c.checked) { sfx('ok'); sparkle(c, 6); } });
  animBars(v); $$('[data-cu]', v).forEach(b => countUp(b, +b.dataset.cu, 800)); heroInteract($('.hero', v));
};

/* ---------- BELAJAR ---------- */
R.learn = (v, lvSel) => {
  const L1 = +(lvSel || LS.get('learnLv', CFG.target || 1)); LS.set('learnLv', L1);
  const d = lesDone(); const list = lesAll().filter(l => l.lv === L1);
  const nd = list.filter(l => d[l.id]).length;
  v.innerHTML = pageHead(t('Belajar'), t('Jalan setapak taman bulan. Selesaikan satu batu loncatan setiap hari.'), tt({ size: 110, eyes: 'happy', props: ['book'] }), 'var(--mint)') +
  `<div class="row scroll" role="tablist">${[1, 2, 3].map(n => `<a class="chip ${n === L1 ? 'on' : ''}" href="#/learn/${n}" role="tab" aria-selected="${n === L1}">HSK ${n}</a>`).join('')}<span class="sp"></span>${moon((nd / Math.max(1, list.length)) * (L1 / 3), 40)}</div>
  <p class="small mute">${t('{n} dari {m} pelajaran selesai', { n: nd, m: list.length })}</p>
  ${pathMap(list, d)}
  <div class="sec"><h2>${t('Semua bagian')}</h2></div>
  <div class="grid">${[
    ['#/pinyin', 'Pinyin & nada', '拼音', 'var(--sakura)', 'frog'], ['#/hanzi', 'Aksara & goresan', '汉字', 'var(--lav)', 'dragon'], ['#/listen', '听力', 'tīnglì', 'var(--sky)', 'mouse'],
    ['#/read', '阅读', 'yuèdú', 'var(--mint)', 'redpanda'], ['#/write', '书写', 'shūxiě', 'var(--peach)', 'silkworm'], ['#/speak', 'Berbicara', '口语', 'var(--sakura)', 'monkey'],
    ['#/vocab', 'Kosakata', '词汇', 'var(--mint)', 'goat'], ['#/track/h1', 'Tata bahasa', '语法', 'var(--orchid)', 'cat'], ['#/track/bd', 'Budaya', '文化', 'var(--peach)', 'koi'],
    ['#/examday', 'Hari ujian', '考试', 'var(--aqua)', 'turtle'], ['#/story', 'Perjalanan Tuantuan', '故事', 'var(--lav)', 'butterfly'], ['#/lab', 'Lab pelafalan', '发音', 'var(--sky)', 'otter']
  ].map(x => `<a class="tile" href="${x[0]}" style="--tc:${x[3]}"><b>${esc(t(x[1]))}</b><span>${x[2]}</span>${friend(x[4], 54)}</a>`).join('')}</div>`;
  const cn = $('.mnode.cur', v); if (cn && cn.style.top !== '46px') setTimeout(() => cn.scrollIntoView({ block: 'center', behavior: RM() ? 'auto' : 'smooth' }), 400);
};
function pathMap(list, d) {
  const H = 132, top = 84, n = list.length, total = top + n * H + 30; const xs = [50, 76, 50, 24];
  const pts = list.map((l, i) => [xs[i % 4], top + i * H]); const cur = list.findIndex(l => !d[l.id]);
  let path = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < n; i++) path += ` C${pts[i - 1][0]} ${pts[i - 1][1] + H / 2} ${pts[i][0]} ${pts[i][1] - H / 2} ${pts[i][0]} ${pts[i][1]}`;
  const deco = [];
  list.forEach((l, i) => { if (i % 2) return; const side = xs[i % 4] >= 50 ? 8 : 80; const y = top + i * H + 40; const k = i / 2 % 3;
    deco.push(`<div class="mdeco" style="left:${side}%;top:${y}px">${k === 0 ? `<svg width="44" height="56" viewBox="0 0 44 56"><path d="M22 54 V8" stroke="var(--mintD)" stroke-width="6" stroke-linecap="round"/><path d="M19 22h6M19 38h6" stroke="#3F3866" stroke-width="1.6" opacity=".4"/><path d="M22 24 q14 -8 20 2 q-12 4 -20 -2z M22 12 q-12 -8 -20 0 q10 6 20 0z" fill="var(--mintD)"/></svg>` : k === 1 ? `<svg width="48" height="34" viewBox="0 0 48 34"><ellipse cx="24" cy="26" rx="22" ry="7" fill="var(--mintD)"/><path d="M24 24 q-9 -14 0 -20 q9 6 0 20z M24 24 q-15 -3 -16 -13 q13 0 16 13z M24 24 q15 -3 16 -13 q-13 0 -16 13z" fill="var(--sakura)" stroke="#3F3866" stroke-width="1.4"/></svg>` : `<svg width="34" height="52" viewBox="0 0 34 52"><path d="M17 0 v8" stroke="#3F3866" stroke-width="2"/><ellipse cx="17" cy="24" rx="13" ry="14" fill="var(--sakura)" stroke="#3F3866" stroke-width="2"/><path d="M11 12 Q6 24 11 37M23 12 Q28 24 23 37" stroke="var(--sakuraD)" stroke-width="1.6" fill="none"/><rect x="12" y="37" width="10" height="4" rx="2" fill="var(--lavD)"/><path d="M17 41 v8" stroke="var(--lavD)" stroke-width="2.4"/></svg>`}</div>`); });
  return `<div class="map" style="height:${total}px"><svg class="trail" viewBox="0 0 100 ${total}" preserveAspectRatio="none" style="height:${total}px"><path d="${path}" fill="none" stroke="var(--card)" stroke-width="30" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".9"/><path d="${path}" fill="none" stroke="var(--mintD)" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 20" vector-effect="non-scaling-stroke"/></svg>${deco.join('')}
   ${list.map((l, i) => { const c = TRK[l.tr].c; const cd = c.replace(')', 'D)'); return `<a class="mnode ${d[l.id] ? 'done' : ''} ${i === cur ? 'cur' : ''}" href="#/lesson/${l.id}" style="left:${pts[i][0]}%;top:${pts[i][1] - 38}px;--nc:${c};--nd:${cd}">${i === cur ? `<span class="me">${ttHead(66, { eyes: 'happy', mouth: 'laugh' })}</span>` : ''}<span class="dot">${esc([...l.z][0])}</span><small>${esc(t(TRK[l.tr].n))}</small><b>${esc(L({ id: l.t[0], en: l.t[1] }))}</b></a>`; }).join('')}</div>`;
}
R.track = (v, k) => {
  const tr = TRK[k] || TRK.h1; const d = lesDone(); const list = D.LES.filter(l => l.tr === k);
  const tabs = k.startsWith('h') && k.length === 2 && k !== 'hz' ? `<div class="row scroll">${['h1', 'h2', 'h3'].map(x => `<a class="chip ${x === k ? 'on' : ''}" href="#/track/${x}">HSK ${x[1]}</a>`).join('')}</div>` : '';
  v.innerHTML = pageHead(esc(t(tr.n)), `<span class="zh">${tr.z}</span>`, friend(tr.fr, 96), tr.c) + tabs +
   `<div class="grid" style="margin-top:12px">${list.map(l => `<a class="card" href="#/lesson/${l.id}" style="text-decoration:none;color:inherit"><div class="row"><span class="zh" style="font-size:24px">${esc(l.z)}</span><span class="sp"></span>${lv(l.lv)}${d[l.id] ? `<span class="v">${IC.check.replace('<svg', '<svg width="20" height="20"')}</span>` : ''}</div><b>${esc(L({ id: l.t[0], en: l.t[1] }))}</b></a>`).join('')}</div>`;
};

/* ---------- PELAJARAN: Penjelasan → Tutorial → Contoh → Kesalahan → Latihan ---------- */
R.lesson = (v, id) => {
  const l = lesById(id) || D.LES[0]; const tr = TRK[l.tr]; const all = lesAll(); const ix = all.indexOf(l); const nx = all[ix + 1];
  const extra = lessonExtra(l);
  v.innerHTML = pageHead(esc(L({ id: l.t[0], en: l.t[1] })), `${lv(l.lv)} <span class="small">${esc(t(tr.n))}</span>`, friend(l.fr, 92), tr.c) + `
  <div class="prog5" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="on"></i>`).join('')}</div>
  <section class="lsec s-sky"><h3><span class="num">1</span>${t('Penjelasan')}</h3><p>${esc(L({ id: l.e[0], en: l.e[1] }))}</p>${extra.top || ''}</section>
  <section class="lsec s-mint"><h3><span class="num">2</span>${t('Tutorial')}</h3>${l.s.map((s, i) => `<div class="step"><span class="n">${i + 1}</span><div>${richZh(L({ id: s[0], en: s[1] }))}</div></div>`).join('')}${extra.tut || ''}</section>
  <section class="lsec s-sakura"><h3><span class="num">3</span>${t('Contoh terbimbing')}</h3><p class="small">${t('Dengarkan, tirukan, lalu ketuk untuk melihat terjemahan.')}</p>
   ${l.x.map((x, i) => `<div class="ex1"><div class="row" style="flex-wrap:nowrap;align-items:center"><div class="sp">${zh(x[0])}</div>${sayB(x[0])}${slowB(x[0])}</div><div class="reveal" data-rv="${i}">${t('Lihat terjemahan')}</div><span class="tr" hidden data-tx="${i}">${esc(IDN() ? x[1] : x[2])}</span></div>`).join('')}${extra.ex || ''}</section>
  <section class="lsec s-peach"><h3><span class="num">4</span>${t('Kesalahan umum')}</h3>${l.m.map((m, mi) => { const me = !IDN() && D.MEN && D.MEN[l.id + ':' + mi]; return `<div class="err"><span class="x">✕ ${richZh(me ? me[0] : m[0])}</span><span class="v">✓ ${richZh(me ? me[1] : m[1])}</span><span class="small">${esc(IDN() ? m[2] : m[3])}</span></div>`; }).join('')}</section>
  <section class="lsec s-lav"><h3><span class="num">5</span>${t('Latihan')}</h3><p class="small">${t('Latihan singkat dari pelajaran ini. Setiap jawaban dijelaskan alasannya.')}</p>
   <button class="btn wide" data-prac>${IC.play} ${t('Mulai latihan')}</button>
   <div class="row" style="margin-top:10px"><button class="btn ghost" data-done>${lesDone()[l.id] ? t('Sudah selesai') : t('Tandai selesai')}</button>${nx ? `<a class="btn soft" href="#/lesson/${nx.id}">${t('Pelajaran berikutnya')} ›</a>` : ''}</div></section>`;
  $$('[data-rv]', v).forEach(b => b.onclick = () => { b.hidden = true; $(`[data-tx="${b.dataset.rv}"]`, v).hidden = false; });
  $('[data-prac]', v).onclick = () => go('lessonq/' + l.id);
  $('[data-done]', v).onclick = e => { markLesson(l.id); e.target.textContent = t('Sudah selesai'); toast(t('Bunga teratai baru mekar di tamanmu.')); };
  extra.after && extra.after(v);
};
/* tulisan campuran: bagian berhanzi dibuat bisa diketuk */
function richZh(s) { return esc(s).replace(/[\u3400-\u9fff，。？！、]+/g, m => HAN.test(m) ? `<span class="zh" lang="zh-Hans">${m}</span>` : m); }
/* tambahan khusus pelajaran: tabel nada, pasangan minimal, dll. */
function lessonExtra(l) {
  const q = l.q || ''; const o = {};
  if (q === 'tone') o.tut = `<div class="ptab" style="margin-top:10px">${[1, 2, 3, 4].map(n => `<button class="pcell" data-say="${['妈', '麻', '马', '骂'][n - 1]}"><b class="t${n}">${PY.add('ma', n)}</b>${toneSvg(n)}<span class="tiny">${t('nada')} ${n}</span></button>`).join('')}</div>`;
  if (q.startsWith('mp:')) { const gs = q.slice(3).split('|'); const mp = mpList().filter(p => gs.some(g => p[4].includes(g.replace(/^-/, '')) || p[4] === g)); o.ex = mp.length ? `<h3 style="margin-top:14px">${t('Pasangan minimal')}</h3><div class="ptab">${mp.slice(0, 8).map(p => `<div class="pcell"><span class="tiny">${esc(p[4])}</span><div class="row"><button class="chip" data-say="${p[0]}">${hz(p[0], p[1])}</button><button class="chip" data-say="${p[2]}">${hz(p[2], p[3])}</button></div></div>`).join('')}</div>` : ''; }
  if (q === 'rad') o.ex = `<p style="margin-top:10px"><a class="btn soft" href="#/hanzi">${t('Lihat 70 radikal')}</a></p>`;
  if (q === 'simi') o.ex = `<div class="ptab" style="margin-top:10px">${D.SIMI.slice(0, 8).map(s => `<div class="pcell"><div class="row">${s[0].map(c => hz(c[0], c[1])).join(' ')}</div><span class="tiny">${esc(IDN() ? s[1] : s[2])}</span></div>`).join('')}</div>`;
  if (q === 'phono') o.ex = `<div class="ptab" style="margin-top:10px">${D.PHONO.map(p => `<div class="pcell"><b class="zh">${p[0]}</b><span class="tiny">${esc(p[1])}</span><span class="tiny zh">${esc(p[2])}</span></div>`).join('')}</div>`;
  if (q === 'struct') o.ex = `<div class="ptab" style="margin-top:10px">${D.STRUCT.map(p => `<div class="pcell"><b style="font-size:16px">${esc(IDN() ? p[0] : p[1])}</b><span class="zh" style="font-size:22px">${esc(p[2])}</span></div>`).join('')}</div>`;
  if (q === 'cy') o.ex = `<p style="margin-top:10px"><a class="btn soft" href="#/vocab/cy">${t('30 chengyu & kata menipu')}</a></p>`;
  if (q === 'type' || q === 'speak') o.ex = `<p style="margin-top:10px"><a class="btn soft" href="#/speak">${t('Buka halaman Berbicara')}</a></p>`;
  if (q === 'exam') o.ex = `<p style="margin-top:10px"><a class="btn soft" href="#/examday">${t('Buka halaman Hari ujian')}</a></p>`;
  if (q === 'stroke') o.ex = `<p style="margin-top:10px"><a class="btn soft" href="#/hanzi/人">${t('Coba tulis dengan jari')}</a></p>`;
  if (q === 'listen') o.ex = `<p style="margin-top:10px"><a class="btn soft" href="#/listen">${t('Latihan 听力')}</a></p>`;
  if (q === 'read') o.ex = `<p style="margin-top:10px"><a class="btn soft" href="#/read">${t('Latihan 阅读')}</a></p>`;
  if (q === 'culture' || q === 'polite') o.ex = `<p class="small mute" style="margin-top:10px">${t('Kebiasaan berbeda di tiap keluarga dan daerah. Anggap ini panduan umum, bukan aturan mutlak.')}</p>`;
  return o;
}
const mpList = () => D.MP.map(m => [m[0][0], m[0][1], m[1][0], m[1][1], m[2]]);
/* soal latihan untuk satu pelajaran */
function lessonPractice(l) {
  const qs = lessonQs(l).map(b => build(b)).filter(Boolean); const q = l.q || '';
  const words = uniq(l.x.flatMap(x => toks(x[0]).filter(y => y.e && y.e.lv).map(y => y.e)), w => w.k);
  const add = (q2, n = 1) => { for (let i = 0; i < n; i++) { const x = q2(); if (x) qs.push(x); } };
  const fromW = (ty, ws) => ws.forEach(w => { const b = { key: ty + ':' + w.k, type: ty, lv: w.lv, w }; const x = build(b); if (x) qs.push(x); });
  if (q === 'tone' || q === 'pair' || q === 'er') add(() => genQ('tonegen'), 4);
  if (q.startsWith('mp:')) { const gs = q.slice(3).split('|'); shuffle(mpList().filter(p => gs.some(g => p[4].includes(g.replace(/^-/, ''))))).slice(0, 5).forEach(p => qs.push(mpQ(p))); }
  if (q === 'mark') fromW('hz2py', shuffle(wordsLv(1, w => [...w.h].length === 2)).slice(0, 5));
  if (q === 'sandhi3') sandhi3Qs().forEach(x => qs.push(x));
  if (q === 'sandhi1') sandhi1Qs().forEach(x => qs.push(x));
  if (q === 'num') add(() => genQ('num'), 3), add(() => genQ('money'), 2);
  if (q === 'date') add(() => genQ('date'), 4);
  if (q === 'time') add(() => genQ('time'), 4);
  if (q === 'mw') fromW('mw', shuffle(wordsLv(2, w => w.mw && isNoun(w))).slice(0, 5));
  if (q === 'rad' || q === 'stroke' || q === 'struct') radQs(5).forEach(x => qs.push(x));
  if (q === 'simi') simiQs(5).forEach(x => qs.push(x));
  if (q === 'phono') radQs(3).forEach(x => qs.push(x));
  if (q === 'trad') tradQs(5).forEach(x => qs.push(x));
  if (q === 'cy') cyQs(5).forEach(x => qs.push(x));
  if (q === 'listen') qs.push(...draw(4, b => b.type === 'listenT' && b.lv <= Math.max(1, l.lv)));
  if (q === 'read') qs.push(...draw(4, b => b.type === 'read' && b.lv <= Math.max(1, l.lv)));
  if (q === 'order') qs.push(...draw(5, b => b.type === 'order' && b.lv <= 2));
  if (q === 'type') fromW('py2hz', shuffle(wordsLv(1)).slice(0, 4));
  if (q === 'exam') qs.push(...draw(6, b => (b.type === 'read' || b.type === 'listenT') && b.lv === 1));
  fromW('mean', shuffle(words).slice(0, 3)); fromW('listen', shuffle(words).slice(0, 2));
  return shuffle(qs).slice(0, 10);
}
R.lessonq = (v, id) => { const l = lesById(id); need('txt').then(() => { BANK = null; runSession(v, { title: L({ id: l.t[0], en: l.t[1] }), qs: lessonPractice(l), onDone: r => { if (r.acc >= .5) markLesson(l.id); }, again: { fn: () => R.lessonq(v, id), back: 'lesson/' + id } }); }); };
const mpQ = p => { const k = Math.random() < .5 ? 0 : 2; const right = p[k], o = p[2 - k]; return { key: 'mp:' + p[0] + p[2], type: 'mpq', skill: 'pinyin', ins: t('Dengarkan. Yang mana?'), body: `<div class="qaud">${sayB(right)}${slowB(right)}</div><p class="tiny mute">${esc(p[4])}</p>`, opts: optSet(hz(right, p[k + 1]), [hz(o, p[3 - k])]), c2: 1, why: { id: `${right} = ${p[k + 1]}, ${o} = ${p[3 - k]}.`, en: `${right} = ${p[k + 1]}, ${o} = ${p[3 - k]}.` }, say: right, auto: 1 }; };
function sandhi3Qs() { return [['你好', 'ní hǎo', 'nǐ hǎo'], ['水果', 'shuí guǒ', 'shuǐ guǒ'], ['可以', 'ké yǐ', 'kě yǐ'], ['老虎', 'láo hǔ', 'lǎo hǔ'], ['很好', 'hén hǎo', 'hěn hǎo']].map(x => ({ key: 's3:' + x[0], type: 'sandhi', skill: 'tone', ins: t('Bagaimana kata ini DIUCAPKAN?'), body: `<div class="qbig">${zhPlain(x[0])}</div><div class="qaud">${sayB(x[0])}</div><p class="small mute">${t('Ditulis')}: ${esc(x[2])}</p>`, opts: optSet(esc(x[1]), [esc(x[2]), esc(x[1].replace(/[áéíóú]/, c => ({ á: 'à', é: 'è', í: 'ì', ó: 'ò', ú: 'ù' })[c]))]), why: { id: `3 + 3 → 2 + 3: ${x[1]}.`, en: `3 + 3 → 2 + 3: ${x[1]}.` } })); }
function sandhi1Qs() { const ws = shuffle(wordsLv(1, w => /^(v|adj)/.test(w.pos) && PY.syl(w.p).length === 1 && w.h !== '是' && w.h !== '有')).slice(0, 4); return ws.concat([DICT['是']]).map(w => { const tn = PY.syl(w.p)[0].t; const r = tn === 4 ? 'bú' : 'bù'; return { key: 's1:' + w.h, type: 'sandhi', skill: 'tone', ins: t('Nada 不 di sini?'), body: `<div class="qbig">${zh('不 ' + w.h)}</div>`.replace(/<rt>.*?<\/rt>/, '<rt>?</rt>'), opts: optSet(r, [r === 'bú' ? 'bù' : 'bú']), c2: 1, why: { id: `${w.h} ${t('nada')} ${tn} → 不 ${r}.`, en: `${w.h} is tone ${tn} → 不 ${r}.` }, toneTest: 1 }; }); }
function radRows() { return D.RAD.split('\n').map(l => l.split('|')).filter(f => f.length >= 5); }
function radQs(n) { const rs = radRows(); return shuffle(rs).slice(0, n).map(r => { const c = pick([...r[4]]); const wr = shuffle(rs.filter(x => x[0] !== r[0])).slice(0, 3); return { key: 'rad:' + r[0] + c, type: 'rad', skill: 'hanzi', ins: t('Aksara ini punya radikal apa?'), body: `<div class="qbig">${zhPlain(c)}</div>`, opts: optSet(`<span class="zh">${r[0]}</span> · ${esc(IDN() ? r[2] : r[3])}`, wr.map(x => `<span class="zh">${x[0]}</span> · ${esc(IDN() ? x[2] : x[3])}`)), why: { id: `${c}: ${r[0]} (${r[2]}).`, en: `${c}: ${r[0]} (${r[3]}).` } }; }); }
function simiQs(n) { return shuffle(D.SIMI).slice(0, n).map(s => { const k = ri(0, s[0].length - 1); const c = s[0][k]; return { key: 'simi:' + c[0], type: 'simi', skill: 'hanzi', ins: t('Aksara mana yang berarti:') + ' ' + (IDN() ? c[2] : c[3]), body: '', opts: optSet(zhPlain(c[0]), s[0].filter((_, j) => j !== k).map(x => zhPlain(x[0]))), why: { id: s[1], en: s[2] } }; }); }
function tradQs(n) { const ws = shuffle(W.filter(w => trad(w.h) && w.lv <= 2)).slice(0, n); return ws.map(w => { const others = shuffle(W.filter(x => trad(x.h) && x.h !== w.h && [...x.h].length === [...w.h].length)).slice(0, 2).map(x => trad(x.h)); return { key: 'trad:' + w.k, type: 'simi', skill: 'hanzi', ins: t('Bentuk tradisional dari kata ini?'), body: `<div class="qbig">${hz(w.h, w.p)}</div>`, opts: optSet(`<span class="zh" lang="zh-Hant">${trad(w.h)}</span>`, others.map(x => `<span class="zh" lang="zh-Hant">${x}</span>`)), why: { id: `${w.h} → ${trad(w.h)}.`, en: `${w.h} → ${trad(w.h)}.` } }; }); }
const cyRows = () => D.CY.split('\n').map(l => l.split('|'));
function cyQs(n) { const rs = cyRows(); return shuffle(rs).slice(0, n).map(r => ({ key: 'cy:' + r[0], type: 'cy', skill: 'vocab', ins: t('Apa artinya?'), body: `<div class="qbig">${hz(r[0], r[1])}</div><div class="qaud">${sayB(r[0])}</div>`, opts: optSet(esc(IDN() ? r[2] : r[3]), shuffle(rs.filter(x => x[0] !== r[0])).slice(0, 3).map(x => esc(IDN() ? x[2] : x[3]))), why: { id: r[4], en: r[5] } })); }

/* ---------- KOSAKATA ---------- */
const POSN = { n: ['kata benda', 'noun'], v: ['kata kerja', 'verb'], adj: ['kata sifat', 'adjective'], adv: ['kata keterangan', 'adverb'], pron: ['kata ganti', 'pronoun'], num: ['bilangan', 'numeral'], mw: ['kata bantu bilangan', 'measure word'], part: ['partikel', 'particle'], conj: ['kata sambung', 'conjunction'], prep: ['kata depan', 'preposition'], aux: ['kata kerja bantu', 'modal verb'], ph: ['frasa', 'phrase'], tw: ['kata waktu', 'time word'], pre: ['awalan', 'prefix'], suf: ['akhiran', 'suffix'], int: ['seruan', 'interjection'] };
const posName = p => String(p || '').split(/[,/]/).map(x => { const k = POSN[x.trim()]; return k ? (IDN() ? k[0] : k[1]) : x; }).join(', ');
R.vocab = (v, tab) => {
  tab = tab || 'l1'; const known = new Set(LS.get('known', []));
  const head = pageHead(t('Kosakata'), t('Seluruh kata resmi HSK 1–3 (1.000 kata), plus chengyu dan kata menipu.'), friend('silkworm', 96), 'var(--mint)');
  const tabs = `<div class="row scroll">${[['l1', 'HSK 1'], ['l2', 'HSK 2'], ['l3', 'HSK 3'], ['mw', t('Kata bantu bilangan')], ['cy', t('Chengyu')], ['trick', t('Kata menipu')]].map(x => `<a class="chip ${x[0] === tab ? 'on' : ''}" href="#/vocab/${x[0]}">${x[1]}</a>`).join('')}</div>`;
  if (tab === 'cy') { v.innerHTML = head + tabs + `<div class="grid" style="margin-top:12px">${cyRows().map(r => `<div class="card"><div class="row">${hz(r[0], r[1], 'big')}<span class="sp"></span>${sayB(r[0])}</div><b>${esc(IDN() ? r[2] : r[3])}</b><p class="small">${esc(IDN() ? r[4] : r[5])}</p></div>`).join('')}</div>`; return; }
  if (tab === 'trick') { v.innerHTML = head + tabs + `<div class="grid" style="margin-top:12px">${D.TRICK.split('\n').map(l => l.split('|')).map(r => `<div class="card c-peach"><div class="row">${hz(r[0], r[1], 'big')}<span class="sp"></span>${sayB(r[0])}</div><p><span class="v">✓ ${esc(IDN() ? r[2] : r[3])}</span><br><span class="x">✕ ${esc(IDN() ? r[4] : r[5])}</span></p></div>`).join('')}</div>`; return; }
  if (tab === 'mw') { v.innerHTML = head + tabs + `<div class="grid" style="margin-top:12px">${D.MWL.split('\n').map(l => l.split('|')).map(r => `<div class="card"><div class="row">${hz(r[0], r[1], 'big')}<span class="sp"></span>${sayB(r[4])}</div><b>${esc(IDN() ? r[2] : r[3])}</b><div>${zh([...r[4]].join(' ').replace(/^(\S) (\S)/, '$1$2'))}</div></div>`).join('')}</div>`; return; }
  const lvN = +tab[1]; const list = W.filter(w => w.lv === lvN);
  v.innerHTML = head + tabs + `<input type="search" class="vs" placeholder="${esc(t('Cari aksara, pinyin, atau arti'))}" style="margin:12px 0" aria-label="${esc(t('Cari'))}">
   <p class="small mute">${t('{n} kata · {k} sudah pernah kamu jawab benar', { n: list.length, k: list.filter(w => known.has(w.h)).length })}</p><div class="vl"></div>`;
  const vl = $('.vl', v); let shown = 60;
  const render = () => { const q = $('.vs', v).value.trim().toLowerCase(); const f = q ? list.filter(w => w.h.includes(q) || PY.norm(w.p).replace(/\d/g, '').includes(PY.norm(q).replace(/\d/g, '')) || mean(w).toLowerCase().includes(q)) : list;
    vl.innerHTML = f.slice(0, shown).map(w => `<div class="card" style="margin:8px 0;padding:12px"><div class="row" style="flex-wrap:nowrap;align-items:center"><span style="font-size:30px">${hz(w.h, w.p)}</span><div class="sp"><b>${esc(mean(w))}</b><span class="tiny mute"> · ${esc(posName(w.pos))}${w.mw ? ' · ' + esc(w.mw.c) : ''}${known.has(w.h) ? ' · ✓' : ''}</span></div>${sayB(w.h)}</div>${w.ex ? `<div class="exl" style="grid-template-columns:minmax(0,1fr) auto">${zh(w.ex)}${sayB(w.ex)}</div><span class="tr">${esc(IDN() ? w.exId : w.exEn)}</span>` : ''}</div>`).join('') + (f.length > shown ? `<button class="btn ghost wide" data-more>${t('Tampilkan lebih banyak')} (${f.length - shown})</button>` : '');
    const m = $('[data-more]', vl); if (m) m.onclick = () => { shown += 80; render(); }; };
  $('.vs', v).oninput = () => { shown = 60; render(); }; render();
};

/* ---------- PINYIN ---------- */
R.pinyin = v => {
  const fins = ['a', 'o', 'e', 'i', 'u', 'ü', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing', 'iong', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'üe', 'üan', 'ün', 'er'];
  const inis = ['', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's'];
  const sel = LS.get('pyIni', 'b');
  v.innerHTML = pageHead(t('Pinyin & nada'), t('Ketuk untuk mendengar. Warna nada selalu bersama tanda nada.'), friend('frog', 96), 'var(--sakura)') + `
  <div class="card c-lav"><h3>${t('Empat nada + netral')}</h3><div class="ptab">${[1, 2, 3, 4].map(n => `<button class="pcell" data-say="${['妈', '麻', '马', '骂'][n - 1]}"><b class="t${n}">${PY.add('ma', n)}</b>${toneSvg(n)}<span class="tiny">${t('nada')} ${n}</span></button>`).join('')}<button class="pcell" data-say="吗"><b class="t0">ma</b><span class="tiny">${t('netral')}</span></button></div></div>
  <div class="sec"><h2>${t('Huruf awal (声母)')}</h2></div>
  <div class="ptab">${D.INI.map(x => `<button class="pcell" data-say="${x[5]}"><b>${x[0]}</b><span class="tiny">${esc(IDN() ? x[1] : x[2])}</span><span class="tiny mute">${esc(IDN() ? x[3] : x[4])}</span><span class="zh">${x[5]}</span></button>`).join('')}</div>
  <div class="sec"><h2>${t('Huruf akhir (韵母)')}</h2></div>
  <div class="ptab">${D.FIN.map(x => `<button class="pcell" data-say="${x[3]}"><b>${x[0]}</b><span class="tiny">${esc(IDN() ? x[1] : x[2])}</span><span class="zh">${x[3]} ${x[4]}</span></button>`).join('')}</div>
  <div class="sec"><h2>${t('Tabel interaktif')}</h2></div>
  <p class="small">${t('Pilih huruf awal, lalu ketuk suku kata. Suara memakai aksara contoh, bukan pinyin.')}</p>
  <div class="row scroll ini">${inis.map(i => `<button class="chip ${i === sel ? 'on' : ''}" data-ini="${i}">${i || '∅'}</button>`).join('')}</div>
  <div class="pgrid pg" style="margin-top:10px"></div>
  <div class="sec"><h2>${t('Kuartet nada')}</h2></div><div class="ptab">${D.QUADS.map(q => `<div class="pcell"><b>${q[0]}</b><div class="row">${[...q[1]].map((c, i) => `<button class="chip" data-say="${c}"><span class="zh t${i + 1}">${c}</span>&nbsp;<span class="t${i + 1}">${PY.add(q[0], i + 1)}</span></button>`).join('')}</div></div>`).join('')}</div>
  <div class="sec"><h2>${t('Pasangan minimal')}</h2></div><div class="ptab">${mpList().map(p => `<div class="pcell"><span class="tiny">${esc(p[4])}</span><div class="row"><button class="chip" data-say="${p[0]}">${hz(p[0], p[1])}</button><button class="chip" data-say="${p[2]}">${hz(p[2], p[3])}</button></div></div>`).join('')}</div>
  <div class="row" style="margin-top:16px"><a class="btn" href="#/track/py">${t('Pelajaran pinyin')}</a><a class="btn soft" href="#/lab">${t('Lab pelafalan')}</a></div>`;
  /* aksara contoh untuk tiap suku kata diambil dari kamus */
  const sample = {}; W.concat(Object.values(XD)).forEach(w => { const sy = PY.syl(w.p); [...w.h].forEach((c, i) => { if (sy[i] && sy[[...w.h].length === sy.length ? i : -1] && !sample[sy[i].b + sy[i].t]) sample[sy[i].b + sy[i].t] = c; }); });
  const grid = ini => { const out = []; fins.forEach(f => { let base = ini + f.replace('ü', ini && /[jqxy]/.test(ini) ? 'u' : 'v'); if (!ini) base = { i: 'yi', u: 'wu', 'ü': 'yu', ia: 'ya', ie: 'ye', iao: 'yao', iu: 'you', ian: 'yan', in: 'yin', iang: 'yang', ing: 'ying', iong: 'yong', ua: 'wa', uo: 'wo', uai: 'wai', ui: 'wei', uan: 'wan', un: 'wen', uang: 'wang', 'üe': 'yue', 'üan': 'yuan', 'ün': 'yun' }[f] || f;
      if (ini && /[jqx]/.test(ini) && /^(u|ua|uo|uai|ui|uan|un|uang|a|o|e|ai|ei|ao|ou|an|en|ang|eng|ong)$/.test(f)) return;
      const b = base.replace('ü', 'v').replace(/^([jqxy])v/, '$1u'); const key = b.replace(/^([jqxy])u/, '$1u'); if (!SYL.has(key.replace(/^([jqxy])u/, '$1u'))) return;
      const tn = [1, 2, 3, 4].find(n => sample[key + n]) || 0; out.push({ b: key, disp: PY.add(key, tn || 1), c: tn ? sample[key + tn] : '' }); });
    $('.pg', v).innerHTML = out.map(x => `<button ${x.c ? `data-say="${x.c}"` : 'disabled'} title="${esc(x.c)}">${esc(x.disp)}</button>`).join('') || `<p class="small">—</p>`; };
  grid(sel);
  $$('[data-ini]', v).forEach(b => b.onclick = () => { $$('[data-ini]', v).forEach(x => x.classList.remove('on')); b.classList.add('on'); LS.set('pyIni', b.dataset.ini); grid(b.dataset.ini); });
};

/* ---------- AKSARA: goresan, radikal, papan tulis jari ---------- */
const HW_SRC = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js';
const HW_DATA = c => `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(c)}.json`;
let hwP = null; const loadHW = () => hwP || (hwP = new Promise((res, rej) => { if (window.HanziWriter) return res(); const s = document.createElement('script'); s.src = HW_SRC; s.onload = res; s.onerror = () => { hwP = null; rej(); }; document.head.appendChild(s); }));
R.hanzi = (v, ch) => {
  const c = ch || LS.get('hzLast', '你'); LS.set('hzLast', c);
  const strokes = D.STROKES || [];
  v.innerHTML = pageHead(t('Aksara & goresan'), t('Lihat animasi urutan goresan, lalu tulis dengan jari.'), friend('dragon', 96), 'var(--lav)') + `
  <div class="card"><div class="row"><input class="hzi" value="${esc(c)}" maxlength="1" lang="zh-Hans" style="width:90px;font-size:28px;text-align:center" aria-label="${esc(t('Aksara'))}"><button class="btn soft" data-anim>${IC.play} ${t('Animasi')}</button><button class="btn" data-quiz>${IC.pen} ${t('Tulis')}</button>${sayB(c)}</div>
   <div id="hw" style="margin-top:12px"></div><p class="small hwmsg" aria-live="polite"></p>
   <div class="row scroll" style="margin-top:6px">${uniq(W.filter(w => ONE(w) && w.lv === 1).map(w => w.h)).slice(0, 60).map(x => `<a class="chip" href="#/hanzi/${encodeURIComponent(x)}"><span class="zh">${x}</span></a>`).join('')}</div>
   <p class="tiny mute">${t('Data goresan: Make Me a Hanzi (Arphic Public License) melalui pustaka Hanzi Writer (MIT). Diunduh saat pertama dipakai, lalu tersimpan untuk offline.')}</p>
   <button class="btn ghost" data-pre>${t('Unduh semua data goresan HSK 1–3 untuk offline')}</button><span class="small pre"></span></div>
  <div class="sec"><h2>${t('Goresan dasar')}</h2></div><div class="ptab">${D.STRK ? '' : ''}${['一 横 héng', '丨 竖 shù', '丿 撇 piě', '㇏ 捺 nà', '丶 点 diǎn', '㇀ 提 tí', '𠃍 横折 héngzhé', '亅 竖钩 shùgōu'].map(s => { const p = s.split(' '); return `<div class="pcell"><b class="zh">${p[0]}</b><span class="small">${p[1]} ${p[2]}</span></div>`; }).join('')}</div>
  <div class="sec"><h2>${t('Radikal')} (${radRows().length})</h2></div>
  <div class="ptab">${radRows().map(r => `<div class="pcell"><b class="zh">${r[0]}</b><span class="tiny">${esc(r[1])} · ${esc(IDN() ? r[2] : r[3])}</span><span class="zh small">${[...r[4]].slice(0, 8).map(x => `<a href="#/hanzi/${encodeURIComponent(x)}" style="color:inherit;text-decoration:none">${x}</a>`).join(' ')}</span></div>`).join('')}</div>
  <div class="sec"><h2>${t('Aksara kembar')}</h2></div><div class="ptab">${D.SIMI.map(s => `<div class="pcell"><div class="row">${s[0].map(x => hz(x[0], x[1])).join(' ')}</div><span class="tiny">${esc(IDN() ? s[1] : s[2])}</span></div>`).join('')}</div>
  <div class="row" style="margin-top:16px"><a class="btn" href="#/track/hz">${t('Pelajaran aksara')}</a></div>`;
  const msg = $('.hwmsg', v); let writer = null;
  const mk = cc => loadHW().then(() => { $('#hw').innerHTML = ''; writer = HanziWriter.create('hw', cc, { width: 250, height: 250, padding: 16, strokeColor: getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#34304A', radicalColor: '#7A68B5', outlineColor: '#DED6F5', drawingColor: '#7A68B5', highlightColor: '#B9AAF0', showCharacter: false, showOutline: true, delayBetweenStrokes: 220, charDataLoader: (ch2, ok, bad) => fetch(HW_DATA(ch2)).then(r => r.json()).then(ok).catch(bad), onLoadCharDataError: () => { msg.textContent = t('Data goresan belum tersimpan. Buka sekali saat online.'); fallbackPad(cc); } }); msg.textContent = ''; return writer; }).catch(() => { msg.textContent = t('Animasi goresan perlu dibuka sekali saat online. Sementara itu, pakai papan tulis bebas.'); fallbackPad(cc); });
  const fallbackPad = cc => { $('#hw').outerHTML = `<div class="pad" id="hw"><div class="tpl" style="font-size:200px">${esc(cc)}</div><canvas></canvas></div><div class="row" style="justify-content:center"><button class="btn ghost" data-clear>${t('Hapus')}</button></div>`; padInit($('#hw canvas')); $('[data-clear]', v).onclick = () => padInit($('#hw canvas')); };
  mk(c).then(w => w && w.animateCharacter());
  $('[data-anim]', v).onclick = () => { const cc = $('.hzi', v).value.trim() || c; if (cc !== c) return go('hanzi/' + encodeURIComponent(cc)); writer ? writer.animateCharacter() : mk(cc).then(w => w && w.animateCharacter()); };
  $('[data-quiz]', v).onclick = () => { const cc = $('.hzi', v).value.trim() || c; if (cc !== c) return go('hanzi/' + encodeURIComponent(cc)); const run = w => { if (!w) return; msg.textContent = t('Tulis goresan sesuai urutan. Garis bantu muncul kalau salah 3 kali.'); w.quiz({ showHintAfterMisses: 3, onMistake: () => sfx('no'), onCorrectStroke: () => sfx('tap'), onComplete: s => { sfx('win'); msg.textContent = t('Selesai! Salah goresan: {n}', { n: s.totalMistakes }); const d = today(); d.n++; if (!s.totalMistakes) d.c++; saveST(); addXP(8); } }); }; writer ? run(writer) : mk(cc).then(run); };
  $('.hzi', v).addEventListener('change', e => { const x = e.target.value.trim(); if (x) go('hanzi/' + encodeURIComponent([...x][0])); });
  $('[data-pre]', v).onclick = async e => { const chars = uniq(W.flatMap(w => [...w.h]).filter(x => HAN.test(x))); const out = $('.pre', v); e.target.disabled = true; let k = 0, bad = 0; for (const x of chars) { try { await fetch(HW_DATA(x)); } catch (er) { bad++; } k++; if (k % 10 === 0) out.textContent = ` ${k}/${chars.length}`; } try { await fetch(HW_SRC); } catch (er) {} out.textContent = bad ? ' ' + t('{n} aksara gagal. Coba lagi saat sinyal bagus.', { n: bad }) : ' ' + t('Selesai: {n} aksara tersimpan.', { n: chars.length }); e.target.disabled = false; };
};
function padInit(cv) { const r = cv.getBoundingClientRect(); const dpr = devicePixelRatio || 1; cv.width = r.width * dpr; cv.height = r.height * dpr; const x = cv.getContext('2d'); x.scale(dpr, dpr); x.lineWidth = 9; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#7A68B5'; let dn = false;
  const p = e => { const b = cv.getBoundingClientRect(); const t2 = e.touches ? e.touches[0] : e; return [t2.clientX - b.left, t2.clientY - b.top]; };
  const s = e => { e.preventDefault(); dn = true; const [a, b] = p(e); x.beginPath(); x.moveTo(a, b); }, m = e => { if (!dn) return; e.preventDefault(); const [a, b] = p(e); x.lineTo(a, b); x.stroke(); }, u = () => { dn = false; };
  cv.onmousedown = s; cv.onmousemove = m; cv.onmouseup = u; cv.onmouseleave = u; cv.addEventListener('touchstart', s, { passive: false }); cv.addEventListener('touchmove', m, { passive: false }); cv.addEventListener('touchend', u); }

/* ---------- BACAAN & AUDIO ---------- */
const txtList = (v, kind) => need('txt').then(() => {
  const src = kind === 'read' ? D.READ : D.LISTEN; const done = LS.get('txtDone', {});
  v.innerHTML = pageHead(kind === 'read' ? '阅读' : '听力', kind === 'read' ? t('Bacaan pendek per level. Ketuk kata untuk artinya; tombol bukti menyorot kalimat jawaban.') : t('Dialog dan pengumuman pendek. Setiap baris bisa diputar sendiri.'), friend(kind === 'read' ? 'redpanda' : 'mouse', 96), kind === 'read' ? 'var(--mint)' : 'var(--sky)') +
   [1, 2, 3].map(n => `<div class="sec"><h2>HSK ${n}</h2></div><div class="grid">${src.filter(r => r.lv === n).map(r => `<a class="card" href="#/${kind}/${r.id}" style="text-decoration:none;color:inherit"><div class="row">${lv(r.lv)}<span class="sp"></span>${done[r.id] ? `<span class="v">${done[r.id]}/${r.q.length}</span>` : ''}</div><b>${esc(L({ id: r.t[0], en: r.t[1] }))}</b><div class="small zh">${esc(plain(Array.isArray(r.ln[0]) ? r.ln[0][1] : r.ln[0]))}</div></a>`).join('')}</div>`).join('') +
   `<div class="row" style="margin-top:16px"><button class="btn" data-mix>${t('Latihan campuran')}</button></div>`;
  $('[data-mix]', v).onclick = () => { BANK = null; runSession(v, { title: kind === 'read' ? '阅读' : '听力', qs: draw(8, b => b.type === (kind === 'read' ? 'read' : 'listenT') && b.lv <= Math.max(1, +CFG.target || 1)), again: { fn: () => R[kind](v), back: kind } }); };
});
const txtView = (v, kind, id) => need('txt').then(() => {
  const src = kind === 'read' ? D.READ : D.LISTEN; const r = src.find(x => x.id === id) || src[0]; const lines = r.ln.map(l => Array.isArray(l) ? l : [null, l]);
  v.innerHTML = pageHead(esc(L({ id: r.t[0], en: r.t[1] })), lv(r.lv) + ' ' + (kind === 'read' ? '阅读' : '听力'), friend(kind === 'read' ? 'redpanda' : 'mouse', 90), kind === 'read' ? 'var(--mint)' : 'var(--sky)') + `
   <div class="row"><button class="btn soft" data-all>${IC.play} ${t('Putar semua')}</button><button class="btn ghost" data-slow>${IC.slow} ${t('Pelan')}</button>${kind === 'listen' ? `<button class="btn ghost" data-show>${IC.eye} ${t('Tampilkan teks')}</button>` : ''}</div>
   <div class="passage" style="margin-top:12px" ${kind === 'listen' ? 'hidden' : ''}>${lines.map((l, i) => `<div class="ln row" data-ln="${i}" style="flex-wrap:nowrap;align-items:center"><div class="sp">${l[0] ? `<b class="small">${esc(l[0])}:</b> ` : ''}${zh(l[1])}<span class="tr" hidden>${esc(L({ id: r.tr[i][0], en: r.tr[i][1] }))}</span></div>${sayB(l[1])}</div>`).join('')}</div>
   <div class="row"><button class="btn ghost" data-tr>${t('Terjemahan')}</button></div>
   <div class="sec"><h2>${t('Soal')}</h2></div><button class="btn wide" data-q>${IC.play} ${t('Jawab {n} soal', { n: r.q.length })}</button>`;
  const lns = $$('.ln', v); const audio = lines.map(l => plain(l[1]));
  $('[data-all]', v).onclick = () => sayList(audio, { gap: 650, each: i => lns.forEach((x, j) => x.classList.toggle('hl', i === j)), done: () => lns.forEach(x => x.classList.remove('hl')) });
  $('[data-slow]', v).onclick = () => sayList(audio, { slow: true, gap: 800, each: i => lns.forEach((x, j) => x.classList.toggle('hl', i === j)), done: () => lns.forEach(x => x.classList.remove('hl')) });
  const sh = $('[data-show]', v); if (sh) sh.onclick = () => { $('.passage', v).hidden = false; sh.remove(); };
  $('[data-tr]', v).onclick = () => { $('.passage', v).hidden = false; $$('.passage .tr', v).forEach(x => x.hidden = !x.hidden); };
  $('[data-q]', v).onclick = () => { const k = kind === 'read' ? 'read' : 'listenT'; const qs = r.q.map((q, i) => Object.assign(textQ(r, q, k), { key: k + ':' + r.id + i, type: k, lv: r.lv, skill: SKILL[k] })); runSession(v, { title: L({ id: r.t[0], en: r.t[1] }), qs, onDone: res => { const d = LS.get('txtDone', {}); d[r.id] = Math.max(d[r.id] || 0, res.c); LS.set('txtDone', d); }, again: { fn: () => txtView(v, kind, id), back: kind } }); };
});
R.read = (v, id) => id ? txtView(v, 'read', id) : txtList(v, 'read');
R.listen = (v, id) => id ? txtView(v, 'listen', id) : txtList(v, 'listen');

/* ---------- PERJALANAN TUANTUAN ---------- */
R.story = (v, id) => need('txt').then(() => {
  const stars = LS.get('storyStars', {});
  if (!id) { v.innerHTML = pageHead(t('Perjalanan Tuantuan'), t('Sepuluh bab dari HSK 1 sampai HSK 3. Bantu Tuantuan memilih kalimat yang tepat.'), scene('cloud', 110), 'var(--lav)') +
    `<div class="path">${D.STORY.map((s, i) => `<a class="node" href="#/story/${s.id}"><span class="dot ${stars[s.id] ? 'done' : ''}">${i + 1}</span><span><small>${lv(s.lv)} ${'★'.repeat(stars[s.id] || 0)}${'☆'.repeat(3 - (stars[s.id] || 0))}</small><b>${esc(L({ id: s.t[0], en: s.t[1] }))}</b></span></a>`).join('')}</div>`; return; }
  const s = D.STORY.find(x => x.id === id) || D.STORY[0]; const ix = D.STORY.indexOf(s);
  let step = 0, right = 0;
  const draw2 = () => {
    if (step < s.q.length) {
      const q = s.q[step]; const opts = shuffle(q[2].map((o, i) => ({ o, ok: i === 0 })));
      $('.stq', v).innerHTML = `<div class="qcard"><div class="qhead"><span>${t('Pilihan')} ${step + 1}/${s.q.length}</span>${friend(s.fr, 40)}</div><p class="qins">${esc(IDN() ? q[0] : q[1])}</p><div class="opts">${opts.map((x, i) => `<button class="opt" data-i="${i}">${zh(x.o, { cap: false, cls: 'nopop' })}</button>`).join('')}</div><div class="fb"></div></div>`;
      $$('.stq .opt', v).forEach(b => b.onclick = () => { const x = opts[+b.dataset.i]; $$('.stq .opt', v).forEach((bb, j) => { bb.disabled = true; if (opts[j].ok) bb.classList.add('ok'); }); if (!x.ok) b.classList.add('no'); if (x.ok) { right++; sfx('ok'); } else sfx('no');
        const fb = $('.stq .fb', v); fb.className = 'fb on ' + (x.ok ? 'good' : 'bad'); fb.innerHTML = `<b class="h">${x.ok ? t('Tepat!') : t('Belum tepat, tidak apa-apa.')}</b><p>${esc(IDN() ? q[3] : q[4])}</p><button class="btn wide" data-n>${t('Lanjut')}</button>`; $('[data-n]', fb).onclick = () => { step++; draw2(); }; });
    } else {
      const st = right === s.q.length ? 3 : right >= 2 ? 2 : 1; stars[s.id] = Math.max(stars[s.id] || 0, st); LS.set('storyStars', stars); addXP(10 * right + 10); markActive();
      $('.stq', v).innerHTML = `<div class="card c-lav" style="text-align:center">${scene(st === 3 ? 'champion' : st === 2 ? 'kite' : 'wave', 140)}<h2>${'★'.repeat(st)}${'☆'.repeat(3 - st)}</h2><p>${t('{c} dari {n} pilihan tepat', { c: right, n: s.q.length })}</p><div class="row" style="justify-content:center">${D.STORY[ix + 1] ? `<a class="btn" href="#/story/${D.STORY[ix + 1].id}">${t('Bab berikutnya')} ›</a>` : `<a class="btn" href="#/story">${t('Semua bab')}</a>`}<button class="btn ghost" data-re>${t('Ulangi bab')}</button></div></div>`;
      $('[data-re]', v).onclick = () => R.story(v, id); sfx('win');
    }
  };
  v.innerHTML = pageHead(`${t('Bab')} ${ix + 1}: ${esc(L({ id: s.t[0], en: s.t[1] }))}`, lv(s.lv), scene(s.sc, 110), 'var(--lav)') + `
   <div class="row"><button class="btn soft" data-all>${IC.play} ${t('Putar semua')}</button><button class="btn ghost" data-tr>${t('Terjemahan')}</button></div>
   <div class="chat" style="margin-top:12px">${s.ln.map((l, i) => `<div class="msg ${l[0] === '团团' ? 'me' : ''}">${l[0] === '团团' ? tt({ size: 40 }) : friend(s.fr, 40)}<div class="bub"><b class="tiny">${esc(l[0])}</b><div>${zh(l[1])}</div><span class="tr" hidden>${esc(L({ id: s.tr[i][0], en: s.tr[i][1] }))}</span></div>${sayB(l[1])}</div>`).join('')}</div>
   <div class="sec"><h2>${t('Bantu Tuantuan')}</h2></div><div class="stq"></div>`;
  $('[data-all]', v).onclick = () => sayList(s.ln.map(l => plain(l[1])), { gap: 650 });
  $('[data-tr]', v).onclick = () => $$('.chat .tr', v).forEach(x => x.hidden = !x.hidden);
  draw2();
});

/* ---------- BERBICARA: bayangan, rekam, pengenalan suara ---------- */
const SPEAK_LINES = [[1, '你好 ，我 叫 安迪 。'], [1, '我 是 印度尼西亚 人 。'], [1, '这 个 多少 钱 ？'], [1, '我 想 喝 茶 。'], [1, '现在 几 点 ？'], [1, '谢谢 ，再见 ！'], [2, '我 去 过{guo} 北京 。'], [2, '今天 比 昨天 冷 。'], [2, '你 汉语 说 得 真 好 ！'], [2, '因为 下 雨 ，所以 我 没 去 。'], [3, '请 把 门 关 上 。'], [3, '我 越 学 越 喜欢 。'], [3, '如果 明天 下 雨 ，我们 就 不 去 了 。'], [3, '我 是 坐 飞机 来 的 。']];
const PROMPTS = [[1, ['Perkenalkan dirimu: nama, asal, umur, pekerjaan.', 'Introduce yourself: name, origin, age, job.']], [1, ['Ceritakan keluargamu.', 'Talk about your family.']], [1, ['Apa yang kamu makan dan minum hari ini?', 'What did you eat and drink today?']], [2, ['Ceritakan tempat yang pernah kamu kunjungi (pakai 过).', 'Talk about a place you\'ve been to (use 过).']], [2, ['Bandingkan dua kota (pakai 比).', 'Compare two cities (use 比).']], [2, ['Apa yang kamu lakukan akhir pekan lalu?', 'What did you do last weekend?']], [3, ['Ceritakan masalah dan cara menyelesaikannya (pakai 把/被).', 'Describe a problem and how you solved it (use 把/被).']], [3, ['Apa rencanamu setelah lulus HSK 3 (pakai 如果…就…)?', 'What will you do after passing HSK 3 (use 如果…就…)?']], [3, ['Ceritakan perjalanan paling berkesan (pakai 是…的).', 'Tell about your most memorable trip (use 是…的).']]];
function corrPrompt(kind, task, text) {
  const lang = LANGS[CFG.lang] || 'English';
  return `${IDN() ? 'Tolong koreksi tulisan bahasa Mandarin saya.' : 'Please correct my Mandarin ' + (kind === 'speak' ? 'speaking transcript' : 'writing') + '.'}
Level: HSK ${CFG.target || 1} (HSK 3.0). ${kind === 'speak' ? 'This is what I said (transcribed by my phone, may contain recognition errors).' : ''}
Task: ${task}
My text:
${text || '(…)'}

Please:
1. Rewrite it in correct, natural Simplified Chinese at my level, with pinyin (tone marks).
2. List each mistake: what I wrote → correction → short reason (grammar point, word choice, measure word, word order, tone/pinyin).
3. Point out words above HSK ${CFG.target || 1} and give a simpler alternative.
4. Give an estimated score out of 10 with one sentence of encouragement. This is practice, not an official HSK score.
Explain everything in ${lang}.`;
}
R.speak = v => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; const lvl = +CFG.target || 1;
  v.innerHTML = pageHead(t('Berbicara'), t('Tirukan, rekam, dan bandingkan. Penilaian nada otomatis belum akurat, jadi pakai telingamu sendiri.'), friend('monkey', 96), 'var(--sakura)') + `
  <div class="card"><h3>${t('Bayangan (shadowing)')}</h3><p class="small">${t('Putar contoh, tirukan segera, lalu rekam dan bandingkan.')}</p>
   <div class="row scroll">${[1, 2, 3].map(n => `<button class="chip ${n === lvl ? 'on' : ''}" data-sl="${n}">HSK ${n}</button>`).join('')}</div><div class="sll"></div></div>
  <div class="card" style="margin-top:12px"><h3>${t('Rekam & bandingkan')}</h3><div class="row"><button class="btn" data-rec>${IC.mic} ${t('Rekam')}</button><button class="btn ghost" data-stop disabled>${IC.stop} ${t('Berhenti')}</button><audio class="aud" controls hidden></audio></div><p class="small recmsg"></p></div>
  <div class="card" style="margin-top:12px"><h3>${t('Pengenalan suara (bonus)')}</h3><p class="small">${SR ? t('Ucapkan kalimat yang dipilih. Ponsel akan menuliskan apa yang ia dengar. Ini bukan penilaian nada.') : t('Browser ini belum mendukung pengenalan suara. Tidak apa-apa: rekam dan bandingkan dengan telingamu.')}</p>${SR ? `<button class="btn soft" data-sr>${IC.mic} ${t('Mulai mendengar')}</button><p class="srout"></p>` : ''}</div>
  <div class="card c-peach" style="margin-top:12px"><h3>${t('Latihan bicara bebas')}</h3><p class="small">${t('Bicara 1–2 menit. Ketik atau tempel transkripnya, lalu salin prompt koreksi untuk Claude.')}</p>
   <select class="pp">${PROMPTS.map((p, i) => `<option value="${i}">HSK ${p[0]} · ${esc(L({ id: p[1][0], en: p[1][1] }))}</option>`).join('')}</select>
   <div class="row" style="margin:10px 0"><button class="btn ghost" data-tm>${t('Timer 1 menit')}</button><b class="tmr"></b></div>
   <textarea class="ptx" rows="4" lang="zh-Hans" placeholder="${esc(t('Tulis atau tempel apa yang kamu ucapkan'))}"></textarea>
   <button class="btn" style="margin-top:10px" data-cp>${t('Salin prompt koreksi')}</button></div>`;
  let cur = SPEAK_LINES.find(x => x[0] === lvl)[1];
  const list = n => { $('.sll', v).innerHTML = SPEAK_LINES.filter(x => x[0] === n).map((x, i) => `<div class="ex1 row" style="flex-wrap:nowrap;align-items:center"><label class="sp row" style="flex-wrap:nowrap"><input type="radio" name="sl" ${x[1] === cur ? 'checked' : ''} data-t="${esc(x[1])}"> ${zh(x[1])}</label>${sayB(x[1])}${slowB(x[1])}</div>`).join(''); $$('[name=sl]', v).forEach(r => r.onchange = () => { cur = r.dataset.t; }); };
  list(lvl); $$('[data-sl]', v).forEach(b => b.onclick = () => { $$('[data-sl]', v).forEach(x => x.classList.remove('on')); b.classList.add('on'); cur = SPEAK_LINES.find(x => x[0] === +b.dataset.sl)[1]; list(+b.dataset.sl); });
  let mr = null, chunks = []; const msg = $('.recmsg', v);
  $('[data-rec]', v).onclick = async () => { if (!navigator.mediaDevices || !window.MediaRecorder) { msg.textContent = t('Perekaman belum didukung di browser ini.'); return; } try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); mr = new MediaRecorder(st); chunks = []; mr.ondataavailable = e => chunks.push(e.data); mr.onstop = () => { st.getTracks().forEach(x => x.stop()); const a = $('.aud', v); a.src = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })); a.hidden = false; msg.textContent = t('Putar rekamanmu, lalu putar contohnya. Apa bedanya?'); }; mr.start(); $('[data-stop]', v).disabled = false; $('[data-rec]', v).disabled = true; msg.textContent = t('Merekam… ucapkan kalimatnya.'); } catch (e) { msg.textContent = t('Mikrofon tidak diizinkan. Izinkan di Pengaturan → Safari → Mikrofon.'); } };
  $('[data-stop]', v).onclick = () => { if (mr && mr.state !== 'inactive') mr.stop(); $('[data-stop]', v).disabled = true; $('[data-rec]', v).disabled = false; const d = today(); d.n++; saveST(); addXP(3); };
  const srb = $('[data-sr]', v); if (srb) srb.onclick = () => { const r = new SR(); r.lang = 'zh-CN'; r.interimResults = false; r.maxAlternatives = 1; const out = $('.srout', v); out.textContent = t('Mendengarkan…'); r.onresult = e => { const heard = e.results[0][0].transcript.replace(/[，。？！,.!?\s]/g, ''); const target = plain(cur).replace(/[，。？！]/g, ''); const same = [...target].filter((c, i) => heard[i] === c).length; out.innerHTML = `${t('Terdengar')}: <span class="zh">${esc(heard)}</span><br>${t('Cocok')}: ${Math.round(same / target.length * 100)}% <span class="tiny mute">(${t('perkiraan kasar, bukan penilaian nada')})</span>`; }; r.onerror = () => { out.textContent = t('Belum bisa mendengar. Coba lagi di tempat yang tenang, atau izinkan mikrofon.'); }; try { r.start(); } catch (e) { out.textContent = t('Belum bisa mendengar.'); } };
  let tmI = null; $('[data-tm]', v).onclick = () => { clearInterval(tmI); let s = 60; const el2 = $('.tmr', v); el2.textContent = mmss(s); tmI = setInterval(() => { s--; el2.textContent = mmss(s); if (s <= 0) { clearInterval(tmI); sfx('win'); } }, 1000); }; cleanup = () => clearInterval(tmI);
  $('[data-cp]', v).onclick = () => { const p = PROMPTS[+$('.pp', v).value]; copyText(corrPrompt('speak', L({ id: p[1][0], en: p[1][1] }), $('.ptx', v).value.trim())); };
};
/* ---------- 书写 ---------- */
const WRITE_TASKS = [[1, ['Tulis 3 kalimat tentang dirimu.', 'Write 3 sentences about yourself.']], [1, ['Tulis jadwalmu besok dengan jam.', 'Write tomorrow\'s schedule with times.']], [2, ['Tulis pesan WeChat mengajak teman makan.', 'Write a WeChat message inviting a friend to eat.']], [2, ['Bandingkan dua musim (pakai 比).', 'Compare two seasons (use 比).']], [3, ['Tulis 80 aksara tentang hobimu (pakai 越来越).', 'Write 80 characters about your hobby (use 越来越).']], [3, ['Ceritakan kejadian lucu (pakai 把 atau 被).', 'Write about a funny incident (use 把 or 被).']]];
R.write = v => {
  v.innerHTML = pageHead('书写', t('Susun kalimat, tulis aksara, lalu minta koreksi.'), friend('silkworm', 96), 'var(--peach)') + `
  <div class="grid"><button class="tile" style="--tc:var(--sky)" data-m="order"><b>${t('Susun kalimat')}</b><span>${t('8 soal')}</span>${friend('elephant', 50)}</button><button class="tile" style="--tc:var(--mint)" data-m="write"><b>${t('Tulis aksara (ketik)')}</b><span>${t('8 soal')}</span>${friend('cat', 50)}</button><a class="tile" style="--tc:var(--sakura)" href="#/hanzi"><b>${t('Tulis dengan jari')}</b><span>${t('urutan goresan')}</span>${friend('dragon', 50)}</a></div>
  <div class="card c-peach" style="margin-top:14px"><h3>${t('Menulis bebas + koreksi')}</h3><select class="wt">${WRITE_TASKS.map((p, i) => `<option value="${i}">HSK ${p[0]} · ${esc(L({ id: p[1][0], en: p[1][1] }))}</option>`).join('')}</select>
   <textarea class="wtx" rows="6" lang="zh-Hans" style="margin-top:10px" placeholder="${esc(t('Tulis dalam aksara Mandarin'))}"></textarea><p class="tiny mute wc"></p>
   <button class="btn" data-cp>${t('Salin prompt koreksi')}</button><p class="tiny mute">${t('Tempel prompt ini di Claude. Hasilnya latihan, bukan nilai resmi.')}</p></div>`;
  $$('[data-m]', v).forEach(b => b.onclick = () => runSession(v, { title: '书写', qs: draw(8, x => x.type === b.dataset.m && x.lv <= Math.max(1, +CFG.target || 1)), again: { fn: () => R.write(v), back: 'write' } }));
  const tx = $('.wtx', v); const saved = LS.get('wdraft', ''); tx.value = saved; const cnt = () => { $('.wc', v).textContent = t('{n} aksara', { n: [...tx.value].filter(c => HAN.test(c)).length }); LS.set('wdraft', tx.value); }; tx.oninput = cnt; cnt();
  $('[data-cp]', v).onclick = () => { const p = WRITE_TASKS[+$('.wt', v).value]; copyText(corrPrompt('write', L({ id: p[1][0], en: p[1][1] }), tx.value.trim())); };
};

/* ---------- HARI UJIAN ---------- */
const HSK_CHECKED = '2026-12-25';
R.examday = v => {
  const ck = LS.get('examCk', {}); const items = ['Paspor / kartu identitas yang sama dengan saat mendaftar', 'Kartu ujian (准考证) dicetak atau tersimpan', 'Pensil 2B, penghapus (ujian kertas)', 'Datang 30 menit lebih awal', 'Cek lokasi dan rute sehari sebelumnya', 'Tidur cukup dan sarapan', 'Ponsel dimatikan dan disimpan', 'Untuk ujian komputer: latihan mengetik pinyin'];
  v.innerHTML = pageHead(t('Hari ujian'), `<span class="zh">考试日</span> · ${t('Dicek pada {d}', { d: HSK_CHECKED })}`, friend('turtle', 96), 'var(--aqua)') + `
  <div class="card c-sky"><h3>${t('Versi HSK yang berlaku')}</h3><p>${t('Pusat ujian resmi menerbitkan silabus HSK 3.0 pada November 2025. Ujian reguler HSK 3.0 level 1–6 mulai dipakai di seluruh dunia sejak 13 Desember 2026. Beberapa pusat mungkin masih menjalankan format lama untuk sementara, jadi selalu cek pengumuman pusat ujianmu.')}</p>
   <p class="small">${t('Aplikasi ini memakai HSK 3.0 sebagai bawaan. Kamu bisa memilih format HSK 2.0 di Simulasi atau Profil.')}</p></div>
  <div class="sec"><h2>${t('Perbandingan format')}</h2></div>
  <div class="card" style="overflow-x:auto"><table><tr><th></th><th>HSK 3.0</th><th>HSK 2.0</th></tr>
   <tr><td>HSK 1</td><td>${t('40 soal, ±40 menit: 听力 20, 阅读 20. Kosakata 300.')}</td><td>${t('40 soal, ±40 menit. Kosakata 150. Lulus 120/200.')}</td></tr>
   <tr><td>HSK 2</td><td>${t('60 soal, ±60 menit: 听力 25, 阅读 25, 书写 10. Kosakata 500.')}</td><td>${t('60 soal, ±55 menit. Kosakata 300. Lulus 120/200.')}</td></tr>
   <tr><td>HSK 3</td><td>${t('70 soal, ±83 menit + tes bicara ±15 menit. Kosakata 1.000.')}</td><td>${t('80 soal, ±90 menit (听力 40, 阅读 30, 书写 10). Kosakata 600. Lulus 180/300.')}</td></tr>
   <tr><td>${t('Pinyin')}</td><td>${t('Ada di soal HSK 1 dan 2')}</td><td>${t('Ada di soal HSK 1 dan 2')}</td></tr></table>
   <p class="tiny mute">${t('Rincian per bagian HSK 2 dan HSK 3 versi 3.0 bisa berbeda antarpusat ujian; angka di sini rangkuman dari sumber resmi dan contoh soal yang dipublikasikan.')}</p></div>
  <div class="sec"><h2>${t('Alur di hari ujian')}</h2></div>
  <div class="card">${['Datang, tunjukkan identitas, simpan barang.', 'Duduk sesuai nomor; dengarkan pengawas.', 'Isi data diri di lembar/komputer.', '听力: audio diputar sesuai aturan resmi (di HSK 3, dua kali). Jawab langsung, jangan menunggu.', '阅读: atur waktu, lewati soal sulit dulu.', '书写: periksa urutan kata dan tanda baca.', 'Untuk HSK 3.0 level 3: tes bicara setelah tes tertulis.'].map((s, i) => `<div class="step"><span class="n">${i + 1}</span><div>${richZh(t(s))}</div></div>`).join('')}</div>
  <div class="sec"><h2>${t('Daftar bawaan')}</h2></div>
  <div class="card">${items.map((s, i) => `<label class="row" style="padding:6px 0"><input type="checkbox" data-ck="${i}" ${ck[i] ? 'checked' : ''}> <span class="sp">${richZh(t(s))}</span></label>`).join('')}</div>
  <div class="sec"><h2>${t('Tips')}</h2></div>
  <div class="card c-mint">${['Jangan meninggalkan jawaban kosong: tidak ada pengurangan nilai untuk jawaban salah.', 'Di 听力, perhatikan koreksi seperti 不是…是… dan kata negatif.', 'Di 阅读, cari kalimat bukti sebelum memilih.', 'Kerjakan simulasi minimal sekali seminggu dengan timer.'].map(s => `<p>• ${richZh(t(s))}</p>`).join('')}</div>
  <div class="sec"><h2>HSKK</h2></div>
  <div class="card"><p>${t('HSKK adalah ujian berbicara terpisah dengan tiga tingkat: dasar (初级), menengah (中级), dan mahir (高级). Isinya mengulang kalimat, menjawab pertanyaan, dan bercerita singkat. Cek jadwal dan biaya di pusat ujian terdekat.')}</p><a class="btn soft" href="#/speak">${t('Latihan berbicara')}</a></div>
  <div class="sec"><h2>${t('Tautan resmi')}</h2></div>
  <div class="card"><p><a href="https://www.chinesetest.cn" target="_blank" rel="noopener">chinesetest.cn</a> · ${t('situs resmi pendaftaran dan pengumuman HSK')}</p><p><a href="https://www.chinesetest.cn/userupload/" target="_blank" rel="noopener">${t('Unduhan resmi (silabus, contoh soal)')}</a></p>
   <p class="tiny mute">${t('Aplikasi ini tidak berafiliasi dengan penyelenggara HSK. Semua soal di aplikasi ini ditulis sendiri, bukan salinan soal resmi. Skor simulasi hanya perkiraan.')}</p></div>`;
  $$('[data-ck]', v).forEach(c => c.onchange = () => { const o = LS.get('examCk', {}); o[c.dataset.ck] = c.checked; LS.set('examCk', o); });
};

/* ---------- LAB PELAFALAN (dari versi lama) ---------- */
R.lab = v => {
  const cats = Object.entries(D.LABCAT);
  v.innerHTML = pageHead(t('Lab pelafalan'), t('Bunyi yang paling sering keliru bagi penutur Indonesia.'), friend('otter', 96), 'var(--sky)') +
   cats.map(([k, c]) => `<div class="sec"><h2>${esc(c[0])}</h2></div><div class="card c-sky"><b>${esc(IDN() ? c[1] : c[2])}</b><p class="small">${esc(IDN() ? c[3] : c[4])}</p></div>
   <div class="grid" style="margin-top:10px">${D.LAB.filter(x => x[2] === k).map(x => `<div class="card"><div class="row">${hz(x[0], x[1], 'big')}<span class="sp"></span>${sayB(x[0])}${slowB(x[0])}</div><b>${esc(IDN() ? x[5] : x[6])}</b><p class="small">${esc(IDN() ? x[3] : x[4])}</p></div>`).join('')}</div>`).join('') +
   `<div class="sec"><h2>${t('Pasangan nada')}</h2></div><div class="ptab">${D.PAIRS.map(p => `<button class="pcell" data-say="${p[0]}">${hz(p[0], p[1])}</button>`).join('')}</div>`;
};
