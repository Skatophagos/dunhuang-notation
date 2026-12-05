
/* ====================================================================
   Across the sources: Tenpyō, five-string, Dunhuang and later Japanese
   forms (Hayashi 1964, table 1; Hayashi 1965, tables 1–2)
   ==================================================================== */
const P20 = ['10', '11', '12', '13', '14', '20', '21', '22', '23', '24', '30', '31', '32', '33', '34', '40', '41', '42', '43', '44'];
const P5 = ['50', '51', '52', '53', '54'];
const SRC = [
  { id: 'kosho', zh: '古笙竽管墨書', en: 'Ink names on Shōsōin shō and u pipes', dzh: '奈良時代，正倉院南倉', den: 'Nara period, Shōsōin South Repository' },
  { id: 'tenpyo', zh: '天平琵琶譜', en: 'Tenpyō biwa score', dzh: '約 747 年，正倉院文書', den: 'c. 747, Shōsōin documents' },
  { id: 'dunhuang', zh: '敦煌琵琶譜', en: 'Dunhuang scores', dzh: 'P.3808，933 年以前', den: 'P.3808, before 933' },
  { id: 'gogen', zh: '五絃譜', en: 'Five-string score', dzh: '底本約 773，陽明文庫藏平安寫本', den: 'source c. 773, Heian copy in the Yōmei Bunko' },
  { id: 'nangu1', zh: '南宮琵琶譜', en: 'Nangū biwa-fu', dzh: '921 年撰，伏見宮舊藏甲本', den: 'compiled 921, ex-Fushimi-no-miya copy A' },
  { id: 'nangu2', zh: '南宮琵琶譜院禪本', en: 'Nangū biwa-fu, Inzen copy', dzh: '識語治曆五年（1069）', den: 'colophon dated 1069' },
  { id: 'kintai', zh: '近體琵琶譜', en: 'Later biwa notation', dzh: '《三五要錄》（12 世紀）以降', den: 'from the Sango yōroku (12th c.) on' },
  { id: 'kintaisho', zh: '近體笙譜', en: 'Later shō notation', dzh: '笙的管名', den: 'shō pipe names' }
];
const FORMS = {
  kosho: { 10: '一', 11: 'ユ', 12: '几', 20: 'ㄥ', 21: 'ス', 22: '十', 23: 'て', 24: 'レ', 30: 'リ', 31: '七', 32: 'ヒ', 33: 'く', 34: '‿', 40: '丄', 41: '八', 43: 'ム', 44: 'ヤ' },
  tenpyo: { 10: '一', 12: '几', 14: 'ㄐ', 20: 'ㄥ', 21: 'ス', 22: '十', 24: 'レ', 30: 'リ', 31: '七', 32: 'ヒ', 40: '丄', 41: '八', 43: 'ム', 44: 'ヤ' },
  dunhuang: { 10: '一', 11: 'ユ', 12: '几', 13: 'フ', 14: 'ㄐ', 20: 'ㄥ', 21: 'ス', 22: '十', 23: 'て', 24: 'レ', 30: 'ク', 31: '七', 32: 'ヒ', 33: 'く', 34: 'ミ', 40: '丄', 41: '八', 42: '丨', 43: 'ム', 44: 'ヤ' },
  gogen: { 10: '一', 11: '工', 12: '几', 13: 'フ', 14: 'ㄐ', 20: 'ㄥ', 21: 'ス', 22: '十', 24: 'レ', 30: 'ク', 31: '七', 33: 'し', 34: 'ミ', 40: '丄', 41: '八', 42: '丨', 44: 'ヤ', 50: '子', 51: '九', 52: '中', 53: '四', 54: '五' },
  nangu1: { 10: '一', 11: '工', 12: '几', 13: '了', 14: '斗', 20: 'し', 21: '下', 22: '十', 23: '乙', 24: 'レ', 30: '〃', 31: '七', 32: 'ヒ', 33: 'く', 34: '之', 40: '丄', 41: '八', 42: '丨', 43: 'ム', 44: '也' },
  nangu2: { 10: '一', 11: '工', 12: '几', 13: 'フ', 14: '斗', 20: 'し', 21: 'ス', 22: '十', 23: '乙', 24: 'レ／コ', 30: '〃', 31: '七', 32: 'ヒ', 33: 'く', 34: '之／ミ', 40: '丄', 41: '八', 42: '丨', 43: 'ム', 44: 'ヤ／也' },
  kintai: { 10: '一', 11: '工', 12: '凢', 13: 'フ', 14: '斗', 20: 'し', 21: '下', 22: '十', 23: '乙', 24: 'コ', 30: 'ク', 31: '七', 32: 'ヒ', 33: 'く', 34: '之', 40: '丄', 41: '八', 42: '丨', 43: 'ム', 44: '也' },
  kintaisho: { 10: '一', 11: '工', 12: '凢', 13: '毛', 20: '乙', 21: '下', 22: '十', 23: '美', 24: '乞', 30: '行', 31: '七', 32: '比', 33: 'く', 40: '上', 41: '八', 42: 'ト', 43: '千', 44: '也' }
};
// variant forms written beside the main one
const ALSO = { 'gogen:42': '小', 'gogen:52': '口' };
const CELLNOTE = {
  'kosho:34': ['林表作一短弧筆。', 'A short curved stroke in Hayashi’s table.'],
  'kosho:33': ['「之」之省筆，林表作く形。', 'Abbreviated 之, drawn as く by Hayashi.'],
  'dunhuang:33': ['「之」之省筆，林表作く形；本工作臺據 P.3808 作 z 形。', 'Abbreviated 之, drawn as く by Hayashi; this workbench draws the P.3808 form, closer to z.'],
  'dunhuang:34': ['「之」的草體，林謙三稱作「ミ」。', 'Cursive 之, which Hayashi calls ミ.'],
  'gogen:14': ['林 1964 表 1 此處畫作上下兩疊的變體，1965 表 1 作 ㄐ。', 'Hayashi’s 1964 table draws a doubled variant here; his 1965 table has ㄐ.'],
  'gogen:33': ['林表作し形。', 'Drawn as し by Hayashi.'],
  'gogen:34': ['「之」的草體。', 'Cursive 之.'],
  'gogen:42': ['另見異體「小」；林謙三曾考慮「小」為「八」的別體，譯譜取「丨」說。', 'Also written 小, which Hayashi once considered a form of 八; his transcription takes it as 丨.'],
  'gogen:52': ['另見異體「口」。', 'Also written 口.'],
  'nangu1:13': ['林表作「了」形。', 'Drawn like 了 by Hayashi.'],
  'nangu1:30': ['林表作兩短筆。', 'Two short strokes in Hayashi’s table.'],
  'nangu2:30': ['林表作兩短筆。', 'Two short strokes in Hayashi’s table.'],
  'nangu2:21': ['林表作古體ス；趙維平表此處作「下」。', 'Hayashi has the old form ス here; Zhao Weiping’s table has 下.'],
  'nangu2:24': ['院禪本並見レ、ㄹ形、コ三體，可見由レ變コ的過程（林 1964）。', 'The Inzen copy has three forms, レ, an ㄹ-like form and コ, showing how レ turned into コ (Hayashi 1964).'],
  'nangu2:34': ['院禪本「之」「ミ」並見。', 'The Inzen copy has both 之 and ミ.'],
  'nangu2:44': ['院禪本「ヤ」「也」並見。', 'The Inzen copy has both ヤ and 也.'],
  'kintai:34': ['「之」的變體。', 'A variant of 之.']
};
const cmp = { order: 'string', tun: 'ichi', sel: null };
const posName = p => (p[0] === '5' ? 'V' : ROMAN[+p[0]]) + '-' + p[1];

