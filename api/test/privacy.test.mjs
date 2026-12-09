// Privacy rules of the classroom API (Luật BVDLCN 2025, Nghị định 356/2025), run in memory:
//   node --test test/privacy.test.mjs
// Consent kept with its time and version and asked again when the version changes, a copy of the account,
// short names for anyone holding an assignment code, no phone numbers or birthdays in names,
// accounts unused for two years removed after a warning, live rooms nobody closed removed from Firebase.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker, { _test } from '../src/index.js';

const DAY = 86_400_000, NOW = Date.parse('2026-12-09T10:00:00+07:00');
const ORIGIN = 'https://lemonmath.com', LIVE = 'https://lemonmathlive-default-rtdb.asia-southeast1.firebasedatabase.app';
const migrations = new URL('../migrations/', import.meta.url);
const tok = (id) => createHash('sha256').update('token:' + id).digest('hex');   // the session token a teacher's browser holds

function fixture() {
  const sql = new DatabaseSync(':memory:');
  for (const name of readdirSync(migrations).filter((n) => n.endsWith('.sql')).sort()) sql.exec(readFileSync(new URL(name, migrations), 'utf8'));
  const db = {
    prepare(query) {
      const statement = sql.prepare(query);
      const bind = (...params) => ({ first: () => statement.get(...params), all: () => ({ results: statement.all(...params) }), run: () => ({ meta: statement.run(...params) }) });
      return { bind, ...bind() };
    },
    async batch(statements) {
      sql.exec('BEGIN');
      try { const out = statements.map((s) => s.all()); sql.exec('COMMIT'); return out; } catch (e) { sql.exec('ROLLBACK'); throw e; }
    }
  };
  const teacher = (id, { consent = _test.CONSENT_VER, seen = NOW, warned = null } = {}) => {
    sql.prepare("INSERT INTO teachers (id, email, name, pw, rc, created_at, consent_ver, consent_at, seen_at, warned_at) VALUES (?, ?, ?, '', '', ?, ?, ?, ?, ?)")
      .run(id, id + '@example.com', 'Cô ' + id, seen, consent, consent ? seen : null, seen, warned);
    sql.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(createHash('sha256').update(tok(id)).digest('hex'), id, NOW + DAY);
  };
  const env = { DB: db, PEPPER: 'privacy-test-pepper-0123456789', ALLOWED_ORIGINS: ORIGIN, LIVE_DB: LIVE };
  const call = async (method, path, body, token) => {
    const headers = { 'Content-Type': 'application/json', Origin: ORIGIN };
    if (token) headers.Authorization = 'Bearer ' + token;
    const r = await worker.fetch(new Request('https://api.invalid' + path, { method, headers, body: body ? JSON.stringify(body) : undefined }), env, {});
    const text = await r.text();
    let j = {}; try { j = JSON.parse(text); } catch {}
    return Object.assign({ status: r.status, headers: r.headers }, j);
  };
  const cron = async (expr) => { const jobs = []; await worker.scheduled({ cron: expr }, env, { waitUntil: (p) => jobs.push(p) }); await Promise.all(jobs); };
  return { sql, env, teacher, call, cron };
}

test('short names and names without private details', () => {
  assert.equal(_test.shortName('Nguyễn Văn An'), 'N. V. An');
  assert.equal(_test.shortName('  Đỗ   Hải Yến '), 'Đ. H. Yến');
  assert.equal(_test.shortName('An'), 'An');
  assert.equal(_test.shortName('Anna Nguyen'), 'A. Nguyen');
  for (const ok of ['Nguyễn Văn An', 'An 2', 'Trần Thị Bình (lớp trưởng)']) assert.equal(_test.privateBits(ok), false, ok);
  for (const bad of ['An 0912345678', 'An 0912 345 678', 'Bình 12/03/2012', 'Chi 1.3.12', 'an@gmail.com', 'Dung www.fb.com/dung']) assert.equal(_test.privateBits(bad), true, bad);
});

