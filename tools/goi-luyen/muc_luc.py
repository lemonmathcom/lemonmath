"""Tên bài, mô tả, lời giới thiệu, thời gian và mức độ câu hỏi của các bộ tài liệu (xem chuyen.py)."""
ALL = {}
def add(lid, minutes, vi, en, note=None):
    ALL[lid] = {'vi': list(vi), 'en': list(en), 'min': minutes}
    if note: ALL[lid]['note'] = note

# ---------------------------------------------------------------- AP Precalculus, AP Statistics
add('apprecalc-practice-exam-2', 175,
    ('Đề luyện AP Precalculus số 2', 'Đề luyện AP Precalculus số 2 theo cấu trúc 2027: 42 câu trắc nghiệm chấm ngay, 4 câu tự luận có lời giải và thang điểm.',
     'Đề số 2 có cùng cấu trúc với [đề số 1](lesson:apprecalc-practice-exam-1), nhưng mọi câu hỏi đều mới. Bạn nên làm sau khi đã chữa xong đề số 1. Khi đó điểm lần này cho biết phần nào đã tiến bộ thật.'),
    ('AP Precalculus practice exam 2', 'A second full AP Precalculus practice exam in the 2027 format: 42 multiple-choice questions marked instantly and 4 free-response questions with scoring.',
     'This exam has the same format as [practice exam 1](lesson:apprecalc-practice-exam-1), with new questions throughout. Take it after you have gone back over your mistakes in exam 1, so that the score shows what has really improved. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.'))
add('apprecalc-practice-exam-3', 175,
    ('Đề luyện AP Precalculus số 3', 'Đề luyện AP Precalculus số 3 theo cấu trúc 2027: 42 câu trắc nghiệm mới, 4 câu tự luận có lời giải, thang điểm từng ý.',
     'Hãy để dành đề số 3 cho giai đoạn gần ngày thi. Bạn làm liền một buổi, bấm giờ từng phần, cất điện thoại sang phòng khác. Cảm giác quen với gần ba tiếng tập trung cũng quan trọng như kiến thức.'),
    ('AP Precalculus practice exam 3', 'A third full AP Precalculus practice exam in the 2027 format: 42 new multiple-choice questions and 4 free-response questions with point-by-point scoring.',
     'Keep this exam for the weeks just before the real one. Sit it in one session, time each part and put your phone in another room: getting used to almost three hours of concentration matters as much as the mathematics. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.'))
add('apstats-practice-exam-2', 180,
    ('Đề luyện AP Statistics số 2', 'Đề luyện AP Statistics số 2 theo cấu trúc 2027: 42 câu trắc nghiệm chấm ngay và 4 câu tự luận 10 điểm có bài làm mẫu.',
     'Đề số 2 giữ cấu trúc của [đề số 1](lesson:apstats-practice-exam-1) với câu hỏi mới hoàn toàn. Khi viết tự luận, bạn nhớ nêu điều kiện, kèm đơn vị và trả lời đúng bối cảnh. Phần lớn điểm rơi ở ba chỗ đó.'),
    ('AP Statistics practice exam 2', 'A second full AP Statistics practice exam in the 2027 format: 42 multiple-choice questions marked instantly and four 10-point free-response questions.',
     'This exam keeps the format of [practice exam 1](lesson:apstats-practice-exam-1), with new questions throughout. In the free-response part, state the conditions, include units and answer in context: that is where most points are lost. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.'))
add('apstats-practice-exam-3', 180,
    ('Đề luyện AP Statistics số 3', 'Đề luyện AP Statistics số 3 theo cấu trúc 2027: 42 câu trắc nghiệm mới, 4 câu tự luận có bài làm mẫu và thang điểm từng ý.',
     'Đây là đề luyện thứ ba, hợp để làm trong hai tuần cuối trước kì thi. Trước khi bắt đầu, bạn xem lại ghi chú từ hai đề trước. Tìm đúng loại lỗi mình hay mắc rồi để ý nó trong lần này.'),
    ('AP Statistics practice exam 3', 'A third full AP Statistics practice exam in the 2027 format: 42 new multiple-choice questions and four free-response questions with point-by-point scoring.',
     'This third exam suits the last two weeks before the real one. Before you start, read your notes from the first two exams, find the kind of mistake you make most often and watch for it this time. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.'))
AP_HOW = {
 'ap-precalculus': '## How to take this exam\n\n| | Section I, Part A | Section I, Part B | Section II, Part A | Section II, Part B |\n|---|---|---|---|---|\n| Questions | 29 multiple choice | 13 multiple choice | Exercises 1 and 2 | Exercises 3 and 4 |\n| Time | 65 minutes | 40 minutes | 35 minutes | 35 minutes |\n| Calculator | not allowed | graphing calculator | graphing calculator | not allowed |\n\n1. Time each part and keep the solutions closed while you work. Submit a multiple-choice part when its time is up to see your score.\n2. Unless a question says otherwise, the domain of each function is every real number for which it is defined, and angles are in radians.\n3. In the calculator parts, give decimals correct to 3 places after the decimal point.',
 'ap-statistics': '## How to take this exam\n\n| | Section I | Section II |\n|---|---|---|\n| Questions | 42 multiple choice | 4 free response, 10 points each |\n| Time | 90 minutes | 90 minutes |\n| Tools | graphing calculator, formula sheet and tables | graphing calculator, formula sheet and tables |\n\n1. Time each section and keep the solutions closed while you work. Submit Section I when its time is up to see your score.\n2. There is no penalty for a wrong answer, so answer every question.\n3. Write the free-response answers on paper and show all your work: an answer without supporting work may not earn full credit.\n4. If a question does not say how to round, give probabilities and proportions to 3 decimal places.'}
AP_FRQ = {
 'ap-precalculus': 'Write your answers on paper, then open the solution and tick the points your paper has earned. Each exercise is worth 6 points, so the section is out of 24.\n\n<div class="frq-total"></div>',
 'ap-statistics': 'Write your answers on paper, then open the solution and tick the points your paper has earned. Each exercise is worth 10 points, so the section is out of 40.\n\n<div class="frq-total"></div>'}
