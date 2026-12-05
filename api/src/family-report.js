import { reportWeeks } from './class-report.js';

const DAY = 864e5;
const WEAK = 6.5;
const HIGH = 8;

export function familyWork(row, now) {
  const { id, lesson_id, note, created_at, due_at, completed_at, score, cancelled_at, kind, title, duration_min, started_at, review_source_id, plan_id } = row;
  const status = cancelled_at ? 'cancelled' : completed_at ? (completed_at < due_at ? 'done' : 'late') :
    now >= due_at ? 'overdue' : 'pending';
  return { id, lesson_id, note, created_at, due_at, completed_at, cancelled_at, score, status, kind, title, duration_min, started_at, follow_up: !!review_source_id, plan_id };
}

export function compareFamilyAttempts(after, before) {
  const max = after.reduce((sum, row) => sum + row.max, 0);
  const total = (rows) => rows.reduce((sum, row) => sum + row.pts, 0);
  return {
    before: total(before) / max * 10,
    after: total(after) / max * 10,
    questions: before
  };
}

export function familyReport(doc, assignments, now) {
  const log = doc.log.filter((e) => e.t <= now).map((e) => ({
    lesson_id: e.l, kind: e.k, number: e.q, at: e.t, score: e.g / e.m * 10
  }));
  for (const item of assignments) {
    if (item.kind !== 'lesson' && item.completed_at && item.score != null) {
      log.push({ lesson_id: '', work_id: item.id, title: item.title, kind: item.kind, number: 0, at: item.completed_at, score: item.score,
        follow_up: !!item.review_source_id });
    }
  }
  log.sort((a, b) => a.at - b.at);
  const assessments = new Map();
  const weekly = reportWeeks(now);
  const thisWeek = weekly.at(-1).start;
  let gain = null;
  for (const row of log) {
    if (!row.lesson_id) continue;
    const key = `${row.lesson_id}|${row.kind}|${row.number}`;
    const recent = assessments.get(key) || [];
    const previous = recent.at(-1);
    if (row.at >= thisWeek && previous && previous.at >= now - 60 * DAY && row.score - previous.score >= 1 - 1e-9) {
      const change = row.score - previous.score;
      if (!gain || change >= gain.change) gain = { ...row, from: previous.score, change };
    }
    assessments.set(key, recent.slice(-1).concat(row));
  }

  const review = new Map();
  for (const [previous, latest] of assessments.values()) {
    if (!latest || previous.at < now - 60 * DAY || previous.score >= WEAK || latest.score >= WEAK) continue;
    const existing = review.get(latest.lesson_id);
    if (!existing || latest.at >= existing.at) review.set(latest.lesson_id, { ...latest, from: previous.score });
  }

  const work = assignments.map((row) => familyWork(row, now));
  const weeks = weekly.map(({ start, end }) => {
    const results = log.filter((row) => row.at >= start && row.at < end).reverse();
    // due_at is the exclusive end of the selected due day, so midnight belongs to the day before it.
    const due = work.filter((row) => row.due_at > start && row.due_at <= end && row.status !== 'cancelled');
    const average = results.length ? results.reduce((total, row) => total + row.score, 0) / results.length : null;
    const completed = due.filter((row) => row.completed_at).length;
    return { start, end, average, results, total: due.length, completed };
  });

  const high = weeks.at(-1).results.reduce((best, row) => row.score >= HIGH && (!best || row.score > best.score) ? row : best, null);
  return { weeks, work, review: [...review.values()].sort((a, b) => b.at - a.at).slice(0, 3), high, gain };
}
