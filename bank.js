/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
'use strict';
/* Mandarin Cifocus · bank soal, pemeriksa jawaban, sesi latihan, perayaan.
   Setiap soal punya kunci unik (key). Kunci yang sudah keluar disimpan supaya soal tidak berulang sampai bank habis. */
const SEEN = new Set(LS.get('seen', []));
const saveSeen = () => { const a = [...SEEN]; LS.set('seen', a.length > 6000 ? a.slice(-6000) : a); };
const wordsLv = (lv, f) => W.filter(w => (!lv || w.lv <= lv) && (!f || f(w)));
const ONE = w => [...w.h].length === 1;
const isNoun = w => /^n/.test(w.pos);
const TYPE_NAME = { say: 'Kalimat sehari-hari',
  pic: 'Gambar → kata', mean: 'Arti kata', rev: 'Pilih aksara', listen: 'Dengar & pilih', lmean: 'Dengar & arti', tone: 'Tebak nada', py2hz: 'Pinyin → aksara', hz2py: 'Aksara → pinyin',
  dict: 'Dikte pinyin', tf: 'Benar / salah', fill: 'Isi titik-titik', order: 'Susun kalimat', qa: 'Pasangkan tanya-jawab', mw: 'Kata bantu bilangan', err: 'Cari kesalahan', read: 'Bacaan singkat',
  write: 'Tulis aksara', num: 'Angka', money: 'Uang', time: 'Jam', date: 'Tanggal', phone: 'Nomor telepon', tonegen: 'Nada acak', mpq: 'Pasangan minimal', sandhi: 'Perubahan nada', listenT: '听力', rad: 'Radikal', simi: 'Aksara kembar', cy: 'Chengyu'
};
const SKILL = { pic: 'vocab', mean: 'vocab', rev: 'vocab', listen: 'listen', lmean: 'listen', tone: 'tone', py2hz: 'pinyin', hz2py: 'pinyin', dict: 'pinyin', tf: 'read', fill: 'grammar', order: 'write', qa: 'read', mw: 'grammar', err: 'grammar', read: 'read', write: 'write', num: 'listen', money: 'listen', time: 'listen', date: 'listen', phone: 'listen', tonegen: 'tone', mpq: 'pinyin', sandhi: 'tone', listenT: 'listen', rad: 'hanzi', simi: 'hanzi', cy: 'vocab' };
const SKILL_NAME = { vocab: 'Kosakata', listen: '听力', tone: 'Nada', pinyin: 'Pinyin', read: '阅读', grammar: 'Tata bahasa', write: '书写', hanzi: 'Aksara' };
/* pengecoh: kata lain dengan arti dan aksara berbeda, utamakan jenis kata yang sama */
function distract(w, n = 3, o = {}) {
  const pool = shuffle(wordsLv(Math.max(w.lv, o.lv || 1) + 1, x => x.h !== w.h && mean(x) !== mean(w) && (!o.one || ONE(x)) && (!o.f || o.f(x))));
  const same = pool.filter(x => x.pos === w.pos), rest = pool.filter(x => x.pos !== w.pos);
  return uniq(same.concat(rest), x => mean(x)).filter((x, i, a) => a.findIndex(y => y.h === x.h) === i).slice(0, n);
}
const optSet = (right, wrongs) => shuffle([{ v: '1', h: right, ok: true }].concat(wrongs.map((x, i) => ({ v: 'w' + i, h: x }))));
const whyWord = w => ({ id: `${w.h} (${w.p}) = ${w.id}.`, en: `${w.h} (${w.p}) = ${w.en}.` });
/* ---------- pembuat soal per jenis ---------- */
const G = {};
G.pic = w => { const k = D.PIC && D.PIC[w.h]; if (!k) return null; const ds = distract(w, 3, { f: x => D.PIC[x.h] && D.PIC[x.h] !== k }); if (ds.length < 3) return null;
  return { ins: t('Kata mana yang cocok dengan gambar?'), body: `<div class="qbig">${pic(k).replace('class="pic"', 'class="pic" style="width:120px;height:120px"')}</div>`, opts: optSet(hz(w.h, w.p), ds.map(x => hz(x.h, x.p))), why: whyWord(w), w }; };
G.mean = w => { const ds = distract(w); if (ds.length < 3) return null; return { ins: t('Apa artinya?'), body: `<div class="qbig">${hz(w.h, w.p)}</div><div class="qaud">${sayB(w.h)}</div>`, opts: optSet(esc(mean(w)), ds.map(x => esc(mean(x)))), why: whyWord(w), w, say: w.h }; };
G.rev = w => { const ds = distract(w); if (ds.length < 3) return null; return { ins: t('Aksara mana yang berarti:'), body: `<p class="qsent"><b>${esc(mean(w))}</b></p>`, opts: optSet(hz(w.h, w.p), ds.map(x => hz(x.h, x.p))), why: whyWord(w), w }; };
G.listen = w => { const ds = distract(w, 3, { f: x => [...x.h].length === [...w.h].length }); if (ds.length < 3) return null; return { ins: t('Dengarkan, lalu pilih kata yang kamu dengar.'), body: `<div class="qaud">${sayB(w.h)}${slowB(w.h)}</div>`, opts: optSet(zhPlain(w.h), ds.map(x => zhPlain(x.h))), why: whyWord(w), w, say: w.h, auto: 1 }; };
G.lmean = w => { const ds = distract(w); if (ds.length < 3) return null; return { ins: t('Dengarkan. Apa artinya?'), body: `<div class="qaud">${sayB(w.h)}${slowB(w.h)}</div>`, opts: optSet(esc(mean(w)), ds.map(x => esc(mean(x)))), why: whyWord(w), w, say: w.h, auto: 1 }; };
G.tone = w => { if (!ONE(w) || w.poly) return null; const tn = PY.tone(w.p); if (tn < 1) return null;
  return { ins: t('Nada berapa?'), body: `<div class="qbig">${zhPlain(w.h)}</div><div class="qaud">${sayB(w.h)}${slowB(w.h)}</div>`, tones: tn, why: { id: `${w.h} = ${w.p}: ${t('nada')} ${tn}.`, en: `${w.h} = ${w.p}: tone ${tn}.` }, w, say: w.h, auto: 1, toneTest: 1 }; };