AP_GUIDE = {   # 'hai điểm: đủ cả ba; một điểm: hai trong ba' viết lại thành hai điểm riêng
 '2 points: all three (plots as units; the ': '1 point: at least two of these three correct in context: plots as units; the two fertilisers as treatments; weight of tomatoes per plot as response. 1 point: all three correct, with the response given with its units of measurement and "per plot".',
 '2 points: says the predicted (or average)': '1 point: correct value and direction: electricity use decreases by about 1.92 kWh per day for each additional hour of daylight. 1 point: says "predicted" or "average", with units and context. Treating the slope as a certain change, or reversing the variables, earns 0 points for part (a).'}
AP_LV = {
 'apprecalc-2': 'TTTTT VVVV TTTT V T VV T V TTT V TTT C VV VV C V VVV V C VV C V',
 'apprecalc-3': 'TTTTTT VVVV T V TTTT V TTTT VV T VV T C V C VV T VV C V C VV T V',
 'apstats-2': 'TTTTT V TTTTTT V TTTTT VVVVVVVVV T V T VVVVV T VVVVV C',
 'apstats-3': 'TTTVCTVVTVTTVTTTTTVTVVVVVVTTVVVVVVVTVTVTVV'}

# ---------------------------------------------------------------- AP Calculus AB
UNITS = [('Giới hạn và liên tục', 'Limits and continuity'), ('Định nghĩa đạo hàm, các quy tắc cơ bản', 'Defining the derivative'), ('Đạo hàm hàm hợp, hàm ẩn, hàm ngược', 'Composite, implicit and inverse functions'),
 ('Ứng dụng đạo hàm trong thực tế', 'Contextual applications of derivatives'), ('Khảo sát hàm số bằng đạo hàm', 'Analytical applications of derivatives'), ('Tích phân và tích luỹ', 'Integration and accumulation'),
 ('Phương trình vi phân', 'Differential equations'), ('Ứng dụng của tích phân', 'Applications of integration')]
WS_VI = ['Unit 1 là chỗ để tập nói chính xác: giới hạn bằng bao nhiêu, vì sao hàm liên tục hay gián đoạn. Bạn làm phần không máy tính trước, vì đó là phần dễ mất điểm do vội.',
 'Các quy tắc đạo hàm chỉ thật sự chắc khi bạn dùng chúng mà không phải nhìn bảng. Phiếu này trộn bảng số, đồ thị và công thức để bạn quen chọn đúng cách.',
 'Quy tắc hàm hợp có mặt trong gần như mọi câu phía sau của AP Calculus. Bạn viết rõ hàm bên trong trước khi tính, lỗi quên nhân sẽ bớt đi nhiều.',
 'Ở Unit 4, con số luôn đi kèm ý nghĩa và đơn vị. Bạn tập viết trọn một câu trả lời trong bối cảnh, vì đó là chỗ người chấm cho điểm.',
 'Unit 5 chấm nhiều ở phần lập luận. Mỗi khi kết luận cực trị hay điểm uốn, bạn ghi rõ đạo hàm đổi dấu thế nào.',
 'Từ Unit 6, tích phân được hiểu là lượng tích luỹ được. Bạn thử tự hỏi "đại lượng này đang cộng dồn cái gì" trước khi đặt bút tính.',
 'Phương trình vi phân có một thói quen đáng tập: tách biến, thêm hằng số C ngay, rồi mới thay điều kiện ban đầu. Thiếu một bước là mất nhiều điểm.',
 'Unit 8 gom tích phân vào diện tích, thể tích và chuyển động. Bạn vẽ phác hình trước, xác định cận rồi mới lập biểu thức.']
for i, (v, e) in enumerate(UNITS, 1):
    add('apcalc-ab-unit-%d-worksheet' % i, 100,
        ('AP Calculus AB, Unit %d: phiếu luyện' % i, 'Phiếu luyện AP Calculus AB Unit %d, %s: 20 câu trắc nghiệm chấm ngay, 4 câu tự luận 9 điểm có lời giải.' % (i, v[0].lower() + v[1:]), WS_VI[i - 1]),
        ('AP Calculus AB Unit %d worksheet: %s' % (i, e[0].lower() + e[1:]), 'AP Calculus AB Unit %d, %s: 20 multiple-choice questions marked instantly and 4 nine-point free-response questions.' % (i, e[0].lower() + e[1:]),
         'Work through this sheet when you have finished the lessons of Unit %d. Allow 28 minutes for Part A, 12 minutes for Part B and 15 minutes for each free-response question. Decimal answers should be correct to 3 places after the decimal point. All questions are written by Lemonmath in AP style; they are not real AP questions.' % i))
    add('apcalc-ab-unit-%d-extra' % i, 140,
        ('AP Calculus AB, Unit %d: luyện thêm' % i, 'Luyện thêm AP Calculus AB Unit %d, %s: 40 câu trắc nghiệm và 4 câu tự luận cùng dạng với phiếu luyện.' % (i, v[0].lower() + v[1:]),
         'Mỗi hai câu trắc nghiệm ở đây cùng dạng với một câu của [phiếu luyện Unit %d](lesson:apcalc-ab-unit-%d-worksheet). Bạn sai dạng nào ở phiếu trước thì tìm đúng cặp câu đó để làm lại.' % (i, i)),
        ('AP Calculus AB Unit %d extra practice: %s' % (i, e[0].lower() + e[1:]), 'More AP Calculus AB Unit %d practice: 40 multiple-choice and 4 free-response questions that mirror the unit worksheet.' % i,
         'Every two multiple-choice questions here follow the type of one question on the [Unit %d worksheet](lesson:apcalc-ab-unit-%d-worksheet). If a type went wrong there, find its pair here and try again. All questions are written by Lemonmath in AP style; they are not real AP questions.' % (i, i)))
add('apcalc-ab-mixed-frq', 90,
    ('AP Calculus AB: đề tự luận tổng hợp', 'Đề tự luận tổng hợp AP Calculus AB: 6 câu, 54 điểm, 90 phút như Section II, có lời giải và thang điểm từng ý.',
     'Sáu câu tự luận trộn kiến thức của cả tám unit, đúng thứ tự thường gặp ở Section II. Bạn viết ra giấy như thi thật, rồi tự chấm từng điểm theo thang.'),
    ('AP Calculus AB mixed free response', 'A mixed AP Calculus AB free-response set: 6 questions, 54 points and 90 minutes, as in Section II, with solutions and scoring.',
     'Six free-response questions mix skills from all eight units, in the usual order of Section II: rates in and out, area and volume, accumulation functions, tables, differential equations and implicit curves. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.'))
