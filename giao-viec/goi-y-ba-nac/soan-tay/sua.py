# sua.py: sửa câu trong kho theo (mã đề, neo): đọc JSON của đúng câu, đổi trường, ghi lại đúng chỗ (giữ nguyên phần còn lại của tệp)
import json,sys
P='/home/claude/lemonmath/data/question-bank-archive.json'
def sua(ds):
    S=open(P,encoding='utf8').read(); D=json.loads(S); n=0
    enc=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
    for code,anchor,f in ds:
        q=[x for x in D['questions'] if x['code']==code and x['anchor']==anchor]; assert len(q)==1,(code,anchor,len(q)); q=q[0]
        old=enc(q); assert S.count(old)==1,(code,anchor,S.count(old)); f(q); new=enc(q); assert new!=old; S=S.replace(old,new); n+=1
    json.loads(S); open(P,'w',encoding='utf8').write(S); print('đã sửa',n)
def rep(field,a,b):
    def f(q):
        assert q[field].count(a)>=1,(field,a); q[field]=q[field].replace(a,b)
    return f
def opt(i,t):
    def f(q): q['options'][i]=t
    return f
def nhieu(*fs):
    def f(q): [g(q) for g in fs]
    return f
def ans(k):
    def f(q): q['answer']=k
    return f
