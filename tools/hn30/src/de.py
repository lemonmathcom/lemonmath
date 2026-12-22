"""Đặt lại những dòng có công thức (phân số có tử trên, mẫu dưới) trong 30 đề luyện mẫu Hà Nội; hình, bảng giữ nguyên.

    python3 de.py <thư mục đề CHƯA gắn chân trang> <thư mục ra> [5,9,12] [1,2,…]

Đề chưa gắn chân trang: bản trong git ở a5a69243 (19/12/2026). Cách làm: tools/footer/dat_lai_cong_thuc.py.
"""
import os
import sys

import pymupdf

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'footer'))
from dat_lai_cong_thuc import Printer, Style, remake, stamp_pdf   # noqa: E402
from render import heading, paper_head   # noqa: E402

SITE = 'https://lemonmath.com/vi/on-hk1/luyen-2026/'
MINUTES = {5: 40, 9: 90, 12: 90}
HEAD_END = {5: 266, 9: 140, 12: 162}                  # phần đầu trang cũ kết thúc ở đây (pt)
# "có thể gây hiểu lầm là đề chính thức" (chủ dự án, 23/12/2026): bỏ các dòng của đề thi thật
DROP = r'Trang \d/\d|Giám thị không|Họ và tên học sinh|Họ tên, chữ ký|Bài kiểm tra gồm'


def main(folder, out, grades, numbers):
    printer = Printer()
    for g in grades:
        os.makedirs(f'{out}/{g}', exist_ok=True)
        for n in numbers:
            src = pymupdf.open(f'{folder}/{g}/de-{n:02d}.pdf')
            dst, count = remake(printer, src, range(len(src)), Style(drop=DROP, head=paper_head(n, g, MINUTES[g], len(src), 'Theo mẫu đề Hà Nội'), head_end=HEAD_END[g]))
            dst.set_metadata({'title': f'{heading(n)} · Toán {g} · Lemonmath', 'author': 'Lemonmath'})
            data, _ = stamp_pdf(dst.tobytes(garbage=4, deflate=True, use_objstms=1), SITE + f'{g}/', own=True)
            with open(f'{out}/{g}/de-{n:02d}.pdf', 'wb') as fh:
                fh.write(data)
            print(g, n, count, len(data) // 1024, 'KB', flush=True)
    printer.close()


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], [int(x) for x in (sys.argv[3] if len(sys.argv) > 3 else '5,9,12').split(',')],
         [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else range(1, 11))
