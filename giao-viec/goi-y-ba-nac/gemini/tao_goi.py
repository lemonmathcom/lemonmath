# -*- coding: utf-8 -*-
"""Đóng gói việc soạn gợi ý ba nấc cho Gemini (chạy trong repo, sau khi npm run build).
  python3 giao-viec/goi-y-ba-nac/gemini/tao_goi.py <thư mục ra>
Mỗi gói một tệp .txt tự đủ (tiêu chuẩn + kiến thức chương + câu hỏi); gói có hình kèm một tệp .png ghép các hình, ghi mã câu trên từng hình.
du-lieu.json (mã câu → key, đề, giá trị phương án, đáp án trên web) chỉ để chấm, không gửi cho Gemini."""
import html, io, json, os, re, shutil, subprocess, sys, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(HERE + '/../../..'); sys.path.insert(0, os.path.dirname(HERE)); sys.path.insert(0, HERE)
from dung import value
from cham import bam, tex_so, tinh

CHUONG = [('HB', 'functions-quadratics'), ('VT', 'vectors'), ('MT', 'statements-sets'), ('DT', 'combinatorics'), ('TK', 'statistics'), ('XS', 'probability'), ('TD', 'coordinate-geometry')]
MOI_GOI, MOI_GOI_HINH = 20, 9

def tex_gon(t):
    """Bỏ phần rườm rà của công thức chuyển từ Word để đề dễ đọc; không đổi nghĩa."""
    t = html.unescape(t).strip()
    t = re.sub(r'\\overset\s*\\(?:rightarrow|to)\s*', r'\\overrightarrow', t).replace(r'\overrightarrow {', r'\overrightarrow{')
    for _ in range(4):
        t = re.sub(r'\{\s*\\rm\s*\{([^{}]*)\}\s*\}', lambda m: r'\mathrm{' + m[1].strip() + '}' if m[1].strip() else '', t)
        t = re.sub(r'\{\s*\\rm\s+([^{}]*)\}', lambda m: r'\mathrm{' + m[1].strip() + '}', t)
        t = re.sub(r'\\begin\{array\}\{l\}((?:(?!\\\\|&|\\begin).)*?)\\end\{array\}', r'\1', t)
    t = re.sub(r'(?:\\mathrm\{([^{}]*)\}\s*){2,}', lambda m: r'\mathrm{' + ''.join(re.findall(r'\\mathrm\{([^{}]*)\}', m[0])) + '}', t)
    t = t.replace(r'\sqrt[]', r'\sqrt').replace(r'{\text{–}}', '-').replace('{}^', '^')
    t = re.sub(r'\\left\s*([(\[|])\s*\{([^{}]*)\}\s*\\right\s*([)\]|])', r'\1\2\3', t)
    def gon(m): return r'\left' + m[1] + m[2] + r'\right' + m[3] if m[2].count('{') == m[2].count('}') and r'\left' not in m[2] else m[0]
    for _ in range(3): t = re.sub(r'\\left\s*([(\[|])\s*\{((?:(?!\\left).)*?)\}\s*\\right\s*([)\]|])', gon, t)
    t = re.sub(r'\\left\s*\\\{((?:(?!\\left|\\frac|\\dfrac).)*?)\\right\s*\\\}', r'\\{\1\\}', t)
    t = re.sub(r'\\(?:,|;|!)', ' ', t); t = re.sub(r'\s+', ' ', t)
    t = re.sub(r'([({\[^_])\s+', r'\1', t); t = re.sub(r'\s+([)}\],;.^_])', r'\1', t); t = re.sub(r'\\(frac|dfrac|sqrt|overrightarrow|widehat)\s+\{', r'\\\1{', t)
    return re.sub(r'\}\s+\{', '}{', t).strip()

