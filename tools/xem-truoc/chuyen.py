# -*- coding: utf-8 -*-
"""Lemonmath · bản xem trước (PDF) cho các tệp Word của Thư viện (10/12/2026).

Chủ dự án yêu cầu: rê chuột lên tên tài liệu thì hiện ô xem nhanh cuộn được, bấm vào thì mở xem toàn bộ tài liệu
trên web rồi mới có nút tải về, cho cả Word lẫn PDF. Trình duyệt không đọc được Word, nên mỗi tệp Word được đổi sang
PDF (đúng tệp mà nút tải về đưa cho người dùng, tức bản sạch nếu đã có) và để trên R2:
    lemonmath-tailieu/tai-lieu/kho-dropbox-xem/v2/<sach|goc>/<đường dẫn>.<số byte>.pdf
Trang web đọc nó qua /api/dropbox-preview/word/<sach|goc>/<đường dẫn> (site/dropbox-preview.mjs).

Chạy trên máy chủ GitHub bằng .github/workflows/xem-truoc-word.yml (không cần máy chủ dự án):
  /usr/bin/python3 tools/xem-truoc/chuyen.py plan --out viec.json      tệp nào chưa có bản xem trước
  /usr/bin/python3 tools/xem-truoc/chuyen.py run --jobs viec.json --shard 0 --of 8
  /usr/bin/python3 tools/xem-truoc/chuyen.py mot <tệp Word> <ra.pdf>   thử một tệp trên máy (không tải lên)

Đổi bằng LibreOffice điều khiển qua UNO, với hai sửa lỗi:
- Phông: công thức MathType vẽ bằng phông Symbol / MT Extra / Euclid… của Windows; tools/xem-truoc/fonts.py làm
  phông thay thế (phải cài trước, xem workflow), nếu không ∞ thành ¥, mũi tên vectơ thành "uuur"…
- Vị trí công thức: trong .docx, Word hạ mỗi công thức (đối tượng nằm trong dòng) xuống w:position nửa-point;
  LibreOffice bỏ qua giá trị này nên công thức bị lệch lên trên dòng chữ. Ở đây đọc w:position từ document.xml
  và đặt lại vị trí từng đối tượng trước khi xuất PDF (tệp .doc thì LibreOffice đã tự làm đúng). Dòng giãn
  (1,3 dòng…) còn làm LibreOffice đẩy công thức lên đỉnh dòng: cũng đặt lại như Word (đáy trên đường chân chữ).
"""
import argparse
import json
import math
import os
import queue
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time
import zipfile
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
from uuid import uuid4

ROOT = Path(__file__).resolve().parents[2]
BUCKET = 'lemonmath-tailieu'              # kho-goc.lemonmath.com
PUBLIC = 'https://kho-goc.lemonmath.com/'
UA = 'Lemonmath preview maker'
TIMEOUT = 600                              # seconds for one document (long papers with worked solutions)
RESTART_EVERY = 40                         # documents per LibreOffice process (memory, temp files)
MEMORY_CAP = 24 << 30                      # address space per LibreOffice, only against a runaway: a 43-page file with
                                           # 2,400 formulas reserves ~11 GB of address space but uses only ~0.6 GB
                                           # instead of starving the runner (runners were shut down mid-run)
MAX_SHARDS = 40                            # short jobs, 12 at a time (max-parallel in the workflow)

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
V = '{urn:schemas-microsoft-com:vml}'
WP = '{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}'
MC = '{http://schemas.openxmlformats.org/markup-compatibility/2006}'
UNIT = {'pt': 35.2778, 'in': 2540.0, 'cm': 1000.0, 'mm': 100.0, 'px': 26.4583, 'pc': 423.333}