function compareTable() {
  const cols = cmp.order === 'string'
    ? [...P20, ...P5]
    : [0, 1, 2, 3, 4].flatMap(f => [1, 2, 3, 4].map(s => '' + s + f)).concat(P5);
  const groups = cmp.order === 'string'
    ? [['I', 5], ['II', 5], ['III', 5], ['IV', 5], ['V', 5]].map(([r, n], i) => [L(['一', '二', '三', '四', '五'][i] + '弦', 'String ' + r), n])
    : [0, 1, 2, 3, 4].map(f => [L(FING.zh[f] + '四聲', FING.en[f]), 4]).concat([[L('五弦（五絃譜）', 'String V (five-string)'), 5]]);
  const sub = c => cmp.order === 'string' ? (c[1] === '0' ? L('散', 'o') : c[1]) : (c[0] === '5' ? (c[1] === '0' ? L('散', 'o') : c[1]) : ROMAN[+c[0]]);
  let h = `<table class="cmp"><thead><tr><th rowspan="2" class="src">${L('來源', 'Source')}</th>${groups.map(([t, n]) => `<th colspan="${n}" class="grp">${t}</th>`).join('')}</tr><tr>${cols.map(c => `<th class="ps">${sub(c)}</th>`).join('')}</tr></thead><tbody>`;
  h += `<tr class="ref"><th class="src">${L('本工作臺字形', 'Glyphs used here')}<span class="ct">${L('據 P.3808 重繪', 'redrawn after P.3808')}</span></th>${cols.map(c => `<td>${c[0] === '5' ? '' : gl(c)}</td>`).join('')}</tr>`;
  for (const s of SRC) {
    h += `<tr><th class="src">${L(s.zh, s.en)}<span class="ct">${L(s.dzh, s.den)}</span></th>`;
    for (const c of cols) {
      const f = FORMS[s.id][c], ref = FORMS.dunhuang[c], key = s.id + ':' + c, note = CELLNOTE[key], also = ALSO[key];
      if (!f) { h += `<td class="nil" title="${esc(L('此源不見', 'not attested in this source'))}">·</td>`; continue; }
      const chg = ref && f !== ref && s.id !== 'dunhuang';
      h += `<td class="${chg ? 'chg' : ''}${note ? ' nt' : ''}" title="${esc(posName(c) + (note ? ' · ' + L(note[0], note[1]) : ''))}">${esc(f)}${also ? `<small>${esc(also)}</small>` : ''}</td>`;
    }
    h += `</tr>`;
  }
  return h + `</tbody></table>`;
}

