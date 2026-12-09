// End-to-end test of the classroom API against a running local worker:
//   npx wrangler dev --local --port 8787   (with .dev.vars: PEPPER=..., ALLOW_LOCALHOST=1)
//   node test/api.test.mjs [http://127.0.0.1:8787]
import assert from 'node:assert/strict';

const API = process.argv[2] || 'http://127.0.0.1:8787';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let token = '';
async function call(method, path, body, tok) {
  const r = await fetch(API + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, (tok || token) ? { Authorization: 'Bearer ' + (tok || token) } : {}), body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  return { status: r.status, ...j };
}
const pw = (s) => Array.from(s.padEnd(64, '0').slice(0, 64)).map((c) => (c.charCodeAt(0) % 16).toString(16)).join('');
const email = 'gv' + Date.now() + '@example.com';
let n = 0; const ok = (m) => console.log('  ✓ ' + m + (++n ? '' : ''));

const items = [
  { y: 'mc', q: '1 + 1 = ?', o: ['1', '2', '3', '4'], k: 'B', e: 'Vì 1 + 1 = 2.', lt: 'Phép cộng' },
  { y: 'mc', q: 'Cả A và B?', o: ['x', 'y', 'Cả A và B', 'Không'], k: 'C', x: 1, lt: 'Phép cộng' },
  { y: 'tf', q: 'Xét các ý', o: ['a', 'b', 'c', 'd'], k: 'TFTF', lt: 'Logic' },
  { y: 'sa', q: '2,5 + 1 = ?', k: '3,5', lt: 'Số thập phân' }
];

console.log('Accounts');
let r = await call('POST', '/v1/auth/signup', { email, name: 'Cô Lan', pw: pw('matkhau1') }); assert.equal(r.error, 'need_agree'); ok('sign up needs the agreement tick');
r = await call('POST', '/v1/auth/signup', { email, name: 'Cô Lan', pw: pw('matkhau1'), agree: true });
assert.equal(r.status, 200); assert.match(r.recovery, /^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/); token = r.token; const recovery = r.recovery; ok('sign up gives a token and a recovery code');
r = await call('POST', '/v1/auth/signup', { email, name: 'X', pw: pw('a'), agree: true }); assert.equal(r.error, 'email_taken'); ok('same email refused');
r = await call('POST', '/v1/auth/login', { email, pw: pw('sai') }, 'none'); assert.equal(r.error, 'bad_login'); ok('wrong password refused');
r = await call('POST', '/v1/auth/login', { email: email.toUpperCase(), pw: pw('matkhau1') }, 'none'); assert.equal(r.status, 200); token = r.token; ok('log in (email in capitals)');
r = await call('GET', '/v1/me'); assert.equal(r.teacher.name, 'Cô Lan'); assert.equal(r.teacher.consent_ok, true); ok('who am I (consent on record)');
r = await call('POST', '/v1/auth/recover', { email, recovery: recovery.toLowerCase(), pw: pw('matkhau2') }, 'none'); assert.equal(r.status, 200); assert.notEqual(r.recovery, recovery); const oldTok = token; token = r.token; ok('recover with the code, new code issued');
r = await call('GET', '/v1/me', null, oldTok); assert.equal(r.error, 'login'); ok('old sessions are signed out after recovery');
r = await call('POST', '/v1/auth/login', { email, pw: pw('matkhau2') }, 'none'); assert.equal(r.status, 200); ok('new password works');

