/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
'use strict';
/* Mandarin Cifocus · efek tampilan & interaksi: kilau, kombo, bar bergerak, seret, geser, garis nada, animasi hidup */
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* kilau kecil di sekitar sebuah elemen */
function sparkle(target, n = 10) {
  if (!target || RM()) return; const r = target.getBoundingClientRect(); const cols = ['#F5B5CB', '#C9B8F2', '#AFD3F7', '#A9E3C9', '#F9C3AE', '#E3B5EA'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'spark'; const a = Math.PI * 2 * i / n + Math.random() * .5, d = 38 + Math.random() * 46;
    s.style.left = (r.left + r.width / 2 - 7 + (Math.random() - .5) * r.width * .5) + 'px'; s.style.top = (r.top + r.height / 2 - 7) + 'px';
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    s.innerHTML = `<svg viewBox="0 0 20 20"><path d="M10 0 l2.6 7.4 7.4 2.6 -7.4 2.6 -2.6 7.4 -2.6 -7.4 -7.4 -2.6 7.4 -2.6z" fill="${cols[i % cols.length]}" stroke="#3F3866" stroke-width="1"/></svg>`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 800);
  }
}
/* efek kombo di 3, 5, 10 benar beruntun */
function comboFx(n) {
  if (![3, 5, 10, 15, 20].includes(n)) return; const old = $('#combo'); if (old) old.remove();
  const zhw = { 3: ['三连对', 'sān lián duì'], 5: ['五连对', 'wǔ lián duì'], 10: ['十连对', 'shí lián duì'], 15: ['十五连对', 'shíwǔ lián duì'], 20: ['二十连对', 'èrshí lián duì'] }[n];
  const c = el(`<div id="combo" class="${n >= 10 ? 'c10 c5' : n >= 5 ? 'c5' : ''}" role="status">${scene(n >= 10 ? 'champion' : n >= 5 ? 'dance' : 'wave', n >= 10 ? 52 : 44)}<span>${t('Kombo')} ×${n}</span><span class="zh">${hz(zhw[0], zhw[1])}</span></div>`);
  document.body.appendChild(c); setTimeout(() => c.remove(), 1700);
  if (CFG.sfx) { sfx('ok'); if (n >= 5) setTimeout(() => sfx('win'), 180); }
  if (n >= 10 && !RM()) { const cf = el('<div class="confetti"></div>'); const cols = ['#F5B5CB', '#C9B8F2', '#AFD3F7', '#A9E3C9', '#F9C3AE', '#E3B5EA']; for (let k = 0; k < 30; k++) { const i2 = document.createElement('i'); i2.style.left = Math.random() * 100 + '%'; i2.style.background = cols[k % cols.length]; i2.style.animationDuration = (1.6 + Math.random() * 1.4) + 's'; cf.appendChild(i2); } document.body.appendChild(cf); setTimeout(() => cf.remove(), 3200); }
}
/* bar bergerak dari 0 ke nilainya */
function animBars(root = document) { requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-w]', root).forEach(i => { i.style.width = i.dataset.w; }))); }
/* angka berjalan naik */
function countUp(elm, to, ms = 900, pre = '') { if (!elm) return; if (RM()) { elm.textContent = pre + to; return; } const t0 = performance.now(); const f = now => { const p = Math.min(1, (now - t0) / ms); elm.textContent = pre + Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
/* garis nada bergerak mengikuti suara */
function toneAnim(svg) { if (!svg) return; $$('.tl', svg).forEach(p => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (e) {} }); svg.classList.remove('play'); void svg.getBoundingClientRect(); svg.classList.add('play'); }
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (!b) return; const svg = b.querySelector('.tone-svg') || (b.closest('.pcell') && b.closest('.pcell').querySelector('.tone-svg')); if (svg) toneAnim(svg); b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping'); }, true);
/* Tuantuan dan teman-teman hidup (berkedip, telinga bergerak) */
const liveTT = root => $$('svg.tt:not(.alive)', root).forEach(s => s.classList.add('alive'));
new MutationObserver(() => liveTT(document)).observe(document.documentElement, { childList: true, subtree: true });
/* hentikan animasi saat aplikasi tidak terlihat */
document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));
/* seret kata untuk menyusun kalimat (ketuk tetap bisa) */
function dragSegs(area, o) {
  let drag = null;
  const ansBox = () => $('.ans', area);
  const indexAt = x => { const segs = $$('.ans .seg', area).filter(s => !s.classList.contains('ghost')); let i = segs.length; for (let k = 0; k < segs.length; k++) { const r = segs[k].getBoundingClientRect(); if (x < r.left + r.width / 2 && (k === 0 || true)) { i = k; break; } } return i; };
  area.addEventListener('pointerdown', e => {
    const s = e.target.closest('.seg'); if (!s || o.locked()) return; drag = { s, x: e.clientX, y: e.clientY, moved: false, clone: null, fromAns: !!s.closest('.ans') };
    s.setPointerCapture && s.setPointerCapture(e.pointerId);
  });
  area.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 8) { drag.moved = true; const r = drag.s.getBoundingClientRect(); const c = drag.s.cloneNode(true); c.classList.add('dragging'); c.style.left = r.left + 'px'; c.style.top = r.top + 'px'; c.style.width = r.width + 'px'; document.body.appendChild(c); drag.clone = c; drag.ox = e.clientX - r.left; drag.oy = e.clientY - r.top; drag.s.classList.add('ghost'); }
    if (drag.moved) { e.preventDefault(); drag.clone.style.left = (e.clientX - drag.ox) + 'px'; drag.clone.style.top = (e.clientY - drag.oy) + 'px'; const a = ansBox().getBoundingClientRect(); ansBox().classList.toggle('over', e.clientY > a.top - 20 && e.clientY < a.bottom + 20); }
  });
  const end = e => {
    if (!drag) return; const d = drag; drag = null; if (!d.moved) return; d.clone.remove(); d.s.classList.remove('ghost'); const box = ansBox(); box.classList.remove('over');
    const a = box.getBoundingClientRect(); const inAns = e.clientY > a.top - 20 && e.clientY < a.bottom + 20;
    const suppress = ev => { ev.stopPropagation(); ev.preventDefault(); }; d.s.addEventListener('click', suppress, { capture: true, once: true }); setTimeout(() => d.s.removeEventListener('click', suppress, true), 50);
    if (inAns) { const to = indexAt(e.clientX); if (d.fromAns) o.move(+d.s.dataset.j, to); else o.add(d.s.dataset.p, to); }
    else if (d.fromAns) o.remove(+d.s.dataset.j);
    sfx('tap');
  };
  area.addEventListener('pointerup', end); area.addEventListener('pointercancel', end);
}
/* geser kartu kiri/kanan */
function swipe(elm, o) {
  let s = null;
  elm.addEventListener('pointerdown', e => { if (!o.ready()) return; s = { x: e.clientX, y: e.clientY }; elm.style.transition = 'none'; });
  elm.addEventListener('pointermove', e => { if (!s) return; const dx = e.clientX - s.x; if (Math.abs(dx) < 6) return; elm.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; });
  const up = e => { if (!s) return; const dx = e.clientX - s.x; s = null; elm.style.transition = ''; elm.style.transform = ''; if (dx > 90) o.right(); else if (dx < -90) o.left(); };
  elm.addEventListener('pointerup', up); elm.addEventListener('pointercancel', up); elm.addEventListener('pointerleave', up);
}
/* reaksi Tuantuan di Beranda */
const TT_SAY = [['你好 ！', 'Nǐ hǎo!', 'Halo!', 'Hello!'], ['加油 ！', 'Jiāyóu!', 'Semangat!', 'You can do it!'], ['我 是 团团 。', 'Wǒ shì Tuántuan.', 'Aku Tuantuan.', 'I\'m Tuantuan.'], ['今天 学 什么 ？', 'Jīntiān xué shénme?', 'Hari ini belajar apa?', 'What shall we learn today?'], ['太 棒 了 ！', 'Tài bàng le!', 'Hebat sekali!', 'Awesome!'], ['我们 一起 学 汉语 吧 ！', 'Wǒmen yìqǐ xué Hànyǔ ba!', 'Ayo belajar Mandarin bersama!', 'Let\'s learn Chinese together!'], ['月亮 很 漂亮 。', 'Yuèliang hěn piàoliang.', 'Bulannya cantik.', 'The moon is pretty.']];
const TT_POSE = ['wave', 'flag', 'balloon', 'kite', 'dance', 'wand', 'plum', 'milktea'];
function heroInteract(hero) {
  if (!hero) return; let k = 0; const bub = $('.hbubble', hero), svg = $('svg.garden', hero), g = $('.ttw', svg);
  const hello = () => {
    const line = TT_SAY[k++ % TT_SAY.length]; const pose = TT_POSE[k % TT_POSE.length]; const box = $('svg', g); const w = +box.getAttribute('width');
    box.innerHTML = scene(pose, w); g.classList.remove('jumpy'); void g.getBoundingClientRect(); g.classList.add('jumpy'); sfx('tap');
    if (bub) { bub.innerHTML = `${zh(line[0], { cls: 'nopop' })}<br><span class="small">${esc(IDN() ? line[2] : line[3])}</span>`; bub.style.animation = 'none'; void bub.offsetWidth; bub.style.animation = ''; }
    else toast(plain(line[0]) + ' · ' + (IDN() ? line[2] : line[3]));
    say(plain(line[0])); sparkle(g, 8);
  };
  if (bub) bub.onclick = hello;
  svg.addEventListener('click', e => {
    if (e.target.closest('[data-tt]')) return hello();
    const lan = e.target.closest('[data-lan]'); if (lan) { lan.classList.toggle('lit'); sfx(lan.classList.contains('lit') ? 'ok' : 'tap'); return; }
    const mo = e.target.closest('[data-moon]'); if (mo) { toast(t('Bulan terisi mengikuti pelajaran HSK yang kamu selesaikan.')); return; }
    const pond = e.target.closest('[data-pond]'); if (pond) { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); const g = $('.ripples', svg); for (let i = 0; i < 2; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse'); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('rx', 12); c.setAttribute('ry', 4); c.setAttribute('class', 'ripple'); c.style.animationDelay = i * .25 + 's'; g.appendChild(c); setTimeout(() => c.remove(), 1700); } sfx('flip'); }
  });
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(x => hero.classList.toggle('off', !x.isIntersecting))); io.observe(hero); const prev = cleanup; cleanup = () => { io.disconnect(); prev && prev(); }; }
}
