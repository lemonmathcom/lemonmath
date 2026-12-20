#!/usr/bin/env python3
"""
Printable guide for parents, "Đồng hành cùng con học Toán" / "Maths at home with your child" (13/12/2026).

Writes assets/guides/cam-nang-dong-hanh-cung-con-hoc-toan.pdf (vi) and assets/guides/parents-guide-to-maths-at-home.pdf (en):
4 A4 pages each (2 sheets printed on both sides), footer on odd pages "Step by step", on even pages
"Học với lòng hăng say và niềm phấn khởi" / "Study with passion and excitement", with a QR code and the link of the page
the guide is downloaded from (20/12/2026).

Needs reportlab and the Be Vietnam Pro TTF files (OFL, github.com/google/fonts, ofl/bevietnampro):
    python3 tools/guide/make_guide.py <folder with BeVietnamPro-Regular/-Bold/-SemiBold/-Italic/-ExtraBold.ttf>
Facts and sources are the same as in the parent articles (content/<lang>/parent-articles/).
"""
import os
import sys

from reportlab.graphics.barcode import qr
from reportlab.graphics import renderPDF
from reportlab.graphics.shapes import Drawing
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, CondPageBreak, Frame, KeepTogether, PageBreak, PageTemplate, Paragraph,
                                Spacer, Table, TableStyle)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LEMON = colors.HexColor('#FFD43B')
LEMON_SOFT = colors.HexColor('#FFF6CC')
INK = colors.HexColor('#2B2A33')
MUTED = colors.HexColor('#5F5E6B')
AMBER = colors.HexColor('#B45309')
LINE = colors.HexColor('#E6D98F')

GREEN = colors.HexColor('#2F6B4A')
PAGE = {'vi': 'https://lemonmath.com/vi/phu-huynh/', 'en': 'https://lemonmath.com/parents/'}   # where the guide is downloaded
FOOT = {
    'vi': ('Step by step', 'Học với lòng hăng say và niềm phấn khởi', 'Trang'),
    'en': ('Step by step', 'Study with passion and excitement', 'Page'),
}


def fonts(folder):
    for name, file in (('BVP', 'Regular'), ('BVP-B', 'Bold'), ('BVP-SB', 'SemiBold'), ('BVP-I', 'Italic'), ('BVP-XB', 'ExtraBold')):
        pdfmetrics.registerFont(TTFont(name, os.path.join(folder, 'BeVietnamPro-' + file + '.ttf')))
    pdfmetrics.registerFontFamily('BVP', normal='BVP', bold='BVP-B', italic='BVP-I', boldItalic='BVP-B')


S = {}
K = float(os.environ.get('GUIDE_SCALE', '1.2'))  # type size; 1.2 fills each A4 page


def styles():
    S['title'] = ParagraphStyle('title', fontName='BVP-XB', fontSize=round(21 * K, 2), leading=round(25 * K, 2), textColor=INK, spaceAfter=round(2 * K, 2))
    S['kicker'] = ParagraphStyle('kicker', fontName='BVP-SB', fontSize=round(9.5 * K, 2), leading=round(12 * K, 2), textColor=AMBER, spaceAfter=round(3 * K, 2))
    S['lead'] = ParagraphStyle('lead', fontName='BVP', fontSize=round(10.2 * K, 2), leading=round(14.4 * K, 2), textColor=INK, spaceAfter=round(5 * K, 2))
    S['h2'] = ParagraphStyle('h2', fontName='BVP-B', fontSize=round(13 * K, 2), leading=round(16 * K, 2), textColor=INK, spaceBefore=round(7 * K, 2), spaceAfter=round(3 * K, 2))
    S['h3'] = ParagraphStyle('h3', fontName='BVP-SB', fontSize=round(10.3 * K, 2), leading=round(13 * K, 2), textColor=AMBER, spaceBefore=round(4 * K, 2), spaceAfter=round(1.5 * K, 2))
    S['p'] = ParagraphStyle('p', fontName='BVP', fontSize=round(9.6 * K, 2), leading=round(13.2 * K, 2), textColor=INK, spaceAfter=round(3 * K, 2), alignment=TA_LEFT)
    S['li'] = ParagraphStyle('li', parent=S['p'], leftIndent=11, bulletIndent=1, spaceAfter=round(1.6 * K, 2))
    S['cell'] = ParagraphStyle('cell', fontName='BVP', fontSize=round(8.9 * K, 2), leading=round(11.6 * K, 2), textColor=INK)
    S['cellb'] = ParagraphStyle('cellb', fontName='BVP-SB', fontSize=round(8.9 * K, 2), leading=round(11.6 * K, 2), textColor=INK)
    S['small'] = ParagraphStyle('small', fontName='BVP', fontSize=round(7.6 * K, 2), leading=round(9.8 * K, 2), textColor=MUTED, spaceAfter=round(1 * K, 2))
    S['box'] = ParagraphStyle('box', parent=S['p'], spaceAfter=round(1.5 * K, 2))


