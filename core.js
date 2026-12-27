/*! Mandarin Cifocus · © 2026 CAL. Semua hak dilindungi. Dilarang menyalin tanpa izin tertulis. Lihat berkas LICENSE. */
'use strict';
/* Mandarin Cifocus · mesin inti. Semua penyimpanan memakai awalan mcf_ supaya tidak bentrok dengan aplikasi lain di alamat yang sama. */
window.D = window.D || {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PRE = 'mcf_';
const LS = {
  get(k, d) { try { const v = localStorage.getItem(PRE + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); return true; } catch (e) { toast(t('Penyimpanan penuh. Buat cadangan dulu, ya.')); return false; } },
  del(k) { try { localStorage.removeItem(PRE + k); } catch (e) {} },
  keys() { const r = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PRE)) r.push(k); } } catch (e) {} return r; }
};
/* ---------- pindahkan data dari versi lama (awalan zw.) ---------- */
(function migrate() {
  if (LS.get('ver', 0) >= 1) return;
  const old = k => { try { const v = localStorage.getItem('zw.' + k); return v == null ? undefined : JSON.parse(v); } catch (e) { return undefined; } };
  const oc = old('cfg'), days = old('days'), known = old('known'), wm = old('wm'), st = old('stats'), wr = old('wrong'), plan = old('plan'), tb = old('toneBest'), lab = old('lab'), seen = old('seen');
  if (oc) LS.set('cfg', { py: oc.py === false ? 'tap' : 'always', tone: oc.tone !== false, rate: oc.slow ? 'slow' : 'normal', voice: oc.voice || '' });
  if (Array.isArray(days)) LS.set('days', days);
  if (Array.isArray(known)) LS.set('known', known);
  if (wm && typeof wm === 'object') LS.set('wm', wm);
  if (st && typeof st === 'object') LS.set('stats', { xp: (st.c || 0) * 10, n: st.n || 0, c: st.c || 0, sk: {}, tone: {}, topic: {}, day: {}, old: st.t || {} });
  if (Array.isArray(wr)) { const lan = {}; const nd = new Date(), d0 = nd.getFullYear() + '-' + String(nd.getMonth() + 1).padStart(2, '0') + '-' + String(nd.getDate()).padStart(2, '0'); wr.forEach(q => { const h = q && (typeof q.word === 'string' ? q.word : q.word && (q.word.h || q.word[0])); if (h && typeof h === 'string') lan['w:' + h] = { k: 'mean:' + h, w: h, d: d0, last: d0, n: 1, ok: 0, lit: false, note: '', why: '' }; }); LS.set('lan', lan); LS.set('oldwrong', wr.length); }
  if (plan && typeof plan === 'object') LS.set('oldplan', plan);
  if (typeof tb === 'number') { LS.set('best', { tone: tb }); LS.set('games', { n: 0, best: { nada: tb } }); }
  if (Array.isArray(lab)) LS.set('lab', lab);
  if (seen && typeof seen === 'object') LS.set('oldseen', Object.keys(seen).length);
  LS.set('ver', 1);
  if (oc || days || st) LS.set('migrated', Date.now());
})();
const CFG = Object.assign({ lang: 'id', name: '', avatar: 'rabbit', photo: '', target: 1, examDate: '', xpGoal: 50, py: 'always', tone: true, trad: false, theme: 'auto', voice: '', rate: 'normal', sfx: true, ambient: false, hskVer: '3', weeks: 8, planStart: '' }, LS.get('cfg', {}));
const saveCfg = () => LS.set('cfg', CFG);

