# -*- coding: utf-8 -*-
"""Gửi từng gói cho Gemini qua khoá API, chấm ngay, tự nhờ sửa câu chưa đạt. Chạy lại lúc nào cũng được: làm tiếp chỗ còn dở.
  python chay_goi_y.py            làm hết các gói          python chay_goi_y.py --thu        chỉ làm gói đầu tiên
  python chay_goi_y.py --goi HB-03   làm một gói             python chay_goi_y.py --kiem-tra   thử khoá API
  --lich: do lịch Windows gọi mỗi giờ; làm xong hết thì tự gỡ lịch"""
import datetime as dt, io, json, os, re, sys, time
import cham as K

TEN_LICH = 'Lemonmath goi y ba nac'

HERE = os.path.dirname(os.path.abspath(__file__)); KQ = os.path.join(HERE, 'ket-qua'); ST = os.path.join(HERE, 'trang-thai.json')
MAC_DINH = {'mo_hinh': ['gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash'], 'nghi_giua_hai_lan_goi_giay': 13, 'cho_toi_da_giay': 900, 'so_lan_sua': 2}

class HetHanMuc(Exception): pass
class QuaLau(Exception): pass

def log(s):
    s = f'[{dt.datetime.now():%H:%M:%S}] {s}'; print(s, flush=True)
    with io.open(os.path.join(HERE, 'nhat-ky.txt'), 'a', encoding='utf-8') as f: f.write(f'{dt.date.today()} {s}\n')
def ngay_my(): return (dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=8)).date().isoformat()   # hạn mức Gemini tính theo giờ Mỹ
def doc(p, macdinh):
    try: return K.doc_json(p)
    except FileNotFoundError: return macdinh
def ghi(p, d):
    with io.open(p + '.tmp', 'w', encoding='utf-8') as f: json.dump(d, f, ensure_ascii=False, indent=1)
    os.replace(p + '.tmp', p)

class May:
    """Gọi Gemini; hết hạn mức ngày của một mô hình thì chuyển sang mô hình kế tiếp."""
    def __init__(self, client, cfg, st):
        self.c, self.cfg, self.st, self.lan_cuoi, self.ban = client, cfg, st, 0, {}
        names = [m.name.split('/')[-1] for m in client.models.list()]
        pick = [m for m in cfg['mo_hinh'] if m in names]
        extra = sorted((n for n in names if re.fullmatch(r'gemini-\d+(\.\d+)?-(flash|hydrogen)', n) and n not in pick), key=lambda n: -float(re.search(r'\d+(\.\d+)?', n)[0]))
        self.ds = pick + extra
        if not self.ds: raise SystemExit('Khoá API này không có mô hình phù hợp. Các mô hình có: ' + ', '.join(names[:40]))
    def mo_hinh(self):
        het = self.st.setdefault('het', {})
        con = [m for m in self.ds if het.get(m) not in (ngay_my(), 'bo')]
        if not con: raise HetHanMuc()
        while True:
            for m in con:
                if self.ban.get(m, 0) <= time.time(): return m
            cho = min(self.ban[m] for m in con) - time.time(); log(f'  Mọi mô hình đang quá tải, nghỉ {int(max(cho, 1) // 60) + 1} phút'); time.sleep(max(cho, 1) + 1)
    def hoi(self, chu, anh=None):
        from google.genai import errors, types
        parts = ([types.Part.from_bytes(data=anh, mime_type='image/png')] if anh else []) + [types.Part.from_text(text=chu)]; loi = cham_ = 0
        while True:
            m = self.mo_hinh(); time.sleep(max(0, self.lan_cuoi + self.cfg['nghi_giua_hai_lan_goi_giay'] - time.time())); self.lan_cuoi = time.time()
            try:
                r = self.c.models.generate_content(model=m, contents=[types.Content(role='user', parts=parts)], config=types.GenerateContentConfig(max_output_tokens=65000))
                t = r.text or ''
                if t.strip(): return t
                loi += 1; log('  Gemini trả lời trống, hỏi lại')
                if loi > 3: raise QuaLau()
            except errors.APIError as e:
                d = json.dumps(getattr(e, 'details', None), ensure_ascii=False, default=str) + str(e)
                if e.code == 429 and re.search(r'limit"?\s*:\s*"?0\b|quotaValue"?\s*:\s*"?0\b', d): self.st['het'][m] = ngay_my(); log(f'  Mô hình {m} không có trong gói miễn phí, chuyển mô hình khác'); continue
                if e.code == 429 and re.search(r'PerDay|per day|daily', d, re.I): self.st['het'][m] = ngay_my(); ghi(ST, self.st); log(f'  Hết hạn mức hôm nay của {m}, chuyển mô hình khác'); continue
                if e.code == 429 or e.code >= 500:
                    loi += 1
                    if loi >= 2: self.ban[m] = time.time() + 1200; loi = 0; log(f'  {m} đang quá tải, dùng mô hình khác, 20 phút sau thử lại'); continue
                    s = re.search(r'retryDelay"?\s*:\s*"?(\d+)', d); n = int(s[1]) + 3 if s else 15; log(f'  Gemini báo bận ({e.code}), nghỉ {n} giây'); time.sleep(n); continue
                if e.code == 404: self.st['het'][m] = 'bo'; continue
                raise
            except QuaLau: raise
            except Exception as e:
                ten = type(e).__name__.lower() + str(e).lower(); cham_ += 1
                if 'time' in ten and cham_ >= 2: raise QuaLau()
                if cham_ > 4: raise
                log('  Chưa có trả lời, thử lại sau 20 giây'); time.sleep(20)

