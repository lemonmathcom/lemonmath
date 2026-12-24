import sys, importlib, traceback
m = importlib.import_module(sys.argv[1]); loi = 0
for k in sorted(x for x in dir(m) if x[0] in 'CTS' and x[1:].isdigit() and isinstance(getattr(m, x), list)):
    for f in getattr(m, k):
        for v in range(3 if k[0] == 'C' else 2):
            try: q = f(v)
            except Exception as e: loi += 1; print(f.__name__, v, type(e).__name__, str(e)[:300]); continue
            if len(sys.argv) > 2 and (sys.argv[2] == 'all' or f.__name__ in sys.argv[2:]):
                print('##', f.__name__, v, q.get('answer', ''), q['vi']); print('   PA', [o[0] for o in q['opts']]); print('   LG', q['svi'])
print('lỗi', loi)
