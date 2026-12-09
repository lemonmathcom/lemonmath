import assert from 'node:assert/strict';
import { createHash, createHmac } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker, { _test } from '../src/index.js';

const NOW = Date.parse('2026-12-04T12:00:00+07:00');
const MINUTE = 60_000;
const monday = Date.parse('2026-11-30T00:00:00+07:00');
const DAY = 86_400_000;
const owner = 'a'.repeat(64), other = 'b'.repeat(64);
const questions = JSON.stringify([{ y: 'mc', k: 'A' }]);
const PEPPER = 'local-class-report-test-key';
const codesMigration = '0012_unique_student_codes.sql';
const migrations = new URL('../migrations/', import.meta.url);
const applyMigration = (sql, name) => sql.exec(readFileSync(new URL(name, migrations), 'utf8'));

function fixture({ beforeUniqueCodes = false } = {}) {
  const sql = new DatabaseSync(':memory:');
  for (const name of readdirSync(migrations).filter((name) => name.endsWith('.sql')).sort()) {
    if (!beforeUniqueCodes || name !== codesMigration) applyMigration(sql, name);
  }
  const db = {
    prepare(query) {
      const statement = sql.prepare(query);
      const bind = (...params) => ({
        first: () => statement.get(...params),
        all: () => ({ results: statement.all(...params) }),
        run: () => ({ meta: statement.run(...params) })
      });
      return { bind, ...bind() };
    },
    async batch(statements) {
      sql.exec('BEGIN');
      try {
        const results = statements.map((statement) => statement.all());
        sql.exec('COMMIT');
        return results;
      } catch (error) {
        sql.exec('ROLLBACK');
        throw error;
      }
    }
  };
  for (const [id, token] of [['owner', owner], ['other', other]]) {
    sql.prepare("INSERT INTO teachers (id, email, name, pw, rc, created_at, consent_ver, consent_at) VALUES (?, ?, ?, '', '', ?, ?, ?)").run(id, id + '@example.com', id, NOW, _test.CONSENT_VER, NOW);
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

async function getReport(db, token, exportDetails = false) {
  const headers = token ? { Authorization: 'Bearer ' + token } : {};
  const query = exportDetails === true ? '?export=xlsx' : exportDetails || '';
  const path = 'https://lemonmath.invalid/v1/classes/room/report' + query;
  const response = await worker.fetch(new Request(path, { headers }), { DB: db }, {});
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

  assert.equal((await getReport(db, other, true)).status, 404);
  const exported = await getReport(db, owner, true);
  assert.equal(exported.status, 200);
  assert.equal(exported.payload.export_details, true);
  const exportedWeek = exported.payload.weeks.at(-1);
  assert.equal(exportedWeek.average, current.average);
  assert.deepEqual(exportedWeek.homework, current.homework);
  assert.deepEqual(exportedWeek.students[0].results.find((r) => r.code === 'HOME01'), { code: 'HOME01', status: 'submitted', score: 0 });
  assert.deepEqual(exportedWeek.students[0].results.find((r) => r.code === 'HOME02'), { code: 'HOME02', status: 'submitted', score: 0 });
  assert.deepEqual(exportedWeek.students[1].results.find((r) => r.code === 'GRACE1'), { code: 'GRACE1', status: 'pending', score: null });
  assert.doesNotMatch(JSON.stringify(exported.payload), /"pin"|"items"|"answers"|"pending_answers"/);
});

test('exports use the selected week, four weeks or calendar quarter and year in Vietnam', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work } = fixture();
  t.after(() => sql.close());
  const october = Date.parse('2026-10-01T00:00:00+07:00');
  const newYear = Date.parse('2027-01-01T00:00:00+07:00');
  work('SEPEND', 'test', october - 1);
  work('OCTDAY', 'test', october);
  work('SUNEND', 'test', monday - 1);
  work('MONDAY', 'test', monday);
  work('NEXTYR', 'home', newYear, { open: NOW - DAY });
  const exportPath = '?export=xlsx&scope=';
  async function getScope(path) {
    const response = await getReport(db, owner, exportPath + path);
    assert.equal(response.status, 200);
    return response.payload;
  }
  const week = await getScope('week&start=' + monday);
  assert.equal(week.export_scope, 'week');
  assert.deepEqual(week.weeks.flatMap((w) => w.work.map((a) => a.code)), ['MONDAY']);
  const four = await getScope('four');
  assert.equal(four.weeks.length, 4);
  assert.deepEqual(four.weeks.flatMap((w) => w.work.map((a) => a.code)), ['SUNEND', 'MONDAY']);
  const quarter = await getScope('quarter&year=2026&quarter=4');
  assert.equal(quarter.weeks[0].start, october);
  assert.equal(quarter.weeks[0].end, newYear);
  assert.deepEqual(quarter.weeks[0].work.map((a) => a.code), ['OCTDAY', 'SUNEND', 'MONDAY']);
  const year = await getScope('year&year=2026');
  assert.deepEqual(year.weeks[0].work.map((a) => a.code), ['SEPEND', 'OCTDAY', 'SUNEND', 'MONDAY']);
  for (const invalid of ['week&start=1', 'year&year=2027', 'year&year=2024', 'quarter&year=2026&quarter=5']) {
    assert.equal((await getReport(db, owner, exportPath + invalid)).payload.error, 'report_period');
  }
  assert.equal((await getReport(db, other, exportPath + 'year&year=2026')).status, 404);
});

