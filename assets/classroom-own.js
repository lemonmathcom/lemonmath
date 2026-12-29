/*
 * Lemonmath, "My classes": three tools that sit on top of assets/classroom.js (loaded just before it).
 *  1. Follow-up for each student (#/bai/<code>/chua): after an assignment, every student gets a few questions like the ones
 *     they got wrong (same lesson, same level, different numbers), from the same question bank; all right = a few harder ones.
 *     One code for the whole class; the server keeps each student's own set (assignments.per).
 *  2. The teacher's own papers (#/de-cua-toi): paste a paper from Word or type it, Lemonmath finds the questions, options,
 *     keys and explanations, shows a preview, keeps it private and lets the teacher set it for a class.
 *  3. Marking written answers (#/bai/<code>/cham): students hand in photos of their work (assets/hw.js); the teacher marks
 *     each one with a red or green pen (assets/ink.js), gives points and a short comment.
 * classroom.js calls window.lmOwn(kit) once and passes its own helpers in the kit, so both files share one look and one API.
 */
(function () {
  'use strict';
  window.lmOwn = function (K) {
    var d = document, vi = K.vi, $ = K.$, $$ = K.$$, esc = K.esc, el = K.el, api = K.api, app = K.app;
    var O = vi ? {
      fuBtn: 'Bài chữa riêng từng em', fuH: 'Bài chữa riêng từng em',
      fuLead: 'Mỗi em nhận vài câu giống đúng những câu mình làm sai: cùng bài học, cùng mức độ, nhưng khác số liệu hoặc cách hỏi. Em nào làm đúng hết sẽ nhận vài câu khó hơn một chút. Cả lớp vẫn dùng chung một mã bài, mỗi em chỉ thấy bộ câu của mình.',
      fuNone: 'Chưa em nào nộp bài nên chưa có gì để chữa. Thầy cô quay lại khi đã có bài nộp nhé.',
      fuCount: 'Số câu cho mỗi em', fuWhen: 'Hạn làm',
      fuWhenO: ['21:00 tối mai', 'Chủ nhật này', '1 tuần'],
      fuList: 'Bộ câu của từng em', fuWrong: function (n) { return n ? 'sai ' + n + ' câu' : 'đúng hết'; },
      fuGets: function (k) { return k + ' câu'; }, fuHarder: 'câu nâng cao', fuSame: 'làm lại câu đã sai', fuLike: 'câu tương tự',
      fuRest: 'Các em chưa nộp bài trước', fuRestNote: 'làm những câu cả lớp hay sai nhất',
      fuGo: 'Giao bài chữa', fuTitle: function (t) { return 'Bài chữa: ' + t; },
      fuNoBank: 'Bài này lấy từ đề của thầy cô, nên mỗi em làm lại đúng những câu mình đã sai.',
      fuWritten: 'Câu tự luận không đưa vào bài chữa.', fuOwnAgain: 'Đây đã là bài chữa. Thầy cô chữa từ bài gốc để các em có câu mới nhé.',
      fuPool: function (n) { return 'Cả lớp dùng ' + n + ' câu khác nhau.'; },
      lv: { NB: 'nhận biết', TH: 'thông hiểu', VD: 'vận dụng', VDC: 'vận dụng cao' },
      papersLink: 'Đề của tôi', papersH: 'Đề của tôi', back: '← Lớp của tôi',
      papersLead: 'Thầy cô dán đề từ Word hoặc gõ trực tiếp, Lemonmath tự nhận câu hỏi, đáp án và lời giải. Đề chỉ thầy cô thấy và giao cho lớp lúc nào cũng được.',
      newPaper: 'Soạn đề mới', noPapers: 'Thầy cô chưa có đề nào. Bấm “Soạn đề mới” để bắt đầu.',
      nQ: function (n) { return n + ' câu'; }, edit: 'Sửa', del: 'Xóa đề', sureDel: function (t) { return 'Xóa đề “' + t + '”? Các bài đã giao từ đề này vẫn còn.'; },
      backPapers: '← Đề của tôi', pTitle: 'Tên đề', pTitleV: 'Đề của tôi', pText: 'Nội dung đề',
      pHelpH: 'Cách viết để Lemonmath nhận đúng',
      pHelp: ['Mỗi câu bắt đầu bằng “Câu 1.”, “Câu 2.”…',
        'Trắc nghiệm: bốn phương án A. B. C. D. (mỗi phương án một dòng hoặc chung một dòng), rồi dòng “Đáp án: C”.',
        'Đúng sai: bốn ý a) b) c) d), rồi dòng “Đáp án: Đ S Đ S”.',
        'Trả lời ngắn: không có phương án, chỉ có dòng “Đáp án: 2,5”.',
        'Tự luận (học sinh viết ra giấy rồi nộp ảnh): không có dòng đáp án, ghi số điểm ngay sau số câu, ví dụ “Câu 4 (1 điểm).”',
        'Lời giải (không bắt buộc): dòng bắt đầu bằng “Lời giải:”. Với câu tự luận, đây là hướng dẫn chấm, học sinh chỉ thấy khi có đáp án.',
        'Công thức viết giữa hai dấu $, ví dụ $x^2 - 4 = 0$. Đề chưa nhận hình vẽ.'],
      sample: 'Dán đề mẫu để xem thử',
      sampleText: 'Câu 1. Tập nghiệm của phương trình $x^2 - 4 = 0$ là\nA. $\\{2\\}$\nB. $\\{-2\\}$\nC. $\\{-2; 2\\}$\nD. $\\varnothing$\nĐáp án: C\nLời giải: $x^2 = 4$ nên $x = 2$ hoặc $x = -2$.\n\nCâu 2. Cho hàm số $y = 2x + 1$. Mỗi ý sau đúng hay sai?\na) Đồ thị đi qua điểm $(0; 1)$.\nb) Hàm số nghịch biến trên $\\mathbb{R}$.\nc) Khi $x = 1$ thì $y = 3$.\nd) Đồ thị song song với đường thẳng $y = 2x$.\nĐáp án: Đ S Đ Đ\n\nCâu 3. Tính giá trị của $\\dfrac{3}{4} + 0{,}5$.\nĐáp án: 1,25\n\nCâu 4 (1 điểm). Giải phương trình $2x - 6 = 0$. Trình bày lời giải đầy đủ.\nLời giải: $2x = 6$ (0,5 điểm), $x = 3$ (0,5 điểm).',
      preview: function (n) { return 'Xem trước: ' + n + ' câu'; }, fix: 'Thầy cô sửa những chỗ này trước khi lưu nhé:',
      sorted: 'Lemonmath xếp câu theo phần: trắc nghiệm, đúng sai, trả lời ngắn, rồi tự luận.',
      errs: { noKey: function (n) { return 'Câu ' + n + ' chưa có dòng “Đáp án:”.'; }, badMc: function (n) { return 'Câu ' + n + ': đáp án trắc nghiệm là một chữ A, B, C hoặc D.'; },
        badTf: function (n) { return 'Câu ' + n + ': đáp án đúng sai cần đủ bốn ý, ví dụ Đ S Đ S.'; }, fewOpts: function (n) { return 'Câu ' + n + ': trắc nghiệm cần đủ bốn phương án A, B, C, D.'; },
        fewSt: function (n) { return 'Câu ' + n + ': đúng sai cần đủ bốn ý a), b), c), d).'; }, saLong: function (n) { return 'Câu ' + n + ': đáp án trả lời ngắn dài quá 40 kí tự.'; },
        noQ: function (n) { return 'Câu ' + n + ' chưa có nội dung.'; }, badP: function (n) { return 'Câu ' + n + ': điểm tự luận từ 0,25 đến 10.'; },
        empty: 'Chưa nhận ra câu nào. Thầy cô bắt đầu mỗi câu bằng “Câu 1.” nhé.', tooMany: 'Một đề có tối đa 80 câu.' },
      save: 'Lưu đề', saved: '✓ Đã lưu đề.', give: 'Giao đề này cho lớp', pickClass: 'Giao cho lớp nào?', noClass: 'Thầy cô tạo lớp trước rồi giao đề nhé.',
      kinds: { mc: 'Trắc nghiệm', tf: 'Đúng sai', sa: 'Trả lời ngắn', es: 'Tự luận' }, pts: function (p) { return K.fmt(p) + ' điểm'; },
      key: 'Đáp án', ansT: 'Đ', ansF: 'S', guide: 'Hướng dẫn chấm', expl: 'Lời giải',
      src: 'Lấy câu hỏi từ', srcBank: 'Ngân hàng câu hỏi Lemonmath', srcMine: 'Đề của tôi', pickPaper: '— Chọn đề —', needPaper: 'Thầy cô chọn một đề nhé.',
      noPaperYet: 'Thầy cô chưa có đề nào.', paperIs: function (n, es) { return n + ' câu' + (es ? ', trong đó ' + es + ' câu tự luận học sinh nộp ảnh' : '') + '.'; },
      gradeBtn: function (k) { return 'Chấm tự luận' + (k ? ' (' + k + ' bài chờ)' : ''); }, gradeH: 'Chấm tự luận', backHw: '← Bảng kết quả',
      gradeLead: 'Thầy cô xem ảnh bài làm, sửa bằng bút đỏ hoặc khen bằng bút xanh, ghi điểm và một lời nhận xét ngắn. Em thấy điểm và lời nhận xét ngay khi thầy cô lưu.',
      onlyWait: 'Chỉ hiện bài chờ chấm', noPhoto: 'Em chưa nộp ảnh cho câu này.', notIn: 'Câu này không có trong bộ câu của em.',
      waiting: 'Chờ chấm', marked: function (p, m) { return 'Đã chấm ' + K.fmt(p) + '/' + K.fmt(m); }, working: 'Đang làm bài',
      pointsL: 'Điểm', of: function (m) { return 'trên ' + K.fmt(m); }, comment: 'Nhận xét (không bắt buộc)', commentPh: 'Ví dụ: Cách làm đúng rồi, em nhớ ghi điều kiện xác định nhé.',
      saveMark: 'Lưu điểm', savedMark: '✓ Đã lưu', clearMark: 'Bỏ điểm', next: 'Em tiếp theo →',
      pen: { red: '✏️ Bút đỏ', green: '✏️ Bút xanh', off: '✋ Cuộn trang', undo: '↶ Hoàn tác', clear: 'Xóa nét' },
      allDone: 'Thầy cô đã chấm xong câu này. Cảm ơn thầy cô đã đọc kĩ bài của từng em. 🎉', photoErr: 'Chưa tải được ảnh, thầy cô bấm ↻ để thử lại.', noneYet: 'Chưa có em nào nộp bài.',
      photosOff: 'Chỗ lưu ảnh bài làm chưa bật, nên các em nộp bài viết trên giấy. Thầy cô vẫn ghi điểm ở đây được.',
      badPoints: 'Điểm phải từ 0 đến điểm tối đa của câu, bước 0,25.', photoN: function (n) { return n + ' ảnh'; },
      legendEs: 'Câu tự luận: số là điểm thầy cô đã chấm, … là bài đã nộp ảnh đang chờ chấm.', legendNa: '– là câu không có trong bộ câu của em đó.',
      waitLine: function (k) { return k + ' bài tự luận đang chờ thầy cô chấm.'; }
    } : {
      fuBtn: 'Follow-up for each student', fuH: 'Follow-up for each student',
      fuLead: 'Each student gets a few questions like the ones they got wrong: same lesson, same level, different numbers or wording. Students who got everything right get a few slightly harder ones. The class shares one code, and each student sees only their own set.',
      fuNone: 'No one has handed in yet, so there is nothing to follow up. Come back once work is in.',
      fuCount: 'Questions for each student', fuWhen: 'Due',
      fuWhenO: ['9 pm tomorrow', 'This Sunday', '1 week'],
      fuList: 'Each student\'s set', fuWrong: function (n) { return n ? n + ' wrong' : 'all right'; },
      fuGets: function (k) { return k + (k === 1 ? ' question' : ' questions'); }, fuHarder: 'harder questions', fuSame: 'the same question again', fuLike: 'similar questions',
      fuRest: 'Students who did not hand in', fuRestNote: 'the questions the class missed most',
      fuGo: 'Set the follow-up', fuTitle: function (t) { return 'Follow-up: ' + t; },
      fuNoBank: 'This assignment came from your own paper, so each student redoes exactly the questions they got wrong.',
      fuWritten: 'Written questions are left out of the follow-up.', fuOwnAgain: 'This is already a follow-up. Start from the first assignment so students get new questions.',
      fuPool: function (n) { return 'The class uses ' + n + ' different questions.'; },
      lv: { NB: 'recall', TH: 'understanding', VD: 'application', VDC: 'advanced application' },
      papersLink: 'My papers', papersH: 'My papers', back: '← My classes',
      papersLead: 'Paste a paper from Word or type it in, and Lemonmath finds the questions, answers and explanations. Only you can see your papers, and you can set one for a class at any time.',
      newPaper: 'New paper', noPapers: 'You have no papers yet. Press “New paper” to start.',
      nQ: function (n) { return n + (n === 1 ? ' question' : ' questions'); }, edit: 'Edit', del: 'Delete paper', sureDel: function (t) { return 'Delete the paper “' + t + '”? Assignments already set from it stay.'; },
      backPapers: '← My papers', pTitle: 'Paper title', pTitleV: 'My paper', pText: 'The paper',
      pHelpH: 'How to write it so Lemonmath reads it right',
      pHelp: ['Start each question with “Question 1.”, “Question 2.”…',
        'Multiple choice: four options A. B. C. D. (one per line or on one line), then a line “Answer: C”.',
        'True or false: four statements a) b) c) d), then a line “Answer: T F T F”.',
        'Short answer: no options, just a line “Answer: 2.5”.',
        'Written answer (students write on paper and hand in photos): no answer line; put the points after the number, for example “Question 4 (1 point).”',
        'Explanation (optional): a line starting “Solution:”. For a written question this is your marking guide; students see it only when the answers open.',
        'Write formulas between two $ signs, for example $x^2 - 4 = 0$. Pictures are not supported yet.'],
      sample: 'Paste a sample paper to try',
      sampleText: 'Question 1. The solution set of $x^2 - 4 = 0$ is\nA. $\\{2\\}$\nB. $\\{-2\\}$\nC. $\\{-2, 2\\}$\nD. $\\varnothing$\nAnswer: C\nSolution: $x^2 = 4$, so $x = 2$ or $x = -2$.\n\nQuestion 2. Let $y = 2x + 1$. Is each statement true or false?\na) The graph passes through $(0, 1)$.\nb) The function is decreasing.\nc) When $x = 1$, $y = 3$.\nd) The graph is parallel to $y = 2x$.\nAnswer: T F T T\n\nQuestion 3. Work out $\\dfrac{3}{4} + 0.5$.\nAnswer: 1.25\n\nQuestion 4 (1 point). Solve $2x - 6 = 0$. Show your working.\nSolution: $2x = 6$ (0.5 points), $x = 3$ (0.5 points).',
      preview: function (n) { return 'Preview: ' + n + (n === 1 ? ' question' : ' questions'); }, fix: 'Please fix these before saving:',
      sorted: 'Lemonmath puts the questions in parts: multiple choice, true or false, short answer, then written.',
      errs: { noKey: function (n) { return 'Question ' + n + ' has no “Answer:” line.'; }, badMc: function (n) { return 'Question ' + n + ': a multiple-choice answer is one letter A, B, C or D.'; },
        badTf: function (n) { return 'Question ' + n + ': a true/false answer needs all four, for example T F T F.'; }, fewOpts: function (n) { return 'Question ' + n + ': multiple choice needs four options A, B, C, D.'; },
        fewSt: function (n) { return 'Question ' + n + ': true/false needs four statements a), b), c), d).'; }, saLong: function (n) { return 'Question ' + n + ': the short answer is longer than 40 characters.'; },
        noQ: function (n) { return 'Question ' + n + ' is empty.'; }, badP: function (n) { return 'Question ' + n + ': written questions are worth 0.25 to 10 points.'; },
        empty: 'No questions found yet. Start each question with “Question 1.”', tooMany: 'A paper can have at most 80 questions.' },
      save: 'Save paper', saved: '✓ Paper saved.', give: 'Set this paper for a class', pickClass: 'Which class?', noClass: 'Make a class first, then set the paper.',
      kinds: { mc: 'Multiple choice', tf: 'True or false', sa: 'Short answer', es: 'Written' }, pts: function (p) { return K.fmt(p) + (p === 1 ? ' point' : ' points'); },
      key: 'Answer', ansT: 'T', ansF: 'F', guide: 'Marking guide', expl: 'Solution',
      src: 'Questions from', srcBank: 'Lemonmath question bank', srcMine: 'My papers', pickPaper: '— Choose a paper —', needPaper: 'Please choose a paper.',
      noPaperYet: 'You have no papers yet.', paperIs: function (n, es) { return n + (n === 1 ? ' question' : ' questions') + (es ? ', including ' + es + ' written (students hand in photos)' : '') + '.'; },
      gradeBtn: function (k) { return 'Mark written answers' + (k ? ' (' + k + ' waiting)' : ''); }, gradeH: 'Mark written answers', backHw: '← Results board',
      gradeLead: 'Look at each photo, correct it with the red pen or praise it with the green one, give points and a short comment. Students see the points and comment as soon as you save.',
      onlyWait: 'Only show work waiting to be marked', noPhoto: 'No photo handed in for this question.', notIn: 'This question is not in this student\'s set.',
      waiting: 'Waiting', marked: function (p, m) { return 'Marked ' + K.fmt(p) + '/' + K.fmt(m); }, working: 'Still working',
      pointsL: 'Points', of: function (m) { return 'out of ' + K.fmt(m); }, comment: 'Comment (optional)', commentPh: 'For example: Good method, remember to state the domain.',
      saveMark: 'Save points', savedMark: '✓ Saved', clearMark: 'Remove points', next: 'Next student →',
      pen: { red: '✏️ Red pen', green: '✏️ Green pen', off: '✋ Scroll', undo: '↶ Undo', clear: 'Clear' },
      allDone: 'You have marked everything for this question. Thank you for reading each student’s work so carefully. 🎉', photoErr: 'The photo did not load. Press ↻ to try again.', noneYet: 'No one has handed in yet.',
      photosOff: 'Photo storage is not switched on, so students hand in their written work on paper. You can still give points here.',
      badPoints: 'Points go from 0 to the question\'s maximum, in steps of 0.25.', photoN: function (n) { return n + (n === 1 ? ' photo' : ' photos'); },
      legendEs: 'Written questions: a number is the points you gave, … is work handed in with photos and waiting to be marked.', legendNa: '– means the question is not in that student\'s set.',
      waitLine: function (k) { return k + (k === 1 ? ' written answer is' : ' written answers are') + ' waiting to be marked.'; }
    };
    var ERRS = vi ? { too_many_papers: 'Mỗi tài khoản lưu tối đa 300 đề.', no_paper: 'Không tìm thấy đề này.', bad_items: 'Đề có câu chưa đúng dạng. Thầy cô xem lại phần xem trước nhé.', bad_per: 'Bộ câu của từng em chưa đúng. Thầy cô thử lại nhé.', bad_points: 'Điểm phải từ 0 đến điểm tối đa của câu.', no_attempt: 'Em này chưa làm bài.' }
      : { too_many_papers: 'An account can keep up to 300 papers.', no_paper: 'That paper was not found.', bad_items: 'A question is not in the right form. Check the preview.', bad_per: 'Something is wrong with the students\' sets. Please try again.', bad_points: 'Points must be between 0 and the question\'s maximum.', no_attempt: 'This student has not started.' };
    function err(e) { return (e && ERRS[e.error]) || K.errText(e); }
    var MAXP = K.MAXP, PARTS = ['mc', 'tf', 'sa', 'es'];
    function maxOf(it) { return it.y === 'es' ? it.p : MAXP[it.y]; }
    function lvOf(it) { return K.lvOf(it); }
    var LVS = ['NB', 'TH', 'VD', 'VDC'];

    /* ------------------------------------------------------------ text → questions, and back */
    function texHtml(s) {
      s = String(s || '').replace(/\r/g, '').replace(/^\s+|\s+$/g, '');
      var out = '', last = 0, re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)/g, m;
      var text = function (t) {   // a vector pasted from Word (u⃗, (AB)⃗) becomes TeX: assets/vec-arrows.js
        var parts = window.lmArrows ? window.lmArrows.split(t) : [t];
        return parts.map(function (x, i) { return i % 2 ? '<span class="tex">' + esc(x) + '</span>' : esc(x).replace(/\n/g, '<br>'); }).join('');
      };
      while ((m = re.exec(s))) {
        out += text(s.slice(last, m.index));
        var disp = m[1] != null || m[2] != null, tex = m[1] || m[2] || m[3] || m[4];
        out += '<span class="tex"' + (disp ? ' data-d' : '') + '>' + esc(tex.trim()) + '</span>';
        last = re.lastIndex;
      }
      return out + text(s.slice(last));
    }
    function htmlText(h) {
      var t = d.createElement('template'); t.innerHTML = String(h || '').replace(/<br\s*\/?>/gi, '\n');
      $$('.tex', t.content).forEach(function (s) { s.replaceWith(s.hasAttribute('data-d') ? '$$' + s.textContent + '$$' : '$' + s.textContent + '$'); });
      return (t.content.textContent || '').replace(/[ \t]+\n/g, '\n').trim();
    }
    function cols(opts) { var m = Math.max.apply(null, opts.map(function (o) { return htmlText(o).length; })); return m <= 14 ? 4 : m <= 32 ? 2 : 1; }
    var HEAD = /^[ \t]*\**[ \t]*(?:Câu|Cau|Question|Bài|Q)[ \t]*(\d{1,3})[ \t]*(\([^)\n]*\))?[ \t]*[.:)]?/gim;
    function parsePaper(text) {
      text = String(text || '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ');
      var heads = [], m, problems = [], items = [];
      HEAD.lastIndex = 0;
      while ((m = HEAD.exec(text))) heads.push({ at: m.index, end: HEAD.lastIndex, n: +m[1], paren: m[2] || '' });
      if (!heads.length) return { items: [], problems: [O.errs.empty] };
      heads.forEach(function (h, j) {
        var body = text.slice(h.end, j + 1 < heads.length ? heads[j + 1].at : text.length), n = j + 1;
        var q = [], opts = [], sts = [], key = null, ex = [], p = null, star = null, state = 'q';
        var pm = /([\d]+(?:[.,]\d+)?)\s*(?:điểm|đ|points?|pts?|marks?)\b/i.exec(h.paren);
        if (pm) p = Number(pm[1].replace(',', '.'));
        body.split('\n').forEach(function (line) {
          var x;
          if (state === 'ex') { ex.push(line); return; }
          if ((x = /^\s*(?:Lời giải|Loi giai|Hướng dẫn(?: chấm| giải)?|Huong dan|Giải|Solution|Explanation|Marking guide)\s*[:.]\s?(.*)$/i.exec(line))) { state = 'ex'; ex.push(x[1]); return; }
          if ((x = /^\s*(?:Đáp án|Dap an|Đáp số|Answer|Key)\s*[:.]\s*(.*)$/i.exec(line))) { key = x[1].trim(); state = 'key'; return; }
          if ((x = /^\s*(?:Điểm|Diem|Points?)\s*[:.]\s*([\d]+(?:[.,]\d+)?)/i.exec(line))) { p = Number(x[1].replace(',', '.')); return; }
          var t = line.trim();
          if (/^\*?\s*[A-D]\s*[.)]\s/.test(t + ' ') && opts.length < 4 && 'ABCD'.charAt(opts.length) === t.replace(/^\*\s*/, '').charAt(0).toUpperCase() && !sts.length) {
            // one or several options on this line, in order A, B, C, D
            var rest = t, want = opts.length;
            while (rest && want < 4) {
              var lead = new RegExp('^(\\*?)\\s*' + 'ABCD'.charAt(want) + '\\s*[.)]\\s*', 'i'), lm = lead.exec(rest);
              if (!lm) break;
              rest = rest.slice(lm[0].length);
              var nx = want < 3 ? new RegExp('\\s(\\*?\\s*' + 'ABCD'.charAt(want + 1) + '\\s*[.)]\\s)', 'i').exec(rest + ' ') : null;
              var part = nx ? rest.slice(0, nx.index) : rest;
              if (lm[1]) star = 'ABCD'.charAt(want);
              opts.push(part.trim()); rest = nx ? rest.slice(nx.index + 1) : ''; want++;
            }
            state = 'opt'; return;
          }
          if ((x = /^\s*([a-d])\s*[).]\s+(.*)$/.exec(line)) && 'abcd'.charAt(sts.length) === x[1] && !opts.length) { sts.push(x[2]); state = 'st'; return; }
          if (state === 'opt' && t && opts.length) { opts[opts.length - 1] += '\n' + t; return; }
          if (state === 'st' && t && sts.length) { sts[sts.length - 1] += '\n' + t; return; }
          if (state === 'key' && t) { key += ' ' + t; return; }
          q.push(line);
        });
        var it = { q: texHtml(q.join('\n')), e: texHtml(ex.join('\n')) };
        if (!htmlText(it.q)) problems.push(O.errs.noQ(n));
        if (opts.length) {
          it.y = 'mc'; it.o = opts.map(texHtml); it.c = cols(it.o);
          var k = key != null ? (/[A-D]/i.exec(key.replace(/^\W+/, '')) || [''])[0].toUpperCase() : star;
          if (opts.length < 4) problems.push(O.errs.fewOpts(n));
          else if (!k) problems.push(key == null ? O.errs.noKey(n) : O.errs.badMc(n));
          it.k = k || '';
        } else if (sts.length) {
          it.y = 'tf'; it.o = sts.map(texHtml);
          var v = key == null ? [] : (key.replace(/[a-d]\s*[).:]/g, ' ').toUpperCase().match(/ĐÚNG|DUNG|TRUE|SAI|FALSE|Đ|S|T|F|D/g) || []).map(function (w) { return /^(ĐÚNG|DUNG|TRUE|Đ|T|D)$/.test(w) ? 'T' : 'F'; });
          if (sts.length < 4) problems.push(O.errs.fewSt(n));
          else if (key == null) problems.push(O.errs.noKey(n));
          else if (v.length !== 4) problems.push(O.errs.badTf(n));
          it.k = v.join('');
        } else if (key != null && key !== '') {
          it.y = 'sa'; it.k = key.replace(/^\$|\$$/g, '').replace(/\.$/, '').trim();
          if (it.k.length > 40) problems.push(O.errs.saLong(n));
        } else {
          it.y = 'es'; it.p = p == null ? 1 : Math.round(p * 4) / 4;
          if (!(it.p >= 0.25 && it.p <= 10)) problems.push(O.errs.badP(n));
        }
        items.push(it);
      });
      if (items.length > 80) problems.push(O.errs.tooMany);
      var sorted = items.map(function (it, i) { return { it: it, i: i }; }).sort(function (a, b) { return PARTS.indexOf(a.it.y) - PARTS.indexOf(b.it.y) || a.i - b.i; });
      return { items: sorted.map(function (x) { return x.it; }), problems: problems, moved: sorted.some(function (x, i) { return x.i !== i; }) };
    }
    function paperText(items) {
      var word = vi ? 'Câu' : 'Question';
      return items.map(function (it, i) {
        var s = word + ' ' + (i + 1) + (it.y === 'es' ? ' (' + O.pts(it.p) + ')' : '') + '. ' + htmlText(it.q);
        if (it.y === 'mc') s += '\n' + it.o.map(function (o, k) { return 'ABCD'.charAt(k) + '. ' + htmlText(o); }).join('\n');
        if (it.y === 'tf') s += '\n' + it.o.map(function (o, k) { return 'abcd'.charAt(k) + ') ' + htmlText(o); }).join('\n');
        if (it.y === 'mc' || it.y === 'sa') s += '\n' + (vi ? 'Đáp án: ' : 'Answer: ') + it.k;
        if (it.y === 'tf') s += '\n' + (vi ? 'Đáp án: ' : 'Answer: ') + it.k.split('').map(function (c) { return c === 'T' ? O.ansT : O.ansF; }).join(' ');
        if (it.e) s += '\n' + (vi ? 'Lời giải: ' : 'Solution: ') + htmlText(it.e);
        return s;
      }).join('\n\n');
    }
    function previewHtml(items) {
      var last = '';
      return items.map(function (it, i) {
        var head = it.y !== last ? '<h3 class="own-part">' + O.kinds[it.y] + '</h3>' : ''; last = it.y;
        var body = '<div class="jn-stem"><b>' + (vi ? 'Câu ' : 'Question ') + (i + 1) + '.</b> ' + (it.y === 'es' ? '<span class="own-pts">(' + O.pts(it.p) + ')</span> ' : '') + K.safe(it.q) + '</div>';
        if (it.y === 'mc') body += '<div class="jn-opts c' + (it.c || 1) + '">' + it.o.map(function (o, k) { var L = 'ABCD'.charAt(k); return '<div class="jn-o' + (L === it.k ? ' ok' : '') + '"><b>' + L + '.</b> <span>' + K.safe(o) + '</span></div>'; }).join('') + '</div>';
        if (it.y === 'tf') body += '<div class="jn-opts c1">' + it.o.map(function (o, k) { var c = it.k.charAt(k); return '<div class="jn-o' + (c ? ' ok' : '') + '"><b>' + 'abcd'.charAt(k) + ')</b> <span>' + K.safe(o) + ' <i>(' + (c === 'T' ? O.ansT : c === 'F' ? O.ansF : '?') + ')</i></span></div>'; }).join('') + '</div>';
        if (it.y === 'sa') body += '<p class="jn-mine">' + O.key + ': <b>' + esc(it.k) + '</b></p>';
        if (it.e) body += '<details class="own-ex"><summary>' + (it.y === 'es' ? O.guide : O.expl) + '</summary><div class="jn-expl">' + K.safe(it.e) + '</div></details>';
        return head + '<section class="jn-q">' + body + '</section>';
      }).join('');
    }

    /* ------------------------------------------------------------ 2. my papers */
    function papersView() {
      app.innerHTML = K.top('<a href="#/">' + O.back + '</a> · ') + '<p>' + K.T.loading + '</p>';
      api('GET', '/v1/papers').then(function (r) {
        if (location.hash.indexOf('#/de-cua-toi') !== 0) return;
        var list = r.papers || [];
        app.innerHTML = K.top('<a href="#/">' + O.back + '</a> · ') + '<h2 class="cr-h">' + O.papersH + '</h2><p class="tool-mini">' + O.papersLead + '</p>' +
          '<p class="tool-actions"><a class="btn" href="#/de-cua-toi/moi">' + O.newPaper + '</a></p>' +
          (list.length ? '<ul class="own-list">' + list.map(function (p) {
            return '<li><a href="#/de-cua-toi/' + esc(p.id) + '"><b>' + esc(p.title) + '</b></a> <span class="tool-mini">' + O.nQ(p.n) + ' · ' + esc(K.fmtDT(p.updated_at, true)) + '</span></li>';
          }).join('') + '</ul>' : '<p>' + O.noPapers + '</p>');
      }).catch(function (e) { app.innerHTML = K.top('<a href="#/">' + O.back + '</a> · ') + '<p class="tool-msg">' + err(e) + '</p>'; });
    }
    function paperView(id) {
      var here = location.hash, isNew = id === 'moi';
      app.innerHTML = K.top('<a href="#/de-cua-toi">' + O.backPapers + '</a> · ') + '<p>' + K.T.loading + '</p>';
      Promise.all([isNew ? Promise.resolve(null) : api('GET', '/v1/papers/' + id), api('GET', '/v1/classes')]).then(function (res) {
        if (location.hash !== here) return;
        var p = res[0] && res[0].paper, classes = (res[1] && res[1].classes) || [];
        app.innerHTML = K.top('<a href="#/de-cua-toi">' + O.backPapers + '</a> · ') + '<section class="tool own-paper"><h2>' + (p ? esc(p.title) : O.newPaper) + '</h2>' +
          '<label class="cr-field">' + O.pTitle + '<input type="text" id="op-title" maxlength="120" value="' + esc(p ? p.title : O.pTitleV) + '"></label>' +
          '<details class="own-help"' + (p ? '' : ' open') + '><summary>' + O.pHelpH + '</summary><ul>' + O.pHelp.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<p><button type="button" class="tool-link" id="op-sample">' + O.sample + '</button></p></details>' +
          '<label class="cr-field">' + O.pText + '<textarea id="op-text" rows="14" spellcheck="false">' + esc(p ? paperText(p.items) : '') + '</textarea></label>' +
          '<div id="op-problems" aria-live="polite"></div>' +
          '<p class="tool-actions"><button type="button" class="btn" id="op-save">' + O.save + '</button></p>' + K.msgBox('op-msg') +
          '<div id="op-give"' + (p ? '' : ' hidden') + '><h3>' + O.give + '</h3>' + (classes.length ? '<p class="cr-chips">' + classes.map(function (c) { return '<a class="cr-chip" data-class="' + esc(c.id) + '" href="#">' + esc(c.name) + '</a>'; }).join('') + '</p>' : '<p class="tool-mini">' + O.noClass + '</p>') + '</div>' +
          '<h3 id="op-ph"></h3><div id="op-preview" class="own-preview"></div>' +
          (p ? '<details class="cr-dz"><summary>' + O.del + '</summary><p><button type="button" class="btn btn-outline cr-danger" id="op-del">' + O.del + '</button></p></details>' : '') + '</section>';
        var ta = $('#op-text'), parsed = null, pid = p ? p.id : null, tm = 0;
        var show = function () {
          parsed = parsePaper(ta.value);
          var box = $('#op-problems');
          box.innerHTML = ta.value.trim() && parsed.problems.length ? '<div class="own-problems"><p><b>' + O.fix + '</b></p><ul>' + parsed.problems.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '';
          $('#op-ph').textContent = parsed.items.length ? O.preview(parsed.items.length) : '';
          $('#op-preview').innerHTML = (parsed.moved ? '<p class="tool-mini">' + O.sorted + '</p>' : '') + previewHtml(parsed.items);
          K.drawMath($('#op-preview'));
        };
        ta.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(show, 350); $('#op-msg').textContent = ''; });
        $('#op-sample').addEventListener('click', function () { if (!ta.value.trim() || window.confirm(vi ? 'Thay nội dung đang có bằng đề mẫu?' : 'Replace what is there with the sample?')) { ta.value = O.sampleText; show(); ta.focus(); } });
        show();
        $('#op-save').addEventListener('click', function () {
          var btn = this, msg = $('#op-msg');
          show();
          if (!parsed.items.length || parsed.problems.length) { msg.textContent = parsed.problems[0] || O.errs.empty; ta.focus(); return; }
          K.busy(btn, true); msg.textContent = K.T.loading;
          var body = { title: $('#op-title').value, lang: vi ? 'vi' : 'en', items: parsed.items };
          (pid ? api('PUT', '/v1/papers/' + pid, body) : api('POST', '/v1/papers', body)).then(function (r) {
            K.busy(btn, false); msg.textContent = O.saved;
            if (!pid) { pid = r.paper.id; history.replaceState(null, '', '#/de-cua-toi/' + pid); here = location.hash; }
            $('#op-give').hidden = false;
          }).catch(function (e) { K.busy(btn, false); msg.textContent = err(e); });
        });
        $$('[data-class]').forEach(function (a) {
          a.addEventListener('click', function (e) { e.preventDefault(); if (pid) K.go('#/lop/' + a.getAttribute('data-class') + '/giao/de/' + pid); });
        });
        var del = $('#op-del');
        if (del) del.addEventListener('click', function () {
          if (window.confirm(O.sureDel(p.title))) api('DELETE', '/v1/papers/' + pid).then(function () { K.go('#/de-cua-toi'); }).catch(function (e) { $('#op-msg').textContent = err(e); });
        });
      }).catch(function (e) { app.innerHTML = K.top('<a href="#/de-cua-toi">' + O.backPapers + '</a> · ') + '<p class="tool-msg">' + err(e) + '</p>'; });
    }

    /* the "questions from" choice on the new-assignment form (classroom.js newHwView) */
    function source(paperId) {
      var papers = null, chosen = null;
      var html = '<div class="cr-field own-src"><span>' + O.src + '</span><span class="cr-chips">' +
        '<label class="cr-chip' + (paperId ? '' : ' on') + '"><input type="radio" name="nw-src" value="bank"' + (paperId ? '' : ' checked') + '> ' + O.srcBank + '</label>' +
        '<label class="cr-chip' + (paperId ? ' on' : '') + '"><input type="radio" name="nw-src" value="mine"' + (paperId ? ' checked' : '') + '> ' + O.srcMine + '</label></span></div>' +
        '<div id="nw-mine"' + (paperId ? '' : ' hidden') + '><label class="cr-field">' + O.srcMine + '<select id="nw-paper"><option value="">' + O.pickPaper + '</option></select></label>' +
        '<p class="tool-mini" id="nw-pinfo"></p><p class="tool-mini"><a href="#/de-cua-toi/moi">' + O.newPaper + '</a></p></div>';
      function mine() { var r = $('input[name="nw-src"]:checked'); return !!(r && r.value === 'mine'); }
      function info() {
        var box = $('#nw-pinfo'); if (!box) return;
        var p = chosen, es = p ? p.items.filter(function (it) { return it.y === 'es'; }).length : 0;
        box.textContent = p ? O.paperIs(p.items.length, es) : papers && !papers.length ? O.noPaperYet : '';
      }
      function bind(changed) {
        var sel = $('#nw-paper'), load = function () {
          if (papers) return;
          papers = [];
          api('GET', '/v1/papers').then(function (r) {
            papers = r.papers || [];
            sel.innerHTML = '<option value="">' + O.pickPaper + '</option>' + papers.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === paperId ? ' selected' : '') + '>' + esc(p.title) + ' (' + O.nQ(p.n) + ')</option>'; }).join('');
            info(); if (sel.value) pick();
          }).catch(function () { papers = null; });
        };
        var pick = function () {
          chosen = null; info(); changed();
          var id = sel.value; if (!id) return;
          api('GET', '/v1/papers/' + id).then(function (r) { if (sel.value === id) { chosen = r.paper; info(); changed(); } }).catch(function () {});
        };
        $$('input[name="nw-src"]').forEach(function (r) {
          r.addEventListener('change', function () {
            $$('.own-src .cr-chip').forEach(function (c) { c.classList.toggle('on', c.querySelector('input').checked); });
            $('#nw-mine').hidden = !mine(); $('#nw-bankbox').hidden = mine();
            if (mine()) load();
            changed();
          });
        });
        sel.addEventListener('change', pick);
        $('#nw-bankbox').hidden = mine();
        if (mine()) load();
      }
      return {
        html: html, bind: bind, mine: mine, select: function () { return $('#nw-paper'); },
        paper: function () { return chosen; },
        title: function () { return chosen ? chosen.title : ''; },
        minutes: function (minutesOf) { return chosen ? Math.round(chosen.items.reduce(function (s, it) { return s + (it.y === 'es' ? 5 * it.p : minutesOf(it)); }, 0)) : 0; }
      };
    }

    /* ------------------------------------------------------------ 1. follow-up for each student */
    function wrongOf(it, i, x) {
      if (it.y === 'es') return false;
      return K.pts(it, x.answers[i]) < MAXP[it.y] - 1e-9;
    }
    function followUp(code) {
      var here = location.hash;
      app.innerHTML = K.top('<a href="#/bai/' + esc(code) + '">' + O.backHw + '</a> · ') + '<p>' + K.T.loading + '</p>';
      api('GET', '/v1/assignments/' + code).then(function (r) {
        var a = r.assignment;
        var bankP = a.bank ? fetch(K.BANK + a.bank + '.json').then(function (x) { return x.ok ? x.json() : null; }).catch(function () { return null; }) : Promise.resolve(null);
        return bankP.then(function (bank) { if (location.hash === here) drawFollowUp(r, bank); });
      }).catch(function (e) { app.innerHTML = K.top('<a href="#/bai/' + esc(code) + '">' + O.backHw + '</a> · ') + '<p class="tool-msg">' + err(e) + '</p>'; });
    }
    function drawFollowUp(r, bank) {
      var a = r.assignment, items = r.items, code = a.code, back = K.top('<a href="#/bai/' + esc(code) + '">' + O.backHw + '</a> · ');
      var by = {}; r.attempts.forEach(function (x) { by[x.student_id] = x; });
      var done = r.students.filter(function (s) { return s.active && by[s.id] && by[s.id].submitted_at; });
      if (a.own || r.per) { app.innerHTML = back + '<h2 class="cr-h">' + O.fuH + '</h2><p>' + O.fuOwnAgain + '</p>'; return; }
      if (!done.length) { app.innerHTML = back + '<h2 class="cr-h">' + O.fuH + '</h2><p>' + O.fuNone + '</p>'; return; }
      // where each question of the assignment sits in the bank: lesson and level
      var byQ = {}, lessonOf = {};
      if (bank) {
        bank.items.forEach(function (b) { byQ[b.q] = b; });
        bank.chapters.forEach(function (ch, ci) { ch.lessons.forEach(function (l) { lessonOf[l.i] = { t: l.t, ch: ci }; }); });
      }
      var src = items.map(function (it) { return byQ[it.q] || null; });
      var ownLessons = {}; src.forEach(function (b) { if (b) ownLessons[b.l] = 1; });
      var hasEs = items.some(function (it) { return it.y === 'es'; });
      var html = back + '<section class="tool own-fu"><h2>' + O.fuH + ' · ' + esc(a.title) + '</h2><p class="tool-mini">' + O.fuLead + '</p>' +
        (bank ? '' : '<p class="tool-mini">' + O.fuNoBank + '</p>') + (hasEs ? '<p class="tool-mini">' + O.fuWritten + '</p>' : '') +
        '<fieldset class="tool-set cr-step"><legend>' + O.fuCount + '</legend><p class="cr-chips">' + [3, 5, 8].map(function (n) { return '<button type="button" class="cr-chip' + (n === 5 ? ' on' : '') + '" data-n="' + n + '">' + n + '</button>'; }).join('') + '</p></fieldset>' +
        '<fieldset class="tool-set cr-step"><legend>' + O.fuWhen + '</legend><p class="cr-chips">' + O.fuWhenO.map(function (t, i) { return '<button type="button" class="cr-chip' + (i === 0 ? ' on' : '') + '" data-w="' + i + '">' + t + '</button>'; }).join('') + '</p><p class="tool-mini" id="fu-due"></p></fieldset>' +
        '<h3>' + O.fuList + '</h3><p class="tool-mini" id="fu-pool"></p><div id="fu-list"></div>' +
        '<p class="tool-actions"><button type="button" class="btn" id="fu-go">' + O.fuGo + '</button></p>' + K.msgBox('fu-msg') + '</section>';
      app.innerHTML = html;
      var per = 5, when = 0, plan = null;
      var sunday = (7 - new Date().getDay()) % 7 || 7;
      var due = function () { return [K.at(21, 0, 1), K.at(21, 0, sunday), K.at(21, 0, 7)][when]; };
      function build() {
        var pool = [], key = {}, sets = {}, rows = [], miss = items.map(function () { return 0; });
        var add = function (it) {
          var k = it.q + '|' + (it.k || '');
          if (key[k] == null) { if (pool.length >= 80) return -1; key[k] = pool.length; pool.push(it); }
          return key[k];
        };
        var asItem = function (b) { var o = { y: b.y, q: b.q, k: b.k, e: b.e || '', lt: lessonOf[b.l] ? lessonOf[b.l].t : '' }; if (b.o) o.o = b.o; if (b.c) o.c = b.c; if (b.x) o.x = 1; if (b.v) o.v = b.v; return o; };
        var used = {}; items.forEach(function (it) { used[it.q] = 1; });
        // a question like this one: same lesson and kind, same level if there is one, not one the student has just done
        var like = function (i, taken) {
          var b = src[i], it = items[i];
          if (!b) return { it: it, same: true };
          var lv = lvOf(b), cands = bank.items.filter(function (c) { return c.l === b.l && c.y === b.y && !used[c.q] && !taken[c.q]; });
          var best = cands.filter(function (c) { return lvOf(c) === lv; });
          var list = best.length ? best : cands;
          if (!list.length) return { it: it, same: true };
          var inPool = list.filter(function (c) { return key[c.q + '|' + c.k] != null; });
          var pickFrom = pool.length >= 60 && inPool.length ? inPool : list;
          return { it: asItem(pickFrom[Math.floor(Math.random() * pickFrom.length)]) };
        };
        var harder = function (taken, n) {
          if (!bank) return [];
          var c = K.shuffle(bank.items.filter(function (b) { return ownLessons[b.l] && (b.y === 'mc' || b.y === 'sa' || b.y === 'tf') && !used[b.q] && !taken[b.q] && LVS.indexOf(lvOf(b)) >= 2; }));
          return c.slice(0, n).map(asItem);
        };
        var setFor = function (wrong) {
          var taken = {}, out = [], kinds = { like: 0, same: 0, hard: 0 };
          // go round the wrong questions until the set is full, one new question for each
          for (var round = 0; out.length < per && round < 3; round++) {
            wrong.forEach(function (i) {
              if (out.length >= per) return;
              var pk = like(i, taken); if (pk.same && round > 0) return;
              var at = add(pk.it); if (at < 0 || out.indexOf(at) >= 0) return;
              taken[pk.it.q] = 1; out.push(at); kinds[pk.same ? 'same' : 'like']++;
            });
          }
          if (!wrong.length || out.length < Math.min(per, 2)) harder(taken, per - out.length).forEach(function (it) { var at = add(it); if (at >= 0 && out.indexOf(at) < 0) { out.push(at); kinds.hard++; } });
          return { set: out, kinds: kinds };
        };
        done.forEach(function (s) {
          var x = by[s.id], ord = x.ord || items.map(function (_, i) { return i; });
          var wrong = ord.filter(function (i) { return wrongOf(items[i], i, x); });
          wrong.forEach(function (i) { miss[i]++; });
          var f = setFor(wrong);
          if (f.set.length) sets[s.id] = f.set;
          rows.push({ s: s, wrong: wrong.length, f: f });
        });
        var top = items.map(function (_, i) { return i; }).filter(function (i) { return miss[i] > 0; }).sort(function (p, q) { return miss[q] - miss[p]; });
        var rest = setFor(top);
        if (!rest.set.length) rest = setFor(items.map(function (_, i) { return i; }).filter(function (i) { return items[i].y !== 'es'; }));
        sets['*'] = rest.set;
        return { pool: pool, sets: sets, rows: rows, rest: rest, others: r.students.filter(function (s) { return s.active && !(by[s.id] && by[s.id].submitted_at); }).length };
      }
      var what = function (k) { var a = []; if (k.like) a.push(k.like + ' ' + O.fuLike); if (k.same) a.push(k.same + ' ' + O.fuSame); if (k.hard) a.push(k.hard + ' ' + O.fuHarder); return a.join(', '); };
      var qLine = function (it) { var lv = lvOf(it); return '<li><span class="k-' + it.y + '">' + O.kinds[it.y] + '</span> ' + (it.lt ? esc(it.lt) : '') + (lv ? ' · ' + O.lv[lv] : '') + '<div class="own-qprev">' + K.safe(it.q) + '</div></li>'; };
      function draw() {
        plan = build();
        $('#fu-due').textContent = K.fmtDT(due(), true);
        $('#fu-pool').textContent = O.fuPool(plan.pool.length);
        $('#fu-list').innerHTML = '<ul class="own-sets">' + plan.rows.map(function (w) {
          return '<li><details><summary><b>' + esc(w.s.name) + '</b> · ' + O.fuWrong(w.wrong) + ' → ' + O.fuGets(w.f.set.length) + ' <span class="tool-mini">(' + what(w.f.kinds) + ')</span></summary><ol>' + w.f.set.map(function (i) { return qLine(plan.pool[i]); }).join('') + '</ol></details></li>';
        }).join('') + (plan.others ? '<li><details><summary><b>' + O.fuRest + ' (' + plan.others + ')</b> → ' + O.fuGets(plan.rest.set.length) + ' <span class="tool-mini">(' + O.fuRestNote + ')</span></summary><ol>' + plan.rest.set.map(function (i) { return qLine(plan.pool[i]); }).join('') + '</ol></details></li>' : '') + '</ul>';
        $$('#fu-list details').forEach(function (dt) { dt.addEventListener('toggle', function () { if (dt.open) K.drawMath(dt); }); });
      }
      $$('[data-n]').forEach(function (b) { b.addEventListener('click', function () { per = +b.getAttribute('data-n'); $$('[data-n]').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }); });
      $$('[data-w]').forEach(function (b) { b.addEventListener('click', function () { when = +b.getAttribute('data-w'); $$('[data-w]').forEach(function (x) { x.classList.toggle('on', x === b); }); $('#fu-due').textContent = K.fmtDT(due(), true); }); });
      draw();
      $('#fu-go').addEventListener('click', function () {
        var btn = this, msg = $('#fu-msg');
        if (!plan.pool.length || !plan.sets['*'] || !plan.sets['*'].length) { msg.textContent = O.fuNone; return; }
        K.busy(btn, true); msg.textContent = K.T.loading;
        api('POST', '/v1/assignments', {
          class_id: a.class_id, title: O.fuTitle(a.title).slice(0, 120), lang: a.lang, bank: a.bank || '', mode: 'home',
          open_at: Date.now(), close_at: due(), duration_min: 0, require_pin: a.require_pin, show_key: 'submit', shuffle: true, track_away: false,
          items: plan.pool, per: plan.sets
        }).then(function (x) { location.hash = '#/bai/' + x.assignment.code + '/gui'; })
          .catch(function (e) { K.busy(btn, false); msg.textContent = err(e); });
      });
    }

    /* ------------------------------------------------------------ 3. marking written answers */
    var urls = {};
    function photo(code, id) {
      if (urls[id]) return Promise.resolve(urls[id]);
      return fetch(K.API + '/v1/assignments/' + code + '/photo/' + id, { headers: { Authorization: 'Bearer ' + K.token() }, cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('photo'); return r.blob(); })
        .then(function (b) { urls[id] = URL.createObjectURL(b); return urls[id]; });
    }
    function waitingOf(r) {
      var n = 0;
      r.attempts.forEach(function (x) { if (x.submitted_at && x.wait) n += x.wait; });
      return n;
    }
    function grade(code) {
      var here = location.hash, only = true, qi = -1, data = null;
      var back = function () { return K.top('<a href="#/bai/' + esc(code) + '">' + O.backHw + '</a> · '); };
      app.innerHTML = back() + '<p>' + K.T.loading + '</p>';
      var load = function () {
        return api('GET', '/v1/assignments/' + code).then(function (r) { if (location.hash === here) { data = r; draw(); } })
          .catch(function (e) { app.innerHTML = back() + '<p class="tool-msg">' + err(e) + '</p>'; });
      };
      function draw() {
        var r = data, items = r.items, es = items.map(function (it, i) { return it.y === 'es' ? i : -1; }).filter(function (i) { return i >= 0; });
        if (qi < 0 || es.indexOf(qi) < 0) qi = es[0];
        var by = {}; r.attempts.forEach(function (x) { by[x.student_id] = x; });
        var it = items[qi];
        var rows = r.students.filter(function (s) { var x = by[s.id]; return x && x.started_at && (!x.ord || x.ord.indexOf(qi) >= 0); }).map(function (s) {
          var x = by[s.id], g = x.essay && x.essay[qi], ph = (x.photos || []).filter(function (p) { return p.i === qi; });
          return { s: s, x: x, g: g, ph: ph, wait: !!x.submitted_at && ph.length && !(g && typeof g.p === 'number') };
        });
        var waitN = rows.filter(function (w) { return w.wait; }).length;
        var shown = only ? rows.filter(function (w) { return w.wait; }) : rows;
        app.innerHTML = back() + '<h2 class="cr-h">' + O.gradeH + ' · ' + esc(r.assignment.title) + '</h2><p class="tool-mini">' + O.gradeLead + '</p>' +
          (r.photos_on ? '' : '<p class="hw-flag">' + O.photosOff + '</p>') +
          (es.length > 1 ? '<p class="cr-chips">' + es.map(function (i) { return '<button type="button" class="cr-chip' + (i === qi ? ' on' : '') + '" data-q="' + i + '">' + (vi ? 'Câu ' : 'Q') + (i + 1) + '</button>'; }).join('') + '</p>' : '') +
          '<section class="jn-q own-gq"><div class="jn-stem"><b>' + (vi ? 'Câu ' : 'Question ') + (qi + 1) + '.</b> <span class="own-pts">(' + O.pts(it.p) + ')</span> ' + K.safe(it.q) + '</div>' +
          (it.e ? '<details class="own-ex"><summary>' + O.guide + '</summary><div class="jn-expl">' + K.safe(it.e) + '</div></details>' : '') + '</section>' +
          '<p class="cr-bar2"><label class="tool-check"><input type="checkbox" id="og-only"' + (only ? ' checked' : '') + '> ' + O.onlyWait + ' (' + waitN + ')</label> <button type="button" class="btn btn-outline" id="og-rf">↻ ' + K.T.refresh + '</button></p>' +
          (!rows.length ? '<p>' + O.noneYet + '</p>' : !shown.length ? '<p class="cr-saved">' + O.allDone + '</p>' : '') +
          '<div id="og-list">' + shown.map(function (w) {
            var st = !w.x.submitted_at ? O.working : w.g && typeof w.g.p === 'number' ? O.marked(w.g.p, it.p) : w.ph.length ? O.waiting : O.noPhoto;
            return '<section class="tool own-card" data-id="' + esc(w.s.id) + '"><h3>' + w.s.no + '. ' + esc(w.s.name) + ' <small class="own-st">' + esc(st) + '</small></h3>' +
              (w.ph.length ? '<div class="own-photos">' + w.ph.map(function (p) { return '<div class="own-ph" data-ph="' + esc(p.id) + '"><p class="tool-mini">' + K.T.loading + '</p></div>'; }).join('') + '</div>' : '<p class="tool-mini">' + O.noPhoto + '</p>') +
              '<div class="own-mark"><label class="cr-field cr-inline">' + O.pointsL + ' <input type="number" class="og-p" min="0" max="' + it.p + '" step="0.25" inputmode="decimal" value="' + (w.g && typeof w.g.p === 'number' ? w.g.p : '') + '"> <span class="tool-mini">' + O.of(it.p) + '</span></label>' +
              '<span class="cr-chips">' + [0, 0.25, 0.5, 0.75, 1].map(function (f) { var v = Math.round(it.p * f * 4) / 4; return '<button type="button" class="cr-chip og-q" data-v="' + v + '">' + K.fmt(v) + '</button>'; }).filter(function (h, i, arr) { return arr.indexOf(h) === i; }).join('') + '</span>' +
              '<label class="cr-field">' + O.comment + '<textarea class="og-c" rows="2" maxlength="500" placeholder="' + esc(O.commentPh) + '">' + esc(w.g && w.g.c || '') + '</textarea></label>' +
              '<p class="tool-actions"><button type="button" class="btn og-save">' + O.saveMark + '</button>' + (w.g ? ' <button type="button" class="btn btn-outline og-clear">' + O.clearMark + '</button>' : '') + ' <span class="og-msg tool-msg" aria-live="polite"></span></p></div></section>';
          }).join('') + '</div>';
        K.drawMath(app);
        var inks = {};
        shown.forEach(function (w) {
          var card = $('.own-card[data-id="' + w.s.id + '"]');
          w.ph.forEach(function (p, k) {
            var slot = $('[data-ph="' + p.id + '"]', card);
            photo(code, p.id).then(function (u) {
              if (!slot.isConnected) return;
              var ed = window.lmInk.editor({ src: u, strokes: p.ink || [], alt: w.s.name + ' · ' + O.photoN(k + 1), labels: O.pen, change: function () { inks[p.id] = ed.strokes(); } });
              slot.innerHTML = ''; slot.appendChild(ed.el);
            }, function () { slot.innerHTML = '<p class="tool-msg">' + O.photoErr + '</p>'; });
          });
          $$('.og-q', card).forEach(function (b) { b.addEventListener('click', function () { $('.og-p', card).value = b.getAttribute('data-v'); $$('.og-q', card).forEach(function (x) { x.classList.toggle('on', x === b); }); }); });
          var send = function (p, btn) {
            var msg = $('.og-msg', card), ink = {};
            w.ph.forEach(function (ph) { if (inks[ph.id]) ink[ph.id] = inks[ph.id]; });
            K.busy(btn, true); msg.textContent = K.T.loading;
            api('PUT', '/v1/assignments/' + code + '/essay', { student_id: w.s.id, i: qi, p: p, c: $('.og-c', card).value, ink: ink }).then(function (res) {
              K.busy(btn, false); msg.textContent = O.savedMark;
              w.x.essay = res.essay; w.x.wait = res.wait; w.x.score = res.score; w.x.max = res.max;
              w.ph.forEach(function (ph) { if (inks[ph.id]) ph.ink = inks[ph.id]; });
              $('.own-st', card).textContent = p == null ? (w.ph.length ? O.waiting : O.noPhoto) : O.marked(p, it.p);
              // the next student still waiting
              var next = card.nextElementSibling;
              while (next && only && !/\S/.test(next.textContent)) next = next.nextElementSibling;
              if (next && p != null) { next.scrollIntoView({ block: 'start', behavior: 'smooth' }); var f = $('.og-p', next); if (f) f.focus({ preventScroll: true }); }
            }).catch(function (e) { K.busy(btn, false); msg.textContent = err(e); });
          };
          $('.og-save', card).addEventListener('click', function () {
            var v = $('.og-p', card).value.replace(',', '.'), p = Number(v);
            if (v === '' || !(p >= 0 && p <= it.p) || Math.abs(p * 4 - Math.round(p * 4)) > 1e-9) { $('.og-msg', card).textContent = O.badPoints; $('.og-p', card).focus(); return; }
            send(p, this);
          });
          var cl = $('.og-clear', card); if (cl) cl.addEventListener('click', function () { $('.og-p', card).value = ''; send(null, this); });
        });
        $('#og-only').addEventListener('change', function () { only = this.checked; draw(); });
        $('#og-rf').addEventListener('click', load);
        $$('[data-q]').forEach(function (b) { b.addEventListener('click', function () { qi = +b.getAttribute('data-q'); draw(); }); });
      }
      load();
    }

    return {
      route: function (h) {
        if (h[0] === 'de-cua-toi') { if (h[1]) paperView(h[1]); else papersView(); return true; }
        if (h[0] === 'bai' && h[1] && h[2] === 'chua') { followUp(h[1]); return true; }
        if (h[0] === 'bai' && h[1] && h[2] === 'cham') { grade(h[1]); return true; }
        return false;
      },
      O: O, source: source, waitingOf: waitingOf, maxOf: maxOf, parsePaper: parsePaper, paperText: paperText
    };
  };
})();
