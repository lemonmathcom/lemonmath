import sys, importlib
g=sys.argv[1]; mod=importlib.import_module('gen'+g)
nos=[int(x) for x in sys.argv[2:]] or range(1,11)
for no in nos:
    p=mod.paper(int(g)*1000+no,no)
    print('='*20,'ĐỀ',no)
    for pi,part in enumerate(p['parts']):
        for i,q in enumerate(part):
            print(f"[{pi+1}.{i+1}] {q['text']}")
            if q.get('options'): print('   ', ' | '.join(f'{L}. {o}' for L,o in zip('ABCD',q['options'])), '=>',q['answer'])
            if q.get('statements'): print('   ', '\n    '.join(q['statements']), '=>',q['answer'])
            if q.get('parts'):
                for s in q['parts']: print('    -',s['q'],'=>',s['a'])
            if q['kind']=='sa': print('    =>',q['answer'])
            if q.get('fig'): print('    fig:',q['fig'][0])
            print('    GIẢI:',q['solution'] if 'solution' in q else '')
