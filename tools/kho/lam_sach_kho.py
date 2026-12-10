# -*- coding: utf-8 -*-
"""Lemonmath · làm sạch tự động các tài liệu kho Dropbox còn cho tải bản gốc (10/12/2026).

Chạy trên máy chủ GitHub bằng .github/workflows/lam-sach-kho.yml (không cần máy chủ dự án, không cần Claude):

  python3 tools/kho/lam_sach_kho.py --so 250      làm sạch 250 tệp tiếp theo, đưa lên R2, ghi data/library-dropbox-clean.json
  python3 tools/kho/lam_sach_kho.py --thu 8       chạy thử 8 tệp: không tải lên, không ghi gì; ảnh trước/sau ở bao-cao/
  python3 tools/kho/lam_sach_kho.py --xoa         xoá trên R2 các tệp đã gỡ khỏi web (data/library-dropbox-go.json)

Mỗi tệp: tải bản gốc từ kho-goc.lemonmath.com/tai-lieu/kho-dropbox/ -> làm sạch bằng clean_pdf / clean_docx của
giao-viec/ngan-hang/gemini/lam_sach.py (bỏ đầu/chân trang, watermark, chữ và liên kết của trang web chia sẻ tài liệu;
GIỮ tên tác giả, tên đơn vị và chép xuống chân trang mới "… Tải miễn phí tại lemonmath.com · Trang i/n") ->
tự kiểm (PDF: không trang nào mất chữ ngoài phần định bỏ; Word: chữ trong bài còn đủ) -> đưa lên R2
lemonmath-tailieu/tai-lieu/kho-dropbox-sach/<tên> -> kiểm địa chỉ công khai -> ghi vào library-dropbox-clean.json.
File .doc đổi sang .docx bằng LibreOffice trước khi làm sạch. Tệp không đạt kiểm tra hoặc không làm được (PowerPoint,
PDF có mật khẩu…) ghi vào data/library-dropbox-hold.json với lí do và vẫn cho tải bản gốc như cũ.
"""
import argparse
import collections
import datetime as dt
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path
from urllib.parse import quote
from uuid import uuid4

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'giao-viec/ngan-hang/gemini'))
import lam_sach  # noqa: E402  (clean_pdf, clean_docx, SITE)