add('apcalc-ab-mixed-frq-extra', 90,
    ('AP Calculus AB: đề tự luận tổng hợp số 2', 'Đề tự luận tổng hợp AP Calculus AB số 2: 6 câu mới cùng dạng, 54 điểm, 90 phút, có lời giải và thang điểm.',
     'Đề này có sáu câu cùng dạng với [đề tự luận tổng hợp](lesson:apcalc-ab-mixed-frq), số liệu và tình huống mới. Bạn nên cách ít nhất một tuần rồi hãy làm.'),
    ('AP Calculus AB mixed free response 2', 'A second mixed AP Calculus AB free-response set: 6 new questions of the same types, 54 points, 90 minutes, with scoring.',
     'These six questions follow the types in the [first mixed set](lesson:apcalc-ab-mixed-frq), with new numbers and situations. Leave at least a week between the two. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.'))
add('apcalc-ab-formula-sheet', 10,
    ('AP Calculus AB: công thức và câu lập luận', 'Một trang công thức AP Calculus AB cần thuộc và những câu lập luận tiếng Anh giúp bạn được điểm tự luận.',
     'Đề AP Calculus không phát bảng công thức, nên trang này gom những gì cần thuộc. Phần cuối là các câu lập luận viết sẵn bằng tiếng Anh. Bạn in ra, dán ở góc học tập và mỗi ngày đọc lại vài dòng.'),
    ('AP Calculus AB formulas and justifications', 'One page of AP Calculus AB formulas to know by heart, and the justification sentences that earn free-response points.',
     'The AP Calculus exam gives you no formula sheet. This page lists what to know by heart, and the sentences that earn justification points. Print it and use it with the unit worksheets.'),
    note='Phần công thức và câu lập luận để tiếng Anh, vì bài thi yêu cầu viết bằng tiếng Anh.')
CALC_LV = {1: 'TTTVVVV T VV T VV C VVV C VV', 2: 'TTTTVVT T VVVV T VVVVVV C', 3: 'TTTVV T VVVVV C V C VVVVVV', 4: 'TTVVVVV T VVVV T VVVVV CC', 5: 'TTVV T VV T VVVVV C VVV CCC',
 6: 'TTTVVV TT VVVVVVV C VVVV', 7: 'TTVVV T VVVV T C V C VV C VVV', 8: 'TTV T VVVV C VVVV C VVVVV C'}

# ---------------------------------------------------------------- SAT
SAT_LESSON = {'M%d' % (i + 1): x for i, x in enumerate(['sat-overview', 'sat-desmos-strategies', 'sat-linear-equations-systems', 'sat-linear-functions-inequalities', 'sat-equivalent-expressions', 'sat-quadratics-nonlinear', 'sat-exponential-functions', 'sat-ratios-percentages-units', 'sat-statistics-probability', 'sat-area-volume-lines-angles', 'sat-triangles-trig-circles'])}
RW = [('sat-rw-overview', 20, 'SAT Reading and Writing gồm những gì và cách ôn', 'Cấu trúc phần Reading and Writing của SAT: 54 câu, 64 phút, hai module, bốn mảng câu hỏi và kế hoạch ôn từng tuần.',
        'Phần Reading and Writing làm nhiều bạn học Toán lo hơn phần Toán. Thật ra mỗi câu chỉ đi với một đoạn rất ngắn và có cách làm rõ ràng. Bài này cho bạn cái nhìn chung trước khi vào từng dạng.',
        'What SAT Reading and Writing tests', 'The format of SAT Reading and Writing: 54 questions in 64 minutes, two adaptive modules, four question areas and a preparation plan.'),
      ('sat-rw-words-in-context', 15, 'SAT Reading and Writing: từ trong ngữ cảnh', 'Dạng Words in Context của SAT: cách tìm manh mối trong câu, năm bước làm, bẫy hay gặp và ví dụ có phân tích.',
        'Dạng này không hỏi bạn thuộc bao nhiêu từ, mà hỏi từ nào khớp nhất với câu. Bạn tự nghĩ ra một từ đơn giản trước, rồi mới nhìn bốn phương án.',
        'SAT Reading and Writing: words in context', 'SAT Words in Context questions: how to find the clues, a five-step method, common traps and worked examples.'),
      ('sat-rw-central-ideas', 15, 'SAT Reading and Writing: ý chính, chi tiết và suy luận', 'Dạng Central Ideas, Details và Inferences của SAT: cách tìm ý chính, suy luận vừa đủ, bẫy hay gặp và ví dụ mẫu.',
        'Phương án sai ở dạng này thường nghe rất hợp lí, chỉ hơi quá điều đoạn văn nói. Bạn tập chỉ vào đúng câu trong đoạn làm căn cứ cho lựa chọn của mình.',
        'SAT Reading and Writing: central ideas and inferences', 'SAT central ideas, details and inference questions: a short method, common traps and worked examples with full reasoning.'),
      ('sat-rw-evidence', 15, 'SAT Reading and Writing: dùng dẫn chứng', 'Dạng Command of Evidence của SAT với đoạn văn, bảng và biểu đồ: cách chọn dẫn chứng đúng điều cần chứng minh.',
        'Người học Toán có lợi thế ở dạng này, vì nó hỏi dữ liệu nào thật sự chứng minh cho khẳng định. Bạn gạch chân khẳng định trước, rồi mới đọc bảng.',
        'SAT Reading and Writing: command of evidence', 'SAT Command of Evidence questions with text, tables and graphs: how to choose the evidence that proves the claim.'),
      ('sat-rw-structure', 15, 'SAT Reading and Writing: cấu trúc, mục đích, so sánh hai đoạn', 'Dạng Text Structure and Purpose và Cross-Text Connections của SAT: cách đọc vai trò từng câu và so sánh hai đoạn văn.',
        'Ở đây câu hỏi là đoạn văn làm gì, không phải nói gì. Bạn thử tóm mỗi câu bằng một động từ: nêu, phản bác, minh hoạ.',
        'SAT Reading and Writing: structure and purpose', 'SAT text structure, purpose and cross-text questions: reading what each sentence does and comparing two short passages.'),
      ('sat-rw-synthesis-transitions', 15, 'SAT Reading and Writing: tổng hợp ghi chú và từ nối', 'Dạng Rhetorical Synthesis và Transitions của SAT: chọn câu đạt đúng mục tiêu và chọn từ nối theo quan hệ giữa hai ý.',
        'Với câu tổng hợp ghi chú, bạn đọc mục tiêu trước rồi mới đọc các gạch đầu dòng. Với từ nối, bạn che từ nối và tự nói quan hệ giữa hai câu.',
        'SAT Reading and Writing: synthesis and transitions', 'SAT rhetorical synthesis and transition questions: matching the stated goal and naming the link between two ideas.'),
      ('sat-rw-boundaries', 20, 'SAT Reading and Writing: dấu câu và ranh giới câu', 'Dạng Boundaries của SAT: dấu chấm, chấm phẩy, hai chấm, dấu phẩy, gạch ngang và cách tránh câu dính, câu cụt.',
        'Dấu câu tiếng Anh theo quy tắc khá chặt, nên đây là phần dễ lấy điểm chắc nhất. Bạn học quy tắc bằng cách hỏi: mỗi bên đã là một câu trọn chưa?',
        'SAT Reading and Writing: sentence boundaries', 'SAT Boundaries questions: periods, semicolons, colons, commas and dashes, and how to avoid run-ons and fragments.'),
      ('sat-rw-form-structure-sense', 20, 'SAT Reading and Writing: ngữ pháp trong câu', 'Dạng Form, Structure and Sense của SAT: hoà hợp chủ vị, thì động từ, đại từ, sở hữu và vị trí thành phần bổ nghĩa.',
        'Tiếng Việt không chia động từ theo chủ ngữ, nên lỗi ở đây rất dễ mắc mà khó nhận ra. Bạn tập tìm chủ ngữ thật của câu trước khi chọn động từ.',
        'SAT Reading and Writing: form, structure and sense', 'SAT grammar questions: subject–verb agreement, verb tense, pronouns, possessives and modifiers, with worked examples.'),
      ('sat-rw-pacing', 15, 'SAT Reading and Writing: phân bổ thời gian hai module', 'Cách chia 32 phút cho 27 câu mỗi module SAT Reading and Writing, thứ tự làm bài và cách xử lí câu khó.',
        'Trung bình bạn có hơn một phút cho mỗi câu. Bài này giúp bạn chọn thứ tự làm và biết lúc nào nên đánh dấu rồi đi tiếp.',
        'SAT Reading and Writing: pacing the two modules', 'How to spend 32 minutes on 27 questions in each SAT Reading and Writing module, what to do first and when to move on.')]
