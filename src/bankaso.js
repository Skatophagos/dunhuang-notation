/* ====================================================================
   番假崇: Sango yōroku (three copies) against the Nangū Inzen copy
   transcriptions only; the Shoryōbu images are not reproduced
   ==================================================================== */
const BK = DATA.bk;
const BK_OPEN = ['G2', 'A2', 'D3', 'G3'];               // 返風香調, relative tuning from the Sango yōroku vol. 2 rubric
const BK_SIGNS = { 10: '一', 11: '工', 12: '凢', 13: 'フ', 14: '斗', 20: 'し', 21: '下', 22: '十', 23: '乙', 24: 'コ', 30: 'ク', 31: '七', 32: 'ヒ', 33: 'く', 34: '之', 40: '丄', 41: '八', 42: '丨', 43: 'ム', 44: '也' };
const bkPitch = c => parseNote(BK_OPEN[+c[0] - 1]) + FRET[+c[1]];
const bkName = m => helm(m, ((m % 12) + 12) % 12 === 10);   // B♭ rather than A♯; C♯ and F♯ stay sharp
const bkv = { tempo: 120 };
// notes keyed to slot indices (0-based); shown 1-based
const BK_NOTES = [
  { k: [14, 15], zh: '三五「下 下ㇾ（小し）」，院禪本作「スㇾ し」：三五的左手小字し，院禪本寫成大字。', en: 'Sango 下 下ㇾ(small し), Inzen スㇾ し: the Sango yōroku’s small left-hand し is a full-size sign in the Inzen copy.' },
  { k: [20], zh: '院禪本「十（火七）」，三五作「十ㇾ（小下）」。院禪本此處「火」後小字確作「七」，與他處「ヒ（火七）」「く（火七）」同形；照錄，存疑。', en: 'Inzen 十(火七) against Sango 十ㇾ(small 下). The small sign after 火 in the Inzen copy is clearly 七, as in ヒ(火七) and く(火七) elsewhere; transcribed as it stands, doubtful.' },
  { k: [32], zh: '三五「コ」（二弦第四相），院禪本「ク」（三弦散聲）。卷二返風香調自注「以ク合コ同音」，兩字同音，只是換弦。宮內廳本旁注「ココㇾ」。', en: 'Sango コ (II-4), Inzen ク (III-0). The tuning rubric in vol. 2 says 以ク合コ同音: the two signs give the same pitch on different strings. Marginal note in the Kunaichō copy: ココㇾ.' },
  { k: [33, 34], zh: '三五旁注：「一之丁　一說」。', en: 'Sango margin: 一之丁 一說.' },
  { k: [46, 47, 48, 49, 50, 51, 52, 53], zh: '三五旁注：「一說：下以下八撥不彈之」。從此「下」數起正好八撥，院禪本恰好沒有這八撥。院禪本傳的就是三五所記的這個「一說」。', en: 'Sango margin: 一說 下以下八撥不彈之, “one view: from this 下, eight strokes are not played”. Counting from 下 gives exactly eight strokes, and the Inzen copy lacks exactly these eight. The Inzen copy transmits this “one view”.' },
  { k: [58], zh: '院禪本多一「一」。', en: 'The Inzen copy has an extra 一.' },
  { k: [59, 60, 61, 62, 63], zh: '宮內廳本旁注小字「下」及「ク千　西譜」。', en: 'Kunaichō copy, small marginal 下 and ク千 西譜.' },
  { k: [68], zh: '三五旁注：「也ㇾ　師說」。', en: 'Sango margin: 也ㇾ 師說.' },
  { k: [70], zh: '宮內廳本作「八ㇾ」，伏見宮本、伏 1164 作「八ㇾ（小丄）」；院禪本作大字「丄」。', en: 'Kunaichō copy 八ㇾ; Fushimi copy and Fu-1164 八ㇾ(small 丄); the Inzen copy has a full-size 丄.' },
  { k: [74, 75], zh: '三五旁注：「一說无此ヒク丁」。', en: 'Sango margin: 一說无此ヒク丁 (one view lacks ヒ ク 丁).' },
  { k: [80, 81], zh: '三五旁注：「ヒ七ヒ丁　師說」。', en: 'Sango margin: ヒ七ヒ丁 師說.' },
  { k: [83], zh: '三五旁注：「下乚　一說」。', en: 'Sango margin: 下乚 一說.' },
  { k: [100, 101], zh: '三五旁注：「一說无此クヒ」。院禪本有此二字。', en: 'Sango margin: 一說无此クヒ (one view lacks ク ヒ). The Inzen copy has them.' },
  { k: [106], zh: '三五旁注：「ヒ七ヒ丁　師說」。', en: 'Sango margin: ヒ七ヒ丁 師說.' },
  { k: [109, 110], zh: '三五旁注：「師說緩彈」。', en: 'Sango margin: 師說緩彈 (the master’s view: play slowly).' }
];
const BK_MNOTES = [
  { k: [12, 13], zh: '宮內廳本作「ク 乙 ／ 下 下（小し）」，旁有淡墨「乙下」；伏見宮本、伏 1164 作「乙（小下） 下（小し）」，今從後者。', en: 'The Kunaichō copy has ク 乙 / 下 下(small し) with a light-ink 乙下 beside; the Fushimi copy and Fu-1164 read 乙(small 下) 下(small し), followed here.' },
  { k: [43, 44], zh: '宮內廳本第二組「七 八（小丄）」左側各有「×」；伏 1164 無。', en: 'In the Kunaichō copy the second 七 八(small 丄) each carry an × on the left; Fu-1164 has none.' },
  { k: [60], zh: '旁注：「師說无此丁」。', en: 'Margin: 師說无此丁 (the master’s view lacks this 丁).' },
  { k: [61], zh: '旁注：「クㇾ　師說」。', en: 'Margin: クㇾ 師說.' }
];
function bkSignHTML(t) {
  if (!t) return '<span class="gap">—</span>';
  return `<span class="bs">${esc(t.s)}${t.rb ? '<i class="rb" title="返撥">ㇾ</i>' : ''}</span>${t.sm ? `<span class="bsm">${t.fire ? '<i>火</i>' : ''}${esc(t.sm)}</span>` : ''}${t.yu ? '<i class="bkmk">由</i>' : ''}${t.ding ? '<i class="bkmk">丁</i>' : ''}`;
}
function bkPitchHTML(t) {
  if (!t) return '';
  return bkName(bkPitch(t.c)) + (t.smc ? `<span class="psm">${bkName(bkPitch(t.smc))}</span>` : '');
}
function bkClass(a, b) {
  if (!a || !b) return 'gp';
  if (a.c === b.c) return (a.smc || '') === (b.smc || '') && !!a.rb === !!b.rb ? 'sm' : 'or';
  return bkPitch(a.c) === bkPitch(b.c) ? 'eq' : 'df';
}
function bkNoteIndex(list) { const m = {}; list.forEach((n, i) => n.k.forEach(k => (m[k] = m[k] || []).push(i + 1))); return m; }
function bkGrid() {
  const ni = bkNoteIndex(BK_NOTES), om = new Set(BK_NOTES[4].k);
  let col = 0, s = '';
  BK.al.forEach(([a, b], k) => {
    if (a && a.col !== col) { col = a.col; s += `<span class="bkcol" title="${L('宮內廳本第 ' + col + ' 行', 'Kunaichō copy, line ' + col)}">${col}</span>`; }
    s += `<div class="bkc ${bkClass(a, b)}${om.has(k) ? ' om' : ''}" data-k="${k}"><span class="no">${k + 1}${ni[k] ? `<sup>${ni[k].map(n => `<a href="#bkn${n}">${n}</a>`).join(',')}</sup>` : ''}</span>`
      + `<span class="r" id="bka${k}">${bkSignHTML(a)}</span><span class="p">${bkPitchHTML(a)}</span>`
      + `<span class="r" id="bkb${k}">${bkSignHTML(b)}</span><span class="p">${bkPitchHTML(b)}</span></div>`;
  });
  return s;
}
function bkMata() {
  const ni = bkNoteIndex(BK_MNOTES); let col = 0, s = '';
  BK.mata.forEach((t, k) => {
    if (t.col !== col) { col = t.col; s += `<span class="bkcol">${col}</span>`; }
    s += `<div class="bkc one${ni[k] ? ' nt' : ''}"><span class="no">${k + 1}${ni[k] ? `<sup>${ni[k].map(n => `<a href="#bkm${n}">${String.fromCharCode(96 + n)}</a>`).join(',')}</sup>` : ''}</span><span class="r" id="bkm${k}x">${bkSignHTML(t)}</span><span class="p">${bkPitchHTML(t)}</span></div>`;
  });
  return s;
}
function bkTuning() {
  const head = [0, 1, 2, 3, 4].map(f => `<th>${f ? L(['', '一', '二', '三', '四'][f] + '相', 'fret ' + f) : L('散聲', 'open')}</th>`).join('');
  const rows = [1, 2, 3, 4].map(s => `<tr><th>${L(['', '一', '二', '三', '四'][s] + '弦', 'String ' + ROMAN[s])}</th>${[0, 1, 2, 3, 4].map(f => { const c = '' + s + f; return `<td><b>${BK_SIGNS[c]}</b> ${bkName(bkPitch(c))}</td>`; }).join('')}</tr>`).join('');
  return `<table class="bktun"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table>`;
}
function bkStats() {
  const n = { sm: 0, or: 0, eq: 0, df: 0, gp: 0 };
  BK.al.forEach(([a, b]) => n[bkClass(a, b)]++);
  return L(`共 ${BK.al.length} 格：音位全同 ${n.sm}，音位同而裝飾（小字或返撥）不同 ${n.or}，換弦同音 ${n.eq}，音不同 ${n.df}，一方缺 ${n.gp}。`,
    `${BK.al.length} slots: identical ${n.sm}; same position, different ornament (small sign or back-stroke) ${n.or}; same pitch on another string ${n.eq}; different pitch ${n.df}; missing on one side ${n.gp}.`);
}
function bkNotesHTML(list, pre, letters) {
  return `<ol class="bkn${letters ? ' alpha' : ''}">${list.map((n, i) => `<li id="${pre}${i + 1}"><span class="at">${letters ? '' : '§'}${n.k.length > 1 ? (n.k[0] + 1) + '–' + (n.k[n.k.length - 1] + 1) : n.k[0] + 1}</span> ${L(n.zh, n.en)}</li>`).join('')}</ol>`;
}
// sequence for playback: [{m, sm, ding, el}]
function bkSeq(which) {
  if (which === 'mata') return BK.mata.map((t, k) => ({ t, el: 'bkm' + k + 'x' }));
  return BK.al.map(([a, b], k) => ({ t: which === 'a' ? a : b, el: (which === 'a' ? 'bka' : 'bkb') + k })).filter(x => x.t);
}
function bkPlay(which) {
  stopPlay(); if (!ensureAC()) return;
  const beat = 60 / (+bkv.tempo || 120); let t = AC.currentTime + 0.08; const marks = [];
  for (const { t: tok, el } of bkSeq(which)) {
    const main = tok.smc ? 0.62 * beat : beat;
    pluck(bkPitch(tok.c), t, main); marks.push([t, el]); t += main;
    if (tok.smc) { pluck(bkPitch(tok.smc), t, 0.38 * beat, 0.16); t += 0.38 * beat; }
    if (tok.ding) t += 0.5 * beat;
  }
  let i = 0; const root = $('#bk');
  playing = setInterval(() => {
    const now = AC.currentTime;
    while (i < marks.length && marks[i][0] <= now + 0.02) {
      $$('.now', root).forEach(e => e.classList.remove('now'));
      const el = document.getElementById(marks[i][1]);
      if (el) { el.parentNode.classList.add('now'); if (i % 10 === 0 && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      i++;
    }
    if (now > t + 0.6) { clearInterval(playing); playing = null; $$('.now', root).forEach(e => e.classList.remove('now')); }
  }, 30);
}
function renderBankaso() {
  if (!$('#bkgrid')) return;
  $('#bktun').innerHTML = bkTuning();
  $('#bkstats').textContent = bkStats();
  $('#bkgrid').innerHTML = bkGrid();
  $('#bknotes').innerHTML = bkNotesHTML(BK_NOTES, 'bkn');
  $('#bkmata').innerHTML = bkMata();
  $('#bkmnotes').innerHTML = bkNotesHTML(BK_MNOTES, 'bkm', true);
  $('#bksrc').innerHTML = srcList(['lin64', 'yan21', 'kokusho', 'nelson', 'minpaku', 'he83']);
  $('#bkplaya').onclick = () => bkPlay('a');
  $('#bkplayb').onclick = () => bkPlay('b');
  $('#bkplaym').onclick = () => bkPlay('mata');
  $$('#bk .bkstop').forEach(b => b.onclick = () => stopPlay());
  const tp = $('#bktempo'); tp.value = bkv.tempo; tp.onchange = () => { bkv.tempo = Math.min(240, Math.max(40, +tp.value || 120)); tp.value = bkv.tempo; };
  $$('#bkgrid .bkc').forEach(c => c.onclick = e => {
    if (e.target.closest('a')) return;
    const [a, b] = BK.al[+c.dataset.k]; if (!ensureAC()) return;
    const t0 = AC.currentTime + 0.02;
    if (a) pluck(bkPitch(a.c), t0, 0.8, 0.26);
    if (b && (!a || b.c !== a.c)) pluck(bkPitch(b.c), t0 + 0.45, 0.8, 0.26);
  });
}