/* ---------- bahasa tampilan ---------- */
const LANGS = { id: 'Bahasa Indonesia', en: 'English', ms: 'Bahasa Melayu', es: 'Español', fr: 'Français', de: 'Deutsch', pt: 'Português', it: 'Italiano', nl: 'Nederlands', tr: 'Türkçe', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी', th: 'ไทย', vi: 'Tiếng Việt', ja: '日本語', ko: '한국어', zh: '中文' };
const LORD = ['en', 'ms', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'tr', 'ru', 'ar', 'hi', 'th', 'vi', 'ja', 'ko', 'zh'];
if (!LANGS[CFG.lang]) CFG.lang = 'id';
const IDN = () => CFG.lang === 'id';
/* t(): teks antarmuka. Sumbernya bahasa Indonesia; terjemahan ada di data-ui.js. Yang belum diterjemahkan memakai bahasa Inggris. */
function t(s, v) {
  let o = s;
  if (CFG.lang !== 'id' && D.UI && D.UI[s]) { const a = D.UI[s].split('|'); o = a[LORD.indexOf(CFG.lang)] || a[0] || s; }
  if (v) o = o.replace(/\{(\w+)\}/g, (_, k) => v[k] != null ? v[k] : '');
  return o;
}
/* L(): isi materi {id, en}. Bahasa selain id memakai en (atau bahasanya sendiri bila ada). */
const L = o => o == null ? '' : typeof o === 'string' ? o : (CFG.lang === 'id' ? (o.id || o.en) : (o[CFG.lang] || o.en || o.id));
const mean = w => w ? (CFG.lang === 'id' ? w.id : w.en) : '';
const locale = () => ({ id: 'id-ID', en: 'en-GB', ar: 'ar-u-nu-latn', zh: 'zh-CN' })[CFG.lang] || CFG.lang;

/* ---------- utilitas ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0], ri = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const uniq = (a, f = x => x) => { const s = new Set(); return a.filter(x => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
const dkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const mmss = s => { s = Math.max(0, Math.ceil(s)); return String(s / 60 | 0).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const seeded = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const sshuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function el(h) { const tp = document.createElement('template'); tp.innerHTML = h.trim(); return tp.content.firstElementChild; }
let toastT; function toast(m) { const tt = $('#toast'); if (!tt) return; tt.textContent = m; tt.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => tt.classList.remove('on'), 2600); }
async function copyText(s) { try { await navigator.clipboard.writeText(s); } catch (e) { const a = document.createElement('textarea'); a.value = s; document.body.append(a); a.select(); try { document.execCommand('copy'); } catch (x) {} a.remove(); } toast(t('Tersalin. Tempel di chat Claude.')); }
const loaded = {};
function need(...names) { return Promise.all(names.map(n => loaded[n] || (loaded[n] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'data-' + n + '.js'; s.onload = res; s.onerror = () => { delete loaded[n]; rej(new Error(n)); }; document.head.appendChild(s); })))); }

/* ---------- hari beruntun & statistik ---------- */
const markActive = () => { const d = LS.get('days', []); const k = dkey(); if (!d.includes(k)) { d.push(k); if (d.length > 900) d.splice(0, d.length - 900); LS.set('days', d); } };
function streak() { const s = new Set(LS.get('days', [])); let n = 0; const d = new Date(); if (!s.has(dkey(d))) d.setDate(d.getDate() - 1); while (s.has(dkey(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
const ST = Object.assign({ xp: 0, n: 0, c: 0, sk: {}, tone: {}, topic: {}, day: {} }, LS.get('stats', {}));
const saveST = () => LS.set('stats', ST);
const today = () => { const k = dkey(); return ST.day[k] || (ST.day[k] = { n: 0, c: 0, xp: 0, les: 0, game: 0, lis: 0, nw: 0 }); };
function addXP(n) { ST.xp += n; today().xp += n; saveST(); }
const level = xp => Math.floor(Math.sqrt((xp || 0) / 40)) + 1;

/* ---------- suara (Web Speech), mengutamakan suara Mandarin daratan yang jelas ---------- */
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo\b|reed|rocko|sandy|shelley|奶奶|爷爷/i;
const SP = { ok: 'speechSynthesis' in window, cn: [], tw: [], all: [], tries: 0, cb: [] };
function vScore(v) {
  const l = (v.lang || '').replace('_', '-').toLowerCase();
  if (!(l.startsWith('zh') || l.startsWith('cmn'))) return -1;
  if (/hk|yue|mo$/.test(l) || /canton|粤|sinji/i.test(v.name)) return -1;
  if (NOVELTY.test(v.name)) return -1;
  let s = /tw|hant/.test(l) ? 40 : 100;
  if (/tingting|ting-ting|lili|lilian|li-mu|yu-shu|yushu|meijia|xiaoxiao|yunxi|yunyang|xiaoyi|huihui|yaoyao|kangkang|普通话|mandarin/i.test(v.name)) s += 30;
  if (/premium|enhanced|ditingkatkan|neural|natural|online/i.test(v.name)) s += 20;
  if (v.localService) s += 3;
  return s;
}
function loadVoices() {
  if (!SP.ok) return;
  const vs = (speechSynthesis.getVoices() || []).map(v => ({ v, s: vScore(v) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.v);
  SP.all = vs; SP.cn = vs.filter(v => !/tw|hant/i.test(v.lang)); SP.tw = vs.filter(v => /tw|hant/i.test(v.lang));
  SP.cb.forEach(f => { try { f(); } catch (e) {} });
}
if (SP.ok) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; const iv = setInterval(() => { SP.tries++; loadVoices(); if (SP.all.length || SP.tries > 24) clearInterval(iv); }, 250); }
const voice = () => (CFG.voice && SP.all.find(v => v.voiceURI === CFG.voice)) || SP.cn[0] || SP.tw[0] || null;
const voiceState = () => !SP.ok ? 'nosupport' : !SP.all.length ? (SP.tries > 24 ? 'none' : 'loading') : !SP.cn.length ? 'twonly' : 'ok';
const keepU = [];
function say(text, o = {}) {
  if (!SP.ok || !text) { o.onend && setTimeout(o.onend, 400); return; }
  const go = () => {
    const u = new SpeechSynthesisUtterance(String(text).replace(/\{[^}]*\}/g, '').replace(/\s+/g, ''));
    const v = voice(); u.lang = v ? v.lang : 'zh-CN'; if (v) u.voice = v;
    const slow = o.slow != null ? o.slow : CFG.rate === 'slow';
    u.rate = slow ? 0.6 : 0.9;
    if (o.onend) { u.onend = o.onend; u.onerror = o.onend; }
    keepU.push(u); if (keepU.length > 20) keepU.shift();
    try { speechSynthesis.speak(u); } catch (e) {}
  };
  try { if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 80); } else go(); } catch (e) {}
}
const stopSay = () => { try { speechSynthesis.cancel(); } catch (e) {} };
function sayList(arr, o = {}, i = 0) { if (i >= arr.length) { o.done && o.done(); return; } o.each && o.each(i); say(arr[i], { slow: o.slow, onend: () => setTimeout(() => sayList(arr, o, i + 1), o.gap || 420) }); }
let unlocked = false; const unlock = () => { if (unlocked || !SP.ok) return; unlocked = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'zh-CN'; speechSynthesis.speak(u); } catch (e) {} };
document.addEventListener('touchend', unlock, { once: true, passive: true }); document.addEventListener('click', unlock, { once: true });

/* ---------- efek suara lembut (Web Audio) ---------- */
let AC = null; const ac = () => AC || (AC = new (window.AudioContext || window.webkitAudioContext)());
function sfx(kind) {
  if (!CFG.sfx) return;
  try {
    const c = ac(), now = c.currentTime;
    const note = (f, t0, d, type = 'sine', g = .12) => { const o = c.createOscillator(), v = c.createGain(); o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0, now + t0); v.gain.linearRampToValueAtTime(g, now + t0 + .02); v.gain.exponentialRampToValueAtTime(.001, now + t0 + d); o.connect(v).connect(c.destination); o.start(now + t0); o.stop(now + t0 + d + .05); };
    if (kind === 'ok') { note(784, 0, .25); note(1047, .09, .35); }
    else if (kind === 'no') { note(330, 0, .3, 'triangle', .09); note(294, .12, .35, 'triangle', .08); }
    else if (kind === 'tap') note(660, 0, .08, 'sine', .05);
    else if (kind === 'win') [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * .09, .45, 'sine', .1));
    else if (kind === 'flip') note(520, 0, .12, 'triangle', .06);
  } catch (e) {}
}
let amb = null;
function ambient(on) {
  try {
    if (!on) { if (amb) { amb.forEach(n => { try { n.stop(); } catch (e) {} }); amb = null; } return; }
    if (amb) return; const c = ac(); const len = c.sampleRate * 2, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * .4;
    const src = c.createBufferSource(); src.buffer = b; src.loop = true; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; const g = c.createGain(); g.gain.value = .035; src.connect(f).connect(g).connect(c.destination); src.start();
    const cr = c.createOscillator(), cg = c.createGain(), lfo = c.createOscillator(), lg = c.createGain(); cr.frequency.value = 4300; cg.gain.value = 0; lfo.frequency.value = 3.2; lg.gain.value = .006; lfo.connect(lg).connect(cg.gain); cr.connect(cg).connect(c.destination); cr.start(); lfo.start();
    amb = [src, cr, lfo];
  } catch (e) {}
}

