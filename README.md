# 敦煌琵琶譜工作臺 · Dunhuang Pipa Notation Workbench

![The twenty signs of the Dunhuang pipa notation on four strings and four frets](dunhuang-notation-card.png)

A bilingual (繁體中文 / English) workbench for the Tang–Five Dynasties pipa tablature from Dunhuang: P.3808, P.3719 and P.3539. It shows the signs, their string-and-fret positions, how the major decipherments differ, and how the same set of signs runs through the Japanese sources.

## Use

`index.html` is the whole tool in one file: styles, scripts, data, glyph outlines and the two manuscript details are all inlined. Open it in a browser, or put it on any static host (Neocities, GitHub Pages…). No network access is needed. The page switches between Chinese and English, and defaults to the browser language.

## What is in it

- **Signs & lute** (譜字與琵琶): the four-string, four-fret lute; the twenty signs and their positions; auxiliary marks and terms; the twenty signs as listed in P.3539, with crops from the manuscript.
- **The three scores** (三卷樂譜): the tablature of the 25 pieces in P.3808, plus P.3719 and P.3539. Each piece is transcribed to staff notation from the reading, tuning, sign positions and rhythm model chosen in the settings bar, with playback.
- **Sandbox** (沙盒): signs → staff, and pitches → signs.
- **Across the sources** (傳本對照):
  - The Tenpyō score, the five-string score and the Dunhuang scores share one set of signs. Sign forms are compared across eight sources (after Hayashi 1964, table 1).
  - The five-string lute and its tunings, and the marks used in each score.
  - **Bankasō** (番假崇): the *Sango yōroku* version (vol. 2, hensōkō-chō, 三手 番叚宗, with its 又彈) aligned sign by sign with the Inzen copy of the Nangū score, with notes on the marginal variants. These are transcriptions only. The Shoryōbu images are not reproduced.
- **Signs & katakana** (譜字與片假名): sign-by-sign look-alikes, a timeline, and a check of a claim attributed to Ishizuka Harumichi.
- **Scholars & sources** (各家與出處): Hayashi Kenzō, Ye Dong, He Changlin, Xi Zhenguan, Chen Yingshi and others, with references.

## Caveats

- The P.3808 tablature is read from the signs printed above the staff in chapter 8 of Chen Yingshi, 《敦煌樂譜解譯辨證》 (2005), including his emendations. It is not a fresh reading of the manuscript. Check the book and the BnF originals before citing.
- The Bankasō transcriptions are a first reading from the Shoryōbu images and have not been checked by a second reader. Small marginal signs and back-stroke dots are the most likely places for error.
- Rhythm in playback is a model, not a claim about how the pieces were performed.

## Build

`index.html` is generated. To change the page, edit `src/` or `data/` and run:

```
python3 build.py
```

| Path | Contents |
|---|---|
| `src/template.html`, `src/style.css` | page and styles |
| `src/app.js`, `src/compare.js`, `src/bankaso.js` | main views; source comparison and katakana; Bankasō panel |
| `src/glyphs.json` | outlines of the tablature signs |
| `src/p3539_crops.json` | sign crops from P.3539 (data URIs) |
| `src/bankaso.json` | output of `data/bankaso.py` |
| `data/p3808_rows.txt` | P.3808 tablature, piece by piece and line by line |
| `data/chen_freq.py` | sign frequencies per piece (Chen 2005, tables 4–6) |
| `data/bankaso.py` | Bankasō transcriptions and their alignment; writes `src/bankaso.json` |
| `data/music_glyphs.json` | staff-notation glyph outlines from Bravura |
| `data/img/` | P.3719 and P.3539 details |

## Credits

- Manuscript images: Source gallica.bnf.fr / Bibliothèque nationale de France, Pelliot chinois 3539 and 3719.
- Staff-notation glyphs: Bravura font (Steinberg), SIL Open Font License 1.1.
- Scholarship: see the Scholars & sources view and the source lists in each panel.

---

## 中文簡介

本工作臺整理敦煌琵琶譜三卷（P.3808、P.3719、P.3539），包括四弦四相的譜字與音位、各家解譯的異同、譜字轉五線譜與音高轉譜字，並與天平琵琶譜、五絃譜、南宮譜、《三五要錄》及片假名對照。`index.html` 是單一檔案，下載後用瀏覽器開啟即可，也可以直接放上 Neocities 等靜態網站。

P.3808 的譜字據陳應時《敦煌樂譜解譯辨證》（2005）第 8 章所錄，並非原卷直接錄文。番假崇各本為初步錄文，書陵部影像不收。引用前請回查原書與原件。
