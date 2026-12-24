#!/usr/bin/env python3
"""Ghi các bài của muc_luc.py vào mục "exams" của data/curriculum.json (chạy một lần sau chuyen.py; chạy lại không thêm trùng)."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import muc_luc as M
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data', 'curriculum.json')
raw = open(P, encoding='utf-8').read(); D = json.loads(raw)
E = {e['id']: e for e in D['exams']}
def item(i): return {'id': i, 'vi': M.ALL[i]['vi'][0], 'en': M.ALL[i]['en'][0], 'minutes': M.ALL[i]['min']}
def two(vi, en): return {'vi': vi, 'en': en}
def chapter(track, cid, icon, vi, en, svi, sen, ids):
    e = E[track]; c = next((x for x in e['chapters'] if x['id'] == cid), None)
    if not c: c = {'id': cid, 'icon': icon, 'vi': vi, 'en': en, 'summary': two(svi, sen), 'lessons': []}; e['chapters'].append(c)
    have = {l['id'] for l in c['lessons']}
    c['lessons'] += [item(i) for i in ids if i not in have]
def track(tid, icon, vi, en, facts, summary, **more):
    if tid in E: return
    e = {'id': tid, 'group': 'sets', **more, 'icon': icon, 'vi': vi, 'en': en, 'facts': facts, 'summary': summary, 'chapters': []}
    D['exams'].insert(next(i for i, x in enumerate(D['exams']) if x['id'] == 'study-skills'), e); E[tid] = e

def lessons(track, cid): return next(c for c in E[track]['chapters'] if c['id'] == cid)
def summary(track, cid, vi, en): lessons(track, cid)['summary'] = two(vi, en)
# AP
chapter('ap-precalculus', 'apprecalc-exam', 'star', '', '', '', '', ['apprecalc-practice-exam-2', 'apprecalc-practice-exam-3'])
summary('ap-precalculus', 'apprecalc-exam', 'Bốn dạng câu tự luận trọng tâm kèm ba đề luyện đầy đủ để bạn tự chấm.', 'The four free-response types and three full practice exams.')
chapter('ap-statistics', 'apstats-exam', 'star', '', '', '', '', ['apstats-practice-exam-2', 'apstats-practice-exam-3'])
summary('ap-statistics', 'apstats-exam', 'Bốn dạng câu tự luận theo khung mới kèm ba đề luyện để bạn thực hành.', 'The four new free-response types and three practice exams.')
chapter('ap-calculus', 'apcalc-ab-packs', 'clock', 'Phiếu luyện AB theo từng unit', 'AB practice packs, unit by unit', 'Mỗi unit có một phiếu luyện và một phần luyện thêm, tất cả 480 câu trắc nghiệm và 76 câu tự luận có thang điểm.',
    'A worksheet and extra practice for each of the 8 units: 480 multiple-choice and 76 free-response questions with scoring guides.',
    [x for u in range(1, 9) for x in ('apcalc-ab-unit-%d-worksheet' % u, 'apcalc-ab-unit-%d-extra' % u)] + ['apcalc-ab-mixed-frq', 'apcalc-ab-mixed-frq-extra', 'apcalc-ab-formula-sheet'])
# SAT
chapter('sat', 'sat-math-bank', 'percent', 'Luyện SAT Math theo mảng', 'SAT Math question bank', '200 câu SAT Math chia theo bốn mảng của đề, chấm điểm ngay, mỗi câu có lời giải và bài học để ôn lại.', '200 SAT Math questions in the four domains, marked instantly, each with a solution and a lesson to review.', [x for x in M.SAT_PAGES if not x.startswith('sat-rw')])
chapter('sat', 'sat-reading-writing', 'star', 'SAT Reading and Writing', 'SAT Reading and Writing', 'Chín bài học và 120 câu luyện cho phần đọc viết của SAT, soạn riêng cho người học tiếng Anh là ngoại ngữ.', 'Nine lessons and 120 practice questions for the Reading and Writing section, written with English learners in mind.', [x[0] for x in M.RW] + [x for x in M.SAT_PAGES if x.startswith('sat-rw')])
E['sat'].update(vi='SAT Math, Reading and Writing', en='SAT Math, Reading and Writing', facts=two('Thi trên máy (Bluebook): Toán 44 câu trong 70 phút, Reading and Writing 54 câu trong 64 phút, mỗi phần hai module thích ứng.',
    'Digital (Bluebook): Math has 44 questions in 70 minutes, Reading and Writing 54 questions in 64 minutes, two adaptive modules each.'))
E['sat']['summary'] = two('Đủ bốn mảng chuẩn SAT Math với bài học, đề luyện và 200 câu theo mảng; có thêm phần Reading and Writing.', 'Lessons, practice tests and 200 questions in the four SAT Math domains, plus a Reading and Writing section.')
# A-level
st = [x[0] for x in M.AL if 'stats' in x[0]]; me = [x[0] for x in M.AL if 'mech' in x[0]]
chapter('a-level', 'alevel-stats', '', '', '', '', '', st); summary('a-level', 'alevel-stats', 'Một bài học và sáu gói luyện: dữ liệu, xác suất, biến ngẫu nhiên, nhị thức, chuẩn, tương quan và kiểm định.', 'A lesson and six practice packs: data, probability, random variables, binomial, normal, correlation and hypothesis tests.')
chapter('a-level', 'alevel-mech', '', '', '', '', '', me); summary('a-level', 'alevel-mech', 'Một bài học và sáu gói luyện: chuyển động, lực, ma sát, mômen, chuyển động ném, động lượng và năng lượng.', 'A lesson and six practice packs: kinematics, forces, friction, moments, projectiles, momentum and energy.')
chapter('a-level', 'alevel-practice', '', '', '', '', '', ['alevel-stats-practice-paper', 'alevel-mech-practice-paper']); lessons('a-level', 'alevel-practice')['en'] = 'Practice papers'
summary('a-level', 'alevel-practice', 'Ba đề đủ thời gian kèm hướng dẫn chấm: Pure Mathematics, Statistics và Mechanics.', 'Full papers with mark schemes: Pure Mathematics, Statistics and Mechanics.')
E['a-level']['summary'] = two('Gồm phần tự đánh giá, 8 bài Pure Mathematics, 12 gói luyện thống kê và cơ học, ba đề luyện có hướng dẫn chấm.', 'A self-check, eight Pure Mathematics lessons, twelve Statistics and Mechanics packs and three practice papers with mark schemes.')
# bộ chuyên đề mới
track('toan-tu-duy', 'tree', 'Toán tư duy tiểu học', 'Thinking maths for primary school', two('16 chủ đề cho lớp 2–5, mỗi chủ đề khoảng 45 phút, có hình vẽ và lời giải.', '16 topics for grades 2–5, about 45 minutes each, with pictures and solutions.'),
    two('Mỗi chủ đề có ý chính, ba ví dụ mẫu và bài luyện ba mức để em tập suy luận từng bước.', 'Each topic has key ideas, three worked examples and practice at three levels.'), forGrades=[2, 3, 4, 5])
chapter('toan-tu-duy', 'tu-duy-dem-quy-luat', 'number', 'Đếm, xếp hàng và quy luật (từ lớp 2)', 'Counting, queues and patterns (from grade 2)', 'Lịch và giờ, trồng cây, quy luật, đếm hình, chẵn lẻ và xếp hàng.', 'Time, tree planting, patterns, counting, odd and even numbers, and queues.', [x[0] for x in M.TH[:6]])
chapter('toan-tu-duy', 'tu-duy-so-do-suy-luan', 'tree', 'Sơ đồ, bảng và suy luận (từ lớp 3)', 'Diagrams, tables and logic (from grade 3)', 'Tính ngược, kẻ bảng, sơ đồ đoạn thẳng, tuổi, thay thế, logic và cân đong.', 'Working backwards, tables, bar models, ages, replacement, logic and weighing puzzles.', [M.TH[i][0] for i in (6, 7, 8, 9, 11, 12, 15)])
chapter('toan-tu-duy', 'tu-duy-nang-cao', 'star', 'Thử thách lớp 4–5', 'Challenges for grades 4–5', 'Giả thiết tạm, nguyên lí Dirichlet và toán chuyển động.', 'The assumption method, the pigeonhole principle and motion problems.', [M.TH[i][0] for i in (10, 13, 14)])
track('hoc-sinh-gioi-thcs', 'sigma', 'Học sinh giỏi THCS, thi vào 10 chuyên', 'Gifted maths, grades 6–9', two('10 chuyên đề số học, đại số, hình học và tổ hợp, theo mức đề học sinh giỏi cấp huyện, cấp tỉnh.', '10 topic sets in number theory, algebra, geometry and combinatorics, at the level of district and provincial competitions in Vietnam.'),
    two('Mỗi chuyên đề có lí thuyết, dạng toán kèm ví dụ và bài tập ba mức có lời giải chi tiết.', 'Each set has theory, problem types with worked examples and exercises at three levels with full solutions.'), forGrades=[6, 7, 8, 9])
H = [x[1] for x in M.HSG]
chapter('hoc-sinh-gioi-thcs', 'hsg-so-hoc', 'number', 'Số học', 'Number theory', 'Chia hết, số nguyên tố, số chính phương và phương trình nghiệm nguyên.', 'Divisibility, primes, perfect squares and integer equations.', H[:4])
chapter('hoc-sinh-gioi-thcs', 'hsg-dai-so', 'equation', 'Đại số', 'Algebra', 'Biến đổi đại số, bất đẳng thức, phương trình, hệ phương trình và định lí Vi-ét.', "Identities, inequalities, equations, systems and Vieta's formulas.", H[4:8])
chapter('hoc-sinh-gioi-thcs', 'hsg-hinh-to-hop', 'triangle', 'Hình học và tổ hợp', 'Geometry and combinatorics', 'Hình học thi chuyên, nguyên lí Dirichlet, bất biến và trò chơi.', 'Competition geometry, the pigeonhole principle, invariants and games.', H[8:])
track('algebra-1', 'equation', 'Algebra 1 (chương trình Mỹ)', 'Algebra 1', two('10 unit và một bài kiểm tra cuối khoá, tất cả 340 câu luyện chấm điểm ngay.', '10 units and an end-of-course test: 340 practice questions, marked instantly.'),
    two('Hợp với bạn học trường quốc tế, học song bằng hoặc chuẩn bị nền tảng cho SAT.', 'For students taking Algebra 1, or building the base for the SAT.'))
A = [x[0] for x in M.ALG]
chapter('algebra-1', 'algebra1-first-half', 'equation', 'Unit 1–5: phương trình và hàm bậc nhất', 'Units 1–5: equations and linear functions', 'Biểu thức, phương trình, bất phương trình, hàm số và đường thẳng.', 'Expressions, equations, inequalities, functions and lines.', A[:5])
chapter('algebra-1', 'algebra1-second-half', 'function', 'Unit 6–10: hệ, hàm mũ và bậc hai', 'Units 6–10: systems, exponentials and quadratics', 'Hệ phương trình, luỹ thừa, đa thức, bậc hai, căn thức và dữ liệu.', 'Systems, exponents, polynomials, quadratics, radicals and data.', A[5:])
chapter('algebra-1', 'algebra1-final', 'clock', 'Kiểm tra cuối khoá', 'End-of-course test', 'Bốn mươi câu phủ đều mười unit, có bảng chỉ unit cần ôn lại.', 'Forty questions across the ten units, with a table showing what to review.', ['algebra1-end-of-course-test'])
new = json.dumps(D, ensure_ascii=False, indent=2) + '\n'
open(P, 'w', encoding='utf-8', newline='\n').write(new)
have = {l['id'] for e in D['exams'] for c in e.get('chapters', []) for l in c['lessons']}
print('Thiếu trong mục lục:', [i for i in M.ALL if i not in have], '· tổng', len(have))