# ---------------------------------------------------------------- network
def curl(url, dst=None, head=False):
    """Return (http status, bytes)."""
    if head:
        args = ['curl', '-sS', '-I', '--retry', '3', '--retry-delay', '4', '--max-time', '60', '-A', UA,
                '-o', os.devnull, '-w', '%{http_code} %header{content-length}']
    else:
        args = ['curl', '-sS', '-L', '--retry', '3', '--retry-delay', '4', '--max-time', '300', '-A', UA,
                '-o', dst or os.devnull, '-w', '%{http_code} %{size_download}']
    out = subprocess.run(args + [url], capture_output=True, text=True)
    parts = (out.stdout or '0 0').split()
    code = int(parts[0]) if parts and parts[0].isdigit() else 0
    size = int(parts[1]) if len(parts) > 1 and parts[1].isdigit() else -1
    return code, size


def public_url(key):
    return PUBLIC + quote(key, safe='/') + '?v=' + uuid4().hex


# ---------------------------------------------------------------- Word: how far each inline object is lowered
def _length(value):
    m = re.fullmatch(r'\s*(-?[\d.]+)\s*([a-z]*)\s*', value or '')
    if not m:
        return None
    return float(m.group(1)) * UNIT.get(m.group(2) or 'px', UNIT['px'])


def _shape_size(shape):
    style = dict(part.split(':', 1) for part in (shape.get('style') or '').split(';') if ':' in part)
    w, h = _length(style.get('width')), _length(style.get('height'))
    return (w, h) if w and h else None


def _inline_size(el):
    inline = el.find('.//' + WP + 'inline')
    extent = inline.find(WP + 'extent') if inline is not None else None
    if extent is None:
        return None
    return int(extent.get('cx')) / 360, int(extent.get('cy')) / 360     # EMU -> 1/100 mm


def docx_inline_objects(path):
    """Inline OLE objects and pictures of document.xml in order: lists of (width, height, lowered) in 1/100 mm."""
    oles, pictures = [], []
    try:
        with zipfile.ZipFile(path) as z:
            root = ET.fromstring(z.read('word/document.xml'))
    except (KeyError, zipfile.BadZipFile, ET.ParseError):
        return oles, pictures

    def run(r):
        rpr = r.find(W + 'rPr')
        pos = rpr.find(W + 'position') if rpr is not None else None
        try:
            lowered = -int(pos.get(W + 'val')) / 2 * UNIT['pt'] if pos is not None else 0.0
        except (TypeError, ValueError):
            lowered = 0.0
        for child in r:
            if child.tag == W + 'object':
                shape = child.find(V + 'shape')
                size = _shape_size(shape) if shape is not None else _inline_size(child)
                if size:
                    oles.append((*size, lowered))
            elif child.tag == W + 'drawing':
                size = _inline_size(child)
                if size:
                    pictures.append((*size, lowered))
            elif child.tag == W + 'pict':
                shape = child.find(V + 'shape')
                if shape is not None and 'position:absolute' not in (shape.get('style') or ''):
                    size = _shape_size(shape)
                    if size:
                        pictures.append((*size, lowered))

    def walk(el):
        for child in el:
            if child.tag == MC + 'Fallback':
                continue
            if child.tag == W + 'r':
                run(child)
            walk(child)

    walk(root)
    return oles, pictures


def fix_positions(doc, oles, pictures):
    """Lower each inline object as Word does. Objects are matched in order by size. Returns how many were moved."""
    moved = 0
    for collection, items in ((doc.getEmbeddedObjects(), oles), (doc.getGraphicObjects(), pictures)):
        j = 0
        for i in range(collection.getCount()):
            try:
                obj = collection.getByIndex(i)
                if obj.AnchorType.value != 'AS_CHARACTER':
                    continue
                w, h = obj.Size.Width, obj.Size.Height
            except Exception:
                continue
            match = None
            for k in range(j, min(j + 40, len(items))):
                iw, ih, lowered = items[k]
                if abs(w - iw) <= max(20, iw * 0.02) and abs(h - ih) <= max(20, ih * 0.02):
                    match = k
                    break
            if match is None:
                continue
            j = match + 1
            lowered = items[match][2]
            # LibreOffice imports inline objects as VertOrient TOP: top of the object at the top of the line. On a
            # plain line that puts the bottom on the baseline, but on a taller line (line spacing 1.3, a big formula
            # nearby) the object floats up; Word's lowering (w:position) is dropped in both cases. Word itself puts
            # the bottom on the baseline and then lowers it, so do exactly that.
            if obj.VertOrient != 1:
                continue
            target = int(round(-h + lowered))
            if abs(obj.VertOrientPosition - target) <= 5:
                continue
            obj.VertOrient = 0                                       # NONE: VertOrientPosition = top vs baseline
            obj.VertOrientPosition = target
            moved += 1
    return moved


