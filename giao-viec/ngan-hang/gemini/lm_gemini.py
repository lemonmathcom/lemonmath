# -*- coding: utf-8 -*-
"""Lemonmath · Gemini soạn câu hỏi cho ngân hàng câu hỏi từ tài liệu PDF.

Chạy trên máy của chủ dự án (Windows), gọi Gemini qua API (khoá API lấy ở Google AI Studio).
Mỗi lần chạy: làm tiếp từ chỗ dừng lần trước, đến khi hết việc hoặc hết hạn mức trong ngày của Gemini.

  python lm_gemini.py              làm tiếp
  python lm_gemini.py --kiem-tra   chỉ kiểm khoá API, mô hình, danh sách file (không tốn lượt soạn)
  python lm_gemini.py --mot-file   làm xong đúng một tài liệu rồi dừng (để chạy thử)
  python lm_gemini.py --bao-cao    in báo cáo tiến độ

Kết quả: thư mục ket-qua\\ cạnh file này, mỗi tài liệu một file .jsonl (mỗi dòng một câu) + một file .meta.json.
Tiến độ: trang-thai.json. Nhật kí: nhat-ky.txt. Báo cáo: bao-cao.txt.
"""
import base64
import datetime as dt
import hashlib
import io
import json
import os
import re
import sys
import time
import traceback

HERE = os.path.dirname(os.path.abspath(__file__))
VERSION = '2026-12-09'

DEFAULT_CFG = {
    'thu_muc_nguon': r'C:\TaiLieuToan\MATH 2 KNTT',
    'bo_qua_thu_muc': ['Sách Giáo Khoa Toán THCS'],
    'uu_tien_thu_muc': ['Đề Thi', 'Tài Liệu'],
    'thu_muc_ket_qua': os.path.join(HERE, 'ket-qua'),
    'chep_them_sang': '',
    'mo_hinh': ['gemini-3.5-flash', 'gemini-3-flash', 'gemini-2.5-flash'],
    'mo_hinh_kiem_tra': '',
    'so_trang_moi_lan': 6,
    'so_cau_moi_lan_kiem_tra': 12,
    'nghi_giua_hai_lan_goi_giay': 15,
    'toi_da_lan_goi_moi_ngay': 0,
    'kiem_tra_cheo': True,
    'cho_toi_da_giay': 420,
    'muc_suy_nghi_khi_chep': 'low',
}

LEVELS = ('NB', 'TH', 'VD', 'VDC')
TYPES = ('mc', 'tf', 'sa', 'tl')


# ---------------------------------------------------------------- small helpers
def now_utc():
    return dt.datetime.now(dt.timezone.utc)


def pacific():
    try:
        from zoneinfo import ZoneInfo
        return ZoneInfo('America/Los_Angeles')
    except Exception:            # no tzdata: a fixed UTC-8 is close enough for a daily counter
        return dt.timezone(dt.timedelta(hours=-8))


def quota_day():
    """Gemini resets the requests-per-day quota at midnight Pacific time."""
    return now_utc().astimezone(pacific()).date().isoformat()


def next_reset():
    pt = now_utc().astimezone(pacific())
    nxt = (pt + dt.timedelta(days=1)).replace(hour=0, minute=10, second=0, microsecond=0)
    return nxt.astimezone(dt.timezone.utc)


def vn(t):
    return t.astimezone(dt.timezone(dt.timedelta(hours=7))).strftime('%H:%M %d/%m/%Y')


LOG = os.path.join(HERE, 'nhat-ky.txt')


def log(msg):
    line = f'[{dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S")}] {msg}'
    try:
        print(line, flush=True)
    except UnicodeEncodeError:
        print(line.encode('ascii', 'replace').decode(), flush=True)
    with open(LOG, 'a', encoding='utf-8') as f:
        f.write(line + '\n')


def read_json(path, default):
    try:
        with open(path, encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def write_json(path, data):
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    os.replace(tmp, path)


def load_cfg():
    path = os.path.join(HERE, 'cau-hinh.json')
    cfg = read_json(path, None)
    if cfg is None:
        write_json(path, DEFAULT_CFG)
        cfg = {}
    merged = dict(DEFAULT_CFG)
    merged.update(cfg)
    return merged


def doc_code(path):
    h = hashlib.sha1()
    with open(path, 'rb') as f:
        for block in iter(lambda: f.read(1 << 20), b''):
            h.update(block)
    return base64.b32encode(h.digest()).decode().lower()[:6]


def slug(text, n=60):
    import unicodedata
    s = unicodedata.normalize('NFD', text.replace('đ', 'd').replace('Đ', 'D'))
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn').lower()
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:n].strip('-') or 'tai-lieu'


def ranges_to_set(ranges, total):
    pages = set()
    for r in ranges or []:
        try:
            a, b = int(r[0]), int(r[1])
        except (TypeError, ValueError, IndexError):
            continue
        pages.update(range(max(1, a), min(total, b) + 1))
    return pages


def chunks_for(total, skip, size):
    """Consecutive runs of pages that are not skipped, cut into pieces of at most `size` pages."""
    out, run = [], []
    for p in range(1, total + 1):
        if p in skip:
            if run:
                out.append(run)
                run = []
            continue
        run.append(p)
        if len(run) == size:
            out.append(run)
            run = []
    if run:
        out.append(run)
    return [[r[0], r[-1]] for r in out]