test('consent is stored, asked again when the policy changes, and a copy of the account can be downloaded', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, teacher, call } = fixture();
  t.after(() => sql.close());
  teacher('old', { consent: null });   // signed up before consent was recorded

  let r = await call('GET', '/v1/classes', null, tok('old'));
  assert.equal(r.status, 428); assert.equal(r.error, 'need_consent'); assert.equal(r.version, _test.CONSENT_VER);
  r = await call('GET', '/v1/me', null, tok('old'));
  assert.equal(r.status, 200); assert.equal(r.teacher.consent_ok, false);
  r = await call('POST', '/v1/me/consent', {}, tok('old')); assert.equal(r.error, 'need_agree');
  r = await call('POST', '/v1/me/consent', { agree: true }, tok('old')); assert.equal(r.teacher.consent_ok, true);
  assert.deepEqual({ ...sql.prepare('SELECT consent_ver, consent_at FROM teachers WHERE id = ?').get('old') }, { consent_ver: _test.CONSENT_VER, consent_at: NOW });

  r = await call('POST', '/v1/classes', { name: '6A', grade: '6', students: ['Nguyễn Văn An', 'Lê Chi 0912345678'] }, tok('old'));
  assert.equal(r.status, 400); assert.equal(r.error, 'private_in_name'); assert.equal(r.name, 'Lê Chi 0912345678');
  r = await call('POST', '/v1/classes', { name: '6A', grade: '6', students: ['Nguyễn Văn An', 'Lê Chi'] }, tok('old'));
  assert.equal(r.status, 200);
  const cls = r.class.id, [an, chi] = r.students;
  r = await call('PATCH', '/v1/classes/' + cls, { rename: [{ id: chi.id, name: 'Lê Chi 20/11/2014' }] }, tok('old'));
  assert.equal(r.error, 'private_in_name');

  sql.prepare(`INSERT INTO assignments (id, teacher_id, class_id, title, lang, mode, open_at, close_at, n, items, created_at, purge_at)
    VALUES ('ABC234', 'old', ?, 'Bài 1', 'vi', 'home', ?, ?, 1, '[]', ?, ?)`).run(cls, NOW - DAY, NOW + DAY, NOW - DAY, NOW + 31 * DAY);
  sql.prepare("INSERT INTO attempts (id, assignment_id, student_id, answers, started_at, submitted_at, score, max) VALUES ('x1', 'ABC234', ?, '{\"0\":\"B\"}', ?, ?, 1, 1)").run(an.id, NOW - 9e5, NOW - 6e5);
  r = await call('GET', '/v1/me/export', null, tok('old'));
  assert.equal(r.status, 200); assert.match(r.headers.get('content-disposition'), /attachment/);
  assert.equal(r.teacher.email, 'old@example.com'); assert.equal(r.teacher.consent_version, _test.CONSENT_VER);
  assert.deepEqual(r.classes[0].students.map((s) => s.name), ['Nguyễn Văn An', 'Lê Chi']);
  assert.deepEqual(r.classes[0].assignments[0].work[0].answers, { 0: 'B' });
  assert.doesNotMatch(JSON.stringify(r), /"pw"|"rc"|google_sub|teacher_id/);
});

test('the homework page shows short names; without a personal code only the given name comes back', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, teacher, call } = fixture();
  t.after(() => sql.close());
  teacher('lan');
  const r0 = await call('POST', '/v1/classes', { name: '7B', grade: '7', students: ['Nguyễn Văn An', 'Trần Thị Bình'] }, tok('lan'));
  const items = [{ y: 'mc', q: '1 + 1 = ?', o: ['1', '2', '3', '4'], k: 'B' }];
  const a = await call('POST', '/v1/assignments', { class_id: r0.class.id, title: 'Luyện', mode: 'home', open_at: NOW - 1000, close_at: NOW + 3600e3, items, require_pin: false }, tok('lan'));
  let r = await call('GET', '/v1/hw/' + a.assignment.code);
  assert.deepEqual(r.roster.map((s) => [s.no, s.nick, s.name]), [[1, 'N. V. An', undefined], [2, 'T. T. Bình', undefined]]);
  r = await call('POST', '/v1/hw/' + a.assignment.code + '/start', { sid: r0.students[1].id });
  assert.equal(r.status, 200); assert.equal(r.name, 'Bình');
});

