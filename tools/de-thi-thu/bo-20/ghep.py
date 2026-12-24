"""Ghép 20 đề (số 2 đến số 21) từ các khuôn: python3 ghep.py  ->  de.json, dịch vào en.json, hình SVG. Chạy lại cho kết quả y hệt (hạt giống cố định)."""
import json, os, random, hashlib, sys, re, glob
import khung, mc1, mc2, tf1, tf2, sa1, sa2
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
N = 20
MC = [(m, 'C%d' % i) for m in (mc1, mc2) for i in range(1, 7)]
TF = [(tf1, 'T1'), (tf1, 'T2'), (tf2, 'T3'), (tf2, 'T4')]
SA = [(sa1, 'S1'), (sa1, 'S2'), (sa1, 'S3'), (sa2, 'S4'), (sa2, 'S5'), (sa2, 'S6')]
O = MC + TF + SA                                            # 22 ô câu của một đề
KH = [[(f, v) for v in range(3 if j < 12 else 2) for f in getattr(m, k)] for j, (m, k) in enumerate(O)]
ten = lambda j, x: O[j][0].__name__ + '.' + x[0].__name__

# ý a) đổi thành ý sai để đáp án đúng sai cân hơn: (khuôn, số) -> các cặp thay trong ý a), bản Việt và bản Anh
SAI = {
    ('ham1', 1): [('3x^{2}+6x-9$', '3x^{2}+6x+9$')], ('ham2', 0): [('x^{2}-2x-3', 'x^{2}-2x+3')], ('ham5', 1): [('$f(0)=0$', '$f(0)=2$')], ('ham6', 1): [('$1{,}2$', '$1{,}5$')],
    ('ham8', 1): [('3t^{2}-12t+9', '3t^{2}-12t')], ('tp1', 0): [('$72$', '$60$')], ('tp6', 0): [('v(t)=3t', 'v(t)=4t')], ('tp10', 0): [(r'\sqrt{x}\,dx', r'x\,dx')],
    ('tp5', 0): [('Hàm số $P(t)$ là một nguyên hàm của hàm số $f(t)=90\\sqrt{t}+200$', 'Hàm số $f(t)=90\\sqrt{t}+200$ là một nguyên hàm của hàm số $P(t)$'), ('The function $P(t)$ is an antiderivative of the function $f(t)=90\\sqrt{t}+200$', 'The function $f(t)=90\\sqrt{t}+200$ is an antiderivative of the function $P(t)$')],
    ('oz1', 0): [('(1;2;-2)', '(1;2;2)')], ('oz9', 1): [(r'\begin{cases}x=-2+2t\\ y=1+t\\ z=4-2t\end{cases}', r'\begin{cases}x=2-2t\\ y=1+t\\ z=-2+4t\end{cases}')], ('oz10', 1): [('(2;-2;1)', '(-2;2;-1)')],
    ('xs3', 0): [('$0{,}45$', '$0{,}55$')], ('xs4', 0): [(r'$\dfrac{2}{3}$', r'$\dfrac{1}{3}$')], ('xs9', 0): [('$36$', '$12$')],
}
# hai khuôn cùng ý tưởng hoặc cùng bối cảnh, không để chung một đề
TRANH = [tuple(x.split('+')) for x in '''tf1.tp4+sa1.tg1 tf1.tp10+sa1.tg2 tf1.tp1+sa1.tg5 tf1.tp2+sa1.tg5 tf1.tp6+sa1.tg5 tf1.tp9+sa1.tg5 tf1.tp3+sa1.tg6 tf1.tp8+sa1.tg10 tf2.oz4+sa2.tk1 tf2.oz5+sa2.tk1
tf2.oz4+sa2.tk2 tf2.oz3+sa2.tk8 tf2.oz5+sa2.tk8 tf2.oz7+sa1.tg3 tf2.oz7+sa2.tk6 tf2.oz8+sa2.tk10 tf2.oz9+sa2.tk3 tf2.oz1+sa2.tk4 tf2.oz1+sa2.tk3 tf2.oz2+sa2.tk4 tf2.oz10+sa2.tk9 tf2.xs1+sa2.ps1 tf2.xs2+sa2.ps1 tf2.xs5+sa2.ps1
tf2.xs6+sa2.ps1 tf2.xs10+sa2.ps1 tf2.xs3+sa2.ps5 tf2.xs4+sa2.ps5 tf2.xs4+sa2.ps2 tf2.xs8+sa2.ps6 tf2.xs8+sa2.ps7 tf2.xs9+sa2.ps2 tf2.xs9+sa2.ps8 tf1.ham10+sa2.th2 tf1.ham6+sa2.th2 tf1.ham7+sa1.tu3 tf1.ham7+sa1.tu7 tf1.tp7+sa1.tu3 tf1.tp8+mc1.dt4 tf1.tp8+mc1.dt6
sa1.tg3+mc1.dt5 sa1.tg2+mc1.dt7 sa1.tg2+sa1.tu2 tf1.ham9+mc1.ct5 sa2.th6+mc2.kh1 sa2.th10+tf1.ham8 sa2.th4+sa1.tu3 sa2.th4+sa1.tu9 sa1.hk7+mc2.kh6 sa1.hk10+mc2.kh6 mc2.kh7+sa2.ps2 mc2.kh5+sa2.ps5 mc2.pl6+mc2.dg7 mc1.mx5+mc1.ct1 mc1.tc7+mc1.ct4 mc1.tc7+mc1.ct2
tf2.oz3+mc2.dg4 tf2.oz3+mc2.dg5 tf2.oz5+mc2.dg5 tf2.oz1+mc2.pl3 tf2.oz1+mc2.pl6 tf2.oz2+mc2.dg1 tf2.oz1+mc2.pl2 sa1.tg8+sa1.tu2 sa1.tg4+mc1.dt4 sa1.tg7+mc1.dt6 sa2.tk4+mc2.dg6 tf1.ham1+mc1.mx1 tf1.ham1+mc1.ct6 tf1.ham2+mc1.tc3 tf1.ham2+mc1.tc6'''.split()]