# ---------------------------------------------------------------- lessons and prompts
LESSONS = read_json(os.path.join(HERE, 'bai-hoc-6-9.json'), {})
LESSON_IDS = {r['bai']: int(g) for g, rows in LESSONS.items() for r in rows}


def lesson_list(grade):
    grades = [str(grade)] if str(grade) in LESSONS else sorted(LESSONS)
    lines = []
    for g in grades:
        lines.append(f'Lớp {g}:')
        lines += [f'  {r["bai"]} | {r["ten"]} | {r["chuong"]}' for r in LESSONS[g]]
    return '\n'.join(lines)


SYSTEM = """Bạn là giáo viên Toán THCS Việt Nam giỏi, đang số hoá tài liệu thành câu hỏi cho ngân hàng câu hỏi của lemonmath.com
(chương trình GDPT 2018, sách Kết nối tri thức với cuộc sống). Câu bạn chép sẽ được học sinh luyện và giáo viên ghép đề, nên đúng tuyệt đối.

QUY TẮC
1. Chép đúng đề của tài liệu: giữ nguyên số liệu, tên riêng, cách hỏi. Chỉ sửa lỗi chính tả rõ ràng. Không bịa câu mới, không đổi số.
2. Lấy mọi bài tập, câu hỏi và cả ví dụ có đề bài rõ ràng. Bỏ phần lí thuyết, định nghĩa, tóm tắt kiến thức, lời dặn chung.
3. Bài có nhiều ý độc lập (a, b, c… không dùng chung dữ kiện) thì tách thành từng câu riêng và chép lại đủ dữ kiện cho mỗi câu.
   Các ý dùng chung dữ kiện hoặc ý sau dùng kết quả ý trước thì giữ chung một câu tự luận.
4. Mỗi câu phải tự đứng được: không viết "câu trên", "bài trước", "hình trên".
5. Hình vẽ: nếu mô tả đủ bằng lời để học sinh tự vẽ lại thì viết mô tả vào đề và để can_hinh = false.
   Nếu không mô tả đủ được (hình phức tạp, biểu đồ, hình đếm, hình cần đo) thì can_hinh = true và tóm tắt hình trong mo_ta_hinh.
6. Lời giải: nếu tài liệu có lời giải hoặc đáp án (kể cả ở cuối tài liệu) thì dựa vào đó và ghi co_loi_giai_goc = true;
   nếu không có thì tự giải cẩn thận. Viết đủ các bước theo văn phong SGK Việt Nam ("Ta có …", "Suy ra …", "Do đó …", kết thúc bằng "Vậy …").
   Tự kiểm tra lại mọi phép tính trước khi ghi. Đáp án của tài liệu sai thì sửa cho đúng và nói rõ trong ghi_chu.
7. Loại câu (loai):
   - "mc": trắc nghiệm đúng 4 phương án. phuong_an = 4 chuỗi, không có "A." ở đầu. dap_an = một chữ A, B, C hoặc D.
   - "tf": câu đúng sai 4 ý. de = phần dẫn; phuong_an = 4 mệnh đề (không có "a)" ở đầu). dap_an = 4 chữ Đ/S liền nhau, ví dụ "ĐSSĐ".
   - "sa": trả lời ngắn, đáp án là một số. dap_an = chỉ số đó, dấu phẩy thập phân (ví dụ "2,5"), không đơn vị.
   - "tl": tự luận (mọi câu còn lại). phuong_an = []. dap_an = kết quả cuối ngắn gọn của từng ý (ví dụ "a) x = 3; b) 12 cm").
   Câu trắc nghiệm không đúng 4 phương án thì ghi "tl" và đưa các phương án vào đề.
8. Mức độ (muc_do), thang GDPT 2018, xét với học sinh đúng lớp vừa học xong bài:
   NB = nhắc lại, nhận ra, đọc trực tiếp, thay số vào công thức (0–1 bước); TH = hiểu khái niệm, 1–2 bước;
   VD = dùng quy trình quen thuộc, 2–4 bước, bài thực tế quen thuộc; VDC = tình huống mới, phối hợp nhiều kiến thức, có bước tự nghĩ ra.
   Phân vân giữa hai mức thì chọn mức thấp hơn. "tf": muc_do có đúng 4 mức cho 4 ý; loại khác: đúng 1 mức.
9. bai = mã của ĐÚNG MỘT bài trong DANH SÁCH BÀI HỌC (bài mà câu hỏi kiểm tra chính); lop = lớp của bài đó.
10. Viết công thức bằng LaTeX trong $...$ (không dùng \\( \\) hay \\[ \\]); phân số dùng \\dfrac; trong công thức số thập phân viết 2{,}5;
    tập hợp và toạ độ dùng dấu chấm phẩy: $A=\\{1;\\,2;\\,3\\}$, $M(1;\\,2)$. Không dùng dấu $ để chỉ tiền (viết "đồng").
    Giữa các ý, các bước để một dòng trống. Bảng số liệu dùng bảng Markdown.
11. dang = tên dạng bài ngắn (tối đa 12 chữ). so = số hiệu câu trong tài liệu (ví dụ "Bài 3a", "Câu 12"). trang = số trang PDF có đề.
Chỉ trả về JSON đúng mẫu được yêu cầu, không viết gì khác."""

