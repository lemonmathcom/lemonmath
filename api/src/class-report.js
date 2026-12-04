const DAY = 864e5;
const WEEK = 7 * DAY;
const VIETNAM_OFFSET = 7 * 3600e3;
const REPORT_WEEKS = 4;
const RULES = { lowScore: 5, highScore: 8.5, minTests: 2, missingHomework: 2, improvement: 1 };

export function reportCalendar(now) {
  const date = new Date(now + VIETNAM_OFFSET);
  const month = date.getUTCMonth() + 1;
  return { year: date.getUTCFullYear(), month, quarter: Math.ceil(month / 3) };
}

function calendarPeriod(year, month, length) {
  return {
    start: Date.UTC(year, month, 1) - VIETNAM_OFFSET,
    end: Date.UTC(year, month + length, 1) - VIETNAM_OFFSET
  };
}

export function reportCalendarPeriod(year, quarter = null) {
  return quarter === null ? calendarPeriod(year, 0, 12) : calendarPeriod(year, (quarter - 1) * 3, 3);
}

export function reportMonthPeriod(year, month) {
  return calendarPeriod(year, month - 1, 1);
}

export function reportSchoolYearPeriod(year) {
  return calendarPeriod(year, 8, 12);
}

function reportDayStart(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const utc = Date.parse(value + 'T00:00:00Z');
  if (!Number.isFinite(utc) || new Date(utc).toISOString().slice(0, 10) !== value) return NaN;
  return utc - VIETNAM_OFFSET;
}

export function reportDateRange(from, to) {
  const start = reportDayStart(from), lastDay = reportDayStart(to);
  return start <= lastDay ? { start, end: lastDay + DAY } : null;
}

export function reportWeeks(now) {
  const localDay = Math.floor((now + VIETNAM_OFFSET) / DAY);
  const monday = localDay - (localDay + 3) % 7;
  const latest = monday * DAY - VIETNAM_OFFSET;
  return Array.from({ length: REPORT_WEEKS }, (_, i) => {
    const start = latest - (REPORT_WEEKS - 1 - i) * WEEK;
    return { start, end: start + WEEK };
  });
}

function scores() {
  return { count: 0, sum: 0, low: null, high: null };
}

function addScore(total, score) {
  total.count++;
  total.sum += score;
  total.low = total.low === null ? score : Math.min(total.low, score);
  total.high = total.high === null ? score : Math.max(total.high, score);
}

function mean(total) {
  return total.count ? total.sum / total.count : null;
}

function addStudentSignals(student, previous) {
  const average = mean(student.tests);
  const prior = previous && mean(previous.tests);
  const change = previous && previous.tests.count >= RULES.minTests && student.tests.count >= RULES.minTests
    ? Math.round((average - prior) * 100) / 100 : null;
  const roundedAverage = average === null ? null : Math.round(average * 100) / 100;
  return {
    id: student.id, test_count: student.tests.count, average, change,
    homework: student.homework, results: student.results,
    low: student.tests.count >= RULES.minTests && roundedAverage < RULES.lowScore,
    missing: student.homework.overdue >= RULES.missingHomework,
    high: student.tests.count >= RULES.minTests && roundedAverage >= RULES.highScore,
    improved: change !== null && change >= RULES.improvement
  };
}

export function summarizeClassReport(weeks, roster, assignments, attempts, now, grace, { personal, exportDetails } = {}) {
  const attemptsByAssignment = new Map();
  for (const attempt of attempts) {
    if (!attemptsByAssignment.has(attempt.assignment_id)) attemptsByAssignment.set(attempt.assignment_id, new Map());
    attemptsByAssignment.get(attempt.assignment_id).set(attempt.student_id, attempt);
  }
  let previous;
  const summaries = weeks.map(({ start, end }) => {
    const totals = scores();
    const homework = { assigned: 0, submitted: 0, overdue: 0 };
    const students = roster.map(({ id }) => ({ id, tests: scores(), homework: { assigned: 0, submitted: 0, overdue: 0 }, results: [] }));
    const work = [];
    for (const assignment of assignments) {
      if (assignment.close_at < start || assignment.close_at >= end) continue;
      const byStudent = attemptsByAssignment.get(assignment.code);
      const test = assignment.mode === 'test';
      const homeworkTask = assignment.mode === 'home' || assignment.mode === 'class2';
      const graded = scores();
      const closed = now > assignment.close_at + grace;
      let assigned = 0, submitted = 0;
      for (let i = 0; i < roster.length; i++) {
        const member = roster[i], student = students[i];
        const attempt = byStudent?.get(member.id);
        // Work the student started counts even when they joined after the opening time.
        if (!attempt && member.joined_at !== null && member.joined_at > Math.max(assignment.open_at, assignment.created_at)) continue;
        assigned++;
        const done = attempt?.submitted_at != null;
        const status = done ? 'submitted' : closed ? 'overdue' : 'pending';
        const score = done && Number.isFinite(attempt.score) && attempt.max > 0 ? (attempt.score / attempt.max) * 10 : null;
        if (done) submitted++;
        if (test) {
          if (score !== null) {
            addScore(graded, score);
            addScore(totals, score);
            addScore(student.tests, score);
          }
          student.results.push({ code: assignment.code, status, score });
        } else if (homeworkTask) {
          student.homework.assigned++;
          if (done) student.homework.submitted++;
          else if (closed) {
            student.homework.overdue++;
            if (!personal && !exportDetails) student.results.push({ code: assignment.code, status });
          }
          if (personal || exportDetails) student.results.push({ code: assignment.code, status, score });
        } else if (personal) {
          student.results.push({ code: assignment.code, status: done ? 'submitted' : 'optional', score: null });
        }
      }
      if (homeworkTask) {
        homework.assigned += assigned;
        homework.submitted += submitted;
        if (closed) homework.overdue += assigned - submitted;
      }
      work.push({ code: assignment.code, title: assignment.title, mode: assignment.mode, close_at: assignment.close_at,
        assigned, submitted, average: mean(graded), low: graded.low, high: graded.high, graded: graded.count });
    }
    const rows = students.map((student, i) => addStudentSignals(student, previous?.[i]));
    previous = students;
    return { start, end, average: mean(totals), test_count: totals.count, homework, work, students: rows };
  });
  return { roster: roster.map(({ id, no, name }) => ({ id, no, name })), weeks: summaries, rules: RULES, legacy_roster: roster.some((s) => s.joined_at === null) };
}