def xep():
    rd = random.Random(2026); muc = {}
    for j in range(22):
        for f, v in KH[j]: muc[j, f.__name__] = f(0)['levels'] if j < 12 or j > 15 else []
    A = [rd.sample(KH[j], N) for j in range(22)]            # A[j][e]: khuôn của ô j trong đề e
    def phat(e):
        T = {ten(j, A[j][e]) for j in range(22)}; c = 60 * sum(a in T and b in T for a, b in TRANH)
        nb = sum(muc[j, A[j][e][0].__name__] == ['NB'] for j in range(12)); vdc = sum(muc[j, A[j][e][0].__name__] == ['VDC'] for j in range(16, 22))
        return c + 8 * max(0, 5 - nb, nb - 8) ** 2 + 12 * max(0, 2 - vdc, vdc - 3) ** 2
    def chung(e, g): return sum(A[j][e][0] is A[j][g][0] for j in range(22))
    def cap(e, g):
        s = chung(e, g); return max(0, s - 1) ** 2 * 3 + (25 * max(0, s - 2) ** 2) + sum((10 if abs(e - g) < 5 else 0) for j in range(22) if A[j][e][0] is A[j][g][0])
    def tong(es): return sum(phat(e) for e in es) + sum(cap(e, g) for e in es for g in range(N) if g != e and (g not in es or g > e))
    import math as M
    t0 = 40.0
    for i in range(60000):
        t = t0 * (1 - i / 60000) + .3; j = rd.randrange(22); e, g = rd.sample(range(N), 2); c0 = tong((e, g)); A[j][e], A[j][g] = A[j][g], A[j][e]; c1 = tong((e, g))
        if c1 > c0 and rd.random() > M.exp((c0 - c1) / t): A[j][e], A[j][g] = A[j][g], A[j][e]
    mx = max(chung(e, g) for e in range(N) for g in range(e)); print('phạt', [phat(e) for e in range(N)], 'chung nhiều nhất', mx, 'số cặp chung', [sum(chung(e, g) == s for e in range(N) for g in range(e)) for s in range(mx + 1)])
    return A


