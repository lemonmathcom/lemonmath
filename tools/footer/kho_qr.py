"""Chân trang mã QR cho tài liệu trên kho R2 (20/12/2026).

Chủ dự án: "mọi tài liệu tải về, xuất ra từ trang web đều có chân trang là mã QR và link tải tài liệu từ lemonmath.com".
Tài liệu tải từ tai-lieu.lemonmath.com (bucket lemonmath-assets) và kho-goc.lemonmath.com (bucket lemonmath-tailieu) là
tệp có sẵn, nên chân trang được gắn thẳng vào tệp (tools/footer/qr_footer.py), rồi tệp mới thay tệp cũ ở đúng địa chỉ cũ:
không link nào trên trang phải đổi. Tệp cũ được giữ lại ở <bucket>/_truoc-chan-trang-qr/<đường dẫn> để có thể trả lại.

Link trong chân trang: trang lemonmath.com cho tải tệp đó, tìm trong bản dựng của trang web (dist/): ưu tiên trang tiếng
Việt, trang có địa chỉ cố định (không phải "trang-3/" của một danh sách dài), rồi trang ít link tải nhất (riêng nhất).
Tệp chỉ có trong dữ liệu JSON thì dùng trang Thư viện.

Kết quả ghi ở data/kho-chan-trang-qr.json: { "<địa chỉ tệp>": { "b": số byte sau khi gắn, "t": link trong chân trang } }
và "loi": { "<địa chỉ>": lí do } cho tệp không gắn được (Word .doc cũ, tệp có mật khẩu, tệp hỏng…). Tệp mới đưa lên kho
sau này có link trên trang thì được gắn ở lượt chạy sau.

22/12/2026, chủ dự án: "tất cả các phiếu, chuyên đề, cẩm nang… tài liệu biên soạn bởi lemonmath", "áp dụng tại mọi trang":
tài liệu Lemonmath biên soạn (data/library.json, trừ loại "de-thi" là đề của trường) có chân trang đầy đủ ở mọi trang với dòng
"Biên soạn bởi Lemonmath"; mã QR mở lemonmath.com/d/<mã>, nơi tải tài liệu kèm đáp án. Các tệp này được làm trước, ghi "bs": 1
ở data/kho-chan-trang-qr.json; phiên bản mới của PDF ghi ở data/library-footer-versions.json để bản xem nhanh không dùng bản cũ.
Bản Word cùng tên (đề cương) cũng được gắn. Đề, tài liệu gốc của trường và người khác giữ bản nhẹ ở trang cuối.

    python3 tools/footer/kho_qr.py dist --so 300            # gắn chân trang cho 300 tệp tiếp theo, tải lên R2
    python3 tools/footer/kho_qr.py dist --thu 12            # chạy thử 12 tệp: ảnh trước/sau ở bao-cao/, không tải lên
    python3 tools/footer/kho_qr.py dist --dem               # chỉ đếm còn bao nhiêu tệp
Cần CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID và wrangler (npm ci --prefix api) để tải lên.
"""
import argparse
import collections
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.parse
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qr_footer import pdf_has_qr, stamp  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
STATE = ROOT / 'data' / 'kho-chan-trang-qr.json'
VERSIONS = ROOT / 'data' / 'library-footer-versions.json'
BUCKETS = {'tai-lieu.lemonmath.com': 'lemonmath-assets', 'kho-goc.lemonmath.com': 'lemonmath-tailieu'}
LINK = re.compile(r'https://(?:tai-lieu|kho-goc)\.lemonmath\.com/[^\s"\'<>?#\\]+?\.(?:pdf|docx|doc)(?=[?#"\'<>\s\\]|$)', re.I)
MIME = {'pdf': 'application/pdf', 'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}
BACKUP = '_truoc-chan-trang-qr/'
SITE = 'https://lemonmath.com/'


def page_url(dist, path):
    rel = path.relative_to(dist).as_posix()
    if rel.endswith('index.html'):
        rel = rel[:-len('index.html')]
    return SITE + rel


def catalogue(dist):
    """{file url: page url} for every R2 document linked from the built site."""
    dist = Path(dist)
    pages = collections.defaultdict(set)      # file -> pages
    count = {}                                 # page -> number of distinct R2 documents on it
    loose = set()
    for path in dist.rglob('*'):
        if path.suffix not in ('.html', '.json') or not path.is_file() or 'pagefind' in path.parts:
            continue
        text = path.read_text('utf8', errors='ignore').replace('\\/', '/')
        found = set(LINK.findall(text))
        if not found:
            continue
        if path.suffix == '.html':
            url = page_url(dist, path)
            count[url] = len(found)
            for f in found:
                pages[f].add(url)
        else:
            loose |= found
    out = {}
    for f in pages.keys() | loose:
        # a Vietnamese page first (the documents are Vietnamese), then a page whose address stays put (not "trang-3/" of
        # a list that shifts as documents are added), then the page with the fewest documents (the most specific)
        cands = sorted(pages.get(f, ()), key=lambda u: ('/vi/' not in u, bool(re.search(r'/trang-\d+/$', u)), count[u], len(u), u))
        out[f] = cands[0] if cands else SITE + 'vi/tai-lieu/'
    return out


def own_documents():
    """{file url: lemonmath.com/d/<code>} of the documents Lemonmath wrote, with the Word copies of the revision guides."""
    out = {}
    for row in json.loads((ROOT / 'data' / 'library.json').read_text('utf8')):
        if row['loai'] == 'de-thi' or 'Trường ' in row['tieu_de']:   # a school's exam or revision guide
            continue
        for key in ('tep_pdf', 'tep_loi_giai'):
            if row.get(key):
                url = 'https://tai-lieu.lemonmath.com/' + row[key]
                out[url] = SITE + 'd/' + row['ma']
                if row['loai'] == 'de-cuong':
                    out[url[:-4] + '.docx'] = SITE + 'd/' + row['ma']
    return out


def load_state():
    try:
        return json.loads(STATE.read_text('utf8'))
    except FileNotFoundError:
        return {'xong': {}, 'loi': {}}


def save_state(state):
    state['xong'] = dict(sorted(state['xong'].items()))
    state['loi'] = dict(sorted(state['loi'].items()))
    STATE.write_text(json.dumps(state, ensure_ascii=False, indent=0) + '\n', 'utf8')


def run(args, timeout=600, cwd=None):
    r = subprocess.run(args, capture_output=True, text=True, timeout=timeout, cwd=cwd)
    if r.returncode:
        raise RuntimeError((r.stderr or r.stdout).strip()[-400:])
    return r.stdout


def fetch(url, dst=None, head=False):
    args = ['curl', '-sS', '--retry', '3', '--retry-delay', '5', '-A', 'Lemonmath footer', '-H', 'Cache-Control: no-cache']
    if head:
        out = run(args + ['-I', '-o', '/dev/null', '-w', '%{http_code} %header{content-length}', url]).split()
    else:
        out = run(args + ['-o', dst, '-w', '%{http_code} %{size_download}', url]).split()
    return int(out[0]), int(out[1]) if len(out) > 1 and out[1].isdigit() else -1


def wrangler(*args):
    return run(['npx', '--no-install', 'wrangler', 'r2', 'object', *args, '--remote'], cwd=ROOT / 'api')


def key_of(url):
    u = urllib.parse.urlsplit(url)
    return BUCKETS[u.netloc], urllib.parse.unquote(u.path.lstrip('/'))


def snapshot(pdf_bytes, out_png):
    """The foot of the first page and of the last page, one above the other."""
    import pymupdf
    from PIL import Image
    doc = pymupdf.open(stream=pdf_bytes, filetype='pdf')
    parts = []
    for page in {0: doc[0], doc.page_count - 1: doc[-1]}.values():
        clip = pymupdf.Rect(0, page.rect.height * 0.62, page.rect.width, page.rect.height)
        pix = page.get_pixmap(dpi=90, clip=clip)
        parts.append(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))
    out = Image.new('RGB', (max(p.width for p in parts), sum(p.height + 8 for p in parts)), (150, 150, 150))
    y = 0
    for p in parts:
        out.paste(p, (0, y))
        y += p.height + 8
    out.save(out_png)


