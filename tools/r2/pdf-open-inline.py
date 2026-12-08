"""Let "Mở PDF đề" open the paper in the browser instead of downloading it (08/12/2026).

The 33 exam PDFs in pdf-open-inline.json were re-uploaded on 03-04/12/2026 with the headers of a "?download=1"
response baked into the R2 object (Content-Disposition: attachment), so even the plain address used by the
"Mở PDF đề" buttons of the /d/ lookup pages forced a download. Every other PDF on tai-lieu.lemonmath.com opens at
its plain address; "?download=1" (exactly that query) downloads, because a header rule on the zone adds
"attachment" for it.

For each file: check the public copy still has the recorded bytes, download the object, upload the same bytes with
Content-Type: application/pdf and the same Cache-Control (no-store keeps revised papers fresh) but no
Content-Disposition, then check that the plain address opens (same bytes) and that "?download=1" still downloads. Files already fixed are skipped, so the workflow can run again safely.
Run by .github/workflows/pdf-open-inline.yml with the secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.
"""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from time import sleep
from urllib.parse import quote
from uuid import uuid4

ROOT = Path(__file__).resolve().parents[2]
BUCKET = 'lemonmath-assets'          # serves https://tai-lieu.lemonmath.com (giao-viec/CLOUDFLARE.md)
HOST = 'https://tai-lieu.lemonmath.com/'
KEY = re.compile(r'kho-de-thi/[A-Za-z0-9/_-]+\.pdf')


def fetch(key, query):
    """GET through the public address with a fresh cache key; returns (status, headers, body)."""
    url = HOST + quote(key, safe='/') + query
    with TemporaryDirectory() as tmp:
        head, body = Path(tmp) / 'h', Path(tmp) / 'b'
        out = subprocess.run(['curl', '-sS', '-A', 'Lemonmath deployment verifier', '-H', 'Cache-Control: no-cache',
                              '-D', str(head), '-o', str(body), '-w', '%{http_code}', url],
                             capture_output=True, text=True, timeout=60)
        if out.returncode:
            raise RuntimeError(f'curl failed for {url}: {out.stderr.strip()}')
        headers = {}
        for line in head.read_text('latin-1').splitlines():
            name, sep, value = line.partition(':')
            if sep:
                headers[name.strip().lower()] = value.strip()
        return int(out.stdout), headers, body.read_bytes()


def opens_inline(headers):
    return not headers.get('content-disposition', '').lower().startswith('attachment')


def wrangler(*args):
    out = subprocess.run(['npx', '--no-install', 'wrangler', 'r2', 'object', *args, '--remote'],
                         cwd=ROOT / 'api', timeout=180, capture_output=True, text=True)
    if out.returncode:
        tail = ' | '.join((out.stderr + out.stdout).strip().splitlines()[-6:])
        raise RuntimeError(f'wrangler r2 object {args[0]} failed: {tail}')


def fix(row):
    key, size, digest = row['key'], row['bytes'], row['sha256']
    if not KEY.fullmatch(key):
        raise ValueError(f'Unexpected key {key}')
    status, headers, body = fetch(key, f'?lm-check={uuid4().hex}')
    if status != 200 or len(body) != size or sha256(body).hexdigest() != digest:
        raise RuntimeError(f'{key}: the public file is not the recorded one (status {status}); nothing changed')
    if opens_inline(headers):
        return f'already opens: {key}'
    with TemporaryDirectory() as tmp:
        stored = Path(tmp) / 'stored.pdf'
        wrangler('get', f'{BUCKET}/{key}', '--file', str(stored))
        data = stored.read_bytes()
        if len(data) != size or sha256(data).hexdigest() != digest:
            raise RuntimeError(f'{key}: the R2 object differs from the public file; nothing changed')
        cache = ['--cache-control', headers['cache-control']] if headers.get('cache-control') else []
        wrangler('put', f'{BUCKET}/{key}', '--file', str(stored), '--content-type', 'application/pdf', *cache)
    for wait in (0, 2, 5, 10, 20):
        sleep(wait)
        status, headers, body = fetch(key, f'?lm-check={uuid4().hex}')
        if status == 200 and opens_inline(headers) and sha256(body).hexdigest() == digest:
            break
    else:
        raise RuntimeError(f'{key}: still not opening in the browser after the upload')
    status, headers, body = fetch(key, '?download=1')   # the zone rule matches this exact query only
    if (status != 200 or sha256(body).hexdigest() != digest
            or not headers.get('content-disposition', '').lower().startswith('attachment')):
        raise RuntimeError(f'{key}: "?download=1" no longer downloads')
    return f'fixed: {key}'


def main():
    for name in ('CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'):
        value = os.environ.get(name, '').strip().strip('"\'')
        if not value:
            raise RuntimeError(f'{name} is unavailable')
        os.environ[name] = value
    os.environ['WRANGLER_SEND_METRICS'] = 'false'
    rows = json.loads((Path(__file__).with_suffix('.json')).read_text('utf-8'))
    if len({row['key'] for row in rows}) != len(rows):
        raise RuntimeError('Duplicate keys')
    def attempt(row):
        try:
            return fix(row)
        except Exception as error:   # reported below as a workflow annotation (readable without signing in)
            return f'error: {row["key"]}: {error}'

    with ThreadPoolExecutor(max_workers=4) as pool:
        results = list(pool.map(attempt, rows))
    for line in results:
        print(line, flush=True)
    errors = [line for line in results if line.startswith('error')]
    for line in errors[:5]:
        print('::error::' + line.replace('\n', ' ')[:900], flush=True)
    summary = (f'{sum(r.startswith("fixed") for r in results)} fixed, '
               f'{sum(r.startswith("already") for r in results)} already opening, {len(errors)} errors')
    print(('::error::' if errors else '::notice::') + summary, flush=True)
    if errors:
        raise SystemExit(1)


if __name__ == '__main__':
    try:
        main()
    except SystemExit:
        raise
    except Exception as error:
        print(f'::error::{error}'[:900], flush=True)
        raise
