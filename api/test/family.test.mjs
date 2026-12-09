import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker from '../src/index.js';
import topics from '../../assets/family-topics.js';

test('family assignment and reporting flow uses separate, revocable parent codes', async (t) => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const migrations = new URL('../migrations/', import.meta.url);
  for (const file of readdirSync(migrations).filter((f) => f.endsWith('.sql')).sort()) {
    db.exec(readFileSync(new URL(file, migrations), 'utf8'));
  }
  const env = {
    PEPPER: 'test-only-pepper-for-family',
    DB: { batch: async (statements) => Promise.all(statements.map((statement) => statement.run())), prepare(sql) {
      const statement = db.prepare(sql);
      return { bind(...args) { return {
        first: async () => statement.get(...args),
        all: async () => ({ results: statement.all(...args) }),
        run: async () => ({ meta: statement.run(...args) })
      }; } };
    } }
  };
  let clock = Date.parse('2026-12-03T04:00:00Z');
  t.mock.method(Date, 'now', () => clock);
  const attempt = (id, l, g, at, q = 0) => ({ id, l, g, m: 20, t: at, q, k: 'quiz' });
  async function call(route, body, status = 200) {
    const response = await worker.fetch(new Request('https://example.test/v1/' + route, {
      method: 'POST', body: JSON.stringify(body)
    }), env);
    const data = await response.json();
    assert.equal(response.status, status, JSON.stringify(data));
    return data;
  }

  const { code: student } = await call('journey/new', { consent: true, data: { nick: 'An', log: [
    attempt('an001', 'phan-so', 8, clock - 5000), attempt('an002', 'phan-so', 10, clock - 3000),
    attempt('an003', 'hinh-hoc', 15, clock - 1000), attempt('an004', 'so-nguyen', 16, clock + 1000)
  ] } });
  const { code: parent } = await call('family/connect', { code: student });
  assert.match(parent, /^[A-Z0-9]{4}(-[A-Z0-9]{4}){4}$/);
  await call('family/view', { code: student }, 400);
  await call('journey/view', { code: parent }, 400);
  const first = await call('family/view', { code: parent });
  assert.equal(first.nick, 'An');
  assert.equal(first.weeks.at(-1).average, 5.5);
  assert.deepEqual(first.review.map((row) => [row.lesson_id, row.from, row.score]), [['phan-so', 4, 5]]);
  assert.equal(first.high, null);
  assert.equal(first.gain.change, 1);

  await call('family/assign', { code: parent, lesson: 'phan-so', due: '2026-12-06', note: 'Xem lại phép cộng' });
  await call('family/assign', { code: parent, lesson: 'phan-so', due: '2026-12-06' }, 409);
  await call('family/assign', { code: parent, lesson: 'hinh-hoc', due: '2026-12-04' });
  await call('family/assign', { code: parent, lesson: 'hinh-hoc', due: '2026-02-30' }, 400);
  const inbox = await call('family/inbox', { code: student });
  const fraction = inbox.work.find((row) => row.lesson_id === 'phan-so');
  const geometry = inbox.work.find((row) => row.lesson_id === 'hinh-hoc');
  assert.equal(fraction.status, 'pending');
  const { code: otherStudent } = await call('journey/new', { consent: true, data: { nick: 'Binh' } });
  const { code: otherParent } = await call('family/connect', { code: otherStudent });
  const other = await call('family/view', { code: otherParent });
  assert.deepEqual(other.work, []);
  assert.equal(other.weeks.at(-1).average, null);
  await call('family/cancel', { code: otherParent, id: fraction.id }, 409);
  await call('family/edit', { code: parent, id: geometry.id, due: '2026-12-05', note: 'Vẽ hình' });

  clock = Date.parse('2026-12-06T16:59:00Z');
  await Promise.all([
    call('journey/sync', { code: student, data: { log: [attempt('an005', 'phan-so', 18, clock - 100)] } }),
    call('journey/sync', { code: student, data: { log: [attempt('an006', 'hinh-hoc', 14, clock - 200)] } })
  ]);
  const report = await call('family/view', { code: parent });
  const week = report.weeks.at(-1);
  assert.deepEqual([week.total, week.completed, week.results.length], [2, 2, 6]);
  assert.equal(report.high.score, 9);
  assert.equal(report.gain.change, 4);
  assert.deepEqual(report.review, []);
  assert.equal(report.work.find((row) => row.id === fraction.id).status, 'done');
  assert.equal(report.work.find((row) => row.id === geometry.id).status, 'late');
  await call('family/cancel', { code: parent, id: fraction.id }, 409);
  await call('family/assign', { code: parent, lesson: 'phan-so', due: '2026-12-07' });
  const withRetake = await call('family/inbox', { code: student });
  const retake = withRetake.work.find((row) => row.lesson_id === 'phan-so' && !row.completed_at);
  clock += 2 * 60e3;
  const monday = await call('family/view', { code: parent });
  assert.deepEqual(monday.weeks.slice(-2).map((w) => [w.total, w.completed]), [[2, 2], [1, 0]]);
  await call('family/cancel', { code: parent, id: retake.id });
  assert.equal((await call('family/inbox', { code: student })).work.length, 2);

  const { code: replacement } = await call('family/connect', { code: student });
  await call('family/view', { code: parent }, 404);
  assert.equal((await call('family/view', { code: replacement })).work.length, 3);
  await call('family/revoke', { code: student });
  await call('family/view', { code: replacement }, 404);
  await call('journey/delete', { code: student });
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM family_assignments').get().n, 0);
});

