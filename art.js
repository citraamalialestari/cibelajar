'use strict';
/* Mandarin Cifocus · ilustrasi SVG buatan sendiri: Tuantuan (团团) si kelinci bulan, teman-temannya, taman bulan, fase bulan, dan gambar kata. */
const INK = '#3F3866', MILK = '#FFFDF8', PINK = '#F5B5CB', CHEEK = '#F49BBA', LILAC = '#C9B8F2', LILAC2 = '#9F89E0', SKY = '#AFD3F7', MINT = '#A9E3C9', PEACH = '#F9C3AE', SILVER = '#CBD6EE';
const SW = `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- Tuantuan: boneka ekspresif ---------- */
function tt(o = {}) {
  o = Object.assign({ eyes: 'open', mouth: 'smile', brows: '', armL: 12, armR: 12, ears: 'up', tilt: 0, jump: 0, props: [], size: 160, cls: '' }, o);
  const rad = a => a * Math.PI / 180;
  const hL = [60 - 34 * Math.sin(rad(o.armL)), 150 + 34 * Math.cos(rad(o.armL))], hR = [140 + 34 * Math.sin(rad(o.armR)), 150 + 34 * Math.cos(rad(o.armR))];
  const P = new Set(o.props), back = [], front = [], top = [];
  const ear = (x, rot, fold, side) => `<g class="tear tear${side}" transform="translate(${x} 64) rotate(${rot})"><g class="tearin"><ellipse cx="0" cy="${fold ? -22 : -38}" rx="14.5" ry="${fold ? 24 : 40}" fill="${MILK}" ${SW}/><ellipse cx="0" cy="${fold ? -21 : -36}" rx="7.5" ry="${fold ? 15 : 29}" fill="${PINK}"/>${fold ? `<g transform="translate(0 -44) rotate(125)"><ellipse cx="0" cy="-12" rx="12" ry="15" fill="${MILK}" ${SW}/><ellipse cx="0" cy="-12" rx="5.5" ry="9" fill="${PINK}"/></g>` : ''}</g></g>`;
  const er = { up: [-10, 10], perk: [-3, 3], droop: [-128, 128], fold: [-10, 10], wide: [-24, 24] }[o.ears] || [-10, 10];
  const ears = ear(80, er[0], false, 'L') + ear(120, er[1], o.ears === 'fold', 'R');
  const eye = (x, kind) => {
    const y = 98;
    if (kind === 'happy') return `<path d="M${x - 9} ${y + 3} Q${x} ${y - 9} ${x + 9} ${y + 3}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (kind === 'closed') return `<path d="M${x - 9} ${y - 1} Q${x} ${y + 8} ${x + 9} ${y - 1}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (kind === 'star') return `<path d="M${x} ${y - 12} L${x + 3.5} ${y - 3.5} L${x + 12} ${y - 2} L${x + 5.5} ${y + 4} L${x + 7.5} ${y + 12} L${x} ${y + 7.5} L${x - 7.5} ${y + 12} L${x - 5.5} ${y + 4} L${x - 12} ${y - 2} L${x - 3.5} ${y - 3.5}Z" fill="${LILAC2}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
    if (kind === 'down') return `<path d="M${x - 8} ${y} A8 8 0 0 0 ${x + 8} ${y}Z" fill="${INK}"/>`;
    const dx = kind === 'side' ? 4 : 0;
    let s = `<ellipse cx="${x + dx}" cy="${y}" rx="8.2" ry="10" fill="#3A3354"/><circle cx="${x + dx + 3}" cy="${y - 4}" r="3.1" fill="#fff"/><circle cx="${x + dx - 2.5}" cy="${y + 4}" r="1.5" fill="#fff"/>`;
    if (kind === 'teary') s += `<path d="M${x - 2} ${y + 12} q-5 8 0 11 q5 -3 0 -11z" fill="#BCDDF5" stroke="#8DB8DA" stroke-width="1.2"/>`;
    return s;
  };
  const eyes = `<g class="teyes">${o.eyes === 'wink' ? eye(80, 'open') + eye(120, 'happy') : eye(80, o.eyes) + eye(120, o.eyes)}</g>`;
  const brows = { up: `<path d="M71 81 Q80 75 89 81M111 81 Q120 75 129 81"`, worried: `<path d="M71 80 L88 85M112 85 L129 80"`, det: `<path d="M71 84 L88 79M112 79 L129 84"` }[o.brows];
  const mouth = {
    smile: `<path d="M91 115 Q95.5 121 100 115 Q104.5 121 109 115" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    laugh: `<path d="M89 113 Q100 131 111 113Z" fill="#6E3A57" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M94 121 Q100 127 106 121 Q100 118 94 121Z" fill="#F59DB4"/>`,
    smirk: `<path d="M92 117 Q101 121 109 112" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    o: `<ellipse cx="100" cy="119" rx="5" ry="6" fill="#6E3A57" stroke="${INK}" stroke-width="2"/>`,
    unsure: `<path d="M90 118 Q94.5 113 99 118 Q103.5 123 108 118" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    flat: `<path d="M93 118 L107 118" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    chew: `<ellipse cx="100" cy="118" rx="7" ry="4" fill="#6E3A57"/>`
  }[o.mouth] || '';
  const arm = (x, a) => `<g transform="translate(${x} 150) rotate(${a})"><ellipse cx="0" cy="17" rx="12" ry="20" fill="${MILK}" ${SW}/></g>`;
  /* benda-benda */
  const at = (p, s) => `<g transform="translate(${p[0]} ${p[1]})">${s}</g>`;
  if (P.has('cloud')) back.push(`<path d="M38 214 q-14 0 -14 -12 q0 -14 16 -13 q4 -16 22 -12 q10 -14 30 -6 q16 -12 30 2 q22 -4 22 14 q14 2 12 14 q-2 12 -16 13z" fill="#fff" stroke="${LILAC2}" stroke-width="3"/>`);
  if (P.has('books')) back.push(`<rect x="52" y="208" width="96" height="11" rx="3" fill="${SKY}" ${SW}/><rect x="58" y="197" width="84" height="11" rx="3" fill="${PINK}" ${SW}/><rect x="56" y="219" width="92" height="9" rx="3" fill="${MINT}" ${SW}/>`);
  if (P.has('kite')) back.push(`<path d="M${hR[0]} ${hR[1]} Q190 120 172 46" fill="none" stroke="${LILAC2}" stroke-width="2"/><path d="M172 14 L190 40 L172 66 L154 40Z" fill="${PINK}" ${SW}/><path d="M172 14V66M154 40H190" stroke="${INK}" stroke-width="2"/><path d="M172 66 q-6 10 2 16 q8 6 0 16" fill="none" stroke="${LILAC2}" stroke-width="2.5"/>`);
  if (P.has('balloon')) back.push(`<path d="M${hL[0]} ${hL[1]} Q26 110 34 70" fill="none" stroke="${LILAC2}" stroke-width="2"/><ellipse cx="34" cy="44" rx="20" ry="25" fill="${PINK}" ${SW}/><path d="M30 69 l4 6 l4 -6z" fill="${PINK}" stroke="${INK}" stroke-width="2"/>`);
  if (P.has('umbrella')) back.push(`<path d="M${hR[0]} ${hR[1]} L${hR[0] - 6} 24" stroke="${INK}" stroke-width="3.2"/><path d="M40 52 Q${hR[0] - 6} -14 ${hR[0] + 50} 52 Q${hR[0] + 32} 40 ${hR[0] + 14} 52 Q${hR[0] - 6} 40 ${hR[0] - 26} 52 Q${(40 + hR[0]) / 2 - 10} 40 40 52Z" fill="${SKY}" ${SW}/><path d="M${hR[0] - 6} 24 L${hR[0] - 26} 52M${hR[0] - 6} 24 L${hR[0] + 14} 52M${hR[0] - 6} 24 L${(40 + hR[0]) / 2 - 10} 52" stroke="${LILAC2}" stroke-width="2"/>`);
  if (P.has('moon')) front.push(`<path d="M70 188 A40 40 0 1 1 132 140 A30 30 0 1 0 70 188Z" fill="#F3F0FF" ${SW}/><circle cx="96" cy="160" r="3" fill="${LILAC}"/><circle cx="110" cy="176" r="2.2" fill="${LILAC}"/>`);
  if (P.has('medal')) front.push(`<path d="M86 140 L100 168 L114 140" fill="none" stroke="${LILAC2}" stroke-width="6"/><circle cx="100" cy="176" r="13" fill="${SILVER}" ${SW}/><path d="M100 168 l2.6 5.4 5.9 .8 -4.3 4.1 1 5.9 -5.2 -2.8 -5.2 2.8 1 -5.9 -4.3 -4.1 5.9 -.8z" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`);
  if (P.has('book')) front.push(`<path d="M62 168 Q81 160 100 170 Q119 160 138 168 L138 196 Q119 188 100 198 Q81 188 62 196Z" fill="#fff" ${SW}/><path d="M100 170V198" stroke="${INK}" stroke-width="2.5"/><path d="M70 176 Q82 172 93 178M70 184 Q82 180 93 186M107 178 Q118 172 130 176M107 186 Q118 180 130 184" stroke="${LILAC2}" stroke-width="2" fill="none"/>`);
  if (P.has('teacup')) front.push(`<path d="M80 168 h40 v10 q0 18 -20 18 q-20 0 -20 -18z" fill="${MINT}" ${SW}/><path d="M120 172 q10 0 10 8 q0 8 -10 8" fill="none" stroke="${INK}" stroke-width="3"/><path d="M92 160 q-4 -6 0 -10M104 160 q-4 -6 0 -10" stroke="${LILAC2}" stroke-width="2.4" fill="none"/>`);
  if (P.has('trophy')) top.push(at([hR[0], hR[1] - 22], `<path d="M-16 -18 h32 v8 q0 18 -16 20 q-16 -2 -16 -20z" fill="${SILVER}" ${SW}/><path d="M-16 -12 q-10 0 -10 7 q0 8 11 9M16 -12 q10 0 10 7 q0 8 -11 9" fill="none" stroke="${INK}" stroke-width="3"/><rect x="-4" y="10" width="8" height="8" fill="${SILVER}" stroke="${INK}" stroke-width="2.4"/><rect x="-12" y="18" width="24" height="7" rx="2" fill="${LILAC}" ${SW}/><path d="M0 -12 l2 4 4.5 .6 -3.3 3.1 .8 4.4 -4 -2.1 -4 2.1 .8 -4.4 -3.3 -3.1 4.5 -.6z" fill="#fff"/>`));
  if (P.has('brush')) top.push(at(hR, `<g transform="rotate(30)"><rect x="-3" y="-30" width="6" height="30" rx="2" fill="${LILAC}" ${SW}/><path d="M-4 0 q4 14 0 20 q-4 -6 -4 -12z M-4 0 h8 q2 10 -4 20 q-6 -10 -4 -20z" fill="${INK}"/></g>`));
  if (P.has('scroll')) top.push(at(hL, `<rect x="-22" y="-4" width="40" height="52" rx="3" fill="#fff" ${SW}/><rect x="-25" y="-8" width="46" height="7" rx="3" fill="${LILAC}" ${SW}/><rect x="-25" y="45" width="46" height="7" rx="3" fill="${LILAC}" ${SW}/><text x="-2" y="31" font-size="24" text-anchor="middle" fill="${INK}" font-family="PingFang SC,Noto Sans SC,sans-serif">中</text>`));
  if (P.has('lantern')) top.push(at(hR, `<path d="M0 0 V14" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="34" r="26" fill="#FBE7EE" opacity=".5"/><rect x="-6" y="12" width="12" height="5" rx="2" fill="${LILAC2}"/><ellipse cx="0" cy="33" rx="17" ry="18" fill="${PINK}" ${SW}/><path d="M-8 17 Q-14 33 -8 50M8 17 Q14 33 8 50M0 15V51" stroke="#E59AB3" stroke-width="2" fill="none"/><rect x="-6" y="50" width="12" height="5" rx="2" fill="${LILAC2}"/><path d="M0 55 v9" stroke="${LILAC2}" stroke-width="2.5"/>`));
  if (P.has('bun')) top.push(at([hR[0] - 6, hR[1] - 4], `<path d="M-15 6 q0 -18 15 -18 q15 0 15 18z" fill="#fff" ${SW}/><path d="M-6 -6 q6 -6 12 0M-2 -10 q2 -4 4 0" stroke="${LILAC2}" stroke-width="2" fill="none"/>`));
  if (P.has('milktea')) top.push(at([hR[0] - 4, hR[1] - 10], `<path d="M-12 -14 h24 l-3 30 h-18z" fill="${PEACH}" ${SW}/><path d="M-13 -14 h26" stroke="${INK}" stroke-width="3"/><path d="M3 -14 l6 -16" stroke="${LILAC2}" stroke-width="4" stroke-linecap="round"/><circle cx="-4" cy="10" r="2.6" fill="${INK}"/><circle cx="3" cy="12" r="2.6" fill="${INK}"/><circle cx="-1" cy="6" r="2.6" fill="${INK}"/>`));
  if (P.has('magnifier')) top.push(at(hR, `<circle cx="-10" cy="-22" r="14" fill="${SKY}" fill-opacity=".6" ${SW}/><path d="M0 -12 L10 0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`));
  if (P.has('wand')) top.push(at(hR, `<path d="M0 0 L-6 -30" stroke="${LILAC2}" stroke-width="4" stroke-linecap="round"/><path d="M-6 -46 l4 8 9 1 -6.5 6 1.6 9 -8 -4.4 -8 4.4 1.6 -9 -6.5 -6 9 -1z" fill="#FFF6C9" stroke="${INK}" stroke-width="2"/>`));
  if (P.has('flag')) top.push(at(hR, `<path d="M0 6 V-48" stroke="${INK}" stroke-width="3"/><path d="M0 -48 L34 -38 L0 -28Z" fill="${MINT}" ${SW}/>`));
  if (P.has('cap')) top.push(`<path d="M70 56 v14 q30 12 60 0 v-14z" fill="#6A6290" ${SW}/><path d="M100 30 L150 48 L100 66 L50 48Z" fill="#7C73A8" ${SW}/><circle cx="100" cy="48" r="4" fill="${PINK}"/><path d="M100 48 L140 56 V78" fill="none" stroke="${PINK}" stroke-width="3.5"/><path d="M135 76 h10 l-2 12 h-6z" fill="${PINK}" stroke="${INK}" stroke-width="1.6"/>`);
  if (P.has('headphones')) top.push(`<path d="M56 98 Q56 40 100 40 Q144 40 144 98" fill="none" stroke="${LILAC2}" stroke-width="7" stroke-linecap="round"/><rect x="44" y="86" width="18" height="28" rx="8" fill="${LILAC}" ${SW}/><rect x="138" y="86" width="18" height="28" rx="8" fill="${LILAC}" ${SW}/>`);
  if (P.has('headband')) top.push(`<path d="M54 82 Q100 62 146 82 L146 92 Q100 72 54 92Z" fill="${PINK}" ${SW}/><path d="M146 84 l14 -6 l-4 10 l6 8 l-16 -4z" fill="${PINK}" ${SW}/><text x="100" y="86" font-size="12" font-weight="700" text-anchor="middle" fill="${INK}" font-family="PingFang SC,Noto Sans SC,sans-serif">加油</text>`);
  if (P.has('bandage')) top.push(`<g transform="translate(118 72) rotate(-20)"><rect x="-13" y="-5" width="26" height="10" rx="4" fill="${PEACH}" stroke="${INK}" stroke-width="2"/><rect x="-5" y="-13" width="10" height="26" rx="4" fill="${PEACH}" stroke="${INK}" stroke-width="2"/></g>`);
  if (P.has('plum')) top.push(`<g transform="translate(70 62)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-7" rx="5.5" ry="7" transform="rotate(${a})" fill="${PINK}" stroke="${INK}" stroke-width="1.6"/>`).join('')}<circle r="3" fill="#fff" stroke="${INK}" stroke-width="1.4"/></g>`);
  if (P.has('nightcap')) top.push(`<path d="M62 62 Q100 18 140 58 Q160 74 168 104" fill="none"/><path d="M60 64 Q96 10 140 52 Q156 70 162 98 L150 96 Q140 72 126 64 Q98 52 70 70Z" fill="${LILAC}" ${SW}/><circle cx="160" cy="102" r="8" fill="#fff" ${SW}/><path d="M58 66 Q100 50 142 62" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`);
  if (P.has('zzz')) top.push(`<text x="150" y="58" font-size="20" font-weight="800" fill="${LILAC2}">z</text><text x="164" y="40" font-size="26" font-weight="800" fill="${LILAC2}">Z</text>`);
  if (P.has('notes')) top.push(`<path d="M28 60 v-22 l14 -4 v22" fill="none" stroke="${LILAC2}" stroke-width="3"/><circle cx="24" cy="61" r="5" fill="${LILAC2}"/><circle cx="38" cy="57" r="5" fill="${LILAC2}"/><path d="M168 46 v-20" stroke="${PINK}" stroke-width="3"/><circle cx="164" cy="47" r="5" fill="${PINK}"/>`);
  if (P.has('hearts')) top.push(`<path d="M30 70 c-6 -8 -18 -2 -10 8 l10 9 l10 -9 c8 -10 -4 -16 -10 -8z" fill="${PINK}" stroke="${INK}" stroke-width="2"/><path d="M168 54 c-4 -6 -13 -1 -7 6 l7 6 l7 -6 c6 -7 -3 -12 -7 -6z" fill="${PINK}" stroke="${INK}" stroke-width="2"/>`);
  if (P.has('sparkles')) top.push(`<path d="M30 40 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z" fill="${LILAC}" stroke="${INK}" stroke-width="1.6"/><path d="M168 98 l2.4 7 7 2.4 -7 2.4 -2.4 7 -2.4 -7 -7 -2.4 7 -2.4z" fill="${SKY}" stroke="${INK}" stroke-width="1.6"/><path d="M164 24 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="${PINK}" stroke="${INK}" stroke-width="1.4"/>`);
  if (P.has('sweat')) top.push(`<path d="M146 74 q-7 10 0 14 q7 -4 0 -14z" fill="#BCDDF5" stroke="#8DB8DA" stroke-width="1.4"/>`);
  if (P.has('confetti')) top.push([[24, 30, PINK], [178, 70, MINT], [36, 120, SKY], [170, 140, LILAC], [60, 22, MINT], [150, 20, PEACH], [20, 170, LILAC], [182, 190, PINK]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="8" height="12" rx="2" fill="${c}" transform="rotate(${i * 37} ${x} ${y})"/>`).join(''));
  if (P.has('chin')) { }
  const body = `<g class="tbody" transform="translate(0 ${-o.jump}) rotate(${o.tilt} 100 210)"><g class="tbob">${ears}${arm(60, o.armL)}${arm(140, -o.armR)}<ellipse cx="100" cy="164" rx="52" ry="47" fill="${MILK}" ${SW}/><ellipse cx="100" cy="172" rx="30" ry="28" fill="#FFF7F0"/><ellipse cx="80" cy="207" rx="17" ry="9" fill="${MILK}" ${SW}/><ellipse cx="120" cy="207" rx="17" ry="9" fill="${MILK}" ${SW}/><circle cx="100" cy="98" r="50" fill="${MILK}" ${SW}/><path d="M60 138 Q100 156 140 138 L141 149 Q100 167 59 149Z" fill="${LILAC}" ${SW}/><path d="M118 150 l4 26 l12 -4 l-4 -24z" fill="${LILAC}" ${SW}/>${eyes}${brows ? brows + ` fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` : ''}<ellipse cx="66" cy="113" rx="10" ry="6" fill="${CHEEK}" opacity=".85"/><ellipse cx="134" cy="113" rx="10" ry="6" fill="${CHEEK}" opacity=".85"/><path d="M96 106 Q100 103.5 104 106 Q100 111 96 106Z" fill="#EE97B0"/>${mouth}${front.join('')}${top.join('')}</g></g>`;
  const vb = o.vb || '-28 -62 256 298'; const [, , vw, vh] = vb.split(' ').map(Number);
  return `<svg class="tt ${o.cls}" viewBox="${vb}" width="${o.size}" height="${Math.round(o.size * vh / vw)}" aria-hidden="true" overflow="visible">${o.vb ? '' : `<ellipse class="tshadow" cx="100" cy="226" rx="48" ry="6" fill="${INK}" opacity=".12"/>`}${back.join('')}${body}</svg>`;
}
/* 26 adegan */
const SCN = {
  champion: { eyes: 'happy', mouth: 'laugh', armL: 150, armR: 165, ears: 'perk', jump: 8, props: ['trophy', 'sparkles', 'confetti'] },
  medal: { eyes: 'star', mouth: 'laugh', armL: 40, armR: 40, ears: 'up', props: ['medal', 'sparkles'] },
  graduate: { eyes: 'happy', mouth: 'smile', armL: 20, armR: 150, jump: 18, props: ['cap', 'books'] },
  moonhug: { eyes: 'closed', mouth: 'smile', armL: 38, armR: 38, props: ['moon', 'hearts'] },
  dance: { eyes: 'closed', mouth: 'laugh', armL: 130, armR: 40, tilt: 9, jump: 5, props: ['headphones', 'notes'] },
  reading: { eyes: 'down', mouth: 'smile', armL: 34, armR: 34, props: ['book'] },
  calligraphy: { eyes: 'open', mouth: 'flat', brows: 'det', armL: 40, armR: 60, props: ['brush', 'scroll'] },
  lantern: { eyes: 'open', mouth: 'smile', armL: 15, armR: 80, props: ['lantern'] },
  bun: { eyes: 'happy', mouth: 'chew', armL: 15, armR: 150, props: ['bun'] },
  milktea: { eyes: 'happy', mouth: 'smile', armL: 15, armR: 140, props: ['milktea'] },
  kite: { eyes: 'open', mouth: 'laugh', armL: 15, armR: 140, props: ['kite'] },
  cloud: { eyes: 'happy', mouth: 'laugh', armL: 100, armR: 100, jump: 12, props: ['cloud'] },
  fight: { eyes: 'open', mouth: 'smirk', brows: 'det', armL: 150, armR: 150, props: ['headband'] },
  umbrella: { eyes: 'open', mouth: 'smile', armL: 15, armR: 150, props: ['umbrella'] },
  bandage: { eyes: 'open', mouth: 'unsure', brows: 'worried', armL: 12, armR: 160, ears: 'fold', props: ['bandage', 'sweat'] },
  plum: { eyes: 'wink', mouth: 'smile', armL: 15, armR: 100, props: ['plum'] },
  detective: { eyes: 'side', mouth: 'o', brows: 'up', armL: 15, armR: 135, props: ['magnifier'] },
  sleepy: { eyes: 'closed', mouth: 'flat', armL: 10, armR: 10, ears: 'droop', props: ['nightcap', 'zzz'] },
  teary: { eyes: 'teary', mouth: 'unsure', brows: 'worried', armL: 10, armR: 10, ears: 'droop' },
  surprised: { eyes: 'open', mouth: 'o', brows: 'up', armL: 70, armR: 70, ears: 'wide' },
  thinking: { eyes: 'side', mouth: 'unsure', armL: 15, armR: 165, brows: 'up' },
  wave: { eyes: 'happy', mouth: 'smile', armL: 12, armR: 150 },
  tea: { eyes: 'closed', mouth: 'smile', armL: 38, armR: 38, props: ['teacup'] },
  balloon: { eyes: 'star', mouth: 'laugh', armL: 140, armR: 20, jump: 6, props: ['balloon'] },
  wand: { eyes: 'wink', mouth: 'laugh', armL: 20, armR: 140, props: ['wand', 'sparkles'] },
  flag: { eyes: 'happy', mouth: 'laugh', armL: 30, armR: 150, jump: 4, props: ['flag'] }
};
const scene = (name, size, cls) => tt(Object.assign({}, SCN[name] || SCN.wave, { size: size || 160, cls: cls || '' }));
const SCN_NAMES = Object.keys(SCN);

/* ---------- teman-teman Tuantuan ---------- */
const F = {
  turtle: `<ellipse cx="60" cy="96" rx="40" ry="10" fill="${INK}" opacity=".1"/><ellipse cx="30" cy="88" rx="9" ry="7" fill="${MINT}" ${SW}/><ellipse cx="90" cy="88" rx="9" ry="7" fill="${MINT}" ${SW}/><path d="M22 82 Q24 44 60 42 Q96 44 98 82Z" fill="#A9DCC6" ${SW}/><path d="M42 50 L48 64 L60 58 L72 64 L78 50M48 64 L44 80M72 64 L76 80M60 58 V80" fill="none" stroke="${INK}" stroke-width="2.2"/><circle cx="60" cy="40" r="17" fill="${MINT}" ${SW}/><circle cx="54" cy="38" r="3" fill="${INK}"/><circle cx="66" cy="38" r="3" fill="${INK}"/><path d="M55 46 q5 4 10 0" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="49" cy="44" rx="3.5" ry="2" fill="${CHEEK}"/><ellipse cx="71" cy="44" rx="3.5" ry="2" fill="${CHEEK}"/>`,
  koi: `<path d="M20 60 Q40 26 74 40 Q96 50 96 60 Q96 70 74 80 Q40 94 20 60Z" fill="#fff" ${SW}/><path d="M96 60 L114 44 L110 60 L114 76Z" fill="${PEACH}" ${SW}/><path d="M46 38 q10 -14 22 -2" fill="${PEACH}" ${SW}/><ellipse cx="52" cy="54" rx="10" ry="7" fill="${PEACH}"/><ellipse cx="70" cy="70" rx="8" ry="6" fill="${PINK}"/><circle cx="34" cy="56" r="4" fill="${INK}"/><circle cx="35" cy="54.6" r="1.3" fill="#fff"/><path d="M26 66 q4 3 7 0" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="38" cy="64" rx="3.5" ry="2" fill="${CHEEK}"/>`,
  cat: `<path d="M30 46 L34 18 L52 36Z M90 46 L86 18 L68 36Z" fill="#E6E1F3" ${SW}/><path d="M34 24 L36 36 L46 36Z M86 24 L84 36 L74 36Z" fill="${PINK}"/><circle cx="60" cy="58" r="32" fill="#E6E1F3" ${SW}/><circle cx="48" cy="56" r="4" fill="${INK}"/><circle cx="72" cy="56" r="4" fill="${INK}"/><path d="M57 64 l3 3 3 -3" fill="none" stroke="${INK}" stroke-width="2"/><path d="M54 70 q6 5 12 0" fill="none" stroke="${INK}" stroke-width="2"/><path d="M30 62 h12M30 68 l12 -2M78 62 h12M78 66 l12 2" stroke="${INK}" stroke-width="1.6"/><ellipse cx="42" cy="66" rx="4" ry="2.4" fill="${CHEEK}"/><ellipse cx="78" cy="66" rx="4" ry="2.4" fill="${CHEEK}"/>`,
  redpanda: `<circle cx="30" cy="34" r="12" fill="#F4C3B3" ${SW}/><circle cx="90" cy="34" r="12" fill="#F4C3B3" ${SW}/><circle cx="30" cy="34" r="5" fill="#fff"/><circle cx="90" cy="34" r="5" fill="#fff"/><ellipse cx="60" cy="60" rx="36" ry="32" fill="#F4C3B3" ${SW}/><ellipse cx="45" cy="50" rx="8" ry="5" fill="#fff"/><ellipse cx="75" cy="50" rx="8" ry="5" fill="#fff"/><ellipse cx="60" cy="72" rx="16" ry="12" fill="#fff"/><circle cx="46" cy="60" r="4" fill="${INK}"/><circle cx="74" cy="60" r="4" fill="${INK}"/><ellipse cx="60" cy="68" rx="4" ry="3" fill="${INK}"/><path d="M55 75 q5 4 10 0" fill="none" stroke="${INK}" stroke-width="2"/>`,
  deer: `<path d="M38 30 L30 10 M34 20 L24 16 M82 30 L90 10 M86 20 L96 16" stroke="${LILAC2}" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="28" cy="46" rx="12" ry="7" fill="${PEACH}" ${SW} transform="rotate(-25 28 46)"/><ellipse cx="92" cy="46" rx="12" ry="7" fill="${PEACH}" ${SW} transform="rotate(25 92 46)"/><ellipse cx="60" cy="60" rx="30" ry="33" fill="${PEACH}" ${SW}/><ellipse cx="60" cy="78" rx="15" ry="11" fill="#fff"/><circle cx="48" cy="56" r="4" fill="${INK}"/><circle cx="72" cy="56" r="4" fill="${INK}"/><ellipse cx="60" cy="72" rx="4" ry="3" fill="${INK}"/><circle cx="44" cy="40" r="2.5" fill="#fff"/><circle cx="76" cy="44" r="2" fill="#fff"/><ellipse cx="42" cy="66" rx="4" ry="2.4" fill="${CHEEK}"/><ellipse cx="78" cy="66" rx="4" ry="2.4" fill="${CHEEK}"/>`,
  frog: `<circle cx="40" cy="38" r="14" fill="#BFE6C4" ${SW}/><circle cx="80" cy="38" r="14" fill="#BFE6C4" ${SW}/><circle cx="40" cy="38" r="6" fill="${INK}"/><circle cx="80" cy="38" r="6" fill="${INK}"/><circle cx="42" cy="36" r="2" fill="#fff"/><circle cx="82" cy="36" r="2" fill="#fff"/><ellipse cx="60" cy="66" rx="40" ry="28" fill="#BFE6C4" ${SW}/><path d="M40 68 Q60 84 80 68" fill="none" stroke="${INK}" stroke-width="2.6"/><ellipse cx="34" cy="70" rx="5" ry="3" fill="${CHEEK}"/><ellipse cx="86" cy="70" rx="5" ry="3" fill="${CHEEK}"/>`,
  silkworm: `<circle cx="96" cy="70" r="13" fill="#FFF8EC" ${SW}/><circle cx="76" cy="66" r="15" fill="#FFF8EC" ${SW}/><circle cx="52" cy="62" r="17" fill="#FFF8EC" ${SW}/><circle cx="28" cy="56" r="18" fill="#FFF8EC" ${SW}/><circle cx="22" cy="52" r="3" fill="${INK}"/><circle cx="34" cy="52" r="3" fill="${INK}"/><path d="M24 60 q4 3 8 0" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="18" cy="60" rx="3.5" ry="2" fill="${CHEEK}"/><ellipse cx="38" cy="60" rx="3.5" ry="2" fill="${CHEEK}"/><path d="M22 38 q-4 -8 -10 -8M34 38 q4 -8 10 -8" fill="none" stroke="${INK}" stroke-width="2"/>`,
  butterfly: `<path d="M58 54 Q30 14 16 34 Q8 54 56 60Z" fill="${LILAC}" ${SW}/><path d="M62 54 Q90 14 104 34 Q112 54 64 60Z" fill="${PINK}" ${SW}/><path d="M56 62 Q24 70 30 90 Q44 98 58 66Z" fill="${SKY}" ${SW}/><path d="M64 62 Q96 70 90 90 Q76 98 62 66Z" fill="${MINT}" ${SW}/><ellipse cx="60" cy="62" rx="6" ry="22" fill="#fff" ${SW}/><circle cx="57" cy="52" r="2" fill="${INK}"/><circle cx="63" cy="52" r="2" fill="${INK}"/><path d="M57 40 q-4 -10 -10 -12M63 40 q4 -10 10 -12" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="30" cy="36" r="5" fill="#fff"/><circle cx="90" cy="36" r="5" fill="#fff"/>`,
  dragon: `<path d="M38 30 L42 14 L50 28M82 30 L78 14 L70 28" fill="${LILAC}" ${SW}/><path d="M22 56 L8 48 L14 62Z M98 56 L112 48 L106 62Z" fill="${MINT}" ${SW}/><circle cx="60" cy="60" r="34" fill="#C8DFF6" ${SW}/><path d="M40 28 q20 -10 40 0" fill="none" stroke="${MINT}" stroke-width="5" stroke-linecap="round"/><path d="M44 58 q6 -5 12 0M64 58 q6 -5 12 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="44" cy="68" rx="6" ry="3.5" fill="${CHEEK}"/><ellipse cx="76" cy="68" rx="6" ry="3.5" fill="${CHEEK}"/><path d="M55 74 q5 3 10 0" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="34" cy="78" rx="9" ry="7" fill="#C8DFF6" ${SW}/><ellipse cx="86" cy="78" rx="9" ry="7" fill="#C8DFF6" ${SW}/>`,
  goat: `<path d="M40 30 q-16 -10 -18 8 q2 10 12 4M80 30 q16 -10 18 8 q-2 10 -12 4" fill="none" stroke="${LILAC2}" stroke-width="5" stroke-linecap="round"/><ellipse cx="26" cy="52" rx="12" ry="6" fill="#fff" ${SW}/><ellipse cx="94" cy="52" rx="12" ry="6" fill="#fff" ${SW}/><ellipse cx="60" cy="58" rx="28" ry="32" fill="#fff" ${SW}/><path d="M54 88 q6 14 12 0" fill="#fff" ${SW}/><circle cx="49" cy="54" r="4" fill="${INK}"/><circle cx="71" cy="54" r="4" fill="${INK}"/><ellipse cx="60" cy="70" rx="7" ry="4" fill="${PINK}"/><ellipse cx="44" cy="64" rx="4" ry="2.4" fill="${CHEEK}"/><ellipse cx="76" cy="64" rx="4" ry="2.4" fill="${CHEEK}"/>`,
  monkey: `<circle cx="26" cy="56" r="12" fill="#EBCFC6" ${SW}/><circle cx="94" cy="56" r="12" fill="#EBCFC6" ${SW}/><circle cx="26" cy="56" r="6" fill="${PEACH}"/><circle cx="94" cy="56" r="6" fill="${PEACH}"/><circle cx="60" cy="56" r="32" fill="#EBCFC6" ${SW}/><path d="M38 60 q0 -22 22 -14 q22 -8 22 14 q0 22 -22 22 q-22 0 -22 -22z" fill="#FFF1EA"/><circle cx="50" cy="56" r="4" fill="${INK}"/><circle cx="70" cy="56" r="4" fill="${INK}"/><path d="M50 70 q10 8 20 0" fill="none" stroke="${INK}" stroke-width="2.4"/><circle cx="56" cy="64" r="1.6" fill="${INK}"/><circle cx="64" cy="64" r="1.6" fill="${INK}"/>`,
  mouse: `<circle cx="32" cy="34" r="18" fill="#E4E2EE" ${SW}/><circle cx="88" cy="34" r="18" fill="#E4E2EE" ${SW}/><circle cx="32" cy="34" r="10" fill="${PINK}"/><circle cx="88" cy="34" r="10" fill="${PINK}"/><ellipse cx="60" cy="64" rx="30" ry="27" fill="#E4E2EE" ${SW}/><circle cx="49" cy="60" r="4" fill="${INK}"/><circle cx="71" cy="60" r="4" fill="${INK}"/><circle cx="60" cy="70" r="4" fill="${PINK}" stroke="${INK}" stroke-width="1.6"/><path d="M36 70 h12M36 76 l12 -3M72 70 h12M72 73 l12 3" stroke="${INK}" stroke-width="1.5"/>`,
  elephant: `<ellipse cx="24" cy="56" rx="18" ry="22" fill="#CFDDF2" ${SW}/><ellipse cx="96" cy="56" rx="18" ry="22" fill="#CFDDF2" ${SW}/><ellipse cx="24" cy="56" rx="10" ry="14" fill="${PINK}"/><ellipse cx="96" cy="56" rx="10" ry="14" fill="${PINK}"/><circle cx="60" cy="54" r="28" fill="#CFDDF2" ${SW}/><path d="M54 66 q-2 26 10 30 q6 2 6 -4 q-6 0 -6 -26" fill="#CFDDF2" ${SW}/><circle cx="50" cy="50" r="4" fill="${INK}"/><circle cx="70" cy="50" r="4" fill="${INK}"/><ellipse cx="44" cy="62" rx="4" ry="2.4" fill="${CHEEK}"/><ellipse cx="76" cy="62" rx="4" ry="2.4" fill="${CHEEK}"/>`,
  hedgehog: `<path d="M20 74 L14 54 L28 58 L24 36 L40 46 L44 24 L56 40 L66 22 L72 42 L88 28 L88 50 L104 46 L96 64 L108 74Z" fill="${LILAC2}" ${SW}/><ellipse cx="62" cy="72" rx="34" ry="22" fill="${PEACH}" ${SW}/><circle cx="54" cy="68" r="4" fill="${INK}"/><circle cx="74" cy="68" r="4" fill="${INK}"/><ellipse cx="64" cy="78" rx="5" ry="3.5" fill="${INK}"/><ellipse cx="46" cy="78" rx="4" ry="2.4" fill="${CHEEK}"/><ellipse cx="82" cy="78" rx="4" ry="2.4" fill="${CHEEK}"/>`,
  fox: `<path d="M28 50 L26 16 L50 34Z M92 50 L94 16 L70 34Z" fill="#F7CDBD" ${SW}/><path d="M30 24 L32 38 L42 34Z M90 24 L88 38 L78 34Z" fill="#fff"/><path d="M24 50 Q30 92 60 92 Q90 92 96 50 Q80 30 60 32 Q40 30 24 50Z" fill="#F7CDBD" ${SW}/><path d="M34 62 Q48 64 60 84 Q72 64 86 62 Q80 90 60 92 Q40 90 34 62Z" fill="#fff"/><circle cx="46" cy="56" r="4" fill="${INK}"/><circle cx="74" cy="56" r="4" fill="${INK}"/><ellipse cx="60" cy="76" rx="4" ry="3" fill="${INK}"/>`,
  otter: `<circle cx="34" cy="38" r="9" fill="#D9D4E8" ${SW}/><circle cx="86" cy="38" r="9" fill="#D9D4E8" ${SW}/><ellipse cx="60" cy="62" rx="34" ry="30" fill="#D9D4E8" ${SW}/><ellipse cx="60" cy="72" rx="20" ry="14" fill="#fff"/><circle cx="48" cy="58" r="4" fill="${INK}"/><circle cx="72" cy="58" r="4" fill="${INK}"/><ellipse cx="60" cy="66" rx="5" ry="3.5" fill="${INK}"/><path d="M54 74 q6 5 12 0" fill="none" stroke="${INK}" stroke-width="2"/><path d="M40 70 h10M70 70 h10" stroke="${INK}" stroke-width="1.5"/>`
};
const friend = (k, size) => `<svg class="fr fr-${k}" viewBox="-10 -8 140 120" width="${size || 64}" height="${Math.round((size || 64) * 120 / 140)}" aria-hidden="true" overflow="visible">${F[k] || F.turtle}</svg>`;
/* kepala Tuantuan untuk avatar bulat: telinga tetap utuh */
const ttHead = (size, o = {}) => tt(Object.assign({ eyes: 'happy', mouth: 'smile' }, o, { size, vb: '-6 -44 212 212' }));

/* ---------- fase bulan (putih keunguan) ---------- */
function moon(frac, size = 56) {
  frac = Math.max(.04, Math.min(1, frac)); const r = 22, c = 26;
  const x = r * (1 - 2 * frac);
  const lit = frac >= .999 ? `<circle cx="${c}" cy="${c}" r="${r}" fill="#F4F1FF"/>` : `<path d="M${c} ${c - r} A${r} ${r} 0 0 1 ${c} ${c + r} A${Math.abs(x)} ${r} 0 0 ${x > 0 ? 1 : 0} ${c} ${c - r}Z" fill="#F4F1FF"/>`;
  return `<svg class="moonph" viewBox="0 0 52 52" width="${size}" height="${size}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="#B9B1D9" opacity=".45"/>${lit}<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${LILAC2}" stroke-width="1.6"/></svg>`;
}

/* ---------- taman bulan (berubah menurut jam) ---------- */
function timeOfDay(h = new Date().getHours()) { return h >= 5 && h < 10 ? 'pagi' : h >= 10 && h < 15 ? 'siang' : h >= 15 && h < 18 ? 'sore' : 'malam'; }
function garden(tod, o = {}) {
  const P = { pagi: ['#FBE4DA', '#F9D9E3', '#E9E2F7'], siang: ['#D6E8F8', '#E3EEF9', '#EAF4FB'], sore: ['#F6D5E2', '#E7DAF4', '#FBE1D8'], malam: ['#3B3760', '#4A4572', '#5A5384'] }[tod] || ['#D6E8F8', '#E3EEF9', '#EAF4FB'];
  const night = tod === 'malam';
  const stars = night ? [[40, 26], [92, 14], [150, 34], [210, 18], [262, 40], [330, 12], [370, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#F4F1FF"/>`).join('') : '';
  const sky = `<rect width="400" height="210" fill="${P[0]}"/><rect y="70" width="400" height="140" fill="${P[1]}"/>${stars}`;
  const orb = night ? `<circle cx="330" cy="46" r="24" fill="#F4F1FF"/><circle cx="342" cy="40" r="22" fill="${P[0]}"/>` : tod === 'sore' ? `<circle cx="326" cy="64" r="22" fill="#FBE7F0"/>` : `<circle cx="330" cy="44" r="22" fill="#FFFDF5" opacity=".9"/>`;
  const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 20 q0 -12 14 -12 q4 -10 16 -8 q8 -8 20 0 q14 -2 14 12 q10 2 8 10 h-72 q-6 0 0 -2z" fill="${night ? '#5F588C' : '#FFFFFF'}" opacity=".9"/>`;
  const hills = `<path d="M0 132 Q60 96 130 124 Q200 96 270 122 Q340 100 400 120 V210 H0Z" fill="${night ? '#5D5689' : '#DCD3F2'}"/>`;
  const wall = `<path d="M150 72 h160 v92 h-160z" fill="${night ? '#6A6396' : '#F7E6EE'}"/><path d="M144 66 h172 l-8 -10 h-156z" fill="${night ? '#7C75A8' : '#C9BDEB'}"/><circle cx="230" cy="122" r="36" fill="${P[2]}"/><circle cx="230" cy="122" r="36" fill="none" stroke="${night ? '#8E87BC' : '#D9C9EE'}" stroke-width="5"/>`;
  const bamboo = [[20, 40], [36, 56], [52, 30], [372, 44], [388, 60]].map(([x, y]) => `<path d="M${x} 210 V${y}" stroke="${night ? '#7DB39E' : '#A9DCC6'}" stroke-width="7"/><path d="M${x - 4} ${y + 30} h8M${x - 4} ${y + 70} h8M${x - 4} ${y + 110} h8" stroke="${night ? '#5E9481' : '#8CC9AE'}" stroke-width="2"/><path d="M${x} ${y + 20} q14 -6 20 4 q-12 4 -20 -4z" fill="${night ? '#7DB39E' : '#BFE6CF'}"/>`).join('');
  const plum = `<path d="M110 90 Q130 70 160 64 M128 76 Q136 60 152 52" stroke="${night ? '#8D86B6' : '#BBA9D9'}" stroke-width="4" fill="none" stroke-linecap="round"/>${[[160, 64], [152, 52], [140, 70], [130, 80], [118, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${PINK}"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}`;
  const pond = `<ellipse cx="110" cy="186" rx="96" ry="20" fill="${night ? '#6E7FB0' : '#CFE3F6'}"/><ellipse cx="80" cy="184" rx="14" ry="5" fill="${night ? '#78B39D' : '#BFE6CF'}"/><ellipse cx="140" cy="190" rx="12" ry="4.5" fill="${night ? '#78B39D' : '#BFE6CF'}"/><path d="M80 180 q-6 -8 0 -12 q6 4 0 12z M80 180 q-10 -2 -10 -8 q8 0 10 8z M80 180 q10 -2 10 -8 q-8 0 -10 8z" fill="${PINK}"/>`;
  const bridge = `<path d="M232 196 Q292 150 352 196" fill="none" stroke="${night ? '#9A93C6' : '#C9BDEB'}" stroke-width="7"/><path d="M246 182 v-10M266 168 v-10M292 162 v-10M318 168 v-10M338 182 v-10" stroke="${night ? '#9A93C6' : '#C9BDEB'}" stroke-width="3"/>`;
  const lanterns = [[170, 74], [290, 74]].map(([x, y]) => `<path d="M${x} ${y} v8" stroke="${INK}" stroke-width="1.6"/><ellipse cx="${x}" cy="${y + 18}" rx="9" ry="10" fill="${PINK}" stroke="${INK}" stroke-width="1.6"/>${night ? `<circle cx="${x}" cy="${y + 18}" r="16" fill="#FBE7F0" opacity=".25"/>` : ''}`).join('');
  return `<svg class="garden" viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky}${orb}${cloud(30, 30, 1)}${cloud(220, 20, .8)}${hills}${wall}${bamboo}${plum}${pond}${bridge}${lanterns}${o.extra || ''}</svg>`;
}

/* ---------- gambar kata (ikon datar) ---------- */
const g = (s) => `<svg class="pic" viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
const S2 = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const PICS = {
  apple: `<path d="M32 18 q-14 -8 -20 6 q-6 18 8 30 q6 4 12 0 q6 4 12 0 q14 -12 8 -30 q-6 -14 -20 -6z" fill="${PINK}" ${S2}/><path d="M32 18 q0 -8 6 -10" fill="none" ${S2}/><path d="M36 12 q8 -4 10 2 q-8 4 -10 -2z" fill="${MINT}" ${S2}/>`,
  cat: `<path d="M16 26 L18 10 L28 20Z M48 26 L46 10 L36 20Z" fill="#E6E1F3" ${S2}/><circle cx="32" cy="34" r="17" fill="#E6E1F3" ${S2}/><circle cx="26" cy="32" r="2.4" fill="${INK}"/><circle cx="38" cy="32" r="2.4" fill="${INK}"/><path d="M29 39 q3 3 6 0" fill="none" ${S2}/>`,
  dog: `<ellipse cx="16" cy="30" rx="7" ry="12" fill="${PEACH}" ${S2}/><ellipse cx="48" cy="30" rx="7" ry="12" fill="${PEACH}" ${S2}/><circle cx="32" cy="32" r="16" fill="#FFF4EC" ${S2}/><circle cx="26" cy="30" r="2.4" fill="${INK}"/><circle cx="38" cy="30" r="2.4" fill="${INK}"/><ellipse cx="32" cy="38" rx="4" ry="3" fill="${INK}"/>`,
  book: `<path d="M8 16 q12 -4 24 2 q12 -6 24 -2 v34 q-12 -4 -24 2 q-12 -6 -24 -2z" fill="${SKY}" ${S2}/><path d="M32 18 v34" ${S2}/>`,
  cup: `<path d="M16 20 h28 v18 q0 12 -14 12 q-14 0 -14 -12z" fill="${MINT}" ${S2}/><path d="M44 24 q8 0 8 7 q0 7 -8 7" fill="none" ${S2}/>`,
  tea: `<path d="M14 26 h32 v8 q0 14 -16 14 q-16 0 -16 -14z" fill="${MINT}" ${S2}/><path d="M24 20 q-3 -5 0 -9M34 20 q-3 -5 0 -9" fill="none" stroke="${LILAC2}" stroke-width="2.4"/><path d="M10 52 h40" ${S2}/>`,
  coffee: `<path d="M16 22 h28 l-3 28 h-22z" fill="${PEACH}" ${S2}/><path d="M14 22 h32" ${S2}/><path d="M24 18 q-3 -5 0 -9M34 18 q-3 -5 0 -9" fill="none" stroke="${LILAC2}" stroke-width="2.4"/>`,
  phone: `<rect x="20" y="8" width="24" height="46" rx="5" fill="${LILAC}" ${S2}/><rect x="24" y="14" width="16" height="30" rx="2" fill="#fff"/><circle cx="32" cy="49" r="2" fill="${INK}"/>`,
  laptop: `<rect x="12" y="14" width="40" height="26" rx="3" fill="${SKY}" ${S2}/><path d="M6 46 h52 l-4 6 h-44z" fill="${LILAC}" ${S2}/>`,
  tv: `<rect x="8" y="14" width="48" height="32" rx="4" fill="${LILAC}" ${S2}/><rect x="13" y="19" width="38" height="22" rx="2" fill="${SKY}"/><path d="M24 52 h16M32 46 v6" ${S2}/>`,
  car: `<path d="M8 40 v-8 l8 -12 h28 l10 12 v8z" fill="${PINK}" ${S2}/><path d="M18 22 h24 l6 8 h-36z" fill="#fff" ${S2}/><circle cx="20" cy="42" r="6" fill="${LILAC}" ${S2}/><circle cx="44" cy="42" r="6" fill="${LILAC}" ${S2}/>`,
  taxi: `<path d="M8 42 v-8 l8 -12 h28 l10 12 v8z" fill="#FFF3B8" ${S2}/><rect x="26" y="14" width="12" height="6" rx="2" fill="#fff" ${S2}/><circle cx="20" cy="44" r="6" fill="${LILAC}" ${S2}/><circle cx="44" cy="44" r="6" fill="${LILAC}" ${S2}/>`,
  bus: `<rect x="10" y="12" width="44" height="34" rx="6" fill="${MINT}" ${S2}/><rect x="14" y="18" width="36" height="12" rx="2" fill="#fff"/><circle cx="20" cy="48" r="5" fill="${LILAC}" ${S2}/><circle cx="44" cy="48" r="5" fill="${LILAC}" ${S2}/>`,
  plane: `<path d="M6 36 l52 -16 -6 10 -18 6 -8 18 -6 0 2 -14 -14 4 -4 6 -4 0 2 -10z" fill="${SKY}" ${S2}/>`,
  train: `<rect x="14" y="8" width="36" height="40" rx="8" fill="${LILAC}" ${S2}/><rect x="19" y="14" width="26" height="14" rx="2" fill="#fff"/><circle cx="24" cy="38" r="3" fill="#fff"/><circle cx="40" cy="38" r="3" fill="#fff"/><path d="M20 54 l6 -6M44 54 l-6 -6" ${S2}/>`,
  bike: `<circle cx="16" cy="40" r="10" fill="none" ${S2}/><circle cx="48" cy="40" r="10" fill="none" ${S2}/><path d="M16 40 l10 -16 h14 l8 16M26 24 l6 16 h-16M40 24 l-4 -6 h-6" fill="none" ${S2}/>`,
  rain: `<path d="M14 30 q0 -12 14 -12 q4 -8 14 -6 q12 0 12 12 q8 2 6 10 h-42 q-8 0 -4 -4z" fill="#E3EEF9" ${S2}/><path d="M20 46 l-3 7M32 46 l-3 7M44 46 l-3 7" stroke="#7FB2DE" stroke-width="3" stroke-linecap="round"/>`,
  snow: `<path d="M32 8 v48M12 20 l40 24M52 20 L12 44" stroke="#8DB8DA" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="32" r="5" fill="#fff" ${S2}/>`,
  sun: `<circle cx="32" cy="32" r="12" fill="#FFF3C4" ${S2}/><path d="M32 6 v8M32 50 v8M6 32 h8M50 32 h8M14 14 l6 6M44 44 l6 6M50 14 l-6 6M14 50 l6 -6" stroke="#E6C96A" stroke-width="3" stroke-linecap="round"/>`,
  moon: `<path d="M40 8 a24 24 0 1 0 16 34 a18 18 0 1 1 -16 -34z" fill="#F4F1FF" ${S2}/>`,
  umbrella: `<path d="M6 32 Q32 2 58 32 q-6 -4 -13 0 q-6 -4 -13 0 q-6 -4 -13 0 q-7 -4 -13 0z" fill="${SKY}" ${S2}/><path d="M32 32 v18 q0 6 -6 6" fill="none" ${S2}/>`,
  rice: `<path d="M8 30 h48 q0 22 -24 22 q-24 0 -24 -22z" fill="${PINK}" ${S2}/><path d="M12 30 q4 -14 20 -14 q16 0 20 14z" fill="#fff" ${S2}/>`,
  noodles: `<path d="M8 32 h48 q0 20 -24 20 q-24 0 -24 -20z" fill="${SKY}" ${S2}/><path d="M16 32 q2 -10 6 0 q2 -10 6 0 q2 -10 6 0 q2 -10 6 0 q2 -10 6 0" fill="none" stroke="#E6C96A" stroke-width="2.4"/><path d="M40 10 l-8 22M46 12 l-8 20" ${S2}/>`,
  dumpling: `<path d="M8 40 q2 -22 24 -22 q22 0 24 22 z" fill="#fff" ${S2}/><path d="M16 26 q4 4 6 -2 q4 4 6 -4 q4 4 6 -2 q4 4 6 0" fill="none" stroke="${LILAC2}" stroke-width="2.2"/>`,
  bread: `<path d="M12 28 q0 -14 20 -14 q20 0 20 14 q0 4 -4 6 v16 h-32 v-16 q-4 -2 -4 -6z" fill="${PEACH}" ${S2}/>`,
  egg: `<path d="M32 8 q-18 16 -18 30 q0 16 18 16 q18 0 18 -16 q0 -14 -18 -30z" fill="#FFF9EE" ${S2}/>`,
  watermelon: `<path d="M6 24 a26 26 0 0 0 52 0z" fill="${MINT}" ${S2}/><path d="M12 24 a20 20 0 0 0 40 0z" fill="${PINK}"/><circle cx="24" cy="30" r="1.8" fill="${INK}"/><circle cx="32" cy="34" r="1.8" fill="${INK}"/><circle cx="40" cy="30" r="1.8" fill="${INK}"/>`,
  banana: `<path d="M12 18 q2 30 30 32 q10 0 12 -4 q-24 -2 -32 -30z" fill="#FFF3B8" ${S2}/><path d="M12 18 l-2 -6" ${S2}/>`,
  fish: `<path d="M8 32 q16 -18 36 -6 l12 -8 -2 14 2 14 -12 -8 q-20 12 -36 -6z" fill="${SKY}" ${S2}/><circle cx="20" cy="30" r="2.4" fill="${INK}"/>`,
  bird: `<path d="M12 36 q4 -20 24 -18 q14 2 16 14 l8 2 -8 4 q-4 12 -20 12 q-16 0 -20 -14z" fill="${LILAC}" ${S2}/><circle cx="40" cy="28" r="2.2" fill="${INK}"/><path d="M22 32 q8 10 18 4" fill="none" ${S2}/>`,
  flower: `<g transform="translate(32 26)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-10" rx="7" ry="10" transform="rotate(${a})" fill="${PINK}" ${S2}/>`).join('')}<circle r="6" fill="#FFF3C4" ${S2}/></g><path d="M32 36 v22" stroke="#8CC9AE" stroke-width="3"/>`,
  tree: `<circle cx="32" cy="24" r="18" fill="${MINT}" ${S2}/><rect x="28" y="38" width="8" height="18" rx="2" fill="${PEACH}" ${S2}/>`,
  mountain: `<path d="M4 54 L24 18 L36 36 L44 26 L60 54Z" fill="${LILAC}" ${S2}/><path d="M24 18 l-6 10 h12z" fill="#fff"/>`,
  house: `<path d="M8 30 L32 10 L56 30" fill="none" ${S2}/><rect x="14" y="28" width="36" height="26" fill="${PEACH}" ${S2}/><rect x="28" y="38" width="9" height="16" fill="#fff" ${S2}/>`,
  school: `<rect x="8" y="24" width="48" height="30" fill="${SKY}" ${S2}/><path d="M4 26 L32 8 L60 26z" fill="${LILAC}" ${S2}/><rect x="28" y="38" width="8" height="16" fill="#fff" ${S2}/><path d="M32 8 v-4 h8 v4" fill="${PINK}" ${S2}/>`,
  hospital: `<rect x="10" y="14" width="44" height="40" rx="3" fill="#fff" ${S2}/><path d="M32 22 v18M23 31 h18" stroke="#E58AA6" stroke-width="5" stroke-linecap="round"/>`,
  doctor: `<circle cx="32" cy="22" r="12" fill="#FFF1EA" ${S2}/><path d="M12 56 q0 -18 20 -18 q20 0 20 18z" fill="#fff" ${S2}/><path d="M32 42 v8M28 46 h8" stroke="#E58AA6" stroke-width="3"/>`,
  teacher: `<circle cx="24" cy="22" r="10" fill="#FFF1EA" ${S2}/><path d="M8 56 q0 -18 16 -18 q16 0 16 18z" fill="${LILAC}" ${S2}/><rect x="38" y="12" width="20" height="16" rx="2" fill="${MINT}" ${S2}/>`,
  bed: `<rect x="6" y="30" width="52" height="14" rx="3" fill="${SKY}" ${S2}/><rect x="10" y="24" width="14" height="8" rx="3" fill="#fff" ${S2}/><path d="M6 22 v30M58 34 v18" ${S2}/>`,
  sleep: `<rect x="6" y="34" width="52" height="12" rx="3" fill="${SKY}" ${S2}/><circle cx="18" cy="30" r="7" fill="#FFF1EA" ${S2}/><text x="38" y="24" font-size="14" font-weight="800" fill="${LILAC2}">Zz</text>`,
  shoe: `<path d="M8 40 q0 -14 8 -18 l10 6 q8 4 18 4 q12 2 12 10 v4 h-48z" fill="${PINK}" ${S2}/>`,
  shirt: `<path d="M20 10 l-12 8 6 10 6 -4 v26 h24 v-26 l6 4 6 -10 -12 -8 q-6 6 -12 0z" fill="${SKY}" ${S2}/>`,
  chair: `<path d="M18 8 v28 h28 M18 36 v20M46 36 v20M18 26 h28" fill="none" ${S2}/><rect x="16" y="32" width="32" height="6" rx="2" fill="${PEACH}" ${S2}/>`,
  table: `<rect x="6" y="22" width="52" height="8" rx="2" fill="${PEACH}" ${S2}/><path d="M12 30 v24M52 30 v24" ${S2}/>`,
  football: `<circle cx="32" cy="32" r="22" fill="#fff" ${S2}/><path d="M32 22 l8 6 -3 10 h-10 l-3 -10z" fill="${INK}"/>`,
  basketball: `<circle cx="32" cy="32" r="22" fill="${PEACH}" ${S2}/><path d="M10 32 h44M32 10 v44M16 16 q12 16 0 32M48 16 q-12 16 0 32" fill="none" stroke="${INK}" stroke-width="2"/>`,
  swim: `<circle cx="22" cy="24" r="7" fill="#FFF1EA" ${S2}/><path d="M28 28 l16 -6" ${S2}/><path d="M4 42 q7 -6 14 0 q7 6 14 0 q7 -6 14 0 q7 6 14 0" fill="none" stroke="#7FB2DE" stroke-width="3"/>`,
  run: `<circle cx="36" cy="12" r="6" fill="#FFF1EA" ${S2}/><path d="M34 20 l-6 14 8 8 -2 12M28 34 l-10 6M32 24 l10 6 6 -4M36 42 l10 4" fill="none" ${S2}/>`,
  sing: `<circle cx="24" cy="24" r="12" fill="#FFF1EA" ${S2}/><ellipse cx="26" cy="30" rx="3" ry="4" fill="${INK}"/><path d="M44 12 v16 M44 12 l8 -2 v14" fill="none" stroke="${LILAC2}" stroke-width="3"/><circle cx="42" cy="29" r="3" fill="${LILAC2}"/>`,
  dance: `<circle cx="32" cy="12" r="6" fill="#FFF1EA" ${S2}/><path d="M32 18 v18 l-8 16M32 36 l8 16M32 24 l-14 -8M32 24 l14 6" fill="none" ${S2}/><path d="M24 36 h16 l4 10 h-24z" fill="${PINK}" ${S2}/>`,
  write: `<rect x="10" y="10" width="34" height="44" rx="3" fill="#fff" ${S2}/><path d="M16 20 h20M16 28 h20M16 36 h12" stroke="${LILAC2}" stroke-width="2.4"/><path d="M40 46 l14 -20 4 3 -14 20 -5 2z" fill="${PEACH}" ${S2}/>`,
  read: `<path d="M6 18 q13 -4 26 2 q13 -6 26 -2 v32 q-13 -4 -26 2 q-13 -6 -26 -2z" fill="#fff" ${S2}/><path d="M32 20 v32" ${S2}/><path d="M12 26 q8 -2 14 1M12 34 q8 -2 14 1M38 27 q6 -3 14 -1M38 35 q6 -3 14 -1" stroke="${LILAC2}" stroke-width="2" fill="none"/>`,
  eat: `<path d="M8 34 h40 q0 18 -20 18 q-20 0 -20 -18z" fill="${PINK}" ${S2}/><path d="M12 34 q4 -10 16 -10 q12 0 16 10z" fill="#fff" ${S2}/><path d="M50 8 l-8 26M56 10 l-8 26" ${S2}/>`,
  drink: `<path d="M20 12 h24 l-4 42 h-16z" fill="${SKY}" ${S2}/><path d="M22 26 h20" stroke="#fff" stroke-width="3"/><path d="M36 12 l6 -8" ${S2}/>`,
  call: `<path d="M18 10 l8 10 -5 6 q4 10 14 14 l6 -5 10 8 -6 8 q-30 -4 -34 -34z" fill="${MINT}" ${S2}/>`,
  money: `<rect x="6" y="18" width="52" height="28" rx="4" fill="${MINT}" ${S2}/><circle cx="32" cy="32" r="8" fill="#fff" ${S2}/><text x="32" y="36" font-size="11" text-anchor="middle" font-weight="800" fill="${INK}">¥</text>`,
  gift: `<rect x="10" y="26" width="44" height="28" rx="3" fill="${PINK}" ${S2}/><rect x="6" y="18" width="52" height="10" rx="3" fill="${LILAC}" ${S2}/><path d="M32 18 v36" stroke="#fff" stroke-width="5"/><path d="M32 18 q-12 -14 -14 -2 q4 4 14 2 q10 2 14 -2 q-2 -12 -14 2z" fill="${LILAC}" ${S2}/>`,
  cake: `<rect x="10" y="30" width="44" height="22" rx="3" fill="${PINK}" ${S2}/><path d="M10 38 q6 4 11 0 q6 4 11 0 q6 4 11 0 q6 4 11 0" fill="none" stroke="#fff" stroke-width="3"/><path d="M32 30 v-10" ${S2}/><path d="M32 20 q-3 -4 0 -8 q3 4 0 8z" fill="#FFF3C4" ${S2}/>`,
  icecream: `<path d="M22 30 l10 28 10 -28z" fill="${PEACH}" ${S2}/><circle cx="32" cy="24" r="12" fill="${MINT}" ${S2}/>`,
  panda: `<circle cx="18" cy="18" r="7" fill="${INK}"/><circle cx="46" cy="18" r="7" fill="${INK}"/><circle cx="32" cy="34" r="20" fill="#fff" ${S2}/><ellipse cx="24" cy="32" rx="5" ry="6" fill="${INK}"/><ellipse cx="40" cy="32" rx="5" ry="6" fill="${INK}"/><ellipse cx="32" cy="42" rx="3" ry="2" fill="${INK}"/>`,
  horse: `<path d="M14 54 v-20 q0 -14 14 -20 l6 -8 4 6 q12 4 12 16 q0 6 -8 6 l-6 -4 v24z" fill="#F1E6F7" ${S2}/><path d="M28 14 q-8 10 -6 24" fill="none" stroke="${LILAC2}" stroke-width="4"/><circle cx="38" cy="22" r="2" fill="${INK}"/>`,
  sheep: `<path d="M14 34 q-6 -10 4 -14 q2 -10 12 -8 q8 -6 14 2 q10 0 8 10 q8 6 0 12 q0 10 -12 8 q-8 6 -16 0 q-12 2 -10 -10z" fill="#fff" ${S2}/><ellipse cx="32" cy="34" rx="8" ry="9" fill="${PEACH}" ${S2}/><circle cx="29" cy="32" r="1.6" fill="${INK}"/><circle cx="35" cy="32" r="1.6" fill="${INK}"/>`,
  cow: `<ellipse cx="32" cy="34" rx="18" ry="18" fill="#fff" ${S2}/><ellipse cx="32" cy="44" rx="11" ry="7" fill="${PINK}" ${S2}/><path d="M16 22 l-8 -6M48 22 l8 -6" ${S2}/><circle cx="26" cy="30" r="2.2" fill="${INK}"/><circle cx="38" cy="30" r="2.2" fill="${INK}"/><ellipse cx="40" cy="22" rx="5" ry="4" fill="${INK}" opacity=".7"/>`,
  chicken: `<ellipse cx="32" cy="38" rx="18" ry="16" fill="#fff" ${S2}/><circle cx="34" cy="20" r="10" fill="#fff" ${S2}/><path d="M32 10 q2 -6 6 -2 q2 -4 4 2" fill="${PINK}" ${S2}/><path d="M44 20 l6 2 -6 2z" fill="#FFF3B8" ${S2}/><circle cx="37" cy="19" r="1.6" fill="${INK}"/>`,
  water: `<path d="M32 8 q-18 22 -18 32 a18 18 0 0 0 36 0 q0 -10 -18 -32z" fill="${SKY}" ${S2}/>`,
  bun: `<path d="M8 42 q0 -26 24 -26 q24 0 24 26z" fill="#fff" ${S2}/><path d="M24 22 q8 -6 16 0M28 18 q4 -4 8 0" fill="none" stroke="${LILAC2}" stroke-width="2.2"/>`,
  milk: `<path d="M22 18 l4 -8 h12 l4 8 v36 h-20z" fill="#fff" ${S2}/><rect x="22" y="28" width="20" height="12" fill="${SKY}"/>`,
  pill: `<rect x="12" y="24" width="40" height="16" rx="8" fill="#fff" ${S2}/><path d="M32 24 v16" ${S2}/><path d="M12 32 a8 8 0 0 1 8 -8 h12 v16 h-12 a8 8 0 0 1 -8 -8z" fill="${PINK}" ${S2}/>`,
  fridge: `<rect x="16" y="6" width="32" height="52" rx="4" fill="${SKY}" ${S2}/><path d="M16 24 h32M22 12 v6M22 30 v10" ${S2}/>`,
  eye: `<path d="M6 32 q26 -26 52 0 q-26 26 -52 0z" fill="#fff" ${S2}/><circle cx="32" cy="32" r="9" fill="${LILAC2}" ${S2}/><circle cx="32" cy="32" r="3.5" fill="${INK}"/>`,
  headphones: `<path d="M12 38 v-6 a20 20 0 0 1 40 0 v6" fill="none" ${S2}/><rect x="8" y="34" width="10" height="18" rx="4" fill="${LILAC}" ${S2}/><rect x="46" y="34" width="10" height="18" rx="4" fill="${LILAC}" ${S2}/>`,
  camera: `<rect x="8" y="18" width="48" height="32" rx="5" fill="${LILAC}" ${S2}/><circle cx="32" cy="34" r="10" fill="#fff" ${S2}/><rect x="22" y="12" width="14" height="8" rx="2" fill="${LILAC}" ${S2}/>`,
  boat: `<path d="M8 40 h48 l-8 12 h-32z" fill="${PEACH}" ${S2}/><path d="M32 40 v-30 l16 24 h-16" fill="#fff" ${S2}/><path d="M4 56 q7 -4 14 0 q7 4 14 0 q7 -4 14 0 q7 4 14 0" fill="none" stroke="#7FB2DE" stroke-width="2.6"/>`,
  pen: `<path d="M14 50 l30 -30 6 6 -30 30 -9 3z" fill="${LILAC}" ${S2}/><path d="M40 24 l6 6" ${S2}/>`,
  lamp: `<path d="M20 30 l6 -18 h12 l6 18z" fill="#FFF3C4" ${S2}/><path d="M32 30 v18M22 54 h20" ${S2}/>`
};
const pic = k => g(PICS[k] || PICS.book);

/* ---------- taman bulan hidup untuk Beranda: berlapis, bergerak, bisa disentuh ---------- */
function gardenLive(tod, frac) {
  const night = tod === 'malam';
  const C = {
    pagi: { s1: '#FDE3EC', s2: '#FBD0DF', far: '#E2D5FA', hill: '#CDBDF3', wall: '#FFF3F7', roof: '#C9B8F2', ground: '#BDE8D2', pond: '#AFD3F7', pond2: '#C9E3FA', bam: '#86D2B0', bam2: '#5FB892', cloud: '#FFFFFF' },
    siang: { s1: '#C6E2FB', s2: '#E1EFFD', far: '#D7CCF6', hill: '#BFAEEE', wall: '#FDF3FF', roof: '#B7A3EC', ground: '#B3E6CC', pond: '#9CC9F4', pond2: '#BBDBF8', bam: '#7FCDA9', bam2: '#58B48C', cloud: '#FFFFFF' },
    sore: { s1: '#F8C2D6', s2: '#F9D6CB', far: '#DCC3F0', hill: '#C6A9E8', wall: '#FFF0F3', roof: '#C29FE6', ground: '#B6E2CB', pond: '#B4C8F3', pond2: '#CBD8F7', bam: '#83CCA9', bam2: '#5BAE89', cloud: '#FFF6F9' },
    malam: { s1: '#2A2657', s2: '#3A3474', far: '#4A4392', hill: '#5A51A6', wall: '#6E66B0', roof: '#8C80CF', ground: '#3F6E79', pond: '#5A6FB5', pond2: '#7487C8', bam: '#5FA790', bam2: '#468C77', cloud: '#5B5596' }
  }[tod] || {};
  const out = [];
  out.push(`<rect width="400" height="300" fill="${C.s1}"/><rect y="110" width="400" height="190" fill="${C.s2}"/>`);
  if (night) out.push([[30, 30], [70, 70], [120, 22], [170, 54], [236, 20], [262, 66], [300, 110], [380, 30], [360, 96], [16, 110]].map(([x, y], i) => `<path class="twinkle" style="animation-delay:${-i * .4}s" d="M${x} ${y - 4} l1.2 2.8 2.8 1.2 -2.8 1.2 -1.2 2.8 -1.2 -2.8 -2.8 -1.2 2.8 -1.2z" fill="#F4F1FF"/>`).join(''));
  /* bulan sesuai progres */
  const f = Math.max(.06, Math.min(1, frac || 0)), r = 26, cx = 280, cy = 96, x = r * (1 - 2 * f);
  const lit = f >= .999 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#F7F4FF"/>` : `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${Math.abs(x)} ${r} 0 0 ${x > 0 ? 1 : 0} ${cx} ${cy - r}Z" fill="#F7F4FF"/>`;
  out.push(`<g data-moon="1" style="cursor:pointer"><circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="#FFFFFF" opacity="${night ? .12 : .3}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${night ? '#4D468E' : '#D9D0F5'}"/>${lit}<circle cx="${cx - 8}" cy="${cy + 6}" r="4" fill="#E4DCFA" opacity=".8"/><circle cx="${cx + 8}" cy="${cy - 10}" r="2.6" fill="#E4DCFA" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#9F89E0" stroke-width="2"/></g>`);
  const cloud = (cx2, cy2, s, cls) => `<g class="${cls}"><path transform="translate(${cx2} ${cy2}) scale(${s})" d="M0 22 q0 -13 15 -13 q4 -11 18 -9 q9 -9 22 0 q15 -2 15 13 q11 2 9 11 h-74 q-8 0 -5 -2z" fill="${C.cloud}" opacity="${night ? .75 : .95}"/></g>`;
  out.push(cloud(20, 40, 1.1, 'drift1') + cloud(180, 18, .8, 'drift2') + cloud(250, 92, .7, 'drift3'));
  out.push(`<path d="M0 150 Q50 112 110 140 Q170 104 236 136 Q300 108 400 132 V300 H0Z" fill="${C.far}"/>`);
  out.push(`<path d="M0 178 Q70 150 140 172 Q210 146 280 170 Q340 152 400 166 V300 H0Z" fill="${C.hill}"/>`);
  /* dinding & gerbang bulat */
  out.push(`<rect x="96" y="128" width="208" height="104" fill="${C.wall}" stroke="#3F3866" stroke-width="2.5"/><path d="M86 130 h228 l-14 -16 h-200z" fill="${C.roof}" stroke="#3F3866" stroke-width="2.5" stroke-linejoin="round"/>${[110, 140, 170, 230, 260, 290].map(x2 => `<path d="M${x2} 118 v10" stroke="#3F3866" stroke-width="1.6" opacity=".4"/>`).join('')}<circle cx="200" cy="186" r="42" fill="${C.s2}" stroke="#3F3866" stroke-width="2.5"/><circle cx="200" cy="186" r="42" fill="none" stroke="${C.roof}" stroke-width="7" opacity=".7"/><path d="M168 214 Q186 186 200 200 Q214 180 232 214Z" fill="${C.bam}" opacity=".85"/><circle cx="214" cy="168" r="9" fill="${night ? '#F7F4FF' : '#FFFFFF'}" opacity=".8"/>`);
  /* lentera yang bisa dinyalakan */
  [[128, 130, ''], [272, 130, 'b']].forEach(([lx, ly, b], i) => out.push(`<g class="swing ${b}" data-lan="${i}" style="transform-origin:${lx}px ${ly}px"><path d="M${lx} ${ly} v12" stroke="#3F3866" stroke-width="2"/><circle class="glow" cx="${lx}" cy="${ly + 30}" r="26" fill="#FFD9E8" opacity=".6"/><rect x="${lx - 5}" y="${ly + 11}" width="10" height="4" rx="2" fill="#9F89E0"/><ellipse class="lbody" cx="${lx}" cy="${ly + 29}" rx="14" ry="15" fill="#F5B5CB" stroke="#3F3866" stroke-width="2.2"/><path d="M${lx - 7} ${ly + 16} Q${lx - 12} ${ly + 29} ${lx - 7} ${ly + 43}M${lx + 7} ${ly + 16} Q${lx + 12} ${ly + 29} ${lx + 7} ${ly + 43}" stroke="#D88AA8" stroke-width="1.8" fill="none"/><rect x="${lx - 5}" y="${ly + 42}" width="10" height="4" rx="2" fill="#9F89E0"/><path d="M${lx} ${ly + 46} v8" stroke="#9F89E0" stroke-width="2.4"/><rect x="${lx - 12}" y="${ly}" width="24" height="60" fill="transparent"/></g>`));
  /* tanah */
  out.push(`<path d="M0 226 Q100 214 200 224 Q300 214 400 222 V300 H0Z" fill="${C.ground}"/>`);
  /* bambu bergoyang */
  const bam = (bx, h, cls) => `<g class="sway ${cls}"><path d="M${bx} 262 V${262 - h}" stroke="${C.bam}" stroke-width="8" stroke-linecap="round"/>${[.25, .5, .75].map(q => `<path d="M${bx - 5} ${262 - h * q} h10" stroke="${C.bam2}" stroke-width="2.4"/>`).join('')}<path d="M${bx} ${262 - h * .6} q16 -8 24 4 q-14 5 -24 -4z" fill="${C.bam}"/><path d="M${bx} ${262 - h * .85} q-16 -8 -24 4 q14 5 24 -4z" fill="${C.bam}"/><path d="M${bx} ${262 - h} q10 -10 20 -4 q-10 8 -20 4z" fill="${C.bam}"/></g>`;
  out.push(bam(18, 170, '') + bam(40, 140, 'b') + bam(62, 112, '') + bam(352, 150, 'b') + bam(378, 186, '') + bam(396, 126, 'b'));
  /* dahan plum & kelopak jatuh */
  out.push(`<path d="M400 14 Q352 28 324 18 M368 22 Q358 40 340 46" stroke="${night ? '#9A8FD6' : '#A98ED6'}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"/>`);
  out.push(`<path d="M0 64 Q40 70 70 92 Q90 104 106 100 M40 72 Q46 54 64 46" stroke="${night ? '#9A8FD6' : '#A98ED6'}" stroke-width="4.5" fill="none" stroke-linecap="round"/>${[[70, 92], [106, 100], [64, 46], [48, 70], [88, 102], [22, 66]].map(([px, py]) => `<g transform="translate(${px} ${py})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-4.6" rx="3.6" ry="4.6" transform="rotate(${a})" fill="#F5B5CB"/>`).join('')}<circle r="2" fill="#fff"/></g>`).join('')}`);
  [[60, 90, 0], [96, 100, -3], [40, 70, -6], [80, 96, -1.5], [110, 104, -4.5]].forEach(([px, py, d]) => out.push(`<path class="petal" style="animation-delay:${d}s" d="M${px} ${py} q4 -6 8 0 q-4 6 -8 0z" fill="#F5B5CB"/>`));
  /* kolam teratai: ketuk untuk beriak */
  out.push(`<g data-pond="1" style="cursor:pointer"><ellipse cx="150" cy="272" rx="170" ry="30" fill="${C.pond}"/><ellipse cx="150" cy="270" rx="150" ry="22" fill="${C.pond2}" opacity=".6"/><g class="ripples"></g>
   <g class="koi"><path d="M60 274 q12 -9 26 0 q-12 9 -26 0z" fill="#FFFFFF" stroke="#3F3866" stroke-width="1.6"/><path d="M86 274 l8 -6 v12z" fill="#F9C3AE" stroke="#3F3866" stroke-width="1.4"/><ellipse cx="72" cy="272" rx="5" ry="3" fill="#F9C3AE"/></g>
   <g class="koi b"><path d="M120 286 q10 -7 22 0 q-10 7 -22 0z" fill="#F5B5CB" stroke="#3F3866" stroke-width="1.5"/><path d="M142 286 l7 -5 v10z" fill="#FFFFFF" stroke="#3F3866" stroke-width="1.3"/></g>
   ${[[44, 262], [212, 280], [250, 264]].map(([px, py]) => `<ellipse cx="${px}" cy="${py}" rx="17" ry="6" fill="${C.bam}"/><path d="M${px} ${py - 1} q-7 -10 0 -15 q7 5 0 15z M${px} ${py - 1} q-12 -2 -12 -10 q10 0 12 10z M${px} ${py - 1} q12 -2 12 -10 q-10 0 -12 10z" fill="#F5B5CB" stroke="#3F3866" stroke-width="1.2"/>`).join('')}</g>`);
  /* jembatan */
  out.push(`<path d="M262 266 Q318 214 374 266" fill="none" stroke="#3F3866" stroke-width="10" stroke-linecap="round"/><path d="M262 266 Q318 214 374 266" fill="none" stroke="${C.roof}" stroke-width="6" stroke-linecap="round"/><path d="M276 250 v-12M296 236 v-12M318 232 v-12M340 236 v-12M360 250 v-12" stroke="#3F3866" stroke-width="2.4"/><path d="M272 240 Q318 196 364 240" fill="none" stroke="${C.roof}" stroke-width="3.4"/>`);
  return `<svg class="garden" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${out.join('')}</svg>`;
}
