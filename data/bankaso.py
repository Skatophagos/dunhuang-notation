# 番假崇: transcriptions of the Sango yōroku (vol. 2, hensōkō-chō, 三手 番叚宗 and its 又彈;
# Kunaichō copy, collated with Fu-931 and Fu-1164) and of the Nangū score, Inzen copy (Fu-1026),
# aligned sign by sign (Needleman–Wunsch).  Writes ../src/bankaso.json for build.py.
#
#   python3 data/bankaso.py            (prints the alignment)
#
# Token syntax: sign, optional ' (back-stroke mark ㇾ), optional (small left-hand sign) or (火 + sign),
# then 由 / 丁; '|' marks a line break in the Kunaichō copy.
import json, os, re
SANGO = {'一':'10','工':'11','凢':'12','フ':'13','斗':'14','し':'20','下':'21','十':'22','乙':'23','コ':'24',
         'ク':'30','七':'31','ヒ':'32','く':'33','之':'34','丄':'40','八':'41','丨':'42','ム':'43','也':'44'}
NANGU = dict(SANGO); NANGU.update({'ス':'21','几':'12'})
FRET = [0,2,3,4,5]; OPEN = [43,45,50,55]   # 返風香調 G2 A2 D3 G3
def pitch(code): return OPEN[int(code[0])-1] + FRET[int(code[1])]
TOK = re.compile(r"^(.)('?)(?:\((火?)(.)\))?(.*)$")
def parse(s, table):
    out, col = [], 1
    for t in s.split():
        if t == '|': col += 1; continue
        m = TOK.match(t); assert m, t
        sg, rb, fire, sm, rest = m.groups()
        assert sg in table, (t, sg)
        d = {'s': sg, 'c': table[sg], 'col': col}
        if rb: d['rb'] = 1
        if sm:
            assert sm in table, (t, sm); d['sm'] = sm; d['smc'] = table[sm]
            if fire: d['fire'] = 1
        for k in rest:
            assert k in '丁由', (t, rest)
        if '由' in rest: d['yu'] = 1
        if '丁' in rest: d['ding'] = 1
        out.append(d)
    return out
SANGO_MAIN = """八' 之 丄 七 丄 ヒ 八 七' コ ク 下 ク 十 七(ク) 下 下'(し) 一 | し 下 十 十'(下) し 十 し 八丁 コ 七 之 下 ム し 下(し) コ |
一 之丁 七 丄 ヒ ヒ'(七) ク ヒ 八 八'(丄) 七 八(丄) ヒ丁 下 下'(し) | 下 十 し 八丁 下 下'(し) 一 し 一 之丁 下' コ ク 下 七 |
く(七) く(七) く 八 也 八 八' ヒ ヒ'(七) ク ヒ ク丁 ヒ 八 八'(丄) 七 | 丄 ヒ丁 下 下'(し) 下 十 し 八丁 下 下'(し) 一 し 一 之由丁 |
七 丄 ヒ ヒ'(七) ク ヒ ク ヒ 八 八'(丄) 七 八(丄) ヒ丁 一 工 | 一 之丁"""
NANGU_MAIN = """八' 之 丄 七 丄 ヒ' 八 七' コ ク ス ク 十' 七 ス' し 一 し ス 十' 十(火七) し 十' し 八丁 |
コ 七 之' ス ム し ス(火し) ク 一 之丁 七 丄 ヒ ヒ'(火七) ク ヒ 八 八'(丄) 七 八(丄) ヒ丁 |
一 し 一 之丁 一 ス' コ ク ス 七 く(火七) く(火七) く 八 也 八 丄 ヒ ヒ(火七) ク ヒ ク丁 |
ヒ 八 八'(火丄) 七 丄 ヒ' ス ス(火し) ス 十 し 八丁 ス ス(火し) 一 し 一 之由丁 七 丄 |
ヒ ヒ(火七) ク ヒ ク ヒ' 八 八(火丄) 七 八(火丄) ヒ'丁 一 工 一 之丁"""
MATAHIKI = """七' コ ク 下 ク 乙(下) 下(し) 一 し 下(し) 下丁 ク 乙(下) | 下(し) 一 し 下(し) 一 之丁 七 八(丄) 七 ヒ し 八丁 也 |
八 八'(丄) ヒ ヒ'(七) ヒ 八 八'(丄) ヒ ヒ'(七) ク ヒ ク ヒ 八 八'(丄) | 七 八(丄) 七 八(丄) 七 ヒ丁 之(ヒ) 之(ヒ) 八 之(ヒ) 一 之丁 |
一 コ 乙(下) 下(し) 一 し 下(し) 下丁 コ 乙(下) 下(し) 一 | 之丁 ム(八) 八(丄) 七 七'(ク) 七(ク) 下 乙(下)丁 下(し) し(下) コ | コ'(下) 下(し) 一 之丁"""
A = parse(SANGO_MAIN, SANGO); B = parse(NANGU_MAIN, NANGU); C = parse(MATAHIKI, SANGO)
# Needleman-Wunsch
def sc(a, b):
    if a['c'] == b['c']: return 3
    if pitch(a['c']) == pitch(b['c']): return 1
    return -2
G = -2
n, m = len(A), len(B)
S = [[0]*(m+1) for _ in range(n+1)]; P = [[None]*(m+1) for _ in range(n+1)]
for i in range(1, n+1): S[i][0] = i*G; P[i][0] = 'u'
for j in range(1, m+1): S[0][j] = j*G; P[0][j] = 'l'
for i in range(1, n+1):
    for j in range(1, m+1):
        opts = [(S[i-1][j-1] + sc(A[i-1], B[j-1]), 'd'), (S[i-1][j] + G, 'u'), (S[i][j-1] + G, 'l')]
        S[i][j], P[i][j] = max(opts)
i, j, al = n, m, []
while i or j:
    p = P[i][j]
    if p == 'd': al.append((A[i-1], B[j-1])); i -= 1; j -= 1
    elif p == 'u': al.append((A[i-1], None)); i -= 1
    else: al.append((None, B[j-1])); j -= 1
al.reverse()
def fmt(t):
    if not t: return '·'
    return t['s'] + ("'" if t.get('rb') else '') + (f"({'火' if t.get('fire') else ''}{t['sm']})" if t.get('sm') else '') + ('由' if t.get('yu') else '') + ('丁' if t.get('ding') else '')
for k, (a, b) in enumerate(al):
    flag = '' if (a and b and a['c'] == b['c']) else ('=' if a and b and pitch(a['c']) == pitch(b['c']) else '*')
    print(k, fmt(a), fmt(b), flag)
def compact(t):
    return None if not t else {k: v for k, v in t.items() if k in ('s', 'c', 'rb', 'sm', 'smc', 'fire', 'yu', 'ding', 'col')}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'bankaso.json')
with open(out, 'w', encoding='utf8') as f:
    json.dump({'al': [[compact(a), compact(b)] for a, b in al], 'mata': [compact(t) for t in C]}, f,
              ensure_ascii=False, separators=(',', ':'))
print(len(A), len(B), len(C))