const GOGEN_TUN = [
  { id: 'ichi', zh: '一越調', en: 'Ichikotsu-chō', t: ['D2', 'A2', 'D3', 'E3', 'A3'] },
  { id: 'tai', zh: '大食調、盤涉調', en: 'Taishiki-chō, Banshiki-chō', t: ['E2', 'B2', 'D3', 'F#3', 'A3'] },
  { id: 'hyo', zh: '平調', en: 'Hyōjō', t: ['E2', 'B2', 'D3', 'E3', 'A3'] },
  { id: 'ou', zh: '黃鐘調、黃鐘角', en: 'Ōshiki-chō, Ōshiki-kaku', t: ['E2', 'A2', 'C3', 'E3', 'G3'] }
];
const V_SIGN = { 50: '子', 51: '九', 52: '中', 53: '四', 54: '五' };
const GOGEN_UNUSED = new Set(['23', '32', '43']);
function gogenBoard() {
  const tu = GOGEN_TUN.find(x => x.id === cmp.tun), tm = tu.t.map(parseNote);
  const X = [58, 150, 222, 294, 366], Y = [40, 88, 136, 184, 232];
  let s = `<svg viewBox="0 0 420 284" width="420" height="284" role="img" aria-label="${esc(L('五弦琵琶指板', 'five-string fretboard'))}">`;
  s += `<rect x="96" y="16" width="304" height="240" rx="6" fill="none" stroke="var(--rule)"/>`;
  [114, 186, 258, 330].forEach((fx, i) => { s += `<rect x="${fx - 3}" y="18" width="6" height="236" fill="var(--rule)"/><text x="${fx}" y="276" text-anchor="middle" font-size="10" fill="var(--muted)">${L('第' + '一二三四'[i] + '相', 'fret ' + (i + 1))}</text>`; });
  s += `<rect x="92" y="16" width="5" height="240" fill="var(--ink)"/>`;
  Y.forEach((y, i) => { s += `<line x1="20" x2="400" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="${2.8 - i * 0.45}"/><text x="4" y="${y - 20}" font-size="10" fill="var(--muted)">${['I', 'II', 'III', 'IV', 'V'][i]} ${helm(tm[i])}</text>`; });
  for (let st = 1; st <= 5; st++) for (let f = 0; f < 5; f++) {
    const code = '' + st + f, m = tm[st - 1] + FRET[f], off = GOGEN_UNUSED.has(code);
    const inner = st === 5
      ? `<text x="${X[f]}" y="${Y[4] + 7}" text-anchor="middle" font-size="19" font-family="var(--display)" fill="var(--ink)">${V_SIGN[code]}</text>`
      : `<svg class="gl" x="${X[f] - 12}" y="${Y[st - 1] - 12}" width="24" height="24" viewBox="0 0 100 100"><use href="#g${code}"/></svg>`;
    s += `<g class="pos ${cmp.sel === code ? 'hit' : ''}" data-c="${code}" tabindex="0" role="button" aria-label="${posName(code)} ${sci(m)}" opacity="${off ? 0.4 : 1}"><circle cx="${X[f]}" cy="${Y[st - 1]}" r="18" fill="var(--panel)" stroke="var(--ink)" stroke-width="1" ${off ? 'stroke-dasharray="3 3"' : ''}/>${inner}</g>`;
  }
  return s + `</svg>`;
}
function gogenInfo() {
  const c = cmp.sel; if (!c) return `<span class="hint">${L('點任一音位試聽。', 'Click a position to hear it.')}</span>`;
  const tu = GOGEN_TUN.find(x => x.id === cmp.tun), m = parseNote(tu.t[+c[0] - 1]) + FRET[+c[1]];
  const name = c[0] === '5' ? V_SIGN[c] : FORMS.gogen[c] || FORMS.dunhuang[c];
  const extra = ALSO['gogen:' + c] ? L('，另作「' + ALSO['gogen:' + c] + '」', '; also written ' + ALSO['gogen:' + c]) : '';
  const off = GOGEN_UNUSED.has(c) ? L('（五絃譜現存各曲未用）', ' (not used in the surviving pieces)') : '';
  return `<b>${posName(c)}</b>　${L('五絃譜寫作', 'written')} <b class="big">${esc(name)}</b>${extra}${off}　<b>${helm(m)}</b> = ${sci(m)}`;
}

const MARKS = [
  ['口', ['拍號；林謙三：曲有拍子者每拍記於譜字右', 'beat mark; Hayashi: placed beside the sign at each beat of a metred piece'], ['', '', '✓', '', ''], ['後世以「百」記太鼓拍子', 'later replaced by 百 for the drum beat']],
  ['、', ['譜字右點；林謙三據南宮譜案譜法定為返撥', 'dot to the right of a sign; Hayashi, from the Nangū instructions, reads it as a back-stroke'], ['✓', '✓', '✓', '✓', ''], ['南宮譜只見於甲本；其後由返撥符取代', 'in the Nangū score only in copy A; later replaced by the back-stroke sign']],
  ['丁', ['彈停', 'pause'], ['✓', '✓', '✓', '✓', '✓'], ['', '']],
  ['火', ['火急，兩字合一拍', 'hurry: two signs to one beat'], ['✓', '✓', '✓', '✓', '✓'], ['', '']],
  ['同', ['反復：「同」「同同」「同同同」', 'repeat: 同, 同同, 同同同'], ['', '✓', '', '', ''], ['後世漸少用，改用「返付」', 'gives way to 返付 later']],
  ['住 王 今 合', ['反復、終止處的標記', 'marks for repeats and stopping points'], ['', '', '✓', '', ''], ['後世以「返付」標記', 'later written 返付']],
  ['了 由', ['了：彈了；由：一種左手技法', '了: end of playing; 由: a left-hand technique'], ['', '', '', '✓', ''], ['', '']],
  ['引', ['延引', 'prolong'], ['', '', '', '', '✓'], ['', '']]
];
function marksTable() {
  const heads = [['天平', 'Tenpyō'], ['五絃', 'Five-string'], ['敦煌', 'Dunhuang'], ['南宮', 'Nangū'], ['三五要錄', 'Sango yōroku']];
  return `<table class="mk2"><thead><tr><th>${L('記號', 'Mark')}</th><th>${L('意義（林謙三 1964）', 'Meaning (Hayashi 1964)')}</th>${heads.map(h => `<th class="c">${L(h[0], h[1])}</th>`).join('')}<th>${L('後來', 'Later')}</th></tr></thead><tbody>${MARKS.map(([m, d, p, n]) => `<tr><th class="mkc">${m}</th><td>${L(d[0], d[1])}</td>${p.map(x => `<td class="c">${x}</td>`).join('')}<td>${L(n[0], n[1])}</td></tr>`).join('')}</tbody></table>`;
}

