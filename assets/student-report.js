/* Personal classroom results, shared by the standalone page and My learning journey. */
(function () {
  'use strict';
  var vi = document.documentElement.lang === 'vi', resets = new WeakMap();
  var T = vi ? {
    title: 'Kết quả của em', classwork: 'Bài giáo viên giao', code: 'Mã học sinh', pin: 'PIN 4 số',
    hint: 'Nhập mã học sinh hiện cạnh tên em trên trang Làm bài và PIN 4 số em vẫn dùng.', pinHint: 'Nhập PIN 4 số em dùng khi làm bài trên Lemonmath.',
    open: 'Xem kết quả', lock: 'Đóng kết quả', loading: 'Đang tải kết quả…',
    credentials: 'Mã học sinh hoặc PIN chưa đúng. Em có thể xem mã hiện tại bên cạnh tên trên trang Làm bài.',
    badPin: 'PIN chưa đúng. Em kiểm tra lại mã giáo viên đã cấp.', badLink: 'Liên kết này không mở được. Em xin lại liên kết cá nhân từ giáo viên.',
    wait: 'Em đã thử nhiều lần. Hãy thử lại sau tối đa một giờ.', lookupWait: 'Em đã thử nhiều lần. Hãy thử lại vào ngày mai.',
    net: 'Chưa kết nối được. Em kiểm tra mạng và thử lại.', server: 'Máy chủ chưa tải được kết quả. Em thử lại sau ít phút.',
    period: 'Thời gian', all: 'Tất cả bài gần đây', upcoming: 'Hạn sau tuần này', filter: 'Trạng thái', any: 'Tất cả trạng thái',
    average: 'Điểm trung bình kiểm tra', tests: function (n) { return n + ' bài kiểm tra có điểm'; },
    homework: 'Bài tập đã nộp', overdueCount: function (n) { return n + ' bài tập quá hạn'; },
    due: 'Hạn nộp', noWork: 'Chưa có bài nào trong khoảng thời gian này.', noMatch: 'Chưa có bài nào khớp bộ lọc.',
    statuses: { pending: 'Chưa nộp', overdue: 'Quá hạn chưa nộp', submitted: 'Đã nộp', optional: 'Tự nguyện' },
    kinds: { home: 'Bài tập về nhà', class2: 'Luyện tập trên lớp', test: 'Bài kiểm tra', free: 'Luyện tập tự nguyện' },
    retention: 'Kết quả theo hạn nộp trong 4 tuần gần đây, cùng các bài đang mở có hạn muộn hơn. Dữ liệu bài được lưu 30 ngày sau khi đóng.'
  } : {
    title: 'My class results', classwork: 'Teacher assignments', code: 'Student code', pin: '4-digit PIN',
    hint: 'Enter the student code shown next to your name on the homework page and the same 4-digit PIN.', pinHint: 'Enter the 4-digit PIN you use for assignments on Lemonmath.',
    open: 'View results', lock: 'Close results', loading: 'Loading results…',
    credentials: 'The student code or PIN does not match. You can find your current code next to your name on the homework page.',
    badPin: 'That PIN does not match. Check the PIN your teacher gave you.', badLink: 'This link cannot be opened. Ask your teacher for your personal link.',
    wait: 'Too many tries. Try again in up to one hour.', lookupWait: 'Too many tries. Try again tomorrow.',
    net: 'Could not connect. Check your connection and try again.', server: 'Could not load your results. Try again in a few minutes.',
    period: 'Date range', all: 'All recent assignments', upcoming: 'Due after this week', filter: 'Status', any: 'All statuses',
    average: 'Average test score', tests: function (n) { return n + (n === 1 ? ' scored test' : ' scored tests'); },
    homework: 'Homework submitted', overdueCount: function (n) { return n + ' overdue'; },
    due: 'Due', noWork: 'There are no assignments in this date range.', noMatch: 'No assignments match the filter.',
    statuses: { pending: 'Not submitted', overdue: 'Overdue', submitted: 'Submitted', optional: 'Optional' },
    kinds: { home: 'Homework', class2: 'Class practice', test: 'Test', free: 'Optional practice' },
    retention: 'Results follow assignment deadlines across the last four weeks and include open work due later. Assignment data is kept for 30 days after closing.'
  };
  var time = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' });
  var date = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  var points = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-GB', { maximumFractionDigits: 2 });

  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function score(value) { return Number.isFinite(value) ? points.format(value) + '/10' : '—'; }
  function range(week) { return date.format(week.start) + ' – ' + date.format(week.end - 1); }
  function option(value, label) { return '<option value="' + esc(value) + '">' + esc(label) + '</option>'; }

  function mount(panel, options) {
    var access = options.access, direct = !access;
    var title = options.journey ? T.classwork : access ? T.title : '';
    var heading = title ? '<h2 tabindex="-1">' + title + '</h2>' : '';
    panel.classList.add('cr-report', 'cr-student-report');
    if (!direct && (!/^[a-z0-9]{12}$/.test(access.sid || '') || !/^[0-9a-f]{32}$/.test(access.proof || ''))) {
      panel.innerHTML = heading + '<p role="alert">' + T.badLink + '</p>';
      return;
    }

    function unlock() {
      if (options.onResults) options.onResults(null);
      panel.innerHTML = heading + '<form class="jn-form cr-student-pin" autocomplete="off"><p>' + (direct ? T.hint : T.pinHint) + '</p>' +
        (direct ? '<label>' + T.code + '<input name="studentCode" type="text" placeholder="8A1-01" maxlength="141" required autocapitalize="characters" spellcheck="false"></label>' : '') +
        '<label>' + T.pin + '<input type="password" name="pin" inputmode="numeric" required maxlength="4" pattern="[0-9]{4}" autocomplete="off"></label>' +
        '<button class="btn" type="submit">' + T.open + '</button><p class="tool-msg" role="status"></p></form>';
      var form = panel.querySelector('form'), button = form.querySelector('button'), message = form.querySelector('[role="status"]');
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (button.disabled) return;
        button.disabled = true;
        message.textContent = T.loading;
        var payload = Object.assign({ pin: form.elements.pin.value }, direct
          ? { code: form.elements.studentCode.value } : access);
        form.elements.pin.value = '';
        fetch(options.api + '/v1/student-report' + (direct ? '/lookup' : ''), {
          method: 'POST', cache: 'no-store', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
        }).then(function (response) {
          return response.json().then(function (result) { if (!response.ok) throw result; return result; });
        }).then(function (result) {
          if (form.isConnected) show(result);
        }).catch(function (error) {
          if (!form.isConnected) return;
          button.disabled = false;
          var errors = { bad_pin: T.badPin, bad_student_credentials: T.credentials, bad_report_link: T.badLink,
            too_many: direct ? T.lookupWait : T.wait, server: T.server };
          message.textContent = errors[error && error.error] || T.net;
        });
      });
    }

    function show(result) {
      var weeks = result.weeks, upcoming = result.upcoming || [];
      var recent = weeks.flatMap(function (week) { return week.results; }).concat(upcoming);
      var student = result.student;
      panel.innerHTML = '<div class="cr-report-head"><div>' + heading + '<p class="tool-mini cr-personal-student" tabindex="-1">' +
        esc(student.name) + ' · ' + esc(student.code) + '</p></div><button class="btn btn-outline" type="button" id="cr-report-lock">' + T.lock + '</button></div>' +
        '<div class="cr-report-filters"><label>' + T.period + '<select name="reportPeriod">' + option('all', T.all) + weeks.map(function (week, i) { return option(i, range(week)); }).join('') +
        (upcoming.length ? option('upcoming', T.upcoming) : '') + '</select></label><label>' + T.filter + '<select name="reportStatus">' + option('all', T.any) +
        Object.keys(T.statuses).map(function (key) { return option(key, T.statuses[key]); }).join('') + '</select></label></div>' +
        '<div class="cr-personal-week" aria-live="polite"></div><p class="tool-mini cr-personal-retention">' + T.retention + '</p>';
      var period = panel.querySelector('[name="reportPeriod"]'), filter = panel.querySelector('[name="reportStatus"]');
      var output = panel.querySelector('.cr-personal-week');
      period.value = options.journey || !weeks.length ? 'all' : String(weeks.length - 1);
      panel.querySelector('#cr-report-lock').addEventListener('click', function () { unlock(); panel.querySelector('input').focus(); });
      period.addEventListener('change', draw);
      filter.addEventListener('change', draw);

      function draw() {
        var list = period.value === 'all' ? recent : period.value === 'upcoming' ? upcoming : weeks[Number(period.value)].results;
        var homework = list.filter(function (work) { return work.mode === 'home' || work.mode === 'class2'; });
        var tests = list.filter(function (work) { return work.mode === 'test' && Number.isFinite(work.score); });
        var mean = tests.length ? tests.reduce(function (sum, work) { return sum + work.score; }, 0) / tests.length : null;
        var completed = homework.filter(function (work) { return work.status === 'submitted'; }).length;
        var overdue = homework.filter(function (work) { return work.status === 'overdue'; }).length;
        var rows = list.filter(function (work) { return filter.value === 'all' || work.status === filter.value; });
        rows.sort(function (a, b) { return b.close_at - a.close_at; });
        output.innerHTML = '<div class="cr-report-metrics"><div class="cr-report-metric"><span>' + T.average + '</span><strong>' + score(mean) +
          '</strong><small>' + T.tests(tests.length) + '</small></div><div class="cr-report-metric"><span>' + T.homework + '</span><strong>' + completed + '/' + homework.length +
          '</strong><small>' + T.overdueCount(overdue) + '</small></div></div>' + (rows.length
          ? '<ul class="cr-personal-work">' + rows.map(workRow).join('') + '</ul>'
          : '<p class="cr-empty">' + (list.length ? T.noMatch : T.noWork) + '</p>');
      }
      function workRow(work) {
        var name = esc(work.title);
        if (options.homework && /^[A-Z0-9]{6}$/.test(work.code || '') && work.status !== 'overdue') {
          name = '<a href="' + esc(options.homework + '?m=' + work.code) + '">' + name + '</a>';
        }
        var status = work.status === 'overdue' ? ' risk' : '';
        return '<li><div><strong>' + name + '</strong><small>' + esc(T.kinds[work.mode] || '') + ' · ' + T.due + ' ' + time.format(work.close_at) +
          '</small></div><div>' + (Number.isFinite(work.score) ? '<strong>' + score(work.score) + '</strong>' : '') +
          '<small class="cr-personal-status' + status + '">' + esc(T.statuses[work.status]) + '</small></div></li>';
      }
      draw();
      if (options.onResults) options.onResults(recent);
      panel.querySelector('h2, .cr-personal-student').focus();
    }

    resets.set(panel, unlock);
    unlock();
  }

  window.addEventListener('pagehide', function () {
    document.querySelectorAll('.cr-student-report').forEach(function (panel) {
      var reset = resets.get(panel);
      if (reset) reset();
    });
  });
  window.lmStudentReport = { mount: mount };
})();
