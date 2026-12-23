# capnhat_du.py: sau khi sửa phương án, chép lại đề và phương án mới (đọc từ cau.json) vào du-lieu.json
import json,sys,re
from kb import val
from fractions import Fraction
P='/home/claude/lemonmath/giao-viec/goi-y-ba-nac/gemini/du-lieu.json'; s=open(P,encoding='utf8').read(); d=json.loads(s); C=json.load(open('/home/claude/work/tay/cau.json',encoding='utf8')); n=0
for k in sys.argv[1:]:
    c=d['cau'][k]; new=dict(c); v=[val(x) for x in C[k]['o']]
    assert all(x is not None for x in v),(k,C[k]['o'])
    new['o']=['$'+x.strip()+'$' for x in C[k]['o']]; new['gt']=[float(x) for x in v]
    if k in('TK-009','TK-010','TK-040','TK-041','XS-055'): new['q']=C[k]['q']
    a=json.dumps(c,ensure_ascii=False,separators=(',',':')); b=json.dumps(new,ensure_ascii=False,separators=(',',':')); assert s.count(a)==1,k; s=s.replace(a,b); n+=1; print(k,c['gt'],'->',new['gt'],c['le'])
open(P,'w',encoding='utf8').write(s); print(n)