for i, (lid, mn, vt, vd, vi, et, ed) in enumerate(RW, 1):
    SAT_LESSON['RW%d' % i] = lid
    add(lid, mn, (vt, vd, vi), (et, ed, 'All passages and questions in this lesson were written by Lemonmath; they are practice material, not official test items.'),
        note='Phần giảng và ví dụ để tiếng Anh, vì đây là phần thi đọc và viết tiếng Anh. Bạn không cần hiểu từng từ của đoạn văn mới trả lời được.')
SAT_PAGES = {}
def bank(lid, pre, a, z, mn, vt, vd, vi, et, ed):
    SAT_PAGES[lid] = (pre, a, z)
    add(lid, mn, (vt, vd, vi), (et, ed, 'All %d questions are written by Lemonmath in the style of the digital SAT; they are not real SAT questions. Submit when you finish to see your score and an explanation for every question.' % (z - a + 1)
        + (' For a number answer, type a whole number, a decimal or a fraction such as 3/4.' if not lid.startswith('sat-rw') else '')))
bank('sat-bank-algebra-1', 'ALG', 1, 35, 55, 'SAT Math: luyện Algebra, phần 1', '35 câu SAT Math mảng Algebra: phương trình, hệ và hàm bậc nhất, chấm điểm ngay, có lời giải từng câu.',
    'Mảng Algebra chiếm khoảng một phần ba số câu SAT Math. Phần 1 có 35 câu, đủ các mức từ dễ đến khó.', 'SAT Math question bank: Algebra 1', '35 SAT Math Algebra questions on linear equations, systems and functions, marked instantly with a solution to each.')
bank('sat-bank-algebra-2', 'ALG', 36, 70, 55, 'SAT Math: luyện Algebra, phần 2', '35 câu SAT Math mảng Algebra tiếp theo: hàm bậc nhất, bất phương trình và hệ, chấm điểm ngay, có lời giải.',
    'Phần 2 tiếp tục mảng Algebra với nhiều câu về hàm bậc nhất và bất phương trình hơn. Bạn đọc kĩ điều đề hỏi, vì nhiều phương án sai là một bước tính giữa chừng.', 'SAT Math question bank: Algebra 2', '35 more SAT Math Algebra questions on linear functions, inequalities and systems, with a solution to each.')
bank('sat-bank-advanced-1', 'ADV', 1, 35, 55, 'SAT Math: luyện Advanced Math, phần 1', '35 câu SAT Math mảng Advanced Math: biểu thức tương đương, bậc hai và phương trình phi tuyến, có lời giải.',
    'Advanced Math là nơi phân loại điểm cao của SAT Math. Trước khi khai triển dài dòng, bạn thử nhìn xem có cách đặt nhân tử hay đối xứng nào không.', 'SAT Math question bank: Advanced Math 1', '35 SAT Advanced Math questions on equivalent expressions, quadratics and nonlinear equations, with solutions.')
bank('sat-bank-advanced-2', 'ADV', 36, 70, 55, 'SAT Math: luyện Advanced Math, phần 2', '35 câu SAT Math mảng Advanced Math tiếp theo: hàm phi tuyến, hàm mũ và hệ phi tuyến, có lời giải từng câu.',
    'Phần 2 có nhiều câu về hàm phi tuyến và hàm mũ. Với câu có tham số, bạn thử vẽ bằng Desmos rồi kiểm lại bằng tính tay.', 'SAT Math question bank: Advanced Math 2', '35 more SAT Advanced Math questions on nonlinear and exponential functions and systems, with solutions.')