test('monthly exports respect Vietnam-local month boundaries and the retained years', async (t) => {
  let now = NOW;
  t.mock.method(Date, 'now', () => now);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  const december = Date.parse('2026-12-01T00:00:00+07:00');
  const january = Date.parse('2027-01-01T00:00:00+07:00');
  work('NOVEND', 'home', december - 1);
  work('DECBGN', 'test', december);
  work('DECEND', 'home', january - 1, { open: NOW - DAY });
  work('JANBGN', 'home', january, { open: NOW - DAY });
  attempt('DECBGN', 'an', december - 2 * MINUTE, 1, 1);
  const query = '?export=xlsx&scope=month';
  const response = await getReport(db, owner, query + '&year=2026&month=12');
  assert.equal(response.status, 200);
  assert.equal(response.payload.export_scope, 'month');
  assert.equal(response.payload.roster.length, 3);
  const [period] = response.payload.weeks;
  assert.equal(period.start, december);
  assert.equal(period.end, january);
  assert.deepEqual(period.work.map((row) => row.code), ['DECBGN', 'DECEND']);
  assert.equal(period.average, 10);
  assert.equal((await getReport(db, other, query + '&year=2026&month=12')).status, 404);
  now = december - 1;
  for (const invalid of ['&year=2026', '&year=2026&month=12', '&year=2025&month=0', '&year=2025&month=13',
    '&year=2025&month=1.5', '&year=2024&month=12', '&year=2027&month=1']) {
    const rejected = await getReport(db, owner, query + invalid);
    assert.equal(rejected.status, 400);
    assert.equal(rejected.payload.error, 'report_period');
  }
});

test('school year exports run from September through August, subject to data retention', async (t) => {
  let now = Date.parse('2027-09-06T12:00:00+07:00');
  t.mock.method(Date, 'now', () => now);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  sql.prepare('UPDATE sessions SET expires_at = ?').run(now + DAY);
  const september = Date.parse('2026-09-01T00:00:00+07:00');
  const following = Date.parse('2027-09-01T00:00:00+07:00');
  const january = Date.parse('2026-01-01T00:00:00+07:00');
  work('AUGEND', 'home', september - 1);
  work('SEPBGN', 'test', september);
  work('AUGNEW', 'home', following - 1);
  work('SEPNEW', 'home', following);
  const insertArchive = sql.prepare("INSERT INTO class_report_assignments (id, class_id, title, mode, open_at, close_at, created_at) VALUES (?, 'room', 'Archived homework', 'home', ?, ?, ?)");
  insertArchive.run('JANARC', january - MINUTE, january, january - MINUTE);
  insertArchive.run('DECARC', january - 2 * MINUTE, january - 1, january - 2 * MINUTE);
  sql.prepare("INSERT INTO class_report_scores (assignment_id, student_id, submitted_at, score, max) VALUES ('JANARC', 'binh', ?, 1, 1)").run(january);
  attempt('SEPBGN', 'binh', september - MINUTE, 1, 1);
  const query = '?export=xlsx&scope=school-year&year=';
  const exported = await getReport(db, owner, query + '2026');
  assert.equal(exported.status, 200);
  assert.equal(exported.payload.export_scope, 'school-year');
  assert.equal(exported.payload.roster.length, 3);
  const [period] = exported.payload.weeks;
  assert.equal(period.start, september);
  assert.equal(period.end, following);
  assert.deepEqual(period.work.map((row) => row.code), ['SEPBGN', 'AUGNEW']);
  assert.equal(period.average, 10);
  const prior = await getReport(db, owner, query + '2025');
  assert.deepEqual(prior.payload.weeks[0].work.map((row) => row.code), ['JANARC', 'AUGEND']);
  assert.equal(prior.payload.weeks[0].students[1].results[0].score, 10);
  assert.equal((await getReport(db, owner, query + '2027')).status, 200);
  assert.equal((await getReport(db, other, query + '2026')).status, 404);
  now = following - 1;
  for (const invalid of ['', '2024', '2027', '2026.5', '2026–2027']) {
    const rejected = await getReport(db, owner, query + invalid);
    assert.equal(rejected.status, 400);
    assert.equal(rejected.payload.error, 'report_period');
  }
});

