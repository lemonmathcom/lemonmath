/*
 * Lemonmath, "My classes" (teachers): /vi/lop-hoc/ and /classroom/.
 * A teacher account (Google or email + password with recovery),
 * classes with a list of students and a 4-digit personal code for each, two kinds of assignment built from the site's
 * question bank (homework with a wide window; a test with a start time and a short time limit), and a results board. Data lives in the classroom API (api/, Cloudflare Worker + D1).
 * The password never leaves the browser: it is turned into a PBKDF2 hash here, and the server stores only a keyed
 * hash of that. Students do the work on /vi/lam-bai/ (assets/hw.js).
 */
(function () {
  'use strict';
  var d = document, vi = d.documentElement.lang === 'vi', app = d.getElementById('cr-app');
  if (!app) return;
  var assetSource = d.currentScript.src;
  var directReport = app.hasAttribute('data-student-report');
  var API = (app.getAttribute('data-api') || '').replace(/\/+$/, ''), BANK = app.getAttribute('data-bank'), HW = app.getAttribute('data-hw'), SC = app.getAttribute('data-sc'), KEY = 'lm-teacher';
  var LANG = vi ? 'vi' : 'en', GOOGLE_KEY = 'lm-teacher-google';
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(x, n) { var p = Math.pow(10, n == null ? 2 : n), t = (Math.round(x * p) / p).toString(); return vi ? t.replace('.', ',') : t; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function drawMath(root) {
    if (!window.katex) return;
    if (window.lmArrows) window.lmArrows.fix(root);   // vectors pasted from Word (assets/vec-arrows.js)
    $$('.tex', root).forEach(function (s) { try { window.katex.render(s.textContent, s, { displayMode: s.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' }); s.classList.remove('tex'); } catch (e) {} });
  }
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
  function plain(html) { var t = d.createElement('template'); t.innerHTML = String(html || ''); return (t.content.textContent || '').replace(/\s+/g, ' ').trim(); }

  var T = vi ? {
    login: 'Đăng nhập', signup: 'Tạo tài khoản giáo viên', forgot: 'Quên mật khẩu', logout: 'Đăng xuất', account: 'Tài khoản',
    googleLogin: 'Đăng nhập bằng Google', googleSignup: 'Đăng ký bằng Google', orEmail: 'Hoặc dùng email',
    googleErrors: {
      google_failed: 'Chưa đăng nhập được bằng Google. Thầy cô thử lại nhé.',
      google_off: 'Hiện chưa thể đăng nhập bằng Google. Thầy cô thử lại sau nhé.',
      google_missing: 'Tài khoản Google này chưa có tài khoản giáo viên. Thầy cô chọn Tạo tài khoản để đăng ký.',
      google_email_taken: 'Email này đã có tài khoản giáo viên. Thầy cô đăng nhập bằng phương thức đã dùng khi đăng ký nhé.',
      google_email_unverified: 'Thầy cô chọn tài khoản Google có email đã xác minh nhé.',
      google_only: 'Thầy cô dùng tài khoản Google đã đăng ký để đăng nhập lại.'
    },
    email: 'Email', pw: 'Mật khẩu', pw2: 'Nhập lại mật khẩu', pwNew: 'Mật khẩu mới', name: 'Họ tên hiển thị', nameHint: 'Học sinh và phụ huynh sẽ thấy tên này. Ví dụ: Cô Nguyễn Thị Lan', pwHint: 'Ít nhất 8 kí tự', newAcc: 'Tạo tài khoản', forgotQ: 'Quên mật khẩu?', backLogin: '← Quay lại đăng nhập', resetH: 'Đặt lại mật khẩu', school: 'Trường (không bắt buộc)', rc: 'Mã khôi phục (12 kí tự)',
    agree: 'Tôi là giáo viên. Tôi đồng ý để Lemonmath lưu danh sách học sinh, mã cá nhân và bài làm của lớp tôi để chấm bài và báo kết quả cho tôi. Bài làm tự xóa 30 ngày sau khi bài đóng. Điểm và trạng thái nộp dùng cho báo cáo được lưu đến hết năm dương lịch kế tiếp tính theo hạn nộp. Tôi có thể xóa lớp hoặc tài khoản bất cứ lúc nào và sẽ báo cho học sinh, phụ huynh biết. Tôi đã đọc và đồng ý với <a href="/vi/dieu-khoan-giao-vien/" target="_blank" rel="noopener">Điều khoản dành cho thầy cô</a> và <a href="/vi/bao-mat/" target="_blank" rel="noopener">Chính sách bảo mật</a>.',
    consentH: 'Điều khoản đã được cập nhật', consentLead: 'Lemonmath vừa cập nhật Điều khoản dành cho thầy cô và Chính sách bảo mật (bản ngày 19/12/2026): thêm phần ảnh bài tự luận học sinh nộp và đề riêng của thầy cô. Thầy cô đọc và đánh dấu đồng ý để tiếp tục dùng Lớp học. Nếu không đồng ý, thầy cô có thể tải dữ liệu về rồi xóa tài khoản ở mục Tài khoản.', consentGo: 'Đồng ý và tiếp tục',
    namesHint: 'Chỉ nhập họ tên (hoặc tên thường gọi). Không nhập ngày sinh, số điện thoại, email hay địa chỉ. Ở trang làm bài, người có mã bài chỉ thấy tên viết tắt, ví dụ “12. N. V. An”; họ tên đầy đủ chỉ thầy cô thấy.',
    privName: function (n) { return 'Dòng “' + n + '” có số điện thoại, ngày sinh, email hoặc địa chỉ web. Thầy cô chỉ để lại họ tên rồi bấm lại nhé.'; },
    exportH: 'Tải dữ liệu của tôi', exportLead: 'Một tệp JSON gồm thông tin tài khoản, các lớp, danh sách học sinh, bài đã giao, bài làm và điểm còn lưu. Thầy cô cất ở chỗ an toàn vì tệp có họ tên học sinh.', exportGo: 'Tải dữ liệu (JSON)',
    idleNote: 'Tài khoản không được dùng trong 2 năm sẽ bị xóa cùng mọi lớp và bài làm. Lemonmath gửi email báo trước 30 ngày; chỉ cần đăng nhập lại là tài khoản được giữ.',
    tooManyQ: function (n) { return 'Mỗi bài giao tối đa 80 câu (đang chọn ' + n + ' câu). Thầy cô bớt số câu nhé.'; }, needAgree: 'Thầy cô vui lòng đánh dấu ô đồng ý ở trên.', short: 'Mật khẩu cần ít nhất 8 kí tự.', mismatch: 'Hai mật khẩu chưa giống nhau.', fill: 'Thầy cô điền đủ các ô nhé.',
    linkLead: 'Thầy cô nhập email đang dùng. Lemonmath sẽ gửi vào email này một link để tạo tài khoản, nhờ vậy không ai dùng được email của thầy cô để mở tài khoản.', sendLink: 'Gửi link đăng ký', resendLink: 'Gửi lại link',
    sentLink: function (e, m) { return 'Lemonmath vừa gửi thư tới ' + e + '. Thầy cô mở thư “Link tạo tài khoản giáo viên Lemonmath” và bấm vào link trong thư để tạo tài khoản. Link dùng được trong ' + m + ' phút. Sau vài phút chưa thấy thư, thầy cô xem thêm mục Thư rác hoặc Quảng cáo.'; },
    linkH: 'Tạo tài khoản giáo viên', linkFor: 'Email của tài khoản', linkLeft: function (m) { return 'Link này còn dùng được khoảng ' + m + ' phút.'; },
    linkBad: 'Link đăng ký đã hết hạn hoặc đã được dùng. Thầy cô nhập lại email để nhận link mới nhé.', newLink: 'Nhận link mới',
    gNeed: 'Để đăng ký bằng Google, thầy cô điền họ tên hiển thị, đánh dấu ô đồng ý ở dưới rồi bấm lại nút Đăng ký bằng Google.',
    errs2: { bad_link: 'Link đăng ký đã hết hạn hoặc đã được dùng. Thầy cô nhập lại email để nhận link mới nhé.', need_link: 'Thầy cô mở link trong email để tạo tài khoản nhé.', mail_busy: 'Hôm nay Lemonmath đã gửi nhiều thư, thầy cô thử lại sau ít giờ nhé.', too_many: 'Mạng này đã gửi nhiều yêu cầu trong hôm nay. Thầy cô thử lại vào ngày mai nhé.' },
    errs: { bad_login: 'Email hoặc mật khẩu chưa đúng.', bad_recovery: 'Email hoặc mã khôi phục chưa đúng.', email_taken: 'Email này đã có tài khoản. Thầy cô chọn Đăng nhập và dùng phương thức đã đăng ký nhé.', bad_email: 'Email chưa đúng dạng.', locked: 'Thử sai nhiều lần nên tài khoản tạm khóa 15 phút. Thầy cô thử lại sau nhé.', offline: 'Chưa kết nối được máy chủ. Thầy cô kiểm tra mạng rồi thử lại.', too_many_today: 'Hôm nay thầy cô đã giao nhiều bài, mai thử lại nhé.', bad_time: 'Giờ đóng phải sau giờ mở.', need_duration: 'Bài kiểm tra cần thời gian làm bài (phút).', bad_code: 'Mã chưa đúng hoặc đã hết hạn.', email_off: 'Chưa bật gửi email. Thầy cô dùng mã khôi phục nhé.', past: 'Giờ đóng đã qua rồi.', too_long: 'Mỗi bài mở tối đa 60 ngày.', no_students: 'Danh sách học sinh đang trống.', too_many_students: 'Mỗi lớp tối đa 80 học sinh.', too_many_classes: 'Mỗi tài khoản tối đa 40 lớp.', started: 'Đã có em bắt đầu làm nên không đổi được mục này.', started_shorter: 'Đã có em bắt đầu làm: chỉ được kéo dài thời gian, không rút ngắn. Muốn dừng sớm, dùng “Đóng bài ngay”.', test_closed: 'Bài kiểm tra đã đóng và đã có em làm, nên không mở lại được (đáp án đã hiện). Thầy cô giao bài kiểm tra mới nhé.', server: 'Máy chủ gặp lỗi. Thầy cô thử lại sau ít phút.' },
    rcTitle: 'Mã khôi phục của thầy cô', rcLead: 'Thầy cô chép lại mã này và cất ở chỗ an toàn (sổ tay, ghi chú trên điện thoại). Khi quên mật khẩu, mã này giúp đặt mật khẩu mới. Mã chỉ hiện một lần trên màn hình.', rcMailed: 'Mã cũng đã được gửi vào email đăng kí của thầy cô (xem cả mục Thư rác nếu chưa thấy).',
    viaMail: 'Nhận mã qua email', viaRc: 'Dùng mã khôi phục', sendCode: 'Gửi mã vào email', code6: 'Mã 6 số trong email', sentCode: function (m) { return 'Nếu email này có tài khoản dùng mật khẩu, Lemonmath vừa gửi một mã 6 số (dùng được trong ' + m + ' phút). Xem cả mục Thư rác.'; }, setPw: 'Đặt mật khẩu mới',
    rcNew: 'Tạo mã khôi phục mới', rcNewLead: 'Làm mất mã khôi phục? Tạo mã mới: mã cũ sẽ không dùng được nữa.', sureRc: 'Tạo mã khôi phục mới? Mã cũ sẽ không dùng được nữa.', rcCopy: 'Sao chép mã', rcSave: 'Tải về máy', rcDone: 'Tôi đã lưu mã', copied: 'Đã sao chép',
    hello: 'Xin chào', classes: 'Lớp của tôi', noClass: 'Thầy cô chưa có lớp nào. Tạo lớp đầu tiên ở dưới.', newClass: 'Tạo lớp mới', className: 'Tên lớp (ví dụ: 10A1)', grade: 'Khối lớp', namesL: 'Danh sách học sinh, mỗi dòng một em, theo thứ tự trong sổ', namesPh: 'Nguyễn Văn An\nTrần Thị Bình\nLê Minh Châu', create: 'Tạo lớp',
    rosterH: 'Danh sách học sinh', ways2: { list: ['Nhập danh sách ngay', 'Dán tên từ sổ điểm hoặc Excel, mỗi dòng một em. Mỗi em có sẵn mã cá nhân để in phát trên lớp.'], self: ['Để học sinh tự nhập tên', 'Không cần nhập gì bây giờ. Lần đầu vào làm bài, mỗi em tự gõ họ tên và nhận mã cá nhân. Thầy cô xem lại và sửa tên sau.'] },
    selfJoinL: 'Cho em chưa có tên trong danh sách tự nhập tên khi vào làm bài', selfJoinHint: 'Tên em tự nhập có dấu “tự thêm” để thầy cô kiểm tra. Khi danh sách đã đủ, bỏ chọn ô này.',
    selfBadge: 'tự thêm', okName: 'Tên đúng', stuSelf: 'các em tự nhập tên',
    emptyRoster: 'Lớp chưa có em nào. Khi thầy cô giao bài, các em mở đường dẫn, tự gõ họ tên và nhận mã cá nhân; tên các em sẽ hiện dần ở đây.', emptyRosterOff: 'Lớp chưa có em nào. Thêm danh sách ở dưới, hoặc bật ô cho các em tự nhập tên.',
    showPw: 'Hiện mật khẩu', hidePw: 'Ẩn mật khẩu', msgSelf: 'Bạn nào chưa có tên trong danh sách: bấm “Nhập họ tên của bạn”, gõ họ tên đầy đủ có dấu, rồi ghi lại mã cá nhân trang cho để dùng cho các bài sau.',
    stu: 'học sinh', hws: 'bài đã giao', back: '← Lớp của tôi', backClass: '← Về lớp', tabHw: 'Bài đã giao', tabStu: 'Học sinh và mã cá nhân',
    newHw: '+ Giao bài mới', noHw: 'Lớp này chưa có bài nào.', code: 'Mã bài', st: { soon: 'Sắp mở', open: 'Đang mở', closed: 'Đã đóng' }, doneOf: function (a, b) { return a + '/' + b + ' em đã nộp'; },
    no: 'STT', sname: 'Họ và tên', pin: 'Mã cá nhân', act: '', newPin: 'Đổi mã', remove: 'Xóa khỏi lớp', rename: 'Sửa tên', addStu: 'Thêm học sinh (mỗi dòng một em)', add: 'Thêm vào lớp', printSlips: '🖨 In phiếu mã cá nhân', delClass: 'Xóa lớp này',
    sureRemove: function (n) { return 'Xóa ' + n + ' khỏi lớp? Bài đã làm của em vẫn giữ trong các bài cũ.'; }, sureNewPin: function (n) { return 'Đổi mã cá nhân của ' + n + '? Mã cũ sẽ không dùng được nữa.'; }, askName: 'Tên mới:',
    sureDelClass: function (n) { return 'Xóa lớp ' + n + ' cùng toàn bộ bài đã giao và bài làm của học sinh? Không thể hoàn tác.'; },
    slipHead: 'Lemonmath · Bài tập Toán', slipGo: 'Vào trang', slipPin: 'Mã cá nhân', slipNote: 'Giữ kín mã này, không đưa cho bạn khác.',
    pinNote: 'Mỗi em có một mã cá nhân 4 chữ số. Khi làm bài, em chọn tên mình rồi nhập mã, nên bạn khác không làm thay được. Thầy cô in phiếu và phát cho từng em (hoặc nhắn riêng cho phụ huynh).',
    steps: ['Loại bài', 'Câu hỏi', 'Thời gian', 'Tùy chọn'],
    kindShort: { home: 'Để luyện tập. Khung giờ rộng, nộp xong xem lời giải ngay, được luyện lại.', test: 'Để đánh giá. Cả lớp làm cùng giờ, thời gian chặt, chỉ làm một lần.', free: 'Không hạn nộp gấp, không hiện điểm từng em.' },
    tTonight: '20:00 tối nay', tTomorrow: '20:00 tối mai', tNow: 'Ngay bây giờ', tl: ['Mở bài', 'Hết giờ vào', 'Bài đóng'],
    tlNote: function (l, d) { return 'Em nào vào trước ' + l + ' đều có đủ ' + d + ' phút.'; },
    durL: 'Giới hạn thời gian mỗi em (phút)', durPh: 'Không giới hạn', pinL: 'Yêu cầu mã cá nhân (để không ai làm thay)', shufL: 'Trộn thứ tự câu và phương án cho từng em',
    trackAwayL: 'Nhắc học sinh khi quay lại bài và ghi số lần rời trang',
    keyL: 'Cho xem lời giải', keyO: { submit: 'Ngay khi nộp bài', close: 'Sau khi bài đóng' },
    testFixed: ['Yêu cầu mã cá nhân', 'Trộn câu và phương án', 'Mỗi em làm một lần', 'Đáp án hiện sau khi bài đóng', 'Ghi lại số lần rời trang'], testFixedH: 'Bài kiểm tra luôn:',
    giveHw: 'Giao bài tập', giveTest: 'Giao bài kiểm tra', maxN: function (n) { return 'có ' + n; },
    hwTitle: 'Giao bài mới', hwName: 'Tên bài', hwNameV: function (d) { return 'Bài tập ngày ' + d; }, testNameV: function (d) { return 'Kiểm tra ngày ' + d; }, bank: 'Lấy câu hỏi từ', pickBank: 'Chọn…', lessons: 'Chọn bài học', all: 'Chọn tất cả', none: 'Bỏ chọn', count: 'Số câu', mc: 'Nhiều lựa chọn', tf: 'Đúng sai', sa: 'Trả lời ngắn', have: 'có',
    shuffleL: 'Trộn thứ tự câu và phương án cho từng em (giảm chép bài của nhau)', mode: 'Loại bài', modes: { home: 'Bài tập về nhà', test: 'Bài kiểm tra', class2: 'Luyện tập buổi 2 tại lớp', free: 'Luyện tập tự nguyện cùng bố mẹ' },
    kindDesc: { home: 'Để luyện tập, củng cố. Khung giờ rộng, các em làm lúc nào tiện; nộp xong xem ngay lời giải và được luyện lại (không tính điểm). Bảng theo dõi chú ý ai chưa làm và câu cả lớp hay sai.', test: 'Để đánh giá. Cả lớp làm cùng giờ, thời gian ngắn và chặt; luôn có mã cá nhân, trộn câu; chỉ làm một lần, đáp án hiện sau khi bài đóng; ghi lại số lần rời trang. Bảng theo dõi chú ý điểm và phổ điểm.', free: 'Không hạn nộp gấp, không hiện điểm từng em.' },
    freeNote: 'Lớp 1 đến lớp 5 học 2 buổi/ngày không giao bài tập về nhà, nên Lemonmath chỉ có hình thức tự nguyện: không hạn nộp gấp, bảng theo dõi không hiện điểm từng em.',
    when: 'Thời gian', from: 'Mở lúc', to: 'Hạn nộp', presets: ['Đến 21:00 tối nay', 'Đến 21:00 tối mai', 'Đến hết Chủ nhật', 'Mở một tuần'],
    tPresets: ['20:00 tối (gần nhất)', 'Ngay bây giờ (trên lớp)'], tStart: 'Bắt đầu lúc', tDur: 'Thời gian làm bài (phút)', tLate: 'Cho vào muộn tối đa (phút)',
    tCloses: function (c, l, d) { return 'Bài tự đóng lúc ' + c + '. Em nào bắt đầu trước ' + l + ' đều có đủ ' + d + ' phút; sau ' + l + ' không vào được nữa.'; },
    estShort: ' Thời gian làm bài ngắn hơn số phút ước tính.', lastStart: function (t) { return 'vào muộn nhất ' + t; }, durOpt: 'Giới hạn thời gian cho mỗi em (không bắt buộc)',
    dur: 'Mỗi em được làm tối đa (phút, để 0 nếu không giới hạn)', needPin: 'Yêu cầu mã cá nhân (nên bật với bài kiểm tra)', keyWhen: 'Học sinh xem đáp án và lời giải', keyOpts: { close: 'sau khi bài đóng (nên chọn với bài kiểm tra)', submit: 'ngay khi em nộp bài (hợp với bài luyện tập)' },
    est: function (m) { return 'Ước tính khoảng ' + m + ' phút làm bài.'; }, estLong: ' Hơi dài cho một buổi tối: nghiên cứu cho thấy bài về nhà ngắn, đều đặn hiệu quả hơn bài dài.', estWin: ' Khung giờ ngắn hơn thời gian ước tính.',
    give: 'Giao bài', needLesson: 'Thầy cô chọn ít nhất một bài học.', needCount: 'Thầy cô nhập số câu cho ít nhất một phần.', loadErr: 'Chưa tải được ngân hàng câu hỏi. Thầy cô kiểm tra mạng rồi thử lại.',
    shareH: 'Gửi bài cho học sinh', setThanks: 'Cảm ơn thầy cô đã dành thời gian soạn bài cho các em.', shareLead: 'Học sinh mở đường dẫn, chọn tên và nhập mã cá nhân. Hoặc vào trang làm bài rồi gõ mã bài.', link: 'Đường dẫn', copyLink: 'Sao chép đường dẫn', zalo: 'Tin nhắn mẫu để dán vào nhóm Zalo lớp', copyMsg: 'Sao chép tin nhắn', scan: 'Quét mã để mở trang làm bài, rồi gõ mã bài',
    msg: function (a, link, cls, t1, t2, tl) {
      if (a.mode === 'test') return '📝 Bài kiểm tra: ' + a.title + ' (lớp ' + cls + ')\nBắt đầu lúc ' + t1 + ', làm trong ' + a.duration_min + ' phút. Vào muộn nhất lúc ' + tl + ', sau đó trang không cho vào nữa.\nCác con mở đường dẫn: ' + link + '\nChọn đúng tên mình, nhập mã cá nhân 4 số cô đã phát, rồi bấm Bắt đầu. Đồng hồ chạy từ lúc bấm và không dừng lại khi thoát ra.\nMã bài: ' + a.code + '\nNhờ bố mẹ giúp con có chỗ ngồi yên tĩnh đúng giờ này. Cảm ơn các bố mẹ!';
      return '📚 ' + a.title + ' (lớp ' + cls + ')\nThời gian: từ ' + t1 + ' đến ' + t2 + (a.duration_min ? ', mỗi em làm tối đa ' + a.duration_min + ' phút' : '') + '.\nCác con mở đường dẫn: ' + link + '\nChọn đúng tên mình' + (a.require_pin ? ', nhập mã cá nhân 4 số' : '') + ', rồi làm bài. Nhớ ghi lời giải vào vở nhé!\nMã bài: ' + a.code + '\nNhờ bố mẹ nhắc con làm đúng giờ và khen con khi con cố gắng. Cảm ơn các bố mẹ!'; },
    board: 'Kết quả', refresh: 'Làm mới', closeNow: 'Đóng bài ngay', sureClose: 'Đóng bài ngay bây giờ? Em nào đang làm sẽ được tự nộp với các câu đã làm.', extend: 'Gia hạn', ext: ['+15 phút', '+1 giờ', '+1 ngày'], extT: ['+5 phút', '+15 phút'], extH: ['+1 giờ', '+1 ngày'], adjust: 'Gia hạn hoặc đóng sớm', perStu: function (m) { return 'mỗi em ' + m + ' phút'; }, perMax: function (m) { return 'mỗi em tối đa ' + m + ' phút'; }, due: 'Hạn nộp', opens: 'Mở', qrH: 'Mã QR để chiếu lên bảng', delHwH: 'Xóa bài này', reshare: 'Gửi cho học sinh', delHw: 'Xóa bài', sureDelHw: 'Xóa bài này cùng bài làm của học sinh? Không thể hoàn tác.',
    editBtn: '✏️ Sửa bài', editH: 'Sửa bài', backHw: '← Về bài', edInfo: 'Thông tin bài', edWhen: 'Lịch làm bài', edOpt: 'Tùy chọn', edSave: 'Lưu thay đổi', edCancel: 'Hủy',
    edFree: 'Chưa em nào bắt đầu làm, nên thầy cô sửa được mọi mục dưới đây.',
    edStartedT: function (n) { return 'Đã có ' + n + ' em bắt đầu làm. Để công bằng với các em: giờ bắt đầu giữ nguyên; thời gian làm bài và thời gian cho vào muộn chỉ được tăng, không giảm. Muốn dừng sớm, dùng “Đóng bài ngay” ở trang bài.'; },
    edStartedH: function (n) { return 'Đã có ' + n + ' em bắt đầu làm, nên giờ mở giữ nguyên; giới hạn phút mỗi em chỉ được tăng hoặc bỏ hẳn. Hạn nộp vẫn đổi được.'; },
    edFrozen: 'Bài kiểm tra đã đóng và các em đã làm đã xem được đáp án, nên chỉ sửa được tên bài. Muốn cho làm lại, thầy cô giao một bài kiểm tra mới.',
    edReopen: 'Bài đã đóng. Đặt hạn nộp mới (sau bây giờ) để mở lại cho các em chưa làm.', edReopenKey: ' Lưu ý: các em đã nộp đã xem được đáp án.',
    edKeep: 'Câu hỏi và loại bài giữ nguyên sau khi giao, để điểm của các em đã làm vẫn đúng. Muốn đổi câu hỏi: giao bài mới, rồi xóa bài này.',
    edLocked: 'Đã có em bắt đầu làm, giữ nguyên.', edAtLeast: function (m) { return 'Không ít hơn ' + m + ' phút.'; }, edNoNewLimit: 'Đã có em bắt đầu làm, không thêm giới hạn được.',
    edAwayLocked: 'Chỉ bật được khi chưa em nào bắt đầu (các em cần được báo trước).',
    edNone: 'Chưa có gì thay đổi.', edSaved: '✓ Đã lưu thay đổi.', edResend: 'Giờ làm bài đã đổi: thầy cô sao chép tin nhắn mới dưới đây và gửi lại vào nhóm Zalo để các em và bố mẹ biết.',
    copyScores: 'Chép bảng điểm', csv: 'Tải CSV', toSc: 'Viết nhận xét gửi phụ huynh →', status: 'Trạng thái', score: 'Điểm', time: 'Thời gian', q: 'Câu',
    s: { none: 'Chưa vào', work: 'Đang làm', done: 'Đã nộp', auto: 'Tự nộp khi hết giờ', late: 'Nộp muộn (mất mạng)', locked: 'Khóa (sai mã nhiều lần)' },
    reset: 'Cho làm lại', unlock: 'Mở khóa', sureReset: function (n) { return 'Xóa bài làm của ' + n + ' để em làm lại từ đầu?'; },
    sum: { range: 'Thấp nhất – cao nhất', todo: 'Chưa làm', n: 'Đã nộp', mean: 'Điểm trung bình', med: 'Trung vị', pass: 'Từ 5 trở lên', good: 'Từ 8 trở lên', work: 'Đang làm', none: 'Chưa vào', hi: 'Cao nhất', lo: 'Thấp nhất', rate: 'Tỉ lệ đã làm' },
    focus: { home: 'Bài tập về nhà để luyện tập: bảng chú ý ai đã làm, ai chưa, và những câu cả lớp hay sai để chữa ở tiết sau.', test: 'Bài kiểm tra để đánh giá: bảng chú ý điểm từng em, phổ điểm, và số lần rời trang trong lúc làm.', free: 'Luyện tập tự nguyện: bảng chỉ cho biết em nào đã luyện.' },
    away: 'Rời trang', awayTip: 'Số lần em rời khỏi trang (mở ứng dụng khác, chuyển thẻ, tải lại) trong lúc làm. Học sinh được báo trước điều này. Một hai lần có thể do điện thoại; nhiều lần thì thầy cô nên hỏi lại em.',
    dist: 'Phổ điểm', bands: ['Dưới 5', 'Từ 5 đến dưới 6,5', 'Từ 6,5 đến dưới 8', 'Từ 8 trở lên'],
    remindH: 'Nhắc các em chưa làm', remindLead: 'Các em dưới đây chưa nộp. Thầy cô có thể nhắn riêng phụ huynh, hoặc gửi lời nhắc chung (không nêu tên) vào nhóm lớp.', remindCopy: 'Chép lời nhắc chung',
    remindMsg: function (a, n, t2, link) { return '⏰ Còn ' + n + ' bạn chưa làm bài "' + a.title + '". Hạn nộp: ' + t2 + '.\nCác con mở ' + link + ' và làm bài nhé. Nhờ bố mẹ nhắc con. Cảm ơn các bố mẹ!'; },
    legend: '<span><i class="ok">✓</i> đúng</span><span><i class="half">½</i> đúng một phần</span><span><i class="no">✗</i> sai</span><span><i class="no">·</i> bỏ trống</span><span><i class="on"></i> đang làm, đã trả lời</span>', legendFree: '<span><i class="on"></i> đã luyện câu này</span>',
    fix: '3 câu nên chữa đầu giờ', fixWait: 'Khi có từ 3 em nộp bài, phần này sẽ cho biết câu nào cả lớp hay sai nhất để chữa.', nPick: function (k) { return k + ' em chọn'; },
    nowLine: function (w, z, t) { return 'Đang làm: ' + w + (t ? ' · Chưa vào: ' + z : ''); }, fixLead: 'Những câu cả lớp làm đúng ít nhất, kèm phương án sai được chọn nhiều nhất (thường là chỗ hiểu nhầm cần gỡ).', right: '% đúng', chose: 'Các em chọn', perQ: 'Tỉ lệ đúng từng câu', topic: 'Chủ đề',
    freeHide: 'Hình thức tự nguyện: bảng chỉ hiện em nào đã luyện tập, không hiện điểm từng em.', waitOpen: 'Bài chưa mở. Bảng sẽ có số liệu khi học sinh bắt đầu làm.', mins: 'phút',
    delAcc: 'Xóa tài khoản', delAccLead: 'Xóa tài khoản sẽ xóa luôn mọi lớp, danh sách học sinh, bài đã giao và bài làm. Gõ email của thầy cô để xác nhận.', delAccGo: 'Xóa vĩnh viễn', sureDelAcc: 'Thầy cô chắc chắn muốn xóa tài khoản?',
    gName: function (n) { return 'Lớp ' + n; }, loading: 'Đang tải…',
    teachingTools: 'Xem công cụ soạn đề và tổ chức làm bài trực tiếp →',
    // the test as a PDF (assets/paper.js)
    paperH: '📄 Đề bài đã giao', paperShow: '📄 Xem đề (PDF)', paperHide: 'Ẩn đề', paperLead: 'Đề và đáp án đúng như file PDF. Thầy cô đọc lại một lượt, tải PDF để lưu hoặc in cho em nào cần làm trên giấy.',
    paperShuf: ' Số câu ở đây trùng với số câu trên bảng kết quả; khi làm bài, mỗi em nhận câu và phương án A, B, C, D theo thứ tự trộn riêng.',
    parts: ['PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn', 'PHẦN II. Câu trắc nghiệm đúng sai', 'PHẦN III. Câu trắc nghiệm trả lời ngắn'], partNote: ['Mỗi câu hỏi chỉ chọn một phương án.', 'Trong mỗi ý a), b), c), d) ở mỗi câu, chọn đúng hoặc sai.', 'Viết đáp số vào chỗ trống.'],
    pName: 'Họ và tên', tT: 'Đúng', tF: 'Sai', ansF: 'Đáp số', nQ: function (n) { return n + ' câu'; }, minsT: function (m) { return 'Thời gian làm bài: ' + m + ' phút'; },
    keyH: 'ĐÁP ÁN VÀ LỜI GIẢI', keyLbl: 'Đáp án', exH: 'Lời giải từng câu', ansIs: 'Đáp án', mxLine: 'Mức độ', lvN: { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' }
  } : {
    login: 'Log in', signup: 'Create a teacher account', forgot: 'Forgot password', logout: 'Log out', account: 'Account',
    googleLogin: 'Sign in with Google', googleSignup: 'Sign up with Google', orEmail: 'Or use email',
    googleErrors: {
      google_failed: 'Google sign-in could not be completed. Please try again.',
      google_off: 'Google sign-in is currently unavailable. Please try again later.',
      google_missing: 'This Google account has no teacher account yet. Choose Create account to sign up.',
      google_email_taken: 'This email already has a teacher account. Sign in using the method you used to register.',
      google_email_unverified: 'Choose a Google account with a verified email address.',
      google_only: 'Sign in with the Google account you used to register.'
    },
    email: 'Email', pw: 'Password', pw2: 'Password again', pwNew: 'New password', name: 'Display name', nameHint: 'Students and parents will see it. For example: Ms Lan Nguyen', pwHint: 'At least 8 characters', newAcc: 'Create an account', forgotQ: 'Forgot your password?', backLogin: '← Back to log in', resetH: 'Reset your password', school: 'School (optional)', rc: 'Recovery code (12 characters)',
    agree: 'I am a teacher. I agree that Lemonmath keeps my class list, the personal codes and my students’ answers to mark the work and report to me. Answers are deleted 30 days after an assignment closes. Report scores and submission statuses are kept through the next calendar year after the due date. I can delete a class or the account at any time and will let my students and their parents know. I have read and agree to the <a href="/teacher-terms/" target="_blank" rel="noopener">Terms for teachers</a> and the <a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a>.',
    consentH: 'Our terms have been updated', consentLead: 'Lemonmath has updated its Terms for teachers and Privacy policy (version of 19 December 2026) to cover photos of written work that students hand in and teachers’ own papers. Please read them and tick the box to keep using My classes. If you do not agree, you can download your data and then delete the account under Account.', consentGo: 'Agree and continue',
    namesHint: 'Names only (or the name they go by). No dates of birth, phone numbers, emails or addresses. On the homework page, people with the code see only short names such as “12. N. V. An”; full names are for you alone.',
    privName: function (n) { return 'The line “' + n + '” contains a phone number, date of birth, email or web address. Please leave just the name and try again.'; },
    exportH: 'Download my data', exportLead: 'A JSON file with your account details, classes, class lists, assignments, students’ work and the scores still kept. Store it safely: it contains students’ names.', exportGo: 'Download data (JSON)',
    idleNote: 'An account not used for 2 years is deleted with all its classes and work. Lemonmath emails you 30 days before; signing in once keeps the account.',
    tooManyQ: function (n) { return 'An assignment holds at most 80 questions (' + n + ' chosen). Please choose fewer.'; }, needAgree: 'Please tick the agreement box above.', short: 'The password needs at least 8 characters.', mismatch: 'The two passwords are not the same.', fill: 'Please fill in every box.',
    linkLead: 'Enter the email address you use. Lemonmath sends a link to it to create your account, so nobody else can open an account with your address.', sendLink: 'Email me a sign-up link', resendLink: 'Send the link again',
    sentLink: function (e, m) { return 'Lemonmath has just sent a mail to ' + e + '. Open “Your link to create a Lemonmath teacher account” and press the link in it to create your account. The link works for ' + m + ' minutes. No mail after a few minutes? Check the spam or promotions folder.'; },
    linkH: 'Create a teacher account', linkFor: 'Account email', linkLeft: function (m) { return 'This link works for about ' + m + ' more minutes.'; },
    linkBad: 'This sign-up link has expired or has been used. Enter your email again for a new link.', newLink: 'Get a new link',
    gNeed: 'To sign up with Google, fill in your display name, tick the agreement box below, then press Sign up with Google again.',
    errs2: { bad_link: 'This sign-up link has expired or has been used. Enter your email again for a new link.', need_link: 'Please open the link in your email to create the account.', mail_busy: 'Lemonmath has sent many mails today. Please try again in a few hours.', too_many: 'Many requests came from this network today. Please try again tomorrow.' },
    errs: { bad_login: 'Email or password is not right.', bad_recovery: 'Email or recovery code is not right.', email_taken: 'This email already has an account. Choose Log in and use the method you registered with.', bad_email: 'That email does not look right.', locked: 'Too many wrong tries, so the account is locked for 15 minutes. Please try later.', offline: 'Could not reach the server. Check your connection and try again.', too_many_today: 'You have set many assignments today. Please try tomorrow.', bad_time: 'The closing time must be after the opening time.', need_duration: 'A test needs a time limit (minutes).', bad_code: 'The code is not right or has expired.', email_off: 'Email is not switched on yet. Please use your recovery code.', past: 'The closing time has already passed.', too_long: 'An assignment can stay open for at most 60 days.', no_students: 'The class list is empty.', too_many_students: 'A class can have at most 80 students.', too_many_classes: 'An account can have at most 40 classes.', started: 'A student has already started, so this cannot change.', started_shorter: 'A student has already started: time can be extended, not cut. To stop early, use “Close now”.', test_closed: 'The test has closed and students have taken it, so it cannot reopen (the answers are out). Please set a new test.', server: 'The server hit an error. Please try again in a few minutes.' },
    rcTitle: 'Your recovery code', rcLead: 'Write this code down and keep it somewhere safe (a notebook, a note on your phone). If you forget your password, it lets you set a new one. It is shown on screen only once.', rcMailed: 'It has also been sent to your sign-up email (check the spam folder if you cannot see it).',
    viaMail: 'Get a code by email', viaRc: 'Use my recovery code', sendCode: 'Email me a code', code6: '6-digit code from the email', sentCode: function (m) { return 'If this email has a password account, Lemonmath has just sent a 6-digit code (it works for ' + m + ' minutes). Check the spam folder too.'; }, setPw: 'Set the new password',
    rcNew: 'Make a new recovery code', rcNewLead: 'Lost your recovery code? Make a new one; the old one will stop working.', sureRc: 'Make a new recovery code? The old one will stop working.', rcCopy: 'Copy the code', rcSave: 'Save to this device', rcDone: 'I have saved the code', copied: 'Copied',
    hello: 'Hello', classes: 'My classes', noClass: 'You have no classes yet. Create the first one below.', newClass: 'Create a class', className: 'Class name (e.g. 10A1)', grade: 'Grade', namesL: 'Students, one per line, in register order', rosterH: 'Student list', ways2: { list: ['Enter the list now', 'Paste names from your register or a spreadsheet, one per line. Each student gets a personal code you can print and hand out.'], self: ['Let students type their names', 'Nothing to enter now. The first time they open an assignment, each student types their full name and gets a personal code. You can check and fix names later.'] },
    selfJoinL: 'Let students who are not on the list type their name when they open an assignment', selfJoinHint: 'Names typed by students are marked “added” so you can check them. Untick this once the list is complete.',
    selfBadge: 'added', okName: 'Name is right', stuSelf: 'students type their names',
    emptyRoster: 'No students yet. When you set an assignment, students open the link, type their full name and get a personal code; their names will appear here.', emptyRosterOff: 'No students yet. Add a list below, or tick the box to let students type their names.',
    showPw: 'Show password', hidePw: 'Hide password', msgSelf: 'If your name is not on the list: press “Type your name”, enter your full name, and write down the personal code you are given for next time.', namesPh: 'Anna Nguyen\nBinh Tran\nChau Le', create: 'Create the class',
    stu: 'students', hws: 'assignments', back: '← My classes', backClass: '← Back to the class', tabHw: 'Assignments', tabStu: 'Students and personal codes',
    newHw: '+ New assignment', noHw: 'No assignments for this class yet.', code: 'Code', st: { soon: 'Opens soon', open: 'Open', closed: 'Closed' }, doneOf: function (a, b) { return a + '/' + b + ' handed in'; },
    no: 'No.', sname: 'Name', pin: 'Personal code', act: '', newPin: 'New code', remove: 'Remove', rename: 'Rename', addStu: 'Add students (one per line)', add: 'Add to the class', printSlips: '🖨 Print personal code slips', delClass: 'Delete this class',
    sureRemove: function (n) { return 'Remove ' + n + ' from the class? Their work in earlier assignments is kept.'; }, sureNewPin: function (n) { return 'Give ' + n + ' a new personal code? The old one will stop working.'; }, askName: 'New name:',
    sureDelClass: function (n) { return 'Delete class ' + n + ' with all its assignments and the students’ work? This cannot be undone.'; },
    slipHead: 'Lemonmath · Maths assignments', slipGo: 'Go to', slipPin: 'Personal code', slipNote: 'Keep this code to yourself.',
    pinNote: 'Each student has a 4-digit personal code. To start an assignment they choose their name and type the code, so nobody else can do it for them. Print the slips and hand them out (or message them to parents).',
    steps: ['Kind', 'Questions', 'Time', 'Options'],
    kindShort: { home: 'For practice. A wide window, explanations straight after handing in, practise again.', test: 'For assessment. Everyone at the same time, a strict limit, one attempt.', free: 'No tight deadline, no individual scores shown.' },
    tTonight: '20:00 tonight', tTomorrow: '20:00 tomorrow', tNow: 'Right now', tl: ['Opens', 'Last start', 'Closes'],
    tlNote: function (l, d) { return 'Anyone who starts before ' + l + ' gets the full ' + d + ' minutes.'; },
    durL: 'Time limit per student (minutes)', durPh: 'No limit', pinL: 'Require the personal code (so nobody does it for them)', shufL: 'Shuffle questions and options for each student',
    trackAwayL: 'Remind students when they return and record how often they leave the page',
    keyL: 'Show explanations', keyO: { submit: 'As soon as they hand in', close: 'After it closes' },
    testFixed: ['Personal code required', 'Questions and options shuffled', 'One attempt each', 'Answers after it closes', 'Page-leaving counted'], testFixedH: 'A test always has:',
    giveHw: 'Set the homework', giveTest: 'Set the test', maxN: function (n) { return n + ' available'; },
    hwTitle: 'New assignment', hwName: 'Title', hwNameV: function (d) { return 'Homework for ' + d; }, testNameV: function (d) { return 'Test for ' + d; }, bank: 'Questions from', pickBank: 'Choose…', lessons: 'Choose lessons', all: 'Select all', none: 'Clear', count: 'Number of questions', mc: 'Multiple choice', tf: 'True or false', sa: 'Short answer', have: 'available',
    shuffleL: 'Shuffle the questions and options for each student (makes copying harder)', mode: 'Kind', modes: { home: 'Homework', test: 'Test', class2: 'Practice in class', free: 'Optional practice with parents' },
    kindDesc: { home: 'For practice. A wide window, students work when it suits them; after handing in they see the explanations at once and can practise again (not scored). The board shows who has not done it and what the class missed most.', test: 'For assessment. The whole class at the same time, with a short, strict time limit; personal code and shuffling always on; one attempt, answers only after it closes; page-leaving is counted. The board shows scores and their spread.', free: 'No tight deadline, no individual scores shown.' },
    freeNote: 'For grades 1 to 5 Lemonmath offers optional practice only: no tight deadline, and the board does not show each child’s score.',
    when: 'When', from: 'Opens', to: 'Due', presets: ['Until 21:00 tonight', 'Until 21:00 tomorrow', 'Until the end of Sunday', 'Open for a week'],
    tPresets: ['20:00 (the next one)', 'Right now (in class)'], tStart: 'Starts', tDur: 'Time allowed (minutes)', tLate: 'Late start allowed (minutes)',
    tCloses: function (c, l, d) { return 'Closes by itself at ' + c + '. Anyone who starts before ' + l + ' gets the full ' + d + ' minutes; after ' + l + ' nobody can start.'; },
    estShort: ' The time allowed is shorter than the estimate.', lastStart: function (t) { return 'last start ' + t; }, durOpt: 'Time limit per student (optional)',
    dur: 'Minutes per student (0 = no limit)', needPin: 'Require the personal code (recommended for tests)', keyWhen: 'Students see answers and explanations', keyOpts: { close: 'after the assignment closes (best for tests)', submit: 'as soon as they hand in (good for practice)' },
    est: function (m) { return 'About ' + m + ' minutes of work.'; }, estLong: ' Rather long for one evening: short, regular homework works better than long homework.', estWin: ' The window is shorter than the estimated time.',
    give: 'Set the assignment', needLesson: 'Please choose at least one lesson.', needCount: 'Enter a number of questions for at least one part.', loadErr: 'The question bank could not be loaded. Check your connection and try again.',
    shareH: 'Send it to your students', setThanks: 'Thank you for taking the time to prepare this for your students.', shareLead: 'Students open the link, choose their name and type their personal code. Or they open the homework page and type the code.', link: 'Link', copyLink: 'Copy the link', zalo: 'A message to paste into the class group', copyMsg: 'Copy the message', scan: 'Scan to open the homework page, then type the code',
    msg: function (a, link, cls, t1, t2, tl) {
      if (a.mode === 'test') return '📝 Test: ' + a.title + ' (class ' + cls + ')\nStarts at ' + t1 + ', ' + a.duration_min + ' minutes. Start by ' + tl + ' at the latest; after that the page will not let you in.\nOpen: ' + link + '\nChoose your name, type your 4-digit personal code, then press Start. The clock runs from then and does not stop if you leave the page.\nCode: ' + a.code + '\nParents, please help your child find a quiet place at this time. Thank you!';
      return '📚 ' + a.title + ' (class ' + cls + ')\nWhen: ' + t1 + ' to ' + t2 + (a.duration_min ? ', up to ' + a.duration_min + ' minutes each' : '') + '.\nOpen: ' + link + '\nChoose your name' + (a.require_pin ? ', type your 4-digit personal code' : '') + ', then start. Remember to write your working in your book!\nCode: ' + a.code + '\nParents, please remind your child of the time and praise the effort. Thank you!'; },
    board: 'Results', refresh: 'Refresh', closeNow: 'Close now', sureClose: 'Close the assignment now? Students still working are handed in with what they have.', extend: 'Extend', ext: ['+15 min', '+1 hour', '+1 day'], extT: ['+5 min', '+15 min'], extH: ['+1 hour', '+1 day'], adjust: 'Extend or close early', perStu: function (m) { return m + ' minutes each'; }, perMax: function (m) { return 'up to ' + m + ' minutes each'; }, due: 'Due', opens: 'Opens', qrH: 'QR code for the projector', delHwH: 'Delete this assignment', reshare: 'Send to students', delHw: 'Delete', sureDelHw: 'Delete this assignment and the students’ work? This cannot be undone.',
    editBtn: '✏️ Edit', editH: 'Edit assignment', backHw: '← Back to the assignment', edInfo: 'Details', edWhen: 'Timetable', edOpt: 'Options', edSave: 'Save changes', edCancel: 'Cancel',
    edFree: 'Nobody has started yet, so you can change everything below.',
    edStartedT: function (n) { return (n === 1 ? '1 student has' : n + ' students have') + ' started. To be fair to them, the start time stays as it is, and the time allowed and the late window can grow but not shrink. To stop early, use “Close now” on the assignment page.'; },
    edStartedH: function (n) { return (n === 1 ? '1 student has' : n + ' students have') + ' started, so the opening time stays as it is, and the limit per student can only grow or be removed. The due time can still change.'; },
    edFrozen: 'The test has closed and the students who took it have seen the answers, so only the title can change. To let them sit it again, set a new test.',
    edReopen: 'This assignment has closed. Set a new due time (later than now) to reopen it for students who have not done it.', edReopenKey: ' Note: students who handed in have already seen the answers.',
    edKeep: 'The questions and the kind of assignment stay as they were set, so the marks already given stay right. To change the questions, set a new assignment and delete this one.',
    edLocked: 'A student has started: kept as it is.', edAtLeast: function (m) { return 'At least ' + m + ' minutes.'; }, edNoNewLimit: 'A student has started: no limit can be added now.',
    edAwayLocked: 'Can only be switched on before anyone starts (students must be told first).',
    edNone: 'Nothing has changed.', edSaved: '✓ Changes saved.', edResend: 'The times have changed: copy the new message below and send it to the class group again so students and parents know.',
    copyScores: 'Copy scores', csv: 'Download CSV', toSc: 'Write notes for parents →', status: 'Status', score: 'Score', time: 'Time', q: 'Q',
    s: { none: 'Not started', work: 'Working', done: 'Handed in', auto: 'Handed in when time ran out', late: 'Late (no connection)', locked: 'Locked (wrong code too often)' },
    reset: 'Let them start again', unlock: 'Unlock', sureReset: function (n) { return 'Delete ' + n + '’s work so they can start again?'; },
    sum: { range: 'Lowest – highest', todo: 'Not done', n: 'Handed in', mean: 'Mean', med: 'Median', pass: '5 or above', good: '8 or above', work: 'Working', none: 'Not started', hi: 'Highest', lo: 'Lowest', rate: 'Done' },
    focus: { home: 'Homework is for practice: the board shows who has done it, who has not, and the questions the class missed most, to go over next lesson.', test: 'A test is for assessment: the board shows each score, the spread of scores, and how often each student left the page while working.', free: 'Optional practice: the board shows only who has practised.' },
    away: 'Left page', awayTip: 'How many times the student left the page (another app, another tab, reloading) while working. Students are told about this beforehand. Once or twice can be the phone; many times is worth a quiet word.',
    dist: 'Spread of scores', bands: ['Below 5', '5 to under 6.5', '6.5 to under 8', '8 and above'],
    remindH: 'Remind those who have not done it', remindLead: 'These students have not handed in. You can message their parents, or post a general reminder (no names) in the class group.', remindCopy: 'Copy the general reminder',
    remindMsg: function (a, n, t2, link) { return '⏰ ' + n + ' students still have to do "' + a.title + '". Due: ' + t2 + '.\nOpen ' + link + ' and do it, please. Parents, a reminder would help. Thank you!'; },
    legend: '<span><i class="ok">✓</i> right</span><span><i class="half">½</i> partly right</span><span><i class="no">✗</i> wrong</span><span><i class="no">·</i> blank</span><span><i class="on"></i> still working, answered</span>', legendFree: '<span><i class="on"></i> practised this question</span>',
    fix: '3 questions to go over in class', fixWait: 'Once 3 or more students have handed in, this shows the questions the class missed most.', nPick: function (k) { return k + ' chose it'; },
    nowLine: function (w, z, t) { return 'Working now: ' + w + (t ? ' · Not started: ' + z : ''); }, fixLead: 'The questions the class got right least often, with the wrong option chosen most (usually the misconception to clear up).', right: '% right', chose: 'Chosen', perQ: 'Right answers per question', topic: 'Topic',
    freeHide: 'Optional practice: the board shows who has practised, not each child’s score.', waitOpen: 'Not open yet. The board fills in when students start.', mins: 'min',
    delAcc: 'Delete account', delAccLead: 'Deleting the account deletes every class, class list, assignment and all students’ work. Type your email to confirm.', delAccGo: 'Delete for good', sureDelAcc: 'Are you sure you want to delete the account?',
    gName: function (n) { return 'Grade ' + n; }, loading: 'Loading…',
    teachingTools: 'Explore tools for making and running tests live →',
    paperH: '📄 The test you have set', paperShow: '📄 See the test (PDF)', paperHide: 'Hide the test', paperLead: 'The test and its answers, exactly as in the PDF. Read it through, then download the PDF to keep it or to print it for anyone who works on paper.',
    paperShuf: ' Question numbers here match the results board; each student gets the questions and the options A, B, C, D in their own shuffled order.',
    parts: ['PART I. Multiple choice', 'PART II. True or false', 'PART III. Short answer'], partNote: ['Choose one option for each question.', 'For each statement a), b), c), d), decide whether it is true or false.', 'Write your answer in the space.'],
    pName: 'Name', tT: 'True', tF: 'False', ansF: 'Answer', nQ: function (n) { return n + (n === 1 ? ' question' : ' questions'); }, minsT: function (m) { return 'Time allowed: ' + m + ' minutes'; },
    keyH: 'ANSWERS AND EXPLANATIONS', keyLbl: 'Answers', exH: 'Each question explained', ansIs: 'Answer', mxLine: 'Levels', lvN: { NB: 'Recall', TH: 'Understanding', VD: 'Application', VDC: 'Advanced application' }
  };

  /* ------------------------------------------------------------ session and API */
  var me = null;
  try { me = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  function setMe(x) { me = x; try { if (x) localStorage.setItem(KEY, JSON.stringify(x)); else localStorage.removeItem(KEY); } catch (e) {} }
  function api(method, path, body) {
    var h = {}; if (body) h['Content-Type'] = 'application/json'; if (me && me.token) h.Authorization = 'Bearer ' + me.token;
    return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        j.status = r.status;
        if (r.status === 401 && j.error === 'login') { setMe(null); go('#/'); throw j; }
        // after the caller's own error handling, so the consent screen is what stays on the page
        if (r.status === 428 && j.error === 'need_consent') { if (me && me.teacher) { me.teacher.consent_ok = false; setMe(me); } setTimeout(consentView, 0); throw { error: 'need_consent' }; }
        if (r.status >= 400) throw j;
        return j;
      });
    }, function () { throw { error: 'offline' }; });
  }
  Object.keys(T.errs2).forEach(function (k) { if (!T.errs[k]) T.errs[k] = T.errs2[k]; });
  function errText(e) {
    if (e && e.error === 'need_agree') return T.needAgree;
    if (e && e.error === 'need_consent') return '';
    if (e && e.error === 'private_in_name') return T.privName(e.name || '');
    return (e && (T.errs[e.error] || T.googleErrors[e.error])) || T.errs.server;
  }
  /* the server refuses names carrying phone numbers, dates of birth, e-mail or web addresses (privateBits in api/src/index.js) */
  function privateBits(s) { s = String(s); return s.replace(/\D/g, '').length >= 5 || /@|https?:|www\./i.test(s) || /\d{1,2}\s*[\/.\-]\s*\d{1,2}\s*[\/.\-]\s*\d{2,4}/.test(s); }
  function pwHash(email, pw) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode('lemonmath.com|' + email.trim().toLowerCase()), iterations: 150000, hash: 'SHA-256' }, k, 256);
    }).then(function (b) { return Array.from(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); });
  }
  var fmtDT = function (t, day) {
    try { return new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', day ? { hour: '2-digit', minute: '2-digit', weekday: 'short', day: 'numeric', month: 'numeric' } : { hour: '2-digit', minute: '2-digit' }).format(new Date(t)); } catch (e) { return new Date(t).toLocaleString(); }
  };
  /* every password box gets a small "show" button, so a typo is easy to spot */
  function eyes(root) {
    $$('input[type="password"]:not([data-eye])', root).forEach(function (inp) {
      inp.setAttribute('data-eye', '1');
      var wrap = el('span', 'cr-pwbox'); inp.parentNode.insertBefore(wrap, inp); wrap.appendChild(inp);
      var b = el('button', 'cr-eye'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', T.showPw); b.title = T.showPw; b.textContent = '👁';
      b.addEventListener('click', function () {
        var show = inp.type === 'password'; inp.type = show ? 'text' : 'password';
        b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? T.hidePw : T.showPw); b.title = show ? T.hidePw : T.showPw; b.classList.toggle('on', show);
        inp.focus();
      });
      wrap.appendChild(b);
    });
  }
  if (window.MutationObserver) new MutationObserver(function () { eyes(app); }).observe(app, { childList: true, subtree: true });
  var fmtDay = function (t) {
    try { return new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'numeric' }).format(new Date(t)); } catch (e) { return new Date(t).toDateString(); }
  };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  /* a test's three moments: opens, last start, closes */
  function timeline(open, last, close, d) {
    return '<ol>' + [open, last, close].map(function (t, i) { return '<li><b>' + esc(fmtDT(t)) + '</b><span>' + T.tl[i] + '</span></li>'; }).join('') + '</ol><p>' + esc(fmtDay(open)) + ' · ' + esc(T.tlNote(fmtDT(last), d)) + '</p>';
  }
  function toInput(t) { var x = new Date(t); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()) + 'T' + pad(x.getHours()) + ':' + pad(x.getMinutes()); }
  function fromInput(s) { var t = new Date(s).getTime(); return isNaN(t) ? NaN : t; }
  function at(h, m, addDays) { var x = new Date(); x.setDate(x.getDate() + (addDays || 0)); x.setHours(h, m, 0, 0); return x.getTime(); }
  function stateOf(a, now) { return now < a.open_at ? 'soon' : now < a.close_at ? 'open' : 'closed'; }
  function copyText(t, btn, label) { if (!navigator.clipboard) return; navigator.clipboard.writeText(t).then(function () { btn.textContent = '✓ ' + T.copied; setTimeout(function () { btn.textContent = label; }, 2000); }, function () {}); }
  function msgBox(id) { return '<p class="tool-msg" id="' + id + '" aria-live="polite"></p>'; }
  function busy(btn, on) { if (btn) btn.disabled = on; }

  /* ------------------------------------------------------------ router */
  var timer = 0;
  function go(h) { if (location.hash === h) render(); else location.hash = h; }
  window.addEventListener('hashchange', render);
  function render() {
    clearInterval(timer);
    if (directReport) { studentReportView(); return; }
    var h = location.hash.replace(/^#\/?/, '').split('/'), lead = d.querySelector('.teach .lead');
    if (lead) lead.hidden = h[0] === 'ket-qua' || !!(me && me.token);
    if (h[0] === 'ket-qua') { studentReportView(h[1], h[2]); window.scrollTo(0, 0); return; }
    if (!me || !me.token) {
      if (h[0] === 'khoi-phuc' || h[0] === 'recover') authView('forgot');
      else if ((h[0] === 'dang-ki' || h[0] === 'signup') && h[1]) signupFinishView(h[1]);   // the link mailed to the teacher
      else authView(h[0] === 'dang-ki' || h[0] === 'signup' ? 'signup' : 'login');
      return;
    }
    if (me.teacher && me.teacher.consent_ok === false && h[0] !== 'tai-khoan') { consentView(); window.scrollTo(0, 0); return; }
    var o = ownKit();
    if (o && o.route(h)) { window.scrollTo(0, 0); return; }
    if (h[0] === 'lop' && h[1] && h[2] === 'giao') newHwView(h[1], h[3] === 'de' ? h[4] : '');
    else if (h[0] === 'lop' && h[1]) classView(h[1], h[2] === 'bao-cao' ? 'report' : h[2] === 'hoc-sinh' ? 'stu' : 'hw', Number(h[3]));
    else if (h[0] === 'bai' && h[1] && h[2] === 'sua') editView(h[1]);
    else if (h[0] === 'bai' && h[1]) hwView(h[1], h[2] === 'bao-cao' && /^\d{13}$/.test(h[3]) ? h[3] : '');
    else if (h[0] === 'tai-khoan') accountView();
    else homeView();
    window.scrollTo(0, 0);
  }
  /* the teacher's own papers, marking written answers and follow-up sets live in assets/classroom-own.js */
  var own = null;
  function ownKit() {
    if (own || !window.lmOwn) return own;
    own = window.lmOwn({ vi: vi, $: $, $$: $$, esc: esc, el: el, api: api, app: app, top: top, T: T, safe: safe, drawMath: drawMath, fmt: fmt, fmtDT: fmtDT, at: at, msgBox: msgBox, busy: busy, errText: errText, go: go,
      shuffle: shuffle, BANK: BANK, API: API, token: function () { return me && me.token; }, pts: pts, has: has, MAXP: MAXP, lvOf: lvOf });
    return own;
  }
  function top(extra) {
    return '<div class="cr-top"><span class="cr-me">' + T.hello + ', <b>' + esc(me.teacher.name) + '</b></span><span class="cr-links">' + (extra || '') + '<a href="#/tai-khoan">' + T.account + '</a></span></div>';
  }

  /* ------------------------------------------------------------ 1. log in, sign up, recover */
  var info = null;
  function getInfo() {
    if (info) return Promise.resolve(info);
    return fetch(API + '/v1/info', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('info');
      return r.json();
    }).then(function (j) { info = j; return j; }, function () { return {}; });
  }

  function googleRedirect() { return location.origin + (vi ? '/vi/lop-hoc/' : '/classroom/'); }
  function base64url(bytes) {
    return btoa(String.fromCharCode.apply(null, bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  async function startGoogle(clientId, mode, form, btn) {
    var msg = $('#cr-google-msg', form), signup = mode === 'signup', gx = $('#cr-gx', form);
    if (signup && gx && gx.hidden) { gx.hidden = false; msg.textContent = T.gNeed; $('#cr-name', form).focus(); return; }   // sign-up by link: name and agreement only for Google
    if (signup && !$('#cr-agree', form).checked) { msg.textContent = T.needAgree; $('#cr-agree', form).focus(); return; }
    // only openid + email are asked of Google, so the display name comes from this form
    if (signup && !$('#cr-name', form).value.trim()) { msg.textContent = T.fill; $('#cr-name', form).focus(); return; }
    var submit = $('#cr-go', form);
    busy(btn, true); busy(submit, true); msg.textContent = T.loading;
    try {
      var state = base64url(crypto.getRandomValues(new Uint8Array(32)));
      var verifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
      var pending = { state: state, verifier: verifier, mode: mode, at: Date.now() };
      if (signup) {
        pending.agree = true;
        pending.name = $('#cr-name', form).value;
        pending.school = $('#cr-school', form).value;
      }
      var digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
      if (!form.isConnected) return;
      sessionStorage.setItem(GOOGLE_KEY, JSON.stringify(pending));
      var url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      url.search = new URLSearchParams({ client_id: clientId, redirect_uri: googleRedirect(), response_type: 'code',
        scope: 'openid email', state: state, code_challenge: base64url(new Uint8Array(digest)), code_challenge_method: 'S256', prompt: 'select_account', hl: LANG });
      location.assign(url.href);
    } catch (e) {
      busy(btn, false); busy(submit, false); msg.textContent = T.googleErrors.google_failed;
    }
  }

  function finishGoogle() {
    var url = new URL(location.href), p = url.searchParams;
    if (!p.has('state') || (!p.has('code') && !p.has('error'))) return false;
    var pending;
    try {
      pending = JSON.parse(sessionStorage.getItem(GOOGLE_KEY));
      sessionStorage.removeItem(GOOGLE_KEY);
    } catch (e) {}
    var mode = pending && pending.mode === 'signup' ? 'signup' : 'login';
    var code = p.get('code'), state = p.get('state'), issuer = p.get('iss'), error = p.has('error');
    ['code', 'state', 'iss', 'error', 'error_description', 'error_uri', 'scope', 'authuser', 'hd', 'prompt'].forEach(function (key) { p.delete(key); });
    url.hash = mode === 'signup' ? '#/dang-ki' : '#/';
    history.replaceState(null, '', url.href);
    if (me && me.token) { render(); return true; }
    function showError(e) {
      gFill = { err: errText(e) };
      if (mode === 'signup' && pending.state === state) { gFill.name = pending.name || ''; gFill.school = pending.school || ''; gFill.agree = pending.agree === true; }
      authView(mode);
    }
    if (!pending || pending.state !== state || Date.now() - pending.at > 10 * 60e3 ||
        !code || error || (issuer && issuer !== 'https://accounts.google.com')) {
      showError({ error: 'google_failed' });
      return true;
    }
    app.innerHTML = '<p role="status">' + T.loading + '</p>';
    api('POST', '/v1/auth/google', { code: code, verifier: pending.verifier, mode: mode, lang: LANG,
      agree: pending.agree, name: pending.name, school: pending.school }).then(function (r) {
      setMe({ token: r.token, teacher: r.teacher });
      go('#/');
    }).catch(showError);
    return true;
  }

  /* what a failed Google sign-up leaves on the form when it comes back (the sign-up form may wait for /v1/info) */
  var gFill = null;
  function applyFill(form) {
    var x = gFill; gFill = null;
    if (!x || !form) return;
    if (x.name != null && $('#cr-name', form)) {
      if ($('#cr-gx', form)) $('#cr-gx', form).hidden = false;
      $('#cr-name', form).value = x.name; $('#cr-school', form).value = x.school; $('#cr-agree', form).checked = x.agree;
    }
    if ($('#cr-google-msg', form)) $('#cr-google-msg', form).textContent = x.err;
  }
  function authView(mode, way) {
    var tab = function (m, label, href) { return '<a href="' + href + '" class="cr-tab' + (mode === m ? ' on' : '') + '">' + label + '</a>'; };
    var f = function (id, label, type, extra, hint) { return '<label>' + label + (hint ? '<small class="cr-hint">' + hint + '</small>' : '') + '<input id="' + id + '" type="' + type + '" ' + (extra || '') + '></label>'; };
    var tabs = mode === 'forgot' ? '<p class="cr-back"><a href="#/">' + T.backLogin + '</a></p><h2 class="cr-h">' + T.resetH + '</h2>'
      : '<div class="cr-tabs cr-tabs2" role="tablist">' + tab('login', T.login, '#/') + tab('signup', T.newAcc, '#/dang-ki') + '</div>';
    if (mode === 'forgot' && !way) {
      app.innerHTML = tabs + '<p>' + T.loading + '</p>';
      getInfo().then(function (i) { if (/khoi-phuc|recover/.test(location.hash) && !(me && me.token)) authView('forgot', i.email ? 'mail' : 'rc'); });
      return;
    }
    var ways = mode === 'forgot' && info && info.email ? '<p class="cr-ways">' + ['mail', 'rc'].map(function (w) { return '<button type="button" class="cr-way' + (w === way ? ' on' : '') + '" data-w="' + w + '" aria-pressed="' + (w === way) + '">' + (w === 'mail' ? T.viaMail : T.viaRc) + '</button>'; }).join('') + '</p>' : '';
    if (mode === 'forgot' && way === 'mail') return mailResetView(tabs + ways, f);
    /* With e-mail on, a teacher signs up through a link mailed to the address (or with Google). */
    if (mode === 'signup' && !way) {
      if (!info) {
        app.innerHTML = tabs + '<p>' + T.loading + '</p>';
        getInfo().then(function (i) { if (/dang-ki|signup/.test(location.hash) && !(me && me.token)) authView('signup', i.email ? 'link' : 'form'); });
        return;
      }
      way = info.email ? 'link' : 'form';
    }
    if (mode === 'signup' && way === 'link') return signupStartView(tabs, f);
    app.innerHTML = tabs + ways +
      '<form class="jn-form cr-auth" id="cr-f">' +
      (mode === 'signup' ? f('cr-name', T.name, 'text', 'maxlength="80" autocomplete="name"', T.nameHint) + f('cr-school', T.school, 'text', 'maxlength="120" autocomplete="organization"') : '') +
      (mode !== 'forgot' ? '<div id="cr-google-option" hidden><button type="button" class="cr-google" id="cr-google"><img width="20" height="20" alt="" referrerpolicy="no-referrer">' + (mode === 'signup' ? T.googleSignup : T.googleLogin) + '</button></div>' + msgBox('cr-google-msg') + '<p class="cr-or-email" hidden>' + T.orEmail + '</p>' : '') +
      f('cr-email', T.email, 'email', 'autocomplete="email" maxlength="254"') +
      (mode === 'forgot' ? f('cr-rc', T.rc, 'text', 'autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20"') : '') +
      f('cr-pw', mode === 'forgot' ? T.pwNew : T.pw, 'password', 'autocomplete="' + (mode === 'login' ? 'current-password' : 'new-password') + '" maxlength="200"', mode === 'login' ? '' : T.pwHint) +
      (mode !== 'login' ? f('cr-pw2', T.pw2, 'password', 'autocomplete="new-password" maxlength="200"') : '') +
      (mode === 'signup' ? '<label class="tool-check cr-agree"><input type="checkbox" id="cr-agree"> <span>' + T.agree + '</span></label>' : '') +
      '<button class="btn" type="submit" id="cr-go">' + (mode === 'login' ? T.login : mode === 'signup' ? T.signup : T.setPw) + '</button>' + msgBox('cr-msg') +
      (mode === 'login' ? '<p class="cr-forgot"><a href="#/khoi-phuc">' + T.forgotQ + '</a></p>' : '') + '</form>' +
      (mode === 'login' && SC ? '<p><a href="' + esc(SC) + '#tq-app">' + T.teachingTools + '</a></p>' : '');
    bindWays();
    var form = $('#cr-f');
    if (mode !== 'forgot') getInfo().then(function (i) {
      if (!i.google || !form.isConnected) return;
      var option = $('#cr-google-option', form), btn = $('#cr-google', option);
      if (mode === 'signup') option.before($('.cr-agree', form));
      $('img', btn).src = 'https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg';
      option.hidden = false;
      $('.cr-or-email', form).hidden = false;
      btn.addEventListener('click', function () { startGoogle(i.google, mode, form, btn); });
    });
    applyFill(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('#cr-msg'), btn = $('#cr-go'), email = $('#cr-email').value.trim(), pw = $('#cr-pw').value;
      if (!email || !pw || (mode === 'signup' && !$('#cr-name').value.trim()) || (mode === 'forgot' && !$('#cr-rc').value.trim())) { msg.textContent = T.fill; return; }
      if (mode !== 'login') {
        if (pw.length < 8) { msg.textContent = T.short; return; }
        if (pw !== $('#cr-pw2').value) { msg.textContent = T.mismatch; return; }
      }
      if (mode === 'signup' && !$('#cr-agree').checked) { msg.textContent = T.needAgree; return; }
      var google = $('#cr-google', form);
      busy(btn, true); busy(google, true); msg.textContent = T.loading;
      pwHash(email, pw).then(function (h) {
        if (mode === 'login') return api('POST', '/v1/auth/login', { email: email, pw: h });
        if (mode === 'signup') return api('POST', '/v1/auth/signup', { email: email, pw: h, name: $('#cr-name', form).value, school: $('#cr-school', form).value, lang: LANG, agree: true });
        return api('POST', '/v1/auth/recover', { email: email, pw: h, recovery: $('#cr-rc', form).value });
      }).then(function (r) {
        setMe({ token: r.token, teacher: r.teacher });
        if (r.recovery) recoveryView(r.recovery, r.mailed); else go('#/');
      }).catch(function (er) { busy(btn, false); busy(google, false); msg.textContent = errText(er); });
    });
  }
  /* Sign-up, step 1: Google, or an e-mail address that gets a one-time link (POST /v1/auth/signup-link). */
  function signupStartView(tabs, f) {
    app.innerHTML = tabs + '<form class="jn-form cr-auth" id="cr-f">' +
      '<div id="cr-google-option" hidden><button type="button" class="cr-google" id="cr-google"><img width="20" height="20" alt="" referrerpolicy="no-referrer">' + T.googleSignup + '</button></div>' + msgBox('cr-google-msg') +
      '<div id="cr-gx" hidden>' + f('cr-name', T.name, 'text', 'maxlength="80" autocomplete="name"', T.nameHint) + f('cr-school', T.school, 'text', 'maxlength="120" autocomplete="organization"') +
      '<label class="tool-check cr-agree"><input type="checkbox" id="cr-agree"> <span>' + T.agree + '</span></label></div>' +
      '<p class="cr-or-email" hidden>' + T.orEmail + '</p><p class="tool-mini">' + T.linkLead + '</p>' +
      f('cr-email', T.email, 'email', 'autocomplete="email" maxlength="254"') +
      '<button class="btn" type="submit" id="cr-go">' + T.sendLink + '</button>' + msgBox('cr-msg') + '</form>';
    var form = $('#cr-f');
    getInfo().then(function (i) {
      if (!i.google || !form.isConnected) return;
      var option = $('#cr-google-option', form), btn = $('#cr-google', option);
      $('img', btn).src = 'https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg';
      option.hidden = false; $('.cr-or-email', form).hidden = false;
      btn.addEventListener('click', function () { startGoogle(i.google, 'signup', form, btn); });
    });
    applyFill(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('#cr-msg'), btn = $('#cr-go'), email = $('#cr-email').value.trim();
      if (!email) { msg.textContent = T.fill; $('#cr-email').focus(); return; }
      busy(btn, true); msg.textContent = T.loading;
      api('POST', '/v1/auth/signup-link', { email: email, lang: LANG }).then(function (r) {
        msg.textContent = T.sentLink(email, r.minutes); btn.textContent = T.resendLink;
        setTimeout(function () { busy(btn, false); }, 30000);
      }).catch(function (er) { busy(btn, false); msg.textContent = errText(er); });
    });
  }
  /* Sign-up, step 2: the link from the mail (#/dang-ki/<key>) opens the account form for that address only. */
  function signupFinishView(key) {
    var f = function (id, label, type, extra, hint) { return '<label>' + label + (hint ? '<small class="cr-hint">' + hint + '</small>' : '') + '<input id="' + id + '" type="' + type + '" ' + (extra || '') + '></label>'; };
    var head = '<h2 class="cr-h">' + T.linkH + '</h2>';
    var bad = function (e) {
      app.innerHTML = head + '<p class="tool-msg">' + esc(e && e.error === 'email_taken' ? T.errs.email_taken : e && e.error === 'offline' ? T.errs.offline : T.linkBad) + '</p>' +
        '<p class="tool-actions"><a class="btn" href="#/dang-ki">' + T.newLink + '</a><a class="btn btn-outline" href="#/">' + T.login + '</a></p>';
    };
    app.innerHTML = head + '<p>' + T.loading + '</p>';
    api('POST', '/v1/auth/signup-check', { t: key }).then(function (r) {
      var email = r.email;
      app.innerHTML = head + '<form class="jn-form cr-auth" id="cr-f">' +
        '<label>' + T.linkFor + '<input id="cr-email" type="email" value="' + esc(email) + '" readonly autocomplete="username"></label>' +
        f('cr-name', T.name, 'text', 'maxlength="80" autocomplete="name"', T.nameHint) + f('cr-school', T.school, 'text', 'maxlength="120" autocomplete="organization"') +
        f('cr-pw', T.pw, 'password', 'autocomplete="new-password" maxlength="200"', T.pwHint) + f('cr-pw2', T.pw2, 'password', 'autocomplete="new-password" maxlength="200"') +
        '<label class="tool-check cr-agree"><input type="checkbox" id="cr-agree"> <span>' + T.agree + '</span></label>' +
        '<button class="btn" type="submit" id="cr-go">' + T.signup + '</button>' + msgBox('cr-msg') + '<p class="tool-mini">' + T.linkLeft(r.minutes) + '</p></form>';
      $('#cr-name').focus();
      $('#cr-f').addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = $('#cr-msg'), btn = $('#cr-go'), pw = $('#cr-pw').value;
        if (!pw || !$('#cr-name').value.trim()) { msg.textContent = T.fill; return; }
        if (pw.length < 8) { msg.textContent = T.short; return; }
        if (pw !== $('#cr-pw2').value) { msg.textContent = T.mismatch; return; }
        if (!$('#cr-agree').checked) { msg.textContent = T.needAgree; return; }
        busy(btn, true); msg.textContent = T.loading;
        pwHash(email, pw).then(function (h) {
          return api('POST', '/v1/auth/signup', { email: email, t: key, pw: h, name: $('#cr-name').value, school: $('#cr-school').value, lang: LANG, agree: true });
        }).then(function (res) {
          history.replaceState(null, '', location.pathname + location.search + '#/');   // the used link leaves the address bar
          setMe({ token: res.token, teacher: res.teacher });
          recoveryView(res.recovery, res.mailed);
        }).catch(function (er) { if (er && er.error === 'bad_link') return bad(er); busy(btn, false); msg.textContent = errText(er); });
      });
    }).catch(bad);
  }
  function bindWays() {
    $$('.cr-way').forEach(function (b) { b.addEventListener('click', function () { authView('forgot', b.getAttribute('data-w')); }); });
  }
  /* Forgot password, by e-mail: step 1 sends a 6-digit code, step 2 sets the new password with it. */
  function mailResetView(head, f) {
    app.innerHTML = head + '<form class="jn-form cr-auth" id="cr-f">' + f('cr-email', T.email, 'email', 'autocomplete="email" maxlength="254"') +
      '<button class="btn btn-outline" type="button" id="cr-send">' + T.sendCode + '</button>' + msgBox('cr-sent') +
      '<div id="cr-step2" hidden>' + f('cr-code', T.code6, 'text', 'inputmode="numeric" autocomplete="one-time-code" maxlength="7" pattern="[0-9 ]*"') +
      f('cr-pw', T.pwNew, 'password', 'autocomplete="new-password" maxlength="200"', T.pwHint) + f('cr-pw2', T.pw2, 'password', 'autocomplete="new-password" maxlength="200"') +
      '<button class="btn" type="submit" id="cr-go">' + T.setPw + '</button></div>' + msgBox('cr-msg') + '</form>';
    bindWays();
    $('#cr-send').addEventListener('click', function () {
      var btn = this, email = $('#cr-email').value.trim(), out = $('#cr-sent');
      if (!email) { out.textContent = T.fill; return; }
      busy(btn, true); out.textContent = T.loading;
      api('POST', '/v1/auth/reset-request', { email: email, lang: LANG }).then(function (r) {
        out.textContent = T.sentCode(r.minutes); $('#cr-step2').hidden = false; $('#cr-code').focus();
        setTimeout(function () { busy(btn, false); }, 30000);
      }).catch(function (e) { busy(btn, false); out.textContent = errText(e); });
    });
    $('#cr-f').addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('#cr-msg'), btn = $('#cr-go'), email = $('#cr-email').value.trim(), pw = $('#cr-pw').value, code = $('#cr-code').value.replace(/\D/g, '');
      if (!email || !pw || code.length !== 6) { msg.textContent = T.fill; return; }
      if (pw.length < 8) { msg.textContent = T.short; return; }
      if (pw !== $('#cr-pw2').value) { msg.textContent = T.mismatch; return; }
      busy(btn, true); msg.textContent = T.loading;
      pwHash(email, pw).then(function (h) { return api('POST', '/v1/auth/reset', { email: email, code: code, pw: h }); })
        .then(function (r) { setMe({ token: r.token, teacher: r.teacher }); go('#/'); })
        .catch(function (er) { busy(btn, false); msg.textContent = errText(er); });
    });
  }
  function recoveryView(rc, mailed) {
    app.innerHTML = '<section class="tool cr-rc"><h2>' + T.rcTitle + '</h2><p class="cr-code">' + esc(rc) + '</p><p>' + T.rcLead + '</p>' + (mailed ? '<p class="cr-ok">✉️ ' + T.rcMailed + '</p>' : '') + '<p class="tool-actions"><button type="button" class="btn btn-outline" id="cr-c">' + T.rcCopy + '</button><button type="button" class="btn btn-outline" id="cr-s">' + T.rcSave + '</button><button type="button" class="btn" id="cr-ok">' + T.rcDone + '</button></p></section>';
    $('#cr-c').addEventListener('click', function () { copyText(rc, $('#cr-c'), T.rcCopy); });
    $('#cr-s').addEventListener('click', function () {
      var b = new Blob(['Lemonmath\n' + T.rcTitle + ': ' + rc + '\n' + T.email + ': ' + me.teacher.email + '\n'], { type: 'text/plain' }), a = el('a');
      a.href = URL.createObjectURL(b); a.download = 'lemonmath-ma-khoi-phuc.txt'; d.body.appendChild(a); a.click(); a.remove();
    });
    $('#cr-ok').addEventListener('click', function () { go('#/'); });
  }

  /* ------------------------------------------------------------ 2. my classes */
  function gradeSelect(id, val) {
    var o = ''; for (var g = 1; g <= 12; g++) o += '<option value="' + g + '"' + (String(val) === String(g) ? ' selected' : '') + '>' + T.gName(g) + '</option>';
    return '<select id="' + id + '">' + o + '</select>';
  }
  function homeView() {
    var o = ownKit();
    app.innerHTML = top(o ? '<a href="#/de-cua-toi">' + o.O.papersLink + '</a> · ' : '') + '<h2>' + T.classes + '</h2><div id="cr-list" class="cr-cards"><p>' + T.loading + '</p></div>' +
      '<section class="tool"><h3>' + T.newClass + '</h3><div class="tool-row"><label class="grow">' + T.className + ' <input type="text" id="cr-cn" maxlength="60"></label><label>' + T.grade + ' ' + gradeSelect('cr-cg', 10) + '</label></div>' +
      '<p class="cr-sub">' + T.rosterH + '</p><div class="cr-kinds">' + ['list', 'self'].map(function (w, i) {
        return '<label class="cr-kind"><input type="radio" name="cr-way" value="' + w + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + T.ways2[w][0] + '</b><small>' + T.ways2[w][1] + '</small></span></label>';
      }).join('') + '</div>' +
      '<div id="cr-namesbox"><label class="cr-lbl" for="cr-names">' + T.namesL + '<small class="cr-hint">' + T.namesHint + '</small></label><textarea id="cr-names" rows="8" placeholder="' + esc(T.namesPh) + '"></textarea></div>' +
      '<p class="tool-actions"><button type="button" class="btn" id="cr-mk">' + T.create + '</button></p>' + msgBox('cr-msg') + '</section>';
    $$('input[name="cr-way"]').forEach(function (r) { r.addEventListener('change', function () { $('#cr-namesbox').hidden = r.value === 'self' && r.checked; }); });
    api('GET', '/v1/classes').then(function (r) {
      var box = $('#cr-list'); if (!box) return;
      box.innerHTML = r.classes.length ? r.classes.map(function (c) {
        return '<a class="cr-card" href="#/lop/' + esc(c.id) + '"><b>' + esc(c.name) + '</b><span>' + (c.grade ? T.gName(c.grade) + ' · ' : '') + c.n + ' ' + T.stu + (c.self_join ? ' (' + T.stuSelf + ')' : '') + ' · ' + c.hw + ' ' + T.hws + '</span></a>';
      }).join('') : '<p>' + T.noClass + '</p>';
    }).catch(function (e) { var box = $('#cr-list'); if (box) box.innerHTML = '<p class="tool-msg">' + errText(e) + '</p>'; });
    $('#cr-mk').addEventListener('click', function () {
      var btn = this, msg = $('#cr-msg'), self = ($('input[name="cr-way"]:checked') || {}).value === 'self';
      var names = self ? [] : $('#cr-names').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      if (!$('#cr-cn').value.trim() || (!self && !names.length)) { msg.textContent = T.fill; return; }
      var bad = names.filter(privateBits)[0]; if (bad) { msg.textContent = T.privName(bad); return; }
      busy(btn, true);
      api('POST', '/v1/classes', { name: $('#cr-cn').value, grade: $('#cr-cg').value, students: names, self_join: self }).then(function (r) { go('#/lop/' + r.class.id + '/hoc-sinh'); })
        .catch(function (e) { busy(btn, false); msg.textContent = errText(e); });
    });
  }

  /* ------------------------------------------------------------ 3. one class: assignments, reports, students */
  function classView(id, tab, weekStart) {
    var route = location.hash;
    app.innerHTML = top('<a href="#/">' + T.back + '</a> · ') + '<p>' + T.loading + '</p>';
    api('GET', '/v1/classes/' + id).then(function (r) {
      if (location.hash !== route || !me) return;
      var c = r.class, students = r.students;
      function link(key, path, label) {
        return '<a class="cr-tab' + (tab === key ? ' on" aria-current="page' : '') + '" href="#/lop/' + esc(id) + path + '">' + label + '</a>';
      }
      app.innerHTML = top('<a href="#/">' + T.back + '</a> · ') + '<h2 class="cr-h">' + esc(c.name) + ' <small>' + (c.grade ? T.gName(c.grade) + ' · ' : '') + students.length + ' ' + T.stu + '</small></h2>' +
        '<nav class="cr-tabs" aria-label="' + esc(vi ? 'Điều hướng lớp' : 'Class navigation') + '">' +
        link('hw', '', T.tabHw) + link('report', '/bao-cao', R.tab) + link('stu', '/hoc-sinh', T.tabStu) + '</nav><div id="cr-body"></div>';
      if (tab === 'stu') studentsTab(c, students);
      else if (tab === 'report') reportTab(c, weekStart);
      else hwTab(c, students);
    }).catch(function (e) { if (location.hash === route && me) app.innerHTML = top('<a href="#/">' + T.back + '</a> · ') + '<p class="tool-msg">' + errText(e) + '</p>'; });
  }
  function hwTab(c, students) {
    var body = $('#cr-body');
    body.innerHTML = '<p class="tool-actions"><a class="btn" href="#/lop/' + c.id + '/giao">' + T.newHw + '</a></p><div id="cr-hws">' + T.loading + '</div>';
    api('GET', '/v1/classes/' + c.id + '/assignments').then(function (r) {
      var now = r.now, box = $('#cr-hws'); if (!box) return;     // the teacher has already moved on
      box.innerHTML = r.assignments.length ? '<div class="cr-cards">' + r.assignments.map(function (a) {
        var s = stateOf(a, now);
        var when = a.mode === 'test' ? esc(fmtDT(a.open_at, true)) + ' · ' + esc(T.perStu(a.duration_min)) : T.due + ' ' + esc(fmtDT(a.close_at, true));
        return '<a class="cr-card cr-' + s + '" href="#/bai/' + a.code + '"><span class="cr-meta"><span class="cr-kb k-' + esc(a.mode) + '">' + esc(T.modes[a.mode] || '') + '</span> <span class="cr-badge cr-' + s + '">' + T.st[s] + '</span></span><b>' + esc(a.title) + '</b><span>' + when + '</span><span>' + T.code + ' ' + a.code + ' · ' + T.doneOf(a.done, students.length) + '</span></a>';
      }).join('') + '</div>' : '<p>' + T.noHw + '</p>';
    }).catch(function (e) { var box = $('#cr-hws'); if (box) box.innerHTML = '<p class="tool-msg">' + errText(e) + '</p>'; });
  }

  var R = vi ? {
    tab: 'Báo cáo', back: '← Về báo cáo', title: 'Báo cáo học tập', trend: 'Điểm kiểm tra qua 4 tuần', timezone: 'Thứ Hai – Chủ nhật · Giờ Việt Nam',
    current: 'Tuần này', score: 'Điểm TB kiểm tra', homework: 'Đã nộp bài tập', risk: 'Cần hỗ trợ', highlight: 'Nổi bật',
    graded: 'bài làm có điểm', overdue: 'bài tập quá hạn', missing: 'Quá hạn chưa nộp', due: 'Hạn nộp', noWork: 'Tuần này chưa có bài tập hoặc bài kiểm tra trong báo cáo.',
    noRoster: 'Lớp chưa có học sinh trong danh sách.', noRows: 'Không có học sinh phù hợp với bộ lọc.', all: 'Tất cả học sinh', filter: 'Lọc học sinh',
    search: 'Tìm theo tên', perWork: 'Kết quả từng bài', work: 'Bài tập và bài kiểm tra', submitted: 'Đã nộp', pending: 'Chưa nộp', range: 'Thấp nhất – cao nhất',
    student: 'Theo dõi học sinh', signals: 'Tín hiệu', details: 'Xem từng bài', noDetails: 'Chưa có bài kiểm tra hoặc bài tập quá hạn trong tuần này.',
    low: 'Điểm kiểm tra dưới ngưỡng', high: 'Điểm kiểm tra cao', up: 'tiến bộ so với tuần trước', refresh: 'Cập nhật báo cáo', retry: 'Thử lại',
    exportLabel: 'Tải báo cáo Excel', exportFile: 'bao-cao', exportError: 'Chưa tải được báo cáo Excel. Thầy cô thử lại nhé.',
    exportScope: 'Phạm vi báo cáo', exportCurrent: 'Tuần đang xem', exportFour: 'Cả 4 tuần', exportFourFile: '4-tuan',
    exportQuarter: 'Theo quý', exportYear: 'Theo năm', exportPeriod: 'Kì báo cáo',
    exportMonth: 'Theo tháng', exportMonthName: 'Trung bình tháng', exportMonthField: 'Tháng', exportYearField: 'Năm',
    exportSchoolYear: 'Theo năm học', exportSchoolYearName: 'Trung bình năm học', exportSchoolYearField: 'Năm học', exportSchoolYearFile: 'nam-hoc',
    exportSchoolYearNote: 'Kì báo cáo năm học tính từ ngày 01/09 đến hết ngày 31/08 năm sau theo giờ Việt Nam.',
    exportSemester: 'Theo học kì', exportSemesterName: 'Trung bình học kì', exportSemesterFile: 'hoc-ky',
    exportFrom: 'Từ ngày', exportTo: 'Đến ngày',
    exportDatesInvalid: 'Thầy cô chọn ngày bắt đầu và ngày kết thúc trong phạm vi lưu trữ. Ngày kết thúc phải từ ngày bắt đầu trở đi.',
    exportQuarterName: 'Trung bình quý', exportYearName: 'Trung bình năm', exportPeriodSheet: 'Phạm vi dữ liệu',
    exportPeriodTitle: 'Kì (giờ Việt Nam)', exportSnapshot: 'Xuất lúc', exportCoverage: 'Dữ liệu trong báo cáo',
    exportCoverageNote: 'Báo cáo dùng điểm và trạng thái nộp còn được lưu. Dữ liệu đã xoá trước khi triển khai lưu trữ dài kì không có trong tệp.',
    exportStale: 'Kì đã chọn không còn khả dụng. Thầy cô cập nhật báo cáo rồi thử lại nhé.',
    showQuarter: function (year, quarter) { return 'Quý ' + quarter + '/' + year; },
    exportGrades: 'Điểm từng bài', exportWeekly: 'Trung bình tuần', exportProgress: 'Tiến độ nộp bài',
    exportWeek: 'Tuần (giờ Việt Nam)', exportClass: 'Cả lớp', exportAssigned: 'Bài được giao', exportRate: 'Tỉ lệ nộp',
    exportOverdue: 'Quá hạn', exportGrade: 'Điểm /10', exportAverage: 'Điểm TB kiểm tra /10', exportCount: 'Bài kiểm tra có điểm',
    exportTitle: 'Tên bài', exportKind: 'Loại bài', exportCode: 'Mã bài',
    method: 'Cách tính báo cáo', methodDates: 'Bài được xếp vào tuần theo hạn nộp. Điểm kiểm tra quy về thang 10 và lấy trung bình theo bài làm có điểm, kể cả các bài hệ thống tự nộp. Bài tập được tính là hoàn thành khi đã nộp. Hệ thống chờ 15 phút sau hạn trước khi báo quá hạn.',
    methodRoster: 'Báo cáo theo danh sách lớp hiện tại. Học sinh vào sau khi bài mở chỉ được tính cho bài đó nếu đã vào làm. Bài luyện tự nguyện chỉ hiện số lượt nộp ở bảng từng bài. Bài làm và câu trả lời chi tiết tự xoá sau 30 ngày. Điểm và trạng thái nộp dùng cho báo cáo Excel được lưu đến hết năm dương lịch kế tiếp tính theo hạn nộp.',
    legacy: 'Các em có tên từ trước khi hệ thống lưu ngày vào lớp được tính theo danh sách hiện tại.',
    methodRules: function (r) { return 'Cần hỗ trợ khi có từ ' + r.missingHomework + ' bài tập quá hạn, hoặc điểm trung bình dưới ' + fmt(r.lowScore) + ' qua ít nhất ' + r.minTests + ' bài kiểm tra. Ghi nhận nổi bật khi trung bình đạt từ ' + fmt(r.highScore) + ' qua ít nhất ' + r.minTests + ' bài kiểm tra, hoặc tăng từ ' + fmt(r.improvement) + ' điểm so với tuần trước (mỗi tuần có ít nhất ' + r.minTests + ' bài kiểm tra có điểm trong báo cáo).'; }
  } : {
    tab: 'Report', back: '← Back to report', title: 'Class report', trend: 'Test scores over 4 weeks', timezone: 'Monday to Sunday · Vietnam time',
    current: 'This week', score: 'Average test score', homework: 'Homework submitted', risk: 'Needs support', highlight: 'Highlights',
    graded: 'graded submissions', overdue: 'overdue homework', missing: 'Overdue', due: 'Due', noWork: 'No homework or tests are included for this week.',
    noRoster: 'There are no students in this class yet.', noRows: 'No students match this filter.', all: 'All students', filter: 'Filter students',
    search: 'Search by name', perWork: 'Assignment results', work: 'Homework and tests', submitted: 'Submitted', pending: 'Not submitted', range: 'Lowest – highest',
    student: 'Student progress', signals: 'Signals', details: 'View assignments', noDetails: 'No tests or overdue homework this week.',
    low: 'Test average below threshold', high: 'High test average', up: 'improvement over the prior week', refresh: 'Refresh report', retry: 'Try again',
    exportLabel: 'Download report (Excel)', exportFile: 'class-report', exportError: 'Could not download the Excel report. Please try again.',
    exportScope: 'Report range', exportCurrent: 'Week being viewed', exportFour: 'All 4 weeks', exportFourFile: '4-weeks',
    exportQuarter: 'By quarter', exportYear: 'By year', exportPeriod: 'Report period',
    exportMonth: 'By month', exportMonthName: 'Monthly averages', exportMonthField: 'Month', exportYearField: 'Year',
    exportSchoolYear: 'By school year', exportSchoolYearName: 'School year averages', exportSchoolYearField: 'School year', exportSchoolYearFile: 'school-year',
    exportSchoolYearNote: 'The reporting year runs from 1 September through 31 August of the following year, Vietnam time.',
    exportSemester: 'By semester', exportSemesterName: 'Semester averages', exportSemesterFile: 'semester',
    exportFrom: 'Start date', exportTo: 'End date',
    exportDatesInvalid: 'Choose dates within the reporting window. The end date must be on or after the start date.',
    exportQuarterName: 'Quarterly averages', exportYearName: 'Yearly averages', exportPeriodSheet: 'Report coverage',
    exportPeriodTitle: 'Period (Vietnam time)', exportSnapshot: 'Exported at', exportCoverage: 'Data included',
    exportCoverageNote: 'This report uses the scores and submission statuses still on record. Records deleted before long-term reporting began are absent.',
    exportStale: 'That period is no longer available. Refresh the report and try again.',
    showQuarter: function (year, quarter) { return 'Q' + quarter + ' ' + year; },
    exportGrades: 'Assignment grades', exportWeekly: 'Weekly averages', exportProgress: 'Submission progress',
    exportWeek: 'Week (Vietnam time)', exportClass: 'Whole class', exportAssigned: 'Homework assigned', exportRate: 'Submission rate',
    exportOverdue: 'Overdue', exportGrade: 'Score /10', exportAverage: 'Average test score /10', exportCount: 'Graded tests',
    exportTitle: 'Assignment', exportKind: 'Type', exportCode: 'Assignment code',
    method: 'How the report is calculated', methodDates: 'Assignments belong to the week they are due. Graded test submissions, including automatic submissions, are converted to scores out of 10 and averaged. Homework counts as complete when submitted. Overdue counts start 15 minutes after the deadline.',
    methodRoster: 'The report uses the current roster. Students joining after an assignment opens count for that assignment if they started it. Optional practice shows only its submission count in the assignment table. Detailed work and answers expire after 30 days. Scores and submission statuses for Excel reports are kept through the next calendar year after the due date.',
    legacy: 'Students whose join dates predate this feature are included based on the current roster.',
    methodRules: function (r) { return 'Support flags appear for ' + r.missingHomework + ' or more overdue homework tasks, or an average below ' + fmt(r.lowScore) + ' across at least ' + r.minTests + ' graded tests. Highlights appear for an average of at least ' + fmt(r.highScore) + ' across ' + r.minTests + ' or more tests, or a gain of at least ' + fmt(r.improvement) + ' point over the prior week (at least ' + r.minTests + ' grades in each available week).'; }
  };

  var reportDate = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  var reportTime = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' });
  function reportRange(week) {
    return reportDate.format(week.start) + ' – ' + reportDate.format(week.end - 1);
  }
  function reportScore(score) { return score === null ? '—' : fmt(score) + '/10'; }
  function reportSearchKey(value) {
    return value.trim().toLocaleLowerCase(LANG).normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  }
  function reportLocalDay(time) {
    return new Date(time + 7 * 3600000);
  }
  function reportSheets(c, report) {
    var grades = [], weekly = [], progress = [];
    var locale = vi ? 'vi-VN' : 'en-GB';
    var date = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' });
    var dateTime = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' });
    var members = new Map(report.roster.map(function (s) { return [s.id, s]; }));
    var statuses = { submitted: R.submitted, pending: R.pending, overdue: R.missing };
    function addSummary(period, name, code, average, count, homework) {
      weekly.push([period, name, code, count, average]);
      progress.push([period, name, code, homework.assigned, homework.submitted, homework.overdue,
        homework.assigned ? homework.submitted / homework.assigned : null]);
    }
    report.weeks.forEach(function (week) {
      var period = date.format(week.start) + ' – ' + date.format(week.end - 1);
      var byWork = new Map(week.work.map(function (work) { return [work.code, []]; }));
      addSummary(period, R.exportClass, null, week.average, week.test_count, week.homework);
      week.students.forEach(function (student) {
        var member = members.get(student.id), code = studentCode(c, member);
        addSummary(period, member.name, code, student.average, student.test_count, student.homework);
        student.results.forEach(function (result) {
          byWork.get(result.code).push([member.name, code, statuses[result.status], result.score]);
        });
      });
      week.work.forEach(function (work) {
        byWork.get(work.code).forEach(function (result) {
          grades.push([period, work.title, T.modes[work.mode], work.code, dateTime.format(work.close_at)].concat(result));
        });
      });
    });
    var termSheets = { month: R.exportMonthName, quarter: R.exportQuarterName, year: R.exportYearName,
      semester: R.exportSemesterName, 'school-year': R.exportSchoolYearName };
    var term = termSheets[report.export_scope];
    var periodTitle = term ? R.exportPeriodTitle : R.exportWeek;
    var sheets = [
      { name: R.exportGrades, headers: [periodTitle, R.exportTitle, R.exportKind, R.exportCode, R.due, T.sname, SR.code, T.status, R.exportGrade],
        widths: [27, 45, 24, 19, 23, 32, 27, 24, 15], numbers: { 8: 3 }, rows: grades },
      { name: term || R.exportWeekly, headers: [periodTitle, T.sname, SR.code, R.exportCount, R.exportAverage],
        widths: [27, 32, 27, 23, 26], numbers: { 4: 3 }, rows: weekly },
      { name: R.exportProgress, headers: [periodTitle, T.sname, SR.code, R.exportAssigned, R.submitted, R.exportOverdue, R.exportRate],
        widths: [27, 32, 27, 22, 16, 14, 17], numbers: { 6: 4 }, rows: progress }
    ];
    if (term) {
      var coverage = [[date.format(report.weeks[0].start) + ' – ' + date.format(report.weeks[0].end - 1), dateTime.format(report.now), R.exportCoverageNote]];
      if (report.export_scope === 'school-year') coverage.push([null, null, R.exportSchoolYearNote]);
      sheets.push({ name: R.exportPeriodSheet, headers: [R.exportPeriodTitle, R.exportSnapshot, R.exportCoverage], widths: [30, 25, 139],
        rows: coverage });
    }
    return sheets;
  }
  function reportTab(c, weekStart) {
    var body = $('#cr-body'), reportPath = '#/lop/' + c.id + '/bao-cao';
    var endpoint = '/v1/classes/' + encodeURIComponent(c.id) + '/report';
    function load() {
      body.innerHTML = '<p role="status">' + T.loading + '</p>';
      api('GET', endpoint).then(function (report) {
        if (body.isConnected) show(report);
      }).catch(function (e) {
        if (!body.isConnected) return;
        body.innerHTML = '<p class="tool-msg" role="alert">' + esc(errText(e)) + '</p><button type="button" class="btn btn-outline">' + R.retry + '</button>';
        $('button', body).addEventListener('click', load);
      });
    }
    function show(report) {
      var weeks = report.weeks, week = weeks.find(function (w) { return w.start === weekStart; }) || weeks[weeks.length - 1];
      body.innerHTML = '<section class="cr-report" aria-labelledby="cr-report-title"><div class="cr-report-head"><div><h3 id="cr-report-title">' + R.title + '</h3><p class="tool-mini">' + R.timezone + '</p></div>' +
        '<button type="button" class="btn btn-outline" id="cr-report-refresh">' + R.refresh + '</button></div>' +
        '<form id="cr-report-export" class="cr-report-filters cr-report-actions"><label>' + R.exportScope + ' <select id="cr-report-scope">' +
        '<option value="week">' + R.exportCurrent + '</option><option value="four" selected>' + R.exportFour + '</option>' +
        '<option value="month">' + R.exportMonth + '</option>' +
        '<option value="quarter">' + R.exportQuarter + '</option><option value="year">' + R.exportYear + '</option>' +
        '<option value="semester">' + R.exportSemester + '</option><option value="school-year">' + R.exportSchoolYear + '</option></select></label>' +
        '<label id="cr-report-period-field" hidden><span id="cr-report-period-label">' + R.exportPeriod + '</span> <select id="cr-report-period" aria-labelledby="cr-report-period-label" disabled></select></label>' +
        '<label id="cr-report-month-field" hidden>' + R.exportMonthField + ' <select id="cr-report-month" disabled></select></label>' +
        '<label id="cr-report-from-field" hidden>' + R.exportFrom + ' <input id="cr-report-from" type="date" required disabled></label>' +
        '<label id="cr-report-to-field" hidden>' + R.exportTo + ' <input id="cr-report-to" type="date" required disabled></label>' +
        '<button type="submit" class="btn btn-outline" id="cr-report-xlsx">' + R.exportLabel + '</button></form>' +
        '<p class="tool-mini cr-report-export-status" id="cr-report-school-year-note" hidden>' + R.exportSchoolYearNote + '</p>' +
        '<p class="tool-mini cr-report-export-status" id="cr-report-coverage" hidden>' + R.exportCoverageNote + '</p>' +
        '<p class="tool-msg cr-report-export-status" id="cr-report-export-status" role="status"></p>' +
        '<div class="cr-report-trend"><h4>' + R.trend + '</h4><div class="cr-report-weeks">' +
        weeks.map(function (w, i) {
          return '<button type="button" class="cr-report-week" data-start="' + w.start + '" aria-pressed="false"><span class="cr-report-date">' +
            (i === weeks.length - 1 ? R.current : esc(reportRange(w))) + '</span><strong>' + reportScore(w.average) + '</strong>' +
            '<span class="cr-report-track" aria-hidden="true"><span style="width:' + (w.average === null ? 0 : Math.max(0, Math.min(100, w.average * 10))) + '%"></span></span></button>';
        }).join('') + '</div></div><div id="cr-report-selection" aria-live="polite"></div><div id="cr-report-data"></div>' +
        '<details class="cr-report-method"><summary>' + R.method + '</summary><p>' + R.methodDates + '</p><p>' + R.methodRoster +
        (report.legacy_roster ? ' ' + R.legacy : '') + '</p><p>' + R.methodRules(report.rules) + '</p></details></section>';
      $('#cr-report-refresh', body).addEventListener('click', load);
      var scopeSelect = $('#cr-report-scope', body), periodSelect = $('#cr-report-period', body);
      var monthSelect = $('#cr-report-month', body);
      var fromInput = $('#cr-report-from', body), toInput = $('#cr-report-to', body);
      var yearMonth = reportLocalDay(report.now);
      var currentYear = yearMonth.getUTCFullYear(), currentMonth = yearMonth.getUTCMonth() + 1;
      var currentQuarter = Math.ceil(currentMonth / 3);
      function showMonths(preferred) {
        var last = Number(periodSelect.value) === currentYear ? currentMonth : 12;
        var selected = Math.min(preferred || currentMonth, last);
        monthSelect.replaceChildren();
        for (var month = 1; month <= last; month++) {
          var value = String(month).padStart(2, '0');
          monthSelect.add(new Option(value, value, false, month === selected));
        }
      }
      periodSelect.addEventListener('change', function () {
        if (scopeSelect.value === 'month') showMonths(Number(monthSelect.value));
      });
      fromInput.min = toInput.min = (currentYear - 1) + '-01-01';
      fromInput.max = toInput.max = '9999-12-31';
      fromInput.addEventListener('input', function () { toInput.min = fromInput.value || fromInput.min; });
      scopeSelect.addEventListener('change', function () {
        var scope = scopeSelect.value, monthly = scope === 'month', schoolYear = scope === 'school-year';
        var term = monthly || scope === 'quarter' || scope === 'year' || schoolYear;
        var semester = scope === 'semester';
        $('#cr-report-period-field', body).hidden = !term;
        $('#cr-report-period-label', body).textContent = schoolYear ? R.exportSchoolYearField : monthly ? R.exportYearField : R.exportPeriod;
        $('#cr-report-school-year-note', body).hidden = !schoolYear;
        $('#cr-report-month-field', body).hidden = !monthly;
        $('#cr-report-from-field', body).hidden = $('#cr-report-to-field', body).hidden = !semester;
        $('#cr-report-coverage', body).hidden = !term && !semester;
        periodSelect.disabled = !term;
        monthSelect.disabled = !monthly;
        fromInput.disabled = toInput.disabled = !semester;
        periodSelect.replaceChildren();
        if (!term) return;
        var viewed = reportLocalDay(Math.min(report.now, week.start + 3 * 86400000));
        if (schoolYear) {
          var current = currentYear - Number(currentMonth < 9);
          var selectedYear = viewed.getUTCFullYear() - Number(viewed.getUTCMonth() < 8);
          for (var year = current; year >= currentYear - 2; year--) {
            periodSelect.add(new Option(year + '–' + (year + 1), String(year), false, year === selectedYear));
          }
          return;
        }
        for (var year = currentYear; year >= currentYear - 1; year--) {
          if (scope === 'year' || monthly) periodSelect.add(new Option(String(year), String(year), false, year === viewed.getUTCFullYear()));
          else {
            for (var quarter = year === currentYear ? currentQuarter : 4; quarter >= 1; quarter--) {
              var selected = year === viewed.getUTCFullYear() && quarter === Math.floor(viewed.getUTCMonth() / 3) + 1;
              periodSelect.add(new Option(R.showQuarter(year, quarter), year + '-Q' + quarter, false, selected));
            }
          }
        }
        if (monthly) showMonths(viewed.getUTCMonth() + 1);
      });
      $('#cr-report-export', body).addEventListener('submit', async function (event) {
        event.preventDefault();
        var button = $('#cr-report-xlsx', body);
        if (button.disabled) return;
        var scope = scopeSelect.value, range = periodSelect.value, terms = range.split('-Q');
        var query = new URLSearchParams({ export: 'xlsx', scope: scope });
        var message = $('#cr-report-export-status', body);
        if (scope === 'week') query.set('start', String(week.start));
        if (scope === 'year' || scope === 'quarter') query.set('year', terms[0]);
        if (scope === 'quarter') query.set('quarter', terms[1]);
        if (scope === 'school-year') {
          query.set('year', range);
          range = R.exportSchoolYearFile + '-' + range + '-' + (Number(range) + 1);
        }
        if (scope === 'month') {
          query.set('year', range);
          query.set('month', monthSelect.value);
          range += '-' + monthSelect.value;
        }
        if (scope === 'semester') {
          query.set('from', fromInput.value);
          query.set('to', toInput.value);
          range = R.exportSemesterFile + '-' + fromInput.value + '_' + toInput.value;
        }
        busy(button, true);
        message.textContent = T.loading;
        try {
          var data = await Promise.all([api('GET', endpoint + '?' + query), classroomWorkbookWriter()]);
          if (!message.isConnected) return;
          if (!data[0].export_details || data[0].export_scope !== scope) throw new Error('Report scope unavailable');
          var suffix = scope === 'week' ? reportLocalDay(data[0].weeks[0].start).toISOString().slice(0, 10) : scope === 'four' ? R.exportFourFile : range;
          downloadClassroomWorkbook(data[1].classroomXlsx(reportSheets(c, data[0])), R.exportFile + '-' + suffix, c);
          message.textContent = '';
        } catch (e) {
          if (message.isConnected) {
            message.textContent = e && e.error === 'report_period' ? (scope === 'semester' ? R.exportDatesInvalid : R.exportStale) : R.exportError;
          }
        } finally {
          busy(button, false);
        }
      });
      $$('.cr-report-week', body).forEach(function (button) {
        button.addEventListener('click', function () {
          weekStart = Number(button.dataset.start);
          week = weeks.find(function (w) { return w.start === weekStart; });
          history.replaceState(history.state, '', reportPath + '/' + weekStart);
          drawWeek();
        });
      });
      function drawWeek() {
        $$('.cr-report-week', body).forEach(function (button) { button.setAttribute('aria-pressed', String(Number(button.dataset.start) === week.start)); });
        $('#cr-report-selection', body).textContent = reportRange(week);
        reportWeek($('#cr-report-data', body), week, report.roster);
      }
      drawWeek();
    }
    load();
  }
  function reportWeek(root, week, roster) {
    var work = new Map(week.work.map(function (a) { return [a.code, a]; }));
    var risk = function (s) { return s.low || s.missing; };
    var highlight = function (s) { return s.high || s.improved; };
    var link = function (a) { return '<a href="#/bai/' + esc(a.code) + '/bao-cao/' + week.start + '">' + esc(a.title) + '</a>'; };
    function metric(label, value, note, filter) {
      return filter
        ? '<button type="button" class="cr-report-metric ' + filter + '" data-filter="' + filter + '"><span>' + label + '</span><strong>' + value + '</strong></button>'
        : '<div class="cr-report-metric"><span>' + label + '</span><strong>' + value + '</strong><small>' + note + '</small></div>';
    }
    function cell(label, value) { return '<td data-label="' + esc(label) + '">' + value + '</td>'; }
    function table(headers, rows, name) {
      return '<div class="cr-report-table"><table class="cr-table" aria-label="' + esc(name) + '"><thead><tr>' +
        headers.map(function (label) { return '<th scope="col">' + label + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    var hw = week.homework, percent = hw.assigned ? Math.round(hw.submitted * 100 / hw.assigned) + '%' : '—';
    root.innerHTML = '<div class="cr-report-metrics">' +
      metric(R.score, reportScore(week.average), week.test_count + ' ' + R.graded) +
      metric(R.homework, percent, hw.submitted + '/' + hw.assigned + ' · ' + hw.overdue + ' ' + R.overdue) +
      metric(R.risk, week.students.filter(risk).length, '', 'risk') +
      metric(R.highlight, week.students.filter(highlight).length, '', 'highlight') + '</div>' +
      '<section aria-labelledby="cr-report-work"><h4 id="cr-report-work">' + R.perWork + '</h4>' +
      (week.work.length ? table([R.work, R.due, R.submitted, R.score, R.range], week.work.map(function (a) {
        return '<tr><th scope="row">' + link(a) + '<small>' + esc(T.modes[a.mode] || '') + '</small></th>' +
          cell(R.due, esc(reportTime.format(a.close_at))) + cell(R.submitted, a.mode === 'free' ? a.submitted : a.submitted + '/' + a.assigned) +
          cell(R.score, reportScore(a.average)) + cell(R.range, a.graded ? fmt(a.low) + ' – ' + fmt(a.high) : '—') + '</tr>';
      }).join(''), R.perWork) : '<p class="cr-empty">' + R.noWork + '</p>') + '</section>' +
      '<section aria-labelledby="cr-report-students"><h4 id="cr-report-students">' + R.student + '</h4>' +
      (roster.length ? '<div class="cr-report-filters"><label>' + R.filter + ' <select id="cr-report-filter"><option value="all">' + R.all +
        '</option><option value="risk">' + R.risk + '</option><option value="highlight">' + R.highlight + '</option></select></label>' +
        '<label>' + R.search + ' <input id="cr-report-search" type="search"></label></div><div id="cr-report-rows"></div>' : '<p class="cr-empty">' + R.noRoster + '</p>') + '</section>';
    var filter = $('#cr-report-filter', root), search = $('#cr-report-search', root);
    function drawRows() {
      var query = reportSearchKey(search.value);
      var rows = week.students.map(function (s, i) { return { student: s, name: roster[i].name }; }).filter(function (row) {
        return reportSearchKey(row.name).includes(query) && (filter.value === 'all' || (filter.value === 'risk' ? risk(row.student) : highlight(row.student)));
      });
      $('#cr-report-rows', root).innerHTML = rows.length ? table([T.sname, R.score, R.homework, R.signals], rows.map(function (row) {
        var s = row.student, reasons = [];
        if (s.low) reasons.push('<span class="cr-report-signal risk">' + R.low + '</span>');
        if (s.missing) reasons.push('<span class="cr-report-signal risk">' + s.homework.overdue + ' ' + R.overdue + '</span>');
        if (s.high) reasons.push('<span class="cr-report-signal highlight">' + R.high + '</span>');
        if (s.improved) reasons.push('<span class="cr-report-signal highlight">+' + fmt(s.change) + ' · ' + R.up + '</span>');
        var detail = s.results.map(function (result) {
          var status = result.score != null ? reportScore(result.score) : result.status === 'overdue' ? R.missing : result.status === 'submitted' ? R.submitted : R.pending;
          return '<li>' + link(work.get(result.code)) + ' · ' + status + '</li>';
        });
        return '<tr><th scope="row"><details class="cr-report-student"><summary>' + esc(row.name) + '</summary>' +
          (detail.length ? '<ul aria-label="' + esc(R.details) + '">' + detail.join('') + '</ul>' : '<p>' + R.noDetails + '</p>') + '</details></th>' +
          cell(R.score, reportScore(s.average) + '<small>' + s.test_count + ' ' + R.graded + '</small>') +
          cell(R.homework, s.homework.submitted + '/' + s.homework.assigned + (s.homework.overdue ? '<small>' + s.homework.overdue + ' ' + R.overdue + '</small>' : '')) +
          cell(R.signals, reasons.join('') || '—') + '</tr>';
      }).join(''), R.student) : '<p class="cr-empty" role="status">' + R.noRows + '</p>';
    }
    $$('[data-filter]', root).forEach(function (button) {
      button.disabled = !filter;
      button.addEventListener('click', function () {
        filter.value = button.dataset.filter;
        search.value = '';
        drawRows();
        filter.focus();
      });
    });
    if (filter) {
      filter.addEventListener('change', drawRows);
      search.addEventListener('input', drawRows);
      drawRows();
    }
  }

  var SR = vi ? {
    code: 'Mã học sinh', pin: 'PIN 4 số',
    link: 'Sao chép liên kết kết quả', copied: 'Đã sao chép liên kết kết quả.',
    shareHint: 'Học sinh vào mục Kết quả của em, rồi nhập mã học sinh và PIN 4 số đang dùng khi làm bài.',
    rosterXlsx: 'Tải danh sách Excel', rosterSheet: 'Danh sách lớp', rosterFile: 'danh-sach',
    rosterError: 'Chưa tải được tệp Excel. Thầy cô thử lại nhé.',
  } : {
    code: 'Student code', pin: '4-digit PIN',
    link: 'Copy results link', copied: 'Results link copied.',
    shareHint: 'Students open My class results and enter their student code and the same 4-digit PIN they use for assignments.',
    rosterXlsx: 'Download class list (Excel)', rosterSheet: 'Class list', rosterFile: 'class-list',
    rosterError: 'Could not download the Excel file. Please try again.',
  };

  function studentCode(c, s) { return (c.student_code_prefix || c.name) + '-' + String(s.no).padStart(2, '0'); }

  function classroomWorkbookWriter() {
    return import(new URL('classroom-xlsx.js', assetSource).href);
  }

  function downloadClassroomWorkbook(file, label, c) {
    var url = URL.createObjectURL(file), link = d.createElement('a');
    link.href = url;
    link.download = label + '-' + (c.student_code_prefix || c.name).replace(/[<>:"/\\|?*]/g, '-') + '.xlsx';
    d.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
  }

  function studentReportView(sid, proof) {
    var panel = el('section', 'tool');
    app.replaceChildren(panel);
    window.lmStudentReport.mount(panel, { api: API, homework: HW, access: directReport ? null : { sid: sid, proof: proof } });
  }

  function studentsTab(c, students) {
    var body = $('#cr-body');
    var draw = function (list) {
      students = list;
      body.innerHTML = '<label class="tool-check cr-sj"><input type="checkbox" id="cr-sj"' + (c.self_join ? ' checked' : '') + '> <span>' + T.selfJoinL + '<small>' + T.selfJoinHint + '</small></span></label>' +
        (list.length ? '<p class="tool-mini">' + T.pinNote + '</p><p class="tool-mini">' + SR.shareHint + '</p><p class="tool-actions">' +
        '<button type="button" class="btn btn-outline" id="cr-roster-xlsx">' + SR.rosterXlsx + '</button>' +
        '<button type="button" class="btn btn-outline" id="cr-print">' + T.printSlips + '</button></p>' +
        '<div class="cr-scroll"><table class="cr-table cr-stu"><thead><tr><th>' + T.no + '</th><th class="l">' + T.sname + '</th><th>' + T.pin + '</th><th></th></tr></thead><tbody>' +
        list.map(function (s) {
          return '<tr data-id="' + esc(s.id) + '"><td>' + s.no + '</td><td class="l">' + esc(s.name) + (s.self ? ' <span class="cr-selfb">' + T.selfBadge + '</span> <button type="button" class="tool-link" data-do="ok">' + T.okName + '</button>' : '') + '<small class="cr-student-code">' + esc(studentCode(c, s)) + '</small></td><td class="cr-pin">' + esc(s.pin) + '</td><td class="cr-act"><button type="button" class="tool-link" data-do="result">' + SR.link + '</button> <button type="button" class="tool-link" data-do="rename">' + T.rename + '</button> <button type="button" class="tool-link" data-do="repin">' + T.newPin + '</button> <button type="button" class="tool-link" data-do="remove">' + T.remove + '</button></td></tr>';
        }).join('') + '</tbody></table></div>' : '<p class="cr-empty">' + (c.self_join ? T.emptyRoster : T.emptyRosterOff) + '</p>') +
        '<label class="cr-lbl" for="cr-add">' + T.addStu + '<small class="cr-hint">' + T.namesHint + '</small></label><textarea id="cr-add" rows="3"></textarea><p class="tool-actions"><button type="button" class="btn btn-outline" id="cr-addgo">' + T.add + '</button></p>' +
        '<details class="cr-dz"><summary>' + T.delClass + '</summary><p class="tool-mini">' + esc(T.sureDelClass(c.name)) + '</p><p><button type="button" class="btn btn-outline cr-danger" id="cr-del">' + T.delClass + '</button></p></details>' + msgBox('cr-msg');
      if ($('#cr-print')) {
        $('#cr-roster-xlsx').addEventListener('click', async function () {
          busy(this, true);
          var message = $('#cr-msg', body);
          message.textContent = '';
          try {
            var writer = await classroomWorkbookWriter();
            if (!message.isConnected) return;
            var rows = students.map(function (s) { return [s.name, studentCode(c, s), s.pin]; });
            downloadClassroomWorkbook(writer.rosterXlsx(SR.rosterSheet, [T.sname, SR.code, SR.pin], rows), SR.rosterFile, c);
          } catch (e) {
            if (message.isConnected) message.textContent = SR.rosterError;
          } finally {
            busy(this, false);
          }
        });
        $('#cr-print').addEventListener('click', function () { printSlips(c, students); });
      }
      $('#cr-sj').addEventListener('change', function () { patch({ self_join: this.checked }, this); });
      $('#cr-addgo').addEventListener('click', function () {
        var add = $('#cr-add').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        if (add.length) patch({ add: add }, this);
      });
      $('#cr-del').addEventListener('click', function () {
        if (!window.confirm(T.sureDelClass(c.name))) return;
        api('DELETE', '/v1/classes/' + c.id).then(function () { go('#/'); }).catch(function (e) { $('#cr-msg').textContent = errText(e); });
      });
    };
    var patch = function (b, btn) {
      busy(btn, true);
      api('PATCH', '/v1/classes/' + c.id, b).then(function (r) { Object.assign(c, r.class); draw(r.students); }).catch(function (e) { busy(btn, false); $('#cr-msg').textContent = errText(e); });
    };
    body.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-do]') : null; if (!b) return;
      var id = b.closest('tr').getAttribute('data-id'), s = students.filter(function (x) { return x.id === id; })[0]; if (!s) return;
      var k = b.getAttribute('data-do');
      if (k === 'result') {
        busy(b, true);
        api('POST', '/v1/classes/' + c.id + '/student-report-link', { sid: id }).then(function (r) {
          if (!body.isConnected) return;
          var url = location.origin + location.pathname + '#/ket-qua/' + r.sid + '/' + r.proof;
          var copy = navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject();
          return copy.then(function () { if (body.isConnected) $('#cr-msg', body).textContent = SR.copied; }, function () {
            if (body.isConnected) window.prompt(SR.link, url);
          });
        }).catch(function (e) { if (body.isConnected) $('#cr-msg', body).textContent = errText(e); })
          .finally(function () { busy(b, false); });
      }
      if (k === 'ok') patch({ confirm: [id] }, b);
      if (k === 'remove' && window.confirm(T.sureRemove(s.name))) patch({ remove: [id] }, b);
      if (k === 'repin' && window.confirm(T.sureNewPin(s.name))) patch({ repin: [id] }, b);
      if (k === 'rename') { var n = window.prompt(T.askName, s.name); if (n && n.trim() && n.trim() !== s.name) patch({ rename: [{ id: id, name: n }] }, b); }
    };
    draw(students);
  }
  async function printSlips(c, students) {
    if (d.documentElement.classList.contains('cr-printing')) return;
    var link = HW.replace(/^https?:\/\//, '').replace(/\/$/, '');
    var box = el('div', 'cr-slips'); box.id = 'cr-print-area';
    box.innerHTML = students.map(function (s) {
      return '<div class="cr-slip"><p class="cr-slip-h">' + T.slipHead + '</p><p><b>' + esc(studentCode(c, s)) + ' · ' + esc(s.name) + '</b></p><p>' + T.slipPin + ': <b class="cr-slip-pin">' + esc(s.pin) + '</b></p><p>' + T.slipGo + ': ' + esc(link) + '</p><p class="cr-slip-n">' + T.slipNote + '</p></div>';
    }).join('');
    d.body.appendChild(box); d.documentElement.classList.add('cr-printing');
    var tools = window.lmDocument;
    await tools.printFooter(box, tools.footerInfo({ url: HW, teacher: true }));
    var done = function () { d.documentElement.classList.remove('cr-printing'); box.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(function () { window.print(); setTimeout(function () { if (d.documentElement.classList.contains('cr-printing') && !window.matchMedia('print').matches) done(); }, 1500); }, 50);
  }

  /* ------------------------------------------------------------ 4. a new assignment */
  var LV_MIN = { NB: 1, TH: 2, VD: 4, VDC: 6 }, TF_MIN = { NB: 0.5, TH: 0.75, VD: 1.25, VDC: 2 };
  function minutesOf(it) {
    if (it.y === 'tf') { var v = Array.isArray(it.v) ? it.v : []; return v.length ? v.reduce(function (s, x) { return s + (TF_MIN[x] || 0.75); }, 0) : 3; }
    return LV_MIN[it.v] || 2;
  }
  function newHwView(classId, paperId) {
    app.innerHTML = top('<a href="#/lop/' + esc(classId) + '">' + T.backClass + '</a> · ') + '<p>' + T.loading + '</p>';
    Promise.all([api('GET', '/v1/classes/' + classId)]).then(function (res) {
      var c = res[0].class, nStu = res[0].students.length, g = parseInt(c.grade, 10) || 0, primary = g >= 1 && g <= 5;
      var today = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric' }).format(new Date());
      var kinds = primary ? ['free'] : ['home', 'test'];
      var step = function (i, inner, id, hidden) { return '<fieldset class="tool-set cr-step"' + (id ? ' id="' + id + '"' : '') + (hidden ? ' hidden' : '') + '><legend><span class="cr-sn">' + (i + 1) + '</span> ' + T.steps[i] + '</legend>' + inner + '</fieldset>'; };
      var chip = function (cls, data, label) { return '<button type="button" class="cr-chip ' + cls + '" ' + data + '>' + label + '</button>'; };
      var o = ownKit(), src = o ? o.source(paperId || '') : null;
      app.innerHTML = top('<a href="#/lop/' + esc(classId) + '">' + T.backClass + '</a> · ') + '<section class="tool cr-new"><h2>' + T.hwTitle + ' · ' + esc(c.name) + '</h2>' +
        step(0, '<div class="cr-kinds">' + kinds.map(function (m, i) {
          return '<label class="cr-kind"><input type="radio" name="nw-mode" value="' + m + '"' + (i === 0 ? ' checked' : '') + (kinds.length === 1 ? ' hidden' : '') + '><span><b>' + T.modes[m] + '</b><small>' + T.kindShort[m] + '</small></span></label>';
        }).join('') + '</div>' + (primary ? '<p class="tool-mini">' + T.freeNote + '</p>' : '')) +
        step(1, '<label class="cr-field">' + T.hwName + '<input type="text" id="nw-title" maxlength="120" value="' + esc(T.hwNameV(today)) + '"></label>' + (src ? src.html : '') +
          // the question picker of "Create a test" (assets/teacher.js): lessons, numbers or the level matrix, picking question by question
          '<div id="nw-bankbox"><div id="tq-app" class="nw-builder tq-assign"></div></div>' +
          '<p class="cr-est" id="nw-est"></p>') +
        step(2, '<div class="cr-chips">' + T.presets.map(function (p, i) { return chip('cr-pre', 'data-p="' + i + '"', p); }).join('') + '</div>' +
          '<div class="cr-two"><label class="cr-field">' + T.from + '<input type="datetime-local" id="nw-open"></label><label class="cr-field">' + T.to + '<input type="datetime-local" id="nw-close"></label></div>' +
          '<label class="cr-field">' + T.durL + '<input type="number" id="nw-dur" min="1" max="300" placeholder="' + T.durPh + '" inputmode="numeric"></label>', 'nw-home') +
        step(2, '<label class="cr-field">' + T.tStart + '<input type="datetime-local" id="nw-tstart"></label><div class="cr-chips">' + chip('cr-tpre', 'data-p="0"', Date.now() > at(19, 55, 0) ? T.tTomorrow : T.tTonight) + chip('cr-tpre', 'data-p="1"', T.tNow) + '</div>' +
          '<div class="cr-two"><label class="cr-field">' + T.tDur + '<input type="number" id="nw-tdur" min="1" max="300" value="15" inputmode="numeric"><span class="cr-chips">' + [15, 45, 90].map(function (m) { return chip('cr-tdur', 'data-d="' + m + '"', m + ' ' + T.mins); }).join('') + '</span></label>' +
          '<label class="cr-field">' + T.tLate + '<input type="number" id="nw-tlate" min="0" max="60" value="5" inputmode="numeric"></label></div>' +
          '<div class="cr-tl" id="nw-tl" aria-live="polite"></div>', 'nw-test', true) +
        step(3, '<label class="tool-check"><input type="checkbox" id="nw-pin"' + (primary ? '' : ' checked') + '> ' + T.pinL + '</label>' +
          '<label class="tool-check"><input type="checkbox" id="nw-shuf" checked> ' + T.shufL + '</label>' +
          (primary ? '' : '<label class="tool-check"><input type="checkbox" id="nw-away"> ' + T.trackAwayL + '</label>') +
          '<label class="cr-field cr-inline">' + T.keyL + '<select id="nw-key"><option value="submit" selected>' + T.keyO.submit + '</option><option value="close">' + T.keyO.close + '</option></select></label>', 'nw-opt') +
        step(3, '<p class="cr-sub">' + T.testFixedH + '</p><ul class="cr-fixed">' + T.testFixed.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>', 'nw-topt', true) +
        '<p id="nw-summary" aria-live="polite"></p><p class="tool-actions"><button type="button" class="btn" id="nw-go" aria-describedby="nw-summary">' + (primary ? T.give : T.giveHw) + '</button></p>' + msgBox('nw-msg') + '</section>';
      var builder = window.lmTestBuilder ? window.lmTestBuilder($('#tq-app'), { bank: BANK, grade: 'g' + g, onChange: function () { est(); } }) : null;
      var setWin = function (a, b, el) { $('#nw-open').value = toInput(a); $('#nw-close').value = toInput(b); $$('.cr-pre').forEach(function (x) { x.classList.toggle('on', x === el); }); est(); };
      var late = Date.now() > at(20, 0, 0), sunday = (7 - new Date().getDay()) % 7 || (late ? 7 : 0);
      var pb = function (i) { return $('.cr-pre[data-p="' + i + '"]'); };
      var presets = [
        function () { setWin(Date.now(), at(21, 0, 0), pb(0)); },
        function () { setWin(Date.now(), at(21, 0, 1), pb(1)); },
        function () { setWin(Date.now(), at(23, 59, sunday), pb(2)); },
        function () { setWin(Date.now(), at(21, 0, 7), pb(3)); }
      ];
      ['nw-open', 'nw-close'].forEach(function (id) { $('#' + id).addEventListener('input', function () { $$('.cr-pre').forEach(function (x) { x.classList.remove('on'); }); }); });
      if (late) $('.cr-pre[data-p="0"]').hidden = true;      // "until 21:00 tonight" makes no sense after 20:00
      if (primary) presets[3](); else presets[1]();
      $$('.cr-pre').forEach(function (b) { b.addEventListener('click', function () { presets[+b.getAttribute('data-p')](); }); });
      /* a test: start time + time allowed + a few minutes to come in late = closing time */
      var tPresets = [
        function () { $('#nw-tstart').value = toInput(at(20, 0, Date.now() > at(19, 55, 0) ? 1 : 0)); testTimes(); },
        function () { $('#nw-tstart').value = toInput(Date.now()); testTimes(); }
      ];
      $$('.cr-tpre').forEach(function (b) { b.addEventListener('click', function () { tPresets[+b.getAttribute('data-p')](); }); });
      $$('.cr-tdur').forEach(function (b) { b.addEventListener('click', function () { $('#nw-tdur').value = b.getAttribute('data-d'); testTimes(); }); });
      function testWin() {
        var st = fromInput($('#nw-tstart').value), dm = parseInt($('#nw-tdur').value, 10) || 0, lm = Math.max(0, Math.min(60, parseInt($('#nw-tlate').value, 10) || 0));
        return { open: st, dur: dm, close: st + (lm + dm) * 60e3, last: st + lm * 60e3 };
      }
      function testTimes() {
        var w = testWin(), box = $('#nw-tl');
        box.innerHTML = isNaN(w.open) || w.dur < 1 ? '' : timeline(w.open, w.last, w.close, w.dur);
        $$('.cr-tdur').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-d') === w.dur); });
        est();
      }
      tPresets[0]();
      ['nw-tstart', 'nw-tdur', 'nw-tlate'].forEach(function (id) { $('#' + id).addEventListener('input', testTimes); });
      function kind() { return ($('input[name="nw-mode"]:checked') || {}).value || 'home'; }
      function showKind() {
        var t = kind() === 'test', ti = $('#nw-title');
        $('#nw-home').hidden = t; $('#nw-test').hidden = !t; $('#nw-opt').hidden = t; $('#nw-topt').hidden = !t;
        if (ti.value === T.hwNameV(today) || ti.value === T.testNameV(today)) ti.value = t ? T.testNameV(today) : T.hwNameV(today);   // only if the teacher has not typed a title
        $('#nw-go').textContent = primary ? T.give : t ? T.giveTest : T.giveHw;
        est();
      }
      $$('input[name="nw-mode"]').forEach(function (r) { r.addEventListener('change', showKind); });
      function est() {
        var box = $('#nw-est'); if (!box) return;
        var mode = kind(), times = mode === 'test' ? testWin() : { open: fromInput($('#nw-open').value), close: fromInput($('#nw-close').value) };
        var schedule = times.close > times.open ? fmtDT(times.open, true) + ' → ' + fmtDT(times.close, true) : T.errs.bad_time;
        $('#nw-summary').textContent = c.name + ' · ' + T.modes[mode] + ' · ' + schedule;
        if (src && src.mine()) { var pm = src.minutes(minutesOf); box.textContent = pm ? T.est(pm) : ''; return; }
        if (!builder || !builder.ready()) { box.textContent = ''; return; }
        var mins = builder.estimate(minutesOf);
        var t = kind() === 'test', win = (fromInput($('#nw-close').value) - fromInput($('#nw-open').value)) / 60e3, lim = t ? testWin().dur : parseInt($('#nw-dur').value, 10) || 0;
        box.textContent = mins ? T.est(mins) + (mins > 60 && !t ? T.estLong : '') + (lim > 0 && lim < mins ? T.estShort : !t && win > 0 && win < mins ? T.estWin : '') : '';
      }
      ['nw-open', 'nw-close', 'nw-dur'].forEach(function (id) { $('#' + id).addEventListener('input', est); });
      if (src) src.bind(function () {
        var ti = $('#nw-title'), t = src.mine() && src.title();
        if (t && (ti.value === T.hwNameV(today) || ti.value === T.testNameV(today) || ti.getAttribute('data-auto') === ti.value)) { ti.value = t; ti.setAttribute('data-auto', t); }
        est();
      });
      var invalidField;
      function clearProblem() {
        if (!invalidField) return;
        invalidField.removeAttribute('aria-invalid');
        invalidField.removeAttribute('aria-describedby');
        invalidField = null;
        $('#nw-problem').remove();
      }
      function problem(field, message) {
        var note = el('p', 'tool-msg');
        note.id = 'nw-problem';
        note.textContent = message;
        var group = field.closest('#nw-tree, .cr-field') || field.parentElement;
        group.parentNode.insertBefore(note, group);
        invalidField = field;
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', note.id);
        field.focus({ preventScroll: true });
        field.scrollIntoView({ block: 'center' });
      }
      var editor = $('#nw-go').closest('section');
      editor.addEventListener('input', clearProblem);
      editor.addEventListener('click', function (e) {
        if (e.target.closest('button:not(#nw-go)')) clearProblem();
      });
      $('#nw-go').addEventListener('click', function () {
        clearProblem();
        var btn = this, msg = $('#nw-msg'), list = [], paper = src && src.mine();
        if (paper) {
          if (!src.paper()) return problem(src.select(), o.O.needPaper);
          list = src.paper().items;
        }
        else if (!builder || !builder.ready()) return problem(builder ? builder.field('grade') : btn, builder ? T.needLesson : T.loadErr);
        msg.textContent = '';
        if (!paper) {
          var got = builder.collect(40);
          if (got.error === 'lessons') return problem(builder.field('lessons'), T.needLesson);
          if (got.error) return problem(builder.field('counts'), (got.notes && got.notes.length ? got.notes.join(' ') + ' ' : '') + T.needCount);
          list = got.items;
          if (list.length > 80) return problem(builder.field('counts'), T.tooManyQ(list.length));
        }
        var mode = kind(), test = mode === 'test', tw = testWin();
        var open = test ? tw.open : fromInput($('#nw-open').value), close = test ? tw.close : fromInput($('#nw-close').value);
        if (test && !(tw.dur >= 1)) return problem($('#nw-tdur'), T.errs.need_duration);
        if (!(close > open)) return problem($(test ? '#nw-tstart' : isNaN(open) ? '#nw-open' : '#nw-close'), T.errs.bad_time);
        busy(btn, true); msg.textContent = T.loading;
        api('POST', '/v1/assignments', {
          class_id: classId, title: $('#nw-title').value, lang: vi ? 'vi' : 'en', bank: paper ? '' : builder.bankId(), mode: mode,
          open_at: open, close_at: close, duration_min: test ? tw.dur : parseInt($('#nw-dur').value, 10) || 0,
          require_pin: test || $('#nw-pin').checked, show_key: test ? 'close' : $('#nw-key').value, shuffle: test || $('#nw-shuf').checked,
          track_away: mode === 'home' && $('#nw-away').checked,
          items: paper ? list : list.map(function (it) { var o = { y: it.y, q: it.q, k: it.k, e: it.e || '', lt: builder.lessonTitle(it.l) }; if (it.o) o.o = it.o; if (it.c) o.c = it.c; if (it.x) o.x = 1; if (it.v) o.v = it.v; return o; })
        }).then(function (r) { if (!paper) builder.remember(list); location.hash = '#/bai/' + r.assignment.code + '/gui'; })
          .catch(function (e) { busy(btn, false); msg.textContent = errText(e); });
      });
      est();
    }).catch(function (e) { app.innerHTML = top('<a href="#/lop/' + esc(classId) + '">' + T.backClass + '</a> · ') + '<p class="tool-msg">' + (e && e.error ? errText(e) : T.loadErr) + '</p>'; });
  }

  /* ------------------------------------------------------------ 5. one assignment: send it, follow it */
  function shareHtml(a, cls, selfJoin) {
    var link = HW + '?m=' + a.code, qr = $('#cr-qr');
    return '<section class="tool cr-share" id="cr-share"><h3>' + T.shareH + '</h3><p class="cr-thanks">' + T.setThanks + '</p><p class="tool-mini">' + T.shareLead + '</p><p class="cr-code">' + a.code + '</p>' +
      '<p class="cr-linkline"><a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(link.replace(/^https?:\/\//, '')) + '</a></p>' +
      '<label class="cr-lbl" for="cr-zalo">' + T.zalo + '</label><textarea id="cr-zalo" rows="5">' + esc(T.msg(a, link, cls, fmtDT(a.open_at, true), fmtDT(a.close_at, true), fmtDT(a.close_at - a.duration_min * 60e3)) + (selfJoin ? '\n' + T.msgSelf : '')) + '</textarea>' +
      '<p class="tool-actions"><button type="button" class="btn" id="cr-cm">' + T.copyMsg + '</button><button type="button" class="btn btn-outline" id="cr-cl">' + T.copyLink + '</button></p>' +
      (qr ? '<details class="cr-qrd"><summary>' + T.qrH + '</summary><figure class="cr-qr">' + qr.innerHTML + '<figcaption>' + T.scan + '</figcaption></figure></details>' : '') + '</section>';
  }
  function bindShare(a) {
    var link = HW + '?m=' + a.code;
    $('#cr-cl').addEventListener('click', function () { copyText(link, $('#cr-cl'), T.copyLink); });
    $('#cr-cm').addEventListener('click', function () { copyText($('#cr-zalo').value, $('#cr-cm'), T.copyMsg); });
  }
  var MAXP = { mc: 0.25, tf: 1, sa: 0.5 };
  function numVal(s) { s = String(s).replace(/\s/g, '').replace(',', '.'); return s === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? NaN : Number(s); }
  function has(it, a) { a = a == null ? '' : String(a); return it.y === 'tf' ? /[TF]/.test(a) : a.trim() !== ''; }
  function pts(it, a) {
    if (!has(it, a)) return 0; a = String(a);
    if (it.y === 'mc') return a === it.k ? 0.25 : 0;
    if (it.y === 'tf') { var c = 0; for (var j = 0; j < 4; j++) if (a.charAt(j) === it.k.charAt(j)) c++; return [0, 0.1, 0.25, 0.5, 1][c]; }
    var v = numVal(a), w = numVal(it.k);
    if (!isNaN(v) && !isNaN(w)) return Math.abs(v - w) < 1e-9 ? 0.5 : 0;
    return a.toLowerCase().replace(/\s/g, '').replace(/,/g, '.') === String(it.k).toLowerCase().replace(/\s/g, '').replace(/,/g, '.') ? 0.5 : 0;
  }
  /* the assignment as a paper test + answers and explanations, for lmPaper (assets/paper.js). Questions keep the teacher's order and
     numbers, the same as on the results board; everything that came from the server goes through safe(). */
  var LVS = ['NB', 'TH', 'VD', 'VDC'];
  function lvOf(it) { var v = it.v; if (!v) return ''; if (typeof v === 'string') return LVS.indexOf(v) >= 0 ? v : ''; var b = ''; v.forEach(function (x) { if (LVS.indexOf(x) > LVS.indexOf(b)) b = x; }); return b; }
  function paperDocs(a, items, cls) {
    var sub = [esc(cls), esc(T.modes[a.mode] || ''), T.nQ(items.length)].filter(Boolean).join(' · ');
    var test = ['<header class="tq-head"><h2>' + esc(a.title) + '</h2><p>' + sub + '</p><p class="tq-fields"><span>' + T.pName + ': <i></i></span><b class="tq-code">' + T.code + ' ' + esc(a.code) + '</b></p></header>'];
    var key = ['<header class="tq-head"><h2>' + T.keyH + '</h2><p>' + esc(a.title) + ' · ' + esc(cls) + ' · ' + T.code + ' ' + esc(a.code) + '</p></header>'], ex = [], lvc = {};
    ['mc', 'tf', 'sa', 'es'].forEach(function (y) {
      var idx = []; items.forEach(function (it, i) { if (it.y === y) idx.push(i); });
      if (!idx.length) return;
      var language = vi ? 'vi' : 'en', parts = window.lmDocumentParts, py = y === 'es' ? 'tl' : y;   // written answers are part IV ("tl") on paper
      var title = parts.part(language, py, idx.length).title;
      test.push(parts.heading(language, py, idx.length));
      var cells = [];
      ex.push('<h3 class="lp-h" data-kwn>' + title + '</h3>');
      idx.forEach(function (i, j) {
        var it = items[i], ans = String(it.k), lv = lvOf(it), number = j + 1;
        var body = '<div class="tq-stem"><b>' + T.q + ' ' + number + (y === 'es' ? ' (' + fmt(it.p) + (vi ? ' điểm' : it.p === 1 ? ' point' : ' points') + ')' : '') + '.</b> ' + safe(it.q) + '</div>';
        if (y === 'es') { ans = vi ? 'xem hướng dẫn chấm' : 'see the marking guide'; body += '<div class="tq-space"></div>'; }
        if (y === 'mc') body += '<div class="tq-opts c' + (it.c || 1) + '">' + (it.o || []).map(function (o, n) { return '<span><b>' + 'ABCD'[n] + '.</b> ' + safe(o) + '</span>'; }).join('') + '</div>';
        else if (y === 'tf') {
          body += '<table class="tq-tf"><thead><tr><th></th><th>' + T.tT + '</th><th>' + T.tF + '</th></tr></thead><tbody>' + (it.o || []).map(function (o, n) { return '<tr><td><b>' + 'abcd'[n] + ')</b> ' + safe(o) + '</td><td><i></i></td><td><i></i></td></tr>'; }).join('') + '</tbody></table>';
          ans = ans.split('').map(function (x, n) { return 'abcd'[n] + ') ' + (x === 'T' ? T.tT : T.tF); }).join('; ');
        } else if (y === 'sa') body += '<p class="tq-ans">' + T.ansF + ': <i></i></p>';
        test.push('<div class="tq-q">' + body + '</div>');
        if (lv) lvc[lv] = (lvc[lv] || 0) + 1;
        cells.push('<span><b>' + number + '.</b> ' + esc(ans) + (lv ? ' <small class="tq-kv">' + lv + '</small>' : '') + '</span>');
        ex.push('<div class="lp-ex"><p class="lp-exh">' + T.q + ' ' + number + '. ' + T.ansIs + ': ' + esc(ans) + (it.lt || lv ? ' <small>(' + [it.lt ? esc(it.lt) : '', lv ? T.lvN[lv] : ''].filter(Boolean).join(' · ') + ')</small>' : '') + '</p>' + (it.e ? '<div class="lp-exb">' + safe(it.e) + '</div>' : '') + '</div>');
      });
      key.push('<div><p class="tq-kt"><b>' + title + '</b></p><div class="tq-kg' + (y === 'mc' ? '' : ' wide') + '">' + cells.join('') + '</div></div>');
    });
    var lvs = LVS.filter(function (l) { return lvc[l]; });
    if (lvs.length) key.push('<p class="tq-src"><b>' + T.mxLine + ':</b> ' + lvs.map(function (l) { return T.lvN[l] + ' ' + lvc[l]; }).join(' · ') + '.</p>');
    if (ex.length) key = key.concat(['<h3 class="lp-h" data-kwn>' + T.exH + '</h3>'], ex);
    return [{ blocks: test, code: a.code, duration: a.mode === 'test' && a.duration_min ? a.duration_min + (vi ? ' phút' : ' minutes') : '' }, { blocks: key, key: true, label: T.keyLbl }];
  }
  /* still on this assignment's page (and not on its edit form) */
  function onHw(code) { var h = location.hash; return h.indexOf('#/bai/' + code) === 0 && !/\/sua$/.test(h); }
  var edited = null;   // { code, resend }: set by the edit form, read once by the assignment page
  function hwView(code, returnWeek) {
    var share = /\/gui$/.test(location.hash), paperOn = share, paperEl = null;   // straight after setting it, the teacher sees the test as a PDF
    var just = edited && edited.code === code ? edited : null; edited = null;
    if (just && just.resend) share = true;   // new times: the message for the class group has changed, so it is shown again
    app.innerHTML = top() + '<p>' + T.loading + '</p>';
    var load = function () {
      return api('GET', '/v1/assignments/' + code).then(function (r) { if (onHw(code)) draw(r); return r; }).catch(function (e) { if (onHw(code)) app.innerHTML = top() + '<p class="tool-msg">' + errText(e) + '</p>'; });
    };
    var draw = function (r) {
      var a = r.assignment, items = r.items, now = r.now, s = stateOf(a, now), free = a.mode === 'free', test = a.mode === 'test', trackAway = test || a.track_away;
      var by = {}; r.attempts.forEach(function (x) { by[x.student_id] = x; });
      var rows = r.students.filter(function (st) { return st.active || by[st.id]; }).map(function (st) {
        var x = by[st.id], k = !x || !x.started_at ? (x && x.pin_locked ? 'locked' : 'none') : !x.submitted_at ? 'work' : x.late ? 'late' : x.auto ? 'auto' : 'done';
        return { st: st, x: x, k: k, s10: x && x.submitted_at && x.max ? x.score / x.max * 10 : null };
      });
      var done = rows.filter(function (w) { return w.s10 != null; }), xs = done.map(function (w) { return w.s10; }).sort(function (p, q) { return p - q; }), n = xs.length;
      var mean = n ? xs.reduce(function (p, q) { return p + q; }, 0) / n : 0, med = n ? (n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2) : 0;
      var stat = function (l, v) { return '<div class="sc-stat"><b>' + v + '</b><span>' + l + '</span></div>'; };
      var cnt = function (k) { return rows.filter(function (w) { return w.k === k; }).length; };
      // per question: share of points won by those who handed in, and the wrong option chosen most
      // a follow-up gives each student their own set (x.ord), and written answers count once they are marked
      var inSet = function (x, i) { return !x.ord || x.ord.indexOf(i) !== -1; };
      var marked = function (x, i) { var g = x.essay && x.essay[i]; return g && typeof g.p === 'number' ? g.p : null; };
      var qs = items.map(function (it, i) {
        var got = 0, m = 0, opt = {};
        done.forEach(function (w) {
          if (!inSet(w.x, i)) return;
          if (it.y === 'es') { var g = marked(w.x, i); if (g != null) { got += g / it.p; m++; } return; }
          var ans = w.x.answers[i]; got += pts(it, ans) / MAXP[it.y]; m++; if (it.y === 'mc' && ans) opt[ans] = (opt[ans] || 0) + 1;
        });
        return { i: i, it: it, pc: m ? Math.round(100 * got / m) : null, opt: opt };
      });
      var o = ownKit(), hasEs = items.some(function (it) { return it.y === 'es'; }), waitN = o ? o.waitingOf(r) : 0;
      var worst = qs.filter(function (q) { return q.pc != null && q.pc < 100 && q.it.y !== 'es'; }).sort(function (p, q) { return p.pc - q.pc; }).slice(0, 3);
      var cell = function (it, x, i, sub) {
        if (!inSet(x, i)) return '<td class="na">–</td>';
        if (it.y === 'es') {
          var g = marked(x, i), ph = (x.photos || []).filter(function (p) { return p.i === i; }).length;
          if (g != null) { var f = g / it.p; return '<td class="' + (f >= 1 ? 'ok' : f > 0 ? 'half' : 'no') + ' es">' + fmt(g) + '</td>'; }
          return ph ? (sub ? '<td class="wait">…</td>' : '<td class="on"></td>') : '<td class="' + (sub ? 'no' : '') + '">·</td>';
        }
        var ans = x.answers[i];
        if (!has(it, ans)) return '<td class="' + (sub ? 'no' : '') + '">·</td>';
        if (!sub) return '<td class="on"></td>';
        var p = pts(it, ans) / MAXP[it.y]; return '<td class="' + (p >= 1 ? 'ok' : p > 0 ? 'half' : 'no') + '">' + (p >= 1 ? '✓' : p > 0 ? '½' : '✗') + '</td>';
      };
      var active = rows.filter(function (w) { return w.st.active; }).length, notDone = rows.filter(function (w) { return w.st.active && w.s10 == null; });
      var bandOf = function (v) { return v < 5 ? 0 : v < 6.5 ? 1 : v < 8 ? 2 : 3; }, bandN = [0, 0, 0, 0]; xs.forEach(function (v) { bandN[bandOf(v)]++; });
      var distHtml = test && n ? '<h3>' + T.dist + '</h3><div class="cr-dist">' + T.bands.map(function (l, i) { return '<div class="cr-bar b' + i + '"><span>' + l + '</span><i style="width:' + Math.round(100 * bandN[i] / n) + '%"></i><b>' + bandN[i] + '</b></div>'; }).join('') + '</div>' : '';
      var fixHtml = worst.length && n < 3 ? '<h3>' + T.fix + '</h3><p class="tool-mini">' + T.fixWait + '</p>' : worst.length ? '<h3>' + T.fix + '</h3><p class="tool-mini">' + T.fixLead + '</p>' + worst.map(function (q) {
          var it = q.it, wrong = it.y === 'mc' ? Object.keys(q.opt).filter(function (L) { return L !== it.k; }).sort(function (p, z) { return q.opt[z] - q.opt[p]; }) : [];
          return '<section class="jn-q cr-fixq"><div class="jn-stem"><b>' + T.q + ' ' + (q.i + 1) + '</b> · ' + q.pc + T.right + (it.lt ? ' · ' + T.topic + ': ' + esc(it.lt) : '') + '<div>' + safe(it.q) + '</div></div>' +
            (it.y === 'mc' ? '<div class="jn-opts c' + (it.c || 1) + '">' + it.o.map(function (o, k) { var L = 'ABCD'[k]; return '<div class="jn-o' + (L === it.k ? ' ok' : L === wrong[0] ? ' no' : '') + '"><b>' + L + '.</b> <span>' + safe(o) + '</span> <i>(' + T.nPick(q.opt[L] || 0) + ')</i></div>'; }).join('') + '</div>' : '') +
            (it.e ? '<div class="jn-expl">' + safe(it.e) + '</div>' : '') + '</section>';
        }).join('') : '';
      var remindHtml = !test && s === 'open' && notDone.length && r.attempts.length ? '<section class="tool cr-remind"><h3>' + T.remindH + ' (' + notDone.length + ')</h3><p class="tool-mini">' + T.remindLead + '</p><p>' + notDone.map(function (w) { return esc(w.st.name); }).join(', ') + '</p>' +
        '<textarea id="cr-rmsg" rows="3">' + esc(T.remindMsg(a, notDone.length, fmtDT(a.close_at, true), HW + '?m=' + a.code)) + '</textarea><p class="tool-actions"><button type="button" class="btn btn-outline" id="cr-rcp">' + T.remindCopy + '</button></p></section>' : '';
      var dur = function (x) { return x && x.submitted_at && x.started_at ? Math.max(1, Math.round((x.submitted_at - x.started_at) / 60e3)) + ' ' + T.mins : ''; };
      app.innerHTML = top('<a href="#/lop/' + esc(a.class_id) + (returnWeek ? '/bao-cao/' + returnWeek : '') + '">' + (returnWeek ? R.back : T.backClass) + '</a> · ') +
        '<h2 class="cr-h">' + esc(a.title) + '</h2>' +
        '<p class="cr-meta"><span class="cr-kb k-' + esc(a.mode) + '">' + esc(T.modes[a.mode] || '') + '</span> <span class="cr-badge cr-' + s + '">' + T.st[s] + '</span> <span>' + esc(r.class.name) + ' · ' + T.code + ' <b>' + a.code + '</b></span></p>' +
        (test ? '<div class="cr-tl cr-tlb">' + timeline(a.open_at, a.close_at - a.duration_min * 60e3, a.close_at, a.duration_min) + '</div>'
          : '<p class="cr-when">' + T.opens + ' <b>' + esc(fmtDT(a.open_at, true)) + '</b> → ' + T.due + ' <b>' + esc(fmtDT(a.close_at, true)) + '</b>' + (a.duration_min ? ' · ' + esc(T.perMax(a.duration_min)) : '') + '</p>') +
        (just ? '<p class="cr-saved" role="status">' + T.edSaved + (just.resend && s !== 'closed' ? ' ' + T.edResend : '') + '</p>' : '') +
        '<div class="cr-bar2">' + (s !== 'closed' && !share ? '<button type="button" class="btn" id="cr-sh">' + T.reshare + '</button>' : '') + '<a class="btn btn-outline" id="cr-ed" href="#/bai/' + esc(a.code) + '/sua">' + T.editBtn + '</a>' + (window.lmPaper ? '<button type="button" class="btn btn-outline" id="cr-pp" aria-expanded="' + paperOn + '">' + (paperOn ? T.paperHide : T.paperShow) + '</button>' : '') + '<button type="button" class="btn btn-outline" id="cr-rf">↻ ' + T.refresh + '</button></div>' +
        (o && (hasEs || (!free && !a.own && n && items.some(function (it) { return it.y !== 'es'; }))) ? '<div class="cr-bar2 own-bar">' +
          (hasEs ? '<a class="btn' + (waitN ? '' : ' btn-outline') + '" href="#/bai/' + esc(a.code) + '/cham">' + o.O.gradeBtn(waitN) + '</a>' : '') +
          (!free && !a.own && n && items.some(function (it) { return it.y !== 'es'; }) ? '<a class="btn btn-outline" href="#/bai/' + esc(a.code) + '/chua">' + o.O.fuBtn + '</a>' : '') + '</div>' : '') +
        (s !== 'closed' ? '<details class="cr-more"><summary>' + T.adjust + '</summary><p class="cr-chips"><span class="cr-ext-l">' + T.extend + ':</span> ' + (test ? T.extT : T.extH).map(function (t, i) { return '<button type="button" class="cr-chip" data-ext="' + (test ? ['5', '15'][i] : ['60', '1440'][i]) + '">' + t + '</button>'; }).join('') + '</p>' +
          '<p><button type="button" class="btn btn-outline" id="cr-close">' + T.closeNow + '</button></p></details>' : '') +
        (share ? shareHtml(a, r.class.name, r.class.self_join) : '<div id="cr-sharebox"></div>') + '<div id="cr-paperbox"></div>' +
        '<h3>' + T.board + '</h3><p class="tool-mini cr-focus">' + (T.focus[a.mode] || T.focus.home) + '</p>' + (s === 'soon' && !r.attempts.length ? '<p>' + T.waitOpen + '</p>' : '') +
        // four numbers at most; who is still working or has not started is one short line under them
        '<div class="sc-stats cr-stats">' + stat(T.sum.n, n + '/' + active) + (test
            ? (n ? stat(T.sum.mean, fmt(mean)) + stat(T.sum.range, n > 1 ? fmt(xs[0]) + '–' + fmt(xs[n - 1]) : fmt(xs[0])) + stat(T.sum.pass, Math.round(100 * xs.filter(function (v) { return v >= 5; }).length / n) + '%') : '')
            : stat(T.sum.todo, cnt('none') + cnt('locked')) + (!free && n ? stat(T.sum.mean, fmt(mean)) : '')) + '</div>' +
        '<p class="cr-live">' + T.nowLine(cnt('work'), cnt('none') + cnt('locked'), test) + (waitN ? ' · ' + o.O.waitLine(waitN) : '') + '</p>' +
        (test ? distHtml : remindHtml + fixHtml) +
        (free ? '<p class="tool-mini">' + T.freeHide + '</p>' : '') +
        '<div class="cr-scroll"><table class="lv-board cr-board"><thead><tr><th>' + T.no + '</th><th class="l">' + T.sname + '</th><th class="l">' + T.status + '</th>' + (free ? '' : '<th>' + T.score + '</th>') + '<th>' + T.time + '</th>' + (trackAway ? '<th title="' + esc(T.awayTip) + '">' + T.away + '</th>' : '') +
        items.map(function (it, i) { return '<th><span class="k-' + it.y + '">' + (i + 1) + '</span></th>'; }).join('') + '<th></th></tr></thead><tbody>' +
        rows.map(function (w) {
          var x = w.x, sub = !!(x && x.submitted_at);
          return '<tr data-id="' + esc(w.st.id) + '" data-n="' + esc(w.st.name) + '"><td>' + w.st.no + '</td><td class="l">' + esc(w.st.name) + '</td><td class="l cr-s-' + w.k + '">' + (w.k === 'none' && !test ? T.sum.todo : T.s[w.k]) + '</td>' + (free ? '' : '<td class="s">' + (w.s10 != null ? fmt(w.s10) : '') + '</td>') + '<td class="cr-t">' + dur(x) + '</td>' + (trackAway ? '<td class="cr-away' + (x && x.away >= 3 ? ' hi' : '') + '">' + (x && x.started_at ? x.away || 0 : '') + '</td>' : '') +
            items.map(function (it, i) { return x && x.started_at ? (free && sub ? '<td class="on"></td>' : cell(it, x, i, sub)) : '<td></td>'; }).join('') +
            '<td class="cr-act">' + (x ? '<button type="button" class="tool-link" data-reset="1">' + (w.k === 'locked' ? T.unlock : T.reset) + '</button>' : '') + '</td></tr>';
        }).join('') + '</tbody>' + (n ? '<tfoot><tr><td></td><td class="l">' + T.right + '</td><td></td>' + (free ? '' : '<td></td>') + '<td></td>' + (trackAway ? '<td></td>' : '') + qs.map(function (q) { return '<td class="' + (q.pc != null && q.pc < 50 ? 'lo' : '') + '">' + (q.pc == null ? '' : q.pc) + '</td>'; }).join('') + '<td></td></tr></tfoot>' : '') + '</table></div>' +
        (r.attempts.length ? '<p class="cr-legend">' + (free ? T.legendFree : T.legend) + (o && hasEs && !free ? ' ' + o.O.legendEs : '') + (o && a.own ? ' ' + o.O.legendNa : '') + '</p>' : '') +
        (test ? fixHtml : '') +
        (!free && n ? '<p class="tool-actions"><button type="button" class="btn btn-outline" id="cr-copy">' + T.copyScores + '</button><button type="button" class="btn btn-outline" id="cr-csv">' + T.csv + '</button>' + (SC ? '<button type="button" class="btn" id="cr-tosc">' + T.toSc + '</button>' : '') + '</p>' : '') +
        '<details class="cr-dz"><summary>' + T.delHwH + '</summary><p class="tool-mini">' + T.sureDelHw + '</p><p><button type="button" class="btn btn-outline cr-danger" id="cr-delhw">' + T.delHw + '</button></p></details>' + msgBox('cr-msg');
      drawMath(app);
      if (share) bindShare(a);
      // the test itself, as A4 pages + PDF: made once, then moved back in each time the board refreshes
      if (paperOn && window.lmPaper && $('#cr-paperbox')) {
        if (!paperEl) {
          var pp = window.lmPaper.make({ docs: paperDocs(a, items, r.class.name), file: window.lmPaper.slug(a.title || (vi ? 'Bài tập' : 'Assignment'), a.code), title: a.title, kind: a.mode === 'test' ? 'test' : 'document', teacher: true });
          paperEl = el('section', 'cr-paper', '<h3>' + T.paperH + '</h3><p class="tool-mini">' + T.paperLead + (a.shuffle ? T.paperShuf : '') + '</p>');
          paperEl.appendChild(pp.el);
        }
        $('#cr-paperbox').appendChild(paperEl);
      }
      var on = function (id, fn) { var b = $('#' + id); if (b) b.addEventListener('click', fn); };
      on('cr-pp', function () { paperOn = !paperOn; draw(r); var b = $('#cr-paperbox'); if (paperOn && b) b.scrollIntoView({ block: 'start' }); });
      on('cr-rf', load);
      on('cr-rcp', function () { copyText($('#cr-rmsg').value, $('#cr-rcp'), T.remindCopy); });
      on('cr-sh', function () { share = true; draw(r); $('#cr-share').scrollIntoView({ block: 'start' }); });
      on('cr-close', function () { if (window.confirm(T.sureClose)) api('PATCH', '/v1/assignments/' + code, { close_now: true }).then(load).catch(function (e) { $('#cr-msg').textContent = errText(e); }); });
      $$('[data-ext]').forEach(function (b) {
        b.addEventListener('click', function () {
          var add = +b.getAttribute('data-ext') * 60e3, base = Math.max(a.close_at, Date.now());
          api('PATCH', '/v1/assignments/' + code, { close_at: base + add }).then(load).catch(function (e) { $('#cr-msg').textContent = errText(e); });
        });
      });
      on('cr-delhw', function () { if (window.confirm(T.sureDelHw)) api('DELETE', '/v1/assignments/' + code).then(function () { go('#/lop/' + a.class_id); }).catch(function (e) { $('#cr-msg').textContent = errText(e); }); });
      var lines = function (sep) { return done.map(function (w) { return w.st.name + sep + fmt(w.s10); }); };
      on('cr-copy', function () { copyText(lines('\t').join('\n'), $('#cr-copy'), T.copyScores); });
      on('cr-csv', function () {
        var q = function (v) { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
        var csv = [[T.no, T.sname, T.status, T.score].concat(trackAway ? [T.away] : [], items.map(function (it, i) { return T.q + (i + 1); })).map(q).join(',')].concat(rows.map(function (w) {
          return [w.st.no, w.st.name, (w.k === 'none' && !test ? T.sum.todo : T.s[w.k]), w.s10 != null ? fmt(w.s10) : ''].concat(trackAway ? [w.x && w.x.started_at ? w.x.away || 0 : ''] : [], items.map(function (it, i) { return !w.x || !inSet(w.x, i) ? '' : it.y === 'es' ? (marked(w.x, i) != null ? fmt(marked(w.x, i)) : '') : w.x.answers[i] != null ? w.x.answers[i] : ''; })).map(q).join(',');
        })).join('\r\n');
        var b = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }), lk = el('a');
        lk.href = URL.createObjectURL(b); lk.download = 'lemonmath-' + a.code + '.csv'; d.body.appendChild(lk); lk.click(); lk.remove();
      });
      on('cr-tosc', function () { try { sessionStorage.setItem('lm-sc-prefill', JSON.stringify({ rows: lines('\t') })); } catch (e) {} location.href = SC + '#sc-app'; });
      $$('[data-reset]').forEach(function (b) {
        b.addEventListener('click', function () {
          var tr = b.closest('tr');
          if (window.confirm(T.sureReset(tr.getAttribute('data-n')))) api('POST', '/v1/assignments/' + code + '/reset', { student_id: tr.getAttribute('data-id') }).then(load).catch(function (e) { $('#cr-msg').textContent = errText(e); });
        });
      });
      clearInterval(timer);
      if (s !== 'closed' || now - a.close_at < 20 * 60e3) timer = setInterval(function () { if (d.visibilityState === 'visible' && onHw(code)) load(); }, 30000);
    };
    load();
  }

  /* ------------------------------------------------------------ 5b. edit an assignment after setting it
     Title, timetable and options. The questions and the kind of assignment stay (marks must keep matching them).
     Once a student has started, the server keeps the start put and never lets time shrink; the form shows those
     limits before the teacher tries. Only fields that really changed are sent (the form's clock has no seconds). */
  function editView(code) {
    var back = '#/bai/' + code, here = back + '/sua';
    app.innerHTML = top('<a href="' + back + '">' + T.backHw + '</a> · ') + '<p>' + T.loading + '</p>';
    api('GET', '/v1/assignments/' + code).then(function (r) {
      if (location.hash !== here) return;
      var a = r.assignment, now = r.now, test = a.mode === 'test', home = a.mode === 'home';
      var started = r.attempts.filter(function (x) { return x.started_at; }).length, handed = r.attempts.some(function (x) { return x.submitted_at; });
      var locked = started > 0, closed = a.close_at <= now, frozen = test && closed && locked;
      var late0 = test ? Math.max(0, Math.round((a.close_at - a.open_at) / 60e3) - a.duration_min) : 0;
      var hint = function (on, text) { return on ? '<small class="cr-hint">' + text + '</small>' : ''; };
      var off = function (on) { return on ? ' disabled' : ''; };
      var box = function (id, legend, inner) { return '<fieldset class="tool-set cr-step" id="' + id + '"><legend>' + legend + '</legend>' + inner + '</fieldset>'; };
      var state = frozen ? T.edFrozen : locked ? (test ? T.edStartedT(started) : T.edStartedH(started)) : T.edFree;
      if (!test && closed) state += ' ' + T.edReopen + (a.show_key === 'close' && handed ? T.edReopenKey : '');
      var when = frozen ? '' : test
        ? '<label class="cr-field">' + T.tStart + hint(locked, T.edLocked) + '<input type="datetime-local" id="ed-tstart" value="' + toInput(a.open_at) + '"' + off(locked) + '></label>' +
          '<div class="cr-two"><label class="cr-field">' + T.tDur + hint(locked, T.edAtLeast(a.duration_min)) + '<input type="number" id="ed-tdur" min="' + (locked ? a.duration_min : 1) + '" max="300" value="' + a.duration_min + '" inputmode="numeric"></label>' +
          '<label class="cr-field">' + T.tLate + hint(locked, T.edAtLeast(late0)) + '<input type="number" id="ed-tlate" min="' + (locked ? late0 : 0) + '" max="' + Math.max(60, late0) + '" value="' + late0 + '" inputmode="numeric"></label></div>' +
          '<div class="cr-tl" id="ed-tl" aria-live="polite"></div>'
        : '<div class="cr-two"><label class="cr-field">' + T.from + hint(locked, T.edLocked) + '<input type="datetime-local" id="ed-open" value="' + toInput(a.open_at) + '"' + off(locked) + '></label>' +
          '<label class="cr-field">' + T.to + '<input type="datetime-local" id="ed-close" value="' + toInput(a.close_at) + '"></label></div>' +
          '<label class="cr-field">' + T.durL + hint(locked, a.duration_min ? T.edAtLeast(a.duration_min) : T.edNoNewLimit) + '<input type="number" id="ed-dur" min="' + (locked ? a.duration_min || 0 : 1) + '" max="300" placeholder="' + T.durPh + '" value="' + (a.duration_min || '') + '" inputmode="numeric"' + off(locked && !a.duration_min) + '></label>';
      var awayOff = locked && !a.track_away;
      var opts = test ? '<p class="tool-mini cr-edkeep">' + T.testFixedH + ' ' + T.testFixed.join(' · ') + '.</p>'
        : '<label class="tool-check"><input type="checkbox" id="ed-pin"' + (a.require_pin ? ' checked' : '') + '> ' + T.pinL + '</label>' +
          '<label class="tool-check"><input type="checkbox" id="ed-shuf"' + (a.shuffle ? ' checked' : '') + '> ' + T.shufL + '</label>' +
          (home ? '<label class="tool-check"><input type="checkbox" id="ed-away"' + (a.track_away ? ' checked' : '') + off(awayOff) + '> ' + T.trackAwayL + '</label>' + (awayOff ? '<p class="cr-hint">' + T.edAwayLocked + '</p>' : '') : '') +
          '<label class="cr-field cr-inline">' + T.keyL + '<select id="ed-key">' + ['submit', 'close'].map(function (k) { return '<option value="' + k + '"' + (a.show_key === k ? ' selected' : '') + '>' + T.keyO[k] + '</option>'; }).join('') + '</select></label>';
      app.innerHTML = top('<a href="' + back + '">' + T.backHw + '</a> · ') + '<section class="tool cr-new cr-edit"><h2>' + T.editH + ' · ' + esc(a.title) + '</h2>' +
        '<p class="cr-meta"><span class="cr-kb k-' + esc(a.mode) + '">' + esc(T.modes[a.mode] || '') + '</span> <span class="cr-badge cr-' + stateOf(a, now) + '">' + T.st[stateOf(a, now)] + '</span> <span>' + esc(r.class.name) + ' · ' + T.code + ' <b>' + esc(a.code) + '</b></span></p>' +
        '<p class="cr-edstate' + (locked ? ' lock' : '') + '">' + esc(state) + '</p>' +
        box('ed-info', T.edInfo, '<label class="cr-field">' + T.hwName + '<input type="text" id="ed-title" maxlength="120" value="' + esc(a.title) + '"></label>') +
        (frozen ? '' : box('ed-when', T.edWhen, when)) +
        (frozen ? '' : test ? opts : box('ed-opt', T.edOpt, opts)) +
        '<p class="tool-mini cr-edkeep">' + T.edKeep + '</p>' +
        '<p class="tool-actions"><button type="button" class="btn" id="ed-go">' + T.edSave + '</button><a class="btn btn-outline" href="' + back + '">' + T.edCancel + '</a></p>' + msgBox('ed-msg') + '</section>';
      // an unchanged box keeps the stored time to the second; a changed one is read as typed
      var timeOf = function (id, old) { var v = $('#' + id).value; return v === toInput(old) ? old : fromInput(v); };
      var int = function (id) { var v = $('#' + id).value.trim(); return v === '' ? 0 : parseInt(v, 10); };
      function tw() {
        var open = timeOf('ed-tstart', a.open_at), dur = int('ed-tdur'), late = int('ed-tlate');
        return { open: open, dur: dur, late: late, last: open + late * 60e3, close: open + (late + dur) * 60e3 };
      }
      function drawTl() { var w = tw(), b = $('#ed-tl'); if (b) b.innerHTML = isNaN(w.open) || !(w.dur >= 1) || isNaN(w.late) ? '' : timeline(w.open, w.last, w.close, w.dur); }
      if (test && !frozen) { drawTl(); ['ed-tstart', 'ed-tdur', 'ed-tlate'].forEach(function (id) { $('#' + id).addEventListener('input', drawTl); }); }
      $('#ed-go').addEventListener('click', function () {
        var btn = this, msg = $('#ed-msg'), body = {}, title = $('#ed-title').value.replace(/\s+/g, ' ').trim();
        if (title && title !== a.title) body.title = title;
        if (!frozen && test) {
          var w = tw();
          if (isNaN(w.open)) { msg.textContent = T.errs.bad_time; return; }
          if (!(w.dur >= 1)) { msg.textContent = T.errs.need_duration; return; }
          if (isNaN(w.late) || w.late < 0) { msg.textContent = T.errs.bad_time; return; }
          if (locked && (w.dur < a.duration_min || w.late < late0)) { msg.textContent = T.errs.started_shorter; return; }
          if (w.open !== a.open_at) body.open_at = w.open;
          if (w.dur !== a.duration_min) body.duration_min = w.dur;
          if (w.late !== late0) body.late_min = w.late;
        } else if (!frozen) {
          var open = timeOf('ed-open', a.open_at), close = timeOf('ed-close', a.close_at), dur = int('ed-dur');
          if (isNaN(open) || isNaN(close) || !(close > open)) { msg.textContent = T.errs.bad_time; return; }
          if (isNaN(dur) || dur < 0) { msg.textContent = T.errs.bad_time; return; }
          if (locked && dur && dur !== a.duration_min && (!a.duration_min || dur < a.duration_min)) { msg.textContent = T.errs.started_shorter; return; }
          if (open !== a.open_at) body.open_at = open;
          if (close !== a.close_at) body.close_at = close;
          if (dur !== a.duration_min) body.duration_min = dur;
          var pin = $('#ed-pin').checked, shuf = $('#ed-shuf').checked, key = $('#ed-key').value;
          if (pin !== a.require_pin) body.require_pin = pin;
          if (shuf !== a.shuffle) body.shuffle = shuf;
          if (key !== a.show_key) body.show_key = key;
          if (home && $('#ed-away').checked !== a.track_away) body.track_away = $('#ed-away').checked;
        }
        if (!Object.keys(body).length) { msg.textContent = T.edNone; return; }
        var timeChanged = ['open_at', 'close_at', 'duration_min', 'late_min'].some(function (k) { return k in body; });
        busy(btn, true); msg.textContent = T.loading;
        api('PATCH', '/v1/assignments/' + code, body).then(function (x) {
          edited = { code: code, resend: timeChanged && x.assignment.close_at > Date.now() };
          go(back);
        }).catch(function (e) { busy(btn, false); msg.textContent = errText(e); });
      });
    }).catch(function (e) { if (location.hash === here) app.innerHTML = top('<a href="' + back + '">' + T.backHw + '</a> · ') + '<p class="tool-msg">' + errText(e) + '</p>'; });
  }

  /* ------------------------------------------------------------ 6. account */
  /* The terms in force were not agreed yet (an account made before consent was recorded, or the terms changed). */
  function consentView() {
    if (!me || !me.token) return;
    app.innerHTML = top() + '<section class="tool cr-consent"><h2>' + T.consentH + '</h2><p>' + T.consentLead + '</p>' +
      '<label class="tool-check cr-agree"><input type="checkbox" id="cr-agree"> <span>' + T.agree + '</span></label>' +
      '<p class="tool-actions"><button type="button" class="btn" id="cr-cgo">' + T.consentGo + '</button> <a class="btn btn-outline" href="#/tai-khoan">' + T.account + '</a></p>' + msgBox('cr-msg') + '</section>';
    $('#cr-cgo').addEventListener('click', function () {
      var btn = this;
      if (!$('#cr-agree').checked) { $('#cr-msg').textContent = T.needAgree; return; }
      busy(btn, true); $('#cr-msg').textContent = T.loading;
      api('POST', '/v1/me/consent', { agree: true }).then(function (r) { me.teacher = r.teacher; setMe(me); render(); })
        .catch(function (e) { busy(btn, false); $('#cr-msg').textContent = errText(e); });
    });
  }
  function accountView() {
    app.innerHTML = top('<a href="#/">' + T.back + '</a> · ') + '<section class="tool"><h2>' + T.account + '</h2><p><b>' + esc(me.teacher.name) + '</b><br>' + esc(me.teacher.email) + (me.teacher.school ? '<br>' + esc(me.teacher.school) : '') + '</p>' +
      '<p class="tool-actions"><button type="button" class="btn" id="cr-out">' + T.logout + '</button></p></section>' +
      (me.teacher.google ? '' : '<section class="tool"><h3>' + T.rcNew + '</h3><p>' + T.rcNewLead + '</p><p class="tool-actions"><button type="button" class="btn btn-outline" id="cr-rcn">' + T.rcNew + '</button></p>' + msgBox('cr-rcmsg') + '</section>') +
      '<section class="tool"><h3>' + T.exportH + '</h3><p>' + T.exportLead + '</p><p class="tool-actions"><button type="button" class="btn btn-outline" id="cr-export">' + T.exportGo + '</button></p>' + msgBox('cr-exmsg') + '<p class="tool-mini">' + T.idleNote + '</p></section>' +
      '<section class="tool"><h3>' + T.delAcc + '</h3><p>' + T.delAccLead + '</p><div class="tool-row"><label class="grow">' + T.email + ' <input type="text" id="cr-de" autocomplete="off"></label></div><p class="tool-actions"><button type="button" class="btn btn-outline cr-danger" id="cr-dg">' + T.delAccGo + '</button></p>' + msgBox('cr-msg') + '</section>';
    if (!me.teacher.google) $('#cr-rcn').addEventListener('click', function () {
      var btn = this; if (!window.confirm(T.sureRc)) return;
      busy(btn, true);
      api('POST', '/v1/me/recovery', { lang: LANG }).then(function (r) { recoveryView(r.recovery, r.mailed); }).catch(function (e) { busy(btn, false); $('#cr-rcmsg').textContent = errText(e); });
    });
    $('#cr-out').addEventListener('click', function () { api('POST', '/v1/auth/logout').catch(function () {}).then(function () { setMe(null); go('#/'); }); });
    $('#cr-export').addEventListener('click', function () {
      var btn = this; busy(btn, true); $('#cr-exmsg').textContent = T.loading;
      fetch(API + '/v1/me/export', { headers: { Authorization: 'Bearer ' + me.token }, cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw { error: r.status === 401 ? 'login' : 'server' };
        return r.blob();
      }).then(function (b) {
        var a = el('a'); a.href = URL.createObjectURL(b); a.download = 'lemonmath-du-lieu-cua-toi.json'; d.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
        $('#cr-exmsg').textContent = '';
      }).catch(function (e) { $('#cr-exmsg').textContent = errText(e); }).then(function () { busy(btn, false); });
    });
    $('#cr-dg').addEventListener('click', function () {
      if (!window.confirm(T.sureDelAcc)) return;
      api('DELETE', '/v1/me', { email: $('#cr-de').value }).then(function () { setMe(null); go('#/'); }).catch(function (e) { $('#cr-msg').textContent = e && e.error === 'confirm' ? T.fill : errText(e); });
    });
  }
  app.hidden = false;
  if (directReport || !finishGoogle()) render();
})();
