# gop_anh.py: gỡ xung đột ở data/question-bank-english.json khi hai bên cùng thêm mẫu câu (giữ cả hai)
import re,json
P='/home/claude/lemonmath/data/question-bank-english.json'; s=open(P,encoding='utf8').read(); K=lambda x:x.strip().split(':')[0]
while True:
    m=re.search(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',s,re.S)
    if not m: break
    la=[x for x in m[1].split('\n') if x.strip()]; lb=[x for x in m[2].split('\n') if x.strip()]; ka={K(x) for x in la}; L=la+[x for x in lb if K(x) not in ka]
    L=[x.rstrip().rstrip(',')+',' for x in L]; tail=s[m.end():].lstrip()
    if tail[0]=='}': L[-1]=L[-1].rstrip(',')
    s=s[:m.start()]+'\n'.join(L)+'\n'+s[m.end():]; print(len(la),len(lb),len(L))
json.loads(s); open(P,'w',encoding='utf8').write(s)