def chu(h, hinh):
    """HTML của câu hỏi thành chữ + $công thức$; hình thành [HÌNH k], địa chỉ hình ghi vào danh sách hinh."""
    giu = []
    def cat(s): giu.append(s); return f'\x01{len(giu) - 1}\x02'
    h = re.sub(r'<span class="tex"[^>]*>([\s\S]*?)</span>', lambda m: cat('$' + tex_gon(m[1]) + '$'), h)
    def anh(m): hinh.append(m[0]); return cat(f' [HÌNH {len(hinh)}] ')
    h = re.sub(r'<svg[\s\S]*?</svg>|<img[^>]*>', anh, h)
    def bang(m):
        rows = [[re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', c)).strip() for c in re.findall(r'<t[hd][^>]*>([\s\S]*?)</t[hd]>', r)] for r in re.findall(r'<tr[^>]*>([\s\S]*?)</tr>', m[0])]
        return '\n' + '\n'.join('| ' + ' | '.join(r) + ' |' for r in rows if any(r)) + '\n'
    h = re.sub(r'<table[\s\S]*?</table>', bang, h); h = re.sub(r'<br\s*/?>|</p>|</li>|</div>', '\n', h); h = html.unescape(re.sub(r'<[^>]+>', ' ', h))
    h = re.sub(r'[ \t\u00a0]+', ' ', h); h = re.sub(r'\x01(\d+)\x02', lambda m: giu[int(m[1])], h)
    return re.sub(r' *\n[ \n]*', '\n', h).strip()

def le_so(o):
    m = re.search(r'(\d)(?:\{,\}|,|\.)(\d+)', re.sub(r'\s', '', o)); return len(m[2]) if m else 0
def gia_tri(o_html, o):
    if re.search(r'[;<>=≤≥]|\\(?:le|ge|cup|in|vec|over|pm|infty)|%', re.sub(r'^\$?\s*[A-Za-z]\w*\s*=', '', o)): return None
    try: v = value(o_html.replace('{,}', ','))
    except Exception: v = None
    if v is None and o.count('$') == 2 and o.strip('. ').startswith('$') and o.strip('. ').endswith('$'):     # 8!, tổ hợp, phân số viết tắt
        try: v = tinh(tex_so(o.strip('. $')))
        except Exception: return None
    return None if v is None else float(v)

def cau(x):
    hinh = []; q = chu(x['it']['q'], hinh); o = []
    for h in x['it']['o']: o.append(re.sub(r'\s*\n\s*', ' ', chu(h, hinh)))
    gt = [gia_tri(h, t) for h, t in zip(x['it']['o'], o)]
    if '\\pi' in ''.join(o): gt = [None] * 4
    return dict(key=x['ref']['key'], muc=x['ref'].get('level') or x['it'].get('v', ''), q=q, o=o, gt=gt, le=[le_so(t) for t in o], da=x['it']['k']), hinh

def lay_hinh(tag):
    """Dữ liệu PNG/JPEG/WebP của một hình."""
    if tag.startswith('<svg'): raw = tag.encode()
    else:
        src = html.unescape(re.search(r'src="([^"]+)"', tag)[1]); p = REPO + '/dist' + src if src.startswith('/') else ''
        if p and os.path.exists(p): raw = open(p, 'rb').read()
        else: raw = urllib.request.urlopen(urllib.request.Request(('https://lemonmath.com' if src.startswith('/') else '') + src, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()
    if raw.lstrip()[:5] in (b'<svg ', b'<?xml') or raw.lstrip().startswith(b'<svg'): raw = subprocess.run(['rsvg-convert', '-z', '2', '-b', 'white'], input=raw, capture_output=True, check=True).stdout
    return raw
def ghep_hinh(ds, out):
    """ds: [(nhãn, dữ liệu ảnh)] → một tờ PNG, mỗi ô có nhãn."""
    from PIL import Image, ImageDraw, ImageFont
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26); o = []
    for ten, raw in ds:
        im = Image.open(io.BytesIO(raw)).convert('RGBA'); nen = Image.new('RGBA', im.size, 'white'); nen.alpha_composite(im); im = nen.convert('RGB')
        k = min(560 / im.width, 520 / im.height, 3); im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS); o.append((ten, im))
    cot = 3; W = 600; hang = [o[i:i + cot] for i in range(0, len(o), cot)]; cao = [max(im.height for _, im in h) + 70 for h in hang]
    to = Image.new('RGB', (W * min(cot, len(o)), sum(cao)), 'white'); d = ImageDraw.Draw(to); y = 0
    for h, c in zip(hang, cao):
        for i, (ten, im) in enumerate(h):
            d.rectangle([i * W + 3, y + 3, (i + 1) * W - 4, y + c - 4], outline='#888', width=2); d.text((i * W + 16, y + 12), ten, fill='#c00000', font=font); to.paste(im, (i * W + 20, y + 54))
        y += c
    to.save(out)

def viet_goi(goi, ten_chuong, kien_thuc, ds, co_hinh, tu_sinh):
    tc = open(HERE + '/TIEU-CHUAN.txt', encoding='utf8').read().strip()
    s = tc.replace('{{GOI}}', goi).replace('{{SO_CAU}}', str(len(ds))).replace('{{DAU}}', ds[0][0]).replace('{{CUOI}}', ds[-1][0])
    s += f'\n\n\nPHẦN 8. KIẾN THỨC CỦA CHƯƠNG: {ten_chuong}\n\n' + kien_thuc.strip() + f'\n\n\nPHẦN 9. {len(ds)} CÂU CẦN LÀM (gói {goi})\n'
    if co_hinh: s += f'\nGói này có hình. Tệp {goi}.png ghép các hình, mỗi ô ghi mã câu. [HÌNH 1] của câu {ds[0][0]} là ô "{ds[0][0]} · hình 1". Đọc kĩ hình trước khi giải.\n'
    if tu_sinh: s += '\nCác câu trong gói này cùng vài dạng, chỉ khác số liệu. Câu cùng dạng thì dùng cùng một lời, thay số cho đúng. Vẫn phải giải và kiểm từng câu.\n'
    for ma, c in ds: s += f'\n### {ma} (mức {c["muc"]})\n{c["q"]}\n' + '\n'.join(f'{L}. {o}' for L, o in zip('ABCD', c['o'])) + '\n'
    return s + f'\n\nHẾT. Bây giờ làm đủ {len(ds)} câu, từ {ds[0][0]} đến {ds[-1][0]}, đúng khuôn ở Phần 5.\n'

def main(out):
    if os.path.exists(out): shutil.rmtree(out)
    os.makedirs(out + '/goi'); os.makedirs(out + '/goi-tu-sinh'); du = dict(goi={}, cau={}, ten={}); bang = []
    kt = re.split(r'^=== (\w\w) \| (.+)$', open(HERE + '/KIEN-THUC.txt', encoding='utf8').read(), flags=re.M); kt = {kt[i]: (kt[i + 1].strip(), kt[i + 2]) for i in range(1, len(kt), 3)}
    tu_sinh_all, rieng_all = [], []
    for pre, ch in CHUONG:
        tmp = out + '/cau.json'; subprocess.run(['node', HERE + '/../lay-cau.js', 'g10', ch, tmp], check=True, capture_output=True); I = json.load(open(tmp)); os.remove(tmp)
        rieng, hinh_ds, ts = [], [], []; n = 0
        for x in I:
            c, h = cau(x)
            if x['ref'].get('generated'): ts.append(c); continue
            n += 1; ma = f'{pre}-{n:03d}'; (hinh_ds if h else rieng).append((ma, c, h))
        rieng_all.append((pre, rieng)); lo = [(f'{pre}-{i // MOI_GOI + 1:02d}', rieng[i:i + MOI_GOI], '') for i in range(0, len(rieng), MOI_GOI)]
        if len(lo) > 1 and len(lo[-1][1]) < 7: du_ra = lo.pop(); lo[-1] = (lo[-1][0], lo[-1][1] + du_ra[1], '')
        lo += [(f'{pre}-H{i // MOI_GOI_HINH + 1}', hinh_ds[i:i + MOI_GOI_HINH], 'h') for i in range(0, len(hinh_ds), MOI_GOI_HINH)]
        ts.sort(key=lambda c: re.sub(r'\d+', '0', c['q'])); ts = [(f'{pre}-T-{i:03d}', c, []) for i, c in enumerate(ts, 1)]
        tu_sinh_all += [(f'{pre}-T{i // 25 + 1:02d}', ts[i:i + 25], 't', pre) for i in range(0, len(ts), 25)]
        for goi, ds, loai in lo: ghi(out, du, kt, goi, ds, loai, pre)
        bang.append((pre, kt[pre][0], len(rieng) + len(hinh_ds), len([g for g in lo if g[2] == '']), len([g for g in lo if g[2]]), len(ts)))
    for goi, ds, loai, pre in tu_sinh_all: ghi(out, du, kt, goi, ds, loai, pre)
    json.dump(du, open(out + '/du-lieu.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    for r in bang: print(*r, sep=' | ')
    tay = viet_tay(out, kt, rieng_all); doc_ = open(HERE + '/DOC-TRUOC.txt', encoding='utf8').read()
    for a, b in (('{{SO_TEP}}', len(tay)), ('{{SO_CAU_TAY}}', f'{sum(tay):,}'.replace(',', '.')), ('{{SO_LUOT}}', sum(-(-n // MOI_GOI) for n in tay))): doc_ = doc_.replace(a, str(b))
    open(out + '/DOC-TRUOC.txt', 'w', encoding='utf-8-sig', newline='\r\n').write(doc_); shutil.copy(HERE + '/GEMINI.md', out)
    for f in ('cham.py', 'chay_goi_y.py'): shutil.copy(HERE + '/' + f, out)
    for f in os.listdir(HERE + '/may'): shutil.copy(HERE + '/may/' + f, out)
    os.makedirs(out + '/ket-qua'); open(out + '/ket-qua/LUU-BAI-GEMINI-VAO-DAY.log', 'w').close()
    print(len(du['goi']), 'gói', len(du['cau']), 'câu')
def viet_tay(out, kt, rieng_all):
    """dan-tay/: mỗi chương một tệp chữ, Gemini trả lời 20 câu một lượt."""
    os.makedirs(out + '/dan-tay'); so = []
    for i, (pre, ds) in enumerate(rieng_all, 1):
        t = viet_goi(f'chương {pre}', kt[pre][0], kt[pre][1], [(m, c) for m, c, _ in ds], False, False)
        luat = f'''CÁCH TRẢ LỜI: tệp này có {len(ds)} câu. Mỗi lượt làm đúng {MOI_GOI} câu theo thứ tự trong Phần 9, rồi dừng.
Khi được nhắn "tiếp" thì làm {MOI_GOI} câu kế tiếp, không nhắc lại gì. Lượt cuối làm nốt số câu còn lại và ghi HẾT CHƯƠNG ở ngoài khung mã.
Chỗ nào bên dưới ghi {len(ds)} câu hoặc {len(ds)} khối thì hiểu là số câu của lượt đó.'''
        dau, sau = t.split('\n', 1); k = sau.rindex('\n\nHẾT. Bây giờ')
        open(f'{out}/dan-tay/{i}-{pre}.txt', 'w', encoding='utf8').write(dau + '\n\n' + luat + '\n' + sau[:k] + f'\n\nHẾT. Bây giờ làm {MOI_GOI} câu đầu tiên, từ {ds[0][0]}, đúng khuôn ở Phần 5.\n'); so.append(len(ds))
    return so
def ghi(out, du, kt, goi, ds, loai, pre):
    du['goi'][goi] = [m for m, _, _ in ds]; du['ten'][goi] = kt[pre][0]
    for m, c, _ in ds: du['cau'][m] = dict(c, da=bam(m, c['da']))
    open(f'{out}/goi{"-tu-sinh" if loai == "t" else ""}/{goi}.txt', 'w', encoding='utf8').write(viet_goi(goi, kt[pre][0], kt[pre][1], [(m, c) for m, c, _ in ds], loai == 'h', loai == 't'))
    if loai == 'h': ghep_hinh([(f'{m} · hình {i}', lay_hinh(t)) for m, _, h in ds for i, t in enumerate(h, 1)], f'{out}/goi/{goi}.png')
if __name__ == '__main__': main(sys.argv[1])
