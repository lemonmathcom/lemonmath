"""Render papers to A4 PDFs (đề + hướng dẫn giải)."""
import re, io
from fractions import Fraction as F
from reportlab import rl_config
rl_config.invariant = 1
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table, TableStyle,
                                KeepTogether, Flowable)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderPDF
import figs
from common import vn

LIB = '/usr/share/fonts/truetype/liberation/LiberationSerif-'
pdfmetrics.registerFont(TTFont('TNR', LIB + 'Regular.ttf'))
pdfmetrics.registerFont(TTFont('TNR-B', LIB + 'Bold.ttf'))
pdfmetrics.registerFont(TTFont('TNR-I', LIB + 'Italic.ttf'))
pdfmetrics.registerFont(TTFont('TNR-BI', LIB + 'BoldItalic.ttf'))
pdfmetrics.registerFont(TTFont('DV', '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'))
from reportlab.lib.fonts import addMapping
addMapping('TNR', 0, 0, 'TNR'); addMapping('TNR', 1, 0, 'TNR-B'); addMapping('TNR', 0, 1, 'TNR-I'); addMapping('TNR', 1, 1, 'TNR-BI')

GREEN = colors.Color(0, .39, .33)
BASE = ParagraphStyle('b', fontName='TNR', fontSize=12, leading=16.5, alignment=TA_LEFT)
JUST = ParagraphStyle('j', parent=BASE, alignment=TA_JUSTIFY)
IND = ParagraphStyle('i', parent=BASE, leftIndent=14)
IND2 = ParagraphStyle('i2', parent=BASE, leftIndent=28)
SMALL = ParagraphStyle('s', parent=BASE, fontSize=10.5, leading=13)
CEN = ParagraphStyle('c', parent=BASE, alignment=TA_CENTER)
HEAD = ParagraphStyle('h', parent=BASE, fontName='TNR-B', fontSize=12.5, leading=17, spaceBefore=6, spaceAfter=3)
SOL = ParagraphStyle('so', parent=BASE, fontSize=11.5, leading=15.5, alignment=TA_JUSTIFY)

SITE = 'https://lemonmath.com/vi/on-hk1/tphcm-2026/'


def mk(t):
    t = t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    t = t.replace('&lt;br/&gt;', '<br/>')
    for tag in ('sub', 'sup', 'b', 'i'):
        t = t.replace(f'&lt;{tag}&gt;', f'<{tag}>').replace(f'&lt;/{tag}&gt;', f'</{tag}>')
    t = re.sub('([∈⊥ℝ∠⇔⇒])', r'<font name="DV" size="10.5">\1</font>', t)
    return t


def P(t, st=BASE):
    return Paragraph(mk(t), st)


class Fig(Flowable):
    def __init__(self, d, align='center'):
        super().__init__(); self.d = d; self.align = align
        self.width, self.height = d.width, d.height

    def wrap(self, aw, ah):
        self.aw = aw
        return aw, self.d.height + 4

    def draw(self):
        x = (self.aw - self.d.width) / 2 if self.align == 'center' else 14
        renderPDF.draw(self.d, self.canv, x, 2)


def qr_drawing(url, size=46):
    w = QrCodeWidget(url); w.barLevel = 'M'
    b = w.getBounds(); bw, bh = b[2] - b[0], b[3] - b[1]
    d = Drawing(size, size, transform=[size / bw, 0, 0, size / bh, 0, 0]); d.add(w)
    return d


def two(n):
    return '%02d' % n


def stat_table(spec):
    data = [spec['head'], spec['row']]
    cw = [88] + [ (440 - 88) / (len(spec['head']) - 1)] * (len(spec['head']) - 1)
    t = Table([[P(c, ParagraphStyle('t', parent=BASE, fontSize=11, alignment=TA_CENTER)) for c in r] for r in data], colWidths=cw)
    t.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), .6, colors.black), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                           ('TOPPADDING', (0, 0), (-1, -1), 2), ('BOTTOMPADDING', (0, 0), (-1, -1), 3)]))
    return t