MAP_PROMPT = """Đọc lướt TOÀN BỘ tài liệu PDF đính kèm và trả về JSON:
{"tieu_de": "tên tài liệu theo trang bìa hoặc đầu tài liệu",
 "lop": lớp chính 6, 7, 8 hoặc 9 (0 nếu gồm nhiều lớp),
 "loai": "de-kiem-tra" | "chuyen-de" | "phieu-bai-tap" | "khac",
 "don_vi": "tên trường, phòng, sở ra đề nếu tài liệu ghi, không có thì rỗng",
 "tac_gia": "tên người biên soạn nếu tài liệu ghi, không có thì rỗng",
 "nam_hoc": "ví dụ 2026-2027 nếu tài liệu ghi, không có thì rỗng",
 "so_trang": tổng số trang PDF,
 "trang_chi_loi_giai": [[trang đầu, trang cuối], ...] các khoảng trang CHỈ có đáp án hoặc lời giải (không có đề),
 "trang_khong_co_cau_hoi": [[trang đầu, trang cuối], ...] bìa, mục lục, trang chỉ có lí thuyết,
 "uoc_so_cau": ước lượng số câu hỏi và bài tập}"""

MAP_SCHEMA = {
    'type': 'object',
    'properties': {
        'tieu_de': {'type': 'string'}, 'lop': {'type': 'integer'}, 'loai': {'type': 'string'},
        'don_vi': {'type': 'string'}, 'tac_gia': {'type': 'string'}, 'nam_hoc': {'type': 'string'},
        'so_trang': {'type': 'integer'},
        'trang_chi_loi_giai': {'type': 'array', 'items': {'type': 'array', 'items': {'type': 'integer'}}},
        'trang_khong_co_cau_hoi': {'type': 'array', 'items': {'type': 'array', 'items': {'type': 'integer'}}},
        'uoc_so_cau': {'type': 'integer'},
    },
    'required': ['tieu_de', 'lop', 'so_trang', 'trang_chi_loi_giai', 'trang_khong_co_cau_hoi'],
}

ITEM_SCHEMA = {
    'type': 'object',
    'properties': {
        'so': {'type': 'string'}, 'trang': {'type': 'integer'}, 'lop': {'type': 'integer'}, 'bai': {'type': 'string'},
        'dang': {'type': 'string'}, 'loai': {'type': 'string', 'enum': list(TYPES)},
        'muc_do': {'type': 'array', 'items': {'type': 'string', 'enum': list(LEVELS)}},
        'de': {'type': 'string'}, 'phuong_an': {'type': 'array', 'items': {'type': 'string'}},
        'dap_an': {'type': 'string'}, 'loi_giai': {'type': 'string'}, 'co_loi_giai_goc': {'type': 'boolean'},
        'can_hinh': {'type': 'boolean'}, 'mo_ta_hinh': {'type': 'string'}, 'ghi_chu': {'type': 'string'},
    },
    'required': ['so', 'trang', 'lop', 'bai', 'dang', 'loai', 'muc_do', 'de', 'phuong_an', 'dap_an', 'loi_giai',
                 'co_loi_giai_goc', 'can_hinh'],
}
EXTRACT_SCHEMA = {'type': 'object', 'properties': {'cau': {'type': 'array', 'items': ITEM_SCHEMA}}, 'required': ['cau']}

VERIFY_SCHEMA = {
    'type': 'object',
    'properties': {'tra_loi': {'type': 'array', 'items': {'type': 'object', 'properties': {
        'id': {'type': 'string'}, 'dap_an': {'type': 'string'}}, 'required': ['id', 'dap_an']}}},
    'required': ['tra_loi'],
}


def extract_prompt(doc, a, b):
    sol = doc.get('trang_chi_loi_giai') or []
    note = ''
    if sol:
        note = 'Các trang chỉ có đáp án/lời giải: ' + ', '.join(f'{x[0]}–{x[1]}' for x in sol if len(x) == 2) + \
               ' (dùng để viết lời giải, không lấy câu hỏi từ đó).\n'
    return (f'TÀI LIỆU: {doc.get("tieu_de") or doc["ten_file"]}\n'
            f'Hãy chép các câu hỏi, bài tập có đề nằm ở TRANG {a} ĐẾN TRANG {b} của file PDF (trang đầu file là trang 1). '
            'Bỏ qua câu có đề nằm hoàn toàn ngoài các trang này.\n' + note +
            '\nDANH SÁCH BÀI HỌC (mã | tên bài | chương):\n' + lesson_list(doc.get('lop') or 0) +
            '\n\nTrả về JSON: {"cau": [ {"so", "trang", "lop", "bai", "dang", "loai", "muc_do", "de", "phuong_an", "dap_an", '
            '"loi_giai", "co_loi_giai_goc", "can_hinh", "mo_ta_hinh", "ghi_chu"}, ... ]}. Không có câu nào thì trả về {"cau": []}.')


def verify_prompt(items):
    rows = [{'id': it['id'], 'loai': it['loai'], 'de': it['de'], 'phuong_an': it['phuong_an']} for it in items]
    return ('Hãy tự giải độc lập từng câu dưới đây (đề không kèm đáp án). Với mỗi câu chỉ trả về đáp án cuối:\n'
            '- "mc": một chữ A, B, C hoặc D (phuong_an theo thứ tự là A, B, C, D);\n'
            '- "tf": 4 chữ Đ/S liền nhau cho 4 mệnh đề theo thứ tự;\n'
            '- "sa": chỉ một số, dấu phẩy thập phân;\n'
            '- "tl": kết quả cuối ngắn gọn của từng ý (ví dụ "a) x = 3; b) 12 cm"); câu chứng minh thì ghi "chứng minh".\n'
            'Giải cẩn thận, tự kiểm tra lại. Trả về JSON: {"tra_loi": [{"id": "...", "dap_an": "..."}]}\n\nCÁC CÂU:\n'
            + json.dumps(rows, ensure_ascii=False))


