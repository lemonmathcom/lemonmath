"""Run with a folder of clean A4 PDFs and a Unicode TTF. Requires PyMuPDF, qrcode, Pillow, zxing-cpp."""
from pathlib import Path
from io import BytesIO
import sys
import pymupdf as pdf
import qrcode
import zxingcpp
from PIL import Image

def check(page, url):
    h = page.rect.height
    pix = page.get_pixmap(matrix=pdf.Matrix(4, 4), clip=pdf.Rect(0, h-68, 100, h))
    result = zxingcpp.read_barcode(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))
    assert result and result.text == url
    assert [a.get('uri') for a in page.get_links()] == [url]
    assert url in page.get_text()

def export(src, font):
    grade = src.name.split('-')[1]
    code = '1216/' if grade == '12' else ''
    url = f'https://lemonmath.com/vi/on-hk1/ha-noi-2026/{grade}/{code}{src.name}'
    kind = 'Đề và lời giải tham khảo' if 'loi-giai' in src.name else 'Đề kiểm tra'
    title = f'{kind}  ·  Toán lớp {grade}' + ('  ·  Mã đề 1216' if code else '')
    png = BytesIO()
    qrcode.make(url, box_size=9, border=4).save(png, format='PNG')
    dest = Path(__file__).parent / 'papers' / src.name
    old, doc = pdf.open(src), pdf.open()
    doc.set_metadata(dict(title=title+' – Kiểm tra định kỳ cuối học kỳ I năm học 2026–2027 – Hà Nội', author='Lemonmath',subject='Sở Giáo dục và Đào tạo Hà Nội · 18/12/2026'))
    green = (.02, .32, .27)
    for i, original in enumerate(old):
        assert not original.get_links()
        w, h = original.rect.width, original.rect.height
        p = doc.new_page(width=w, height=h)
        p.show_pdf_page(pdf.Rect(0, 0, w, h-65), old, i)
        p.draw_line((39, h-66), (w-39, h-66), color=green, width=.65)
        p.insert_image(pdf.Rect(34, h-65, 91, h-8), stream=png.getvalue())
        p.insert_text((99, h-43), 'Lemonmath.com', fontsize=12, fontname='hebo', color=green)
        p.insert_text((203, h-43), title, fontsize=10, fontname='LM', fontfile=str(font), color=(.1,.2,.2))
        p.insert_text((99, h-26), url, fontsize=min(9, (w-140)/pdf.get_text_length(url, fontsize=1)), color=green)
        p.insert_link({'kind':pdf.LINK_URI, 'from':pdf.Rect(34,h-65,w-35,h-8), 'uri':url})
    doc.subset_fonts()
    buf = doc.tobytes(garbage=4, deflate=True)
    with pdf.open(stream=buf, filetype='pdf') as out:
        for page in out:
            check(page, url)
    dest.write_bytes(buf)
    dest.with_suffix('.png').write_bytes(png.getvalue())
    print(src.name, len(doc), 'QR OK')

if __name__ == '__main__':
    for src in Path(sys.argv[1]).glob('Toan-*.pdf'):
        export(src, Path(sys.argv[2]))
