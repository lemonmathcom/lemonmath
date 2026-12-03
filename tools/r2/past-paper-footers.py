"""Fill the empty QR slots in the reviewed PDFs already published by Lemonmath."""

import hashlib
import json
import os
import re
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen

import cv2
import numpy as np
import pymupdf as pdf


cv2.setNumThreads(1)
ROOT = Path(__file__).resolve().parents[2]
CATALOG = json.loads((ROOT / 'data/library.json').read_text(encoding='utf-8'))
REVIEWED = json.loads(Path(__file__).with_name('past-paper-footer-inputs.json').read_text(encoding='utf-8'))
DOCUMENTS = {row['ma']: row['tep_pdf'] for row in CATALOG if row['loai'] == 'de-thi'}
PDF_ORIGIN = 'https://tai-lieu.lemonmath.com/'


def request(url, headers=None, body=None):
    req = Request(url, headers={'User-Agent': 'Lemonmath PDF publisher', **(headers or {})},
                  data=body, method='PUT' if body is not None else 'GET')
    try:
        with urlopen(req, timeout=35) as response:
            return response.read(), response.headers
    except HTTPError as error:
        raise RuntimeError(f'{req.method} returned HTTP {error.code}') from None


def page_number(page):
    rect = page.rect
    clip = pdf.Rect(rect.width * .75, rect.height - 65, rect.width, rect.height)
    return next(span for block in page.get_text('dict', clip=clip)['blocks'] for line in block.get('lines', [])
                for span in line['spans'] if re.fullmatch(r'Trang \d+/\d+', span['text']))


def qr_image(page):
    for image in page.get_image_info(xrefs=True):
        x0, y0, x1, y1 = image['bbox']
        if (x0 > page.rect.width * .77 and y0 > page.rect.height - 70 and image['xref'] > 0
                and 26 <= x1 - x0 <= 50 and abs((x1 - x0) - (y1 - y0)) < 1):
            return image
    return None


def verify(document, url):
    detector = cv2.QRCodeDetector()
    for page in document:
        width, height = page.rect.width, page.rect.height
        area = pdf.Rect(width * .76, height - 70, width, height)
        band = page.get_pixmap(matrix=pdf.Matrix(3, 3), clip=area, colorspace=pdf.csGRAY)
        gray = np.frombuffer(band.samples, dtype=np.uint8).reshape(band.height, band.width)
        if (detector.detectAndDecode(gray)[0] != url or
                page_number(page)['text'] != f'Trang {page.number + 1}/{len(document)}'):
            raise ValueError(f'Unexpected footer on page {page.number + 1}')


def add_qr(content, code, reviewed):
    url = 'https://lemonmath.com/d/' + code
    with pdf.open(stream=content, filetype='pdf') as document:
        missing = [page.number for page in document if qr_image(page) is None]
        if not missing:
            verify(document, url)
            return None
        if hashlib.sha256(content).hexdigest() != reviewed['sha256'] or [i + 1 for i in missing] != reviewed['pages']:
            raise ValueError('The existing PDF differs from the reviewed copy')
        first = document[0]
        source = qr_image(first)
        box = pdf.Rect(source['bbox'])
        right, bottom = first.rect.width - box.x1, first.rect.height - box.y1
        number_right = first.rect.width - page_number(first)['bbox'][2]
        font = pdf.Font(fontname='helv')
        for index in missing:
            page = document[index]
            number = page_number(page)
            x, y = page.rect.width - right, page.rect.height - bottom
            target = pdf.Rect(x - box.width, y - box.height, x, y)
            assert page.rotation == 0
            page.add_redact_annot(number['bbox'], fill=False, cross_out=False)
            page.apply_redactions(images=pdf.PDF_REDACT_IMAGE_NONE, graphics=pdf.PDF_REDACT_LINE_ART_NONE)
            assert not page.get_text(clip=target).strip()
            width = font.text_length(number['text'], fontsize=number['size'])
            point = (page.rect.width - number_right - width, number['origin'][1])
            page.insert_text(point, number['text'], fontname='helv', fontsize=number['size'],
                             color=pdf.sRGB_to_pdf(number['color']))
            page.insert_image(target, xref=source['xref'], overlay=True)
            page.insert_link({'kind': pdf.LINK_URI, 'from': target, 'uri': url})
        result = document.tobytes(garbage=3, deflate=True)
    with pdf.open(stream=result, filetype='pdf') as updated, pdf.open(stream=content, filetype='pdf') as original:
        verify(updated, url)
        assert len(updated) == len(original)
        for old, new in zip(original, updated):
            assert old.rect == new.rect
            body = pdf.Rect(0, 0, old.rect.width, old.rect.height - 70)
            assert old.get_text(clip=body) == new.get_text(clip=body)
    return result


def publish(reviewed, api, auth):
    code = reviewed['code']
    key = DOCUMENTS[code]
    if key != reviewed['path'] or f'/{code}/' not in key or not key.startswith('kho-de-thi/'):
        raise ValueError(f'Unexpected R2 key: {code}')
    address = api + quote(key, safe='/')
    content, metadata = request(address, auth)
    result = add_qr(content, code, reviewed)
    if result is None:
        print(f'{code} already verified', flush=True)
        return
    metadata_to_keep = ('content-type', 'content-disposition', 'content-language', 'cache-control', 'expires')
    headers = {name: value for name, value in metadata.items()
               if name.lower() in metadata_to_keep or name.lower().startswith('x-amz-meta-')}
    headers.update({'Content-Type': 'application/pdf', 'If-Match': metadata['ETag'], **auth})
    current, _ = request(address, auth)
    if current != content:
        raise RuntimeError(f'{code} changed while the footer was being prepared')
    response, _ = request(address, headers, result)
    if not json.loads(response).get('success'):
        raise RuntimeError(f'R2 did not accept the update for {code}')
    stored, _ = request(address, auth)
    if stored != result:
        raise RuntimeError(f'R2 returned unexpected PDF for {code}')
    public, _ = request(PDF_ORIGIN + quote(key, safe='/') + '?footer-check=' + str(time.time_ns()))
    if public != result:
        raise RuntimeError(f'The public URL returned an older PDF for {code}')
    print(f'{code} updated and verified', flush=True)


def main():
    account = os.environ['CLOUDFLARE_ACCOUNT_ID'].strip().strip('\"\'')
    token = os.environ['CLOUDFLARE_API_TOKEN'].strip().strip('\"\'')
    if not re.fullmatch('[a-f0-9]{32}', account) or not token:
        raise RuntimeError('Cloudflare credentials are unavailable')
    api = f'https://api.cloudflare.com/client/v4/accounts/{account}/r2/buckets/lemonmath-tailieu/objects/'
    auth = {'Authorization': 'Bearer ' + token}
    if len({row['code'] for row in REVIEWED}) != len(REVIEWED):
        raise RuntimeError('Duplicate document codes')
    with ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(lambda row: publish(row, api, auth), REVIEWED))


if __name__ == '__main__':
    main()