console.log('Classes');
r = await call('POST', '/v1/classes', { name: '10A1', grade: 'g10', students: ['1. Nguyễn Văn An', 'Trần Thị Bình', '  ', 'Lê Minh Châu'] });
assert.equal(r.status, 200); assert.equal(r.students.length, 3); assert.equal(r.students[0].name, 'Nguyễn Văn An'); assert.match(r.students[0].pin, /^\d{4}$/);
const cls = r.class.id, st = r.students; ok('class with 3 students, numbered, with 4-digit codes');
r = await call('PATCH', '/v1/classes/' + cls, { add: ['Phạm Thu Dung'], rename: [{ id: st[1].id, name: 'Trần Thị Bình An' }], remove: [st[2].id] });
assert.equal(r.students.length, 3); assert.equal(r.students[2].no, 4); assert.equal(r.students[1].name, 'Trần Thị Bình An'); ok('add, rename, remove a student');
r = await call('GET', '/v1/classes'); assert.equal(r.classes[0].n, 3); ok('class list counts students');
const other = await call('POST', '/v1/auth/signup', { email: 'x' + email, name: 'Thầy Hùng', pw: pw('abc'), agree: true }, 'none');
r = await call('GET', '/v1/classes/' + cls, null, other.token); assert.equal(r.error, 'no_class'); ok("another teacher cannot see this class");

console.log('Assignment, open now');
const now = Date.now();
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Bài về nhà 1', lang: 'vi', bank: 'g10', mode: 'home', open_at: now - 60e3, close_at: now + 600e3, items, show_key: 'submit' });
assert.equal(r.status, 200); const code = r.assignment.code; assert.match(code, /^[0-9A-Z]{6}$/); ok('assignment created, code ' + code);
r = await call('GET', '/v1/hw/' + code.toLowerCase(), null, 'none');
assert.equal(r.title, 'Bài về nhà 1');
assert.ok(r.roster.every((s) => s.name === undefined));
assert.deepEqual(r.roster.map((s) => s.nick), ['N. V. An', 'T. T. B. An', 'P. T. Dung']);
assert.deepEqual(r.roster.map((s) => s.no), [1, 2, 4]);
assert.ok(r.roster.every((s) => s.pin === undefined));
assert.equal(r.track_away, false);
assert.deepEqual(r.parts, { mc: 2, tf: 1, sa: 1 }); ok('people with the assignment code see only short names, no personal codes');
const an = st[0];
r = await call('POST', '/v1/hw/' + code + '/start', { sid: an.id, pin: '0000' === an.pin ? '1111' : '0000' }, 'none'); assert.equal(r.error, 'bad_pin'); assert.equal(r.left, 7); ok('wrong personal code refused, 7 tries left');
r = await call('POST', '/v1/hw/' + code + '/start', { sid: an.id, pin: an.pin }, 'none');
assert.equal(r.status, 200); assert.equal(r.name, 'Nguyễn Văn An'); assert.equal(r.items.length, 4); assert.equal(r.items[0].k, undefined); const stTok = r.token; ok('right code: questions arrive without answers');
// answer correctly in the student's own order
const disp = {};
r.items.forEach((it, d) => {
  const ci = items.findIndex((x) => x.q === it.q), src = items[ci];
  if (src.y === 'mc') disp[d] = 'ABCD'[it.o.indexOf(src.o['ABCD'.indexOf(src.k)])];
  else disp[d] = src.k;
});
const d2 = r.items.findIndex((it) => it.q === 'Cả A và B?'); assert.deepEqual(r.items[d2].o, items[1].o); ok('options that name other letters are not shuffled');
r = await call('PUT', '/v1/hw/' + code + '/save', { token: stTok, answers: disp, away: 3 }, 'none'); assert.equal(r.ok, true); ok('draft saved');
r = await call('GET', '/v1/assignments/' + code); const at = r.attempts.find((x) => x.student_id === an.id);
assert.equal(at.answers[0], 'B'); assert.equal(at.answers[2], 'TFTF'); assert.equal(at.submitted_at, null); ok('teacher sees the draft in the original order');
assert.equal(at.away, 0); ok('homework does not record departures by default');
r = await call('POST', '/v1/hw/' + code + '/start', { sid: an.id, pin: an.pin }, 'none'); const tok2 = r.token; assert.deepEqual(r.answers, disp); ok('opening again on another phone brings the answers back');
r = await call('PUT', '/v1/hw/' + code + '/save', { token: stTok, answers: disp }, 'none'); assert.equal(r.error, 'token'); ok('the first phone is signed out');
r = await call('POST', '/v1/hw/' + code + '/submit', { token: tok2, answers: disp }, 'none');
assert.equal(r.result.got, 2); assert.equal(r.result.max, 2); assert.equal(r.result.review.length, 4); assert.equal(r.result.review[0].e !== undefined, true); ok('hand in: 2/2, answers shown (show_key = submit)');
r = await call('PUT', '/v1/hw/' + code + '/save', { token: tok2, answers: {} }, 'none'); assert.equal(r.error, 'submitted'); ok('no changes after handing in');

