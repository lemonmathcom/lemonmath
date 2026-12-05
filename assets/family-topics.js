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
    record.streak = missed ? record.streak + 1 : 0;
    if (missed) record.hadGap = true;
    if (item.parts) record.partStreaks = item.parts.map((right, index) => right ? 0 : record.partStreaks[index] + 1);
    record.attempt = attempt;
    record.item = item;
  }

  function finishTopic(topic) {
    const { rounds, questions } = topic;
    const finished = [...rounds.values()].map((round) => ({ ...round, score: round.earned / round.max * 10 }));
    const remaining = [...questions.values()].filter((row) => row.streak > 0).sort((a, b) =>
      b.streak - a.streak || b.attempt.at - a.attempt.at || a.item.index - b.item.index);
    const repeat = remaining.filter((row) => row.streak >= 2);
    const fixed = [...questions.values()].filter((row) => row.hadGap && !row.streak).length;
    const last = finished.at(-1), prior = finished.at(-2);
    let status = 'building';
    if (repeat.length || last.score < 6) status = 'focus';
    else if (finished.length < 2) status = 'early';
    else if (questions.size >= 3 && prior.score >= 8 && last.score >= 8 && !remaining.length) status = 'steady';
    return { key: topic.key, title: topic.title, grade: topic.grade, rounds: finished, repeat, remaining, fixed, status };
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
    return { end, closed, completed, status, missing: due.filter((item) => !done(item)) };
  }

  const api = { summarize, reviewGroups, weekRecap };
  if (typeof module === 'object') module.exports = api;
  else root.lmFamilyTopics = api;
})(globalThis);
