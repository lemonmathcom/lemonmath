// New-materials mail list (13/12/2026), run in memory: node --test test/subscribe.test.mjs
// Double opt-in through the site page, the same answer for any address, unsubscribe deletes the row,
// unconfirmed addresses go after 7 days, a daily cap keeps Resend's allowance for teachers.
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker, { _test } from '../src/index.js';

const DAY = 86_400_000, NOW = Date.parse('2026-12-13T10:00:00+07:00'), ORIGIN = 'https://lemonmath.com';
const migrations = new URL('../migrations/', import.meta.url);

function fixture(extra = {}) {
  const sql = new DatabaseSync(':memory:');
  for (const name of readdirSync(migrations).filter((n) => n.endsWith('.sql')).sort()) sql.exec(readFileSync(new URL(name, migrations), 'utf8'));
  const db = {
    prepare(query) {
      const statement = sql.prepare(query);
      const bind = (...params) => ({ first: () => statement.get(...params), all: () => ({ results: statement.all(...params) }), run: () => ({ meta: statement.run(...params) }) });
      return { bind, ...bind() };
    },
    async batch(statements) { sql.exec('BEGIN'); try { const out = statements.map((s) => s.all()); sql.exec('COMMIT'); return out; } catch (e) { sql.exec('ROLLBACK'); throw e; } }
  };
  const mails = [];
  const env = Object.assign({ DB: db, PEPPER: 'subscribe-test-pepper-0123456789', ALLOWED_ORIGINS: ORIGIN, RESEND_API_KEY: 're_test_key_0123456789', SITE_URL: ORIGIN }, extra);
  const call = async (path, body, ip = '1.2.3.4') => {
    const r = await worker.fetch(new Request('https://api.invalid' + path, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: ORIGIN, 'CF-Connecting-IP': ip }, body: JSON.stringify(body) }), env, {});
    return Object.assign({ status: r.status }, await r.json());
  };
  const cron = async () => { const jobs = []; await worker.scheduled({ cron: '17 19 * * *' }, env, { waitUntil: (p) => jobs.push(p) }); await Promise.all(jobs); };
  return { sql, env, call, cron, mails };
}
function mockMail(t, mails) {
  t.mock.method(globalThis, 'fetch', async (url, init) => { if (String(url).includes('resend')) mails.push(JSON.parse(init.body)); return new Response('{}', { status: 200 }); });
}
const keyOf = (mail) => mail.text.match(/#confirm=([a-z0-9]{24})/)[1];

test('sign-up mails a confirmation link to the site page; the address counts only once confirmed', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const f = fixture(); mockMail(t, f.mails);
  assert.equal((await f.call('/v1/subscribe', { email: 'me@example.com', lang: 'vi' })).error, 'need_agree');
  assert.equal((await f.call('/v1/subscribe', { email: 'not-an-email', agree: true })).error, 'bad_email');
  const r = await f.call('/v1/subscribe', { email: ' Me@Example.com ', agree: true, grade: 7, lang: 'vi' });
  assert.equal(r.ok, true);
  assert.equal(r.debug_key, undefined);
  assert.equal(f.mails.length, 1);
  assert.deepEqual(f.mails[0].to, ['me@example.com']);
  assert.match(f.mails[0].text, /https:\/\/lemonmath\.com\/vi\/nhan-tai-lieu\/#confirm=/);
  const row = f.sql.prepare('SELECT * FROM subscribers').get();
  assert.equal(row.email, 'me@example.com');
  assert.equal(row.grade, 7);
  assert.equal(row.confirmed_at, null);
  assert.equal(row.consent_at, NOW);
  assert.ok(!row.token.includes(keyOf(f.mails[0])), 'the link key is not stored');
  // asking again within the hour sends nothing more, and answers the same
  assert.equal((await f.call('/v1/subscribe', { email: 'me@example.com', agree: true })).ok, true);
  assert.equal(f.mails.length, 1);
  const c = await f.call('/v1/subscribe/confirm', { t: keyOf(f.mails[0]) });
  assert.equal(c.ok, true);
  assert.equal(c.grade, 7);
  assert.equal(c.leave, await _test.subLeaveKey(f.env, 'me@example.com'));
  assert.equal(f.sql.prepare('SELECT confirmed_at FROM subscribers').get().confirmed_at, NOW);
  assert.equal((await f.call('/v1/subscribe/confirm', { t: 'a'.repeat(24) })).error, 'bad_link');
  assert.equal((await f.call('/v1/subscribe/confirm', { t: 'short' })).error, 'bad_link');
  // already confirmed: no new mail, the old link still works, a new grade is noted
  assert.equal((await f.call('/v1/subscribe', { email: 'me@example.com', agree: true, grade: 8 })).ok, true);
  assert.equal(f.mails.length, 1);
  assert.equal(f.sql.prepare('SELECT grade FROM subscribers').get().grade, 8);
  // unsubscribe (the key every later mail carries) deletes the address; the confirmation key does not; twice answers the same
  assert.equal((await f.call('/v1/subscribe/leave', { t: keyOf(f.mails[0]) })).ok, true);
  assert.equal(f.sql.prepare('SELECT count(*) AS n FROM subscribers').get().n, 1);
  assert.equal((await f.call('/v1/subscribe/leave', { t: c.leave })).ok, true);
  assert.equal(f.sql.prepare('SELECT count(*) AS n FROM subscribers').get().n, 0);
  assert.equal((await f.call('/v1/subscribe/leave', { t: c.leave })).ok, true);
});

test('English sign-ups get the English page; robots and a missing mail key are turned away', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const f = fixture(); mockMail(t, f.mails);
  await f.call('/v1/subscribe', { email: 'en@example.com', agree: true, lang: 'en' });
  assert.match(f.mails[0].text, /https:\/\/lemonmath\.com\/new-materials\/#confirm=/);
  assert.equal(f.mails[0].subject, 'Confirm: new materials from Lemonmath');
  assert.equal((await f.call('/v1/subscribe', { email: 'bot@example.com', agree: true, website: 'http://spam' })).ok, true);
  assert.equal(f.sql.prepare("SELECT count(*) AS n FROM subscribers WHERE email = 'bot@example.com'").get().n, 0);
  const off = fixture({ RESEND_API_KEY: '' });
  assert.equal((await off.call('/v1/subscribe', { email: 'x@example.com', agree: true })).error, 'email_off');
});

test('unconfirmed addresses go after 7 days; limits per network and per day', async (t) => {
  let now = NOW; t.mock.method(Date, 'now', () => now);
  const f = fixture(); mockMail(t, f.mails);
  await f.call('/v1/subscribe', { email: 'a@example.com', agree: true });
  await f.call('/v1/subscribe', { email: 'b@example.com', agree: true });
  await f.call('/v1/subscribe/confirm', { t: keyOf(f.mails[1]) });
  now = NOW + 8 * DAY;
  await f.cron();
  assert.deepEqual(f.sql.prepare('SELECT email FROM subscribers').all().map((r) => r.email), ['b@example.com']);
  for (let i = 0; i < 10; i++) assert.equal((await f.call('/v1/subscribe', { email: 'n' + i + '@example.com', agree: true })).ok, true);
  assert.equal((await f.call('/v1/subscribe', { email: 'n10@example.com', agree: true })).error, 'too_many');
  // the daily cap of confirmation mails, counted across networks
  for (let i = 0; i < 20; i++) await f.call('/v1/subscribe', { email: 'm' + i + '@example.com', agree: true }, '9.9.9.' + i);
  const busy = await f.call('/v1/subscribe', { email: 'late@example.com', agree: true }, '8.8.8.8');
  assert.equal(busy.error, 'mail_busy');
  assert.equal(f.sql.prepare("SELECT count(*) AS n FROM subscribers WHERE email = 'late@example.com'").get().n, 0);
});

// ---------------------------------------------------------------- mails about new materials (the owner's workflow)
const KEY = 'k'.repeat(40);
async function admin(f, body, key = KEY) {
  const r = await worker.fetch(new Request('https://api.invalid/v1/admin/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: JSON.stringify(body) }), f.env, {});
  return Object.assign({ status: r.status }, await r.json());
}
const hm = (f, s) => createHmac('sha256', f.env.PEPPER).update(s).digest('hex');
function addSubs(f, list, at) {
  for (const [email, lang, grade, confirmed] of list) {
    const leave = hm(f, 'sub:' + hm(f, 'subleave:' + email).slice(0, 24));
    f.sql.prepare("INSERT INTO subscribers (email, lang, grade, token, leave_token, consent_ver, consent_at, confirmed_at, created_at) VALUES (?, ?, ?, ?, ?, '2026-12-13', ?, ?, ?)")
      .run(email, lang, grade, 't' + email, leave, at, confirmed ? at : null, at);
  }
}
function mockBatch(t, batches) {
  t.mock.method(globalThis, 'fetch', async (url, init) => { if (String(url).endsWith('/emails/batch')) batches.push(JSON.parse(init.body)); return new Response('{}', { status: 200 }); });
}
const MAIL = { ref: '2026-12-20-on-tap.md', subject_vi: 'Tài liệu mới', body_vi: 'Trang ôn tập mới: https://lemonmath.com/vi/lop-7/.', subject_en: 'New materials', body_en: 'New review page: https://lemonmath.com/grade-7/.' };

test('only the workflow key opens the newsletter tool; count and test send nothing to the list', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const f = fixture({ NEWSLETTER_KEY: KEY }), batches = []; mockBatch(t, batches);
  addSubs(f, [['a@example.com', 'vi', 7, true], ['b@example.com', 'en', null, true], ['c@example.com', 'vi', 9, true], ['p@example.com', 'vi', null, false]], NOW - DAY);
  assert.equal((await admin(f, { mode: 'count' }, 'wrong'.repeat(8))).status, 404);
  assert.equal((await admin(fixture(), { mode: 'count' })).status, 404);   // no key set: the tool does not exist
  const c = await admin(f, { mode: 'count' });
  assert.deepEqual(c.reach, { vi: 2, en: 1 });
  assert.equal(c.pending, 1);
  assert.deepEqual((await admin(f, { mode: 'count', grade: 7 })).reach, { vi: 1, en: 1 });   // grade 7 and "any grade"
  const tst = await admin(f, Object.assign({ mode: 'test', to: 'owner@example.com' }, MAIL));
  assert.equal(tst.test, 2);
  assert.equal(batches.length, 1);
  assert.deepEqual(batches[0].map((m) => m.to[0]), ['owner@example.com', 'owner@example.com']);
  assert.equal(batches[0][1].subject, 'New materials');
  assert.match(batches[0][0].text, /#leave=[0-9a-f]{24}$/);
  assert.match(batches[0][0].html, /<a href="https:\/\/lemonmath\.com\/vi\/lop-7\/">/);
  assert.equal(batches[0][0].reply_to, 'support@lemonmath.com');
  assert.equal(f.sql.prepare('SELECT count(*) AS n FROM newsletters').get().n, 0);
});

test('send reaches each confirmed sign-up once, in their language, with a working stop link', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const f = fixture({ NEWSLETTER_KEY: KEY }), batches = []; mockBatch(t, batches);
  addSubs(f, [['a@example.com', 'vi', 7, true], ['b@example.com', 'en', null, true], ['p@example.com', 'vi', null, false]], NOW - DAY);
  const r = await admin(f, Object.assign({ mode: 'send' }, MAIL));
  assert.equal(r.sent, 2);
  assert.equal(r.left, 0);
  const sent = Object.fromEntries(batches[0].map((m) => [m.to[0], m]));
  assert.deepEqual(Object.keys(sent).sort(), ['a@example.com', 'b@example.com']);
  assert.equal(sent['b@example.com'].subject, 'New materials');
  assert.match(sent['a@example.com'].text, /lemonmath\.com\/vi\/nhan-tai-lieu\/#leave=/);
  assert.ok(f.sql.prepare('SELECT done_at FROM newsletters').get().done_at);
  assert.equal(f.sql.prepare('SELECT count(*) AS n FROM newsletter_sent').get().n, 0, 'who got it is forgotten once done');
  // the same file again sends nothing
  assert.equal((await admin(f, Object.assign({ mode: 'send' }, MAIL))).already, true);
  assert.equal(batches.length, 1);
  // the stop link in the mail works
  const key = sent['a@example.com'].text.match(/#leave=([0-9a-f]{24})$/)[1];
  assert.equal((await f.call('/v1/subscribe/leave', { t: key })).ok, true);
  assert.equal(f.sql.prepare("SELECT count(*) AS n FROM subscribers WHERE email = 'a@example.com'").get().n, 0);
});

test('a long list goes out in batches within the daily allowance; the morning cron sends the rest', async (t) => {
  let now = NOW; t.mock.method(Date, 'now', () => now);
  const f = fixture({ NEWSLETTER_KEY: KEY }), batches = []; mockBatch(t, batches);
  addSubs(f, Array.from({ length: 120 }, (_, i) => ['s' + i + '@example.com', 'vi', null, true]), NOW - DAY);
  const first = await admin(f, Object.assign({ mode: 'send' }, MAIL));
  assert.equal(first.sent, 50);
  now += DAY / 2;   // 50 mails in the last day: room for 15 more (90 less 25 kept free)
  await worker.scheduled({ cron: '7 1 * * *' }, f.env, { waitUntil: async (p) => p });
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(batches[1].length, 15);
  now += DAY + 1;
  const jobs = []; await worker.scheduled({ cron: '7 1 * * *' }, f.env, { waitUntil: (p) => jobs.push(p) }); await Promise.all(jobs);
  assert.equal(batches[2].length, 50);
  now += DAY + 1;
  const jobs2 = []; await worker.scheduled({ cron: '7 1 * * *' }, f.env, { waitUntil: (p) => jobs2.push(p) }); await Promise.all(jobs2);
  assert.equal(batches[3].length, 5);
  const all = batches.flat().map((m) => m.to[0]);
  assert.equal(all.length, 120);
  assert.equal(new Set(all).size, 120, 'nobody gets it twice');
  assert.ok(f.sql.prepare('SELECT done_at FROM newsletters').get().done_at);
});
