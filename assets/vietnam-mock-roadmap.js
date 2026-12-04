((root) => {
  'use strict';

  const DAY = 86400000;
  const VIETNAM = 7 * 3600000;
  const WEAK = 65;
  const STRONG = 80;
  const dateIndex = (time) => Math.floor((time + VIETNAM) / DAY);
  const dateAt = (index) => index * DAY - VIETNAM;
  const percent = (record) => 100 * record.score / record.max;

  function levelAfter(runs) {
    let level = 1;
    let streak = 0;
    for (const run of runs) {
      if (run.level === 2) {
        if (percent(run) < WEAK) {
          level = 1;
          streak = 0;
        } else {
          level = 2;
        }
      } else if (level === 1) {
        streak = percent(run) >= STRONG ? streak + 1 : 0;
        if (streak >= 2) level = 2;
      }
    }
    return level;
  }

  function topicState(topic, weight, runs, assessment, today) {
    const level = levelAfter(runs);
    const last = runs.at(-1);
    const evidence = last && (!assessment || last.submittedAt >= assessment.submittedAt) ? last : assessment;
    if (!evidence) return { topic, weight, level, source: null, reason: 'unseen', due: null };

    const score = percent(evidence);
    const days = score < WEAK ? 1 : score < STRONG ? 3 : 7;
    const due = dateIndex(evidence.submittedAt) + days;
    let reason = 'maintain';
    if (due <= today) reason = 'due';
    else if (score < WEAK) reason = 'weak';
    else if (level === 2 && last?.level !== 2) reason = 'advance';
    else if (score < STRONG || level === 1) reason = 'reinforce';
    return { topic, weight, level, score, due, reason, source: evidence === last ? 'practice' : 'exam' };
  }

  function plan(weights, attempts, evidence, now = Date.now()) {
    const groups = new Map();
    for (const run of attempts) {
      if (!groups.has(run.topic)) groups.set(run.topic, []);
      groups.get(run.topic).push(run);
    }
    const priorities = { due: 0, weak: 1, advance: 2, reinforce: 3, unseen: 4, maintain: 5 };
    return Object.entries(weights).map(([topic, weight]) =>
      topicState(topic, weight, groups.get(topic) || [], evidence.get(topic), dateIndex(now)))
      .sort((a, b) => priorities[a.reason] - priorities[b.reason] ||
        (a.score ?? 101) - (b.score ?? 101) || b.weight - a.weight || a.topic.localeCompare(b.topic));
  }

  function examDay(date) {
    if (typeof date !== 'string' || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(date)) return null;
    const parsed = new Date(date + 'T00:00:00Z');
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return null;
    return parsed.getTime() / DAY;
  }

  const mondayOf = (day) => day - ((day + 3) % 7 + 7) % 7;
  const answered = (run) => !Array.isArray(run.marks) || run.marks.some((mark) => mark && !mark.blank);

  function weekly(rows, { date, target }, max, mocks, drills, limit = 5, now = Date.now()) {
    const today = dateIndex(now);
    const end = examDay(date);
    const latest = mocks.findLast((run) => run.max === max && run.submittedAt <= now && answered(run)) || null;
    if (end === null || end <= today) return { today, end, latest, weeks: [], total: 0 };
    const base = mondayOf(today);
    const total = Math.ceil((end - base) / 7);
    const goal = target * 100 / max;
    const behind = latest ? goal - percent(latest) : 0;
    const cadence = behind >= 10 ? 2 : 4;
    const lastMockWeek = latest ? mondayOf(dateIndex(latest.submittedAt)) : null;
    const endWeek = mondayOf(end - 1);
    const finalMockWeek = end - endWeek < 3 ? endWeek - 7 : endWeek;
    let nextMockWeek = lastMockWeek === null ? base : lastMockWeek + cadence * 7;
    const completedTopics = new Set(drills.filter((run) =>
      run.submittedAt <= now && dateIndex(run.submittedAt) >= base && answered(run)).map((run) => run.topic));
    const completed = completedTopics.size + Number(lastMockWeek === base);
    const covered = new Map([...completedTopics].map((topic) => [topic, 0]));
    const weeks = [];
    for (let week = 0; week < Math.min(total, limit); week++) {
      const monday = base + week * 7;
      const start = Math.max(monday, today);
      const last = Math.min(monday + 6, end - 1);
      const days = last - start + 1;
      const final = week === total - 1;
      const done = week === 0 ? completed : 0;
      let slots = Math.min(Math.max(0, 3 - done), days);
      const tasks = [];
      const finalMock = monday === finalMockWeek && (lastMockWeek === null || lastMockWeek < monday);
      if (slots && end - start >= 3 && (finalMock || monday >= nextMockWeek)) {
        tasks.push({ kind: 'mock', final: finalMock });
        nextMockWeek = monday + cadence * 7;
        slots--;
      }
      const priority = (row) => {
        const known = row.score !== undefined;
        const due = row.due !== null && row.due <= last;
        const gap = known ? Math.max(0, goal - row.score) : 0;
        const lastWeek = covered.get(row.topic);
        const wait = lastWeek === undefined ? 8 : Math.min(8, week - lastWeek);
        const recentPenalty = lastWeek === week - 1 ? (known && row.score < WEAK ? 20 : 65) : 0;
        return (due ? 32 : 0) + (known && row.score < WEAK ? 32 : 0) + (known ? gap : 22) +
          row.weight * 2 + wait * 4 - recentPenalty;
      };
      const chosen = rows.filter((row) => week > 0 || !completedTopics.has(row.topic) ||
        (row.score < WEAK && row.due !== null && row.due <= last))
        .sort((a, b) => priority(b) - priority(a) || a.topic.localeCompare(b.topic)).slice(0, slots);
      for (const row of chosen) {
        covered.set(row.topic, week);
        tasks.push({ kind: 'topic', topic: row.topic, level: row.level, review: row.due !== null && row.due <= last });
      }
      weeks.push({ start, end: last, done, final, tasks });
    }
    return { today, end, latest, weeks, total };
  }

  const api = { levelAfter, plan, dateAt, examDay, dateIndex, weekly };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.lmMockRoadmap = api;
})(globalThis);
