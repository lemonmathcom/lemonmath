# Bộ soạn theo khuôn: mỗi khuôn một hàm nhận câu c, trả (G, loi, macdinh)
import json,re,math,sys
from fractions import Fraction as F
C=json.load(open('/home/claude/work/tay/cau.json',encoding='utf8'))
def S(x):
    if isinstance(x,F) and x.denominator!=1: return ('-' if x<0 else '')+r'\dfrac{%s}{%s}'%(S(abs(x.numerator)),S(x.denominator))
    if isinstance(x,float) and abs(x-round(x))>1e-9: return ('%.6g'%x).replace('.','{,}')
    x=int(round(x)); s=str(abs(x))
    if len(s)>3: s=re.sub(r'(?<=\d)(?=(\d{3})+$)',r'\\,',s)
    return ('-' if x<0 else '')+s
def P(x): return '('+S(x)+')' if x<0 else S(x)
def L(a,v='x'): return v if a==0 else f'{v}-{S(a)}' if a>0 else f'{v}+{S(-a)}'      # v - a
def Kf(e): return re.sub(r'\s','',str(e))
class Cau:
    def __init__(s,ma):
        d=C[ma]; s.ma=ma; s.q=d['q']; s.e=d['e']; s.o=d['o']; s.k=d['k']; s.key=d['key']
        s.n=[int(x) for x in re.findall(r'-?\d+',re.sub(r'\\,','',s.q))]; s.v=[val(x) for x in s.o]; s.ans=s.v['ABCD'.index(s.k)]
    def E(s,rx): m=re.search(rx,s.e); assert m,(s.ma,rx,s.e); return [int(x.replace('+','').replace('\\,','').replace(' ','').strip('()')) for x in m.groups()]
    def Q(s,rx): m=re.search(rx,s.q); assert m,(s.ma,rx,s.q); return [int(x.replace('+','').replace('\\,','').replace(' ','').strip('()')) for x in m.groups()]
def val(o):
    t=o.replace('\\,','').replace('{,}','.').replace(' ','')
    m=re.match(r'^(-?)\\[dt]?frac\{?(-?\d+)\}?\{?(\d+)\}?$',t)
    if m: return F(int(m[2]),int(m[3]))*(-1 if m[1] else 1)
    m=re.match(r'^(-?\d+(?:\.\d+)?)',t)
    return float(m[1]) if m and '.' in m[1] else int(m[1]) if m else None
KH=[]
def K(pre,rx):
    def w(f): KH.append((pre,re.compile(rx),f)); return f
    return w
def eq(a,b):
    try: return abs(float(a)-float(b))<1e-9
    except Exception: return a==b
def ev(e):
    e=str(e).replace('^','**').replace('sqrt','math.sqrt'); e=re.sub(r'\bC\(',r'math.comb(',e); e=re.sub(r'\bA\(',r'math.perm(',e); e=re.sub(r'\bP\(',r'math.factorial(',e)
    return eval(e)
def chay(pre,ra,noi=True):
    out=[]; thieu=[]
    for ma in C:
        if not ma.startswith(pre+'-T-'): continue
        c=Cau(ma)
        for p,rx,f in KH:
            if p==pre and rx.search(c.q): break
        else: thieu.append((ma,'KHÔNG KHUÔN')); continue
        r=f(c); G,loi=r[0],r[1]; md=r[2] if len(r)>2 else None
        if len(r)>3 and not eq(r[3],c.ans): thieu.append((ma,f'ĐÁP SỐ tính {r[3]} web {c.ans}')); continue
        b=[f'=== {ma}',f'DAPAN: {c.k}']+[f'G{i+1}: {g}' for i,g in enumerate(G)]
        for i,L_ in enumerate('ABCD'):
            if L_==c.k: continue
            v=c.v[i]; t=None
            for e,tx in loi:
                if e is None: continue
                x=ev(e) if isinstance(e,str) else e
                if eq(x,v): t=(tx,Kf(e) if isinstance(e,str) else Kf(e)); break
            if t is None and md:
                x=md(v); t=(x,'-') if x else None
            if t is None: thieu.append((ma,f'{L_} {c.o[i]} | đáp {c.ans} | {c.q[:90]}')); t=('CHUA CO','-')
            b+= [f'{L_}: {t[0]}',f'KIEM {L_}: {t[1]}']
        out.append('\n'.join(b+['GHICHU: -']))
    open(ra,'w',encoding='utf8').write('\n'.join(out)+'\n')
    if noi:
        print(len(out),'câu soạn; thiếu',len(thieu))
        for x in thieu[:40]: print(' ',*x)