def to_pdf(docx_path, timeout=120):
    """A Word file as PDF (LibreOffice): to count its pages, and to look at its footer in the trial report. Each call
    has its own LibreOffice profile and is killed whole (soffice.bin too) when it runs too long: on 22/12/2026 one Word
    file hung LibreOffice and the orphan soffice.bin held the shared profile, so every later call waited 5 minutes."""
    import shutil
    import signal
    out, profile = tempfile.mkdtemp(), tempfile.mkdtemp()
    p = subprocess.Popen(['soffice', '-env:UserInstallation=file://' + profile, '--headless', '--convert-to', 'pdf',
                          '--outdir', out, docx_path], stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                         start_new_session=True)
    try:
        p.communicate(timeout=timeout)
    except subprocess.TimeoutExpired:
        os.killpg(p.pid, signal.SIGKILL)
        p.communicate()
        raise RuntimeError('LibreOffice quá lâu')
    finally:
        shutil.rmtree(profile, ignore_errors=True)
    return (Path(out) / (Path(docx_path).stem + '.pdf')).read_bytes()


def pages_of_docx(data):
    """Pages of a Word file as LibreOffice lays it out (0 when it cannot be converted)."""
    import pymupdf
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, 'tep.docx')
        Path(path).write_bytes(data)
        try:
            return pymupdf.open(stream=to_pdf(path), filetype='pdf').page_count
        except Exception:               # noqa: BLE001
            return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('dist')
    ap.add_argument('--so', type=int, default=300)
    ap.add_argument('--thu', type=int, default=0)
    ap.add_argument('--dem', action='store_true')
    ap.add_argument('--phut', type=float, default=100, help='dừng sau ngần này phút')
    ap.add_argument('--khong-giu', action='store_true', help='không giữ bản cũ ở _truoc-chan-trang-qr/')
    a = ap.parse_args()
    own = own_documents()
    files = {**catalogue(a.dist), **own}
    state = load_state()

    def left_to_do():
        ours = [f for f in sorted(own) if not state['xong'].get(f, {}).get('bs') and f not in state['loi']]
        return ours + [f for f in sorted(files) if f not in own and f not in state['xong'] and f not in state['loi']]

    todo = left_to_do()
    print(f'{len(files)} tài liệu trên kho R2 có link trên trang; đã gắn {len(state["xong"])}, '
          f'không gắn được {len(state["loi"])}, còn {len(todo)}', flush=True)
    if a.dem:
        print(f'con={len(todo)}')
        return
    if a.thu:
        # a spread of kinds: every folder of each host, PDF and Word
        groups = collections.defaultdict(list)
        for f in todo:
            groups[(f.split('/')[2], '/'.join(f.split('/')[3:5]), f.rsplit('.', 1)[-1].lower())].append(f)
        pick = []
        while len(pick) < a.thu and any(groups.values()):
            for g in list(groups):
                if groups[g] and len(pick) < a.thu:
                    pick.append(groups[g].pop(0))
        todo = pick
    else:
        todo = todo[:a.so]
    report = Path(ROOT / 'bao-cao')
    report.mkdir(exist_ok=True)
    started = time.time()
    done = 0
    for i, f in enumerate(todo, 1):
        if time.time() - started > a.phut * 60:
            print('hết giờ của lượt này', flush=True)
            break
        kind = f.rsplit('.', 1)[-1].lower()
        page = files[f]
        lang = 'vi' if page.startswith(SITE + 'vi/') or page == SITE + 'vi/' else 'en'
        if kind == 'doc':
            state['loi'][f] = 'Word .doc cũ: chưa gắn được chân trang (cần đổi sang .docx trước)'
            continue
        with tempfile.TemporaryDirectory() as tmp:
            src = os.path.join(tmp, 'goc.' + kind)
            try:
                code, size = fetch(f, src)
                if code == 404 and f in own and kind == 'docx':
                    state['xong'][f] = {'b': 0, 't': 'không có bản Word', 'bs': 1}
                    continue
                if code != 200:
                    print(f'  [{i}] bỏ qua lần này ({code}): {f}', flush=True)
                    continue
                data = Path(src).read_bytes()
                if kind == 'pdf' and pdf_has_qr(data, own=f in own):
                    state['xong'][f] = {'b': len(data), 't': 'có sẵn', **({'bs': 1} if f in own else {})}
                    print(f'  [{i}] đã có chân trang QR: {f}', flush=True)
                    continue
                out, rep = stamp(data, kind, page, lang, last_only=True, own=f in own)
                if kind == 'docx' and f not in own and pages_of_docx(out) > pages_of_docx(data):
                    # the footer after the last line would start a page of its own: float it in the bottom margin
                    out, rep = stamp(data, kind, page, lang, last_only='float')
            except Exception as e:      # noqa: BLE001 (one bad file must not stop the run)
                msg = str(e).strip()[:200] or type(e).__name__
                if 'curl' in msg or 'timed out' in msg:
                    print(f'  [{i}] lỗi mạng, để lượt sau: {f}: {msg}', flush=True)
                    continue
                state['loi'][f] = msg
                print(f'  [{i}] KHÔNG GẮN ĐƯỢC: {f}: {msg}', flush=True)
                continue
            dst = os.path.join(tmp, 'moi.' + kind)
            Path(dst).write_bytes(out)
            if a.thu:
                name = re.sub(r'[^\w.-]+', '_', f.split('://', 1)[1])[-120:]
                before = data if kind == 'pdf' else to_pdf(src)
                after = out if kind == 'pdf' else to_pdf(dst)
                if kind == 'docx':      # kept for a closer look at Word files
                    Path(report / (name + '.goc.docx')).write_bytes(data)
                    Path(report / (name + '.moi.docx')).write_bytes(out)
                snapshot(before, str(report / (name + '.1-truoc.png')))
                snapshot(after, str(report / (name + '.2-sau.png')))
                print(f'  [{i}] thử: {f} -> {page} {rep}', flush=True)
                continue
            bucket, key = key_of(f)
            try:
                if not a.khong_giu:
                    wrangler('put', f'{bucket}/{BACKUP}{key}', '--file', src, '--content-type', MIME[kind])
                wrangler('put', f'{bucket}/{key}', '--file', dst, '--content-type', MIME[kind],
                         *(('--cache-control', 'no-store') if f in own else ()))
            except Exception as e:      # noqa: BLE001
                print(f'  [{i}] tải lên lỗi, để lượt sau: {f}: {str(e)[:200]}', flush=True)
                continue
            state['xong'][f] = {'b': len(out), 't': page, **({'bs': 1} if f in own else {})}
            if f in own and kind == 'pdf':
                versions = json.loads(VERSIONS.read_text('utf8'))
                versions[key] = hashlib.sha256(out).hexdigest()[:8]
                VERSIONS.write_text(json.dumps(versions, ensure_ascii=False, indent=2) + '\n', 'utf8')
            done += 1
            print(f'  [{i}] xong: {f} -> {page} {rep}', flush=True)
            if done % 25 == 0:
                save_state(state)
    if not a.thu:
        save_state(state)
    left = len(left_to_do())
    print(f'lượt này gắn {done} tệp; còn {left}', flush=True)


if __name__ == '__main__':
    main()
