/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
'use strict';
/* Mandarin Cifocus · 日常用语: kalimat sehari-hari, kalimat hari ini, favorit, dan latihannya */
const SAYREG = { s: ['santai', 'sky'], n: ['netral', 'mint'], p: ['sopan', 'orchid'] };
const saySlim = k => plain(k).replace(/[。！？]+$/, '');
const sayAll = () => sayAll.c || (sayAll.c = D.SAYCAT.flatMap(c => D.SAY[c[0]].split('\n').map(l => { const f = l.split('|'); return { c: c[0], z: f[0], k: saySlim(f[0]), id: f[1], en: f[2], r: f[3], nid: f[4], nen: f[5], rz: f[6], rid: f[7], ren: f[8] }; })));
const sayM = x => IDN() ? x.id : x.en;
const sayBy = k => sayAll().find(x => x.k === k);
const sayFav = () => LS.get('sayFav', []);
const sayNear = (a, b) => D.SAYSYN.some(g => g.includes(a) && g.includes(b));
const HEART = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.3 4.2 12.6a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
/* aksara di dalam catatan ikut punya pinyin dan bisa diketuk */
const sayCut = h => { const o = []; for (let i = 0; i < h.length;) { let n = Math.min(6, h.length - i); while (n > 1 && !lookup(h.slice(i, i + n))) n--; o.push(h.slice(i, i + n)); i += n; } return o.join(' '); };
const sayNote = x => { const s = IDN() ? x.nid : x.nen; return s ? `<p class="small saynote">${esc(s).replace(/\p{Script=Han}+/gu, h => zh(sayCut(h), { cap: false }))}</p>` : ''; };
/* tanpa akhiran "arti" yang sama & tanpa ungkapan yang maknanya berdekatan */
function sayWrong(x, n) { const out = []; const same = shuffle(sayAll().filter(y => y.c === x.c)), rest = shuffle(sayAll().filter(y => y.c !== x.c));
  same.slice(0, 5).concat(rest).forEach(y => { if (out.length < n && y.k !== x.k && y.id !== x.id && y.en !== x.en && !sayNear(x.k, y.k) && !out.some(o => o.id === y.id || o.en === y.en)) out.push(y); }); return out; }
const sayPy = x => pyOf(x.z).replace(/[.!?]\s*$/, '');
const sayWhy = x => ({ id: `${x.k} (${sayPy(x)}) = ${x.id}${x.nid ? ' ' + x.nid : ''}`, en: `${x.k} (${sayPy(x)}) = ${x.en}${x.nen ? ' ' + x.nen : ''}` });
const SAYQ = {
  a: x => ({ ins: t('Apa artinya?'), body: `<div class="qbig sayq">${zh(x.z, { cls: 'nopop' })}</div><div class="qaud">${sayB(x.z)}${slowB(x.z)}</div>`, opts: optSet(esc(sayM(x)), sayWrong(x, 3).map(y => esc(sayM(y)))) }),
  b: x => ({ ins: t('Dengarkan. Apa artinya?'), body: `<div class="qaud">${sayB(x.z)}${slowB(x.z)}</div>`, opts: optSet(esc(sayM(x)), sayWrong(x, 3).map(y => esc(sayM(y)))), auto: 1 }),
  c: x => ({ ins: t('Kalimat mana yang berarti ini?'), body: `<div class="qtx"><b>${esc(sayM(x))}</b></div>`, opts: optSet(zh(x.z, { cls: 'nopop' }), sayWrong(x, 3).map(y => zh(y.z, { cls: 'nopop' }))) })
};
const sayQ = (x, m) => Object.assign({ key: 'say:' + x.k, type: 'say', skill: m === 'b' ? 'listen' : 'vocab', say: plain(x.z), why: sayWhy(x) }, SAYQ[m](x));
function sitQ(s) { const x = sayBy(s[2]); return { key: 'say:' + x.k, type: 'say', skill: 'vocab', ins: t('Apa yang cocok kamu ucapkan?'), body: `<div class="qtx">${esc(L({ id: s[0], en: s[1] }))}</div>`, opts: optSet(zh(x.z, { cls: 'nopop' }), s[3].map(k => zh(sayBy(k).z, { cls: 'nopop' }))), say: plain(x.z), why: { id: s[4], en: s[5] } }; }
const sayFromKey = k => { const x = String(k || '').startsWith('say:') && sayBy(k.slice(4)); return x ? sayQ(x, pick(['a', 'b', 'c'])) : null; };
const sayToday = () => { const p = sayAll().filter(x => x.c !== 'darurat'); return p[(+dkey().replace(/-/g, '') * 7) % p.length]; };
const sayTag = x => `<span class="lv sreg r-${x.r}">${t(SAYREG[x.r][0])}</span>`;
const favBtn = x => `<button class="fav ${sayFav().includes(x.k) ? 'on' : ''}" type="button" data-fav="${esc(x.k)}" aria-pressed="${sayFav().includes(x.k)}" aria-label="${esc(t('Simpan ke favorit'))}">${HEART}</button>`;
const sayCard = (x, hide) => `<div class="card saycard ${hide ? 'hid' : ''}"><div class="sayz">${zh(x.z)}</div>
  <div class="sayt"><button class="btn ghost peek" type="button">${t('Lihat arti')}</button><div class="saym"><b>${esc(sayM(x))}</b>${sayNote(x)}${x.rz ? `<div class="sayr"><span class="tiny">${t('Balasan umum')}</span><div class="exl" style="grid-template-columns:minmax(0,1fr) auto">${zh(x.rz)}${sayB(x.rz)}</div><span class="tr">${esc(IDN() ? x.rid : x.ren)}</span></div>` : ''}</div></div>
  <div class="row sayb">${sayB(x.z)}${slowB(x.z)}${sayTag(x)}<span class="sp"></span>${favBtn(x)}</div></div>`;
