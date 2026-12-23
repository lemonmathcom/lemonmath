# dich.py: thêm bản dịch cho các mẫu còn thiếu (danh sách tmp/question-bank-english/pending.json); đọc cặp {đầu mã: câu Anh}
import json,re
R='/home/claude/lemonmath/'
def dich(m):
    pend={t['id']:t['source'] for t in json.load(open(R+'tmp/question-bank-english/pending.json',encoding='utf8'))}
    P=R+'data/question-bank-english.json'; s=open(P,encoding='utf8').read(); add=[]; left=dict(pend)
    for k,en in m.items():
        i=[x for x in pend if x.startswith(k)]; assert len(i)==1,(k,i); i=i[0]; src=pend[i]; left.pop(i)
        if src.endswith('\n') and not en.endswith('\n'): en+='\n'
        assert sorted(re.findall(r'\[\[LM\d+\]\]',src))==sorted(re.findall(r'\[\[LM\d+\]\]',en)),(k,'thẻ lệch')
        add.append('    %s: %s'%(json.dumps(i),json.dumps({'source':src,'en':en},ensure_ascii=False,separators=(',',':'))))
    end='\n  }\n}'; assert s.rstrip().endswith(end.strip()) ; j=s.rindex(end); s=s[:j]+',\n'+',\n'.join(add)+s[j:]; json.loads(s); open(P,'w',encoding='utf8').write(s); print('thêm',len(add),'còn thiếu',list(left))