bank('sat-bank-data-analysis', 'PSD', 1, 30, 48, 'SAT Math: luyện phân tích dữ liệu', '30 câu SAT Math mảng Problem Solving and Data Analysis: tỉ số, phần trăm, thống kê, xác suất, có lời giải.',
    'Mảng này ít công thức nhưng nhiều chữ. Bạn gạch chân đơn vị và mẫu số của mỗi tỉ lệ trước khi tính.', 'SAT Math question bank: data analysis', '30 SAT questions on ratios, percentages, statistics and probability, marked instantly with a solution to each.')
bank('sat-bank-geometry', 'GEO', 1, 30, 48, 'SAT Math: luyện hình học và lượng giác', '30 câu SAT Math mảng Geometry and Trigonometry: diện tích, thể tích, tam giác, lượng giác, đường tròn, có lời giải.',
    'Đề SAT có sẵn bảng công thức hình học, nên điều cần luyện là nhận ra lúc nào dùng công thức nào. Bạn vẽ lại hình ra nháp cho mỗi câu.', 'SAT Math question bank: geometry and trigonometry', '30 SAT questions on area, volume, triangles, trigonometry and circles, marked instantly with a solution to each.')
bank('sat-rw-bank-information', 'INF', 1, 32, 38, 'SAT Reading and Writing: luyện Information and Ideas', '32 câu SAT mảng Information and Ideas: ý chính, chi tiết, suy luận và dẫn chứng, chấm điểm ngay, có giải thích.',
    'Trước mỗi câu, bạn đọc câu hỏi rồi mới đọc đoạn văn. Biết mình cần tìm gì, bạn sẽ đọc nhanh và chắc hơn.', 'SAT Reading and Writing bank: Information and Ideas', '32 SAT questions on central ideas, details, inferences and evidence, marked instantly with an explanation for each.')
bank('sat-rw-bank-craft', 'CRA', 1, 34, 40, 'SAT Reading and Writing: luyện Craft and Structure', '34 câu SAT mảng Craft and Structure: từ trong ngữ cảnh, cấu trúc, mục đích và so sánh hai đoạn, có giải thích.',
    'Phần đầu là từ trong ngữ cảnh, phần sau là cấu trúc và so sánh hai đoạn. Từ nào mới, bạn ghi lại kèm nguyên câu chứa nó.', 'SAT Reading and Writing bank: Craft and Structure', '34 SAT questions on words in context, text structure, purpose and paired passages, with an explanation for each.')
bank('sat-rw-bank-expression', 'EXP', 1, 24, 28, 'SAT Reading and Writing: luyện Expression of Ideas', '24 câu SAT mảng Expression of Ideas: tổng hợp ghi chú và từ nối, chấm điểm ngay, có giải thích từng câu.',
    'Hai mươi bốn câu này chỉ có hai dạng, nên làm liền một mạch sẽ giúp bạn thấy rõ khuôn của chúng.', 'SAT Reading and Writing bank: Expression of Ideas', '24 SAT questions on rhetorical synthesis and transitions, marked instantly with an explanation for each.')
bank('sat-rw-bank-conventions', 'CON', 1, 30, 35, 'SAT Reading and Writing: luyện ngữ pháp và dấu câu', '30 câu SAT mảng Standard English Conventions: dấu câu và ngữ pháp trong câu, chấm điểm ngay, có giải thích.',
    'Mỗi câu ở đây gắn với một quy tắc cụ thể. Sai câu nào, bạn viết lại quy tắc bằng lời của mình, chỉ một dòng thôi.', 'SAT Reading and Writing bank: Standard English Conventions', '30 SAT questions on punctuation and grammar, marked instantly with an explanation for each.')

# ---------------------------------------------------------------- Algebra 1
ALG = [('algebra1-unit-01-expressions', 'biểu thức và số thực', 'expressions and real numbers', 'Unit này là phần nền của cả khoá: thứ tự phép tính, rút gọn biểu thức và dịch lời văn sang đại số.'),
 ('algebra1-unit-02-linear-equations', 'phương trình bậc nhất', 'linear equations', 'Bạn sẽ gặp phương trình nhiều bước, tỉ lệ, phần trăm và các bài toán bằng lời kiểu Mỹ như pha trộn, quãng đường.'),
 ('algebra1-unit-03-inequalities', 'bất phương trình', 'inequalities', 'Điều cần nhớ nhất ở đây là đổi chiều khi nhân hoặc chia cho số âm. Phần giá trị tuyệt đối cũng dựa trên ý đó.'),
 ('algebra1-unit-04-functions', 'hàm số', 'functions', 'Kí hiệu f(x) xuất hiện khắp chương trình Mỹ từ lớp 8, sớm hơn cách học quen thuộc của ta. Unit này giúp bạn đọc và dùng nó thật tự nhiên.'),
 ('algebra1-unit-05-linear-functions', 'hàm bậc nhất và đồ thị', 'linear functions and graphs', 'Đường thẳng được viết theo ba dạng khác nhau trong sách Mỹ. Bạn tập chuyển qua lại giữa ba dạng đó.'),
 ('algebra1-unit-06-systems', 'hệ phương trình và hệ bất phương trình', 'systems of equations and inequalities', 'Phương pháp thế và cộng đại số thì quen rồi, còn phần đọc nghiệm trên đồ thị và bài toán bằng lời là chỗ cần luyện thêm.'),
 ('algebra1-unit-07-exponents', 'luỹ thừa và hàm mũ', 'exponents and exponential functions', 'Từ quy tắc luỹ thừa, unit này đi đến hàm mũ, tăng trưởng và suy giảm. Đây là phần học sớm hơn chương trình Việt Nam.'),
 ('algebra1-unit-08-polynomials-factoring', 'đa thức và phân tích nhân tử', 'polynomials and factoring', 'Kĩ năng phân tích đa thức thành nhân tử ở đây quyết định bạn làm unit sau nhanh hay chậm.'),
 ('algebra1-unit-09-quadratics', 'hàm số và phương trình bậc hai', 'quadratic functions and equations', 'Bạn sẽ gặp parabol dạng đỉnh, hoàn thành bình phương và công thức nghiệm, kèm bài toán vật ném lên cao.'),
 ('algebra1-unit-10-radicals-rational-data', 'căn thức, phân thức và dữ liệu', 'radicals, rational expressions and data', 'Unit cuối gom ba mảng nhỏ: căn thức, phân thức và thống kê cơ bản.')]
