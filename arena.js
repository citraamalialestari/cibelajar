/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
'use strict';
/* Mandarin Cifocus · Arena: 15 permainan, masing-masing dengan teman hewan yang berbeda */
const GAMES = [
  { id: 'nada', n: 'Tangkap Nada', fr: 'frog', c: 340, d: 'Dengar suku kata, tangkap nadanya. 45 detik.' },
  { id: 'kilat', n: 'Kilat Aksara', fr: 'dragon', c: 262, d: 'Arti aksara secepat kilat. 60 detik.' },
  { id: 'susun', n: 'Susun Kalimat', fr: 'elephant', c: 152, d: 'Ketuk kata sesuai urutan.' },
  { id: 'dikte', n: 'Dikte Pinyin', fr: 'butterfly', c: 205, d: 'Dengar, lalu ketik pinyinnya.' },
  { id: 'salah', n: 'Cari Kesalahan', fr: 'hedgehog', c: 312, d: 'Pilih kalimat yang benar.' },
  { id: 'pasang', n: 'Pasangkan', fr: 'koi', c: 186, d: 'Cocokkan aksara dengan artinya, atau tanya dengan jawabannya.' },
  { id: 'kartu', n: 'Kartu Hafalan', fr: 'silkworm', c: 286, d: 'Kartu berulang dengan jeda cerdas.' },
  { id: 'radikal', n: 'Detektif Radikal', fr: 'fox', c: 228, d: 'Temukan radikal tersembunyi.' },
  { id: 'gores', n: 'Urutan Goresan', fr: 'deer', c: 355, d: 'Tulis aksara dengan urutan goresan yang benar.' },
  { id: 'bilangan', n: 'Kata Bantu Bilangan', fr: 'goat', c: 248, d: '一 ＿ 书? Pilih kata bantunya.' },
  { id: 'angka', n: 'Telinga Angka', fr: 'mouse', c: 196, d: 'Angka, harga, nomor telepon.' },
  { id: 'kembar', n: 'Aksara Kembar', fr: 'cat', c: 326, d: 'Bedakan aksara yang mirip.' },
  { id: 'balap', n: 'Balap lawan Monyet', fr: 'monkey', c: 140, d: 'Jawab lebih cepat dari Monyet!' },
  { id: 'cepat', n: 'Baca Cepat', fr: 'redpanda', c: 272, d: 'Teks pendek, waktu terbatas.' },
  { id: 'ucap', n: 'Ucapkan', fr: 'otter', c: 170, d: 'Ucapkan kata; ponsel mencoba mengenalinya.' }
];
const gstat = () => LS.get('games', { n: 0, best: {} });
function gameEnd(id, score, extra) { const g = gstat(); g.n++; if (score > (g.best[id] || 0)) g.best[id] = score; LS.set('games', g); today().game++; saveST(); markActive(); }
R.arena = v => {
  const g = gstat(); const lvN = level(ST.xp); const next = Math.pow(lvN, 2) * 40, prev = Math.pow(lvN - 1, 2) * 40;
  v.innerHTML = pageHead(t('Arena'), t('Level {l} · {x} XP', { l: lvN, x: ST.xp }), tt({ size: 110, eyes: 'star', mouth: 'laugh', props: ['trophy'], armL: 150 }), 'var(--peach)') + `
  <div class="card"><div class="row"><b>${t('Menuju level {n}', { n: lvN + 1 })}</b><span class="sp"></span><span class="small">${ST.xp - prev}/${next - prev}</span></div><div class="bar"><i style="width:${(ST.xp - prev) / (next - prev) * 100}%"></i></div></div>
  <a class="nextcard s-lav" href="#/daily">${scene('flag', 96)}<span class="nct"><small>${LS.get('dailyDone', '') === dkey() ? t('Sudah selesai hari ini') : t('10 soal, sama untuk hari ini')}</small><b>${t('Tantangan harian')}</b><span class="btn">${IC.play} ${t('Mulai')}</span></span></a>
  <div class="grid" style="margin-top:20px">${GAMES.map(x => `<a class="tile hue" href="#/game/${x.id}" style="--h:${x.c};min-height:150px"><b>${esc(t(x.n))}</b><span>${esc(t(x.d))}</span>${g.best[x.id] ? `<span class="small"><b>${t('Rekor')}: ${g.best[x.id]}</b></span>` : ''}${friend(x.fr, 60)}</a>`).join('')}</div>
  <div class="sec"><h2>${t('Lencana')}</h2><span class="sp"></span><a class="small" href="#/progress">${t('Lihat semua')}</a></div>
  <div class="row">${badgesGot().map(b => friend(b[3], 46)).join('') || `<p class="small">${t('Lencana pertama menunggumu.')}</p>`}</div>`;
};
R.game = (v, id) => need('txt').then(() => { BANK = null; const gm = GAMES.find(x => x.id === id) || GAMES[0]; enterSession({ title: t(gm.n), back: 'arena' }); (GM[gm.id] || GM.kilat)(v, gm); });
const gameHead = (gm, extra) => pageHead(esc(t(gm.n)), esc(t(gm.d)), friend(gm.fr, 90), 'var(--peach)').replace('class="phead s-peach"', `class="phead s-peach hue" style="--h:${gm.c}"`) + (extra || '');
/* permainan berbasis sesi biasa */
const sessGame = (pick2, n = 8) => (v, gm) => { const qs = pick2(n); runSession(v, { title: t(gm.n), qs, onDone: r => gameEnd(gm.id, r.c), again: { fn: () => R.game(v, gm.id), back: 'arena' } }); };
const lv0 = () => Math.max(1, +CFG.target || 1);
/* permainan berwaktu: soal pilihan ganda cepat */
function timedGame(v, gm, sec, nextQ, o = {}) {
  let score = 0, done = 0, left = sec, end = false, q = null; const t0 = Date.now();
  v.innerHTML = gameHead(gm, `<div class="timer"><span class="tl">${mmss(sec)}</span></div><div class="row"><b class="sc">0</b><span class="small">${t('poin')}</span>${o.race ? `<span class="sp"></span>` : ''}</div>${o.race ? `<div class="race" style="margin:10px 0"><div class="small">${t('Kamu')}</div><div class="bar"><i class="me" style="width:0"></i></div><div class="small">${t('Monyet')}</div><div class="bar"><i class="mk" style="width:0;background:var(--t4)"></i></div></div>` : ''}<div class="qcard gq" style="margin-top:12px"></div>`);
  const box = $('.gq', v);
  const show = () => { q = nextQ(); if (!q) return; box.innerHTML = `<div class="qins">${esc(q.ins || '')}</div>${q.body || ''}${q.tones ? `<div class="tq">${[1, 2, 3, 4].map(n2 => `<button data-t="${n2}">${toneSvg(n2)}<span>${n2}</span></button>`).join('')}</div>` : `<div class="opts ${q.opts.length === 2 ? 'c2' : ''}">${q.opts.map(x => `<button class="opt" data-v="${x.v}">${x.h}</button>`).join('')}</div>`}`;
    $$('.opt,[data-t]', box).forEach(b => b.onclick = () => { if (end) return; const ok = q.tones ? +b.dataset.t === q.tones : q.opts.find(x => x.v === b.dataset.v).ok; done++; record(q, ok); if (ok) { score++; sfx('ok'); b.classList.add('ok'); } else { sfx('no'); b.classList.add('no'); }
      $('.sc', v).textContent = score; if (o.race) { $('.me', v).style.width = Math.min(100, score / o.race * 100) + '%'; if (score >= o.race) return stop(true); } setTimeout(() => !end && show(), ok ? 250 : 700); });
    if (q.say && q.auto) setTimeout(() => say(q.say), 200); };
  const iv = setInterval(() => { left = sec - (Date.now() - t0) / 1000; $('.tl', v) && ($('.tl', v).textContent = mmss(left)); if (o.race) { const mk = Math.min(100, (sec - left) / sec * 100); $('.mk', v).style.width = mk + '%'; if (mk >= 100) stop(false); } else if (left <= 0) stop(); }, 200);
  const stop = win => { if (end) return; end = true; clearInterval(iv); saveSeen(); gameEnd(gm.id, score); addXP(score * 6); celebrate({ n: Math.max(done, 1), c: score, xp: score * 6, best: 0, acc: o.race ? (win ? 1 : Math.min(.69, score / o.race)) : done ? score / done : 0 }, { fn: () => R.game(v, gm.id), back: 'arena' }); };
  cleanup = () => { end = true; clearInterval(iv); };
  show();
}
const randW = (f) => pick(wordsLv(lv0(), f));
const GM = {
  nada: (v, gm) => timedGame(v, gm, 45, () => Math.random() < .5 ? genQ('tonegen') : (() => { for (let k = 0; k < 20; k++) { const q = G.tone(randW(w => ONE(w))); if (q) return Object.assign(q, { type: 'tone', skill: 'tone', key: 'x' }); } return genQ('tonegen'); })()),
  kilat: (v, gm) => timedGame(v, gm, 60, () => { for (let k = 0; k < 20; k++) { const q = G.mean(randW()); if (q) return Object.assign(q, { type: 'mean', skill: 'vocab', key: 'k', say: null }); } }),
  susun: sessGame(n => draw(n, b => b.type === 'order' && b.lv <= lv0()), 6),
  dikte: sessGame(n => draw(n, b => b.type === 'dict' && b.lv <= lv0())),
  salah: sessGame(n => draw(n, b => b.type === 'err')),
  radikal: sessGame(n => radQs(n)),
  bilangan: sessGame(n => draw(n, b => b.type === 'mw' && b.lv <= Math.max(2, lv0()))),
  angka: sessGame(n => Array.from({ length: n }, () => genQ(pick(['num', 'money', 'phone', 'time'])))),
  kembar: sessGame(n => simiQs(n)),
  balap: (v, gm) => timedGame(v, gm, 50, () => { for (let k = 0; k < 20; k++) { const q = (Math.random() < .5 ? G.mean : G.listen)(randW()); if (q) return Object.assign(q, { type: 'mean', skill: 'vocab', key: 'b' }); } }, { race: 12 }),
  cepat: (v, gm) => {
    const src = shuffle(D.READ.filter(r => r.lv <= lv0())).slice(0, 3); let ri2 = 0, score = 0, tot = 0;
    const one = () => { if (ri2 >= src.length) { gameEnd(gm.id, score); addXP(score * 8); return celebrate({ n: tot, c: score, xp: score * 8, best: 0, acc: tot ? score / tot : 0 }, { fn: () => R.game(v, gm.id), back: 'arena' }); }
      const r = src[ri2++]; let left = 30 + r.ln.length * 8; v.innerHTML = gameHead(gm, `<div class="timer"><span class="tl">${mmss(left)}</span></div><p class="small">${t('Teks {a} dari {b}. Baca, lalu jawab sebelum waktu habis.', { a: ri2, b: src.length })}</p><div class="passage">${r.ln.map(l => `<div>${zh(l)}</div>`).join('')}</div><div class="qs"></div>`);
      let qi = 0; const iv = setInterval(() => { left--; const tl = $('.tl', v); if (tl) tl.textContent = mmss(left); if (left <= 0) { clearInterval(iv); tot += r.q.length - qi; one(); } }, 1000); cleanup = () => clearInterval(iv);
      const ask = () => { if (qi >= r.q.length) { clearInterval(iv); return one(); } const q = textQ(r, r.q[qi], 'read'); $('.qs', v).innerHTML = `<div class="qcard"><div class="qins">${$('.qins', el('<div>' + q.body + '</div>')).innerHTML}</div><div class="opts ${q.opts.length === 2 ? 'c2' : ''}">${q.opts.map(x => `<button class="opt" data-v="${x.v}">${x.h}</button>`).join('')}</div></div>`;
        $$('.qs .opt', v).forEach(b => b.onclick = () => { const ok = q.opts.find(x => x.v === b.dataset.v).ok; tot++; if (ok) { score++; sfx('ok'); } else sfx('no'); record(Object.assign(q, { skill: 'read', key: 'read:' + r.id + qi }), ok); qi++; ask(); }); };
      ask(); };
    one();
  },
  pasang: (v, gm) => {
    const rid = RID; let round = 0, score = 0, miss = 0; const mode = Math.random() < .5 ? 'w' : 'qa'; const t0 = Date.now();
    const play = () => {
      if (round >= 3) { const sec = (Date.now() - t0) / 1000; gameEnd(gm.id, score); addXP(score * 4); return celebrate({ n: score + miss, c: score, xp: score * 4, best: 0, acc: score / Math.max(1, score + miss) }, { fn: () => R.game(v, gm.id), back: 'arena' }); }
      round++; let L2, R2;
      if (mode === 'qa') { const ps = shuffle(D.QA.filter(x => x[2] <= lv0())).slice(0, 4); L2 = ps.map((p, i) => ({ i, h: zh(p[0], { cls: 'nopop' }) })); R2 = ps.map((p, i) => ({ i, h: zh(p[1], { cls: 'nopop' }) })); }
      else { const ws = uniq(shuffle(wordsLv(lv0())), w => mean(w)).slice(0, 5); L2 = ws.map((w, i) => ({ i, h: hz(w.h, w.p), s: w.h })); R2 = ws.map((w, i) => ({ i, h: esc(mean(w)) })); }
      R2 = shuffle(R2); L2 = shuffle(L2);
      v.innerHTML = gameHead(gm, `<p class="small">${t('Ronde {a}/3 · ketuk satu di kiri, lalu pasangannya di kanan.', { a: round })}</p><div class="g2 nopop"><div class="col l">${L2.map(x => `<button class="opt" data-i="${x.i}" ${x.s ? `data-s="${esc(x.s)}"` : ''}>${x.h}</button>`).join('')}</div><div class="col r">${R2.map(x => `<button class="opt" data-i="${x.i}">${x.h}</button>`).join('')}</div></div>`);
      $$('.col', v).forEach(c => { c.style.display = 'grid'; c.style.gap = '8px'; });
      let sel = null, left = L2.length;
      $$('.col.l .opt', v).forEach(b => b.onclick = () => { if (b.disabled) return; $$('.col.l .opt', v).forEach(x => x.style.outline = ''); sel = b; b.style.outline = '3px solid var(--acc)'; if (b.dataset.s) say(b.dataset.s); });
      $$('.col.r .opt', v).forEach(b => b.onclick = () => { if (!sel || b.disabled) return; if (sel.dataset.i === b.dataset.i) { [sel, b].forEach(x => { x.disabled = true; x.classList.add('ok'); x.style.outline = ''; }); score++; sfx('ok'); sel = null; if (--left === 0) setTimeout(() => alive(rid) && play(), 500); } else { miss++; sfx('no'); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); } });
    };
    play();
  },
  kartu: (v, gm) => {
    const srs = LS.get('srs', {}); if (Object.keys(srs).length < 10) wordsLv(lv0()).slice(0, 400).filter(w => !srs[w.k]).slice(0, 15 - Object.keys(srs).length).forEach(w => srs[w.k] = { d: dkey(), i: 0, e: 2.5 });
    LS.set('srs', srs);
    const due = shuffle(Object.entries(srs).filter(([k, x]) => x.d <= dkey() && WK(k))).slice(0, 20); let i = 0, good = 0;
    const show = () => {
      if (i >= due.length) { gameEnd(gm.id, good); addXP(good * 3); return v.innerHTML = gameHead(gm, `<div class="card c-mint" style="text-align:center">${scene('reading', 130)}<h2>${due.length ? t('Semua kartu hari ini selesai!') : t('Belum ada kartu yang jatuh tempo hari ini.')}</h2><p>${t('Ketuk kata mana pun lalu “Tambah ke kartu hafalan” untuk menambah kartu.')}</p><p class="small">${t('{n} kartu di dek', { n: Object.keys(LS.get('srs', {})).length })}</p><a class="btn" href="#/arena">${t('Kembali ke Arena')}</a></div>`); }
      const [k, x] = due[i]; const w = WK(k);
      v.innerHTML = gameHead(gm, `<p class="small"><b>${i + 1}/${due.length}</b> · ${t('Ketuk kartu untuk membalik, lalu geser: kanan = ingat, kiri = lupa.')}</p>
        <div class="flip s-mint"><div class="fin"><div class="face"><div><div style="font-size:72px" class="zh">${zhPlain(w.h)}</div><p class="small mute">${t('Balik kartu')}</p></div></div><div class="face back"><div>${hz(w.h, w.p, 'big')}<p class="wpm">${esc(mean(w))}</p>${w.ex ? `<div>${zh(w.ex, { cls: 'nopop' })}</div>` : ''}</div></div></div></div>
        <div class="swipehint"><span>‹ ${t('Lupa')}</span><span>${t('Ingat')} ›</span></div>
        <div class="row grade" style="margin-top:6px;justify-content:center"><button class="btn ghost" data-g="0">${t('Lupa')}</button><button class="btn soft" data-g="1">${t('Sulit')}</button><button class="btn" data-g="2">${t('Ingat')}</button><button class="btn pink" data-g="3">${t('Mudah')}</button></div>`);
      const card = $('.flip', v); let flipped = false;
      const doFlip = () => { if (flipped) return; flipped = true; card.classList.add('on'); say(w.h); sfx('flip'); };
      card.onclick = doFlip;
      const grade = g2 => { if (!flipped) { doFlip(); return; } const s2 = LS.get('srs', {}); const c = s2[k]; c.e = Math.max(1.3, c.e + [-.3, -.15, 0, .15][g2]); c.i = g2 === 0 ? 0 : c.i === 0 ? 1 : Math.round(c.i * c.e * (g2 === 3 ? 1.3 : g2 === 1 ? .7 : 1)); const nd = new Date(); nd.setDate(nd.getDate() + Math.max(g2 === 0 ? 0 : 1, c.i)); c.d = dkey(nd); LS.set('srs', s2); if (g2 >= 2) { good++; sparkle(card, 10); } record({ skill: 'vocab', w, key: 'mean:' + k, why: whyWord(w) }, g2 >= 2);
        card.classList.add(g2 >= 2 ? 'swr' : 'swl'); sfx(g2 >= 2 ? 'ok' : 'tap'); i++; setTimeout(show, 330); };
      swipe(card, { ready: () => flipped, right: () => grade(2), left: () => grade(0) });
      $$('[data-g]', v).forEach(b => b.onclick = () => grade(+b.dataset.g));
    };
    show();
  },
  gores: (v, gm) => {
    const chars = shuffle(uniq(W.filter(w => ONE(w) && w.lv <= lv0()).map(w => w.h))).slice(0, 5); let i = 0, score = 0;
    const next = () => {
      if (i >= chars.length) { gameEnd(gm.id, score); addXP(score * 8); return celebrate({ n: chars.length, c: score, xp: score * 8, best: 0, acc: score / chars.length }, { fn: () => R.game(v, gm.id), back: 'arena' }); }
      const c = chars[i]; const w = lookup(c); const rid = RID;
      v.innerHTML = gameHead(gm, `<p class="small">${i + 1}/${chars.length} · ${w ? hz(c, w.p) + ' ' + esc(mean(w)) : ''}</p><div id="hw"></div><p class="small gm"></p><div class="row" style="justify-content:center"><button class="btn ghost" data-sk>${t('Lewati')}</button></div>`);
      $('[data-sk]', v).onclick = () => { i++; next(); };
      loadHW().then(() => { const wr = HanziWriter.create('hw', c, { width: 250, height: 250, padding: 16, showCharacter: false, showOutline: true, strokeColor: '#34304A', drawingColor: '#7A68B5', outlineColor: '#DED6F5', charDataLoader: (ch2, ok, bad) => fetch(HW_DATA(ch2)).then(r => r.json()).then(ok).catch(bad), onLoadCharDataError: () => { $('.gm', v).textContent = t('Data goresan belum tersimpan. Buka sekali saat online.'); } });
        wr.quiz({ showHintAfterMisses: 2, onMistake: () => sfx('no'), onCorrectStroke: () => sfx('tap'), onComplete: s => { if (s.totalMistakes <= 1) score++; sfx('ok'); $('.gm', v).textContent = t('Salah goresan: {n}', { n: s.totalMistakes }); setTimeout(() => { if (alive(rid)) { i++; next(); } }, 900); } }); })
        .catch(() => { $('.gm', v).textContent = t('Permainan ini perlu dibuka sekali saat online untuk mengunduh data goresan. Sementara itu, coba Detektif Radikal.'); });
    };
    next();
  },
  ucap: (v, gm) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; const ws = shuffle(wordsLv(lv0(), w => [...w.h].length <= 3 && /^(n|v|adj|num|tw)/.test(w.pos))).slice(0, 6); let i = 0, score = 0;
    const next = () => {
      if (i >= ws.length) { gameEnd(gm.id, score); addXP(score * 6); return celebrate({ n: ws.length, c: score, xp: score * 6, best: 0, acc: score / ws.length }, { fn: () => R.game(v, gm.id), back: 'arena' }); }
      const w = ws[i]; const rid = RID;
      v.innerHTML = gameHead(gm, `<div class="card" style="text-align:center"><div style="font-size:60px">${hz(w.h, w.p)}</div><p>${esc(mean(w))}</p><div class="row" style="justify-content:center">${sayB(w.h)}${slowB(w.h)}</div>
        ${SR ? `<button class="btn" data-sr style="margin-top:12px">${IC.mic} ${t('Ucapkan')}</button>` : `<p class="small">${t('Browser ini belum mendukung pengenalan suara. Ucapkan keras-keras, lalu nilai sendiri.')}</p>`}
        <p class="srout"></p><div class="row" style="justify-content:center"><button class="btn soft" data-ok>${t('Aku mengucapkannya dengan baik')}</button><button class="btn ghost" data-no>${t('Masih perlu latihan')}</button></div><p class="tiny mute">${t('Pengenalan suara hanya memeriksa kata, bukan nada secara akurat.')}</p></div>`);
      const fin = ok => { if (ok) { score++; sfx('ok'); } record({ skill: 'tone', w, key: 'listen:' + w.k, why: whyWord(w) }, ok); i++; next(); };
      $('[data-ok]', v).onclick = () => fin(true); $('[data-no]', v).onclick = () => fin(false);
      const b = $('[data-sr]', v); if (b) b.onclick = () => { const r = new SR(); r.lang = 'zh-CN'; r.maxAlternatives = 3; const out = $('.srout', v); out.textContent = t('Mendengarkan…'); r.onresult = e => { const alts = [...e.results[0]].map(x => x.transcript.replace(/[，。？！\s]/g, '')); const hit = alts.some(a => a.includes(w.h)); out.innerHTML = `${t('Terdengar')}: <span class="zh">${esc(alts[0])}</span> ${hit ? `<b class="v">✓</b>` : ''}`; if (hit) setTimeout(() => alive(rid) && fin(true), 900); }; r.onerror = () => { out.textContent = t('Belum bisa mendengar. Coba lagi di tempat yang tenang, atau izinkan mikrofon.'); }; try { r.start(); } catch (e) {} };
    };
    next();
  }
};
