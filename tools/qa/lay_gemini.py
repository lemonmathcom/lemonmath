"""Gom câu trả lời "=== MÃ … GHICHU:" từ N tệp kết quả công cụ mới nhất (get_page_text trang Gemini) vào một tệp.
Dùng: python3 tools/qa/lay_gemini.py <N> <tệp ra>. Cách lấy cả trang vào tệp: xem CLAUDE.md, mục Gợi ý ba nấc giao Gemini."""
import json,re,sys,glob,os
fs=sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.json'),key=os.path.getmtime)[-int(sys.argv[1]):]
kh={}
for f in fs:
    t='\n'.join(x.get('text','') for x in json.load(open(f,encoding='utf8')) if isinstance(x,dict))
    for m in re.finditer(r'(?ms)^=== ([A-Z]+-(?:T-)?\d+)\n(.*?^GHICHU:[^\n]*)$',t):
        kh.setdefault(m[1],[]); b=m[2]
        if '\n=== ' not in b and b not in kh[m[1]]: kh[m[1]].append(b)
ks=sorted(kh); print(len(fs),'tệp;',len(ks),'câu;',ks[0],ks[-1],'; trùng',[k for k in ks if len(kh[k])>1])
open(sys.argv[2],'w',encoding='utf8').write('\n'.join(f'=== {k}\n{kh[k][-1]}' for k in ks)+'\n')