def P(text, st='p'):
    return Paragraph(text, S[st])


def bullets(items, mark='•'):
    return [Paragraph(t, S['li'], bulletText=mark) for t in items]


def numbered(items):
    return [Paragraph(t, S['li'], bulletText=str(i + 1) + '.') for i, t in enumerate(items)]


def box(flow, bg=LEMON_SOFT, border=LINE):
    t = Table([[flow]], colWidths=[174 * mm])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), bg), ('BOX', (0, 0), (-1, -1), 0.8, border),
                           ('LEFTPADDING', (0, 0), (-1, -1), 9), ('RIGHTPADDING', (0, 0), (-1, -1), 9),
                           ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6)]))
    return t


def two_cols(left, right, gap=6 * mm):
    w = (174 * mm - gap) / 2
    t = Table([[left, '', right]], colWidths=[w, gap, w])
    t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0),
                           ('RIGHTPADDING', (0, 0), (-1, -1), 0), ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 0)]))
    return t


def grid(rows, widths, head=True, height=None):
    data = [[c if not isinstance(c, str) else P(c, 'cellb' if (head and r == 0) else 'cell') for c in row] for r, row in enumerate(rows)]
    t = Table(data, colWidths=widths, rowHeights=height)
    st = [('GRID', (0, 0), (-1, -1), 0.6, LINE), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
          ('LEFTPADDING', (0, 0), (-1, -1), 5), ('RIGHTPADDING', (0, 0), (-1, -1), 5),
          ('TOPPADDING', (0, 0), (-1, -1), 3.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 3.5)]
    if head:
        st.append(('BACKGROUND', (0, 0), (-1, 0), LEMON))
    t.setStyle(TableStyle(st))
    return t


def qr_code(url, size=24 * mm):
    w = qr.QrCodeWidget(url)
    b = w.getBounds()
    d = Drawing(size, size, transform=[size / (b[2] - b[0]), 0, 0, size / (b[3] - b[1]), 0, 0])
    d.add(w)
    return d


