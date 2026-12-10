#!/usr/bin/env python3
"""Ghép câu hỏi do chương trình Gemini (C:\\TaiLieuToan\\_lemonmath\\gemini-nganhang) soạn vào ngân hàng câu hỏi.

  python3 tools/qa/gemini_nhap.py <thư mục ket-qua đã stage>          xem trước (không ghi gì)
  python3 tools/qa/gemini_nhap.py <thư mục ket-qua đã stage> --ghi    ghi data/question-bank-tailieu.json

Mỗi tài liệu có <tên>.meta.json + <tên>.jsonl (câu đạt). Nhận câu khi: đúng mẫu, có bài học lớp 6–9, đáp án khớp lần giải
lại độc lập của Gemini (kiem_tra "khop", hoặc "khong_so_sanh" cho câu tự luận chứng minh). Câu lệch đáp án, câu cần hình,
câu trùng đề bị bỏ và liệt kê trong báo cáo. Ghép lại cùng tài liệu thì thay toàn bộ câu cũ của tài liệu đó.
Ngân hàng đọc file này bằng outlineQuestions (tools/question-bank.js); chương trình và cách giao: giao-viec/ngan-hang/gemini/.
"""
import json
import re
from parameter_m_filter import asks_for_parameter_m
import os
import re
import sys
import unicodedata

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'data', 'question-bank-tailieu.json')
OTHER = os.path.join(ROOT, 'data', 'question-bank-decuong.json')
LEVELS = {'NB', 'TH', 'VD', 'VDC'}


def lessons():
    cur = json.load(open(os.path.join(ROOT, 'data', 'curriculum.json'), encoding='utf-8'))
    return {f'g{g["n"]}/{l["id"]}': g['n'] for g in cur['grades'] for ch in g['chapters'] for l in ch['lessons']}


def norm(s):
    s = unicodedata.normalize('NFC', s or '').lower()
    return re.sub(r'[\W_]+', '', s)


def title_of(meta):
    t = (meta.get('tieu_de') or meta.get('ten_file') or '').strip()
    t = re.sub(r'\.pdf$', '', t, flags=re.I)
    for extra in (meta.get('don_vi'), meta.get('tac_gia')):
        extra = (extra or '').strip()
        if extra and norm(extra) not in norm(t):
            t += ' – ' + extra
    return t


def convert(row, known):
    """bank entry, or (None, reason)"""
    t = row.get('loai')
    prompt = row.get('de') or ''
    if asks_for_parameter_m(prompt + ' ' + ' '.join(row.get('phuong_an') or [])):
        return None, 'câu tìm tham số m để thỏa điều kiện'
    if row.get('van_de') or row.get('can_hinh'):
        return None, 'cần xem / cần hình'
    if row.get('kiem_tra') == 'lech':
        return None, 'lệch đáp án khi giải lại'
    if t in ('mc', 'tf', 'sa') and row.get('kiem_tra') not in ('khop',):
        return None, 'chưa giải lại được'
    if row.get('bai') not in known:
        return None, 'mã bài lạ'
    levels = [str(x).upper() for x in row.get('muc_do') or []]
    if len(levels) != (4 if t == 'tf' else 1) or any(x not in LEVELS for x in levels):
        return None, 'mức độ sai'
    texts = [row.get('de') or '', row.get('loi_giai') or '', row.get('dap_an') or ''] + list(row.get('phuong_an') or [])
    if any('<img' in x or re.search(r'!\[[^\]]*\]\(', x) for x in texts):
        return None, 'có hình'
    if any((x.count('$') - x.count('\\$')) % 2 for x in texts):
        return None, 'lệch dấu $'
    if not (row.get('de') or '').strip() or not (row.get('loi_giai') or '').strip():
        return None, 'thiếu đề hoặc lời giải'
    options = [str(x).strip() for x in row.get('phuong_an') or []] if t in ('mc', 'tf') else []
    key = (row.get('dap_an') or '').strip()
    if t == 'mc':
        if len(options) != 4 or key not in ('A', 'B', 'C', 'D'):
            return None, 'mc sai mẫu'
    elif t == 'tf':
        key = key.replace('Đ', 'T').replace('S', 'F')
        if len(options) != 4 or not re.fullmatch(r'[TF]{4}', key):
            return None, 'tf sai mẫu'
    elif t == 'sa':
        if not re.fullmatch(r'-?\d+(,\d+)?', key):
            return None, 'sa sai mẫu'
    elif t != 'tl':
        return None, 'loại câu lạ'
    if not key:
        return None, 'thiếu đáp án'
    anchor = re.sub(r'[^a-z0-9-]+', '-', (row.get('id') or '').lower()).strip('-')
    return {
        'code': row['ma_tai_lieu'], 'anchor': anchor, 'type': t,
        'title': (row.get('so') or '').strip() or 'Câu hỏi', 'lesson': row['bai'],
        'skill': (row.get('dang') or '').strip() or 'Bài tập', 'levels': levels,
        'prompt': row['de'].strip(), 'options': options, 'answer': key, 'solution': row['loi_giai'].strip(),
        'variant': False,
    }, None