# ---------------------------------------------------------------- checking one record
def clean_item(raw, doc):
    """Return (record, problems). Problems are strings; a record with problems goes to the review file, not the bank file."""
    p = []
    it = {k: raw.get(k) for k in ITEM_SCHEMA['properties']}
    for k in ('so', 'bai', 'dang', 'loai', 'de', 'dap_an', 'loi_giai', 'mo_ta_hinh', 'ghi_chu'):
        it[k] = (it.get(k) or '').strip() if isinstance(it.get(k), str) else ('' if it.get(k) is None else str(it[k]))
    it['phuong_an'] = [str(x).strip() for x in (it.get('phuong_an') or [])]
    it['muc_do'] = [str(x).strip().upper() for x in (it.get('muc_do') or [])]
    it['can_hinh'] = bool(it.get('can_hinh'))
    it['co_loi_giai_goc'] = bool(it.get('co_loi_giai_goc'))
    try:
        it['trang'] = int(it.get('trang') or 0)
    except (TypeError, ValueError):
        it['trang'] = 0
    t = it['loai']
    if t not in TYPES:
        p.append(f'loại câu "{t}" không hợp lệ')
    if it['bai'] not in LESSON_IDS:
        p.append(f'mã bài "{it["bai"]}" không có trong danh sách')
    else:
        it['lop'] = LESSON_IDS[it['bai']]
    if not it['de']:
        p.append('thiếu đề')
    if not it['loi_giai']:
        p.append('thiếu lời giải')
    if not it['dap_an']:
        p.append('thiếu đáp án')
    need = 4 if t == 'tf' else 1
    if len(it['muc_do']) != need or any(x not in LEVELS for x in it['muc_do']):
        p.append(f'mức độ {it["muc_do"]} không hợp lệ')
    if t == 'mc':
        it['phuong_an'] = [re.sub(r'^\(?[A-Da-d][.):]\s*', '', x) for x in it['phuong_an']]
        it['dap_an'] = it['dap_an'].strip().strip('.').upper()[:1]
        if len(it['phuong_an']) != 4 or any(not x for x in it['phuong_an']):
            p.append('câu mc cần đúng 4 phương án')
        if it['dap_an'] not in 'ABCD' or not it['dap_an']:
            p.append('đáp án mc phải là A–D')
    elif t == 'tf':
        it['phuong_an'] = [re.sub(r'^\(?[a-dA-D][.)]\s*', '', x) for x in it['phuong_an']]
        key = re.sub(r'[^ĐSTFđs]', '', it['dap_an']).upper().replace('T', 'Đ').replace('F', 'S')
        it['dap_an'] = key
        if len(it['phuong_an']) != 4:
            p.append('câu tf cần đúng 4 mệnh đề')
        if not re.fullmatch(r'[ĐS]{4}', key):
            p.append('đáp án tf phải là 4 chữ Đ/S')
    elif t == 'sa':
        key = it['dap_an'].replace(' ', '')
        if not re.fullmatch(r'-?\d+(,\d+)?', key):
            p.append(f'đáp án sa "{it["dap_an"]}" không phải một số')
        it['dap_an'] = key
    else:
        it['phuong_an'] = []
    for k in ('de', 'loi_giai', 'dap_an'):
        if (it[k].count('$') - it[k].count('\\$')) % 2:
            p.append(f'số dấu $ trong {k} bị lẻ')
        if re.search(r'\\[(\[]', it[k]):
            p.append(f'{k} dùng \\( hoặc \\[')
    return it, p


def num_tokens(s):
    s = s.replace('{,}', ',')
    return sorted(round(float(x.replace(',', '.')), 6) for x in re.findall(r'-?\d+(?:,\d+)?', s))


def compare(it, other):
    t = it['loai']
    a, b = it['dap_an'], (other or '').strip()
    if not b:
        return 'khong_kiem'
    if t == 'mc':
        return 'khop' if b.upper()[:1] == a else 'lech'
    if t == 'tf':
        k = re.sub(r'[^ĐSTFđs]', '', b).upper().replace('T', 'Đ').replace('F', 'S')
        return 'khop' if k == a else 'lech'
    na, nb = num_tokens(a), num_tokens(b)
    if t == 'sa':
        return 'khop' if na and nb and abs(na[0] - nb[0]) < 1e-6 else 'lech'
    if not na or not nb:
        return 'khong_so_sanh'
    return 'khop' if na == nb else 'lech'


# ---------------------------------------------------------------- Gemini calls
class DailyQuota(Exception):
    pass


class TooLong(Exception):
    pass


