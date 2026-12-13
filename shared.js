/* 中文 Belajar Mandarin — fungsi bersama (suara, pinyin, warna nada, penyimpanan) */
(function(){
'use strict';
const Z = window.Z = {};

/* ---------- penyimpanan ---------- */
Z.get = (k, d) => { try { const v = localStorage.getItem('zw.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
Z.set = (k, v) => { try { localStorage.setItem('zw.' + k, JSON.stringify(v)); } catch (e) {} };
Z.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
Z.today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
Z.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
Z.pick = a => a[Math.random() * a.length | 0];

/* hari beruntun */
Z.markActive = () => { const d = Z.get('days', []); const t = Z.today(); if (!d.includes(t)) { d.push(t); if (d.length > 800) d.splice(0, d.length - 800); Z.set('days', d); } };
Z.streak = () => {
  const s = new Set(Z.get('days', [])); let n = 0; const d = new Date();
  const key = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  if (!s.has(key(d))) d.setDate(d.getDate() - 1);
  while (s.has(key(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
};

/* ---------- pengaturan ---------- */
Z.cfg = Object.assign({ py: true, tr: true, tone: true, slow: false, voice: '' }, Z.get('cfg', {}));
Z.saveCfg = () => { Z.set('cfg', Z.cfg); Z.applyCfg(); };
Z.applyCfg = () => {
  const b = document.body; if (!b) return;
  b.classList.toggle('noPy', !Z.cfg.py);
  b.classList.toggle('noTr', !Z.cfg.tr);
  b.classList.toggle('noTone', !Z.cfg.tone);
  document.querySelectorAll('[data-cfg]').forEach(el => { const k = el.dataset.cfg; el.classList.toggle('on', !!Z.cfg[k]); el.setAttribute('aria-pressed', !!Z.cfg[k]); });
};

/* ---------- suara (dioptimalkan untuk Safari iOS) ---------- */
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo\b|reed|rocko|sandy|shelley|奶奶|爷爷/i;
let voices = [], chosen = null, tries = 0;
const S = Z.speech = { supported: 'speechSynthesis' in window, list: [], listeners: [] };
function score(v) {
  const l = (v.lang || '').replace('_', '-').toLowerCase();
  if (!l.startsWith('zh') && !l.startsWith('cmn')) return -1;
  if (/hk|yue|mo$/.test(l) || /canton|粤|sinji/i.test(v.name)) return -1; // Kanton, bukan Mandarin
  let s = 0;
  if (l === 'zh-cn' || l === 'cmn-cn' || l === 'zh-hans-cn' || l === 'zh') s += 100; else if (/tw/.test(l)) s += 30; else s += 50;
  if (NOVELTY.test(v.name)) s -= 500;
  if (/tingting|ting-ting|lili|lilian|yu-?shu|xiaoxiao|yunxi|yunyang|xiaoyi|huihui|yaoyao|kangkang|普通话|mandarin/i.test(v.name)) s += 30;
  if (/premium|enhanced|ditingkatkan|neural|natural|online/i.test(v.name)) s += 20;
  if (v.localService) s += 3;
  return s;
}
function load() {
  if (!S.supported) return;
  voices = speechSynthesis.getVoices() || [];
  S.list = voices.map(v => ({ v, s: score(v) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.v);
  chosen = (Z.cfg.voice && S.list.find(v => v.voiceURI === Z.cfg.voice)) || S.list.find(v => score(v) >= 100) || S.list[0] || null;
  S.listeners.forEach(f => { try { f(); } catch (e) {} });
}
if (S.supported) {
  load();
  speechSynthesis.onvoiceschanged = load;
  const iv = setInterval(() => { tries++; if (voices.length) { load(); clearInterval(iv); } else { load(); if (tries > 24) clearInterval(iv); } }, 250);
}
S.state = () => {
  if (!S.supported) return 'nosupport';
  if (!voices.length) return tries > 24 ? 'novoice' : 'loading';
  if (!chosen) return 'novoice';
  const l = chosen.lang.replace('_', '-').toLowerCase();
  return /tw/.test(l) ? 'twonly' : 'ok';
};
S.current = () => chosen;
S.setVoice = uri => { Z.cfg.voice = uri; Z.set('cfg', Z.cfg); load(); };
const keep = [];
Z.say = (text, opt) => {
  opt = opt || {};
  if (!S.supported || !text) { opt.onend && setTimeout(opt.onend, 300); return; }
  const go = () => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = chosen ? chosen.lang : 'zh-CN';
    if (chosen) u.voice = chosen;
    const slow = opt.slow != null ? opt.slow : Z.cfg.slow;
    u.rate = opt.rate || (slow ? 0.6 : 0.92);
    u.pitch = 1;
    if (opt.onend) { u.onend = opt.onend; u.onerror = opt.onend; }
    keep.push(u); if (keep.length > 20) keep.shift();
    try { speechSynthesis.speak(u); } catch (e) {}
  };
  try {
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 70); } else go();
  } catch (e) {}
};
Z.stopSay = () => { try { speechSynthesis.cancel(); } catch (e) {} };
/* iOS: "membuka kunci" audio pada sentuhan pertama */
let unlocked = false;
const unlock = () => { if (unlocked || !S.supported) return; unlocked = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'zh-CN'; speechSynthesis.speak(u); } catch (e) {} };
document.addEventListener('touchend', unlock, { once: true, passive: true });
document.addEventListener('click', unlock, { once: true });

Z.voiceHelp = `<b>Cara memasang suara Mandarin di iPhone:</b>
<ol><li>Buka <b>Pengaturan</b> → <b>Aksesibilitas</b> → <b>Konten Lisan</b> → <b>Suara</b>.</li>
<li>Pilih <b>Mandarin (Tiongkok Daratan)</b> / <i>Chinese (China mainland)</i>.</li>
<li>Ketuk <b>Tingting</b> atau <b>Lilian</b>, lalu unduh versi <b>Ditingkatkan / Premium</b> bila ada (ikon awan).</li>
<li>Hindari suara “Eloquence” (Eddy, Flo, Reed, Rocko, Sandy, Shelley, Grandma, Grandpa) — suaranya seperti robot.</li>
<li>Tutup aplikasi ini sepenuhnya, lalu buka lagi.</li></ol>`;

/* klik global: data-say="hanzi" (data-slow="1" untuk pelan) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) { e.stopPropagation(); const sl = b.dataset.slow; Z.say(b.dataset.say, sl ? { slow: sl === '1' } : {}); b.classList.add('ping'); setTimeout(() => b.classList.remove('ping'), 400); return; }
  const p = e.target.closest('.py,.tr');
  if (p && (document.body.classList.contains('noPy') || document.body.classList.contains('noTr'))) p.classList.toggle('peek');
});

/* ---------- pinyin: pemenggalan suku kata & warna nada ---------- */
const SYL = new Set(('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu lv luan lve lue lun luo ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nv nuan nve nue nuo o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo').split(' '));
const TM = { 'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4', 'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4', 'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4', 'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4', 'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4', 'ǖ': 'v1', 'ǘ': 'v2', 'ǚ': 'v3', 'ǜ': 'v4', 'ü': 'v0' };
function charInfo(c) { const lc = c.toLowerCase(); if (TM[lc]) return [TM[lc][0], +TM[lc][1]]; if (/[a-z]/.test(lc)) return [lc, 0]; return null; }
function segRun(base) {
  const n = base.length, memo = {};
  function f(i) {
    if (i === n) return [];
    if (i in memo) return memo[i];
    for (let L = Math.min(7, n - i); L >= 1; L--) {
      const s = base.substr(i, L);
      if (i > 0 && /^[aoe]/.test(s)) continue; // tanpa apostrof, suku kata vokal tidak di tengah
      let ok = SYL.has(s), er = false;
      if (!ok && i + L === n && L > 1 && s.endsWith('r') && SYL.has(s.slice(0, -1))) { ok = true; er = true; }
      if (ok) { const r = f(i + L); if (r) return (memo[i] = [[i, L, er], ...r]); }
    }
    return (memo[i] = null);
  }
  return f(0);
}
const cache = new Map();
Z.pyTokens = py => {
  py = String(py || '').normalize('NFC');
  if (cache.has(py)) return cache.get(py);
  const out = []; const chars = [...py]; let i = 0;
  while (i < chars.length) {
    if (!charInfo(chars[i])) { out.push({ sep: chars[i] }); i++; continue; }
    let j = i; const run = [];
    while (j < chars.length && charInfo(chars[j])) { run.push(chars[j]); j++; }
    const info = run.map(charInfo), base = info.map(x => x[0]).join('');
    const seg = segRun(base);
    if (!seg) out.push({ s: run.join(''), b: base, t: Math.max(...info.map(x => x[1])), bad: true });
    else seg.forEach(([a, L, er]) => { const part = info.slice(a, a + L); out.push({ s: run.slice(a, a + L).join(''), b: base.substr(a, L), t: Math.max(...part.map(x => x[1])), er }); });
    i = j;
  }
  cache.set(py, out); return out;
};
Z.syls = py => Z.pyTokens(py).filter(t => !t.sep);
Z.colorPy = py => Z.pyTokens(py).map(t => t.sep != null ? Z.esc(t.sep) : `<span class="t${t.t}">${Z.esc(t.s)}</span>`).join('');
const HAN = /\p{Script=Han}/u;
Z.colorHz = (hz, py) => {
  const sy = Z.syls(py); const chars = [...String(hz)]; let k = 0, out = '', ok = true; let usedEr = -1;
  for (const c of chars) {
    if (!HAN.test(c)) { out += Z.esc(c); continue; }
    if (c === '儿' && k > 0 && sy[k - 1].er && usedEr !== k - 1) { usedEr = k - 1; out += `<span class="t${sy[k - 1].t}">儿</span>`; continue; }
    if (k >= sy.length) { ok = false; break; }
    out += `<span class="t${sy[k].t}">${c}</span>`; k++;
  }
  if (!ok || k !== sy.length) return Z.esc(hz);
  return out;
};
Z.toneOf = py => { const s = Z.syls(py); return s.length === 1 ? s[0].t : -1; };
Z.numbered = py => Z.syls(py).map(s => s.b + (s.t || '')).join('');
Z.normInput = s => String(s).normalize('NFC').toLowerCase().replace(/u:|ü/g, 'v').replace(/[^a-z0-9āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, '')
  .replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, c => TM[c][0]);
Z.addTone = (base, t) => {
  if (!t) return base.replace(/v/g, 'ü');
  const M = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' };
  let idx = base.indexOf('a'); if (idx < 0) idx = base.indexOf('e'); if (idx < 0 && base.includes('ou')) idx = base.indexOf('o');
  if (idx < 0) { for (let i = base.length - 1; i >= 0; i--) if ('iouv'.includes(base[i])) { idx = i; break; } }
  if (idx < 0) return base;
  return (base.slice(0, idx) + M[base[idx]][t - 1] + base.slice(idx + 1)).replace(/v/g, 'ü');
};
Z.isSyl = b => SYL.has(b);
/* ganti suku kata ke-i dengan base & nada baru, pertahankan huruf kapital */
function rebuild(py, i, nb, nt) {
  let k = -1;
  return Z.pyTokens(py).map(t => {
    if (t.sep != null) return t.sep;
    k++;
    if (k !== i) return t.s;
    const s = (t.er && /r$/.test(nb)) ? Z.addTone(nb.slice(0, -1), nt) + 'r' : Z.addTone(nb, nt);
    return /^[A-Z]/.test(t.s) ? s[0].toUpperCase() + s.slice(1) : s;
  }).join('');
}
Z.toneVariants = py => {
  const sy = Z.syls(py), out = new Set();
  sy.forEach((s, i) => { if (!s.t) return; [1, 2, 3, 4].filter(t => t !== s.t).forEach(t => out.add(rebuild(py, i, s.b, t))); });
  out.delete(py); return [...out];
};
const CONF = [[/^zh/, 'z'], [/^ch/, 'c'], [/^sh/, 's'], [/^z(?!h)/, 'zh'], [/^c(?!h)/, 'ch'], [/^s(?!h)/, 'sh'], [/^j/, 'zh'], [/^q/, 'ch'], [/^x/, 'sh'], [/^r/, 'l'], [/^l/, 'r'], [/ang$/, 'an'], [/an$/, 'ang'], [/eng$/, 'en'], [/en$/, 'eng'], [/ing$/, 'in'], [/in$/, 'ing'], [/ian$/, 'iang'], [/^([nl])v/, '$1u'], [/^([nl])u$/, '$1v'], [/^(y|j|q|x)u/, '$1i'], [/ong$/, 'eng'], [/^b/, 'p'], [/^p/, 'b'], [/^d/, 't'], [/^t/, 'd'], [/^g/, 'k'], [/^k/, 'g']];
Z.confuse = py => {
  const sy = Z.syls(py), out = new Set();
  sy.forEach((s, i) => {
    const b = s.er ? s.b.replace(/r$/, '') : s.b;
    CONF.forEach(([re, rp]) => { if (!re.test(b)) return; const nb = b.replace(re, rp); if (nb !== b && SYL.has(nb)) out.add(rebuild(py, i, s.er ? nb + 'r' : nb, s.t)); });
  });
  out.delete(py); return [...out];
};
/* tampilan standar: hanzi berwarna + pinyin berwarna */
Z.hz = (h, p) => `<span class="hz">${p ? Z.colorHz(h, p) : Z.esc(h)}</span>`;
Z.py = p => `<span class="py">${Z.colorPy(p)}</span>`;
Z.tr = t => `<span class="tr">${Z.esc(t)}</span>`;
Z.SPK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
Z.TURTLE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c0-4 3.5-7 8-7s8 3 8 7z"/><path d="M20 13h2"/><path d="M6 15v2M18 15v2"/><path d="M9 9.5 12 15l3-5.5"/></svg>';
Z.sayBtn = (h, label) => `<button class="say" data-say="${Z.esc(h)}" aria-label="Putar ${Z.esc(label || h)}">${Z.SPK}</button>`;
Z.slowBtn = h => `<button class="say slow" data-say="${Z.esc(h)}" data-slow="1" aria-label="Putar pelan">${Z.TURTLE}</button>`;
/* baris contoh: [hanzi, pinyin, terjemahan] */
Z.ex = (e, cls) => `<div class="exl ${cls || ''}">${Z.sayBtn(e[0])}<div>${Z.hz(e[0], e[1])}${Z.py(e[1])}${e[2] ? Z.tr(e[2]) : ''}</div></div>`;

/* ---------- 发音 Lab: 60 kata yang sering salah ucap ---------- */
Z.LABCAT = {
  zh: ['zh · ch · sh', 'Lidah melengkung', 'Ujung lidah diangkat dan ditekuk ke belakang, menyentuh langit-langit keras di belakang gusi atas. Bibir santai, tidak dimonyongkan. ch berhembus, zh tidak.'],
  z: ['z · c · s', 'Desis di gigi', 'Ujung lidah menempel di belakang gigi atas, bibir sedikit tersenyum. z = “ds”, c = “ts” berhembus. Huruf i setelahnya bukan “i”, hanya dengungan.'],
  j: ['j · q · x', 'Lidah datar', 'Ujung lidah turun ke belakang gigi bawah, bagian tengah lidah naik ke langit-langit, bibir tersenyum lebar. Selalu diikuti bunyi i atau ü.'],
  r: ['r', 'Bukan r Indonesia', 'Posisi lidah seperti sh (ditekuk), tapi pita suara bergetar — mirip “r” Inggris pada “run”. Lidah TIDAK bergetar seperti “r” Indonesia.'],
  v: ['ü', 'i + bibir bulat', 'Ucapkan “i” panjang, lalu bulatkan bibir seperti mau bersiul tanpa menggerakkan lidah. Setelah j, q, x, y titiknya hilang tapi tetap dibaca ü.'],
  e: ['e', 'e dari tenggorokan', 'Mulut setengah terbuka, bibir tidak bulat, lidah ditarik ke belakang. Mirip “e” pada “emas” dengan sedikit “eu” Sunda. Bukan “é”.'],
  n: ['-n vs -ng', 'Akhiran sengau', '-n: di akhir, ujung lidah menempel di gusi atas (seperti “makan”). -ng: pangkal lidah naik ke langit-langit lunak, mulut tetap terbuka (seperti “bang”).'],
  ian: ['ian', 'Dibaca “yen”', 'Tulisan ian dibaca “yen”: a berubah menjadi e karena diapit i dan n. Begitu juga yan dibaca “yen”.'],
  ong: ['ong', 'Dibaca “ung”', 'Bibir bulat seperti “u”, lalu akhiri dengan -ng. Bukan “ong” seperti pada “bongkar”.'],
  dip: ['iu · ui · un · ie · uo', 'Vokal tersembunyi', 'iu = i-ou, ui = u-ei, un = u-en: ada vokal yang tidak ditulis. ie dibaca “ye”, uo dibaca “wo”.'],
  er: ['er · -r', 'Lidah melengkung', 'er: ucapkan “e” dari tenggorokan sambil menekuk lidah ke belakang. -r di akhir kata (哪儿) menyatu dengan suku kata sebelumnya, bukan suku baru.'],
  sd: ['Perubahan nada', 'Tone sandhi', 'Nada 3 + nada 3 → nada pertama jadi nada 2. 不 jadi bú sebelum nada 4. 一 jadi yí sebelum nada 4 dan yì sebelum nada lain.']
};
Z.LAB = [
['知道','zhīdào','zh','jr-dau — i di sini hanya dengung','mengetahui'],['中国','Zhōngguó','zh','jung-kuo','Tiongkok'],['吃饭','chīfàn','zh','chr-fan — ch berhembus','makan'],['出租车','chūzūchē','zh','chu-dzu-chə','taksi'],['是','shì','zh','shr — bukan “si”','adalah'],['老师','lǎoshī','zh','lau-shr','guru'],['商店','shāngdiàn','zh','shang-dyen','toko'],['春天','chūntiān','zh','chuən-thyen','musim semi'],
['字','zì','z','dz — dengung pendek, bukan “zi”','huruf'],['自己','zìjǐ','z','dz-ci','diri sendiri'],['菜','cài','z','tsai — ts berhembus','masakan'],['厕所','cèsuǒ','z','tsə-suo','toilet'],['四','sì','z','s — dengung, bukan “si”','empat'],['岁','suì','z','suei','umur (tahun)'],
['鸡','jī','j','ci — seperti “c” pada “cinta”','ayam'],['机场','jīchǎng','j','ci-chang','bandara'],['去','qù','j','chü — bukan “ku”!','pergi'],['七','qī','j','chi — berhembus, bibir senyum','tujuh'],['谢谢','xièxie','j','sye-sye','terima kasih'],['学校','xuéxiào','j','syüe-syau','sekolah'],['喜欢','xǐhuan','j','syi-huan','suka'],
['人','rén','r','rən — r Inggris seperti “run”','orang'],['热','rè','r','rə','panas'],['日','rì','r','r — dengung dengan lidah ditekuk','hari, matahari'],['认识','rènshi','r','rən-shr','kenal'],['肉','ròu','r','rou','daging'],
['女','nǚ','v','nü — i dengan bibir bulat','perempuan'],['绿','lǜ','v','lü','hijau'],['鱼','yú','v','ü — bukan “yu”','ikan'],['雨','yǔ','v','ü (nada 3)','hujan'],['旅游','lǚyóu','v','lü-you','berwisata'],
['饿','è','e','ə — seperti “e” pada “emas”','lapar'],['喝','hē','e','hə','minum'],['哥哥','gēge','e','kə-kə','kakak laki-laki'],['可乐','kělè','e','khə-lə','cola'],['德国','Déguó','e','tə-kuo','Jerman'],
['很','hěn','n','hən — lidah di gusi','sangat'],['冷','lěng','n','ləng — pangkal lidah naik','dingin'],['心','xīn','n','syin','hati'],['星期','xīngqī','n','sying-chi','minggu'],['晚上','wǎnshang','n','wan-shang','malam'],['房间','fángjiān','n','fang-cyen','kamar'],
['天','tiān','ian','thyen — bukan “tian”','langit, hari'],['钱','qián','ian','chyen','uang'],['见面','jiànmiàn','ian','cyen-myen','bertemu'],['点','diǎn','ian','tyen','titik, jam'],
['东西','dōngxi','ong','tung-syi','barang'],['红','hóng','ong','hung','merah'],['工作','gōngzuò','ong','kung-dzuo','bekerja'],['公司','gōngsī','ong','kung-s','perusahaan'],
['六','liù','dip','liou','enam'],['对','duì','dip','tuei','benar'],['水','shuǐ','dip','shuei','air'],['很多','hěn duō','dip','hən tuo','banyak'],['姐姐','jiějie','dip','cye-cye','kakak perempuan'],
['二','èr','er','ər — lidah melengkung','dua'],['哪儿','nǎr','er','nar — satu suku kata','di mana'],
['你好','nǐ hǎo','sd','dibaca ní hǎo (3+3 → 2+3)','halo'],['不是','bú shì','sd','bú shr — 不 jadi nada 2','bukan'],['一起','yìqǐ','sd','yì chi — 一 jadi nada 4','bersama']
];
})();
