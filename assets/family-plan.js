(function () {
  'use strict';
  const vi = document.documentElement.lang === 'vi';
  const T = vi ? {
    title: 'Kế hoạch ôn hằng tuần', setup: 'Lập kế hoạch', current: 'Tuần này', next: 'Tuần tới', week: 'Tuần học',
    goal: 'Mục tiêu của tuần', example: 'Ví dụ: Sửa các lỗi tính phân số và luyện thêm hình học',
    count: 'Số bài ôn trong tuần', grade: 'Lớp', day: 'Ngày ôn', task: 'Bài ôn', select: 'Chọn bài ôn',
    based: 'Lịch gợi ý dựa trên phiếu đã nộp và các bài kiểm tra của bài học. Bạn có thể đổi bài và ngày trước khi giao.',
    suggested: 'Phiếu từ câu chưa đạt', weak: 'Bài có điểm thấp lặp lại', lessons: 'Bài học có sẵn',
    related: 'Bài cùng chủ đề với bài còn thiếu', draftOpen: 'Bạn đang sửa một bản nháp. Đóng bản nháp này để lấy gợi ý cho tuần khác.',
    draftGoal: (titles) => titles.length ? 'Ôn lại ' + titles.join(', ') : 'Ôn tập và hoàn thành các bài trong kế hoạch',
    preview: 'Xem trước kế hoạch', back: 'Chỉnh sửa lịch', cancel: 'Đóng', updateGoal: 'Sửa mục tiêu', result: 'Xem bài nộp', comparison: 'So sánh trước và sau',
    assign: 'Giao cả kế hoạch', saved: 'Đã giao kế hoạch.', goalSaved: 'Đã lưu mục tiêu.',
    load: 'Đang lưu…', net: 'Chưa lưu được. Hãy thử lại.',
    empty: 'Chưa giao kế hoạch tuần nào.', progress: (n, max) => `${n}/${max} bài hoàn thành`,
    reviewName: (topic) => `Ôn lại · ${topic}`, questions: (n) => `${n} câu`,
    states: { pending: 'Chưa nộp', overdue: 'Quá hạn', done: 'Đúng hạn', late: 'Nộp muộn', cancelled: 'Đã hủy' },
    errors: { plan_exists: 'Tuần này đã có kế hoạch. Chọn tuần khác hoặc tải lại bảng theo dõi.',
      plan_goal: 'Nhập mục tiêu của tuần.', plan_date: 'Chọn ngày còn lại trong tuần kế hoạch.',
      plan_week: 'Chọn tuần này hoặc tuần tới.', plan_steps: 'Kế hoạch cần từ 1 đến 7 bài.',
      plan_unavailable: 'Kế hoạch này không còn sửa được. Hãy cập nhật bảng theo dõi.',
      plan_lesson_conflict: 'Một bài học đã được giao hoặc xuất hiện hai lần. Hãy đổi bài đó.',
      comparison_unavailable: 'Bài nộp dùng để soạn phiếu ôn đã thay đổi. Hãy tải lại bảng theo dõi và chọn lại.',
      assignment_conflict: 'Danh sách đã đạt giới hạn bài giao hoặc quyền truy cập đã thay đổi.' }
  } : {
    title: 'Weekly study plan', setup: 'Make a plan', current: 'This week', next: 'Next week', week: 'Week',
    goal: 'Weekly goal', example: 'For example: Correct fraction mistakes and practise geometry',
    count: 'Number of assignments this week', grade: 'Grade', day: 'Review date', task: 'Activity', select: 'Choose an activity',
    based: 'Suggestions use submitted worksheets, tests and lesson quiz scores. Change the activities or dates before assigning.',
    suggested: 'Worksheets from missed questions', weak: 'Lessons with repeated low scores', lessons: 'Existing lessons',
    related: 'Lessons related to missing work', draftOpen: 'You are editing a draft. Close it to open suggestions for a different week.',
    draftGoal: (titles) => titles.length ? 'Review ' + titles.join(', ') : 'Practise and complete the assignments in the plan',
    preview: 'Preview plan', back: 'Edit schedule', cancel: 'Close', updateGoal: 'Edit goal', result: 'View submission', comparison: 'Compare before and after',
    assign: 'Assign the whole plan', saved: 'Plan assigned.', goalSaved: 'Goal saved.',
    load: 'Saving…', net: 'Could not save. Please try again.',
    empty: 'No weekly plans yet.', progress: (n, max) => `${n}/${max} assignments completed`,
    reviewName: (topic) => `Review · ${topic}`, questions: (n) => `${n} questions`,
    states: { pending: 'To do', overdue: 'Overdue', done: 'On time', late: 'Submitted late', cancelled: 'Cancelled' },
    errors: { plan_exists: 'This week already has a plan. Choose another week or refresh the dashboard.',
      plan_goal: 'Enter a weekly goal.', plan_date: 'Choose a date in this plan’s week that has not passed.',
      plan_week: 'Choose this week or next week.', plan_steps: 'A plan needs one to seven assignments.',
      plan_unavailable: 'This plan can no longer be edited. Refresh the dashboard.',
      plan_lesson_conflict: 'A lesson was assigned already or appears twice. Choose a different lesson.',
      comparison_unavailable: 'The submission used for the worksheet has changed. Refresh the dashboard and choose again.',
      assignment_conflict: 'The assignment limit was reached or access has changed.' }
  };
  const DAY = 864e5, VN = 7 * 3600e3;
  const date = (at) => new Date(at + VN).toISOString().slice(0, 10);
  const fmt = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  const score = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-GB', { maximumFractionDigits: 2 });
  const range = (at) => fmt.format(at) + ' – ' + fmt.format(at + 6 * DAY);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const states = new WeakMap();
  const button = (action, label, main = false) => `<button type="button" class="btn${main ? '' : ' btn-outline'}" data-plan-action="${action}">${label}</button>`;
  const opt = (id, label, selected) => `<option value="${esc(id)}"${selected ? ' selected' : ''}>${esc(label)}</option>`;
  const requestId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) => byte.toString(16).padStart(2, '0')).join('');

  function mount(host, context, request) {
    let state = states.get(context.owner);
    if (!state) { state = {}; states.set(context.owner, state); }
    const { now, monday, plans, topics, lessons, weakLessons, work } = context;
    const weeks = [monday, monday + 7 * DAY].filter((week) => !plans.some((plan) => plan.week_start === week));
    if (state.draft && !weeks.includes(state.draft.week) && !state.busy) { state.draft = null; state.confirm = false; }
    const recommendation = state.draft ? state.draft.recommendation : request;
    const ranked = (recommendation?.topics || topics).slice().sort((a, b) => Number(b.status === 'focus') - Number(a.status === 'focus'));
    const suggestions = new Map(ranked.flatMap((topic) =>
      window.lmFamilyTopics.reviewGroups(topic).slice(0, 2).map((group) => ['r:' + topic.key + ':' + group.id, {
        title: T.reviewName(topic.title).slice(0, 90), group, grade: topic.grade, topic: topic.title
      }])));
    const openLessons = new Set(work.filter((item) => item.kind === 'lesson' && ['pending', 'overdue'].includes(item.status)).map((item) => item.lesson_id));
    const weak = new Set(weakLessons.map((item) => item.lesson_id));
    const carryTopics = new Set((recommendation?.missing || []).map((item) => lessons.get(item.lesson_id)?.topic.key).filter(Boolean));
    const isRelated = (item) => carryTopics.has(item.topic.key);
    const grade = (id) => T.grade + ' ' + id.slice(1);
    const reviewOptions = (gradeId) => [...suggestions].filter(([, item]) => !item.grade || item.grade === gradeId);
    const lessonOptions = (gradeId) => [...lessons.values()].filter((item) => item.count && item.grade === gradeId && !openLessons.has(item.id));
    const preferredLessons = (gradeId) => {
      const options = lessonOptions(gradeId);
      return options.filter((item) => weak.has(item.id)).concat(options.filter((item) => !weak.has(item.id) && isRelated(item)));
    };
    function makeSteps(draft) {
      const first = Math.max(draft.week, Math.floor((now + VN) / DAY) * DAY - VN);
      const days = Math.round((draft.week + 7 * DAY - first) / DAY);
      const reviews = reviewOptions(draft.grade).map(([key]) => key);
      const picked = reviews.concat(preferredLessons(draft.grade).map((item) => 'l:' + item.id));
      const used = new Set(draft.steps.slice(0, draft.count).map((step) => step.key));
      draft.steps = Array.from({ length: draft.count }, (_, i) => {
        const at = first + Math.floor(i * days / draft.count) * DAY;
        const existing = draft.steps[i];
        const key = existing?.key || picked.find((id) => !used.has(id)) || reviews[i % Math.max(1, reviews.length)] || '';
        used.add(key);
        const scheduled = existing?.date || date(at);
        return { date: scheduled >= date(first) && scheduled <= date(draft.week + 6 * DAY) ? scheduled : date(at), key };
      });
    }
    function selections(step) {
      const options = lessonOptions(state.draft.grade);
      const optionForLesson = (item) => opt('l:' + item.id, item.title, step.key === 'l:' + item.id);
      const group = (label, items) => items.length ? `<optgroup label="${label}">${items.join('')}</optgroup>` : '';
      return opt('', T.select) +
        group(T.suggested, reviewOptions(state.draft.grade).map(([key, item]) =>
          opt(key, item.title + ' · ' + T.questions(item.group.indexes.length), key === step.key))) +
        group(T.weak, options.filter((item) => weak.has(item.id)).map(optionForLesson)) +
        group(T.related, options.filter((item) => !weak.has(item.id) && isRelated(item)).map(optionForLesson)) +
        group(T.lessons, options.filter((item) => !weak.has(item.id) && !isRelated(item)).map(optionForLesson));
    }
    function start(week, recommendation) {
      state.edit = null; state.confirm = false; state.message = '';
      const reviewGrade = [...suggestions.values()].find((item) => item.grade)?.grade;
      const lessonGrade = [...lessons.values()].find((item) => weak.has(item.id) || isRelated(item))?.grade;
      const grade = (recommendation && (reviewGrade || lessonGrade)) || context.owner.grade || reviewGrade || lessonGrade || 'g1';
      const available = 7 - (week === monday ? Math.floor((now - monday) / DAY) : 0);
      const suggested = reviewOptions(grade).length + preferredLessons(grade).length;
      const draft = { week, grade, goal: '', count: Math.min(3, available, recommendation ? suggested || 1 : 3), steps: [], recommendation };
      makeSteps(draft);
      if (recommendation) {
        const titles = draft.steps.map(({ key }) => suggestions.get(key)?.topic || lessons.get(key.slice(2))?.topic.title).filter(Boolean);
        draft.goal = T.draftGoal([...new Set(titles)]).slice(0, 200);
      }
      state.draft = draft;
    }
    function editor() {
      const draft = state.draft;
      const min = date(Math.max(draft.week, now));
      return `<form data-plan-form="draft" class="pa-form"><p><strong>${esc(context.name)}</strong></p><p class="pa-meta">${T.based}</p>
        <div class="pa-form-grid"><label>${T.week}<select name="week">${weeks.map((week) => opt(week, (week === monday ? T.current : T.next) + ' · ' + range(week), week === draft.week)).join('')}</select></label>
        <label>${T.grade}<select name="grade">${Array.from({ length: 12 }, (_, i) => 'g' + (i + 1)).map((id) => opt(id, grade(id), id === draft.grade)).join('')}</select></label></div>
        <label>${T.goal}<input name="goal" maxlength="200" required placeholder="${esc(T.example)}" value="${esc(draft.goal)}"></label>
        <label>${T.count}<input type="number" name="target" min="1" max="7" value="${draft.count}" required></label>
        <ol class="pa-plan-steps">${draft.steps.map((step, i) => `<li class="pa-form-grid"><label>${T.day}<input name="date-${i}" type="date" min="${min}" max="${date(draft.week + 6 * DAY)}" value="${esc(step.date)}" required></label>
        <label>${T.task}<select name="task-${i}" required>${selections(step)}</select></label></li>`).join('')}</ol>
        <div class="pa-actions"><button type="submit" class="btn">${T.preview}</button>${button('close', T.cancel)}</div></form>`;
    }
    function preview() {
      const draft = state.draft;
      return `<div class="pa-form"><h4 tabindex="-1">${T.preview} · ${esc(context.name)}</h4><p>${range(draft.week)} · ${esc(draft.goal)}</p>
        <ol class="pa-plan-steps">${draft.steps.map((step) => {
          const suggestion = suggestions.get(step.key);
          const title = suggestion ? suggestion.title + ' · ' + T.questions(Math.min(suggestion.group.indexes.length, 20)) : lessons.get(step.key.slice(2))?.title || T.task;
          return `<li>${fmt.format(new Date(step.date + 'T00:00:00+07:00'))} · ${esc(title)}</li>`;
        }).join('')}</ol>
        <div class="pa-actions">${button('publish', T.assign, true)}${button('back', T.back)}</div></div>`;
    }
    function planList() {
      return plans.map((plan) => `<details class="pa-plan" ${plan.week_start >= monday ? 'open' : ''}>
        <summary>${range(plan.week_start)} · ${T.progress(plan.completed, plan.total)}</summary>
        ${state.edit === plan.id ? `<form data-plan-form="goal" class="pa-form"><label>${T.goal}<input name="goal" required maxlength="200" value="${esc(state.goal)}"></label>
          <div class="pa-actions"><button type="submit" class="btn">${T.updateGoal}</button>${button('close', T.cancel)}</div></form>` :
          `<p>${esc(plan.goal)}</p>${plan.week_start >= monday ? `<button type="button" class="btn btn-outline" data-plan-action="edit" data-id="${esc(plan.id)}">${T.updateGoal}</button>` : ''}`}
        <progress max="${plan.total}" value="${plan.completed}" aria-label="${T.progress(plan.completed, plan.total)}"></progress>
        <ul class="pa-work">${plan.steps.map((step) => `<li><span>${fmt.format(step.due_at - 1)} · ${esc(step.title || lessons.get(step.lesson_id)?.title || T.task)}</span>
          <div class="pa-actions"><span class="pa-state pa-${step.status}">${T.states[step.status]}${step.score == null ? '' : ' · ' + score.format(step.score) + '/10'}</span>
          ${step.completed_at && step.title ? `<button type="button" class="btn btn-outline" data-act="${step.follow_up ? 'paper-compare' : 'paper-review'}" data-id="${esc(step.id)}">${step.follow_up ? T.comparison : T.result}</button>` : ''}</div></li>`).join('')}</ul></details>`).join('');
    }
    function render() {
      if (!host.isConnected) return;
      host.innerHTML = `<h3>${T.title}</h3>${state.draft ? state.confirm ? preview() : editor() : weeks.length ? button('new', T.setup, true) : ''}
        <p class="pa-status" role="status">${esc(state.message || '')}</p>${plans.length ? planList() : `<p class="pa-meta">${T.empty}</p>`}`;
      if (state.busy) host.querySelectorAll('button, input, select').forEach((control) => { control.disabled = true; });
    }
    function updateDraft(control) {
      if (control.name === 'goal' && state.edit) { state.goal = control.value; return; }
      const draft = state.draft;
      if (!draft) return;
      if (control.name === 'goal') draft.goal = control.value;
      const [field, index] = control.name.split('-');
      if (field === 'date' && draft.steps[index]) draft.steps[index].date = control.value;
      if (field === 'task' && draft.steps[index]) draft.steps[index].key = control.value;
    }
    host.oninput = (event) => updateDraft(event.target);
    host.onchange = (event) => {
      event.stopPropagation();
      const { target } = event;
      updateDraft(target);
      const draft = state.draft;
      if (!draft || !['week', 'grade', 'target'].includes(target.name)) return;
      if (target.name === 'week') draft.week = Number(target.value);
      if (target.name === 'grade') { draft.grade = target.value; draft.steps = draft.steps.map((step) => ({ date: step.date })); }
      if (target.name === 'target') draft.count = Math.max(1, Math.min(7, Math.round(Number(target.value) || 1)));
      makeSteps(draft); render(); host.querySelector('[name="' + target.name + '"]')?.focus();
    };
    async function save(action, payload) {
      if (state.busy) return;
      state.busy = true; state.message = T.load; render();
      const result = await context.post(action, payload);
      state.busy = false;
      state.message = result.error ? T.errors[result.error] || T.net : action === 'plan-goal' ? T.goalSaved : T.saved;
      if (!result.error) {
        state.draft = null; state.edit = null; state.confirm = false;
        if (context.isCurrent()) await context.refresh();
      }
      render();
    }
    host.onclick = ({ target }) => {
      const control = target.closest('[data-plan-action]');
      if (!control || state.busy) return;
      switch (control.dataset.planAction) {
        case 'new':
          start(weeks[0]); render(); host.querySelector('[name="goal"]').focus();
          break;
        case 'edit':
          state.draft = null; state.edit = control.dataset.id; state.goal = plans.find((plan) => plan.id === state.edit).goal;
          render(); host.querySelector('[name="goal"]').focus();
          break;
        case 'close': state.draft = null; state.edit = null; state.confirm = false; state.message = ''; render(); break;
        case 'back': state.confirm = false; render(); host.querySelector('[name="goal"]').focus(); break;
        case 'publish': {
          const draft = state.draft;
          if (!draft || !state.confirm) return;
          const steps = draft.steps.map(({ date, key }) => {
            const suggestion = suggestions.get(key);
            if (!suggestion) return { date, lesson: key.slice(2) };
            const { id, at, indexes } = suggestion.group;
            return { date, title: suggestion.title, source: { id, submitted_at: at, indexes: indexes.slice(0, 20) } };
          });
          save('plan-assign', { week: date(draft.week), goal: draft.goal, steps, request_id: draft.request });
          break;
        }
      }
    };
    host.onsubmit = (event) => {
      event.preventDefault(); event.stopPropagation();
      if (state.busy || !event.target.reportValidity()) return;
      const form = event.target;
      if (form.dataset.planForm === 'goal') {
        save('plan-goal', { id: state.edit, goal: form.elements.goal.value });
        return;
      }
      const draft = state.draft;
      draft.goal = form.elements.goal.value.trim();
      if (!draft.goal) { form.elements.goal.focus(); return; }
      draft.steps = draft.steps.map((_, i) => ({ date: form.elements['date-' + i].value, key: form.elements['task-' + i].value }));
      draft.request = requestId();
      state.confirm = true; render(); host.querySelector('h4').focus();
    };
    if (request && weeks.includes(request.week) && !state.busy) {
      if (!state.draft) start(request.week, request);
      else if (state.draft.week !== request.week) state.message = T.draftOpen;
    }
    if (state.draft && !state.confirm && state.draft.steps.some((step) => !step.key)) makeSteps(state.draft);
    const focused = host.contains(document.activeElement) ? document.activeElement : null;
    render();
    if (request) (host.querySelector('[name="goal"]') || host.querySelector('h4'))?.focus();
    else if (focused?.name) host.querySelector('[name="' + focused.name + '"]')?.focus();
  }
  window.lmFamilyPlan = { mount };
})();
