import sys, os, json, importlib
from render import build, paper_story, solution_story
out = sys.argv[1]; grades = [int(g) for g in sys.argv[2].split(',')]; nos = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(1, 11)
for g in grades:
    mod = importlib.import_module('gen%d' % g)
    os.makedirs(f'{out}/{g}', exist_ok=True)
    for no in nos:
        p = mod.paper(g * 1000 + no, no)
        a = build(paper_story, p, f'{out}/{g}/de-{no:02d}.pdf', 'de')
        b = build(solution_story, p, f'{out}/{g}/giai-{no:02d}.pdf', 'giai')
        print(g, no, a, b)
