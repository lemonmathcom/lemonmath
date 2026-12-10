#!/usr/bin/env python3
"""Mở rộng ngân hàng câu hỏi bằng câu Lemonmath soạn mới (gói NH) – tạo gói giao việc, kiểm và ghép kết quả.

  python3 tools/qa/nganhang.py plan --grades 1-5 [--per 2]
      chia mọi bài của các lớp đã chọn thành gói (mỗi gói --per bài cùng lớp), rải đều cho 15 tài khoản Claude Free,
      ghi giao-viec/ngan-hang/goi/<TÀI KHOẢN>-NH-<k>.txt và bảng giao-viec/ngan-hang/BANG-GIAO-NH.md
  python3 tools/qa/nganhang.py pack --acc TEN --n 1 g3/bai-a [g3/bai-b ...]
      một gói lẻ -> giao-viec/ngan-hang/goi/<TEN>-NH-<n>.txt (một file = một cuộc trò chuyện của một tài khoản)
  python3 tools/qa/nganhang.py check <file-ketqua.md> [...]
      báo LỖI / CẢNH BÁO: định dạng, định mức, mức độ, đáp án VI/EN, từ cấm của ngân hàng, họ câu, trùng câu đã có
  python3 tools/qa/nganhang.py apply <file-ketqua.md> [...]
      ghép các bài KHÔNG có LỖI vào data/question-bank-lemonmath.json (tools/question-bank.js đọc file này);
      chạy lại cùng file thì thay đúng phần của gói đó, không chèn trùng

Chuẩn: giao-viec/ngan-hang/CHUAN-NGAN-HANG-<cấp>.md (+ vi-du-<cấp>.md). Hướng dẫn: giao-viec/ngan-hang/HUONG-DAN.md.
Kết quả nộp về Dropbox Lemonmath.com/viec da lam, tên <TÀI KHOẢN>-NH-<k>-ketqua.md.
"""
import argparse, json, os, re, sys, textwrap
from collections import Counter, defaultdict
from parameter_m_filter import asks_for_parameter_m

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
NH = os.path.join(ROOT, 'giao-viec', 'ngan-hang')
DATA = os.path.join(ROOT, 'data', 'question-bank-lemonmath.json')
LEVELS = ('NB', 'TH', 'VD', 'VDC')
ACCOUNTS = ['Kinangtoan', 'Alexnguyen122222', 'thichgiaitoan', 'Lemonmath.com', 'Vinax.vn', 'Nguyenchanh2358', 'Vinax258',
            'Vimus2358', 'Lemonmath112', 'Xedap102', 'chanh106', 'hanibi108', 'thaodebao1', 'nguoibuonthinh', 'huongamuong1']
# cùng mẫu với tools/build.js (writeBank) và tools/question-bank.js: câu khớp sẽ bị loại khỏi ngân hàng / không trộn phương án
BANK_FIXED = re.compile(r"\b(cả|both|all of|none of|neither|either|above)\b|[A-D]\s*(và|and|hoặc|or|,)\s*[A-D]\b|đáp án|phương án|(ý|câu|khẳng định) trên|option", re.I)
BANK_CONTEXT = re.compile(r"câu (hỏi )?(trên|trước|\d)|(ở|nói|kể|nêu) trên|(bảng|hình|mẫu số liệu|dữ liệu|đề bài|bài toán) (ở )?(trên|trước)|previous|preceding|above|earlier|question \d|same (data|table|situation)", re.I)

QUOTA = {
    'thcs-thpt': dict(total=24, mc={'NB': 5, 'TH': 5, 'VD': 3, 'VDC': 1}, tf=4, sa={'TH': 1, 'VD': 3, 'VDC': 2},
                      min_ycd=4, min_tt=6, min_ho=14, tf_vdc=2),
    'tieu-hoc': dict(total=16, mc={'NB': 3, 'TH': 3, 'VD': 2}, tf=2, sa={'TH': 2, 'VD': 3, 'VDC': 1},
                     min_ycd=3, min_tt=5, min_ho=10, tf_vdc=0),
}


def grade_of(rel):
    return int(re.match(r'g(\d+)/', rel).group(1))


def band_of(rel):
    return 'tieu-hoc' if grade_of(rel) <= 5 else 'thcs-thpt'