test('a semester export includes both selected Vietnam-local dates and accepts a range that crosses New Year', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work } = fixture();
  t.after(() => sql.close());
  const from = Date.parse('2026-12-01T00:00:00+07:00');
  const after = Date.parse('2026-12-05T00:00:00+07:00');
  const january = Date.parse('2027-01-01T00:00:00+07:00');
  work('NOVEND', 'test', from - 1);
  work('DECBGN', 'test', from);
  work('LASTMS', 'home', after - 1, { open: NOW - DAY });
  work('AFTERD', 'home', after, { open: NOW - DAY });
  work('JANBGN', 'home', january, { open: NOW - DAY });
  const path = '?export=xlsx&scope=semester';
  const response = await getReport(db, owner, path + '&from=2026-12-01&to=2026-12-04');
  assert.equal(response.status, 200);
  assert.equal(response.payload.export_scope, 'semester');
  assert.equal(response.payload.roster.length, 3);
  const [period] = response.payload.weeks;
  assert.equal(period.start, from);
  assert.equal(period.end, after);
  assert.deepEqual(period.work.map((row) => row.code), ['DECBGN', 'LASTMS']);
  const singleDay = await getReport(db, owner, path + '&from=2026-12-04&to=2026-12-04');
  assert.deepEqual(singleDay.payload.weeks[0].work.map((row) => row.code), ['LASTMS']);
  const acrossYears = await getReport(db, owner, path + '&from=2026-12-31&to=2027-01-01');
  assert.deepEqual(acrossYears.payload.weeks[0].work.map((row) => row.code), ['JANBGN']);
  for (const query of [
    '&from=2026-12-01', '&from=2026-02-29&to=2026-03-01', '&from=2026-12-5&to=2026-12-05',
    '&from=2026-12-05&to=2026-12-04', '&from=2024-12-31&to=2026-12-04'
  ]) {
    const invalid = await getReport(db, owner, path + query);
    assert.equal(invalid.status, 400);
    assert.equal(invalid.payload.error, 'report_period');
  }
  assert.equal((await getReport(db, other, path + '&from=2026-12-01&to=2026-12-04')).status, 404);
});

test('expired work is converted to a private report without retaining the underlying questions and answers', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  const oldDue = Date.parse('2025-01-01T00:00:00+07:00');
  sql.prepare("UPDATE students SET joined_at = NULL WHERE id = 'an'").run();
  work('OLDHOM', 'home', oldDue);
  attempt('OLDHOM', 'an', oldDue - 3 * MINUTE, null, null, { submitted: null, answers: '{"0":"A"}' });
  work('OLDFRE', 'free', oldDue);
  work('TOOOLD', 'test', oldDue - 1);
  work('NEWONE', 'test', NOW - 20 * MINUTE);
  async function cleanup() {
    let pending;
    await worker.scheduled({}, { DB: db }, { waitUntil(promise) { pending = promise; } });
    await pending;
  }
  await cleanup();
  await cleanup();
  assert.deepEqual(sql.prepare('SELECT id FROM assignments ORDER BY id').all().map((r) => r.id), ['NEWONE']);
  assert.equal(sql.prepare("SELECT count(*) AS n FROM attempts WHERE assignment_id = 'OLDHOM'").get().n, 0);
  assert.deepEqual(sql.prepare('SELECT id FROM class_report_assignments').all().map((r) => r.id), ['OLDHOM']);
  const saved = sql.prepare('SELECT * FROM class_report_scores').get();
  assert.deepEqual(Object.keys(saved), ['assignment_id', 'student_id', 'submitted_at', 'score', 'max']);
  assert.equal(saved.score, saved.max);
  const annual = await getReport(db, owner, '?export=xlsx&scope=year&year=2025');
  assert.equal(annual.status, 200);
  assert.deepEqual(annual.payload.weeks[0].students[0].results, [{ code: 'OLDHOM', status: 'submitted', score: 10 }]);
  const archivedMonth = await getReport(db, owner, '?export=xlsx&scope=month&year=2025&month=01');
  assert.equal(archivedMonth.status, 200);
  assert.deepEqual(archivedMonth.payload.weeks[0].students[0].results, annual.payload.weeks[0].students[0].results);
  assert.doesNotMatch(JSON.stringify(annual.payload), /"pin"|"items"|"answers"/);
  assert.equal((await getReport(db, other, '?export=xlsx&scope=year&year=2025')).status, 404);
  sql.prepare("DELETE FROM classes WHERE id = 'room'").run();
  assert.equal(sql.prepare('SELECT count(*) AS n FROM class_report_assignments').get().n, 0);
  assert.equal(sql.prepare('SELECT count(*) AS n FROM class_report_scores').get().n, 0);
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

test('a student uses their assignment PIN and a teacher-issued link to view only their own results', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  const sid = 'abcde2345678';
  const otherSid = 'wvxyz2345678';
  const insert = sql.prepare("INSERT INTO students (id, class_id, no, name, pin, joined_at) VALUES (?, 'room', ?, ?, ?, ?)");
  insert.run(sid, 5, 'Hà', '0425', monday - DAY);
  insert.run(otherSid, 6, 'Nam', '9132', monday - DAY);
  work('PAIR01', 'test', NOW - DAY);
  work('HOME01', 'home', NOW - DAY);
  work('OPTPRA', 'free', NOW - DAY);
  attempt('PAIR01', sid, NOW - DAY - 3 * MINUTE, 9, 10);
  attempt('PAIR01', otherSid, NOW - DAY - 3 * MINUTE, 3, 10);
  attempt('HOME01', sid, NOW - DAY - 3 * MINUTE, null, null, { submitted: null, answers: '{"0":"A"}' });

  async function request(path, data, token) {
    const headers = token ? { Authorization: 'Bearer ' + token } : {};
    const response = await worker.fetch(new Request('https://lemonmath.invalid' + path, {
      method: 'POST', headers, body: JSON.stringify(data)
    }), { DB: db, PEPPER }, {});
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    return { status: response.status, body: await response.json() };
  }
  const linkPath = '/v1/classes/room/student-report-link';
  const reportPath = '/v1/student-report';
  assert.equal((await request(linkPath, { sid })).status, 401);
  assert.equal((await request(linkPath, { sid }, other)).status, 404);
  const link = await request(linkPath, { sid }, owner);
  assert.equal(link.status, 200);
  assert.deepEqual(link.body, { sid, proof: createHmac('sha256', PEPPER).update('student-report-link:' + sid).digest('hex').slice(0, 32) });
  assert.equal((await request(reportPath, { ...link.body, sid: otherSid, pin: '9132' })).body.error, 'bad_report_link');
  assert.equal((await request(reportPath, { ...link.body, pin: '9132' })).body.error, 'bad_pin');
  const personal = await request(reportPath, { ...link.body, pin: '0425' });
  assert.equal(personal.status, 200);
  assert.deepEqual(personal.body.student, { name: 'Hà', code: '8A1-05' });
  const latest = personal.body.weeks.at(-1);
  assert.equal(latest.average, 9);
  assert.deepEqual(latest.homework, { assigned: 1, submitted: 1, overdue: 0 });
  assert.deepEqual(latest.results.map((r) => [r.title, r.score, r.status]),
    [['HOME01', 10, 'submitted'], ['OPTPRA', null, 'optional'], ['PAIR01', 9, 'submitted']]);
  assert.doesNotMatch(JSON.stringify(personal.body), /"Nam"|"pin"|"items"|"answers"|"proof"|"roster"/);

  sql.prepare("UPDATE students SET pin = '0039' WHERE id = ?").run(sid);
  assert.equal((await request(reportPath, { ...link.body, pin: '0425' })).body.error, 'bad_pin');
  assert.equal((await request(reportPath, { ...link.body, pin: '0039' })).status, 200);
  const failures = await Promise.all(Array.from({ length: 9 }, () => request(reportPath, { ...link.body, pin: '0000' })));
  assert.equal(failures.filter((r) => r.status === 403).length, 6);
  assert.equal((await request(reportPath, { ...link.body, pin: '0039' })).status, 429);
  sql.prepare('UPDATE students SET active = 0 WHERE id = ?').run(sid);
  assert.equal((await request(reportPath, { ...link.body, pin: '0039' })).body.error, 'bad_report_link');
});