def fig_flow(spec):
    if spec[0] == 'table':
        return stat_table(spec[1])
    return Fig(figs.make(spec))


def options(opts, letters='ABCD'):
    L = max(len(o) for o in opts)
    cells = [P(f'<b>{l}.</b> {o}') for l, o in zip(letters, opts)]
    if L <= 17:
        rows, cw = [cells], [118] * 4
    elif L <= 40:
        rows, cw = [cells[:2], cells[2:]], [236, 236]
    else:
        rows, cw = [[c] for c in cells], [472]
    t = Table(rows, colWidths=cw, hAlign='LEFT')
    t.setStyle(TableStyle([('LEFTPADDING', (0, 0), (-1, -1), 12), ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 1)]))
    return t


INFO = {5: (35, 'LỚP 5'), 9: (90, 'LỚP 9'), 12: (90, 'LỚP 12')}


def header(p, pages):
    g = p['grade']; minutes, cls = INFO[g]
    left = [P('<b>LEMONMATH</b>', CEN), P('Theo cấu trúc đề chung TP.HCM', ParagraphStyle('x', parent=CEN, fontSize=10.5)), Spacer(1, 4)]
    box = Table([[P(f'<b>ĐỀ ÔN TẬP {two(p["no"])}</b>', CEN)]], colWidths=[150])
    box.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), .9, colors.black), ('TOPPADDING', (0, 0), (-1, -1), 2), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)]))
    left += [box, Spacer(1, 3), P(f'<i>(Đề kiểm tra có {two(pages)} trang)</i>', ParagraphStyle('x', parent=CEN, fontSize=10.5))]
    right = [P('<b>KIỂM TRA ĐỊNH KỲ CUỐI HỌC KỲ I</b>', CEN), P('<b>NĂM HỌC 2026 – 2027</b>', CEN), P(f'<b>Môn: TOÁN – {cls}</b>', CEN),
             P('Ngày làm bài: …… / …… / …………', CEN), P(f'<b>Thời gian làm bài: {minutes} phút</b>', CEN),
             P('<i>(Không kể thời gian phát đề)</i>', ParagraphStyle('x', parent=CEN, fontSize=10.5))]
    if g == 12:
        code = Table([[P(f'<b>Mã đề: {p["code"]}</b>', CEN)]], colWidths=[110], hAlign='CENTER')
        code.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), .9, colors.black), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)]))
        right += [Spacer(1, 3), code]
    t = Table([[left, right]], colWidths=[200, 280])
    t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0)]))
    out = [t, Spacer(1, 8)]
    if g == 5:
        hs = ParagraphStyle('hs', parent=CEN, fontSize=10.5, leading=12)
        sc = Table([[P('<b>Điểm</b>', hs), '', P('<b>Chữ ký và họ tên người chấm 1</b>', hs), P('<b>Chữ ký và họ tên người chấm 2</b>', hs), P('<b>SỐ PHÁCH</b><br/><i>(Ban phách ghi)</i>', hs)],
                    [P('<i>Bằng số</i>', hs), P('<i>Bằng chữ</i>', hs), '', '', ''], ['', '', '', '', '']],
                   colWidths=[66, 90, 104, 104, 106], rowHeights=[None, None, 52])
        sc.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), .7, colors.black), ('SPAN', (0, 0), (1, 0)), ('SPAN', (2, 0), (2, 1)), ('SPAN', (3, 0), (3, 1)), ('SPAN', (4, 0), (4, 1)),
                                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE')]))
        out += [sc, Spacer(1, 4), P(f'<i>Bài kiểm tra gồm {pages} trang. Học sinh làm bài vào đề.</i>', CEN), Spacer(1, 4)]
    return out


def dots(n):
    return [P('.' * 150, ParagraphStyle('d', parent=BASE, fontSize=11, leading=19, textColor=colors.Color(.45, .45, .45))) for _ in range(n)]


