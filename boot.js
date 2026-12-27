/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
'use strict';
/* Mandarin Cifocus · mulai aplikasi */
const needUI = () => CFG.lang === 'id' ? Promise.resolve() : need('ui').catch(() => {});
function buildTabs() {
  const tabs = [['home', 'Beranda', IC.home], ['learn', 'Belajar', IC.learn], ['practice', 'Latihan', IC.pen], ['arena', 'Arena', IC.arena], ['sim', 'Simulasi', IC.sim], ['progress', 'Progres', IC.prog]];
  $('#tabbar').innerHTML = tabs.map(([r, n, ic]) => `<a href="#/${r}" data-r="${r}">${ic}<span>${esc(t(n))}</span></a>`).join('');
  $$('#tabbar a').forEach(a => { a.classList.toggle('on', a.dataset.r === curRoute); a.onclick = () => { if (location.hash === a.getAttribute('href')) route(); }; });
}
(function boot() {
  applyCfg(); buildDict();
  needUI().then(() => {
    buildTabs(); route();
    /* layar pembuka tampil ±2,3 detik (bisa diketuk untuk dilewati) */
    const sp = $('#splash'); const wait = window.__skip ? 0 : Math.max(0, 2300 - (Date.now() - (window.__t0 || 0)));
    setTimeout(() => { if (sp) { sp.classList.add('off'); setTimeout(() => sp.remove(), 650); } barColor(); }, wait);
    if (CFG.ambient) document.addEventListener('click', () => ambient(true), { once: true });
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(r => { r.update && r.update(); }).catch(() => {});
    if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (document.body.classList.contains('insess')) toast(t('Versi baru siap. Tutup lalu buka lagi aplikasinya.')); });
  }
})();