def quota_for(rel, n_goals):
    q = json.loads(json.dumps(QUOTA[band_of(rel)]))
    g = grade_of(rel)
    if g in (1, 2):  # lớp 1–2 không có câu trả lời ngắn VDC: chuyển sang VD
        q['sa']['VD'] += q['sa'].pop('VDC', 0)
    if 6 <= g <= 8:
        q['tf_vdc'] = 1
    if n_goals and n_goals * q['min_ycd'] > q['total'] * 0.8:
        q['min_ycd'] = max(2, int(q['total'] * 0.6 // n_goals))
    return q


def quota_text(q):
    mc = ', '.join(f'{k} {v}' for k, v in q['mc'].items())
    sa = ', '.join(f'{k} {v}' for k, v in q['sa'].items())
    nmc, nsa = sum(q['mc'].values()), sum(q['sa'].values())
    tfv = f'ít nhất {q["tf_vdc"]} câu có một ý VDC' if q['tf_vdc'] else 'ý VDC không bắt buộc'
    return textwrap.dedent(f"""\
        Mỗi bài học: {q['total']} câu MỚI.
        | Loại câu                        | Số câu | Phân theo mức |
        |---------------------------------|--------|---------------|
        | Trắc nghiệm nhiều lựa chọn ::mc | {nmc:<6} | {mc} |
        | Đúng sai ::tf (4 ý mỗi câu)     | {q['tf']:<6} | mỗi ý một mức; ý a) thường NB hoặc TH, ý d) thường VD; {tfv} |
        | Trả lời ngắn ::sa               | {nsa:<6} | {sa} |
        Đếm mức của câu ::tf theo từng ý; đếm mức của câu ::mc và ::sa theo câu. Phải đúng số trong bảng (không thừa, không thiếu).""")


# ---------------------------------------------------------------- dữ liệu bài học
def read(rel, lang):
    with open(os.path.join(ROOT, 'content', lang, rel + '.md'), encoding='utf-8') as f:
        return f.read().replace('\r\n', '\n')


def block(txt, name):
    m = re.search(r'^:::' + name + r'[^\n]*\n(.*?)^:::[ \t]*$', txt, re.M | re.S)
    return m.group(1).strip() if m else ''


def section(txt, *titles):
    for t in titles:
        m = re.search(r'^## ' + re.escape(t) + r'[ \t]*\n(.*?)(?=^## |\Z)', txt, re.M | re.S)
        if m:
            return m.group(1).strip()
    return ''


def goals(txt):
    return [l[2:].strip() for l in block(txt, 'goals').splitlines() if l.startswith('- ')]


def quiz_items(txt):
    out = []
    for m in re.finditer(r'^:::quiz[^\n]*\n(.*?)^:::[ \t]*$', txt, re.M | re.S):
        parts = re.split(r'^::(mc|tf|sa)([^\n]*)$', m.group(1), flags=re.M)
        for k in range(1, len(parts), 3):
            q = parts[k + 2].split('::key')[0]
            stem = '\n'.join(l for l in q.strip().splitlines() if not re.match(r'^[A-D]\. ', l))
            out.append((parts[k], parts[k + 1].strip(), stem.strip()))
    return out


_CUR = None


def curriculum():
    global _CUR
    if _CUR is None:
        _CUR = json.load(open(os.path.join(ROOT, 'data', 'curriculum.json'), encoding='utf-8'))
    return _CUR


def lesson_info(rel):
    codes = json.load(open(os.path.join(ROOT, 'giao-viec', 'muc-do', 'ma-bai.json'), encoding='utf-8'))
    g, lid = grade_of(rel), rel.split('/')[-1]
    for gr in curriculum()['grades']:
        if gr['n'] != g:
            continue
        for ch in gr['chapters']:
            for ls in ch['lessons']:
                if ls['id'] == lid:
                    return dict(code=codes.get(rel + '.md', 'M???'), grade=g, ch_vi=ch['vi'], ch_en=ch['en'], vi=ls['vi'], en=ls['en'],
                                url_vi=f"https://lemonmath.com/vi/lop-{g}/{ch['id']}/{lid}/",
                                url_en=f"https://lemonmath.com/grade-{g}/{ch['id']}/{lid}/")
    raise SystemExit('Không tìm thấy bài ' + rel + ' trong data/curriculum.json')


# ---------------------------------------------------------------- tạo gói
HEAD = """######################################################################
TÀI KHOẢN: {acc}   |   FILE: {name}   |   VIỆC: soạn câu hỏi mới cho Ngân hàng câu hỏi (chuẩn NH)
Chủ dự án: mở MỘT cuộc trò chuyện MỚI (đặt tên chat: {name}), đính kèm file này, gõ:
"Làm đúng theo hướng dẫn trong file."   Bị dừng giữa chừng thì lượt sau gõ "tiếp" trong CÙNG cuộc trò chuyện.
Kết quả: file {name}-ketqua.md (tải về, giữ nguyên tên), lưu vào Dropbox Lemonmath.com/viec da lam
######################################################################

==================================================================
QUY TẮC LÀM VIỆC (ưu tiên hơn mọi chỗ khác trong file này)
==================================================================
1. Làm LIÊN TỤC từ đầu đến hết file trong một lượt trả lời: không dừng lại để hỏi, không chờ người dùng gõ "tiếp" giữa
   các nhóm câu. Chỉ dừng khi đã xong hết, hoặc khi sắp chạm giới hạn độ dài / hạn mức.
2. Mọi kết quả ghi vào MỘT file duy nhất:  /mnt/user-data/outputs/{name}-ketqua.md
   Dùng công cụ chạy code để ghi; xong mỗi nhóm 4–6 câu thì GHI NỐI TIẾP vào file này ngay, để không mất phần đã làm.
   KHÔNG in câu hỏi ra khung chat.
3. CUỐI MỖI LƯỢT TRẢ LỜI (kể cả khi phải dừng giữa chừng): luôn đưa file {name}-ketqua.md ra để người dùng tải về, kèm
   đúng một dòng báo tiến độ, ví dụ: "Đã xong 12/{total} câu. File: {name}-ketqua.md" hoặc
   "ĐÃ XONG TOÀN BỘ. File: {name}-ketqua.md".
4. Nếu người dùng nhắn "tiếp": đọc lại file {name}-ketqua.md để biết đã làm tới câu nào, làm tiếp và ghi nối tiếp vào
   CHÍNH file đó (không tạo file mới, không đổi tên file).

==================================================================
CÁCH LÀM (theo đúng thứ tự)
==================================================================
B1. Đọc hết file này. Nếu có công cụ web: mở trang bài học (đường dẫn trong mục BÀI HỌC) và tìm 2–3 nguồn dạng bài theo
    mục 2 của chuẩn (SGK, VBT, phiếu bài tập, đề kiểm tra của đúng bài này).
B2. Với MỖI bài: lập DÀN Ý (không ghi vào file kết quả) gồm số câu, loại câu, mức, ycd, dạng, họ, thực tế. Đối chiếu
    định mức mục 4: đủ số câu theo loại × mức, đủ câu cho mỗi YCCĐ, đủ câu thực tế, đủ số họ. Sửa dàn ý cho đúng rồi mới viết.
B3. Viết từng nhóm 4–6 câu (VI rồi EN) → giải lại bằng Python, kiểm đáp án và các phương án nhiễu → ghi nối tiếp vào file.
    Xong bài thứ nhất mới sang bài thứ hai (bài thứ hai bắt đầu bằng dòng @@@ của nó, đánh số câu lại từ 01).
B4. Xong hết: tự kiểm theo mục 10, sửa, ghi phần === QA === ở cuối file, đưa file ra để tải và báo "ĐÃ XONG TOÀN BỘ".

"""


def lesson_block(rel):
    vi, en = read(rel, 'vi'), read(rel, 'en')
    info = lesson_info(rel)
    gv, ge = goals(vi), goals(en)
    q = quota_for(rel, len(gv))
    old = quiz_items(vi)
    L = ['=' * 66, f"BÀI HỌC: {info['vi']}  ({info['en']})", '=' * 66,
         f"Dòng mở đầu phần kết quả của bài này (chép y nguyên):  @@@ {info['code']} {rel}",
         f"Lớp {info['grade']} • Chương: {info['ch_vi']} ({info['ch_en']})",
         f"Trang bài học: {info['url_vi']}   |   EN: {info['url_en']}",
         'Xưng hô: ' + ('gọi học sinh là "em" (tiểu học).' if band_of(rel) == 'tieu-hoc' else 'đề không xưng hô, lời giải dùng "ta".'),
         f"Định mức của bài này: {q['total']} câu (bảng ở mục 4" + (', lớp 1–2: câu trả lời ngắn không có VDC, thay bằng VD' if grade_of(rel) <= 2 else '') + ').',
         '', 'YÊU CẦU CẦN ĐẠT (YCCĐ) – trường "ycd" ghi đúng số thứ tự dưới đây:']
    for i, t in enumerate(gv, 1):
        e = ge[i - 1] if i - 1 < len(ge) else ''
        L.append(f"  {i}. {t}" + (f"\n     (EN) {e}" if e else ''))
    L.append('')
    summ = section(vi, 'Tóm tắt')
    if summ:
        L.append('TÓM TẮT BÀI HỌC (VI):')
        L += ['  ' + l for l in summ.split('\n\n')[0].splitlines()]
        L.append('')
    sume = section(en, 'Summary')
    if sume:
        L.append('SUMMARY (EN, dùng đúng thuật ngữ này cho bản EN):')
        L += ['  ' + l for l in sume.split('\n\n')[0].splitlines()]
        L.append('')
    terms = block(vi, 'terms')
    if terms:
        L.append('THUẬT NGỮ (VI | EN):')
        L += ['  ' + l for l in terms.splitlines()]
        L.append('')
    L.append(f'CÂU ĐÃ CÓ của bài ({len(old)} câu; không viết trùng ý tưởng và số liệu; ví dụ, bài tập trên trang bài học cũng đã có):')
    for i, (t, lv, stem) in enumerate(old, 1):
        s = re.sub(r'\s+', ' ', stem)
        L.append(f"  {i}. [{t} {lv}] {s[:220]}{'…' if len(s) > 220 else ''}")
    L.append('')
    return '\n'.join(L), q


def standard(band, q):
    std = open(os.path.join(NH, f'CHUAN-NGAN-HANG-{band.upper()}.md'), encoding='utf-8').read()
    ex = open(os.path.join(NH, f'vi-du-{band}.md'), encoding='utf-8').read().strip()
    return (std.replace('{{QUOTA}}', quota_text(q)).replace('{{MIN_YCD}}', str(q['min_ycd']))
            .replace('{{MIN_TT}}', str(q['min_tt'])).replace('{{MIN_HO}}', str(q['min_ho'])).replace('{{VI_DU}}', ex))


def write_pack(acc, n, lessons, out):
    name = f'{acc}-NH-{n}'
    blocks, qs = [], []
    for rel in lessons:
        b, q = lesson_block(rel)
        blocks.append(b)
        qs.append(q)
    bands = {band_of(r) for r in lessons}
    if len(bands) != 1:
        raise SystemExit('Một gói chỉ gồm bài cùng một cấp học')
    total = sum(x['total'] for x in qs)
    title = (f"\nSOẠN CÂU HỎI CHO NGÂN HÀNG LEMONMATH – {name}\n"
             f"Gói này có {len(lessons)} bài học, tổng {total} câu mới, mỗi câu hai bản VI và EN.\n\n")
    txt = HEAD.format(acc=acc, name=name, total=total) + title + '\n'.join(blocks) + '\n' + standard(bands.pop(), qs[0])
    os.makedirs(out, exist_ok=True)
    p = os.path.join(out, name + '.txt')
    with open(p, 'w', encoding='utf-8') as f:
        f.write(txt)
    return name, total, len(txt.encode('utf-8')) // 1024


def cmd_pack(a):
    name, total, kb = write_pack(a.acc, a.n, a.lessons, a.out)
    print(f'{name}.txt: {kb} KB, {total} câu, {len(a.lessons)} bài')


def cmd_plan(a):
    lo, hi = (int(x) for x in a.grades.split('-'))
    packs = []
    for g in curriculum()['grades']:
        if not lo <= g['n'] <= hi:
            continue
        rels = [f"g{g['n']}/{ls['id']}" for ch in g['chapters'] for ls in ch['lessons']
                if os.path.exists(os.path.join(ROOT, 'content', 'vi', f"g{g['n']}", ls['id'] + '.md'))]
        rels = [r for r in rels if not re.search(r'^type:\s*paper\s*$', read(r, 'vi').split('\n---\n', 1)[0], re.M)]
        for i in range(0, len(rels), a.per):
            packs.append(rels[i:i + a.per])
    # rải đều: gói k cho tài khoản k mod 15 → mọi tài khoản làm lớp nhỏ trước, lớp lớn sau
    rows, count = [], Counter()
    for k, lessons in enumerate(packs):
        acc = ACCOUNTS[k % len(ACCOUNTS)]
        count[acc] += 1
        name, total, kb = write_pack(acc, count[acc], lessons, a.out)
        rows.append((acc, count[acc], name, lessons, total, kb))
    rows.sort(key=lambda r: (ACCOUNTS.index(r[0]), r[1]))
    titles = {f"g{g['n']}/{ls['id']}": (g['n'], ls['vi']) for g in curriculum()['grades'] for ch in g['chapters'] for ls in ch['lessons']}
    L = [f'# Gói NH lớp {lo}–{hi}: soạn câu mới cho Ngân hàng câu hỏi ({len(packs)} gói, {sum(r[4] for r in rows)} câu)', '',
         '**Cách giao một file:** mở cuộc trò chuyện MỚI trong đúng tài khoản (tên tài khoản ở đầu tên file), đặt tên chat bằng',
         'tên file → đính kèm file → gõ "Làm đúng theo hướng dẫn trong file." Bị dừng: lượt sau gõ "tiếp" trong CÙNG cuộc trò chuyện.',
         'Một tài khoản có nhiều file: làm lần lượt -1, -2, …, mỗi file một cuộc trò chuyện mới.', '',
         '**Cách nộp:** tải file kết quả, giữ ĐÚNG tên ở cột "File nộp về", bỏ vào Dropbox `Lemonmath.com/viec da lam`, rồi',
         'nhắn tài khoản Pro: **nhận bài NH**.', '',
         '| Tài khoản | File giao | File nộp về | Bài học | Số câu | Cỡ | Xong |', '|---|---|---|---|---|---|---|']
    for acc, k, name, lessons, total, kb in rows:
        ls = '; '.join(f'L{titles[r][0]} {titles[r][1]}' for r in lessons)
        L.append(f'| {acc} | {name}.txt | {name}-ketqua.md | {ls} | {total} | {kb} KB | ☐ |')
    with open(os.path.join(NH, f'BANG-GIAO-NH-L{lo}-{hi}.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(L) + '\n')
    print(f'{len(packs)} gói, {sum(r[4] for r in rows)} câu, {len(set(r[0] for r in rows))} tài khoản; '
          f'mỗi tài khoản {min(count.values())}–{max(count.values())} gói. Bảng: giao-viec/ngan-hang/BANG-GIAO-NH-L{lo}-{hi}.md')


# ---------------------------------------------------------------- đọc file kết quả
HDR = re.compile(r'^### (\d{2}) \| ho (\d{2}) \| ycd (\d+) \| dang: (.+?) \| thucte ([01]) \| nguon: (.+)$')


def parse_part(lines):
    while lines and not lines[-1].strip():
        lines = lines[:-1]
    if not lines or not re.match(r'^::(mc|tf|sa)\b', lines[0]):
        return None
    m = re.match(r'^::(mc|tf|sa)\s*(.*)$', lines[0])
    t, lv = m.group(1), m.group(2).split()
    ki = [i for i, l in enumerate(lines) if l.startswith('::key')]
    if len(ki) != 1:
        return dict(type=t, lv=lv, q='', opts=[], optlines=[], key=None, expl='', nkey=len(ki))
    qlines, key, expl = lines[1:ki[0]], lines[ki[0]][5:].strip(), '\n'.join(lines[ki[0] + 1:]).strip()
    pat = r'^[A-D]\. ' if t == 'mc' else r'^[a-d]\) ' if t == 'tf' else None
    opts = [l for l in qlines if pat and re.match(pat, l)]
    stem = '\n'.join(l for l in qlines if not (pat and re.match(pat, l))).strip()
    return dict(type=t, lv=lv, q=stem, opts=[re.sub(r'^([A-D]\.|[a-d]\)) ', '', o) for o in opts], optlines=qlines, key=key,
                expl=expl, nkey=1)


def num(s):
    try:
        return float(s.replace(',', '.'))
    except (ValueError, AttributeError):
        return None


def grams(s, n=5):
    s = re.sub(r'\s+', ' ', re.sub(r'[^\w$\\^{}=+\-*/<>]', ' ', s.lower())).strip()
    return {s[i:i + n] for i in range(max(1, len(s) - n + 1))}


def sim(a, b):
    A, B = grams(a), grams(b)
    return len(A & B) / max(1, len(A | B))


def check_lesson(code, rel, chunk, rep):
    err = lambda m: rep.append('LỖI      ' + code + ' ' + m)
    warn = lambda m: rep.append('CẢNH BÁO ' + code + ' ' + m)
    try:
        gv = goals(read(rel, 'vi'))
        old = [s for _, _, s in quiz_items(read(rel, 'vi'))]
    except FileNotFoundError:
        err(f'không có bài {rel} trong content/')
        return []
    q = quota_for(rel, len(gv))
    items, cur = [], None
    for line in chunk:
        if line.startswith('### '):
            m = HDR.match(line.rstrip())
            if not m:
                err('dòng tiêu đề sai mẫu: ' + line[:90])
                cur = None
                continue
            cur = dict(no=int(m.group(1)), ho=int(m.group(2)), ycd=int(m.group(3)), dang=m.group(4).strip(),
                       tt=int(m.group(5)), nguon=m.group(6).strip(), vi=[], en=[], where=None)
            items.append(cur)
        elif cur is not None:
            if line.strip() == '[VI]':
                cur['where'] = 'vi'
            elif line.strip() == '[EN]':
                cur['where'] = 'en'
            elif cur['where']:
                cur[cur['where']].append(line.rstrip())
    out = []
    for it in items:
        n = f"câu {it['no']:02d}"
        V, E = parse_part(it['vi']), parse_part(it['en'])
        if not V or not E:
            err(f'{n}: thiếu [VI] hoặc [EN], hoặc phần không bắt đầu bằng ::mc / ::tf / ::sa')
            continue
        if V['nkey'] != 1 or E['nkey'] != 1:
            err(f'{n}: mỗi phần phải có đúng một dòng ::key')
            continue
        bad = len(rep)
        if V['type'] != E['type'] or V['lv'] != E['lv']:
            err(f'{n}: loại câu hoặc mức ở [VI] và [EN] khác nhau ({V["type"]} {V["lv"]} / {E["type"]} {E["lv"]})')
        t, lv = V['type'], V['lv']
        need = 4 if t == 'tf' else 1
        if len(lv) != need or any(x not in LEVELS for x in lv):
            err(f'{n}: mức "{" ".join(lv)}" sai (::{t} cần {need} mức trong NB TH VD VDC)')
        if not (1 <= it['ycd'] <= len(gv)):
            err(f'{n}: ycd {it["ycd"]} ngoài danh sách 1–{len(gv)}')
        for P, L in ((V, 'VI'), (E, 'EN')):
            if not P['q']:
                err(f'{n} {L}: thiếu đề')
            if BANK_CONTEXT.search(P['q']):
                err(f'{n} {L}: đề có từ khiến câu bị loại khỏi ngân hàng ("{BANK_CONTEXT.search(P["q"]).group(0)}")')
            if asks_for_parameter_m(P['q'] + ' ' + ' '.join(P['opts'])):
                err(f'{n} {L}: câu yêu cầu tìm tham số m để thỏa điều kiện')
            whole = P['q'] + '\n' + '\n'.join(P['opts']) + '\n' + P['expl']
            if whole.count('$') % 2:
                err(f'{n} {L}: số dấu $ lẻ')
            if re.search(r'\\[(\[]', whole):
                err(f'{n} {L}: dùng \\( \\[ (phải dùng $ … $)')
            if re.search(r'^#', P['expl'], re.M):
                err(f'{n} {L}: có tiêu đề Markdown # trong lời giải')
            if not P['expl']:
                err(f'{n} {L}: thiếu lời giải')
            if t == 'mc':
                if [l[0] for l in P['optlines'] if re.match(r'^[A-D]\. ', l)] != list('ABCD'):
                    err(f'{n} {L}: cần đúng 4 dòng A. B. C. D. theo thứ tự')
                for o in P['opts']:
                    if BANK_FIXED.search(o):
                        warn(f'{n} {L}: phương án "{o[:40]}" có từ khiến website không trộn phương án')
                if P['key'] not in list('ABCD'):
                    err(f'{n} {L}: ::key phải là một chữ A–D')
            if t == 'tf' and len(P['opts']) != 4:
                err(f'{n} {L}: câu đúng sai cần 4 dòng a) b) c) d)')
        if t == 'tf':
            if not re.fullmatch(r'[ĐS]( [ĐS]){3}', V['key'] or ''):
                err(f'{n} VI: ::key đúng sai phải dạng "Đ S Đ S"')
            if not re.fullmatch(r'[TF]( [TF]){3}', E['key'] or ''):
                err(f'{n} EN: ::key đúng sai phải dạng "T F T F"')
            elif V['key'] and V['key'].replace('Đ', 'T').replace('S', 'F') != E['key']:
                err(f'{n}: đáp án đúng sai VI và EN khác nhau')
        elif t == 'mc':
            if V['key'] != E['key']:
                err(f'{n}: chữ cái đáp án VI ({V["key"]}) khác EN ({E["key"]})')
        else:
            kv, ke = V['key'] or '', E['key'] or ''
            if len(kv) > 4 or num(kv) is None or '.' in kv:
                err(f'{n} VI: đáp số trả lời ngắn "{kv}" phải là một số tối đa 4 kí tự, dấu phẩy thập phân')
            if len(ke) > 4 or num(ke) is None or ',' in ke:
                err(f'{n} EN: đáp số "{ke}" phải là một số tối đa 4 kí tự, dấu chấm thập phân')
            if num(kv) is not None and num(ke) is not None and abs(num(kv) - num(ke)) > 1e-9:
                err(f'{n}: đáp số VI ({kv}) khác EN ({ke})')
            if re.search(r'[.,]\d*0$', kv):
                warn(f'{n}: đáp số {kv} còn chữ số 0 thừa ở cuối')
            if lv and lv[0] == 'NB':
                warn(f'{n}: câu trả lời ngắn mức NB (chuẩn: không dùng NB cho trả lời ngắn)')
        it.update(t=t, lv=lv, V=V, E=E, ok=len([r for r in rep[bad:] if r.startswith('LỖI')]) == 0)
        out.append(it)
    # ---- định mức
    nos = [it['no'] for it in items]
    if nos != list(range(1, len(nos) + 1)):
        err('số câu phải liên tiếp từ 01')
    if len(out) != q['total']:
        err(f'có {len(out)} câu đọc được, định mức {q["total"]}')
    order = [{'mc': 0, 'tf': 1, 'sa': 2}[it['t']] for it in out]
    if order != sorted(order):
        warn('thứ tự câu chưa theo mc → tf → sa')
    for t in ('mc', 'sa'):
        c = Counter(it['lv'][0] for it in out if it['t'] == t and it['lv'])
        want = {k: v for k, v in q[t].items() if v}
        if dict(c) != want:
            warn(f'::{t} theo mức {dict(c)} ≠ định mức {want}')
    tfs = [it for it in out if it['t'] == 'tf']
    if len(tfs) != q['tf']:
        warn(f'có {len(tfs)} câu ::tf, định mức {q["tf"]}')
    if q['tf_vdc'] and sum('VDC' in it['lv'] for it in tfs) < q['tf_vdc']:
        warn(f'cần ít nhất {q["tf_vdc"]} câu ::tf có ý VDC')
    pat = Counter(it['V']['key'] for it in tfs)
    if pat and pat.most_common(1)[0][1] > 2:
        warn(f'kiểu đáp án đúng sai lặp quá 2 lần: {pat.most_common(1)[0][0]}')
    mcs = [it['V']['key'] for it in out if it['t'] == 'mc']
    if mcs:
        lc = Counter(mcs)
        if max(lc.values()) > 0.35 * len(mcs) + 0.5 or len(lc) < 4:
            warn(f'chữ cái đáp án ::mc chưa rải đều: {dict(sorted(lc.items()))}')
    yc = Counter(it['ycd'] for it in out)
    for i in range(1, len(gv) + 1):
        if yc[i] < q['min_ycd']:
            warn(f'YCCĐ {i} chỉ có {yc[i]} câu (cần ≥ {q["min_ycd"]})')
    tt = sum(it['tt'] for it in out)
    if tt < q['min_tt']:
        warn(f'chỉ có {tt} câu thực tế (cần ≥ {q["min_tt"]})')
    by = {it['no']: it for it in out}
    fam = defaultdict(list)
    for it in out:
        fam[it['ho']].append(it)
        r = by.get(it['ho'])
        if r is None or r['ho'] != r['no']:
            warn(f"câu {it['no']:02d}: ho {it['ho']:02d} không phải số của một câu gốc")
            continue
        if it is not r and sim(it['V']['q'], r['V']['q']) > 0.92:
            warn(f"câu {it['no']:02d}: gần như chép y câu gốc {r['no']:02d} (đổi số chưa đủ?)")
    for h, xs in fam.items():
        if len(xs) > 3:
            warn(f'họ {h:02d} có {len(xs)} câu (tối đa 3)')
    if len(fam) < q['min_ho']:
        warn(f'chỉ có {len(fam)} họ câu (cần ≥ {q["min_ho"]})')
    for it in out:
        for j, s in enumerate(old, 1):
            if sim(it['V']['q'], s) > 0.55:
                warn(f"câu {it['no']:02d}: giống câu đã có số {j} (độ giống {sim(it['V']['q'], s):.2f})")
                it['ok'] = False if sim(it['V']['q'], s) > 0.8 else it['ok']
    for i, a in enumerate(out):
        for b in out[i + 1:]:
            if a['ho'] != b['ho'] and sim(a['V']['q'], b['V']['q']) > 0.8:
                warn(f"câu {a['no']:02d} và {b['no']:02d} khác họ nhưng rất giống nhau")
    lvl = Counter(x for it in out for x in it['lv'])
    rep.append(f"TÓM TẮT  {code} {rel}: {len(out)} câu ({sum(it['ok'] for it in out)} đạt) | mức (tính cả ý đúng sai) {dict(lvl)} | thực tế {tt} | họ {len(fam)}")
    return out


def check_file(p):
    txt = open(p, encoding='utf-8').read().replace('\r\n', '\n')
    rep = []
    if '=== QA ===' not in txt:
        rep.append('CẢNH BÁO thiếu phần === QA === ở cuối file')
    body = txt.split('=== QA ===')[0]
    parts = re.split(r'^@@@ (\S+) (\S+)[ \t]*$', body, flags=re.M)
    if len(parts) < 4:
        rep.append('LỖI      không có dòng @@@ nào')
    lessons = []
    for k in range(1, len(parts), 3):
        lessons.append((parts[k], parts[k + 1], check_lesson(parts[k], parts[k + 1], parts[k + 2].split('\n'), rep)))
    return rep, lessons


def cmd_check(a):
    total_err = 0
    for p in a.files:
        rep, _ = check_file(p)
        e = sum(r.startswith('LỖI') for r in rep)
        total_err += e
        print(f'== {os.path.basename(p)}: {e} lỗi, {sum(r.startswith("CẢNH") for r in rep)} cảnh báo')
        for r in rep:
            print('  ' + r)
    sys.exit(1 if total_err else 0)


# ---------------------------------------------------------------- ghép vào ngân hàng
def cmd_apply(a):
    data = json.load(open(DATA, encoding='utf-8')) if os.path.exists(DATA) else {'questions': []}
    for p in a.files:
        pack = re.sub(r'-ketqua\.md$', '', os.path.basename(p))
        if not re.fullmatch(r'[A-Za-z0-9.]+-NH-\d+', pack):
            raise SystemExit(f'Tên file phải dạng <TÀI KHOẢN>-NH-<k>-ketqua.md: {p}')
        rep, lessons = check_file(p)
        keep = [q for q in data['questions'] if q['pack'] != pack]
        added = 0
        for code, rel, items in lessons:
            for it in items:
                if not it['ok']:
                    continue
                part = lambda P: {'q': P['q'], 'opts': P['opts'], 'key': P['key'], 'expl': P['expl']}
                keep.append({'pack': pack, 'lesson': rel, 'no': it['no'], 'ho': it['ho'], 'ycd': it['ycd'], 'dang': it['dang'],
                             'thucte': it['tt'], 'nguon': it['nguon'], 'type': it['t'], 'levels': it['lv'],
                             'vi': part(it['V']), 'en': part(it['E'])})
                added += 1
        data['questions'] = sorted(keep, key=lambda q: (grade_of(q['lesson']), q['lesson'], q['pack'], q['no']))
        print(f'== {pack}: ghép {added} câu đạt; {sum(r.startswith("LỖI") for r in rep)} lỗi (câu lỗi bị bỏ, xem bằng lệnh check)')
    with open(DATA, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=0)
    print(f'{DATA}: {len(data["questions"])} câu Lemonmath')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest='cmd', required=True)
    p0 = sp.add_parser('plan')
    p0.add_argument('--grades', default='1-5')
    p0.add_argument('--per', type=int, default=2)
    p0.add_argument('--out', default=os.path.join(NH, 'goi'))
    p1 = sp.add_parser('pack')
    p1.add_argument('lessons', nargs='+')
    p1.add_argument('--acc', required=True)
    p1.add_argument('--n', type=int, default=1)
    p1.add_argument('--out', default=os.path.join(NH, 'goi'))
    p2 = sp.add_parser('check')
    p2.add_argument('files', nargs='+')
    p3 = sp.add_parser('apply')
    p3.add_argument('files', nargs='+')
    a = ap.parse_args()
    {'plan': cmd_plan, 'pack': cmd_pack, 'check': cmd_check, 'apply': cmd_apply}[a.cmd](a)
