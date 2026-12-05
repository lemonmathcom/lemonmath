(function () {
  'use strict';
  const app = document.getElementById('pa-app');
  if (!app) return;
  const vi = document.documentElement.lang === 'vi';
  const T = vi ? {
    title: 'Bảng theo dõi của gia đình', lead: 'Xem kết quả từng con, giao bài và biết lúc nào con cần hỗ trợ.',
    add: 'Thêm con', child: 'Chọn con', childName: 'Con', connect: 'Kết nối', code: 'Mã phụ huynh', remember: 'Ghi nhớ trên trình duyệt này',
    setup: 'Trên thiết bị của con, mở Hành trình học, lưu bằng mã học tập rồi chọn Tạo mã phụ huynh trong mục Bài bố mẹ giao.',
    journey: 'Mở Hành trình học', remove: 'Bỏ khỏi thiết bị này', refresh: 'Cập nhật', synced: 'Con đồng bộ lúc',
    load: 'Đang tải…', network: 'Chưa kết nối được. Hãy thử lại.', bad_parent_code: 'Nhập mã phụ huynh gồm 20 ký tự.',
    no_family: 'Mã này không còn dùng được. Hãy kiểm tra hoặc tạo mã mới trên thiết bị của con.',
    assignment_conflict: 'Bài này có thể đang chờ hoàn thành, hoặc danh sách đã đạt 150 bài. Hãy cập nhật trước khi giao lại.',
    assignment_closed: 'Bài đã thay đổi. Hãy cập nhật danh sách.', bad_due: 'Chọn hạn nộp từ hôm nay đến 90 ngày tới.',
    addWork: 'Giao bài', edit: 'Sửa', cancel: 'Hủy bài', cancelEdit: 'Đóng', save: 'Lưu thay đổi', saved: 'Đã lưu bài giao.', cancelled: 'Đã hủy bài.',
    cancelConfirm: 'Hủy bài này? Bài sẽ biến mất khỏi danh sách việc cần làm của con.',
    grade: 'Lớp hoặc chuyên đề', lesson: 'Bài học', choose: 'Chọn bài có bài kiểm tra', due: 'Hạn nộp', note: 'Lời nhắn (không bắt buộc)',
    kind: 'Loại bài giao', lessonWork: 'Bài học có sẵn', worksheet: 'Phiếu bài tập', timed: 'Bài kiểm tra có thời gian',
    titleField: 'Tên phiếu hoặc đề', topic: 'Chủ đề', paperGrade: 'Lớp', count: 'Số câu', duration: 'Thời gian (phút)', print: 'In đề',
    paperHelp: 'Chọn lớp và chủ đề để lấy câu từ ngân hàng Lemonmath. Con làm trên Hành trình học và hệ thống tự chấm.',
    paperShort: (n) => `Chủ đề này có ${n} câu phù hợp. Hãy giảm số câu hoặc chọn chủ đề khác.`,
    paperError: 'Chưa tải được ngân hàng câu hỏi của lớp này.', bad_items: 'Chưa tạo được đề từ các câu đã chọn.', bad_name: 'Hãy đặt tên cho phiếu hoặc đề.',
    workHelp: 'Con mở bài trong Hành trình học và nộp một bài kiểm tra mới. Hạn nộp tính đến hết ngày đã chọn, theo giờ Việt Nam.',
    catalogError: 'Chưa tải được danh mục bài học. Hãy cập nhật để thử lại.',
    week: 'Tuần báo cáo', practice: 'Tự học và bài bố mẹ giao', trend: 'Điểm trung bình 4 tuần', average: 'Điểm trung bình', tests: 'Lượt làm có điểm', completion: 'Bài giao đã hoàn thành',
    method: 'Điểm quy về thang 10 và tính trung bình các lượt làm trong tuần. Tỉ lệ hoàn thành tính trên các bài có hạn nộp trong tuần đã chọn, kể cả bài nộp muộn.',
    emptyTests: 'Tuần này chưa ghi nhận lượt làm có điểm.', noDue: 'Không có bài đến hạn trong tuần đã chọn.', history: 'Kết quả từng lượt làm',
    more: 'Xem thêm kết quả', when: 'Thời gian', score: 'Điểm /10',
    kinds: { quiz: 'Kiểm tra trong bài học', test: 'Bài kiểm tra', paper: 'Đề tự chấm', worksheet: 'Phiếu bố mẹ giao', 'family-test': 'Kiểm tra bố mẹ giao' },
    focus: 'Cần hỗ trợ', overdue: 'Quá hạn', focusEmpty: 'Chưa có bài quá hạn hay bài kiểm tra cần ôn lại theo kết quả gần đây.',
    review: (a, b) => `Hai lượt gần nhất của cùng bài kiểm tra đạt ${a} và ${b}/10, đều dưới 6,5. Hãy cùng con xem lại một câu sai và thử làm lại.`,
    overdueCount: (n) => `Có ${n} bài quá hạn chưa nộp. Cùng con chọn một bài để bắt đầu.`,
    highlights: 'Điểm nổi bật tuần này', high: (n) => `Đạt ${n}/10. Hỏi con cách làm để ghi nhận điều con đã nắm được.`,
    gain: (a, b) => `Tăng từ ${a} lên ${b}/10 khi làm lại cùng bài kiểm tra.`, highlightEmpty: 'Chưa ghi nhận điểm từ 8/10 hoặc mức tăng từ 1 điểm khi làm lại trong tuần này.',
    work: 'Bài đã giao', workEmpty: 'Chưa có bài ở trạng thái này.', filter: 'Lọc trạng thái', all: 'Tất cả',
    states: { pending: 'Chưa làm', overdue: 'Quá hạn', done: 'Đúng hạn', late: 'Nộp muộn', cancelled: 'Đã hủy' },
    classTitle: 'Kết quả từ lớp học', classSelect: 'Lớp đã liên kết',
    classSetup: 'Con có thể liên kết lớp trong Hành trình học bằng mã học sinh hoặc đường dẫn kết quả cá nhân cùng PIN 4 số.',
    classAverage: 'Điểm kiểm tra trung bình', classTests: 'Bài kiểm tra có điểm', classCompletion: 'Bài tập đã nộp', classDue: 'Hạn nộp', classStatus: 'Trạng thái',
    classMethod: 'Báo cáo xếp bài theo tuần đến hạn. Điểm trung bình tính từ các bài kiểm tra có điểm trên thang 10. Lớp học giữ kết quả trong 30 ngày sau khi bài đóng.',
    classEmpty: 'Lớp này chưa có bài đến hạn trong tuần đã chọn.',
    classLow: (n) => `Điểm kiểm tra trung bình của ${n} bài dưới 5/10. Hãy cùng con chọn một nội dung để ôn lại.`,
    classHigh: (value) => `Điểm kiểm tra trung bình đạt ${value}/10.`,
    classGain: (value) => `Điểm kiểm tra trung bình tăng ${value} điểm so với tuần trước.`,
    classFocus: 'Cần hỗ trợ trong tuần đã chọn', classHighlights: 'Điểm nổi bật trong tuần đã chọn',
    classKinds: { test: 'Kiểm tra', home: 'Bài tập về nhà', class2: 'Luyện tập trên lớp', free: 'Luyện tập tự chọn' },
    classStates: { submitted: 'Đã nộp', pending: 'Chưa nộp', overdue: 'Quá hạn', optional: 'Tự chọn' }
  } : {
    title: 'Family learning dashboard', lead: 'See each child’s results, assign work and find where they could use support.',
    add: 'Add child', child: 'Choose a child', childName: 'Child', connect: 'Connect', code: 'Parent code', remember: 'Remember on this browser',
    setup: 'On your child’s device, open My learning journey, save with a learning code and choose Create parent code under Work from your parents.',
    journey: 'Open My learning journey', remove: 'Remove from this device', refresh: 'Refresh', synced: 'Last synced by your child',
    load: 'Loading…', network: 'Could not connect. Please try again.', bad_parent_code: 'Enter the 20-character parent code.',
    no_family: 'This code no longer works. Check it or create a new code on your child’s device.',
    assignment_conflict: 'This lesson may already be awaiting completion, or the list has reached 150 items. Refresh before assigning again.',
    assignment_closed: 'This assignment has changed. Refresh the list.', bad_due: 'Choose a due date from today to 90 days from now.',
    addWork: 'Assign work', edit: 'Edit', cancel: 'Cancel assignment', cancelEdit: 'Close', save: 'Save changes', saved: 'Assignment saved.', cancelled: 'Assignment cancelled.',
    cancelConfirm: 'Cancel this assignment? It will disappear from your child’s to-do list.',
    grade: 'Grade or topic', lesson: 'Lesson', choose: 'Choose a lesson with a test', due: 'Due date', note: 'Optional note',
    kind: 'Assignment type', lessonWork: 'Existing lesson', worksheet: 'Worksheet', timed: 'Timed test',
    titleField: 'Worksheet or test title', topic: 'Topic', paperGrade: 'Grade', count: 'Questions', duration: 'Time (minutes)', print: 'Print',
    paperHelp: 'Choose a grade and topic to draw questions from the Lemonmath bank. Your child completes it in My learning journey and receives an automatic score.',
    paperShort: (n) => `This topic has ${n} suitable questions. Choose fewer questions or a different topic.`,
    paperError: 'Could not load the question bank for this grade.', bad_items: 'Could not create a paper from these questions.', bad_name: 'Enter a title for the worksheet or test.',
    workHelp: 'Your child opens the lesson in My learning journey and submits a new test. Work is due by the end of the selected day in Vietnam time.',
    catalogError: 'Could not load the lesson list. Refresh to try again.',
    week: 'Reporting week', practice: 'Independent practice and parent assignments', trend: 'Average over 4 weeks', average: 'Average score', tests: 'Scored attempts', completion: 'Assignments completed',
    method: 'Scores are converted to a 10-point scale and averaged across attempts that week. Completion covers work due in the selected week, including late submissions.',
    emptyTests: 'No scored attempts recorded for this week.', noDue: 'No work was due in the selected week.', history: 'Results by attempt',
    more: 'Show more results', when: 'Date', score: 'Score /10',
    kinds: { quiz: 'Lesson quiz', test: 'Test', paper: 'Self-marked paper', worksheet: 'Parent worksheet', 'family-test': 'Parent test' },
    focus: 'Needs support', overdue: 'Overdue', focusEmpty: 'No overdue work or recent test results flagged for review.',
    review: (a, b) => `The last two attempts on the same test scored ${a} and ${b}/10, both below 6.5. Go over one missed question together and try it again.`,
    overdueCount: (n) => `${n} overdue ${n === 1 ? 'assignment' : 'assignments'}. Pick one to work through together.`,
    highlights: 'Highlights this week', high: (n) => `Scored ${n}/10. Ask how they solved it and celebrate what they have learned.`,
    gain: (a, b) => `Improved from ${a} to ${b}/10 on the same test.`, highlightEmpty: 'No scores of 8/10 or higher, or gains of at least one point on a retake, recorded this week.',
    work: 'Assigned work', workEmpty: 'No assignments with this status.', filter: 'Filter by status', all: 'All',
    states: { pending: 'To do', overdue: 'Overdue', done: 'On time', late: 'Submitted late', cancelled: 'Cancelled' },
    classTitle: 'Class results', classSelect: 'Linked class',
    classSetup: 'Your child can connect a class in My learning journey using their student code or personal results link and 4-digit PIN.',
    classAverage: 'Average test score', classTests: 'Scored tests', classCompletion: 'Homework submitted', classDue: 'Due', classStatus: 'Status',
    classMethod: 'The report groups work by the week it is due. The average uses scored tests on a 10-point scale. Class results are kept for 30 days after each assignment closes.',
    classEmpty: 'No class work was due in the selected week.',
    classLow: (n) => `The average across ${n} tests was below 5/10. Choose one topic to review together.`,
    classHigh: (value) => `The average test score reached ${value}/10.`,
    classGain: (value) => `The average test score improved by ${value} points from the previous week.`,
    classFocus: 'Support in the selected week', classHighlights: 'Highlights in the selected week',
    classKinds: { test: 'Test', home: 'Homework', class2: 'In-class practice', free: 'Optional practice' },
    classStates: { submitted: 'Submitted', pending: 'To do', overdue: 'Overdue', optional: 'Optional' }
  };

  const DAY = 864e5, VN = 7 * 3600e3;
  const locale = vi ? 'vi-VN' : 'en-GB', zone = 'Asia/Ho_Chi_Minh';
  const day = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric', timeZone: zone });
  const time = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short', timeZone: zone });
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const dateInput = (at) => new Date(at + VN).toISOString().slice(0, 10);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const codeOf = (s) => String(s || '').toUpperCase().replace(/[\s-]/g, '');
  const validCode = (s) => /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{20}$/.test(s);
  const button = (action, label, primary = false, id = '') => `<button type="button" class="btn${primary ? '' : ' btn-outline'}" data-act="${action}"${id ? ` data-id="${esc(id)}"` : ''}>${label}</button>`;
  const option = (value, label, selected) => `<option value="${esc(value)}"${selected ? ' selected' : ''}>${esc(label)}</option>`;
  const journal = app.dataset.journey;
  const catalogUrl = new URL(journal + 'lessons.json', document.baseURI);
  const storageKey = 'lm-family-children';
  let profiles = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) profiles = saved.filter((x) => x && validCode(x.code)).map((x) => ({ code: x.code, nick: String(x.nick || '').slice(0, 30), grade: x.grade, remember: true }));
  } catch (error) { /* Private browsing can block storage. */ }
  let current = profiles[0], catalog = [], catalogReady = false, catalogRequest;
  let openAdd = !current, edit, week, selectedClass, filter = 'all', visible = 12, busy = false;
  const lessons = new Map();
  const banks = new Map();

  function remember() {
    try { localStorage.setItem(storageKey, JSON.stringify(profiles.filter((p) => p.remember).map(({ code, nick, grade }) => ({ code, nick, grade })))); }
    catch (error) { /* The current tab still works. */ }
  }
  async function post(action, body) {
    try {
      const response = await fetch(app.dataset.api + '/v1/family/' + action, {
        method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body)
      });
      const data = await response.json();
      return response.ok ? data : { error: data.error || 'network' };
    } catch (error) { return { error: 'network' }; }
  }
  function loadCatalog() {
    if (catalogReady) return Promise.resolve();
    if (!catalogRequest) catalogRequest = fetch(catalogUrl).then((response) => {
      if (!response.ok) throw new Error('catalog');
      return response.json();
    }).then((data) => {
      catalog = data.tracks.map((track) => ({ name: track.name, items: track.ch.flatMap((chapter) => chapter.ls.map(([id, title, path, count]) => {
        const lesson = { id, title, url: new URL(path, catalogUrl).href, count };
        lessons.set(id, lesson);
        return lesson;
      })).filter((lesson) => lesson.count > 0) })).filter((track) => track.items.length);
      catalogReady = true;
    }).catch(() => {}).finally(() => { catalogRequest = null; });
    return catalogRequest;
  }

  const weekName = (w) => `${day.format(w.start)} – ${day.format(w.end - DAY)}`;
  const score = (n) => n == null ? '—' : number.format(n);
  const metric = (label, value, detail) => `<div><dt>${label}</dt><dd><strong>${value}</strong>${detail ? `<span>${detail}</span>` : ''}</dd></div>`;
  function lessonLink(id, fallback) {
    const lesson = lessons.get(id);
    return lesson ? `<a href="${esc(lesson.url)}">${esc(lesson.title)}</a>` : esc(fallback || T.lesson);
  }
  function addForm() {
    if (!openAdd) return '';
    return `<form id="pa-connect" class="pa-form"><p>${T.setup} <a href="${esc(journal)}#jr-family">${T.journey}</a></p>
      <label>${T.code}<input name="code" required maxlength="24" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
      <label class="pa-check"><input name="remember" type="checkbox"> ${T.remember}</label>
      <div class="pa-actions"><button class="btn" type="submit">${T.connect}</button>${current ? button('close-add', T.cancelEdit) : ''}</div></form>`;
  }
  function lessonOptions(index) {
    return option('', T.choose) + (catalog[index]?.items || []).map((lesson) => option(lesson.id, lesson.title)).join('');
  }
  async function bankFor(grade) {
    if (!banks.has(grade)) {
      const response = await fetch(app.dataset.bank + grade + '.json');
      if (!response.ok) throw Error('bank');
      banks.set(grade, await response.json());
    }
    return banks.get(grade);
  }
  async function topics(form) {
    const grade = form.elements.paperGrade.value, select = form.elements.topic;
    select.replaceChildren();
    select.disabled = true;
    try {
      const data = await bankFor(grade);
      if (!form.isConnected || form.elements.paperGrade.value !== grade) return;
      select.innerHTML = data.chapters.map((chapter, i) => option(i, chapter.t)).join('');
      select.disabled = false;
    } catch (error) { app.querySelector('.pa-status').textContent = T.paperError; }
  }
  function changeKind(form) {
    const kind = form.elements.kind.value;
    form.querySelectorAll('[data-kind]').forEach((fieldset) => {
      const open = fieldset.dataset.kind === 'paper' ? kind !== 'lesson' : kind === fieldset.dataset.kind;
      fieldset.hidden = !open;
      fieldset.disabled = !open;
    });
    if (kind !== 'lesson') topics(form);
  }
  function chooseItems(bank, chapter, count) {
    const ids = new Set((chapter?.lessons || []).map((lesson) => lesson.i));
    const pool = bank.items.filter((item) => ids.has(item.l) && ['mc', 'tf', 'sa'].includes(item.y) &&
      ![item.q, ...(item.o || [])].some((text) => /<(?:img|svg|canvas|iframe)\b/i.test(text)));
    if (pool.length < count) throw Error(T.paperShort(pool.length));
    for (let i = 0; i < count; i++) {
      const j = i + Math.floor(Math.random() * (pool.length - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count).map(({ y, q, o, k, x, c }) => ({ y, q, o, k, x, c }));
  }
  const workTitle = (item) => item.title ? esc(item.title) : lessonLink(item.lesson_id);
  function assignmentForm(data) {
    if (edit === undefined) return '';
    const item = edit && data.work.find((row) => row.id === edit);
    const now = Math.max(Date.now(), data.now), today = dateInput(now);
    const due = item ? dateInput(item.due_at - 1) : dateInput(now + DAY);
    return `<form class="pa-form" id="pa-assignment"><h3>${item ? workTitle(item) : T.addWork}</h3>
      ${item ? '' : `<label>${T.kind}<select name="kind">${option('lesson', T.lessonWork)}${option('worksheet', T.worksheet)}${option('family-test', T.timed)}</select></label>
        <fieldset data-kind="lesson"><p>${T.workHelp}</p><div class="pa-form-grid"><label>${T.grade}<select name="grade">${catalog.map((track, i) => option(i, track.name)).join('')}</select></label>
        <label>${T.lesson}<select name="lesson" required>${lessonOptions(0)}</select></label></div></fieldset>
        <fieldset data-kind="paper" hidden disabled><p>${T.paperHelp}</p><div class="pa-form-grid">
        <label>${T.paperGrade}<select name="paperGrade">${Array.from({ length: 12 }, (_, i) => option('g' + (i + 1), T.paperGrade + ' ' + (i + 1), current.grade === 'g' + (i + 1))).join('')}</select></label>
        <label>${T.topic}<select name="topic" required></select></label></div>
        <label>${T.titleField}<input name="title" required maxlength="90"></label>
        <label>${T.count}<input type="number" name="count" min="1" max="20" value="8" required></label></fieldset>
        <fieldset data-kind="family-test" hidden disabled><label>${T.duration}<input type="number" name="duration" min="5" max="120" value="30" required></label></fieldset>`}
      <label>${T.due}<input name="due" type="date" required min="${today}" max="${dateInput(now + 90 * DAY)}" value="${due < today ? today : due}"></label>
      <label>${T.note}<textarea name="note" rows="2" maxlength="200">${item ? esc(item.note) : ''}</textarea></label>
      <div class="pa-actions"><button class="btn" type="submit">${item ? T.save : T.addWork}</button>${button('close-edit', T.cancelEdit)}</div></form>`;
  }
  function trend(weeks, selected) {
    return `<h3>${T.trend}</h3><ol class="pa-trend">${weeks.map((w) => `<li${w === selected ? ' class="pa-selected"' : ''}>
      <strong>${score(w.average)}${w.average == null ? '' : '/10'}</strong><span class="pa-bar" aria-hidden="true"><i style="width:${(w.average ?? 0) * 10}%"></i></span><span>${weekName(w)}</span></li>`).join('')}</ol>`;
  }
  function stats(data, selected) {
    const pct = selected.total ? Math.round(selected.completed / selected.total * 100) : null;
    return `<section class="pa-section"><h3>${T.practice}</h3>
      <dl class="pa-metrics">${metric(T.average, score(selected.average), selected.average == null ? '' : '/10')}${metric(T.tests, selected.results.length)}${metric(T.completion, pct == null ? '—' : pct + '%', selected.total ? `${selected.completed}/${selected.total}` : T.noDue)}</dl>
      ${trend(data.weeks, selected)}<p class="pa-meta">${T.method}</p>
      <div class="pa-section"><h3>${T.history}</h3>${results(selected.results)}</div></section>`;
  }
  function results(rows) {
    if (!rows.length) return `<p>${T.emptyTests}</p>`;
    return `<div class="pa-table-wrap"><table class="pa-table"><thead><tr><th scope="col">${T.lesson}</th><th scope="col">${T.when}</th><th scope="col">${T.score}</th></tr></thead><tbody>${rows.slice(0, visible).map((row) => {
      const kind = T.kinds[row.kind];
      return `<tr><td>${row.title ? esc(row.title) : lessonLink(row.lesson_id, kind)}${row.lesson_id || row.title ? `<small>${kind}${row.number > 0 ? ' · ' + (row.number + 1) : ''}</small>` : ''}</td><td>${time.format(row.at)}</td><td><strong>${score(row.score)}</strong></td></tr>`;
    }).join('')}</tbody></table></div>${rows.length > visible ? button('more', T.more) : ''}`;
  }
  function feedback(data) {
    const overdue = data.work.filter((item) => item.status === 'overdue').length;
    const review = data.review.map((r) => `<li><strong>${lessonLink(r.lesson_id, T.kinds[r.kind])}</strong><p>${T.review(score(r.from), score(r.score))}</p></li>`).join('');
    const high = data.high ? `<li><strong>${data.high.title ? esc(data.high.title) : lessonLink(data.high.lesson_id, T.kinds[data.high.kind])}</strong><p>${T.high(score(data.high.score))}</p></li>` : '';
    const gain = data.gain ? `<li><strong>${lessonLink(data.gain.lesson_id, T.kinds[data.gain.kind])}</strong><p>${T.gain(score(data.gain.from), score(data.gain.score))}</p></li>` : '';
    return `<div class="pa-feedback"><section class="pa-section pa-support"><h3>${T.focus}</h3>${overdue ? `<p><a href="#pa-work" data-act="overdue">${T.overdueCount(overdue)}</a></p>` : ''}${review ? `<ul>${review}</ul>` : overdue ? '' : `<p>${T.focusEmpty}</p>`}</section>
      <section class="pa-section pa-highlight"><h3>${T.highlights}</h3>${high || gain ? `<ul>${high}${gain}</ul>` : `<p>${T.highlightEmpty}</p>`}</section></div>`;
  }
  function classResults(classes, start) {
    const room = classes.find((item) => item.id === selectedClass) || classes[0];
    if (!room) return `<section class="pa-section" id="pa-classes"><h3>${T.classTitle}</h3><p>${T.classSetup}</p></section>`;
    const chosen = room.weeks.find((w) => w.start === start);
    const { homework, signals } = chosen;
    const pct = homework.assigned ? Math.round(homework.submitted / homework.assigned * 100) : null;
    const support = [signals.low ? T.classLow(chosen.test_count) : '', homework.overdue ? T.overdueCount(homework.overdue) : ''].filter(Boolean);
    const highlight = [signals.high ? T.classHigh(score(chosen.average)) : '', signals.improved ? T.classGain(score(signals.change)) : ''].filter(Boolean);
    const signalList = (title, rows, style) => rows.length ? `<div class="${style}"><h4>${title}</h4><ul>${rows.map((row) => `<li>${row}</li>`).join('')}</ul></div>` : '';
    const results = chosen.results.slice().reverse().map((item) => `<tr><td>${esc(item.title)}<small>${T.classKinds[item.mode]}</small></td>
      <td>${time.format(item.close_at)}</td><td class="${item.status === 'overdue' ? 'pa-overdue' : ''}">${T.classStates[item.status]}</td><td><strong>${score(item.score)}</strong></td></tr>`).join('');
    return `<section class="pa-section" id="pa-classes"><div class="pa-between"><h3>${T.classTitle}</h3>
      <label class="pa-select">${T.classSelect}<select name="classroom">${classes.map((item) => option(item.id, item.name, item === room)).join('')}</select></label></div>
      <dl class="pa-metrics">${metric(T.classAverage, score(chosen.average), chosen.average == null ? '' : '/10')}${metric(T.classTests, chosen.test_count)}
      ${metric(T.classCompletion, pct == null ? '—' : pct + '%', homework.assigned ? `${homework.submitted}/${homework.assigned}` : T.noDue)}</dl>
      ${trend(room.weeks, chosen)}<p class="pa-meta">${T.classMethod}</p>
      ${support.length || highlight.length ? `<div class="pa-feedback">${signalList(T.classFocus, support, 'pa-support')}${signalList(T.classHighlights, highlight, 'pa-highlight')}</div>` : ''}
      ${results ? `<div class="pa-table-wrap" role="region" aria-label="${T.classTitle}" tabindex="0"><table class="pa-table"><thead><tr><th scope="col">${T.lesson}</th><th scope="col">${T.classDue}</th><th scope="col">${T.classStatus}</th><th scope="col">${T.score}</th></tr></thead>
      <tbody>${results}</tbody></table></div>` : `<p class="pa-meta">${T.classEmpty}</p>`}</section>`;
  }
  function workList(data) {
    const sorted = data.work.slice().sort((a, b) => {
      const closed = (r) => !['pending', 'overdue'].includes(r.status);
      return closed(a) - closed(b) || (closed(a) ? b.due_at - a.due_at : a.due_at - b.due_at);
    });
    const rows = filter === 'all' ? sorted : sorted.filter((item) => item.status === filter);
    return `<section class="pa-section" id="pa-work"><div class="pa-between"><h3>${T.work}</h3><label class="pa-select">${T.filter}<select name="filter">${option('all', T.all, filter === 'all')}${Object.entries(T.states).map(([id, label]) => option(id, label, filter === id)).join('')}</select></label></div>
      ${rows.length ? `<ul class="pa-work">${rows.map((item) => `<li><div><strong>${workTitle(item)}</strong><p class="pa-meta">${item.title ? T.kinds[item.kind] + ' · ' : ''}${T.due} ${day.format(item.due_at - 1)}${item.completed_at ? ' · ' + time.format(item.completed_at) : ''}</p>${item.note ? `<p>${esc(item.note)}</p>` : ''}</div>
        <div class="pa-actions"><span class="pa-state pa-${item.status}">${T.states[item.status]}${item.score == null ? '' : ' · ' + score(item.score) + '/10'}</span>
        ${item.title && item.status !== 'cancelled' ? button('print-paper', T.print, false, item.id) : ''}
        ${['pending', 'overdue'].includes(item.status) ? (item.started_at ? '' : button('edit', T.edit, false, item.id)) + button('cancel', T.cancel, false, item.id) : ''}</div></li>`).join('')}</ul>` : `<p>${T.workEmpty}</p>`}</section>`;
  }

  function render(message = '') {
    const data = current?.data;
    const selected = data?.weeks[week ?? data.weeks.length - 1];
    app.innerHTML = `<header class="pa-header"><h2>${T.title}</h2><p>${T.lead}</p></header>
      ${current ? `<div class="pa-between pa-toolbar"><label class="pa-select">${T.child}<select name="profile">${profiles.map((p, i) => option(i, p.nick || T.childName + ' ' + (i + 1), p === current)).join('')}</select></label>
        <div class="pa-actions">${button('add', T.add)}${button('refresh', T.refresh)}${button('remove', T.remove)}${data && catalog.length ? button('assign', T.addWork, true) : ''}</div></div>` : ''}
      ${addForm()}<p class="pa-status" role="status">${esc(message || current?.error || '')}</p>
      ${data ? `<p class="pa-meta">${T.synced} ${time.format(data.at)}${!catalogReady ? ` · ${T.catalogError}` : ''}</p>${assignmentForm(data)}${feedback(data)}
        <div class="pa-section"><label class="pa-select">${T.week}<select name="week">${data.weeks.map((w, i) => option(i, weekName(w), w === selected)).join('')}</select></label></div>
        ${stats(data, selected)}${classResults(data.classes || [], selected.start)}${workList(data)}` : ''}`;
    app.querySelectorAll('button, select').forEach((control) => { control.disabled = busy; });
  }
  function selectProfile(p) { current = p; edit = undefined; week = null; selectedClass = undefined; filter = 'all'; visible = 12; }
  async function view(p) {
    busy = true;
    render(T.load);
    const [data] = await Promise.all([post('view', { code: p.code }), loadCatalog()]);
    p.error = data.error ? T[data.error] || T.network : '';
    if (!data.error) { p.data = data; p.nick = data.nick; remember(); }
    else if (data.error === 'no_family') p.data = null;
    busy = false;
    render();
  }

  app.addEventListener('change', (event) => {
    const input = event.target;
    if (busy) return;
    switch (input.name) {
      case 'profile': selectProfile(profiles[Number(input.value)]); openAdd = false; view(current); break;
      case 'grade': input.form.elements.lesson.innerHTML = lessonOptions(Number(input.value)); break;
      case 'kind': changeKind(input.form); break;
      case 'paperGrade': current.grade = input.value; remember(); topics(input.form); break;
      case 'week': week = Number(input.value); visible = 12; render(); app.querySelector('[name="week"]').focus(); break;
      case 'classroom': selectedClass = input.value; render(); app.querySelector('[name="classroom"]').focus(); break;
      case 'filter': filter = input.value; render(); app.querySelector('[name="filter"]').focus(); break;
    }
  });
  app.addEventListener('click', async (event) => {
    const control = event.target.closest('[data-act]');
    if (!control || busy) return;
    switch (control.dataset.act) {
      case 'add': openAdd = true; render(); app.querySelector('[name="code"]').focus(); break;
      case 'close-add': openAdd = false; render(); app.querySelector('[data-act="add"]').focus(); break;
      case 'refresh': openAdd = false; view(current); break;
      case 'remove':
        profiles = profiles.filter((p) => p !== current); remember(); selectProfile(profiles[0]); openAdd = !current;
        if (current) view(current); else render();
        break;
      case 'assign':
      case 'edit':
        edit = control.dataset.id || null; render();
        app.querySelector(edit ? '[name="due"]' : '[name="lesson"]').focus();
        break;
      case 'close-edit': edit = undefined; render(); app.querySelector('[data-act="assign"], [data-act="refresh"]').focus(); break;
      case 'cancel':
        if (window.confirm(T.cancelConfirm)) await mutate('cancel', { id: control.dataset.id });
        break;
      case 'print-paper': {
        const paper = await post('paper-preview', { id: control.dataset.id, code: current.code });
        if (paper.items) window.lmFamilyPaper.print(paper);
        else app.querySelector('.pa-status').textContent = T[paper.error] || T.network;
        break;
      }
      case 'overdue':
        event.preventDefault(); filter = 'overdue'; render(); app.querySelector('[name="filter"]').focus(); break;
      case 'more': visible += 12; render(); app.querySelector('.pa-table tbody tr:nth-child(' + (visible - 11) + ')')?.scrollIntoView({ block: 'nearest' }); break;
    }
  });
  async function mutate(action, body) {
    busy = true;
    app.querySelectorAll('button, select').forEach((control) => { control.disabled = true; });
    const message = app.querySelector('[role="status"]');
    message.textContent = T.load;
    const outcome = await post(action, { code: current.code, ...body });
    if (outcome.error && outcome.error !== 'no_family') {
      busy = false;
      app.querySelectorAll('button, select').forEach((control) => { control.disabled = false; });
      message.textContent = T[outcome.error] || T.network;
      return;
    }
    edit = undefined;
    await view(current);
    if (!current.error) render(action === 'cancel' ? T.cancelled : T.saved);
  }
  app.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    const form = event.target, fields = new FormData(form);
    if (form.id === 'pa-assignment') {
      const payload = { id: edit, lesson: fields.get('lesson'), due: fields.get('due'), note: fields.get('note'), kind: fields.get('kind') };
      if (payload.kind && payload.kind !== 'lesson') {
        const grade = fields.get('paperGrade'), bank = banks.get(grade), topic = fields.get('topic');
        const count = Number(fields.get('count'));
        if (!bank || topic === null) { app.querySelector('.pa-status').textContent = T.paperError; return; }
        try { payload.items = chooseItems(bank, bank.chapters[Number(topic)], count); }
        catch (error) { app.querySelector('.pa-status').textContent = error.message; return; }
        payload.title = fields.get('title');
        payload.duration_min = fields.get('duration');
        current.grade = grade;
        remember();
      }
      await mutate(edit ? 'edit' : 'assign', payload);
      return;
    }
    const code = codeOf(fields.get('code'));
    const message = app.querySelector('[role="status"]');
    if (!validCode(code)) { message.textContent = T.bad_parent_code; return; }
    busy = true;
    app.querySelectorAll('button, select').forEach((control) => { control.disabled = true; });
    message.textContent = T.load;
    const [data] = await Promise.all([post('view', { code }), loadCatalog()]);
    busy = false;
    if (data.error) {
      app.querySelectorAll('button, select').forEach((control) => { control.disabled = false; });
      message.textContent = T[data.error] || T.network;
      return;
    }
    let profile = profiles.find((p) => p.code === code);
    if (!profile) { profile = { code }; profiles.push(profile); }
    Object.assign(profile, { nick: data.nick, data, remember: fields.has('remember'), error: '' });
    remember(); selectProfile(profile); openAdd = false; render();
    app.querySelector('[name="profile"]').focus();
  });

  if (current) view(current); else render();
})();
