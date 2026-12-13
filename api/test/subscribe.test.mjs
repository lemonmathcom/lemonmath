// New-materials mail list (13/12/2026), run in memory: node --test test/subscribe.test.mjs
// Double opt-in through the site page, the same answer for any address, unsubscribe deletes the row,
// unconfirmed addresses go after 7 days, a daily cap keeps Resend's allowance for teachers.
import assert from 'node:assert/strict';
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
