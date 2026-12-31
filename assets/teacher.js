/*
 * Lemonmath, teachers' corner (also loaded on "My classes", where window.lmTestBuilder picks the questions of an assignment):
 *   1. test builder: pick lessons, how many questions of each kind and how many versions; the test and its answer key appear as
 *      A4 pages, exactly as their PDF, to download or print (assets/paper.js);
 *   2. class scores: paste a list of names and scores; get the statistics and a short comment for every student.
 * Everything runs in the browser. Nothing is sent anywhere.
 */
(function () {
  'use strict';
  var d = document, vi = d.documentElement.lang === 'vi';
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(x, n) { var t = (Math.round(x * Math.pow(10, n == null ? 2 : n)) / Math.pow(10, n == null ? 2 : n)).toString(); return vi ? t.replace('.', ',') : t; }
  function drawMath(root, inline) {   // inline: a display formula is drawn in the line (the compact question list)
    if (!window.katex) return;
    $$('.tex', root).forEach(function (s) {
      try { window.katex.render(s.textContent, s, { displayMode: !inline && s.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' }); s.classList.remove('tex'); } catch (e) {}
    });
  }
  var T = vi ? {
    tqH: 'Tạo đề kiểm tra linh hoạt',
    grade: 'Lớp hoặc kì thi', pick: 'Chọn…', lessons: 'Chọn bài học', all: 'Chọn tất cả', none: 'Bỏ chọn', count: 'Số câu hỏi', mc: 'Phần I. Nhiều lựa chọn', tf: 'Phần II. Đúng sai', sa: 'Phần III. Trả lời ngắn',
    have: 'có', codes: 'Số mã đề', shufQ: 'Đảo thứ tự câu hỏi trong từng phần', shuf: 'Đảo thứ tự các phương án A, B, C, D', expl: 'In kèm lời giải và giữ nguyên thứ tự phương án trên bản in',
    sameOrder: function (n, c) { return 'Với số câu và các ô đảo đang chọn, ' + c + ' mã đề ' + (n === 1 ? 'có thứ tự giống hệt nhau.' : 'chỉ có ' + n + ' thứ tự khác nhau.'); },
    title: 'Tên bài kiểm tra', titleV: 'BÀI KIỂM TRA', sub: 'Dòng phụ (môn, lớp, thời gian)', subV: function (g) { return g + ' · Thời gian làm bài: 45 phút'; },
    make: 'Tạo đề', again: 'Đổi câu khác', needLesson: 'Thầy cô hãy chọn ít nhất một bài học.', needCount: 'Hãy nhập số câu cho ít nhất một phần.', loading: 'Đang tải câu hỏi…', loadErr: 'Chưa tải được ngân hàng câu hỏi. Thầy cô kiểm tra mạng rồi thử lại.',
    short: function (k, w, h) { return k + ': chỉ có ' + h + ' câu trong các bài đã chọn (cần ' + w + '), đề sẽ dùng cả ' + h + ' câu.'; },
    code: 'Mã đề', name: 'Họ và tên', cls: 'Lớp', q: 'Câu', T: 'Đúng', F: 'Sai', ans: 'Đáp số', key: 'ĐÁP ÁN', keyOf: 'Đáp án mã đề', from: 'Nguồn câu hỏi', parts: ['PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn', 'PHẦN II. Câu trắc nghiệm đúng sai', 'PHẦN III. Câu trắc nghiệm trả lời ngắn'],
    partNote: ['Mỗi câu hỏi chỉ chọn một phương án.', 'Trong mỗi ý a), b), c), d) ở mỗi câu, chọn đúng hoặc sai.', 'Viết đáp số vào chỗ trống.'], ready: function (n, c) { return 'Đã tạo ' + c + ' mã đề, mỗi mã ' + n + ' câu. Các trang của đề ở ngay dưới, đúng như file PDF: tải PDF về hoặc in.'; }, keyLbl: 'Đáp án',
    scH: 'Phân tích điểm của lớp', scLead: 'Dán danh sách điểm vào ô dưới đây, mỗi học sinh một dòng (tên rồi đến điểm, hoặc chỉ điểm). Điểm chỉ được tính ngay trên máy của thầy cô.',
    scPh: 'Nguyễn Văn An 7,5\nTrần Thị Bình 4\nLê Minh Châu 9,25', max: 'Thang điểm', run: 'Phân tích', none2: 'Chưa đọc được điểm nào. Mỗi dòng cần kết thúc bằng một con số.',
    n: 'Sĩ số', mean: 'Điểm trung bình', med: 'Trung vị', hi: 'Cao nhất', lo: 'Thấp nhất', pass: 'Từ 5 trở lên', good: 'Từ 8 trở lên', dist: 'Phân bố theo mức', notes: 'Gợi ý cho thầy cô', each: 'Nhận xét gửi phụ huynh từng học sinh', copy: 'Sao chép tất cả nhận xét', copied: 'Đã sao chép', student: 'Học sinh', pts: 'điểm', outOf: 'quy ra thang 10',

    mxOn: 'Chia số câu theo mức độ (ma trận Nhận biết – Thông hiểu – Vận dụng – Vận dụng cao)', mxAny: 'Mức bất kì', lvN: { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' },
    mxHint: 'Mỗi ô là số câu cần lấy ở mức đó; số nhỏ bên dưới là số câu đang có trong các bài đã chọn. Câu đúng sai xếp theo ý khó nhất trong 4 ý. Tổng của mỗi hàng tự điền vào ô Số câu hỏi ở trên.',
    mxShort: function (k, lv, w, h) { return k + ', ' + lv + ': chỉ có ' + h + ' câu (cần ' + w + ').'; }, mxLine: 'Ma trận', lvOf: 'mức'
  } : {
    tqH: 'Build a test your way',
    grade: 'Grade or exam', pick: 'Choose…', lessons: 'Choose lessons', all: 'Select all', none: 'Clear', count: 'Number of questions', mc: 'Part I. Multiple choice', tf: 'Part II. True or false', sa: 'Part III. Short answer',
    have: 'available', codes: 'Versions', shufQ: 'Shuffle questions within each section', shuf: 'Shuffle options A, B, C, D', expl: 'Print explanations and keep the original option order in print',
    sameOrder: function (n, c) { return 'With these questions and shuffle settings, the ' + c + ' versions ' + (n === 1 ? 'are all in the same order.' : 'have only ' + n + ' different orders.'); },
    title: 'Test title', titleV: 'MATHS TEST', sub: 'Subtitle (subject, class, time)', subV: function (g) { return g + ' · Time allowed: 45 minutes'; },
    make: 'Build the test', again: 'Pick different questions', needLesson: 'Please choose at least one lesson.', needCount: 'Enter a number of questions for at least one part.', loading: 'Loading questions…', loadErr: 'The question bank could not be loaded. Check your connection and try again.',
    short: function (k, w, h) { return k + ': only ' + h + ' questions in the chosen lessons (you asked for ' + w + '), so all ' + h + ' are used.'; },
    code: 'Version', name: 'Name', cls: 'Class', q: 'Question', T: 'True', F: 'False', ans: 'Answer', key: 'ANSWER KEY', keyOf: 'Answers, version', from: 'Questions from', parts: ['PART I. Multiple choice', 'PART II. True or false', 'PART III. Short answer'],
    partNote: ['Choose one option for each question.', 'For each statement a), b), c), d), decide whether it is true or false.', 'Write your answer in the space.'], ready: function (n, c) { return c + (c === 1 ? ' version' : ' versions') + ' built, ' + n + ' questions each. The pages are just below, exactly as in the PDF: download the PDF or print.'; }, keyLbl: 'Answers',
    scH: 'Analyse class scores', scLead: 'Paste the scores below, one student per line (name then score, or just the score). The scores are processed on your device only.',
    scPh: 'Anna Nguyen 7.5\nBinh Tran 4\nChau Le 9.25', max: 'Maximum score', run: 'Analyse', none2: 'No scores could be read. Each line should end with a number.',
    n: 'Students', mean: 'Mean', med: 'Median', hi: 'Highest', lo: 'Lowest', pass: '5 or above', good: '8 or above', dist: 'Distribution by level', notes: 'Suggestions for the teacher', each: 'A note to each student’s parents', copy: 'Copy all comments', copied: 'Copied', student: 'Student', pts: 'points', outOf: 'on the 10-point scale',

    mxOn: 'Split the questions by cognitive level (a Recall – Understanding – Application – Advanced application matrix)', mxAny: 'Any level', lvN: { NB: 'Recall', TH: 'Understanding', VD: 'Application', VDC: 'Advanced application' },
    mxHint: 'Each box is the number of questions to take at that level; the small number under it is how many questions the chosen lessons hold. A true/false question counts at the level of its hardest statement. Each row’s total fills the Number of questions box above.',
    mxShort: function (k, lv, w, h) { return k + ', ' + lv + ': only ' + h + ' available (you asked for ' + w + ').'; }, mxLine: 'Matrix', lvOf: 'level'
  };

  /* words of the question picker and of the bank of the Ngân hàng câu hỏi page (added 01/12/2026) */
  var T2 = vi ? {
    tqLead: function (n, nh, total) {
      return 'Ngân hàng hiện có <strong>' + fmtN(total) + ' câu hỏi</strong>. ' +
        'Chọn lớp hoặc chọn một kỳ thi riêng trong danh sách trên.' +
        ' <a class="btn btn-outline btn-sm tq-wsh" href="/vi/tien-ich/tao-phieu-bai-tap/?chon=tung-cau">✋ Chọn từng câu tạo phiếu cho học sinh, phụ huynh</a>';
    },
    tl: 'Phần IV. Tự luận', partNames: ['Câu trắc nghiệm nhiều phương án lựa chọn', 'Câu trắc nghiệm đúng sai', 'Câu trắc nghiệm trả lời ngắn', 'Tự luận'], partWord: 'PHẦN',
    partNote: ['Mỗi câu hỏi chỉ chọn một phương án.', 'Trong mỗi ý a), b), c), d) ở mỗi câu, chọn đúng hoặc sai.', 'Viết đáp số vào chỗ trống.', 'Trình bày lời giải vào giấy làm bài.'],
    way: 'Chọn câu cho đề', wayHand: '✋ Tự chọn từng câu', wayAuto: '🎲 Máy chọn ngẫu nhiên',
    wayHandP: 'Tích chọn câu trong danh sách dưới đây. Muốn nhanh: nhập số câu ở trên, bấm “Máy chọn thêm cho đủ”, rồi bỏ những câu chưa ưng và tích câu khác.',
    wayAutoP: 'Mỗi lần bấm Tạo đề, máy lấy ngẫu nhiên đủ số câu ở trên (hoặc theo ma trận), rải đều các bài đã chọn.',
    fType: 'Phần', fLevel: 'Mức', fAll: 'Tất cả', find: 'Tìm trong câu hỏi, dạng bài…',
    yShort: { mc: 'I', tf: 'II', sa: 'III', tl: 'IV' }, yName: { mc: 'Nhiều lựa chọn', tf: 'Đúng sai', sa: 'Trả lời ngắn', tl: 'Tự luận' },
    famN: function (n) { return '+' + n + ' câu cùng dạng, chỉ khác số'; }, famT: 'Bấm để hiện các câu này và chọn thêm',
    famHelp: 'Câu cùng dạng, chỉ khác số được gộp vào một dòng.',
    famSame: function (n) { return 'Các bài đã chọn không đủ dạng khác nhau, nên đề có ' + n + ' câu cùng dạng với câu khác, chỉ khác số.'; },
    again: function (n) { return 'Các bài đã chọn không còn đủ câu mới, nên có ' + n + ' câu đã dùng ở đề trước.'; },
    memP: function (n) { return 'Máy ưu tiên câu chưa dùng. Máy này đang nhớ ' + fmtN(n) + ' câu đã ra ở các đề trước của lớp này.'; }, memClear: 'Xoá ghi nhớ', usedTag: 'đã dùng', usedT: 'Câu này đã có trong một đề trước', hideUsed: 'Ẩn câu đã dùng',
    pickedN: function (n) { return 'Đã chọn ' + n + ' câu'; }, fill: '🎲 Máy chọn thêm cho đủ', clearPick: 'Bỏ chọn hết', only: 'Chỉ hiện câu đã chọn', showOpt: 'Hiện phương án',
    makeN: function (n) { return 'Tạo đề' + (n ? ' (' + n + ' câu)' : ''); }, again2: 'Tạo lại đề',
    shown: function (n, all) { return n === all ? fmtN(n) + ' câu.' : fmtN(n) + ' / ' + fmtN(all) + ' câu khớp bộ lọc.'; },
    help: 'Bấm vào một dòng để chọn hoặc bỏ; giữ Shift rồi bấm để chọn liền một đoạn; bấm ▸ để xem đủ câu, đáp án và lời giải.',
    more: 'Hiện thêm câu', none3: 'Không có câu nào khớp bộ lọc.', noLesson: 'Thầy cô chọn bài học ở trên để hiện câu hỏi.',
    autoNote: 'Thầy cô chưa tích câu nào nên máy chọn ngẫu nhiên theo số câu ở trên.',
    filled: function (n) { return n ? 'Máy đã chọn thêm ' + n + ' câu (đánh dấu ✓ trong danh sách).' : 'Số câu đã chọn đã đủ theo số câu ở trên, máy không chọn thêm.'; },
    fig: 'có hình', tab: 'có bảng', expand: 'Xem đầy đủ', key2: 'Đáp án', sol: 'Lời giải', lesson: 'Bài', skill: 'Dạng', lvl: 'Mức', src: 'Nguồn',
    fromNh: 'Câu hỏi trích từ', havePick: function (h, p) { return '(có ' + fmtN(h) + (p != null ? ' · đã chọn ' + p : '') + ')'; },
    liveSkip: function (n) { return 'Đã bỏ ' + n + ' câu tự luận hoặc trả lời ngắn có đáp số không phải là một số (không chấm trực tiếp được).'; },
    verH: 'Mã đề, xáo trộn và in'
  } : {
    tqLead: function (n, nh, total) {
      return 'The Grades 1–12 question bank has <strong>' + fmtN(total) + ' questions</strong> for building tests. ' +
        'Choose a grade or a separate exam collection above.' +
        ' <a class="btn btn-outline btn-sm tq-wsh" href="/tools/worksheet-generator/?chon=tung-cau">✋ Pick questions for a worksheet for students and parents</a>';
    },
    tl: 'Part IV. Written answers', partNames: ['Multiple choice', 'True or false', 'Short answer', 'Written answers'], partWord: 'PART',
    partNote: ['Choose one option for each question.', 'For each statement a), b), c), d), decide whether it is true or false.', 'Write your answer in the space.', 'Show your working on your answer paper.'],
    way: 'Choose the questions', wayHand: '✋ Pick them myself', wayAuto: '🎲 Pick at random',
    wayHandP: 'Tick questions in the list below. For speed: enter the numbers of questions above, press “Fill up at random”, then untick any you do not like and tick others.',
    wayAutoP: 'Each time you press Build the test, the computer takes the numbers of questions above (or the matrix) at random, spread over the chosen lessons.',
    fType: 'Part', fLevel: 'Level', fAll: 'All', find: 'Search questions…',
    yShort: { mc: 'I', tf: 'II', sa: 'III', tl: 'IV' }, yName: { mc: 'Multiple choice', tf: 'True or false', sa: 'Short answer', tl: 'Written' },
    famN: function (n) { return '+' + n + ' more of this pattern, only the numbers change'; }, famT: 'Press to show these questions and pick more of them',
    famHelp: 'Questions of one pattern, with only the numbers changed, share one row.',
    famSame: function (n) { return 'The chosen lessons do not have enough different patterns, so ' + n + (n === 1 ? ' question repeats' : ' questions repeat') + ' a pattern with new numbers.'; },
    again: function (n) { return 'The chosen lessons have too few new questions left, so ' + n + (n === 1 ? ' question comes' : ' questions come') + ' from an earlier test.'; },
    memP: function (n) { return 'Questions not used yet come first. This device remembers ' + fmtN(n) + (n === 1 ? ' question' : ' questions') + ' from earlier tests for this grade.'; }, memClear: 'Forget them', usedTag: 'used', usedT: 'An earlier test had this question', hideUsed: 'Hide used questions',
    pickedN: function (n) { return n + (n === 1 ? ' question' : ' questions') + ' picked'; }, fill: '🎲 Fill up at random', clearPick: 'Untick all', only: 'Show picked only', showOpt: 'Show options',
    makeN: function (n) { return 'Build the test' + (n ? ' (' + n + ')' : ''); }, again2: 'Build again',
    shown: function (n, all) { return n === all ? fmtN(n) + ' questions.' : fmtN(n) + ' of ' + fmtN(all) + ' questions match.'; },
    help: 'Click a row to tick or untick it; hold Shift and click to tick a run of rows; press ▸ to see the whole question, its answer and the explanation.',
    more: 'Show more', none3: 'No question matches the filters.', noLesson: 'Choose lessons above to see their questions.',
    autoNote: 'No question was ticked, so the computer picked at random by the numbers above.',
    filled: function (n) { return n ? n + ' more ' + (n === 1 ? 'question' : 'questions') + ' ticked at random (marked ✓ in the list).' : 'You already have the numbers of questions set above; nothing was added.'; },
    fig: 'has a figure', tab: 'has a table', expand: 'See it all', key2: 'Answer', sol: 'Explanation', lesson: 'Lesson', skill: 'Skill', lvl: 'Level', src: 'Source',
    fromNh: 'Questions taken from', havePick: function (h, p) { return '(' + fmtN(h) + ' available' + (p != null ? ' · ' + p + ' picked' : '') + ')'; },
    liveSkip: function (n) { return n + ' written or non-numeric short-answer ' + (n === 1 ? 'question was' : 'questions were') + ' left out (they cannot be marked live).'; },
    verH: 'Versions and printing'
  };
  Object.keys(T2).forEach(function (k) { T[k] = T2[k]; });
  function fmtN(n) { n = +n || 0; return vi ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ================= 1. test builder ================= */
  /* The same builder (lessons, numbers of questions, the level matrix, picking question by question) also chooses the
     questions of an assignment on "My classes" (30/12/2026, owner): window.lmTestBuilder(element, { bank, grade, onChange })
     mounts it without the versions, printing and live parts, and leaves out written questions (homework has no key for them).
     It answers collect(): the questions, as "Build the test" would take them. */
  var app = null, out = null, ASSIGN = false, OPTS = {};
  function testBuilder(appEl, outEl, opts) {
    app = appEl; out = outEl || el('div'); OPTS = opts || {}; ASSIGN = !!OPTS.assign;
    return (function () {
    var LV = ['NB', 'TH', 'VD', 'VDC'], KINDS = ['mc', 'tf', 'sa', 'tl'];
    var bankUrl = OPTS.bank || app.getAttribute('data-bank'), bank = null, cache = {}, meta = {};
    var F = { y: [], v: [], q: '', only: false, opt: false, hide: false };
    app.hidden = false;
    if (!ASSIGN && location.hash === '#tq-app') setTimeout(function () { app.scrollIntoView({ block: 'start' }); }, 0);   // "create a test now" links
    var mxRow = function (k) { return '<tr' + (k === 'tl' ? ' class="tq-tl" hidden' : '') + '><th>' + T[k] + '</th>' + LV.concat(['*']).map(function (l) { return '<td><input type="number" min="0" max="60" value="0" inputmode="numeric" data-mk="' + k + '" data-ml="' + l + '" aria-label="' + esc(T[k] + ' · ' + (l === '*' ? T.mxAny : T.lvN[l])) + '"><small data-mh="' + k + l + '"></small></td>'; }).join('') + '</tr>'; };
    app.innerHTML = (ASSIGN ? '' : '<h2>' + T.tqH + '</h2>') +
      '<div class="tool-row"><label class="grow">' + T.grade + ' <select id="tq-grade"><option value="">' + T.pick + '</option></select></label></div>' +
      '<p class="tool-mini" id="tq-intro">' + T.tqLead(+app.getAttribute('data-total') || 0, +app.getAttribute('data-nh') || 0, +app.getAttribute('data-public') || (+app.getAttribute('data-total') + +app.getAttribute('data-nh'))) + '</p>' +
      '<nav id="tq-steps" hidden aria-label="' + (vi ? 'Các bước tạo đề' : 'Test settings') + '">' +
      ['lessons', 'opts', 'way', 'ver'].map(function (id, i) {
        var labels = vi ? ['Bài học', 'Số câu', 'Chọn câu', 'Tạo đề'] : ['Lessons', 'Counts', 'Pick questions', 'Build'];
        return '<a href="#tq-' + id + '">' + (i + 1) + ' · ' + labels[i] + '</a>';
      }).join('') + '</nav>' +
      '<fieldset id="tq-lessons" class="tool-set" hidden><legend>' + T.lessons + '</legend><p class="tool-mini"><button type="button" class="tool-link" id="tq-all">' + T.all + '</button> · <button type="button" class="tool-link" id="tq-none">' + T.none + '</button></p><div id="tq-tree"></div></fieldset>' +
      '<fieldset id="tq-opts" class="tool-set" hidden><legend>' + T.count + '</legend><div class="tool-row">' +
      KINDS.map(function (k, i) { return '<label' + (k === 'tl' ? ' class="tq-tl" hidden' : '') + '>' + T[k] + ' <input type="number" id="tq-n-' + k + '" min="0" max="60" value="' + [10, 0, 0, 0][i] + '" inputmode="numeric"> <small id="tq-h-' + k + '"></small></label>'; }).join('') + '</div>' +
      '<p class="tq-mxon"><label class="tool-check"><input type="checkbox" id="tq-mx"> ' + T.mxOn + '</label></p>' +
      '<div id="tq-mxbox" hidden><div class="tq-mxwrap"><table class="tq-mx"><thead><tr><th></th>' + LV.map(function (l) { return '<th>' + l + '<small>' + T.lvN[l] + '</small></th>'; }).join('') + '<th>' + T.mxAny + '</th></tr></thead><tbody>' +
      KINDS.map(mxRow).join('') + '</tbody></table></div><p class="tool-mini">' + T.mxHint + '</p></div></fieldset>' +
      '<section id="tq-way" class="tq-way" hidden><h3>' + T.way + '</h3>' +
      '<div class="tq-seg" role="radiogroup" aria-label="' + esc(T.way) + '"><label><input type="radio" name="tq-way" value="hand" checked><span>' + T.wayHand + '</span></label><label><input type="radio" name="tq-way" value="auto"><span>' + T.wayAuto + '</span></label></div>' +
      '<p class="tool-mini" id="tq-wayp">' + T.wayHandP + '</p>' +
      '<p class="tool-mini" id="tq-mem" hidden><span id="tq-memp"></span> <button type="button" class="tool-link" id="tq-memx">' + T.memClear + '</button></p>' +
      '<div id="tq-pick"><div class="tq-filt">' +
      '<div class="tq-fg"><span class="tq-fl">' + T.fType + '</span><div class="tq-chips" id="tq-fy"></div></div>' +
      '<div class="tq-fg"><span class="tq-fl">' + T.fLevel + '</span><div class="tq-chips" id="tq-fv"></div></div>' +
      '<label class="tq-find"><span class="sr">' + T.find + '</span><input type="search" id="tq-q" placeholder="' + esc(T.find) + '" autocomplete="off"></label>' +
      '<span class="tq-view"><label class="tool-check"><input type="checkbox" id="tq-only"> ' + T.only + '</label><label class="tool-check"><input type="checkbox" id="tq-sopt"> ' + T.showOpt + '</label><span id="tq-hidebox" hidden><label class="tool-check"><input type="checkbox" id="tq-hide"> ' + T.hideUsed + '</label></span></span></div>' +
      '<div class="tq-pbar"><b id="tq-pc"></b><span id="tq-pp" class="tq-pp"></span><span class="tq-pbtns">' +
      '<button type="button" class="btn btn-outline" id="tq-fill">' + T.fill + '</button><button type="button" class="tool-link" id="tq-unpick">' + T.clearPick + '</button>' +
      '<button type="button" class="btn" id="tq-make2">' + T.makeN(0) + '</button></span><p class="tq-pmsg" id="tq-pmsg" aria-live="polite"></p></div>' +
      '<p class="tool-mini tq-pinfo" id="tq-pinfo" role="status"></p>' +
      '<div class="tq-plist" id="tq-plist"></div><p class="tq-morep"><button type="button" class="btn btn-ghost" id="tq-more" hidden>' + T.more + '</button></p></div></section>' +
      '<fieldset id="tq-ver" class="tool-set" hidden><legend>' + T.verH + '</legend>' +
      '<div class="tool-row"><label>' + T.codes + ' <select id="tq-codes">' + Array.from({ length: 24 }, function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join('') + '</select></label></div>' +
      '<p><label class="tool-check"><input type="checkbox" id="tq-shuf-q" checked> ' + T.shufQ + '</label><br><label class="tool-check"><input type="checkbox" id="tq-shuf" checked> ' + T.shuf + '</label><br><label class="tool-check"><input type="checkbox" id="tq-expl"> ' + T.expl + '</label></p>' +
      '<div class="tool-row"><label class="grow">' + T.title + ' <input type="text" id="tq-title" maxlength="80" value="' + T.titleV + '"></label><label class="grow">' + T.sub + ' <input type="text" id="tq-sub" maxlength="120"></label></div>' +
      '<p id="tq-summary" class="tool-mini" role="status"></p>' +
      '<p class="tool-actions"><button type="button" class="btn" id="tq-make" aria-describedby="tq-summary">' + T.make + '</button></p>' +
      '<p id="tq-msg" class="tool-msg" aria-live="polite"></p></fieldset>';
    var gradeSel = $('#tq-grade'), tree = $('#tq-tree'), msg = $('#tq-msg'), list = $('#tq-plist'), moreBtn = $('#tq-more'), pmsg = $('#tq-pmsg');
    if (ASSIGN) { $('#tq-intro').hidden = true; $('#tq-make2').hidden = true; app.classList.add('tq-assign'); }
    var wayAuto = ASSIGN ? (vi ? 'Khi thầy cô giao bài, máy lấy ngẫu nhiên đủ số câu ở trên (hoặc theo ma trận), rải đều các bài đã chọn.' : 'When you set the assignment, the computer takes the numbers of questions above (or the matrix) at random, spread over the chosen lessons.') : T.wayAutoP;
    function getJSON(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); }
    getJSON(bankUrl + 'index.json').then(function (list) {
      var school = el('optgroup'), exams = el('optgroup');
      school.label = vi ? 'Ngân hàng lớp 1–12' : 'Grades 1–12';
      exams.label = vi ? 'Kỳ thi riêng' : 'Separate exam collections';
      list.forEach(function (g) {
        meta[g.id] = g;
        var o = el('option', '', esc(g.name) + ' (' + fmtN(g.n + (g.nh || 0)) + ')');   // every question; the grades add up to the total in the lead
        o.value = g.id;
        (g.exam || !/^g\d+$/.test(g.id) ? exams : school).appendChild(o);
      });
      if (school.children.length) gradeSel.appendChild(school);
      if (exams.children.length) gradeSel.appendChild(exams);
      if (ASSIGN && OPTS.grade && meta[OPTS.grade]) { gradeSel.value = OPTS.grade; gradeSel.dispatchEvent(new Event('change')); }
    }).catch(function () { app.appendChild(el('p', 'tool-msg', T.loadErr)); });

    /* a grade's questions: the lessons' own (bank/<id>.json) and, on the Vietnamese page, the Ngân hàng câu hỏi's (bank/nh/).
       Every item keeps ref, its address for a live class test: its index in bank/<id>.json, or "n<chapter>.<index>". */
    function loadGrade(id) {
      if (cache[id]) return Promise.resolve(cache[id]);
      var base = getJSON(bankUrl + id + '.json');
      var nh = meta[id] && meta[id].nh ? getJSON(bankUrl + 'nh/' + id + '.json').then(function (idx) {
        return Promise.all(idx.chapters.map(function (ch, ci) { return ch.f ? getJSON(bankUrl + 'nh/' + id + '-' + ci + '.json') : null; })).then(function (files) { return { idx: idx, files: files }; });
      }) : Promise.resolve(null);
      return Promise.all([base, nh]).then(function (v) {
        var b = v[0], x = v[1], items = [], chapters = b.chapters, src = [];
        b.items.forEach(function (it, i) { if (!it.legacy) { it.ref = i; items.push(it); } });
        if (x) {
          var map = {};
          x.idx.chapters.forEach(function (ch) { ch.lessons.forEach(function (ls) { if (ls.b >= 0) map[ls.b] = ls.i; }); });
          items.forEach(function (it) { it.l = map[it.l]; });
          x.files.forEach(function (f, ci) { if (f) f.items.forEach(function (it, j) { it.ref = 'n' + ci + '.' + j; it.nh = 1; items.push(it); }); });
          chapters = x.idx.chapters; src = x.idx.src || [];
        }
        if (ASSIGN) items = items.filter(function (it) { return it.y !== 'tl'; });   // an assignment has no written part from the bank
        // the list reads lesson by lesson, part I to IV, easy to hard
        items.forEach(function (it, i) { it.$o = i; });
        items.sort(function (a, c) { return a.l - c.l || KINDS.indexOf(a.y) - KINDS.indexOf(c.y) || lvRank(a) - lvRank(c) || a.$o - c.$o; });
        var g = { name: x ? x.idx.name : b.name, chapters: chapters, items: items, src: src, cnt: {}, lt: {}, tl: false };
        items.forEach(function (it) { g.cnt[it.l] = (g.cnt[it.l] || 0) + 1; if (it.y === 'tl') g.tl = true; });
        chapters.forEach(function (ch) { ch.lessons.forEach(function (ls) { g.lt[ls.i] = ls.t; }); });
        return (cache[id] = g);
      });
    }
    /* the questions of a live class test from their refs (also after a reload of the page) */
    function loadRefs(id, refs) {
      var files = {};
      refs.forEach(function (r) { files[typeof r === 'string' ? r.split('.')[0] : ''] = null; });
      return Promise.all(Object.keys(files).map(function (f) { return getJSON(bankUrl + (f ? 'nh/' + id + '-' + f.slice(1) : id) + '.json').then(function (j) { files[f] = j.items; }); })).then(function () {
        var items = refs.map(function (r) { if (typeof r === 'string') { var p = r.split('.'); return files[p[0]][+p[1]]; } return files[''][r]; });
        if (items.some(function (it) { return !it; })) throw new Error('Missing live question');
        return items;
      });
    }

    /* cognitive level of a bank item: NB, TH, VD, VDC; a true/false question counts at its hardest statement */
    function lvOf(it) { var v = it.v; if (!v) return ''; if (typeof v === 'string') return v; var b = ''; v.forEach(function (x) { if (LV.indexOf(x) > LV.indexOf(b)) b = x; }); return b; }
    function lvRank(it) { var i = LV.indexOf(lvOf(it)); return i < 0 ? 9 : i; }
    /* Generated questions come in families: one pattern of one lesson (same skill), only the numbers changed. Every number on
       the page counts all of them, so lessons, parts and levels add up to the grade and the grades to the bank (30/12/2026,
       owner). A family still shares one row of the list, and a random test takes a second question of a family only when the
       chosen lessons have no other pattern left (29/12/2026: a random test could get two of the same). */
    var P = window.lmPick, fam = P.fam, mem = null;   // mem: the questions of earlier tests of this grade, on this device (question-pick.js)
    var famUsed = null, tally = {};   // the families already in the test being picked (shared by all its parts); tally: see lmPick.take
    function startPick() { famUsed = {}; tally = {}; }
    function endPick(notes) { famUsed = null; if (tally.same) notes.push(T.famSame(tally.same)); if (tally.again) notes.push(T.again(tally.again)); }
    /* a test was made: its questions wait until the others have been used */
    function remember(items) { mem.note(items); markUsed(); }
    function markUsed() {
      var n = mem ? mem.size() : 0;
      $('#tq-mem').hidden = $('#tq-hidebox').hidden = !n;
      if (!n) $('#tq-hide').checked = F.hide = false;
      $('#tq-memp').textContent = n ? T.memP(n) : '';
      $$('.tq-r', list).forEach(function (r) { r.classList.toggle('used', mem.has(shown[+r.getAttribute('data-i')])); });
    }
    $('#tq-memx').addEventListener('click', function () { if (!mem) return; mem.clear(); markUsed(); drawList(); });
    $('#tq-hide').addEventListener('change', function () { F.hide = this.checked; drawList(); });
    function hand() { return $('input[name="tq-way"]:checked', app).value === 'hand'; }
    function mxOn() { return $('#tq-mx').checked; }
    function kinds() { return bank && bank.tl ? KINDS : KINDS.slice(0, 3); }
    function mxWant(k) { var w = {}; $$('input[data-mk="' + k + '"]', app).forEach(function (i) { w[i.getAttribute('data-ml')] = Math.max(0, Math.min(60, parseInt(i.value, 10) || 0)); }); return w; }
    function mxSync() { kinds().forEach(function (k) { var w = mxWant(k), t = 0; Object.keys(w).forEach(function (l) { t += w[l]; }); $('#tq-n-' + k).value = t; }); }
    function chosen() { return $$('input[data-l]:checked', tree).map(function (i) { return +i.getAttribute('data-l'); }); }
    function onMap() { var m = {}; chosen().forEach(function (i) { m[i] = 1; }); return m; }
    function pickedOf(k, on) { on = on || onMap(); return bank ? bank.items.filter(function (it) { return it.$p && on[it.l] && (!k || it.y === k); }) : []; }
    function lessonTitle(i) { return bank.lt[i] || ''; }
    // Save the inputs that produced this particular set of shuffled pages.
    var printedSettings = '', printedMessage = '';
    function settings() {
      var fields = $$('#tq-ver input, #tq-ver select, #tq-opts input', app).map(function (field) {
        return field.type === 'checkbox' ? field.checked : field.value;
      });
      return JSON.stringify([chosen(), hand(), hand() ? pickedOf().map(function (it) { return it.ref; }) : [], fields]);
    }
    function checkPaper() {
      if (!printedSettings) return;
      out.hidden = settings() !== printedSettings;
      msg.textContent = out.hidden ? (vi ? 'Đã thay đổi thiết lập. Tạo lại đề trước khi in.' :
        'Settings changed. Generate the test again before printing.') : printedMessage;
    }
    $('#tq-ver').addEventListener('input', checkPaper);
    function avail() {
      checkPaper();
      var on = onMap(), n = { mc: 0, tf: 0, sa: 0, tl: 0 }, nl = {}, p = { mc: 0, tf: 0, sa: 0, tl: 0 };
      if (bank) bank.items.forEach(function (it) {
        if (!on[it.l]) return;
        if (it.$p) p[it.y]++;
        n[it.y]++; var key = it.y + (lvOf(it) || '?'); nl[key] = (nl[key] || 0) + 1;
      });
      var h = hand();
      KINDS.forEach(function (k) { $('#tq-h-' + k).textContent = T.havePick(n[k], h ? p[k] : null); LV.forEach(function (l) { $('[data-mh="' + k + l + '"]', app).textContent = T.have + ' ' + fmtN(nl[k + l]); }); $('[data-mh="' + k + '*"]', app).textContent = T.have + ' ' + fmtN(n[k]); });
      var total = p.mc + p.tf + p.sa + p.tl;
      var target = kinds().reduce(function (sum, k) {
        return sum + Math.max(0, Math.min(60, parseInt($('#tq-n-' + k).value, 10) || 0));
      }, 0);
      var lessons = Object.keys(on).length;
      $('#tq-summary').textContent = !bank || !lessons ? T.needLesson :
        bank.name + ' · ' + lessons + (vi ? ' bài · ' : ' lessons · ') +
        (h && total ? T.pickedN(total) : (vi ? 'Chọn ngẫu nhiên · Yêu cầu ' + target + ' câu' : 'Auto-pick target of ' + target + ' questions'));
      $('#tq-pc').textContent = T.pickedN(total);
      $('#tq-pp').innerHTML = kinds().map(function (k) { var want = parseInt($('#tq-n-' + k).value, 10) || 0; return '<span class="' + (want && p[k] >= want ? 'ok' : '') + '" title="' + esc(T[k]) + '">' + T.yShort[k] + ' <b>' + p[k] + '</b>' + (want ? '/' + want : '') + '</span>'; }).join('');
      $('#tq-make2').textContent = T.makeN(total);
      if (OPTS.onChange) OPTS.onChange();
      return n;
    }
    function drawTree() {
      tree.innerHTML = '';
      bank.chapters.forEach(function (ch, ci) {
        var ls = {}, cnt = {};
        ch.lessons.forEach(function (x) { ls[x.i] = 1; });
        bank.items.forEach(function (it) { if (ls[it.l]) { var l = lvOf(it); if (l) cnt[l] = (cnt[l] || 0) + 1; } });
        var det = el('details', 'tq-ch'), sum = el('summary', '', '<label class="tool-check"><input type="checkbox" data-ch="' + ci + '"> <b>' + esc(ch.t) + '</b></label> <small class="tq-lvc">' + LV.map(function (l) { return l + ' ' + fmtN(cnt[l]); }).join(' · ') + '</small>');
        det.appendChild(sum);
        var ul = el('ul');
        ch.lessons.forEach(function (x) { ul.appendChild(el('li', '', '<label class="tool-check"><input type="checkbox" data-l="' + x.i + '" data-c="' + ci + '"> ' + esc(x.t) + ' <small>(' + fmtN(bank.cnt[x.i]) + ')</small></label>')); });
        det.appendChild(ul); tree.appendChild(det);
      });
      if (bank.chapters.length === 1) $('details', tree).open = true;
    }
    var activeGrade = '', previousLessons = [];
    function confirmLoss(count) {
      return !count || window.confirm(vi ? 'Thao tác này sẽ bỏ ' + count + ' câu đã chọn khỏi đề. Tiếp tục?'
        : 'This will remove ' + count + ' selected questions from the test. Continue?');
    }
    function syncChapters() {
      $$('input[data-ch]', tree).forEach(function (chapter) {
        var children = $$('input[data-l]', chapter.closest('details'));
        var picked = children.filter(function (box) { return box.checked; }).length;
        chapter.checked = picked > 0 && picked === children.length;
        chapter.indeterminate = picked > 0 && !chapter.checked;
      });
    }
    function lessonsChanged() {
      if (!bank) return;
      var on = onMap();
      var removed = bank.items.filter(function (it) { return it.$p && !on[it.l]; });
      if (!confirmLoss(removed.length)) {
        $$('input[data-l]', tree).forEach(function (box) { box.checked = previousLessons.indexOf(+box.dataset.l) >= 0; });
        syncChapters();
        return;
      }
      removed.forEach(function (it) { it.$p = 0; });
      previousLessons = chosen();
      syncChapters();
      avail(); drawChips(); drawList();
    }
    tree.addEventListener('change', function (e) {
      var t = e.target, ci;
      if (t.hasAttribute('data-ch')) { ci = t.getAttribute('data-ch'); $$('input[data-c="' + ci + '"]', tree).forEach(function (i) { i.checked = t.checked; }); }
      lessonsChanged();
    });
    var setAll = function (on) { $$('input[type=checkbox]', tree).forEach(function (i) { i.checked = on; }); lessonsChanged(); };
    $('#tq-all').addEventListener('click', function () { setAll(true); });
    $('#tq-none').addEventListener('click', function () { setAll(false); });
    $('#tq-mx').addEventListener('change', function () { var on = mxOn(); $('#tq-mxbox').hidden = !on; KINDS.forEach(function (k) { $('#tq-n-' + k).readOnly = on; }); if (on) mxSync(); avail(); });
    app.addEventListener('input', function (e) { if (e.target.hasAttribute('data-mk')) mxSync(); if (e.target.hasAttribute('data-mk') || /^tq-n-/.test(e.target.id)) avail(); });
    $$('input[name="tq-way"]', app).forEach(function (r) {
      r.addEventListener('change', function () {
        var h = hand();
        $('#tq-pick').hidden = !h; $('#tq-wayp').textContent = h ? T.wayHandP : wayAuto;
        $('#tq-make').textContent = T.make; avail();
        if (h) drawList();
      });
    });
    gradeSel.addEventListener('change', function () {
      if (gradeSel.value !== activeGrade && !confirmLoss(pickedOf().length)) {
        gradeSel.value = activeGrade;
        return;
      }
      activeGrade = gradeSel.value;
      previousLessons = [];
      $('#tq-intro').hidden = !!gradeSel.value;
      $('#tq-steps').hidden = !gradeSel.value || ASSIGN;
      $('#tq-summary').textContent = '';
      var id = gradeSel.value; bank = null; printedSettings = ''; out.hidden = true; out.innerHTML = ''; msg.textContent = ''; pmsg.textContent = '';
      $('#tq-lessons').hidden = $('#tq-opts').hidden = $('#tq-way').hidden = !id; $('#tq-ver').hidden = !id || ASSIGN;
      if (!id) return;
      tree.textContent = T.loading; list.innerHTML = ''; moreBtn.hidden = true;
      loadGrade(id).then(function (g) {
        if (gradeSel.value !== id) return;
        bank = g; mem = P.memory(id); g.items.forEach(function (it) { it.$p = 0; });
        F.y = []; F.v = []; F.q = ''; F.only = false; $('#tq-q').value = ''; $('#tq-only').checked = false;
        $$('.tq-tl', app).forEach(function (x) { x.hidden = !g.tl; });
        if (!g.tl) { $('#tq-n-tl').value = 0; $$('input[data-mk="tl"]', app).forEach(function (i) { i.value = 0; }); }
        drawTree(); avail(); drawChips(); markUsed(); drawList(); $('#tq-sub').value = T.subV(g.name);
      }).catch(function () { if (gradeSel.value === id) tree.textContent = T.loadErr; });
    });

    /* ---------- the question list: filters, compact rows, tick, Shift + click for a run, ▸ for the whole question ---------- */
    function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
    function strip(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"'); }
    function hay(it) { if (it.$h == null) it.$h = norm((it.t || '') + ' ' + (it.sk || '') + ' ' + strip(it.q) + ' ' + (it.o ? it.o.map(strip).join(' ') : '')); return it.$h; }
    function chip(group, value, label, n) { var on = value ? F[group].indexOf(value) !== -1 : !F[group].length; return '<button type="button" class="cr-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-g="' + group + '" data-v="' + value + '">' + label + (n != null ? ' <small>' + fmtN(n) + '</small>' : '') + '</button>'; }
    function drawChips() {
      if (!bank) return;
      var on = onMap(), ny = {}, nv = {};
      bank.items.forEach(function (it) {
        if (!on[it.l]) return;
        ny[it.y] = (ny[it.y] || 0) + 1;
        if (!F.y.length || F.y.indexOf(it.y) !== -1) { var l = lvOf(it) || '?'; nv[l] = (nv[l] || 0) + 1; }
      });
      $('#tq-fy').innerHTML = chip('y', '', T.fAll) + kinds().map(function (k) { return chip('y', k, '<b>' + T.yShort[k] + '</b> ' + T.yName[k], ny[k] || 0); }).join('');
      $('#tq-fv').innerHTML = chip('v', '', T.fAll) + LV.map(function (l) { return chip('v', l, '<span class="tq-lvd v-' + l + '">' + l + '</span>', nv[l] || 0); }).join('');
    }
    $('#tq-pick').addEventListener('click', function (e) {
      var c = e.target.closest ? e.target.closest('.tq-chips .cr-chip') : null;
      if (!c) return;
      var g = c.getAttribute('data-g'), v = c.getAttribute('data-v');
      if (!v) F[g] = [];
      else { var i = F[g].indexOf(v); if (i === -1) F[g].push(v); else F[g].splice(i, 1); }
      drawChips(); drawList();
      $('[data-g="' + g + '"][data-v="' + v + '"]', app).focus({ preventScroll: true });
    });
    var qT = 0;
    $('#tq-q').addEventListener('input', function () { clearTimeout(qT); qT = setTimeout(function () { F.q = $('#tq-q').value; drawList(); }, 250); });
    $('#tq-only').addEventListener('change', function () { F.only = this.checked; drawList(); });
    $('#tq-sopt').addEventListener('change', function () { F.opt = this.checked; drawList(); });

    var shown = [], drawn = 0, lastPos = -1, inLessons = 0, matched = 0, BATCH = 120;
    function filtered() {
      var on = onMap(), words = norm(F.q).split(/\s+/).filter(Boolean);
      inLessons = 0;
      var out = bank.items.filter(function (it) {
        if (!on[it.l]) return false;
        inLessons++;
        if (F.only) return !!it.$p;
        if (F.hide && !it.$p && mem.has(it)) return false;
        if (F.y.length && F.y.indexOf(it.y) === -1) return false;
        if (F.v.length && F.v.indexOf(lvOf(it)) === -1) return false;
        if (words.length) { var h = hay(it); for (var i = 0; i < words.length; i++) if (h.indexOf(words[i]) === -1) return false; }
        return true;
      });
      matched = out.length;
      out.forEach(function (it) { it.$rest = null; });
      if (F.only) return out;
      // one row per family of generated copies: the ticked copies if any, otherwise the first one; the others wait in $rest of
      // the family's last row, behind its "+N" button
      var all = {}, rows = {};
      out.forEach(function (it) { var f = fam(it); if (f) (all[f] = all[f] || []).push(it); });
      Object.keys(all).forEach(function (f) {
        var on = all[f].filter(function (it) { return it.$p; });
        rows[f] = on.length ? on : [all[f].filter(function (it) { return !mem.has(it); })[0] || all[f][0]];
        var rest = all[f].filter(function (it) { return rows[f].indexOf(it) === -1; });
        if (rest.length) rows[f][rows[f].length - 1].$rest = rest;
      });
      return out.filter(function (it) { var f = fam(it); return !f || rows[f].indexOf(it) !== -1; });
    }
    function questionsIn(rows) { return rows.reduce(function (n, it) { return n + 1 + (it.$rest ? it.$rest.length : 0); }, 0); }
    function drawList() {
      if (!bank || !hand()) return;
      $$('.tq-chips button, #tq-q', app).forEach(function (field) { field.disabled = F.only; });
      shown = filtered(); drawn = 0; lastPos = -1; list.innerHTML = '';
      if (!chosen().length) list.appendChild(el('p', 'tq-none', T.noLesson));
      else if (F.only && !shown.length) {
        list.appendChild(el('p', 'tq-none', vi ? 'Chưa chọn câu nào.' : 'No questions selected.'));
        var resume = el('button', 'btn btn-outline', vi ? 'Quay lại chọn câu' : 'Back to question list');
        resume.type = 'button'; resume.id = 'tq-resume';
        resume.onclick = function () {
          $('#tq-only').checked = F.only = false;
          drawList(); $('#tq-only').focus();
        };
        list.appendChild(resume);
      } else if (!shown.length) {
        list.appendChild(el('p', 'tq-none', T.none3));
        var reset = el('button', 'btn btn-outline', vi ? 'Xóa bộ lọc, giữ câu đã chọn' : 'Clear filters and keep picks');
        reset.id = 'tq-reset-filters';
        reset.type = 'button';
        reset.onclick = function () {
          clearTimeout(qT);
          F.y = []; F.v = []; F.q = ''; F.only = F.hide = false;
          $('#tq-q').value = ''; $('#tq-only').checked = $('#tq-hide').checked = false;
          drawChips(); drawList();
          $('#tq-q').focus();
        };
        list.appendChild(reset);
      }
      $('#tq-pinfo').textContent = F.only && chosen().length
        ? (vi ? 'Đang xem tất cả câu đã chọn. Tắt chế độ này để dùng lại bộ lọc.' : 'Showing all picks. Turn this off to restore your filters.')
        : shown.length ? T.shown(matched, inLessons) + ' ' + (matched > shown.length ? T.famHelp + ' ' : '') + T.help : '';
      more();
    }
    function optLine(it) {
      // own classes only: a rule such as ".tq-ro span" would reach inside KaTeX and pull the formula apart
      if (it.y === 'mc') return '<div class="tq-ro">' + it.o.map(function (o, k) { return '<span class="tq-o' + ('ABCD'[k] === it.k ? ' ok' : '') + '"><b class="tq-ol">' + 'ABCD'[k] + '.</b> ' + o + '</span>'; }).join('') + '</div>';
      if (it.y === 'tf') return '<div class="tq-ro">' + it.o.map(function (o, k) { return '<span class="tq-o"><b class="tq-ol">' + 'abcd'[k] + ')</b> ' + o + ' <em class="tq-ok">(' + (it.k.charAt(k) === 'T' ? T.T : T.F) + ')</em></span>'; }).join('') + '</div>';
      return '';
    }
    function row(it, i) {
      var lv = lvOf(it), r = el('div', 'tq-r' + (it.$p ? ' on' : '') + (mem.has(it) ? ' used' : ''));
      r.setAttribute('data-i', i);
      var ic = (/<img\b/.test(it.q) ? '<span class="tq-ic" title="' + esc(T.fig) + '">🖼</span>' : '') + (/<table\b/.test(it.q) ? '<span class="tq-ic" title="' + esc(T.tab) + '">▦</span>' : '');
      r.innerHTML = '<input type="checkbox"' + (it.$p ? ' checked' : '') + ' aria-label="' + esc(strip(it.t || it.q).replace(/\s+/g, ' ').trim().slice(0, 90)) + '">' +
        '<span class="tq-bd"><b title="' + esc(T.yName[it.y]) + '">' + T.yShort[it.y] + '</b>' + (lv ? '<i class="v-' + lv + '" title="' + esc(T.lvN[lv]) + '">' + lv + '</i>' : '') + '</span>' +
        '<div class="tq-rc"><small class="tq-used" title="' + esc(T.usedT) + '">' + esc(T.usedTag) + '</small><div class="tq-rq">' + ic + (it.t ? '<b class="tq-rt">' + esc(it.t) + '.</b> ' : '') + it.q + '</div>' + (F.opt ? optLine(it) : '') +
          (it.$rest ? '<button type="button" class="tq-fam" title="' + esc(T.famT) + '">' + esc(T.famN(it.$rest.length)) + '</button>' : '') + '</div>' +
        '<button type="button" class="tq-rx" aria-expanded="false" aria-label="' + esc(T.expand) + '" title="' + esc(T.expand) + '">▸</button>';
      return r;
    }
    function more() {
      var end = Math.min(shown.length, drawn + BATCH), frag = d.createDocumentFragment(), add = [], prev = drawn ? shown[drawn - 1].l : -1;
      for (var i = drawn; i < end; i++) {
        var it = shown[i];
        if (it.l !== prev) { frag.appendChild(el('h4', 'tq-plh', esc(lessonTitle(it.l)))); prev = it.l; }
        var r = row(it, i); frag.appendChild(r); add.push(r);
      }
      list.appendChild(frag);
      add.forEach(function (r) { drawMath(r, true); });
      drawn = end; moreBtn.hidden = drawn >= shown.length;
      var left = moreBtn.hidden ? 0 : questionsIn(shown.slice(drawn));
      if (left) moreBtn.textContent = T.more + ' (' + (vi ? 'còn ' + fmtN(left) : fmtN(left) + ' left') + ')';
    }
    /* "+N questions of this pattern": put them in the list as rows of their own, right after this one */
    function openFamily(r) {
      var i = +r.getAttribute('data-i'), rest = shown[i].$rest, frag = d.createDocumentFragment();
      shown[i].$rest = null; $('.tq-fam', r).remove();
      $$('.tq-r', list).forEach(function (x) { var j = +x.getAttribute('data-i'); if (j > i) x.setAttribute('data-i', j + rest.length); });
      shown.splice.apply(shown, [i + 1, 0].concat(rest)); drawn += rest.length;
      if (lastPos > i) lastPos += rest.length;
      var added = rest.map(function (it, k) { var x = row(it, i + 1 + k); frag.appendChild(x); return x; });
      var after = r.nextElementSibling && r.nextElementSibling.classList.contains('tq-rd') ? r.nextElementSibling : r;
      list.insertBefore(frag, after.nextSibling);
      added.forEach(function (x) { drawMath(x, true); });
      $('input', added[0]).focus({ preventScroll: true });
    }
    /* draw the list again where the reader is: a question ticked by the computer may have been behind a "+N" button */
    function redrawList() {
      var had = drawn, y = window.scrollY;
      drawList();
      while (drawn < had && drawn < shown.length) more();
      window.scrollTo(0, y);
    }
    // Only on a click: rows that came by themselves while scrolling kept pushing the test settings below out of reach
    // (a chapter can hold 900 questions; the step link "4 · Tạo đề" stopped 4,000 px short of them, 24/12/2026).
    moreBtn.addEventListener('click', more);
    function keyHtml(it) {
      if (it.y === 'mc') return it.k;
      if (it.y === 'tf') return it.k.split('').map(function (x, n) { return 'abcd'[n] + ') ' + (x === 'T' ? T.T : T.F); }).join('; ');
      if (it.y === 'sa' && it.k) return esc(it.k);
      return it.a || '';
    }
    function detail(it) {
      var lv = lvOf(it), body = '<div class="tq-stem">' + it.q + '</div>';
      if (it.y === 'mc') body += '<div class="tq-opts c' + (it.c || 1) + '">' + it.o.map(function (o, k) { return '<span' + ('ABCD'[k] === it.k ? ' class="ok"' : '') + '><b>' + 'ABCD'[k] + '.</b> ' + o + '</span>'; }).join('') + '</div>';
      else if (it.y === 'tf') body += '<ol class="tq-rdtf">' + it.o.map(function (o, k) { return '<li><b>' + 'abcd'[k] + ')</b> ' + o + ' <em>' + (it.k.charAt(k) === 'T' ? T.T : T.F) + '</em></li>'; }).join('') + '</ol>';
      body += '<div class="tq-rda"><b>' + T.key2 + ':</b> ' + keyHtml(it) + '</div>';
      if (it.e) body += '<details class="tq-rde"><summary>' + T.sol + '</summary>' + it.e + '</details>';
      var m = [T.lesson + ': ' + esc(lessonTitle(it.l))];
      if (it.sk) m.push(T.skill + ': ' + esc(it.sk));
      if (lv) m.push(T.lvl + ': ' + esc(T.lvN[lv]));
      if (it.nh && !it.m) m.push(T.src + ': ' + (it.h ? '<a href="' + esc(it.h) + '" target="_blank" rel="noopener">' + esc(bank.src[it.s] || '') + '</a>' : esc(bank.src[it.s] || '')));
      return el('div', 'tq-rd', body + '<p class="tq-rdm">' + m.join(' · ') + '</p>');
    }
    function syncRows() { $$('.tq-r', list).forEach(function (r) { var on = !!shown[+r.getAttribute('data-i')].$p; r.classList.toggle('on', on); $('input', r).checked = on; }); }
    list.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var panel = e.target.closest('.tq-rd');
      var toggle = panel ? $('.tq-rx', panel.previousElementSibling) : e.target.closest('.tq-rx');
      if (!toggle || toggle.getAttribute('aria-expanded') !== 'true') return;
      e.preventDefault();
      toggle.click(); toggle.focus();
    });
    list.addEventListener('click', function (e) {
      var t = e.target, r = t.closest ? t.closest('.tq-r') : null;
      if (!r) return;
      if (t.closest('.tq-fam')) { openFamily(r); return; }
      if (t.closest('.tq-rx')) {
        var nx = r.nextElementSibling, x = $('.tq-rx', r);
        if (nx && nx.classList.contains('tq-rd')) { nx.remove(); x.setAttribute('aria-expanded', 'false'); x.textContent = '▸'; r.classList.remove('open'); }
        else { var dv = detail(shown[+r.getAttribute('data-i')]); r.parentNode.insertBefore(dv, r.nextSibling); drawMath(dv); x.setAttribute('aria-expanded', 'true'); x.textContent = '▾'; r.classList.add('open'); }
        return;
      }
      if (t.closest('a')) return;
      var cb = $('input', r), i = +r.getAttribute('data-i');
      if (t !== cb) cb.checked = !cb.checked;
      var on = cb.checked;
      if (e.shiftKey && lastPos >= 0 && lastPos !== i) {
        for (var j = Math.min(lastPos, i); j <= Math.max(lastPos, i); j++) shown[j].$p = on ? 1 : 0;
        syncRows();
        var sel = window.getSelection && window.getSelection(); if (sel && sel.removeAllRanges) sel.removeAllRanges();
      } else { shown[i].$p = on ? 1 : 0; r.classList.toggle('on', on); }
      lastPos = i; pmsg.textContent = ''; avail();
      if (F.only && !on) {
        drawList();
        var index = Math.min(i, shown.length - 1);
        while (index >= drawn) more();
        var target = index < 0 ? $('#tq-resume') : $('.tq-r[data-i="' + index + '"] input', list);
        (target || $('#tq-only')).focus();
      }
    });
    /* fill up: keep what is ticked, add at random until each part (or each matrix cell) has its number of questions */
    $('#tq-fill').addEventListener('click', function () {
      var ids = chosen(); if (!bank || !ids.length) { pmsg.textContent = T.needLesson; return; }
      if (mxOn()) mxSync();
      var notes = [], added = 0;
      startPick(); pickedOf().forEach(function (it) { var f = fam(it); if (f) famUsed[f] = 1; });
      kinds().forEach(function (k) { pick(k, ids, 200, notes, pickedOf(k)).forEach(function (it) { if (!it.$p) { it.$p = 1; added++; } }); });
      endPick(notes);
      if (F.only) drawList(); else redrawList();
      avail(); pmsg.textContent = T.filled(added) + (notes.length ? ' ' + notes.join(' ') : '');
    });
    $('#tq-unpick').addEventListener('click', function () { if (!bank || !confirmLoss(pickedOf().length)) return; bank.items.forEach(function (it) { it.$p = 0; }); if (F.only) drawList(); else syncRows(); avail(); pmsg.textContent = ''; });
    $('#tq-make2').addEventListener('click', build);

    /* take n questions of one kind, spread as evenly as possible over the chosen lessons */
    function take(kind, n, ids, lv, skip, ok) {
      var on = {}, used = famUsed || {};
      ids.forEach(function (i) { on[i] = 1; });
      (skip || []).forEach(function (it) { var f = fam(it); if (f) used[f] = 1; });
      return P.take(bank.items.filter(function (it) { return it.y === kind && on[it.l] && (!lv || lvOf(it) === lv) && !(skip && skip.indexOf(it) !== -1) && (!ok || ok(it)); }), n, { memory: mem, used: used, stats: tally });
    }
    function byLesson(a, b) { return a.l - b.l || lvRank(a) - lvRank(b) || a.$o - b.$o; }
    /* the questions of one part: those already in hand (ticked), plus what the number of questions or the matrix row still
       asks for (levels first, then "any level" from what is left) */
    function pick(kind, ids, cap, notes, have, ok) {
      have = have || [];
      var res = have.slice(), r;
      if (!mxOn()) {
        var n = Math.max(0, Math.min(cap, parseInt($('#tq-n-' + kind).value, 10) || 0));
        if (n > have.length) { r = take(kind, n - have.length, ids, '', res, ok); if (notes && have.length + r.length < n) notes.push(T.short(T[kind], n, have.length + r.length)); res = res.concat(r); }
      } else {
        var w = mxWant(kind), extra = 0;
        LV.forEach(function (l) {
          var h = have.filter(function (it) { return lvOf(it) === l; }).length;
          if (h > w[l]) extra += h - w[l];
          if (w[l] > h) { r = take(kind, w[l] - h, ids, l, res, ok); if (notes && h + r.length < w[l]) notes.push(T.mxShort(T[kind], T.lvN[l], w[l], h + r.length)); res = res.concat(r); }
        });
        extra += have.filter(function (it) { return !lvOf(it); }).length;
        if (w['*'] > extra) { r = take(kind, w['*'] - extra, ids, '', res, ok); if (notes && extra + r.length < w['*']) notes.push(T.mxShort(T[kind], T.mxAny, w['*'], extra + r.length)); res = res.concat(r); }
      }
      return res.sort(byLesson).slice(0, cap);
    }

    var OPTION_ORDER = [0, 1, 2, 3];
    function makeVersions(items, mixOptions) {
      var count = +$('#tq-codes').value, mixQuestions = $('#tq-shuf-q').checked;
      var indices = items.map(function (_, i) { return i; });
      var groups = KINDS.map(function (k) { return indices.filter(function (i) { return items[i].y === k; }); });
      var eligible = mixOptions ? indices.filter(function (i) { return items[i].y === 'mc' && !items[i].x; }) : [];
      var codes = new Set();
      while (codes.size < count) codes.add(window.lmDocumentParts.randomCode());
      var seen = new Set();
      return Array.from(codes, function (code) {
        var ord, perm, signature;
        // Short sections may have fewer distinct arrangements than the number of requested codes.
        for (var tries = 0; tries < 200; tries++) {
          ord = [].concat.apply([], mixQuestions ? groups.map(shuffle) : groups);
          perm = {};
          eligible.forEach(function (i) { perm[i] = shuffle(OPTION_ORDER); });
          signature = JSON.stringify([ord, perm]);
          if (!seen.has(signature)) break;
        }
        var again = seen.has(signature);
        seen.add(signature);
        return { code: code, ord: ord, perm: perm, again: again };
      });
    }

    function build() {
      var ids = chosen(), picked = {}, notes = [], total = 0, h = hand();
      if (!bank || !ids.length) { msg.textContent = pmsg.textContent = T.needLesson; return; }
      if (mxOn()) mxSync();
      var mine = h && pickedOf().length > 0;   // nothing ticked yet: the computer picks by the numbers above, as before
      startPick();
      kinds().forEach(function (k) {
        picked[k] = mine ? pickedOf(k).sort(byLesson) : pick(k, ids, 60, notes);
        total += picked[k].length;
      });
      endPick(notes);
      if (h && !mine) notes.unshift(T.autoNote);
      if (!total) { msg.textContent = pmsg.textContent = notes.length > (h ? 1 : 0) ? notes.slice(h ? 1 : 0).join(' ') : T.needCount; return; }
      var withExpl = $('#tq-expl').checked;
      var items = [].concat.apply([], kinds().map(function (k) { return picked[k]; }));
      remember(items);
      var versions = makeVersions(items, $('#tq-shuf').checked && !withExpl), codes = versions.length;
      var same = versions.filter(function (v) { return v.again; }).length;
      if (same) notes.push(T.sameOrder(codes - same, codes));
      var title = $('#tq-title').value.trim() || T.titleV, sub = $('#tq-sub').value.trim();
      var duration = '', durationLabel = vi ? /^Thời gian làm bài:\s*(.+)$/i : /^Time allowed:\s*(.+)$/i;
      var subtitle = sub.split('·').map(function (part) { return part.trim(); }).filter(function (part) {
        var match = part.match(durationLabel);
        if (match) duration = match[1];
        return part && !match;
      }).join(' · ');
      var docs = [], keys = [];
      versions.forEach(function (version) {
        var code = version.code, blocks = [], key = { code: codes > 1 ? code : '', parts: [] };
        blocks.push('<header class="tq-head"><h2>' + esc(title) + '</h2>' + (subtitle ? '<p>' + esc(subtitle) + '</p>' : '') +
          '<p class="tq-fields"><span>' + (vi ? 'Họ, tên thí sinh' : 'Candidate name') + ': <i></i></span><span>' + (vi ? 'Số báo danh' : 'Candidate number') + ': <i></i></span><b class="tq-code">' + T.code + ': ' + code + '</b></p></header>');
        kinds().forEach(function (k) {
          var list = version.ord.filter(function (i) { return items[i].y === k; }); if (!list.length) return;
          var parts = window.lmDocumentParts, language = vi ? 'vi' : 'en';
          blocks.push(parts.heading(language, k, list.length));
          var kp = { title: parts.part(language, k, list.length).title, rows: [], y: k };
          list.forEach(function (i, qi) {
            var it = items[i];
            var body = '<div class="tq-stem"><b>' + T.q + ' ' + (qi + 1) + '.</b> ' + it.q + '</div>', ans = keyHtml(it);
            if (k === 'mc') {
              var idx = version.perm[i] || OPTION_ORDER;
              ans = 'ABCD'[idx.indexOf('ABCD'.indexOf(it.k))];
              body += '<div class="tq-opts c' + (it.c || 1) + '">' + idx.map(function (o, n) { return '<span><b>' + 'ABCD'[n] + '.</b> ' + it.o[o] + '</span>'; }).join('') + '</div>';
            } else if (k === 'tf') {
              body += '<div class="tq-statements">' + it.o.map(function (o, n) { return '<div><b>' + 'abcd'[n] + ')</b> ' + o + '</div>'; }).join('') + '</div>';
            } else if (k === 'sa') body += '<p class="tq-ans">' + T.ans + ': <i></i></p>';
            blocks.push('<div class="tq-q' + (k === 'tl' ? ' tq-tlq' : '') + '">' + body + '</div>');
            kp.rows.push({ n: qi + 1, a: ans, e: it.e, from: lessonTitle(it.l), wide: k !== 'mc', v: lvOf(it), src: it.nh && !it.m ? bank.src[it.s] : '' });
          });
          key.parts.push(kp);
        });
        docs.push({ blocks: blocks, code: code, duration: duration });
        keys.push(key);
      });
      // the answer key starts on a new page; with explanations, one block per question so the pages break between questions
      var kb = ['<header class="tq-head"><h2>' + T.key + '</h2><p>' + esc(title) + (sub ? ' · ' + esc(sub) : '') + '</p></header>'];
      keys.forEach(function (key) {
        if (key.code) kb.push('<h3 class="tq-part">' + T.keyOf + ' ' + key.code + '</h3>');
        key.parts.forEach(function (kp) {
          var lead = function (r) { return kp.y === 'sa' || kp.y === 'tl' ? '<b>' + T.ans + ':</b> <span class="tq-ka">' + r.a + '</span>' : '<b>' + r.a + '.</b>'; };
          if (withExpl || kp.y === 'tl') kb = kb.concat(['<p class="tq-kt" data-kwn><b>' + kp.title + '</b></p>'], kp.rows.map(function (r) { return '<ol class="tq-kx" start="' + r.n + '"><li>' + lead(r) + (withExpl && r.e ? ' ' + r.e : '') + '</li></ol>'; }));
          else kb.push('<div><p class="tq-kt"><b>' + kp.title + '</b></p><div class="tq-kg' + (kp.rows[0].wide ? ' wide' : '') + '">' + kp.rows.map(function (r) { return '<span><b>' + r.n + '.</b> ' + r.a + (r.v ? ' <small class="tq-kv">' + r.v + '</small>' : '') + '</span>'; }).join('') + '</div></div>');
        });
      });
      var mxc = {}; keys[0].parts.forEach(function (kp) { kp.rows.forEach(function (r) { if (r.v) mxc[r.v] = (mxc[r.v] || 0) + 1; }); });
      if (Object.keys(mxc).length) kb.push('<p class="tq-src"><b>' + T.mxLine + ':</b> ' + LV.filter(function (l) { return mxc[l]; }).map(function (l) { return T.lvN[l] + ' ' + mxc[l]; }).join(' · ') + '.</p>');
      var src = [], from = [];   // lessons; documents of the Ngân hàng câu hỏi the questions come from (their schools and authors are named)
      keys[0].parts.forEach(function (kp) { kp.rows.forEach(function (r) { if (src.indexOf(r.from) === -1) src.push(r.from); if (r.src && from.indexOf(r.src) === -1) from.push(r.src); }); });
      kb.push('<p class="tq-src"><b>' + T.from + ':</b> ' + src.map(esc).join('; ') + '.</p>');
      if (from.length) kb.push('<p class="tq-src"><b>' + T.fromNh + ':</b> ' + from.map(esc).join('; ') + '.</p>');
      docs.push({ blocks: kb, key: true, label: T.keyLbl });
      // shown as A4 pages, exactly as the PDF; download or print from the bar above the pages (assets/paper.js)
      out.innerHTML = '';
      if (!window.lmPaper) { msg.textContent = T.loadErr; return; }
      var paper = window.lmPaper.make({ docs: docs, file: window.lmPaper.slug(title) || (vi ? 'Đề kiểm tra' : 'Test'), title: title, teacher: true });
      var editTest = el('button', 'tool-link', vi ? 'Sửa thiết lập đề' : 'Edit test settings');
      editTest.type = 'button'; editTest.id = 'tq-edit';
      editTest.onclick = function () { gradeSel.focus(); app.scrollIntoView({ block: 'start' }); };
      out.appendChild(editTest);
      out.appendChild(paper.el);
      out.hidden = false;
      $('#tq-make').textContent = h ? T.again2 : T.again;
      msg.textContent = (notes.length ? notes.join(' ') + ' ' : '') + T.ready(total, codes); pmsg.textContent = '';
      printedSettings = settings(); printedMessage = msg.textContent;
      out.scrollIntoView({ block: 'start' });
    }
    $('#tq-make').addEventListener('click', build);

    /* ---------- live class test: the whole class answers on their phones, this screen (on the projector) fills in as they go ----------
     * Data lives for the length of the lesson in a small realtime database (Firebase REST API):
     *   live/<pin>/meta holds the question refs and mix = { q, o }: whether each phone shuffles the questions and the options.
     *   live/<pin>/p/<student id> = { n: name, a: { <original question index>: answer in original order }, d, t }
     * Every phone works out its own order (ownOrder in assets/live.js); "Versions" is for the printed test only.
     * Rooms opened before 24/12/2026 hold versions and assignments instead; they are still read here and in live.js.
     * Closing the class deletes it. */
    var DB = app.getAttribute('data-live');
    if (DB) (function () {
      var L = vi ? {
        go: '📺 Cho cả lớp làm trực tiếp', back: '📺 Mở lại màn hình lớp', noMc: 'Thầy cô nhập số câu cho ít nhất một phần, và chọn bài có câu hỏi của phần đó nhé.', err: 'Chưa kết nối được máy chủ lớp học. Thầy cô kiểm tra mạng rồi thử lại.',
        hint: 'Làm trực tiếp dùng các câu thầy cô đã chọn (hoặc số câu ở trên nếu để máy chọn ngẫu nhiên), tối đa 30 câu nhiều lựa chọn, 10 câu đúng sai, 12 câu trả lời ngắn; câu tự luận không dùng được. Khi tích hai ô đảo ở trên, mỗi học sinh nhận một thứ tự riêng trên máy của mình; số mã đề chỉ dùng cho bản in. Điểm tính như đề thi tốt nghiệp rồi quy về thang 10.', parts: ['nhiều lựa chọn', 'đúng sai', 'trả lời ngắn'], stT: 'Đúng', stF: 'Sai', keyIs: 'Đáp số đúng',
        at: 'Vào bài', pin: 'Mã bài kiểm tra', scan: 'Quét QR và nhập mã bài kiểm tra, hoặc mở link để vào bài.', rejoin: 'Học sinh có thể dùng QR hoặc link để vào lại.', joined: 'đã vào lớp', nobody: 'Chưa có ai vào. Học sinh mở địa chỉ trên bằng điện thoại.', min: 'Thời gian (phút)', start: '▶ Bắt đầu', end: '■ Kết thúc', close: 'Đóng lớp', full: '⛶ Toàn màn hình',
        minShort: 'phút', hideAns: 'Thu gọn bảng', showAns: 'Hiện đáp án từng câu', awayMany: 'Rời trang từ 3 lần', show: 'Hiện đúng sai', hide: 'Ẩn đúng sai', anon: 'Ẩn tên', named: 'Hiện tên', done: 'đã nộp', name: 'Học sinh', score: 'Điểm', right: '% đúng', q: 'Câu', stu: 'HS',
        sureEnd: 'Kết thúc bài làm của cả lớp ngay bây giờ?', sureClose: 'Đóng lớp sẽ xoá toàn bộ bài làm của lớp này. Thầy cô đã chép điểm chưa?', leave: 'Lớp đang mở.',
        ended: 'Đã kết thúc', n: 'Số bài', mean: 'Trung bình', med: 'Trung vị', pass: 'Từ 5 trở lên', hard: 'Câu sai nhiều nhất', tap: 'Bấm vào số câu để chiếu câu hỏi và xem lớp chọn gì.', order: 'Bảng dùng thứ tự câu và phương án gốc, nên số câu trên máy học sinh có thể khác.',
        mix: { qo: 'Mỗi học sinh nhận thứ tự câu hỏi và phương án riêng.', q: 'Mỗi học sinh nhận thứ tự câu hỏi riêng.', o: 'Mỗi học sinh nhận thứ tự phương án riêng.', '': 'Cả lớp làm cùng một thứ tự câu hỏi và phương án.' },
        copy: 'Chép bảng điểm', copied: 'Đã chép', toSc: 'Viết nhận xét gửi phụ huynh', toScDone: 'Đã đưa điểm xuống mục Phân tích điểm ở dưới.', chose: 'lượt chọn', blank: 'Chưa trả lời', x: 'Đóng', expl: 'Giải thích',
        away: 'Rời trang', awayTip: 'Số lần em rời khỏi trang (mở ứng dụng khác, chuyển thẻ, tải lại) trong lúc làm bài. Học sinh được báo trước điều này. Một hai lần có thể do điện thoại; nhiều lần thì thầy cô nên hỏi lại em.'
      } : {
        go: '📺 Run it live for the class', back: '📺 Back to the class screen', noMc: 'Enter a number of questions for at least one part, and choose lessons that have questions of that kind.', err: 'Could not reach the class server. Check your connection and try again.',
        hint: 'The live test uses the questions you picked (or the numbers above when the computer picks at random), up to 30 multiple choice, 10 true/false and 12 short answer; written questions cannot be used. With the two shuffle boxes ticked, every student gets their own order on their device; the number of versions is for the printed test only. Marks follow the graduation exam and are scaled to 10.', parts: ['multiple choice', 'true/false', 'short answer'], stT: 'True', stF: 'False', keyIs: 'Correct answer',
        at: 'Join the test', pin: 'Test code', scan: 'Scan the QR code and enter the test code, or open the link to join.', rejoin: 'Students can use the QR code or link to rejoin.', joined: 'joined', nobody: 'Nobody yet. Students open the address above on their phones.', min: 'Time (minutes)', start: '▶ Start', end: '■ End', close: 'Close class', full: '⛶ Full screen',
        minShort: 'min', hideAns: 'Collapse the board', showAns: 'Show each answer', awayMany: 'Left the page 3+ times', show: 'Show right/wrong', hide: 'Hide right/wrong', anon: 'Hide names', named: 'Show names', done: 'handed in', name: 'Student', score: 'Score', right: '% right', q: 'Q', stu: 'S',
        sureEnd: 'End the test for the whole class now?', sureClose: 'Closing the class deletes all of its answers. Have you copied the scores?', leave: 'The class is still open.',
        ended: 'Finished', n: 'Papers', mean: 'Mean', med: 'Median', pass: '5 or above', hard: 'Most missed', tap: 'Click a question number to show the question and what the class chose.', order: 'The board uses the original question and option order, so question numbers on students’ devices can differ.',
        mix: { qo: 'Every student gets their own order of questions and options.', q: 'Every student gets their own order of questions.', o: 'Every student gets their own order of options.', '': 'The whole class gets the same order of questions and options.' },
        copy: 'Copy the scores', copied: 'Copied', toSc: 'Write notes to parents', toScDone: 'The scores are now in “Analyse class scores” below.', chose: 'chose', blank: 'No answer', x: 'Close', expl: 'Explanation',
        away: 'Left page', awayTip: 'How many times the student left the page (another app, another tab, reloading) while working. Students are told about this beforehand. Once or twice can be the phone; many times is worth a quiet word.'
      };
      var room = null, ov = null, es = null, pollT = 0, tickT = 0, lastSync = 0, queued = false, KEY = 'lm-live-host';
      var btn = el('button', 'btn btn-outline'); btn.type = 'button'; btn.id = 'tq-live'; btn.textContent = L.go;
      $('.tool-actions', app).appendChild(btn);
      $('.tool-actions', app).parentNode.insertBefore(el('p', 'tool-mini', L.hint), $('#tq-msg'));
      function fb(method, path, body) {
        return fetch(DB + '/live/' + path + '.json', { method: method, body: body === undefined ? undefined : JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
      }
      function fail() { msg.textContent = L.err; }
      /* Tell the classroom API about a new room, so a room nobody closes is deleted from Firebase after about a day
         (Firebase cannot list rooms; see tidyPrivacy in api/src/index.js). text/plain keeps it a simple request. */
      function registerRoom(api, pin) {
        if (api) fetch(api + '/v1/live/room', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ code: pin }), keepalive: true }).catch(function () {});
      }
      function newPin(k) { var pin = String(Math.floor(100000 + Math.random() * 900000)); return fb('GET', pin + '/meta').then(function (m) { return m && k < 5 ? newPin(k + 1) : pin; }); }
      function create() {
        var ids = chosen();
        if (!bank || !ids.length) { msg.textContent = T.needLesson; return; }
        var caps = { mc: 30, tf: 10, sa: 12 }, list = [], skip = 0, live = function (it) { return !it.nl; };   // nl: a short answer that is not a number
        if (mxOn()) mxSync();
        if (hand() && pickedOf().length) {
          ['mc', 'tf', 'sa'].forEach(function (k) { var mine = pickedOf(k).sort(byLesson), ok = mine.filter(live); skip += mine.length - ok.length; list = list.concat(ok.slice(0, caps[k])); });
          skip += pickedOf('tl').length;
        } else { startPick(); ['mc', 'tf', 'sa'].forEach(function (k) { list = list.concat(pick(k, ids, caps[k], null, null, live)); }); famUsed = null; }
        if (!list.length) { msg.textContent = L.noMc; return; }
        remember(list);
        var bankId = gradeSel.value, title = ($('#tq-title').value || '').trim().slice(0, 80);
        var mix = { q: $('#tq-shuf-q').checked, o: $('#tq-shuf').checked };
        btn.disabled = true;
        newPin(0).then(function (pin) {
          return fb('PUT', pin + '/meta', { state: 'lobby', bank: bankId, lang: vi ? 'vi' : 'en', ids: list.map(function (it) { return it.ref; }), mix: mix, min: 15, left: 0, title: title, t: { '.sv': 'timestamp' } })
            .then(function () { registerRoom((app.getAttribute('data-api') || '').replace(/\/+$/, ''), pin); open({ pin: pin, bankId: bankId, items: list, codes: [], mix: mix, assignments: {}, min: 15, state: 'lobby', left: 0 }); if (skip) msg.textContent = T.liveSkip(skip); });
        }).catch(fail).then(function () { btn.disabled = false; });
      }
      btn.addEventListener('click', function () { if (room) { ov.hidden = false; d.documentElement.classList.add('lv-open'); } else create(); });

      function open(r) {
        room = r; room.P = {}; room.reveal = false; room.anon = false; room.compact = false;
        var joinAddress = app.getAttribute('data-join');
        room.link = new URL(/^https?:\/\//.test(joinAddress) ? joinAddress : 'https://' + joinAddress + '/');
        room.link.searchParams.set('m', room.pin);
        try { sessionStorage.setItem(KEY, JSON.stringify({ pin: r.pin, bankId: r.bankId, codes: r.codes })); } catch (e) {}
        ov = el('div', 'lv'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
        d.body.appendChild(ov); d.documentElement.classList.add('lv-open');
        btn.textContent = L.back; msg.textContent = '';
        window.addEventListener('beforeunload', warn);
        listen(); frame();
        if (room.state === 'run') { room.endAt = Date.now() + room.left * 1000; tickT = setInterval(tick, 1000); tick(); }
      }
      function warn(e) { e.preventDefault(); e.returnValue = L.leave; return L.leave; }
      function setDeep(o, ks, v) {
        for (var i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null || typeof o[ks[i]] !== 'object') o[ks[i]] = {}; o = o[ks[i]]; }
        if (v === null) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = v;
      }
      function listen() {
        var seq = 0;   // a poll answer that was already on its way when a newer stream event arrived is stale: drop it
        var poll = function () { if (!room) return; var at = seq; fb('GET', room.pin + '/p').then(function (p) { if (room && at === seq) { room.P = p || {}; draw(); } }, function () {}); };
        if (window.EventSource) {
          try {
            es = new EventSource(DB + '/live/' + room.pin + '/p.json');
            var on = function (patch) {
              return function (e) {
                if (!room) return;
                seq++;
                var m = JSON.parse(e.data), ks = m.path.split('/').filter(Boolean);
                if (!ks.length && !patch) room.P = m.data || {};
                else if (patch && m.data && typeof m.data === 'object') Object.keys(m.data).forEach(function (k) { setDeep(room.P, ks.concat(k.split('/')), m.data[k]); });
                else setDeep(room.P, ks, m.data);
                draw();
              };
            };
            es.addEventListener('put', on(false)); es.addEventListener('patch', on(true));
          } catch (e) { es = null; }
        }
        pollT = setInterval(poll, es ? 6000 : 3000); poll();   // the stream is the fast path; this keeps the board right if it stalls
      }
      function players() { return Object.keys(room.P).map(function (id) { var p = room.P[id] || {}; p.id = id; return p; }).filter(function (p) { return typeof p.n === 'string'; }).sort(function (a, b) { return (a.t || 0) - (b.t || 0); }); }
      function assign(r, ps) {
        var counts = r.codes.map(function () { return 0; }), changes = {};
        if (!counts.length) return changes;
        Object.values(r.assignments).forEach(function (v) { if (counts[v] != null) counts[v]++; });
        var unassigned = ps.filter(function (p) { return !Object.prototype.hasOwnProperty.call(r.assignments, p.id); });
        shuffle(unassigned).forEach(function (p) {
          var fewest = Math.min.apply(null, counts);
          var available = counts.map(function (_, i) { return i; }).filter(function (i) { return counts[i] === fewest; });
          var v = available[Math.floor(Math.random() * available.length)];
          counts[v]++; changes[p.id] = v;
        });
        return changes;
      }
      function assignLate(r, ps) {
        if (!r.assigned || r.state !== 'run' || r.assigning || r.ending) return;
        var changes = r.pendingAssignments || assign(r, ps), updates = {};
        if (!Object.keys(changes).length) return;
        Object.keys(changes).forEach(function (id) { updates['assignments/' + id] = changes[id]; });
        r.pendingAssignments = changes;
        r.assigning = fb('PATCH', r.pin + '/meta', updates).then(function () {
          Object.assign(r.assignments, changes); r.pendingAssignments = null;
        }, function () {}).finally(function () { r.assigning = null; if (!r.pendingAssignments && room === r) draw(); });
      }
      /* marks as in the graduation exam: 0.25 per multiple choice, up to 1 per true/false question (0.1, 0.25, 0.5, 1 for 1 to 4 right statements), 0.5 per short answer */
      var MAXP = { mc: 0.25, tf: 1, sa: 0.5 };
      function num(s) { s = String(s).replace(/\s/g, '').replace(',', '.'); return s === '' ? NaN : Number(s); }
      function ans(p, i) { return p.a && p.a[i] != null ? String(p.a[i]) : ''; }
      function has(it, a) { return it.y === 'tf' ? /[TF]/.test(a) : a.trim() !== ''; }
      function tfRight(it, a) { var c = 0; for (var j = 0; j < 4; j++) if (a.charAt(j) === it.k.charAt(j)) c++; return c; }
      function pts(it, a) {
        if (!has(it, a)) return 0;
        if (it.y === 'mc') return a === it.k ? 0.25 : 0;
        if (it.y === 'tf') return [0, 0.1, 0.25, 0.5, 1][tfRight(it, a)];
        var v = num(a), w = num(it.k); return !isNaN(v) && Math.abs(v - w) < 1e-9 ? 0.5 : 0;
      }
      function total(p) { var c = 0; room.items.forEach(function (it, i) { c += pts(it, ans(p, i)); }); return c; }
      function s10(p) { return total(p) / room.items.reduce(function (s, it) { return s + MAXP[it.y]; }, 0) * 10; }
      function legend() {
        var out = [], from = 0;
        ['mc', 'tf', 'sa'].forEach(function (k, j) { var c = room.items.filter(function (it) { return it.y === k; }).length; if (c) { out.push(L.q + ' ' + (from + 1) + (c > 1 ? '–' + (from + c) : '') + ': ' + L.parts[j]); from += c; } });
        return out.length > 1 ? out.join(' · ') + '. ' : '';
      }
      function mixText() { return L.mix[(room.mix.q ? 'q' : '') + (room.mix.o ? 'o' : '')]; }
      function pinText() { return room.pin.slice(0, 3) + ' ' + room.pin.slice(3); }
      function clock() { var s = Math.max(0, room.left | 0), m = Math.floor(s / 60); return (m < 10 ? '0' : '') + m + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }

      /* the frame is rebuilt when the stage changes (lobby, running, finished); the board inside it on every answer */
      function frame() {
        var st = room.state, qr = $('#lv-qr');
        var link = '<a href="' + esc(room.link.href) + '" target="_blank" rel="noopener">' + esc(room.link.host + room.link.pathname + room.link.search) + '</a>';
        var b = function (id, label, cls) { return '<button type="button" class="btn ' + (cls || 'btn-outline') + '" id="' + id + '">' + label + '</button>'; };
        ov.innerHTML = '<header class="lv-top">' + (st === 'run' && qr ? '<div class="lv-qr lv-qr-small">' + qr.innerHTML + '</div>' : '') +
          '<div class="lv-join">' + (st === 'lobby' ? L.at : link) + ' · ' + L.pin + ' <b class="lv-pin">' + pinText() + '</b>' +
          (st === 'run' ? '<small>' + L.rejoin + '</small>' : '') + '</div>' +
          '<div class="lv-clock" id="lv-clock">' + (st === 'run' ? clock() : st === 'end' ? L.ended : '') + '</div><div class="lv-btns">' +
          (st === 'lobby' ? b('lv-start', L.start, ' ') : '') + (st === 'run' ? b('lv-reveal', room.reveal ? L.hide : L.show) : '') + (st !== 'lobby' ? b('lv-anon', room.anon ? L.named : L.anon) + b('lv-compact', room.compact ? L.showAns : L.hideAns) : '') +
          (st === 'run' ? b('lv-end', L.end, ' ') : '') + (st === 'end' ? b('lv-copy', L.copy) + b('lv-tosc', L.toSc, ' ') : '') + (d.documentElement.requestFullscreen ? b('lv-full', L.full) : '') + (st !== 'run' ? b('lv-close', L.close) : '') +
          '</div></header><main class="lv-main">' +
          (st === 'lobby' ? '<div class="lv-lobby"><div class="lv-qr">' + (qr ? qr.innerHTML : '') + '</div><div><p class="lv-big">' + link + '</p><p class="lv-code">' + pinText() + '</p><p>' + L.scan + '</p>' +
            '<p class="lv-minrow"><label>' + L.min + ' <input type="number" id="lv-min" min="1" max="120" value="' + room.min + '" inputmode="numeric"></label> · ' + room.items.length + ' ' + L.q.toLowerCase() + '</p>' +
            '<p class="lv-mins" role="group" aria-label="' + esc(L.min) + '">' + [5, 10, 15, 20, 30, 45].map(function (m) { return '<button type="button" class="btn btn-outline" data-min="' + m + '" aria-pressed="' + (m === room.min) + '">' + m + ' ' + L.minShort + '</button>'; }).join('') + '</p>' + (room.mix ? '<p id="lv-mix">' + mixText() + '</p>' : '') + '</div></div><p class="lv-count" id="lv-count"></p><div class="lv-names" id="lv-names"></div>'
            : '<p class="lv-count" id="lv-count"></p><div id="lv-stats"></div><div class="lv-scroll"><table class="lv-board" id="lv-board"></table></div><p class="lv-tip"' + (room.compact ? ' hidden' : '') + '>' + legend() + L.tap + (room.codes.length || (room.mix && (room.mix.q || room.mix.o)) ? ' ' + L.order : '') + '</p>') +
          '</main>';
        var on = function (id, fn) { var x = $('#' + id, ov); if (x) x.addEventListener('click', fn); };
        on('lv-start', begin); on('lv-end', function () { if (window.confirm(L.sureEnd)) finish(); });
        on('lv-reveal', function () { room.reveal = !room.reveal; frame(); }); on('lv-anon', function () { room.anon = !room.anon; frame(); });
        on('lv-compact', function () { room.compact = !room.compact; frame(); });   // only names, scores and times left (25/12/2026, owner)
        on('lv-full', function () { if (d.fullscreenElement) d.exitFullscreen(); else d.documentElement.requestFullscreen().catch(function () {}); });
        on('lv-close', close); on('lv-copy', copy); on('lv-tosc', toScores);
        /* quick choices for the time before Start (25/12/2026, owner: "thêm nút chọn số phút trước khi bắt đầu"); the box stays for any other number */
        var minBox = $('#lv-min', ov), mins = Array.prototype.slice.call(ov.querySelectorAll('.lv-mins button'));
        var markMin = function () { var v = parseInt(minBox.value, 10); mins.forEach(function (x) { x.setAttribute('aria-pressed', String(+x.getAttribute('data-min') === v)); }); };
        mins.forEach(function (x) { x.addEventListener('click', function () { minBox.value = x.getAttribute('data-min'); room.min = +minBox.value; markMin(); }); });
        if (minBox) minBox.addEventListener('input', markMin);
        draw();
      }
      function draw() { if (queued || !room) return; queued = true; setTimeout(function () { queued = false; if (room) paint(); }, 150); }
      function paint() {
        var ps = players(), st = room.state, n = room.items.length, cnt = $('#lv-count', ov);
        var who = function (p, i) { return room.anon ? L.stu + ' ' + (i + 1) : esc(p.n); };
        if (st === 'lobby') {
          cnt.textContent = ps.length ? ps.length + ' ' + L.joined : L.nobody;
          $('#lv-names', ov).innerHTML = ps.map(function (p) { return '<span>' + esc(p.n) + '</span>'; }).join('');
          return;
        }
        assignLate(room, ps);
        var show = room.reveal || st === 'end', done = ps.filter(function (p) { return p.d; }).length;
        var showCode = st === 'end' && room.codes.length > 0;
        cnt.textContent = ps.length + ' ' + L.joined + ' · ' + done + ' ' + L.done;
        ps.forEach(function (p, i) { p.i = i; });
        if (show) ps = ps.slice().sort(function (a, b) { return total(b) - total(a) || a.i - b.i; });
        var okBy = room.items.map(function (it, i) { return ps.reduce(function (s, p) { return s + pts(it, ans(p, i)) / MAXP[it.y]; }, 0); });
        $('#lv-board', ov).innerHTML = '<thead><tr><th>#</th><th class="l">' + L.name + '</th>' + (showCode ? '<th>' + T.code + '</th>' : '') + (room.compact ? '' : room.items.map(function (it, i) { return '<th><button type="button" class="k-' + it.y + '" data-q="' + i + '">' + (i + 1) + '</button></th>'; }).join('')) + (show ? '<th>' + L.score + '</th>' : '') + '<th class="lv-away" title="' + esc(L.awayTip) + '">' + L.away + '</th></tr></thead><tbody>' +
          ps.map(function (p, r) {
            var code = room.assigned ? room.codes[room.assignments[p.id]] : p.v;
            return '<tr><td>' + (r + 1) + '</td><td class="l">' + who(p, p.i) + (p.d ? ' <span class="lv-done" title="' + L.done + '">✓</span>' : '') + '</td>' + (showCode ? '<td>' + esc(code || '—') + '</td>' : '') + (room.compact ? [] : room.items).map(function (it, i) {
              var a = ans(p, i), on = has(it, a), g = on ? pts(it, a) / MAXP[it.y] : 0;
              return '<td class="' + (!on ? '' : !show ? 'on' : g === 1 ? 'ok' : g === 0 ? 'no' : 'half') + '">' + (show && on ? (it.y === 'mc' ? a : it.y === 'tf' ? tfRight(it, a) + '/4' : g ? '✓' : '✗') : '') + '</td>';
            }).join('') + (show ? '<td class="s">' + fmt(s10(p), 1) + '</td>' : '') + '<td class="lv-away' + (p.o >= 3 ? ' hi' : '') + '">' + (typeof p.o === 'number' ? p.o : '') + '</td></tr>';
          }).join('') + '</tbody>' + (show && ps.length && !room.compact ? '<tfoot><tr><td></td><td class="l"' + (showCode ? ' colspan="2"' : '') + '>' + L.right + '</td>' + okBy.map(function (c) { var pc = Math.round(100 * c / ps.length); return '<td class="' + (pc < 50 ? 'lo' : '') + '">' + pc + '</td>'; }).join('') + '<td></td><td></td></tr></tfoot>' : '');
        var stats = $('#lv-stats', ov);
        if (st === 'end' && ps.length) {
          var xs = ps.map(s10).sort(function (a, b) { return a - b; }), m = xs.length, mean = xs.reduce(function (a, b) { return a + b; }, 0) / m, med = m % 2 ? xs[(m - 1) / 2] : (xs[m / 2 - 1] + xs[m / 2]) / 2;
          var hard = okBy.map(function (c, i) { return { i: i, c: c }; }).sort(function (a, b) { return a.c - b.c; }).slice(0, 3).filter(function (h) { return h.c < ps.length - 1e-9; }).map(function (h) { return L.q + ' ' + (h.i + 1) + ' (' + Math.round(100 * h.c / ps.length) + '%)'; }).join(', ');
          var box = function (l, v) { return '<div class="sc-stat"><b>' + v + '</b><span>' + l + '</span></div>'; };
          stats.innerHTML = '<div class="sc-stats">' + box(L.n, m) + box(L.mean, fmt(mean)) + box(L.med, fmt(med)) + box(L.pass, Math.round(100 * xs.filter(function (x) { return x >= 5; }).length / m) + '%') +
            (ps.some(function (p) { return typeof p.o === 'number'; }) ? box(L.awayMany, ps.filter(function (p) { return p.o >= 3; }).length) : '') + '</div>' + (hard ? '<p class="lv-hard"><b>' + L.hard + ':</b> ' + hard + '</p>' : '');
        } else stats.innerHTML = '';
      }
      ov = null;
      d.addEventListener('click', function (e) {
        if (!room || !ov) return;
        var t = e.target.closest ? e.target.closest('.lv-board button[data-q], .lv-qbox [data-x]') : null;
        if (!t) return;
        if (t.hasAttribute('data-x')) { $('.lv-qwrap', ov).remove(); return; }
        var i = +t.getAttribute('data-q'), it = room.items[i], ps = players(), show = room.reveal || room.state === 'end';
        var wrap = el('div', 'lv-qwrap'), none = ps.filter(function (p) { return !has(it, ans(p, i)); }).length, body;
        var bar = function (c) { return '<span class="lv-bar" style="width:' + (ps.length ? 100 * c / ps.length : 0) + '%"></span>'; };
        if (it.y === 'mc') body = it.o.map(function (o, k) {
          var c = ps.filter(function (p) { return ans(p, i) === 'ABCD'[k]; }).length;
          return '<li class="' + (show && 'ABCD'[k] === it.k ? 'ok' : '') + '">' + bar(c) + '<b>' + 'ABCD'[k] + '.</b> <span>' + o + '</span><i>' + c + '</i></li>';
        }).join('');
        else if (it.y === 'tf') body = it.o.map(function (o, k) {
          var t = ps.filter(function (p) { return ans(p, i).charAt(k) === 'T'; }).length, f = ps.filter(function (p) { return ans(p, i).charAt(k) === 'F'; }).length;
          return '<li>' + bar(it.k.charAt(k) === 'T' ? t : f) + '<b>' + 'abcd'[k] + ')</b> <span>' + o + '</span><i>' + (show ? '<u>' + (it.k.charAt(k) === 'T' ? L.stT : L.stF) + '</u> · ' : '') + L.stT + ' ' + t + ' · ' + L.stF + ' ' + f + '</i></li>';
        }).join('');
        else {
          var tally = {}; ps.forEach(function (p) { var a = ans(p, i).trim(); if (a) tally[a] = (tally[a] || 0) + 1; });
          body = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).slice(0, 8).map(function (a) {
            return '<li class="' + (show && pts(it, a) ? 'ok' : '') + '">' + bar(tally[a]) + '<span>' + esc(a) + '</span><i>' + tally[a] + '</i></li>';
          }).join('') + (show ? '<li class="ok"><b>' + L.keyIs + ':</b> <span>' + esc(it.k) + '</span></li>' : '');
        }
        wrap.innerHTML = '<div class="lv-qbox"><button type="button" class="btn btn-outline lv-x" data-x="1">' + L.x + '</button><div class="lv-qtext"><b>' + T.q + ' ' + (i + 1) + '.</b> ' + it.q + '</div><ol class="lv-opts">' + body + '</ol><p class="lv-none">' + L.blank + ': ' + none + '</p>' + (room.state === 'end' && it.e ? '<div class="lv-expl"><b>' + L.expl + ':</b> ' + it.e + '</div>' : '') + '</div>';
        var old = $('.lv-qwrap', ov); if (old) old.remove();
        ov.appendChild(wrap); drawMath(wrap);
      });
      function begin() {
        var r = room, start = $('#lv-start', ov), closeButton = $('#lv-close', ov);
        r.min = Math.max(1, Math.min(120, parseInt($('#lv-min', ov).value, 10) || 15));
        start.disabled = closeButton.disabled = true;
        var prepare = r.startUpdate ? Promise.resolve(r.startUpdate) : fb('GET', r.pin + '/p').then(function (p) {
          r.P = p || {};
          var updates = { state: 'run', min: r.min, left: r.min * 60 };
          var assignments = r.assigned ? assign(r, players()) : {};
          if (Object.keys(assignments).length) updates.assignments = assignments;
          return (r.startUpdate = updates);
        });
        prepare.then(function (updates) {
          return fb('PATCH', r.pin + '/meta', updates).then(function () {
            r.assignments = updates.assignments || {}; r.state = 'run'; r.left = updates.left;
            r.endAt = Date.now() + r.left * 1000; lastSync = Date.now();
            frame(); tickT = setInterval(tick, 1000);
          });
        }).catch(function () {
          start.disabled = closeButton.disabled = false; $('#lv-clock', ov).textContent = L.err;
        });
      }
      function tick() {
        if (!room || room.state !== 'run' || room.ending) return;
        room.left = Math.max(0, Math.round((room.endAt - Date.now()) / 1000));
        var c = $('#lv-clock', ov); if (c) { c.textContent = clock(); c.classList.toggle('low', room.left <= 60); }
        if (room.left <= 0) return finish();
        if (Date.now() - lastSync >= 5000) { lastSync = Date.now(); fb('PATCH', room.pin + '/meta', { left: room.left }).catch(function () {}); }
      }
      function finish() {
        var r = room, end = $('#lv-end', ov);
        if (r.ending) return;
        r.ending = true; end.disabled = true;
        Promise.resolve(r.assigning).then(function () {
          return fb('PATCH', r.pin + '/meta', { state: 'end', left: 0 });
        }).then(function () {
          if (r.pendingAssignments) return fb('GET', r.pin + '/meta/assignments').then(function (assignments) {
            r.assignments = assignments || {};
          }, function () {});
        }).then(function () {
          clearInterval(tickT); r.state = 'end'; r.left = 0;
          frame();
        }, function () { r.ending = false; end.disabled = false; $('#lv-clock', ov).textContent = L.err; });
      }
      function rows() { return players().map(function (p) { return p.n.replace(/\s+/g, ' ').trim() + '\t' + fmt(s10(p)); }); }
      function copy() { var c = $('#lv-copy', ov); if (navigator.clipboard) navigator.clipboard.writeText(rows().join('\n')).then(function () { c.textContent = '✓ ' + L.copied; }, function () {}); }
      function toScores() {
        var box = $('#sc-in'); if (!box) return;
        box.value = rows().join('\n'); $('#sc-max').value = 10; $('#sc-run').click();
        ov.hidden = true; d.documentElement.classList.remove('lv-open'); if (d.fullscreenElement) d.exitFullscreen();
        msg.textContent = L.toScDone; $('#sc-app').scrollIntoView({ block: 'start' });
        var back = el('button', 'btn lv-back'); back.type = 'button'; back.textContent = L.back;   // the class is still open: one tap brings its screen back
        back.addEventListener('click', function () { back.remove(); if (ov) { ov.hidden = false; d.documentElement.classList.add('lv-open'); } });
        d.body.appendChild(back);
      }
      function close() {
        if (!window.confirm(L.sureClose)) return;
        clearInterval(pollT); clearInterval(tickT); if (es) es.close(); es = null;
        fb('DELETE', room.pin).catch(function () {});
        try { sessionStorage.removeItem(KEY); } catch (e) {}
        window.removeEventListener('beforeunload', warn);
        var bk = $('.lv-back'); if (bk) bk.remove();
        ov.remove(); ov = null; room = null; d.documentElement.classList.remove('lv-open'); if (d.fullscreenElement) d.exitFullscreen();
        btn.textContent = L.go;
      }
      /* the page was reloaded by mistake in the middle of a lesson: pick the class up again */
      try {
        var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
        if (saved && saved.pin) fb('GET', saved.pin + '/meta').then(function (m) {
          if (!m || !m.ids) { sessionStorage.removeItem(KEY); return; }
          return loadRefs(saved.bankId, [].concat(m.ids)).then(function (items) {
            var codes = saved.codes || (m.versions || []).map(function (v) { return v.code; }).filter(Boolean);
            open({ pin: saved.pin, bankId: saved.bankId, items: items, codes: codes, mix: m.mix, assigned: !!m.assigned, assignments: m.assignments || {}, min: m.min || 15, state: m.state, left: m.left || 0 });
          });
        }).catch(function () {});
      } catch (e) {}
    })();
    return {
      ready: function () { return !!bank; },
      bankId: function () { return gradeSel.value; },
      lessonTitle: lessonTitle,
      field: function (what) { return what === 'lessons' ? $('input[data-ch]', tree) || gradeSel : what === 'counts' ? $('#tq-n-mc') : gradeSel; },
      /* minutes the chosen questions take, on average (fn: minutes of one question) */
      estimate: function (fn) {
        if (!bank) return 0;
        var on = onMap(), mine = hand() ? pickedOf() : [], mins = 0;
        if (!Object.keys(on).length) return 0;
        if (mine.length) return Math.round(mine.reduce(function (s, it) { return s + fn(it); }, 0));
        kinds().forEach(function (k) {
          var pool = bank.items.filter(function (it) { return it.y === k && on[it.l]; });
          var n = Math.min(pool.length, mxOn() ? Object.values(mxWant(k)).reduce(function (a, b) { return a + b; }, 0) : parseInt($('#tq-n-' + k).value, 10) || 0);
          if (n) mins += n * pool.reduce(function (s, it) { return s + fn(it); }, 0) / pool.length;
        });
        return Math.round(mins);
      },
      /* the questions of the assignment: those ticked by hand, else picked by the numbers or the matrix */
      collect: function (cap) {
        var ids = chosen(), notes = [], items = [], h = hand();
        if (!bank) return { error: 'bank' };
        if (!ids.length) return { error: 'lessons' };
        if (mxOn()) mxSync();
        var mine = h && pickedOf().length > 0;
        startPick();
        kinds().forEach(function (k) { items = items.concat(mine ? pickedOf(k).sort(byLesson) : pick(k, ids, cap || 40, notes)); });
        endPick(notes);
        if (!items.length) return { error: 'count', notes: notes };
        return { items: items, notes: notes, mine: mine };
      },
      remember: function (items) { if (mem) remember(items); }
    };
    })();
  }
  window.lmTestBuilder = function (appEl, opts) { return testBuilder(appEl, null, Object.assign({}, opts, { assign: true })); };
  if ($('#tq-app') && $('#tq-out')) testBuilder($('#tq-app'), $('#tq-out'), {});

  /* ================= 2. class scores ================= */
  var sc = $('#sc-app');
  if (sc) (function () {
    var F = window.lmFeedback, names = F ? F.bands.map(function (b) { return b[1]; }) : [];
    /* one comment per student, written to the parents: what the score says, then how to walk beside the child */
    var C = vi ? [
      'Bài này còn khó với con, con chưa nắm được phần cơ bản. Con rất cần bố mẹ ở bên lúc này: mỗi tối bố mẹ ngồi cùng con 15 phút, cùng xem lại một ví dụ mẫu và động viên con làm lại từng bài nhỏ. Thầy cô sẽ kèm thêm cho con ở lớp.',
      'Con đã làm được một phần, chỉ còn thiếu một chút nữa là đạt. Bố mẹ hãy ghi nhận sự cố gắng của con, cùng con xem lại những câu sai và hỏi con chỗ nào còn thấy khó. Có bố mẹ đồng hành, con sẽ sớm vượt mức 5.',
      'Con đã nắm được kiến thức cơ bản. Bố mẹ hãy khen con vì điều đó, rồi khuyến khích con luyện đều mỗi ngày một ít để làm bài chắc tay hơn. Thỉnh thoảng bố mẹ nhờ con giảng lại một bài, con sẽ nhớ rất lâu.',
      'Con hiểu bài khá tốt, đây là kết quả đáng mừng. Bố mẹ hãy chia vui với con và hỏi con câu nào con thấy tiếc nhất. Thêm một chút cẩn thận khi soát bài, con hoàn toàn có thể lên mức Giỏi.',
      'Con nắm bài chắc và làm bài cẩn thận. Bố mẹ hãy nói cho con biết bố mẹ tự hào về sự chăm chỉ của con, và khuyến khích con thử sức với những bài khó hơn một chút.',
      'Con làm bài xuất sắc và hiểu sâu kiến thức. Bố mẹ hãy cùng con mừng thành quả này, hỏi con đã học như thế nào, và động viên con giúp đỡ các bạn trong lớp.',
      'Con đạt điểm tuyệt đối, một kết quả rất đáng tự hào. Bố mẹ hãy dành cho con một lời khen thật ấm áp vì sự nỗ lực, không chỉ vì điểm số, để con giữ được niềm vui học toán lâu dài.'
    ] : [
      'This unit is still hard for {N}, and the basics are not in place yet. {N} needs you close by right now: sit together for 15 minutes each evening, look at one worked example and encourage one small exercise at a time. We will give extra help in class too.',
      '{N} can do part of the work and is only a little short of a pass. Please notice the effort, go through the wrong answers together and ask which parts still feel hard. With you alongside, {N} will soon be above 5.',
      '{N} has the basics in place. Please praise that, then encourage a little practice every day so the work becomes secure. Now and then, ask {N} to explain a lesson to you: it will stick for a long time.',
      '{N} understands the unit well, which is good news. Share the joy, and ask which question {N} most regrets. With a little more care when checking, a very good result is well within reach.',
      '{N} knows the unit securely and works carefully. Tell {N} you are proud of the hard work, and encourage trying problems that are a little harder.',
      '{N} did excellently and shows deep understanding. Celebrate it together, ask how {N} studied, and encourage helping classmates.',
      '{N} achieved full marks, something to be really proud of. A warm word of praise for the effort, not only the score, will help {N} keep enjoying maths for a long time.'
    ];
    sc.hidden = false;
    sc.innerHTML = '<h2>' + T.scH + '</h2><p>' + T.scLead + '</p>' +
      '<label class="sr" for="sc-in">' + T.scH + '</label><textarea id="sc-in" rows="7" spellcheck="false" placeholder="' + esc(T.scPh) + '"></textarea>' +
      '<div class="tool-row"><label>' + T.max + ' <input type="number" id="sc-max" min="1" max="1000" value="10" inputmode="decimal"></label></div>' +
      '<p class="tool-actions"><button type="button" class="btn" id="sc-run">' + T.run + '</button></p><div id="sc-out" aria-live="polite"></div>';
    var correcting = false, scoreTimer;
    sc.addEventListener('input', function () {
      clearTimeout(scoreTimer);
      $('#sc-out').replaceChildren();
      if (correcting) scoreTimer = setTimeout(function () { analyse(true); }, 400);
    });
    $('#sc-run').addEventListener('click', function () {
      clearTimeout(scoreTimer);
      analyse(false);
    });
    function analyse(validateOnly) {
      var max = Number($('#sc-max').value), rows = [], bad = [], res = $('#sc-out'), input = $('#sc-in');
      if (max < 1 || max > 1000 || !isFinite(max)) {
        res.textContent = vi ? 'Nhập thang điểm từ 1 đến 1000.' : 'Enter a maximum score from 1 to 1000.';
        if (!validateOnly) $('#sc-max').focus();
        return;
      }
      var raw = input.value.split('\n');
      raw.forEach(function (line, i) {
        line = line.trim(); if (!line) return;
        var m = /^(?:(.+?)([\s,;:|]+))?(\d+(?:[.,]\d+)?)$/.exec(line);
        var v = m ? Number(m[3].replace(',', '.')) : NaN;
        var name = m && m[1] || '';
        if (!isFinite(v) || v > max || /[-−+.,]$/.test(name) ||
            (/\d$/.test(name) && !/[\t;|:]/.test(m[2]))) {
          bad.push(i + 1);
          return;
        }
        rows.push({ name: name.replace(/^[\d.)\s]+(?=\D)/, '').trim(), raw: v, s: v / max * 10 });
      });
      if (bad.length) {
        correcting = true;
        res.textContent = (vi ? 'Chưa tính điểm. Kiểm tra dòng ' : 'Scores pending. Check lines ') +
          bad.slice(0, 10).join(', ') + (bad.length > 10 ? '…' : '') +
          (vi ? '. Mỗi dòng một điểm từ 0 đến ' + max + ', ví dụ An ' + (max >= 8.5 ? '8,5' : '0,5') + '.'
            : '. One score from 0 to ' + max + ' per line, e.g. Sam ' + (max >= 8.5 ? '8.5' : '0.5') + '.');
        var links = el('div', 'tool-actions');
        bad.slice(0, 10).forEach(function (line, index) {
          var fix = el('button', 'btn btn-outline', (vi ? 'Sửa dòng ' : 'Edit line ') + line);
          fix.type = 'button';
          if (!index) fix.id = 'sc-fix';
          fix.onclick = function () {
            var start = raw.slice(0, line - 1).reduce(function (n, row) { return n + row.length + 1; }, 0);
            input.focus();
            input.setSelectionRange(start, start + raw[line - 1].length);
          };
          links.appendChild(fix);
        });
        res.appendChild(links);
        return;
      }
      if (validateOnly) {
        res.textContent = !rows.length ? '' : vi ? 'Đã sửa các dòng lỗi. Bấm Phân tích để tính điểm.' : 'All rows look valid. Select Analyse to calculate scores.';
        return;
      }
      correcting = false;
      if (!rows.length) { res.innerHTML = '<p class="tool-msg">' + T.none2 + '</p>'; return; }
      var xs = rows.map(function (r) { return r.s; }).sort(function (a, b) { return a - b; }), n = xs.length;
      var mean = xs.reduce(function (a, b) { return a + b; }, 0) / n, med = n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2;
      var pass = xs.filter(function (x) { return x >= 5; }).length, good = xs.filter(function (x) { return x >= 8; }).length;
      var cnt = names.map(function () { return 0; });
      rows.forEach(function (r) { r.k = F.bandOf(r.s); cnt[r.k]++; });
      var pct = function (k) { return Math.round(100 * k / n); };
      var stat = function (l, v) { return '<div class="sc-stat"><b>' + v + '</b><span>' + l + '</span></div>'; };
      var notes = [], low = n - pass;
      if (vi) {
        if (low / n >= 0.4) notes.push('Có ' + pct(low) + '% học sinh dưới 5 điểm. Nên dành một tiết dạy lại phần trọng tâm trước khi sang bài mới, bắt đầu từ các ví dụ cơ bản.');
        else if (low) notes.push(low + ' học sinh dưới 5 điểm cần được kèm riêng: giao lại bài học tương ứng trên Lemonmath và hẹn các em làm lại bài kiểm tra mini sau vài ngày.');
        if (good / n >= 0.5) notes.push('Hơn nửa lớp đạt từ 8 trở lên: bài kiểm tra có thể hơi dễ, hoặc lớp đã sẵn sàng cho bài vận dụng cao hơn.');
        if (xs[n - 1] - xs[0] >= 6 && n >= 5) notes.push('Điểm phân hoá mạnh (chênh ' + fmt(xs[n - 1] - xs[0], 1) + ' điểm giữa cao nhất và thấp nhất). Nên chia nhóm: nhóm ôn nền tảng và nhóm làm bài nâng cao.');
        if (Math.abs(mean - med) >= 1) notes.push('Trung bình và trung vị lệch nhau ' + fmt(Math.abs(mean - med), 1) + ' điểm: có một vài điểm rất ' + (mean > med ? 'cao' : 'thấp') + ' kéo lệch trung bình, nên nhìn trung vị để đánh giá mặt bằng lớp.');
        if (!notes.length) notes.push('Lớp nắm bài khá đồng đều. Thầy cô có thể chuyển sang bài mới và giao thêm bài luyện tập để củng cố.');
      } else {
        if (low / n >= 0.4) notes.push(pct(low) + '% of the class scored under 5. Consider re-teaching the core of the unit before moving on, starting from the basic examples.');
        else if (low) notes.push(low + (low === 1 ? ' student' : ' students') + ' under 5 need individual support: set the matching Lemonmath lesson again and have them retake the mini test in a few days.');
        if (good / n >= 0.5) notes.push('More than half the class scored 8 or above: the test may have been easy, or the class is ready for harder application problems.');
        if (xs[n - 1] - xs[0] >= 6 && n >= 5) notes.push('The scores are widely spread (' + fmt(xs[n - 1] - xs[0], 1) + ' between highest and lowest). Consider two groups: one consolidating the basics, one on extension work.');
        if (Math.abs(mean - med) >= 1) notes.push('Mean and median differ by ' + fmt(Math.abs(mean - med), 1) + ': a few very ' + (mean > med ? 'high' : 'low') + ' scores pull the mean, so the median describes the class better.');
        if (!notes.length) notes.push('The class is fairly even. You can move on and set extra practice to consolidate.');
      }
      var lines = rows.map(function (r, i) {
        var who = r.name || (T.student + ' ' + (i + 1));
        return who + ' (' + fmt(r.raw) + (max !== 10 ? '/' + fmt(max) : '') + ' ' + T.pts + ', ' + names[r.k] + '): ' + C[r.k].replace(/\{N\}/g, vi ? who.split(' ').pop() : who.split(' ')[0]);   // Vietnamese names end with the given name
      });
      var top = Math.max.apply(null, cnt);
      res.innerHTML = '<div class="sc-stats">' + stat(T.n, n) + stat(T.mean, fmt(mean)) + stat(T.med, fmt(med)) + stat(T.hi, fmt(xs[n - 1])) + stat(T.lo, fmt(xs[0])) + stat(T.pass, pct(pass) + '%') + stat(T.good, pct(good) + '%') + '</div>' +
        (max !== 10 ? '<p class="tool-mini">(' + T.outOf + ')</p>' : '') +
        '<h3>' + T.dist + '</h3><table class="sc-dist"><tbody>' + names.map(function (nm, k) { return '<tr><th scope="row">' + nm + '</th><td><span class="sc-bar' + (k < 2 ? ' low' : '') + '" style="width:' + (top ? Math.max(cnt[k] ? 3 : 0, 100 * cnt[k] / top) : 0) + '%"></span></td><td>' + cnt[k] + '</td><td>' + pct(cnt[k]) + '%</td></tr>'; }).reverse().join('') + '</tbody></table>' +
        '<h3>' + T.notes + '</h3><ul>' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
        '<h3>' + T.each + '</h3><p class="tool-actions"><button type="button" class="btn btn-outline" id="sc-copy">' + T.copy + '</button></p><ol class="sc-list">' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol>';
      var cp = $('#sc-copy');
      if (!navigator.clipboard) cp.hidden = true;
      else cp.addEventListener('click', function () { navigator.clipboard.writeText(lines.join('\n')).then(function () { cp.textContent = '✓ ' + T.copied; }, function () {}); });
    }
    /* scores sent here from "My classes" (assets/classroom.js): fill them in and run */
    try {
      var pre = JSON.parse(sessionStorage.getItem('lm-sc-prefill') || 'null');
      if (pre && pre.rows && pre.rows.length) { sessionStorage.removeItem('lm-sc-prefill'); $('#sc-in').value = pre.rows.join('\n'); $('#sc-max').value = 10; $('#sc-run').click(); setTimeout(function () { sc.scrollIntoView({ block: 'start' }); }, 80); }
    } catch (e) {}
  })();
})();
