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

  const api = { levelAfter, plan, dateAt };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.lmMockRoadmap = api;
})(globalThis);
