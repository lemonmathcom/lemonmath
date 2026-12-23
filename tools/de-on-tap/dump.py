import sys, importlib
sys.path.insert(0, '.')
from common import Paper
g, no = int(sys.argv[1]), int(sys.argv[2])
mod = importlib.import_module('g%d' % g)
p = Paper(g * 1000 + no)
for s in mod.SLOTS: s(p, no)
for q in p.numbered():
    print('==', q['sourceNumber'], q['type'], q['levels'], q['lesson'])
    print(q['prompt'])
    for i, o in enumerate(q['options']): print('  ', 'ABCD'[i] if q['type']=='mc' else 'abcd'[i], o)
    print('  => ', q['answer'])
    print('  ', q['solution'].replace('\n\n', '\n   '))