# ---------------------------------------------------------------- LibreOffice over UNO
_START = threading.Lock()   # two workers starting LibreOffice / the UNO bridge at once could hang or race


class Office:
    def __init__(self, n):
        self.n = n
        self.port = 2110 + n
        self.profile = Path(tempfile.gettempdir()) / f'lo-xem-truoc-{n}'
        self.proc = None
        self.desktop = None
        self.count = 0

    def start(self):
        with _START:
            self._start()

    def _start(self):
        import uno  # noqa: F401  (python3-uno)
        self.kill()
        temp = self.profile.with_name(self.profile.name + '-tmp')     # LibreOffice's own temp files, wiped each start
        shutil.rmtree(temp, ignore_errors=True)
        temp.mkdir(parents=True)
        cap = ['prlimit', f'--as={MEMORY_CAP}'] if shutil.which('prlimit') else []
        self.proc = subprocess.Popen(
            cap + ['soffice', '--headless', '--invisible', '--norestore', '--nologo', '--nodefault', '--nolockcheck',
                   f'-env:UserInstallation=file://{self.profile}',
                   f'--accept=socket,host=127.0.0.1,port={self.port};urp;StarOffice.ComponentContext'],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, env={**os.environ, 'TMPDIR': str(temp)},
            start_new_session=True)   # soffice is a launcher: soffice.bin runs as its child, killed with the group
        local = uno.getComponentContext()
        resolver = local.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver', local)
        for _ in range(120):
            try:
                ctx = resolver.resolve(f'uno:socket,host=127.0.0.1,port={self.port};urp;StarOffice.ComponentContext')
                self.desktop = ctx.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop', ctx)
                self.count = 0
                return
            except Exception:
                time.sleep(0.5)
        raise RuntimeError('LibreOffice did not start')

    def kill(self):
        # the whole process group: killing only the launcher left soffice.bin running, and every restart or
        # timeout then kept another LibreOffice in memory until the runner was shut down (10/12/2026)
        if self.proc:
            try:
                os.killpg(self.proc.pid, signal.SIGKILL)
            except (ProcessLookupError, PermissionError):
                pass
            try:
                self.proc.wait(10)
            except subprocess.TimeoutExpired:
                pass
        self.proc = None
        self.desktop = None

    def _convert(self, src, dst, result):
        import uno
        from com.sun.star.beans import PropertyValue

        def prop(name, value):
            p = PropertyValue()
            p.Name, p.Value = name, value
            return p

        doc = self.desktop.loadComponentFromURL(
            uno.systemPathToFileUrl(str(src)), '_blank', 0,
            (prop('Hidden', True), prop('ReadOnly', True), prop('MacroExecutionMode', 0), prop('UpdateDocMode', 0)))
        if doc is None:
            raise RuntimeError('LibreOffice could not open the file')
        try:
            if str(src).lower().endswith('.docx'):
                result['moved'] = fix_positions(doc, *docx_inline_objects(src))
            data = uno.Any('[]com.sun.star.beans.PropertyValue', tuple([
                prop('ReduceImageResolution', True), prop('MaxImageResolution', 150), prop('Quality', 80),
                prop('ExportBookmarks', False), prop('ExportNotes', False), prop('UseTaggedPDF', False)]))
            doc.storeToURL(uno.systemPathToFileUrl(str(dst)),
                           (prop('FilterName', 'writer_pdf_Export'), prop('FilterData', data)))
        finally:
            try:
                doc.close(True)
            except Exception:
                pass
        result['ok'] = True

    def convert(self, src, dst):
        """Convert with a watchdog: a document that hangs LibreOffice is given up and LibreOffice restarted."""
        if self.desktop is None or self.count >= RESTART_EVERY or (self.proc and self.proc.poll() is not None):
            self.start()
        self.count += 1
        result = {'ok': False, 'moved': 0}
        error = []

        def target():
            try:
                self._convert(src, dst, result)
            except Exception as exc:     # reported below
                error.append(exc)

        worker = threading.Thread(target=target, daemon=True)
        worker.start()
        worker.join(TIMEOUT)
        if worker.is_alive():
            self.kill()
            raise RuntimeError(f'quá {TIMEOUT} giây')
        if error:
            self.kill()                  # a failed load can leave LibreOffice in a bad state
            raise RuntimeError(str(error[0])[:300])
        return result