test('learning codes and study groups keep the consent tick with its time', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const { sql, call } = fixture();
  t.after(() => sql.close());
  assert.equal((await call('POST', '/v1/journey/new', { data: { nick: 'An' } })).error, 'consent');
  assert.equal((await call('POST', '/v1/journey/new', { data: { nick: 'An' }, consent: true })).status, 200);
  assert.deepEqual({ ...sql.prepare('SELECT consent_ver, consent_at FROM journeys').get() }, { consent_ver: _test.CONSENT_VER, consent_at: NOW });
  assert.equal((await call('POST', '/v1/groups/new', { name: 'Tổ 1', nick: 'An', av: '🦊', consent: true })).status, 200);
  assert.deepEqual({ ...sql.prepare('SELECT consent_ver, consent_at FROM group_members').get() }, { consent_ver: _test.CONSENT_VER, consent_at: NOW });
});

test('accounts unused for two years are warned, then removed with everything in them', async (t) => {
  let now = NOW;
  t.mock.method(Date, 'now', () => now);
  const { sql, teacher, cron, call } = fixture();
  t.after(() => sql.close());
  teacher('idle', { seen: NOW - 731 * DAY });
  teacher('busy', { seen: NOW - 100 * DAY });
  sql.prepare("INSERT INTO classes (id, teacher_id, name, created_at) VALUES ('c1', 'idle', '9A', ?)").run(NOW - 800 * DAY);
  sql.prepare("INSERT INTO students (id, class_id, no, name, pin) VALUES ('s1', 'c1', 1, 'An', '1234')").run();

  await cron('47 19 * * *');
  assert.equal(sql.prepare("SELECT warned_at FROM teachers WHERE id = 'idle'").get().warned_at, NOW);
  assert.equal(sql.prepare("SELECT warned_at FROM teachers WHERE id = 'busy'").get().warned_at, null);

  now = NOW + 10 * DAY; await cron('47 19 * * *');
  assert.ok(sql.prepare("SELECT 1 FROM teachers WHERE id = 'idle'").get(), 'kept during the 30 days after the warning');

  now = NOW + 31 * DAY; await cron('47 19 * * *');
  assert.equal(sql.prepare("SELECT 1 FROM teachers WHERE id = 'idle'").get(), undefined);
  assert.equal(sql.prepare("SELECT count(*) AS n FROM students WHERE class_id = 'c1'").get().n, 0);
  assert.equal(sql.prepare("SELECT count(*) AS n FROM sessions WHERE teacher_id = 'idle'").get().n, 0);
  assert.ok(sql.prepare("SELECT 1 FROM teachers WHERE id = 'busy'").get());

  // signing in again after a warning cancels it
  teacher('back', { seen: NOW - 731 * DAY, warned: NOW });
  now = NOW + 12 * 3600e3;
  assert.equal((await call('GET', '/v1/me', null, tok('back'))).status, 200);
  assert.deepEqual({ ...sql.prepare("SELECT seen_at, warned_at FROM teachers WHERE id = 'back'").get() }, { seen_at: now, warned_at: null });
});

test('live rooms nobody closed are deleted from Firebase after 12 hours', async (t) => {
  let now = NOW;
  t.mock.method(Date, 'now', () => now);
  const deleted = [], realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => { deleted.push([init && init.method, String(url)]); return new Response('null', { status: 200 }); };
  t.after(() => { globalThis.fetch = realFetch; });
  const { sql, call, cron } = fixture();
  t.after(() => sql.close());
  assert.equal((await call('POST', '/v1/live/room', { code: '12ab56' })).error, 'bad_code');
  assert.equal((await call('POST', '/v1/live/room', { code: '123456' })).status, 200);
  now = NOW + 3 * 3600e3;
  assert.equal((await call('POST', '/v1/live/room', { code: '654321' })).status, 200);
  now = NOW + 13 * 3600e3;
  await cron('47 19 * * *');
  assert.deepEqual(deleted, [['DELETE', LIVE + '/live/123456.json']]);
  assert.deepEqual(sql.prepare('SELECT code FROM live_rooms').all().map((x) => x.code), ['654321']);
});
