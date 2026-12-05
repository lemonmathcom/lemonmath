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
    exists: (period) => `Đã giao kế hoạch cho tuần ${period}.`, preparing: 'Đang chuẩn bị bản nháp…',
    compare: 'So sánh qua các tuần', duration: 'Khoảng so sánh', weeks: (n) => `${n} tuần gần đây`, weekShort: 'Tuần',
    detail: 'Tổng kết từng tuần', open: (period) => `Xem tổng kết tuần ${period}`, view: 'Xem',
    rate: 'Tỉ lệ tuần đạt mục tiêu', countMet: (met, planned) => `${met}/${planned} tuần đã chốt có kế hoạch`,
    noClosedPlan: 'Chưa có tuần đã chốt có kế hoạch', outstanding: 'Còn thiếu', late: 'Nộp muộn',
    note: 'Tỉ lệ đạt mục tiêu chỉ tính tuần đã chốt có kế hoạch. Bài còn thiếu là bài đã quá hạn, chưa nộp. Hai cột bài tập tính theo tuần đến hạn.',
    noGoal: 'Chưa giao', persistent: 'Lỗi vẫn lặp lại qua nhiều tuần',
    persistentScope: 'Chỉ hiện câu còn sai và có bài nộp ghi nhận lỗi trong ít nhất hai tuần đang xem.',
    noPersistent: 'Chưa ghi nhận lỗi lặp lại ở nhiều tuần.', periods: (n) => `Có lỗi ở ${n} tuần`,
    partPeriods: (s) => `Ý sai ở nhiều tuần ${s}`, loadingValue: 'Đang tải', unavailable: 'Chưa có dữ liệu',
    openWork: (n, name, period) => `Xem ${n} bài ${name.toLowerCase()} của tuần ${period}`,
    lateDetail: 'Bài nộp muộn', fullSummary: 'Xem toàn bộ tổng kết',
    dueLabel: (day) => `Hạn ${day}`, submittedLabel: (day) => `Nộp ngày ${day}`,
    noOutstanding: 'Hiện không còn bài quá hạn chưa nộp của tuần này.', noLate: 'Chưa có bài nộp muộn của tuần này.',
    corrected: 'Lỗi lặp lại đã sửa', correctedIn: (day) => `Làm đúng ngày ${day}`, correctedParts: (s) => `Đã sửa ý ${s}`,
    noCorrected: 'Chưa ghi nhận lần làm đúng sau chuỗi sai lặp lại trong khoảng đang xem.',
    pickHelp: (max) => `Chọn tối đa ${max} câu cần ôn lại. Câu đúng/sai giữ nguyên các ý.`,
    pick: 'Chọn câu', picked: (n, max) => `Đã chọn ${n}/${max} câu`,
    prepareReview: 'Soạn phiếu ôn từ câu đã chọn', preparingReview: 'Đang soạn phiếu ôn…'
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
    exists: (period) => `A plan has already been assigned for ${period}.`, preparing: 'Preparing a draft…',
    compare: 'Compare across weeks', duration: 'Comparison period', weeks: (n) => `Last ${n} weeks`, weekShort: 'Week',
    detail: 'Weekly details', open: (period) => `View summary for ${period}`, view: 'View',
    rate: 'Weeks with the target met', countMet: (met, planned) => `${met}/${planned} closed weeks with a plan`,
    noClosedPlan: 'No closed weeks with a plan', outstanding: 'Missing', late: 'Submitted late',
    note: 'The target rate uses closed weeks with a plan. Missing work is overdue and unsubmitted. Both assignment counts use the week the work was due.',
    noGoal: 'No plan', persistent: 'Mistakes recurring across weeks',
    persistentScope: 'Shows questions still being missed, with errors recorded in submissions from at least two of the displayed weeks.',
    noPersistent: 'No repeated mistakes across weeks yet.', periods: (n) => `Missed in ${n} weeks`,
    partPeriods: (s) => `Statements missed in multiple weeks ${s}`, loadingValue: 'Loading', unavailable: 'Unavailable',
    openWork: (n, name, period) => `View ${n} ${name.toLowerCase()} assignments due ${period}`,
    lateDetail: 'Late submissions', fullSummary: 'View full weekly summary',
    dueLabel: (day) => `Due ${day}`, submittedLabel: (day) => `Submitted ${day}`,
    noOutstanding: 'There is no overdue, unsubmitted work due this week.', noLate: 'There are no late submissions for this week.',
    corrected: 'Recurring mistakes corrected', correctedIn: (day) => `Answered correctly on ${day}`, correctedParts: (s) => `Corrected statements ${s}`,
    noCorrected: 'No corrections after repeated misses have been recorded in this period.',
    pickHelp: (max) => `Choose up to ${max} questions to review. True/false questions keep all their statements.`,
    pick: 'Select question', picked: (n, max) => `${n}/${max} questions selected`,
    prepareReview: 'Make a worksheet from selected questions', preparingReview: 'Preparing the worksheet…'
  };
  const DAY = 864e5, WEEK = 7 * DAY;
  const states = new WeakMap();
  const fmt = new Intl.DateTimeFormat(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  const percent = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-GB', { style: 'percent', maximumFractionDigits: 0 });
  const range = (start) => fmt.format(start) + ' – ' + fmt.format(start + WEEK - DAY);
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const action = (id, label) => `<button type="button" class="btn btn-outline" data-recap-action="${id}">${label}</button>`;

  function mount(host, context) {
    const { owner, now, monday, work, plans, lessons, post, resolveTopic, weeks: recentWeeks } = context;
    const topicTools = window.lmFamilyTopics;
    const allWeeks = Array.from({ length: 8 }, (_, i) => {
      const start = monday - (7 - i) * WEEK;
      return { start, end: start + WEEK };
    });
    let state = states.get(owner);
    if (state?.now !== now) {
      state = { now, selected: state?.selected, filter: state?.filter, length: state?.length || 4,
        history: new Map(), picked: state?.picked || new Set() };
      states.set(owner, state);
    }

    function attempts() {
      if (state.attempts) return state.attempts;
      state.attempts = (async () => {
        const since = allWeeks[0].end - 60 * DAY;
        let cursor = { at: now + 1, id: '0' };
        const attempts = [];
        do {
          const page = await post('topics', { before: cursor });
          if (page.error) return { error: page.error };
          attempts.push(...page.attempts.filter((item) => item.at >= since));
          cursor = page.next;
        } while (cursor && cursor.at >= since);
        return { attempts };
      })();
      return state.attempts;
    }

    function history(end) {
      if (state.history.has(end)) return state.history.get(end);
      const loading = attempts().then((result) => {
        if (result.error) return result;
        const recent = result.attempts.filter((item) => item.at < end && item.at >= end - 60 * DAY);
        return { attempts: recent, topics: topicTools.summarize(recent, resolveTopic) };
      });
      state.history.set(end, loading);
      return loading;
    }

    function clearHistory() {
      state.attempts = null;
      state.history.clear();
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

    function detailWork(recap) {
      const filtered = state.filter;
      const rows = filtered === 'late' ? recap.lateWork : filtered === 'outstanding' ? recap.outstandingWork : recap.missing;
      const title = filtered === 'late' ? T.lateDetail : filtered === 'outstanding' ? T.outstanding : T.missing;
      const empty = filtered === 'late' ? T.noLate : filtered === 'outstanding' ? T.noOutstanding : T.clear;
      return `<section><h4 id="pa-recap-work-title" tabindex="-1">${title} (${rows.length})</h4>${rows.length ? `<ul class="pa-work">${rows.map((item) => {
        const lesson = lessons.get(item.lesson_id);
        const name = item.title ? esc(item.title) : lesson ? `<a href="${esc(lesson.url)}">${esc(lesson.title)}</a>` : T.unknown;
        const due = fmt.format(item.due_at - 1);
        if (filtered !== 'late') return `<li><span>${due} · ${name}</span>
          <span class="pa-state pa-${item.completed_at ? 'done' : 'overdue'}">${missingLabel(item, recap.closed)}</span></li>`;
        return `<li><div><strong>${name}</strong><p class="pa-meta">${T.dueLabel(due)} · ${T.submittedLabel(fmt.format(item.completed_at))}</p></div>
          ${item.title ? `<button type="button" class="btn btn-outline" data-act="paper-review" data-id="${esc(item.id)}">${T.source}</button>` : ''}</li>`;
      }).join('')}</ul>` : `<p>${empty}</p>`}${filtered ? action('full', T.fullSummary) : ''}</section>`;
    }

    function comparison({ rows, planned, met, outstanding, late }) {
      const metric = (label, value, note = '') => `<div><dt>${label}</dt><dd><strong>${value}</strong>${note ? `<span>${note}</span>` : ''}</dd></div>`;
      const workCount = (row, type) => row[type] ? `<button type="button" class="pa-week-count" data-recap-action="week"
        data-week="${row.start}" data-filter="${type}" aria-label="${T.openWork(row[type], T[type], range(row.start))}">${row[type]}</button>` : '0';
      return `<section aria-labelledby="pa-compare-title"><div class="pa-between"><h4 id="pa-compare-title">${T.compare}</h4>
        <label class="pa-select">${T.duration}<select name="compareWeeks">${[4, 8].map((n) => `<option value="${n}"${state.length === n ? ' selected' : ''}>${T.weeks(n)}</option>`).join('')}</select></label></div>
        <dl class="pa-metrics">
          ${metric(T.rate, planned ? percent.format(met / planned) : '—', planned ? T.countMet(met, planned) : T.noClosedPlan)}
          ${metric(T.outstanding, outstanding)}${metric(T.late, late)}
        </dl>
        <p class="pa-meta" id="pa-compare-note">${T.note}</p>
        <div class="pa-table-wrap" role="region" tabindex="0" aria-labelledby="pa-compare-title">
          <table class="pa-table pa-week-comparison" aria-describedby="pa-compare-note"><thead><tr>
            <th scope="col">${T.weekShort}</th><th scope="col">${T.goal}</th><th scope="col">${T.outstanding}</th>
            <th scope="col">${T.late}</th><th scope="col">${T.errors}</th><th scope="col">${T.detail}</th>
          </tr></thead><tbody>${rows.slice().reverse().map((row) => `<tr>
            <th scope="row">${range(row.start)}${row.closed ? '' : `<small>${T.ongoing}</small>`}</th>
            <td>${row.plan ? `<strong>${percent.format(row.completed / row.plan.total)}</strong>
              <small>${row.completed}/${row.plan.total} · ${T.status[row.status]}</small>` : T.noGoal}</td>
            <td>${workCount(row, 'outstanding')}</td><td>${workCount(row, 'late')}</td>
            <td data-repeat-week="${row.start}"><small>${T.loadingValue}</small></td>
            <td><button type="button" class="btn btn-outline" data-recap-action="week" data-week="${row.start}"
              aria-label="${T.open(range(row.start))}"${row.start === state.selected && !state.filter ? ' aria-current="true"' : ''}>${T.view}</button></td>
          </tr>`).join('')}</tbody></table>
        </div>
        <h4>${T.persistent}</h4><p class="pa-meta">${T.persistentScope}</p><div data-recap-persistent aria-live="polite"><p>${T.load}</p></div>
        <h4 class="pa-section">${T.corrected}</h4><div data-recap-corrected aria-live="polite"><p>${T.load}</p></div>
      </section>`;
    }

    async function renderComparison(rows) {
      const target = host.querySelector('[data-recap-persistent]');
      const correctedTarget = host.querySelector('[data-recap-corrected]');
      const cells = [...host.querySelectorAll('[data-repeat-week]')].reverse();
      const historyByWeek = await Promise.all(rows.map((row) => history(row.end)));
      if (!target.isConnected || !context.isCurrent()) return;
      historyByWeek.forEach((result, i) => {
        cells[i].textContent = result.error ? T.unavailable : result.topics.reduce((sum, topic) => sum + topic.repeat.length, 0);
      });
      const recent = historyByWeek.at(-1);
      if (recent.error) {
        target.innerHTML = `<p role="status">${T.error}</p>${action('retry', T.retry)}`;
        correctedTarget.textContent = T.unavailable;
        return;
      }
      const persistent = topicTools.repeatAcrossWeeks(rows, recent.attempts, recent.topics, resolveTopic);
      const key = ({ item, attempt }) => attempt.id + ':' + item.index;
      const available = new Set(persistent.map(key));
      for (const id of state.picked) if (!available.has(id)) state.picked.delete(id);
      const row = ({ topic, item, periods, parts, attempt }) => `<li><div><label class="pa-recap-pick">
        <input type="checkbox" name="recapPick" value="${esc(key({ item, attempt }))}" aria-label="${esc(T.pick + ' · ' + item.prompt)}">
        <strong>${esc(topic.title)}</strong></label>
        <p>${esc(item.prompt)}</p><p class="pa-meta">${T.periods(periods.length)} · ${periods.map(range).join(' / ')}
        ${parts.length ? ' · ' + T.partPeriods(parts.join(', ')) : ''}</p></div>
        <button type="button" class="btn btn-outline" data-act="paper-review" data-id="${esc(attempt.id)}">${T.source}</button></li>`;
      target.innerHTML = persistent.length ? `<p class="pa-meta">${T.pickHelp(context.maxPaper)}</p><ul class="pa-work">${persistent.slice(0, 4).map(row).join('')}</ul>` +
        (persistent.length > 4 ? `<details><summary>${T.more(persistent.length - 4)}</summary><ul class="pa-work">${persistent.slice(4).map(row).join('')}</ul></details>` : '') +
        `<div class="pa-actions pa-recap-review-actions">${action('make-review', T.prepareReview)}<span data-pick-count class="pa-meta" role="status"></span></div>
        <p data-pick-error class="pa-status" role="status"></p>` :
        `<p>${T.noPersistent}</p>`;
      if (persistent.length) {
        const draft = target.querySelector('[data-recap-action="make-review"]');
        const count = target.querySelector('[data-pick-count]');
        const errorBox = target.querySelector('[data-pick-error]');
        const boxes = [...target.querySelectorAll('[name="recapPick"]')];
        let waiting = false;
        function updatePicks() {
          const disabled = waiting || context.isBusy();
          count.textContent = T.picked(state.picked.size, context.maxPaper);
          draft.disabled = disabled || !state.picked.size;
          for (const box of boxes) {
            box.checked = state.picked.has(box.value);
            box.disabled = disabled || (!box.checked && state.picked.size >= context.maxPaper);
          }
        }
        target.onchange = ({ target: input }) => {
          if (input.name !== 'recapPick') return;
          if (input.checked && state.picked.size < context.maxPaper) state.picked.add(input.value);
          else state.picked.delete(input.value);
          errorBox.textContent = '';
          updatePicks();
        };
        draft.onclick = async (event) => {
          event.stopPropagation();
          const picks = persistent.filter((row) => state.picked.has(key(row)))
            .map(({ item, attempt }) => ({ id: attempt.id, index: item.index, at: attempt.at }));
          const onAssigned = () => picks.forEach(({ id, index }) => state.picked.delete(id + ':' + index));
          waiting = true;
          errorBox.textContent = T.preparingReview;
          updatePicks();
          const error = await context.openReview(picks, () => target.isConnected, onAssigned);
          if (!target.isConnected) return;
          errorBox.textContent = error || '';
          waiting = false;
          updatePicks();
        };
        updatePicks();
      }
      const corrected = recent.topics.flatMap((topic) => topic.corrected
        .filter(({ attempt }) => attempt.at >= rows[0].start).map((entry) => ({ ...entry, topic })))
        .sort((a, b) => b.attempt.at - a.attempt.at);
      const correctedRow = ({ topic, item, attempt, parts }) => `<li><div><strong>${esc(topic.title)}</strong><p>${esc(item.prompt)}</p>
        <p class="pa-meta">${parts ? T.correctedParts(parts.join(', ')) + ' · ' : ''}${T.correctedIn(fmt.format(attempt.at))}</p></div>
        <button type="button" class="btn btn-outline" data-act="paper-review" data-id="${esc(attempt.id)}">${T.source}</button></li>`;
      correctedTarget.innerHTML = corrected.length ? `<ul class="pa-work">${corrected.slice(0, 4).map(correctedRow).join('')}</ul>` +
        (corrected.length > 4 ? `<details><summary>${T.more(corrected.length - 4)}</summary><ul class="pa-work">${corrected.slice(4).map(correctedRow).join('')}</ul></details>` : '') :
        `<p>${T.noCorrected}</p>`;
    }

    function render() {
      const weeks = allWeeks.slice(-state.length);
      if (!weeks.some((week) => week.start === state.selected)) {
        const current = weeks.at(-1);
        const previous = weeks.slice().reverse().find((week) => week.end <= now && (recentWeeks.some((item) => item.start === week.start && item.results.length) ||
          plans.some((plan) => plan.week_start === week.start) ||
          work.some((item) => item.due_at > week.start && item.due_at <= week.end)));
        state.selected = (now >= current.start + 5 * DAY ? current : previous || current).start;
        state.filter = null;
      }
      const summary = topicTools.compareRecaps(weeks, work, plans, now);
      const week = weeks.find((item) => item.start === state.selected);
      const recap = summary.rows.find((item) => item.start === state.selected);
      const plan = recap.plan;
      const next = week.end;
      const nextExists = plans.some((plan) => plan.week_start === next);
      host.innerHTML = `<h3>${T.title}</h3>${comparison(summary)}
        <div class="pa-between"><h4 tabindex="-1" id="pa-recap-detail-title">${T.detail}</h4>
        <label class="pa-select">${T.week}<select name="recapWeek">${weeks.slice().reverse().map((item) =>
          `<option value="${item.start}"${item === week ? ' selected' : ''}>${range(item.start)}${item.end > now ? ' · ' + T.ongoing : ''}</option>`).join('')}</select></label></div>
        <section><h4>${T.goal}</h4>${plan ? `<p><strong>${esc(plan.goal)}</strong></p><p>${T.status[recap.status]} · ${T.done(recap.completed, plan.total)}</p>
          <p class="pa-meta">${T.expectation}</p>` : `<p>${T.noPlan}</p>`}</section>
        ${detailWork(recap)}
        <section><h4>${T.errors}</h4><p class="pa-meta">${T.scope}</p><div data-recap-mistakes aria-live="polite"><p>${T.load}</p></div></section>
        ${nextExists ? `<p class="pa-meta">${T.exists(range(next))}</p>` : next >= monday && next <= monday + WEEK ? action('next', T.next(range(next))) : ''}
        <p data-recap-status class="pa-status" role="status"></p>`;
      renderComparison(summary.rows);
      const target = host.querySelector('[data-recap-mistakes]');
      history(recap.end).then((result) => {
        if (target.isConnected && context.isCurrent()) showMistakes(target, result);
      });
      host.onchange = (event) => {
        const { name, value } = event.target;
        if (name === 'recapWeek') { state.selected = Number(value); state.filter = null; }
        else if (name === 'compareWeeks') state.length = Number(value);
        else return;
        render(); host.querySelector('[name="' + name + '"]').focus();
      };
      host.onclick = async ({ target }) => {
        const control = target.closest('[data-recap-action]');
        if (!control || control.disabled) return;
        if (control.dataset.recapAction === 'retry') {
          clearHistory();
          render();
          return;
        }
        if (['week', 'full'].includes(control.dataset.recapAction)) {
          if (control.dataset.week) state.selected = Number(control.dataset.week);
          state.filter = control.dataset.filter || null;
          render(); host.querySelector(state.filter ? '#pa-recap-work-title' : '#pa-recap-detail-title').focus();
          return;
        }
        control.disabled = true;
        const status = host.querySelector('[data-recap-status]');
        status.textContent = T.preparing;
        const current = await history(now + 1);
        if (!control.isConnected || !context.isCurrent()) return;
        control.disabled = false;
        if (current.error) {
          clearHistory();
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
