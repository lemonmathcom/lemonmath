// Teacher sign-up by e-mail link (30/12/2026), run in memory: node --test test/signup-link.test.mjs
// A teacher types an address, Lemonmath mails a one-time link, and only that link opens the account form; the answer is
// the same for an address that already has an account (which gets a "you already have an account" mail instead).
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker from '../src/index.js';

const DAY = 86_400_000, MIN = 60_000, NOW = Date.parse('2026-12-30T22:00:00+07:00'), ORIGIN = 'https://lemonmath.com';
const migrations = new URL('../migrations/', import.meta.url);
const PW = 'a'.repeat(64), PW2 = 'b'.repeat(64);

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
  const env = Object.assign({ DB: db, PEPPER: 'signup-test-pepper-0123456789', ALLOWED_ORIGINS: ORIGIN, RESEND_API_KEY: 're_test_key_0123456789', SITE_URL: ORIGIN }, extra);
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
const keyOf = (mail) => mail.text.match(/#\/(?:dang-ki|signup)\/([a-z0-9]{24})/)[1];
const form = (email, t, extra = {}) => Object.assign({ email, t, name: 'Cô Lan', school: 'THPT Chu Văn An', pw: PW, agree: true, lang: 'vi' }, extra);

test('the link mailed to the address opens the account form, once', async (t) => {
  let now = NOW; t.mock.method(Date, 'now', () => now);
  const f = fixture(); mockMail(t, f.mails);
  assert.equal((await f.call('/v1/auth/signup-link', { email: 'not-an-email' })).error, 'bad_email');
  const r = await f.call('/v1/auth/signup-link', { email: ' Lan@Example.com ', lang: 'vi' });
  assert.equal(r.ok, true); assert.equal(r.minutes, 60); assert.equal(r.debug_key, undefined);
  assert.equal(f.mails.length, 1);
  assert.deepEqual(f.mails[0].to, ['lan@example.com']);
  assert.match(f.mails[0].text, /https:\/\/lemonmath\.com\/vi\/lop-hoc\/#\/dang-ki\/[a-z0-9]{24}/);
  const key = keyOf(f.mails[0]);
  const row = f.sql.prepare('SELECT * FROM signup_links').get();
  assert.equal(row.email, 'lan@example.com');
  assert.ok(!row.token.includes(key), 'the link key is not stored');
  // no account without the link, and not with a forged or someone else's key
  assert.equal((await f.call('/v1/auth/signup', form('lan@example.com'))).error, 'need_link');
  assert.equal((await f.call('/v1/auth/signup', form('lan@example.com', 'x'.repeat(24)))).error, 'bad_link');
  assert.equal((await f.call('/v1/auth/signup', form('other@example.com', key))).error, 'bad_link');
  const c = await f.call('/v1/auth/signup-check', { t: key });
  assert.equal(c.email, 'lan@example.com'); assert.equal(c.minutes, 60);
  now += 10 * MIN;
  const s = await f.call('/v1/auth/signup', form('lan@example.com', key));
  assert.equal(s.status, 200); assert.ok(s.token); assert.equal(s.teacher.email, 'lan@example.com'); assert.match(s.recovery, /^\w{4}-\w{4}-\w{4}$/);
  const tch = f.sql.prepare('SELECT * FROM teachers').get();
  assert.equal(tch.verified_at, now); assert.equal(tch.consent_at, now);
  assert.equal(f.sql.prepare('SELECT count(*) AS n FROM signup_links').get().n, 0, 'the link is used up');
  assert.equal((await f.call('/v1/auth/signup-check', { t: key })).error, 'bad_link');
  assert.equal((await f.call('/v1/auth/signup', form('lan@example.com', key, { pw: PW2 }))).error, 'bad_link');
  assert.equal(f.mails.length, 2, 'welcome mail with the recovery code');
  // signing in works with the same password hash
  assert.ok((await f.call('/v1/auth/login', { email: 'lan@example.com', pw: PW })).token);
});

test('an address with an account gets the same answer and a "you already have an account" mail', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const f = fixture(); mockMail(t, f.mails);
  const key = (await f.call('/v1/auth/signup-link', { email: 'hai@example.com' }), keyOf(f.mails[0]));
  await f.call('/v1/auth/signup', form('hai@example.com', key));
  const before = f.mails.length;
  const r = await f.call('/v1/auth/signup-link', { email: 'hai@example.com', lang: 'en' });
  assert.equal(r.ok, true); assert.equal(r.minutes, 60);
  assert.equal(f.mails.length, before + 1);
  assert.match(f.mails[before].subject, /already have/);
  assert.doesNotMatch(f.mails[before].text, /#\/(dang-ki|signup)\//, 'no sign-up link in it');
});

test('links expire, mails per address and requests per network are capped, old rows are tidied', async (t) => {
  let now = NOW; t.mock.method(Date, 'now', () => now);
  const f = fixture(); mockMail(t, f.mails);
  for (let i = 0; i < 5; i++) assert.equal((await f.call('/v1/auth/signup-link', { email: 'mai@example.com' })).ok, true);
  assert.equal(f.mails.length, 3, 'three mails an hour to one address');
  const last = keyOf(f.mails[2]);
  assert.equal((await f.call('/v1/auth/signup-check', { t: keyOf(f.mails[0]) })).error, 'bad_link', 'a newer link replaces the older one');
  now += 61 * MIN;
  assert.equal((await f.call('/v1/auth/signup-check', { t: last })).error, 'bad_link', 'expired after 60 minutes');
  assert.equal((await f.call('/v1/auth/signup', form('mai@example.com', last))).error, 'bad_link');
  assert.equal((await f.call('/v1/auth/signup-link', { email: 'mai@example.com' })).ok, true);
  assert.equal(f.mails.length, 4, 'a new hour, a new mail');
  for (let i = 0; i < 20; i++) await f.call('/v1/auth/signup-link', { email: 'x' + i + '@example.com' }, '9.9.9.9');
  assert.equal((await f.call('/v1/auth/signup-link', { email: 'y@example.com' }, '9.9.9.9')).error, 'too_many');
  now += 2 * DAY; await f.cron();
  assert.equal(f.sql.prepare('SELECT count(*) AS n FROM signup_links').get().n, 0);
});

test('without e-mail, sign-up stays one step', async (t) => {
  t.mock.method(Date, 'now', () => NOW);
  const f = fixture({ RESEND_API_KEY: '' });
  assert.equal((await f.call('/v1/auth/signup-link', { email: 'an@example.com' })).error, 'email_off');
  const s = await f.call('/v1/auth/signup', form('an@example.com'));
  assert.ok(s.token);
  assert.equal(f.sql.prepare('SELECT verified_at FROM teachers').get().verified_at, null);
});
