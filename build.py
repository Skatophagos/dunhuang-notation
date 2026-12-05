"""Assemble index.html (one self-contained file) from src/ and data/.

    python3 build.py

Everything the page needs (styles, scripts, sign data, transcriptions,
the two BnF manuscript details and the Bravura glyph outlines) is inlined,
so the output can be opened from disk or put on any static host.
"""
import base64, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
DATA = os.path.join(ROOT, 'data')
sys.path.insert(0, DATA)
from chen_freq import freq, ROWS  # Chen Yingshi 2005, tables 4-6: sign frequency per tune

def src(name):
    return os.path.join(SRC, name)

def read(path):
    with open(path, encoding='utf8') as f:
        return f.read()

glyphs = json.load(open(src('glyphs.json'), encoding='utf8'))
music = json.load(open(os.path.join(DATA, 'music_glyphs.json'), encoding='utf8'))  # Bravura (SIL OFL 1.1) outlines
music = {k: {'d': v['d'], 'w': v['w']} for k, v in music.items()}

titles = ['品弄', '〔品〕弄', '傾盃樂', '又慢曲子', '又曲子', '急曲子', '又曲子', '又慢曲子', '急曲子', '又慢曲子',
          '〔佚名〕', '傾盃樂', '又慢曲子西江月', '又慢曲子', '慢曲子心事子', '又慢曲子伊州', '又急曲子', '水鼓子', '急胡相問', '長沙女引',
          '〔佚名〕', '撒金砂', '營富', '伊州', '水鼓子']
titles_en = ['Pǐnnòng (tuning piece)', '[Pǐn]nòng (tuning piece)', 'Qīngbēi yuè', 'Yòu màn qǔzi', 'Yòu qǔzi', 'Jí qǔzi', 'Yòu qǔzi', 'Yòu màn qǔzi', 'Jí qǔzi', 'Yòu màn qǔzi',
             '[untitled]', 'Qīngbēi yuè', 'Yòu màn qǔzi Xījiāng yuè', 'Yòu màn qǔzi', 'Màn qǔzi Xīnshìzǐ', 'Yòu màn qǔzi Yīzhōu', 'Yòu jí qǔzi', 'Shuǐgǔzǐ', 'Jí Hú xiāngwèn', 'Chángshānǚ yǐn',
             '[untitled]', 'Sǎjīnshā', 'Yíngfù', 'Yīzhōu', 'Shuǐgǔzǐ']
beat = {11: '4', 6: '5/6'}
for t in (4, 5, 7, 9, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24, 25):
    beat[t] = '6'
for t in (3, 8, 10, 12, 20, 21):
    beat[t] = '8'

rows = {}
for line in open(os.path.join(DATA, 'p3808_rows.txt'), encoding='utf8'):
    m = re.match(r'T(\d+) R(\d+): (.*)', line.strip())
    if m:
        rows.setdefault(int(m.group(1)), []).append(m.group(3))

tunes = []
for t in range(1, 26):
    g = 1 if t <= 10 else (2 if t <= 20 else 3)
    tunes.append({'n': t, 'g': g, 'zh': titles[t - 1], 'en': titles_en[t - 1], 'beat': beat.get(t, ''),
                  'tok': ' '.join(rows[t]) if t in rows else '',
                  'freq': [freq(t)[k] for k in ROWS]})

data = {'glyphs': glyphs, 'music': music, 'tunes': tunes, 'rows': ROWS}
# manuscript details (Gallica / BnF) as data URIs
data['imgs'] = {f: 'data:image/jpeg;base64,' + base64.b64encode(open(os.path.join(DATA, 'img', f), 'rb').read()).decode()
                for f in ('p3719.jpg', 'p3539.jpg')}
data['p39'] = json.load(open(src('p3539_crops.json'), encoding='utf8'))  # sign crops from P.3539 (BnF), as data URIs
data['bk'] = json.load(open(src('bankaso.json'), encoding='utf8'))       # 番假崇: Sango yōroku vs Nangū Inzen copy (data/bankaso.py)

html = read(src('template.html'))
css = read(src('style.css'))
js = read(src('app.js')) + '\n' + read(src('bankaso.js')) + '\n' + read(src('compare.js'))
html = (html.replace('/*__CSS__*/', css)
            .replace('/*__DATA__*/', 'const DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';')
            .replace('/*__JS__*/', js))
out = os.path.join(ROOT, 'index.html')
with open(out, 'w', encoding='utf8') as f:
    f.write(html)
print('built', out, len(html.encode('utf8')), 'bytes;', sum(1 for t in tunes if t['tok']), 'tunes')