/* ---------- pinyin: pemenggalan suku kata, nada, warna ---------- */
const SYL = new Set(('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu lv luan lve lue lun luo ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nv nuan nve nue nuo o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo').split(' '));
const TM = { 'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4', 'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4', 'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4', 'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4', 'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4', 'ǖ': 'v1', 'ǘ': 'v2', 'ǚ': 'v3', 'ǜ': 'v4', 'ü': 'v0' };
const PY = {};
PY.ci = c => { const l = c.toLowerCase(); if (TM[l]) return [TM[l][0], +TM[l][1]]; if (/[a-z]/.test(l)) return [l, 0]; return null; };
PY.seg = base => { const n = base.length, memo = {}; const f = i => { if (i === n) return []; if (i in memo) return memo[i]; for (let L = Math.min(7, n - i); L >= 1; L--) { const s = base.substr(i, L); if (i > 0 && /^[aoe]/.test(s)) continue; let ok = SYL.has(s), er = false; if (!ok && i + L === n && L > 1 && s.endsWith('r') && SYL.has(s.slice(0, -1))) { ok = true; er = true; } if (ok) { const r = f(i + L); if (r) return (memo[i] = [[i, L, er], ...r]); } } return (memo[i] = null); }; return f(0); };
const pyCache = new Map();
PY.tok = py => {
  py = String(py || '').normalize('NFC'); if (pyCache.has(py)) return pyCache.get(py);
  const out = [], ch = [...py]; let i = 0;
  while (i < ch.length) {
    if (!PY.ci(ch[i])) { out.push({ sep: ch[i] }); i++; continue; }
    let j = i; const run = []; while (j < ch.length && PY.ci(ch[j])) { run.push(ch[j]); j++; }
    const info = run.map(PY.ci), base = info.map(x => x[0]).join(''), sg = PY.seg(base);
    if (!sg) out.push({ s: run.join(''), b: base, t: Math.max(...info.map(x => x[1])), bad: 1 });
    else sg.forEach(([a, L, er]) => { const p = info.slice(a, a + L); out.push({ s: run.slice(a, a + L).join(''), b: base.substr(a, L), t: Math.max(...p.map(x => x[1])), er }); });
    i = j;
  }
  pyCache.set(py, out); return out;
};
PY.syl = py => PY.tok(py).filter(x => x.sep == null);
PY.tone = py => { const s = PY.syl(py); return s.length === 1 ? s[0].t : -1; };
PY.num = py => PY.syl(py).map(s => s.b + (s.t || '')).join('');
PY.add = (base, tn) => { if (!tn) return base.replace(/v/g, 'ü'); const M = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' }; let k = base.indexOf('a'); if (k < 0) k = base.indexOf('e'); if (k < 0 && base.includes('ou')) k = base.indexOf('o'); if (k < 0) for (let i = base.length - 1; i >= 0; i--) if ('iouv'.includes(base[i])) { k = i; break; } if (k < 0) return base; return (base.slice(0, k) + M[base[k]][tn - 1] + base.slice(k + 1)).replace(/v/g, 'ü'); };
PY.color = py => PY.tok(py).map(x => x.sep != null ? esc(x.sep) : `<span class="t${x.t}">${esc(x.s)}</span>`).join('');
const HAN = /\p{Script=Han}/u;
PY.colorHz = (hz, py) => { const sy = PY.syl(py), cs = [...String(hz)]; let k = 0, out = '', used = -1; for (const c of cs) { if (!HAN.test(c)) { out += esc(c); continue; } if (c === '儿' && k > 0 && sy[k - 1].er && used !== k - 1) { used = k - 1; out += `<span class="t${sy[k - 1].t}">儿</span>`; continue; } if (k >= sy.length) return esc(hz); out += `<span class="t${sy[k].t}">${c}</span>`; k++; } return k === sy.length ? out : esc(hz); };
function rebuildPy(py, i, nb, nt) { let k = -1; return PY.tok(py).map(x => { if (x.sep != null) return x.sep; k++; if (k !== i) return x.s; const s = (x.er && /r$/.test(nb)) ? PY.add(nb.slice(0, -1), nt) + 'r' : PY.add(nb, nt); return /^[A-Z]/.test(x.s) ? s[0].toUpperCase() + s.slice(1) : s; }).join(''); }
PY.toneVar = py => { const o = new Set(); PY.syl(py).forEach((s, i) => { if (s.t) [1, 2, 3, 4].filter(x => x !== s.t).forEach(x => o.add(rebuildPy(py, i, s.b, x))); }); o.delete(py); return [...o]; };
const CONF = [[/^zh/, 'z'], [/^ch/, 'c'], [/^sh/, 's'], [/^z(?!h)/, 'zh'], [/^c(?!h)/, 'ch'], [/^s(?!h)/, 'sh'], [/^j/, 'zh'], [/^q/, 'ch'], [/^x/, 'sh'], [/^r/, 'l'], [/^l/, 'r'], [/ang$/, 'an'], [/an$/, 'ang'], [/eng$/, 'en'], [/en$/, 'eng'], [/ing$/, 'in'], [/in$/, 'ing'], [/ian$/, 'iang'], [/^([nl])v/, '$1u'], [/^([nl])u$/, '$1v'], [/ong$/, 'eng'], [/^b/, 'p'], [/^p/, 'b'], [/^d/, 't'], [/^t/, 'd'], [/^g/, 'k'], [/^k/, 'g']];
PY.confuse = py => { const o = new Set(); PY.syl(py).forEach((s, i) => { const b = s.er ? s.b.replace(/r$/, '') : s.b; CONF.forEach(([re, rp]) => { if (!re.test(b)) return; const nb = b.replace(re, rp); if (nb !== b && SYL.has(nb)) o.add(rebuildPy(py, i, s.er ? nb + 'r' : nb, s.t)); }); }); o.delete(py); return [...o]; };
/* perbandingan pinyin ketikan: kembalikan 'ok' | 'near' (nada hilang) | 'no' */
PY.norm = s => { s = String(s).normalize('NFC').toLowerCase().replace(/u:|ü/g, 'v').replace(/[\s'’\-.,，。!?！？]/g, ''); if (/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(s)) return PY.num(s); return s.replace(/[05]/g, ''); };
PY.check = (input, target, needTone) => {
  const u = PY.norm(input), g = PY.num(target).replace(/0/g, '');
  const letters = x => x.replace(/\d/g, '').replace(/([jqxy])v/g, '$1u');
  if (letters(u) !== letters(g)) return 'no';
  const tu = u.replace(/[^\d]/g, ''), tg = g.replace(/[^\d]/g, '');
  if (!tu) return needTone ? 'no' : 'near';
  if (tu === tg) return 'ok';
  /* 一 / 不 boleh dengan nada asli atau nada berubah */
  const sy = PY.syl(target);
  let k = 0; const us = u.match(/[a-z]+\d?/g) || [];
  const loose = us.length === sy.length && sy.every((s, i) => { const d = (us[i].match(/\d/) || [''])[0]; return !d || +d === s.t || ((s.b === 'yi' || s.b === 'bu') && /[1234]/.test(d)); });
  return loose && us.every(x => /\d/.test(x)) ? 'ok' : 'no';
};

/* ---------- kamus: kosakata HSK + kata tambahan ---------- */
const W = [], DICT = {}, POLY = new Set(), XD = {};
function buildDict() {
  if (W.length) return;
  [D.V1, D.V2, D.V3].forEach((s, li) => (s || '').split('\n').forEach((l, n) => {
    const f = l.split('|'); if (f.length < 9) return;
    const w = { h: f[0], p: f[1], pos: f[2], mw: f[3] ? { c: f[3].split(' ')[0], p: f[3].split(' ')[1] } : null, id: f[4], en: f[5], ex: f[6], exId: f[7], exEn: f[8], lv: li + 1 };
    if (DICT[w.h]) { if (DICT[w.h].p !== w.p) { POLY.add(w.h); w.poly = 1; DICT[w.h].poly = 1; } w.k = w.h + '#' + w.p; } else { w.k = w.h; DICT[w.h] = w; }
    W.push(w);
  }));
  (D.X || '').split('\n').forEach(l => { const f = l.split('|'); if (f.length >= 4) XD[f[0]] = { h: f[0], p: f[1], id: f[2], en: f[3], x: 1 }; });
}
const lookup = h => DICT[h] || XD[h] || null;
const WK = k => W.find(w => w.k === k);
/* teks Mandarin ditulis dengan spasi antarkata. 词{pinyin} untuk cara baca khusus. */
const PUNC = /^([，。？！、：；…“”"'（）—·,.!?:;()《》]*)(.*?)([，。？！、：；…“”"'（）—·,.!?:;()《》]*)$/;
function toks(s) {
  const out = [];
  String(s || '').split(/\s+/).filter(Boolean).forEach(raw => {
    const m = raw.match(PUNC); const pre = m[1], core = m[2], post = m[3];
    [...pre].forEach(c => out.push({ pu: c }));
    if (core) { const o = core.match(/^(.+?)\{(.+)\}$/); const h = o ? o[1] : core; const e = lookup(h); let p = o ? o[2] : e ? e.p : [...h].map(c => (lookup(c) || {}).p || '').reduce((a, b) => a + (a && /^[aoeāáǎàōóǒòēéěè]/.test(b) ? "'" : '') + b, ''); out.push({ h, p, e: o ? (W.find(w => w.h === h && w.p === o[2]) || e) : e }); }
    [...post].forEach(c => out.push({ pu: c }));
  });
  /* 一 dan 不 berubah nada menurut kata berikutnya */
  const NUM = '零二三四五六七八九十';
  out.forEach((x, i) => {
    if (x.h !== '一' && x.h !== '不') return;
    const nx = out[i + 1], pv = out[i - 1]; if (!nx || nx.pu) return;
    if (x.h === '一' && ((pv && (pv.h === '第' || (pv.h && NUM.includes(pv.h)))) || NUM.includes(nx.h[0]))) return;
    const tn = (PY.syl(nx.p)[0] || {}).t; if (!tn) return;
    if (x.h === '不') x.p = tn === 4 ? 'bú' : 'bù'; else x.p = tn === 4 ? 'yí' : 'yì';
  });
  return out;
}
const plain = s => String(s || '').replace(/\{[^}]*\}/g, '').replace(/\s+/g, '');
const pyOf = s => { const ts = toks(s); let o = ''; ts.forEach((x, i) => { if (x.pu) { o += /[，,]/.test(x.pu) ? ', ' : /[。.]/.test(x.pu) ? '. ' : /[？?]/.test(x.pu) ? '? ' : /[！!]/.test(x.pu) ? '! ' : ''; return; } o += (o && !/\s$/.test(o) ? ' ' : '') + x.p; }); o = o.trim(); return o ? o[0].toUpperCase() + o.slice(1) : o; };
/* render teks: setiap kata bisa diketuk (pinyin di atas aksara) */
function zh(s, o = {}) {
  const ts = toks(s); let first = true;
  const body = ts.map(x => {
    if (x.pu) return `<span class="pu">${esc(x.pu)}</span>`;
    let p = x.p; if (first && o.cap !== false) { p = p ? p[0].toUpperCase() + p.slice(1) : p; } first = false;
    return `<ruby class="w" data-h="${esc(x.h)}" data-p="${esc(x.p)}"><span class="hc">${CFG.tone ? PY.colorHz(x.h, x.p) : esc(x.h)}</span><rt>${CFG.tone ? PY.color(p) : esc(p)}</rt></ruby>`;
  }).join('');
  return `<span class="zh${o.cls ? ' ' + o.cls : ''}" lang="zh-Hans" dir="ltr">${body}</span>`;
}
/* kata tunggal: aksara + pinyin berwarna */
const hz = (h, p, cls) => `<span class="zh ${cls || ''}" lang="zh-Hans" dir="ltr"><ruby class="w" data-h="${esc(h)}" data-p="${esc(p)}"><span class="hc">${CFG.tone ? PY.colorHz(h, p) : esc(h)}</span><rt>${CFG.tone ? PY.color(p) : esc(p)}</rt></ruby></span>`;
const pyH = p => `<span class="pyl" dir="ltr">${CFG.tone ? PY.color(p) : esc(p)}</span>`;
const zhPlain = h => `<span class="zh" lang="zh-Hans" dir="ltr">${esc(plain(h))}</span>`;
/* aksara tradisional (info tambahan) */
let TRADM = null; const trad = h => { if (!TRADM) { TRADM = {}; const s = [...(D.TRAD || '')]; for (let i = 0; i + 1 < s.length; i += 2) if (s[i] !== s[i + 1]) TRADM[s[i]] = s[i + 1]; } const r = [...h].map(c => TRADM[c] || c).join(''); return r === h ? '' : r; };
/* radikal tiap aksara */
let RADM = null; const radOf = c => { if (!RADM) { RADM = {}; (D.RAD || '').split('\n').forEach(l => { const f = l.split('|'); [...(f[4] || '')].forEach(ch => { if (!RADM[ch]) RADM[ch] = f; }); }); } return RADM[c] || null; };

/* ---------- ikon kecil antarmuka ---------- */
const IC = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.4" fill="currentColor"/></svg>',
  vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  slow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15c0-4 3.5-7 8-7s8 3 8 7z"/><path d="M20 13h2"/><path d="M6 15v2M18 15v2"/><path d="M9 9.5 12 15l3-5.5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/></svg>',
  learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v14c-3-1-5-1-8 1-3-2-5-2-8-1z"/><path d="M12 6v14"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg>',
  arena: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
  sim: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
  prog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-2.6 1.4-4 2.5-5 0 2 1 3.4 2.3 3.4C10.8 7.5 10 5 12 2z"/></svg>'
};
const sayB = (h, label) => `<button class="say" data-say="${esc(plain(h))}" aria-label="${esc(t('Putar'))} ${esc(label || '')}">${IC.vol}</button>`;
const slowB = h => `<button class="say slow" data-say="${esc(plain(h))}" data-slow="1" aria-label="${esc(t('Putar pelan'))}">${IC.slow}</button>`;
const lv = n => n ? `<span class="lv l${n}">HSK ${n}</span>` : '';

/* ---------- klik global: suara, kata, pinyin ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); e.stopPropagation(); say(b.dataset.say, b.dataset.slow ? { slow: true } : {}); b.classList.add('ping'); setTimeout(() => b.classList.remove('ping'), 350); return; }
  const w = e.target.closest('ruby.w');
  if (w && !w.closest('.notap')) { e.stopPropagation(); if (CFG.py !== 'always') w.classList.toggle('show'); if (!w.closest('.nopop')) wordPop(w.dataset.h, w.dataset.p); }
});
function wordPop(h, p) {
  const e = W.find(x => x.h === h && x.p === p) || lookup(h);
  const m = e ? mean(e) : ''; const tr = CFG.trad ? trad(h) : '';
  const rads = [...h].map(radOf).filter(Boolean);
  sheet(`<div class="wp"><div class="wph">${hz(h, p, 'big')}${tr ? `<span class="trad">${t('Tradisional')}: <span lang="zh-Hant">${esc(tr)}</span></span>` : ''}</div>
   <div class="row">${sayB(h)}${slowB(h)}${e && e.lv ? lv(e.lv) : e && e.x ? `<span class="lv">${t('di luar daftar HSK')}</span>` : ''}</div>
   <p class="wpm">${esc(m || t('Arti belum tersedia'))}</p>
   ${e && e.mw ? `<p class="small">${t('Kata bantu bilangan')}: ${hz(e.mw.c, e.mw.p)}</p>` : ''}
   ${rads.length ? `<p class="small">${t('Radikal')}: ${uniq(rads, r => r[0]).map(r => `<span class="zh">${r[0]}</span> ${esc(IDN() ? r[2] : r[3])}`).join(' · ')}</p>` : ''}
   ${e && e.ex && e.h === h ? `<div class="exl">${zh(e.ex, { cls: 'nopop' })}<span class="tr">${esc(IDN() ? e.exId : e.exEn)}</span></div>` : ''}
   ${e && e.lv ? `<div class="row"><button class="btn soft" data-addcard="${esc(e.k)}">${t('Tambah ke kartu hafalan')}</button></div>` : ''}</div>`);
  say(h);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-addcard]'); if (!b) return; const c = LS.get('srs', {}); if (!c[b.dataset.addcard]) { c[b.dataset.addcard] = { d: dkey(), i: 0, e: 2.5 }; LS.set('srs', c); } toast(t('Masuk ke kartu hafalan.')); b.disabled = true; });

/* ---------- lembar bawah (sheet) ---------- */
function sheet(html, o = {}) {
  closeSheet(); const s = el(`<div class="sheet" role="dialog" aria-modal="true"><div class="sin"><button class="sx" aria-label="${esc(t('Tutup'))}">${IC.x}</button>${html}</div></div>`);
  document.body.appendChild(s); requestAnimationFrame(() => s.classList.add('on'));
  s.addEventListener('click', e => { if (e.target === s || e.target.closest('.sx')) closeSheet(); });
  o.after && o.after(s); return s;
}
function closeSheet() { $$('.sheet').forEach(s => s.remove()); }

/* ---------- tema ---------- */
const SKY_TOP = { pagi: '#FBD3E0', siang: '#A6D3FA', sore: '#C7A6EA', malam: '#231F4E' };
function theme() { const th = CFG.theme === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : CFG.theme; document.documentElement.dataset.theme = th; barColor(); }
/* warna bilah status mengikuti langit di Beranda, dan latar aplikasi di halaman lain */
function barColor() { const m = $('meta[name=theme-color]'); if (m) m.content = (typeof curRoute !== 'undefined' && (curRoute === 'home' || curRoute === 'learn') && !document.body.classList.contains('insess')) ? SKY_TOP[timeOfDay()] : document.documentElement.dataset.theme === 'dark' ? '#1B1830' : '#F8F5FE'; }
function applyCfg() {
  const b = document.body; b.classList.toggle('pyTap', CFG.py === 'tap'); b.classList.toggle('pyHide', CFG.py === 'hidden'); b.classList.toggle('noTone', !CFG.tone);
  document.documentElement.lang = CFG.lang === 'zh' ? 'zh-Hans' : CFG.lang; document.documentElement.dir = CFG.lang === 'ar' ? 'rtl' : 'ltr'; theme();
}
matchMedia('(prefers-color-scheme: dark)').addEventListener && matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);

/* ---------- router ---------- */
const R = {}; let cleanup = null, curRoute = '', RID = 0;
const alive = id => id === RID;
const MAIN = ['home', 'learn', 'practice', 'arena', 'sim', 'progress'];
function go(h) { if (location.hash === '#/' + h) route(); else location.hash = '#/' + h; }
function route() {
  RID++; stopSay(); closeSheet(); leaveSession(); $$('#celeb,#combo,.confetti').forEach(x => x.remove()); if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
  const raw = location.hash.replace(/^#\/?/, '') || 'home'; const [name, ...args] = raw.split('/');
  const fn = R[name] || R.home; curRoute = R[name] ? name : 'home';
  const v = $('#view'); v.innerHTML = ''; v.className = 'view v-' + curRoute + ' s-' + (SEC_OF[curRoute] || 'lav'); window.scrollTo(0, 0);
  void v.offsetWidth; v.classList.add('enter');
  const PARENT = { game: 'arena', daily: 'practice', review: 'practice', journal: 'progress', placement: 'practice', exam: 'sim', garden: 'progress', plan: 'progress', profile: 'home' };
  const tab = MAIN.includes(curRoute) ? curRoute : PARENT[curRoute] || 'learn';
  $$('#tabbar a').forEach(a => a.classList.toggle('on', a.dataset.r === tab));
  const back = !MAIN.includes(curRoute); setBar({ on: back, title: '', back: () => { if (history.length > 1 && VISITS > 1) history.back(); else go(tab); } }); VISITS++;
  const fail = err => { console.error(err); v.innerHTML = `<div class="card note">${t('Bagian ini gagal dimuat. Coba buka lagi saat online.')}</div>`; };
  try { const r = fn(v, ...args.map(decodeURIComponent)); if (r && r.then) r.catch(fail); } catch (e) { fail(e); }
  barColor();
}
let VISITS = 0;
/* ---------- bilah atas: tombol kembali di semua halaman bawah, tombol keluar di semua sesi ---------- */
let barBack = null;
function setBar(o) {
  const tb = $('#topbar'); if (!tb) return; tb.className = (o.on ? 'on ' : '') + (o.sess ? 'sess' : ''); $('#view').classList.toggle('hasback', !!o.on);
  const b = $('#backb'); b.innerHTML = o.sess ? IC.x : IC.back; b.setAttribute('aria-label', o.sess ? t('Akhiri sesi') : t('Kembali')); barBack = o.back; b.onclick = () => barBack && barBack();
  $('#tbt').textContent = o.title || ''; $('#tbr').innerHTML = o.right || ''; onScrollBar();
}
const onScrollBar = () => { const tb = $('#topbar'); if (tb) tb.classList.toggle('solid', window.scrollY > 34); };
window.addEventListener('scroll', onScrollBar, { passive: true });
/* sesi layar penuh: menu bawah disembunyikan, selalu ada tombol X untuk berhenti.
   o = { title, back, results(): fungsi lihat hasil bila sudah ada jawaban, answered(): jumlah terjawab, quit(): keluar langsung } */
function enterSession(o) {
  document.body.classList.add('insess'); const rid = RID;
  const out = () => { leaveSession(); go(o.back || 'practice'); };
  setBar({ on: 1, sess: 1, title: o.title, right: o.right, back: () => {
    if (o.quit) return o.quit(); const n = o.answered ? o.answered() : 0;
    const s = sheet(`<div class="exitbox">${tt({ size: 120, eyes: 'open', mouth: 'unsure', ears: 'fold', brows: 'up' })}<h2>${t('Akhiri sesi?')}</h2><p>${n ? t('Kamu sudah menjawab {n} soal. Jawabanmu tetap tersimpan.', { n }) : t('Kamu bisa kembali kapan saja.')}</p>
      <button class="btn wide" data-stay>${t('Lanjutkan sesi')}</button>${n && o.results ? `<button class="btn soft wide" data-res>${t('Akhiri & lihat hasil')}</button>` : ''}<button class="btn ghost wide" data-out>${t('Keluar')}</button></div>`);
    const q = k => $('.sheet ' + k); q('[data-stay]').onclick = closeSheet; q('[data-out]').onclick = () => { closeSheet(); if (rid === RID) out(); }; const r = q('[data-res]'); if (r) r.onclick = () => { closeSheet(); o.results(); };
  } }); barColor();
}
function leaveSession() { document.body.classList.remove('insess'); }
window.addEventListener('hashchange', route);
/* header halaman dengan ilustrasi */
/* warna tiap bagian: kartu, papan kepala, dan bar ikut warna ini */
const SEC_OF = { home: 'lav', learn: 'mint', track: 'orchid', lesson: 'lav', lessonq: 'lav', vocab: 'mint', pinyin: 'sakura', hanzi: 'lav', read: 'mint', listen: 'sky', story: 'lav', speak: 'sakura', write: 'peach', examday: 'aqua', lab: 'sky', practice: 'sakura', daily: 'lav', review: 'peach', journal: 'peach', progress: 'aqua', garden: 'mint', plan: 'lav', placement: 'mint', profile: 'sakura', arena: 'peach', game: 'peach', sim: 'sky', exam: 'sky', phrases: 'sky', phraseq: 'sky' };
function pageHead(title, sub, art, color) {
  const k = (String(color || '').match(/--(\w+)/) || [, 'lav'])[1].replace(/L$/, '');
  const v = $('#view'); if (v) { v.className = v.className.replace(/\bs-\w+/g, '').trim() + ' s-' + k; }
  const tb = $('#tbt'); if (tb && !document.body.classList.contains('insess')) tb.innerHTML = title;
  return `<header class="phead s-${k}"><div class="phtx"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="phart">${art || ''}</div></header>`; }
