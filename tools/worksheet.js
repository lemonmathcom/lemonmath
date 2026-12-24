'use strict';

/*
 * Printable self-study worksheet (A4) made automatically from a lesson.
 *
 *   lesson.md  ->  /vi/lop-10/<chapter>/<lesson>/phieu-tu-hoc/   (and /grade-10/.../worksheet/)
 *
 * What goes on the sheet (in this order):
 *   1. header: name, date, time spent
 *   2. "how to use this sheet" (why paper helps: retrieval, spacing, writing every step)
 *   3. goals and the summary ("Ghi nhớ") of the lesson
 *   4. every :::exercise statement, with empty space to work in
 *   5. the hints of every exercise, grouped at the end (look only when stuck)
 *   6. self-check and "do it again after 1 / 3 / 7 days"
 * Only lessons written with :::exercise boxes get a sheet.
 */

const QRCode = require('qrcode');
const { parseQuiz } = require('./render.js');
const documentParts = require('../assets/document-parts.js');

const T = {
  vi: {
    dir: 'phieu-tu-hoc', kicker: 'Phiếu tự học', grade: (n) => 'Lớp ' + n, lesson: 'Bài',
    name: 'Họ và tên', date: 'Ngày', time: 'Thời gian làm', minutes: 'phút',
    howTitle: 'Cách dùng phiếu này',
    how: [
      'Đọc phần <b>Ghi nhớ</b>, rồi úp phiếu lại và thử tự nói lại ý chính.',
      'Tự làm từng bài vào chỗ trống, viết <b>đủ từng bước</b>. Chỉ xem phần Gợi ý ở cuối phiếu khi thật sự bí.',
      'Đánh dấu phần Tự đánh giá và hẹn ngày làm lại những bài chưa đúng.'
    ],
    why: 'Vì sao nên làm trên giấy? Khi tự nhớ lại và tự viết lời giải mà không nhìn đáp án, não phải làm việc thật sự, nên kiến thức được nhớ lâu và hiểu sâu hơn so với chỉ đọc lại. Làm lại sau vài ngày giúp nhớ bền hơn nữa.',
    goals: 'Mục tiêu', summary: 'Ghi nhớ', exercises: 'Bài tập', ex: 'Bài', challenge: 'Thử thách',
    examTitle: 'Đề bài', examNote: 'Thời gian làm bài 90 phút, không xem tài liệu. Phần I khoanh một chữ cái; Phần II ghi Đ hoặc S cho từng ý; Phần III ghi đáp số vào ô (dấu trừ và dấu phẩy mỗi thứ chiếm một ô).', examSelf: 'Sau khi làm xong', examSelfText: 'Ghi lại các chuyên đề còn yếu và ôn lại bài ôn tập tương ứng.', quiz: 'Kiểm tra mini', quizNote: 'Làm trong 15 phút, không xem lại bài. Phần I khoanh một chữ cái; Phần II ghi Đ hoặc S cho từng ý; Phần III ghi đáp số vào ô.', parts: ['Phần I. Trắc nghiệm nhiều phương án lựa chọn', 'Phần II. Trắc nghiệm đúng sai', 'Phần III. Trắc nghiệm trả lời ngắn'], q: 'Câu', score: 'Điểm', TF: 'Đ / S',
    hints: 'Gợi ý (chỉ xem khi bí)', selfTitle: 'Tự đánh giá', selfCols: ['Tự làm được', 'Cần gợi ý', 'Chưa làm được'],
    again: 'Làm lại các bài chưa đúng sau:', days: ['1 ngày', '3 ngày', '7 ngày'],
    print: 'In phiếu / Lưu PDF', back: 'Quay lại bài học', tip: 'Mẹo: khi in, chọn khổ A4 và tắt "Đầu trang và chân trang" của trình duyệt.',
    title: (t) => 'Phiếu tự học: ' + t,
    paper: { kicker: 'Đề thi', where: 'Nguồn', objective: 'Phần trắc nghiệm', written: 'Phần tự luận', note: (m) => 'Thời gian làm bài ' + m + ' phút, không kể thời gian phát đề. Không sử dụng tài liệu.', keys: 'Đáp án và hướng dẫn giải', keyNote: 'Chỉ xem sau khi đã làm xong và tự chấm bài.' }
  },
  en: {
    dir: 'worksheet', kicker: 'Self-study sheet', grade: (n) => 'Grade ' + n, lesson: 'Lesson',
    name: 'Name', date: 'Date', time: 'Time spent', minutes: 'min',
    howTitle: 'How to use this sheet',
    how: [
      'Read the <b>Remember</b> box, then turn the sheet over and say the main ideas in your own words.',
      'Do each exercise in the space given and write <b>every step</b>. Look at the hints at the end only when you are really stuck.',
      'Fill in the self-check and plan when to redo the exercises you missed.'
    ],
    why: 'Why work on paper? Recalling and writing a solution without looking at the answer makes your brain do the real work, so you remember longer and understand more deeply than by re-reading. Redoing it a few days later makes it stick even better.',
    goals: 'Goals', summary: 'Remember', exercises: 'Exercises', ex: 'Exercise', challenge: 'Challenge',
    examTitle: 'Questions', examNote: '90 minutes, no notes. Part I: circle one letter; Part II: write T or F for each statement; Part III: write the answer in the boxes (a minus sign and a decimal point each take a box).', examSelf: 'When you have finished', examSelfText: 'Note the topics that need more work and go back to the matching revision lesson.', quiz: 'Mini test', quizNote: '15 minutes, without looking back at the lesson. Part I: circle one letter; Part II: write T or F for each statement; Part III: write the answer in the box.', parts: ['Part I. Multiple choice', 'Part II. True or false', 'Part III. Short answer'], q: 'Question', score: 'Score', TF: 'T / F',
    hints: 'Hints (only when stuck)', selfTitle: 'Self-check', selfCols: ['Did it alone', 'Needed a hint', 'Not yet'],
    again: 'Redo the ones you missed after:', days: ['1 day', '3 days', '7 days'],
    print: 'Print / Save as PDF', back: 'Back to the lesson', tip: 'Tip: print on A4 and turn off the browser\'s "Headers and footers".',
    title: (t) => 'Self-study sheet: ' + t,
    paper: { kicker: 'Exam paper', where: 'Source', objective: 'Objective part', written: 'Written part', note: (m) => 'Time allowed: ' + m + ' minutes. No notes or books.', keys: 'Answers and worked solutions', keyNote: 'Look only after you have finished and marked your own work.' }
  }
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function qrSvg(text) {
  const q = QRCode.create(text, { errorCorrectionLevel: 'M' });
  const n = q.modules.size, d = q.modules.data;
  let p = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[y * n + x]) p += 'M' + x + ' ' + y + 'h1v1h-1z';
  return '<svg class="ws-qr" viewBox="-2 -2 ' + (n + 4) + ' ' + (n + 4) + '" role="img" aria-label="QR"><rect x="-2" y="-2" width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#fff"/><path d="' + p + '" fill="#000"/></svg>';
}