def tim(goi, duoi):
    for d in ('goi', 'goi-tu-sinh'):
        p = os.path.join(HERE, d, goi + duoi)
        if os.path.exists(p): return p
def luu(goi, t):
    os.makedirs(KQ, exist_ok=True); n = 1
    while True:
        p = os.path.join(KQ, f'{goi}-ketqua' + (f'-{n}' if n > 1 else '') + '.txt')
        if not os.path.exists(p): break
        n += 1
    with io.open(p, 'w', encoding='utf-8') as f: f.write(t)
def con_lai(du, goi, giai_lai):
    """Các câu còn phải nhờ Gemini làm: chưa có, chưa đạt, hoặc khác đáp án trên web mà chưa được giải lại."""
    got = K.cham_goi(du, goi, KQ); ds = []
    for ma in du['goi'][goi]:
        if ma not in got: ds.append((ma, ['chưa có bài làm của câu này'], None)); continue
        errs, _, b = got[ma]; errs = list(errs)
        if (K.lech(du, ma, b) or b.get('DAPAN') == '?') and ma not in giai_lai: errs.append(K.GIAI_LAI)
        if errs: ds.append((ma, errs, b))
    return ds

def lam(may, du, cfg, st, goi):
    chu = io.open(tim(goi, '.txt'), encoding='utf-8').read(); anh = tim(goi, '.png'); anh = open(anh, 'rb').read() if anh else None
    s = st.setdefault('goi', {}).setdefault(goi, {'lan': 0, 'giai_lai': []}); ds = du['goi'][goi]
    if len(con_lai(du, goi, ds)) == len(ds) and not K.cham_goi(du, goi, KQ):
        log(f'Gói {goi}: {du["ten"][goi]}, {len(ds)} câu ({may.mo_hinh()})')
        try: luu(goi, may.hoi(chu, anh))
        except QuaLau:
            log('  Gói dài quá, chia đôi'); h = len(ds) // 2
            for p in (ds[:h], ds[h:]): luu(goi, may.hoi(chu + f'\n\nLẦN NÀY CHỈ LÀM {len(p)} CÂU, từ {p[0]} đến {p[-1]}.\n', anh))
    while True:
        cl = con_lai(du, goi, s['giai_lai'])
        if not cl or s['lan'] >= cfg['so_lan_sua']: break
        s['lan'] += 1; log(f'  Nhờ sửa {len(cl)} câu (lần {s["lan"]})')
        tc = chu[:chu.index('PHẦN 9.')]
        luu(goi, may.hoi(tc + f'\n\nPHẦN 9. {len(cl)} CÂU CẦN LÀM LẠI\n\n' + K.loi_nhan_sua(du, cl), anh))
        s['giai_lai'] += [ma for ma, e, _ in cl if K.GIAI_LAI in e]; ghi(ST, st)
    s['xong'] = True; ghi(ST, st); dat = len(ds) - sum(1 for _, e, _ in con_lai(du, goi, ds)); log(f'  {goi}: đạt {dat} trong {len(ds)} câu')