function publicLookup(db) {
  return async (code, pin, ip = '192.0.2.1') => {
    const response = await worker.fetch(new Request('https://lemonmath.invalid/v1/student-report/lookup', {
      method: 'POST', headers: { 'CF-Connecting-IP': ip }, body: JSON.stringify({ code, pin })
    }), { DB: db, PEPPER }, {});
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    return { status: response.status, body: await response.json() };
  };
}

test('public student results use a code and PIN and limit attempts for the same code', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  sql.prepare("UPDATE students SET pin = '0425' WHERE id = 'an'").run();
  work('FIRST1', 'test', NOW - DAY);
  attempt('FIRST1', 'an', NOW - DAY - 3 * MINUTE, 9, 10);
  const lookup = publicLookup(db);
  const direct = await lookup(' 8a1-01 ', '0425');
  assert.equal(direct.status, 200);
  assert.deepEqual(direct.body.student, { name: 'An', code: '8A1-01' });
  assert.equal(direct.body.weeks.at(-1).average, 9);
  assert.doesNotMatch(JSON.stringify(direct.body), /Bình|pin|proof|roster/);
  assert.deepEqual((await lookup('8A1-01', '1111')).body, (await lookup('8A9-01', '1111')).body);
  assert.equal((await lookup('8A1-04', '1234')).status, 403);

  sql.prepare("UPDATE students SET pin = '9000' WHERE id = 'an'").run();
  assert.equal((await lookup('8A1-01', '0425')).status, 403);
  assert.equal((await lookup('8A1-01', '9000')).status, 200);

  const failures = await Promise.all(Array.from({ length: 18 }, (_, i) =>
    lookup(i % 2 ? '8A1-1' : '8a1-001', '2222', '192.0.2.' + (i + 10))));
  assert.equal(failures.filter((r) => r.status === 403).length, 14);
  assert.equal((await lookup('8A1-01', '9000', '192.0.2.100')).status, 429);
});