function renderCompare() {
  segFrom($('#cmporder'), [['string', '依弦排列（林謙三）', 'by string (Hayashi)'], ['finger', '依指位排列（趙維平）', 'by finger (Zhao)']], cmp.order, v => { cmp.order = v; renderCompare(); });
  $('#cmptable').innerHTML = compareTable();
  segFrom($('#gtun'), GOGEN_TUN.map(t => [t.id, t.zh + '（' + t.t.map(n => helm(parseNote(n))).join(' ') + '）', t.en + ' (' + t.t.map(n => helm(parseNote(n))).join(' ') + ')']), cmp.tun, v => { cmp.tun = v; renderCompare(); });
  $('#gogenboard').innerHTML = gogenBoard();
  $('#gogeninfo').innerHTML = gogenInfo();
  $$('#gogenboard .pos').forEach(p => {
    const go = () => { cmp.sel = p.dataset.c; if (ensureAC()) { const tu = GOGEN_TUN.find(x => x.id === cmp.tun); pluck(parseNote(tu.t[+cmp.sel[0] - 1]) + FRET[+cmp.sel[1]], AC.currentTime + 0.02, 1.2, 0.3); } renderCompare(); };
    p.onclick = go; p.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  });
  $('#marks2').innerHTML = marksTable();
  $('#cmpsrc').innerHTML = srcList(['lin64', 'lin65', 'zhao']);
  renderBankaso();
}
function segFrom(el, opts, cur, cb) {
  el.innerHTML = opts.map(([v, zh, en]) => `<button type="button" data-v="${v}" class="${v === cur ? 'on' : ''}">${L(zh, en)}</button>`).join('');
  $$('button', el).forEach(b => b.onclick = () => cb(b.dataset.v));
}

/* ====================================================================
   Signs and katakana
   ==================================================================== */
