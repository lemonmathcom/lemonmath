"""Build data/question-bank-decuong.json and the SVG figures from the Long Toàn outline (batch01).

usage: python3 make.py <repo root>
"""
import base64
import hashlib
import json
import os
import re
import sys
import unicodedata

import common
import bai1
import bai2_4
import bai5_7

ROOT = sys.argv[1]
TITLE = 'Đề cương ôn tập cuối học kì 1 Toán 6 năm học 2024 – 2025 – Trường THCS Long Toàn, TP Bà Rịa (Bà Rịa – Vũng Tàu)'
CODE = base64.b32encode(hashlib.sha1(TITLE.encode('utf-8')).digest()).decode().lower()[:6]
assert re.fullmatch(r'[a-z2-7]{6}', CODE)

bai5_7.OUTDIR = os.path.join(ROOT, 'assets', 'img', 'ngan-hang')
for f in os.listdir(bai5_7.OUTDIR):
    if f.startswith(CODE + '-') and f.endswith('.svg'):
        os.remove(os.path.join(bai5_7.OUTDIR, f))

bai1.build(CODE)
bai2_4.bai2(CODE)
bai2_4.bai3(CODE)
bai2_4.bai4(CODE)
bai5_7.bai5(CODE)
bai5_7.bai6(CODE)
bai5_7.bai7(CODE)


def norm(s):
    s = unicodedata.normalize('NFC', s).lower()
    return re.sub(r'[\s.,;:!?()$\\{}]', '', s)


# exact duplicates (same wording after removing spaces and punctuation): keep the first
seen, out, dropped = {}, [], []
order = lambda q: (q['variant'], q['de'], q['anchor'])
for q in sorted(common.QUESTIONS, key=order):
    k = norm(q['prompt'])
    if k in seen:
        dropped.append((q['anchor'], seen[k]))
        continue
    seen[k] = q['anchor']
    out.append(q)

anchors = [q['anchor'] for q in out]
assert len(anchors) == len(set(anchors))
keep = ['code', 'anchor', 'type', 'title', 'lesson', 'skill', 'levels', 'prompt', 'options', 'answer', 'solution', 'variant']
data = {
    'about': 'Câu tách từ đề cương (đề cương ôn tập của trường) và câu biến thể Lemonmath soạn theo đề cương đó. '
             'Câu gốc giữ lời đề của trường; câu biến thể ("variant": true) là của Lemonmath. '
             'Tạo bằng công cụ trong giao-viec/ngan-hang/de-cuong/ (đáp án tính bằng mã, không chép từ bản trích).',
    'documents': {CODE: {'grade': 6, 'title': TITLE, 'source': 'Trường THCS Long Toàn, TP Bà Rịa', 'year': '2024-2025', 'href': ''}},
    'questions': [{k: q[k] for k in keep} for q in out],
}
path = os.path.join(ROOT, 'data', 'question-bank-decuong.json')
with open(path, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write('\n')

from collections import Counter
print('mã tài liệu', CODE)
print('số câu', len(out), '| gốc', sum(not q['variant'] for q in out), '| biến thể', sum(q['variant'] for q in out))
print('bỏ vì trùng:', dropped)
print(Counter(q['lesson'] for q in out).most_common())
print(Counter(q['levels'][0] for q in out))