test('existing duplicates migrate to distinct student codes, even when PINs match', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture({ beforeUniqueCodes: true });
  t.after(() => sql.close());
  const lookup = publicLookup(db);
  const addClass = sql.prepare('INSERT INTO classes (id, teacher_id, name, created_at) VALUES (?, ?, ?, ?)');
  const enroll = sql.prepare('INSERT INTO students (id, class_id, no, name, pin, joined_at) VALUES (?, ?, ?, ?, ?, ?)');
  addClass.run('second', 'other', '8a1', monday - DAY);
  enroll.run('foreign', 'second', 1, 'Hà', '1234', monday - DAY);
  enroll.run('duplicated', 'room', 1, 'Linh', '0253', NOW);
  work('FIRST1', 'test', NOW - DAY);
  attempt('FIRST1', 'an', NOW - DAY - 3 * MINUTE, 9, 10);
  applyMigration(sql, codesMigration);
  assert.equal(sql.prepare("SELECT no FROM students WHERE id = 'duplicated'").get().no, 5);
  assert.equal((await lookup('8A1-01', '1234')).status, 403);
  assert.equal((await lookup('8A1~1-01', '1234')).body.student.name, 'An');
  assert.equal((await lookup('8A1~2-01', '1234')).body.student.name, 'Hà');
  assert.equal((await lookup('8A1~1-01', '1234')).body.weeks.at(-1).average, 9);

  addClass.run('third', 'owner', '8A1', monday);
  addClass.run('literal', 'owner', '8A1~3', monday);
  enroll.run('three', 'third', 1, 'Vân', '1234', monday);
  enroll.run('tilde', 'literal', 1, 'Hoài', '1234', monday);
  assert.equal((await lookup('8A1~3-01', '1234')).body.student.name, 'Vân');
  assert.equal((await lookup('8A1~~3-01', '1234')).body.student.name, 'Hoài');
  sql.prepare("UPDATE classes SET name = '8A1' WHERE id = 'second'").run();
  assert.equal((await lookup('8A1~2-01', '1234')).body.student.name, 'Hà');
  sql.prepare("UPDATE classes SET name = '8A2' WHERE id = 'second'").run();
  assert.equal((await lookup('8A1~2-01', '1234')).status, 403);
  assert.equal((await lookup('8A2-01', '1234')).body.student.name, 'Hà');
  sql.prepare("DELETE FROM classes WHERE id = 'third'").run();
  assert.equal((await lookup('8A1~3-01', '1234')).status, 403);
});

test('class and roster writes allocate distinct codes across concurrent requests', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db } = fixture();
  t.after(() => sql.close());
  async function request(method, path, payload, token) {
    const response = await worker.fetch(new Request('https://lemonmath.invalid' + path, {
      method, headers: { Authorization: 'Bearer ' + token }, body: payload && JSON.stringify(payload)
    }), { DB: db, PEPPER }, {});
    assert.equal(response.status, 200);
    return response.json();
  }
  const firstStudents = Array.from({ length: 17 }, (_, i) => 'Học sinh mẫu ' + (i + 1));
  const [first, second] = await Promise.all([
    request('POST', '/v1/classes', { name: '9B1', students: firstStudents }, owner),
    request('POST', '/v1/classes', { name: '9B1', students: ['Học sinh lớp khác'] }, other)
  ]);
  assert.deepEqual([first.class.student_code_prefix, second.class.student_code_prefix].sort(), ['9B1', '9B1~1']);
  assert.deepEqual(first.students.map((s) => s.name), firstStudents);
  const classPath = '/v1/classes/' + first.class.id;
  await Promise.all([
    request('PATCH', classPath, { add: ['Học sinh mới A'] }, owner),
    request('PATCH', classPath, { add: ['Học sinh mới B'] }, owner)
  ]);
  const latest = await request('GET', classPath, undefined, owner);
  assert.deepEqual(latest.students.map((s) => s.no), Array.from({ length: 19 }, (_, i) => i + 1));
  assert.equal(latest.class.student_code_prefix, first.class.student_code_prefix);
});