def paper_story(p, pages):
    g = p['grade']; st = header(p, pages)
    if g == 12:
        p1, p2, p3 = p['parts']
        st.append(P('<b>PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.</b> Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi thí sinh chỉ chọn một phương án.', JUST))
        for i, q in enumerate(p1, 1):
            blk = [P(f'<b>Câu {i}.</b> ' + q['text'], JUST)]
            if q.get('fig'): blk.append(fig_flow(q['fig']))
            blk.append(options(q['options']))
            st.append(KeepTogether(blk + [Spacer(1, 3)]))
        st.append(P('<b>PHẦN II. Câu trắc nghiệm đúng sai.</b> Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.', JUST))
        for i, q in enumerate(p2, 1):
            blk = [P(f'<b>Câu {i}.</b> ' + q['text'], JUST)]
            if q.get('fig'): blk.append(fig_flow(q['fig']))
            blk += [P(x, IND) for x in q['statements']]
            st.append(KeepTogether(blk + [Spacer(1, 3)]))
        st.append(P('<b>PHẦN III. Câu trắc nghiệm trả lời ngắn.</b> Thí sinh trả lời từ câu 1 đến câu 6.', JUST))
        for i, q in enumerate(p3, 1):
            blk = [P(f'<b>Câu {i}.</b> ' + q['text'], JUST)]
            if q.get('fig'): blk.append(fig_flow(q['fig']))
            st.append(KeepTogether(blk + [Spacer(1, 3)]))
    elif g == 9:
        for q in p['parts'][0]:
            lab = f"<b>{q['label']} ({vn(q['points'], 1)} điểm).</b> "
            blk = [P(lab + q['text'], JUST)]
            if q.get('fig'): blk.append(fig_flow(q['fig']))
            first = []
            for prt in q['parts']:
                if prt['q']: first.append(P(prt['q'], IND))
            st.append(KeepTogether(blk + first + [Spacer(1, 5)]))
    else:
        mcq, ess = p['parts']
        st.append(P('<b>I. TRẮC NGHIỆM (3,0 điểm)</b>', BASE))
        st.append(P('<i>Khoanh vào chữ cái đặt trước câu trả lời đúng.</i>', CEN))
        for i, q in enumerate(mcq, 1):
            blk = [P(f'<b>Câu {i}.</b> ' + q['text'], JUST)]
            if q.get('fig'): blk.append(fig_flow(q['fig']))
            blk.append(options(q['options']))
            st.append(KeepTogether(blk + [Spacer(1, 4)]))
        st.append(P('<b>II. TỰ LUẬN (7,0 điểm)</b>', BASE))
        lines = {'Câu 7': 5, 'Câu 8': 4, 'Câu 9': 7, 'Câu 10': 7, 'Câu 11': 7, 'Câu 12': 3}
        for q in ess:
            lab = f"<b>{q['label']} ({vn(q['points'], 1)} điểm).</b> "
            blk = [P(lab + q['text'], JUST)]
            if q.get('fig'): blk.append(fig_flow(q['fig']))
            for prt in q['parts']:
                if prt['q']: blk.append(P(prt['q'], IND))
            st.append(KeepTogether(blk + dots(lines[q['label']]) + [Spacer(1, 4)]))
    st += [Spacer(1, 8), P('<b>------ HẾT ------</b>', CEN),
           P('<i>Đề ôn tập do Lemonmath biên soạn theo cấu trúc đề chung của Sở GD&amp;ĐT TP.HCM (công bố tháng 12/2026). Đây không phải đề chính thức.</i>'.replace('&amp;', '&'),
             ParagraphStyle('n', parent=CEN, fontSize=10, leading=12))]
    return st


