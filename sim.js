/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
'use strict';
/* Mandarin Cifocus · Simulasi HSK 1–3 (format 3.0 bawaan, 2.0 opsional). Semua soal ditulis/dirakit sendiri, bukan soal resmi. Skor hanyalah perkiraan. */
const SIMFMT = {
  '3': {
    1: { min: 40, sec: [['听力', [['picL', 5], ['qaL', 5], ['sentPicL', 5], ['lisQ', 5]]], ['阅读', [['sentPic', 5], ['fillR', 5], ['qaR', 5], ['readQ', 5]]]] },
    2: { min: 60, sec: [['听力', [['sentPicL', 5], ['lisQ', 10], ['lisQ', 10]]], ['阅读', [['sentPic', 5], ['fillR', 10], ['readQ', 10]]], ['书写', [['order', 5], ['writeHz', 5]]]], est: 1 },
    3: { min: 83, sec: [['听力', [['sentPicL', 10], ['lisQ', 10], ['lisQ', 10]]], ['阅读', [['fillR', 10], ['qaR', 10], ['readQ', 10]]], ['书写', [['order', 5], ['writeHz', 5]]]], est: 1, speak: 1 }
  },
  '2': {
    1: { min: 40, sec: [['听力', [['tfPicL', 5], ['sentPicL', 5], ['sentPicL', 5], ['lisQ', 5]]], ['阅读', [['wordPic', 5], ['sentPic', 5], ['qaR', 5], ['fillR', 5]]]] },
    2: { min: 55, sec: [['听力', [['sentPicL', 10], ['sentPicL', 10], ['lisQ', 15]]], ['阅读', [['sentPic', 5], ['fillR', 5], ['tfR', 5], ['qaR', 10]]]] },
    3: { min: 90, sec: [['听力', [['sentPicL', 10], ['tfL', 10], ['lisQ', 20]]], ['阅读', [['qaR', 10], ['fillR', 10], ['readQ', 10]]], ['书写', [['order', 5], ['writeHz', 5]]]] }
  }
};
const PART_INS = {
  picL: 'Dengarkan kata, pilih gambarnya.', qaL: 'Dengarkan pertanyaan, pilih jawaban yang cocok.', sentPicL: 'Dengarkan kalimat, pilih gambar yang cocok.', lisQ: 'Dengarkan, lalu jawab.', tfPicL: 'Dengarkan. Apakah gambar cocok?', tfL: 'Dengarkan. Benar atau salah?',
  sentPic: 'Baca kalimat, pilih gambar yang cocok.', wordPic: 'Apakah kata cocok dengan gambar?', fillR: 'Pilih kata untuk titik-titik.', qaR: 'Pilih jawaban yang cocok.', readQ: 'Baca, lalu jawab.', tfR: 'Benar atau salah?', order: 'Susun kalimat.', writeHz: 'Tulis aksara untuk pinyin ini.'
};
const picWords = lvN => W.filter(w => w.lv <= lvN && D.PIC[w.h]);
const picOpts = (w, n = 3) => optSet(pic(D.PIC[w.h]), shuffle(uniq(picWords(3).filter(x => D.PIC[x.h] !== D.PIC[w.h]), x => D.PIC[x.h])).slice(0, n - 1).map(x => pic(D.PIC[x.h])));
const audBtn = `<div class="qaud"><button class="say" data-simplay="1" aria-label="audio">${IC.vol}</button><span class="small plays"></span></div>`;
const SG = {
  picL: lvN => { const w = pick(picWords(lvN)); return { audio: [w.h], body: audBtn, opts: picOpts(w), why: whyWord(w), w, skill: 'listen' }; },
  sentPicL: lvN => { const w = pick(picWords(lvN).filter(x => x.ex)); return { audio: [plain(w.ex)], body: audBtn, opts: picOpts(w, 4), why: { id: plain(w.ex) + ' → ' + w.h, en: plain(w.ex) + ' → ' + w.h }, w, skill: 'listen' }; },
  tfPicL: lvN => { const w = pick(picWords(lvN)); const truth = Math.random() < .5; const shown = truth ? w : pick(picWords(lvN).filter(x => D.PIC[x.h] !== D.PIC[w.h])); return { audio: [w.h], body: `<div class="qbig">${pic(D.PIC[shown.h])}</div>` + audBtn, opts: [{ v: 'T', h: '✓', ok: truth }, { v: 'F', h: '✕', ok: !truth }], c2: 1, why: whyWord(w), w, skill: 'listen' }; },
  qaL: lvN => { const p = pick(D.QA.filter(x => x[2] <= lvN)); const ds = shuffle(D.QA.filter(x => x !== p && x[1] !== p[1])).slice(0, 2); return { audio: [plain(p[0])], body: audBtn, opts: optSet(zh(p[1], { cap: false }), ds.map(x => zh(x[1], { cap: false }))), why: { id: plain(p[0]) + ' → ' + plain(p[1]), en: plain(p[0]) + ' → ' + plain(p[1]) }, skill: 'listen' }; },
  lisQ: lvN => { const r = pick(D.LISTEN.filter(x => x.lv === lvN || (lvN > 1 && x.lv === lvN - 1 && Math.random() < .3))); const q = pick(r.q); const x = textQ(r, q, 'listenT'); return Object.assign(x, { body: audBtn + `<div class="qins">${zh(q[1])}</div>`, skill: 'listen' }); },
  tfL: lvN => { const w = pick(W.filter(x => x.lv <= lvN && x.ex)); const other = pick(W.filter(x => x.lv <= lvN && x.ex && x !== w)); const truth = Math.random() < .5; return { audio: [plain(w.ex)], body: audBtn + `<div class="qins">★ ${zh(truth ? w.ex : other.ex)}</div>`, opts: [{ v: 'T', h: '对 · ' + t('Benar'), ok: truth }, { v: 'F', h: '错 · ' + t('Salah'), ok: !truth }], c2: 1, why: { id: plain(w.ex), en: plain(w.ex) }, w, skill: 'listen' }; },
  sentPic: lvN => { const w = pick(picWords(lvN).filter(x => x.ex)); return { body: `<div class="qsent">${zh(w.ex)}</div>`, opts: picOpts(w, 4), why: { id: w.exId, en: w.exEn }, w, skill: 'read' }; },
  wordPic: lvN => { const w = pick(picWords(lvN)); const truth = Math.random() < .5; const shown = truth ? w : pick(picWords(lvN).filter(x => D.PIC[x.h] !== D.PIC[w.h])); return { body: `<div class="qbig">${pic(D.PIC[shown.h])}</div><div class="qsent">${hz(w.h, w.p)}</div>`, opts: [{ v: 'T', h: '✓', ok: truth }, { v: 'F', h: '✕', ok: !truth }], c2: 1, why: whyWord(w), w, skill: 'read' }; },
  fillR: lvN => { for (let k = 0; k < 30; k++) { const w = pick(W.filter(x => x.lv === lvN || x.lv === lvN - 1)); const q = G.fill(w); if (q) return Object.assign(q, { skill: 'grammar' }); } },
  qaR: lvN => { const p = pick(D.QA.filter(x => x[2] <= lvN)); const ds = shuffle(D.QA.filter(x => x !== p && x[1] !== p[1])).slice(0, 3); return { body: `<div class="qsent">${zh(p[0])}</div>`, opts: optSet(zh(p[1], { cap: false }), ds.map(x => zh(x[1], { cap: false }))), why: { id: plain(p[0]) + ' → ' + plain(p[1]), en: plain(p[0]) + ' → ' + plain(p[1]) }, skill: 'read' }; },
  readQ: lvN => { const r = pick(D.READ.filter(x => x.lv === lvN)); const q = pick(r.q); return Object.assign(textQ(r, q, 'read'), { skill: 'read' }); },
  tfR: lvN => { const r = pick(D.READ.filter(x => x.lv <= lvN)); const q = pick(r.q.filter(x => x[0] === 'tf')) || r.q[0]; return Object.assign(textQ(r, q, 'read'), { skill: 'read' }); },
  order: lvN => { for (let k = 0; k < 40; k++) { const q = G.order(pick(W.filter(x => x.lv === lvN || x.lv === lvN - 1))); if (q) return Object.assign(q, { skill: 'write' }); } },
  writeHz: lvN => { for (let k = 0; k < 40; k++) { const w = pick(W.filter(x => ONE(x) && x.lv <= lvN && x.ex)); const s = w.ex.split(/\s+/); const i = s.findIndex(x => x.replace(/\{.*\}/, '') === w.h); if (i < 0) continue; return { body: `<div class="qsent">${zh(s.slice(0, i).join(' '))} <span class="blank">${esc(w.p)}</span> ${zh(s.slice(i + 1).join(' '))}</div>`, input: 'hz', target: w.h, why: whyWord(w), w, skill: 'write' }; } }
};
function buildPack(ver, lvN, p) {
  const fmt = SIMFMT[ver][lvN]; const orig = Math.random; Math.random = seeded(ver * 1000 + lvN * 100 + p * 7 + 3); const qs = [];
  try { fmt.sec.forEach(([sn, parts]) => parts.forEach(([ty, n], pi) => { const seen = new Set(); for (let k = 0, tries = 0; k < n && tries < n * 8; tries++) { const q = SG[ty](lvN); if (!q) continue; const sig = q.body + (q.opts || []).map(o => o.h).join(); if (seen.has(sig)) continue; seen.add(sig); qs.push(Object.assign(q, { sec: sn, part: pi + 1, ty, ins: t(PART_INS[ty]) })); k++; } })); }
  finally { Math.random = orig; }
  qs.forEach(q => { if (q.order) q._sh = (() => { let s; do s = shuffle(q.order); while (q.order.length > 1 && s.join('') === q.order.join('')); return s; })(); });
  return qs;
}
R.sim = v => need('txt').then(() => {
  const cur = LS.get('simcur', null); const ver = LS.get('simVer', CFG.hskVer || '3'); const hist = LS.get('simh', []);
  v.innerHTML = pageHead(t('Simulasi'), t('Latihan ujian dengan timer. Soal buatan sendiri; skor hanya perkiraan, bukan nilai resmi.'), tt({ size: 110, eyes: 'open', props: ['scroll'] }), 'var(--sky)') + `
   ${cur ? `<div class="card c-peach"><b>${t('Simulasi belum selesai')}</b><p class="small">HSK ${cur.lv} · ${cur.ver === '3' ? 'HSK 3.0' : 'HSK 2.0'} · ${t('Paket')} ${cur.p} · ${Object.keys(cur.ans).length}/${cur.qs.length} ${t('terjawab')}</p><div class="row"><button class="btn" data-res>${t('Lanjutkan')}</button><button class="btn ghost" data-drop>${t('Buang')}</button></div></div>` : ''}
   <div class="seg3 two">${[['3', 'HSK 3.0'], ['2', 'HSK 2.0']].map(([k, n]) => `<button class="${ver === k ? 'on' : ''}" data-ver="${k}">${n}</button>`).join('')}</div>
   ${[1, 2, 3].map(n => { const f = SIMFMT[ver][n]; const tot = f.sec.reduce((a, s) => a + s[1].reduce((b, p) => b + p[1], 0), 0); return `<div class="card simc s-${['', 'sakura', 'peach', 'lav'][n]}"><div class="simh">${scene(['', 'wave', 'reading', 'graduate'][n], 86)}<div><h2>HSK ${n}</h2><span class="small"><b>${tot}</b> ${t('soal')} · <b>${f.min}</b> ${t('menit')}</span></div></div>
     <p class="small">${f.sec.map(s => `${s[0]} ${s[1].reduce((b, p) => b + p[1], 0)}`).join(' · ')}${f.est ? ' · <i>' + t('susunan bagian perkiraan') + '</i>' : ''}${f.speak ? ' · ' + t('tes bicara terpisah (latih di halaman Berbicara)') : ''}</p>
     <div class="g3b">${[1, 2, 3].map(p => { const h = hist.filter(x => x.lv === n && x.ver === ver && x.p === p).slice(-1)[0]; return `<button class="btn ${h ? 'soft' : ''}" data-go="${n}-${p}">${t('Paket')} ${p}${h ? `<small>${h.sc}/${h.max}</small>` : ''}</button>`; }).join('')}</div></div>`; }).join('')}
   <p class="tiny mute" style="margin-top:12px">${t('Struktur mengikuti informasi resmi yang dicek pada {d}. Lihat Hari ujian untuk detail dan tautan.', { d: HSK_CHECKED })}</p>`;
  $$('[data-ver]', v).forEach(b => b.onclick = () => { LS.set('simVer', b.dataset.ver); R.sim(v); });
  $$('[data-go]', v).forEach(b => b.onclick = () => { const [n, p] = b.dataset.go.split('-').map(Number); if (cur && !confirm(t('Simulasi yang belum selesai akan dibuang. Lanjut?'))) return; const st = { ver, lv: n, p, qs: buildPack(+ver, n, p), ans: {}, plays: {}, used: 0, i: 0 }; LS.set('simcur', st); go('exam'); });
  const r = $('[data-res]', v); if (r) r.onclick = () => go('exam');
  const d = $('[data-drop]', v); if (d) d.onclick = () => { LS.del('simcur'); R.sim(v); };
});
R.exam = v => need('txt').then(() => {
  const st = LS.get('simcur', null); if (!st) return go('sim');
  const fmt = SIMFMT[st.ver][st.lv]; const total = fmt.min * 60; const maxPlay = 2; let t0 = Date.now() - (st.used || 0) * 1000; let iv;
  document.body.classList.add('insim'); enterSession({ title: `HSK ${st.lv} · ${t('Paket')} ${st.p}`, quit: () => { save(); toast(t('Simulasi tersimpan. Lanjutkan kapan saja.')); go('sim'); } }); document.body.classList.toggle('simPy', st.lv <= 2); document.body.classList.toggle('simNoPy', st.lv === 3);
  const save = () => { st.used = (Date.now() - t0) / 1000; LS.set('simcur', st); };
  const show = () => {
    const q = st.qs[st.i]; const a = st.ans[st.i];
    v.innerHTML = `<div class="timer"><span class="tl"></span></div><div class="notap">
     <div class="qtag"><b>HSK ${st.lv} · ${st.ver === '3' ? '3.0' : '2.0'} · ${t('Paket')} ${st.p}</b><span>${q.sec} · ${t('Bagian')} ${q.part}</span></div>
     <div class="qbar"><i style="width:${Object.keys(st.ans).length / st.qs.length * 100}%"></i></div>
     <div class="qcard"><div class="qhead"><span>${st.i + 1} / ${st.qs.length}</span></div><div class="qins">${esc(q.ins)}</div>${q.body || ''}<div class="ansarea"></div></div>
     <div class="row" style="margin-top:12px"><button class="btn ghost" data-pv ${st.i ? '' : 'disabled'}>‹ ${t('Sebelumnya')}</button><span class="sp"></span><button class="btn" data-nx>${st.i + 1 < st.qs.length ? t('Berikutnya') + ' ›' : t('Kumpulkan')}</button></div>
     <details style="margin-top:14px"><summary class="small">${t('Lompat ke soal')}</summary><div class="pgrid" style="margin-top:8px">${st.qs.map((_, j) => `<button data-j="${j}" style="${st.ans[j] != null ? 'background:var(--lav)' : ''}${j === st.i ? ';outline:3px solid var(--acc)' : ''}">${j + 1}</button>`).join('')}</div></details>
     <div class="row" style="margin-top:12px"><button class="btn ghost" data-quit>${t('Simpan & keluar')}</button><button class="btn soft" data-sub>${t('Kumpulkan sekarang')}</button></div></div>`;
    const area = $('.ansarea', v);
    if (q.opts) { area.innerHTML = `<div class="opts ${q.c2 || q.opts.length === 2 ? 'c2' : ''} ${q.opts[0] && /class="pic"/.test(q.opts[0].h) ? 'c2' : ''}">${q.opts.map(x => `<button class="opt ${a === x.v ? 'sel' : ''}" data-v="${x.v}" style="${a === x.v ? 'border-color:var(--acc);background:var(--lav)' : ''}">${x.h}</button>`).join('')}</div>`; $$('.opt', area).forEach(b => b.onclick = () => { st.ans[st.i] = b.dataset.v; save(); sfx('tap'); show(); }); }
    else if (q.order) { const picked = a ? a.split('\u0001') : []; area.innerHTML = `<div class="ans">${picked.map((x, j) => `<button class="seg" data-j2="${j}">${esc(x)}</button>`).join('')}</div><div class="pool">${q._sh.filter(x => !picked.includes(x)).map(x => `<button class="seg" data-p="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
      $$('[data-p]', area).forEach(b => b.onclick = () => { picked.push(b.dataset.p); st.ans[st.i] = picked.join('\u0001'); save(); show(); }); $$('[data-j2]', area).forEach(b => b.onclick = () => { picked.splice(+b.dataset.j2, 1); if (picked.length) st.ans[st.i] = picked.join('\u0001'); else delete st.ans[st.i]; save(); show(); }); }
    else if (q.input) { area.innerHTML = `<input class="tin" lang="zh-Hans" value="${esc(a || '')}" aria-label="${esc(t('Jawaban'))}">`; $('.tin', area).oninput = e => { if (e.target.value.trim()) st.ans[st.i] = e.target.value.trim(); else delete st.ans[st.i]; save(); }; }
    const pb = $('[data-simplay]', v); if (pb) { const left = () => maxPlay - (st.plays[st.i] || 0); $('.plays', v).textContent = t('{n}× putar tersisa', { n: left() }); pb.disabled = left() <= 0; pb.onclick = () => { if (left() <= 0) return; st.plays[st.i] = (st.plays[st.i] || 0) + 1; save(); $('.plays', v).textContent = t('{n}× putar tersisa', { n: left() }); pb.disabled = left() <= 0; sayList(q.audio, { gap: 700 }); }; }
    $('[data-pv]', v).onclick = () => { st.i--; save(); show(); };
    $('[data-nx]', v).onclick = () => { if (st.i + 1 < st.qs.length) { st.i++; save(); show(); window.scrollTo(0, 0); } else submit(); };
    $$('[data-j]', v).forEach(b => b.onclick = () => { st.i = +b.dataset.j; save(); show(); });
    $('[data-quit]', v).onclick = () => { save(); go('sim'); };
    $('[data-sub]', v).onclick = () => { if (confirm(t('Kumpulkan jawaban sekarang?'))) submit(); };
    tick();
  };
  const tick = () => { const left = total - (Date.now() - t0) / 1000; const tl = $('.tl', v); if (tl) tl.textContent = mmss(left); if (left <= 0) { toast(t('Waktu habis. Jawaban dikumpulkan.')); submit(); } };
  iv = setInterval(tick, 1000);
  const submit = () => {
    clearInterval(iv); stopSay(); document.body.classList.remove('insim', 'simPy', 'simNoPy');
    const okOf = (q, a) => a == null ? false : q.opts ? !!(q.opts.find(x => x.v === a) || {}).ok : q.order ? a.split('\u0001').join('') === q.order.join('') : q.input ? a.replace(/[\s，。？！,.!?]/g, '') === q.target : false;
    const secs = {}; const wrongTy = {}; st.qs.forEach((q, i) => { const s = secs[q.sec] || (secs[q.sec] = { n: 0, c: 0 }); s.n++; const ok = okOf(q, st.ans[i]); if (ok) s.c++; else wrongTy[q.ty] = (wrongTy[q.ty] || 0) + 1; record(Object.assign({}, q, { key: 'sim:' + q.ty }), ok); });
    const names = Object.keys(secs); const scores = names.map(n => Math.round(secs[n].c / secs[n].n * 100)); const sc = scores.reduce((a, b) => a + b, 0), max = names.length * 100;
    const passLine = st.ver === '2' ? (st.lv === 3 ? 180 : 120) : Math.round(max * .6); const pass = sc >= passLine;
    const h = LS.get('simh', []); h.push({ d: dkey(), lv: st.lv, ver: st.ver === '3' ? '3.0' : '2.0', p: st.p, sc, max, pass }); LS.set('simh', h.slice(-60)); addXP(Math.round(sc / 5)); markActive();
    const rev = st.qs.map((q, i) => ({ q, a: st.ans[i], ok: okOf(q, st.ans[i]) }));
    LS.del('simcur'); leaveSession(); setBar({ on: 1, title: '', back: () => go('sim') });
    v.innerHTML = pageHead(t('Hasil simulasi'), `HSK ${st.lv} · ${st.ver === '3' ? 'HSK 3.0' : 'HSK 2.0'} · ${t('Paket')} ${st.p}`, scene(pass ? 'graduate' : 'reading', 110), pass ? 'var(--mint)' : 'var(--peach)') + `
     <div class="scrollb" style="margin-top:12px">${names.map((n, i) => `<div><b>${scores[i]}</b><span>${n} /100</span></div>`).join('')}</div>
     <div class="card" style="margin-top:16px"><h2>${sc} / ${max}</h2><p>${pass ? `<span class="v">${t('Perkiraan: lulus')}</span>` : `<span class="x">${t('Perkiraan: belum lulus')}</span>`} · ${t('batas perkiraan {n}', { n: passLine })}</p>
      <p class="tiny mute">${st.ver === '2' ? t('Batas lulus HSK 2.0: 120/200 (HSK 1–2), 180/300 (HSK 3).') : t('Batas lulus HSK 3.0 di sini adalah perkiraan 60%. Cek aturan resmi di Hari ujian.')} ${t('Ini bukan nilai resmi dan tidak menjamin kelulusan.')}</p></div>
     <div class="sec"><h2>${t('Yang perlu diulang')}</h2></div><div class="card">${Object.entries(wrongTy).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<p>${esc(t(PART_INS[k]))} · <b>${n}</b></p>`).join('') || `<p>${t('Sempurna! Tidak ada.')}</p>`}<div class="row"><a class="btn soft" href="#/review">${t('Lentera kesalahan')}</a><a class="btn ghost" href="#/sim">${t('Simulasi lain')}</a></div></div>
     <div class="sec"><h2>${t('Pembahasan')}</h2></div>${rev.map((x, i) => `<details class="card" style="margin:8px 0"><summary>${i + 1}. ${x.ok ? '<span class="v">✓</span>' : '<span class="x">✕</span>'} ${esc(x.q.sec)} · ${esc(t(PART_INS[x.q.ty]))}</summary>${x.q.audio ? `<div class="passage">${x.q.audio.map(s => `<div class="zh">${esc(s)}</div>`).join('')}</div>` : ''}${x.q.body ? x.q.body.replace(/data-simplay="1"/g, 'disabled') : ''}${x.q.opts ? `<div class="opts">${x.q.opts.map(o => `<div class="opt ${o.ok ? 'ok' : x.a === o.v ? 'no' : ''}">${o.h}</div>`).join('')}</div>` : ''}${x.q.order ? `<p>${t('Jawaban')}: ${zh(x.q.order.join(' '))}</p>` : ''}${x.q.input ? `<p>${t('Jawaban')}: <span class="zh">${esc(x.q.target)}</span> · ${t('kamu')}: ${esc(x.a || '—')}</p>` : ''}<p class="small">${esc(L(x.q.why))}</p></details>`).join('')}`;
    $$('.tx', v).forEach(e => e.hidden = false);
  };
  cleanup = () => { clearInterval(iv); save(); document.body.classList.remove('insim', 'simPy', 'simNoPy'); };
  show();
});