DATA = ROOT / 'data'
ORIGIN = 'https://kho-goc.lemonmath.com/tai-lieu/'
BUCKET = 'lemonmath-tailieu'          # kho-goc.lemonmath.com
SRC_ROOT = 'kho-dropbox/'
CLEAN_ROOT = 'kho-dropbox-sach/'
XEM_ROOTS = ('kho-dropbox-xem/v2/', 'kho-dropbox-xem/')   # Word previews (xem-truoc-word.yml): current v2, old v1
MIME = {'pdf': 'application/pdf', 'doc': 'application/msword',
        'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}
TODAY = dt.date.today().isoformat()


def load(name, default):
    p = DATA / name
    return json.loads(p.read_text('utf-8')) if p.exists() else default


def save_map(name, d):
    """One entry per line, like the other library maps (small diffs)."""
    body = ',\n'.join(json.dumps(k, ensure_ascii=False) + ': ' + json.dumps(v, ensure_ascii=False)
                      for k, v in sorted(d.items()))
    (DATA / name).write_text('{\n' + body + '\n}\n', 'utf-8')


def slug(text, n=90):
    t = unicodedata.normalize('NFD', text.lower().replace('đ', 'd'))
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    return t[:n].rstrip('-') or 'tai-lieu'


def ext(p):
    return p.rsplit('.', 1)[-1].lower()


def run(args, cwd=None, timeout=300):
    out = subprocess.run(args, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    if out.returncode:
        tail = ' | '.join((out.stderr + out.stdout).strip().splitlines()[-4:])
        raise RuntimeError(f'{args[0]} {args[1] if len(args) > 1 else ""}: {tail}')
    return out.stdout


def curl(url, dst=None, head=False):
    args = ['curl', '-sS', '--retry', '3', '--retry-delay', '5', '-A', 'Lemonmath library cleaner',
            '-H', 'Cache-Control: no-cache', '-o', dst or os.devnull, '-w', '%{http_code} %{size_download}']
    if head:
        args = ['curl', '-sS', '-I', '--retry', '3', '-A', 'Lemonmath library cleaner', '-o', dst or os.devnull,
                '-w', '%{http_code}']
    code = run(args + [url], timeout=600)
    return code.split()


def wrangler(*args):
    return run(['npx', '--no-install', 'wrangler', 'r2', 'object', *args, '--remote'], cwd=ROOT / 'api', timeout=600)


class Transient(Exception):
    """Network trouble: try the file again next run, do not put it on hold."""


# ---------------------------------------------------------------- what to do

def catalogue():
    files = dict(load('library-dropbox.json', []))
    clean = load('library-dropbox-clean.json', {})
    reviewed = load('library-dropbox-downloads.json', {})
    hold = load('library-dropbox-hold.json', {})
    targets = load('library-dropbox-targets.json', {})
    titles = dict(load('library-dropbox-classified.json', {}))
    for k, v in load('library-dropbox-titles.json', {}).items():
        titles[k] = {**titles.get(k, {}), **v}
    gone = {r['path'] for r in load('library-dropbox-go.json', {'go': []})['go']}
    todo = [p for p in files if p not in clean and p not in reviewed and p not in hold and p not in gone]
    # Codex already reviewed and named the files in targets: those first, then the rest, each in path order
    todo.sort(key=lambda p: (p not in targets, p))
    return files, clean, hold, targets, titles, todo


def target_for(src, targets, titles, used):
    e = ext(src)
    out_ext = 'docx' if e == 'doc' else e
    if src in targets:
        t = re.sub(r'\.[a-z]+$', '.' + out_ext, targets[src])
    else:
        info = titles.get(src, {})
        grade = info.get('grade')
        folder = f'lop-{grade:02d}' if isinstance(grade, int) and 1 <= grade <= 12 else 'dung-chung'
        name = slug(info.get('title') or Path(src).stem)
        t = f'kho-tai-lieu/{folder}/{name}.{out_ext}'
    base, n = t, 2
    while t in used:
        t = re.sub(r'(\.[a-z]+)$', f'-{n}\\1', base)
        n += 1
    return t


# ---------------------------------------------------------------- cleaning and checks

def body_words(docx_path, drop_site_lines):
    from docx import Document
    from docx.oxml.ns import qn
    d = Document(docx_path)
    words = collections.Counter()
    for p in d.element.body.iter(qn('w:p')):
        t = ''.join(x.text or '' for x in p.iter(qn('w:t')))
        if drop_site_lines and t.strip() and lam_sach.SITE.search(t) and len(t.strip()) < 160:
            continue
        words.update(t.split())
    return words


def to_docx(doc_path, tmp):
    run(['soffice', '--headless', '--norestore', '--convert-to', 'docx', '--outdir', str(tmp), str(doc_path)],
        timeout=240)
    out = Path(tmp) / (Path(doc_path).stem + '.docx')
    if not out.exists():
        raise RuntimeError('LibreOffice không đổi được .doc sang .docx')
    return out


def clean_one(src_path, dst_path, title, name=''):
    """Returns (stats, credit). Raises ValueError with a reason when the file must keep its original."""
    e = ext(str(src_path))
    if lam_sach.SKIP_NAME.search(title + ' ' + name):
        raise ValueError('sách giáo khoa / sách bài tập / sách giáo viên: không đăng lại')
    if e == 'pdf':
        try:
            stats, who, lost, pages, _ = lam_sach.clean_pdf(str(src_path), str(dst_path), title, '')
        except RuntimeError as err:
            raise ValueError(f'pdf: {err}')
        if lost:
            raise ValueError(f'pdf: mất chữ ngoài phần định bỏ ở trang {", ".join(map(str, lost[:8]))}')
        return stats, who
    if e in ('docx', 'doc'):
        work = src_path
        if e == 'doc':
            work = to_docx(src_path, Path(dst_path).parent / 'doi-dinh-dang')
        before = body_words(work, True)
        stats, who = lam_sach.clean_docx(str(work), str(dst_path), title, '')
        missing = before - body_words(dst_path, False)
        lost = sum(missing.values())
        if lost > max(3, 0.01 * sum(before.values())):
            raise ValueError(f'word: mất {lost} chữ trong bài (vd. {" ".join(list(missing)[:6])})')
        if e == 'doc':
            # converting an old .doc (MathType equations, layout) is only worth it when something had to go
            if not any(k for k in stats if not k.startswith('chân trang mới')):
                raise ValueError('doc: không có đầu/chân trang hay chữ của trang khác cần bỏ, giữ bản .doc gốc')
            stats['đổi .doc sang .docx'] = 1
        return stats, who
    raise ValueError(f'{e}: chưa làm sạch định dạng này')


def preview_png(path, out_png, page=0):
    """First page (or `page`) as PNG, for the trial report. Word files go through LibreOffice."""
    import pymupdf
    p = Path(path)
    if ext(str(p)) != 'pdf':
        tmp = Path(tempfile.mkdtemp())
        run(['soffice', '--headless', '--norestore', '--convert-to', 'pdf', '--outdir', str(tmp), str(p)], timeout=240)
        p = tmp / (p.stem + '.pdf')
    d = pymupdf.open(str(p))
    pg = d[min(page, d.page_count - 1)]
    pg.get_pixmap(dpi=60).save(str(out_png))
    d.close()


# ---------------------------------------------------------------- main

def main(argv):
    ap = argparse.ArgumentParser()
    ap.add_argument('--so', type=int, default=0, help='số tệp làm sạch và đưa lên R2 trong lượt này')
    ap.add_argument('--thu', type=int, default=0, help='chạy thử N tệp, không tải lên, không ghi dữ liệu')
    ap.add_argument('--xoa', action='store_true', help='xoá trên R2 các tệp trong data/library-dropbox-go.json')
    ap.add_argument('--bao-cao', default=str(ROOT / 'bao-cao'))
    a = ap.parse_args(argv)
    report_dir = Path(a.bao_cao)
    report_dir.mkdir(parents=True, exist_ok=True)
    lines = []

    if a.xoa:
        go = load('library-dropbox-go.json', {'go': []})
        clean = load('library-dropbox-clean.json', {})
        changed = False
        for row in go['go']:
            # a file removed from the library while a run was cleaning it: drop that cleaned copy too
            if row['path'] in clean:
                row['sach'] = row.get('sach') or clean[row['path']]['path']
                row.pop('da_xoa', None)
                del clean[row['path']]
                save_map('library-dropbox-clean.json', clean)
                changed = True
            # Word previews (tai-lieu/kho-dropbox-xem/, made by xem-truoc-word.yml) of removed files: checked on
            # every run, because a preview run that started before the removal can still upload one
            xem = []
            if row.get('goc_bytes'):
                xem += [f'{r}goc/{row["path"]}.{row["goc_bytes"]}.pdf' for r in XEM_ROOTS]
            if row.get('sach') and row.get('sach_bytes'):
                xem += [f'{r}sach/{row["sach"]}.{row["sach_bytes"]}.pdf' for r in XEM_ROOTS]
            for k in xem:
                try:
                    if curl(ORIGIN + quote(k, safe='/') + f'?v={uuid4().hex}', head=True)[0] == '200':
                        wrangler('delete', f'{BUCKET}/tai-lieu/{k}')
                        lines.append(f'ĐÃ XOÁ  bản xem trước {k}')
                except Exception as err:  # noqa: BLE001
                    lines.append(f'LỖI XOÁ bản xem trước {k}: {err}')
            if row.get('da_xoa'):
                continue
            keys = [SRC_ROOT + row['path']] + ([CLEAN_ROOT + row['sach']] if row.get('sach') else [])
            try:
                for k in keys:
                    wrangler('delete', f'{BUCKET}/tai-lieu/{k}')
                for k in keys:
                    code = curl(ORIGIN + quote(k, safe='/') + f'?v={uuid4().hex}', head=True)[0]
                    if code not in ('404', '403'):
                        raise RuntimeError(f'vẫn mở được ({code}): {k}')
                row['da_xoa'] = TODAY
                changed = True
                lines.append(f'ĐÃ XOÁ  {row["path"]}')
            except Exception as err:  # noqa: BLE001
                lines.append(f'LỖI XOÁ {row["path"]}: {err}')
        if changed:
            (DATA / 'library-dropbox-go.json').write_text(json.dumps(go, ensure_ascii=False, indent=1) + '\n', 'utf-8')
        print(f'Xoá sách in trên R2: {sum(1 for r in go["go"] if r.get("da_xoa"))}/{len(go["go"])} tệp đã xoá.')

    n = a.thu or a.so
    if n:
        files, clean, hold, targets, titles, todo = catalogue()
        used = {v['path'] for v in clean.values()}
        print(f'Còn {len(todo)} tệp chưa làm sạch ({len(hold)} tệp đang giữ bản gốc). Lượt này: {min(n, len(todo))}.')
        done = held = skipped = 0
        for src in todo[:n]:
            title = (titles.get(src) or {}).get('title') or Path(src).stem
            tgt = target_for(src, targets, titles, used)
            with tempfile.TemporaryDirectory() as tmp:
                tmp = Path(tmp)
                orig = tmp / ('goc.' + ext(src))
                out = tmp / Path(tgt).name
                try:
                    code, size = curl(ORIGIN + SRC_ROOT + quote(src, safe='/'), str(orig))
                    if code != '200' or int(size) != files[src]:
                        raise Transient(f'tải bản gốc: mã {code}, {size} byte (cần {files[src]})')
                    stats, who = clean_one(orig, out, title, src)
                    if a.thu:
                        stem = slug(Path(tgt).stem, 50)
                        preview_png(orig, report_dir / f'{stem}-1-goc.png')
                        preview_png(out, report_dir / f'{stem}-2-sach.png')
                        lines.append(f'THỬ    {src} -> {tgt} | {who or "-"} | {stats}')
                        done += 1
                        continue
                    key = f'{BUCKET}/tai-lieu/{CLEAN_ROOT}{tgt}'
                    try:
                        wrangler('put', key, '--file', str(out), '--content-type', MIME[ext(tgt)])
                        code, got = curl(ORIGIN + CLEAN_ROOT + quote(tgt, safe='/') + f'?v={uuid4().hex}')
                    except Exception as err:  # noqa: BLE001
                        raise Transient(f'đưa lên R2: {err}')
                    if code != '200' or int(got) != out.stat().st_size:
                        raise Transient(f'kiểm địa chỉ công khai: mã {code}, {got} byte')
                    clean[src] = {'path': tgt, 'bytes': out.stat().st_size}
                    used.add(tgt)
                    save_map('library-dropbox-clean.json', clean)
                    lines.append(f'SẠCH   {src} -> {tgt} | {who or "-"} | {stats}')
                    done += 1
                except Transient as err:
                    lines.append(f'BỎ QUA {src}: {err} (thử lại lượt sau)')
                    skipped += 1
                except Exception as err:  # noqa: BLE001  (ValueError = failed check; anything else = cannot clean)
                    lines.append(f'GIỮ    {src}: {err}')
                    if not a.thu:
                        hold[src] = {'ly_do': str(err)[:300], 'ngay': TODAY}
                        save_map('library-dropbox-hold.json', hold)
                    held += 1
        print(f'Lượt này: {done} tệp {"chạy thử" if a.thu else "đã làm sạch và đưa lên"}, {held} tệp giữ bản gốc, '
              f'{skipped} tệp thử lại lượt sau.')

    (report_dir / 'bao-cao.txt').write_text('\n'.join(lines) + '\n', 'utf-8')
    for ln in lines:
        if not ln.startswith(('SẠCH', 'THỬ', 'ĐÃ XOÁ')):
            print(ln)


if __name__ == '__main__':
    main(sys.argv[1:])