class Gemini:
    def __init__(self, client, cfg, state):
        self.c, self.cfg, self.state = client, cfg, state
        self.model = None
        self.check_model = None
        self.last = 0.0

    def pick_model(self):
        names = []
        for m in self.c.models.list():
            acts = getattr(m, 'supported_actions', None) or []
            if not acts or 'generateContent' in acts:
                names.append(m.name.split('/')[-1])
        prefs = self.cfg['mo_hinh'] if isinstance(self.cfg['mo_hinh'], list) else [self.cfg['mo_hinh']]
        chosen = next((p for p in prefs if p in names), None)
        if not chosen:
            def ver(n):
                m = re.fullmatch(r'gemini-(\d+(?:\.\d+)?)-flash', n)
                return float(m.group(1)) if m else -1
            flash = sorted((n for n in names if ver(n) > 0), key=ver)
            chosen = flash[-1] if flash else None
        if not chosen:
            raise SystemExit('Không tìm thấy mô hình Gemini phù hợp. Các mô hình khoá API này dùng được: ' + ', '.join(names[:30]))
        self.model = chosen
        self.check_model = self.cfg.get('mo_hinh_kiem_tra') or chosen
        if self.check_model not in names:
            self.check_model = chosen
        return chosen

    def count(self):
        day = quota_day()
        used = self.state.setdefault('luot_goi', {})
        used[day] = used.get(day, 0) + 1
        cap = int(self.cfg.get('toi_da_lan_goi_moi_ngay') or 0)
        if cap and used[day] > cap:
            raise DailyQuota(f'đã đủ {cap} lượt gọi trong ngày theo cau-hinh.json')

    def ask(self, contents, schema, model=None, system=SYSTEM, thinking=None):
        from google.genai import errors
        gap = float(self.cfg.get('nghi_giua_hai_lan_goi_giay') or 0)
        tries = slow = net = 0
        use_schema = True
        while True:
            wait = self.last + gap - time.time()
            if wait > 0:
                time.sleep(wait)
            self.count()
            cfg = {'system_instruction': system, 'response_mime_type': 'application/json', 'temperature': 0.2}
            if use_schema:
                cfg['response_json_schema'] = schema
            if thinking and getattr(self, 'thinking_ok', True):
                cfg['thinking_config'] = {'thinking_level': thinking}
            try:
                self.last = time.time()
                r = self.c.models.generate_content(model=model or self.model, contents=contents, config=cfg)
            except errors.APIError as e:
                detail = json.dumps(getattr(e, 'details', None), ensure_ascii=False, default=str)
                if e.code == 429:
                    if re.search(r'PerDay|per day|daily', detail, re.I):
                        raise DailyQuota('Gemini báo hết hạn mức trong ngày')
                    m = re.search(r'retryDelay"?\s*:\s*"?(\d+)', detail)
                    delay = int(m.group(1)) + 2 if m else 65
                    tries += 1
                    if tries > 8:
                        raise DailyQuota('Gemini báo quá tải nhiều lần liền')
                    log(f'  Gemini báo gọi quá nhanh, nghỉ {delay} giây')
                    time.sleep(delay)
                    continue
                if e.code == 400 and 'thinking_config' in cfg and re.search(r'think', detail + str(e), re.I):
                    log('  mô hình không nhận mức suy nghĩ, gọi lại bình thường')
                    self.thinking_ok = False
                    continue
                if e.code == 400 and use_schema and re.search(r'schema', detail, re.I):
                    log('  mô hình không nhận mẫu JSON, gọi lại không kèm mẫu')
                    use_schema = False
                    continue
                if e.code in (500, 502, 503, 504) and tries < 4:
                    tries += 1
                    log(f'  Gemini lỗi tạm thời ({e.code}), thử lại sau {30 * tries} giây')
                    time.sleep(30 * tries)
                    continue
                raise
            except Exception as e:          # no answer in time, or the connection dropped
                name, text = type(e).__name__, str(e).lower()
                if 'timeout' in name.lower() or 'timed out' in text:
                    slow += 1
                    log(f'  Gemini chưa trả lời sau {int(self.cfg.get("cho_toi_da_giay") or 420)} giây'
                        + (', thử lại' if slow < 2 else ''))
                    if slow >= 2:
                        raise TooLong('Gemini trả lời quá lâu')
                    continue
                if any(k in name for k in ('Connect', 'RemoteProtocol', 'ReadError', 'WriteError')) or isinstance(e, ConnectionError):
                    net += 1
                    if net > 3:
                        raise
                    log('  mất kết nối mạng, thử lại sau 30 giây')
                    time.sleep(30)
                    continue
                raise
            return self.parse(r)

    @staticmethod
    def parse(r):
        text = getattr(r, 'text', None) or ''
        reason = ''
        try:
            reason = str(r.candidates[0].finish_reason)
        except Exception:
            pass
        try:
            return json.loads(text)
        except (json.JSONDecodeError, TypeError):
            s = re.sub(r'^```(?:json)?\s*|\s*```$', '', (text or '').strip())
            i, j = s.find('{'), s.rfind('}')
            if i >= 0 and j > i:
                try:
                    return json.loads(s[i:j + 1])
                except json.JSONDecodeError:
                    pass
            if 'MAX_TOKENS' in reason or len(text or '') > 20000:
                raise TooLong()
            raise ValueError('Gemini trả về không phải JSON: ' + (text or reason)[:200])