// k: look-alike kana [kana, source character, 'k' katakana | 'h' hiragana]
// rel: 'char' the sign is that very character | 'same' same source character | 'maybe' | 'diff' later Japanese forms differ | 'none'
const KANA = [
  { p: '10', k: [], rel: 'none' },
  { p: '11', sh: ['ユ'], k: [['ユ', '由', 'k']], rel: 'diff', cite: ['cao', 'zhihu'], n: ['五絃譜、南宮譜以後琵琶、笙都寫作「工」；片假名ユ出自「由」。', 'From the five-string score and the Nangū score on, both biwa and shō write 工; katakana ユ comes from 由.'] },
  { p: '12', k: [], rel: 'none' },
  { p: '13', sh: ['フ'], k: [['フ', '不', 'k']], rel: 'diff', cite: ['zhihu'], n: ['後世琵琶仍作フ，笙作「毛」；片假名フ出自「不」。', 'Later biwa notation keeps フ, the shō writes 毛; katakana フ comes from 不.'] },
  { p: '14', k: [], rel: 'none', n: ['後世作「斗」。林謙三：古體看似「斗」的草書，故轉為「斗」。', 'Later written 斗; Hayashi thinks the old form was taken for a cursive 斗.'] },
  { p: '20', sh: ['し'], k: [['し', '之', 'h', 'later']], rel: 'diff', later: 1, n: ['唐譜作ㄥ，與假名不像；南宮譜以後寫成し，形同平假名し（出自「之」），但讀作「乙」，笙譜即寫「乙」。', 'The Tang form ㄥ resembles no kana; from the Nangū score on it is written し, like hiragana し (from 之), but it is read 乙, as the shō writes it.'] },
  { p: '21', sh: ['ス'], k: [['ス', '須', 'k']], rel: 'diff', cite: ['cao', 'zhihu'], n: ['南宮譜以後作「下」，笙譜同。林謙三認為ス本來不是「下」，「下」是轉訛。片假名ス出自「須」。', 'Written 下 from the Nangū score on, as in shō notation; Hayashi holds that ス was not originally 下. Katakana ス comes from 須.'] },
  { p: '22', k: [], rel: 'none' },
  { p: '23', sh: ['て'], k: [['て', '天', 'h'], ['テ', '天', 'k', 'x']], rel: 'diff', cite: ['cao'], n: ['南宮譜以後作「乙」，笙譜作「美」；平假名て、片假名テ都出自「天」。曹定云所舉為平假名て。', 'Written 乙 from the Nangū score on, 美 in shō notation; hiragana て and katakana テ both come from 天. Cao Dingyun’s example is the hiragana.'] },
  { p: '24', sh: ['レ', 'コ'], k: [['レ', '礼', 'k'], ['コ', '己', 'k', 'later']], rel: 'diff', cite: ['zhihu'], n: ['唐譜作レ，院禪本兼有レ、ㄹ形、コ，近體作コ，笙譜作「乞」。片假名レ出自「礼」，コ出自「己」：同一譜字前後像兩個不同的假名。', 'レ in the Tang scores; レ, an ㄹ-like form and コ in the Inzen copy; コ later; 乞 in shō notation. Katakana レ comes from 礼 and コ from 己: one sign resembles two different kana at different dates.'] },
  { p: '30', sh: ['リ', 'ク'], k: [['リ', '利', 'k', 'tenpyo'], ['ク', '久', 'k']], rel: 'diff', cite: ['zhihu'], n: ['天平譜與古笙墨書作リ，敦煌、五絃作ク，南宮譜作兩短筆，近體又作ク；笙譜作「行」。', 'リ in the Tenpyō score and the old pipe inscriptions, ク in Dunhuang and the five-string score, two short strokes in the Nangū score, ク again later; 行 in shō notation.'] },
  { p: '31', sh: ['七'], k: [['セ', '世', 'k']], rel: 'diff', cite: ['zhihu'], n: ['譜字本身就是「七」；與セ只是筆形相近。', 'The sign is simply the character 七; it only looks like セ.'] },
  { p: '32', sh: ['ヒ'], k: [['ヒ', '比', 'k']], rel: 'maybe', cite: ['cao', 'zhihu'], n: ['笙譜此字作「比」，正是片假名ヒ的字源。若琵琶的ヒ也是「比」之省，就與片假名同出一字；但唐代文獻沒有說明這個字的來歷。', 'Shō notation writes this sign 比, the very character katakana ヒ comes from. If the lute sign is also short for 比, the two share a source; no Tang text says where the sign comes from.'] },
  { p: '33', sh: ['く'], k: [['く', '久', 'h', 'lin'], ['マ', '末', 'k', 'wc']], rel: 'diff', cite: ['zhihu'], n: ['一般認為此字是「之」的省筆。林謙三畫作く形；West 與 Chan 的規範字形近マ，本工作臺的字形近 z。形近哪個假名，取決於採用哪一種規範寫法。', 'Usually taken as an abbreviated 之. Hayashi draws it as く; West and Chan normalise it close to マ; the glyph here is closer to z. Which kana it resembles depends on the normalisation chosen.'] },
  { p: '34', sh: ['ミ'], k: [['ミ', '三', 'k', 'lin']], rel: 'diff', n: ['唐譜作「之」的草體，林謙三稱作「ミ」，又說也可讀成「三」；南宮譜以後明寫「之」。片假名ミ出自「三」，平假名し則出自「之」。', 'In the Tang scores a cursive 之, which Hayashi calls ミ and says could also be read as 三; written plainly 之 from the Nangū score on. Katakana ミ comes from 三; hiragana し comes from 之.'] },
  { p: '40', k: [], rel: 'none', n: ['「丄」是古文「上」，笙譜即寫「上」。', '丄 is an old form of 上, which is what shō notation writes.'] },
  { p: '41', sh: ['八'], k: [['ハ', '八', 'k']], rel: 'char', cite: ['cao'], n: ['譜字就是「八」，片假名ハ也出自「八」。', 'The sign is the character 八, and katakana ハ also comes from 八.'] },
  { p: '42', sh: ['丨'], k: [['ト', '止', 'k']], rel: 'unk', cite: ['cao'], n: ['丨後面帶「、」時形似ト；近體笙譜此位寫作ト。片假名ト出自「止」。曹定云未說明他的「ト」對應哪個譜字。', 'Followed by the 、 mark, 丨 looks like ト, and later shō notation writes ト here. Katakana ト comes from 止. Cao Dingyun does not say which sign his ト is.'] },
  { p: '43', sh: ['ム'], k: [['ム', '牟', 'k']], rel: 'diff', cite: ['zhihu'], n: ['後世琵琶仍作ム，笙譜作「千」；片假名ム出自「牟」。', 'Later biwa notation keeps ム, the shō writes 千; katakana ム comes from 牟.'] },
  { p: '44', sh: ['ヤ'], k: [['ヤ', '也', 'k']], rel: 'same', n: ['林謙三：ヤ是「也」的草體；南宮譜以後即寫「也」，笙譜同。片假名ヤ也出自「也」：兩者同出一字，省法也相同。', 'Hayashi: ヤ is a cursive 也, and from the Nangū score on it is written 也, as in shō notation. Katakana ヤ also comes from 也: same character, same abbreviation.'] },
  { p: '52', alt: '口', k: [['ロ', '呂', 'k']], rel: 'diff', cite: ['zhihu'], n: ['五絃譜第五弦第二相作「中」，又作「口」（「中」去中豎）；片假名ロ出自「呂」。', 'On the five-string lute, string V fret 2 is 中, also written 口 (中 without its stroke); katakana ロ comes from 呂.'] },
  { p: '50', k: [], rel: 'none', n: ['五絃第五弦散聲，作「子」。', 'Open string V of the five-string lute, written 子.'] },
  { p: '51', k: [], rel: 'none' }, { p: '53', k: [], rel: 'none' }, { p: '54', k: [], rel: 'none' }
];
const REL = {
  char: ['本為同一字', 'the same character', 'ok'],
  same: ['與假名同出一字', 'same source character', 'ok'],
  maybe: ['可能同出一字', 'possibly the same source', 'mid'],
  diff: ['背後的漢字不同', 'different characters behind them', 'no'],
  unk: ['未見同出一字的證據', 'no evidence of a shared source', 'no'],
  none: ['', '', '']
};
const CITE = { cao: ['曹定云 2007', 'Cao 2007'], zhihu: ['知乎', 'Zhihu'] };
const ATT = [['kosho', '古笙', 'Pipes'], ['tenpyo', '天平', 'Tenpyō'], ['gogen', '五絃', 'Five-str.'], ['dunhuang', '敦煌', 'Dunhuang']];
const UNCERTAIN39 = new Set(['32', '33', '14']);
const kv = { only: true, overlay: false };

