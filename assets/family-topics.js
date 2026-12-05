/* A topic score uses the questions from that topic in each submitted paper.
   A repeated mistake needs two consecutive misses on the same question. */
(function (root) {
  'use strict';

  function recordQuestion(topic, item, attempt) {
    let record = topic.questions.get(item.key);
    if (!record) {
      record = { streak: 0, partStreaks: [0, 0, 0, 0], hadGap: false };
      topic.questions.set(item.key, record);
    }
    if (record.attempt?.id === attempt.id) return;
    const missed = item.earned < item.max;
    if (!missed && record.streak >= 2) record.correction = { item, attempt };
    record.streak = missed ? record.streak + 1 : 0;
    if (missed) record.hadGap = true;
    if (item.parts) {
      record.partCorrections ??= [];
      record.partStreaks = item.parts.map((right, index) => {
        const streak = record.partStreaks[index];
        if (right && streak >= 2) record.partCorrections[index] = { item, attempt };
        return right ? 0 : streak + 1;
      });
    }
    record.attempt = attempt;
    record.item = item;
  }

  function finishTopic(topic) {
    const { rounds, questions } = topic;
    const finished = [...rounds.values()].map((round) => ({ ...round, score: round.earned / round.max * 10 }));
    const remaining = [...questions.values()].filter((row) => row.streak > 0).sort((a, b) =>
      b.streak - a.streak || b.attempt.at - a.attempt.at || a.item.index - b.item.index);
    const repeat = remaining.filter((row) => row.streak >= 2);
    const corrected = [...questions.values()].flatMap(({ correction, streak, partStreaks, partCorrections }) => {
      if (correction && !streak) return [correction];
      const groups = new Map();
      partCorrections?.forEach((entry, index) => {
        if (partStreaks[index]) return;
        const { item, attempt } = entry;
        if (!groups.has(attempt.id)) groups.set(attempt.id, { item, attempt, parts: [] });
        groups.get(attempt.id).parts.push('abcd'[index]);
      });
      return [...groups.values()];
    }).sort((a, b) => b.attempt.at - a.attempt.at);
    const fixed = [...questions.values()].filter((row) => row.hadGap && !row.streak).length;
    const last = finished.at(-1), prior = finished.at(-2);
    let status = 'building';
    if (repeat.length || last.score < 6) status = 'focus';
    else if (finished.length < 2) status = 'early';
    else if (questions.size >= 3 && prior.score >= 8 && last.score >= 8 && !remaining.length) status = 'steady';
    return { key: topic.key, title: topic.title, grade: topic.grade, rounds: finished, repeat, corrected, remaining, fixed, status };
  }

  function summarize(attempts, resolveTopic) {
    const topics = new Map();
    for (const attempt of attempts.slice().reverse()) {
      for (const item of attempt.items) {
        const { key, title, grade } = resolveTopic(item);
        if (!topics.has(key)) topics.set(key, { key, title, grade, rounds: new Map(), questions: new Map() });
        const topic = topics.get(key);
        if (!topic.rounds.has(attempt.id)) topic.rounds.set(attempt.id, { id: attempt.id, title: attempt.title, at: attempt.at, count: 0, earned: 0, max: 0 });
        const round = topic.rounds.get(attempt.id);
        round.count++;
        round.earned += item.earned;
        round.max += item.max;
        recordQuestion(topic, item, attempt);
      }
    }
    return [...topics.values()].map(finishTopic).sort((a, b) =>
      b.repeat.length - a.repeat.length || b.rounds.at(-1).at - a.rounds.at(-1).at || a.title.localeCompare(b.title));
  }

  function reviewGroups(topic) {
    const groups = new Map();
    for (const row of topic.remaining) {
      const { id, title, at } = row.attempt;
      if (!groups.has(id)) groups.set(id, { id, title, at, indexes: [] });
      groups.get(id).indexes.push(row.item.index);
    }
    return [...groups.values()];
  }

  function weekRecap(week, work, plan, now) {
    const end = Math.min(week.end, now + 1);
    const closed = now >= week.end;
    const done = (item) => item.completed_at != null && item.completed_at < end;
    const due = work.filter((item) => item.due_at > week.start && item.due_at <= week.end && item.created_at < end &&
      (item.cancelled_at ? item.cancelled_at >= end : item.status !== 'cancelled'));
    const completed = plan?.steps.filter(done).length || 0;
    const status = !plan ? 'none' : completed >= plan.total ? 'met' : closed ? 'missed' : 'active';
    const outstandingWork = due.filter((item) => !item.completed_at && !item.cancelled_at && item.due_at <= now);
    const lateWork = due.filter((item) => item.completed_at >= item.due_at && item.completed_at <= now);
    return {
      end, closed, completed, status, missing: due.filter((item) => !done(item)),
      outstandingWork, lateWork, outstanding: outstandingWork.length, late: lateWork.length
    };
  }

  function compareRecaps(weeks, work, plans, now) {
    const byWeek = new Map(plans.map((plan) => [plan.week_start, plan]));
    const rows = weeks.map((week) => {
      const plan = byWeek.get(week.start);
      return { ...week, plan, ...weekRecap(week, work, plan, now) };
    });
    const closedPlans = rows.filter((row) => row.closed && row.plan);
    return {
      rows, planned: closedPlans.length, met: closedPlans.filter((row) => row.status === 'met').length,
      outstanding: rows.reduce((total, row) => total + row.outstanding, 0),
      late: rows.reduce((total, row) => total + row.late, 0)
    };
  }

  function repeatAcrossWeeks(weeks, attempts, latestTopics, resolveTopic) {
    const keyOf = (topic, item) => topic.key + '|' + item.key;
    const rows = latestTopics.flatMap((topic) => topic.repeat.map((row) => ({ topic, ...row })));
    const seen = new Map(rows.map((row) => [keyOf(row.topic, row.item), []]));
    for (const attempt of attempts.slice().reverse()) {
      const week = weeks.find((week) => attempt.at >= week.start && attempt.at < week.end);
      if (!week) continue;
      const keys = new Set(attempt.items.map((item) => keyOf(resolveTopic(item), item)));
      for (const key of keys) seen.get(key)?.push(week.start);
    }
    return rows.flatMap((row) => {
      const dates = seen.get(keyOf(row.topic, row.item));
      // Each streak counts the latest consecutive attempts on that question or statement.
      const periods = [...new Set(dates.slice(-row.streak))];
      if (periods.length < 2) return [];
      const parts = row.partStreaks.flatMap((n, i) => n > 1 && new Set(dates.slice(-n)).size > 1 ? ['abcd'[i]] : []);
      return [{ ...row, periods, parts }];
    }).sort((a, b) => b.periods.length - a.periods.length || b.streak - a.streak);
  }

  const api = { summarize, reviewGroups, weekRecap, compareRecaps, repeatAcrossWeeks };
  if (typeof module === 'object') module.exports = api;
  else root.lmFamilyTopics = api;
})(globalThis);