# ---------------------------------------------------------------- files
def list_sources(cfg):
    root = cfg['thu_muc_nguon']
    skip = [s.lower() for s in cfg.get('bo_qua_thu_muc') or []]
    out = []
    for d, dirs, files in os.walk(root):
        rel = os.path.relpath(d, root)
        if any(rel.lower().startswith(s) for s in skip if s):
            continue
        for f in files:
            if f.lower().endswith('.pdf'):
                out.append(os.path.join(d, f))
    prio = cfg.get('uu_tien_thu_muc') or []

    def key(p):
        rel = os.path.relpath(p, root)
        rank = next((i for i, s in enumerate(prio) if rel.startswith(s)), len(prio))
        return (rank, rel.lower())
    return sorted(out, key=key)


def page_count(path):
    from pypdf import PdfReader
    r = PdfReader(path)
    if r.is_encrypted:
        r.decrypt('')
    return len(r.pages)


def upload(client, path, code):
    with open(path, 'rb') as f:
        data = io.BytesIO(f.read())
    up = client.files.upload(file=data, config={'mime_type': 'application/pdf', 'display_name': code})
    for _ in range(120):
        st = str(getattr(up, 'state', '') or '')
        if 'ACTIVE' in st:
            return up
        if 'FAILED' in st:
            raise RuntimeError('Gemini không đọc được file PDF này')
        time.sleep(3)
        up = client.files.get(name=up.name)
    raise RuntimeError('Gemini xử lí file quá lâu')


def out_paths(cfg, doc):
    base = f'L{doc.get("lop") or "x"}-{doc["ma"]}-{slug(doc.get("tieu_de") or doc["ten_file"])}'
    d = cfg['thu_muc_ket_qua']
    os.makedirs(d, exist_ok=True)
    return os.path.join(d, base + '.jsonl'), os.path.join(d, base + '.meta.json'), os.path.join(d, base + '.can-xem.jsonl')


def read_jsonl(path):
    if not os.path.exists(path):
        return []
    with open(path, encoding='utf-8') as f:
        return [json.loads(l) for l in f if l.strip()]


def write_jsonl(path, rows):
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    os.replace(tmp, path)


