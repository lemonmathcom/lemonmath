import json,glob
b=json.load(open('/home/claude/lemonmath/dist/vi/giao-vien/bank/practice/g10.json',encoding='utf8')); keys={r['key'] for c in b['chapters'] for l in c['lessons'] for r in l['items']}
for f in sorted(glob.glob('/home/claude/lemonmath/data/hints/vi/*.json')): h=json.load(open(f,encoding='utf8')); print(f.split('/')[-1],len(h),'khớp',sum(k in keys for k in h))
