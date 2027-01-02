/* Lemonmath · LemonMath Tools · Worksheet Generator.
 *
 * Printable maths worksheets from two sources:
 *  - the question bank (owner's request, 01/12/2026: "tạo phiếu bài tập cũng phải khai thác ngân hàng, chọn theo thư mục
 *    con giống tạo đề"): the same files and the same grade → chapter → lesson tree as the teachers' test builder
 *    (assets/teacher.js, <teachers' page>/bank/), questions of the four kinds (multiple choice, true/false, short answer,
 *    written) and four levels, with the answer key, explanations and where each question comes from;
 *  - the shared exercise generator (assets/tools/exgen.js): grade, topic, kind, level, number range, columns.
 * Several versions, working space, a name/class/date line, a code to make the same worksheet again, preview page by
 * page, PDF and printing through the site's A4 paper module (assets/paper.js). The settings are kept on this device only.
 * The choosing of bank questions is the plain part below (unit-tested in tools/test/worksheet-bank.test.js).
 */
(function (root, factory) {
  var api = factory(typeof module === 'object' && module.exports ? require('../question-pick.js') : root.lmPick);
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (root.LMT && root.EXG && root.LMWorksheetUse) wsUI(root, api);
})(typeof window !== 'undefined' ? window : globalThis, function (P) {
  'use strict';
  var LV = ['NB', 'TH', 'VD', 'VDC'], KINDS = ['mc', 'tf', 'sa', 'tl'];
  /** the level of a question (a true/false question: its hardest statement) */
  function lvOf(it) {
    var v = it && it.v;
    if (!v) return '';
    if (typeof v === 'string') return v.split(/\s+/).reduce(function (b, x) { return LV.indexOf(x) > LV.indexOf(b) ? x : b; }, '');
    return v.reduce(function (b, x) { return LV.indexOf(x) > LV.indexOf(b) ? x : b; }, '');
  }
  /**
   * one grade's questions, as the test builder sees them: the lessons' mini-test questions (bank/<grade>.json) and, when
   * there are any, the Ngân hàng questions (bank/nh/<grade>.json tree + one file per chapter). The Ngân hàng tree has every
   * lesson; a lesson's own questions are moved to its number there (b -> i). Items are copies, ordered lesson by lesson,
   * kind by kind, easy to hard.
   */
  function merge(base, nh) {
    var items = [], chapters = (base && base.chapters) || [], src = [], name = base ? base.name : '';
    ((base && base.items) || []).forEach(function (it, i) { items.push(Object.assign({}, it, { ref: i })); });
    if (nh && nh.idx) {
      var map = {};
      nh.idx.chapters.forEach(function (ch) { ch.lessons.forEach(function (ls) { if (ls.b >= 0) map[ls.b] = ls.i; }); });
      items.forEach(function (it) { it.l = map[it.l]; });
      (nh.files || []).forEach(function (f, ci) { if (f && f.items) f.items.forEach(function (it, j) { items.push(Object.assign({}, it, { ref: 'n' + ci + '.' + j, nh: 1 })); }); });
      chapters = nh.idx.chapters; src = nh.idx.src || []; name = nh.idx.name || name;
    }
    var known = {}, lt = {};
    chapters.forEach(function (ch) { ch.lessons.forEach(function (ls) { known[ls.i] = 1; lt[ls.i] = ls.t; }); });
    items = items.filter(function (it) { return it.l !== undefined && known[it.l] && KINDS.indexOf(it.y) >= 0; });
    var rank = function (it) { var i = LV.indexOf(lvOf(it)); return i < 0 ? 9 : i; };
    items.forEach(function (it, i) { it.$o = i; });
    items.sort(function (a, c) { return a.l - c.l || KINDS.indexOf(a.y) - KINDS.indexOf(c.y) || rank(a) - rank(c) || a.$o - c.$o; });
    var cnt = {};
    items.forEach(function (it) { cnt[it.l] = (cnt[it.l] || 0) + 1; });
    return { name: name, chapters: chapters, items: items, src: src, lt: lt, cnt: cnt };
  }
  /** the questions of the chosen lessons and levels (an unlabelled question is never left out) */
  function pool(g, lessons, levels) {
    var on = {}, lv = {};
    (lessons || []).forEach(function (l) { on[l] = 1; });
    (levels || LV).forEach(function (l) { lv[l] = 1; });
    return ((g && g.items) || []).filter(function (it) { var v = lvOf(it); return on[it.l] && (!v || lv[v]); });
  }
  function counts(list) { var c = { mc: 0, tf: 0, sa: 0, tl: 0 }; (list || []).forEach(function (it) { c[it.y]++; }); return c; }
  /**
   * n[kind] questions of each kind at random (R = EXG.rng(seed)), in lesson order. One pattern counts as one question, and
   * with a memory (lmPick.memory) the questions of earlier tests come last. keep: questions the worksheet already has.
   */
  function pick(list, n, R, opt) {
    opt = opt || {};
    var out = {}, used = {}, keep = opt.keep || [], place = new Map();
    list.forEach(function (it, i) { place.set(it, i); });
    keep.forEach(function (it) { if (P.fam(it)) used[P.fam(it)] = 1; });
    KINDS.forEach(function (k) {
      var want = Math.max(0, Math.min(60, Math.floor(+(n && n[k]) || 0)));
      var have = keep.filter(function (it) { return it.y === k; }).slice(0, want);
      var some = list.filter(function (it) { return it.y === k && have.indexOf(it) < 0; });
      out[k] = have.concat(P.take(some, want - have.length, { next: function () { return R.next(); }, memory: opt.memory, used: used, stats: opt.stats }))
        .sort(function (a, b) { return place.get(a) - place.get(b); });
    });
    return out;
  }
  function shuffled(arr, R) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R.next() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /** the right answer to show in the key; for a multiple-choice question, after its options were put in the order `order` */
  function answerOf(it, order, T) {
    if (it.y === 'mc') return order ? 'ABCD'[order.indexOf('ABCD'.indexOf(it.k))] : it.k;
    if (it.y === 'tf') return String(it.k || '').split('').map(function (x, n) { return 'abcd'[n] + ') ' + (x === 'T' ? T.T : T.F); }).join('; ');
    if (it.y === 'sa' && it.k) return String(it.k).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
    return it.a || '';
  }
  /**
   * the questions ticked one by one ("Chọn từng câu", 01/01/2027): those of the chosen lessons whose id (lmPick.id) is in
   * ids, kind by kind, in the bank's order (lesson by lesson, easy to hard). A ticked question of a lesson that was then
   * unticked waits, and comes back when the lesson is ticked again.
   */
  function chosen(g, lessons, ids) {
    var on = {}, want = {}, out = { mc: [], tf: [], sa: [], tl: [] };
    (lessons || []).forEach(function (l) { on[l] = 1; });
    (ids || []).forEach(function (id) { want[id] = 1; });
    ((g && g.items) || []).forEach(function (it) { if (on[it.l] && want[P.id(it)] && out[it.y]) out[it.y].push(it); });
    return out;
  }
  /**
   * "Theo dạng bài" (02/01/2027, owner's screenshot: grade 12 showed only two dạng): the dạng of the chosen lessons, as the
   * bank names them (it.sk, the question's skill tag). Two names that differ only by case, spaces or a final stop are one
   * dạng, shown by its most used spelling. Per lesson in the tree's order, the dạng with most questions first.
   * key 'l|name' (the lesson's number and the plain name); c: how many of each kind.
   */
  function dangKey(it) { return it && it.sk ? it.l + '|' + String(it.sk).normalize('NFC').toLowerCase().replace(/\s+/g, ' ').replace(/[\s.:;,]+$/, '').trim() : ''; }
  function dangs(g, lessons) {
    var on = {}, by = {}, out = [];
    (lessons || []).forEach(function (l) { on[l] = 1; });
    ((g && g.items) || []).forEach(function (it) {
      var k = on[it.l] && dangKey(it);
      if (!k) return;
      var d = by[k] || (by[k] = { k: k, l: it.l, n: 0, c: { mc: 0, tf: 0, sa: 0, tl: 0 }, names: {} });
      d.n++; d.c[it.y]++; d.names[it.sk] = (d.names[it.sk] || 0) + 1;
    });
    var seen = {};
    ((g && g.chapters) || []).forEach(function (ch) {
      ch.lessons.forEach(function (ls) {
        if (!on[ls.i] || seen[ls.i]) return;
        seen[ls.i] = 1;
        var list = Object.keys(by).map(function (k) { return by[k]; }).filter(function (d) { return d.l === ls.i; });
        if (!list.length) return;
        list.forEach(function (d) { d.t = Object.keys(d.names).sort(function (a, b) { return d.names[b] - d.names[a] || (a < b ? -1 : 1); })[0]; delete d.names; });
        list.sort(function (a, b) { return b.n - a.n || (a.t < b.t ? -1 : a.t > b.t ? 1 : 0); });
        out.push({ l: ls.i, t: ls.t, list: list });
      });
    });
    return out;
  }
  /** the questions of the ticked dạng only (keys from dangs) */
  function byDang(list, keys) {
    var on = {};
    (keys || []).forEach(function (k) { on[k] = 1; });
    return (list || []).filter(function (it) { return on[dangKey(it)]; });
  }
  return { LV: LV, KINDS: KINDS, lvOf: lvOf, merge: merge, pool: pool, counts: counts, pick: pick, shuffled: shuffled, answerOf: answerOf, chosen: chosen, MAX_HAND: 120,
    dangKey: dangKey, dangs: dangs, byDang: byDang };
});