def solution_story(p):
    g = p['grade']; st = []
    code = f' · MÃ {p["code"]}' if p['code'] else ''
    st.append(P(f'<b>TOÁN {g} · HƯỚNG DẪN GIẢI · ĐỀ ÔN TẬP {two(p["no"])}{code}</b>', ParagraphStyle('t', parent=CEN, fontSize=13.5, leading=18, textColor=GREEN)))
    st.append(P('<i>Đề ôn theo cấu trúc đề chung TP.HCM ngày 22/12/2026 · Lemonmath biên soạn, không phải đề chính thức của Sở. '
                'Mọi đáp số đã được máy tính lại độc lập; nếu em thấy chỗ nào chưa ổn, hãy báo cho Lemonmath theo số đề và số câu nhé.</i>',
                ParagraphStyle('n', parent=CEN, fontSize=10, leading=12.5)))
    st.append(Spacer(1, 6))
    if g == 12:
        p1, p2, p3 = p['parts']
        st.append(P('<b>BẢNG ĐÁP ÁN</b>', HEAD))
        r1 = [['Câu'] + [str(i) for i in range(1, 13)], ['Đáp án'] + [q['answer'] for q in p1]]
        r2 = [['Phần II'] + [f'Câu {i}' for i in range(1, 5)], ['Đáp án'] + [' – '.join(q['answer']) for q in p2]]
        r3 = [['Phần III'] + [f'Câu {i}' for i in range(1, 7)], ['Đáp số'] + [q['answer'] for q in p3]]
        for rows, cw in [(r1, [56] + [34.5] * 12), (r2, [56] + [104] * 4), (r3, [56] + [69.3] * 6)]:
            t = Table([[P(c, ParagraphStyle('t', parent=BASE, fontSize=11, alignment=TA_CENTER)) for c in r] for r in rows], colWidths=cw)
            t.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), .6, colors.black), ('BACKGROUND', (0, 0), (-1, 0), colors.Color(.92, .96, .93))]))
            st += [t, Spacer(1, 5)]
        st.append(P('<i>Cách tính điểm: Phần I mỗi câu đúng 0,25 điểm. Phần II mỗi câu: đúng 1 ý được 0,1 điểm; 2 ý 0,25 điểm; 3 ý 0,5 điểm; cả 4 ý 1 điểm. Phần III mỗi câu đúng 0,5 điểm.</i>', SMALL))
        st.append(P('<b>PHẦN I</b>', HEAD))
        for i, q in enumerate(p1, 1):
            st.append(P(f'<b>Câu {i}. {q["answer"]}.</b> ' + q['solution'], SOL))
        st.append(P('<b>PHẦN II</b>', HEAD))
        for i, q in enumerate(p2, 1):
            st.append(P(f'<b>Câu {i}. {" – ".join(q["answer"])}.</b> ' + q['solution'], SOL))
        st.append(P('<b>PHẦN III</b>', HEAD))
        for i, q in enumerate(p3, 1):
            st.append(P(f'<b>Câu {i}. Đáp số: {q["answer"]}.</b> ' + q['solution'], SOL))
    elif g == 9:
        for q in p['parts'][0]:
            st.append(P(f"<b>{q['label']} ({vn(q['points'], 1)} điểm)</b>", HEAD))
            if q.get('solfig'):
                st.append(Fig(figs.make(q['solfig'])))
            for prt in q['parts']:
                head = (prt['q'].split(')')[0] + ') ') if prt['q'][:2] in ('a)', 'b)', 'c)') else ''
                if q['label'] == 'Câu 1':
                    head = 'a) ' if prt is q['parts'][0] else 'b) '
                st.append(P(f'<b>{head}</b>' + prt['sol'] + f' <i>({vn(prt["points"], 2)} điểm)</i>'.replace(',00 ', ' ').replace(',50 ', ',5 '), SOL))
                st.append(P(f'<b>Đáp số:</b> {prt["a"]}', ParagraphStyle('a', parent=SOL, leftIndent=14)))
    else:
        mcq, ess = p['parts']
        st.append(P('<b>I. TRẮC NGHIỆM</b> (mỗi câu đúng 0,5 điểm)', HEAD))
        t = Table([[P(c, ParagraphStyle('t', parent=BASE, alignment=TA_CENTER)) for c in r] for r in
                   [['Câu'] + [str(i) for i in range(1, 7)], ['Đáp án'] + [q['answer'] for q in mcq]]], colWidths=[70] + [60] * 6)
        t.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), .6, colors.black), ('BACKGROUND', (0, 0), (-1, 0), colors.Color(.92, .96, .93))]))
        st += [t, Spacer(1, 4)]
        for i, q in enumerate(mcq, 1):
            st.append(P(f'<b>Câu {i}. {q["answer"]}.</b> ' + q['solution'], SOL))
        st.append(P('<b>II. TỰ LUẬN</b>', HEAD))
        for q in ess:
            st.append(P(f"<b>{q['label']} ({vn(q['points'], 1)} điểm)</b>", ParagraphStyle('h2', parent=SOL, fontName='TNR-B', spaceBefore=4)))
            for prt in q['parts']:
                head = (prt['q'].split(')')[0] + ') ') if prt['q'][:2] in ('a)', 'b)') else ''
                st.append(P(f'<b>{head}</b>' + prt['sol'] + f' <i>({vn(prt["points"], 2)} điểm)</i>'.replace(',00 ', ' ').replace(',50 ', ',5 '), SOL))
    st += [Spacer(1, 8), P('<i>Chúc em làm bài thật tự tin. Làm sai một câu không sao cả: đọc lại lời giải, tự làm lại câu đó vào hôm sau, em sẽ nhớ lâu hơn.</i>',
                            ParagraphStyle('e', parent=CEN, fontSize=10.5, textColor=GREEN))]
    return st