G.hz2py = w => { const vs = shuffle(uniq(PY.toneVar(w.p).concat(PY.confuse(w.p)))).slice(0, 3); if (vs.length < 3) return null;
  return { ins: t('Pinyin yang benar untuk:'), body: `<div class="qbig">${zhPlain(w.h)}</div>`, opts: optSet(pyH(w.p), vs.map(pyH)), why: whyWord(w), w, toneTest: 1 }; };
G.py2hz = w => { const ds = distract(w, 3, { f: x => [...x.h].length === [...w.h].length }); if (ds.length < 3) return null; return { ins: t('Aksara mana untuk pinyin ini?'), body: `<p class="qsent">${pyH(w.p)}</p>`, opts: optSet(zhPlain(w.h), ds.map(x => zhPlain(x.h))), why: whyWord(w), w }; };
G.dict = w => { if ([...w.h].length > 3) return null; return { ins: t('Dengarkan dan ketik pinyinnya.'), body: `<div class="qaud">${sayB(w.h)}${slowB(w.h)}</div><p class="small mute">${t('Arti')}: ${esc(mean(w))}</p>`, input: 'py', target: w.p, why: whyWord(w), w, say: w.h, auto: 1 }; };
G.write = w => { if ([...w.h].length > 2) return null; return { ins: t('Tulis aksaranya (pakai papan ketik Mandarin).'), body: `<p class="qsent">${pyH(w.p)}</p><p class="small">${esc(mean(w))}</p>`, input: 'hz', target: w.h, why: whyWord(w), w }; };
G.tf = w => { if (!w.ex) return null; const other = pick(wordsLv(w.lv, x => x.ex && x.h !== w.h)); const truth = Math.random() < .5; const tr = truth ? (IDN() ? w.exId : w.exEn) : (IDN() ? other.exId : other.exEn);
  return { ins: t('Apakah terjemahannya benar?'), body: `<div class="qsent">${zh(w.ex)}</div><div class="qaud">${sayB(w.ex)}</div><p class="note">${esc(tr)}</p>`, opts: shuffle([{ v: 'T', h: t('Benar'), ok: truth }, { v: 'F', h: t('Salah'), ok: !truth }]), c2: 1, why: { id: w.ex.replace(/\{[^}]*\}|\s/g, '') + ' = ' + w.exId, en: w.ex.replace(/\{[^}]*\}|\s/g, '') + ' = ' + w.exEn }, w, keyx: truth ? 'T' : 'F' }; };
G.fill = w => { if (!w.ex) return null; const ts = w.ex.split(/\s+/); const i = ts.findIndex(x => x.replace(/\{.*\}/, '') === w.h); if (i < 0) return null; const ds = distract(w, 3, { f: x => [...x.h].length === [...w.h].length }); if (ds.length < 3) return null;
  const s = ts.map((x, j) => j === i ? '＿' : x).join(' ');
  return { ins: t('Pilih kata yang tepat untuk titik-titik.'), body: `<div class="qsent">${blankZh(s)}</div><p class="small mute">${esc(IDN() ? w.exId : w.exEn)}</p>`, opts: optSet(hz(w.h, w.p), ds.map(x => hz(x.h, x.p))), why: whyWord(w), w, after: w.ex }; };
G.order = w => { if (!w.ex) return null; const ts = w.ex.split(/\s+/).filter(x => !/^[，。？！]$/.test(x)); if (ts.length < 3 || ts.length > 8) return null; const punc = (w.ex.match(/[。？！]$/) || ['。'])[0];
  const clean = ts.map(x => x.replace(/[，。？！]/g, '')).filter(Boolean); if (uniq(clean).length !== clean.length) return null;
  return { ins: t('Ketuk kata sesuai urutan yang benar.'), body: `<p class="small mute">${esc(IDN() ? w.exId : w.exEn)}</p>`, order: clean, punc, why: { id: t('Urutan benar') + ': ' + plain(w.ex), en: 'Correct order: ' + plain(w.ex) }, w, after: w.ex }; };