const binh = st[1];
r = await call('POST', '/v1/hw/' + code + '/start', { sid: binh.id, pin: binh.pin }, 'none'); const bTok = r.token;
const bd = {}; r.items.forEach((it, d) => { if (it.y === 'tf') bd[d] = 'TFFF'; if (it.y === 'sa') bd[d] = '3.5'; });
r = await call('POST', '/v1/hw/' + code + '/submit', { token: bTok, answers: bd }, 'none'); assert.equal(r.result.got, 0.5 + 0.5); ok('true/false 3 of 4 = 0.5, "3.5" equals "3,5" (1/2)');

r = await call('GET', '/v1/classes/' + cls + '/assignments'); assert.equal(r.assignments[0].done, 2); ok('assignment list: 2 handed in');

console.log('Homework with page-leaving reminders');
r = await call('POST', '/v1/assignments', { class_id: cls, mode: 'home', track_away: true, items });
assert.equal(r.status, 200); assert.equal(r.assignment.track_away, true);
const tracked = r.assignment.code;
r = await call('GET', '/v1/hw/' + tracked, null, 'none'); assert.equal(r.track_away, true);
r = await call('GET', '/v1/classes/' + cls + '/assignments');
assert.equal(r.assignments.find((a) => a.code === tracked).track_away, true);
ok('the assignment advertises tracking to the teacher and student');
r = await call('POST', '/v1/hw/' + tracked + '/start', { sid: an.id, pin: an.pin }, 'none');
assert.equal(r.away, 0); const trackedToken = r.token;
r = await call('POST', '/v1/hw/' + tracked + '/save', { token: trackedToken, answers: {}, away: 2 }, 'none');
assert.equal(r.ok, true);
r = await call('PUT', '/v1/hw/' + tracked + '/save', { token: trackedToken, answers: {}, away: 1 }, 'none');
assert.equal(r.ok, true);
r = await call('POST', '/v1/hw/' + tracked + '/start', { sid: an.id, pin: an.pin }, 'none');
assert.equal(r.away, 2);
r = await call('POST', '/v1/hw/' + tracked + '/submit', { token: r.token, answers: {}, away: 3 }, 'none');
assert.equal(r.ok, true);
r = await call('GET', '/v1/assignments/' + tracked);
assert.equal(r.assignment.track_away, true); assert.equal(r.attempts[0].away, 3);
ok('tracked homework saves departures, resumes the counter on another device, and reports it to the teacher');

