"""Đưa tệp mới của chủ dự án lên kho R2 (24/12/2026: hai đề Toán 10 và hai đề Toán 11 Trường THPT Nguyễn Huệ, kèm đáp án).

Đặt tệp ở tools/kho/dua-len/<đường dẫn bản sạch>, ví dụ kho-de/kiem-tra-hoc-ki/lop-11/ten-tep.pdf, rồi khai báo trong
data/library-dropbox.json, library-dropbox-clean.json và library-dropbox-titles.json. Workflow "Đưa tệp mới lên kho" chạy
tệp này khi thư mục dua-len đổi trên main: tệp chưa có thì tải lên lemonmath-tailieu, tai-lieu/kho-dropbox-sach/<đường dẫn>;
tệp đã có và giống hệt thì bỏ qua; đã có mà khác thì báo lỗi, không ghi đè. Muốn thay bản đang có (sửa đáp án sai…): ghi đường dẫn
và mã băm SHA-256 của bản cũ vào tools/kho/dua-len/thay.json, chỉ đúng bản đó mới bị thay. Tải xong đọc lại địa chỉ công khai để so.

    python3 tools/kho/dua_len.py            # tải lên (cần CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, npm ci --prefix api)
    python3 tools/kho/dua_len.py --kiem     # chỉ kiểm: tệp có khớp danh mục Thư viện không
"""
import hashlib
import json
import re
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCE = Path(__file__).resolve().parent / 'dua-len'
BUCKET, PREFIX = 'lemonmath-tailieu', 'tai-lieu/kho-dropbox-sach/'
HOST = 'https://kho-goc.lemonmath.com/'
NAME = re.compile(r'kho-(?:de|phieu|tai-lieu)/[a-z0-9][a-z0-9/-]*\.(?:pdf|docx)')
REPLACE = SOURCE / 'thay.json'   # {path: SHA-256 of the copy on the store that may be replaced}
MIME = {'pdf': 'application/pdf', 'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}


def public(key):
    """(status, bytes) through the public address, past the cache."""
    out = subprocess.run(['curl', '-sS', '--retry', '3', '-A', 'Lemonmath upload', '-w', '\n%{http_code}',
                          f'{HOST}{key}?lm-check={time.time_ns()}'], capture_output=True, timeout=180)
    if out.returncode:
        raise RuntimeError('curl: ' + out.stderr.decode().strip())
    body, _, code = out.stdout.rpartition(b'\n')
    return int(code), body


def listed():
    """The files to send, checked against the library catalogue."""
    clean = {row['path']: row['bytes'] for row in json.loads((ROOT / 'data/library-dropbox-clean.json').read_text('utf8')).values()}
    rows = []
    for file in sorted(p for p in SOURCE.rglob('*') if p.is_file() and p != REPLACE):
        path = file.relative_to(SOURCE).as_posix()
        if not NAME.fullmatch(path):
            raise SystemExit('Tên tệp chỉ dùng chữ thường không dấu, số, gạch nối: ' + path)
        rows.append((path, file.read_bytes()))
        # the footer workflow may replace the copy on the store later, so the size is only checked before the upload
        if clean.get(path) != len(rows[-1][1]):
            raise SystemExit(f'Chưa khai báo hoặc sai số byte trong library-dropbox-clean.json: {path} ({len(rows[-1][1])} byte)')
    return rows


def main():
    rows = listed()
    print(f'{len(rows)} tệp, khớp danh mục Thư viện.')
    if '--kiem' in sys.argv:
        return
    replace = json.loads(REPLACE.read_text('utf8')) if REPLACE.exists() else {}
    failed = 0
    for path, data in rows:
        key, digest = PREFIX + path, hashlib.sha256(data).hexdigest()
        code, body = public(key)
        if code == 200:
            stored = hashlib.sha256(body).hexdigest()
            if stored == digest:
                print('đã có: ' + path)
                continue
            if replace.get(path) != stored:
                print('::error::đã có tệp khác ở địa chỉ này, không ghi đè: ' + path)
                failed += 1
                continue
            print('thay bản cũ: ' + path)
        elif code != 404:
            print(f'::error::kho trả lời {code}: {path}')
            failed += 1
            continue
        out = subprocess.run(['npx', '--no-install', 'wrangler', 'r2', 'object', 'put', f'{BUCKET}/{key}', '--file',
                              str(SOURCE / path), '--content-type', MIME[path.rsplit('.', 1)[-1]], '--remote'],
                             cwd=ROOT / 'api', capture_output=True, text=True, timeout=300)
        if out.returncode:
            print('::error::tải lên lỗi: ' + path + ' | ' + ' '.join((out.stderr or out.stdout).split())[-300:])
            failed += 1
            continue
        for wait in (0, 3, 8, 20):
            time.sleep(wait)
            code, body = public(key)
            if code == 200 and hashlib.sha256(body).hexdigest() == digest:
                print('đã tải lên và kiểm: ' + path)
                break
        else:
            print('::error::tải lên xong nhưng địa chỉ công khai chưa đúng: ' + path)
            failed += 1
    raise SystemExit(1 if failed else 0)


if __name__ == '__main__':
    main()
