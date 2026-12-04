/* Diagnostic and study plan for My learning journey. */
(function () {
  'use strict';

  const KEY = 'lm-journey-plan';
  const SIZE = 10;
  const TARGETS = Array.from({ length: 11 }, (_, i) => 5 + i / 2);
  const vi = document.documentElement.lang === 'vi';
  const fmt = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-GB').format;
  const T = vi ? {
    title: 'Lộ trình theo điểm mục tiêu',
    steps: ['Đánh giá đầu vào', 'Chọn điểm mục tiêu', 'Lộ trình luyện tập'],
    intro: 'Chọn lớp và làm 10 câu Toán để xem bạn đang ở mức nào và nên ôn chủ đề gì.',
    chooseGrade: 'Lớp muốn đánh giá', pick: 'Chọn lớp', start: 'Bắt đầu đánh giá',
    loading: 'Đang tải bài đánh giá…', error: 'Chưa tải được bài đánh giá. Bạn hãy thử lại.',
    question: (n) => 'Câu ' + n + ' / ' + SIZE, unsure: 'Mình chưa biết',
    back: 'Quay lại', next: 'Câu tiếp theo', submit: 'Xem điểm đầu vào',
    baseline: 'Điểm đầu vào', target: 'Điểm mục tiêu', chooseTarget: 'Chọn điểm trên thang 10', showPlan: 'Xem lộ trình',
    tested: (grade, score) => grade + ' · Đúng ' + score + '/' + SIZE + ' câu',
    focus: 'Bài nên ôn trước', strong: 'Bạn đã làm đúng cả 10 câu. Hãy luyện thêm với các bài tổng hợp của lớp.',
    retake: 'Đánh giá lại hoặc đổi lớp', edit: 'Đổi điểm mục tiêu', update: 'Cập nhật lộ trình',
    planTitle: (weeks) => 'Lộ trình ' + weeks + ' tuần',
    maintain: 'Điểm đầu vào đã đạt mục tiêu. Luyện đều và làm đề tổng hợp để kiểm tra độ ổn định.',
    exercises: 'Bài tập theo chủ đề', papers: 'Đề tổng hợp', sessions: 'Tần suất',
    exerciseTotal: (total) => total + ' bài trong cả lộ trình',
    exerciseWeek: (n) => n + ' bài/tuần', paperTotal: (n) => n + ' đề', sessionWeek: (n) => n + ' buổi/tuần',
    weeks: (from, to) => from === to ? 'Tuần ' + from : 'Tuần ' + from + '–' + to,
    review: 'Ôn theo chủ đề', reviewDetail: 'Ưu tiên bài làm sai trong phần đánh giá. Đọc lời giải rồi làm lại câu sai.',
    check: 'Làm đề và chữa lỗi', checkDetail: 'Làm trong thời gian quy định của đề. Dành một phần mỗi buổi để chữa lỗi.',
    firstPaper: '1 đề vào cuối tuần 2', weeklyPaper: '1 đề/tuần',
    note: 'Đây là khối lượng luyện tập ước tính. Sau đề luyện đầu tiên, xem lại điểm và điều chỉnh nhịp học nếu cần.',
    local: 'Kết quả đánh giá và lộ trình lưu trên trình duyệt này.',
    gradeExercises: 'Mở bài luyện của lớp', openPapers: 'Mở kho đề theo lớp', makePaper: 'Tạo đề tổng hợp'
  } : {
    title: 'Study plan for your target score',
    steps: ['Starting assessment', 'Choose a target score', 'Study plan'],
    intro: 'Choose a grade and answer 10 maths questions to see where you are starting and what to review.',
    chooseGrade: 'Grade to assess', pick: 'Choose a grade', start: 'Start assessment',
    loading: 'Loading the assessment…', error: 'The assessment could not load. Please try again.',
    question: (n) => 'Question ' + n + ' of ' + SIZE, unsure: 'I’m not sure',
    back: 'Back', next: 'Next question', submit: 'See starting score',
    baseline: 'Starting score', target: 'Target score', chooseTarget: 'Choose a score out of 10', showPlan: 'See study plan',
    tested: (grade, score) => grade + ' · ' + score + '/' + SIZE + ' correct',
    focus: 'Lessons to review first', strong: 'You got all 10 questions right. Try mixed practice for your grade.',
    retake: 'Retake or change grade', edit: 'Change target score', update: 'Update study plan',
    planTitle: (weeks) => weeks + '-week study plan',
    maintain: 'Your starting score meets your target. Practise regularly and use mixed papers to check your consistency.',
    exercises: 'Topic exercises', papers: 'Mixed practice papers', sessions: 'Frequency',
    exerciseTotal: (total) => total + ' exercises across the plan',
    exerciseWeek: (n) => n + ' exercises/week', paperTotal: (n) => n + (n === 1 ? ' paper' : ' papers'),
    sessionWeek: (n) => n + ' sessions/week',
    weeks: (from, to) => from === to ? 'Week ' + from : 'Weeks ' + from + '–' + to,
    review: 'Review topics', reviewDetail: 'Start with the lessons you missed. Read the solutions, then retry the questions.',
    check: 'Do papers and review mistakes', checkDetail: 'Work within the paper’s time limit. Set aside part of each session to review mistakes.',
    firstPaper: '1 paper at the end of week 2', weeklyPaper: '1 paper/week',
    note: 'Your workload is an estimate. After the first paper, use your score to decide whether to adjust your pace.',
    local: 'Your assessment and plan are saved in this browser.',
    gradeExercises: 'Open grade exercises', openPapers: 'Open papers by grade', makePaper: 'Create a mixed paper'
  };

  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const option = (value, label, selected) =>
    '<option value="' + esc(value) + '"' + (value === selected ? ' selected' : '') + '>' + esc(label) + '</option>';

  function workload(start, goal) {
    const gap = Math.max(0, goal - start);
    const band = Math.min(4, Math.ceil(gap / 2));
    const weeks = 2 + 2 * band;
    const reviewWeeks = weeks / 2;
    const earlyPaper = band >= 2;
    return { weeks, reviewWeeks, earlyPaper, papers: weeks - reviewWeeks + Number(earlyPaper),
      exercises: 6 + Math.ceil(2 * gap), sessions: 2 + band };
  }

  function validForms(forms) {
    return Array.isArray(forms) && forms.length === 2 && forms.every((set) => Array.isArray(set) &&
      set.length === SIZE && set.every((q) => q && typeof q.prompt === 'string' && typeof q.lesson === 'string' &&
        Array.isArray(q.options) && q.options.length === 4 && q.options.every((o) => typeof o === 'string') &&
        Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length));
  }

  window.lmJourneyPlanner = function (root, data) {
    const grades = new Map(data.tracks.filter((grade) => data.diagnostic?.[grade.id]).map((grade) => [grade.id, grade]));
    if (!grades.size) return;
    let saved = null;
    try {
      const value = JSON.parse(localStorage.getItem(KEY));
      if (value && grades.has(value.grade) && [0, 1].includes(value.form) &&
          Number.isInteger(value.correct) && value.correct >= 0 && value.correct <= SIZE &&
          Array.isArray(value.missed) && [null, ...TARGETS].includes(value.target)) saved = value;
    } catch { /* The planner still works with storage disabled. */ }

    const el = (s) => root.querySelector(s);
    const selection = 'grade';
    let screen = saved ? (saved.target === null ? 'target' : 'plan') : selection;
    let round = null;

    function save(value) {
      saved = value;
      try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* Keep the current session usable. */ }
    }

    function baseline() {
      return '<p class="jr-plan-baseline"><strong>' + esc(T.baseline) + ' <span>' + fmt(saved.correct) + '/10</span></strong>' +
        '<span>' + esc(T.tested(grades.get(saved.grade).name, saved.correct)) + '</span></p>';
    }

    function focusLessons() {
      const lessons = new Map(grades.get(saved.grade).ch.flatMap((ch) => ch.ls.map((ls) => [ls[0], ls])));
      const misses = new Map();
      saved.missed.filter((id) => lessons.has(id)).forEach((id) => misses.set(id, (misses.get(id) || 0) + 1));
      const picks = [...misses].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => lessons.get(id));
      if (!picks.length) return screen === 'target' && saved.correct === SIZE ? '<p>' + esc(T.strong) + '</p>' : '';
      return '<h3>' + esc(T.focus) + '</h3><ul class="jr-plan-focus">' + picks.map((ls) =>
        '<li><a href="' + esc(ls[2]) + '">' + esc(ls[1]) + '</a></li>').join('') + '</ul>';
    }

    function targetForm() {
      return '<form class="jr-plan-fields" id="jr-target-form"><label>' + esc(T.target) +
        '<select name="target" required>' + option('', T.chooseTarget) +
        TARGETS.map((score) => option(score, fmt(score) + '/10', saved.target)).join('') +
        '</select></label><button class="btn">' + esc(saved.target === null ? T.showPlan : T.update) + '</button></form>';
    }

    function plan() {
      const grade = grades.get(saved.grade), resources = data.diagnostic[saved.grade];
      const { weeks, reviewWeeks, earlyPaper, papers, exercises, sessions } = workload(saved.correct, saved.target);
      const metric = (label, value, detail = '') => '<div><dt>' + esc(label) + '</dt><dd><strong>' +
        esc(value) + '</strong>' + (detail ? '<small>' + esc(detail) + '</small>' : '') + '</dd></div>';
      const phase = (from, to, title, detail, tests) => '<li><p>' + esc(T.weeks(from, to)) + '</p><h4>' + esc(title) +
        '</h4><p>' + esc(detail) + '</p>' + (tests ? '<strong>' + esc(tests) + '</strong>' : '') + '</li>';
      return baseline() + '<div class="jr-plan-heading"><h3>' + esc(T.planTitle(weeks)) + '</h3><span>' +
        esc(T.target) + ' <strong>' + fmt(saved.target) + '/10</strong></span></div>' +
        (saved.correct >= saved.target ? '<p>' + esc(T.maintain) + '</p>' : '') +
        '<dl class="jr-plan-metrics">' +
        metric(T.exercises, T.exerciseWeek(exercises), T.exerciseTotal(exercises * weeks)) +
        metric(T.papers, T.paperTotal(papers)) + metric(T.sessions, T.sessionWeek(sessions)) + '</dl>' +
        '<ol class="jr-plan-phases">' +
        phase(1, reviewWeeks, T.review, (saved.correct === SIZE ? T.strong : T.reviewDetail), earlyPaper ? T.firstPaper : '') +
        phase(reviewWeeks + 1, weeks, T.check, T.checkDetail, T.weeklyPaper) + '</ol>' + focusLessons() +
        '<p class="tool-actions"><a class="btn btn-outline" href="' + esc(grade.url) + '">' + esc(T.gradeExercises) +
        '</a><a class="btn btn-outline" href="' + esc(resources.papers) + '">' +
        esc(resources.makePaper ? T.makePaper : T.openPapers) + '</a></p>' +
        '<p class="jr-plan-note">' + esc(T.note) + '</p><details><summary>' + esc(T.edit) + '</summary>' +
        targetForm() + '</details><p><button type="button" class="tool-link" data-choose-grade>' + esc(T.retake) + '</button></p>';
    }

    function assessment() {
      const question = round.questions[round.index];
      const guide = T.question(round.index + 1);
      return '<form id="jr-assessment" class="jr-assessment"><div class="jr-plan-heading"><h3 id="jr-question-progress" tabindex="-1">' +
        esc(guide) + '</h3><span>' + esc(grades.get(round.grade).name) + '</span></div>' +
        '<progress max="' + SIZE + '" value="' + (round.index + 1) + '" aria-label="' + esc(guide) + '"></progress>' +
        '<fieldset><legend>' + question.prompt + '</legend><div class="jr-plan-options">' +
        [...question.options, esc(T.unsure)].map((html, i) =>
          '<label><input type="radio" name="answer" value="' + i + '" required' +
          (round.answers[round.index] === i ? ' checked' : '') + '><span>' +
          (i < question.options.length ? '<b>' + String.fromCharCode(65 + i) + '.</b> ' : '') + html + '</span></label>').join('') +
        '</div></fieldset><div class="tool-actions"><button class="btn">' +
        esc(round.index === SIZE - 1 ? T.submit : T.next) +
        '</button><button type="button" class="btn btn-outline" id="jr-assessment-back">' + esc(T.back) + '</button></div></form>';
    }

    function setup() {
      return '<p>' + esc(T.intro) + '</p><form class="jr-plan-fields" id="jr-grade-form"><label>' +
        esc(T.chooseGrade) + '<select name="grade" required>' + option('', T.pick) +
        [...grades].map(([id, grade]) => option(id, grade.name, round?.grade || saved?.grade)).join('') +
        '</select></label><button class="btn">' + esc(T.start) + '</button>' +
        (saved ? '<button type="button" class="tool-link" id="jr-plan-back">' + esc(T.back) + '</button>' : '') +
        '</form><p class="tool-msg" role="status"></p>';
    }

    function show(focus = true) {
      const step = screen === 'plan' ? 2 : screen === 'target' ? 1 : 0;
      const steps = T.steps.map((label, i) => '<li' + (i === step ? ' aria-current="step"' : '') + '>' + esc(label) + '</li>').join('');
      const content = screen === 'plan' ? plan() : screen === 'target' ?
        baseline() + focusLessons() + targetForm() +
          '<p><button type="button" class="tool-link" data-choose-grade>' + esc(T.retake) + '</button></p>' :
        screen === 'test' ? assessment() : setup();
      root.innerHTML = '<h2 id="jr-plan-title" tabindex="-1">' + esc(T.title) + '</h2><ol class="jr-plan-steps">' +
        steps + '</ol>' + content + (screen === 'test' ? '' : '<p class="jr-plan-note">' + esc(T.local) + '</p>');
      if (focus) {
        const heading = el(screen === 'test' ? '#jr-question-progress' : '#jr-plan-title');
        heading.focus({ preventScroll: true });
        root.scrollIntoView({ block: 'start' });
      }
    }

    root.addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.target;
      const fields = new FormData(form);
      if (form.id === 'jr-grade-form') {
        const grade = fields.get('grade');
        if (!grades.has(grade)) return;
        const button = form.querySelector('button'), select = form.elements.grade, status = el('.tool-msg');
        button.disabled = select.disabled = true;
        status.textContent = T.loading;
        try {
          const response = await fetch(data.diagnostic[grade].url);
          if (!response.ok) throw new Error();
          const forms = await response.json();
          if (!validForms(forms)) throw new Error();
          if (!form.isConnected) return;
          const version = saved?.grade === grade ? 1 - saved.form : 0;
          round = { grade, version, questions: forms[version], index: 0, answers: [] };
          screen = 'test';
          show();
        } catch {
          button.disabled = select.disabled = false;
          status.textContent = T.error;
        }
      } else if (form.id === 'jr-assessment') {
        round.answers[round.index] = Number(fields.get('answer'));
        if (round.index === SIZE - 1) {
          const missed = round.questions.filter((q, i) => q.answer !== round.answers[i]).map((q) => q.lesson);
          save({ grade: round.grade, form: round.version, correct: SIZE - missed.length, missed, target: null });
          round = null;
          screen = 'target';
        } else round.index++;
        show();
      } else if (form.id === 'jr-target-form') {
        const target = Number(fields.get('target'));
        if (!TARGETS.includes(target)) return;
        save({ ...saved, target });
        screen = 'plan';
        show();
      }
    });

    root.addEventListener('click', (event) => {
      if (event.target.matches('#jr-assessment-back')) {
        const answer = el('input[name="answer"]:checked');
        if (answer) round.answers[round.index] = Number(answer.value);
        if (round.index > 0) round.index--;
        else screen = selection;
      } else if (event.target.matches('[data-choose-grade]')) screen = selection;
      else if (event.target.matches('#jr-plan-back')) screen = saved.target === null ? 'target' : 'plan';
      else return;
      show();
    });
    show(false);
  };
})();