console.log('Time window');
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Kiểm tra 15 phút', open_at: Date.now() + 3600e3, close_at: Date.now() + 7200e3, items });
const later = r.assignment.code;
r = await call('POST', '/v1/hw/' + later + '/start', { sid: an.id, pin: an.pin }, 'none'); assert.equal(r.error, 'not_open'); assert.ok(r.open_at > Date.now()); ok('before the opening time: refused, with the opening time');
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Đóng sau 4 giây', open_at: Date.now() - 1000, close_at: Date.now() + 4000, items });
const soon = r.assignment.code;
r = await call('POST', '/v1/hw/' + soon + '/start', { sid: an.id, pin: an.pin }, 'none'); const sTok = r.token; assert.ok(r.deadline <= Date.now() + 4100);
r = await call('POST', '/v1/hw/' + soon + '/start', { sid: binh.id, pin: binh.pin }, 'none'); const sTok2 = r.token;
r = await call('POST', '/v1/hw/' + soon + '/start', { sid: st.find((s) => s.no === 4) ? 'x' : 'x', pin: '1' }, 'none'); assert.equal(r.error, 'no_student'); ok('unknown student refused');
const firstMc = (await call('POST', '/v1/hw/' + soon + '/start', { token: sTok }, 'none'));
await call('PUT', '/v1/hw/' + soon + '/save', { token: sTok, answers: { 0: 'A' } }, 'none');
await sleep(10000);
r = await call('PUT', '/v1/hw/' + soon + '/save', { token: sTok, answers: { 0: 'B' } }, 'none'); assert.equal(r.error, 'closed'); ok('after the closing time: new answers refused');
r = await call('POST', '/v1/hw/' + soon + '/submit', { token: sTok2, answers: { 1: 'A' }, locked_at: Date.now() - 7000 }, 'none'); assert.equal(r.ok, true); assert.equal(r.result.late, true); ok('answers locked on the phone before the deadline, sent late: accepted, marked late');
r = await call('POST', '/v1/hw/' + soon + '/submit', { token: sTok, answers: { 0: 'B' }, locked_at: Date.now() }, 'none'); assert.equal(r.error, 'closed'); ok('answers locked after the deadline: refused');
r = await call('POST', '/v1/hw/' + soon + '/result', { token: sTok }, 'none'); assert.equal(r.result, null); ok('within the grace period the draft waits');
r = await call('POST', '/v1/hw/' + soon + '/start', { sid: st[2].id, pin: '0000' }, 'none'); assert.ok(['no_student', 'closed', 'bad_pin'].includes(r.error)); ok('removed student cannot start');

console.log('Tests (bài kiểm tra)');
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Kiểm tra 15 phút', mode: 'test', open_at: Date.now() - 1000, close_at: Date.now() + 20 * 60e3, items, require_pin: false, shuffle: false, show_key: 'submit' });
assert.equal(r.error, 'need_duration'); ok('a test needs a time limit');
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Kiểm tra 15 phút', mode: 'test', duration_min: 15, open_at: Date.now() - 1000, close_at: Date.now() + 20 * 60e3, items, require_pin: false, shuffle: false, show_key: 'submit' });
assert.equal(r.assignment.mode, 'test'); assert.equal(r.assignment.require_pin, true); assert.equal(r.assignment.shuffle, true); assert.equal(r.assignment.show_key, 'close'); const tcode = r.assignment.code;
ok('a test always asks for the personal code, shuffles, and shows answers after closing');
r = await call('GET', '/v1/hw/' + tcode, null, 'none');
assert.equal(r.track_away, true);
assert.equal(r.roster.find((s) => s.id === an.id).nick, 'N. V. An');
r = await call('POST', '/v1/hw/' + tcode + '/start', { sid: an.id, pin: an.pin }, 'none'); assert.ok(r.deadline - Date.now() <= 15 * 60e3 + 2000 && r.deadline - Date.now() > 14 * 60e3); ok('the clock gives 15 minutes from the start');
const ttok = r.token;
r = await call('PUT', '/v1/hw/' + tcode + '/save', { token: ttok, answers: {}, away: 2 }, 'none'); assert.equal(r.ok, true);
r = await call('PUT', '/v1/hw/' + tcode + '/save', { token: ttok, answers: {}, away: 1 }, 'none');
r = await call('GET', '/v1/assignments/' + tcode); assert.equal(r.attempts.find((x) => x.student_id === an.id).away, 2); ok('page-leaving count kept (never goes down)');
r = await call('POST', '/v1/hw/' + tcode + '/submit', { token: ttok, answers: {}, away: 3 }, 'none'); assert.equal(r.result.review, null);
const brd = await call('GET', '/v1/assignments/' + tcode); assert.equal(brd.attempts.find((x) => x.student_id === an.id).away, 3); assert.ok(r.result.key_at > Date.now()); ok('no answers shown before the test closes');
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Vào muộn', mode: 'test', duration_min: 5, open_at: Date.now() - 10 * 60e3, close_at: Date.now() + 2 * 60e3, items });
r = await call('POST', '/v1/hw/' + r.assignment.code + '/start', { sid: an.id, pin: an.pin }, 'none'); assert.equal(r.error, 'late_start'); ok('too late to start a test: refused');