test('siblings receive separate worksheets and timed tests which are marked on the server', async (t) => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const migrations = new URL('../migrations/', import.meta.url);
  for (const file of readdirSync(migrations).filter((name) => name.endsWith('.sql')).sort()) {
    db.exec(readFileSync(new URL(file, migrations), 'utf8'));
  }
  const env = { PEPPER: 'test-only-pepper-for-family', DB: {
    async batch(statements) {
      db.exec('BEGIN');
      try {
        const results = statements.map((statement) => statement.run());
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
    prepare(sql) {
      const statement = db.prepare(sql);
      return { bind: (...args) => ({
        first: async () => statement.get(...args),
        all: async () => ({ results: statement.all(...args) }),
        run: () => ({ meta: statement.run(...args) })
      }) };
    }
  } };
  let now = Date.parse('2026-12-05T10:00:00+07:00');
  t.mock.method(Date, 'now', () => now);
  async function post(route, body, status = 200) {
    const response = await worker.fetch(new Request('https://example.test/v1/' + route, { method: 'POST', body: JSON.stringify(body) }), env);
    const result = await response.json();
    assert.equal(response.status, status, JSON.stringify(result));
    return result;
  }
  async function child(nick) {
    const { code: student } = await post('journey/new', { consent: true, data: { nick } });
    const { code: parent } = await post('family/connect', { code: student });
    return { student, parent };
  }
  const [first, second] = await Promise.all([child('Lớp 3'), child('Lớp 6')]);
  const items = [{ y: 'mc', q: 'Mỗi tuần có bao nhiêu ngày?', o: ['5', '6', '7', '8'], k: 'C',
    e: '<p>Một tuần có bảy ngày.</p>', grade: 'g3', lesson_id: 'week', lt: 'Tuần lễ' }];
  const testItems = [{ y: 'sa', q: 'Tính 1/2 + 1/2', k: '1' }];
  const due = '2026-12-05';
  const worksheetBody = { code: first.parent, kind: 'worksheet', title: 'Phiếu lớp 3', due, items, request_id: 'a'.repeat(24) };
  await Promise.all([post('family/assign', worksheetBody), post('family/assign', worksheetBody)]);
  await post('family/assign', { code: second.parent, kind: 'family-test', title: 'Kiểm tra lớp 6', due, items: testItems, duration_min: 5 });
  const firstInbox = await post('family/inbox', { code: first.student });
  assert.equal(firstInbox.work.length, 1);
  const [worksheet] = firstInbox.work;
  const [exam] = (await post('family/inbox', { code: second.student })).work;
  await post('family/paper-open', { code: first.student, id: exam.id }, 404);
  await post('family/paper-preview', { code: first.parent, id: exam.id }, 404);
  await post('family/paper-review', { code: first.parent, id: worksheet.id }, 404);
  await post('family/paper-review', { code: second.parent, id: worksheet.id }, 404);
  const preview = await post('family/paper-preview', { code: first.parent, id: worksheet.id });
  assert.equal(preview.items[0].q, items[0].q);
  assert.equal(preview.items[0].k, undefined);
  assert.equal(preview.items[0].e, undefined);
  const openedWorksheet = await post('family/paper-open', { code: first.student, id: worksheet.id });
  assert.equal(openedWorksheet.deadline, null);
  const done = await post('family/paper-submit', { code: first.student, id: worksheet.id, answers: { 0: 'C' } });
  assert.equal(done.work.score, 10);
  assert.equal(done.items[0].e, undefined);
  const review = await post('family/paper-review', { code: first.parent, id: worksheet.id });
  assert.deepEqual(review.review[0], { y: 'mc', q: items[0].q, o: items[0].o, c: 1, k: 'C',
    e: items[0].e, mine: 'C', pts: 0.25, max: 0.25, lt: 'Tuần lễ', grade: 'g3', lesson_id: 'week' });
  await post('family/paper-review', { code: first.student, id: worksheet.id }, 400);
  assert.equal((await post('family/paper-submit', { code: first.student, id: worksheet.id, answers: {} })).work.score, 10);

  await post('family/paper-submit', { code: second.student, id: exam.id, answers: { 0: '1' } }, 409);
  const opened = await post('family/paper-open', { code: second.student, id: exam.id });
  assert.equal(opened.deadline, now + 5 * 60e3);
  assert.equal(opened.items[0].k, undefined);
  assert.equal((await post('family/paper-open', { code: second.student, id: exam.id })).deadline, opened.deadline);
  await post('family/paper-save', { code: second.student, id: exam.id, answers: { 0: '1' } });
  await post('family/edit', { code: second.parent, id: exam.id, due }, 409);
  now = opened.deadline + 5000;
  const report = await post('family/view', { code: second.parent });
  assert.equal(report.work[0].score, 10);
  assert.equal(report.weeks.at(-1).results[0].title, 'Kiểm tra lớp 6');
  assert.equal(report.weeks.at(-1).results[0].work_id, exam.id);
  assert.equal(report.weeks.at(-1).completed, 1);
  assert.equal(report.high.kind, 'family-test');
  assert.equal((await post('family/paper-review', { code: second.parent, id: exam.id })).review[0].mine, '1');
  assert.equal((await post('family/paper-submit', { code: second.student, id: exam.id, answers: { 0: '2' } })).work.score, 10);
  assert.equal((await post('family/view', { code: first.parent })).weeks.at(-1).results[0].title, 'Phiếu lớp 3');

  const initial = [
    { y: 'mc', q: 'Một tuần có bao nhiêu ngày?', o: ['5', '6', '7', '8'], k: 'C' },
    { y: 'mc', q: 'Tính 6 + 3', o: ['7', '8', '9', '10'], k: 'C' },
    { y: 'tf', q: 'Xét bốn mệnh đề', o: ['Một', 'Hai', 'Ba', 'Bốn'], k: 'TFTF' },
    { y: 'sa', q: 'Tính 2 + 5', k: '7' }
  ];
  await post('family/assign', { code: first.parent, kind: 'worksheet', title: 'Bài trước khi ôn', due, items: initial });
  const original = (await post('family/inbox', { code: first.student })).work.find((item) => item.title === 'Bài trước khi ôn');
  await post('family/paper-submit', { code: first.student, id: original.id, answers: { 0: 'C', 1: 'A', 2: 'TFTT' } });
  const old = await post('family/paper-review', { code: first.parent, id: original.id });
  const reviewOf = { id: original.id, indexes: [3, 1, 2], submitted_at: old.submitted_at };
  const redo = { code: first.parent, kind: 'worksheet', title: 'Phiếu ôn đúng câu', due, review_of: reviewOf,
    items: [initial[3], initial[1], initial[2]], request_id: 'f'.repeat(24) };
  await post('family/assign', { ...redo, code: second.parent }, 409);
  await post('family/assign', { ...redo, review_of: { ...reviewOf, submitted_at: old.submitted_at + 1 } }, 409);
  await post('family/assign', { ...redo, items: [initial[1], initial[3], initial[2]] }, 400);
  await post('family/assign', { ...redo, review_of: { ...reviewOf, indexes: [0, 1, 2] }, items: initial.slice(0, 3) }, 400);
  await Promise.all([post('family/assign', redo), post('family/assign', redo)]);
  const beforeRedo = (await post('family/paper-review', { code: first.parent, id: original.id })).follow_ups;
  assert.equal(beforeRedo.length, 1);
  assert.equal(beforeRedo[0].completed_at, null);
  const redoId = beforeRedo[0].id;
  await post('family/paper-review', { code: second.parent, id: redoId }, 404);
  now += 60e3;
  await post('family/paper-submit', { code: first.student, id: redoId, answers: { 0: '7', 1: 'C', 2: 'TTTT' } });
  const compared = await post('family/paper-review', { code: first.parent, id: redoId });
  assert.deepEqual(compared.comparison.questions, [
    { number: 4, mine: '', pts: 0 }, { number: 2, mine: 'A', pts: 0 }, { number: 3, mine: 'TFTT', pts: 0.5 }
  ]);
  assert.deepEqual(compared.review.map(({ mine, pts }) => [mine, pts]), [['7', 0.5], ['C', 0.25], ['TTTT', 0.25]]);
  assert.equal(compared.comparison.before, 0.5 / 1.75 * 10);
  assert.equal(compared.comparison.after, 1 / 1.75 * 10);
  assert.notEqual(compared.comparison.before, old.got / old.max * 10);
  const completed = (await post('family/view', { code: first.parent })).work.find((item) => item.id === redoId);
  assert.equal(completed.follow_up, true);

  const history = await post('family/topics', { code: first.parent });
  assert.equal(history.next, null);
  assert.equal(history.attempts.length, 3);
  const beforeRound = history.attempts.find((item) => item.id === original.id);
  const afterRound = history.attempts.find((item) => item.id === redoId);
  assert.equal(beforeRound.items[2].key, afterRound.items[2].key);
  assert.deepEqual(beforeRound.items[2].parts, [1, 1, 1, 0]);
  assert.deepEqual(afterRound.items[2].parts, [1, 0, 1, 0]);
  assert.equal(history.attempts.find((item) => item.id === worksheet.id).items[0].lesson_id, 'week');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM family_assignments WHERE topic_summary IS NOT NULL').get().n, 3);
  const siblingHistory = await post('family/topics', { code: second.parent });
  assert.deepEqual(siblingHistory.attempts.map((item) => item.id), [exam.id]);
  await post('family/topics', { code: first.student }, 400);
  await post('family/topics', { code: first.parent, before: { at: 0, id: redoId } }, 400);
  for (let i = 0; i < 10; i++) {
    await post('family/assign', { code: first.parent, kind: 'worksheet', title: 'Thêm phiếu ' + i, due, items });
  }
  const extra = (await post('family/inbox', { code: first.student })).work.filter((item) => item.title.startsWith('Thêm phiếu '));
  for (const item of extra) await post('family/paper-submit', { code: first.student, id: item.id, answers: {0: 'C'} });
  const page = await post('family/topics', { code: first.parent });
  const tail = await post('family/topics', { code: first.parent, before: page.next });
  assert.equal(page.attempts.length, 12);
  assert.equal(tail.attempts.length, 1);
  assert.equal(new Set(page.attempts.concat(tail.attempts).map((item) => item.id)).size, 13);
  assert.equal(tail.next, null);

  const schedule = {
    code: first.parent, week: '2026-12-07', goal: 'Sửa lỗi phân số và ôn bài học',
    request_id: 'c'.repeat(24),
    steps: [
      { date: '2026-12-07', title: 'Ôn câu tính sai', source: { id: original.id, submitted_at: old.submitted_at, indexes: [1] } },
      { date: '2026-12-09', lesson: 'weekly-quiz' }
    ]
  };
  await post('family/plan-assign', { ...schedule, code: second.parent }, 409);
  await post('family/plan-assign', { ...schedule, steps: [{ date: '2026-12-06', lesson: 'weekly-quiz' }] }, 400);
  await post('family/assign', { code: first.parent, lesson: 'weekly-quiz', due });
  assert.equal((await post('family/plan-assign', schedule, 409)).error, 'plan_lesson_conflict');
  let inbox = await post('family/inbox', { code: first.student });
  assert.deepEqual(inbox.plans, []);
  assert.ok(!inbox.work.some((item) => item.title === schedule.steps[0].title));
  await post('family/cancel', { code: first.parent, id: inbox.work.find((item) => item.lesson_id === 'weekly-quiz').id });
  await Promise.all([post('family/plan-assign', schedule), post('family/plan-assign', schedule)]);
  await post('family/plan-assign', { ...schedule, goal: 'Khác' }, 409);
  const [plan] = (await post('family/inbox', { code: first.student })).plans;
  assert.deepEqual([plan.goal, plan.completed, plan.total], [schedule.goal, 0, 2]);
  assert.deepEqual(plan.steps.map((item) => item.plan_id), [plan.id, plan.id]);
  assert.deepEqual((await post('family/view', { code: second.parent })).plans, []);
  await post('family/plan-goal', { code: second.parent, id: plan.id, goal: 'Khác' }, 404);
  await post('family/plan-goal', { code: first.parent, id: plan.id, goal: 'Làm hai bài để ôn phân số' });
  await post('family/edit', { code: first.parent, id: plan.steps[1].id, due: '2026-12-14' }, 409);
  const [reviewStep] = plan.steps;
  const openReview = await post('family/paper-open', { code: first.student, id: reviewStep.id });
  assert.equal(openReview.items.length, 1);
  assert.equal(openReview.items[0].k, undefined);
  await post('family/paper-submit', { code: first.student, id: reviewStep.id, answers: { 0: 'C' } });
  const planReview = await post('family/paper-review', { code: first.parent, id: reviewStep.id });
  assert.deepEqual([planReview.comparison.before, planReview.comparison.after], [0, 10]);
  let [updated] = (await post('family/view', { code: first.parent })).plans;
  assert.deepEqual([updated.goal, updated.completed, updated.total], ['Làm hai bài để ôn phân số', 1, 2]);
  now = Date.parse('2026-12-10T10:00:00+07:00');
  [updated] = (await post('family/inbox', { code: first.student })).plans;
  assert.equal(updated.steps[1].status, 'overdue');
  await post('journey/sync', { code: first.student, data: { log: [{ id: 'planned01', l: 'weekly-quiz', g: 9, m: 10, t: now, k: 'quiz' }] } });
  [updated] = (await post('family/view', { code: first.parent })).plans;
  assert.deepEqual([updated.completed, updated.total, updated.steps[1].status], [2, 2, 'late']);

  const picks = [
    { id: redoId, at: compared.submitted_at, index: 2 },
    { id: original.id, at: old.submitted_at, index: 1 }
  ];
  const selected = { code: first.parent, picks };
  await post('family/review-draft', { ...selected, code: second.parent }, 409);
  await post('family/review-draft', { ...selected, picks: [picks[0], picks[0]] }, 400);
  await post('family/review-draft', { ...selected, picks: [{ ...picks[0], at: picks[0].at + 1 }] }, 409);
  await post('family/review-draft', { ...selected, picks: [{ ...picks[1], index: 0 }] }, 400);
  const draft = await post('family/review-draft', selected);
  assert.deepEqual(draft.items.map((item) => item.q), [initial[2].q, initial[1].q]);
  const mixed = { code: first.parent, kind: 'worksheet', title: 'Phiếu ôn từ bảng so sánh',
    due: '2026-12-11', review_picks: picks, request_id: 'd'.repeat(24) };
  await post('family/assign', { ...mixed, code: second.parent }, 409);
  await Promise.all([post('family/assign', mixed), post('family/assign', mixed)]);
  const mixedWork = (await post('family/inbox', { code: first.student })).work.filter((item) => item.title === mixed.title);
  assert.equal(mixedWork.length, 1);
  const [selection] = mixedWork;
  const studentCopy = await post('family/paper-open', { code: first.student, id: selection.id });
  assert.deepEqual(studentCopy.items.map((item) => [item.q, item.k]), [[initial[2].q, undefined], [initial[1].q, undefined]]);
  await post('family/paper-open', { code: second.student, id: selection.id }, 404);
  for (const { id } of picks) {
    assert.ok((await post('family/paper-review', { code: first.parent, id })).follow_ups.some((item) => item.id === selection.id));
  }
  await post('family/paper-submit', { code: first.student, id: selection.id, answers: { 0: 'TFTF', 1: 'C' } });
  const mixedComparison = (await post('family/paper-review', { code: first.parent, id: selection.id })).comparison;
  assert.deepEqual([mixedComparison.source_count, mixedComparison.before, mixedComparison.after], [2, 2, 10]);
  assert.deepEqual(mixedComparison.questions.map((item) => [item.source_title, item.number, item.mine]),
    [[redo.title, 3, 'TTTT'], [original.title, 2, 'A']]);

  db.prepare('DELETE FROM family_assignments WHERE id = ?').run(original.id);
  assert.deepEqual((await post('family/paper-review', { code: first.parent, id: redoId })).comparison, compared.comparison);
  await post('family/assign', mixed);
  assert.deepEqual((await post('family/paper-review', { code: first.parent, id: selection.id })).comparison, mixedComparison);
  await post('journey/delete', { code: first.student });
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM family_week_plans').get().n, 0);
});

test('weekly summaries keep the week-end cutoff when work is submitted or cancelled later', () => {
  const start = Date.parse('2026-11-30T00:00:00+07:00');
  const end = Date.parse('2026-12-07T00:00:00+07:00');
  const work = [
    { id: 'submitted', created_at: start - 1, due_at: end, completed_at: end - 1 },
    { id: 'late', created_at: start, due_at: end, completed_at: end, status: 'late' },
    { id: 'cancelled-during', created_at: start, due_at: end, cancelled_at: end - 1, status: 'cancelled' },
    { id: 'cancelled-after', created_at: start, due_at: end, cancelled_at: end, status: 'cancelled' },
    { id: 'assigned-after', created_at: end, due_at: end },
    { id: 'next-week', created_at: start, due_at: end + 1 }
  ];
  const week = { start, end };
  const plan = { steps: work.slice(0, 2), total: 2 };
  const closed = topics.weekRecap(week, work, plan, end + 1);
  assert.deepEqual([closed.closed, closed.status, closed.completed], [true, 'missed', 1]);
  assert.deepEqual(closed.missing.map((item) => item.id), ['late', 'cancelled-after']);
  assert.equal(topics.weekRecap(week, work, plan, end - 1).status, 'active');
  assert.equal(topics.weekRecap(week, work, { steps: [work[0]], total: 1 }, end + 1).status, 'met');
  assert.equal(topics.weekRecap(week, work, null, end + 1).status, 'none');
});

test('the weekly comparison counts closed plan goals and attributes late work to its due week', () => {
  const monday = Date.parse('2026-11-30T00:00:00+07:00'), day = 864e5, week = 7 * day;
  const weeks = [-3, -2, -1, 0].map((i) => ({ start: monday + i * week, end: monday + (i + 1) * week }));
  const now = monday + day;
  const work = [
    { created_at: monday - 2 * week, due_at: monday - week, completed_at: monday - week - 1 },
    { created_at: monday - week, due_at: monday, completed_at: now },
    { created_at: monday - week, due_at: monday },
    { created_at: monday, due_at: monday + day, cancelled_at: now, status: 'cancelled' },
    { created_at: monday, due_at: monday + 2 * day }
  ];
  const plans = [{ week_start: weeks[1].start, steps: [work[0]], total: 1 },
    { week_start: weeks[2].start, steps: work.slice(1, 3), total: 2 },
    { week_start: monday, steps: [work[4]], total: 1 }];
  const result = topics.compareRecaps(weeks, work, plans, now);
  assert.deepEqual([result.met, result.planned, result.outstanding, result.late], [1, 2, 1, 1]);
  assert.deepEqual(result.rows.map((row) => [row.status, row.outstanding, row.late]),
    [['none', 0, 0], ['met', 0, 0], ['missed', 1, 1], ['active', 0, 0]]);
  assert.deepEqual(result.rows[2].outstandingWork, [work[2]]);
  assert.deepEqual(result.rows[2].lateWork, [work[1]]);
});

test('cross-week errors require new misses and identify only statements still missed across weeks', () => {
  const weeks = Array.from({ length: 3 }, (_, i) => ({ start: i * 10, end: (i + 1) * 10 }));
  const resolve = () => ({ key: 'geometry', title: 'Geometry' });
  const question = (key, parts) => ({ key, parts, earned: parts.every(Boolean) ? 1 : 0, max: 1, index: 0 });
  const miss = (key) => question(key, [0, 1, 1, 1]);
  const attempt = (id, at, items) => ({ id, at, items });
  const attempts = [
    attempt('last', 23, [miss('persists'), question('fixed', [1, 1, 1, 1]), miss('oneweek')]),
    attempt('second', 21, [miss('oneweek')]),
    attempt('mid', 14, [question('persists', [0, 0, 1, 1]), miss('fixed')]),
    attempt('first', 3, [miss('persists'), miss('fixed')])
  ];
  const result = topics.repeatAcrossWeeks(weeks, attempts, topics.summarize(attempts, resolve), resolve);
  assert.deepEqual(result.map((row) => [row.item.key, row.periods, row.parts]), [['persists', [0, 10, 20], ['a']]]);
  assert.deepEqual(topics.repeatAcrossWeeks(weeks.slice(-1), attempts, topics.summarize(attempts, resolve), resolve), []);
});

test('corrections link to the actual submission and distinguish fixed true/false statements', () => {
  const resolve = () => ({ key: 'geometry', title: 'Geometry' });
  const tf = (parts) => ({ key: 'tf', parts, earned: parts.every(Boolean) ? 1 : 0, max: 1, index: 0 });
  const short = (earned) => ({ key: 'short', earned, max: 1, index: 1 });
  const attempt = (id, at, items) => ({ id, at, items });
  const history = [
    attempt('later-correct', 35, [short(1)]),
    attempt('correction', 28, [tf([1, 0, 1, 1]), short(1)]),
    attempt('missed-again', 15, [tf([0, 0, 1, 1]), short(0)]),
    attempt('first-miss', 3, [tf([0, 0, 1, 1]), short(0)])
  ];
  const [topic] = topics.summarize(history, resolve);
  assert.deepEqual(topic.corrected.map(({ item, attempt, parts }) => [item.key, attempt.id, parts]),
    [['tf', 'correction', ['a']], ['short', 'correction', undefined]]);
  assert.deepEqual(topic.repeat.map((row) => [row.item.key, row.partStreaks]), [['tf', [0, 3, 0, 0]]]);
  const [relapsed] = topics.summarize([attempt('new-misses', 42, [tf([0, 0, 1, 1]), short(0)]), ...history], resolve);
  assert.deepEqual(relapsed.corrected, []);
});

test('topic progress uses each topic’s own marks, resolves fixed questions and targets continuing mistakes', () => {
  const topic = (item) => ({ key: item.topic_id, title: item.topic_id, grade: 'g6' });
  const q = (key, topic_id, index, earned, parts) => ({ key, topic_id, index, earned, max: 1, parts });
  const rounds = [
    { id: 'three', title: 'Third', at: 3000, items: [q('a', 'numbers', 0, 1), q('b', 'numbers', 1, 1), q('c', 'numbers', 2, 1), q('d', 'geometry', 3, 0.5, [1, 1, 1, 0])] },
    { id: 'two', title: 'Second', at: 2000, items: [q('a', 'numbers', 0, 1), q('b', 'numbers', 1, 1), q('c', 'numbers', 2, 1), q('d', 'geometry', 3, 0.25, [0, 1, 1, 0])] },
    { id: 'one', title: 'First', at: 1000, items: [q('a', 'numbers', 0, 0), q('b', 'numbers', 1, 1), q('c', 'numbers', 2, 1), q('d', 'geometry', 3, 0.1, [0, 1, 0, 0])] }
  ];
  const [geometry, numbers] = topics.summarize(rounds, topic);
  assert.equal(geometry.status, 'focus');
  assert.deepEqual(geometry.rounds.map((row) => row.score), [1, 2.5, 5]);
  assert.equal(geometry.repeat[0].streak, 3);
  assert.deepEqual(geometry.repeat[0].partStreaks, [0, 0, 0, 3]);
  assert.deepEqual(topics.reviewGroups(geometry), [{ id: 'three', title: 'Third', at: 3000, indexes: [3] }]);
  assert.equal(numbers.status, 'steady');
  assert.equal(numbers.fixed, 1);
  assert.deepEqual(numbers.rounds.map((row) => row.score), [2 / 3 * 10, 10, 10]);
  assert.deepEqual(topics.reviewGroups(numbers), []);
  assert.equal(topics.summarize(rounds.slice(0, 1), topic).find((row) => row.key === 'numbers').status, 'early');
});