def tao_client(cfg):
    key = os.environ.get('GEMINI_API_KEY') or os.environ.get('GOOGLE_API_KEY'); p = os.path.join(HERE, 'khoa-api.txt')
    if not key and os.path.exists(p): key = io.open(p, encoding='utf-8').read().strip()
    if not key: raise SystemExit('Chưa có khoá API Gemini trên máy này. Bấm đúp CAI-DAT.bat trước.')
    from google import genai
    return genai.Client(api_key=key, http_options={'timeout': int(cfg['cho_toi_da_giay']) * 1000})

KHOA = os.path.join(HERE, 'dang-chay.lock')
def con_song(pid):
    if os.name == 'nt':
        import ctypes
        k = ctypes.windll.kernel32; h = k.OpenProcess(0x1000, False, pid)
        if not h: return False
        c = ctypes.c_ulong(); ok = k.GetExitCodeProcess(h, ctypes.byref(c)); k.CloseHandle(h); return bool(ok) and c.value == 259
    try: os.kill(pid, 0); return True
    except OSError: return False
def dang_chay():
    """Có cửa sổ khác đang làm không. Cửa sổ bị đóng ngang thì khoá cũ không tính."""
    try: pid = int(open(KHOA).read())
    except (OSError, ValueError): return False
    return pid != os.getpid() and con_song(pid)
def cham_khoa():
    with open(KHOA, 'w') as f: f.write(str(os.getpid()))
def go_lich():
    if os.name == 'nt':
        import subprocess
        subprocess.run(['schtasks', '/delete', '/tn', TEN_LICH, '/f'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def main(argv, client=None):
    if sys.stdout is None: sys.stdout = sys.stderr = open(os.devnull, 'w')      # chạy ngầm theo lịch
    try: sys.stdout.reconfigure(encoding='utf-8')
    except Exception: pass
    cfg = dict(MAC_DINH, **doc(os.path.join(HERE, 'cau-hinh.json'), {})); st = doc(ST, {}); du = K.doc_json(os.path.join(HERE, 'du-lieu.json'))
    can = [g for g in du['goi'] if not st.get('goi', {}).get(g, {}).get('xong')]
    if '--kiem-tra' not in argv and '--goi' not in argv and not can: go_lich(); print('Đã làm xong mọi gói. Gửi GUI-CLAUDE.zip cho Claude.'); K.main(); return 0
    if '--kiem-tra' not in argv and dang_chay(): print('Chương trình đang chạy ở một cửa sổ khác, để nó làm tiếp.'); return 0
    try: may = May(client or tao_client(cfg), cfg, st)
    except Exception as e:
        m = str(e); print('Khoá API không đúng hoặc chưa được bật.' if re.search(r'API.?key|API_KEY|PERMISSION|UNAUTH|40[013]', m, re.I) else 'Không gọi được Gemini, kiểm tra mạng rồi thử lại.'); print('  ' + m[:200]); return 1
    if '--kiem-tra' in argv: print('Khoá API dùng được. Thứ tự mô hình: ' + ', '.join(may.ds)); return 0
    goi = [argv[argv.index('--goi') + 1]] if '--goi' in argv else list(du['goi'])[:1] if '--thu' in argv else list(du['goi'])
    cham_khoa()
    try:
        for g in goi:
            if st.get('goi', {}).get(g, {}).get('xong') and '--goi' not in argv: continue
            try: lam(may, du, cfg, st, g)
            except QuaLau: log(f'  Bỏ qua gói {g} lần này, lần chạy sau làm lại')
    except HetHanMuc:
        ghi(ST, st); log('Hôm nay đã hết hạn mức miễn phí của mọi mô hình. Sau 15 giờ chiều (giờ Việt Nam) máy tự làm tiếp, bạn không cần làm gì.')
    xong = sum(1 for g in du['goi'] if st.get('goi', {}).get(g, {}).get('xong')); log(f'Đã xong {xong} trong {len(du["goi"])} gói.')
    try: os.remove(KHOA)
    except OSError: pass
    print(); K.main()
    if xong == len(du['goi']): go_lich(); log('XONG HẾT. Đã gỡ lịch chạy tự động. Gửi GUI-CLAUDE.zip cho Claude.')
    return 0
if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