console.log('Editing an assignment');
const e0 = Date.now() + 3 * 3600e3;
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Kiểm tra sửa', mode: 'test', duration_min: 15, open_at: e0, close_at: e0 + 20 * 60e3, items });
const ecode = r.assignment.code;
r = await call('PATCH', '/v1/assignments/' + ecode, { title: 'Kiểm tra 45 phút', open_at: e0 + 864e5, duration_min: 45, late_min: 10 });
assert.equal(r.status, 200); assert.equal(r.assignment.title, 'Kiểm tra 45 phút'); assert.equal(r.assignment.open_at, e0 + 864e5); assert.equal(r.assignment.duration_min, 45); assert.equal(r.assignment.close_at, e0 + 864e5 + 55 * 60e3);
ok('a test nobody has started: new title, start, time allowed and late window; the closing time follows');
r = await call('GET', '/v1/hw/' + ecode, null, 'none'); assert.equal(r.duration_min, 45); assert.equal(r.title, 'Kiểm tra 45 phút'); ok('students see the new timetable');
r = await call('PATCH', '/v1/assignments/' + ecode, { open_at: e0 + 864e5 + 20e3, duration_min: 45, late_min: 10 }); assert.equal(r.assignment.open_at, e0 + 864e5); ok('seconds from the form clock do not count as a change');
r = await call('PATCH', '/v1/assignments/' + ecode, { duration_min: 0 }); assert.equal(r.error, 'need_duration');
r = await call('PATCH', '/v1/assignments/' + ecode, { open_at: Date.now() - 3 * 3600e3, duration_min: 15, late_min: 5 }); assert.equal(r.error, 'past'); ok('a test still needs a time limit and a closing time ahead');
r = await call('PATCH', '/v1/assignments/' + ecode, { show_key: 'submit', require_pin: false, shuffle: false, track_away: false }); assert.equal(r.assignment.show_key, 'close'); assert.equal(r.assignment.require_pin, true); assert.equal(r.assignment.shuffle, true); assert.equal(r.assignment.track_away, true); ok('a test keeps its fixed options');
r = await call('PATCH', '/v1/assignments/' + ecode, { open_at: Date.now() - 1000, duration_min: 15, late_min: 5 }); assert.equal(r.status, 200);
r = await call('POST', '/v1/hw/' + ecode + '/start', { sid: an.id, pin: an.pin }, 'none'); const etok = r.token, dl1 = r.deadline; assert.ok(etok);
r = await call('PATCH', '/v1/assignments/' + ecode, { open_at: Date.now() + 3600e3 }); assert.equal(r.error, 'started');
r = await call('PATCH', '/v1/assignments/' + ecode, { duration_min: 10 }); assert.equal(r.error, 'started_shorter');
r = await call('PATCH', '/v1/assignments/' + ecode, { late_min: 2 }); assert.equal(r.error, 'started_shorter');
r = await call('PATCH', '/v1/assignments/' + ecode, { close_at: Date.now() + 60e3 }); assert.equal(r.error, 'started_shorter');
ok('once a student has started a test: the start stays put and time is never cut');
r = await call('PATCH', '/v1/assignments/' + ecode, { duration_min: 25 }); assert.equal(r.status, 200); assert.equal(r.assignment.duration_min, 25); assert.equal(r.started, 1);
r = await call('PUT', '/v1/hw/' + ecode + '/save', { token: etok, answers: {} }, 'none'); assert.ok(r.deadline - dl1 >= 10 * 60e3 - 2000); ok('more time: the student already working gets it too');
r = await call('PATCH', '/v1/assignments/' + ecode, { title: 'Kiểm tra chương 1' }); assert.equal(r.assignment.title, 'Kiểm tra chương 1'); ok('the title can always change');
r = await call('PATCH', '/v1/assignments/' + ecode, { close_now: true });
r = await call('PATCH', '/v1/assignments/' + ecode, { close_at: Date.now() + 3600e3 }); assert.equal(r.error, 'test_closed');
r = await call('PATCH', '/v1/assignments/' + ecode, { duration_min: 30 }); assert.equal(r.error, 'test_closed'); ok('a closed test that students took is not reopened');
r = await call('POST', '/v1/assignments', { class_id: cls, title: 'Về nhà sửa', mode: 'home', open_at: Date.now() - 1000, close_at: Date.now() + 3600e3, duration_min: 20, items });
const hcode = r.assignment.code;
r = await call('PATCH', '/v1/assignments/' + hcode, { track_away: true, require_pin: false, show_key: 'submit', shuffle: false });
assert.equal(r.assignment.track_away, true); assert.equal(r.assignment.require_pin, false); assert.equal(r.assignment.show_key, 'submit'); assert.equal(r.assignment.shuffle, false); ok('homework options change before anyone starts');
r = await call('POST', '/v1/hw/' + hcode + '/start', { sid: binh.id }, 'none'); assert.ok(r.token);
r = await call('PATCH', '/v1/assignments/' + hcode, { open_at: Date.now() + 600e3 }); assert.equal(r.error, 'started');
r = await call('PATCH', '/v1/assignments/' + hcode, { duration_min: 10 }); assert.equal(r.error, 'started_shorter');
r = await call('PATCH', '/v1/assignments/' + hcode, { track_away: false }); assert.equal(r.assignment.track_away, false);
r = await call('PATCH', '/v1/assignments/' + hcode, { track_away: true }); assert.equal(r.error, 'started');
ok('homework a student has started: the opening time stays, the limit is not cut, tracking can only be switched off');
r = await call('PATCH', '/v1/assignments/' + hcode, { duration_min: 0, close_at: Date.now() + 2 * 864e5, require_pin: true });
assert.equal(r.assignment.duration_min, 0); assert.ok(r.assignment.close_at > Date.now() + 864e5); assert.equal(r.assignment.require_pin, true); ok('homework: drop the limit, move the due time, ask for codes again');