for i, (lid, v, e, vi) in enumerate(ALG, 1):
    add(lid, 60, ('Algebra 1, Unit %d: %s' % (i, v), 'Algebra 1 kiểu Mỹ, Unit %d, %s: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải.' % (i, v), vi),
        ('Algebra 1 Unit %d: %s' % (i, e), 'Algebra 1 Unit %d, %s: key ideas, worked examples and 30 practice questions marked instantly, each with a solution.' % (i, e),
         'Read the key ideas, cover the worked examples and try them yourself, then do the practice in one sitting of about 60 minutes. All questions are written by Lemonmath.'),
        note='Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ.')
add('algebra1-end-of-course-test', 90, ('Algebra 1: bài kiểm tra cuối khoá', 'Bài kiểm tra cuối khoá Algebra 1 kiểu Mỹ: 40 câu trong 90 phút phủ cả 10 unit, chấm điểm ngay, có lời giải.',
     'Bốn mươi câu phủ đều mười unit, mỗi unit bốn câu. Làm xong, bạn xem bảng cuối trang để biết nên ôn lại unit nào.'),
    ('Algebra 1 end-of-course test', 'An Algebra 1 end-of-course test: 40 questions in 90 minutes covering all 10 units, marked instantly, with a solution to each.',
     'This test reviews the whole Algebra 1 course, with four questions from each of the 10 units. When you finish, use the table at the end to see which units to go back to. All questions are written by Lemonmath.'),
    note='Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ.')
ALG_LV = dict(zip([x[0] for x in ALG] + ['algebra1-end-of-course-test'], ['TTNNTTTNTTTTVTVVVVVVTTTTTVVVVV', 'TTTTTTVTTTVTTVVVVVVVTTTTTVVVVC', 'NTTTNTTTTTTTVVVVVVVVTTTTVVVVVC', 'NTNTTNNTTTTTTTTVVVVVTTTTVTVVVV', 'TNTNTTNTTTTTTVVTVVVVTTTTTVVVVV', 'NNTTTTTTTTTVVVVVVVVVTTTTTVVVVV',
    'NTNNTTNTTTTVVTVVVVVCTTTTTVVVVV', 'NTNTTNTTTTTVVTTVVVVCTTTTTTVVVC', 'NNTNTTTTTVVVTVVVVVVVTTTTVVVVVV', 'TTNTTNTTTTVTTTTTVVTVTTTTVVVVVV', 'TTTTTTTTNTTTTTVVTVTTTVVVVVVVVVTTVVVVVVVV']))

# ---------------------------------------------------------------- A-level Statistics, Mechanics
AL = [('alevel-stats-01-data', 75, 'Thống kê 1: dữ liệu', 'mean, độ lệch chuẩn, tứ phân vị, giá trị ngoại lai', 'Statistics 1: data', 'averages, standard deviation, quartiles, outliers and coding', 'Phần dữ liệu nhìn thì dễ nhưng hay mất điểm vì chọn sai công thức hoặc làm tròn sớm. Bạn viết đủ các tổng trước khi bấm máy.'),
 ('alevel-stats-02-probability', 70, 'Thống kê 2: xác suất', 'biểu đồ Venn, sơ đồ cây, xác suất có điều kiện', 'Statistics 2: probability', 'Venn diagrams, tree diagrams, conditional probability and independence', 'Bạn tập vẽ biểu đồ Venn hoặc sơ đồ cây cho mỗi câu, kể cả khi đề không yêu cầu. Hình vẽ giúp thấy ngay đâu là điều kiện.'),
 ('alevel-stats-03-discrete-rv', 70, 'Thống kê 3: biến ngẫu nhiên rời rạc', 'bảng phân bố, kì vọng, phương sai', 'Statistics 3: discrete random variables', 'probability distributions, expectation, variance and coding', 'Mọi câu ở đây bắt đầu từ một bảng phân bố. Bạn kiểm tổng xác suất bằng 1 trước, nhiều lỗi sẽ lộ ra ngay.'),
 ('alevel-stats-04-binomial', 70, 'Thống kê 4: phân bố nhị thức', 'điều kiện áp dụng, tính xác suất, kì vọng', 'Statistics 4: the binomial distribution', 'conditions, probabilities, mean and variance', 'Trước khi dùng phân bố nhị thức, bạn nêu đủ điều kiện trong bối cảnh. Người chấm cho điểm riêng phần này.'),
 ('alevel-stats-05-normal', 70, 'Thống kê 5: phân bố chuẩn', 'tính xác suất, bài toán ngược, tìm trung bình và độ lệch chuẩn', 'Statistics 5: the normal distribution', 'probabilities, inverse problems, and finding the mean and standard deviation', 'Bạn luôn phác đường cong và tô phần cần tìm. Chỉ một hình nhỏ cũng đủ tránh nhầm hai phía.'),
 ('alevel-stats-06-correlation-hypothesis', 75, 'Thống kê 6: tương quan và kiểm định', 'hệ số tương quan, hồi quy, kiểm định giả thuyết', 'Statistics 6: correlation and hypothesis tests', 'correlation, regression and hypothesis testing', 'Kiểm định giả thuyết chấm chặt ở cách viết: nêu hai giả thuyết, so sánh, rồi kết luận trong bối cảnh. Bạn tập viết trọn ba bước.'),
 ('alevel-mech-01-kinematics', 70, 'Cơ học 1: chuyển động thẳng', 'công thức suvat, đồ thị vận tốc, gia tốc biến đổi', 'Mechanics 1: kinematics', 'suvat, velocity–time graphs and variable acceleration', 'Bạn chọn chiều dương và ghi năm đại lượng ra giấy trước khi chọn công thức. Thói quen nhỏ này cứu được rất nhiều dấu trừ.'),
 ('alevel-mech-02-forces-newton', 75, 'Cơ học 2: lực và định luật Newton', 'phân tích lực, cân bằng, vật nối nhau', "Mechanics 2: forces and Newton's laws", 'resolving forces, equilibrium and connected particles', 'Hình vẽ lực là một nửa lời giải. Bạn vẽ riêng cho từng vật rồi mới viết phương trình.'),
 ('alevel-mech-03-friction-slopes', 75, 'Cơ học 3: ma sát và mặt phẳng nghiêng', 'lực ma sát, mặt phẳng nghiêng, trạng thái sắp trượt', 'Mechanics 3: friction and slopes', 'friction, inclined planes and limiting equilibrium', 'Trên mặt phẳng nghiêng, bạn phân tích lực theo phương song song và vuông góc với mặt phẳng, không theo phương ngang.'),
 ('alevel-mech-04-moments', 75, 'Cơ học 4: mômen', 'thanh cân bằng, trọng tâm, phản lực gối đỡ', 'Mechanics 4: moments', 'rods in equilibrium, centres of mass and reactions at supports', 'Chọn đúng điểm lấy mômen sẽ làm mất hẳn một ẩn. Bạn thử vài điểm trước khi viết phương trình.'),
 ('alevel-mech-05-projectiles', 75, 'Cơ học 5: chuyển động ném', 'ném ngang, ném xiên, tầm xa, độ cao', 'Mechanics 5: projectiles', 'horizontal and angled projection, range, height and trajectory', 'Bạn tách chuyển động thành hai cột ngang và đứng. Thời gian là thứ duy nhất hai cột dùng chung.'),
 ('alevel-mech-06-momentum-energy', 75, 'Cơ học 6: động lượng và năng lượng', 'va chạm, xung lượng, công, năng lượng, công suất', 'Mechanics 6: momentum and energy', 'collisions, impulse, work, energy and power', 'Động lượng có hướng, năng lượng thì không. Bạn giữ rõ hai ý này là đã tránh được lỗi hay gặp nhất.')]
