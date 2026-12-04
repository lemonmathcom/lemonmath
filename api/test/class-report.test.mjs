import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker from '../src/index.js';

const NOW = Date.parse('2026-12-04T12:00:00+07:00');
const MINUTE = 60_000;
const monday = Date.parse('2026-11-30T00:00:00+07:00');
const DAY = 86_400_000;
const owner = 'a'.repeat(64), other = 'b'.repeat(64);
const questions = JSON.stringify([{ y: 'mc', k: 'A' }]);

function fixture() {
  const sql = new DatabaseSync(':memory:');
  const migrations = new URL('../migrations/', import.meta.url);
  for (const name of readdirSync(migrations).filter((name) => name.endsWith('.sql')).sort()) {
    sql.exec(readFileSync(new URL(name, migrations), 'utf8'));
  }
  const db = {
    prepare(query) {
      const statement = sql.prepare(query);
      return { bind: (...params) => ({
        first: () => statement.get(...params),
        all: () => ({ results: statement.all(...params) })
      }) };
    },
    async batch(statements) { return await Promise.all(statements.map((statement) => statement.all())); }
  };
  for (const [id, token] of [['owner', owner], ['other', other]]) {
    sql.prepare("INSERT INTO teachers (id, email, name, pw, rc, created_at) VALUES (?, ?, ?, '', '', ?)").run(id, id + '@example.com', id, NOW);
    sql.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(createHash('sha256').update(token).digest('hex'), id, NOW + DAY);
  }
  sql.prepare("INSERT INTO classes (id, teacher_id, name, created_at) VALUES ('room', 'owner', '8A1', ?)").run(monday - 20 * DAY);
  const enroll = sql.prepare("INSERT INTO students (id, class_id, no, name, pin, active, joined_at) VALUES (?, 'room', ?, ?, '1234', ?, ?)");
  enroll.run('an', 1, 'An', 1, monday - 20 * DAY);
  enroll.run('binh', 2, 'Bình', 1, null);
  enroll.run('chi', 3, 'Chi', 1, NOW - MINUTE);
  enroll.run('dung', 4, 'Dũng', 0, null);
  const addWork = sql.prepare(`INSERT INTO assignments
    (id, teacher_id, class_id, title, lang, mode, open_at, close_at, duration_min, n, items, created_at, purge_at)
    VALUES (?, 'owner', 'room', ?, 'vi', ?, ?, ?, ?, 1, ?, ?, ?)`);
  function work(code, mode, close, { open = close - 2 * 60 * MINUTE, duration = 0, purge = close + 30 * DAY } = {}) {
    addWork.run(code, code, mode, open, close, duration, questions, open, purge);
  }
  const addAttempt = sql.prepare('INSERT INTO attempts (id, assignment_id, student_id, started_at, submitted_at, score, max, answers) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  function attempt(code, student, at, score, max, { submitted = at + MINUTE, answers = '{}' } = {}) {
    addAttempt.run(code + student, code, student, at, submitted, score, max, answers);
  }
  return { sql, db, work, attempt };
}

async function getReport(db, token) {
  const headers = token ? { Authorization: 'Bearer ' + token } : {};
  const response = await worker.fetch(new Request('https://lemonmath.invalid/v1/classes/room/report', { headers }), { DB: db }, {});
  const payload = await response.json();
  if (response.ok) assert.equal(response.headers.get('Cache-Control'), 'no-store');
  return { status: response.status, payload };
}

