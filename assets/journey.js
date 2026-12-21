/* Lemonmath · My progress (Hành trình học).
 * Everything here is worked out in the browser from the journal site.js keeps (window.lmJournal):
 * the lessons ticked as done and every test handed in (score, date, right answers by level NB/TH/VD/VDC).
 * lessons.json (next to this page) lists the tracks in order, so the page can say what comes next.
 *
 * The dashboard shows weekly scores, test history, practice completion, and what to learn or review next.
 * Learning code (Bậc 2): save the journey on the server under a 12-character code, use it on another device, or let a
 * parent follow it read-only. No name, e-mail or password; the server keeps only what the page needs.
 */
(function () {
  'use strict';
  var d = document, app = d.getElementById('jr-app');
  if (!app) return;
  var vi = d.documentElement.lang === 'vi', API = (app.getAttribute('data-api') || '').replace(/\/+$/, ''), J = window.lmJournal;
  var DAY = 864e5, VN = 7 * 3600e3, PASS = 5, WEAK = 6.5, GOOD = 8, HISTORY_PAGE = 12;

  var T = vi ? {
    loading: 'Đang tải…', today: 'Hôm nay nên làm gì?', week: 'Tuần này', scores: 'Điểm qua từng lần làm', levels: 'Theo mức độ câu hỏi', reviews: 'Lịch ôn tập', tracks: 'Tiến độ theo lớp',
    classToday: 'Ưu tiên bài giáo viên giao', classLocked: 'Mở bài giáo viên giao để xem việc sắp đến hạn và quá hạn.',
    classDue: 'Sắp đến hạn', classLate: 'Quá hạn chưa nộp', classDetails: 'Xem tất cả bài giáo viên giao',
    classDeadline: function (date) { return 'Hạn nộp ' + date; },
    classMissed: function (date) { return 'Đã hết hạn lúc ' + date + '. Hỏi giáo viên nếu em cần nộp bổ sung.'; },
    review: 'Ôn lại', next: 'Học tiếp', practise: 'Luyện thêm', start: 'Bắt đầu',
    whyReview: function (s, when) { return 'Lần trước ' + s + ' điểm · ' + when; }, dueNow: 'đến hạn ôn hôm nay', dueOn: function (x) { return 'đến hạn ôn ' + x; },
    whyNext: function (tr, ch) { return 'Bài kế tiếp · ' + tr + ' · ' + ch; }, whyFirst: function (tr) { return 'Bài đầu tiên của ' + tr; },
    lvTip: { VD: 'Luyện câu Vận dụng', VDC: 'Luyện câu Vận dụng cao', TH: 'Củng cố phần hiểu bài', NB: 'Ôn lại kiến thức cơ bản' },
    whyLv: function (L, p, title) { return 'Bạn đúng ' + p + '% câu ' + LVN[L] + ' gần đây. Làm lại bài test của “' + title + '”, đọc kĩ lời giải các câu sai.'; },
    allDone: function (tr) { return 'Bạn đã học hết các bài đang có của ' + tr + '. Tuyệt vời! Ôn lại những bài dưới ' + fmt(GOOD) + ' điểm cho thật vững.'; },
    empty: 'Chưa có gì ở đây: trang sẽ tự gợi ý sau khi bạn học vài bài.', emptyHow: 'Học xong bài nào, bấm “Đánh dấu đã học xong”, rồi làm bài test cuối bài. Trang này sẽ cho biết nên học gì tiếp, bài nào cần ôn và bạn tiến bộ ra sao.', pickGrade: 'Bạn đang học lớp mấy?',
    goal: 'Mục tiêu và chuỗi ngày học', lessonsWk: function (n, g) { return n + '/' + g + ' bài'; }, goalSel: 'Mục tiêu mỗi tuần', perWeek: function (n) { return n + ' bài một tuần'; },
    streak: function (n) { return n ? n + ' ngày học liên tiếp' : 'Chưa có chuỗi ngày học'; }, streakTip: 'Mỗi ngày học một chút, dù chỉ một bài test, là chuỗi ngày dài thêm.',
    goalMet: 'Đạt mục tiêu tuần rồi! 🎉', daysWk: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    weeklyAvg: 'Điểm trung bình', submissions: 'Lượt nộp bài', practisedWeek: 'Bài học đã luyện',
    noWeek: 'Chưa có điểm tuần này', lastWeek: 'Tuần trước', weekChange: function (s) { return s + ' điểm so với tuần trước'; }, sameWeek: 'Bằng tuần trước',
    trend: 'Điểm trung bình 6 tuần', trendNote: 'Mỗi lượt nộp được quy về thang 10 và tính như nhau. Tuần bắt đầu vào thứ Hai (giờ Việt Nam).',
    noWeekPoints: 'Chưa có điểm', allHistory: 'Tất cả thời gian', historyRange: 'Thời gian', noPeriod: 'Chưa có lượt nộp trong khoảng này.',
    historyCount: function (n, total) { return 'Đang xem ' + n + '/' + total + ' lượt nộp'; }, showMore: 'Xem thêm kết quả',
    kinds: { quiz: 'Bài luyện', test: 'Bài kiểm tra', paper: 'Đề tự luyện' }, noScores: 'Nộp bài luyện hoặc bài kiểm tra trong trang bài học để xem điểm tại đây.',
    practiceProgress: 'Hoàn thành bài luyện theo lớp', practiceNote: 'Tính các bài tự luyện có lưu điểm trong Hành trình học. Mỗi bài chỉ tính một lần dù làm lại nhiều lần.',
    practiceCount: function (n, total) { return n + '/' + total + ' bài đã nộp'; }, nextPractice: 'Tiếp tục luyện',
    focus: 'Cần ôn thêm', highlight: 'Điểm nổi bật', highScore: 'Điểm cao tuần này', best: 'Tiến bộ rõ nhất',
    weakNote: function (a, b) { return 'Hai lượt gần nhất đạt ' + a + ' và ' + b + '/10. Xem lại lời giải câu sai rồi thử làm lại.'; },
    gainNote: function (a, b, delta) { return 'Cùng một bài kiểm tra · từ ' + a + ' lên ' + b + '/10 (+' + delta + ' điểm)'; },
    lvNote: 'Tính trên các câu đã gắn mức độ trong 60 ngày qua.', lvNone: 'Chưa đủ câu hỏi có gắn mức độ để tính. Làm thêm vài bài test nhé.', right: 'đúng', qs: 'câu',
    dueList: 'Đến hạn ôn', soonList: 'Sắp đến hạn', noReview: 'Không có bài nào cần ôn. Bài nào dưới ' + fmt(WEAK) + ' điểm sẽ được nhắc ôn sau 1, 3 rồi 7 ngày.',
    learned: function (a, b) { return a + '/' + b + ' bài'; }, chapter: 'Chương', doneMark: 'đã học',
    save: 'Dùng ở máy khác, cho bố mẹ cùng xem', saveLead: 'Lưu bài đã học và điểm tự luyện bằng mã học tập 12 kí tự để xem trên máy khác hoặc chia sẻ với bố mẹ.',
    ways: { make: 'Lưu bằng mã mới', have: 'Tôi đã có mã', parent: 'Bố mẹ xem tiến độ của con' },
    nick: 'Tên gọi', nickHint: 'Không bắt buộc. Để bố mẹ biết là của ai, ví dụ: An lớp 6. Đừng ghi họ tên đầy đủ.',
    consent: 'Mình đã hỏi và bố mẹ (người giám hộ) đồng ý lưu tiến độ học bằng mã này. <a href="/vi/bao-mat/" target="_blank" rel="noopener">Lemonmath lưu những gì?</a>', needConsent: 'Bạn đánh dấu ô bố mẹ đồng ý trước nhé.',
    make: 'Tạo mã học tập', code: 'Mã học tập', codePh: 'XXXX-XXXX-XXXX', use: 'Dùng mã này trên máy này', useNote: 'Tiến độ trên máy này và tiến độ đã lưu bằng mã sẽ được gộp lại, không mất gì.',
    view: 'Xem tiến độ', remember: 'Nhớ mã trên máy này để lần sau mở là thấy ngay',
    privacy: 'Mã lưu tiến độ, tên gọi, điểm và câu trả lời đã nộp trong đề thi thử. Ai có mã đều có thể dùng mã trên máy khác. Không dùng trong 12 tháng thì dữ liệu tự xoá.',
    mocks: 'Lịch sử làm đề thi thử', mocksSyncing: 'Đang đồng bộ các bài thi thử…',
    mocksSynced: 'Đã đồng bộ lịch sử làm đề thi thử.', mocksPending: 'Chưa đồng bộ được các bài thi thử. Bạn có thể thử lại trong Lịch sử làm đề.',
    yourCode: 'Mã học tập của bạn', keepCode: 'Ghi mã vào vở hoặc chụp màn hình. Nhập mã này trên máy khác để học tiếp; đưa cho bố mẹ để bố mẹ cùng xem.',
    linked: 'Hành trình đang được lưu bằng mã', synced: function (t) { return 'Đồng bộ lần cuối: ' + t; }, never: 'chưa đồng bộ',
    syncNow: 'Đồng bộ ngay', copy: 'Chép mã', copied: 'Đã chép ✓', more: 'Ngừng hoặc xoá',
    unlink: 'Ngừng dùng mã trên máy này', unlinkNote: 'Tiến độ vẫn ở trên máy này và mã vẫn dùng được ở máy khác.', sureUnlink: 'Ngừng dùng mã trên máy này?',
    del: 'Xoá hành trình đã lưu trên máy chủ', delNote: 'Mã sẽ không dùng được nữa ở mọi máy. Tiến độ trên máy này vẫn giữ.', sureDel: 'Xoá hẳn hành trình đã lưu bằng mã này? Không lấy lại được.', deleted: 'Đã xoá trên máy chủ.',
    parentBar: function (n, t) { return 'Đang xem hành trình của ' + (n || 'con') + ' · cập nhật ' + t; }, exitView: 'Thoát', forget: 'Quên mã này trên máy',
    errs: { bad_code: 'Mã chưa đúng. Kiểm tra lại đủ 12 kí tự.', no_journey: 'Không tìm thấy hành trình với mã này. Kiểm tra lại, hoặc mã đã bị xoá.', too_many: 'Hôm nay mạng này đã tạo quá nhiều mã. Bạn thử lại ngày mai nhé.', net: 'Chưa kết nối được. Kiểm tra mạng rồi thử lại.' }
  } : {
    loading: 'Loading…', today: 'What to do today', week: 'This week', scores: 'Scores over time', levels: 'By kind of question', reviews: 'Review schedule', tracks: 'Progress by grade',
    classToday: 'Teacher assignments to prioritise', classLocked: 'Open your teacher assignments to see what is due soon or overdue.',
    classDue: 'Due soon', classLate: 'Overdue', classDetails: 'View all teacher assignments',
    classDeadline: function (date) { return 'Due ' + date; },
    classMissed: function (date) { return 'Closed ' + date + '. Ask your teacher if you need to hand it in late.'; },
    review: 'Review', next: 'Learn next', practise: 'Practise', start: 'Start',
    whyReview: function (s, when) { return 'Last time ' + s + ' points · ' + when; }, dueNow: 'due today', dueOn: function (x) { return 'due ' + x; },
    whyNext: function (tr, ch) { return 'Next lesson · ' + tr + ' · ' + ch; }, whyFirst: function (tr) { return 'First lesson of ' + tr; },
    lvTip: { VD: 'Practise application questions', VDC: 'Practise harder application questions', TH: 'Strengthen understanding', NB: 'Go over the basics again' },
    whyLv: function (L, p, title) { return 'You got ' + p + '% of recent ' + LVN[L] + ' questions right. Retake the test of “' + title + '” and read the explanations for the ones you miss.'; },
    allDone: function (tr) { return 'You have finished every lesson available in ' + tr + '. Brilliant! Review any lesson under ' + fmt(GOOD) + ' points until it is solid.'; },
    empty: 'Nothing here yet: suggestions appear once you have done a few lessons.', emptyHow: 'When you finish a lesson, press “Mark as complete”, then take the test at the end. This page will then tell you what to learn next, what to review and how you are improving.', pickGrade: 'Which grade are you in?',
    goal: 'Goal and streak', lessonsWk: function (n, g) { return n + '/' + g + ' lessons'; }, goalSel: 'Weekly goal', perWeek: function (n) { return n + ' lessons a week'; },
    streak: function (n) { return n ? n + '-day streak' : 'No streak yet'; }, streakTip: 'A little every day, even one test, makes the streak grow.',
    goalMet: 'Weekly goal reached! 🎉', daysWk: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    weeklyAvg: 'Average score', submissions: 'Submissions', practisedWeek: 'Lessons practised',
    noWeek: 'No scores this week', lastWeek: 'Last week', weekChange: function (s) { return s + ' points vs last week'; }, sameWeek: 'Same as last week',
    trend: 'Average scores over 6 weeks', trendNote: 'Each submission is converted to a score out of 10 and weighted equally. Weeks start on Monday (Vietnam time).',
    noWeekPoints: 'No scores', allHistory: 'All time', historyRange: 'Date range', noPeriod: 'No submissions in this date range.',
    historyCount: function (n, total) { return 'Showing ' + n + ' of ' + total + ' submissions'; }, showMore: 'Show more results',
    kinds: { quiz: 'Practice quiz', test: 'Test', paper: 'Practice paper' }, noScores: 'Submit a quiz or test on a lesson page to see your scores here.',
    practiceProgress: 'Practice completion by grade', practiceNote: 'Includes self-study assessments with scores in your learning journey. Each assessment counts once even if you retake it.',
    practiceCount: function (n, total) { return n + ' of ' + total + ' assessments submitted'; }, nextPractice: 'Continue practising',
    focus: 'Needs more practice', highlight: 'Highlights', highScore: 'High score this week', best: 'Biggest improvement',
    weakNote: function (a, b) { return 'Your last two scores were ' + a + ' and ' + b + '/10. Read the explanations for the questions you missed, then try again.'; },
    gainNote: function (a, b, delta) { return 'Same assessment · from ' + a + ' to ' + b + '/10 (+' + delta + ' points)'; },
    lvNote: 'From questions tagged with a level in the last 60 days.', lvNone: 'Not enough tagged questions yet. Take a few more tests.', right: 'right', qs: 'questions',
    dueList: 'Due now', soonList: 'Coming up', noReview: 'Nothing to review. Any lesson under ' + fmt(WEAK) + ' points comes back after 1, 3 and then 7 days.',
    learned: function (a, b) { return a + '/' + b + ' lessons'; }, chapter: 'Chapter', doneMark: 'done',
    save: 'Use it on another device, or with your parents', saveLead: 'Save completed lessons and practice scores with a 12-character learning code to see them on another device or share them with your parents.',
    ways: { make: 'Save with a new code', have: 'I have a code', parent: 'Parents: follow my child' },
    nick: 'Nickname', nickHint: 'Optional. So your parents know whose it is, e.g. An, grade 6. Do not use your full name.',
    consent: 'I have asked, and my parent or guardian agrees to saving my progress with this code. <a href="/privacy/" target="_blank" rel="noopener">What does Lemonmath keep?</a>', needConsent: 'Please tick the box to say your parent agrees.',
    make: 'Make my learning code', code: 'Learning code', codePh: 'XXXX-XXXX-XXXX', use: 'Use this code on this device', useNote: 'Progress on this device and progress saved with the code are merged; nothing is lost.',
    view: 'See progress', remember: 'Remember the code on this device so it opens straight away next time',
    privacy: 'The code saves your progress, nickname, scores and submitted mock exam answers. Anyone with the code can use it on another device. Data is deleted after 12 months without use.',
    mocks: 'Mock exam history', mocksSyncing: 'Syncing submitted mock exams…',
    mocksSynced: 'Mock exam history is synced.', mocksPending: 'Your mock exams could not sync. You can try again in Mock exam history.',
    yourCode: 'Your learning code', keepCode: 'Write it in your book or take a screenshot. Type it on another device to carry on; give it to your parents so they can follow along.',
    linked: 'Your journey is saved with the code', synced: function (t) { return 'Last synced: ' + t; }, never: 'not yet',
    syncNow: 'Sync now', copy: 'Copy the code', copied: 'Copied ✓', more: 'Stop or delete',
    unlink: 'Stop using the code on this device', unlinkNote: 'Your progress stays on this device and the code still works elsewhere.', sureUnlink: 'Stop using the code on this device?',
    del: 'Delete the saved journey from the server', delNote: 'The code will stop working everywhere. Progress on this device is kept.', sureDel: 'Delete the journey saved with this code for good? It cannot be undone.', deleted: 'Deleted from the server.',
    parentBar: function (n, t) { return 'Viewing ' + (n || 'your child') + '’s journey · updated ' + t; }, exitView: 'Leave', forget: 'Forget this code here',
    errs: { bad_code: 'That code is not right. Check all 12 characters.', no_journey: 'No journey with this code. Check it, or it may have been deleted.', too_many: 'Too many codes were made from this network today. Please try again tomorrow.', net: 'Could not connect. Check the connection and try again.' }
  };
  var LVN = vi ? { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' } : { NB: 'recall', TH: 'understanding', VD: 'application', VDC: 'harder application' };
  var LVS = ['NB', 'TH', 'VD', 'VDC'];

  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(x) { var t = (Math.round(x * 10) / 10).toString(); return vi ? t.replace('.', ',') : t; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  var locale = vi ? 'vi-VN' : 'en-GB', zone = 'Asia/Ho_Chi_Minh';
  var fDay = new Intl.DateTimeFormat(locale, { timeZone: zone, weekday: 'short', day: 'numeric', month: 'numeric' }).format;
  var fWhen = new Intl.DateTimeFormat(locale, { timeZone: zone, hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' }).format;
  var fDate = new Intl.DateTimeFormat(locale, { timeZone: zone, day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format;
  function fDM(t) { var x = new Date(t + VN); return x.getUTCDate() + '/' + (x.getUTCMonth() + 1); }
  function dayKey(t) { return Math.floor((t + VN) / DAY); }
  function midnight(t) { return dayKey(t) * DAY - VN; }
  function weekStart(t) { return midnight(t) - ((new Date(t + VN).getUTCDay() + 6) % 7) * DAY; }
  function band(s) { return s < PASS ? 'b0' : s < WEAK ? 'b1' : s < GOOD ? 'b2' : 'b3'; }

  var DATA = null, IDX = Object.create(null), viewing = null;     // viewing: { doc, at } when a parent looks at a child's journey
  var classwork = null, classResults = null, reminderTimer;
  var planner = $('#jr-planner');

  function indexLessons() {
    DATA.tracks.forEach(function (tr, ti) {
      tr.order = ti;
      tr.ch.forEach(function (ch) {
        ch.ls.forEach(function (x, li) { IDX[x[0]] = { id: x[0], title: x[1], url: x[2], practiceCount: x[3] || 0, on: x[4] || null, ch: ch, tr: tr, i: li }; });
      });
    });
  }

  /* ------------------------------------------------------------ the numbers */
  function analyse(doc, now) {
    var ws = weekStart(now), since = now - 60 * DAY;
    var A = { per: Object.create(null), log: [], days: {}, last: null, needsReview: [] };
    (Array.isArray(doc.log) ? doc.log : []).forEach(function (e) {
      if (!e || !Number.isFinite(e.t) || e.t <= 0 || e.t > now || !Number.isFinite(e.m) || e.m <= 0 ||
          !Number.isFinite(e.g) || e.g < 0 || e.g > e.m + 0.001) return;
      var r = { t: e.t, s: Math.min(10, e.g / e.m * 10), l: e.l, k: e.k, q: Number.isInteger(e.q) && e.q >= 0 ? e.q : 0, v: e.v };
      A.log.push(r); A.days[dayKey(e.t)] = 1;
      if (e.l && IDX[e.l]) { (A.per[e.l] = A.per[e.l] || []).push(r); if (!A.last || e.t > A.last.t) A.last = { t: e.t, l: e.l }; }
    });
    A.log.sort(function (a, b) { return a.t - b.t; });
    Object.keys(A.per).forEach(function (k) { A.per[k].sort(function (a, b) { return a.t - b.t; }); });
    var dn = doc.done || {};
    Object.keys(dn).forEach(function (id) {
      var t = dn[id];
      if (t > 1 && t <= now) { A.days[dayKey(t)] = 1; if (IDX[id] && (!A.last || t > A.last.t)) A.last = { t: t, l: id }; }
    });
    A.isDone = function (id) { var b = best(id); return dn[id] > 0 || (b != null && b >= PASS); };
    function best(id) { var p = A.per[id]; return p ? Math.max.apply(null, p.map(function (x) { return x.s; })) : null; }
    A.best = best;
    // reviews: the latest score of a lesson decides; under 6.5 comes back after 1, 3, then 7 days; 6.5 to 8 after 7 days
    A.reviews = [];
    Object.keys(A.per).forEach(function (id) {
      var p = A.per[id], last = p[p.length - 1];
      if (last.s >= GOOD) return;
      var low = 0; for (var i = p.length - 1; i >= 0 && p[i].s < WEAK; i--) low++;
      var gap = last.s >= WEAK ? 7 : low <= 1 ? 1 : low === 2 ? 3 : 7;
      A.reviews.push({ id: id, s: last.s, due: midnight(last.t) + gap * DAY, light: last.s >= WEAK });
      if (low >= 2 && p[p.length - 2].t >= since) A.needsReview.push({ id: id, scores: p.slice(-2), t: last.t });
    });
    A.needsReview.sort(function (a, b) { return b.t - a.t; });
    A.reviews.sort(function (a, b) { return a.due - b.due || a.s - b.s; });
    A.due = A.reviews.filter(function (r) { return r.due <= now; });
    A.soon = A.reviews.filter(function (r) { return r.due > now; });
    // streak: days in a row with something done, up to today (or yesterday, if today has not started yet)
    var n = 0, t = midnight(now);
    if (!A.days[dayKey(t)]) t -= DAY;
    while (A.days[dayKey(t)]) { n++; t -= DAY; }
    A.streak = n;
    // this week: different lessons touched (a test handed in or ticked as done)
    var wk = Object.create(null);
    A.log.forEach(function (r) { if (r.t >= ws) wk[r.l || r.t] = 1; });
    Object.keys(dn).forEach(function (id) { if (dn[id] >= ws && dn[id] <= now) wk[id] = 1; });
    A.week = Object.keys(wk).length;
    A.weekDays = T.daysWk.map(function (_, i) { return !!A.days[dayKey(ws + i * DAY)]; });
    A.weeks = [-5, -4, -3, -2, -1, 0].map(function (offset) {
      var start = ws + offset * 7 * DAY, end = start + 7 * DAY;
      var rows = A.log.filter(function (r) { return r.t >= start && r.t < end; });
      return { start: start, end: end, rows: rows, avg: rows.length ? rows.reduce(function (sum, r) { return sum + r.s; }, 0) / rows.length : null };
    });
    A.currentWeek = A.weeks[A.weeks.length - 1];
    A.lastWeek = A.weeks[A.weeks.length - 2];
    A.weekPractised = new Set(A.currentWeek.rows.filter(function (r) { return IDX[r.l]; }).map(function (r) { return r.l; })).size;
    A.high = A.currentWeek.rows.reduce(function (best, r) { return r.s >= GOOD && (!best || r.s >= best.s) ? r : best; }, null);
    // levels, last 60 days
    A.lv = {}; var lvLesson = {};
    A.log.forEach(function (r) {
      if (r.t < since || !r.v) return;
      LVS.forEach(function (L) {
        var x = r.v[L]; if (!Array.isArray(x) || !Number.isFinite(x[0]) || !Number.isFinite(x[1]) || x[1] <= 0 || x[0] < 0 || x[0] > x[1]) return;
        A.lv[L] = A.lv[L] || [0, 0]; A.lv[L][0] += x[0]; A.lv[L][1] += x[1];
        if (IDX[r.l] && x[1] > x[0]) { lvLesson[L] = lvLesson[L] || Object.create(null); lvLesson[L][r.l] = (lvLesson[L][r.l] || 0) + x[1] - x[0]; }
      });
    });
    A.lvLesson = function (L) { var m = lvLesson[L] || {}, k = Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }); return k[0]; };
    // Compare retakes of the same assessment, not quizzes of different difficulty in one lesson.
    var assessments = new Map();
    A.log.forEach(function (r) {
      if (!IDX[r.l]) return;
      var key = JSON.stringify([r.l, r.k, r.q]), first = assessments.get(key);
      assessments.set(key, { id: r.l, a: first ? first.a : r.s, b: r.s, t: r.t });
    });
    A.gains = Array.from(assessments.values()).filter(function (g) { return g.b - g.a >= 1 - 1e-9; })
      .sort(function (x, y) { return (y.b - y.a) - (x.b - x.a) || y.t - x.t; });
    return A;
  }

  function nextLesson(A, skip) {
    if (!A.last) return null;
    var cur = IDX[A.last.l], tr = cur.tr, flat = [];
    tr.ch.forEach(function (ch) { ch.ls.forEach(function (x) { flat.push(IDX[x[0]]); }); });
    var pos = flat.indexOf(cur);
    var free = function (x) { return !A.isDone(x.id) && !skip[x.id]; };     // not a lesson already suggested for review
    for (var i = pos + 1; i < flat.length; i++) if (free(flat[i])) return flat[i];
    for (i = 0; i < pos; i++) if (free(flat[i])) return flat[i];
    for (i = 0; i < flat.length; i++) if (!A.isDone(flat[i].id)) return null;
    return { allDone: tr };
  }
  function lvAdvice(A) {
    // the weakest level with enough questions, when it is clearly behind the level below it
    var pc = {}; LVS.forEach(function (L) { var x = A.lv[L]; if (x && x[1] >= 4) pc[L] = Math.round(100 * x[0] / x[1]); });
    var order = ['NB', 'TH', 'VD', 'VDC'];
    for (var i = 0; i < order.length; i++) {
      var L = order[i]; if (pc[L] == null || pc[L] >= 50) continue;
      var id = A.lvLesson(L); if (!id || !IDX[id]) continue;
      return { L: L, p: pc[L], ls: IDX[id] };
    }
    return null;
  }

  /* ------------------------------------------------------------ drawing */
  function card(icon, label, title, why, url) {
    return '<a class="jr-step" href="' + esc(url) + '"><span class="jr-ico" aria-hidden="true">' + icon + '</span><span class="jr-st"><small>' + esc(label) + '</small><b>' + esc(title) + '</b><span>' + esc(why) + '</span></span><span class="jr-go" aria-hidden="true">→</span></a>';
  }
  function drawClassReminders() {
    clearTimeout(reminderTimer);
    var target = $('#jr-class-today', app);
    if (!target) return;
    if (!classResults) {
      target.innerHTML = '<p class="tool-mini"><a href="#jr-classwork">' + T.classLocked + '</a></p>';
      return;
    }
    if (!window.lmClassworkPriority) return;
    var now = Date.now(), queue = window.lmClassworkPriority(classResults, now);
    // Leave room for one overdue reminder while keeping the soonest actionable work first.
    var deadlineRows = queue.due.slice(0, queue.overdue.length ? 2 : 3), homework = app.getAttribute('data-classwork');
    var rows = deadlineRows.map(function (work) {
      return card('⏰', T.classDue, work.title, T.classDeadline(fDate(work.close_at)), homework + '?m=' + work.code + '&from=journey');
    });
    queue.overdue.slice(0, 3 - rows.length).forEach(function (work) {
      rows.push(card('📌', T.classLate, work.title, T.classMissed(fDate(work.close_at)), '#jr-classwork'));
    });
    target.innerHTML = rows.length ? '<h3>' + T.classToday + '</h3><div class="jr-steps">' + rows.join('') +
      '</div><p class="tool-mini"><a href="#jr-classwork">' + T.classDetails + '</a></p>' : '';
    if (Number.isFinite(queue.nextChange)) reminderTimer = setTimeout(drawClassReminders, Math.min(DAY, Math.max(50, queue.nextChange - now + 20)));
  }
  function weekRange(w) { return fDM(w.start) + ' – ' + fDM(w.end - DAY); }
  function scoreKind(r) { return T.kinds[r.k] || T.kinds.quiz; }
  function attemptName(id, kind) {
    var x = IDX[id];
    return x ? '<a href="' + esc(x.url) + '">' + esc(x.title) + '</a>' : esc(kind);
  }
  function weeklyScores(A) {
    var w = A.currentWeek, prev = A.lastWeek.avg;
    var delta = w.avg == null || prev == null ? null : (Math.round(w.avg * 10) - Math.round(prev * 10)) / 10;
    var note = w.avg == null ? T.noWeek : delta == null ? '' : delta === 0 ? T.sameWeek : T.weekChange((delta > 0 ? '+' : '') + fmt(delta));
    var metric = function (label, n, suffix, detail) {
      return '<div><dt>' + label + '</dt><dd><strong>' + n + '</strong>' + (suffix ? '<span>' + suffix + '</span>' : '') +
        (detail ? '<small>' + esc(detail) + '</small>' : '') + '</dd></div>';
    };
    var out = '<section class="jr-sec jr-overview"><div class="jr-section-head"><h2>' + T.week + '</h2><span>' + weekRange(w) + '</span></div><dl class="jr-metrics">' +
      metric(T.weeklyAvg, w.avg == null ? '—' : fmt(w.avg), w.avg == null ? '' : '/10', note) +
      metric(T.submissions, w.rows.length) + metric(T.practisedWeek, A.weekPractised) + '</dl>';
    if (A.weeks.some(function (x) { return x.avg != null; })) {
      out += '<h3>' + T.trend + '</h3><ol class="jr-trend">' + A.weeks.map(function (x) {
        var have = x.avg != null;
        return '<li' + (x === w ? ' class="jr-current"' : '') + '><span class="sr">' + weekRange(x) + ' · </span>' +
          '<b>' + (have ? fmt(x.avg) : '<span aria-hidden="true">—</span><span class="sr">' + T.noWeekPoints + '</span>') + '</b>' +
          '<span class="jr-trend-plot" aria-hidden="true">' + (have ? '<i class="' + band(x.avg) + '" style="height:' + Math.max(2, Math.round(x.avg * 10)) + '%"></i>' : '') +
          '</span><time aria-hidden="true" datetime="' + new Date(x.start + VN).toISOString().slice(0, 10) + '">' + fDM(x.start) + '</time></li>';
      }).join('') + '</ol>';
    }
    return out + '<p class="tool-mini">' + T.trendNote + '</p></section>';
  }
  function feedbackPanels(A) {
    var hi = A.high, gain = A.gains[0], out = '';
    if (A.needsReview.length) {
      out += '<section class="jr-sec jr-callout jr-review-callout"><h2>' + T.focus + '</h2><ul>' + A.needsReview.slice(0, 3).map(function (r) {
        return '<li><b>' + attemptName(r.id) + '</b><p>' + esc(T.weakNote(fmt(r.scores[0].s), fmt(r.scores[1].s))) + '</p></li>';
      }).join('') + '</ul></section>';
    }
    if (hi || gain) {
      out += '<section class="jr-sec jr-callout jr-success-callout"><h2>' + T.highlight + '</h2><ul>' +
        (hi ? '<li><small>' + T.highScore + ' · ' + fDay(hi.t) + '</small><b>' + attemptName(hi.l, scoreKind(hi)) + ' <span class="jr-sc b3">' + fmt(hi.s) + '/10</span></b></li>' : '') +
        (gain ? '<li><small>' + T.best + '</small><b>' + attemptName(gain.id) + '</b><p>' + esc(T.gainNote(fmt(gain.a), fmt(gain.b), fmt(gain.b - gain.a))) + '</p></li>' : '') + '</ul></section>';
    }
    return out ? '<div class="jr-feedback">' + out + '</div>' : '';
  }
  function practiceProgress(A, tracks) {
    var rows = tracks.map(function (tr) {
      var n = 0, total = 0, next = null;
      tr.ch.forEach(function (ch) { ch.ls.forEach(function (x) {
        var lesson = IDX[x[0]], available = lesson.practiceCount;
        if (!available) return;
        var submitted = new Set((A.per[lesson.id] || []).filter(function (r) { return r.q < available; }).map(function (r) { return r.q; })).size;
        n += submitted; total += available;
        if (!next && submitted < available) next = lesson;
      }); });
      if (!total) return '';
      var label = T.practiceCount(n, total), percent = fmt(100 * n / total);
      return '<li><div><b>' + esc(tr.name) + '</b><span>' + esc(label) + ' · ' + percent + '%</span></div>' +
        '<progress class="jr-completion" aria-label="' + esc(tr.name + ' · ' + label) + '" max="' + total + '" value="' + n + '"></progress>' +
        (next ? '<small>' + T.nextPractice + ' · <a href="' + esc(next.url) + '">' + esc(next.title) + '</a></small>' : '') + '</li>';
    }).join('');
    return rows ? '<section class="jr-sec"><h2>' + T.practiceProgress + '</h2><p class="tool-mini">' + T.practiceNote + '</p><ul class="jr-practice">' + rows + '</ul></section>' : '';
  }
  function historyHtml(A) {
    return '<section class="jr-sec"><div class="jr-section-head"><h2>' + T.scores + '</h2>' + (A.log.length ?
      '<label class="jr-filter">' + T.historyRange + ' <select id="jr-range"><option value="all">' + T.allHistory + '</option><option value="current">' + T.week +
      '</option><option value="last">' + T.lastWeek + '</option></select></label>' : '') + '</div>' + (A.log.length ?
      '<p class="tool-mini" id="jr-history-count" role="status"></p><ol class="jr-history" id="jr-history"></ol><p id="jr-history-empty" hidden>' + T.noPeriod +
      '</p><button type="button" class="btn btn-outline" id="jr-history-more" hidden>' + T.showMore + '</button>' : '<p>' + T.noScores + '</p>') + '</section>';
  }
  function bindHistory(A, range) {
    var select = $('#jr-range'), more = $('#jr-history-more');
    if (!select) return;
    var limit = HISTORY_PAGE;
    select.value = range || 'all';
    function draw(focusNew) {
      var period = select.value === 'current' ? A.currentWeek : select.value === 'last' ? A.lastWeek : null;
      var rows = (period ? period.rows : A.log).slice().reverse();
      var visible = rows.slice(0, limit), history = $('#jr-history');
      history.innerHTML = visible.map(function (r) {
        var x = IDX[r.l], meta = (x ? scoreKind(r) + (r.k !== 'paper' && r.q > 0 ? ' ' + (r.q + 1) : '') + ' · ' : '') + fDate(r.t);
        return '<li tabindex="-1"><div><b>' + attemptName(r.l, scoreKind(r)) + '</b><small>' + esc(meta) + '</small></div>' +
          '<span class="jr-sc ' + band(r.s) + '">' + fmt(r.s) + '/10</span></li>';
      }).join('');
      $('#jr-history-count').textContent = rows.length ? T.historyCount(visible.length, rows.length) : '';
      $('#jr-history-empty').hidden = !!rows.length;
      more.hidden = visible.length >= rows.length;
      if (focusNew && history.children[limit - HISTORY_PAGE]) history.children[limit - HISTORY_PAGE].focus();
    }
    select.addEventListener('change', function () { limit = HISTORY_PAGE; draw(false); });
    more.addEventListener('click', function () { limit += HISTORY_PAGE; draw(true); });
    draw(false);
  }
  function render() {
    if (planner) planner.hidden = !!viewing || !planner.firstElementChild;
    if (window.lmFamilyJourney) window.lmFamilyJourney(viewing ? '' : ls('lm-code'), !!viewing, IDX, post, ls('lm-synced'));
    var doc = viewing ? viewing.doc : J.doc(), now = Date.now(), A = analyse(doc, now), out = '';
    var range = $('#jr-range', app);
    var focused = classwork && classwork.contains(d.activeElement) ? d.activeElement : null;
    if (viewing) out += '<p class="jr-viewbar"><span>' + esc(T.parentBar(doc.nick, fWhen(viewing.at))) + '</span> <button type="button" class="tool-link" id="jr-exit">' + T.exitView + '</button></p>';
    var any = A.log.length || Object.keys(doc.done || {}).some(function (k) { return doc.done[k] > 0; });

    // 1. today
    // at most three steps, never the same lesson twice: a review that is due, the next lesson, the kind of question to practise
    var steps = [], used = {}, la = lvAdvice(A);
    var rev = function (r) {
      var x = IDX[r.id]; used[r.id] = 1;
      steps.push(card('🔁', T.review, x.title, T.whyReview(fmt(r.s), T.dueNow) + (la && la.ls.id === r.id ? ' · ' + T.lvTip[la.L] : ''), x.url));
    };
    if (A.due.length) rev(A.due[0]);
    var nx = nextLesson(A, used);
    if (nx && nx.allDone) steps.push('<p class="jr-done">🏆 ' + esc(T.allDone(nx.allDone.name)) + '</p>');
    else if (nx) { used[nx.id] = 1; steps.push(card('📘', T.next, nx.title, T.whyNext(nx.tr.name, T.chapter + ' ' + nx.ch.n + '. ' + nx.ch.t), nx.url)); }
    if (la && !used[la.ls.id]) { used[la.ls.id] = 1; steps.push(card('🎯', T.practise, T.lvTip[la.L], T.whyLv(la.L, la.p, la.ls.title), la.ls.url)); }
    if (A.due.length > 1 && steps.length < 3 && !used[A.due[1].id]) rev(A.due[1]);
    out += '<section class="jr-sec jr-today"><h2>' + T.today + '</h2>';
    var showClasswork = API && !viewing && window.lmStudentReport && app.getAttribute('data-classwork');
    if (showClasswork) out += '<div id="jr-class-today" class="jr-class-reminders" aria-live="polite"></div>';
    if (steps.length) out += '<div class="jr-steps">' + steps.join('') + '</div>';
    else out += '<p>' + T.empty + '</p><p class="tool-mini">' + T.emptyHow + '</p><p class="jr-sub">' + T.pickGrade + '</p><p class="jr-grades">' +
      DATA.tracks.filter(function (t) { return !t.exam; }).map(function (t) { return '<a class="cr-chip" href="' + esc(t.url) + '">' + esc(t.name) + '</a>'; }).join('') + '</p>';
    out += '</section>';

    out += weeklyScores(A) + feedbackPanels(A);
    if (showClasswork) out += '<div id="jr-classwork-slot"></div>';

    if (any) {
      var touched = Object.create(null);
      Object.keys(A.per).forEach(function (id) { touched[IDX[id].tr.id] = 1; });
      Object.keys(doc.done || {}).forEach(function (id) { if (doc.done[id] > 0 && IDX[id]) touched[IDX[id].tr.id] = 1; });
      var trs = DATA.tracks.filter(function (t) { return touched[t.id]; });
      out += practiceProgress(A, trs) + historyHtml(A);

      // Weekly goal and streak
      var goal = doc.goal || 3, wn = Math.min(A.week, goal);
      out += '<section class="jr-sec" id="jr-week"><h2>' + T.goal + '</h2><div class="jr-week"><div><p class="jr-big">' + esc(T.lessonsWk(A.week, goal)) + '</p><p class="jr-bar"><i style="width:' + Math.round(100 * wn / goal) + '%"></i></p>' +
        (A.week >= goal ? '<p class="jr-ok">' + T.goalMet + '</p>' : '') +
        (viewing ? '' : '<label class="jr-goal">' + T.goalSel + ' <select id="jr-goal">' + [1, 2, 3, 4, 5, 6, 7, 10, 14].map(function (n) { return '<option value="' + n + '"' + (n === goal ? ' selected' : '') + '>' + esc(T.perWeek(n)) + '</option>'; }).join('') + '</select></label>') + '</div>' +
        '<div><p class="jr-big">🔥 ' + esc(T.streak(A.streak)) + '</p><ol class="jr-days">' + T.daysWk.map(function (w, i) { return '<li class="' + (A.weekDays[i] ? 'on' : '') + '"><span>' + w + '</span></li>'; }).join('') + '</ol><p class="tool-mini">' + T.streakTip + '</p></div></div></section>';

      // 4. levels
      var lvRows = LVS.filter(function (L) { return A.lv[L] && A.lv[L][1]; });
      out += '<section class="jr-sec"><h2>' + T.levels + '</h2>';
      if (lvRows.reduce(function (s, L) { return s + A.lv[L][1]; }, 0) >= 4) {
        out += '<div class="jr-lv">' + lvRows.map(function (L) {
          var x = A.lv[L], p = Math.round(100 * x[0] / x[1]);
          return '<div class="jr-lvrow"><span>' + LVN[L] + '</span><p class="jr-bar"><i class="' + (p < 50 ? 'b0' : p < 65 ? 'b1' : p < 80 ? 'b2' : 'b3') + '" style="width:' + p + '%"></i></p><b>' + p + '%</b><small>' + x[0] + '/' + x[1] + ' ' + T.qs + '</small></div>';
        }).join('') + '</div><p class="tool-mini">' + T.lvNote + '</p>';
      } else out += '<p>' + T.lvNone + '</p>';
      out += '</section>';

      // 5. review schedule
      out += '<section class="jr-sec"><h2>' + T.reviews + '</h2>';
      if (A.reviews.length) {
        var row = function (r) { var x = IDX[r.id]; return '<li><a href="' + esc(x.url) + '">' + esc(x.title) + '</a> <span class="jr-sc ' + band(r.s) + '">' + fmt(r.s) + '</span> <small>' + esc(r.due <= now ? T.dueNow : T.dueOn(fDay(r.due))) + '</small></li>'; };
        if (A.due.length) out += '<h3>' + T.dueList + '</h3><ul class="jr-list">' + A.due.slice(0, 8).map(row).join('') + '</ul>';
        if (A.soon.length) out += '<h3>' + T.soonList + '</h3><ul class="jr-list">' + A.soon.slice(0, 5).map(row).join('') + '</ul>';
      } else out += '<p>' + T.noReview + '</p>';
      out += '</section>';

      // 6. progress by grade (only grades the student has touched)
      if (trs.length) {
        out += '<section class="jr-sec"><h2>' + T.tracks + '</h2>' + trs.map(function (tr) {
          var all = 0, dn = 0;
          var chs = tr.ch.map(function (ch) {
            var k = ch.ls.filter(function (x) { return A.isDone(x[0]); }).length; all += ch.ls.length; dn += k;
            return '<li><div class="jr-chh"><span>' + T.chapter + ' ' + ch.n + '. ' + esc(ch.t) + '</span><b>' + k + '/' + ch.ls.length + '</b></div><ul>' + ch.ls.map(function (x) {
              var b = A.best(x[0]), dd = A.isDone(x[0]);
              return '<li class="' + (dd ? 'ok' : '') + '"><a href="' + esc(x[2]) + '">' + (dd ? '✓ ' : '') + esc(x[1]) + '</a>' + (b != null ? ' <span class="jr-sc ' + band(b) + '">' + fmt(b) + '</span>' : '') + '</li>';
            }).join('') + '</ul></li>';
          }).join('');
          return '<details class="jr-track"><summary><span>' + esc(tr.name) + '</span><span class="jr-bar"><i style="width:' + Math.round(100 * dn / all) + '%"></i></span><b>' + esc(T.learned(dn, all)) + '</b></summary><ol class="jr-chs">' + chs + '</ol></details>';
        }).join('') + '</section>';
      }
    }

    // 7. learning code
    if (API && !viewing) out += '<section class="jr-sec jr-save" id="jr-save">' + saveHtml() + '</section>';
    else if (API && viewing) out += '<p class="jr-forget"><button type="button" class="tool-link" id="jr-forget">' + T.forget + '</button></p>';
    app.innerHTML = out;
    if (!viewing && window.lmWeekNote) window.lmWeekNote.mount(app, IDX);
    if (!viewing && window.lmMistakes) window.lmMistakes.mount(app, IDX);
    var slot = $('#jr-classwork-slot', app);
    if (slot) {
      if (!classwork) {
        classwork = d.createElement('section');
        classwork.className = 'jr-sec jr-classwork';
        classwork.id = 'jr-classwork';
        slot.replaceWith(classwork);
        window.lmStudentReport.mount(classwork, { api: API, homework: showClasswork, journey: true, onResults: function (results) {
          classResults = results;
          drawClassReminders();
        } });
      } else slot.replaceWith(classwork);
      if (focused && classwork.contains(focused)) focused.focus({ preventScroll: true });
    } else {
      if (classwork) window.lmStudentReport.close(classwork);
      classwork = null; classResults = null;
    }
    drawClassReminders();
    bind();
    bindHistory(A, range && range.value);
  }

  /* ------------------------------------------------------------ learning code */
  var scanned = '', fresh = '';
  if (/^#ma=/i.test(location.hash)) {
    var input = location.hash.slice(4).toUpperCase();
    history.replaceState(history.state, '', location.pathname + location.search);
    if (/^[A-Z0-9]{4}(-[A-Z0-9]{4}){2}$/.test(input)) scanned = input;
  }
  var way = scanned ? 'have' : 'make';
  var qrShow = vi ? 'Hiện mã QR' : 'Show QR code', qrHide = vi ? 'Ẩn mã QR' : 'Hide QR code';
  function toggleQR() {
    var b = this, box = $('#jr-qr-box'), profile = window.lmMe && window.lmMe.cur();
    if (!box.hidden) {
      box.hidden = true;
      box.textContent = '';
      b.textContent = qrShow;
      b.setAttribute('aria-expanded', 'false');
      return;
    }
    var code = ls('lm-code');
    if (!/^[A-Z0-9]{4}(-[A-Z0-9]{4}){2}$/.test(code)) return;
    var url = 'https://lemonmath.com' + (vi ? '/vi/hanh-trinh/' : '/my-progress/') + '#ma=' + code;
    busy(b, true);
    import('./question-bank-qr.js').then(function (mod) {
      return mod.default.toDataURL(url, { margin: 4, scale: 8 });
    }).then(function (png) {
      if (ls('lm-code') !== code || !box.isConnected) return;
      box.innerHTML = '<strong>' + esc((profile && profile.name) || ls('lm-nick') || T.yourCode) +
        '</strong><img width="224" height="224" alt="QR" src="' + esc(png) + '"><p>' +
        (vi ? 'Quét bằng máy ảnh của máy kia. Ai có mã này đều xem được tiến độ của bạn, nên chỉ cho người nhà quét.' :
          'Scan with the other device’s camera. Anyone with this code can see your progress. Only share it with your family.') + '</p>';
      box.hidden = false;
      b.textContent = qrHide;
      b.setAttribute('aria-expanded', 'true');
    }).catch(function () { msg(T.errs.net); }).finally(function () { busy(b, false); });
  }
  var mockHistory = '<p><a href="' + esc(app.getAttribute('data-mocks')) + '">' + esc(T.mocks) + '</a></p>';
  function saveHtml() {
    var code = ls('lm-code');
    if (code && !scanned) {
      var at = +(ls('lm-synced') || 0);
      return '<h2>' + T.save + '</h2>' + (fresh ? '<div class="jr-fresh"><p>' + T.yourCode + '</p><p class="jr-code">' + esc(fresh) + '</p><p>' + T.keepCode + '</p></div>' : '') +
        '<p>' + T.linked + ' <b class="jr-codei">' + esc(code) + '</b></p><p class="tool-mini" id="jr-syncat">' + esc(T.synced(at ? fWhen(at) : T.never)) + '</p>' +
        '<div class="jr-qr"><div id="jr-qr-box" hidden></div><button class="btn btn-outline" type="button" id="jr-qr" aria-expanded="false" aria-controls="jr-qr-box">' + qrShow + '</button></div>' +
        '<p class="tool-actions"><button type="button" class="btn" id="jr-sync">' + T.syncNow + '</button><button type="button" class="btn btn-outline" id="jr-copy">' + T.copy + '</button></p>' +
        '<p class="tool-msg" id="jr-msg" aria-live="polite"></p>' + mockHistory + '<p class="tool-mini" id="jr-mock-sync" role="status"></p>' +
        '<details class="cr-dz"><summary>' + T.more + '</summary><p><button type="button" class="btn btn-outline" id="jr-unlink">' + T.unlink + '</button></p><p class="tool-mini">' + T.unlinkNote + '</p>' +
        '<p><button type="button" class="btn btn-outline cr-danger" id="jr-del">' + T.del + '</button></p><p class="tool-mini">' + T.delNote + '</p></details>';
    }
    var f = '';
    if (way === 'make') f = '<label class="cr-field">' + T.nick + '<small class="cr-hint">' + T.nickHint + '</small><input type="text" id="jr-nick" maxlength="30" value="' + esc(ls('lm-nick') || '') + '"></label>' +
      '<label class="tool-check jr-consent"><input type="checkbox" id="jr-ok"> <span>' + T.consent + '</span></label><p class="tool-actions"><button type="button" class="btn" id="jr-make">' + T.make + '</button></p>';
    else f = '<label class="cr-field">' + T.code + '<input type="text" id="jr-code" maxlength="16" placeholder="' + T.codePh + '" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>' +
      (way === 'have' ? '<p class="tool-mini">' + T.useNote + '</p><p class="tool-actions"><button type="button" class="btn" id="jr-use">' + T.use + '</button></p>'
        : '<label class="tool-check jr-consent"><input type="checkbox" id="jr-rem" checked> <span>' + T.remember + '</span></label><p class="tool-actions"><button type="button" class="btn" id="jr-view">' + T.view + '</button></p>');
    return '<h2>' + T.save + '</h2><p>' + T.saveLead + '</p><p class="cr-ways">' + ['make', 'have', 'parent'].map(function (w) { return '<button type="button" class="cr-way' + (w === way ? ' on' : '') + '" data-w="' + w + '" aria-pressed="' + (w === way) + '">' + T.ways[w] + '</button>'; }).join('') + '</p>' +
      '<div class="jr-form">' + f + '<p class="tool-msg" id="jr-msg" aria-live="polite"></p></div><p class="tool-mini">' + T.privacy + '</p>' + mockHistory;
  }
  function post(path, body) {
    return fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }, function () { return { status: r.status }; }); }, function () { return { status: 0, error: 'net' }; });
  }
  function err(r) { return T.errs[r.error] || T.errs.net; }
  function msg(t) { var m = $('#jr-msg'); if (m) m.textContent = t; }
  function busy(b, on) { if (b) { b.disabled = on; b.classList.toggle('busy', on); } }
  function codeIn() { var c = ($('#jr-code').value || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); return c.length === 12 ? c.match(/.{4}/g).join('-') : ''; }
  function syncMocks() {
    var history = window.lmMockHistory, status = $('#jr-mock-sync');
    if (!history || !status || !history.linked()) return;
    status.textContent = T.mocksSyncing;
    history.sync().then(function (ok) {
      status.textContent = ok ? T.mocksSynced : T.mocksPending;
    });
  }

  function bind() {
    var on = function (id, f) { var e = $('#' + id); if (e) e.addEventListener('click', f); };
    var g = $('#jr-goal');
    if (g) g.addEventListener('change', function () { ls('lm-goal', g.value); ls('lm-goal-t', String(Date.now())); J.sync(); render(); });
    on('jr-exit', function () { viewing = null; render(); });
    on('jr-forget', function () { ls('lm-view-code', null); viewing = null; render(); });
    $$('.cr-way', app).forEach(function (b) { b.addEventListener('click', function () { way = b.getAttribute('data-w'); $('#jr-save').innerHTML = saveHtml(); bind(); }); });
    on('jr-make', function () {
      var b = this;
      if (!$('#jr-ok').checked) { msg(T.needConsent); return; }
      var nick = $('#jr-nick').value.trim();
      if (nick !== (ls('lm-nick') || '')) { ls('lm-nick', nick); ls('lm-nick-t', String(Date.now())); }
      busy(b, true); msg(T.loading);
      post('/v1/journey/new', { data: J.doc(), consent: true }).then(function (r) {
        busy(b, false);
        if (r.status !== 200) { msg(err(r)); return; }
        J.apply(r.data); ls('lm-code', r.code); ls('lm-synced', String(r.at)); fresh = r.code; render();
        syncMocks();
        var s = $('#jr-save'); if (s) s.scrollIntoView({ block: 'start' });
      });
    });
    on('jr-use', function () {
      var b = this, c = codeIn(); if (!c) { msg(T.errs.bad_code); return; }
      busy(b, true); msg(T.loading);
      post('/v1/journey/sync', { code: c, data: J.doc() }).then(function (r) {
        busy(b, false);
        if (r.status !== 200) { msg(err(r)); return; }
        scanned = ''; J.apply(r.data); ls('lm-code', c); ls('lm-synced', String(r.at)); render();
        syncMocks();
      });
    });
    on('jr-view', function () {
      var b = this, c = codeIn(); if (!c) { msg(T.errs.bad_code); return; }
      busy(b, true); msg(T.loading);
      post('/v1/journey/view', { code: c }).then(function (r) {
        busy(b, false);
        if (r.status !== 200) { msg(err(r)); return; }
        if ($('#jr-rem').checked) ls('lm-view-code', c);
        viewing = { doc: r.data, at: r.at }; render(); window.scrollTo(0, 0);
      });
    });
    on('jr-sync', function () {
      var b = this; busy(b, true); msg(T.loading);
      J.sync(true).then(function (r) {
        busy(b, false);
        if (!r) { msg(ls('lm-code') ? T.errs.net : T.errs.no_journey); if (!ls('lm-code')) render(); return; }
        fresh = ''; render(); syncMocks();
      });
    });
    on('jr-qr', toggleQR);
    on('jr-copy', function () {
      var b = this, c = ls('lm-code') || '';
      var done = function () { b.textContent = T.copied; setTimeout(function () { b.textContent = T.copy; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(c).then(done, function () { window.prompt(T.code, c); });
      else window.prompt(T.code, c);
    });
    on('jr-unlink', function () { if (!window.confirm(T.sureUnlink)) return; ls('lm-code', null); ls('lm-synced', null); fresh = ''; render(); });
    on('jr-del', function () {
      if (!window.confirm(T.sureDel)) return;
      var b = this; busy(b, true);
      post('/v1/journey/delete', { code: ls('lm-code') }).then(function (r) {
        busy(b, false);
        if (r.status !== 200 && r.status !== 404) { msg(err(r)); return; }
        ls('lm-code', null); ls('lm-synced', null); fresh = ''; render(); msg(T.deleted);
      });
    });
  }

  /* ------------------------------------------------------------ start */
  app.hidden = false;
  app.innerHTML = '<p>' + T.loading + '</p>';
  if (!J) return;
  fetch('lessons.json').then(function (r) { return r.json(); }).then(function (j) {
    DATA = j; indexLessons();
    if (planner && window.lmJourneyPlanner) window.lmJourneyPlanner(planner, DATA);
    var vc = !scanned && API && ls('lm-view-code');
    if (vc) return post('/v1/journey/view', { code: vc }).then(function (r) { if (r.status === 200) viewing = { doc: r.data, at: r.at }; else if (r.status === 404) ls('lm-view-code', null); render(); });
    render();
    if (scanned && $('#jr-code')) {
      $('#jr-code').value = scanned;
      $('#jr-code').focus();
      $('#jr-save').scrollIntoView();
      return;
    }
    if (location.hash === '#mistakes' && $('#mistakes')) $('#mistakes').scrollIntoView({ block: 'start' });
    if (location.hash === '#jr-week' && $('#jr-week')) $('#jr-week').scrollIntoView();
    if (location.hash === '#jr-save' && $('#jr-save')) $('#jr-save').scrollIntoView({ block: 'start' });
    // a linked device: fetch what was done elsewhere, then draw again
    if (ls('lm-code')) J.sync(true).then(function (r) { if (r && !viewing) { render(); syncMocks(); } });
  }).catch(function () { app.innerHTML = '<p class="tool-msg">' + T.errs.net + '</p>'; });
})();