G.mw = w => { if (!w.mw || !isNoun(w)) return null; const all = uniq(W.filter(x => x.mw).map(x => x.mw.c)); const ds = shuffle(all.filter(c => c !== w.mw.c)).slice(0, 3); const pl = c => (W.find(x => x.mw && x.mw.c === c) || {}).mw.p;
  return { ins: t('Kata bantu bilangan yang tepat:'), body: `<div class="qsent">${zh('一', { cap: false })} <span class="blank">＿</span> ${hz(w.h, w.p)}</div>`, opts: optSet(hz(w.mw.c, w.mw.p), ds.map(c => hz(c, pl(c)))), why: { id: `一${w.mw.c}${w.h}: ${w.h} ${t('memakai')} ${w.mw.c} (${w.mw.p}).`, en: `一${w.mw.c}${w.h}: ${w.h} takes ${w.mw.c} (${w.mw.p}).` }, w }; };
function blankZh(s) { return s.split('＿').map(p => p.trim() ? zh(p, { cap: false }) : '').join('<span class="blank">＿</span>'); }
/* soal dari pelajaran: isian dan cari kesalahan */
function lessonQs(l) {
  const out = [];
  (l.f || []).forEach((f, i) => out.push({ key: 'lf:' + l.id + i, type: 'fill', lv: l.lv, mk: () => ({ ins: t('Pilih kata yang tepat untuk titik-titik.'), body: `<div class="qsent">${blankZh(f[0])}</div>`, opts: optSet(zh(f[1], { cap: false }), [f[2], f[3]].map(x => zh(x, { cap: false }))), why: { id: f[4], en: f[5] }, after: f[0].replace('＿', f[1]), lesson: l.id }) }));
  (l.m || []).forEach((m, i) => { if (!HAN.test(m[0]) || !HAN.test(m[1]) || /[a-z]/i.test(m[0] + m[1])) return;
    out.push({ key: 'lm:' + l.id + i, type: 'err', lv: l.lv, mk: () => ({ ins: t('Kalimat mana yang benar?'), body: '', opts: optSet(zhPlain(m[1]), [zhPlain(m[0])]), why: { id: m[2], en: m[3] }, lesson: l.id }) }); });
  return out;
}
/* generator tanpa batas: angka, uang, jam, tanggal, telepon, nada */
const CN = n => { const d = '零一二三四五六七八九'; if (n < 10) return d[n]; if (n < 20) return '十' + (n % 10 ? d[n % 10] : ''); if (n < 100) return d[n / 10 | 0] + '十' + (n % 10 ? d[n % 10] : ''); if (n < 1000) { const r = n % 100; return d[n / 100 | 0] + '百' + (r ? (r < 10 ? '零' + d[r] : (r < 20 ? '一' : '') + CN(r)) : ''); } const r = n % 1000; return ((n / 1000 | 0) === 2 ? '两' : d[n / 1000 | 0]) + '千' + (r ? (r < 100 ? '零' : '') + (r < 100 && r >= 10 && r < 20 ? '一' : '') + CN(r) : ''); };
const GEN = {
  num: () => { const n = pick([ri(0, 10), ri(11, 99), ri(11, 99), ri(100, 999), ri(1000, 9999)]); return { ins: t('Dengarkan angkanya, lalu ketik dengan angka biasa.'), body: `<div class="qaud">${sayB(CN(n))}${slowB(CN(n))}</div>`, input: 'num', target: String(n), why: { id: `${CN(n)} = ${n}`, en: `${CN(n)} = ${n}` }, say: CN(n), auto: 1 }; },
  money: () => { const y = ri(1, 99), m = ri(0, 9); const s = CN(y) + '块' + (m ? CN(m) + (Math.random() < .5 ? '毛' : '') : ''); const v = y + m / 10; const vv = v.toFixed(m ? 1 : 0);
    const ds = uniq([(y + (m ? 0 : 1)) + '', (y + 10) + (m ? '.' + m : ''), (m ? m + '.' + (y % 10) : (y * 10) + ''), (y + 1) + (m ? '.' + m : ''), (y + 2) + '', y + '.' + ((m + 5) % 10)]).filter(x => x !== vv).slice(0, 3);
    return { ins: t('Berapa yuan yang kamu dengar?'), body: `<div class="qaud">${sayB(s)}${slowB(s)}</div>`, opts: optSet('¥ ' + vv, ds.map(x => '¥ ' + x)), why: { id: `${s} = ¥${vv}. 块 = yuan, 毛 = 0,1 yuan.`, en: `${s} = ¥${vv}. 块 = yuan, 毛 = 0.1 yuan.` }, say: s, auto: 1 }; },
  time: () => { const h = ri(1, 12), mm = pick([0, 0, 5, 10, 15, 20, 30, 30, 45, 50]); const hh = h === 2 ? '两' : CN(h); const s = hh + '点' + (mm === 30 ? '半' : mm === 15 && Math.random() < .5 ? '一刻' : mm ? (mm < 10 ? '零' : '') + CN(mm) + '分' : '');
    const f = (a, b) => a + '.' + String(b).padStart(2, '0'); const right = f(h, mm); const ds = uniq([f(h, (mm + 15) % 60), f(h % 12 + 1, mm), f(h, mm === 30 ? 0 : 30), f((h + 10) % 12 + 1, mm)]).filter(x => x !== right).slice(0, 3);
    return { ins: t('Jam berapa?'), body: `<div class="qaud">${sayB(s)}${slowB(s)}</div>`, opts: optSet(right, ds), why: { id: `${s} = ${right}`, en: `${s} = ${right.replace('.', ':')}` }, say: s, auto: 1 }; },
  date: () => { const mo = ri(1, 12), d = ri(1, 28), wd = ri(1, 7); const s = CN(mo) + '月' + CN(d) + '号' + '星期' + (wd === 7 ? '天' : CN(wd));
    const MID = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], MEN = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const DID = ['', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'], DEN = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const fm = (a, b, c) => IDN() ? `${DID[c]}, ${b} ${MID[a]}` : `${DEN[c]}, ${MEN[a]} ${b}`;
    const right = fm(mo, d, wd); const ds = uniq([fm(mo, d, wd % 7 + 1), fm(mo % 12 + 1, d, wd), fm(mo, d % 28 + 1 + (d > 20 ? -10 : 10) , wd), fm(d <= 12 ? d : mo, d <= 12 ? mo : d, wd)]).filter(x => x !== right).slice(0, 3);
    return { ins: t('Tanggal berapa?'), body: `<div class="qaud">${sayB(s)}${slowB(s)}</div>`, opts: optSet(right, ds), why: { id: `${s}: ${right}. ${t('Urutan Mandarin: bulan → tanggal → hari.')}`, en: `${s}: ${right}. Mandarin order: month → day → weekday.` }, say: s, auto: 1 }; },
  phone: () => { const n = '1' + pick(['3', '5', '8']) + Array.from({ length: 9 }, () => ri(0, 9)).join(''); const s = [...n].map(c => c === '1' ? '幺' : '零一二三四五六七八九'[+c]).join('');
    return { ins: t('Dengarkan nomor teleponnya, lalu ketik angkanya.'), body: `<div class="qaud">${sayB(s)}${slowB(s)}</div><p class="small mute">${t('Di nomor telepon, angka 1 sering dibaca yāo (幺).')}</p>`, input: 'num', target: n, why: { id: `${n}. 1 = yāo.`, en: `${n}. 1 = yāo.` }, say: s, auto: 1 }; },
  tonegen: () => { const q = pick(D.QUADS); const i = ri(0, 3); const c = [...q[1]][i]; return { ins: t('Nada berapa?'), body: `<div class="qbig">${zhPlain(c)}</div><div class="qaud">${sayB(c)}${slowB(c)}</div>`, tones: i + 1, why: { id: `${c} = ${PY.add(q[0], i + 1)}: ${t('nada')} ${i + 1}.`, en: `${c} = ${PY.add(q[0], i + 1)}: tone ${i + 1}.` }, say: c, auto: 1, toneTest: 1 }; }
};
/* soal bacaan & audio dari data-txt.js */
function txtQs(kind) {
  const src = kind === 'listenT' ? D.LISTEN : D.READ; if (!src) return [];
  const out = []; src.forEach(r => r.q.forEach((q, i) => out.push({ key: kind + ':' + r.id + i, type: kind, lv: r.lv, mk: () => textQ(r, q, kind) })));
  return out;
}
function textQ(r, q, kind) {
  const lines = r.ln.map(l => Array.isArray(l) ? l : [null, l]);
  const audio = lines.map(l => plain(l[1]));
  const ps = `<div class="passage ${kind === 'listenT' ? 'hidden-text' : ''}">${lines.map((l, i) => `<div class="ln" data-ln="${i}">${l[0] ? `<b class="small">${esc(l[0])}:</b> ` : ''}${zh(l[1])}</div>`).join('')}</div>`;
  const qq = q[0] === 'tf' ? zh(q[1]) : zh(q[1]);
  const base = { body: (kind === 'listenT' ? `<div class="qaud"><button class="say" data-play-all="1" aria-label="${esc(t('Putar dialog'))}">${IC.vol}</button><button class="say slow" data-play-all="slow" aria-label="${esc(t('Putar pelan'))}">${IC.slow}</button></div><div class="tx" hidden>${ps}</div>` : ps) + `<div class="qins">${qq}</div>`, audio, ev: q[q[0] === 'tf' ? 3 : 3], why: { id: q[4], en: q[5] }, txt: r.id, trans: r.tr, kind };
  if (q[0] === 'tf') return Object.assign(base, { ins: kind === 'listenT' ? t('Dengarkan, lalu tentukan benar atau salah.') : t('Baca, lalu tentukan benar atau salah.'), opts: shuffle([{ v: 'T', h: '对 duì · ' + t('Benar'), ok: q[2] }, { v: 'F', h: '错 cuò · ' + t('Salah'), ok: !q[2] }]), c2: 1, auto: kind === 'listenT' ? 2 : 0 });
  return Object.assign(base, { ins: kind === 'listenT' ? t('Dengarkan, lalu jawab.') : t('Baca, lalu jawab.'), opts: optSet(zh(q[2][0], { cap: false }), q[2].slice(1).map(x => zh(x, { cap: false }))), auto: kind === 'listenT' ? 2 : 0 });
}
/* ---------- bank: semua kunci soal ---------- */
const WTYPES = ['pic', 'mean', 'rev', 'listen', 'lmean', 'tone', 'hz2py', 'py2hz', 'dict', 'write', 'tf', 'fill', 'order', 'mw'];
let BANK = null;
function bank() {
  if (BANK) return BANK; BANK = []; const lenN = {}; W.forEach(w => { const n = [...w.h].length; lenN[n] = (lenN[n] || 0) + 1; });
  W.forEach(w => WTYPES.forEach(ty => { if (ty === 'pic' && !(D.PIC && D.PIC[w.h])) return; if (ty === 'tone' && !(ONE(w) && !w.poly && PY.tone(w.p) > 0)) return; if (ty === 'mw' && !(w.mw && isNoun(w))) return; if ((ty === 'dict') && [...w.h].length > 3) return; if (ty === 'write' && [...w.h].length > 2) return;
    if (ty === 'order') { const ts = (w.ex || '').split(/\s+/).filter(x => !/^[，。？！]$/.test(x)); const cl = ts.map(x => x.replace(/[，。？！]/g, '')).filter(Boolean); if (ts.length < 3 || ts.length > 8 || uniq(cl).length !== cl.length) return; }
    if (['listen', 'py2hz', 'fill'].includes(ty) && lenN[[...w.h].length] < 12) return;
    if (ty === 'hz2py' && uniq(PY.toneVar(w.p).concat(PY.confuse(w.p))).length < 3) return;
    if (ty === 'mw' && w.h.includes(w.mw.c)) return;
    if (ty === 'fill' && !(w.ex || '').split(/\s+/).some(x => x.replace(/\{.*\}/, '') === w.h)) return;
    BANK.push({ key: ty + ':' + w.k, type: ty, lv: w.lv, w }); }));
  (D.LES || []).forEach(l => BANK.push(...lessonQs(l)));
  BANK.push(...txtQs('read'), ...txtQs('listenT'));
  return BANK;
}
/* ambil n soal yang belum pernah keluar sesuai filter */
function draw(n, f = () => true) {
  const pool = bank().filter(f); if (!pool.length) return [];
  let fresh = pool.filter(b => !SEEN.has(b.key));
  if (fresh.length < n) { pool.forEach(b => SEEN.delete(b.key)); fresh = pool; toast(t('Semua soal di bagian ini sudah keluar. Bank diacak ulang.')); }
  const out = []; for (const b of shuffle(fresh)) { if (out.length >= n) break; const q = build(b); if (q) out.push(q); }
  return out;
}
function build(b) {
  let q = null;
  try { q = b.mk ? b.mk() : b.w ? G[b.type](b.w) : null; } catch (e) { console.warn(b.key, e); }
  if (!q) return null; return Object.assign(q, { key: b.key, type: b.type, lv: b.lv, skill: SKILL[b.type] || 'vocab' });
}
const genQ = type => Object.assign(GEN[type](), { key: 'g:' + type, type, skill: SKILL[type], gen: 1 });
/* ---------- sesi latihan ---------- */
function runSession(v, o) {
  const qs = o.qs.filter(Boolean); if (!qs.length) { enterSession({ title: o.title, back: (o.again && o.again.back) || curRoute, quit: () => go((o.again && o.again.back) || 'practice') }); v.innerHTML = `<div class="card c-peach daycard">${scene('thinking', 90)}<p style="margin:0">${t('Belum ada soal untuk pilihan ini.')}</p></div>`; return; }
  let i = 0, right = 0, combo = 0, best = 0, xp = 0, answered = false; const t0 = Date.now(); const log = [];
  v.innerHTML = `<div class="qwrap"></div>`; const wrap = $('.qwrap', v); let ended = false;
  enterSession({ title: '', back: (o.again && o.again.back) || curRoute, answered: () => log.length, results: () => finish(true), right: `<span class="sbar"><i></i></span><span class="scount" dir="ltr"></span><button class="qsfx ${CFG.sfx ? '' : 'off'}" type="button" data-sfx aria-label="${esc(t('Efek suara lembut'))}">${IC.vol}</button>` });
  $('#tbr [data-sfx]').onclick = e => { CFG.sfx = !CFG.sfx; saveCfg(); e.currentTarget.classList.toggle('off', !CFG.sfx); if (CFG.sfx) sfx('tap'); toast(CFG.sfx ? t('Efek suara menyala') : t('Efek suara mati')); };
  const prog = n => { const b = $('#tbr .sbar i'); if (b) b.style.width = n / qs.length * 100 + '%'; const c = $('#tbr .scount'); if (c) c.textContent = Math.min(i + 1, qs.length) + '/' + qs.length; };
  const show = () => {
    const q = qs[i]; answered = false;
    wrap.innerHTML = `<div class="qcard ${q.kind === 'listenT' ? 'listen' : ''}">
      <div class="qhead"><span>${esc(o.title || t('Latihan'))}</span><span class="qmini">${tt({ size: 50, eyes: 'open', mouth: 'smile' })}</span></div>
      <div class="qtag">${q.lv ? lv(q.lv) : ''}${t(TYPE_NAME[q.type] || q.type) === (o.title || '') ? '' : `<span>${esc(t(TYPE_NAME[q.type] || q.type))}</span>`}${q.gen ? `<span class="lv">${t('acak tanpa batas')}</span>` : ''}</div>
      <div class="qins">${esc(q.ins || '')}</div>${q.body || ''}
      <div class="ansarea"></div><div class="fb" aria-live="polite"></div></div>`;
    const area = $('.ansarea', wrap); prog(i);
    if (q.opts) { area.innerHTML = `<div class="opts ${q.c2 || q.opts.length === 2 ? 'c2' : ''}">${q.opts.map(x => `<button class="opt" data-v="${x.v}">${x.h}</button>`).join('')}</div>`; area.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (answered) return; const x = q.opts.find(y => y.v === b.dataset.v); mark(x.ok, b); }); }
    else if (q.tones) { area.innerHTML = `<div class="tq">${[1, 2, 3, 4].map(n => `<button data-t="${n}" aria-label="${t('nada')} ${n}">${toneSvg(n)}<span>${PY.add('a', n)} · ${n}</span></button>`).join('')}</div>`; area.querySelectorAll('.tq button').forEach(b => b.onclick = () => { if (answered) return; const ok = +b.dataset.t === q.tones; b.classList.add(ok ? 'ok' : 'no'); const rb = area.querySelector(`[data-t="${q.tones}"]`); if (!ok) rb.classList.add('ok', 'reveal2'); else b.classList.add('pick'); toneAnim($('.tone-svg', rb)); if (q.say) setTimeout(() => say(q.say), 300); mark(ok, ok ? b : null); }); }
    else if (q.order) { const picked = []; const draw2 = () => { area.innerHTML = `<div class="ans">${picked.map((x, j) => `<button class="seg" data-j="${j}">${esc(x)}</button>`).join('')}</div><div class="pool">${shuffleOnce(q).map((x, j) => picked.includes(x) && countIn(picked, x) >= countIn(q.order, x) ? '' : `<button class="seg" data-p="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="row"><button class="btn" data-chk ${picked.length === q.order.length ? '' : 'disabled'}>${t('Periksa')}</button><button class="btn ghost" data-clr>${t('Ulangi')}</button></div>`;
        area.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (answered) return; picked.push(b.dataset.p); sfx('tap'); draw2(); });
        area.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { if (answered) return; picked.splice(+b.dataset.j, 1); draw2(); });
        $('[data-clr]', area).onclick = () => { if (answered) return; picked.length = 0; draw2(); };
        $('[data-chk]', area).onclick = () => { if (answered) return; const ok2 = picked.join('') === q.order.join(''); $('.ans', area).classList.add(ok2 ? 'okans' : 'noans'); mark(ok2, ok2 ? $('.ans', area) : null); }; };
      draw2(); dragSegs(area, { locked: () => answered, add: (w, k) => { picked.splice(k, 0, w); draw2(); }, move: (a, b) => { const [w] = picked.splice(a, 1); picked.splice(b > a ? b - 1 : b, 0, w); draw2(); }, remove: k => { picked.splice(k, 1); draw2(); } }); }
    else if (q.input) { area.innerHTML = `<input class="tin" ${q.input === 'num' ? 'inputmode="numeric"' : q.input === 'py' ? 'autocapitalize="off" autocorrect="off" spellcheck="false"' : 'lang="zh-Hans"'} placeholder="${esc(q.input === 'py' ? t('ketik pinyin, mis. ni3 hao3 atau nǐ hǎo') : q.input === 'num' ? '123' : t('ketik aksara'))}" aria-label="${esc(t('Jawaban'))}">
      ${q.input === 'py' ? `<div class="kbtones">${[1, 2, 3, 4].map(n => `<button data-tn="${n}" type="button">${PY.add('a', n)}</button>`).join('')}<button data-tn="v" type="button">ü</button></div>` : ''}
      ${q.input === 'hz' ? `<p class="tiny mute">${t('Belum punya papan ketik Mandarin? Lihat panduan di Belajar → Mengetik Mandarin di iPhone.')}</p>` : ''}
      <div class="row" style="margin-top:10px"><button class="btn" data-chk>${t('Periksa')}</button><button class="btn ghost" data-skip>${t('Tidak tahu')}</button></div>`;
      const inp = $('.tin', area);
      area.querySelectorAll('[data-tn]').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => { inp.value = applyTone(inp.value, b.dataset.tn); inp.focus(); }; });
      const chk = () => { if (answered) return; const val = inp.value.trim(); if (!val) { inp.focus(); return; }
        if (q.input === 'py') { const r = PY.check(val, q.target, q.toneTest); if (r === 'near') { mark(true, null, 'near'); } else mark(r === 'ok', null); }
        else if (q.input === 'num') mark(val.replace(/\D/g, '') === q.target, null);
        else mark(val.replace(/[\s，。？！,.!?]/g, '') === q.target, null); };
      $('[data-chk]', area).onclick = chk; inp.addEventListener('keydown', e => { if (e.key === 'Enter') chk(); }); $('[data-skip]', area).onclick = () => { if (!answered) mark(false, null); }; }
    $$('[data-play-all]', wrap).forEach(b => b.onclick = e => { e.stopPropagation(); const slow = b.dataset.playAll === 'slow'; sayList(q.audio, { slow, gap: 700 }); });
    if (q.auto) setTimeout(() => { if (qs[i] === q && !answered) { if (q.audio) sayList(q.audio, { gap: 700 }); else if (q.say) say(q.say); } }, 350);
  };
  const shuffleOnce = q => q._sh || (q._sh = (() => { let s; do s = shuffle(q.order); while (q.order.length > 1 && s.join('') === q.order.join('')); return s; })());
  const countIn = (a, x) => a.filter(y => y === x).length;
  const mark = (ok, btn, near) => {
    answered = true; const q = qs[i]; SEEN.add(q.key);
    if (q.opts) wrap.querySelectorAll('.opt').forEach(b => { const x = q.opts.find(y => y.v === b.dataset.v); b.disabled = true; if (x.ok) b.classList.add('ok', ok ? 'pick' : 'reveal2'); else if (b === btn) b.classList.add('no'); });
    if (ok) { right++; combo++; best = Math.max(best, combo); const g = near ? 5 : 10 + Math.min(combo, 5); xp += g; sfx('ok'); } else { combo = 0; sfx('no'); }
    record(q, ok && !near);
    log.push({ q, ok }); prog(i + 1);
    $('.qmini', wrap).innerHTML = tt({ size: 50, eyes: ok ? (combo >= 3 ? 'star' : 'happy') : 'teary', mouth: ok ? 'laugh' : 'unsure', brows: ok ? '' : 'worried', ears: near ? 'fold' : ok ? 'perk' : 'droop', armL: ok ? 150 : 12, armR: ok ? 150 : 12, props: ok && combo >= 5 ? ['sparkles'] : [], cls: ok ? 'cheer' : 'wiggle' });
    if (ok) { sparkle(btn || $('.qmini', wrap), combo >= 5 ? 16 : 10); comboFx(combo); }
    const fb = $('.fb', wrap); const showAns = !ok || near;
    const ansTxt = q.input === 'py' ? pyH(q.target) : q.input ? `<span class="zh">${esc(q.target)}</span>` : q.order ? zh(q.after || q.order.join(' ')) : '';
    fb.className = 'fb on ' + (near ? 'near' : ok ? 'good' : 'bad');
    const coach = ok ? '' : `<div class="fbrow">${scene(near ? 'thinking' : pick(['fight', 'umbrella', 'tea']), 64)}<div>`;
    fb.innerHTML = coach + `<b class="h">${near ? t('Hampir! Hurufnya benar, tambahkan nadanya.') : ok ? pick([t('Benar!'), t('Bagus sekali!'), t('Tepat!'), t('Hebat!')]) + ' ' + pick(['对！', '很好！', '真棒！']) : t('Belum tepat, tidak apa-apa.')}</b>
      ${showAns && ansTxt ? `<p>${t('Jawaban')}: ${ansTxt}</p>` : ''}<p>${esc(L(q.why))}</p>${ok ? '' : '</div></div>'}
      ${q.after && !q.order ? `<div class="exl">${zh(q.after, { cls: 'nopop' })}${sayB(q.after)}</div>` : ''}
      ${q.ev != null && q.txt ? `<div class="row"><button class="btn soft" data-ev>${IC.bulb} ${t('Tunjukkan bukti')}</button>${q.trans ? `<button class="btn ghost" data-trans>${t('Terjemahan')}</button>` : ''}</div><div class="transbox"></div>` : ''}
      <div class="nextrow"><button class="btn wide" data-next>${i + 1 < qs.length ? t('Lanjut') : t('Selesai')}</button></div>`;
    const evb = $('[data-ev]', fb); if (evb) evb.onclick = () => { const tx = $('.tx', wrap); if (tx) tx.hidden = false; $$('.ln', wrap).forEach(x => x.classList.toggle('hl', +x.dataset.ln === q.ev)); const ln = $(`.ln[data-ln="${q.ev}"]`, wrap); ln && ln.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
    const trb = $('[data-trans]', fb); if (trb) trb.onclick = () => { const tx = $('.tx', wrap); if (tx) tx.hidden = false; $('.transbox', fb).innerHTML = q.trans.map((x, j) => `<p class="small">${j + 1}. ${esc(L({ id: x[0], en: x[1] }))}</p>`).join(''); };
    $('[data-next]', fb).onclick = () => { i++; if (i < qs.length) { show(); window.scrollTo(0, 0); } else finish(); };
    fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const finish = partial => {
    if (ended) return; ended = true; saveSeen(); addXP(xp); markActive(); const total = partial ? Math.max(1, log.length) : qs.length;
    const acc = right / total; const res = { partial: !!partial, n: total, c: right, xp, best, acc, sec: (Date.now() - t0) / 1000, log };
    if (o.onDone && !partial) o.onDone(res);
    celebrate(res, o.again);
  };
  show();
}
function applyTone(val, tn) {
  if (tn === 'v') return val.replace(/u$/, 'ü').replace(/v$/, 'ü') + (/[uv]$/.test(val) ? '' : 'ü');
  const m = val.match(/([a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+)$/); if (!m) return val;
  const run = m[1].normalize('NFC'); const base = [...run].map(c => (PY.ci(c) || [c])[0]).join(''); const sg = PY.seg(base.toLowerCase());
  if (!sg) return val.slice(0, -run.length) + PY.add(base, +tn);
  const [a] = sg[sg.length - 1]; const keep = [...run].slice(0, a).join(''); return val.slice(0, -run.length) + keep + PY.add(base.slice(a), +tn);
}
const toneSvg = n => { const P = { 1: 'M8 10 H72', 2: 'M8 34 L72 8', 3: 'M8 18 Q32 46 46 40 T72 10', 4: 'M8 6 L72 40' }; return `<svg viewBox="0 0 80 46" class="tone-svg" aria-hidden="true"><path d="M4 42 H76" stroke="var(--line)" stroke-width="2"/><path class="tl" d="${P[n]}" fill="none" stroke="var(--t${n})" stroke-width="6" stroke-linecap="round"/><circle class="tdot" r="6" fill="var(--t${n})" style="offset-path:path('${P[n]}')"/></svg>`; };
/* catat statistik & lentera kesalahan */
function record(q, ok) {
  ST.n++; if (ok) ST.c++; const sk = ST.sk[q.skill] || (ST.sk[q.skill] = { n: 0, c: 0 }); sk.n++; if (ok) sk.c++;
  const d = today(); d.n++; if (ok) d.c++; if (q.skill === 'listen') d.lis++;
  if (q.w) { const tn = PY.syl(q.w.p).map(s => s.t); tn.forEach(x => { const r = ST.tone[x] || (ST.tone[x] = { n: 0, c: 0 }); r.n++; if (ok) r.c++; }); const tp = 'HSK' + q.w.lv; const r = ST.topic[tp] || (ST.topic[tp] = { n: 0, c: 0 }); r.n++; if (ok) r.c++;
    const known = new Set(LS.get('known', [])); if (ok) { known.add(q.w.h); LS.set('known', [...known]); } }
  if (q.lesson) { const tp = q.lesson; const r = ST.topic[tp] || (ST.topic[tp] = { n: 0, c: 0 }); r.n++; if (ok) r.c++; }
  saveST();
  const lan = LS.get('lan', {}); const lk = q.w ? 'w:' + q.w.k : q.key;
  if (!ok) { const x = lan[lk] || (lan[lk] = { k: q.key, w: q.w ? q.w.k : '', d: dkey(), n: 0, ok: 0, note: '', lit: false, why: L(q.why) }); x.n++; x.ok = 0; x.lit = false; x.last = dkey(); }
  else if (lan[lk]) { lan[lk].ok++; if (lan[lk].ok >= 2) lan[lk].lit = true; }
  LS.set('lan', lan);
}
/* ---------- perayaan akhir sesi ---------- */
const TIERS = [
  { min: 1, sc: ['champion', 'medal', 'graduate', 'moonhug'], t: 'Sempurna! Bulan purnama untukmu!', zh: '太棒了！', p: 'Tài bàng le!', bg: 'var(--lav)' },
  { min: .85, sc: ['dance', 'kite', 'balloon', 'flag'], t: 'Luar biasa! Hampir sempurna.', zh: '真厉害！', p: 'Zhēn lìhai!', bg: 'var(--sakura)' },
  { min: .7, sc: ['milktea', 'bun', 'cloud', 'wand'], t: 'Bagus! Kamu makin mantap.', zh: '很好！', p: 'Hěn hǎo!', bg: 'var(--mint)' },
  { min: .5, sc: ['reading', 'calligraphy', 'tea', 'plum'], t: 'Kerja bagus! Tiap langkah dihitung.', zh: '不错！', p: 'Búcuò!', bg: 'var(--sky)' },
  { min: 0, sc: ['fight', 'umbrella', 'lantern', 'bandage'], t: 'Kamu sudah mencoba, itu yang penting. Lentera yang padam akan menyala lagi.', zh: '加油！', p: 'Jiāyóu!', bg: 'var(--peach)' }
];
function celebrate(r, again) {
  const tier = TIERS.find(x => r.acc >= x.min - 1e-9); const last = LS.get('lastScene', ''); let sc = pick(tier.sc.filter(s => s !== last)); LS.set('lastScene', sc);
  const ti = TIERS.indexOf(tier); const c = el(`<div id="celeb" style="background:${tier.bg}" role="dialog" aria-modal="true"><div><div class="tt">${scene(sc, 200)}</div>
    <span class="tierchip">${'★'.repeat(5 - ti)}${'☆'.repeat(ti)}</span>
    <p class="zh" style="font-size:30px;margin:6px 0 0">${hz(tier.zh.replace('！', ''), tier.p.replace('!', ''))}！</p>
    <h1>${esc(t(tier.t))}</h1>
    <div class="cstats"><div><b data-xp>0</b><span>XP</span></div><div><b>${Math.round(r.acc * 100)}%</b><span>${t('akurasi')}</span></div><div><b>${streak()}</b><span>${t('hari beruntun')}</span></div></div>
    <p class="small">${t('{c} dari {n} benar', { c: r.c, n: r.n })}${r.best >= 3 ? ' · ' + t('kombo terbaik {b}', { b: r.best }) : ''}</p>
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-go>${t('Lanjut')}</button>${again ? `<button class="btn ghost" data-again>${t('Main lagi')}</button>` : ''}</div></div></div>`);
  document.body.appendChild(c); sfx('win');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { const cf = el('<div class="confetti"></div>'); const cols = ['#F5B5CB', '#C9B8F2', '#AFD3F7', '#A9E3C9', '#F9C3AE', '#E3B5EA', '#FFFFFF']; for (let k = 0; k < 56; k++) { const i2 = document.createElement('i'); i2.style.left = Math.random() * 100 + '%'; i2.style.background = pick(cols); i2.style.animationDuration = (2 + Math.random() * 2) + 's'; i2.style.animationDelay = Math.random() * .8 + 's'; cf.appendChild(i2); } c.appendChild(cf); }
  const xb = $('[data-xp]', c); const iv = 0; setTimeout(() => countUp(xb, r.xp, 1100, '+'), 350); setTimeout(() => sparkle(xb, 12), 1400);
  $('[data-go]', c).onclick = () => { c.remove(); clearInterval(iv); if (again && again.back) go(again.back); else route(); };
  const ag = $('[data-again]', c); if (ag) ag.onclick = () => { c.remove(); clearInterval(iv); again.fn(); };
}
/* jumlah soal unik di bank (dipakai untuk laporan) */
const bankCount = () => bank().length;
