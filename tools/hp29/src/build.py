"""python3 build.py <thư mục ra> <lớp,…> [<số đề,…>]   (chạy verify.py trước: phải in "Không phát hiện lỗi.")"""
import functools
import importlib
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(HERE, '..', '..', 'hcm22', 'src')]
import uniq                                     # noqa: E402
from render_hp import Printer, build            # noqa: E402

SEED = {5: 52900, 9: 92900, 12: 122900}


@functools.lru_cache(None)
def papers(g):
    uniq.SEEN.clear()                          # luôn sinh đủ mười đề theo thứ tự, để đề nào cũng ra đúng nội dung cũ
    return [importlib.import_module('hp%d' % g).paper(SEED[g] + no, no) for no in range(1, 11)]


def paper(g, no):
    return papers(g)[no - 1]


if __name__ == '__main__':
    out = sys.argv[1]
    nos = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(1, 11)
    printer = Printer()
    for g in [int(z) for z in sys.argv[2].split(',')]:
        os.makedirs(f'{out}/{g}', exist_ok=True)
        for no in nos:
            p = paper(g, no)
            print(g, no, build(printer, p, f'{out}/{g}/de-{no:02d}.pdf', 'de'), build(printer, p, f'{out}/{g}/giai-{no:02d}.pdf', 'giai'), flush=True)
    printer.close()