function kanaRow(e) {
  const p = e.p, five = p[0] === '5';
  const has = id => { const f = FORMS[id][p]; return !!f && (!e.sh || e.sh.includes(f)); };
  const lateHas = ['nangu1', 'nangu2', 'kintai'].some(id => (FORMS[id][p] || '').split('／').some(f => f && (!e.sh || e.sh.includes(f))));
  const att = ATT.map(([id, zh, en]) => `<span class="att ${has(id) ? 'y' : ''}" title="${esc(L(SRC.find(s => s.id === id).zh, SRC.find(s => s.id === id).en) + (FORMS[id][p] ? ' · ' + FORMS[id][p] : ''))}">${L(zh, en)}</span>`).join('')
    + `<span class="att late ${lateHas ? 'y' : ''}" title="${esc(L('南宮琵琶譜、院禪本或近體琵琶譜', 'Nangū score, Inzen copy or later biwa notation'))}">${L('日本後世', 'later Japan')}</span>`;
  const glyph = five ? `<span class="tx">${esc(V_SIGN[p])}${e.alt ? `<small>${esc(e.alt)}</small>` : ''}</span>` : gl(p);
  const crop = !five && DATA.p39 && DATA.p39[p] ? `<figure class="crop"><img src="${DATA.p39[p]}" alt="P.3539 ${posName(p)}">${UNCERTAIN39.has(p) ? '<span class="q" title="' + esc(L('筆跡淡或殘，對應待核', 'faint or damaged; identification to be checked')) + '">?</span>' : ''}</figure>` : '<span class="nil">·</span>';
  const VS = { later: ['比的是日本後世字形', 'compared with the later Japanese form'], tenpyo: ['比的是天平譜字形', 'compared with the Tenpyō form'], lin: ['比的是林謙三所畫字形', 'compared with Hayashi’s drawing'], wc: ['比的是 West、Chan 的規範字形', 'compared with West and Chan’s normalised form'] };
  const kana = e.k.length ? e.k.map(([k, src, t, vs]) => {
    const ov = kv.overlay && !five && !vs ? `<span class="ov"><span class="kk">${k}</span>${gl(p)}</span>` : `<span class="kk1">${k}</span>`;
    return `<span class="kpair">${ov}<span class="ksrc">${t === 'h' ? L('平假名', 'hiragana') : L('片假名', 'katakana')} ← <b>${src}</b>${VS[vs] ? `<br><i>${L(VS[vs][0], VS[vs][1])}</i>` : ''}</span></span>`;
  }).join('') : '<span class="nil">—</span>';
  const later = `${esc(FORMS.kintai[p] || '·')}<span class="ct">${L('笙', 'shō')} ${esc(FORMS.kintaisho[p] || '·')}</span>`;
  const r = REL[e.rel];
  const cites = (e.cite || []).map(c => `<span class="cite">${L(CITE[c][0], CITE[c][1])}</span>`).join(' ');
  return `<tr class="${e.k.length ? '' : 'dim'}"><th>${posName(p)}</th><td class="gcell">${glyph}</td><td class="gcell">${crop}</td><td class="attc">${five ? `<span class="att y">${L('五絃', 'Five-str.')}</span>` : att}</td><td>${kana}</td><td class="gcell later">${five ? '·' : later}</td><td>${r[0] ? `<span class="rel ${r[2]}">${L(r[0], r[1])}</span>` : ''}${e.n ? `<p class="kn">${L(e.n[0], e.n[1])}</p>` : ''}${cites ? `<p class="kc">${L('舉例者：', 'Cited by: ')}${cites}</p>` : ''}</td></tr>`;
}
const TIMELINE = [
  ['奈良時代', 'Nara period', '正倉院南倉笙、竽管上的墨書管名，用的是ユ、ス、レ、リ、ヒ、ム、ヤ等古體譜字。', 'Ink pipe names on the Shōsōin shō and u use the old forms ユ ス レ リ ヒ ム ヤ.', 'lin64', 'm'],
  ['約 747', 'c. 747', '天平琵琶譜寫在天平十九年七月廿七日寫經料紙納受帳的紙背，用十四個譜字。', 'The Tenpyō score, on the back of a scriptorium account dated 747, uses fourteen signs.', 'lin64', 'm'],
  ['755', '755', '新羅〈華嚴經寫經造成記〉：石塚晴通指出其中訓讀用的口訣省體與片假名字源相同，甚至有同樣的省體。', 'Silla Avataṃsaka copying record: Ishizuka notes that its abbreviated glossing characters share sources with katakana, some with identical forms.', 'ish13', 'k'],
  ['773', '773', '五絃譜底本傳來（〈夜半樂〉末記「丑年閏十一月廿九日石大娘」）。', 'Source of the five-string score (note after Yahanraku dated 773).', 'lin64', 'm'],
  ['783、788', '783, 788', '《華嚴刊定記》卷五：現存最早的日本訓讀資料，只有句讀和語序符號。', 'Kegon kanjōki, vol. 5: the earliest surviving Japanese glosses, with punctuation and word-order marks only.', 'ish13', 'k'],
  ['9 世紀初', 'early 9th c.', '通說：片假名與ヲコト點由奈良僧人在訓點中創出；小林芳規據角筆資料指出早期ヲコト點與新羅點吐相近。', 'Usual view: katakana and okototen were devised by Nara monks for glossing; Kobayashi, from stylus glosses, finds the early okototen close to Silla glossing marks.', 'kob10', 'k'],
  ['838', '838', '藤原貞敏在揚州從廉承武受琵琶諸調子品。', 'Fujiwara no Sadatoshi receives tunings and preludes from Lian Chengwu at Yangzhou.', 'lin64', 'm'],
  ['921', '921', '南宮琵琶譜：日本人自撰，譜字開始變形（ス→下、ㄐ→斗、ヤ→也）。', 'Nangū biwa-fu, compiled in Japan; the signs begin to change (ス→下, ㄐ→斗, ヤ→也).', 'lin64', 'm'],
  ['933 年前', 'before 933', '敦煌 P.3808 樂譜抄成。', 'The Dunhuang scores in P.3808 are copied.', 'lin64', 'm'],
  ['12 世紀', '12th c.', '《三五要錄》：近體譜字定型。', 'Sango yōroku: the later forms are fixed.', 'lin64', 'm'],
  ['2007', '2007', '曹定云提出假名源自盛唐樂譜，舉て、ス、ヒ、ト、ハ、ユ六字。', 'Cao Dingyun proposes that kana derive from Tang scores, citing て ス ヒ ト ハ ユ.', 'cao07', 'c']
];
const SOURCES2 = {
  lin64: ['林謙三〈琵琶譜新考——特にその記譜法・奏法の変遷について〉，《奈良学芸大学紀要 人文・社会科学》12（1964），頁 70–85，表 1 見頁 73。', 'Hayashi Kenzō, “Biwa-fu shinkō”, Nara Gakugei Daigaku kiyō, Humanities 12 (1964): 70–85; table 1 on p. 73.', 'https://nara-edu.repo.nii.ac.jp/records/8668'],
  lin65: ['林謙三〈全訳五絃譜〉，《奈良学芸大学紀要 人文・社会科学》13（1965），頁 59–76，表 1、2 見頁 61–62。', 'Hayashi Kenzō, “Zen’yaku Gogen-fu” (Unabridged translation of the score of Go-gen), Nara Gakugei Daigaku kiyō, Humanities 13 (1965): 59–76; tables 1–2 on pp. 61–62.', 'https://nara-edu.repo.nii.ac.jp/records/8646'],
  zhao: ['趙維平〈唐代琵琶譜東流日本的歷史演變〉，表 1（網絡轉載本）。', 'Zhao Weiping, “Tangdai pipa pu dongliu Riben de lishi yanbian”, table 1 (online reprint).', 'https://www.sohu.com/a/736726335_121124015'],
  ish05: ['石塚晴通〈敦煌的加點本〉，石塚晴通編《敦煌學·日本學——石塚晴通教授退職紀念論文集》，上海辭書出版社，2005。', 'Ishizuka Harumichi, “Dunhuang de jiadian ben”, in Dunhuang xue · Riben xue (Festschrift), Shanghai: Cishu, 2005.', ''],
  ish13: ['石塚晴通〈有關中國周邊諸民族的漢文訓讀〉，石塚晴通編、唐煒譯《敦煌學·日本學續編》，上海辭書出版社，2013，頁 61–66。', 'Ishizuka Harumichi, “Youguan Zhongguo zhoubian zhu minzu de Hanwen xundu”, in Dunhuang xue · Riben xue xubian, tr. Tang Wei, Shanghai: Cishu, 2013, 61–66.', ''],
  kob10: ['小林芳規〈日本のヲコト点の起源と古代韓国語の点吐との関係〉，《汲古》57（2010），頁 1–12。', 'Kobayashi Yoshinori, “Nihon no okototen no kigen to kodai Kankokugo no tento to no kankei”, Kyūko 57 (2010): 1–12.', 'https://hiroshima.repo.nii.ac.jp/records/2009236'],
  cao07: ['〈學者提出日語假名源自中國盛唐樂譜〉，光明網，2007 年 1 月 3 日。', '“Scholar proposes that Japanese kana derive from High Tang scores”, Guangming Online, 3 January 2007.', 'https://www.gmw.cn/01ds/2007-01/03/content_530291.htm'],
  yan21: ['嚴薇〈《三五要錄》三種抄本研考〉，2021（維普轉載本）。', 'Yan Wei, “Sanwu yaolu san zhong chaoben yankao”, 2021 (online reprint).', 'https://m.fx361.com/news/2021/0527/11708946.html'],
  kokusho: ['國書數據庫《三五要録》條（各本著錄）。本頁錄文據宮內廳書陵部藏三本卷二：宮內廳本（函架 207，卷二有觀應二年 1351 識語）、伏見宮本（伏-931，鎌倉寫）、伏-1164（正平二十年 1365 寫）；南宮譜據書陵部藏院禪本（伏-1026）。影像版權屬書陵部，本頁只收錄文。', 'Kokusho database entry for the Sango yōroku. Transcriptions here follow vol. 2 in three Shoryōbu copies: the Kunaichō copy (case 207; vol. 2 has a colophon of 1351), the Fushimi copy (Fu-931, Kamakura period) and Fu-1164 (copied 1365); the Nangū score follows the Inzen copy (Fu-1026). The images are the Shoryōbu’s; only transcriptions are given here.', 'https://kokusho.nijl.ac.jp/work/209030'],
  minpaku: ['國立民族學博物館音響資料目錄 P25595 A02：芝祐靖復曲〈番假崇〉，調絃第一弦平調、第二弦黃鐘、第三弦平調、第四弦雙調。', 'Minpaku sound archive P25595 A02: Shiba Sukeyasu’s reconstruction of Bankasō, strings tuned to hyōjō, ōshiki, hyōjō, sōjō.', 'https://htq-fs.minpaku.ac.jp/trackInfo/P25595A02'],
  nelson: ['Nelson 2018 所列古調絃，轉引自 Early Chinese Music 部落格「quxiang pipa」條。', 'Historical tunings listed by Nelson (2018), as cited in the Early Chinese Music blog, “quxiang pipa”.', 'https://earlychinesemusic.blogspot.com/2021/03/musical-instrument-quxiang-pipa.html'],
  he83: ['何昌林〈天平琵琶譜之考、解、譯〉，《音樂研究》1983 年第 3 期。', 'He Changlin, “Tianping pipa pu zhi kao, jie, yi”, Yinyue yanjiu 1983/3.', ''],
  zhihu: ['知乎問題 36142790 下各回答（網上說法）。', 'Answers to Zhihu question 36142790 (popular discussion).', 'https://www.zhihu.com/question/36142790/answer/2452149945']
};
function srcList(keys) {
  return `<ol class="srcs">${keys.map(k => { const s = SOURCES2[k]; return `<li id="src-${k}">${L(s[0], s[1])}${s[2] ? ` <a href="${s[2]}" target="_blank" rel="noopener">${esc(s[2].replace(/^https?:\/\//, '').slice(0, 48))}</a>` : ''}</li>`; }).join('')}</ol>`;
}
function renderKana() {
  segFrom($('#kanaonly'), [['1', '只看形近者', 'Look-alikes only'], ['0', '全部譜字', 'All signs']], kv.only ? '1' : '0', v => { kv.only = v === '1'; renderKana(); });
  $('#kanaov').checked = kv.overlay;
  $('#kanaov').onchange = e => { kv.overlay = e.target.checked; renderKana(); };
  const rows = KANA.filter(e => !kv.only || e.k.length);
  $('#kanatable').innerHTML = `<table class="kana"><thead><tr><th>${L('音位', 'Pos.')}</th><th>${L('本工作臺字形', 'Glyph here')}</th><th>${L('P.3539 手跡', 'P.3539 hand')}</th><th>${L('此形見於', 'This shape in')}<span class="ct">${L('唐代來源', 'Tang sources')}</span></th><th>${L('形近假名（字源）', 'Look-alike kana (source)')}</th><th>${L('日本後世', 'Later Japan')}<span class="ct">${L('琵琶／笙', 'biwa / shō')}</span></th><th>${L('字源關係與說明', 'Source relation and notes')}</th></tr></thead><tbody>${rows.map(kanaRow).join('')}</tbody></table>`;
  const ok = KANA.filter(e => e.rel === 'char' || e.rel === 'same').length, mb = KANA.filter(e => e.rel === 'maybe').length, lk = KANA.filter(e => e.k.length).length;
  $('#kanasum').innerHTML = L(`表中 ${lk} 個譜字有形近的假名。與假名出自同一個字的只有 ${ok} 個（八→ハ、也→ヤ），可能出自同一個字的有 ${mb} 個（ヒ，笙譜作「比」）。其餘的，日本後世琵琶譜或笙譜多把它寫成另一個字（如ス作「下」，而片假名ス出自「須」）；有的只是在某一種規範字形下才像（如 III-3）。`, `${lk} signs in the table have a look-alike kana. Only ${ok} come from the same character as their kana (八→ハ, 也→ヤ), and ${mb} possibly does (ヒ, which shō notation writes 比). For most of the rest, later Japanese biwa or shō notation writes the sign as a different character (ス as 下, while katakana ス comes from 須); some look like a kana only in one particular normalisation (III-3).`);
  $('#timeline').innerHTML = `<ol class="tl">${TIMELINE.map(([yz, ye, tz, te, src, kind]) => `<li class="${kind}"><span class="yr">${L(yz, ye)}</span><span class="tx">${L(tz, te)} <a href="#src-${src}" class="sref">[${src}]</a></span></li>`).join('')}</ol>`;
  $('#kanasrc').innerHTML = srcList(['lin64', 'lin65', 'zhao', 'ish05', 'ish13', 'kob10', 'cao07', 'zhihu']);
}

init();
