/* Insight selects and grades exercises from the Lemonmath practice bank. */
(function (root) {
  'use strict';
  const levels = ['NB', 'TH', 'VD', 'VDC'];
  const starts = { review: 0, steady: 1, stretch: 2 };
  const day = 86400000;
  const reviewDays = [1, 3, 7, 14];

  function topicsFor(data) {
    const groups = [], topics = new Map();
    const keys = new Map([['', '']]);
    const all = [];
    data.chapters.forEach((chapter, ci) => {
      const chapterItems = [], lessons = [];
      chapter.lessons.forEach((lesson, li) => {
        const id = ci + '-' + li;
        const skill = JSON.stringify([chapter.title, lesson.title]);
        const items = lesson.items.map((ref) => ({
          ...ref, topic: id, title: lesson.title, skill, difficulty: Math.max(0, levels.indexOf(ref.level))
        }));
        lessons.push({ id, title: lesson.title });
        topics.set(id, items);
        keys.set(id, skill);
        chapterItems.push(...items);
      });
      groups.push({ id: String(ci), title: chapter.title, lessons });
      topics.set(String(ci), chapterItems);
      keys.set(String(ci), JSON.stringify([chapter.title]));
      all.push(...chapterItems);
    });
    topics.set('', all);
    return { groups, topics, keys, sources: data.sources || [], hints: data.hints === true };
  }

  function choose(pool, used, difficulty, skills, { retrySkill, recent = [], now = Date.now(), random = Math.random } = {}) {
    let best, lowest = Infinity;
    const recentlySeen = new Set(recent);
    for (const ref of pool) {
      if (used.has(ref.id)) continue;
      const skill = skills[ref.skill];
      const distance = Math.abs(difficulty - ref.difficulty);
      const retry = retrySkill === ref.skill && ref.difficulty <= difficulty;
      const due = skill?.dueAt <= now;
      const rank = 3 * distance + (ref.difficulty > difficulty ? 0.65 : 0) +
        1.6 * (skill?.score ?? 0.62) - (retry ? 1.7 : 0) - (due ? 0.6 : 0) +
        (recentlySeen.has(ref.key ?? ref.id) ? 3.2 : 0) + (ref.generated ? 0.12 : 0) + random() * 0.28;
      if (rank < lowest) {
        best = ref;
        lowest = rank;
      }
    }
    return best;
  }

  function record(skills, ref, correct, usedHint, now = Date.now()) {
    const old = skills[ref.skill] || { seen: 0, correct: 0, score: 0.62 };
    const independent = correct && !usedHint;
    const aheadOfSchedule = independent && old.dueAt > now;
    const reviewStep = independent ? Math.min((old.reviewStep ?? -1) + Number(!aheadOfSchedule), reviewDays.length - 1) : 0;
    skills[ref.skill] = {
      seen: old.seen + 1,
      correct: old.correct + Number(correct),
      score: old.score * 0.72 + 0.28 * (correct ? (usedHint ? 0.72 : 1) : 0),
      reviewStep: correct ? reviewStep : -1,
      dueAt: aheadOfSchedule ? old.dueAt : now + (correct ? reviewDays[reviewStep] * day : 0)
    };
  }

  function adapt(current, streak, correct, usedHint, actual = current) {
    if (!correct) return { difficulty: Math.max(0, Math.min(current, actual) - 1), streak: 0 };
    if (usedHint) return { difficulty: current, streak: 0 };
    if (actual < current) return { difficulty: current, streak: 0 };
    if (streak >= 1) return { difficulty: Math.min(3, current + 1), streak: 0 };
    return { difficulty: current, streak: 1 };
  }

  function startingLevel(goal, pool, skills) {
    const scores = [...new Set(pool.map((ref) => ref.skill))]
      .map((key) => skills[key]).filter((skill) => skill?.seen >= 2);
    const average = scores.length ? scores.reduce((sum, skill) => sum + skill.score, 0) / scores.length : 0.62;
    const adjustment = average < 0.45 ? -1 : average > 0.82 ? 1 : 0;
    return Math.min(3, Math.max(0, (starts[goal] ?? starts.steady) + adjustment));
  }

  function reviewFocus(pool, skills, now = Date.now()) {
    let best, highest = -Infinity;
    for (const ref of pool) {
      const skill = skills[ref.skill];
      if (!skill?.seen || (skill.score >= 0.57 && !(skill.dueAt <= now))) continue;
      const priority = 1 - skill.score + (skill.dueAt <= now ? 0.25 : 0);
      if (priority > highest) {
        best = ref;
        highest = priority;
      }
    }
    return best;
  }

  const numberAnswer = (value) => {
    const normalized = value.trim().replace('−', '-').replace(',', '.');
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized) ? Number(normalized) : NaN;
  };

  function gradeAnswer(item, answer) {
    if (item.y === 'mc') return /^[A-D]$/.test(answer) ? answer === item.k : null;
    if (item.y === 'tf') return /^[TF]{4}$/.test(answer) ? answer === item.k : null;
    const value = numberAnswer(answer);
    return Number.isFinite(value) ? Math.abs(value - numberAnswer(item.k)) < 1e-9 : null;
  }

  const api = { topicsFor, choose, record, adapt, startingLevel, reviewFocus, gradeAnswer, levels };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LMInsight = api;
})(typeof window === 'undefined' ? globalThis : window);