for lid, mn, vt, vk, et, ek, vi in AL:
    vk = vk.replace('mean', 'trung bình')
    add(lid, mn, ('A-level ' + vt, 'Gói luyện A-level, %s: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B.' % vk, vi),
        ('A-level ' + et, 'An A-level practice pack on %s, with worked examples and marked solutions.' % ek,
         'This pack is pitched at UK A-level and International A Level. Work through the examples first, then answer the practice questions on paper before you open the solutions. All questions are written by Lemonmath; they are not past-paper questions.'))
add('alevel-stats-practice-paper', 90, ('Đề luyện A-level Statistics', 'Đề luyện A-level Statistics: 8 câu, 75 điểm, 90 phút, được dùng máy tính, có lời giải và thang điểm từng bước.',
     'Đề đi từ dễ đến khó và phủ cả sáu gói Thống kê. Bạn bấm giờ 90 phút, rồi tự chấm theo thang điểm: M cho phương pháp, A cho kết quả, B cho ý độc lập.'),
    ('A-level Statistics practice paper', 'An A-level Statistics practice paper: 8 questions, 75 marks, 90 minutes, calculator allowed, with solutions and a mark scheme.',
     'This paper covers all six Statistics packs, with easier questions first. Time yourself for 90 minutes, then mark your work: M marks are for method, A marks for accuracy and B marks are independent. All questions are written by Lemonmath; they are not past-paper questions.'))
add('alevel-mech-practice-paper', 90, ('Đề luyện A-level Mechanics', 'Đề luyện A-level Mechanics: 8 câu, 75 điểm, 90 phút, được dùng máy tính, có lời giải và thang điểm từng bước.',
     'Đề đi từ dễ đến khó và phủ cả sáu gói Cơ học. Bạn vẽ hình cho mọi câu, ghi chiều dương, rồi tự chấm theo thang điểm sau khi hết giờ.'),
    ('A-level Mechanics practice paper', 'An A-level Mechanics practice paper: 8 questions, 75 marks, 90 minutes, calculator allowed, with solutions and a mark scheme.',
     'This paper covers all six Mechanics packs, with easier questions first. Draw a diagram for every question and mark your positive direction; score your work with the mark scheme when the time is up. All questions are written by Lemonmath; they are not past-paper questions.'))

# ---------------------------------------------------------------- Học sinh giỏi THCS
HSG = [('hsg-01', 'hsg-divisibility', 'Chia hết và đồng dư', 'Divisibility and congruences', '6–8', 'dấu hiệu chia hết, đồng dư, Fermat nhỏ, chữ số tận cùng'),
 ('hsg-02', 'hsg-primes-gcd-lcm', 'Số nguyên tố, ƯCLN và BCNN', 'Primes, GCD and LCM', '6–7', 'số nguyên tố, ƯCLN, BCNN và các bài nâng cao'),
 ('hsg-03', 'hsg-perfect-squares', 'Số chính phương', 'Perfect squares', '7–9', 'chứng minh, tìm số để biểu thức là số chính phương'),
 ('hsg-04', 'hsg-integer-equations', 'Phương trình nghiệm nguyên', 'Integer equations', '8–9', 'đưa về tích, xét số dư, kẹp, lùi vô hạn'),
 ('hsg-05', 'hsg-algebraic-identities', 'Biến đổi đại số', 'Algebraic identities', '8–9', 'phân tích nhân tử, đẳng thức có điều kiện, rút gọn'),
 ('hsg-06', 'hsg-inequalities', 'Bất đẳng thức và cực trị', 'Inequalities and extrema', '8–9', 'Cô-si, Bu-nhi-a-cốp-xki, điểm rơi, tìm GTLN và GTNN'),
 ('hsg-07', 'hsg-equations-systems', 'Phương trình và hệ phương trình', 'Equations and systems', '9', 'đặt ẩn phụ, liên hợp, hệ đối xứng, đánh giá'),
 ('hsg-08', 'hsg-vieta', 'Định lí Vi-ét và ứng dụng', "Vieta's formulas", '9', 'biểu thức đối xứng của nghiệm, lập phương trình, điều kiện nghiệm'),
 ('hsg-09', 'hsg-geometry', 'Hình học', 'Geometry', '8–9', 'tứ giác nội tiếp, tam giác đồng dạng, thẳng hàng, đồng quy'),
 ('hsg-10', 'hsg-combinatorics', 'Tổ hợp, Dirichlet, bất biến và trò chơi', 'Combinatorics, pigeonhole, invariants and games', '6–9', 'nguyên lí Dirichlet, bất biến, tô màu, trò chơi')]
