"""python3 build.py <thư mục ra> <lớp,…> [<số đề,…>]"""
import sys, os, importlib
from render import Printer, build
out = sys.argv[1]; grades = [int(g) for g in sys.argv[2].split(',')]; nos = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(1, 11)
printer = Printer()
for g in grades:
    mod = importlib.import_module('gen%d' % g)
    os.makedirs(f'{out}/{g}', exist_ok=True)
    for no in nos:
        p = mod.paper(g * 1000 + no, no)
        a = build(printer, p, f'{out}/{g}/de-{no:02d}.pdf', 'de')
        b = build(printer, p, f'{out}/{g}/giai-{no:02d}.pdf', 'giai')
        print(g, no, a, b, flush=True)
printer.close()