# ---------------------------------------------------------------- one document
def process(g, cfg, state, path, save):
    code = doc_code(path)
    docs = state.setdefault('tai_lieu', {})
    doc = docs.setdefault(code, {'ma': code, 'ten_file': os.path.basename(path), 'trang_thai': 'moi'})
    doc['duong_dan'] = os.path.relpath(path, cfg['thu_muc_nguon'])
    if doc['trang_thai'] in ('xong', 'bo-qua'):
        return
    log(f'Tài liệu {code}: {doc["duong_dan"]}')
    if 'so_trang_file' not in doc:
        try:
            doc['so_trang_file'] = page_count(path)
        except Exception as e:
            doc['trang_thai'] = 'bo-qua'
            doc['ghi_chu'] = f'không đọc được PDF: {e}'
            log(f'  bỏ qua: {doc["ghi_chu"]}')
            save()
            return
    if os.path.getsize(path) > 48 * 1024 * 1024:
        doc['trang_thai'] = 'bo-qua'
        doc['ghi_chu'] = 'file lớn hơn 48 MB'
        save()
        return
    # upload (Gemini keeps a file 48 hours)
    up = doc.get('file_gemini')
    if not up or time.time() - up.get('luc', 0) > 40 * 3600:
        log(f'  tải file lên Gemini ({doc["so_trang_file"]} trang)')
        f = upload(g.c, path, code)
        doc['file_gemini'] = {'name': f.name, 'uri': f.uri, 'luc': time.time()}
        save()
    from google.genai import types
    part = types.Part.from_uri(file_uri=doc['file_gemini']['uri'], mime_type='application/pdf')

    # 1. map of the document
    if 'tieu_de' not in doc:
        log('  đọc lướt cả tài liệu')
        m = g.ask([part, MAP_PROMPT], MAP_SCHEMA, thinking=cfg.get('muc_suy_nghi_khi_chep') or None)
        for k in ('tieu_de', 'lop', 'loai', 'don_vi', 'tac_gia', 'nam_hoc', 'trang_chi_loi_giai', 'trang_khong_co_cau_hoi', 'uoc_so_cau'):
            doc[k] = m.get(k)
        total = doc['so_trang_file']
        skip = ranges_to_set(doc.get('trang_chi_loi_giai'), total) | ranges_to_set(doc.get('trang_khong_co_cau_hoi'), total)
        doc['phan'] = [{'trang': c, 'xong': False} for c in chunks_for(total, skip, int(cfg['so_trang_moi_lan']))]
        save()
        log(f'  {doc["tieu_de"]} · lớp {doc.get("lop")} · {len(doc["phan"])} phần · khoảng {doc.get("uoc_so_cau")} câu')
    res_path, meta_path, review_path = out_paths(cfg, doc)

    # 2. questions, a few pages at a time (a piece that is too long for one answer is cut in half)
    pieces = doc['phan']
    i = 0
    while i < len(pieces):
        piece = pieces[i]
        if piece['xong']:
            i += 1
            continue
        a, b = piece['trang']
        log(f'  trang {a}–{b}')
        try:
            data = g.ask([part, extract_prompt(doc, a, b)], EXTRACT_SCHEMA,
                         thinking=cfg.get('muc_suy_nghi_khi_chep') or None)
        except (TooLong, ValueError) as e:
            if b > a:
                mid = (a + b) // 2
                pieces[i:i + 1] = [{'trang': [a, mid], 'xong': False}, {'trang': [mid + 1, b], 'xong': False}]
                log(f'  câu trả lời quá dài hoặc hỏng, chia đôi thành {a}–{mid} và {mid + 1}–{b}')
                save()
                continue
            piece['xong'] = True
            piece['loi'] = str(e)[:200] or 'quá dài'
            log(f'  bỏ trang {a}: {piece["loi"]}')
            save()
            i += 1
            continue
        good, bad = read_jsonl(res_path), read_jsonl(review_path)
        n0 = len(good) + len(bad)
        for k, raw in enumerate(data.get('cau') or []):
            it, problems = clean_item(raw, doc)
            it['id'] = f'{code}-{a:03d}-{k + 1:02d}'
            it['ma_tai_lieu'] = code
            if problems or it['can_hinh']:
                it['van_de'] = problems + (['cần hình vẽ'] if it['can_hinh'] else [])
                bad.append(it)
            else:
                good.append(it)
        write_jsonl(res_path, good)
        write_jsonl(review_path, bad)
        piece['xong'] = True
        piece['so_cau'] = len(good) + len(bad) - n0
        save()
        log(f'    được {piece["so_cau"]} câu')
        i += 1

    # 3. independent re-solve of every good question
    good = read_jsonl(res_path)
    if cfg.get('kiem_tra_cheo'):
        todo = [it for it in good if 'kiem_tra' not in it]
        step = int(cfg.get('so_cau_moi_lan_kiem_tra') or 12)
        for s in range(0, len(todo), step):
            batch = todo[s:s + step]
            log(f'  giải lại độc lập {len(batch)} câu ({s + len(batch)}/{len(todo)})')
            try:
                ans = g.ask([verify_prompt(batch)], VERIFY_SCHEMA, model=g.check_model,
                            system='Bạn là giáo viên Toán THCS Việt Nam, giải toán cẩn thận và chính xác. Chỉ trả về JSON.')
            except (TooLong, ValueError) as e:
                log(f'    không kiểm được nhóm này: {e}')
                if doc.get('lan_kiem', 0) < 2:          # try this group again on the next run
                    continue
                ans = {'tra_loi': []}
            got = {str(x.get('id')): x.get('dap_an', '') for x in ans.get('tra_loi') or []}
            for it in batch:
                it['dap_an_kiem_tra'] = got.get(it['id'], '')
                it['kiem_tra'] = compare(it, it['dap_an_kiem_tra'])
            write_jsonl(res_path, good)
            save()
        left = [it for it in good if 'kiem_tra' not in it]
        if left:
            doc['lan_kiem'] = doc.get('lan_kiem', 0) + 1
            doc['trang_thai'] = 'cho-kiem-tra'
            save()
            log(f'  còn {len(left)} câu chưa giải lại được, lần chạy sau làm tiếp')
            return
    # 4. done
    stats = {}
    for it in good:
        stats[it.get('kiem_tra', 'khong_kiem')] = stats.get(it.get('kiem_tra', 'khong_kiem'), 0) + 1
    meta = {k: doc.get(k) for k in ('ma', 'ten_file', 'duong_dan', 'tieu_de', 'lop', 'loai', 'don_vi', 'tac_gia', 'nam_hoc', 'so_trang_file')}
    meta.update({'so_cau': len(good), 'can_xem': len(read_jsonl(review_path)), 'kiem_tra': stats, 'mo_hinh': g.model,
                 'mo_hinh_kiem_tra': g.check_model, 'xong_luc': dt.datetime.now().isoformat(timespec='seconds'), 'phien_ban': VERSION})
    write_json(meta_path, meta)
    doc['trang_thai'] = 'xong'
    doc['so_cau'] = len(good)
    doc['kiem_tra'] = stats
    try:
        g.c.files.delete(name=doc['file_gemini']['name'])
    except Exception:
        pass
    save()
    copy_out(cfg, [res_path, meta_path, review_path])
    log(f'  XONG: {len(good)} câu đạt, {meta["can_xem"]} câu cần xem; kiểm tra chéo {stats}')


def copy_out(cfg, paths):
    dst = cfg.get('chep_them_sang')
    if not dst:
        return
    import shutil
    try:
        os.makedirs(dst, exist_ok=True)
        for p in paths:
            if os.path.exists(p):
                shutil.copy2(p, os.path.join(dst, os.path.basename(p)))
    except OSError as e:
        log(f'  không chép được sang {dst}: {e}')