test('personal results include open work due after this week without changing the four weekly reports', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  work('MISSED', 'home', NOW - DAY);
  work('DONE01', 'test', NOW - DAY);
  work('FUTURE', 'home', monday + 9 * DAY, { open: NOW - DAY });
  work('EARLY1', 'class2', monday + 10 * DAY, { open: NOW - DAY });
  work('LOCKED', 'test', monday + 11 * DAY, { open: NOW + DAY });
  attempt('DONE01', 'an', NOW - DAY - 2 * MINUTE, 0, 1);
  attempt('EARLY1', 'an', NOW - 3 * MINUTE, 7, 10);
  attempt('FUTURE', 'binh', NOW - 3 * MINUTE, 10, 10);

  const response = await worker.fetch(new Request('https://lemonmath.invalid/v1/student-report/lookup', {
    method: 'POST', body: JSON.stringify({ code: '8A1-01', pin: '1234' })
  }), { DB: db, PEPPER }, {});
  assert.equal(response.status, 200);
  const report = await response.json();
  assert.equal(report.weeks.length, 4);
  assert.deepEqual(report.weeks.at(-1).results.map(({ code, status, score }) => [code, status, score]),
    [['DONE01', 'submitted', 0], ['MISSED', 'overdue', null]]);
  assert.deepEqual(report.upcoming.map(({ code, status, score }) => [code, status, score]),
    [['FUTURE', 'pending', null], ['EARLY1', 'submitted', 7]]);
  assert.doesNotMatch(JSON.stringify(report), /Bình|LOCKED|"pin"|"answers"|"roster"/);
  const teacher = await getReport(db, owner);
  assert.equal(teacher.payload.weeks.length, 4);
  assert.deepEqual(teacher.payload.weeks.at(-1).work.map(({ code }) => code), ['DONE01', 'MISSED']);
});

test('journey viewing token reloads updated results and expires or stops working when the PIN changes', async (t) => {
  let now = NOW;
  t.mock.method(Date, 'now', () => now);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  const sid = 'abcde2345678';
  const otherSid = 'fghjk2345678';
  const insert = sql.prepare("INSERT INTO students (id, class_id, no, name, pin, joined_at) VALUES (?, 'room', ?, ?, '0473', ?)");
  insert.run(sid, 5, 'Hà', monday - DAY);
  insert.run(otherSid, 6, 'Nam', monday - DAY);
  work('TURNIN', 'home', NOW + 30 * MINUTE, { open: NOW - MINUTE });

  async function post(path, payload) {
    const response = await worker.fetch(new Request('https://lemonmath.invalid/v1/student-report/' + path, {
      method: 'POST', body: JSON.stringify(payload)
    }), { DB: db, PEPPER }, {});
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    return { status: response.status, body: await response.json() };
  }
  const credentials = { code: '8A1-05', pin: '0473' };
  assert.equal((await post('lookup', credentials)).body.view_token, undefined);
  assert.equal((await post('lookup', { ...credentials, pin: '0474', remember_view: true })).status, 403);
  const first = await post('lookup', { ...credentials, remember_view: true });
  assert.equal(first.status, 200);
  assert.equal(first.body.weeks.at(-1).results[0].status, 'pending');
  const token = first.body.view_token;
  assert.match(token, /^[a-z0-9]{12}\.\d{13}\.[a-f0-9]{64}$/);
  const view = (value = token) => post('refresh', { view_token: value });
  assert.equal((await view(token.replace(sid, otherSid))).status, 401);
  assert.equal((await view(token.slice(0, -1) + (token.endsWith('0') ? '1' : '0'))).status, 401);
  attempt('TURNIN', sid, NOW - 30_000, 4, 5, { submitted: NOW });
  const refreshed = await view();
  assert.equal(refreshed.status, 200);
  assert.deepEqual(refreshed.body.student, { name: 'Hà', code: '8A1-05' });
  assert.deepEqual(refreshed.body.weeks.at(-1).results.map(({ status, score }) => [status, score]), [['submitted', 8]]);
  assert.equal(refreshed.body.view_token, undefined);
  assert.doesNotMatch(JSON.stringify(refreshed.body), /Nam|"pin"|"answers"/);
  now += 6 * 60 * MINUTE;
  assert.equal((await view()).status, 401);

  const next = await post('lookup', { ...credentials, remember_view: true });
  assert.ok(next.body.view_token);
  sql.prepare("UPDATE students SET pin = '9000' WHERE id = ?").run(sid);
  assert.equal((await view(next.body.view_token)).status, 401);
  const latest = await post('lookup', { ...credentials, pin: '9000', remember_view: true });
  assert.ok(latest.body.view_token);
  sql.prepare('UPDATE students SET active = 0 WHERE id = ?').run(sid);
  assert.equal((await view(latest.body.view_token)).status, 401);
});