/* How many ruled lines a student needs to write this solution by hand.
 * Counts printed lines of the model solution (each row of a display formula is one line,
 * long text wraps at ~75 characters), then allows for handwriting being larger than print. */
function writeLines(sol) {
  if (!sol.trim()) return 5;
  let n = 0;
  sol.replace(/\r/g, '').split(/(\$\$[\s\S]*?\$\$)/).forEach((b) => {
    if (/^\$\$/.test(b)) { n += (b.match(/\\\\/g) || []).length + 1; return; }
    b.split('\n').forEach((line) => {
      const t = line.replace(/\*\*/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}$]/g, '').trim();
      if (!t || /^\|?[-:| ]+\|?$/.test(t)) return;
      n += Math.max(1, Math.ceil(t.length / 75));
    });
  });
  return Math.min(16, Math.max(3, Math.ceil(n * 1.3) + 1));
}

/* Pull the pieces of a lesson out of its Markdown body. */
function parts(md, lang) {
  const goals = (/^:::goals[^\n]*\n([\s\S]*?)^:::[ \t]*$/m.exec(md) || [])[1] || '';
  const sumHead = lang === 'vi' ? 'Tóm tắt' : 'Summary';
  const sm = new RegExp('^##\\s+' + sumHead + '\\s*\\n([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))', 'm').exec(md);
  const summary = sm ? sm[1].trim() : '';
  const exercises = [];
  const re = /^:::exercise[ \t]*([^\n]*)\n([\s\S]*?)^:::[ \t]*$/gm;
  let m;
  while ((m = re.exec(md))) {
    const bits = m[2].split(/^::(hint|solution)[ \t]*$/m);
    let hint = '', sol = '';
    for (let k = 1; k < bits.length; k += 2) { if (bits[k] === 'hint') hint = bits[k + 1]; if (bits[k] === 'solution') sol = bits[k + 1]; }
    exercises.push({ title: m[1].trim(), q: bits[0].trim(), hint: hint.trim(), sol: sol.trim(), lines: writeLines(sol) });
  }
  const qm = /^:::quiz[^\n]*\n([\s\S]*?)^:::[ \t]*$/m.exec(md);
  const quiz = qm ? parseQuiz(qm[1]) : [];
  return { goals, summary, exercises, quiz };
}