# ---------------------------------------------------------------- report
def report(cfg, state):
    docs = list(state.get('tai_lieu', {}).values())
    srcs = list_sources(cfg)
    lines = [f'BÁO CÁO GEMINI · {dt.datetime.now().strftime("%H:%M %d/%m/%Y")}',
             f'Nguồn: {cfg["thu_muc_nguon"]} ({len(srcs)} file PDF, bỏ qua thư mục: {", ".join(cfg.get("bo_qua_thu_muc") or []) or "không"})',
             f'Kết quả: {cfg["thu_muc_ket_qua"]}']
    done = [d for d in docs if d.get('trang_thai') == 'xong']
    total = sum(d.get('so_cau', 0) for d in done)
    lines.append(f'Đã xong {len(done)}/{len(srcs)} tài liệu, {total} câu.')
    day = quota_day()
    lines.append(f'Lượt gọi Gemini hôm nay (theo giờ Mỹ): {state.get("luot_goi", {}).get(day, 0)}')
    if state.get('nghi_den'):
        t = dt.datetime.fromisoformat(state['nghi_den'])
        if t > now_utc():
            lines.append(f'Đang chờ hạn mức mới đến {vn(t)} (giờ Việt Nam).')
    lines.append('')
    for d in sorted(docs, key=lambda d: d.get('duong_dan', '')):
        parts = d.get('phan') or []
        lines.append(f'[{d.get("trang_thai")}] {d.get("duong_dan")} · {sum(p["xong"] for p in parts)}/{len(parts)} phần · '
                     f'{d.get("so_cau", sum(p.get("so_cau", 0) for p in parts))} câu' + (f' · kiểm tra {d["kiem_tra"]}' if d.get('kiem_tra') else '')
                     + (f' · {d["ghi_chu"]}' if d.get('ghi_chu') else ''))
    text = '\n'.join(lines) + '\n'
    with open(os.path.join(HERE, 'bao-cao.txt'), 'w', encoding='utf-8') as f:
        f.write(text)
    return text


# ---------------------------------------------------------------- main
def make_client(cfg=None):
    key = os.environ.get('GEMINI_API_KEY') or os.environ.get('GOOGLE_API_KEY')
    kf = os.path.join(HERE, 'khoa-api.txt')
    if not key and os.path.exists(kf):
        key = open(kf, encoding='utf-8').read().strip()
    if not key:
        raise SystemExit('Chưa có khoá API Gemini. Chạy CAI-DAT.bat và dán khoá API lấy ở https://aistudio.google.com/apikey')
    from google import genai
    wait = int((cfg or {}).get('cho_toi_da_giay') or 420)
    return genai.Client(api_key=key, http_options={'timeout': wait * 1000})


def pid_alive(pid):
    """Is the program that wrote dang-chay.lock still running? (Closing its window leaves the lock behind.)"""
    try:
        pid = int(pid)
    except (TypeError, ValueError):
        return False
    if os.name == 'nt':
        import ctypes
        k = ctypes.windll.kernel32
        h = k.OpenProcess(0x1000, False, pid)
        if not h:
            return False
        code = ctypes.c_ulong()
        ok = k.GetExitCodeProcess(h, ctypes.byref(code))
        k.CloseHandle(h)
        return bool(ok) and code.value == 259
    try:
        os.kill(pid, 0)
        return True
    except OSError:
        return False


def main(argv):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    cfg = load_cfg()
    state_path = os.path.join(HERE, 'trang-thai.json')
    state = read_json(state_path, {})
    save = lambda: write_json(state_path, state)
    if '--bao-cao' in argv:
        print(report(cfg, state))
        return 0
    lock = os.path.join(HERE, 'dang-chay.lock')
    if os.path.exists(lock):
        try:
            other = open(lock).read().strip()
        except OSError:
            other = ''
        if pid_alive(other) and str(os.getpid()) != other:
            print('Chương trình đang chạy ở một cửa sổ khác. Đợi cửa sổ đó xong, hoặc đóng nó rồi chạy lại.')
            return 0
    if state.get('nghi_den') and '--kiem-tra' not in argv:
        t = dt.datetime.fromisoformat(state['nghi_den'])
        if t > now_utc():
            print(f'Hôm nay đã dùng hết hạn mức Gemini. Lần chạy sau từ {vn(t)} (giờ Việt Nam) sẽ làm tiếp.')
            return 0
    with open(lock, 'w') as f:
        f.write(str(os.getpid()))
    try:
        g = Gemini(make_client(cfg), cfg, state)
        model = g.pick_model()
        srcs = list_sources(cfg)
        if '--kiem-tra' in argv:
            print(f'Khoá API dùng được. Mô hình soạn câu: {model}; mô hình giải lại: {g.check_model}.')
            print(f'Tìm thấy {len(srcs)} file PDF trong {cfg["thu_muc_nguon"]}:')
            for p in srcs[:200]:
                print('  ' + os.path.relpath(p, cfg['thu_muc_nguon']))
            return 0
        log(f'Bắt đầu · mô hình {model} · {len(srcs)} file PDF')
        for path in srcs:
            before = state.get('tai_lieu', {}).get(doc_code(path), {}).get('trang_thai')
            try:
                process(g, cfg, state, path, save)
            except DailyQuota as e:
                state['nghi_den'] = next_reset().isoformat()
                save()
                log(f'Dừng: {e}. Lần chạy sau từ {vn(next_reset())} (giờ Việt Nam) sẽ làm tiếp.')
                break
            except Exception as e:
                log(f'  LỖI với file này: {e}')
                with open(LOG, 'a', encoding='utf-8') as f:
                    f.write(traceback.format_exc() + '\n')
                d = state.get('tai_lieu', {}).get(doc_code(path))
                if d is not None:
                    d['so_loi'] = d.get('so_loi', 0) + 1
                    if d['so_loi'] >= 3:
                        d['trang_thai'] = 'bo-qua'
                        d['ghi_chu'] = f'lỗi 3 lần: {str(e)[:150]}'
                    save()
                continue
            if '--mot-file' in argv and before != 'xong' and state['tai_lieu'][doc_code(path)]['trang_thai'] == 'xong':
                break
        else:
            log('Đã làm hết các file hiện có.')
        save()
        report(cfg, state)
        return 0
    finally:
        try:
            os.remove(lock)
        except OSError:
            pass


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