test('an authenticated journey can start only its own classroom work and obeys all assignment times', async (t) => {
  let now = NOW;
  t.mock.method(Date, 'now', () => now);
  const { sql, db, work } = fixture();
  t.after(() => sql.close());
  const sid = 'abcde2345678', otherSid = 'fghjk2345678';
  const insert = sql.prepare("INSERT INTO students (id, class_id, no, name, pin, joined_at) VALUES (?, 'room', ?, ?, ?, ?)");
  insert.run(sid, 5, 'Hà', '0473', monday - DAY);
  insert.run(otherSid, 6, 'Nam', '7390', monday - DAY);
  work('NEXT01', 'home', NOW + 30 * MINUTE, { open: NOW - MINUTE });
  work('CLOSE1', 'home', NOW - MINUTE);
  work('FUTURE', 'home', NOW + 30 * MINUTE, { open: NOW + MINUTE });
  work('TIMED1', 'test', NOW + 20 * MINUTE, { open: NOW - MINUTE, duration: 10 });
  work('LATE01', 'test', NOW + 2 * MINUTE, { open: NOW - 20 * MINUTE, duration: 10 });
  sql.prepare("INSERT INTO classes (id, teacher_id, name, created_at) VALUES ('foreign', 'owner', '8A2', ?)").run(monday - DAY);
  sql.prepare(`INSERT INTO assignments (id, teacher_id, class_id, title, lang, mode, open_at, close_at, n, items, created_at, purge_at)
    SELECT 'OTHER1', teacher_id, 'foreign', title, lang, mode, open_at, close_at, n, items, created_at, purge_at
    FROM assignments WHERE id = 'NEXT01'`).run();

  async function post(path, payload) {
    const response = await worker.fetch(new Request('https://lemonmath.invalid/v1/' + path, {
      method: 'POST', body: JSON.stringify(payload)
    }), { DB: db, PEPPER }, {});
    return { status: response.status, body: await response.json() };
  }
  const lookedUp = await post('student-report/lookup', { code: '8A1-05', pin: '0473', remember_view: true });
  assert.equal(lookedUp.status, 200);
  const viewToken = lookedUp.body.view_token;
  const start = (code, extra) => post('hw/' + code + '/start', { view_token: viewToken, ...extra });
  assert.equal((await start('OTHER1')).body.error, 'student_view_class');
  assert.equal((await start('CLOSE1')).body.error, 'closed');
  assert.equal((await start('FUTURE')).body.error, 'not_open');
  assert.equal((await start('LATE01')).body.error, 'late_start');
  assert.equal((await start('NEXT01', { view_token: 'invalid' })).body.error, 'student_view_expired');
  const other = await post('hw/NEXT01/start', { sid: otherSid, pin: '7390' });
  assert.equal(other.status, 200);
  const got = await start('NEXT01', { sid: otherSid, token: other.body.token });
  assert.equal(got.status, 200);
  assert.equal(got.body.name, 'Hà');
  assert.notEqual(got.body.token, other.body.token);
  assert.equal((await start('NEXT01', { token: got.body.token })).body.token, got.body.token);
  const test = await start('TIMED1');
  assert.equal(test.status, 200);
  assert.equal(test.body.deadline, NOW + 10 * MINUTE);
  assert.equal(test.body.result, null);
  sql.prepare("UPDATE students SET pin = '9999' WHERE id = ?").run(sid);
  assert.equal((await start('NEXT01', { token: got.body.token })).body.error, 'student_view_expired');
  assert.equal((await post('hw/NEXT01/start', { sid, pin: '9999' })).status, 200);
  now += 6 * 60 * MINUTE;
  assert.equal((await start('NEXT01')).body.error, 'student_view_expired');
});

