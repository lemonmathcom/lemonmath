(() => {
  'use strict';

  const vi = document.documentElement.lang === 'vi';
  const L = vi ? {
    title: 'Lịch ôn theo tuần', examDate: 'Ngày thi', target: 'Điểm mục tiêu', save: 'Lưu ngày thi và mục tiêu',
    scale: (max) => 'Theo thang chấm tự động của đề trên Lemonmath (tối đa ' + max + ' điểm).',
    spt: 'Thang này tính phần chấm tự động của SPT.',
    invalidDate: 'Chọn ngày thi từ hôm nay trở đi.',
    invalidTarget: (max) => 'Nhập điểm lớn hơn 0 và không quá ' + max + ', tối đa hai chữ số thập phân.',
    saved: 'Đã lưu mục tiêu.', failed: 'Chưa lưu được mục tiêu. Hãy thử lại.', expired: 'Ngày thi đã qua. Nhập ngày mới để tiếp tục.',
    examToday: 'Hôm nay là ngày thi.', noGoal: 'Nhập ngày thi và điểm mục tiêu để tạo lịch.',
    remaining: (n) => 'Còn ' + n + ' ngày đến kỳ thi.',
    latest: 'Điểm thi thử gần nhất', goal: 'Mục tiêu', gap: 'Còn thiếu', reached: 'Đã đạt mục tiêu ở lượt gần nhất.',
    noScore: 'Làm một đề thi thử để xác định mức điểm hiện tại.',
    note: 'Lịch gợi ý tối đa ba lượt mỗi tuần và tự sắp xếp khi có điểm mới. Mỗi dạng đã luyện và đề thi thử đã làm được tính một lượt trong tuần. Các tuần sau là dự kiến.',
    week: (n) => 'Tuần ' + n, last: 'Tuần cuối', current: 'Tuần này',
    done: (n) => 'Đã làm ' + n + ' lượt theo lịch tuần.', complete: 'Không còn lượt nào được gợi ý cho tuần này.',
    review: 'Ôn lại', practise: 'Luyện', levels: ['Củng cố', 'Nâng cao'],
    mock: 'Làm đề thi thử để đo lại điểm', finalMock: 'Làm đề thi thử cuối trước ngày thi',
    more: 'Hiện thêm tuần'
  } : {
    title: 'Weekly study schedule', examDate: 'Exam date', target: 'Target score', save: 'Save exam date and target',
    scale: (max) => 'Use the automatically marked score on Lemonmath (up to ' + max + ' points).',
    spt: 'This scale covers the automatically marked SPT sections.',
    invalidDate: 'Choose today or a future exam date.',
    invalidTarget: (max) => 'Enter a score above 0 and up to ' + max + ', with at most two decimal places.',
    saved: 'Target saved.', failed: 'The target could not be saved. Please retry.', expired: 'The exam date has passed. Enter a new date to continue.',
    examToday: 'Your exam is today.', noGoal: 'Enter your exam date and target score to make a schedule.',
    remaining: (n) => n + (n === 1 ? ' day' : ' days') + ' until your exam.',
    latest: 'Latest mock score', goal: 'Target', gap: 'Points to go', reached: 'You met your target in the latest mock.',
    noScore: 'Take a mock exam to see your current score.',
    note: 'The schedule suggests up to three sessions per week and updates after each new score. Each topic practised and the mock exam count once per week. Future weeks are provisional.',
    week: (n) => 'Week ' + n, last: 'Final week', current: 'This week',
    done: (n) => n + (n === 1 ? ' session' : ' sessions') + ' counted this week.', complete: 'No more sessions are suggested for this week.',
    review: 'Review', practise: 'Practise', levels: ['Consolidation', 'Advanced'],
    mock: 'Take a mock exam to check your score', finalMock: 'Take a final mock before the exam',
    more: 'Show more weeks'
  };
  const locale = vi ? 'vi-VN' : 'en';
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const calendar = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  const engine = window.lmMockRoadmap;
  const points = (score) => format.format(score / 100);
  const dates = (day) => calendar.format(engine.dateAt(day));
  const inputDate = (day) => new Date(day * 86400000).toISOString().slice(0, 10);

  function element(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function drawSchedule(node, context, visibleWeeks) {
    node.replaceChildren();
    const { goal, max, mocks, drills, rows, topics } = context;
    if (!goal) {
      node.append(element('p', L.noGoal));
      return;
    }
    const schedule = engine.weekly(rows, goal, max, mocks, drills, visibleWeeks);
    const stats = [L.goal + ' ' + points(goal.target) + '/' + points(max)];
    if (schedule.latest) {
      stats.push(L.latest + ' ' + points(schedule.latest.score) + '/' + points(max));
      const remaining = goal.target - schedule.latest.score;
      stats.push(remaining > 0 ? L.gap + ' ' + points(remaining) : L.reached);
    } else stats.push(L.noScore);
    node.append(element('p', stats.join(' · ')));

    if (!schedule.weeks.length) {
      node.append(element('p', schedule.end === schedule.today ? L.examToday : L.expired));
      return;
    }
    node.append(element('p', L.remaining(schedule.end - schedule.today) + ' ' + L.note));
    for (const [index, week] of schedule.weeks.entries()) {
      const section = element('details');
      section.className = 'mock-week';
      section.open = index === 0;
      const dateRange = week.start === week.end ? dates(week.start) : dates(week.start) + ' – ' + dates(week.end);
      const label = [L.week(index + 1), index === 0 ? L.current : '', week.final ? L.last : '', dateRange].filter(Boolean);
      section.append(element('summary', label.join(' · ')));
      const content = element('div');
      if (week.done) content.append(element('p', L.done(week.done)));
      if (week.tasks.length) {
        const tasks = element('ol');
        for (const task of week.tasks) {
          const item = element('li');
          if (task.kind === 'mock') {
            const anchor = element('a', task.final ? L.finalMock : L.mock);
            anchor.href = context.examUrl;
            item.append(anchor);
          } else {
            const label = (task.review ? L.review : L.practise) + ' ' + topics[task.topic];
            item.append(context.topicLink(task.topic, label), ' · ' + L.levels[task.level - 1]);
          }
          tasks.append(item);
        }
        content.append(tasks);
      } else content.append(element('p', L.complete));
      section.append(content);
      node.append(section);
    }
    if (visibleWeeks < schedule.total) {
      const more = element('button', L.more);
      more.type = 'button';
      more.className = 'btn btn-ghost';
      more.addEventListener('click', () => {
        context.showMore();
        const week = node.querySelectorAll('.mock-week')[visibleWeeks];
        week?.querySelector('summary')?.focus();
      });
      node.append(more);
    }
  }

  function mount(root) {
    let context;
    let dirty = false;
    let goalVersion;
    let limit = 5;
    const title = element('h4', L.title);
    const form = element('form');
    form.className = 'mock-weekly-form';
    form.noValidate = true;
    const dateLabel = element('label', L.examDate);
    const dateInput = element('input');
    dateInput.type = 'date';
    dateInput.required = true;
    dateInput.name = 'exam-date';
    dateLabel.append(dateInput);
    const scoreLabel = element('label', L.target);
    const score = element('input');
    score.type = 'text';
    score.inputMode = 'decimal';
    score.name = 'target-score';
    score.required = true;
    score.maxLength = 7;
    score.setAttribute('aria-describedby', 'mock-target-scale');
    scoreLabel.append(score);
    const button = element('button', L.save);
    button.type = 'submit';
    button.className = 'btn btn-ghost';
    form.append(dateLabel, scoreLabel, button);
    const scale = element('p');
    scale.id = 'mock-target-scale';
    const status = element('p');
    status.setAttribute('role', 'status');
    const list = element('div');
    list.dataset.mockWeekList = '';
    root.replaceChildren(title, form, scale, status, list);
    form.addEventListener('input', () => {
      dirty = true;
      status.textContent = '';
    });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const day = engine.examDay(dateInput.value);
      if (day === null || day < engine.dateIndex(Date.now())) {
        status.textContent = L.invalidDate;
        dateInput.focus();
        return;
      }
      const input = score.value.trim().replace(',', '.');
      const value = /^\d+(?:\.\d{1,2})?$/.test(input) ? Math.round(Number(input) * 100) : 0;
      if (!value || value > context.max) {
        status.textContent = L.invalidTarget(points(context.max));
        score.focus();
        return;
      }
      const current = context;
      button.disabled = true;
      dateInput.disabled = true;
      score.disabled = true;
      try {
        const saved = await current.save(dateInput.value, value);
        if (context.exam !== current.exam || context.owner !== current.owner) return;
        dirty = false;
        goalVersion = saved.updatedAt;
        context.goal = saved;
        status.textContent = L.saved;
        drawSchedule(list, context, limit);
      } catch (_) {
        if (context.exam === current.exam && context.owner === current.owner) status.textContent = L.failed;
      } finally {
        button.disabled = false;
        dateInput.disabled = false;
        score.disabled = false;
      }
    });
    return (next) => {
      if (context?.exam !== next.exam || context.owner !== next.owner) {
        dirty = false;
        goalVersion = undefined;
        limit = 5;
        dateInput.value = '';
        score.value = '';
        status.textContent = '';
      }
      context = { ...next, showMore: () => { limit += 5; drawSchedule(list, context, limit); } };
      dateInput.min = inputDate(engine.dateIndex(Date.now()));
      scale.textContent = L.scale(points(next.max)) + (next.exam === 'spt' ? ' ' + L.spt : '');
      if (!dirty && goalVersion !== next.goal?.updatedAt) {
        dateInput.value = next.goal?.date || '';
        score.value = next.goal ? points(next.goal.target) : '';
        goalVersion = next.goal?.updatedAt;
      }
      drawSchedule(list, context, limit);
    };
  }

  window.lmMockWeekly = { mount };
})();