# ---------------------------------------------------------------------------------------------------------------
# Text
# ---------------------------------------------------------------------------------------------------------------
TEXT = {}
TEXT['vi'] = dict(
    kicker='CẨM NANG CHO BỐ MẸ · LEMONMATH.COM',
    title='Đồng hành cùng con học Toán',
    lead='Bố mẹ không cần giỏi Toán mới kèm con được. Điều con cần nhất là một nếp học ngắn và đều, những câu hỏi giúp con tự nghĩ, '
         'và một người lớn tin rằng con sẽ tiến bộ. Cẩm nang này gói gọn những việc đã được nghiên cứu chứng minh là có ích, '
         'để bố mẹ dán lên tủ lạnh hay kẹp vào góc học của con.',
    habit_h='Nếp học 15 phút mỗi ngày',
    habit=['<b>Chọn bài (1 phút).</b> Bài trùng với bài con học ở trường hôm nay.',
           '<b>Đọc cùng con (5 phút).</b> Đọc ví dụ mẫu, hỏi: “Con giảng lại cho bố/mẹ nghe được không?”',
           '<b>Con tự làm (10 phút).</b> Làm phiếu in, không nhìn lời giải, xong tự chấm bằng đáp án.',
           '<b>Ôn lại sau 1, 3 và 7 ngày.</b> Làm lại câu sai. Ôn cách quãng giúp nhớ lâu hơn đọc lại nhiều lần.'],
    core_h='Ba điều cốt lõi',
    core=[('Nói chuyện về số mỗi ngày', 'Đếm đũa, tính tiền chợ, xem còn mấy phút đến giờ đi ngủ. Trẻ được nghe bố mẹ nói về số nhiều hơn thì hiểu con số tốt hơn (Levine và cộng sự, 2010).'),
          ('Hỏi thay vì giảng', 'Câu hỏi đúng lúc giúp con tự tìm ra cách giải. Lời giảng của người lớn chỉ giải quyết được bài hôm nay.'),
          ('Khen sự cố gắng', 'Khen “con rất kiên trì” thay vì “con thông minh quá”. Trẻ được khen cố gắng chịu thử bài khó hơn (Mueller và Dweck, 1998).')],
    calm_h='Giữ giờ học nhẹ nhàng',
    calm='Con của những bố mẹ hay lo lắng về Toán học được ít hơn trong năm, nhưng chỉ khi bố mẹ thường xuyên kèm bài (Maloney và cộng sự, 2015). '
         'Vì thế, khi cả hai bắt đầu bực, hãy dừng lại và học tiếp vào hôm sau. Tránh nói “Toán khó lắm” hay “bố mẹ ngày xưa cũng dốt Toán”.',
    ask_h='Khi con bí bài: 10 câu hỏi gợi mở',
    ask=[('Trước khi bắt đầu', ['Đề bài cho biết gì? Hỏi gì?', 'Con gạch chân số và từ quan trọng nhé.', 'Con vẽ hình hoặc sơ đồ thử xem.', 'Bài này giống bài nào con đã làm?']),
         ('Khi đang làm dở', ['Bước tiếp theo con định làm gì? Vì sao?', 'Nếu số nhỏ hơn thì con làm thế nào?', 'Thử một cách khác xem có ra cùng kết quả?']),
         ('Khi đã làm xong', ['Kết quả này có hợp lí không?', 'Con thay đáp số vào đề để kiểm tra nhé.', 'Con giảng lại như con là cô giáo nhé.'])],
    stuck='Con bí quá 10 phút ở một bài? Đánh dấu lại, làm bài khác, mai hỏi thầy cô. Thầy cô cần thấy chỗ con chưa hiểu.',
    say_h='Nói thế này, thay vì thế này',
    say_head=('Thay vì nói…', 'Hãy thử nói…'),
    say=[('Con thông minh quá!', 'Con đếm lại để kiểm tra, cẩn thận lắm!'),
         ('Sai rồi, để mẹ làm cho.', 'Mình xem lỗi này dạy mình điều gì nhé.'),
         ('Mẹ cũng dốt Toán lắm.', 'Toán có lúc khó, nhưng luyện thì sẽ giỏi lên.'),
         ('Sao lại chỉ được 6 điểm?', 'Phần nào con thấy khó nhất?'),
         ('Bài dễ thế mà không làm được.', 'Bài này mới với con. Mình thử từng bước.'),
         ('Nhanh lên!', 'Cứ làm chắc từng bước, nhanh sẽ đến sau.')],
    age_h='Theo từng lứa tuổi',
    ages=[('Lớp 1–2', 'Dùng đồ vật trước, hình vẽ sau, con số cuối cùng. Tập tách số (7 là 5 và 2). Chơi cờ số tự vẽ: chỉ 4 buổi chơi 15 phút đã giúp trẻ hiểu con số tốt hơn rõ rệt (Siegler và Ramani, 2008).'),
          ('Lớp 3–5', 'Hiểu phép nhân rồi mới học thuộc bảng cửu chương. Học bảng 2, 5, 10 trước; suy phép khó từ phép dễ: 6 × 7 = 5 × 7 + 7. Chơi xúc xắc nhân, đi chợ ước lượng tiền.'),
          ('Lớp 6–8', 'Ngồi cạnh ít đi, hỏi nhiều hơn: “Tuần này con học gì? Phần nào khó?”. Ở tuổi này, trò chuyện về giá trị của việc học và bàn cách học giúp con hơn kèm từng bài (Hill và Tyson, 2009).'),
          ('Lớp 9', 'Học chắc lớp 9 từ đầu năm; tháng 1–3 ôn theo chuyên đề; tháng 4–5 luyện đề bấm giờ và chữa đề kĩ; 2–3 tuần cuối ôn nhẹ, ngủ đủ.')],
    mem_h='Học sao cho nhớ lâu',
    mem=['<b>Tự kiểm tra</b> và <b>ôn cách quãng</b> là hai cách học hiệu quả nhất; đọc lại và tô đậm thuộc nhóm ít hiệu quả (Dunlosky và cộng sự, 2013).',
         '<b>Sổ lỗi sai:</b> mỗi trang một lỗi, chép câu sai, lời giải đúng và một dòng “mình sai vì…”. Đọc sổ lỗi trước bài kiểm tra.',
         '<b>Lùi về chỗ hổng:</b> con lớp 7 yếu phân số? Cho con làm lại bài phân số lớp 5, 6. Lấp xong chỗ hổng, con sẽ đi rất nhanh.'],
    fear_h='Con có đang sợ Toán?',
    fear='Dấu hiệu: đau bụng trước giờ Toán, ở nhà làm được nhưng vào kiểm tra thì “quên sạch”, né bài tập Toán, nói “con không có đầu óc Toán”. '
         'Lo âu Toán học có thể xuất hiện từ lớp 1, kể cả ở học sinh giỏi (Ramirez và cộng sự, 2013). Hãy gọi tên cảm xúc của con, bắt đầu bằng bài dễ, '
         'coi lỗi sai là thông tin và bỏ đồng hồ bấm giờ khi con chưa vững. Nếu nỗi sợ kéo dài, trao đổi với giáo viên chủ nhiệm và chuyên viên tư vấn học đường.',
    track_h='Bảng theo dõi tuần',
    track_note='In trang này nhiều lần hoặc kẻ lại vào vở. Con tự ghi, bố mẹ chỉ viết vào cột cuối.',
    track_head=('Ngày', 'Bài học', 'Số phút', 'Tự chấm<br/>đúng/tổng', 'Câu cần ôn lại', 'Bố mẹ ghi nhận'),
    days=['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'],
    goal='Mục tiêu tuần này: ............................................................................   Số buổi đã học: ...... / 7',
    review_h='Lịch ôn 1 – 3 – 7',
    review_head=('Bài đã học', 'Ngày học', 'Sau 1 ngày', 'Sau 3 ngày', 'Sau 7 ngày'),
    lm_h='Học cùng Lemonmath',
    lm=['Bài học lớp 1–12 theo sách <i>Kết nối tri thức</i>, có ví dụ, lỗi hay gặp và phiếu tự học in được.',
        'Bài kiểm tra mini chấm ngay, có nhận xét và dòng gợi ý riêng cho bố mẹ.',
        '<b>Hành trình học</b> nhắc bài đến hạn ôn; <b>mã phụ huynh</b> giúp bố mẹ theo dõi từ điện thoại của mình.',
        'Bài viết cho bố mẹ: học bảng cửu chương, kèm bài tập, con sợ Toán, trò chơi Toán, ôn thi vào 10…'],
    qr_url='https://lemonmath.com/vi/phu-huynh/',
    qr_text='Quét mã để mở trang Phụ huynh',
    src_h='Nguồn tham khảo',
    src='Levine và cộng sự (2010), <i>Developmental Psychology</i> 46(5). Siegler và Ramani (2008), <i>Developmental Science</i> 11(5). '
        'Mueller và Dweck (1998), <i>J. Personality and Social Psychology</i> 75(1). Maloney và cộng sự (2015), <i>Psychological Science</i> 26(9). '
        'Ramirez và cộng sự (2013), <i>J. Cognition and Development</i> 14(2). Hill và Tyson (2009), <i>Developmental Psychology</i> 45(3). '
        'Dunlosky và cộng sự (2013), <i>Psychological Science in the Public Interest</i> 14(1). Liên kết đầy đủ ở các bài viết trên lemonmath.com/vi/phu-huynh.',
    meta_title='Đồng hành cùng con học Toán - Cẩm nang cho bố mẹ (Lemonmath)',
)
TEXT['en'] = dict(
    kicker='A GUIDE FOR PARENTS · LEMONMATH.COM',
    title='Maths at home with your child',
    lead='You don\'t need to be good at maths to help your child with it. What children need most is a short, regular habit, questions that '
         'make them think, and an adult who believes they will improve. This guide sums up what research shows is worth doing, '
         'small enough to stick on the fridge or keep by your child\'s desk.',
    habit_h='A 15-minute daily habit',
    habit=['<b>Pick a lesson (1 minute).</b> The one that matches today\'s maths at school.',
           '<b>Read together (5 minutes).</b> Go through the worked example and ask: "Can you explain it back to me?"',
           '<b>Your child works alone (10 minutes).</b> On the printed sheet, without solutions, then marks it with the answers.',
           '<b>Review after 1, 3 and 7 days.</b> Redo the mistakes. Spaced review beats rereading many times.'],
    core_h='Three things that matter most',
    core=[('Talk about numbers every day', 'Count chopsticks, add up the shopping, work out minutes until bedtime. Children who hear more number talk understand numbers better (Levine et al., 2010).'),
          ('Ask rather than explain', 'A well-timed question helps your child find the way. An adult\'s explanation only solves today\'s problem.'),
          ('Praise effort', 'Say "you kept going" rather than "you\'re so clever". Children praised for effort take on harder problems (Mueller & Dweck, 1998).')],
    calm_h='Keep maths time calm',
    calm='Children of maths-anxious parents learned less over the year, but only when those parents often helped with homework (Maloney et al., 2015). '
         'So when either of you gets cross, stop and continue tomorrow. Avoid "maths is so hard" or "I was always bad at maths".',
    ask_h='When your child is stuck: 10 questions',
    ask=[('Before starting', ['What does the problem tell you? What does it ask?', 'Underline the important numbers and words.', 'Could you draw a picture or diagram?', 'Which problem from class does it look like?']),
         ('Halfway through', ['What will you do next? Why?', 'If the numbers were smaller, how would you do it?', 'Try another way. Same answer?']),
         ('After finishing', ['Does the answer make sense?', 'Put your answer back into the problem to check.', 'Teach it to me as if you were the teacher.'])],
    stuck='Stuck on one problem for more than 10 minutes? Mark it, move on, ask the teacher tomorrow. The teacher needs to see what isn\'t clear yet.',
    say_h='Try saying this instead',
    say_head=('Instead of…', 'Try…'),
    say=[('You\'re so clever!', 'You counted again to check. That\'s careful work!'),
         ('Wrong. Let me do it.', 'Let\'s see what this mistake can teach us.'),
         ('I was bad at maths too.', 'Maths can be hard, and practice makes you better.'),
         ('Why only 6 out of 10?', 'Which part felt hardest?'),
         ('But it\'s so easy!', 'This is new for you. Let\'s go step by step.'),
         ('Hurry up!', 'Get each step right; speed comes later.')],
    age_h='Age by age',
    ages=[('Grades 1–2', 'Objects first, drawings next, numbers last. Practise splitting numbers (7 is 5 and 2). Play a home-made number track: just four 15-minute sessions clearly improved children\'s number sense (Siegler & Ramani, 2008).'),
          ('Grades 3–5', 'Understand multiplication before memorising tables. Learn the 2, 5 and 10 tables first; work out hard facts from easy ones: 6 × 7 = 5 × 7 + 7. Play dice multiplication and shopping estimates.'),
          ('Grades 6–8', 'Sit beside them less, ask more: "What are you learning this week? What\'s hard?" At this age, talking about the value of learning and how to study helps more than checking every exercise (Hill & Tyson, 2009).'),
          ('Grade 9', 'Master Grade 9 from the start of the year; revise by topic from January to March; timed practice papers and careful corrections in April and May; light review and enough sleep in the last 2–3 weeks.')],
    mem_h='Learning that lasts',
    mem=['<b>Practice testing</b> and <b>spaced review</b> are the two most effective study techniques; rereading and highlighting are among the least (Dunlosky et al., 2013).',
         '<b>Mistakes notebook:</b> one mistake per page, the question, the correct solution and one line "I went wrong because…". Read it before tests.',
         '<b>Go back to the gap:</b> a Grade 7 child weak on fractions? Redo the Grade 5–6 fraction lessons. Once the gap is filled, progress is quick.'],
    fear_h='Is your child afraid of maths?',
    fear='Signs: tummy aches before maths, fine at home but "forgets everything" in tests, avoiding maths homework, saying "I don\'t have a maths brain". '
         'Maths anxiety can start in Grade 1, even in strong students (Ramirez et al., 2013). Name the feeling, start with easy questions, '
         'treat mistakes as information and put the timer away until skills are secure. If the fear lasts, talk to the class teacher and the school counsellor.',
    track_h='Weekly tracker',
    track_note='Print this page again or copy the table into a notebook. Your child fills it in; parents write only in the last column.',
    track_head=('Day', 'Lesson', 'Mins', 'Score<br/>right/total', 'Questions to redo', 'Parent\'s note'),
    days=['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    goal='This week\'s goal: ..................................................................................   Days studied: ...... / 7',
    review_h='The 1 – 3 – 7 review plan',
    review_head=('Lesson', 'Date learned', 'After 1 day', 'After 3 days', 'After 7 days'),
    lm_h='Learning with Lemonmath',
    lm=['Lessons for Grades 1–12 with worked examples, common mistakes and printable self-study sheets.',
        'Mini-tests marked instantly, with feedback and a tip just for parents.',
        '<b>My progress</b> shows which lessons are due for review; a <b>parent code</b> lets you follow along from your own phone.',
        'Articles for parents: times tables, homework help, maths anxiety, maths games, the Grade 10 entrance exam…'],
    qr_url='https://lemonmath.com/parents/',
    qr_text='Scan to open the parents\' page',
    src_h='Sources',
    src='Levine et al. (2010), <i>Developmental Psychology</i> 46(5). Siegler & Ramani (2008), <i>Developmental Science</i> 11(5). '
        'Mueller & Dweck (1998), <i>J. Personality and Social Psychology</i> 75(1). Maloney et al. (2015), <i>Psychological Science</i> 26(9). '
        'Ramirez et al. (2013), <i>J. Cognition and Development</i> 14(2). Hill & Tyson (2009), <i>Developmental Psychology</i> 45(3). '
        'Dunlosky et al. (2013), <i>Psychological Science in the Public Interest</i> 14(1). Full links in the articles at lemonmath.com/parents.',
    meta_title='Maths at home with your child - a guide for parents (Lemonmath)',
)


def story(lang):
    t = TEXT[lang]
    out = []
    # ---- page 1
    out += [P(t['kicker'], 'kicker'), P(t['title'], 'title'), Spacer(1, 2), P(t['lead'], 'lead')]
    out += [P(t['habit_h'], 'h2')] + numbered(t['habit'])
    out += [P(t['core_h'], 'h2')]
    for h, body in t['core']:
        out += [P(h, 'h3'), P(body)]
    out += [Spacer(1, 4), box([P('<b>' + t['calm_h'] + '.</b> ' + t['calm'], 'box')])]
    out += [PageBreak()]
    # ---- page 2
    out += [P(t['ask_h'], 'h2')]
    n = 0
    for h, qs in t['ask']:
        out += [P(h, 'h3')]
        for q in qs:
            n += 1
            out.append(Paragraph('“' + q + '”' if lang == 'vi' else '"' + q + '"', S['li'], bulletText=str(n) + '.'))
    out += [Spacer(1, 4), box([P(t['stuck'], 'box')])]
    out += [P(t['say_h'], 'h2')]
    rows = [list(t['say_head'])] + [list(r) for r in t['say']]
    out += [grid(rows, [87 * mm, 87 * mm])]
    out += [P(t['fear_h'], 'h2'), P(t['fear'])]
    out += [PageBreak()]
    # ---- page 3
    out += [P(t['age_h'], 'h2')]
    rows = [[P('<b>' + a + '</b>', 'cell'), P(b, 'cell')] for a, b in t['ages']]
    out += [grid(rows, [28 * mm, 146 * mm], head=False)]
    out += [P(t['mem_h'], 'h2')] + bullets(t['mem'])
    out += [P(t['review_h'], 'h2')]
    rows = [list(t['review_head'])] + [[''] * 5 for _ in range(7)]
    out += [grid(rows, [54 * mm, 30 * mm, 30 * mm, 30 * mm, 30 * mm], height=[None] + [8.2 * mm] * 7)]
    lm = [P(t['lm_h'], 'h3')] + bullets(t['lm'])
    qrcell = [qr_code(t['qr_url']), Spacer(1, 2), P(t['qr_text'], 'small')]
    tb = Table([[lm, qrcell]], colWidths=[138 * mm, 36 * mm])
    tb.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('BACKGROUND', (0, 0), (-1, -1), LEMON_SOFT), ('BOX', (0, 0), (-1, -1), 0.8, LINE),
                            ('LEFTPADDING', (0, 0), (-1, -1), 8), ('RIGHTPADDING', (0, 0), (-1, -1), 8), ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 6)]))
    out += [Spacer(1, 8), tb]
    out += [PageBreak()]
    # ---- page 4: weekly tracker
    out += [P(t['track_h'], 'h2'), P(t['track_note'], 'small'), Spacer(1, 3)]
    rows = [list(t['track_head'])] + [[P('<b>' + d + '</b>', 'cell'), '', '', '', '', ''] for d in t['days']]
    out += [grid(rows, [28 * mm, 38 * mm, 15 * mm, 26 * mm, 35 * mm, 32 * mm], height=[None] + [22 * mm] * 7)]
    out += [Spacer(1, 6), P(t['goal'])]
    out += [Spacer(1, 6), P('<b>' + t['src_h'] + '.</b> ' + t['src'], 'small')]
    return out


