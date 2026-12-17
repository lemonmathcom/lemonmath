"""Run again on the separate publishing runner before committing any data."""
import datetime as dt, json, re, sys
from pathlib import Path
from find import now, safe, eligible

def check(ok):
    if not ok: raise ValueError('Invalid exam data')

g=int(sys.argv[1])
p=json.loads(Path(f'tools/hn18/papers/{g}.json').read_text())
check(set(p)==set('grade code questions count links updated sourceChecked keyCompared'.split()))
check(g in [5,9,12] and p['grade']==g and eligible(g,now()) and eligible(g,dt.datetime.fromisoformat(p['updated'])))
check(re.fullmatch('[0-9]{0,6}',p['code']) and (g!=12 or p['code']))
check(1<=len(p['links'])<=2 and all(safe(u) and len(u)<450 for u in p['links']))
check(p['keyCompared'] is True or len(set(p['links']))==2)
n=len(p['questions'])
check(n==p['count'] and (3<=n<=20 if g==5 else n=={9:5,12:22}[g]))
for i,r in enumerate(p['questions']):
    check(set(r)==set('label question answer solution checked recheck'.split()))
    check(r['answer'].strip()==r['recheck'].strip() and r['checked'] is True)
    for k in ('answer','recheck','question','solution','label'):
        s=r[k]
        check(isinstance(s,str) and 0<len(s.strip())<=2400 and not re.search(r'[\x00-\x08<>$\u202a-\u202e]|https?:|www\.|@\w+|\b0\d{9}\b',s,re.I))
    if g==12:
        check(re.fullmatch(r'[ABCD]' if i<12 else r'[ĐS]{4}' if i<16 else r'-?\d+(?:,\d+)?',r['answer']))
