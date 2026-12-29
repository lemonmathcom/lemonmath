/*
 * Lemonmath, homework set by a teacher (students' phones): /vi/lam-bai/?m=<code> and /homework/?m=<code>.
 * The teacher creates the assignment in "My classes" (assets/classroom.js); it opens and closes at the times the teacher
 * chose, and the server (api/, Cloudflare Worker) decides the time, not the phone's clock.
 * The student picks their name from the class list and types the 4-digit personal code the teacher gave them.
 * Every answer is kept on the phone at once (localStorage) and sent to the server every few seconds, so a lost
 * connection costs nothing: when time runs out the phone locks the answers and sends them as soon as it can
 * (the server accepts them for 15 minutes after the deadline and marks them late).
 */
(function () {
  'use strict';
  var d = document, vi = d.documentElement.lang === 'vi', app = d.getElementById('hw-app');
  if (!app) return;
  var title = d.getElementById('hw-title'), pageTitle = title ? title.textContent : '';
  var themeButton = d.getElementById('theme-btn'), themeParent = themeButton && themeButton.parentNode;
  var API = (app.getAttribute('data-api') || '').replace(/\/+$/, ''), LS = 'lm-hw:';
  var shortAnswer = window.lmShortAnswer;
  shortAnswer.bind(app);
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function drawMath(root) {
    if (!window.katex) return;
    if (window.lmArrows) window.lmArrows.fix(root);   // vectors pasted from Word (assets/vec-arrows.js)
    $$('.tex', root).forEach(function (s) { try { window.katex.render(s.textContent, s, { displayMode: s.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' }); s.classList.remove('tex'); } catch (e) {} });
  }
  /* Questions come from the site's question bank, but through the teacher's account: keep only harmless markup. */
  var OK_TAGS = /^(p|span|b|strong|i|em|u|s|sub|sup|br|hr|ul|ol|li|table|thead|tbody|tfoot|tr|th|td|caption|div|small|code|figure|figcaption|img|svg|g|path|line|circle|ellipse|rect|polygon|polyline|text|tspan|defs|marker|title|desc|lineargradient|stop|clippath|use)$/;
  function safe(html) {
    var t = d.createElement('template'); t.innerHTML = String(html == null ? '' : html);
    (function walk(node) {
      Array.prototype.slice.call(node.children || node.childNodes).forEach(function (n) {
        if (n.nodeType !== 1) return;
        if (!OK_TAGS.test(n.localName.toLowerCase())) { n.remove(); return; }
        Array.prototype.slice.call(n.attributes).forEach(function (a) {
          var k = a.name.toLowerCase(), v = a.value.replace(/\s+/g, '').toLowerCase();
          if (/^on/.test(k) || ((k === 'href' || k === 'src' || k === 'xlink:href') && /^(javascript|vbscript|data:text)/.test(v)) || (k === 'style' && /url\(|expression|@import/.test(v))) n.removeAttribute(a.name);
        });
        walk(n);
      });
    })(t.content);
    return t.innerHTML;
  }

  var T = vi ? {
    code: 'Mã bài (6 kí tự thầy cô gửi)', open: 'Mở bài', needCode: 'Bạn nhập đủ 6 kí tự của mã bài nhé.', noHw: 'Chưa tìm thấy bài này. Bạn xem lại mã thầy cô gửi nhé.',
    err: 'Chưa kết nối được. Bạn kiểm tra mạng rồi thử lại nhé.', retry: 'Thử lại',
    journeyPin: 'Bạn chọn tên và nhập mã cá nhân để làm bài này.',
    by: function (t, c) { return 'Lớp ' + c + ' · ' + t; },
    typeName: 'Nhập họ tên của bạn', notListed: 'Chưa có tên trong danh sách?', fullName: 'Họ và tên đầy đủ', fullHint: 'Viết có dấu, đúng như trong sổ điểm. Ví dụ: Nguyễn Văn An. Họ tên đầy đủ chỉ thầy cô của lớp thấy; các bạn khác chỉ thấy tên viết tắt (N. V. An). Đừng ghi ngày sinh hay số điện thoại.', privName: 'Bạn chỉ gõ họ tên thôi, không ghi số điện thoại, ngày sinh hay email nhé.', joinGo: 'Tiếp tục', backList: '← Chọn tên trong danh sách',
    yourPin: 'Mã cá nhân của bạn', pinKeep: 'Ghi mã này vào vở. Lần sau, bạn chọn tên mình trong danh sách và nhập mã này. Quên mã thì hỏi thầy cô.', hiName: function (n) { return 'Chào ' + n + '!'; },
    nameTaken: 'Tên này đã có trong danh sách lớp. Bạn chọn tên mình trong danh sách và nhập mã cá nhân; nếu chưa có mã, hãy hỏi thầy cô.', badName: 'Bạn gõ họ tên đầy đủ, ví dụ: Nguyễn Văn An.', classFull: 'Lớp đã đủ số học sinh. Bạn báo thầy cô nhé.',
    noSelf: 'Lớp này không cho tự nhập tên. Bạn báo thầy cô để được thêm vào danh sách.', emptyNoSelf: 'Lớp chưa có danh sách học sinh. Bạn báo thầy cô nhé.',
    fStart: function (a, b) { return 'Bắt đầu ' + a + ' · vào muộn nhất ' + b; }, fDur: function (m) { return m + ' phút, tính từ lúc bấm Bắt đầu, không dừng khi thoát ra'; },
    fAway: 'Rời khỏi trang khi đang làm sẽ được ghi lại cho thầy cô', fDue: function (t) { return 'Hạn nộp ' + t; }, fMax: function (m) { return 'Mỗi bạn làm tối đa ' + m + ' phút'; }, opens: 'Mở lúc', closes: 'Đóng lúc', dur: function (m) { return 'Thời gian làm: ' + m + ' phút kể từ lúc bấm bắt đầu'; },
    nq: function (n, p) { var a = []; if (p.mc) a.push(p.mc + ' câu nhiều lựa chọn'); if (p.tf) a.push(p.tf + ' câu đúng sai'); if (p.sa) a.push(p.sa + ' câu trả lời ngắn'); if (p.es) a.push(p.es + ' câu tự luận nộp ảnh'); return n + ' câu: ' + a.join(', '); },
    modes: { home: 'Bài tập về nhà', test: 'Bài kiểm tra', class2: 'Bài luyện tập buổi 2', free: 'Luyện tập tự nguyện cùng bố mẹ' },
    tStarts: 'Bắt đầu lúc', tLast: 'Vào muộn nhất lúc', tDur: function (m) { return 'Thời gian làm bài: ' + m + ' phút. Đồng hồ chạy từ lúc bấm bắt đầu và không dừng lại khi thoát ra.'; },
    tStart: 'Bắt đầu làm bài kiểm tra', tSure: function (m) { return 'Bắt đầu bài kiểm tra? Bạn có ' + m + ' phút, đồng hồ chạy liên tục kể từ bây giờ.'; },
    lateStart: function (t) { return 'Đã quá giờ vào làm bài kiểm tra (muộn nhất lúc ' + t + '). Bạn báo thầy cô nhé.'; },
    who: 'Bạn là ai?', pick: 'Chọn số thứ tự và tên của bạn…', pin: 'Mã cá nhân (4 chữ số thầy cô phát)', start: 'Bắt đầu làm bài', cont: 'Làm tiếp',
    needWho: 'Bạn chọn tên của mình trong danh sách nhé.', needPin: 'Bạn nhập đủ 4 chữ số của mã cá nhân nhé.',
    badPin: function (n) { return 'Mã cá nhân chưa đúng. Bạn còn ' + n + ' lần thử.'; }, pinLocked: 'Bạn đã nhập sai mã nhiều lần nên tên này tạm khóa. Bạn nhờ thầy cô mở lại nhé.',
    taken: 'Tên này đã có người bắt đầu làm trên một máy khác. Nếu đó không phải bạn, hãy báo thầy cô.', noStudent: 'Không tìm thấy tên này trong lớp. Bạn báo thầy cô nhé.',
    notOpen: 'Bài chưa mở.', opensIn: 'Bài mở sau', closed: 'Bài đã đóng lúc', closedNo: 'Bạn chưa làm bài này, và bài đã đóng. Bạn báo thầy cô nếu cần làm bù nhé.',
    other: 'Bài của bạn vừa được mở trên một máy khác, nên máy này tạm dừng. Muốn làm tiếp ở máy này, bạn nhập lại mã cá nhân.',
    hi: 'Chào', left: 'Còn', due: 'Hạn nộp', q: 'Câu', answered: 'đã làm', parts: ['Phần I. Chọn một phương án', 'Phần II. Mỗi ý chọn Đúng hoặc Sai', 'Phần III. Viết đáp số', 'Phần IV. Tự luận: viết ra giấy rồi nộp ảnh'],
    pts: function (p) { return fmtN(p) + ' điểm'; },
    esHow: 'Bạn làm câu này ra giấy, trình bày đầy đủ các bước, rồi chụp ảnh nộp ở đây. Chụp thẳng trang giấy, đủ sáng, chữ rõ là thầy cô dễ chấm nhất.',
    addPhoto: '📷 Nộp ảnh bài làm', addMore: '📷 Thêm ảnh', upNow: 'Đang gửi ảnh…', upOk: '✓ Đã gửi ảnh.',
    upFail: 'Chưa gửi được ảnh. Bạn kiểm tra mạng rồi thử lại nhé.', tooMany: 'Mỗi câu nộp tối đa 4 ảnh, cả bài tối đa 12 ảnh.', badPhoto: 'Chưa đọc được ảnh này. Bạn chụp lại hoặc chọn ảnh khác nhé.',
    delPhoto: 'Xóa ảnh', sureDelPhoto: 'Xóa ảnh này?', photoAlt: function (n, k) { return 'Ảnh bài làm câu ' + n + ', ảnh ' + k; },
    photoPrivacy: 'Ảnh chỉ thầy cô của lớp xem, tự xóa sau khi bài đóng 30 ngày. Bạn chỉ chụp phần bài làm, đừng chụp mặt hay giấy tờ cá nhân nhé.',
    photosOff: 'Bài này có câu tự luận nhưng chỗ nộp ảnh chưa mở. Bạn làm ra giấy và nộp cho thầy cô theo cách thầy cô dặn nhé.',
    esWait: 'Thầy cô đang chấm câu này. Điểm và lời nhận xét sẽ hiện ở đây.', esNoPhoto: 'Bạn chưa nộp ảnh cho câu này.',
    esGot: function (p, m) { return 'Điểm: ' + fmtN(p) + '/' + fmtN(m); }, esComment: 'Thầy cô nhận xét', esGuide: 'Hướng dẫn chấm', writtenH: 'Câu tự luận của bạn', stT: 'Đúng', stF: 'Sai', ph: 'Đáp số',
    note: 'Ghi lời giải từng câu vào vở trước khi chọn đáp án nhé. Câu trả lời được lưu ngay trên máy, mất mạng vẫn làm tiếp được.',
    submit: 'Nộp bài', sure: function (k) { return 'Bạn còn ' + k + ' câu chưa làm. Vẫn nộp bài chứ?'; }, sure0: 'Nộp bài bây giờ? Nộp rồi thì không sửa được nữa.',
    lost: 'Đang mất mạng. Câu trả lời vẫn được giữ trên máy và sẽ tự gửi khi có mạng lại.', saved: 'Đã lưu', saving: 'Đang lưu…',
    timeUp: 'Hết giờ', locked: function (t) { return 'Bài đã khóa lúc ' + t + '. Máy đang chờ mạng để gửi bài.'; },
    keepOpen: 'Bạn đừng xóa dữ liệu trình duyệt. Khi có mạng, mở lại trang này là bài tự gửi (trong vòng 15 phút sau giờ đóng). Bài gửi muộn vì mạng sẽ được đánh dấu để thầy cô xem xét.',
    tooLate: 'Bài đã đóng trước khi máy gửi được những câu cuối. Những câu đã lưu trước giờ đóng vẫn được chấm; kết quả sẽ hiện ở đây sau ít phút. Nếu cần, bạn báo thầy cô nhé.',
    result: 'Kết quả của bạn', auto: 'Hết giờ nên bài được tự nộp với những câu bạn đã làm.', late: 'Bài đến muộn vì mất mạng, đã được đánh dấu để thầy cô xem xét.',
    keyAt: function (t) { return 'Đáp án và lời giải sẽ hiện ở đây sau khi bài đóng (' + t + '), để các bạn làm sau không thấy trước. Giữ trang này mở, hoặc quay lại sau giờ đó.'; }, showKey: 'Xem đáp án và lời giải', keyReady: 'Bài đã đóng: đáp án và lời giải đã có.', notYet: 'Chưa tới giờ xem đáp án.',
    guide: 'Hướng dẫn làm bài',
    tNote: 'Bài kiểm tra: làm nháp ra giấy, bài chỉ nộp một lần. Đáp án và lời giải hiện sau khi bài đóng. Câu trả lời được lưu ngay trên máy, mất mạng vẫn làm tiếp được.',
    tAway: 'Trong lúc làm, mỗi lần bạn rời khỏi trang (mở ứng dụng khác, chuyển thẻ, tải lại trang) đều được ghi lại để thầy cô biết.',
    awayNow: function (n) { return 'Bạn vừa rời trang (lần ' + n + '). Thầy cô sẽ thấy số lần này.'; },
    hwNext: 'Bài tập về nhà để luyện tập: điểm lần nộp đầu được ghi cho thầy cô. Đọc kĩ lời giải những câu sai, rồi luyện lại cho chắc.',
    tNext: 'Đây là bài kiểm tra: điểm được ghi lại, không làm lại được.',
    again: 'Luyện lại (không tính điểm)', pNote: 'Luyện lại: làm lại các câu, bấm Kiểm tra để xem đúng sai. Lần này không gửi đi và không tính điểm.', pCheck: 'Kiểm tra', pBack: 'Về kết quả',
    pScore: function (g, n) { return 'Lần luyện này đúng ' + g + '/' + n + ' câu.'; },
    review: 'Xem lại từng câu', yours: 'Bạn chọn', none: 'chưa trả lời', key: 'Đáp án đúng', switchMe: 'Không phải bạn? Đổi tên khác', home: 'Về trang chủ Lemonmath', journey: 'Quay lại Hành trình học', nextAssignment: 'Làm bài tiếp theo',
    nextDeadline: 'Hạn nộp theo giờ Việt Nam', noPriority: 'Không còn bài cần ưu tiên trong 48 giờ tới.',
    now: 'đang mở', soon: 'sắp mở', over: 'đã đóng'
  } : {
    code: 'Assignment code (6 characters from your teacher)', open: 'Open', needCode: 'Please enter all 6 characters of the code.', noHw: 'This assignment was not found. Check the code your teacher sent.',
    err: 'Could not connect. Check your connection and try again.', retry: 'Try again',
    journeyPin: 'Choose your name and enter your personal code for this assignment.',
    by: function (t, c) { return 'Class ' + c + ' · ' + t; },
    typeName: 'Type your name', notListed: 'Not on the list?', fullName: 'Your full name', fullHint: 'Spelled as in the class register. For example: Nguyen Van An. Only your teacher sees your full name; classmates see a short form (N. V. An). Do not add a date of birth or phone number.', privName: 'Type just your name, without a phone number, date of birth or email.', joinGo: 'Continue', backList: '← Choose from the list',
    yourPin: 'Your personal code', pinKeep: 'Write this code in your book. Next time, choose your name from the list and type this code. If you forget it, ask your teacher.', hiName: function (n) { return 'Hello, ' + n + '!'; },
    nameTaken: 'This name is already on the class list. Choose your name from the list and type your personal code; if you have no code, ask your teacher.', badName: 'Type your full name, for example: Nguyen Van An.', classFull: 'The class is full. Please tell your teacher.',
    noSelf: 'This class does not let you type a name. Please ask your teacher to add you to the list.', emptyNoSelf: 'The class has no student list yet. Please tell your teacher.',
    fStart: function (a, b) { return 'Starts ' + a + ' · start by ' + b; }, fDur: function (m) { return m + ' minutes from when you press Start; the clock does not stop if you leave'; },
    fAway: 'Leaving the page while you work is recorded for your teacher', fDue: function (t) { return 'Due ' + t; }, fMax: function (m) { return 'Up to ' + m + ' minutes each'; }, opens: 'Opens', closes: 'Closes', dur: function (m) { return 'Time allowed: ' + m + ' minutes from when you press start'; },
    nq: function (n, p) { var a = []; if (p.mc) a.push(p.mc + ' multiple choice'); if (p.tf) a.push(p.tf + ' true/false'); if (p.sa) a.push(p.sa + ' short answer'); if (p.es) a.push(p.es + ' written (hand in photos)'); return n + ' questions: ' + a.join(', '); },
    modes: { home: 'Homework', test: 'Test', class2: 'Practice in class', free: 'Optional practice with your parents' },
    tStarts: 'Starts at', tLast: 'Start by', tDur: function (m) { return 'Time allowed: ' + m + ' minutes. The clock runs from when you press Start and does not stop if you leave the page.'; },
    tStart: 'Start the test', tSure: function (m) { return 'Start the test? You have ' + m + ' minutes, and the clock runs from now.'; },
    lateStart: function (t) { return 'It is too late to start this test (the last start was ' + t + '). Please tell your teacher.'; },
    who: 'Who are you?', pick: 'Choose your number and name…', pin: 'Personal code (the 4 digits your teacher gave you)', start: 'Start', cont: 'Carry on',
    needWho: 'Please choose your name from the list.', needPin: 'Please enter all 4 digits of your personal code.',
    badPin: function (n) { return 'That personal code is not right. ' + n + (n === 1 ? ' try' : ' tries') + ' left.'; }, pinLocked: 'Too many wrong codes, so this name is locked for now. Ask your teacher to unlock it.',
    taken: 'Someone has already started with this name on another device. If that was not you, tell your teacher.', noStudent: 'This name is not in the class. Tell your teacher.',
    notOpen: 'Not open yet.', opensIn: 'Opens in', closed: 'Closed at', closedNo: 'You have not done this one and it has closed. Ask your teacher if you need to catch up.',
    other: 'Your work was just opened on another device, so this one has stopped. To carry on here, enter your personal code again.',
    hi: 'Hi', left: 'Left', due: 'Due', q: 'Question', answered: 'answered', parts: ['Part I. Choose one option', 'Part II. Mark each statement true or false', 'Part III. Write your answer', 'Part IV. Written: work on paper, then hand in photos'],
    pts: function (p) { return fmtN(p) + (p === 1 ? ' point' : ' points'); },
    esHow: 'Work this one out on paper with every step, then take a photo and hand it in here. A straight, well-lit photo with clear writing is easiest for your teacher to mark.',
    addPhoto: '📷 Hand in a photo', addMore: '📷 Add a photo', upNow: 'Sending the photo…', upOk: '✓ Photo sent.',
    upFail: 'The photo did not send. Check your connection and try again.', tooMany: 'Up to 4 photos for each question and 12 for the whole assignment.', badPhoto: 'That photo could not be read. Take it again or choose another one.',
    delPhoto: 'Remove photo', sureDelPhoto: 'Remove this photo?', photoAlt: function (n, k) { return 'Photo of the work for question ' + n + ', photo ' + k; },
    photoPrivacy: 'Only your class teacher sees your photos, and they are deleted 30 days after the assignment closes. Photograph just your work, not your face or personal papers.',
    photosOff: 'This assignment has written questions, but photo hand-in is not open. Work on paper and hand it to your teacher as they asked.',
    esWait: 'Your teacher is marking this one. The points and comment will appear here.', esNoPhoto: 'You did not hand in a photo for this question.',
    esGot: function (p, m) { return 'Points: ' + fmtN(p) + '/' + fmtN(m); }, esComment: 'Your teacher says', esGuide: 'Marking guide', writtenH: 'Your written answers', stT: 'True', stF: 'False', ph: 'Answer',
    note: 'Write your working for each question in your exercise book before you choose. Answers are kept on this device at once, so you can carry on without a connection.',
    submit: 'Hand in', sure: function (k) { return 'You still have ' + k + ' unanswered. Hand in anyway?'; }, sure0: 'Hand in now? You cannot change anything after that.',
    lost: 'No connection. Your answers are kept on this device and will be sent when the connection is back.', saved: 'Saved', saving: 'Saving…',
    timeUp: 'Time is up', locked: function (t) { return 'Your answers were locked at ' + t + '. Waiting for a connection to send them.'; },
    keepOpen: 'Do not clear your browser data. When you are back online, open this page again and it sends itself (within 15 minutes of the closing time). Work sent late because of the connection is marked for your teacher.',
    tooLate: 'The assignment closed before this device could send your last answers. Everything saved before the closing time is still marked; your result will appear here in a few minutes. Tell your teacher if you need to.',
    result: 'Your result', auto: 'Time ran out, so your work was handed in with the questions you had answered.', late: 'Your work arrived late because of the connection and is marked for your teacher.',
    keyAt: function (t) { return 'The answers and explanations appear here after it closes (' + t + '), so classmates who work later cannot see them first. Keep this page open, or come back after that time.'; }, showKey: 'See answers and explanations', keyReady: 'It has closed: the answers and explanations are ready.', notYet: 'Not time for the answers yet.',
    guide: 'Instructions',
    tNote: 'This is a test: work on scrap paper, you can hand in only once. Answers and explanations appear after it closes. Your answers are saved on this device, so you can carry on without a connection.',
    tAway: 'While you work, each time you leave the page (another app, another tab, reloading) is recorded for your teacher.',
    awayNow: function (n) { return 'You left the page (time ' + n + '). Your teacher will see this count.'; },
    hwNext: 'Homework is for practice: the score of your first hand-in goes to your teacher. Read the explanations for the ones you missed, then practise again.',
    tNext: 'This is a test: the score is recorded and it cannot be taken again.',
    again: 'Practise again (not scored)', pNote: 'Practice: answer again, press Check to see what is right. Nothing is sent and nothing is scored.', pCheck: 'Check', pBack: 'Back to the result',
    pScore: function (g, n) { return 'This time: ' + g + '/' + n + ' right.'; },
    review: 'Go through each question', yours: 'You chose', none: 'no answer', key: 'Correct answer', switchMe: 'Not you? Choose another name', home: 'Lemonmath home page', journey: 'Back to My learning journey', nextAssignment: 'Do the next assignment',
    nextDeadline: 'Due in Vietnam time', noPriority: 'No assignments to prioritise in the next 48 hours.',
    now: 'open', soon: 'opens soon', over: 'closed'
  };

  function fmtN(x) { var t = String(Math.round(x * 100) / 100); return vi ? t.replace('.', ',') : t; }
  var code = '', info = null, st = null, skew = 0, items = null, A = {}, deadline = 0, tickT = 0, syncT = 0, retryT = 0, syncing = false, view = '';
  var journeyViewKey = 'lm-student-report-view';
  function now() { return Date.now() + skew; }
  function getJourneyView() { try { return sessionStorage.getItem(journeyViewKey) || ''; } catch (e) { return ''; } }
  function forgetJourneyView() { try { sessionStorage.removeItem(journeyViewKey); } catch (e) {} }
  function load(c) { try { return JSON.parse(localStorage.getItem(LS + c) || 'null'); } catch (e) { return null; } }
  function keep() {
    try {
      var saved = Object.assign({}, st);
      if (st.info && st.info.roster) {
        saved.info = Object.assign({}, st.info, { roster: st.info.roster.map(function (s) { return { id: s.id, no: s.no, nick: s.nick, code: s.code }; }) });
      }
      localStorage.setItem(LS + code, JSON.stringify(saved));
    } catch (e) {}
  }
  function api(method, path, body) {
    return fetch(API + path, { method: method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (j && j.now) skew = j.now - Date.now(); j.status = r.status; return j; }); },
        function () { return { status: 0, error: 'offline' }; });
  }
  var fmtDT = function (t, withDay) {
    try { return new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', withDay ? { hour: '2-digit', minute: '2-digit', weekday: 'long', day: 'numeric', month: 'numeric' } : { hour: '2-digit', minute: '2-digit' }).format(new Date(t)); } catch (e) { return new Date(t).toLocaleString(); }
  };
  var priorityDeadline = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh', weekday: 'short', day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  function span(ms) {
    var s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    if (h >= 24) return Math.floor(h / 24) + (vi ? ' ngày ' : (Math.floor(h / 24) === 1 ? ' day ' : ' days ')) + (h % 24) + (vi ? ' giờ' : ' h');
    return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x;
  }

  /* ------------------------------------------------------------ 1. the code */
  app.hidden = false;
  var m0 = /[?&]m=([0-9a-z]{6})/i.exec(location.search) || /^#([0-9a-z]{6})$/i.exec(location.hash);
  if (m0) open(m0[1].toUpperCase()); else codeForm('');

  function codeForm(msg) {
    setView('code');
    app.innerHTML = '<form class="jn-form" id="hw-code"><label>' + T.code + '<input id="hw-c" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="A2B3C4"></label><button class="btn" type="submit">' + T.open + '</button><p class="tool-msg" id="hw-msg" aria-live="polite">' + esc(msg) + '</p></form>';
    $('#hw-code').addEventListener('submit', function (e) {
      e.preventDefault();
      var c = $('#hw-c').value.toUpperCase().replace(/[^0-9A-Z]/g, '');
      if (c.length !== 6) { $('#hw-msg').textContent = T.needCode; return; }
      try { history.replaceState(null, '', '?m=' + c); } catch (e2) {}
      open(c);
    });
  }

  function open(c) {
    code = c; st = load(c) || { code: c };
    var fromJourney = new URLSearchParams(location.search).get('from') === 'journey';
    app.innerHTML = '<p class="tool-msg">…</p>';
    api('GET', '/v1/hw/' + c).then(function (r) {
      if (r.status === 404) { if (st.items) { st.gone = true; keep(); } codeForm(T.noHw); return; }
      if (r.status !== 200) {
        if (st.info) info = st.info;
        if (!fromJourney && st.token && st.items) { resume(); return; }        // local work was opened directly on this phone
        app.innerHTML = '<p class="jn-lost">' + T.err + '</p><p><button class="btn" type="button" id="hw-retry">' + T.retry + '</button></p>';
        $('#hw-retry').addEventListener('click', function () { open(c); });
        return;
      }
      info = r; st.info = r; keep();
      if (fromJourney) { openFromJourney(); return; }
      if (st.token) start({ token: st.token }); else who('');
    });
  }

  function openFromJourney() {
    var grant = getJourneyView(), sid = grant.split('.')[0];
    if (!/^[a-z0-9]{12}\.\d{13}\.[a-f0-9]{64}$/.test(grant) || !info.roster.some(function (s) { return s.id === sid; })) {
      // A direct link or a different class still uses the normal student and PIN form.
      st = { code: code, info: info };
      who(T.journeyPin);
      return;
    }
    var localAttempt = st.sid === sid && st.token;
    var body = { view_token: grant };
    if (localAttempt) body.token = localAttempt;
    if (!info.duration_min || (localAttempt && st.started)) { start(body); return; }
    setView('who');
    app.innerHTML = headHtml() + '<p class="tool-actions"><button type="button" id="hw-journey-go" class="btn">' +
      (isTest() ? T.tStart : T.start) + '</button><button type="button" class="tool-link" id="hw-switch">' + T.switchMe + '</button></p>';
    $('#hw-journey-go').addEventListener('click', function () {
      if (isTest() && !window.confirm(T.tSure(info.duration_min))) return;
      this.disabled = true;
      start(body);
    });
  }

  /* ------------------------------------------------------------ 2. who are you */
  function headHtml() {
    var p = info.parts || {}, t = now(), state = t < info.open_at ? T.soon : t < info.close_at ? T.now : T.over, test = isTest(), f = [];
    if (test) {
      f.push(['🕗', T.fStart(fmtDT(info.open_at, true), fmtDT(lastStart()))]);
      f.push(['⏱', T.fDur(info.duration_min)]);
    } else {
      if (t < info.open_at) f.push(['🔓', T.opens + ' ' + fmtDT(info.open_at, true)]);
      f.push(['📅', T.fDue(fmtDT(info.close_at, true))]);
      if (info.duration_min) f.push(['⏱', T.fMax(info.duration_min)]);
    }
    if (tracksAway()) f.push(['👀', T.fAway]);
    f.push(['📝', T.nq(info.n, p)]);
    return '<div class="hw-head"><p class="hw-mode"><span class="hw-kind k-' + esc(info.mode) + '">' + esc(T.modes[info.mode] || '') + '</span> <b>' + esc(state) + '</b></p><h2>' + esc(info.title) + '</h2>' +
      '<p class="hw-meta">' + esc(T.by(info.teacher, info.class_name)) + '</p><ul class="hw-facts">' + f.map(function (x) { return '<li><span aria-hidden="true">' + x[0] + '</span> ' + esc(x[1]) + '</li>'; }).join('') + '</ul></div>';
  }
  function isTest() { return info && info.mode === 'test' && info.duration_min > 0; }
  function tracksAway() { return isTest() || (info && info.track_away); }
  function lastStart() { return info.close_at - info.duration_min * 60e3; }
  function who(msg, mode) {
    setView('who');
    var closed = now() >= info.close_at, empty = !info.roster.length;
    mode = mode || (empty && info.self_join ? 'name' : 'list');
    if (mode === 'name') return nameForm(msg);
    if (empty) { app.innerHTML = headHtml() + '<p class="tool-msg">' + T.emptyNoSelf + '</p>'; return; }
    app.innerHTML = headHtml() + '<form class="jn-form hw-who" id="hw-who"><h3>' + T.who + '</h3><label class="sr" for="hw-sid">' + T.pick + '</label><select id="hw-sid"><option value="">' + T.pick + '</option>' +
      info.roster.map(function (s) { return '<option value="' + esc(s.id) + '"' + (st.sid === s.id ? ' selected' : '') + '>' + esc(s.code || s.no) + ' · ' + esc(s.name || s.nick) + '</option>'; }).join('') + '</select>' +
      (info.require_pin ? '<label>' + T.pin + '<input id="hw-pin" inputmode="numeric" autocomplete="off" maxlength="4" pattern="[0-9]*"></label>' : '') +
      '<button class="btn" type="submit" id="hw-go">' + (isTest() ? T.tStart : T.start) + '</button><p class="tool-msg" id="hw-msg" aria-live="polite">' + esc(msg) + '</p><p class="hw-wait" id="hw-wait"></p>' +
      (info.self_join ? '<p class="hw-alt">' + T.notListed + ' <button type="button" class="tool-link" id="hw-toname">' + T.typeName + '</button></p>' : '') + '</form>';
    if ($('#hw-toname')) $('#hw-toname').addEventListener('click', function () { who('', 'name'); });
    var go = $('#hw-go'), wait = $('#hw-wait'), checked = now();
    var gate = function () {
      var t = now();
      if (t < info.open_at) { go.disabled = true; wait.textContent = T.opensIn + ' ' + span(info.open_at - t); if (t - checked > 60e3) { checked = t; refreshInfo(); } }
      else { go.disabled = false; wait.textContent = closed ? T.closed + ' ' + fmtDT(info.close_at, true) : ''; clearInterval(tickT); }
    };
    gate(); if (now() < info.open_at) tickT = setInterval(gate, 1000);
    $('#hw-who').addEventListener('submit', function (e) {
      e.preventDefault();
      var sid = $('#hw-sid').value, pin = info.require_pin ? $('#hw-pin').value.replace(/\D/g, '') : '';
      if (!sid) { $('#hw-msg').textContent = T.needWho; return; }
      if (info.require_pin && pin.length !== 4) { $('#hw-msg').textContent = T.needPin; return; }
      if (isTest() && !st.started && !window.confirm(T.tSure(info.duration_min))) return;
      st.sid = sid; keep(); go.disabled = true; $('#hw-msg').textContent = '…';
      start({ sid: sid, pin: pin });
    });
  }

  /* waiting for the opening time: once a minute, pick up what the teacher may have changed since the page opened
     (start time, time allowed, title, personal code on or off) */
  function refreshInfo() {
    api('GET', '/v1/hw/' + code).then(function (r) {
      if (r.status !== 200 || view !== 'who') return;
      var pinChanged = !!r.require_pin !== !!info.require_pin;
      info = r; st.info = r; keep();
      var h = $('.hw-head'); if (h) h.outerHTML = headHtml();
      if (pinChanged && $('#hw-sid')) who('');
    });
  }

  /* not on the list (the class allows it): type a full name, get a personal code, then start */
  function nameForm(msg) {
    app.innerHTML = headHtml() + '<form class="jn-form hw-who" id="hw-who"><h3>' + T.typeName + '</h3>' +
      '<label>' + T.fullName + '<small class="hw-hint">' + T.fullHint + '</small><input id="hw-name" type="text" maxlength="60" autocomplete="name"></label>' +
      '<button class="btn" type="submit" id="hw-go">' + T.joinGo + '</button><p class="tool-msg" id="hw-msg" aria-live="polite">' + esc(msg) + '</p><p class="hw-wait" id="hw-wait"></p>' +
      (info.roster.length ? '<p class="hw-alt"><button type="button" class="tool-link" id="hw-tolist">' + T.backList + '</button></p>' : '') + '</form>';
    if ($('#hw-tolist')) $('#hw-tolist').addEventListener('click', function () { who('', 'list'); });
    var go = $('#hw-go'), wait = $('#hw-wait'), checked = now();
    var gate = function () {
      var t = now();
      if (t < info.open_at) { go.disabled = true; wait.textContent = T.opensIn + ' ' + span(info.open_at - t); if (t - checked > 60e3) { checked = t; refreshInfo(); } }
      else { go.disabled = false; wait.textContent = ''; clearInterval(tickT); }
    };
    gate(); if (now() < info.open_at) tickT = setInterval(gate, 1000);
    $('#hw-who').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#hw-name').value.replace(/\s+/g, ' ').trim();
      if (name.length < 3) { $('#hw-msg').textContent = T.badName; return; }
      go.disabled = true; $('#hw-msg').textContent = '…';
      api('POST', '/v1/hw/' + code + '/join', { name: name }).then(function (r) {
        if (r.status === 200) { st.sid = r.sid; keep(); pinCard(r); return; }
        var m = { name_taken: T.nameTaken, bad_name: T.badName, private_in_name: T.privName, class_full: T.classFull, no_self_join: T.noSelf, closed: T.closedNo, not_open: T.notOpen }[r.error];
        if (r.error === 'late_start') m = T.lateStart(fmtDT(r.last_start || lastStart()));
        if (r.error === 'name_taken') {     // someone with this name is on the list now: show the fresh list
          api('GET', '/v1/hw/' + code).then(function (x) { if (x.status === 200) { x.roster = x.roster || []; info.roster = x.roster; } who(m, info.roster.length ? 'list' : 'name'); });
          return;
        }
        go.disabled = false; $('#hw-msg').textContent = m || T.err;
      });
    });
  }
  function pinCard(r) {
    app.innerHTML = headHtml() + '<section class="hw-pincard"><h3>' + esc(T.hiName(r.name)) + '</h3>' +
      (r.code ? '<p>' + (vi ? 'Mã học sinh' : 'Student code') + ' <b>' + esc(r.code) + '</b></p>' : '') +
      '<p>' + T.yourPin + '</p><p class="hw-bigpin">' + esc(r.pin) + '</p><p>' + T.pinKeep + '</p>' +
      '<p class="tool-actions"><button type="button" class="btn" id="hw-go">' + (isTest() ? T.tStart : T.start) + '</button></p><p class="tool-msg" id="hw-msg" aria-live="polite"></p></section>';
    $('#hw-go').addEventListener('click', function () {
      if (isTest() && !st.started && !window.confirm(T.tSure(info.duration_min))) return;
      this.disabled = true; $('#hw-msg').textContent = '…';
      start({ sid: r.sid, pin: r.pin });
    });
  }

  function start(body) {
    api('POST', '/v1/hw/' + code + '/start', body).then(function (r) {
      if (r.status === 200) {
        if (body.view_token) {
          if (!body.token || body.token !== r.token) st = { code: code, info: info };
          st.sid = body.view_token.split('.')[0];
        }
        st.away = Math.max(body.token === r.token ? st.away || 0 : 0, r.away || 0);
        st.token = r.token || st.token; st.name = r.name; st.items = r.items; st.deadline = r.deadline; st.started = true; st.close_at = r.close_at; st.started_at = r.started_at; st.duration_min = r.duration_min;
        // answers typed on this phone but not yet sent win over the copy on the server
        if (!st.dirty || !st.answers) st.answers = r.answers || {};
        if (r.photos) { st.photos = {}; r.photos.forEach(function (p) { (st.photos[p.i] = st.photos[p.i] || []).push(p.id); }); }
        if (r.submitted) { st.submitted = true; st.result = r.result; st.dirty = false; st.pending = false; }
        keep(); resume(); return;
      }
      var e = r.error;
      if (body.view_token) {
        if (e === 'student_view_expired') forgetJourneyView();
        st = { code: code, info: info };
        if (e === 'student_view_expired' || e === 'student_view_class' || e === 'no_student') { who(T.journeyPin); return; }
      }
      if (r.status === 0) { if (st.token && st.items) resume(); else who(T.err); return; }
      if (e === 'token') { st.token = null; keep(); who(T.other); return; }
      if (e === 'bad_pin') { who(T.badPin(r.left)); return; }
      if (e === 'pin_locked') { who(T.pinLocked); return; }
      if (e === 'taken') { who(T.taken); return; }
      if (e === 'no_student') { st.sid = null; keep(); who(T.noStudent); return; }
      if (e === 'not_open') { info.open_at = r.open_at || info.open_at; who(T.notOpen); return; }
      if (e === 'closed') { who(T.closedNo); return; }
      if (e === 'late_start') { who(T.lateStart(fmtDT(r.last_start || lastStart()))); return; }
      who(T.err);
    });
  }

  /* ------------------------------------------------------------ 3. the work */
  function resume() {
    items = st.items; A = st.answers || {}; deadline = st.deadline || (info && info.close_at) || 0;
    if (st.submitted && st.result) { result(); return; }
    if (st.pending || now() >= deadline) { lockAndSend(); return; }
    work();
  }
  function setView(next) {
    clearInterval(tickT); clearTimeout(tickT); clearTimeout(syncT); clearTimeout(retryT); clearTimeout(beatT);
    app.onclick = null; app.oninput = null;
    if (themeButton && app.contains(themeButton)) themeParent.appendChild(themeButton);
    view = next;
    var focused = next === 'work' || next === 'pending';
    d.documentElement.classList.toggle('hw-focus', focused);
    d.documentElement.classList.toggle('hw-exam', focused && isTest());
    if (title) title.textContent = (focused && info && info.title) || pageTitle;
  }
  function has(it, a) { a = a == null ? '' : String(a); return it.y === 'tf' ? /[TF]/.test(a) : a.trim() !== ''; }
  function photosOf(i) { return (st.photos && st.photos[i]) || []; }
  function count() { return items.filter(function (it, i) { return it.y === 'es' ? photosOf(i).length > 0 : has(it, A[i]); }).length; }
  function partHead(i) { var j = ['mc', 'tf', 'sa', 'es'].indexOf(items[i].y), mixed = items.some(function (it) { return it.y !== items[0].y; }); return mixed && (i === 0 || items[i - 1].y !== items[i].y) ? '<h2 class="jn-part">' + T.parts[j] + '</h2>' : ''; }
  function bar(extra) { return '<div class="jn-bar"><span class="jn-who">' + esc(st.name || '') + '</span>' + (extra || '') + '</div><p id="hw-lost" class="jn-lost" hidden>' + T.lost + '</p>'; }
  function clock() {
    var c = $('#jn-clock'), left = deadline - now();
    if (c) {
      c.textContent = left > 0 ? (left > 2 * 3600e3 ? T.due + ' ' + fmtDT(deadline, false) : span(left)) : T.timeUp;
      c.classList.toggle('low', left <= 5 * 60e3);
    }
    if (left <= 0 && view === 'work') lockAndSend();
  }
  function work() {
    setView('work');
    var note = isTest() ? T.tNote : T.note, trackAway = tracksAway();
    var awayNote = trackAway ? '<p class="hw-note">' + T.tAway + '</p>' : '';
    var guidance = '<details class="hw-guide"><summary>' + T.guide + '</summary><p class="hw-note">' + note + '</p>' + awayNote + '</details>';
    app.innerHTML = bar('<span id="jn-clock" class="jn-clock"></span><span id="jn-n" class="jn-n"></span><span id="hw-sv" class="hw-sv" role="status"></span>') +
      guidance + (trackAway ? '<p class="hw-note" id="hw-away" role="status"></p>' : '') +
      items.map(function (it, i) { return qHtml(it, i, A); }).join('') + '<p class="jn-end"><button type="button" class="btn" id="hw-submit">' + T.submit + '</button></p>';
    if (themeButton) $('.jn-bar', app).insertBefore(themeButton, $('#jn-clock', app));
    drawMath(app);
    if (title) title.focus();
    var upd = function () { $('#jn-n').textContent = count() + '/' + items.length + ' ' + T.answered; };
    upd();
    bindAnswers(function () { upd(); st.answers = A; st.dirty = true; keep(); sv(''); clearTimeout(syncT); syncT = setTimeout(sync, 4000); });
    $('#hw-submit').addEventListener('click', function () {
      var left = items.length - count();
      if (!window.confirm(left ? T.sure(left) : T.sure0)) return;
      lockAndSend();
    });
    clock(); if (view === 'work') tickT = setInterval(clock, 1000);
    if (st.dirty) sync();
    items.forEach(function (it, i) { if (it.y === 'es') drawPhotos(i); });
    beat();
  }
  /* ------------------------------------------------------------ 3b. photos of written work (private: fetched with the student's token) */
  var phUrl = {};
  function photoUrl(id) {
    if (phUrl[id]) return Promise.resolve(phUrl[id]);
    return fetch(API + '/v1/hw/' + code + '/photo/' + id, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: st.token }), cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('photo'); return r.blob(); })
      .then(function (b) { phUrl[id] = URL.createObjectURL(b); return phUrl[id]; });
  }
  function drawPhotos(i) {
    var box = $('.hw-photos[data-i="' + i + '"]', app); if (!box) return;
    var ids = photosOf(i);
    box.innerHTML = ids.map(function (id, k) { return '<figure class="hw-ph" data-ph="' + esc(id) + '"><span class="hw-phimg"></span><button type="button" class="hw-phdel" data-ph="' + esc(id) + '" data-i="' + i + '" aria-label="' + esc(T.delPhoto + ' ' + (k + 1)) + '">✕</button></figure>'; }).join('');
    ids.forEach(function (id, k) {
      photoUrl(id).then(function (u) {
        var f = $('.hw-ph[data-ph="' + id + '"] .hw-phimg', box); if (!f) return;
        f.innerHTML = '<img alt="' + esc(T.photoAlt(i + 1, k + 1)) + '">'; f.firstChild.src = u;
      }).catch(function () {});
    });
    var lbl = $('.hw-file[data-i="' + i + '"]', app);
    if (lbl) lbl.nextSibling.textContent = ids.length ? T.addMore : T.addPhoto;
    var upd = $('#jn-n'); if (upd && view === 'work') upd.textContent = count() + '/' + items.length + ' ' + T.answered;
  }
  function photoMsg(i, t) { var q = $('.jn-q[data-i="' + i + '"]', app), m = q && $('.hw-upmsg', q); if (m) m.textContent = t; }
  app.addEventListener('change', function (e) {
    var inp = e.target; if (!inp.classList || !inp.classList.contains('hw-file') || view !== 'work') return;
    var i = +inp.getAttribute('data-i'), file = inp.files && inp.files[0]; inp.value = '';
    if (!file || !window.lmInk) return;
    if (photosOf(i).length >= 4) { photoMsg(i, T.tooMany); return; }
    photoMsg(i, T.upNow); inp.disabled = true;
    window.lmInk.shrink(file).then(function (img) {
      return api('POST', '/v1/hw/' + code + '/photo', { token: st.token, i: i, data: img.data }).then(function (r) {
        if (r.status === 200 && r.photo) {
          st.photos = st.photos || {}; (st.photos[i] = st.photos[i] || []).push(r.photo.id); phUrl[r.photo.id] = img.url; keep();
          drawPhotos(i); photoMsg(i, T.upOk); return;
        }
        if (r.error === 'token') { st.token = null; keep(); who(T.other); return; }
        if (r.error === 'submitted' || r.error === 'closed') { lockAndSend(); return; }
        photoMsg(i, r.error === 'too_many_photos' ? T.tooMany : r.error === 'bad_photo' ? T.badPhoto : r.error === 'photos_off' ? T.photosOff : T.upFail);
      });
    }, function () { photoMsg(i, T.badPhoto); }).then(function () { inp.disabled = false; });
  });
  app.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.hw-phdel') : null;
    if (!b || view !== 'work' || !window.confirm(T.sureDelPhoto)) return;
    var id = b.getAttribute('data-ph'), i = +b.getAttribute('data-i');
    b.disabled = true;
    api('POST', '/v1/hw/' + code + '/photo/' + id + '/delete', { token: st.token }).then(function (r) {
      if (r.status === 200 || r.error === 'no_photo') { st.photos[i] = photosOf(i).filter(function (x) { return x !== id; }); keep(); drawPhotos(i); photoMsg(i, ''); return; }
      b.disabled = false; photoMsg(i, r.status === 0 ? T.upFail : T.err);
    });
  });
  function qHtml(it, i, ans) {
        var a = ans[i] == null ? '' : String(ans[i]), inner;
        if (it.y === 'mc') inner = '<div class="jn-opts c' + (it.c || 1) + '">' + it.o.map(function (o, k) { var L = 'ABCD'[k]; return '<button type="button" data-a="' + L + '" aria-pressed="' + (a === L) + '"><b>' + L + '.</b> <span>' + safe(o) + '</span></button>'; }).join('') + '</div>';
        else if (it.y === 'tf') inner = '<div class="jn-tf">' + it.o.map(function (o, k) {
          return '<div class="jn-st" data-k="' + k + '"><div class="jn-stx"><b>' + 'abcd'[k] + ')</b> ' + safe(o) + '</div><div class="jn-stb"><button type="button" data-t="T" aria-pressed="' + (a.charAt(k) === 'T') + '">' + T.stT + '</button><button type="button" data-t="F" aria-pressed="' + (a.charAt(k) === 'F') + '">' + T.stF + '</button></div></div>';
        }).join('') + '</div>';
        else if (it.y === 'es') inner = '<p class="hw-es-how">' + T.esHow + '</p><div class="hw-photos" data-i="' + i + '"></div>' + (info && info.photos_on === false ? '<p class="hw-flag">' + T.photosOff + '</p>'
          : '<p class="hw-up-row"><label class="btn btn-outline hw-up"><input type="file" accept="image/*" class="hw-file" data-i="' + i + '"><span>' + (photosOf(i).length ? T.addMore : T.addPhoto) + '</span></label></p><p class="tool-msg hw-upmsg" aria-live="polite"></p><p class="hw-small">' + T.photoPrivacy + '</p>');
        else inner = shortAnswer.field(i + 1, T.q + ' ' + (i + 1) + ' ' + T.ph, T.ph, a, 20);
        return partHead(i) + '<section class="jn-q' + (it.y === 'es' ? ' hw-es' : '') + '" data-i="' + i + '"><div class="jn-stem"><b>' + T.q + ' ' + (i + 1) + (it.y === 'es' && it.p ? ' (' + T.pts(it.p) + ')' : '') + '.</b> ' + safe(it.q) + '</div>' + inner + '</section>';
  }
  /* taps and typing on the questions; A is the answers object of the view (work, or practice after a homework) */
  function bindAnswers(changed) {
    app.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('.jn-opts button, .jn-st button') : null;
      if (!b || (view !== 'work' && view !== 'practice')) return;
      var q = b.closest('.jn-q'), i = +q.getAttribute('data-i');
      if (b.hasAttribute('data-a')) {
        var L = b.getAttribute('data-a');
        if (A[i] === L) delete A[i]; else A[i] = L;
        $$('button', q).forEach(function (x) { x.setAttribute('aria-pressed', String(A[i] === x.getAttribute('data-a'))); });
      } else {
        var row = b.closest('.jn-st'), k = +row.getAttribute('data-k'), cur = (A[i] ? String(A[i]) : '----').split(''), v = b.getAttribute('data-t');
        cur[k] = cur[k] === v ? '-' : v;
        if (/[TF]/.test(cur.join(''))) A[i] = cur.join(''); else delete A[i];
        $$('button', row).forEach(function (x) { x.setAttribute('aria-pressed', String(cur[k] === x.getAttribute('data-t'))); });
      }
      changed();
    };
    app.oninput = function (e) {
      var inp = e.target; if (!inp.closest || !inp.closest('.jn-sa') || (view !== 'work' && view !== 'practice')) return;
      var i = +inp.closest('.jn-q').getAttribute('data-i'), v = shortAnswer.read(inp);
      if (v) A[i] = v; else delete A[i];
      changed();
    };
  }
  /* every minute while working: the teacher may have extended or closed the assignment */
  var beatT = 0;
  function beat() {
    clearTimeout(beatT);
    beatT = setTimeout(function () {
      if (view !== 'work') return;
      api('GET', '/v1/hw/' + code).then(function (r) {
        if (view !== 'work') return;
        if (r.status === 200) {
          lost(false); info = r; st.info = r;
          var dl = r.close_at; if (r.duration_min && st.started_at) dl = Math.min(dl, st.started_at + r.duration_min * 60e3);
          if (dl !== deadline) { deadline = st.deadline = dl; clock(); }
          keep();
        } else if (r.status === 0) lost(true);
        if (st.dirty) sync();
        beat();
      });
    }, 60000);
  }
  function sv(t) { var x = $('#hw-sv'); if (x) x.textContent = t; }
  function lost(on) { var w = $('#hw-lost'); if (w) w.hidden = !on; }
  function sync() {
    clearTimeout(syncT);
    if (!st.dirty || syncing || view !== 'work') return;
    syncing = true; sv(T.saving);
    var sent = JSON.stringify(A), away = st.away || 0;
    api('PUT', '/v1/hw/' + code + '/save', { token: st.token, answers: A, away: away }).then(function (r) {
      syncing = false;
      if (r.status === 200) { lost(false); if (JSON.stringify(A) === sent && away === (st.away || 0)) { st.dirty = false; keep(); sv('✓ ' + T.saved); } else syncT = setTimeout(sync, 2000); if (r.deadline) { deadline = st.deadline = r.deadline; keep(); } return; }
      if (r.error === 'token') { st.token = null; keep(); who(T.other); return; }
      if (r.error === 'submitted') { fetchResult(); return; }
      if (r.error === 'closed') { if (r.deadline) { deadline = st.deadline = r.deadline; keep(); } lockAndSend(); return; }
      lost(true); sv(''); syncT = setTimeout(sync, 15000);
    });
  }
  /* closing the tab or switching apps: send what is there (no answer needed) */
  function beacon() {
    if (view !== 'work' || !st || !st.dirty || !navigator.sendBeacon) return;
    try { navigator.sendBeacon(API + '/v1/hw/' + code + '/save', new Blob([JSON.stringify({ token: st.token, answers: A, away: st.away || 0 })], { type: 'text/plain' })); } catch (e) {}
  }
  d.addEventListener('visibilitychange', function () {
    if (d.visibilityState === 'hidden') {
      if (view === 'work' && tracksAway() && st.token && now() < deadline) { st.away = (st.away || 0) + 1; st.dirty = true; keep(); }
      beacon();
    } else if (d.visibilityState === 'visible' && view === 'work') {
      clock(); sync();
      var reminder = $('#hw-away');
      if (reminder && st.away) reminder.textContent = T.awayNow(st.away);
    }
  });
  window.addEventListener('pagehide', beacon);
  window.addEventListener('online', function () { if (view === 'work') sync(); else if (view === 'pending') lockAndSend(); });

  /* ------------------------------------------------------------ 4. hand in (by the student, or when time runs out) */
  function lockAndSend() {
    setView('pending');
    if (!st.pending) { st.pending = true; st.locked_at = Math.min(now(), deadline || now()); st.answers = A; keep(); }
    app.innerHTML = bar('<span class="jn-clock">' + (now() >= deadline ? T.timeUp : '') + '</span>') + '<div class="jn-wait"><p><b>' + esc(T.locked(fmtDT(st.locked_at, false))) + '</b></p><p class="hw-small">' + T.keepOpen + '</p></div>';
    api('POST', '/v1/hw/' + code + '/submit', { token: st.token, answers: st.answers || {}, locked_at: st.locked_at, away: st.away || 0 }).then(function (r) {
      if (view !== 'pending') return;
      if (r.status === 200 && r.result) { done(r.result); return; }
      if (r.error === 'submitted') { fetchResult(); return; }
      if (r.error === 'token') { st.pending = false; st.token = null; keep(); who(T.other); return; }
      if (r.error === 'closed') {
        // too late even for the grace period: the server may still have marked the saved draft
        fetchResult(T.tooLate); return;
      }
      lost(true); retryT = setTimeout(lockAndSend, 10000);
    });
  }
  function fetchResult(fallback) {
    api('POST', '/v1/hw/' + code + '/result', { token: st.token }).then(function (r) {
      if (r.status === 200 && r.result) { done(r.result); return; }
      if (r.status === 200 && !r.result) { retryT = setTimeout(fetchResult, 30000); if (fallback) app.insertBefore(el('p', 'jn-lost', esc(fallback)), app.firstChild); return; }
      if (fallback) { app.innerHTML = bar() + '<p class="jn-lost">' + esc(fallback) + '</p>'; return; }
      lost(true); retryT = setTimeout(fetchResult, 15000);
    });
  }
  function done(res) { st.submitted = true; st.pending = false; st.dirty = false; st.result = res; keep(); result(); }

  /* ------------------------------------------------------------ 5. the result */
  function nextAssignment(link, details) {
    var grant = getJourneyView(), submittedCode = code;
    if (!grant || grant.split('.')[0] !== st.sid || !window.lmClassworkPriority) return;
    api('POST', '/v1/student-report/refresh', { view_token: grant }).then(function (report) {
      if (!link.isConnected || code !== submittedCode || getJourneyView() !== grant) return;
      if (report.error === 'student_view_expired') { forgetJourneyView(); return; }
      if (report.status !== 200 || !Array.isArray(report.weeks)) return;
      var work = report.weeks.flatMap(function (week) { return week.results; }).concat(report.upcoming || []);
      var next = window.lmClassworkPriority(work, now(), submittedCode).due[0];
      if (!next) { details.textContent = T.noPriority; return; }
      var title = d.createElement('strong'), deadline = d.createElement('time');
      title.textContent = next.title;
      deadline.dateTime = new Date(next.close_at).toISOString();
      deadline.textContent = priorityDeadline.format(next.close_at);
      var due = d.createElement('span');
      due.id = 'hw-next-assignment-deadline';
      due.append(T.nextDeadline + ' · ', deadline);
      details.append(title, due);
      link.href = '?m=' + next.code + '&from=journey';
      link.setAttribute('aria-label', T.nextAssignment + ': ' + next.title);
      link.hidden = false;
      var back = $('#hw-back-journey', app);
      if (back) back.classList.add('btn-outline');
    });
  }
  function result() {
    setView('result');
    var r = st.result, tfw = function (c) { return c === 'T' ? T.stT : c === 'F' ? T.stF : T.none; };
    var test = isTest(), canPractise = !test && r.review && r.review.some(function (it) { return it.y !== 'es'; }), keyLater = !r.review && r.key_at, keyReady = keyLater && now() >= r.key_at;
    var journey = app.getAttribute('data-journey');
    app.innerHTML = bar() + (r.auto ? '<p class="hw-flag">' + T.auto + '</p>' : '') + (r.late ? '<p class="hw-flag">' + T.late + '</p>' : '') + '<h2 id="hw-res">' + T.result + '</h2>' +
      '<p class="hw-next" id="hw-next">' + (test ? T.tNext : T.hwNext) + '</p>' +
      '<div class="hw-next-choice"><p id="hw-next-assignment-details" role="status"></p>' +
      '<a class="btn" id="hw-next-assignment" aria-describedby="hw-next-assignment-deadline" hidden>' + T.nextAssignment + '</a></div><p class="tool-actions">' +
      (journey ? '<a class="btn" id="hw-back-journey" href="' + esc(journey) + '">' + T.journey + '</a>' : '') +
      (canPractise ? ' <button type="button" class="btn btn-outline" id="hw-again">' + T.again + '</button>' : '') + '</p>' +
      (r.review ? '<h2 class="jn-rev">' + T.review + '</h2>' + r.review.map(function (it, i) {
        if (it.y === 'es') return partHead(i) + esHtml(it, i);
        var a = it.mine == null ? '' : String(it.mine), inner, mine, key;
        if (it.y === 'mc') { inner = it.o.map(function (o, k) { var L = 'ABCD'[k]; return '<div class="jn-o' + (L === it.k ? ' ok' : a === L ? ' no' : '') + '"><b>' + L + '.</b> <span>' + safe(o) + '</span></div>'; }).join(''); mine = a || T.none; key = it.k; }
        else if (it.y === 'tf') { var c = 0; inner = it.o.map(function (o, k) { var x = a.charAt(k); if (x === it.k.charAt(k)) c++; return '<div class="jn-o' + (x === it.k.charAt(k) ? ' ok' : ' no') + '"><b>' + 'abcd'[k] + ')</b> <span>' + safe(o) + ' <i>(' + tfw(x) + ' → ' + tfw(it.k.charAt(k)) + ')</i></span></div>'; }).join(''); mine = has(it, a) ? c + '/4' : T.none; key = it.k.split('').map(tfw).join(', '); }
        else { inner = ''; mine = a ? esc(a) : T.none; key = esc(it.k); }
        return partHead(i) + '<section class="jn-q"><div class="jn-stem"><b>' + T.q + ' ' + (i + 1) + '.</b> ' + safe(it.q) + '</div><div class="jn-opts c1">' + inner + '</div>' +
          '<p class="jn-mine">' + T.yours + ': <b>' + mine + '</b> · ' + T.key + ': <b>' + key + '</b></p>' + (it.e ? '<div class="jn-expl">' + safe(it.e) + '</div>' : '') + '</section>';
      }).join('') : '<div class="hw-keyat"><p>' + esc(keyReady ? T.keyReady : T.keyAt(fmtDT(r.key_at, true))) + '</p>' + (keyReady ? '<p><button type="button" class="btn" id="hw-key">' + T.showKey + '</button></p>' : '') + '<p class="tool-msg" id="hw-msg"></p></div>' +
        (r.written && r.written.length ? '<h2 class="jn-rev">' + T.writtenH + '</h2>' + r.written.map(function (it) { return esHtml(it, it.n - 1); }).join('') : '')) +
      '<p class="hw-small"><button type="button" class="tool-link" id="hw-switch">' + T.switchMe + '</button> · <a href="' + esc(app.getAttribute('data-home') || '/') + '">' + T.home + '</a></p>';
    drawMath(app);
    nextAssignment($('#hw-next-assignment'), $('#hw-next-assignment-details'));
    if (window.lmFeedback) window.lmFeedback.show($('#hw-next'), r.got, r.max, r.stats, '', { mode: info.mode, later: keyLater && !keyReady ? fmtDT(r.key_at, true) : '' });
    var ag = $('#hw-again'); if (ag) ag.addEventListener('click', practice);
    var getKey = function () {
      api('POST', '/v1/hw/' + code + '/result', { token: st.token }).then(function (x) {
        if (x.status === 200 && x.result && x.result.review) { st.result = x.result; keep(); result(); }
        else if ($('#hw-msg')) $('#hw-msg').textContent = x.status === 0 ? T.err : T.notYet;
      });
    };
    var k = $('#hw-key'); if (k) k.addEventListener('click', getKey);
    // the pen marks on each photo of a written answer
    $$('.hw-photos[data-res]', app).forEach(function (box) {
      var list = JSON.parse(box.getAttribute('data-res') || '[]'), n = +box.getAttribute('data-n');
      list.forEach(function (p, k) {
        photoUrl(p.id).then(function (u) { if (window.lmInk && box.isConnected) box.appendChild(window.lmInk.view(u, p.ink || [], T.photoAlt(n, k + 1))); }).catch(function () {});
      });
    });
    // written answers still being marked: look again every minute while the page is open
    if (r.stats && r.stats.es && r.stats.es.wait) retryT = setTimeout(function again() {
      if (view !== 'result') return;
      if (d.visibilityState !== 'visible') { retryT = setTimeout(again, 60000); return; }
      api('POST', '/v1/hw/' + code + '/result', { token: st.token }).then(function (x) {
        if (view !== 'result') return;
        if (x.status === 200 && x.result && (x.result.stats.es.wait !== r.stats.es.wait || x.result.got !== r.got || !!x.result.review !== !!r.review)) { st.result = x.result; keep(); result(); }
        else retryT = setTimeout(again, 60000);
      });
    }, 60000);
    // still on this page when the assignment closes: the explanations appear by themselves
    if (keyLater && !keyReady && r.key_at - now() < 6 * 3600e3) tickT = setTimeout(getKey, Math.max(1000, r.key_at - now() + 3000));
    window.scrollTo(0, 0);
  }

  /* one written answer in the result: photos with the teacher's pen marks, points, comment, and the marking guide once the key is open */
  function esHtml(it, i) {
    var ph = it.photos || [], status = it.pts != null ? '<p class="jn-mine hw-esgot"><b>' + T.esGot(it.pts, it.max) + '</b></p>' : '<p class="jn-mine">' + (ph.length ? T.esWait : T.esNoPhoto) + '</p>';
    return '<section class="jn-q hw-es"><div class="jn-stem"><b>' + T.q + ' ' + (i + 1) + (it.max ? ' (' + T.pts(it.max) + ')' : '') + '.</b> ' + safe(it.q) + '</div>' +
      (ph.length ? '<div class="hw-photos hw-res" data-n="' + (i + 1) + '" data-res="' + esc(JSON.stringify(ph.map(function (p) { return { id: p.id, ink: p.ink || [] }; }))) + '"></div>' : '') + status +
      (it.c ? '<div class="hw-escom"><b>' + T.esComment + ':</b> ' + esc(it.c) + '</div>' : '') +
      (it.e ? '<details class="jn-expl"><summary>' + T.esGuide + '</summary>' + safe(it.e) + '</details>' : '') + '</section>';
  }

  /* Homework only: answer the same questions again on this device, checked here, never sent or scored. */
  function practice() {
    setView('practice');
    var rv = st.result.review.filter(function (it) { return it.y !== 'es'; }); items = rv; A = {};
    app.innerHTML = bar('<span id="jn-n" class="jn-n"></span>') + '<p class="hw-note">' + T.pNote + '</p>' + rv.map(function (it, i) { return qHtml(it, i, A); }).join('') +
      '<p class="jn-end"><button type="button" class="btn" id="hw-pcheck">' + T.pCheck + '</button> <button type="button" class="btn btn-outline" id="hw-pback">' + T.pBack + '</button></p><p class="hw-pscore" id="hw-pscore" aria-live="polite"></p>';
    drawMath(app);
    var upd = function () { $('#jn-n').textContent = count() + '/' + rv.length + ' ' + T.answered; };
    upd(); bindAnswers(upd);
    $('#hw-pcheck').addEventListener('click', function () {
      var right = 0;
      $$('.jn-q', app).forEach(function (q) {
        var i = +q.getAttribute('data-i'), it = rv[i], p = full(it, A[i]);
        if (p) right++;
        q.classList.remove('pr-ok', 'pr-no'); q.classList.add(p ? 'pr-ok' : 'pr-no');
        var ex = q.querySelector('.jn-expl');
        if (!p && !ex && it.e) { ex = d.createElement('div'); ex.className = 'jn-expl'; ex.innerHTML = safe(it.e); q.appendChild(ex); drawMath(ex); }
      });
      $('#hw-pscore').textContent = T.pScore(right, rv.length);
      $('#hw-pscore').scrollIntoView({ block: 'center' });
    });
    $('#hw-pback').addEventListener('click', function () { items = st.items; A = st.answers || {}; result(); });
    window.scrollTo(0, 0);
  }
  function numVal(x) { x = String(x).replace(/\s/g, '').replace(',', '.'); return x === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(x) ? NaN : Number(x); }
  function full(it, a) {          // the whole question right (same rules as the server's marking)
    if (!has(it, a)) return false; a = String(a);
    if (it.y === 'mc') return a === it.k;
    if (it.y === 'tf') return a === it.k;
    var v = numVal(a), w = numVal(it.k);
    if (!isNaN(v) && !isNaN(w)) return Math.abs(v - w) < 1e-9;
    return a.toLowerCase().replace(/\s/g, '').replace(/,/g, '.') === String(it.k).toLowerCase().replace(/\s/g, '').replace(/,/g, '.');
  }

  /* "Not you?" on a shared phone */
  app.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('#hw-switch') : null;
    if (!b) return;
    forgetJourneyView();
    st = { code: code, info: info }; keep(); who('');
  });
})();
