(function () {
  'use strict';
  const vi = document.documentElement.lang === 'vi';
  const T = vi ? {
    title: 'Tổng kết cuối tuần', week: 'Tuần tổng kết', ongoing: 'Tuần đang diễn ra',
    goal: 'Mục tiêu tuần', noPlan: 'Chưa giao kế hoạch cho tuần này.',
    expectation: 'Kết quả mục tiêu tính theo số bài trong kế hoạch đã hoàn thành trước khi tuần kết thúc.',
    done: (n, total) => `${n}/${total} bài trong kế hoạch`,
    status: { met: 'Đã đạt số bài mục tiêu', active: 'Đang thực hiện', missed: 'Chưa đạt khi kết tuần' },
    missing: 'Bài còn thiếu', clear: 'Không còn bài thiếu theo hạn của tuần này.',
    pending: 'Chưa nộp', overdue: 'Quá hạn', openAtClose: 'Chưa nộp khi kết tuần',
    nowDone: 'Đã nộp sau khi tuần kết thúc', cancelled: 'Đã hủy sau khi tuần kết thúc',
    unknown: 'Bài học', errors: 'Lỗi còn lặp lại', empty: 'Chưa ghi nhận lỗi lặp lại trong các phiếu và đề đã nộp.',
    load: 'Đang đối chiếu các lần làm bài…', error: 'Chưa tải được các lỗi lặp lại.', retry: 'Thử lại',
    scope: 'Đối chiếu các phiếu và đề do bố mẹ giao đã nộp trong 60 ngày tính đến mốc tổng kết.',
    repeats: (n) => `Chưa đạt ${n} lần liên tiếp`, parts: (s) => `Ý còn sai lặp lại ${s}`,
    source: 'Xem bài đã nộp', more: (n) => `Xem thêm ${n} lỗi`, next: (period) => `Gợi ý kế hoạch tuần ${period}`,
    exists: (period) => `Đã giao kế hoạch cho tuần ${period}.`, preparing: 'Đang chuẩn bị bản nháp…'
  } : {
    title: 'End-of-week summary', week: 'Summary week', ongoing: 'This week is in progress',
    goal: 'Weekly goal', noPlan: 'There is no assigned plan for this week.',
    expectation: 'Goal progress counts assignments in the plan completed by the end of the week.',
    done: (n, total) => `${n}/${total} plan assignments`,
    status: { met: 'Assignment target met', active: 'In progress', missed: 'Target unmet at week end' },
    missing: 'Missing assignments', clear: 'All assignments due this week are accounted for.',
    pending: 'To do', overdue: 'Overdue', openAtClose: 'Missing at week end',
    nowDone: 'Submitted after week end', cancelled: 'Cancelled after week end',
    unknown: 'Lesson', errors: 'Repeated mistakes', empty: 'No repeated mistakes found in submitted worksheets or tests.',
    load: 'Checking submissions…', error: 'Repeated mistakes could not be loaded.', retry: 'Retry',
    scope: 'Based on parent-assigned worksheets and tests submitted in the 60 days up to the summary date.',
    repeats: (n) => `Missed ${n} times in a row`, parts: (s) => `Statements repeatedly missed ${s}`,
    source: 'View submission', more: (n) => `Show ${n} more mistakes`, next: (period) => `Suggest a plan for ${period}`,
    exists: (period) => `A plan has already been assigned for ${period}.`, preparing: 'Preparing a draft…'
  };
  const DAY = 864e5, WEEK = 7 * DAY;
  const states = new WeakMap();
  const fmt = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  const range = (start) => fmt.format(start) + ' – ' + fmt.format(start + WEEK - DAY);
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const action = (id, label) => `<button type="button" class="btn btn-outline" data-recap-action="${id}">${label}</button>`;

  function mount(host, context) {
    const { owner, now, weeks, monday, work, plans, lessons, post, resolveTopic } = context;
    let state = states.get(owner);
    if (state?.now !== now) {
      state = { now, selected: state?.selected, history: new Map() };
      states.set(owner, state);
    }
    if (!weeks.some((week) => week.start === state.selected)) {
      const current = weeks.at(-1);
      const previous = weeks.slice().reverse().find((week) => week.end <= now && (week.results.length ||
        plans.some((plan) => plan.week_start === week.start) || work.some((item) => item.due_at > week.start && item.due_at <= week.end)));
      state.selected = (now >= current.start + 5 * DAY ? current : previous || current).start;
    }

    function history(end) {
      if (state.history.has(end)) return state.history.get(end);
      const loading = (async () => {
        const since = end - 60 * DAY;
        let cursor = { at: end, id: '0' };
        const attempts = [];
        do {
          const page = await post('topics', { before: cursor });
          if (page.error) return { error: page.error };
          attempts.push(...page.attempts.filter((item) => item.at >= since));
          cursor = page.next;
        } while (cursor && cursor.at >= since);
        return { topics: window.lmFamilyTopics.summarize(attempts, resolveTopic) };
      })();
      state.history.set(end, loading);
      return loading;
    }

    function missingLabel(item, closed) {
      if (!closed) return item.status === 'overdue' ? T.overdue : T.pending;
      return item.completed_at ? T.nowDone : item.cancelled_at ? T.cancelled : T.openAtClose;
    }

    function showMistakes(target, result) {
      if (result.error) {
        target.innerHTML = `<p role="status">${T.error}</p>${action('retry', T.retry)}`;
        return;
      }
      const mistakes = result.topics.flatMap((topic) => topic.repeat.map((row) => ({ topic, ...row })));
      if (!mistakes.length) { target.innerHTML = `<p>${T.empty}</p>`; return; }
      const row = ({ topic, item, streak, partStreaks, attempt }) => {
        const parts = partStreaks.flatMap((n, i) => n >= 2 ? ['abcd'[i]] : []);
        return `<li><div><strong>${esc(topic.title)}</strong><p>${esc(item.prompt)}</p>
          <p class="pa-meta">${T.repeats(streak)}${parts.length ? ' · ' + T.parts(parts.join(', ')) : ''}</p></div>
          <button type="button" class="btn btn-outline" data-act="paper-review" data-id="${esc(attempt.id)}">${T.source}</button></li>`;
      };
      target.innerHTML = `<ul class="pa-work">${mistakes.slice(0, 4).map(row).join('')}</ul>` +
        (mistakes.length > 4 ? `<details><summary>${T.more(mistakes.length - 4)}</summary><ul class="pa-work">${mistakes.slice(4).map(row).join('')}</ul></details>` : '');
    }

    function render() {
      const week = weeks.find((item) => item.start === state.selected);
      const plan = plans.find((item) => item.week_start === week.start);
      const recap = window.lmFamilyTopics.weekRecap(week, work, plan, now);
      const next = week.end;
      const nextExists = plans.some((plan) => plan.week_start === next);
      host.innerHTML = `<div class="pa-between"><h3>${T.title}</h3>
        <label class="pa-select">${T.week}<select name="recapWeek">${weeks.slice().reverse().map((item) =>
          `<option value="${item.start}"${item === week ? ' selected' : ''}>${range(item.start)}${item.end > now ? ' · ' + T.ongoing : ''}</option>`).join('')}</select></label></div>
        <section><h4>${T.goal}</h4>${plan ? `<p><strong>${esc(plan.goal)}</strong></p><p>${T.status[recap.status]} · ${T.done(recap.completed, plan.total)}</p>
          <p class="pa-meta">${T.expectation}</p>` : `<p>${T.noPlan}</p>`}</section>
        <section><h4>${T.missing} (${recap.missing.length})</h4>${recap.missing.length ? `<ul class="pa-work">${recap.missing.map((item) =>
          `<li><span>${fmt.format(item.due_at - 1)} · ${esc(item.title || lessons.get(item.lesson_id)?.title || T.unknown)}</span>
          <span class="pa-state pa-${item.completed_at ? 'done' : 'overdue'}">${missingLabel(item, recap.closed)}</span></li>`).join('')}</ul>` : `<p>${T.clear}</p>`}</section>
        <section><h4>${T.errors}</h4><p class="pa-meta">${T.scope}</p><div data-recap-mistakes aria-live="polite"><p>${T.load}</p></div></section>
        ${nextExists ? `<p class="pa-meta">${T.exists(range(next))}</p>` : next >= monday && next <= monday + WEEK ? action('next', T.next(range(next))) : ''}
        <p data-recap-status class="pa-status" role="status"></p>`;
      const target = host.querySelector('[data-recap-mistakes]');
      history(recap.end).then((result) => {
        if (target.isConnected && context.isCurrent()) showMistakes(target, result);
      });
      host.onchange = (event) => {
        if (event.target.name !== 'recapWeek') return;
        state.selected = Number(event.target.value);
        render(); host.querySelector('[name="recapWeek"]').focus();
      };
      host.onclick = async ({ target }) => {
        const control = target.closest('[data-recap-action]');
        if (!control || control.disabled) return;
        if (control.dataset.recapAction === 'retry') {
          state.history.delete(recap.end);
          render();
          return;
        }
        control.disabled = true;
        const status = host.querySelector('[data-recap-status]');
        status.textContent = T.preparing;
        const current = await history(now + 1);
        if (!control.isConnected || !context.isCurrent()) return;
        control.disabled = false;
        if (current.error) {
          state.history.delete(now + 1);
          status.textContent = T.error;
          return;
        }
        status.textContent = '';
        context.openPlan({ week: next, topics: current.topics, missing: recap.missing.filter((item) => !item.completed_at && !item.cancelled_at) });
      };
    }

    render();
  }

  window.lmFamilyRecap = { mount };
})();