HSG_ID = {}
for k, lid, v, e, g, d in HSG:
    HSG_ID[k] = lid
    add(lid, 120, ('Chuyên đề HSG: ' + v, 'Chuyên đề học sinh giỏi lớp %s, thi vào 10 chuyên: %s. Có ví dụ và bài tập ba mức kèm lời giải.' % (g, d), ''),
        ('Gifted maths (in Vietnamese): ' + e[0].lower() + e[1:] if not e.startswith('Vieta') else 'Gifted maths (in Vietnamese): ' + e, 'A Vietnamese-language topic set for gifted students in grades %s, with worked examples and three levels of exercises.' % g,
         'This topic set is for students in grades %s who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.' % g))

# ---------------------------------------------------------------- Toán tư duy tiểu học
TH = [('thinking-time', 'Thời gian và lịch', 'Time and the calendar', '2–3', 'xem đồng hồ, tính khoảng thời gian, tìm thứ trong tuần', 'reading clocks, working out how long things take and finding the day of the week'),
 ('thinking-intervals', 'Trồng cây và khoảng cách', 'Planting trees and intervals', '2–4', 'số cây, số khoảng, cưa gỗ, tiếng chuông', 'trees and gaps, sawing logs and clock strikes'),
 ('thinking-patterns', 'Tìm quy luật', 'Patterns', '2–4', 'dãy số, dãy hình, số còn thiếu', 'number patterns, picture patterns and missing numbers'),
 ('thinking-counting', 'Đếm hình, đếm số', 'Counting', '2–4', 'đếm đoạn thẳng, tam giác, chữ nhật, bắt tay, chữ số', 'counting segments, triangles, rectangles, handshakes and digits'),
 ('thinking-odd-even', 'Số chẵn, số lẻ', 'Odd and even numbers', '2–4', 'tổng, hiệu, tích chẵn lẻ và cách giải thích', 'odd and even sums, differences and products, and how to explain them'),
 ('thinking-queues', 'Bài toán xếp hàng', 'Queues and positions', '2–3', 'vị trí từ đầu hàng, từ cuối hàng, số người ở giữa', 'places from the front and the back, and how many are in between'),
 ('thinking-working-backwards', 'Tính ngược từ cuối', 'Working backwards', '3–5', 'đi từ kết quả về số ban đầu', 'going from the result back to the start'),
 ('thinking-lists-tables', 'Lập danh sách, kẻ bảng', 'Make a list or a table', '3–4', 'liệt kê có thứ tự, kẻ bảng, sơ đồ cây', 'ordered lists, tables and tree diagrams'),
 ('thinking-bar-models', 'Sơ đồ đoạn thẳng', 'Bar models', '3–5', 'tổng hiệu, tổng tỉ, hiệu tỉ bằng sơ đồ', 'sum, difference and ratio problems with bars'),
 ('thinking-ages', 'Bài toán về tuổi', 'Age problems', '3–5', 'hiệu tuổi không đổi, tuổi trước đây và sau này', 'the difference that never changes, ages before and after'),
 ('thinking-assumption', 'Gà và chó: giả thiết tạm', 'Chickens and dogs', '4–5', 'giả sử tất cả giống nhau rồi sửa phần chênh', 'suppose they are all the same, then fix the gap'),
 ('thinking-comparison', 'So sánh và thay thế', 'Comparison and replacement', '3–5', 'so sánh hai lần mua, thay một vật bằng vật khác', 'comparing two purchases and replacing one item by another'),
 ('thinking-logic', 'Suy luận logic', 'Logic', '3–5', 'kẻ bảng loại trừ, người nói thật, nói dối', 'elimination tables, truth-tellers and liars'),
 ('thinking-pigeonhole', 'Nguyên lí Dirichlet', 'The pigeonhole principle', '4–5', 'trường hợp kém may nhất, chia vào các ngăn', 'the unluckiest case and sharing into boxes'),
 ('thinking-motion', 'Toán chuyển động', 'Speed, distance and time', '5', 'ngược chiều, cùng chiều, tàu qua cầu', 'meeting, overtaking and trains crossing bridges'),
 ('thinking-weighing-pouring', 'Rót nước và cân đồ', 'Pouring and weighing puzzles', '3–5', 'đong nước bằng hai bình, tìm đồng tiền giả', 'measuring with two jugs and finding a false coin')]
THINK_ID, THINK_GRADE = {}, {}
THINK_WHO = {'vi': 'Bài dành cho học sinh lớp %s, em làm trong khoảng 45 phút. Em có thể chia ra hai buổi cho thong thả.', 'en': 'This topic is for grades %s and takes about 45 minutes. You can split it over two days.'}
for i, (lid, v, e, g, dv, de) in enumerate(TH, 1):
    k = 'tu-duy-%02d' % i; THINK_ID[k] = lid; THINK_GRADE[k] = g
    add(lid, 45, ('Toán tư duy: ' + v[0].lower() + v[1:] if not v.startswith('Gà') else 'Toán tư duy: gà và chó, giả thiết tạm', 'Toán tư duy lớp %s: %s. Có 3 ví dụ mẫu và bài luyện ba mức, kèm lời giải.' % (g, dv), ''),
        ('Thinking maths: ' + e[0].lower() + e[1:], 'Thinking maths for grade%s %s: %s. Worked examples and three levels of practice.' % ('' if g == '5' else 's', g, de), ''))

THINK_ANSWER = {   # đáp số có phần chung cho cả hai ngôn ngữ
 '6 giờ 45 phút; Huy waits 5 minutes / Huy chờ 5 phút.': ('6 giờ 45 phút (6:45); Huy waits 5 minutes.', '6 giờ 45 phút; Huy chờ 5 phút.'),
 'An – goldfish / cá vàng; Bình – dog / chó; Mai – cat / mèo.': ('An – goldfish; Bình – dog; Mai – cat.', 'An – cá vàng; Bình – chó; Mai – mèo.'),
 'Lan – chess / cờ vua; Huy – badminton / cầu lông; Minh – swimming / bơi; Thảo – football / bóng đá.': ('Lan – chess; Huy – badminton; Minh – swimming; Thảo – football.', 'Lan – cờ vua; Huy – cầu lông; Minh – bơi; Thảo – bóng đá.')}