/*
 * o = { lang, md, meta, grade, number, lessonUrl, assets (relative path to /assets/), backHref, renderMd(md) -> html }
 * returns null when the lesson has no :::exercise boxes.
 */
function worksheet(o) {
  const L = T[o.lang];
  const p = parts(o.md, o.lang);
  if (!p.exercises.length && !p.quiz.length) return null;
  if (o.meta.type === 'paper') return paperSheet(o, L, p);
  if (o.meta.type === 'test' || o.meta.type === 'pack') return null; // international practice tests: print the page itself (questions + answer appendix)
  const exam = !p.exercises.length;
  const R = (s) => (s ? o.renderMd(s) : '');

  const exHtml = p.exercises.map((e, i) => {
    return '<section class="ws-ex"><div class="ws-prompt"><h3><span>' + L.ex + ' ' + (i + 1) + '</span>' + (e.title ? ' <em>' + esc(e.title) + '</em>' : '') + '</h3>' +
      '<div class="ws-q">' + R(e.q) + '</div></div><div class="ws-space" style="height:' + (e.lines * 7.8).toFixed(1) + 'mm" aria-hidden="true"></div></section>';
  }).join('\n');
  let qzHtml = '';
  if (p.quiz.length) {
    const inl = (md) => { const h = R(md).trim(); return /^<p>[\s\S]*<\/p>$/.test(h) && h.indexOf('<p>', 1) === -1 ? h.slice(3, -4) : h; };
    qzHtml = '<section class="ws-quiz"><h2 class="ws-h2">' + (exam ? L.examTitle : L.quiz) + '</h2><p class="ws-qnote">' +
      (exam ? L.examNote : L.quizNote) + '</p>';
    documentParts.group(p.quiz).forEach(({ type: t, items: list }) => {
      qzHtml += documentParts.heading(o.lang, t, list.length);
      list.forEach((it, j) => {
        qzHtml += '<div class="ws-qi"><div><b>' + L.q + ' ' + (j + 1) + '.</b> ' + inl(it.q) + '</div>';
        if (t === 'mc') qzHtml += '<div class="ws-mc cols-' + require('./render.js').optCols(it.opts) + '">' + it.opts.map((o, i) => '<span><b>' + 'ABCD'[i] + '.</b> ' + inl(o.replace(/\.\s*$/, '')) + '</span>').join('') + '</div>';
        if (t === 'tf') qzHtml += '<table class="ws-tf">' + it.opts.map((o, i) => '<tr><td><b>' + 'abcd'[i] + ')</b> ' + inl(o) + '</td><td class="box">' + L.TF + '</td></tr>').join('') + '</table>';
        if (t === 'sa') qzHtml += '<div class="ws-sa"><span></span><span></span><span></span><span></span></div>';
        qzHtml += '</div>';
      });
    });
    qzHtml += '<p class="ws-score">' + L.score + ': ........ / 10</p></section>';
  }
  const hintHtml = p.exercises.map((e, i) => e.hint ? '<div class="ws-hint"><b>' + L.ex + ' ' + (i + 1) + '.</b>' + R(e.hint) + '</div>' : '').join('\n');
  const selfRows = p.exercises.map((e, i) => '<tr><th>' + (i + 1) + '</th><td>☐</td><td>☐</td><td>☐</td></tr>').join('');

  const body =
    printBar(o, L) +
    '<main class="ws-sheet' + (o.meta.type === 'test' || o.meta.type === 'exam' ? ' ws-exam' : '') + '">\n' +
    '<header class="ws-head"><div class="ws-kicker">' + L.kicker + '</div>' +
    '<div class="ws-where">' + esc(o.gradeLabel || L.grade(o.grade)) + ' · ' + L.lesson + ' ' + esc(o.number) + '</div></header>\n' +
    '<h1>' + esc(o.meta.title) + '</h1>\n' +
    '<div class="ws-fields"><span>' + L.name + ': <i></i></span><span>' + L.date + ': <i class="s"></i></span><span>' + L.time + ': <i class="s"></i> ' + L.minutes + '</span></div>\n' +
    '<aside class="ws-how"><h2>' + L.howTitle + '</h2><ol>' + L.how.map((h) => '<li>' + h + '</li>').join('') + '</ol><p class="ws-why">' + esc(L.why) + '</p></aside>\n' +
    (p.goals ? '<section class="ws-box"><h2>' + L.goals + '</h2>' + R(p.goals) + '</section>\n' : '') +
    (p.summary ? '<section class="ws-box ws-sum"><h2>' + L.summary + '</h2>' + R(p.summary) + '</section>\n' : '') +
    qzHtml + '\n' +
    (exam ? '' : documentParts.heading(o.lang, 'tl', p.exercises.length) + '\n' + exHtml + '\n') +
    (exam ? '' : '<section class="ws-hints"><h2>' + L.hints + '</h2>' + hintHtml + '</section>\n') +
    '<section class="ws-end"><div class="ws-self">' + (exam ? '<h2>' + L.examSelf + '</h2><p>' + L.examSelfText + '</p>' : '<h2>' + L.selfTitle + '</h2><table><thead><tr><th>#</th>' + L.selfCols.map((c) => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + selfRows + '</tbody></table>' +
    '<p class="ws-again">' + L.again + ' ' + L.days.map((d) => '☐ ' + d).join('&nbsp;&nbsp; ') + '</p>') + '</div></section>\n' +
    '</main>';

  const html = sheetPage(o, L.title(o.meta.title), body);
  return { html, dir: L.dir, count: p.exercises.length || p.quiz.length };
}

function printBar(o, L) {
  return '<div class="ws-bar no-print"><a href="' + esc(o.backHref) + '">← ' + L.back + '</a>' +
    '<button type="button" data-ws-print>' +
    L.print + '</button><button type="button" data-ws-word hidden>' + (o.lang === 'vi' ? 'Tải Word (.docx)' : 'Download Word (.docx)') + '</button>' +
    '<small>' + L.tip + '</small><small data-ws-feedback role="status" hidden></small><div data-ws-settings></div></div>\n';
}

function sheetPage(o, title, body) {
  const credit = o.meta.source ? o.meta.source + (o.meta.year ? ' (' + o.meta.year + ')' : '') : '';
  return '<!doctype html>\n<html lang="' + o.lang + '">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(title) + '</title>\n<meta name="robots" content="noindex,follow">\n' +
    '<link rel="canonical" href="' + esc(o.lessonUrl) + '">\n' +
    ['fonts.css', 'katex/katex.min.css', 'print.css', 'document-settings.css'].map((file) => '<link rel="stylesheet" href="' + o.assets + file + '">').join('\n') + '\n' +
    ['document-settings.js', 'worksheet-export.js'].map((file) => '<script src="' + o.assets + file + '" defer></script>').join('\n') + '\n' +
    '</head>\n<body data-doc-credit="' + esc(credit) + '"' + (o.footerUrl ? ' data-doc-url="' + esc(o.footerUrl) + '"' : '') + '>\n' + body + '\n</body>\n</html>\n';
}

/* A real exam paper laid out like the printed paper, with the answers and worked solutions on separate pages at the end. */
function paperSheet(o, L, p) {
  const P = L.paper, R = (s) => (s ? o.renderMd(s) : '');
  const inl = (md) => { const h = R(md).trim(); return /^<p>[\s\S]*<\/p>$/.test(h) && h.indexOf('<p>', 1) === -1 ? h.slice(3, -4) : h; };
  let qz = '', keys = '';
  if (p.quiz.length) {
    qz = '<section class="ws-quiz">';
    documentParts.group(p.quiz).forEach(({ type: t, items: list }) => {
      qz += documentParts.heading(o.lang, t, list.length);
      keys += '<h3 class="lm-doc-part">' + documentParts.part(o.lang, t, list.length).title + '</h3><ol class="pa-keys">';
      list.forEach((it, j) => {
        qz += '<div class="ws-qi"><div><b>' + L.q + ' ' + (j + 1) + '.</b> ' + inl(it.q) + '</div>';
        if (t === 'mc') qz += '<div class="ws-mc cols-' + require('./render.js').optCols(it.opts) + '">' + it.opts.map((x, i) => '<span><b>' + 'ABCD'[i] + '.</b> ' + inl(x.replace(/\.\s*$/, '')) + '</span>').join('') + '</div>';
        if (t === 'tf') qz += '<table class="ws-tf">' + it.opts.map((x, i) => '<tr><td><b>' + 'abcd'[i] + ')</b> ' + inl(x) + '</td><td class="box">' + L.TF + '</td></tr>').join('') + '</table>';
        if (t === 'sa') qz += '<div class="ws-sa"><span></span><span></span><span></span><span></span></div>';
        qz += '</div>';
        const k = t === 'tf' ? it.key.split('').map((x, i) => 'abcd'[i] + ') ' + (x === 'T' ? L.TF.split(' / ')[0] : L.TF.split(' / ')[1])).join('; ') : it.key;
        keys += '<li value="' + (j + 1) + '"><b>' + esc(k) + '.</b> ' + inl(it.expl) + '</li>';
      });
      keys += '</ol>';
    });
    qz += '</section>';
  }
  let wr = '';
  if (p.exercises.length) {
    const writtenTitle = (e, index) => {
      const subtitle = e.title.replace(/^(?:Bài|Câu|Question|Exercise)\s+(?:\d+|[IVXL]+)\b\s*[.:]?\s*/iu, '');
      return `${L.q} ${index + 1}.${subtitle ? ' ' + subtitle : ''}`;
    };
    wr = documentParts.heading(o.lang, 'tl', p.exercises.length) + p.exercises.map((e, i) =>
      '<section class="ws-ex"><div class="ws-prompt"><h3><span>' + esc(writtenTitle(e, i)) + '</span></h3><div class="ws-q">' + R(e.q) + '</div></div>' +
      '<div class="ws-space" style="height:' + (e.lines * 7.8).toFixed(1) + 'mm" aria-hidden="true"></div></section>').join('\n');
    keys += '<h3 class="lm-doc-part">' + documentParts.part(o.lang, 'tl', p.exercises.length).title + '</h3>' +
      p.exercises.map((e, i) => '<div class="pa-item ws-key-ex"><b>' + esc(writtenTitle(e, i)) + '</b>' + R(e.sol) + '</div>').join('\n');
  }
  const src = o.meta.source ? esc(o.meta.source) + (o.meta.year ? ' (' + esc(o.meta.year) + ')' : '') : '';
  const body =
    printBar(o, L) +
    '<main class="ws-sheet ws-paper" data-exam-duration="' + esc(o.meta.minutes || '90') + ' ' + L.minutes + '">\n' +
    '<header class="ws-head"><div class="ws-kicker">' + P.kicker + '</div>' +
    '<div class="ws-where">' + (src ? P.where + ': ' + src : esc(o.gradeLabel || '')) + '</div></header>\n' +
    '<h1>' + esc(o.meta.title) + '</h1>\n' +
    '<div class="ws-fields"><span>' + L.name + ': <i></i></span><span>' + L.date + ': <i class="s"></i></span><span>' + L.score + ': <i class="s"></i></span></div>\n' +
    '<p class="ws-qnote">' + P.note(esc(o.meta.minutes || '90')) + '</p>\n' +
    qz + '\n' + wr + '\n' +
    '<p class="lm-doc-ending">' + (o.lang === 'vi' ? 'HẾT' : 'END') + '</p>\n' +
    '<section class="ws-keys"><h2 class="ws-h2">' + P.keys + '</h2><p class="ws-qnote">' + P.keyNote + '</p>' + keys + '</section>\n' +
    '</main>';
  const html = sheetPage(o, o.meta.title, body);
  return { html, dir: L.dir, count: p.exercises.length + p.quiz.length };
}

/*
 * Printable chapter pack for teachers (13/12/2026): one A4 document per chapter, made only from the chapter's lessons.
 *   <chapter>/goi-in/ (vi) and <chapter>/print-pack/ (en), noindex like the lesson sheets.
 * Contents: for each lesson its summary, common mistakes and up to PACK_EX exercises with space to work;
 * then the chapter test (the same questions as the chapter review page); then, on new pages, the answers:
 * worked solutions of the exercises and the keys of the test with their explanations.
 */
const PACK_EX = 4;
const PT = {
  vi: { dir: 'goi-in', kicker: 'Gói in theo chương', chapter: (n) => 'Chương ' + n, mistakes: 'Sai lầm thường gặp',
    howTitle: 'Dành cho thầy cô', how: [
      'Mỗi bài gồm phần Ghi nhớ, Sai lầm thường gặp và tối đa ' + PACK_EX + ' bài tập có chỗ trống để học sinh trình bày.',
      'Bài kiểm tra cả chương ở cuối dùng cho buổi ôn tập hoặc kiểm tra 20 phút.',
      'Lời giải và đáp án nằm ở các trang cuối, có thể không in nếu phát cho học sinh. Phiếu tự học của từng bài có đầy đủ bài tập hơn.'],
    test: 'Kiểm tra cả chương', testNote: 'Làm trong 20 phút, không xem lại bài.', partNote: { mc: 'Phần I khoanh một chữ cái.', tf: 'Phần II ghi Đ hoặc S cho từng ý.', sa: 'Phần III ghi đáp số vào ô.' },
    keys: 'Lời giải và đáp án', keyNote: 'Chỉ xem sau khi đã làm xong.', exKeys: 'Lời giải bài tập', testKeys: 'Đáp án kiểm tra cả chương',
    print: 'In gói / Lưu PDF', back: 'Quay lại chương', title: (t) => 'Gói in theo chương: ' + t },
  en: { dir: 'print-pack', kicker: 'Printable chapter pack', chapter: (n) => 'Chapter ' + n, mistakes: 'Common mistakes',
    howTitle: 'For teachers', how: [
      'Each lesson has its summary, its common mistakes and up to ' + PACK_EX + ' exercises with space for students to write their working.',
      'The chapter test at the end suits a review lesson or a 20-minute quiz.',
      'Worked solutions and answers are on the last pages, so you can leave them out when printing for students. Each lesson\'s self-study sheet has more exercises.'],
    test: 'Chapter test', testNote: 'Allow 20 minutes, no notes.', partNote: { mc: 'Part I: circle one letter.', tf: 'Part II: write T or F for each statement.', sa: 'Part III: write the answer in the boxes.' },
    keys: 'Solutions and answers', keyNote: 'Look only after finishing.', exKeys: 'Exercise solutions', testKeys: 'Chapter test answers',
    print: 'Print / Save as PDF', back: 'Back to the chapter', title: (t) => 'Printable chapter pack: ' + t }
};
function chapterPack(o) {
  const L = T[o.lang], P = PT[o.lang], R = (s) => (s ? o.renderMd(s) : '');
  const inl = (md) => { const h = R(md).trim(); return /^<p>[\s\S]*<\/p>$/.test(h) && h.indexOf('<p>', 1) === -1 ? h.slice(3, -4) : h; };
  let lessonsHtml = '', exKeys = '', exCount = 0;
  o.lessons.forEach((ls) => {
    const p = parts(ls.md, o.lang);
    if (ls.summary !== undefined) p.summary = ls.summary; // the bullet list only, without the closing story paragraph
    const warnBox = (/^:::warning[^\n]*\n([\s\S]*?)^:::[ \t]*$/m.exec(ls.md) || [])[1] || '';
    const ex = p.exercises.filter((e) => e.q && e.sol).slice(0, PACK_EX);
    if (!p.summary && !warnBox && !ex.length) return;
    lessonsHtml += '<section class="ws-pack-lesson"><h2 class="ws-h2">' + L.lesson + ' ' + esc(ls.number) + '. ' + esc(ls.title) + '</h2>' +
      (p.summary ? '<section class="ws-box ws-sum"><h3>' + L.summary + '</h3>' + R(p.summary) + '</section>' : '') +
      (warnBox.trim() ? '<section class="ws-box"><h3>' + P.mistakes + '</h3>' + R(warnBox.trim()) + '</section>' : '') +
      ex.map((e, i) => '<section class="ws-ex"><div class="ws-prompt"><h3><span>' + L.ex + ' ' + esc(ls.number) + '.' + (i + 1) + '</span>' + (e.title ? ' <em>' + esc(e.title) + '</em>' : '') + '</h3>' +
        '<div class="ws-q">' + R(e.q) + '</div></div><div class="ws-space" style="height:' + (e.lines * 7.8).toFixed(1) + 'mm" aria-hidden="true"></div></section>').join('\n') +
      '</section>\n';
    ex.forEach((e, i) => { exKeys += '<div class="pa-item ws-key-ex"><b>' + L.ex + ' ' + esc(ls.number) + '.' + (i + 1) + '</b>' + R(e.sol) + '</div>\n'; });
    exCount += ex.length;
  });
  if (!lessonsHtml) return null;
  const quiz = o.quizMd ? parseQuiz(o.quizMd) : [];
  let qz = '', qKeys = '';
  if (quiz.length >= 4) {
    qz = '<section class="ws-quiz"><h2 class="ws-h2">' + P.test + '</h2><p class="ws-qnote">' + [P.testNote, ...['mc', 'tf', 'sa'].filter((t) => quiz.some((it) => it.type === t)).map((t) => P.partNote[t])].join(' ') + '</p>';
    documentParts.group(quiz).forEach(({ type: t, items: list }) => {
      qz += documentParts.heading(o.lang, t, list.length);
      qKeys += '<h3 class="lm-doc-part">' + documentParts.part(o.lang, t, list.length).title + '</h3><ol class="pa-keys">';
      list.forEach((it, j) => {
        qz += '<div class="ws-qi"><div><b>' + L.q + ' ' + (j + 1) + '.</b> ' + inl(it.q) + '</div>';
        if (t === 'mc') qz += '<div class="ws-mc cols-' + require('./render.js').optCols(it.opts) + '">' + it.opts.map((x, i) => '<span><b>' + 'ABCD'[i] + '.</b> ' + inl(x.replace(/\.\s*$/, '')) + '</span>').join('') + '</div>';
        if (t === 'tf') qz += '<table class="ws-tf">' + it.opts.map((x, i) => '<tr><td><b>' + 'abcd'[i] + ')</b> ' + inl(x) + '</td><td class="box">' + L.TF + '</td></tr>').join('') + '</table>';
        if (t === 'sa') qz += '<div class="ws-sa"><span></span><span></span><span></span><span></span></div>';
        qz += '</div>';
        const k = t === 'tf' ? it.key.split('').map((x, i) => 'abcd'[i] + ') ' + (x === 'T' ? L.TF.split(' / ')[0] : L.TF.split(' / ')[1])).join('; ') : it.key;
        qKeys += '<li value="' + (j + 1) + '"><b>' + esc(k) + '.</b> ' + inl(it.expl || '') + '</li>';
      });
      qKeys += '</ol>';
    });
    qz += '<p class="ws-score">' + L.score + ': ........ / 10</p></section>';
  }
  const bar = '<div class="ws-bar no-print"><a href="' + esc(o.backHref) + '">← ' + P.back + '</a><button type="button" data-ws-print>' + P.print + '</button>' +
    '<button type="button" data-ws-word hidden>' + (o.lang === 'vi' ? 'Tải Word (.docx)' : 'Download Word (.docx)') + '</button><small>' + L.tip + '</small><small data-ws-feedback role="status" hidden></small><div data-ws-settings></div></div>\n';
  const body = bar +
    '<main class="ws-sheet ws-pack">\n<header class="ws-head"><div class="ws-kicker">' + P.kicker + '</div><div class="ws-where">' + esc(o.gradeLabel) + ' · ' + esc(P.chapter(o.number)) + '</div></header>\n' +
    '<h1>' + esc(o.title) + '</h1>\n<div class="ws-fields"><span>' + L.name + ': <i></i></span><span>' + L.date + ': <i class="s"></i></span><span>' + L.score + ': <i class="s"></i></span></div>\n' +
    '<aside class="ws-how"><h2>' + P.howTitle + '</h2><ol>' + P.how.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ol></aside>\n' +
    lessonsHtml + qz + '\n' +
    (exKeys || qKeys ? '<section class="ws-keys"><h2 class="ws-h2">' + P.keys + '</h2><p class="ws-qnote">' + P.keyNote + '</p>' +
      (exKeys ? '<h3 class="lm-doc-part">' + P.exKeys + '</h3>' + exKeys : '') + (qKeys ? '<h3 class="lm-doc-part">' + P.testKeys + '</h3>' + qKeys : '') + '</section>\n' : '') +
    '</main>';
  return { html: sheetPage({ lang: o.lang, meta: {}, lessonUrl: o.canonical, assets: o.assets, footerUrl: o.footerUrl }, P.title(o.title), body), dir: P.dir, exercises: exCount, questions: quiz.length };
}

module.exports = { worksheet, chapterPack, PACK_DIR: { vi: PT.vi.dir, en: PT.en.dir }, qrSvg, WS_DIR: { vi: T.vi.dir, en: T.en.dir }, WS_LABEL: { vi: 'In phiếu tự học', en: 'Print a self-study sheet', paper: { vi: 'In đề kèm đáp án (dạng phiếu)', en: 'Print the paper with answers' } } };
