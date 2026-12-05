'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let LANG = 'zh';
const L = (zh, en) => (LANG === 'zh' ? zh : en);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- glyphs ---------- */
const FRET = [0, 2, 3, 4, 5];
const ROMAN = ['', 'I', 'II', 'III', 'IV'];
const ORDER = [0, 1, 2, 3, 4].flatMap(f => [1, 2, 3, 4].map(s => '' + s + f));
$('#defs').innerHTML = Object.entries(DATA.glyphs).map(([k, ps]) =>
  `<symbol id="g${k}" viewBox="0 0 100 100">${ps.map(d => `<path d="${d}"/>`).join('')}</symbol>`).join('');
const gl = (code, cls = '') => `<svg class="gl ${cls}" viewBox="0 0 100 100" aria-label="${ROMAN[+code[0]]}-${code[1]}"><use href="#g${code}"/></svg>`;
const posLabel = code => `${ROMAN[+code[0]]}-${code[1]}`;
const FING = { zh: ['散打', '次指', '中指', '名指', '小指'], en: ['open', 'index', 'middle', 'ring', 'little'] };

/* ---------- pitch names ---------- */
const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const LET = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function parseNote(str) {
  const s = str.trim().replace('♯', '#').replace('♭', 'b');
  let m = s.match(/^([A-Ga-g])([#b]?)(-?\d)$/);
  if (m) return LET[m[1].toUpperCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1);
  m = s.match(/^([A-Ga-g])([#b]?)('*|,*)$/);
  if (!m) return null;
  const up = m[1] === m[1].toUpperCase();
  let oct = up ? 2 : 3;
  if (m[3]) oct += (m[3][0] === "'" ? 1 : -1) * m[3].length * (up && m[3][0] === "'" ? 0 : 1);
  return LET[m[1].toUpperCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (oct + 1);
}
const sci = (m, flat) => (flat ? FLAT : SHARP)[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
function helm(m, flat) {
  const n = (flat ? FLAT : SHARP)[((m % 12) + 12) % 12], o = Math.floor(m / 12) - 1;
  const body = n[0], acc = n.slice(1).replace('#', '♯').replace('b', '♭');
  if (o <= 2) return body + acc + ','.repeat(2 - o);
  return body.toLowerCase() + acc + "'".repeat(o - 3);
}
const pname = (m, flat) => `${helm(m, flat)}`;

/* ---------- presets ---------- */
const H55 = [['B2', 'D3', 'G3', 'A3'], ['A2', 'C3', 'E3', 'A3'], ['A2', 'C#3', 'E3', 'A3']];
const PRESETS = [
  { id: 'chen', zh: '陳應時 1988／2005　掣拍說', en: 'Chen Yingshi 1988/2005 — chè and pāi', t: H55, map: 'std', rh: 'chen',
    nzh: '定弦與音位從林謙三 1955；單字一拍，帶「、」者與前一字合為一拍，「丁」延長一拍，「口」為大拍（小節線在該字之前）。', nen: 'Tunings and positions as Hayashi 1955. One sign = one beat; a dotted sign shares a beat with the sign before it; 丁 adds a beat; 口 opens a bar.' },
  { id: 'h55', zh: '林謙三 1955／1957　等時值', en: 'Hayashi Kenzō 1955/1957 — equal values', t: H55, map: 'std', rh: 'hayashi',
    nzh: '每字等長；「口」譯作小節線（在該字之後）；「、」「丁」不譯；小號字用黑符頭。', nen: 'Every sign the same length; 口 becomes a barline after the note; 、 and 丁 are left untranslated; small signs get black noteheads.' },
  { id: 'h69', zh: '林謙三 1969　第一組改 E A d a', en: 'Hayashi 1969 — group 1 retuned E A d a', t: [['E2', 'A2', 'D3', 'A3'], H55[1], H55[2]], map: 'std', rh: 'hayashi',
    nzh: '第一組定弦改作 E A d a；「、」改釋為返撥，仍與時值無關。陳應時 2005（4·5）不取此定弦。', nen: 'Group 1 retuned to E A d a; the dot reinterpreted as a back-stroke, still without rhythmic value. Chen 2005 (§4.5) argues against this tuning.' },
  { id: 'ye82', zh: '葉棟 1982　板眼說（初稿定弦）', en: 'Ye Dong 1982 — bǎn and yǎn (first tuning)', t: [['D3', 'F3', 'G3', 'C4'], H55[1], H55[2]], map: 'std', rh: 'banyan',
    nzh: '從任二北「口為拍、、為眼」；第一組定弦 d f g c¹（相當於把林說第三弦降小三度）。第二、三組此處沿用林說，葉氏原譯音高位置待核。', nen: 'Follows Ren Erbei: 口 is the bǎn, the dot the yǎn. Group 1 tuned d f g c′. Groups 2 and 3 here simply reuse Hayashi; Ye\'s own pitch level for them is not verified.', flag: true },
  { id: 'ye82b', zh: '葉棟 修訂定弦 d f ♭b c¹', en: 'Ye Dong, revised tuning d f b♭ c′', t: [['D3', 'F3', 'Bb3', 'C4'], H55[1], H55[2]], map: 'std', rh: 'banyan',
    nzh: '受批評後改用的第一組定弦，音程結構同林謙三 1955，整體高小三度。', nen: 'The group 1 tuning Ye adopted after criticism: Hayashi 1955 in structure, a minor third higher.', flag: true },
  { id: 'he83', zh: '何昌林 1983　B d g d¹', en: 'He Changlin 1983 — B d g d′', t: [['B2', 'D3', 'G3', 'D4'], H55[1], H55[2]], map: 'std', rh: 'banyan',
    nzh: '第一組第四弦提高純四度（關也維 1989 從之）。何氏節拍取板眼而「口」占兩小拍，此處仍用通用板眼模型。', nen: 'String IV of group 1 raised a fourth (followed by Guan Yewei 1989). He gives 口 two beats; the generic bǎn–yǎn model is used here.', flag: true },
  { id: 'zhao87', zh: '趙曉生 1987　長頓、短頓', en: 'Zhao Xiaosheng 1987 — long and short pauses', t: H55, map: 'std', rh: 'zhao',
    nzh: '「口」為長頓、「、」為短頓，帶號之字都延長，長短有別。', nen: '口 is a long pause and the dot a short one: marked signs are lengthened, by different amounts.', flag: true },
  { id: 'xi92', zh: '席臻貫 1992　第二組 G c e a、几ㄐ互換', en: 'Xi Zhenguan 1992 — group 2 G c e a, I-2 and I-4 swapped', t: [H55[0], ['G2', 'C3', 'E3', 'A3'], H55[2]], map: 'swap', rh: 'xi',
    nzh: '採莊永平說，把一弦第二相與第四相兩字互換，第二組定弦因此改 G c e a；「、」為掣，「口」為句號，延長補足一小節。', nen: 'Adopts Zhuang Yongping\'s swap of the signs for I-2 and I-4, which forces group 2 to G c e a; the dot is chè, 口 closes a phrase and is lengthened to fill the bar.', flag: true },
  { id: 'zh94', zh: '莊永平 1994　A d e a／A B d a', en: 'Zhuang Yongping 1994 — A d e a / A B d a', t: [H55[0], ['A2', 'D3', 'E3', 'A3'], ['A2', 'B2', 'D3', 'A3']], map: 'swap', rh: 'chen',
    nzh: '堅持几、ㄐ互換；第二組 A d e a，第三組 A B d a。莊氏「遲疊」節拍說未建模，此處暫以掣拍模型顯示。', nen: 'Keeps the I-2/I-4 swap; group 2 A d e a, group 3 A B d a. Zhuang\'s own rhythm theory is not modelled; the chè–pāi model stands in.', flag: true }
];
const MAPS = { std: ['林謙三訂定（通行）', 'Hayashi (standard)'], p3539: ['P.3539 原卷次序（丨、ヒ 對調）', 'P.3539 as written (丨 and ヒ exchanged)'], swap: ['莊永平 1990（几、ㄐ 對調）', 'Zhuang 1990 (几 and ㄐ exchanged)'] };
const RHY = { chen: ['掣拍（陳應時）', 'chè–pāi (Chen)'], hayashi: ['等時值（林謙三）', 'equal values (Hayashi)'], banyan: ['板眼（任二北、葉棟）示意', 'bǎn–yǎn (Ren, Ye), schematic'], zhao: ['長頓短頓（趙曉生）示意', 'long/short pause (Zhao), schematic'], xi: ['句號補足（席臻貫）示意', 'phrase-end filling (Xi), schematic'] };
const state = { preset: 'chen', tun: H55.map(g => g.slice()), map: 'std', rh: 'chen', ed: true, group: 1, tune: 3, dir: 'v', sel: null };
const tunMidi = g => state.tun[g - 1].map(parseNote);
const flatMode = g => state.tun[g - 1].some(n => /[A-G]b/.test(n));
function posOf(code) {
  let s = +code[0], f = +code[1];
  if (state.map === 'swap' && s === 1 && (f === 2 || f === 4)) f = 6 - f;
  if (state.map === 'p3539' && f === 2 && (s === 3 || s === 4)) s = 7 - s;
  return { s, f };
}
const pitchOf = (code, g) => { const { s, f } = posOf(code); return tunMidi(g)[s - 1] + FRET[f]; };

/* ---------- token parser ---------- */
function tokenize(s) { return s.match(/\{[^}]*\}|\[[^\]]*\][.oT?]*|\(|\)|[^\s]+/g) || []; }
function parse(str) {
  const ev = []; let ed = false;
  for (const tk of tokenize(str)) {
    if (tk === '(') { ed = true; continue; }
    if (tk === ')') { ed = false; continue; }
    if (tk[0] === '{') { ev.push({ kind: 'ann', text: tk.slice(1, -1) }); continue; }
    if (/^[.oT]+$/.test(tk)) { for (const c of tk) ev.push({ kind: 'mark', mark: c, ed }); continue; }
    if (tk === 'R' || tk === 'Z') { ev.push({ kind: tk, ed }); continue; }
    const m = tk.match(/^(\[[^\]]*\]|s?[1-4][0-4])([.oT?]*)$/);
    if (!m) throw new Error(tk);
    const body = m[1], mk = m[2];
    let signs, kind;
    if (body[0] === '[') {
      signs = body.slice(1, -1).trim().split(/\s+/).filter(Boolean); kind = 'chord';
      if (!signs.length || signs.some(c => !/^[1-4][0-4]$/.test(c))) throw new Error(tk);
    } else { signs = [body.replace('s', '')]; kind = body[0] === 's' ? 'small' : 'sign'; }
    ev.push({ kind, signs, dot: mk.includes('.'), sq: mk.includes('o'), T: (mk.match(/T/g) || []).length, ed, unc: mk.includes('?') });
  }
  return ev;
}
/* fold free-standing marks into notes; returns notes + annotations in order */
function fold(ev, withEd) {
  const out = []; let last = null;
  for (const e of ev) {
    if (e.kind === 'ann') { out.push({ ann: e.text }); continue; }
    if (e.ed && !withEd) continue;
    if (e.kind === 'mark') {
      if (!last) continue;
      if (e.mark === 'T') { last.T++; if (e.ed) last.edT = true; }
      if (e.mark === 'o') { last.sq = true; if (e.ed) last.edSq = true; }
      if (e.mark === '.') { last.dot = true; if (e.ed) last.edDot = true; }
      continue;
    }
    if (e.kind === 'Z') { if (last) { last.sq = true; last.T += 2; last.z = true; } continue; }
    if (e.kind === 'R') { if (last) { last = { ...last, signs: last.signs.slice(), dot: false, sq: false, T: 0, rep: true, ed: e.ed, edT: false, edSq: false, edDot: false, z: false }; out.push(last); } continue; }
    last = { kind: e.kind, signs: e.signs.slice(), dot: e.dot, sq: e.sq, T: e.T, ed: e.ed, unc: e.unc };
    out.push(last);
  }
  return out;
}
/* ---------- rhythm models ---------- */
function realize(items, model) {
  const notes = items.filter(x => !x.ann);
  notes.forEach(n => { n.dur = 1; n.beam = null; n.barBefore = false; n.barAfter = false; n.grace = false; n.fermata = false; n.tup = 0; });
  if (model === 'hayashi') {
    notes.forEach(n => { n.barAfter = n.sq; });
  } else if (model === 'chen' || model === 'xi') {
    // time slots: each note, then one slot per 丁; a dotted note joins the chain of the slot before it
    const slots = []; let chain = 0;
    notes.forEach((n, i) => {
      if (!(n.dot && slots.length)) chain++;
      slots.push({ n, chain, own: true });
      for (let k = 0; k < n.T; k++) { chain++; slots.push({ n, chain, own: false }); }
    });
    const size = {}; slots.forEach(s => size[s.chain] = (size[s.chain] || 0) + 1);
    notes.forEach(n => n.dur = 0);
    slots.forEach(s => { s.n.dur += 1 / size[s.chain]; if (s.own && size[s.chain] > 1) { s.n.beam = s.chain; s.n.tup = size[s.chain]; } });
    if (model === 'chen') notes.forEach((n, i) => { if (n.sq && i > 0) n.barBefore = true; });
    else {
      // Xi: the 口 note closes the bar and is stretched so that all bars are equally long
      let acc = 0; const bars = [];
      notes.forEach(n => { acc += n.dur; if (n.sq) { bars.push(acc); acc = 0; } });
      const Lb = Math.max(2, ...bars.map(b => Math.ceil(b / 2) * 2));
      acc = 0;
      notes.forEach(n => { acc += n.dur; if (n.sq) { n.dur += Lb - acc; n.beam = null; n.barAfter = true; acc = 0; } });
    }
  } else if (model === 'banyan') {
    let grp = [], id = 0; const groups = [];
    notes.forEach((n, i) => {
      const nx = notes[i + 1];
      if (nx && nx.kind === 'small' && n.kind !== 'small') { n.grace = true; }
      if ((n.sq || n.dot) && grp.length) { groups.push(grp); grp = []; }
      grp.push(n);
      if (n.sq && i > 0) n.barBefore = true;
    });
    if (grp.length) groups.push(grp);
    groups.forEach(g => {
      const real = g.filter(n => !n.grace); id++;
      real.forEach(n => { n.dur = 1 / real.length; if (real.length > 1) { n.beam = 'b' + id; n.tup = real.length; } if (n.T) { n.fermata = true; n.dur += n.T; n.beam = null; } });
      g.filter(n => n.grace).forEach(n => { n.dur = 0; });
    });
  } else if (model === 'zhao') {
    notes.forEach(n => { n.dur = n.sq ? 2 : n.dot ? 1 : 0.5; n.dur += 0.5 * n.T; n.barAfter = n.sq; });
    let id = 0, prev = null;
    notes.forEach(n => { if (n.dur === 0.5) { if (prev && prev.beam && prev.cnt < 2) { n.beam = prev.beam; prev.cnt++; n.cnt = 9; } else { n.beam = 'z' + (++id); n.cnt = 1; } prev = n; } else prev = null; });
  }
  return items;
}

/* ---------- staff drawing ---------- */
const M = DATA.music, SP = 8, K = SP / 250;
const mg = (name, x, y, cls = 'fi', k = K) => `<path class="${cls}" d="${M[name].d}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${k},${-k})"/>`;
function spell(m, flat) {
  const pc = ((m % 12) + 12) % 12, oct = Math.floor(m / 12) - 1;
  const li = flat ? [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6][pc] : [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][pc];
  const acc = flat ? [0, -1, 0, -1, 0, 0, -1, 0, -1, 0, -1, 0][pc] : [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0][pc];
  return { step: li + 7 * oct - 30, acc }; // step 0 = E4, the bottom line
}
function headFor(d, style, small) {
  if (style === 'hayashi') return { h: small ? 'black' : 'whole', stem: false, dots: 0, flags: 0 };
  if (d >= 3.9) return { h: 'whole', stem: false, dots: 0, flags: 0 };
  if (d >= 2.9) return { h: 'half', stem: true, dots: 1, flags: 0 };
  if (d >= 1.9) return { h: 'half', stem: true, dots: 0, flags: 0 };
  if (d >= 1.45) return { h: 'black', stem: true, dots: 1, flags: 0 };
  if (d >= 0.95) return { h: 'black', stem: true, dots: 0, flags: 0 };
  if (d >= 0.7) return { h: 'black', stem: true, dots: 1, flags: 1 };
  if (d >= 0.3) return { h: 'black', stem: true, dots: 0, flags: 1 };
  return { h: 'black', stem: true, dots: 0, flags: 2 };
}
function staffSVG(items, g, opts = {}) {
  const style = state.rh, flat = flatMode(g), W = Math.max(560, opts.width || 960), pre = opts.prefix || 'n';
  const SYS = 176, X0 = 52, TOPPAD = 58;
  let x = X0, sys = 0, parts = [], accMem = {}, ni = 0;
  const sysParts = () => {
    const y0 = sys * SYS, yb = y0 + TOPPAD + 4 * SP;
    let s = '';
    for (let i = 0; i < 5; i++) s += `<line class="st" x1="8" x2="${W - 8}" y1="${yb - i * SP}" y2="${yb - i * SP}" stroke-width="1"/>`;
    s += mg('gClef8vb', 14, yb - SP);
    return s;
  };
  parts.push(sysParts());
  const newSys = () => { sys++; x = X0; accMem = {}; parts.push(sysParts()); };
  const yOf = step => sys * SYS + TOPPAD + 4 * SP - step * SP / 2;
  const bar = (xx) => { const yb = yOf(0); parts.push(`<line class="st" x1="${xx}" x2="${xx}" y1="${yb}" y2="${yb - 4 * SP}" stroke-width="1.2"/>`); accMem = {}; };
  // beams are drawn when a group closes
  let open = null;
  const closeBeam = () => {
    if (!open) return; const grp = open; open = null;
    if (grp.length < 2) { const n = grp[0]; if (n) drawFlag(n); return; }
    const up = grp.reduce((a, n) => a + n.stepAvg, 0) / grp.length < 4;
    const tip = up ? Math.min(...grp.map(n => n.yTop)) - 26 : Math.max(...grp.map(n => n.yBot)) + 26;
    let s = '';
    grp.forEach(n => { const sx = up ? n.x + 9.2 : n.x + 0.6; n.sx = sx; s += `<line class="st" x1="${sx}" x2="${sx}" y1="${up ? n.yBot : n.yTop}" y2="${tip}" stroke-width="1.1"/>`; });
    const th = up ? 4 : -4;
    s += `<path class="fi" d="M${grp[0].sx - 0.5},${tip} L${grp[grp.length - 1].sx + 0.5},${tip} l0,${th} L${grp[0].sx - 0.5},${tip + th}Z"/>`;
    grp.forEach((n, i) => { if (n.flags > 1) { const nx = grp[i + 1], a = n.sx, b = nx && nx.flags > 1 ? nx.sx : (i > 0 && grp[i - 1].flags > 1 ? n.sx : n.sx + (i === grp.length - 1 ? -7 : 7)); const yy = tip + (up ? 6 : -6); s += `<path class="fi" d="M${Math.min(a, b)},${yy} L${Math.max(a, b)},${yy} l0,${th} L${Math.min(a, b)},${yy + th}Z"/>`; } });
    if (grp[0].tup === 3 || grp[0].tup > 4) s += `<text x="${(grp[0].sx + grp[grp.length - 1].sx) / 2}" y="${tip + (up ? -4 : 12)}" text-anchor="middle">${grp[0].tup}</text>`;
    parts.push(`<g class="${grp[0].cls}">${s}</g>`);
  };
  const drawFlag = n => {
    const up = n.stepAvg < 4, sx = up ? n.x + 9.2 : n.x + 0.6, tip = up ? n.yTop - 26 : n.yBot + 26;
    let s = `<line class="st" x1="${sx}" x2="${sx}" y1="${up ? n.yBot : n.yTop}" y2="${tip}" stroke-width="1.1"/>`;
    if (n.flags) s += mg(n.flags > 1 ? (up ? 'flag16u' : 'flag16d') : (up ? 'flag8u' : 'flag8d'), sx - 0.5, tip);
    parts.push(`<g class="${n.cls}" data-i="${n.idx}">${s}</g>`);
  };
  for (const it of items) {
    if (it.ann !== undefined) {
      const w = 10 + it.ann.length * 11;
      if (x + w > W - 12) { closeBeam(); newSys(); }
      parts.push(`<text x="${x}" y="${sys * SYS + 14}" style="fill:var(${EDANN.has(it.ann) ? '--ed' : '--accent'});font-size:11px;font-family:var(--display)"><title>${esc(gloss(it.ann))}</title>${esc(it.ann)}</text>`);
      continue;
    }
    const n = it;
    const ps = n.signs.map(c => pitchOf(c, g)).map(m => ({ m, ...spell(m + 12, flat) }));
    const hd = headFor(n.dur, style, n.kind === 'small');
    const needAcc = ps.some(p => (accMem[p.step] || 0) !== p.acc);
    const w = (n.grace ? 18 : n.dur >= 2 ? 40 : n.dur >= 1 ? 32 : n.dur >= 0.5 ? 26 : 22) + (needAcc ? 9 : 0) + (n.kind === 'chord' ? 8 : 0) + (n.T && style === 'hayashi' ? 6 : 0);
    if (n.barBefore) { closeBeam(); if (x + w > W - 14) newSys(); else if (x > X0) { bar(x - 4); x += 6; } }
    if (x + w > W - 12) { closeBeam(); newSys(); }
    const cls = (n.ed ? 'edc ' : '') + 'nt';
    let s = '';
    const nx = x + (needAcc ? 9 : 0) + (n.kind === 'chord' ? 8 : 0);
    const kk = n.grace ? K * 0.66 : K;
    ps.forEach(p => {
      const y = yOf(p.step);
      for (let st = -2; st >= p.step; st -= 2) s += `<line class="st" x1="${nx - 3}" x2="${nx + 13}" y1="${yOf(st)}" y2="${yOf(st)}" stroke-width="1"/>`;
      for (let st = 10; st <= p.step; st += 2) s += `<line class="st" x1="${nx - 3}" x2="${nx + 13}" y1="${yOf(st)}" y2="${yOf(st)}" stroke-width="1"/>`;
      if ((accMem[p.step] || 0) !== p.acc) { s += mg(p.acc === 1 ? 'sharp' : p.acc === -1 ? 'flat' : 'natural', nx - 10, y); accMem[p.step] = p.acc; }
      s += mg(hd.h, nx, y, 'fi', kk);
      for (let d = 0; d < hd.dots; d++) s += mg('dot', nx + 13 + d * 5, y - (p.step % 2 === 0 ? SP / 2 : 0));
    });
    if (n.kind === 'chord' && ps.length > 1) {
      const ya = yOf(Math.max(...ps.map(p => p.step))) - 4, yz = yOf(Math.min(...ps.map(p => p.step))) + 4;
      let d = `M${nx - 6},${ya}`; for (let yy = ya, k = 0; yy < yz; yy += 4, k++) d += ` q${k % 2 ? 3 : -3},2 0,4`;
      s += `<path class="st" d="${d}" stroke-width="1.1"/>`;
    }
    const steps = ps.map(p => p.step), yTop = yOf(Math.max(...steps)), yBot = yOf(Math.min(...steps));
    const rec = { x: nx, yTop, yBot, stepAvg: steps.reduce((a, b) => a + b, 0) / steps.length, flags: hd.flags, cls, idx: ni, tup: n.tup };
    if (n.fermata) s += mg('fermata', nx - 5, sys * SYS + TOPPAD - 8);
    // tablature sign above the staff
    const gy = sys * SYS + 22;
    n.signs.forEach((c, k) => { const sz = n.kind === 'chord' ? 12 : n.kind === 'small' ? 12 : 17; s += `<svg class="gl" x="${nx - 3 + (n.kind === 'chord' ? 0 : (17 - sz) / 2)}" y="${gy + (n.kind === 'chord' ? -14 + k * 12 - (n.signs.length - 2) * 6 : (17 - sz))}" width="${sz}" height="${sz}" viewBox="0 0 100 100"><use href="#g${c}"/></svg>`; });
    if (n.rep) s += `<text x="${nx + 1}" y="${gy - 3}" style="font-size:9px">〃</text>`;
    if (n.sq) s += `<rect class="mkc" x="${nx + 14}" y="${gy - 2}" width="5" height="5" style="fill:none" stroke-width="1.2"/>`;
    if (n.dot) s += `<circle class="mkc" cx="${nx + 16}" cy="${gy + 9}" r="1.7"/>`;
    for (let k = 0; k < n.T; k++) s += `<text class="mkc" x="${nx + 13 + k * 8}" y="${gy + 26}" style="font-size:9px;stroke:none;fill:var(--cinnabar);font-family:var(--display)">丁</text>`;
    if (style === 'hayashi' && n.dot) s += `<text x="${nx + 1}" y="${yTop - 12}" style="font-size:9px">V</text>`;
    if (hd.dots === 0 && hd.h !== 'whole' && ![4, 2, 1, 0.5, 0.25].some(v => Math.abs(v - n.dur) < 0.02) && !n.beam && !n.grace && style !== 'hayashi') s += `<text x="${nx}" y="${sys * SYS + SYS - 8}" style="font-size:8.5px">${(+n.dur.toFixed(2))}</text>`;
    parts.push(`<g class="${cls}" id="${pre}${ni}" data-i="${ni}"><rect x="${x - 2}" y="${sys * SYS + 2}" width="${w}" height="${SYS - 6}" style="fill:transparent;stroke:none" pointer-events="all"/>${s}</g>`);
    // stems / beams
    if (hd.stem && !n.grace) {
      if (n.beam != null && hd.flags > 0) { if (open && open.key !== n.beam) closeBeam(); if (!open) { open = []; open.key = n.beam; } open.push(rec); }
      else { closeBeam(); drawFlag(rec); }
    } else closeBeam();
    x += w; ni++;
    if (n.barAfter) { closeBeam(); bar(x - 2); x += 8; }
  }
  closeBeam();
  const H = (sys + 1) * SYS;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('')}</svg>`;
}

/* ---------- annotations ---------- */
const EDANN = new Set(['1.', '2.', '𝄋', '⊕', 'D.S.']);
const GLOSS = {
  '重頭': ['從頭反復', 'chóng tóu: repeat from the head'], '重': ['反復', 'chóng: repeat'], '尾': ['尾段', 'wěi: tail section'],
  '王': ['終止標記', 'wáng: stopping mark'], '今': ['終止標記', 'jīn: stopping mark'], '合': ['終止標記', 'hé: stopping mark'], '住': ['終止標記', 'zhù: stopping mark'], '記': ['終止標記', 'jì: stopping mark'],
  '火': ['火急，速度加快', 'huǒ: faster'], '第二遍': ['反復再奏一遍', 'dì èr biàn: play once more'],
  '第二遍至王字末': ['從頭再奏至「王」字', 'second time, as far as the sign marked 王'], '王字末': ['同「第二遍至王字末」', 'as far as the sign marked 王'],
  '重頭至王字': ['從頭再奏至「王」字', 'repeat from the head as far as 王'], '重頭至住字煞': ['從頭再奏至「住」字止', 'repeat from the head, end at 住'], '重頭至記字煞': ['從頭再奏至「記」字止', 'repeat from the head, end at 記'],
  '重尾至今字住': ['從尾段再奏至「今」字止', 'repeat the tail, stop at 今'], '同今字下作至合字': ['同「今」字以下奏至「合」字', 'as from 今 down to 合'],
  '復': ['反復奏一遍', 'fù: repeat once'], '■': ['原卷塗去一字', 'a character blotted out in the manuscript'], '／': ['原卷換行', 'new column in the manuscript'],
  '浣溪沙 慢二急三慢三急三': ['曲名與速度指示', 'Huànxīshā: slow 2, quick 3, slow 3, quick 3'],
  '散打四聲': ['空弦四音', 'sàndǎ sì shēng: the four open strings'], '次指四聲': ['食指按第一相', 'cìzhǐ sì shēng: index finger, fret 1'], '中指四聲': ['中指按第二相', 'zhōngzhǐ sì shēng: middle finger, fret 2'], '名指四聲': ['無名指按第三相', 'míngzhǐ sì shēng: ring finger, fret 3'], '小指四聲': ['小指按第四相', 'xiǎozhǐ sì shēng: little finger, fret 4'],
  '1.': ['陳應時所加：第一遍', 'added by Chen: first time'], '2.': ['陳應時所加：第二遍', 'added by Chen: second time'], '𝄋': ['陳應時所加的反復記號', 'segno added by Chen'], '⊕': ['陳應時所加的跳接記號', 'coda sign added by Chen'], 'D.S.': ['陳應時所加：從 𝄋 奏至 ⊕ 再接 ⊕', 'added by Chen: from 𝄋 to ⊕, then on from ⊕']
};
const gloss = a => (GLOSS[a] ? L(GLOSS[a][0], GLOSS[a][1]) : '');

/* ---------- tablature flow ---------- */
function tabHTML(items) {
  const cell = (code, n, extra = '') => `<span class="cell ${n.kind === 'small' ? 'small' : ''} ${n.ed ? 'ed' : ''} ${n.unc ? 'unc' : ''}" title="${posLabel(code)}">${gl(code)}${extra}</span>`;
  const marks = n => (n.sq ? `<i class="mk sq ${n.edSq ? 'edm' : ''}"></i>` : '') + (n.dot ? `<i class="mk dot ${n.edDot ? 'edm' : ''}"></i>` : '') + (n.T ? `<i class="mk tt ${n.edT ? 'edm' : ''}">丁</i>` : '') + (n.T > 1 ? `<i class="mk tt tt2">丁</i>` : '');
  return items.map(n => {
    if (n.ann !== undefined) return `<span class="ann ${EDANN.has(n.ann) ? 'edn' : ''}" title="${esc(gloss(n.ann))}">${esc(n.ann)}</span>`;
    if (n.rep) return `<span class="cell rep ${n.ed ? 'ed' : ''}" title="${L('重彈前一字', 'repeat the previous sign')}">ノ${marks(n)}</span>`;
    if (n.kind === 'chord') return `<span class="chord ${n.ed ? 'ed' : ''}">${n.signs.map((c, i) => cell(c, n, i === n.signs.length - 1 ? marks(n) : '')).join('')}</span>`;
    return cell(n.signs[0], n, marks(n));
  }).join('');
}

/* ---------- audio ---------- */
let AC = null, master = null, playing = null;
function audioMsg(show) { const el = $('#audiomsg'); if (!el) return; el.hidden = !show; el.textContent = show ? L('這個視窗沒有讓頁面發聲。請確認裝置未靜音，或改在瀏覽器分頁中開啟本頁再試。', 'This window did not let the page make sound. Check that the device is not muted, or open the page in a browser tab and try again.') : ''; }
function ensureAC() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume().catch(() => audioMsg(true));
    if (!master) { master = AC.createGain(); master.connect(AC.destination); }
    audioMsg(false); return true;
  } catch (e) { audioMsg(true); return false; }
}
function pluck(m, t, dur, gain = 0.22) {
  const f = 440 * Math.pow(2, (m - 69) / 12), o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter();
  o.type = 'triangle'; o2.type = 'sawtooth'; o.frequency.value = f; o2.frequency.value = f * 2.003;
  const g2 = AC.createGain(); g2.gain.value = 0.18;
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(3600, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.5);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(0.5, dur * 1.6));
  o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(master);
  o.start(t); o2.start(t); o.stop(t + Math.max(0.6, dur * 1.7)); o2.stop(t + Math.max(0.6, dur * 1.7));
}
function stopPlay() {
  if (playing) clearInterval(playing); playing = null;
  $$('.now').forEach(e => e.classList.remove('now'));
  if (master) { try { master.disconnect(); } catch (e) { } master = null; }
}
function playItems(items, g, prefix, root, from = 0) {
  stopPlay(); if (!ensureAC()) return;
  const bpm = +$('#tempo').value || 96, beat = 60 / bpm; let t = AC.currentTime + 0.08; const marks = [];
  const unit = state.rh === 'hayashi' ? 0.5 : 1;
  let i = 0;
  for (const n of items) {
    if (n.ann !== undefined) continue;
    if (i >= from) {
      const d = Math.max(n.grace ? 0.12 : 0, n.dur) * unit * beat || 0.1 * beat;
      n.signs.forEach((c, k) => pluck(pitchOf(c, g), t + k * 0.03, d));
      marks.push([t, i]); t += d;
    }
    i++;
  }
  let k = 0;
  playing = setInterval(() => {
    const now = AC.currentTime;
    while (k < marks.length && marks[k][0] <= now + 0.02) {
      $$('.now', root).forEach(e => e.classList.remove('now'));
      const el = root.querySelector('#' + prefix + marks[k][1]);
      if (el) { el.classList.add('now'); if (el.scrollIntoView && k % 12 === 0) el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      k++;
    }
    if (now > t + 0.6) { clearInterval(playing); playing = null; $$('.now', root).forEach(e => e.classList.remove('now')); }
  }, 30);
}
function bindStaff(el, items, g, prefix) {
  el.onclick = e => { const nt = e.target.closest('g.nt[data-i]'); if (nt) playItems(items, g, prefix, el, +nt.dataset.i); };
}

/* ---------- settings bar ---------- */
function buildBar() {
  $('#preset').innerHTML = PRESETS.map(p => `<option value="${p.id}">${esc(L(p.zh, p.en))}</option>`).join('') + `<option value="custom">${L('自訂', 'Custom')}</option>`;
  $('#preset').value = state.preset;
  $('#map').innerHTML = Object.entries(MAPS).map(([k, v]) => `<option value="${k}">${L(v[0], v[1])}</option>`).join(''); $('#map').value = state.map;
  $('#rhythm').innerHTML = Object.entries(RHY).map(([k, v]) => `<option value="${k}">${L(v[0], v[1])}</option>`).join(''); $('#rhythm').value = state.rh;
  $('#tunrow').innerHTML = [1, 2, 3].map(g => `<span class="g ${g === curGroup() ? 'cur' : ''}"><b>${L(['一', '二', '三'][g - 1] + '組', 'G' + g)}</b>${[0, 1, 2, 3].map(i => `<input type="text" id="tu${g}${i}" aria-label="group ${g} string ${i + 1}" value="${state.tun[g - 1][i]}">`).join('')}</span>`).join('');
  const p = PRESETS.find(p => p.id === state.preset);
  $('#barnote').innerHTML = p ? esc(L(p.nzh, p.nen)) + (p.flag ? `<span class="tag">${L('示意模型', 'schematic')}</span>` : '') : L('自訂組合：定弦、音位、節拍各自獨立設定。', 'Custom combination of tuning, positions and rhythm.');
}
function applyPreset(id) {
  const p = PRESETS.find(p => p.id === id); if (!p) return;
  state.preset = id; state.tun = p.t.map(g => g.slice()); state.map = p.map; state.rh = p.rh;
}
const VIEW = () => (location.hash || '#signs').slice(1);
const curGroup = () => (VIEW() === 'scores' ? (curTune().g || state.group) : state.group);

/* ---------- signs view ---------- */
function groupFreq(g) { const out = {}; DATA.rows.forEach((c, i) => out[c] = DATA.tunes.filter(t => t.g === g).reduce((a, t) => a + t.freq[i], 0)); return out; }
function segGroup(el, cur, cb) {
  el.innerHTML = [1, 2, 3].map(g => `<button type="button" data-g="${g}" class="${g === cur ? 'on' : ''}">${L(['第一組（1–10 曲）', '第二組（11–20 曲）', '第三組（21–25 曲）'][g - 1], ['Group 1 (tunes 1–10)', 'Group 2 (11–20)', 'Group 3 (21–25)'][g - 1])}</button>`).join('');
  $$('button', el).forEach(b => b.onclick = () => cb(+b.dataset.g));
}
function renderSigns() {
  const g = state.group, tm = tunMidi(g), fl = flatMode(g), fq = groupFreq(g);
  segGroup($('#grpseg'), g, v => { state.group = v; renderAll(); });
  // fretboard
  const X = [58, 150, 222, 294, 366], Y = [46, 98, 150, 202];
  let s = `<svg viewBox="0 0 420 250" width="420" height="250" role="img" aria-label="pipa fretboard">`;
  s += `<rect x="96" y="20" width="304" height="208" rx="6" fill="none" stroke="var(--rule)"/>`;
  [114, 186, 258, 330].forEach((fx, i) => { s += `<rect x="${fx - 3}" y="22" width="6" height="204" fill="var(--rule)"/><text x="${fx}" y="244" text-anchor="middle" font-size="10" fill="var(--muted)">${L('第' + '一二三四'[i] + '相', 'fret ' + (i + 1))}</text>`; });
  s += `<rect x="92" y="20" width="5" height="208" fill="var(--ink)"/>`;
  Y.forEach((y, i) => { s += `<line x1="20" x2="400" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="${2.6 - i * 0.5}"/><text x="4" y="${y - 22}" font-size="10" fill="var(--muted)">${ROMAN[i + 1]} ${helm(tm[i], fl)}</text>`; });
  for (const code of ORDER) {
    const { s: st, f } = posOf(code), m = tm[st - 1] + FRET[f], used = fq[code] > 0;
    s += `<g class="pos ${state.sel === code ? 'hit' : ''}" data-c="${code}" tabindex="0" role="button" aria-label="${posLabel(code)} ${sci(m, fl)}"><circle cx="${X[f]}" cy="${Y[st - 1]}" r="19" fill="var(--panel)" stroke="var(--ink)" stroke-width="1" opacity="${used ? 1 : 0.55}"/><svg class="gl" x="${X[f] - 12}" y="${Y[st - 1] - 12}" width="24" height="24" viewBox="0 0 100 100" opacity="${used ? 1 : 0.45}"><use href="#g${code}"/></svg></g>`;
  }
  s += `</svg>`;
  $('#fretboard').innerHTML = s;
  $$('#fretboard .pos').forEach(p => { const go = () => selectSign(p.dataset.c, true); p.onclick = go; p.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
  // table
  let t = `<table class="sg"><thead><tr><th></th>${[1, 2, 3, 4].map(i => `<th>${L(['一', '二', '三', '四'][i - 1] + '弦', 'String ' + ROMAN[i])}<br><span class="pn">${helm(tm[i - 1], fl)}</span></th>`).join('')}</tr></thead><tbody>`;
  for (let f = 0; f < 5; f++) {
    t += `<tr><th>${L(FING.zh[f] + '四聲', FING.en[f])}<br><span class="ct">${f === 0 ? L('空弦', 'open') : L('第' + '一二三四'[f - 1] + '相', 'fret ' + f)}</span></th>`;
    for (let st = 1; st <= 4; st++) {
      const code = ORDER.find(c => { const p = posOf(c); return p.s === st && p.f === f; });
      const m = tm[st - 1] + FRET[f];
      t += `<td data-c="${code}" class="${fq[code] ? '' : 'unused'} ${state.sel === code ? 'hit' : ''}">${gl(code)}<span class="pn">${helm(m, fl)}</span><span class="ct">${sci(m, fl)} · ${fq[code]}×</span></td>`;
    }
    t += `</tr>`;
  }
  $('#signtable').innerHTML = t + `</tbody></table>`;
  $$('#signtable td[data-c]').forEach(td => td.onclick = () => selectSign(td.dataset.c, true));
  showPos();
  // P.3539
  const order = [['10', '20', '30', '40'], ['11', '21', '31', '41'], ['12', '22', '42', '32'], ['13', '23', '33', '43'], ['14', '24', '34', '44']];
  $('#p3539').innerHTML = `<table class="sg"><tbody>${order.map((r, f) => `<tr><th>${FING.zh[f]}四聲<br><span class="ct">${L('', ['sàndǎ', 'cìzhǐ', 'zhōngzhǐ', 'míngzhǐ', 'xiǎozhǐ'][f] + ' sì shēng · ' + FING.en[f])}</span></th>${r.map((c, i) => `<td>${gl(c)}${DATA.p39 && DATA.p39[c] ? `<img class="p39" src="${DATA.p39[c]}" alt="P.3539">` : ''}<span class="ct">${L('原卷第 ' + (i + 1) + ' 字', 'sign ' + (i + 1) + ' in the MS')}${f === 2 && i > 1 ? ' ⇄' : ''}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  renderMarks();
}
const NUMS = { '10': 1, '20': 2, '30': 3, '40': 4, '11': 5, '21': 6, '31': 7, '41': 8, '12': 9, '22': 10 };
function showPos() {
  const c = state.sel, el = $('#posinfo'); if (!c) { el.innerHTML = `<span class="hint">${L('尚未選字。', 'Nothing selected.')}</span>`; return; }
  const g = state.group, { s, f } = posOf(c), m = pitchOf(c, g), fl = flatMode(g), fq = groupFreq(g)[c];
  el.innerHTML = `${gl(c)} <b>${ROMAN[s]}-${f}</b>　${L(['一', '二', '三', '四'][s - 1] + '弦' + (f ? '第' + '一二三四'[f - 1] + '相（' + FING.zh[f] + '）' : '散打'), 'string ' + ROMAN[s] + ', ' + (f ? 'fret ' + f + ' (' + FING.en[f] + ' finger)' : 'open'))}　<b>${helm(m, fl)}</b> = ${sci(m, fl)}　${L('本組用 ' + fq + ' 次', fq + ' uses in this group')}${NUMS[c] ? '<br><span class="hint">' + L('West 2012 的數字說：前十字依「指位、弦」次序對應數字一至十，此字為「' + '一二三四五六七八九十'[NUMS[c] - 1] + '」。', 'West 2012: the first ten signs, in fret-then-string order, derive from the numerals 1–10; this one is ' + NUMS[c] + '.') + '</span>' : ''}`;
}
function selectSign(c, sound) { state.sel = c; if (sound && ensureAC()) pluck(pitchOf(c, state.group), AC.currentTime + 0.02, 1.2, 0.3); renderSigns(); }
function renderMarks() {
  const rows = [
    ['<span class="k sq" style="display:inline-block;width:10px;height:10px;border:2px solid var(--cinnabar)"></span> 口', [
      ['林謙三', 'Hayashi', '太鼓拍子；譯作小節線，置於該音之後', 'drum beat; a barline after the note'],
      ['任二北、葉棟、何昌林', 'Ren Erbei, Ye Dong, He Changlin', '板（何氏占兩小拍）', 'bǎn, the main beat (two beats for He)'],
      ['趙曉生', 'Zhao Xiaosheng', '長頓', 'long pause'],
      ['陳應時', 'Chen Yingshi', '拍（大拍，相當一小節），小節線在該音之前', 'pāi, a large beat equal to a bar; barline before the note'],
      ['席臻貫', 'Xi Zhenguan', '句號，該音延長以補足一小節', 'phrase mark; the note is stretched to fill the bar'],
      ['洛地', 'Luo Di', '底板位，奏為空處、唱為長音', 'closing bǎn: a rest when played, a long note when sung']]],
    ['<span style="color:var(--cinnabar)">、</span>', [
      ['林謙三', 'Hayashi', '1938 作小拍子；1969 改釋返撥，與時值無關', 'small beat (1938); back-stroke without rhythmic value (1969)'],
      ['任二北、葉棟、何昌林', 'Ren, Ye, He', '眼', 'yǎn, a secondary beat'],
      ['趙曉生', 'Zhao', '短頓', 'short pause'],
      ['陳應時、席臻貫', 'Chen, Xi', '掣：帶此號之字與前一字合成一小拍', 'chè: the marked sign shares one beat with the sign before it'],
      ['莊永平', 'Zhuang Yongping', '先說拍頓，1993 改「遲疊」', '“pause” at first, “delayed repeat” from 1993'],
      ['洛地', 'Luo Di', '拍位，兩「、」間為一小節', 'beat position; two dots bound a bar'],
      ['West & Chan 2017', 'West & Chan 2017', '向外挑撥（據伏見宮本琵琶譜指彈說明類推）', 'outward pluck (by analogy with the Fushiminomiya score)']]],
    ['<span style="color:var(--cinnabar);font-family:var(--display)">丁</span>', [
      ['林謙三', 'Hayashi', '「停」字之省，休止或延長；譯譜不譯', 'short for 停: rest or prolongation; left untranslated'],
      ['葉棟、何昌林', 'Ye, He', '時值不定的自由延長', 'free prolongation'],
      ['趙曉生、陳應時、席臻貫', 'Zhao, Chen, Xi', '住：延長一小拍；其後接帶「、」之字時為小住', 'zhù: one more beat, or half a beat when a dotted sign follows']]],
    [L('小號譜字', 'Small signs'), [
      ['林謙三', 'Hayashi', '黑符頭，與大字的白符頭區別', 'black noteheads against white'],
      ['葉棟', 'Ye Dong', '小字前的大字作短倚音', 'the large sign before it becomes a grace note'],
      ['何昌林、陳應時 1988、關也維、席臻貫、洛地', 'He, Chen 1988, Guan, Xi, Luo', '大小兩字前長後短（附點）', 'long–short pair (dotted)'],
      ['陳應時 1990 起', 'Chen from 1990', '與大字等值，是左手勾、打出聲的虛音（取 Wolpert 說）', 'same value as a large sign, sounded by the left hand (after Wolpert)']]],
    [L('琶音線', 'Chord line'), [['—', '—', '二至四字連寫旁加線，掃弦琶奏；曲終多為該組的結聲琶音', 'two to four signs on different strings, strummed; at the end of a tune, the final chord of its group']]],
    ['ノ', [['葉棟、何昌林', 'Ye, He', '滾奏', 'tremolo'], ['陳應時、席臻貫、莊永平', 'Chen, Xi, Zhuang', '重彈前一字，占一字時值（第 13、25 曲共三見）', 'repeat the previous sign, one beat (three times, in tunes 13 and 25)']]],
    [L('口 + 重疊丁', '口 with doubled 丁'), [['葉棟、何昌林', 'Ye, He', '讀作「一」「下」兩譜字', 'read as two signs'], ['陳應時、席臻貫', 'Chen, Xi', '拍號加兩個住號，前一字延至三字時值（第 25 曲兩見）', 'pāi plus two zhù: the previous sign lasts three beats (twice in tune 25)']]],
    [L('漢字術語', 'Written terms'), [['陳應時 2005', 'Chen 2005', '重、頭、尾：反復、頭段、尾段；住、記、王、今、合：終止標記；火：火急；「重頭至王字」「第二遍至王字末」等為反復指示。P.3719 另有 慢二、急三、復。', '重 repeat, 頭 head, 尾 tail; 住, 記, 王, 今, 合 mark stopping points; 火 faster; phrases such as 重頭至王字 are repeat instructions. P.3719 adds 慢二, 急三 and 復.']]]
  ];
  $('#marktable').innerHTML = `<table><thead><tr><th>${L('符號', 'Mark')}</th><th>${L('學者', 'Scholar')}</th><th>${L('解釋', 'Reading')}</th></tr></thead><tbody>${rows.map(([mk, rs]) => rs.map((r, i) => `<tr>${i === 0 ? `<th rowspan="${rs.length}" style="white-space:nowrap">${mk}</th>` : ''}<td style="white-space:nowrap">${L(r[0], r[1])}</td><td>${L(r[2], r[3])}</td></tr>`).join('')).join('')}</tbody></table>`;
}

/* ---------- scores view ---------- */
const EXTRA = [
  { id: 'p3719', ms: 'P.3719', g: 0, zh: '浣溪沙（殘譜）', en: '浣溪沙 Huànxīshā (fragment)', img: 'p3719.jpg',
    tok: '{浣溪沙 慢二急三慢三急三} 31 {復} 20 10 31. 12 {復} s43? 22 {復} {■} 20? s21? {／} 43 31 44' },
  { id: 'p3539', ms: 'P.3539', g: 0, zh: '二十譜字', en: '二十譜字 The twenty signs', img: 'p3539.jpg',
    tok: '{散打四聲} 10 20 30 40 {次指四聲} 11 21 31 41 {中指四聲} 12 22 42 32 {名指四聲} 13 23 33 43 {小指四聲} 14 24 34 44' }
];
const MSS = [['P.3808', '二十五曲', '25 tunes'], ['P.3719', '浣溪沙殘譜', 'Huànxīshā fragment'], ['P.3539', '二十譜字', 'the twenty signs']];
const allTunes = () => DATA.tunes.map(t => ({ ...t, id: 't' + t.n, ms: 'P.3808' })).concat(EXTRA);
const curTune = () => allTunes().find(t => t.id === state.tuneId) || allTunes()[2];
const tuneLabel = t => (t.n ? t.n + '. ' : '') + (t.n ? L(t.zh, t.zh + ' ' + t.en) : L(t.zh, t.en));
function renderScores() {
  const list = allTunes(), t = curTune();
  $('#msseg').innerHTML = MSS.map(m => `<button type="button" data-ms="${m[0]}" class="${t.ms === m[0] ? 'on' : ''}">${m[0]}　${L(m[1], m[2])}</button>`).join('');
  $$('#msseg button').forEach(b => b.onclick = () => { state.tuneId = list.find(x => x.ms === b.dataset.ms).id; if (b.dataset.ms === 'P.3808') state.tuneId = state.last3808 || 't3'; stopPlay(); renderAll(); });
  if (t.ms === 'P.3808') state.last3808 = t.id;
  $('#tune').innerHTML = MSS.map(m => `<optgroup label="${m[0]}">${list.filter(x => x.ms === m[0]).map(x => `<option value="${x.id}">${esc(tuneLabel(x))}</option>`).join('')}</optgroup>`).join('');
  $('#tune').value = t.id;
  const g = t.g || state.group;
  let items, err = null;
  try { items = realize(fold(parse(t.tok), state.ed), state.rh); } catch (e) { items = []; err = e.message; }
  const notes = items.filter(x => x.ann === undefined), nsign = notes.reduce((a, n) => a + n.signs.length, 0);
  const chen = t.freq ? t.freq.reduce((a, b) => a + b, 0) : null;
  const fl = flatMode(g), tunTxt = `<span>${L('定弦', 'Tuning')} <b>${tunMidi(g).map(m => helm(m, fl)).join(' ')}</b></span>`;
  $('#tuneinfo').innerHTML = t.n ? `<span>${L('組別', 'Group')} <b>${g}</b>（${L('筆跡與定弦', 'hand and tuning')}）</span>${tunTxt}<span>${L('陳應時計拍', 'Chen\'s beat unit')} <b>${t.beat === '5/6' ? L('五字、六字混合拍', 'mixed 5- and 6-sign beats') : L(t.beat + ' 字拍', t.beat + ' signs per beat')}</b></span><span>${L('此處譜字' + (state.ed ? '（含校補）' : ''), 'Signs here' + (state.ed ? ' (with supplements)' : ''))} <b>${nsign}</b> · ${L('陳表（原卷）', 'Chen\'s table (MS)')} <b>${chen}</b></span>`
    : `<span>${L('原卷不記定弦；音高暫按第 ' + g + ' 組計算，可在「譜字與琵琶」頁換組，或直接改上方定弦。', 'The manuscript names no tuning; pitches are worked out for group ' + g + '. Change the group under Signs & lute, or edit the tuning above.')}</span>${tunTxt}<span>${L('譜字', 'Signs')} <b>${nsign}</b></span>`;
  const mp = $('#mspanel'); mp.hidden = !t.img;
  if (t.img) {
    const cap = L('原卷局部。Source gallica.bnf.fr / Bibliothèque nationale de France，Pelliot chinois ' + t.ms.slice(2), 'Detail of the manuscript. Source gallica.bnf.fr / Bibliothèque nationale de France, Pelliot chinois ' + t.ms.slice(2));
    const txt = t.id === 'p3719'
      ? L(`<h2>P.3719《浣溪沙》殘譜</h2><p>卷背只存兩行：曲名「浣溪沙」，其下小字「慢二急三慢三急三」，接著十一二個譜字，行間夾小字「復」（陳應時釋為反復奏一遍）。第一行末有一個塗去的字。</p><p>下面的錄文是我照 BnF 掃描件試讀的，沒有校勘，帶虛線的三處尤其不確定：「復」旁的小字我讀作小號的 ム，行末塗字之後我讀作 ㄥ 和小號的 ス。原卷沒有「口」，只有一處「、」。</p><p>這個殘譜用到 七 ㄥ 一 几 十 ム ヤ 七個字。P.3808 三組的用字都對不上：第一組有 几、十 而無 ム，第二組有 几、ヤ 而無 十、ム，第三組有 十、ム 而無 几、ヤ。所以它的定弦不能直接套用三組中的任何一組。</p>`,
          `<h2>P.3719, the Huànxīshā fragment</h2><p>Two columns survive on the verso: the title 浣溪沙, the small note 慢二急三慢三急三 (“slow 2, quick 3, slow 3, quick 3”), then eleven or twelve signs with the small word 復 between them, which Chen reads as “repeat once”. One character at the foot of the first column is blotted out.</p><p>The reading below is my own, made from the BnF scan and not collated with any edition. The three signs with a dotted underline are the least certain: I read the small sign beside 復 as a small ム, and the two after the blot as ㄥ and a small ス. There is no 口 and a single dot.</p><p>The fragment uses seven signs: 七 ㄥ 一 几 十 ム ヤ. No P.3808 group has this set: group 1 has 几 and 十 but no ム, group 2 has 几 and ヤ but neither 十 nor ム, group 3 has 十 and ム but neither 几 nor ヤ. Its tuning therefore cannot simply be borrowed from any of the three.</p>`)
      : L(`<h2>P.3539 的二十譜字</h2><p>卷背雜寫之間抄有二十個譜字，分五組，各組旁注「散打四聲、次指四聲、中指四聲、名指四聲、小指四聲」。它不成曲調，是一張指位表，也是判定敦煌樂譜為琵琶譜的關鍵證據。</p><p>下面依原卷次序列出。中指一組原卷寫作 几 十 丨 ヒ，第三、四弦兩字和通行音位相反。想看照原卷次序讀會得到什麼音，把上方「譜字音位」改成「P.3539 原卷次序」。</p><p>「次指」之名從陳應時；West &amp; Chan 2017 作「頭指」，我放大掃描件看，首字是「次」。</p>`,
          `<h2>The twenty signs of P.3539</h2><p>Among other jottings on the verso, twenty signs are written in five groups, each labelled: 散打四聲, 次指四聲, 中指四聲, 名指四聲, 小指四聲 (open strings, then index, middle, ring and little finger). It is not a tune but a chart of positions, and the key evidence that the Dunhuang scores are lute tablature.</p><p>The signs appear below in the manuscript's order. The middle-finger group reads 几 十 丨 ヒ, with strings III and IV reversed against the accepted positions. To hear what the manuscript order would give, set “Sign positions” above to “P.3539 as written”.</p><p>The label 次指 follows Chen; West &amp; Chan 2017 print 頭指, but in the enlarged scan the first character is 次.</p>`);
    mp.innerHTML = `<figure><img src="${(DATA.imgs && DATA.imgs[t.img]) || t.img}" alt="${t.ms}"><figcaption>${cap}</figcaption></figure><div class="rd">${txt}</div>`;
  }
  const tab = $('#tab'); tab.className = 'tab ' + (state.dir === 'v' ? 'vertical' : ''); tab.innerHTML = err ? `<p class="err">${esc(err)}</p>` : tabHTML(items);
  if (state.dir === 'v') tab.scrollLeft = tab.scrollWidth;
  $('#staffnote').innerHTML = L('點「播放」從頭聽，或點任何一個音符從那裡開始。譜號帶 8：實音比記譜低八度（陳應時譯譜即高八度記寫）。音符上方是對應的譜字。', 'Press Play to hear it from the start, or click any note to start there. The clef carries an 8: sounding pitch is an octave below the written notes, as in Chen\'s transcriptions. The sign for each note is printed above it.') + (state.rh === 'hayashi' ? L(' 等時值模型以無符幹的符頭表示，V 是返撥。', ' The equal-value model uses stemless noteheads; V marks a back-stroke.') : '');
  const st = $('#staff');
  st.innerHTML = err ? '' : staffSVG(items, g, { width: st.clientWidth || 960, prefix: 'sc' });
  bindStaff(st, items, g, 'sc');
  $('#play').onclick = $('#play2').onclick = () => playItems(items, g, 'sc', st);
}

/* ---------- sandbox ---------- */
const sb = { code: '10 21. 33o 40T s30 [10 21 33 41]', pin: "B d e f# g a b c' d'", pg: 1, picks: {} };
function renderSandbox() {
  segGroup($('#sbgrp'), state.group, v => { state.group = v; renderAll(); });
  segGroup($('#pgrp'), state.group, v => { state.group = v; renderAll(); });
  const g = state.group, fl = flatMode(g);
  $('#palette').innerHTML = [0, 1, 2, 3, 4].map(f => [1, 2, 3, 4].map(s => { const c = ORDER.find(c => { const p = posOf(c); return p.s === s && p.f === f; }); return `<button type="button" data-c="${c}" title="${posLabel(c)}">${gl(c)}<small>${helm(pitchOf(c, g), fl)}</small></button>`; }).join('')).join('');
  $$('#palette button').forEach(b => b.onclick = () => { const inp = $('#sbcode'); const pend = sb.pendSmall ? 's' : ''; sb.pendSmall = false; inp.value = (inp.value.replace(/\s+$/, '') + (sb.inChord && /\[[^\]]*$/.test(inp.value) && !/\[$/.test(inp.value.trim()) ? ' ' : ' ') + pend + b.dataset.c).trim(); sb.code = inp.value; if (ensureAC()) pluck(pitchOf(b.dataset.c, g), AC.currentTime + 0.02, 1, 0.3); drawSandbox(); });
  $('#sbcode').value = sb.code; $('#pin').value = sb.pin;
  drawSandbox(); drawPitch();
}
function drawSandbox() {
  const g = state.group; let items = [], err = null;
  try { const code = sb.code + (/\[[^\]]*$/.test(sb.code) ? ']' : ''); items = realize(fold(parse(code), true), state.rh); } catch (e) { err = e.message; }
  $('#sberr').hidden = !err; $('#sberr').textContent = err ? L('看不懂這一段：', 'Cannot read: ') + err : '';
  if (err) return;
  $('#sbtab').innerHTML = tabHTML(items);
  $('#sbstaff').innerHTML = staffSVG(items, g, { width: $('#sbstaff').clientWidth || 900, prefix: 'sb' });
  $('#sbplay').onclick = () => playItems(items, g, 'sb', $('#sbstaff'));
  bindStaff($('#sbstaff'), items, g, 'sb');
}
function positionsFor(m, g) { return ORDER.filter(c => pitchOf(c, g) === m).sort((a, b) => posOf(a).f - posOf(b).f); }
function drawPitch() {
  const g = state.group, fl = flatMode(g), toks = sb.pin.trim().split(/\s+/).filter(Boolean);
  let prevS = null; const cards = []; const codes = [];
  toks.forEach((tk, i) => {
    const m = parseNote(tk);
    if (m == null) { cards.push(`<div class="pcard none"><div class="nm">${esc(tk)}</div><small>${L('不是音名', 'not a pitch')}</small></div>`); return; }
    const opts = positionsFor(m, g);
    if (!opts.length) { cards.push(`<div class="pcard none"><div class="nm">${helm(m, fl)}</div><small>${L('此定弦無此音', 'not on this tuning')}</small></div>`); return; }
    let pick = sb.picks[i + ':' + m];
    if (!opts.includes(pick)) pick = opts.find(c => posOf(c).s === prevS) || opts[0];
    prevS = posOf(pick).s; codes.push(pick);
    cards.push(`<div class="pcard"><div class="nm">${helm(m, fl)} <small>${sci(m, fl)}</small></div><div class="opts">${opts.map(c => `<button type="button" class="opt ${c === pick ? 'pick' : ''}" data-k="${i}:${m}" data-c="${c}">${gl(c)}${posLabel(c)}</button>`).join('')}</div></div>`);
  });
  // which preset tunings can play every pitch
  const ms = toks.map(parseNote).filter(m => m != null), fits = [];
  PRESETS.forEach(p => [1, 2, 3].forEach(gg => { const tm = p.t[gg - 1].map(parseNote), key = p.t[gg - 1].join(' '); if (fits.some(f => f.key === key)) return; const set = new Set(); tm.forEach(o => FRET.forEach(f => set.add(o + f))); if (ms.length && ms.every(m => set.has(m))) fits.push({ key, who: L(p.zh, p.en).split(/[　—]/)[0].trim(), g: gg }); }));
  $('#pout').innerHTML = `<div class="pcards">${cards.join('')}</div><p class="fits">${ms.length ? (fits.length ? L('能奏全這些音的定弦：', 'Tunings on which every pitch is available: ') + fits.map(f => `<b>${f.key.split(' ').map(n => helm(parseNote(n), /b/.test(n.slice(1)))).join(' ')}</b>（${esc(f.who)}，${L('第' + '一二三'[f.g - 1] + '組', 'group ' + f.g)}）`).join('、') : L('各家所擬的定弦都奏不全這組音。', 'None of the proposed tunings has all of these pitches.')) : ''}</p>${codes.length ? `<div class="tab">${tabHTML(codes.map(c => ({ kind: 'sign', signs: [c], T: 0 })))}</div><p class="hint">${L('代碼：', 'Code: ')}<code>${codes.join(' ')}</code> <button type="button" class="ghost" id="tosb">${L('送到上面的沙盒', 'Send to the sandbox above')}</button></p>` : ''}`;
  $$('#pout .opt').forEach(b => b.onclick = () => { sb.picks[b.dataset.k] = b.dataset.c; drawPitch(); if (ensureAC()) pluck(pitchOf(b.dataset.c, g), AC.currentTime + 0.02, 1, 0.3); });
  const bt = $('#tosb'); if (bt) bt.onclick = () => { sb.code = codes.join(' '); $('#sbcode').value = sb.code; drawSandbox(); $('#sbcode').scrollIntoView({ block: 'center' }); };
}

/* ---------- scholars view ---------- */
function renderScholars() {
  const tn = a => a.map(n => helm(parseNote(n), /b/.test(n.slice(1)))).join(' ');
  const trow = (who, y, g1, g2, g3, note) => `<tr><td>${who}</td><td>${y}</td><td>${g1}</td><td>${g2}</td><td>${g3}</td><td>${note}</td></tr>`;
  const zh = `
<h2>定弦諸說</h2>
<p>P.3808 的二十五曲由三種筆跡抄成，各組的曲終琶音和用字各自一致，所以一般按筆跡分三組，各配一種定弦。譜字音位確定之後，音高之爭其實只爭空弦四音。</p>
<div class="tblwrap"><table><thead><tr><th>學者</th><th>年</th><th>第一組（1–10）</th><th>第二組（11–20）</th><th>第三組（21–25）</th><th>說明</th></tr></thead><tbody>
${trow('林謙三', '1955／1957', 'B d g a', 'A c e a', 'A ♯c e a', '篩選法推定。第二、三組的《水鼓子》《伊州》旋律重合，可互證')}
${trow('林謙三', '1969', 'E A d a', '同上', '同上', '為使兩首《傾杯樂》重合而改第一組；陳應時 2005（4·5）辨其不必')}
${trow('葉棟', '1982', 'd f g c¹，後改 d f ♭b c¹', '—', '—', '初稿等於把林說第三弦降小三度；修訂後結構同林 1955，高小三度')}
${trow('何昌林', '1983', 'B d g d¹', '—', '—', '第四弦提高純四度；關也維 1989 從之')}
${trow('席臻貫', '1984／1992', '曾擬 ♯A ♯d ♯g ♯c¹，後仍用 B d g a', 'G c e a', '同林', '採莊永平音位對調說，故改第二組')}
${trow('莊永平', '1990／1994', 'B d g a', 'A d e a', 'A B d a', '一弦第二相（几）與第四相（ㄐ）兩字對調')}
${trow('陳應時', '1983–2005', 'B d g a', 'A c e a', 'A ♯c e a', '以同名曲、上下片相同旋律和曲終琶音逐弦驗證林 1955')}
</tbody></table></div>
<h2>節拍諸說</h2>
<p>音高一層大體已定，分歧集中在「口」「、」「丁」三個符號。上方「節拍模型」把各說化成可計算的規則：掣拍與等時值兩種照原說直譯；板眼、長頓短頓、句號補足三種只取其大意，譯者原譜中隨樂句所作的個別處理不在其內，所以標「示意」。莊永平「遲疊」、洛地「底板」、關也維「歌詞字位」諸說未建模，見「譜字與琵琶」頁的對照表。</p>
<p>陳應時以譜字計拍：絕大多數樂曲裡，兩個「口」之間的譜字數相等（四、六或八字，第 6 曲五六字相混），曲尾另有「煞袞」變化。這個規律也是本頁核對錄文的主要手段。</p>
<h2>這份錄文是怎樣得到的</h2>
<ul>
<li>底本是陳應時《敦煌樂譜解譯辨證》第 8 章譯譜上方所排的譜字，連同他的校補（紫色）、反復指示和「1.」「2.」「⊕」「𝄋」等編者記號。它是陳氏的校訂本，不是原卷的直接錄文；括號內的補字原卷所無。</li>
<li>讀法：先以樣板比對程式逐字辨認掃描頁，再對照放大圖逐行人工複核。拿各曲用字數與陳氏表 4–6 相比，二十五曲中十五曲總數全同，另八曲相差一至三字；第 2、17 兩曲譯譜把反復寫出，所以多於原卷用字（173 對 136，69 對 48）。個別譜字仍可能把 ㄥ／レ、丄／丨、一／フ 認混；「、」緊貼譜字時也可能漏讀或誤增。</li>
<li>帶虛線底的字是我辨讀沒有把握的地方，包括幾個疊寫的琶音符號。</li>
<li>P.3719《浣溪沙》殘譜是我據 BnF 掃描件試讀的，未經校勘。P.3539 的次序據原卷，「次指」之名從陳應時（West &amp; Chan 作「頭指」）。</li>
<li>二十個譜字的字形是我參照 P.3808 的寫法和 West &amp; Chan 2017 的規範字形重繪的向量筆畫，不是字體，也不是原卷摹本。</li>
</ul>
<h2>出處</h2>
<ul class="src">
<li>法國國家圖書館藏 Pelliot chinois 3808、3539、3719（Gallica 數位影像）。</li>
<li>林謙三、平出久雄〈琵琶古譜之研究〉，《月刊樂譜》27 卷 1 期，1938。</li>
<li>林謙三〈中國敦煌古代琵琶譜的解讀研究〉，《奈良學藝大學紀要》5 卷 1 期，1955；潘懷素譯《敦煌琵琶譜的解讀研究》，上海音樂出版社，1957。</li>
<li>林謙三〈敦煌琵琶譜的解讀〉，收入《雅樂——古樂譜的解讀》，音樂之友社，1969。</li>
<li>饒宗頤〈敦煌琵琶譜讀記〉，《新亞學報》4 卷 2 期，1960。</li>
<li>葉棟〈敦煌曲譜研究〉，《音樂藝術》1982 年 1、2 期。</li>
<li>何昌林〈三件敦煌琵琶譜資料的綜合研究〉，《音樂研究》1985 年 3 期。</li>
<li>趙曉生〈《敦煌唐人曲譜》節奏另解〉，《音樂藝術》1987 年 2 期。</li>
<li>陳應時〈敦煌樂譜新解〉，《音樂藝術》1988 年 1、2 期；《敦煌樂譜解譯辨證》，上海音樂學院出版社，2005。</li>
<li>關也維〈敦煌古譜猜想〉，《音樂研究》1989 年 2 期。</li>
<li>莊永平〈敦煌琵琶指法譜字辨正〉，《星海音樂學院學報》1990 年 4 期；〈敦煌譜琵琶商調弦法〉，《音樂藝術》1994 年 2 期。</li>
<li>席臻貫〈唐五代敦煌樂譜新解譯〉，《音樂研究》1992 年 4 期。</li>
<li>洛地〈敦煌樂譜《慢曲子西江月》節奏擬解〉，《中國音樂學》1993 年 2 期。</li>
<li>Andrew West and Eiso Chan, “Proposal to encode old Chinese lute notation”, ISO/IEC JTC1/SC2/WG2 N4848 = L2/17-311, 2017.</li>
<li>五線譜的譜號、符頭與變音記號輪廓取自 Bravura 字型（Steinberg，SIL OFL 1.1）。</li>
</ul>`;
  const en = `
<h2>Tunings proposed</h2>
<p>The twenty-five tunes of P.3808 are in three hands; within each hand the final chord and the set of signs used are constant, so the scroll is treated as three groups with one tuning each. Once the sign positions are fixed, the argument about pitch is an argument about four open strings.</p>
<div class="tblwrap"><table><thead><tr><th>Scholar</th><th>Year</th><th>Group 1 (1–10)</th><th>Group 2 (11–20)</th><th>Group 3 (21–25)</th><th>Notes</th></tr></thead><tbody>
${trow('Hayashi Kenzō', '1955/1957', 'B d g a', 'A c e a', 'A c♯ e a', 'By elimination. The two Shuǐgǔzǐ and the two Yīzhōu in groups 2 and 3 yield the same melody, confirming both tunings')}
${trow('Hayashi', '1969', 'E A d a', 'same', 'same', 'Group 1 changed to make the two Qīngbēi yuè agree; argued against in Chen 2005, §4.5')}
${trow('Ye Dong', '1982', 'd f g c′, later d f b♭ c′', '—', '—', 'The first lowers Hayashi\'s string III by a minor third; the revision is Hayashi 1955 a minor third higher')}
${trow('He Changlin', '1983', 'B d g d′', '—', '—', 'String IV a fourth higher; followed by Guan Yewei 1989')}
${trow('Xi Zhenguan', '1984/1992', 'proposed A♯ d♯ g♯ c♯′, then back to B d g a', 'G c e a', 'as Hayashi', 'Group 2 changed because he accepts Zhuang\'s swap of sign positions')}
${trow('Zhuang Yongping', '1990/1994', 'B d g a', 'A d e a', 'A B d a', 'Exchanges the signs for I-2 (几) and I-4 (ㄐ)')}
${trow('Chen Yingshi', '1983–2005', 'B d g a', 'A c e a', 'A c♯ e a', 'Verifies Hayashi 1955 string by string from same-title tunes, repeated strains and final chords')}
</tbody></table></div>
<h2>Rhythm</h2>
<p>Pitch is largely settled; the disagreement is about three marks: 口, 、 and 丁. The rhythm models above turn each theory into rules. Chè–pāi and equal values are implemented as their authors state them. Bǎn–yǎn, long/short pause and phrase-end filling keep only the principle, without the case-by-case decisions in the published transcriptions, and are labelled schematic. The theories of Zhuang Yongping, Luo Di and Guan Yewei are not modelled; see the table under Signs.</p>
<p>Chen counts beats in signs: in most tunes the number of signs between two 口 is constant (four, six or eight; tune 6 mixes five and six), with a changed pattern in the closing bars. That regularity is also the main check used on the readings here.</p>
<h2>How the tablature was read</h2>
<ul>
<li>The base text is the row of signs printed above the staff in chapter 8 of Chen Yingshi 2005, with his supplements (purple), repeat instructions and editorial signs such as “1.”, “2.”, ⊕ and 𝄋. It is Chen's edited text, not a diplomatic transcription; signs in parentheses are not in the manuscript.</li>
<li>Method: template matching on the scanned pages, then a line-by-line check against enlarged images. Against Chen's own sign counts (tables 4–6), fifteen of the twenty-five tunes agree exactly in total and eight differ by one to three signs; tunes 2 and 17 are longer because the transcription writes repeats out (173 against 136, 69 against 48). Individual confusions between ㄥ/レ, 丄/丨 and 一/フ may remain, and a dot set close to a sign can be missed or added.</li>
<li>Signs with a dotted underline are readings I am unsure of, including several stacked chord symbols.</li>
<li>The P.3719 fragment is my own tentative reading from the BnF scan. The order of P.3539 follows the manuscript; the label 次指 follows Chen (West &amp; Chan read 頭指).</li>
<li>The twenty glyphs are vector strokes redrawn after P.3808 and the normalised forms in West &amp; Chan 2017. They are neither a font nor a facsimile.</li>
</ul>
<h2>Sources</h2>
<ul class="src">
<li>Bibliothèque nationale de France, Pelliot chinois 3808, 3539, 3719 (Gallica).</li>
<li>Hayashi Kenzō and Hirade Hisao, “Biwa kofu no kenkyū”, <i>Gekkan gakufu</i> 27.1 (1938).</li>
<li>Hayashi Kenzō, study of the Dunhuang pipa score, <i>Nara Gakugei Daigaku kiyō</i> 5.1 (1955); Chinese translation by Pan Huaisu, <i>Dunhuang pipapu de jiedu yanjiu</i> (Shanghai, 1957); revised in <i>Gagaku: kogakufu no kaidoku</i> (Tokyo, 1969).</li>
<li>Rao Zongyi (Jao Tsung-i), “Dunhuang pipapu duji”, <i>Xinya xuebao</i> 4.2 (1960).</li>
<li>Ye Dong, “Dunhuang qupu yanjiu”, <i>Yinyue yishu</i> 1982.1–2.</li>
<li>He Changlin, “San jian Dunhuang pipapu ziliao de zonghe yanjiu”, <i>Yinyue yanjiu</i> 1985.3.</li>
<li>Zhao Xiaosheng, “Dunhuang Tangren qupu jiezou lingjie”, <i>Yinyue yishu</i> 1987.2.</li>
<li>Chen Yingshi, “Dunhuang yuepu xinjie”, <i>Yinyue yishu</i> 1988.1–2; <i>Dunhuang yuepu jieyi bianzheng</i> (Shanghai Conservatory Press, 2005).</li>
<li>Guan Yewei, “Dunhuang gupu caixiang”, <i>Yinyue yanjiu</i> 1989.2.</li>
<li>Zhuang Yongping, <i>Xinghai yinyue xueyuan xuebao</i> 1990.4; <i>Yinyue yishu</i> 1994.2.</li>
<li>Xi Zhenguan, “Tang Wudai Dunhuang yuepu xin jieyi”, <i>Yinyue yanjiu</i> 1992.4.</li>
<li>Luo Di, <i>Zhongguo yinyuexue</i> 1993.2.</li>
<li>Andrew West and Eiso Chan, “Proposal to encode old Chinese lute notation”, ISO/IEC JTC1/SC2/WG2 N4848 = L2/17-311, 2017.</li>
<li>Clef, notehead and accidental outlines are from the Bravura font (Steinberg, SIL OFL 1.1).</li>
</ul>`;
  $('#scholars').innerHTML = L(zh, en);
}

/* ---------- routing ---------- */
function renderAll() {
  const v = ['signs', 'scores', 'sandbox', 'compare', 'kana', 'scholars'].includes(VIEW()) ? VIEW() : 'signs';
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === v));
  $$('.view').forEach(s => s.hidden = s.id !== 'v-' + v);
  const noBar = ['scholars', 'compare', 'kana'].includes(v);
  $('#bar').hidden = noBar; $('#barnote').hidden = noBar;
  buildBar();
  if (v === 'signs') renderSigns();
  if (v === 'scores') renderScores();
  if (v === 'sandbox') renderSandbox();
  if (v === 'scholars') renderScholars();
  if (v === 'compare') renderCompare();
  if (v === 'kana') renderKana();
}
function init() {
  LANG = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  try { const l = localStorage.getItem('dhpipa-lang'); if (l === 'en' || l === 'zh') LANG = l; } catch (e) { }
  const setLang = (l, save) => {
    LANG = l; const de = document.documentElement; de.dataset.lang = l; de.lang = l === 'zh' ? 'zh-Hant' : 'en';
    document.title = L('敦煌琵琶譜工作臺', 'Dunhuang Pipa Notation Workbench');
    $$('#langseg button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    if (save) { try { localStorage.setItem('dhpipa-lang', l); } catch (e) { } }
  };
  setLang(LANG, false);
  $$('#langseg button').forEach(b => b.onclick = () => { setLang(b.dataset.lang, true); renderAll(); });
  state.tuneId = 't3';
  $('#preset').onchange = e => { if (e.target.value !== 'custom') applyPreset(e.target.value); else state.preset = 'custom'; renderAll(); };
  $('#map').onchange = e => { state.map = e.target.value; state.preset = 'custom'; renderAll(); };
  $('#rhythm').onchange = e => { state.rh = e.target.value; state.preset = 'custom'; renderAll(); };
  $('#ed').onchange = e => { state.ed = e.target.checked; renderAll(); };
  $('#tunrow').addEventListener('change', e => {
    const m = e.target.id.match(/^tu(\d)(\d)$/); if (!m) return;
    const v = e.target.value.trim(), mid = parseNote(v);
    if (mid == null) { e.target.value = state.tun[m[1] - 1][m[2]]; return; }
    state.tun[m[1] - 1][m[2]] = /\d$/.test(v) ? v[0].toUpperCase() + v.slice(1) : sci(mid, /b/.test(v.slice(1)));
    state.preset = 'custom'; renderAll();
  });
  $('#tune').onchange = e => { state.tuneId = e.target.value; stopPlay(); renderAll(); };
  const step = d => { const l = allTunes(), i = l.findIndex(t => t.id === state.tuneId); state.tuneId = l[(i + d + l.length) % l.length].id; stopPlay(); renderAll(); };
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
  $('#stop').onclick = $('#stop2').onclick = () => stopPlay();
  $$('#dirseg button').forEach(b => b.onclick = () => { state.dir = b.dataset.dir; $$('#dirseg button').forEach(x => x.classList.toggle('on', x === b)); renderScores(); });
  $('#sbcode').addEventListener('input', e => { sb.code = e.target.value; drawSandbox(); });
  $('#pin').addEventListener('input', e => { sb.pin = e.target.value; drawPitch(); });
  $$('.markbtns [data-mk]').forEach(b => b.onclick = () => {
    const inp = $('#sbcode'), k = b.dataset.mk; let v = inp.value.replace(/\s+$/, '');
    if (k === 'cl') v = '';
    else if (k === 'bk') v = v.replace(/\s*\S+$/, '');
    else if (k === 's') { sb.pendSmall = true; return; }
    else if (k === '[') v = (v + ' [').trim();
    else if (k === ']') v = v + ']';
    else if (v) v = v + k;
    inp.value = v; sb.code = v; drawSandbox();
  });
  window.addEventListener('hashchange', () => { stopPlay(); renderAll(); });
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(renderAll, 200); });
  renderAll();
}