def pdf_pages(path):
    out = subprocess.run(['pdfinfo', str(path)], capture_output=True, text=True)
    m = re.search(r'^Pages:\s+(\d+)', out.stdout, re.M)
    return int(m.group(1)) if m else 0


def wrangler_put(key, path):
    tail = ''
    for wait in (0, 15, 45, 90, 150):           # 429 / network hiccups: wait and try again
        time.sleep(wait)
        out = subprocess.run(['npx', '--no-install', 'wrangler', 'r2', 'object', 'put', f'{BUCKET}/{key}', '--file',
                              str(path), '--content-type', 'application/pdf', '--cache-control',
                              'public, max-age=31536000, immutable', '--remote'],
                             cwd=ROOT / 'api', capture_output=True, text=True, timeout=600)
        if not out.returncode:
            return
        tail = ' | '.join((out.stderr + out.stdout).strip().splitlines()[-4:])
    raise RuntimeError('wrangler put: ' + tail[:400])


# ---------------------------------------------------------------- commands
def plan(args):
    jobs = json.loads(subprocess.check_output(['node', 'tools/xem-truoc/danh-sach.js'], cwd=ROOT))
    if len({j['key'] for j in jobs}) != len(jobs):
        raise SystemExit('Hai tệp Word trùng khoá xem trước')

    def missing(job):
        code, _ = curl(public_url(job['key']), head=True)
        return code != 200

    with ThreadPoolExecutor(32) as pool:
        flags = list(pool.map(missing, jobs))
    todo = [j for j, m in zip(jobs, flags) if m]
    todo.sort(key=lambda j: (not j['id'].startswith('sach/'), j['bytes']))    # cleaned copies first, small first
    if args.limit:
        todo = todo[:args.limit]
    Path(args.out).write_text(json.dumps(todo, ensure_ascii=False), 'utf-8')
    shards = min(MAX_SHARDS, math.ceil(len(todo) / 110)) if todo else 0
    print(f'{len(jobs)} tệp Word, {len(jobs) - sum(flags)} đã có bản xem trước, lượt này làm {len(todo)} '
          f'({shards} máy)', flush=True)
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as out:
            out.write(f'todo={len(todo)}\nshards={json.dumps(list(range(shards)))}\nof={shards}\n')