document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (f) { const k = f.dataset.fav; let a = sayFav(); const on = !a.includes(k); a = on ? a.concat(k) : a.filter(y => y !== k); LS.set('sayFav', a); f.classList.toggle('on', on); f.setAttribute('aria-pressed', on); sfx('tap'); toast(on ? t('Tersimpan di favorit.') : t('Dihapus dari favorit.')); return; }
  const p = e.target.closest('.saycard .peek'); if (p) p.closest('.saycard').classList.remove('hid');
});
const sayHomeCard = () => { const x = sayToday(); return `<div class="sec s-sky"><h2>${t('Kalimat hari ini')}</h2><span class="sp"></span><a class="small" href="#/phrases">${t('Lihat semua')}</a></div>
  <div class="card saytoday s-sky"><div class="sayz">${zh(x.z)}</div><b>${esc(sayM(x))}</b>${sayNote(x)}<div class="row sayb">${sayB(x.z)}${slowB(x.z)}${sayTag(x)}<span class="sp"></span>${favBtn(x)}</div></div>`; };
R.phrases = (v, cat) => {
  const all = sayAll(); const c = D.SAYCAT.find(y => y[0] === cat); const fav = cat === 'fav';
  if (c || fav) {
    const list = fav ? sayFav().map(sayBy).filter(Boolean) : all.filter(x => x.c === cat); const hide = LS.get('sayHide', false); const i = D.SAYCAT.indexOf(c);
    const nx = c && D.SAYCAT[(i + 1) % D.SAYCAT.length];
    v.innerHTML = pageHead(fav ? t('Kalimat favorit') : esc(L({ id: c[1], en: c[2] })), fav ? t('{n} kalimat', { n: list.length }) : `<span class="zh" lang="zh-Hans">${c[3]}</span> · ${t('{n} kalimat', { n: list.length })}`, friend(fav ? 'butterfly' : c[5], 96), `var(--${fav ? 'sakura' : c[4]})`) +
      (list.length ? `<div class="row" style="margin-bottom:14px">${list.length ? `<a class="btn" href="#/phraseq/${cat}">${IC.play} ${t('Latihan')}</a>` : ''}<button class="chip ${hide ? 'on' : ''}" type="button" data-hide aria-pressed="${hide}">${t('Sembunyikan arti')}</button></div>
      <div class="saylist">${list.map(x => sayCard(x, hide)).join('')}</div>` : `<div class="card c-sakura daycard">${scene('thinking', 90)}<p style="margin:0">${t('Belum ada favorit. Ketuk gambar hati di kalimat yang kamu suka.')}</p></div>`) +
      (nx ? `<a class="nextcard s-${nx[4]}" href="#/phrases/${nx[0]}"><span class="ncz zh" lang="zh-Hans">${[...nx[3]][0]}</span><span class="nct"><small>${t('Berikutnya')}</small><b>${esc(L({ id: nx[1], en: nx[2] }))}</b></span>${friend(nx[5], 84)}</a>` : '');
    const h = $('[data-hide]', v); if (h) h.onclick = () => { const n = !LS.get('sayHide', false); LS.set('sayHide', n); h.classList.toggle('on', n); h.setAttribute('aria-pressed', n); $$('.saycard', v).forEach(y => y.classList.toggle('hid', n)); };
    return;
  }
  v.innerHTML = pageHead(t('Kalimat sehari-hari').replace('sehari-hari', '<span style="white-space:nowrap">sehari-hari</span>'), t('{n} kalimat yang biasa dipakai orang Tiongkok saat mengobrol', { n: all.length }), friend('cat', 96), 'var(--sky)') + `
  <input type="search" class="vs" placeholder="${esc(t('Cari aksara, pinyin, atau arti'))}" aria-label="${esc(t('Cari'))}">
  <div class="sayres" hidden></div>
  <div class="saymain">
   <div class="minis" style="margin-top:16px"><a class="mini s-sakura" href="#/phraseq/mix"><span class="zh">练习</span><b>${t('Latihan campuran')}</b></a><a class="mini s-peach" href="#/phraseq/sit"><span class="zh">情景</span><b>${t('Tebak situasi')}</b></a><a class="mini s-lav" href="#/phrases/fav"><span class="zh">收藏</span><b>${t('Favorit')} · ${sayFav().length}</b></a></div>
   ${sayHomeCard().replace(/<span class="sp"><\/span><a class="small"[^]*?<\/a>/, '')}
   <div class="sec s-mint"><h2>${t('Pilih situasi')}</h2></div>
   <div class="grid">${D.SAYCAT.map(y => `<a class="tile" href="#/phrases/${y[0]}" style="--tc:var(--${y[4]})"><b>${esc(L({ id: y[1], en: y[2] }))}</b><span class="zh" lang="zh-Hans">${y[3]}</span><span>${t('{n} kalimat', { n: all.filter(x => x.c === y[0]).length })}</span>${friend(y[5], 56)}</a>`).join('')}</div>
   <div class="card" style="margin-top:18px"><h3>${t('Arti label')}</h3><p class="small">${Object.keys(SAYREG).map(r => sayTag({ r })).join(' ')}</p><p class="small" style="margin:0">${t('Santai untuk teman dan keluarga. Netral aman untuk siapa saja. Sopan untuk orang yang dihormati atau layanan. Sebagian kata di sini di luar daftar HSK 1–3; ketuk kata mana pun untuk melihat artinya.')}</p></div>
  </div>`;
  const box = $('.sayres', v), main = $('.saymain', v), N = s => PY.norm(s).replace(/[\d\s'’,.!?]/g, '');
  $('.vs', v).oninput = e => { const q = e.target.value.trim().toLowerCase(); box.hidden = !q; main.hidden = !!q; if (!q) { box.innerHTML = ''; return; }
    const nq = /[^\x00-\x7f]/.test(q) && HAN.test(q) ? '' : N(q); const f = all.filter(x => plain(x.z).includes(q) || sayM(x).toLowerCase().includes(q) || (nq && N(pyOf(x.z)).includes(nq))).slice(0, 40);
    box.innerHTML = f.length ? `<div class="saylist" style="margin-top:14px">${f.map(x => sayCard(x)).join('')}</div>` : `<div class="card c-peach daycard" style="margin-top:14px">${scene('thinking', 90)}<p style="margin:0">${t('Tidak ketemu. Coba kata lain.')}</p></div>`; };
};
R.phraseq = (v, cat) => {
  const c = D.SAYCAT.find(y => y[0] === cat); let qs, title;
  if (cat === 'sit') { title = t('Tebak situasi'); qs = shuffle(D.SIT).slice(0, 10).map(sitQ); }
  else { const src = cat === 'fav' ? sayFav().map(sayBy).filter(Boolean) : c ? sayAll().filter(x => x.c === cat) : sayAll(); title = c ? L({ id: c[1], en: c[2] }) : cat === 'fav' ? t('Kalimat favorit') : t('Kalimat sehari-hari'); const canHear = !['none', 'nosupport'].includes(voiceState()); const ms = canHear ? ['a', 'b', 'c'] : ['a', 'c']; qs = shuffle(src).slice(0, 10).map((x, i) => sayQ(x, ms[i % ms.length])); }
  runSession(v, { title, qs, again: { fn: () => R.phraseq(v, cat), back: c || cat === 'fav' ? 'phrases/' + cat : 'phrases' } });
};