function wsUI(root, B) {
  'use strict';
  var L = root.LMT, d = root.document, E = root.EXG, U = root.LMWorksheetUse, P0 = root.lmPick;
  L.tool('worksheet-generator', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store, bankUrl = app.getAttribute('data-bank') || '';
    var S = vi ? {
      grade: 'Lớp', all: 'Tất cả các lớp', topic: 'Chủ đề', kind: 'Dạng bài', level: 'Mức độ', levels: ['Dễ', 'Vừa', 'Khó'], count: 'Số câu', range: 'Các số không quá', cols: 'Số cột', space: 'Chỗ trống để làm bài',
      spaces: ['Không', 'Ít', 'Vừa', 'Nhiều'], nice: 'Chỉ ra bài có đáp số đẹp (số nguyên, số thập phân hữu hạn)', key: 'Kèm trang đáp án', lang: 'Ngôn ngữ của phiếu', title: 'Tiêu đề phiếu', info: 'Dòng Họ và tên, Lớp, Ngày',
      versions: 'Số mã đề', seed: 'Mã bộ câu hỏi', again: '🎲 Bộ câu khác', seedHelp: 'Nhập lại đúng mã này để tạo lại đúng phiếu này.', seedBank: 'Trên máy này, nhập lại đúng mã với cùng bài và số câu thì được đúng phiếu này.',
      memP: function (n) { return 'Máy ưu tiên câu chưa dùng. Máy này đang nhớ ' + n + ' câu đã ra ở các phiếu và đề trước của lớp này.'; }, memClear: 'Xoá ghi nhớ',
      again2: function (n) { return 'Các bài đã chọn không còn đủ câu mới, nên có ' + n + ' câu đã dùng ở phiếu trước.'; }, same: function (n) { return 'Các bài đã chọn không đủ dạng khác nhau, nên có ' + n + ' câu cùng dạng với câu khác, chỉ khác số.'; }, make: 'Tạo phiếu', settings: 'Tuỳ chỉnh phiếu', preview: 'Xem trước',
      defTitle: 'Phiếu bài tập', version: function (n) { return 'Mã đề ' + n; }, few: function (n, k) { return 'Phạm vi này chỉ có ' + n + ' câu khác nhau, nên có ' + (k - n) + ' câu được lặp lại.'; }, file: 'phieu-bai-tap',
      src: 'Ngân hàng đề', srcBank: 'Theo bài học', srcGen: 'Theo dạng bài',
      bgrade: 'Lớp hoặc lộ trình ôn thi', pickGrade: '— Chọn lớp —', lessons: 'Chọn chương, bài', allL: 'Chọn tất cả', noneL: 'Bỏ chọn', perKind: 'Số câu mỗi loại câu hỏi', lvl: 'Mức độ',
      dangs: 'Chọn dạng bài', needDang: 'Tích ít nhất một dạng bài ở ô Chọn dạng bài.', noDang: 'Các bài đã chọn chưa có câu nào ghi dạng bài.', pickDang: 'Chọn dạng bài để tạo phiếu',
      drill: 'Cần phiếu luyện tính với số mới mỗi lần in, như cộng trừ, phân số, phương trình?', drillGo: 'Mở phiếu luyện tính', toBank: '← Về dạng bài trong ngân hàng',
      lvN: { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' }, have: function (n) { return '(có ' + n + ')'; },
      kinds: { mc: 'Trắc nghiệm nhiều lựa chọn', tf: 'Trắc nghiệm đúng sai', sa: 'Trả lời ngắn', tl: 'Tự luận' }, expl: 'Đáp án kèm lời giải', loading: 'Đang tải ngân hàng câu hỏi…', loadErr: 'Chưa tải được ngân hàng câu hỏi. Kiểm tra mạng rồi tải lại trang.',
      needLesson: 'Chọn lớp, rồi tích ít nhất một bài ở cây chương, bài.', needCount: 'Hãy nhập số câu cho ít nhất một loại câu hỏi.', short: function (k, w, h) { return k + ': chỉ có ' + h + ' câu trong các bài đã chọn (cần ' + w + ').'; },
      empty: 'Chọn lớp và bài để tạo phiếu.', study: 'Làm phiếu trực tuyến', share: 'Sao chép liên kết phiếu',
      link: 'Liên kết để gửi cho bạn bè', copied: 'Đã sao chép liên kết phiếu.', copyHelp: 'Hãy sao chép liên kết trong ô bên dưới.',
      edit: 'Về phần tạo phiếu', print: 'Xem bản in', newSheet: 'Tạo phiếu mới',
      badLink: 'Không mở được phiếu. Hãy kiểm tra lại liên kết.', missing: 'Bộ câu trong liên kết này đã thay đổi. Hãy xin bạn gửi lại phiếu.',
      srcHand: 'Chọn từng câu', hH: 'Chọn từng câu cho phiếu', hLead: 'Bấm vào một câu để chọn hoặc bỏ. Bấm ▸ để xem đáp án và lời giải.',
      fType: 'Phần', fLevel: 'Mức', fAll: 'Tất cả', find: 'Tìm trong câu hỏi…', yShort: { mc: 'I', tf: 'II', sa: 'III', tl: 'IV' },
      pickedN: function (n) { return 'Đã chọn ' + n + ' câu'; }, help5: '🎲 Chọn giúp 5 câu', clearPick: 'Bỏ chọn hết', only: 'Chỉ hiện câu đã chọn',
      see: function (n) { return 'Xem phiếu (' + n + ' câu)'; }, sure: function (n) { return 'Bỏ ' + n + ' câu đã chọn khỏi phiếu?'; },
      noLesson: 'Chọn lớp và bài ở phần Tuỳ chỉnh phiếu. Câu hỏi của các bài đó sẽ hiện ở đây.', none: 'Không có câu nào khớp bộ lọc.', noneOnly: 'Chưa chọn câu nào.',
      shown: function (n, all) { return n === all ? n + ' câu.' : n + ' / ' + all + ' câu khớp bộ lọc.'; }, more: 'Hiện thêm câu', left: function (n) { return 'còn ' + n; },
      famN: function (n) { return '+' + n + ' câu cùng dạng, chỉ khác số'; }, famT: 'Bấm để hiện các câu này', usedTag: 'đã dùng', usedT: 'Câu này đã có trong một phiếu trước',
      expand: 'Xem đáp án và lời giải', key2: 'Đáp án', sol: 'Lời giải', lesson: 'Bài', lvl2: 'Mức', src2: 'Nguồn', fig: 'có hình', tab: 'có bảng',
      added: function (n) { return n ? 'Đã chọn giúp thêm ' + n + ' câu, có dấu ✓ trong danh sách.' : 'Không còn câu nào để chọn thêm trong bộ lọc này.'; },
      max: function (n) { return 'Mỗi phiếu có tối đa ' + n + ' câu.'; }, needPick: 'Chọn câu trong danh sách để tạo phiếu.', pickTip: 'Chọn câu trong danh sách'
    } : {
      grade: 'Grade', all: 'All grades', topic: 'Topic', kind: 'Question type', level: 'Level', levels: ['Easy', 'Medium', 'Hard'], count: 'Questions', range: 'Numbers up to', cols: 'Columns', space: 'Working space',
      spaces: ['None', 'A little', 'Some', 'Lots'], nice: 'Only nice answers (whole numbers, terminating decimals)', key: 'Add an answer page', lang: 'Worksheet language', title: 'Title', info: 'Name, class and date line',
      versions: 'Versions', seed: 'Question set code', again: '🎲 New questions', seedHelp: 'Type the same code again to make exactly this worksheet again.', seedBank: 'On this device, the same code with the same lessons and counts gives exactly this worksheet again.',
      memP: function (n) { return 'Questions not used yet come first. This device remembers ' + n + (n === '1' ? ' question' : ' questions') + ' from earlier worksheets and tests for this grade.'; }, memClear: 'Forget them',
      again2: function (n) { return 'The chosen lessons have too few new questions left, so ' + n + (n === 1 ? ' question comes' : ' questions come') + ' from an earlier worksheet.'; }, same: function (n) { return 'The chosen lessons do not have enough different patterns, so ' + n + (n === 1 ? ' question repeats' : ' questions repeat') + ' a pattern with new numbers.'; }, make: 'Make worksheet', settings: 'Worksheet settings', preview: 'Preview',
      defTitle: 'Maths worksheet', version: function (n) { return 'Version ' + n; }, few: function (n, k) { return 'This range only has ' + n + ' different questions, so ' + (k - n) + ' are repeated.'; }, file: 'worksheet',
      src: 'Question bank', srcBank: 'By lesson', srcGen: 'By question type',
      bgrade: 'Grade or exam track', pickGrade: '— Choose a grade —', lessons: 'Choose chapters and lessons', allL: 'Select all', noneL: 'Clear', perKind: 'Questions of each kind', lvl: 'Levels',
      dangs: 'Choose question types', needDang: 'Tick at least one question type under Choose question types.', noDang: 'The chosen lessons have no questions with a question type yet.', pickDang: 'Choose question types for your worksheet',
      drill: 'Need a drill sheet with new numbers each time, such as adding, fractions or equations?', drillGo: 'Open the drill sheet', toBank: '← Back to question types in the bank',
      lvN: { NB: 'Recall', TH: 'Understanding', VD: 'Application', VDC: 'Advanced application' }, have: function (n) { return '(' + n + ' available)'; },
      kinds: { mc: 'Multiple choice', tf: 'True or false', sa: 'Short answer', tl: 'Written answer' }, expl: 'Answers with explanations', loading: 'Loading the question bank…', loadErr: 'The question bank could not load. Check the connection and reload the page.',
      needLesson: 'Choose a grade, then tick at least one lesson in the chapter tree.', needCount: 'Type how many questions of at least one kind.', short: function (k, w, h) { return k + ': only ' + h + ' in the chosen lessons (you asked for ' + w + ').'; },
      empty: 'Choose a grade and some lessons to make a worksheet.', study: 'Do this worksheet online', share: 'Copy worksheet link',
      link: 'Link to send to friends', copied: 'Worksheet link copied.', copyHelp: 'Copy the link from the field below.',
      edit: 'Back to worksheet settings', print: 'See printable version', newSheet: 'Make a new worksheet',
      badLink: 'Could not open the worksheet. Check the link and try again.', missing: 'The questions in this link have changed. Ask your friend to send the worksheet again.',
      srcHand: 'Pick each question', hH: 'Pick the questions for your worksheet', hLead: 'Click a question to tick or untick it. Press ▸ to see its answer and explanation.',
      fType: 'Part', fLevel: 'Level', fAll: 'All', find: 'Search the questions…', yShort: { mc: 'I', tf: 'II', sa: 'III', tl: 'IV' },
      pickedN: function (n) { return n + (n === 1 ? ' question' : ' questions') + ' picked'; }, help5: '🎲 Pick 5 for me', clearPick: 'Untick all', only: 'Show picked only',
      see: function (n) { return 'See the worksheet (' + n + ')'; }, sure: function (n) { return 'Remove the ' + n + ' picked questions from the worksheet?'; },
      noLesson: 'Choose a grade and lessons in Worksheet settings. Their questions will appear here.', none: 'No question matches the filters.', noneOnly: 'No question picked yet.',
      shown: function (n, all) { return n === all ? n + ' questions.' : n + ' of ' + all + ' questions match.'; }, more: 'Show more', left: function (n) { return n + ' left'; },
      famN: function (n) { return '+' + n + ' more of this pattern, only the numbers change'; }, famT: 'Press to show these questions', usedTag: 'used', usedT: 'An earlier worksheet had this question',
      expand: 'See the answer and explanation', key2: 'Answer', sol: 'Explanation', lesson: 'Lesson', lvl2: 'Level', src2: 'Source', fig: 'has a figure', tab: 'has a table',
      added: function (n) { return n ? n + ' more ' + (n === 1 ? 'question' : 'questions') + ' ticked for you (marked ✓ in the list).' : 'There is nothing left to add with these filters.'; },
      max: function (n) { return 'A worksheet holds at most ' + n + ' questions.'; }, needPick: 'Tick questions in the list to make the worksheet.', pickTip: 'Pick questions in the list'
    };
    var P = {
      vi: { name: 'Họ và tên', cls: 'Lớp', date: 'Ngày', key: 'Đáp án', levels: ['Dễ', 'Vừa', 'Khó'], ver: 'Mã đề', part: 'Phần', q: 'Câu', T: 'Đúng', F: 'Sai', ans: 'Đáp số', keyOf: 'Đáp án mã đề', from: 'Bài học', fromNh: 'Câu hỏi trích từ', mx: 'Mức độ',
        notes: { mc: 'Mỗi câu chọn một phương án.', tf: 'Trong mỗi ý a), b), c), d), chọn đúng hoặc sai.', sa: 'Viết đáp số vào chỗ trống.', tl: 'Trình bày lời giải.' } },
      en: { name: 'Name', cls: 'Class', date: 'Date', key: 'Answers', levels: ['Easy', 'Medium', 'Hard'], ver: 'Version', part: 'Part', q: 'Question', T: 'True', F: 'False', ans: 'Answer', keyOf: 'Answers to version', from: 'Lessons', fromNh: 'Questions taken from', mx: 'Levels',
        notes: { mc: 'Choose one option for each question.', tf: 'For each statement a), b), c), d), decide whether it is true or false.', sa: 'Write your answer in the space.', tl: 'Show your working.' } }
    };
    var RANGES = [10, 20, 50, 100, 1000, 10000, 100000];
    var initialHash = root.location.hash, shared = null, invalid = false;
    try { shared = U.readHash(initialHash, E); } catch (e) { invalid = true; }
    // Grade links start a clean draft. Opening one must not overwrite the last saved worksheet.
    var gradeParam = new URLSearchParams(root.location.search).get('grade');
    var freshGrade = bankUrl && !shared && /^g(?:[1-9]|1[0-2])$/.test(gradeParam);
    var o = Object.assign({ src: bankUrl ? 'bank' : 'gen', grade: 0, topic: 'add', kind: 'mix', level: 1, count: 20, max: 20, cols: 3, space: 0, nice: true, key: true, lang: vi ? 'vi' : 'en', title: '', info: true, versions: 1, seed: 0,
      bg: '', ls: [], n: { mc: 10, tf: 0, sa: 0, tl: 0 }, lv: B.LV.slice(), expl: false, way: 'auto', pick: [], dk: [] }, shared || (freshGrade ? { bg: gradeParam } : store.get('opts', {})) || {});
    if (!bankUrl) o.src = 'gen';
    if (!o.seed) o.seed = 1000 + L.randInt(900000);
    if (!o.n || typeof o.n !== 'object') o.n = { mc: 10, tf: 0, sa: 0, tl: 0 };
    if (!Array.isArray(o.ls)) o.ls = [];
    if (!Array.isArray(o.pick)) o.pick = [];
    if (!Array.isArray(o.dk)) o.dk = [];
    if (bankUrl && !shared && new URLSearchParams(root.location.search).get('chon') === 'tung-cau') { o.src = 'bank'; o.way = 'hand'; }   // "Chọn từng câu" links
    if ((o.way !== 'hand' && o.way !== 'dang') || shared) o.way = 'auto';
    if (!Array.isArray(o.lv) || !o.lv.length) o.lv = B.LV.slice();
    function opt(v, t, on) { return '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(t) + '</option>'; }
    app.innerHTML = '<div class="ws-wrap"><form class="tl-panel ws-set" novalidate><h2>' + esc(S.settings) + '</h2>' +
      '<p id="ws-tip" class="tool-mini" hidden></p><button type="button" class="tool-link" id="ws-preview" hidden>' + (vi ? 'Xem phiếu và in' : 'Preview and print') + '</button><div class="ws-grid">' +
      (bankUrl ? '<div class="ws-f ws-wide"><span>' + esc(S.src) + '</span><div class="tl-seg ws-src" role="group" aria-label="' + esc(S.src) + '" id="ws-src"><button type="button" data-s="bank">' + esc(S.srcBank) + '</button><button type="button" data-s="hand">' + esc(S.srcHand) + '</button><button type="button" data-s="dang">' + esc(S.srcGen) + '</button></div></div>' +
        '<p class="ws-f ws-wide ws-gen tool-mini" id="ws-back"><button type="button" class="tool-link" id="ws-tobank">' + esc(S.toBank) + '</button></p>' : '') +
      // the question bank: grade → chapter → lesson, how many of each kind, which levels
      '<div class="ws-f ws-wide ws-bank"><label class="ws-f">' + esc(S.bgrade) + '<select id="ws-bg"><option value="">' + esc(S.pickGrade) + '</option></select></label></div>' +
      '<fieldset class="ws-f ws-wide ws-bank ws-lessons" id="ws-lessons" hidden><legend>' + esc(S.lessons) + '</legend><p class="tool-mini"><button type="button" class="tool-link" id="ws-lall">' + esc(S.allL) + '</button> · <button type="button" class="tool-link" id="ws-lnone">' + esc(S.noneL) + '</button></p><div class="ws-tree" id="ws-tree"></div></fieldset>' +
      // "Theo dạng bài" (02/01/2027): the dạng of the ticked lessons, from the bank itself
      '<fieldset class="ws-f ws-wide ws-bank ws-dang ws-lessons" id="ws-dangs" hidden><legend>' + esc(S.dangs) + '</legend><p class="tool-mini"><button type="button" class="tool-link" id="ws-dall">' + esc(S.allL) + '</button> · <button type="button" class="tool-link" id="ws-dnone">' + esc(S.noneL) + '</button></p><div class="ws-tree" id="ws-dtree"></div></fieldset>' +
      '<p class="ws-f ws-wide ws-bank ws-dang tool-mini" id="ws-drill">' + esc(S.drill) + ' <button type="button" class="tool-link" id="ws-togen">' + esc(S.drillGo) + '</button></p>' +
      '<div class="ws-f ws-wide ws-bank ws-auto"><span>' + esc(S.perKind) + '</span><div class="ws-kinds">' + B.KINDS.map(function (k) { return '<label class="ws-kn"><span>' + esc(S.kinds[k]) + ' <small id="ws-h-' + k + '"></small></span><input type="number" min="0" max="60" inputmode="numeric" id="ws-n-' + k + '" value="' + (+o.n[k] || 0) + '"></label>'; }).join('') + '</div><p class="tool-mini" id="ws-mem" hidden><span></span> <button type="button" class="tool-link">' + esc(S.memClear) + '</button></p></div>' +
      '<div class="ws-f ws-wide ws-bank ws-auto"><span>' + esc(S.lvl) + '</span><div class="ws-lv">' + B.LV.map(function (l) { return '<label class="tl-check" title="' + esc(S.lvN[l]) + '"><input type="checkbox" data-lv="' + l + '"' + (o.lv.indexOf(l) >= 0 ? ' checked' : '') + '> ' + l + ' <small>' + esc(S.lvN[l]) + '</small></label>'; }).join('') + '</div></div>' +
      // generated practice
      '<label class="ws-f ws-gen">' + esc(S.grade) + '<select id="ws-grade">' + opt(0, S.all, !o.grade) + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (g) { return opt(g, (vi ? 'Lớp ' : 'Grade ') + g, o.grade === g); }).join('') + '</select></label>' +
      '<label class="ws-f ws-gen">' + esc(S.topic) + '<select id="ws-topic"></select></label>' +
      '<label class="ws-f ws-gen">' + esc(S.kind) + '<select id="ws-kind"></select></label>' +
      '<div class="ws-f ws-wide ws-gen"><span>' + esc(S.level) + '</span><div class="tl-seg" role="group" aria-label="' + esc(S.level) + '" id="ws-level">' + S.levels.map(function (t, i) { return '<button type="button" data-l="' + (i + 1) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' +
      '<label class="ws-f ws-gen">' + esc(S.count) + '<input type="number" id="ws-count" min="1" max="60" value="' + o.count + '"></label>' +
      '<label class="ws-f ws-gen" id="ws-range-f">' + esc(S.range) + '<select id="ws-max">' + RANGES.map(function (r) { return opt(r, r.toLocaleString(vi ? 'vi-VN' : 'en-GB'), o.max === r); }).join('') + '</select></label>' +
      '<label class="ws-f ws-gen">' + esc(S.cols) + '<select id="ws-cols">' + [1, 2, 3, 4].map(function (c) { return opt(c, String(c), o.cols === c); }).join('') + '</select></label>' +
      // both
      '<label class="ws-f">' + esc(S.space) + '<select id="ws-space">' + S.spaces.map(function (t, i) { return opt(i, t, o.space === i); }).join('') + '</select></label>' +
      '<label class="ws-f ws-gen">' + esc(S.lang) + '<select id="ws-lang">' + opt('vi', 'Tiếng Việt', o.lang === 'vi') + opt('en', 'English', o.lang === 'en') + '</select></label>' +
      '<label class="ws-f">' + esc(S.versions) + '<select id="ws-versions">' + [1, 2, 3, 4].map(function (c) { return opt(c, String(c), o.versions === c); }).join('') + '</select></label>' +
      '<label class="ws-f ws-wide">' + esc(S.title) + '<input type="text" id="ws-title" maxlength="80" placeholder="' + esc(S.defTitle) + '"></label>' +
      '<div class="ws-f ws-wide ws-checks"><label class="tl-check"><input type="checkbox" id="ws-info"' + (o.info ? ' checked' : '') + '> ' + esc(S.info) + '</label><label class="tl-check"><input type="checkbox" id="ws-key"' + (o.key ? ' checked' : '') + '> ' + esc(S.key) + '</label>' +
      '<label class="tl-check ws-bank"><input type="checkbox" id="ws-expl"' + (o.expl ? ' checked' : '') + '> ' + esc(S.expl) + '</label><label class="tl-check ws-gen"><input type="checkbox" id="ws-nice"' + (o.nice ? ' checked' : '') + '> ' + esc(S.nice) + '</label></div>' +
      '<div class="ws-f ws-wide ws-auto ws-seedf"><span>' + esc(S.seed) + '</span><span class="ws-seed"><input type="number" id="ws-seed" min="1" max="999999999" value="' + o.seed + '"><button type="button" class="btn btn-outline btn-sm" id="ws-again">' + esc(S.again) + '</button></span><small class="tl-help" id="ws-seedhelp">' + esc(S.seedHelp) + '</small></div>' +
      '</div><p class="tl-msg" id="ws-msg" role="status"></p></form>' +
      '<section class="ws-view" aria-label="' + esc(S.preview) + '">' +
      '<div id="ws-saved" class="ws-saved"></div>' +
      '<div class="ws-actions"><button type="button" class="btn" id="ws-study-button" hidden>' + esc(S.study) + '</button>' +
      '<button type="button" class="btn btn-outline" id="ws-print-button" hidden>' + esc(S.print) + '</button>' +
      '<button type="button" class="btn btn-outline" id="ws-share" hidden>' + esc(S.share) + '</button>' +
      '<button type="button" class="btn btn-outline" id="ws-edit" hidden>' + esc(S.edit) + '</button>' +
      '<a class="btn btn-outline" id="ws-new" hidden>' + esc(S.newSheet) + '</a></div>' +
      '<p class="tl-msg" id="ws-share-msg" role="status" hidden></p>' +
      '<label class="ws-f ws-share-link" id="ws-link-field" hidden>' + esc(S.link) + '<input type="url" id="ws-link" readonly></label>' +
      // "Chọn từng câu" (01/01/2027, owner: the picker of "Giao bài" in a worksheet option for students and parents)
      '<section class="tl-panel ws-hand" id="ws-hand" aria-labelledby="ws-hh" hidden><h2 id="ws-hh">' + esc(S.hH) + '</h2><p class="tool-mini">' + esc(S.hLead) + '</p>' +
      '<div class="tq-filt"><div class="tq-fg"><span class="tq-fl">' + esc(S.fType) + '</span><div class="tq-chips" id="ws-fy"></div></div>' +
      '<div class="tq-fg"><span class="tq-fl">' + esc(S.fLevel) + '</span><div class="tq-chips" id="ws-fv"></div></div>' +
      '<label class="tq-find"><span class="sr">' + esc(S.find) + '</span><input type="search" id="ws-hq" placeholder="' + esc(S.find) + '" autocomplete="off"></label></div>' +
      '<div class="tq-pbar"><b id="ws-hc"></b><span class="tq-pp" id="ws-hp"></span><span class="tq-pbtns"><button type="button" class="btn btn-outline" id="ws-h5">' + esc(S.help5) + '</button>' +
      '<button type="button" class="btn" id="ws-hsee">' + esc(S.see(0)) + '</button></span><p class="tq-pmsg" id="ws-hmsg" aria-live="polite"></p></div>' +
      '<p class="ws-hrow"><label class="tool-check"><input type="checkbox" id="ws-honly"> ' + esc(S.only) + '</label><button type="button" class="tool-link" id="ws-hclear">' + esc(S.clearPick) + '</button></p>' +
      '<p class="tool-mini tq-pinfo" id="ws-hinfo" role="status"></p><div class="tq-plist" id="ws-hlist"></div>' +
      '<p class="tq-morep"><button type="button" class="btn btn-ghost" id="ws-hmore" hidden>' + esc(S.more) + '</button></p></section>' +
      '<section class="tl-panel ws-study" id="ws-study" aria-labelledby="ws-study-title" hidden></section><div id="ws-paper"></div></section></div>';
    var $ = function (id) { return d.getElementById(id); };
    $('ws-title').value = o.title || '';
    /* "My worksheets" (22/12/2026): a worksheet kept with its settings and its number, so the same sheet (the same
       questions in the same order) can be printed again next year, or a fresh one made from it with "New questions". */
    function sheetName(x) { var g = x.src === 'bank' ? $('ws-bg') && $('ws-bg').selectedOptions[0] : null; return (x.title || S.defTitle) + (g && g.value ? ' · ' + g.textContent : ''); }
    L.savedList($('ws-saved'), { store: store, key: 'saved', name: sheetName,
      get: function () { return shared ? null : JSON.parse(JSON.stringify(o)); },
      open: function (v) { store.set('opts', v); root.location.href = root.location.pathname; } });

    /* ---------- generated practice (assets/tools/exgen.js) ---------- */
    function topics() { return E.TOPICS.filter(function (t) { return !o.grade || (o.grade >= t.grades[0] && o.grade <= t.grades[1]); }); }
    function fillTopic() {
      var list = topics(); if (!list.some(function (t) { return t.id === o.topic; })) o.topic = list[0].id;
      $('ws-topic').innerHTML = list.map(function (t) { return opt(t.id, E.NAMES[vi ? 'vi' : 'en'][t.id], t.id === o.topic); }).join('');
      var tp = E.topic(o.topic), kinds = tp.kinds.length > 1 ? ['mix'].concat(tp.kinds) : tp.kinds;
      if (kinds.indexOf(o.kind) < 0) o.kind = kinds[0];
      $('ws-kind').innerHTML = kinds.map(function (k) { return opt(k, E.kindName(o.topic, k, vi ? 'vi' : 'en'), k === o.kind); }).join('');
      $('ws-range-f').hidden = !tp.range || o.src === 'bank';
      app.querySelectorAll('#ws-level button').forEach(function (b) { b.setAttribute('aria-pressed', Number(b.getAttribute('data-l')) === o.level); });
    }
    function read() {
      o.grade = Number($('ws-grade').value) || 0; o.topic = $('ws-topic').value || o.topic; o.kind = $('ws-kind').value || o.kind;
      o.count = Math.max(1, Math.min(60, Math.floor(Number($('ws-count').value) || 20))); o.max = Number($('ws-max').value) || 20;
      o.cols = Number($('ws-cols').value) || 2; o.space = Number($('ws-space').value) || 0; o.lang = $('ws-lang').value; o.versions = Number($('ws-versions').value) || 1;
      o.title = $('ws-title').value.trim(); o.info = $('ws-info').checked; o.key = $('ws-key').checked; o.nice = $('ws-nice').checked; o.expl = $('ws-expl').checked;
      o.seed = Math.max(1, Math.min(999999999, Math.floor(Number($('ws-seed').value) || 1)));
      B.KINDS.forEach(function (k) { o.n[k] = Math.max(0, Math.min(60, Math.floor(Number($('ws-n-' + k).value) || 0))); });
      o.lv = Array.prototype.slice.call(app.querySelectorAll('[data-lv]')).filter(function (x) { return x.checked; }).map(function (x) { return x.getAttribute('data-lv'); });
    }
    function html(q) {   // text with $…$ -> HTML with <span class="tex"> for the paper module
      return String(q).split('$').map(function (x, i) { return i % 2 ? '<span class="tex">' + esc(x) + '</span>' : esc(x); }).join('');
    }
    var SPACE = [0, 14, 26, 42];
    function genDocs() {
      var lang = o.lang, W = P[lang], tp = E.topic(o.topic), out = [], title = o.title || (lang === 'vi' ? 'Phiếu bài tập' : 'Maths worksheet');
      var sub = E.NAMES[lang][o.topic] + (tp.kinds.length > 1 ? ' · ' + E.kindName(o.topic, o.kind, lang) : '') + ' · ' + W.levels[o.level - 1];
      var keys = [], versions = [];
      for (var v = 0; v < o.versions; v++) {
        var qs = E.set({ topic: o.topic, kind: o.kind, level: o.level, max: tp.range ? o.max : 0, nice: o.nice, lang: lang }, o.count, o.seed + v * 7919);
        var label = o.versions > 1 ? W.ver + ' ' + (101 + v) : '';
        var b = ['<header class="tq-head ws-h"><h2>' + esc(title) + '</h2><p>' + esc(sub) + (label ? ' · <b>' + esc(label) + '</b>' : '') + '</p></header>'];
        if (o.info) b.push(infoLine(W));
        b.push(root.lmDocumentParts.heading(lang, 'tl', qs.length, E.instruction(o.topic, o.kind, lang)));
        var sentence = qs.some(function (q) { return q.q.charAt(0) !== '$'; }), cols = sentence ? Math.min(o.cols, 2) : o.cols;
        for (var i = 0; i < qs.length; i += cols) {
          b.push('<div class="ws-row" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' + qs.slice(i, i + cols).map(function (q, j) {
            var body = q.q.indexOf('= \\,?$') > 0 ? html(q.q.replace(' = \\,?$', ' =$')) + ' <span class="ws-line"></span>' : html(q.q);
            return '<div class="ws-q" style="min-height:' + (SPACE[o.space] ? SPACE[o.space] + 'mm' : 'auto') + '"><b>' + (i + j + 1) + ')</b> ' + body + '</div>';
          }).join('') + '</div>');
        }
        out.push({ blocks: b, label: label || title });
        keys.push({ label: label, qs: qs });
        versions.push({ label: label, parts: [{ instructions: E.instruction(o.topic, o.kind, lang), questions: qs.map(function (q) {
          var solution = (q.steps || []).map(function (step) {
            return '<p>' + html(step.p || '') + '</p>' + (step.m || []).map(function (tex) {
              return '<span class="tex" data-d>' + esc(tex) + '</span>';
            }).join('');
          }).join('');
          return { body: html(q.q), answer: '<span class="tex">' + esc(q.ans) + '</span>', solution: solution };
        }) }] });
      }
      if (o.key) keys.forEach(function (k) {
        var b = ['<header class="tq-head ws-h"><h2>' + esc(W.key) + '</h2><p>' + esc(title) + (k.label ? ' · <b>' + esc(k.label) + '</b>' : '') + '</p></header>'];
        var kc = k.qs.some(function (q) { return q.ans.length > 18; }) ? 2 : 4;   // long answers (two solutions) get wider columns
        for (var i = 0; i < k.qs.length; i += kc) b.push('<div class="ws-row" style="grid-template-columns:repeat(' + kc + ',minmax(0,1fr))">' + k.qs.slice(i, i + kc).map(function (q, j) { return '<div class="ws-q"><b>' + (i + j + 1) + ')</b> <span class="tex">' + esc(q.ans) + '</span></div>'; }).join('') + '</div>');
        out.push({ blocks: b, label: W.key + (k.label ? ' · ' + k.label : ''), key: true });
      });
      var n = keys[0].qs.length, uniq = {};
      keys[0].qs.forEach(function (q) { uniq[q.key] = 1; });
      var dup = n - Object.keys(uniq).length;
      return { docs: out, title: title, subtitle: sub, versions: versions, language: lang, note: dup > 0 ? S.few(n - dup, n) : '',
        signature: U.fingerprint(keys.map(function (key) { return key.qs.map(function (q) { return [q.q, q.ans]; }); })) };
    }
    function infoLine(W) { return '<p class="ws-info"><span>' + W.name + ': ' + '<i></i></span><span>' + W.cls + ': <i></i></span><span>' + W.date + ': <i></i></span></p>'; }

    /* ---------- the question bank (the test builder's files) ---------- */
    var meta = Object.create(null), cache = Object.create(null), loading = null;
    function getJSON(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); }
    function loadIndex() {
      if (loading) return loading;
      return (loading = getJSON(bankUrl + 'index.json').then(function (list) {
        var sel = $('ws-bg');
        list.forEach(function (g) {
          meta[g.id] = g;
          var t = d.createElement('option'); t.value = g.id; t.textContent = g.name + ' (' + fmtN((g.n || 0) + (g.nh || 0)) + ')'; sel.appendChild(t);
        });
        if (o.bg && meta[o.bg]) sel.value = o.bg; else o.bg = '';
      }).catch(function (e) { loading = null; throw e; }));
    }
    function fmtN(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, vi ? '.' : ','); }
    function loadGrade(id) {
      if (cache[id]) return Promise.resolve(cache[id]);
      var base = getJSON(bankUrl + id + '.json');
      var nh = meta[id] && meta[id].nh ? getJSON(bankUrl + 'nh/' + id + '.json').then(function (idx) {
        return Promise.all(idx.chapters.map(function (ch, ci) { return ch.f ? getJSON(bankUrl + 'nh/' + id + '-' + ci + '.json') : null; })).then(function (files) { return { idx: idx, files: files }; });
      }) : Promise.resolve(null);
      return Promise.all([base, nh]).then(function (v) { return (cache[id] = B.merge(v[0], v[1])); });
    }
    /* the worksheet was printed, downloaded, shared, opened to work on, or passed over for another: its questions now wait */
    function commit() {
      var g = cache[o.bg];
      if (shared || o.src !== 'bank' || !g || !current || !o.set) return;
      var ids = {}; o.set.ids.forEach(function (id) { ids[id] = 1; });
      P0.memory(o.bg).note(g.items.filter(function (it) { return ids[P0.id(it)]; }));
      store.set('sheets', [o.set].concat(store.get('sheets', []).filter(function (x) { return x.k !== o.set.k; })).slice(0, 30));
      syncMemory();
    }
    function syncMemory() {
      var n = o.src === 'bank' && o.bg && !shared ? P0.memory(o.bg).size() : 0;
      $('ws-mem').hidden = !n;
      $('ws-mem').firstChild.textContent = n ? S.memP(fmtN(n)) : '';
    }
    function drawTree(g) {
      var tree = $('ws-tree'), on = {};
      o.ls.forEach(function (l) { on[l] = 1; });
      tree.innerHTML = g.chapters.map(function (ch, ci) {
        var n = 0, all = true;
        ch.lessons.forEach(function (x) { n += g.cnt[x.i] || 0; if (!on[x.i]) all = false; });
        return '<details class="tq-ch"' + (ch.lessons.some(function (x) { return on[x.i]; }) ? ' open' : '') + '><summary><label class="tool-check"><input type="checkbox" data-ch="' + ci + '"' + (all && ch.lessons.length ? ' checked' : '') + '> <b>' + esc(ch.t) + '</b></label> <small>(' + n + ')</small></summary><ul>' +
          ch.lessons.map(function (x) { return '<li><label class="tool-check"><input type="checkbox" data-l="' + x.i + '" data-c="' + ci + '"' + (on[x.i] ? ' checked' : '') + '> ' + esc(x.t) + ' <small>(' + (g.cnt[x.i] || 0) + ')</small></label></li>'; }).join('') + '</ul></details>';
      }).join('');
      tree.querySelectorAll('[data-ch]').forEach(function (input) {
        input.indeterminate = !input.checked && !!input.closest('details').querySelector('input[data-l]:checked');
      });
      $('ws-lessons').hidden = false;
    }
    function readTree() { o.ls = Array.prototype.slice.call($('ws-tree').querySelectorAll('input[data-l]')).filter(function (x) { return x.checked; }).map(function (x) { return +x.getAttribute('data-l'); }); }
    /* "Theo dạng bài": lesson by lesson, the dạng of the ticked lessons with how many questions each has */
    var dName = {};
    function dangPool(list) { return isDang() ? B.byDang(list, o.dk) : list; }
    function drawDang(g) {
      var box = $('ws-dangs');
      box.hidden = !isDang() || !g || !o.ls.length;
      if (box.hidden) return;
      var groups = B.dangs(g, o.ls), known = {}, on = {};
      groups.forEach(function (gr) { gr.list.forEach(function (x) { known[x.k] = 1; dName[x.k] = x.t; }); });
      o.dk = o.dk.filter(function (k) { return known[k]; });
      o.dk.forEach(function (k) { on[k] = 1; });
      $('ws-dtree').innerHTML = !groups.length ? '<p class="tool-mini">' + esc(S.noDang) + '</p>' : groups.map(function (gr) {
        var all = gr.list.every(function (x) { return on[x.k]; }), some = gr.list.some(function (x) { return on[x.k]; });
        return '<details class="tq-ch"' + (groups.length <= 2 || some ? ' open' : '') + '><summary><label class="tool-check"><input type="checkbox" data-dl="' + gr.l + '"' + (all ? ' checked' : '') + '> <b>' + esc(gr.t) + '</b></label> <small>(' + gr.list.length + ')</small></summary><ul>' +
          gr.list.map(function (x) { return '<li><label class="tool-check"><input type="checkbox" data-dk="' + esc(x.k) + '" data-dc="' + gr.l + '"' + (on[x.k] ? ' checked' : '') + '> ' + esc(x.t) + ' <small>(' + x.n + ')</small></label></li>'; }).join('') + '</ul></details>';
      }).join('');
      $('ws-dtree').querySelectorAll('[data-dl]').forEach(function (input) { input.indeterminate = !input.checked && !!input.closest('details').querySelector('input[data-dk]:checked'); });
    }
    function readDang() { o.dk = Array.prototype.slice.call($('ws-dtree').querySelectorAll('input[data-dk]')).filter(function (x) { return x.checked; }).map(function (x) { return x.getAttribute('data-dk'); }); }
    function syncHave(g) {
      var c = B.counts(dangPool(B.pool(g, o.ls, o.lv)));
      B.KINDS.forEach(function (k) { $('ws-h-' + k).textContent = g && o.ls.length ? S.have(c[k]) : ''; });
    }
    function bankDocs() {
      var g = cache[o.bg];
      if (!g || (!shared && !o.ls.length)) return { docs: [], note: S.needLesson };
      var lang = vi ? 'vi' : 'en', W = P[lang], picked, notes = [];
      if (shared) {
        var byId = new Map(g.items.map(function (it) { return [U.questionId(it), it]; }));
        var exact = shared.ids.map(function (id) { return byId.get(id); });
        if (exact.some(function (it) { return !it; })) return { docs: [], note: S.missing };
        picked = Object.fromEntries(B.KINDS.map(function (k) { return [k, exact.filter(function (it) { return it.y === k; })]; }));
      } else if (isHand()) {
        picked = B.chosen(g, o.ls, o.pick);
        var mine = B.KINDS.flatMap(function (k) { return picked[k].map(P0.id); });
        o.set = { k: U.fingerprint(['hand', o.bg, mine]), ids: mine };
        if (!mine.length) return { docs: [], note: S.needPick };
      } else {
        if (isDang() && !o.dk.length) return { docs: [], note: S.needDang };
        var list = dangPool(B.pool(g, o.ls, o.lv)), have = B.counts(list), stats = {}, mem = P0.memory(o.bg), keep = [];
        // The code alone does not fix the questions any more (used ones are avoided), so the worksheet keeps its own list:
        // in the settings, in "My worksheets" (o.set) and, once it was printed or shared, among the last 30 (store 'sheets').
        var parts = [o.bg, o.seed, o.ls.slice().sort(function (a, b) { return a - b; }), o.lv.slice().sort(), B.KINDS.map(function (k) { return o.n[k]; })];
        if (isDang()) parts.push(o.dk.slice().sort());   // the same lessons with other dạng is another worksheet
        var key = U.fingerprint(parts);
        var known = o.set && o.set.k === key ? o.set : store.get('sheets', []).filter(function (x) { return x.k === key; })[0];
        if (known) { var at = new Map(list.map(function (it) { return [P0.id(it), it]; })); keep = known.ids.map(function (id) { return at.get(id); }).filter(Boolean); }
        picked = B.pick(list, o.n, E.rng(o.seed), { memory: mem, keep: keep, stats: stats });
        o.set = { k: key, ids: B.KINDS.flatMap(function (k) { return picked[k].map(P0.id); }) };
        if (!freshGrade) store.set('opts', o);
        B.KINDS.forEach(function (k) { if (o.n[k] > have[k]) notes.push(S.short(S.kinds[k], o.n[k], have[k])); });
        if (stats.same && !isDang()) notes.push(S.same(stats.same));   // one dạng, many questions: that is what was asked for
        if (stats.again) notes.push(S.again2(stats.again));
      }
      var total = B.KINDS.reduce(function (s, k) { return s + picked[k].length; }, 0);
      if (!total) return { docs: [], note: notes.length ? notes.join(' ') : S.needCount };
      var title = o.title || S.defTitle, lessons = [], from = [];
      B.KINDS.forEach(function (k) { picked[k].forEach(function (it) { var t = g.lt[it.l]; if (t && lessons.indexOf(t) < 0) lessons.push(t); if (it.nh && !it.m && g.src[it.s] && from.indexOf(g.src[it.s]) < 0) from.push(g.src[it.s]); }); });
      var sub = g.name + (lessons.length === 1 ? ' · ' + lessons[0] : '') + (isDang() && o.dk.length === 1 && dName[o.dk[0]] ? ' · ' + dName[o.dk[0]] : '');
      var docs = [], keys = [], versions = [], sp = SPACE[o.space];
      for (var v = 0; v < o.versions; v++) {
        var R = E.rng(o.seed + v * 7919), label = o.versions > 1 ? W.ver + ' ' + (101 + v) : '', key = { label: label, parts: [] };
        var b = ['<header class="tq-head ws-h"><h2>' + esc(title) + '</h2><p>' + esc(sub) + (label ? ' · <b>' + esc(label) + '</b>' : '') + '</p></header>'];
        var study = { label: label, parts: [] };
        if (o.info) b.push(infoLine(W));
        B.KINDS.forEach(function (k) {
          var qs = picked[k];
          if (!qs.length) return;
          if (v > 0) qs = B.shuffled(qs, R);   // other versions: the same questions in another order, options too
          var heading = root.lmDocumentParts.part(lang, k, qs.length);
          var kp = { title: heading.title, y: k, rows: [] };
          var part = { title: heading.title, instructions: heading.instructions, questions: [] };
          b.push(root.lmDocumentParts.heading(lang, k, qs.length));
          qs.forEach(function (it, qi) {
            var body = '<div class="tq-stem"><b>' + W.q + ' ' + (qi + 1) + '.</b> ' + it.q + '</div>', order = null;
            if (k === 'mc') {
              order = [0, 1, 2, 3];
              if (v > 0 && !it.x) order = B.shuffled(order, R);
              body += '<div class="tq-opts c' + (it.c || 1) + '">' + order.map(function (x, n) { return '<span><b>' + 'ABCD'[n] + '.</b> ' + (it.o && it.o[x] != null ? it.o[x] : '') + '</span>'; }).join('') + '</div>';
            } else if (k === 'tf') {
              body += '<table class="tq-tf"><thead><tr><th></th><th>' + W.T + '</th><th>' + W.F + '</th></tr></thead><tbody>' + (it.o || []).map(function (s2, n) { return '<tr><td><b>' + 'abcd'[n] + ')</b> ' + s2 + '</td><td><i></i></td><td><i></i></td></tr>'; }).join('') + '</tbody></table>';
            } else if (k === 'sa') body += '<p class="tq-ans">' + W.ans + ': <i></i></p>' + (sp ? '<div class="ws-space" style="height:' + sp + 'mm"></div>' : '');
            else body += '<div class="ws-space" style="height:' + (sp ? sp * 2 : 30) + 'mm"></div>';
            b.push('<div class="tq-q">' + body + '</div>');
            var answer = B.answerOf(it, order, W);
            kp.rows.push({ n: qi + 1, a: answer, e: it.e, v: B.lvOf(it), wide: k !== 'mc' });
            part.questions.push({ kind: k, body: it.q, answer: answer, solution: it.e,
              key: k === 'mc' ? answer : k === 'tf' ? it.k : '',
              options: order ? order.map(function (i) { return it.o[i]; }) : it.o,
              source: it.nh && !it.m ? g.src[it.s] : '' });
          });
          key.parts.push(kp);
          study.parts.push(part);
        });
        if (!o.key && v === o.versions - 1 && from.length) b.push('<p class="tq-src"><b>' + esc(W.fromNh) + ':</b> ' + from.map(esc).join('; ') + '.</p>');   // the schools and authors are always named
        docs.push({ blocks: b, label: label || title });
        keys.push(key);
        versions.push(study);
      }
      if (o.key) {
        var kb = ['<header class="tq-head"><h2>' + esc(W.key) + '</h2><p>' + esc(title) + ' · ' + esc(g.name) + '</p></header>'];
        keys.forEach(function (key) {
          if (key.label) kb.push('<h3 class="tq-part">' + esc(W.keyOf + ' ' + key.label.replace(/^\D+/, '')) + '</h3>');
          key.parts.forEach(function (kp) {
            var lead = function (r) { return kp.y === 'sa' || kp.y === 'tl' ? '<b>' + W.ans + ':</b> <span class="tq-ka">' + r.a + '</span>' : '<b>' + r.a + '.</b>'; };
            if (o.expl || kp.y === 'tl') kb = kb.concat(['<p class="tq-kt" data-kwn><b>' + esc(kp.title) + '</b></p>'], kp.rows.map(function (r) { return '<ol class="tq-kx" start="' + r.n + '"><li>' + lead(r) + (o.expl && r.e ? ' ' + r.e : '') + '</li></ol>'; }));
            else kb.push('<div><p class="tq-kt"><b>' + esc(kp.title) + '</b></p><div class="tq-kg' + (kp.rows[0].wide ? ' wide' : '') + '">' + kp.rows.map(function (r) { return '<span><b>' + r.n + '.</b> ' + r.a + (r.v ? ' <small class="tq-kv">' + r.v + '</small>' : '') + '</span>'; }).join('') + '</div></div>');
          });
        });
        var mx = {};
        keys[0].parts.forEach(function (kp) { kp.rows.forEach(function (r) { if (r.v) mx[r.v] = (mx[r.v] || 0) + 1; }); });
        if (Object.keys(mx).length) kb.push('<p class="tq-src"><b>' + esc(W.mx) + ':</b> ' + B.LV.filter(function (l) { return mx[l]; }).map(function (l) { return S.lvN[l] + ' ' + mx[l]; }).join(' · ') + '.</p>');
        kb.push('<p class="tq-src"><b>' + esc(W.from) + ':</b> ' + lessons.map(esc).join('; ') + '.</p>');
        if (from.length) kb.push('<p class="tq-src"><b>' + esc(W.fromNh) + ':</b> ' + from.map(esc).join('; ') + '.</p>');
        docs.push({ blocks: kb, key: true, label: W.key });
      }
      return { docs: docs, title: title, subtitle: sub, versions: versions, language: lang, note: notes.join(' '),
        ids: B.KINDS.flatMap(function (k) { return picked[k].map(U.questionId); }),
        signature: U.fingerprint(versions.map(function (version) { return version.parts.map(function (part) {
          return part.questions.map(function (q) { return [q.body, q.options, q.answer]; });
        }); })) };
    }

    /* ---------- "Chọn từng câu": tick the questions one by one (01/01/2027) ----------
       The same list as the picker of "Giao bài" and "Tạo đề" (assets/teacher.js, the .tq-* look of style.css): filters by
       part and level, a search, one row per pattern behind a "+N" button, ▸ for the answer and the explanation. The ticked
       questions are kept as lmPick ids in o.pick, so the worksheet, "My worksheets" and a shared link keep exactly them. */
    var HF = { y: [], v: [], q: '', only: false }, hShown = [], hDrawn = 0, HB = 60, hQ = 0, hIn = 0, hMatch = 0;
    function isHand() { return o.src === 'bank' && o.way === 'hand' && !shared; }
    function isDang() { return o.src === 'bank' && o.way === 'dang' && !shared; }
    function pickSet() { var m = {}; o.pick.forEach(function (id) { m[id] = 1; }); return m; }
    function isOn(it) { return o.pick.indexOf(P0.id(it)) >= 0; }
    function drawTex(box, inline) {
      if (!root.katex) return;
      box.querySelectorAll('.tex').forEach(function (x) {
        try { root.katex.render(x.textContent, x, { displayMode: !inline && x.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' }); x.classList.remove('tex'); } catch (e) { /* left as text */ }
      });
    }
    function hay(it) {
      if (it.$hay == null) {
        var t = d.createElement('div'); t.innerHTML = [it.t || '', it.q || '', (it.o || []).join(' '), it.sk || ''].join(' ');
        it.$hay = (t.textContent || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
      }
      return it.$hay;
    }
    function inLessons(g) { var on = {}; o.ls.forEach(function (l) { on[l] = 1; }); return g.items.filter(function (it) { return on[it.l]; }); }
    function hCounts(g) {
      var c = { mc: 0, tf: 0, sa: 0, tl: 0 }, n = 0, ids = pickSet();
      if (g) inLessons(g).forEach(function (it) { if (ids[P0.id(it)]) { c[it.y]++; n++; } });
      return { c: c, n: n };
    }
    function syncHand() {
      var box = $('ws-hand'); if (!box) return;
      box.hidden = !isHand() || mode !== 'edit';
      if (box.hidden) return;
      var g = cache[o.bg], k = hCounts(g);
      $('ws-hc').textContent = S.pickedN(k.n);
      $('ws-hp').innerHTML = B.KINDS.filter(function (y) { return k.c[y]; }).map(function (y) { return '<span title="' + esc(S.kinds[y]) + '">' + S.yShort[y] + ' <b>' + k.c[y] + '</b></span>'; }).join('');
      $('ws-hsee').textContent = S.see(k.n);
      $('ws-hsee').disabled = !k.n;
    }
    function chips() {
      var g = cache[o.bg], list = g ? inLessons(g) : [], ny = {}, nv = {};
      list.forEach(function (it) { ny[it.y] = (ny[it.y] || 0) + 1; var l = B.lvOf(it); if (l) nv[l] = (nv[l] || 0) + 1; });
      function chip(gr, v, label, n) {
        var on = v ? HF[gr].indexOf(v) >= 0 : !HF[gr].length;
        return '<button type="button" class="cr-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-g="' + gr + '" data-v="' + v + '">' + label + (n != null ? ' <small>' + n + '</small>' : '') + '</button>';
      }
      $('ws-fy').innerHTML = chip('y', '', S.fAll) + B.KINDS.filter(function (y) { return ny[y]; }).map(function (y) { return chip('y', y, esc(S.yShort[y]) + ' · ' + esc(S.kinds[y]), ny[y]); }).join('');
      $('ws-fv').innerHTML = chip('v', '', S.fAll) + B.LV.filter(function (l) { return nv[l]; }).map(function (l) { return chip('v', l, '<span class="tq-lvd v-' + l + '" title="' + esc(S.lvN[l]) + '">' + l + '</span>', nv[l]); }).join('');
    }
    function hFiltered(g) {
      var ids = pickSet(), mem = P0.memory(o.bg), words = HF.q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().split(/\s+/).filter(Boolean);
      var all = inLessons(g); hIn = all.length;
      var out = all.filter(function (it) {
        if (HF.only) return !!ids[P0.id(it)];
        if (HF.y.length && HF.y.indexOf(it.y) < 0) return false;
        if (HF.v.length && HF.v.indexOf(B.lvOf(it)) < 0) return false;
        for (var i = 0; i < words.length; i++) if (hay(it).indexOf(words[i]) < 0) return false;
        return true;
      });
      hMatch = out.length;
      out.forEach(function (it) { it.$rest = null; });
      if (HF.only) return out;
      // one row per pattern (questions that only change the numbers): the ticked ones if any, else one not used yet
      var fams = {}, rows = {};
      out.forEach(function (it) { var f = P0.fam(it); if (f) (fams[f] = fams[f] || []).push(it); });
      Object.keys(fams).forEach(function (f) {
        var on = fams[f].filter(function (it) { return ids[P0.id(it)]; });
        rows[f] = on.length ? on : [fams[f].filter(function (it) { return !mem.has(it); })[0] || fams[f][0]];
        var rest = fams[f].filter(function (it) { return rows[f].indexOf(it) < 0; });
        if (rest.length) rows[f][rows[f].length - 1].$rest = rest;
      });
      return out.filter(function (it) { var f = P0.fam(it); return !f || rows[f].indexOf(it) >= 0; });
    }
    function hRow(it, i, mem) {
      var lv = B.lvOf(it), on = isOn(it), r = d.createElement('div');
      r.className = 'tq-r' + (on ? ' on' : '') + (mem.has(it) ? ' used' : '');
      r.setAttribute('data-i', i);
      var plain = d.createElement('div'); plain.innerHTML = it.t || it.q;
      var ic = (/<img\b/.test(it.q) ? '<span class="tq-ic" title="' + esc(S.fig) + '">🖼</span>' : '') + (/<table\b/.test(it.q) ? '<span class="tq-ic" title="' + esc(S.tab) + '">▦</span>' : '');
      r.innerHTML = '<input type="checkbox"' + (on ? ' checked' : '') + ' aria-label="' + esc((plain.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90)) + '">' +
        '<span class="tq-bd"><b title="' + esc(S.kinds[it.y]) + '">' + S.yShort[it.y] + '</b>' + (lv ? '<i class="v-' + lv + '" title="' + esc(S.lvN[lv]) + '">' + lv + '</i>' : '') + '</span>' +
        '<div class="tq-rc"><small class="tq-used" title="' + esc(S.usedT) + '">' + esc(S.usedTag) + '</small><div class="tq-rq">' + ic + (it.t ? '<b class="tq-rt">' + esc(it.t) + '.</b> ' : '') + it.q + '</div>' +
        (it.$rest ? '<button type="button" class="tq-fam" title="' + esc(S.famT) + '">' + esc(S.famN(it.$rest.length)) + '</button>' : '') + '</div>' +
        '<button type="button" class="tq-rx" aria-expanded="false" aria-label="' + esc(S.expand) + '" title="' + esc(S.expand) + '">▸</button>';
      return r;
    }
    function hMore() {
      var g = cache[o.bg], list = $('ws-hlist'), mem = P0.memory(o.bg), end = Math.min(hShown.length, hDrawn + HB), frag = d.createDocumentFragment(), add = [];
      var prev = hDrawn ? hShown[hDrawn - 1].l : -1;
      for (var i = hDrawn; i < end; i++) {
        var it = hShown[i];
        if (it.l !== prev) { var h = d.createElement('h4'); h.className = 'tq-plh'; h.textContent = g.lt[it.l] || ''; frag.appendChild(h); prev = it.l; }
        var r = hRow(it, i, mem); frag.appendChild(r); add.push(r);
      }
      list.appendChild(frag);
      add.forEach(function (r) { drawTex(r, true); });
      hDrawn = end;
      var btn = $('ws-hmore'), left = hShown.slice(hDrawn).reduce(function (n, x) { return n + 1 + (x.$rest ? x.$rest.length : 0); }, 0);
      btn.hidden = hDrawn >= hShown.length;
      if (!btn.hidden) btn.textContent = S.more + ' (' + S.left(fmtN(left)) + ')';
    }
    function drawHand() {
      syncHand();
      if (!isHand() || $('ws-hand').hidden) return;
      var g = cache[o.bg], list = $('ws-hlist');
      list.replaceChildren(); hShown = []; hDrawn = 0; $('ws-hmore').hidden = true;
      $('ws-hq').disabled = HF.only;
      if (!g || !o.ls.length) { $('ws-fy').innerHTML = $('ws-fv').innerHTML = ''; $('ws-hinfo').textContent = ''; list.innerHTML = '<p class="tq-none">' + esc(S.noLesson) + '</p>'; return; }
      chips();
      app.querySelectorAll('#ws-fy button, #ws-fv button').forEach(function (b) { b.disabled = HF.only; });
      hShown = hFiltered(g);
      if (!hShown.length) list.innerHTML = '<p class="tq-none">' + esc(HF.only ? S.noneOnly : S.none) + '</p>';
      $('ws-hinfo').textContent = hShown.length && !HF.only ? S.shown(fmtN(hMatch), fmtN(hIn)) : '';
      hMore();
    }
    function tick(it, on) {
      var id = P0.id(it), at = o.pick.indexOf(id);
      if (on && at < 0) {
        if (hCounts(cache[o.bg]).n >= B.MAX_HAND) { $('ws-hmsg').textContent = S.max(B.MAX_HAND); return false; }
        o.pick.push(id);
      } else if (!on && at >= 0) o.pick.splice(at, 1);
      return true;
    }
    function picked() { syncHand(); soon(); }
    $('ws-hlist').addEventListener('click', function (e) {
      var t = e.target, r = t.closest ? t.closest('.tq-r') : null;
      if (!r) return;
      var i = +r.getAttribute('data-i'), it = hShown[i];
      if (t.closest('.tq-fam')) {   // the other questions of this pattern, as rows of their own right after this one
        var rest = it.$rest, mem = P0.memory(o.bg), frag = d.createDocumentFragment();
        it.$rest = null; t.closest('.tq-fam').remove();
        $('ws-hlist').querySelectorAll('.tq-r').forEach(function (x) { var j = +x.getAttribute('data-i'); if (j > i) x.setAttribute('data-i', j + rest.length); });
        hShown.splice.apply(hShown, [i + 1, 0].concat(rest)); hDrawn += rest.length;
        var added = rest.map(function (x, k) { var row = hRow(x, i + 1 + k, mem); frag.appendChild(row); return row; });
        var after = r.nextElementSibling && r.nextElementSibling.classList.contains('tq-rd') ? r.nextElementSibling : r;
        r.parentNode.insertBefore(frag, after.nextSibling);
        added.forEach(function (x) { drawTex(x, true); });
        added[0].querySelector('input').focus({ preventScroll: true });
        return;
      }
      if (t.closest('.tq-rx')) {
        var nx = r.nextElementSibling, x = r.querySelector('.tq-rx');
        if (nx && nx.classList.contains('tq-rd')) { nx.remove(); x.setAttribute('aria-expanded', 'false'); x.textContent = '▸'; r.classList.remove('open'); return; }
        var g = cache[o.bg], lv = B.lvOf(it), body = '<div class="tq-stem">' + it.q + '</div>';
        if (it.y === 'mc') body += '<div class="tq-opts c' + (it.c || 1) + '">' + (it.o || []).map(function (op, k) { return '<span' + ('ABCD'[k] === it.k ? ' class="ok"' : '') + '><b>' + 'ABCD'[k] + '.</b> ' + op + '</span>'; }).join('') + '</div>';
        else if (it.y === 'tf') body += '<ol class="tq-rdtf">' + (it.o || []).map(function (op, k) { return '<li><b>' + 'abcd'[k] + ')</b> ' + op + ' <em>' + (String(it.k).charAt(k) === 'T' ? P[vi ? 'vi' : 'en'].T : P[vi ? 'vi' : 'en'].F) + '</em></li>'; }).join('') + '</ol>';
        body += '<div class="tq-rda"><b>' + esc(S.key2) + ':</b> ' + B.answerOf(it, null, P[vi ? 'vi' : 'en']) + '</div>';
        if (it.e) body += '<details class="tq-rde"><summary>' + esc(S.sol) + '</summary>' + it.e + '</details>';
        var m = [esc(S.lesson) + ': ' + esc(g.lt[it.l] || '')];
        if (lv) m.push(esc(S.lvl2) + ': ' + esc(S.lvN[lv]));
        if (it.nh && !it.m && g.src[it.s]) m.push(esc(S.src2) + ': ' + esc(g.src[it.s]));
        var dv = d.createElement('div'); dv.className = 'tq-rd'; dv.innerHTML = body + '<p class="tq-rdm">' + m.join(' · ') + '</p>';
        r.parentNode.insertBefore(dv, r.nextSibling); drawTex(dv);
        x.setAttribute('aria-expanded', 'true'); x.textContent = '▾'; r.classList.add('open');
        return;
      }
      if (t.closest('a')) return;
      var cb = r.querySelector('input');
      if (t !== cb) cb.checked = !cb.checked;
      $('ws-hmsg').textContent = '';
      if (!tick(it, cb.checked)) cb.checked = false;
      r.classList.toggle('on', cb.checked);
      if (HF.only && !cb.checked) drawHand();
      picked();
    });
    $('ws-hand').addEventListener('click', function (e) {
      var c = e.target.closest ? e.target.closest('.tq-chips .cr-chip') : null;
      if (!c) return;
      var gr = c.getAttribute('data-g'), v = c.getAttribute('data-v');
      if (!v) HF[gr] = []; else { var i = HF[gr].indexOf(v); if (i < 0) HF[gr].push(v); else HF[gr].splice(i, 1); }
      drawHand();
      var again = app.querySelector('#ws-hand [data-g="' + gr + '"][data-v="' + v + '"]'); if (again) again.focus({ preventScroll: true });
    });
    $('ws-hq').addEventListener('input', function () { clearTimeout(hQ); hQ = setTimeout(function () { HF.q = $('ws-hq').value; drawHand(); }, 250); });
    $('ws-honly').addEventListener('change', function () { HF.only = this.checked; drawHand(); });
    $('ws-hmore').addEventListener('click', hMore);
    $('ws-hclear').addEventListener('click', function () {
      var n = hCounts(cache[o.bg]).n;
      if (!n || !root.confirm(S.sure(n))) return;
      var off = {}; inLessons(cache[o.bg]).forEach(function (it) { off[P0.id(it)] = 1; });
      o.pick = o.pick.filter(function (id) { return !off[id]; });
      $('ws-hmsg').textContent = ''; drawHand(); picked();
    });
    /* five more at random from what the filters show: new patterns and questions not used yet first (lmPick.take) */
    $('ws-h5').addEventListener('click', function () {
      var g = cache[o.bg]; if (!g || !o.ls.length) { $('ws-hmsg').textContent = S.needLesson; return; }
      var ids = pickSet(), used = {}, pool = [];
      inLessons(g).forEach(function (it) { if (ids[P0.id(it)] && P0.fam(it)) used[P0.fam(it)] = 1; });
      var was = HF.only; HF.only = false;
      hFiltered(g).forEach(function (it) { [it].concat(it.$rest || []).forEach(function (x) { if (!ids[P0.id(x)]) pool.push(x); }); });
      HF.only = was;
      var room = Math.max(0, B.MAX_HAND - hCounts(g).n), add = P0.take(pool, Math.min(5, room), { memory: P0.memory(o.bg), used: used });
      add.forEach(function (it) { tick(it, true); });
      drawHand();
      $('ws-hmsg').textContent = !room ? S.max(B.MAX_HAND) : S.added(add.length);
      picked();
    });
    $('ws-hsee').addEventListener('click', function () { $('ws-preview').onclick(); });

    /* ---------- one place for both ---------- */
    function syncSrc() {
      var bank = o.src === 'bank', hand = isHand(), on = hand ? 'hand' : isDang() || o.src === 'gen' ? 'dang' : 'bank';
      app.querySelectorAll('.ws-bank').forEach(function (x) { x.hidden = !bank; });
      app.querySelectorAll('.ws-dang').forEach(function (x) { x.hidden = !isDang(); });
      app.querySelectorAll('.ws-gen').forEach(function (x) { x.hidden = bank; });
      app.querySelectorAll('.ws-auto').forEach(function (x) { x.hidden = hand || (!bank && x.classList.contains('ws-bank')); });
      if (bank && !cache[o.bg]) $('ws-lessons').hidden = true;
      drawDang(cache[o.bg]);
      app.querySelectorAll('#ws-src button').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-s') === on ? 'true' : 'false'); });
      syncHand();
      $('ws-seedhelp').textContent = bank ? S.seedBank : S.seedHelp;
      fillTopic();
      syncMemory();
    }
    var timer = 0, current = null, mode = shared ? 'study' : 'edit';
    var form = app.querySelector('.ws-set'), wrap = app.querySelector('.ws-wrap');
    var bankPage = bankUrl ? new URL('../', new URL(bankUrl, root.location.href)) : null;
    var newUrl = new URL(root.location.href);
    newUrl.hash = '';
    newUrl.searchParams.delete('grade');
    newUrl.searchParams.delete('chon');
    $('ws-new').href = newUrl.href;

    function shareStatus(message, clearLink) {
      $('ws-share-msg').textContent = message || '';
      $('ws-share-msg').hidden = !message;
      if (clearLink) $('ws-link-field').hidden = true;
    }
    function showPaper() {
      var box = $('ws-paper');
      if (!current || box.firstChild) return;
      var paper = root.lmPaper.make({ docs: current.docs, file: root.lmPaper.slug(current.title || S.defTitle, o.seed),
        title: current.title, kind: 'worksheet', language: current.language });
      box.appendChild(paper.el);
    }
    function showMode(next, focus) {
      mode = next;
      form.hidden = mode !== 'edit';
      wrap.classList.toggle('ws-full', form.hidden);
      $('ws-preview').hidden = !current || mode !== 'edit';
      $('ws-study-button').hidden = !current || mode === 'study';
      $('ws-print-button').hidden = !current || mode !== 'study';
      $('ws-share').hidden = !current;
      $('ws-edit').hidden = Boolean(shared) || mode === 'edit';
      $('ws-new').hidden = !shared;
      $('ws-paper').hidden = mode === 'study';
      $('ws-study').hidden = !current || mode !== 'study';
      var wasHidden = $('ws-hand').hidden; syncHand();
      if (wasHidden && !$('ws-hand').hidden) drawHand();
      if (!current) return;
      if (mode === 'study') {
        if (!$('ws-study').firstChild) U.show($('ws-study'), current, vi, o.src === 'bank' ? bankPage : null);
        if (focus) $('ws-study-title').focus();
      } else {
        showPaper();
        if (focus) $('ws-study-button').focus();
      }
    }
    function setSheet(sheet) {
      current = sheet;
      var label = vi ? 'Xem phiếu và in' : 'Preview and print';
      if (sheet && sheet.ids) {
        var actual = sheet.ids.length;
        var target = shared || isHand() ? actual : B.KINDS.reduce(function (n, k) { return n + o.n[k]; }, 0);
        label += ' · ' + actual + (target > actual ? '/' + target : '') +
          (vi ? ' câu' : target === 1 ? ' question' : ' questions');
      }
      $('ws-preview').textContent = label;
      $('ws-paper').replaceChildren();
      $('ws-study').replaceChildren();
      showMode(mode);
    }
    function build() {
      clearTimeout(timer);
      timer = 0;
      if (!shared) {
        read(); fillTopic();
        if (!freshGrade) { store.set('opts', o); L.note('worksheet-generator', sheetName(o)); }
        if (o.src === 'bank') syncHave(cache[o.bg]);
      }
      var r = o.src === 'bank' ? bankDocs() : genDocs();
      if (shared && (!r.docs.length || r.signature !== shared.sig)) {
        shareStatus(S.missing, true);
        return;
      }
      var tip = $('ws-tip');
      tip.hidden = !!shared || !!r.docs.length || o.src !== 'bank' || !o.bg;
      tip.replaceChildren();
      if (!tip.hidden) {
        var link = document.createElement('button');
        link.type = 'button';
        link.className = 'tool-link';
        link.textContent = !o.ls.length ? (vi ? 'Chọn bài để tạo phiếu' : 'Choose lessons for your worksheet')
          : isHand() ? S.pickTip : isDang() && !o.dk.length ? S.pickDang : (vi ? 'Kiểm tra số câu và mức độ' : 'Check counts and difficulty');
        link.onclick = function () {
          var field = !o.ls.length ? $('ws-tree').querySelector('input[data-ch]') : isHand() ? $('ws-hq') : isDang() && !o.dk.length ? $('ws-dtree').querySelector('input') : $('ws-n-' + B.KINDS[0]);
          if (field) { field.focus(); field.scrollIntoView({ block: 'center' }); }
        };
        tip.appendChild(link);
      }
      $('ws-msg').textContent = r.note || '';
      shareStatus(invalid ? S.badLink : '', true);
      setSheet(r.docs.length ? r : null);
      if (!current) $('ws-paper').innerHTML = '<p class="tl-panel ws-empty">' + esc(isHand() && o.ls.length ? S.needPick : isDang() && o.ls.length ? S.pickDang : S.empty) + '</p>';
    }
    function soon() { clearTimeout(timer); timer = setTimeout(build, 350); }
    function openGrade(id, keepLessons) {
      clearTimeout(timer);
      timer = 0;
      o.bg = id;
      if (!keepLessons) { o.ls = []; o.pick = []; o.dk = []; }
      syncMemory();
      setSheet(null);
      $('ws-lessons').hidden = true;
      $('ws-dangs').hidden = true;
      $('ws-tip').hidden = true;
      if (!id) { soon(); return; }
      $('ws-msg').textContent = S.loading;
      loadGrade(id).then(function (g) { if (o.bg !== id || o.src !== 'bank') return; drawTree(g); drawDang(g); build(); drawHand(); }).catch(function () {
        if (o.bg === id && o.src === 'bank') $('ws-msg').textContent = S.loadErr;
      });
    }
    $('ws-study-button').onclick = function () {
      if (timer) build();
      commit();
      if (current) showMode('study', true);
    };
    $('ws-preview').onclick = function () {
      if (timer) build();
      if (current) showMode('print', true);
      else { $('ws-msg').tabIndex = -1; $('ws-msg').focus(); }
    };
    $('ws-print-button').onclick = function () { showMode('print', true); };
    $('ws-edit').onclick = function () { showMode('edit'); $(o.src === 'bank' ? 'ws-bg' : 'ws-grade').focus(); };
    $('ws-share').onclick = async function () {
      if (timer) build();
      if (!current) return;
      commit();
      var url = new URL(newUrl);
      url.hash = shared ? initialHash : U.makeHash(o, current);
      var link = $('ws-link');
      link.value = url.href;
      $('ws-link-field').hidden = false;
      try {
        await root.navigator.clipboard.writeText(url.href);
        if (link.value === url.href && !$('ws-link-field').hidden) shareStatus(S.copied);
      } catch (e) {
        if (link.value !== url.href || $('ws-link-field').hidden) return;
        shareStatus(S.copyHelp);
        link.focus();
        link.select();
      }
    };
    root.addEventListener('hashchange', function () {
      if (root.location.hash !== initialHash && (shared || invalid || root.location.hash.startsWith('#worksheet='))) root.location.reload();
    });
    // Resume normal autosave on the first edit. Reloading then restores the edited draft.
    function beginDraft() {
      if (!freshGrade) return;
      freshGrade = false;
      root.history.replaceState(root.history.state, '', newUrl.href);
    }
    form.addEventListener('input', beginDraft);
    form.addEventListener('change', beginDraft);
    form.addEventListener('click', function (e) {
      if (e.target.closest('#ws-src button, #ws-level button, #ws-again, #ws-lall, #ws-lnone')) beginDraft();
    }, true);
    form.addEventListener('change', function (e) {
      var t = e.target;
      if (t.id === 'ws-grade') { read(); fillTopic(); }
      else if (t.id === 'ws-topic') { o.topic = t.value; o.kind = 'mix'; fillTopic(); }
      else if (t.id === 'ws-bg') { openGrade(t.value, false); return; }
      else if (t.hasAttribute('data-dl')) { $('ws-dtree').querySelectorAll('input[data-dc="' + t.getAttribute('data-dl') + '"]').forEach(function (x) { x.checked = t.checked; }); readDang(); }
      else if (t.hasAttribute('data-dk')) { var dl = t.getAttribute('data-dc'), mine = Array.prototype.slice.call($('ws-dtree').querySelectorAll('input[data-dc="' + dl + '"]')), head = $('ws-dtree').querySelector('input[data-dl="' + dl + '"]');
        head.checked = mine.every(function (x) { return x.checked; });
        head.indeterminate = !head.checked && mine.some(function (x) { return x.checked; });
        readDang();
      }
      else if (t.hasAttribute('data-ch')) { var ci = t.getAttribute('data-ch'); $('ws-tree').querySelectorAll('input[data-c="' + ci + '"]').forEach(function (x) { x.checked = t.checked; }); readTree(); }
      else if (t.hasAttribute('data-c')) { var c2 = t.getAttribute('data-c'), all = Array.prototype.slice.call($('ws-tree').querySelectorAll('input[data-c="' + c2 + '"]')); var chapter = $('ws-tree').querySelector('input[data-ch="' + c2 + '"]');
        chapter.checked = all.every(function (x) { return x.checked; });
        chapter.indeterminate = !chapter.checked && all.some(function (x) { return x.checked; });
        readTree();
      }
      if (t.hasAttribute('data-ch') || t.hasAttribute('data-c')) { drawHand(); drawDang(cache[o.bg]); }
      soon();
    });
    form.addEventListener('input', function (e) { if (e.target.matches('input[type=text], input[type=number]')) soon(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); build(); });
    $('ws-level').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; o.level = Number(b.getAttribute('data-l')); fillTopic(); if (E.topic(o.topic).range) { $('ws-max').value = String([20, 100, 1000][o.level - 1]); } soon(); };
    $('ws-paper').addEventListener('click', function (e) { if (e.target.closest('[data-lp]')) commit(); }, true);
    $('ws-mem').querySelector('button').onclick = function () { P0.memory(o.bg).clear(); syncMemory(); };
    $('ws-again').onclick = function () { if (timer) build(); commit(); $('ws-seed').value = String(1000 + L.randInt(900000)); build(); };
    $('ws-lall').onclick = function () { $('ws-tree').querySelectorAll('input').forEach(function (x) { x.checked = true; x.indeterminate = false; }); readTree(); drawHand(); drawDang(cache[o.bg]); soon(); };
    $('ws-lnone').onclick = function () { $('ws-tree').querySelectorAll('input').forEach(function (x) { x.checked = false; x.indeterminate = false; }); readTree(); drawHand(); drawDang(cache[o.bg]); soon(); };
    $('ws-dall').onclick = function () { $('ws-dtree').querySelectorAll('input').forEach(function (x) { x.checked = true; x.indeterminate = false; }); readDang(); soon(); };
    $('ws-dnone').onclick = function () { $('ws-dtree').querySelectorAll('input').forEach(function (x) { x.checked = false; x.indeterminate = false; }); readDang(); soon(); };
    function setSrc(s2) {
      o.src = s2 === 'gen' ? 'gen' : 'bank'; if (s2 !== 'gen') o.way = s2 === 'hand' ? 'hand' : s2 === 'dang' ? 'dang' : 'auto';
      syncSrc();
      if (o.src === 'bank') {
        build(); drawHand();
        loadIndex().then(function () { if (o.src !== 'bank') return; if (o.bg && !cache[o.bg]) openGrade(o.bg, true); else { build(); drawHand(); } }).catch(function () { $('ws-msg').textContent = S.loadErr; });
      }
      else build();
    }
    if ($('ws-src')) {
      $('ws-src').onclick = function (e) { var b = e.target.closest('button'); if (b) setSrc(b.getAttribute('data-s')); };
      // the number drills (assets/tools/exgen.js) are one press away from "Theo dạng bài", and back
      $('ws-togen').onclick = function () { beginDraft(); setSrc('gen'); };
      $('ws-tobank').onclick = function () { beginDraft(); setSrc('dang'); };
    }
    syncSrc();
    if (shared) {
      showMode('study');
      if (shared.src === 'gen') build();
      else if (!bankUrl) shareStatus(S.badLink, true);
      else {
        shareStatus(S.loading, true);
        loadIndex().then(function () {
          if (!o.bg) { shareStatus(S.missing, true); return; }
          return loadGrade(o.bg).then(build);
        }).catch(function () { shareStatus(S.loadErr, true); });
      }
    } else if (o.src === 'bank') {
      build(); drawHand();
      loadIndex().then(function () { if (o.src === 'bank' && o.bg) openGrade(o.bg, true); }).catch(function () { $('ws-msg').textContent = S.loadErr; });
    } else build();
  });
}