console.log('E-mail');
r = await call('GET', '/v1/info', null, 'none'); assert.equal(r.email, true); ok('e-mail is on (local key)');
r = await call('POST', '/v1/auth/reset-request', { email: 'nobody@example.com' }, 'none'); assert.equal(r.ok, true); assert.equal(r.debug_code, undefined); ok('unknown address: same answer, no code');
r = await call('POST', '/v1/auth/reset-request', { email }, 'none'); const code6 = r.debug_code; assert.match(code6, /^\d{6}$/); ok('reset code made');
r = await call('POST', '/v1/auth/reset', { email, code: code6 === '000000' ? '111111' : '000000', pw: pw('x') }, 'none'); assert.equal(r.error, 'bad_code'); assert.equal(r.left, 4); ok('wrong code refused, 4 tries left');
r = await call('POST', '/v1/auth/reset', { email, code: code6, pw: pw('matkhau3') }, 'none'); assert.equal(r.status, 200); token = r.token; ok('right code sets a new password');
r = await call('POST', '/v1/auth/reset', { email, code: code6, pw: pw('matkhau4') }, 'none'); assert.equal(r.error, 'bad_code'); ok('a code works only once');
r = await call('POST', '/v1/auth/login', { email, pw: pw('matkhau3') }, 'none'); assert.equal(r.status, 200); token = r.token;
for (let i = 0; i < 3; i++) await call('POST', '/v1/auth/reset-request', { email }, 'none');
r = await call('POST', '/v1/auth/reset-request', { email }, 'none'); assert.equal(r.debug_code, undefined); ok('at most 3 codes an hour');
r = await call('POST', '/v1/me/recovery', {}); assert.match(r.recovery, /^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/); assert.equal(r.mailed, true);
const r2 = await call('POST', '/v1/auth/recover', { email, recovery: r.recovery, pw: pw('matkhau5') }, 'none'); assert.equal(r2.status, 200); token = r2.token; ok('new recovery code works (and is e-mailed)');

