'use strict';
/*
 * Thi thử và luyện Toán (02/01/2027, owner: "Hãy định hình web là trung tâm test thử và luyện toán với các ưu thế vượt trội
 * về tính hiệu quả và tiện dụng, độ chính xác cao"). One page per language, /vi/thi-thu/ and /mock-tests/, that gathers
 * what the site already has for testing and practice around three promises:
 *   - convenient: no sign-up, one tap to today's 5 questions for any grade, timed papers that keep your answers on reload;
 *   - effective: every attempt is marked at once with worked solutions, and the mistakes come back to be practised;
 *   - accurate: only claims that are true of the site today (answers recomputed for Lemonmath's own papers, levels NB–VDC,
 *     short answers that fit the four boxes, a report link under every question). Change this list when the facts change.
 * Nothing new to learn here: the page only links. It is first in the "Thi thử, luyện tập" menu (shell() in build.js).
 */
const path = require('node:path');
const px = path.posix;

const dir = (lang) => (lang === 'vi' ? 'vi/thi-thu' : 'mock-tests');

const TEXT = {
  vi: {
    title: 'Thi thử và luyện Toán lớp 1–12, chấm ngay, có lời giải',
    description: 'Thi thử Toán có bấm giờ và luyện theo chủ đề cho lớp 1–12. Chấm ngay, lời giải từng bước, đáp án được kiểm lại. Miễn phí, không cần đăng kí.',
    h1: 'Thi thử và luyện Toán',
    lead: 'Mỗi lần làm bài ở đây đều được chấm ngay, kèm lời giải từng bước để bạn thấy mình vướng ở đâu. Bạn không cần đăng kí, chỉ cần chọn lớp rồi bắt đầu.',
    facts: (q, p) => [q + ' câu hỏi', p + ' đề của các trường', 'Lớp 1–12', 'Dùng được trên điện thoại'],
    dailyH: 'Làm 5 câu hôm nay',
    dailyLead: 'Chọn lớp của bạn để làm ngay 5 câu của hôm nay. Mỗi ngày có một bộ mới, bạn nào cùng lớp cũng làm chung bộ ấy.',
    grade: (n) => 'Lớp ' + n,
    paperH: 'Thi thử và đề thật',
    paperLead: 'Đề thi thử có đồng hồ chạy như trong phòng thi, hết giờ thì bài được nộp tự động. Lỡ tải lại trang, những câu bạn đã làm vẫn còn nguyên.',
    practiceH: 'Luyện đúng chỗ còn yếu',
    practiceLead: 'Sau mỗi bài, những câu sai không bị bỏ qua. Chúng quay lại thành bài luyện vừa sức, cho đến khi bạn làm đúng một cách chắc chắn.',
    trustH: 'Vì sao bạn có thể tin kết quả',
    trust: [
      'Đề thi thử do Lemonmath soạn được tính lại đáp án bằng máy trước khi đăng, hình vẽ cũng được đo lại bằng số.',
      'Mỗi câu được gắn mức Nhận biết, Thông hiểu, Vận dụng hay Vận dụng cao, nên điểm số cho biết bạn đang vững đến đâu.',
      'Câu trả lời ngắn được soạn để tô vừa bốn ô trên phiếu, kèm yêu cầu làm tròn rõ ràng như đề thật.',
      'Thấy câu nào chưa đúng, bạn bấm “Báo lỗi câu này” ngay dưới lời giải để Lemonmath xem và sửa.'
    ],
    trustMore: 'Cách Lemonmath soạn bài và sửa lỗi',
    go: 'Vào làm',
    cards: {
      tn: ['Tốt nghiệp THPT 2027', 'Đề đủ ba phần như đề của Bộ, có cách làm như thi trên máy tính và bảng tính điểm.'],
      v10: ['Vào lớp 10', 'Chọn tỉnh, thành nơi bạn thi để làm đề đúng cấu trúc của Sở.'],
      dgnl: ['Đánh giá năng lực', 'HSA, TSA, V-ACT, SPT và các kì thi riêng, có lịch sử điểm qua từng lần làm.'],
      l6: ['Sẵn sàng lên lớp 6', 'Ôn lại những điều quan trọng nhất của tiểu học và làm thử đề khảo sát.'],
      past: (n) => ['Đề của các trường', n + ' đề kiểm tra và đề thi thật, làm ngay trên trang hoặc tải về để in.'],
      topic: ['Luyện theo chủ đề', 'Chọn lớp, chương, mức độ và số câu; nộp bài là có điểm cùng lời giải từng câu.'],
      insight: ['Bài luyện của bạn', 'Lemon gợi ý bài vừa sức từ những lần bạn đã làm, có gợi ý từng bước khi cần.'],
      mistakes: ['Sổ lỗi sai', 'Những câu bạn từng làm sai được giữ lại ở đây để làm lại khi bạn sẵn sàng.'],
      spot: ['Tìm bước sai', 'Đọc một lời giải có chỗ sai rồi tìm ra bước ấy, để quen tự kiểm bài của mình.'],
      arena: ['Đấu trường Lemon', 'Tính nhẩm nhanh một mình hoặc cùng bạn bè, mỗi ngày một thử thách.']
    }
  },
  en: {
    title: 'Maths mock tests and practice, grades 1–12, marked at once',
    description: 'Timed maths tests and topic practice for grades 1–12. Marked at once, with step-by-step solutions and checked answers. Free, no sign-up.',
    h1: 'Maths tests and practice',
    lead: 'Everything you do here is marked at once, with a step-by-step solution so you can see where you got stuck. There is nothing to sign up for: choose your grade and begin.',
    facts: (q, p) => [q + ' questions', p + ' real school papers', 'Grades 1–12', 'Works on your phone'],
    dailyH: 'Today’s 5 questions',
    dailyLead: 'Choose your grade to start today’s 5 questions. There is a new set every day, and everyone in the same grade gets the same one.',
    grade: (n) => 'Grade ' + n,
    paperH: 'Mock tests and real papers',
    paperLead: 'Mock tests run a clock as an exam room would, and hand your paper in when time is up. If the page reloads, the answers you gave are still there.',
    practiceH: 'Practise where it matters',
    practiceLead: 'The questions you get wrong are not forgotten. They come back as practice at your level until you get them right with confidence.',
    trustH: 'Why you can trust the results',
    trust: [
      'Lemonmath’s own practice papers have their answers recomputed by machine before they go online, and their figures measured again.',
      'Every question carries a level, from recall to challenging problems, so a score tells you how secure you really are.',
      'If a question looks wrong, tap “Report this question” under its solution and Lemonmath will check and fix it.'
    ],
    trustMore: 'How Lemonmath writes and corrects its lessons',
    go: 'Start',
    cards: {
      exams: ['Exam prep', 'SAT, ACT, AP, IB, IGCSE and more: revision lessons and timed practice papers.'],
      mocks: ['Practice papers', 'Timed papers in the style of national and university entrance tests, with your score history.'],
      past: (n) => ['Real school papers', n + ' tests and exam papers, to work on screen or print.'],
      topic: ['Topic practice', 'Choose a grade, chapter, level and number of questions; hand in for a score and a solution to each one.'],
      insight: ['Your practice', 'Lemon suggests what to practise next from what you have already done, with hints when you need them.'],
      mistakes: ['Mistakes notebook', 'The questions you got wrong are kept here, ready for another try.'],
      spot: ['Spot the error', 'Read a solution with one wrong step and find it, a habit that helps you check your own work.'],
      arena: ['Lemon Arena', 'Quick mental maths on your own or with friends, with a new challenge every day.']
    }
  }
};

