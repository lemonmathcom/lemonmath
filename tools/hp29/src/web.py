"""python3 web.py   Đề số 1 của mỗi lớp dạng HTML (../<lớp>/de-01.html) để làm ngay trên điện thoại, và phông công thức rút gọn (../toan.woff2)."""
import os
import re
import unicodedata

from fontTools import subset
from fontTools.ttLib import TTFont

from build import HERE, paper                    # đặt sẵn đường dẫn tới tools/hcm22/src
import render_hp as W
from render import H, P, body, fig, missing_answer, plain

FONT = os.path.join(HERE, '..', '..', 'footer', 'fonts', 'stix-two-math.woff2')
NOTE = {
    9: ['Phần I (3,0 điểm). Câu trắc nghiệm nhiều phương án lựa chọn', 'Phần II (4,0 điểm). Câu trắc nghiệm đúng sai', 'Phần III (3,0 điểm). Câu trắc nghiệm trả lời ngắn'],
    5: ['Phần I. Trắc nghiệm (4,0 điểm)', 'Phần II. Tự luận (6,0 điểm)'],
}
NOTE[12] = NOTE[9]


def by_item(text):
    return '<br/>'.join(re.split(r'(?<=[.;])\s+(?=[a-d]\) )', text))


def card(name, text, drawing, extra, sol):
    shape = fig(drawing).replace('<svg ', f'<svg role="img" aria-label="Hình vẽ của {plain(name)}" ', 1) if drawing else ''
    return f'<article class="q"><p><b>{name}.</b> {H(text)}</p>{shape}{extra}<details><summary>Xem lời giải</summary>{sol}</details></article>'


def web(p):
    g, out = p['grade'], []
    for k, part in enumerate(p['parts']):
        out.append(f'<h3>{NOTE[g][k]}</h3>')
        for i, q in enumerate(part, 1):
            extra = W.options(q['options']) if q.get('options') else ''.join(P(x) for x in q.get('statements') or [])
            if q.get('parts'):                     # tự luận lớp 5
                extra = ''.join(P(x['q']) for x in q['parts'] if x['q'])
                sol = ''
                for j, x in enumerate(q['parts']):
                    more = missing_answer(x)
                    lead = 'abcd'[j] + ') ' if len(q['parts']) > 1 else ''
                    sol += body(lead + x['sol'] + (f'<br/>Đáp số: {more}.' if more else ''))
                name = f"{q['label']} ({W.R.mark(q['points'])} điểm)"
            else:
                ans = ' – '.join(q['answer']) if q.get('statements') else q['answer']
                sol, name = body(by_item(q['solution']), lead=ans), f'Câu {i}'
            out.append(card(name, q['text'], q.get('fig'), extra, sol))
    html = '\n'.join(out)
    html = re.sub(r'(<math(?:(?!</math>).){1,260}</math>)(\u00a0[^\s<]{1,9})', r'<span style="white-space:nowrap">\1\2</span>', html)      # "AB = 8 cm" không bị ngắt trước đơn vị
    return re.sub(r'sai ghi (?:<span[^>]*>)?<math[^>]*><mi>S</mi></math>(?:</span>)?', 'sai ghi S', html)


def small_font(pages):
    """The maths font with only the characters these pages use (letters also as italic mathematics)."""
    used = set(''.join(re.findall(r'<math.*?</math>', ''.join(pages), re.S))) | set('0123456789,;.()[]{}|+−=<>≤≥√∘′→')
    for c in list(used):
        for base, first in (('A', 0x1D434), ('a', 0x1D44E)):
            if c.isascii() and c.isalpha() and c.isupper() == base.isupper():
                used.add('ℎ' if c == 'h' else chr(first + ord(c) - ord(base)))
        for k in range(0x1D6E2, 0x1D71C):
            if unicodedata.normalize('NFKC', chr(k)) == c:
                used.add(chr(k))
    font = TTFont(FONT)
    tool = subset.Subsetter(subset.Options(layout_features=['*'], notdef_outline=True))
    tool.populate(unicodes=[ord(c) for c in used])
    tool.subset(font)
    font.flavor = 'woff2'
    font.save(os.path.join(HERE, '..', 'toan.woff2'))


if __name__ == '__main__':
    pages = []
    for g in (5, 9, 12):
        pages.append(web(paper(g, 1)))
        with open(os.path.join(HERE, '..', str(g), 'de-01.html'), 'w') as fh:
            fh.write(pages[-1] + '\n')
    small_font(pages)
    print([len(x) // 1024 for x in pages], os.path.getsize(os.path.join(HERE, '..', 'toan.woff2')) // 1024, 'KB')
