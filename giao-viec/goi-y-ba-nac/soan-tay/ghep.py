# ghep.py <PRE> <tệp .tay> <ra> [nháp]: đọc lời viết tay (dạng gọn), chồng lên bản nháp nếu có
import re,sys,json
C=json.load(open('/home/claude/work/tay/cau.json',encoding='utf8'))
def doc_nhap(p):
    D={}
    for b in re.split(r'(?m)^=== ',open(p,encoding='utf8').read()):
        if not b.strip(): continue
        L=b.strip().split('\n'); d={}
        for x in L[1:]:
            m=re.match(r'(DAPAN|G[123]|KIEM [A-D]|[A-D]|GHICHU): ?(.*)$',x)
            if m: d[m[1]]=m[2]
        D[L[0].strip()]=d
    return D
def doc_tay(p,pre):
    D={}; cur=None
    for x in open(p,encoding='utf8').read().split('\n'):
        if not x.strip(): continue
        m=re.match(r'#([\d,]+)$',x.strip())
        if m: cur=[pre+'-'+k for k in m[1].split(',')]; [D.setdefault(k,{}) for k in cur]; continue
        m=re.match(r'([123A-D]) (.*)$',x); assert m and cur,x
        f,t=m[1],m[2].strip().replace('\\v{','\\overrightarrow{').replace('\\d{','\\dfrac{'); kq='-'
        if ' ;; ' in t: t,kq=t.split(' ;; ')
        for k in cur:
            if f in '123': D[k]['G'+f]=t
            else: D[k][f]=t; D[k]['KIEM '+f]=kq.strip()
    return D
def main(pre,tay,ra,nhap=None):
    D=doc_nhap(nhap) if nhap else {}; T=doc_tay(tay,pre)
    for k,v in T.items(): D.setdefault(k,{}).update(v)
    out=[]; bad=[]
    for k in sorted(D):
        d=D[k]; kq=C[k]['k']; need=['G1','G2','G3']+[x for x in 'ABCD' if x!=kq]
        miss=[x for x in need if not d.get(x)]
        if miss: bad.append((k,miss)); continue
        b=[f'=== {k}',f'DAPAN: {kq}']+[f'{g}: {d[g]}' for g in need[:3]]
        for x in need[3:]: b+=[f'{x}: {d[x]}',f"KIEM {x}: {d.get('KIEM '+x,'-')}"]
        out.append('\n'.join(b+['GHICHU: -']))
    open(ra,'w',encoding='utf8').write('\n'.join(out)+'\n')
    allk=[k for k in C if re.match(pre+r'-\d',k)]; print(len(out),'câu; lỗi',bad[:20],'; chưa có',[k for k in allk if k not in D])
main(*sys.argv[1:])