/* ctx: { lang, shell, put, relDir, esc, homeDir, examsDir, examBankDir, pastTarget, aboutDir, insightDir, journeyDir,
 *        arenaDir, spotDir, practiceDir, grades, questions, papers, modified } */
function testCenter(ctx) {
  const { lang, shell, put, relDir, esc } = ctx;
  const T = TEXT[lang], d = dir(lang), alt = dir(lang === 'vi' ? 'en' : 'vi');
  const num = (n) => Number(n || 0).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB');
  const card = ([h, p], to, hash) => to ? '<li><a class="tc-card" href="' + relDir(d, to) + (hash || '') + '"><b>' + esc(h) + '</b><span>' + esc(p) + '</span>' +
    '<em aria-hidden="true">' + esc(T.go) + ' →</em></a></li>' : '';
  const section = (id, h, lead, inner) => '<section class="tc-sec" aria-labelledby="' + id + '"><h2 id="' + id + '">' + esc(h) + '</h2><p>' + esc(lead) + '</p>' + inner + '</section>';
  const practice = ctx.practiceDir;
  const daily = practice ? section('tc-daily', T.dailyH, T.dailyLead, '<p class="tc-grades">' + ctx.grades.map((g) =>
    '<a href="' + relDir(d, practice) + '?grade=g' + g.n + '&amp;daily=1"><span class="sr">' + esc(T.grade(g.n)) + '</span><span aria-hidden="true">' + g.n + '</span></a>').join('') + '</p>') : '';
  const C = T.cards;
  const papers = lang === 'vi'
    ? [card(C.tn, px.join(ctx.examsDir(lang), 'tot-nghiep-thpt')), card(C.v10, px.join(ctx.examsDir(lang), 'vao-10')), card(C.dgnl, px.join(ctx.examBankDir(lang), 'de-thi-thu')),
        card(C.l6, px.join(ctx.examsDir(lang), 'len-lop-6')), ctx.papers ? card(C.past(num(ctx.papers)), ctx.pastTarget) : '']
    : [card(C.exams, ctx.examsDir(lang)), card(C.mocks, px.join(ctx.examBankDir(lang), 'de-thi-thu')), ctx.papers ? card(C.past(num(ctx.papers)), ctx.pastTarget) : ''];
  const loops = [practice ? card(C.topic, practice) : '', card(C.insight, ctx.insightDir(lang)), card(C.mistakes, ctx.journeyDir(lang), '#mistakes'),
    card(C.spot, ctx.spotDir(lang)), card(C.arena, ctx.arenaDir(lang))];
  const body = '<article class="test-center">' +
    '<header class="tc-hero"><h1>' + esc(T.h1) + '</h1><p class="lead">' + esc(T.lead) + '</p>' +
    '<ul class="tc-facts">' + T.facts(num(ctx.questions), num(ctx.papers)).map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul></header>' +
    daily +
    section('tc-papers', T.paperH, T.paperLead, '<ul class="tc-cards">' + papers.join('') + '</ul>') +
    section('tc-practice', T.practiceH, T.practiceLead, '<ul class="tc-cards">' + loops.join('') + '</ul>') +
    '<section class="tc-sec tc-trust" aria-labelledby="tc-trust"><h2 id="tc-trust">' + esc(T.trustH) + '</h2><ul>' +
    T.trust.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul><p><a href="' + relDir(d, ctx.aboutDir(lang)) + '">' + esc(T.trustMore) + ' →</a></p></section>' +
    '</article>';
  put(lang, d, alt, shell({ lang, dir: d, altDir: alt, title: T.title + ' | Lemonmath', description: T.description, body, wide: true, styles: ['assets/test-center.css'] }), ctx.modified);
}

module.exports = testCenter;
module.exports.dir = dir;
module.exports.TEXT = TEXT;
