'use strict';
/* Mandarin Cifocus · mulai aplikasi */
const needUI = () => CFG.lang === 'id' ? Promise.resolve() : need('ui').catch(() => {});
function buildTabs() {
  const tabs = [['home', 'Beranda', IC.home], ['learn', 'Belajar', IC.learn], ['practice', 'Latihan', IC.pen], ['arena', 'Arena', IC.arena], ['sim', 'Simulasi', IC.sim], ['progress', 'Progres', IC.prog]];
  $('#tabbar').innerHTML = tabs.map(([r, n, ic]) => `<a href="#/${r}" data-r="${r}">${ic}<span>${esc(t(n))}</span></a>`).join('');
  $$('#tabbar a').forEach(a => a.classList.toggle('on', a.dataset.r === curRoute));
}
(function boot() {
  applyCfg(); buildDict();
  needUI().then(() => {
    buildTabs(); route();
    const sp = $('#splash'); setTimeout(() => sp && sp.classList.add('off'), 450); setTimeout(() => sp && sp.remove(), 1200);
    if (CFG.ambient) document.addEventListener('click', () => ambient(true), { once: true });
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(r => { r.update && r.update(); }).catch(() => {});
    let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloaded) return; reloaded = true; if (!document.body.classList.contains('insim')) toast(t('Versi baru siap. Tutup lalu buka lagi aplikasinya.')); });
  }
})();