console.log('Students type their own names');
assert.equal((await call('GET', '/v1/classes/' + cls)).class.self_join, false); ok('a class with a list: students choose from it');
r = await call('POST', '/v1/classes', { name: '10A9', grade: 'g10', students: [] }); assert.equal(r.status, 200); assert.equal(r.class.self_join, true); assert.equal(r.students.length, 0);
const open9 = r.class.id; ok('a class without a list: students type their names');
r = await call('POST', '/v1/assignments', { class_id: open9, title: 'Tự nhập tên', mode: 'home', open_at: Date.now() - 1000, close_at: Date.now() + 3600e3, items, require_pin: true });
const c9 = r.assignment.code;
r = await call('GET', '/v1/hw/' + c9, null, 'none'); assert.equal(r.self_join, true); assert.equal(r.roster.length, 0); ok('the page knows names can be typed');
r = await call('POST', '/v1/hw/' + c9 + '/join', { name: '  Đỗ   Hải Yến ' }, 'none'); assert.equal(r.status, 200); assert.equal(r.name, 'Đỗ Hải Yến'); assert.match(r.pin, /^\d{4}$/); assert.equal(r.no, 1);
const me9 = r; ok('a student types her name and gets a personal code');
r = await call('POST', '/v1/hw/' + c9 + '/join', { name: 'đỗ hải yến' }, 'none'); assert.equal(r.error, 'name_taken'); ok('the same name again is refused (choose it from the list instead)');
r = await call('POST', '/v1/hw/' + c9 + '/join', { name: '12' }, 'none'); assert.equal(r.error, 'bad_name'); ok('a name needs letters');
r = await call('POST', '/v1/hw/' + c9 + '/start', { sid: me9.sid, pin: me9.pin }, 'none'); assert.equal(r.status, 200); assert.equal(r.name, 'Đỗ Hải Yến'); ok('she starts with the code she was given');
r = await call('GET', '/v1/hw/' + c9, null, 'none'); assert.equal(r.roster.length, 1); assert.equal(r.roster[0].nick, 'Đ. H. Yến'); ok('next time her short name is on the list');
r = await call('GET', '/v1/classes/' + open9); assert.equal(r.students[0].self, 1); ok('the teacher sees she added herself');
r = await call('PATCH', '/v1/classes/' + open9, { confirm: [me9.sid], self_join: false }); assert.equal(r.students[0].self, 0); assert.equal(r.class.self_join, false); ok('the teacher confirms the name and closes self-joining');
r = await call('POST', '/v1/hw/' + c9 + '/join', { name: 'Người Lạ' }, 'none'); assert.equal(r.error, 'no_self_join'); ok('then typing a new name is refused');