test('class report is private, groups work by its Vietnam-local due week and reports evidence per student', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());

  for (const [code, close] of [['PREONE', monday - DAY], ['PRETWO', monday - 1]]) {
    work(code, 'test', close);
    attempt(code, 'an', close - 2 * MINUTE, 0.75, 1);
  }
  work('TEST01', 'test', monday);
  attempt('TEST01', 'an', monday - 2 * MINUTE, 4.5, 5);
  attempt('TEST01', 'binh', monday - 2 * MINUTE, 0, 2);
  attempt('TEST01', 'dung', monday - 2 * MINUTE, 10, 10);
  work('TEST02', 'test', NOW - 40 * MINUTE, { duration: 10 });
  attempt('TEST02', 'an', NOW - 65 * MINUTE, null, null, { submitted: null, answers: '{"0":"A"}' });
  attempt('TEST02', 'binh', NOW - 65 * MINUTE, 0.8, 4);
  work('HOME01', 'home', NOW - DAY, { open: NOW - DAY - 60 * MINUTE });
  attempt('HOME01', 'an', NOW - DAY - 2 * MINUTE, 0, 1, { submitted: NOW - DAY + 5 * MINUTE });
  work('HOME02', 'class2', NOW - 90 * MINUTE);
  attempt('HOME02', 'an', NOW - 100 * MINUTE, null, null, { submitted: null });
  work('GRACE1', 'home', NOW - 5 * MINUTE);
  work('OPEN01', 'home', NOW + 90 * MINUTE, { open: NOW - 10 * MINUTE });
  attempt('OPEN01', 'chi', NOW - MINUTE, 0.25, 0.25, { submitted: NOW });
  work('FUTURE', 'home', NOW + DAY, { open: NOW + 10 * MINUTE });
  work('FREE01', 'free', NOW - MINUTE);
  attempt('FREE01', 'an', NOW - 3 * MINUTE, 0.25, 0.25);
  work('PURGED', 'test', NOW - MINUTE, { purge: NOW - 1 });

  assert.equal((await getReport(db)).status, 401);
  assert.equal((await getReport(db, other)).status, 404);
  const { status, payload } = await getReport(db, owner);
  assert.equal(status, 200);
  assert.deepEqual(payload.roster.map((s) => s.name), ['An', 'Bình', 'Chi']);
  assert.equal(payload.legacy_roster, true);
  const [empty, , prior, current] = payload.weeks;
  assert.equal(empty.average, null);
  assert.equal(prior.average, 7.5);
  assert.equal(current.start, monday);
  assert.equal(current.average, 5.25);
  assert.equal(current.test_count, 4);
  assert.deepEqual(current.homework, { assigned: 9, submitted: 3, overdue: 2 });
  const [an, binh, chi] = current.students;
  assert.equal(an.average, 9.5);
  assert.equal(an.change, 2);
  assert.ok(an.high && an.improved);
  assert.equal(binh.average, 1);
  assert.ok(binh.low && binh.missing);
  assert.deepEqual(binh.results.filter((r) => r.score === undefined).map((r) => r.code), ['HOME01', 'HOME02']);
  assert.deepEqual(chi.homework, { assigned: 1, submitted: 1, overdue: 0 });
  assert.equal(chi.average, null);
  assert.equal(chi.missing, false);
  assert.equal(current.work.find((a) => a.code === 'TEST01').low, 0);
  assert.equal(current.work.find((a) => a.code === 'TEST02').high, 10);
  assert.ok(current.work.every((a) => !['FUTURE', 'PURGED'].includes(a.code)));
  assert.equal(current.work.find((a) => a.code === 'FREE01').submitted, 1);
  assert.doesNotMatch(JSON.stringify(payload), /"pin"|"items"|"answers"|"pending_answers"/);
  assert.equal(sql.prepare("SELECT submitted_at FROM attempts WHERE id = 'TEST02an'").get().submitted_at, null);
});

test('a single score and a deadline in the grace period do not raise an alert', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  work('LONELY', 'test', NOW - DAY);
  attempt('LONELY', 'binh', NOW - DAY - 2 * MINUTE, 0, 1);
  attempt('LONELY', 'an', NOW - DAY - 2 * MINUTE, 1, 1);
  work('HWDUE1', 'home', NOW - 16 * MINUTE);
  work('HWDUE2', 'home', NOW - 15 * MINUTE);
  const { payload } = await getReport(db, owner);
  const week = payload.weeks.at(-1);
  assert.equal(week.homework.overdue, 2);
  assert.equal(week.students[1].average, 0);
  assert.equal(week.students[1].homework.overdue, 1);
  assert.ok(week.students.every((s) => !s.low && !s.high && !s.missing));
});