def run(args):
    if not args.khong_tai_len:
        for name in ('CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'):
            value = os.environ.get(name, '').strip().strip('"\'')
            if not value:
                raise SystemExit(f'{name} is unavailable')
            os.environ[name] = value
        os.environ['WRANGLER_SEND_METRICS'] = 'false'
    import uno  # noqa: F401  load the UNO bridge once, before the worker threads
    jobs = json.loads(Path(args.jobs).read_text('utf-8'))[args.shard::args.of]
    report = Path('bao-cao')
    report.mkdir(exist_ok=True)
    results = []
    lock = threading.Lock()
    work = queue.Queue()
    for job in jobs:
        work.put(job)
    uploads = ThreadPoolExecutor(2)
    pending = []

    def record(job, status, **extra):
        with lock:
            results.append({'id': job['id'], 'status': status, **extra})
            print(f'[{len(results)}/{len(jobs)}] {status}: {job["id"]}'
                  + (f' — {extra.get("error")}' if extra.get('error') else ''), flush=True)

    def upload(job, pdf, pages, moved, tmp):
        try:
            if not args.khong_tai_len:
                wrangler_put(job['key'], pdf)
                for wait in (0, 3, 8):
                    time.sleep(wait)
                    code, size = curl(public_url(job['key']), head=True)
                    if code == 200 and size == pdf.stat().st_size:
                        break
                else:
                    raise RuntimeError(f'địa chỉ công khai chưa có tệp (HTTP {code})')
            record(job, 'xong', pages=pages, kb=pdf.stat().st_size // 1024, moved=moved)
        except Exception as exc:
            record(job, 'loi', error=str(exc)[:300])
        finally:
            tmp.cleanup()

    def worker(n):
        office = Office(args.shard * 10 + n)
        while True:
            try:
                job = work.get_nowait()
            except queue.Empty:
                break
            tmp = tempfile.TemporaryDirectory()
            try:
                ext = job['url'].rsplit('.', 1)[-1].lower()
                src = Path(tmp.name) / f'tai-lieu.{ext}'
                code, size = curl(job['url'], str(src))
                if code != 200 or size != job['bytes']:
                    raise RuntimeError(f'tải tệp gốc: HTTP {code}, {size} byte (cần {job["bytes"]})')
                pdf = Path(tmp.name) / 'xem-truoc.pdf'
                try:
                    result = office.convert(src, pdf)
                except RuntimeError as exc:          # once more on a fresh LibreOffice (start-up race, leftovers)
                    if 'quá' in str(exc):
                        raise
                    result = office.convert(src, pdf)
                pages = pdf_pages(pdf) if pdf.exists() else 0
                if pages < 1:
                    raise RuntimeError('PDF không có trang nào')
                pending.append(uploads.submit(upload, job, pdf, pages, result['moved'], tmp))
            except Exception as exc:
                record(job, 'loi', error=str(exc)[:300])
                tmp.cleanup()
        office.kill()

    threads = [threading.Thread(target=worker, args=(n,)) for n in range(args.workers)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    for f in pending:
        f.result()
    uploads.shutdown()
    (report / f'xem-truoc-{args.shard}.json').write_text(json.dumps(results, ensure_ascii=False, indent=1), 'utf-8')
    errors = [r for r in results if r['status'] != 'xong']
    for r in errors[:8]:
        print(f'::warning::{r["id"]}: {r.get("error", "")}'[:900], flush=True)
    print(f'::notice::máy {args.shard}: {len(results) - len(errors)} xong, {len(errors)} lỗi', flush=True)


def one(args):
    office = Office(9)
    try:
        result = office.convert(Path(args.src).resolve(), Path(args.dst).resolve())
        print(f'{pdf_pages(args.dst)} trang, {result["moved"]} công thức/hình đã hạ xuống đúng dòng')
    finally:
        office.kill()


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest='cmd', required=True)
    a = sub.add_parser('plan')
    a.add_argument('--out', default='viec-xem-truoc.json')
    a.add_argument('--limit', type=int, default=0)
    a = sub.add_parser('run')
    a.add_argument('--jobs', required=True)
    a.add_argument('--shard', type=int, default=0)
    a.add_argument('--of', type=int, default=1)
    a.add_argument('--workers', type=int, default=2)
    a.add_argument('--khong-tai-len', action='store_true', help='chỉ đổi, không đưa lên R2 (chạy thử)')
    a = sub.add_parser('mot')
    a.add_argument('src')
    a.add_argument('dst')
    args = p.parse_args()
    {'plan': plan, 'run': run, 'mot': one}[args.cmd](args)


if __name__ == '__main__':
    main()
