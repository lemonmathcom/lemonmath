(function () {
  'use strict';
  var host = document.getElementById('jr-family');
  if (!host) return;
  var vi = document.documentElement.lang === 'vi';
  var T = vi ? {
    title: 'Bài bố mẹ giao', unlinked: 'Lưu hành trình bằng mã học tập để nhận bài và chia sẻ tiến độ với bố mẹ.',
    setup: 'Lưu bằng mã học tập', link: 'Tạo mã phụ huynh', renew: 'Đổi mã phụ huynh', revoke: 'Ngừng chia sẻ', refresh: 'Cập nhật bài giao',
    lead: 'Gửi mã phụ huynh cho bố mẹ để họ xem điểm và giao bài cho bạn.', shared: 'Đã bật chia sẻ với phụ huynh.',
    copy: 'Sao chép mã', copied: 'Đã sao chép mã.', copyFail: 'Hãy chọn và sao chép mã hiển thị bên trên.', panel: 'Mở bảng phụ huynh',
    confirm: 'Mã phụ huynh hiện tại sẽ hết hiệu lực trên tất cả thiết bị của bố mẹ. Tiếp tục?',
    confirmFirst: 'Bạn và bố mẹ đã đồng ý dùng mã này để chia sẻ điểm tự học, tiến độ và kết quả của các lớp đã liên kết?',
    empty: 'Chưa có bài bố mẹ giao.', instructions: 'Mở bài cần làm. Với bài học có sẵn, nộp bài kiểm tra của bài học để ghi nhận hoàn thành.',
    previous: 'Bài đã hoàn thành', due: 'Hạn nộp', pending: 'Chưa làm', overdue: 'Quá hạn', done: 'Hoàn thành', late: 'Nộp muộn',
    plans: 'Kế hoạch ôn hằng tuần', progress: (n, max) => n + '/' + max + ' bài hoàn thành',
    unknown: 'Bài học', load: 'Đang tải bài giao…', error: 'Chưa tải được bài giao. Hãy thử cập nhật lại.',
    classes: 'Chia sẻ kết quả lớp học', classHelp: 'Nhập mã học sinh hoặc dán đường dẫn kết quả cá nhân. Dùng PIN 4 số em nhập khi nộp bài.',
    classEnable: 'Tạo mã phụ huynh để bắt đầu chia sẻ kết quả lớp học.', classNone: 'Chưa liên kết lớp nào.',
    reportUrl: 'Mã học sinh hoặc đường dẫn kết quả', pin: 'Mã cá nhân 4 số', classLink: 'Liên kết lớp', classUnlink: 'Gỡ liên kết',
    consent: 'Em đồng ý cho người có mã phụ huynh xem điểm và bài đã nộp của em trong lớp này.',
    linkedClass: 'Đã liên kết lớp.', unlinkedClass: 'Đã gỡ liên kết lớp.', updatingClass: 'Đang cập nhật liên kết…',
    unlinkConfirm: 'Gỡ lớp này khỏi bảng Phụ huynh?',
    classErrors: { bad_report_link: 'Hãy kiểm tra đường dẫn kết quả cá nhân do thầy cô gửi.', bad_pin: 'Mã cá nhân chưa đúng.', bad_student_credentials: 'Mã học sinh hoặc PIN chưa đúng.',
      too_many: 'Đã thử quá nhiều lần. Hãy thử lại sau một giờ.', class_link_unavailable: 'Chưa liên kết được. Hãy kiểm tra mã hoặc gỡ bớt lớp nếu đã liên kết 6 lớp.',
      class_consent: 'Hãy xác nhận đồng ý chia sẻ kết quả lớp.', parent_disabled: 'Hãy bật chia sẻ với phụ huynh trước.' },
    openPaper: 'Mở bài', viewPaper: 'Xem kết quả', startTest: 'Bắt đầu kiểm tra', closePaper: 'Đóng bài', submitPaper: 'Nộp bài',
    confirmStart: (n) => `Bài kiểm tra có ${n} phút. Đồng hồ vẫn chạy khi em rời trang. Bắt đầu?`,
    confirmSubmit: 'Nộp bài để chấm điểm?', paperClosed: 'Đã hết thời gian hoặc không còn đủ thời gian để bắt đầu.',
    paperSaved: 'Đã lưu câu trả lời.', paperSaving: 'Đang lưu…', paperError: 'Chưa kết nối được. Hãy thử lưu hoặc nộp lại.',
    paperRemaining: 'Thời gian còn lại', paperScore: 'Điểm', retryPaper: 'Lưu nháp'
  } : {
    title: 'Work from your parents', unlinked: 'Save your journey with a learning code to receive work and share progress with your parents.',
    setup: 'Save with a learning code', link: 'Create parent code', renew: 'Replace parent code', revoke: 'Stop sharing', refresh: 'Refresh assignments',
    lead: 'Give the parent code to your parents so they can see your scores and assign work.', shared: 'Sharing with parents is on.',
    copy: 'Copy code', copied: 'Code copied.', copyFail: 'Select and copy the code displayed above.', panel: 'Open the parent dashboard',
    confirm: 'The current parent code will expire on every parent device. Continue?',
    confirmFirst: 'Have you and your parents agreed to use this code to share your practice scores, progress and results from any linked classes?',
    empty: 'Your parents have not assigned any work yet.', instructions: 'Open the assigned work. For an existing lesson, submit its quiz to complete the assignment.',
    previous: 'Completed work', due: 'Due', pending: 'To do', overdue: 'Overdue', done: 'Completed', late: 'Submitted late',
    plans: 'Weekly study plans', progress: (n, max) => n + '/' + max + ' assignments completed',
    unknown: 'Lesson', load: 'Loading assignments…', error: 'Assignments could not be loaded. Try refreshing.',
    classes: 'Share class results', classHelp: 'Enter your student code or paste your personal results link. Use the 4-digit PIN you use to submit class assignments.',
    classEnable: 'Create a parent code to start sharing class results.', classNone: 'No classes linked yet.',
    reportUrl: 'Student code or results link', pin: '4-digit PIN', classLink: 'Link class', classUnlink: 'Unlink',
    consent: 'I agree that anyone with my parent code can view my scores and submitted work for this class.',
    linkedClass: 'Class linked.', unlinkedClass: 'Class unlinked.', updatingClass: 'Updating class connection…',
    unlinkConfirm: 'Remove this class from the parent dashboard?',
    classErrors: { bad_report_link: 'Check the personal results link your teacher sent.', bad_pin: 'That PIN does not match.', bad_student_credentials: 'The student code or PIN does not match.',
      too_many: 'Too many tries. Try again in one hour.', class_link_unavailable: 'Could not link the class. Check the PIN or unlink a class if you already have six.',
      class_consent: 'Confirm that you agree to share your class results.', parent_disabled: 'Turn on sharing with parents first.' },
    openPaper: 'Open assignment', viewPaper: 'View result', startTest: 'Start test', closePaper: 'Close assignment', submitPaper: 'Submit',
    confirmStart: (n) => `You have ${n} minutes. The timer keeps running if you leave the page. Start now?`,
    confirmSubmit: 'Submit for marking?', paperClosed: 'Time is up, or there is too little time to start.',
    paperSaved: 'Answers saved.', paperSaving: 'Saving…', paperError: 'Could not connect. Try saving or submitting again.',
    paperRemaining: 'Time remaining', paperScore: 'Score', retryPaper: 'Save draft'
  };
  var date = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' });
  var score = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-GB', { maximumFractionDigits: 2 });
  var code, synced, result, exposed = '', serial = 0, lessons, post, pending = false;
  var paper = null, timer = 0, draft = 0, queued = Promise.resolve(), paperRevision = 0;
  var paperPane = document.createElement('div');
  paperPane.className = 'pa-paper';
  paperPane.hidden = true;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function button(action, label, id) { return '<button type="button" class="btn btn-outline" data-act="' + action + '"' + (id ? ' data-id="' + esc(id) + '"' : '') + '>' + label + '</button>'; }
  function list(work) {
    return '<ul class="pa-work">' + work.map(function (item) {
      var lesson = lessons[item.lesson_id];
      var title = item.title ? esc(item.title) : lesson ? '<a href="' + esc(lesson.url) + '">' + esc(lesson.title) + '</a>' : esc(T.unknown);
      var action = item.completed_at ? T.viewPaper : item.duration_min && !item.started_at ? T.startTest : T.openPaper;
      return '<li><div><strong>' + title + '</strong>' +
        '<p class="pa-meta">' + T.due + ' ' + date.format(item.due_at - 1) + '</p>' + (item.note ? '<p>' + esc(item.note) + '</p>' : '') +
        '</div><div class="pa-actions"><span class="pa-state pa-' + item.status + '">' + T[item.status] + (item.score == null ? '' : ' · ' + score.format(item.score) + '/10') + '</span>' +
        (item.title ? button('paper-open', action, item.id) : '') + '</div></li>';
    }).join('') + '</ul>';
  }
  function classSettings(open) {
    var classes = result.classes || [];
    return '<details class="pa-share pa-classes"' + (open ? ' open' : '') + '><summary>' + T.classes + '</summary>' +
      (classes.length ? '<ul class="pa-work">' + classes.map(function (room) {
        return '<li><strong>' + esc(room.name) + '</strong><div class="pa-actions">' + button('class-unlink', T.classUnlink, room.id) + '</div></li>';
      }).join('') + '</ul>' : '<p>' + T.classNone + '</p>') +
      (result.linked ? '<form class="pa-form" id="pa-class-link"><p>' + T.classHelp + '</p>' +
        '<div class="pa-form-grid pa-class-form"><label>' + T.reportUrl + '<input type="text" name="report" required maxlength="256" autocomplete="off" spellcheck="false"></label>' +
        '<label>' + T.pin + '<input type="password" name="pin" inputmode="numeric" required maxlength="4" pattern="[0-9]{4}" autocomplete="off"></label></div>' +
        '<label class="pa-check"><input type="checkbox" name="consent" required> ' + T.consent + '</label>' +
        '<div class="pa-actions"><button class="btn" type="submit">' + T.classLink + '</button></div></form>' : '<p>' + T.classEnable + '</p>') +
      '<p class="pa-status" role="status" id="pa-class-status"></p></details>';
  }
  function weeklyPlans(plans) {
    if (!plans.length) return '';
    return '<section class="pa-section pa-week-plan"><h3>' + T.plans + '</h3>' + plans.map(function (plan) {
      var progress = T.progress(plan.completed, plan.total);
      var range = date.format(plan.week_start) + ' – ' + date.format(plan.week_start + 6 * 864e5);
      return '<details class="pa-plan"' + (plan.week_start === result.week_start ? ' open' : '') + '><summary>' + range + ' · ' + progress + '</summary>' +
        '<p>' + esc(plan.goal) + '</p><progress max="' + plan.total + '" value="' + plan.completed + '" aria-label="' + progress + '"></progress>' +
        list(plan.steps.filter(function (item) { return item.status !== 'cancelled'; })) + '</details>';
    }).join('') + '</section>';
  }
  function render(message) {
    var classOpen = !!host.querySelector('.pa-classes[open]');
    var heading = '<h2>' + T.title + '</h2>';
    if (!code) {
      host.innerHTML = heading + '<p>' + T.unlinked + ' <a href="#jr-save">' + T.setup + '</a></p>';
      return;
    }
    var out = heading;
    if (result) {
      var plans = (result.plans || []).filter(function (plan) { return plan.week_start >= result.week_start; });
      var planned = new Set(plans.map(function (plan) { return plan.id; }));
      var work = result.work.filter(function (item) { return !planned.has(item.plan_id); });
      var open = work.filter(function (item) { return !item.completed_at; });
      var done = work.filter(function (item) { return item.completed_at; }).reverse();
      out += open.length || plans.length ? '<p>' + T.instructions + '</p>' : '<p>' + T.empty + '</p>';
      out += weeklyPlans(plans);
      if (open.length) out += list(open);
      if (done.length) out += '<details><summary>' + T.previous + ' (' + done.length + ')</summary>' + list(done) + '</details>';
      var parentUrl = document.getElementById('jr-app').dataset.parents;
      out += '<details class="pa-share"' + (exposed ? ' open' : '') + '><summary>' + (result.linked ? T.shared : T.link) + '</summary><p>' + T.lead + '</p>' +
        (exposed ? '<p><code class="pa-code">' + esc(exposed) + '</code></p>' : '') + '<div class="pa-actions">' +
        (exposed ? button('copy', T.copy) : '') + button('connect', result.linked ? T.renew : T.link) +
        (result.linked ? button('revoke', T.revoke) : '') + '<a href="' + esc(parentUrl) + '">' + T.panel + '</a></div></details>' + classSettings(classOpen);
    }
    host.innerHTML = out + '<div class="pa-actions">' + button('inbox', T.refresh) + '<span id="jr-family-status" role="status" class="pa-meta">' + (message || '') + '</span></div>';
    host.append(paperPane);
    host.querySelectorAll('button').forEach(function (b) { b.disabled = pending; });
  }
  function renderPaper(r) {
    clearInterval(timer);
    paper = r;
    paperPane.hidden = false;
    var work = r.work, done = !!work.completed_at;
    paperPane.innerHTML = '<h3 tabindex="-1">' + esc(work.title) + '</h3>' +
      (done ? '<p><strong>' + T.paperScore + ' ' + score.format(work.score) + '/10</strong></p>' :
        r.deadline ? '<p data-paper-clock></p>' : '') +
      '<form id="pa-paper-form"><fieldset' + (done ? ' disabled' : '') + '>' +
      window.lmFamilyPaper.questions(r.items, r.answers, true) + '</fieldset><div class="pa-actions">' +
      (done ? '' : '<button class="btn" type="submit">' + T.submitPaper + '</button>' + button('paper-save', T.retryPaper)) +
      button('paper-close', T.closePaper) + '</div></form><p role="status" class="pa-paper-status"></p>';
    if (!done && r.deadline) {
      var end = performance.now() + r.deadline - r.now;
      var tick = function () {
        var left = Math.max(0, Math.ceil((end - performance.now()) / 1000));
        paperPane.querySelector('[data-paper-clock]').textContent = T.paperRemaining + ' ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
        if (!left) {
          clearInterval(timer);
          paperPane.querySelector('fieldset').disabled = true;
          paperPane.querySelectorAll('button:not([data-act="paper-close"])').forEach(function (b) { b.disabled = true; });
          var id = r.work.id;
          clearTimeout(draft);
          queued = queued.then(function () { if (paper === r) return openPaper(id); });
        }
      };
      timer = setInterval(tick, 1000); tick();
    }
  }
  function updateWork(work) {
    result.work = result.work.map(function (item) { return item.id === work.id ? work : item; });
    var plan = (result.plans || []).find(function (item) { return item.id === work.plan_id; });
    if (plan) {
      plan.steps = plan.steps.map(function (item) { return item.id === work.id ? work : item; });
      plan.completed = plan.steps.filter(function (item) { return item.completed_at; }).length;
    }
  }
  async function openPaper(id) {
    var request = ++paperRevision;
    var r = await post('/v1/family/paper-open', { code: code, id: id });
    if (request !== paperRevision) return;
    if (r.status !== 200) { host.querySelector('#jr-family-status').textContent = r.error === 'paper_closed' ? T.paperClosed : T.paperError; return; }
    renderPaper(r);
    paperPane.querySelector('h3').focus();
    if (r.work.completed_at) {
      updateWork(r.work);
      render();
    }
  }
  function savePaper(submit) {
    clearTimeout(draft);
    if (!paper || paper.work.completed_at || paperPane.querySelector('fieldset').disabled) return;
    var attempt = paper, revision = paperRevision;
    var status = paperPane.querySelector('.pa-paper-status');
    var form = paperPane.querySelector('form');
    var body = { code: code, id: attempt.work.id, answers: window.lmFamilyPaper.answers(form, attempt.items) };
    if (submit) form.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    status.textContent = T.paperSaving;
    queued = queued.then(async function () {
      if (revision !== paperRevision) return;
      var r = await post('/v1/family/paper-' + (submit ? 'submit' : 'save'), body);
      if (revision !== paperRevision) return;
      if (r.work?.completed_at) {
        updateWork(r.work);
        render(); renderPaper(r);
      } else if (r.error === 'paper_closed') await openPaper(attempt.work.id);
      else {
        status.textContent = r.status === 200 ? T.paperSaved : T.paperError;
        if (submit) form.querySelectorAll('button').forEach(function (b) { b.disabled = false; });
      }
    });
  }
  function closePaper() {
    paperRevision++;
    clearInterval(timer); clearTimeout(draft);
    paper = null;
    paperPane.replaceChildren();
    paperPane.hidden = true;
  }
  async function load(action, body) {
    var ticket = ++serial;
    var classAction = action.startsWith('class-');
    pending = true;
    if (action === 'inbox' && !result) render(T.load);
    else host.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    if (classAction) host.querySelector('#pa-class-status').textContent = T.updatingClass;
    var r = await post('/v1/family/' + action, Object.assign({ code: code }, body));
    if (ticket !== serial) return;
    pending = false;
    if (r.status !== 200) {
      if (classAction) {
        host.querySelectorAll('button').forEach(function (b) { b.disabled = false; });
        host.querySelector('#pa-class-status').textContent = T.classErrors[r.error] || T.error;
      } else render(T.error);
      return;
    }
    if (action === 'inbox') result = r;
    else if (classAction) result.classes = r.classes;
    else { result.linked = r.linked; exposed = r.code || ''; }
    if (!result.linked) exposed = '';
    render();
    if (classAction) {
      host.querySelector('#pa-class-status').textContent = action === 'class-link' ? T.linkedClass : T.unlinkedClass;
      host.querySelector('.pa-classes summary').focus();
      return;
    }
    var control = host.querySelector('[data-act="' + (action === 'connect' ? 'copy' : action === 'revoke' ? 'connect' : 'inbox') + '"]');
    if (action !== 'inbox' && control) control.focus();
  }
  host.addEventListener('click', async function (e) {
    var control = e.target.closest('button[data-act]');
    if (!control || pending || !code) return;
    var action = control.dataset.act;
    if (action === 'paper-open') {
      var item = result.work.find(function (work) { return work.id === control.dataset.id; });
      if (item.duration_min && !item.started_at && !item.completed_at && !window.confirm(T.confirmStart(item.duration_min))) return;
      if (paper) { savePaper(false); await queued; }
      var requestCode = code;
      control.disabled = true;
      try { await openPaper(item.id); }
      finally { if (code === requestCode && control.isConnected) control.disabled = false; }
      return;
    }
    if (action === 'paper-close') { savePaper(false); await queued; closePaper(); return; }
    if (action === 'paper-save') { savePaper(false); return; }
    if (action === 'copy') {
      var status = host.querySelector('#jr-family-status');
      try { await navigator.clipboard.writeText(exposed); status.textContent = T.copied; }
      catch (error) { status.textContent = T.copyFail; }
      return;
    }
    if (action === 'class-unlink') {
      if (window.confirm(T.unlinkConfirm)) load(action, { id: control.dataset.id });
      return;
    }
    if ((action === 'revoke' || action === 'connect') && !window.confirm(result.linked ? T.confirm : T.confirmFirst)) return;
    load(action);
  });
  host.addEventListener('submit', function (e) {
    if (e.target.id === 'pa-paper-form') {
      e.preventDefault();
      if (window.confirm(T.confirmSubmit)) savePaper(true);
      return;
    }
    if (e.target.id !== 'pa-class-link') return;
    e.preventDefault();
    if (pending || !code) return;
    var fields = e.target.elements, match;
    try { match = /^#\/ket-qua\/([a-z0-9]{12})\/([0-9a-f]{32})\/?$/.exec(new URL(fields.report.value.trim()).hash); }
    catch (error) { /* Show the invalid link message below. */ }
    var credentials = match ? { sid: match[1], proof: match[2] } : { student_code: fields.report.value.trim() };
    load('class-link', Object.assign(credentials, { pin: fields.pin.value, consent: fields.consent.checked }));
  });
  paperPane.addEventListener('input', function () { clearTimeout(draft); draft = setTimeout(function () { savePaper(false); }, 250); });
  window.lmFamilyJourney = function (next, viewing, index, request, lastSync) {
    var changed = next !== code;
    host.hidden = viewing;
    lessons = index;
    post = request;
    if (changed) { code = next; result = null; exposed = ''; pending = false; serial++; closePaper(); }
    if (viewing) { host.replaceChildren(); return; }
    if (code && !pending && (changed || lastSync !== synced)) load('inbox');
    else if (!code) render();
    synced = lastSync;
  };
})();