def build(story_fn, p, path, kind):
    g = p['grade']; url = SITE + f'{g}/'
    title = f'Toán {g} · Đề ôn tập TP.HCM {two(p["no"])}' + (' · Hướng dẫn giải' if kind == 'giai' else '') + ' · Lemonmath'
    qr = qr_drawing(url)
    counter = {}

    def footer(canv, doc):
        canv.saveState()
        n = doc.page
        canv.setStrokeColor(colors.Color(.6, .7, .65)); canv.setLineWidth(.5)
        canv.line(18 * mm, 21 * mm, 192 * mm, 21 * mm)
        renderPDF.draw(qr, canv, 18 * mm, 4.5 * mm)
        canv.setFont('TNR-B', 10); canv.setFillColor(GREEN)
        canv.drawString(36 * mm, 14 * mm, f'Lemonmath.com   |   Toán {g} · Đề ôn tập TP.HCM {two(p["no"])}' + (' · Lời giải' if kind == 'giai' else ''))
        canv.setFont('TNR', 9); canv.setFillColor(colors.Color(.25, .35, .32))
        canv.drawString(36 * mm, 9.5 * mm, url)
        canv.setFont('TNR-I', 8.5)
        canv.drawString(36 * mm, 5.5 * mm, 'Đề ôn tập do Lemonmath biên soạn, không phải đề chính thức của Sở GD&ĐT.')
        canv.setFillColor(colors.black); canv.setFont('TNR', 10)
        tot = counter.get('total', '?')
        canv.drawRightString(192 * mm, 9.5 * mm, f'Trang {n}/{tot}' + (f' – Mã đề {p["code"]}' if p['code'] and kind == 'de' else ''))
        canv.restoreState()

    def make(pages):
        buf = io.BytesIO()
        doc = BaseDocTemplate(buf, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=14 * mm, bottomMargin=25 * mm,
                              title=title, author='Lemonmath', subject='Đề ôn tập kiểm tra cuối học kì I', creator='Lemonmath')
        frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='f')
        doc.addPageTemplates([PageTemplate(id='p', frames=[frame], onPage=footer)])
        story = story_fn(p, pages) if kind == 'de' else story_fn(p)
        doc.build(story)
        return buf, doc.page

    buf, n = make(4)
    counter['total'] = n
    buf, n2 = make(n)
    if n2 != n:
        counter['total'] = n2; buf, n2 = make(n2)
    with open(path, 'wb') as fh:
        fh.write(buf.getvalue())
    return n2