def main(argv):
    if not argv or argv[0].startswith('-'):
        sys.exit(__doc__)
    src, write = argv[0], '--ghi' in argv
    known = lessons()
    old = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {'documents': {}, 'questions': []}
    other = json.load(open(OTHER, encoding='utf-8')) if os.path.exists(OTHER) else {'documents': {}, 'questions': []}
    metas = sorted(f for f in os.listdir(src) if f.endswith('.meta.json'))
    if not metas:
        sys.exit('Không thấy file .meta.json nào trong ' + src)
    docs, new, report = {}, [], []
    for m in metas:
        meta = json.load(open(os.path.join(src, m), encoding='utf-8'))
        code = meta['ma']
        if code in other['documents']:
            report.append(f'BỎ {m}: mã {code} đã có ở question-bank-decuong.json')
            continue
        rows_path = os.path.join(src, m[:-len('.meta.json')] + '.jsonl')
        rows = [json.loads(l) for l in open(rows_path, encoding='utf-8') if l.strip()] if os.path.exists(rows_path) else []
        grade = meta.get('lop') if meta.get('lop') in (6, 7, 8, 9) else 0
        docs[code] = {'grade': grade, 'title': title_of(meta), 'source': (meta.get('don_vi') or meta.get('tac_gia') or '').strip(),
                      'year': (meta.get('nam_hoc') or '').strip(), 'href': '', 'file': meta.get('duong_dan', ''),
                      'model': meta.get('mo_hinh', '')}
        kept, why = 0, {}
        for row in rows:
            row.setdefault('ma_tai_lieu', code)
            q, reason = convert(row, known)
            if q and grade and known[q['lesson']] != grade:
                q, reason = None, f'bài lớp {known[q["lesson"]]} trong tài liệu lớp {grade}'
            if q is None:
                why[reason] = why.get(reason, 0) + 1
                continue
            new.append(q)
            kept += 1
        report.append(f'{code} · {docs[code]["title"][:70]} · nhận {kept}/{len(rows)}' +
                      (' · bỏ: ' + ', '.join(f'{k} {v}' for k, v in why.items()) if why else ''))
    # duplicates: same wording inside this import, or against questions already kept from other documents
    keep_old = [q for q in old['questions'] if q['code'] not in docs]
    seen = {norm(q['prompt'] + '|'.join(q['options'])) for q in keep_old + other['questions']}
    out, dup = [], 0
    for q in new:
        k = norm(q['prompt'] + '|'.join(q['options']))
        if k in seen:
            dup += 1
            continue
        seen.add(k)
        out.append(q)
    anchors = set()
    for q in out:
        while (q['code'], q['anchor']) in anchors:
            q['anchor'] += '-b'
        anchors.add((q['code'], q['anchor']))
    documents = {c: d for c, d in old['documents'].items() if c not in docs}
    documents.update({c: d for c, d in docs.items() if any(q['code'] == c for q in out)})
    data = {'about': 'Câu do chương trình Gemini trên máy chủ dự án soạn từ tài liệu PDF (giữ đề gốc, lời giải viết lại, '
                     'đáp án đã giải lại độc lập). Ghép bằng tools/qa/gemini_nhap.py.',
            'documents': documents, 'questions': keep_old + out}
    print('\n'.join(report))
    print(f'Tổng: nhận {len(out)} câu mới từ {len(docs)} tài liệu (bỏ {dup} câu trùng đề); file sẽ có {len(data["questions"])} câu.')
    if write:
        with open(OUT, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
            f.write('\n')
        print('Đã ghi', os.path.relpath(OUT, ROOT))
    else:
        print('(xem trước, chưa ghi; thêm --ghi để ghi)')


if __name__ == '__main__':
    main(sys.argv[1:])