console.log('Learning code (no account)');
const T0 = Date.now(), entry = (t, l, g, m, extra) => Object.assign({ t, l, q: 0, k: 'quiz', g, m }, extra || {});
const local1 = { nick: 'An lớp 6', nt: T0, goal: 4, gt: T0, done: { 'phan-so': T0 }, log: [entry(T0 - 5e3, 'phan-so', 1, 2.5, { id: 'aaaa1111', v: { NB: [2, 3], VD: [0, 2] } })] };
r = await call('POST', '/v1/journey/new', { data: local1 }, 'none'); assert.equal(r.error, 'consent'); ok('a learning code needs the parent-agrees tick');
r = await call('POST', '/v1/journey/new', { data: local1, consent: true }, 'none'); assert.equal(r.status, 200); assert.match(r.code, /^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/);
assert.equal(r.data.nick, 'An lớp 6'); assert.equal(r.data.log.length, 1); const jcode = r.code; ok('a journey is saved and gets a 12-character code');
const local2 = { done: { 'so-nguyen': T0 + 10, 'phan-so': -(T0 + 20) }, log: [entry(T0 + 30, 'so-nguyen', 2, 2.5)] };
r = await call('POST', '/v1/journey/sync', { code: jcode.toLowerCase().replace(/-/g, ' '), data: local2 }, 'none'); assert.equal(r.status, 200);
assert.equal(r.data.log.length, 2); assert.equal(r.data.done['phan-so'] < 0, true); assert.equal(r.data.done['so-nguyen'] > 0, true); assert.equal(r.data.goal, 4);
ok('a second device merges: both results kept, the later untick wins, code typed loosely still works');
r = await call('POST', '/v1/journey/sync', { code: jcode, data: { log: [entry(T0 - 5e3, 'phan-so', 2, 2.5, { id: 'aaaa1111' })] } }, 'none'); assert.equal(r.data.log.length, 2); ok('the same attempt is not counted twice');
r = await call('POST', '/v1/journey/view', { code: jcode }, 'none'); assert.equal(r.status, 200); assert.equal(r.data.nick, 'An lớp 6'); ok('a parent can view it');
r = await call('POST', '/v1/journey/view', { code: 'ABCD-EFGH-JKMN' }, 'none'); assert.equal(r.error, 'no_journey'); r = await call('POST', '/v1/journey/view', { code: '123' }, 'none'); assert.equal(r.error, 'bad_code'); ok('a wrong code finds nothing');
r = await call('POST', '/v1/journey/new', { consent: true, data: { nick: '<b>x</b>'.repeat(20), goal: 99, done: { 'BAD ID': T0, ok: 'x' }, log: [{ t: 5, g: 1, m: 1 }, entry(T0, 'x', 9, 2), { t: T0, g: 1, m: 0 }] } }, 'none');
assert.equal(r.data.nick.length <= 30, true); assert.equal(r.data.goal, 14); assert.deepEqual(r.data.done, {}); assert.equal(r.data.log.length, 1); assert.equal(r.data.log[0].g, 2);
ok('rubbish is cleaned away (sizes, ids, impossible scores)');
r = await call('POST', '/v1/journey/delete', { code: jcode }, 'none'); assert.equal(r.ok, true);
r = await call('POST', '/v1/journey/sync', { code: jcode, data: {} }, 'none'); assert.equal(r.error, 'no_journey'); ok('deleted means gone');

console.log('Teacher controls');
r = await call('PATCH', '/v1/assignments/' + code, { close_now: true }); assert.ok(r.assignment.close_at <= Date.now()); ok('close now');
r = await call('POST', '/v1/assignments/' + code + '/reset', { student_id: binh.id }); r = await call('GET', '/v1/assignments/' + code); assert.equal(r.attempts.length, 1); ok('let a student start again');
r = await call('PATCH', '/v1/assignments/' + code, { close_at: Date.now() + 3600e3 }); assert.ok(r.assignment.close_at > Date.now()); ok('reopen / extend');
r = await call('DELETE', '/v1/assignments/' + later); assert.equal(r.ok, true); ok('delete an assignment');
r = await call('DELETE', '/v1/me', { email: 'wrong@x.com' }, other.token); assert.equal(r.error, 'confirm');
r = await call('DELETE', '/v1/me', { email: 'x' + email }, other.token); assert.equal(r.ok, true); ok('delete an account (with e-mail confirmation)');
r = await call('DELETE', '/v1/classes/' + cls); assert.equal(r.ok, true); r = await call('GET', '/v1/hw/' + code, null, 'none'); assert.equal(r.error, 'no_assignment'); ok('deleting the class removes its assignments');
r = await call('POST', '/v1/auth/logout'); r = await call('GET', '/v1/me'); assert.equal(r.error, 'login'); ok('log out');
console.log('\nAll ' + n + ' checks passed.');