def build(lang, outfile):
    first, second, word = FOOT[lang]
    link = PAGE[lang]
    prompt = 'Quét mã để xem lời giải và tài liệu cùng chủ đề: ' if lang == 'vi' else 'Scan for solutions and more on this topic: '

    def footer(canvas, doc):
        canvas.saveState()
        n = canvas.getPageNumber()
        canvas.setStrokeColor(LEMON)
        canvas.setLineWidth(1.6)
        canvas.line(18 * mm, 14 * mm, 192 * mm, 14 * mm)
        canvas.setFont('BVP-SB', 8.2)
        canvas.setFillColor(INK)
        canvas.drawString(18 * mm, 9.5 * mm, 'lemonmath.com')
        canvas.setFont('BVP-I', 8.2)
        canvas.setFillColor(AMBER)
        canvas.drawCentredString(98 * mm, 9.5 * mm, first if n % 2 == 1 else second)
        canvas.setFont('BVP', 8.2)
        canvas.setFillColor(MUTED)
        canvas.drawRightString((179 if n in (1, 4) else 192) * mm, 9.5 * mm, '%s %d/4' % (word, n))
        # Chân trang mã QR, bản nhẹ (20/12/2026): lời mời, link và mã QR khoảng 1 cm ở trang đầu và trang cuối
        if n in (1, 4):
            canvas.setFont('BVP', 6.8)
            canvas.drawString(18 * mm, 5 * mm, prompt)
            x = 18 * mm + pdfmetrics.stringWidth(prompt, 'BVP', 6.8)
            canvas.setFillColor(GREEN)
            canvas.drawString(x, 5 * mm, link.replace('https://', '').rstrip('/'))
            renderPDF.draw(qr_code(link, 10 * mm), canvas, 182 * mm, 3 * mm)
            canvas.linkURL(link, (18 * mm, 2 * mm, 192 * mm, 14 * mm), relative=0)
        canvas.restoreState()

    doc = BaseDocTemplate(outfile, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=14 * mm, bottomMargin=18 * mm,
                          title=TEXT[lang]['meta_title'], author='Lemonmath', subject='lemonmath.com', creator='Lemonmath')
    frame = Frame(18 * mm, 18 * mm, 174 * mm, A4[1] - 32 * mm, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0, id='f')
    doc.addPageTemplates([PageTemplate(id='p', frames=[frame], onPage=footer)])
    doc.build(story(lang))


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    fonts(sys.argv[1])
    styles()
    out = os.path.join(ROOT, 'assets', 'guides')
    os.makedirs(out, exist_ok=True)
    for lang, name in (('vi', 'cam-nang-dong-hanh-cung-con-hoc-toan.pdf'), ('en', 'parents-guide-to-maths-at-home.pdf')):
        build(lang, os.path.join(out, name))
        print('wrote', os.path.join('assets', 'guides', name))


if __name__ == '__main__':
    main()