def main():
    A = xep(); de, dich = [], []
    cu = {i['ma'] for i in json.load(open(os.path.join(R, 'data/library-online.json'), encoding='utf-8')) if '-tot-nghiep-thpt-so-' not in i['slug'] or i['ma'] == 'rhfugs'}
    for i in glob.glob(os.path.join(R, 'data/*.json')): cu |= set(re.findall(r'"(?:ma|code)": ?"([a-z0-9]{6})"', open(i, encoding='utf-8').read()))
    hinh = {}
    for e in range(N):
        so = e + 2; rd = random.Random(so * 7919); Q = []
        ch = list('ABCD' * 3)
        while any(ch[i] == ch[i+1] == ch[i+2] for i in range(10)) or ch == list('ABCD' * 3): rd.shuffle(ch)
        phan = [[], [], []]
        for j in range(22):
            f, v = A[j][e]; khung.HINH.clear(); q = f(v); q['khuon'] = ten(j, A[j][e]) + '.%d' % v
            if (f.__name__, v) in SAI and j in (12, 13, 14, 15):
                assert q['answer'][0] == 'T'; vi, en = q['opts'][0]; v2, e2 = vi, en
                for a, b in SAI[f.__name__, v]: v2, e2 = v2.replace(a, b), e2.replace(a, b)
                assert v2 != vi and e2 != en, f.__name__; q['opts'][0] = (v2, e2); q['answer'] = 'F' + q['answer'][1:]; assert q['svi'].startswith('a) Đúng. ') and q['sen'].startswith('a) True. '); q['svi'] = 'a) Sai. ' + q['svi'][9:]; q['sen'] = 'a) False. ' + q['sen'][9:]
            tx = q['vi'] + q['svi'] + ''.join(o[0] for o in q['opts'])
            for t, h in khung.HINH.items():
                if t in tx: hinh[t] = h[0]
            for t in re.findall(r'dt-[0-9a-f]{10}\.svg', tx): assert t in hinh, t
            phan[0 if j < 12 else 1 if j < 16 else 2].append(q)
        phan[0].sort(key=lambda q: q['levels'] != ['NB']); phan[2].sort(key=lambda q: q['levels'] != ['VD'])
        for i, q in enumerate(phan[0]):
            o = q['opts'][1:]; rd.shuffle(o); k = 'ABCD'.index(ch[i]); o.insert(k, q['opts'][0])
            if r'{n_{1}}' in str(q['opts'][0][0]): o = [tuple(re.sub(r'n_\{\d\}', 'n_{%d}' % (z + 1), t) for t in x) for z, x in enumerate(o)]; assert 'n_{' not in q['svi']   # đánh số lại theo thứ tự A–D
            q['opts'] = o; q['answer'] = ch[i]; assert len({x[0] for x in o}) == 4 == len({x[1] for x in o}), q['khuon']
        for r, P in zip(('I', 'II', 'III'), phan):
            for i, q in enumerate(P):
                Q.append(dict(sourceNumber='%s.%d' % (r, i + 1), type=q['type'], lesson=q['lesson'], skill=q['skill'][0], levels=q['levels'], prompt=q['vi'], options=[o[0] for o in q['opts']], answer=q['answer'], solution=q['svi']))
                dich.append(dict(so=so, cau=Q[-1]['sourceNumber'], khuon=q['khuon'], skill=q['skill'], prompt=(q['vi'], q['en']), options=q['opts'], solution=(q['svi'], q['sen']), giatri=q.get('giatri')))
        n = 0
        while True:
            m = ''.join('abcdefghijklmnopqrstuvwxyz234567'[b % 32] for b in hashlib.sha256(b'de-thi-thu-%d-%d' % (so, n)).digest()[:6]); n += 1
            if m not in cu: break
        cu.add(m)
        mau = next(i for i in json.load(open(os.path.join(R, 'data/library-online.json'), encoding='utf-8')) if i['ma'] == 'rhfugs')
        de.append(dict(ma=m, ngay_dang='2026-12-24', lop=12, loai='de-luyen', slug='de-thi-thu-tot-nghiep-thpt-so-%d-toan-12' % so, tieu_de='Đề thi thử tốt nghiệp THPT số %d · Toán 12' % so, phut=90, nguon=mau['nguon'], nguon_chan_trang='Lemonmath', questions=Q))
    import tempfile
    T = sys.argv[1]; os.makedirs(T + '/hinh', exist_ok=True)
    json.dump(de, open(T + '/de.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); json.dump(dich, open(T + '/dich.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for t, s in hinh.items(): open(T + '/hinh/' + t, 'w', encoding='utf-8').write(s)
    print('đề', len(de), 'câu', sum(len(x['questions']) for x in de), 'hình', len(hinh))
    P = [q['prompt'] for x in de for q in x['questions']]; print('đề bài trùng', len(P) - len(set(P)))
    for x in de: print(x['ma'], x['tieu_de'][27:33], ''.join(q['answer'] for q in x['questions'][:12]), ' '.join(q['answer'] for q in x['questions'][12:]), 'NB', sum(q['levels'] == ['NB'] for q in x['questions'][:12]), 'VDC', sum(q['levels'] == ['VDC'] for q in x['questions']))
main()