test('family class reports require student approval and lose access on unlink, PIN change or removal', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, db, work, attempt } = fixture();
  t.after(() => sql.close());
  const sid = 'abcde2345678';
  const addStudent = sql.prepare("INSERT INTO students (id, class_id, no, name, pin) VALUES (?, 'room', ?, ?, ?)");
  addStudent.run(sid, 5, 'Hà', '0425');
  addStudent.run('wvxyz2345678', 6, 'Nam', '9132');
  for (const id of ['TEST01', 'TEST02']) {
    work(id, 'test', NOW - DAY);
    attempt(id, sid, NOW - DAY - 3 * MINUTE, 4, 10);
    attempt(id, 'wvxyz2345678', NOW - DAY - 3 * MINUTE, 10, 10);
  }
  work('HOME01', 'home', NOW - DAY);
  attempt('HOME01', sid, NOW - DAY - 3 * MINUTE, 9, 10);
  work('HOME02', 'home', NOW - DAY);

  async function call(path, body, status = 200, token) {
    const response = await worker.fetch(new Request('https://lemonmath.invalid/v1/' + path, {
      method: 'POST', body: JSON.stringify(body), headers: token ? { Authorization: 'Bearer ' + token } : {}
    }), { DB: db, PEPPER });
    const result = await response.json();
    assert.equal(response.status, status, JSON.stringify(result));
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    return result;
  }

  const proof = await call('classes/room/student-report-link', { sid }, 200, owner);
  const { code: journeyCode } = await call('journey/new', { consent: true, data: { nick: 'Con' } });
  const { code: secondJourney } = await call('journey/new', { consent: true, data: { nick: 'Em' } });
  const { code: secondParent } = await call('family/connect', { code: secondJourney });
  const body = { ...proof, pin: '0425', code: journeyCode, consent: true };
  assert.equal((await call('family/class-link', body, 403)).error, 'parent_disabled');
  const { code: parent } = await call('family/connect', { code: journeyCode });
  assert.equal((await call('family/class-link', { ...body, consent: false }, 400)).error, 'class_consent');
  assert.equal((await call('family/class-link', { ...body, code: parent }, 400)).error, 'bad_code');
  assert.equal((await call('family/class-link', { ...body, pin: '9132' }, 403)).error, 'bad_pin');
  await call('family/class-link', body);
  await call('family/class-link', body);
  const studentCode = (await call('student-report', { ...proof, pin: '0425' })).student.code;
  assert.equal((await call('family/class-link', { code: journeyCode, student_code: studentCode, pin: '9132', consent: true }, 403)).error, 'bad_student_credentials');
  await call('family/class-link', { code: journeyCode, student_code: studentCode, pin: '0425', consent: true });
  assert.deepEqual((await call('family/inbox', { code: journeyCode })).classes, [{ id: 'room', name: '8A1' }]);
  assert.deepEqual((await call('family/view', { code: secondParent })).classes, []);

  const family = await call('family/view', { code: parent });
  assert.equal(family.classes.length, 1);
  const week = family.classes[0].weeks.at(-1);
  assert.equal(week.average, 4);
  assert.equal(week.test_count, 2);
  assert.ok(week.signals.low);
  assert.deepEqual(week.homework, { assigned: 2, submitted: 1, overdue: 1 });
  assert.deepEqual(week.results.map(({ title, score, status }) => [title, score, status]), [
    ['HOME01', 9, 'submitted'], ['HOME02', null, 'overdue'], ['TEST01', 4, 'submitted'], ['TEST02', 4, 'submitted']
  ]);
  assert.doesNotMatch(JSON.stringify(family), /0425|9132|Hà|Nam|"pin"|"proof"|"student_id"|"answers"/);

  work('TEST03', 'test', NOW + 5 * MINUTE);
  const questions = JSON.stringify([{ y: 'mc', q: 'Chọn U', o: ['U', 'V', 'W', 'X'], k: 'A', e: '<p>Chọn U vì đó là đáp án.</p>' }]);
  const frame = JSON.stringify({ ord: [0], perm: { 0: [1, 2, 0, 3] } });
  sql.prepare("UPDATE assignments SET items = ? WHERE id = 'TEST03'").run(questions);
  attempt('TEST03', sid, NOW - 3 * MINUTE, 0, 0.25, { answers: '{"0":"D"}' });
  sql.prepare("UPDATE attempts SET frame = ? WHERE assignment_id = 'TEST03' AND student_id = ?").run(frame, sid);
  const reviewRequest = { class_id: 'room', id: 'TEST03', code: parent };
  const hidden = await call('family/class-review', reviewRequest);
  assert.equal(hidden.review, null);
  assert.equal(hidden.key_at, NOW + 5 * MINUTE);
  assert.equal(hidden.stats, undefined);
  await call('family/class-review', { ...reviewRequest, code: secondParent }, 404);
  sql.prepare("UPDATE assignments SET show_key = 'submit' WHERE id = 'TEST03'").run();
  const released = await call('family/class-review', reviewRequest);
  assert.deepEqual(released.review[0].o, ['V', 'W', 'U', 'X']);
  assert.equal(released.review[0].mine, 'D');
  assert.equal(released.review[0].k, 'C');
  assert.match(released.review[0].e, /Chọn U/);
  const worksheet = { code: parent, title: 'Ôn bài trong lớp', due: '2026-12-05', kind: 'worksheet',
    items: released.review, review_of: { class_id: 'room', id: 'TEST03', indexes: [0], submitted_at: released.submitted_at } };
  await call('family/assign', worksheet);
  const followUps = (await call('family/class-review', reviewRequest)).follow_ups;
  assert.equal(followUps.length, 1);
  const redoId = followUps[0].id;
  await call('family/paper-submit', { code: journeyCode, id: redoId, answers: { 0: 'C' } });
  const beforeUnlink = await call('family/paper-review', { code: parent, id: redoId });
  assert.equal(beforeUnlink.comparison.before, 0);
  assert.equal(beforeUnlink.comparison.after, 10);
  assert.deepEqual(beforeUnlink.comparison.questions, [{ number: 1, mine: 'D', pts: 0 }]);
  assert.doesNotMatch(sql.prepare('SELECT review_baseline FROM family_assignments WHERE id = ?').get(redoId).review_baseline, /"mine"|"pts"/);

  await call('family/class-unlink', { id: 'room', code: secondJourney });
  assert.equal((await call('family/view', { code: parent })).classes.length, 1);
  await call('family/class-unlink', { id: 'room', code: journeyCode });
  assert.deepEqual((await call('family/view', { code: parent })).classes, []);
  await call('family/class-review', reviewRequest, 404);
  assert.deepEqual((await call('family/paper-review', { code: parent, id: redoId })).comparison, { unavailable: true });
  await call('family/class-link', body);
  sql.prepare('UPDATE students SET pin = ? WHERE id = ?').run('5533', sid);
  assert.deepEqual((await call('family/view', { code: parent })).classes, []);
  await call('family/class-link', { ...body, pin: '5533' });
  sql.prepare('UPDATE students SET active = 0 WHERE id = ?').run(sid);
  assert.deepEqual((await call('family/view', { code: parent })).classes, []);
  await call('family/revoke', { code: journeyCode });
  await call('family/view', { code: parent }, 404);
});
